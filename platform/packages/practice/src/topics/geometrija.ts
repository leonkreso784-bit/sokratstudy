// Kut, krug i trokut (MAT OŠ C.4.1, C.4.3, C.4.5 and the perimeter of a triangle). Pictures are drawn at random from numbers; every
// answer comes from the same numbers. Drawing with a compass stays in the exercise book: here the pupil recognises, measures and counts.
import type { Angle, AnglesVisual, Body, Calc, CircleVisual, Point, TriangleVisual } from '../question';
import { ends, kindOf, KIND_WHY, LOWER, UPPER, type AngleKind } from '../geo';
import { pick, rnd, shuffle, type Rng } from '../rng';
import { gen, sol, type Made, type Topic } from './common';
import { calcText, calcValue } from './zadatci';

const round = (x: number) => Math.round(x * 100) / 100;
const polar = (deg: number, r: number) => ({ x: round(r * Math.cos((deg * Math.PI) / 180)), y: round(r * Math.sin((deg * Math.PI) / 180)) });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const mc = (options: string[], good: string, wide = false): Body => ({ kind: 'mc', options, correct: options.indexOf(good), ...(wide ? { layout: 'wide' as const } : {}) });
const withUnit = (answer: number, unit: string): Body => ({ kind: 'blanks', parts: [null, `\u00a0${unit}`], answers: [answer] });

/** True or false: statements that name the usual mix-ups. */
const verdict = (rng: Rng, list: [text: string, ok: boolean, why: string][]): Made => {
  const ok = rng() < 0.5, [text, , why] = pick(rng, list.filter(x => x[1] === ok));
  return {
    prompt: 'Je li ova rečenica točna?', visual: { type: 'big', text, words: true },
    body: { kind: 'mc', options: ['Točno', 'Netočno'], correct: ok ? 0 : 1 }, solution: sol(`**${ok ? 'Točno' : 'Netočno'}.** ${why}`),
  };
};

// ── Kutovi ──
const KINDS: AngleKind[] = ['šiljasti', 'pravi', 'tupi'];
/** At least 20 degrees away from a right angle, so the kind is clear by eye. Legs differ in length on purpose. */
const degOf = (rng: Rng, k: AngleKind) => (k === 'pravi' ? 90 : k === 'šiljasti' ? rnd(rng, 5, 14) * 5 : rnd(rng, 22, 31) * 5);
const angle = (rng: Rng, deg: number): Angle => ({ deg, rot: rnd(rng, 0, 23) * 15, legs: [rnd(rng, 60, 100), rnd(rng, 60, 100)] });
const LEGS_TIP = 'Duljina krakova nije važna. Gleda se samo koliko su krakovi razmaknuti.';

