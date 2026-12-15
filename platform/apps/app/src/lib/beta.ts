import { api, ApiError } from './api';
import { getPref, setPref } from './prefs';

/**
 * Closed beta (ROADMAP.md, beta rules). A tester types or opens an invite code; the server checks it without using it up.
 * Beta unlocks Merlin and testing features; the Sokrat account is Sokrat Study and needs no invite. Dev builds always have beta.
 */

/** Upper case, no spaces or dashes, the unambiguous alphabet only (no 0/O/1/I/L); shown as XXXX-XXXX. */
export const normalizeInvite = (s: string): string => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
export const formatInvite = (s: string): string => (s.length === 8 ? `${s.slice(0, 4)}-${s.slice(4)}` : s);

export const betaOn = (): boolean => __DEV__ || getPref('beta.ok') === '1';
export const inviteCode = (): string | null => {
  const c = getPref('beta.invite');
  return c ? c : null;
};

export type InviteResult = 'ok' | 'invalid' | 'offline';

/** Checks a code with the server and, if valid, unlocks the beta on this phone. */
export async function redeemInvite(input: string): Promise<InviteResult> {
  const code = normalizeInvite(input);
  if (code.length !== 8) return 'invalid';
  try {
    await api('POST', '/v1/invite/check', { body: { code } });
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 400)) return 'invalid';
    return 'offline';
  }
  setPref('beta.invite', code);
  setPref('beta.ok', '1');
  return 'ok';
}

/** The server revoked this tester's invite: lock the beta again. Local data stays. */
export function lockBeta(): void {
  setPref('beta.ok', '0');
}
