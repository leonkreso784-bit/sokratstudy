// WIDGETI 4: slika (naslovnica) materijala na polici i u objavama.
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: lažni Supabase (`helpers/mreza-lazni.js`) + lažni Storage ovdje.
const zlib = require('zlib');
const { test, expect } = require('@playwright/test');
const { PROJEKT, ID, KORISNIK, pripremi, idi, args } = require('./helpers/mreza-lazni');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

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

const UID = KORISNIK.id;
const CVOR = '55555555-5555-4555-8555-555555555555';
const STARA = UID + '/' + CVOR + '/stara.png';
const OBLIK = new RegExp('^' + UID + '/' + CVOR + '/[0-9A-Za-z-]{1,64}\\.png$');
const cvor = (dodatno) => Object.assign({ id: CVOR, parent_id: null, kind: 'study', name: 'Destinacijski menadžment: cijela skripta',
  position: 0, icon: null, color: '#f59e0b', cover_path: null, created_at: '2026-12-01T10:00:00Z', deleted_at: null, node_content: null }, dodatno);

/** Lažni Storage + čvorovi preko lažnog Supabasea. `o.cover` početna slika, `o.nema` = datoteke 404. */
async function polica(page, o = {}) {
  const s = { nodes: [cvor({ cover_path: o.cover || null })], upload: [], obrisano: [], rpc: [], sadrzaj: o.sadrzaj || {} };
  const st = await pripremi(page, o.pripremi);
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request(), u = new URL(r.url()), put = decodeURIComponent(u.pathname);
    const cors = { 'access-control-allow-origin': '*', 'access-control-expose-headers': 'content-range' };
    const json = (status, tijelo, h) => route.fulfill({ status, contentType: 'application/json', headers: Object.assign({}, cors, h), body: JSON.stringify(tijelo) });
    if (r.method() === 'OPTIONS') return route.fallback();
    if (put === '/rest/v1/nodes') return json(200, s.nodes, { 'content-range': '0-' + (s.nodes.length - 1) + '/' + s.nodes.length });
    if (put === '/rest/v1/node_content') return o.sadrzajPada ? json(500, { message: 'x' }) : json(200, { payload: s.sadrzaj });
    if (put === '/rest/v1/rpc/postavi_naslovnicu') {
      const a = r.postDataJSON();
      s.rpc.push(a);
      if (o.rpcPada) return json(400, { code: '22023', message: 'naslovnica_nema: slika nije prenesena' });
      s.nodes[0].cover_path = a.p_put;
      return json(200, { ok: true, cover_path: a.p_put });
    }
    if (put === '/storage/v1/object/sign/node-images') {
      return json(200, r.postDataJSON().paths.map((p) => ({ path: p, signedURL: '/object/sign/node-images/' + p + '?token=t', error: null })));
    }
    if (put.startsWith('/storage/v1/object/sign/node-images/')) {
      if (r.method() === 'POST') return json(200, { signedURL: put.replace('/storage/v1', '') + '?token=t' });
      if (o.nema) return route.fulfill({ status: 404, body: 'nema' });
      return route.fulfill({ status: 200, contentType: 'image/png', body: SLIKA });
    }
    if (put === '/storage/v1/object/node-images' && r.method() === 'DELETE') {
      s.obrisano.push(...r.postDataJSON().prefixes);
      return json(200, []);
    }
    if (put.startsWith('/storage/v1/object/node-images/') && r.method() === 'POST') {
      s.upload.push(put.slice('/storage/v1/object/node-images/'.length));
      return json(200, { Key: 'x' });
    }
    return route.fallback();
  });
  await idi(page, '#/materials');
  await expect(page.locator('.mm-row[data-mm-id="' + CVOR + '"]')).toBeVisible();
  return Object.assign(s, { errors: st.errors });
}
const plocica = (page) => page.locator('.mm-row[data-mm-id="' + CVOR + '"]');
const modal = (page) => page.locator('sokrat-modal.naslovnica-modal');
async function otvoriIzbor(page) {
  await plocica(page).locator('[data-mm-more]').click();
  await plocica(page).locator('[data-mm-cover]').click();
  await expect(modal(page)).toHaveClass(/is-open/);
}
const datoteka = (page, ime, mimeType, buffer) => modal(page).locator('[data-naslovnica-datoteka="galerija"]').setInputFiles({ name: ime, mimeType, buffer });

