// Vjerojatnost (MAT OŠ E.4.2): certain, possible, impossible; more, less or equally likely. No fractions in 4th grade:
// everything is decided by counting marbles or faces of a die.
import type { BagVisual, BallColor } from '../question';
import { pick, rnd, shuffle, type Rng } from '../rng';
import { gen, one, sol, type Made, type Topic } from './common';

/** acc: "izvući crvenu", few: "3 crvene", many: "5 crvenih". */
export const BALLS: Record<BallColor, { acc: string; few: string; many: string }> = {
  crvena: { acc: 'crvenu', few: 'crvene', many: 'crvenih' },
  plava: { acc: 'plavu', few: 'plave', many: 'plavih' },
  zelena: { acc: 'zelenu', few: 'zelene', many: 'zelenih' },
  žuta: { acc: 'žutu', few: 'žute', many: 'žutih' },
};
const COLORS = Object.keys(BALLS) as BallColor[];
/** "1 crvena", "3 crvene", "5 crvenih" (a bag never holds more than 10 of one colour). */
export const ballText = (c: BallColor, n: number): string => `${n} ${n === 1 ? c : n >= 2 && n <= 4 ? BALLS[c].few : BALLS[c].many}`;

const bag = (balls: [BallColor, number][]): BagVisual => ({ type: 'bag', balls: balls.map(([color, count]) => ({ color, count })) });
const inBag = (balls: [BallColor, number][]) => `U vrećici: ${balls.map(([c, n]) => ballText(c, n)).join(', ')}.`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const CERTAIN = ['Sigurno', 'Moguće, ali nije sigurno', 'Nemoguće'] as const;
type Cls = 0 | 1 | 2;
const CERTAIN_TIP = '**Sigurno** = mora se dogoditi. **Nemoguće** = ne može se dogoditi. Sve između je moguće, ali nije sigurno.';
const classQ = (prompt: string, visual: Made['visual'], cls: Cls, why: string): Made => ({
  prompt, visual, body: { kind: 'mc', options: [...CERTAIN], correct: cls, layout: 'wide' },
  solution: sol(`${why} **${CERTAIN[cls]}.**`, undefined, true, CERTAIN_TIP),
});

/** Events on a die, with the test that decides them, so the class and the chances are counted, not typed. */
export const DIE: [event: string, test: (n: number) => boolean][] = [
  ['broj manji od 7', n => n < 7], ['broj veći od 0', n => n > 0], ['jednoznamenkasti broj', n => n < 10],
  ['broj veći od 6', n => n > 6], ['broj 7', n => n === 7], ['broj 0', n => n === 0], ['dvoznamenkasti broj', n => n > 9],
  ['paran broj', n => n % 2 === 0], ['neparan broj', n => n % 2 === 1], ['broj 6', n => n === 6], ['broj 1', n => n === 1],
  ['broj veći od 4', n => n > 4], ['broj manji od 3', n => n < 3], ['broj veći od 1', n => n > 1], ['broj manji od 5', n => n < 5],
];
const faces = (test: (n: number) => boolean) => [1, 2, 3, 4, 5, 6].filter(test);
const dieClass = (test: (n: number) => boolean): Cls => { const k = faces(test).length; return k === 6 ? 0 : k === 0 ? 2 : 1; };
const THROW = 'Bacaš igraću kocku s brojevima od 1 do 6.';
const will = (e: string) => `Past će ${e}.`;
const dieWhy = (test: (n: number) => boolean) => {
  const f = faces(test);
  return f.length === 6 ? 'To vrijedi za svaki broj na kocki.' : f.length === 0 ? 'Takvog broja na kocki nema.' : `To ${f.length === 1 ? 'je samo' : 'su'} ${f.join(', ')}. Može pasti i neki drugi broj.`;
};

