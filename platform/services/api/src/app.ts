import { Hono, type Context } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { cors } from 'hono/cors';
import { formatRecoveryKey, newRecoveryKey, newToken, normalizeRecoveryKey, sha256Hex } from './auth';
import { isForeignKeyError, type Db } from './db';
import { normalizeInviteCode } from './invite';
import {
  claimAttempt, claimSyncLock, consumePassport, deleteLinks, issuePassport, loadData, loadLinks, politeFetch, storeLink,
  syncAccount, validYear, verifyLaunchAnswer, MERLIN_ORIGIN,
  type FetchFn,
} from './merlin-cloud';
import { importKek, MerlinKeyError } from './merlin-crypto';
import { createMerlinClient } from '@sokrat/connectors/src/merlin';
import { fetchMerlinCalendar, parseMerlinCalendarUrl } from '@sokrat/connectors/src/merlin-ical';
import { BadRequest, parseSyncRequest, pull, push } from './sync';
import { issueSessionToken, SESSION_PREFIX, verifySessionToken } from './session-token';
import { createStudyVerifier, looksLikeJwt, type StudyVerifier } from './study-auth';

/** Workers rate limiting binding (absent in tests and local dev, then nothing is limited). */
export interface RateLimiter {
  limit(o: { key: string }): Promise<{ success: boolean }>;
}

export interface Deps {
  db: (c: Context) => Db;
  courseIds: (c: Context) => Promise<Set<string>>;
  ipLimit?: (c: Context) => RateLimiter | undefined;
  accountLimit?: (c: Context) => RateLimiter | undefined;
  /** True while only invited testers may create accounts (Worker var INVITES_REQUIRED = "1"). */
  invitesRequired?: (c: Context) => boolean;
  /** Verifies Sokrat Study (Supabase) access tokens. Defaults to the real issuer with the global fetch. */
  study?: StudyVerifier;
  /** HMAC key for short-lived API session tokens (Worker secret SESSION_KEY). Unset: POST /v1/session answers 503. */
  sessionKey?: (c: Context) => string | undefined;
  /** True when localhost:5173 may call the API (Worker var DEV_CORS = "1"). Never in production. */
  devCors?: (c: Context) => boolean;
  /** Shared secret for POST /internal/account/delete (Worker secret INTERNAL_DELETE_SECRET). Unset: the route answers 503. */
  internalDeleteSecret?: (c: Context) => string | undefined;
  /** Cloud Merlin sync. Without a key (Worker secret MERLIN_KEK) the Merlin routes answer 503. */
  merlin?: {
    kek: (c: Context) => string | undefined;
    /** "1" turns on Tvoj termin (MERLIN_SITTING); tests set it, production reads the Worker var. */
    sitting?: (c: Context) => string | undefined;
    /** The fetch used for Merlin (a fake in tests). Defaults to the global fetch. */
    fetch?: (c: Context) => FetchFn;
    /** Minimum gap between Merlin requests within one API request. Default 1000. */
    gapMs?: number;
  };
}

type Vars = { Variables: { accountId: string; tokenHash: string; merlinEnabled: boolean; viaStudy: boolean; cid: string; studyExp: number | null } };

export const WEB_ORIGINS = ['https://sokrat.sokrat-api.workers.dev', 'https://www.sokratstudy.com'];
/** Only added when the Worker var DEV_CORS is "1" (local development). */
export const DEV_ORIGIN = 'http://localhost:5173';

const ip = (c: Context) => c.req.header('cf-connecting-ip') ?? 'local';

