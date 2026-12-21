/** A source fetched less than this long ago is not fetched again, except on pull to refresh. */
export const MIN_FETCH_GAP_MS = 30 * 60_000;

/** Whether a source should be fetched now: never fetched, forced, or last fetched 30 minutes ago or more. */
export function shouldFetch(asOf: Date | null, now: Date, force = false): boolean {
  if (force || !asOf) return true;
  const age = now.getTime() - asOf.getTime();
  return age < 0 || age >= MIN_FETCH_GAP_MS;
}

/** How many items (ISO instants) are newer than the moment the list was last opened. */
export function countNewSince(dates: string[], seenAtMs: number): number {
  return dates.filter((d) => {
    const t = Date.parse(d);
    return Number.isFinite(t) && t > seenAtMs;
  }).length;
}

/** Sent with every outside fetch. HTTP headers must be ASCII: a "č" here made every fetch throw (M2 emulator check). */
export const USER_AGENT = 'Sokrat/0.2 (studentska aplikacija, samo citanje)';
