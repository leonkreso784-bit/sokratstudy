// NAVIGACIJA — putovi kroz `navigateTo`/`switchSection`/vitrinu koje do 25.12.2026. nije izvršio NIJEDAN spec.
//
// Našlo ih je mjerenje V8 pokrivenosti prije razbijanja `js/navigation.js` (ne čitanje): tražilica i filtar
// programa na naslovnici, „About us" u podnožju, dodir donjeg taba u lekciji i pad paketa. Napisani su nad
// STARIM kodom, pa razbijanje mjere istom mjerom prije i poslije.
const { test, expect } = require('@playwright/test');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'ponašanje ne ovisi o širini → vrti se jednom');
});

const KARTICE = '#landingSubjects .landing-subject-card:not(.landing-subject-card--make)';
const PLUS = '#landingSubjects .landing-subject-card--make';

async function naslovnica(page) {
  await page.goto('/');
  await expect(page.locator(KARTICE).first()).toBeAttached();
}

const idevi = (page) => page.$$eval(KARTICE, (e) => e.map((x) => x.dataset.landingSubject));

async function otvoriLekciju(page, predmet) {
  await page.evaluate((s) => window.navigateTo('study', { subject: s, lesson: SokratCatalog.getSubject(s).lessons[0].id }), predmet);
  // ⚠️ `#home.active` NIJE dokaz: klasa stoji već u markupu. Dodir prije kraja učitavanja poništi završni
  // `switchSection('home')` iz `initStudyPage`, pa bi test pod opterećenjem padao iz utrke.
  await page.waitForFunction(() => ucitanaLekcija !== null, null, { timeout: 20000 });
}

test('tražilica kataloga: sužava na pogotke, broji ih, prazan ishod to i kaže', async ({ page }) => {
  await naslovnica(page);
  const svi = await idevi(page);
  const ocekivano = await page.evaluate((ids) => ids.filter((id) => {
    const s = SokratCatalog.getSubject(id);
    return [s.name, s.shortName, s.description].filter(Boolean).join(' ').toLowerCase().includes('account');
  }), svi);
  expect(ocekivano.length, 'upit ne razlikuje ništa — test bi bio bezvrijedan').toBeGreaterThan(0);
  expect(ocekivano.length).toBeLessThan(svi.length);

  await page.locator('#catalogSearch').fill('ACCOUNT');           // velika slova: pretraga ih ne razlikuje
  expect((await idevi(page)).sort()).toEqual(ocekivano.sort());
  await expect(page.locator('#catalogCount')).toContainText(String(ocekivano.length));
  await expect(page.locator(PLUS), '＋ pločica ne smije stajati uz filtrirane pogotke').toHaveCount(0);

  await page.locator('#catalogSearch').fill('zzqx-nema');
  await expect(page.locator(KARTICE)).toHaveCount(0);
  await expect(page.locator('#catalogCount')).toHaveText('No subject matches that.');

  await page.locator('#catalogSearch').fill('');
  expect(await idevi(page)).toEqual(svi);
  await expect(page.locator(PLUS)).toHaveCount(1);
});

test('filtar programa: pokazuje predmete baš tog programa, a „All" vraća sve', async ({ page }) => {
  await naslovnica(page);
  const svi = await idevi(page);
  const gumbi = page.locator('#catalogPrograms [data-program]:not([data-program=""])');
  const program = await gumbi.last().getAttribute('data-program');
  const njegovi = await page.evaluate((p) => SokratCatalog.subjectsOf(p).map((s) => s.id), program);
  expect(njegovi.length).toBeLessThan(svi.length);

  await gumbi.last().click();
  expect((await idevi(page)).sort()).toEqual(njegovi.sort());
  await expect(page.locator('#catalogPrograms [aria-pressed="true"]')).toHaveAttribute('data-program', program);

  await page.locator('#catalogPrograms [data-program=""]').click();
  expect(await idevi(page)).toEqual(svi);
});

test('„About us" u podnožju (data-action) otvara stranicu i upisuje adresu', async ({ page }) => {
  await naslovnica(page);
  await page.locator('.landing-footer [data-action="showAboutUs"]').click();
  await expect(page.locator('#about-page')).toHaveClass(/active/);
  await expect(page).toHaveURL(/#\/about$/);
});

test('dodir donjeg taba u lekciji: panel, oznaka u obje trake i adresa', async ({ page }) => {
  await naslovnica(page);
  await otvoriLekciju(page, 'geography');
  await expect(page.locator('#home')).toHaveClass(/active/);

  const tab = (s) => page.locator('.study-mobile-nav .mobile-nav-btn[data-section="' + s + '"]');
  for (const mod of ['learn', 'quiz']) {
    await tab(mod).click();
    await expect(page.locator('#' + mod)).toHaveClass(/active/);
    await expect(page.locator('.study-page .section.active')).toHaveCount(1);
    await expect(page.locator('.study-mobile-nav .mobile-nav-btn.active')).toHaveCount(1);
    await expect(tab(mod)).toHaveClass(/active/);
    await expect(page.locator('.study-nav-btn[data-section="' + mod + '"]')).toHaveClass(/active/);
    await expect(page).toHaveURL(new RegExp('#/subject/geography/[^/]+/' + mod + '$'));
  }
});

test('paket koji ne stigne: poruka korisniku, a sljedeći pokušaj uspije', async ({ page }) => {
  await naslovnica(page);
  await otvoriLekciju(page, 'geography');
  await expect(page.locator('#home')).toHaveClass(/active/);

  const poruka = page.locator('sokrat-toast', { hasText: 'Could not load this subject' });
  await page.route('**/js/blind-map.js*', (r) => r.abort());
  await page.evaluate(() => window.switchSection('blind-map'));
  await expect(poruka).toBeVisible();
  expect(await page.evaluate(() => typeof initBlindMap)).toBe('undefined');

  await page.unroute('**/js/blind-map.js*');
  await page.evaluate(() => window.switchSection('blind-map'));
  await page.waitForFunction(() => typeof initBlindMap === 'function', null, { timeout: 10000 });
});

test('BUG-063: jedan dodir donjeg taba = jedno prebacivanje, i nakon više otvorenih lekcija', async ({ page }) => {
  await naslovnica(page);
  for (const predmet of ['geography', 'accounting', 'geography']) {
    await page.evaluate(() => window.navigateTo('landing'));
    await otvoriLekciju(page, predmet);
  }
  await page.evaluate(() => {
    window.__ucenje = [];
    window.SokratMetrika = { dogadaj: (ime, p) => { if (ime === 'ucenje') window.__ucenje.push(p.nacin); } };
  });
  await page.locator('.study-mobile-nav .mobile-nav-btn[data-section="learn"]').click();
  await page.locator('.study-mobile-nav .mobile-nav-btn[data-section="quiz"]').click();
  expect(await page.evaluate(() => window.__ucenje)).toEqual(['learn', 'quiz']);
});
