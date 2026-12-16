import { useMemo, useSyncExternalStore } from 'react';

import type { IsspSummary, Receipt } from '@sokrat/connectors';

import { cacheDelete, cacheGet, cachePut } from './app-db';
import { buildDemoReceipts, buildDemoXica, DEMO_ON } from './demo';
import { usePref } from './prefs';

/** Last ISSP summary and receipts: in memory, mirrored to the app cache so they survive a restart and show offline. */
export interface XicaState { summary: IsspSummary; at: Date }

const savedX = cacheGet<IsspSummary>('xica');
let state: XicaState | null = savedX ? { summary: savedX.data, at: savedX.asOf } : null;
const subs = new Set<() => void>();

export function setXica(next: XicaState) {
  state = next;
  cachePut('xica', next.summary, next.at);
  subs.forEach((f) => f());
}

export const getXica = (): XicaState | null => state;

/** The last summary, or labelled sample data while demo mode is on. The real state is untouched either way. */
export function useXica(): XicaState | null {
  const real = useSyncExternalStore(
    (f) => { subs.add(f); return () => subs.delete(f); },
    () => state,
  );
  const demo = usePref('demo') === DEMO_ON;
  const sample = useMemo(() => (demo ? buildDemoXica(new Date()) : null), [demo]);
  return demo ? sample : real;
}

export const eur = (n: number) => `${n.toFixed(2).replace('.', ',')} €`;

const savedR = cacheGet<Receipt[]>('receipts');
let receipts: { list: Receipt[]; at: Date } | null = savedR ? { list: savedR.data, at: savedR.asOf } : null;
const rsubs = new Set<() => void>();
export function setReceipts(list: Receipt[], at: Date) {
  receipts = { list, at };
  cachePut('receipts', list, at);
  rsubs.forEach((f) => f());
}
export function useReceipts(): { list: Receipt[]; at: Date } | null {
  const real = useSyncExternalStore(
    (f) => { rsubs.add(f); return () => rsubs.delete(f); },
    () => receipts,
  );
  const demo = usePref('demo') === DEMO_ON;
  const sample = useMemo(() => {
    if (!demo) return null;
    const at = new Date();
    return { list: buildDemoReceipts(at), at };
  }, [demo]);
  return demo ? sample : real;
}

/** Deletes the cached balance and receipts from this phone. The ISSP login runs in an incognito WebView, so no session is kept. */
export function clearXica() {
  state = null;
  receipts = null;
  cacheDelete('xica');
  cacheDelete('receipts');
  subs.forEach((f) => f());
  rsubs.forEach((f) => f());
}
