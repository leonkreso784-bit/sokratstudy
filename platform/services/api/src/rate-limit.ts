import type { RateLimiter } from './app';
import type { Db } from './db';

/** The counters live as long as their minute; the scheduled run removes what is left behind. */
export const RATE_LIMIT_CLEANUP_SQL = `DELETE FROM rate_limit WHERE win < now() - interval '10 minutes'`;

/**
 * Requests per minute, counted in the database (Supabase has no rate limiting binding, and an Edge Function runs in many
 * instances at once). The key is an HMAC, so the table never holds an IP address or an account id.
 */
export function dbRateLimiter(db: Db, secret: string, name: string, limit: number): RateLimiter {
  const enc = new TextEncoder();
  let hmac: Promise<CryptoKey> | undefined;
  return {
    async limit({ key }) {
      hmac ??= crypto.subtle.importKey('raw', enc.encode(`rate-limit:${secret}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const mac = new Uint8Array(await crypto.subtle.sign('HMAC', await hmac, enc.encode(`${name}:${key}`)));
      const id = Array.from(mac, (b) => b.toString(16).padStart(2, '0')).join('');
      const [row] = await db.query<{ hits: number }>(
        `INSERT INTO rate_limit AS r (key, win, hits) VALUES ($1, date_trunc('minute', now()), 1)
         ON CONFLICT (key) DO UPDATE SET hits = CASE WHEN r.win = EXCLUDED.win THEN r.hits + 1 ELSE 1 END, win = EXCLUDED.win
         RETURNING hits`, [id]);
      return { success: row!.hits <= limit };
    },
  };
}
