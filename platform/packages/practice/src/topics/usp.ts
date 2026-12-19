// 4. Uspoređivanje
import { digitsOf, fmt, fromDigits, zeroy } from '../numbers';
import { pick, rnd, shuffle, type Rng } from '../rng';
import { fixedGens, gen, one, sol, unitsTerms, type Made, type Topic } from './common';

const CMP_TIP = 'Prvo pogledaj koliko znamenaka imaju brojevi, pa uspoređuj s lijeva: ST, DT, T…';

export function cmpQ(a: number, b: number, src?: 'book' | 'web', aLabel?: string, bLabel?: string): Made {
  const r = a < b ? '<' : a > b ? '>' : '=';
  const options = ['<', '=', '>'];
  const left = aLabel ?? fmt(a), right = bLabel ?? fmt(b);
  return {
    ...(src ? { src } : {}), prompt: 'Usporedi brojeve.',
    visual: { type: 'compare', left, right },
    body: { kind: 'mc', options, correct: options.indexOf(r), layout: 'cmp' },
    solution: sol(`${left} **${r}** ${right}`, undefined, true, CMP_TIP),
  };
}

function fromDigitsQ(rng: Rng, digits: number[], biggest: boolean, src?: 'book'): Made {
  let ans: number;
  if (biggest) ans = fromDigits(digits.slice().sort((a, b) => b - a));
  else {
    const s = digits.slice().sort((a, b) => a - b);
    const k = s.findIndex(x => x);
    const f = s.splice(k, 1)[0];
    ans = fromDigits([f, ...s]);
  }
  return {
    ...(src ? { src } : {}),
    prompt: `Napiši **${biggest ? 'najveći' : 'najmanji'}** šesteroznamenkasti broj od ovih znamenaka (svaku upotrijebi jednom).`,
    visual: { type: 'digitCards', digits }, body: one(ans),
    solution: sol(`**${fmt(ans)}**. ${biggest ? 'Najveće znamenke idu naprijed.' : 'Najmanja znamenka ide naprijed, ali ne 0, jer broj ne smije početi nulom.'}`),
  };
}

export const usp: Topic = {
  id: 'usp',
  title: 'Uspoređivanje',
  gens: [
    gen('cmpSwap', rng => {
      for (;;) {
        const a = zeroy(rng, { zp: 0.25 }); const d = digitsOf(a); const i = rnd(rng, 0, 4);
        if (d[i] === d[i + 1]) continue;
        [d[i], d[i + 1]] = [d[i + 1], d[i]];
        return cmpQ(a, fromDigits(d));
      }
    }),
    gen('cmpLen', rng => {
      const a = rnd(rng, 10, 99) * 1000 + rnd(rng, 0, 9) * 100; const b = a * 10;
      return rng() < 0.5 ? cmpQ(a, b) : cmpQ(b, a);
    }),
    gen('cmpUnits', rng => {
      const n = zeroy(rng); const equal = rng() < 0.5;
      const m = equal ? n : n + pick(rng, [10, 100, 1000, -10, -1000]);
      return cmpQ(m, n, undefined, fmt(m), shuffle(rng, unitsTerms(n)).join(' + '));
    }),
    gen('cmpClose', rng => {
      const [a, b] = pick(rng, [[99999, 100000], [300099, 300100], [8808, 8880], [999999, 1000000]]);
      return rng() < 0.5 ? cmpQ(a, b, 'web') : cmpQ(b, a, 'web');
    }),
    gen('order', rng => {
      const ds = shuffle(rng, [0, rnd(rng, 1, 3), rnd(rng, 4, 6), rnd(rng, 7, 9)]);
      const items = new Set<number>();
      while (items.size < 5) {
        const s = shuffle(rng, [...ds, pick(rng, ds), pick(rng, ds)]);
        if (s[0] === 0) continue;
        const v = fromDigits(s);
        items.add(rng() < 0.2 ? Math.floor(v / 10) : v);
      }
      const dir = rng() < 0.7 ? 'asc' as const : 'desc' as const;
      const arr = [...items];
      const sorted = arr.slice().sort((x, y) => (dir === 'asc' ? x - y : y - x));
      return {
        prompt: `Dodiruj brojeve redom od **${dir === 'asc' ? 'najmanjeg do najvećeg' : 'najvećeg do najmanjeg'}**.`,
        body: { kind: 'order', items: arr, dir },
        solution: sol(sorted.map(fmt).join(dir === 'asc' ? ' < ' : ' > ')),
      };
    }),
    gen('fromDigits', rng => {
      const ds = shuffle(rng, [0, ...shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5)]);
      return fromDigitsQ(rng, ds, rng() < 0.6, 'book');
    }),
    gen('between', rng => {
      const a = rnd(rng, 100, 9800) * 100; const b = a + rnd(rng, 3, 9) * 100;
      const ok = rnd(rng, a + 1, b - 1);
      const opts = shuffle(rng, [ok, a - rnd(rng, 1, 90), b + rnd(rng, 1, 90), a]).map(fmt);
      return {
        src: 'web', prompt: `Moj je broj **veći od ${fmt(a)}**, a **manji od ${fmt(b)}**. Koji je to broj?`,
        body: { kind: 'mc', options: opts, correct: opts.indexOf(fmt(ok)) },
        solution: sol(`**${fmt(ok)}**, jer ${fmt(a)} < ${fmt(ok)} < ${fmt(b)}`),
      };
    }),
  ],
  fixed: fixedGens([
    () => cmpQ(465202, 456301, 'book'),
    rng => ({ ...fromDigitsQ(rng, [0, 8, 3, 2, 4, 9], true, 'book'), solution: sol('**984\u00a0320**. 9 je veće od 8, pa ide prvo!') }),
  ]),
};
