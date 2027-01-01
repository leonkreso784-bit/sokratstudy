// Geometry shared by the generators, the lesson and the screen: kinds of angles, points, the description for a screen reader,
// and the names of typical mistakes. Everything is worked out from the picture's own numbers.
import type { AnglesVisual, CircleVisual, Point, Question, Response, TriangleVisual } from './question';
import type { Diagnosis, MisconceptionId } from './diagnose';
import { parseNum } from './numbers';

export type AngleKind = 'šiljasti' | 'pravi' | 'tupi';
export const kindOf = (deg: number): AngleKind => (deg === 90 ? 'pravi' : deg < 90 ? 'šiljasti' : 'tupi');
/** The kind in the accusative is the same word; this is how it compares with a right angle. */
export const KIND_WHY: Record<AngleKind, string> = {
  šiljasti: 'manji je od pravog kuta', pravi: 'jednak je uglu lista papira', tupi: 'veći je od pravog kuta',
};
export const UPPER = ['A', 'B', 'C'] as const;
export const LOWER = ['a', 'b', 'c'] as const;
/** The two vertices that side i joins: a joins B and C. */
export const ends = (i: number) => [0, 1, 2].filter(j => j !== i).map(j => UPPER[j]).join(' i ');

export type Place = 'in' | 'on' | 'out';
export function circlePlace(p: Point): Place {
  const d = Math.hypot(p.x, p.y);
  return Math.abs(d - 1) < 0.01 ? 'on' : d < 1 ? 'in' : 'out';
}
const PLACE_TEXT: Record<Place, string> = { in: 'unutar kružnice', on: 'na kružnici', out: 'izvan kružnice' };

export const inAngle = (deg: number, rot: number, p: Point) => {
  const at = ((Math.atan2(p.y, p.x) * 180) / Math.PI - rot + 720) % 360;
  return at <= deg;
};

/** What a screen reader says for a picture: the data that others see, not the answer in words. */
export function geoText(v: AnglesVisual | CircleVisual | TriangleVisual): string {
  if (v.type === 'angles') {
    const one = v.angles.length === 1;
    return [
      ...v.angles.map((a, i) => `${one ? 'Kut' : `Kut ${i + 1}`}, otvor ${a.deg} stupnjeva`),
      ...(v.names ? ['vrh je označen slovom V, a krakovi slovima a i b'] : []),
      ...(v.points ?? []).map(p => `točka ${p.label} je ${inAngle(v.angles[0].deg, v.angles[0].rot, p) ? 'između krakova' : 'izvan krakova'}`),
    ].join('; ');
  }
  if (v.type === 'circle') return [
    v.fill ? 'Zaobljena crta, obojena i iznutra' : 'Zaobljena crta, iznutra prazna',
    ...(v.center ? ['središte je označeno slovom S'] : []),
    ...(v.spoke ? ['nacrtana je dužina od S do T'] : []),
    ...(v.radius ? [`mreža kvadratića sa stranicom 1 cm, od središta do kružnice ${v.radius} kvadratića`] : []),
    ...(v.points ?? []).map(p => `točka ${p.label} je ${PLACE_TEXT[circlePlace(p)]}`),
  ].join('; ');
  const part = v.mark && { vertex: `točka ${UPPER[v.mark.i]}`, side: `crta između ${ends(v.mark.i)}`, angle: `prostor između dviju crta kod ${UPPER[v.mark.i]}` }[v.mark.part];
  return [
    'Trokut ABC',
    ...(v.sides ? v.sides.map((s, i) => (s === LOWER[i] ? `${s} je između ${ends(i)}` : `između ${ends(i)}: ${s}`)) : []),
    ...(!v.sides && !v.mark ? v.pts.map((_, i) => `kod ${UPPER[i]} ${Math.round(angleAt(v.pts, i))} stupnjeva`) : []),
    ...(part ? [`istaknuto: ${part}`] : []),
  ].join('; ');
}

/** The angle of a triangle at vertex i, in degrees. */
export function angleAt(pts: [number, number][], i: number): number {
  const [p, q, r] = [pts[i], pts[(i + 1) % 3], pts[(i + 2) % 3]];
  const u = [q[0] - p[0], q[1] - p[1]], w = [r[0] - p[0], r[1] - p[1]];
  return (Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(w[0], w[1]))) * 180) / Math.PI;
}

