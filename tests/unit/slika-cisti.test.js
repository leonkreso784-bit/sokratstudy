// ===== Čišćenje metapodataka iz slike prije javne kopije (BUG-062) =====
// Čuva `supabase/functions/_shared/slika-cisti.ts`: javna kopija slike iz gradiva ne smije nositi EXIF/GPS,
// a pikseli i orijentacija moraju ostati. Slike se ovdje grade bajt po bajt: test ne ovisi o dekoderu.
/* eslint-disable no-console */

const assert = require('assert');
const path = require('path');
const { pathToFileURL } = require('url');

const KORIJEN = path.join(__dirname, '..', '..');
let pao = 0;
let proslo = 0;
const test = async (ime, fn) => {
  try { await fn(); proslo++; console.log('  ✓ ' + ime); }
  catch (e) { pao++; console.log('  ✗ ' + ime + '\n      ' + e.message); }
};

const B = (...d) => Buffer.concat(d.map((x) => (typeof x === 'string' ? Buffer.from(x, 'latin1') : Buffer.from(x))));
const ima = (b, s) => Buffer.from(b).includes(Buffer.from(s, 'latin1'));
const seg = (m, tijelo) => { const t = B(tijelo); return B([0xff, m, (t.length + 2) >> 8, (t.length + 2) & 0xff], t); };

// EXIF (mali kraj): orijentacija + lažna GPS oznaka s prepoznatljivim nizom
function exif(or) {
  const tiff = B('II', [0x2a, 0x00, 0x08, 0x00, 0x00, 0x00],
    [0x02, 0x00],
    [0x12, 0x01, 0x03, 0x00, 0x01, 0x00, 0x00, 0x00, or, 0x00, 0x00, 0x00],
    [0x25, 0x88, 0x04, 0x00, 0x01, 0x00, 0x00, 0x00, 0x26, 0x00, 0x00, 0x00],
    [0x00, 0x00, 0x00, 0x00], 'GPS-TAJNA-45.33N-14.30E');
  return seg(0xe1, B('Exif\0\0', tiff));
}
const PIKSELI = B([0xff, 0xda, 0x00, 0x08, 1, 2, 3, 4, 5, 6], 'PIKSELI-PIKSELI', [0xff, 0x00, 0x11], [0xff, 0xd9]);
const JFIF = seg(0xe0, B('JFIF\0', [1, 1, 0, 0, 1, 0, 1, 0, 0]));
const DQT = seg(0xdb, B([0], new Array(64).fill(7)));
function jpeg(or) {
  return B([0xff, 0xd8], JFIF, exif(or), seg(0xe1, 'http://ns.adobe.com/xap/1.0/\0<x:xmp>XMP-TAJNA</x:xmp>'),
    seg(0xed, 'Photoshop 3.0\0IPTC-TAJNA'), seg(0xfe, 'KOMENTAR-TAJNA'), DQT, PIKSELI);
}

