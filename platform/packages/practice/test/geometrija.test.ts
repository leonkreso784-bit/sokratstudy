// Unit "Kut, krug i trokut": every answer is worked out again from the picture's coordinates and the text, with code that shares
// nothing with the generators.
import { describe, expect, test } from 'vitest';
import { UNITS } from '../src/units';
import { createRng } from '../src/rng';
import { diagnose } from '../src/diagnose';
import { buildLesson } from '../src/lesson';
import { geoText } from '../src/geo';
import type { Question } from '../src/question';
import { asQ } from './helpers';

const unit = UNITS.find(u => u.id === 'kut-krug-trokut')!;
const SEEDS = 1200;
const norm = (s: string) => s.replace(/\*\*/g, '');
const nums = (s: string) => (norm(s).match(/\d+/g) ?? []).map(Number);
type P = { x: number; y: number };

function each(topic: string, f: (q: Question, name: string) => string | null | undefined) {
  const bad: string[] = [];
  for (const g of unit.topics.find(t => t.id === topic)!.gens) for (let s = 1; s <= SEEDS; s++) {
    const q = asQ(topic, g.name, g.make(createRng(s)));
    const r = f(q, g.name);
    if (r && bad.length < 8) bad.push(`${topic}:${g.name}#${s} ${r} | ${q.prompt}`);
  }
  expect(bad).toEqual([]);
}
const picked = (q: Question) => (q.body.kind === 'mc' ? q.body.options[q.body.correct] : q.body.kind === 'blanks' ? String(q.body.answers[0]) : '');
/** Is p between the two rays? By cross products, so nothing is shared with the angle arithmetic of the engine. */
const between = (deg: number, rot: number, p: P) => {
  const ray = (d: number) => ({ x: Math.cos(d * Math.PI / 180), y: Math.sin(d * Math.PI / 180) }), cross = (a: P, b: P) => a.x * b.y - a.y * b.x;
  return cross(ray(rot), p) > 0 && cross(p, ray(rot + deg)) > 0;
};
const word = (deg: number) => (deg < 90 ? 'šiljasti' : deg > 90 ? 'tupi' : 'pravi');
const FACTS: Record<string, string[]> = {
  Točno: ['Tupi kut je veći od pravog kuta.', 'Šiljasti kut je manji od pravog kuta.', 'Svi pravi kutovi jednako su veliki.', 'Kut ima jedan vrh i dva kraka.',
    'Sve točke kružnice jednako su udaljene od središta.', 'Središte pripada krugu.', 'Svi polumjeri iste kružnice jednako su dugi.', 'Krug s duljim polumjerom je veći.',
    'Trokut ima 3 vrha, 3 stranice i 3 kuta.', 'Svaka stranica trokuta spaja dva vrha.', 'Stranica a nalazi se nasuprot vrhu A.', 'Stranica b spaja vrhove A i C.'],
  Netočno: ['Šiljasti kut je veći od tupog kuta.', 'Pravi kut je veći od tupog kuta.', 'Kut s dulje nacrtanim krakovima uvijek je veći.', 'Kut ima dva vrha i jedan krak.',
    'Središte pripada kružnici.', 'Krug i kružnica su isto.', 'Polumjer ide s jednog kraja kruga na drugi.', 'Točka izvan kružnice pripada krugu.',
    'Stranica c spaja vrhove A i C.', 'Stranica a dodiruje vrh A.', 'Vrhove trokuta označavamo malim slovima.', 'Stranica trokuta spaja tri vrha.'],
};
const verdict = (q: Question) => (q.visual?.type === 'big' && FACTS[picked(q)].includes(q.visual.text) ? null : 'verdict');

