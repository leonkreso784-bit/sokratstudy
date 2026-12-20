import { describe, expect, test } from 'vitest';
import { UNITS } from '../src/units';
import { createRng } from '../src/rng';
import { words } from '../src/numbers';
import { wordDistractors } from '../src/topics/rijeci';
import { numberLineQ } from '../src/topics/niz';

const unit = UNITS[0];
const topic = (id: string) => unit.topics.find(t => t.id === id)!;
const gen = (topicId: string, name: string) => {
  const t = topic(topicId);
  return [...t.gens, ...t.fixed].find(g => g.name === name)!;
};

describe('unit', () => {
  test('the numbers unit comes first, with five topics', () => {
    expect(unit).toMatchObject({ id: 'brojevi-do-milijun', grade: 4, title: 'Brojevi do milijun' });
    expect(unit.topics.map(t => [t.id, t.title])).toEqual([
      ['dek', 'Dekadske jedinice'],
      ['rijeci', 'Brojevne riječi'],
      ['mv', 'Mjesna vrijednost'],
      ['usp', 'Uspoređivanje'],
      ['niz', 'Nizovi i brojevni pravac'],
    ]);
  });
  test('generator names are unique within a topic', () => {
    for (const t of unit.topics) {
      const names = [...t.gens, ...t.fixed].map(g => g.name);
      expect(new Set(names).size).toBe(names.length);
    }
  });
});

describe('ported behaviour', () => {
  test('the 307 060 workbook task', () => {
    const fixed = topic('rijeci').fixed.map(g => g.make(createRng(1)));
    const q = fixed.find(x => x.body.kind === 'blanks' && x.body.answers[0] === 307060)!;
    expect(q.prompt).toBe('Napiši broj znamenkama.');
    expect(q.visual).toEqual({ type: 'big', text: 'tristo sedam tisuća šezdeset', words: true });
    expect(q.src).toBe('book');
  });
  test('distractors include the swapped-digit mistake', () =>
    expect(wordDistractors(307060, createRng(1))).toContain(words(370060)));
  test('number line near a million', () => {
    const q = numberLineQ({ start: 999990, step: 1, arrowAt: 4 });
    expect(q.body).toEqual({ kind: 'blanks', parts: [null], answers: [999994] });
    expect(q.visual).toEqual({ type: 'numberLine', start: 999990, step: 1, arrowAt: 4 });
    expect(q.solution.text).toBe('Između susjednih crtica je **1**. Od 999\u00a0990 do strelice su 4 koraka: 999\u00a0990 + 4 · 1 = **999\u00a0994**');
  });
  test('number line counts steps with the right Croatian form', () => {
    expect(numberLineQ({ start: 600000, step: 100, arrowAt: 1 }).solution.text).toContain('je 1 korak:');
    expect(numberLineQ({ start: 600000, step: 100, arrowAt: 5 }).solution.text).toContain('je 5 koraka:');
  });
  test('compare questions use < = >', () => {
    const q = gen('usp', 'cmpClose').make(createRng(5));
    expect(q.body).toMatchObject({ kind: 'mc', options: ['<', '=', '>'], layout: 'cmp' });
  });
  test('wordsToNum shows words and asks for digits', () => {
    const q = gen('rijeci', 'wordsToNum').make(createRng(11));
    if (q.body.kind !== 'blanks' || q.visual?.type !== 'big') throw new Error('shape');
    expect(q.visual.text).toBe(words(q.body.answers[0]));
  });
  test('cards are place values that add up to the answer', () => {
    const q = gen('dek', 'cards').make(createRng(3));
    if (q.body.kind !== 'blanks' || q.visual?.type !== 'placeCards') throw new Error('shape');
    expect(q.visual.values.reduce((a, b) => a + b, 0)).toBe(q.body.answers[0]);
  });
});

describe('layout safety', () => {
  test('a place-value term never breaks between digit and unit', async () => {
    const { unitsTerms } = await import('../src/topics/common');
    expect(unitsTerms(930671)).toEqual(['9 ST', '3 DT', '6 S', '7 D', '1 J']);
  });
});
