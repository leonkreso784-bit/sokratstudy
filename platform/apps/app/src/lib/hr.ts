import { countHr, pluralHr } from '@sokrat/core';

export const hr = {
  /** "za 1 dan", "za 4 dana", "danas", "sutra". Negative values read as past. */
  daysLeft(n: number): string {
    if (n < 0) return 'prošlo';
    if (n === 0) return 'danas';
    if (n === 1) return 'sutra';
    return `za ${n} ${pluralHr(n, ['dan', 'dana', 'dana'])}`;
  },
  /** "1 kartica", "2 kartice", "5 kartica" */
  cards(n: number): string {
    return countHr(n, ['kartica', 'kartice', 'kartica']);
  },
};
