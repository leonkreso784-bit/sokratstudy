import { readdirSync, readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { describe, expect, it } from 'vitest';
import { copyAll, differences, sums } from '../src/copy-data';
import type { ClosableDb } from '../src/db';

const dir = new URL('../migrations/', import.meta.url);
async function fresh() {
  const pg = new PGlite();
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.sql')).sort()) await pg.exec(readFileSync(new URL(f, dir), 'utf8'));
  const db: ClosableDb = { query: async <T>(q: string, p: unknown[] = []) => (await pg.query<T>(q, p)).rows, close: () => pg.close() };
  return { pg, db };
}
const SEED = `INSERT INTO invite (code_hash, label) VALUES ('h', 'čšž "x" | \\ 1');
  INSERT INTO account (id, invite_hash, study_user_id, created_at) VALUES ('11111111-1111-4111-8111-111111111111', 'h', '22222222-2222-4222-8222-222222222222', '2026-10-25 02:30:00.123456+02');
  INSERT INTO merlin_link (account_id, kind, year, ciphertext, iv) SELECT id, 'token', '2026', '\\x00ff10', '\\x01' FROM account;
  INSERT INTO merlin_studies (account_id, year, data) SELECT id, '2026', '{"b": 1.50, "a": [null, "đ"]}' FROM account;
  INSERT INTO card_state SELECT id, 'x::1', '{}', 'a', 'b', nextval('sync_seq') FROM account;
  INSERT INTO report (account_id, card_id, note) SELECT id, 'x::1', E'line\\nline' FROM account;`;

describe('copyAll', () => {
  it('copies every value and carries the counters on', async () => {
    const a = await fresh(); const b = await fresh();
    await a.pg.exec(SEED); await b.pg.exec(`SET TIME ZONE 'America/New_York'`);
    await copyAll(a.db, b.db);
    expect(differences(await sums(a.db), await sums(b.db))).toEqual([]);
    expect((await b.db.query<{ h: string }>(`SELECT encode(ciphertext, 'hex') AS h FROM merlin_link`))[0]!.h).toBe('00ff10');
    expect((await b.db.query<{ v: string }>(`SELECT nextval('sync_seq')::text AS v`))[0]!.v).toBe('2');
    await b.db.query(`UPDATE account SET created_at = created_at + interval '1 microsecond'`);
    expect(differences(await sums(a.db), await sums(b.db))).toEqual(['account']);
  });

  it('refuses a target with rows, and a table it does not know', async () => {
    const a = await fresh(); const b = await fresh();
    await b.pg.exec(`INSERT INTO invite (code_hash, label) VALUES ('z', 'z')`);
    await expect(copyAll(a.db, b.db)).rejects.toThrow('not empty: invite');
    await a.pg.exec('CREATE TABLE new_thing (id int)');
    await expect(copyAll(a.db, b.db)).rejects.toThrow('new_thing');
  });

  it('a failure in the middle leaves the target empty', async () => {
    const a = await fresh(); const b = await fresh();
    await a.pg.exec(SEED); await b.pg.exec('ALTER TABLE report ADD CONSTRAINT no CHECK (false)');
    await expect(copyAll(a.db, b.db)).rejects.toThrow();
    expect((await sums(b.db)).every((t) => t.rows === 0)).toBe(true);
  });

  it('refuses a target where each query stands alone (Neon over HTTP), before writing a row', async () => {
    const a = await fresh(); const b = await fresh();
    await a.pg.exec(SEED);
    const http: ClosableDb = { ...b.db, query: async <T>(q: string, p?: unknown[]) => (/^(BEGIN|COMMIT|ROLLBACK)$/.test(q) ? [] : b.db.query<T>(q, p)) };
    await expect(copyAll(a.db, http)).rejects.toThrow('cannot hold a transaction');
    expect((await sums(b.db)).every((t) => t.rows === 0)).toBe(true);
  });
});
