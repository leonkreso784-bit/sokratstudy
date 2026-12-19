import { useSyncExternalStore } from 'react';

import { prefGetRaw, prefPutRaw } from './app-db';

/** Known keys and defaults. Values are strings; `notices.seenAt` holds epoch ms. */
export const PREF_DEFAULTS = {
  faculty: '',
  /** '1' once the Danas nudge to pick a faculty was dismissed, or "Ništa od navedenog" was chosen. */
  'faculty.dismissed': '0',
  'reminders.study': '1',
  'reminders.studyTime': '19:00',
  'reminders.exam': '1',
  'reminders.subsidy': '0',
  'reminders.deadline': '1',
  /** '1' once the first exam date has asked for notification permission; later saves never prompt. */
  'reminders.asked': '0',
  /** '1' once a beta tester accepted the Merlin notice (Merlin screen); real Merlin data needs this and the beta. */
  'merlin.enabled': '0',
  /** The checked invite code (normalized), sent when the Sokrat account is created. Not a secret on its own: one use per code. */
  'beta.invite': '',
  /** '1' once an invite code was accepted on this phone; '0' again if the server revoked it. */
  'beta.ok': '0',
  /** '1' adds the catalogue sets that match the student's Merlin courses to Uči (Moj studij). On by default. */
  'studies.autoAdd': '1',
  /** '1' once the X-ica notice before the first AAI login was accepted. */
  'xica.consent': '0',
  /** '1' shows labelled sample X-ica and Merlin data in memory (App Review, store screenshots); real data is untouched. */
  demo: '0',
  'notices.seenAt': '0',
  /** '1' saves study progress of public courses to the Sokrat server (Sokrat račun). Off until the user turns it on. */
  'sync.enabled': '0',
  /** '1' once a recovery key was made for this account (the key itself is never stored). */
  'sync.hasKey': '0',
  /** '1' once the Uči card offering to save progress was answered. */
  'sync.asked': '0',
  /** '1' after a restore until every course with restored progress is downloaded from the catalogue. */
  'sync.installWaiting': '0',
  /** '1' once this database has started; a fresh database means a new install (see lib/account). */
  'install.seen': '0',
  /** '1' once "Zanima me" was sent from the Sokrat Pro page. */
  'pro.interest': '0',
  /** The look: 'sustav' (follows the phone), 'svjetlo', 'tamno' or 'noc'. See theme/scheme. */
  theme: 'sustav',
} as const;
export type PrefKey = keyof typeof PREF_DEFAULTS;

const mem = new Map<string, string>();
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

export function getPref(key: PrefKey, fallback: string = PREF_DEFAULTS[key]): string {
  let v = mem.get(key);
  if (v === undefined) {
    v = prefGetRaw(key) ?? fallback;
    mem.set(key, v);
  }
  return v;
}

export function setPref(key: PrefKey, value: string): void {
  prefPutRaw(key, value);
  mem.set(key, value);
  listeners.forEach((l) => l());
}

/** For stores outside React that derive state from prefs (lib/account). */
export const onPrefChange = (l: () => void): (() => void) => subscribe(l);

export function usePref(key: PrefKey, fallback: string = PREF_DEFAULTS[key]): string {
  return useSyncExternalStore(subscribe, () => getPref(key, fallback), () => fallback);
}