test('pločica s cover_path crta sliku; natpis preko bijele fotografije drži 4.5', async ({ page }) => {
  const s = await polica(page, { cover: STARA });
  await expect(plocica(page)).toHaveClass(/mm-row--foto/);
  await expect(plocica(page).locator('img.mm-foto')).toHaveAttribute('alt', '');
  // Izmjereno na ekranu: podloga ispod imena (tekst sakriven) protiv bijele tinte.
  for (const tema of ['academic', 'carbon']) {
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), tema);
    const tinta = await plocica(page).locator('.mm-name').evaluate((e) => getComputedStyle(e).color);
    expect(tinta).toBe('rgb(255, 255, 255)');
    // Toast i donja traka leže preko dna ekrana → makni ih i dovedi pločicu u sredinu, inače se mjeri traka.
    await page.addStyleTag({ content: '.mm-name, .mm-icon, .mm-more i { visibility: hidden !important; } sokrat-toast, .donja-traka, #donjaTraka { display: none !important; }' });
    await plocica(page).evaluate((e) => e.scrollIntoView({ block: 'center' }));
    for (const sel of ['.mm-name', '.mm-icon i', '.mm-more i']) {   // znak, ne gumb: kut pločice je zaobljen
      const box = await plocica(page).locator(sel).boundingBox();
      const b64 = (await page.screenshot({ clip: box })).toString('base64');
      const najsvjetlije = await page.evaluate(async (d) => {
        const img = new Image();
        img.src = 'data:image/png;base64,' + d;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = img.width; c.height = img.height;
        const x = c.getContext('2d');
        x.drawImage(img, 0, 0);
        const p = x.getImageData(0, 0, c.width, c.height).data;
        const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
        let L = 0;
        for (let i = 0; i < p.length; i += 4) L = Math.max(L, 0.2126 * lin(p[i]) + 0.7152 * lin(p[i + 1]) + 0.0722 * lin(p[i + 2]));
        return L;
      }, b64);
      const omjer = 1.05 / (najsvjetlije + 0.05);
      console.log('kontrast ' + tema + ' ' + sel + ' = ' + omjer.toFixed(2));
      expect(omjer).toBeGreaterThanOrEqual(4.5);
    }
    await page.evaluate(() => document.querySelectorAll('style').forEach((x) => { if (x.textContent.includes('.mm-more i { visibility')) x.remove(); }));
  }
  expect(s.errors).toEqual([]);
});

test('slika koje više nema (404) ostavlja pločicu u boji, bez slomljene ikone', async ({ page }) => {
  const trazeno = page.waitForResponse((r) => r.status() === 404 && r.url().includes('stara.png'));
  await polica(page, { cover: STARA, nema: true });
  await trazeno;
  await expect(plocica(page).locator('img')).toHaveCount(0);
  await expect(plocica(page)).not.toHaveClass(/mm-row--foto/);
});

test('izbor → prijenos → postavi_naslovnicu → pločica osvježena; stara datoteka obrisana', async ({ page }) => {
  const s = await polica(page, { cover: STARA });
  await otvoriIzbor(page);
  await expect(modal(page).locator('[data-naslovnica-datoteka="kamera"]')).toHaveAttribute('capture', 'environment');
  await expect(modal(page).locator('[data-naslovnica="spremi"]')).toBeHidden();
  await datoteka(page, 'a.png', 'image/png', SLIKA);
  await expect(modal(page).locator('.naslovnica__pregled img')).toHaveAttribute('src', /^data:image\/png/);
  expect(s.upload).toEqual([]);          // ništa ne ide na poslužitelj prije „Spremi"
  await modal(page).locator('[data-naslovnica="spremi"]').click();
  await expect(modal(page)).toHaveCount(0);
  expect(s.upload).toHaveLength(1);
  expect(s.upload[0]).toMatch(OBLIK);
  expect(s.rpc).toEqual([{ p_node: CVOR, p_put: s.upload[0] }]);
  await expect.poll(() => s.obrisano).toEqual([STARA]);
  await expect(plocica(page).locator('img.mm-foto')).toHaveAttribute('src', new RegExp(s.upload[0]));
  await expect(plocica(page).locator('[data-mm-more]')).toBeFocused();
  expect(s.errors).toEqual([]);
});

