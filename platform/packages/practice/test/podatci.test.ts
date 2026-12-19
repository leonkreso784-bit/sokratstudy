// Unit "Podatci i vjerojatnost": the answer is worked out again from what the pupil SEES (picture and text), with code that
// shares nothing with the generators.
import { describe, expect, test } from 'vitest';
import { UNITS } from '../src/units';
import { createRng } from '../src/rng';
import { diagnose } from '../src/diagnose';
import { buildLesson } from '../src/lesson';
import type { Question } from '../src/question';
import { asQ } from './helpers';

/** Every event on a die and how many of its six faces fit it, counted by hand. */
const DIE: [string, number][] = [
  ['broj manji od 7', 6], ['broj veći od 0', 6], ['jednoznamenkasti broj', 6], ['broj veći od 6', 0], ['broj 7', 0], ['broj 0', 0], ['dvoznamenkasti broj', 0],
  ['paran broj', 3], ['neparan broj', 3], ['broj 6', 1], ['broj 1', 1], ['broj veći od 4', 2], ['broj manji od 3', 2], ['broj veći od 1', 5], ['broj manji od 5', 4],
];
const unit = UNITS.find(u => u.id === 'podatci-i-vjerojatnost')!;
const SEEDS = 1500;
const num = (s: string) => Number(s.replace(/\D/g, ''));
const norm = (s: string) => s.replace(/\*\*/g, '');

function each(topic: string, f: (q: Question, where: string) => string | null | undefined) {
  const bad: string[] = [];
  for (const g of unit.topics.find(t => t.id === topic)!.gens) for (let s = 1; s <= SEEDS; s++) {
    const q = asQ(topic, g.name, g.make(createRng(s)));
    const r = f(q, g.name);
    if (r && bad.length < 8) bad.push(`${topic}:${g.name}#${s} ${r} | ${q.prompt}`);
  }
  expect(bad).toEqual([]);
}
/** How each label looks inside a sentence. */
const STEM: Record<string, RegExp> = {
  rujan: /rujnu/i, listopad: /listopadu/i, studeni: /studenome/i, prosinac: /prosincu/i, siječanj: /siječnju/i,
  ožujak: /ožujku/i, travanj: /travnju/i, svibanj: /svibnju/i, lipanj: /lipnju/i, srpanj: /srpnju/i,
  nogomet: /nogomet/i, košarka: /košarku/i, rukomet: /rukomet/i, plivanje: /plivanje/i, atletika: /atletiku/i,
  hrast: /hrastova/i, bor: /\bborova/i, lipa: /\blipa\b/i, javor: /javora/i, kesten: /kestena/i,
  jabuke: /jabuka/i, kruške: /krušaka/i, naranče: /naranči/i, banane: /banana/i, šljive: /šljiva/i,
};
function rowsOf(q: Question): { label: string; value: number | null }[] {
  if (q.visual?.type === 'dataTable') return q.visual.rows;
  if (q.visual?.type === 'bars') return q.visual.bars;
  throw new Error('no data');
}
/** The rows a sentence mentions, in the order they are mentioned. */
const named = (q: Question, s: string) => rowsOf(q).map(r => ({ ...r, at: norm(s).search(STEM[r.label]) })).filter(r => r.at >= 0).sort((a, b) => a.at - b.at);

describe('tables and charts', () => {
  for (const topic of ['tab', 'gra']) test(`${topic}: every answer follows from the picture`, () => each(topic, (q, name) => {
    const rows = rowsOf(q), b = q.body;
    if (new Set(rows.map(r => r.value)).size !== rows.length) return 'tie in the data';
    if (b.kind === 'blanks') {
      const a = b.answers[0], m = named(q, q.prompt);
      if (name === 'read' || name === 'readHalf') return m.length === 1 && m[0].value === a ? null : `read ${a}`;
      if (name === 'diff') return m.length === 2 && m[0].value! - m[1].value! === a && a > 0 ? null : `diff ${a}`;
      if (name === 'both') return m.length === 2 && m[0].value! + m[1].value! === a ? null : `both ${a}`;
      if (name === 'missing') return rows.filter(r => r.value === null).length === 1 && rows.reduce((s, r) => s + (r.value ?? a), 0) === num(q.prompt) ? null : `missing ${a}`;
      if (name === 'scale') return q.visual?.type === 'bars' && q.visual.step === a ? null : `scale ${a}`;
      return 'unknown generator';
    }
    if (b.kind === 'tiles') {
      const v = b.answer.map(l => rows.find(r => r.label === l)!.value!);
      return v.length === rows.length && v.every((x, i) => i === 0 || v[i - 1] > x) ? null : 'rank';
    }
    if (b.kind === 'mc' && name === 'extreme') {
      const want = (/najviše/.test(q.prompt) ? Math.max : Math.min)(...rows.map(r => r.value!));
      return rows.find(r => r.label === b.options[b.correct])!.value === want ? null : 'extreme';
    }
    if (b.kind === 'mc' && name === 'sentence') {
      const truth = b.options.map(o => { const [x, y] = named(q, o); return x.value! > y.value!; });
      return truth.filter(Boolean).length === 1 && truth[b.correct] ? null : `sentence ${b.options}`;
    }
    return 'unknown shape';
  }));

  test('a bar always ends on a line or halfway, inside the axis', () => each('gra', q => {
    const v = q.visual;
    if (v?.type !== 'bars') return 'no chart';
    return v.bars.every(x => x.value > 0 && x.value <= v.step * v.steps && Number.isInteger((2 * x.value) / v.step)) ? null : 'bar height';
  }));
});

