import { readdirSync, readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { createApp } from '../src/app';
import type { Db } from '../src/db';
import type { FetchFn } from '../src/merlin-cloud';
import type { StudyVerifier } from '../src/study-auth';

/** A fixed test key: 32 bytes, base64. */
export const TEST_KEK = Buffer.alloc(32, 7).toString('base64');

export async function setup(courseIds = ['fmtu-pi-m1', 'fmtu-te2-m1'], opts: { invitesRequired?: boolean; merlinFetch?: FetchFn; kek?: string | null; study?: StudyVerifier; internalSecret?: string; devCors?: boolean; sessionKey?: string } = {}) {
  const pg = new PGlite();
  // Every migration in order, as production gets them.
  const dir = new URL('../migrations/', import.meta.url);
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.sql')).sort()) await pg.exec(readFileSync(new URL(f, dir), 'utf8'));
  const db: Db = { query: async <T>(q: string, p: unknown[] = []) => (await pg.query<T>(q, p)).rows };
  const app = createApp({ db: () => db, courseIds: async () => new Set(courseIds), invitesRequired: () => !!opts.invitesRequired, ...(opts.study ? { study: opts.study } : {}), internalDeleteSecret: () => opts.internalSecret, devCors: () => !!opts.devCors, sessionKey: () => opts.sessionKey,
    merlin: {
      kek: () => (opts.kek === null ? undefined : (opts.kek ?? TEST_KEK)),
      sitting: () => '1',
      ...(opts.merlinFetch ? { fetch: () => opts.merlinFetch! } : {}),
      gapMs: 0,
    },
  });
  const call = async (method: string, path: string, body?: unknown, token?: string, extra?: Record<string, string>) => {
    const res = await app.request(path, {
      method,
      headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}), ...(extra ?? {}) },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    const text = await res.text();
    return { status: res.status, json: text ? JSON.parse(text) : null, text };
  };
  const newAccount = async () => (await call('POST', '/v1/account')).json.token as string;
  return { pg, db, app, call, newAccount };
}

export const iso = (h: number) => new Date(Date.UTC(2026, 10, 18, h)).toISOString();
export const state = (cardId: string, h: number, extra = '') => ({ cardId, fsrs: `{"h":${h}${extra}}`, dueAt: iso(h + 24), lastReviewAt: iso(h) });
let n = 0;
export const log = (cardId: string, h: number) => ({
  uid: (++n).toString(16).padStart(32, '0'), cardId, at: iso(h), rating: 3, elapsedMs: 1200, log: '{}',
});
