// 1. Dekadske jedinice
import { digitsOf, fmt, fromDigits, PLACES, PLACE_VAL, zeroy } from '../numbers';
import { pick, shuffle } from '../rng';
import { fixedGens, gen, one, sol, unitsTerms, type Topic } from './common';

export const dek: Topic = {
  id: 'dek',
  title: 'Dekadske jedinice',
  gens: [
    gen('unitsToNum', rng => {
      const n = zeroy(rng, { five: rng() < 0.25 });
      return {
        n, prompt: 'Koji je to broj? Napiši ga znamenkama.',
        visual: { type: 'big', text: shuffle(rng, unitsTerms(n)).join(' + ') },
        body: one(n), solution: sol(`**${fmt(n)}**. Gdje nema jedinica, pišemo **0**!`, n),
      };
    }),
    gen('multToNum', rng => {
      const n = zeroy(rng);
      const terms: string[] = [];
      digitsOf(n).forEach((x, i) => { if (x) terms.push(PLACE_VAL[i] === 1 ? `${x}` : `${x} · ${fmt(PLACE_VAL[i])}`); });
      return {
        n, src: 'web', prompt: 'Izračunaj i napiši broj.',
        visual: { type: 'big', text: terms.join(' + ') }, body: one(n), solution: sol(`**${fmt(n)}**`, n),
      };
    }),
    gen('decompose', rng => {
      const n = zeroy(rng);
      const d = digitsOf(n);
      const correct = unitsTerms(n).join(' + ');
      const opts = new Set([correct]);
      for (let guard = 0; opts.size < 4 && guard < 100; guard++) {
        const nz = d.map((x, i) => (x ? i : -1)).filter(i => i >= 0);
        const i = pick(rng, nz), j = i + pick(rng, [-1, 1]);
        if (j < 0 || j > 5 || d[j]) continue;
        const e = d.slice(); e[j] = e[i]; e[i] = 0;
        opts.add(unitsTerms(fromDigits(e)).join(' + '));
      }
      // Rare (e.g. 330\u00a0000): too few one-place moves. Move a digit to any empty place instead.
      for (let i = 0; opts.size < 4 && i < 6; i++) for (let j = 0; opts.size < 4 && j < 6; j++) {
        if (!d[i] || d[j]) continue;
        const e = d.slice(); e[j] = e[i]; e[i] = 0;
        opts.add(unitsTerms(fromDigits(e)).join(' + '));
      }
      const options = shuffle(rng, [...opts]);
      return {
        n, prompt: `Kako se rastavlja broj **${fmt(n)}** na dekadske jedinice?`,
        body: { kind: 'mc', options, correct: options.indexOf(correct), layout: 'wide' },
        solution: sol(`${fmt(n)} = **${correct}**`, n),
      };
    }),
    gen('unitsToTable', rng => {
      const n = zeroy(rng);
      return {
        n, prompt: 'Upiši broj u tablicu mjesnih vrijednosti. Ne zaboravi nule!',
        visual: { type: 'big', text: shuffle(rng, unitsTerms(n)).join(' + ') },
        body: { kind: 'pv', answer: n }, solution: sol(`**${fmt(n)}**`, n),
      };
    }),
    gen('cards', rng => {
      let n: number, cs: number[];
      do {
        n = zeroy(rng, { zp: 0.5 });
        cs = [];
        digitsOf(n).forEach((x, i) => { for (let k = 0; k < x; k++) cs.push(PLACE_VAL[i]); });
      } while (cs.length > 16);
      return {
        n, src: 'book', prompt: 'Koji broj čine ove kartice?',
        visual: { type: 'placeCards', values: cs }, body: one(n),
        solution: sol(`Prebroji kartice svake vrste: **${unitsTerms(n).join(' + ')}** = **${fmt(n)}**`, n),
      };
    }),
    gen('fillUnits', rng => {
      const n = zeroy(rng);
      const parts: (string | null)[] = PLACES.flatMap((p, i) => [null, ` ${p}${i < 5 ? ', ' : ''}`]);
      return {
        n, src: 'web', prompt: `Koliko kojih jedinica ima broj **${fmt(n)}**?`,
        body: { kind: 'blanks', parts, answers: digitsOf(n) },
        solution: sol(unitsTerms(n).join(' + '), n),
      };
    }),
  ],
  fixed: fixedGens([
    () => ({
      src: 'book', prompt: 'Koji broj čine kartice?',
      visual: { type: 'placeCards', values: [100000, 100000, 10000, 10000, 10000, 1] }, body: one(230001),
      solution: sol('2 ST + 3 DT + 1 J = **230\u00a0001** (dvjesto trideset tisuća jedan)', 230001),
    }),
    () => ({
      src: 'web', prompt: 'Koji broj ima 7 ST, 5 S, 1 D i 3 J?', body: one(700513),
      solution: sol('Nema DT ni T, pa tamo pišemo 0: **700\u00a0513**', 700513),
    }),
    () => ({
      src: 'web', prompt: 'Izračunaj.', visual: { type: 'big', text: '4 · 100\u00a0000 + 6 · 10\u00a0000 + 2' }, body: one(460002),
      solution: sol('**460\u00a0002**. Tri nule su skrivene!', 460002),
    }),
  ]),
};
