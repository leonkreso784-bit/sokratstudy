/* eslint-disable no-console */
// ===== IGRA faza 4/H — održavanje i moderacija nadimka, kroz pravi put (PostgREST + JWT) =====
// Pokreni: `npm run test:igra-odrzavanje`   (supabase/g4h-igra-odrzavanje.sql mora biti primijenjen)
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici (@sokrat-test.invalid) se
//    pometu u `finally` i na prekid. Zajednički admin račun (STAGING_TEST_ADMIN_*) se samo PRIJAVLJUJE
//    i zove `admin_clear_handle` nad nadimkom JEDNOKRATNOG korisnika — njegovo stanje se ne mijenja.
//    Rezervacija koju test stvori (reserved_handles) se briše u `finally`.
//
//   O1  anon: `_igra_odrzavanje` i `admin_clear_handle` odbijeni
//   O2  prijavljeni NE-admin: `_igra_odrzavanje` odbijen; `admin_clear_handle` → 42501
//   O3  admin (preskače se bez STAGING_TEST_ADMIN_*): neispravan nadimak → 22023
//   O4  admin: nadimak jednokratnog korisnika se očisti (uklonjeno 1, handle u bazi null), ostane rezerviran,
//       a drugi korisnik ga NE može postaviti (handle_reserved)
//   Z   pometeno: nema rezervacije, računa ni profile_identity retka

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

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

let pal = 0, ukupno = 0;
const tvrdi = (uvjet, ime, detalj) => {
  ukupno++;
  if (uvjet) console.log('  ✅ ' + ime);
  else { pal++; console.log('  ❌ ' + ime + (detalj ? '  → ' + detalj : '')); }
};
const preskoci = (ime, razlog) => console.log('  ⏭️  ' + ime + ' preskočeno: ' + razlog);

const rpc = (tok, ime, tijelo) => so.rpc(tok, ime, tijelo || {});
const greska = (r, kod) => r.status >= 400 && r.tekst.includes(kod);
const odbijenoAnon = (r) => [401, 403].includes(r.status) || /42501/.test(r.tekst);
const svc = async (put, opt) => {
  const r = await so.http(put, Object.assign({ headers: so.svcHeaders() }, opt));
  const t = await r.text();
  let b = null; try { b = t ? JSON.parse(t) : null; } catch (e) { b = t; }
  return { status: r.status, b };
};

const stvoreni = { korisnici: [], nadimci: [] };
async function novi(prefiks) {
  const k = await so.noviKorisnik({ prefiks });
  k.jwt = await so.prijava(k.email, k.password);
  stvoreni.korisnici.push(k.id);
  return k;
}
async function ukloniRezervacije() {
  for (const h of stvoreni.nadimci) await svc('/rest/v1/reserved_handles?handle=eq.' + h, { method: 'DELETE' }).catch(() => {});
}

async function ukloniZapise() {
  for (const h of stvoreni.nadimci) await svc('/rest/v1/mod_actions?target_id=eq.' + h, { method: 'DELETE' }).catch(() => {});
}

