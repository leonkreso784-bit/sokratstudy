import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  addReport, deleteCourse, getCards, getCategories, getNotes, getPlanCards, importDeck, introducedToday, listCourses, migrate,
  recordReview, setExam, storageCardId, upsertDeck, type CourseMeta, type Deck, type SqlDb,
} from '../src';
import { memoryDb } from './node-db';

const text = readFileSync(new URL('./fixtures/fmtu-poslovna-informatika-sample.json', import.meta.url), 'utf8');
const load = (courseId: string): Deck => {
  const r = importDeck(text, { courseId });
  if (!r.deck) throw new Error(JSON.stringify(r.errors));
  return r.deck;
};
const meta = (id: string): CourseMeta => ({ id, name: `Kolegij ${id}`, source: 'bundled', visibility: 'public', version: '1' });
const count = (db: SqlDb, table: string) => db.all<{ n: number }>(`SELECT COUNT(*) AS n FROM ${table}`)[0]!.n;
const stored = (course: string, d: Deck) => d.cards.map((c) => ({ ...c, id: storageCardId(course, c.id), courseId: course }));
const sid = (course: string, id: string) => storageCardId(course, id);
const NOW = new Date('2026-11-18T10:00:00Z');

let db: SqlDb;
beforeEach(() => {
  db = memoryDb();
  migrate(db);
});

describe('migrate', () => {
  it('is idempotent and sets user_version 3', () => {
    expect(() => migrate(db)).not.toThrow();
    expect(db.all<{ user_version: number }>('PRAGMA user_version')[0]!.user_version).toBe(3);
  });
  it('upgrades v1: adds category and resets bundled course versions', () => {
    const old = memoryDb();
    old.run(`CREATE TABLE course (id TEXT PRIMARY KEY, institution TEXT, programme TEXT, name TEXT NOT NULL, version TEXT NOT NULL, source TEXT NOT NULL, visibility TEXT NOT NULL)`);
    old.run(`INSERT INTO course (id, name, version, source, visibility) VALUES ('b', 'B', 'x', 'bundled', 'public'), ('f', 'F', 'y', 'file', 'private')`);
    old.run('PRAGMA user_version = 1');
    migrate(old);
    expect(old.all<{ id: string; version: string }>('SELECT id, version FROM course ORDER BY id')).toEqual([{ id: 'b', version: '' }, { id: 'f', version: 'y' }]);
    expect(getCategories(old, 'b')).toEqual([]);
  });
});

describe('upsertDeck', () => {
  it('first import adds every card', () => {
    const deck = load('c1');
    expect(deck.cards.length).toBe(60);
    const r = upsertDeck(db, deck, meta('c1'));
    expect(r).toEqual({ added: 60, removed: 0, kept: 0 });
    expect(listCourses(db)[0]!.cardCount).toBe(60);
    expect(getCards(db, 'c1')).toEqual(stored('c1', deck));
    expect(getNotes(db, 'c1')).toEqual(deck.notes);
  });

  it('re-import keeps progress of unchanged ids, drops removed cards and their state (review focus 2)', () => {
    const deck = load('c1');
    upsertDeck(db, deck, meta('c1'));
    const kept = sid('c1', deck.cards[5]!.id);
    const removed = sid('c1', deck.cards[1]!.id);
    const edited = deck.cards[2]!.id;
    recordReview(db, kept, 3, NOW, 1000);
    recordReview(db, removed, 3, NOW, 1000);
    // card[1] removed; card[2] re-authored (new id and new question)
    const next: Deck = {
      ...deck,
      cards: deck.cards
        .filter((c) => sid('c1', c.id) !== removed)
        .map((c) => (c.id === edited ? { ...c, id: 'new-card-id', question: 'Izmijenjeno pitanje?' } : c)),
    };
    const r = upsertDeck(db, next, meta('c1'));
    expect(r).toEqual({ kept: 58, removed: 2, added: 1 });
    expect(listCourses(db)[0]!.cardCount).toBe(59);
    expect(getPlanCards(db, 'c1').find((p) => p.id === kept)?.state?.reps).toBe(1);
    expect(db.all('SELECT 1 FROM card_state WHERE card_id = ?', [removed])).toHaveLength(0);
    expect(getPlanCards(db, 'c1').some((p) => p.id === removed)).toBe(false);
    expect(getCards(db, 'c1').find((c) => c.id === sid('c1', 'new-card-id'))?.question).toBe('Izmijenjeno pitanje?');
  });

  it('stores category titles in deck order and removes them with the course', () => {
    const deck = load('c1');
    upsertDeck(db, deck, meta('c1'));
    expect(deck.categories.length).toBeGreaterThan(0);
    expect(getCategories(db, 'c1')).toEqual(deck.categories);
    upsertDeck(db, deck, meta('c1'));
    expect(getCategories(db, 'c1')).toEqual(deck.categories);
    deleteCourse(db, 'c1');
    expect(getCategories(db, 'c1')).toEqual([]);
  });

  it('updates a kept card payload in place', () => {
    const deck = load('c1');
    upsertDeck(db, deck, meta('c1'));
    const edit = { ...deck, cards: deck.cards.map((c, i) => (i === 0 ? { ...c, question: 'Novo?' } : c)) };
    expect(upsertDeck(db, edit, meta('c1')).kept).toBe(60);
    expect(getCards(db, 'c1')[0]!.question).toBe('Novo?');
  });

  it('is all-or-nothing when an insert throws (review focus 5)', () => {
    const deck = load('c1');
    const bad: Deck = { ...deck, cards: [deck.cards[0]!, { ...deck.cards[0]!, question: 'dup' }, ...deck.cards.slice(2)] };
    expect(() => upsertDeck(db, bad, meta('c1'))).toThrow();
    expect(count(db, 'card')).toBe(0);
    expect(count(db, 'course')).toBe(0);
    // and on a populated db nothing changes either
    upsertDeck(db, deck, meta('c1'));
    recordReview(db, sid(deck.courseId, deck.cards[3]!.id), 3, NOW, 10);
    const bad2: Deck = { ...deck, cards: [{ ...deck.cards[3]!, id: 'x' }, { ...deck.cards[4]!, id: 'x' }] };
    expect(() => upsertDeck(db, bad2, meta('c1'))).toThrow();
    expect(count(db, 'card')).toBe(60);
    expect(count(db, 'card_state')).toBe(1);
    expect(getCards(db, 'c1')).toEqual(stored('c1', deck));
  });
});

