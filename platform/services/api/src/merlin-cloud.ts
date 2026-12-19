/**
 * Cloud Merlin sync (docs/plan/CLOUD-MERLIN.md). Stores a student's Merlin calendar link or app token encrypted, and
 * keeps their deadlines and studies up to date by reading Merlin read-only. The Merlin client and the iCal reader are the
 * ones in @sokrat/connectors. Every network call goes through an injected fetch so tests use a fake Merlin.
 *
 * Secrets: only decrypted inside syncAccount, never returned, logged or put in an error. Errors and last_error hold short
 * machine codes (invalidtoken, http, network, backoff), never Merlin text, a URL or a token.
 */
import { createHash } from 'node:crypto';
import { createMerlinClient, MerlinError, type Deadline } from '@sokrat/connectors/src/merlin';
import { fetchMerlinCalendar } from '@sokrat/connectors/src/merlin-ical';
import { sha256Hex } from './auth';
import { SITTING_MAX_REQUESTS, syncSittings } from './merlin-sitting';
import type { Db } from './db';
import type { StoredSitting } from '@sokrat/connectors/src/exam-sitting';
import { decryptSecret, encryptSecret, importKek, MerlinCryptoError } from './merlin-crypto';

export type FetchFn = (url: string, init: RequestInit) => Promise<Response>;
/** MERLIN_SITTING "1" turns on reading group-list PDFs (Tvoj termin); off by default: pdf.js needs more CPU than the Workers free plan's 10 ms. */
export interface MerlinEnv { MERLIN_KEK?: string; MERLIN_SITTING?: string; SITTING_READER_URL?: string; SITTING_READER_SECRET?: string }

/**
 * The remote PDF reader (services/pdf-reader on Railway): one POST with the PDF and the student's name, answered with
 * only group, time and room. Used when both env values are set, so pdf.js never runs inside this Worker's CPU limit.
 * A failure reads as unreadable for this run only (the file version is not marked as done).
 */
export function remoteReader(url: string, secret: string, fetchFn: FetchFn = (u, i) => fetch(u, i)) {
  return async (bytes: Uint8Array, student: { firstName: string; lastName: string }) => {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    const res = await fetchFn(`${url.replace(/\/$/, '')}/read`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ pdf: btoa(bin), firstName: student.firstName, lastName: student.lastName }),
      redirect: 'manual',
    });
    if (!res.ok) throw new Error('reader');
    return (await res.json()) as Awaited<ReturnType<typeof import('@sokrat/connectors/src/exam-sitting').readSitting>>;
  };
}
export type LinkKind = 'calendar' | 'token';
export interface LinkStatus { kind: LinkKind; year: string; status: string; lastSyncAt: string | null }

export const MERLIN_ORIGIN = 'https://moodle.srce.hr';
/** Honest User-Agent with a way to reach us (ASCII only). */
export const MERLIN_USER_AGENT = 'Sokrat/1.0 (student deadline reader; read-only; +https://sokrat.sokrat-api.workers.dev; simon@seifert.hr)';
/** Prefix of merlin_deadline.uid per source, so each source only cleans up its own rows. */
const SOURCE_PREFIX: Record<LinkKind, string> = { calendar: 'ical:', token: 'merlin:' };

/** At most this many Merlin requests for one student in one sync (a token sync needs about ten). */
const MAX_REQUESTS_PER_ACCOUNT = 12;

export const validYear = (y: unknown): y is string => {
  const m = typeof y === 'string' ? /^(\d{4})-(\d{4})$/.exec(y) : null;
  return !!m && Number(m[2]) === Number(m[1]) + 1;
};

const iso = (v: unknown): string | null => (v == null ? null : new Date(v as string | Date).toISOString());
const toHex = (b: Uint8Array) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
const fromHex = (h: string) => Uint8Array.from(h.match(/../g) ?? [], (x) => parseInt(x, 16));

// ---------------------------------------------------------------------------------------------------------------
// Polite HTTP: honest User-Agent, a timeout, and at most one request per gapMs per invocation (shared by every sync
// that uses the same wrapper).

export interface PoliteOpts {
  gapMs?: number;
  now?: () => number;
  sleep?: (ms: number) => Promise<void>;
  timeoutMs?: number;
  /** Called once per request that is actually sent (the cron counts subrequests with it). */
  onRequest?: () => void;
}

