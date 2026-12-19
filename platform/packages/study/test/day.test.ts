import { describe, expect, it } from 'vitest';
import { zagrebDayIndex } from '@sokrat/core';
import { dayToDate, zagrebDay } from '../src';

describe('zagrebDay (fast, no Intl)', () => {
  it('matches core zagrebDayIndex around midnight and both DST switches', () => {
    const probes = [
      '2026-03-28T22:59:00Z', '2026-03-28T23:01:00Z', '2026-03-29T00:59:00Z', '2026-03-29T01:01:00Z', '2026-03-29T21:59:00Z', '2026-03-29T22:01:00Z',
      '2026-10-24T21:59:00Z', '2026-10-24T22:01:00Z', '2026-10-25T00:59:00Z', '2026-10-25T01:01:00Z', '2026-10-25T22:59:00Z', '2026-10-25T23:01:00Z',
      '2026-11-16T22:59:00Z', '2026-11-16T23:00:00Z', '2027-12-31T23:30:00Z', '2028-03-26T00:59:00Z', '2028-03-26T01:01:00Z',
    ];
    for (const p of probes) expect(zagrebDay(Date.parse(p)), p).toBe(zagrebDayIndex(new Date(p)));
  });
  it('matches core for 3000 spread instants', () => {
    for (let i = 0; i < 3000; i++) {
      const ms = Date.UTC(2025, 0, 1) + i * 17 * 3_600_000 + (i % 7) * 60_000;
      expect(zagrebDay(ms)).toBe(zagrebDayIndex(new Date(ms)));
    }
  });
  it('dayToDate', () => {
    expect(dayToDate(zagrebDay(Date.parse('2026-11-16T23:30:00Z')))).toBe('2026-11-17');
  });
});
