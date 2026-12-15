import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { NOTICE_SOURCES, mergeNotices, parseDrupalTable, parseRss, parseWp, wpRequestUrl, type Notice, type NoticeSource } from '@sokrat/connectors';
import { shouldFetch } from '@sokrat/core';

import { cacheGet, cachePut } from './app-db';
import { fetchText } from './http';
import { usePref } from './prefs';

/** Group uniri, srce and student always, plus the faculty source matching the chosen faculty code. */
export function sourcesFor(faculty: string): NoticeSource[] {
  return NOTICE_SOURCES.filter((s) => s.group !== 'faculty' || (faculty !== '' && s.faculty === faculty));
}

const cacheKey = (id: string) => `notices:${id}`;
/** Sources whose last fetch failed; survives re-renders and screen changes within a launch. */
const failedIds = new Set<string>();

async function fetchSource(s: NoticeSource): Promise<Notice[]> {
  if (s.kind === 'wp') return parseWp(await fetchText(wpRequestUrl(s)), s.id);
  if (s.kind === 'drupal') return parseDrupalTable(await fetchText(s.url), s.id, s.url);
  return parseRss(await fetchText(s.url), s.id);
}

/** One in-flight fetch per source, shared by every mounted screen, so a source is never fetched twice at once. */
const inflight = new Map<string, Promise<void>>();

function load(s: NoticeSource, force: boolean, now: Date): Promise<void> {
  const running = inflight.get(s.id);
  if (running) return running;
  if (!shouldFetch(cacheGet(cacheKey(s.id))?.asOf ?? null, now, force)) return Promise.resolve();
  const p = (async () => {
    try {
      cachePut(cacheKey(s.id), await fetchSource(s), new Date());
      failedIds.delete(s.id);
    } catch {
      failedIds.add(s.id);
    }
  })().finally(() => inflight.delete(s.id));
  inflight.set(s.id, p);
  return p;
}

interface Snapshot { items: Notice[] | null; failed: string[]; asOf: Date | null }

function snapshot(sources: NoticeSource[]): Snapshot {
  const lists: Notice[][] = [];
  let asOf: Date | null = null;
  for (const s of sources) {
    const c = cacheGet<Notice[]>(cacheKey(s.id));
    if (!c) continue;
    lists.push(c.data);
    if (!asOf || c.asOf < asOf) asOf = c.asOf; // the oldest copy sets the age we show
  }
  const failed = sources.filter((s) => failedIds.has(s.id)).map((s) => s.name);
  return { items: lists.length ? mergeNotices(lists) : null, failed, asOf };
}

/** Official notices from the cache first, then fetched per source (30-minute rule, 15 s timeout, never a loop). */
export function useNotices() {
  const faculty = usePref('faculty');
  const [state, setState] = useState<Snapshot>(() => snapshot(sourcesFor(faculty)));
  const [loading, setLoading] = useState(false);
  const busy = useRef(false);

  const refresh = useCallback(
    async (force = false) => {
      if (busy.current) return;
      busy.current = true;
      setLoading(true);
      try {
        const sources = sourcesFor(faculty);
        const now = new Date();
        await Promise.all(sources.map((s) => load(s, force, now)));
        setState(snapshot(sources));
      } finally {
        setLoading(false);
        busy.current = false;
      }
    },
    [faculty],
  );

  useEffect(() => {
    void refresh();
    const sub = AppState.addEventListener('change', (st) => st === 'active' && void refresh());
    return () => sub.remove();
  }, [faculty, refresh]);

  return { ...state, loading, refresh };
}
