import { neon } from '@neondatabase/serverless';
import { Client, Pool, type PoolConfig } from 'pg';

/** The only database surface the routes use: one parameterised statement per call. Tests back it with PGlite. */
export interface Db {
  query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T[]>;
}

/** A Db that holds a connection: close it when the request, cron run or script is done. */
export interface ClosableDb extends Db {
  close(): Promise<void>;
}

/** Neon over HTTP: every query is its own fetch, so there is nothing to close. */
export function neonDb(url: string): ClosableDb {
  const sql = neon(url);
  return { query: async <T>(q: string, p: unknown[] = []) => (await sql.query(q, p)) as T[], close: async () => {} };
}

/**
 * Postgres over TCP: Supabase through Hyperdrive in the Worker, or directly from a script. One lazy connection per
 * instance. A Worker must not share a connection between requests, so create one instance per request.
 * Queries run one after another: `pg` deprecates overlapping queries on one client, and routes use Promise.all.
 * `once`: never reconnect. A script's transaction dies with its connection, and a COMMIT sent over a new one would
 * succeed without having saved anything.
 */
export function pgDb(connectionString: string, { once = false } = {}): ClosableDb {
  let client: Client | undefined;
  let opened = false;
  let tail: Promise<unknown> = Promise.resolve();
  const connect = async (): Promise<Client> => {
    if (once && opened) throw new Error('The database connection was lost');
    opened = true;
    const c = new Client({ connectionString, connectionTimeoutMillis: 10_000 });
    // Without a listener a dropped connection is an uncaught error. The next query opens a new one.
    c.on('error', () => { if (client === c) client = undefined; });
    try {
      await c.connect();
    } catch (e) {
      void c.end().catch(() => {});
      throw e;
    }
    return c;
  };
  return {
    query<T>(q: string, p: unknown[] = []): Promise<T[]> {
      const r = tail.then(async () => (await (client ??= await connect()).query(q, p)).rows as T[]);
      tail = r.catch(() => {});
      return r;
    },
    async close() {
      await tail;
      const c = client;
      client = undefined;
      await c?.end().catch(() => {});
    },
  };
}

/**
 * Postgres over TCP for a runtime that keeps living between requests (the Supabase Edge Function): a few connections,
 * shared by all requests of one instance and dropped when idle. Never use it in a Worker (see pgDb).
 */
export function poolDb(config: PoolConfig): ClosableDb {
  const pool = new Pool({ max: 3, idleTimeoutMillis: 10_000, connectionTimeoutMillis: 10_000, ...config });
  // Without a listener a dropped idle connection is an uncaught error. The pool replaces it by itself.
  pool.on('error', () => {});
  return {
    query: async <T>(q: string, p: unknown[] = []) => (await pool.query(q, p)).rows as T[],
    close: () => pool.end(),
  };
}

/**
 * For scripts: Neon by its host name, anything else over TCP. `pg` sends everything in the clear unless the URL asks
 * for TLS, so a remote address must say sslmode=verify-full (Supabase: also sslrootcert=<path to its CA file>).
 * The Worker does not come through here: Hyperdrive makes its own TLS connection to the database.
 */
export function dbFromUrl(url: string): ClosableDb {
  // Node puts the whole address, password included, into its error. Never let that one out.
  let u: URL;
  try {
    u = new URL(url);
    if (u.hostname.endsWith('.neon.tech')) return neonDb(url);
  } catch {
    throw new Error('The database address is not a valid URL');
  }
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname) && !u.searchParams.has('host');
  const modes = u.searchParams.getAll('sslmode');
  if (!local && (modes.length !== 1 || modes[0] !== 'verify-full' || u.searchParams.has('ssl'))) {
    throw new Error('A remote database needs sslmode=verify-full in DATABASE_URL (Supabase: also sslrootcert=<CA file>)');
  }
  return pgDb(url, { once: true });
}

/** Postgres 23503: here only the link to a Sokrat Study user (Supabase) that no longer exists. */
export const isForeignKeyError = (e: unknown): boolean => (e as { code?: unknown } | null)?.code === '23503';
