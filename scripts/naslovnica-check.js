/* eslint-disable no-console */
// ===== WIDGETI W2 — naslovnica materijala, kroz pravi put (PostgREST + Storage + Edge + JWT) =====
// Pokreni: `npm run test:naslovnica`   (m2-objave.sql, m3-korisnost.sql, w1-pocetna.sql, pa w2-naslovnica.sql)
//
// Tvrdnje su rečenice iz zaglavlja `supabase/w2-naslovnica.sql`. Pomoćnici su preslikani iz
// `mreza-objava-check.js`.
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici (@sokrat-test.invalid) i
//    jednokratni predmet `zz-test-<hex>` pometu se u `finally` i na prekid, zajedno s datotekama u
//    `node-images` i `post-images`. `mod_actions` se NE briše. Admin račun (STAGING_TEST_ADMIN_*) se
//    samo PRIJAVLJUJE i zove `admin_*` nad objavama jednokratnih korisnika.
//
// GRANICE: brisanje računa (`delete-account`) se ne ponavlja ovdje (slike ključa mjeri `test:mreza-objava`);
// sučelje ne postoji; obrnuta provjera nad SQL-om nije moguća odavde (nema DDL-a).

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

// ---- mjerač ---------------------------------------------------------------------------------------
const grupe = new Map();
const pali = [], preskoceni = [], opazanja = [];
let grupa = '?';
const red = () => { if (!grupe.has(grupa)) grupe.set(grupa, { ok: 0, pal: 0, skip: 0 }); return grupe.get(grupa); };
const nova = (ime) => { grupa = ime; console.log('\n— ' + ime); red(); };
const record = (ime, uvjet, detalj) => {
  if (uvjet) { red().ok++; console.log('  ✅ ' + ime); }
  else { red().pal++; pali.push('[' + grupa + '] ' + ime); console.log('  ❌ ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 500) : '')); }
  return !!uvjet;
};
const preskoci = (ime, razlog) => { red().skip++; preskoceni.push(ime + ' — ' + razlog); console.log('  ⏭️  ' + ime + ' preskočeno: ' + razlog); };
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
/** Sirovi tekstovi svih odgovora popisa i čitanja — u njima ne smije biti privatne putanje ni user_id. */
const javni = [];
const JAVNI_RPC = ['zajednica_popis', 'objava_citaj', 'moje_objave', 'pocetna_popis', 'profil_javni'];
async function rpc(tok, ime, tijelo) {
  const r = await zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo || {}) });
  if (JAVNI_RPC.includes(ime) && tok !== so.SERVICE) javni.push({ ime, tekst: r.tekst });
  return r;
}
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
const redci = async (put) => { const r = await svc(put); if (!Array.isArray(r.json)) throw new Error(put + ' → ' + r.status + ' ' + r.tekst); return r.json; };

const opis = (r) => r.status + ' ' + r.tekst.slice(0, 260);
const uspjeh = (r) => r.status >= 200 && r.status < 300;
const greska = (r, kod, ime) => !uspjeh(r) && !!r.json && r.json.code === kod && String(r.json.message).startsWith(ime);
const bezPrava = (r) => [401, 403].includes(r.status) && !!r.json && r.json.code === '42501';
const odbija = (r, kod, ime, sto) => record(sto + ' → ' + ime + ' (' + kod + ')', greska(r, kod, ime), opis(r));
const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- korisnici i gradivo --------------------------------------------------------------------------
const hex = (n) => crypto.randomBytes(n).toString('hex');
const PREDMET = 'zz-test-' + hex(5);
const stanje = { korisnici: [], mailovi: [], nadimci: [], objave: [], kljucevi: [], izvori: [] };
const BUCKET = 'node-images';
const OBJ = 'post-images';

async function prijava(email, password) {
  for (let i = 0; ; i++) {
    try { return await so.prijava(email, password); }
    catch (e) {
      if (i >= 20 || !/^signIn 429/.test(e.message)) throw e;
      console.log('     prijava: 429, čekam 30 s');
      await spavaj(30000);
    }
  }
}
async function novi(oznaka) {
  const k = await so.noviKorisnik({ prefiks: 'naslov-' + oznaka });
  stanje.korisnici.push(k.id);
  stanje.mailovi.push(k.email);
  k.jwt = await prijava(k.email, k.password);
  k.nadimak = 'ns' + hex(5);
  const r = await rpc(k.jwt, 'set_profile_handle', { p_handle: k.nadimak });
  if (!uspjeh(r)) throw new Error('set_profile_handle ' + opis(r));
  stanje.nadimci.push(k.nadimak);
  return k;
}
async function mora(k, ime, args) {
  const r = await rpc(k.jwt, ime, args);
  if (!uspjeh(r)) throw new Error('priprema: ' + ime + ' ' + opis(r));
  return r.json;
}
const cvor = (k, ime, kind = 'study') => mora(k, 'create_node', { p_parent: null, p_kind: kind, p_name: ime });
async function upisi(k, node, payload) {
  const v = await zahtjev('/rest/v1/node_content?node_id=eq.' + node + '&select=version', { headers: zaglavlja(k.jwt) });
  await mora(k, 'publish_node', { p_node_id: node, p_payload: payload, p_base_version: v.json[0].version });
}
const odlomak = (id, text) => ({ id, type: 'paragraph', text });
const gradivo = (oznaka, slike = []) => ({
  prva: {
    name: 'Prva ' + oznaka,
    flashcards: [{ id: 'k1', question: 'Pojam ' + oznaka, answer: 'Objašnjenje' }],
    learn: { title: 'T', blocks: [odlomak('b1', 'Tekst ' + oznaka)].concat(slike.map((p, i) => ({ id: 's' + i, type: 'image', src: 'node-img:' + p }))) }
  }
});
async function materijal(k, ime, slike) {
  const id = await cvor(k, ime);
  await upisi(k, id, gradivo(ime, slike));
  return id;
}
async function objavi(k, node, extra) {
  const r = await rpc(k.jwt, 'objavi_materijal', Object.assign({ p_node: node, p_subject: PREDMET }, extra));
  if (r.json && r.json.id && !stanje.objave.includes(r.json.id)) stanje.objave.push(r.json.id);
  return r;
}
const pomakni = (post, stupac, msUnatrag) => svc('/rest/v1/community_posts?id=eq.' + post, {
  method: 'PATCH', body: JSON.stringify({ [stupac]: new Date(Date.now() - msUnatrag).toISOString() })
});

