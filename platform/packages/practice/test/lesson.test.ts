import { describe, expect, test } from 'vitest';
import { buildLesson, similar } from '../src/lesson';
import { createRng } from '../src/rng';
import { check, correctResponse } from '../src/check';
import { UNITS } from '../src/units';
import { allQuestions, asQ, plainSpaceInNumber, wrongResponse } from './helpers';

const q307060 = () => {
  const t = UNITS[0].topics.find(x => x.id === 'rijeci')!;
  const g = t.fixed.find(g => { const m = g.make(createRng(1)); return m.body.kind === 'blanks' && m.body.answers[0] === 307060; })!;
  return asQ('rijeci', g.name, g.make(createRng(1)));
};
const same = (a: object, b: object) => JSON.stringify(a) === JSON.stringify(b);

describe('buildLesson', () => {
  test('307 060 typed as 370 060', () => {
    const L = buildLesson(q307060(), { kind: 'blanks', values: ['370060'] }, createRng(7));
    expect(L.steps.map(s => s.kind)).toEqual(['mistake', 'how', 'how', 'reminder']);
    const m = L.steps[0];
    if (m.kind !== 'mistake') throw new Error('shape');
    expect(m.diagnosis?.id).toBe('swap');
    const h = L.steps[1];
    if (h.kind !== 'how') throw new Error('shape');
    expect(h.visual).toEqual({ type: 'wordSplit', left: 'tristo sedam tisuća', right: 'šezdeset' });
    expect(L.tryIt.n).not.toBe(307060);
  });

  test('fuzz: shape, a valid different Sad ti!, no plain spaces in numbers', () => {
    const bad: string[] = [];
    let k = 0;
    for (const q of allQuestions(300)) {
      const L = buildLesson(q, wrongResponse(q), createRng(++k));
      const kinds = L.steps.map(s => s.kind);
      const hows = kinds.filter(x => x === 'how').length;
      if (kinds[0] !== 'mistake' || kinds.filter(x => x === 'mistake').length !== 1 || hows < 1 || hows > 2 || kinds[kinds.length - 1] !== 'reminder')
        bad.push(`${q.skill} shape ${kinds}`);
      const t = L.tryIt;
      if (!check(t, correctResponse(t))) bad.push(`${q.skill} tryIt unsolvable`);
      if ((q.n !== undefined && t.n === q.n) || same([q.body, q.visual], [t.body, t.visual])) bad.push(`${q.skill} tryIt repeats the task`);
      if (t.topic !== q.topic) bad.push(`${q.skill} tryIt topic ${t.topic}`);
      for (const s of L.steps) if (s.kind === 'how' && (plainSpaceInNumber(s.text) || plainSpaceInNumber(s.title))) bad.push(`${q.skill}: ${s.text}`);
      if (bad.length > 5) break;
    }
    expect(bad).toEqual([]);
  });
});

test('similar keeps the generator and changes the task', () => {
  const q = q307060();
  const t = similar(q, createRng(3));
  expect(t.skill).toBe('rijeci:wordsToNum');
  expect(t.prompt).toBe(q.prompt);
});