export function createApp(deps: Deps) {
  const app = new Hono<Vars>();
  const study = deps.study ?? createStudyVerifier();

  // The Sokrat web app (apps/web, served at /app/ on the site) calls this API from another origin. Bearer tokens, no
  // cookies, so no credentials. The phone app sends no Origin and is unaffected.
  app.use('*', cors({
    origin: (o, c) => (WEB_ORIGINS.includes(o) || (o === DEV_ORIGIN && deps.devCors?.(c) === true) ? o : null),
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowHeaders: ['Authorization', 'Content-Type'],
    maxAge: 86400,
  }));
  app.use('*', bodyLimit({ maxSize: 1024 * 1024, onError: (c) => c.json({ error: 'too_large' }, 413) }));
  app.onError((e, c) => {
    if (e instanceof BadRequest) return c.json({ error: 'bad_request', field: e.message }, 400);
    if (e instanceof MerlinKeyError) {
      console.error('merlin key', e.name);
      return c.json({ error: 'merlin_unavailable' }, 503);
    }
    // Never echo the error: it may hold SQL with parameters.
    // A database error's SQLSTATE code is safe and is the only useful clue.
    console.error('unhandled', e instanceof Error ? e.name : 'error', (e as { code?: unknown }).code ?? '');
    return c.json({ error: 'server' }, 500);
  });

  const limitIp = async (c: Context) => {
    const rl = deps.ipLimit?.(c);
    return !rl || (await rl.limit({ key: ip(c) })).success;
  };

  type AuthRow = { account_id: string; revoked: boolean | null; merlin_enabled: boolean };

  /** Session token (old way) or a Sokrat Study access token (a JWT). Everything downstream uses accountId only. */
  const auth = async (c: Context<Vars>, next: () => Promise<void>) => {
    const h = c.req.header('authorization') ?? '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : '';
    const db = deps.db(c);
    let row: AuthRow | undefined;
    let tokenHash = '';
    let viaStudy = false;
    let sub: string | null = null;
    let cid = 'first-party';
    let studyExp: number | null = null;
    if (token.startsWith(SESSION_PREFIX)) {
      // Our own short-lived token. It can never renew itself: /v1/session wants the Supabase token.
      const key = deps.sessionKey?.(c);
      const s = key && c.req.path !== '/v1/session' ? await verifySessionToken(key, token) : null;
      if (s) ({ sub, cid } = s);
    } else if (looksLikeJwt(token)) {
      const v = study.verifyClaims ? await study.verifyClaims(token) : null;
      if (v) ({ sub, cid, exp: studyExp } = v);
      else if (!study.verifyClaims) sub = await study.verify(token);
    }
    if (sub) {
      viaStudy = true;
      const find = () => db.query<AuthRow>(
        `SELECT a.id AS account_id, i.revoked, a.merlin_enabled FROM account a
         LEFT JOIN invite i ON i.code_hash = a.invite_hash WHERE a.study_user_id = $1`, [sub]);
      row = (await find())[0];
      if (!row) {
        // A Sokrat Study user needs no invite. A racing first request is absorbed by the unique column.
        // On Supabase the row must point at a real user: a token can outlive its deleted user by up to an hour, and
        // then no account is made (row stays empty, so the answer is 401).
        try {
          await db.query('INSERT INTO account (study_user_id) VALUES ($1) ON CONFLICT (study_user_id) DO NOTHING', [sub]);
        } catch (e) {
          if (!isForeignKeyError(e)) throw e;
        }
        row = (await find())[0];
      }
    } else {
      if (token.startsWith(SESSION_PREFIX)) return c.json({ error: 'unauthorized' }, 401);
      if (token.length < 40 || token.length > 64) return c.json({ error: 'unauthorized' }, 401);
      tokenHash = await sha256Hex(token);
      // One query: session -> account -> invite. Accounts without an invite have revoked = NULL.
      row = (await db.query<AuthRow>(
        `SELECT s.account_id, i.revoked, a.merlin_enabled FROM session s JOIN account a ON a.id = s.account_id
         LEFT JOIN invite i ON i.code_hash = a.invite_hash WHERE s.token_hash = $1`, [tokenHash]))[0];
    }
    if (!row) {
      // Guessing tokens costs a lookup each, so failures count against the IP limit.
      if (!(await limitIp(c))) return c.json({ error: 'rate_limited' }, 429);
      return c.json({ error: 'unauthorized' }, 401);
    }
    // A revoked tester can still read and erase their own account (GDPR erasure); everything else is closed.
    const ownAccount = c.req.path === '/v1/account' && (c.req.method === 'DELETE' || c.req.method === 'GET');
    if (row.revoked && !ownAccount) return c.json({ error: 'invite_revoked' }, 403);
    const rl = deps.accountLimit?.(c);
    if (rl && !(await rl.limit({ key: row.account_id })).success) return c.json({ error: 'rate_limited' }, 429);
    c.set('accountId', row.account_id);
    c.set('tokenHash', tokenHash);
    c.set('merlinEnabled', row.merlin_enabled);
    c.set('viaStudy', viaStudy);
    c.set('cid', cid);
    c.set('studyExp', studyExp);
    await next();
  };

  async function newSession(db: Db, accountId: string): Promise<string> {
    const token = newToken();
    await db.query('INSERT INTO session (token_hash, account_id) VALUES ($1, $2)', [await sha256Hex(token), accountId]);
    return token;
  }

  // Exchanges the Supabase access token for our own 15-minute token, so the Supabase one is sent only here.
  app.post('/v1/session', auth, async (c) => {
    const key = deps.sessionKey?.(c);
    if (!key) return c.json({ error: 'session_unavailable' }, 503);
    if (!c.get('viaStudy')) return c.json({ error: 'study_account' }, 403);
    const [row] = await deps.db(c).query<{ study_user_id: string | null }>('SELECT study_user_id FROM account WHERE id = $1', [c.get('accountId')]);
    if (!row?.study_user_id) return c.json({ error: 'unauthorized' }, 401);
    // Only a Supabase token with a known expiry, still valid now (no leeway), can be exchanged.
    const studyExp = c.get('studyExp');
    if (studyExp === null || studyExp * 1000 <= Date.now()) return c.json({ error: 'unauthorized' }, 401);
    return c.json(await issueSessionToken(key, row.study_user_id, c.get('cid'), Date.now(), studyExp));
  });

  app.get('/v1/status', (c) => c.json({ ok: true }));

  /** The hash of a typed invite code, or null when the input is missing or cannot be a code. */
  async function inviteHash(code: unknown): Promise<string | null> {
    const n = typeof code === 'string' ? normalizeInviteCode(code) : null;
    return n ? sha256Hex(n) : null;
  }

  // Lets the app unlock beta features locally. Does not consume a use.
  app.post('/v1/invite/check', async (c) => {
    if (!(await limitIp(c))) return c.json({ error: 'rate_limited' }, 429);
    const body = await c.req.json<{ code?: unknown }>().catch(() => ({}) as { code?: unknown });
    const hash = await inviteHash(body.code);
    const rows = hash
      ? await deps.db(c).query('SELECT 1 FROM invite WHERE code_hash = $1 AND NOT revoked AND uses < max_uses', [hash])
      : [];
    return rows[0] ? c.json({ ok: true }) : c.json({ error: 'invite_invalid' }, 404);
  });

  app.post('/v1/account', async (c) => {
    if (!(await limitIp(c))) return c.json({ error: 'rate_limited' }, 429);
    const body = await c.req.json<{ invite?: unknown }>().catch(() => ({}) as { invite?: unknown });
    const db = deps.db(c);
    let row: { id: string } | undefined;
    if (body.invite === undefined && !deps.invitesRequired?.(c)) {
      [row] = await db.query<{ id: string }>('INSERT INTO account DEFAULT VALUES RETURNING id');
    } else {
      const hash = await inviteHash(body.invite);
      if (!hash) return c.json({ error: 'invite_invalid' }, 403);
      // One statement: the use is taken and the account created together. Two signups racing for the last use cannot
      // both win, and a failed insert cannot burn a use.
      [row] = await db.query<{ id: string }>(
        `WITH used AS (
           UPDATE invite SET uses = uses + 1 WHERE code_hash = $1 AND NOT revoked AND uses < max_uses RETURNING code_hash
         ) INSERT INTO account (invite_hash) SELECT code_hash FROM used RETURNING id`, [hash]);
      if (!row) return c.json({ error: 'invite_invalid' }, 403);
    }
    return c.json({ token: await newSession(db, row!.id) }, 201);
  });

  app.post('/v1/account/recovery-key', auth, async (c) => {
    // A Sokrat Study sign-in must not mint a second, permanent credential (it would outlive a revoked Study login).
    if (c.get('viaStudy')) return c.json({ error: 'study_account' }, 403);
    // A new key signs out every other phone, so a leaked old key (and sessions made with it) stops working.
    const key = newRecoveryKey();
    const db = deps.db(c);
    // Sessions first: if the second statement fails, the old key still works but no leaked session survives.
    await db.query('DELETE FROM session WHERE account_id = $1 AND token_hash <> $2', [c.get('accountId'), c.get('tokenHash')]);
    await db.query('UPDATE account SET recovery_hash = $2 WHERE id = $1', [c.get('accountId'), await sha256Hex(key)]);
    return c.json({ key: formatRecoveryKey(key) });
  });

  app.get('/v1/account', auth, async (c) => {
    const [row] = await deps.db(c).query<{ has_key: boolean; linked: boolean }>(
      'SELECT recovery_hash IS NOT NULL AS has_key, study_user_id IS NOT NULL AS linked FROM account WHERE id = $1', [c.get('accountId')]);
    return c.json({ hasRecoveryKey: !!row?.has_key, studyLinked: !!row?.linked });
  });

  // Links the signed-in (old session) account to a Sokrat Study account, so its data carries over.
  app.post('/v1/account/link', auth, async (c) => {
    if (c.get('viaStudy')) return c.json({ error: 'already_linked' }, 409);
    const body = await c.req.json<{ studyToken?: unknown }>().catch(() => ({}) as { studyToken?: unknown });
    const sub = typeof body.studyToken === 'string' && looksLikeJwt(body.studyToken) ? await study.verify(body.studyToken) : null;
    if (!sub) {
      if (!(await limitIp(c))) return c.json({ error: 'rate_limited' }, 429);
      return c.json({ error: 'study_token_invalid' }, 401);
    }
    const db = deps.db(c);
    const id = c.get('accountId');
    const [cur] = await db.query<{ study_user_id: string | null }>('SELECT study_user_id FROM account WHERE id = $1', [id]);
    if (cur?.study_user_id === sub) return c.json({ studyLinked: true });
    if (cur?.study_user_id) return c.json({ error: 'already_linked' }, 409);
    const taken = await db.query('SELECT 1 FROM account WHERE study_user_id = $1', [sub]);
    if (taken[0]) return c.json({ error: 'already_linked' }, 409);
    try {
      await db.query('UPDATE account SET study_user_id = $2 WHERE id = $1 AND study_user_id IS NULL', [id, sub]);
    } catch (e) {
      if (isForeignKeyError(e)) return c.json({ error: 'study_token_invalid' }, 401);
      // The unique column refused it: another account took this Study user between the check and the update.
      return c.json({ error: 'already_linked' }, 409);
    }
    return c.json({ studyLinked: true });
  });

  app.post('/v1/account/restore', async (c) => {
    if (!(await limitIp(c))) return c.json({ error: 'rate_limited' }, 429);
    const body = await c.req.json<{ key?: unknown }>().catch(() => ({}) as { key?: unknown });
    const key = typeof body.key === 'string' ? normalizeRecoveryKey(body.key) : null;
    if (!key) return c.json({ error: 'bad_key' }, 400);
    const db = deps.db(c);
    const [row] = await db.query<{ id: string; revoked: boolean | null }>(
      `SELECT a.id, i.revoked FROM account a LEFT JOIN invite i ON i.code_hash = a.invite_hash WHERE a.recovery_hash = $1`,
      [await sha256Hex(key)]);
    if (!row) return c.json({ error: 'unknown_key' }, 404);
    // No invite needed (the account already had one), but a revoked invite ends the account's access.
    if (row.revoked) return c.json({ error: 'invite_revoked' }, 403);
    // The phone's previous anonymous account (sent as the bearer) would be left with no token and no key, so nobody
    // could ever erase it. Its progress is pushed into the restored account by the phone, so delete it, unless it has
    // a recovery key of its own (another phone may still use it) or a Sokrat Study login (the student signs in with that).
    const h = c.req.header('authorization') ?? '';
    if (h.startsWith('Bearer ')) {
      await db.query(
        `DELETE FROM account a USING session s WHERE s.token_hash = $1 AND a.id = s.account_id AND a.id <> $2 AND a.recovery_hash IS NULL AND a.study_user_id IS NULL`,
        [await sha256Hex(h.slice(7)), row.id],
      );
    }
    return c.json({ token: await newSession(db, row.id) });
  });

  app.delete('/v1/account', auth, async (c) => {
    await deps.db(c).query('DELETE FROM account WHERE id = $1', [c.get('accountId')]);
    return c.body(null, 204);
  });

  // Called by the Supabase Edge Function delete-account, never by a browser. Erases exactly what DELETE /v1/account
  // erases (the account row; every Merlin table cascades from it), found by the Sokrat Study user id.
  app.post('/internal/account/delete', async (c) => {
    const secret = deps.internalDeleteSecret?.(c);
    if (!secret) return c.json({ error: 'unavailable' }, 503);
    const given = c.req.header('x-internal-secret') ?? '';
    // Compare SHA-256 digests so the comparison is constant-time and independent of the lengths.
    const [a, b] = await Promise.all([sha256Hex(given), sha256Hex(secret)]);
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    if (diff !== 0 || a.length !== b.length) return c.json({ error: 'unauthorized' }, 401);
    const body = await c.req.json().catch(() => null) as { sub?: unknown } | null;
    if (!body || typeof body.sub !== 'string' || body.sub.length === 0 || body.sub.length > 200) throw new BadRequest('sub');
    await deps.db(c).query('DELETE FROM account WHERE study_user_id = $1', [body.sub]);
    return c.body(null, 204);
  });

  app.post('/v1/sync', auth, async (c) => {
    const body = await c.req.json().catch(() => {
      throw new BadRequest('json');
    });
    const req = parseSyncRequest(body, await deps.courseIds(c), Date.now());
    const db = deps.db(c);
    const id = c.get('accountId');
    await push(db, id, req);
    await db.query(`UPDATE account SET last_seen_at = now() WHERE id = $1 AND last_seen_at < now() - interval '1 hour'`, [id]);
    return c.json(await pull(db, id, req.cursor));
  });

  app.post('/v1/reports', auth, async (c) => {
    const b = await c.req.json<{ cardId?: unknown; note?: unknown }>().catch(() => ({}) as Record<string, unknown>);
    const ids = await deps.courseIds(c);
    const cardId = typeof b.cardId === 'string' ? b.cardId : '';
    const note = typeof b.note === 'string' ? b.note.trim() : '';
    if (cardId.length > 200 || !ids.has(cardId.split('::')[0] ?? '') || !note || note.length > 2000) return c.json({ error: 'bad_request' }, 400);
    // At most 50 reports per account per day: insert only when under the limit, in one statement.
    const r = await deps.db(c).query<{ id: string }>(
      `INSERT INTO report (account_id, card_id, note) SELECT $1, $2, $3
       WHERE (SELECT COUNT(*) FROM report WHERE account_id = $1 AND created_at > now() - interval '1 day') < 50 RETURNING id`,
      [c.get('accountId'), cardId, note],
    );
    if (!r[0]) return c.json({ error: 'rate_limited' }, 429);
    return c.body(null, 204);
  });

  app.post('/v1/pro-interest', auth, async (c) => {
    await deps.db(c).query('INSERT INTO pro_interest (account_id) VALUES ($1) ON CONFLICT DO NOTHING', [c.get('accountId')]);
    return c.body(null, 204);
  });

  // ---- Cloud Merlin (docs/plan/CLOUD-MERLIN.md). Secrets go in, only { kind, year, status, lastSyncAt } comes out. ----

  /** Records activity like POST /v1/sync does (at most once an hour), so the cron's idle check sees a student who uses Merlin. */
  const touch = (c: Context<Vars>) => deps.db(c).query(
    `UPDATE account SET last_seen_at = now() WHERE id = $1 AND last_seen_at < now() - interval '1 hour'`, [c.get('accountId')]);
  /** Merlin is only for accounts the operator enabled (pnpm invites merlin-enable <label>). */
  const merlinOn = async (c: Context<Vars>, next: () => Promise<void>) => {
    if (!c.get('merlinEnabled')) return c.json({ error: 'merlin_not_enabled' }, 403);
    await touch(c);
    await next();
  };

  /** Checks the key first (so nothing is fetched when it is missing) and returns a polite fetch for this request. */
  async function merlinCtx(c: Context<Vars>) {
    const env = { MERLIN_KEK: deps.merlin?.kek(c), MERLIN_SITTING: deps.merlin?.sitting?.(c) ?? (c.env as { MERLIN_SITTING?: string } | undefined)?.MERLIN_SITTING,
      SITTING_READER_URL: (c.env as { SITTING_READER_URL?: string } | undefined)?.SITTING_READER_URL,
      SITTING_READER_SECRET: (c.env as { SITTING_READER_SECRET?: string } | undefined)?.SITTING_READER_SECRET };
    await importKek(env.MERLIN_KEK);
    const base: FetchFn = deps.merlin?.fetch?.(c) ?? ((u, i) => fetch(u, i));
    return { env, http: politeFetch(base, { gapMs: deps.merlin?.gapMs ?? 1000 }), db: deps.db(c), accountId: c.get('accountId') };
  }
  const jsonBody = (c: Context) => c.req.json<Record<string, unknown>>().then((b) => {
    if (!b || typeof b !== 'object' || Array.isArray(b)) throw new BadRequest('body');
    return b;
  }, () => {
    throw new BadRequest('json');
  });

  app.put('/v1/merlin/calendar', auth, merlinOn, async (c) => {
    const m = await merlinCtx(c);
    const body = await jsonBody(c);
    if (typeof body.url !== 'string' || body.url.length > 2000) throw new BadRequest('url');
    const parsed = parseMerlinCalendarUrl(body.url);
    if (!parsed) return c.json({ error: 'calendar_broken' }, 422);
    if (!(await claimAttempt(m.db, m.accountId))) return c.json({ error: 'too_soon' }, 429);
    // Fetch once to confirm the link works; the same result is used for the first sync.
    const fetched = await fetchMerlinCalendar(parsed.url, m.http);
    if (!fetched.ok) return c.json({ error: 'calendar_broken' }, 422);
    await storeLink(m.env, m.db, m.accountId, 'calendar', parsed.year, parsed.url);
    const out = await syncAccount(m.env, m.db, m.accountId, m.http, { only: { kind: 'calendar', year: parsed.year }, calendar: fetched.deadlines });
    return c.json(out.links[0] ?? { kind: 'calendar', year: parsed.year, status: 'pending', lastSyncAt: null });
  });

  // The passport the launch.php sign-in is bound to. The server issues it, so a pasted answer can only come from a
  // sign-in this account started in the last 15 minutes.
  app.post('/v1/merlin/passport', auth, merlinOn, async (c) => {
    const passport = await issuePassport(deps.db(c), c.get('accountId'));
    if (!passport) return c.json({ error: 'too_soon' }, 429);
    return c.json({ passport });
  });

  app.put('/v1/merlin/token', auth, merlinOn, async (c) => {
    const m = await merlinCtx(c);
    const body = await jsonBody(c);
    const { answer, passport, year } = body;
    if (typeof answer !== 'string' || answer.length > 4000 || typeof passport !== 'string' || passport.length < 1 || passport.length > 200 || !validYear(year)) {
      throw new BadRequest('token');
    }
    if (!(await claimAttempt(m.db, m.accountId))) return c.json({ error: 'too_soon' }, 429);
    // Unknown, expired, used or another account's passport: the same answer as a bad signature.
    if (!(await consumePassport(m.db, m.accountId, passport))) {
      console.error('merlin token check: passport');
      return c.json({ error: 'token_invalid' }, 422);
    }
    const token = verifyLaunchAnswer(answer, year, passport);
    if (!token) {
      console.error('merlin token check: signature');
      return c.json({ error: 'token_invalid' }, 422);
    }
    try {
      const info = (await createMerlinClient({ site: `${MERLIN_ORIGIN}/${year}`, token, fetch: m.http }).call('core_webservice_get_site_info')) as { userid?: unknown } | null;
      if (typeof info?.userid !== 'number') {
        console.error('merlin token check: no userid');
        return c.json({ error: 'token_invalid' }, 422);
      }
    } catch (e) {
      // Only the error class and Merlin's error code, never a URL or token.
      console.error('merlin token check failed', e instanceof Error ? e.name : 'unknown', (e as { code?: unknown })?.code ?? '');
      return c.json({ error: 'token_invalid' }, 422);
    }
    await storeLink(m.env, m.db, m.accountId, 'token', year, token);
    const out = await syncAccount(m.env, m.db, m.accountId, m.http, { only: { kind: 'token', year } });
    return c.json(out.links[0] ?? { kind: 'token', year, status: 'pending', lastSyncAt: null });
  });

  app.get('/v1/merlin', auth, merlinOn, async (c) => {
    const db = deps.db(c);
    const id = c.get('accountId');
    const [links, data] = await Promise.all([loadLinks(db, id), loadData(db, id)]);
    return c.json({ links, deadlines: data.deadlines, studies: data.studies });
  });

  app.post('/v1/merlin/sync', auth, merlinOn, async (c) => {
    const m = await merlinCtx(c);
    const links = await loadLinks(m.db, m.accountId);
    if (links.length === 0) return c.json({ error: 'not_connected' }, 404);
    if (links.every((l) => l.status === 'relogin')) return c.json({ error: 'relogin', links }, 409);
    // Claim the slot in one atomic statement (a lock row per account): at most one sync per account per 10 minutes.
    if (!(await claimSyncLock(m.db, m.accountId))) return c.json({ error: 'too_soon' }, 429);
    await syncAccount(m.env, m.db, m.accountId, m.http);
    return c.json({ links: await loadLinks(m.db, m.accountId) });
  });

  // Not behind merlinOn: a student can always erase their own Merlin data.
  app.delete('/v1/merlin', auth, async (c) => {
    await touch(c);
    const kind = c.req.query('kind');
    if (kind !== undefined && kind !== 'calendar' && kind !== 'token') throw new BadRequest('kind');
    await deleteLinks(deps.db(c), c.get('accountId'), kind);
    return c.body(null, 204);
  });

  app.notFound((c) => c.json({ error: 'not_found' }, 404));
  return app;
}
