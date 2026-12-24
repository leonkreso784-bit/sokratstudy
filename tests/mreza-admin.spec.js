// MREŽA M2 (2/5): red prijava za administratora na `editor.html?view=admin`.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: supabase-js se preusmjeri na LAŽNI projekt; `is_admin` i svi
// `admin_*` RPC-ovi su podmetnuti. Prava provjera ovlasti je u bazi i ovdje se NE mjeri.
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const ID = '11111111-1111-4111-8111-111111111111';
const ID2 = '33333333-3333-4333-8333-333333333333';
const KORISNIK = { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'admin@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} };
const sesija = () => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r', user: KORISNIK });
const XSS = '<img src=x onerror="window.__pwned=1">';

const prijava = (id, dodatno) => Object.assign({
  objava: id, naslov: 'Naslov $& ' + XSS, predmet: 'nepoznat', autor: 'ana', prijava: 2,
  razlozi: ['spam', 'netocno'], napomene: ['Napomena ' + XSS], prva: '2026-12-01T10:00:00Z'
}, dodatno);

/** `o.red` = početni popis; `o.odgovor(ime, args)` smije vratiti { status, tijelo }. */
async function otvori(page, o = {}) {
  const st = { red: o.red || [prijava(ID)], pozivi: [], errors: [] };
  page.on('pageerror', (e) => st.errors.push(e.message));
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    const json = (status, tijelo) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(tijelo) });
    if (u.pathname === '/auth/v1/user') return json(200, KORISNIK);
    if (u.pathname === '/functions/v1/objava-slike') {
      st.pozivi.push({ ime: 'objava-slike', args: r.postDataJSON(), h: r.headers() });
      return json(500, { error: 'nema' });   // pad čišćenja se ne smije vidjeti
    }
    const ime = u.pathname.replace('/rest/v1/rpc/', '');
    if (ime === 'is_admin') return json(200, true);
    if (ime.startsWith('admin_')) {
      const args = r.postDataJSON() || {};
      st.pozivi.push({ ime, args });
      const odg = o.odgovor && o.odgovor(ime, args);
      if (odg) return json(odg.status || 200, odg.tijelo);
      if (ime === 'admin_prijave') return json(200, st.red);
      if (ime === 'admin_rijesi_prijave') {
        st.red = st.red.filter((p) => p.objava !== args.p_objava);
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

const redovi = (page) => page.locator('#adminPrijave .admin-card');
const potvrdi = (page) => page.locator('#confirmDialog .sokrat-confirm__ok').click();
const odustani = (page) => page.locator('#confirmDialog .sokrat-confirm__cancel').click();
const zvano = (st, ime) => st.pozivi.filter((p) => p.ime === ime);
const toast = (page) => page.locator('#toastMessage');

test.describe('admin: red prijava', () => {
  test('napomene, naslov i nadimak su tekst; poveznica na objavu; poredak iz baze', async ({ page }) => {
    const st = await otvori(page, { red: [prijava(ID, { prijava: 5 }), prijava(ID2, { naslov: 'Drugi', autor: null, napomene: [] })] });
    await expect(redovi(page)).toHaveCount(2);
    const r = redovi(page).first();
    await expect(r.locator('.admin-card-q')).toHaveText('Naslov $& ' + XSS);
    await expect(r.locator('.mreza-napomena')).toHaveText('– Napomena ' + XSS);
    await expect(r).toContainText('autor: ana · prijava: 5');
    await expect(r).toContainText('Razlozi: Spam, Netočno');
    await expect(page.locator('#adminPrijave img')).toHaveCount(0);
    await expect(r.locator('a.mreza-otvori')).toHaveAttribute('href', '/#/zajednica/nepoznat/' + ID);
    await expect(r.locator('a.mreza-otvori')).toHaveAttribute('target', '_blank');
    // bez nadimka nema zabrane
    await expect(redovi(page).nth(1).locator('.mreza-zabrana-otvori')).toHaveCount(0);
    await expect(redovi(page).nth(1)).toContainText('bez nadimka');
    expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
    expect(st.errors).toEqual([]);
  });

  test('povučena s otvorenom prijavom: oznaka, bez „Otvori objavu", potvrda upozorava na blokadu', async ({ page }) => {
    const st = await otvori(page, { red: [prijava(ID, { stanje: 'povucena' })] });
    const r = redovi(page).first();
    await expect(r.locator('.mreza-povucena')).toHaveText('Autor ju je povukao');
    await expect(r.locator('a.mreza-otvori')).toHaveCount(0);
    await r.locator('textarea').first().fill('Tuđi materijal bez dopuštenja');
    await r.locator('.mreza-ukloni').click();
    await expect(page.locator('#confirmDialog .sokrat-confirm__msg')).toContainText('materijal tada više neće moći objaviti');
    await potvrdi(page);
    await expect.poll(() => zvano(st, 'admin_rijesi_prijave').map((p) => p.args.p_odluka)).toEqual(['ukloni']);
  });

  test('povučena: „Ostavi" i dalje radi', async ({ page }) => {
    const st = await otvori(page, { red: [prijava(ID, { stanje: 'povucena' })] });
    await redovi(page).first().locator('.mreza-ostavi').click();
    await potvrdi(page);
    await expect.poll(() => zvano(st, 'admin_rijesi_prijave').map((p) => p.args.p_odluka)).toEqual(['ostavi']);
  });

  test('prazan red ima jasnu poruku', async ({ page }) => {
    await otvori(page, { red: [] });
    await expect(page.locator('#adminPrijave .mreza-prazno')).toHaveText('Nema otvorenih prijava.');
  });

  test('ukloni bez obrazloženja je odbijen; s njim RPC pa čišćenje slika', async ({ page }) => {
    const st = await otvori(page);
    const r = redovi(page).first();
    await r.locator('.mreza-ukloni').click();
    await expect(toast(page)).toHaveText('Obrazloženje mora imati od 10 do 500 znakova.');
    await r.locator('textarea').first().fill('   kratko   ');
    await r.locator('.mreza-ukloni').click();
    expect(zvano(st, 'admin_rijesi_prijave')).toEqual([]);

    await r.locator('textarea').first().fill('  Tuđi materijal bez dopuštenja  ');
    await r.locator('.mreza-ukloni').click();
    await odustani(page);
    await expect(r.locator('.mreza-ukloni')).toBeEnabled();
    expect(zvano(st, 'admin_rijesi_prijave')).toEqual([]);

    await r.locator('.mreza-ukloni').click();
    await potvrdi(page);
    await expect(page.locator('#adminPrijave .mreza-prazno')).toBeVisible();
    expect(zvano(st, 'admin_rijesi_prijave').map((p) => p.args)).toEqual([{ p_objava: ID, p_odluka: 'ukloni', p_razlog: 'Tuđi materijal bez dopuštenja' }]);
    await expect.poll(() => zvano(st, 'objava-slike').length).toBe(1);
    const c = zvano(st, 'objava-slike')[0];
    expect(c.args).toEqual({ akcija: 'pocisti' });
    expect(c.h.apikey).toBe('sb_publishable_test');
    expect(c.h.authorization).toBe('Bearer e30.e30.e30');
    await expect(toast(page)).toHaveText('Uklonjeno. Zatvoreno prijava: 2');
    expect(st.errors).toEqual([]);
  });

  test('ostavi: bez obrazloženja je dopušteno i ne zove čišćenje', async ({ page }) => {
    const st = await otvori(page);
    await redovi(page).first().locator('.mreza-ostavi').click();
    await potvrdi(page);
    await expect(page.locator('#adminPrijave .mreza-prazno')).toBeVisible();
    expect(zvano(st, 'admin_rijesi_prijave').map((p) => p.args)).toEqual([{ p_objava: ID, p_odluka: 'ostavi', p_razlog: null }]);
    expect(zvano(st, 'objava-slike')).toEqual([]);
  });

  test('zabrana: provjera dana i razloga, potvrda, RPC; 0 = ukidanje', async ({ page }) => {
    const st = await otvori(page);
    const r = redovi(page).first();
    await expect(r.locator('.mreza-zabrana')).toBeHidden();
    await r.locator('.mreza-zabrana-otvori').click();
    const dani = r.locator('.mreza-zabrana input');
    const razlog = r.locator('.mreza-zabrana textarea');
    await razlog.fill('Ponovljeno objavljivanje spama');
    for (const losi of ['', '366', '-1', '1.5']) {
      await dani.fill(losi);
      await r.locator('.mreza-zabrani').click();
    }
    await dani.fill('7');
    await razlog.fill('kratko');
    await r.locator('.mreza-zabrani').click();
    expect(zvano(st, 'admin_zabrani_objave')).toEqual([]);

    await razlog.fill('Ponovljeno objavljivanje spama');
    await r.locator('.mreza-zabrani').click();
    await expect(page.locator('#confirmDialog .sokrat-confirm__msg')).toHaveText('Zabraniti korisniku ana objavljivanje na 7 dana?');
    await potvrdi(page);
    await expect(toast(page)).toHaveText('Zabrana je spremljena.');
    await redovi(page).first().locator('.mreza-zabrana-otvori').click();
    await redovi(page).first().locator('.mreza-zabrana input').fill('0');
    await redovi(page).first().locator('.mreza-zabrana textarea').fill('Pogreška pri zabrani');
    await redovi(page).first().locator('.mreza-zabrani').click();
    await potvrdi(page);
    await expect(toast(page)).toHaveText('Zabrana je ukinuta.');
    expect(zvano(st, 'admin_zabrani_objave').map((p) => p.args)).toEqual([
      { p_handle: 'ana', p_dana: 7, p_razlog: 'Ponovljeno objavljivanje spama' },
      { p_handle: 'ana', p_dana: 0, p_razlog: 'Pogreška pri zabrani' }
    ]);
  });

  test('imenovane greške radnje i popisa', async ({ page }) => {
    const greske = [['zabranjeno', 'Ovo može samo administrator.'], ['razlog_obavezan: x', 'Obrazloženje mora imati od 10 do 500 znakova.'],
      ['neispravno', 'Zahtjev nije ispravan.'], ['korisnik_nema', 'Nema korisnika s tim nadimkom.'], ['nesto', 'Radnja nije uspjela. Pokušaj ponovno.'],
      ['objava_nema', 'Ova objava više ne postoji.']];
    let n = 0;
    let popisPada = false;
    await otvori(page, {
      odgovor: (ime) => {
        if (ime === 'admin_rijesi_prijave') return { status: 400, tijelo: { code: 'P0001', message: greske[n][0] } };
        if (ime === 'admin_prijave' && popisPada) return { status: 500, tijelo: { code: 'XX000', message: 'puklo' } };
        return null;
      }
    });
    for (n = 0; n < greske.length; n++) {
      if (greske[n][0] === 'objava_nema') popisPada = true;   // ta greška povlači svjež popis
      await redovi(page).first().locator('.mreza-ostavi').click();
      await potvrdi(page);
      await expect(toast(page)).toHaveText(greske[n][1]);
    }
    await expect(page.locator('#adminPrijave .mreza-greska')).toHaveText('Prijave se nisu učitale.');
    popisPada = false;
    await page.locator('#adminPrijave .mreza-ponovi').click();
    await expect(redovi(page)).toHaveCount(1);
  });

  test('obrazac po nadimku: postavi, ukini, neispravan unos; postoji i s praznim redom', async ({ page }) => {
    const st = await otvori(page, {
      red: [],
      odgovor: (ime, args) => (ime === 'admin_zabrani_objave' && args.p_handle === 'nitko'
        ? { status: 400, tijelo: { code: 'P0001', message: 'korisnik_nema' } } : null)
    });
    const f = page.locator('#adminPrijave .mreza-zabrana-nadimak');
    const [nadimak, dani] = [f.locator('input').nth(0), f.locator('input').nth(1)];
    const razlog = f.locator('textarea');
    const primijeni = f.locator('.mreza-zabrani-nadimak');
    await primijeni.click();
    await expect(toast(page)).toHaveText('Upiši nadimak.');
    await nadimak.fill('  marko  ');
    await razlog.fill('Ponovljeno objavljivanje spama');
    for (const losi of ['', '366', '-1', '1.5']) {
      await dani.fill(losi);
      await primijeni.click();
      await expect(toast(page)).toHaveText('Broj dana mora biti cijeli broj od 0 do 365.');
    }
    await dani.fill('7');
    await razlog.fill('kratko');
    await primijeni.click();
    await expect(toast(page)).toHaveText('Obrazloženje mora imati od 10 do 500 znakova.');
    expect(zvano(st, 'admin_zabrani_objave')).toEqual([]);

    await razlog.fill('Ponovljeno objavljivanje spama');
    await primijeni.click();
    await expect(page.locator('#confirmDialog .sokrat-confirm__msg')).toHaveText('Zabraniti korisniku marko objavljivanje na 7 dana?');
    await odustani(page);
    await expect(primijeni).toBeEnabled();
    expect(zvano(st, 'admin_zabrani_objave')).toEqual([]);
    await primijeni.click();
    await potvrdi(page);
    await expect(toast(page)).toHaveText('Zabrana je spremljena.');

    await nadimak.fill('marko');
    await dani.fill('0');
    await razlog.fill('Pogreška pri zabrani');
    await primijeni.click();
    await expect(page.locator('#confirmDialog .sokrat-confirm__msg')).toHaveText('Ukinuti zabranu objavljivanja korisniku marko?');
    await potvrdi(page);
    await expect(toast(page)).toHaveText('Zabrana je ukinuta.');

    await nadimak.fill('nitko');
    await dani.fill('3');
    await razlog.fill('Pogreška pri zabrani');
    await primijeni.click();
    await potvrdi(page);
    await expect(toast(page)).toHaveText('Nema korisnika s tim nadimkom.');
    await expect(nadimak).toHaveValue('nitko');
    expect(zvano(st, 'admin_zabrani_objave').map((p) => p.args)).toEqual([
      { p_handle: 'marko', p_dana: 7, p_razlog: 'Ponovljeno objavljivanje spama' },
      { p_handle: 'marko', p_dana: 0, p_razlog: 'Pogreška pri zabrani' },
      { p_handle: 'nitko', p_dana: 3, p_razlog: 'Pogreška pri zabrani' }
    ]);
    await page.setViewportSize({ width: 320, height: 568 });
    expect(await f.evaluate((e) => e.getBoundingClientRect().right <= 320 && e.scrollWidth <= e.clientWidth + 1)).toBe(true);
    expect(st.errors).toEqual([]);
  });

  test('320 px: red i obrazac zabrane ne šire stranicu', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await otvori(page, { red: [prijava(ID, { naslov: 'a'.repeat(120), napomene: ['b'.repeat(300)] })] });
    await redovi(page).first().locator('.mreza-zabrana-otvori').click();
    const mjera = await page.evaluate(() => {
      const k = document.querySelector('#adminPrijave .admin-card');
      const r = k.getBoundingClientRect();
      const sire = [...k.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().right > r.right + 1).length;
      return { desno: r.right, prelijeva: k.scrollWidth - k.clientWidth, sire };
    });
    expect(mjera.desno).toBeLessThanOrEqual(320);
    expect(mjera.prelijeva).toBeLessThanOrEqual(1);
    expect(mjera.sire).toBe(0);
  });
});
