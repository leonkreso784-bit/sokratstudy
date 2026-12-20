import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

import {
  createMerlinClient, fetchMerlinCalendar, inQuietHours, merlinYearSite, parseMerlinCalendarUrl, parseTokenRedirect,
  type Deadline, type MerlinFetch, type MyStudies, type MerlinIcsFetch, MerlinError,
} from '@sokrat/connectors';

import { cacheDelete, cacheGet, cachePut } from './app-db';
import { FETCH_TIMEOUT_MS, USER_AGENT } from './http';
import { buildDemoDeadlines } from './demo';
import { demoOn, MERLIN_CACHE_KEY, merlinUiShown, useMerlinFlags } from './merlin-cache';
import { usePref } from './prefs';
import { syncReminders } from './reminders';

export { merlinUiShown };

/**
 * Merlin deadlines come one of two ways: the student's own calendar link from Merlin (no login, the default for the
 * beta), or the full sign-in. The calendar link holds a private token, so it is stored like the sign-in token.
 *
 * Merlin sign-in and deadline cache. The token lives only in expo-secure-store (key `merlin.token.<year>`); it is
 * never put in state, SQLite, logs or error text. Errors surface as fixed Croatian sentences.
 */

const CACHE_KEY = MERLIN_CACHE_KEY;
const REFRESH_GAP_MS = 2 * 3_600_000;
const PULL_GAP_MS = 5 * 60_000;
export const RELOGIN = 'Prijavi se ponovno u Merlin.';

const yearOf = (site: string) => /\/(\d{4})-\d{4}$/.exec(site)?.[1] ?? 'x';
const tokenKey = (site: string) => `merlin.token.${yearOf(site)}`;
const currentSite = () => merlinYearSite(new Date());

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());
let lastError: string | null = null;
let lastAttempt = 0;

function readToken(site: string): string | null {
  try { return SecureStore.getItem(tokenKey(site)); } catch { return null; }
}
export const isSignedIn = (): boolean => readToken(currentSite()) !== null;

const CAL_KEY = 'merlin.calendar';
function readCalendar(): string | null {
  try { return SecureStore.getItem(CAL_KEY); } catch { return null; }
}
export const hasCalendar = (): boolean => readCalendar() !== null;

/** Checks and stores a pasted calendar link. Returns false for anything that is not a Merlin calendar link. */
export async function setCalendarUrl(input: string): Promise<boolean> {
  const parsed = parseMerlinCalendarUrl(input);
  if (!parsed) return false;
  try {
    await SecureStore.setItemAsync(CAL_KEY, parsed.url);
  } catch {
    return false;
  }
  lastError = null;
  lastAttempt = 0;
  notify();
  return true;
}

async function dropToken(site: string): Promise<void> {
  try { await SecureStore.deleteItemAsync(tokenKey(site)); } catch { /* nothing stored */ }
}

export const newPassport = (): string =>
  Array.from(Crypto.getRandomBytes(16), (b) => b.toString(16).padStart(2, '0')).join('');

/** Moodle's redirect carries md5(site + passport). The check is async in expo-crypto, so it is computed up front. */
export async function passportHash(site: string, passport: string): Promise<string> {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.MD5, site.replace(/\/+$/, '') + passport);
}

/** Verifies the redirect and stores the token. Returns only a status, never the token. */
export async function completeLogin(url: string, site: string, passport: string, expectedHash: string): Promise<'ok' | 'mismatch' | 'malformed'> {
  const plain = site.replace(/\/+$/, '') + passport;
  const r = parseTokenRedirect(url, site, passport, (s) => (s === plain ? expectedHash : ''));
  if ('error' in r) return r.error;
  try {
    await SecureStore.setItemAsync(tokenKey(site), r.token);
  } catch {
    return 'malformed';
  }
  lastError = null;
  lastAttempt = 0;
  notify();
  return 'ok';
}

export async function signOut(): Promise<void> {
  await dropToken(currentSite());
  try { await SecureStore.deleteItemAsync(CAL_KEY); } catch { /* nothing stored */ }
  cacheDelete(CACHE_KEY);
  lastError = null;
  notify();
  void syncReminders();
}

/** Dev only (Mjerenje): puts synthetic deadlines into the cache so screens can be checked without a login. */
export function loadSampleDeadlines(list: Deadline[]): void {
  cachePut(CACHE_KEY, list, new Date());
  lastError = null;
  notify();
  void syncReminders();
}

const merlinFetch: MerlinFetch = async (url, init) => {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), FETCH_TIMEOUT_MS);
  try {
    const r = await fetch(url, { method: init.method, headers: { ...init.headers, 'User-Agent': USER_AGENT }, body: init.body, signal: ctl.signal });
    return { ok: r.ok, status: r.status, json: () => r.json() as Promise<unknown> };
  } finally {
    clearTimeout(timer);
  }
};

/** A GET for the calendar link, with the same timeout and User-Agent as every other fetch. */
const calendarFetch: MerlinIcsFetch = async (url, init) => {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), FETCH_TIMEOUT_MS);
  try {
    const r = await fetch(url, { method: init.method, headers: { ...init.headers, 'User-Agent': USER_AGENT }, signal: ctl.signal });
    return { ok: r.ok, status: r.status, text: () => r.text() };
  } finally {
    clearTimeout(timer);
  }
};

