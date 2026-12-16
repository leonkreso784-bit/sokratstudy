// 3. Mjesna vrijednost
import { digitsOf, fmt, fromDigits, PLACES, PLACE_NAMES, PLACE_VAL, zeroy } from '../numbers';
import { pick, rnd, shuffle } from '../rng';
import { gen, one, sol, type Topic } from './common';

const CONVERSIONS: [string, string, number][] = [
  ['1 ST', 'DT', 10], ['1 ST', 'T', 100], ['1 ST', 'S', 1000], ['1 ST', 'J', 100000], ['1 DT', 'T', 10],
  ['1 DT', 'S', 100], ['1 DT', 'J', 10000], ['1 T', 'D', 100], ['1 T', 'J', 1000], ['10 T', 'DT', 1],
  ['10 DT', 'ST', 1], ['5 ST', 'T', 500], ['3 DT', 'T', 30],
];
const MORE_LESS: [string, number][] = [
  ['1 ST veći od', 100000], ['1 ST manji od', -100000], ['1 DT veći od', 10000], ['1 DT manji od', -10000],
  ['1 T veći od', 1000], ['1 S veći od', 100], ['1 DT i 1 D veći od', 10010], ['1 ST i 1 T manji od', -101000],
  ['1 T manji od', -1000],
];

export const mv: Topic = {
  id: 'mv',
  title: 'Mjesna vrijednost',
  gens: [
    gen('digitValue', rng => {
      let n: number, i: number, dg: number;
      for (;;) {
        n = rnd(rng, 100000, 999999); const d = digitsOf(n); i = rnd(rng, 0, 4); dg = d[i];
        if (dg && d.filter(x => x === dg).length === 1) break;
      }
      const val = dg * PLACE_VAL[i];
      const others = PLACE_VAL.map(v => dg * v).filter(v => v !== val);
      const options = shuffle(rng, [val, ...shuffle(rng, others).slice(0, 3)]).map(fmt);
      return {
        n, prompt: `Koliko vrijedi znamenka **${dg}** u broju **${fmt(n)}**?`,
        body: { kind: 'mc', options, correct: options.indexOf(fmt(val)) },
        solution: sol(`Znamenka ${dg} je na mjestu **${PLACE_NAMES[i]}**, pa vrijedi **${fmt(val)}**.`, n, false),
      };
    }),
    gen('digitAtPlace', rng => {
      const n = zeroy(rng, { zp: 0.25 }), i = rnd(rng, 0, 5);
      return {
        n, prompt: `Koja je znamenka na mjestu **${PLACE_NAMES[i]}** u broju **${fmt(n)}**?`,
        body: one(digitsOf(n)[i]), solution: sol(`${PLACES[i]} = **${digitsOf(n)[i]}**`, n, false),
      };
    }),
    gen('conversions', rng => {
      const [a, unit, v] = pick(rng, CONVERSIONS);
      return {
        src: 'book', prompt: 'Dopuni.',
        body: { kind: 'blanks', parts: [`${a} = `, null, ` ${unit}`], answers: [v] },
        solution: sol(`${a} = **${fmt(v)} ${unit}**`, undefined, true, 'Pomoć: ST = 100\u00a0000, DT = 10\u00a0000, T = 1\u00a0000, S = 100, D = 10, J = 1.'),
      };
    }),
    gen('moreLess', rng => {
      const [txt, delta] = pick(rng, MORE_LESS);
      let n: number;
      do { n = rnd(rng, 110000, 889999); } while (n + delta < 0 || n + delta > 999999);
      if (delta > 0 && rng() < 0.5) {
        // put a 9 where the step lands, so the kid has to carry
        const d = digitsOf(n);
        const k = PLACE_VAL.findIndex(v => v === delta % 100000 || v === delta);
        if (k > 0) { d[k] = 9; const m = fromDigits(d); n = m + delta > 999999 ? m - 100000 : m; }
      }
      return {
        src: 'web', prompt: `Napiši broj koji je za **${txt}** **${fmt(n)}**.`,
        body: one(n + delta),
        solution: sol(`${fmt(n)} ${delta > 0 ? '+' : '−'} ${fmt(Math.abs(delta))} = **${fmt(n + delta)}**`),
      };
    }),
  ],
  fixed: [],
};