const COLOR: [string, RegExp][] = [['crvena', /crven/i], ['plava', /plav/i], ['zelena', /zelen/i], ['žuta', /žut/i]];
const colorsIn = (s: string) => COLOR.filter(([, r]) => r.test(s)).map(([c]) => c);
const count = (q: Question, c: string) => (q.visual?.type === 'bag' ? q.visual.balls.find(x => x.color === c)?.count ?? 0 : -1);
const faces = (s: string) => {
  const hit = DIE.filter(([e]) => norm(s) === `Past će ${e}.`);
  if (hit.length !== 1) throw new Error(`event? ${s}`);
  return hit[0][1];
};

describe('chance', () => {
  test('vje: certain, possible and impossible are recounted', () => each('vje', (q, name) => {
    const b = q.body;
    if (b.kind !== 'mc') return 'shape';
    if (name === 'bag') {
      const wanted = colorsIn(q.prompt), v = q.visual;
      if (v?.type !== 'bag') return 'no bag';
      const hit = wanted.reduce((s, c) => s + count(q, c), 0), all = v.balls.reduce((s, x) => s + x.count, 0);
      return b.correct === (hit === all ? 0 : hit === 0 ? 2 : 1) ? null : 'class';
    }
    if (name === 'die') { const k = q.visual?.type === 'big' ? faces(q.visual.text) : -1; return b.correct === (k === 6 ? 0 : k === 0 ? 2 : 1) ? null : 'class'; }
    if (name === 'pickEvent') {
      const want = /siguran/.test(q.prompt) ? 6 : 0;
      const ks = b.options.map(faces);
      return ks[b.correct] === want && ks.filter(k => k === want).length === 1 ? null : `pick ${ks}`;
    }
    return null;   // life: hand-written, read by a person
  }));
  test('vrj: the likelier one has more', () => each('vrj', (q, name) => {
    const b = q.body;
    if (name === 'addBalls') {
      const add = /Koliko \*\*(\S+)\*\*/.exec(q.prompt)![1];
      const c = colorsIn(add)[0], o = colorsIn(q.prompt).find(x => x !== c)!;
      return b.kind === 'blanks' && count(q, c) + b.answers[0] === count(q, o) ? null : 'add';
    }
    if (b.kind !== 'mc') return 'shape';
    if (name === 'mostLikely' || name === 'leastLikely') {
      const ns = b.options.map(o => count(q, colorsIn(o)[0])), want = (name === 'mostLikely' ? Math.max : Math.min)(...ns);
      return ns[b.correct] === want && ns.filter(n => n === want).length === 1 ? null : `extreme ${ns}`;
    }
    const ns = b.options.slice(0, 2).map(o => (name === 'compareDie' ? faces(o) : count(q, colorsIn(o)[0])));
    return b.correct === (ns[0] > ns[1] ? 0 : ns[0] < ns[1] ? 1 : 2) ? null : `compare ${ns}`;
  }));
  test('all three classes and the "equally likely" answer really come up', () => {
    const seen = new Set<string>();
    for (const t of ['vje', 'vrj']) each(t, (q, name) => { if (q.body.kind === 'mc') seen.add(`${name}${q.body.correct}`); return null; });
    for (const g of ['bag', 'die', 'life', 'compareBag', 'compareDie']) for (const i of [0, 1, 2]) expect(seen).toContain(`${g}${i}`);
  });
});

describe('mistakes are named', () => {
  const q: Question = {
    skill: 'gra:read', topic: 'gra', n: 30, look: 1, prompt: 'x', body: { kind: 'blanks', parts: [null], answers: [30] }, solution: { text: 'x' },
    visual: { type: 'bars', title: 't', step: 10, steps: 6, bars: [{ label: 'bor', value: 50 }, { label: 'lipa', value: 30 }, { label: 'hrast', value: 10 }] },
  };
  const id = (v: string, x = q) => diagnose(x, { kind: 'blanks', values: [v] })?.id;
  test('another bar, gaps counted as ones, the next line', () => {
    expect(id('50')).toBe('otherRow');
    expect(id('3')).toBe('countedGaps');
    expect(id('40')).toBe('betweenLines');
    expect(id('30')).toBeUndefined();
  });
  test('adding in "how many more" is the wrong operation, and the lesson says subtract', () => {
    const g = unit.topics[0].gens.find(x => x.name === 'diff')!, d = asQ('tab', 'diff', g.make(createRng(5))), [a, b] = d.calc!.nums;
    const L = buildLesson(d, { kind: 'blanks', values: [String(a + b)] }, createRng(1));
    expect(L.steps[0]).toMatchObject({ diagnosis: { id: 'wrongOperation' } });
    expect(JSON.stringify(L.steps)).toContain('**oduzima**');
  });
  test('the lesson of a reading task highlights the right row', () => {
    const L = buildLesson(q, { kind: 'blanks', values: ['50'] }, createRng(1));
    expect(L.steps.some(s => s.kind === 'how' && s.visual?.type === 'bars' && s.visual.mark === 1)).toBe(true);
  });
});
test('no dashes, every sentence starts with a capital letter', () => {
  for (const t of unit.topics) each(t.id, q => {
    const s = [q.prompt, q.solution.text, q.solution.tip ?? '', ...(q.body.kind === 'mc' && q.body.layout === 'wide' ? q.body.options : [])];
    return s.some(x => /[–—]/.test(x)) ? 'dash' : /^[a-zčćžšđ]/.test(norm(q.prompt)) ? 'capital' : null;
  });
});
