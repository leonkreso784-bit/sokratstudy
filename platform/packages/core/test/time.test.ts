import { describe, expect, it } from 'vitest';
import { zagrebParts, formatAge, formatClock } from '../src/time';

describe('zagrebParts', () => {
  it('handles summer time (UTC+2) before the 25 Oct 2026 change', () => {
    const p = zagrebParts(new Date('2026-10-25T00:30:00Z'));
    expect([p.day, p.month, p.hour, p.minute]).toEqual([25, 10, 2, 30]);
  });
  it('handles winter time (UTC+1) after the change', () => {
    const p = zagrebParts(new Date('2026-10-25T01:30:00Z'));
    expect([p.day, p.month, p.hour, p.minute]).toEqual([25, 10, 2, 30]);
  });
  it('formats a 07:59 deadline the same either side of the change', () => {
    expect(formatClock(new Date('2026-10-24T05:59:00Z'))).toBe('07:59');
    expect(formatClock(new Date('2026-10-26T06:59:00Z'))).toBe('07:59');
  });
});

describe('formatAge', () => {
  const now = new Date('2026-11-11T10:20:00Z'); // 11:20 in Zagreb
  it.each([
    ['2026-11-11T10:19:40Z', 'upravo'],
    ['2026-11-11T10:08:00Z', 'prije 12 min'],
    ['2026-11-11T08:20:00Z', 'prije 2 sata'],
    ['2026-11-11T05:20:00Z', 'prije 5 sati'],
    ['2026-11-10T20:10:00Z', 'jučer u 21:10'],
    ['2026-11-03T09:00:00Z', '03.11. u 10:00'],
  ])('%s -> %s', (iso, text) => {
    expect(formatAge(new Date(iso), now)).toBe(text);
  });
  it('treats 23:30 yesterday in Zagreb as yesterday, not hours ago, across midnight', () => {
    expect(formatAge(new Date('2026-11-10T22:30:00Z'), new Date('2026-11-11T00:10:00Z'))).toBe('jučer u 23:30');
  });
});
