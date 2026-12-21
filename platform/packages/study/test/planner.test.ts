import { describe, expect, it } from 'vitest';
import { newCardState, planExam, review, todayQueue, type CardState, type PlanCard } from '../src';

// Zagreb is UTC+1 in November: 09:00 Zagreb = 08:00Z
const NOW = new Date('2026-11-16T08:00:00Z'); // Mon 16 Nov, 09:00
const EXAM = new Date('2026-11-26T08:00:00Z'); // Thu 26 Nov, 09:00 -> last study day is 25 Nov (N = 10)

const unseen = (n: number, prefix = 'n'): PlanCard[] => Array.from({ length: n }, (_, i) => ({ id: `${prefix}${i}`, state: null }));
const seenDue = (id: string, due: string): PlanCard => ({
  id,
  state: { due, stability: 5, difficulty: 5, scheduledDays: 3, learningSteps: 0, reps: 3, lapses: 0, state: 2, lastReview: '2026-11-01T08:00:00Z' },
});

describe('planExam', () => {
  it('spreads new cards evenly, last day is review-only, nothing on or after the exam', () => {
    const p = planExam({ cards: unseen(30), now: NOW, exam: EXAM });
    expect(p.days).toHaveLength(10);
    expect(p.days[0]!.date).toBe('2026-11-16');
    expect(p.days[9]!.date).toBe('2026-11-25');
    expect(p.examDate).toBe('2026-11-26');
    expect(p.days.every((d) => d.date < '2026-11-26')).toBe(true);
    expect(p.days.map((d) => d.newCount)).toEqual([4, 4, 4, 3, 3, 3, 3, 3, 3, 0]);
    expect(p.days.reduce((s, d) => s + d.newCount, 0)).toBe(30);
    expect(p.days[9]!.newCount).toBe(0);
    expect(p.unscheduledNew).toBe(0);
  });
  it('projects reviews of new cards at +1 and +3 days', () => {
    const p = planExam({ cards: unseen(9), now: NOW, exam: EXAM });
    // 9 cards over 9 days: one new per day; day 0 has no reviews, day 1 reviews day 0's card, day 3 adds a second...
    expect(p.days.map((d) => d.newCount)).toEqual([1, 1, 1, 1, 1, 1, 1, 1, 1, 0]);
    expect(p.days.map((d) => d.reviewCount)).toEqual([0, 1, 1, 2, 2, 2, 2, 2, 2, 2]);
  });
  it('respects the daily new cap and reports what does not fit', () => {
    const p = planExam({ cards: unseen(300), now: NOW, exam: EXAM, options: { maxNewPerDay: 20 } });
    expect(Math.max(...p.days.map((d) => d.newCount))).toBe(20);
    expect(p.days.reduce((s, d) => s + d.newCount, 0)).toBe(180);
    expect(p.unscheduledNew).toBe(120);
    expect(p.days[9]!.newCount).toBe(0);
  });
  it('exam tomorrow: a single review-only day, new cards cannot be introduced', () => {
    const p = planExam({ cards: [...unseen(5), seenDue('s', '2026-11-16T10:00:00Z')], now: NOW, exam: new Date('2026-11-17T08:00:00Z') });
    expect(p.days).toEqual([{ date: '2026-11-16', newCount: 0, reviewCount: 1 }]);
    expect(p.unscheduledNew).toBe(5);
  });
  it('exam today or in the past: empty plan, empty queue', () => {
    const cards = [...unseen(3), seenDue('s', '2026-11-01T08:00:00Z')];
    for (const exam of [new Date('2026-11-16T15:00:00Z'), new Date('2026-11-10T08:00:00Z')]) {
      expect(planExam({ cards, now: NOW, exam }).days).toEqual([]);
      expect(todayQueue({ cards, now: NOW, exam })).toEqual([]);
    }
  });
  it('spreads the overdue backlog over the next 3 days (most overdue first), nothing on day 4+', () => {
    const cards = Array.from({ length: 10 }, (_, i) => seenDue(`o${i}`, `2026-11-${String(1 + i).padStart(2, '0')}T08:00:00Z`));
    const p = planExam({ cards, now: NOW, exam: EXAM });
    expect(p.days.slice(0, 4).map((d) => d.reviewCount)).toEqual([4, 3, 3, 0]);
    expect(p.days.slice(3, 9).every((d) => d.reviewCount === 0)).toBe(true);
    // all of it is once on the last day? no: nothing is due after the exam, so the last day stays empty
    expect(p.days[9]!.reviewCount).toBe(0);
    expect(todayQueue({ cards, now: NOW, exam: EXAM })).toEqual(['o0', 'o1', 'o2', 'o3']);
  });
  it('keeps reviews on their due day and pulls cards due on/after the exam to the final review-only day', () => {
    const cards = [seenDue('d3', '2026-11-19T10:00:00Z'), seenDue('late', '2026-12-20T10:00:00Z'), seenDue('onexam', '2026-11-26T05:00:00Z'), seenDue('today', '2026-11-16T16:00:00Z')];
    const p = planExam({ cards, now: NOW, exam: EXAM });
    expect(p.days.map((d) => d.reviewCount)).toEqual([1, 0, 0, 1, 0, 0, 0, 0, 0, 2]);
    expect(p.days[9]).toMatchObject({ newCount: 0, reviewCount: 2 });
    expect(todayQueue({ cards, now: NOW, exam: EXAM })).toEqual(['today']);
  });
  it('introducedToday keeps today target stable after some new cards were done', () => {
    const before = planExam({ cards: unseen(30), now: NOW, exam: EXAM });
    const after = planExam({ cards: unseen(26), now: NOW, exam: EXAM, options: { introducedToday: 4 } });
    expect(after.days[0]!.newCount).toBe(0);
    expect(after.days.slice(1).map((d) => d.newCount)).toEqual(before.days.slice(1).map((d) => d.newCount));
  });
  it('treats reps 0 states as unseen', () => {
    const s: CardState = newCardState(NOW);
    const p = planExam({ cards: [{ id: 'x', state: s }, ...unseen(8)], now: NOW, exam: EXAM });
    expect(p.days.reduce((a, d) => a + d.newCount, 0)).toBe(9);
  });
});

