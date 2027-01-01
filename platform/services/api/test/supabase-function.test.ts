import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Db } from '../src/db';
import { createSupabaseHandler, type SupabaseEnv } from '../src/supabase';
import { TEST_KEK } from './helpers';

// The Edge Function's own parts: path, course files, request limits and the schedule. The routes have their own tests.
const root = fileURLToPath(new URL('..', import.meta.url));
const BASE = 'https://ref.supabase.co';
const ANA = '11111111-1111-4111-8111-111111111111';
const env: SupabaseEnv = { SUPABASE_URL: BASE, SESSION_KEY: 's'.repeat(44), INVITES_REQUIRED: '0', MERLIN_KEK: TEST_KEK, INTERNAL_CRON_SECRET: 'cron-secret' };

describe('supabase edge function', () => {
  const pg = new PGlite();
  const db: Db = { query: async <T>(q: string, p: unknown[] = []) => (await pg.query<T>(q, p)).rows };
  let background: Promise<unknown>[] = [];
  let catalogueUp = true;
  let fetched: string[] = [];
  const make = (over: Partial<SupabaseEnv> = {}) => createSupabaseHandler({
    env: { ...env, ...over }, db, waitUntil: (p) => void background.push(p), study: { verify: async () => ANA },
    fetch: async (u) => {
      fetched.push(u);
      return catalogueUp ? Response.json({ institutions: [{ programmes: [{ courses: [{ id: 'fmtu-pi-m1' }] }] }] }) : new Response('', { status: 500 });
    },
  });
  let handler = make();
  const call = (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) =>
    handler(new Request(`http://edge/sokrat-api${path}`, { method, headers: { 'content-type': 'application/json', ...headers }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) }));

  beforeAll(async () => {
    const sql = execFileSync('node', ['--import', 'tsx', 'scripts/supabase-sql.ts'], { cwd: root, encoding: 'utf8' });
    await pg.exec(`CREATE SCHEMA auth; CREATE TABLE auth.users (id uuid PRIMARY KEY); CREATE ROLE anon; CREATE ROLE authenticated;
      CREATE ROLE service_role; INSERT INTO auth.users VALUES ('${ANA}');`);
    await pg.exec(sql);
    // As the API's own role, so a missing grant fails here and not on Supabase.
    await pg.exec('SET search_path = sokrat_api; SET ROLE sokrat_api');
  });
  beforeEach(async () => {
    await db.query('DELETE FROM rate_limit');
    background = []; fetched = []; catalogueUp = true; handler = make();
  });

  it('answers under its own name, with and without the prefix', async () => {
    expect(await (await call('GET', '/v1/status')).json()).toEqual({ ok: true });
    expect((await handler(new Request('http://edge/v1/status'))).status).toBe(200);
    expect((await handler(new Request('http://edge/sokrat-api'))).status).toBe(400);
    expect((await handler(new Request('http://edge/sokrat-apix/v1/status'))).status).toBe(404);
  });

  it('sends course files to Storage and nothing else', async () => {
    const r = await call('GET', '/v1/courses/fmtu-pi-m1.json');
    expect(r.status).toBe(302);
    expect(r.headers.get('location')).toBe(`${BASE}/storage/v1/object/public/sokrat-katalog/v1/courses/fmtu-pi-m1.json`);
    expect((await call('GET', '/v1/catalogue.json')).status).toBe(302);
    const web = await call('GET', '/v1/catalogue.json', undefined, { origin: 'https://www.sokratstudy.com' });
    expect(web.headers.get('access-control-allow-origin')).toBe('https://www.sokratstudy.com');
    for (const p of ['/v1/courses/..%2F..%2Fx.json', '/v1/courses/a/b.json', '/v1/account.json']) expect((await call('GET', p)).status).toBe(404);
  });

  it('takes a report with a body, and answers 500 only while the catalogue has never loaded', async () => {
    const { token } = (await (await call('POST', '/v1/account', {})).json()) as { token: string };
    const auth = { authorization: `Bearer ${token}` };
    const report = () => call('POST', '/v1/reports', { cardId: 'fmtu-pi-m1::1', note: 'typo' }, auth);
    catalogueUp = false;
    expect((await report()).status).toBe(500);
    catalogueUp = true;
    expect((await report()).status).toBe(204);
    expect((await report()).status).toBe(204);
    expect(fetched).toHaveLength(2); // one failed, one good, then cached
  });

  it('counts requests per address across instances and never stores the address', async () => {
    const from = (ip: string) => call('POST', '/v1/invite/check', { code: 'x' }, { 'cf-connecting-ip': ip });
    for (let i = 0; i < 20; i++) {
      if (i === 10) handler = make(); // a second instance shares the count
      expect((await from('203.0.113.7')).status).toBe(404);
    }
    expect((await from('203.0.113.7')).status).toBe(429);
    expect((await from('203.0.113.8')).status).toBe(404);
    const rows = JSON.stringify(await db.query('SELECT key FROM rate_limit'));
    expect(rows).not.toContain('203.0');
    await db.query(`UPDATE rate_limit SET win = win - interval '1 minute'`);
    expect((await from('203.0.113.7')).status).toBe(404);
  });

  it('counts parallel requests one by one', async () => {
    const all = await Promise.all(Array.from({ length: 30 }, () => call('POST', '/v1/invite/check', { code: 'x' }, { 'cf-connecting-ip': '203.0.113.9' })));
    expect(all.filter((r) => r.status === 429)).toHaveLength(10);
  });

  it('the schedule needs its secret, answers at once and cleans up', async () => {
    const cron = (job: unknown, secret = 'cron-secret') => call('POST', '/internal/cron', { job }, { 'x-internal-secret': secret });
    expect((await cron('sync', 'wrong')).status).toBe(401);
    expect((await cron('sync', '')).status).toBe(401);
    expect((await cron('other')).status).toBe(400);
    handler = make({ INTERNAL_CRON_SECRET: undefined });
    expect((await cron('sync')).status).toBe(503);
    expect(background).toHaveLength(0);
    handler = make();
    await db.query(`INSERT INTO account (last_seen_at) VALUES (now() - interval '13 months')`);
    await db.query(`INSERT INTO rate_limit VALUES ('old', now() - interval '1 hour', 1)`);
    const old = () => db.query(`SELECT 1 FROM account WHERE last_seen_at < now() - interval '12 months'`);
    expect((await cron('sync')).status).toBe(202);
    await Promise.all(background);
    expect(await db.query(`SELECT 1 FROM rate_limit WHERE key = 'old'`)).toHaveLength(0);
    expect(await old()).toHaveLength(1);
    // The daily job only erases. Without the Merlin key a sync would log an error, so silence means it did not run.
    handler = make({ MERLIN_KEK: undefined });
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await cron('daily')).status).toBe(202);
    await Promise.all(background);
    expect(log).not.toHaveBeenCalled();
    log.mockRestore();
    expect(await old()).toHaveLength(0);
  });
});
