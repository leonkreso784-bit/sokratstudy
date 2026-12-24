// MREŽA M4/2: komentari uz objavu (i ista nit uz raspravu). Lažni Supabase: `helpers/mreza-lazni.js`.
const { test, expect } = require('@playwright/test');
const { ID, TEMA, XSS, kom, pripremi, idi, args, nisuIzvrsili, stane } = require('./helpers/mreza-lazni');

async function objava(page, o) {
  const st = await pripremi(page, o);
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await expect(page.locator('#zajednica-page h1')).toHaveText('Naslov objave');
  // h1 stoji prije niti: čekaj nacrtanu nit (ili njezinu grešku), da negativne tvrdnje ne prođu uprazno.
  await expect(page.locator('#zajednica-page .mreza-kom').locator(':scope > .mreza-kom__popis, :scope > .mreza-kom__prazno, :scope > .mreza-ponovi')).toBeVisible();
  return st;
}
const nit = (page) => page.locator('#zajednica-page .mreza-kom');
const stavka = (page, id) => nit(page).locator('li[data-komentar="' + id + '"] > .mreza-kom__tijelo');
const polje = (page, ime = 'novi') => nit(page).locator('textarea[data-polje="' + ime + '"]');
const salji = (page, ime = 'novi') => nit(page).locator('form:has(textarea[data-polje="' + ime + '"]) button[type="submit"]');

/** Upiši, pa ostavi fokus u polju s izborom 2–5. */
async function upisi(p, tekst) {
  await p.fill(tekst);
  await p.evaluate((e) => { e.focus(); e.setSelectionRange(2, 5); });
}
const stanje = (p) => p.evaluate((e) => [document.activeElement === e, e.selectionStart, e.selectionEnd]);
/** Objava s komentarom `a`; čitanje nadimka stoji dok test ne zove `pusti()`. */
async function sporiNadimak(page) {
  let pusti;
  const brana = new Promise((ok) => { pusti = ok; });
  const st = await pripremi(page, { komentari: [kom('a')] });
  await page.route('**/rest/v1/profile_identity*', async (route) => {
    await brana;
    await route.fulfill({ status: 200, contentType: 'application/json', body: '[{"handle":"ana"}]' });
  });
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await expect(stavka(page, 'a').locator('.mreza-odgovori')).toBeVisible();
  return { st, pusti };
}