describe('recordReview', () => {
  it('writes one card_state and one review_log row and returns the state', () => {
    const deck = load('c1');
    upsertDeck(db, deck, meta('c1'));
    const s = recordReview(db, sid(deck.courseId, deck.cards[0]!.id), 3, NOW, 4200);
    expect(s.reps).toBe(1);
    expect(count(db, 'card_state')).toBe(1);
    const logs = db.all<{ rating: number; at: string; elapsed_ms: number; log_json: string }>('SELECT * FROM review_log');
    expect(logs).toHaveLength(1);
    expect(logs[0]).toMatchObject({ rating: 3, at: NOW.toISOString(), elapsed_ms: 4200 });
    expect(JSON.parse(logs[0]!.log_json).rating).toBe(3);
    const row = db.all<{ fsrs_json: string; due_at: string; last_review_at: string }>('SELECT * FROM card_state')[0]!;
    expect(JSON.parse(row.fsrs_json)).toEqual(s);
    expect(row.due_at).toBe(s.due);
    expect(row.last_review_at).toBe(NOW.toISOString());
  });

  it('a second review updates the same state row', () => {
    const deck = load('c1');
    upsertDeck(db, deck, meta('c1'));
    recordReview(db, sid(deck.courseId, deck.cards[0]!.id), 3, NOW, 1);
    const s = recordReview(db, sid(deck.courseId, deck.cards[0]!.id), 3, new Date(NOW.getTime() + 86_400_000), 1);
    expect(s.reps).toBe(2);
    expect(count(db, 'card_state')).toBe(1);
    expect(count(db, 'review_log')).toBe(2);
  });
});

describe('introducedToday', () => {
  it('counts first reviews of today (Zagreb) only, and survives a restart (review focus 3)', () => {
    const deck = load('c1');
    upsertDeck(db, deck, meta('c1'));
    const [a, b, old, yest] = deck.cards.map((c) => sid('c1', c.id)) as [string, string, string, string];
    recordReview(db, old, 3, new Date('2026-11-10T09:00:00Z'), 1);
    recordReview(db, yest, 3, new Date('2026-11-17T10:00:00Z'), 1);
    // 23:30 UTC on the 17th is 00:30 on the 18th in Zagreb (UTC+1): counts as today
    recordReview(db, a, 3, new Date('2026-11-17T23:30:00Z'), 1);
    recordReview(db, b, 3, NOW, 1);
    recordReview(db, old, 3, NOW, 1);
    recordReview(db, yest, 3, NOW, 1);
    expect(introducedToday(db, 'c1', NOW)).toBe(2);
    expect(introducedToday(db, 'c1', new Date('2026-11-17T12:00:00Z'))).toBe(1);
  });

  it('is per course', () => {
    const d1 = load('c1');
    const d2 = { ...load('c2'), cards: load('c2').cards.map((c) => ({ ...c, id: `b-${c.id}` })) };
    upsertDeck(db, d1, meta('c1'));
    upsertDeck(db, d2, meta('c2'));
    recordReview(db, sid(d1.courseId, d1.cards[0]!.id), 3, NOW, 1);
    recordReview(db, sid(d2.courseId, d2.cards[0]!.id), 3, NOW, 1);
    expect(introducedToday(db, 'c1', NOW)).toBe(1);
    expect(introducedToday(db, 'c2', NOW)).toBe(1);
  });
});

