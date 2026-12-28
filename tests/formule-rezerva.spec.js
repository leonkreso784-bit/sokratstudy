// Uređivač formula bez jsDelivra: kad MathLive padne ili visi, stiže ista datoteka s naše adrese (`MATHLIVE_REZERVA`,
// js/block-editor-media.js). Tek ako padnu obje, autor dobije obično polje za LaTeX.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const CDN = 'https://cdn.jsdelivr.net/npm/mathlive@**';
const NASA = '**/vendor/mathlive/**';
const KOPIJA = fs.readFileSync(path.join(__dirname, '..', 'vendor', 'mathlive', '0.110.0', 'mathlive.min.js'), 'utf8');
const js = (body) => ({ status: 200, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body });

// Uređivač se montira izravno (bez prijave), s jednim blokom formule i hvatanjem izmjena.
async function otvori(page, cdn, nasa) {
  const st = { nasa: 0, fontovi: 0, greske: [] };
  page.on('pageerror', (e) => st.greske.push(e.message));
  page.on('request', (r) => {
    if (/\/vendor\/mathlive\/.*\.js/.test(r.url())) st.nasa++;
    if (/mathlive.*\/fonts\//.test(r.url())) st.fontovi++;
  });
  await page.route('**/*.supabase.co/**', (r) => r.abort());
  await page.route(CDN, cdn);
  if (nasa) await page.route(NASA, nasa);
  await page.addInitScript(() => localStorage.setItem('sokrat-cookie-consent', 'denied'));
  await page.goto('/editor.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!(window.SokratBlockEditor && SokratBlockEditor.mount));
  await page.evaluate(() => {
    const el = document.createElement('div');
    el.id = 'proba';
    document.body.appendChild(el);
    window.__op = [];
    SokratBlockEditor.mount(el, { catId: 'c', getBlocks: () => [{ id: 'b1', type: 'formula', tex: 'a+b', display: true }],
      applyOp: (op) => { window.__op.push(op); return { ok: true }; } });
  });
  return st;
}
const spreman = (page) => page.waitForFunction(() => {
  const mf = document.querySelector('#proba math-field');
  return !!(mf && mf._beMF && typeof mf.insert === 'function');
}, null, { timeout: 15000 });
const upisi = (page) => page.evaluate(() => {
  const mf = document.querySelector('#proba math-field');
  const prije = mf.value;
  mf.value = 'E=mc^2';
  mf.dispatchEvent(new Event('change', { bubbles: true }));
  return { prije, op: window.__op.map((o) => o.patch && o.patch.tex) };
});

for (const [naziv, cdn] of [['padne', (r) => r.abort()], ['visi', () => { /* nikad ne odgovori */ }],
  ['pošalje krive bajtove', (r) => r.fulfill(js('customElements.define("math-field", class extends HTMLElement {});'))]]) {
  test(`CDN ${naziv}: formula se svejedno uređuje vizualno`, async ({ page }) => {
    const st = await otvori(page, cdn);
    await spreman(page);
    expect(await upisi(page)).toEqual({ prije: 'a+b', op: ['E=mc^2'] });
    expect(st.nasa).toBe(1);
    expect(st.greske).toEqual([]);
  });
}

test('CDN radi: naša kopija se ne preuzima', async ({ page }) => {
  const st = await otvori(page, (r) => r.fulfill(js(KOPIJA)));
  await spreman(page);
  await page.waitForTimeout(4500);            // dulje od `MATHLIVE_REZERVA_MS`: sat se mora ugasiti
  expect(st.nasa).toBe(0);
});

test('CDN stigne poslije rezerve: ništa se ne ruši, upisano ostaje', async ({ page }) => {
  let pusti;
  const kasni = new Promise((ok) => { pusti = ok; });
  const st = await otvori(page, async (r) => { await kasni; await r.fulfill(js(KOPIJA)); });
  await spreman(page);
  await upisi(page);
  const stigla = page.waitForResponse((r) => r.url().includes('cdn.jsdelivr.net/npm/mathlive'));
  pusti();
  await (await stigla).finished();
  await page.waitForTimeout(500);             // izvršavanje druge kopije
  expect(await page.evaluate(() => document.querySelector('#proba math-field').value)).toBe('E=mc^2');
  expect(st.nasa).toBe(1);
  expect(st.greske).toEqual([]);
});

test('rezerva ne traži vlastite fontove (KaTeX ih već ima)', async ({ page }) => {
  const st = await otvori(page, (r) => r.abort());
  await spreman(page);
  await page.waitForTimeout(500);
  expect(st.fontovi).toBe(0);
});

test('padnu li obje, ostaje obično polje i upis radi', async ({ page }) => {
  const st = await otvori(page, (r) => r.abort(), (r) => r.abort());
  const polje = page.locator('#proba input[data-be-mfield="tex"]');
  await expect(polje).toHaveValue('a+b');
  await polje.fill('x^2');
  await polje.blur();
  expect(await page.evaluate(() => window.__op.map((o) => o.patch && o.patch.tex))).toContain('x^2');
  expect(st.greske).toEqual([]);
});
