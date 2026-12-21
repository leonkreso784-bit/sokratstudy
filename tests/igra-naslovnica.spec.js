// IGRA faza 3, cigla 3/5 — ŽIVA KARTICA IGRE NA NASLOVNICI (`#landingIgra`) kroz sučelje s LAŽNIM Supabaseom.
//
// Nijedan pravi poziv ne ide van: Supabase je preusmjeren na lažni projekt (`sokrat-supabase-override`, kao u
// igra-napredak.spec.js). ⚠️ SVAKI `/rest/v1/rpc/game_` osim lažiranog `game_landing` se BLOKIRA (kao u igra.spec.js)
// — inače bi test pisao u PRODUKCIJU; `ostaliGame` mora ostati prazan.
//
// Ugovor: jedan poziv `game_landing` s tijelom {"p_subject": X} (X iz povijesti ili null); odgovor s podacima →
// `.hero-igra-uzivo` unutar kartice (danas · predmet iz kataloga · top 3 kao ol/li · poziv) i `href="#/igra/<predmet>"`;
// bez podataka / greška / bez odgovora → kartica kakva je bila (`href="#/igra"`, bez `.hero-igra-uzivo`);
// ime ide kao TEKST; keš 5 min u kartici preglednika; 320 px bez prelijevanja.
// Ime po pravilu ljestvice: nadimak, a `ime: null` (bez nadimka) → „Igrač” / „Player”, nikad „null”.
// Poslužiteljsku stranu (`top` s imenima ili null, bez uuid-a) mjeri `npm run test:igra-izazov` (I13).
const { test, expect } = require('@playwright/test');

const SUPA = 'https://igranaslovnica.supabase.co';
const SID = 'te2';
// Položaj stariji od 24 h: svježi bi (js/navigation.js) naslovnicu odmah zamijenio stranicom učenja; klijent kartice dob ne gleda.
const STARO = Date.now() - 3 * 24 * 3600 * 1000;

test.use({ reducedMotion: 'reduce' });
test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom; 320 px test postavlja vlastitu širinu');
});

/**
 * `stanje.odgovor`: objekt | 500 | 'nikad' (zahtjev se ne završi). `stanje.pozivi`: tijela `game_landing`.
 * `opts.ls`: dodatni localStorage ključevi (vrijednost = objekt, serijalizira se).
 */
async function otvori(browser, baseURL, stanje, opts) {
  opts = opts || {};
  const ctx = await browser.newContext({
    viewport: { width: opts.w || 393, height: 852 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    reducedMotion: 'reduce', baseURL
  });
  const page = await ctx.newPage();
  stanje.pageerrors = [];
  page.on('pageerror', (e) => stanje.pageerrors.push(String(e)));
  // 1) sve igra-RPC-ove na bilo kojem poslužitelju: blokirano (kasnije registrirano ima prednost)
  await page.route(/\/rest\/v1\/rpc\/game_/, (r) => { stanje.ostaliGame.push(r.request().url()); return r.abort(); });
  // 2) lažni Supabase: 404 za sve, osim `game_landing`
  await page.route(SUPA + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (u.pathname === '/rest/v1/rpc/game_landing') {
      stanje.pozivi.push(r.postData());
      if (stanje.odgovor === 'nikad') return new Promise(() => { /* nikad ne odgovori */ });
      if (stanje.odgovor === 500) return route.fulfill({ status: 500, headers: cors, contentType: 'application/json', body: '{"message":"boom"}' });
      return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(stanje.odgovor) });
    }
    if (u.pathname.indexOf('/rest/v1/rpc/game_') === 0) { stanje.ostaliGame.push(r.url()); return route.abort(); }
    return route.fulfill({ status: 404, headers: cors, contentType: 'application/json', body: '{}' });
  });
  await page.addInitScript(([p, ls, lang]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', lang);
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      Object.keys(ls).forEach((k) => localStorage.setItem(k, JSON.stringify(ls[k])));
    } catch (e) { /* privatni način */ }
  }, [SUPA, opts.ls || {}, opts.lang || 'hr']);
  return { ctx, page };
}

const novoStanje = (odgovor) => ({ odgovor, pozivi: [], ostaliGame: [], pageerrors: [] });

