// MREŽA M4 (4/4): red prijava TEKSTA (rasprave i komentari) na `editor.html?view=admin`.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: supabase-js se preusmjeri na LAŽNI projekt; `is_admin` i svi
// `admin_*` RPC-ovi su podmetnuti. Prava provjera ovlasti je u bazi i ovdje se NE mjeri.
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const [ID, ID2, ID3, ID4] = ['1', '2', '3', '4'].map((n) => `${n.repeat(8)}-1111-4111-8111-111111111111`);
const RASPRAVA = '55555555-5555-4555-8555-555555555555';
const OBJAVA = '66666666-6666-4666-8666-666666666666';
const KORISNIK = { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'admin@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} };
const sesija = () => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r', user: KORISNIK });
const XSS = '<img src=x onerror="window.__pwned=1">';

const prijava = (id, dodatno) => Object.assign({
  vrsta: 'rasprava', id, prijava: 2, razlozi: ['netocno', 'spam', 'uvredljivo', 'ostalo'], napomene: [], prva: '2026-12-01T10:00:00Z',
  autor: 'ana', stanje: 'ziva', naslov: 'Kada je rok?', tekst: 'Prvi redak\nDrugi redak', predmet: 'nepoznat', rasprava: id, objava: null, cilj_ziv: true
}, dodatno);
const komentar = (id, dodatno) => prijava(id, Object.assign({ vrsta: 'komentar', rasprava: RASPRAVA }, dodatno));
const objava = { objava: OBJAVA, naslov: 'Objavljeni materijal', predmet: 'nepoznat', autor: 'iva', prijava: 1, razlozi: ['spam'], napomene: [], prva: '2026-12-01T10:00:00Z' };

/** `o.tekst` = popis teksta; `o.odgovor(ime, args)` smije vratiti { status, tijelo }. */
async function otvori(page, o = {}) {
  const st = { red: o.tekst || [prijava(ID)], objave: o.objave || [objava], pozivi: [], errors: [] };
  page.on('pageerror', (e) => st.errors.push(e.message));
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    const json = (status, tijelo) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(tijelo) });
    if (u.pathname === '/auth/v1/user') return json(200, KORISNIK);
    const ime = u.pathname.replace('/rest/v1/rpc/', '');
    if (ime === 'is_admin') return json(200, true);
    if (ime.startsWith('admin_')) {
      const args = r.postDataJSON() || {};
      st.pozivi.push({ ime, args });
      const odg = o.odgovor && o.odgovor(ime, args);
      if (odg) return json(odg.status || 200, odg.tijelo);
      if (ime === 'admin_prijave') return json(200, st.objave);
      if (ime === 'admin_prijave_teksta') return json(200, st.red);
      if (ime === 'admin_rijesi_tekst') {
        st.red = st.red.filter((p) => p.id !== args.p_id);
        return json(200, { ok: true, prijava: 2 });
      }
      return json(200, { ok: true });
    }
    return json(200, []);
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, sesija()]);
  await page.goto('/editor.html?view=admin');
  await expect(page.locator('#adminPrijave .profile-card-title')).toHaveText('Prijave', { timeout: 30000 });
  return st;
}

const redovi = (page) => page.locator('#adminPrijave .mreza-prijt .admin-card');
const objave = (page) => page.locator('#adminPrijave .mreza-prijave-objava .admin-card');
const potvrdi = (page) => page.locator('#confirmDialog .sokrat-confirm__ok').click();
const poruka = (page) => page.locator('#confirmDialog .sokrat-confirm__msg');
const zvano = (st, ime) => st.pozivi.filter((p) => p.ime === ime);
const toast = (page) => page.locator('#toastMessage');