test('micanje: RPC s null + brisanje stare datoteke', async ({ page }) => {
  const s = await polica(page, { cover: STARA });
  await otvoriIzbor(page);
  await modal(page).locator('[data-naslovnica="makni"]').click();
  await expect(modal(page)).toHaveCount(0);
  expect(s.rpc).toEqual([{ p_node: CVOR, p_put: null }]);
  await expect.poll(() => s.obrisano).toEqual([STARA]);
  await expect(plocica(page).locator('img')).toHaveCount(0);
  await plocica(page).locator('[data-mm-more]').click();
  await expect(plocica(page).locator('[data-mm-cover]')).toHaveText('Slika');
});

for (const [ime, o] of [['gradivo je koristi', { sadrzaj: { content: { learn: { blocks: [{ type: 'image', src: 'node-img:' + STARA }] } } } }],
  ['gradivo se ne da pročitati', { sadrzajPada: true }]]) {
  test('stara datoteka ostaje kad ' + ime, async ({ page }) => {
    const s = await polica(page, Object.assign({ cover: STARA }, o));
    await otvoriIzbor(page);
    const citanje = page.waitForResponse((r) => r.url().includes('/rest/v1/node_content'));
    await modal(page).locator('[data-naslovnica="makni"]').click();
    await citanje;
    await page.waitForTimeout(400);
    expect(s.obrisano).toEqual([]);
  });
}

test('RPC greška: prenesena datoteka obrisana, poruka, pločica nepromijenjena', async ({ page }) => {
  const s = await polica(page, { cover: STARA, rpcPada: true });
  await otvoriIzbor(page);
  await datoteka(page, 'a.png', 'image/png', SLIKA);
  await modal(page).locator('[data-naslovnica="spremi"]').click();
  await expect(modal(page).locator('[role="status"]')).toHaveText('Sliku nije bilo moguće spremiti. Pokušaj ponovno.');
  expect(s.obrisano).toEqual(s.upload);
  expect(s.upload).toHaveLength(1);
  await expect(modal(page).locator('[data-naslovnica="spremi"]')).toBeEnabled();
  await page.keyboard.press('Escape');
  await expect(modal(page)).toHaveCount(0);
  await expect(plocica(page).locator('[data-mm-more]')).toBeFocused();
  await expect(plocica(page).locator('img.mm-foto')).toHaveAttribute('src', /stara\.png/);
});

test('prevelika i kriva datoteka odbijene prije prijenosa', async ({ page }) => {
  const s = await polica(page);
  await otvoriIzbor(page);
  await expect(modal(page).locator('[data-naslovnica="makni"]')).toHaveCount(0);
  const status = modal(page).locator('[role="status"]');
  await datoteka(page, 'a.svg', 'image/svg+xml', Buffer.from('<svg/>'));
  await expect(status).toHaveText('Dopušteni formati: PNG, JPG, WEBP, GIF.');
  await datoteka(page, 'b.png', 'image/png', Buffer.alloc(25 * 1024 * 1024 + 1));
  await expect(status).toHaveText('Datoteka je prevelika (max 25 MB).');
  const velikiGif = Buffer.alloc(5 * 1024 * 1024 + 1);
  velikiGif.write('GIF89a');
  await datoteka(page, 'b.gif', 'image/gif', velikiGif);   // GIF se ne smanjuje
  await expect(status).toHaveText('Slika je prevelika (max 5 MB).');
  await datoteka(page, 'd.heic', 'image/heic', Buffer.from('nije slika'));
  await expect(status).toHaveText('Ovaj preglednik ne može otvoriti tu vrstu slike. Odaberi JPG ili PNG.');
  await datoteka(page, 'c.png', 'image/png', Buffer.from('nije slika'));
  await expect(status).toHaveText('Datoteka se ne može pročitati kao slika.');
  await expect(modal(page).locator('[data-naslovnica="spremi"]')).toBeHidden();
  expect(s.upload).toEqual([]);
  expect(s.rpc).toEqual([]);
});

