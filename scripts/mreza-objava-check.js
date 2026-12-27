/* eslint-disable no-console */
// ===== MREŽA 2/1 + 2/2 — baza objava i slike u objavi, kroz pravi put (PostgREST + Storage + JWT) =====
// Pokreni: `npm run test:mreza-objava`   (supabase/m2-objave.sql mora biti primijenjen)
// Raspored čišćenja (pg_cron → Edge, do ~22 min, zaseban prolaz): `npm run test:mreza-objava -- --raspored`
//
// ⚠️ pg_cron na stagingu svakih 10 min zove `pocisti` i usred redovnog prolaza: ključ u smeću smije već
//    biti `obrisan` (`uSmecu`), ništa ne smije ovisiti o tome da smeće još čeka.
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici (@sokrat-test.invalid) i
//    jednokratni predmet `zz-test-<hex>` pometu se u `finally` i na prekid. Zajednički admin račun
//    (STAGING_TEST_ADMIN_*) se samo PRIJAVLJUJE i zove `admin_*` nad objavama jednokratnih korisnika.
//
// GRANICE: brana „5 novih objava u 24 h" (račun stariji od 7 dana) i objava s poveznicama sa starog
// računa (`ima_poveznice=true` kroz RPC; samu funkciju mjerimo servisnim ključem) se NE mjere (`auth.users.created_at` se ne da mijenjati REST-om). Obrnuta provjera nad SQL-om
// nije moguća odavde (nema DDL-a).

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { isDeepStrictEqual } = require('util');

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

// ---- mjerač ---------------------------------------------------------------------------------------
const grupe = new Map();
let grupa = '?';
const red = () => { if (!grupe.has(grupa)) grupe.set(grupa, { pal: 0, ok: 0, skip: 0 }); return grupe.get(grupa); };
const nova = (ime) => { grupa = ime; console.log('\n— ' + ime); red(); };
const tvrdi = (uvjet, ime, detalj) => {
  if (uvjet) { red().ok++; console.log('  ✅ ' + ime); }
  else { red().pal++; console.log('  ❌ ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 400) : '')); }
  return !!uvjet;
};
const preskoci = (ime, razlog) => { red().skip++; console.log('  ⏭️  ' + ime + ' preskočeno: ' + razlog); };
const opazanja = [];
const opazi = (t) => { opazanja.push(t); console.log('  ℹ️  ' + t); };

// ---- pozivi ---------------------------------------------------------------------------------------
const zaglavlja = (tok, extra) => Object.assign({ apikey: so.ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, extra);
async function zahtjev(put, opt) {
  const r = await so.http(put, opt);
  const tekst = await r.text();
  let json = null;
  try { json = tekst ? JSON.parse(tekst) : null; } catch (e) { /* nije json */ }
  return { status: r.status, tekst, json };
}
const javni = [];   // sirovi tekstovi svih odgovora popisa/čitanja/mojih/admina (grupa 3)
async function rpc(tok, ime, tijelo) {
  const r = await zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo || {}) });
  if (['zajednica_popis', 'objava_citaj', 'moje_objave', 'admin_prijave'].includes(ime)) javni.push({ ime, tekst: r.tekst });
  return r;
}
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
const redci = async (put) => { const r = await svc(put); if (!Array.isArray(r.json)) throw new Error(put + ' → ' + r.status + ' ' + r.tekst); return r.json; };

const opis = (r) => r.status + ' ' + r.tekst.slice(0, 260);
const uspjeh = (r) => r.status >= 200 && r.status < 300;
/** Poslovna greška: SQLSTATE i ime poruke — oboje. */
const greska = (r, kod, ime) => !uspjeh(r) && !!r.json && r.json.code === kod && String(r.json.message).startsWith(ime);
const bezPrava = (r) => [401, 403].includes(r.status) && !!r.json && r.json.code === '42501';
const odbija = (r, kod, ime, sto) => tvrdi(greska(r, kod, ime), sto + ' → ' + ime + ' (' + kod + ')', opis(r));

// ---- korisnici i gradivo --------------------------------------------------------------------------
const hex = (n) => crypto.randomBytes(n).toString('hex');
const PREDMET = 'zz-test-' + hex(5);
// `--dio=osnova|slike|recenzija`: tri neovisna dijela (vlastiti predmet i računi) smiju ići USPOREDNO; bez toga ide sve redom.
const DIO = (process.argv.find((a) => a.startsWith('--dio=')) || '').slice(6);
if (DIO && !['osnova', 'slike', 'recenzija'].includes(DIO)) { console.error('Nepoznat --dio=' + DIO); process.exit(2); }
const stanje = { korisnici: [], nadimci: [], objave: [], kljucevi: [] };
const BUCKET = 'node-images';

async function novi(oznaka, { nadimak = true } = {}) {
  const k = await so.noviKorisnik({ prefiks: 'mreza-' + oznaka });
  stanje.korisnici.push(k.id);
  k.jwt = await so.prijava(k.email, k.password);
  if (nadimak) {
    k.nadimak = 'mz' + hex(5);
    const r = await rpc(k.jwt, 'set_profile_handle', { p_handle: k.nadimak });
    if (!uspjeh(r)) throw new Error('set_profile_handle ' + opis(r));
    stanje.nadimci.push(k.nadimak);
  }
  return k;
}
async function cvor(k, ime, kind = 'study') {
  const r = await rpc(k.jwt, 'create_node', { p_parent: null, p_kind: kind, p_name: ime });
  if (!uspjeh(r)) throw new Error('create_node ' + opis(r));
  return r.json;
}
async function upisi(k, node, payload) {
  const v = await zahtjev('/rest/v1/node_content?node_id=eq.' + node + '&select=version', { headers: zaglavlja(k.jwt) });
  const r = await rpc(k.jwt, 'publish_node', { p_node_id: node, p_payload: payload, p_base_version: v.json[0].version });
  if (!uspjeh(r)) throw new Error('publish_node ' + opis(r));
}
async function materijal(k, ime, payload) {
  const id = await cvor(k, ime);
  if (payload) await upisi(k, id, payload);
  return id;
}
async function objavi(k, node, extra) {
  const r = await rpc(k.jwt, 'objavi_materijal', Object.assign({ p_node: node, p_subject: PREDMET }, extra));
  if (r.json && r.json.id && !stanje.objave.includes(r.json.id)) stanje.objave.push(r.json.id);
  return r;
}
/** Kao `objavi`, ali pad je kvar pripreme — bez objave sljedeće tvrdnje ne mjere ništa. */
async function objaviMora(k, node, extra) {
  const r = await objavi(k, node, extra);
  if (!uspjeh(r)) throw new Error('priprema: objavi_materijal ' + opis(r));
  return r.json;
}
const pomakni = (post, stupac, msUnatrag) => svc('/rest/v1/community_posts?id=eq.' + post, {
  method: 'PATCH', body: JSON.stringify({ [stupac]: new Date(Date.now() - msUnatrag).toISOString() })
});

const odlomak = (id, text) => ({ id, type: 'paragraph', text });
/** 2 lekcije · 3 kartice · 1 pitanje · 1 dopuna · 3 bloka */
function gradivo(oznaka) {
  const kartica = (id) => ({ id, question: 'Pojam ' + id + ' ' + oznaka, answer: 'Objašnjenje' });
  return {
    schemaVersion: 2,
    prva: {
      name: 'Prva ' + oznaka,
      flashcards: [kartica('k1'), kartica('k2')],
      quiz: [{ id: 'q1', question: 'Pitanje?', options: ['da', 'ne'], correct: 0 }],
      fillBlanks: [{ id: 'f1', sentence: 'Ovo je ___ rečenica', answer: 'probna' }],
      learn: { title: 'Učenje', blocks: [{ id: 'b1', type: 'heading', level: 2, text: 'Naslov' }, odlomak('b2', 'Tekst ' + oznaka), odlomak('b3', 'Još teksta')] }
    },
    druga: { name: 'Druga', flashcards: [kartica('k3')] }
  };
}
const BROJKE = { lekcija: 2, kartica: 3, pitanja: 1, dopuna: 1, blokova: 3 };
const sPoveznicom = (href) => ({ prva: { name: 'P', learn: { blocks: [odlomak('b1', [href ? { text: 'veza', href } : { text: 'veza' }])] } } });

// ---- Storage i Edge `objava-slike` ----------------------------------------------------------------
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const PNG2 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC', 'base64');
const OBJ = 'post-images';
const putanjaSlike = (k, node) => k.id + '/' + node + '/' + crypto.randomUUID() + '.png';
async function upload(k, put, bajtovi = PNG) {
  const r = await so.http('/storage/v1/object/' + BUCKET + '/' + put, { method: 'POST', headers: zaglavlja(k.jwt, { 'Content-Type': 'image/png' }), body: bajtovi });
  if (r.status !== 200) throw new Error('upload ' + r.status + ' ' + (await r.text()).slice(0, 200));
}
const potpisi = async (tok, put) => {
  const r = await zahtjev('/storage/v1/object/sign/' + BUCKET + '/' + put, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify({ expiresIn: 600 }) });
  return { status: r.status, dan: r.status === 200 && !!(r.json && r.json.signedURL), tekst: r.tekst.slice(0, 160) };
};
async function listaj(tok, bucket, prefix) {
  const r = await zahtjev('/storage/v1/object/list/' + bucket, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify({ prefix, limit: 100 }) });
  return { status: r.status, imena: Array.isArray(r.json) ? r.json.map((x) => x.name) : null, tekst: r.tekst.slice(0, 160) };
}
const svcList = async (bucket, prefix) => {
  const r = await svc('/storage/v1/object/list/' + bucket, { method: 'POST', body: JSON.stringify({ prefix, limit: 100 }) });
  if (!Array.isArray(r.json)) throw new Error('list ' + bucket + ' ' + opis(r));
  return r.json;
};
/** Sve putanje u korisnikovom prefiksu `node-images`, servisnim ključem. */
async function sveSlike(uid) {
  const van = [];
  for (const m of await svcList(BUCKET, uid)) {
    if (m.id) van.push(uid + '/' + m.name);
    else for (const f of await svcList(BUCKET, uid + '/' + m.name)) van.push(uid + '/' + m.name + '/' + f.name);
  }
  return van;
}
const datotekeKljuca = async (k) => (await svcList(OBJ, k)).map((x) => k + '/' + x.name);

/** Javni GET BEZ ijednog zaglavlja. `ista` = vraćeni su točno očekivani bajtovi. */
async function javno(put, bajtovi = PNG, upit = '') {
  const r = await so.http('/storage/v1/object/public/' + OBJ + '/' + put + upit, { method: 'GET' });
  const b = Buffer.from(await r.arrayBuffer());
  return { status: r.status, ista: r.status === 200 && b.equals(bajtovi), cache: r.headers.get('cache-control') || '-', cf: r.headers.get('cf-cache-status') || '-' };
}
const svjeze = () => '?svjeze=' + hex(6);   // jedinstven upit = mimo CDN predmemorije
const kratko = (g) => g.status + (g.status === 200 ? (g.ista ? ' (slika)' : ' (drugi bajtovi)') : '') + ' cf=' + g.cf;

async function edge(tok, tijelo) {
  const headers = { apikey: so.ANON, 'Content-Type': 'application/json' };
  if (tok) headers.Authorization = 'Bearer ' + tok;
  return zahtjev('/functions/v1/objava-slike', { method: 'POST', headers, body: JSON.stringify(tijelo) });
}
async function pripremi(k, node) {
  const r = await edge(k.jwt, { akcija: 'pripremi', node });
  if (r.json && r.json.kljuc) stanje.kljucevi.push(r.json.kljuc);
  return r;
}
async function pripremiMora(k, node) {
  const r = await pripremi(k, node);
  if (!uspjeh(r) || !r.json.kljuc) throw new Error('priprema: pripremi ' + opis(r));
  return r.json;
}
async function pocisti() {
  const r = await edge(so.ANON, { akcija: 'pocisti' });
  if (!uspjeh(r) || r.json.ok !== true || r.json.palo !== 0) throw new Error('pocisti ' + opis(r));
  return r.json;
}
const kljucRed = async (k) => (await redci('/rest/v1/community_post_keys?kljuc=eq.' + k + '&select=stanje,user_id'))[0] || null;
const slikeKljuc = async (post) => (await redci('/rest/v1/community_posts?id=eq.' + post + '&select=slike_kljuc'))[0].slike_kljuc;

const slikaBlokovi = (putanje, tekst = 'sa slikom') => ({
  prva: { name: 'Slike', learn: { blocks: [odlomak('t1', tekst)].concat(putanje.map((p, i) => ({ id: 's' + i, type: 'image', src: 'node-img:' + p }))) } }
});

