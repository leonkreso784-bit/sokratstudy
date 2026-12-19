import { expect, test } from 'vitest';
import { UNITS } from '../src/units';
import { createRng } from '../src/rng';
import { check, correctResponse } from '../src/check';

const SEEDS = 2000;
const MAX = 1000000;

test(`every generator is sane over ${SEEDS} seeds`, () => {
  let count = 0;
  const problems: string[] = [];
  const fail = (where: string, msg: string) => { if (problems.length < 20) problems.push(`${where}: ${msg}`); };

  for (const topic of UNITS.flatMap(u => u.topics)) {
    for (const g of [...topic.gens, ...topic.fixed]) {
      for (let seed = 1; seed <= SEEDS; seed++) {
        const where = `${topic.id}:${g.name}#${seed}`;
        const raw = g.make(createRng(seed));
        const q = { ...raw, skill: `${topic.id}:${g.name}`, topic: topic.id };
        const b = q.body;
        count++;
        const intOk = (n: number) => Number.isInteger(n) && n >= 0 && n <= MAX;

        if (b.kind === 'blanks') {
          if (!b.answers.every(intOk)) fail(where, `answer out of range ${b.answers}`);
          if (b.parts.filter(p => p === null).length !== b.answers.length) fail(where, 'blank count');
        }
        if (b.kind === 'pv' && !intOk(b.answer)) fail(where, `pv answer ${b.answer}`);
        if (b.kind === 'mc') {
          if (new Set(b.options).size !== b.options.length) fail(where, `dup options ${b.options}`);
          const tf = b.options.join('/') === 'Točno/Netočno';
          if ((b.options.length < 3 && !tf) || b.options.length > 4) fail(where, `options ${b.options.length}`);
          if (!(b.correct >= 0 && b.correct < b.options.length)) fail(where, 'correct index');
        }
        if (b.kind === 'tiles') {
          const pool = [...b.tiles];
          for (const w of b.answer) { const i = pool.indexOf(w); if (i < 0) { fail(where, `tile ${w} missing`); break; } pool.splice(i, 1); }
        }
        if (b.kind === 'order' && new Set(b.items).size !== b.items.length) fail(where, 'dup order items');
        if (q.visual?.type === 'numberLine') {
          const v = q.visual;
          if (v.arrowAt < 1 || v.arrowAt > 9) fail(where, `arrowAt ${v.arrowAt}`);
          if (v.start < 0 || v.start + 10 * v.step > MAX) fail(where, `line ${v.start}+10*${v.step}`);
        }
        if (!check(q, correctResponse(q))) fail(where, 'correctResponse not accepted');
        const texts = [q.prompt, q.solution.text, q.solution.tip ?? '', ...(b.kind === 'mc' ? b.options : [])];
        if (texts.some(t => /<\/?[a-z]|&[a-z]+;/i.test(t))) fail(where, 'HTML in text');
        if ([...texts, q.visual?.type === 'big' ? q.visual.text : ''].some(t => /undefined|NaN|Infinity|\[object/.test(t))) fail(where, 'undefined/NaN in text');
        if (texts.some(t => (t.match(/\*\*/g) ?? []).length % 2)) fail(where, 'unbalanced **');
        const shown = [...texts, q.visual?.type === 'big' ? q.visual.text : '', q.visual?.type === 'compare' ? q.visual.left + q.visual.right : '',
          ...(b.kind === 'blanks' ? b.parts.filter((p): p is string => p !== null) : [])];
        if (shown.some(t => /\d \d{3}(?!\d)/.test(t))) fail(where, `plain space inside a number: ${shown.find(t => /\d \d{3}(?!\d)/.test(t))}`);
      }
    }
  }
  expect(problems).toEqual([]);
  expect(count).toBeGreaterThan(40000);
}, 60000);
