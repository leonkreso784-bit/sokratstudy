// MREŽA M2: promjena računa na zajedničkom uređaju — stanje prethodnog korisnika ne smije ostati.
//
// Račun se mijenja PRAVIM putem aplikacije (supabase-js → `onAuthStateChange` → `SokratAuth.onChange`):
// `SokratAuth.signOut()`, `signInWithPassword` i `refreshSession` prema LAŽNOM projektu.
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const ID = '11111111-1111-4111-8111-111111111111';
const AUTOR = '00000000-0000-4000-8000-00000000abcd';
const DRUGI = '00000000-0000-4000-8000-00000000dcba';
const TAJNA = 'TAJNI_RAZLOG_42';

const korisnik = (id) => ({ id, aud: 'authenticated', role: 'authenticated', email: id.slice(-4) + '@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: { questionnaire_done: true } });
const sesija = (id) => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r-' + id, user: korisnik(id) });

const objava = (sid, dodatno) => Object.assign({
  id: ID, predmet: sid, naslov: 'Moja objava', opis: null, autor: 'ana',
  brojke: { lekcija: 1, kartica: 1, pitanja: 0, dopuna: 0, blokova: 0 }, ima_poveznice: false, verzija: 1,
  objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', moja: false,
  stanje: 'ziva', payload: { tema: { name: 'Tema', flashcards: [{ question: 'P', answer: 'O' }] } }
}, dodatno);
const uklonjena = (sid) => objava(sid, { moja: true, stanje: 'uklonjena', razlog: TAJNA, payload: null });
const NEMA = { status: 400, tijelo: { code: 'P0002', message: 'objava_nema' } };

/** Oba RPC-a mreže stoje u redu čekanja: test sam odlučuje kada i što baza odgovara. */
async function pripremi(page) {
  const st = { red: [], errors: [], prijavaKao: DRUGI };
  page.on('pageerror', (e) => st.errors.push(e.message));
  await page.route(PROJEKT + '/**', async (route) => {
    const u = new URL(route.request().url());
    const json = (tijelo, status) => route.fulfill({ status: status || 200, contentType: 'application/json', body: JSON.stringify(tijelo) });
    if (u.pathname === '/rest/v1/rpc/zajednica_popis' || u.pathname === '/rest/v1/rpc/objava_citaj') {
      st.red.push({ ime: u.pathname.split('/').pop(), route });
      return;
    }
    if (u.pathname === '/auth/v1/token') return json(sesija(st.prijavaKao));
    if (u.pathname === '/auth/v1/user') return json(korisnik(st.prijavaKao));
    return json([]);
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (!sessionStorage.getItem('posijano')) {
        localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
        sessionStorage.setItem('posijano', '1');
      }
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, sesija(AUTOR)]);
  await page.goto('/');
  await page.waitForFunction(() => window.SokratLoad && window.navigateTo && window.SOKRAT_CATALOG
    && typeof SokratAuth !== 'undefined' && !!SokratAuth.getUser());
  st.sid = await page.evaluate(() => SOKRAT_CATALOG.subjects[0].id);
  return st;
}

const idi = (page, hash) => page.evaluate((h) => { location.hash = h; }, hash);
const ceka = (st, n) => expect.poll(() => st.red.length).toBe(n);
async function odgovori(page, z, odg) {
  const gotovo = page.waitForEvent('requestfinished', (r) => r === z.route.request());
  await z.route.fulfill({ status: odg.status || 200, contentType: 'application/json', body: JSON.stringify(odg.tijelo) });
  await gotovo;
  await page.evaluate(() => new Promise((r) => setTimeout(r, 100)));   // da aplikacija obradi odgovor
}
const odjava = (page) => page.evaluate(() => SokratAuth.signOut());
async function prijavaKao(page, st, id) {
  st.prijavaKao = id;
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'a@primjer.hr', password: 'lozinka123' }));
  await page.waitForFunction((u) => SokratAuth.getUser() && SokratAuth.getUser().id === u, id);
}

