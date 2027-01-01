// MREŽA: prijava imena i opisa na javnom profilu — prijavitelj, administrator i vlasnik (supabase/m7b-prijava-profila.sql).
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: lažni Supabase iz `helpers/mreza-lazni.js`. Bazu mjeri `npm run test:mreza-prijava-profila`.
const { test, expect } = require('@playwright/test');
const { PROJEKT, XSS, pripremi, args, idi } = require('./helpers/mreza-lazni');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

const gumb = (page) => page.locator('#korisnik-page .mreza-prijavi-profil');
const modal = (page) => page.locator('#prijavaModal');
const stanje = (page) => page.locator('#prijavaModal .auth-modal__status');
const profil = (d) => (a) => ({ tijelo: Object.assign({ nadimak: a.p_handle, privatan: false, moj: false, vidljivost: null, ime: 'Ana', opis: 'Opis profila', ukupno: 0, korisno: 0, od: 0, objave: [] }, d) });

// ── prijavitelj ──────────────────────────────────────────────────────────────────────────────
test('prijava ide po nadimku, s razlozima za profil; ponovljena kaže da je već prijavljeno', async ({ page }) => {
  let nova = true;
  const st = await pripremi(page, { rpc: { profil_javni: profil(), prijavi_profil: () => ({ tijelo: { ok: true, nova } }) } });
  await page.evaluate(() => { window.__ga = []; window.SokratMetrika = { dogadaj: (i, p) => window.__ga.push([i, p]) }; });
  await idi(page, '#/u/ana');
  await expect(gumb(page)).toHaveText('Prijavi ime ili opis');
  await gumb(page).click();
  await expect(modal(page).locator('h3')).toHaveText('Prijavi ime ili opis');
  expect(await page.locator('#prijavaRazlog option').evaluateAll((o) => o.map((x) => x.value))).toEqual(['', 'uvredljivo', 'lazno', 'spam', 'ostalo']);
  await page.locator('#prijavaRazlog').selectOption('lazno');
  await page.locator('#prijavaNapomena').fill('  nije Ana  ');
  await modal(page).locator('button[type="submit"]').click();
  await expect(stanje(page)).toHaveText('Prijava je poslana. Hvala.');
  await modal(page).locator('.auth-modal__close').click();
  nova = false;
  await gumb(page).click();
  await page.locator('#prijavaRazlog').selectOption('spam');
  await modal(page).locator('button[type="submit"]').click();
  await expect(stanje(page)).toHaveText('Ovo si već prijavio.');
  expect(args(st, 'prijavi_profil')).toEqual([
    { p_handle: 'ana', p_razlog: 'lazno', p_napomena: 'nije Ana' }, { p_handle: 'ana', p_razlog: 'spam', p_napomena: null }]);
  // analitika: razlog, nikad nadimak
  expect(await page.evaluate(() => window.__ga)).toEqual([['mreza_prijava', { razlog: 'lazno' }]]);
  expect(st.errors).toEqual([]);
});

test('gumb postoji samo kad se vidi tuđe ime ili opis', async ({ page }) => {
  const slucaj = { samoime: { opis: null }, samoopis: { ime: null }, prazan: { ime: null, opis: null }, moj: { moj: true, vidljivost: 'public' },
    privatan: { privatan: true, ime: undefined, opis: undefined }, blokiran: { blokiran: true, ime: undefined, opis: undefined } };
  await pripremi(page, { rpc: { profil_javni: (a) => profil(slucaj[a.p_handle])(a) } });
  for (const [ime, ima] of [['samoime', 1], ['prazan', 0], ['samoopis', 1], ['moj', 0], ['privatan', 0], ['blokiran', 0]]) {
    await idi(page, '#/u/' + ime);
    if (ime === 'privatan') await expect(page.locator('#korisnik-page')).toContainText('privatan');
    else await expect(page.locator('#korisnik-page h1')).toHaveText('@' + ime);
    await expect(gumb(page), ime).toHaveCount(ima);
  }
});

test('gost dobiva prijavu u aplikaciju, bez poziva', async ({ page }) => {
  const st = await pripremi(page, { gost: true, rpc: { profil_javni: profil() } });
  await idi(page, '#/u/ana');
  await gumb(page).click();
  await expect(page.locator('#authModal')).toHaveAttribute('aria-hidden', 'false');
  expect(args(st, 'prijavi_profil')).toEqual([]);
});