test.describe('komentari uz objavu', () => {
  test('tekst i autor su tekst (XSS); redoslijed, odgovori ispod roditelja, novi reci', async ({ page }) => {
    const st = await objava(page, { komentari: [kom('a', { tekst: XSS + '\ndrugi red', autor: XSS }), kom('b', { autor: null }), kom('c', { roditelj: 'a' })] });
    await expect(stavka(page, 'a').locator('.mreza-kom__tekst')).toHaveText(XSS + '\ndrugi red', { useInnerText: true });
    await expect(stavka(page, 'a').locator('.mreza-kom__autor')).toContainText('<img src=x');
    await expect(stavka(page, 'b').locator('.mreza-kom__autor')).toContainText('Igrač');
    await expect(nit(page).locator('li[data-komentar="a"] .mreza-kom__odgovori li[data-komentar="c"]')).toHaveCount(1);
    await expect(nit(page).locator('.mreza-kom__popis').first().locator(':scope > li')).toHaveCount(2);
    await nisuIzvrsili(page);
    expect(args(st, 'komentari_citaj')).toEqual([{ p_objava: ID }]);
    expect(st.errors).toEqual([]);
  });

  test('na odgovoru nema gumba „Odgovori"', async ({ page }) => {
    await objava(page, { komentari: [kom('a'), kom('c', { roditelj: 'a' })] });
    await expect(stavka(page, 'a').locator('.mreza-odgovori')).toHaveCount(1);
    await expect(stavka(page, 'c')).toContainText('Tekst c');
    await expect(stavka(page, 'c').locator('.mreza-odgovori')).toHaveCount(0);
  });

  test('povučen i uklonjen komentar su prazno mjesto; živi odgovor ostaje; vlastiti uklonjeni ima razlog', async ({ page }) => {
    await objava(page, { komentari: [
      kom('a', { stanje: 'povucena', tekst: null, autor: null }), kom('c', { roditelj: 'a' }),
      kom('d', { stanje: 'uklonjena', tekst: null, autor: null, moja: true, razlog: 'uvreda ' + XSS }),
      kom('e', { stanje: 'uklonjena', tekst: null, autor: null })
    ] });
    await expect(stavka(page, 'a')).toHaveText('Komentar je povučen');
    await expect(stavka(page, 'c')).toContainText('Tekst c');
    await expect(stavka(page, 'd')).toContainText('Komentar je uklonjen');
    await expect(stavka(page, 'd')).toContainText('Razlog: uvreda <img');
    await expect(stavka(page, 'e')).toHaveText('Komentar je uklonjen');
    await expect(stavka(page, 'a').locator('button')).toHaveCount(0);
    await nisuIzvrsili(page);
  });

  test('gost ne vidi polje ni „Odgovori", nego poziv na prijavu; „Prijavi" otvara prijavu u aplikaciju', async ({ page }) => {
    const st = await objava(page, { gost: true, komentari: [kom('a')] });
    await expect(nit(page).locator('.mreza-vrata')).toContainText('Prijavi se da bi pisao.');
    await expect(nit(page).locator('textarea')).toHaveCount(0);
    await expect(nit(page).locator('.mreza-odgovori')).toHaveCount(0);
    await page.waitForFunction(() => !!SokratAuth.getClient());
    await nit(page).locator('.mreza-prijavi-tekst').click();
    await expect(page.locator('#authModal')).toHaveClass(/is-open/);
    await expect(page.locator('#prijavaModal')).toHaveCount(0);
    expect(args(st, 'prijavi_tekst')).toEqual([]);
  });

  test('bez nadimka: poruka i put na profil, bez polja', async ({ page }) => {
    await objava(page, { bezNadimka: true });
    await expect(nit(page).locator('.mreza-vrata')).toContainText('Prije pisanja postavi nadimak.');
    await expect(nit(page).locator('textarea')).toHaveCount(0);
    await nit(page).locator('.mreza-nadimak-gumb').click();
    await expect(page.locator('#profile-page')).toHaveClass(/active/);
  });

  test('prazna nit; prazan tekst ne ide na mrežu; brojač; slanje pa nit iznova; odgovor nosi roditelja', async ({ page }) => {
    const st = await objava(page, { rpc: { komentiraj: (a, s) => {
      s.komentari = s.komentari.concat(kom('n' + s.komentari.length, { tekst: a.p_tekst, roditelj: a.p_roditelj, moja: true }));
      return { tijelo: { ok: true } };
    } } });
    await expect(nit(page).locator('.mreza-kom__prazno')).toHaveText('Još nema komentara.');
    await salji(page).click();
    await expect(nit(page).locator('.mreza-status.is-error')).toHaveText('Upiši od 1 do 1500 znakova.');
    await polje(page).fill('x'.repeat(1501));
    await expect(nit(page).locator('.mreza-brojac')).toHaveClass(/is-error/);
    await salji(page).click();
    expect(args(st, 'komentiraj')).toEqual([]);
    await polje(page).fill('Prvi');
    await expect(nit(page).locator('.mreza-brojac')).toHaveText('4 / 1500');
    await salji(page).click();
    await expect(stavka(page, 'n0')).toContainText('Prvi');
    await expect(polje(page)).toHaveValue('');
    await stavka(page, 'n0').locator('.mreza-odgovori').click();
    await expect(polje(page, 'n0')).toBeFocused();
    await polje(page, 'n0').fill('Drugi');
    await salji(page, 'n0').click();
    await expect(nit(page).locator('li[data-komentar="n0"] .mreza-kom__odgovori li')).toContainText('Drugi');
    await expect(polje(page, 'n0')).toHaveCount(0);
    expect(args(st, 'komentiraj')).toEqual([
      { p_cilj: 'objava', p_id: ID, p_tekst: 'Prvi', p_roditelj: null },
      { p_cilj: 'objava', p_id: ID, p_tekst: 'Drugi', p_roditelj: 'n0' }
    ]);
    expect(st.errors).toEqual([]);
  });

  test('nespremljen tekst preživi osvjezi() i promjenu jezika', async ({ page }) => {
    const st = await objava(page, { komentari: [kom('a')] });
    await polje(page).fill('nedovršeno');
    await stavka(page, 'a').locator('.mreza-odgovori').click();
    await polje(page, 'a').fill('nedovršen odgovor');
    await page.evaluate(() => window.SokratMreza.osvjezi());
    await expect(polje(page)).toHaveValue('nedovršeno');
    await expect(polje(page, 'a')).toHaveValue('nedovršen odgovor');
    await page.evaluate(() => setUiLang('en', true));
    await expect(nit(page).locator('h2')).toHaveText('Comments');
    await expect(polje(page)).toHaveValue('nedovršeno');
    expect(args(st, 'komentari_citaj')).toHaveLength(1);   // precrtavanje iz stanja, bez mreže
  });

  test('fokus i kursor u polju komentara prežive vanjski osvjezi()', async ({ page }) => {
    await objava(page, { komentari: [kom('a')] });
    await upisi(polje(page), 'nedovršeno');
    await page.evaluate(() => window.SokratMreza.osvjezi());
    expect(await stanje(polje(page))).toEqual([true, 2, 5]);
  });

  test('fokus i kursor u polju odgovora prežive vanjski osvjezi()', async ({ page }) => {
    await objava(page, { komentari: [kom('a')] });
    await stavka(page, 'a').locator('.mreza-odgovori').click();
    await upisi(polje(page, 'a'), 'nedovršen odgovor');
    await page.evaluate(() => window.SokratMreza.osvjezi());
    expect(await stanje(polje(page, 'a'))).toEqual([true, 2, 5]);
  });

  test('fokus i kursor prežive promjenu jezika', async ({ page }) => {
    await objava(page, { komentari: [kom('a')] });
    await upisi(polje(page), 'nedovršeno');
    await page.evaluate(() => setUiLang('en', true));
    await expect(nit(page).locator('h2')).toHaveText('Comments');
    expect(await stanje(polje(page))).toEqual([true, 2, 5]);
  });

  test('„Odgovori" prije nadimka: polje dobije fokus kad se nacrta', async ({ page }) => {
    const { pusti } = await sporiNadimak(page);
    await stavka(page, 'a').locator('.mreza-odgovori').click();
    await expect(polje(page, 'a')).toHaveCount(0);
    pusti();
    await expect(polje(page, 'a')).toBeFocused();
  });

  test('„Odgovori" prije nadimka: fokus se ne krade iz polja u koje je korisnik prešao', async ({ page }) => {
    const { pusti } = await sporiNadimak(page);
    await stavka(page, 'a').locator('.mreza-odgovori').click();
    await page.evaluate(() => {
      const i = document.createElement('input');
      i.id = 'drugoPolje';
      document.getElementById('zajednica-page').prepend(i);
    });
    await page.locator('#drugoPolje').click();
    pusti();
    await expect(polje(page, 'a')).toBeVisible();
    await expect(page.locator('#drugoPolje')).toBeFocused();
  });

  test('„Odgovori" prije nadimka: odlazak s ekrana poništava čekanje', async ({ page }) => {
    const { st, pusti } = await sporiNadimak(page);
    await stavka(page, 'a').locator('.mreza-odgovori').click();
    await page.evaluate(() => navigateTo('materials'));
    await expect(page.locator('#zajednica-page')).not.toHaveClass(/active/);
    // povratak PRIJE nego nadimak stigne: ista nit, novi ekran
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(stavka(page, 'a').locator('.mreza-odgovori')).toBeVisible();
    pusti();
    await expect(polje(page, 'a')).toBeVisible();
    await expect(polje(page, 'a')).not.toBeFocused();
  });

  test('povratak na objavu čita nit iznova i čuva tekst', async ({ page }) => {
    const st = await objava(page, {});
    await polje(page).fill('ostaje');
    await idi(page, '#/zajednica/' + st.sid);
    st.komentari = [kom('z')];
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(stavka(page, 'z')).toContainText('Tekst z');
    await expect(polje(page)).toHaveValue('ostaje');
  });

  test('svaka greška upisa ima svoju rečenicu (i 53400 s HTTP 500)', async ({ page }) => {
    const slucajevi = [
      [500, '53400', 'komentar_limit: previše komentara u 24 sata', 'Dosegnut je broj komentara u 24 sata.'],
      [500, '53400', 'komentar_puno: rasprava je dosegla', 'Ovdje više ne stane komentara.'],
      [400, '22023', 'komentar_razina: najviše dvije razine', 'Na odgovor se ne može odgovoriti.'],
      [400, '22023', 'komentar_tekst: nedopušteni znakovi', 'Tekst sadrži nedopuštene znakove.'],
      [400, '22023', 'komentar_tekst: duljina od 1 do 1500 znakova', 'Upiši od 1 do 1500 znakova.'],
      [403, '42501', 'objava_zabrana: objavljivanje ti je privremeno onemogućeno', 'Objavljivanje ti je privremeno onemogućeno.'],
      [403, '42501', 'auth_required', 'Prijavi se ponovno pa pokušaj još jednom.'],
      [500, 'P0002', 'objava_nema', 'Ovaj materijal nije dostupan.'],
      [500, 'XX000', 'puklo', 'Nešto je pošlo po zlu. Pokušaj ponovno.']
    ];
    let n = 0;
    await objava(page, { rpc: { komentiraj: () => ({ status: slucajevi[n][0], tijelo: { code: slucajevi[n][1], message: slucajevi[n][2] } }) } });
    await polje(page).fill('moj tekst');
    for (n = 0; n < slucajevi.length; n++) {
      await salji(page).click();
      await expect(nit(page).locator('.mreza-status.is-error')).toHaveText(slucajevi[n][3]);
      await expect(salji(page)).toBeEnabled();
      await expect(polje(page)).toHaveValue('moj tekst');
    }
  });

  test('čitanje niti padne pa „Pokušaj ponovno"', async ({ page }) => {
    let n = 0;
    await objava(page, { rpc: { komentari_citaj: (a, s, zadano) => (++n === 1 ? { status: 500, tijelo: { code: '53400', message: 'previše' } } : zadano()) } });
    await expect(nit(page).locator('.mreza-status.is-error')).toContainText('Previše zahtjeva');
    await nit(page).locator('.mreza-ponovi').click();
    await expect(polje(page)).toBeVisible();
  });

  test('vlastiti: „Povuci" uz potvrdu, bez „Prijavi"', async ({ page }) => {
    const st = await objava(page, { komentari: [kom('a', { moja: true })], rpc: { povuci_komentar: (a, s) => { s.komentari = []; return { tijelo: { ok: true } }; } } });
    await expect(stavka(page, 'a').locator('.mreza-prijavi-tekst')).toHaveCount(0);
    await stavka(page, 'a').locator('.mreza-povuci').click();
    await page.locator('sokrat-confirm [data-confirm-cancel], sokrat-confirm button').first().click();
    expect(args(st, 'povuci_komentar')).toEqual([]);
    await stavka(page, 'a').locator('.mreza-povuci').click();
    await page.locator('sokrat-confirm button', { hasText: 'Povuci' }).click();
    await expect(nit(page).locator('.mreza-kom__prazno')).toBeVisible();
    expect(args(st, 'povuci_komentar')).toEqual([{ p_id: 'a' }]);
  });

  test('prijava komentara: razlozi bez autorskih prava, zove prijavi_tekst; dijalog objave kao prije', async ({ page }) => {
    let nova = true;
    const st = await objava(page, { komentari: [kom('a')], rpc: { prijavi_tekst: () => ({ tijelo: { ok: true, nova } }) } });
    const modal = page.locator('#prijavaModal');
    const opcije = () => modal.locator('option').evaluateAll((o) => o.map((x) => x.value));
    await stavka(page, 'a').locator('.mreza-prijavi-tekst').click();
    await expect(modal.locator('h3')).toHaveText('Prijavi komentar');
    expect(await opcije()).toEqual(['', 'netocno', 'spam', 'uvredljivo', 'ostalo']);
    await modal.locator('select').selectOption('spam');
    await modal.locator('button[type="submit"]').click();
    await expect(modal.locator('.auth-modal__status')).toHaveText('Prijava je poslana. Hvala.');
    await modal.locator('.auth-modal__close').click();
    nova = false;
    await stavka(page, 'a').locator('.mreza-prijavi-tekst').click();
    await modal.locator('select').selectOption('spam');
    await modal.locator('button[type="submit"]').click();
    await expect(modal.locator('.auth-modal__status')).toHaveText('Ovo si već prijavio.');
    await modal.locator('.auth-modal__close').click();
    expect(args(st, 'prijavi_tekst')[0]).toEqual({ p_vrsta: 'komentar', p_id: 'a', p_razlog: 'spam', p_napomena: null });

    // objava: isti dijalog, stari put netaknut
    await page.locator('#zajednica-page .mreza-prijavi').click();
    await expect(modal.locator('h3')).toHaveText('Prijavi materijal');
    expect(await opcije()).toEqual(['', 'autorska_prava', 'netocno', 'spam', 'uvredljivo', 'ostalo']);
    await modal.locator('select').selectOption('autorska_prava');
    await modal.locator('button[type="submit"]').click();
    await expect(modal.locator('.auth-modal__status')).toHaveText('Prijava je poslana. Hvala.');
    expect(args(st, 'prijavi_objavu')).toEqual([{ p_id: ID, p_razlog: 'autorska_prava', p_napomena: null }]);
    expect(args(st, 'prijavi_tekst')).toHaveLength(2);
  });

  test('stara ruta objave radi, mrvica „Materijal"; rasprava se ne čita', async ({ page }) => {
    const st = await objava(page, {});
    await expect(page.locator('#zajednica-page a[data-mod="flashcards"]')).toBeVisible();
    await expect(page.locator('#crumbs .crumb-current')).toHaveText('Materijal');
    await expect(page).toHaveURL(new RegExp('#/zajednica/' + st.sid + '/' + ID + '$'));
    expect(args(st, 'rasprava_citaj')).toEqual([]);
    expect(args(st, 'objava_citaj')).toEqual([{ p_id: ID }]);
  });

  test('320 px: bez vodoravnog pomaka, ciljevi dodira', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await objava(page, { komentari: [kom('a', { tekst: 'a'.repeat(400), autor: 'vrlo_dugacak_nadimak_bez_razmaka_1234567890' }), kom('c', { roditelj: 'a', moja: true, tekst: 'b'.repeat(300) })] });
    await stavka(page, 'a').locator('.mreza-odgovori').click();
    await expect(polje(page, 'a')).toBeVisible();
    await stane(page);
  });

  test('ista nit uz raspravu šalje p_cilj „rasprava"', async ({ page }) => {
    const st = await pripremi(page, {});
    await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
    await polje(page).fill('odgovor');
    await salji(page).click();
    await expect(polje(page)).toHaveValue('');
    expect(args(st, 'komentiraj')).toEqual([{ p_cilj: 'rasprava', p_id: TEMA, p_tekst: 'odgovor', p_roditelj: null }]);
    expect(args(st, 'rasprava_citaj')).toHaveLength(2);
    expect(args(st, 'komentari_citaj')).toEqual([]);
  });
});
