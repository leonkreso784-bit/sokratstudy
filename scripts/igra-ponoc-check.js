/* eslint-disable no-console */
// ===== IGRA faza 5/1 — odgovor na izazov preko PONOĆI, kroz pravi put (PostgREST + JWT) =====
// Pokreni: `npm run test:igra-ponoc`   (supabase/g5-igra-ponoc.sql mora biti primijenjen)
//
// Zašto: izazov vrijedi do ponoći (HR). Pitanje izdano u 23:59:50 i odgovoreno u 00:00:05 je stari kod
// odbijao GREŠKOM (22023 „izazov je zatvoren"), pa je igrač usred igre dobio ekran greške. km nisu bili
// izgubljeni (ljestvica broji run), ali kraj igre nije bio kraj. Sad `game_answer` zatvori run kao što to
// već radi `game_next_question`: {gotovo, razlog:'zatvoren_dan'} + stanje runa + mjesto tog dana.
//
// Ponoć se ne čeka: run dobije `dan` = jučer izravno u tablici (service key, STAGING), kao da je pitanje
// izdano prije ponoći. Odgovor se po zatvaranju NE broji (ni km ni život) — vrijedi stanje do ponoći.
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnik (@sokrat-test.invalid) se
//    pomete u `finally` i na prekid (njegovi runovi idu kaskadom).
//
//   P1  priprema: jednokratni korisnik otvori izazov dana i dobije pitanje
//   P2  odgovor POSLIJE ponoći → 200 {gotovo:true, razlog:'zatvoren_dan', izazov:true}, km/zivoti/broj/tocnih
//       nepromijenjeni, `mjesto` je objekt {mjesto, od}
//   P3  u bazi: run je gotov, ima `kraj`, nema otvorenog pitanja
//   P4  ponovljen odgovor na isti run → greška (nema pitanja), ne drugi kraj
//   Z   pometeno: računa nema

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

const SID = process.env.IGRA_PREDMET || 'te2';

let pal = 0, ukupno = 0;
const tvrdi = (uvjet, ime, detalj) => {
  ukupno++;
  if (uvjet) console.log('  ✅ ' + ime);
  else { pal++; console.log('  ❌ ' + ime + (detalj ? '  → ' + detalj : '')); }
};

const rpc = (tok, ime, tijelo) => so.rpc(tok, ime, tijelo || {});
const svc = async (put, opt) => {
  const r = await so.http(put, Object.assign({ headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=representation' }, so.svcHeaders()) }, opt));
  const t = await r.text();
  let b = null; try { b = t ? JSON.parse(t) : null; } catch (e) { b = t; }
  return { status: r.status, b };
};

const stvoreni = [];

async function glavno() {
  console.log('\n--- ponoć (' + SID + ', ' + so.ref() + ') ---');
  const k = await so.noviKorisnik({ prefiks: 'igra-ponoc' });
  k.jwt = await so.prijava(k.email, k.password);
  stvoreni.push(k.id);

  const s = await rpc(k.jwt, 'game_start_run', { p_subject: SID });
  tvrdi(s.status === 200 && s.json && s.json.run && s.json.izazov === true, 'P1 izazov dana otvoren (prvi run = izazov)', s.status + ' ' + s.tekst);
  if (!(s.json && s.json.run)) return;
  const run = s.json.run;
  const q = await rpc(k.jwt, 'game_next_question', { p_run: run });
  tvrdi(q.status === 200 && q.json && q.json.pitanje && Array.isArray(q.json.opcije), 'P1 pitanje izdano', q.status + ' ' + q.tekst.slice(0, 120));
  if (!(q.json && q.json.opcije)) return;

  // „ponoć": dan runa postaje jučer (HR), kao da je pitanje izdano prije ponoći
  const prije = await svc('/rest/v1/game_runs?id=eq.' + run + '&select=dan,km,zivoti,broj,tocnih', { method: 'GET' });
  const r0 = Array.isArray(prije.b) && prije.b[0];
  tvrdi(!!r0, 'P1 priprema: service key čita run', JSON.stringify(prije.b));
  if (!r0) return;
  const jucer = new Date(Date.parse(r0.dan + 'T12:00:00Z') - 864e5).toISOString().slice(0, 10);
  const pom = await svc('/rest/v1/game_runs?id=eq.' + run, { method: 'PATCH', body: JSON.stringify({ dan: jucer }) });
  tvrdi(pom.status === 200 && Array.isArray(pom.b) && pom.b[0] && pom.b[0].dan === jucer, 'P1 priprema: run pomaknut na ' + jucer, pom.status + ' ' + JSON.stringify(pom.b).slice(0, 120));

  const a = await rpc(k.jwt, 'game_answer', { p_run: run, p_odgovor: String(q.json.opcije[0]) });
  const d = a.json || {};
  tvrdi(a.status === 200 && d.gotovo === true && d.razlog === 'zatvoren_dan' && d.izazov === true,
    'P2 odgovor poslije ponoći → {gotovo:true, razlog:zatvoren_dan, izazov:true}', a.status + ' ' + a.tekst.slice(0, 200));
  tvrdi(d.km === r0.km && d.zivoti === r0.zivoti && d.broj === r0.broj && d.tocnih === r0.tocnih,
    'P2 odgovor se ne broji: km/zivoti/broj/tocnih kao do ponoći', JSON.stringify({ prije: r0, poslije: { km: d.km, zivoti: d.zivoti, broj: d.broj, tocnih: d.tocnih } }));
  tvrdi(d.mjesto && typeof d.mjesto.mjesto === 'number' && typeof d.mjesto.od === 'number', 'P2 `mjesto` je {mjesto, od}', JSON.stringify(d.mjesto));

  const posle = await svc('/rest/v1/game_runs?id=eq.' + run + '&select=gotovo,kraj,pitanje_kljuc,pitanje_izdano', { method: 'GET' });
  const r1 = Array.isArray(posle.b) && posle.b[0];
  tvrdi(r1 && r1.gotovo === true && r1.kraj && r1.pitanje_kljuc === null && r1.pitanje_izdano === null,
    'P3 u bazi: run gotov, ima kraj, nema otvorenog pitanja', JSON.stringify(posle.b));

  const opet = await rpc(k.jwt, 'game_answer', { p_run: run, p_odgovor: String(q.json.opcije[0]) });
  tvrdi(opet.status >= 400 && opet.tekst.includes('igra_nema_pitanja'), 'P4 ponovljen odgovor → igra_nema_pitanja (nema drugog kraja)', opet.status + ' ' + opet.tekst.slice(0, 120));
}

async function pometenost() {
  console.log('\n--- pometenost ---');
  await so.pometi();
  for (const id of stvoreni) {
    const u = await svc('/auth/v1/admin/users/' + id, { method: 'GET' });
    tvrdi(u.status === 404, 'Z račun ' + id.slice(0, 8) + '… ne postoji', String(u.status));
  }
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