/** Hladan dolazak na naslovnicu (about:blank pa adresa) i čekanje da je naslovnica stvarno aktivna. */
async function naNaslovnicu(page) {
  await page.goto('about:blank');
  await page.goto('/');
  await page.waitForSelector('#landing-page.active #landingIgra', { timeout: 30000 });
}
/** Čeka pravi signal: klijent je poslao poziv, pa se mreža smirila (odgovor stigao i iscrtan). */
async function cekajPoziv(page, st, n) {
  await expect.poll(() => st.pozivi.length, { timeout: 30000 }).toBeGreaterThanOrEqual(n || 1);
  await page.waitForLoadState('networkidle');
}

const zivi = (o) => Object.assign({
  danas: '2026-12-21', igraca_danas: 5, predmet: SID, igraca_predmet: 4,
  top: [{ mjesto: 1, ime: 'Marta', km: 310 }, { mjesto: 3, ime: 'Ivo', km: 220 }, { mjesto: 4, ime: 'Ana', km: 180 }]
}, o || {});

async function nazivPredmeta(page, id) {
  await page.waitForFunction(() => typeof SokratCatalog !== 'undefined', null, { timeout: 30000 });
  return page.evaluate((s) => SokratCatalog.getSubject(s).name, id);
}

// ===== 1. tijelo poziva i povijest =====

test('jedan poziv game_landing; X = null bez povijesti', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi());
  const { ctx, page } = await otvori(browser, baseURL, st);
  await naNaslovnicu(page);
  await cekajPoziv(page, st);
  expect(st.pozivi).toEqual(['{"p_subject":null}']);
  expect(st.ostaliGame, 'nijedan drugi game_ poziv').toEqual([]);
  await ctx.close();
});

test('povijest: sokrat-last-position sa stvarnim predmetom → X = taj predmet', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi());
  const ls = { 'sokrat-last-position': { page: 'study', subject: SID, lesson: 'midterm-1', section: 'learn', category: 'learn', timestamp: STARO } };
  const { ctx, page } = await otvori(browser, baseURL, st, { ls });
  await naNaslovnicu(page);
  await cekajPoziv(page, st);
  expect(st.pozivi).toEqual(['{"p_subject":"' + SID + '"}']);
  await ctx.close();
});

test('povijest: nepostojeći predmet u last-position → X = null', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi());
  const ls = { 'sokrat-last-position': { page: 'study', subject: 'nema-takvog-predmeta', lesson: 'x', timestamp: STARO } };
  const { ctx, page } = await otvori(browser, baseURL, st, { ls });
  await naNaslovnicu(page);
  await cekajPoziv(page, st);
  expect(st.pozivi).toEqual(['{"p_subject":null}']);
  await ctx.close();
});

test('povijest igre (sokrat-igra) ima prednost pred last-position', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi());
  const ls = {
    'sokrat-igra': { rekord: { [SID]: 120 }, nedavno: {} },
    'sokrat-last-position': { page: 'study', subject: 'accounting', lesson: 'midterm-1', timestamp: STARO }
  };
  const { ctx, page } = await otvori(browser, baseURL, st, { ls });
  await naNaslovnicu(page);
  await cekajPoziv(page, st);
  expect(st.pozivi).toEqual(['{"p_subject":"' + SID + '"}']);
  await ctx.close();
});

test('povijest igre s nepostojećim predmetom otpada → last-position / null', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi());
  const ls = { 'sokrat-igra': { rekord: { 'nema-takvog-predmeta': 90 }, nedavno: {} } };
  const { ctx, page } = await otvori(browser, baseURL, st, { ls });
  await naNaslovnicu(page);
  await cekajPoziv(page, st);
  expect(st.pozivi).toEqual(['{"p_subject":null}']);
  await ctx.close();
});

// ===== 2. živa kartica =====

