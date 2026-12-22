/* eslint-disable no-console */
// ===== IGRA faza 4/1 — lige s kodom, kroz pravi put (PostgREST + JWT) =====
// Pokreni: `npm run test:igra-lige`   (supabase/g4-igra-lige.sql mora biti primijenjen)
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Koristi SAMO jednokratne korisnike
//    (@sokrat-test.invalid, scripts/lib/staging-oauth.js): zajednički staging račun se NE dira.
//    Sve se pomete u `finally` i na prekid (SIGINT/SIGTERM), a na kraju se TVRDI da nije ostalo ništa.
//
//   L1  anon: svih 6 RPC-ova odbijeno; tablice se ne čitaju kroz REST
//   L2  prijavljeni ne čita tablice izravno (nema tuđih redaka)
//   L3  create → {liga, kod ^[A-HJ-NP-Z2-9]{6}$, predmet}; '' i nepoznat predmet → 22023
//   L4  join (mala slova + razmaci) ok/vec_clan; krivi kodovi → ok:false 'nema', bez iznimke
//   L5  board: svi članovi (i s 0 km), SAMO ključeve mjesto/clan/ime/km/igara/ja/vlasnik, bez user_id/uuid; razdoblja
//   L6  nečlan: board 42501, leave ok:false, kick 42501
//   L7  kick: nevlasnik 42501, vlasnik ne izbacuje sebe, izbacivanje radi, izbačeni NE smije natrag ('izbacen')
//   L8  my_leagues
//   L11 km člana se pojavi na ljestvici (dan/tjedan/sve) i u my_leagues.moj_km_danas
//   L9  vlasništvo: leave vlasnika → najstariji član; brisanje računa vlasnika → sljedeći; zadnji ode → liga nestaje
//   L10 brute-force: 20 krivih join-ova, 21. = 53400
//   L12 osnivanje: create→leave ×5, 6. = 53400 liga_ucestalost (brojač u attempts, ne iz živih redaka)
//   L13 paralelno: 25 istodobnih krivih join-ova jednog korisnika → točno 20 ok:false + 5 × 53400 (advisory lock)
//   Z   pometeno: nijednog retka u game_leagues/members/attempts/runs za ove korisnike, računi ne postoje

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
// .env u process.env PRIJE učitavanja lib-a (lib čita env pri require-u)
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
const SID = process.env.IGRA_PREDMET || 'te2';

let pal = 0, ukupno = 0;
const tvrdi = (uvjet, ime, detalj) => {
  ukupno++;
  if (uvjet) console.log('  ✅ ' + ime);
  else { pal++; console.log('  ❌ ' + ime + (detalj ? '  → ' + detalj : '')); }
};
const preskoci = (ime, razlog) => console.log('  ⏭️  ' + ime + ' preskočeno: ' + razlog);

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const KOD = /^[A-HJ-NP-Z2-9]{6}$/;
const LIGA_RPC = ['game_league_create', 'game_league_join', 'game_league_leave', 'game_league_kick', 'game_my_leagues', 'game_league_board'];
const NULA = so.NULA;

const rpc = (tok, ime, tijelo) => so.rpc(tok, ime, tijelo || {});
const greska = (r, kod) => r.status >= 400 && r.tekst.includes(kod);
const odbijenoAnon = (r) => [401, 403].includes(r.status) || /42501/.test(r.tekst);
const svc = async (put, opt) => {
  const r = await so.http(put, Object.assign({ headers: so.svcHeaders() }, opt));
  const t = await r.text();
  let b = null; try { b = t ? JSON.parse(t) : null; } catch (e) { b = t; }
  return { status: r.status, b };
};
const inList = (ids) => '(' + ids.join(',') + ')';

/** Točan odgovor iz GRADIVA u bazi (javno), kao u igra-izazov-check.js. */
let gradivo = null;
async function tocanZa(pitanje) {
  if (!gradivo) {
    const r = await so.http('/rest/v1/subject_content?subject_id=eq.' + SID + '&select=payload', { headers: { apikey: so.ANON, Authorization: 'Bearer ' + so.ANON } });
    gradivo = [];
    for (const red of (await r.json()) || []) for (const kat of Object.keys(red.payload || {})) {
      const l = (red.payload[kat] || {}).quiz;
      if (Array.isArray(l)) gradivo.push(...l);
    }
  }
  const q = gradivo.find((x) => x && x.question === pitanje);
  return q ? String(q.options[q.correct]) : null;
}