export const kut: Topic = {
  id: 'kut', title: 'Kutovi', fixed: [],
  gens: [
    gen('kind', rng => {
      const k = pick(rng, KINDS), a = angle(rng, degOf(rng, k));
      return { prompt: 'Koja je ovo vrsta kuta?', visual: { type: 'angles', angles: [a] }, body: mc(KINDS.map(x => `${cap(x)} kut`), `${cap(k)} kut`), solution: sol(`Ovaj kut ${KIND_WHY[k]}. To je **${k} kut**.`, undefined, true, LEGS_TIP) };
    }),
    gen('pick', rng => {
      const kinds = shuffle(rng, KINDS), i = rnd(rng, 0, 2);
      return {
        prompt: `Koji je kut **${kinds[i]}**?`, visual: { type: 'angles', angles: kinds.map(k => angle(rng, degOf(rng, k))) }, body: { kind: 'mc', options: ['Kut 1', 'Kut 2', 'Kut 3'], correct: i },
        solution: sol(kinds.map((k, j) => (j === i ? `Kut ${j + 1}: **${k}**.` : `Kut ${j + 1}: ${k}.`)).join('\n'), undefined, true, LEGS_TIP),
      };
    }),
    gen('order', rng => {
      const from = rnd(rng, 5, 9), degs = [from, from + rnd(rng, 6, 9), from + rnd(rng, 15, 20)].map(x => x * 5);
      const shown = shuffle(rng, degs), names = ['Kut 1', 'Kut 2', 'Kut 3'];
      const answer = degs.map(d => names[shown.indexOf(d)]);
      return {
        prompt: 'Poredaj kutove od **najmanjeg do najvećeg**.', visual: { type: 'angles', angles: shown.map(d => angle(rng, d)) },
        body: { kind: 'tiles', tiles: names, answer, sep: ' → ' }, solution: sol(`Što su krakovi više razmaknuti, kut je veći: **${answer.join(' → ')}**.`, undefined, true, LEGS_TIP),
      };
    }),
    gen('inside', rng => {
      const a = angle(rng, rnd(rng, 10, 26) * 5), [x, y, z] = shuffle(rng, [0, 1, 2]);
      const at = (i: number, rel: number): Point => ({ label: UPPER[i], ...polar(a.rot + rel, rnd(rng, 48, 62)) });
      const points = [at(x, a.deg * (0.4 + 0.2 * rng())), at(y, -rnd(rng, 35, 60)), at(z, a.deg + rnd(rng, 35, 60))].sort((p, q) => (p.label < q.label ? -1 : 1));
      return {
        prompt: 'Koja točka **pripada kutu**?', visual: { type: 'angles', angles: [a], points }, body: mc([...UPPER], UPPER[x]),
        solution: sol(`Kut je prostor između krakova. Između krakova je točka **${UPPER[x]}**.`),
      };
    }),
    gen('parts', rng => {
      const vertex = rng() < 0.5, leg = pick(rng, ['a', 'b']), good = vertex ? 'Vrh kuta' : 'Krak kuta';
      return {
        prompt: vertex ? 'Kako se zove točka **V**?' : `Kako se zove dio kuta označen slovom **${leg}**?`, visual: { type: 'angles', angles: [angle(rng, rnd(rng, 9, 24) * 5)], names: true },
        body: mc(shuffle(rng, ['Vrh kuta', 'Krak kuta', 'Središte', 'Polumjer']), good),
        solution: sol(vertex ? 'Točka u kojoj se krakovi spajaju zove se **vrh kuta**.' : `Kut ima dva kraka, a i b. Zato je ${leg} **krak kuta**.`),
      };
    }),
    gen('verdict', rng => verdict(rng, [
      ['Tupi kut je veći od pravog kuta.', true, 'Krakovi tupog kuta razmaknuti su više nego krakovi pravog kuta.'],
      ['Šiljasti kut je manji od pravog kuta.', true, 'Krakovi šiljastog kuta razmaknuti su manje nego krakovi pravog kuta.'],
      ['Svi pravi kutovi jednako su veliki.', true, 'Svaki pravi kut odgovara uglu lista papira.'],
      ['Kut ima jedan vrh i dva kraka.', true, 'Krakovi izlaze iz vrha.'],
      ['Šiljasti kut je veći od tupog kuta.', false, 'Šiljasti je manji od pravog, a tupi veći od pravog.'],
      ['Pravi kut je veći od tupog kuta.', false, 'Tupi kut je veći od pravog kuta.'],
      ['Kut s dulje nacrtanim krakovima uvijek je veći.', false, 'Važno je samo koliko su krakovi razmaknuti.'],
      ['Kut ima dva vrha i jedan krak.', false, 'Obrnuto je: jedan vrh i dva kraka.'],
    ])),
  ],
};

// ── Krug i kružnica ──
/** Well inside, exactly on, or clearly outside the line, at directions far enough apart for the letters. */
const spot = (rng: Rng, label: string, where: 'in' | 'on' | 'out', dir: number): Point => {
  const r = where === 'on' ? 1 : where === 'in' ? rnd(rng, 45, 65) / 100 : rnd(rng, 130, 140) / 100;
  const t = (dir * Math.PI) / 180;
  return { label, x: r * Math.cos(t), y: r * Math.sin(t) };
};
const BELONGS = ['Samo krugu', 'I krugu i kružnici', 'Ni krugu ni kružnici'];