const Z = '#zajednica-page';

test('(a) uklonjena objava s razlogom: odjava isprazni ekran PRIJE novog odgovora', async ({ page }) => {
  const st = await pripremi(page);
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await ceka(st, 1);
  await odgovori(page, st.red[0], { tijelo: uklonjena(st.sid) });
  await expect(page.locator(Z + ' .mreza-poruka p')).toContainText(TAJNA);

  await odjava(page);
  await ceka(st, 2);                                              // novi dohvat je krenuo i STOJI
  await expect(page.locator(Z + ' .mreza-ucitavanje')).toBeVisible();   // ekran je nacrtan u novom stanju
  expect(await page.locator('#zajednicaRoot').textContent()).not.toContain(TAJNA);

  await odgovori(page, st.red[1], NEMA);
  await expect(page.locator(Z + ' .mreza-poruka h2')).toHaveText('Ovaj materijal nije dostupan.');
  expect(await page.locator('#zajednicaRoot').textContent()).not.toContain(TAJNA);
  expect(st.errors).toEqual([]);
});

test('(b) živa vlastita objava: drugi korisnik dobije „Prijavi"', async ({ page }) => {
  const st = await pripremi(page);
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await ceka(st, 1);
  await odgovori(page, st.red[0], { tijelo: objava(st.sid, { moja: true }) });
  await expect(page.locator(Z + ' a.mat-plocica')).toHaveCount(1);
  await expect(page.locator(Z + ' .mreza-prijavi')).toHaveCount(0);

  await prijavaKao(page, st, DRUGI);
  await ceka(st, 2);
  await odgovori(page, st.red[1], { tijelo: objava(st.sid, { moja: false }) });
  await expect(page.locator(Z + ' .mreza-prijavi')).toBeVisible();
  await expect(page.locator('#zajednicaRoot')).not.toContainText('Tvoja objava');
  expect(st.errors).toEqual([]);
});

test('(c) popis: oznake vlasnika iz starog odgovora ne ostaju', async ({ page }) => {
  const st = await pripremi(page);
  const popis = (moja) => ({ tijelo: { ukupno: 1, od: 0, objave: [objava(st.sid, { moja })] } });
  await idi(page, '#/zajednica/' + st.sid);
  await ceka(st, 1);
  await odgovori(page, st.red[0], popis(true));
  await expect(page.locator(Z + ' a.lesson-card')).toContainText('Tvoja objava');

  await prijavaKao(page, st, DRUGI);
  await ceka(st, 2);
  await expect(page.locator(Z + ' .mreza-ucitavanje')).toBeVisible();
  await expect(page.locator('#zajednicaRoot')).not.toContainText('Tvoja objava');
  await odgovori(page, st.red[1], popis(false));
  await expect(page.locator(Z + ' a.lesson-card')).toHaveCount(1);
  await expect(page.locator('#zajednicaRoot')).not.toContainText('Tvoja objava');
  expect(st.errors).toEqual([]);
});

test('(d) zakašnjeli razlog starog računa koji stigne poslije promjene ne crta se', async ({ page }) => {
  const st = await pripremi(page);
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await ceka(st, 1);                       // dohvat autora STOJI
  await odjava(page);
  await ceka(st, 2);
  await odgovori(page, st.red[1], NEMA);
  await expect(page.locator(Z + ' .mreza-poruka h2')).toHaveText('Ovaj materijal nije dostupan.');
  await odgovori(page, st.red[0], { tijelo: uklonjena(st.sid) });
  await expect(page.locator(Z + ' .mreza-poruka h2')).toHaveText('Ovaj materijal nije dostupan.');
  expect(await page.locator('#zajednicaRoot').textContent()).not.toContain(TAJNA);
  expect(st.errors).toEqual([]);
});