const LIFE: [event: string, cls: Cls, why: string][] = [
  ['Dan nakon ponedjeljka bit će utorak.', 0, 'Dani u tjednu uvijek idu istim redom.'],
  ['Mjesec nakon siječnja bit će veljača.', 0, 'Mjeseci u godini uvijek idu istim redom.'],
  ['Sljedeća će godina imati 12 mjeseci.', 0, 'Svaka godina ima 12 mjeseci.'],
  ['Sljedeći će tjedan imati 7 dana.', 0, 'Svaki tjedan ima 7 dana.'],
  ['Sutra će padati kiša.', 1, 'Kiša može padati, a može biti i suho.'],
  ['Na sljedećoj utakmici past će gol.', 1, 'Utakmica može završiti i bez golova.'],
  ['Bacit ću novčić i past će glava.', 1, 'Može pasti glava, a može i pismo.'],
  ['Autobus će sutra zakasniti.', 1, 'Autobus može zakasniti, a može doći i na vrijeme.'],
  ['Sljedeća će veljača imati 31 dan.', 2, 'Veljača ima 28 ili 29 dana.'],
  ['Dan nakon petka bit će četvrtak.', 2, 'Nakon petka uvijek dolazi subota.'],
  ['Sljedeći će tjedan imati dvije subote.', 2, 'Svaki dan dolazi u tjednu jednom.'],
  ['Sutra će dan trajati 30 sati.', 2, 'Dan ima 24 sata.'],
];

/** 2 or 3 colours with different counts, at most 6 of each. */
function differentBag(rng: Rng, k: number): [BallColor, number][] {
  const counts = shuffle(rng, [1, 2, 3, 4, 5, 6]).slice(0, k);
  return shuffle(rng, COLORS).slice(0, k).map((c, i) => [c, counts[i]]);
}
const DRAW = 'Izvlačiš jednu kuglicu bez gledanja.';

export const vje: Topic = {
  id: 'vje', title: 'Sigurno, moguće, nemoguće', fixed: [],
  gens: [
    gen('bag', rng => {
      const cls = rnd(rng, 0, 2) as Cls;
      const two = rng() < 0.5;   // the event names two colours: "crvenu ili plavu"
      const [a, b, c, d] = shuffle(rng, COLORS);
      const named = two ? [a, b] : [a];
      const inside: BallColor[] = cls === 0 ? named : cls === 2 ? (two ? [c, d] : [b, c]) : two ? [a, c] : [a, b];
      const balls = shuffle(rng, inside).map(x => [x, rnd(rng, 1, 6)] as [BallColor, number]);
      const event = named.map(x => BALLS[x].acc).join(' ili ');
      const why = cls === 0 ? 'Drugih boja u vrećici nema.' : cls === 2 ? 'Takve kuglice u vrećici nema.' : 'Takva kuglica je u vrećici, ali ima i drugih.';
      return classQ(`${DRAW} Izvući ćeš **${event}** kuglicu. Kakav je to događaj?`, bag(balls), cls, `${inBag(balls)} ${why}`);
    }),
    gen('die', rng => {
      const cls = rnd(rng, 0, 2);
      const [event, test] = pick(rng, DIE.filter(e => dieClass(e[1]) === cls));
      return classQ(`${THROW} Kakav je ovo događaj?`, { type: 'big', text: will(event), words: true }, dieClass(test), dieWhy(test));
    }),
    gen('life', rng => {
      const cls = rnd(rng, 0, 2);
      const [event, c, why] = pick(rng, LIFE.filter(e => e[1] === cls));
      return classQ('Kakav je ovo događaj?', { type: 'big', text: event, words: true }, c, why);
    }),
    gen('pickEvent', rng => {
      const cls: Cls = rng() < 0.5 ? 0 : 2;
      const [event, test] = pick(rng, DIE.filter(e => dieClass(e[1]) === cls));
      const rest = shuffle(rng, DIE.filter(e => dieClass(e[1]) !== cls)).slice(0, 3);
      const options = shuffle(rng, [will(event), ...rest.map(e => will(e[0]))]);
      return {
        prompt: `${THROW} Koji je događaj **${cls === 0 ? 'siguran' : 'nemoguć'}**?`, body: { kind: 'mc', options, correct: options.indexOf(will(event)), layout: 'wide' },
        solution: sol(`**${will(event)}** ${dieWhy(test)}`, undefined, true, CERTAIN_TIP),
      };
    }),
  ],
};

