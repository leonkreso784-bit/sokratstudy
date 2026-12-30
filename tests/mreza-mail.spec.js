// MREŽA §8/5: prekidač „mail kad netko odgovori" (obavijesti · vlastita rasprava i objava), poveznica u profilu i odjava.
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: lažni Supabase iz `helpers/mreza-lazni.js`; oblik odgovora = `supabase/m9-mail-sazetak.sql`.
const { test, expect } = require('@playwright/test');
const { ID, TEMA, kom, pripremi, args, idi, stane } = require('./helpers/mreza-lazni');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

const O = '#obavijesti-page', Z = '#zajednica-page';
const PREKIDAC = ' .mreza-mail [role="switch"]';
/** Visina uz ponavljanje: stranica se iznova nacrta kad stignu podaci, pa mjereni čvor zna nestati usred mjere. */
const visina = (l) => expect.poll(async () => ((await l.boundingBox()) || { height: 0 }).height);
const zapor = () => { let pusti; const ceka = new Promise((ok) => { pusti = ok; }); return { ceka, pusti }; };
const stanje = (ukljuceno) => () => ({ tijelo: { ukljuceno } });
const postavi = (a) => ({ tijelo: { ukljuceno: a.p_ukljuceno } });
const baza = (ukljuceno, dodatno) => Object.assign({ mail_sazetak_stanje: stanje(ukljuceno), mail_sazetak_postavi: postavi }, dodatno);
const rasprava = (st) => '#/zajednica/' + st.sid + '/rasprava/' + TEMA;
const objava = (st) => '#/zajednica/' + st.sid + '/' + ID;
const mojaObjava = async (a, st, zadano) => { const o = zadano(a, st); o.tijelo.moja = true; return o; };

async function drugiRacun(page) {
  await page.route('**/auth/v1/token**', (route) => route.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r',
      user: { id: '00000000-0000-4000-8000-00000000beef', aud: 'authenticated', role: 'authenticated', email: 'drugi@primjer.hr', app_metadata: {}, user_metadata: {} } }) }));
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'drugi@primjer.hr', password: 'x' }));
}

test('obavijesti: isključeno po zadanom; klik šalje točne argumente, toast, i stanje se čita jednom', async ({ page }) => {
  const st = await pripremi(page, { rpc: baza(false) });
  await idi(page, '#/obavijesti');
  const s = page.locator(O + PREKIDAC);
  await expect(s).toHaveAttribute('aria-checked', 'false');
  await expect(s).toBeEnabled();
  await expect(page.getByRole('switch', { name: 'Mail kad ti netko odgovori Isključeno' })).toHaveCount(1);
  await expect(page.locator(O + ' .mreza-mail__opis')).toHaveText('Najviše jednom dnevno, i samo ako obavijest još nisi vidio/la. Bez reklama.');
  await visina(s).toBeGreaterThanOrEqual(44);
  await s.click();
  await expect(s).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('#toast.show')).toContainText('uključeni');
  expect(args(st, 'mail_sazetak_postavi')).toEqual([{ p_ukljuceno: true, p_izvor: 'obavijesti', p_jezik: 'hr' }]);
  // engleski: isto stanje, p_jezik = en; ponovni dolazak ne čita opet
  await page.evaluate(() => setUiLang('en', false));
  await expect(s).toHaveAttribute('aria-checked', 'true');
  await s.click();
  await expect(s).toHaveAttribute('aria-checked', 'false');
  await expect(page.locator('#toast.show')).toContainText('are off');
  expect(args(st, 'mail_sazetak_postavi')[1]).toEqual({ p_ukljuceno: false, p_izvor: 'obavijesti', p_jezik: 'en' });
  await idi(page, '#/about');
  await idi(page, '#/obavijesti');
  await expect(s).toHaveAttribute('aria-checked', 'false');
  expect(args(st, 'mail_sazetak_stanje')).toHaveLength(1);
  expect(st.errors).toEqual([]);
});

test('dok se ne zna: disabled i ne tvrdi ništa; klik pa dvostruki klik šalje jedan poziv, odmah vidljivo', async ({ page }) => {
  const citaj = zapor(), pisi = zapor();
  const st = await pripremi(page, { rpc: {
    mail_sazetak_stanje: async () => { await citaj.ceka; return { tijelo: { ukljuceno: false } }; },
    mail_sazetak_postavi: async (a) => { await pisi.ceka; return postavi(a); }
  } });
  await idi(page, '#/obavijesti');
  const s = page.locator(O + PREKIDAC);
  await expect(s).toBeDisabled();
  expect(await s.getAttribute('aria-checked')).toBeNull();
  await expect(page.locator(O + ' .mreza-mail .mail-switch-label')).toHaveText('');
  citaj.pusti();
  await expect(s).toHaveAttribute('aria-checked', 'false');
  await s.evaluate((b) => { b.click(); b.click(); });
  await expect(s).toHaveAttribute('aria-checked', 'true');   // prije odgovora
  await expect(s).toHaveAttribute('aria-disabled', 'true');
  await expect(page.locator('#toast.show')).toHaveCount(0);
  pisi.pusti();
  await expect(s).not.toHaveAttribute('aria-disabled', 'true');
  expect(args(st, 'mail_sazetak_postavi')).toHaveLength(1);
  expect(st.errors).toEqual([]);
});