// ── smanjivanje prije prijenosa ─────────────────────────────────────────────────────────────────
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
async function prenesi(page, ime, mimeType, buffer) {
  await otvoriIzbor(page);
  await datoteka(page, ime, mimeType, buffer);
  const zahtjev = page.waitForRequest((r) => r.method() === 'POST' && r.url().includes('/storage/v1/object/node-images/'));
  await modal(page).locator('[data-naslovnica="spremi"]').click();
  const r = await zahtjev;
  await expect(modal(page)).toHaveCount(0);
  const d = datotekaIzZahtjeva(r.postDataBuffer(), await r.headerValue('content-type'));
  d.put = r.url();
  Object.assign(d, await page.evaluate(async (b64) => {
    const img = new Image();
    img.src = b64;
    await img.decode();
    return { w: img.naturalWidth, h: img.naturalHeight };
  }, 'data:' + d.tip + ';base64,' + d.bajtovi.toString('base64')));
  return d;
}

test('velika fotografija se prije prijenosa smanji na ≤ 1600 px i ≤ 5 MB', async ({ page }) => {
  const s = await polica(page);
  const velika = await fotografija(page, 4000, 3000);
  expect(velika.length).toBeGreaterThan(5 * 1024 * 1024);
  const d = await prenesi(page, 'IMG_0001.jpg', 'image/jpeg', velika);
  console.log('izvor ' + velika.length + ' B 4000x3000 -> ' + d.tip + ' ' + d.bajtovi.length + ' B ' + d.w + 'x' + d.h);
  expect([d.w, d.h]).toEqual([1600, 1200]);
  expect(d.bajtovi.length).toBeLessThanOrEqual(5 * 1024 * 1024);
  expect(['image/jpeg', 'image/webp']).toContain(d.tip);
  expect(s.upload[0]).toMatch(new RegExp('/[0-9A-Za-z-]{1,64}\\.' + (d.tip === 'image/webp' ? 'webp' : 'jpg') + '$'));
  expect(s.errors).toEqual([]);
});

test('EXIF orijentacija se poštuje: položen zapis uspravne fotografije izlazi uspravan', async ({ page }) => {
  await polica(page);
  const jpg = await fotografija(page, 2000, 1000);
  // APP1 s jednim unosom: Orientation = 6 (zakreni 90°).
  const exif = Buffer.from('ffe1002245786966000049492a00080000000100120103000100000006000000' + '00000000', 'hex');
  const d = await prenesi(page, 'u.jpg', 'image/jpeg', Buffer.concat([jpg.subarray(0, 2), exif, jpg.subarray(2)]));
  expect([d.w, d.h]).toEqual([800, 1600]);
});

// ── privatnost: metapodaci ne smiju otići na poslužitelj ────────────────────────────────────────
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
for (const [nastavak, [tip, sastavi]] of Object.entries(S_METAPODACIMA)) {
  test('mala slika (' + nastavak + ') s EXIF/GPS odlazi bez metapodataka, istih dimenzija', async ({ page }) => {
    await polica(page);
    const izvor = await sastavi(page);
    expect(izvor.includes('Exif')).toBe(true);
    expect(izvor.includes(TRAG)).toBe(true);
    const d = await prenesi(page, 'a.' + nastavak, tip, izvor);
    expect(d.bajtovi.includes('Exif')).toBe(false);
    expect(d.bajtovi.includes('EXIF')).toBe(false);
    expect(d.bajtovi.includes(TRAG)).toBe(false);
    expect([d.w, d.h]).toEqual([40, 30]);      // `prenesi` je sliku i dekodirao
  });
}