/** Novi korisnik + materijal s `n` pravih slika (bez objave). */
async function saSlikama(oznaka, n = 1, k = null) {
  k = k || await novi(oznaka);
  const node = await materijal(k, 'Materijal ' + oznaka);
  const putevi = Array.from({ length: n }, () => putanjaSlike(k, node));
  for (let i = 0; i < n; i += 8) await Promise.all(putevi.slice(i, i + 8).map((p) => upload(k, p)));
  await upisi(k, node, slikaBlokovi(putevi));
  return { k, node, putevi };
}
async function objavaSaSlikom(oznaka) {
  const s = await saSlikama(oznaka);
  const p = await pripremiMora(s.k, s.node);
  const o = await objaviMora(s.k, s.node, { p_kljuc: p.kljuc, p_slike: p.slike });
  return Object.assign(s, { post: o.id, kljuc: p.kljuc, nova: p.slike[s.putevi[0]] });
}

/** Slika je doista nestala: javni URL (mimo predmemorije), objekt i red ključa. Plus činjenice o CDN-u. */
async function nestala(sto, kljuc, put, bajtovi = PNG) {
  const bez = await javno(put, bajtovi);
  const s = await javno(put, bajtovi, svjeze());
  opazi(sto + ' → poslije čišćenja: isti URL ' + kratko(bez) + ' · s jedinstvenim upitom ' + kratko(s));
  tvrdi(s.status >= 400, sto + ': javni URL više NE vraća sliku', kratko(s));
  const red = await kljucRed(kljuc), dat = await datotekeKljuca(kljuc);
  tvrdi(dat.length === 0 && !!red && red.stanje === 'obrisan', sto + ': objekt ne postoji, ključ ostaje kao obrisan (broji se u brani)', JSON.stringify({ red, dat }));
}
/** U smeću: čeka brisanje, ili ga je raspored već odradio. Objava ga u oba stanja ne prihvaća. */
const uSmecu = (red) => !!red && (red.stanje === 'smece' || red.stanje === 'obrisan');
const stariji = (kljuc, sati) => svc('/rest/v1/community_post_keys?kljuc=eq.' + kljuc, {
  method: 'PATCH', body: JSON.stringify({ created_at: new Date(Date.now() - sati * 3600000).toISOString() })
});
const redovaKljuceva = async (uid) => (await redci('/rest/v1/community_post_keys?user_id=eq.' + uid + '&select=kljuc')).length;
/** Priprema odbijena PRIJE kopiranja: 403 + imenovana greška, bez ključa i bez ijednog novog retka (dakle i mape). */
async function odbijenaPriprema(sto, k, node, ime, status = 403) {
  const prije = await redovaKljuceva(k.id);
  const r = await pripremi(k, node);
  tvrdi(r.status === status && r.json.error === ime && !r.json.kljuc && !r.json.slike && await redovaKljuceva(k.id) === prije,
    sto + ' → pripremi ' + status + ' ' + ime + ', nema ključa ni javne kopije', opis(r));
}
/** Kontrola uz svaku zabranu: isti korisnik u dopuštenom stanju dobiva i ključ i javnu kopiju. */
async function dopustenaPriprema(sto, k, node, put) {
  const r = await pripremi(k, node);
  const g = r.json && r.json.kljuc ? await javno(r.json.slike[put], PNG, svjeze()) : null;
  tvrdi(uspjeh(r) && !!g && g.ista, 'kontrola: ' + sto + ' → priprema prolazi, kopija je javna', opis(r));
}

