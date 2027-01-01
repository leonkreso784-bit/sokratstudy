// mreza-mjera.js — čista logika brojanja za `npm run mreza:mjera` (plan/MREZA.md §6). Bez mreže, samo brojevi.
'use strict';

const DAN = 86400000;
const postotak = (dio, od) => (od ? Math.round((dio / od) * 1000) / 10 : null);
function medijan(brojevi) {
  if (!brojevi.length) return null;
  const s = [...brojevi].sort((a, b) => a - b), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/**
 * @param {object} t redci tablica (v. `scripts/mreza-mjera.js`); `van` = id-evi računa koji se ne broje
 * @param {number} sad ms @param {number} dana duljina prozora
 */
function broji(t, sad, dana) {
  const van = t.van;
  const nas = (id) => !!id && !van.has(id);
  const od = sad - dana * DAN, prije = od - dana * DAN;
  const u = (v, a, b) => { const x = Date.parse(v); return x >= a && x < b; };
  const sadasnji = (r) => u(r.created_at, od, sad);

  const objave = t.objave.filter((r) => nas(r.author_id));
  const rasprave = t.rasprave.filter((r) => nas(r.author_id));
  const komentari = t.komentari.filter((r) => nas(r.author_id));
  const glasovi = t.glasovi.filter((r) => nas(r.user_id));
  const spremanja = t.spremanja.filter((r) => nas(r.user_id));
  const pracenja = [...t.prateP.map((r) => ({ id: r.user_id, created_at: r.created_at })),
    ...t.prateO.map((r) => ({ id: r.follower_id, created_at: r.created_at }))].filter((r) => nas(r.id));

  // Sudionik = napravio je barem jednu stvar koja ostavlja trag. Tko samo čita ovdje se NE vidi (to zna GA4).
  const radnje = [...objave.map((r) => [r.author_id, r.created_at]), ...rasprave.map((r) => [r.author_id, r.created_at]),
    ...komentari.map((r) => [r.author_id, r.created_at]), ...glasovi.map((r) => [r.user_id, r.created_at]),
    ...spremanja.map((r) => [r.user_id, r.created_at]), ...pracenja.map((r) => [r.id, r.created_at])];
  const sudionici = (a, b) => new Set(radnje.filter((r) => u(r[1], a, b)).map((r) => r[0]));
  const sada = sudionici(od, sad), ranije = sudionici(prije, od);
  const vratiloSe = [...ranije].filter((id) => sada.has(id)).length;

  // Prvi odgovor = prvi živ komentar NEKOG DRUGOG pod živim pitanjem postavljenim u prozoru.
  const poRaspravi = new Map();
  for (const k of t.komentari) {
    if (!k.thread_id || k.stanje !== 'ziva') continue;
    if (!poRaspravi.has(k.thread_id)) poRaspravi.set(k.thread_id, []);
    poRaspravi.get(k.thread_id).push(k);
  }
  const pitanja = rasprave.filter((r) => r.vrsta === 'pitanje' && r.stanje === 'ziva' && sadasnji(r));
  const cekanja = pitanja.map((p) => {
    const tudi = (poRaspravi.get(p.id) || []).filter((k) => k.author_id !== p.author_id).map((k) => Date.parse(k.created_at));
    return tudi.length ? (Math.min(...tudi) - Date.parse(p.created_at)) / 3600000 : null;
  });
  const odgovorena = cekanja.filter((x) => x !== null);

  const poVrsti = {};
  for (const r of rasprave.filter(sadasnji)) poVrsti[r.vrsta] = (poVrsti[r.vrsta] || 0) + 1;
  const poPredmetu = {};
  for (const r of [...objave, ...rasprave].filter(sadasnji)) poPredmetu[r.subject_id] = (poPredmetu[r.subject_id] || 0) + 1;

  const prijave = [...t.prijave, ...t.prijaveTeksta].filter((r) => nas(r.reporter_id));
  const objavljeno = objave.filter(sadasnji).length + rasprave.filter(sadasnji).length + komentari.filter(sadasnji).length;
  const materijala = objave.filter(sadasnji).length;
  return {
    sudionika: sada.size, ranije: ranije.size, vratiloSe, povrat: postotak(vratiloSe, ranije.size),
    materijala, materijalaPoSudioniku: sada.size ? Math.round((materijala / sada.size) * 100) / 100 : null,
    autora: new Set(objave.filter(sadasnji).map((r) => r.author_id)).size,
    zivihMaterijala: objave.filter((r) => r.stanje === 'ziva').length,
    spremanja: spremanja.filter(sadasnji).length, glasova: glasovi.filter((r) => r.aktivan && sadasnji(r)).length,
    rasprava: rasprave.filter(sadasnji).length, poVrsti, komentara: komentari.filter(sadasnji).length,
    pitanja: pitanja.length, odgovoreno: odgovorena.length, udioOdgovorenih: postotak(odgovorena.length, pitanja.length),
    prihvaceno: pitanja.filter((p) => p.prihvacen).length, medijanSati: medijan(odgovorena),
    objavljeno, prijava: prijave.filter(sadasnji).length, prijavaNa100: postotak(prijave.filter(sadasnji).length, objavljeno),
    otvorenihPrijava: prijave.filter((r) => r.stanje === 'otvorena').length,
    predmeti: Object.entries(poPredmetu).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  };
}

/** Ponoć tog dana u Zagrebu, u ms (pilot se dijeli na dane koje studenti žive, ne na UTC). */
function ponoc(dan) {
  const utc = Date.parse(dan + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dan) || Number.isNaN(utc)) throw new Error('datum mora biti GGGG-MM-DD');
  const sat = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zagreb', hour: '2-digit', hourCycle: 'h23' }).format(utc));
  return utc - sat * 3600000;
}

/**
 * Pilot tjedan po tjedan. Tjedan koji još traje broji se do `sad` i nosi `traje`, a onaj koji nije počeo se ne vraća.
 * `racuni` = [{id, created_at}], `nadimci` = Set id-eva s nadimkom (bez nadimka se ne može ništa objaviti).
 */
function pilot(t, pocetak, tjedana, sad) {
  const van = [];
  for (let i = 0; i < tjedana; i++) {
    const od = pocetak + i * 7 * DAN, kraj = od + 7 * DAN;
    if (od >= sad) break;
    // prozor se uvijek računa do punog kraja tjedna; budućih redaka nema, pa ga to ne mijenja
    const novi = t.racuni.filter((r) => !t.van.has(r.id) && Date.parse(r.created_at) >= od && Date.parse(r.created_at) < kraj);
    van.push(Object.assign(broji(t, kraj, 7), { tjedan: i + 1, od, traje: kraj > sad,
      novihRacuna: novi.length, sNadimkom: novi.filter((r) => t.nadimci.has(r.id)).length }));
  }
  return van;
}

/** Ispod ovoliko ljudi postotak govori o pojedincu, ne o zajednici. */
const NAJMANJE = 10;
const presudaPovrata = (r) => (r.ranije < NAJMANJE ? 'premalo ljudi' : r.povrat >= 30 ? 'cilj ispunjen' : 'ispod cilja');

module.exports = { broji, medijan, postotak, ponoc, pilot, presudaPovrata, NAJMANJE };
