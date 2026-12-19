import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import * as WebBrowser from 'expo-web-browser';

import {
  AUTHORIZE_URL, STUDY_CLIENT_ID, STUDY_REDIRECT, STUDY_SCOPE, TOKEN_URL,
  challengeFromDigest, checkCallback, emailFromAccessToken, isExpiring, stateFrom, tokensFromResponse, verifierFrom,
  type StudyTokens,
} from './study-pure';

/**
 * "Prijava sa Sokrat Study računom": OAuth 2.1 authorization code with PKCE (S256) against the Sokrat Study Supabase
 * Auth. Public client, no secret. Tokens live only in expo-secure-store and are never logged or put in a URL.
 */

const KEY = 'sokrat.study';

// ---- storage and a tiny change feed (lib/account re-emits it to the screens) ----

let tokens: StudyTokens | null | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
export const onStudyChange = (l: () => void): (() => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

function load(): StudyTokens | null {
  if (tokens === undefined) {
    tokens = null;
    try {
      const raw = SecureStore.getItem(KEY);
      const p = raw ? (JSON.parse(raw) as Partial<StudyTokens>) : null;
      if (p && typeof p.access === 'string' && typeof p.refresh === 'string' && typeof p.expiresAt === 'number') {
        tokens = { access: p.access, refresh: p.refresh, expiresAt: p.expiresAt };
      }
    } catch { /* nothing stored or unreadable */ }
  }
  return tokens;
}

export const isStudyLoggedIn = (): boolean => load() !== null;
/** The email in the access token, for display only. */
export const studyEmail = (): string | null => {
  const t = load();
  return t ? emailFromAccessToken(t.access) : null;
};

export async function setStudyTokens(t: StudyTokens): Promise<void> {
  tokens = t;
  try { await SecureStore.setItemAsync(KEY, JSON.stringify(t)); } catch { /* kept in memory for this run */ }
  emit();
}
export async function clearStudyTokens(): Promise<void> {
  tokens = null;
  try { await SecureStore.deleteItemAsync(KEY); } catch { /* nothing stored */ }
  emit();
}
/** Fresh install: the Keychain can outlive an uninstall, so forget any Study sign-in left behind. */
export function forgetStudyTokens(): void {
  tokens = null;
  try { void SecureStore.deleteItemAsync(KEY).catch(() => undefined); } catch { /* nothing stored */ }
}

// ---- token endpoint ----

async function tokenRequest(params: Record<string, string>): Promise<{ status: number; json: unknown } | null> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 30_000);
  try {
    const res = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(params).toString(),
      signal: ctl.signal,
    });
    return { status: res.status, json: await res.json().catch(() => null) };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ---- login ----

export type LoginResult =
  | { status: 'ok'; tokens: StudyTokens }
  | { status: 'cancelled' }
  | { status: 'failed'; reason: 'denied' | 'state' | 'exchange' | 'offline' };

/**
 * Opens the Study sign-in in the system browser and exchanges the code that comes back. Does not store the tokens:
 * the caller decides (a plain sign-in stores them, a link first asks the server to link).
 */
export async function loginWithStudy(): Promise<LoginResult> {
  const verifier = verifierFrom(Crypto.getRandomBytes(64));
  const state = stateFrom(Crypto.getRandomBytes(24));
  const digest = new Uint8Array(await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, new TextEncoder().encode(verifier)));
  const q = new URLSearchParams({
    client_id: STUDY_CLIENT_ID,
    redirect_uri: STUDY_REDIRECT,
    response_type: 'code',
    scope: STUDY_SCOPE,
    state,
    code_challenge: challengeFromDigest(digest),
    code_challenge_method: 'S256',
  });
  let result: WebBrowser.WebBrowserAuthSessionResult;
  try {
    result = await WebBrowser.openAuthSessionAsync(`${AUTHORIZE_URL}?${q.toString()}`, STUDY_REDIRECT);
  } catch {
    return { status: 'failed', reason: 'exchange' };
  }
  if (result.type !== 'success') return { status: 'cancelled' };
  const check = checkCallback(result.url, state);
  if (check.kind === 'error') return { status: 'failed', reason: new URLSearchParams(result.url.split('?')[1] ?? '').has('error') ? 'denied' : 'state' };
  if (check.kind !== 'code') return { status: 'cancelled' };
  const res = await tokenRequest({
    grant_type: 'authorization_code',
    client_id: STUDY_CLIENT_ID,
    code: check.code,
    redirect_uri: STUDY_REDIRECT,
    code_verifier: verifier,
  });
  if (!res) return { status: 'failed', reason: 'offline' };
  const t = res.status === 200 ? tokensFromResponse(res.json, Date.now()) : null;
  return t ? { status: 'ok', tokens: t } : { status: 'failed', reason: 'exchange' };
}

// ---- refresh ----

let refreshing: Promise<'ok' | 'rejected' | 'offline'> | undefined;

/** Swaps the refresh token for new tokens. One refresh at a time. 'rejected' means the sign-in is over. */
function refreshStudyTokens(): Promise<'ok' | 'rejected' | 'offline'> {
  refreshing ??= (async () => {
    const cur = load();
    if (!cur?.refresh) return 'rejected';
    const res = await tokenRequest({ grant_type: 'refresh_token', client_id: STUDY_CLIENT_ID, refresh_token: cur.refresh });
    if (!res) return 'offline';
    const next = res.status === 200 ? tokensFromResponse(res.json, Date.now(), cur.refresh) : null;
    if (next) {
      await setStudyTokens(next);
      return 'ok';
    }
    // A 4xx is a real "no" (token used up or revoked); a 5xx is the server having a bad moment.
    return res.status >= 400 && res.status < 500 ? 'rejected' : 'offline';
  })().finally(() => { refreshing = undefined; });
  return refreshing;
}

/**
 * The Study access token, refreshed first when it is about to expire (or when `force` is set, after a 401).
 * Null when not signed in, or when the sign-in was rejected (then the stored tokens are cleared). When offline the
 * old token is returned, so the request fails as "offline" and not as a sign-out.
 */
export async function studyAccessToken(force = false): Promise<string | null> {
  const cur = load();
  if (!cur) return null;
  if (!force && !isExpiring(cur.expiresAt, Date.now())) return cur.access;
  const r = await refreshStudyTokens();
  if (r === 'rejected') {
    await clearStudyTokens();
    return null;
  }
  return load()?.access ?? null;
}