export const kru: Topic = {
  id: 'kru', title: 'Krug i kružnica', fixed: [],
  gens: [
    gen('discOrLine', rng => {
      const fill = rng() < 0.5;
      return {
        prompt: 'Što je na slici?', visual: { type: 'circle', fill, center: rng() < 0.5 }, body: mc(shuffle(rng, ['Krug', 'Kružnica', 'Polumjer']), fill ? 'Krug' : 'Kružnica'),
        solution: sol(fill ? 'Obojeno je i sve unutar crte, pa je to **krug**.' : 'Nacrtana je samo zaobljena crta, pa je to **kružnica**.'),
      };
    }),
    gen('parts', rng => {
      const center = rng() < 0.5;
      const v: CircleVisual = { type: 'circle', fill: false, center: true, spoke: true, points: [spot(rng, 'T', 'on', rnd(rng, 0, 23) * 15)] };
      return {
        prompt: center ? 'Kako se zove točka **S**?' : 'Kako se zove dužina od **S** do **T**?', visual: v,
        body: mc(shuffle(rng, ['Središte', 'Polumjer', 'Kružnica', 'Vrh']), center ? 'Središte' : 'Polumjer'),
        solution: sol(center ? 'Točka u sredini kružnice zove se **središte**.' : 'Dužina od središta do točke na kružnici zove se **polumjer**.'),
      };
    }),
    gen('pointOn', rng => {
      const where = shuffle(rng, ['in', 'on', 'out'] as const), dir = rnd(rng, 0, 23) * 15, i = where.indexOf('on');
      return {
        prompt: 'Koja točka **pripada kružnici**?', visual: { type: 'circle', fill: false, center: true, points: where.map((w, j) => spot(rng, UPPER[j], w, dir + j * 120)) },
        body: mc([...UPPER], UPPER[i]), solution: sol(`Kružnica je samo crta. Na crti je točka **${UPPER[i]}**.`),
      };
    }),
    gen('belongs', rng => {
      const i = rnd(rng, 0, 2), where = (['in', 'on', 'out'] as const)[i];
      const why = ['Točka T je unutar kružnice, ali nije na crti.', 'Točka T je na crti, a crta je dio kruga.', 'Točka T je izvan crte.'][i];
      return {
        prompt: 'Kojemu liku pripada točka **T**?', visual: { type: 'circle', fill: true, center: true, points: [spot(rng, 'T', where, rnd(rng, 0, 23) * 15)] },
        body: { kind: 'mc', options: BELONGS, correct: i, layout: 'wide' }, solution: sol(`${why} Pripada: **${BELONGS[i].charAt(0).toLowerCase()}${BELONGS[i].slice(1)}**.`),
      };
    }),
    gen('radiusGrid', rng => {
      const r = rnd(rng, 2, 6);
      return {
        n: r, prompt: 'Stranica svakog kvadratića duga je 1\u00a0cm. Koliko je dug **polumjer**?', visual: { type: 'circle', fill: false, center: true, radius: r }, body: withUnit(r, 'cm'),
        solution: sol(`Od središta S ravno do kružnice ima ${r}\u00a0kvadratića. Polumjer je **${r}\u00a0cm**.`, undefined, true, 'Broji od središta, a ne s jednog kraja na drugi.'),
      };
    }),
    gen('distance', rng => {
      const r = rnd(rng, 3, 60), d = rnd(rng, 0, 23) * 15;
      return {
        n: r, prompt: `Točke T i U pripadaju kružnici sa središtem S. Od S do T je **${r}\u00a0cm**. Koliko je od S do U?`,
        visual: { type: 'circle', fill: false, center: true, spoke: true, points: [spot(rng, 'T', 'on', d), spot(rng, 'U', 'on', d + rnd(rng, 5, 19) * 15)] }, body: withUnit(r, 'cm'),
        solution: sol(`Sve točke kružnice jednako su udaljene od središta. Zato je i od S do U **${r}\u00a0cm**.`),
      };
    }),
    gen('verdict', rng => verdict(rng, [
      ['Sve točke kružnice jednako su udaljene od središta.', true, 'Ta udaljenost je polumjer.'],
      ['Središte pripada krugu.', true, 'Krug je kružnica sa svime unutar nje, pa i sa središtem.'],
      ['Svi polumjeri iste kružnice jednako su dugi.', true, 'Svaki ide od središta do kružnice.'],
      ['Krug s duljim polumjerom je veći.', true, 'Što je polumjer dulji, kružnica je dalje od središta.'],
      ['Središte pripada kružnici.', false, 'Kružnica je samo crta, a središte nije na crti.'],
      ['Krug i kružnica su isto.', false, 'Kružnica je crta, a krug je crta sa svime unutar nje.'],
      ['Polumjer ide s jednog kraja kruga na drugi.', false, 'Polumjer ide od središta do kružnice.'],
      ['Točka izvan kružnice pripada krugu.', false, 'Krugu pripada samo ono što je unutar kružnice ili na njoj.'],
    ])),
  ],
};

