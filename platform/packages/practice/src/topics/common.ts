import type { Question, TopicId, Solution } from '../question';
import type { Rng } from '../rng';
import { digitsOf, PLACES } from '../numbers';

export type Made = Omit<Question, 'skill' | 'topic'>;
export interface Generator { name: string; make(rng: Rng): Made }
export interface Topic { id: TopicId; title: string; gens: Generator[]; fixed: Generator[] }

export const gen = (name: string, make: (rng: Rng) => Made): Generator => ({ name, make });
/** Fixed tasks from the book or the web, named fixed-1, fixed-2, ... */
export const fixedGens = (makers: ((rng: Rng) => Made)[]): Generator[] =>
  makers.map((m, i) => gen(`fixed-${i + 1}`, m));

/** "3 ST + 7 T + 6 D" terms of a number. */
export function unitsTerms(n: number): string[] {
  const t: string[] = [];
  digitsOf(n).forEach((x, i) => { if (x) t.push(`${x}\u00a0${PLACES[i]}`); });
  return t;
}

export const one = (answer: number) => ({ kind: 'blanks' as const, parts: [null], answers: [answer] });
export const sol = (text: string, pvN?: number, highlightZeros = true, tip?: string): Solution => ({
  text, ...(pvN !== undefined ? { pvTable: { n: pvN, highlightZeros } } : {}), ...(tip ? { tip } : {}),
});
