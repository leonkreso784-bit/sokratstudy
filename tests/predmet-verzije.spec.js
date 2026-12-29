// Stranica predmeta vodi na isti predmet na DRUGOM jeziku gradiva, kao i njegova zajednica (`mreza-verzije.spec.js`).
// Povod: studentica je otvorila englesko gradivo, a predmet sluša na hrvatskom (4.12.2026.).
const { test, expect } = require('@playwright/test');
const { SokratCatalog: K } = require('../data/catalog.js');

const svi = K.all().map((s) => ({ s, druge: K.verzijeNaDrugomJeziku(s) }));
const hrv = svi.find((x) => x.s.verzijaOd), dvije = svi.find((x) => x.druge.length === 2), bez = svi.find((x) => !x.druge.length);
const smjer = (s) => K.getProgram(K.placementsOf(s)[0].program).name;

async function otvori(page, id) {
  const greske = [];
  page.on('pageerror', (e) => greske.push(e.message));
  await page.route('**/*.supabase.co/**', (r) => r.abort());
  await page.addInitScript(() => { if (!localStorage.getItem('sokrat-ui-lang')) localStorage.setItem('sokrat-ui-lang', 'hr'); localStorage.setItem('sokrat-cookie-consent', 'denied'); });
  await page.goto('/');
  await page.waitForFunction(() => typeof navigateTo === 'function' && typeof AppState !== 'undefined' && AppState.nav.page);
  await page.evaluate((s) => navigateTo('lessons', { subject: s }), id);
  await expect(page.locator('#currentSubjectTitle')).toHaveText(K.getSubject(id).name);
  return greske;
}
const veze = (page) => page.locator('#predmetVerzije .mreza-verzija');

test('s hrvatskog predmeta na engleski i natrag', async ({ page }) => {
  const en = hrv.druge[0];
  const greske = await otvori(page, hrv.s.id);
  await expect(veze(page)).toHaveText([`Na engleskom: ${en.name}`]);
  expect((await veze(page).boundingBox()).height).toBeGreaterThan(43.9);   // 44 px; `boundingBox` zna vratiti 43.99998
  const adresa = await veze(page).getAttribute('href');
  await veze(page).click();
  await expect(page.locator('#currentSubjectTitle')).toHaveText(en.name);
  expect(new URL(page.url()).hash).toBe(adresa);     // poveznica radi i otvorena u novoj kartici
  await expect(page.locator('#lessonsGrid .lesson-card')).toHaveCount(en.lessons.length);
  await expect(veze(page).first()).toContainText('Na hrvatskom: ');
  await page.goBack();
  await expect(page.locator('#currentSubjectTitle')).toHaveText(hrv.s.name);
  await expect(veze(page)).toHaveCount(1);           // ponovno crtanje ne gomila poveznice
  expect(greske).toEqual([]);
});

test('dvije hrvatske verzije nose smjer i stanu na 320 px, u boji pločice', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const greske = await otvori(page, dvije.s.id);
  await expect(veze(page)).toHaveText(dvije.druge.map((d) => `Na hrvatskom: ${d.name} (${smjer(d)})`));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const boje = await page.evaluate(() => ['.lessons-intro', '#predmetVerzije .mreza-verzija'].map((s) => getComputedStyle(document.querySelector(s)).color));
  expect(boje[1]).toBe(boje[0]);                      // tinta pločice, ne ljubičasta marke
  await page.screenshot({ path: test.info().outputPath('predmet-320.png') });
  expect(greske).toEqual([]);
});

test('promjena jezika sučelja mijenja i tekst poveznice', async ({ page }) => {
  await otvori(page, hrv.s.id);
  await page.evaluate(() => setUiLang('en', true));
  await expect(veze(page)).toHaveText([`In English: ${hrv.druge[0].name}`]);
});

test('predmet bez druge verzije nema poveznice', async ({ page }) => {
  await otvori(page, bez.s.id);
  await expect(veze(page)).toHaveCount(0);
});
