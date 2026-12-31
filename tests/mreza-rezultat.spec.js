// MREŽA M6: rezultat dnevnog izazova kao objava u zajednici. Lažni Supabase: `helpers/mreza-lazni.js`.
// Brojke piše baza (`npm run test:mreza-rasprava`, grupa 18); ovdje se tvrdi da ih klijent NE šalje.
const { test, expect } = require('@playwright/test');
const { TEMA, XSS, tema, pripremi, idi, args, nisuIzvrsili, stane } = require('./helpers/mreza-lazni');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

const RUN = '55555555-5555-4555-8555-555555555555';
const REZ = { km: 1240, tocnih: 12, pitanja: 15, dan: '2026-12-25' };
const REDAK = 'Točnih: 12 od 15 · dnevni izazov, 25. pro 2026.';
const objava = (x) => tema(Object.assign({ vrsta: 'rezultat', naslov: '1240 km · 12/15', rezultat: REZ, tekst: 'tko će bolje?' }, x));
const okvir = (page) => page.locator('.igra-objavi');
const forma = (page) => page.locator('.mreza-rezultat-forma');
const greska = (code, message) => ({ status: 400, tijelo: { code, message } });

/** Izazov koji je već pri kraju: prvo „sljedeće pitanje" javlja da ih više nema. */
async function kraj(page, o = {}) {
  const st = await pripremi(page, Object.assign({}, o, { rpc: Object.assign({
    game_start_run: () => ({ tijelo: Object.assign({ run: RUN, dan: REZ.dan, izazov: true, km: REZ.km, zivoti: 1, broj: 15, tocnih: 12, nastavljen: true, gost: !!o.gost }, o.run) }),
    game_next_question: () => ({ tijelo: { gotovo: true, razlog: 'potroseno' } })
  }, o.rpc) }));
  await idi(page, '#/igra/' + st.sid);
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible({ timeout: 20000 });
  return st;
}

