// MREŽA §8/6: gost krene na prijavu Googleom ili mailom i vrati se na stranicu s koje je otišao.
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU ni na Google: lažni Supabase iz `helpers/mreza-lazni.js`, Googleova stranica je podmetnuta.
const { test, expect } = require('@playwright/test');
const { ID, TEMA, KORISNIK, pripremi, idi } = require('./helpers/mreza-lazni');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

const modal = (page) => page.locator('#authModal');
const pamti = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('sokrat-povratak') || 'null'));
const prijavljen = (page) => expect.poll(() => page.evaluate(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getUser())).toBe(true);
const TOKENI = '#access_token=e30.e30.e30&expires_in=3600&refresh_token=r&token_type=bearer&type=';

async function gost(page) {
  const st = await pripremi(page, { gost: true });
  await page.route('**/auth/v1/token**', (r) => r.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r', user: KORISNIK }) }));
  await page.route('https://accounts.google.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<title>Google</title>' }));
  await page.route('https://api.pwnedpasswords.com/**', (r) => r.fulfill({ status: 200, body: '' }));
  return st;
}
async function naGoogle(page) {
  await expect(modal(page)).toHaveAttribute('aria-hidden', 'false');
  await page.locator('#authGoogleBtn').click();
  await expect(page).toHaveTitle('Google');
}

// Svaki ulaz u prijavu koji gost vidi u zajednici; nijedan ne pamti ništa sam.
const ULAZI = [
  ['komentar pod raspravom', (s) => '#/zajednica/' + s + '/rasprava/' + TEMA, '#zajednica-page .mreza-prijava-gumb'],
  ['komentar pod objavom', (s) => '#/zajednica/' + s + '/' + ID, '#zajednica-page .mreza-prijava-gumb'],
  ['korisno i spremanje', (s) => '#/zajednica/' + s + '/' + ID, '.mreza-korisno-prijava button, button.mreza-korisno-prijava'],
  ['prati predmet', (s) => '#/zajednica/' + s, '#zajednica-page .mreza-prati__gumb'],
  ['obavijesti', () => '#/obavijesti', '#obavijesti-page .obav-prijava'],
  ['gumb u traci', (s) => '#/zajednica/' + s, '.auth-entry:visible']
];
for (const [ime, adresa, gumb] of ULAZI) {
  test('Google: ' + ime, async ({ page }) => {
    const st = await gost(page);
    const cilj = adresa(st.sid);
    await idi(page, cilj);
    await page.locator(gumb).first().click();
    expect(await pamti(page)).toBeNull();
    await naGoogle(page);
    await page.goto('/#id_token=proba');
    await prijavljen(page);
    await expect.poll(() => page.evaluate(() => location.hash)).toBe(cilj);
    expect(await pamti(page)).toBeNull();
    expect(st.errors).toEqual([]);
  });
}

test('Google: odustao ondje → natrag na istu stranicu, s porukom u prozoru', async ({ page }) => {
  const st = await gost(page);
  await idi(page, '#/u/ana');
  await page.locator('#korisnik-page .mreza-prati__gumb').click();
  await naGoogle(page);
  await page.goto('/#error=access_denied&error_description=Odbijeno');
  await expect.poll(() => page.evaluate(() => location.hash)).toBe('#/u/ana');
  await expect(modal(page)).toHaveAttribute('aria-hidden', 'false');
  await expect(page.locator('#authStatus')).toBeVisible();
  expect(await pamti(page)).toBeNull();
  expect(st.errors).toEqual([]);
});

test('Google: baza odbije token → natrag na istu stranicu, s porukom', async ({ page }) => {
  const st = await gost(page);
  await idi(page, '#/zajednica/' + st.sid);
  await page.locator('#zajednica-page .mreza-prati__gumb').click();
  await naGoogle(page);
  await page.route('**/auth/v1/token**', (r) => r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ code: 400, msg: 'Bad ID token' }) }));
  await page.goto('/#id_token=los');
  await expect.poll(() => page.evaluate(() => location.hash)).toBe('#/zajednica/' + st.sid);
  await expect(page.locator('#authStatus')).toBeVisible();
  expect(st.errors).toEqual([]);
});

