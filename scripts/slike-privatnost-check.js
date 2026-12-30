/* eslint-disable no-console */
// ===== BUG-062 — javna kopija slike ne smije nositi EXIF/GPS, kroz pravi put (Storage + Edge + JWT) =====
// Pokreni: `npm run test:slike-privatnost`   (Edge `objava-slike` s `_shared/slika-cisti.ts` na stagingu)
//
// Najveći dopušten slučaj (40 × 5 MB), zaseban prolaz: `npm run test:slike-privatnost -- --najvece`
//
// Korisnikov put: prenesi sliku u privatni `node-images` → u gradivo ili kao naslovnicu → `pripremi` →
// `objavi_materijal` → gost dohvaća javnu kopiju iz `post-images`. Sve tvrdnje čitaju BAJTOVE te kopije.
// Unit test (`tests/unit/slika-cisti.test.js`) mjeri čistač; ovo mjeri da ga funkcija na stagingu stvarno zove.
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici i predmet `zz-test-<hex>`
//    pometu se u `finally` i na prekid, zajedno s datotekama u `node-images` i `post-images`.
//
// GRANICE: kopije nastale PRIJE ove verzije funkcije se ne mjere; HEIC/AVIF bucket ne prima pa ih nema.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');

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

// ---- slike, bajt po bajt --------------------------------------------------------------------------
const B = (...d) => Buffer.concat(d.map((x) => (typeof x === 'string' ? Buffer.from(x, 'latin1') : Buffer.from(x))));
const le16 = (n) => [n & 255, n >> 8];
const le32 = (n) => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, n >>> 24];
const be32 = (n) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const seg = (m, tijelo) => { const t = B(tijelo); return B([0xff, m, (t.length + 2) >> 8, (t.length + 2) & 0xff], t); };

const TAJNE = ['GPS-TAJNA-45.33N-14.30E', 'XMP-TAJNA', 'IPTC-TAJNA', 'KOMENTAR-TAJNA'];
/** TIFF (mali kraj): IFD0 = orijentacija + pokazivač na PRAVI GPS IFD (širina + niz s metodom). */
function tiffGps(or) {
  const gps = 8 + 30, podaci = gps + 42;
  const niz = Buffer.from(TAJNE[0] + '\0', 'latin1');
  const e = (tag, tip, n, v) => B(le16(tag), le16(tip), le32(n), v);
  return B('II', le16(42), le32(8),
    le16(2), e(0x0112, 3, 1, le32(or)), e(0x8825, 4, 1, le32(gps)), le32(0),
    le16(3), e(0x0001, 2, 2, B('N\0\0\0')), e(0x0002, 5, 3, le32(podaci)), e(0x001b, 7, niz.length, le32(podaci + 24)), le32(0),
    le32(45), le32(1), le32(19), le32(1), le32(48), le32(1), niz);
}
const IZVORNI_JPEG = fs.readFileSync(path.join(ROOT, 'assets', 'geography', 'city-split.jpg'));
const prljavJpeg = (or) => B([0xff, 0xd8],
  seg(0xe1, B('Exif\0\0', tiffGps(or))),
  seg(0xe1, 'http://ns.adobe.com/xap/1.0/\0<x:xmp>' + TAJNE[1] + '</x:xmp>'),
  seg(0xed, 'Photoshop 3.0\0' + TAJNE[2]),
  seg(0xfe, TAJNE[3]),
  IZVORNI_JPEG.subarray(2));

/** Segmenti do SOS-a i dimenzije iz SOF-a; baca kad datoteka nije JPEG koji se da pročitati. */
function jpegGradja(b) {
  if (b[0] !== 0xff || b[1] !== 0xd8) throw new Error('nema SOI');
  const segmenti = [];
  let p = 2, dim = null;
  while (p + 4 <= b.length && b[p] === 0xff) {
    const m = b[p + 1], d = b.readUInt16BE(p + 2);
    segmenti.push({ m, tijelo: b.subarray(p + 4, p + 2 + d) });
    if (m >= 0xc0 && m <= 0xc2) dim = b.readUInt16BE(p + 7) + 'x' + b.readUInt16BE(p + 5);
    if (m === 0xda) return { segmenti, dim, eoi: b.includes(Buffer.from([0xff, 0xd9]), p) };
    p += 2 + d;
  }
  throw new Error('nema SOS');
}
/** Oznake IFD0 iz EXIF segmenta: { '0x112': 6 }, uz pomak sljedećeg IFD-a. */
function ifd0(tijelo) {
  const t = tijelo.subarray(6), mali = t[0] === 0x49;
  const u16 = (o) => (mali ? t.readUInt16LE(o) : t.readUInt16BE(o));
  const u32 = (o) => (mali ? t.readUInt32LE(o) : t.readUInt32BE(o));
  const od = u32(4), n = u16(od), oznake = {};
  for (let i = 0; i < n; i++) oznake['0x' + u16(od + 2 + i * 12).toString(16)] = u16(od + 2 + i * 12 + 8);
  return { oznake, sljedeci: u32(od + 2 + n * 12), duljina: t.length };
}

