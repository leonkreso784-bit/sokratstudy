// A mistake lesson (direction B): what went wrong, the right way on the kid's own number, a reminder, then "Sad ti!".
import type { Question, Response, Visual } from './question';
import type { Rng } from './rng';
import { createRng } from './rng';
import { UNITS } from './units';
import { columnCheck, correctText, responseText } from './check';
import { diagnose, rightNumber, type Diagnosis } from './diagnose';
import { reminderFor, type Reminder } from './theory';
import { digitsOf, fmt, parseNum, PLACE_NAMES, PLACE_VAL, PLACES, wordTokens, words } from './numbers';
import { unitsTerms } from './topics/common';
import { calcText, calcValue } from './topics/zadatci';
import { geoSteps } from './geo';
import { checkText, walk } from './written';

export type LessonVisual =
  | Visual
  | { type: 'pvCells'; n: number; highlightZeros: boolean }
  | { type: 'wordSplit'; left: string; right: string }
  | { type: 'column'; top: number; bottom: number; op: '+' | '-'; result: number };

export type LessonStep =
  | { kind: 'mistake'; prompt: string; visual?: Visual; your: string; correct: string; marks: number[]; diagnosis: Diagnosis | null;
      /** A task in columns: the column (right to left, 0 = units) of the first wrong digit, for the screen to highlight. */
      column?: number }
  | { kind: 'how'; label: string; title: string; text: string; visual?: LessonVisual }
  | { kind: 'reminder'; reminder: Reminder };

export interface Lesson { steps: LessonStep[]; tryIt: Question }

const THOUSAND = /^tisuć[aeu]$/;
const pad3 = (n: number) => String(n % 1000).padStart(3, '0');
const znamenaka = (k: number) => (k >= 2 && k <= 4 ? `${k} znamenke` : `${k} znamenaka`);
const mjesta = (k: number) => (k === 1 ? 'je 1\u00a0mjesto' : k >= 2 && k <= 4 ? `su ${k}\u00a0mjesta` : `je ${k}\u00a0mjesta`);
const pv = (n: number, highlightZeros = true): LessonVisual => ({ type: 'pvCells', n, highlightZeros });

/** "3 ST + 7 T" (or a plain number) back to its value. */
function termsValue(s: string): number | null {
  const plain = parseNum(s);
  if (plain !== null) return plain;
  let sum = 0;
  for (const t of s.split(' + ')) {
    const m = /^(\d+)\s(ST|DT|T|S|D|J)$/.exec(t.trim());
    if (!m) return null;
    sum += Number(m[1]) * PLACE_VAL[PLACES.indexOf(m[2] as (typeof PLACES)[number])];
  }
  return sum;
}

function wordSplit(n: number): { left: string; right: string } | null {
  const t = wordTokens(n);
  const k = t.findIndex(x => THOUSAND.test(x));
  return k < 0 ? null : { left: t.slice(0, k + 1).join(' '), right: t.slice(k + 1).join(' ') };
}

type How = { title: string; text: string; visual?: LessonVisual };

function wordsSteps(n: number, toWords: boolean): How[] {
  const s = wordSplit(n);
  if (!s) return [{ title: 'Pročitaj broj.', text: `${fmt(n)} = **${words(n)}**`, visual: pv(n) }];
  const split: How = {
    title: toWords ? 'Pročitaj svaki dio.' : 'Podijeli broj na dva dijela.',
    text: toWords
      ? `Tisuće (${Math.floor(n / 1000)}) čitaju se „${s.left}”${s.right ? `, a ostatak (${pad3(n)}) „${s.right}”` : ''}. Zajedno: **${words(n)}**.`
      : `Riječ „${wordTokens(n).find(x => THOUSAND.test(x))}” je granica. Lijevo su tisuće, desno je ostatak.`,
    visual: { type: 'wordSplit', ...s },
  };
  const table: How = {
    title: toWords ? 'Podijeli broj na tisuće i ostatak.' : 'Upiši u tablicu. Prazno mjesto dobiva 0.',
    text: toWords
      ? `Zadnje tri znamenke su ostatak (${pad3(n)}), a sve lijevo od njih su tisuće (${Math.floor(n / 1000)}).`
      : `„${s.left}” = ${fmt(Math.floor(n / 1000))}, „${s.right || 'ništa'}” = ${pad3(n)}. Zajedno: **${fmt(n)}**.`,
    visual: pv(n),
  };
  return toWords ? [table, split] : [split, table];
}