// ── Trokut ──
/** A triangle with the given angles at A, B, C: points on a circle, where an arc is twice the angle that looks at it. */
function triangle(angles: [number, number, number], rot: number): [number, number][] {
  const [a, , c] = angles;
  const raw = [rot, rot + 2 * c, rot + 2 * c + 2 * a].map(d => polar(d, 100));
  const xs = raw.map(p => p.x), ys = raw.map(p => p.y), k = 200 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  return raw.map(p => [round((p.x - Math.min(...xs)) * k), round((p.y - Math.min(...ys)) * k)]);
}
const turn = (rng: Rng) => rnd(rng, 0, 23) * 15;
/** Any clear triangle: every angle at least 35 degrees. */
function anyTriangle(rng: Rng): [number, number][] {
  const a = rnd(rng, 7, 16) * 5, b = rnd(rng, 7, 20 - (a > 70 ? 7 : 3)) * 5;
  return 180 - a - b >= 35 ? triangle([a, b, 180 - a - b], turn(rng)) : anyTriangle(rng);
}
const PARTS = [['vertex', 'Vrh'], ['side', 'Stranica'], ['angle', 'Kut']] as const;

export const tro: Topic = {
  id: 'tro', title: 'Trokut', fixed: [],
  gens: [
    gen('parts', rng => {
      const [part, good] = pick(rng, PARTS), i = rnd(rng, 0, 2);
      const why = { vertex: `Točka ${UPPER[i]} je **vrh** trokuta.`, side: `Dužina koja spaja vrhove ${ends(i)} je **stranica** trokuta.`, angle: `Prostor između dviju stranica kod vrha ${UPPER[i]} je **kut** trokuta.` }[part];
      return { prompt: 'Koji je dio trokuta **istaknut**?', visual: { type: 'triangle', pts: anyTriangle(rng), mark: { part, i } }, body: mc(PARTS.map(p => p[1]), good), solution: sol(why) };
    }),
    gen('opposite', rng => {
      const i = rnd(rng, 0, 2);
      return {
        prompt: `Kojim slovom označavamo stranicu **nasuprot** vrhu **${UPPER[i]}**?`, visual: { type: 'triangle', pts: anyTriangle(rng) }, body: { kind: 'mc', options: [...LOWER], correct: i },
        solution: sol(`Nasuprot vrhu ${UPPER[i]} je stranica koja spaja ${ends(i)}. Ima isto slovo, ali malo: **${LOWER[i]}**.`),
      };
    }),
    gen('oppositeVertex', rng => {
      const i = rnd(rng, 0, 2);
      return {
        prompt: `Koji je vrh **nasuprot** stranici **${LOWER[i]}**?`, visual: { type: 'triangle', pts: anyTriangle(rng), sides: [...LOWER] }, body: { kind: 'mc', options: [...UPPER], correct: i },
        solution: sol(`Stranica ${LOWER[i]} spaja ${ends(i)}. Preostali vrh je **${UPPER[i]}**.`),
      };
    }),
    gen('joins', rng => {
      const i = rnd(rng, 0, 2);
      return {
        prompt: `Koja stranica spaja vrhove **${ends(i)}**?`, visual: { type: 'triangle', pts: anyTriangle(rng), sides: [...LOWER] }, body: { kind: 'mc', options: [...LOWER], correct: i },
        solution: sol(`Vrhove ${ends(i)} spaja stranica **${LOWER[i]}**. Ona je nasuprot vrhu ${UPPER[i]}.`),
      };
    }),
    gen('angleAt', rng => {
      const right = rng() < 0.5, big = right ? 90 : rnd(rng, 22, 24) * 5, i = rnd(rng, 0, 2), x = right ? rnd(rng, 7, 11) * 5 : Math.round((180 - big) / 2);
      const angles = [0, 0, 0] as [number, number, number];
      angles[i] = big; angles[(i + 1) % 3] = x; angles[(i + 2) % 3] = 180 - big - x;
      const k = kindOf(big);
      return {
        prompt: `Kod kojeg je vrha **${k} kut**?`, visual: { type: 'triangle', pts: triangle(angles, turn(rng)) }, body: { kind: 'mc', options: [...UPPER], correct: i },
        solution: sol(`Kut kod vrha ${UPPER[i]} ${KIND_WHY[k]}, pa je ${k}. Druga dva kuta su šiljasta. Odgovor: **${UPPER[i]}**.`),
      };
    }),
    gen('verdict', rng => verdict(rng, [
      ['Trokut ima 3 vrha, 3 stranice i 3 kuta.', true, 'Svega ima po tri, zato se i zove trokut.'],
      ['Svaka stranica trokuta spaja dva vrha.', true, 'Stranica je dužina od jednog vrha do drugog.'],
      ['Stranica a nalazi se nasuprot vrhu A.', true, 'Stranica i vrh nasuprot nje imaju isto slovo.'],
      ['Stranica b spaja vrhove A i C.', true, 'Stranica b je nasuprot vrhu B, pa spaja druga dva vrha.'],
      ['Stranica c spaja vrhove A i C.', false, 'Stranica c je nasuprot vrhu C, pa spaja vrhove A i B.'],
      ['Stranica a dodiruje vrh A.', false, 'Stranica a je nasuprot vrhu A.'],
      ['Vrhove trokuta označavamo malim slovima.', false, 'Vrhovi su A, B i C, a stranice a, b i c.'],
      ['Stranica trokuta spaja tri vrha.', false, 'Svaka stranica spaja dva vrha.'],
    ])),
  ],
};