// ---- Storage i Edge -------------------------------------------------------------------------------
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const PNG2 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC', 'base64');
const MIME = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };
const putanja = (k, node, ext = 'png', ime = crypto.randomUUID()) => k.id + '/' + node + '/' + ime + '.' + ext;
async function upload(k, put, bajtovi = PNG) {
  const ext = put.slice(put.lastIndexOf('.') + 1);
  const r = await so.http('/storage/v1/object/' + BUCKET + '/' + put, { method: 'POST', headers: zaglavlja(k.jwt, { 'Content-Type': MIME[ext] || 'image/png' }), body: bajtovi });
  if (r.status !== 200) throw new Error('upload ' + put + ' ' + r.status + ' ' + (await r.text()).slice(0, 200));
}
/** Nova prava slika u prefiksu (korisnik, čvor). */
async function slika(k, node, bajtovi = PNG, ext = 'png') {
  const p = putanja(k, node, ext);
  await upload(k, p, bajtovi);
  stanje.izvori.push(p);
  return p;
}
const svcList = async (bucket, prefix) => {
  const r = await svc('/storage/v1/object/list/' + bucket, { method: 'POST', body: JSON.stringify({ prefix, limit: 100 }) });
  if (!Array.isArray(r.json)) throw new Error('list ' + bucket + ' ' + opis(r));
  return r.json;
};
async function sveSlike(uid) {
  const van = [];
  for (const m of await svcList(BUCKET, uid)) {
    if (m.id) van.push(uid + '/' + m.name);
    else for (const f of await svcList(BUCKET, uid + '/' + m.name)) van.push(uid + '/' + m.name + '/' + f.name);
  }
  return van;
}
const datotekeKljuca = async (k) => (await svcList(OBJ, k)).map((x) => k + '/' + x.name);
/** Javni GET BEZ ijednog zaglavlja, mimo CDN predmemorije. */
async function javno(put, bajtovi = PNG) {
  const r = await so.http('/storage/v1/object/public/' + OBJ + '/' + put + '?svjeze=' + hex(6), { method: 'GET' });
  const b = Buffer.from(await r.arrayBuffer());
  return { status: r.status, ista: r.status === 200 && b.equals(bajtovi) };
}
const nestala = (g) => g.status === 400 || g.status === 404;

async function edge(fn, tok, tijelo) {
  return zahtjev('/functions/v1/' + fn, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo) });
}
async function pripremi(k, node) {
  const r = await edge('objava-slike', k.jwt, { akcija: 'pripremi', node });
  if (r.json && r.json.kljuc) stanje.kljucevi.push(r.json.kljuc);
  return r;
}
async function pripremiMora(k, node) {
  const r = await pripremi(k, node);
  if (!uspjeh(r) || !r.json.kljuc) throw new Error('priprema: pripremi ' + opis(r));
  return r.json;
}
/** Priprema + objava; ključ se preskače kad ga baza nije izdala. */
async function kroz(k, node) {
  const p = await pripremi(k, node);
  if (!uspjeh(p)) return { p, o: p };
  const o = await objavi(k, node, p.json.kljuc ? { p_kljuc: p.json.kljuc, p_slike: p.json.slike } : undefined);
  return { p, o };
}
async function pocisti() {
  const r = await edge('objava-slike', so.ANON, { akcija: 'pocisti' });
  if (!uspjeh(r) || r.json.ok !== true || r.json.palo !== 0) throw new Error('pocisti ' + opis(r));
}

// ---- čitanje stanja -------------------------------------------------------------------------------
const cover = async (node) => (await redci('/rest/v1/nodes?id=eq.' + node + '&select=cover_path'))[0].cover_path;
const postRed = async (id) => (await redci('/rest/v1/community_posts?id=eq.' + id + '&select=naslovnica,slike_kljuc,stanje'))[0];
const kljucRed = async (k) => (await redci('/rest/v1/community_post_keys?kljuc=eq.' + k + '&select=stanje'))[0] || null;
const uSmecu = (red_) => !!red_ && (red_.stanje === 'smece' || red_.stanje === 'obrisan');
const postavi = (tok, node, put) => rpc(tok, 'postavi_naslovnicu', { p_node: node, p_put: put });
const profil = (tok, h) => rpc(tok, 'profil_javni', { p_handle: h });

/** Prvi objekt s tim `id`-jem i ključem `naslov` bilo gdje u odgovoru. */
function nadji(x, id) {
  if (Array.isArray(x)) { for (const y of x) { const n = nadji(y, id); if (n) return n; } return null; }
  if (!x || typeof x !== 'object') return null;
  if (x.id === id && 'naslov' in x) return x;
  return nadji(Object.values(x), id);
}
/** Stavka objave u svim čitačima: ime → objekt (ili null ako je čitač ne vraća). */
async function citaci(tok, post, autor) {
  const pozivi = {
    'zajednica_popis': () => rpc(tok, 'zajednica_popis', { p_subject: PREDMET }),
    'zajednica_popis(4)': () => rpc(tok, 'zajednica_popis', { p_subject: PREDMET, p_offset: 0, p_poredak: 'novo', p_upit: null }),
    'objava_citaj': () => rpc(tok, 'objava_citaj', { p_id: post }),
    'pocetna_popis': () => rpc(tok, 'pocetna_popis', { p_prikaz: 'novo', p_predmeti: [PREDMET] }),
    'profil_javni': () => profil(tok, autor.nadimak)
  };
  const van = {};
  for (const [ime, f] of Object.entries(pozivi)) {
    const r = await f();
    const x = uspjeh(r) ? nadji(r.json, post) || (ime === 'objava_citaj' && r.json && r.json.id === post ? r.json : null) : null;
    van[ime] = { x, r };
  }
  return van;
}
async function tvrdiNaslovnicu(sto, tok, post, autor, ocekivano) {
  const c = await citaci(tok, post, autor);
  for (const [ime, { x, r }] of Object.entries(c)) {
    record(sto + ': ' + ime + " nosi ključ 'naslovnica' = " + (ocekivano === null ? 'null' : 'javna putanja'),
      !!x && Object.prototype.hasOwnProperty.call(x, 'naslovnica') && x.naslovnica === ocekivano,
      x ? JSON.stringify(x.naslovnica) : opis(r));
  }
}

