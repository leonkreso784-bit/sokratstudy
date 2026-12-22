// IGRA faza 3, cigla 3/4 — „MOJ NAPREDAK" (#/igra/napredak) kroz sučelje s LAŽNIM Supabaseom.
//
// Nijedan pravi poziv ne ide van: Supabase je preusmjeren na lažni projekt (`sokrat-supabase-override`, kao
// u rokovi.spec.js) sa spremljenom sesijom ili bez nje. ⚠️ SVAKI `/rest/v1/rpc/game_` osim lažiranog
// `game_my_progress` se BLOKIRA (kao u igra.spec.js) — inače bi gost pisao u PRODUKCIJU.
//
// Ugovor: `#igraRoot .igra-napredak`; gost → `.igra-napredak-gost` i NULA zahtjeva; prijavljen → jedan poziv
// s tijelom {"p_subject":null}; niz · predmeti (naziv iz kataloga + poveznica u igru) · zadnje igre ·
// promašeno (ključ = prvih 16 hex SHA-256 teksta STVARNOG pitanja iz kviza te2 → tekst + poveznica u kviz).
// Poslužiteljsku stranu (točnost ključa u bazi, tuđi podaci) mjeri `npm run test:igra-izazov` (I9–I12).
const { test, expect } = require('@playwright/test');

const SUPA = 'https://igranapredak.supabase.co';
const SID = 'te2';

test.use({ reducedMotion: 'reduce' });
test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom; 320 px test postavlja vlastitu širinu');
});

function sesija() {
  const sad = Math.floor(Date.now() / 1000);
  return {
    access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: sad + 3600, refresh_token: 'lazni-refresh',
    user: { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr' }
  };
}

/** `stanje`: { odgovor: objekt | 500, pozivi: [tijela game_my_progress], ostaliGame: [adrese] }. */
async function otvori(browser, baseURL, stanje, opts) {
  const ctx = await browser.newContext({
    viewport: { width: (opts && opts.w) || 393, height: 852 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    reducedMotion: 'reduce', baseURL
  });
  const page = await ctx.newPage();
  stanje.pageerrors = [];
  page.on('pageerror', (e) => stanje.pageerrors.push(String(e)));
  // 1) SVE što je igra-RPC na bilo kojem poslužitelju: blokirano (redoslijed: kasnije registrirano ima prednost)
  await page.route(/\/rest\/v1\/rpc\/game_/, (r) => { stanje.ostaliGame.push(r.request().url()); return r.abort(); });
  // 2) lažni Supabase: 404 za sve, osim napretka
  await page.route(SUPA + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (u.pathname === '/rest/v1/rpc/game_my_progress') {
      stanje.pozivi.push(r.postData());
      if (stanje.odgovor === 500) return route.fulfill({ status: 500, headers: cors, contentType: 'application/json', body: '{"message":"boom"}' });
      return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(stanje.odgovor) });
    }
    // 4/4: „Moj napredak" čita i dvoboje (read-only) — lažno prazan popis; sve ostalo `game_` i dalje se blokira
    if (u.pathname === '/rest/v1/rpc/game_my_duels') return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: '[]' });
    if (u.pathname.indexOf('/rest/v1/rpc/game_') === 0) { stanje.ostaliGame.push(r.url()); return route.abort(); }
    return route.fulfill({ status: 404, headers: cors, contentType: 'application/json', body: '{}' });
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-igranapredak-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
  }, [SUPA, opts && opts.gost ? null : sesija()]);
  return { ctx, page };
}

const novoStanje = (odgovor) => ({ odgovor, pozivi: [], ostaliGame: [], pageerrors: [] });
/** `game_` pozivi osim čitanja naslovnice: test kreće s `/`, a kartica igre (IGRA 3/5) ondje anonimno čita
 *  `game_landing` — to nije poziv napretka ni pisanje, pa ne ulazi u „nijedan drugi game_ poziv". */
const drugiGame = (st) => st.ostaliGame.filter((u) => !/\/rpc\/game_landing\b/.test(u));

