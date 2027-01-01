// ROKOVI / MOJ STUDIJ / MERLIN (js/rokovi.js) — cijeli tok kroz sučelje s LAŽNIM API-jem.
//
// Nijedan pravi poziv ne ide van: Supabase je preusmjeren na lažni projekt (`sokrat-supabase-override`,
// isti put kao `odobrenje` u phone.spec.js) sa spremljenom sesijom, a Sokratov API (`/v1/merlin*`) je
// presretnut `page.route`. Test tako mjeri sučelje i ugovor (zaglavlje, putevi, tijela), ne poslužitelj.
//
// Telefon: na 320/393/430 px mjerač iz `helpers/phone-gate.js` mora vratiti NULU nalaza za sva tri taba
// i za prijavljen i za odjavljen prikaz (isti kriterij kao `phone.spec.js`, bez osnovice).
const { test, expect } = require('@playwright/test');
const G = require('./helpers/phone-gate');
const R = require('../js/rokovi-jezgra.js');

const SUPA = 'https://rokovitest.supabase.co';
const API = 'https://naxjubnedhrbhsuasayu.supabase.co/functions/v1/sokrat-api';
const TOKEN = 'e30.e30.e30';

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom; telefon mjeri vlastite tri širine');
});

function sesija() {
  const sad = Math.floor(Date.now() / 1000);
  return {
    access_token: TOKEN, token_type: 'bearer', expires_in: 3600, expires_at: sad + 3600, refresh_token: 'lazni-refresh',
    user: { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr' }
  };
}

/** Podaci s kojima API "odgovara". Vremena su relativna na sad, pa test ne stari. */
function podaci() {
  const sad = Date.now();
  const iso = (ms) => new Date(ms).toISOString();
  return {
    links: [{ kind: 'calendar', year: '2026-2027', status: 'ok', lastSyncAt: iso(sad - 2 * 3600 * 1000) }],
    deadlines: [
      { uid: 'danas', title: 'Zadaća DANAS', course: 'Fizika', dueAt: iso(sad), url: 'https://moodle.srce.hr/2026-2027/mod/assign/view.php?id=1', kind: 'assign' },
      { uid: 'grupe', title: 'Kolokvij GRUPE', course: '2627-211959-5945', dueAt: iso(sad + 86400000 * 2), kind: 'quiz',
        groups: [{ group: 'G1', dueAt: iso(sad + 86400000 * 2) }, { group: 'G2', dueAt: iso(sad + 86400000 * 2 + 3900000) }] },
      { uid: 'vlastita', title: 'Kolokvij VLASTITA', course: 'Fizika', dueAt: iso(sad + 86400000 * 2), kind: 'quiz',
        ownGroup: 'G2', groups: [{ group: 'G1', dueAt: iso(sad + 86400000 * 2) }, { group: 'G2', dueAt: iso(sad + 86400000 * 2 + 3900000) }] },
      { uid: 'termin', title: 'Ispit TERMIN', course: 'Fizika', dueAt: iso(sad + 86400000 * 3), kind: 'quiz',
        sitting: { group: 'G3', from: '11:20', to: '12:40', room: 'O-366', postedAt: iso(sad - 86400000) } },
      { uid: 'popis', title: 'Kolokvij POPIS', course: 'Fizika', dueAt: iso(sad + 86400000 * 4), kind: 'quiz',
        sitting: { listPosted: true, url: 'https://moodle.srce.hr/2026-2027/mod/resource/view.php?id=9' } },
      { uid: 'kasno', title: 'Projekt KASNIJE', course: 'Fizika', dueAt: iso(sad + 86400000 * 20), url: 'javascript:alert(1)', kind: 'assign' }
    ],
    studies: {
      university: 'Sveučilište u Rijeci', faculty: 'Fakultet informatike', programmePath: ['Preddiplomski', 'Informatika'],
      courses: [{ name: 'Fizika', isvu: '211959' }, { name: 'Matematika', isvu: '100200', catalogueId: 'math1' }]
    }
  };
}

/**
 * Otvori aplikaciju s lažnom prijavom (ili bez nje) i lažnim API-jem.
 * `stanje`: { merlin: objekt | 403 | 500, pozivi: [] } — svaki poziv se bilježi bez tokena u zapis.
 */
async function otvori(browser, opts, stanje) {
  const ctx = await browser.newContext({
    viewport: { width: opts.w || 393, height: opts.h || 852 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    reducedMotion: 'reduce', baseURL: opts.baseURL
  });
  const page = await ctx.newPage();
  await page.route(SUPA + '/**', (route) => route.fulfill({ status: 404, contentType: 'application/json', body: '{}' }));
  await page.route(API + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url().slice(API.length), 'https://api.test'); // API živi pod /functions/v1/sokrat-api
    stanje.pozivi.push({ metoda: r.method(), put: u.pathname + u.search, auth: r.headers()['authorization'], tijelo: r.postData() });
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const json = (status, b) => route.fulfill({ status, headers: cors, contentType: 'application/json', body: JSON.stringify(b) });
    if (u.pathname === '/v1/session' && r.method() === 'POST') {
      if (stanje.sesija === 503) return json(503, { error: 'session_unavailable' });
      if (r.headers()['authorization'] !== 'Bearer ' + TOKEN) return json(401, { error: 'unauthorized' });
      return json(200, { token: 'sa1.eyJ0ZXN0Ijp0cnVlfQ.c2ln', expiresAt: Date.now() + 900000 });
    }
    if (u.pathname === '/v1/merlin' && r.method() === 'GET') {
      if (stanje.merlin === 403) return json(403, { error: 'merlin_not_enabled' });
      if (stanje.merlin === 500) return json(500, { error: 'error' });
      return json(200, stanje.merlin);
    }
    if (u.pathname === '/v1/merlin/calendar') return json(200, { kind: 'calendar', year: '2026-2027', status: 'ok', lastSyncAt: null });
    if (u.pathname === '/v1/merlin/sync') return json(stanje.sync || 200, stanje.sync ? { error: 'too_soon' } : { links: [] });
    if (u.pathname === '/v1/merlin/passport') return json(200, { passport: 'abc123' });
    if (u.pathname === '/v1/merlin' && r.method() === 'DELETE') { stanje.merlin = { links: [], deadlines: [], studies: null }; return route.fulfill({ status: 204, headers: cors }); }
    return json(404, { error: 'not_found' });
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-rokovitest-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
  }, [SUPA, opts.prijavljen === false ? null : sesija()]);
  return { ctx, page };
}

