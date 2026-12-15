import { test } from 'node:test';
import assert from 'node:assert/strict';
import { examLabel, dayLabel, zagrebInstant, weekdayOfDate, toPickerDate, fromPickerDate, clockOf } from '../src/lib/exam-time.ts';

test('winter and summer offsets', () => {
  assert.equal(zagrebInstant({ year: 2026, month: 11, day: 23, hour: 10, minute: 0 }).toISOString(), '2026-11-23T09:00:00.000Z');
  assert.equal(zagrebInstant({ year: 2026, month: 7, day: 1, hour: 10, minute: 0 }).toISOString(), '2026-07-01T08:00:00.000Z');
});
test('labels', () => {
  assert.equal(examLabel('2026-11-23T09:00:00.000Z'), 'Pon 23.11. u 10:00');
  assert.equal(dayLabel('2026-11-20T09:00:00.000Z'), 'Pet 20.11.');
  assert.equal(clockOf('2026-11-23T23:30:00.000Z'), '00:30');
  assert.equal(weekdayOfDate('2026-11-25'), 'Sri');
});
test('picker round trip keeps Zagreb wall time', () => {
  const iso = '2026-11-23T09:00:00.000Z';
  assert.equal(fromPickerDate(toPickerDate(new Date(iso))).toISOString(), iso);
});

import { nearestFutureExam, isUrgentExam } from '../src/lib/exam-time.ts';

const now = Date.parse('2026-11-23T14:00:00Z'); // 15:00 Zagreb
test('nearestFutureExam skips an exam that passed earlier today', () => {
  const items = [
    { id: 'passed', examAt: '2026-11-23T09:00:00.000Z' },
    { id: 'soon', examAt: '2026-11-26T09:00:00.000Z' },
    { id: 'later', examAt: '2026-12-10T09:00:00.000Z' },
    { id: 'none', examAt: null },
  ];
  assert.equal(nearestFutureExam(items, now)?.id, 'soon');
});
test('nearestFutureExam returns null when nothing is ahead', () => {
  assert.equal(nearestFutureExam([{ examAt: '2026-11-23T09:00:00.000Z' }, { examAt: null }], now), null);
  assert.equal(nearestFutureExam([], now), null);
});
test('isUrgentExam needs a future instant within two days', () => {
  assert.equal(isUrgentExam(Date.parse('2026-11-23T09:00:00Z'), now, 0), false);
  assert.equal(isUrgentExam(Date.parse('2026-11-23T17:00:00Z'), now, 0), true);
  assert.equal(isUrgentExam(Date.parse('2026-11-26T09:00:00Z'), now, 3), false);
});

import { orderExams, msUntilNextZagrebMidnight } from '../src/lib/exam-time.ts';

const H = 3_600_000;
test('msUntilNextZagrebMidnight: normal winter and summer days', () => {
  assert.equal(msUntilNextZagrebMidnight(Date.parse('2026-11-23T14:00:00Z')), 9 * H); // 15:00 Zagreb, 9 h left
  assert.equal(msUntilNextZagrebMidnight(Date.parse('2026-07-01T10:00:00Z')), 12 * H); // 12:00 CEST
  assert.equal(msUntilNextZagrebMidnight(Date.parse('2026-11-23T23:00:00Z')), 24 * H); // exactly midnight: a full day
});
test('msUntilNextZagrebMidnight: DST change days', () => {
  // 25.10.2026 is 25 h long (clocks back): 00:00 CEST = 24.10. 22:00Z, next midnight 25.10. 23:00Z
  assert.equal(msUntilNextZagrebMidnight(Date.parse('2026-10-24T22:00:00Z')), 25 * H);
  assert.equal(msUntilNextZagrebMidnight(Date.parse('2026-10-25T10:00:00Z')), 13 * H);
  // 28.03.2027 is 23 h long (clocks forward): 00:00 CET = 27.03. 23:00Z, next midnight 28.03. 22:00Z
  assert.equal(msUntilNextZagrebMidnight(Date.parse('2027-03-27T23:00:00Z')), 23 * H);
  assert.equal(msUntilNextZagrebMidnight(Date.parse('2027-03-28T12:00:00Z')), 10 * H);
});
test('msUntilNextZagrebMidnight: month and year rollover', () => {
  assert.equal(msUntilNextZagrebMidnight(Date.parse('2026-12-31T22:30:00Z')), 0.5 * H); // 23:30 Zagreb
});

test('orderExams puts passed instants last and the nearest future exam first', () => {
  const rows = [
    { id: 'later', at: '2026-12-10T09:00:00.000Z' },
    { id: 'passed', at: '2026-11-23T09:00:00.000Z' }, // earlier today, 10:00 Zagreb
    { id: 'soon', at: '2026-11-23T17:00:00.000Z' }, // later today, 18:00 Zagreb
  ];
  const sorted = orderExams(rows, now); // now = 15:00 Zagreb
  assert.deepEqual(sorted.map((r) => r.id), ['soon', 'later', 'passed']);
  assert.equal(nearestFutureExam(sorted.map((r) => ({ id: r.id, examAt: r.at })), now)?.id, 'soon');
});
test('orderExams with only passed exams keeps them, none urgent', () => {
  const sorted = orderExams([{ id: 'a', at: '2026-11-01T09:00:00.000Z' }], now);
  assert.equal(sorted.length, 1);
  assert.equal(nearestFutureExam(sorted.map((r) => ({ examAt: r.at })), now), null);
});
