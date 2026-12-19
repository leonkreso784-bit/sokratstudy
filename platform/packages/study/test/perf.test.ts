import { describe, expect, it } from 'vitest';
import { planExam, type PlanCard } from '../src';

describe('performance (see scripts/bench-plan.ts)', () => {
  it('plans 5,000 cards in under 50 ms (median of 15, Node)', () => {
    const now = new Date('2026-11-16T08:00:00Z');
    const cards: PlanCard[] = Array.from({ length: 5000 }, (_, i) =>
      i % 5 === 0
        ? { id: `c${i}`, state: null }
        : { id: `c${i}`, state: { due: new Date(now.getTime() + (((i * 37) % 90) - 15) * 86_400_000).toISOString(), stability: 9, difficulty: 5, scheduledDays: 7, learningSteps: 0, reps: 3, lapses: 0, state: 2 } },
    );
    const t: number[] = [];
    for (let i = 0; i < 15; i++) {
      const s = performance.now();
      planExam({ cards, now, exam: new Date('2027-01-20T08:00:00Z') });
      t.push(performance.now() - s);
    }
    t.sort((a, b) => a - b);
    expect(t[7]!).toBeLessThan(50);
  });
});
