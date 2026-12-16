// 5. Nizovi i brojevni pravac
import { fmt, zeroy } from '../numbers';
import { pick, rnd } from '../rng';
import { fixedGens, gen, one, sol, type Made, type Topic } from './common';

/** "je 1 korak", "su 4 koraka", "je 5 koraka" (Croatian 1 / 2–4 / 5+ forms, 11–14 count as 5+). */
function steps(k: number): string {
  const l2 = k % 100, l = k % 10;
  if (l === 1 && l2 !== 11) return `je ${k} korak`;
  if (l >= 2 && l <= 4 && !(l2 >= 12 && l2 <= 14)) return `su ${k} koraka`;
  return `je ${k} koraka`;
}

export function numberLineQ(c: { start: number; step: number; arrowAt: number }, src?: 'book'): Made {
  const ans = c.start + c.arrowAt * c.step;
  return {
    ...(src ? { src } : {}), prompt: 'Koji broj pokazuje strelica?',
    visual: { type: 'numberLine', start: c.start, step: c.step, arrowAt: c.arrowAt },
    body: one(ans),
    solution: sol(`Između susjednih crtica je **${fmt(c.step)}**. Od ${fmt(c.start)} do strelice ${steps(c.arrowAt)}: ${fmt(c.start)} + ${c.arrowAt} · ${fmt(c.step)} = **${fmt(ans)}**`),
  };
}

export const niz: Topic = {
  id: 'niz',
  title: 'Nizovi i brojevni pravac',
  gens: [
    gen('sequence', rng => {
      for (;;) {
        const step = pick(rng, [1, 10, 100, 1000, 10000, 1000, 100, 10000]);
        const down = rng() < 0.3;
        let start: number;
        if (rng() < 0.5) {
          // cross a boundary like 274 997 → 275 000
          const base = rnd(rng, 1, 98) * 10000 + rnd(rng, 0, 9) * step * 10;
          start = base + step * 100 - step * rnd(rng, 1, 3) - (down ? 0 : step * 2);
        } else start = zeroy(rng, { zp: 0.3 });
        start = Math.round(start / step) * step;
        if (!down && start + step * 6 > 1000000) start = 1000000 - step * 6;
        if (down && start - step * 6 < 0) start = step * 6;
        const seq = [0, 1, 2, 3, 4, 5].map(k => start + (down ? -1 : 1) * k * step);
        if (seq.some(x => x < 0 || x > 1000000)) continue;
        return {
          prompt: 'Otkrij pravilo i nastavi niz.',
          body: { kind: 'blanks', parts: [`${fmt(seq[0])}, ${fmt(seq[1])}, ${fmt(seq[2])}, `, null, ', ', null, ', ', null], answers: seq.slice(3) },
          solution: sol(`Pravilo: **${down ? '−' : '+'} ${fmt(step)}**. ${seq.map(fmt).join(', ')}`),
        };
      }
    }),
    gen('neighbours', rng => {
      const n = pick(rng, [
        zeroy(rng), rnd(rng, 1, 99) * 10000, rnd(rng, 1, 999) * 1000, rnd(rng, 10, 999) * 1000 - 1,
        rnd(rng, 1, 9) * 100000, rnd(rng, 100, 999) * 1000 + 999,
      ]);
      return {
        prompt: 'Napiši **prethodnik** i **sljedbenik** broja.',
        body: { kind: 'blanks', parts: [null, ` ← ${fmt(n)} → `, null], answers: [n - 1, n + 1] },
        solution: sol(`**${fmt(n - 1)}** ← ${fmt(n)} → **${fmt(n + 1)}**`, undefined, true, 'Prethodnik je za 1 manji, sljedbenik za 1 veći.'),
      };
    }),
    gen('numberLine', rng => {
      const step = pick(rng, [1, 10, 100, 1000, 10000, 100]);
      let start = step === 10000 ? rnd(rng, 0, 9) * 100000 : rnd(rng, 1, 99) * step * 100 + rnd(rng, 0, 9) * step * 10;
      if (start + step * 10 > 1000000) start = 1000000 - step * 10;
      return numberLineQ({ start, step, arrowAt: rnd(rng, 1, 9) });
    }),
    gen('countBack', rng => {
      for (;;) {
        const step = pick(rng, [1000, 100, 10000]);
        const n = rnd(rng, 20, 98) * 1000 + rnd(rng, 1, 9) * 100 + rnd(rng, 0, 99);
        const seq = [0, 1, 2, 3].map(k => n - k * step);
        if (seq[3] < 0) continue;
        return {
          src: 'web', prompt: `Broji po **${fmt(step)}** unatrag.`,
          body: { kind: 'blanks', parts: [`${fmt(seq[0])}, `, null, ', ', null, ', ', null], answers: seq.slice(1) },
          solution: sol(seq.map(fmt).join(', ')),
        };
      }
    }),
  ],
  fixed: fixedGens([
    rng => numberLineQ({ step: 1, start: 999990, arrowAt: pick(rng, [4, 6, 8]) }, 'book'),
    () => numberLineQ({ step: 10000, start: 500000, arrowAt: 6 }, 'book'),
  ]),
};
