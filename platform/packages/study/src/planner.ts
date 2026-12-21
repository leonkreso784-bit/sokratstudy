import { zagrebDay, dayToDate } from './day';
import type { CardState } from './scheduler';

export interface PlanCard {
  id: string;
  /** null or reps 0 means never studied */
  state: CardState | null;
}

export interface PlanOptions {
  /** cap of new cards per day, default 20 */
  maxNewPerDay?: number;
  /** cap of reviews per day. Used only without an exam date; before an exam everything due must be seen. Default 200. */
  maxReviewsPerDay?: number;
  /** overdue cards (due before today) are spread over this many days starting today, default 3 */
  backlogDays?: number;
  /**
   * New cards are projected to come back this many days after they are introduced (so the plan shows realistic
   * review load), default [1, 3]. Only for the counts of future days.
   */
  learnOffsets?: readonly number[];
  /** New cards already introduced today (the app counts them from the review log); keeps today's new target stable. */
  introducedToday?: number;
}

export interface DayTarget {
  /** 'YYYY-MM-DD' (Europe/Zagreb) */
  date: string;
  newCount: number;
  reviewCount: number;
}

export interface ExamPlan {
  /** one entry per day from today to the day before the exam; empty when the exam is today or past */
  days: DayTarget[];
  examDate: string;
  /** new cards that cannot be introduced before the exam under the daily cap (or because the exam is tomorrow) */
  unscheduledNew: number;
}

const DEFAULTS = { maxNewPerDay: 20, maxReviewsPerDay: 200, backlogDays: 3, learnOffsets: [1, 3] as readonly number[], introducedToday: 0 };

interface Built {
  today: number;
  examDay: number | null;
  /** per day index (0 = today): ids to review / introduce */
  reviews: string[][];
  news: string[][];
  unscheduledNew: number;
}

const isUnseen = (c: PlanCard) => !c.state || c.state.reps === 0;
const dueMs = (c: PlanCard) => Date.parse(c.state!.due);

/** Even split of `total` over `parts`, remainder to the earliest parts. */
function split(total: number, parts: number): number[] {
  const base = Math.floor(total / parts);
  const rem = total - base * parts;
  return Array.from({ length: parts }, (_, i) => base + (i < rem ? 1 : 0));
}

function build(cards: readonly PlanCard[], now: Date, exam: Date | null, o: PlanOptions): Built {
  const opt = { ...DEFAULTS, ...o };
  const today = zagrebDay(now.getTime());
  const examDay = exam ? zagrebDay(exam.getTime()) : null;

  const unseen: string[] = [];
  const seen: { id: string; ms: number; day: number }[] = [];
  for (const c of cards) {
    if (isUnseen(c)) unseen.push(c.id);
    else {
      const ms = dueMs(c);
      seen.push({ id: c.id, ms, day: zagrebDay(ms) });
    }
  }
  seen.sort((a, b) => a.ms - b.ms); // most overdue / earliest due first

  if (examDay === null) {
    // No exam: due reviews (most overdue first) and a capped number of new cards today. No horizon.
    const due = seen.filter((s) => s.day <= today).slice(0, opt.maxReviewsPerDay).map((s) => s.id);
    const nNew = Math.max(0, opt.maxNewPerDay - opt.introducedToday);
    return { today, examDay, reviews: [due], news: [unseen.slice(0, nNew)], unscheduledNew: Math.max(0, unseen.length - nNew) };
  }

  const N = examDay - today; // days before the exam, today included
  if (N <= 0) return { today, examDay, reviews: [], news: [], unscheduledNew: unseen.length };
  const reviews: string[][] = Array.from({ length: N }, () => []);
  const news: string[][] = Array.from({ length: N }, () => []);

  // Reviews: overdue backlog is spread over the next few days, later due dates stay, anything due on/after the exam
  // is pulled to the last day (a final review-only pass).
  const backlog = seen.filter((s) => s.day < today);
  const k = Math.min(Math.max(1, opt.backlogDays), N);
  let at = 0;
  split(backlog.length, k).forEach((n, d) => {
    for (let j = 0; j < n; j++) reviews[d]!.push(backlog[at++]!.id);
  });
  for (const s of seen) {
    if (s.day < today) continue;
    reviews[Math.min(s.day - today, N - 1)]!.push(s.id);
  }

  // New cards: every day except the last one (review-only). Even spread, capped.
  const D = N - 1;
  const total = unseen.length + opt.introducedToday;
  let unscheduledNew = unseen.length;
  if (D > 0 && unseen.length > 0) {
    const plan = split(total, D);
    let taken = 0;
    plan.forEach((n, d) => {
      let want = Math.min(n, opt.maxNewPerDay);
      if (d === 0) want = Math.max(0, want - opt.introducedToday);
      const slice = unseen.slice(taken, taken + want);
      taken += slice.length;
      news[d] = slice;
      for (const off of opt.learnOffsets) {
        if (d + off < N) for (const id of slice) reviews[d + off]!.push(id);
      }
    });
    unscheduledNew = unseen.length - taken;
  }
  return { today, examDay, reviews, news, unscheduledNew };
}

/** Per-day targets from today to the day before the exam. Nothing is scheduled on or after the exam day. */
export function planExam(input: { cards: readonly PlanCard[]; now: Date; exam: Date; options?: PlanOptions }): ExamPlan {
  const b = build(input.cards, input.now, input.exam, input.options ?? {});
  return {
    days: b.reviews.map((r, i) => ({ date: dayToDate(b.today + i), newCount: b.news[i]!.length, reviewCount: r.length })),
    examDate: dayToDate(b.examDay!),
    unscheduledNew: b.unscheduledNew,
  };
}

/**
 * Ordered card ids for today: due reviews first (most overdue first), then new cards in deck order.
 * With `exam`, today's slice of the exam plan (backlog share, final-pass cards on the last day); an exam today or in the
 * past gives an empty queue. Without `exam`, everything due (capped) plus the daily new cards.
 */
export function todayQueue(input: { cards: readonly PlanCard[]; now: Date; exam?: Date | null; options?: PlanOptions }): string[] {
  const b = build(input.cards, input.now, input.exam ?? null, input.options ?? {});
  if (b.reviews.length === 0) return [];
  return [...b.reviews[0]!, ...b.news[0]!];
}
