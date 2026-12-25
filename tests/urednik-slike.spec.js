// BUG-062: slike gradiva prije prijenosa gube EXIF/GPS. Vozi PRAVI `editor.html?node=` i pravi file-input urednika.
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: lažni Supabase (`helpers/mreza-lazni.js`) + lažni Storage ovdje.
const { test, expect } = require('@playwright/test');
const { PROJEKT, KORISNIK, pripremi } = require('./helpers/mreza-lazni');
const { png, fotografija, datotekaIzZahtjeva, TRAG, izCanvasa, S_METAPODACIMA } = require('./helpers/slike');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

const CVOR = '55555555-5555-4555-8555-555555555555';
const OBLIK = (bucket, prefiks, nastavak) =>
  new RegExp('/storage/v1/object/' + bucket + '/' + prefiks + '[0-9A-Za-z-]{1,64}\\.' + nastavak + '$');

/** Otvori Studio na osobnom materijalu s jednim praznim blokom slike. */
async function urednik(page) {
  const st = await pripremi(page);
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request(), put = decodeURIComponent(new URL(r.url()).pathname);
    const json = (tijelo) => route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(tijelo) });
    if (r.method() === 'OPTIONS') return route.fallback();
    if (put === '/rest/v1/nodes') return json({ name: 'Moj materijal' });
    if (put === '/rest/v1/node_content') {
      return json({ version: 1, payload: { s1: { name: 'S', icon: 'fa-book', color: '#06b6d4', flashcards: [], quiz: [], fillBlanks: [],
        learn: { blocks: [{ id: 'slika1', type: 'image', src: '', alt: '' }] } } } });
    }
    if (put.startsWith('/storage/v1/object/sign/')) return json({ signedURL: '/object/sign/x?token=t' });
    if (/^\/storage\/v1\/object\/(node|lesson)-images\//.test(put) && r.method() === 'POST') return json({ Key: 'x' });
    return route.fallback();
  });
  await page.goto('/editor.html?node=' + CVOR);
  await expect(page.locator('#editor-page .st-head h1')).toHaveText('Moj materijal', { timeout: 30000 });
  const uredi = page.locator('#stEdit');
  await expect(uredi.or(page.locator('[data-be-imgfile]')).first()).toBeAttached();
  if (await uredi.isVisible()) await uredi.click();
  await expect(page.locator('#stCanvas [data-be-imgfile]')).toBeAttached();
  return st;
}

/** Odaberi datoteku u uredniku i vrati ono što je STIGLO na Storage (vrsta, bajtovi, adresa, dimenzije). */
async function prenesi(page, ime, mimeType, buffer) {
  const zahtjev = page.waitForRequest((r) => r.method() === 'POST' && /\/storage\/v1\/object\/(node|lesson)-images\//.test(r.url()));
  await page.locator('#stCanvas [data-be-imgfile]').first().setInputFiles({ name: ime, mimeType, buffer });
  const r = await zahtjev;
  const d = datotekaIzZahtjeva(r.postDataBuffer(), await r.headerValue('content-type'));
  d.put = r.url();
  Object.assign(d, await page.evaluate(async (url) => {
    const img = new Image();
    img.src = url;
    await img.decode();
    return { w: img.naturalWidth, h: img.naturalHeight };
  }, 'data:' + d.tip + ';base64,' + d.bajtovi.toString('base64')));
  return d;
}
const osobni = (nastavak) => OBLIK('node-images', KORISNIK.id + '/' + CVOR + '/', nastavak);
const NASTAVAK = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };

