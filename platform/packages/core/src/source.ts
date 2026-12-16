export type Outcome = 'fresh' | 'cache' | 'failed';

export interface LastKnown<T> { data: T; asOf: Date }

export type Sourced<T> =
  | { data: T; asOf: Date; stale: boolean; outcome: 'fresh' | 'cache'; error?: string }
  | { data: null; asOf: null; stale: true; outcome: 'failed'; error: string };

/**
 * Every outside call goes through this: never a blank screen, never fake data.
 * Fresh value, or the last known one marked stale, or null with outcome "failed".
 */
export async function withSource<T>(
  fn: () => Promise<T>,
  lastKnown: LastKnown<T> | null,
  timeoutMs: number,
  now: () => Date = () => new Date(),
): Promise<Sourced<T>> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const data = await Promise.race([
      fn(),
      new Promise<never>((_, rej) => { timer = setTimeout(() => rej(new Error('timeout')), timeoutMs); }),
    ]);
    return { data, asOf: now(), stale: false, outcome: 'fresh' };
  } catch (e) {
    const error = e instanceof Error ? e.message : String(e);
    if (lastKnown) return { data: lastKnown.data, asOf: lastKnown.asOf, stale: true, outcome: 'cache', error };
    return { data: null, asOf: null, stale: true, outcome: 'failed', error };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
