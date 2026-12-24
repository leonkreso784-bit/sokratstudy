// Sastavljači slika za provjere privatnosti (naslovnica i urednik gradiva) + čitač datoteke iz zahtjeva.
const zlib = require('zlib');

function dio(ime, data) {
  const t = Buffer.concat([Buffer.from(ime), data]), o = Buffer.alloc(8 + t.length);
  let c = ~0;
  for (const x of t) { c ^= x; for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
  o.writeUInt32BE(data.length, 0); t.copy(o, 4); o.writeUInt32BE((~c) >>> 0, 4 + t.length);
  return o;
}
/** Jednobojni PNG (zadano BIJEL = najgori slučaj za bijeli natpis preko fotografije). */
function png(w = 40, h = 30, rgb = [255, 255, 255]) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const red = Buffer.concat([Buffer.from([0]), Buffer.from(Array(w).fill(rgb).flat())]);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), dio('IHDR', ihdr),
    dio('IDAT', zlib.deflateSync(Buffer.concat(Array(h).fill(red)))), dio('IEND', Buffer.alloc(0))]);
}
const SLIKA = png();

/** Šumovit JPEG iz canvasa (šum se ne da stisnuti, pa je datoteka velika kao prava fotografija). */
async function fotografija(page, w, h) {
  const b64 = await page.evaluate(([w, h]) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d'), p = x.createImageData(w, h);
    for (let i = 0; i < p.data.length; i++) p.data[i] = i % 4 === 3 ? 255 : Math.random() * 256;
    x.putImageData(p, 0, 0);
    return c.toDataURL('image/jpeg', 0.95).split(',')[1];
  }, [w, h]);
  return Buffer.from(b64, 'base64');
}
/** Datoteka izvučena iz tijela zahtjeva koji je STIGAO na Storage (multipart ili goli bajtovi). */
function datotekaIzZahtjeva(tijelo, vrsta) {
  const granica = /boundary=(.+)$/.exec(vrsta || '');
  if (!granica) return { tip: vrsta, bajtovi: tijelo };
  const kraj = Buffer.from('\r\n--' + granica[1]);
  for (let od = 0; ;) {
    const glava = tijelo.indexOf('\r\n\r\n', od);
    if (glava < 0) return null;
    const tip = /Content-Type: (image\/[a-z]+)/i.exec(tijelo.subarray(od, glava).toString('latin1'));
    const k = tijelo.indexOf(kraj, glava + 4);
    if (tip) return { tip: tip[1], bajtovi: tijelo.subarray(glava + 4, k) };
    od = k + kraj.length;
  }
}
const TRAG = 'SOKRAT-GPS-45.3371N-14.3053E';
/** TIFF s IFD0 → GPSInfo (0x8825) → GPS IFD s nizom `TRAG` (GPSMapDatum). */
function gpsTiff() {
  const t = Buffer.alloc(44);
  t.write('II'); t.writeUInt16LE(42, 2); t.writeUInt32LE(8, 4);
  const unos = (od, oznaka, tip, broj, v) => { t.writeUInt16LE(1, od); t.writeUInt16LE(oznaka, od + 2); t.writeUInt16LE(tip, od + 4); t.writeUInt32LE(broj, od + 6); t.writeUInt32LE(v, od + 10); };
  unos(8, 0x8825, 4, 1, 26);
  unos(26, 0x0012, 2, TRAG.length + 1, 44);
  return Buffer.concat([t, Buffer.from(TRAG + '\0')]);
}
async function izCanvasa(page, vrsta) {
  return Buffer.from(await page.evaluate((v) => {
    const c = document.createElement('canvas');
    c.width = 40; c.height = 30;
    const x = c.getContext('2d');
    x.fillStyle = 'white'; x.fillRect(0, 0, 40, 30);
    return c.toDataURL(v).split(',')[1];
  }, vrsta), 'base64');
}
const S_METAPODACIMA = {
  jpg: ['image/jpeg', async (page) => {
    const jpg = await izCanvasa(page, 'image/jpeg');
    const exif = Buffer.concat([Buffer.from('Exif\0\0'), gpsTiff()]);
    const glava = Buffer.from([0xff, 0xe1, 0, 0]);
    glava.writeUInt16BE(exif.length + 2, 2);
    return Buffer.concat([jpg.subarray(0, 2), glava, exif, jpg.subarray(2)]);
  }],
  png: ['image/png', async () => Buffer.concat([SLIKA.subarray(0, 33), dio('eXIf', gpsTiff()), dio('tEXt', Buffer.from('Exif\0' + TRAG)), SLIKA.subarray(33)])],
  webp: ['image/webp', async (page) => {
    const webp = await izCanvasa(page, 'image/webp');
    const exif = Buffer.concat([Buffer.from('Exif\0\0'), gpsTiff()]);
    const glava = Buffer.from('EXIF\0\0\0\0');
    glava.writeUInt32LE(exif.length, 4);
    const out = Buffer.concat([webp, glava, exif, Buffer.alloc(exif.length % 2)]);
    out.writeUInt32LE(out.length - 8, 4);
    return out;
  }]
};

module.exports = { dio, png, SLIKA, fotografija, datotekaIzZahtjeva, TRAG, gpsTiff, izCanvasa, S_METAPODACIMA };
