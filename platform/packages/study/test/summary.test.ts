import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  courseSummary, getPlanCards, importDeck, migrate, recordReview, sessionQueue, setExam, upsertDeck,
  type Deck, type SqlDb,
} from '../src';
import { memoryDb } from './node-db';

const text = readFileSync(new URL('./fixtures/fmtu-poslovna-informatika-sample.json', import.meta.url), 'utf8');
const base = importDeck(text, { courseId: 'c1' }).deck!;
const C = 'c1';
const meta = { id: C, name: 'Kolegij', source: 'bundled', visibility: 'public', version: '1' } as const;

/** a deck of n cards (the 60-card fixture, cloned with new ids) */
const deckOf = (n: number): Deck => ({
  ...base,
  cards: Array.from({ length: n }, (_, i) => ({ ...base.cards[i % base.cards.length]!, id: `k${i}` })),
});
const id = (i: number) => `${C}::k${i}`;
const MON = new Date('2026-11-16T08:00:00Z'); // Mon 16.11.2026 09:00 Zagreb
const EXAM = new Date('2026-11-20T09:00:00Z'); // Fri 20.11.2026 10:00 Zagreb

let db: SqlDb;
beforeEach(() => {
  db = memoryDb();
  migrate(db);
});

const setDue = (cardId: string, due: string) =>
  db.run(`UPDATE card_state SET fsrs_json = json_set(fsrs_json, '$.due', ?), due_at = ? WHERE card_id = ?`, [due, due, cardId]);

/** brief state: 105 cards, 61 reviewed once earlier (one per day, 10 to 14 Nov), the rest new */
function briefState() {
  upsertDeck(db, deckOf(105), meta);
  for (let i = 0; i < 61; i++) recordReview(db, id(i), 4, new Date(Date.UTC(2026, 10, 10 + (i % 5), 9)), 1000);
  setExam(db, C, EXAM);
}