async function slike(B, admin) {
  nova('14 slike (2/2)');

  // ---- pozitivno
  const S = await saSlikama('s');
  const [put] = S.putevi;
  const pr = await pripremi(S.k, S.node);
  const kljuc = pr.json && pr.json.kljuc;
  const meta = kljuc && pr.json.slike[put];
  tvrdi(uspjeh(pr) && meta === kljuc + '/0.png' && Object.keys(pr.json.slike).length === 1, 'pripremi → ključ + mapa stara → <kljuc>/0.png', opis(pr));
  if (!meta) return;
  tvrdi((await kljucRed(kljuc)).stanje === 'pripremljen', 'ključ je pripremljen');
  const o = await objavi(S.k, S.node, { p_kljuc: kljuc, p_slike: pr.json.slike });
  tvrdi(uspjeh(o) && o.json.nova === true, 'objavi_materijal s ključem i mapom', opis(o));
  if (!uspjeh(o)) return;
  const post = o.json.id;
  tvrdi((await kljucRed(kljuc)).stanje === 'u_objavi' && await slikeKljuc(post) === kljuc, 'ključ u_objavi, slike_kljuc upisan');
  const c = await rpc(so.ANON, 'objava_citaj', { p_id: post });
  tvrdi(uspjeh(c) && c.tekst.includes('post-img:' + meta) && !c.tekst.includes('node-img:') && !c.tekst.includes(S.k.id),
    'objava_citaj (anon): post-img:<kljuc>/0.png, nema node-img: ni user_id', opis(c));
  const l = await rpc(so.ANON, 'zajednica_popis', { p_subject: PREDMET });
  tvrdi(uspjeh(l) && !l.tekst.includes(S.k.id) && !l.tekst.includes('node-img:'), 'popis: nema user_id ni node-img:', opis(l));
  const g = await javno(meta);
  tvrdi(g.status === 200 && g.ista, 'javni URL anonu vraća iste bajtove kao izvornik', kratko(g));
  tvrdi(/max-age=60\b/.test(g.cache), 'javna slika: predmemorija najviše 60 s (obrisana slika ne živi dulje od minute)', g.cache);
  for (const [tko, tok] of [['anon', so.ANON], ['B', B.jwt]]) {
    const p = await potpisi(tok, put);
    const li = await listaj(tok, BUCKET, S.k.id + '/' + S.node);
    const k0 = await listaj(tok, BUCKET, '');
    tvrdi(!p.dan && p.status >= 400, tko + ': izvornik u node-images se ne da potpisati', p.status + ' ' + p.tekst);
    tvrdi(!!li.imena && li.imena.length === 0 && !!k0.imena && !k0.imena.includes(S.k.id), tko + ': list node-images ne vidi ni mapu ni sliku autora', li.tekst + ' | ' + k0.tekst);
    const lp = await listaj(tok, OBJ, kljuc);
    const lk = await listaj(tok, OBJ, '');
    console.log('     ' + tko + ' list(post-images, <kljuc>) → ' + lp.status + ' ' + lp.tekst + ' · list(post-images, "") → ' + lk.status + ' ' + lk.tekst);
    tvrdi((!lp.imena || lp.imena.length === 0) && (!lk.imena || lk.imena.length === 0), tko + ': list nad post-images ne nabraja ništa', lp.tekst + ' | ' + lk.tekst);
  }

  // ---- izravno pisanje u post-images i servisne funkcije
  const uloge = [['anon', so.ANON], ['prijavljeni (autor)', S.k.jwt]];
  if (admin) uloge.push(['admin', admin]);
  for (const [tko, tok] of uloge) {
    const h = { apikey: so.ANON, Authorization: 'Bearer ' + tok };
    const uljez = kljuc + '/9.png';
    const up = await so.http('/storage/v1/object/' + OBJ + '/' + uljez, { method: 'POST', headers: Object.assign({ 'Content-Type': 'image/png' }, h), body: PNG2 });
    const ups = await so.http('/storage/v1/object/' + OBJ + '/' + meta, { method: 'PUT', headers: Object.assign({ 'Content-Type': 'image/png' }, h), body: PNG2 });
    const cp = await zahtjev('/storage/v1/object/copy', { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify({ bucketId: BUCKET, sourceKey: put, destinationBucket: OBJ, destinationKey: kljuc + '/8.png' }) });
    await so.http('/storage/v1/object/' + OBJ + '/' + meta, { method: 'DELETE', headers: h });
    const ost = await datotekeKljuca(kljuc);
    const jos = await javno(meta, PNG, svjeze());
    tvrdi(up.status >= 400 && ups.status >= 400 && !uspjeh(cp) && isDeepStrictEqual(ost, [meta]) && jos.ista,
      tko + ': upload, prepisivanje, kopiranje i brisanje u post-images bez učinka', [up.status, ups.status, cp.status, JSON.stringify(ost), kratko(jos)].join(' '));
    for (const [ime, args] of [['mreza_slike_pripremi', { p_user: S.k.id, p_node: S.node, p_kljuc: crypto.randomUUID() }], ['mreza_slike_smece', {}], ['mreza_slike_obrisano', { p_kljuc: kljuc }]]) {
      const r = await rpc(tok, ime, args);
      tvrdi(bezPrava(r), tko + ': ' + ime + ' nije izvršiva (42501)', opis(r));
    }
  }
  const sm = await svc('/rest/v1/rpc/mreza_slike_smece', { method: 'POST', body: '{}' });
  tvrdi(uspjeh(sm) && Array.isArray(sm.json) && !sm.json.includes(kljuc), 'kontrola: servisni ključ zove mreza_slike_smece; ključ u objavi nije smeće', opis(sm));

  // ---- Edge: tko smije pripremati
  const ne = await pripremi(B, S.node);
  tvrdi(ne.status === 403 && ne.json.error === 'node_denied', 'B priprema tuđi materijal → 403 node_denied', opis(ne));
  const bez = await edge(null, { akcija: 'pripremi', node: S.node });
  tvrdi([401, 403].includes(bez.status), 'bez tokena → 401/403', opis(bez));
  const an = await edge(so.ANON, { akcija: 'pripremi', node: S.node });
  tvrdi([401, 403].includes(an.status), 'anon ključ → 401/403', opis(an));
  const ai = await so.oauthToken(S.k.jwt);
  const za = await edge(ai.token, { akcija: 'pripremi', node: S.node });
  const M = await saSlikama('m');
  const aiM = await so.oauthToken(M.k.jwt);
  const zm = await edge(aiM.token, { akcija: 'pripremi', node: M.node });
  const zb = await pripremi(M.k, M.node);
  tvrdi(za.status === 403 && za.json.error === 'ai_token_forbidden' && zm.status === 403 && zm.json.error === 'ai_token_forbidden' && uspjeh(zb) && !!zb.json.kljuc,
    'AI-token → 403 ai_token_forbidden; kontrola: isti poziv običnim tokenom prolazi', opis(za) + ' | ' + opis(zm) + ' | ' + opis(zb));
  for (const lose of ['nije-uuid', 123, null]) {
    const r = await edge(S.k.jwt, { akcija: 'pripremi', node: lose });
    tvrdi(r.status === 400 && r.json.error === 'neispravno', 'node=' + JSON.stringify(lose) + ' → 400 neispravno', opis(r));
  }
  await pomakni(post, 'created_at', 25 * 3600000);             // dnevna brana vrijedi i za pripremu
  const bezSlika = await edge(S.k.jwt, { akcija: 'pripremi', node: await materijal(S.k, 'Bez slika', gradivo('bs')) });
  tvrdi(uspjeh(bezSlika) && bezSlika.json.kljuc === null && isDeepStrictEqual(bezSlika.json.slike, {}), 'materijal bez slika → {kljuc:null, slike:{}}', opis(bezSlika));

  // ---- zlouporabe ključa
  const Z = await saSlikama('z', 2);                       // napadač s VLASTITIM slikama
  const zpr = await pripremiMora(Z.k, Z.node);             // njegov pravi ključ i mapa
  const tudiZivi = await pripremiMora(M.k, M.node);        // tuđi ključ, još pripremljen
  const laz = (k) => Object.fromEntries(Z.putevi.map((p, i) => [p, k + '/' + i + '.png']));
  const svoja = (extra) => objavi(Z.k, Z.node, extra);
  odbija(await svoja({ p_kljuc: kljuc, p_slike: laz(kljuc) }), '42501', 'objava_slike', 'tuđi ključ u_objavi');
  odbija(await svoja({ p_kljuc: tudiZivi.kljuc, p_slike: laz(tudiZivi.kljuc) }), '42501', 'objava_slike', 'tuđi ključ pripremljen');
  odbija(await svoja({}), '22023', 'objava_slike', 'sa slikama BEZ p_kljuc i p_slike');
  odbija(await svoja({ p_kljuc: zpr.kljuc }), '22023', 'objava_slike', 'bez p_slike');
  odbija(await svoja({ p_slike: zpr.slike }), '22023', 'objava_slike', 'bez p_kljuc');
  const s2 = (druga) => ({ [Z.putevi[0]]: zpr.slike[Z.putevi[0]], ...(druga === undefined ? {} : { [Z.putevi[1]]: druga }) });
  for (const [sto, v] of [['mapa kojoj fali jedna slika', undefined], ['putanja pod drugim ključem', meta], ['../x', '../x'], ['<kljuc>/../<drugi>', zpr.kljuc + '/../' + meta],
    ['apsolutni URL', 'https://primjer.invalid/x.png'], ['nepostojeća pod vlastitim ključem', zpr.kljuc + '/7.png']]) {
    odbija(await svoja({ p_kljuc: zpr.kljuc, p_slike: s2(v) }), '22023', 'objava_slike', sto);
  }
  tvrdi((await redci('/rest/v1/community_posts?author_id=eq.' + Z.k.id + '&select=id')).length === 0 && (await kljucRed(zpr.kljuc)).stanje === 'pripremljen', 'odbijeni pokušaji: nema objave, ključ ostaje pripremljen');
  const zo = await svoja({ p_kljuc: zpr.kljuc, p_slike: zpr.slike });
  tvrdi(uspjeh(zo), 'kontrola: ista priprema s ispravnom mapom prolazi', opis(zo));
  const ZM2 = await saSlikama('z2', 1, Z.k);
  odbija(await objavi(Z.k, ZM2.node, { p_kljuc: zpr.kljuc, p_slike: { [ZM2.putevi[0]]: zpr.slike[Z.putevi[0]] } }), '42501', 'objava_slike', 'vlastiti već iskorišten ključ za drugi materijal');
  if (uspjeh(zo)) await rpc(Z.k.jwt, 'povuci_objavu', { p_id: zo.json.id });
  await pocisti();
  const zivaS = await javno(meta, PNG, svjeze());
  tvrdi(zivaS.ista && (await kljucRed(tudiZivi.kljuc)).stanje === 'pripremljen' && (await datotekeKljuca(tudiZivi.kljuc)).length === 1,
    'ništa tuđe nije nestalo (objavljena slika i tuđa priprema žive i poslije povlačenja napadača + pocisti)', kratko(zivaS));

  // ---- tuđa node-img: putanja
  const T = await novi('t');
  const tuda = await materijal(T, 'Tuđa slika', slikaBlokovi([put]));
  // mapa bez retka u bazi = kopija koju nitko ne bi počistio (ukupan broj mapa mijenjaju i usporedni prolazi)
  const siroce = async () => { const m = (await svcList(OBJ, '')).map((x) => x.name), r = m.length ? (await redci('/rest/v1/community_post_keys?kljuc=' + inUpit(m) + '&select=kljuc')).map((q) => q.kljuc) : []; return m.filter((x) => !r.includes(x)); };
  const prije = await siroce();
  const tp = await pripremi(T, tuda);
  tvrdi(tp.status === 403 && tp.json.error === 'objava_slike', 'pripremi s tuđom node-img: → 403 objava_slike', opis(tp));
  tvrdi((await siroce()).every((x) => prije.includes(x)) && (await redci('/rest/v1/community_post_keys?user_id=eq.' + T.id + '&select=kljuc')).length === 0, 'ništa nije kopirano (nema novog ključa ni mape)');
  odbija(await objavi(T, tuda), '42501', 'objava_slike', 'izravna objava s tuđom node-img:');
  odbija(await objavi(T, tuda, { p_kljuc: kljuc, p_slike: { [put]: meta } }), '42501', 'objava_slike', 'izravna objava s tuđom node-img: i tuđim ključem');
  const nema = await materijal(T, 'Nema slike');
  await upisi(T, nema, slikaBlokovi([putanjaSlike(T, nema)]));
  const np = await pripremi(T, nema);
  tvrdi(np.status === 400 && np.json.error === 'objava_slike', 'pripremi s nepostojećom vlastitom slikom → 400 objava_slike', opis(np));

  // ---- granica 40
  const X = await saSlikama('x', 40);
  const x41 = await materijal(X.k, '41', slikaBlokovi(X.putevi.concat(putanjaSlike(X.k, X.node))));
  const r41 = await objavi(X.k, x41);
  tvrdi(greska(r41, '22023', 'objava_slike') && r41.json.message.includes('najviše 40'), '41 slika → objavi: objava_slike (najviše 40)', opis(r41));
  const e41 = await pripremi(X.k, x41);
  tvrdi(e41.status === 400 && e41.json.error === 'objava_slike', '41 slika → pripremi: 400 objava_slike', opis(e41));
  const p40 = await pripremi(X.k, X.node);
  const r40 = uspjeh(p40) ? await objavi(X.k, X.node, { p_kljuc: p40.json.kljuc, p_slike: p40.json.slike }) : p40;
  tvrdi(uspjeh(r40) && (await datotekeKljuca(p40.json.kljuc)).length === 40, 'kontrola: 40 slika se pripremi i objavi', opis(r40));

  // ---- nova verzija s drugom slikom, pa bez slika
  const druga = putanjaSlike(S.k, S.node);
  await upload(S.k, druga, PNG2);
  await upisi(S.k, S.node, slikaBlokovi([druga]));
  await pomakni(post, 'updated_at', 5 * 60000);
  const p2 = await pripremiMora(S.k, S.node);
  const v2 = await objavi(S.k, S.node, { p_kljuc: p2.kljuc, p_slike: p2.slike });
  tvrdi(uspjeh(v2) && v2.json.verzija === 2 && p2.kljuc !== kljuc && await slikeKljuc(post) === p2.kljuc, 'nova verzija s drugom slikom → novi ključ', opis(v2));
  tvrdi(uSmecu(await kljucRed(kljuc)) && (await kljucRed(p2.kljuc)).stanje === 'u_objavi', 'stari ključ u smeću, novi u_objavi');
  await pocisti();
  await nestala('stara verzija', kljuc, meta);
  const n2 = await javno(p2.slike[druga], PNG2);
  tvrdi(n2.ista, 'nova slika radi', kratko(n2));
  await upisi(S.k, S.node, slikaBlokovi([], 'sada bez slika'));
  await pomakni(post, 'updated_at', 5 * 60000);
  const v3 = await objavi(S.k, S.node);
  tvrdi(uspjeh(v3) && v3.json.verzija === 3 && await slikeKljuc(post) === null && uSmecu(await kljucRed(p2.kljuc)), 'nova verzija BEZ slika → slike_kljuc null, stari u smeće', opis(v3));
  await pocisti();
  await nestala('verzija bez slika', p2.kljuc, p2.slike[druga], PNG2);

  // ---- povlačenje (GLAVNA TVRDNJA)
  const P = await objavaSaSlikom('p');
  const w = await javno(P.nova);                         // zagrij predmemoriju istog URL-a
  tvrdi(w.ista, 'priprema: slika objave je dostupna', kratko(w));
  const pov = await rpc(P.k.jwt, 'povuci_objavu', { p_id: P.post });
  tvrdi(uspjeh(pov) && await slikeKljuc(P.post) === null && uSmecu(await kljucRed(P.kljuc)), 'povuci_objavu → ključ u smeće', opis(pov));
  const a = await javno(P.nova), b = await javno(P.nova, PNG, svjeze());
  opazi('povlačenje, PRIJE pocisti (poznat prozor): isti URL ' + kratko(a) + ' · s jedinstvenim upitom ' + kratko(b));
  await pocisti();
  await nestala('povlačenje', P.kljuc, P.nova);

  // ---- uklanjanje
  if (!admin) preskoci('uklanjanje objave sa slikom', 'nema admin računa');
  else {
    const U = await objavaSaSlikom('u');
    tvrdi((await javno(U.nova)).ista, 'priprema: druga objava sa slikom je dostupna');
    const uk = await rpc(admin, 'admin_rijesi_prijave', { p_objava: U.post, p_odluka: 'ukloni', p_razlog: 'Probno uklanjanje slike' });
    tvrdi(uspjeh(uk) && uSmecu(await kljucRed(U.kljuc)), 'admin ukloni → ključ u smeće', opis(uk));
    const c1 = await javno(U.nova), c2 = await javno(U.nova, PNG, svjeze());
    opazi('uklanjanje, PRIJE pocisti (poznat prozor): isti URL ' + kratko(c1) + ' · s jedinstvenim upitom ' + kratko(c2));
    await pocisti();
    await nestala('uklanjanje', U.kljuc, U.nova);
    // uklonjena objava: ni nova priprema za TAJ materijal ne daje javnu kopiju
    await odbijenaPriprema('materijal s uklonjenom objavom', U.k, U.node, 'objava_uklonjena');
    await pomakni(U.post, 'created_at', 25 * 3600000);        // inače bi drugi materijal stao na dnevnoj brani
    const U2 = await saSlikama('u2', 1, U.k);
    await dopustenaPriprema('isti autor, drugi materijal', U2.k, U2.node, U2.putevi[0]);

    // zabrana objava
    const Y = await saSlikama('y');
    const zab = await rpc(admin, 'admin_zabrani_objave', { p_handle: Y.k.nadimak, p_dana: 1, p_razlog: 'probna zabrana objava' });
    tvrdi(uspjeh(zab), 'priprema: Y dobiva zabranu objava', opis(zab));
    await odbijenaPriprema('korisnik pod zabranom', Y.k, Y.node, 'objava_zabrana');
    const skini = await rpc(admin, 'admin_zabrani_objave', { p_handle: Y.k.nadimak, p_dana: 0, p_razlog: 'probno ukidanje zabrane' });
    tvrdi(uspjeh(skini), 'priprema: zabrana skinuta', opis(skini));
    await dopustenaPriprema('isti korisnik bez zabrane', Y.k, Y.node, Y.putevi[0]);
  }

  // bez nadimka
  const N = await novi('n', { nadimak: false });
  const NM = await saSlikama('n', 1, N);
  await odbijenaPriprema('korisnik bez nadimka', N, NM.node, 'objava_nadimak');
  N.nadimak = 'mz' + hex(5);
  const sn = await rpc(N.jwt, 'set_profile_handle', { p_handle: N.nadimak });
  tvrdi(uspjeh(sn), 'priprema: N postavlja nadimak', opis(sn));
  stanje.nadimci.push(N.nadimak);
  await dopustenaPriprema('isti korisnik s nadimkom', N, NM.node, NM.putevi[0]);

  // ---- priprema odbija SVE što bi i objava odbila (inače su slike javne bez objave; nalaz 27.12.)
  const L = await objavaSaSlikom('l');
  await odbijenaPriprema('nova verzija unutar minute', L.k, L.node, 'objava_limit', 429);
  const L2 = await saSlikama('l2', 1, L.k);
  await odbijenaPriprema('preko dnevne granice objava', L.k, L2.node, 'objava_limit', 429);
  await pomakni(L.post, 'created_at', 25 * 3600000);
  await dopustenaPriprema('isti materijal izvan granice', L.k, L2.node, L2.putevi[0]);
  const L3 = await saSlikama('l3');
  const sObje = slikaBlokovi(L3.putevi);                      // ista slika + vanjska poveznica
  sObje[Object.keys(sObje).find((q) => sObje[q] && sObje[q].learn)].learn.blocks.push(Object.assign({}, sPoveznicom('https://primjer.invalid/').prva.learn.blocks[0], { id: 'veza1' }));
  await upisi(L3.k, L3.node, sObje);
  await odbijenaPriprema('poveznica na novom računu', L3.k, L3.node, 'objava_poveznice');
  const L4 = await saSlikama('l4');
  const kop = await svc('/rest/v1/nodes?id=eq.' + L4.node, { method: 'PATCH', body: JSON.stringify({ source_saved_at: new Date().toISOString() }) });
  tvrdi(uspjeh(kop), 'priprema: čvor je kopija iz zajednice', opis(kop));
  await odbijenaPriprema('kopija iz zajednice', L4.k, L4.node, 'objava_kopija');
  await svc('/rest/v1/nodes?id=eq.' + L4.node, { method: 'PATCH', body: JSON.stringify({ source_saved_at: null }) });
  await dopustenaPriprema('isti čvor kad nije kopija', L4.k, L4.node, L4.putevi[0]);
  await odbijenaPriprema('prazan materijal', L4.k, await materijal(L4.k, 'Prazan'), 'objava_prazna', 400);

  // ---- naslov i opis: nevidljivi znakovi ne izlaze u javni popis, vidljivi ostaju
  const Vi = await novi('vi');
  const vm = await materijal(Vi, 'Bilje\u200Bške \u202Eić\u00AD č', gradivo('v'));
  const vo = await objavi(Vi, vm, { p_opis: ' Opis\u202E \u{1F468}\u200D\u{1F393}\tšđ\u2066 ' });
  const viRed = uspjeh(vo) ? (await redci('/rest/v1/community_posts?id=eq.' + vo.json.id + '&select=naslov,opis'))[0] : {};
  tvrdi(viRed.naslov === 'Bilješke ić č' && viRed.opis === 'Opis \u{1F468}\u200D\u{1F393} šđ', 'naslov i opis bez nevidljivih znakova; dijakritika i složeni emoji ostaju', opis(vo) + ' ' + JSON.stringify(viRed));

  // ---- prekinuta priprema
  const R = await saSlikama('r'), Q = await saSlikama('q');
  const rp = await pripremiMora(R.k, R.node), qp = await pripremiMora(Q.k, Q.node);
  tvrdi((await kljucRed(rp.kljuc)).stanje === 'pripremljen', 'priprema bez objave → ključ pripremljen');
  const h = await svc('/rest/v1/community_post_keys?kljuc=eq.' + rp.kljuc, { method: 'PATCH', body: JSON.stringify({ created_at: new Date(Date.now() - 2 * 3600000).toISOString() }) });
  tvrdi(uspjeh(h), 'priprema: created_at pomaknut 2 h unatrag', opis(h));
  await pocisti();
  await nestala('prekinuta priprema', rp.kljuc, rp.slike[R.putevi[0]]);
  const svj = await javno(qp.slike[Q.putevi[0]], PNG, svjeze());
  tvrdi(svj.ista && (await kljucRed(qp.kljuc)).stanje === 'pripremljen', 'kontrola: svježa priprema ostaje poslije pocisti', kratko(svj));

  // ---- ključ koji je čišćenje preuzelo ne da se više potvrditi (datoteke JOŠ postoje: zovemo samo bazu)
  const E = await saSlikama('e');
  const ep = await pripremiMora(E.k, E.node);
  tvrdi(uspjeh(await stariji(ep.kljuc, 2)), 'priprema: created_at pomaknut 2 h');
  const sw = await svc('/rest/v1/rpc/mreza_slike_smece', { method: 'POST', body: '{}' });
  tvrdi(uspjeh(sw) && uSmecu(await kljucRed(ep.kljuc)), 'mreza_slike_smece staru pripremu PREBACI u smeće', opis(sw));
  odbija(await objavi(E.k, E.node, { p_kljuc: ep.kljuc, p_slike: ep.slike }), '42501', 'objava_slike', 'objava s ključem koji je čišćenje preuzelo');
  const ep2 = await pripremiMora(E.k, E.node);
  const eo = await objavi(E.k, E.node, { p_kljuc: ep2.kljuc, p_slike: ep2.slike });
  tvrdi(uspjeh(eo), 'kontrola: isti korisnik i materijal sa svježim ključem objavljuje', opis(eo));
  // kontrola uz kontrolu: sama starost NE brani objavu — brani je tek prebacivanje u smeće
  const E2 = await saSlikama('e2');
  const e2p = await pripremiMora(E2.k, E2.node);
  await stariji(e2p.kljuc, 2);
  const e2red = await kljucRed(e2p.kljuc);
  if (e2red && e2red.stanje === 'pripremljen') {
    const e2o = await objavi(E2.k, E2.node, { p_kljuc: e2p.kljuc, p_slike: e2p.slike });
    tvrdi(uspjeh(e2o), 'kontrola: jednako stara priprema koju čišćenje NIJE diralo se potvrdi', opis(e2o));
  } else preskoci('stara nedirnuta priprema', 'raspored ju je preuzeo između dva poziva');

  // ---- brana 10 priprema
  const K = await saSlikama('k');
  const kpr = [];
  for (let i = 0; i < 10; i++) kpr.push(await pripremi(K.k, K.node));
  tvrdi(kpr.every((r) => uspjeh(r) && r.json.kljuc), '10 pravih priprema prolazi', kpr.map((r) => r.status).join(','));
  const k11 = await pripremi(K.k, K.node);
  tvrdi(k11.status === 429 && k11.json.error === 'objava_limit_priprema', '11. priprema → 429 objava_limit_priprema', opis(k11));
  if (kpr[0].json && kpr[0].json.kljuc) {
    const ko = await objavi(K.k, K.node, { p_kljuc: kpr[0].json.kljuc, p_slike: kpr[0].json.slike });
    if (uspjeh(ko)) { await rpc(K.k.jwt, 'povuci_objavu', { p_id: ko.json.id }); await pomakni(ko.json.id, 'created_at', 25 * 3600000); }
    await pocisti();
    const k12 = await pripremi(K.k, K.node);
    tvrdi(uspjeh(ko) && k12.status === 429 && k12.json.error === 'objava_limit_priprema', 'brana 10/24 h drži i poslije objave + povlačenja + pocisti (potrošen ključ se i dalje broji)', opis(k12));
  }
  // svih 10 kroz čišćenje: datoteke nestaju, redovi ostaju i brana drži
  const kk = kpr.map((r) => r.json.kljuc);
  for (const q of kk) await stariji(q, 2);
  await pocisti();
  const stanja = await redci('/rest/v1/community_post_keys?user_id=eq.' + K.k.id + '&select=kljuc,stanje');
  tvrdi(stanja.length === 10 && stanja.every((q) => q.stanje === 'obrisan'), 'poslije čišćenja: 10 redova, svi obrisan', JSON.stringify(stanja.map((q) => q.stanje)));
  const k13 = await pripremi(K.k, K.node);
  tvrdi(k13.status === 429 && k13.json.error === 'objava_limit_priprema', 'ni 10 počišćenih ključeva ne otvara branu', opis(k13));

  // ---- `obrisan` stariji od 24 h
  tvrdi(uspjeh(await stariji(kk[0], 25)), 'priprema: jedan obrisan red pomaknut 25 h');
  const drugoSmece = (await redci('/rest/v1/community_post_keys?stanje=eq.smece&select=kljuc')).length;
  await pocisti();
  const bezSmeca = await kljucRed(kk[0]);
  opazi('obrisan red stariji od 24 h, pocisti dok u bazi ' + (drugoSmece ? 'IMA ' + drugoSmece + ' drugog smeća' : 'NEMA smeća') + ' → red ' + (bezSmeca ? 'OSTAJE (' + bezSmeca.stanje + ')' : 'nestao'));
  const Sm = await saSlikama('sm');
  const smp = await pripremiMora(Sm.k, Sm.node);
  await stariji(smp.kljuc, 2);                              // ima što čistiti → `mreza_slike_obrisano` se pozove
  await pocisti();
  tvrdi((await kljucRed(kk[0])) === null, 'obrisan red stariji od 24 h nestaje pri pocisti koji ima smeća', JSON.stringify(await kljucRed(kk[0])));
  const mladi = await kljucRed(kk[1]);
  tvrdi(!!mladi && mladi.stanje === 'obrisan', 'kontrola: obrisan red mlađi od 24 h ostaje', JSON.stringify(mladi));
  const k14 = await pripremi(K.k, K.node);
  tvrdi(uspjeh(k14) && !!k14.json.kljuc, 'kontrola brane: čim jedan red izađe iz 24 h, priprema opet prolazi', opis(k14));

  // ---- brisanje računa: kontrola — bez Edge čišćenja (admin API) slike NE nestaju same
  const G = await objavaSaSlikom('gg');
  await pomakni(G.post, 'updated_at', 5 * 60000);
  const gVisak = await pripremiMora(G.k, G.node);
  const gd = await svc('/auth/v1/admin/users/' + G.k.id, { method: 'DELETE' });
  if (gd.status >= 400) {
    // vlasnik objekata u node-images se ne da obrisati dok ih ima
    await svc('/storage/v1/object/' + BUCKET, { method: 'DELETE', body: JSON.stringify({ prefixes: await sveSlike(G.k.id) }) });
    const gd2 = await svc('/auth/v1/admin/users/' + G.k.id, { method: 'DELETE' });
    tvrdi(uspjeh(gd2), 'priprema: račun obrisan admin API-jem (poslije brisanja izvornika)', opis(gd2));
  }
  const gj = await javno(G.nova, PNG, svjeze()), gv = await javno(gVisak.slike[G.putevi[0]], PNG, svjeze());
  const gRed = await kljucRed(gVisak.kljuc);
  if (gRed && gRed.stanje === 'obrisan') preskoci('kontrola brisanja bez delete-account', 'raspored je upao između brisanja i mjerenja');
  else tvrdi(gj.ista && gv.ista, 'kontrola: brisanje računa mimo delete-account ostavlja obje slike javnima (dok netko ne počisti)', kratko(gj) + ' | ' + kratko(gv));
  await pocisti();
  await nestala('obrisan račun, objava', G.kljuc, G.nova);
  // priprema obrisanog korisnika je smeće ODMAH (mlađa od sata)
  await nestala('obrisan račun, nepotvrđena priprema mlađa od 1 h', gVisak.kljuc, gVisak.slike[G.putevi[0]]);

  // ---- brisanje računa kroz delete-account: BEZ ijednog izričitog pocisti
  const V = await objavaSaSlikom('v');
  await pomakni(V.post, 'updated_at', 5 * 60000);
  const visak = await pripremiMora(V.k, V.node);           // nepotvrđena priprema istog računa
  const visakPut = visak.slike[V.putevi[0]];
  tvrdi((await javno(V.nova)).ista && (await javno(visakPut)).ista, 'priprema: slika objave i nepotvrđena priprema su dostupne');
  const del = await zahtjev('/functions/v1/delete-account', { method: 'POST', headers: zaglavlja(V.k.jwt), body: '{}' });
  tvrdi(del.status === 200 && del.json && del.json.ok === true, 'delete-account → ok', opis(del));
  tvrdi(!!del.json && del.json.postImages === 'ok', "delete-account vraća postImages: 'ok'", opis(del));
  tvrdi((await redci('/rest/v1/community_posts?id=eq.' + V.post + '&select=id')).length === 0, 'objava je nestala');
  const vr = await kljucRed(V.kljuc);
  tvrdi(!!vr && vr.user_id === null, 'ključ objave više ne nosi user_id', JSON.stringify(vr));
  await nestala('delete-account, slika objave', V.kljuc, V.nova);
  await nestala('delete-account, nepotvrđena priprema', visak.kljuc, visakPut);
  tvrdi((await sveSlike(V.k.id)).length === 0, 'izvornici obrisanog korisnika u node-images su nestali');
}