for (const [nastavak, [tip, sastavi]] of Object.entries(S_METAPODACIMA)) {
  test('osobno gradivo: ' + nastavak + ' s EXIF/GPS odlazi bez metapodataka', async ({ page }) => {
    const st = await urednik(page);
    const izvor = await sastavi(page);
    expect(izvor.includes('Exif')).toBe(true);
    expect(izvor.includes(TRAG)).toBe(true);
    const d = await prenesi(page, 'a.' + nastavak, tip, izvor);
    expect(d.bajtovi.includes('Exif')).toBe(false);
    expect(d.bajtovi.includes('EXIF')).toBe(false);
    expect(d.bajtovi.includes(TRAG)).toBe(false);
    expect([d.w, d.h]).toEqual([40, 30]);
    expect(d.put).toMatch(osobni(NASTAVAK[d.tip]));
    expect(st.errors).toEqual([]);
  });
}

test('velika fotografija: ≤ 1600 px, ≤ 5 MB, ekstenzija prati vrstu', async ({ page }) => {
  await urednik(page);
  const velika = await fotografija(page, 4000, 3000);
  expect(velika.length).toBeGreaterThan(5 * 1024 * 1024);
  const d = await prenesi(page, 'IMG_0001.jpg', 'image/jpeg', velika);
  expect([d.w, d.h]).toEqual([1600, 1200]);
  expect(d.bajtovi.length).toBeLessThanOrEqual(5 * 1024 * 1024);
  expect(d.put).toMatch(osobni(NASTAVAK[d.tip]));
});

test('neproziran PNG (snimka zaslona) ostaje PNG', async ({ page }) => {
  await urednik(page);
  const d = await prenesi(page, 's.png', 'image/png', png(2000, 1000));
  expect([d.tip, d.w, d.h]).toEqual(['image/png', 1600, 800]);
  expect(d.put).toMatch(osobni('png'));
});

test('PNG prevelik za PNG izlazi kao JPEG/WebP i nosi TU ekstenziju', async ({ page }) => {
  await urednik(page);
  const b64 = await page.evaluate(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 1600;
    const x = c.getContext('2d'), p = x.createImageData(1600, 1600);
    for (let i = 0; i < p.data.length; i++) p.data[i] = i % 4 === 3 ? 255 : Math.random() * 256;
    x.putImageData(p, 0, 0);
    return c.toDataURL('image/png').split(',')[1];
  });
  const izvor = Buffer.from(b64, 'base64');
  expect(izvor.length).toBeGreaterThan(5 * 1024 * 1024);
  const d = await prenesi(page, 'x.png', 'image/png', izvor);
  expect(['image/jpeg', 'image/webp']).toContain(d.tip);
  expect(d.put).toMatch(osobni(NASTAVAK[d.tip]));
});

test('pravi GIF ide netaknut, i kad nosi nastavak .jpg', async ({ page }) => {
  await urednik(page);
  const gif = Buffer.from('R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==', 'base64');
  const d = await prenesi(page, 'a.jpg', 'image/jpeg', gif);
  expect(d.tip).toBe('image/gif');
  expect(Buffer.compare(d.bajtovi, gif)).toBe(0);
  expect(d.put).toMatch(osobni('gif'));
});

test('nečitljiva datoteka se ne šalje', async ({ page }) => {
  await urednik(page);
  const poslano = [];
  page.on('request', (r) => { if (r.method() === 'POST' && r.url().includes('/storage/')) poslano.push(r.url()); });
  await page.locator('#stCanvas [data-be-imgfile]').first().setInputFiles({ name: 'c.png', mimeType: 'image/png', buffer: Buffer.from('nije slika') });
  await expect(page.locator('#stCanvas [data-be-imgstatus]').first()).toContainText('Datoteka se ne može pročitati kao slika.');
  expect(poslano).toEqual([]);
});

test('katalog (bez node-konteksta): lesson-images, do 2400 px, bez metapodataka', async ({ page }) => {
  await urednik(page);
  await page.evaluate(() => { SokratAdmin.studioBridge.nodeCtx = () => null; });
  const velika = await fotografija(page, 3000, 2000);
  const d = await prenesi(page, 'k.jpg', 'image/jpeg', velika);
  expect([d.w, d.h]).toEqual([2400, 1600]);
  expect(d.put).toMatch(OBLIK('lesson-images', '', NASTAVAK[d.tip]));
});
