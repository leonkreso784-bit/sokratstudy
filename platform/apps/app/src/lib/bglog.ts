import * as BackgroundTask from 'expo-background-task';
import * as SQLite from 'expo-sqlite';
import * as TaskManager from 'expo-task-manager';
import { Platform } from 'react-native';

import { MENU_LOCATIONS, menuUrl, parseMenuPage } from '@sokrat/connectors';

/**
 * M0 spike 3: how often does the OS really wake us, and do the fetches work then?
 * Each run (background wake or foreground open) writes one row per source.
 * Public menus only; ISSP is logged as "skipped" until a session exists (task 5).
 */
export const BG_TASK = 'student-m0-bglog';
const UA = 'Sokrat/0.1 (UNIRI student app prototype, read-only)';

export type RunKind = 'bg' | 'fg';
export interface LogRow { run_id: string; at: string; kind: RunKind; source: string; outcome: 'ok' | 'fail' | 'skipped'; ms: number; detail: string | null }

let dbp: Promise<SQLite.SQLiteDatabase> | null = null;
function db() {
  dbp ??= SQLite.openDatabaseAsync('m0-bglog.db').then(async (d) => {
    await d.execAsync(`CREATE TABLE IF NOT EXISTS runs (
      run_id TEXT NOT NULL, at TEXT NOT NULL, kind TEXT NOT NULL, source TEXT NOT NULL,
      outcome TEXT NOT NULL, ms INTEGER NOT NULL, detail TEXT);
      CREATE INDEX IF NOT EXISTS runs_at ON runs(at);`);
    return d;
  });
  return dbp;
}

async function timed(source: string, fn: () => Promise<string | null>) {
  const t0 = Date.now();
  try {
    const detail = await fn();
    return { source, outcome: 'ok' as const, ms: Date.now() - t0, detail };
  } catch (e) {
    return { source, outcome: 'fail' as const, ms: Date.now() - t0, detail: String((e as Error)?.message ?? e).slice(0, 120) };
  }
}

async function fetchMenu(id: number) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 15_000);
  try {
    const r = await fetch(menuUrl(id), { headers: { 'User-Agent': UA }, signal: ctl.signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const page = parseMenuPage(await r.text());
    return page.blocks[0]?.date ?? 'bez datuma';
  } finally {
    clearTimeout(timer);
  }
}

let inFlight: Promise<unknown> | null = null;
let lastFg = 0;

/** One run at a time; foreground runs at most every 2 min (dev double effects, quick app switches). */
export async function logRun(kind: RunKind) {
  if (inFlight) return inFlight;
  if (kind === 'fg' && Date.now() - lastFg < 120_000) return null;
  if (kind === 'fg') lastFg = Date.now();
  inFlight = doRun(kind).finally(() => { inFlight = null; });
  return inFlight;
}

async function doRun(kind: RunKind) {
  const at = new Date().toISOString();
  const run_id = `${at}-${kind}`;
  // Sequential on purpose: Android allows 5 connections per host, and SC Rijeka's server answers slowly (~2 s a page).
  const results: Pick<LogRow, 'source' | 'outcome' | 'ms' | 'detail'>[] = [];
  for (const l of MENU_LOCATIONS) results.push(await timed(`menza-${l.id}`, () => fetchMenu(l.id)));
  results.push({ source: 'issp', outcome: 'skipped', ms: 0, detail: 'nema sesije (M0 task 5)' });
  const d = await db();
  for (const r of results) {
    await d.runAsync('INSERT INTO runs VALUES (?,?,?,?,?,?,?)', run_id, at, kind, r.source, r.outcome, r.ms, r.detail);
  }
  return results;
}

export async function recentRuns(limit = 40) {
  const d = await db();
  return d.getAllAsync<{ run_id: string; at: string; kind: RunKind; ok: number; fail: number; ms: number }>(
    `SELECT run_id, at, kind, SUM(outcome='ok') ok, SUM(outcome='fail') fail, MAX(ms) ms
     FROM runs GROUP BY run_id ORDER BY at DESC LIMIT ?`, limit);
}

export async function wakeStats() {
  const d = await db();
  return d.getFirstAsync<{ bg: number; fg: number; first: string | null; lastBg: string | null }>(
    `SELECT COUNT(DISTINCT CASE WHEN kind='bg' THEN run_id END) bg,
            COUNT(DISTINCT CASE WHEN kind='fg' THEN run_id END) fg,
            MIN(at) first, MAX(CASE WHEN kind='bg' THEN at END) lastBg FROM runs`);
}

export async function exportRows() {
  const d = await db();
  return d.getAllAsync<LogRow>('SELECT * FROM runs ORDER BY at');
}

// Must run at module load (imported from the root layout) so the OS can find the task on a cold background start.
TaskManager.defineTask(BG_TASK, async () => {
  try {
    await logRun('bg');
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch {
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export async function ensureRegistered() {
  if (Platform.OS === 'web') return 'web';
  const status = await BackgroundTask.getStatusAsync();
  if (status !== BackgroundTask.BackgroundTaskStatus.Available) return 'nedostupno';
  if (!(await TaskManager.isTaskRegisteredAsync(BG_TASK))) {
    // 15 min is the floor on both OSes; the real rate is what this spike measures.
    await BackgroundTask.registerTaskAsync(BG_TASK, { minimumInterval: 15 });
  }
  return 'registriran';
}
