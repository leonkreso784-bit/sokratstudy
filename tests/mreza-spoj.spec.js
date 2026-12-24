// MREŽA M3 + M4 poslije spajanja: fokus preko precrtavanja, promjena računa na javnom profilu i
// započet komentar preko M3 radnji. Backend je lažni (`helpers/mreza-lazni-m3.js`), ništa ne ide u bazu.
const { test, expect } = require('@playwright/test');
const { PROJEKT, ID, pripremi } = require('./helpers/mreza-lazni-m3');

const B = '00000000-0000-4000-8000-00000000dcba';
const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@**';
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
const korisnikB = { id: B, aud: 'authenticated', role: 'authenticated', email: 'b@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: { questionnaire_done: true } };
const sesijaB = { access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r2', user: korisnikB };
const json = (route, tijelo, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: CORS, body: JSON.stringify(tijelo) });

const idi = (page, hash) => page.evaluate((h) => { location.hash = h; }, hash);
const zovi = (st, ime) => st.pozivi.filter((p) => p.ime === ime);
const smiri = (page) => page.waitForTimeout(400);   // samo za negativne tvrdnje (drugi dohvat bi dotad krenuo)

/** Svaki poziv RPC-a stoji dok ga test ne pusti. Registrira se POSLIJE `pripremi`, pa ima prednost. */
async function zadrzi(page, ime) {
  const q = [];
  await page.route(PROJEKT + '/rest/v1/rpc/' + ime, async (route) => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
    q.push({ args: route.request().postDataJSON(), pusti: async (tijelo, status) => {
      const gotovo = page.waitForEvent('requestfinished', (r) => r === route.request());
      await json(route, tijelo, status);
      await gotovo;
      await page.evaluate(() => new Promise((ok) => setTimeout(ok, 100)));
    } });
  });
  return q;
}

/** Upiši i ostavi fokus u polju s izborom 2–5 (kursor u sredini). */
async function upisi(polje, tekst) {
  await polje.fill(tekst);
  await polje.evaluate((e) => { e.focus(); e.setSelectionRange(2, 5); window.__staro = e; });
}
/** [fokus, početak, kraj, vrijednost, je li to NOV čvor (dokaz da je ekran doista precrtan)] */
const stanje = (polje) => polje.evaluate((e) => [document.activeElement === e, e.selectionStart, e.selectionEnd, e.value, e !== window.__staro]);
const fokusiran = (page) => page.evaluate(() => (document.activeElement && (document.activeElement.id || document.activeElement.tagName)) || '');