// ---- grupe ----------------------------------------------------------------------------------------
async function postavljanje() {
  nova('1 postavljanje');
  const A = await novi('pos');
  const study = await cvor(A, 'M', 'study');
  const folder = await cvor(A, 'Polica', 'folder');
  for (const [sto, node] of [['materijal', study], ['polica', folder]]) {
    const p = await slika(A, node);
    const r = await postavi(A.jwt, node, p);
    record(sto + ': vlasnik postavi naslovnicu → {ok, cover_path}', uspjeh(r) && r.json.ok === true && r.json.cover_path === p, opis(r));
    record(sto + ': nodes.cover_path = putanja', await cover(node) === p, await cover(node));
    const s = await zahtjev('/rest/v1/nodes?id=eq.' + node + '&select=cover_path', { headers: zaglavlja(A.jwt) });
    record(sto + ': vlasnik ga čita svojim tokenom (kontrola RLS)', uspjeh(s) && s.json.length === 1 && s.json[0].cover_path === p, opis(s));
    for (const [oblik, v] of [['null', null], ["''", ''], ['razmaci', '   ']]) {
      await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: p });
      const m = await postavi(A.jwt, node, v);
      record(sto + ': p_put ' + oblik + ' miče sliku', uspjeh(m) && m.json.cover_path === null && await cover(node) === null, opis(m));
    }
  }
  for (const ext of ['jpg', 'webp', 'gif']) {
    const p = await slika(A, study, PNG, ext);
    const r = await postavi(A.jwt, study, p);
    record('ekstenzija .' + ext + ' se prima', uspjeh(r) && await cover(study) === p, opis(r));
  }
  const dugo64 = putanja(A, study, 'png', 'a'.repeat(64));
  await upload(A, dugo64);
  const r64 = await postavi(A.jwt, study, dugo64);
  record('ime od točno 64 znaka se prima (kontrola uz 65)', uspjeh(r64), opis(r64));
}