async function idiNaRokove(page, hash) {
  await page.goto('/' + (hash || '#/rokovi'));
  await page.waitForFunction(() => typeof window.t === 'function' && typeof navigateTo === 'function');
  await page.waitForSelector('#rokovi-page.active #rokoviRoot .rokovi-okvir', { timeout: 20000 });
}

test('odjavljen posjetitelj vidi poziv na prijavu, a API se ne zove', async ({ browser, baseURL }) => {
  const st = { pozivi: [], merlin: podaci() };
  const { ctx, page } = await otvori(browser, { baseURL, prijavljen: false }, st);
  await idiNaRokove(page);
  await expect(page.locator('#rokoviRoot .rokovi-h2')).toHaveText('Prijavi se da vidiš svoje rokove');
  await expect(page.locator('#rokoviRoot .rokovi-tabovi')).toHaveCount(0);
  expect(st.pozivi.filter((p) => p.put.indexOf('/v1/merlin') === 0)).toEqual([]);
  await ctx.close();
});

test('rokovi: skupine, zagrebačko vrijeme, grupe, termin, hitno samo prvi današnji, adrese sigurne', async ({ browser, baseURL }) => {
  const st = { pozivi: [], merlin: podaci() };
  const { ctx, page } = await otvori(browser, { baseURL }, st);
  await idiNaRokove(page);
  await page.waitForSelector('.rokovi-stavka');

  // zaglavlje: samo Bearer sesije; token nikad u adresi
  const get = st.pozivi.find((p) => p.metoda === 'GET' && p.put === '/v1/merlin');
  expect(get.auth).toMatch(/^Bearer sa1\./);
  // Supabase token ide samo na /v1/session, i to jednom; svi /v1/merlin* pozivi nose sa1. token
  expect(st.pozivi.filter((p) => p.metoda !== 'OPTIONS' && p.auth === 'Bearer ' + TOKEN).map((p) => p.put)).toEqual(['/v1/session']);
  expect(st.pozivi.filter((p) => p.put.indexOf('/v1/merlin') === 0 && p.metoda !== 'OPTIONS').every((p) => /^Bearer sa1\./.test(p.auth))).toBe(true);
  expect(st.pozivi.every((p) => p.put.indexOf(TOKEN) < 0)).toBe(true);

  const ocekivano = R.groupDeadlines(R.normalizeMerlin(st.merlin).deadlines);
  const naslovi = await page.locator('#rokoviRoot .rokovi-skupina > .rokovi-h2').allTextContents();
  const imena = [];
  if (ocekivano.today.length) imena.push('Danas');
  if (ocekivano.week.length) imena.push('Ovaj tjedan');
  if (ocekivano.later.length) imena.push('Kasnije');
  expect(naslovi).toEqual(imena);

  const tekst = await page.locator('#rokoviRoot').innerText();
  expect(tekst).toContain('Po grupama: G1');
  expect(tekst).toContain('Tvoja grupa: G2, u ');
  expect(tekst).toContain('Tvoj termin: G3 · 11:20 do 12:40 · O-366');
  expect(tekst).toContain('iz popisa u Merlinu');
  expect(tekst).toContain('Popis grupa je objavljen,');
  expect(tekst).toContain('Fizika');   // kratica 2627-211959-5945 razriješena preko ISVU šifre

  // crveno je samo prvi današnji rok
  await expect(page.locator('.rokovi-hitno')).toHaveCount(1);
  await expect(page.locator('.rokovi-skupina').first().locator('.rokovi-hitno')).toHaveCount(1);

  // adresa izvan Merlina (javascript:) nema poveznicu; ostale vode na Merlin
  const hrefovi = await page.locator('#rokoviRoot a[target="_blank"]').evaluateAll((a) => a.map((x) => x.getAttribute('href')));
  expect(hrefovi.length).toBeGreaterThan(0);
  expect(hrefovi.every((h) => h.indexOf('https://moodle.srce.hr/') === 0)).toBe(true);
  expect(await page.locator('#rokoviRoot a[href^="javascript"]').count()).toBe(0);
  await ctx.close();
});