const stavkaPopisa = { id: ID, naslov: 'Objava', autor: 'ana', brojke: {}, verzija: 1, korisno: 1, moj_glas: false,
  objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', moja: false };
const popis = () => ({ ukupno: 1, od: 0, objave: [stavkaPopisa] });

test.describe('1. jedan mehanizam fokusa', () => {
  test('polje pretrage: tekst, fokus i izbor prežive zakašnjeli popis i `osvjezi()`', async ({ page }) => {
    const st = await pripremi(page);
    const q = await zadrzi(page, 'zajednica_popis');
    await idi(page, '#/zajednica/' + st.sid);
    await expect.poll(() => q.length).toBe(1);
    const polje = page.locator('#mrezaUpit');
    await upisi(polje, 'bilanca');
    await q[0].pusti(popis());
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
    expect(await stanje(polje)).toEqual([true, 2, 5, 'bilanca', true]);
    await polje.evaluate((e) => { window.__staro = e; });
    await page.evaluate(() => SokratMreza.osvjezi());
    expect(await stanje(polje)).toEqual([true, 2, 5, 'bilanca', true]);
    // upis poslije precrtavanja ide na mjesto izbora
    await page.keyboard.type('X');
    await expect(polje).toHaveValue('biXca');
    expect(st.errors).toEqual([]);
  });

  test('pretraga Enterom iz polja i gumbom „Traži": fokus ostaje na istom mjestu', async ({ page }) => {
    const st = await pripremi(page, { popis });
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
    const q = await zadrzi(page, 'zajednica_popis');
    const polje = page.locator('#mrezaUpit');
    await upisi(polje, 'bilanca');
    await polje.press('Enter');
    await expect.poll(() => q.length).toBe(1);
    expect(await stanje(polje)).toEqual([true, 2, 5, 'bilanca', true]);
    await q[0].pusti(popis());
    await expect(page.locator('#mrezaOcisti')).toBeVisible();
    expect(await stanje(polje)).toEqual([true, 2, 5, 'bilanca', true]);

    await polje.fill('racun');
    await page.locator('#mrezaTrazi').press('Enter');
    await expect.poll(() => q.length).toBe(2);
    expect(await fokusiran(page)).toBe('mrezaTrazi');
    await q[1].pusti(popis());
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
    expect(await fokusiran(page)).toBe('mrezaTrazi');
    expect(q.map((z) => z.args.p_upit)).toEqual(['bilanca', 'racun']);
    expect(st.errors).toEqual([]);
  });

  // „Očisti" poslije radnje ne postoji (js/mreza.js, `alati`: `if (v.upit)`), pa fokus mora prijeći u polje pretrage.
  test('„Očisti": fokus ne pada na <body>', async ({ page }) => {
    const st = await pripremi(page, { popis });
    await idi(page, '#/zajednica/' + st.sid);
    await page.locator('#mrezaUpit').fill('bilanca');
    await page.locator('#mrezaUpit').press('Enter');
    await page.locator('#mrezaOcisti').press('Enter');
    await expect(page.locator('#mrezaOcisti')).toHaveCount(0);
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
    expect(await fokusiran(page)).not.toBe('BODY');
  });

  // Tipkovnicom: WebKit klikom mišem gumb ne fokusira.
  test('poredak: fokus ostaje na „Najbolje" dok popis stiže i poslije', async ({ page }) => {
    const st = await pripremi(page, { popis });
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
    const q = await zadrzi(page, 'zajednica_popis');
    await page.locator('#mrezaPoredak-najbolje').press('Enter');
    await expect.poll(() => q.length).toBe(1);
    expect(await fokusiran(page)).toBe('mrezaPoredak-najbolje');
    await q[0].pusti(popis());
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
    await expect(page.locator('#mrezaPoredak-najbolje')).toHaveAttribute('aria-pressed', 'true');
    expect(await fokusiran(page)).toBe('mrezaPoredak-najbolje');
    expect(st.errors).toEqual([]);
  });

  async function naImePolice(page, o) {
    const st = await pripremi(page, Object.assign({ nodes: [] }, o));
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await page.locator('#mrezaSpremi').click();
    const ime = page.locator('#mrezaPolicaIme');
    await expect(ime).toBeVisible();
    return { st, ime };
  }

  test('ime nove police: fokus i izbor prežive vanjski `osvjezi()`', async ({ page }) => {
    const { st, ime } = await naImePolice(page);
    await upisi(ime, 'Ispitni rok');
    await page.evaluate(() => SokratMreza.osvjezi());
    expect((await stanje(ime)).slice(0, 4)).toEqual([true, 2, 5, 'Ispitni rok']);
    await page.keyboard.type('X');
    await expect(ime).toHaveValue('IsXni rok');
    expect(st.errors).toEqual([]);
  });

  // M3 sam precrtava svoj okvir (js/mreza-korisno.js, `nacrtaj`): vraća fokus I izbor.
  test('ime nove police: izbor preživi i kad odgovor glasa precrta M3 okvir', async ({ page }) => {
    const { ime } = await naImePolice(page);
    const q = await zadrzi(page, 'oznaci_korisno');
    await page.locator('#mrezaKorisno').click();
    await expect.poll(() => q.length).toBe(1);
    await upisi(ime, 'Ispitni rok');
    await q[0].pusti({ korisno: true, glasova: 5 });
    await expect(page.locator('#mrezaKorisno')).toHaveAttribute('aria-pressed', 'true');
    const s = await stanje(ime);
    expect(s[4]).toBe(true);
    expect([s[0], s[3]]).toEqual([true, 'Ispitni rok']);
    expect([s[1], s[2]]).toEqual([2, 5]);
  });
});

// ── 2. promjena računa na javnom profilu ────────────────────────────────────────────────────
const profil = (dodatno) => Object.assign({ nadimak: 'ana', ime: 'A-ime', opis: 'A-opis', privatan: false, ukupno: 0, korisno: 0,
  moj: true, vidljivost: 'private', objave: [] }, dodatno);
const tudji = (ime) => profil({ ime, opis: ime + '-opis', moj: false, vidljivost: null });
const R = '#korisnikRoot';

async function auth(page) {
  await page.route(PROJEKT + '/auth/v1/token**', (r) => json(r, sesijaB));
  await page.route(PROJEKT + '/auth/v1/user', (r) => json(r, korisnikB));
}
const odjava = (page) => page.evaluate(() => SokratAuth.signOut());
async function prijavaB(page) {
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'b@primjer.hr', password: 'lozinka123' }));
  await page.waitForFunction((id) => SokratAuth.getUser() && SokratAuth.getUser().id === id, B);
}
/** A-ov vlastiti profil je na ekranu. */
async function profilA(page) {
  const st = await pripremi(page);
  const q = await zadrzi(page, 'profil_javni');
  await auth(page);
  await idi(page, '#/u/ana');
  await expect.poll(() => q.length).toBe(1);
  await q[0].pusti(profil());
  await expect(page.locator(R + ' .mreza-profil-moj')).toHaveCount(1);
  return { st, q };
}