async function glavno() {
  console.log('\n=== igra: održavanje i moderacija nadimka (STAGING) ===\n');
  const nadimak = 'ot' + crypto.randomBytes(5).toString('hex');   // 12 znakova, a-f0-9
  stvoreni.nadimci.push(nadimak);

  // ---- O1 anon
  const o1a = await rpc(so.ANON, '_igra_odrzavanje', {});
  tvrdi(/"code":"42501"/.test(o1a.tekst), 'O1 anon: _igra_odrzavanje odbijen', o1a.status + ' ' + o1a.tekst);
  const o1b = await rpc(so.ANON, 'admin_clear_handle', { p_handle: nadimak });
  tvrdi(odbijenoAnon(o1b), 'O1 anon: admin_clear_handle odbijen', o1b.status + ' ' + o1b.tekst);

  // ---- O2 prijavljeni ne-admin
  const A = await novi('odrz-a');
  const B = await novi('odrz-b');
  const o2a = await rpc(A.jwt, '_igra_odrzavanje', {});
  tvrdi(/"code":"42501"/.test(o2a.tekst), 'O2 ne-admin: _igra_odrzavanje odbijen', o2a.status + ' ' + o2a.tekst);
  const o2b = await rpc(A.jwt, 'admin_clear_handle', { p_handle: nadimak });
  tvrdi(greska(o2b, '42501'), 'O2 ne-admin: admin_clear_handle → 42501', o2b.status + ' ' + o2b.tekst);

  // ---- O3/O4 admin
  const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
  if (!em || !pw) { preskoci('O3/O4 admin', 'nema STAGING_TEST_ADMIN_EMAIL/PASSWORD'); return; }
  const admin = await so.prijava(em, pw);
  const jeAdmin = await rpc(admin, 'is_admin', {});
  tvrdi(jeAdmin.json === true, 'O3 priprema: STAGING admin račun je is_admin()', jeAdmin.tekst);
  if (jeAdmin.json !== true) return;

  const lose = await rpc(admin, 'admin_clear_handle', { p_handle: 'Loš nadimak!' });
  tvrdi(greska(lose, '22023'), 'O3 admin: neispravan nadimak → 22023', lose.status + ' ' + lose.tekst);
  const prazno = await rpc(admin, 'admin_clear_handle', { p_handle: '' });
  tvrdi(greska(prazno, '22023'), "O3 admin: prazan nadimak → 22023", prazno.status + ' ' + prazno.tekst);

  const post = await rpc(A.jwt, 'set_profile_handle', { p_handle: nadimak });
  tvrdi(post.status === 200 && post.json && post.json.handle === nadimak, 'O4 priprema: A postavi nadimak', post.status + ' ' + post.tekst);
  const cl = await rpc(admin, 'admin_clear_handle', { p_handle: nadimak });
  tvrdi(cl.status === 200 && cl.json && cl.json.ok === true && cl.json.uklonjeno === 1, 'O4 admin: nadimak očišćen, {ok:true, uklonjeno:1}', cl.status + ' ' + cl.tekst);
  const red = await svc('/rest/v1/profile_identity?user_id=eq.' + A.id + '&select=handle', { method: 'GET' });
  tvrdi(Array.isArray(red.b) && red.b.length === 1 && red.b[0].handle === null, 'O4 handle korisnika A je u bazi null', JSON.stringify(red.b));
  const pb = await rpc(B.jwt, 'set_profile_handle', { p_handle: nadimak });
  tvrdi(pb.status >= 400 && pb.tekst.includes('handle_reserved'), 'O4 B ne može postaviti očišćeni nadimak (handle_reserved)', pb.status + ' ' + pb.tekst);
  const cl2 = await rpc(admin, 'admin_clear_handle', { p_handle: nadimak });
  tvrdi(cl2.status === 200 && cl2.json && cl2.json.ok === true && cl2.json.uklonjeno === 0, 'O4 ponovljeno čišćenje je idempotentno (uklonjeno 0)', cl2.status + ' ' + cl2.tekst);

  // ---- O5 zabrana novog nadimka poslije moderacije (g5c): bez nje uklanjanje traje dok se ne upiše sljedeće ime
  const drugi = 'ou' + crypto.randomBytes(5).toString('hex');
  const p5 = await rpc(A.jwt, 'set_profile_handle', { p_handle: drugi });
  tvrdi(p5.status >= 400 && p5.tekst.includes('handle_cooldown'), 'O5 A ne može odmah uzeti DRUGI nadimak (handle_cooldown)', p5.status + ' ' + p5.tekst);
  const red5 = await svc('/rest/v1/profile_identity?user_id=eq.' + A.id + '&select=handle,handle_blocked_until', { method: 'GET' });
  const do5 = Array.isArray(red5.b) && red5.b[0] && red5.b[0].handle_blocked_until ? Date.parse(red5.b[0].handle_blocked_until) : NaN;
  const dana = (do5 - Date.now()) / 86400000;
  tvrdi(Array.isArray(red5.b) && red5.b.length === 1 && red5.b[0].handle === null && dana > 29.9 && dana < 30.1,
    'O5 handle je i dalje null, zabrana traje 30 dana', JSON.stringify(red5.b));
  // kontrola: B nije moderiran, pa smije postaviti nadimak — zabrana je po korisniku, ne opća
  const drugiB = 'ov' + crypto.randomBytes(5).toString('hex');
  const p5b = await rpc(B.jwt, 'set_profile_handle', { p_handle: drugiB });
  tvrdi(p5b.status === 200 && p5b.json && p5b.json.handle === drugiB, 'O5 kontrola: nemoderirani B postavlja nadimak', p5b.status + ' ' + p5b.tekst);
  // kontrola: kad zabrana istekne, A opet smije (rok pomaknut u prošlost servisnim ključem)
  const pom = await svc('/rest/v1/profile_identity?user_id=eq.' + A.id, { method: 'PATCH', body: JSON.stringify({ handle_blocked_until: new Date(Date.now() - 60000).toISOString() }) });
  tvrdi(pom.status >= 200 && pom.status < 300, 'O5 priprema: rok zabrane pomaknut u prošlost', String(pom.status) + ' ' + JSON.stringify(pom.b));
  const p5c = await rpc(A.jwt, 'set_profile_handle', { p_handle: drugi });
  tvrdi(p5c.status === 200 && p5c.json && p5c.json.handle === drugi, 'O5 poslije isteka zabrane A postavlja nadimak', p5c.status + ' ' + p5c.tekst);

  // ---- O6 zapis moderacije (mod_actions): tko, kome, što — i klijent ga ne vidi
  const zap = await svc('/rest/v1/mod_actions?target_id=eq.' + nadimak + '&select=action,actor_id,target_user,target_kind,detail&order=id.asc', { method: 'GET' });
  const z = Array.isArray(zap.b) ? zap.b : [];
  tvrdi(z.length === 2, 'O6 dva poziva čišćenja = dva zapisa', JSON.stringify(zap.b));
  tvrdi(z[0] && z[0].action === 'handle_cleared' && z[0].target_kind === 'handle' && z[0].target_user === A.id && !!z[0].actor_id && z[0].actor_id !== A.id && z[0].detail && z[0].detail.uklonjeno === 1,
    'O6 prvi zapis: handle_cleared, meta = A, izvršitelj = admin, uklonjeno 1', JSON.stringify(z[0]));
  tvrdi(z[1] && z[1].target_user === null && z[1].detail && z[1].detail.uklonjeno === 0, 'O6 drugi zapis: nikome nije uklonjen (meta null, uklonjeno 0)', JSON.stringify(z[1]));
  for (const [tko, tok] of [['anon', so.ANON], ['prijavljeni ne-admin', A.jwt], ['admin', admin]]) {
    const c = await so.http('/rest/v1/mod_actions?select=id&limit=1', { headers: { apikey: so.ANON, Authorization: 'Bearer ' + tok } });
    const ct = await c.text();
    tvrdi(c.status >= 400 && /42501/.test(ct), 'O6 ' + tko + ': mod_actions se ne čita izravno (42501)', c.status + ' ' + ct.slice(0, 160));
  }
}

