/**
 * The same API as index.ts, for Supabase Edge Functions (Deno). Routes, sign-in and Merlin are shared (app.ts); only
 * what Cloudflare provided is replaced: the database connection, the request limits, the course files and the schedule.
 * Tests run this file in Node, so nothing here touches Deno directly. supabase-entry.ts does.
 */
import { createApp } from './app';
import { sha256Hex } from './auth';
import type { Db } from './db';
import { cronLimitsFromEnv, syncAllMerlin, type FetchFn } from './merlin-cloud';
import { dbRateLimiter, RATE_LIMIT_CLEANUP_SQL } from './rate-limit';
import { RETENTION_SQL } from './retention';
import { createStudyVerifier, type StudyVerifier } from './study-auth';

export const FUNCTION_NAME = 'sokrat-api';
/** Public Storage bucket with the catalogue and course files (pnpm catalogue builds them). */
export const CATALOGUE_BUCKET = 'sokrat-katalog';

export interface SupabaseEnv {
  /** Set by Supabase itself. Names starting with SUPABASE_ are reserved, so no setting can change whom the API trusts. */
  SUPABASE_URL: string;
  SESSION_KEY: string;
  INVITES_REQUIRED?: string;
  MERLIN_KEK?: string;
  INTERNAL_DELETE_SECRET?: string;
  /** Shared secret for POST /internal/cron, sent by pg_cron. */
  INTERNAL_CRON_SECRET?: string;
  MERLIN_SITTING?: string;
  SITTING_READER_URL?: string;
  SITTING_READER_SECRET?: string;
  MERLIN_CRON_BUDGET_MS?: string;
  MERLIN_CRON_MAX_SUBREQUESTS?: string;
}

export interface SupabaseDeps {
  env: SupabaseEnv;
  db: Db;
  /** Keeps the instance alive for work that outlasts the response (EdgeRuntime.waitUntil). */
  waitUntil: (p: Promise<unknown>) => void;
  fetch?: FetchFn;
  study?: StudyVerifier;
}

export function createSupabaseHandler({ env, db, waitUntil, fetch: fetchFn = (u, i) => fetch(u, i), study }: SupabaseDeps) {
  const files = `${env.SUPABASE_URL}/storage/v1/object/public/${CATALOGUE_BUCKET}`;
  const ipLimit = dbRateLimiter(db, env.SESSION_KEY, 'ip', 20);
  const accountLimit = dbRateLimiter(db, env.SESSION_KEY, 'account', 60);
  let idsCache: { at: number; ids: Set<string> } | undefined;

  const app = createApp({
    db: () => db,
    courseIds: async () => {
      if (idsCache && Date.now() - idsCache.at < 600_000) return idsCache.ids;
      const res = await fetchFn(`${files}/v1/catalogue.json`, {});
      if (!res.ok) {
        // Old ids are better than none; without any, the request fails and the phone tries again later.
        if (idsCache) return idsCache.ids;
        throw new Error('catalogue unavailable');
      }
      const cat = (await res.json()) as { institutions: { programmes: { courses: { id: string }[] }[] }[] };
      const ids = new Set(cat.institutions.flatMap((i) => i.programmes.flatMap((p) => p.courses.map((x) => x.id))));
      idsCache = { at: Date.now(), ids };
      return ids;
    },
    ipLimit: () => ipLimit,
    accountLimit: () => accountLimit,
    invitesRequired: () => env.INVITES_REQUIRED === '1',
    study: study ?? createStudyVerifier({ issuer: `${env.SUPABASE_URL}/auth/v1` }),
    sessionKey: () => env.SESSION_KEY,
    internalDeleteSecret: () => env.INTERNAL_DELETE_SECRET,
    merlin: { kek: () => env.MERLIN_KEK, fetch: () => fetchFn },
  });

  // Public files, 31 MB together: straight from Storage. The phone app follows the redirect by itself. A route of the app,
  // so the website gets the same CORS headers as everywhere else.
  for (const path of ['/v1/catalogue.json', '/v1/courses/:file{[\\w-]+\\.json}']) {
    app.get(path, (c) => {
      c.header('cache-control', 'public, max-age=300');
      return c.redirect(`${files}${c.req.path}`, 302);
    });
  }

  async function runCron(daily: boolean): Promise<void> {
    await db.query(RATE_LIMIT_CLEANUP_SQL);
    // The sync job runs at the same minute, so the daily one only erases: together they would ask Merlin twice.
    if (daily) return void (await db.query(RETENTION_SQL));
    await syncAllMerlin(env, db, fetchFn, cronLimitsFromEnv(env));
  }

  async function cron(req: Request): Promise<Response> {
    if (!env.INTERNAL_CRON_SECRET) return Response.json({ error: 'unavailable' }, { status: 503 });
    // Equal-length digests of both, so the comparison says nothing about the secret.
    const [a, b] = await Promise.all([sha256Hex(req.headers.get('x-internal-secret') ?? ''), sha256Hex(env.INTERNAL_CRON_SECRET)]);
    if (a !== b) return Response.json({ error: 'unauthorized' }, { status: 401 });
    const body = (await req.json().catch(() => null)) as { job?: unknown } | null;
    if (body?.job !== 'sync' && body?.job !== 'daily') return Response.json({ error: 'bad_request' }, { status: 400 });
    // pg_net waits a few seconds only, so answer now and work on. Never log the error itself.
    waitUntil(runCron(body.job === 'daily').catch((e) => console.error('cron failed', e instanceof Error ? e.name : 'error')));
    return Response.json({ ok: true }, { status: 202 });
  }

  return async (req: Request): Promise<Response> => {
    const url = new URL(req.url);
    // Supabase passes the function's own name as the first part of the path.
    if (url.pathname === `/${FUNCTION_NAME}` || url.pathname.startsWith(`/${FUNCTION_NAME}/`)) {
      url.pathname = url.pathname.slice(FUNCTION_NAME.length + 1) || '/';
    }
    // Not a 404: that is how Supabase answers when the function does not exist (scripts/check-edge-functions.js).
    if (url.pathname === '/') return Response.json({ error: 'no_route' }, { status: 400 });
    if (req.method === 'POST' && url.pathname === '/internal/cron') return cron(req);
    return app.fetch(new Request(url, req), env, { waitUntil, passThroughOnException() {} } as never);
  };
}
