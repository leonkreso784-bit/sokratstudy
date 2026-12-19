import { describe, expect, it } from 'vitest';
import { setup } from './helpers';

const SECRET = 'test-internal-secret-0123456789';
const H = { 'x-internal-secret': SECRET };
const count = async (t: Awaited<ReturnType<typeof setup>>, table: string) =>
  Number((await t.db.query<{ n: string }>(`SELECT count(*) AS n FROM ${table}`))[0]!.n);

async function seed(t: Awaited<ReturnType<typeof setup>>, sub: string) {
  const [a] = await t.db.query<{ id: string }>('INSERT INTO account (study_user_id) VALUES ($1) RETURNING id', [sub]);
  const id = a!.id;
  await t.db.query(`INSERT INTO merlin_link (account_id, kind, year, ciphertext, iv) VALUES ($1, 'token', '2026', '\\x00', '\\x00')`, [id]);
  await t.db.query(`INSERT INTO merlin_deadline (account_id, uid, year, title, due_at) VALUES ($1, 'merlin:1', '2026', 't', now())`, [id]);
  await t.db.query(`INSERT INTO merlin_sitting (account_id, year, deadline_uid, data, file_key) VALUES ($1, '2026', 'merlin:1', '{}', 'k')`, [id]);
  await t.db.query(`INSERT INTO merlin_studies (account_id, year, data) VALUES ($1, '2026', '{}')`, [id]);
}

describe('POST /internal/account/delete', () => {
  it('answers 503 when the secret is not configured', async () => {
    const t = await setup();
    expect((await t.call('POST', '/internal/account/delete', { sub: 'u1' }, undefined, H)).status).toBe(503);
  });

  it('answers 401 without or with a wrong secret, and deletes nothing', async () => {
    const t = await setup(undefined, { internalSecret: SECRET });
    await seed(t, 'u1');
    expect((await t.call('POST', '/internal/account/delete', { sub: 'u1' })).status).toBe(401);
    expect((await t.call('POST', '/internal/account/delete', { sub: 'u1' }, undefined, { 'x-internal-secret': 'nope' })).status).toBe(401);
    expect(await count(t, 'account')).toBe(1);
  });

  it('erases the account and all its Merlin data, and only that account', async () => {
    const t = await setup(undefined, { internalSecret: SECRET });
    await seed(t, 'u1');
    await seed(t, 'u2');
    const r = await t.call('POST', '/internal/account/delete', { sub: 'u1' }, undefined, H);
    expect(r.status).toBe(204);
    for (const table of ['account', 'merlin_link', 'merlin_deadline', 'merlin_sitting', 'merlin_studies']) expect(await count(t, table), table).toBe(1);
    const left = await t.db.query<{ study_user_id: string }>('SELECT study_user_id FROM account');
    expect(left[0]!.study_user_id).toBe('u2');
  });

  it('is idempotent: an unknown sub is 204', async () => {
    const t = await setup(undefined, { internalSecret: SECRET });
    expect((await t.call('POST', '/internal/account/delete', { sub: 'ghost' }, undefined, H)).status).toBe(204);
    expect((await t.call('POST', '/internal/account/delete', { sub: 'ghost' }, undefined, H)).status).toBe(204);
  });

  it('rejects a missing sub', async () => {
    const t = await setup(undefined, { internalSecret: SECRET });
    expect((await t.call('POST', '/internal/account/delete', {}, undefined, H)).status).toBe(400);
  });
});

describe('CORS', () => {
  it('allows localhost:5173 only when devCors is on', async () => {
    for (const devCors of [false, true]) {
      const t = await setup(undefined, { devCors });
      const res = await t.app.request('/v1/status', { headers: { origin: 'http://localhost:5173' } });
      expect(res.headers.get('access-control-allow-origin')).toBe(devCors ? 'http://localhost:5173' : null);
    }
    const t = await setup();
    const res = await t.app.request('/v1/status', { headers: { origin: 'https://www.sokratstudy.com' } });
    expect(res.headers.get('access-control-allow-origin')).toBe('https://www.sokratstudy.com');
  });
});