// ── Opseg trokuta ──
/** Three sides that make a real and clear triangle: every angle at least 32 degrees, so the picture can be drawn to scale. */
function sides(rng: Rng, lo: number, hi: number): { s: [number, number, number]; angles: [number, number, number] } {
  for (;;) {
    const s = [rnd(rng, lo, hi), rnd(rng, lo, hi), rnd(rng, lo, hi)] as [number, number, number];
    const [a, b, c] = s;
    const at = (x: number, y: number, z: number) => (Math.acos((y * y + z * z - x * x) / (2 * y * z)) * 180) / Math.PI;
    const angles = [at(a, b, c), at(b, a, c), at(c, a, b)] as [number, number, number];
    if (new Set(s).size === 3 && angles.every(x => x >= 32)) return { s, angles };   // NaN (no such triangle) fails too
  }
}
const len = (n: number, unit = 'cm') => `${n}\u00a0${unit}`;
function calcQ(prompt: string, visual: TriangleVisual | undefined, c: Calc, unit: string): Made {
  const v = calcValue(c);
  return { n: v, prompt, ...(visual ? { visual } : {}), body: withUnit(v, unit), calc: c, solution: sol(`${calcText(c)} = **${v}**. ${c.answer}`) };
}
const sumCalc = (s: number[], unit: string, keyword: string, answer: (v: number) => string): Calc => ({
  nums: s, ops: ['+', '+'], keyword, facts: s.map((x, i) => `${LOWER[i]} = ${len(x, unit)}`), asks: 'zbroj duljina svih triju stranica', answer: answer(s[0] + s[1] + s[2]),
});