function compareSteps(q: Question): How[] | null {
  if (q.visual?.type !== 'compare') return null;
  const a = termsValue(q.visual.left), b = termsValue(q.visual.right);
  if (a === null || b === null) return null;
  const sym = a < b ? '<' : a > b ? '>' : '=';
  const out: How[] = [];
  if (parseNum(q.visual.right) === null) out.push({ title: 'Pretvori rastav u broj.', text: `${q.visual.right} = **${fmt(b)}**`, visual: pv(b) });
  const la = String(a).length, lb = String(b).length;
  const da = digitsOf(a), db = digitsOf(b), i = da.findIndex((x, j) => x !== db[j]);
  const fromLeft: How = i < 0
    ? { title: 'Usporedi s lijeva.', text: `Sve znamenke su iste, pa je ${fmt(a)} **=** ${fmt(b)}.` }
    : { title: 'Usporedi s lijeva.', text: `${la === lb ? `Oba broja imaju ${znamenaka(la)}. ` : ''}Prvo mjesto na kojem se razlikuju je **${PLACES[i]}**: ${da[i]} ${sym} ${db[i]}. Zato je ${fmt(a)} **${sym}** ${fmt(b)}.` };
  if (la !== lb) out.push({
    title: 'Prvo prebroji znamenke.',
    text: `${fmt(a)} ima ${znamenaka(la)}, a ${fmt(b)} ima ${znamenaka(lb)}. Više znamenaka ima ${fmt(Math.max(a, b))}, pa je on veći: ${fmt(a)} **${sym}** ${fmt(b)}.`,
  });
  else if (out.length) out.push(fromLeft);
  else out.push({ title: 'Prvo prebroji znamenke.', text: `${fmt(a)} ima ${znamenaka(la)}, a ${fmt(b)} ima ${znamenaka(lb)}. Jednako je, pa se gleda dalje.` }, fromLeft);
  return out;
}

