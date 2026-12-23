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
//   M     | 6.10. — ADMINISTRATOR         | isključen (dotaknuto.iskljuceno_admin = 1)
//   → igraca 4 · igara 7 (izazova 6) · povratak osnovica 3, sutra 1, ikad 2 · tjedan 5.10.: 4 igrača, 7 igara
//   LIGE:    L1 (vlasnik A; članovi A, B, M) · L2 (vlasnik M)           → osnovano 1 · ulazaka 2
//   DVOBOJI: A↔B oba završena · C↔M (isključen, M je admin) · A bez protivnika → stvoreno 2 · prihvaćeno 1 · završeno 1
//   GRANICA: razdoblje koje završava DANAS — E igra samo jučer (njegovo „sutra" je danas, još traje), F prvi dan
//            prekjučer−1 pa prekjučer → osnovica 1 (samo F), osnovica_do = prekjučer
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
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const kod = () => Array.from({ length: 6 }, () => ABC[Math.floor(Math.random() * ABC.length)]).join('');
const hrDan = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zagreb' }).format(new Date(ms));
const pomak = (dan, n) => new Date(Date.parse(dan + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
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
  const A = await novi('a'), B = await novi('b'), C = await novi('c'), D = await novi('d'), S = await novi('s'), M = await novi('m');
  const adm = await svc('/rest/v1/profiles?user_id=eq.' + M.id, { method: 'PATCH', headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=representation' }, so.svcHeaders()), body: JSON.stringify({ role: 'admin' }) });
  let jeAdmin = Array.isArray(adm.b) && adm.b.length === 1 && adm.b[0].role === 'admin';
  if (!jeAdmin) {
    const ins = await svc('/rest/v1/profiles', { method: 'POST', body: JSON.stringify({ user_id: M.id, role: 'admin' }) });
    jeAdmin = ins.status === 201;
  }
  tvrdi(jeAdmin, 'priprema: M je administrator (profiles.role)', adm.status + ' ' + adm.tekst);
  const ss = await svc('/rest/v1/game_seed_users', { method: 'POST', body: JSON.stringify({ user_id: S.id, razina: 2, predmeti: ['te2'] }) });
  tvrdi(ss.status === 201, 'priprema: S je početni igrač', ss.status + ' ' + ss.tekst);
  const redovi = [
    run(A.id, '2026-10-05'), run(A.id, '2026-10-05', 4, true), run(A.id, '2026-10-06'),
    run(B.id, '2026-10-05'), run(B.id, '2026-10-08'),
    run(C.id, '2026-10-07'), run(C.id, '2026-10-09', 0),
    run(D.id, '2026-10-11'),
    run(S.id, '2026-10-05'), run(S.id, '2026-10-06'),
    run(M.id, '2026-10-06')
  ];
  const ins = await svc('/rest/v1/game_runs', { method: 'POST', body: JSON.stringify(redovi) });
  tvrdi(ins.status === 201, 'priprema: ' + redovi.length + ' runova upisano', ins.status + ' ' + ins.tekst);

  // lige i dvoboji s poznatim ishodom
  const L1 = kod(), L2 = kod();
  const lg = await svc('/rest/v1/game_leagues', { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=representation' }, so.svcHeaders()),
    body: JSON.stringify([{ kod: L1, subject_id: 'te2', owner_id: A.id, nastala: '2026-10-06T10:00:00Z' }, { kod: L2, subject_id: 'te2', owner_id: M.id, nastala: '2026-10-06T10:00:00Z' }]) });
  const lid = (k) => ((Array.isArray(lg.b) ? lg.b : []).find((x) => x.kod === k) || {}).id;
  tvrdi(lg.status === 201 && lid(L1) && lid(L2), 'priprema: lige L1 i L2', lg.status + ' ' + lg.tekst.slice(0, 120));
  const cl = await svc('/rest/v1/game_league_members', { method: 'POST', body: JSON.stringify([
    { league_id: lid(L1), user_id: A.id, ulaz: '2026-10-06T10:00:00Z' }, { league_id: lid(L1), user_id: B.id, ulaz: '2026-10-07T10:00:00Z' },
    { league_id: lid(L1), user_id: M.id, ulaz: '2026-10-07T10:00:00Z' }, { league_id: lid(L2), user_id: M.id, ulaz: '2026-10-06T10:00:00Z' }]) });
  tvrdi(cl.status === 201, 'priprema: 4 članstva', cl.status + ' ' + cl.tekst.slice(0, 120));
  const rr = await svc('/rest/v1/game_runs?user_id=in.(' + A.id + ',' + B.id + ')&dan=eq.2026-10-05&izazov=eq.true&select=id,user_id', { method: 'GET' });
  const runOd = (u) => ((Array.isArray(rr.b) ? rr.b : []).find((x) => x.user_id === u) || {}).id;
  const dv = await svc('/rest/v1/game_duels', { method: 'POST', body: JSON.stringify([
    { subject_id: 'te2', dan: '2026-10-05', izazivac: A.id, run_a: runOd(A.id), protivnik: B.id, run_b: runOd(B.id), nastao: '2026-10-05T11:00:00Z' },
    { subject_id: 'te2', dan: '2026-10-07', izazivac: C.id, run_a: null, protivnik: M.id, run_b: null, nastao: '2026-10-07T11:00:00Z' },
    { subject_id: 'te2', dan: '2026-10-08', izazivac: A.id, run_a: null, protivnik: null, run_b: null, nastao: '2026-10-08T11:00:00Z' }]) });
  tvrdi(dv.status === 201 && runOd(A.id) && runOd(B.id), 'priprema: 3 dvoboja', dv.status + ' ' + dv.tekst.slice(0, 120));

  const r = await izvjestaj(OD, DO);
  const j = r.b || {};
  tvrdi(r.status === 200 && j.razdoblje && j.razdoblje.dana === 7, 'izvještaj vraća razdoblje od 7 dana', r.status + ' ' + r.tekst.slice(0, 160));
  tvrdi(j.igraca === 4 && j.igara === 7, 'igraca 4 · igara 7 (S isključen, run bez odgovora nije igra)', JSON.stringify({ igraca: j.igraca, igara: j.igara }));
  tvrdi(j.izazova === 6, 'izazova 6 (A-ova druga igra 5.10. je vježba)', String(j.izazova));
  const d = j.dotaknuto || {};
  tvrdi(d.iskljuceno_pocetni === 2 && d.iskljuceno_admin === 1 && d.brojano === 7, 'dotaknuto: 2 početna i 1 administratorski run isključeni, 7 brojanih', JSON.stringify(d));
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

  tvrdi(j.lige && j.lige.osnovano === 1 && j.lige.ulazaka === 2, 'lige: osnovano 1 (L2 je adminova) · ulazaka 2 (M se ne broji)', JSON.stringify(j.lige));
  tvrdi(j.dvoboji && j.dvoboji.stvoreno === 2 && j.dvoboji.prihvaceno === 1 && j.dvoboji.zavrseno === 1,
    'dvoboji: stvoreno 2 · prihvaćeno 1 · završeno 1 (C↔M isključen po protivniku)', JSON.stringify(j.dvoboji));

  // granica „sutra": razdoblje koje završava danas
  const danas = hrDan(Date.now());
  const E = await novi('e'), F = await novi('f');
  const g = await svc('/rest/v1/game_runs', { method: 'POST', body: JSON.stringify([
    run(E.id, pomak(danas, -1)), run(F.id, pomak(danas, -3)), run(F.id, pomak(danas, -2))]) });
  tvrdi(g.status === 201, 'priprema: E i F (granica)', g.status + ' ' + g.tekst.slice(0, 120));
  const gr = await izvjestaj(pomak(danas, -6), danas);
  const gp = (gr.b && gr.b.povratak) || {};
  tvrdi(gp.osnovica === 1 && gp.sutra === 1 && gp.osnovica_do === pomak(danas, -2),
    'granica: osnovica 1 (E-ov „sutra" je danas i ne ulazi), osnovica_do = ' + pomak(danas, -2), JSON.stringify(gp));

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
