// WIDGETI 3: Početna `#/pocetna` — tok objava i rasprava kroz sve predmete (RPC `pocetna_popis`).
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: lažni Supabase iz `helpers/mreza-lazni.js`.
const { test, expect } = require('@playwright/test');
const { ID, TEMA, XSS, KORISNIK, pripremi, args, idi } = require('./helpers/mreza-lazni');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

const stranica = (page) => page.locator('#pocetna-page');
const stavke = (page) => page.locator('#pocetna-page article.pocetna-stavka');
const uid = (i) => '44444444-4444-4444-8444-' + String(100000000000 + i);
const sida = require('../data/catalog.js').SOKRAT_CATALOG.subjects[1];

const obj = (dodatno) => Object.assign({ tip: 'objava', id: ID, predmet: null, naslov: 'Skripta iz ekonomike', autor: 'ana_anic',
  objavljeno: new Date(Date.now() - 2 * 3600e3).toISOString(), korisno: 128, moj_glas: false, komentara: 14,
  kartica: { pitanje: 'Što je alotman?', odgovor: 'Zakup ležajeva.' } }, dodatno);
const ras = (dodatno) => Object.assign({ tip: 'rasprava', id: TEMA, predmet: null, vrsta: 'pitanje', naslov: 'Kako knjižiti amortizaciju?',
  autor: 'brucos', objavljeno: '2026-12-01T10:00:00Z', odgovora: 7, rijeseno: false, pocetak: 'Zapeo sam na zadatku.' }, dodatno);

/** `sve(args)` → popis stavki; stranica po 20 od `p_offset`. */
const popis = (sve) => ({ pocetna_popis: (a, st) => {
  const sad = sve(a, st).map((s) => Object.assign({}, s, { predmet: s.predmet || st.sid }));
  return { tijelo: { prikaz: a.p_prikaz, od: a.p_offset, ukupno: sad.length, stavke: sad.slice(a.p_offset, a.p_offset + 20) } };
} });
const otvori = async (page, o) => {
  const st = await pripremi(page, o);
  await idi(page, '#/pocetna');
  await expect(stranica(page)).toHaveClass(/active/);
  return st;
};
const nisuIzvrsili = async (page) => {
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
  await expect(page.locator('#pocetna-page img, #pocetna-page script')).toHaveCount(0);
};

