import { inspect } from 'node:util';
import { Client } from 'pg';
import { describe, expect, it } from 'vitest';
import { dbFromUrl } from '../src/db';

describe('dbFromUrl', () => {
  const remote = 'postgres://u:p@db.example.com:5432/postgres';
  it.each(['', '?sslmode=disable', '?sslmode=no-verify', '?sslmode=require', '?sslmode=verify-full&sslmode=disable', '?sslmode=verify-full&ssl=0'])(
    'refuses a remote address with "%s"', (q) => expect(() => dbFromUrl(remote + q)).toThrow(/verify-full/));
  it('refuses a local address that points elsewhere', () =>
    expect(() => dbFromUrl('postgres://u:p@localhost/x?host=db.example.com')).toThrow(/verify-full/));
  it('accepts verify-full, a local database and Neon', () => {
    for (const u of [`${remote}?sslmode=verify-full`, 'postgres://u:p@127.0.0.1:5432/x', 'postgres://u:p@[::1]/x', 'postgres://u:p@ep-x.eu.neon.tech/x']) {
      expect(() => dbFromUrl(u)).not.toThrow();
    }
  });
  it.each(['postgres://u:tajna@host:port/x', 'tajna', 'postgres://u:tajna@ep-x.eu.neon.tech:port/x'])('a bad address never shows up in the error: %s', (u) => {
    let e: unknown;
    try { dbFromUrl(u); } catch (x) { e = x; }
    expect(e).toBeInstanceOf(Error);
    expect(inspect(e, { depth: 5 })).not.toContain('tajna');
  });
  it('verify-full really checks the certificate in pg', () => {
    const { ssl } = new Client({ connectionString: `${remote}?sslmode=verify-full` }) as unknown as { ssl: false | { rejectUnauthorized?: boolean } };
    expect(ssl).toBeTruthy();
    expect((ssl as { rejectUnauthorized?: boolean }).rejectUnauthorized).not.toBe(false);
  });
});
