// MREŽA M2 (2/5): prijava objave.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: supabase-js se preusmjeri na LAŽNI projekt (kao `mreza.spec.js`).
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const ID = '11111111-1111-4111-8111-111111111111';
const KORISNIK = { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} };
const sesija = () => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r', user: KORISNIK });

/** `o.prijavi(args)` vraća { status?, tijelo }. */
async function pripremi(page, o = {}) {
  const st = { prijave: [], errors: [] };
  page.on('pageerror', (e) => st.errors.push(e.message));
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    const json = (status, tijelo) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(tijelo) });
    if (u.pathname === '/rest/v1/rpc/objava_citaj') {
      return json(200, {
        id: ID, predmet: st.sid, naslov: 'Naslov objave', opis: 'Opis', autor: 'ana', verzija: 1,
        objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', moja: !!o.moja,
        brojke: { kartica: 1 }, stanje: 'ziva', payload: { tema: { name: 'T', flashcards: [{ question: 'q', answer: 'a' }] } }
      });
    }
    if (u.pathname === '/rest/v1/rpc/prijavi_objavu') {
      const args = r.postDataJSON();
      st.prijave.push(args);
      const odg = o.prijavi ? o.prijavi(args) : { tijelo: { ok: true, nova: true } };
      return json(odg.status || 200, odg.tijelo);
    }
    if (u.pathname === '/auth/v1/user') return json(200, KORISNIK);
    return json(200, []);
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, o.gost ? null : sesija()]);
  await page.goto('/');
  await page.waitForFunction(() => window.SokratLoad && window.navigateTo && window.SOKRAT_CATALOG);
  st.sid = await page.evaluate(() => SOKRAT_CATALOG.subjects[0].id);
  if (!o.gost) await page.waitForFunction(() => !!SokratAuth.getUser());
  await page.evaluate((h) => { location.hash = h; }, '#/zajednica/' + st.sid + '/' + ID);
  await expect(page.locator('#zajednica-page h1')).toHaveText('Naslov objave');
  return st;
}

const gumb = (page) => page.locator('#zajednica-page .mreza-prijavi');
const modal = (page) => page.locator('#prijavaModal');
const stanje = (page) => page.locator('#prijavaModal .auth-modal__status');
const otvori = async (page) => { await gumb(page).click(); await expect(modal(page)).toHaveClass(/is-open/); };

test.describe('prijava objave', () => {
  test('svaki razlog ide u RPC; napomena se obreže, prazna je null', async ({ page }) => {
    const st = await pripremi(page);
    const razlozi = ['autorska_prava', 'netocno', 'spam', 'uvredljivo', 'ostalo'];
    await page.evaluate(() => { window.__ga = []; window.SokratMetrika = { dogadaj: (i, p) => window.__ga.push([i, p]) }; });
    for (let i = 0; i < razlozi.length; i++) {
      await otvori(page);
      await page.locator('#prijavaRazlog').selectOption(razlozi[i]);
      await page.locator('#prijavaNapomena').fill(i === 0 ? '  zbog ovoga  ' : '');
      await modal(page).locator('button[type="submit"]').click();
      await expect(stanje(page)).toHaveText('Prijava je poslana. Hvala.');
      await expect(modal(page).locator('form')).toBeHidden();
      await modal(page).locator('.auth-modal__close').click();
      await expect(modal(page)).not.toHaveClass(/is-open/);
    }
    expect(st.prijave).toEqual(razlozi.map((r, i) => ({ p_id: ID, p_razlog: r, p_napomena: i === 0 ? 'zbog ovoga' : null })));
    await expect(page.locator('#prijavaNapomena')).toHaveAttribute('maxlength', '300');
    // GA4: samo razlog, bez id-a objave i korisnika
    expect(await page.evaluate(() => window.__ga)).toEqual(razlozi.map((r) => ['mreza_prijava', { razlog: r }]));
    expect(st.errors).toEqual([]);
  });

  test('bez razloga nema poziva', async ({ page }) => {
    const st = await pripremi(page);
    await otvori(page);
    await modal(page).locator('button[type="submit"]').click();
    await expect(stanje(page)).toHaveText('Izaberi razlog.');
    expect(st.prijave).toEqual([]);
  });

  test('nova:false nije greška nego „već si prijavio"', async ({ page }) => {
    await pripremi(page, { prijavi: () => ({ tijelo: { ok: true, nova: false } }) });
    await otvori(page);
    await page.locator('#prijavaRazlog').selectOption('spam');
    await modal(page).locator('button[type="submit"]').click();
    await expect(stanje(page)).toHaveText('Ovaj materijal već si prijavio.');
    await expect(stanje(page)).not.toHaveClass(/is-error/);
  });

  test('svaka imenovana greška ima svoju rečenicu i obrazac ostaje', async ({ page }) => {
    const slucajevi = [
      ['22023', 'prijava_razlog', 'Izaberi razlog.'],
      ['22023', 'prijava_napomena: najviše 300 znakova', 'Napomena smije imati najviše 300 znakova.'],
      ['22023', 'prijava_vlastita: svoju objavu povuci', 'Svoj materijal ne možeš prijaviti. Možeš ga povući.'],
      ['53400', 'prijava_limit: najviše 20 prijava u 24 sata', 'Dosegnuo si 20 prijava u 24 sata. Pokušaj sutra.'],
      ['P0002', 'objava_nema', 'Ovaj materijal nije dostupan.'],
      ['42501', 'auth_required', 'Prijavi se u aplikaciju da bi prijavio materijal.'],
      ['XX000', 'nesto drugo', 'Prijava nije poslana. Pokušaj ponovno.']
    ];
    let n = 0;
    const st = await pripremi(page, { prijavi: () => ({ status: 400, tijelo: { code: slucajevi[n][0], message: slucajevi[n][1] } }) });
    await otvori(page);
    await page.locator('#prijavaRazlog').selectOption('ostalo');
    for (n = 0; n < slucajevi.length; n++) {
      await modal(page).locator('button[type="submit"]').click();
      await expect(stanje(page)).toHaveText(slucajevi[n][2]);
      await expect(stanje(page)).toHaveClass(/is-error/);
      await expect(modal(page).locator('button[type="submit"]')).toBeEnabled();
    }
    expect(st.prijave).toHaveLength(slucajevi.length);
    expect(st.errors).toEqual([]);
  });

  test('gost: gumb otvara postojeću prijavu u aplikaciju, bez dijaloga i bez poziva', async ({ page }) => {
    const st = await pripremi(page, { gost: true });
    await page.waitForFunction(() => !!SokratAuth.getClient());
    await gumb(page).click();
    await expect(page.locator('#authModal')).toHaveClass(/is-open/);
    await expect(page.locator('#prijavaModal')).toHaveCount(0);
    expect(st.prijave).toEqual([]);
  });

  test('vlastita objava nema gumb', async ({ page }) => {
    await pripremi(page, { moja: true });
    await expect(page.locator('#zajednica-page a[data-mod="flashcards"]')).toBeVisible();
    await expect(gumb(page)).toHaveCount(0);
  });

  test('320 px: dijalog stane u ekran; promjena adrese ga zatvara', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    const st = await pripremi(page);
    await otvori(page);
    const k = await modal(page).locator('.auth-modal__card').boundingBox();
    expect(k.x).toBeGreaterThanOrEqual(0);
    expect(k.x + k.width).toBeLessThanOrEqual(320);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.evaluate((h) => { location.hash = h; }, '#/zajednica/' + st.sid);
    await expect(modal(page)).not.toHaveClass(/is-open/);
  });
});
