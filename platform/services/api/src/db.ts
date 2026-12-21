import { neon } from '@neondatabase/serverless';

/** The only database surface the routes use: one parameterised statement per call. Tests back it with PGlite. */
export interface Db {
  query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T[]>;
}

export function neonDb(url: string): Db {
  const sql = neon(url);
  return { query: async <T>(q: string, p: unknown[] = []) => (await sql.query(q, p)) as T[] };
}
