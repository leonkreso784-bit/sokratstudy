// What the phone remembers: rounds played, per-skill counts, and old mistakes to come back to.
// Pure functions over one JSON-able state; the app stores it (AsyncStorage) and nothing leaves the phone.
import type { Question, Response } from './question';
import type { RoundResult } from './round';

export interface MistakeRecord { id: string; at: number; q: Question; r: Response; state: 'new' | 'tried' | 'learned'; dueAt: number }
export interface ProgressState {
  version: 1;
  rounds: { at: number; unit: string; correct: number; total: number }[];
  skills: Record<string, { seen: number; right: number }>;
  mistakes: MistakeRecord[];
}

const DAY = 86400000;
const MAX_MISTAKES = 100, MAX_ROUNDS = 365;

export const emptyProgress: ProgressState = Object.freeze({ version: 1, rounds: [], skills: {}, mistakes: [] }) as ProgressState;

export const mistakeId = (q: Question) => `${q.skill}|${q.n ?? JSON.stringify([q.body, q.visual ?? null])}`;
/** The record a result belongs to: a review question updates the old mistake it came from. */
export const recordIdFor = (q: Question, p: ProgressState) =>
  q.review && p.mistakes.some(m => m.id === q.review) ? q.review : mistakeId(q);

export function parseProgress(json: string | null): ProgressState {
  if (!json) return emptyProgress;
  try {
    const p = JSON.parse(json);
    const ok = p && typeof p === 'object' && p.version === 1 && Array.isArray(p.rounds) && Array.isArray(p.mistakes)
      && p.skills && typeof p.skills === 'object' && !Array.isArray(p.skills);
    return ok ? (p as ProgressState) : emptyProgress;
  } catch {
    return emptyProgress;
  }
}

export function recordRound(p: ProgressState, unitId: string, results: RoundResult[], at: number): ProgressState {
  const skills = { ...p.skills };
  let mistakes = p.mistakes.slice();
  for (const { q, r, correct } of results) {
    const s = skills[q.skill] ?? { seen: 0, right: 0 };
    skills[q.skill] = { seen: s.seen + 1, right: s.right + (correct ? 1 : 0) };
    if (correct && q.review) mistakes = mistakes.filter(m => m.id !== q.review);
    if (!correct) {
      const { review: _drop, ...plain } = q;
      const old = q.review ? mistakes.find(m => m.id === q.review) : undefined;
      if (old) {
        // A failed review keeps the old record, now holding the newest attempt, and comes back tomorrow.
        mistakes = mistakes.map(m => (m === old ? { ...m, at, q: plain, r, state: 'tried', dueAt: at + DAY } : m));
      } else {
        const id = mistakeId(q);
        mistakes = mistakes.filter(m => m.id !== id);
        mistakes.push({ id, at, q: plain, r, state: 'new', dueAt: at });
      }
    }
  }
  mistakes.sort((a, b) => a.at - b.at);
  const correct = results.filter(x => x.correct).length;
  return {
    version: 1,
    rounds: [...p.rounds, { at, unit: unitId, correct, total: results.length }].slice(-MAX_ROUNDS),
    skills,
    mistakes: mistakes.slice(-MAX_MISTAKES),
  };
}

export function lessonDone(p: ProgressState, id: string, tryItCorrect: boolean, at: number): ProgressState {
  return {
    ...p,
    mistakes: p.mistakes.map(m => (m.id !== id ? m
      : { ...m, state: tryItCorrect ? 'learned' : 'tried', dueAt: at + (tryItCorrect ? 3 : 1) * DAY })),
  };
}

export const dueMistakes = (p: ProgressState, now: number): MistakeRecord[] =>
  p.mistakes.filter(m => m.dueAt <= now).sort((a, b) => a.at - b.at);
