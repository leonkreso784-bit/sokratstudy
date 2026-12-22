/* eslint-disable no-console */
// ===== IGRA faza 5/2 — izvještaj pilota (`game_pilot_izvjestaj`) nad PODACIMA ČIJI JE ISHOD POZNAT =====
// Pokreni: `npm run test:igra-pilot`   (supabase/g5b-igra-pilot.sql mora biti primijenjen)
//
// Zašto ovako: izvještaj na PROD-u će odlučiti o nastavku igre (IGRA.md §4), a brojka koja se ne može
// provjeriti je brojka kojoj se ne vjeruje. Zato jednokratni korisnici dobiju runove s RUČNO zadanim danima u
// izoliranom tjednu (5.–11.10.2026, prije igre na stagingu), a očekivane brojke su izračunate ovdje, unaprijed.
//
//   igrač | dani (HR)                     | napomena
//   A     | 5.10. (izazov + vježba), 6.10. | vrati se SUTRA (izazov je jedan po danu: game_runs_izazov_uq)
//   B     | 5.10., 8.10.                  | vrati se, ali ne sutra
//   C     | 7.10. + 9.10. run bez odgovora | run s broj=0 nije igra → C se NE vraća
//   D     | 11.10. (zadnji dan)           | nije u osnovici povratka (nema „sutra" u razdoblju)
//   S     | 5.10., 6.10. — POČETNI igrač  | isključen (dotaknuto.iskljuceno_pocetni = 2)
//   → igraca 4 · igara 7 (izazova 6) · povratak osnovica 3, sutra 1, ikad 2 · tjedan 5.10.: 4 igrača, 7 igara
//   P1  nedopušteno razdoblje → 22023;  P2  anon i prijavljeni NE mogu zvati funkciju
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici se pometu u `finally` (runovi i
//    redak u game_seed_users idu kaskadom s računom).

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
for (const line of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}
const so = require('./lib/staging-oauth');

const STAGING_REF = 'czljmvigkgiajzjxtndq';
if (!so.BASE || !so.ANON || !so.SERVICE || so.jeProdukcija() || so.ref() !== STAGING_REF) {
  console.error('❌ Odbijeno: test PIŠE u bazu i smije SAMO na staging (' + STAGING_REF + ', uz STAGING_SUPABASE_URL/ANON/SERVICE_KEY).');
  process.exit(2);
}

const OD = '2026-10-05', DO = '2026-10-11';

let pal = 0, ukupno = 0;
const tvrdi = (uvjet, ime, detalj) => {
  ukupno++;
  if (uvjet) console.log('  ✅ ' + ime);
  else { pal++; console.log('  ❌ ' + ime + (detalj ? '  → ' + detalj : '')); }
};
const svc = async (put, opt) => {
  const r = await so.http(put, Object.assign({ headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }, so.svcHeaders()) }, opt));
  const t = await r.text();
  let b = null; try { b = t ? JSON.parse(t) : null; } catch (e) { b = t; }
  return { status: r.status, b, tekst: t };
};
const izvjestaj = (od, dok) => svc('/rest/v1/rpc/game_pilot_izvjestaj', { method: 'POST', body: JSON.stringify({ p_od: od, p_do: dok }) });

const stvoreni = [];
async function novi(ime) {
  const k = await so.noviKorisnik({ prefiks: 'igra-pilot-' + ime });
  stvoreni.push(k.id);
  return k;
}
/** Run u 10:00 UTC zadanog dana (= isti HR datum). */
const run = (uid, dan, broj, vjezba) => ({ subject_id: 'te2', dan, user_id: uid, izazov: !vjezba, km: 40, zivoti: 0, broj: broj === undefined ? 4 : broj,
  tocnih: 2, gotovo: true, pocetak: dan + 'T10:00:00Z', kraj: dan + 'T10:05:00Z' });