/** 1–2 steps that solve the task on the kid's own number. */
export function howSteps(q: Question): LessonStep[] {
  const name = q.skill.split(':')[1] ?? '';
  const n = rightNumber(q) ?? q.n ?? null;
  const b = q.body;
  let hs: How[] | null = null;

  if (q.calc) {
    const c = q.calc;
    const doing = c.ops.length > 1 ? 'računa u dva koraka' : c.ops[0] === '+' ? '**zbraja**' : '**oduzima**';
    const know: How = {
      title: 'Što znamo, a što se traži?',
      text: `Znamo: ${c.facts.join('; ')}.\nTraži se: ${c.asks}.\nPazi na „${c.keyword}”: ovdje se ${doing}.`,
      ...(q.visual?.type === 'triangle' ? { visual: q.visual } : {}),
    };
    let calcStep: How;
    if (c.ops.length === 1) {
      const v = calcValue(c);
      calcStep = { title: 'Izračunaj pisano.', text: `${calcText(c)} = **${fmt(v)}**\n${c.answer}`, visual: { type: 'column', top: c.nums[0], bottom: c.nums[1], op: c.ops[0], result: v } };
    } else {
      const mid = calcValue({ ...c, nums: c.nums.slice(0, 2), ops: c.ops.slice(0, 1) });
      const v = calcValue(c);
      const s2 = { ...c, nums: [mid, c.nums[2]], ops: c.ops.slice(1, 2) };
      calcStep = {
        title: 'Izračunaj korak po korak.',
        text: `1. korak: ${calcText({ ...c, nums: c.nums.slice(0, 2), ops: c.ops.slice(0, 1) })} = ${fmt(mid)}\n2. korak: ${calcText(s2)} = **${fmt(v)}**\n${c.answer}`,
        visual: { type: 'column', top: mid, bottom: c.nums[2], op: c.ops[1], result: v },
      };
    }
    hs = [know, calcStep];
  }

  if (!hs && q.written) {
    const { op, a, b: bb } = q.written, v = op === '+' ? a + bb : a - bb;
    hs = [
      {
        title: `Potpiši brojeve i ${op === '+' ? 'zbrajaj' : 'oduzimaj'} zdesna.`,
        text: `Jedinice idu ispod jedinica, desetice ispod desetica.\n${walk(op, a, bb).join('\n')}`,
      },
      {
        title: 'Pročitaj rezultat i provjeri.',
        text: `${fmt(a)} ${op === '+' ? '+' : '−'} ${fmt(bb)} = **${fmt(v)}**\nProvjera: ${checkText(op, a, bb)}.`,
        visual: { type: 'column', top: a, bottom: bb, op, result: v },
      },
    ];
  }

  hs ??= geoSteps(q);

  if (hs) { /* word problem, written calculation or geometry, done above */ }
  else if (q.visual?.type === 'dataTable' && q.look !== undefined) hs = [
    { title: 'Nađi pravi redak.', text: `Traži se podatak za „${q.visual.rows[q.look].label}”.`, visual: { ...q.visual, mark: q.look } },
    { title: 'Pročitaj broj u tom retku.', text: q.solution.text },
  ];
  else if (q.visual?.type === 'bars' && q.look !== undefined) hs = [
    { title: 'Koliko vrijedi jedan razmak?', text: `Od 0 do ${fmt(2 * q.visual.step)} su 2 razmaka, pa jedan razmak vrijedi **${fmt(q.visual.step)}**.` },
    { title: 'Pogledaj gdje završava stupac.', text: q.solution.text, visual: { ...q.visual, mark: q.look } },
  ];
  else if (q.visual?.type === 'bag') hs = [{ title: 'Prebroji kuglice svake boje.', text: q.solution.text, visual: q.visual }];
  else if (q.topic === 'rijeci' && n !== null) hs = wordsSteps(n, name === 'numToTiles' || name === 'pickWords');
  else if (q.topic === 'dek' && n !== null && name !== 'decompose' && name !== 'fillUnits')
    hs = [
      { title: 'Upiši svaku jedinicu na njezino mjesto.', text: `${unitsTerms(n).join(' + ')}. Gdje nema ničega, piše se **0**.`, visual: pv(n) },
      { title: 'Pročitaj broj.', text: `Iz tablice: **${fmt(n)}**.` },
    ];
  else if (q.topic === 'dek' && q.n !== undefined)
    hs = [
      { title: 'Pogledaj gdje je koja znamenka.', text: 'Svaka znamenka koja nije 0 daje jedan dio rastava.', visual: pv(q.n) },
      { title: 'Zapiši dijelove.', text: `${fmt(q.n)} = **${unitsTerms(q.n).join(' + ')}**` },
    ];
  else if (name === 'digitValue' && q.n !== undefined && n !== null) {
    const i = PLACE_VAL.findIndex(v => n % v === 0 && n / v < 10), dg = n / PLACE_VAL[i];
    hs = [
      { title: `Nađi znamenku ${dg} u tablici.`, text: `Stoji na mjestu **${PLACE_NAMES[i]}** (${PLACES[i]}).`, visual: pv(q.n, false) },
      { title: 'Dodaj nule za mjesta desno od nje.', text: `Desno od nje ${mjesta(5 - i)}, pa ${dg} vrijedi **${fmt(n)}**.` },
    ];
  } else if (name === 'digitAtPlace' && q.n !== undefined && n !== null) {
    const i = PLACE_NAMES.findIndex(p => q.prompt.includes(`**${p}**`));
    if (i >= 0) hs = [
      { title: `Nađi mjesto ${PLACE_NAMES[i]}.`, text: `To je **${PLACES[i]}**, ${6 - i}. mjesto zdesna.`, visual: pv(q.n, false) },
      { title: 'Pročitaj znamenku.', text: `Na mjestu ${PLACES[i]} je **${n}**.` },
    ];
  } else if (q.topic === 'usp' && b.kind === 'mc' && b.layout === 'cmp') hs = compareSteps(q);
  else if (q.visual?.type === 'numberLine') {
    const v = q.visual;
    hs = [
      { title: 'Koliko vrijedi jedan razmak?', text: `Od ${fmt(v.start)} do ${fmt(v.start + 10 * v.step)} je 10 razmaka, pa je jedan razmak **${fmt(v.step)}**.`, visual: v },
      { title: 'Broji korake do strelice.', text: q.solution.text },
    ];
  } else if (name === 'neighbours' && b.kind === 'blanks') {
    const m = b.answers[0] + 1;
    hs = [
      { title: 'Prethodnik je za 1 manji.', text: `${fmt(m)} − 1 = **${fmt(m - 1)}**` },
      { title: 'Sljedbenik je za 1 veći.', text: `${fmt(m)} + 1 = **${fmt(m + 1)}**` },
    ];
  } else if ((name === 'sequence' || name === 'countBack') && b.kind === 'blanks') {
    const step = b.answers[1] - b.answers[0];
    hs = [
      { title: 'Nađi korak.', text: `Razlika susjednih brojeva je **${fmt(Math.abs(step))}**${step < 0 ? ', a niz ide unatrag' : ''}.` },
      { title: 'Nastavi niz korak po korak.', text: q.solution.text },
    ];
  }

  if (!hs) {
    const t = q.solution.pvTable;
    hs = [{ title: q.variant !== undefined ? 'Zapamti.' : 'Ovako se rješava.', text: q.solution.text, ...(t ? { visual: pv(t.n, t.highlightZeros) } : {}) }];
  }
  return hs.map((h, i) => ({ kind: 'how', label: `Pravi način · korak ${i + 1} od ${hs!.length}`, ...h }));
}

