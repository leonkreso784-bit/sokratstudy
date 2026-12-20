import { expect, test } from 'vitest';
import { REMINDERS, reminderFor, theoryFor } from '../src/theory';
import { UNITS } from '../src/units';
import { plainSpaceInNumber } from './helpers';

const texts = (r: (typeof REMINDERS)[number]) => [r.title, r.rule, r.example, r.tip ?? '', ...(r.pairs ?? []).flat()];

test('every generator maps to a reminder of its own topic', () => {
  for (const t of UNITS.flatMap(u => u.topics)) for (const g of [...t.gens, ...t.fixed])
    expect(reminderFor(`${t.id}:${g.name}`).topic, `${t.id}:${g.name}`).toBe(t.id);
});
test('every topic has theory', () => {
  for (const t of UNITS.flatMap(u => u.topics)) expect(theoryFor(t.id).length).toBeGreaterThan(0);
});
test('the word reminder has the tricky pairs', () =>
  expect(reminderFor('rijeci:wordsToNum').pairs).toContainEqual(['dvjesto', '200']));
test('reminders have unique ids', () => expect(new Set(REMINDERS.map(r => r.id)).size).toBe(REMINDERS.length));
test('no plain spaces inside numbers, gender-neutral', () => {
  for (const r of REMINDERS) for (const s of texts(r)) {
    expect(plainSpaceInNumber(s), `${r.id}: ${s}`).toBe(false);
    expect(s).not.toMatch(/si (napisal|čul|gledal)/);
  }
});
