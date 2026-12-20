import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildDemoDeadlines, buildDemoReceipts, buildDemoXica, demoPrefFromParam } from '../src/lib/demo.ts';

const now = new Date('2026-11-19T10:00:00Z');

test('the sample X-ica summary has the documented values', () => {
  const x = buildDemoXica(now);
  assert.equal(x.summary.balance, 23.45);
  assert.equal(x.summary.spentToday, 3.1);
  assert.ok(x.summary.dailySubsidy > 0 && x.summary.hasMealRight);
  assert.equal(x.at, now);
});

test('three sample receipts on consecutive Zagreb days, newest first', () => {
  const r = buildDemoReceipts(now);
  assert.deepEqual(r.map((x) => x.date), ['2026-11-19', '2026-11-18', '2026-11-17']);
  assert.ok(r.every((x) => x.currency === 'EUR' && x.detailPath === null));
});

test('sample deadlines are in the future, relative to now, soonest first', () => {
  const d = buildDemoDeadlines(now);
  assert.equal(d.length, 3);
  const t = d.map((x) => Date.parse(x.dueAt));
  assert.ok(t.every((x) => x > now.getTime()));
  assert.ok(t[0] < t[1] && t[1] < t[2]);
});

test('deep link params', () => {
  assert.equal(demoPrefFromParam('on'), '1');
  assert.equal(demoPrefFromParam('off'), '0');
  assert.equal(demoPrefFromParam('x'), null);
  assert.equal(demoPrefFromParam(undefined), null);
});