test.describe('admin: prijavljeni tekst', () => {
  test('oba popisa; vrsta, predmet, autor, broj, razlozi, datum, tekst s recima i poveznice', async ({ page }) => {
    const st = await otvori(page, {
      tekst: [prijava(ID, { prijava: 5 }), komentar(ID2), komentar(ID3, { rasprava: null, objava: OBJAVA, autor: null })]
    });
    await expect(objave(page)).toHaveCount(1);
    await expect(redovi(page)).toHaveCount(3);
    await expect(page.locator('#adminPrijave .mreza-prijt h3')).toHaveText('Prijavljeni tekst');
    const r = redovi(page).first();
    await expect(r.locator('.admin-card-q').first()).toHaveText('Kada je rok?');
    await expect(r.locator('.mreza-prijt-meta')).toContainText('Rasprava · nepoznat · autor: ana · prijava: 5 · prva: ');
    await expect(r.locator('.mreza-prijt-meta')).toContainText('2026');
    await expect(r).toContainText('Razlozi: Netočno, Spam, Uvredljivo, Ostalo');
    const tekst = r.locator('.mreza-prijt-tekst');
    expect(await tekst.evaluate((e) => [e.textContent, e.innerText, getComputedStyle(e).whiteSpace]))
      .toEqual(['Prvi redak\nDrugi redak', 'Prvi redak\nDrugi redak', 'pre-wrap']);
    await expect(r.locator('a.mreza-otvori')).toHaveAttribute('href', '/#/zajednica/nepoznat/rasprava/' + ID);
    await expect(redovi(page).nth(1).locator('.mreza-prijt-meta')).toContainText('Komentar · ');
    await expect(redovi(page).nth(1).locator('a.mreza-otvori')).toHaveAttribute('href', '/#/zajednica/nepoznat/rasprava/' + RASPRAVA);
    const uzObjavu = redovi(page).nth(2);
    await expect(uzObjavu.locator('a.mreza-otvori')).toHaveAttribute('href', '/#/zajednica/nepoznat/' + OBJAVA);
    await expect(uzObjavu.locator('.mreza-prijt-meta')).toContainText('bez nadimka');
    await expect(uzObjavu.locator('.mreza-zabrana-otvori')).toHaveCount(0);
    expect(st.errors).toEqual([]);
  });

  test('povučen tekst ima oznaku; potvrda to kaže; povučena rasprava nema poveznicu, komentar ima', async ({ page }) => {
    const prazno = { stanje: 'povucena', tekst: '' };
    const st = await otvori(page, {
      tekst: [prijava(ID, Object.assign({ naslov: '', cilj_ziv: false }, prazno)), komentar(ID2, prazno), prijava(ID3, { tekst: '' })]
    });
    const r = redovi(page).first();
    await expect(r.locator('.mreza-povucena')).toHaveText('Autor je povukao tekst');
    await expect(r.locator('.admin-card-q').first()).toHaveText('(bez naslova)');
    await expect(r.locator('.mreza-prijt-tekst')).toHaveCount(0);
    await expect(r.locator('a.mreza-otvori')).toHaveCount(0);
    await expect(redovi(page).nth(1).locator('a.mreza-otvori')).toHaveCount(1);
    // živa rasprava bez teksta NIJE povučena
    await expect(redovi(page).nth(2).locator('.mreza-povucena')).toHaveCount(0);
    await expect(redovi(page).nth(2).locator('.mreza-prijt-tekst')).toHaveText('(bez teksta, samo naslov)');
    await r.locator('textarea').first().fill('Uvredljiv sadržaj rasprave');
    await r.locator('.mreza-ukloni').click();
    await expect(poruka(page)).toHaveText('Autor je ovaj tekst već povukao (Rasprava). Svejedno ukloniti? Autor će vidjeti tvoje obrazloženje.');
    await potvrdi(page);
    await expect(redovi(page)).toHaveCount(2);
    expect(zvano(st, 'admin_rijesi_tekst').map((p) => p.args.p_odluka)).toEqual(['ukloni']);
  });

  test('„Otvori" samo kad je stranica javna; inače rečenica; bez polja u odgovoru kao prije', async ({ page }) => {
    const bezPolja = komentar(ID4);
    delete bezPolja.cilj_ziv;
    const st = await otvori(page, {
      tekst: [prijava(ID, { cilj_ziv: false }), komentar(ID2, { rasprava: null, objava: OBJAVA, cilj_ziv: false }), komentar(ID3), bezPolja]
    });
    await expect(redovi(page)).toHaveCount(4);
    for (const i of [0, 1]) {
      await expect(redovi(page).nth(i).locator('.mreza-nije-javna')).toHaveText('Stranica s ovim tekstom više nije javna.');
      await expect(redovi(page).nth(i).locator('a.mreza-otvori')).toHaveCount(0);
    }
    for (const i of [2, 3]) {
      await expect(redovi(page).nth(i).locator('a.mreza-otvori')).toHaveAttribute('href', '/#/zajednica/nepoznat/rasprava/' + RASPRAVA);
      await expect(redovi(page).nth(i).locator('.mreza-nije-javna')).toHaveCount(0);
    }
    await page.evaluate(() => { setUiLang('en', true); window.SokratMrezaAdmin.nacrtaj(document.getElementById('adminPrijave')); });
    await expect(redovi(page).first().locator('.mreza-nije-javna')).toHaveText('The page with this text is no longer public.');
    expect(st.errors).toEqual([]);
  });

  test('„Ukloni" bez obrazloženja ne šalje RPC; s njim šalje točne argumente i miče redak', async ({ page }) => {
    const st = await otvori(page, { tekst: [komentar(ID)] });
    const r = redovi(page).first();
    await r.locator('.mreza-ukloni').click();
    await expect(toast(page)).toHaveText('Obrazloženje mora imati od 10 do 500 znakova.');
    await r.locator('textarea').first().fill('   kratko   ');
    await r.locator('.mreza-ukloni').click();
    await expect(poruka(page)).toBeHidden();
    expect(zvano(st, 'admin_rijesi_tekst')).toEqual([]);

    await r.locator('textarea').first().fill('  Uvredljiv komentar o kolegi  ');
    await r.locator('.mreza-ukloni').click();
    await page.locator('#confirmDialog .sokrat-confirm__cancel').click();
    await expect(r.locator('.mreza-ukloni')).toBeEnabled();
    expect(zvano(st, 'admin_rijesi_tekst')).toEqual([]);

    await r.locator('.mreza-ukloni').click();
    await expect(poruka(page)).toHaveText('Ukloniti prijavljeni tekst (Komentar)? Autor će vidjeti tvoje obrazloženje.');
    await potvrdi(page);
    await expect(toast(page)).toHaveText('Uklonjeno. Zatvoreno prijava: 2');
    await expect(redovi(page)).toHaveCount(0);
    await expect(page.locator('#adminPrijave .mreza-prijt-prazno')).toHaveText('Nema prijavljenog teksta.');
    expect(zvano(st, 'admin_rijesi_tekst').map((p) => p.args))
      .toEqual([{ p_vrsta: 'komentar', p_id: ID, p_odluka: 'ukloni', p_razlog: 'Uvredljiv komentar o kolegi' }]);
    await expect(objave(page)).toHaveCount(1);
    expect(st.errors).toEqual([]);
  });

  test('„Ostavi": obrazloženje je neobavezno', async ({ page }) => {
    const st = await otvori(page, { tekst: [prijava(ID), komentar(ID2)] });
    await redovi(page).first().locator('.mreza-ostavi').click();
    await expect(poruka(page)).toHaveText('Ostaviti tekst (Rasprava) i zatvoriti prijave?');
    await potvrdi(page);
    await expect(redovi(page)).toHaveCount(1);
    await expect(toast(page)).toHaveText('Ostavljeno. Zatvoreno prijava: 2');
    await redovi(page).first().locator('textarea').first().fill('  u redu  ');
    await redovi(page).first().locator('.mreza-ostavi').click();
    await potvrdi(page);
    await expect(redovi(page)).toHaveCount(0);
    expect(zvano(st, 'admin_rijesi_tekst').map((p) => p.args)).toEqual([
      { p_vrsta: 'rasprava', p_id: ID, p_odluka: 'ostavi', p_razlog: null },
      { p_vrsta: 'komentar', p_id: ID2, p_odluka: 'ostavi', p_razlog: 'u redu' }
    ]);
  });

  test('greške radnje po SQL kodu; P0002 miče redak', async ({ page }) => {
    let greska = ['42501', 'auth_required'];
    let nestao = false;
    await otvori(page, {
      tekst: [prijava(ID), komentar(ID2)],
      odgovor: (ime) => {
        if (ime === 'admin_rijesi_tekst') return { status: 400, tijelo: { code: greska[0], message: greska[1] } };
        if (ime === 'admin_prijave_teksta' && nestao) return { tijelo: [komentar(ID2)] };
        return null;
      }
    });
    const slucajevi = [
      ['42501', 'auth_required', 'Ovo može samo administrator.'],
      ['42501', 'zabranjeno', 'Ovo može samo administrator.'],
      ['P0001', 'zabranjeno', 'Ovo može samo administrator.'],   // po imenu, i kad kod nije 42501
      ['22023', 'razlog_obavezan: x', 'Obrazloženje mora imati od 10 do 500 znakova.'],
      ['22023', 'neispravno', 'Zahtjev nije ispravan.'],
      ['XX000', 'puklo', 'Radnja nije uspjela. Pokušaj ponovno.'],
      ['P0002', 'prijava_nema', 'Ovaj tekst više ne postoji.']
    ];
    for (const [kod, msg, ocekivano] of slucajevi) {
      greska = [kod, msg];
      nestao = kod === 'P0002';
      // Toast ostaje u DOM-u: bez pražnjenja bi ista rečenica iz prošlog slučaja prošla i ovaj.
      await toast(page).evaluate((e) => { e.textContent = ''; });
      await redovi(page).first().locator('.mreza-ostavi').click();
      await potvrdi(page);
      await expect(toast(page)).toHaveText(ocekivano);
    }
    await expect(redovi(page)).toHaveCount(1);
  });

  test('zabrana iz retka teksta koristi isti put', async ({ page }) => {
    const st = await otvori(page);
    const r = redovi(page).first();
    await r.locator('.mreza-zabrana-otvori').click();
    await r.locator('.mreza-zabrana input').fill('7');
    await r.locator('.mreza-zabrana textarea').fill('Ponovljeno vrijeđanje kolega');
    await r.locator('.mreza-zabrani').click();
    await expect(poruka(page)).toHaveText('Zabraniti korisniku ana objavljivanje na 7 dana?');
    await potvrdi(page);
    await expect(toast(page)).toHaveText('Zabrana je spremljena.');
    expect(zvano(st, 'admin_zabrani_objave').map((p) => p.args)).toEqual([{ p_handle: 'ana', p_dana: 7, p_razlog: 'Ponovljeno vrijeđanje kolega' }]);
  });

  test('obrazac po nadimku je poslije uspjeha prazan i otključan; oba popisa su svježa', async ({ page }) => {
    const st = await otvori(page);
    const f = page.locator('#adminPrijave .mreza-zabrana-nadimak');
    await f.locator('input').nth(0).fill('marko');
    await f.locator('input').nth(1).fill('7');
    await f.locator('textarea').fill('Ponovljeno vrijeđanje kolega');
    await f.locator('.mreza-zabrani-nadimak').click();
    await potvrdi(page);
    await expect(f.locator('.mreza-zabrani-nadimak')).toBeEnabled();
    await expect(f.locator('input').nth(0)).toHaveValue('');
    await expect.poll(() => [zvano(st, 'admin_prijave').length, zvano(st, 'admin_prijave_teksta').length]).toEqual([2, 2]);
  });

  for (const [naziv, pada] of [['teksta', 'admin_prijave_teksta'], ['objava', 'admin_prijave']]) {
    test(`pad popisa ${naziv} ne ruši drugi popis; ponovni pokušaj`, async ({ page }) => {
      let puklo = true;
      const st = await otvori(page, {
        odgovor: (ime) => (ime === pada && puklo ? { status: 404, tijelo: { code: 'PGRST202', message: 'nema funkcije' } } : null)
      });
      const tekst = pada === 'admin_prijave_teksta';
      const greska = page.locator(tekst ? '#adminPrijave .mreza-prijt-greska' : '#adminPrijave .mreza-greska');
      await expect(greska).toHaveText(tekst ? 'Prijavljeni tekst se nije učitao.' : 'Prijave se nisu učitale.');
      await expect(tekst ? objave(page) : redovi(page)).toHaveCount(1);
      await expect(page.locator('#adminPrijave .mreza-zabrana-nadimak')).toBeVisible();
      puklo = false;
      await page.locator(tekst ? '#adminPrijave .mreza-prijt-ponovi' : '#adminPrijave .mreza-ponovi').click();
      await expect(objave(page)).toHaveCount(1);
      await expect(redovi(page)).toHaveCount(1);
      await expect(greska).toHaveCount(0);
      expect(st.errors).toEqual([]);
    });
  }

  test('XSS u tekstu, naslovu, napomeni i nadimku ostaje tekst; 320 px se ne širi', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    const st = await otvori(page, {
      objave: [],
      tekst: [prijava(ID4, { naslov: 'N $& ' + XSS, tekst: 'T $& ' + XSS + ' ' + 'a'.repeat(300), napomene: ['P ' + XSS], autor: 'x' + XSS })]
    });
    const r = redovi(page).first();
    await expect(r.locator('.admin-card-q').first()).toHaveText('N $& ' + XSS);
    await expect(r.locator('.mreza-prijt-tekst')).toContainText('T $& ' + XSS);
    await expect(r.locator('.mreza-napomena')).toHaveText('– P ' + XSS);
    await expect(r.locator('.mreza-prijt-meta')).toContainText('autor: x' + XSS);
    await expect(page.locator('#adminPrijave img')).toHaveCount(0);
    await expect(r.locator('a')).toHaveCount(1);
    expect(await r.evaluate((e) => e.getBoundingClientRect().right <= 320 && e.scrollWidth <= e.clientWidth + 1)).toBe(true);
    expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
    expect(st.errors).toEqual([]);
  });
});
