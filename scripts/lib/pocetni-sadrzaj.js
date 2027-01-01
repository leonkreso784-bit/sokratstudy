// Pravila za početne materijale mreže (`data/pocetni/*.json`, MREZA.md §8/4).
// Oblik sadržaja sudi ista shema kao baza (`schema/ugc-content.schema.json`); ovdje je KVALITETA, jer ove
// materijale prvi posjetitelj vidi kao primjer: kartica bez pitanja ili pitanje koje se da pogoditi ne prolaze.
'use strict';

const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');

const ROOT = path.join(__dirname, '..', '..');
const MAPA = path.join(ROOT, 'data', 'pocetni');
const POLJA = ['predmet', 'naziv', 'opis', 'izvor', 'sadrzaj'];
const shema = new Ajv({ allErrors: false, allowUnionTypes: true })
  .compile(JSON.parse(fs.readFileSync(path.join(ROOT, 'schema', 'ugc-content.schema.json'), 'utf8')));

const ucitaj = (mapa = MAPA) => fs.readdirSync(mapa).filter((d) => d.endsWith('.json')).sort()
  .map((d) => ({ datoteka: d, m: JSON.parse(fs.readFileSync(path.join(mapa, d), 'utf8')) }));

const PRAZNINA = '_______';   // `FILL_MARK` u js/fill-blanks.js; kraći niz podvlaka aplikacija NE prepozna

const slova = (t) => String(t == null ? '' : t).trim();
const nisko = (t) => slova(t).toLowerCase();

/** Predmeti pilota: 1. godina hrvatskih programa FMTU-a. */
function predmetiPilota(katalog) {
  return new Set(katalog.programsOf('fmtu').filter((p) => p.lang === 'hr')
    .flatMap((p) => katalog.subjectsOf(p.id, 1)).map((s) => s.id));
}

