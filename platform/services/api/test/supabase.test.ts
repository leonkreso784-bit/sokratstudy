import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import type { Db } from '../src/db';

// The Supabase setup SQL on an in-memory Postgres with Supabase's own pieces stubbed (auth.users and its roles).
const root = fileURLToPath(new URL('..', import.meta.url));
const ANA = '11111111-1111-4111-8111-111111111111';
const GONE = '22222222-2222-4222-8222-222222222222';
const JWT = 'a.b.c';

describe('supabase setup', () => {
  const pg = new PGlite();
  const db: Db = { query: async <T>(q: string, p: unknown[] = []) => (await pg.query<T>(q, p)).rows };
  let sub = ANA;
  const app = createApp({ db: () => db, courseIds: async () => new Set(['x']), study: { verify: async () => sub } } as never);
  const get = () => app.request('/v1/account', { headers: { authorization: `Bearer ${JWT}` } });
  const as = async (role: string, sql: string) => {
    await pg.exec(`SET ROLE ${role}`);
    try { return await pg.query(sql); } finally { await pg.exec('RESET ROLE'); }
  };

  beforeAll(async () => {
    const sql = execFileSync('node', ['--import', 'tsx', 'scripts/supabase-sql.ts'], { cwd: root, encoding: 'utf8' });
    await pg.exec(`CREATE SCHEMA auth; CREATE TABLE auth.users (id uuid PRIMARY KEY);
      CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role; INSERT INTO auth.users VALUES ('${ANA}');`);
    await pg.exec(sql);
    await pg.exec(sql); // a second run changes nothing
    await pg.exec('SET search_path = sokrat_api');
  });

  it('the API role reads and writes its tables; the Data API roles see nothing', async () => {
    await expect(as('sokrat_api', 'SELECT count(*) FROM sokrat_api.account')).resolves.toBeTruthy();
    await expect(as('sokrat_api', `SELECT nextval('sokrat_api.sync_seq')`)).resolves.toBeTruthy();
    await expect(as('sokrat_api', 'SELECT * FROM auth.users')).rejects.toThrow(/permission denied/);
    await expect(as('sokrat_api', 'DROP TABLE sokrat_api.account')).rejects.toThrow(/must be owner/);
    for (const r of ['anon', 'authenticated', 'service_role']) {
      await expect(as(r, 'SELECT * FROM sokrat_api.account')).rejects.toThrow(/permission denied/);
    }
  });

  it('deleting the Study user erases the account and its Merlin rows', async () => {
    expect((await get()).status).toBe(200);
    const [a] = await db.query<{ id: string }>('SELECT id FROM account WHERE study_user_id = $1', [ANA]);
    await db.query(`INSERT INTO merlin_link (account_id, kind, year, ciphertext, iv) VALUES ($1, 'token', '2026', '\\x01', '\\x02')`, [a!.id]);
    await db.query('DELETE FROM auth.users WHERE id = $1', [ANA]);
    expect(await db.query('SELECT 1 FROM account')).toHaveLength(0);
    expect(await db.query('SELECT 1 FROM merlin_link')).toHaveLength(0);
  });

  it('a token that outlives its deleted user gets 401 and no new account', async () => {
    sub = GONE;
    expect((await get()).status).toBe(401);
    expect(await db.query('SELECT 1 FROM account')).toHaveLength(0);
  });
});
