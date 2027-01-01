import type { Topic } from './topics/common';
import { dek } from './topics/dek';
import { rijeci } from './topics/rijeci';
import { mv } from './topics/mv';
import { usp } from './topics/usp';
import { niz } from './topics/niz';
import { dva, nep, odu, raz, zbr } from './topics/zadatci';
import { poo, pzb, veza } from './topics/pisano';
import { jed, nej } from './topics/jednakost';
import { gra, tab } from './topics/podatci';
import { vje, vrj } from './topics/vjerojatnost';
import { kru, kut, ops, tro } from './topics/geometrija';
import { dom, eur, kra, svj } from './topics/proslost';

export type { Generator, Topic } from './topics/common';

export interface Unit { id: string; grade: 4; title: string; topics: Topic[] }

export const UNITS: Unit[] = [
  { id: 'brojevi-do-milijun', grade: 4, title: 'Brojevi do milijun', topics: [dek, rijeci, mv, usp, niz] },
  { id: 'zadatci-rijecima', grade: 4, title: 'Zadatci riječima', topics: [zbr, odu, raz, nep, dva] },
  { id: 'pisano-zbrajanje-oduzimanje', grade: 4, title: 'Pisano zbrajanje i oduzimanje', topics: [pzb, poo, veza, jed, nej] },
  { id: 'podatci-i-vjerojatnost', grade: 4, title: 'Podatci i vjerojatnost', topics: [tab, gra, vje, vrj] },
  // Priroda i društvo
  { id: 'proslost-moje-domovine', grade: 4, title: 'Prošlost moje domovine', topics: [dom, kra, eur, svj] },
  // Matematika (added at the end: the tests address units by index)
  { id: 'kut-krug-trokut', grade: 4, title: 'Kut, krug i trokut', topics: [kut, kru, tro, ops] },
];
