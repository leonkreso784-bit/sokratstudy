import { describe, expect, it } from 'vitest';
import { countNewSince, shouldFetch, USER_AGENT } from '../src/fetch-policy';

const now = new Date('2026-11-18T12:00:00Z');
const ago = (min: number) => new Date(now.getTime() - min * 60_000);

describe('shouldFetch', () => {
  it('fetches when there is no copy', () => expect(shouldFetch(null, now)).toBe(true));
  it('skips a copy younger than 30 minutes', () => expect(shouldFetch(ago(29), now)).toBe(false));
  it('fetches at 30 minutes and older', () => {
    expect(shouldFetch(ago(30), now)).toBe(true);
    expect(shouldFetch(ago(300), now)).toBe(true);
  });
  it('force overrides the gap', () => expect(shouldFetch(ago(1), now, true)).toBe(true));
  it('treats a copy from the future (clock change) as due', () => expect(shouldFetch(ago(-5), now)).toBe(true));
});

describe('countNewSince', () => {
  const seen = Date.parse('2026-11-18T10:00:00Z');
  it('counts only items strictly newer than seenAt', () => {
    expect(countNewSince(['2026-11-18T10:00:01Z', '2026-11-18T10:00:00Z', '2026-11-17T09:00:00Z'], seen)).toBe(1);
  });
  it('counts everything when never seen', () => expect(countNewSince(['2026-11-17T09:00:00Z', '2026-11-18T09:00:00Z'], 0)).toBe(2));
  it('ignores invalid dates and empty lists', () => {
    expect(countNewSince(['nonsense'], 0)).toBe(0);
    expect(countNewSince([], 0)).toBe(0);
  });
});

describe('USER_AGENT', () => {
  it('is printable ASCII, so fetch accepts it as a header', () => {
    expect(USER_AGENT).toMatch(/^[\x20-\x7e]+$/);
  });
});
