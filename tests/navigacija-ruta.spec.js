// NAVIGACIJA — adresa osobnog materijala čeka mrežu prije nego se otvori (`applyRoute` → `isSubjectOpenable`).
// Tko u međuvremenu ode drugamo, ne smije biti vraćen niti mu adresa smije biti obrisana.
const { test, expect } = require('@playwright/test');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'ponašanje ne ovisi o širini → vrti se jednom');
});

const A = 'node:11111111-1111-4111-8111-111111111111', B = 'node:22222222-2222-4222-8222-222222222222';

/** Vlasnik materijala odgovara tek kad test pusti; `__cekaju` su zahtjevi redom kojim su stigli. */
async function materijaliKojiKasne(page) {
  await page.goto('/');
  await expect(page.locator('#landingSubjects .landing-subject-card').first()).toBeAttached();
  await page.evaluate(async () => {
    await SokratLoad.paket('materials');
    window.__cekaju = [];
    window.SokratMaterials.ensureRegistered = () => new Promise((r) => window.__cekaju.push(r));
    window.SokratMaterials.loadNodeContent = async () => ({});
  });
}
const trazi = async (page, id, koliko) => {
  // Lekcija, ne sam materijal: adresa bez lekcije namjerno vodi na policu (`navigateTo`, K2a).
  await page.evaluate((i) => { location.hash = routeFor('study', { subject: i, lesson: 'sve' }); }, id);
  // jedna izmjena adrese okida i `popstate` i `hashchange`, pa zahtjeva bude i više od jednog
  await page.waitForFunction((n) => window.__cekaju.length > n, koliko || 0);
};
const pusti = (page, ids) => page.evaluate(async (popis) => {
  for (const id of popis) subjectDataMap[id] = { id, name: 'Materijal ' + id.slice(5, 6), _node: true, _nodeId: id.slice(5), lessons: [{ id: 'sve', name: 'Sve' }] };
  window.__cekaju.forEach((r) => r());
  await new Promise((r) => setTimeout(r, 200));
}, ids);

test('kontrola: tko ostane, dočeka svoj materijal', async ({ page }) => {
  await materijaliKojiKasne(page);
  await trazi(page, A);
  await pusti(page, [A]);
  expect(await page.evaluate(() => [AppState.nav.page, AppState.nav.subject])).toEqual(['study', A]);
});

test('tko u međuvremenu ode drugamo, ostaje ondje', async ({ page }) => {
  await materijaliKojiKasne(page);
  await trazi(page, A);
  await page.evaluate(() => window.navigateTo('browse'));
  await pusti(page, [A]);
  await expect(page.locator('#browse-page')).toHaveClass(/active/);
  await expect(page).toHaveURL(/#\/subjects$/);
});

test('materijal koji ne postoji ne briše adresu stranice na koju je korisnik otišao', async ({ page }) => {
  await materijaliKojiKasne(page);
  await trazi(page, A);
  await page.evaluate(() => window.navigateTo('browse'));
  await pusti(page, []);
  await expect(page.locator('#browse-page')).toHaveClass(/active/);
  await expect(page).toHaveURL(/#\/subjects$/);
});

test('dvije adrese zaredom: otvara se zadnja, i kad prva stigne poslije nje', async ({ page }) => {
  await materijaliKojiKasne(page);
  await trazi(page, A);
  const prvih = await page.evaluate(() => window.__cekaju.length);
  await trazi(page, B, prvih);
  await page.evaluate((n) => { window.__cekaju = window.__cekaju.slice(n).concat(window.__cekaju.slice(0, n)); }, prvih);
  await pusti(page, [A, B]);
  expect(await page.evaluate(() => [AppState.nav.page, AppState.nav.subject])).toEqual(['study', B]);
  await expect(page).toHaveURL(new RegExp(encodeURIComponent(B)));
});
