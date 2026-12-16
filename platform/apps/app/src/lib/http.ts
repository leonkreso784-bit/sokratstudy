import { USER_AGENT } from '@sokrat/core';

export { USER_AGENT };
export const FETCH_TIMEOUT_MS = 15_000;

/** GET as text with the Sokrat User-Agent; aborts after 15 s. Throws a short English message on failure. */
export async function fetchText(url: string): Promise<string> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), FETCH_TIMEOUT_MS);
  try {
    const r = await fetch(url, { headers: { 'User-Agent': USER_AGENT }, signal: ctl.signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.text();
  } catch (e) {
    if (ctl.signal.aborted) throw new Error('timeout');
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
