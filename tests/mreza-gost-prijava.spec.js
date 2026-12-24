// MREŽA M2: prijava u prvim trenucima, dok supabase još nije dovršio `getSession`.
//
// Grana `!authSpreman` u `js/mreza.js` (`naPromjenuRacuna`) ne dohvaća ponovno. To vrijedi SAMO dok dohvat
// ne može otići prije kraja `getSession`: supabase-js pred svakim RPC-om sam čeka sesiju. Ovdje se to mjeri
// (koji je token zahtjev stvarno ponio). Nadogradnja SDK-a koja to promijeni mora pasti ovdje.
const { test, expect } = require('@playwright/test');
const { SOKRAT_CATALOG } = require('../data/catalog.js');

const PROJEKT = 'https://mrezatest.supabase.co';
const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@**';
const ID = '11111111-1111-4111-8111-111111111111';
const STARI = '00000000-0000-4000-8000-00000000abcd';
const NOVI = '00000000-0000-4000-8000-00000000dcba';
const SID = SOKRAT_CATALOG.subjects[0].id;

const korisnik = (id) => ({ id, aud: 'authenticated', role: 'authenticated', email: id.slice(-4) + '@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: { questionnaire_done: true } });
const token = (id) => 'e30.e30.' + id.slice(-4);
const sesija = (id, istekla) => ({ access_token: token(id), token_type: 'bearer', expires_in: 3600,
  expires_at: Math.floor(Date.now() / 1000) + (istekla ? -60 : 3600), refresh_token: 'r-' + id, user: korisnik(id) });

const objava = { id: ID, predmet: SID, naslov: 'Objava', opis: null, autor: 'ana', brojke: { kartica: 1 }, verzija: 1,
  objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', moja: false, stanje: 'ziva',
  payload: { tema: { name: 'Tema', flashcards: [{ question: 'P', answer: 'O' }] } } };

const EKRANI = [
  { ime: 'objava', adresa: '/#/zajednica/' + SID + '/' + ID, rpc: 'objava_citaj', tijelo: () => objava,
    gost: (page) => expect(page.locator('.mreza-korisno-prijava')).toBeVisible(),
    prijavljen: (page) => expect(page.locator('#mrezaKorisno')).toBeVisible() },
  { ime: 'popis', adresa: '/#/zajednica/' + SID, rpc: 'zajednica_popis',
    tijelo: (moj) => ({ ukupno: 1, od: 0, objave: [Object.assign({}, objava, { moja: moj })] }),
    gost: (page) => expect(page.locator('#zajednicaRoot a.lesson-card')).not.toContainText('Tvoja objava'),
    prijavljen: (page) => expect(page.locator('#zajednicaRoot a.lesson-card')).toContainText('Tvoja objava') },
  { ime: 'profil', adresa: '/#/u/ana', rpc: 'profil_javni',
    tijelo: (moj) => ({ nadimak: 'ana', ime: null, opis: null, privatan: false, ukupno: 0, korisno: 0, moj, vidljivost: moj ? 'private' : null, objave: [] }),
    gost: (page) => expect(page.locator('#korisnikRoot .mreza-profil-moj')).toHaveCount(0),
    prijavljen: (page) => expect(page.locator('#korisnikRoot .mreza-profil-moj')).toBeVisible() }
];

/** Hladan dolazak na adresu; `st.pozivi` = RPC-ovi ekrana s tokenom koji su stvarno ponijeli. */
async function hladno(page, e, { istekla, zadrziPrvi }) {
  const st = { pozivi: [], osvjezenja: [], errors: [], pustiPrvi: null };
  page.on('pageerror', (err) => st.errors.push(err.message));
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    const json = (tijelo, status) => route.fulfill({ status: status || 200, contentType: 'application/json', body: JSON.stringify(tijelo) });
    const ime = u.pathname.split('/').pop();
    const nosi = (r.headers().authorization || '').replace('Bearer ', '');
    if (u.pathname.startsWith('/rest/v1/rpc/') && ime === e.rpc) {
      st.pozivi.push(nosi);
      const odg = () => json(e.tijelo(nosi === token(NOVI)));
      if (zadrziPrvi && st.pozivi.length === 1) { st.pustiPrvi = odg; return; }
      return odg();
    }
    if (ime === 'objava_korisnost') return json({ korisno: 1, moj_glas: false, spremljeno: null });
    if (u.pathname === '/auth/v1/token') {
      if (u.searchParams.get('grant_type') === 'refresh_token') {   // obnova istekle sesije STOJI dok je test ne pusti
        st.osvjezenja.push(() => json({ error: 'invalid_grant', error_description: 'Invalid Refresh Token' }, 400));
        return;
      }
      return json(sesija(NOVI));
    }
    if (u.pathname === '/auth/v1/user') return json(korisnik(NOVI));
    return json([]);
  });
  await page.route(SDK, async (route) => { await new Promise((ok) => setTimeout(ok, 500)); await route.continue(); });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
    } catch (err) { /* privatni način */ }
    window.__auth = [];
    document.addEventListener('DOMContentLoaded', () => SokratAuth.onChange((u, ev) => window.__auth.push(ev)));
  }, [PROJEKT, istekla ? sesija(STARI, true) : null]);
  await page.goto(e.adresa);
  return st;
}