test.describe('2. promjena računa na #/u/<nadimak>', () => {
  test('hladan dolazak prijavljenog: točno jedan `profil_javni`', async ({ page }) => {
    await page.route(SDK, async (r) => { await new Promise((ok) => setTimeout(ok, 500)); await r.continue(); });
    const st = await pripremi(page, { profil: () => profil() });
    st.pozivi.length = 0;
    await page.goto('about:blank');
    await page.goto('/#/u/ana');
    await expect(page.locator(R + ' .mreza-profil-moj')).toBeVisible();
    await page.waitForFunction(() => !!SokratAuth.getUser());
    await smiri(page);
    expect(zovi(st, 'profil_javni')).toHaveLength(1);
    expect(st.errors).toEqual([]);
  });

  test('odjava pa prijava B: nov dohvat, A-ovi podaci nestaju PRIJE odgovora', async ({ page }) => {
    const { st, q } = await profilA(page);
    await odjava(page);
    await expect.poll(() => q.length).toBe(2);
    await expect(page.locator(R + ' .mreza-ucitavanje')).toBeVisible();
    await expect(page.locator(R + ' .mreza-profil-moj')).toHaveCount(0);
    await expect(page.locator(R)).not.toContainText('A-ime');
    await q[1].pusti(tudji('gost-vidi'));
    await expect(page.locator(R)).toContainText('gost-vidi-opis');
    await expect(page.locator(R + ' .mreza-profil-moj')).toHaveCount(0);

    await prijavaB(page);
    await expect.poll(() => q.length).toBe(3);
    await expect(page.locator(R)).not.toContainText('gost-vidi');
    await q[2].pusti(tudji('B-vidi'));
    await expect(page.locator(R)).toContainText('B-vidi-opis');
    await smiri(page);
    expect(q).toHaveLength(3);
    expect(st.errors).toEqual([]);
  });

  test('izravna zamjena A → B: A-ove vlasnikove oznake nestaju', async ({ page }) => {
    const { st, q } = await profilA(page);
    await prijavaB(page);
    await expect.poll(() => q.length).toBe(2);
    await expect(page.locator(R + ' .mreza-profil-moj')).toHaveCount(0);
    await expect(page.locator(R)).not.toContainText('A-ime');
    await q[1].pusti(tudji('B-vidi'));
    await expect(page.locator(R)).toContainText('B-vidi-opis');
    expect(st.errors).toEqual([]);
  });

  for (const prvi of ['stari', 'novi']) {
    test(`odgođeni odgovor računa A se odbacuje (prvo stiže ${prvi})`, async ({ page }) => {
      const st = await pripremi(page);
      const q = await zadrzi(page, 'profil_javni');
      await auth(page);
      await idi(page, '#/u/ana');
      await expect.poll(() => q.length).toBe(1);
      await prijavaB(page);
      await expect.poll(() => q.length).toBe(2);
      if (prvi === 'stari') {
        await q[0].pusti(profil());
        await expect(page.locator(R)).not.toContainText('A-ime');
        await expect(page.locator(R + ' .mreza-ucitavanje')).toBeVisible();
        await q[1].pusti(tudji('B-vidi'));
      } else {
        await q[1].pusti(tudji('B-vidi'));
        await q[0].pusti(profil());
      }
      await expect(page.locator(R)).toContainText('B-vidi-opis');
      await expect(page.locator(R)).not.toContainText('A-ime');
      await expect(page.locator(R + ' .mreza-profil-moj')).toHaveCount(0);
      expect(st.errors).toEqual([]);
    });
  }

  for (const [kako, promijeni] of [['odjava', odjava], ['izravna zamjena', prijavaB]]) {
    test(`${kako} dok profil NIJE na ekranu: skriveni korijen se prazni, povratak dohvaća iznova`, async ({ page }) => {
      const { st, q } = await profilA(page);
      await idi(page, '#/materials');
      await expect(page.locator('#materials-page')).toHaveClass(/active/);
      await expect(page.locator(R)).toContainText('A-ime');     // skriveni DOM ga dotad drži
      await promijeni(page);
      await expect(page.locator(R)).toBeEmpty();
      expect(q).toHaveLength(1);                                // izvan stranice se ne dohvaća
      await idi(page, '#/u/ana');
      await expect.poll(() => q.length).toBe(2);
      await expect(page.locator(R)).not.toContainText('A-ime');
      await q[1].pusti(tudji('B-vidi'));
      await expect(page.locator(R)).toContainText('B-vidi-opis');
      expect(st.errors).toEqual([]);
    });
  }

  // `location.hash` okine i `popstate` i `hashchange` → `initProfil` dvaput za istu adresu.
  test('dvostruki ulaz dok prvi dohvat stoji: jedan `profil_javni`', async ({ page }) => {
    const st = await pripremi(page);
    const q = await zadrzi(page, 'profil_javni');
    await page.evaluate(() => SokratLoad.paket('mreza'));
    await page.evaluate(() => {
      window.__ulazi = 0;
      const pravi = window.initProfil;
      window.initProfil = (d) => { window.__ulazi += 1; return pravi(d); };
    });
    await idi(page, '#/u/ana');
    await expect.poll(() => page.evaluate(() => window.__ulazi)).toBe(2);
    await expect.poll(() => q.length).toBeGreaterThan(0);
    await smiri(page);
    expect(q).toHaveLength(1);
    await q[0].pusti(profil());
    await expect(page.locator(R)).toContainText('A-ime');
    expect(st.errors).toEqual([]);
  });

  test('hladan dolazak na objavu: po jedan `objava_citaj`, `objava_korisnost`, `komentari_citaj`', async ({ page }) => {
    await page.route(SDK, async (r) => { await new Promise((ok) => setTimeout(ok, 500)); await r.continue(); });
    const st = await pripremi(page, { identitet: [{ handle: 'ana' }] });
    st.pozivi.length = 0;
    await page.goto('about:blank');
    await page.goto('/#/zajednica/' + st.sid + '/' + ID);
    await expect(page.locator('#mrezaKorisno')).toBeVisible();
    await expect(page.locator('#zajednica-page textarea[data-polje="novi"]')).toBeVisible();
    await smiri(page);
    expect(['objava_citaj', 'objava_korisnost', 'komentari_citaj'].map((i) => zovi(st, i).length)).toEqual([1, 1, 1]);
    expect(st.errors).toEqual([]);
  });
});