async function odbijanja() {
  nova('2 odbijanja');
  const A = await novi('odbA'), B = await novi('odbB');
  const node = await cvor(A, 'M'), drugi = await cvor(A, 'Drugi'), tudi = await cvor(B, 'B-ov');
  const baza = await slika(A, node);
  await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: baza });

  const uploadani = async (put) => { await upload(A, put); return put; };
  const bPut = await slika(B, tudi);
  const dPut = await slika(A, drugi);
  const aFile = await slika(A, node);
  const slucajevi = [
    ['putanja tuđeg korisnika (datoteka postoji)', bPut],
    ['putanja drugog vlastitog čvora (datoteka postoji)', dPut],
    ['prefiks A + mapa tuđeg čvora', A.id + '/' + tudi + '/x.png'],
    ['../ u mapu drugog čvora', A.id + '/' + node + '/../' + drugi + '/x.png'],
    ['../ unutar iste mape', A.id + '/' + node + '/x/../' + aFile.split('/')[2]],
    ['drugi bucket-prefiks post-images/', 'post-images/' + aFile],
    ['prefiks node-img:', 'node-img:' + aFile],
    ['vodeća kosa crta', '/' + aFile],
    ['apsolutni URL', 'https://primjer.invalid/a.png'],
    ['dodatna podmapa', A.id + '/' + node + '/pod/x.png'],
    ['bez datoteke (samo mapa)', A.id + '/' + node + '/'],
    ['novi redak na kraju', aFile + '\n'],
    ['ekstenzija .svg (datoteka postoji)', await uploadani(putanja(A, node, 'svg'))],
    ['ekstenzija .exe (datoteka postoji)', await uploadani(putanja(A, node, 'exe'))],
    ['ekstenzija .PNG velikim slovima (datoteka postoji)', await uploadani(putanja(A, node, 'PNG'))],
    ['bez ekstenzije (datoteka postoji)', await uploadani(A.id + '/' + node + '/bezekstenzije')],
    ['ime od 65 znakova (datoteka postoji)', await uploadani(putanja(A, node, 'png', 'a'.repeat(65)))],
    ['ime s točkom/podvlakom (datoteka postoji)', await uploadani(putanja(A, node, 'png', 'a_b.c'))],
    ['uid velikim slovima', A.id.toUpperCase() + '/' + node + '/x.png']
  ];
  for (const [sto, put] of slucajevi) {
    const r = await postavi(A.jwt, node, put);
    const c = await cover(node);
    record(sto + ' → naslovnica_putanja, cover_path netaknut', greska(r, '22023', 'naslovnica_putanja') && c === baza, opis(r) + ' | cover=' + c);
  }
  const nema = await postavi(A.jwt, node, putanja(A, node));
  record('nepostojeća datoteka → naslovnica_nema (22023), netaknut', greska(nema, '22023', 'naslovnica_nema') && await cover(node) === baza, opis(nema));
  const ob = await slika(A, node);
  const del = await so.http('/storage/v1/object/' + BUCKET, { method: 'DELETE', headers: zaglavlja(A.jwt), body: JSON.stringify({ prefixes: [ob] }) });
  const r2 = await postavi(A.jwt, node, ob);
  record('obrisana datoteka → naslovnica_nema', del.status === 200 && greska(r2, '22023', 'naslovnica_nema'), del.status + ' ' + opis(r2));
  const ok = await postavi(A.jwt, node, aFile);
  record('kontrola: ispravna putanja poslije svih odbijanja prolazi', uspjeh(ok) && await cover(node) === aFile, opis(ok));
  await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: baza });

  // tko
  const gost = await postavi(so.ANON, node, aFile);
  record('gost → 401/42501, netaknut', bezPrava(gost) && await cover(node) === baza, opis(gost));
  const gostNull = await postavi(so.ANON, node, null);
  record('gost ne može ni maknuti', bezPrava(gostNull) && await cover(node) === baza, opis(gostNull));
  const ai = await so.oauthToken(A.jwt);
  for (const [sto, put] of [['postaviti', aFile], ['maknuti', null]]) {
    const r = await postavi(ai.token, node, put);
    record('AI-token ne može ' + sto + ' → 403/42501, netaknut', r.status === 403 && r.json && r.json.code === '42501' && await cover(node) === baza, opis(r));
  }
  for (const [sto, put] of [['svojom putanjom', bPut], ['A-ovom putanjom', aFile], ['null (micanje)', null]]) {
    const r = await postavi(B.jwt, node, put);
    record('B na A-ov čvor ' + sto + ' → node_denied, netaknut', greska(r, 'P0001', 'node_denied') && await cover(node) === baza, opis(r));
  }
  const nepostojeci = await postavi(A.jwt, so.NULA, null);
  record('nepostojeći čvor → node_not_found', greska(nepostojeci, 'P0001', 'node_not_found'), opis(nepostojeci));
  const obr = await cvor(A, 'Za brisanje');
  const obrPut = await slika(A, obr);
  await mora(A, 'delete_node', { p_id: obr });
  for (const [sto, put] of [['postaviti', obrPut], ['maknuti', null]]) {
    const r = await postavi(A.jwt, obr, put);
    record('obrisan čvor: ne može ' + sto + ' → node_deleted', greska(r, 'P0001', 'node_deleted'), opis(r));
  }

  // izravni REST i pomoćnik
  const patch = await zahtjev('/rest/v1/nodes?id=eq.' + node, { method: 'PATCH', headers: zaglavlja(A.jwt, { Prefer: 'return=representation' }), body: JSON.stringify({ cover_path: aFile }) });
  record('izravan update nodes.cover_path (authenticated, vlasnik) → 42501, netaknut', bezPrava(patch) && await cover(node) === baza, opis(patch));
  const patchAnon = await zahtjev('/rest/v1/nodes?id=eq.' + node, { method: 'PATCH', headers: zaglavlja(so.ANON), body: JSON.stringify({ cover_path: null }) });
  record('izravan update kao anon → 42501, netaknut', bezPrava(patchAnon) && await cover(node) === baza, opis(patchAnon));
  const ins = await zahtjev('/rest/v1/nodes', { method: 'POST', headers: zaglavlja(A.jwt), body: JSON.stringify({ owner_id: A.id, kind: 'study', name: 'x', cover_path: bPut }) });
  record('izravan insert s cover_path (authenticated) → 42501', bezPrava(ins), opis(ins));
  const anonCit = await zahtjev('/rest/v1/nodes?id=eq.' + node + '&select=cover_path', { headers: zaglavlja(so.ANON) });
  record('anon ne čita nodes.cover_path (42501)', bezPrava(anonCit) && !anonCit.tekst.includes(baza), opis(anonCit));
  const bCit = await zahtjev('/rest/v1/nodes?id=eq.' + node + '&select=cover_path', { headers: zaglavlja(B.jwt) });
  record('B ne vidi tuđi cover_path (RLS: 0 redaka)', uspjeh(bCit) && bCit.json.length === 0, opis(bCit));
  for (const [tko, tok] of [['anon', so.ANON], ['authenticated', A.jwt]]) {
    const r = await rpc(tok, '_mreza_naslovnica', { n: { id: node } });
    record(tko + ' ne izvršava _mreza_naslovnica (42501)', bezPrava(r), opis(r));
  }
  const kv = await svc('/rest/v1/nodes?id=eq.' + node, { method: 'PATCH', body: JSON.stringify({ cover_path: '../../x.png' }) });
  record('check na nodes.cover_path odbija krivi oblik i servisnom ključu (23514)', !!kv.json && kv.json.code === '23514', opis(kv));
}

async function bezNaslovnice(admin) {
  nova('3 bez naslovnice');
  const A = await novi('bez');
  await mora(A, 'set_profile_visibility', { p_vidljivost: 'public' });
  const node = await materijal(A, 'Bez naslovnice');
  const { p, o } = await kroz(A, node);
  record('bez slika i bez naslovnice: pripremi → {kljuc:null, slike:{}}', uspjeh(p) && p.json.kljuc === null && Object.keys(p.json.slike).length === 0, opis(p));
  record('objava prolazi kao prije (verzija 1, nova)', uspjeh(o) && o.json.verzija === 1 && o.json.nova === true, opis(o));
  if (!uspjeh(o)) return;
  await tvrdiNaslovnicu('gost', so.ANON, o.json.id, A, null);
  const m = await rpc(A.jwt, 'moje_objave', {});
  const x = nadji(m.json, o.json.id);
  record("autor: moje_objave nosi 'naslovnica' = null", !!x && x.naslovnica === null && 'naslovnica' in x, opis(m));
}

