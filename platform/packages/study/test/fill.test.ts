import { describe, expect, it } from 'vitest';
import { matchFill, normalizeFill } from '../src';

describe('matchFill', () => {
  it('ignores case and surrounding space/punctuation', () => {
    expect(matchFill('  Sustav. ', { answer: 'sustav' })).toBe(true);
    expect(matchFill('"sustav"!', { answer: 'Sustav' })).toBe(true);
    expect(matchFill('(sustav)', { answer: 'sustav' })).toBe(true);
  });
  it.each([
    ['cesta', 'česta'], ['ćevap', 'cevap'], ['sala', 'šala'], ['zena', 'žena'], ['Đak', 'dak'], ['djak', 'đak'],
    ['Rijeka-grad', 'rijeka grad'], ['ŠĆŽČĐ', 'sczcd'],
  ])('diacritic tolerant: %s ~ %s', (a, b) => {
    expect(matchFill(a, { answer: b })).toBe(true);
    expect(matchFill(b, { answer: a })).toBe(true);
  });
  it('hyphen and spaces are interchangeable', () => {
    expect(matchFill('long term', { answer: 'long-term' })).toBe(true);
    expect(matchFill('long   term', { answer: 'long-term' })).toBe(true);
  });
  it('accepts alternatives from answers[]', () => {
    const e = { answer: 'interni', answers: ['unutarnji', 'Unutarnji tokovi'] };
    expect(matchFill('unutarnji', e)).toBe(true);
    expect(matchFill('unutarnji tokovi', e)).toBe(true);
    expect(matchFill('vanjski', e)).toBe(false);
  });
  it('decimal comma equals decimal dot, and signs are kept', () => {
    expect(matchFill('0,5', { answer: '0.5' })).toBe(true);
    expect(matchFill('0.5', { answer: '0,5' })).toBe(true);
    expect(matchFill('-2,5', { answer: '-2.5' })).toBe(true);
    expect(matchFill('−2,5', { answer: '-2.5' })).toBe(true);
    expect(matchFill('2,5', { answer: '-2.5' })).toBe(false);
    expect(matchFill('0.6', { answer: '0.5' })).toBe(false);
  });
  it('rejects empty and wrong answers', () => {
    expect(matchFill('', { answer: 'x' })).toBe(false);
    expect(matchFill('  .', { answer: '' })).toBe(false);
    expect(matchFill('sustavi', { answer: 'sustav' })).toBe(false);
  });
  it('normalizeFill is idempotent', () => {
    for (const s of ['Šuma, ', '0,50', 'Dj-ak  x']) expect(normalizeFill(normalizeFill(s))).toBe(normalizeFill(s));
  });
});