test('moj studij: sveučilište, fakultet, studij i kolegiji s oznakom seta', async ({ browser, baseURL }) => {
  const st = { pozivi: [], merlin: podaci() };
  const { ctx, page } = await otvori(browser, { baseURL }, st);
  await idiNaRokove(page, '#/rokovi/studij');
  await page.waitForSelector('.rokovi-cinjenice');
  const tekst = await page.locator('#rokoviRoot').innerText();
  expect(tekst).toContain('Sveučilište u Rijeci');
  expect(tekst).toContain('Fakultet informatike');
  expect(tekst).toContain('Preddiplomski, Informatika');
  expect(await page.locator('.rokovi-stavka').count()).toBe(2);
  await expect(page.locator('.rokovi-oznaka--da')).toHaveCount(1);
  await ctx.close();
});

test('merlin: napomena, kalendar (poveži), status, osvježi (429), odspoji, puni pristup s ručnim lijepljenjem', async ({ browser, baseURL }) => {
  const st = { pozivi: [], merlin: podaci() };
  const { ctx, page } = await otvori(browser, { baseURL }, st);
  await idiNaRokove(page, '#/rokovi/merlin');
  await page.waitForSelector('.rokovi-veza');
  await expect(page.locator('.rokovi-napomena')).toHaveText('Sokrat Study sprema ovaj pristup šifriran, koristi ga samo za čitanje iz Merlina i ništa ne šalje u njega. Možeš ga ukloniti kad god želiš.');
  await expect(page.locator('.rokovi-veza-stanje')).toContainText('Povezano, osvježeno prije 2 h');

  // krivi link kalendara: poruka, bez poziva
  const prije = st.pozivi.length;
  await page.fill('#rokoviCal', 'https://evil.example/x');
  await page.getByRole('button', { name: 'Poveži kalendar' }).click();
  await expect(page.locator('.rokovi-greska:not([hidden])')).toContainText('Ovo ne izgleda kao link kalendara');
  expect(st.pozivi.length).toBe(prije);

  // dobar link: PUT s tijelom { url }
  const link = 'https://moodle.srce.hr/2026-2027/calendar/export_execute.php?userid=1&authtoken=x&preset_what=all&preset_time=recentupcoming';
  await page.fill('#rokoviCal', link);
  await page.getByRole('button', { name: 'Poveži kalendar' }).click();
  await expect.poll(() => st.pozivi.some((p) => p.metoda === 'PUT' && p.put === '/v1/merlin/calendar')).toBe(true);
  expect(JSON.parse(st.pozivi.find((p) => p.put === '/v1/merlin/calendar').tijelo)).toEqual({ url: link });

  // osvježi: 429 too_soon daje jasnu poruku
  st.sync = 429;
  await page.getByRole('button', { name: 'Osvježi sada' }).first().click();
  await expect(page.locator('.rokovi-greska:not([hidden])').first()).toContainText('jednom u 10 minuta');

  // puni pristup: bez pokrenute prijave nema uputa; krivi odgovor se odbija prije slanja
  await expect(page.locator('.rokovi-upute')).toBeHidden();
  await page.evaluate(() => localStorage.setItem('sokrat.merlin.pending', JSON.stringify({ year: '2026-2027', passport: 'abc123', at: Date.now() })));
  await page.reload();
  await page.waitForSelector('.rokovi-upute:not([hidden])');
  await expect(page.locator('.rokovi-upute')).toContainText('Firefox (najlakše)');
  await expect(page.locator('.rokovi-upute')).toContainText('Safari');
  await page.fill('#rokoviAnswer', 'merlin-token://token=nesto');
  await page.getByRole('button', { name: 'Poveži Merlin' }).click();
  await expect(page.locator('.rokovi-greska:not([hidden])').last()).toContainText('Ovo nije odgovor prijave koju je pokrenula ova stranica');
  expect(st.pozivi.some((p) => p.put === '/v1/merlin/token')).toBe(false);

  // odspoji: potvrda pa DELETE?kind=calendar
  await page.getByRole('button', { name: 'Odspoji' }).first().click();
  await page.locator('.sokrat-confirm__ok').click();
  await expect.poll(() => st.pozivi.some((p) => p.metoda === 'DELETE' && p.put === '/v1/merlin?kind=calendar')).toBe(true);
  await ctx.close();
});