test('registracija mailom: poveznica u NOVOJ kartici otvara stranicu s koje je krenuo', async ({ page, context }) => {
  const st = await gost(page);
  const cilj = '#/zajednica/' + st.sid + '/rasprava/' + TEMA;
  await page.route('**/auth/v1/signup**', (r) => r.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify(Object.assign({}, KORISNIK, { identities: [{ id: '1', provider: 'email' }] })) }));
  await idi(page, cilj);
  await page.locator('#zajednica-page .mreza-prijava-gumb').first().click();
  await page.locator('#authTabSignUp').click();
  await page.locator('#authSignUpName').fill('Ana');
  await page.locator('#authSignUpEmail').fill('ana@primjer.hr');
  await page.locator('#authSignUpPassword').fill('Duga-lozinka-123');
  await page.locator('#authSignUpForm button[type="submit"]').click();
  await page.locator('input[name="authSignUpType"]').first().check({ force: true });
  await page.locator('#authSignUpAge').check({ force: true });
  await page.locator('#authSignUpForm2 button[type="submit"]').click();
  await expect.poll(async () => ((await pamti(page)) || {}).h).toBe(cilj);
  await page.keyboard.press('Escape');                    // zatvoren prozor nije odustajanje: mail je na putu
  expect((await pamti(page)).h).toBe(cilj);

  const nova = await context.newPage();
  await pripremi(nova, { gost: true });
  await nova.goto('/?mail' + TOKENI + 'signup');
  await prijavljen(nova);
  await expect.poll(() => nova.evaluate(() => location.hash)).toBe(cilj);
  await expect(nova.locator('#zajednica-page')).toBeVisible();
  expect(await pamti(nova)).toBeNull();
  expect(st.errors).toEqual([]);
});

test('nova lozinka: prozor za lozinku stoji iznad stranice s koje je krenuo', async ({ page }) => {
  const st = await gost(page);
  await page.route('**/auth/v1/recover**', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await idi(page, '#/u/ana');
  await page.locator('#korisnik-page .mreza-prati__gumb').click();
  await page.locator('#authForgotLink').click();
  await page.locator('#authForgotEmail').fill('ana@primjer.hr');
  await page.locator('#authForgotForm button[type="submit"]').click();
  await expect.poll(async () => ((await pamti(page)) || {}).h).toBe('#/u/ana');
  await page.goto('/?mail' + TOKENI + 'recovery');
  await expect.poll(() => page.evaluate(() => location.hash)).toBe('#/u/ana');
  await expect(page.locator('#authRecoveryForm')).toBeVisible();
  expect(st.errors).toEqual([]);
});

test('ne vraća: istekao zapis, tuđa adresa, odustajanje i običan dolazak', async ({ page }) => {
  await gost(page);
  const zapisi = (h, staro) => page.evaluate(([a, s]) => localStorage.setItem('sokrat-povratak', JSON.stringify({ h: a, t: Date.now() - s })), [h, staro]);
  for (const [h, staro] of [['#/obavijesti', 3600001], ['https://zlo.example/#/obavijesti', 0], ['javascript:alert(1)', 0], ['', 0]]) {
    await zapisi(h, staro);
    await page.goto('/?p=' + Math.random() + '#id_token=proba');
    await prijavljen(page);
    await expect.poll(() => pamti(page)).toBeNull();
    expect(await page.evaluate(() => location.hash)).toBe('');
    await page.evaluate(() => SokratAuth.getClient().auth.signOut({ scope: 'local' }));
  }
  // zapis bez dolaska s prijave ne pomiče nikoga (ni kad se prijavi lozinkom na drugoj stranici)
  for (const mjesto of ['#/about', '']) {
    await zapisi('#/obavijesti', 0);
    await page.goto('/?obican=' + Math.random() + mjesto);
    await page.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getClient());
    await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'b@primjer.hr', password: 'lozinka123' }));
    await prijavljen(page);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => location.hash)).toBe(mjesto);
    await page.evaluate(() => SokratAuth.getClient().auth.signOut({ scope: 'local' }));
  }
});

test('tko je već otišao na drugu stranicu, ostaje ondje', async ({ page }) => {
  await gost(page);
  let pusti = null;
  await page.evaluate(() => localStorage.setItem('sokrat-povratak', JSON.stringify({ h: '#/obavijesti', t: Date.now() })));
  await page.route('**/auth/v1/token**', (r) => { pusti = () => r.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r', user: KORISNIK }) }); });
  await page.goto('/?spora#id_token=proba');
  await expect.poll(() => !!pusti).toBe(true);
  await page.evaluate(() => navigateTo('about'));
  await pusti();
  await prijavljen(page);
  await expect(page).toHaveURL(/#\/about$/);
});
