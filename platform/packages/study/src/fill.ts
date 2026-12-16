/**
 * Fill-in matcher. Port of Sokrat's fork fix (6d55459, normFill): lower case, hyphen = space, collapsed spaces,
 * diacritics dropped (c/č/ć, s/š, z/ž, d/đ/dj), plus: edge punctuation trimmed, unicode minus, decimal comma = dot.
 */
const HR_MAP: Record<string, string> = { č: 'c', ć: 'c', š: 's', ž: 'z', đ: 'd' };
const EDGE = /^[\s.,;:!?"'`„“”‚‘’«»()[\]{}…]+|[\s.,;:!?"'`„“”‚‘’«»()[\]{}…]+$/g;

export function normalizeFill(input: string): string {
  let r = String(input).toLowerCase().replace(/[čćšžđ]/g, (c) => HR_MAP[c]!);
  // other diacritics (á, ö, ...); explicit map above keeps Croatian correct even where normalize() is missing
  if (typeof r.normalize === 'function') r = r.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  r = r.replace(/dj/g, 'd'); // "đ" typed as "dj"; applied to both sides so it only ever widens equality
  r = r.replace(/[\u2212\u2012-\u2015]/g, '-').replace(EDGE, '');
  if (/^[+-]?\d+(?:[.,]\d+)?$/.test(r)) return r.replace(',', '.'); // numbers keep their sign; decimal comma = dot
  r = r.replace(/[-\s]+/g, ' ').replace(EDGE, ''); // hyphen = space ("long-term" == "long term")
  return r.trim();
}

export interface FillExpected {
  answer: string;
  answers?: readonly string[];
}

/** True when `input` equals the answer or any alternative after normalization. */
export function matchFill(input: string, expected: FillExpected): boolean {
  const got = normalizeFill(input);
  if (got === '') return false;
  return [expected.answer, ...(expected.answers ?? [])].some((a) => normalizeFill(a) === got);
}
