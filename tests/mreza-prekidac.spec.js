// MREŽA §8/3: što korisnik vidi kad je mreža zatvorena ili samo za čitanje, i prekidač u administraciji.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: supabase-js gađa LAŽNI projekt, a RPC-ovi su podmetnuti. Što se u kojem stanju
// stvarno smije mjeri `npm run test:mreza-prekidac` (baza).
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const ID = '11111111-1111-4111-8111-111111111111';
const KORISNIK = { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} };
const sesija = () => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r', user: KORISNIK });
const ZATVORENO = { status: 400, tijelo: { code: 'P0001', message: 'mreza_zatvorena: zajednice su privremeno zatvorene' } };
const SAMO_CITANJE = { status: 403, tijelo: { code: '42501', message: 'mreza_samo_citanje: objavljivanje je privremeno isključeno' } };

/** `odgovor(ime, args)` → { status, tijelo } ili ništa (tada `[]`). */
async function otvori(page, put, prijavljen, odgovor) {
  const st = { pozivi: [], errors: [] };
  page.on('pageerror', (e) => st.errors.push(e.message));
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request(), u = new URL(r.url());
    const json = (status, tijelo) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(tijelo) });
    if (u.pathname === '/auth/v1/user') return json(200, KORISNIK);
    const ime = u.pathname.replace(/^\/(rest\/v1\/rpc|functions\/v1)\//, '');
    const args = r.method() === 'POST' ? r.postDataJSON() || {} : {};
    st.pozivi.push({ ime, args });
    const o = odgovor(ime, args);
    return o ? json(o.status || 200, o.tijelo) : json(200, []);
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, prijavljen ? sesija() : null]);
  await page.goto(put);
  return st;
}
const predmet = (page) => page.evaluate(() => SOKRAT_CATALOG.subjects[0].id);
const idi = (page, hash) => page.evaluate((h) => { location.hash = h; }, hash);
const zvano = (st, ime) => st.pozivi.filter((p) => p.ime === ime);

test('zatvorena mreža: jasna poruka umjesto „provjeri vezu", bez ponavljanja; gradivo radi', async ({ page }) => {
  const st = await otvori(page, '/', false, (ime) => (/_(popis|citaj|javni)$/.test(ime) ? ZATVORENO : null));
  await page.waitForFunction(() => window.navigateTo && window.SOKRAT_CATALOG);
  const sid = await predmet(page);
  for (const [put, stranica] of [['#/zajednica/' + sid, 'zajednica'], ['#/zajednica/' + sid + '/' + ID, 'zajednica'], ['#/u/ana', 'profil-javni']]) {
    await idi(page, put);
    const p = page.locator('section.active .mreza-poruka').first();
    await expect(p.locator('h2'), put + ' (' + stranica + ')').toHaveText('Zajednice su privremeno zatvorene');
    await expect(p).toContainText('Gradivo, igra i tvoji materijali rade kao i inače.');
    await expect(p.locator('.cta-button.primary')).toHaveCount(0);
  }
  await page.evaluate((s) => navigateTo('lessons', { subject: s }), sid);
  await expect(page.locator('#lessonsGrid .lesson-card').first()).toBeVisible();
  expect(st.errors).toEqual([]);
});

test('zatvorena mreža: popis obavijesti kaže isto', async ({ page }) => {
  const st = await otvori(page, '/#/obavijesti', true, (ime) => (ime === 'obavijesti_popis' ? ZATVORENO : ime === 'obavijesti_broj' ? { tijelo: { novih: 2 } } : null));
  await expect(page.locator('#obavijestiRoot .mreza-poruka h2')).toHaveText('Zajednice su privremeno zatvorene');
  expect(zvano(st, 'obavijesti_vidjene')).toEqual([]);
  expect(st.errors).toEqual([]);
});

