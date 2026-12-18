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
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  expect(await page.evaluate(() => localStorage.getItem('sokrat-ui-lang'))).toBe('it');
  // nacrt talijanskog (commit 2): naslovni gumb je na talijanskom, ne na engleskom
  await expect(page.locator('.door-study-t, [data-i18n="door.study.t"]').first()).toHaveText('Inizia a studiare');

  await page.reload();
  await page.waitForFunction(() => window.getUiLang);
  expect(await page.evaluate(() => window.getUiLang())).toBe('it');
  await expect(page.locator(GUMB + ' .lang-toggle-label')).toHaveText('IT');
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
});

test('izbornik: Deutsch se bira, preživi ponovno učitavanje i postavlja lang', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.removeItem('sokrat-ui-lang'));
  await page.reload();
  await page.waitForFunction(() => window.getUiLang);

  await odaberiJezik(page, GUMB, 'de');
  expect(await page.evaluate(() => window.getUiLang())).toBe('de');
  await expect(page.locator(GUMB + ' .lang-toggle-label')).toHaveText('DE');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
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

// ADR-050: it/de su LIJENI paketi (`js/i18n-it.js`, `js/i18n-de.js`) i biraju se samo izričito.
test.describe('lijeni paketi jezika (ADR-050)', () => {
  const paketZahtjevi = (page) => {
    const url = [];
    page.on('request', (r) => { if (/\/js\/i18n-(it|de)\.js/.test(r.url())) url.push(r.url()); });
    return url;
  };

  for (const [uredjaj, ime] of [['it-IT', 'talijanski'], ['de-DE', 'njemački']]) {
    test.describe(`uređaj ${ime}`, () => {
      test.use({ locale: uredjaj });
      test(`${ime} uređaj bez izbora → englesko sučelje i NIJEDAN paket se ne skida`, async ({ page }) => {
        const zahtjevi = paketZahtjevi(page);
        await page.goto('/');
        await page.waitForFunction(() => window.getUiLang);
        expect(await page.evaluate(() => window.getUiLang())).toBe('en');
        expect(await page.evaluate(() => document.documentElement.lang)).toBe('en');
        await expect(page.locator('[data-i18n="door.study.t"]').first()).toHaveText('Start studying');
        expect(zahtjevi, 'paket jezika na posjetiteljevu putu').toEqual([]);
      });
    });
  }

  test('paket stiže tek na izbor, nosi isti ?v= token kao i18n.js, i nakon reloada kreće sam', async ({ page }) => {
    const zahtjevi = paketZahtjevi(page);
    await page.goto('/');
    await page.evaluate(() => localStorage.removeItem('sokrat-ui-lang'));
    await page.reload();
    await page.waitForFunction(() => window.getUiLang);
    expect(zahtjevi).toEqual([]);
    const token = await page.evaluate(() => {
      const s = document.querySelector('script[src*="i18n.js"]');
      return s ? new URL(s.src).search : '';
    });
    await odaberiJezik(page, GUMB, 'de');
    await expect(page.locator('[data-i18n="door.study.t"]').first()).toHaveText('Jetzt lernen');
    expect(zahtjevi.length).toBe(1);
    expect(zahtjevi[0]).toMatch(/i18n-de\.js/);
    if (token) expect(zahtjevi[0]).toContain(token);
    await page.reload();
    await expect(page.locator('[data-i18n="door.study.t"]').first()).toHaveText('Jetzt lernen');
  });

  test('paket ne stigne (offline) → sučelje ostaje englesko, izbor ostaje spremljen, bez petlje', async ({ page }) => {
    let pokusaja = 0;
    await page.route('**/js/i18n-it.js*', (route) => { pokusaja++; route.abort(); });
    await page.goto('/');
    await page.waitForFunction(() => window.getUiLang);
    await odaberiJezik(page, GUMB, 'it');
    await expect(page.locator(GUMB + ' .lang-toggle-label')).toHaveText('IT');
    await expect(page.locator('[data-i18n="door.study.t"]').first()).toHaveText('Start studying');
    await page.waitForTimeout(500);
    await page.evaluate(() => window.applyTranslations());
    await page.waitForTimeout(300);
    expect(pokusaja, 'jedan pokušaj, ne petlja').toBe(1);
    expect(await page.evaluate(() => localStorage.getItem('sokrat-ui-lang'))).toBe('it');
  });
  test('<html lang> ne laže: spremljeni it + blokiran paket → lang=en; paket stigne → lang=it', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('sokrat-ui-lang', 'it'));
    let pusti;
    const vrata = new Promise((r) => { pusti = r; });
    await page.route('**/js/i18n-it.js*', async (route) => { await vrata; route.continue(); });
    // ⚠️ `commit`, ne `load`: zadržan async paket drži `load` događaj pa bi goto čekao zauvijek
    await page.goto('/', { waitUntil: 'commit' });
    await page.waitForFunction(() => window.getUiLang);
    // paket je zadržan: tekst je engleski, pa i lang mora biti engleski; data-ui-lang nosi izbor
    await expect(page.locator('html')).toHaveAttribute('data-ui-lang', 'it');
    expect(await page.evaluate(() => document.documentElement.lang)).toBe('en');
    await expect(page.locator('[data-i18n="door.study.t"]').first()).toHaveText('Start studying');
    pusti();
    await expect(page.locator('[data-i18n="door.study.t"]').first()).toHaveText('Inizia a studiare');
    await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  });

  test('<html lang> ostaje en kad paket ne stigne (route abort)', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('sokrat-ui-lang', 'it'));
    await page.route('**/js/i18n-it.js*', (route) => route.abort());
    await page.goto('/');
    await page.waitForFunction(() => window.getUiLang);
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => document.documentElement.lang)).toBe('en');
    expect(await page.evaluate(() => document.documentElement.getAttribute('data-ui-lang'))).toBe('it');
  });
});

// Rokovi i izbor u igri crtaju tekst JS-om, pa ih `applyTranslations()` ne dohvaća: slušaju `sokrat:lang`.
for (const [ime, adresa, mjesto, en, it, hr] of [
  ['rokovi', '/#/rokovi', '#rokoviRoot .rokovi-h2', 'Sign in to see your deadlines', 'rokovi.signin.t', 'Prijavi se da vidiš svoje rokove'],
  ['igra', '/#/igra', '#igraRoot .igra-korak-naslov', 'Which faculty do you study at?', 'igra.stepFaculty', null],
]) {
  test('sokrat:lang: ' + ime + ' se precrta kad paket stigne NAKON crtanja i na promjenu jezika', async ({ page }) => {
    let pusti;
    const brana = new Promise((r) => { pusti = r; });
    await page.route('**/js/i18n-it.js*', async (route) => { await brana; await route.continue(); });
    await page.addInitScript(() => { if (!localStorage.getItem('sokrat-ui-lang')) localStorage.setItem('sokrat-ui-lang', 'it'); });
    await page.goto(adresa, { waitUntil: 'commit' });
    await expect(page.locator(mjesto)).toHaveText(en, { timeout: 20000 });   // paket još visi → engleski
    pusti();
    await expect(page.locator('html')).toHaveAttribute('lang', 'it');
    const ocekivano = await page.evaluate((k) => window.t(k), it);
    expect(ocekivano).not.toBe(en);
    await expect(page.locator(mjesto)).toHaveText(ocekivano);

    await page.evaluate(() => window.setUiLang('hr', true));
    await expect(page.locator(mjesto)).toHaveText(hr || (await page.evaluate((k) => window.t(k), it)));
    await expect(page.locator(mjesto)).not.toHaveText(ocekivano);
  });
}
