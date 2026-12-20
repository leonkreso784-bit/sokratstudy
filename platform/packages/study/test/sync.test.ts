import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  applyRemote, deleteCourse, getPlanCards, isSyncableCard, importDeck, listCourses, markSynced, migrate, pendingChanges, recordReview, setExam,
  storageCardId, upsertDeck, waitingCourseIds, type CourseMeta, type Deck, type SqlDb,
} from '../src';
import { memoryDb } from './node-db';

const text = readFileSync(new URL('./fixtures/fmtu-poslovna-informatika-sample.json', import.meta.url), 'utf8');
const deck = (courseId: string): Deck => {
  const r = importDeck(text, { courseId });
  if (!r.deck) throw new Error(JSON.stringify(r.errors));
  return r.deck;
};
const meta = (id: string, over: Partial<CourseMeta> = {}): CourseMeta => ({
  id, name: id, source: 'server', visibility: 'public', version: '1', ...over,
});
const T = (h: number) => new Date(Date.UTC(2026, 10, 18, h));

let db: SqlDb;
let firstPub: string;
let firstPriv: string;
beforeEach(() => {
  db = memoryDb();
  migrate(db);
  const d = deck('pub');
  upsertDeck(db, d, meta('pub'));
  upsertDeck(db, deck('priv'), meta('priv', { source: 'file', visibility: 'private' }));
  firstPub = storageCardId('pub', d.cards[0]!.id);
  firstPriv = storageCardId('priv', d.cards[0]!.id);
});

describe('pendingChanges', () => {
  it('includes reviews of public courses and never private file courses', () => {
    recordReview(db, firstPub, 3, T(8), 1000);
    recordReview(db, firstPriv, 3, T(8), 1000);
    setExam(db, 'pub', T(100), T(8));
    setExam(db, 'priv', T(100), T(8));
    const p = pendingChanges(db);
    expect(p.states.map((s) => s.cardId)).toEqual([firstPub]);
    expect(p.logs.map((l) => l.cardId)).toEqual([firstPub]);
    expect(p.logs[0]!.uid).toMatch(/^[0-9a-f]{32}$/);
    expect(p.exams).toEqual([{ courseId: 'pub', at: T(100).toISOString(), updatedAt: T(8).toISOString() }]);
  });
  it('a cleared exam syncs as at null', () => {
    setExam(db, 'pub', T(100), T(8));
    setExam(db, 'pub', null, T(9));
    expect(pendingChanges(db).exams).toEqual([{ courseId: 'pub', at: null, updatedAt: T(9).toISOString() }]);
  });
  it('markSynced clears pushed rows but keeps a state changed after the push was read', () => {
    recordReview(db, firstPub, 3, T(8), 1000);
    const p = pendingChanges(db);
    recordReview(db, firstPub, 3, T(9), 1000);
    markSynced(db, p);
    const again = pendingChanges(db);
    expect(again.states.map((s) => s.lastReviewAt)).toEqual([T(9).toISOString()]);
    expect(again.logs).toHaveLength(1);
  });
});