// ── 2b. zapamćena pretraga i poredak ne prelaze na drugi račun ──────────────────────────────
test.describe('2b. `izbori` i promjena računa', () => {
  for (const [kako, promijeni] of [['odjava', odjava], ['izravna zamjena A → B', prijavaB]]) {
    for (const gdje of ['popis', 'objava', 'druga stranica']) {
      test(`${kako} (korisnik je na: ${gdje}): polje prazno, poredak zadani, prvi zahtjev bez A-ova upita`, async ({ page }) => {
        const st = await pripremi(page, { popis });
        await auth(page);
        const popisi = () => zovi(st, 'zajednica_popis').map((p) => [p.args.p_upit, p.args.p_poredak]);
        const adresa = '#/zajednica/' + st.sid;
        await idi(page, adresa);
        await page.locator('#mrezaUpit').fill('tajni upit');
        await page.locator('#mrezaUpit').press('Enter');
        await page.locator('#mrezaPoredak-najbolje').press('Enter');
        await expect(page.locator('#mrezaPoredak-najbolje')).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
        expect(popisi().at(-1)).toEqual(['tajni upit', 'najbolje']);   // A-ov izbor je doista zapamćen

        if (gdje === 'objava') {
          await page.locator('#zajednica-page a.lesson-card').click();
          await expect(page.locator('#zajednica-page a[data-mod="flashcards"]')).toBeVisible();
        } else if (gdje === 'druga stranica') {
          await idi(page, '#/materials');
          await expect(page.locator('#materials-page')).toHaveClass(/active/);
        }
        const prije = popisi().length;
        await promijeni(page);
        if (gdje !== 'popis') await idi(page, adresa);

        await expect.poll(() => popisi().length).toBeGreaterThan(prije);
        expect(popisi()[prije]).toEqual([null, 'novo']);
        await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
        await expect(page.locator('#mrezaUpit')).toHaveValue('');
        await expect(page.locator('#mrezaPoredak-novo')).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('#mrezaOcisti')).toHaveCount(0);
        expect(popisi().slice(prije).filter((p) => p[0] !== null)).toEqual([]);
        expect(st.errors).toEqual([]);
      });
    }
  }
});

