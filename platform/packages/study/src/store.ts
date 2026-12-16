import type { Card, Deck, DeckNote } from './types';
import { newCardState, review, type CardState, type Rating } from './scheduler';
import type { PlanCard } from './planner';
import { zagrebDay } from './day';

/** Minimal synchronous SQL surface. The app wraps expo-sqlite in it; tests wrap node:sqlite. No node imports here (Hermes). */
export interface SqlDb {
  run(sql: string, params?: unknown[]): void;
  all<T>(sql: string, params?: unknown[]): T[];
  /** all-or-nothing: commit when fn returns, roll back when it throws */
  tx(fn: () => void): void;
}

export type CourseMeta = {
  id: string;
  name: string;
  institution?: string;
  source: 'bundled' | 'file' | 'server';
  visibility: 'public' | 'private';
  version: string;
};
export type CourseRow = CourseMeta & { cardCount: number; examAt: string | null };

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS course (
    id TEXT PRIMARY KEY, institution TEXT, programme TEXT, name TEXT NOT NULL, version TEXT NOT NULL,
    source TEXT NOT NULL, visibility TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS card (
    id TEXT PRIMARY KEY, course_id TEXT NOT NULL, kind TEXT NOT NULL, payload_json TEXT NOT NULL,
    src_json TEXT, category TEXT NOT NULL, ord INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS note (
    id INTEGER PRIMARY KEY AUTOINCREMENT, course_id TEXT NOT NULL, category TEXT NOT NULL, title TEXT, content TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS card_state (
    card_id TEXT PRIMARY KEY, fsrs_json TEXT NOT NULL, due_at TEXT NOT NULL, last_review_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS review_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT, card_id TEXT NOT NULL, at TEXT NOT NULL, rating INTEGER NOT NULL,
    elapsed_ms INTEGER NOT NULL, log_json TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS exam (
    id INTEGER PRIMARY KEY AUTOINCREMENT, course_id TEXT NOT NULL, at TEXT NOT NULL,
    kind TEXT NOT NULL DEFAULT 'kolokvij', origin TEXT NOT NULL DEFAULT 'manual')`,
  `CREATE TABLE IF NOT EXISTS card_report (
    id INTEGER PRIMARY KEY AUTOINCREMENT, card_id TEXT NOT NULL, at TEXT NOT NULL, note TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS category (
    course_id TEXT NOT NULL, key TEXT NOT NULL, title TEXT NOT NULL, ord INTEGER NOT NULL, PRIMARY KEY (course_id, key))`,
  'CREATE INDEX IF NOT EXISTS card_course ON card(course_id)',
  'CREATE INDEX IF NOT EXISTS note_course ON note(course_id)',
  'CREATE INDEX IF NOT EXISTS exam_course ON exam(course_id)',
  'CREATE INDEX IF NOT EXISTS review_log_card_at ON review_log(card_id, at)',
];

const V3 = [
  'ALTER TABLE card_state ADD COLUMN synced INTEGER NOT NULL DEFAULT 0',
  'ALTER TABLE review_log ADD COLUMN synced INTEGER NOT NULL DEFAULT 0',
  'ALTER TABLE review_log ADD COLUMN uid TEXT',
  'UPDATE review_log SET uid = lower(hex(randomblob(16))) WHERE uid IS NULL',
  'CREATE UNIQUE INDEX IF NOT EXISTS review_log_uid ON review_log(uid)',
  // One row per course: the last exam date the user set (at NULL = cleared), so clearing syncs too.
  `CREATE TABLE IF NOT EXISTS exam_sync (
    course_id TEXT PRIMARY KEY, at TEXT, updated_at TEXT NOT NULL, synced INTEGER NOT NULL DEFAULT 0)`,
  `INSERT OR IGNORE INTO exam_sync (course_id, at, updated_at, synced)
    SELECT course_id, MIN(at), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), 0 FROM exam GROUP BY course_id`,
  // Card states pulled from the server for courses not installed yet; adopted by upsertDeck.
  `CREATE TABLE IF NOT EXISTS remote_state (
    card_id TEXT PRIMARY KEY, fsrs_json TEXT NOT NULL, due_at TEXT NOT NULL, last_review_at TEXT NOT NULL)`,
];

/**
 * Idempotent; schema version 3. v2 adds `category` (titles for the source line). Bundled courses get their version reset
 * so the next seed re-imports them and fills it; other courses fall back to the category key until re-imported.
 * v3 adds sync bookkeeping: `synced` flags, a stable `review_log.uid`, `exam_sync` and `remote_state`.
 */
export function migrate(db: SqlDb): void {
  const v = db.all<{ user_version: number }>('PRAGMA user_version')[0]?.user_version ?? 0;
  if (v >= 3) return;
  db.tx(() => {
    if (v < 2) {
      for (const s of SCHEMA) db.run(s);
      if (v === 1) db.run(`UPDATE course SET version = '' WHERE source = 'bundled'`);
    }
    for (const s of V3) db.run(s);
  });
  db.run('PRAGMA user_version = 3');
}

const SEP = '::';

/**
 * Storage id of a card: `<courseId>::<authored id>`. Authored ids are only unique inside one deck, so every table
 * (card, card_state, review_log, card_report) is keyed by this. getCards/getPlanCards return Cards whose `id` IS this
 * storage id, and recordReview/addReport take it, so ids round-trip unchanged. `courseId` on a stored Card is the
 * course it was filed under (CourseMeta.id), whatever deck.courseId said.
 */
export const storageCardId = (courseId: string, authoredId: string): string => `${courseId}${SEP}${authoredId}`;

const cardRow = (c: Card, courseId: string, ord: number) => {
  const id = storageCardId(courseId, c.id);
  const stored: Card = { ...c, id, courseId };
  return [id, courseId, c.kind, JSON.stringify(stored), c.src ? JSON.stringify(c.src) : null, c.category, ord];
};

/**
 * Sync a deck into the store in one transaction. Cards are matched by id: kept cards keep their card_state and
 * review_log; removed cards lose their card_state, review_log and reports; new cards are added. Cards are filed under
 * `m.id` (deck.courseId is ignored) and keyed per course, so equal authored ids in two courses never interact.
 */
export function upsertDeck(db: SqlDb, deck: Deck, m: CourseMeta): { added: number; removed: number; kept: number } {
  if (m.id.includes(SEP)) throw new Error(`Course id must not contain "${SEP}": ${m.id}`);
  let result = { added: 0, removed: 0, kept: 0 };
  db.tx(() => {
    db.run(
      `INSERT INTO course (id, institution, name, version, source, visibility) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET institution = excluded.institution, name = excluded.name,
         version = excluded.version, source = excluded.source, visibility = excluded.visibility`,
      [m.id, m.institution ?? null, m.name, m.version, m.source, m.visibility],
    );
    const existing = new Set(db.all<{ id: string }>('SELECT id FROM card WHERE course_id = ?', [m.id]).map((r) => r.id));
    const incoming = new Set<string>();
    let added = 0;
    let kept = 0;
    deck.cards.forEach((c, i) => {
      const [id, courseId, kind, payload, src, category, ord] = cardRow(c, m.id, i) as [string, string, string, string, string | null, string, number];
      if (incoming.has(id)) throw new Error(`Duplicate card id ${c.id}`);
      incoming.add(id);
      if (existing.has(id)) {
        db.run('UPDATE card SET kind = ?, payload_json = ?, src_json = ?, category = ?, ord = ? WHERE id = ? AND course_id = ?', [
          kind, payload, src, category, ord, id, courseId,
        ]);
        kept++;
      } else {
        db.run('INSERT INTO card (id, course_id, kind, payload_json, src_json, category, ord) VALUES (?, ?, ?, ?, ?, ?, ?)', [
          id, courseId, kind, payload, src, category, ord,
        ]);
        added++;
      }
    });
    const gone = [...existing].filter((id) => !incoming.has(id));
    for (const id of gone) {
      db.run('DELETE FROM card_state WHERE card_id = ?', [id]);
      db.run('DELETE FROM review_log WHERE card_id = ?', [id]);
      db.run('DELETE FROM card_report WHERE card_id = ?', [id]);
      db.run('DELETE FROM card WHERE id = ?', [id]);
    }
    db.run('DELETE FROM category WHERE course_id = ?', [m.id]);
    deck.categories.forEach((k, i) => db.run('INSERT INTO category (course_id, key, title, ord) VALUES (?, ?, ?, ?)', [m.id, k.key, k.title, i]));
    db.run('DELETE FROM note WHERE course_id = ?', [m.id]);
    for (const n of deck.notes) {
      db.run('INSERT INTO note (course_id, category, title, content) VALUES (?, ?, ?, ?)', [m.id, n.category, n.title ?? null, n.content]);
    }
    adoptRemoteStates(db, m.id);
    result = { added, removed: gone.length, kept };
  });
  return result;
}

export function listCourses(db: SqlDb): CourseRow[] {
  return db
    .all<{
      id: string; institution: string | null; name: string; version: string; source: CourseMeta['source'];
      visibility: CourseMeta['visibility']; cardCount: number; examAt: string | null;
    }>(
      `SELECT c.id, c.institution, c.name, c.version, c.source, c.visibility,
         (SELECT COUNT(*) FROM card WHERE course_id = c.id) AS cardCount,
         (SELECT MIN(at) FROM exam WHERE course_id = c.id) AS examAt
       FROM course c ORDER BY c.name, c.id`,
    )
    .map(({ institution, ...r }) => ({ ...r, ...(institution ? { institution } : {}) }));
}

/** Removes the course with all its cards, states, logs, notes, exam and reports. */
export function deleteCourse(db: SqlDb, courseId: string): void {
  db.tx(() => {
    const ids = '(SELECT id FROM card WHERE course_id = ?)';
    db.run(`DELETE FROM card_state WHERE card_id IN ${ids}`, [courseId]);
    db.run(`DELETE FROM review_log WHERE card_id IN ${ids}`, [courseId]);
    db.run(`DELETE FROM card_report WHERE card_id IN ${ids}`, [courseId]);
    db.run('DELETE FROM card WHERE course_id = ?', [courseId]);
    db.run('DELETE FROM note WHERE course_id = ?', [courseId]);
    db.run('DELETE FROM category WHERE course_id = ?', [courseId]);
    db.run('DELETE FROM exam WHERE course_id = ?', [courseId]);
    db.run('DELETE FROM exam_sync WHERE course_id = ?', [courseId]);
    db.run(`DELETE FROM remote_state WHERE substr(card_id, 1, length(?) + 2) = ? || '::'`, [courseId, courseId]);
    db.run('DELETE FROM course WHERE id = ?', [courseId]);
  });
}

export function getCards(db: SqlDb, courseId: string): Card[] {
  return db
    .all<{ payload_json: string }>('SELECT payload_json FROM card WHERE course_id = ? ORDER BY ord', [courseId])
    .map((r) => JSON.parse(r.payload_json) as Card);
}

/** Category keys and display titles of the course, in deck order. Empty for a course imported before schema v2. */
export function getCategories(db: SqlDb, courseId: string): { key: string; title: string }[] {
  return db.all<{ key: string; title: string }>('SELECT key, title FROM category WHERE course_id = ? ORDER BY ord', [courseId]);
}

export function getNotes(db: SqlDb, courseId: string): DeckNote[] {
  return db
    .all<{ category: string; title: string | null; content: string }>(
      'SELECT category, title, content FROM note WHERE course_id = ? ORDER BY id',
      [courseId],
    )
    .map((r) => ({ category: r.category, ...(r.title !== null ? { title: r.title } : {}), content: r.content }));
}

export function getPlanCards(db: SqlDb, courseId: string): PlanCard[] {
  return db
    .all<{ id: string; fsrs_json: string | null }>(
      `SELECT c.id, s.fsrs_json FROM card c LEFT JOIN card_state s ON s.card_id = c.id WHERE c.course_id = ? ORDER BY c.ord`,
      [courseId],
    )
    .map((r) => ({ id: r.id, state: r.fsrs_json ? (JSON.parse(r.fsrs_json) as CardState) : null }));
}

/** Grade one card: state and log are written in one transaction, so a killed app loses nothing already graded. */
export function recordReview(db: SqlDb, cardId: string, rating: Rating, now: Date, elapsedMs: number): CardState {
  let next!: CardState;
  db.tx(() => {
    const row = db.all<{ fsrs_json: string }>('SELECT fsrs_json FROM card_state WHERE card_id = ?', [cardId])[0];
    const prev = row ? (JSON.parse(row.fsrs_json) as CardState) : newCardState(now);
    const r = review(prev, rating, now);
    next = r.state;
    db.run(
      `INSERT INTO card_state (card_id, fsrs_json, due_at, last_review_at, synced) VALUES (?, ?, ?, ?, 0)
       ON CONFLICT(card_id) DO UPDATE SET fsrs_json = excluded.fsrs_json, due_at = excluded.due_at,
         last_review_at = excluded.last_review_at, synced = 0`,
      [cardId, JSON.stringify(next), next.due, now.toISOString()],
    );
    db.run(`INSERT INTO review_log (card_id, at, rating, elapsed_ms, log_json, uid, synced)
      VALUES (?, ?, ?, ?, ?, lower(hex(randomblob(16))), 0)`, [
      cardId, now.toISOString(), rating, Math.round(elapsedMs), JSON.stringify(r.log),
    ]);
  });
  return next;
}

/** Cards of the course whose very first review falls on the Zagreb day of `now`. Derived from review_log, never cached. */
export function introducedToday(db: SqlDb, courseId: string, now: Date): number {
  const today = zagrebDay(now.getTime());
  return db
    .all<{ first: string }>(
      `SELECT MIN(l.at) AS first FROM review_log l JOIN card c ON c.id = l.card_id WHERE c.course_id = ? GROUP BY l.card_id`,
      [courseId],
    )
    .filter((r) => zagrebDay(Date.parse(r.first)) === today).length;
}

/** One exam per course in M1 (origin 'manual'); null clears it. Recorded in exam_sync so the change syncs. */
export function setExam(db: SqlDb, courseId: string, at: Date | null, now: Date = new Date()): void {
  db.tx(() => {
    db.run('DELETE FROM exam WHERE course_id = ?', [courseId]);
    if (at) db.run(`INSERT INTO exam (course_id, at, kind, origin) VALUES (?, ?, 'kolokvij', 'manual')`, [courseId, at.toISOString()]);
    db.run(
      `INSERT INTO exam_sync (course_id, at, updated_at, synced) VALUES (?, ?, ?, 0)
       ON CONFLICT(course_id) DO UPDATE SET at = excluded.at, updated_at = excluded.updated_at, synced = 0`,
      [courseId, at ? at.toISOString() : null, now.toISOString()],
    );
  });
}

/** Moves pulled states of this course's cards into card_state (newer review wins), inside the caller's transaction. */
function adoptRemoteStates(db: SqlDb, courseId: string): void {
  db.run(
    `INSERT INTO card_state (card_id, fsrs_json, due_at, last_review_at, synced)
       SELECT r.card_id, r.fsrs_json, r.due_at, r.last_review_at, 1 FROM remote_state r
       JOIN card c ON c.id = r.card_id WHERE c.course_id = ?
     ON CONFLICT(card_id) DO UPDATE SET fsrs_json = excluded.fsrs_json, due_at = excluded.due_at,
       last_review_at = excluded.last_review_at, synced = 1
     WHERE card_state.last_review_at IS NULL OR excluded.last_review_at > card_state.last_review_at`,
    [courseId],
  );
  db.run('DELETE FROM remote_state WHERE card_id IN (SELECT id FROM card WHERE course_id = ?)', [courseId]);
}

export function addReport(db: SqlDb, cardId: string, note: string, now: Date): void {
  db.run('INSERT INTO card_report (card_id, at, note) VALUES (?, ?, ?)', [cardId, now.toISOString(), note]);
}