test('samo čitanje: komentar i „korisno" kažu da je objavljivanje isključeno, a upisani tekst ostaje', async ({ page }) => {
  let sid = null;
  const st = await otvori(page, '/', true, (ime) => {
    if (ime === 'objava_citaj') return { tijelo: { id: ID, predmet: sid, naslov: 'Objava', opis: null, autor: 'ana', stanje: 'ziva', verzija: 1, moja: false, ima_poveznice: false,
      brojke: { lekcija: 1, kartica: 1, pitanja: 0, dopuna: 0, blokova: 0 }, objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z',
      payload: { t: { name: 'T', flashcards: [{ question: 'q', answer: 'a' }] } } } };
    if (ime === 'objava_korisnost') return { tijelo: { korisno: 3, moj_glas: false, spremljeno: null } };
    if (ime === 'komentari_citaj') return { tijelo: { objava: ID, komentari: [] } };
    if (/profile_identity$/.test(ime)) return { tijelo: [{ handle: 'student' }] };
    if (ime === 'komentiraj' || ime === 'oznaci_korisno') return SAMO_CITANJE;
    return null;
  });
  await page.waitForFunction(() => window.navigateTo && window.SOKRAT_CATALOG && !!SokratAuth.getUser());
  sid = await predmet(page);
  await idi(page, '#/zajednica/' + sid + '/' + ID);
  await page.locator('.mreza-korisnost-glas button').first().click();
  await expect(page.locator('.mreza-korisno-poruka')).toHaveText('Objavljivanje je privremeno isključeno. Pokušaj kasnije.');
  expect(zvano(st, 'oznaci_korisno').length).toBe(1);
  const polje = page.locator('textarea[data-polje="novi"]');
  await polje.fill('Moj dugo pisani komentar', { timeout: 15000 });
  await page.locator('form:has(textarea[data-polje="novi"]) button[type="submit"]').click();
  await expect(page.locator('form:has(textarea[data-polje="novi"])')).toContainText('Objavljivanje je privremeno isključeno. Pokušaj kasnije.');
  await expect(polje).toHaveValue('Moj dugo pisani komentar');
  expect(zvano(st, 'komentiraj').length).toBe(1);
  expect(st.errors).toEqual([]);
});

test('administrator prebaci mrežu; odustajanje i isto stanje ne zovu bazu', async ({ page }) => {
  let sada = 'radi';
  const st = await otvori(page, '/editor.html?view=admin', true, (ime, a) => {
    if (ime === 'is_admin') return { tijelo: true };
    if (ime === 'admin_mreza_prekidac') { if (a.p_stanje) sada = a.p_stanje; return { tijelo: { stanje: sada, promijenjeno: null } }; }
    return null;
  });
  const izbor = page.locator('.mreza-prekidac select'), primijeni = page.locator('.mreza-prekidac-primijeni');
  const promjene = () => zvano(st, 'admin_mreza_prekidac').map((p) => p.args.p_stanje).filter(Boolean);
  await expect(izbor).toHaveValue('radi', { timeout: 30000 });
  await expect(izbor.locator('option')).toHaveText(['Radi', 'Samo čitanje', 'Zatvoreno']);
  await primijeni.click();
  await expect(page.locator('#confirmDialog .sokrat-confirm__ok')).toBeHidden();
  await izbor.selectOption('zatvoreno');
  await primijeni.click();
  await expect(page.locator('#confirmDialog')).toContainText('Prebaciti mrežu za sve na „Zatvoreno"?');
  await page.locator('#confirmDialog .sokrat-confirm__cancel').click();
  expect(promjene()).toEqual([]);
  await primijeni.click();
  await page.locator('#confirmDialog .sokrat-confirm__ok').click();
  await expect(page.locator('#toastMessage')).toHaveText('Stanje mreže je spremljeno.');
  await expect(izbor).toHaveValue('zatvoreno');
  expect(promjene()).toEqual(['zatvoreno']);
  expect(st.errors).toEqual([]);
});