async function pometenost() {
  console.log('\n--- pometenost ---');
  await ukloniRezervacije();
  await ukloniZapise();
  await so.pometi();
  const zm = await svc('/rest/v1/mod_actions?target_id=in.(' + stvoreni.nadimci.join(',') + ')&select=id', { method: 'GET' });
  tvrdi(Array.isArray(zm.b) && zm.b.length === 0, 'Z mod_actions: test-zapisi uklonjeni', JSON.stringify(zm.b));
  const r = await svc('/rest/v1/reserved_handles?handle=in.(' + stvoreni.nadimci.join(',') + ')&select=handle', { method: 'GET' });
  tvrdi(Array.isArray(r.b) && r.b.length === 0, 'Z reserved_handles: test-rezervacija uklonjena', JSON.stringify(r.b));
  for (const id of stvoreni.korisnici) {
    const u = await svc('/auth/v1/admin/users/' + id, { method: 'GET' });
    tvrdi(u.status === 404, 'Z račun ' + id.slice(0, 8) + '… ne postoji', String(u.status));
  }
  if (stvoreni.korisnici.length) {
    const p = await svc('/rest/v1/profile_identity?user_id=in.(' + stvoreni.korisnici.join(',') + ')&select=user_id', { method: 'GET' });
    tvrdi(Array.isArray(p.b) && p.b.length === 0, 'Z profile_identity: nema redaka za jednokratne korisnike', JSON.stringify(p.b));
  }
}

let pometeno = false;
async function izlaz(kod) {
  if (!pometeno) { pometeno = true; await ukloniRezervacije(); await ukloniZapise(); await so.pometi().catch(() => {}); }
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
