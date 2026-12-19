import { describe, expect, test } from 'vitest';
import { diagnose, kidNumber } from '../src/diagnose';
import { createRng } from '../src/rng';
import { cmpQ } from '../src/topics/usp';
import { numberLineQ } from '../src/topics/niz';
import { one, sol } from '../src/topics/common';
import { allQuestions, asQ, getGen, plainSpaceInNumber, wrongResponse } from './helpers';
import { UNITS } from '../src/units';

const q307060 = () => {
  const t = UNITS[0].topics.find(x => x.id === 'rijeci')!;
  const i = t.fixed.findIndex(g => { const m = g.make(createRng(1)); return m.body.kind === 'blanks' && m.body.answers[0] === 307060; });
  return asQ('rijeci', t.fixed[i].name, t.fixed[i].make(createRng(1)));
};
const blanks = (...v: string[]) => ({ kind: 'blanks' as const, values: v });

describe('diagnose', () => {
  test('307 060 typed as 370 060 is a swap of DT and T', () => {
    const d = diagnose(q307060(), blanks('370060'))!;
    expect(d.id).toBe('swap');
    expect(d.marks).toEqual([1, 2]);
    expect(d.text).toContain('DT');
  });
  test('402 007 typed as 427 is a missing zero', () => {
    const q = asQ('dek', 'unitsToNum', { n: 402007, prompt: 'Koji je to broj? Napiši ga znamenkama.', visual: { type: 'big', text: '4 ST + 2 T + 7 J' }, body: one(402007), solution: sol('x', 402007) });
    expect(diagnose(q, blanks('427'))!.id).toBe('zeroMissing');
  });
  test('684 999 > 685 001 is comparing from the end', () => {
    const q = asQ('usp', 'cmpClose', cmpQ(684999, 685001));
    if (q.body.kind !== 'mc') throw new Error('shape');
    const d = diagnose(q, { kind: 'mc', choice: q.body.options.indexOf('>') })!;
    expect(d.id).toBe('cmpFromEnd');
    expect(d.text).toContain('T');
  });
  test('one step too far on the number line', () => {
    const q = asQ('niz', 'numberLine', numberLineQ({ start: 600000, step: 100, arrowAt: 5 }));
    expect(diagnose(q, blanks('600600'))!.id).toBe('offByStep');
  });
  test('a random wrong number has no named misconception', () => {
    expect(diagnose(q307060(), blanks(String(307060 + 13)))).toBeNull();
  });
  test('kidNumber reads a word option back to its number', () => {
    const g = getGen('rijeci', 'pickWords');
    for (let s = 1; s < 50; s++) {
      const q = asQ('rijeci', 'pickWords', g.make(createRng(s)));
      if (q.body.kind !== 'mc') continue;
      const c = q.body.correct;
      expect(kidNumber(q, { kind: 'mc', choice: c })).toBe(q.n);
    }
  });
  test('fuzz: never throws, marks in range, no plain spaces in numbers', () => {
    const bad: string[] = [];
    for (const q of allQuestions(300)) {
      const d = diagnose(q, wrongResponse(q));
      if (!d) continue;
      if (!d.marks.every(m => m >= 0 && m <= 5)) bad.push(`${q.skill} marks ${d.marks}`);
      if (plainSpaceInNumber(d.text) || plainSpaceInNumber(d.title)) bad.push(`${q.skill}: ${d.text}`);
    }
    expect(bad.slice(0, 5)).toEqual([]);
  });
});