test('živa kartica: danas, predmet iz kataloga, top 3 s mjestima, poziv; klik vodi u izazov predmeta', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi());
  const { ctx, page } = await otvori(browser, baseURL, st);
  await naNaslovnicu(page);
  const kartica = page.locator('#landingIgra');
  const uzivo = kartica.locator('.hero-igra-uzivo');
  await expect(uzivo).toBeVisible({ timeout: 30000 });

  await expect(uzivo.locator('.hero-igra-danas')).toContainText('5');
  const naziv = await nazivPredmeta(page, SID);
  expect(naziv, 'predmet u katalogu ima naziv').toBeTruthy();
  await expect(uzivo.locator('.hero-igra-predmet')).toContainText(naziv);

  const li = kartica.locator('ol.hero-igra-top li');
  await expect(li).toHaveCount(3);
  await expect(li.nth(0)).toContainText('1.');
  await expect(li.nth(0)).toContainText('Marta');
  await expect(li.nth(1)).toContainText('3.');   // stvarno mjesto, rupa (2. je privatan) se ne preslaguje
  await expect(li.nth(1)).toContainText('Ivo');
  await expect(li.nth(2)).toContainText('4.');
  await expect(li.nth(2)).toContainText('Ana');
  await expect(kartica.locator('.hero-igra-cta')).toBeVisible();

  expect(await kartica.getAttribute('href')).toBe('#/igra/' + SID);
  await expect(kartica.locator('a, button'), 'kartica je JEDNA poveznica: nema ugniježđenih a/button').toHaveCount(0);

  expect(st.ostaliGame, 'naslovnica: nijedan drugi game_ poziv').toEqual([]);

  await kartica.click();
  await expect(page).toHaveURL(/#\/igra\/te2$/);
  await expect(page.locator('#igra-page.active, .igra-page.active').first()).toBeVisible({ timeout: 30000 });
  // `#/igra/te2` otvara izazov tog predmeta: igra traži run (blokirano kod nas, ništa ne ide u bazu), ali ništa ne odgovara
  await expect.poll(() => st.ostaliGame.some((u) => /game_start_run/.test(u)), { timeout: 30000 }).toBe(true);
  expect(st.ostaliGame.filter((u) => /game_answer/.test(u)), 'nitko ne odgovara bez klika').toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

// ===== 3. XSS =====

test('ime je TEKST: <img onerror> se ne izvršava i ne postaje element', async ({ browser, baseURL }) => {
  const zlo = '<img src=x onerror=window.__xss=1>';
  const st = novoStanje(zivi({ top: [{ mjesto: 1, ime: zlo, km: 100 }] }));
  const { ctx, page } = await otvori(browser, baseURL, st);
  await naNaslovnicu(page);
  const li = page.locator('#landingIgra ol.hero-igra-top li');
  await expect(li).toHaveCount(1, { timeout: 30000 });
  await expect(li.first()).toContainText(zlo);   // doslovni tekst
  await expect(page.locator('#landingIgra .hero-igra-top img')).toHaveCount(0);
  await expect(page.locator('#landingIgra img')).toHaveCount(0);
  await page.waitForLoadState('networkidle');
  expect(await page.evaluate(() => window.__xss)).toBeUndefined();
  await ctx.close();
});

// ===== 3b. ime bez nadimka =====

for (const [lang, rijec] of [['hr', 'Igrač'], ['en', 'Player']]) {
  test('ime: null → "' + rijec + '" (' + lang + '), nikad "null"', async ({ browser, baseURL }) => {
    const st = novoStanje(zivi({ top: [{ mjesto: 1, ime: null, km: 310 }, { mjesto: 2, ime: 'Ivo', km: 220 }, { mjesto: 3, ime: '', km: 180 }] }));
    const { ctx, page } = await otvori(browser, baseURL, st, { lang });
    await naNaslovnicu(page);
    const li = page.locator('#landingIgra ol.hero-igra-top li');
    await expect(li).toHaveCount(3, { timeout: 30000 });
    await expect(li.nth(0)).toHaveText('1. ' + rijec + ' · 310 km');
    await expect(li.nth(1)).toHaveText('2. Ivo · 220 km');
    await expect(li.nth(2)).toHaveText('3. ' + rijec + ' · 180 km');
    expect(await page.locator('#landingIgra').innerText()).not.toMatch(/null/i);
    expect(st.pageerrors).toEqual([]);
    await ctx.close();
  });
}

// ===== 4. HR množina =====

for (const [n, tekst] of [[1, '1 igrač'], [3, '3 igrača'], [5, '5 igrača'], [11, '11 igrača'], [21, '21 igrač']]) {
  test('HR množina: ' + n + ' → „' + tekst + '"', async ({ browser, baseURL }) => {
    const st = novoStanje(zivi({ igraca_danas: n }));
    const { ctx, page } = await otvori(browser, baseURL, st, { lang: 'hr' });
    await naNaslovnicu(page);
    const danas = page.locator('#landingIgra .hero-igra-danas');
    await expect(danas).toBeVisible({ timeout: 30000 });
    const t = (await danas.innerText()).trim();
    // cijela riječ: „1 igrač" ne smije proći kao početak „1 igrača", ni „1 igrač" kao kraj „21 igrač"
    expect(t).toMatch(new RegExp('(^|[^0-9])' + tekst + '(?![a-zčćšđž])'));
    await ctx.close();
  });
}

// ===== 5. bez podataka: kartica ista kao prije =====

const BEZ_PODATAKA = [
  ['predmet null', zivi({ predmet: null, igraca_predmet: 0, top: [] })],
  ['igraca_danas 0', zivi({ igraca_danas: 0, igraca_predmet: 0, top: [] })],
  ['RPC vrati 500', 500],
  ['RPC ne odgovori', 'nikad']
];
for (const [ime, odgovor] of BEZ_PODATAKA) {
  test('bez podataka (' + ime + '): kartica kakva je bila, vodi na #/igra, bez pageerror', async ({ browser, baseURL }) => {
    const st = novoStanje(odgovor);
    const { ctx, page } = await otvori(browser, baseURL, st);
    await naNaslovnicu(page);
    await expect.poll(() => st.pozivi.length, { timeout: 30000 }).toBeGreaterThanOrEqual(1);
    if (odgovor !== 'nikad') await page.waitForLoadState('networkidle');
    const kartica = page.locator('#landingIgra');
    await expect(kartica).toBeVisible();
    await expect(kartica.locator('.hero-igra-uzivo')).toHaveCount(0);
    expect(await kartica.getAttribute('href')).toBe('#/igra');
    await expect(kartica.locator('.hero-igra-d')).not.toBeEmpty();   // stari opis na mjestu
    expect(st.pageerrors).toEqual([]);
    expect(st.ostaliGame).toEqual([]);
    await ctx.close();
  });
}

// ===== 6. keš =====

test('keš: povratak na naslovnicu u istoj kartici unutar 5 min NE šalje novi poziv', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi());
  const { ctx, page } = await otvori(browser, baseURL, st);
  await naNaslovnicu(page);
  await expect(page.locator('#landingIgra .hero-igra-uzivo')).toBeVisible({ timeout: 30000 });
  expect(st.pozivi.length).toBe(1);

  await page.evaluate(() => { location.hash = '#/subjects'; });
  await expect(page.locator('#landing-page.active')).toHaveCount(0, { timeout: 20000 });
  await page.evaluate(() => { location.hash = '#/'; });
  await expect(page.locator('#landing-page.active #landingIgra')).toBeVisible({ timeout: 20000 });
  await expect(page.locator('#landingIgra .hero-igra-uzivo')).toBeVisible();   // iscrtano iz keša
  await page.waitForLoadState('networkidle');
  expect(st.pozivi, 'drugi dolazak: bez novog game_landing').toHaveLength(1);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

// keš vezan uz poslani `p_subject` i uz rok
async function izNaslovniceIVrati(page) {
  await page.evaluate(() => { location.hash = '#/subjects'; });
  await expect(page.locator('#landing-page.active')).toHaveCount(0, { timeout: 20000 });
  await page.evaluate(() => { location.hash = '#/'; });
  await expect(page.locator('#landing-page.active #landingIgra')).toBeVisible({ timeout: 20000 });
}

test('keš za DRUGI predmet od trenutne povijesti NE vrijedi: novi poziv s novim p_subject', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi());
  const ls = { 'sokrat-igra': { rekord: { [SID]: 120 }, nedavno: {} } };
  const { ctx, page } = await otvori(browser, baseURL, st, { ls });
  await naNaslovnicu(page);
  await expect(page.locator('#landingIgra .hero-igra-uzivo')).toBeVisible({ timeout: 30000 });
  expect(st.pozivi).toEqual(['{"p_subject":"' + SID + '"}']);

  await page.evaluate(() => { localStorage.setItem('sokrat-igra', JSON.stringify({ rekord: { accounting: 90 }, nedavno: {} })); });
  await izNaslovniceIVrati(page);
  // ručna izmjena hasha okida navigaciju DVAPUT (poznato, v. igra-napredak.spec.js), pa ≥ 2, ne točno 2
  await expect.poll(() => st.pozivi.length, { timeout: 20000 }).toBeGreaterThanOrEqual(2);
  expect(st.pozivi[1]).toBe('{"p_subject":"accounting"}');
  await ctx.close();
});

