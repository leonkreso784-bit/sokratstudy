// MREŽA M4/3: rasprava zajednice predmeta. Lažni Supabase: `helpers/mreza-lazni.js`.
const { test, expect } = require('@playwright/test');
const { ID, TEMA, XSS, kom, tema, pripremi, idi, args, nisuIzvrsili, stane } = require('./helpers/mreza-lazni');

const stranica = (page) => page.locator('#zajednica-page');
const retci = (page) => stranica(page).locator('a.mreza-tema');
const clanak = (page) => stranica(page).locator('.mreza-clanak');
const forma = (page) => stranica(page).locator('.mreza-nova-forma');
const redakTeme = (i, dodatno) => Object.assign(tema({ id: TEMA.slice(0, -2) + String(10 + i), naslov: 'Tema ' + i, pocetak: 'Početak ' + i }), dodatno);
const popisOd = (sve) => (a, st) => ({ tijelo: { predmet: st.sid, od: a.p_offset, ukupno: sve.length, rasprave: sve.slice(a.p_offset, a.p_offset + 20) } });

async function popis(page, o) {
  const st = await pripremi(page, o);
  await idi(page, '#/zajednica/' + st.sid + '/rasprava');
  await expect(stranica(page).locator('.mreza-filtri')).toBeVisible();
  // Filtri stoje i dok piše „Učitavanje": negativne tvrdnje o popisu smiju tek poslije.
  await expect(stranica(page).locator('.mreza-status', { hasText: 'Učitavanje' })).toHaveCount(0);
  return st;
}
async function jedna(page, o) {
  const st = await pripremi(page, o);
  await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
  await expect(clanak(page)).toBeVisible();
  return st;
}

test('mjerenje: popis i rasprava broje se jednom po otvaranju; filtar ne broji, a ni tko ode prije odgovora', async ({ page }) => {
  let pusti = null;
  const st = await pripremi(page, { rpc: { rasprava_popis: async (a, s) => {
    if (pusti) await pusti.ceka;
    return popisOd([redakTeme(1)])(a, s);
  } } });
  await page.evaluate(() => { window.__ev = []; window.SokratMetrika.dogadaj = (i, p) => { window.__ev.push([i, p]); return true; }; });
  const posjeti = () => page.evaluate(() => window.__ev.filter((e) => e[0] === 'mreza_rasprava').map((e) => e[1]));
  const popisPosjet = { predmet: st.sid, sto: 'popis', prijavljen: await page.evaluate(() => (SokratAuth.getUser() ? 1 : 0)) };
  await idi(page, '#/zajednica/' + st.sid + '/rasprava');
  await expect(retci(page)).toHaveCount(1);
  await stranica(page).locator('[data-filtar="pitanje"]').click();
  await expect(retci(page)).toHaveCount(1);
  expect(await posjeti()).toEqual([popisPosjet]);
  await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
  await expect(clanak(page)).toBeVisible();
  expect(await posjeti()).toEqual([popisPosjet, Object.assign({}, popisPosjet, { sto: 'jedna' })]);
  // popis zapne, korisnik ode na materijale: zakašnjeli odgovor nije posjet
  let ok;
  pusti = { ceka: new Promise((r) => { ok = r; }) };
  await idi(page, '#/zajednica/' + st.sid + '/rasprava');
  await idi(page, '#/zajednica/' + st.sid);
  const stigao = page.waitForResponse((r) => r.url().includes('/rpc/rasprava_popis'));
  ok();
  await stigao;
  await page.waitForTimeout(200);
  expect(await posjeti()).toHaveLength(2);
});

