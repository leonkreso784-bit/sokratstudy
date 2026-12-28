/* eslint-disable no-console */
// ===== MREŽA — mail administratoru o prijavi: baza → Edge `prijava-mail` → Resend =====
// Pokreni: `npm run test:mreza-prijava-mail`   (m7c-prijava-mail.sql i Edge `prijava-mail` moraju biti na STAGING-u)
//
// Tvrdnje su rečenice iz zaglavlja `supabase/m7c-prijava-mail.sql`.
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. ŠALJE mail samo ako poslužitelj potvrdi preusmjeravanje
//    (`MAIL_REDIRECT_TO`); inače staje prije prve prijave.
// ⚠️ Raspored (5 min) radi i dok test traje, pa se pravila mjere uz oznaku „poslano upravo sad", a sat se pomiče unatrag
//    samo u trenutku mjere. Poslije sebe vraća red `community_report_mail` u zatečeno stanje.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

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
const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
if (!em || !pw) { console.error('❌ Nema STAGING_TEST_ADMIN_* u .env.'); process.exit(2); }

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
const stanje = async () => (await redci('community_report_mail?select=*'))[0];
const postavi = (x) => pisi('community_report_mail?id=is.true', 'PATCH', x);
const prije = (min) => new Date(Date.now() - min * 60000).toISOString();

const racuni = [];
let zateceno = null;
async function novi(oznaka) {
  const k = await so.noviKorisnik({ prefiks: 'pm-' + oznaka });
  racuni.push(k);
  k.jwt = await so.prijava(k.email, k.password);
  k.nadimak = 'pm' + crypto.randomBytes(5).toString('hex');
  for (const [f, a] of [['set_profile_handle', { p_handle: k.nadimak }], ['set_profile_identity', { p_display_name: 'Ime ' + oznaka, p_bio: 'TAJNI-OPIS' }], ['set_profile_visibility', { p_vidljivost: 'public' }]]) {
    const r = await kao(k.jwt, '/rest/v1/rpc/' + f, a);
    if (r.status >= 300) throw new Error('priprema: ' + f + ' ' + opis(r));
  }
  return k;
}
const prijavi = (k, cilj) => kao(k.jwt, '/rest/v1/rpc/prijavi_profil', { p_handle: cilj.nadimak, p_razlog: 'spam', p_napomena: 'TAJNA-NAPOMENA' });
const prijava = async (k, cilj) => (await redci('community_text_reports?reporter_id=eq.' + k.id + '&target_id=eq.' + cilj.id + '&select=*'))[0];

