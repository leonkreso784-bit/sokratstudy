// Podatci (MAT OŠ E.4.1): reading tables and bar charts. The data are invented and drawn at random; every answer is
// computed from the same numbers the picture shows.
import type { BarsVisual, Calc, TableVisual } from '../question';
import { fmt } from '../numbers';
import { pick, rnd, shuffle, type Rng } from '../rng';
import { gen, one, sol, type Made, type Topic } from './common';
import { calcText, calcValue } from './zadatci';

/** One story around a small set of data. `items`: the label in the picture and its form inside a sentence. */
interface Theme {
  title: string;
  head: [string, string];
  items: [label: string, form: string][];
  read(f: string): string;
  most(word: string): string;
  diff(a: string, b: string): string;
  both(a: string, b: string): string;
  more(a: string, b: string): string;
  bothWord: string;
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const THEMES: Theme[] = [
  {
    title: 'Posjetitelji muzeja', head: ['Mjesec', 'Broj posjetitelja'], bothWord: 'zajedno',
    items: [['rujan', 'u rujnu'], ['listopad', 'u listopadu'], ['studeni', 'u studenome'], ['prosinac', 'u prosincu'], ['siječanj', 'u siječnju']],
    read: f => `Koliko je posjetitelja bilo **${f}**?`,
    most: w => `U kojem je mjesecu bilo **${w}** posjetitelja?`,
    diff: (a, b) => `Koliko je **više** posjetitelja bilo ${a} nego ${b}?`,
    both: (a, b) => `Koliko je posjetitelja bilo ${a} i ${b} **zajedno**?`,
    more: (a, b) => `${cap(a)} je bilo više posjetitelja nego ${b}.`,
  },
  {
    title: 'Posuđene knjige', head: ['Mjesec', 'Broj knjiga'], bothWord: 'zajedno',
    items: [['ožujak', 'u ožujku'], ['travanj', 'u travnju'], ['svibanj', 'u svibnju'], ['lipanj', 'u lipnju'], ['srpanj', 'u srpnju']],
    read: f => `Koliko je knjiga posuđeno **${f}**?`,
    most: w => `U kojem je mjesecu posuđeno **${w}** knjiga?`,
    diff: (a, b) => `Koliko je **više** knjiga posuđeno ${a} nego ${b}?`,
    both: (a, b) => `Koliko je knjiga posuđeno ${a} i ${b} **zajedno**?`,
    more: (a, b) => `${cap(a)} je posuđeno više knjiga nego ${b}.`,
  },
  {
    title: 'Omiljeni sport učenika', head: ['Sport', 'Broj učenika'], bothWord: 'ukupno',
    items: [['nogomet', 'nogomet'], ['košarka', 'košarku'], ['rukomet', 'rukomet'], ['plivanje', 'plivanje'], ['atletika', 'atletiku']],
    read: f => `Koliko je učenika odabralo **${f}**?`,
    most: w => `Koji je sport odabralo **${w}** učenika?`,
    diff: (a, b) => `Koliko je **više** učenika odabralo ${a} nego ${b}?`,
    both: (a, b) => `Svaki je učenik odabrao jedan sport. Koliko je učenika **ukupno** odabralo ${a} ili ${b}?`,
    more: (a, b) => `Više je učenika odabralo ${a} nego ${b}.`,
  },
  {
    title: 'Posađena stabla', head: ['Vrsta', 'Broj stabala'], bothWord: 'zajedno',
    items: [['hrast', 'hrastova'], ['bor', 'borova'], ['lipa', 'lipa'], ['javor', 'javora'], ['kesten', 'kestena']],
    read: f => `Koliko je **${f}** posađeno?`,
    most: w => `Koje je vrste posađeno **${w}** stabala?`,
    diff: (a, b) => `Koliko je **više** posađeno ${a} nego ${b}?`,
    both: (a, b) => `Koliko je ${a} i ${b} posađeno **zajedno**?`,
    more: (a, b) => `Posađeno je više ${a} nego ${b}.`,
  },
  {
    title: 'Prodano voće', head: ['Voće', 'Kilogrami'], bothWord: 'zajedno',
    items: [['jabuke', 'jabuka'], ['kruške', 'krušaka'], ['naranče', 'naranči'], ['banane', 'banana'], ['šljive', 'šljiva']],
    read: f => `Koliko je kilograma **${f}** prodano?`,
    most: w => `Kojeg je voća prodano **${w}** kilograma?`,
    diff: (a, b) => `Koliko je **više** kilograma prodano ${a} nego ${b}?`,
    both: (a, b) => `Koliko je kilograma ${a} i ${b} prodano **zajedno**?`,
    more: (a, b) => `Prodano je više kilograma ${a} nego ${b}.`,
  },
];

interface Row { label: string; form: string; value: number }
interface Data { theme: Theme; rows: Row[] }

/** `n` neighbouring rows of a random theme (months stay in calendar order), one value each. */
function data(rng: Rng, n: number, values: number[]): Data {
  const theme = pick(rng, THEMES);
  const from = rnd(rng, 0, theme.items.length - n);
  return { theme, rows: theme.items.slice(from, from + n).map(([label, form], i) => ({ label, form, value: values[i] })) };
}

/** Different numbers from lo to hi, at least 5 apart, so a table never hides a tie or a near tie. */
function spread(rng: Rng, n: number, lo: number, hi: number): number[] {
  const out: number[] = [];
  while (out.length < n) {
    const v = rnd(rng, lo, hi);
    if (out.every(x => Math.abs(x - v) >= 5)) out.push(v);
  }
  return out;
}
const tableData = (rng: Rng, n = 4) => data(rng, n, spread(rng, n, 24, 480));

const table = ({ theme, rows }: Data, hide = -1): TableVisual => ({
  type: 'dataTable', title: theme.title, head: theme.head,
  rows: rows.map((r, i) => ({ label: r.label, value: i === hide ? null : r.value })),
});

/** A chart of 4 bars on an axis of 6 steps. Bars are whole steps high; `half` makes one of them end midway between two lines. */
function chart(rng: Rng, half = false): { d: Data; v: BarsVisual; halfAt: number } {
  const step = pick(rng, half ? [2, 10, 20, 100] : [2, 5, 10, 20, 50, 100]);
  const ks = shuffle(rng, [1, 2, 3, 4, 5, 6]).slice(0, 4);
  const halfAt = half ? rnd(rng, 0, 3) : -1;
  if (half) ks[halfAt] -= 0.5;
  const d = data(rng, 4, ks.map(k => k * step));
  return { d, halfAt, v: { type: 'bars', title: d.theme.title, step, steps: 6, bars: d.rows.map(r => ({ label: r.label, value: r.value })) } };
}

const pair = (rng: Rng, rows: Row[]): [Row, Row] => {
  const [a, b] = shuffle(rng, rows);
  return a.value > b.value ? [a, b] : [b, a];
};
const fact = (r: Row) => `${r.label} ${fmt(r.value)}`;

function calcQ(prompt: string, visual: TableVisual | BarsVisual, c: Calc): Made {
  const v = calcValue(c);
  return { n: v, prompt, visual, body: one(v), calc: c, solution: sol(`${calcText(c)} = **${fmt(v)}**. ${c.answer}`) };
}
function diffQ(rng: Rng, { theme, rows }: Data, visual: TableVisual | BarsVisual): Made {
  const [a, b] = pair(rng, rows);
  return calcQ(theme.diff(a.form, b.form), visual, {
    nums: [a.value, b.value], ops: ['-'], keyword: 'više nego', facts: [fact(a), fact(b)], asks: 'za koliko je prvi broj veći', answer: `Razlika je ${fmt(a.value - b.value)}.`,
  });
}

/** Three sentences comparing two rows each; exactly one is true. */
function sentenceQ(rng: Rng, { theme, rows }: Data, visual: TableVisual | BarsVisual): Made {
  const pairs = shuffle(rng, rows.flatMap((r, i) => rows.slice(i + 1).map(s => (r.value > s.value ? [r, s] : [s, r])))).slice(0, 3);
  const [hi, lo] = pairs[0];
  const good = theme.more(hi.form, lo.form);
  const options = shuffle(rng, [good, ...pairs.slice(1).map(([x, y]) => theme.more(y.form, x.form))]);
  return {
    prompt: 'Koja je rečenica **točna**?', visual, body: { kind: 'mc', options, correct: options.indexOf(good), layout: 'wide' },
    solution: sol(`${good}\n${fmt(hi.value)} **>** ${fmt(lo.value)}`, undefined, true, 'Za svaku rečenicu pronađi oba broja, pa ih usporedi.'),
  };
}

function rankQ(rng: Rng, { rows }: Data, visual: TableVisual | BarsVisual): Made {
  const sorted = rows.slice().sort((x, y) => y.value - x.value);
  return {
    prompt: 'Poredaj podatke od **najvećeg do najmanjeg** broja.', visual,
    body: { kind: 'tiles', tiles: shuffle(rng, rows.map(r => r.label)), answer: sorted.map(r => r.label), sep: ' → ' },
    solution: sol(sorted.map(r => `${r.label} (${fmt(r.value)})`).join(' → ')),
  };
}

export const tab: Topic = {
  id: 'tab', title: 'Tablice', fixed: [],
  gens: [
    gen('read', rng => {
      const d = tableData(rng), look = rnd(rng, 0, 3), r = d.rows[look];
      return { n: r.value, look, prompt: d.theme.read(r.form), visual: table(d), body: one(r.value), solution: sol(`U retku „${r.label}” piše **${fmt(r.value)}**.`) };
    }),
    gen('extreme', rng => {
      const d = tableData(rng), most = rng() < 0.5;
      const r = d.rows.reduce((x, y) => ((most ? y.value > x.value : y.value < x.value) ? y : x));
      const options = d.rows.map(x => x.label);
      return {
        prompt: d.theme.most(most ? 'najviše' : 'najmanje'), visual: table(d), body: { kind: 'mc', options, correct: options.indexOf(r.label) },
        solution: sol(`${most ? 'Najveći' : 'Najmanji'} broj u tablici je ${fmt(r.value)}, a stoji u retku **${r.label}**.`),
      };
    }),
    gen('diff', rng => { const d = tableData(rng); return diffQ(rng, d, table(d)); }),
    gen('both', rng => {
      const d = tableData(rng), [a, b] = shuffle(rng, d.rows), v = a.value + b.value;
      return calcQ(d.theme.both(a.form, b.form), table(d), {
        nums: [a.value, b.value], ops: ['+'], keyword: d.theme.bothWord, facts: [fact(a), fact(b)], asks: 'koliko je to zajedno', answer: `Zajedno je to ${fmt(v)}.`,
      });
    }),
    gen('missing', rng => {
      const d = tableData(rng, 3), hide = rnd(rng, 0, 2), total = d.rows.reduce((s, r) => s + r.value, 0);
      const known = d.rows.filter((_, i) => i !== hide), x = d.rows[hide];
      return calcQ(`Zbroj svih brojeva u tablici je **${fmt(total)}**. Koji broj nedostaje?`, table(d, hide), {
        nums: [total, ...known.map(r => r.value)], ops: ['-', '-'], keyword: 'zbroj svih brojeva', facts: [`zbroj je ${fmt(total)}`, ...known.map(fact)],
        asks: `broj u retku „${x.label}”`, answer: `U retku „${x.label}” nedostaje ${fmt(x.value)}.`,
      });
    }),
    gen('rank', rng => { const d = tableData(rng); return rankQ(rng, d, table(d)); }),
    gen('sentence', rng => { const d = tableData(rng); return sentenceQ(rng, d, table(d)); }),
  ],
};

const TOP_TIP = 'Od vrha stupca pogledaj ravno ulijevo, do brojeva na osi.';

export const gra: Topic = {
  id: 'gra', title: 'Stupčasti grafikoni', fixed: [],
  gens: [
    gen('read', rng => {
      const { d, v } = chart(rng), look = rnd(rng, 0, 3), r = d.rows[look], k = r.value / v.step;
      return {
        n: r.value, look, prompt: d.theme.read(r.form), visual: v, body: one(r.value),
        solution: sol(`Jedan razmak vrijedi ${fmt(v.step)}. Stupac „${r.label}” visok je ${k}\u00a0${k === 1 ? 'razmak' : 'razmaka'}, pa je to ${k} · ${fmt(v.step)} = **${fmt(r.value)}**.`, undefined, true, TOP_TIP),
      };
    }),
    gen('readHalf', rng => {
      const { d, v, halfAt } = chart(rng, true), r = d.rows[halfAt], lo = r.value - v.step / 2;
      return {
        n: r.value, look: halfAt, prompt: d.theme.read(r.form), visual: v, body: one(r.value),
        solution: sol(`Stupac „${r.label}” završava na pola puta između ${fmt(lo)} i ${fmt(lo + v.step)}. To je **${fmt(r.value)}**.`, undefined, true, TOP_TIP),
      };
    }),
    gen('scale', rng => {
      const { v } = chart(rng);
      return {
        n: v.step, prompt: 'Koliko vrijedi **jedan razmak** između dviju susjednih crta?', visual: v, body: one(v.step),
        solution: sol(`Od 0 do ${fmt(2 * v.step)} su 2 razmaka, pa jedan vrijedi ${fmt(2 * v.step)} : 2 = **${fmt(v.step)}**.`),
      };
    }),
    gen('diff', rng => { const { d, v } = chart(rng); return diffQ(rng, d, v); }),
    gen('rank', rng => { const { d, v } = chart(rng); return rankQ(rng, d, v); }),
    gen('sentence', rng => { const { d, v } = chart(rng); return sentenceQ(rng, d, v); }),
  ],
};