test.describe('popis rasprava', () => {
  test('kartice „Materijali | Rasprava" na oba popisa; prazno stanje', async ({ page }) => {
    const st = await pripremi(page);
    await idi(page, '#/zajednica/' + st.sid);
    const nav = stranica(page).locator('.mreza-kartice');
    await expect(nav.locator('a')).toHaveText(['Materijali', 'Rasprava']);
    await expect(nav.locator('[aria-current="page"]')).toHaveText('Materijali');
    await nav.locator('a', { hasText: 'Rasprava' }).click();
    await expect(page).toHaveURL(new RegExp('#/zajednica/' + st.sid + '/rasprava$'));
    await expect(nav.locator('[aria-current="page"]')).toHaveText('Rasprava');
    await expect(stranica(page).locator('.mreza-poruka h2')).toHaveText('Još nema rasprava');
    await expect(stranica(page).locator('.mreza-poruka p')).toHaveText('Postavi prvo pitanje.');
    await expect(page.locator('#crumbs .crumb-current')).toHaveText('Rasprava');
    await nav.locator('a', { hasText: 'Materijali' }).click();
    await expect(page).toHaveURL(new RegExp('#/zajednica/' + st.sid + '$'));
    expect(st.errors).toEqual([]);
  });

  test('redak: vrsta, naslov, autor, broj odgovora, Riješeno, rok, početak; XSS je tekst', async ({ page }) => {
    const st = await popis(page, { rpc: { rasprava_popis: popisOd([
      redakTeme(1, { naslov: 'Naslov ' + XSS, pocetak: XSS, autor: XSS, odgovora: 3, rijeseno: true }),
      redakTeme(2, { vrsta: 'rok', rok: '2027-01-15', autor: null })
    ]) } });
    await expect(retci(page)).toHaveCount(2);
    const r = retci(page).first();
    await expect(r.locator('h3')).toHaveText('Naslov ' + XSS);
    await expect(r).toContainText('Pitanje');
    await expect(r).toContainText('Odgovora: 3');
    await expect(r.locator('.mreza-oznaka')).toHaveText('Riješeno');
    await expect(r.locator('.mreza-pocetak')).toHaveText(XSS);
    await expect(retci(page).nth(1)).toContainText('Rok: 15. sij 2027.');
    await expect(retci(page).nth(1)).toContainText('Igrač');
    await expect(retci(page).nth(1).locator('.mreza-oznaka')).toHaveCount(0);
    await expect(r).toHaveAttribute('href', '#/zajednica/' + st.sid + '/rasprava/' + redakTeme(1).id);
    await nisuIzvrsili(page);
  });

  test('filtri idu u RPC; „Učitaj još" po 20', async ({ page }) => {
    const sve = Array.from({ length: 21 }, (_, i) => redakTeme(i));
    const st = await popis(page, { rpc: { rasprava_popis: popisOd(sve) } });
    await expect(retci(page)).toHaveCount(20);
    await stranica(page).locator('.mreza-jos').click();
    await expect(retci(page)).toHaveCount(21);
    await expect(stranica(page).locator('.mreza-jos')).toHaveCount(0);
    const f = (ime) => stranica(page).locator('[data-filtar="' + ime + '"]');
    for (const ime of ['pitanje', 'savjet', 'rok', 'bez', 'sve']) {
      await f(ime).click();
      await expect(f(ime)).toHaveAttribute('aria-pressed', 'true');
      await expect(f(ime)).toBeFocused();
    }
    const a = args(st, 'rasprava_popis');
    expect(a.map((x) => [x.p_vrsta, x.p_bez_odgovora, x.p_offset])).toEqual([
      [null, false, 0], [null, false, 20], ['pitanje', false, 0], ['savjet', false, 0], ['rok', false, 0], ['rok', true, 0], [null, true, 0]
    ]);
  });

  test('greška pa „Pokušaj ponovno"; predmet bez zajednice ima svoju rečenicu', async ({ page }) => {
    let n = 0;
    await popis(page, { rpc: { rasprava_popis: (a, st) => (++n === 1 ? { status: 400, tijelo: { code: '22023', message: 'objava_predmet: nepoznat predmet' } } : popisOd([redakTeme(1)])(a, st)) } });
    await expect(stranica(page).locator('.mreza-poruka h2')).toHaveText('Ovaj predmet nema zajednicu.');
    await stranica(page).locator('.mreza-poruka .cta-button.primary').click();
    await expect(retci(page)).toHaveCount(1);
  });

  test('promjena jezika precrta iz stanja bez mreže', async ({ page }) => {
    const st = await popis(page, { rpc: { rasprava_popis: popisOd([redakTeme(1)]) } });
    await expect(retci(page)).toHaveCount(1);
    await page.evaluate(() => setUiLang('en', true));
    await expect(stranica(page).locator('.mreza-kartice a')).toHaveText(['Materials', 'Discussion']);
    await expect(retci(page)).toContainText('Answers: 0');
    expect(args(st, 'rasprava_popis')).toHaveLength(1);
  });
});

