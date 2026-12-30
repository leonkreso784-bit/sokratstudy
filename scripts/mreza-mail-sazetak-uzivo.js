/* eslint-disable no-console */
// ===== MREŽA — mail-sažetak na STAGING-u: baza → Edge `mail-sazetak` → Resend → odjava =====
// Pokreni: `npm run test:mreza-mail-sazetak:uzivo`   (m9-mail-sazetak.sql te Edge `mail-sazetak` i `mail-unsubscribe` moraju biti gore)
//
// Pravila baze mjeri `mreza-mail-sazetak-check.js` (lokalno, bez mreže); ovdje je samo ono što traži pravi poslužitelj.
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. ŠALJE mail samo ako poslužitelj potvrdi preusmjeravanje (`MAIL_REDIRECT_TO`).
// ⚠️ Raspored (5 min) može poslati prije našeg poziva: ishod je isti, pa se mjeri STANJE, a ne tko je poslao.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { pathToFileURL } = require('url');

for (const line of fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}
const so = require('./lib/staging-oauth');
const STAGING_REF = 'czljmvigkgiajzjxtndq';
if (!so.BASE || !so.ANON || !so.SERVICE || so.jeProdukcija() || so.ref() !== STAGING_REF) {
  console.error('❌ Odbijeno: test PIŠE u bazu i smije SAMO na staging (' + STAGING_REF + ').');
  process.exit(2);
}
const TAJNA = process.env.STAGING_MAIL_UNSUB_SECRET || '';
const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
if (!em || !pw || TAJNA.length < 32) { console.error('❌ Nema STAGING_TEST_ADMIN_* ili STAGING_MAIL_UNSUB_SECRET u .env.'); process.exit(2); }

let ok = 0;
const pali = [];
const tvrdi = (ime, uvjet, detalj) => {
  if (uvjet) { ok++; console.log('  ✅ ' + ime); } else { pali.push(ime); console.log('  ❌ ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 400) : '')); }
};
async function zahtjev(put, opt) {
  const r = await so.http(put, opt);
  const tekst = await r.text();
  let json = null;
  try { json = tekst ? JSON.parse(tekst) : null; } catch (e) { /* nije json */ }
  return { status: r.status, tekst, json };
}
const opis = (r) => r.status + ' ' + r.tekst;
const kao = (tok, put, tijelo) => zahtjev(put, { method: 'POST', headers: { apikey: so.ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(tijelo || {}) });
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({ Prefer: 'return=representation' }, so.svcHeaders(), opt.headers) }));
const rpcS = (ime, tijelo) => svc('/rest/v1/rpc/' + ime, { method: 'POST', body: JSON.stringify(tijelo || {}) });
const redci = async (put) => { const r = await svc('/rest/v1/' + put); if (!Array.isArray(r.json)) throw new Error(put + ' → ' + opis(r)); return r.json; };
const pisi = async (put, method, tijelo) => { const r = await svc('/rest/v1/' + put, { method, body: JSON.stringify(tijelo) }); if (r.status >= 300) throw new Error('priprema: ' + put + ' → ' + opis(r)); return r.json; };
const prije = (min) => new Date(Date.now() - min * 60000).toISOString();
const izbor = async (k) => (await redci('community_mail_sazetak?user_id=eq.' + k.id + '&select=*'))[0];
const obavijesti = (k) => redci('community_notifications?user_id=eq.' + k.id + '&select=id,mailano,vidjeno&order=created_at');
const cekaj = (ms) => new Promise((r) => setTimeout(r, ms));

const racuni = [];
let nit = null;
async function novi(oznaka) {
  const k = await so.noviKorisnik({ prefiks: 'ms-' + oznaka });
  racuni.push(k);
  k.jwt = await so.prijava(k.email, k.password);
  k.nadimak = 'ms' + crypto.randomBytes(5).toString('hex');
  const r = await kao(k.jwt, '/rest/v1/rpc/set_profile_handle', { p_handle: k.nadimak });
  if (r.status >= 300) throw new Error('priprema: nadimak ' + opis(r));
  return k;
}
async function rpc(k, ime, a) { const r = await kao(k.jwt, '/rest/v1/rpc/' + ime, a); if (r.status >= 300) throw new Error('priprema: ' + ime + ' ' + opis(r)); return r.json; }
const zovi = () => kao(so.ANON, '/functions/v1/mail-sazetak', { korisnik: 'podmetnuto', adresa: 'netko@drugi.hr' });

