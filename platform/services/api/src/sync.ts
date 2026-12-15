import type { SyncRequest, SyncResponse, WireExam, WireLog, WireState } from '@sokrat/study';
import type { Db } from './db';

export const PAGE = 500;
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const UID = /^[0-9a-f]{32}$/;
const MAX_TEXT = 8000;

export class BadRequest extends Error {}

const str = (v: unknown, max = 200): v is string => typeof v === 'string' && v.length > 0 && v.length <= max;

/** Rows from the phone in the future by more than a day are clock errors; they would win last-review-wins forever. */
const notFuture = (iso: string, now: number) => Date.parse(iso) <= now + 86_400_000;

/**
 * Validates the body. A malformed body or cursor is a 400; single rows that are malformed, from the future, or not from
 * a catalogue course (a private set, or a course since removed) are skipped and counted, so one bad row never blocks
 * the rest of the sync.
 */
export function parseSyncRequest(body: unknown, courseIds: Set<string>, now = Date.now()): SyncRequest & { skipped: number } {
  if (!body || typeof body !== 'object') throw new BadRequest('body');
  const b = body as Record<string, unknown>;
  const cursor = b.cursor ?? 0;
  if (typeof cursor !== 'number' || !Number.isSafeInteger(cursor) || cursor < 0) throw new BadRequest('cursor');
  const arr = (k: string): Record<string, unknown>[] => {
    const v = b[k] ?? [];
    if (!Array.isArray(v) || v.length > PAGE) throw new BadRequest(k);
    return v.filter((x): x is Record<string, unknown> => !!x && typeof x === 'object');
  };
  const courseOf = (cardId: string) => {
    const i = cardId.indexOf('::');
    return i > 0 ? cardId.slice(0, i) : '';
  };
  const known = (cardId: unknown): cardId is string => str(cardId) && courseIds.has(courseOf(cardId));
  const time = (v: unknown): v is string => str(v) && ISO.test(v) && notFuture(v, now);
  let skipped = 0;
  const keep = <T>(rows: Record<string, unknown>[], ok: (r: Record<string, unknown>) => boolean, map: (r: Record<string, unknown>) => T): T[] =>
    rows.flatMap((r) => (ok(r) ? [map(r)] : (skipped++, [])));
  const states: WireState[] = keep(
    arr('states'),
    (s) => known(s.cardId) && str(s.fsrs, MAX_TEXT) && str(s.dueAt) && ISO.test(s.dueAt as string) && time(s.lastReviewAt),
    (s) => ({ cardId: s.cardId as string, fsrs: s.fsrs as string, dueAt: s.dueAt as string, lastReviewAt: s.lastReviewAt as string }),
  );
  const logs: WireLog[] = keep(
    arr('logs'),
    (l) => str(l.uid) && UID.test(l.uid as string) && known(l.cardId) && time(l.at) &&
      typeof l.rating === 'number' && Number.isInteger(l.rating) && l.rating >= 1 && l.rating <= 4 &&
      typeof l.elapsedMs === 'number' && Number.isFinite(l.elapsedMs) && l.elapsedMs >= 0 && str(l.log, MAX_TEXT),
    (l) => ({ uid: l.uid as string, cardId: l.cardId as string, at: l.at as string, rating: l.rating as number,
      elapsedMs: Math.min(Math.round(l.elapsedMs as number), 2 ** 31 - 1), log: l.log as string }),
  );
  const exams: WireExam[] = keep(
    arr('exams'),
    (e) => str(e.courseId) && courseIds.has(e.courseId as string) && (e.at === null || (str(e.at) && ISO.test(e.at as string))) && time(e.updatedAt),
    (e) => ({ courseId: e.courseId as string, at: e.at as string | null, updatedAt: e.updatedAt as string }),
  );
  return { cursor, states, logs, exams, skipped };
}

/** Keep the newest row per key (one statement may not update the same row twice). */
function newest<T>(rows: T[], key: (r: T) => string, time: (r: T) => string): T[] {
  const m = new Map<string, T>();
  for (const r of rows) {
    const k = key(r);
    const cur = m.get(k);
    if (!cur || time(r) > time(cur)) m.set(k, r);
  }
  return [...m.values()];
}

/** Per-account ceilings far above real use (a whole catalogue is ~30k cards), against abuse of free accounts. */
export const MAX_STATES = 60_000;
export const MAX_LOGS = 500_000;

const countOf = async (db: Db, table: string, accountId: string) =>
  Number((await db.query<{ n: string }>(`SELECT COUNT(*)::text AS n FROM ${table} WHERE account_id = $1`, [accountId]))[0]?.n ?? 0);