async function samoNaslovnica() {
  nova('4 samo naslovnica');
  const A = await novi('samo'), B = await novi('samoB');
  await mora(A, 'set_profile_visibility', { p_vidljivost: 'public' });
  const node = await materijal(A, 'Samo naslovnica');
  const src = await slika(A, node);
  await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: src });
  const p = await pripremi(A, node);
  const k = p.json && p.json.kljuc;
  record('materijal bez slika u gradivu, s naslovnicom: ključ se izdaje, mapa {izvor → <kljuc>/0.png}',
    uspjeh(p) && !!k && JSON.stringify(p.json.slike) === JSON.stringify({ [src]: k + '/0.png' }), opis(p));
  if (!k) return;
  odbija(await objavi(A, node), '22023', 'objava_slike', 's naslovnicom BEZ p_kljuc i p_slike');
  odbija(await objavi(A, node, { p_kljuc: k, p_slike: {} }), '22023', 'objava_slike', 'mapa bez naslovnice');
  odbija(await objavi(A, node, { p_kljuc: k, p_slike: { [src]: k + '/7.png' } }), '22023', 'objava_slike', 'nepostojeća kopija');
  odbija(await objavi(A, node, { p_kljuc: k, p_slike: { [src]: src } }), '22023', 'objava_slike', 'izvorna putanja umjesto javne');
  const o = await objavi(A, node, { p_kljuc: k, p_slike: p.json.slike });
  record('objava prolazi', uspjeh(o) && o.json.nova === true, opis(o));
  if (!uspjeh(o)) return;
  const post = o.json.id;
  const r = await postRed(post);
  record('community_posts.naslovnica = <kljuc>/0.png, slike_kljuc = ključ, ključ u_objavi',
    r.naslovnica === k + '/0.png' && r.slike_kljuc === k && (await kljucRed(k)).stanje === 'u_objavi', JSON.stringify(r));
  await tvrdiNaslovnicu('gost', so.ANON, post, A, k + '/0.png');
  await tvrdiNaslovnicu('drugi korisnik', B.jwt, post, A, k + '/0.png');
  const g = await javno(k + '/0.png');
  record('gost bez ijednog zaglavlja dohvaća javnu kopiju (isti bajtovi)', g.status === 200 && g.ista, JSON.stringify(g));
  const c = await rpc(so.ANON, 'objava_citaj', { p_id: post });
  record('objava_citaj: payload ne spominje naslovnicu', uspjeh(c) && !JSON.stringify(c.json.payload).includes(k), opis(c));
  for (const [tko, tok] of [['anon', so.ANON], ['B', B.jwt]]) {
    const s = await zahtjev('/storage/v1/object/sign/' + BUCKET + '/' + src, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify({ expiresIn: 60 }) });
    record(tko + ' ne potpisuje privatni izvornik naslovnice', s.status >= 400, s.status + ' ' + s.tekst.slice(0, 120));
  }
  const cp = await svc('/rest/v1/community_posts?id=eq.' + post, { method: 'PATCH', body: JSON.stringify({ naslovnica: src }) });
  record('check na community_posts.naslovnica odbija privatni oblik (23514)', !!cp.json && cp.json.code === '23514', opis(cp));
  const an = await zahtjev('/rest/v1/community_posts?id=eq.' + post + '&select=naslovnica', { headers: zaglavlja(so.ANON) });
  record('tablica community_posts nije izravno čitljiva anonu', bezPrava(an), opis(an));
}

async function sGradivom() {
  nova('5 naslovnica i slike');
  const A = await novi('sg');
  const node = await cvor(A, 'Slike i naslovnica');
  const g1 = await slika(A, node, PNG2), g2 = await slika(A, node, PNG2);
  await upisi(A, node, gradivo('sg', [g1, g2]));
  const src = await slika(A, node, PNG);
  await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: src });
  const { p, o } = await kroz(A, node);
  record('2 slike + naslovnica: 3 kopije, sve pod ključem', uspjeh(p) && Object.keys(p.json.slike).length === 3 && (await datotekeKljuca(p.json.kljuc)).length === 3, opis(p));
  record('objava prolazi', uspjeh(o), opis(o));
  if (!uspjeh(o)) return;
  const r = await postRed(o.json.id);
  record('naslovnica = kopija IZVORA naslovnice (ne neke slike gradiva)', r.naslovnica === p.json.slike[src] && (await javno(r.naslovnica, PNG)).ista, JSON.stringify(r) + ' ' + JSON.stringify(p.json.slike));
  const c = await rpc(so.ANON, 'objava_citaj', { p_id: o.json.id });
  const t = JSON.stringify(c.json.payload);
  record('payload: obje slike post-img:, nema node-img:', t.includes('post-img:' + p.json.slike[g1]) && t.includes('post-img:' + p.json.slike[g2]) && !t.includes('node-img:'), t.slice(0, 300));

  const D = await novi('dup');
  const n2 = await cvor(D, 'Ista slika');
  const g = await slika(D, n2);
  await upisi(D, n2, gradivo('dup', [g]));
  await mora(D, 'postavi_naslovnicu', { p_node: n2, p_put: g });
  const { p: p2, o: o2 } = await kroz(D, n2);
  record('naslovnica = slika iz gradiva: jedna kopija, ne dvije', uspjeh(p2) && Object.keys(p2.json.slike).length === 1, opis(p2));
  record('... i naslovnica pokazuje na istu kopiju kao payload', uspjeh(o2) && (await postRed(o2.json.id)).naslovnica === p2.json.slike[g], opis(o2));
}

async function granica40() {
  nova('6 granica 40');
  const A = await novi('g40');
  const node = await cvor(A, '40');
  const putevi = Array.from({ length: 40 }, () => putanja(A, node));
  for (let i = 0; i < 40; i += 8) await Promise.all(putevi.slice(i, i + 8).map((x) => upload(A, x)));
  await upisi(A, node, gradivo('40', putevi));
  const src = await slika(A, node, PNG2);
  await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: src });
  const { p, o } = await kroz(A, node);
  record('40 slika gradiva + naslovnica prolazi (41 kopija; naslovnica se ne broji u 40)', uspjeh(p) && Object.keys(p.json.slike).length === 41 && uspjeh(o), opis(p) + ' | ' + opis(o));
  if (uspjeh(o)) record('naslovnica je 41. kopija i dohvatljiva', (await javno((await postRed(o.json.id)).naslovnica, PNG2)).ista);
  const visak = putanja(A, node);
  await upload(A, visak);
  const n41 = await materijal(A, '41', putevi.concat(visak));
  const s41 = await slika(A, n41);
  await mora(A, 'postavi_naslovnicu', { p_node: n41, p_put: s41 });
  const e = await pripremi(A, n41);
  record('41 slika gradiva i dalje odbijena (objava_slike)', e.status === 400 && e.json.error === 'objava_slike', opis(e));
}

