import { db } from './db';

// App-level tables (last good copy of each outside source, preferences). Deliberately not part of the
// @sokrat/study schema: the study migration and its version are untouched.
let ready = false;
function ensure() {
  if (ready) return;
  const d = db();
  d.run('CREATE TABLE IF NOT EXISTS app_cache(key TEXT PRIMARY KEY, json TEXT NOT NULL, as_of INTEGER NOT NULL)');
  d.run('CREATE TABLE IF NOT EXISTS pref(key TEXT PRIMARY KEY, value TEXT NOT NULL)');
  ready = true;
}

/** The last good copy stored under `key`, or null (also for a row that no longer parses). */
export function cacheGet<T>(key: string): { data: T; asOf: Date } | null {
  ensure();
  const row = db().all<{ json: string; as_of: number }>('SELECT json, as_of FROM app_cache WHERE key = ?', [key])[0];
  if (!row) return null;
  try {
    return { data: JSON.parse(row.json) as T, asOf: new Date(row.as_of) };
  } catch {
    return null;
  }
}

export function cachePut(key: string, data: unknown, asOf: Date): void {
  ensure();
  db().run('INSERT OR REPLACE INTO app_cache(key, json, as_of) VALUES (?, ?, ?)', [key, JSON.stringify(data), asOf.getTime()]);
}

export function cacheDelete(key: string): void {
  ensure();
  db().run('DELETE FROM app_cache WHERE key = ?', [key]);
}

export function prefGetRaw(key: string): string | null {
  ensure();
  return db().all<{ value: string }>('SELECT value FROM pref WHERE key = ?', [key])[0]?.value ?? null;
}

export function prefPutRaw(key: string, value: string): void {
  ensure();
  db().run('INSERT OR REPLACE INTO pref(key, value) VALUES (?, ?)', [key, value]);
}
