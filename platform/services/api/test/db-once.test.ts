import { EventEmitter } from 'node:events';
import { beforeEach, expect, it, vi } from 'vitest';

// A connection that drops: what was sent on which connection decides whether a transaction survived.
const made: { sent: string[]; drop: () => void }[] = [];
vi.mock('pg', () => ({
  Pool: class {},
  Client: class extends EventEmitter {
    sent: string[] = [];
    constructor() { super(); made.push({ sent: this.sent, drop: () => this.emit('error', new Error('gone')) }); }
    async connect() {}
    async end() {}
    async query(q: string) { this.sent.push(q); return { rows: [] }; }
  },
}));
const { dbFromUrl, pgDb } = await import('../src/db');
const LOCAL = 'postgres://u:p@localhost/x';
beforeEach(() => void made.splice(0));

it('a script never sends COMMIT over a new connection', async () => {
  const db = dbFromUrl(LOCAL);
  await db.query('BEGIN');
  made[0]!.drop();
  await expect(db.query('COMMIT')).rejects.toThrow('connection was lost');
  await expect(db.query('COMMIT')).rejects.toThrow('connection was lost');
  expect(made).toHaveLength(1);
});

it('the Worker opens a new connection for its next query', async () => {
  const db = pgDb(LOCAL);
  await db.query('SELECT 1');
  made[0]!.drop();
  await db.query('SELECT 2');
  expect(made.map((m) => m.sent)).toEqual([['SELECT 1'], ['SELECT 2']]);
});