const PNG_POTPIS = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const crcTab = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcTab[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (tip, tijelo) => { const t = B(tijelo); return B(be32(t.length), tip, t, be32(crc(B(tip, t)))); };
const IHDR = chunk('IHDR', B(be32(2), be32(2), [8, 2, 0, 0, 0]));
const IDAT = chunk('IDAT', zlib.deflateSync(Buffer.from([0, 255, 0, 0, 0, 255, 0, 0, 0, 0, 255, 255, 255, 255])));
const PNG_CIST = B(PNG_POTPIS, IHDR, IDAT, chunk('IEND', ''));
const PNG_PRLJAV = B(PNG_POTPIS, IHDR,
  chunk('tEXt', 'Comment\0TEKST-TAJNA'), chunk('zTXt', 'Comment\0\0ZTXT-TAJNA'), chunk('iTXt', 'XML:com.adobe.xmp\0\0\0\0\0ITXT-TAJNA'),
  chunk('eXIf', tiffGps(1)), chunk('tIME', [7, 234, 12, 24, 10, 0, 0]), IDAT, chunk('IEND', ''), 'REP-TAJNA');

const rchunk = (tip, tijelo) => { const t = B(tijelo); return B(tip, le32(t.length), t, t.length & 1 ? [0] : []); };
const riff = (...blokovi) => { const t = B('WEBP', ...blokovi); return B('RIFF', le32(t.length), t); };
const VP8L = Buffer.from('UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==', 'base64').subarray(12);   // pravi 1x1 lossless
const vp8x = (zastavice) => rchunk('VP8X', [zastavice, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
const WEBP_PRLJAV = riff(vp8x(0x0c), VP8L, rchunk('EXIF', tiffGps(1)), rchunk('XMP ', '<x>WEBP-XMP-TAJNA</x>'));
const WEBP_CIST = riff(vp8x(0), VP8L);
// pravi 1x1 GIF s komentarskim blokom: čistač ga po dogovoru ne dira
const GIF_BAZA = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');
const GIF = B(GIF_BAZA.subarray(0, GIF_BAZA.length - 1), [0x21, 0xfe, 12], 'GIF-KOMENTAR', [0, 0x3b]);

// ---- mjerač ---------------------------------------------------------------------------------------
let ok = 0, grupa = '?';
const pali = [];
const nova = (ime) => { grupa = ime; console.log('\n— ' + ime); };
const record = (ime, uvjet, detalj) => {
  if (uvjet) { ok++; console.log('  ✅ ' + ime); }
  else { pali.push('[' + grupa + '] ' + ime); console.log('  ❌ ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 400) : '')); }
  return !!uvjet;
};

// ---- pozivi ---------------------------------------------------------------------------------------
const zaglavlja = (tok, extra) => Object.assign({ apikey: so.ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, extra);
async function zahtjev(put, opt) {
  const r = await so.http(put, opt);
  const tekst = await r.text();
  let json = null;
  try { json = tekst ? JSON.parse(tekst) : null; } catch (e) { /* nije json */ }
  return { status: r.status, tekst, json };
}
const rpc = (tok, ime, tijelo) => zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo || {}) });
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
const opis = (r) => r.status + ' ' + r.tekst.slice(0, 220);
const uspjeh = (r) => r.status >= 200 && r.status < 300;
const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));
const hex = (n) => crypto.randomBytes(n).toString('hex');

const PREDMET = 'zz-test-' + hex(5);
const stanje = { korisnici: [], nadimci: [], kljucevi: [] };
const BUCKET = 'node-images';
const OBJ = 'post-images';
const DUGO = 160000;                                      // Edge funkcija smije trajati do 150 s; zadani rok od 20 s bi je prekinuo
const MIME = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };

async function mora(k, ime, args) {
  const r = await rpc(k.jwt, ime, args);
  if (!uspjeh(r)) throw new Error('priprema: ' + ime + ' ' + opis(r));
  return r.json;
}
async function novi(oznaka) {
  const k = await so.noviKorisnik({ prefiks: 'slikpriv-' + oznaka });
  stanje.korisnici.push(k.id);
  for (let i = 0; ; i++) {
    try { k.jwt = await so.prijava(k.email, k.password); break; }
    catch (e) { if (i >= 20 || !/^signIn 429/.test(e.message)) throw e; console.log('     prijava: 429, čekam 30 s'); await spavaj(30000); }
  }
  const nadimak = 'sp' + hex(5);
  await mora(k, 'set_profile_handle', { p_handle: nadimak });
  stanje.nadimci.push(nadimak);
  return k;
}
const cvor = (k, ime) => mora(k, 'create_node', { p_parent: null, p_kind: 'study', p_name: ime });
/** Prijenos kao iz preglednika: vrstu određuje IME (nastavak), bucket sadržaj ne gleda. */
async function slika(k, node, bajtovi, ext, ime = crypto.randomUUID()) {
  const put = k.id + '/' + node + '/' + ime + '.' + ext;
  const r = await so.http('/storage/v1/object/' + BUCKET + '/' + put, { method: 'POST', headers: zaglavlja(k.jwt, { 'Content-Type': MIME[ext] }), body: bajtovi, signal: AbortSignal.timeout(DUGO) });
  if (r.status !== 200) throw new Error('upload ' + ext + ' ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return put;
}
async function uGradivo(k, node, putevi) {
  const v = await zahtjev('/rest/v1/node_content?node_id=eq.' + node + '&select=version', { headers: zaglavlja(k.jwt) });
  const blocks = [{ id: 'b1', type: 'paragraph', text: 'Tekst' }].concat(putevi.map((p, i) => ({ id: 's' + i, type: 'image', src: 'node-img:' + p })));
  await mora(k, 'publish_node', { p_node_id: node, p_base_version: v.json[0].version, p_payload: { prva: { name: 'Prva', flashcards: [{ id: 'k1', question: 'P', answer: 'O' }], learn: { title: 'T', blocks } } } });
}
async function pripremi(k, node) {
  const r = await zahtjev('/functions/v1/objava-slike', { method: 'POST', headers: zaglavlja(k.jwt), body: JSON.stringify({ akcija: 'pripremi', node }), signal: AbortSignal.timeout(DUGO) });
  if (r.json && r.json.kljuc) stanje.kljucevi.push(r.json.kljuc);
  return r;
}
async function objavi(k, node) {
  const p = await pripremi(k, node);
  if (!uspjeh(p) || !p.json.kljuc) throw new Error('pripremi ' + opis(p));
  const o = await rpc(k.jwt, 'objavi_materijal', { p_node: node, p_subject: PREDMET, p_kljuc: p.json.kljuc, p_slike: p.json.slike });
  if (!uspjeh(o)) throw new Error('objavi_materijal ' + opis(o));
  return { post: o.json.id, mapa: p.json.slike, kljuc: p.json.kljuc };
}
/** GET javnog URL-a BEZ ijednog zaglavlja, mimo CDN predmemorije. */
async function javno(put) {
  const r = await so.http('/storage/v1/object/public/' + OBJ + '/' + put + '?svjeze=' + hex(6), { method: 'GET' });
  return { status: r.status, b: Buffer.from(await r.arrayBuffer()) };
}
async function izvornik(put) {
  const r = await so.http('/storage/v1/object/' + BUCKET + '/' + put, { method: 'GET', headers: so.svcHeaders() });
  return Buffer.from(await r.arrayBuffer());
}
const svcList = async (bucket, prefix) => {
  const r = await svc('/storage/v1/object/list/' + bucket, { method: 'POST', body: JSON.stringify({ prefix, limit: 100 }) });
  if (!Array.isArray(r.json)) throw new Error('list ' + bucket + ' ' + opis(r));
  return r.json;
};

/** Objavi jednu sliku kao sliku u gradivu i drugu kao naslovnicu; vrati javne i izvorne bajtove obiju. */
async function objaviDvije(oznaka, uGradivu, naslovnica, ext) {
  const k = await novi(oznaka);
  const node = await cvor(k, 'M ' + oznaka);
  const g = await slika(k, node, uGradivu, ext);
  const n = await slika(k, node, naslovnica, ext);
  await uGradivo(k, node, [g]);
  await mora(k, 'postavi_naslovnicu', { p_node: node, p_put: n });
  const { post, mapa } = await objavi(k, node);
  const red = await svc('/rest/v1/community_posts?id=eq.' + post + '&select=naslovnica');
  record('naslovnica objave pokazuje na kopiju naslovnice', red.json[0].naslovnica === mapa[n], opis(red));
  const van = [];
  for (const [sto, put, ul] of [['slika u gradivu', g, uGradivu], ['naslovnica', n, naslovnica]]) {
    const j = await javno(mapa[put]);
    record(sto + ': gost dohvaća javnu kopiju (200)', j.status === 200, String(j.status));
    van.push({ sto, b: j.b });
    record(sto + ': privatni izvornik u node-images netaknut (bajt u bajt)', (await izvornik(put)).equals(ul));
  }
  return van;
}
const bezNizova = (sto, b, nizovi) => record(sto + ': javna kopija ne nosi ' + nizovi.join(' / '),
  nizovi.every((t) => !b.includes(Buffer.from(t, 'latin1'))), nizovi.filter((t) => b.includes(Buffer.from(t, 'latin1'))).join(', '));

// ---- grupe ----------------------------------------------------------------------------------------
async function exifGps() {
  nova('1 JPEG s GPS-om, XMP-om, IPTC-om i komentarom');
  const ul = prljavJpeg(1);
  const gu = jpegGradja(ul);
  record('kontrola ulaza: EXIF s GPS IFD-om i svi tajni nizovi su u datoteci',
    !!ifd0(gu.segmenti[0].tijelo).oznake['0x8825'] && TAJNE.every((t) => ul.includes(Buffer.from(t, 'latin1'))));
  for (const { sto, b } of await objaviDvije('gps', ul, prljavJpeg(1), 'jpg')) {
    bezNizova(sto, b, TAJNE.concat('Exif', 'ns.adobe.com', 'Photoshop'));
    let g = null;
    try { g = jpegGradja(b); } catch (e) { /* tvrdnja niže pada */ }
    record(sto + ': i dalje JPEG (SOI, SOF, SOS, EOI), dimenzije ' + gu.dim, !!g && g.eoi && g.dim === gu.dim, g ? g.dim : 'ne da se pročitati');
    record(sto + ': bajt u bajt jednaka čistom izvorniku (pikseli netaknuti)', b.equals(IZVORNI_JPEG), b.length + ' vs ' + IZVORNI_JPEG.length);
  }
}

async function orijentacija() {
  nova('2 JPEG s orijentacijom 6');
  for (const { sto, b } of await objaviDvije('or6', prljavJpeg(6), prljavJpeg(6), 'jpg')) {
    bezNizova(sto, b, TAJNE);
    let app1 = [], i = null, dim = null;
    try {
      const g = jpegGradja(b);
      dim = g.dim;
      app1 = g.segmenti.filter((s) => s.m === 0xe1);
      if (app1.length) i = ifd0(app1[0].tijelo);
    } catch (e) { /* tvrdnje niže padaju */ }
    record(sto + ': točno jedan APP1, i u njemu SAMO orijentacija = 6 (bez GPS-a i sljedećeg IFD-a)',
      app1.length === 1 && !!i && JSON.stringify(i.oznake) === '{"0x112":6}' && i.sljedeci === 0 && i.duljina === 26, JSON.stringify(i));
    record(sto + ': dimenzije ' + jpegGradja(IZVORNI_JPEG).dim + ', ostatak bajt u bajt kao izvornik',
      dim === jpegGradja(IZVORNI_JPEG).dim && b.subarray(b.length - (IZVORNI_JPEG.length - 2)).equals(IZVORNI_JPEG.subarray(2)) && b.length === IZVORNI_JPEG.length + 36, dim + ' · ' + b.length);
  }
}

async function ostaleVrste() {
  nova('3 PNG');
  for (const { sto, b } of await objaviDvije('png', PNG_PRLJAV, PNG_PRLJAV, 'png')) {
    bezNizova(sto, b, ['TEKST-TAJNA', 'ZTXT-TAJNA', 'ITXT-TAJNA', TAJNE[0], 'eXIf', 'tIME', 'REP-TAJNA']);
    record(sto + ': ostali su točno IHDR + IDAT + IEND', b.equals(PNG_CIST), b.length + ' vs ' + PNG_CIST.length);
  }
  nova('4 WebP');
  for (const { sto, b } of await objaviDvije('webp', WEBP_PRLJAV, WEBP_PRLJAV, 'webp')) {
    bezNizova(sto, b, [TAJNE[0], 'WEBP-XMP-TAJNA', 'EXIF', 'XMP ']);
    record(sto + ': veličina u RIFF zaglavlju = duljina - 8', b.length >= 12 && b.readUInt32LE(4) === b.length - 8, b.length + ' / ' + (b.length >= 8 ? b.readUInt32LE(4) : '-'));
    record(sto + ': ostali su VP8X (zastavice ugašene) i isti VP8L', b.equals(WEBP_CIST), b.toString('hex'));
  }
  nova('5 GIF');
  for (const { sto, b } of await objaviDvije('gif', GIF, GIF, 'gif')) record(sto + ': GIF netaknut bajt u bajt (i komentarski blok ostaje)', b.equals(GIF), b.length + ' vs ' + GIF.length);
}

/** Loša datoteka iza jedne dobre: priprema mora pasti cijela i ne ostaviti ni kopiju dobre. */
async function odbijeno(sto, bajtovi, ext, kao) {
  const k = await novi('lose');
  const node = await cvor(k, 'M');
  // baza slaže putanje po abecedi, a naslovnicu dodaje zadnju → dobra slika je kopirana PRIJE loše
  const dobra = await slika(k, node, IZVORNI_JPEG, 'jpg', 'aaa');
  const losa = await slika(k, node, bajtovi, ext, 'zzz');
  if (kao === 'naslovnica') { await uGradivo(k, node, [dobra]); await mora(k, 'postavi_naslovnicu', { p_node: node, p_put: losa }); }
  else await uGradivo(k, node, [dobra, losa]);
  const p = await pripremi(k, node);
  record(sto + ' (' + kao + '): pripremi → 400 objava_slike', p.status === 400 && !!p.json && p.json.error === 'objava_slike', opis(p));
  const q = await svc('/rest/v1/community_post_keys?user_id=eq.' + k.id + '&select=kljuc');
  const kljucevi = (q.json || []).map((x) => x.kljuc);
  stanje.kljucevi.push(...kljucevi);
  let ostalo = [];
  for (const kl of kljucevi) ostalo = ostalo.concat((await svcList(OBJ, kl)).map((x) => kl + '/' + x.name));
  record(sto + ' (' + kao + '): pod izdanim ključem u post-images nema NIČEGA (ni kopije dobre slike)', kljucevi.length === 1 && ostalo.length === 0, 'ključeva ' + kljucevi.length + ' · ' + JSON.stringify(ostalo));
  const o = await rpc(k.jwt, 'objavi_materijal', { p_node: node, p_subject: PREDMET });
  record(sto + ' (' + kao + '): izravna objava bez kopija ne prolazi', !uspjeh(o), opis(o));
}

async function krivaVrsta() {
  nova('6 sadržaj ne odgovara nastavku');
  for (const ext of ['png', 'gif', 'webp']) await odbijeno('JPEG s GPS-om pod .' + ext, prljavJpeg(1), ext, 'slika u gradivu');
  await odbijeno('JPEG s GPS-om pod .gif', prljavJpeg(1), 'gif', 'naslovnica');
}

async function odrezane() {
  nova('7 odrezana datoteka');
  const j = prljavJpeg(1);
  await odbijeno('JPEG odrezan usred EXIF-a', j.subarray(0, 60), 'jpg', 'slika u gradivu');
  await odbijeno('JPEG odrezan u tablicama (prije piksela)', j.subarray(0, j.indexOf(IZVORNI_JPEG.subarray(2, 20)) + 60), 'jpg', 'naslovnica');
  await odbijeno('JPEG bez EOI-ja', j.subarray(0, j.length - 2), 'jpg', 'slika u gradivu');
  await odbijeno('PNG bez IEND-a', PNG_PRLJAV.subarray(0, 80), 'png', 'slika u gradivu');
  await odbijeno('WebP odrezan usred bloka', WEBP_PRLJAV.subarray(0, WEBP_PRLJAV.length - 9), 'webp', 'slika u gradivu');
}

async function izaKraja() {
  nova('8 podaci iza EOI-ja (MPF / motion photo)');
  // Telefoni iza kraja glavne slike dopisuju drugu sliku ili video, s vlastitim metapodacima.
  const rep = B(prljavJpeg(1), 'MP4-LOKACIJA+45.33+014.30/');
  const ul = B([0xff, 0xd8], seg(0xe2, 'MPF\0MM-KAZALO'), prljavJpeg(1).subarray(2), rep);
  for (const { sto, b } of await objaviDvije('rep', ul, ul, 'jpg')) {
    bezNizova(sto, b, TAJNE.concat('Exif', 'MPF', 'MP4-LOKACIJA'));
    record(sto + ': bajt u bajt jednaka čistom izvorniku (jedna slika, bez repa)', b.equals(IZVORNI_JPEG), b.length + ' vs ' + IZVORNI_JPEG.length);
  }
}

// ---- pometanje ------------------------------------------------------------------------------------
const inUpit = (a) => 'in.(' + a.join(',') + ')';
async function pometi() {
  const d = (p) => svc(p, { method: 'DELETE' }).catch(() => {});
  await d('/rest/v1/community_posts?subject_id=eq.' + PREDMET);
  if (stanje.korisnici.length) {
    const r = await svc('/rest/v1/community_post_keys?user_id=' + inUpit(stanje.korisnici) + '&select=kljuc').catch(() => null);
    for (const q of (r && Array.isArray(r.json) ? r.json : [])) stanje.kljucevi.push(q.kljuc);
  }
  for (const k of new Set(stanje.kljucevi)) {
    const puts = (await svcList(OBJ, k).catch(() => [])).map((x) => k + '/' + x.name);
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
async function sveSlike(uid) {
  const van = [];
  for (const m of await svcList(BUCKET, uid)) {
    if (m.id) van.push(uid + '/' + m.name);
    else for (const f of await svcList(BUCKET, uid + '/' + m.name)) van.push(uid + '/' + m.name + '/' + f.name);
  }
  return van;
}
/** Najveći dopušten slučaj: 40 slika po 5 MB kroz jedan poziv (`-- --najvece`, zaseban prolaz; piše ~600 MB pa ih briše). */
async function najvece() {
  nova('najveći slučaj: 40 × 5 MB');
  // Šum u pikselima (uz umetnute nule iza FF) tjera čistač da prođe svaki bajt, kao kod prave fotografije.
  const sum = crypto.randomBytes(5242880 - IZVORNI_JPEG.length - 1200);
  for (let i = 0; i < sum.length; i++) if (sum[i] === 0xff) { if (i + 1 < sum.length) sum[++i] = 0; else sum[i] = 0; }
  const prljav = prljavJpeg(1);
  const velika = B(prljav.subarray(0, prljav.length - 2), sum, [0xff, 0xd9]);
  record('ulaz je do 5 MB i nosi GPS', velika.length <= 5242880 && velika.length > 5000000 && velika.includes(Buffer.from(TAJNE[0], 'latin1')), velika.length);
  const k = await novi('najvece'), node = await cvor(k, 'Najveći');
  const prva = await slika(k, node, velika, 'jpg');
  const putevi = [prva];
  while (putevi.length < 40) {                            // kopira poslužitelj, da mjera ne ovisi o ovoj vezi
    const novih = Array.from({ length: Math.min(8, 40 - putevi.length) }, () => k.id + '/' + node + '/' + crypto.randomUUID() + '.jpg');
    const r = await Promise.all(novih.map((n) => zahtjev('/storage/v1/object/copy', { method: 'POST', headers: zaglavlja(k.jwt), body: JSON.stringify({ bucketId: BUCKET, sourceKey: prva, destinationKey: n }) })));
    const los = r.find((x) => !uspjeh(x));
    if (los) throw new Error('kopija ' + opis(los));
    putevi.push(...novih);
  }
  await uGradivo(k, node, putevi);
  const mjeri = async (f) => { const t = Date.now(); const r = await f(); return { r, s: ((Date.now() - t) / 1000).toFixed(1) + ' s' }; };
  const p = await mjeri(() => pripremi(k, node));
  const mapa = (p.r.json || {}).slike || {};
  if (!record('pripremi: 200 i svih 40 kopija (' + p.s + ')', uspjeh(p.r) && Object.keys(mapa).length === 40, opis(p.r))) return;
  const o = await rpc(k.jwt, 'objavi_materijal', { p_node: node, p_subject: PREDMET, p_kljuc: p.r.json.kljuc, p_slike: mapa });
  if (!record('objava prolazi', uspjeh(o), opis(o))) return;
  const zadnja = await javno(mapa[putevi[39]]);
  record('zadnja javna kopija je čista i cijela', zadnja.status === 200 && zadnja.b.length > 5000000 && !zadnja.b.includes(Buffer.from(TAJNE[0], 'latin1')), zadnja.status + ' ' + zadnja.b.length);
  const c = await novi('sprema'), polica = await mora(c, 'create_node', { p_parent: null, p_kind: 'folder', p_name: 'Polica' });
  const sp = await mjeri(() => zahtjev('/functions/v1/spremi-objavu', { method: 'POST', headers: zaglavlja(c.jwt), body: JSON.stringify({ objava: o.json.id, polica }), signal: AbortSignal.timeout(DUGO) }));
  record('spremi na policu: 200 (' + sp.s + ')', uspjeh(sp.r), opis(sp.r));
  if (uspjeh(sp.r)) record('na polici je svih 40 slika', (await svcList(BUCKET, c.id + '/' + sp.r.json.node)).length === 40);
}
async function pometenost() {
  nova('9 pometenost');
  await pometi();
  const prazno = async (n, put) => { const r = await svc(put); record(n, Array.isArray(r.json) && r.json.length === 0, opis(r)); };
  await prazno('nema testnih objava', '/rest/v1/community_posts?subject_id=eq.' + PREDMET + '&select=id');
  await prazno('testni predmet obrisan', '/rest/v1/community_subjects?subject_id=eq.' + PREDMET + '&select=subject_id');
  let objekata = 0;
  for (const k of new Set(stanje.kljucevi)) objekata += (await svcList(OBJ, k)).length;
  for (const id of stanje.korisnici) objekata += (await sveSlike(id)).length;
  record('nijedna testna datoteka u node-images ni post-images', objekata === 0, objekata + ' ostalo');
  let ostalo = 0;
  for (const id of stanje.korisnici) if ((await svc('/auth/v1/admin/users/' + id)).status !== 404) ostalo++;
  record('svih ' + stanje.korisnici.length + ' jednokratnih računa ne postoji', stanje.korisnici.length > 0 && ostalo === 0, ostalo + ' ostalo');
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
  try {
    console.log('\n=== slike: privatnost javne kopije (STAGING), predmet ' + PREDMET + ' ===');
    const s = await svc('/rest/v1/community_subjects', { method: 'POST', body: JSON.stringify({ subject_id: PREDMET }) });
    if (!uspjeh(s)) throw new Error('upis predmeta: ' + opis(s));
    // svaka grupa za sebe: pad jedne ne smije sakriti ostale
    for (const g of process.argv.includes('--najvece') ? [najvece] : [exifGps, orijentacija, ostaleVrste, krivaVrsta, odrezane, izaKraja]) {
      try { await g(); } catch (e) { record('grupa prekinuta: ' + e.message, false); }
    }
  } catch (e) { pao = e; console.error('❌ prekinuto:', e.message); }
  finally { try { await pometenost(); } catch (e) { pao = pao || e; console.error('❌ pometenost', e.message); } }
  if (pali.length) console.log('\nPalo:\n  • ' + pali.join('\n  • '));
  console.log(`\n${pali.length || pao ? '❌' : '✅'} ${ok}/${ok + pali.length} prošlo · palo ${pali.length} · preskočeno 0${pao ? ' · PREKINUTO' : ''}`);
  process.exit(pali.length || pao ? 1 : 0);
})();