describe('applyRemote', () => {
  const remoteState = (cardId: string, h: number) => ({
    cardId, fsrs: JSON.stringify({ due: T(h + 24).toISOString(), marker: h }), dueAt: T(h + 24).toISOString(), lastReviewAt: T(h).toISOString(),
  });
  it('newer remote state wins, older is ignored, and remote rows are not pending', () => {
    recordReview(db, firstPub, 3, T(8), 1000);
    applyRemote(db, { states: [remoteState(firstPub, 5)], logs: [], exams: [] });
    expect(getPlanCards(db, 'pub').find((c) => c.id === firstPub)!.state).not.toHaveProperty('marker');
    applyRemote(db, { states: [remoteState(firstPub, 10)], logs: [], exams: [] });
    expect(getPlanCards(db, 'pub').find((c) => c.id === firstPub)!.state).toHaveProperty('marker', 10);
    expect(pendingChanges(db).states).toEqual([]);
  });
  it('is idempotent for logs', () => {
    const log = { uid: 'a'.repeat(32), cardId: firstPub, at: T(5).toISOString(), rating: 3, elapsedMs: 900, log: '{}' };
    applyRemote(db, { states: [], logs: [log], exams: [] });
    applyRemote(db, { states: [], logs: [log], exams: [] });
    expect(db.all<{ n: number }>('SELECT COUNT(*) AS n FROM review_log')[0]!.n).toBe(1);
    expect(pendingChanges(db).logs).toEqual([]);
  });
  it('keeps states of uninstalled courses until the course is installed', () => {
    const d = deck('later');
    const id = storageCardId('later', d.cards[0]!.id);
    applyRemote(db, { states: [remoteState(id, 6)], logs: [], exams: [] });
    expect(waitingCourseIds(db)).toEqual(['later']);
    upsertDeck(db, d, meta('later'));
    expect(getPlanCards(db, 'later').find((c) => c.id === id)!.state).toHaveProperty('marker', 6);
    expect(waitingCourseIds(db)).toEqual([]);
  });
  it('exam: newer remote wins, older is ignored', () => {
    setExam(db, 'pub', T(100), T(8));
    applyRemote(db, { states: [], logs: [], exams: [{ courseId: 'pub', at: T(200).toISOString(), updatedAt: T(7).toISOString() }] });
    expect(listCourses(db).find((c) => c.id === 'pub')!.examAt).toBe(T(100).toISOString());
    applyRemote(db, { states: [], logs: [], exams: [{ courseId: 'pub', at: null, updatedAt: T(9).toISOString() }] });
    expect(listCourses(db).find((c) => c.id === 'pub')!.examAt).toBeNull();
    expect(pendingChanges(db).exams).toEqual([]);
  });
});

describe('course removal and private cards', () => {
  it('isSyncableCard is false for file courses', () => {
    expect(isSyncableCard(db, firstPub)).toBe(true);
    expect(isSyncableCard(db, firstPriv)).toBe(false);
    expect(isSyncableCard(db, 'nope::1')).toBe(false);
  });
  it('deleting a course drops its exam_sync and waiting remote states', () => {
    setExam(db, 'pub', T(100), T(8));
    applyRemote(db, { states: [{ cardId: 'pub::zzz', fsrs: '{}', dueAt: T(30).toISOString(), lastReviewAt: T(6).toISOString() }], logs: [], exams: [] });
    applyRemote(db, { states: [{ cardId: 'pub2::a', fsrs: '{}', dueAt: T(30).toISOString(), lastReviewAt: T(6).toISOString() }], logs: [], exams: [] });
    deleteCourse(db, 'pub');
    expect(pendingChanges(db).exams).toEqual([]);
    expect(waitingCourseIds(db)).toEqual(['pub2']);
  });
});

describe('migrate v2 to v3', () => {
  it('backfills log uids and exam_sync from a v2 database', () => {
    const old = memoryDb();
    old.run('CREATE TABLE card_state (card_id TEXT PRIMARY KEY, fsrs_json TEXT NOT NULL, due_at TEXT NOT NULL, last_review_at TEXT)');
    old.run(`CREATE TABLE review_log (id INTEGER PRIMARY KEY AUTOINCREMENT, card_id TEXT NOT NULL, at TEXT NOT NULL,
      rating INTEGER NOT NULL, elapsed_ms INTEGER NOT NULL, log_json TEXT NOT NULL)`);
    old.run(`CREATE TABLE exam (id INTEGER PRIMARY KEY AUTOINCREMENT, course_id TEXT NOT NULL, at TEXT NOT NULL,
      kind TEXT NOT NULL DEFAULT 'kolokvij', origin TEXT NOT NULL DEFAULT 'manual')`);
    old.run(`INSERT INTO review_log (card_id, at, rating, elapsed_ms, log_json) VALUES ('c::1', 'x', 3, 1, '{}'), ('c::2', 'y', 3, 1, '{}')`);
    old.run(`INSERT INTO exam (course_id, at) VALUES ('c', '2026-12-01T08:00:00.000Z')`);
    old.run('PRAGMA user_version = 2');
    migrate(old);
    const uids = old.all<{ uid: string }>('SELECT uid FROM review_log').map((r) => r.uid);
    expect(uids).toHaveLength(2);
    expect(new Set(uids).size).toBe(2);
    expect(old.all<{ course_id: string; at: string; synced: number }>('SELECT course_id, at, synced FROM exam_sync')).toEqual([
      { course_id: 'c', at: '2026-12-01T08:00:00.000Z', synced: 0 },
    ]);
  });
});
