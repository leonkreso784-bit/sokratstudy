import { describe, expect, test } from 'vitest';
import type { Body, Question, Response } from '../src/question';
import { check, correctResponse, correctText, emptyResponse, isComplete, responseText } from '../src/check';

const q = (body: Body): Question => ({ skill: 't:x', topic: 'dek', prompt: 'p', body, solution: { text: 's' } });

const blanks = q({ kind: 'blanks', parts: [null], answers: [92030] });
const pv = q({ kind: 'pv', answer: 92030 });
const tiles = q({ kind: 'tiles', tiles: ['dvadeset', 'tri', 'dvadeset', 'tisuće'], answer: ['dvadeset', 'tri', 'tisuće'] });
const order = q({ kind: 'order', items: [30, 10, 20], dir: 'asc' });
const mc = q({ kind: 'mc', options: ['<', '=', '>'], correct: 2 });

describe('blanks', () => {
  test('leading zero and spaces still count', () =>
    expect(check(blanks, { kind: 'blanks', values: ['092 030'] })).toBe(true));
  test('empty blank is incomplete, not wrong', () => {
    expect(isComplete(blanks, { kind: 'blanks', values: [''] })).toBe(false);
    expect(isComplete(blanks, { kind: 'blanks', values: ['5'] })).toBe(true);
  });
  test('wrong number is wrong', () => expect(check(blanks, { kind: 'blanks', values: ['92300'] })).toBe(false));
  test('responseText formats with NBSP', () =>
    expect(responseText(q({ kind: 'blanks', parts: [null], answers: [307060] }), { kind: 'blanks', values: ['370060'] })).toBe('370 060'));
});

describe('place value table', () => {
  test('empty or zero leading cells are both fine', () => {
    expect(check(pv, { kind: 'pv', cells: ['', '9', '2', '0', '3', '0'] })).toBe(true);
    expect(check(pv, { kind: 'pv', cells: ['0', '9', '2', '0', '3', '0'] })).toBe(true);
  });
  test('an empty inner zero cell makes it incomplete', () => {
    expect(isComplete(pv, { kind: 'pv', cells: ['', '9', '2', '', '3', '0'] })).toBe(false);
  });
  test('shifted digits are incomplete because J is empty', () =>
    expect(isComplete(pv, { kind: 'pv', cells: ['9', '2', '0', '3', '0', ''] })).toBe(false));
});

describe('tiles', () => {
  test('either twin tile works', () => {
    expect(check(tiles, { kind: 'tiles', picked: [2, 1, 3] })).toBe(true);
    expect(check(tiles, { kind: 'tiles', picked: [0, 1, 3] })).toBe(true);
  });
  test('the same tile twice is rejected', () => expect(check(tiles, { kind: 'tiles', picked: [0, 0, 1] })).toBe(false));
  test('out of range index is rejected', () => expect(check(tiles, { kind: 'tiles', picked: [0, 1, 9] })).toBe(false));
  test('no tiles picked is incomplete', () => expect(isComplete(tiles, { kind: 'tiles', picked: [] })).toBe(false));
});

describe('order', () => {
  test('ascending by index', () => expect(check(order, { kind: 'order', picked: [1, 2, 0] })).toBe(true));
  test('incomplete until all picked', () => expect(isComplete(order, { kind: 'order', picked: [1, 2] })).toBe(false));
  test('wrong order is wrong', () => expect(check(order, { kind: 'order', picked: [0, 1, 2] })).toBe(false));
});

describe('mc', () => {
  test('null choice is incomplete', () => expect(isComplete(mc, { kind: 'mc', choice: null })).toBe(false));
  test('correct index', () => expect(check(mc, { kind: 'mc', choice: 2 })).toBe(true));
});

describe('helpers', () => {
  test.each([blanks, pv, tiles, order, mc])('correctResponse is correct for %#', (qq) =>
    expect(check(qq, correctResponse(qq))).toBe(true));
  test.each([blanks, pv, tiles, order, mc])('emptyResponse is incomplete for %#', (qq) =>
    expect(isComplete(qq, emptyResponse(qq))).toBe(false));
  test('correctText', () => {
    expect(correctText(blanks)).toBe('92 030');
    expect(correctText(tiles)).toBe('dvadeset tri tisuće');
    expect(correctText(order)).toBe('10 < 20 < 30');
    expect(correctText(mc)).toBe('>');
    expect(correctText(pv)).toBe('92 030');
  });
  test('responseText for tiles and mc', () => {
    expect(responseText(tiles, { kind: 'tiles', picked: [1, 0] } as Response)).toBe('tri dvadeset');
    expect(responseText(mc, { kind: 'mc', choice: 0 })).toBe('<');
  });
});