// ---- raspored: pg_cron → pg_net → Edge (bez ijednog našeg `pocisti`) -------------------------------
const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));
const sat = () => new Date().toISOString().slice(11, 19) + 'Z';
async function cekajRaspored(sto, kljuc, put) {
  const t0 = Date.now();
  console.log('     ' + sto + ': čekam od ' + sat() + ', pollam svakih 30 s do 12 min');
  while (Date.now() - t0 < 12 * 60000) {
    await spavaj(30000);
    const g = await javno(put, PNG, svjeze());
    if (g.status >= 400) {
      const s = Math.round((Date.now() - t0) / 1000);
      console.log('     ' + sto + ': slika nestala u ' + sat() + ' (poslije ' + s + ' s)');
      await spavaj(3000);                                   // baci javiti `obrisano`
      tvrdi(true, sto + ': raspored je sam počistio za ' + s + ' s (viđeno u ' + sat() + ')');
      const red = await kljucRed(kljuc);
      tvrdi((await datotekeKljuca(kljuc)).length === 0 && !!red && red.stanje === 'obrisan', sto + ': objekta nema, ključ obrisan', JSON.stringify(red));
      return;
    }
  }
  tvrdi(false, sto + ': raspored NIJE počistio u 12 min', 'slika je i dalje javna');
}
async function raspored() {
  console.log('\n=== mreža: raspored čišćenja (STAGING), predmet ' + PREDMET + ' ===');
  const s = await svc('/rest/v1/community_subjects', { method: 'POST', body: JSON.stringify({ subject_id: PREDMET }) });
  if (!uspjeh(s)) throw new Error('upis predmeta: ' + opis(s));
  nova('15 raspored');
  // 0) lanac Vault → pg_net → Edge odmah: servisni ključ smije pozvati ono što inače zove pg_cron
  const L = await objavaSaSlikom('rl');
  await rpc(L.k.jwt, 'povuci_objavu', { p_id: L.post });
  tvrdi((await javno(L.nova, PNG, svjeze())).ista, 'priprema: povučena objava, slika još javna');
  const t0 = Date.now();
  const zov = await svc('/rest/v1/rpc/_mreza_pocisti_poziv', { method: 'POST', body: '{}' });
  let van = false;
  while (!van && Date.now() - t0 < 30000) { await spavaj(1000); van = (await javno(L.nova, PNG, svjeze())).status >= 400; }
  tvrdi(uspjeh(zov) && van, '_mreza_pocisti_poziv → slika obrisana kroz Edge za ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s', opis(zov));
  // 1) samo stara nepotvrđena priprema (drugi uvjet u `_mreza_pocisti_poziv`): nijedan red nije `smece`
  const R = await saSlikama('rr');
  const rp = await pripremiMora(R.k, R.node);
  const smeca = (await redci('/rest/v1/community_post_keys?stanje=eq.smece&select=kljuc')).length;
  opazi('prije faze 1 u bazi ' + smeca + ' redova u stanju smece');
  await stariji(rp.kljuc, 2);
  const rput = rp.slike[R.putevi[0]];
  tvrdi((await javno(rput, PNG, svjeze())).ista, 'priprema: stara nepotvrđena priprema je još javna');
  await cekajRaspored('stara priprema', rp.kljuc, rput);
  // 2) povučena objava (ključ u `smece`), klijent ne zove pocisti
  const P = await objavaSaSlikom('rp');
  const pov = await rpc(P.k.jwt, 'povuci_objavu', { p_id: P.post });
  tvrdi(uspjeh(pov) && (await javno(P.nova, PNG, svjeze())).ista, 'priprema: povučena objava, slika još javna', opis(pov));
  await cekajRaspored('povučena objava', P.kljuc, P.nova);
}