async function glavno() {
  console.log('\n--- pilot izvještaj (' + so.ref() + ', ' + OD + ' – ' + DO + ') ---');
  const A = await novi('a'), B = await novi('b'), C = await novi('c'), D = await novi('d'), S = await novi('s');
  const ss = await svc('/rest/v1/game_seed_users', { method: 'POST', body: JSON.stringify({ user_id: S.id, razina: 2, predmeti: ['te2'] }) });
  tvrdi(ss.status === 201, 'priprema: S je početni igrač', ss.status + ' ' + ss.tekst);
  const redovi = [
    run(A.id, '2026-10-05'), run(A.id, '2026-10-05', 4, true), run(A.id, '2026-10-06'),
    run(B.id, '2026-10-05'), run(B.id, '2026-10-08'),
    run(C.id, '2026-10-07'), run(C.id, '2026-10-09', 0),
    run(D.id, '2026-10-11'),
    run(S.id, '2026-10-05'), run(S.id, '2026-10-06')
  ];
  const ins = await svc('/rest/v1/game_runs', { method: 'POST', body: JSON.stringify(redovi) });
  tvrdi(ins.status === 201, 'priprema: ' + redovi.length + ' runova upisano', ins.status + ' ' + ins.tekst);

  const r = await izvjestaj(OD, DO);
  const j = r.b || {};
  tvrdi(r.status === 200 && j.razdoblje && j.razdoblje.dana === 7, 'izvještaj vraća razdoblje od 7 dana', r.status + ' ' + r.tekst.slice(0, 160));
  tvrdi(j.igraca === 4 && j.igara === 7, 'igraca 4 · igara 7 (S isključen, run bez odgovora nije igra)', JSON.stringify({ igraca: j.igraca, igara: j.igara }));
  tvrdi(j.izazova === 6, 'izazova 6 (A-ova druga igra 5.10. je vježba)', String(j.izazova));
  const d = j.dotaknuto || {};
  tvrdi(d.iskljuceno_pocetni === 2 && d.brojano === 7, 'dotaknuto: 2 isključena početna runa, 7 brojanih', JSON.stringify(d));
  tvrdi(d.runova_prijavljenih === d.brojano + d.iskljuceno_pocetni + d.iskljuceno_admin, 'dotaknuto se zbraja: pročitano = brojano + isključeno', JSON.stringify(d));
  const p = j.povratak || {};
  tvrdi(p.osnovica === 3 && p.sutra === 1 && p.ikad === 2, 'povratak: osnovica 3 (D nema sutra), sutra 1 (A), ikad 2 (A, B)', JSON.stringify(p));
  tvrdi(p.udio_sutra === 0.333 && p.prag_sutra === 0.3, 'udio_sutra 0.333 uz prag 0.30', JSON.stringify(p));
  const t = j.po_tjednu || [];
  tvrdi(t.length === 1 && t[0].tjedan === OD && t[0].igraca === 4 && t[0].igara === 7 && t[0].po_igracu === 1.75,
    'po tjednu: 5.10. → 4 igrača, 7 igara, 1,75 po igraču', JSON.stringify(t));
  const pd = j.po_danu || [];
  const dan = (x) => pd.find((e) => e.dan === x) || {};
  tvrdi(pd.length === 7 && dan('2026-10-05').igara === 3 && dan('2026-10-05').novih === 2 && dan('2026-10-10').igraca === 0,
    'po danu: 7 dana; 5.10. tri igre i dva nova igrača; 10.10. prazan dan je u popisu', JSON.stringify(pd));
  tvrdi(Array.isArray(j.po_predmetu) && j.po_predmetu.length === 1 && j.po_predmetu[0].predmet === 'te2' && j.po_predmetu[0].igara === 7,
    'po predmetu: te2 sa 7 igara', JSON.stringify(j.po_predmetu));

  const krivo = await izvjestaj(DO, OD);
  tvrdi(krivo.status >= 400 && krivo.tekst.includes('22023'), 'P1 od > do → 22023', krivo.status + ' ' + krivo.tekst.slice(0, 100));
  const predugo = await izvjestaj('2026-01-01', '2026-12-31');
  tvrdi(predugo.status >= 400 && predugo.tekst.includes('22023'), 'P1 > 120 dana → 22023', predugo.status + ' ' + predugo.tekst.slice(0, 100));

  const anon = await so.http('/rest/v1/rpc/game_pilot_izvjestaj', { method: 'POST',
    headers: { apikey: so.ANON, Authorization: 'Bearer ' + so.ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_od: OD, p_do: DO }) });
  const anonT = await anon.text();
  tvrdi(anon.status >= 400 && !anonT.includes('"igraca"'), 'P2 anon ne može zvati izvještaj', anon.status + ' ' + anonT.slice(0, 100));
  const jwt = await so.prijava(A.email, A.password);
  const pr = await so.rpc(jwt, 'game_pilot_izvjestaj', { p_od: OD, p_do: DO });
  tvrdi(pr.status >= 400 && !pr.tekst.includes('"igraca"'), 'P2 prijavljeni ne može zvati izvještaj', pr.status + ' ' + pr.tekst.slice(0, 100));
}

async function pometenost() {
  console.log('\n--- pometenost ---');
  await so.pometi();
  for (const id of stvoreni) {
    const u = await svc('/auth/v1/admin/users/' + id, { method: 'GET' });
    tvrdi(u.status === 404, 'Z račun ' + id.slice(0, 8) + '… ne postoji', String(u.status));
  }
  const ost = await izvjestaj(OD, DO);
  tvrdi(ost.b && ost.b.dotaknuto && ost.b.dotaknuto.runova_prijavljenih === 0, 'Z u testnom tjednu nije ostao nijedan run', ost.tekst.slice(0, 120));
}

let pometeno = false;
async function izlaz(kod) {
  if (!pometeno) { pometeno = true; await so.pometi().catch(() => {}); }
  process.exit(kod);
}
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { console.error('\n⚠️ prekid (' + sig + ') — pometam'); izlaz(130); });

(async () => {
  let pao = null;
  try { await glavno(); } catch (e) { pao = e; console.error('❌', e); }
  finally { pometeno = true; try { await pometenost(); } catch (e) { pao = pao || e; console.error('❌ pometenost', e); } }
  console.log(`\n${pal || pao ? '❌' : '✅'} ${ukupno - pal}/${ukupno} prošlo`);
  process.exit(pal || pao ? 1 : 0);
})();