test('kut: kinds, order and points follow from the drawn angle', () => each('kut', (q, name) => {
  if (name === 'verdict') return verdict(q);
  const v = q.visual;
  if (v?.type !== 'angles') return 'no angles';
  if (v.angles.some(a => a.deg !== 90 && Math.abs(a.deg - 90) < 15 && name !== 'inside' && name !== 'parts' && name !== 'order')) return 'too close to a right angle';
  if (name === 'kind') return picked(q).toLowerCase() === `${word(v.angles[0].deg)} kut` ? null : 'kind';
  if (name === 'pick') return v.angles.filter(a => norm(q.prompt).includes(word(a.deg))).length === 1 && norm(q.prompt).includes(word(v.angles[Number(picked(q).slice(4)) - 1].deg)) ? null : 'pick';
  if (name === 'order') {
    const d = q.body.kind === 'tiles' ? q.body.answer.map(x => v.angles[Number(x.slice(4)) - 1].deg) : [];
    return d.length === 3 && d[1] - d[0] >= 30 && d[2] - d[1] >= 30 && d[2] <= 170 ? null : `order ${d}`;
  }
  if (name === 'inside') {
    const ins = v.points!.filter(p => between(v.angles[0].deg, v.angles[0].rot, p));
    return ins.length === 1 && ins[0].label === picked(q) ? null : 'inside';
  }
  return v.names && picked(q) === (/točka V/.test(norm(q.prompt)) ? 'Vrh kuta' : 'Krak kuta') ? null : 'parts';
}));

test('kru: discs, lines and distances follow from the points', () => each('kru', (q, name) => {
  if (name === 'verdict') return verdict(q);
  const v = q.visual;
  if (v?.type !== 'circle') return 'no circle';
  const d = (v.points ?? []).map(p => Math.hypot(p.x, p.y)), a = picked(q);
  if (name === 'discOrLine') return a === (v.fill ? 'Krug' : 'Kružnica') ? null : 'disc';
  if (name === 'parts') return a === (/točka S/.test(norm(q.prompt)) ? 'Središte' : 'Polumjer') && Math.abs(d[0] - 1) < 1e-9 ? null : 'parts';
  if (name === 'pointOn') return d.filter(x => Math.abs(x - 1) < 1e-9).length === 1 && Math.abs(d['ABC'.indexOf(a)] - 1) < 1e-9 && d.every(x => Math.abs(x - 1) < 1e-9 || Math.abs(x - 1) > 0.25) ? null : 'on';
  if (name === 'belongs') return a === (Math.abs(d[0] - 1) < 1e-9 ? 'I krugu i kružnici' : d[0] < 1 ? 'Samo krugu' : 'Ni krugu ni kružnici') ? null : 'belongs';
  if (name === 'radiusGrid') return Number(a) === v.radius && v.radius! >= 2 ? null : 'radius';
  return Number(a) === nums(q.prompt)[0] && d.every(x => Math.abs(x - 1) < 1e-9) ? null : 'distance';
}));

const dist = (p: number[], q: number[]) => Math.hypot(p[0] - q[0], p[1] - q[1]);
/** Side lengths a, b, c of the drawn triangle, and its angles by the law of cosines. */
function drawn(pts: [number, number][]) {
  const [A, B, C] = pts, s = [dist(B, C), dist(A, C), dist(A, B)];
  const ang = (x: number, y: number, z: number) => Math.acos((y * y + z * z - x * x) / (2 * y * z)) * 180 / Math.PI;
  return { s, angles: [ang(s[0], s[1], s[2]), ang(s[1], s[0], s[2]), ang(s[2], s[0], s[1])] };
}
test('tro: sides, vertices and angles follow from the corners', () => each('tro', (q, name) => {
  if (name === 'verdict') return verdict(q);
  const v = q.visual, a = picked(q), p = norm(q.prompt);
  if (v?.type !== 'triangle') return 'no triangle';
  const { angles } = drawn(v.pts);
  if (angles.some(x => x < 29)) return `thin ${angles}`;
  const [A, B, C] = v.pts;
  if ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) <= 0) return 'not counterclockwise';
  if (name === 'parts') return a === { vertex: 'Vrh', side: 'Stranica', angle: 'Kut' }[v.mark!.part] ? null : 'part';
  if (name === 'opposite') return !v.sides && a === p.match(/vrhu ([ABC])/)![1].toLowerCase() ? null : 'opposite';
  if (name === 'oppositeVertex') return a === p.match(/stranici ([abc])/)![1].toUpperCase() ? null : 'oppositeVertex';
  if (name === 'joins') return !p.match(/vrhove (.) i (.)/)!.slice(1).includes(a.toUpperCase()) ? null : 'joins';
  const i = 'ABC'.indexOf(a), want = /pravi/.test(p) ? (x: number) => Math.abs(x - 90) < 1 : (x: number) => x > 105;
  return want(angles[i]) && angles.filter(want).length === 1 && angles.every((x, j) => j === i || x < 75) ? null : `angleAt ${angles}`;
}));

