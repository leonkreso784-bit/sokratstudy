// Fact questions for subjects without generated numbers (Priroda i društvo). One generator = one fact, asked in 2 or 3
// ways (variants). A wrong answer brings back the SAME fact in a DIFFERENT variant, never the same question reshuffled.
import { rnd, shuffle, type Rng } from '../rng';
import { gen, sol, type Generator, type Made } from './common';

type Ask = (rng: Rng) => Made;

/** One fact, several ways of asking it. The variant index rides on the question so `similar` can pick another one. */
export const fact = (name: string, variants: Ask[]): Generator =>
  gen(name, rng => { const i = rnd(rng, 0, variants.length - 1); return { ...variants[i](rng), variant: i }; });

/** Multiple choice: the right answer plus 2 or 3 of the wrong ones, shuffled. `why` is the one-line explanation. */
export const choose = (prompt: string, right: string, wrong: string[], why: string, tip?: string): Ask => rng => {
  const options = shuffle(rng, [right, ...shuffle(rng, wrong).slice(0, Math.min(3, wrong.length))]);
  const wide = options.some(o => o.length > 14);
  return { prompt, body: { kind: 'mc', options, correct: options.indexOf(right), ...(wide ? { layout: 'wide' as const } : {}) }, solution: sol(why, undefined, true, tip) };
};

/** Točno or netočno, always in that order (like DA / NE in the workbook). The only multiple choice with two answers. */
export const TRUE_FALSE = ['Točno', 'Netočno'] as const;
export const trueFalse = (sentence: string, isTrue: boolean, why: string): Ask => () => ({
  prompt: `Točno ili netočno? „${sentence}”`,
  body: { kind: 'mc', options: [...TRUE_FALSE], correct: isTrue ? 0 : 1 },
  solution: sol(why),
});

/** Put things in order by tapping them (oldest first, top to bottom...). `items` are given in the right order. */
export const inOrder = (prompt: string, items: string[], why: string): Ask => rng => {
  let tiles = shuffle(rng, items);
  while (tiles.every((t, i) => t === items[i])) tiles = shuffle(rng, items);
  return { prompt, body: { kind: 'tiles', tiles, answer: items, sep: ' → ' }, solution: sol(why) };
};

/** One number to type, e.g. a century. `parts` holds the sentence with null where the number goes. */
export const number = (prompt: string, parts: (string | null)[], answer: number, why: string): Ask => () =>
  ({ prompt, body: { kind: 'blanks', parts, answers: [answer] }, solution: sol(why) });