// ---- tvrdnje --------------------------------------------------------------------------------------
async function glavno() {
  console.log('\n=== mreža: baza objava (STAGING), predmet ' + PREDMET + ' ===');
  const s = await svc('/rest/v1/community_subjects', { method: 'POST', body: JSON.stringify({ subject_id: PREDMET }) });
  if (!uspjeh(s)) throw new Error('upis predmeta: ' + opis(s));

  let admin = null;
  const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
  if (em && pw) {
    admin = await so.prijava(em, pw);
    const ja = await rpc(admin, 'is_admin');
    if (ja.json !== true) throw new Error('STAGING_TEST_ADMIN nije is_admin(): ' + opis(ja));
  }

  if (DIO === 'slike') return slike(await novi('b'), admin);
  if (DIO === 'recenzija') return recenzija(admin);
  const A = await novi('a'), B = await novi('b'), C = await novi('c', { nadimak: false });
  const matA = await materijal(A, 'Materijal A', gradivo('v1'));

  // ================= 2 OBJAVA =================
  nova('2 objava');
  const o1 = await objavi(A, matA, { p_opis: '  Kratak opis  ' });
  tvrdi(uspjeh(o1) && o1.json.verzija === 1 && o1.json.nova === true && !!o1.json.id, 'A objavi → {id, verzija:1, nova:true}', opis(o1));
  if (!o1.json || !o1.json.id) throw new Error('bez objave nema daljnjih tvrdnji');
  const P = o1.json.id;
  for (const [tko, tok, moja] of [['anon', so.ANON, false], ['B', B.jwt, false], ['A', A.jwt, true]]) {
    const l = await rpc(tok, 'zajednica_popis', { p_subject: PREDMET });
    const x = l.json && l.json.objave && l.json.objave.find((q) => q.id === P);
    tvrdi(uspjeh(l) && x && l.json.ukupno === 1 && x.autor === A.nadimak && x.moja === moja && x.opis === 'Kratak opis' && !('payload' in x),
      'popis (' + tko + '): autor = nadimak, moja=' + moja + ', bez sadržaja', opis(l));
    tvrdi(!!x && isDeepStrictEqual(x.brojke, BROJKE), 'popis (' + tko + '): brojke točne', x && JSON.stringify(x.brojke));
  }
  const c1 = await rpc(so.ANON, 'objava_citaj', { p_id: P });
  const izvor = await redci('/rest/v1/node_content?node_id=eq.' + matA + '&select=payload');
  tvrdi(uspjeh(c1) && c1.json.stanje === 'ziva' && isDeepStrictEqual(c1.json.payload, izvor[0].payload) && c1.json.ima_poveznice === false,
    'objava_citaj (anon): payload jednak materijalu', opis(c1));

  // ================= 4 SNIMKA =================
  nova('4 snimka');
  await upisi(A, matA, gradivo('v2'));
  const c2 = await rpc(B.jwt, 'objava_citaj', { p_id: P });
  tvrdi(uspjeh(c2) && isDeepStrictEqual(c2.json.payload, izvor[0].payload), 'izmjena materijala ne mijenja objavu', opis(c2));
  odbija(await objavi(A, matA), '53400', 'objava_limit', 'ponovna objava unutar 60 s');
  const pm = await pomakni(P, 'updated_at', 5 * 60000);
  tvrdi(uspjeh(pm), 'priprema: updated_at pomaknut 5 min unatrag', opis(pm));
  const o2 = await objavi(A, matA, { p_opis: 'Drugi opis' });
  tvrdi(uspjeh(o2) && o2.json.verzija === 2 && o2.json.nova === false && o2.json.id === P, 'poslije 60 s → {verzija:2, nova:false}, isti id', opis(o2));
  const c3 = await rpc(so.ANON, 'objava_citaj', { p_id: P });
  tvrdi(uspjeh(c3) && c3.json.verzija === 2 && c3.json.opis === 'Drugi opis' && JSON.stringify(c3.json.payload).includes('Tekst v2'), 'sadržaj je nov', opis(c3));

  // ================= 5 ODBIJANJA =================
  nova('5 odbijanja objave');
  const matC = await materijal(C, 'Materijal C', gradivo('c'));
  odbija(await objavi(C, matC), '42501', 'objava_nadimak', 'C bez nadimka');
  odbija(await objavi(B, matA), 'P0001', 'node_denied', 'B objavljuje A-ov čvor');
  odbija(await objavi(A, await cvor(A, 'Polica A', 'folder')), '22023', 'objava_nije_materijal', 'polica umjesto materijala');
  const np = await rpc(A.jwt, 'objavi_materijal', { p_node: matA, p_subject: 'zz-nema-' + hex(4) });
  odbija(np, '22023', 'objava_predmet', 'nepoznat predmet');
  odbija(await objavi(A, await materijal(A, 'Tek stvoren')), '22023', 'objava_prazna', 'tek stvoren materijal (payload {})');
  odbija(await objavi(A, await materijal(A, 'Samo lekcija', { prva: { name: 'Prazna' } })), '22023', 'objava_prazna', 'lekcija bez ijedne stavke');
  odbija(await objavi(A, matA, { p_opis: 'x'.repeat(301) }), '22023', 'objava_opis', 'opis od 301 znaka');
  const D = await novi('d');
  const matD = await materijal(D, 'Materijal D', sPoveznicom('https://primjer.invalid/a'));
  odbija(await objavi(D, matD), '42501', 'objava_poveznice', 'novi račun s https poveznicom');
  await upisi(D, matD, sPoveznicom(null));
  const od = await objavi(D, matD);
  tvrdi(uspjeh(od) && od.json.nova === true, 'kontrola: isti payload BEZ poveznice prolazi', opis(od));
  if (!od.json || !od.json.id) throw new Error('bez objave D nema daljnjih tvrdnji');
  const PD = od.json.id;
  // poveznice: jedan novi račun smije ih probati sve, jer odbijena objava ne troši dnevnu branu
  const F = await novi('f');
  const VANJSKE = ['//primjer.invalid/x', '\\\\primjer.invalid\\x', '/\\primjer.invalid', ' //primjer.invalid/x', 'HTTPS://primjer.invalid/a', 'mailto:netko@primjer.invalid', 'javascript:alert(1)', 'stranica.html'];
  for (const href of VANJSKE) {
    const fn = await svc('/rest/v1/rpc/_mreza_vanjske_poveznice', { method: 'POST', body: JSON.stringify({ p: sPoveznicom(href) }) });
    tvrdi(fn.json === true, 'zastavica: ' + JSON.stringify(href) + ' je vanjska', opis(fn));
    const node = await materijal(F, 'Materijal F');
    const pn = await rpc(F.jwt, 'publish_node', { p_node_id: node, p_payload: sPoveznicom(href), p_base_version: 1 });
    if (uspjeh(pn)) odbija(await objavi(F, node), '42501', 'objava_poveznice', 'novi račun, ' + JSON.stringify(href));
    else {
      console.log('     ' + JSON.stringify(href) + ': publish_node ga ne prima → ' + pn.status + ' ' + (pn.json && pn.json.message.slice(0, 90)));
      await svc('/rest/v1/node_content?node_id=eq.' + node, { method: 'PATCH', body: JSON.stringify({ payload: sPoveznicom(href) }) });
      const r = await objavi(F, node);
      tvrdi(greska(r, '22023', 'sadrzaj_neispravan'), 'novi račun, ' + JSON.stringify(href) + ' (upisan servisnim ključem) → objava staje na profilu', opis(r));
    }
  }
  for (const href of ['#sidro', '/put', '/']) {
    const fn = await svc('/rest/v1/rpc/_mreza_vanjske_poveznice', { method: 'POST', body: JSON.stringify({ p: sPoveznicom(href) }) });
    tvrdi(fn.json === false, 'zastavica: ' + JSON.stringify(href) + ' NIJE vanjska', opis(fn));
    const I = await novi('i');
    const ri = await objavi(I, await materijal(I, 'Materijal I', sPoveznicom(href)));
    const ci = ri.json && ri.json.id ? await rpc(so.ANON, 'objava_citaj', { p_id: ri.json.id }) : null;
    tvrdi(uspjeh(ri) && ci.json.ima_poveznice === false, 'novi račun s ' + JSON.stringify(href) + ' objavljuje, ima_poveznice=false', opis(ri));
  }
  const an = await rpc(so.ANON, 'objavi_materijal', { p_node: matA, p_subject: PREDMET });
  tvrdi(bezPrava(an), 'anon → 401/42501', opis(an));

  // ================= 6 BRANA =================
  nova('6 brana dnevnog broja');
  odbija(await objavi(A, await materijal(A, 'Drugi materijal A', gradivo('drugi'))), '53400', 'objava_limit', 'novi račun, druga NOVA objava u 24 h');
  preskoci('5 novih u 24 h (račun ≥ 7 dana)', 'auth.users.created_at se ne da mijenjati REST-om; jednokratni računi su uvijek novi');

  // ================= 7 USPOREDNO =================
  nova('7 usporedno');
  const zive = (k) => redci('/rest/v1/community_posts?author_id=eq.' + k.id + '&select=id,stanje,verzija');
  const H = await novi('h');
  const matH = await materijal(H, 'Materijal H', gradivo('h'));
  const G = await novi('g');
  const matG = [await materijal(G, 'G jedan', gradivo('g1')), await materijal(G, 'G dva', gradivo('g2'))];
  for (const [ime, k, cvorovi] of [['isti materijal', H, [matH, matH]], ['dva materijala istog novog računa (brava)', G, matG]]) {
    const par = await Promise.all(cvorovi.map((n) => objavi(k, n)));
    const ok = par.filter(uspjeh), ne = par.filter((r) => !uspjeh(r));
    const baza = await zive(k);
    console.log('     odgovori: ' + par.map((r) => r.status + (r.json && r.json.code ? '/' + r.json.code : '')).join(' · '));
    tvrdi(ok.length === 1 && baza.length === 1 && baza[0].stanje === 'ziva', ime + ': točno jedna živa objava', JSON.stringify(baza) + ' ' + par.map(opis).join(' | '));
    tvrdi(ne.length === 1 && greska(ne[0], '53400', 'objava_limit'), ime + ': drugi poziv → imenovan objava_limit', ne.map(opis).join(' | '));
    if (ne.some((r) => r.status >= 500)) opazi('PostgREST vraća SQLSTATE 53400 kao HTTP ' + ne[0].status + ' (imenovana brana, ne neuhvaćen kvar)');
  }

  // ================= 8 POVLAČENJE =================
  nova('8 povlačenje');
  const W = await novi('w');
  const PW = (await objaviMora(W, await materijal(W, 'Materijal W', gradivo('w')), { p_opis: 'za povući' })).id;
  const prW = await rpc(B.jwt, 'prijavi_objavu', { p_id: PW, p_razlog: 'spam' });
  odbija(await rpc(B.jwt, 'povuci_objavu', { p_id: PW }), 'P0002', 'objava_nema', 'B povlači tuđu');
  const jos = await rpc(so.ANON, 'objava_citaj', { p_id: PW });
  tvrdi(uspjeh(jos) && jos.json.stanje === 'ziva', 'tuđi pokušaj nije ništa promijenio', opis(jos));
  const pov = await rpc(W.jwt, 'povuci_objavu', { p_id: PW });
  tvrdi(uspjeh(pov) && pov.json.ok === true, 'autor povuče svoju', opis(pov));
  const l8 = await rpc(so.ANON, 'zajednica_popis', { p_subject: PREDMET });
  tvrdi(uspjeh(l8) && !l8.json.objave.some((q) => q.id === PW) && l8.json.objave.some((q) => q.id === P), 'nestaje s popisa (ostale ostaju)', opis(l8));
  odbija(await rpc(so.ANON, 'objava_citaj', { p_id: PW }), 'P0002', 'objava_nema', 'anon čita povučenu');
  const moja = await rpc(W.jwt, 'objava_citaj', { p_id: PW });
  tvrdi(uspjeh(moja) && moja.json.stanje === 'povucena' && !('payload' in moja.json), "autor: stanje 'povucena' BEZ payloada", opis(moja));
  const bw = await redci('/rest/v1/community_posts?id=eq.' + PW + '&select=payload,brojke,opis,stanje');
  tvrdi(isDeepStrictEqual(bw[0], { payload: {}, brojke: {}, opis: null, stanje: 'povucena' }), 'u bazi payload = {}', JSON.stringify(bw));
  const rw = await redci('/rest/v1/community_reports?post_id=eq.' + PW + '&select=stanje');
  tvrdi(uspjeh(prW) && rw.length === 1 && rw[0].stanje === 'otvorena', 'povlačenje NE zatvara otvorenu prijavu', opis(prW) + ' ' + JSON.stringify(rw));

  // ================= 9 PRIJAVA =================
  nova('9 prijava');
  const p1 = await rpc(B.jwt, 'prijavi_objavu', { p_id: P, p_razlog: 'netocno', p_napomena: 'Probna napomena' });
  tvrdi(uspjeh(p1) && p1.json.nova === true, 'B prijavi → {nova:true}', opis(p1));
  const p2 = await rpc(B.jwt, 'prijavi_objavu', { p_id: P, p_razlog: 'spam' });
  tvrdi(uspjeh(p2) && p2.json.nova === false, 'ista ponovno → {nova:false}', opis(p2));
  const rp = await redci('/rest/v1/community_reports?post_id=eq.' + P + '&select=razlog,reporter_id');
  tvrdi(rp.length === 1 && rp[0].razlog === 'netocno' && rp[0].reporter_id === B.id, 'u bazi jedan red', JSON.stringify(rp));
  odbija(await rpc(A.jwt, 'prijavi_objavu', { p_id: P, p_razlog: 'spam' }), '22023', 'prijava_vlastita', 'A prijavljuje svoju');
  odbija(await rpc(B.jwt, 'prijavi_objavu', { p_id: P, p_razlog: 'ne-svidja-mi-se' }), '22023', 'prijava_razlog', 'krivi razlog');
  const pa = await rpc(so.ANON, 'prijavi_objavu', { p_id: P, p_razlog: 'spam' });
  tvrdi(bezPrava(pa), 'anon prijava → 401/42501', opis(pa));
  odbija(await rpc(B.jwt, 'prijavi_objavu', { p_id: so.NULA, p_razlog: 'spam' }), 'P0002', 'objava_nema', 'nepostojeća objava');
  odbija(await rpc(B.jwt, 'prijavi_objavu', { p_id: PW, p_razlog: 'spam' }), 'P0002', 'objava_nema', 'povučena objava');

  // ================= 11 AI-TOKEN =================
  nova('11 AI-token');
  const ai = await so.oauthToken(A.jwt);
  const aiTok = ai.token;
  tvrdi(ai.claims.client_id === ai.client_id && ai.claims.sub === A.id, 'pravi OAuth token korisnika A (client_id, sub, uloga ' + ai.claims.role + ')', JSON.stringify(ai.claims).slice(0, 200));
  const DEVET = [
    ['objavi_materijal', { p_node: matA, p_subject: PREDMET }, (r) => uspjeh(r) || greska(r, '53400', 'objava_limit')],
    ['povuci_objavu', { p_id: so.NULA }, (r) => greska(r, 'P0002', 'objava_nema')],
    ['zajednica_popis', { p_subject: PREDMET }, uspjeh],
    ['objava_citaj', { p_id: P }, uspjeh],
    ['moje_objave', {}, uspjeh],
    ['prijavi_objavu', { p_id: P, p_razlog: 'spam' }, (r) => greska(r, '22023', 'prijava_vlastita')],
    ['admin_prijave', {}, (r) => greska(r, '42501', 'zabranjeno')],
    ['admin_rijesi_prijave', { p_objava: P, p_odluka: 'ostavi' }, (r) => greska(r, '42501', 'zabranjeno')],
    ['admin_zabrani_objave', { p_handle: A.nadimak, p_dana: 1, p_razlog: 'probno obrazloženje' }, (r) => greska(r, '42501', 'zabranjeno')]
  ];
  for (const [ime, args, kontrola] of DEVET) {
    const z = await rpc(aiTok, ime, args);
    const k = await rpc(A.jwt, ime, args);
    const brava = z.status === 403 && z.json && z.json.code === '42501' && /^(permission denied for function|mreza_zabranjeno)/.test(z.json.message);
    tvrdi(brava && kontrola(k), ime + ': AI odbijen bravom, običan token daje drugi ishod', 'AI ' + opis(z) + ' | običan ' + opis(k));
  }

  // ================= 10 ADMIN =================
  nova('10 admin');
  const NEADMIN = [['admin_prijave', {}], ['admin_rijesi_prijave', { p_objava: P, p_odluka: 'ukloni', p_razlog: 'probno obrazloženje' }], ['admin_zabrani_objave', { p_handle: A.nadimak, p_dana: 3, p_razlog: 'probno obrazloženje' }]];
  for (const [ime, args] of NEADMIN) odbija(await rpc(B.jwt, ime, args), '42501', 'zabranjeno', 'ne-admin ' + ime);
  if (!admin) preskoci('admin tvrdnje', 'nema STAGING_TEST_ADMIN_EMAIL/PASSWORD');
  else {
    const pd = await rpc(B.jwt, 'prijavi_objavu', { p_id: PD, p_razlog: 'ostalo' });
    tvrdi(uspjeh(pd) && pd.json.nova === true, 'priprema: B prijavi D-ovu objavu', opis(pd));
    const ap = await rpc(admin, 'admin_prijave');
    const x = Array.isArray(ap.json) && ap.json.find((q) => q.objava === P);
    tvrdi(x && x.prijava === 1 && isDeepStrictEqual(x.razlozi, ['netocno']) && x.autor === A.nadimak && x.napomene.includes('Probna napomena') && x.predmet === PREDMET,
      'admin_prijave: objava s brojem prijava i razlozima', opis(ap));
    odbija(await rpc(admin, 'admin_rijesi_prijave', { p_objava: P, p_odluka: 'ukloni' }), '22023', 'razlog_obavezan', 'ukloni bez obrazloženja');
    odbija(await rpc(admin, 'admin_rijesi_prijave', { p_objava: P, p_odluka: 'ukloni', p_razlog: 'kratko' }), '22023', 'razlog_obavezan', 'ukloni s prekratkim obrazloženjem');
    const RAZLOG = 'Netočan sadržaj, probno uklanjanje';
    const uk = await rpc(admin, 'admin_rijesi_prijave', { p_objava: P, p_odluka: 'ukloni', p_razlog: RAZLOG });
    tvrdi(uspjeh(uk) && uk.json.ok === true && uk.json.prijava === 1, 'admin ukloni → {ok:true, prijava:1}', opis(uk));
    const l10 = await rpc(so.ANON, 'zajednica_popis', { p_subject: PREDMET });
    tvrdi(uspjeh(l10) && !l10.json.objave.some((q) => q.id === P), 'uklonjena nestaje s popisa', opis(l10));
    odbija(await rpc(so.ANON, 'objava_citaj', { p_id: P }), 'P0002', 'objava_nema', 'anon čita uklonjenu');
    odbija(await rpc(B.jwt, 'objava_citaj', { p_id: P }), 'P0002', 'objava_nema', 'B čita uklonjenu');
    const au = await rpc(A.jwt, 'objava_citaj', { p_id: P });
    tvrdi(uspjeh(au) && au.json.stanje === 'uklonjena' && au.json.razlog === RAZLOG && !('payload' in au.json), "autor: 'uklonjena' + razlog, bez payloada", opis(au));
    const mo = await rpc(A.jwt, 'moje_objave');
    const m = Array.isArray(mo.json) && mo.json.find((q) => q.id === P);
    tvrdi(m && m.stanje === 'uklonjena' && m.razlog === RAZLOG && m.materijal === matA, 'moje_objave: stanje i razlog', opis(mo));
    const z1 = await redci('/rest/v1/mod_actions?target_id=eq.' + P + '&select=action,actor_id,target_user,target_kind,reason');
    tvrdi(z1.length === 1 && z1[0].action === 'post_removed' && z1[0].target_user === A.id && !!z1[0].actor_id && z1[0].actor_id !== A.id && z1[0].reason === RAZLOG,
      'mod_actions: post_removed, target_user = A, izvršitelj ≠ A', JSON.stringify(z1));
    const rz = await redci('/rest/v1/community_reports?post_id=eq.' + P + '&select=stanje');
    tvrdi(rz.length === 1 && rz[0].stanje === 'prihvacena', 'prijava → prihvacena', JSON.stringify(rz));

    const os = await rpc(admin, 'admin_rijesi_prijave', { p_objava: PD, p_odluka: 'ostavi' });
    tvrdi(uspjeh(os) && os.json.prijava === 1, 'ostavi → {prijava:1}', opis(os));
    const rd = await redci('/rest/v1/community_reports?post_id=eq.' + PD + '&select=stanje');
    const ziva = await rpc(so.ANON, 'objava_citaj', { p_id: PD });
    const ap2 = await rpc(admin, 'admin_prijave');
    tvrdi(rd.length === 1 && rd[0].stanje === 'odbacena' && uspjeh(ziva) && ziva.json.stanje === 'ziva' && !ap2.json.some((q) => q.objava === PD || q.objava === P),
      'ostavi: prijave zatvorene i van reda, objava ostaje živa', JSON.stringify(rd) + ' ' + opis(ziva));
    const z2 = await redci('/rest/v1/mod_actions?target_id=eq.' + PD + '&select=action,target_user');
    tvrdi(z2.length === 1 && z2[0].action === 'reports_dismissed' && z2[0].target_user === D.id, 'mod_actions: reports_dismissed', JSON.stringify(z2));

    const zb = await rpc(admin, 'admin_zabrani_objave', { p_handle: A.nadimak, p_dana: 3, p_razlog: 'probna zabrana objava' });
    tvrdi(uspjeh(zb) && zb.json.ok === true, 'admin_zabrani_objave → ok', opis(zb));
    odbija(await objavi(A, matA), '42501', 'objava_zabrana', 'zabranjeni A objavljuje');
    const PB = await objavi(B, await materijal(B, 'Materijal B', gradivo('b')));
    tvrdi(uspjeh(PB) && PB.json.nova === true, 'kontrola: B i dalje objavljuje', opis(PB));
    const sk = await rpc(admin, 'admin_zabrani_objave', { p_handle: A.nadimak, p_dana: 0, p_razlog: 'probno ukidanje zabrane' });
    tvrdi(uspjeh(sk) && (await redci('/rest/v1/community_bans?user_id=eq.' + A.id + '&select=user_id')).length === 0, 'dana 0 skida zabranu', opis(sk));
    odbija(await objavi(A, matA), '42501', 'objava_uklonjena', 'uklonjeni materijal i bez zabrane');
    const matA2 = await materijal(A, 'Drugi neuklonjeni materijal A', gradivo('a2'));
    odbija(await objavi(A, matA2), '53400', 'objava_limit', 'poslije skidanja A s drugim materijalom stane tek na dnevnoj brani');
    await pomakni(P, 'created_at', 25 * 3600000);
    await svc('/rest/v1/community_posts?author_id=eq.' + A.id + '&stanje=neq.uklonjena', { method: 'PATCH', body: JSON.stringify({ created_at: new Date(Date.now() - 25 * 3600000).toISOString() }) });
    const ponovno = await objavi(A, matA2);
    tvrdi(uspjeh(ponovno) && ponovno.json.nova === true, 'sutradan A bez zabrane objavljuje DRUGI materijal', opis(ponovno));
    odbija(await objavi(A, matA), '42501', 'objava_uklonjena', 'uklonjeni materijal ni sutradan');
    const zz = await redci('/rest/v1/mod_actions?target_id=eq.' + A.nadimak + '&select=action,target_user&order=id.asc');
    tvrdi(isDeepStrictEqual(zz.map((q) => q.action), ['post_ban', 'post_ban_lifted']) && zz.every((q) => q.target_user === A.id), 'mod_actions: post_ban + post_ban_lifted', JSON.stringify(zz));

    odbija(await rpc(A.jwt, 'povuci_objavu', { p_id: P }), 'P0002', 'objava_nema', 'autor povlači UKLONJENU');
    const trag = await redci('/rest/v1/community_posts?id=eq.' + P + '&select=stanje,razlog,payload');
    tvrdi(trag[0].stanje === 'uklonjena' && trag[0].razlog === RAZLOG && JSON.stringify(trag[0].payload).includes('Tekst v2'),
      'u bazi payload uklonjene NIJE prazan (dokaz moderacije ostaje)', JSON.stringify(trag).slice(0, 200));
  }

  // ================= 16–19 nalazi recenzije =================
  if (!DIO) await recenzija(admin);

  // ================= 9b brana prijava =================
  nova('9b brana prijava (20 u 24 h)');
  {
    const punjenje = Array.from({ length: 19 }, (_, i) => ({ subject_id: PREDMET, author_id: A.id, naslov: 'punjenje ' + i, payload: {}, stanje: 'povucena', created_at: '2026-01-01T00:00:00Z' }));
    const pp = await svc('/rest/v1/community_posts', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(punjenje) });
    const prije = await redci('/rest/v1/community_reports?reporter_id=eq.' + B.id + '&select=id');
    const trebam = 19 - prije.length;
    const pr = await svc('/rest/v1/community_reports', { method: 'POST', body: JSON.stringify(pp.json.slice(0, trebam).map((q) => ({ post_id: q.id, reporter_id: B.id, razlog: 'spam' }))) });
    tvrdi(uspjeh(pp) && uspjeh(pr), 'priprema: B ima 19 prijava u 24 h', opis(pp) + ' ' + opis(pr));
    const nove = [];
    for (const k of [H, G]) nove.push((await zive(k))[0].id);
    const r20 = await rpc(B.jwt, 'prijavi_objavu', { p_id: nove[0], p_razlog: 'spam' });
    tvrdi(uspjeh(r20) && r20.json.nova === true, 'kontrola: 20. prijava prolazi', opis(r20));
    odbija(await rpc(B.jwt, 'prijavi_objavu', { p_id: nove[1], p_razlog: 'spam' }), '53400', 'prijava_limit', '21. prijava');
  }

  // ================= 14 SLIKE =================
  if (!DIO) await slike(B, admin);

  // ================= 1 ZATVORENOST =================
  nova('1 zatvorenost');
  const uloge = [['anon', so.ANON], ['prijavljeni', A.jwt]];
  if (admin) uloge.push(['admin', admin]); else preskoci('admin izravno', 'nema admin računa');
  const TABLICE = {
    community_posts: { subject_id: PREDMET, author_id: A.id, naslov: 'mimo RPC-a', payload: {} },
    community_reports: { post_id: PD, reporter_id: A.id, razlog: 'spam' },
    community_bans: { user_id: B.id, until: '2027-01-01T00:00:00Z' },
    community_subjects: { subject_id: 'zz-mimo-' + hex(4) },
    community_post_keys: { kljuc: crypto.randomUUID(), user_id: B.id }
  };
  for (const [t, tijelo] of Object.entries(TABLICE)) {
    const kontrola = await svc('/rest/v1/' + t + '?select=*&limit=1');
    tvrdi(uspjeh(kontrola) && kontrola.json.length >= (['community_bans', 'community_post_keys'].includes(t) ? 0 : 1), 'kontrola: servisni ključ čita ' + t, opis(kontrola));
    for (const [tko, tok] of uloge) {
      const g = await zahtjev('/rest/v1/' + t + '?select=*&limit=1', { headers: zaglavlja(tok) });
      tvrdi(bezPrava(g), t + ' ' + tko + ': čitanje odbijeno (42501)', opis(g));
      const i = await zahtjev('/rest/v1/' + t, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo) });
      tvrdi(bezPrava(i), t + ' ' + tko + ': INSERT odbijen (42501)', opis(i));
    }
  }
  const redak = (await redci('/rest/v1/community_posts?id=eq.' + PD + '&select=*'))[0];
  const POMOCNE = { _mreza_ai_zabrana: {}, _mreza_brojke: { p: {} }, _mreza_objava_van: { p: redak, p_handle: 'x', p_uid: so.NULA },
    _mreza_vanjske_poveznice: { p: {} }, _mreza_slike: { p: {} }, _mreza_kljuc_u_smece: { p_kljuc: so.NULA }, _mreza_pocisti_poziv: {} };
  const aiPom = (await so.oauthToken(A.jwt)).token;
  for (const [ime, args] of Object.entries(POMOCNE)) {
    const k = await svc('/rest/v1/rpc/' + ime, { method: 'POST', body: JSON.stringify(args) });
    console.log('     ' + ime + ' servisnim ključem: HTTP ' + k.status);
    for (const [tko, tok] of uloge.concat([['AI-token', aiPom]])) {
      const r = await rpc(tok, ime, args);
      tvrdi(bezPrava(r), ime + ' ' + tko + ': nije izvršiva (42501)', opis(r));
    }
  }

  // ================= 3 BEZ TUĐEG IDENTITETA =================
  nova('3 bez user_id i maila');
  if (admin) await rpc(B.jwt, 'prijavi_objavu', { p_id: PD, p_razlog: 'spam' });
  const PA = (await zive(A)).find((q) => q.stanje === 'ziva');
  if (admin && PA) {                               // A-ova živa objava u redu prijava
    await svc('/rest/v1/community_reports?reporter_id=eq.' + B.id + '&stanje=eq.odbacena', { method: 'DELETE' });
    await rpc(B.jwt, 'prijavi_objavu', { p_id: PA.id, p_razlog: 'spam' });
    await rpc(admin, 'admin_prijave');
  }
  for (const ime of ['zajednica_popis', 'objava_citaj', 'moje_objave', 'admin_prijave']) {
    const svi = javni.filter((j) => j.ime === ime).map((j) => j.tekst).join('\n').toLowerCase();
    if (ime === 'admin_prijave' && !admin) { preskoci(ime, 'nema admin računa'); continue; }
    tvrdi(svi.includes(A.nadimak), ime + ': kontrola — pretraga vidi A-ov nadimak', svi.slice(0, 200));
    tvrdi(!svi.includes(A.id.toLowerCase()) && !svi.includes(A.email.toLowerCase()), ime + ': nema A-ov user_id ni mail', svi.slice(0, 200));
  }

  // ================= 12 BRISANJE RAČUNA =================
  nova('12 brisanje računa');
  const br = (p) => redci(p).then((r) => r.length);
  const mojeA = 'author_id=eq.' + A.id;
  const idA = (await redci('/rest/v1/community_posts?' + mojeA + '&select=id')).map((q) => q.id).join(',');
  const prijeB = await br('/rest/v1/community_reports?reporter_id=eq.' + B.id + '&select=id');
  const prijeBp = await br('/rest/v1/community_posts?author_id=eq.' + B.id + '&select=id');
  const prijeA = await br('/rest/v1/community_reports?post_id=in.(' + idA + ')&select=id');
  tvrdi(prijeB > 0 && idA.length > 0 && prijeA > 0 && (!admin || prijeBp > 0), 'priprema: postoje objave i prijave za brisanje', JSON.stringify({ prijeB, prijeBp, prijeA }));
  const dA = await svc('/auth/v1/admin/users/' + A.id, { method: 'DELETE' });
  tvrdi(uspjeh(dA), 'obrisan račun A (autor, meta moderacije)', opis(dA));
  tvrdi(await br('/rest/v1/community_posts?id=in.(' + idA + ')&select=id') === 0 && await br('/rest/v1/community_reports?post_id=in.(' + idA + ')&select=id') === 0, 'A-ove objave i prijave na njih su nestale');
  const dB = await svc('/auth/v1/admin/users/' + B.id, { method: 'DELETE' });
  tvrdi(uspjeh(dB), 'obrisan račun B (prijavitelj i autor)', opis(dB));
  tvrdi(await br('/rest/v1/community_reports?reporter_id=eq.' + B.id + '&select=id') === 0 && await br('/rest/v1/community_posts?author_id=eq.' + B.id + '&select=id') === 0, 'B-ove prijave i objave su nestale');
  tvrdi(await br('/rest/v1/community_posts?id=eq.' + PD + '&select=id') === 1, 'kontrola: D-ova objava ostaje');
  if (!admin) preskoci('mod_actions.target_user → null', 'nema admin računa');
  else {
    const z = await redci('/rest/v1/mod_actions?target_id=eq.' + P + '&select=action,target_user');
    tvrdi(z.length === 1 && z[0].action === 'post_removed' && z[0].target_user === null, 'mod_actions red ostaje, target_user = null', JSON.stringify(z));
  }
}

