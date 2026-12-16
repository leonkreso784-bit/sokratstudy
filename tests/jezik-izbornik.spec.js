// Izbornik jezika sučelja (issue #65): gumb u traci otvara izbornik s hr / en / it / de umjesto da
// prebacuje HR ↔ EN. Mjeri: izbor preživi ponovno učitavanje, ključ bez talijanskog nikad ne
// ostaje prazan (pada na engleski), tipkovnica i čitač ekrana (ARIA), dodirne mete i 320 px.
const { test, expect } = require('@playwright/test');
const { odaberiJezik } = require('./helpers/jezik');

const GUMB = '.topbar .topbar-lang';

test('izbornik: Italiano se bira, preživi ponovno učitavanje i postavlja lang', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.removeItem('sokrat-ui-lang'));
  await page.reload();
  await page.waitForFunction(() => window.getUiLang);

  await odaberiJezik(page, GUMB, 'it');
  expect(await page.evaluate(() => window.getUiLang())).toBe('it');
  await expect(page.locator(GUMB + ' .lang-toggle-label')).toHaveText('IT');
  expect(await page.evaluate(() => document.documentElement.lang)).toBe('it');
  expect(await page.evaluate(() => localStorage.getItem('sokrat-ui-lang'))).toBe('it');
  // nacrt talijanskog (commit 2): naslovni gumb je na talijanskom, ne na engleskom
  await expect(page.locator('.door-study-t, [data-i18n="door.study.t"]').first()).toHaveText('Inizia a studiare');

  await page.reload();
  await page.waitForFunction(() => window.getUiLang);
  expect(await page.evaluate(() => window.getUiLang())).toBe('it');
  await expect(page.locator(GUMB + ' .lang-toggle-label')).toHaveText('IT');
  expect(await page.evaluate(() => document.documentElement.lang)).toBe('it');
});

test('izbornik: Deutsch se bira, preživi ponovno učitavanje i postavlja lang', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.removeItem('sokrat-ui-lang'));
  await page.reload();
  await page.waitForFunction(() => window.getUiLang);

  await odaberiJezik(page, GUMB, 'de');
  expect(await page.evaluate(() => window.getUiLang())).toBe('de');
  await expect(page.locator(GUMB + ' .lang-toggle-label')).toHaveText('DE');
  expect(await page.evaluate(() => document.documentElement.lang)).toBe('de');
  expect(await page.evaluate(() => localStorage.getItem('sokrat-ui-lang'))).toBe('de');
  await expect(page.locator('.door-study-t, [data-i18n="door.study.t"]').first()).toHaveText('Jetzt lernen');

  await page.reload();
  await page.waitForFunction(() => window.getUiLang);
  expect(await page.evaluate(() => window.getUiLang())).toBe('de');
  await expect(page.locator(GUMB + ' .lang-toggle-label')).toHaveText('DE');
});

test('izbornik: ključ bez talijanskog pokazuje engleski, nikad prazno', async ({ page }) => {
  // Probni ključevi se ubacuju u rječnik samo u ovom testu (pravi ključevi imaju „it").
  await page.route('**/js/i18n.js*', async (route) => {
    const res = await route.fetch();
    const tijelo = (await res.text()).replace('const DICT = {',
      "const DICT = {\n 'probni.bezIt': { en: 'English only', hr: 'Samo hrvatski' },\n 'probni.praznoIt': { en: 'Fallback', hr: 'Rezerva', it: '' },\n");
    await route.fulfill({ response: res, body: tijelo });
  });
  await page.goto('/');
  await page.waitForFunction(() => window.getUiLang);
  await page.evaluate(() => {
    const a = document.createElement('p'); a.id = 'probaA'; a.setAttribute('data-i18n', 'probni.bezIt');
    const b = document.createElement('p'); b.id = 'probaB'; b.setAttribute('data-i18n', 'probni.praznoIt');
    document.body.append(a, b);
  });
  await odaberiJezik(page, GUMB, 'it');
  await page.evaluate(() => window.applyTranslations());
  await expect(page.locator('#probaA')).toHaveText('English only');
  await expect(page.locator('#probaB')).toHaveText('Fallback');
  await odaberiJezik(page, GUMB, 'hr');
  await expect(page.locator('#probaA')).toHaveText('Samo hrvatski');
});

test('izbornik: ARIA, tipkovnica i Esc vraća fokus', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.getUiLang);
  const gumb = page.locator(GUMB);
  await expect(gumb).toHaveAttribute('aria-haspopup', 'menu');
  await expect(gumb).toHaveAttribute('aria-expanded', 'false');

  await gumb.focus();
  await page.keyboard.press('ArrowDown');
  await expect(gumb).toHaveAttribute('aria-expanded', 'true');
  const izbornik = page.getByRole('menu');
  await expect(izbornik).toBeVisible();
  const stavke = izbornik.getByRole('menuitemradio');
  await expect(stavke).toHaveCount(4);
  // fokus je na izabranoj stavci, a aria-checked je točan
  await expect(izbornik.locator('[aria-checked="true"]')).toHaveCount(1);
  await expect(izbornik.locator('[aria-checked="true"]')).toBeFocused();
  // lang na stavci = jezik njezina imena
  await expect(izbornik.locator('[data-lang="it"]')).toHaveAttribute('lang', 'it');
  await expect(izbornik.locator('[data-lang="de"]')).toHaveAttribute('lang', 'de');

  await page.keyboard.press('End');
  await expect(izbornik.locator('[data-lang="de"]')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(izbornik.locator('[data-lang="hr"]')).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(izbornik).toBeHidden();
  await expect(gumb).toBeFocused();
  await expect(gumb).toHaveAttribute('aria-expanded', 'false');

  // Enter na stavci bira jezik
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await expect(izbornik).toBeHidden();
  expect(await page.evaluate(() => window.getUiLang())).toBe('de');
  await expect(gumb).toBeFocused();
});

test('izbornik: dodirne mete ≥ 44 px i staje u 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  await page.waitForFunction(() => window.getUiLang);
  await page.locator(GUMB).click();
  const kutije = await page.locator('.lang-menu-item').evaluateAll((els) =>
    els.map((e) => { const r = e.getBoundingClientRect(); return { w: r.width, h: r.height }; }));
  expect(kutije.length).toBe(4);
  for (const k of kutije) expect(k.h, 'visina stavke').toBeGreaterThanOrEqual(44);
  const m = await page.locator('.lang-menu').boundingBox();
  expect(m.x).toBeGreaterThanOrEqual(0);
  expect(m.x + m.width).toBeLessThanOrEqual(320);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
});

test('stari alias: window.toggleUiLang() i dalje prebacuje HR ↔ EN', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.getUiLang);
  await page.evaluate(() => window.setUiLang('en', true));
  await page.evaluate(() => window.toggleUiLang());
  expect(await page.evaluate(() => window.getUiLang())).toBe('hr');
  await page.evaluate(() => window.toggleUiLang());
  expect(await page.evaluate(() => window.getUiLang())).toBe('en');
});
