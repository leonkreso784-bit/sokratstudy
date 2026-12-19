import { createEmptyCard, fsrs, generatorParameters, type Card as FsrsCard, type Grade } from 'ts-fsrs';

/** 1 again, 2 hard, 3 good, 4 easy. */
export type Rating = 1 | 2 | 3 | 4;
/** 0 new, 1 learning, 2 review, 3 relearning (ts-fsrs State). */
export type FsrsStateCode = 0 | 1 | 2 | 3;

/** JSON-safe card state (dates as ISO strings) for SQLite `card_state.fsrs_json`. */
export interface CardState {
  due: string;
  stability: number;
  difficulty: number;
  scheduledDays: number;
  learningSteps: number;
  reps: number;
  lapses: number;
  state: FsrsStateCode;
  lastReview?: string;
}

/** JSON-safe review log row (the state is the one BEFORE the review), kept for later parameter optimisation. */
export interface ReviewLog {
  rating: Rating;
  state: FsrsStateCode;
  due: string;
  stability: number;
  difficulty: number;
  scheduledDays: number;
  learningSteps: number;
  review: string;
}

export interface SchedulerOptions {
  /** target recall probability, default 0.9 */
  requestRetention?: number;
  maximumInterval?: number;
  enableFuzz?: boolean;
}

const toFsrs = (s: CardState): FsrsCard => ({
  due: new Date(s.due),
  stability: s.stability,
  difficulty: s.difficulty,
  scheduled_days: s.scheduledDays,
  learning_steps: s.learningSteps,
  reps: s.reps,
  lapses: s.lapses,
  state: s.state,
  last_review: s.lastReview ? new Date(s.lastReview) : undefined,
});

const fromFsrs = (c: FsrsCard): CardState => ({
  due: c.due.toISOString(),
  stability: c.stability,
  difficulty: c.difficulty,
  scheduledDays: c.scheduled_days,
  learningSteps: c.learning_steps,
  reps: c.reps,
  lapses: c.lapses,
  state: c.state as FsrsStateCode,
  ...(c.last_review ? { lastReview: c.last_review.toISOString() } : {}),
});

/** A card never reviewed has no history yet. */
export const isNewState = (s: CardState | null | undefined): boolean => !s || s.reps === 0;

export function createScheduler(opts: SchedulerOptions = {}) {
  const f = fsrs(
    generatorParameters({
      ...(opts.requestRetention !== undefined ? { request_retention: opts.requestRetention } : {}),
      ...(opts.maximumInterval !== undefined ? { maximum_interval: opts.maximumInterval } : {}),
      enable_fuzz: opts.enableFuzz ?? true,
      // One 10 minute step: Opet comes back later in the session, Dobro and Lako graduate a new card (the planner's model).
      learning_steps: ['10m'],
      relearning_steps: ['10m'],
    }),
  );
  return {
    newCardState(now: Date): CardState {
      return fromFsrs(createEmptyCard(now));
    },
    review(state: CardState, rating: Rating, now: Date): { state: CardState; log: ReviewLog } {
      if (![1, 2, 3, 4].includes(rating)) throw new RangeError(`rating must be 1..4, got ${rating}`);
      const r = f.next(toFsrs(state), now, rating as unknown as Grade);
      const l = r.log;
      return {
        state: fromFsrs(r.card),
        log: {
          rating: l.rating as unknown as Rating,
          state: l.state as FsrsStateCode,
          due: l.due.toISOString(),
          stability: l.stability,
          difficulty: l.difficulty,
          scheduledDays: l.scheduled_days,
          learningSteps: l.learning_steps,
          review: l.review.toISOString(),
        },
      };
    },
  };
}

const defaults = createScheduler();

/** New card state, due `now`. */
export const newCardState = (now: Date): CardState => defaults.newCardState(now);
/** Apply one review with default FSRS-6 parameters (retention 0.9, fuzz on). */
export const review = (state: CardState, rating: Rating, now: Date) => defaults.review(state, rating, now);