const COUNT_TIP = 'Čega ima više, to je vjerojatnije. Čega ima jednako, jednako je vjerojatno.';

function extremeBag(rng: Rng, most: boolean): Made {
  const balls = differentBag(rng, 3);
  const [color] = balls.reduce((x, y) => ((most ? y[1] > x[1] : y[1] < x[1]) ? y : x));
  const options = balls.map(([c]) => cap(BALLS[c].acc));
  return {
    prompt: `${DRAW} Koju ćeš boju **${most ? 'najvjerojatnije' : 'najmanje vjerojatno'}** izvući?`, visual: bag(balls),
    body: { kind: 'mc', options, correct: options.indexOf(cap(BALLS[color].acc)) },
    solution: sol(`${inBag(balls)} ${most ? 'Najviše' : 'Najmanje'} je **${BALLS[color].many}**.`, undefined, true, COUNT_TIP),
  };
}

export const vrj: Topic = {
  id: 'vrj', title: 'Što je vjerojatnije?', fixed: [],
  gens: [
    gen('mostLikely', rng => extremeBag(rng, true)),
    gen('leastLikely', rng => extremeBag(rng, false)),
    gen('compareBag', rng => {
      const [a, b, c] = shuffle(rng, COLORS), na = rnd(rng, 1, 6);
      let nb = na;
      if (rng() >= 0.34) while (nb === na) nb = rnd(rng, 1, 6);
      const balls: [BallColor, number][] = [[a, na], [b, nb], [c, rnd(rng, 1, 4)]];
      const options = [cap(BALLS[a].acc), cap(BALLS[b].acc), 'Jednako je vjerojatno'];
      const correct = na > nb ? 0 : na < nb ? 1 : 2;
      return {
        prompt: `${DRAW} Što je vjerojatnije: izvući **${BALLS[a].acc}** ili **${BALLS[b].acc}**?`, visual: bag(shuffle(rng, balls)),
        body: { kind: 'mc', options, correct, layout: 'wide' },
        solution: sol(`U vrećici: ${ballText(a, na)}, ${ballText(b, nb)}. ${correct === 2 ? '**Jednako je vjerojatno**' : `Vjerojatnije je izvući **${BALLS[correct ? b : a].acc}**`}.`, undefined, true, COUNT_TIP),
      };
    }),
    gen('compareDie', rng => {
      const open = shuffle(rng, DIE.filter(e => dieClass(e[1]) === 1));
      const a = open[0];
      const same = open.slice(1).filter(e => faces(e[1]).length === faces(a[1]).length);
      const other = open.slice(1).filter(e => faces(e[1]).length !== faces(a[1]).length);
      const b = same.length && rng() < 0.34 ? same[0] : other[0];
      const fa = faces(a[1]), fb = faces(b[1]);
      const line = (e: string, f: number[]) => `${cap(e)}: ${f.join(', ')} (${f.length} od 6).`;
      const correct = fa.length > fb.length ? 0 : fa.length < fb.length ? 1 : 2;
      const options = [will(a[0]), will(b[0]), 'Jednako je vjerojatno.'];
      return {
        prompt: `${THROW} Što je **vjerojatnije**?`, body: { kind: 'mc', options, correct, layout: 'wide' },
        solution: sol(`${line(a[0], fa)}\n${line(b[0], fb)}\n**${options[correct]}**`, undefined, true, 'Prebroji koliko brojeva na kocki odgovara svakom događaju.'),
      };
    }),
    gen('addBalls', rng => {
      const [a, b] = shuffle(rng, COLORS), x = rnd(rng, 1, 6), nb = rnd(rng, 1, 3), na = nb + x;
      const balls = shuffle(rng, [[a, na], [b, nb]] as [BallColor, number][]);
      return {
        n: x, prompt: `Koliko **${BALLS[b].many}** kuglica treba dodati da bude **jednako vjerojatno** izvući ${BALLS[a].acc} i ${BALLS[b].acc}?`,
        visual: bag(balls), body: one(x),
        solution: sol(`${inBag(balls)} Treba ih biti jednako mnogo: ${na} − ${nb} = **${x}**.`, undefined, true, COUNT_TIP),
      };
    }),
  ],
};