test.describe('moje rasprave i uklonjeni komentari', () => {
  const otvoriMoje = (page) => stranica(page).locator('[data-filtar="moje"]').click();
  const moje = (st) => [
    Object.assign(tema({ id: TEMA, predmet: st.sid, moja: true, naslov: 'Živa tema' }), { stanje: 'ziva', razlog: null }),
    Object.assign(tema({ id: TEMA.slice(0, -1) + '4', predmet: st.sid, moja: true, naslov: 'Uklonjena ' + XSS }), { stanje: 'uklonjena', razlog: 'Uvreda ' + XSS }),
    Object.assign(tema({ id: TEMA.slice(0, -1) + '5', predmet: st.sid, moja: true, naslov: '' }), { stanje: 'povucena', razlog: null })
  ];
  const uklonjen = (st, dodatno) => Object.assign({ id: 'k', razlog: 'Spam ' + XSS, objavljeno: '2026-12-01T10:00:00Z', uklonjeno: '2026-12-02T10:00:00Z',
    predmet: st.sid, rasprava: null, objava: null, naslov: null }, dodatno);

  test('gost nema ulaz i ne zove RPC-ove', async ({ page }) => {
    const st = await popis(page, { gost: true });
    await expect(stranica(page).locator('[data-filtar="sve"]')).toBeVisible();
    await expect(stranica(page).locator('[data-filtar="moje"]')).toHaveCount(0);
    expect(args(st, 'moje_rasprave').concat(args(st, 'moji_uklonjeni_komentari'))).toEqual([]);
  });

  test('uklonjena nosi oznaku i razlog, povučena zamjenski naslov, živa vodi na raspravu', async ({ page }) => {
    const st = await popis(page, { rpc: { moje_rasprave: (a, s) => ({ tijelo: moje(s) }) } });
    await otvoriMoje(page);
    await expect(stranica(page).locator('[data-filtar="moje"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(stranica(page).locator('[data-filtar="sve"]')).toHaveAttribute('aria-pressed', 'false');
    const kartice = stranica(page).locator('.mreza-moja');
    await expect(kartice).toHaveCount(2);
    await expect(kartice.first()).toContainText('Uklonjena');
    await expect(kartice.first().locator('h3')).toHaveText('Uklonjena ' + XSS);
    await expect(kartice.first().locator('.mreza-razlog')).toHaveText('Razlog: Uvreda ' + XSS);
    await expect(kartice.nth(1)).toContainText('Povučena');
    await expect(kartice.nth(1).locator('h3')).toHaveText('(povučena rasprava)');
    await expect(retci(page)).toHaveCount(1);
    await expect(stranica(page).locator('.mreza-uklonjeni')).toHaveCount(0);   // prazan niz = bez odjeljka
    await nisuIzvrsili(page);
    await retci(page).click();
    await expect(page).toHaveURL(new RegExp('#/zajednica/' + st.sid + '/rasprava/' + TEMA + '$'));
  });

  test('uklonjeni komentari: razlog i bez cilja; poveznica na raspravu i na objavu', async ({ page }) => {
    const st = await popis(page, { rpc: { moji_uklonjeni_komentari: (a, s) => ({ tijelo: [
      uklonjen(s, {}), uklonjen(s, { rasprava: TEMA, naslov: 'Tema ' + XSS }), uklonjen(s, { objava: ID, naslov: 'Objava X' })
    ] }) } });
    await otvoriMoje(page);
    const li = stranica(page).locator('.mreza-uklonjeni li');
    await expect(li).toHaveCount(3);
    await expect(li.first().locator('.mreza-razlog')).toHaveText('Razlog: Spam ' + XSS);
    await expect(li.first()).toContainText('Rasprava više nije dostupna.');
    await expect(li.first().locator('a')).toHaveCount(0);
    await expect(li.nth(1).locator('a')).toHaveText('Tema ' + XSS);
    await expect(li.nth(1).locator('a')).toHaveAttribute('href', '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
    await expect(li.nth(2).locator('a')).toHaveAttribute('href', '#/zajednica/' + st.sid + '/' + ID);
    await expect(stranica(page).locator('.mreza-moje-prazno')).toHaveText('Još nemaš rasprava.');
    await nisuIzvrsili(page);
    await page.setViewportSize({ width: 320, height: 568 });
    await stane(page);
  });

  const mk = (n, d) => Object.assign({ id: 'k' + n, tekst: 'Moj ' + n, objavljeno: '2026-12-01T10:00:00Z', predmet: null, rasprava: null, objava: null, naslov: null }, d);
  const mojiKom = (page) => stranica(page).locator('.mreza-moji-kom');
  const povuci = async (page, li) => { await li.locator('.mreza-povuci').click(); await page.locator('#confirmDialog .sokrat-confirm__ok').click(); };

  test('moji komentari: tekst, poveznica ili objašnjenje; povlačenje ispod nestale objave miče redak', async ({ page }) => {
    const st = await popis(page, { rpc: { moji_komentari: (a, s) => ({ tijelo: { od: 0, ukupno: 3, komentari: [
      mk(1, { predmet: s.sid, tekst: 'Nestao cilj ' + XSS }), mk(2, { predmet: s.sid, rasprava: TEMA, naslov: 'Tema ' + XSS }), mk(3, { predmet: s.sid, objava: ID, naslov: 'Objava X' })] } }) } });
    await expect(stranica(page).locator('[data-filtar="moje"]')).toHaveText('Moje');
    await otvoriMoje(page);
    await expect(mojiKom(page).locator('h2')).toHaveText('Moji komentari');
    const li = mojiKom(page).locator('li');
    await expect(li).toHaveCount(3);
    await expect(li.first().locator('.mreza-kom__tekst')).toHaveText('Nestao cilj ' + XSS);
    await expect(li.first()).toContainText('drugi ovaj komentar ne vide');
    await expect(li.first().locator('a')).toHaveCount(0);
    await expect(li.nth(1).locator('a')).toHaveAttribute('href', '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
    await expect(li.nth(2).locator('a')).toHaveAttribute('href', '#/zajednica/' + st.sid + '/' + ID);
    await expect(mojiKom(page).locator('.mreza-jos')).toHaveCount(0);
    await nisuIzvrsili(page);
    await page.setViewportSize({ width: 320, height: 568 });
    await stane(page);
    await li.first().locator('.mreza-povuci').click();
    await page.locator('#confirmDialog .sokrat-confirm__cancel').click();
    expect(args(st, 'povuci_komentar')).toEqual([]);
    await povuci(page, li.first());
    await expect(li).toHaveCount(2);
    await expect(mojiKom(page).locator('.mreza-status[role="status"]')).toHaveText('Komentar je povučen.');
    await expect(mojiKom(page).locator('h2')).toBeFocused();
    expect(args(st, 'povuci_komentar')).toEqual([{ p_id: 'k1' }]);
    expect(st.errors).toEqual([]);
  });

  test('moji komentari: povlačenje pa „Učitaj još" ništa ne preskoči', async ({ page }) => {
    const svi = Array.from({ length: 22 }, (_, i) => mk(i));
    const st = await popis(page, { rpc: {
      moji_komentari: (a) => ({ tijelo: { od: a.p_offset, ukupno: svi.length, komentari: svi.slice(a.p_offset, a.p_offset + 20) } }),
      povuci_komentar: (a) => { svi.splice(svi.findIndex((x) => x.id === a.p_id), 1); return { tijelo: { ok: true } }; }
    } });
    await otvoriMoje(page);
    const li = mojiKom(page).locator('li');
    await expect(li).toHaveCount(20);
    await povuci(page, li.nth(4));
    await expect(li).toHaveCount(19);
    await mojiKom(page).locator('.mreza-jos').click();
    await expect(li).toHaveCount(21);
    await expect(mojiKom(page).locator('.mreza-jos')).toHaveCount(0);
    expect(await li.locator('.mreza-kom__tekst').allTextContents()).toEqual(svi.map((x) => x.tekst));
    expect(args(st, 'moji_komentari')).toEqual([{ p_offset: 0 }, { p_offset: 19 }]);
  });

  test('moji komentari: već nestao redak se miče, druga greška ga ostavlja; pad popisa ne skriva ostalo', async ({ page }) => {
    let g = { code: 'XX000', message: 'puklo' }, pada = false;
    const st = await popis(page, { rpc: {
      moje_rasprave: (a, s) => ({ tijelo: moje(s) }),
      moji_komentari: () => (pada ? { status: 404, tijelo: { code: 'PGRST202', message: 'Could not find the function' } } : { tijelo: { od: 0, ukupno: 1, komentari: [mk(1)] } }),
      povuci_komentar: () => ({ status: 500, tijelo: g })
    } });
    await otvoriMoje(page);
    const li = mojiKom(page).locator('li');
    await povuci(page, li.first());
    await expect(mojiKom(page).locator('.is-error')).toBeVisible();
    await expect(li.first().locator('.mreza-povuci')).toBeEnabled();
    g = { code: 'P0002', message: 'komentar_nema' };
    await povuci(page, li.first());
    await expect(li).toHaveCount(0);
    await expect(mojiKom(page).locator('.is-error')).toHaveText('Ovog komentara više nema.');
    pada = true;
    await otvoriMoje(page);
    await otvoriMoje(page);
    await expect(mojiKom(page).locator('.is-error')).toBeVisible();
    await expect(stranica(page).locator('.mreza-moja')).toHaveCount(2);
    pada = false;
    await mojiKom(page).locator('.mreza-jos').click();
    await expect(li).toHaveCount(1);
    expect(st.errors).toEqual([]);
  });

  test('„Bez odgovora" iz „Mojih" uključuje filtar, i kad je već bio uključen', async ({ page }) => {
    const st = await popis(page, {});
    const f = (ime) => stranica(page).locator('[data-filtar="' + ime + '"]');
    const zadnji = () => args(st, 'rasprava_popis').slice(-1)[0];
    await f('bez').click();
    await expect(f('bez')).toHaveAttribute('aria-pressed', 'true');
    for (let i = 0; i < 2; i++) {
      await otvoriMoje(page);
      await expect(f('bez')).toHaveAttribute('aria-pressed', 'false');
      const prije = args(st, 'rasprava_popis').length;
      await f('bez').click();
      await expect(f('bez')).toHaveAttribute('aria-pressed', 'true');
      await expect(f('moje')).toHaveAttribute('aria-pressed', 'false');
      await expect.poll(() => args(st, 'rasprava_popis').length).toBe(prije + 1);
      expect(zadnji().p_bez_odgovora).toBe(true);
    }
    // izvan „Mojih" isti gumb i dalje gasi
    await f('bez').click();
    await expect(f('bez')).toHaveAttribute('aria-pressed', 'false');
    await expect.poll(() => zadnji().p_bez_odgovora).toBe(false);
  });

  test('pad jednog RPC-a ne skriva drugi', async ({ page }) => {
    let prvi = true;
    const st = await popis(page, { rpc: {
      moje_rasprave: (a, s) => (prvi ? { status: 500, tijelo: { code: 'XX000', message: 'puklo' } } : { tijelo: moje(s) }),
      moji_uklonjeni_komentari: (a, s) => (prvi ? { tijelo: [uklonjen(s, {})] } : { status: 500, tijelo: { code: 'XX000', message: 'puklo' } })
    } });
    await otvoriMoje(page);
    await expect(stranica(page).locator('.mreza-uklonjeni li')).toHaveCount(1);
    await expect(stranica(page).locator('.mreza-poruka h2')).toHaveText('Moje rasprave');
    prvi = false;
    await idi(page, '#/zajednica/' + st.sid);
    await idi(page, '#/zajednica/' + st.sid + '/rasprava');
    await expect(stranica(page).locator('.mreza-moja')).toHaveCount(2);
    await expect(stranica(page).locator('.mreza-poruka h2')).toHaveText('Uklonjeni komentari');
  });

  test('razlog uklonjenog komentara autor vidi i u niti rasprave', async ({ page }) => {
    await jedna(page, { tema: { komentari: [kom('a', { stanje: 'uklonjena', tekst: null, autor: null, moja: true, razlog: 'Razlog ' + XSS })] } });
    await expect(stranica(page).locator('li[data-komentar="a"]')).toContainText('Razlog: Razlog ' + XSS);
    await nisuIzvrsili(page);
  });
});

test.describe('nova rasprava', () => {
  test('gost vidi poziv na prijavu, bez obrasca', async ({ page }) => {
    await popis(page, { gost: true });
    await stranica(page).locator('.mreza-nova').click();
    await expect(stranica(page).locator('.mreza-vrata')).toContainText('Prijavi se da bi pisao.');
    await expect(forma(page)).toHaveCount(0);
  });

  test('bez nadimka: poruka, bez obrasca', async ({ page }) => {
    await popis(page, { bezNadimka: true });
    await stranica(page).locator('.mreza-nova').click();
    await expect(stranica(page).locator('.mreza-vrata')).toContainText('Prije pisanja postavi nadimak.');
    await expect(forma(page)).toHaveCount(0);
  });

  test('provjere prije mreže; datum samo za rok i obavezan; unos preživi precrtavanje; objava otvara temu', async ({ page }) => {
    const st = await popis(page, {});
    await stranica(page).locator('.mreza-nova').click();
    await expect(forma(page)).toBeVisible();
    const datum = forma(page).locator('input[type="date"]');
    await expect(datum).toBeHidden();
    await forma(page).locator('input[type="text"]').fill('abc');
    await forma(page).locator('button[type="submit"]').click();
    await expect(forma(page).locator('.mreza-status.is-error')).toHaveText('Naslov: 5 do 150 znakova, jedan redak, sa slovom ili brojkom.');
    await forma(page).locator('select').selectOption('rok');
    await expect(datum).toBeVisible();
    await forma(page).locator('input[type="text"]').fill('Prijava ispita ' + XSS);
    await forma(page).locator('textarea').fill('Opis\nroka');
    await forma(page).locator('button[type="submit"]').click();
    await expect(forma(page).locator('.mreza-status.is-error')).toHaveText('Odaberi datum unutar dvije godine.');
    await datum.fill('2027-02-01');
    await forma(page).locator('textarea').focus();
    await page.evaluate(() => window.SokratMreza.osvjezi());
    await expect(forma(page).locator('input[type="text"]')).toHaveValue('Prijava ispita ' + XSS);
    await expect(forma(page).locator('textarea')).toHaveValue('Opis\nroka');
    await expect(forma(page).locator('select')).toHaveValue('rok');
    await expect(datum).toHaveValue('2027-02-01');
    expect(args(st, 'rasprava_objavi')).toEqual([]);
    // odlazak i povratak na popis ne briše unos
    await idi(page, '#/zajednica/' + st.sid);
    await idi(page, '#/zajednica/' + st.sid + '/rasprava');
    await expect(forma(page).locator('textarea')).toHaveValue('Opis\nroka');
    await forma(page).locator('button[type="submit"]').click();
    await expect(page).toHaveURL(new RegExp('/rasprava/' + TEMA + '$'));
    await expect(clanak(page)).toBeVisible();
    expect(args(st, 'rasprava_objavi')).toEqual([{ p_subject: st.sid, p_vrsta: 'rok', p_naslov: 'Prijava ispita ' + XSS, p_tekst: 'Opis\nroka', p_rok: '2027-02-01' }]);
    await nisuIzvrsili(page);
  });

  test('fokus i kursor u naslovu i tekstu prežive vanjski osvjezi() i promjenu jezika', async ({ page }) => {
    await popis(page, {});
    await stranica(page).locator('.mreza-nova').click();
    for (const sel of ['input[type="text"]', 'textarea']) {
      const p = forma(page).locator(sel);
      await p.fill('nedovršen unos');
      await p.evaluate((e) => { e.focus(); e.setSelectionRange(2, 5); });
      const stanje = () => p.evaluate((e) => [document.activeElement === e, e.selectionStart, e.selectionEnd]);
      await page.evaluate(() => window.SokratMreza.osvjezi());
      expect(await stanje()).toEqual([true, 2, 5]);
      await page.evaluate(() => setUiLang(getUiLang() === 'hr' ? 'en' : 'hr', true));
      expect(await stanje()).toEqual([true, 2, 5]);
    }
  });

  test('greške objave imaju svoje rečenice', async ({ page }) => {
    const slucajevi = [
      [500, '53400', 'rasprava_limit: previše rasprava u 24 sata', 'Dosegnut je broj rasprava u 24 sata.'],
      [400, '22023', 'rasprava_naslov: jedan redak', 'Naslov: 5 do 150 znakova, jedan redak, sa slovom ili brojkom.'],
      [400, '22023', 'rasprava_tekst: nedopušteni znakovi', 'Tekst sadrži nedopuštene znakove.'],
      [400, '22023', 'rasprava_rok: datum izvan raspona', 'Odaberi datum unutar dvije godine.'],
      [403, '42501', 'objava_nadimak: prvo postavi nadimak', 'Prvo postavi nadimak. Objave izlaze pod njim.']
    ];
    let n = 0;
    await popis(page, { rpc: { rasprava_objavi: () => ({ status: slucajevi[n][0], tijelo: { code: slucajevi[n][1], message: slucajevi[n][2] } }) } });
    await stranica(page).locator('.mreza-nova').click();
    await forma(page).locator('input[type="text"]').fill('Dovoljno dug naslov');
    for (n = 0; n < slucajevi.length; n++) {
      await forma(page).locator('button[type="submit"]').click();
      await expect(forma(page).locator('.mreza-status.is-error')).toHaveText(slucajevi[n][3]);
      await expect(forma(page).locator('button[type="submit"]')).toBeEnabled();
    }
  });
});

test.describe('jedna rasprava', () => {
  test('naslov, tekst i autor su tekst (XSS); prijelomi redaka', async ({ page }) => {
    const st = await jedna(page, { tema: { naslov: 'Naslov ' + XSS, tekst: XSS + '\ndrugi red', autor: XSS } });
    await expect(clanak(page).locator('h2')).toHaveText('Naslov ' + XSS);
    await expect(clanak(page).locator('.mreza-kom__tekst')).toHaveText(XSS + '\ndrugi red', { useInnerText: true });
    await expect(clanak(page)).toContainText('<img src=x');
    await nisuIzvrsili(page);
    expect(args(st, 'rasprava_citaj')).toEqual([{ p_id: TEMA }]);
    await expect(page.locator('#crumbs .crumb-current')).toHaveText('Tema');
    await page.evaluate(() => goBack());
    await expect(page).toHaveURL(/\/rasprava$/);
    expect(st.errors).toEqual([]);
  });

  // GA4 uz pristanak šalje `page_title`: korisnički tekst ne smije u naslov dokumenta.
  test('document.title ne nosi naslov rasprave, nadimak ni komentar', async ({ page }) => {
    await jedna(page, { tema: { naslov: 'TAJNI_NASLOV_42', autor: 'tajni_nadimak_42', tekst: 'TAJNI_TEKST_42',
      komentari: [kom('a', { tekst: 'TAJNI_KOMENTAR_42', autor: 'tajni_nadimak_42' })] } });
    await expect(stranica(page).locator('li[data-komentar="a"]')).toBeVisible();
    const naslov = await page.title();
    expect(naslov).toContain('Sokrat Study');
    expect(naslov).not.toMatch(/tajni/i);
  });

  test('autor pitanja prihvaća samo komentar prve razine; prihvaćen je označen i prvi; „Poništi"', async ({ page }) => {
    const komentari = [kom('a'), kom('b'), kom('c', { roditelj: 'a' }), kom('d', { stanje: 'povucena', tekst: null }), kom('e', { roditelj: 'd' })];
    const st = await jedna(page, { tema: { moja: true, komentari }, rpc: { prihvati_odgovor: (a, s) => { s.tema.prihvacen = a.p_komentar; return { tijelo: { ok: true } }; } } });
    const tijelo = (id) => stranica(page).locator('li[data-komentar="' + id + '"] > .mreza-kom__tijelo');
    const prvi = stranica(page).locator('.mreza-kom__popis').first().locator(':scope > li').first();
    await expect(stranica(page).locator('.mreza-prihvati')).toHaveCount(2);
    await expect(tijelo('c').locator('.mreza-prihvati')).toHaveCount(0);
    await expect(tijelo('e').locator('.mreza-prihvati')).toHaveCount(0);
    await tijelo('b').locator('.mreza-prihvati').click();
    await expect(tijelo('b').locator('.mreza-oznaka')).toHaveText('Prihvaćen odgovor');
    await expect(prvi).toHaveAttribute('data-komentar', 'b');
    await expect(tijelo('b').locator('.mreza-prihvati')).toHaveText('Poništi');
    await tijelo('b').locator('.mreza-prihvati').click();
    await expect(stranica(page).locator('li .mreza-oznaka')).toHaveCount(0);
    await expect(prvi).toHaveAttribute('data-komentar', 'a');
    expect(args(st, 'prihvati_odgovor')).toEqual([{ p_rasprava: TEMA, p_komentar: 'b' }, { p_rasprava: TEMA, p_komentar: null }]);
  });

  test('tuđe pitanje i vlastiti savjet nemaju prihvat; prihvaćen se vidi svima', async ({ page }) => {
    await jedna(page, { tema: { komentari: [kom('a'), kom('b')], prihvacen: 'b' } });
    await expect(stranica(page).locator('.mreza-prihvati')).toHaveCount(0);
    await expect(stranica(page).locator('li[data-komentar="b"] .mreza-oznaka')).toHaveText('Prihvaćen odgovor');
    await expect(clanak(page).locator('.mreza-oznaka')).toHaveText('Riješeno');
  });
  test('vlastiti savjet nema prihvat', async ({ page }) => {
    await jedna(page, { tema: { moja: true, vrsta: 'savjet', komentari: [kom('a')] } });
    await expect(stranica(page).locator('li[data-komentar="a"]')).toBeVisible();
    await expect(stranica(page).locator('.mreza-prihvati')).toHaveCount(0);
  });

  test('autor povlači raspravu uz potvrdu i vraća se na popis; nema „Prijavi"', async ({ page }) => {
    const st = await jedna(page, { tema: { moja: true } });
    await expect(clanak(page).locator('.mreza-prijavi-raspravu')).toHaveCount(0);
    await clanak(page).locator('.mreza-povuci-raspravu').click();
    await page.locator('sokrat-confirm button', { hasText: 'Povuci' }).click();
    await expect(page).toHaveURL(/\/rasprava$/);
    expect(args(st, 'povuci_raspravu')).toEqual([{ p_id: TEMA }]);
  });

  test('drugi prijavljuje raspravu (prijavi_tekst); vlastita uklonjena pokazuje razlog', async ({ page }) => {
    const st = await jedna(page, {});
    await expect(clanak(page).locator('.mreza-povuci-raspravu')).toHaveCount(0);
    await clanak(page).locator('.mreza-prijavi-raspravu').click();
    const modal = page.locator('#prijavaModal');
    await expect(modal.locator('h3')).toHaveText('Prijavi raspravu');
    await modal.locator('select').selectOption('netocno');
    await modal.locator('button[type="submit"]').click();
    await expect(modal.locator('.auth-modal__status')).toHaveText('Prijava je poslana. Hvala.');
    expect(args(st, 'prijavi_tekst')).toEqual([{ p_vrsta: 'rasprava', p_id: TEMA, p_razlog: 'netocno', p_napomena: null }]);
    await modal.locator('.auth-modal__close').click();
    st.tema = tema({ moja: true, stanje: 'uklonjena', razlog: 'Razlog ' + XSS });
    await idi(page, '#/zajednica/' + st.sid + '/rasprava');
    await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
    await expect(stranica(page).locator('.mreza-poruka h2')).toHaveText('Ova rasprava je uklonjena.');
    await expect(stranica(page).locator('.mreza-poruka p')).toContainText('Razlog: Razlog <img');
    await expect(clanak(page)).toHaveCount(0);
    await nisuIzvrsili(page);
  });

  test('nepostojeća, tuđi predmet i neispravan id: poruka', async ({ page }) => {
    let n = 0;
    const st = await pripremi(page, { rpc: { rasprava_citaj: () => (++n === 1 ? { status: 500, tijelo: { code: 'P0002', message: 'rasprava_nema' } } : { tijelo: tema({ predmet: 'drugi' }) }) } });
    const h = stranica(page).locator('.mreza-poruka h2');
    await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
    await expect(h).toHaveText('Ova rasprava nije dostupna.');
    await idi(page, '#/zajednica/' + st.sid + '/rasprava');
    await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
    await expect(h).toHaveText('Ova rasprava nije dostupna.');
    await idi(page, '#/zajednica/' + st.sid + '/rasprava/nije-uuid');
    await expect(h).toHaveText('Ova rasprava nije dostupna.');
    expect(args(st, 'rasprava_citaj')).toHaveLength(2);
  });

  test('stara ruta objave i dalje vodi na objavu', async ({ page }) => {
    const st = await pripremi(page, {});
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(stranica(page).locator('h1')).toHaveText('Naslov objave');
    await expect(stranica(page).locator('a[data-mod="flashcards"]')).toBeVisible();
    expect(args(st, 'rasprava_citaj')).toEqual([]);
  });

  test('320 px: popis, obrazac i tema bez vodoravnog pomaka', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    const dug = 'DugacakNaslovBezRazmaka'.repeat(5);
    const st = await popis(page, { tema: { moja: true, naslov: dug, tekst: dug.repeat(3), komentari: [kom('a')] },
      rpc: { rasprava_popis: popisOd([redakTeme(1, { naslov: dug, pocetak: dug })]) } });
    await stranica(page).locator('.mreza-nova').click();
    await forma(page).locator('select').selectOption('rok');
    await stane(page);
    await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
    await expect(clanak(page)).toBeVisible();
    await stane(page);
  });
});