test('403 merlin_not_enabled: obavijest da Merlin još nije uključen', async ({ browser, baseURL }) => {
  const st = { pozivi: [], merlin: 403 };
  const { ctx, page } = await otvori(browser, { baseURL }, st);
  await idiNaRokove(page);
  await expect(page.locator('#rokoviRoot .rokovi-h2')).toHaveText('Merlin još nije uključen');
  await ctx.close();
});

test('greška poslužitelja: poruka i gumb za ponovni pokušaj', async ({ browser, baseURL }) => {
  const st = { pozivi: [], merlin: 500 };
  const { ctx, page } = await otvori(browser, { baseURL }, st);
  await idiNaRokove(page);
  await expect(page.locator('#rokoviRoot [role="alert"]')).toContainText('Podaci se nisu učitali.');
  st.merlin = podaci();
  await page.getByRole('button', { name: 'Pokušaj ponovno' }).click();
  await page.waitForSelector('.rokovi-stavka');
  await ctx.close();
});

test('naslovnica: ulaz u Rokove vide samo prijavljeni', async ({ browser, baseURL }) => {
  const a = await otvori(browser, { baseURL }, { pozivi: [], merlin: podaci() });
  await a.page.goto('/');
  await a.page.waitForFunction(() => typeof window.t === 'function');
  await expect(a.page.locator('#landingRokovi')).toBeVisible();
  await a.ctx.close();
  const b = await otvori(browser, { baseURL, prijavljen: false }, { pozivi: [], merlin: podaci() });
  await b.page.goto('/');
  await b.page.waitForFunction(() => typeof window.t === 'function');
  await expect(b.page.locator('#landingRokovi')).toBeHidden();
  await b.ctx.close();
});

// ── telefon: nula nalaza na 320 / 393 / 430, prijavljen i odjavljen, sva tri taba ────────────────────
for (const e of G.EKRANI.slice(0, 3)) {
  for (const prijavljen of [true, false]) {
    for (const tab of ['rokovi', 'studij', 'merlin']) {
      test('telefon ' + e.w + ' px · ' + (prijavljen ? 'prijavljen' : 'odjavljen') + ' · ' + tab + ': nula nalaza', async ({ browser, baseURL }) => {
        const st = { pozivi: [], merlin: podaci() };
        const { ctx, page } = await otvori(browser, { baseURL, prijavljen, w: e.w, h: e.h }, st);
        await idiNaRokove(page, tab === 'rokovi' ? '#/rokovi' : '#/rokovi/' + tab);
        if (prijavljen) await page.waitForSelector(tab === 'studij' ? '.rokovi-cinjenice' : tab === 'merlin' ? '.rokovi-veza' : '.rokovi-stavka');
        // isto što radi `G.idiNa`: prolazna obavijest ("Prijavljen/a") ne smije biti izmjerena kao stranica
        await page.waitForFunction(() => { const t = document.getElementById('toast'); return !t || !t.classList.contains('show'); }, null, { timeout: 6000 }).catch(() => {});
        await G.postaviRub(page, e.rub);
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const m = await G.mjeriStranicu(page, e.rub);
        const r = await G.mjeriRubove(page, e.rub);
        const nalazi = [].concat(m.uOtoku, m.sudari, m.namjestaj, m.zaglavlja, m.sitnaPolja, m.bocno, r.dno, r.bocno, r.spremnik);
        if (m.kromoPct > G.KROMO_BUDZET_PCT) nalazi.push('kromo ' + m.kromoPct + ' %');
        if (m.upotrebljivih === 0) nalazi.push('nijedna dohvatljiva kontrola bez skrola');
        const sirina = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (sirina > 0) nalazi.push('vodoravni skrol ' + sirina + ' px');
        expect(nalazi).toEqual([]);
        await ctx.close();
      });
    }
  }
}

test('API još bez ključa (503 na /v1/session): šalje se Supabase token kao prije', async ({ browser, baseURL }) => {
  const st = { pozivi: [], merlin: podaci(), sesija: 503 };
  const { ctx, page } = await otvori(browser, { baseURL }, st);
  await idiNaRokove(page);
  await page.waitForSelector('.rokovi-stavka');
  const get = st.pozivi.find((p) => p.metoda === 'GET' && p.put === '/v1/merlin');
  expect(get.auth).toBe('Bearer ' + TOKEN);
  await ctx.close();
});