test('s kraja izazova: šalje se samo id igre i komentar; veza vodi na objavu', async ({ page }) => {
  const st = await kraj(page, { tema: objava({ moja: true }) });
  await okvir(page).locator('button').click();
  await expect(forma(page).locator('textarea')).toBeFocused();
  await expect(forma(page)).toContainText('Svi vide tvoj nadimak, kilometre i broj točnih.');
  await expect(forma(page).locator('input')).toBeHidden();
  await forma(page).locator('textarea').fill('tko će bolje?');
  await forma(page).locator('button[type="submit"]').click();
  await expect(okvir(page)).toContainText('Rezultat je u zajednici.');
  await expect(forma(page)).toHaveCount(0);
  expect(args(st, 'rezultat_objavi')).toEqual([{ p_run: RUN, p_tekst: 'tko će bolje?' }]);
  const veza = okvir(page).locator('a');
  await expect(veza).toBeFocused();
  await expect(veza).toHaveAttribute('href', '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
  await veza.click();
  const c = page.locator('#zajednica-page .mreza-clanak');
  await expect(c.locator('h2')).toHaveText('1240 km · 12/15');
  await expect(c.locator('.mreza-rezultat')).toHaveText(REDAK);
  await expect(c.locator('.mreza-igraj')).toHaveAttribute('href', '#/igra/' + st.sid);
  expect(st.errors).toEqual([]);
});

test('bez nadimka: upiše se na mjestu, kraj igre ostaje, pa se objavi', async ({ page }) => {
  let ima = false, prvi = true;
  const st = await kraj(page, { rpc: {
    rezultat_objavi: (a, s, zadano) => ima ? zadano() : greska('42501', 'objava_nadimak: prvo postavi nadimak'),
    set_profile_handle: () => {
      if (prvi) { prvi = false; return greska('P0001', 'handle_taken: ime ana je zauzeto'); }
      ima = true;
      return { tijelo: { handle: 'ana_a' } };
    }
  } });
  await okvir(page).locator('button').click();
  await forma(page).locator('textarea').fill('ostaje upisano');
  const salji = forma(page).locator('button[type="submit"]');
  await salji.click();
  const polje = forma(page).locator('input');
  await expect(polje).toBeFocused();
  await expect(forma(page).locator('[role="alert"]')).toHaveText('Prvo postavi nadimak. Objave izlaze pod njim.');
  await polje.fill('ana');
  await salji.click();
  await expect(forma(page).locator('[role="alert"]')).toHaveText('To korisničko ime je već zauzeto.');
  await polje.fill(' Ana_A ');
  await salji.click();
  await expect(okvir(page)).toContainText('Rezultat je u zajednici.');
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();
  expect(args(st, 'set_profile_handle')).toEqual([{ p_handle: 'ana' }, { p_handle: 'ana_a' }]);
  expect(args(st, 'rezultat_objavi').pop()).toEqual({ p_run: RUN, p_tekst: 'ostaje upisano' });
});

for (const [sto, o] of [['gost', { gost: true }], ['vježba', { run: { izazov: false } }], ['bez ijednog odgovora', { run: { broj: 0, tocnih: 0, km: 0 } }]]) {
  test('gumba nema: ' + sto, async ({ page }) => {
    await kraj(page, o);
    await expect(page.locator('.igra-ploca--kraj .igra-gumb').first()).toBeVisible();
    await expect(okvir(page)).toHaveCount(0);
  });
}

test('greška baze je rečenica, a gumb se smije stisnuti opet', async ({ page }) => {
  const odg = [greska('22023', 'rezultat_star: igra je prestara'), greska('42501', 'rezultat_uklonjen'), greska('42501', 'rezultat_prijavljen: prijava ranije objave još čeka odluku'), greska('53400', 'rasprava_limit: previše'), greska('P0002', 'rezultat_nema')];
  await kraj(page, { rpc: { rezultat_objavi: () => odg.shift() } });
  await okvir(page).locator('button').click();
  for (const tekst of ['Objaviti se mogu samo današnji i jučerašnji izazov.', 'Ova rasprava je uklonjena.', 'Ranija objava ovog rezultata je prijavljena. Možeš je ponovno objaviti nakon pregleda.', 'Dosegnut je broj rasprava u 24 sata.', 'Ova se igra ne može objaviti.']) {
    await forma(page).locator('button[type="submit"]').click();
    await expect(forma(page).locator('[role="alert"]')).toHaveText(tekst);
  }
});

test('popis: redak, filtar, i vrsta se ne nudi u obrascu; podaci su tekst', async ({ page }) => {
  const st = await pripremi(page, { rpc: { rasprava_popis: (a, s) => ({ tijelo: { predmet: s.sid, od: 0, ukupno: 2, rasprave: [
    objava({ pocetak: 'tko će bolje?' }), objava({ id: TEMA.slice(0, -1) + '4', rezultat: { km: XSS, tocnih: XSS, pitanja: 3, dan: XSS } })] } }) } });
  await idi(page, '#/zajednica/' + st.sid + '/rasprava');
  const p = page.locator('#zajednica-page');
  const r = p.locator('a.mreza-tema').first();
  await expect(r.locator('h3')).toHaveText('1240 km · 12/15');
  await expect(r).toContainText('Rezultat igre');
  await expect(r.locator('.mreza-rezultat')).toHaveText(REDAK);
  await expect(p.locator('.mreza-rezultat').nth(1)).toContainText('Točnih: 0 od 3');
  await nisuIzvrsili(page);
  await p.locator('[data-filtar="rezultat"]').click();
  await expect.poll(() => args(st, 'rasprava_popis').pop().p_vrsta).toBe('rezultat');
  await p.locator('.mreza-nova').click();
  await expect(p.locator('.mreza-nova-forma select')).toBeVisible();   // nadimak se prvo pročita
  expect(await p.locator('.mreza-nova-forma select option').evaluateAll((n) => n.map((x) => x.value))).toEqual(['pitanje', 'savjet', 'rok']);
  expect(st.errors).toEqual([]);
});

test('Početna: rezultat ima svoju oznaku, brojke i vezu u igru', async ({ page }) => {
  const st = await pripremi(page, { gost: true, rpc: { pocetna_popis: (a, s) => ({ tijelo: { prikaz: a.p_prikaz, od: 0, ukupno: 1,
    stavke: [Object.assign(objava({ tip: 'rasprava', pocetak: 'tko će bolje?' }), { predmet: s.sid })] } }) } });
  await idi(page, '#/pocetna');
  const c = page.locator('#pocetna-page article.pocetna-stavka');
  await expect(c.locator('.pocetna-znacka')).toHaveText('Rezultat igre');
  await expect(c.locator('.mreza-rezultat')).toHaveText(REDAK);
  await expect(c).toContainText('tko će bolje?');
  await expect(c.locator('.mreza-igraj')).toHaveAttribute('href', '#/igra/' + st.sid);
  await c.locator('.mreza-igraj').click();
  await expect(page).toHaveURL(new RegExp('#/igra/' + st.sid + '$'));
  expect(st.errors).toEqual([]);
});

test('320 px: obrazac i objava stanu, dodir je najmanje 44 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const st = await kraj(page, { tema: objava({ tekst: 'x'.repeat(300) }), rpc: { rezultat_objavi: () => greska('42501', 'objava_nadimak') } });
  await okvir(page).locator('button').click();
  await forma(page).locator('button[type="submit"]').click();
  await expect(forma(page).locator('input')).toBeVisible();
  const m = await forma(page).evaluate((f) => ({ sirina: document.documentElement.scrollWidth,
    van: Array.from(f.querySelectorAll('*')).filter((e) => e.offsetParent && e.getBoundingClientRect().right > 320).length,
    niski: Array.from(f.querySelectorAll('button, input, textarea')).filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).length }));
  expect(m).toEqual({ sirina: 320, van: 0, niski: 0 });
  await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
  await expect(page.locator('.mreza-clanak .mreza-rezultat')).toBeVisible();
  await stane(page);
});