/** Ključ + tekst pitanja te2 i naziv predmeta izračunani U PREGLEDNIKU, istim hashom kao igra (SHA-256, 16 hex). */
async function stvarnoPitanje(page) {
  await page.goto('/');
  await page.waitForFunction(() => typeof SokratCatalog !== 'undefined' && window.SokratContent && typeof navigateTo === 'function', null, { timeout: 30000 });
  return page.evaluate(async (s) => {
    const sub = SokratCatalog.getSubject(s);
    for (const l of sub.lessons || []) {
      const d = await Promise.resolve(window.SokratContent.loadLesson(s, l.id)).catch(() => null);
      if (!d) continue;
      for (const kat of Object.keys(d)) {
        const q = ((d[kat] && d[kat].quiz) || []).find((x) => x && x.question && Array.isArray(x.options));
        if (q) {
          const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(q.question)));
          const kljuc = Array.from(new Uint8Array(b).slice(0, 8)).map((x) => (x < 16 ? '0' : '') + x.toString(16)).join('');
          return { kljuc, tekst: String(q.question), naziv: sub.name };
        }
      }
    }
    return null;
  }, SID);
}

async function otvoriNapredak(page) {
  // HLADAN dolazak (about:blank pa adresa): ugovor „jedan poziv" mjeri se bez prethodne stranice, jer
  // ručna izmjena hasha na već otvorenoj stranici šalje poziv DVAPUT (`hashchange` u js/navigation.js, otvoreno).
  await page.goto('about:blank');
  await page.goto('/#/igra/napredak');
  await page.waitForSelector('#igraRoot .igra-napredak', { timeout: 30000 });
}

function lazniOdgovor(kljuc) {
  return {
    danas: '2026-12-21',
    predmeti: [{ predmet: SID, rekord: 140, igara: 6, zadnja: '2026-12-21' }],
    niz: { trenutni: 4, najdulji: 9, danas_igrao: true },
    igre: [
      { predmet: SID, dan: '2026-12-21', km: 140, pitanja: 8, tocnih: 5, izazov: true, gotovo: true, pocetak: '2026-12-21T10:00:00Z' },
      { predmet: SID, dan: '2026-12-20', km: 60, pitanja: 4, tocnih: 2, izazov: false, gotovo: true, pocetak: '2026-12-20T10:00:00Z' }
    ],
    promaseno: [
      { predmet: SID, kljuc, puta: 3, kad: '2026-12-21T10:05:00Z' },
      { predmet: SID, kljuc: 'ffffffffffffffff', puta: 1, kad: '2026-12-20T10:05:00Z' }   // ne postoji u gradivu
    ]
  };
}

test('gost: poruka + prijava, a game_my_progress se NE šalje', async ({ browser, baseURL }) => {
  const st = novoStanje(lazniOdgovor('x'));
  const { ctx, page } = await otvori(browser, baseURL, st, { gost: true });
  await otvoriNapredak(page);
  await expect(page.locator('#igraRoot .igra-napredak-gost')).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.igra-napredak-gost button')).toBeVisible();
  await expect(page.locator('.igra-niz')).toHaveCount(0);
  await expect(page.locator('.igra-napredak-predmet')).toHaveCount(0);
  expect(st.pozivi, 'gost ne šalje zahtjev na game_my_progress').toEqual([]);
  expect(drugiGame(st), 'nijedan drugi game_ poziv (nema pisanja)').toEqual([]);
  await ctx.close();
});

