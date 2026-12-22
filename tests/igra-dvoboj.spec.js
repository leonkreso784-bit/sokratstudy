// IGRA faza 4, cigla 4/4 — DVOBOJ NA ISTI SET (#/igra/dvoboj/<id>) kroz sučelje s LAŽNIM Supabaseom.
//
// Nijedan pravi poziv ne ide van: Supabase je preusmjeren na lažni projekt (`sokrat-supabase-override`, kao u
// igra-lige.spec.js) sa spremljenom sesijom ili bez nje. ⚠️ SVAKI `/rest/v1/rpc/game_` koji nije lažiran ispod
// se BLOKIRA (abort) i upisuje u `ostaliGame`; svaki test tvrdi da je taj popis prazan — inače bi neočekivan
// poziv pisao u PRODUKCIJU.
//
// Ugovor (supabase/g4b-igra-dvoboj.sql): create(p_run) · view(p_duel) · accept(p_duel) → run koji se igra
// postojećim game_next_question/game_answer · result(p_duel) · my_duels(). DOM: vidi pojedini test.
// Poslužiteljsku stranu (isti set, RLS, granice, utrke) mjeri skripta nad STAGING bazom, ne ovaj spec.
const { test, expect } = require('@playwright/test');

const SUPA = 'https://igradvoboj.supabase.co';
const SID = 'te2';
const DAN = '2026-12-22';
const DID = '33333333-3333-4333-8333-333333333333';
const DID2 = '44444444-4444-4444-8444-444444444444';
const RUN_A = '55555555-5555-4555-8555-555555555555';   // run IZAZIVAČA (start_run)
const RUN_B = '66666666-6666-4666-8666-666666666666';   // run PROTIVNIKA (iz accepta)
const DUEL_RPC = /^game_(duel_create|duel_view|duel_accept|duel_result|my_duels)$/;
const ZLO = '<img src=x onerror=window.__x=1>';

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

const pogled = (o) => Object.assign({
  dvoboj: DID, predmet: SID, stanje: 'ceka_protivnika', istjece: '2026-12-29T10:00:00Z',
  izazivac: 'Ana', protivnik: null, ja: null, ima_protivnika: false
}, o || {});

function novoStanje(o) {
  return Object.assign({
    run: {},                  // dopuna za game_start_run odgovor
    view: pogled(),           // objekt ili funkcija
    viewGreska: null,
    acceptGreska: null,       // {code,message} → HTTP 400
    acceptMs: 400,            // odgoda accepta: dvoklik mora stići prije odgovora
    result: { stanje: 'igra_protivnik' },
    moji: [],                 // my_duels
    // my_progress: NEPRAZAN (klijent dvoboje traži tek kad ima igara; prazan napredak = ekran „odigraj prvu")
    napredak: {
      danas: DAN, predmeti: [{ predmet: SID, rekord: 140, igara: 1, zadnja: DAN }], niz: { trenutni: 1, najdulji: 1, danas_igrao: true },
      igre: [{ predmet: SID, dan: DAN, km: 140, pitanja: 8, tocnih: 5, izazov: true, gotovo: true, pocetak: DAN + 'T10:00:00Z' }], promaseno: []
    },
    krajKm: 0,                // km iz game_answer
    pozivi: [],               // {ime, tijelo} za lažirane duel RPC-ove + igru
    ostaliGame: [],           // sve game_ što NIJE lažirano
    pageerrors: []
  }, o || {});
}
const poziv = (st, ime) => st.pozivi.filter((p) => p.ime === ime);
const sviDvoboji = (st) => st.pozivi.filter((p) => /^game_(duel_|my_duels)/.test(p.ime)).length
  + st.ostaliGame.filter((u) => /\/rpc\/game_(duel_|my_duels)/.test(u)).length;
/** game_landing čita kartica igre na `/` (anonimno) — nije ni dvoboj ni pisanje. */
const drugiGame = (st) => st.ostaliGame.filter((u) => !/\/rpc\/game_landing\b/.test(u));

