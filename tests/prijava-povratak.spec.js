// BUG-068: tko je zadnje bio u predmetu ili lekciji, s Googlea ili iz maila vraćao se NEPRIJAVLJEN i bez poruke.
// Obnova zadnje pozicije prepisala je adresu prije nego što je `SokratAuth.init` (čeka SDK) pročitao token iz nje.
// ⚠️ Ništa ne ide na pravu bazu: supabase.co je podmetnut, a SDK stiže s NAŠE kopije uz odgodu, da utrka ne ovisi o mreži.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const SDK = fs.readFileSync(path.join(__dirname, '..', 'vendor', 'supabase-js', '2.110.8', 'supabase.js'), 'utf8');
const KORISNIK = { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'proba@example.com',
  user_metadata: {}, app_metadata: {}, created_at: '2026-01-01T00:00:00Z' };
const GOOGLE = '#id_token=proba';
const MAIL = '#access_token=e30.e30.e30&expires_in=3600&refresh_token=r&token_type=bearer&type=signup';

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta: vrti se jednom');
});

async function otvori(page, stranica, adresa) {
  const greske = [];
  page.on('pageerror', (e) => greske.push(e.message));
  await page.route('**/*.supabase.co/**', (r) => {
    const u = r.request().url();
    const json = (tijelo) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(tijelo) });
    if (u.includes('/auth/v1/token')) return json({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r', user: KORISNIK });
    if (u.includes('/auth/v1/user')) return json(KORISNIK);
    return r.abort();
  });
  await page.route('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@**', async (r) => {
    await new Promise((ok) => setTimeout(ok, 800));
    await r.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: SDK });
  });
  await page.addInitScript((str) => {
    localStorage.setItem('sokrat-cookie-consent', 'denied');
    localStorage.setItem('sokrat-last-position', JSON.stringify({
      page: str, subject: 'math-hr', lesson: 'midterm-1', section: 'home', category: 'all', timestamp: Date.now() }));
  }, stranica);
  await page.goto('/' + adresa);
  return greske;
}
const prijavljen = (page) => page.evaluate(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getUser());

for (const [odakle, adresa] of [['Google', GOOGLE], ['poveznica iz maila', MAIL]]) {
  for (const stranica of ['study', 'lessons']) {
    test(`${odakle}: zadnja pozicija „${stranica}" ne pojede prijavu`, async ({ page }) => {
      const greske = await otvori(page, stranica, adresa);
      await expect.poll(() => prijavljen(page)).toBe(true);
      expect(await page.evaluate(() => location.href)).not.toContain('token');
      expect(greske).toEqual([]);
    });
  }
}

test('greška s Googlea: prozor za prijavu je otvoren s porukom', async ({ page }) => {
  const greske = await otvori(page, 'study', '#error=access_denied&error_description=Odbijeno');
  await expect(page.locator('#authModal')).toHaveAttribute('aria-hidden', 'false');
  await expect(page.locator('#authStatus')).toBeVisible();
  expect(greske).toEqual([]);
});

test('kontrola: bez odgovora prijave lekcija se i dalje obnovi', async ({ page }) => {
  await otvori(page, 'study', '');
  await expect.poll(() => page.evaluate(() => location.hash)).toBe('#/subject/math-hr/midterm-1');
  await expect(page.locator('#study-page')).toHaveClass(/active/);
});
