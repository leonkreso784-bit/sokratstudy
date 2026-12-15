import * as SecureStore from 'expo-secure-store';
import { useSyncExternalStore } from 'react';

import { applyRemote, isSyncableCard, markSynced, pendingChanges, waitingCourseIds, type SyncRequest, type SyncResponse } from '@sokrat/study';

import { api, apiAuthed, ApiError, apiUrl } from './api';
import { cacheGet, cachePut } from './app-db';
import { installCourse } from './catalogue';
import { db } from './db';
import { getPref, onPrefChange, setPref } from './prefs';
import { bumpStudy } from './study';
import { clearStudyTokens, forgetStudyTokens, isStudyLoggedIn, loginWithStudy, onStudyChange, setStudyTokens, studyAccessToken, studyEmail } from './study-login';

/**
 * Sokrat račun: the Sokrat Study account (sokratstudy.com) signs in through OAuth (lib/study-login) and the server
 * keeps study progress of public courses under it. Requests carry the Study access token. A phone that still has an
 * old anonymous session token (a tester account from before) keeps using it until the tester links it to Study.
 * No new anonymous accounts are made. Tokens live only in expo-secure-store. Sync never throws to the caller and never
 * blocks studying; the last outcome is in the `sync:status` cache for the screen.
 */

const TOKEN_KEY = 'sokrat.session';
const CURSOR = 'sync:cursor';
const STATUS = 'sync:status';
const MIN_GAP_MS = 10 * 60_000;
const BATCH = 500;

export type SyncStatus = { ok: boolean; at: string; error?: string };

let token: string | null | undefined;
const readToken = (): string | null => {
  if (token === undefined) {
    try { token = SecureStore.getItem(TOKEN_KEY); } catch { token = null; }
  }
  return token ?? null;
};
async function writeToken(t: string | null) {
  token = t;
  if (t) await SecureStore.setItemAsync(TOKEN_KEY, t);
  else await SecureStore.deleteItemAsync(TOKEN_KEY).catch(() => undefined);
  emit();
}

/**
 * The iOS Keychain can outlive an uninstall while the database does not. A fresh database (no `install.seen` pref)
 * therefore drops any old token, so a reinstall never silently reconnects to an account. Call once at start.
 */
export function forgetStaleTokenOnFreshInstall(): void {
  if (getPref('install.seen') === '1') return;
  setPref('install.seen', '1');
  token = null;
  try { void SecureStore.deleteItemAsync(TOKEN_KEY).catch(() => undefined); } catch { /* nothing stored */ }
  forgetStudyTokens();
}

/** Everything on this phone counts as not yet uploaded, and the next pull starts from the beginning. */
function resetSyncState(): void {
  cachePut(CURSOR, 0, new Date());
  db().run('UPDATE card_state SET synced = 0');
  db().run('UPDATE review_log SET synced = 0');
  db().run('UPDATE exam_sync SET synced = 0');
}