// ================= 13 POMETENOST =================
const inUpit = (a) => 'in.(' + a.join(',') + ')';
// ---- nalazi recenzije (povlačenje nije izlaz · utrka · ponovna prijava · video) -------------------
const stanjeObjave = async (id) => (await redci('/rest/v1/community_posts?id=eq.' + id + '&select=stanje,razlog,slike_kljuc,verzija'))[0];
const prijaveZa = (id) => redci('/rest/v1/community_reports?post_id=eq.' + id + '&select=id,stanje,razlog,napomena,created_at');
const prijavi = (k, id, razlog = 'spam') => rpc(k.jwt, 'prijavi_objavu', { p_id: id, p_razlog: razlog });
const povuci = async (k, id) => { const r = await rpc(k.jwt, 'povuci_objavu', { p_id: id }); if (!uspjeh(r)) throw new Error('priprema: povuci ' + opis(r)); };
const RAZLOG_R = 'Probno uklanjanje za nalaze recenzije';
const ukloni = (admin, id) => rpc(admin, 'admin_rijesi_prijave', { p_objava: id, p_odluka: 'ukloni', p_razlog: RAZLOG_R });

async function recenzija(admin) {
  const prijavitelj = await novi('rp');
  const video = (vid) => ({ prva: { name: 'V', learn: { blocks: [odlomak('b1', 'tekst')].concat(vid ? [{ id: 'v1', type: 'video', videoId: 'dQw4w9WgXcQ' }] : []) } } });

  nova('19 video je vanjski sadržaj');
  const fv = await svc('/rest/v1/rpc/_mreza_vanjske_poveznice', { method: 'POST', body: JSON.stringify({ p: video(true) }) });
  const fb = await svc('/rest/v1/rpc/_mreza_vanjske_poveznice', { method: 'POST', body: JSON.stringify({ p: video(false) }) });
  tvrdi(fv.json === true, 'zastavica: video blok je vanjski', opis(fv));
  tvrdi(fb.json === false, 'kontrola: isti payload bez videa nije', opis(fb));
  const V = await novi('v');
  const matV = await materijal(V, 'Materijal V', video(true));
  odbija(await objavi(V, matV), '42501', 'objava_poveznice', 'novi račun s videom');
  await upisi(V, matV, video(false));
  const ov = await objavi(V, matV);
  tvrdi(uspjeh(ov) && (await redci('/rest/v1/community_posts?id=eq.' + ov.json.id + '&select=ima_poveznice'))[0].ima_poveznice === false,
    'kontrola: bez videa novi račun objavljuje, ima_poveznice=false', opis(ov));
  preskoci('video na računu ≥ 7 dana → ima_poveznice=true kroz RPC', 'auth.users.created_at se ne da mijenjati REST-om');

  if (!admin) { preskoci('16–18 recenzija', 'nema admin računa'); return; }

  nova('16 povlačenje nije izlaz iz moderacije');
  // kontrola bez uklanjanja: povuci → objavi prolazi
  const K = await novi('rk');
  const matK = await materijal(K, 'Materijal K', gradivo('k'));
  const k1 = (await objaviMora(K, matK)).id;
  await povuci(K, k1);
  await pomakni(k1, 'created_at', 25 * 3600000);
  const k2 = await objavi(K, matK);
  tvrdi(uspjeh(k2) && k2.json.nova === true && k2.json.id !== k1, 'kontrola: povučen (neuklonjen) materijal se smije objaviti ponovno', opis(k2));
  // uklanjanje POVUČENE, bez ponovne objave
  const R = await novi('rr');
  const matR = await materijal(R, 'Materijal R', gradivo('r'));
  const r1 = (await objaviMora(R, matR)).id;
  tvrdi(uspjeh(await prijavi(prijavitelj, r1)), 'priprema: prijava na R');
  await povuci(R, r1);
  const red = await rpc(admin, 'admin_prijave');
  const stavka = Array.isArray(red.json) && red.json.find((q) => q.objava === r1);
  tvrdi(stavka && stavka.stanje === 'povucena' && stavka.prijava === 1, "admin_prijave vraća povučenu s otvorenom prijavom, stanje 'povucena'", opis(red));
  tvrdi(uspjeh(k2) && uspjeh(await prijavi(prijavitelj, k2.json.id)), 'priprema: prijava na živu');
  const red2 = await rpc(admin, 'admin_prijave');
  const zivaStavka = uspjeh(k2) && Array.isArray(red2.json) && red2.json.find((q) => q.objava === k2.json.id);
  tvrdi(zivaStavka && zivaStavka.stanje === 'ziva', "kontrola: živa u redu nosi stanje 'ziva'", opis(red2));
  const u1 = await ukloni(admin, r1);
  tvrdi(uspjeh(u1) && u1.json.prijava === 1 && (await stanjeObjave(r1)).stanje === 'uklonjena', 'ukloni na povučenoj → uklonjena', opis(u1));
  tvrdi((await prijaveZa(r1)).every((q) => q.stanje === 'prihvacena'), 'njezina prijava → prihvacena');
  await pomakni(r1, 'created_at', 25 * 3600000);
  odbija(await objavi(R, matR), '42501', 'objava_uklonjena', 'poslije uklanjanja povučene');
  // povuci → objavi opet → admin ukloni STARU
  const S = await saSlikama('rs');
  const ps = await pripremiMora(S.k, S.node);
  const s1 = (await objaviMora(S.k, S.node, { p_kljuc: ps.kljuc, p_slike: ps.slike })).id;
  tvrdi(uspjeh(await prijavi(prijavitelj, s1)), 'priprema: prijava na S');
  await povuci(S.k, s1);
  await pomakni(s1, 'created_at', 25 * 3600000);
  const ps2 = await pripremiMora(S.k, S.node);
  const s2 = (await objaviMora(S.k, S.node, { p_kljuc: ps2.kljuc, p_slike: ps2.slike })).id;
  const drugiMat = await materijal(S.k, 'Drugi materijal S', gradivo('s-drugi'));
  await pomakni(s2, 'created_at', 25 * 3600000);
  const drugi = (await objaviMora(S.k, drugiMat)).id;
  tvrdi((await kljucRed(ps2.kljuc)).stanje === 'u_objavi', 'priprema: ključ nove objave je u_objavi');
  const u2 = await ukloni(admin, s1);
  tvrdi(uspjeh(u2), 'admin ukloni staru (povučenu)', opis(u2));
  const poslije = await stanjeObjave(s2);
  tvrdi((await stanjeObjave(s1)).stanje === 'uklonjena' && poslije.stanje === 'uklonjena' && poslije.razlog === RAZLOG_R && poslije.slike_kljuc === null,
    'i NOVA živa objava istog materijala je uklonjena', JSON.stringify(poslije));
  const kl = (await kljucRed(ps2.kljuc)).stanje;
  tvrdi(['smece', 'obrisan'].includes(kl), 'ključ slika nove objave je u smeću', kl);
  tvrdi((await stanjeObjave(drugi)).stanje === 'ziva', 'kontrola: objava DRUGOG materijala istog autora ostaje živa');
  await pomakni(s2, 'created_at', 25 * 3600000);
  odbija(await objavi(S.k, S.node), '42501', 'objava_uklonjena', 'materijal je blokiran');

  nova('18 ponovna prijava poslije nove verzije');
  const T = await novi('rt');
  const matT = await materijal(T, 'Materijal T', gradivo('t1'));
  const t1 = (await objaviMora(T, matT)).id;
  await prijavi(prijavitelj, t1, 'netocno');
  const prije = (await prijaveZa(t1))[0];
  const otv = await prijavi(prijavitelj, t1);
  tvrdi(uspjeh(otv) && otv.json.nova === false, 'otvorena prijava → nova:false', opis(otv));
  await rpc(admin, 'admin_rijesi_prijave', { p_objava: t1, p_odluka: 'ostavi' });
  const bez = await prijavi(prijavitelj, t1);
  tvrdi(uspjeh(bez) && bez.json.nova === false && (await prijaveZa(t1))[0].stanje === 'odbacena', 'kontrola: odbačena BEZ nove verzije ostaje nova:false', opis(bez));
  await pomakni(t1, 'updated_at', 5 * 60000);
  await upisi(T, matT, gradivo('t2'));
  const nv = await objaviMora(T, matT);
  tvrdi(nv.verzija === 2, 'priprema: verzija 2', JSON.stringify(nv));
  const opet = await prijavi(prijavitelj, t1, 'spam');
  const sad = await prijaveZa(t1);
  tvrdi(uspjeh(opet) && opet.json.nova === true, 'odbačena + nova verzija → nova:true', opis(opet));
  tvrdi(sad.length === 1 && sad[0].id === prije.id && sad[0].stanje === 'otvorena' && sad[0].razlog === 'spam' && sad[0].created_at > prije.created_at,
    'ista prijava ponovno otvorena, s novim razlogom', JSON.stringify(sad));
  const jos = await prijavi(prijavitelj, t1);
  tvrdi(uspjeh(jos) && jos.json.nova === false, 'ponovno otvorena → opet nova:false', opis(jos));

  nova('17 utrka nove verzije s uklanjanjem');
  // Veći payload produlji posao između prve provjere `uklonjena` i zaključavanja reda (ondje je rupa).
  const veliko = (o) => { const g = gradivo(o); for (let i = 0; i < 900; i++) g.prva.learn.blocks.push(odlomak('v' + i, 'x'.repeat(400))); return g; };
  const ishodi = {};
  const zaostale = [];
  // Povučena objava nema živi red na kojem bi `objavi_materijal` čekao, pa je to zasebna utrka (nalaz 27.12.).
  // ⚠️ Taj uski trenutak REST ne pogađa: ovaj krug prolazi i bez brave `mreza_cvor`. Rupu je dokazala otvorena transakcija (PROGRESS 27.12.).
  for (const [kasni, povucena] of [0, 20, 40, 60, 90, 130, 180, 250].flatMap((x) => [[x, false], [x, true]])) {
    const U = await novi('ru');
    const mat = await materijal(U, 'Materijal U', veliko('u1'));
    const id = (await objaviMora(U, mat)).id;
    await prijavi(prijavitelj, id);
    await pomakni(id, 'updated_at', 5 * 60000);
    await pomakni(id, 'created_at', 25 * 3600000);   // bez ovoga bi NOVU objavu zaustavila dnevna brana i sakrila rupu
    if (povucena) await povuci(U, id);
    const [v, a] = await Promise.all([objavi(U, mat), new Promise((ok) => setTimeout(ok, kasni)).then(() => ukloni(admin, id))]);
    const ishod = (povucena ? 'povučena: ' : '') + (uspjeh(v) ? 'verzija ' + v.json.verzija + (v.json.nova ? ' NOVA' : '') : String(v.json && v.json.message).split(':')[0]);
    ishodi[ishod] = (ishodi[ishod] || 0) + 1;
    const svi = await redci('/rest/v1/community_posts?author_id=eq.' + U.id + '&select=id,stanje,verzija');
    svi.forEach((q) => { if (!stanje.objave.includes(q.id)) stanje.objave.push(q.id); });
    if (!uspjeh(a) || (!povucena && svi.length !== 1) || svi.some((q) => q.stanje !== 'uklonjena')) zaostale.push({ kasni, povucena, admin: opis(a), svi });
  }
  console.log('     ishodi objave: ' + JSON.stringify(ishodi));
  tvrdi(zaostale.length === 0, '16 utrka: poslije svake postoji samo uklonjena objava (nijedna živa)', JSON.stringify(zaostale));
}