test('(d2) zakašnjela živa objava starog računa ne ulazi u keš ni u `subjectDataMap`', async ({ page }) => {
  const st = await pripremi(page);
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await ceka(st, 1);
  await odjava(page);
  await ceka(st, 2);
  await odgovori(page, st.red[1], NEMA);
  await odgovori(page, st.red[0], { tijelo: objava(st.sid, { moja: true }) });
  expect(await page.evaluate((k) => !!subjectDataMap[k], 'objava:' + ID)).toBe(false);
  await page.evaluate((id) => { window.SokratMreza.sadrzaj(id).catch(() => {}); }, ID);
  await ceka(st, 3);                       // iz keša ne bi bilo novog poziva
  await odgovori(page, st.red[2], NEMA);
});

test('(e) osvježenje tokena i ponovljena prijava istog korisnika ne diraju ekran', async ({ page }) => {
  const st = await pripremi(page);
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await ceka(st, 1);
  await odgovori(page, st.red[0], { tijelo: uklonjena(st.sid) });
  await expect(page.locator(Z + ' .mreza-poruka p')).toContainText(TAJNA);
  await page.evaluate(() => {
    window.__dogadaji = [];
    window.__crtanja = 0;
    SokratAuth.onChange((u, e) => window.__dogadaji.push(e));
    new MutationObserver(() => { window.__crtanja += 1; }).observe(document.getElementById('zajednicaRoot'), { childList: true, subtree: true });
  });
  st.prijavaKao = AUTOR;
  await page.evaluate(() => SokratAuth.getClient().auth.refreshSession());
  await prijavaKao(page, st, AUTOR);
  await expect.poll(() => page.evaluate(() => window.__dogadaji)).toEqual(expect.arrayContaining(['TOKEN_REFRESHED', 'SIGNED_IN']));
  await page.evaluate(() => new Promise((r) => setTimeout(r, 300)));
  expect(await page.evaluate(() => window.__crtanja)).toBe(0);
  expect(st.red.length).toBe(1);
  await expect(page.locator(Z + ' .mreza-poruka p')).toContainText(TAJNA);
});

test('(f) izvan zajednice promjena računa ne dohvaća ništa; keš snimke se prazni', async ({ page }) => {
  const st = await pripremi(page);
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await ceka(st, 1);
  await odgovori(page, st.red[0], { tijelo: objava(st.sid, { moja: true }) });
  await expect(page.locator(Z + ' a.mat-plocica')).toHaveCount(1);
  await idi(page, '#/zajednica');
  await idi(page, '#/browse');
  await expect(page.locator(Z)).not.toHaveClass(/active/);
  await prijavaKao(page, st, DRUGI);
  await page.evaluate(() => new Promise((r) => setTimeout(r, 300)));
  expect(st.red.length).toBe(1);
  await page.evaluate((id) => { window.SokratMreza.sadrzaj(id).catch(() => {}); }, ID);
  await ceka(st, 2);
  await odgovori(page, st.red[1], NEMA);
});

// ── hladan dolazak na poveznicu: jedno otvaranje = jedan dohvat i jedan događaj ─────────────────
const { SOKRAT_CATALOG } = require('../data/catalog.js');
const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@**';