// ── 2c. fokus na M3 gumbima preko precrtavanja ─────────────────────────────────────────────
test.describe('2c. M3 gumbi i vanjski `osvjezi()`', () => {
  async function osvjeziSFokusom(page, id) {
    const e = page.locator('#' + id);
    await e.focus();
    await e.evaluate((n) => { window.__staro = n; });
    await page.evaluate(() => SokratMreza.osvjezi());
    expect(await fokusiran(page)).toBe(id);
    expect(await e.evaluate((n) => n !== window.__staro)).toBe(true);
  }
  const naObjavu = async (page, o) => {
    const st = await pripremi(page, Object.assign({ nodes: [] }, o));
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    return st;
  };

  for (const id of ['mrezaKorisno', 'mrezaSpremi']) {
    test(`fokus ostaje na #${id}`, async ({ page }) => {
      const st = await naObjavu(page);
      await osvjeziSFokusom(page, id);
      expect(st.errors).toEqual([]);
    });
  }
  for (const id of ['mrezaPolica', 'mrezaSpremiPotvrdi']) {
    test(`fokus ostaje na #${id}`, async ({ page }) => {
      const st = await naObjavu(page);
      await page.locator('#mrezaSpremi').click();
      await osvjeziSFokusom(page, id);
      expect(st.errors).toEqual([]);
    });
  }

  // ⚠️ NIJE korisnikov put: dok dohvat stoji, okvir je prazan pa na njemu nema što biti fokusirano.
  // Ključ se zato zadaje kroz javni šav `SokratMreza.fokus.cekaj`; mjeri se samo zakašnjelo crtanje.
  for (const kradja of [false, true]) {
    test(`zadržan \`objava_korisnost\`: ključ preživi \`osvjezi()\` ${kradja ? 'ali ne krade fokus iz drugog polja' : 'i fokus sjedne kad odgovor stigne'}`, async ({ page }) => {
      const st = await pripremi(page, { identitet: [{ handle: 'ana' }] });
      const q = await zadrzi(page, 'objava_korisnost');
      await idi(page, '#/zajednica/' + st.sid + '/' + ID);
      await expect.poll(() => q.length).toBe(1);
      await expect(novi(page)).toBeVisible();
      await page.evaluate(() => { SokratMreza.fokus.cekaj('mrezaKorisno'); SokratMreza.osvjezi(); });
      await expect(page.locator('#mrezaKorisno')).toHaveCount(0);
      if (kradja) await novi(page).focus();
      await q[0].pusti({ korisno: 4, moj_glas: false, spremljeno: null });
      await expect(page.locator('#mrezaKorisno')).toBeVisible();
      if (kradja) await expect(novi(page)).toBeFocused();
      else await expect(page.locator('#mrezaKorisno')).toBeFocused();
      expect(st.errors).toEqual([]);
    });
  }
});

