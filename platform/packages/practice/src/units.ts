import type { Topic } from './topics/common';
import { dek } from './topics/dek';
import { rijeci } from './topics/rijeci';
import { mv } from './topics/mv';
import { usp } from './topics/usp';
import { niz } from './topics/niz';
import { dva, nep, odu, raz, zbr } from './topics/zadatci';

export type { Generator, Topic } from './topics/common';

export interface Unit { id: string; grade: 4; title: string; topics: Topic[] }

export const UNITS: Unit[] = [
  { id: 'brojevi-do-milijun', grade: 4, title: 'Brojevi do milijun', topics: [dek, rijeci, mv, usp, niz] },
  { id: 'zadatci-rijecima', grade: 4, title: 'Zadatci riječima', topics: [zbr, odu, raz, nep, dva] },
];