/** A redirect answer (3xx, or an opaque redirect) is never followed: it becomes a network failure. */
export function refuseRedirect<R extends { status: number; type?: string }>(res: R): R {
  if ((res.status >= 300 && res.status < 400) || res.type === 'opaqueredirect') throw new TypeError('redirect refused');
  return res;
}

export function politeFetch(base: FetchFn, o: PoliteOpts = {}): FetchFn {
  const gap = o.gapMs ?? 1000;
  const now = o.now ?? Date.now;
  const sleep = o.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  let last = -Infinity;
  return async (url, init) => {
    const wait = last + gap - now();
    if (wait > 0) await sleep(wait);
    last = now();
    o.onRequest?.();
    const headers = { ...(init.headers as Record<string, string> | undefined), 'User-Agent': MERLIN_USER_AGENT };
    // redirect: 'manual' and a 3xx is a failure, so a hijacked or changed Merlin never gets the request, with its token,
    // replayed elsewhere. ('error' would say the same, but Workers reject it without a compatibility flag.)
    try {
      return refuseRedirect(await base(url, { ...init, headers, redirect: 'manual', signal: AbortSignal.timeout(o.timeoutMs ?? 10_000) }));
    } catch (e) {
      // The platform's reason (TLS, DNS, timeout), scrubbed of anything URL- or token-like, so failures can be diagnosed.
      const why = e instanceof Error ? `${e.name}: ${e.message}` : 'unknown';
      console.error('merlin fetch failed', why.replace(/https?:\/\/\S+/g, '<url>').replace(/[0-9a-f]{32}/gi, '<hex>').slice(0, 200));
      throw e;
    }
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Launch answer (the same check as merlin-mcp dashboard/src/direct/launch.ts verifyLaunchAnswer).

const md5 = (s: string) => createHash('md5').update(s).digest('hex');

/** The token from a launch.php answer (`...token=BASE64`), only when its signature matches this student's passport. */
export function verifyLaunchAnswer(answer: string, year: string, passport: string): string | null {
  const m = /(?:^|[^a-z0-9_])token=([^&\s]+)/i.exec(answer.trim());
  if (!m || !passport) return null;
  try {
    const [sig, tok] = atob(decodeURIComponent(m[1]!).trim()).split(':::');
    const token = (tok ?? '').trim().toLowerCase();
    if (!/^[0-9a-f]{32}$/.test(token)) return null;
    return sig === md5(`${MERLIN_ORIGIN}/${year}${passport}`) ? token : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Passports: issued by the server, so a launch answer can only be bound to a sign-in this account started.

const PASSPORT_TTL = '15 minutes';
const MAX_LIVE_PASSPORTS = 10;
export const MAX_ATTEMPTS_PER_HOUR = 6;

/** 16 random bytes as base36 (two characters per byte). Stored only as a sha-256. */
export function newPassport(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(36).padStart(2, '0')).join('');
}

/** Issues a passport, or null when this account already has too many unused ones. */
export async function issuePassport(db: Db, accountId: string): Promise<string | null> {
  const passport = newPassport();
  const rows = await db.query(
    `WITH gc AS (DELETE FROM merlin_passport WHERE account_id = $1::uuid AND expires_at < now() RETURNING 1)
     INSERT INTO merlin_passport (passport_hash, account_id, expires_at)
     SELECT $2, $1::uuid, now() + interval '${PASSPORT_TTL}'
     WHERE (SELECT COUNT(*) FROM merlin_passport WHERE account_id = $1::uuid AND expires_at >= now()) < ${MAX_LIVE_PASSPORTS}
     RETURNING 1`, [accountId, await sha256Hex(passport)]);
  return rows.length ? passport : null;
}

/** Single use: true only for an unknown-to-nobody passport that this account was issued, unused and not expired. */
export async function consumePassport(db: Db, accountId: string, passport: string): Promise<boolean> {
  const rows = await db.query(
    'DELETE FROM merlin_passport WHERE passport_hash = $1 AND account_id = $2::uuid AND expires_at > now() RETURNING 1',
    [await sha256Hex(passport), accountId]);
  return rows.length > 0;
}

/** At most 6 connect attempts (calendar or token) per account per hour, claimed in one statement. */
export async function claimAttempt(db: Db, accountId: string): Promise<boolean> {
  const rows = await db.query(
    `WITH gc AS (DELETE FROM merlin_attempt WHERE account_id = $1::uuid AND at < now() - interval '1 hour' RETURNING 1)
     INSERT INTO merlin_attempt (account_id) SELECT $1::uuid
     WHERE (SELECT COUNT(*) FROM merlin_attempt WHERE account_id = $1::uuid AND at > now() - interval '1 hour') < ${MAX_ATTEMPTS_PER_HOUR}
     RETURNING 1`, [accountId]);
  return rows.length > 0;
}

/** One manual sync per account per 10 minutes. The conflict clause makes the claim atomic. */
export async function claimSyncLock(db: Db, accountId: string): Promise<boolean> {
  const rows = await db.query(
    `INSERT INTO merlin_sync_lock (account_id, at) VALUES ($1::uuid, now())
     ON CONFLICT (account_id) DO UPDATE SET at = now() WHERE merlin_sync_lock.at < now() - interval '10 minutes'
     RETURNING 1`, [accountId]);
  return rows.length > 0;
}

// ---------------------------------------------------------------------------------------------------------------
// Links

export async function storeLink(
  env: MerlinEnv, db: Db, accountId: string, kind: LinkKind, year: string, secret: string,
): Promise<void> {
  const { ciphertext, iv } = await encryptSecret(env.MERLIN_KEK, { accountId, kind, year }, secret);
  await db.query(
    `INSERT INTO merlin_link (account_id, kind, year, ciphertext, iv, status)
     VALUES ($1::uuid, $2, $3, decode($4, 'hex'), decode($5, 'hex'), 'pending')
     ON CONFLICT (account_id, kind, year) DO UPDATE SET ciphertext = EXCLUDED.ciphertext, iv = EXCLUDED.iv,
       status = 'pending', last_error = NULL, next_sync_after = NULL, created_at = now()`,
    [accountId, kind, year, toHex(ciphertext), toHex(iv)]);
}

/** Never selects the secret columns. */
export async function loadLinks(db: Db, accountId: string): Promise<LinkStatus[]> {
  const rows = await db.query<{ kind: LinkKind; year: string; status: string; last_sync_at: unknown }>(
    'SELECT kind, year, status, last_sync_at FROM merlin_link WHERE account_id = $1 ORDER BY kind, year', [accountId]);
  return rows.map((r) => ({ kind: r.kind, year: r.year, status: r.status, lastSyncAt: iso(r.last_sync_at) }));
}

/** Removes the secret and all synced data of one kind, or of everything, in one statement. */
export async function deleteLinks(db: Db, accountId: string, kind?: LinkKind): Promise<void> {
  if (!kind) {
    await db.query(
      `WITH a AS (DELETE FROM merlin_link WHERE account_id = $1 RETURNING 1),
            b AS (DELETE FROM merlin_deadline WHERE account_id = $1 RETURNING 1),
            c AS (DELETE FROM merlin_sitting WHERE account_id = $1 RETURNING 1)
       DELETE FROM merlin_studies WHERE account_id = $1`, [accountId]);
  } else if (kind === 'calendar') {
    await db.query(
      `WITH a AS (DELETE FROM merlin_link WHERE account_id = $1 AND kind = 'calendar' RETURNING 1)
       DELETE FROM merlin_deadline WHERE account_id = $1 AND starts_with(uid, 'ical:')`, [accountId]);
  } else {
    await db.query(
      `WITH a AS (DELETE FROM merlin_link WHERE account_id = $1 AND kind = 'token' RETURNING 1),
            b AS (DELETE FROM merlin_deadline WHERE account_id = $1 AND starts_with(uid, 'merlin:') RETURNING 1),
            c AS (DELETE FROM merlin_sitting WHERE account_id = $1 RETURNING 1)
       DELETE FROM merlin_studies WHERE account_id = $1`, [accountId]);
  }
}

/**
 * Turns Merlin on or off for every account made with the invite label. Turning it off also erases the accounts' Merlin
 * data in the same statement. Returns the number of accounts changed.
 */
export async function setMerlinEnabled(db: Db, label: string, enabled: boolean): Promise<number> {
  const rows = await db.query(
    `WITH a AS (
       UPDATE account SET merlin_enabled = $2 WHERE invite_hash IN (SELECT code_hash FROM invite WHERE label = $1) RETURNING id
     ), l AS (DELETE FROM merlin_link WHERE NOT $2 AND account_id IN (SELECT id FROM a) RETURNING 1),
        d AS (DELETE FROM merlin_deadline WHERE NOT $2 AND account_id IN (SELECT id FROM a) RETURNING 1),
        s AS (DELETE FROM merlin_studies WHERE NOT $2 AND account_id IN (SELECT id FROM a) RETURNING 1),
        t AS (DELETE FROM merlin_sitting WHERE NOT $2 AND account_id IN (SELECT id FROM a) RETURNING 1),
        p AS (DELETE FROM merlin_passport WHERE NOT $2 AND account_id IN (SELECT id FROM a) RETURNING 1)
     SELECT id FROM a`, [label, enabled]);
  return rows.length;
}

/** What the student sees of a sitting: their own group, time and room, or only "the list is posted, open it". */
export type PublicSitting =
  | { group: string | null; from: string | null; to: string | null; room: string | null; fileName: string; postedAt: string }
  | { listPosted: true; url: string };

export function publicSitting(d: StoredSitting): PublicSitting {
  if (d.listPosted) return { listPosted: true, url: d.url ?? '' };
  return { group: d.group ?? null, from: d.from ?? null, to: d.to ?? null, room: d.room ?? null, fileName: d.fileName, postedAt: d.postedAt };
}

export interface MerlinData {
  deadlines: { uid: string; year: string; title: string; course: string; dueAt: string; url: string; kind: string; sitting?: PublicSitting }[];
  studies: Record<string, unknown> | null;
}

export async function loadData(db: Db, accountId: string): Promise<MerlinData> {
  const d = await db.query<{ uid: string; year: string; title: string; course: string; due_at: unknown; url: string; kind: string }>(
    'SELECT uid, year, title, course, due_at, url, kind FROM merlin_deadline WHERE account_id = $1 ORDER BY due_at, uid', [accountId]);
  const [s] = await db.query<{ year: string; data: Record<string, unknown>; updated_at: unknown }>(
    'SELECT year, data, updated_at FROM merlin_studies WHERE account_id = $1 ORDER BY year DESC LIMIT 1', [accountId]);
  const sit = await db.query<{ year: string; deadline_uid: string; data: StoredSitting }>(
    'SELECT year, deadline_uid, data FROM merlin_sitting WHERE account_id = $1', [accountId]);
  const sittings = new Map(sit.map((r) => [`${r.year}|${r.deadline_uid}`, publicSitting(r.data)]));
  return {
    deadlines: mergeDeadlines(d.map((r) => ({ uid: r.uid, year: r.year, title: r.title, course: r.course, dueAt: iso(r.due_at)!, url: r.url, kind: r.kind })), ownGroupsByCourse(s?.data))
      .map((r) => { const x = sittings.get(`${r.year}|${r.uid}`); return x ? { ...r, sitting: x } : r; }),
    studies: s ? { ...s.data, year: s.year, updatedAt: iso(s.updated_at) } : null,
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Writing synced data. Called only after a successful fetch, so a failed fetch never removes anything.

async function applyDeadlines(db: Db, accountId: string, kind: LinkKind, year: string, deadlines: Deadline[]): Promise<void> {
  const byUid = new Map<string, unknown>();
  for (const d of deadlines) {
    byUid.set(d.id, { uid: d.id, title: d.title, course: d.courseName || d.courseShort, due_at: d.dueAt, url: d.url, kind: d.kind });
  }
  await db.query(
    `WITH incoming AS (
       SELECT * FROM jsonb_to_recordset($3::jsonb) AS x(uid text, title text, course text, due_at timestamptz, url text, kind text)
     ), up AS (
       INSERT INTO merlin_deadline (account_id, uid, year, title, course, due_at, url, kind)
       SELECT $1::uuid, uid, $2, title, course, due_at, url, kind FROM incoming
       -- Only while the link still exists: a sync that began before the student erased their data writes nothing.
       WHERE EXISTS (SELECT 1 FROM merlin_link WHERE account_id = $1::uuid AND kind = $5 AND year = $2)
       ON CONFLICT (account_id, year, uid) DO UPDATE SET title = EXCLUDED.title, course = EXCLUDED.course,
         due_at = EXCLUDED.due_at, url = EXCLUDED.url, kind = EXCLUDED.kind
       RETURNING 1
     ), gc AS (
       DELETE FROM merlin_sitting s WHERE s.account_id = $1::uuid AND s.year = $2 AND starts_with(s.deadline_uid, $4)
         AND s.deadline_uid NOT IN (SELECT uid FROM incoming) RETURNING 1
     )
     DELETE FROM merlin_deadline d WHERE d.account_id = $1::uuid AND d.year = $2 AND starts_with(d.uid, $4)
       AND d.uid NOT IN (SELECT uid FROM incoming)`,
    [accountId, year, JSON.stringify([...byUid.values()]), SOURCE_PREFIX[kind], kind]);
}

async function applyStudies(db: Db, accountId: string, year: string, data: unknown): Promise<void> {
  await db.query(
    `INSERT INTO merlin_studies (account_id, year, data, updated_at) SELECT $1::uuid, $2, $3::jsonb, now()
     WHERE EXISTS (SELECT 1 FROM merlin_link WHERE account_id = $1::uuid AND kind = 'token' AND year = $2)
     ON CONFLICT (account_id, year) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
    [accountId, year, JSON.stringify(data)]);
}

// ---------------------------------------------------------------------------------------------------------------
// Sync one account

export interface SyncOutcome {
  accountId: string;
  links: LinkStatus[];
  /** Merlin answered 429 or 503: stop calling it for now. Nothing was changed for that link. */
  backoff: boolean;
  requests: number;
}

export interface SyncOpts {
  now?: Date;
  /** Sync only this link (also when it is 'relogin'); by default every link that is not 'relogin'. */
  only?: { kind: LinkKind; year: string };
  /** Subrequests the run still has (the cron passes it): "Tvoj termin" is skipped when it is low. */
  spare?: () => number;
  /** Calendar deadlines already fetched (the confirmation fetch in PUT /v1/merlin/calendar), so Merlin is hit once. */
  calendar?: Deadline[];
}

/** How long the cron leaves an account alone after Merlin answered 429 or 503. */
const BACKOFF = '4 hours';

type Verdict = { status: 'ok' | 'relogin' | 'error'; code: string | null } | { status: 'backoff'; code: 'backoff' };

function classify(code: string, httpStatus: number, capHit: boolean): Verdict {
  if (capHit) return { status: 'error', code: 'budget' };
  if (code === 'invalidtoken') return { status: 'relogin', code };
  if (code === 'http' || code === 'network') {
    if (httpStatus === 401 || httpStatus === 403) return { status: 'relogin', code: 'http' };
    if (httpStatus === 429 || httpStatus === 503) return { status: 'backoff', code: 'backoff' };
  }
  return { status: 'error', code };
}

export async function syncAccount(
  env: MerlinEnv, db: Db, accountId: string, fetchFn: FetchFn, opts: SyncOpts = {},
): Promise<SyncOutcome> {
  await importKek(env.MERLIN_KEK); // fail clearly, and before any Merlin request, when the key is missing
  const now = opts.now ?? new Date();
  const rows = await db.query<{ kind: LinkKind; year: string; ct: string; iv: string }>(
    `SELECT kind, year, encode(ciphertext, 'hex') AS ct, encode(iv, 'hex') AS iv FROM merlin_link
     WHERE account_id = $1 AND ${opts.only ? 'kind = $2 AND year = $3' : "status <> 'relogin'"} ORDER BY kind, year`,
    opts.only ? [accountId, opts.only.kind, opts.only.year] : [accountId]);

  // Counts requests, caps them per account, and remembers the last HTTP status (the Merlin client hides it).
  let requests = 0;
  let capHit = false;
  let httpStatus = 0;
  const f: FetchFn = async (url, init) => {
    if (requests >= MAX_REQUESTS_PER_ACCOUNT) {
      capHit = true;
      throw new Error('request cap');
    }
    requests++;
    const res = refuseRedirect(await fetchFn(url, { ...init, redirect: 'manual' }));
    httpStatus = res.status;
    return res;
  };

  // "Tvoj termin" has its own slice: at most SITTING_MAX_REQUESTS Merlin requests, counted apart from the sync's own.
  let sittingRequests = 0;
  let sittingCapped = false;
  const sf: FetchFn = async (url, init) => {
    if (sittingRequests >= SITTING_MAX_REQUESTS) {
      sittingCapped = true;
      throw new Error('request cap');
    }
    sittingRequests++;
    return refuseRedirect(await fetchFn(url, { ...init, redirect: 'manual' }));
  };

  const out: SyncOutcome = { accountId, links: [], backoff: false, requests: 0 };
  for (const row of rows) {
    const ctx = { accountId, kind: row.kind, year: row.year };
    let verdict: Verdict = { status: 'ok', code: null };
    httpStatus = 0;
    capHit = false;
    try {
      const secret = await decryptSecret(env.MERLIN_KEK, ctx, fromHex(row.ct), fromHex(row.iv));
      if (row.kind === 'calendar') {
        let deadlines = opts.calendar;
        if (!deadlines) {
          const r = await fetchMerlinCalendar(secret, f, { now });
          if (!r.ok) throw new MerlinError(r.reason);
          deadlines = r.deadlines;
        }
        await applyDeadlines(db, accountId, 'calendar', row.year, deadlines);
      } else {
        const client = createMerlinClient({ site: `${MERLIN_ORIGIN}/${row.year}`, token: secret, fetch: f });
        await applyStudies(db, accountId, row.year, await client.myStudies());
        const deadlines = await client.deadlines(now);
        await applyDeadlines(db, accountId, 'token', row.year, deadlines);
        if (env.MERLIN_SITTING === '1') try {
          await syncSittings({
            db, accountId, year: row.year, origin: MERLIN_ORIGIN, token: secret, now, deadlines, fetch: sf,
            student: await client.identity(), capped: () => sittingCapped,
            ...(opts.spare ? { spare: opts.spare } : {}),
            ...(env.SITTING_READER_URL && env.SITTING_READER_SECRET ? { read: remoteReader(env.SITTING_READER_URL, env.SITTING_READER_SECRET) } : {}),
            client: createMerlinClient({ site: `${MERLIN_ORIGIN}/${row.year}`, token: secret, fetch: sf }),
          });
        } catch (e) {
          // Never fails the sync, and never says more than the class: a message could hold a url or a name.
          console.error('merlin sitting failed', e instanceof Error ? e.name : 'error');
        }
      }
    } catch (e) {
      if (e instanceof MerlinCryptoError) {
        // The key changed or the row was moved: unreadable for good, the student reconnects.
        verdict = { status: 'relogin', code: 'decrypt' };
      } else if (e instanceof MerlinError) {
        verdict = classify(e.code, httpStatus, capHit);
      } else {
        throw e;
      }
    }
    if (verdict.status === 'backoff') {
      // Leave status and last_sync_at alone so the next run retries first; just note why.
      // Also push the account's next cron turn a few hours out, or it stays the oldest and stalls every run.
      await db.query(
        `UPDATE merlin_link SET next_sync_after = now() + interval '${BACKOFF}',
           last_error = CASE WHEN kind = $2 AND year = $3 THEN $4 ELSE last_error END
         WHERE account_id = $1 AND status <> 'relogin'`,
        [accountId, row.kind, row.year, verdict.code]);
      out.backoff = true;
      const [l] = (await loadLinks(db, accountId)).filter((x) => x.kind === row.kind && x.year === row.year);
      if (l) out.links.push(l);
      break;
    }
    // last_sync_at is the last attempt that reached Merlin (it spaces the cron and the manual sync); status says how it went.
    const [l] = await db.query<{ last_sync_at: unknown }>(
      `UPDATE merlin_link SET status = $4, last_error = $5, last_sync_at = now(), next_sync_after = NULL
       WHERE account_id = $1 AND kind = $2 AND year = $3 RETURNING last_sync_at`,
      [accountId, row.kind, row.year, verdict.status, verdict.code]);
    out.links.push({ kind: row.kind, year: row.year, status: verdict.status, lastSyncAt: iso(l?.last_sync_at) });
  }
  out.requests = requests + sittingRequests;
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// The cron

export interface CronOpts extends PoliteOpts {
  /** Wall-clock budget for one run; no new student is started after it. */
  budgetMs?: number;
  /** Subrequest limit of the Worker plan (50 on Workers Free); Merlin requests and database queries both count. */
  maxSubrequests?: number;
  batchSize?: number;
}

export interface CronResult {
  accounts: number;
  subrequests: number;
  stopped: 'done' | 'budget' | 'subrequests' | 'backoff';
}

/** Subrequests kept free for one more student (database queries plus the Merlin requests of a typical sync). */
const PER_ACCOUNT_RESERVE = 16;
/** Accounts not seen for this long are not synced (their app is gone; retention deletes them later). */
const IDLE_AFTER = '60 days';
/** Syncs a student at most about once a day. */
const MIN_AGE = '20 hours';

/** Cron limits from the Worker vars MERLIN_CRON_BUDGET_MS and MERLIN_CRON_MAX_SUBREQUESTS (unset or invalid: the defaults). */
export function cronLimitsFromEnv(env: { MERLIN_CRON_BUDGET_MS?: string; MERLIN_CRON_MAX_SUBREQUESTS?: string }): Pick<CronOpts, 'budgetMs' | 'maxSubrequests'> {
  const num = (v: string | undefined) => (v !== undefined && /^\d{1,9}$/.test(v.trim()) && Number(v) > 0 ? Number(v) : undefined);
  const budgetMs = num(env.MERLIN_CRON_BUDGET_MS);
  const maxSubrequests = num(env.MERLIN_CRON_MAX_SUBREQUESTS);
  return { ...(budgetMs ? { budgetMs } : {}), ...(maxSubrequests ? { maxSubrequests } : {}) };
}

export async function syncAllMerlin(env: MerlinEnv, db: Db, fetchFn: FetchFn, opts: CronOpts = {}): Promise<CronResult> {
  await importKek(env.MERLIN_KEK);
  const clock = opts.now ?? Date.now;
  const start = clock();
  const budgetMs = opts.budgetMs ?? 20_000;
  const maxSub = opts.maxSubrequests ?? 45;
  const batch = opts.batchSize ?? 20;
  let used = 0;
  const counted: Db = { query: (q, p) => (used++, db.query(q, p)) as never };
  const http = politeFetch(fetchFn, { ...opts, now: clock, onRequest: () => void used++ });
  const done = new Set<string>();
  const result: CronResult = { accounts: 0, subrequests: 0, stopped: 'done' };
  const stopWhy = (): CronResult['stopped'] | null =>
    clock() - start >= budgetMs ? 'budget' : used + PER_ACCOUNT_RESERVE > maxSub ? 'subrequests' : null;

  outer: for (;;) {
    let why = stopWhy();
    if (why) { result.stopped = why; break; }
    // Oldest attempt first; never-synced links first of all. Revoked testers and links that need a reconnect are skipped.
    const ids = await counted.query<{ id: string }>(
      `SELECT l.account_id::text AS id FROM merlin_link l
       JOIN account a ON a.id = l.account_id LEFT JOIN invite i ON i.code_hash = a.invite_hash
       WHERE l.status <> 'relogin' AND NOT COALESCE(i.revoked, false)
         AND a.merlin_enabled AND a.last_seen_at > now() - interval '${IDLE_AFTER}'
         AND (l.next_sync_after IS NULL OR l.next_sync_after <= now())
         AND l.account_id::text NOT IN (SELECT jsonb_array_elements_text($2::jsonb))
       GROUP BY l.account_id
       HAVING MIN(COALESCE(l.last_sync_at, 'epoch')) < now() - interval '${MIN_AGE}'
       ORDER BY MIN(COALESCE(l.last_sync_at, 'epoch')), l.account_id LIMIT $1`,
      [batch, JSON.stringify([...done])]);
    if (ids.length === 0) break;
    for (const { id } of ids) {
      why = stopWhy();
      if (why) { result.stopped = why; break outer; }
      done.add(id);
      try {
        const o = await syncAccount(env, counted, id, http, { spare: () => maxSub - used });
        result.accounts++;
        if (o.backoff) { result.stopped = 'backoff'; break outer; }
      } catch (e) {
        // One student's failure (a database error) must not stop the others. Name only: the message could hold SQL.
        console.error('merlin sync failed', e instanceof Error ? e.name : 'error');
      }
    }
  }
  result.subrequests = used;
  return result;
}

/** Merlin's Croatian due marker ("Rok za X"): shown without it. */
const DUE_PREFIX = /^rok za\s+/i;
const titleKey = (t: string) => t.replace(DUE_PREFIX, '').toLowerCase().replace(/\s+/g, ' ').trim();

/** "Kolokvij - G1", "Excel (G3)", "Test g 2": a per-group copy of one activity (rule from Simon's task_radar.py). */
const GROUP_TOKEN = /(^|[\s(-])(g\s?\d+)\b\)?/i;

/** Splits a per-group copy into its base title and group label ("G1"), or null when the title names no group. */
export function groupOf(title: string): { base: string; group: string } | null {
  const m = GROUP_TOKEN.exec(title);
  if (!m) return null;
  const group = m[2]!.replace(/\s+/g, '').toUpperCase();
  const base = (title.slice(0, m.index) + (m[1] === '(' ? '' : m[1]) + title.slice(m.index + m[0].length))
    .replace(/\(\s*\)/g, '').replace(/\s*[-:]\s*$/, '').replace(/\s+-\s+-\s+/g, ' - ').replace(/\s{2,}/g, ' ').trim();
  return base ? { base, group } : null;
}

export interface GroupTime { group: string; dueAt: string }

/** "G3", "Grupa 3", "grupa G3", "3. grupa" to "G3"; anything else to null. */
export function groupLabel(name: string): string | null {
  const m = /\bg(?:rupa)?\s*g?\s*(\d+)\b/i.exec(name) ?? /\b(\d+)\.?\s*grupa\b/i.exec(name);
  return m ? `G${Number(m[1])}` : null;
}

/** Course name (lowercased) to the student's own group labels, from stored Moj studij data. */
export function ownGroupsByCourse(studies: unknown): Map<string, Set<string>> {
  const out = new Map<string, Set<string>>();
  const courses = (studies as { courses?: unknown } | null | undefined)?.courses;
  if (!Array.isArray(courses)) return out;
  for (const c of courses) {
    const x = (c ?? {}) as { name?: unknown; groups?: unknown };
    if (typeof x.name !== 'string' || !Array.isArray(x.groups)) continue;
    const labels = new Set(x.groups.flatMap((g) => (typeof g === 'string' && groupLabel(g) ? [groupLabel(g)!] : [])));
    if (labels.size) out.set(x.name.trim().toLowerCase(), labels);
  }
  return out;
}

/**
 * A student with both a calendar link and full access gets every deadline twice (ical: and merlin: rows). Keep one per
 * (year, due time, title), preferring the full-access row, which carries the course name; strip "Rok za" from titles.
 * Then per-group copies of one activity ("Kolokvij - G1", "Kolokvij - G2") become one entry at the earliest time,
 * with every group and its time in `groups`.
 */
export function mergeDeadlines<T extends { uid: string; year: string; title: string; dueAt: string; course?: string }>(
  rows: T[], own: Map<string, Set<string>> = new Map(),
): (T & { groups?: GroupTime[]; ownGroup?: string })[] {
  const byKey = new Map<string, T>();
  for (const r of rows) {
    const clean = { ...r, title: r.title.replace(DUE_PREFIX, '').trim() || r.title };
    const key = `${r.year}|${r.dueAt}|${titleKey(r.title)}`;
    const have = byKey.get(key);
    if (!have || (have.uid.startsWith('ical:') && r.uid.startsWith('merlin:'))) byKey.set(key, clean);
  }
  const out: (T & { groups?: GroupTime[] })[] = [];
  const groups = new Map<string, (T & { groups: GroupTime[] })>();
  for (const r of [...byKey.values()].sort((a, b) => a.dueAt.localeCompare(b.dueAt) || a.uid.localeCompare(b.uid))) {
    const g = groupOf(r.title);
    if (!g) { out.push(r); continue; }
    const key = `${r.year}|${r.course ?? ''}|${g.base.toLowerCase()}`;
    const have = groups.get(key);
    if (have) {
      if (!have.groups.some((x) => x.group === g.group && x.dueAt === r.dueAt)) have.groups.push({ group: g.group, dueAt: r.dueAt });
      continue;
    }
    const first = { ...r, title: g.base, groups: [{ group: g.group, dueAt: r.dueAt }] };
    groups.set(key, first);
    out.push(first);
  }
  for (const v of groups.values()) {
    v.groups.sort((a, b) => a.group.localeCompare(b.group, 'hr', { numeric: true }));
    // The student's own group (full access): show that copy's time first.
    const mine = own.get((v.course ?? '').trim().toLowerCase());
    const hit = mine && v.groups.find((g) => mine.has(g.group));
    if (hit) Object.assign(v, { ownGroup: hit.group, dueAt: hit.dueAt });
    // A single copy is not a merge: keep its original title so nothing looks renamed.
    if (v.groups.length === 1 && !hit) { delete (v as { groups?: GroupTime[] }).groups; }
  }
  return out.sort((a, b) => a.dueAt.localeCompare(b.dueAt) || a.uid.localeCompare(b.uid));
}
