// IGRA faza 4, cigla 4/2 — LIGE S KODOM (#/igra/lige, #/igra/liga/<KOD>) kroz sučelje s LAŽNIM Supabaseom.
//
// Nijedan pravi poziv ne ide van: Supabase je preusmjeren na lažni projekt (`sokrat-supabase-override`, kao u
// igra-napredak.spec.js) sa spremljenom sesijom ili bez nje. ⚠️ SVAKI `/rest/v1/rpc/game_` koji nije lažiran
// ispod se BLOKIRA (abort) i upisuje u `ostaliGame`; svaki test tvrdi da je taj popis prazan — inače bi
// neočekivan poziv pisao u PRODUKCIJU.
//
// Ugovor (supabase/g4-igra-lige.sql): create(p_subject) · join(p_kod) → {ok,...|razlog} · leave(p_league) ·
// kick(p_league,p_clan) · my_leagues() · board(p_league,p_razdoblje). DOM: vidi pojedini test.
// Poslužiteljsku stranu (RLS, granice, utrke) mjeri skripta nad STAGING bazom, ne ovaj spec.
const { test, expect } = require('@playwright/test');
const { LIGE_UKLJUCENE, RAZLOG } = require('./helpers/lige');

const SUPA = 'https://igralige.supabase.co';
const KOD = 'ABC234';
const LID = '11111111-1111-4111-8111-111111111111';
const SID = 'te2';
const LIGE_RPC = /^game_(league_create|league_join|league_leave|league_kick|my_leagues|league_board)$/;

test.use({ reducedMotion: 'reduce' });
test.beforeEach(({}, testInfo) => {
  test.skip(!LIGE_UKLJUCENE, RAZLOG);
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom; 320 px test postavlja vlastitu širinu');
});

function sesija() {
  const sad = Math.floor(Date.now() / 1000);
  return {
    access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: sad + 3600, refresh_token: 'lazni-refresh',
    user: { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr' }
  };
}

const redak = (clan, ime, km, o) => Object.assign({ mjesto: clan, clan, ime, km, igara: km ? 2 : 0, ja: false, vlasnik: false }, o || {});

function novoStanje(o) {
  return Object.assign({
    lige: [],                 // my_leagues
    redovi: null,             // board.redovi (ili funkcija razdoblje → redovi)
    vlasnik: false,           // board.vlasnik
    createGreska: null,       // {code,message} → create vraća HTTP 400 s tim PostgREST tijelom
    spor: {},                 // razdoblje → ms odgode board odgovora
    joinOdgovor: { ok: true, liga: LID, kod: KOD, predmet: SID, vec_clan: false },
    createOdgovor: { liga: LID, kod: KOD, predmet: SID },
    pozivi: [],               // {ime, tijelo} za lažirane league RPC-ove
    ostaliGame: [],           // sve game_ što NIJE lažirano (i nije game_landing)
    pageerrors: []
  }, o || {});
}
const mojaLiga = (o) => Object.assign({ liga: LID, kod: KOD, predmet: SID, vlasnik: false, clanova: 3, moj_km_danas: 0 }, o || {});
const brojPoziva = (st, ime) => st.pozivi.filter((p) => p.ime === ime);
/** Sve igra-RPC-ove koji se tiču liga (uklj. my_leagues) — gost ih smije imati NULA. */
const sveLige = (st) => st.pozivi.length + st.ostaliGame.filter((u) => /\/rpc\/game_(league|my_leagues)/.test(u)).length;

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
    if (LIGE_RPC.test(ime)) {
      let tijelo = {};
      try { tijelo = JSON.parse(r.postData() || '{}'); } catch (e) { /* prazno */ }
      st.pozivi.push({ ime, tijelo });
      if (ime === 'game_my_leagues') return json(st.lige);
      if (ime === 'game_league_create' && st.createGreska) return json(st.createGreska, 400);
      if (ime === 'game_league_create') {
        if (!st.lige.some((l) => l.kod === st.createOdgovor.kod)) st.lige.push(mojaLiga({ liga: st.createOdgovor.liga, kod: st.createOdgovor.kod, predmet: st.createOdgovor.predmet, vlasnik: true, clanova: 1 }));
        st.vlasnik = true;
        return json(st.createOdgovor);
      }
      if (ime === 'game_league_join') {
        if (st.joinOdgovor.ok && !st.lige.some((l) => l.kod === st.joinOdgovor.kod)) st.lige.push(mojaLiga({ liga: st.joinOdgovor.liga, kod: st.joinOdgovor.kod, predmet: st.joinOdgovor.predmet }));
        return json(st.joinOdgovor);
      }
      if (ime === 'game_league_leave') { st.lige = st.lige.filter((l) => l.liga !== tijelo.p_league); return json({ ok: true }); }
      if (ime === 'game_league_kick') {
        if (Array.isArray(st.redovi)) st.redovi = st.redovi.filter((x) => x.clan !== tijelo.p_clan);
        return json({ ok: true });
      }
      if (ime === 'game_league_board') {
        if (st.spor[tijelo.p_razdoblje]) await new Promise((ok) => setTimeout(ok, st.spor[tijelo.p_razdoblje]));
        st.odgovoreno = (st.odgovoreno || []).concat(tijelo.p_razdoblje);
        const redovi = typeof st.redovi === 'function' ? st.redovi(tijelo.p_razdoblje) : (st.redovi || []);
        return json({ liga: LID, kod: KOD, predmet: SID, razdoblje: tijelo.p_razdoblje, vlasnik: st.vlasnik, clanova: redovi.length, redovi });
      }
    }
    // izbornik predmeta se filtrira po `subject_content` (anon REST): ODLUKA = lažiran, prazan popis → klijent pada na puni katalog
    if (u.pathname === '/rest/v1/subject_content') return json([]);
    if (ime.indexOf('game_') === 0) { st.ostaliGame.push(r.url()); return route.abort(); }
    return json({}, 404);
  });
  await page.addInitScript(([p, s, lang]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', lang);
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-igralige-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
    // dijeljenje: bez Web Share-a, clipboard bilježi što je upisano (nikad pravi međuspremnik)
    try { Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }); } catch (e) { /* ništa */ }
    try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { window.__kopirano = String(t); return Promise.resolve(); } }, configurable: true }); } catch (e) { /* ništa */ }
  }, [SUPA, opts.gost ? null : sesija(), opts.lang || 'hr']);
  return { ctx, page };
}

