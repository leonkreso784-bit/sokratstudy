/* eslint-disable no-console */
// ===== MREŽA — prijava imena i opisa na profilu, kroz PostgREST + JWT =====
// Pokreni: `npm run test:mreza-prijava-profila`   (m2, m3, m4, g5c pa m7b-prijava-profila.sql moraju biti primijenjeni)
//
// Tvrdnje su rečenice iz zaglavlja `supabase/m7b-prijava-profila.sql`.
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni računi (@sokrat-test.invalid) pometu se u `finally`.
//    Administratorske radnje ostavljaju redove u `mod_actions` (audit se ne briše).
// GRANICE: 30 dana se postiže pomicanjem `identity_blocked_until`; utrka spremanja i uklanjanja je uzorak, ne dokaz.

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
if (!em || !pw) { console.error('❌ Nema STAGING_TEST_ADMIN_* u .env: administratorski put se ne bi izmjerio.'); process.exit(2); }

let ok = 0;
const pali = [];
const tvrdi = (ime, uvjet, detalj) => {
  if (uvjet) { ok++; console.log('  ✅ ' + ime); } else { pali.push(ime); console.log('  ❌ ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 400) : '')); }
};
const javni = [];
async function zahtjev(put, opt) {
  const r = await so.http(put, opt);
  const tekst = await r.text();
  let json = null;
  try { json = tekst ? JSON.parse(tekst) : null; } catch (e) { /* nije json */ }
  return { status: r.status, tekst, json };
}
const zag = (tok) => ({ apikey: so.ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' });
async function rpc(tok, ime, tijelo) {
  const r = await zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zag(tok), body: JSON.stringify(tijelo || {}) });
  if (!/^set_/.test(ime)) javni.push(r.tekst);
  return r;
}
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
const pisi = async (put, method, tijelo) => {
  const r = await svc('/rest/v1/' + put, { method, headers: { Prefer: 'return=representation' }, body: JSON.stringify(tijelo) });
  if (!Array.isArray(r.json) || !r.json.length) throw new Error('priprema: ' + method + ' ' + put.split('?')[0] + ' → ' + r.status + ' ' + r.tekst.slice(0, 200));
  return r.json;
};
const redci = async (put) => { const r = await svc('/rest/v1/' + put); if (!Array.isArray(r.json)) throw new Error(put + ' → ' + r.status + ' ' + r.tekst); return r.json; };
const greska = (r, kod, ime) => !!r.json && r.json.code === kod && String(r.json.message).startsWith(ime);
const opis = (r) => r.status + ' ' + r.tekst;

const racuni = [], nadimci = [];
async function prijava(email, lozinka) {
  for (let i = 0; ; i++) {
    try { return await so.prijava(email, lozinka); }
    catch (e) { if (i >= 20 || !/^signIn 429/.test(e.message)) throw e; console.log('     prijava: 429, čekam 30 s'); await new Promise((r) => setTimeout(r, 30000)); }
  }
}
async function novi(oznaka, ime, bio, javan = true) {
  const k = await so.noviKorisnik({ prefiks: 'pp-' + oznaka });
  racuni.push(k);
  k.jwt = await prijava(k.email, k.password);
  k.nadimak = 'pp' + crypto.randomBytes(5).toString('hex');
  for (const [f, a] of [['set_profile_handle', { p_handle: k.nadimak }], ['set_profile_identity', { p_display_name: ime, p_bio: bio }],
    ['set_profile_visibility', { p_vidljivost: javan ? 'public' : 'private' }]]) {
    const r = await rpc(k.jwt, f, a);
    if (r.status >= 300) throw new Error('priprema: ' + f + ' ' + opis(r));
  }
  nadimci.push(k.nadimak);
  return k;
}
const prijavi = (k, cilj, razlog = 'uvredljivo', napomena) => rpc(k.jwt, 'prijavi_profil', { p_handle: cilj.nadimak || cilj, p_razlog: razlog, p_napomena: napomena });
const prijave = (cilj) => redci('community_text_reports?vrsta=eq.profil&target_id=eq.' + cilj.id + '&select=*&order=id');
const identitet = async (k) => (await redci('profile_identity?user_id=eq.' + k.id + '&select=*'))[0];

async function glavno() {
  const admin = await prijava(em, pw);
  const uRedu = async (k) => (await rpc(admin, 'admin_prijave_profila')).json.find((x) => x.autor === k.nadimak);
  /** `vidio` = tekst na ekranu administratora; bez njega ono što u bazi piše sada. */
  const rijesi = async (id, odluka, razlog, tok = admin, vidio) => {
    if (!vidio) { const s = await identitet(A); vidio = { ime: s.display_name, opis: s.bio }; }
    return rpc(tok, 'admin_rijesi_profil', { p_prijava: id, p_odluka: odluka, p_razlog: razlog, p_vidio: vidio });
  };
  const spremi = (k, ime, bio) => rpc(k.jwt, 'set_profile_identity', { p_display_name: ime, p_bio: bio });

  const A = await novi('a', 'Lažno Ime', 'Uvredljiv opis');
  const B = await novi('b', null, null);
  const C = await novi('c', 'Skriveno', 'Skriveno', false);

  console.log('\n— 1 ovlasti');
  for (const [f, a] of [['prijavi_profil', { p_handle: A.nadimak, p_razlog: 'spam' }], ['admin_prijave_profila', {}], ['admin_rijesi_profil', { p_prijava: 1, p_odluka: 'ostavi', p_vidio: {} }]]) {
    const g = await rpc(so.ANON, f, a);
    tvrdi('gost ne smije ' + f, [401, 403].includes(g.status), opis(g));
  }
  tvrdi('običan korisnik ne vidi red prijava', greska(await rpc(B.jwt, 'admin_prijave_profila'), '42501', 'zabranjeno'));
  const dir = await zahtjev('/rest/v1/community_text_reports?select=id', { headers: zag(B.jwt) });
  tvrdi('tablica prijava nije čitljiva izravno', [401, 403].includes(dir.status), opis(dir));

  console.log('\n— 2 prijava');
  tvrdi('nepoznat razlog se odbija', greska(await prijavi(B, A, 'netocno'), '22023', 'prijava_razlog'));
  tvrdi('napomena od 301 znaka se odbija', greska(await prijavi(B, A, 'spam', 'x'.repeat(301)), '22023', 'prijava_napomena'));
  tvrdi('vlastiti profil se ne prijavljuje', greska(await prijavi(A, A), '22023', 'prijava_vlastita'));
  const isti = await Promise.all([prijavi(A, B), prijavi(A, C), prijavi(A, 'nema_takvog_xx')]);
  tvrdi('prazan, privatan i nepostojeći profil daju isti odgovor', isti.every((r) => greska(r, 'P0002', 'prijava_nema')) && new Set(isti.map(opis)).size === 1, isti.map(opis).join(' | '));
  const p1 = await prijavi(B, A.nadimak.toUpperCase(), 'lazno', '  nije on  ');
  tvrdi('prijava prolazi, i velikim slovima', p1.status === 200 && p1.json.nova === true, opis(p1));
  const p2 = await prijavi(B, A);
  tvrdi('ponovljena ista prijava nije nova', p2.status === 200 && p2.json.nova === false, opis(p2));
  let r = await prijave(A);
  tvrdi('u bazi je jedna prijava s razlogom, napomenom i snimkom', r.length === 1 && r[0].razlog === 'lazno' && r[0].napomena === 'nije on' && r[0].snimka.ime === 'Lažno Ime' && r[0].snimka.opis === 'Uvredljiv opis', JSON.stringify(r));
  const krivo = await rpc(B.jwt, 'prijavi_tekst', { p_vrsta: 'profil', p_id: A.id, p_razlog: 'spam' });
  tvrdi('`prijavi_tekst` ne prima vrstu profil', krivo.status >= 400, opis(krivo));
  const usp = await Promise.all([1, 2, 3, 4].map(() => prijavi(C, A)));
  tvrdi('četiri usporedne prijave istog korisnika: jedna nova', usp.filter((x) => x.json && x.json.nova === true).length === 1 && (await prijave(A)).length === 2, usp.map(opis).join(' | '));

  console.log('\n— 3 red prijava');
  await spremi(A, 'Izmijenjeno Ime', 'Uvredljiv opis');
  let q = await uRedu(A);
  tvrdi('administrator vidi prijavljeno i sadašnje', !!q && q.prijavljeno.ime === 'Lažno Ime' && q.ime === 'Izmijenjeno Ime' && q.prijava === 2 && q.javan === true, JSON.stringify(q));
  const tekstovi = await rpc(admin, 'admin_prijave_teksta');
  tvrdi('prijava profila ne ulazi u red teksta', tekstovi.status === 200 && !tekstovi.json.some((x) => x.vrsta === 'profil'), opis(tekstovi));
  tvrdi('uklanjanje bez razloga se odbija', greska(await rijesi(q.id, 'ukloni', 'kratko'), '22023', 'razlog_obavezan'));
  tvrdi('običan korisnik ne smije rješavati', greska(await rijesi(q.id, 'ukloni', 'Dovoljno dug razlog', B.jwt), '42501', 'zabranjeno'));

  console.log('\n— 4 ostavi pa ponovna prijava');
  const o1 = await rijesi(q.id, 'ostavi');
  tvrdi('ostavi zatvara obje prijave, a tekst ostaje', o1.status === 200 && o1.json.prijava === 2 && (await identitet(A)).display_name === 'Izmijenjeno Ime', opis(o1));
  tvrdi('riješena prijava se ne rješava dvaput', greska(await rijesi(q.id, 'ukloni', 'Dovoljno dug razlog'), 'P0002', 'prijava_nema'));
  tvrdi('nakon toga nestaje iz reda', !(await uRedu(A)));
  await spremi(A, 'Još jedno Ime', 'Uvredljiv opis');
  tvrdi('izmijenjen tekst se smije prijaviti ponovno', (await prijavi(B, A)).json.nova === true);
  await rijesi((await uRedu(A)).id, 'ostavi');
  tvrdi('isti, već pregledan tekst ne otvara novu prijavu', (await prijavi(B, A)).json.nova === false && !(await uRedu(A)));
  await spremi(A, 'Prijavljeno Ime', null);
  await prijavi(B, A);
  await spremi(A, 'Pregledano Ime', null);
  await rijesi((await uRedu(A)).id, 'ostavi');
  tvrdi('pregledan je tekst koji je administrator vidio, ne onaj iz prijave', (await prijavi(B, A)).json.nova === false && !(await uRedu(A)));

  console.log('\n— 5 uklanjanje i zabrana');
  await spremi(A, 'Treće Ime', 'Treći opis');
  await prijavi(B, A);
  q = await uRedu(A);
  for (const [sto, vidio] of [['ime', { ime: 'Pregledano Ime', opis: 'Treći opis' }], ['opis', { ime: 'Treće Ime', opis: null }]]) {
    for (const odluka of ['ukloni', 'ostavi']) {
      tvrdi(odluka + ' se odbija kad administrator nije vidio sadašnji ' + sto, greska(await rijesi(q.id, odluka, 'Dovoljno dug razlog', admin, vidio), '55000', 'profil_promijenjen'));
    }
  }
  tvrdi('odbijena odluka ne mijenja ništa', (await identitet(A)).display_name === 'Treće Ime' && (await uRedu(A)).id === q.id);
  const u = await rijesi(q.id, 'ukloni', 'Lažno predstavljanje');
  let i = await identitet(A);
  const dana = (Date.parse(i.identity_blocked_until) - Date.now()) / 86400000;
  tvrdi('ukloni briše ime i opis i zabranjuje na 30 dana', u.status === 200 && i.display_name === null && i.bio === null && dana > 29.9 && dana <= 30.01, opis(u) + ' ' + dana);
  r = await prijave(A);
  tvrdi('uklonjeni tekst ne ostaje ni u prijavi', r.filter((x) => x.stanje === 'prihvacena').length === 1 && !/Treć/.test(JSON.stringify(r)), JSON.stringify(r));
  tvrdi('nadimak ostaje', i.handle === A.nadimak);
  const jav = await rpc(so.ANON, 'profil_javni', { p_handle: A.nadimak, p_offset: 0 });
  tvrdi('javni profil više nema ime ni opis, ni razlog uklanjanja', jav.status === 200 && !jav.json.ime && !jav.json.opis && !/Lažno predstavljanje|identity_/.test(jav.tekst), opis(jav));
  const svoj = await zahtjev('/rest/v1/profile_identity?select=identity_razlog,identity_blocked_until', { headers: zag(A.jwt) });
  tvrdi('vlasnik vidi svoj razlog', svoj.json && svoj.json.length === 1 && svoj.json[0].identity_razlog === 'Lažno predstavljanje', opis(svoj));
  const tudi = await zahtjev('/rest/v1/profile_identity?select=identity_razlog&user_id=eq.' + A.id, { headers: zag(B.jwt) });
  tvrdi('drugi korisnik ga ne vidi', Array.isArray(tudi.json) && tudi.json.length === 0, opis(tudi));
  for (const [ime, bio] of [['Opet', null], [null, 'Opet']]) {
    const s = await spremi(A, ime, bio);
    tvrdi('nov unos za vrijeme zabrane se odbija (' + (ime ? 'ime' : 'opis') + ')', greska(s, '42501', 'identity_blocked') && /\d{4}-\d\d-\d\d/.test(s.json.message), opis(s));
  }
  const pr = await spremi(A, '', ' \u200B ');
  tvrdi('prazno spremanje prolazi i tada', pr.status === 200, opis(pr));
  tvrdi('prazan profil se više ne može prijaviti', greska(await prijavi(C, A), 'P0002', 'prijava_nema'));
  const mod = await redci('mod_actions?target_user=eq.' + A.id + '&select=action,reason,target_kind,detail&order=id');
  tvrdi('zapis moderacije: tri ostavljanja i uklanjanje, bez uklonjenog teksta', mod.map((x) => x.action).join() === 'reports_dismissed,reports_dismissed,reports_dismissed,profile_text_removed' && !/Treć/.test(JSON.stringify(mod)), JSON.stringify(mod));
  await pisi('profile_identity?user_id=eq.' + A.id, 'PATCH', { identity_blocked_until: new Date(Date.now() - 60000).toISOString() });
  const n = await spremi(A, 'Pravo Ime', null);
  await spremi(A, 'Treće Ime', 'Treći opis');
  tvrdi('uklonjen pa vraćen isti tekst smije se ponovno prijaviti', (await prijavi(B, A)).json.nova === true);
  await rijesi((await uRedu(A)).id, 'ostavi');
  await spremi(A, 'Pravo Ime', null);
  tvrdi('istekla zabrana pušta nov unos', n.status === 200 && (await identitet(A)).display_name === 'Pravo Ime', opis(n));

  console.log('\n— 6 utrka i zajednička granica');
  await prijavi(B, A);
  const id = (await uRedu(A)).id;
  const [ut] = await Promise.all([rijesi(id, 'ukloni', 'Uklonjeno u utrci', admin, { ime: 'Pravo Ime', opis: null }), ...[1, 2, 3, 4, 5].map((x) => spremi(A, 'Utrka ' + x, null))]);
  i = await identitet(A);
  tvrdi('spremanje u isto vrijeme: ili je uklonjeno i ništa nije preživjelo, ili je odluka odbijena i nema zabrane',
    ut.status === 200 ? i.display_name === null && Date.parse(i.identity_blocked_until) > Date.now()
      : greska(ut, '55000', 'profil_promijenjen') && /^Utrka/.test(i.display_name) && Date.parse(i.identity_blocked_until) < Date.now(), opis(ut) + ' ' + JSON.stringify(i.display_name));
  const F = await novi('f', 'Ime F', null);
  let dvostruko = 0;
  for (let k = 0; k < 5; k++) {
    await spremi(F, 'Ime F ' + k, null);
    await prijavi(B, F);
    const f = await uRedu(F), v = { ime: f.ime, opis: f.opis };
    const [x, y] = await Promise.all([rijesi(f.id, 'ostavi', null, admin, v), rijesi(f.id, 'ostavi', null, admin, v)]);
    if ([x, y].filter((z) => z.status === 200).length !== 1 || ![x, y].some((z) => greska(z, 'P0002', 'prijava_nema'))) dvostruko++;
  }
  tvrdi('dvije istodobne odluke o istoj prijavi: prolazi samo jedna (5 krugova)', dvostruko === 0, dvostruko);
  await pisi('community_text_reports', 'POST', Array.from({ length: 19 - (await redci('community_text_reports?reporter_id=eq.' + C.id + '&select=id')).length },
    () => ({ vrsta: 'komentar', target_id: crypto.randomUUID(), reporter_id: C.id, razlog: 'spam' })));
  await spremi(B, 'Ime B', null);
  const D = await novi('d', 'Ime D', null);
  tvrdi('dvadeseta prijava prolazi', (await prijavi(C, B)).json.nova === true);
  tvrdi('dvadeset prva se odbija, bez obzira na vrstu', greska(await prijavi(C, D), '53400', 'prijava_limit'));

  console.log('\n— 7 brisanje računa i curenje');
  await prijavi(B, D);
  tvrdi('prijava na D postoji', (await prijave(D)).length === 1);
  await svc('/auth/v1/admin/users/' + D.id, { method: 'DELETE' });
  tvrdi('s prijavljenim računom nestaju prijave na njega', (await prijave(D)).length === 0);
  await svc('/auth/v1/admin/users/' + C.id, { method: 'DELETE' });
  tvrdi('s prijaviteljem nestaju njegove prijave', (await redci('community_text_reports?reporter_id=eq.' + C.id + '&select=id')).length === 0);
  const sve = javni.join('\n').toLowerCase();
  tvrdi('nijedan odgovor (' + javni.length + ') nema id ni e-adresu računa', javni.length >= 40 && !racuni.some((k) => sve.includes(k.id) || sve.includes(k.email.toLowerCase())));
}

async function pometi() {
  for (const k of racuni) await svc('/rest/v1/community_text_reports?or=(reporter_id.eq.' + k.id + ',target_id.eq.' + k.id + ')', { method: 'DELETE' }).catch(() => {});
  await so.pometi().catch(() => {});
  if (nadimci.length) await svc('/rest/v1/reserved_handles?handle=in.(' + nadimci.join(',') + ')', { method: 'DELETE' }).catch(() => {});
}
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { pometi().finally(() => process.exit(130)); });

(async () => {
  let pao = false;
  console.log('=== prijava imena i opisa na profilu (STAGING) ===');
  try { await glavno(); } catch (e) { pao = true; console.error('❌ prekinuto: ' + e.message); }
  finally {
    await pometi();
    let ostalo = 0;
    for (const k of racuni) if ((await svc('/auth/v1/admin/users/' + k.id)).status !== 404) ostalo++;
    tvrdi('svih ' + racuni.length + ' jednokratnih računa je obrisano', racuni.length > 0 && !ostalo, ostalo + ' ostalo');
  }
  console.log('\n' + (pali.length || pao ? '❌' : '✅') + ' ' + ok + '/' + (ok + pali.length) + (pali.length ? '\n  • ' + pali.join('\n  • ') : ''));
  process.exit(pali.length || pao ? 1 : 0);
})();
