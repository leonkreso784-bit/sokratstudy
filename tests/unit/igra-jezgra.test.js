/* eslint-disable no-console */
// ===== IGRA „Od Lovrana do Dubrovnika" — pravila (js/igra-jezgra.js) =====
// Pokreni: node tests/unit/igra-jezgra.test.js
//
// ZAŠTO: pravila igre su ono što će ljestvica (plan/IGRA.md faza 3) prenijeti u bazu. Ako se
// pomaknu tiho, rezultati prije i poslije promjene nisu usporedivi.

const I = require('../../js/igra-jezgra.js');

let failed = 0;
let ukupno = 0;
const tvrdi = (uvjet, ime) => {
  ukupno++;
  if (uvjet) console.log('  ✅ ' + ime);
  else { failed++; console.log('  ❌ ' + ime); }
};

console.log('\n=== igra: pravila ===\n');

// km i brzina
tvrdi(I.km({ razina: 1, tocno: true, ms: 4000 }) === Math.round(12 * 1.3), 'lako, brzo (≤ 5 s) = 12 × 1,3');
tvrdi(I.km({ razina: 4, tocno: true, ms: 10000 }) === Math.round(50 * 1.15), 'najteže, ≤ 12 s = 50 × 1,15');
tvrdi(I.km({ razina: 3, tocno: true, ms: 19999 }) === 35, 'teško, sporo ali u roku = 35');
tvrdi(I.km({ razina: 4, tocno: false, ms: 1000 }) === 0, 'krivo = 0 km');
tvrdi(I.km({ razina: 4, tocno: true, ms: 20001 }) === 0, 'točno ali iza roka = 0 km');
tvrdi(I.km({ razina: 4, tocno: true, ms: 1000 }) > I.km({ razina: 1, tocno: true, ms: 1000 }), 'teže pitanje nosi dalje');

// životi i kraj
let s = I.nova();
tvrdi(s.zivoti === 3 && !s.gotovo, 'nova igra: 3 života');
s = I.odgovor(s, { razina: 1, tocno: true, ms: 3000 });
s = I.odgovor(s, { razina: 1, tocno: false, ms: 3000 });
s = I.odgovor(s, { razina: 1, tocno: true, ms: 25000 });
tvrdi(s.zivoti === 1 && !s.gotovo && s.broj === 3 && s.tocnih === 1, 'krivo i isteklo vrijeme oduzimaju po život');
const prije = s;
s = I.odgovor(s, { razina: 2, tocno: false, ms: 1000 });
tvrdi(s.gotovo && s.zivoti === 0, 'treći gubitak = kraj igre');
tvrdi(I.odgovor(s, { razina: 4, tocno: true, ms: 1000 }) === s, 'nakon kraja odgovor ništa ne mijenja');
tvrdi(prije.zivoti === 1, 'odgovor ne mijenja staro stanje (vraća novo)');

// ruta, položaj, dionice
const ruta = [
  { x: 0, y: 0, km: 0, ime: 'Lovran' }, { x: 10, y: 0, km: 100, ime: 'Krk' },
  { x: 10, y: 10, km: 200, ime: 'Zadar' }, { x: 20, y: 10, km: 300, ime: 'Split' }, { x: 30, y: 10, km: 400, ime: 'Dubrovnik' }
];
const dionice = [{ do: 'Krk', razina: 1 }, { do: 'Zadar', razina: 2 }, { do: 'Split', razina: 3 }, { do: null, razina: 4 }];
tvrdi(I.razinaNa(0, dionice, ruta) === 1 && I.razinaNa(99.9, dionice, ruta) === 1, 'do Krka: razina 1');
tvrdi(I.razinaNa(100, dionice, ruta) === 2 && I.razinaNa(250, dionice, ruta) === 3, 'Krk–Zadar 2, Zadar–Split 3');
tvrdi(I.razinaNa(5000, dionice, ruta) === 4, 'iza Splita i daleko iza cilja: najteže');
const p = I.polozaj(150, ruta);
tvrdi(p.x === 10 && p.y === 5 && p.i === 1, 'položaj se interpolira između točaka');
const iza = I.polozaj(470, ruta);
tvrdi(iza.x === 30 && iza.iza === 70, 'iza kraja rute stoji na zadnjoj točki, a km iza se broje');

