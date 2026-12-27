#!/usr/bin/env node
/* eslint-disable no-console */
// ===== mreza-mjera — ŽIVI LI ZAJEDNICA, iz BAZE (plan/MREZA.md §6) =====
//
// Pokreni: npm run mreza:mjera                        → STAGING, zadnjih 7 dana
//          npm run mreza:mjera -- --produkcija        → produkcija, isključivo GET
//          … --dana=30                                → drugi prozor (povrat uspoređuje s prethodnim istim)
//          … --s-pokaznima                            → broji i ispitne/pokazne račune (na STAGINGU su to svi)
//
// READ-ONLY: samo GET, servisni ključ iz .env. Ispis su SAMO brojevi i šifre predmeta, bez imena, mailova i id-eva.
// Izuzeti: administratori, početni igrači (`game_seed_users`) i ispitni računi (`@sokrat-test.invalid`).
//
// GRANICE: sudionik je tko je nešto NAPRAVIO (objava, komentar, glas, spremanje, praćenje). Tko samo čita ili uči
// ovdje se ne vidi, pa je „povrat" donja granica, a udio posjeta koji završe učenjem zna samo GA4 (`mreza_zajednica` →
// `mreza_uci`, uz pristanak). Povučen glas i prekinuto praćenje se čiste, pa stariji prozori broje manje.

'use strict';

const path = require('path');
const { broji } = require('./lib/mreza-mjera');
const { projekt, sve } = require('./lib/rest-citaj');
try { require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true }); } catch (e) { /* dotenv optional */ }

const PROD = process.argv.includes('--produkcija');
const S_POKAZNIMA = process.argv.includes('--s-pokaznima');
const DANA = Number((process.argv.find((a) => a.startsWith('--dana=')) || '--dana=7').slice(7));
const p = projekt(PROD);

/** Id-evi ispitnih računa; mail se čita samo da se prepozna nastavak i nigdje se ne ispisuje. */
async function ispitni() {
  const van = [];
  for (let s = 1; ; s++) {
    const r = await fetch(`${p.baza}/auth/v1/admin/users?per_page=1000&page=${s}`, {
      method: 'GET', headers: { apikey: p.kljuc, Authorization: 'Bearer ' + p.kljuc }, signal: AbortSignal.timeout(60000)
    });
    if (!r.ok) throw new Error('računi: HTTP ' + r.status);
    const u = (await r.json()).users || [];
    van.push(...u.filter((x) => /@sokrat-test\.invalid$/i.test(x.email || '')).map((x) => x.id));
    if (u.length < 1000) return van;
  }
}

(async () => {
  if (p.greska) { console.error(p.greska); process.exit(2); }
  if (!Number.isInteger(DANA) || DANA < 1 || DANA > 365) { console.error('--dana= mora biti cijeli broj 1–365.'); process.exit(2); }
  const cit = (t, s, r) => sve(p, t, s, r);
  const [profili, seed, pokazni, objave, rasprave, komentari, glasovi, spremanja, prateP, prateO, prijave, prijaveTeksta] = await Promise.all([
    cit('profiles', 'user_id,role', 'user_id'), cit('game_seed_users', 'user_id', 'user_id'), ispitni(),
    cit('community_posts', 'author_id,subject_id,stanje,created_at', 'id'),
    cit('community_threads', 'id,author_id,subject_id,vrsta,stanje,prihvacen,created_at', 'id'),
    cit('community_comments', 'author_id,thread_id,stanje,created_at', 'id'),
    cit('community_votes', 'user_id,aktivan,created_at', 'post_id,user_id'),
    cit('community_saves', 'user_id,created_at', 'id'),
    cit('community_follows_subjects', 'user_id,created_at', 'user_id,subject_id'),
    cit('community_follows_people', 'follower_id,created_at', 'follower_id,followed_id'),
    cit('community_reports', 'reporter_id,stanje,created_at', 'id'), cit('community_text_reports', 'reporter_id,stanje,created_at', 'id')
  ]).catch((e) => {
    if (/community_\w+: HTTP 404/.test(e.message)) { console.error('Na ovom projektu mreže još nema (' + e.message + ').'); process.exit(2); }
    throw e;
  });
  const van = new Set([...profili.filter((x) => x.role === 'admin').map((x) => x.user_id), ...seed.map((x) => x.user_id), ...(S_POKAZNIMA ? [] : pokazni)]);
  const r = broji({ van, objave, rasprave, komentari, glasovi, spremanja, prateP, prateO, prijave, prijaveTeksta }, Date.now(), DANA);

  const posto = (x) => (x === null ? 'nema iz čega' : x + ' %');
  console.log(`\n=== Mreža — ${PROD ? 'PRODUKCIJA' : 'staging'}, zadnjih ${DANA} dana (samo čitanje) ===\n`);
  console.log(`Pročitano: objava ${objave.length} · rasprava ${rasprave.length} · komentara ${komentari.length} · glasova ${glasovi.length} · spremanja ${spremanja.length}`);
  console.log(`Izuzeto računa: ${van.size}${S_POKAZNIMA ? ' (pokazni i ispitni su UKLJUČENI)' : ''}\n`);
  console.log(`Sudionika                    ${r.sudionika}   (prethodni prozor ${r.ranije})`);
  console.log(`Vratilo se iz prethodnog     ${r.vratiloSe}   = ${posto(r.povrat)}   [prijedlog cilja: ≥ 30 % tjedno]`);
  console.log(`Objavljenih materijala       ${r.materijala}   od ${r.autora} autora, po sudioniku ${r.materijalaPoSudioniku === null ? '—' : r.materijalaPoSudioniku}; živih ukupno ${r.zivihMaterijala}`);
  console.log(`Spremanja na policu          ${r.spremanja}   · glasova „korisno" ${r.glasova}`);
  console.log(`Rasprava                     ${r.rasprava}   (${Object.entries(r.poVrsti).map(([k, n]) => k + ' ' + n).join(' · ') || '—'}) · komentara ${r.komentara}`);
  console.log(`Pitanja s odgovorom          ${r.odgovoreno} od ${r.pitanja}   = ${posto(r.udioOdgovorenih)}; prihvaćen odgovor ${r.prihvaceno}`);
  console.log(`Čekanje na prvi odgovor      ${r.medijanSati === null ? '—' : r.medijanSati.toFixed(1) + ' h'}   (medijan, samo odgovorena)`);
  console.log(`Prijava na 100 objavljenog   ${r.prijavaNa100 === null ? '—' : r.prijavaNa100}   (${r.prijava} na ${r.objavljeno}); otvorenih sada ${r.otvorenihPrijava}`);
  console.log(`Po predmetu                  ${r.predmeti.slice(0, 8).map(([k, n]) => k + ' ' + n).join(' · ') || '—'}\n`);
})().catch((e) => { console.error('mreza:mjera pala: ' + e.message); process.exit(1); });