async function obrisanaDatoteka() {
  nova('7 obrisana datoteka');
  const obrisi = (k, p) => so.http('/storage/v1/object/' + BUCKET, { method: 'DELETE', headers: zaglavlja(k.jwt), body: JSON.stringify({ prefixes: [p] }) });

  for (const [sto, sGr] of [['bez slika u gradivu', false], ['sa slikom u gradivu', true]]) {
    const A = await novi('obr');
    const node = await cvor(A, 'Obrisana ' + sto);
    const g = sGr ? await slika(A, node, PNG2) : null;
    await upisi(A, node, gradivo('obr', sGr ? [g] : []));
    const src = await slika(A, node);
    await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: src });
    await obrisi(A, src);
    record('priprema (' + sto + '): datoteke naslovnice više nema, cover_path je ostao', (await sveSlike(A.id)).every((x) => x !== src) && await cover(node) === src);
    const { p, o } = await kroz(A, node);
    record(sto + ': objava se NE ruši', uspjeh(p) && uspjeh(o), opis(p) + ' | ' + opis(o));
    if (uspjeh(o)) {
      const r = await postRed(o.json.id);
      record(sto + ': naslovnica null, slike gradiva ' + (sGr ? 'objavljene' : 'nema ključa'),
        r.naslovnica === null && (sGr ? !!r.slike_kljuc : r.slike_kljuc === null), JSON.stringify(r));
    }
  }

  const B = await novi('obr2');
  const node = await cvor(B, 'Obrisana izmedju');
  const g = await slika(B, node, PNG2);
  await upisi(B, node, gradivo('izm', [g]));
  const src = await slika(B, node);
  await mora(B, 'postavi_naslovnicu', { p_node: node, p_put: src });
  const p = await pripremiMora(B, node);
  await obrisi(B, src);
  const o = await objavi(B, node, { p_kljuc: p.kljuc, p_slike: p.slike });
  record('obrisana IZMEĐU pripreme i objave: objava prolazi, naslovnica null', uspjeh(o) && (await postRed(o.json.id)).naslovnica === null, opis(o));
  if (uspjeh(o)) opazi('tu je javna kopija obrisane naslovnice ostala pod ključem žive objave (' + (await javno(p.slike[src])).status + ')');

  const C = await novi('kasno');
  const n3 = await materijal(C, 'Naslovnica poslije pripreme', []);
  const pr = await pripremi(C, n3);
  const s3 = await slika(C, n3);
  await mora(C, 'postavi_naslovnicu', { p_node: n3, p_put: s3 });
  const o3 = await objavi(C, n3, pr.json.kljuc ? { p_kljuc: pr.json.kljuc, p_slike: pr.json.slike } : undefined);
  opazi('naslovnica postavljena IZMEĐU pripreme i objave → objavi_materijal ' + o3.status + ' ' + ((o3.json && o3.json.message) || ''));
}

async function noveVerzije() {
  nova('8 nova verzija');
  const A = await novi('ver');
  await mora(A, 'set_profile_visibility', { p_vidljivost: 'public' });
  const node = await materijal(A, 'Verzije');
  const s1 = await slika(A, node, PNG);
  await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: s1 });
  const { o } = await kroz(A, node);
  if (!uspjeh(o)) return record('priprema: prva objava', false, opis(o));
  const post = o.json.id;
  const r1 = await postRed(post);
  record('priprema: v1 naslovnica dohvatljiva', (await javno(r1.naslovnica, PNG)).ista);

  const s2 = await slika(A, node, PNG2);
  await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: s2 });
  record('prije nove verzije objava i dalje nosi staru naslovnicu (snimka)', (await postRed(post)).naslovnica === r1.naslovnica);
  await pomakni(post, 'updated_at', 5 * 60000);
  const { o: o2 } = await kroz(A, node);
  record('v2 prolazi', uspjeh(o2) && o2.json.verzija === 2, opis(o2));
  if (!uspjeh(o2)) return;
  const r2 = await postRed(post);
  record('v2: nova naslovnica zamjenjuje staru (novi ključ)', !!r2.naslovnica && r2.naslovnica !== r1.naslovnica && r2.slike_kljuc !== r1.slike_kljuc, JSON.stringify([r1, r2]));
  record('v2: stari ključ u smeću', uSmecu(await kljucRed(r1.slike_kljuc)));
  await tvrdiNaslovnicu('v2 gost', so.ANON, post, A, r2.naslovnica);
  await pocisti();
  record('v2: stara javna datoteka nije dohvatljiva (400/404)', nestala(await javno(r1.naslovnica, PNG)), JSON.stringify(await javno(r1.naslovnica)));
  record('v2: nova javna datoteka ima nove bajtove', (await javno(r2.naslovnica, PNG2)).ista);

  await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: null });
  await pomakni(post, 'updated_at', 5 * 60000);
  const { o: o3 } = await kroz(A, node);
  record('v3 (naslovnica maknuta) prolazi', uspjeh(o3) && o3.json.verzija === 3, opis(o3));
  const r3 = await postRed(post);
  record('v3: naslovnica null, bez ključa, stari ključ u smeću', r3.naslovnica === null && r3.slike_kljuc === null && uSmecu(await kljucRed(r2.slike_kljuc)), JSON.stringify(r3));
  await tvrdiNaslovnicu('v3 gost', so.ANON, post, A, null);
  await pocisti();
  record('v3: stara javna datoteka nije dohvatljiva (400/404)', nestala(await javno(r2.naslovnica, PNG2)));
}

async function povlacenje() {
  nova('9 povlacenje');
  const A = await novi('pov');
  const node = await materijal(A, 'Za povuci');
  const src = await slika(A, node);
  await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: src });
  const { o } = await kroz(A, node);
  if (!uspjeh(o)) return record('priprema: objava', false, opis(o));
  const post = o.json.id;
  const r = await postRed(post);
  record('priprema: javna kopija dohvatljiva dok je objava živa', (await javno(r.naslovnica)).ista);
  const pov = await rpc(A.jwt, 'povuci_objavu', { p_id: post });
  record('povuci_objavu prolazi', uspjeh(pov), opis(pov));
  const r2 = await postRed(post);
  record('povučena: community_posts.naslovnica = null', r2.naslovnica === null, JSON.stringify(r2));
  record('povučena: ključ u smeću', uSmecu(await kljucRed(r.slike_kljuc)));
  const moja = await rpc(A.jwt, 'objava_citaj', { p_id: post });
  record("povučena: autorov objava_citaj nosi 'naslovnica' = null", uspjeh(moja) && moja.json.stanje === 'povucena' && moja.json.naslovnica === null && 'naslovnica' in moja.json, opis(moja));
  odbija(await rpc(so.ANON, 'objava_citaj', { p_id: post }), 'P0002', 'objava_nema', 'povučena: gost');
  await pocisti();
  const g = await javno(r.naslovnica);
  record('povučena: poslije pocisti javni URL vraća 400/404', nestala(g), JSON.stringify(g));
  record('povučena: izvornik i cover_path vlasnika ostaju', await cover(node) === src && (await sveSlike(A.id)).includes(src));
}

