import { describe, expect, test } from 'vitest';
import { UNITS } from '../src/units';
import { createRng } from '../src/rng';
import { correctResponse, emptyResponse } from '../src/check';
import { buildRound, NEXT_LOCK_MS, roundReducer, score, startRound, type RoundState } from '../src/round';

const unit = UNITS[0];

describe('buildRound', () => {
  test('5 questions from at least 4 topics, with skill and topic set', () => {
    const qs = buildRound(unit, 5, createRng(3));
    expect(qs).toHaveLength(5);
    expect(new Set(qs.map(q => q.topic)).size).toBeGreaterThanOrEqual(4);
    for (const q of qs) expect(q.skill).toMatch(/^(dek|rijeci|mv|usp|niz):[A-Za-z0-9-]+$/);
  });
  test('deterministic for a seed', () => {
    expect(buildRound(unit, 5, createRng(9))).toEqual(buildRound(unit, 5, createRng(9)));
  });
  test('uses fixed tasks sometimes', () => {
    let fixed = 0;
    for (let s = 1; s <= 200; s++) fixed += buildRound(unit, 5, createRng(s)).filter(q => q.skill.includes(':fixed-')).length;
    expect(fixed).toBeGreaterThan(50);
    expect(fixed).toBeLessThan(400);
  });
});

describe('roundReducer', () => {
  const qs = buildRound(unit, 5, createRng(4));
  const answer = (s: RoundState, right: boolean): RoundState => {
    const q = s.questions[s.index];
    const r = right ? correctResponse(q) : wrongResponse(q);
    return roundReducer(roundReducer(s, { type: 'respond', response: r }), { type: 'submit' });
  };

  test('starts answering the first question with an empty response', () => {
    const s = startRound(qs);
    expect(s).toMatchObject({ index: 0, phase: 'answering', results: [] });
    expect(s.response).toEqual(emptyResponse(qs[0]));
  });
  test('submit while incomplete changes nothing', () => {
    const s = startRound(qs);
    expect(roundReducer(s, { type: 'submit' })).toBe(s);
  });
  test('double submit records one result', () => {
    const s1 = answer(startRound(qs), true);
    const s2 = roundReducer(s1, { type: 'submit' });
    expect(s2.results).toHaveLength(1);
    expect(s2.phase).toBe('feedback');
    expect(s2.results[0].correct).toBe(true);
  });
  test('respond during feedback is ignored', () => {
    const s1 = answer(startRound(qs), true);
    expect(roundReducer(s1, { type: 'respond', response: emptyResponse(qs[0]) })).toBe(s1);
  });
  test('next moves on with a fresh response; last next is done', () => {
    let s = startRound(qs);
    for (let i = 0; i < 5; i++) {
      s = answer(s, i !== 2);
      s = roundReducer(s, { type: 'next' });
    }
    expect(s.phase).toBe('done');
    expect(s.results.map(r => r.correct)).toEqual([true, true, false, true, true]);
    expect(score(s)).toEqual({ correct: 4, total: 5, stars: 4 });
  });
  test('next right after submit is ignored (a double tap lands on Dalje)', () => {
    let s = startRound(qs);
    s = roundReducer(s, { type: 'respond', response: correctResponse(qs[0]) });
    s = roundReducer(s, { type: 'submit', at: 1000 });
    expect(roundReducer(s, { type: 'next', at: 1200 })).toBe(s);
    expect(roundReducer(s, { type: 'next', at: 1000 + NEXT_LOCK_MS }).index).toBe(1);
  });
  test('next while answering is ignored', () => {
    const s = startRound(qs);
    expect(roundReducer(s, { type: 'next' })).toBe(s);
  });
});

describe('score', () => {
  test('stars round 5 x correct / total', () => {
    const fake = (c: number, t: number) => ({ results: Array.from({ length: t }, (_, i) => ({ correct: i < c })) }) as RoundState;
    expect(score(fake(0, 5)).stars).toBe(0);
    expect(score(fake(3, 5)).stars).toBe(3);
    expect(score(fake(5, 5)).stars).toBe(5);
    expect(score(fake(0, 0))).toEqual({ correct: 0, total: 0, stars: 0 });
  });
});

/** A complete but wrong answer for any kind. */
function wrongResponse(q: RoundState['questions'][number]) {
  const b = q.body;
  switch (b.kind) {
    case 'blanks': return { kind: 'blanks' as const, values: b.answers.map(a => String(a + 1)) };
    case 'mc': return { kind: 'mc' as const, choice: (b.correct + 1) % b.options.length };
    case 'tiles': return { kind: 'tiles' as const, picked: [...correctPicked(q)].reverse() };
    case 'order': { const r = correctResponse(q); return { kind: 'order' as const, picked: (r as { picked: number[] }).picked.slice().reverse() }; }
    case 'pv': return { kind: 'pv' as const, cells: ['9', '9', '9', '9', '9', '9'] };
    case 'column': return { kind: 'column' as const, digits: b.carries.map(() => '9'), carries: b.carries.map(() => '') };
  }
}
const correctPicked = (q: RoundState['questions'][number]) => (correctResponse(q) as { picked: number[] }).picked;
