// Final review findings (docs/reviews/m1/review.md), each pinned by a test.
import { describe, expect, test } from 'vitest';
import { diagnose } from '../src/diagnose';
import { buildLesson, howSteps } from '../src/lesson';
import { emptyProgress, mistakeId, recordRound, dueMistakes } from '../src/progress';
import { reminderFor } from '../src/theory';
import { createRng } from '../src/rng';
import { cmpQ } from '../src/topics/usp';
import { one, sol } from '../src/topics/common';
import { words } from '../src/numbers';
import { asQ, getGen } from './helpers';
import type { Question } from '../src/question';

const blanks = (...v: string[]) => ({ kind: 'blanks' as const, values: v });
const texts = (q: Question, r: Parameters<typeof diagnose>[1]) =>
  buildLesson(q, r, createRng(1)).steps.map(s => (s.kind === 'how' ? `${s.title} ${s.text}` : s.kind === 'mistake' ? `${s.diagnosis?.title} ${s.diagnosis?.text}` : '')).join(' | ');

describe('I1 tisuća/tisuće rule', () => {
  test('the stated rule never says "pet i više tisuća"', () => {
    expect(reminderFor('rijeci:wordsToNum').rule).not.toMatch(/pet i više/);
    const q = asQ('rijeci', 'pickWords', { n: 663046, prompt: 'p', body: { kind: 'mc', options: [words(663046), words(663046).replace('tisuće', 'tisuća')], correct: 0, layout: 'wide' }, solution: sol('x') });
    const d = diagnose(q, { kind: 'mc', choice: 1 })!;
    expect(d.id).toBe('tisuca');
    expect(d.text).not.toMatch(/pet i više/);
    expect(d.text).toMatch(/dvije, tri ili četiri/);
  });
});

describe('I2 conversions and digit counts', () => {
  const conv = (unit: string, v: number) => asQ('mv', 'conversions', { src: 'book', prompt: 'Dopuni.', body: { kind: 'blanks', parts: ['1 T = ', null, ` ${unit}`], answers: [v] }, solution: sol('x') });
  test('1 T = __ J answered 1 is a ×10 mistake, not a missing inner zero', () => {
    const d = diagnose(conv('J', 1000), blanks('1'));
    expect(d?.id).toBe('valueOffTen');
    expect(d?.text ?? '').not.toMatch(/pet mjesta|šest mjesta/);
  });
  test('1 T = __ D answered 10 is not a digit swap', () => expect(diagnose(conv('D', 100), blanks('10'))?.id).toBe('valueOffTen'));
  test('a real missing zero in a 5-digit number says 5 digits', () => {
    const q = asQ('dek', 'unitsToNum', { n: 40040, prompt: 'p', body: one(40040), solution: sol('x') });
    const d = diagnose(q, blanks('4040'))!;
    expect(d.id).toBe('zeroMissing');
    expect(d.text).toMatch(/5 znamenaka/);
  });
});

describe('I3 failed review updates the old mistake', () => {
  test('three failed reviews keep one record', () => {
    const q0: Question = asQ('rijeci', 'wordsToNum', { n: 307060, prompt: 'p', body: one(307060), solution: sol('x') });
    let p = recordRound(emptyProgress, 'u', [{ q: q0, r: blanks('1'), correct: false }], 1000);
    for (let i = 1; i <= 3; i++) {
      const id = p.mistakes[0].id;
      const rq: Question = { ...q0, n: 100000 + i, body: one(100000 + i), review: id };
      p = recordRound(p, 'u', [{ q: rq, r: blanks('1'), correct: false }], 1000 + i);
    }
    expect(p.mistakes).toHaveLength(1);
    expect(dueMistakes(p, 1e15)).toHaveLength(1);
  });
});

describe('I4 units comparison reaches the deciding place', () => {
  test('701 780 ? 1 T + 9 D + 7 ST + 7 S', () => {
    const q = asQ('usp', 'cmpUnits', cmpQ(701780, 701790, undefined, '701 780', '1 T + 9 D + 7 ST + 7 S'));
    const t = howSteps(q).map(s => (s.kind === 'how' ? s.text : '')).join(' ');
    expect(t).toMatch(/\*\*D\*\*: 8 < 9/);
  });
});

describe('I6 mistake ids are per task', () => {
  test('two different comparisons get different ids', () =>
    expect(mistakeId(asQ('usp', 'cmpSwap', cmpQ(120000, 210000)))).not.toBe(mistakeId(asQ('usp', 'cmpSwap', cmpQ(130000, 310000)))));
});

describe('M2/M3 statements about 5-digit numbers', () => {
  test('a 5-digit number is not split into "prve tri znamenke"', () => {
    const q = asQ('rijeci', 'pickWords', { n: 50003, prompt: 'p', body: { kind: 'mc', options: [words(50003), 'x y'], correct: 0, layout: 'wide' }, solution: sol('x') });
    expect(texts(q, { kind: 'mc', choice: 1 })).not.toMatch(/Prve tri|\(050\)/);
  });
  test('5-digit comparison differing in the first digit does not claim equal digits to the left', () => {
    const q = asQ('usp', 'cmpSwap', cmpQ(45000, 54000));
    const d = diagnose(q, { kind: 'mc', choice: 2 })!;
    expect(d.text).not.toMatch(/iste sve do/);
  });
});