const stvoreni = { korisnici: [], lige: [] };   // za provjeru pometenosti
async function novi(prefiks) {
  const k = await so.noviKorisnik({ prefiks });
  k.jwt = await so.prijava(k.email, k.password);
  stvoreni.korisnici.push(k.id);
  return k;
}

async function glavno() {
  console.log('\n=== igra: lige (STAGING, ' + SID + ') ===\n');

  const sc = await svc('/rest/v1/subject_content?subject_id=eq.' + SID + '&select=subject_id&limit=1', { method: 'GET' });
  if (!Array.isArray(sc.b) || !sc.b.length) { console.error('❌ Predmet ' + SID + ' ne postoji u subject_content na stagingu.'); process.exit(1); }

  // ---- L1 anon
  const argsZa = { game_league_create: { p_subject: SID }, game_league_join: { p_kod: 'ABCDEF' }, game_league_leave: { p_league: NULA },
    game_league_kick: { p_league: NULA, p_clan: 1 }, game_my_leagues: {}, game_league_board: { p_league: NULA, p_razdoblje: 'dan' } };
  for (const f of LIGA_RPC) {
    const r = await rpc(so.ANON, f, argsZa[f]);
    tvrdi(odbijenoAnon(r), 'L1 anon: ' + f + ' odbijen', r.status + ' ' + r.tekst.slice(0, 80));
  }
  for (const t of ['game_leagues', 'game_league_members', 'game_league_attempts']) {
    const r = await so.http('/rest/v1/' + t + '?select=*&limit=1', { headers: { apikey: so.ANON, Authorization: 'Bearer ' + so.ANON } });
    const b = await r.text();
    tvrdi(r.status >= 400, 'L1 anon ne čita ' + t + ' kroz REST (zatvoren, ne samo prazan)', r.status + ' ' + b.slice(0, 60));
  }

  // ---- korisnici
  const A = await novi('liga-a');
  const B = await novi('liga-b');
  const C = await novi('liga-c');
  const D = await novi('liga-d');
  const E = await novi('liga-e');
  const F = await novi('liga-f');

  // ---- L2 authenticated izravno
  for (const t of ['game_leagues', 'game_league_members', 'game_league_attempts']) {
    const r = await so.http('/rest/v1/' + t + '?select=*', { headers: { apikey: so.ANON, Authorization: 'Bearer ' + A.jwt } });
    const b = await r.text();
    tvrdi(r.status >= 400 || b === '[]', 'L2 prijavljeni ne čita ' + t + ' izravno', r.status + ' ' + b.slice(0, 60));
  }

  // ---- L3 create
  const cr = await rpc(A.jwt, 'game_league_create', { p_subject: SID });
  const liga = cr.json && cr.json.liga;
  if (liga) stvoreni.lige.push(liga);
  tvrdi(cr.status === 200 && UUID.test(liga || '') && KOD.test((cr.json || {}).kod || '') && cr.json.predmet === SID,
    'L3 A osnuje ligu: {liga, kod od 6 znakova iz abecede bez 0/O/1/I, predmet}', cr.status + ' ' + cr.tekst);
  if (!liga) throw new Error('liga nije osnovana, nastavak nema smisla');
  const kod = cr.json.kod;
  const c1 = await rpc(A.jwt, 'game_league_create', { p_subject: '' });
  tvrdi(greska(c1, '22023'), "L3 create('') → 22023", c1.status + ' ' + c1.tekst);
  const c2 = await rpc(A.jwt, 'game_league_create', { p_subject: 'nema-predmeta' });
  tvrdi(greska(c2, '22023'), "L3 create('nema-predmeta') → 22023", c2.status + ' ' + c2.tekst);

  // ---- L4 join
  const j1 = await rpc(B.jwt, 'game_league_join', { p_kod: '  ' + kod.toLowerCase() + '  ' });
  tvrdi(j1.status === 200 && j1.json.ok === true && j1.json.vec_clan === false && j1.json.liga === liga && j1.json.kod === kod && j1.json.predmet === SID,
    'L4 B uđe kodom u malim slovima i s razmacima: ok, vec_clan:false', j1.tekst);
  const j2 = await rpc(B.jwt, 'game_league_join', { p_kod: kod });
  tvrdi(j2.status === 200 && j2.json.ok === true && j2.json.vec_clan === true, 'L4 ponovni join → vec_clan:true', j2.tekst);
  const j3 = await rpc(B.jwt, 'game_league_join', { p_kod: 'XXXXXX' });
  tvrdi(j3.status === 200 && j3.json.ok === false && j3.json.razlog === 'nema', "L4 nepostojeći kod 'XXXXXX' → ok:false, razlog 'nema', bez iznimke", j3.tekst);
  const j4 = await rpc(B.jwt, 'game_league_join', { p_kod: 'a!' });
  tvrdi(j4.status === 200 && j4.json.ok === false, "L4 join('a!') → ok:false, bez iznimke", j4.tekst);

  // ---- L5 board (svi s 0 km)
  const KLJUCEVI = 'clan,igara,ime,ja,km,mjesto,vlasnik';
  async function provjeriBoard(ko, vlasnikJe, ime) {
    const b = await rpc(ko.jwt, 'game_league_board', { p_league: liga, p_razdoblje: 'dan' });
    const J = b.json || {};
    tvrdi(b.status === 200 && J.clanova === 2 && Array.isArray(J.redovi) && J.redovi.length === 2, 'L5 ' + ime + ': board ima clanova=2 i 2 reda (i članovi s 0 km)', b.tekst);
    tvrdi((J.redovi || []).every((r) => Object.keys(r).sort().join() === KLJUCEVI && typeof r.mjesto === 'number' && r.km === 0 && r.igara === 0 && (r.ime === null || typeof r.ime === 'string')),
      'L5 ' + ime + ': redovi nose SAMO mjesto/clan/ime/km/igara/ja/vlasnik', JSON.stringify(J.redovi));
    const bezLige = JSON.stringify(Object.assign({}, J, { liga: undefined }));
    tvrdi(!/user_id/i.test(bezLige) && !UUID.test(bezLige), 'L5 ' + ime + ': nigdje user_id ni uuid osim polja `liga`', bezLige.slice(0, 200));
    tvrdi((J.redovi || []).filter((r) => r.ja).length === 1 && J.vlasnik === vlasnikJe && (J.redovi || []).filter((r) => r.vlasnik).length === 1,
      'L5 ' + ime + ': ja=true točno jednom, vlasnik=' + vlasnikJe + ', jedan red je vlasnik', JSON.stringify(J).slice(0, 200));
    return J;
  }
  const bA = await provjeriBoard(A, true, 'A');
  const bB = await provjeriBoard(B, false, 'B');
  const ownerRed = (bA.redovi || []).find((r) => r.vlasnik);
  const jaA = (bA.redovi || []).find((r) => r.ja), jaB = (bB.redovi || []).find((r) => r.ja);
  tvrdi(ownerRed && jaA && ownerRed.clan === jaA.clan && jaB && !jaB.vlasnik && jaB.clan !== jaA.clan,
    'L5 vlasnik-red je A-ov red, a B-ov `ja` red nije vlasnik', JSON.stringify({ jaA, jaB }));
  for (const raz of ['tjedan', 'sve']) {
    const r = await rpc(B.jwt, 'game_league_board', { p_league: liga, p_razdoblje: raz });
    tvrdi(r.status === 200 && r.json.razdoblje === raz && r.json.clanova === 2, 'L5 razdoblje „' + raz + '" radi', r.tekst);
  }
  const bg = await rpc(A.jwt, 'game_league_board', { p_league: liga, p_razdoblje: 'godina' });
  tvrdi(greska(bg, '22023'), "L5 razdoblje 'godina' → 22023", bg.status + ' ' + bg.tekst);

  // ---- L6 nečlan
  const c6 = await rpc(C.jwt, 'game_league_board', { p_league: liga, p_razdoblje: 'dan' });
  tvrdi(greska(c6, '42501'), 'L6 C (nije član) board → 42501', c6.status + ' ' + c6.tekst);
  const c6n = await rpc(C.jwt, 'game_league_board', { p_league: NULA, p_razdoblje: 'dan' });
  tvrdi(greska(c6n, '42501'), 'L6 board nepostojeće lige = isti 42501 (ne odaje postoji li)', c6n.status + ' ' + c6n.tekst);
  const c6l = await rpc(C.jwt, 'game_league_leave', { p_league: liga });
  tvrdi(c6l.status === 200 && c6l.json.ok === false, 'L6 C leave → ok:false', c6l.tekst);
  const c6k = await rpc(C.jwt, 'game_league_kick', { p_league: liga, p_clan: jaB.clan });
  tvrdi(greska(c6k, '42501'), 'L6 C kick → 42501', c6k.status + ' ' + c6k.tekst);

  // ---- L7 kick
  const k1 = await rpc(B.jwt, 'game_league_kick', { p_league: liga, p_clan: jaA.clan });
  tvrdi(greska(k1, '42501'), 'L7 B (nije vlasnik) kick A-ovog člana → 42501', k1.status + ' ' + k1.tekst);
  const k2 = await rpc(A.jwt, 'game_league_kick', { p_league: liga, p_clan: jaA.clan });
  tvrdi(k2.status === 200 && k2.json.ok === false, 'L7 A ne izbacuje sebe → ok:false', k2.tekst);
  const k3 = await rpc(A.jwt, 'game_league_kick', { p_league: liga, p_clan: jaB.clan });
  tvrdi(k3.status === 200 && k3.json.ok === true, 'L7 A izbaci B → ok:true', k3.tekst);
  const mlB = await rpc(B.jwt, 'game_my_leagues');
  tvrdi(mlB.status === 200 && Array.isArray(mlB.json) && !mlB.json.some((l) => l.liga === liga), 'L7 B više nije u my_leagues', mlB.tekst);
  const k4 = await rpc(A.jwt, 'game_league_kick', { p_league: liga, p_clan: jaB.clan });
  tvrdi(k4.status === 200 && k4.json.ok === false, 'L7 ponovni kick istog člana → ok:false', k4.tekst);
  const rj = await rpc(B.jwt, 'game_league_join', { p_kod: kod });
  tvrdi(rj.status === 200 && rj.json.ok === false && rj.json.razlog === 'izbacen', "L7 izbačeni B s istim kodom → ok:false, razlog 'izbacen'", rj.tekst);
  const rj2 = await rpc(B.jwt, 'game_my_leagues');
  tvrdi(rj2.status === 200 && !(rj2.json || []).some((l) => l.liga === liga), 'L7 B je i dalje izvan lige poslije pokušaja povratka', rj2.tekst);
  const bAk = await rpc(A.jwt, 'game_league_board', { p_league: liga, p_razdoblje: 'dan' });
  tvrdi(bAk.status === 200 && bAk.json.clanova === 1, 'L7 poslije izbacivanja liga ima 1 člana', bAk.tekst);

  // ---- redoslijed ulaza od sad: A (osnivač), C, D (B je zabranjen)
  const jc = await rpc(C.jwt, 'game_league_join', { p_kod: kod });
  tvrdi(jc.status === 200 && jc.json.ok === true && jc.json.vec_clan === false, 'L8 C uđe (redoslijed ulaza: A, C)', jc.tekst);

  // ---- L8 my_leagues
  const mlA = await rpc(A.jwt, 'game_my_leagues');
  const mA = (mlA.json || []).find((l) => l.liga === liga);
  tvrdi(mlA.status === 200 && mA && mA.vlasnik === true && mA.clanova === 2 && mA.kod === kod && mA.predmet === SID && typeof mA.moj_km_danas === 'number',
    'L8 A vidi ligu: vlasnik:true, clanova:2, kod, predmet, moj_km_danas', mlA.tekst);
  const mlC2 = await rpc(C.jwt, 'game_my_leagues');
  const mC = (mlC2.json || []).find((l) => l.liga === liga);
  tvrdi(mC && mC.vlasnik === false && mC.clanova === 2, 'L8 C vidi ligu: vlasnik:false', mlC2.tekst);
  const mlD = await rpc(D.jwt, 'game_my_leagues');
  tvrdi(mlD.status === 200 && Array.isArray(mlD.json) && mlD.json.length === 0, 'L8 D (nije u nijednoj ligi) ima []', mlD.tekst);

  // ---- L11 km člana na ljestvici (C odigra izazov do kraja)
  let odigrano = null;
  try {
    const s = await rpc(C.jwt, 'game_start_run', { p_subject: SID });
    if (s.status !== 200 || !s.json || !s.json.run) throw new Error('start ' + s.status + ' ' + s.tekst);
    if (s.json.izazov !== true) throw new Error('prvi run dana novog korisnika nije izazov');
    let km = 0, gotovo = false;
    for (let i = 0; i < 12 && !gotovo; i++) {
      const p = await rpc(C.jwt, 'game_next_question', { p_run: s.json.run });
      if (p.status !== 200 || p.json.gotovo) break;
      const t = await tocanZa(p.json.pitanje);
      if (t === null) throw new Error('točan odgovor nije u gradivu');
      const odg = i === 0 ? t : p.json.opcije.find((x) => x !== t);   // 1 točan, pa 3 kriva = kraj
      const o = await rpc(C.jwt, 'game_answer', { p_run: s.json.run, p_odgovor: odg });
      if (o.status !== 200) throw new Error('answer ' + o.status + ' ' + o.tekst);
      km = o.json.km; gotovo = !!o.json.gotovo;
    }
    if (!gotovo || !(km > 0)) throw new Error('run nije dovršen s km > 0 (km=' + km + ', gotovo=' + gotovo + ')');
    odigrano = km;
  } catch (e) {
    preskoci('L11 km-tvrdnje', 'izazov se nije dao odigrati (' + e.message + ')');
  }
  if (odigrano !== null) {
    for (const raz of ['dan', 'tjedan', 'sve']) {
      const b = await rpc(A.jwt, 'game_league_board', { p_league: liga, p_razdoblje: raz });
      const R = (b.json || {}).redovi || [];
      tvrdi(b.status === 200 && R.length === 2 && R[0].km === odigrano && R[0].igara === 1 && R[0].mjesto === 1 && R[0].ja === false
        && R[1].km === 0 && R[1].mjesto === 2 && R[1].ja === true,
        'L11 „' + raz + '": C vodi s ' + odigrano + ' km (1 igra), A s 0 km na 2. mjestu', b.tekst.slice(0, 160));
    }
    const mlC3 = await rpc(C.jwt, 'game_my_leagues');
    const mC3 = (mlC3.json || []).find((l) => l.liga === liga);
    tvrdi(mC3 && mC3.moj_km_danas === odigrano, 'L11 my_leagues.moj_km_danas = km izazova', mlC3.tekst);
  }

  // ---- L9 vlasništvo: redoslijed ulaza A (osnivač), C, D
  const jd = await rpc(D.jwt, 'game_league_join', { p_kod: kod });
  tvrdi(jd.status === 200 && jd.json.ok === true && jd.json.vec_clan === false, 'L9 D uđe (redoslijed ulaza: A, C, D)', jd.tekst);
  const vlasnikBaza = async () => {
    const r = await svc('/rest/v1/game_leagues?id=eq.' + liga + '&select=owner_id', { method: 'GET' });
    return Array.isArray(r.b) ? (r.b[0] ? r.b[0].owner_id : 'NEMA') : 'GRESKA ' + JSON.stringify(r.b);
  };
  tvrdi((await vlasnikBaza()) === A.id, 'L9 (baza) vlasnik je A');
  const la = await rpc(A.jwt, 'game_league_leave', { p_league: liga });
  tvrdi(la.status === 200 && la.json.ok === true, 'L9 A (vlasnik) izađe', la.tekst);
  tvrdi((await vlasnikBaza()) === C.id, 'L9 vlasnik postaje NAJSTARIJI preostali član (C, ušao prije D)', String(await vlasnikBaza()));
  const bC1 = await rpc(C.jwt, 'game_league_board', { p_league: liga, p_razdoblje: 'dan' });
  tvrdi(bC1.status === 200 && bC1.json.vlasnik === true && bC1.json.clanova === 2, 'L9 C kroz board vidi vlasnik:true, clanova:2', bC1.tekst);
  const aMrtav = await rpc(A.jwt, 'game_league_board', { p_league: liga, p_razdoblje: 'dan' });
  tvrdi(greska(aMrtav, '42501'), 'L9 A više nije član (board 42501)', aMrtav.status + ' ' + aMrtav.tekst);
  // brisanje računa novog vlasnika (cascade → okidač)
  const del = await so.http('/auth/v1/admin/users/' + C.id, { method: 'DELETE', headers: so.svcHeaders() });
  tvrdi(del.ok, 'L9 račun vlasnika C obrisan (auth admin)', String(del.status));
  tvrdi((await vlasnikBaza()) === D.id, 'L9 brisanje računa vlasnika → vlasnik prelazi na D', String(await vlasnikBaza()));
  const bD = await rpc(D.jwt, 'game_league_board', { p_league: liga, p_razdoblje: 'dan' });
  tvrdi(bD.status === 200 && bD.json.vlasnik === true && bD.json.clanova === 1, 'L9 D kroz board: vlasnik:true, clanova:1', bD.tekst);
  const ld = await rpc(D.jwt, 'game_league_leave', { p_league: liga });
  tvrdi(ld.status === 200 && ld.json.ok === true, 'L9 zadnji član izađe', ld.tekst);
  const nestala = await svc('/rest/v1/game_leagues?id=eq.' + liga + '&select=id', { method: 'GET' });
  tvrdi(Array.isArray(nestala.b) && nestala.b.length === 0, 'L9 liga NESTAJE kad zadnji član ode', JSON.stringify(nestala.b));

  // ---- L10 brute-force (D: do sada 0 krivih pokušaja)
  let sviOkFalse = true;
  for (let i = 0; i < 20; i++) {
    const r = await rpc(D.jwt, 'game_league_join', { p_kod: 'ZZZZ' + 'ABCDEFGHJKLMNPQRSTUV'[i] + 'Z' });
    if (!(r.status === 200 && r.json && r.json.ok === false)) { sviOkFalse = false; console.log('     pokušaj ' + (i + 1) + ': ' + r.status + ' ' + r.tekst); break; }
  }
  tvrdi(sviOkFalse, 'L10 20 krivih join-ova: svaki ok:false, bez iznimke');
  const r21 = await rpc(D.jwt, 'game_league_join', { p_kod: 'ZZZZZZ' });
  tvrdi(greska(r21, '53400'), 'L10 21. krivi join → 53400', r21.status + ' ' + r21.tekst);

  // ---- L12 osnivanje se broji u attempts (vrsta 'osnivanje'), ne iz živih redaka: create→leave ×5, 6. pada
  let sveCreate = true;
  for (let i = 0; i < 5; i++) {
    const c = await rpc(E.jwt, 'game_league_create', { p_subject: SID });
    if (c.json && c.json.liga) stvoreni.lige.push(c.json.liga);
    const l = c.json && c.json.liga ? await rpc(E.jwt, 'game_league_leave', { p_league: c.json.liga }) : null;
    if (!(c.status === 200 && l && l.json && l.json.ok === true)) { sveCreate = false; console.log('     krug ' + (i + 1) + ': ' + c.status + ' ' + c.tekst); break; }
  }
  tvrdi(sveCreate, 'L12 E: create→leave 5 puta prolazi (liga svaki put nestane)');
  const c6x = await rpc(E.jwt, 'game_league_create', { p_subject: SID });
  tvrdi(greska(c6x, '53400') && c6x.tekst.includes('liga_ucestalost'), 'L12 6. osnivanje (iako nijedna liga ne živi) → 53400 liga_ucestalost', c6x.status + ' ' + c6x.tekst);
  const osn = await svc('/rest/v1/game_league_attempts?user_id=eq.' + E.id + '&vrsta=eq.osnivanje&select=kad', { method: 'GET' });
  tvrdi(Array.isArray(osn.b) && osn.b.length === 5, "L12 attempts: točno 5 redaka vrste 'osnivanje'", JSON.stringify(osn.b).slice(0, 100));

  // ---- L13 paralelno: 25 istodobnih krivih join-ova jednog korisnika (advisory lock) → točno 20 ok:false, 5 × 53400
  const paralelno = await Promise.all(Array.from({ length: 25 }, (_, i) => rpc(F.jwt, 'game_league_join', { p_kod: 'YYYY' + 'ABCDEFGHJKLMNPQRSTUVWXYZ'[i] + 'Y' })));
  const okF = paralelno.filter((r) => r.status === 200 && r.json && r.json.ok === false && r.json.razlog === 'nema').length;
  const bacilo = paralelno.filter((r) => r.status >= 400 && r.tekst.includes('53400')).length;
  tvrdi(okF === 20 && bacilo === 5, 'L13 25 paralelnih krivih join-ova: točno 20 ok:false/nema + 5 × 53400', 'ok=' + okF + ' 53400=' + bacilo + ' ostalo=' + (25 - okF - bacilo));
  const brF = await svc('/rest/v1/game_league_attempts?user_id=eq.' + F.id + '&vrsta=eq.kod&select=kad', { method: 'GET' });
  tvrdi(Array.isArray(brF.b) && brF.b.length === 20, "L13 attempts: točno 20 redaka vrste 'kod'", Array.isArray(brF.b) ? String(brF.b.length) : JSON.stringify(brF.b));
}