test('greška pri upisu vraća staro stanje i javlja toast', async ({ page }) => {
  const st = await pripremi(page, { rpc: baza(false, { mail_sazetak_postavi: () => ({ status: 500, tijelo: { message: 'puklo' } }) }) });
  await idi(page, '#/obavijesti');
  const s = page.locator(O + PREKIDAC);
  await s.click();
  await expect(page.locator('#toast.show')).toContainText('Nije spremljeno');
  await expect(s).toHaveAttribute('aria-checked', 'false');
  expect(st.errors).toEqual([]);
});

test('čitanje palo (baza bez M9): retka nema; gost nema retka ni poziva', async ({ page }) => {
  let stiglo = 0;
  const st = await pripremi(page, { rpc: { mail_sazetak_stanje: () => { stiglo++; return { status: 404, tijelo: { code: 'PGRST202', message: 'nema' } }; }, mail_sazetak_postavi: postavi } });
  await idi(page, '#/obavijesti');
  await expect.poll(() => stiglo).toBe(1);
  await expect(page.locator(O + ' .mreza-mail')).toBeHidden();
  await idi(page, rasprava(st));
  await expect(page.locator(Z + ' .mreza-clanak')).toBeVisible();
  await expect(page.locator(Z + PREKIDAC)).toBeHidden();
  expect(st.errors).toEqual([]);
});

test('gost: nema retka ni poziva', async ({ page }) => {
  const st = await pripremi(page, { gost: true, rpc: baza(false) });
  await idi(page, '#/obavijesti');
  await expect(page.locator(O + ' .obav-prijava')).toBeVisible();
  await expect(page.locator('.mreza-mail')).toHaveCount(0);
  expect(args(st, 'mail_sazetak_stanje')).toEqual([]);
  expect(st.errors).toEqual([]);
});

test('vlastita rasprava i objava: vidljiv kad je isključeno, ostaje poslije klika do odlaska; izvor po mjestu', async ({ page }) => {
  const st = await pripremi(page, { tema: { moja: true }, rpc: baza(false, { objava_citaj: mojaObjava }) });
  await idi(page, rasprava(st));
  const s = page.locator(Z + PREKIDAC);
  await expect(s).toHaveAttribute('aria-checked', 'false');
  await s.click();
  await expect(s).toHaveAttribute('aria-checked', 'true');
  await expect(s).toBeVisible();
  await page.evaluate(() => setUiLang('en', false));   // precrtavanje na istoj stranici
  await expect(s).toBeVisible();
  await page.evaluate(() => setUiLang('hr', false));
  await idi(page, '#/about');
  await idi(page, rasprava(st));
  await expect(page.locator(Z + ' .mreza-clanak')).toBeVisible();
  await expect(s).toBeHidden();                        // već uključeno pri prvom crtanju
  await idi(page, '#/obavijesti');
  await page.locator(O + PREKIDAC).click();
  await expect(page.locator(O + PREKIDAC)).toHaveAttribute('aria-checked', 'false');
  await idi(page, objava(st));
  await expect(s).toBeVisible();
  await s.click();
  expect(args(st, 'mail_sazetak_postavi').map((a) => a.p_izvor)).toEqual(['rasprava', 'obavijesti', 'objava']);
  // oba prekidača na ekranu pokazuju isto
  await expect(page.locator(O + PREKIDAC)).toHaveAttribute('aria-checked', 'true');
  expect(st.errors).toEqual([]);
});

test('tuđa rasprava i tuđa objava nemaju prekidač', async ({ page }) => {
  const st = await pripremi(page, { rpc: baza(false) });
  await idi(page, rasprava(st));
  await expect(page.locator(Z + ' .mreza-clanak')).toBeVisible();
  await expect(page.locator('.mreza-mail')).toHaveCount(0);
  await idi(page, objava(st));
  await expect(page.locator(Z + ' .mreza-prijavi')).toBeVisible();
  await expect(page.locator('.mreza-mail')).toHaveCount(0);
  expect(st.errors).toEqual([]);
});

