// Croatian number words, formatting and place values (numbers up to a million).
import { type Rng, rnd } from './rng';

const U = ['', 'jedan', 'dva', 'tri', 'četiri', 'pet', 'šest', 'sedam', 'osam', 'devet'];
const UF = ['', 'jedna', 'dvije', 'tri', 'četiri', 'pet', 'šest', 'sedam', 'osam', 'devet'];
const TEEN = ['deset', 'jedanaest', 'dvanaest', 'trinaest', 'četrnaest', 'petnaest', 'šesnaest', 'sedamnaest', 'osamnaest', 'devetnaest'];
const TENS = ['', '', 'dvadeset', 'trideset', 'četrdeset', 'pedeset', 'šezdeset', 'sedamdeset', 'osamdeset', 'devedeset'];
const HUN = ['', 'sto', 'dvjesto', 'tristo', 'četiristo', 'petsto', 'šesto', 'sedamsto', 'osamsto', 'devetsto'];

/** Words for 1..999. `fem` uses the feminine forms needed before "tisuća". */
function w999(n: number, fem: boolean): string[] {
  const p: string[] = [];
  const h = Math.floor(n / 100), r = n % 100;
  if (h) p.push(HUN[h]);
  if (r >= 10 && r < 20) p.push(TEEN[r - 10]);
  else {
    const t = Math.floor(r / 10), u = r % 10;
    if (t) p.push(TENS[t]);
    if (u) p.push((fem ? UF : U)[u]);
  }
  return p;
}

function thousandNoun(th: number): string {
  const l2 = th % 100, l = th % 10;
  if (l2 >= 11 && l2 <= 14) return 'tisuća';
  if (l >= 2 && l <= 4) return 'tisuće';
  return 'tisuća';
}

/** Number word as separate tokens, for 0..1 000 000. */
export function wordTokens(n: number): string[] {
  if (n === 0) return ['nula'];
  if (n === 1000000) return ['milijun'];
  const th = Math.floor(n / 1000), r = n % 1000;
  const p: string[] = [];
  if (th === 1) p.push('tisuću');
  else if (th) { p.push(...w999(th, true)); p.push(thousandNoun(th)); }
  if (r) p.push(...w999(r, false));
  return p;
}

export const words = (n: number): string => wordTokens(n).join(' ');

/** Thousands separated by a non-breaking space: 307060 → "307 060". */
export const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** Reads what a kid typed. Spaces, NBSP, dots and apostrophes are ignored; anything else non-digit → null. */
export function parseNum(s: string): number | null {
  const t = s.replace(/[\s.  ']/g, '');
  if (!/^\d+$/.test(t)) return null;
  return parseInt(t, 10);
}

export const digitsOf = (n: number): number[] => String(n).padStart(6, '0').split('').map(Number);
export const fromDigits = (d: number[]): number => parseInt(d.join(''), 10);

export const PLACES = ['ST', 'DT', 'T', 'S', 'D', 'J'] as const;
export const PLACE_NAMES = ['stotisućica', 'desettisućica', 'tisućica', 'stotica', 'desetica', 'jedinica'] as const;
export const PLACE_VAL = [100000, 10000, 1000, 100, 10, 1] as const;

/** A six-digit (or five-digit) number with zeros inside: the classic weak spot. */
export function zeroy(rng: Rng, opts: { zp?: number; five?: boolean } = {}): number {
  const zp = opts.zp ?? 0.42;
  for (;;) {
    const d: number[] = [];
    for (let i = 0; i < 6; i++) d.push(rng() < zp ? 0 : rnd(rng, 1, 9));
    if (opts.five) d[0] = 0;
    if (!opts.five && d[0] === 0) d[0] = rnd(rng, 1, 9);
    if (d[1] === 0 && opts.five) d[1] = rnd(rng, 1, 9);
    const inner = d.slice(1, 5).filter(x => x === 0).length;
    const nz = d.filter(x => x).length;
    if (inner >= 1 && nz >= 2) return fromDigits(d);
  }
}