export function geoMistake(q: Question, r: Response): Diagnosis | null {
  const b = q.body, v = q.visual, name = q.skill.split(':')[1];
  const out = (id: MisconceptionId, title: string, text: string): Diagnosis => ({ id, title, text, marks: [] });

  if (b.kind === 'blanks' && r.kind === 'blanks') {
    const k = parseNum(r.values[0] ?? ''), n = b.answers[0];
    if (k === null || k === n) return null;
    if (q.topic === 'kru' && name === 'radiusGrid' && k === 2 * n) return out('acrossCircle', 'Izmjeren je cijeli krug.',
      `${k}\u00a0cm je s jednog kraja kruga na drugi. Polumjer ide samo od **središta** do kružnice: **${n}\u00a0cm**.`);
    if (q.topic === 'ops' && q.calc) {
      const [x, y, z] = q.calc.nums;
      if (q.calc.ops[0] === '+' && [x + y, x + z, y + z].includes(k)) return out('missingSide', 'Jedna stranica nedostaje.',
        `Tvoj odgovor ${k} zbroj je samo dviju stranica. Opseg je zbroj **svih triju**: ${x} + ${y} + ${z} = **${n}**.`);
      if (q.calc.ops[0] === '-' && [x - y, x - z].includes(k)) return out('missingSide', 'Oduzeta je samo jedna stranica.',
        `Od opsega treba oduzeti **obje** poznate stranice: ${x} − ${y} − ${z} = **${n}**.`);
    }
    return null;
  }

  if (b.kind !== 'mc' || r.kind !== 'mc' || r.choice === null || r.choice === b.correct || !v) return null;
  if (v.type === 'angles' && name === 'kind') {
    const kind = kindOf(v.angles[0].deg);
    return out('angleKind', 'Usporedi s pravim kutom.', `Prisloni ugao papira uz kut. Ovaj kut ${KIND_WHY[kind]}, pa je **${kind}**.`);
  }
  if (v.type === 'angles' && name === 'pick') {
    const kind = kindOf(v.angles[r.choice].deg), want = kindOf(v.angles[b.correct].deg);
    return out('angleKind', `Kut ${r.choice + 1} je ${kind}.`, `Kut ${r.choice + 1} ${KIND_WHY[kind]}. Traži se ${want}, a to je kut **${b.correct + 1}**.`);
  }
  if (v.type === 'angles' && name === 'inside') return out('pointPlace', `Točka ${b.options[r.choice]} je izvan kuta.`,
    `Kut je prostor **između krakova**. Između krakova je točka **${b.options[b.correct]}**.`);
  if (v.type === 'circle' && name === 'pointOn') {
    const p = circlePlace(v.points![r.choice]);
    return out('pointPlace', `Točka ${b.options[r.choice]} nije na kružnici.`, `Ona je ${PLACE_TEXT[p]}. Na samoj crti je točka **${b.options[b.correct]}**.`);
  }
  if (v.type === 'circle' && name === 'discOrLine') return out('discLine', 'Krug ili kružnica?',
    v.fill ? 'Obojeno je i sve unutar crte, pa je to **krug**. Kružnica je samo crta.' : 'Nacrtana je samo crta, pa je to **kružnica**. Krug ima i sve unutar nje.');
  if (v.type === 'triangle' && (name === 'opposite' || name === 'joins')) {
    const i = r.choice, c = b.correct;
    return out('triangleSide', `Stranica ${LOWER[i]} spaja ${ends(i)}.`, name === 'opposite'
      ? `Zato dodiruje vrh ${UPPER[c]}. Nasuprot vrhu ${UPPER[c]} je stranica koja ga **ne dodiruje**: **${LOWER[c]}**.`
      : `Vrhove ${ends(c)} spaja stranica **${LOWER[c]}**.`);
  }
  return null;
}

type Step = { title: string; text: string; visual?: AnglesVisual | CircleVisual | TriangleVisual };

/** The right way, on the picture of the task itself. */
export function geoSteps(q: Question): Step[] | null {
  const v = q.visual, name = q.skill.split(':')[1], b = q.body;
  if (v?.type === 'angles' && (name === 'kind' || name === 'pick' || name === 'order')) return [
    { title: 'Sjeti se pravog kuta.', text: 'Pravi kut je kao ugao lista papira. Označava se **lukom i točkom**.', visual: { type: 'angles', angles: [{ deg: 90, rot: 0, legs: [90, 90], right: true }] } },
    { title: 'Usporedi.', text: q.solution.text, visual: v },
  ];
  if (v?.type === 'circle' && v.radius) return [{ title: 'Kreni od središta.', text: q.solution.text, visual: { ...v, spoke: true, points: [{ label: 'T', x: 1, y: 0 }] } }];
  if (v?.type === 'circle' || v?.type === 'angles') return [{ title: 'Pogledaj sliku.', text: q.solution.text, visual: v }];
  if (v?.type === 'triangle' && !q.calc) {
    const part = name === 'opposite' || name === 'joins' ? 'side' : name === 'oppositeVertex' ? 'vertex' : name === 'angleAt' ? 'angle' : null;
    return [{
      title: 'Pogledaj sliku.', text: q.solution.text,
      visual: part && b.kind === 'mc' ? { ...v, ...(part === 'angle' ? {} : { sides: [...LOWER] }), mark: { part, i: b.correct } } : v,
    }];
  }
  return null;
}