/** HLADAN dolazak (about:blank pa adresa): ručna izmjena hasha na otvorenoj stranici zna poslati poziv dvaput. */
async function idi(page, hash, sel) {
  await page.goto('about:blank');
  await page.goto('/' + hash);
  await page.waitForSelector(sel, { timeout: 30000 });
}

async function potvrdi(page) {
  const ok = page.locator('sokrat-confirm .sokrat-confirm__ok');
  await ok.waitFor({ state: 'visible', timeout: 10000 });
  await ok.click();
}

const bezPrelijevanja = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

// ── GOST ────────────────────────────────────────────────────────────────────────────────

test('gost: poziv na prijavu na obje rute, NULA poziva prema bazi (uklj. my_leagues)', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga()] });
  const { ctx, page } = await otvori(browser, baseURL, st, { gost: true });
  for (const h of ['#/igra/lige', '#/igra/liga/' + KOD]) {
    await idi(page, h, '.igra-liga-prijava');
    await expect(page.locator('.igra-liga-prijava button')).toBeVisible();
    await expect(page.locator('.igra-liga-ljestvica')).toHaveCount(0);
    await expect(page.locator('button.igra-liga-pridruzi')).toHaveCount(0);
  }
  await page.waitForTimeout(1000);   // izostanak poziva je tvrdnja; dajemo klijentu vremena da (krivo) zove
  expect(sveLige(st), 'gost ne zove nijedan league/my_leagues RPC').toBe(0);
  expect(st.ostaliGame.filter((u) => !/game_landing/.test(u)), 'nijedan drugi game_ poziv').toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

// ── POPIS, OSNIVANJE, ULAZ ─────────────────────────────────────────────────────────────────

