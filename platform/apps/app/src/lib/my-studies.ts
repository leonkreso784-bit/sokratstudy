import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { inQuietHours, MerlinError, type MyStudies } from '@sokrat/connectors';
import { listCourses } from '@sokrat/study';

import { cacheGet, cachePut } from './app-db';
import { catalogueAvailable, fetchCatalogue, installCourse, useCatalogue, type Catalogue } from './catalogue';
import { db } from './db';
import { matchCourses, matchedSetIds } from './match-courses';
import { loadMyStudies, merlinYearKey, useMerlin } from './merlin';
import { usePref } from './prefs';
import { useCourses } from './study';

/**
 * Moj studij: what the student studies, read from Merlin, matched to the Sokrat catalogue. The pieces are plain
 * functions (`syncMyStudies`, `installMatched`) so the daily background sync can call them without a screen.
 * The last good result is cached per academic year in `app_cache`. Nothing here stores the Merlin token.
 */

const cacheKey = (year: string) => `merlin:studies:${year}`;
const REFRESH_GAP_MS = 6 * 3_600_000;

export const cachedStudies = (year: string = merlinYearKey()): { data: MyStudies; asOf: Date } | null => cacheGet<MyStudies>(cacheKey(year));

export interface InstallReport { added: string[]; failed: string[] }

/** Installs every matched set that is not in Uči yet. One failure never stops the rest. */
export async function installMatched(studies: MyStudies, catalogue: Catalogue): Promise<InstallReport> {
  const have = new Set(listCourses(db()).map((c) => c.id));
  const report: InstallReport = { added: [], failed: [] };
  for (const id of matchedSetIds(matchCourses(studies, catalogue))) {
    if (have.has(id)) continue;
    try {
      await installCourse(id, catalogue);
      report.added.push(id);
    } catch {
      report.failed.push(id);
    }
  }
  return report;
}

export type SyncStatus = 'ok' | 'nologin' | 'offline';

/**
 * Fetch from Merlin, cache for this year, and (when `autoAdd`) install the matches. `autoAdd` is an argument so a
 * caller that renders passes its hook value; the background sync passes `getPref('studies.autoAdd') === '1'`.
 */
export async function syncMyStudies(opts: { autoAdd: boolean }): Promise<{ status: SyncStatus; studies: MyStudies | null; report: InstallReport | null }> {
  let studies: MyStudies | 'nologin';
  try {
    studies = await loadMyStudies();
  } catch (e) {
    if (e instanceof MerlinError) return { status: 'offline', studies: cachedStudies()?.data ?? null, report: null };
    throw e;
  }
  if (studies === 'nologin') return { status: 'nologin', studies: null, report: null };
  cachePut(cacheKey(merlinYearKey()), studies, new Date());
  let report: InstallReport | null = null;
  if (opts.autoAdd && catalogueAvailable()) {
    try {
      report = await installMatched(studies, await fetchCatalogue());
    } catch {
      report = null;
    }
  }
  return { status: 'ok', studies, report };
}

/** Whether a fetch may run now: not in Merlin's maintenance hours, and not again within a few hours unless forced. */
export function mayLoadStudies(asOf: Date | null, now: Date, force: boolean): boolean {
  if (inQuietHours(now)) return false;
  return force || asOf === null || now.getTime() - asOf.getTime() >= REFRESH_GAP_MS;
}

export function useMyStudies() {
  const year = merlinYearKey();
  const merlin = useMerlin();
  const autoAdd = usePref('studies.autoAdd') === '1';
  const catalogue = useCatalogue();
  const installed = useCourses();
  const cached = useMemo(() => cachedStudies(year), [year]);
  const [studies, setStudies] = useState<MyStudies | null>(cached?.data ?? null);
  const [asOf, setAsOf] = useState<Date | null>(cached?.asOf ?? null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const signedIn = merlin.mode === 'login';

  const refresh = useCallback(async (force = false) => {
    if (busy.current || !signedIn) return;
    const last = cachedStudies(year)?.asOf ?? null;
    if (!mayLoadStudies(last, new Date(), force)) return;
    busy.current = true;
    setLoading(true);
    setFailed(false);
    try {
      const r = await syncMyStudies({ autoAdd });
      if (r.status === 'ok' && r.studies) {
        setStudies(r.studies);
        setAsOf(new Date());
      } else if (r.status === 'offline') {
        setFailed(true);
      }
    } catch {
      // Anything unexpected (a malformed answer, no network before fetch) shows as "not loaded", never a crash.
      setFailed(true);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }, [signedIn, year, autoAdd]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const match = useMemo(() => (studies ? matchCourses(studies, catalogue.data) : { matched: [], unmatched: [] }), [studies, catalogue.data]);
  const installedIds = useMemo(() => new Set(installed.map((c) => c.id)), [installed]);

  /** Adds the matched sets now, for when the student turns the toggle on. */
  const addMatched = useCallback(async () => {
    if (!studies || !catalogue.data) return;
    await installMatched(studies, catalogue.data);
  }, [studies, catalogue.data]);

  return { signedIn, mode: merlin.mode, studies, asOf, loading, failed, autoAdd, catalogue, match, installedIds, refresh, addMatched };
}