/** Prva navigacija ide RAVNO na adresu; SDK kasni, pa `mreza.js` sigurno stigne prije sesije. */
async function hladno(page, { gost, objava: naObjavu }) {
  const st = { red: [], errors: [], prijavaKao: AUTOR, sid: SOKRAT_CATALOG.subjects[0].id };
  page.on('pageerror', (e) => st.errors.push(e.message));
  await page.route(PROJEKT + '/**', async (route) => {
    const u = new URL(route.request().url());
    const json = (tijelo) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(tijelo) });
    if (u.pathname === '/rest/v1/rpc/zajednica_popis' || u.pathname === '/rest/v1/rpc/objava_citaj') {
      st.red.push({ ime: u.pathname.split('/').pop(), route });
      return;
    }
    if (u.pathname === '/auth/v1/token') return json(sesija(st.prijavaKao));
    if (u.pathname === '/auth/v1/user') return json(korisnik(st.prijavaKao));
    return json([]);
  });
  await page.route(SDK, async (route) => { await new Promise((r) => setTimeout(r, 500)); await route.continue(); });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
    window.__metrika = [];
    window.__auth = [];
    const spijun = { dogadaj: (ime) => { window.__metrika.push(ime); return true; } };
    Object.defineProperty(window, 'SokratMetrika', { get: () => spijun, set: () => {} });
    document.addEventListener('DOMContentLoaded', () => SokratAuth.onChange((u, e) => window.__auth.push(e)));
  }, [PROJEKT, gost ? null : sesija(AUTOR)]);
  await page.goto('/#/zajednica/' + st.sid + (naObjavu ? '/' + ID : ''));
  await ceka(st, 1);
  await expect.poll(() => page.evaluate(() => window.__auth)).toContain('INITIAL_SESSION');
  await page.evaluate(() => new Promise((r) => setTimeout(r, 300)));   // drugi dohvat bi dotad krenuo
  return st;
}
const metrika = (page, ime) => page.evaluate((i) => window.__metrika.filter((x) => x === i).length, ime);
const odgovorObjava = (st) => ({ tijelo: objava(st.sid) });
const odgovorPopis = (st) => ({ tijelo: { ukupno: 1, od: 0, objave: [objava(st.sid)] } });

for (const gost of [false, true]) {
  const tko = gost ? 'gost' : 'prijavljen';
  for (const naObjavu of [true, false]) {
    const rpcIme = naObjavu ? 'objava_citaj' : 'zajednica_popis';
    const dogadaj = naObjavu ? 'mreza_objava' : 'mreza_zajednica';
    test(`hladan dolazak (${tko}): jedan ${rpcIme} i jedan ${dogadaj}`, async ({ page }) => {
      const st = await hladno(page, { gost, objava: naObjavu });
      expect(st.red.map((z) => z.ime)).toEqual([rpcIme]);
      await odgovori(page, st.red[0], naObjavu ? odgovorObjava(st) : odgovorPopis(st));
      await expect(page.locator(Z + (naObjavu ? ' a.mat-plocica' : ' a.lesson-card'))).toHaveCount(1);
      expect(st.red.length).toBe(1);
      expect(await metrika(page, dogadaj)).toBe(1);
      expect(st.errors).toEqual([]);
    });
  }
}

test('hladan gost koji se potom prijavi i dalje dobiva svjež dohvat', async ({ page }) => {
  const st = await hladno(page, { gost: true, objava: true });
  await odgovori(page, st.red[0], odgovorObjava(st));
  await expect(page.locator(Z + ' a.mat-plocica')).toHaveCount(1);
  await prijavaKao(page, st, DRUGI);
  await ceka(st, 2);
});

for (const naObjavu of [true, false]) {
  const dogadaj = naObjavu ? 'mreza_objava' : 'mreza_zajednica';
  test(`napušten pogled ne šalje ${dogadaj}`, async ({ page }) => {
    const st = await pripremi(page);
    await page.evaluate(() => {
      window.__metrika = [];
      window.SokratMetrika = { dogadaj: (ime) => { window.__metrika.push(ime); return true; } };
    });
    await idi(page, '#/zajednica/' + st.sid + (naObjavu ? '/' + ID : ''));
    await ceka(st, 1);
    await idi(page, '#/zajednica');                        // otišao je prije odgovora
    await expect(page.locator(Z + ' .mreza-smjer').first()).toBeVisible();
    await odgovori(page, st.red[0], naObjavu ? odgovorObjava(st) : odgovorPopis(st));
    expect(await metrika(page, dogadaj)).toBe(0);
  });
}