test('popis liga: stavka s kodom vodi na #/igra/liga/<KOD>; jedan my_leagues poziv', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga(), mojaLiga({ liga: '22222222-2222-4222-8222-222222222222', kod: 'ZZZ999', vlasnik: true })] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/lige', '.igra-lige');
  await expect(page.locator('a.igra-liga-stavka')).toHaveCount(2, { timeout: 20000 });
  await expect(page.locator('a.igra-liga-stavka[data-kod="' + KOD + '"]')).toHaveAttribute('href', '#/igra/liga/' + KOD);
  await expect(page.locator('a.igra-liga-stavka[data-kod="ZZZ999"]')).toHaveAttribute('href', '#/igra/liga/ZZZ999');
  expect(brojPoziva(st, 'game_my_leagues')).toHaveLength(1);
  expect(sveLige(st)).toBe(1);
  expect(st.ostaliGame).toEqual([]);
  await ctx.close();
});

test('osnivanje: odaberi predmet → create(p_subject) → URL s kodom i ekran lige', async ({ browser, baseURL }) => {
  const st = novoStanje({ redovi: [redak(1, 'Ana', 0, { ja: true, vlasnik: true })] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/lige', '.igra-lige');
  await page.locator('button.igra-liga-osnuj').click();
  const sel = page.locator('select.igra-liga-predmet');
  await expect(sel).toBeVisible();
  const vrijednost = await sel.locator('option').evaluateAll((o) => (o.map((x) => x.value).filter(Boolean)[0]) || '');
  expect(vrijednost, 'izbornik nudi barem jedan predmet').toBeTruthy();
  await sel.selectOption(vrijednost);
  await page.locator('button.igra-liga-osnuj-potvrdi').click();
  await expect(page).toHaveURL(new RegExp('#/igra/liga/' + KOD + '$'), { timeout: 20000 });
  await expect(page.locator('.igra-liga .igra-liga-kod-oznaka')).toContainText(KOD, { timeout: 20000 });
  const c = brojPoziva(st, 'game_league_create');
  expect(c).toHaveLength(1);
  expect(c[0].tijelo).toEqual({ p_subject: vrijednost });
  expect(brojPoziva(st, 'game_league_join'), 'osnivač je već član: bez join-a').toHaveLength(0);
  expect(st.ostaliGame).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('ulaz kodom: malo slovo → velika u URL-u i u join(p_kod); pridruži se → ljestvica', async ({ browser, baseURL }) => {
  const st = novoStanje({ redovi: [redak(1, 'Vlasnica', 80, { vlasnik: true }), redak(2, 'Ja', 0, { ja: true })] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/lige', '.igra-lige');
  await page.locator('input.igra-liga-kod').fill(KOD.toLowerCase());
  await page.locator('form.igra-liga-ulaz').evaluate((f) => f.requestSubmit());
  await expect(page).toHaveURL(new RegExp('#/igra/liga/' + KOD + '$'), { timeout: 20000 });
  const pridruzi = page.locator('button.igra-liga-pridruzi');
  await expect(pridruzi).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.igra-liga-ljestvica')).toHaveCount(0);   // nečlan ljestvicu ne vidi
  expect(brojPoziva(st, 'game_league_join'), 'join tek na klik, ne samim otvaranjem').toHaveLength(0);
  await pridruzi.click();
  await expect(page.locator('ol.igra-liga-ljestvica li.igra-liga-red')).toHaveCount(2, { timeout: 20000 });
  const j = brojPoziva(st, 'game_league_join');
  expect(j).toHaveLength(1);
  expect(j[0].tijelo).toEqual({ p_kod: KOD });
  expect(st.ostaliGame).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('otvaranje linka lige u kojoj SI: ljestvica bez join poziva, board s p_league iz my_leagues', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga()], redovi: [redak(1, 'Ana', 120, { ja: true }), redak(2, 'Bruno', 40)] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(2, { timeout: 20000 });
  await expect(page.locator('.igra-liga-kod-oznaka')).toContainText(KOD);
  expect(brojPoziva(st, 'game_league_join'), 'već član: join se NE zove').toHaveLength(0);
  await expect(page.locator('button.igra-liga-pridruzi')).toHaveCount(0);
  const b = brojPoziva(st, 'game_league_board');
  expect(b.length).toBeGreaterThanOrEqual(1);
  expect(b[0].tijelo.p_league).toBe(LID);
  expect(['dan', 'tjedan', 'sve']).toContain(b[0].tijelo.p_razdoblje);
  expect(st.ostaliGame).toEqual([]);
  await ctx.close();
});

test('join ok:false: svaki razlog daje SVOJU poruku, ljestvice nema', async ({ browser, baseURL }) => {
  const st = novoStanje();
  const { ctx, page } = await otvori(browser, baseURL, st);
  const poruke = {};
  for (const razlog of ['nema', 'izbacen', 'puna', 'tvoja_granica']) {
    st.joinOdgovor = { ok: false, razlog };
    await idi(page, '#/igra/liga/' + KOD, 'button.igra-liga-pridruzi');
    const prije = brojPoziva(st, 'game_league_join').length;
    await page.locator('button.igra-liga-pridruzi').click();
    const por = page.locator('.igra-liga-poruka');
    await expect(por).toBeVisible({ timeout: 20000 });
    await expect(por).not.toHaveText(/^\s*$/);
    poruke[razlog] = (await por.innerText()).trim();
    expect(brojPoziva(st, 'game_league_join').length).toBe(prije + 1);
    await expect(page.locator('.igra-liga-ljestvica')).toHaveCount(0);
  }
  expect(new Set(Object.values(poruke)).size, 'četiri razloga, četiri različite poruke: ' + JSON.stringify(poruke)).toBe(4);
  expect(st.ostaliGame).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('neispravan oblik koda (#/igra/liga/ab): poruka i NULA RPC poziva', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga()] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/liga/ab', '.igra-liga');
  await expect(page.locator('.igra-liga-poruka')).toBeVisible({ timeout: 20000 });
  await page.waitForTimeout(1000);
  expect(sveLige(st), 'nijedan league/my_leagues poziv za nevaljan kod').toBe(0);
  expect(st.ostaliGame.filter((u) => !/game_landing/.test(u))).toEqual([]);
  await expect(page.locator('button.igra-liga-pridruzi')).toHaveCount(0);
  await ctx.close();
});

// ── LJESTVICA ───────────────────────────────────────────────────────────────────────────────

test('ljestvica: razdoblja šalju board s tim p_razdoblje i aria-pressed; moj red, vlasnik, „Igrač"', async ({ browser, baseURL }) => {
  const po = {
    dan: [redak(1, 'Ana', 100, { vlasnik: true }), redak(2, null, 50), redak(3, 'Ja', 10, { ja: true })],
    tjedan: [redak(3, 'Ja', 300, { ja: true }), redak(1, 'Ana', 200, { vlasnik: true })],
    sve: [redak(2, 'Stari', 900)]
  };
  const st = novoStanje({ lige: [mojaLiga()], redovi: (r) => po[r] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(3, { timeout: 20000 });
  await expect(page.locator('button.igra-liga-razdoblje')).toHaveCount(3);
  await expect(page.locator('li.igra-liga-red.je-ja')).toHaveCount(1);
  await expect(page.locator('li.igra-liga-red.je-ja')).toHaveAttribute('data-clan', '3');
  await expect(page.locator('li.igra-liga-red[data-clan="2"]')).toContainText('Igrač');
  await expect(page.locator('li.igra-liga-red[data-clan="1"] .igra-liga-vlasnik-oznaka')).toHaveCount(1);
  await expect(page.locator('.igra-liga-vlasnik-oznaka')).toHaveCount(1);
  await expect(page.locator('li.igra-liga-red[data-clan="3"]')).toContainText('10');

  for (const [r, brojRedova, clan] of [['tjedan', 2, '3'], ['sve', 1, '2'], ['dan', 3, '1']]) {
    const btn = page.locator('button.igra-liga-razdoblje[data-razdoblje="' + r + '"]');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-pressed', 'true', { timeout: 20000 });
    await expect(page.locator('li.igra-liga-red')).toHaveCount(brojRedova, { timeout: 20000 });
    await expect(page.locator('li.igra-liga-red').first()).toHaveAttribute('data-clan', clan);
    expect(brojPoziva(st, 'game_league_board').pop().tijelo, 'board nosi odabrano razdoblje').toEqual({ p_league: LID, p_razdoblje: r });
    await expect(page.locator('button.igra-liga-razdoblje[aria-pressed="true"]')).toHaveCount(1);
  }
  expect(brojPoziva(st, 'game_league_join')).toHaveLength(0);
  expect(st.ostaliGame).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('EN: ime null se piše „Player"', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga()], redovi: [redak(1, null, 5, { ja: true })] });
  const { ctx, page } = await otvori(browser, baseURL, st, { lang: 'en' });
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(1, { timeout: 20000 });
  await expect(page.locator('li.igra-liga-red')).toContainText('Player');
  await expect(page.locator('li.igra-liga-red')).not.toContainText('Igrač');
  await ctx.close();
});

test('XSS: ime iz baze je doslovni tekst, ne HTML', async ({ browser, baseURL }) => {
  const zlo = '<img src=x onerror=window.__x=1>';
  const st = novoStanje({ lige: [mojaLiga()], redovi: [redak(1, zlo, 5, { vlasnik: true }), redak(2, 'Ja', 1, { ja: true })] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(2, { timeout: 20000 });
  await expect(page.locator('li.igra-liga-red[data-clan="1"]')).toContainText(zlo);
  await expect(page.locator('.igra-liga img')).toHaveCount(0);
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.__x)).toBeUndefined();
  await ctx.close();
});

// ── DIJELJENJE, IZLAZ, IZBACIVANJE ───────────────────────────────────────────────────────────

test('podijeli: bez Web Share-a u međuspremnik ide origin + /#/igra/liga/<KOD>', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga()], redovi: [redak(1, 'Ja', 1, { ja: true })] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(1, { timeout: 20000 });
  await page.locator('button.igra-liga-podijeli').click();
  await expect.poll(() => page.evaluate(() => window.__kopirano || null), { timeout: 10000 }).toBe(new URL(baseURL).origin + '/#/igra/liga/' + KOD);
  expect(st.ostaliGame).toEqual([]);
  await ctx.close();
});

test('izađi: potvrda → leave(p_league) → natrag na popis, liga više nije na njemu', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga()], redovi: [redak(1, 'Ja', 1, { ja: true })] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(1, { timeout: 20000 });
  await page.locator('button.igra-liga-izadi').click();
  expect(brojPoziva(st, 'game_league_leave'), 'bez potvrde nema izlaska').toHaveLength(0);
  await potvrdi(page);
  await expect(page).toHaveURL(/#\/igra\/lige$/, { timeout: 20000 });
  await expect(page.locator('.igra-lige')).toBeVisible();
  const l = brojPoziva(st, 'game_league_leave');
  expect(l).toHaveLength(1);
  expect(l[0].tijelo).toEqual({ p_league: LID });
  await expect(page.locator('a.igra-liga-stavka')).toHaveCount(0);
  expect(st.ostaliGame).toEqual([]);
  await ctx.close();
});

test('izbaci: vlasnik vidi gumb samo na tuđim redovima; potvrda → kick(p_league,p_clan) → board ponovno', async ({ browser, baseURL }) => {
  const st = novoStanje({
    lige: [mojaLiga({ vlasnik: true })], vlasnik: true,
    redovi: [redak(1, 'Ja', 50, { ja: true, vlasnik: true }), redak(2, 'Bruno', 30), redak(3, 'Cvita', 20)]
  });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(3, { timeout: 20000 });
  await expect(page.locator('button.igra-liga-izbaci')).toHaveCount(2);
  await expect(page.locator('li.igra-liga-red[data-clan="1"] button.igra-liga-izbaci')).toHaveCount(0);
  const boardPrije = brojPoziva(st, 'game_league_board').length;
  await page.locator('li.igra-liga-red[data-clan="2"] button.igra-liga-izbaci').click();
  expect(brojPoziva(st, 'game_league_kick'), 'bez potvrde nema izbacivanja').toHaveLength(0);
  await potvrdi(page);
  await expect(page.locator('li.igra-liga-red')).toHaveCount(2, { timeout: 20000 });
  await expect(page.locator('li.igra-liga-red[data-clan="2"]')).toHaveCount(0);
  const k = brojPoziva(st, 'game_league_kick');
  expect(k).toHaveLength(1);
  expect(k[0].tijelo).toEqual({ p_league: LID, p_clan: 2 });
  expect(brojPoziva(st, 'game_league_board').length, 'ljestvica se osvježava poslije kicka').toBeGreaterThan(boardPrije);
  expect(st.ostaliGame).toEqual([]);
  expect(st.pageerrors).toEqual([]);
  await ctx.close();
});

test('obični član NE vidi „izbaci"', async ({ browser, baseURL }) => {
  const st = novoStanje({
    lige: [mojaLiga({ vlasnik: false })], vlasnik: false,
    redovi: [redak(1, 'Vlasnik', 50, { vlasnik: true }), redak(2, 'Ja', 30, { ja: true }), redak(3, 'Cvita', 20)]
  });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(3, { timeout: 20000 });
  await expect(page.locator('button.igra-liga-izbaci')).toHaveCount(0);
  await expect(page.locator('button.igra-liga-izadi')).toBeVisible();
  await ctx.close();
});

// ── ULAZI ────────────────────────────────────────────────────────────────────────────────────

test('ulaz „Lige": na izboru igre i u „Moj napredak" vodi na #/igra/lige', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga()] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await page.goto('/#/igra');
  await expect(page.locator('#igraRoot .igra-fakultet').first()).toBeVisible({ timeout: 30000 });
  const ulaz = page.locator('a.igra-lige-ulaz[href="#/igra/lige"]');
  await expect(ulaz).toBeVisible({ timeout: 20000 });
  await ulaz.click();
  await expect(page.locator('#igraRoot .igra-lige')).toBeVisible({ timeout: 20000 });
  await expect(page).toHaveURL(/#\/igra\/lige$/);

  await idi(page, '#/igra/napredak', '#igraRoot .igra-napredak');
  const ulaz2 = page.locator('#igraRoot a.igra-lige-ulaz[href="#/igra/lige"]');
  await expect(ulaz2).toBeVisible({ timeout: 20000 });
  await ulaz2.click();
  await expect(page.locator('#igraRoot .igra-lige')).toBeVisible({ timeout: 20000 });
  await ctx.close();
});

// ── TELEFON ──────────────────────────────────────────────────────────────────────────────────

test('telefon 320 px: ljestvica s 8 redova i imenima od 20 znakova bez vodoravnog prelijevanja', async ({ browser, baseURL }) => {
  const redovi = [];
  for (let i = 1; i <= 8; i++) redovi.push(redak(i, String.fromCharCode(64 + i).repeat(20), 1000 * (9 - i), { ja: i === 3, vlasnik: i === 1 }));
  const st = novoStanje({ lige: [mojaLiga({ vlasnik: true })], vlasnik: true, redovi });
  const { ctx, page } = await otvori(browser, baseURL, st, { w: 320 });
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(8, { timeout: 20000 });
  expect(await bezPrelijevanja(page), 'ljestvica 320 px').toBe(true);
  await idi(page, '#/igra/lige', '.igra-lige');
  await expect(page.locator('a.igra-liga-stavka')).toHaveCount(1, { timeout: 20000 });
  expect(await bezPrelijevanja(page), 'popis 320 px').toBe(true);
  await ctx.close();
});

// ── ISPRAVCI IZ RECENZIJE (4/2) ───────────────────────────────────────────────────────────────
// `subject_content` (anon REST što filtrira izbornik predmeta) je LAŽIRAN i vraća prazan popis, što klijent
// čita kao „nema filtra" → puni katalog. Pravi zahtjev na produkciju se ne šalje: sve ide na lažni host.

test('TRKA: Tjedan (spor) pa odmah Sve (brz) → na ekranu ostaje Sve, a ne zakašnjeli Tjedan', async ({ browser, baseURL }) => {
  const po = {
    dan: [redak(1, 'DanAna', 11, { ja: true })],
    tjedan: [redak(2, 'TjedanTea', 222), redak(3, 'TjedanTin', 111)],
    sve: [redak(4, 'SveSara', 9999, { ja: true })]
  };
  const st = novoStanje({ lige: [mojaLiga()], redovi: (r) => po[r], spor: { tjedan: 1500 } });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/liga/' + KOD, '.igra-liga');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(1, { timeout: 20000 });
  st.odgovoreno = [];
  await page.locator('button.igra-liga-razdoblje[data-razdoblje="tjedan"]').click();
  await page.locator('button.igra-liga-razdoblje[data-razdoblje="sve"]').click();
  // pravi signal: OBA odgovora su stigla (sporiji zadnji), pa tek onda provjera
  await expect.poll(() => st.odgovoreno.join(','), { timeout: 15000 }).toBe('sve,tjedan');
  await page.waitForTimeout(300);   // dopusti da se zakašnjeli odgovor (krivo) iscrta
  await expect(page.locator('button.igra-liga-razdoblje[data-razdoblje="sve"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('button.igra-liga-razdoblje[data-razdoblje="tjedan"]')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('li.igra-liga-red')).toHaveCount(1);
  await expect(page.locator('li.igra-liga-red')).toContainText('SveSara');
  await expect(page.locator('.igra-liga-ljestvica')).not.toContainText('TjedanTea');
  expect(st.ostaliGame).toEqual([]);
  await ctx.close();
});

test('osnivanje: 22023 daje poruku o nevaljanom predmetu, ne opću „Lige nisu dostupne"', async ({ browser, baseURL }) => {
  const st = novoStanje({ createGreska: { code: '22023', message: 'predmet nepoznat', details: null, hint: null } });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/lige', '.igra-lige');
  await page.locator('button.igra-liga-osnuj').click();
  const sel = page.locator('select.igra-liga-predmet');
  await expect(sel).toBeVisible();
  await sel.selectOption(await sel.locator('option').evaluateAll((o) => o.map((x) => x.value).filter(Boolean)[0]));
  await page.locator('button.igra-liga-osnuj-potvrdi').click();
  const por = page.locator('.igra-liga-poruka');
  await expect(por).toContainText('Za ovaj predmet još nije moguće osnovati ligu', { timeout: 20000 });
  await expect(por).not.toContainText('Lige trenutno nisu dostupne');
  await expect(page).toHaveURL(/#\/igra\/lige$/);
  expect(brojPoziva(st, 'game_league_create')).toHaveLength(1);
  expect(st.ostaliGame).toEqual([]);
  await ctx.close();
});

test('ponovljeni SIGNED_IN (isti račun) ne briše upisani kod', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga()] });
  const { ctx, page } = await otvori(browser, baseURL, st);
  await idi(page, '#/igra/lige', '.igra-lige');
  await expect(page.locator('a.igra-liga-stavka')).toHaveCount(1, { timeout: 20000 });
  // pravi put: supabase-js pri povratku na karticu ponovno javlja SIGNED_IN iste sesije (visibilitychange)
  await page.evaluate(() => {
    window.__ev = [];
    SokratAuth.onChange((u, e) => window.__ev.push(e));
  });
  const kod = page.locator('input.igra-liga-kod');
  await kod.fill('XYZ789');
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange', { bubbles: true })));
  const stigao = await page.waitForFunction(() => window.__ev.includes('SIGNED_IN'), null, { timeout: 8000 }).then(() => true, () => false);
  test.skip(!stigao, 'SIGNED_IN se ne da izazvati bez diranja unutrašnjosti supabase-js (visibilitychange ga nije pokrenuo)');
  await page.waitForTimeout(500);
  await expect(kod).toHaveValue('XYZ789');
  expect(brojPoziva(st, 'game_my_leagues'), 'ponovljeni događaj ne ponovno crta ekran').toHaveLength(1);
  await ctx.close();
});

test('#/igra/liga/<200 znakova>: nema oznake koda, NULA RPC poziva, 320 px bez prelijevanja', async ({ browser, baseURL }) => {
  const st = novoStanje({ lige: [mojaLiga()] });
  const { ctx, page } = await otvori(browser, baseURL, st, { w: 320 });
  await idi(page, '#/igra/liga/' + 'A'.repeat(200), '.igra-liga');
  await expect(page.locator('.igra-liga-poruka')).toBeVisible({ timeout: 20000 });
  await page.waitForTimeout(800);
  await expect(page.locator('.igra-liga-kod-oznaka')).toHaveCount(0);
  expect(sveLige(st)).toBe(0);
  expect(st.ostaliGame.filter((u) => !/game_landing/.test(u))).toEqual([]);
  expect(await bezPrelijevanja(page), '200 znakova na 320 px').toBe(true);
  await ctx.close();
});