// ── 3. započet komentar preko M3 radnji ─────────────────────────────────────────────────────
const KOM = { id: 'a', roditelj: null, stanje: 'ziva', autor: 'ana', tekst: 'Tekst a', objavljeno: '2026-12-01T10:00:00Z', moja: false };
const novi = (page) => page.locator('#zajednica-page textarea[data-polje="novi"]');
const odgovor = (page) => page.locator('#zajednica-page textarea[data-polje="a"]');

/** Objava s jednim komentarom; započeti su i novi komentar i odgovor. */
async function pisem(page, o) {
  const st = await pripremi(page, Object.assign({ identitet: [{ handle: 'ana' }] }, o));
  st.komentari = 0;
  await page.route(PROJEKT + '/rest/v1/rpc/komentari_citaj', (r) => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    st.komentari += 1;
    return json(r, { objava: ID, komentari: [KOM] });
  });
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await page.locator('#zajednica-page li[data-komentar="a"] .mreza-odgovori').click();
  await odgovor(page).fill('nedovršen odgovor');
  await novi(page).fill('nedovršen komentar');
  return st;
}
async function tekstovi(page) {
  await expect(novi(page)).toHaveValue('nedovršen komentar');
  await expect(odgovor(page)).toHaveValue('nedovršen odgovor');
}

test.describe('3. započet komentar preživi M3 radnje', () => {
  test('„Korisno" (uključi i isključi)', async ({ page }) => {
    const st = await pisem(page);
    await page.locator('#mrezaKorisno').click();
    await expect(page.locator('#mrezaKorisno')).toHaveAttribute('aria-pressed', 'true');
    await tekstovi(page);
    await page.locator('#mrezaKorisno').click();
    await expect(page.locator('#mrezaKorisno')).toHaveAttribute('aria-pressed', 'false');
    await tekstovi(page);
    expect(st.errors).toEqual([]);
  });

  test('izbor police: otvori, spremi kopiju (izbor se zatvori)', async ({ page }) => {
    const st = await pisem(page);
    await page.locator('#mrezaSpremi').click();
    await expect(page.locator('#mrezaPolica')).toBeVisible();
    await tekstovi(page);
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremljeno')).toBeVisible();
    await expect(page.locator('#mrezaPolica')).toHaveCount(0);
    await tekstovi(page);
    expect(st.edge).toHaveLength(1);
    expect(st.errors).toEqual([]);
  });

  test('izbor police se zatvori jer se police ne daju pročitati', async ({ page }) => {
    const st = await pisem(page);
    await page.route(PROJEKT + '/rest/v1/nodes**', (r) => (r.request().method() === 'OPTIONS'
      ? r.fulfill({ status: 204, headers: CORS }) : json(r, { message: 'palo' }, 500)));
    await page.locator('#mrezaSpremi').click();
    await expect(page.locator('.mreza-spremi-greska')).toBeVisible();
    await expect(page.locator('#mrezaSpremi')).toBeVisible();
    await tekstovi(page);
    expect(st.errors).toEqual([]);
  });

  test('`spremi_promijenjena` → „Ponovno učitaj objavu" precrta cijeli ekran', async ({ page }) => {
    const st = await pisem(page, { edge: () => ({ status: 409, tijelo: { error: 'spremi_promijenjena' } }) });
    await page.locator('#mrezaSpremi').click();
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremi-ponovno')).toBeVisible();
    await page.evaluate(() => { window.__main = document.querySelector('#zajednicaRoot main'); });
    await page.locator('.mreza-spremi-ponovno').click();
    await expect.poll(() => zovi(st, 'objava_citaj').length).toBe(2);
    await expect.poll(() => st.komentari).toBe(2);
    await expect(page.locator('#mrezaSpremi')).toBeVisible();
    expect(await page.evaluate(() => document.querySelector('#zajednicaRoot main') !== window.__main)).toBe(true);
    await tekstovi(page);
    expect(st.errors).toEqual([]);
  });
});
