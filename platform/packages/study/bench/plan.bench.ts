// Spike: plan computation for 5,000 synthetic cards must stay under 50 ms (TECH_DESIGN open question 1).
// Run: pnpm --filter @sokrat/study bench   (Node; Hermes on a phone is slower, measure there before M1 ships)
import { bench, describe } from 'vitest';
import { planExam, todayQueue, type PlanCard } from '../src/index';

const NOW = new Date('2026-11-16T08:00:00Z');
const EXAM = new Date('2027-01-20T08:00:00Z');
const DAY = 86_400_000;

const cards: PlanCard[] = Array.from({ length: 5000 }, (_, i) => {
  if (i % 5 === 0) return { id: `c${i}`, state: null }; // 20% new
  const dueDay = ((i * 37) % 90) - 15; // -15 .. +74 days around today
  return {
    id: `c${i}`,
    state: {
      due: new Date(NOW.getTime() + dueDay * DAY + (i % 24) * 3_600_000).toISOString(),
      stability: 10, difficulty: 5, scheduledDays: 7, learningSteps: 0, reps: 4, lapses: 0, state: 2 as const,
    },
  };
});

describe('5,000 cards', () => {
  bench('planExam', () => { planExam({ cards, now: NOW, exam: EXAM }); });
  bench('todayQueue', () => { todayQueue({ cards, now: NOW, exam: EXAM }); });
});
