import { describe, expect, it } from 'vitest';
import { pluralHr, countHr } from '../src/plural';

const dan = ['dan', 'dana', 'dana'] as const;
const sat = ['sat', 'sata', 'sati'] as const;

describe('pluralHr', () => {
  it.each([
    [0, 'sati'], [1, 'sat'], [2, 'sata'], [4, 'sata'], [5, 'sati'],
    [11, 'sati'], [12, 'sati'], [21, 'sat'], [22, 'sata'], [25, 'sati'], [101, 'sat'], [112, 'sati'],
  ])('%i -> %s', (n, form) => {
    expect(pluralHr(n, sat)).toBe(form);
  });
  it('formats counts', () => {
    expect(countHr(1, dan)).toBe('1 dan');
    expect(countHr(3, dan)).toBe('3 dana');
    expect(countHr(21, ['obrok', 'obroka', 'obroka'])).toBe('21 obrok');
  });
});