// --- tiny store for the screen ---------------------------------------------------------------------------------
let ver = 0;
const listeners = new Set<() => void>();
const emit = () => {
  ver++;
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
// `enabled` depends on a pref, so a pref change rebuilds the snapshot (prefs change rarely; this is cheap).
onPrefChange(emit);
onStudyChange(emit);

/** The Sokrat account needs only a server; invites gate Merlin and beta features, not the account. */
export const syncAvailable = (): boolean => apiUrl() !== '';
/** Signed in through Sokrat Study, or still holding an old session token. */
export const hasAccount = (): boolean => isStudyLoggedIn() || readToken() !== null;
export const syncEnabled = (): boolean => syncAvailable() && hasAccount() && getPref('sync.enabled') === '1';

export type AccountState = {
  available: boolean;
  enabled: boolean;
  hasAccount: boolean;
  /** Signed in with Sokrat Study. */
  studyLoggedIn: boolean;
  email: string | null;
  /** An old session token is on this phone. */
  legacy: boolean;
  /** Whether the old account is already linked to a Study account; null until the server was asked. */
  legacyLinked: boolean | null;
  status: SyncStatus | null;
  busy: boolean;
};

let legacyLinked: boolean | null = null;

// The snapshot object itself is the hook's value, rebuilt only when `ver` changes. Computing it in the hook body from
// plain function calls would let the React Compiler memoize it forever (no reactive inputs).
let snap: { v: number; s: AccountState } | null = null;
function accountSnapshot(): AccountState {
  if (!snap || snap.v !== ver) {
    snap = {
      v: ver,
      s: {
        available: syncAvailable(),
        enabled: syncEnabled(),
        hasAccount: hasAccount(),
        studyLoggedIn: isStudyLoggedIn(),
        email: studyEmail(),
        legacy: readToken() !== null,
        legacyLinked,
        status: cacheGet<SyncStatus>(STATUS)?.data ?? null,
        busy: running !== null,
      },
    };
  }
  return snap.s;
}

export function useAccount(): AccountState {
  return useSyncExternalStore(subscribe, accountSnapshot, accountSnapshot);
}

function record(s: SyncStatus) {
  cachePut(STATUS, s, new Date(s.at));
  emit();
}

const errorText = (e: unknown): string => {
  if (e instanceof ApiError) {
    return e.status === 401 ? 'unauthorized' : e.code;
  }
  return e instanceof Error ? e.message : 'error';
};

/** The bearer for the server: the Study access token (renewed when needed), else the old session token. */
async function bearer(renew: boolean): Promise<string | null> {
  const study = await studyAccessToken(renew);
  return study ?? readToken();
}
const authed = <T,>(method: string, path: string, body?: unknown): Promise<T> => apiAuthed<T>(method, path, bearer, body);

let running: Promise<boolean> | null = null;
let lastRunAt = 0;
/** Bumped by restore and delete; a sync run started under an older generation stops writing as soon as it notices. */
let generation = 0;

class Superseded extends Error {}

/**
 * Push local changes and pull remote ones until the server has no more. `force` skips the 10 minute gap.
 * Returns true on success. Safe to call from anywhere; concurrent calls share one run.
 */
export function syncNow(force = false): Promise<boolean> {
  if (!syncEnabled()) return Promise.resolve(false);
  if (running) return running;
  if (!force && Date.now() - lastRunAt < MIN_GAP_MS) return Promise.resolve(true);
  lastRunAt = Date.now();
  const gen = generation;
  const check = () => {
    if (gen !== generation) throw new Superseded();
  };
  running = (async () => {
    emit();
    try {
      if (!hasAccount()) throw new ApiError(401, 'unauthorized');
      let done = false;
      for (let round = 0; round < 50 && !done; round++) {
        const changes = pendingChanges(db(), BATCH);
        const cursor = Number(cacheGet<number>(CURSOR)?.data ?? 0);
        const req: SyncRequest = { cursor, ...changes };
        let res: SyncResponse;
        try {
          res = await authed<SyncResponse>('POST', '/v1/sync', req);
        } catch (e) {
          check();
          // An old session token the server no longer knows (a new recovery key was made on another phone, or the account
          // was erased there). Sync switches off; the screen offers Study sign-in. A rejected Study sign-in was already
          // cleared by studyAccessToken, so the user signs in again.
          if (e instanceof ApiError && e.status === 401 && !isStudyLoggedIn() && readToken() !== null) {
            await writeToken(null);
            setPref('sync.enabled', '0');
            resetSyncState();
          }
          throw e;
        }
        check();
        markSynced(db(), changes);
        if (res.states.length || res.logs.length || res.exams.length) {
          applyRemote(db(), res);
          bumpStudy();
        }
        cachePut(CURSOR, res.cursor, new Date());
        done = !res.more && changes.states.length < BATCH && changes.logs.length < BATCH;
      }
      if (!done) throw new Error('more');
      if (getPref('sync.installWaiting') === '1') await installWaitingCourses();
      record({ ok: true, at: new Date().toISOString() });
      return true;
    } catch (e) {
      if (e instanceof Superseded) return false;
      record({ ok: false, at: new Date().toISOString(), error: errorText(e) });
      return false;
    } finally {
      running = null;
      emit();
    }
  })();
  return running;
}

/**
 * After a restore, courses with saved progress that are not on this phone are downloaded from the catalogue. Only
 * then: a course deleted on purpose later must not come back with the next sync.
 */
async function installWaitingCourses(): Promise<void> {
  const ids = waitingCourseIds(db());
  for (const id of ids) {
    try { await installCourse(id); } catch { /* not in the catalogue any more, or offline: try next sync */ }
  }
  if (waitingCourseIds(db()).length === 0) setPref('sync.installWaiting', '0');
}

/** Waits for a running sync and makes it drop anything it was about to write. */
async function takeOver(): Promise<void> {
  generation++;
  if (running) await running.catch(() => false);
}

export function setSyncEnabled(on: boolean): void {
  setPref('sync.enabled', on ? '1' : '0');
  emit();
  if (on) void syncNow(true);
}

export type RestoreResult = 'ok' | 'pending' | 'bad_key' | 'unknown_key' | 'offline' | 'error';

export type LoginOutcome = 'ok' | 'cancelled' | 'denied' | 'offline' | 'error';
const outcomeOf = (r: Awaited<ReturnType<typeof loginWithStudy>>): LoginOutcome =>
  r.status === 'cancelled' ? 'cancelled' : r.status === 'failed' ? (r.reason === 'denied' ? 'denied' : r.reason === 'offline' ? 'offline' : 'error') : 'ok';

/** "Prijava sa Sokrat Study računom". Everything on the phone counts as not yet uploaded to the Study account. */
export async function signInWithStudy(): Promise<LoginOutcome> {
  const r = await loginWithStudy();
  if (r.status !== 'ok') return outcomeOf(r);
  await takeOver();
  await setStudyTokens(r.tokens);
  resetSyncState();
  setPref('sync.enabled', '1');
  setPref('sync.installWaiting', '1');
  void syncNow(true);
  return 'ok';
}

/** Asks the server whether the old account on this phone is already linked to Study (for the screen). */
export async function checkLegacyLinked(): Promise<void> {
  const old = readToken();
  if (!old) return;
  try {
    const r = await api<{ studyLinked?: boolean }>('GET', '/v1/account', { token: old });
    legacyLinked = r.studyLinked === true;
    emit();
  } catch { /* unknown stays unknown */ }
}

export type LinkResult = 'ok' | 'cancelled' | 'denied' | 'already_linked' | 'offline' | 'error';

/**
 * Moves the old account on this phone to the Study identity: sign in (or reuse the sign-in), then the server links
 * the account the old session token belongs to. On success the old token is dropped; the Study sign-in is the account.
 */
export async function linkWithStudy(): Promise<LinkResult> {
  const old = readToken();
  if (!old) return 'error';
  let fresh: Awaited<ReturnType<typeof loginWithStudy>> | null = null;
  let studyToken = await studyAccessToken();
  if (!studyToken) {
    fresh = await loginWithStudy();
    if (fresh.status !== 'ok') return outcomeOf(fresh) as LinkResult;
    studyToken = fresh.tokens.access;
  }
  await takeOver();
  try {
    await api('POST', '/v1/account/link', { token: old, body: { studyToken } });
  } catch (e) {
    if (e instanceof ApiError) return e.code === 'already_linked' ? 'already_linked' : 'error';
    return e instanceof Error && (e.message === 'offline' || e.message === 'timeout') ? 'offline' : 'error';
  }
  if (fresh?.status === 'ok') await setStudyTokens(fresh.tokens);
  await writeToken(null);
  legacyLinked = null;
  setPref('sync.enabled', '1');
  void syncNow(true);
  return 'ok';
}

/** Signs out of Study on this phone. Study progress stays on the phone and on the server. */
export async function signOutStudy(): Promise<void> {
  await takeOver();
  await clearStudyTokens();
  record({ ok: true, at: new Date().toISOString() });
}

/**
 * Switches this phone to the account of the key and pulls everything. Local progress of this phone is pushed to the
 * restored account (newer reviews win), so nothing studied here is lost. The phone's previous keyless account is
 * erased on the server (it sends its old token along). 'pending': connected, but the first sync has not finished.
 */
export async function restoreWithKey(key: string): Promise<RestoreResult> {
  if (isStudyLoggedIn()) return 'error';
  await takeOver();
  try {
    const old = readToken();
    const r = await api<{ token: string }>('POST', '/v1/account/restore', { token: old, body: { key } });
    resetSyncState();
    await writeToken(r.token);
    setPref('sync.enabled', '1');
    setPref('sync.hasKey', '1');
    setPref('sync.installWaiting', '1');
    return (await syncNow(true)) ? 'ok' : 'pending';
  } catch (e) {
    if (e instanceof ApiError) return e.code === 'bad_key' ? 'bad_key' : e.code === 'unknown_key' ? 'unknown_key' : 'error';
    return e instanceof Error && (e.message === 'offline' || e.message === 'timeout') ? 'offline' : 'error';
  }
}

/** Erases the account and everything on the server. Local study data stays on the phone; sync switches off. */
export async function deleteAccount(): Promise<boolean> {
  await takeOver();
  // Both identities a phone can hold are erased: the Study sign-in's account, and an unlinked old account whose
  // session token is still here. Success only when the server confirmed each one. A 401 on the Study bearer is NOT
  // success (the token expired, the student signs in again); a 401 on the old token means it is already gone.
  try {
    if (isStudyLoggedIn()) {
      const token = await studyAccessToken(true);
      if (!token) return false;
      await api('DELETE', '/v1/account', { token });
    }
  } catch {
    return false;
  }
  const old = readToken();
  if (old) {
    try {
      await api('DELETE', '/v1/account', { token: old });
    } catch (e) {
      if (!(e instanceof ApiError && e.status === 401)) return false;
    }
  }
  await writeToken(null);
  setPref('sync.enabled', '0');
  setPref('sync.hasKey', '0');
  setPref('pro.interest', '0');
  resetSyncState();
  record({ ok: true, at: new Date().toISOString() });
  return true;
}

/** Wrong-card report: sent only for public catalogue cards and only while saving is on; otherwise it stays local. */
export async function sendReport(cardId: string, note: string): Promise<void> {
  if (!syncEnabled() || !isSyncableCard(db(), cardId)) return;
  try {
    await authed('POST', '/v1/reports', { cardId, note });
  } catch { /* the report stays in the local card_report table */ }
}

/** Pro interest needs saving on (the data is sent only then, as the privacy policy says). */
export async function sendProInterest(): Promise<boolean> {
  if (!syncEnabled()) return false;
  try {
    await authed('POST', '/v1/pro-interest');
    setPref('pro.interest', '1');
    return true;
  } catch {
    return false;
  }
}