// generator
const bazen = [];
for (let r = 1; r <= 4; r++) for (let n = 0; n < 5; n++) bazen.push({ kljuc: r + '-' + n, razina: r });
const slijed = (sjeme) => {
  const sl = I.rng(sjeme); const uIgri = {}; const out = [];
  for (let k = 0; k < 5; k++) { const q = I.sljedece(bazen, 2, uIgri, {}, sl); uIgri[q.kljuc] = true; out.push(q.kljuc); }
  return out;
};
tvrdi(slijed(42).join() === slijed(42).join(), 'isto sjeme = isti slijed');
tvrdi(slijed(42).join() !== slijed(43).join(), 'drugo sjeme = drugi slijed');
tvrdi(new Set(slijed(7)).size === 5 && slijed(7).every((k) => k[0] === '2'), 'bez ponavljanja u igri, unutar razine');
const sviIz2 = {}; bazen.filter((q) => q.razina === 2).forEach((q) => { sviIz2[q.kljuc] = true; });
const sl6 = I.sljedece(bazen, 2, sviIz2, {}, I.rng(1));
tvrdi(sl6 && sl6.razina === 1, 'potrošena razina → najprije niža');
const nedavno = { '3-0': true, '3-1': true, '3-2': true, '3-3': true };
const svjez = I.sljedece(bazen, 3, {}, nedavno, I.rng(9));
tvrdi(svjez.kljuc === '3-4', 'nedavno viđeno se preskače dok ima svježeg');
tvrdi(I.sljedece([], 2, {}, {}, I.rng(1)) === null, 'prazan bazen = null');

// pitanja s računanjem (Leon 15.12.) — primjeri su STVARNA pitanja iz gradiva
const q = (question, options) => ({ question, options, correct: 0 });
tvrdi(I.jeRacun(q('Nominalna kamatna stopa je 4 %, a stopa inflacije 6 %. Realna kamatna stopa je:', ['−2 %', '2 %', '10 %', '0,67 %'])), 'račun: dva podatka + brojčani odgovori');
tvrdi(I.jeRacun(q('Potražnja \\(P = 100 - 2Q\\), \\(MC = 20\\). Monopolska cijena je:', ['20', '40', '60', '80'])), 'račun: podaci u KaTeX-u');
tvrdi(I.jeRacun(q('Calculate the contribution margin of the menu item.', ['Price minus food cost', 'Food cost', 'Price', 'None'])), 'račun: glagol „calculate"');
tvrdi(!I.jeRacun(q('Koje godine je izdan ISO 9001 prvi put (nakon 1979.)?', ['1926.', '2008.', '1987.', '1776.'])), 'činjenica: godine nisu podaci');
tvrdi(!I.jeRacun(q('Koliko od 300 senatora skupština imenuje doživotno?', ['30', '75', '100', '150'])), 'činjenica: jedan broj u pitanju');
tvrdi(!I.jeRacun(q('\\(\\int x^n\\,dx = \\) ? (for \\(n\\neq -1\\))', ['\\(n x^{n-1}+C\\)', '\\(\\frac{1}{n+1}x^{n+1}+C\\)', '\\(x^n\\)', '\\(C\\)'])), 'formula za prepoznavanje ostaje');
tvrdi(!I.jeRacun(q('The most frequently occurring value is the:', ['Median', 'Mode', 'Mean', 'Midrange'])), 'pojam ostaje');

