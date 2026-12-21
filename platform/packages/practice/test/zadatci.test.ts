import { describe, expect, test } from 'vitest';
import { UNITS } from '../src/units';
import { createRng } from '../src/rng';
import { diagnose } from '../src/diagnose';
import { buildLesson } from '../src/lesson';
import { calcValue } from '../src/topics/zadatci';
import { allQuestions, plainSpaceInNumber } from './helpers';

const unit = UNITS.find(u => u.id === 'zadatci-rijecima')!;
const blanks = (v: string) => ({ kind: 'blanks' as const, values: [v] });

describe('word problems unit', () => {
  test('exists with five topics', () => {
    expect(unit).toMatchObject({ grade: 4, title: 'Zadatci riječima' });
    expect(unit.topics.map(t => t.id)).toEqual(['zbr', 'odu', 'raz', 'nep', 'dva']);
  });
  test('fuzz: the answer is the calculation, positive, at most a million; text clean', () => {
    const bad: string[] = [];
    for (const q of allQuestions(500)) {
      if (!q.calc) continue;
      const b = q.body;
      const v = calcValue(q.calc);
      if (b.kind !== 'blanks' || b.answers[0] !== v) bad.push(`${q.skill} answer ${JSON.stringify(b)} vs ${v}`);
      if (v <= 0 || v > 1000000) bad.push(`${q.skill} value ${v}`);
      if (plainSpaceInNumber(q.prompt)) bad.push(`${q.skill}: ${q.prompt}`);
      if (bad.length > 5) break;
    }
    expect(bad).toEqual([]);
  });
  test('every word-problem generator sets calc', () => {
    for (const t of unit.topics) for (const g of t.gens) expect(g.make(createRng(1)).calc, `${t.id}:${g.name}`).toBeDefined();
  });
});

describe('diagnosis and lesson', () => {
  const first = (topic: string) => {
    const t = unit.topics.find(x => x.id === topic)!;
    return { ...t.gens[0].make(createRng(4)), skill: `${topic}:${t.gens[0].name}`, topic: t.id };
  };
  test('adding when the story needs subtracting is a wrong operation', () => {
    const q = first('odu');
    const [a, b] = q.calc!.nums;
    const d = diagnose(q, blanks(String(a + b)))!;
    expect(d.id).toBe('wrongOperation');
    expect(d.text).toContain(q.calc!.keyword);
  });
  test('a forgotten carry is named', () => {
    const q = { ...first('zbr'), calc: { nums: [4835, 2678], ops: ['+' as const], keyword: 'zajedno', facts: [], asks: 'x', answer: 'x' }, body: { kind: 'blanks' as const, parts: [null], answers: [7513] } };
    expect(diagnose(q, blanks('7413'))?.id).toBe('carry');
  });
  test('the lesson shows the written calculation', () => {
    const q = first('zbr');
    const L = buildLesson(q, blanks('1'), createRng(2));
    const hows = L.steps.filter(s => s.kind === 'how');
    expect(hows).toHaveLength(2);
    expect(hows.some(s => s.kind === 'how' && s.visual?.type === 'column')).toBe(true);
  });
});