async function otvori(browser, baseURL, st, opts) {
  opts = opts || {};
  const ctx = await browser.newContext({
    viewport: { width: opts.w || 393, height: 852 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    reducedMotion: 'reduce', baseURL
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => st.pageerrors.push(String(e)));
  // 1) SVE što je igra-RPC na bilo kojem poslužitelju: blokirano (kasnije registrirano ima prednost)
  await page.route(/\/rest\/v1\/rpc\/game_/, (r) => { st.ostaliGame.push(r.request().url()); return r.abort(); });
  // 2) lažni Supabase
  await page.route(SUPA + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const ime = u.pathname.indexOf('/rest/v1/rpc/') === 0 ? u.pathname.slice('/rest/v1/rpc/'.length) : '';
    const json = (body, status) => route.fulfill({ status: status || 200, headers: cors, contentType: 'application/json', body: JSON.stringify(body) });
    let tijelo = {};
    try { tijelo = JSON.parse(r.postData() || '{}'); } catch (e) { /* prazno */ }
    if (DUEL_RPC.test(ime)) {
      st.pozivi.push({ ime, tijelo });
      if (ime === 'game_duel_create') return json({ dvoboj: DID, novi: true });
      if (ime === 'game_duel_view') {
        if (st.viewGreska) return json(st.viewGreska, 400);
        return json(typeof st.view === 'function' ? st.view() : st.view);
      }
      if (ime === 'game_duel_accept') {
        await new Promise((ok) => setTimeout(ok, st.acceptMs));
        if (st.acceptGreska) return json(st.acceptGreska, 400);
        return json({ dvoboj: DID, run: RUN_B, predmet: SID, dan: DAN, km: 0, zivoti: 1, broj: 0, tocnih: 0, gotovo: false, nastavljen: false });
      }
      if (ime === 'game_duel_result') return json(typeof st.result === 'function' ? st.result() : st.result);
      if (ime === 'game_my_duels') return json(st.moji);
    }
    if (ime === 'game_my_progress') { st.pozivi.push({ ime, tijelo }); return json(st.napredak); }
    if (ime === 'game_start_run') {
      st.pozivi.push({ ime, tijelo });
      return json(Object.assign({ run: RUN_A, km: 0, zivoti: 1, broj: 0, tocnih: 0, izazov: true, gost: false, nastavljen: false, dan: DAN }, st.run));
    }
    if (ime === 'game_next_question') {
      st.pozivi.push({ ime, tijelo });
      return json({ pitanje: 'Lažno pitanje za dvoboj?', opcije: ['Prvi odgovor', 'Drugi odgovor'], preostalo_ms: 60000, razina: 'lako' });
    }
    if (ime === 'game_answer') {
      st.pozivi.push({ ime, tijelo });
      return json({ tocan: 'Prvi odgovor', tocno: false, km: st.krajKm, zivoti: 0, broj: 1, tocnih: 0, gotovo: true, razina: 'lako', ms: 1500, km_dobio: 0, mjesto: { mjesto: 3, od: 10 } });
    }
    if (u.pathname === '/rest/v1/subject_content') return json([]);
    if (ime.indexOf('game_') === 0) { st.ostaliGame.push(r.url()); return route.abort(); }
    return json({}, 404);
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-igradvoboj-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
    // dijeljenje: bez Web Share-a, clipboard bilježi što je upisano (nikad pravi međuspremnik)
    try { Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }); } catch (e) { /* ništa */ }
    try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { window.__kopirano = String(t); return Promise.resolve(); } }, configurable: true }); } catch (e) { /* ništa */ }
  }, [SUPA, opts.gost ? null : sesija()]);
  return { ctx, page };
}

/** HLADAN dolazak (about:blank pa adresa): ručna izmjena hasha na otvorenoj stranici zna poslati poziv dvaput. */
async function idi(page, hash, sel) {
  await page.goto('about:blank');
  await page.goto('/' + hash);
  if (sel) await page.waitForSelector(sel, { timeout: 30000 });
}

/** Jedno pitanje, krivi odgovor → ekran kraja (život je 1). */
async function odigrajDoKraja(page) {
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  await page.locator('.igra-opcija').nth(1).click();
  await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
  await page.locator('.igra-ploca .igra-gumb').click();
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible({ timeout: 15000 });
}

const bezPrelijevanja = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
const naziv = (page) => page.evaluate((s) => SokratCatalog.getSubject(s).name, SID);
const kopirano = (page) => page.evaluate(() => window.__kopirano || null);
const link = (baseURL, id) => new URL(baseURL).origin + '/#/igra/dvoboj/' + (id || DID);

