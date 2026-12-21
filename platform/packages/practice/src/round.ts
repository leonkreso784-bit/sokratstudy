import type { Question, Response } from './question';
import type { Unit } from './units';
import { type Rng, pick, shuffle } from './rng';
import { check, emptyResponse, isComplete } from './check';

const FIXED_CHANCE = 0.25;
/** "Dalje" sits where "Provjeri" was; ignore next for this long after submit so a double tap can't skip the feedback. */
export const NEXT_LOCK_MS = 600;

/** n questions: up to 2 review questions first, then rotating through the unit's topics in a shuffled order. */
export function buildRound(unit: Unit, n: number, rng: Rng, review: Question[] = []): Question[] {
  const order = shuffle(rng, unit.topics);
  const out: Question[] = review.slice(0, Math.min(2, n));
  for (let k = 0; out.length < n; k++) {
    const topic = order[k % order.length];
    const useFixed = topic.fixed.length > 0 && rng() < FIXED_CHANCE;
    const g = pick(rng, useFixed ? topic.fixed : topic.gens);
    out.push({ ...g.make(rng), skill: `${topic.id}:${g.name}`, topic: topic.id });
  }
  return out;
}

export interface RoundResult { q: Question; r: Response; correct: boolean }
export interface RoundState {
  questions: Question[];
  index: number;
  response: Response;
  results: RoundResult[];
  phase: 'answering' | 'feedback' | 'done';
  submittedAt?: number;
}
export type RoundAction =
  | { type: 'respond'; response: Response }
  | { type: 'submit'; at?: number }
  | { type: 'next'; at?: number };

export function startRound(questions: Question[]): RoundState {
  return { questions, index: 0, response: emptyResponse(questions[0]), results: [], phase: 'answering' };
}

/** Pure. Returns the same object when an action doesn't apply, so double taps are no-ops. */
export function roundReducer(s: RoundState, a: RoundAction): RoundState {
  const q = s.questions[s.index];
  switch (a.type) {
    case 'respond':
      if (s.phase !== 'answering') return s;
      return { ...s, response: a.response };
    case 'submit':
      if (s.phase !== 'answering' || !isComplete(q, s.response)) return s;
      return { ...s, phase: 'feedback', submittedAt: a.at, results: [...s.results, { q, r: s.response, correct: check(q, s.response) }] };
    case 'next': {
      if (s.phase !== 'feedback') return s;
      if (a.at !== undefined && s.submittedAt !== undefined && a.at - s.submittedAt < NEXT_LOCK_MS) return s;
      const index = s.index + 1;
      if (index >= s.questions.length) return { ...s, phase: 'done' };
      return { ...s, index, response: emptyResponse(s.questions[index]), phase: 'answering' };
    }
  }
}

export function score(s: Pick<RoundState, 'results'>): { correct: number; total: number; stars: 0 | 1 | 2 | 3 | 4 | 5 } {
  const total = s.results.length;
  const correct = s.results.filter(r => r.correct).length;
  const stars = (total ? Math.round((5 * correct) / total) : 0) as 0 | 1 | 2 | 3 | 4 | 5;
  return { correct, total, stars };
}
