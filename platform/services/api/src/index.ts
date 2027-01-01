import type { Context } from 'hono';
import { createApp, type RateLimiter } from './app';
import { neonDb, pgDb, type ClosableDb } from './db';
import { cronLimitsFromEnv, syncAllMerlin } from './merlin-cloud';
import { RETENTION_SQL } from './retention';

export interface Env {
  /** Neon. Used only when there is no HYPERDRIVE binding. */
  DATABASE_URL?: string;
  /** Supabase through Hyperdrive (query caching must be off). With this binding the Worker never touches Neon. */
  HYPERDRIVE?: Hyperdrive;
  ASSETS: Fetcher;
  RL_IP?: RateLimiter;
  RL_ACCOUNT?: RateLimiter;
  INVITES_REQUIRED?: string;
  /** Cloud Merlin: AES-256 key, base64 of 32 random bytes (wrangler secret put MERLIN_KEK). */
  MERLIN_KEK?: string;
  /** Shared secret for POST /internal/account/delete (wrangler secret put INTERNAL_DELETE_SECRET). */
  INTERNAL_DELETE_SECRET?: string;
  /** HMAC key for API session tokens (wrangler secret put SESSION_KEY, e.g. openssl rand -base64 32). */
  SESSION_KEY?: string;
  /** "1" lets http://localhost:5173 call the API (local dev only). */
  DEV_CORS?: string;
  /** "1" turns on Tvoj termin (group-list PDFs). Needs Workers Paid for pdf.js CPU. */
  MERLIN_SITTING?: string;
  /** Railway pdf-reader (services/pdf-reader): its URL (var) and shared secret (secret). Both set: PDFs are read there. */
  SITTING_READER_URL?: string;
  SITTING_READER_SECRET?: string;
  /** Cloud Merlin cron limits (defaults 20000 ms and 45 subrequests, the Workers Free plan). */
  MERLIN_CRON_BUDGET_MS?: string;
  MERLIN_CRON_MAX_SUBREQUESTS?: string;
}

/** The one place that picks the database. Removing the HYPERDRIVE binding switches back to Neon. */
function openDb(env: Env): ClosableDb {
  if (env.HYPERDRIVE) return pgDb(env.HYPERDRIVE.connectionString);
  if (env.DATABASE_URL) return neonDb(env.DATABASE_URL);
  throw new Error('no database configured');
}

/** One Db per request, keyed by its ExecutionContext and closed when the response is ready. */
const requestDbs = new WeakMap<object, ClosableDb>();
let idsCache: { at: number; ids: Set<string> } | undefined;

const app = createApp({
  db: (c: Context) => {
    let db = requestDbs.get(c.executionCtx);
    if (!db) requestDbs.set(c.executionCtx, (db = openDb(c.env as Env)));
    return db;
  },
  // Catalogue course ids from the static catalogue, refreshed every 10 minutes per isolate.
  courseIds: async (c: Context) => {
    if (idsCache && Date.now() - idsCache.at < 600_000) return idsCache.ids;
    const res = await (c.env as Env).ASSETS.fetch('https://assets.local/v1/catalogue.json');
    const cat = (await res.json()) as { institutions: { programmes: { courses: { id: string }[] }[] }[] };
    const ids = new Set(cat.institutions.flatMap((i) => i.programmes.flatMap((p) => p.courses.map((x) => x.id))));
    idsCache = { at: Date.now(), ids };
    return ids;
  },
  ipLimit: (c: Context) => (c.env as Env).RL_IP,
  accountLimit: (c: Context) => (c.env as Env).RL_ACCOUNT,
  invitesRequired: (c: Context) => (c.env as Env).INVITES_REQUIRED === '1',
  sessionKey: (c: Context) => (c.env as Env).SESSION_KEY,
  devCors: (c: Context) => (c.env as Env).DEV_CORS === '1',
  internalDeleteSecret: (c: Context) => (c.env as Env).INTERNAL_DELETE_SECRET,
  merlin: { kek: (c: Context) => (c.env as Env).MERLIN_KEK },
});


export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext) {
    try {
      return await app.fetch(req, env, ctx);
    } finally {
      const db = requestDbs.get(ctx);
      if (db) ctx.waitUntil(db.close());
    }
  },
  async scheduled(e: ScheduledController, env: Env) {
    const db = openDb(env);
    try {
      // Retention once a day, and only that: the 15-minute trigger fires at the same minute, and two syncs at once would
      // ask Merlin twice for the same student. The 15-minute trigger spreads the daily per-student sync
      // (at most once per 20 hours each) over many small runs, so the free plan's per-run subrequest limit covers more
      // students.
      if (e.cron !== '*/15 * * * *') return void (await db.query(RETENTION_SQL));
      try {
        await syncAllMerlin(env, db, (url, init) => fetch(url, init), cronLimitsFromEnv(env));
      } catch (e) {
        console.error('merlin cron failed', e instanceof Error ? e.name : 'error');
      }
    } finally {
      await db.close();
    }
  },
} satisfies ExportedHandler<Env>;