async function uklanjanje(admin) {
  nova('10 admin uklanjanje');
  if (!admin) return preskoci('admin uklanjanje naslovnice', 'nema STAGING_TEST_ADMIN_*');
  const B = await novi('prijavitelj');
  const ukloni = (post) => rpc(admin, 'admin_rijesi_prijave', { p_objava: post, p_odluka: 'ukloni', p_razlog: 'Probno uklanjanje naslovnice' });
  const napravi = async (oznaka) => {
    const A = await novi(oznaka);
    const node = await materijal(A, 'Za ukloniti ' + oznaka);
    const src = await slika(A, node);
    await mora(A, 'postavi_naslovnicu', { p_node: node, p_put: src });
    const { o } = await kroz(A, node);
    if (!uspjeh(o)) throw new Error('priprema: objava ' + opis(o));
    return { A, node, src, post: o.json.id, red: await postRed(o.json.id) };
  };
  const provjeri = async (sto, post, red_) => {
    const r = await postRed(post);
    record(sto + ': naslovnica = null', r.naslovnica === null && r.stanje === 'uklonjena', JSON.stringify(r));
    record(sto + ': ključ u smeću', uSmecu(await kljucRed(red_.slike_kljuc)));
    await pocisti();
    const g = await javno(red_.naslovnica);
    record(sto + ': poslije pocisti javni URL vraća 400/404', nestala(g), JSON.stringify(g));
  };

  const X = await napravi('ukl');
  record('priprema: javna kopija dohvatljiva', (await javno(X.red.naslovnica)).ista);
  await mora(B, 'prijavi_objavu', { p_id: X.post, p_razlog: 'ostalo' });
  const u = await ukloni(X.post);
  record('admin ukloni prolazi', uspjeh(u), opis(u));
  await provjeri('uklonjena', X.post, X.red);

  // povučena-pa-objavljena-opet: uklanjanje STARE povučene skida i NOVU živu (petlja po node_id)
  const Y = await napravi('ukl2');
  await mora(B, 'prijavi_objavu', { p_id: Y.post, p_razlog: 'ostalo' });
  await mora(Y.A, 'povuci_objavu', { p_id: Y.post });
  await pomakni(Y.post, 'created_at', 25 * 3600000);
  const { o } = await kroz(Y.A, Y.node);
  if (!uspjeh(o) || !o.json.nova) return record('priprema: ponovna objava istog materijala', false, opis(o));
  const red2 = await postRed(o.json.id);
  record('priprema: ponovna objava nosi naslovnicu', !!red2.naslovnica && (await javno(red2.naslovnica)).ista);
  const u2 = await ukloni(Y.post);
  record('admin ukloni staru povučenu', uspjeh(u2), opis(u2));
  await provjeri('druga živa objava istog materijala', o.json.id, red2);
}

async function spremanje() {
  nova('11 spremljena kopija');
  const A = await novi('aut');
  const S = await novi('spr');
  const polica = await cvor(S, 'Polica S', 'folder');

  const n1 = await materijal(A, 'Kopija samo naslovnica');
  const s1 = await slika(A, n1);
  await mora(A, 'postavi_naslovnicu', { p_node: n1, p_put: s1 });
  const { o } = await kroz(A, n1);
  if (!uspjeh(o)) return record('priprema: objava', false, opis(o));
  const sp = await rpc(S.jwt, 'spremi_objavu', { p_id: o.json.id, p_polica: polica });
  record('spremi_objavu (bez slika u gradivu, s naslovnicom) i dalje radi', uspjeh(sp) && sp.json.nova === true, opis(sp));
  if (uspjeh(sp)) {
    record('kopija: cover_path null', await cover(sp.json.node) === null, await cover(sp.json.node));
    record('kopija: nijedna datoteka kod spremača', (await sveSlike(S.id)).length === 0, JSON.stringify(await sveSlike(S.id)));
  }

  const B = await novi('aut2');
  const n2 = await cvor(B, 'Kopija slike i naslovnica');
  const g1 = await slika(B, n2, PNG2);
  await upisi(B, n2, gradivo('kop', [g1]));
  const s2 = await slika(B, n2);
  await mora(B, 'postavi_naslovnicu', { p_node: n2, p_put: s2 });
  const { o: o2 } = await kroz(B, n2);
  if (!uspjeh(o2)) return record('priprema: druga objava', false, opis(o2));
  const e = await edge('spremi-objavu', S.jwt, { objava: o2.json.id, polica });
  record('Edge spremi-objavu (slike + naslovnica) radi', e.status === 200 && e.json.nova === true && !!e.json.node, opis(e));
  if (e.status === 200) {
    record('kopija: cover_path null', await cover(e.json.node) === null, await cover(e.json.node));
    const moje = (await sveSlike(S.id)).filter((x) => x.includes(e.json.node));
    record('kopija: kod spremača samo slika gradiva (1), ne i naslovnica', moje.length === 1, JSON.stringify(moje));
    const vl = await slika(S, e.json.node);
    const r = await postavi(S.jwt, e.json.node, vl);
    record('spremač na svoju kopiju smije postaviti vlastitu naslovnicu', uspjeh(r), opis(r));
  }
}

