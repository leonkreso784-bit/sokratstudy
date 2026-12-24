// Lige su od 24.12. skrivene u sučelju (prekidač `LIGE_UKLJUCENE`, js/igra.js): nema ulaza, stare adrese
// vode na izbor predmeta igre i ne zove se nijedan league RPC. Kad se prekidač vrati na `true`, ovi se
// testovi preskaču, a vraćaju se oni u `igra-lige.spec.js`. Obrnuta provjera: uz `true` privremeno makni
// prvi `test.skip` niže; svi moraju pasti.
//
// Supabase je lažni (kao u igra-lige.spec.js); svaki `game_` poziv se blokira i bilježi.
const { test, expect } = require('@playwright/test');
const { LIGE_UKLJUCENE } = require('./helpers/lige');

const SUPA = 'https://igraskrivene.supabase.co';
const LIGE_POZIV = /\/rpc\/game_(league_|my_leagues)/;

test.use({ reducedMotion: 'reduce', serviceWorkers: 'block' });
test.beforeEach(({}, testInfo) => {
  test.skip(LIGE_UKLJUCENE, 'Lige su uključene (LIGE_UKLJUCENE = true)');
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
});

/** `prijavljen`: sa spremljenom sesijom, inače gost. Vraća popis svih igra-poziva. */
async function pripremi(page, prijavljen) {
  const pozivi = [];
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  await page.route(/\/rest\/v1\/rpc\/game_/, (r) => { pozivi.push(r.request().url()); return r.abort(); });
  await page.route(SUPA + '/**', async (route) => {
    const r = route.request();
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (/\/rpc\/game_/.test(r.url())) { pozivi.push(r.url()); return route.abort(); }
    return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: '[]' });
  });
  const sad = Math.floor(Date.now() / 1000);
  const sesija = prijavljen ? {
    access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: sad + 3600, refresh_token: 'lazni-refresh',
    user: { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr' }
  } : null;
  await page.addInitScript(([url, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-igraskrivene-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
  }, [SUPA, sesija]);
  return pozivi;
}

const izbor = (page) => page.locator('#igraRoot .igra-fakultet').first();
const lige = (pozivi) => pozivi.filter((u) => LIGE_POZIV.test(u));

for (const prijavljen of [false, true]) {
  const tko = prijavljen ? 'prijavljen' : 'gost';

  test(tko + ': ni izbor igre ni „Moj napredak" nemaju ulaz u Lige', async ({ page }) => {
    const pozivi = await pripremi(page, prijavljen);
    await page.goto('/#/igra');
    await expect(izbor(page)).toBeVisible({ timeout: 30000 });
    // prijavljenom ulaz u napredak stiže tek kad se sesija razriješi: isti prolaz bi dodao i Lige
    if (prijavljen) await expect(page.locator('a.igra-napredak-ulaz')).toBeVisible({ timeout: 20000 });
    else await page.waitForTimeout(800);
    await expect(page.locator('.igra-lige-ulaz')).toHaveCount(0);

    await page.goto('about:blank');
    await page.goto('/#/igra/napredak');
    await expect(page.locator('#igraRoot .igra-napredak')).toBeVisible({ timeout: 30000 });
    await page.waitForTimeout(800);
    await expect(page.locator('.igra-lige-ulaz')).toHaveCount(0);
    expect(lige(pozivi)).toEqual([]);
  });

  for (const hash of ['#/igra/lige', '#/igra/liga', '#/igra/liga/ABC123']) {
    test(tko + ': stara adresa ' + hash + ' završava na izboru predmeta, bez league poziva', async ({ page }) => {
      const pozivi = await pripremi(page, prijavljen);
      await page.goto('/' + hash);
      await expect(izbor(page)).toBeVisible({ timeout: 30000 });
      await expect(page).toHaveURL(/#\/igra$/);
      await page.waitForTimeout(800);
      await expect(page.locator('.igra-lige, .igra-liga, .igra-lige-ulaz')).toHaveCount(0);
      expect(lige(pozivi)).toEqual([]);
    });
  }
}

test('promjena hasha na otvorenoj stranici i „natrag" ne otvaraju Lige', async ({ page }) => {
  const pozivi = await pripremi(page, true);
  await page.goto('/#/igra');
  await expect(izbor(page)).toBeVisible({ timeout: 30000 });
  await page.evaluate(() => { location.hash = '#/igra/liga/ABC123'; });
  await expect(page).toHaveURL(/#\/igra$/, { timeout: 20000 });
  await expect(izbor(page)).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/#\/igra$/);
  await expect(page.locator('.igra-lige, .igra-liga')).toHaveCount(0);
  expect(lige(pozivi)).toEqual([]);
});
