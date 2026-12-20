import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { MENU_LOCATIONS, menuUrl, parseMenuPage, type MenuPage } from '@sokrat/connectors';
import { shouldFetch, withSource, type Sourced } from '@sokrat/core';

import { cacheGet, cachePut } from './app-db';
import { fetchText, FETCH_TIMEOUT_MS } from './http';

export interface LocationMenu { id: number; name: string; result: Sourced<MenuPage> }

const key = (id: number) => `menu:${id}`;
const lastKnown = (id: number) => cacheGet<MenuPage>(key(id));

async function fetchOne(id: number): Promise<MenuPage> {
  return parseMenuPage(await fetchText(menuUrl(id)));
}

/** What the cache holds now, or null when no menu was ever stored (so Danas has lunch offline). */
function fromCache(): LocationMenu[] | null {
  const rows = MENU_LOCATIONS.map((l) => ({ l, c: lastKnown(l.id) }));
  if (rows.every((r) => !r.c)) return null;
  return rows.map(({ l, c }) => ({
    id: l.id,
    name: l.name,
    result: c
      ? { data: c.data, asOf: c.asOf, stale: true, outcome: 'cache' as const }
      : { data: null, asOf: null, stale: true, outcome: 'failed' as const, error: 'no copy' },
  }));
}

/** One in-flight load per menu, shared by every mounted screen, so a menu is never fetched twice at once. */
const inflight = new Map<number, Promise<LocationMenu>>();

function loadOne(l: { id: number; name: string }, force: boolean, now: Date): Promise<LocationMenu> {
  const running = inflight.get(l.id);
  if (running) return running;
  const last = lastKnown(l.id);
  if (last && !shouldFetch(last.asOf, now, force)) {
    return Promise.resolve({ id: l.id, name: l.name, result: { data: last.data, asOf: last.asOf, stale: false, outcome: 'fresh' as const } });
  }
  const p = (async (): Promise<LocationMenu> => {
    const result = await withSource(() => fetchOne(l.id), last, FETCH_TIMEOUT_MS);
    if (result.outcome === 'fresh') cachePut(key(l.id), result.data, result.asOf);
    return { id: l.id, name: l.name, result };
  })().finally(() => inflight.delete(l.id));
  inflight.set(l.id, p);
  return p;
}

/** Loads all 7 SC Rijeka menus from the cache first; fetches on open, foreground and pull to refresh only (30-minute rule). */
export function useMenus() {
  const [items, setItems] = useState<LocationMenu[] | null>(fromCache);
  const [loading, setLoading] = useState(false);
  const busy = useRef(false);

  const refresh = useCallback(async (force = false) => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    try {
      const now = new Date();
      const results = await Promise.all(MENU_LOCATIONS.map((l) => loadOne(l, force, now)));
      setItems(results);
    } finally {
      setLoading(false);
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    void refresh();
    const sub = AppState.addEventListener('change', (st) => st === 'active' && void refresh());
    return () => sub.remove();
  }, [refresh]);

  return { items, loading, refresh };
}