const sameTask = (a: Question, b: Omit<Question, 'skill' | 'topic'>) =>
  (a.n !== undefined && a.n === b.n) || (a.variant !== undefined && a.variant === b.variant) || JSON.stringify([a.body, a.visual]) === JSON.stringify([b.body, b.visual]);

/** A fresh task of the same kind, never the exact one the kid just got wrong. */
export function similar(q: Question, rng: Rng): Question {
  const topic = UNITS.flatMap(u => u.topics).find(t => t.id === q.topic);
  if (!topic) throw new Error(`unknown topic ${q.topic}`);
  const name = q.skill.split(':')[1] ?? '';
  let g = topic.gens.find(x => x.name === name);
  if (!g) {
    g = topic.gens.find(x => {
      const m = x.make(createRng(1));
      return m.body.kind === q.body.kind && m.prompt === q.prompt;
    }) ?? topic.gens[0];
  }
  let m = g.make(rng);
  for (let i = 0; i < 30 && sameTask(q, m); i++) m = g.make(rng);
  return { ...m, skill: `${topic.id}:${g.name}`, topic: topic.id };
}

export function buildLesson(q: Question, r: Response, rng: Rng): Lesson {
  const diagnosis = diagnose(q, r);
  const column = diagnosis?.column ?? (q.body.kind === 'column' ? columnCheck(q, r).firstWrong : -1);
  return {
    steps: [
      { kind: 'mistake', prompt: q.prompt, ...(q.visual ? { visual: q.visual } : {}), your: responseText(q, r), correct: correctText(q), marks: diagnosis?.marks ?? [], diagnosis, ...(column >= 0 ? { column } : {}) },
      ...howSteps(q),
      { kind: 'reminder', reminder: reminderFor(q.skill) },
    ],
    tryIt: similar(q, rng),
  };
}