describe('courseSummary', () => {
  it('brief state: exam in 4 days, 4 plan days, 61 seen', () => {
    briefState();
    const s = courseSummary(db, C, MON);
    expect(s.exam).toEqual({ at: EXAM.toISOString(), daysLeft: 4, past: false });
    expect(s.plan).toHaveLength(4);
    expect(s.seen).toBe(61);
    expect(s.total).toBe(105);
    expect(s.today.minutes).toBe(Math.ceil(s.today.total * 0.5));
    expect(s.today.total).toBe(s.plan[0]!.newCount + s.plan[0]!.reviewCount);
    expect(s.tomorrow).toBe(s.plan[1]!.newCount + s.plan[1]!.reviewCount);
  });

  it('exam tomorrow: one plan day, tomorrow is 0', () => {
    briefState();
    setExam(db, C, new Date('2026-11-17T09:00:00Z'));
    const s = courseSummary(db, C, MON);
    expect(s.exam!.daysLeft).toBe(1);
    expect(s.plan).toHaveLength(1);
    expect(s.tomorrow).toBe(0);
  });

  it('exam today (not yet passed): daysLeft 0, no plan, free study', () => {
    briefState();
    setExam(db, C, new Date('2026-11-16T15:00:00Z'));
    const s = courseSummary(db, C, MON);
    expect(s.exam).toEqual({ at: '2026-11-16T15:00:00.000Z', daysLeft: 0, past: false });
    expect(s.plan).toEqual([]);
    expect(sessionQueue(db, C, MON).length).toBeGreaterThan(0);
  });

  it('past exam (15.11.): past true, no plan, session falls back to the no-exam queue (review focus 1)', () => {
    briefState();
    setExam(db, C, new Date('2026-11-15T09:00:00Z'));
    const s = courseSummary(db, C, MON);
    expect(s.exam).toEqual({ at: '2026-11-15T09:00:00.000Z', daysLeft: -1, past: true });
    expect(s.plan).toEqual([]);
    const q = sessionQueue(db, C, MON);
    expect(q.length).toBeGreaterThan(0);
    expect(q.length).toBe(s.today.total);
    expect(s.tomorrow).toBeGreaterThan(0);
  });

  it('no exam: exam null, no plan, 20 new cards a day', () => {
    upsertDeck(db, deckOf(105), meta);
    const s = courseSummary(db, C, MON);
    expect(s.exam).toBeNull();
    expect(s.plan).toEqual([]);
    expect(s.today).toEqual({ newCount: 20, reviewCount: 0, total: 20, minutes: 10, done: 0, remaining: 20 });
    expect(s.tomorrow).toBe(20);
    expect(sessionQueue(db, C, MON)).toHaveLength(20);
  });

  it('midnight Zagreb: the day is recomputed per call (review focus 4)', () => {
    upsertDeck(db, deckOf(10), meta);
    for (let i = 0; i < 4; i++) recordReview(db, id(i), 4, new Date('2026-11-10T09:00:00Z'), 1000);
    // push every reviewed card's due to Tue 17.11. 12:00 Zagreb
    for (let i = 0; i < 4; i++) setDue(id(i), '2026-11-17T11:00:00.000Z');
    const before = courseSummary(db, C, new Date('2026-11-16T22:59:00Z')); // 23:59 Mon
    const after = courseSummary(db, C, new Date('2026-11-16T23:01:00Z')); // 00:01 Tue
    expect(before.today.reviewCount).toBe(0);
    expect(after.today.reviewCount).toBe(4);
    expect(after.today).not.toEqual(before.today);
    expect(sessionQueue(db, C, new Date('2026-11-16T22:59:00Z')).length).toBe(before.today.total);
    expect(sessionQueue(db, C, new Date('2026-11-16T23:01:00Z')).length).toBe(after.today.total);
  });

  it('kill and resume: 5 graded cards leave the queue, the new target stays (review focus 3)', () => {
    briefState();
    const q0 = sessionQueue(db, C, MON);
    const s0 = courseSummary(db, C, MON);
    const newIds = q0.filter((x) => !getPlanCards(db, C).find((c) => c.id === x)!.state);
    expect(newIds.length).toBe(s0.today.newCount);
    for (const x of newIds.slice(0, 5)) recordReview(db, x, 4, MON, 1000);
    // a fresh call stands in for the reopened app
    const q1 = sessionQueue(db, C, MON);
    expect(q1).toHaveLength(q0.length - 5);
    for (const x of newIds.slice(0, 5)) expect(q1).not.toContain(x);
    const s1 = courseSummary(db, C, MON);
    expect(s1.today.newCount).toBe(s0.today.newCount);
    expect(s1.today.total).toBe(s0.today.total);
    expect(s1.today.remaining).toBe(s0.today.remaining - 5);
    expect(s1.today.done).toBe(5);
  });

  it('midnight with an exam: daysLeft 4 to 3 and plan 4 to 3 days', () => {
    briefState();
    const before = courseSummary(db, C, new Date('2026-11-16T22:59:00Z'));
    const after = courseSummary(db, C, new Date('2026-11-16T23:01:00Z'));
    expect([before.exam!.daysLeft, before.plan.length]).toEqual([4, 4]);
    expect([after.exam!.daysLeft, after.plan.length]).toEqual([3, 3]);
  });

  it('10 new + 14 review day: total and minutes stay put while remaining falls', () => {
    upsertDeck(db, deckOf(24), meta);
    for (let i = 0; i < 14; i++) recordReview(db, id(i), 4, new Date('2026-11-01T09:00:00Z'), 1000);
    for (let i = 0; i < 14; i++) setDue(id(i), '2026-11-15T09:00:00.000Z');
    const s0 = courseSummary(db, C, MON);
    expect(s0.today).toMatchObject({ newCount: 10, reviewCount: 14, total: 24, minutes: 12, done: 0, remaining: 24 });
    const q = sessionQueue(db, C, MON);
    for (const x of q.filter((x) => Number(x.split('k')[1]) < 14)) recordReview(db, x, 3, MON, 1000);
    const s1 = courseSummary(db, C, MON);
    expect(s1.today).toMatchObject({ newCount: 10, reviewCount: 14, total: 24, minutes: 12, done: 14, remaining: 10 });
  });

  it('a new card graded 1 stays in the queue but is not counted twice', () => {
    upsertDeck(db, deckOf(24), meta);
    const s0 = courseSummary(db, C, MON);
    const first = sessionQueue(db, C, MON)[0]!;
    recordReview(db, first, 1, MON, 1000); // learning step, due again within minutes
    const s1 = courseSummary(db, C, MON);
    expect(s1.today.newCount).toBe(s0.today.newCount);
    expect(s1.today.reviewCount).toBe(s0.today.reviewCount);
    expect(s1.today.total).toBe(s0.today.total);
    expect(s1.today.done).toBe(1);
    expect(sessionQueue(db, C, MON)).toContain(first);
    expect(s1.today.remaining).toBe(s0.today.remaining);
  });

  it('a new card graded Dobro (3) graduates and leaves the session queue; Opet (1) stays', () => {
    upsertDeck(db, deckOf(24), meta);
    const q = sessionQueue(db, C, MON);
    const [good, again] = [q[0]!, q[1]!];
    recordReview(db, good, 3, MON, 1000);
    recordReview(db, again, 1, MON, 1000);
    const after = sessionQueue(db, C, MON);
    expect(after).not.toContain(good);
    expect(after).toContain(again);
  });

  it('backlog counts cards due yesterday or earlier', () => {
    upsertDeck(db, deckOf(60), meta);
    for (let i = 0; i < 50; i++) recordReview(db, id(i), 4, new Date('2026-11-01T09:00:00Z'), 1000);
    // 38 stay overdue, 12 are pushed to the future
    for (let i = 38; i < 50; i++) setDue(id(i), '2026-12-20T09:00:00.000Z');
    expect(courseSummary(db, C, MON).backlog).toBe(38);
  });
});