export async function push(db: Db, accountId: string, req: SyncRequest): Promise<void> {
  const states = newest(req.states, (s) => s.cardId, (s) => s.lastReviewAt);
  if (states.length && (await countOf(db, 'card_state', accountId)) < MAX_STATES) {
    await db.query(
      `INSERT INTO card_state (account_id, card_id, fsrs, due_at, last_review_at, seq)
       SELECT $1, x."cardId", x.fsrs, x."dueAt", x."lastReviewAt", nextval('sync_seq')
       FROM jsonb_to_recordset($2::jsonb) AS x("cardId" text, fsrs text, "dueAt" text, "lastReviewAt" text)
       ON CONFLICT (account_id, card_id) DO UPDATE SET fsrs = excluded.fsrs, due_at = excluded.due_at,
         last_review_at = excluded.last_review_at, seq = excluded.seq
       WHERE excluded.last_review_at > card_state.last_review_at`,
      [accountId, JSON.stringify(states)],
    );
  }
  if (req.logs.length && (await countOf(db, 'review_log', accountId)) < MAX_LOGS) {
    await db.query(
      `INSERT INTO review_log (account_id, uid, card_id, at, rating, elapsed_ms, log, seq)
       SELECT $1, x.uid, x."cardId", x.at, x.rating, x."elapsedMs", x.log, nextval('sync_seq')
       FROM jsonb_to_recordset($2::jsonb) AS x(uid text, "cardId" text, at text, rating smallint, "elapsedMs" integer, log text)
       ON CONFLICT (account_id, uid) DO NOTHING`,
      [accountId, JSON.stringify(req.logs)],
    );
  }
  const exams = newest(req.exams, (e) => e.courseId, (e) => e.updatedAt);
  if (exams.length) {
    await db.query(
      `INSERT INTO exam (account_id, course_id, at, updated_at, seq)
       SELECT $1, x."courseId", x.at, x."updatedAt", nextval('sync_seq')
       FROM jsonb_to_recordset($2::jsonb) AS x("courseId" text, at text, "updatedAt" text)
       ON CONFLICT (account_id, course_id) DO UPDATE SET at = excluded.at, updated_at = excluded.updated_at, seq = excluded.seq
       WHERE excluded.updated_at > exam.updated_at`,
      [accountId, JSON.stringify(exams)],
    );
  }
}

/**
 * Rows changed after `cursor`, at most PAGE per table. When a table fills its page, the new cursor stops at that
 * table's last row and rows of other tables beyond it wait for the next call, so nothing is skipped.
 */
/**
 * Rows are re-sent from a little before the cursor: a sequence number is taken when a statement starts but becomes
 * visible when it commits, so two phones of one account pushing at the same moment could otherwise leave a gap.
 * Applying a row twice is a no-op on the phone.
 */
export const OVERLAP = 100;

export async function pull(db: Db, accountId: string, cursor: number): Promise<SyncResponse> {
  const from = Math.max(0, cursor - OVERLAP);
  const [states, logs, exams] = await Promise.all([
    db.query<{ card_id: string; fsrs: string; due_at: string; last_review_at: string; s: string }>(
      `SELECT card_id, fsrs, due_at, last_review_at, seq::text AS s FROM card_state
       WHERE account_id = $1 AND seq > $2 ORDER BY seq LIMIT ${PAGE}`, [accountId, from]),
    db.query<{ uid: string; card_id: string; at: string; rating: number; elapsed_ms: number; log: string; s: string }>(
      `SELECT uid, card_id, at, rating, elapsed_ms, log, seq::text AS s FROM review_log
       WHERE account_id = $1 AND seq > $2 ORDER BY seq LIMIT ${PAGE}`, [accountId, from]),
    db.query<{ course_id: string; at: string | null; updated_at: string; s: string }>(
      `SELECT course_id, at, updated_at, seq::text AS s FROM exam
       WHERE account_id = $1 AND seq > $2 ORDER BY seq LIMIT ${PAGE}`, [accountId, from]),
  ]);
  const tables = [states, logs, exams];
  const full = tables.filter((t) => t.length === PAGE);
  const more = full.length > 0;
  // seq is sent as text (bigint); the alias differs from the column so ORDER BY sorts numerically.
  const last = (t: { s: string }[]) => Number(t[t.length - 1]!.s);
  const limit = more ? Math.min(...full.map(last)) : Infinity;
  const keep = <T extends { s: string }>(t: T[]) => t.filter((r) => Number(r.s) <= limit);
  const all = tables.flatMap((t) => keep(t as { s: string }[]));
  const next = more ? limit : all.reduce((m, r) => Math.max(m, Number(r.s)), cursor);
  return {
    cursor: next,
    more,
    states: keep(states).map((r) => ({ cardId: r.card_id, fsrs: r.fsrs, dueAt: r.due_at, lastReviewAt: r.last_review_at })),
    logs: keep(logs).map((r) => ({ uid: r.uid, cardId: r.card_id, at: r.at, rating: Number(r.rating), elapsedMs: Number(r.elapsed_ms), log: r.log })),
    exams: keep(exams).map((r) => ({ courseId: r.course_id, at: r.at, updatedAt: r.updated_at })),
  };
}