test('JPEG preimenovan u .gif ne prolazi netaknut', async ({ page }) => {
  await polica(page);
  const izvor = await S_METAPODACIMA.jpg[1](page);
  const d = await prenesi(page, 'a.gif', 'image/gif', izvor);
  expect(d.tip).not.toBe('image/gif');
  expect(d.bajtovi.includes(TRAG)).toBe(false);
});

test('pravi GIF ide netaknut (animacija)', async ({ page }) => {
  await polica(page);
  const gif = Buffer.from('R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==', 'base64');
  const d = await prenesi(page, 'a.gif', 'image/gif', gif);
  expect(d.tip).toBe('image/gif');
  expect(Buffer.compare(d.bajtovi, gif)).toBe(0);
});

test('prozirni PNG veći od 1600 px smanji se i ostaje proziran PNG', async ({ page }) => {
  await polica(page);
  const b64 = await page.evaluate(() => {
    const c = document.createElement('canvas');
    c.width = 2000; c.height = 1000;
    c.getContext('2d').fillRect(0, 0, 1000, 1000);   // desna polovica ostaje prozirna
    return c.toDataURL('image/png').split(',')[1];
  });
  const d = await prenesi(page, 'p.png', 'image/png', Buffer.from(b64, 'base64'));
  expect([d.tip, d.w, d.h]).toEqual(['image/png', 1600, 800]);
  expect(await page.evaluate(async (url) => {
    const img = new Image();
    img.src = url;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const x = c.getContext('2d');
    x.drawImage(img, 0, 0);
    return x.getImageData(1500, 400, 1, 1).data[3];
  }, 'data:image/png;base64,' + d.bajtovi.toString('base64'))).toBe(0);
});

