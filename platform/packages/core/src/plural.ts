/** Forms: [one, few, other], e.g. ['sat', 'sata', 'sati']. Croatian CLDR rules for integers. */
export type HrForms = readonly [one: string, few: string, other: string];

export function pluralHr(n: number, forms: HrForms): string {
  const abs = Math.abs(Math.trunc(n));
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}

export function countHr(n: number, forms: HrForms): string {
  return `${n} ${pluralHr(n, forms)}`;
}
