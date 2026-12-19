// Zadatci riječima: word problems for written addition and subtraction up to a million (MAT OŠ A.4.2).
// Every story is fictional; the answer is always calcValue(calc), so the fuzz test can check it.
import type { Calc } from '../question';
import { fmt } from '../numbers';
import { rnd, type Rng } from '../rng';
import { gen, one, sol, type Made, type Topic } from './common';

export const calcValue = (c: Calc): number =>
  c.ops.reduce((acc, op, i) => (op === '+' ? acc + c.nums[i + 1] : acc - c.nums[i + 1]), c.nums[0]);

export const calcText = (c: Calc): string =>
  c.nums.map((n, i) => (i === 0 ? fmt(n) : `${c.ops[i - 1] === '+' ? '+' : '−'} ${fmt(n)}`)).join(' ');

const B = (n: number) => `**${fmt(n)}**`;

/** A number whose noun takes the "5 i više" form (…0, …5–…9, …11–…14), so "stanovnika", "metara", "knjiga" are always right. */
function rn(rng: Rng, lo: number, hi: number): number {
  for (;;) {
    const n = rnd(rng, lo, hi), l = n % 10, l2 = n % 100;
    if (l === 0 || l >= 5 || (l2 >= 11 && l2 <= 14)) return n;
  }
}

function wp(story: string, question: string, c: Omit<Calc, 'answer'>, answer: (v: number) => string): Made {
  const calc = { ...c, answer: '' };
  const v = calcValue(calc);
  calc.answer = answer(v);
  return {
    n: v, prompt: `${story} ${question}`, body: one(v), calc,
    solution: sol(`${calcText(calc)} = **${fmt(v)}**. ${calc.answer}`),
  };
}

/** Two different-looking numbers in [lo, hi]. */
const two = (rng: Rng, lo: number, hi: number): [number, number] => {
  const a = rn(rng, lo, hi);
  let b = rn(rng, lo, hi);
  while (Math.abs(a - b) < (hi - lo) / 20) b = rn(rng, lo, hi);
  return [a, b];
};

export const zbr: Topic = {
  id: 'zbr', title: 'Zbrajanje u priči', fixed: [],
  gens: [
    gen('gradovi', rng => {
      const [a, b] = two(rng, 12000, 480000);
      return wp(`U jednom gradu živi ${B(a)} stanovnika, a u susjednom gradu ${B(b)} stanovnika.`, 'Koliko stanovnika živi u oba grada zajedno?',
        { nums: [a, b], ops: ['+'], keyword: 'zajedno', facts: [`prvi grad ${fmt(a)}`, `drugi grad ${fmt(b)}`], asks: 'koliko ih je zajedno' },
        v => `Stanovnika u oba grada ima ukupno ${fmt(v)}.`);
    }),
    gen('knjiznica', rng => {
      const a = rn(rng, 8000, 95000), b = rn(rng, 450, 9800);
      return wp(`Gradska knjižnica imala je ${B(a)} knjiga. Ove godine kupila je još ${B(b)} knjiga.`, 'Koliko knjiga knjižnica ima sada?',
        { nums: [a, b], ops: ['+'], keyword: 'još', facts: [`imala je ${fmt(a)}`, `kupila je još ${fmt(b)}`], asks: 'koliko knjiga ima sada' },
        v => `Knjiga u knjižnici sada ima ${fmt(v)}.`);
    }),
    gen('kamion', rng => {
      const [a, b] = two(rng, 6000, 19000);
      return wp(`Kamion je u listopadu prešao ${B(a)} km, a u studenom ${B(b)} km.`, 'Koliko je kilometara prešao ukupno?',
        { nums: [a, b], ops: ['+'], keyword: 'ukupno', facts: [`listopad ${fmt(a)} km`, `studeni ${fmt(b)} km`], asks: 'koliko kilometara ukupno' },
        v => `Kamion je prešao ukupno ${fmt(v)} km.`);
    }),
    gen('sajam', rng => {
      const [a, b] = two(rng, 3000, 48000);
      return wp(`Na sajmu je u subotu bilo ${B(a)} posjetitelja, a u nedjelju ${B(b)} posjetitelja.`, 'Koliko je posjetitelja bilo ukupno?',
        { nums: [a, b], ops: ['+'], keyword: 'ukupno', facts: [`subota ${fmt(a)}`, `nedjelja ${fmt(b)}`], asks: 'koliko posjetitelja ukupno' },
        v => `Posjetitelja je bilo ukupno ${fmt(v)}.`);
    }),
  ],
};

