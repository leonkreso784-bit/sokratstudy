// Prijava bez jsDelivra: kad vanjski supabase-js padne ili visi, stiže ista datoteka s naše adrese (`rezervaSrc`, js/auth.js).
const { test, expect } = require('@playwright/test');

const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@**';
const NASA = '**/vendor/supabase-js/**';

async function otvori(page, cdn) {
  const st = { nasa: 0, greske: [] };
  page.on('pageerror', (e) => st.greske.push(e.message));
  page.on('request', (r) => { if (/\/vendor\/supabase-/.test(r.url())) st.nasa++; });
  await page.route('**/*.supabase.co/**', (r) => r.abort());
  if (cdn) await page.route(CDN, cdn);
  await page.addInitScript(() => localStorage.setItem('sokrat-cookie-consent', 'denied'));
  return st;
}
const klijent = (page) => page.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getClient(), null, { timeout: 15000 });

for (const [naziv, cdn] of [['padne', (r) => r.abort()], ['visi', () => { /* nikad ne odgovori */ }],
  ['pošalje krive bajtove', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: 'window.supabase = { createClient: 1 };' })]]) {
  test(`CDN ${naziv}: prijava se svejedno otvori`, async ({ page }) => {
    const st = await otvori(page, cdn);
    await page.goto('/', { waitUntil: 'commit' });
    await klijent(page);
    await page.locator('.auth-entry:visible').first().click();
    await expect(page.locator('#authModal')).toBeVisible();
    expect(st.nasa).toBe(1);
    expect(st.greske).toEqual([]);
  });
}

test('CDN radi: naša kopija se ne preuzima', async ({ page }) => {
  const nasSdk = require('fs').readFileSync(require('path').join(__dirname, '..', 'vendor', 'supabase-js', '2.110.8', 'supabase.js'), 'utf8');
  const st = await otvori(page, (r) => r.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: nasSdk }));
  await page.goto('/');
  await klijent(page);
  await page.waitForTimeout(4500);            // dulje od `rezervaNakonMs`: sat se mora ugasiti
  expect(st.nasa).toBe(0);
});

test('padnu li obje, stranica radi bez prijave i bez greške', async ({ page }) => {
  const st = await otvori(page, (r) => r.abort());
  await page.route(NASA, (r) => r.abort());
  const upozorenje = page.waitForEvent('console', (m) => m.text().includes('[auth] disabled'));
  await page.goto('/');
  await upozorenje;
  await expect(page.locator('[data-landing-subject]').first()).toBeVisible();
  expect(st.greske).toEqual([]);
});
