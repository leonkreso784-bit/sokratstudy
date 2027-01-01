/** Starts the API as the Supabase Edge Function `sokrat-api`. Bundled by scripts/build-supabase.mjs. */
import { poolDb } from './db';
import { createSupabaseHandler, type SupabaseEnv } from './supabase';

declare const Deno: { env: { get(k: string): string | undefined }; serve(h: (r: Request) => Promise<Response>): unknown };
declare const EdgeRuntime: { waitUntil(p: Promise<unknown>): void } | undefined;
/** Supabase's own CA certificate, put in by the build: the database must prove who it is. */
declare const __SUPABASE_CA__: string;

const get = (k: string) => Deno.env.get(k);
const need = (k: string): string => {
  const v = get(k);
  if (!v) throw new Error(`missing setting ${k}`);
  return v;
};

const env: SupabaseEnv = {
  SUPABASE_URL: need('SUPABASE_URL'),
  SESSION_KEY: need('SESSION_KEY'),
  INVITES_REQUIRED: get('INVITES_REQUIRED') ?? '1',
  MERLIN_KEK: get('MERLIN_KEK'),
  INTERNAL_DELETE_SECRET: get('INTERNAL_DELETE_SECRET'),
  INTERNAL_CRON_SECRET: get('INTERNAL_CRON_SECRET'),
  MERLIN_SITTING: get('MERLIN_SITTING'),
  SITTING_READER_URL: get('SITTING_READER_URL'),
  SITTING_READER_SECRET: get('SITTING_READER_SECRET'),
  MERLIN_CRON_BUDGET_MS: get('MERLIN_CRON_BUDGET_MS'),
  MERLIN_CRON_MAX_SUBREQUESTS: get('MERLIN_CRON_MAX_SUBREQUESTS'),
};

// Its own role (sokrat_api), never Supabase's all-powerful SUPABASE_DB_URL. Parts, not a URL, so a password needs no escaping.
const local = get('API_DB_NO_TLS') === '1' && ['127.0.0.1', 'localhost'].includes(need('API_DB_HOST'));
const db = poolDb({
  host: need('API_DB_HOST'),
  port: Number(get('API_DB_PORT') ?? 6543),
  user: need('API_DB_USER'),
  password: need('API_DB_PASSWORD'),
  database: 'postgres',
  ssl: local ? false : { ca: __SUPABASE_CA__, rejectUnauthorized: true },
});

Deno.serve(createSupabaseHandler({
  env,
  db,
  waitUntil: (p) => (typeof EdgeRuntime === 'undefined' ? void p : EdgeRuntime.waitUntil(p)),
}));
