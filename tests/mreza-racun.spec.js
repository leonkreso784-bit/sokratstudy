// MREŽA M4/7: poslije odjave ili promjene računa na ekranu ne ostaje ništa od prethodnog korisnika, ni dok
// novi odgovor baze još nije stigao. Lažni Supabase: `helpers/mreza-lazni.js`.
const { test, expect } = require('@playwright/test');
const { ID, TEMA, KORISNIK, kom, tema, pripremi, idi } = require('./helpers/mreza-lazni');

const B = Object.assign({}, KORISNIK, { id: '00000000-0000-4000-8000-00000000beef', email: 'drugi@primjer.hr' });
const stranica = (page) => page.locator('#zajednica-page');
const ucitava = (page) => stranica(page).locator('.mreza-status, .mreza-ucitavanje').filter({ hasText: 'Učitavanje' }).first();

/** Odgovori zadanih RPC-ova stoje od `zatvori()` do `pusti()`. */
function brana(imena) {
  let stoji = null, pusti = () => {};
  const rpc = {};
  imena.forEach((ime) => { rpc[ime] = async (a, st, zadano) => { await stoji; return (st.o.odgovori && st.o.odgovori[ime]) ? st.o.odgovori[ime](a, st) : zadano(); }; });
  return { rpc, zatvori() { stoji = new Promise((ok) => { pusti = ok; }); }, pusti() { pusti(); } };
}
async function odjava(page) {
  await page.evaluate(() => SokratAuth.getClient().auth.signOut({ scope: 'local' }));
  await page.waitForFunction(() => !SokratAuth.getUser());
}
async function drugiRacun(page) {
  await page.route('**/auth/v1/user', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(B) }));
  const greska = await page.evaluate(async () => {
    const dio = (o) => btoa(JSON.stringify(o)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
    const jwt = dio({ alg: 'HS256', typ: 'JWT' }) + '.' + dio({ exp: Math.floor(Date.now() / 1000) + 3600 }) + '.' + dio({ potpis: 1 });
    const r = await SokratAuth.getClient().auth.setSession({ access_token: jwt, refresh_token: 'r2' });
    return r.error && r.error.message;
  });
  expect(greska, 'setSession').toBeNull();
  await page.waitForFunction((id) => (SokratAuth.getUser() || {}).id === id, B.id);
}

