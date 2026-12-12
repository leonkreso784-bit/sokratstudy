// BUG-060 — obnova zadnje pozicije NE SMIJE pregaziti ono što je korisnik u međuvremenu otvorio.
//
// `restoreLastPosition()` je asinkrona: za osobni materijal (`node:…`) čeka paket `materials` i
// registraciju iz baze — na sporoj mreži sekundama. Do BUG-060 je poslije čekanja navigirala
// BEZUVJETNO, pa je korisnik koji je u tom razmaku nešto dodirnuo bio odbačen na zadnji
// materijal. Authed brana je to pokazala obrnuto: čišćenje u `profile-shelf ①` učita `/`, ode
// na profil, a obnova ga sekundu kasnije odvede na učenje — i `finally` padne preko prave greške.
//
// Mjeri se bez prijave i bez stagingsa: `my-materials.js` se podmeće stubom čija registracija
// kasni 1,5 s, a onda materijal STVARNO postane otvoriv. Bez popravka stranica završi na učenju.
const { test, expect } = require('@playwright/test');

const STUB = `window.SokratMaterials = {
  ensureRegistered: function () {
    return new Promise(function (r) {
      setTimeout(function () { subjectDataMap['node:bug060'] = subjectDataMap['accounting']; r(true); }, 1500);
    });
  }
};`;

async function pripremi(page) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-last-position', JSON.stringify({
        page: 'study', subject: 'node:bug060', lesson: 'first-midterm', section: 'home', category: 'all', timestamp: Date.now()
      }));
    } catch (e) { /* privatni mod */ }
  });
  await page.route('**/js/my-materials.js*', (r) => r.fulfill({ status: 200, contentType: 'application/javascript', body: STUB }));
}

test('korisnikov odlazak dok obnova čeka mrežu POBJEĐUJE spremljenu poziciju', async ({ page }) => {
  await pripremi(page);
  await page.goto('/');
  await page.waitForFunction(() => typeof window.navigateTo === 'function');
  await page.evaluate(() => navigateTo('about'));
  // Obnova se razriješi nakon 1,5 s — pričekaj da sigurno prođe.
  await page.waitForFunction(() => !!subjectDataMap['node:bug060'], null, { timeout: 10000 });
  await page.waitForTimeout(500);
  await expect(page.locator('#about-page')).toHaveClass(/active/);
  await expect(page.locator('#study-page')).not.toHaveClass(/active/);
});

test('bez korisnikove navigacije obnova i dalje vraća na zadnji materijal', async ({ page }) => {
  await pripremi(page);
  await page.goto('/');
  await expect(page.locator('#study-page')).toHaveClass(/active/, { timeout: 10000 });
});