async function pometi() {
  const ciljevi = stanje.objave.concat(stanje.nadimci);
  const d = (p) => svc(p, { method: 'DELETE' }).catch(() => {});
  if (ciljevi.length) await d('/rest/v1/mod_actions?target_id=' + inUpit(ciljevi));
  await d('/rest/v1/community_posts?subject_id=eq.' + PREDMET);
  // ključevi PRIJE računa (brisanjem računa `user_id` postane null)
  if (stanje.korisnici.length) {
    const r = await svc('/rest/v1/community_post_keys?user_id=in.(' + stanje.korisnici.join(',') + ')&select=kljuc').catch(() => null);
    for (const q of (r && Array.isArray(r.json) ? r.json : [])) if (!stanje.kljucevi.includes(q.kljuc)) stanje.kljucevi.push(q.kljuc);
  }
  for (const k of stanje.kljucevi) {
    const puts = await datotekeKljuca(k).catch(() => []);
    if (puts.length) await svc('/storage/v1/object/' + OBJ, { method: 'DELETE', body: JSON.stringify({ prefixes: puts }) }).catch(() => {});
    await d('/rest/v1/community_post_keys?kljuc=eq.' + k);
  }
  for (const id of stanje.korisnici) {             // Storage PRIJE računa (vlasnik objekata)
    const puts = await sveSlike(id).catch(() => []);
    if (puts.length) await svc('/storage/v1/object/' + BUCKET, { method: 'DELETE', body: JSON.stringify({ prefixes: puts }) }).catch(() => {});
  }
  await so.pometi().catch(() => {});
  if (stanje.nadimci.length) await d('/rest/v1/reserved_handles?handle=' + inUpit(stanje.nadimci));
  await d('/rest/v1/community_subjects?subject_id=eq.' + PREDMET);
}
async function pometenost() {
  nova('13 pometenost');
  await pometi();
  const prazno = async (ime, put) => { const r = await svc(put); tvrdi(Array.isArray(r.json) && r.json.length === 0, ime, opis(r)); };
  const k = inUpit(stanje.korisnici);
  await prazno('community_posts: nema objava testnog predmeta', '/rest/v1/community_posts?subject_id=eq.' + PREDMET + '&select=id');
  await prazno('community_posts: nema objava testnih korisnika', '/rest/v1/community_posts?author_id=' + k + '&select=id');
  await prazno('community_reports: nema prijava testnih korisnika', '/rest/v1/community_reports?reporter_id=' + k + '&select=id');
  if (stanje.objave.length) await prazno('community_reports: nema prijava na testne objave', '/rest/v1/community_reports?post_id=' + inUpit(stanje.objave) + '&select=id');
  await prazno('community_bans: nema zabrana', '/rest/v1/community_bans?user_id=' + k + '&select=user_id');
  await prazno('community_subjects: testni predmet obrisan', '/rest/v1/community_subjects?subject_id=eq.' + PREDMET + '&select=subject_id');
  await prazno('mod_actions: nema test-zapisa', '/rest/v1/mod_actions?target_id=' + inUpit(stanje.objave.concat(stanje.nadimci)) + '&select=id');
  if (stanje.kljucevi.length) await prazno('community_post_keys: nema testnih ključeva', '/rest/v1/community_post_keys?kljuc=' + inUpit(stanje.kljucevi) + '&select=kljuc');
  let javnih = 0;
  for (const kk of stanje.kljucevi) javnih += (await datotekeKljuca(kk)).length;
  tvrdi(javnih === 0, 'post-images: nema datoteka testnih ključeva (' + stanje.kljucevi.length + ')', javnih + ' ostalo');
  let objekata = 0;
  for (const id of stanje.korisnici) objekata += (await sveSlike(id)).length;
  tvrdi(objekata === 0, 'Storage: nema objekata testnih korisnika', objekata + ' ostalo');
  let ostalo = 0;
  for (const id of stanje.korisnici) if ((await svc('/auth/v1/admin/users/' + id)).status !== 404) ostalo++;
  tvrdi(stanje.korisnici.length > 0 && ostalo === 0, 'svih ' + stanje.korisnici.length + ' jednokratnih računa ne postoji', ostalo + ' ostalo');
}