test('greške baze imaju svoju poruku i obrazac ostaje otvoren', async ({ page }) => {
  let g;
  await pripremi(page, { rpc: { profil_javni: profil(), prijavi_profil: () => ({ status: 400, tijelo: g }) } });
  await idi(page, '#/u/ana');
  await gumb(page).click();
  await page.locator('#prijavaRazlog').selectOption('spam');
  for (const [code, message, tekst] of [
    ['P0002', 'prijava_nema', 'Ovaj profil više nema javno ime ni opis.'],
    ['22023', 'prijava_vlastita: svoje', 'Svoje ime i opis promijeni na svom profilu.'],
    ['53400', 'prijava_limit: najviše 20', 'Dosegnuo si 20 prijava u 24 sata. Pokušaj sutra.'],
    ['PGRST202', 'Could not find the function', 'Prijava nije poslana. Pokušaj ponovno.']]) {
    g = { code, message };
    await modal(page).locator('button[type="submit"]').click();
    await expect(stanje(page)).toHaveText(tekst);
    await expect(modal(page).locator('form')).toBeVisible();
  }
});

test('320 px: gumb stane, visok je barem 44 px i ne gura objave ispod sebe', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const o = { id: '11111111-1111-4111-8111-111111111111', predmet: 'accounting', naslov: 'Skripta', autor: 'ana', verzija: 1, moja: false, brojke: {}, objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', korisno: 0 };
  await pripremi(page, { rpc: { profil_javni: profil({ ukupno: 1, objave: [o] }) } });
  await idi(page, '#/u/ana');
  await expect(gumb(page)).toBeVisible();
  const [g, k] = [await gumb(page).boundingBox(), await page.locator('#korisnik-page .mreza-plocica').boundingBox()];
  expect(g.height).toBeGreaterThanOrEqual(44);
  expect(k.y).toBeLessThan(g.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

// ── administrator ────────────────────────────────────────────────────────────────────────────
const red = (d) => Object.assign({ id: 7, autor: 'ana', ime: 'Ana', opis: 'Prvi\nDrugi', javan: true, prijavljeno: { ime: 'Ana', opis: 'Prvi\nDrugi' },
  prijava: 2, razlozi: ['lazno', 'uvredljivo'], napomene: ['nije ona'], prva: '2026-12-01T10:00:00Z' }, d);
async function admin(page, popis, rijesi) {
  const b = { popis };
  const st = await pripremi(page, { rpc: { is_admin: () => ({ tijelo: true }), admin_prijave: () => ({ tijelo: [] }), admin_prijave_teksta: () => ({ tijelo: [] }),
    admin_prijave_profila: () => (Array.isArray(b.popis) ? { tijelo: b.popis } : b.popis),
    admin_rijesi_profil: (a) => { if (rijesi) return rijesi(a, b); b.popis = b.popis.filter((p) => p.id !== a.p_prijava); return { tijelo: { ok: true, prijava: 2 } }; } } });
  await page.goto('/editor.html?view=admin');
  await expect(page.locator('#adminPrijave .mreza-prijp h3')).toHaveText('Prijavljena imena i opisi', { timeout: 30000 });
  return st;
}
const redovi = (page) => page.locator('#adminPrijave .mreza-prijp .admin-card');
const potvrdi = (page) => page.locator('#confirmDialog .sokrat-confirm__ok').click();

test('admin: vidi prijavljeno i sadašnje, otvara profil, uklanja uz razlog', async ({ page }) => {
  const st = await admin(page, [red(), red({ id: 8, ime: null, opis: 'Novi opis' }), red({ id: 9, autor: null, javan: false })]);
  await expect(redovi(page)).toHaveCount(3);
  const r = redovi(page).first();
  await expect(r.locator('.admin-card-q')).toHaveText('@ana');
  await expect(r).toContainText('Razlozi: Lažno predstavljanje, Uvredljivo');
  await expect(r.locator('.mreza-prijp-bilo')).toContainText('Ime: Ana');
  await expect(r.locator('.mreza-prijp-sada')).toHaveCount(0);
  await expect(r.locator('a.mreza-otvori')).toHaveAttribute('href', '/#/u/ana');
  await expect(redovi(page).nth(1).locator('.mreza-prijp-sada')).toContainText('Ime: (prazno)');
  await expect(redovi(page).nth(1).locator('.mreza-prijp-sada')).toContainText('Opis: Novi opis');
  const bez = redovi(page).nth(2);
  await expect(bez.locator('.admin-card-q')).toHaveText('bez nadimka');
  await expect(bez.locator('a.mreza-otvori, .mreza-zabrana-otvori')).toHaveCount(0);
  await expect(bez.locator('.mreza-nije-javna')).toBeVisible();
  await r.locator('.mreza-ukloni').click();
  await expect(page.locator('#toastMessage')).toHaveText('Obrazloženje mora imati od 10 do 500 znakova.');
  expect(args(st, 'admin_rijesi_profil')).toEqual([]);
  await r.locator('textarea').first().fill('Lažno se predstavlja');
  await r.locator('.mreza-ukloni').click();
  await expect(page.locator('#confirmDialog .sokrat-confirm__msg')).toContainText('@ana? Nove ne može upisati 30 dana');
  await potvrdi(page);
  await expect(redovi(page)).toHaveCount(2);
  await redovi(page).first().locator('.mreza-ostavi').click();
  await potvrdi(page);
  await expect(redovi(page)).toHaveCount(1);
  expect(args(st, 'admin_rijesi_profil')).toEqual([
    { p_prijava: 7, p_odluka: 'ukloni', p_razlog: 'Lažno se predstavlja', p_vidio: { ime: 'Ana', opis: 'Prvi\nDrugi' } },
    { p_prijava: 8, p_odluka: 'ostavi', p_razlog: null, p_vidio: { ime: null, opis: 'Novi opis' } }]);
  expect(st.errors).toEqual([]);
});

test('admin: već riješena prijava nestaje uz poruku; HTML u imenu je tekst; baza bez RPC-a ne ruši ostale popise', async ({ page }) => {
  await admin(page, [red({ ime: XSS, opis: XSS, prijavljeno: { ime: XSS, opis: 'x' }, napomene: [XSS] })],
    (a, b) => { b.popis = { status: 404, tijelo: { code: 'PGRST202', message: 'Could not find the function' } }; return { status: 400, tijelo: { code: 'P0002', message: 'prijava_nema' } }; });
  await expect(redovi(page).locator('.mreza-prijp-sada')).toContainText('<img src=x');
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
  await expect(page.locator('#adminPrijave img, #adminPrijave script')).toHaveCount(0);
  await redovi(page).locator('.mreza-ostavi').click();
  await potvrdi(page);
  await expect(page.locator('#toastMessage')).toHaveText('Ova prijava više nije otvorena.');
  await expect(page.locator('.mreza-prijp-greska')).toHaveText('Prijavljeni profili se nisu učitali.');
  await expect(page.locator('.mreza-prijt-prazno')).toHaveText('Nema prijavljenog teksta.');
});

test('admin: tekst promijenjen u međuvremenu → poruka i svjež popis, ništa nije riješeno', async ({ page }) => {
  await admin(page, [red()], (a, b) => { b.popis = [red({ ime: 'Ispravljeno' })]; return { status: 400, tijelo: { code: '55000', message: 'profil_promijenjen: ime ili opis su se u međuvremenu promijenili' } }; });
  await redovi(page).locator('.mreza-ostavi').click();
  await potvrdi(page);
  await expect(page.locator('#toastMessage')).toHaveText('Ime ili opis su se u međuvremenu promijenili. Pregledaj ponovno.');
  await expect(redovi(page).locator('.mreza-prijp-sada')).toContainText('Ime: Ispravljeno');
});

test('admin: prazan popis profila se ne crta i ne zauzima visinu', async ({ page }) => {
  await pripremi(page, { rpc: { is_admin: () => ({ tijelo: true }), admin_prijave: () => ({ tijelo: [] }), admin_prijave_teksta: () => ({ tijelo: [] }), admin_prijave_profila: () => ({ tijelo: [] }) } });
  const stigao = page.waitForResponse((r) => r.url().includes('/rpc/admin_prijave_profila'));
  await page.goto('/editor.html?view=admin');
  await stigao;
  await expect(page.locator('.mreza-prijt-prazno')).toBeVisible();
  expect(await page.locator('#adminPrijave .mreza-prijp').evaluate((e) => [e.childNodes.length, e.offsetHeight, getComputedStyle(e).marginTop])).toEqual([0, 0, '0px']);
});

// ── vlasnik ──────────────────────────────────────────────────────────────────────────────────
/** `red` = redak iz baze; `stara` = baza bez m7b (42703 na nova dva stupca). */
async function vlastiti(page, redak, o = {}) {
  const st = await pripremi(page, { rpc: { set_profile_identity: (a) => (o.spremi ? o.spremi(a) : { tijelo: Object.assign({}, redak, { display_name: a.p_display_name || null, bio: a.p_bio || null }) }) } });
  await page.route(PROJEKT + '/rest/v1/profile_identity*', (r) => {
    const upit = decodeURIComponent(r.request().url());
    if (o.stara && /identity_/.test(upit.split('select=')[1])) return r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ code: '42703', message: 'column profile_identity.identity_blocked_until does not exist' }) });
    // kao PostgREST: samo traženi stupci (inače se ne vidi koji je upit prošao)
    const stupci = upit.split('select=')[1].split('&')[0].split(',').map((x) => x.trim().replace(/^\+/, ''));
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([Object.fromEntries(stupci.map((k) => [k, redak[k] === undefined ? null : redak[k]]))]) });
  });
  await page.evaluate(() => { SokratAuth.getUser().user_metadata = { display_name: 'Staro ime', bio: 'Stari opis' }; });
  await page.evaluate(() => navigateTo('profile'));
  return st;
}
const zid = (page) => page.locator('#profile-page .profile-wall');
const za30 = () => new Date(Date.now() + 29 * 86400000).toISOString();