test('gost vidi objavu i raspravu; poveznice vode na otvorenu objavu i raspravu', async ({ page }) => {
  const st = await otvori(page, { gost: true, rpc: popis(() => [obj(), ras()]) });
  await expect(stranica(page).locator('h1')).toHaveText('Početna');
  await expect(stavke(page)).toHaveCount(2);
  const o = stavke(page).nth(0), r = stavke(page).nth(1);
  await expect(o).toContainText('@ana_anic');
  await expect(o).toContainText('Skripta iz ekonomike');
  await expect(o).toContainText('prije 2 h');
  await expect(o).toContainText('Što je alotman?');
  await expect(o).toContainText('Zakup ležajeva.');
  await expect(o).toContainText('Korisno · 128');
  await expect(o.locator('a[aria-label="Komentara: 14"]')).toHaveCount(1);
  const cilj = '#/zajednica/' + st.sid + '/' + ID;
  await expect(o.locator('.pocetna-uci')).toHaveAttribute('href', cilj);
  await expect(o.locator('.pocetna-radnja--kraj')).toHaveAttribute('href', cilj);
  await expect(r).toContainText('Pitanje');
  await expect(r).toContainText('Zapeo sam na zadatku.');
  await expect(r).toContainText('Odgovora: 7');
  await expect(r.locator('h2 a')).toHaveAttribute('href', '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
  expect(args(st, 'pocetna_popis')).toEqual([{ p_prikaz: 'za_tebe', p_predmeti: null, p_offset: 0 }]);
  await o.locator('.pocetna-uci').click();
  await expect(page).toHaveURL(new RegExp(ID + '$'));
  await expect(page.locator('#zajednica-page h1')).toHaveText('Naslov objave');
  expect(st.errors).toEqual([]);
});

test('prekidač mijenja p_prikaz, čip mijenja p_predmeti; „Moji predmeti" iz napretka', async ({ page }) => {
  const st = await otvori(page, { rpc: popis(() => [obj({ predmet: sida.id })]) });
  await expect(stranica(page).locator('[data-cip="moji"]')).toHaveCount(0);   // bez napretka nema čipa
  await stranica(page).locator('[data-prikaz="novo"]').click();
  await expect(stranica(page).locator('[data-prikaz="novo"]')).toHaveAttribute('aria-pressed', 'true');
  await stranica(page).locator('[data-prikaz="pitanja"]').click();
  await stranica(page).locator('[data-cip="' + sida.id + '"]').click();
  await expect(stranica(page).locator('[data-cip="' + sida.id + '"]')).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => args(st, 'pocetna_popis').map((a) => [a.p_prikaz, a.p_predmeti])).toEqual(
    [['za_tebe', null], ['novo', null], ['pitanja', null], ['pitanja', [sida.id]]]);
  await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({ quizScores: [80] })), sida.storageKey);
  await stranica(page).locator('[data-cip=""], [data-cip="sve"]').first().click();
  await stranica(page).locator('[data-cip="moji"]').click();
  await expect.poll(() => args(st, 'pocetna_popis').slice(-1)[0]).toMatchObject({ p_prikaz: 'pitanja', p_predmeti: [sida.id], p_offset: 0 });
  await expect.poll(() => args(st, 'pocetna_popis').length).toBe(6);
  expect(st.errors).toEqual([]);
});

test('„Učitaj još" traži odmak 20 i ne ponavlja stavke', async ({ page }) => {
  const sve = Array.from({ length: 23 }, (_, i) => obj({ id: uid(i), naslov: 'Objava ' + i }));
  const st = await otvori(page, { rpc: popis(() => sve) });
  await expect(stavke(page)).toHaveCount(20);
  await stranica(page).locator('.pocetna-jos').click();
  await expect(stavke(page)).toHaveCount(23);
  await expect(stranica(page).locator('.pocetna-jos')).toHaveCount(0);
  expect(args(st, 'pocetna_popis').map((a) => a.p_offset)).toEqual([0, 20]);
});

test('kostur dok učitava; prazno stanje; „Prikaži sve" briše filtar', async ({ page }) => {
  let pusti;
  const ceka = new Promise((ok) => { pusti = ok; });
  await otvori(page, { rpc: { pocetna_popis: async (a) => { await ceka; return { tijelo: { ukupno: 0, stavke: [] } }; } } });
  await expect(stranica(page).locator('.pocetna-kostur')).toHaveCount(3);
  pusti();
  await expect(stranica(page).locator('.mreza-poruka h2')).toHaveText('Još nema ničega');
  await stranica(page).locator('[data-prikaz="pitanja"]').click();
  await expect(stranica(page).locator('.mreza-poruka h2')).toHaveText('Za ovaj izbor još nema ničega');
  await stranica(page).locator('.pocetna-sve').click();
  await expect(stranica(page).locator('[data-prikaz="za_tebe"]')).toHaveAttribute('aria-pressed', 'true');
});

test('greška pa „Pokušaj ponovno"', async ({ page }) => {
  let n = 0;
  const st = await otvori(page, { rpc: { pocetna_popis: (a, s) => (++n === 1 ? { status: 500, tijelo: { message: 'puklo' } }
    : { tijelo: { ukupno: 1, stavke: [obj({ predmet: s.sid })] } }) } });
  await expect(stranica(page).locator('.mreza-poruka')).toBeVisible();
  await stranica(page).getByRole('button', { name: 'Pokušaj ponovno' }).click();
  await expect(stavke(page)).toHaveCount(1);
  expect(st.errors).toEqual([]);
});

