import type { SqlDb } from './store';

/** Wire format of `POST /v1/sync`, shared by the app and the Worker. Times are ISO strings. */
export interface WireState {
  cardId: string;
  /** ts-fsrs state as stored in card_state.fsrs_json */
  fsrs: string;
  dueAt: string;
  lastReviewAt: string;
}
export interface WireLog {
  uid: string;
  cardId: string;
  at: string;
  rating: number;
  elapsedMs: number;
  /** ts-fsrs review log as stored in review_log.log_json */
  log: string;
}
/** The exam date a user set for a course; `at` null means cleared. The newer `updatedAt` wins. */
export interface WireExam {
  courseId: string;
  at: string | null;
  updatedAt: string;
}
export interface SyncChanges {
  states: WireState[];
  logs: WireLog[];
  exams: WireExam[];
}
export interface SyncRequest extends SyncChanges {
  /** server cursor from the last pull, 0 on a new phone */
  cursor: number;
}
export interface SyncResponse extends SyncChanges {
  cursor: number;
  /** more rows wait on the server: call again with the new cursor */
  more: boolean;
}

/** Only these courses ever leave the phone: public, and not imported from a file (lecturer-derived sets stay local). */
const SYNCABLE = `SELECT id FROM course WHERE visibility = 'public' AND source != 'file'`;
const SYNCABLE_CARDS = `SELECT id FROM card WHERE course_id IN (${SYNCABLE})`;

/** True when the card belongs to a course that may leave the phone (public, not from a file). */
export function isSyncableCard(db: SqlDb, cardId: string): boolean {
  return db.all(`SELECT 1 FROM card WHERE id = ? AND course_id IN (${SYNCABLE})`, [cardId]).length > 0;
}

/** Unsynced changes of syncable courses, oldest first, at most `limit` states and `limit` logs. */
export function pendingChanges(db: SqlDb, limit = 500): SyncChanges {
  const states = db
    .all<{ card_id: string; fsrs_json: string; due_at: string; last_review_at: string }>(
      `SELECT card_id, fsrs_json, due_at, last_review_at FROM card_state
       WHERE synced = 0 AND last_review_at IS NOT NULL AND card_id IN (${SYNCABLE_CARDS})
       ORDER BY last_review_at LIMIT ?`,
      [limit],
    )
    .map((r) => ({ cardId: r.card_id, fsrs: r.fsrs_json, dueAt: r.due_at, lastReviewAt: r.last_review_at }));
  const logs = db
    .all<{ uid: string; card_id: string; at: string; rating: number; elapsed_ms: number; log_json: string }>(
      `SELECT uid, card_id, at, rating, elapsed_ms, log_json FROM review_log
       WHERE synced = 0 AND card_id IN (${SYNCABLE_CARDS}) ORDER BY at, id LIMIT ?`,
      [limit],
    )
    .map((r) => ({ uid: r.uid, cardId: r.card_id, at: r.at, rating: r.rating, elapsedMs: r.elapsed_ms, log: r.log_json }));
  const exams = db
    .all<{ course_id: string; at: string | null; updated_at: string }>(
      `SELECT course_id, at, updated_at FROM exam_sync WHERE synced = 0 AND course_id IN (${SYNCABLE}) ORDER BY updated_at`,
    )
    .map((r) => ({ courseId: r.course_id, at: r.at, updatedAt: r.updated_at }));
  return { states, logs, exams };
}

/**
 * Marks pushed rows as synced. A row changed after it was read (a review during the request) keeps synced = 0,
 * because the match includes the pushed timestamp.
 */
export function markSynced(db: SqlDb, pushed: SyncChanges): void {
  db.tx(() => {
    for (const s of pushed.states) {
      db.run('UPDATE card_state SET synced = 1 WHERE card_id = ? AND last_review_at = ?', [s.cardId, s.lastReviewAt]);
    }
    for (const l of pushed.logs) db.run('UPDATE review_log SET synced = 1 WHERE uid = ?', [l.uid]);
    for (const e of pushed.exams) {
      db.run('UPDATE exam_sync SET synced = 1 WHERE course_id = ? AND updated_at = ?', [e.courseId, e.updatedAt]);
    }
  });
}

/**
 * Applies pulled rows in one transaction. States: the newer review wins; states of cards not installed wait in
 * remote_state until their course is installed. Logs: inserted once by uid. Exams: the newer updatedAt wins.
 * Applying the same response twice changes nothing.
 */
export function applyRemote(db: SqlDb, remote: SyncChanges): void {
  db.tx(() => {
    for (const s of remote.states) {
      const local = db.all<{ x: number }>('SELECT 1 AS x FROM card WHERE id = ?', [s.cardId]).length > 0;
      const table = local ? 'card_state' : 'remote_state';
      const synced = local ? ', synced' : '';
      db.run(
        `INSERT INTO ${table} (card_id, fsrs_json, due_at, last_review_at${synced}) VALUES (?, ?, ?, ?${local ? ', 1' : ''})
         ON CONFLICT(card_id) DO UPDATE SET fsrs_json = excluded.fsrs_json, due_at = excluded.due_at,
           last_review_at = excluded.last_review_at${local ? ', synced = 1' : ''}
         WHERE ${table}.last_review_at IS NULL OR excluded.last_review_at > ${table}.last_review_at`,
        [s.cardId, s.fsrs, s.dueAt, s.lastReviewAt],
      );
    }
    for (const l of remote.logs) {
      db.run(
        `INSERT INTO review_log (card_id, at, rating, elapsed_ms, log_json, uid, synced) VALUES (?, ?, ?, ?, ?, ?, 1)
         ON CONFLICT(uid) DO NOTHING`,
        [l.cardId, l.at, l.rating, l.elapsedMs, l.log, l.uid],
      );
    }
    for (const e of remote.exams) {
      const cur = db.all<{ updated_at: string }>('SELECT updated_at FROM exam_sync WHERE course_id = ?', [e.courseId])[0];
      if (cur && cur.updated_at >= e.updatedAt) continue;
      db.run('DELETE FROM exam WHERE course_id = ?', [e.courseId]);
      if (e.at) db.run(`INSERT INTO exam (course_id, at, kind, origin) VALUES (?, ?, 'kolokvij', 'manual')`, [e.courseId, e.at]);
      db.run(
        `INSERT INTO exam_sync (course_id, at, updated_at, synced) VALUES (?, ?, ?, 1)
         ON CONFLICT(course_id) DO UPDATE SET at = excluded.at, updated_at = excluded.updated_at, synced = 1`,
        [e.courseId, e.at, e.updatedAt],
      );
    }
  });
}

/** Course ids that have synced progress waiting in remote_state (to download after a restore). */
export function waitingCourseIds(db: SqlDb): string[] {
  return db
    .all<{ id: string }>(`SELECT DISTINCT substr(card_id, 1, instr(card_id, '::') - 1) AS id FROM remote_state ORDER BY id`)
    .map((r) => r.id);
}