test('vlasnik: vidi razlog i dan; uklonjeno se ne vraća iz prijave, pa se nadimak i dalje može spremiti', async ({ page }) => {
  const st = await vlastiti(page, { display_name: null, bio: null, avatar_path: null, cover_path: null, handle: 'ana', identity_blocked_until: za30(), identity_razlog: 'Lažno <b>ime</b>' });
  const n = zid(page).locator('.profile-identity-removed');
  await expect(n).toContainText('Administrator je uklonio tvoje ime i opis. Nove možeš upisati od ');
  await expect(n).toContainText('Razlog: Lažno <b>ime</b>');
  await expect(n.locator('b')).toHaveCount(0);
  await expect(zid(page)).not.toContainText('Staro ime');
  await expect(zid(page)).not.toContainText('Stari opis');
  await page.locator('#profileEditBtn').click();
  await expect(page.locator('#profileEditName')).toHaveValue('');
  await expect(page.locator('#profileEditBio')).toHaveValue('');
  await page.locator('#profileEditForm button[type="submit"]').click();
  await expect.poll(() => args(st, 'set_profile_identity')).toEqual([{ p_display_name: '', p_bio: '' }]);
  expect(st.errors).toEqual([]);
});

test('vlasnik: nov unos za vrijeme zabrane dobiva razumljivu poruku', async ({ page }) => {
  await vlastiti(page, { display_name: null, bio: null, handle: 'ana', identity_blocked_until: za30(), identity_razlog: 'Razlog uklanjanja' },
    { spremi: () => ({ status: 403, tijelo: { code: '42501', message: 'identity_blocked: ime i opis je uklonio administrator; novi se mogu upisati od 2027-01-26' } }) });
  await expect(zid(page).locator('.profile-identity-removed')).toBeVisible();
  await page.locator('#profileEditBtn').click();
  await page.locator('#profileEditName').fill('Opet isto');
  await page.locator('#profileEditForm button[type="submit"]').click();
  await expect(page.locator('#profileEditStatus')).toHaveText('Administrator je uklonio tvoje ime i opis. Nove možeš upisati od 26. siječnja 2027.');
});

test('vlasnik: istekla zabrana nema obavijest; baza bez novih stupaca i dalje daje nadimak', async ({ page }) => {
  await vlastiti(page, { display_name: 'Novo ime', bio: null, handle: 'ana', identity_blocked_until: '2026-01-01T00:00:00Z', identity_razlog: 'Staro' });
  await expect(zid(page).locator('.profile-name')).toHaveText('Novo ime');
  await expect(zid(page).locator('.profile-identity-removed')).toHaveCount(0);
  await expect(zid(page)).not.toContainText('Stari opis');
});

test('baza bez m7b: nadimak, ime i slike i dalje stižu', async ({ page }) => {
  await vlastiti(page, { display_name: 'Ime iz baze', bio: null, avatar_path: null, cover_path: null, handle: 'ana' }, { stara: true });
  await expect(zid(page).locator('.profile-handle')).toHaveText('@ana');
  await expect(zid(page).locator('.profile-name')).toHaveText('Ime iz baze');
});