let prekinut = false;
for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    if (prekinut) return;
    prekinut = true;
    console.error('\n⚠️ prekid (' + sig + ') — pometam');
    pometi().finally(() => process.exit(130));
  });
}

(async () => {
  let pao = null;
  try { await (process.argv.includes('--raspored') ? raspored() : glavno()); } catch (e) { pao = e; console.error('❌ prekinuto na grupi „' + grupa + '":', e.message); }
  finally { try { await pometenost(); } catch (e) { pao = pao || e; console.error('❌ pometenost', e.message); } }
  console.log('\n--- po grupama (prošlo/palo/preskočeno) ---');
  const sum = { ok: 0, pal: 0, skip: 0 };
  for (const [ime, g] of [...grupe].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]))) {
    console.log('  ' + ime.padEnd(34) + g.ok + ' / ' + g.pal + ' / ' + g.skip);
    sum.ok += g.ok; sum.pal += g.pal; sum.skip += g.skip;
  }
  if (opazanja.length) console.log('\nOpažanja (ne ruše test):\n  • ' + [...new Set(opazanja)].join('\n  • '));
  console.log(`\n${sum.pal || pao ? '❌' : '✅'} ${sum.ok}/${sum.ok + sum.pal} prošlo · palo ${sum.pal} · preskočeno ${sum.skip}${pao ? ' · PREKINUTO' : ''}`);
  process.exit(sum.pal || pao ? 1 : 0);
})();
