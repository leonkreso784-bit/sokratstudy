import type { Deadline } from '@sokrat/connectors';

import { cacheGet } from './app-db';
import { betaOn } from './beta';
import { getPref, usePref } from './prefs';

/** Cache key of the deadline list in `app_cache`. Kept apart from lib/merlin.ts so reminders can read it without a cycle. */
export const MERLIN_CACHE_KEY = 'merlin:deadlines';

/** Real Merlin data: dev builds, or a beta tester who accepted the Merlin notice (DECISIONS.md D7, D-beta). Reminders use only this. */
export const merlinRealShown = (): boolean => __DEV__ || (betaOn() && getPref('merlin.enabled') === '1');

/** Demo mode (pref `demo`) swaps sample data into the screens; it never feeds reminders or the cache. */
export const demoOn = (): boolean => getPref('demo') === '1';

/** Merlin sample data (demo mode) shows only where the Merlin UI is shown for real: in release demo covers X-ica only. */
export const merlinDemoOn = (): boolean => demoOn() && merlinRealShown();

/** The Merlin screen: dev builds and beta testers (who still accept the notice there first); demo mode never adds it. */
export const merlinUiShown = (): boolean => __DEV__ || betaOn();

/**
 * The same two flags as hook values. Screens use this, not the plain functions: `beta.ok` and `merlin.enabled` change
 * while the app runs, and the React Compiler would otherwise keep the first answer.
 */
export function useMerlinFlags(): { ui: boolean; real: boolean } {
  const invited = usePref('beta.ok') === '1';
  const enabled = usePref('merlin.enabled') === '1';
  return { ui: __DEV__ || invited, real: __DEV__ || (invited && enabled) };
}

export const cachedDeadlines = (): Deadline[] | null => cacheGet<Deadline[]>(MERLIN_CACHE_KEY)?.data ?? null;
