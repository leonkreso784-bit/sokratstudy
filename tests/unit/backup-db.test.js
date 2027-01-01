// Spremište sigurnosnih kopija (`scripts/backup-db.js`): šifriranje, jedan primjerak sadržaja, rok. Bez mreže.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { Spremiste, ROK_DANA } = require('../../scripts/backup-db');

const K = crypto.randomBytes(32).toString('base64');
function novo(t, kljuc = K) {
  const m = fs.mkdtempSync(path.join(os.tmpdir(), 'kopija-'));
  t.after(() => fs.rmSync(m, { recursive: true, force: true }));
  return new Spremiste(m, kljuc);
}
const datoteke = (sp) => fs.readdirSync(sp.put('sadrzaj'));
function snimka(sp, ime, danaStara, tekst) {
  const oznaka = sp.spremi(Buffer.from(tekst));
  const s = { nastala: new Date(Date.now() - danaStara * 86400000).toISOString(), tablice: { a: { redova: 1, oznaka } }, korisnici: { redova: 0, oznaka: sp.spremi(Buffer.from('[]')) }, spremnici: {} };
  sp.upisi(sp.put('snimke', ime + '.enc'), Buffer.from(JSON.stringify(s)));
  return oznaka;
}

test('sadržaj se vraća isti, na disku nije čitljiv i sprema se jednom', (t) => {
  const sp = novo(t), b = Buffer.from('TAJNI TEKST '.repeat(50));
  const o = sp.spremi(b);
  assert.equal(sp.spremi(b), o);
  assert.deepEqual(datoteke(sp), [o + '.enc']);
  const put = sp.put('sadrzaj', o + '.enc');
  assert.ok(!fs.readFileSync(put).includes('TAJNI'));
  assert.equal(fs.statSync(put).mode & 0o077, 0, 'čita je samo vlasnik');
  assert.deepEqual(sp.citaj(o), b);
});

test('krivi ključ i jedan promijenjen bajt se odbijaju; bez ključa se ne radi', (t) => {
  const sp = novo(t), o = sp.spremi(Buffer.from('x')), put = sp.put('sadrzaj', o + '.enc');
  assert.throws(() => new Spremiste(sp.mapa, crypto.randomBytes(32).toString('base64')).citaj(o), /otključati/);
  const b = fs.readFileSync(put); b[b.length - 1] ^= 1; fs.writeFileSync(put, b);
  assert.throws(() => sp.citaj(o), /otključati/);
  for (const k of ['', undefined, 'prekratak']) assert.throws(() => new Spremiste(sp.mapa, k), /BACKUP_KEY/);
});

test('zamijenjena datoteka (ispravna, ali tuđi sadržaj) se prepozna', (t) => {
  const sp = novo(t), a = sp.spremi(Buffer.from('a')), b = sp.spremi(Buffer.from('b'));
  fs.copyFileSync(sp.put('sadrzaj', a + '.enc'), sp.put('sadrzaj', b + '.enc'));
  assert.throws(() => sp.citaj(b), /oznaci/);
});

test('rok: stara snimka nestaje sa svojim sadržajem, a dijeljeni sadržaj ostaje', (t) => {
  const sp = novo(t);
  const star = snimka(sp, '1', ROK_DANA + 1, 'samo stara'), nov = snimka(sp, '2', ROK_DANA - 1, 'nova');
  assert.deepEqual(sp.ocisti(), { snimki: 1, sadrzaja: 1 });
  assert.deepEqual(sp.snimke(), ['2']);
  assert.equal(sp.ima(star), false);
  assert.equal(sp.ima(nov), true);
  sp.citaj(sp.snimka().korisnici.oznaka);
});

test('snimka koja se ne da otvoriti zaustavlja čišćenje prije brisanja sadržaja', (t) => {
  const sp = novo(t), o = snimka(sp, '1', 1, 'x');
  fs.writeFileSync(sp.put('snimke', '0.enc'), 'smeće');
  assert.throws(() => sp.ocisti());
  assert.equal(sp.ima(o), true);
});