/** Academic year of the current Merlin site, e.g. '2026'. Keys per-year caches. */
export const merlinYearKey = (): string => yearOf(currentSite());

/**
 * Reads the signed-in student's university, faculty, programme and courses (read-only). 'nologin' when there is no
 * token, or Merlin refused it (the token is dropped then, like in refresh). Other failures throw a MerlinError.
 */
export async function loadMyStudies(): Promise<MyStudies | 'nologin'> {
  const site = currentSite();
  const token = readToken(site);
  if (!token) return 'nologin';
  try {
    return await createMerlinClient({ site, token, fetch: merlinFetch }).myStudies();
  } catch (e) {
    if (e instanceof MerlinError && e.code === 'invalidtoken') {
      await dropToken(site);
      lastError = RELOGIN;
      notify();
      return 'nologin';
    }
    throw e;
  }
}

type Mode = 'login' | 'calendar' | null;
interface Snap { signedIn: boolean; mode: Mode; deadlines: Deadline[] | null; asOf: Date | null; error: string | null }

function snapshot(): Snap {
  const c = cacheGet<Deadline[]>(CACHE_KEY);
  const mode: Mode = isSignedIn() ? 'login' : hasCalendar() ? 'calendar' : null;
  return { signedIn: mode !== null, mode, deadlines: c?.data ?? null, asOf: c?.asOf ?? null, error: lastError };
}

const NEW_YEAR = 'Počela je nova akademska godina. U Merlinu kopiraj novi link kalendara i zalijepi ga ovdje.';
export const CALENDAR_BROKEN = 'Link kalendara više ne radi. Kopiraj novi link iz Merlina i zalijepi ga ovdje.';

/** Whether a refresh may run now: quiet hours, the 2 h rule, and the 5 min rule for pulls. */
export function mayRefresh(asOf: Date | null, attemptAt: number, now: Date, force: boolean): boolean {
  if (inQuietHours(now)) return false;
  const last = Math.max(asOf?.getTime() ?? 0, attemptAt);
  const age = now.getTime() - last;
  if (age < 0) return true;
  return age >= (force ? PULL_GAP_MS : REFRESH_GAP_MS);
}

export function useMerlin() {
  const [real, setState] = useState<Snap>(snapshot);
  const flags = useMerlinFlags();
  const demo = usePref('demo') === '1' && flags.real;
  const sample = useMemo<Snap | null>(() => (demo ? { signedIn: true, mode: 'login' as const, deadlines: buildDemoDeadlines(new Date()), asOf: new Date(), error: null } : null), [demo]);
  const state = sample ?? real;
  const [loading, setLoading] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    const l = () => setState(snapshot());
    listeners.add(l);
    return () => void listeners.delete(l);
  }, []);

  const refresh = useCallback(async (force = false) => {
    if (busy.current || demoOn()) return;
    const now = new Date();
    const site = merlinYearSite(now);
    const token = readToken(site);
    const calendar = token ? null : readCalendar();
    // The link belongs to one academic year's Merlin site; after the rollover it must be copied again.
    if (calendar && parseMerlinCalendarUrl(calendar)?.year.split('-')[0] !== yearOf(site)) {
      lastError = NEW_YEAR;
      notify();
      return;
    }
    if ((!token && !calendar) || !mayRefresh(cacheGet<Deadline[]>(CACHE_KEY)?.asOf ?? null, lastAttempt, now, force)) return;
    busy.current = true;
    lastAttempt = now.getTime();
    setLoading(true);
    try {
      if (token) {
        const list = await createMerlinClient({ site, token, fetch: merlinFetch }).deadlines(now);
        cachePut(CACHE_KEY, list, new Date());
        lastError = null;
      } else if (calendar) {
        const r = await fetchMerlinCalendar(calendar, calendarFetch);
        if (r.ok) {
          cachePut(CACHE_KEY, r.deadlines, new Date());
          lastError = null;
        } else {
          lastError = r.reason === 'network' || r.reason === 'http' ? 'Merlin se nije učitao. Prikazano je zadnje spremljeno.' : CALENDAR_BROKEN;
        }
      }
      void syncReminders();
    } catch (e) {
      if (e instanceof MerlinError && e.code === 'invalidtoken') {
        await dropToken(site);
        lastError = RELOGIN;
      } else {
        lastError = 'Merlin se nije učitao. Prikazano je zadnje spremljeno.';
      }
    } finally {
      busy.current = false;
      setLoading(false);
      notify();
    }
  }, []);

  useEffect(() => {
    if (!flags.ui) return;
    const t = setTimeout(() => void refresh(), 0);
    const sub = AppState.addEventListener('change', (st) => st === 'active' && void refresh());
    return () => {
      clearTimeout(t);
      sub.remove();
    };
  }, [refresh, flags.ui]);

  return { ...state, year: yearOf(currentSite()), loading, refresh };
}