async function glavno() {
  const admin = await so.prijava(em, pw);
  const c = await kao(admin, '/functions/v1/send-notification', { mode: 'count', segment: 'fmtu' });
  if (!c.json || c.json.redirected !== true) throw new Error('poslužitelj ne potvrđuje preusmjeravanje pošte; ništa se ne šalje (' + opis(c) + ')');
  zateceno = await stanje();
  const tude = (await redci('community_reports?stanje=eq.otvorena&select=id')).length + (await redci('community_text_reports?stanje=eq.otvorena&select=id')).length;
  if (tude) throw new Error('na STAGING-u već stoji ' + tude + ' otvorenih prijava; mjera bi ih označila kao javljene');
  await postavi({ poslano: new Date().toISOString(), pokusaj: null });
  const A = await novi('a'), B = await novi('b'), C = await novi('c');

  console.log('\n— 1 ovlasti');
  for (const [ime, tok] of [['gost', so.ANON], ['prijavljen', B.jwt], ['administrator', admin]]) {
    for (const [f, a] of [['mreza_prijave_mail_uzmi', {}], ['mreza_prijave_mail_poslano', { p_objava: [], p_teksta: [] }], ['_mreza_prijave_mail_poziv', {}], ['_mreza_prijave_nejavljene', {}]]) {
      const r = await kao(tok, '/rest/v1/rpc/' + f, a);
      tvrdi(ime + ' ne smije ' + f, [401, 403].includes(r.status) && r.json && r.json.code === '42501', opis(r));
    }
  }
  const t = await zahtjev('/rest/v1/community_report_mail?select=*', { headers: { apikey: so.ANON, Authorization: 'Bearer ' + B.jwt } });
  tvrdi('tablica nije čitljiva izravno', [401, 403].includes(t.status), opis(t));

  console.log('\n— 2 što se i kada uzima');
  await postavi({ poslano: null, pokusaj: null });
  tvrdi('bez prijava se nema što slati', (await rpcS('mreza_prijave_mail_uzmi')).json === null);
  await postavi({ poslano: prije(59) });
  await prijavi(B, A);
  tvrdi('unutar sata od zadnjeg maila čeka', (await rpcS('mreza_prijave_mail_uzmi')).json === null);
  await postavi({ poslano: prije(61), pokusaj: null });
  const dva = await Promise.all([rpcS('mreza_prijave_mail_uzmi'), rpcS('mreza_prijave_mail_uzmi')]);
  const u = dva.map((x) => x.json).filter(Boolean);
  tvrdi('dva istodobna poziva: uzima samo jedan', u.length === 1, dva.map(opis).join(' | '));
  const p = u[0];
  tvrdi('popis nosi točan broj, razlog i administratora', p.profili === 1 && p.objave === 0 && p.tekstovi === 0 && p.otvoreno === 1 && p.razlozi.spam === 1 && p.primatelji.includes(em.toLowerCase()), JSON.stringify(Object.assign({}, p, { primatelji: p.primatelji.length })));
  tvrdi('popis ne nosi tekst, napomenu ni nadimak', !/TAJN/.test(JSON.stringify(p)) && !JSON.stringify(p).includes(A.nadimak) && !JSON.stringify(p).includes(B.nadimak));

  console.log('\n— 3 što ostaje na redu');
  tvrdi('slanje bez potvrde ne označava prijavu', (await prijava(B, A)).javljeno === null);
  await postavi({ pokusaj: prije(3) });
  tvrdi('poslije neuspjeha se ista prijava uzima ponovno', ((await rpcS('mreza_prijave_mail_uzmi')).json || {}).profili === 1);
  await prijavi(C, A);                                     // stigla dok mail putuje
  const pot = await rpcS('mreza_prijave_mail_poslano', { p_objava: p.prijave_objava, p_teksta: p.prijave_teksta });
  tvrdi('potvrda označi samo prijave iz maila', pot.status < 300 && !!(await prijava(B, A)).javljeno && (await prijava(C, A)).javljeno === null, opis(pot));
  await postavi({ poslano: prije(61), pokusaj: null });
  tvrdi('prijava stigla u međuvremenu ide u sljedeći mail', ((await rpcS('mreza_prijave_mail_uzmi')).json || {}).profili === 1);
  await svc('/rest/v1/community_text_reports?id=eq.' + (await prijava(C, A)).id, { method: 'PATCH', body: JSON.stringify({ stanje: 'odbacena' }) });
  await postavi({ poslano: prije(61), pokusaj: null });
  tvrdi('riješena prijava se ne javlja', (await rpcS('mreza_prijave_mail_uzmi')).json === null);
  await pisi('community_text_reports?id=eq.' + (await prijava(B, A)).id, 'PATCH', { stanje: 'otvorena', created_at: new Date().toISOString() });
  tvrdi('ponovno otvorena prijava javlja se opet', ((await rpcS('mreza_prijave_mail_uzmi')).json || {}).profili === 1);

  console.log('\n— 4 pravo slanje (preusmjereno)');
  const zovi = () => kao(so.ANON, '/functions/v1/prijava-mail', { primatelji: ['netko@drugi.hr'] });
  await postavi({ poslano: new Date().toISOString(), pokusaj: null });
  const s0 = await stanje(), rano = await zovi();
  tvrdi('poziv prije vremena ne šalje', (await stanje()).poslano === s0.poslano, opis(rano));
  await postavi({ poslano: prije(61), pokusaj: null });
  const pravi = await zovi();
  const s1 = await stanje(), b1 = await prijava(B, A);
  tvrdi('mail je otišao i prijava je označena', Date.parse(s1.poslano) > Date.now() - 60000 && Date.parse(b1.javljeno) >= Date.parse(b1.created_at), opis(pravi) + ' ' + JSON.stringify(s1));
  tvrdi('odgovor je isti kad mail ode i kad ne ode', opis(rano) === opis(pravi) && pravi.json && pravi.json.ok === true, opis(rano) + ' | ' + opis(pravi));
  const bez = await zahtjev('/functions/v1/prijava-mail', { method: 'POST', body: '{}' });
  tvrdi('bez ikakvog ključa funkcija ne odgovara', bez.status === 401, opis(bez));
}

async function pometi() {
  for (const k of racuni) await svc('/rest/v1/community_text_reports?or=(reporter_id.eq.' + k.id + ',target_id.eq.' + k.id + ')', { method: 'DELETE' }).catch(() => {});
  if (zateceno) await postavi({ poslano: zateceno.poslano, pokusaj: zateceno.pokusaj }).catch(() => {});
  await so.pometi().catch(() => {});
  const n = racuni.map((k) => k.nadimak).filter(Boolean);
  if (n.length) await svc('/rest/v1/reserved_handles?handle=in.(' + n.join(',') + ')', { method: 'DELETE' }).catch(() => {});
}
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { pometi().finally(() => process.exit(130)); });

(async () => {
  let pao = false;
  console.log('=== mail administratoru o prijavi (STAGING) ===');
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