// ── 1) neispravan oblik ──────────────────────────────────────────────────────────────────

test('#/igra/dvoboj/abc: poruka, NULA poziva prema bazi (prijavljen)', async ({ browser, baseURL }) => {
  const st = novoStanje();
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/abc', '.igra-dvoboj');
  await expect(page.locator('.igra-dvoboj-poruka')).toBeVisible({ timeout: 20000 });
  await expect(page.locator('button.igra-dvoboj-prihvati')).toHaveCount(0);
  await page.waitForTimeout(800);   // izostanak poziva je tvrdnja; dajemo klijentu vremena da (krivo) zove
  expect(sviDvoboji(st), 'nijedan duel RPC').toBe(0);
  expect(drugiGame(st)).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

// ── 2) gost ──────────────────────────────────────────────────────────────────────────────

test('gost: poziv na prijavu na ispravnoj adresi dvoboja, NULA game_duel* poziva', async ({ browser, baseURL }) => {
  const st = novoStanje({ moji: [{ dvoboj: DID, predmet: SID, stanje: 'gotovo', nastao: '2026-12-21T10:00:00Z', ja: 'izazivac', drugi: 'Ana' }] });
  const { ctx, page } = await otvori(browser, baseURL, st, { gost: true });
  await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj-prijava');
  await expect(page.locator('.igra-dvoboj-prijava button')).toBeVisible();
  await expect(page.locator('button.igra-dvoboj-prihvati')).toHaveCount(0);
  await expect(page.locator('.igra-dvoboj-ishod')).toHaveCount(0);
  await page.waitForTimeout(1000);
  expect(sviDvoboji(st), 'gost ne zove nijedan duel/my_duels RPC').toBe(0);
  expect(drugiGame(st)).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

// ── 3) izazovi s kraja izazova dana ──────────────────────────────────────────────────────

test('kraj izazova dana (prijavljen): izazovi → create({p_run}) → poziv s linkom; podijeli kopira link', async ({ browser, baseURL }) => {
  test.setTimeout(60000);
  const st = novoStanje();
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/' + SID);
  await odigrajDoKraja(page);
  expect(poziv(st, 'game_duel_create'), 'prije klika nema create-a').toHaveLength(0);
  await page.locator('button.igra-dvoboj-izazovi').click();
  const poz = page.locator('.igra-dvoboj-poziv');
  await expect(poz).toBeVisible({ timeout: 15000 });
  const c = poziv(st, 'game_duel_create');
  expect(c).toHaveLength(1);
  expect(c[0].tijelo).toEqual({ p_run: RUN_A });
  await expect(poz).toContainText('/#/igra/dvoboj/' + DID);
  await page.locator('button.igra-dvoboj-podijeli').click();
  await expect.poll(() => kopirano(page), { timeout: 10000 }).toBe(link(baseURL));
  expect(poziv(st, 'game_duel_create'), 'podijeli ne stvara novi dvoboj').toHaveLength(1);
  expect(drugiGame(st)).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('kraj VJEŽBE (izazov:false): nema „izazovi"', async ({ browser, baseURL }) => {
  test.setTimeout(60000);
  const st = novoStanje({ run: { izazov: false } });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/' + SID);
  await odigrajDoKraja(page);
  await expect(page.locator('button.igra-dvoboj-izazovi')).toHaveCount(0);
  await page.waitForTimeout(500);
  await expect(page.locator('button.igra-dvoboj-izazovi')).toHaveCount(0);
  expect(poziv(st, 'game_duel_create')).toHaveLength(0);
  expect(drugiGame(st)).toEqual([]);
  await ctx.close();
});

test('kraj GOSTA (serverski izazov): nema „izazovi", NULA game_duel*', async ({ browser, baseURL }) => {
  test.setTimeout(60000);
  const st = novoStanje({ run: { gost: true, izazov: true } });
  const { ctx, page } = await otvori(browser, baseURL, st, { gost: true });
  await idi(page, '#/igra/' + SID);
  await odigrajDoKraja(page);
  await expect(page.locator('button.igra-dvoboj-izazovi')).toHaveCount(0);
  await page.waitForTimeout(500);
  expect(sviDvoboji(st)).toBe(0);
  expect(drugiGame(st)).toEqual([]);
  await ctx.close();
});

// ── 4) prihvat i igra ────────────────────────────────────────────────────────────────────

test('nesudionik: ime + predmet + prihvati; DVOKLIK = jedan accept; igra na accept-runu; kraj bez ljestvice', async ({ browser, baseURL }) => {
  test.setTimeout(90000);
  const st = novoStanje();
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj');
  const gumb = page.locator('button.igra-dvoboj-prihvati');
  await expect(gumb).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.igra-dvoboj')).toContainText('Ana');
  await expect(page.locator('.igra-dvoboj')).toContainText(await naziv(page));
  const v = poziv(st, 'game_duel_view');
  expect(v.length).toBeGreaterThanOrEqual(1);
  expect(v[0].tijelo).toEqual({ p_duel: DID });
  expect(poziv(st, 'game_duel_accept'), 'accept tek na klik').toHaveLength(0);

  await gumb.dblclick();
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(600);
  const a = poziv(st, 'game_duel_accept');
  expect(a, 'dvoklik šalje jedan accept').toHaveLength(1);
  expect(a[0].tijelo).toEqual({ p_duel: DID });
  const nq = poziv(st, 'game_next_question');
  expect(nq.length).toBeGreaterThanOrEqual(1);
  for (const p of nq) expect(p.tijelo).toEqual({ p_run: RUN_B });
  expect(poziv(st, 'game_start_run'), 'dvoboj se igra accept-runom, ne novim izazovom').toHaveLength(0);

  await odigrajDoKraja(page);
  const ans = poziv(st, 'game_answer');
  expect(ans).toHaveLength(1);
  expect(ans[0].tijelo.p_run).toBe(RUN_B);
  // kraj dvoboj-igre
  const veza = page.locator('a.igra-dvoboj-ishod-veza[href="#/igra/dvoboj/' + DID + '"]');
  await expect(veza).toBeVisible();
  await expect(page.locator('.igra-mjesto-dana')).toHaveCount(0);
  await expect(page.locator('.igra-ploca--kraj .igra-gumb', { hasText: 'Igraj ponovno' })).toHaveCount(0);
  await expect(page.locator('button.igra-dvoboj-izazovi')).toHaveCount(0);
  // 4/5 × 4/4: kartica rezultata odala bi km protivniku prije njegove igre — u dvoboju je nema
  // (prvo: modul kartice je STIGAO, inače bi „nema gumba" prošlo i bez provjere u kodu)
  expect(await page.evaluate(() => typeof window.SokratIgraKartica), 'modul kartice je učitan').toBe('object');
  await expect(page.locator('.igra-ploca--kraj .igra-podijeli-rezultat'), 'kraj dvoboja nema „Podijeli rezultat"').toHaveCount(0);
  expect(poziv(st, 'game_duel_create')).toHaveLength(0);
  expect(drugiGame(st)).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('ime null → „Igrač"', async ({ browser, baseURL }) => {
  const st = novoStanje({ view: pogled({ izazivac: null }) });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, 'button.igra-dvoboj-prihvati');
  await expect(page.locator('.igra-dvoboj')).toContainText('Igrač');
  await ctx.close();
});

test('nesudionik, dvoboj već ima protivnika: poruka, nema prihvata', async ({ browser, baseURL }) => {
  const st = novoStanje({ view: pogled({ stanje: 'igra_protivnik', ima_protivnika: true, protivnik: 'Boris' }) });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj-poruka');
  await expect(page.locator('button.igra-dvoboj-prihvati')).toHaveCount(0);
  await expect(page.locator('button.igra-dvoboj-nastavi')).toHaveCount(0);
  expect(poziv(st, 'game_duel_accept')).toHaveLength(0);
  expect(drugiGame(st)).toEqual([]);
  await ctx.close();
});

test('isteklo: poruka, nema prihvata', async ({ browser, baseURL }) => {
  const st = novoStanje({ view: pogled({ stanje: 'isteklo' }) });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj-poruka');
  await expect(page.locator('button.igra-dvoboj-prihvati')).toHaveCount(0);
  expect(poziv(st, 'game_duel_accept')).toHaveLength(0);
  await ctx.close();
});

test('izazivač, čeka protivnika: poruka + podijeli (link u međuspremnik), nema prihvata', async ({ browser, baseURL }) => {
  const st = novoStanje({ view: pogled({ ja: 'izazivac' }) });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, 'button.igra-dvoboj-podijeli');
  await expect(page.locator('.igra-dvoboj-poruka:not(:empty)')).toBeVisible();   // prazan role=status uz gumb je živa regija za povratnu info
  await expect(page.locator('button.igra-dvoboj-prihvati')).toHaveCount(0);
  await page.locator('button.igra-dvoboj-podijeli').click();
  await expect.poll(() => kopirano(page), { timeout: 10000 }).toBe(link(baseURL));
  expect(poziv(st, 'game_duel_accept')).toHaveLength(0);
  await ctx.close();
});

test('protivnik, igra u tijeku: nastavi → accept → igra nastavlja na accept-runu', async ({ browser, baseURL }) => {
  test.setTimeout(60000);
  const st = novoStanje({ view: pogled({ stanje: 'igra_protivnik', ja: 'protivnik', ima_protivnika: true, protivnik: 'Ja' }) });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, 'button.igra-dvoboj-nastavi');
  expect(poziv(st, 'game_duel_accept'), 'accept tek na klik').toHaveLength(0);
  await page.locator('button.igra-dvoboj-nastavi').click();
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  expect(poziv(st, 'game_duel_accept')).toHaveLength(1);
  expect(poziv(st, 'game_duel_accept')[0].tijelo).toEqual({ p_duel: DID });
  for (const p of poziv(st, 'game_next_question')) expect(p.tijelo).toEqual({ p_run: RUN_B });
  expect(poziv(st, 'game_start_run')).toHaveLength(0);
  expect(drugiGame(st)).toEqual([]);
  await ctx.close();
});

test('greška accepta (42501): poruka umjesto igre, bez pada', async ({ browser, baseURL }) => {
  const st = novoStanje({ acceptMs: 0, acceptGreska: { code: '42501', message: 'dvoboj_zauzet: dvoboj već ima protivnika' } });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, 'button.igra-dvoboj-prihvati');
  await page.locator('button.igra-dvoboj-prihvati').click();
  await expect(page.locator('.igra-dvoboj-poruka')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('.igra-opcija')).toHaveCount(0);
  expect(poziv(st, 'game_next_question')).toHaveLength(0);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('nepoznat dvoboj (view P0002): poruka, bez pada', async ({ browser, baseURL }) => {
  const st = novoStanje({ viewGreska: { code: 'P0002', message: 'dvoboj_nema' } });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj-poruka');
  await expect(page.locator('button.igra-dvoboj-prihvati')).toHaveCount(0);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

// ── 5) ishod ─────────────────────────────────────────────────────────────────────────────

const rezultat = (kmA, kmB, ja, ime) => {
  ime = ime || {};
  return {
    dvoboj: DID, predmet: SID, stanje: 'gotovo',
    izazivac: { ime: ime.a === undefined ? 'Ana' : ime.a, km: kmA, tocnih: 4, pitanja: 6, ja: ja === 'izazivac' },
    protivnik: { ime: ime.b === undefined ? 'Boris' : ime.b, km: kmB, tocnih: 3, pitanja: 5, ja: ja === 'protivnik' },
    pobjednik: kmA > kmB ? 'izazivac' : kmB > kmA ? 'protivnik' : 'nerijeseno'
  };
};

const SLUCAJEVI = [
  { ja: 'izazivac', a: 120, b: 70, naslov: 'Pobjeda', pobjednik: 'Ana' },
  { ja: 'izazivac', a: 70, b: 120, naslov: 'Poraz', pobjednik: 'Boris' },
  { ja: 'izazivac', a: 90, b: 90, naslov: 'Neriješeno', pobjednik: null },
  { ja: 'protivnik', a: 120, b: 70, naslov: 'Poraz', pobjednik: 'Ana' },
  { ja: 'protivnik', a: 70, b: 120, naslov: 'Pobjeda', pobjednik: 'Boris' },
  { ja: 'protivnik', a: 90, b: 90, naslov: 'Neriješeno', pobjednik: null }
];
for (const s of SLUCAJEVI) {
  test('ishod (' + s.ja + ', ' + s.a + ':' + s.b + ') → ' + s.naslov + ' iz MOJE perspektive', async ({ browser, baseURL }) => {
    const st = novoStanje({
      view: pogled({ stanje: 'gotovo', ja: s.ja, ima_protivnika: true, protivnik: 'Boris' }),
      result: rezultat(s.a, s.b, s.ja)
    });
    const { ctx, page } = await otvori(browser, baseURL, st);
    await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj-ishod');
    const ishod = page.locator('.igra-dvoboj-ishod');
    await expect(page.locator('.igra-dvoboj-igrac')).toHaveCount(2);
    for (const n of ['Pobjeda', 'Poraz', 'Neriješeno']) {
      if (n === s.naslov) await expect(ishod).toContainText(n);
      else await expect(ishod).not.toContainText(n);
    }
    // moj red je označen; ime = onaj čiji je `ja`
    await expect(page.locator('.igra-dvoboj-igrac.je-ja')).toHaveCount(1);
    await expect(page.locator('.igra-dvoboj-igrac.je-ja')).toContainText(s.ja === 'izazivac' ? 'Ana' : 'Boris');
    if (s.pobjednik) {
      await expect(page.locator('.igra-dvoboj-igrac.je-pobjednik')).toHaveCount(1);
      await expect(page.locator('.igra-dvoboj-igrac.je-pobjednik')).toContainText(s.pobjednik);
    } else {
      await expect(page.locator('.igra-dvoboj-igrac.je-pobjednik')).toHaveCount(0);
    }
    await expect(ishod).toContainText(String(s.a));
    await expect(ishod).toContainText(String(s.b));
    const r = poziv(st, 'game_duel_result');
    expect(r.length).toBeGreaterThanOrEqual(1);
    expect(r[0].tijelo).toEqual({ p_duel: DID });
    expect(drugiGame(st)).toEqual([]);
    expect(st.pageerrors).toEqual([]);
    await ctx.close();
  });
}

test('ishod tek kad oba završe: izazivač dok protivnik igra → bez ishoda i bez km, a nijedna rezultat-brojka ne cure', async ({ browser, baseURL }) => {
  const st = novoStanje({
    view: pogled({ stanje: 'igra_protivnik', ja: 'izazivac', ima_protivnika: true, protivnik: 'Boris' }),
    result: { dvoboj: DID, stanje: 'igra_protivnik' }
  });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj-poruka');
  await page.waitForTimeout(800);
  await expect(page.locator('.igra-dvoboj-ishod')).toHaveCount(0);
  await expect(page.locator('.igra-dvoboj-igrac')).toHaveCount(0);
  expect(await page.locator('.igra-dvoboj').innerText(), 'nikakvih km na ekranu').not.toMatch(/\d+\s*km/i);
  await expect(page.locator('button.igra-dvoboj-prihvati')).toHaveCount(0);
  expect(poziv(st, 'game_duel_accept')).toHaveLength(0);
  await ctx.close();
});

test('ishod: server još vraća {stanje} (npr. drugi tek završio) → i dalje bez ishoda', async ({ browser, baseURL }) => {
  // view javlja 'gotovo', ali result odgovara da nije — klijent se drži odgovora servera, ne izmišlja brojke
  const st = novoStanje({
    view: pogled({ stanje: 'gotovo', ja: 'izazivac', ima_protivnika: true, protivnik: 'Boris' }),
    result: { dvoboj: DID, stanje: 'igra_protivnik' }
  });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj');
  await expect.poll(() => poziv(st, 'game_duel_result').length, { timeout: 15000 }).toBeGreaterThanOrEqual(1);
  await page.waitForTimeout(500);
  await expect(page.locator('.igra-dvoboj-ishod')).toHaveCount(0);
  await expect(page.locator('.igra-dvoboj-igrac')).toHaveCount(0);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

// ── 6) „Moj napredak" ────────────────────────────────────────────────────────────────────

test('napredak: popis dvoboja s vezama #/igra/dvoboj/<id>', async ({ browser, baseURL }) => {
  const st = novoStanje({
    moji: [
      { dvoboj: DID, predmet: SID, stanje: 'gotovo', nastao: '2026-12-21T10:00:00Z', ja: 'izazivac', drugi: 'Boris' },
      { dvoboj: DID2, predmet: SID, stanje: 'ceka_protivnika', nastao: '2026-12-22T09:00:00Z', ja: 'izazivac', drugi: null }
    ]
  });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/napredak', '#igraRoot .igra-napredak');
  await expect(page.locator('.igra-dvoboji a.igra-dvoboj-stavka')).toHaveCount(2, { timeout: 20000 });
  await expect(page.locator('a.igra-dvoboj-stavka[href="#/igra/dvoboj/' + DID + '"]')).toHaveCount(1);
  await expect(page.locator('a.igra-dvoboj-stavka[href="#/igra/dvoboj/' + DID2 + '"]')).toHaveCount(1);
  expect(poziv(st, 'game_my_duels')).toHaveLength(1);
  expect(drugiGame(st)).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('napredak: prazan popis dvoboja → nema sekcije', async ({ browser, baseURL }) => {
  const st = novoStanje({ moji: [] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/napredak', '#igraRoot .igra-napredak');
  await expect.poll(() => poziv(st, 'game_my_duels').length, { timeout: 20000 }).toBe(1);   // sekcija se odlučuje tek po odgovoru
  await page.waitForTimeout(500);
  await expect(page.locator('.igra-dvoboji')).toHaveCount(0);
  await ctx.close();
});

// ── 7) XSS i 320 px ──────────────────────────────────────────────────────────────────────

test('XSS: ime izazivača/protivnika/popisa je doslovni tekst, ne HTML', async ({ browser, baseURL }) => {
  const st = novoStanje({
    view: pogled({ izazivac: ZLO }),
    moji: [{ dvoboj: DID, predmet: SID, stanje: 'gotovo', nastao: '2026-12-21T10:00:00Z', ja: 'izazivac', drugi: ZLO }]
  });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/dvoboj/' + DID, 'button.igra-dvoboj-prihvati');
  await expect(page.locator('.igra-dvoboj')).toContainText(ZLO);
  await expect(page.locator('.igra-dvoboj img')).toHaveCount(0);
  // ishod
  st.view = pogled({ stanje: 'gotovo', ja: 'izazivac', ima_protivnika: true, izazivac: ZLO, protivnik: ZLO });
  st.result = rezultat(10, 5, 'izazivac', { a: ZLO, b: ZLO });
  await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj-ishod');
  await expect(page.locator('.igra-dvoboj-igrac').first()).toContainText(ZLO);
  await expect(page.locator('.igra-dvoboj img')).toHaveCount(0);
  // napredak
  await idi(page, '#/igra/napredak', '.igra-dvoboji a.igra-dvoboj-stavka');
  await expect(page.locator('.igra-dvoboji a.igra-dvoboj-stavka').first()).toContainText(ZLO);
  await expect(page.locator('#igraRoot img')).toHaveCount(0);
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.__x)).toBeUndefined();
  await ctx.close();
});

test('telefon 320 px: ishod s imenima od 20 znakova i prihvat bez vodoravnog prelijevanja', async ({ browser, baseURL }) => {
  const dugo = 'W'.repeat(20);
  const dugo2 = 'M'.repeat(20);
  const st = novoStanje({
    view: pogled({ stanje: 'gotovo', ja: 'izazivac', ima_protivnika: true, izazivac: dugo, protivnik: dugo2 }),
    result: rezultat(1234, 987, 'izazivac', { a: dugo, b: dugo2 })
  });
  const { ctx, page } = await otvori(browser, baseURL, st, { w: 320 });
  await idi(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj-ishod');
  await expect(page.locator('.igra-dvoboj-igrac')).toHaveCount(2);
  expect(await bezPrelijevanja(page), 'ishod 320 px').toBe(true);
  // prihvat s dugim imenom
  st.view = pogled({ izazivac: dugo });
  await idi(page, '#/igra/dvoboj/' + DID, 'button.igra-dvoboj-prihvati');
  expect(await bezPrelijevanja(page), 'prihvat 320 px').toBe(true);
  await expect(page.locator('button.igra-dvoboj-prihvati')).toBeInViewport();
  await ctx.close();
});