export const odu: Topic = {
  id: 'odu', title: 'Oduzimanje u priči', fixed: [],
  gens: [
    gen('ulaznice', rng => {
      const a = rn(rng, 20000, 90000), b = rn(rng, 8000, a - 1500);
      return wp(`Za koncert na stadionu pripremljeno je ${B(a)} ulaznica. Prodano je ${B(b)} ulaznica.`, 'Koliko je ulaznica ostalo neprodano?',
        { nums: [a, b], ops: ['-'], keyword: 'ostalo', facts: [`pripremljeno ${fmt(a)}`, `prodano ${fmt(b)}`], asks: 'koliko je ostalo' },
        v => `Neprodanih ulaznica ima ${fmt(v)}.`);
    }),
    gen('kombi', rng => {
      const a = rn(rng, 40000, 600000), b = rn(rng, 18000, Math.min(a - 1000, 95000));
      return wp(`Tvrtka je imala ${B(a)} eura. Za novi kombi platila je ${B(b)} eura.`, 'Koliko joj je eura ostalo?',
        { nums: [a, b], ops: ['-'], keyword: 'ostalo', facts: [`imala je ${fmt(a)} eura`, `platila je ${fmt(b)} eura`], asks: 'koliko je ostalo' },
        v => `Tvrtki je ostalo ${fmt(v)} eura.`);
    }),
    gen('utrka', rng => {
      const a = rn(rng, 20000, 150000), b = rn(rng, 5000, a - 2000);
      return wp(`Biciklistička utrka duga je ${B(a)} metara. Natjecateljica je već prešla ${B(b)} metara.`, 'Koliko joj je metara još preostalo?',
        { nums: [a, b], ops: ['-'], keyword: 'preostalo', facts: [`utrka ${fmt(a)} m`, `prešla ${fmt(b)} m`], asks: 'koliko je preostalo' },
        v => `Preostalo joj je još ${fmt(v)} m.`);
    }),
    gen('jabuke', rng => {
      const a = rn(rng, 12000, 85000), b = rn(rng, 3000, a - 1000);
      return wp(`Voćnjak je dao ${B(a)} kg jabuka. Prodano je ${B(b)} kg.`, 'Koliko je kilograma jabuka ostalo?',
        { nums: [a, b], ops: ['-'], keyword: 'ostalo', facts: [`ubrano ${fmt(a)} kg`, `prodano ${fmt(b)} kg`], asks: 'koliko je ostalo' },
        v => `Ostalo je ${fmt(v)} kg jabuka.`);
    }),
  ],
};

export const raz: Topic = {
  id: 'raz', title: 'Za koliko više, za koliko manje', fixed: [],
  gens: [
    gen('viseOd', rng => {
      let [a, b] = two(rng, 15000, 420000); if (a < b) [a, b] = [b, a];
      return wp(`Prvi grad ima ${B(a)} stanovnika, a drugi ${B(b)} stanovnika.`, 'Za koliko stanovnika prvi grad ima više od drugoga?',
        { nums: [a, b], ops: ['-'], keyword: 'za koliko više', facts: [`prvi ${fmt(a)}`, `drugi ${fmt(b)}`], asks: 'razlika između njih' },
        v => `Prvi grad ima više stanovnika, i to za ${fmt(v)}.`);
    }),
    gen('vlakovi', rng => {
      let [a, b] = two(rng, 4000, 60000); if (a < b) [a, b] = [b, a];
      return wp(`Prvi vlak prevezao je ${B(a)} putnika, a drugi ${B(b)} putnika.`, 'Za koliko je putnika drugi vlak prevezao manje?',
        { nums: [a, b], ops: ['-'], keyword: 'za koliko manje', facts: [`prvi ${fmt(a)}`, `drugi ${fmt(b)}`], asks: 'razlika između njih' },
        v => `Drugi vlak prevezao je manje putnika, i to za ${fmt(v)}.`);
    }),
    gen('bodovi', rng => {
      const a = rn(rng, 5000, 400000), b = rn(rng, 1000, 90000);
      return wp(`Ana je u igri skupila ${B(a)} bodova, a Marko ${B(b)} bodova više od nje.`, 'Koliko bodova ima Marko?',
        { nums: [a, b], ops: ['+'], keyword: 'više od', facts: [`Ana ${fmt(a)}`, `Marko ${fmt(b)} više od Ane`], asks: 'koliko ima Marko' },
        v => `Broj Markovih bodova je ${fmt(v)}.`);
    }),
    gen('skole', rng => {
      const a = rn(rng, 6000, 40000), b = rn(rng, 500, a - 1000);
      return wp(`Knjižnica prve škole ima ${B(a)} knjiga, a knjižnica druge škole ${B(b)} knjiga manje.`, 'Koliko knjiga ima knjižnica druge škole?',
        { nums: [a, b], ops: ['-'], keyword: 'manje', facts: [`prva škola ${fmt(a)}`, `druga ${fmt(b)} manje`], asks: 'koliko ima druga škola' },
        v => `Knjiga u knjižnici druge škole ima ${fmt(v)}.`);
    }),
  ],
};

