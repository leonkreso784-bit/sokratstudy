// 2. Brojevne riječi
import { digitsOf, fmt, fromDigits, wordTokens, words, zeroy } from '../numbers';
import { rnd, shuffle, type Rng } from '../rng';
import { fixedGens, gen, one, sol, type Topic } from './common';

/** Wrong number words built from the classic mistakes. */
export function wordDistractors(n: number, rng: Rng): string[] {
  const out = new Set<string>();
  const d = digitsOf(n);
  // swap two neighbouring digits (307\u00a0060 → 370\u00a0060)
  for (let i = 0; i < 5; i++) if (d[i] !== d[i + 1]) {
    const e = d.slice(); [e[i], e[i + 1]] = [e[i + 1], e[i]];
    const m = fromDigits(e); if (m > 0 && m !== n) out.add(words(m));
  }
  // move a digit one place into a zero
  for (let i = 0; i < 6; i++) if (d[i]) for (const j of [i - 1, i + 1]) if (j >= 0 && j < 6 && !d[j]) {
    const e = d.slice(); e[j] = e[i]; e[i] = 0;
    const m = fromDigits(e); if (m > 0 && m !== n) out.add(words(m));
  }
  // wrong tisuća / tisuće
  const toks = wordTokens(n);
  const k = toks.findIndex(t => t === 'tisuća' || t === 'tisuće');
  if (k >= 0) { const t2 = toks.slice(); t2[k] = toks[k] === 'tisuća' ? 'tisuće' : 'tisuća'; out.add(t2.join(' ')); }
  out.delete(words(n));
  return shuffle(rng, [...out]);
}

const FIXED: [number, 'book' | 'web', string][] = [
  [92030, 'book', 'Pazi: devedeset dvije tisuće su DT i T, a trideset su D. Na mjestu S je 0.'],
  [307060, 'book', 'Tristo sedam tisuća je 307, šezdeset je 060. Ne 370\u00a0060!'],
  [230001, 'book', 'Dvjesto trideset tisuća je 230, jedan je 001. „Dvjesto” je 200, a „dvadeset” je 20.'],
  [40040, 'web', 'Četrdeset tisuća je 40, četrdeset je 040.'],
  [708003, 'web', 'Sedamsto osam tisuća je 708, tri je 003.'],
  [509007, 'web', 'Petsto devet tisuća je 509, sedam je 007.'],
];

export const rijeci: Topic = {
  id: 'rijeci',
  title: 'Brojevne riječi',
  gens: [
    gen('wordsToNum', rng => {
      const n = zeroy(rng, { five: rng() < 0.3 });
      return {
        n, prompt: 'Napiši broj znamenkama.', visual: { type: 'big', text: words(n), words: true },
        body: one(n), solution: sol(`**${fmt(n)}**`, n),
      };
    }),
    gen('numToTiles', rng => {
      let n: number;
      do { n = zeroy(rng, { zp: 0.35 }); } while (Math.floor(n / 1000) === 1);
      const ans = wordTokens(n);
      const pool = new Set<string>();
      wordDistractors(n, rng).slice(0, 4).forEach(s => s.split(' ').forEach(t => { if (!ans.includes(t)) pool.add(t); }));
      const extra = shuffle(rng, [...pool]).slice(0, 3);
      return {
        n, prompt: `Složi brojevnu riječ za broj **${fmt(n)}**. Dodiruj riječi redom.`,
        body: { kind: 'tiles', tiles: shuffle(rng, [...ans, ...extra]), answer: ans },
        solution: sol(`**${words(n)}**`, n),
      };
    }),
    gen('pickWords', rng => {
      const n = zeroy(rng, { zp: 0.35 });
      const options = shuffle(rng, [words(n), ...wordDistractors(n, rng).slice(0, 3)]);
      return {
        n, prompt: `Koja je brojevna riječ za broj **${fmt(n)}**?`,
        body: { kind: 'mc', options, correct: options.indexOf(words(n)), layout: 'wide' },
        solution: sol(`**${words(n)}**`, n),
      };
    }),
    gen('pickDigits', rng => {
      const n = zeroy(rng, { zp: 0.35 });
      const d = digitsOf(n), set = new Set([n]);
      for (let g = 0; set.size < 4 && g < 60; g++) {
        const e = d.slice(), i = rnd(rng, 0, 4);
        if (rng() < 0.5) [e[i], e[i + 1]] = [e[i + 1], e[i]];
        else { const j = rnd(rng, 1, 5); e[j] = e[j] === 0 ? rnd(rng, 1, 9) : 0; }
        const m = fromDigits(e); if (m > 0) set.add(m);
      }
      const options = shuffle(rng, [...set]).map(fmt);
      return {
        n, prompt: 'Koji broj je zapisan riječima?', visual: { type: 'big', text: words(n), words: true },
        body: { kind: 'mc', options, correct: options.indexOf(fmt(n)) },
        solution: sol(`**${fmt(n)}**`, n),
      };
    }),
  ],
  fixed: fixedGens(FIXED.map(([n, src, tip]) => () => ({
    n, src, prompt: 'Napiši broj znamenkama.', visual: { type: 'big' as const, text: words(n), words: true },
    body: one(n), solution: sol(`**${fmt(n)}**`, n, true, tip),
  }))),
};