test('tekst iz baze ostaje tekst (XSS)', async ({ page }) => {
  await otvori(page, { rpc: popis(() => [obj({ naslov: XSS, autor: XSS, kartica: { pitanje: XSS, odgovor: XSS } }),
    ras({ naslov: XSS, pocetak: XSS, vrsta: XSS, autor: XSS })]) });
  await expect(stavke(page)).toHaveCount(2);
  await expect(stavke(page).nth(0)).toContainText('<img src=x onerror');
  await expect(stavke(page).nth(1)).toContainText('<img src=x onerror');
  await nisuIzvrsili(page);
});

test('sastavljač: „Objavi materijal" vodi na policu; „Postavi pitanje" bira predmet pa otvara postojeći obrazac', async ({ page }) => {
  const st = await otvori(page, { rpc: popis(() => []) });
  await page.locator('#pocetnaPitaj').click();
  await stranica(page).locator('.pocetna-pitaj select').selectOption(sida.id);
  await stranica(page).locator('.pocetna-pitaj button[type="submit"]').click();
  await expect(page).toHaveURL(new RegExp('#/zajednica/' + sida.id + '/rasprava$'));
  await expect(page.locator('#zajednica-page .mreza-nova-forma')).toBeVisible();
  await expect(page.locator('#zajednica-page [data-polje="vrsta"]')).toHaveValue('pitanje');
  await idi(page, '#/pocetna');
  await page.locator('#pocetnaObjavi').click();
  await expect(page.locator('#materials-page')).toHaveClass(/active/);
  expect(st.errors).toEqual([]);
});

test('promjena računa prazni tok prije novog odgovora (tuđi `moj_glas` ne ostaje)', async ({ page }) => {
  let drzi = null, pusti = () => {};
  const st = await otvori(page, { rpc: { pocetna_popis: async (a, s) => {
    await drzi;
    return { tijelo: { ukupno: 1, stavke: [obj({ predmet: s.sid, moj_glas: !drzi, naslov: drzi ? 'Nakon odjave' : 'TAJNI_NASLOV' })] } };
  } } });
  await expect(stavke(page).locator('.pocetna-radnja--moj')).toHaveCount(1);
  drzi = new Promise((ok) => { pusti = ok; });
  await page.evaluate(() => SokratAuth.getClient().auth.signOut({ scope: 'local' }));
  await expect(stranica(page).locator('.pocetna-kostur').first()).toBeVisible();
  await expect(stranica(page)).not.toContainText('TAJNI_NASLOV');
  await expect(stranica(page).locator('.pocetna-radnja--moj')).toHaveCount(0);
  pusti();
  await expect(stavke(page)).toContainText('Nakon odjave');
  expect(st.errors).toEqual([]);
});

test('ruta, naslov dokumenta i hladan dolazak na `#/pocetna`', async ({ page }) => {
  const st = await pripremi(page, { gost: true, hladno: () => '#/pocetna', rpc: popis(() => [obj()]) });
  await expect(stavke(page)).toHaveCount(1);
  expect(await page.title()).toBe('Početna — Sokrat Study');
  await expect(page.locator('#pathbar')).toBeHidden();
  expect(st.errors).toEqual([]);
});

test('datoteka mreže ne stigne iz prve: poslije povratka mreže Početna se nacrta bez osvježavanja stranice', async ({ page }) => {
  let pada = true;
  await page.route(/\/js\/mreza\.js/, (route) => (pada ? route.abort() : route.fallback()));
  await pripremi(page, { gost: true, rpc: popis(() => [obj()]) });
  await idi(page, '#/pocetna');
  await expect(stranica(page)).toHaveClass(/active/);
  await expect(page.locator('sokrat-toast')).toBeVisible();
  pada = false;
  await idi(page, '#/');
  await idi(page, '#/pocetna');
  await expect(stavke(page)).toHaveCount(1);
});
