import { describe, expect, test } from 'vitest';
import { words, wordTokens, fmt, parseNum, digitsOf, zeroy } from '../src/numbers';
import { createRng, rnd, pick, shuffle } from '../src/rng';

const cases: [number, string][] = [
  [0, 'nula'], [1, 'jedan'], [1000, 'tisuću'], [2000, 'dvije tisuće'], [5000, 'pet tisuća'],
  [11000, 'jedanaest tisuća'], [12000, 'dvanaest tisuća'], [21000, 'dvadeset jedna tisuća'],
  [22000, 'dvadeset dvije tisuće'], [101000, 'sto jedna tisuća'], [1000000, 'milijun'],
  [307060, 'tristo sedam tisuća šezdeset'], [230001, 'dvjesto trideset tisuća jedan'],
  [92030, 'devedeset dvije tisuće trideset'],
];

describe('words', () => {
  test.each(cases)('words(%i)', (n, w) => expect(words(n)).toBe(w));

  test('tisuće agreement for 2..999 thousands', () => {
    for (let t = 2; t < 1000; t++) {
      const noun = wordTokens(t * 1000).at(-1);
      const l2 = t % 100, l = t % 10;
      expect(noun).toBe(l2 >= 11 && l2 <= 14 ? 'tisuća' : l >= 2 && l <= 4 ? 'tisuće' : 'tisuća');
    }
  });
});

describe('fmt and parseNum', () => {
  test('fmt uses NBSP as thousands separator', () => expect(fmt(307060)).toBe('307 060'));
  test('fmt leaves small numbers alone', () => expect(fmt(999)).toBe('999'));
  test.each([
    ['92 030', 92030], ['92 030', 92030], ['92030', 92030], ['092030', 92030],
    ['', null], ['9a', null], ['1.000', 1000],
  ])('parseNum(%j)', (s, v) => expect(parseNum(s as string)).toBe(v));
});

describe('digits and zeroy', () => {
  test('digitsOf pads to 6', () => expect(digitsOf(92030)).toEqual([0, 9, 2, 0, 3, 0]));
  test('zeroy has an inner zero and 6 digits', () => {
    const r = createRng(1);
    for (let i = 0; i < 2000; i++) {
      const n = zeroy(r);
      expect(n).toBeGreaterThanOrEqual(100000);
      expect(n).toBeLessThanOrEqual(999999);
      expect(digitsOf(n).slice(1, 5)).toContain(0);
    }
  });
  test('zeroy five gives a 5-digit number', () => {
    const r = createRng(2);
    for (let i = 0; i < 500; i++) {
      const n = zeroy(r, { five: true });
      expect(n).toBeGreaterThanOrEqual(10000);
      expect(n).toBeLessThan(100000);
    }
  });
});

describe('rng', () => {
  test('createRng is deterministic', () => {
    const a = createRng(7), b = createRng(7);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  test('values are in [0,1)', () => {
    const r = createRng(9);
    for (let i = 0; i < 1000; i++) { const x = r(); expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThan(1); }
  });
  test('rnd is inclusive and pick/shuffle keep elements', () => {
    const r = createRng(4);
    const seen = new Set<number>();
    for (let i = 0; i < 500; i++) seen.add(rnd(r, 1, 3));
    expect([...seen].sort()).toEqual([1, 2, 3]);
    expect([1, 2, 3]).toContain(pick(r, [1, 2, 3]));
    expect(shuffle(r, [1, 2, 3, 4]).sort()).toEqual([1, 2, 3, 4]);
  });
});