function identitet() {
  nova('12 privatnost');
  const sve = javni.map((x) => x.tekst).join('\n');
  record('prikupljeni su odgovori svih pet čitača', JAVNI_RPC.every((n) => javni.some((x) => x.ime === n)), [...new Set(javni.map((x) => x.ime))].join());
  const putevi = stanje.izvori.filter((p) => sve.includes(p) || sve.includes(p.split('/').slice(1).join('/')));
  record('nijedna izvorna privatna putanja u ' + javni.length + ' odgovora (' + stanje.izvori.length + ' izvora)', stanje.izvori.length > 0 && putevi.length === 0, putevi.slice(0, 3).join(' '));
  record("ni 'node-images', ni 'node-img:', ni 'cover_path'", !/node-images|node-img:|cover_path/.test(sve));
  record('nijedan user_id testnih korisnika', stanje.korisnici.every((id) => !sve.includes(id)));
}

// ---- pometanje ------------------------------------------------------------------------------------
const inUpit = (a) => 'in.(' + a.join(',') + ')';
async function pometi() {
  const d = (p) => svc(p, { method: 'DELETE' }).catch(() => {});
  await d('/rest/v1/community_posts?subject_id=eq.' + PREDMET);
  // ključevi PRIJE računa (brisanjem računa `user_id` postane null)
  if (stanje.korisnici.length) {
    const r = await svc('/rest/v1/community_post_keys?user_id=' + inUpit(stanje.korisnici) + '&select=kljuc').catch(() => null);
    for (const q of (r && Array.isArray(r.json) ? r.json : [])) if (!stanje.kljucevi.includes(q.kljuc)) stanje.kljucevi.push(q.kljuc);
  }
  for (const k of stanje.kljucevi) {
    const puts = await datotekeKljuca(k).catch(() => []);
    if (puts.length) await svc('/storage/v1/object/' + OBJ, { method: 'DELETE', body: JSON.stringify({ prefixes: puts }) }).catch(() => {});
    await d('/rest/v1/community_post_keys?kljuc=eq.' + k);
  }
  for (const id of stanje.korisnici) {             // Storage PRIJE računa (vlasnik objekata)
    const puts = await sveSlike(id).catch(() => []);
    for (let i = 0; i < puts.length; i += 50) await svc('/storage/v1/object/' + BUCKET, { method: 'DELETE', body: JSON.stringify({ prefixes: puts.slice(i, i + 50) }) }).catch(() => {});
  }
  await so.pometi().catch(() => {});
  if (stanje.nadimci.length) await d('/rest/v1/reserved_handles?handle=' + inUpit(stanje.nadimci));
  await d('/rest/v1/community_subjects?subject_id=eq.' + PREDMET);
}
async function pometenost() {
  nova('13 pometenost');
  await pometi();
  const prazno = async (n, put) => { const r = await svc(put); record(n, Array.isArray(r.json) && r.json.length === 0, opis(r)); };
  await prazno('nema testnih objava', '/rest/v1/community_posts?subject_id=eq.' + PREDMET + '&select=id');
  await prazno('testni predmet obrisan', '/rest/v1/community_subjects?subject_id=eq.' + PREDMET + '&select=subject_id');
  if (stanje.korisnici.length) await prazno('nema čvorova testnih korisnika', '/rest/v1/nodes?owner_id=' + inUpit(stanje.korisnici) + '&select=id');
  let objekata = 0;
  for (const k of stanje.kljucevi) objekata += (await svcList(OBJ, k)).length;
  for (const id of stanje.korisnici) objekata += (await sveSlike(id)).length;
  record('nijedna testna datoteka u node-images ni post-images', objekata === 0, objekata + ' ostalo');
  let ostalo = 0;
  for (const id of stanje.korisnici) if ((await svc('/auth/v1/admin/users/' + id)).status !== 404) ostalo++;
  record('svih ' + stanje.korisnici.length + ' jednokratnih računa ne postoji', stanje.korisnici.length > 0 && ostalo === 0, ostalo + ' ostalo');
}

async function glavno() {
  console.log('\n=== naslovnica (STAGING), predmet ' + PREDMET + ' ===');
  const s = await svc('/rest/v1/community_subjects', { method: 'POST', body: JSON.stringify({ subject_id: PREDMET }) });
  if (!uspjeh(s)) throw new Error('upis predmeta: ' + opis(s));
  let admin = null;
  const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
  if (em && pw) {
    admin = await prijava(em, pw);
    const ja = await rpc(admin, 'is_admin');
    if (ja.json !== true) throw new Error('STAGING_TEST_ADMIN nije is_admin(): ' + opis(ja));
  }
  // svaka grupa za sebe: pad jedne ne smije sakriti ostale
  for (const g of [postavljanje, odbijanja, bezNaslovnice, samoNaslovnica, sGradivom, granica40, obrisanaDatoteka,
    noveVerzije, povlacenje, () => uklanjanje(admin), spremanje]) {
    try { await g(); } catch (e) { record('grupa prekinuta: ' + e.message, false); }
  }
  identitet();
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
  try { await glavno(); } catch (e) { pao = e; console.error('❌ prekinuto na grupi „' + grupa + '":', e.message); }
  finally { try { await pometenost(); } catch (e) { pao = pao || e; console.error('❌ pometenost', e.message); } }
  console.log('\n--- po grupama (prošlo/palo/preskočeno) ---');
  const sum = { ok: 0, pal: 0, skip: 0 };
  for (const [n, g] of [...grupe].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]))) {
    console.log('  ' + n.padEnd(34) + g.ok + ' / ' + g.pal + ' / ' + g.skip);
    sum.ok += g.ok; sum.pal += g.pal; sum.skip += g.skip;
  }
  if (opazanja.length) console.log('\nOpažanja (ne ruše test):\n  • ' + opazanja.join('\n  • '));
  if (preskoceni.length) console.log('\nPreskočeno:\n  • ' + preskoceni.join('\n  • '));
  if (pali.length) console.log('\nPalo:\n  • ' + pali.join('\n  • '));
  console.log(`\n${sum.pal || pao ? '❌' : '✅'} ${sum.ok}/${sum.ok + sum.pal} prošlo · palo ${sum.pal} · preskočeno ${sum.skip}${pao ? ' · PREKINUTO' : ''}`);
  process.exit(sum.pal || pao ? 1 : 0);
})();