test('prijavljen: niz, predmeti, zadnje igre i promašeno s linkom u kviz', async ({ browser, baseURL }) => {
  const st = novoStanje(null);
  const { ctx, page } = await otvori(browser, baseURL, st);
  const pit = await stvarnoPitanje(page);
  expect(pit, 'te2 ima barem jedno kviz-pitanje').not.toBeNull();
  st.odgovor = lazniOdgovor(pit.kljuc);
  await otvoriNapredak(page);
  await expect(page.locator('.igra-niz')).toBeVisible({ timeout: 20000 });

  // točno jedan poziv, s točnim tijelom
  expect(st.pozivi).toEqual(['{"p_subject":null}']);

  // niz: trenutni i najdulji iz odgovora
  const niz = await page.locator('.igra-niz').innerText();
  expect(niz).toMatch(/\b4\b/);
  expect(niz).toMatch(/\b9\b/);

  // predmeti: broj, poveznica u igru, naziv iz kataloga
  const kartice = page.locator('.igra-napredak-predmet');
  await expect(kartice).toHaveCount(st.odgovor.predmeti.length);
  await expect(kartice.first().locator('a[href="#/igra/' + SID + '"]')).toHaveCount(1);
  expect(pit.naziv, 'predmet u katalogu ima naziv').toBeTruthy();
  await expect(kartice.first()).toContainText(pit.naziv);
  await expect(kartice.first()).toContainText('140');

  // zadnje igre
  await expect(page.locator('.igra-napredak-igre li')).toHaveCount(st.odgovor.igre.length);

  // promašeno: TOČNO jedno (izmišljeni ključ otpada), tekst stvarnog pitanja, poveznica u kviz predmeta
  const pm = page.locator('.igra-promaseno li');
  await expect(pm).toHaveCount(1);
  await expect(pm).toContainText(pit.tekst.slice(0, 40));
  const kviz = pm.locator('a.igra-promaseno-kviz');
  await expect(kviz).toHaveCount(1);
  expect(await kviz.getAttribute('href')).toMatch(/^#\/subject\/te2\//);

  expect(drugiGame(st)).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('prijavljen s praznim listama: poruka „još nema igara"', async ({ browser, baseURL }) => {
  const st = novoStanje({ danas: '2026-12-21', predmeti: [], niz: { trenutni: 0, najdulji: 0, danas_igrao: false }, igre: [], promaseno: [] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await otvoriNapredak(page);
  await expect(page.locator('.igra-napredak-prazno')).toBeVisible({ timeout: 20000 });
  expect(st.pozivi).toEqual(['{"p_subject":null}']);
  await expect(page.locator('.igra-napredak-predmet')).toHaveCount(0);
  await ctx.close();
});

test('RPC vrati 500: poruka, bez neuhvaćene greške', async ({ browser, baseURL }) => {
  const st = novoStanje(500);
  const { ctx, page } = await otvori(browser, baseURL, st);
  await otvoriNapredak(page);
  await expect(page.locator('.igra-napredak-prazno')).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.igra-niz')).toHaveCount(0);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('izbor igre: prijavljen ima ulaz u „Moj napredak", gost nema', async ({ browser, baseURL }) => {
  const prij = novoStanje(null);
  const a = await otvori(browser, baseURL, prij);
  await a.page.goto('/#/igra');
  await expect(a.page.locator('#igraRoot .igra-fakultet').first()).toBeVisible({ timeout: 30000 });
  await expect(a.page.locator('a.igra-napredak-ulaz[href="#/igra/napredak"]')).toBeVisible({ timeout: 20000 });
  // klik vodi na ekran napretka
  await a.page.locator('a.igra-napredak-ulaz').click();
  await expect(a.page.locator('#igraRoot .igra-napredak')).toBeVisible({ timeout: 20000 });
  await expect(a.page).toHaveURL(/#\/igra\/napredak$/);
  await a.ctx.close();

  const gost = novoStanje(null);
  const b = await otvori(browser, baseURL, gost, { gost: true });
  await b.page.goto('/#/igra');
  await expect(b.page.locator('#igraRoot .igra-fakultet').first()).toBeVisible({ timeout: 30000 });
  await b.page.waitForTimeout(1500);   // dajemo klijentu vremena da (krivo) doda ulaz; ovdje je izostanak tvrdnja
  await expect(b.page.locator('a.igra-napredak-ulaz')).toHaveCount(0);
  await b.ctx.close();
});

test('telefon 320 px: bez vodoravnog prelijevanja (gost i prijavljen s podacima)', async ({ browser, baseURL }) => {
  const gost = novoStanje(null);
  const g = await otvori(browser, baseURL, gost, { gost: true, w: 320 });
  await otvoriNapredak(g.page);
  await expect(g.page.locator('.igra-napredak-gost')).toBeVisible({ timeout: 20000 });
  expect(await g.page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'gost 320 px').toBe(true);
  await g.ctx.close();

  const st = novoStanje(null);
  const p = await otvori(browser, baseURL, st, { w: 320 });
  const pit = await stvarnoPitanje(p.page);
  st.odgovor = lazniOdgovor(pit.kljuc);
  await otvoriNapredak(p.page);
  await expect(p.page.locator('.igra-promaseno li')).toHaveCount(1, { timeout: 20000 });
  expect(await p.page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'prijavljen 320 px').toBe(true);
  await p.ctx.close();
});
