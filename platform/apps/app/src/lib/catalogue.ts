import { useCallback, useEffect, useState } from 'react';

import { importDeck, listCourses } from '@sokrat/study';

import { api, apiUrl } from './api';
import { cacheGet, cachePut } from './app-db';
import { db } from './db';
import { upsertDeck } from './study';

/** Public catalogue served by the Sokrat Worker (built from the Sokrat Study subjects). Shape: services/api/scripts/build-catalogue.ts. */
export type CatalogueCourse = { id: string; name: string; subject: string; lesson: string; year: number; semester: number | null; cards: number; version: string; lang: string; /** ISVU codes of the Merlin course this set belongs to. Older catalogues leave it out. */ isvu?: string[] };
export type Programme = { id: string; name: string; courses: CatalogueCourse[] };
export type Institution = { id: string; name: string; shortName: string; /** Merlin category ids of the faculty (path level 2). Older catalogues leave it out. */ merlinCategoryIds?: number[]; programmes: Programme[] };
export type Catalogue = { version: string; institutions: Institution[] };

const KEY = 'catalogue';

export const catalogueAvailable = (): boolean => apiUrl() !== '';

export async function fetchCatalogue(): Promise<Catalogue> {
  const c = await api<Catalogue>('GET', '/v1/catalogue.json');
  cachePut(KEY, c, new Date());
  return c;
}

const findCourse = (cat: Catalogue | null | undefined, id: string) => {
  for (const i of cat?.institutions ?? []) {
    for (const p of i.programmes) {
      const c = p.courses.find((x) => x.id === id);
      if (c) return { inst: i, course: c };
    }
  }
  return null;
};

/** Downloads one course file and imports it (progress is kept by card id). Throws on network or validation failure. */
export async function installCourse(id: string, cat?: Catalogue): Promise<void> {
  const catalogue = cat ?? cacheGet<Catalogue>(KEY)?.data ?? (await fetchCatalogue());
  const hit = findCourse(catalogue, id);
  if (!hit) throw new Error('not_in_catalogue');
  const base = apiUrl();
  const res = await fetch(`${base}/v1/courses/${encodeURIComponent(id)}.json`);
  if (!res.ok) throw new Error(`http_${res.status}`);
  const text = await res.text();
  const r = importDeck(text, { courseId: id, format: 'json' });
  if (!r.ok || !r.deck) throw new Error('invalid');
  upsertDeck(r.deck, {
    id,
    name: hit.course.name,
    institution: hit.inst.shortName,
    source: 'server',
    visibility: 'public',
    version: hit.course.version,
  });
}

/** Re-downloads installed server courses whose catalogue version changed. Quiet; failures wait for the next open. */
export async function updateInstalledCourses(): Promise<void> {
  if (!catalogueAvailable()) return;
  const mine = listCourses(db()).filter((c) => c.source === 'server');
  if (!mine.length) return;
  let cat: Catalogue;
  try { cat = await fetchCatalogue(); } catch { return; }
  for (const c of mine) {
    const hit = findCourse(cat, c.id);
    if (hit && hit.course.version !== c.version) {
      try { await installCourse(c.id, cat); } catch { /* next time */ }
    }
  }
}

/** Catalogue for the screen: the cached copy at once, then a fresh one. */
export function useCatalogue(): { data: Catalogue | null; asOf: Date | null; error: boolean; loading: boolean; reload: () => void } {
  const cached = cacheGet<Catalogue>(KEY);
  const [state, setState] = useState({ data: cached?.data ?? null, asOf: cached?.asOf ?? null, error: false, loading: true });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    fetchCatalogue()
      .then((data) => live && setState({ data, asOf: new Date(), error: false, loading: false }))
      .catch(() => live && setState((s) => ({ ...s, error: true, loading: false })));
    return () => { live = false; };
  }, [attempt]);
  const reload = useCallback(() => {
    setState((s) => ({ ...s, loading: true, error: false }));
    setAttempt((n) => n + 1);
  }, []);
  return { ...state, reload };
}