async function glavno() {
  const admin = await so.prijava(em, pw);
  const c = await kao(admin, '/functions/v1/send-notification', { mode: 'count', segment: 'fmtu' });
  if (!c.json || c.json.redirected !== true) throw new Error('poslužitelj ne potvrđuje preusmjeravanje pošte; ništa se ne šalje (' + opis(c) + ')');
  const { tokenOdjave } = await import(pathToFileURL(path.join(__dirname, '..', 'supabase', 'functions', '_shared', 'mail-core.ts')).href);
  const predmet = (await redci('community_subjects?select=subject_id&limit=1'))[0].subject_id;
  const A = await novi('a'), B = await novi('b');

  await rpc(A, 'rasprava_objavi', { p_subject: predmet, p_vrsta: 'pitanje', p_naslov: 'Proba mail-sažetka', p_tekst: 'Proba' });
  nit = (await redci('community_threads?author_id=eq.' + A.id + '&select=id'))[0].id;
  tvrdi('po zadanom je isključeno', (await rpc(A, 'mail_sazetak_stanje')).ukljuceno === false);
  tvrdi('uključivanje se čita natrag', (await rpc(A, 'mail_sazetak_postavi', { p_ukljuceno: true, p_izvor: 'rasprava', p_jezik: 'hr' })).ukljuceno === true && (await rpc(A, 'mail_sazetak_stanje')).ukljuceno === true);
  await rpc(B, 'komentiraj', { p_cilj: 'rasprava', p_id: nit, p_tekst: 'TAJNI TEKST' });
  const o0 = await obavijesti(A);
  tvrdi('odgovor je stvorio obavijest', o0.length === 1 && !o0[0].mailano, JSON.stringify(o0));

  await zovi();
  tvrdi('svjež odgovor ne ide odmah', !(await izbor(A)).poslano);
  await pisi('community_mail_sazetak?user_id=eq.' + A.id, 'PATCH', { promijenjeno: prije(60) });
  await pisi('community_notifications?id=eq.' + o0[0].id, 'PATCH', { created_at: prije(20) });
  const odg = await zovi();
  let i = await izbor(A);
  for (let n = 0; n < 10 && !i.poslano; n++) { await cekaj(1000); i = await izbor(A); }
  tvrdi('mail je otišao i potvrđen je', !!i.poslano && i.neuspjeha === 0 && !!(await obavijesti(A))[0].mailano, JSON.stringify(i) + ' ' + opis(odg));
  tvrdi('odgovor ne otkriva ništa', odg.status === 200 && odg.tekst === '{"ok":true}', opis(odg));
  const kad = i.poslano; await zovi();
  tvrdi('drugi poziv ne šalje opet', (await izbor(A)).poslano === kad);
  tvrdi('bez ikakvog ključa funkcija ne odgovara', (await zahtjev('/functions/v1/mail-sazetak', { method: 'POST', body: '{}' })).status === 401);

  const odjava = (t, opt) => zahtjev('/functions/v1/mail-unsubscribe?t=' + encodeURIComponent(t), Object.assign({ redirect: 'manual' }, opt));
  const oneClick = { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'List-Unsubscribe=One-Click' };
  const meta = async () => ((await svc('/auth/v1/admin/users/' + A.id)).json || {}).user_metadata || {};
  const t = await tokenOdjave(TAJNA, A.id, 'zajednica'), stari = await tokenOdjave(TAJNA, A.id);
  await svc('/auth/v1/admin/users/' + A.id, { method: 'PUT', body: JSON.stringify({ user_metadata: { mail_consent: true } }) });
  const g = await so.http('/functions/v1/mail-unsubscribe?t=' + encodeURIComponent(t), { redirect: 'manual' });
  tvrdi('otvaranje poveznice ne odjavljuje, nego vodi na stranicu za zajednicu', /odjava\.html\?s=zajednica&t=/.test(g.headers.get('location') || '') && (await izbor(A)).ukljuceno === true, g.status + ' ' + g.headers.get('location'));
  tvrdi('krivotvoren potpis je odbijen', (await odjava(t.slice(0, -3) + 'AAA', oneClick)).status === 400 && (await izbor(A)).ukljuceno === true);
  const p = await odjava(t, oneClick); i = await izbor(A);
  tvrdi('jedan klik gasi sažetak', p.status === 200 && i.ukljuceno === false && i.izvor === 'odjava', opis(p) + ' ' + JSON.stringify(i));
  tvrdi('… a ne dira „Obavijesti mailom”', (await meta()).mail_consent === true);
  await rpc(A, 'mail_sazetak_postavi', { p_ukljuceno: true, p_izvor: 'obavijesti', p_jezik: 'hr' });
  const s = await odjava(stari, oneClick);
  tvrdi('stara poveznica i dalje gasi samo „Obavijesti mailom”', s.status === 200 && (await meta()).mail_consent === false && (await izbor(A)).ukljuceno === true, opis(s));
}

async function pometi() {
  if (nit) await svc('/rest/v1/community_threads?id=eq.' + nit, { method: 'DELETE' }).catch(() => {});
  await so.pometi().catch(() => {});
  const n = racuni.map((k) => k.nadimak).filter(Boolean);
  if (n.length) await svc('/rest/v1/reserved_handles?handle=in.(' + n.join(',') + ')', { method: 'DELETE' }).catch(() => {});
}
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { pometi().finally(() => process.exit(130)); });

(async () => {
  let pao = false;
  console.log('=== mail-sažetak iz zajednice (STAGING) ===');
  try { await glavno(); } catch (e) { pao = true; console.error('❌ prekinuto: ' + e.message); }
  finally {
    await pometi();
    let ostalo = 0;
    for (const k of racuni) if ((await svc('/auth/v1/admin/users/' + k.id)).status !== 404) ostalo++;
    if (racuni.length) tvrdi('svih ' + racuni.length + ' jednokratnih računa je obrisano', !ostalo, ostalo + ' ostalo');
  }
  console.log('\n' + (pali.length || pao ? '❌' : '✅') + ' ' + ok + '/' + (ok + pali.length) + (pali.length ? '\n  • ' + pali.join('\n  • ') : ''));
  process.exit(pali.length || pao ? 1 : 0);
})();