const STORIES: [text: (a: string, b: string, c: string) => string, keyword: string, unit: string, answer: (v: number) => string][] = [
  [(a, b, c) => `Vrt ima oblik trokuta. Stranice su mu duge ${a}, ${b} i ${c}. Koliko je metara ograde potrebno za **cijeli rub** vrta?`, 'cijeli rub', 'm', v => `Potrebno je ${len(v, 'm')} ograde.`],
  [(a, b, c) => `Park ima oblik trokuta sa stranicama ${a}, ${b} i ${c}. Staza vodi **uz cijeli rub** parka. Koliko je metara duga?`, 'uz cijeli rub', 'm', v => `Staza je duga ${len(v, 'm')}.`],
  [(a, b, c) => `Marama ima oblik trokuta sa stranicama ${a}, ${b} i ${c}. Koliko centimetara trake treba za **cijeli rub**?`, 'cijeli rub', 'cm', v => `Treba ${len(v)} trake.`],
  [(a, b, c) => `Od žice se savija trokut sa stranicama ${a}, ${b} i ${c}. Koliko je centimetara žice potrebno **ukupno**?`, 'ukupno', 'cm', v => `Potrebno je ${len(v)} žice.`],
];

export const ops: Topic = {
  id: 'ops', title: 'Opseg trokuta', fixed: [],
  gens: [
    gen('sum', rng => {
      const { s, angles } = sides(rng, 3, 30);
      return calcQ('Izračunaj **opseg** trokuta.', { type: 'triangle', pts: triangle(angles, turn(rng)), sides: s.map(x => len(x)) as [string, string, string] },
        sumCalc(s, 'cm', 'opseg', v => `Opseg trokuta je ${len(v)}.`), 'cm');
    }),
    gen('missing', rng => {
      const { s, angles } = sides(rng, 3, 30), i = rnd(rng, 0, 2), known = [0, 1, 2].filter(j => j !== i), p = s[0] + s[1] + s[2];
      return calcQ(`Opseg trokuta je **${len(p)}**. Koliko je duga stranica **${LOWER[i]}**?`,
        { type: 'triangle', pts: triangle(angles, turn(rng)), sides: s.map((x, j) => (j === i ? `${LOWER[i]} = ?` : len(x))) as [string, string, string] },
        { nums: [p, s[known[0]], s[known[1]]], ops: ['-', '-'], keyword: 'opseg', facts: [`opseg je ${len(p)}`, ...known.map(j => `${LOWER[j]} = ${len(s[j])}`)], asks: `duljina stranice ${LOWER[i]}`, answer: `Stranica ${LOWER[i]} duga je ${len(s[i])}.` }, 'cm');
    }),
    gen('equal', rng => {
      const x = rnd(rng, 3, 40);
      return calcQ(`Sve tri stranice trokuta duge su po **${len(x)}**. Koliki je **opseg** trokuta?`, { type: 'triangle', pts: triangle([60, 60, 60], turn(rng)), sides: [len(x), len(x), len(x)] },
        sumCalc([x, x, x], 'cm', 'opseg', v => `Opseg trokuta je ${len(v)}.`), 'cm');
    }),
    gen('story', rng => {
      const [text, keyword, unit, answer] = pick(rng, STORIES), { s } = sides(rng, 20, 95);
      return calcQ(text(...(s.map(x => len(x, unit)) as [string, string, string])), undefined, sumCalc(s, unit, keyword, answer), unit);
    }),
    gen('formula', rng => {
      const missing = rng() < 0.5, i = rnd(rng, 0, 2), [x, y] = [0, 1, 2].filter(j => j !== i).map(j => LOWER[j]);
      const good = missing ? `Od opsega oduzmi ${x}, pa oduzmi i ${y}.` : 'a + b + c';
      const options = missing ? [good, `Od opsega oduzmi samo ${x}.`, `Opsegu dodaj ${x} i ${y}.`] : [good, 'a + b', 'a · b · c'];
      return {
        prompt: missing ? `Znaš opseg trokuta i stranice ${x} i ${y}. Kako ćeš dobiti stranicu **${LOWER[i]}**?` : 'Stranice trokuta su a, b i c. Kako se računa **opseg**?',
        body: mc(shuffle(rng, options), good, missing), solution: sol(missing ? `Opseg je zbroj svih triju stranica. Kad se oduzmu obje poznate, ostaje ${LOWER[i]}. **${good}**` : 'Opseg je zbroj svih triju stranica: **a + b + c**.'),
      };
    }),
  ],
};