export const nep: Topic = {
  id: 'nep', title: 'Što je bilo na početku?', fixed: [],
  gens: [
    gen('farma', rng => {
      const b = rn(rng, 2000, 40000), c = rn(rng, 1000, 60000);
      return wp(`Farma je prodala ${B(b)} jaja i ostalo joj je ${B(c)} jaja.`, 'Koliko je jaja farma imala na početku?',
        { nums: [c, b], ops: ['+'], keyword: 'na početku', facts: [`prodano ${fmt(b)}`, `ostalo ${fmt(c)}`], asks: 'koliko je bilo na početku' },
        v => `Jaja je na početku bilo ${fmt(v)}.`);
    }),
    gen('dodaj', rng => {
      const a = rn(rng, 10000, 700000), c = rn(rng, a + 1000, Math.min(999999, a + 280000));
      return wp(`Zamislila sam broj ${B(a)}.`, `Koliko mu još treba dodati da dobijem ${B(c)}?`,
        { nums: [c, a], ops: ['-'], keyword: 'koliko još treba dodati', facts: [`početni broj ${fmt(a)}`, `cilj ${fmt(c)}`], asks: 'koliko nedostaje do cilja' },
        v => `Treba dodati ${fmt(v)}.`);
    }),
    gen('stednja', rng => {
      const b = rn(rng, 150, 900), c = rn(rng, b + 300, 4000);
      return wp(`Luka je štedio za bicikl. Kad je dobio još ${B(b)} eura, imao je ${B(c)} eura.`, 'Koliko je eura Luka imao prije?',
        { nums: [c, b], ops: ['-'], keyword: 'prije', facts: [`dobio je ${fmt(b)} eura`, `onda je imao ${fmt(c)} eura`], asks: 'koliko je imao prije' },
        v => `Luka je prije imao ${fmt(v)} eura.`);
    }),
  ],
};

export const dva: Topic = {
  id: 'dva', title: 'Zadatci u dva koraka', fixed: [],
  gens: [
    gen('skladiste', rng => {
      const a = rn(rng, 8000, 70000), b = rn(rng, 1000, 30000), c = rn(rng, 2000, a + b - 1000);
      return wp(`U skladištu je bilo ${B(a)} kg brašna. Dovezli su još ${B(b)} kg, a zatim prodali ${B(c)} kg.`, 'Koliko je kilograma brašna sada u skladištu?',
        { nums: [a, b, c], ops: ['+', '-'], keyword: 'dovezli još, a zatim prodali', facts: [`bilo ${fmt(a)} kg`, `dovezli ${fmt(b)} kg`, `prodali ${fmt(c)} kg`], asks: 'koliko je sada' },
        v => `U skladištu je sada ${fmt(v)} kg brašna.`);
    }),
    gen('sajamDva', rng => {
      const a = rn(rng, 4000, 200000), b = rn(rng, 500, 60000);
      return wp(`Na sajmu je prvi dan bilo ${B(a)} posjetitelja, a drugi dan ${B(b)} više nego prvi dan.`, 'Koliko je posjetitelja bilo u oba dana ukupno?',
        { nums: [a, a, b], ops: ['+', '+'], keyword: 'više nego prvi dan … ukupno', facts: [`prvi dan ${fmt(a)}`, `drugi dan ${fmt(b)} više nego prvi`], asks: 'koliko u oba dana ukupno' },
        v => `Posjetitelja je u oba dana bilo ukupno ${fmt(v)}.`);
    }),
    gen('racuni', rng => {
      const a = rn(rng, 2000, 9000), b = rn(rng, 120, 900), c = rn(rng, 300, a - b - 100);
      return wp(`Obitelj je imala ${B(a)} eura. Platila je račun od ${B(b)} eura i kupila hladnjak za ${B(c)} eura.`, 'Koliko joj je eura ostalo?',
        { nums: [a, b, c], ops: ['-', '-'], keyword: 'platila … kupila … ostalo', facts: [`imala ${fmt(a)} eura`, `račun ${fmt(b)} eura`, `hladnjak ${fmt(c)} eura`], asks: 'koliko je ostalo' },
        v => `Obitelji je ostalo ${fmt(v)} eura.`);
    }),
  ],
};