test('ops: the perimeter adds up, and the picture has the same proportions as the numbers', () => each('ops', (q, name) => {
  const a = Number(picked(q)), v = q.visual;
  if (name === 'formula') return ['a + b + c'].includes(picked(q)) || /^Od opsega oduzmi [abc], pa oduzmi i [abc]\.$/.test(picked(q)) ? null : 'formula';
  if (name === 'story') {
    const s = nums(q.prompt);
    return s.length === 3 && s[0] + s[1] + s[2] === a && 2 * Math.max(...s) < a ? null : `story ${s}`;
  }
  if (v?.type !== 'triangle' || !v.sides) return 'no triangle';
  const s = v.sides.map(x => (/\?/.test(x) ? a : nums(x)[0])), total = s[0] + s[1] + s[2];
  if (name === 'missing' ? total !== nums(q.prompt)[0] || v.sides.filter(x => /\?/.test(x)).length !== 1 : total !== a) return 'sum';
  const real = drawn(v.pts).s, k = real[0] / s[0];
  return real.every((x, i) => Math.abs(x / s[i] / k - 1) < 0.02) ? null : `scale ${real} ${s}`;
}));

describe('mistakes are named', () => {
  const make = (topic: string, name: string, ok: (q: Question) => boolean = () => true) => {
    const g = unit.topics.find(t => t.id === topic)!.gens.find(x => x.name === name)!;
    for (let s = 1; ; s++) { const q = asQ(topic, name, g.make(createRng(s))); if (ok(q)) return q; }
  };
  const blank = (q: Question, n: number) => diagnose(q, { kind: 'blanks', values: [String(n)] })?.id;
  test('the whole circle measured, a side left out', () => {
    const r = make('kru', 'radiusGrid');
    expect(blank(r, 2 * r.n!)).toBe('acrossCircle');
    const p = make('ops', 'sum'), [a, b, c] = p.calc!.nums;
    expect(blank(p, a + b)).toBe('missingSide');
    expect(blank(p, a + b + c)).toBeUndefined();
    const m = make('ops', 'missing');
    expect(blank(m, m.calc!.nums[0] - m.calc!.nums[1])).toBe('missingSide');
    const e = make('ops', 'equal');
    expect(blank(e, 2 * e.calc!.nums[0])).toBe('missingSide');
  });
  test('every wrong choice on a picture gets a named mistake, and no right one does', () => {
    for (const [t, n] of [['kut', 'kind'], ['kut', 'pick'], ['kut', 'inside'], ['kru', 'discOrLine'], ['kru', 'pointOn'], ['tro', 'opposite'], ['tro', 'joins']]) {
      const q = make(t, n);
      if (q.body.kind !== 'mc') throw new Error('shape');
      for (let i = 0; i < q.body.options.length; i++) {
        const d = diagnose(q, { kind: 'mc', choice: i });
        expect(d === null, `${t}:${n} ${i}`).toBe(i === q.body.correct);
      }
    }
  });
  test('the lesson of a triangle task highlights the right side', () => {
    const q = make('tro', 'opposite');
    if (q.body.kind !== 'mc') throw new Error('shape');
    const c = q.body.correct, L = buildLesson(q, { kind: 'mc', choice: (c + 1) % 3 }, createRng(1));
    expect(L.steps.some(s => s.kind === 'how' && s.visual?.type === 'triangle' && s.visual.mark?.part === 'side' && s.visual.mark.i === c)).toBe(true);
  });
});

test('texts: no dashes, capital letters, and a description for every picture', () => {
  for (const t of unit.topics) each(t.id, q => {
    const s = [q.prompt, q.solution.text, q.solution.tip ?? ''], v = q.visual;
    if (s.some(x => /[–—]/.test(x)) || /^[a-zčćžšđ]/.test(norm(q.prompt))) return 'text';
    return v && v.type !== 'big' && ('angles' in v || v.type === 'circle' || v.type === 'triangle') && !/undefined|NaN/.test(geoText(v)) && geoText(v).length > 8 ? null : v && v.type !== 'big' ? 'description' : null;
  });
});