describe('todayQueue', () => {
  it('lists due reviews first (most overdue first), then new cards in deck order', () => {
    const cards = [...unseen(30), seenDue('r2', '2026-11-16T07:00:00Z'), seenDue('r1', '2026-11-16T05:00:00Z')];
    const q = todayQueue({ cards, now: NOW, exam: EXAM });
    expect(q).toEqual(['r1', 'r2', 'n0', 'n1', 'n2', 'n3']);
    const p = planExam({ cards, now: NOW, exam: EXAM });
    expect(q).toHaveLength(p.days[0]!.newCount + p.days[0]!.reviewCount);
  });
  it('without an exam: all due reviews up to the cap plus the daily new cards', () => {
    const cards = [...unseen(50), ...Array.from({ length: 5 }, (_, i) => seenDue(`r${i}`, `2026-11-1${i}T08:00:00Z`)), seenDue('future', '2026-11-20T08:00:00Z')];
    const q = todayQueue({ cards, now: NOW, options: { maxNewPerDay: 3, maxReviewsPerDay: 4 } });
    expect(q).toEqual(['r0', 'r1', 'r2', 'r3', 'n0', 'n1', 'n2']);
  });
  it('is empty when nothing is due and no new cards are left', () => {
    expect(todayQueue({ cards: [seenDue('f', '2026-12-01T08:00:00Z')], now: NOW })).toEqual([]);
  });
});

describe('simulated user who finishes every queue until the exam', () => {
  it('sees every card at least once before the exam; last day has no new cards; exam day is empty', () => {
    const N = 120;
    const states = new Map<string, CardState | null>(Array.from({ length: N }, (_, i) => [`c${i}`, null] as const));
    const exam = new Date('2026-11-30T08:00:00Z'); // 14 study days from 16 Nov
    const sawNewOnLastDay: string[] = [];
    for (let day = 0; day < 15; day++) {
      const now = new Date(NOW.getTime() + day * 86_400_000);
      const cards: PlanCard[] = [...states].map(([id, state]) => ({ id, state }));
      const q = todayQueue({ cards, now, exam });
      if (day === 14) expect(q).toEqual([]); // exam day
      if (day === 13) q.forEach((id) => states.get(id) === null && sawNewOnLastDay.push(id));
      q.forEach((id, k) => {
        const at = new Date(now.getTime() + k * 30_000);
        states.set(id, review(states.get(id) ?? newCardState(at), 3, at).state);
      });
    }
    expect(sawNewOnLastDay).toEqual([]);
    expect([...states.values()].every((s) => s && s.reps >= 1)).toBe(true);
  });
});