const prijava = (page) => page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'b@primjer.hr', password: 'lozinka123' }));
const smiri = (page) => page.waitForTimeout(500);   // samo za negativne tvrdnje (drugi dohvat bi dotad krenuo)

for (const e of EKRANI) {
  test(`${e.ime}: gost se prijavi dok prvi dohvat još stoji → drugi dohvat s tokenom`, async ({ page }) => {
    const st = await hladno(page, e, { zadrziPrvi: true });
    await expect.poll(() => st.pozivi.length).toBe(1);
    expect(st.pozivi[0]).toBe('sb_publishable_test');   // otišao je kao gost
    await prijava(page);                                // odmah, bez čekanja na ijedan auth-događaj
    await expect.poll(() => st.pozivi.length).toBe(2);
    expect(st.pozivi[1]).toBe(token(NOVI));
    await e.prijavljen(page);
    await st.pustiPrvi();                               // zakašnjeli gostov odgovor ne gazi korisnikov ekran
    await smiri(page);
    await e.prijavljen(page);
    expect(st.pozivi.length).toBe(2);
    expect(st.errors).toEqual([]);
  });

  test(`${e.ime}: prijava dok \`getSession\` još traje → dohvat nije otišao kao gost, jedan je i nosi token`, async ({ page }) => {
    const st = await hladno(page, e, { istekla: true });
    await expect.poll(() => st.osvjezenja.length).toBeGreaterThan(0);
    await smiri(page);
    expect(st.pozivi).toEqual([]);                      // bez kraja `getSession` ništa ne odlazi
    await prijava(page);                                // SDK obavijest drži u redu do kraja inicijalizacije
    expect(st.pozivi).toEqual([]);
    for (const pusti of st.osvjezenja) await pusti();
    await expect.poll(() => page.evaluate(() => window.__auth)).toContain('INITIAL_SESSION');
    // `SIGNED_IN` je stigao PRIJE kraja `getSession` (grana `!authSpreman`)
    const redom = await page.evaluate(() => window.__auth);
    expect(redom.indexOf('SIGNED_IN')).toBeGreaterThanOrEqual(0);
    expect(redom.indexOf('SIGNED_IN')).toBeLessThan(redom.indexOf('INITIAL_SESSION'));
    await e.prijavljen(page);
    await smiri(page);
    expect(st.pozivi).toEqual([token(NOVI)]);
    expect(st.errors).toEqual([]);
  });

  test(`${e.ime}: gost koji se ne prijavi ostaje na jednom dohvatu`, async ({ page }) => {
    const st = await hladno(page, e, {});
    await e.gost(page);
    await smiri(page);
    expect(st.pozivi).toEqual(['sb_publishable_test']);
    expect(st.errors).toEqual([]);
  });
}
