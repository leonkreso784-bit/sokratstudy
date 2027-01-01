// MREŽA M6 — CIJELI PUT na STAGINGU kroz pravo sučelje, na telefonu: dnevni izazov do kraja → „Objavi rezultat" →
// nadimak kad ga baza zatraži → objava u zajednici, koju zatim vidi gost. Nijedan RPC nije podmetnut (to radi
// `tests/mreza-rezultat.spec.js`; samu bazu mjeri `npm run test:mreza-rasprava`, grupa 18). Ovdje se mjeri SPOJ igre, mreže i baze.
//
// ⚠️ PIŠE u bazu → SAMO staging i traži `STAGING_SUPABASE_SERVICE_KEY`; bez njega se PRESKAČE. Račun je jednokratan i
//    briše se u `afterAll`, a pometenost se tvrdi.
const { test, expect } = require('@playwright/test');
const crypto = require('crypto');
const so = require('../scripts/lib/staging-oauth');

const IMA_STAGING = !!(so.BASE && so.ANON && so.SERVICE && so.ref() === 'czljmvigkgiajzjxtndq' && !so.jeProdukcija());
const PREDMET = 'te2';
const oznaka = crypto.randomBytes(4).toString('hex');
const NADIMAK = 'm6' + oznaka;
const KOMENTAR = 'ZZ M6 ' + oznaka + ' <img src=x onerror="window.__xss=1">';
let racun = null;

test.skip(!IMA_STAGING, 'traži STAGING_SUPABASE_URL/ANON/SERVICE_KEY (test piše u bazu)');

async function redci(put) {
  const r = await so.http(put, { headers: so.svcHeaders() });
  const d = await r.json();
  if (!Array.isArray(d)) throw new Error(put + ' → ' + r.status + ' ' + JSON.stringify(d));
  return d;
}

async function stranica(browser, baseURL, greske) {
  const context = await browser.newContext({ baseURL, storageState: { cookies: [], origins: [] },
    viewport: { width: 375, height: 667 }, hasTouch: true, reducedMotion: 'reduce' });
  await context.addInitScript((cfg) => {
    localStorage.setItem('sokrat-supabase-override', JSON.stringify(cfg));
    localStorage.setItem('sokrat-cookie-consent', 'denied');
    localStorage.setItem('sokrat-ui-lang', 'hr');
  }, { url: so.BASE, publishableKey: so.ANON });
  const page = await context.newPage();
  page.on('pageerror', (e) => greske.push(e.message));
  await page.goto('/');
  await page.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getClient(), null, { timeout: 25000 });
  return page;
}

test.afterAll(async () => {
  if (!racun) return;
  const h = { method: 'DELETE', headers: so.svcHeaders() };
  await so.http('/rest/v1/community_threads?author_id=eq.' + racun.id, h);
  await so.pometi();
  await so.http('/rest/v1/reserved_handles?handle=eq.' + NADIMAK, h);
  expect(await redci('/rest/v1/community_threads?author_id=eq.' + racun.id + '&select=id'), 'ostale objave').toEqual([]);
  expect(await redci('/rest/v1/game_runs?user_id=eq.' + racun.id + '&select=id'), 'ostale igre').toEqual([]);
  expect((await so.http('/auth/v1/admin/users/' + racun.id, { headers: so.svcHeaders() })).status, 'račun').toBe(404);
});

test('dnevni izazov do kraja → objavi rezultat → nadimak na licu mjesta → vidi ga gost', async ({ browser, baseURL }) => {
  test.setTimeout(150000);
  const greske = [];
  racun = await so.noviKorisnik({ prefiks: 'mreza-m6' });
  const page = await stranica(browser, baseURL, greske);
  expect(await page.evaluate(async (p) => {
    const r = await SokratAuth.getClient().auth.signInWithPassword(p);
    return r.error ? r.error.message : null;
  }, { email: racun.email, password: racun.password }), 'prijava').toBeNull();
  await page.waitForFunction(() => !!SokratAuth.getUser());

  // 1) igra do kraja: uvijek prva opcija; presudu i kraj daje server
  const start = page.waitForResponse((r) => r.url().includes('/rpc/game_start_run'), { timeout: 30000 });
  await page.evaluate((s) => { location.hash = '#/igra/' + s; }, PREDMET);
  expect((await (await start).json()).gost, 'izazov prijavljenog').toBe(false);
  let d = null;
  for (let k = 0; k < 40 && !(d && d.gotovo); k++) {
    await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
    const o = page.waitForResponse((r) => r.url().includes('/rpc/game_answer'));
    await page.locator('.igra-opcija').first().click();
    d = await (await o).json();
    await page.locator('.igra-ploca--odgovor .igra-gumb').click();
  }
  expect(d.gotovo, 'igra je došla do kraja').toBe(true);
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();

  // 2) objava: baza prvo traži nadimak, komentar pritom ostaje
  await page.locator('.igra-objavi-rezultat').click();
  const forma = page.locator('.mreza-rezultat-forma');
  await forma.locator('textarea').fill(KOMENTAR);
  await forma.locator('button[type="submit"]').click();
  const nadimak = forma.locator('input[type="text"]');
  await expect(nadimak).toBeFocused({ timeout: 15000 });
  await expect(forma.locator('textarea')).toHaveValue(KOMENTAR);
  await nadimak.fill(NADIMAK);
  const objava = page.waitForResponse((r) => r.url().includes('/rpc/rezultat_objavi') && r.status() === 200, { timeout: 20000 });
  await forma.locator('button[type="submit"]').click();
  const nova = await (await objava).json();
  await expect(page.locator('.mreza-rezultat-veza')).toBeFocused();

  // 3) brojke u objavi su serverove, a komentar je običan tekst
  const provjeri = async (p) => {
    const clanak = p.locator('#zajednicaRoot .mreza-clanak');
    await expect(clanak).toContainText(KOMENTAR, { timeout: 30000 });
    await expect(clanak).toContainText(NADIMAK);
    await expect(clanak).toContainText(d.km + ' km');
    expect(await p.evaluate(() => window.__xss), 'window.__xss').toBeUndefined();
    expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'stranica se ne širi').toBeLessThanOrEqual(0);
  };
  await page.locator('.mreza-rezultat-veza').click();
  await provjeri(page);
  const gost = await stranica(browser, baseURL, greske);
  await gost.evaluate((h) => { location.hash = h; }, '#/zajednica/' + PREDMET + '/rasprava/' + nova.id);
  await provjeri(gost);

  expect(greske, 'neuhvaćene greške').toEqual([]);
  await page.context().close();
  await gost.context().close();
});