function crc() { return [0, 0, 0, 0]; }                       // čistač CRC ne provjerava; kopira ga
const chunk = (tip, tijelo) => { const t = B(tijelo); return B([t.length >>> 24, (t.length >>> 16) & 255, (t.length >>> 8) & 255, t.length & 255], tip, t, crc()); };
const PNG = B([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
function png() {
  return B(PNG, chunk('IHDR', new Array(13).fill(1)), chunk('tEXt', 'Comment\0TEKST-TAJNA'), chunk('eXIf', 'EXIF-TAJNA'),
    chunk('iTXt', 'XML:com.adobe.xmp\0ITXT-TAJNA'), chunk('tIME', [7, 234, 12, 24, 10, 0, 0]),
    chunk('IDAT', 'PNG-PIKSELI'), chunk('IEND', ''), 'REP-IZA-KRAJA-TAJNA');
}

const rchunk = (tip, tijelo) => { const t = B(tijelo); return B(tip, [t.length & 255, (t.length >>> 8) & 255, (t.length >>> 16) & 255, t.length >>> 24], t, t.length & 1 ? [0] : []); };
function webp() {
  const tijelo = B('WEBP', rchunk('VP8X', [0x1c, 0, 0, 0, 9, 0, 0, 9, 0, 0]), rchunk('EXIF', 'WEBP-EXIF-TAJNA'),
    rchunk('VP8 ', 'WEBP-PIKSELI!'), rchunk('XMP ', 'WEBP-XMP-TAJNA'));
  return B('RIFF', [tijelo.length & 255, (tijelo.length >>> 8) & 255, (tijelo.length >>> 16) & 255, tijelo.length >>> 24], tijelo);
}

(async () => {
  console.log('\n=== slika-cisti (BUG-062) ===\n');
  let S;
  try {
    S = await import(pathToFileURL(path.join(KORIJEN, 'supabase', 'functions', '_shared', 'slika-cisti.ts')).href);
  } catch (e) {
    console.log('  ✗ modul se ne učitava: ' + e.message);
    process.exit(1);
  }
  const cisti = (b, ext) => Buffer.from(S.ocistiSliku(new Uint8Array(b), ext));

  await test('JPEG: EXIF/GPS, XMP, IPTC i komentar nestaju', () => {
    const ul = jpeg(1);
    for (const t of ['GPS-TAJNA', 'XMP-TAJNA', 'IPTC-TAJNA', 'KOMENTAR-TAJNA']) assert.ok(ima(ul, t), 'ulaz mora nositi ' + t);
    const van = cisti(ul, 'jpg');
    for (const t of ['GPS-TAJNA', 'XMP-TAJNA', 'IPTC-TAJNA', 'KOMENTAR-TAJNA', 'Exif', 'xap']) assert.ok(!ima(van, t), 'ostalo: ' + t);
  });

  await test('JPEG: pikseli, JFIF i tablice ostaju bajt u bajt', () => {
    const van = cisti(jpeg(1), 'jpg');
    assert.deepStrictEqual(van.subarray(0, 2), Buffer.from([0xff, 0xd8]));
    assert.ok(van.includes(JFIF) && van.includes(DQT), 'JFIF ili DQT nedostaje');
    assert.deepStrictEqual(van.subarray(van.length - PIKSELI.length), PIKSELI);
    assert.strictEqual(van.length, 2 + JFIF.length + DQT.length + PIKSELI.length);
  });

  await test('JPEG: orijentacija 6 ostaje (najmanji EXIF), bez GPS-a', () => {
    const van = cisti(jpeg(6), 'jpg');
    assert.ok(ima(van, 'Exif\0\0MM'), 'nema najmanjeg EXIF-a');
    assert.ok(!ima(van, 'GPS-TAJNA'));
    const i = van.indexOf(Buffer.from('Exif\0\0', 'latin1'));
    assert.deepStrictEqual([...van.subarray(i + 16, i + 28)], [0x01, 0x12, 0x00, 0x03, 0, 0, 0, 1, 0, 6, 0, 0]);
    assert.strictEqual(van.length, 2 + 36 + JFIF.length + DQT.length + PIKSELI.length);
    // čisti se i vlastiti izlaz, i ostaje isti (drugi prolaz ne gubi orijentaciju)
    assert.deepStrictEqual(cisti(van, 'jpg'), van);
  });

  await test('JPEG: neispravna orijentacija (0, 9) se ne prenosi', () => {
    for (const or of [0, 9]) assert.ok(!ima(cisti(jpeg(or), 'jpg'), 'Exif'), 'orijentacija ' + or);
  });

  await test('JPEG: sve iza EOI-ja nestaje (motion photo, MPF), slika ostaje bajt u bajt', () => {
    const rep = B([0xff, 0xd8], exif(1), PIKSELI, 'MP4-LOKACIJA+45.33+014.30/', [0xff, 0xd9]);
    for (const r of [rep, B([0, 0, 0]), B([0xff])]) assert.deepStrictEqual(cisti(B(jpeg(1), r), 'jpg'), cisti(jpeg(1), 'jpg'));
  });

  await test('JPEG: kazalo MPF nestaje, profil boja (isti APP2) ostaje', () => {
    const icc = seg(0xe2, B('ICC_PROFILE\0', [1, 1], 'PROFIL'));
    const van = cisti(B([0xff, 0xd8], JFIF, icc, seg(0xe2, 'MPF\0MM-KAZALO'), DQT, PIKSELI), 'jpg');
    assert.deepStrictEqual(van, B([0xff, 0xd8], JFIF, icc, DQT, PIKSELI));
  });

  await test('JPEG: progresivni (više skenova, RST, ispuna) ostaje cijel; metapodaci između skenova nestaju', () => {
    const sken = (t) => B([0xff, 0xda, 0x00, 0x08, 1, 2, 3, 4, 5, 6], t);
    const s1 = sken(B('PRVI', [0xff, 0x00, 0xff, 0xd0], 'x', [0xff, 0xff, 0xd7], 'y')), s2 = sken(B('DRUGI', [0xff, 0x00]));
    const dht = seg(0xc4, 'TABLICA'), kraj = B([0xff, 0xd9]);
    const van = cisti(B([0xff, 0xd8], DQT, s1, exif(1), dht, s2, kraj, 'REP-TAJNA'), 'jpg');
    assert.deepStrictEqual(van, B([0xff, 0xd8], DQT, s1, dht, s2, kraj));
  });

  await test('PNG: tEXt, eXIf, iTXt, tIME i rep iza IEND-a nestaju; IHDR i IDAT ostaju', () => {
    const van = cisti(png(), 'png');
    for (const t of ['TEKST-TAJNA', 'EXIF-TAJNA', 'ITXT-TAJNA', 'tIME', 'REP-IZA-KRAJA']) assert.ok(!ima(van, t), 'ostalo: ' + t);
    for (const t of ['IHDR', 'PNG-PIKSELI', 'IEND']) assert.ok(ima(van, t), 'nedostaje: ' + t);
    assert.deepStrictEqual(van.subarray(0, 8), PNG);
  });

  await test('WebP: EXIF i XMP nestaju, zastavice ugašene, veličina RIFF-a točna', () => {
    const van = cisti(webp(), 'webp');
    for (const t of ['WEBP-EXIF-TAJNA', 'WEBP-XMP-TAJNA', 'EXIF', 'XMP ']) assert.ok(!ima(van, t), 'ostalo: ' + t);
    assert.ok(ima(van, 'WEBP-PIKSELI!'));
    assert.strictEqual(van.readUInt32LE(4), van.length - 8);
    const x = van.indexOf(Buffer.from('VP8X', 'latin1'));
    assert.strictEqual(van[x + 8], 0x10, 'zastavice: ostaje samo prozirnost');
    assert.strictEqual(van.length % 2, 0);
  });

  await test('nepoznati blokovi otpadaju u sva tri oblika; boje i prikaz ostaju', () => {
    const adobe = seg(0xee, B('Adobe', [0, 100, 0, 0, 0, 0, 1])), icc = seg(0xe2, B('ICC_PROFILE\0', [1, 1], 'PROFIL'));
    const strani = [seg(0xe0, 'JFXX\0SLICICA-TAJNA'), ...[0xe3, 0xe6, 0xeb, 0xef, 0xee, 0xf0].map((m) => seg(m, 'BLOK-TAJNA'))];
    assert.deepStrictEqual(cisti(B([0xff, 0xd8], JFIF, ...strani, icc, adobe, DQT, PIKSELI), 'jpg'), B([0xff, 0xd8], JFIF, icc, adobe, DQT, PIKSELI));
    const ihdr = chunk('IHDR', new Array(13).fill(1)), rub = [chunk('tRNS', 'PROZIRNO'), chunk('IDAT', 'P'), chunk('IEND', '')];
    assert.deepStrictEqual(cisti(B(PNG, ihdr, chunk('caBX', 'C2PA-TAJNA'), chunk('prVt', 'X-TAJNA'), ...rub), 'png'), B(PNG, ihdr, ...rub));
    const t = B('WEBP', rchunk('VP8 ', 'PIKSELI!'), rchunk('C2PA', 'WEBP-TAJNA'));
    const w = cisti(B('RIFF', [t.length, 0, 0, 0], t), 'webp');
    assert.ok(ima(w, 'PIKSELI!') && !ima(w, 'TAJNA'));
  });

  await test('GIF ide netaknut', () => {
    const g = B('GIF89a', [1, 0, 1, 0, 0, 0, 0, 0x3b]);
    assert.deepStrictEqual(cisti(g, 'gif'), g);
  });

  await test('vrsta se čita iz sadržaja: JPEG preimenovan u .gif ili .png je odbijen', () => {
    for (const ext of ['gif', 'png', 'webp']) assert.throws(() => cisti(jpeg(1), ext), /slika_vrsta/);
    assert.throws(() => cisti(B('nije slika uopce'), 'jpg'), /slika_vrsta/);
  });

  await test('pada zatvoreno: odrezana ili pokvarena građa baca grešku', () => {
    const j = jpeg(1);
    assert.throws(() => cisti(j.subarray(0, 40), 'jpg'), /slika_gradja/);              // odrezan usred bloka
    assert.throws(() => cisti(B([0xff, 0xd8], JFIF, DQT), 'jpg'), /slika_gradja/);       // nema piksela
    assert.throws(() => cisti(j.subarray(0, j.length - 2), 'jpg'), /slika_gradja/);     // bez EOI-ja
    assert.throws(() => cisti(B([0xff, 0xd8], JFIF, [0xff, 0xd9]), 'jpg'), /slika_gradja/);   // EOI prije piksela
    const p = png();
    assert.throws(() => cisti(p.subarray(0, 60), 'png'), /slika_gradja/);
    assert.throws(() => cisti(B(PNG, chunk('IHDR', [1]), chunk('IDAT', 'x')), 'png'), /slika_gradja/);   // bez IEND-a
    const w = webp();
    assert.throws(() => cisti(w.subarray(0, w.length - 9), 'webp'), /slika_gradja/);
  });

  console.log('\n' + (pao ? '❌' : '✅') + ' ' + proslo + '/' + (proslo + pao) + ' prošlo');
  process.exit(pao ? 1 : 0);
})();