test('promjena računa: stanje se čita iznova, stari odgovor upisa i čitanja ne prolazi', async ({ page }) => {
  const pisi = zapor();
  let citanja = 0, gotovo = false;
  const st = await pripremi(page, { rpc: {
    mail_sazetak_stanje: () => ({ tijelo: { ukljuceno: ++citanja === 1 } }),
    mail_sazetak_postavi: async (a) => { await pisi.ceka; gotovo = true; return postavi(a); }
  } });
  await idi(page, '#/obavijesti');
  const s = page.locator(O + PREKIDAC);
  await expect(s).toHaveAttribute('aria-checked', 'true');
  await s.click();                       // prvi račun gasi; odgovor kasni
  await drugiRacun(page);
  await expect.poll(() => citanja).toBe(2);
  await expect(s).toHaveAttribute('aria-checked', 'false');
  await expect(s).not.toHaveAttribute('aria-disabled', 'true');
  await s.evaluate((b) => b.click());    // drugi račun uključuje (i njegov odgovor čeka)
  await expect(s).toHaveAttribute('aria-checked', 'true');
  pisi.pusti();
  await expect.poll(() => gotovo).toBe(true);
  await page.waitForTimeout(300);
  await expect(s).toHaveAttribute('aria-checked', 'true');
  expect(citanja).toBe(2);
  expect(st.errors).toEqual([]);
});

test('promjena računa: stari odgovor čitanja se ne upisuje', async ({ page }) => {
  const z = zapor();
  let citanja = 0, stiglo = false;
  const st = await pripremi(page, { rpc: {
    mail_sazetak_stanje: async () => {
      if (++citanja === 1) { await z.ceka; stiglo = true; return { tijelo: { ukljuceno: true } }; }
      return { tijelo: { ukljuceno: false } };
    }
  } });
  await idi(page, '#/obavijesti');
  await expect.poll(() => citanja).toBe(1);
  await drugiRacun(page);
  const s = page.locator(O + PREKIDAC);
  await expect(s).toHaveAttribute('aria-checked', 'false');
  z.pusti();
  await expect.poll(() => stiglo).toBe(true);
  await page.waitForTimeout(300);
  await expect(s).toHaveAttribute('aria-checked', 'false');
  expect(st.errors).toEqual([]);
});

test('tipkovnica: Space prebacuje i fokus ostaje, i preko precrtavanja (obavijesti i rasprava)', async ({ page }) => {
  const st = await pripremi(page, { tema: { moja: true }, rpc: baza(false) });
  for (const [hash, gdje] of [['#/obavijesti', O], [rasprava(st), Z]]) {
    await idi(page, hash);
    const s = page.locator(gdje + PREKIDAC);
    await expect(s).toHaveAttribute('aria-checked', 'false');
    await s.focus();
    await page.keyboard.press('Space');
    await expect(s).toHaveAttribute('aria-checked', 'true');
    await expect(s).toBeFocused();
    await page.evaluate(() => setUiLang('en', false));
    await expect(s).toBeFocused();
    await page.evaluate(() => setUiLang('hr', false));
    await expect(s).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(s).toHaveAttribute('aria-checked', 'false');
  }
  expect(st.errors).toEqual([]);
});

test('320 px: prekidač stane i visok je 44 px; profil ima poveznicu na obavijesti', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const st = await pripremi(page, { tema: { moja: true }, rpc: baza(false) });
  await idi(page, rasprava(st));
  await expect(page.locator(Z + PREKIDAC)).toBeVisible();
  await stane(page);
  await idi(page, '#/obavijesti');
  await expect(page.locator(O + PREKIDAC)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await visina(page.locator(O + PREKIDAC)).toBeGreaterThanOrEqual(44);
  await page.evaluate(() => navigateTo('profile'));
  const a = page.locator('#profile-page .profile-mail-zajednica');
  await expect(a).toHaveText('Mailove o odgovorima u zajednici uključuješ u Obavijestima.');
  await visina(a).toBeGreaterThanOrEqual(44);
  await a.click();
  await expect(page).toHaveURL(/#\/obavijesti$/);
  expect(st.errors).toEqual([]);
});

// ── pročitano u niti = viđena obavijest (`obavijesti_procitane`) ─────────────────────────────
const BROJ = '#topbarBell .topbar-bell__broj';
const kid = (i) => '55555555-5555-4555-8555-' + String(i).padStart(12, '0');
const nit = () => [
  kom(kid(1)), kom(kid(2), { roditelj: kid(1), moja: true }),
  kom(kid(3), { stanje: 'uklonjena', tekst: null }), kom(kid(4), { stanje: 'povucena', tekst: null }), kom(kid(5), { stanje: 'skriven', tekst: null })
];
const PRIKAZANI = [{ p_komentari: [kid(1), kid(2)] }];
const broj = (n) => () => ({ tijelo: { novih: n } });
const sakrij = (page, da) => page.evaluate((v) => {
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => v });
  document.dispatchEvent(new Event('visibilitychange'));
}, da);