test('keš istekao (> 5 min): povratak na naslovnicu šalje novi poziv', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi());
  const { ctx, page } = await otvori(browser, baseURL, st);
  await naNaslovnicu(page);
  await expect(page.locator('#landingIgra .hero-igra-uzivo')).toBeVisible({ timeout: 30000 });
  expect(st.pozivi.length).toBe(1);

  await page.evaluate(() => {
    const k = JSON.parse(sessionStorage.getItem('sokrat-igra-naslovnica'));
    k.at -= 6 * 60 * 1000;
    sessionStorage.setItem('sokrat-igra-naslovnica', JSON.stringify(k));
    if (typeof _igraNaslOdgovor !== 'undefined' && _igraNaslOdgovor) _igraNaslOdgovor.at -= 6 * 60 * 1000;
  });
  await izNaslovniceIVrati(page);
  // ručna izmjena hasha okida navigaciju DVAPUT (poznato, v. igra-napredak.spec.js), pa ≥ 2, ne točno 2
  await expect.poll(() => st.pozivi.length, { timeout: 20000 }).toBeGreaterThanOrEqual(2);
  expect(st.pozivi[1]).toBe('{"p_subject":null}');
  await ctx.close();
});

test('promjena jezika poslije isteka keša: tekst se precrta u EN, bez novog poziva', async ({ browser, baseURL }) => {
  const st = novoStanje(zivi({ igraca_danas: 5 }));
  const { ctx, page } = await otvori(browser, baseURL, st, { lang: 'hr' });
  await naNaslovnicu(page);
  const danas = page.locator('#landingIgra .hero-igra-danas');
  await expect(danas).toContainText('5 igrača', { timeout: 30000 });

  await page.evaluate(() => {
    const k = JSON.parse(sessionStorage.getItem('sokrat-igra-naslovnica'));
    k.at -= 6 * 60 * 1000;
    sessionStorage.setItem('sokrat-igra-naslovnica', JSON.stringify(k));
    if (typeof _igraNaslOdgovor !== 'undefined' && _igraNaslOdgovor) _igraNaslOdgovor.at -= 6 * 60 * 1000;
    window.setUiLang('en', false);
  });
  await expect(danas).toContainText('5 players today', { timeout: 20000 });
  await expect(page.locator('#landingIgra .hero-igra-cta')).toContainText('Play today');
  expect(st.pozivi, 'precrtavanje jezika ne zove bazu').toHaveLength(1);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

// kraj igre / obrisan keš: naslovnica mora pitati ponovno (stanje dana se promijenilo)
for (const [ime, radnja] of [
  ['obrisan sessionStorage ključ', () => sessionStorage.removeItem('sokrat-igra-naslovnica')],
  ['događaj sokrat:igra-kraj', () => document.dispatchEvent(new CustomEvent('sokrat:igra-kraj'))]
]) {
  test('poslije ' + ime + ' povratak na naslovnicu šalje NOVI game_landing (unutar 5 min)', async ({ browser, baseURL }) => {
    const st = novoStanje(zivi());
    const { ctx, page } = await otvori(browser, baseURL, st);
    await naNaslovnicu(page);
    await expect(page.locator('#landingIgra .hero-igra-uzivo')).toBeVisible({ timeout: 30000 });
    expect(st.pozivi.length).toBe(1);
    await page.evaluate(radnja);
    await izNaslovniceIVrati(page);
    // ≥ 2: ručna izmjena hasha okida navigaciju dvaput (poznato)
    await expect.poll(() => st.pozivi.length, { timeout: 20000 }).toBeGreaterThanOrEqual(2);
    expect(st.pageerrors).toEqual([]);
    await ctx.close();
  });
}

// ===== 7. telefon =====

test('telefon 320 px: top 3 s dugim nadimkom (30 znakova) bez vodoravnog prelijevanja', async ({ browser, baseURL }) => {
  const dugo = 'M'.repeat(30);
  const st = novoStanje(zivi({ top: [{ mjesto: 1, ime: dugo, km: 1234 }, { mjesto: 3, ime: dugo.toLowerCase(), km: 999 }, { mjesto: 4, ime: 'W'.repeat(30), km: 5 }] }));
  const { ctx, page } = await otvori(browser, baseURL, st, { w: 320 });
  await naNaslovnicu(page);
  await expect(page.locator('#landingIgra ol.hero-igra-top li')).toHaveCount(3, { timeout: 30000 });
  const m = await page.evaluate(() => {
    const k = document.getElementById('landingIgra').getBoundingClientRect();
    return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, desno: k.right };
  });
  expect(m.sw, 'dokument ne prelazi širinu prozora').toBeLessThanOrEqual(m.iw);
  expect(m.desno, 'kartica ostaje unutar prozora').toBeLessThanOrEqual(m.iw);
  await ctx.close();
});
