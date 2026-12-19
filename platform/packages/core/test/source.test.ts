import { describe, expect, it } from 'vitest';
import { withSource } from '../src/source';

const now = () => new Date('2026-11-11T10:20:00Z');
const last = { data: 12.4, asOf: new Date('2026-11-10T20:10:00Z') };

describe('withSource', () => {
  it('returns fresh data with its time', async () => {
    const r = await withSource(async () => 15, last, 1000, now);
    expect(r).toMatchObject({ data: 15, stale: false, outcome: 'fresh' });
    expect(r.asOf?.toISOString()).toBe('2026-11-11T10:20:00.000Z');
  });
  it('falls back to the last known value on error, marked stale', async () => {
    const r = await withSource(async () => { throw new Error('ISSP 503'); }, last, 1000, now);
    expect(r).toMatchObject({ data: 12.4, stale: true, outcome: 'cache', error: 'ISSP 503' });
    expect(r.asOf).toBe(last.asOf);
  });
  it('falls back on timeout', async () => {
    const r = await withSource(() => new Promise<number>((res) => setTimeout(() => res(1), 200)), last, 20, now);
    expect(r).toMatchObject({ data: 12.4, outcome: 'cache', error: 'timeout' });
  });
  it('never invents a value: no last known means data is null and outcome failed', async () => {
    const r = await withSource(async () => { throw new Error('offline'); }, null, 1000, now);
    expect(r).toMatchObject({ data: null, stale: true, outcome: 'failed', asOf: null });
  });
});