for (const gdje of ['rasprava', 'objava']) {
  test(gdje + ': javlja samo prikazane komentare, jednom po prikazu, i zvono padne', async ({ page }) => {
    const niz = nit();
    const st = await pripremi(page, { komentari: niz, tema: { komentari: niz },
      rpc: { obavijesti_broj: broj(3), obavijesti_procitane: broj(1) } });
    await expect(page.locator(BROJ)).toHaveText('3');
    await idi(page, gdje === 'rasprava' ? rasprava(st) : objava(st));
    await expect(page.locator(Z + ' [data-komentar]')).toHaveCount(5);
    await expect(page.locator(BROJ)).toHaveText('1');
    await page.evaluate(() => setUiLang('en', false));   // ponovno crtanje ne šalje opet
    await page.waitForTimeout(300);
    expect(args(st, 'obavijesti_procitane')).toEqual(PRIKAZANI);
    expect(st.errors).toEqual([]);
  });
}

test('brojač 0 ne šalje; kad broj stigne poslije komentara, označi tada; greška je tiha', async ({ page }) => {
  const z = zapor();
  const niz = nit();
  let n = 0;
  const st = await pripremi(page, { tema: { komentari: niz }, rpc: {
    obavijesti_broj: async () => { if (n) await z.ceka; return { tijelo: { novih: n } }; },
    obavijesti_procitane: () => ({ status: 500, tijelo: { message: 'puklo' } })
  } });
  await idi(page, rasprava(st));
  await expect(page.locator(Z + ' [data-komentar]')).toHaveCount(5);
  await page.waitForTimeout(300);
  expect(args(st, 'obavijesti_procitane')).toEqual([]);
  n = 2;
  await page.evaluate(() => SokratObavijesti.provjeri(true));
  await page.waitForTimeout(200);
  expect(args(st, 'obavijesti_procitane')).toEqual([]);
  z.pusti();
  await expect.poll(() => args(st, 'obavijesti_procitane')).toEqual(PRIKAZANI);
  await page.waitForTimeout(300);
  await expect(page.locator(BROJ)).toHaveText('2');
  await expect(page.locator('#toast.show')).toHaveCount(0);
  expect(st.errors).toEqual([]);
});

test('skrivena kartica: čeka da postane vidljiva; promjena računa ne označava starim prikazom', async ({ page }) => {
  const niz = nit();
  let n = 0;
  const st = await pripremi(page, { tema: { komentari: niz }, rpc: { obavijesti_broj: () => ({ tijelo: { novih: n } }), obavijesti_procitane: broj(0) } });
  await idi(page, rasprava(st));
  await expect(page.locator(Z + ' [data-komentar]')).toHaveCount(5);
  await sakrij(page, true);
  n = 2;
  await page.evaluate(() => SokratObavijesti.provjeri(true));
  await expect(page.locator(BROJ)).toHaveText('2');
  await page.waitForTimeout(300);
  expect(args(st, 'obavijesti_procitane')).toEqual([]);
  await sakrij(page, false);
  await expect.poll(() => args(st, 'obavijesti_procitane')).toEqual(PRIKAZANI);
  // drugi račun na istoj stranici: javlja tek ono što je NJEMU dohvaćeno i prikazano
  const z = zapor();
  st.o.rpc.rasprava_citaj = async (a, s, zadano) => { await z.ceka; return { tijelo: Object.assign({}, s.tema, { predmet: s.sid, komentari: [kom(kid(9))] }) }; };
  await drugiRacun(page);
  await expect(page.locator(BROJ)).toHaveText('2');
  await page.waitForTimeout(300);
  expect(args(st, 'obavijesti_procitane')).toEqual(PRIKAZANI);
  z.pusti();
  await expect.poll(() => args(st, 'obavijesti_procitane')).toEqual(PRIKAZANI.concat({ p_komentari: [kid(9)] }));
  expect(st.errors).toEqual([]);
});

test('gost ne javlja ništa', async ({ page }) => {
  const niz = nit();
  const st = await pripremi(page, { gost: true, tema: { komentari: niz }, rpc: { obavijesti_procitane: broj(0) } });
  await idi(page, rasprava(st));
  await expect(page.locator(Z + ' [data-komentar]')).toHaveCount(5);
  await page.waitForTimeout(300);
  expect(args(st, 'obavijesti_procitane')).toEqual([]);
  expect(st.errors).toEqual([]);
});