test('telefon 320: prozor bez vodoravnog skrola, mete ≥ 44 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await polica(page, { cover: STARA });
  await otvoriIzbor(page);
  await datoteka(page, 'a.png', 'image/png', SLIKA);
  await expect(modal(page).locator('[data-naslovnica="spremi"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const niske = await modal(page).locator('button').evaluateAll((b) => b.filter((x) => x.offsetParent && x.getBoundingClientRect().height < 44).map((x) => x.textContent));
  expect(niske).toEqual([]);
  expect(await modal(page).locator('.naslovnica__card').evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
});

// ── objave ──────────────────────────────────────────────────────────────────────────────────────
const KLJUC = '66666666-6666-4666-8666-666666666666/0.png';
const JAVNA = PROJEKT + '/storage/v1/object/public/post-images/' + KLJUC;
const stavka = (sid, naslovnica) => ({ id: ID, predmet: sid, naslov: 'Skripta iz ekonomike', autor: 'ana', verzija: 1, korisno: 1, moj_glas: false,
  komentara: 0, objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', brojke: { kartica: 1 }, moja: false, naslovnica });

async function objave(page, naslovnica, o = {}) {
  const rpc = {
    zajednica_popis: (a, st) => ({ tijelo: { predmet: st.sid, ukupno: 1, od: 0, objave: a.p_offset ? [] : [stavka(st.sid, naslovnica)] } }),
    objava_citaj: (a, st) => ({ tijelo: Object.assign(stavka(st.sid, naslovnica), { stanje: 'ziva', payload: { content: { name: 'T', flashcards: [{ question: 'q', answer: 'a' }] } } }) }),
    pocetna_popis: (a, st) => ({ tijelo: { od: 0, ukupno: 1, stavke: a.p_offset ? [] : [Object.assign({ tip: 'objava' }, stavka(st.sid, naslovnica))] } }),
    profil_javni: (a, st) => ({ tijelo: { nadimak: 'ana', privatan: false, ime: 'Ana', opis: '', ukupno: 1, objave: a.p_offset ? [] : [stavka(st.sid, naslovnica)] } })
  };
  const st = await pripremi(page, { gost: true, rpc });
  const trazene = [];
  await page.route(PROJEKT + '/storage/**', (route) => {
    trazene.push(route.request().url());
    return o.nema ? route.fulfill({ status: 404, body: 'nema' }) : route.fulfill({ status: 200, contentType: 'image/png', body: SLIKA });
  });
  // `profil_javni` nije među zadanim podmetačima pomoćnika.
  await page.route(PROJEKT + '/rest/v1/rpc/profil_javni', (route) => route.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify(rpc.profil_javni({ p_offset: (route.request().postDataJSON() || {}).p_offset }, st).tijelo) }));
  return Object.assign(st, { trazene });
}
const EKRANI = [
  ['popis predmeta', (sid) => '#/zajednica/' + sid, '#zajednica-page .mreza-stavka'],
  ['otvorena objava', (sid) => '#/zajednica/' + sid + '/' + ID, '#zajednica-page .profile-content'],
  ['Početna', () => '#/pocetna', '#pocetna-page article.pocetna-stavka'],
  ['javni profil', () => '#/u/ana', '#korisnik-page .mreza-plocica']
];

for (const [ime, hash, okvir] of EKRANI) {
  test('naslovnica na ekranu: ' + ime, async ({ page }) => {
    const st = await objave(page, KLJUC);
    await idi(page, hash(st.sid));
    const img = page.locator(okvir).locator('img.mreza-naslovnica');
    await expect(img).toHaveCount(1);
    await expect(img).toHaveAttribute('src', JAVNA);
    await expect(img).toHaveAttribute('alt', '');
    await expect(img).toHaveAttribute('loading', 'lazy');
    await expect(img).toHaveAttribute('decoding', 'async');
    await expect(img).toHaveAttribute('width', '640');
    expect(st.errors).toEqual([]);
  });
}

test('naslovnica koja se ne učita nestaje; neispravan oblik se ne crta i ne dohvaća', async ({ page }) => {
  const losi = ['../x', 'javascript:alert(1)', 'https://zlo.primjer/a.png', UID + '/' + CVOR + '/a.png', KLJUC + '?x=<script>', 7];
  const st = await objave(page, losi[0]);
  // Ne „nema je na kraju" (to bi ispunio i `onerror` koji makne sliku) nego „nikad nije ni stvorena".
  await page.evaluate(() => {
    window.__slike = [];
    new MutationObserver((m) => m.forEach((x) => x.addedNodes.forEach((n) => {
      if (n.nodeType === 1) (n.matches('img') ? [n] : n.querySelectorAll('img')).forEach((i) => window.__slike.push(i.getAttribute('src')));
    }))).observe(document.getElementById('pocetnaRoot'), { childList: true, subtree: true });
  });
  for (const los of losi) {
    await page.unroute(PROJEKT + '/rest/v1/rpc/profil_javni');
    await page.route(PROJEKT + '/rest/v1/rpc/pocetna_popis', (route) => route.fulfill({ status: 200, contentType: 'application/json',
      body: JSON.stringify({ od: 0, ukupno: 1, stavke: [Object.assign({ tip: 'objava' }, stavka(st.sid, los))] }) }));
    await idi(page, '#/zajednica');
    await idi(page, '#/pocetna');
    await expect(page.locator('#pocetna-page article.pocetna-stavka')).toHaveCount(1);
    await expect(page.locator('#pocetna-page img'), String(los)).toHaveCount(0);
  }
  expect(await page.evaluate(() => window.__slike)).toEqual([]);
  expect(st.trazene).toEqual([]);
});

test('404 javne kopije: slika se ukloni, kartica ostaje', async ({ page }) => {
  const st = await objave(page, KLJUC, { nema: true });
  await idi(page, '#/pocetna');
  await expect(page.locator('#pocetna-page article.pocetna-stavka')).toHaveCount(1);
  await expect.poll(() => st.trazene.length).toBeGreaterThan(0);
  await expect(page.locator('#pocetna-page img')).toHaveCount(0);
});