for (const [naziv, promijeni] of [['drugi račun', drugiRacun], ['odjava', odjava]]) {
  test.describe('promjena računa: ' + naziv, () => {
    test('uklonjena rasprava: razlog nestaje prije novog odgovora', async ({ page }) => {
      const b = brana(['rasprava_citaj']);
      const st = await pripremi(page, { tema: { moja: true, stanje: 'uklonjena', razlog: 'TAJNI_RAZLOG' }, rpc: b.rpc });
      await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
      await expect(stranica(page)).toContainText('TAJNI_RAZLOG');
      b.zatvori();
      st.tema = tema({ stanje: 'uklonjena' });
      await promijeni(page);
      await expect(ucitava(page)).toBeVisible();
      await expect(stranica(page)).not.toContainText('TAJNI_RAZLOG');
      b.pusti();
      await expect(stranica(page).locator('.mreza-poruka h2')).toHaveText('Ova rasprava je uklonjena.');
      await expect(stranica(page)).not.toContainText('TAJNI_RAZLOG');
      expect(st.errors).toEqual([]);
    });

    for (const gdje of ['objava', 'rasprava']) {
      test('nit uz ' + gdje + ': razlog, „Povuci"/„Prihvati" i nacrt ne čekaju novi odgovor', async ({ page }) => {
        const komentari = [kom('a', { moja: true }), kom('u', { stanje: 'uklonjena', tekst: null, autor: null, moja: true, razlog: 'TAJNI_RAZLOG' })];
        const b = brana(['komentari_citaj', 'rasprava_citaj']);
        const st = await pripremi(page, { komentari, tema: { moja: true, komentari }, rpc: b.rpc });
        await idi(page, '#/zajednica/' + st.sid + '/' + (gdje === 'objava' ? ID : 'rasprava/' + TEMA));
        const polja = stranica(page).locator('.mreza-kom textarea');
        await expect(stranica(page)).toContainText('TAJNI_RAZLOG');
        await expect(stranica(page).locator('.mreza-povuci')).toHaveCount(1);
        if (gdje === 'rasprava') await expect(stranica(page).locator('.mreza-prihvati').first()).toBeVisible();
        await polja.fill('TAJNI_NACRT');
        await stranica(page).locator('.mreza-odgovori').click();
        await stranica(page).locator('li[data-komentar="a"] textarea').fill('TAJNI_ODGOVOR');

        b.zatvori();
        st.komentari = [kom('z')];
        st.tema = tema({ komentari: [kom('z')] });
        await promijeni(page);
        await expect(ucitava(page)).toBeVisible();
        await expect(stranica(page)).not.toContainText('TAJNI_RAZLOG');
        await expect(stranica(page).locator('.mreza-povuci, .mreza-povuci-raspravu, .mreza-prihvati')).toHaveCount(0);
        await expect(polja).toHaveCount(0);

        b.pusti();
        await expect(stranica(page).locator('li[data-komentar="z"]')).toBeVisible();
        await expect(stranica(page)).not.toContainText('TAJNI_RAZLOG');
        if (naziv === 'drugi račun') {
          await expect(polja).toHaveCount(1);   // obrazac odgovora ne ostaje otvoren
          await expect(polja).toHaveValue('');
        } else await expect(polja).toHaveCount(0);
        expect(st.errors).toEqual([]);
      });
    }

    test('otvorena potvrda povlačenja se zatvara i „Potvrdi" više ne šalje ništa', async ({ page }) => {
      const st = await pripremi(page, { tema: { moja: true } });
      await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
      await stranica(page).locator('.mreza-povuci-raspravu').click();
      const potvrda = page.locator('#confirmDialog sokrat-modal');
      await expect(potvrda).toHaveClass(/is-open/);
      await promijeni(page);
      await expect(potvrda).not.toHaveClass(/is-open/);
      await page.evaluate(() => document.querySelector('#confirmDialog .sokrat-confirm__ok').click());
      await page.waitForTimeout(300);
      expect(st.pozivi.filter((p) => p.ime === 'povuci_raspravu')).toEqual([]);
      expect(st.errors).toEqual([]);
    });

    test('prozor „Prijavi" se zatvara, a napisana napomena nestaje', async ({ page }) => {
      const st = await pripremi(page, { tema: { moja: false } });
      await idi(page, '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
      await stranica(page).locator('.mreza-prijavi-raspravu').click();
      await page.locator('#prijavaNapomena').fill('TAJNA_NAPOMENA');
      await promijeni(page);
      await expect(page.locator('#prijavaModal')).not.toHaveClass(/is-open/);
      await expect(page.locator('#prijavaNapomena')).toHaveCount(0);
      expect(st.errors).toEqual([]);
    });

    test('„Moje rasprave" i uklonjeni komentari nestaju prije novog odgovora; nacrt nove rasprave se briše', async ({ page }) => {
      const b = brana(['moje_rasprave', 'moji_komentari', 'moji_uklonjeni_komentari', 'rasprava_popis']);
      const st = await pripremi(page, { rpc: b.rpc, odgovori: {} });
      const red = () => ({ stanje: 'uklonjena', razlog: 'TAJNI_RAZLOG', predmet: st.sid, naslov: 'TAJNA_RASPRAVA' });
      st.o.odgovori.moje_rasprave = () => ({ tijelo: [tema(red())] });
      st.o.odgovori.moji_uklonjeni_komentari = () => ({ tijelo: [{ id: 'k', razlog: 'TAJNI_KOMENTAR', uklonjeno: '2026-12-02T10:00:00Z', predmet: st.sid }] });
      st.o.odgovori.moji_komentari = () => ({ tijelo: { od: 0, ukupno: 1, komentari: [{ id: 'm', tekst: 'TAJNI_MOJ_KOMENTAR', objavljeno: '2026-12-02T10:00:00Z', predmet: st.sid }] } });
      await idi(page, '#/zajednica/' + st.sid + '/rasprava');
      await stranica(page).locator('.mreza-nova').click();
      await stranica(page).locator('[data-polje="naslov"]').fill('TAJNI_NACRT');
      await stranica(page).locator('[data-filtar="moje"]').click();
      await expect(stranica(page)).toContainText('TAJNA_RASPRAVA');
      await expect(stranica(page)).toContainText('TAJNI_KOMENTAR');
      await expect(stranica(page)).toContainText('TAJNI_MOJ_KOMENTAR');

      b.zatvori();
      st.o.odgovori.moje_rasprave = st.o.odgovori.moji_uklonjeni_komentari = () => ({ tijelo: [] });
      st.o.odgovori.moji_komentari = () => ({ tijelo: { od: 0, ukupno: 0, komentari: [] } });
      await promijeni(page);
      await expect(ucitava(page)).toBeVisible();
      await expect(stranica(page)).not.toContainText('TAJN');
      b.pusti();
      // Drugi račun ostaje u „Mojima" (prazne su), gost se vraća na popis.
      await expect(stranica(page).locator(naziv === 'drugi račun' ? '.mreza-moje-prazno' : '.mreza-nova')).toBeVisible();
      await expect(ucitava(page)).toHaveCount(0);
      await expect(stranica(page)).not.toContainText('TAJN');
      if (naziv === 'drugi račun') {
        await stranica(page).locator('[data-filtar="sve"]').click();
        await stranica(page).locator('.mreza-nova').click();
        await expect(stranica(page).locator('[data-polje="naslov"]')).toHaveValue('');
      }
      expect(st.errors).toEqual([]);
    });
  });
}

test('potvrda otvorena kao gost preživi prijavu', async ({ page }) => {
  await pripremi(page);
  await odjava(page);
  await page.evaluate(() => { window.askConfirm({ message: 'Pitanje?' }).then((v) => { window.__odgovor = v; }); });
  await drugiRacun(page);
  await expect(page.locator('#confirmDialog sokrat-modal')).toHaveClass(/is-open/);
  await page.locator('#confirmDialog .sokrat-confirm__ok').click();
  await expect.poll(() => page.evaluate(() => window.__odgovor)).toBe(true);
});

// ── hladan dolazak (M4/9): obnova spremljene sesije NIJE promjena računa ────────────────────────
/** Broji trenutke u kojima je već nacrtan sadržaj nestao (zamijenilo ga „Učitavanje" ili prazna nit). */
const pratiSadrzaj = (page) => page.addInitScript(() => {
  window.__auth = [];
  window.__nestalo = 0;
  document.addEventListener('DOMContentLoaded', () => {
    SokratAuth.onChange((u, e) => window.__auth.push(e));
    let bio = false;
    new MutationObserver(() => {
      const ima = !!document.querySelector('#zajednicaRoot li[data-komentar], #zajednicaRoot a.mreza-tema');
      if (bio && !ima) window.__nestalo += 1;
      bio = ima;
    }).observe(document.body, { childList: true, subtree: true });
  });
});
const HLADNO = [
  ['objava s komentarima', (sid) => '#/zajednica/' + sid + '/' + ID, 'komentari_citaj', 'li[data-komentar="a"]'],
  ['popis rasprave', (sid) => '#/zajednica/' + sid + '/rasprava', 'rasprava_popis', 'a.mreza-tema'],
  ['jedna rasprava', (sid) => '#/zajednica/' + sid + '/rasprava/' + TEMA, 'rasprava_citaj', 'li[data-komentar="a"]']
];

for (const gost of [false, true]) {
  for (const [naziv, adresa, rpcIme, sadrzaj] of HLADNO) {
    test(`hladan dolazak (${gost ? 'gost' : 'prijavljen'}), ${naziv}: točno jedan ${rpcIme}`, async ({ page }) => {
      await pratiSadrzaj(page);
      const st = await pripremi(page, { gost, hladno: adresa, komentari: [kom('a')], tema: { komentari: [kom('a')] },
        rpc: { rasprava_popis: () => ({ tijelo: { od: 0, ukupno: 1, rasprave: [tema()] } }) } });
      await expect(stranica(page).locator(sadrzaj)).toBeVisible();
      await expect.poll(() => page.evaluate(() => window.__auth)).toContain('INITIAL_SESSION');
      await page.waitForTimeout(500);   // drugi dohvat bi dotad krenuo
      await expect(stranica(page).locator(sadrzaj)).toBeVisible();
      expect.soft(st.pozivi.filter((p) => p.ime === rpcIme).length, rpcIme).toBe(1);
      expect(await page.evaluate(() => window.__nestalo), 'sadržaj je nestao pa se vratio').toBe(0);
      expect(st.errors).toEqual([]);
    });
  }
}

test('`SokratMreza.naRacun`: ne zove se pri obnovi sesije ni osvježenju tokena; zove se pri drugom korisniku i odjavi', async ({ page }) => {
  await pratiSadrzaj(page);
  await page.addInitScript(() => {
    window.__racuni = [];
    let m;
    Object.defineProperty(window, 'SokratMreza', { configurable: true, get: () => m, set: (v) => {
      m = v;
      if (!v.naRacun) return;
      v.naRacun(() => { throw new Error('namjerno: jedan slušač ne smije spriječiti ostale'); });
      v.naRacun((novi, stari) => window.__racuni.push([novi, stari]));
    } });
  });
  const st = await pripremi(page, { hladno: (sid) => '#/zajednica/' + sid + '/' + ID });
  await expect.poll(() => page.evaluate(() => window.__auth)).toContain('INITIAL_SESSION');
  await page.route('**/auth/v1/token**', (r) => r.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r', user: KORISNIK }) }));
  await page.evaluate(() => SokratAuth.getClient().auth.refreshSession());
  await expect.poll(() => page.evaluate(() => window.__auth)).toContain('TOKEN_REFRESHED');
  expect(await page.evaluate(() => window.__racuni)).toEqual([]);
  await drugiRacun(page);
  await expect.poll(() => page.evaluate(() => window.__racuni)).toEqual([[B.id, KORISNIK.id]]);
  await odjava(page);
  await expect.poll(() => page.evaluate(() => window.__racuni)).toEqual([[B.id, KORISNIK.id], [null, B.id]]);
  expect(st.errors).toEqual([]);
});