// prava težina (faza 2)
tvrdi(I.razinaIzUdjela(29, 29) === null, 'ispod 30 pokušaja → bez mjere (procjena ostaje)');
tvrdi(I.razinaIzUdjela(100, 70) === 1 && I.razinaIzUdjela(100, 69) === 2, 'granica 70 % (lako/srednje)');
tvrdi(I.razinaIzUdjela(100, 40) === 2 && I.razinaIzUdjela(100, 39) === 3, 'granica 40 % (srednje/teško)');
tvrdi(I.razinaIzUdjela(100, 20) === 3 && I.razinaIzUdjela(100, 19) === 4, 'granica 20 % (teško/najteže)');

// faza 3: pravila u SQL-u (server broji km izazova) == jezgra == karta. JEDAN izvor istine po
// značenju: ako se pomakne bilo koja strana, km na ljestvici i km u igri se tiho raziđu.
{
  const fs = require('fs');
  const path = require('path');
  const sql = fs.readFileSync(path.join(__dirname, '../../supabase/g3-igra-izazov.sql'), 'utf8');
  const blok = sql.slice(sql.indexOf('-- PRAVILA-POCETAK'), sql.indexOf('-- PRAVILA-KRAJ'));
  const P = JSON.parse(/'(\{.*\})'::jsonb/.exec(blok)[1]);
  const karta = JSON.parse(fs.readFileSync(path.join(__dirname, '../../assets/igra/karta.json'), 'utf8'));
  tvrdi(P.zivota === I.ZIVOTA && P.rok_ms === I.ROK_MS, 'SQL: životi i rok == jezgra');
  tvrdi([1, 2, 3, 4].every((r) => P.osnovica[r] === I.OSNOVICA[r]), 'SQL: osnovica po razini == jezgra');
  tvrdi(P.brzina.every(([ms, x]) => I.brzina(ms) === x && I.brzina(ms + 1) !== x) && I.brzina(P.brzina[P.brzina.length - 1][0] + 1) === 1,
    'SQL: granice brzine == jezgra');
  const stanica = (ime) => (karta.ruta.find((t) => t.ime === ime) || {}).km;
  const ocekivano = karta.dionice.filter((d) => d.do !== null).map((d) => [stanica(d.do), d.razina]);
  tvrdi(JSON.stringify(P.dionice) === JSON.stringify(ocekivano) && P.zadnja_razina === karta.dionice[karta.dionice.length - 1].razina,
    'SQL: dionice (km stanice, razina) == karta.json', JSON.stringify(P.dionice) + ' vs ' + JSON.stringify(ocekivano));
}

{
  // Naslovnica (g3c) raspisuje `_igra_broji` (g3) radi index-only scana → pravilo brojanja mora biti ISTO.
  // Usporedba bez prefiksa retka (`r.`/`g.`) i bez razmaka; `g.dan = …` je uvjet dana, ne pravila.
  const fs = require('fs');
  const path = require('path');
  const g3 = fs.readFileSync(path.join(__dirname, '../../supabase/g3-igra-izazov.sql'), 'utf8');
  const g3c = fs.readFileSync(path.join(__dirname, '../../supabase/g3c-igra-naslovnica.sql'), 'utf8');
  const golo = (s) => s.replace(/\b[rg]\./g, '').replace(/\s+/g, '');
  const pravilo = /_igra_broji\(r public\.game_runs\)[\s\S]*?\$\$ select ([\s\S]*?) \$\$/.exec(g3);
  const raspisano = /where g\.dan = v_dan and ([\s\S]*?)\n\s*\),/.exec(g3c.replace(/^\s*--.*$/gm, ''));
  tvrdi(!!pravilo && !!raspisano && golo(pravilo[1]) === golo(raspisano[1]),
    'SQL: naslovnica broji runove ISTO kao `_igra_broji`',
    (pravilo && golo(pravilo[1])) + ' vs ' + (raspisano && golo(raspisano[1])));
}

console.log(`\n${failed ? '❌' : '✅'} ${ukupno - failed}/${ukupno} prošlo`);
process.exit(failed ? 1 : 0);