describe('exam', () => {
  it('sets and clears the exam date as ISO', () => {
    upsertDeck(db, load('c1'), meta('c1'));
    expect(listCourses(db)[0]!.examAt).toBeNull();
    const at = new Date('2026-12-05T08:00:00Z');
    setExam(db, 'c1', at);
    setExam(db, 'c1', at);
    expect(listCourses(db)[0]!.examAt).toBe('2026-12-05T08:00:00.000Z');
    expect(count(db, 'exam')).toBe(1);
    setExam(db, 'c1', null);
    expect(listCourses(db)[0]!.examAt).toBeNull();
    expect(count(db, 'exam')).toBe(0);
  });
});

describe('deleteCourse', () => {
  it('removes everything of that course only', () => {
    const d1 = load('c1');
    const d2 = { ...load('c2'), cards: load('c2').cards.map((c) => ({ ...c, id: `b-${c.id}` })) };
    upsertDeck(db, d1, meta('c1'));
    upsertDeck(db, d2, meta('c2'));
    for (const d of [d1, d2]) {
      recordReview(db, sid(d.courseId, d.cards[0]!.id), 3, NOW, 1);
      addReport(db, sid(d.courseId, d.cards[1]!.id), 'kriva kartica', NOW);
      setExam(db, d.courseId, new Date('2026-12-05T08:00:00Z'));
    }
    deleteCourse(db, 'c1');
    expect(listCourses(db).map((c) => c.id)).toEqual(['c2']);
    expect(getCards(db, 'c1')).toEqual([]);
    expect(getNotes(db, 'c1')).toEqual([]);
    for (const t of ['card', 'card_state', 'review_log', 'exam', 'card_report']) {
      const left = count(db, t);
      expect(left, t).toBe(t === 'card' ? 60 : 1);
    }
    expect(count(db, 'note')).toBe(d2.notes.length);
  });
});

describe('addReport', () => {
  it('stores a report with ISO time', () => {
    const deck = load('c1');
    upsertDeck(db, deck, meta('c1'));
    addReport(db, sid(deck.courseId, deck.cards[0]!.id), 'tipfeler', NOW);
    expect(db.all('SELECT card_id, at, note FROM card_report')).toEqual([{ card_id: sid('c1', deck.cards[0]!.id), at: NOW.toISOString(), note: 'tipfeler' }]);
  });
});

describe('ids are per course', () => {
  it('same fixture as c1 and c2: independent progress, counts, delete and re-import', () => {
    const d1 = load('c1');
    const d2 = load('c2'); // identical authored ids
    expect(upsertDeck(db, d1, meta('c1')).added).toBe(60);
    expect(upsertDeck(db, d2, meta('c2')).added).toBe(60);
    const authored = d1.cards[0]!.id;
    expect(d2.cards[0]!.id).toBe(authored);
    const k1 = sid('c1', authored);
    const k2 = sid('c2', authored);
    // ids round-trip from getCards / getPlanCards into recordReview / addReport
    expect(getCards(db, 'c1')[0]!.id).toBe(k1);
    expect(getPlanCards(db, 'c2')[0]!.id).toBe(k2);
    recordReview(db, getCards(db, 'c1')[0]!.id, 3, NOW, 1);
    expect(getPlanCards(db, 'c1')[0]!.state?.reps).toBe(1);
    expect(getPlanCards(db, 'c2')[0]!.state).toBeNull();
    expect(introducedToday(db, 'c1', NOW)).toBe(1);
    expect(introducedToday(db, 'c2', NOW)).toBe(0);
    recordReview(db, k2, 3, NOW, 1);
    recordReview(db, k2, 3, NOW, 1);
    addReport(db, k2, 'x', NOW);
    // re-import c1 without that card: c2 progress and reports stay
    const without = { ...d1, cards: d1.cards.slice(1) };
    expect(upsertDeck(db, without, meta('c1'))).toEqual({ added: 0, removed: 1, kept: 59 });
    expect(getPlanCards(db, 'c2')[0]!.state?.reps).toBe(2);
    expect(count(db, 'card_report')).toBe(1);
    expect(introducedToday(db, 'c2', NOW)).toBe(1);
    deleteCourse(db, 'c1');
    expect(getPlanCards(db, 'c2')[0]!.state?.reps).toBe(2);
    expect(count(db, 'card')).toBe(60);
    expect(count(db, 'card_state')).toBe(1);
  });

  it('files cards under meta.id even when deck.courseId differs', () => {
    const deck = load('other');
    upsertDeck(db, deck, meta('c1'));
    expect(getCards(db, 'c1')).toHaveLength(60);
    expect(getCards(db, 'c1').every((c) => c.courseId === 'c1')).toBe(true);
    expect(getCards(db, 'other')).toEqual([]);
    expect(upsertDeck(db, deck, meta('c1')).kept).toBe(60);
    expect(listCourses(db)[0]!.cardCount).toBe(60);
  });
});