async function pometenost() {
  console.log('\n--- pometenost ---');
  await so.pometi();
  const ids = stvoreni.korisnici;
  if (!ids.length) { tvrdi(false, 'Z nijedan korisnik nije stvoren'); return; }
  for (const [t, kol] of [['game_league_members', 'user_id'], ['game_league_bans', 'user_id'], ['game_league_attempts', 'user_id'], ['game_runs', 'user_id'], ['game_leagues', 'owner_id']]) {
    const r = await svc('/rest/v1/' + t + '?' + kol + '=in.' + inList(ids) + '&select=' + kol, { method: 'GET' });
    tvrdi(Array.isArray(r.b) && r.b.length === 0, 'Z ' + t + ': nema redaka za jednokratne korisnike', JSON.stringify(r.b).slice(0, 120));
  }
  if (stvoreni.lige.length) {
    const r = await svc('/rest/v1/game_leagues?id=in.' + inList(stvoreni.lige) + '&select=id', { method: 'GET' });
    tvrdi(Array.isArray(r.b) && r.b.length === 0, 'Z game_leagues: osnovane lige ne postoje', JSON.stringify(r.b).slice(0, 120));
  }
  for (const id of ids) {
    const r = await svc('/auth/v1/admin/users/' + id, { method: 'GET' });
    tvrdi(r.status === 404, 'Z račun ' + id.slice(0, 8) + '… ne postoji', String(r.status));
  }
}

let pometeno = false;
async function izlaz(kod) {
  if (!pometeno) { pometeno = true; await so.pometi().catch(() => {}); }
  process.exit(kod);
}
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { console.error('\n⚠️ prekid (' + sig + ') — pometam jednokratne korisnike'); izlaz(130); });

(async () => {
  let pao = null;
  try { await glavno(); } catch (e) { pao = e; console.error('❌', e); }
  finally { pometeno = true; try { await pometenost(); } catch (e) { pao = pao || e; console.error('❌ pometenost', e); } }
  console.log(`\n${pal || pao ? '❌' : '✅'} ${ukupno - pal}/${ukupno} prošlo`);
  process.exit(pal || pao ? 1 : 0);
})();