/** @returns {string[]} popis grešaka jednog materijala; prazno = valjan */
function provjeri(m, predmeti) {
  const g = [];
  const tekst = JSON.stringify(m);
  for (const k of Object.keys(m)) if (!POLJA.includes(k)) g.push('nepoznato polje: ' + k);
  if (!predmeti.has(m.predmet)) g.push('predmet nije iz pilota: ' + m.predmet);
  if (!slova(m.naziv) || m.naziv.length > 70) g.push('naziv: 1–70 znakova');
  if (!slova(m.opis) || m.opis.length > 300) g.push('opis: 1–300 znakova');
  if (!Array.isArray(m.izvor) || !m.izvor.length) g.push('izvor: navedi datoteke gradiva');
  else for (const p of m.izvor) if (!fs.existsSync(path.join(ROOT, p))) g.push('izvor ne postoji: ' + p);
  if (/[\u0400-\u04ff]/.test(tekst)) g.push('ćirilica u tekstu');
  if (/https?:|www\./i.test(tekst)) g.push('vanjska poveznica (nov račun je ne smije objaviti)');
  if (/\$\$|(^|[^\\])\$[^$]+\$/.test(tekst)) g.push('formula u znakovima dolara; koristi \\( \\)');
  if (!shema(m.sadrzaj)) { g.push('shema: ' + (shema.errors[0].instancePath + ' ' + shema.errors[0].message)); return g; }

  const lekcije = Object.entries(m.sadrzaj).filter(([k]) => k !== 'schemaVersion');
  if (lekcije.length < 2 || lekcije.length > 5) g.push('lekcija: 2–5');
  let kartica = 0; let pitanja = 0; let najdulji = 0;
  for (const [k, l] of lekcije) {
    const f = l.flashcards || []; const q = l.quiz || []; const d = l.fillBlanks || [];
    const blokovi = (l.learn || {}).blocks || [];
    if (f.length < 4) g.push(k + ': barem 4 kartice');
    if (q.length < 3) g.push(k + ': barem 3 pitanja');
    if (d.length < 2) g.push(k + ': barem 2 dopune');
    if (blokovi.length < 4) g.push(k + ': Učenje ima barem 4 bloka');
    for (const niz of [f, q, d, blokovi]) {
      const id = niz.map((x) => x.id);
      if (id.some((x) => !x) || new Set(id).size !== id.length) g.push(k + ': svaka stavka ima svoj id');
    }
    const pokriveno = new Set(q.concat(d).map((x) => x.card));
    const postoji = new Set(f.map((x) => x.id));
    for (const c of f) {
      kartica++;
      if (slova(c.answer).length > 200) g.push(k + '/' + c.id + ': odgovor kartice preko 200 znakova');
      if (!pokriveno.has(c.id)) g.push(k + '/' + c.id + ': kartica bez pitanja');
    }
    for (const x of q.concat(d)) if (!postoji.has(x.card)) g.push(k + '/' + x.id + ': card ne postoji u lekciji');
    for (const x of q) {
      pitanja++;
      if (x.options.length < 3 || x.correct >= x.options.length) g.push(k + '/' + x.id + ': 3–6 opcija i valjan točan odgovor');
      if (new Set(x.options.map(nisko)).size !== x.options.length) g.push(k + '/' + x.id + ': dvije iste opcije');
      const dulj = x.options.map((o) => o.length); const max = Math.max(...dulj);
      if (dulj[x.correct] === max && dulj.filter((n) => n === max).length === 1) najdulji++;
    }
    for (const x of d) {
      const praznina = (x.sentence.match(/_+/g) || []).filter((p) => p === PRAZNINA).length;
      const odg = x.answers || [x.answer];
      if (praznina !== odg.length) g.push(k + '/' + x.id + ': praznina ' + praznina + ', odgovora ' + odg.length);
      if (odg[0] !== x.answer) g.push(k + '/' + x.id + ': answer mora biti prvi od answers');
      for (const o of odg) {
        if (/\.$/.test(slova(o))) g.push(k + '/' + x.id + ': odgovor završava točkom');
        if (o.length > 3 && nisko(x.sentence + ' ' + (x.hint || '')).includes(nisko(o))) g.push(k + '/' + x.id + ': odgovor se vidi u rečenici ili pomoći');
      }
    }
  }
  if (pitanja && najdulji / pitanja > 0.34) g.push('točna opcija je jedina najdulja u ' + najdulji + ' od ' + pitanja + ' pitanja');
  if (kartica < 12) g.push('barem 12 kartica ukupno');
  return g;
}

/** Predmeti zimskog semestra 1. godine hrvatskih programa FMTU-a: u siječnju studentima trebaju samo oni. */
function zimskiPredmeti(katalog) {
  return new Set(katalog.programsOf('fmtu').filter((p) => p.lang === 'hr')
    .flatMap((p) => katalog.subjectsOf(p.id, 1)).filter((s) => s.semester === 1).map((s) => s.id));
}

/**
 * Redoslijed objave u dva vala (zimski, pa ljetni semestar). U valu prvo po jedan materijal za svaki predmet, pa ostali;
 * `dnevno` je granica iz `m2-objave.sql`.
 * @returns {{zimski: any[][], ljetni: any[][]}} dani svakog vala
 */
function poDanima(popis, zimski, dnevno = 5) {
  const dani = (dio) => {
    const vidjen = new Set(); const prvi = []; const ostali = [];
    for (const x of dio) { (vidjen.has(x.m.predmet) ? ostali : prvi).push(x); vidjen.add(x.m.predmet); }
    const red = prvi.concat(ostali);
    return Array.from({ length: Math.ceil(red.length / dnevno) }, (_, i) => red.slice(i * dnevno, (i + 1) * dnevno));
  };
  return { zimski: dani(popis.filter((x) => zimski.has(x.m.predmet))), ljetni: dani(popis.filter((x) => !zimski.has(x.m.predmet))) };
}

module.exports = { MAPA, ucitaj, provjeri, predmetiPilota, zimskiPredmeti, poDanima };
