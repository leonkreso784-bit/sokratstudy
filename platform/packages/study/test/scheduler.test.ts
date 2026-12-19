import { describe, expect, it } from 'vitest';
import { createScheduler, isNewState, newCardState, review } from '../src';

const t0 = new Date('2026-11-16T08:00:00Z');

describe('scheduler (ts-fsrs 6.0.0, FSRS-6)', () => {
  it('newCardState is new and due now, JSON-safe', () => {
    const s = newCardState(t0);
    expect(s).toMatchObject({ state: 0, reps: 0, lapses: 0, due: t0.toISOString() });
    expect(isNewState(s)).toBe(true);
    expect(JSON.parse(JSON.stringify(s))).toEqual(s);
  });
  it('first Again review moves to learning, due 10 minutes later, and logs the review', () => {
    const { state, log } = review(newCardState(t0), 1, t0);
    expect(state).toMatchObject({ state: 1, reps: 1, lastReview: t0.toISOString() });
    expect(new Date(state.due).getTime() - t0.getTime()).toBe(600_000);
    expect(log).toMatchObject({ rating: 1, state: 0, review: t0.toISOString() });
    expect(isNewState(state)).toBe(false);
  });
  it('with the single 10m learning step, first Good and Easy graduate a new card to review', () => {
    for (const rating of [3, 4] as const) {
      const { state } = review(newCardState(t0), rating, t0);
      expect(state).toMatchObject({ state: 2, reps: 1 });
      expect(new Date(state.due).getTime() - t0.getTime()).toBeGreaterThanOrEqual(86_400_000);
    }
  });
  it('intervals grow with Good and shrink after Again', () => {
    let s = newCardState(t0);
    let now = t0;
    const gaps: number[] = [];
    for (let i = 0; i < 6; i++) {
      s = review(s, 3, now).state;
      gaps.push(new Date(s.due).getTime() - now.getTime());
      now = new Date(s.due);
    }
    expect(gaps[5]!).toBeGreaterThan(gaps[3]!);
    expect(s.state).toBe(2);
    const lapsed = review(s, 1, now);
    expect(lapsed.state.lapses).toBe(1);
    expect(lapsed.state.state).toBe(3);
    expect(new Date(lapsed.state.due).getTime() - now.getTime()).toBeLessThan(gaps[5]!);
  });
  it('Easy gives a longer first interval than Hard', () => {
    const a = review(newCardState(t0), 4, t0).state;
    const b = review(newCardState(t0), 2, t0).state;
    expect(new Date(a.due).getTime()).toBeGreaterThan(new Date(b.due).getTime());
  });
  it('is deterministic for the same input, survives a JSON round trip', () => {
    const s1 = review(review(newCardState(t0), 3, t0).state, 3, new Date('2026-11-16T08:30:00Z'));
    const s2 = review(review(newCardState(t0), 3, t0).state, 3, new Date('2026-11-16T08:30:00Z'));
    expect(s1).toEqual(s2);
    const again = review(JSON.parse(JSON.stringify(s1.state)), 3, new Date('2026-11-20T08:00:00Z'));
    expect(again.state.reps).toBe(3);
  });
  it('rejects ratings outside 1..4', () => {
    expect(() => review(newCardState(t0), 0 as never, t0)).toThrow(RangeError);
    expect(() => review(newCardState(t0), 5 as never, t0)).toThrow(RangeError);
  });
  it('higher retention target schedules sooner', () => {
    const grind = (r: number) => {
      const sch = createScheduler({ requestRetention: r, enableFuzz: false });
      let s = sch.newCardState(t0);
      let now = t0;
      for (let i = 0; i < 5; i++) { s = sch.review(s, 3, now).state; now = new Date(s.due); }
      return now.getTime();
    };
    expect(grind(0.95)).toBeLessThan(grind(0.8));
  });
});
