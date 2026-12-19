import { UNITS } from '../src/units';
import { createRng } from '../src/rng';
import type { Question, Response } from '../src/question';
import { correctResponse } from '../src/check';

/** Every generator × seeds, as full questions (skill and topic set like buildRound does). */
export function* allQuestions(seeds: number): Generator<Question> {
  for (const topic of UNITS.flatMap(u => u.topics))
    for (const g of [...topic.gens, ...topic.fixed])
      for (let seed = 1; seed <= seeds; seed++)
        yield { ...g.make(createRng(seed)), skill: `${topic.id}:${g.name}`, topic: topic.id };
}

/** A plausible wrong answer for any question. */
export function wrongResponse(q: Question): Response {
  const b = q.body;
  switch (b.kind) {
    case 'blanks': return { kind: 'blanks', values: b.answers.map(a => String(a + 1)) };
    case 'mc': return { kind: 'mc', choice: (b.correct + 1) % b.options.length };
    case 'tiles': return { kind: 'tiles', picked: b.answer.map((_, i) => i).reverse() };
    case 'order': {
      const idx = b.items.map((_, i) => i);
      const sorted = idx.slice().sort((x, y) => (b.dir === 'asc' ? b.items[x] - b.items[y] : b.items[y] - b.items[x]));
      return { kind: 'order', picked: sorted.reverse() };
    }
    case 'pv': {
      const d = String(b.answer).padStart(6, '0').split('');
      return { kind: 'pv', cells: [...d.slice(1), d[0]] };
    }
    case 'column': {
      // The units digit one too high.
      const ok = correctResponse(q) as Extract<Response, { kind: 'column' }>;
      return { kind: 'column', digits: ok.digits.map((x, i) => (i === 0 ? String((Number(x) + 1) % 10) : x)), carries: ok.carries };
    }
  }
}

export const plainSpaceInNumber = (s: string) => /\d \d/.test(s);
export const getGen = (topicId: string, name: string) => {
  const t = UNITS.flatMap(u => u.topics).find(x => x.id === topicId)!;
  return [...t.gens, ...t.fixed].find(g => g.name === name)!;
};
export const asQ = (topicId: string, name: string, made: Omit<Question, 'skill' | 'topic'>): Question =>
  ({ ...made, skill: `${topicId}:${name}`, topic: topicId as Question['topic'] });
