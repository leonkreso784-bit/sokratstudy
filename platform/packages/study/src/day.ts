/**
 * Europe/Zagreb calendar day of an instant without Intl (fast for thousands of cards, works the same on Hermes).
 * Offset rule: UTC+1, UTC+2 from the last Sunday of March 01:00 UTC to the last Sunday of October 01:00 UTC.
 */
const DAY = 86_400_000;

function lastSundayUtc(year: number, month0: number): number {
  const last = Date.UTC(year, month0 + 1, 0); // last day of month, 00:00 UTC
  const dow = new Date(last).getUTCDay();
  return last - dow * DAY;
}

/** Day number (days since 1970-01-01 of the Zagreb calendar date) of an instant given in ms. */
export function zagrebDay(ms: number): number {
  const year = new Date(ms).getUTCFullYear();
  const dstStart = lastSundayUtc(year, 2) + 3_600_000;
  const dstEnd = lastSundayUtc(year, 9) + 3_600_000;
  const offset = ms >= dstStart && ms < dstEnd ? 7_200_000 : 3_600_000;
  return Math.floor((ms + offset) / DAY);
}

/** 'YYYY-MM-DD' of a day number. */
export function dayToDate(day: number): string {
  return new Date(day * DAY).toISOString().slice(0, 10);
}
