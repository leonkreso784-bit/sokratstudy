// IGRA faza 3, cigla 3/6 — GA4 DOGAĐAJI IGRE kroz sučelje (ugovor: js/igra.js `metrika()` → SokratMetrika.dogadaj).
//
// Što se tvrdi: uz pristanak igra šalje `igra_start` · `igra_kraj` · `igra_ponovi_put` · `igra_u_gradivo` ·
// `igra_prijava_s_kraja`, svaki TOČNO jednom po radnji, s brojkama koje se slažu s onim što korisnik vidi;
// bez pristanka NIJEDAN; i nikad tekst pitanja/odgovora ni nadimak. Gate pristanka/Škole mjeri metrika.test.js.
//
// KAKO SE HVATA gtag: `addInitScript` definira `window.gtag` kao bilježnicu u `window.__ga` PRIJE svih skripti.
// consent.js piše `window.gtag = window.gtag || gtag`, pa naša funkcija ostaje; pravi gtag.js ionako samo čita
// `dataLayer` i ne pregazi `window.gtag`, a svejedno ga blokiramo (googletagmanager) da nijedan zahtjev ne izađe.
// Bilježi se ono što bi otišlo u GA4 — nakon gatea, jer gate stoji u `SokratMetrika.dogadaj`.
//
// ⚠️ SVAKI `/rest/v1/rpc/game_` na pravom poslužitelju je BLOKIRAN (inače gost piše u PRODUKCIJU). Igra tada pada
// na lokalnu vježbu (`izazov: 0`). Slučajevi s „izazovom" i gostom traže server → LAŽNI Supabase (kao igra-napredak.spec).
const { test, expect } = require('@playwright/test');
const { LIGE_UKLJUCENE, RAZLOG: LIGE_RAZLOG } = require('./helpers/lige');

test.use({ reducedMotion: 'reduce' });

const SID = 'te2';
const SUPA = 'https://igrametrika.supabase.co';
const NADIMAK = 'TajniNadimak42';

/** Pristanak + bilježnica gtaga + sjeme igre. `pristanak`: 'granted' | 'denied'. */
async function pripremi(page, pristanak, dodatno) {
  await page.route(/\/rest\/v1\/rpc\/game_/, (r) => r.abort());
  await page.route(/googletagmanager\.com|google-analytics\.com/, (r) => r.abort());
  await page.addInitScript(([p, d]) => {
    window.__ga = [];
    window.gtag = function () { window.__ga.push(Array.prototype.slice.call(arguments)); };
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', p);
      localStorage.removeItem('sokrat-igra');
      sessionStorage.setItem('sokrat-igra-sjeme', '12345');
      if (d) for (const k of Object.keys(d)) localStorage.setItem(k, d[k]);
    } catch (e) { /* privatni način */ }
  }, [pristanak, dodatno || null]);
}

/** Samo `igra_*` događaji koji su stigli do (lažnog) gtaga: [{ ime, params }]. */
const igraDogadaji = (page) => page.evaluate(() =>
  (window.__ga || []).filter((a) => a[0] === 'event' && /^igra_/.test(a[1])).map((a) => ({ ime: a[1], params: a[2] })));
const broj = async (page, ime) => (await igraDogadaji(page)).filter((e) => e.ime === ime);

/** Izvorni indeks točnog odgovora za pitanje na ploči (kao u igra.spec.js). */
async function tocanIndeks(page, sid) {
  return page.evaluate(async (s) => {
    const tekst = document.querySelector('.igra-pitanje').dataset.izvor || document.querySelector('.igra-pitanje').textContent;
    const sub = SokratCatalog.getSubject(s);
    for (const l of sub.lessons || []) {
      const d = await Promise.resolve(window.SokratContent.loadLesson(s, l.id)).catch(() => null);
      if (!d) continue;
      for (const kat of Object.keys(d)) {
        const q = ((d[kat] && d[kat].quiz) || []).find((x) => x && x.question === tekst);
        if (q) return q.correct;
      }
    }
    return null;
  }, sid);
}

/** Lokalna vježba do kraja: 1 točan + 3 kriva. Vraća tekstove pitanja i odgovora viđene na ekranu. */
async function odigrajDoKraja(page) {
  const vidjeno = [];
  const zabiljezi = async () => {
    vidjeno.push(...await page.evaluate(() => [
      document.querySelector('.igra-pitanje').dataset.izvor || document.querySelector('.igra-pitanje').textContent,
      ...Array.from(document.querySelectorAll('.igra-opcija')).map((b) => b.textContent)]));
  };
  await page.goto('/#/igra/' + SID);
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  for (let k = 0; k < 4; k++) {
    await zabiljezi();
    const t = await tocanIndeks(page, SID);
    expect(t, 'pitanje s ploče postoji u gradivu').not.toBeNull();
    const gumb = k === 0 ? '.igra-opcija[data-idx="' + t + '"]' : '.igra-opcija:not([data-idx="' + t + '"])';
    await page.locator(gumb).first().click();
    await expect(page.locator('.igra-ploca.je-tocno, .igra-ploca.je-krivo')).toBeVisible();
    await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
    await page.locator('.igra-ploca .igra-gumb').click();       // „Sljedeće pitanje" / „Kraj puta"
    if (k < 3) await expect(page.locator('.igra-opcija').first()).toBeVisible();
  }
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();
  return vidjeno;
}

test('gost, lokalna vježba: 1× start, 1× kraj s brojkama s ekrana, ponovi put 1×', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'granted');
  await odigrajDoKraja(page);

  const start = await broj(page, 'igra_start');
  expect(start, 'točno jedan igra_start').toHaveLength(1);
  expect(start[0].params).toEqual({ predmet: SID, izazov: 0 });

  const kraj = await broj(page, 'igra_kraj');
  expect(kraj, 'točno jedan igra_kraj').toHaveLength(1);
  const p = kraj[0].params;
  // brojke s ekrana kraja: „{km} km u {n} pitanja, točnih {tocnih}."
  const opis = await page.locator('.igra-kraj-opis').innerText();
  const m = opis.match(/(\d+) km u (\d+) pitanja, točnih (\d+)/);
  expect(m, 'ekran kraja ima sažetak: ' + opis).not.toBeNull();
  expect(p).toMatchObject({ predmet: SID, izazov: 0, km: Number(m[1]), pitanja: Number(m[2]), tocnih: Number(m[3]), prijavljen: 0 });
  expect(p.pitanja).toBe(4);
  expect(p.tocnih).toBe(1);
  for (const k of ['km', 'pitanja', 'tocnih']) expect(Number.isInteger(p[k]), k + ' je cijeli broj').toBe(true);
  expect(p.km).toBeGreaterThan(0);
  expect(typeof p.mjesto).toBe('string');

  await page.locator('.igra-gumbi .igra-gumb--drugi').click();          // „Ponovi put"
  await expect.poll(async () => (await broj(page, 'igra_ponovi_put')).length).toBe(1);
  expect((await broj(page, 'igra_ponovi_put'))[0].params).toEqual({ predmet: SID });
  await expect(page.locator('.igra-oblacic.je-vidljiv')).toHaveCount(0, { timeout: 15000 });   // odvrtjelo se do kraja
  // ponavljanje ne šalje ni novi start ni novi kraj
  expect(await broj(page, 'igra_start')).toHaveLength(1);
  expect(await broj(page, 'igra_kraj')).toHaveLength(1);
  // lokalna vježba nema prijavu s kraja
  expect(await broj(page, 'igra_prijava_s_kraja')).toHaveLength(0);
});

test('bez pristanka: isti tok ne šalje nijedan igra_* događaj', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'denied');
  await odigrajDoKraja(page);
  await page.locator('.igra-gumbi .igra-gumb--drugi').click();
  await expect(page.locator('.igra-oblacic.je-vidljiv')).toHaveCount(0, { timeout: 15000 });
  // kontrola da bilježnica uopće radi: consent.js je kroz nju javio `consent default`
  expect(await page.evaluate(() => window.__ga.some((a) => a[0] === 'consent')), 'gtag bilježnica je živa').toBe(true);
  expect(await igraDogadaji(page)).toEqual([]);
});

/** Lažni Supabase za igru kao GOST (izazov na serveru): jedno pitanje, krivi odgovor → kraj. */
async function lazniServerGost(page, tekstPitanja, run) {
  run = Object.assign({ run: 'lazni-run', km: 0, zivoti: 1, broj: 0, tocnih: 0, izazov: true, gost: true }, run || {});
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  await page.route(SUPA + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const rpc = u.pathname.replace('/rest/v1/rpc/', '');
    const odg = (o) => route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(o) });
    if (rpc === 'game_start_run') return odg(run);
    if (rpc === 'game_next_question') return odg({ pitanje: tekstPitanja, opcije: ['Prvi odgovor', 'Drugi odgovor'], preostalo_ms: 60000, razina: 'lako' });
    if (rpc === 'game_answer') return odg({ tocan: 'Prvi odgovor', tocno: false, km: run.km, zivoti: 0, broj: run.broj + 1, tocnih: run.tocnih, gotovo: true, razina: 'lako', ms: 1500, km_dobio: 0, mjesto: { mjesto: 3, od: 10 } });
    return route.fulfill({ status: 404, headers: cors, contentType: 'application/json', body: '{}' });
  });
}

/** Serverski izazov (gost, ili prijavljen kad `prijavljen`): odigra jedno pitanje krivo → ekran kraja s gumbom „Prijavi se…". */
async function gostDoKraja(page, tekstPitanja, run, prijavljen) {
  await pripremi(page, 'granted', Object.assign({ 'sokrat-supabase-override': JSON.stringify({ url: SUPA, publishableKey: 'sb_publishable_test' }) },
    prijavljen ? { 'sb-igrametrika-auth-token': JSON.stringify(sesija()) } : {}));
  await lazniServerGost(page, tekstPitanja, run);
  await page.goto('/#/igra/' + SID);
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  await page.locator('.igra-opcija[data-tekst="Drugi odgovor"], .igra-opcija').nth(1).click();
  await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
  await page.locator('.igra-ploca .igra-gumb').click();
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();
}

test('gost na kraju izazova: klik na prijavu šalje igra_prijava_s_kraja 1×', async ({ page }) => {
  test.setTimeout(60000);
  await gostDoKraja(page, 'Lažno pitanje za mjerenje?');
  const start = await broj(page, 'igra_start');
  expect(start).toHaveLength(1);
  expect(start[0].params).toEqual({ predmet: SID, izazov: 1 });
  const kraj = await broj(page, 'igra_kraj');
  expect(kraj).toHaveLength(1);
  expect(kraj[0].params).toMatchObject({ predmet: SID, izazov: 1, km: 0, pitanja: 1, tocnih: 0, prijavljen: 0 });
  expect(await broj(page, 'igra_prijava_s_kraja'), 'prije klika nema prijave').toHaveLength(0);

  await page.locator('.igra-mjesto-dana .igra-gumb').click();           // „Prijavi se da ostaneš na ljestvici"
  await expect.poll(async () => (await broj(page, 'igra_prijava_s_kraja')).length).toBe(1);
  expect((await broj(page, 'igra_prijava_s_kraja'))[0].params).toEqual({ predmet: SID });
});

// ── napredak: lažni Supabase s prijavljenim korisnikom (kao igra-napredak.spec.js) ───────────────
function sesija() {
  const sad = Math.floor(Date.now() / 1000);
  return {
    access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: sad + 3600, refresh_token: 'lazni-refresh',
    user: { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr', user_metadata: { handle: NADIMAK } }
  };
}

async function napredakStranica(page, { gost, odgovor }) {
  await pripremi(page, 'granted', {
    'sokrat-supabase-override': JSON.stringify({ url: SUPA, publishableKey: 'sb_publishable_test' }),
    ...(gost ? {} : { 'sb-igrametrika-auth-token': JSON.stringify(sesija()) })
  });
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  await page.route(SUPA + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (u.pathname === '/rest/v1/rpc/game_my_progress') return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(odgovor) });
    return route.fulfill({ status: 404, headers: cors, contentType: 'application/json', body: '{}' });
  });
  await page.goto('/');
  await page.waitForFunction(() => typeof SokratCatalog !== 'undefined' && window.SokratContent && typeof navigateTo === 'function', null, { timeout: 30000 });
  const pit = await page.evaluate(async (s) => {
    const sub = SokratCatalog.getSubject(s);
    for (const l of sub.lessons || []) {
      const d = await Promise.resolve(window.SokratContent.loadLesson(s, l.id)).catch(() => null);
      if (!d) continue;
      for (const kat of Object.keys(d)) {
        const q = ((d[kat] && d[kat].quiz) || []).find((x) => x && x.question && Array.isArray(x.options));
        if (q) {
          const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(q.question)));
          return { kljuc: Array.from(new Uint8Array(b).slice(0, 8)).map((x) => (x < 16 ? '0' : '') + x.toString(16)).join(''), tekst: String(q.question) };
        }
      }
    }
    return null;
  }, SID);
  return pit;
}

const lazniOdgovor = (kljuc) => ({
  danas: '2026-12-21',
  predmeti: [{ predmet: SID, rekord: 140, igara: 6, zadnja: '2026-12-21' }],
  niz: { trenutni: 4, najdulji: 9, danas_igrao: true },
  igre: [{ predmet: SID, dan: '2026-12-21', km: 140, pitanja: 8, tocnih: 5, izazov: true, gotovo: true, pocetak: '2026-12-21T10:00:00Z', handle: NADIMAK }],
  promaseno: [{ predmet: SID, kljuc, puta: 3, kad: '2026-12-21T10:05:00Z' }]
});

test('napredak: klik na „u kviz" šalje igra_u_gradivo{napredak} 1×; privatnost parametara', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom (kao igra-napredak.spec)');
  // ključ stvarnog pitanja se zna tek poslije učitavanja gradiva, pa se prvo otvori s praznim odgovorom
  const pit = await napredakStranica(page, { gost: false, odgovor: { predmeti: [], niz: {}, igre: [], promaseno: [] } });
  expect(pit).not.toBeNull();
  // ponovno usmjeri napredak s ključem stvarnog pitanja (kasnije registrirana ruta ima prednost)
  await page.route(SUPA + '/rest/v1/rpc/game_my_progress', (route) => route.fulfill({
    status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' },
    contentType: 'application/json', body: JSON.stringify(lazniOdgovor(pit.kljuc)) }));
  await page.goto('about:blank');
  await page.goto('/#/igra/napredak');
  const kviz = page.locator('.igra-promaseno li a.igra-promaseno-kviz');
  await expect(kviz).toHaveCount(1, { timeout: 30000 });
  expect(await broj(page, 'igra_u_gradivo'), 'prije klika ništa').toHaveLength(0);
  await kviz.click();
  await expect.poll(async () => (await broj(page, 'igra_u_gradivo')).length).toBe(1);
  expect((await broj(page, 'igra_u_gradivo'))[0].params).toEqual({ predmet: SID, odakle: 'napredak' });

  // privatnost: ni tekst pitanja ni nadimak u ijednom igra_* parametru
  const sve = JSON.stringify(await igraDogadaji(page));
  expect(sve).not.toContain(pit.tekst.slice(0, 30));
  expect(sve).not.toContain(NADIMAK);
  expect(sve).not.toContain('student@primjer.hr');
});

test('napredak (gost): prijava s ekrana napretka NE šalje igra_prijava_s_kraja', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom (kao igra-napredak.spec)');
  await napredakStranica(page, { gost: true, odgovor: null });
  await page.goto('about:blank');
  await page.goto('/#/igra/napredak');
  const prijava = page.locator('.igra-napredak-gost button');
  await expect(prijava).toBeVisible({ timeout: 30000 });
  await prijava.click();
  await expect(page.locator('#authModal')).toBeVisible({ timeout: 10000 });   // modal se stvarno otvorio
  expect(await igraDogadaji(page)).toEqual([]);
});

test('privatnost: igra_* parametri nemaju tekst pitanja ni odgovora (cijela lokalna igra + ponovi put)', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'granted');
  const vidjeno = await odigrajDoKraja(page);
  await page.locator('.igra-gumbi .igra-gumb--drugi').click();          // „Ponovi put" — i taj događaj ulazi u provjeru
  await expect.poll(async () => (await broj(page, 'igra_ponovi_put')).length).toBe(1);
  const sve = JSON.stringify(await igraDogadaji(page));
  expect((await igraDogadaji(page)).length, 'ima događaja za provjeru').toBeGreaterThanOrEqual(2);
  for (const tekst of vidjeno) {
    if (tekst.trim().length < 4) continue;      // kratki odgovori („da", „2") bi se slučajno poklopili s ključem
    expect(sve, 'param ne smije sadržavati: ' + tekst.slice(0, 40)).not.toContain(JSON.stringify(tekst).slice(1, -1));
  }
  // ostali parametri su samo brojke i kratki nizovi
  for (const e of await igraDogadaji(page)) {
    for (const [k, v] of Object.entries(e.params)) {
      expect(['string', 'number'].includes(typeof v), e.ime + '.' + k + ' je broj ili string').toBe(true);
      if (typeof v === 'string') expect(v.length, e.ime + '.' + k + ' je kratak').toBeLessThanOrEqual(40);
    }
  }
});

// ── prijavljeni i NASTAVAK izazova (`game_start_run.nastavljen`) ─────────────────────────────────
const DAN = '2026-12-21';

test('prijavljen, nov izazov: 1× igra_start{izazov:1}, 1× igra_kraj{prijavljen:1}', async ({ page }) => {
  test.setTimeout(60000);
  await gostDoKraja(page, 'Lažno pitanje za mjerenje?', { gost: false, zivoti: 3, nastavljen: false, dan: DAN }, true);
  const start = await broj(page, 'igra_start');
  expect(start).toHaveLength(1);
  expect(start[0].params).toEqual({ predmet: SID, izazov: 1 });
  const kraj = await broj(page, 'igra_kraj');
  expect(kraj).toHaveLength(1);
  expect(kraj[0].params).toMatchObject({ predmet: SID, izazov: 1, pitanja: 1, tocnih: 0, prijavljen: 1 });
  expect(await broj(page, 'igra_prijava_s_kraja'), 'prijavljen nema gumb prijave').toHaveLength(0);
  expect(JSON.stringify(await igraDogadaji(page))).not.toContain(NADIMAK);
});

test('nastavak izazova usred igre: 0× igra_start, 1× igra_kraj s brojkama od servera', async ({ page }) => {
  test.setTimeout(60000);
  await gostDoKraja(page, 'Lažno pitanje za mjerenje?', { gost: false, zivoti: 2, nastavljen: true, broj: 2, tocnih: 1, km: 30, dan: DAN }, true);
  expect(await broj(page, 'igra_start'), 'nastavak nije novi start').toHaveLength(0);
  const kraj = await broj(page, 'igra_kraj');
  expect(kraj).toHaveLength(1);
  expect(kraj[0].params).toMatchObject({ predmet: SID, izazov: 1, km: 30, prijavljen: 1 });
  expect(kraj[0].params.pitanja, 'pitanja kreću od servera').toBeGreaterThanOrEqual(2);
  expect(kraj[0].params.tocnih, 'točnih kreće od servera, ne od 0').toBeGreaterThanOrEqual(1);
});

test('nastavak prije prvog odgovora (broj 0): i dalje 0× igra_start', async ({ page }) => {
  test.setTimeout(60000);
  await gostDoKraja(page, 'Lažno pitanje za mjerenje?', { gost: false, zivoti: 3, nastavljen: true, broj: 0, dan: DAN }, true);
  expect(await broj(page, 'igra_start'), 'start je već poslan pri prvom otvaranju').toHaveLength(0);
  expect(await broj(page, 'igra_kraj')).toHaveLength(1);
});

// ── kraj igre → kartice / kviz predmeta (cigla 4/0) ──────────────────────────────────────────────
// Kriterij: s ekrana kraja jednim dodirom u KARTICE ili KVIZ tog predmeta; uz pristanak
// `igra_u_gradivo{predmet, odakle:'kraj', mod}` TOČNO 1× po kliku. te2 ima `final` → lekcija je `final`.
const MODOVI = [
  { mod: 'flashcards', sekcija: '#flashcards', drugi: '#quiz' },
  { mod: 'quiz', sekcija: '#quiz', drugi: '#flashcards' }
];

/** Klik na vezu moda s ekrana kraja; tvrdi href, hash rute, otvorenu study-stranicu u tom modu i točno 1 događaj. */
async function kliknuVezuKraja(page, { mod, sekcija, drugi }) {
  const veza = page.locator('.igra-ploca--kraj .igra-u-gradivo a.igra-u-gradivo-veza[data-mod="' + mod + '"]');
  await expect(veza).toBeVisible();
  await expect(veza).toHaveAttribute('href', '#/subject/' + SID + '/final/' + mod);
  expect(await broj(page, 'igra_u_gradivo'), 'prije klika ništa').toHaveLength(0);
  await veza.click();
  await expect(page).toHaveURL(new RegExp('#/subject/' + SID + '/final/' + mod + '$'));
  await expect(page.locator('#study-page')).toBeVisible({ timeout: 30000 });
  await expect(page.locator(sekcija)).toBeVisible({ timeout: 30000 });   // otvoren u TOM modu
  await expect(page.locator(drugi)).toBeHidden();
  await expect.poll(async () => (await broj(page, 'igra_u_gradivo')).length).toBe(1);
  expect((await broj(page, 'igra_u_gradivo'))[0].params).toEqual({ predmet: SID, odakle: 'kraj', mod });
}

for (const m of MODOVI) {
  test('kraj lokalne igre (gost): veza „' + m.mod + '" otvara gradivo i šalje igra_u_gradivo{kraj} 1×; privatnost', async ({ page }) => {
    test.setTimeout(90000);
    await pripremi(page, 'granted');
    const vidjeno = await odigrajDoKraja(page);
    await kliknuVezuKraja(page, m);
    const sve = JSON.stringify(await igraDogadaji(page));
    expect(sve).not.toContain(NADIMAK);
    for (const tekst of vidjeno) {
      if (tekst.trim().length < 4) continue;
      expect(sve, 'param ne smije sadržavati: ' + tekst.slice(0, 40)).not.toContain(JSON.stringify(tekst).slice(1, -1));
    }
    expect(await broj(page, 'igra_u_gradivo'), 'i dalje točno jedan').toHaveLength(1);
  });

  test('kraj serverskog izazova (lažni server): veza „' + m.mod + '" šalje igra_u_gradivo{kraj} 1×', async ({ page }) => {
    test.setTimeout(60000);
    await gostDoKraja(page, 'Lažno pitanje za mjerenje?');
    await kliknuVezuKraja(page, m);
    expect(await broj(page, 'igra_u_gradivo')).toHaveLength(1);
  });
}

test('bez pristanka: klik na vezu s kraja otvara gradivo, ali ne šalje igra_u_gradivo', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'denied');
  await odigrajDoKraja(page);
  await page.locator('.igra-u-gradivo-veza[data-mod="quiz"]').click();
  await expect(page).toHaveURL(new RegExp('#/subject/' + SID + '/final/quiz$'));
  await expect(page.locator('#quiz')).toBeVisible({ timeout: 30000 });
  expect(await page.evaluate(() => window.__ga.some((a) => a[0] === 'consent')), 'gtag bilježnica je živa').toBe(true);
  expect(await igraDogadaji(page)).toEqual([]);
});


// ── lige i dvoboji (cigla 4/6) ───────────────────────────────────────────────────────────────────
// Parametri su SAMO predmet + enum; NIKAD kod lige, id dvoboja ni nadimak. RPC je lažiran (SUPA), sve ostalo `game_` blokirano.
const KOD = 'ABC234';
const LID = '11111111-1111-4111-8111-111111111111';
const DID = '33333333-3333-4333-8333-333333333333';
const RUN_A = '55555555-5555-4555-8555-555555555555';
const RUN_B = '66666666-6666-4666-8666-666666666666';

async function laziSocijalno(page, st) {
  st = Object.assign({ join: { ok: true, liga: LID, kod: KOD, predmet: SID }, view: null, result: null, lige: [] }, st || {});
  await pripremi(page, 'granted', { 'sokrat-supabase-override': JSON.stringify({ url: SUPA, publishableKey: 'sb_publishable_test' }),
    'sb-igrametrika-auth-token': JSON.stringify(sesija()) });
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  await page.route(SUPA + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const rpc = u.pathname.replace('/rest/v1/rpc/', '');
    const odg = (o) => route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(o) });
    if (u.pathname === '/rest/v1/subject_content') return odg([]);
    if (rpc === 'game_my_leagues') return odg(st.lige);
    if (rpc === 'game_league_create') { st.lige = [{ liga: LID, kod: KOD, predmet: SID, vlasnik: true, clanova: 1 }]; return odg({ liga: LID, kod: KOD, predmet: SID }); }
    if (rpc === 'game_league_join') return odg(st.join);
    if (rpc === 'game_league_leave') return odg({ ok: true });
    if (rpc === 'game_league_kick') return odg({ ok: true });
    if (rpc === 'game_league_board') return odg({ liga: LID, kod: KOD, predmet: SID, razdoblje: 'dan', vlasnik: true, clanova: 2, redovi: [
      { mjesto: 1, clan: 1, ime: NADIMAK, km: 10, ja: true, vlasnik: true }, { mjesto: 2, clan: 2, ime: 'Drugi', km: 5, ja: false, vlasnik: false }] });
    if (rpc === 'game_duel_create') return odg({ dvoboj: DID, novi: true });
    if (rpc === 'game_duel_view') return odg(st.view);
    if (rpc === 'game_duel_accept') return odg({ dvoboj: DID, run: RUN_B, predmet: SID, dan: '2026-12-22', km: 0, zivoti: 1, broj: 0, tocnih: 0, gotovo: false, nastavljen: false });
    if (rpc === 'game_duel_result') return odg(st.result);
    if (rpc === 'game_my_progress') return odg({ danas: '2026-12-22', predmeti: [{ predmet: SID, rekord: 1, igara: 1, zadnja: '2026-12-22' }], niz: { trenutni: 1, najdulji: 1, danas_igrao: true }, igre: [{ predmet: SID, dan: '2026-12-22', km: 1, pitanja: 1, tocnih: 0, izazov: true, gotovo: true, pocetak: '2026-12-22T10:00:00Z' }], promaseno: [] });
    if (rpc === 'game_start_run') return odg({ run: RUN_A, km: 0, zivoti: 1, broj: 0, tocnih: 0, izazov: true, gost: false, nastavljen: false, dan: '2026-12-22' });
    if (rpc === 'game_next_question') return odg({ pitanje: 'Lažno pitanje?', opcije: ['Prvi odgovor', 'Drugi odgovor'], preostalo_ms: 60000, razina: 'lako' });
    if (rpc === 'game_answer') return odg({ tocan: 'Prvi odgovor', tocno: false, km: 0, zivoti: 0, broj: 1, tocnih: 0, gotovo: true, razina: 'lako', ms: 1500, km_dobio: 0, mjesto: { mjesto: 3, od: 10 } });
    return route.fulfill({ status: 404, headers: cors, contentType: 'application/json', body: '{}' });
  });
  return st;
}
const hladno = async (page, hash, sel) => { await page.goto('about:blank'); await page.goto('/' + hash); await page.waitForSelector(sel, { timeout: 30000 }); };
const potvrdiDijalog = async (page) => { const ok = page.locator('sokrat-confirm .sokrat-confirm__ok'); await ok.waitFor({ state: 'visible', timeout: 10000 }); await ok.click(); };
/** Nijedan parametar nije kod lige, id dvoboja, run, nadimak ni e-mail; svi su kratki. */
async function bezOsobnog(page) {
  const sve = JSON.stringify(await igraDogadaji(page));
  for (const zabranjeno of [KOD, KOD.toLowerCase(), LID, DID, RUN_A, RUN_B, NADIMAK, 'student@primjer.hr', 'Drugi']) expect(sve, 'nema ' + zabranjeno).not.toContain(zabranjeno);
  for (const e of await igraDogadaji(page)) for (const [k, v] of Object.entries(e.params)) {
    expect(['string', 'number'].includes(typeof v), e.ime + '.' + k).toBe(true);
    if (typeof v === 'string') expect(v.length, e.ime + '.' + k + ' kratak').toBeLessThanOrEqual(20);
  }
}
const imena = async (page) => (await igraDogadaji(page)).map((e) => e.ime);

test('lige: osnivanje i ulazak kodom šalju po 1 događaj (samo predmet); privatnost', async ({ page }, testInfo) => {
  test.skip(!LIGE_UKLJUCENE, LIGE_RAZLOG);
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
  await laziSocijalno(page);
  await hladno(page, '#/igra/lige', '.igra-lige');
  await page.locator('button.igra-liga-osnuj').click();
  const sel = page.locator('select.igra-liga-predmet');
  const vr = await sel.locator('option').evaluateAll((o) => o.map((x) => x.value).filter(Boolean)[0]);
  await sel.selectOption(vr);
  expect(await broj(page, 'igra_liga_osnovana')).toHaveLength(0);
  await page.locator('button.igra-liga-osnuj-potvrdi').click();
  await expect(page).toHaveURL(new RegExp('#/igra/liga/' + KOD + '$'), { timeout: 20000 });
  await expect(page.locator('ol.igra-liga-ljestvica li.igra-liga-red')).toHaveCount(2, { timeout: 20000 });
  expect((await broj(page, 'igra_liga_osnovana')).map((e) => e.params)).toEqual([{ predmet: vr }]);

  // ulazak: nečlan (my_leagues prazan) → „Pridruži se"
  const st = await laziSocijalno(page);   // nova ruta, prazne lige
  st.lige = [];
  await page.evaluate(() => { window.__ga.length = 0; });
  await hladno(page, '#/igra/liga/' + KOD, 'button.igra-liga-pridruzi');
  await page.locator('button.igra-liga-pridruzi').click();
  await expect(page.locator('.igra-liga-ljestvica')).toBeVisible({ timeout: 20000 });
  expect((await broj(page, 'igra_liga_ulaz')).map((e) => e.params)).toEqual([{ predmet: SID }]);
  expect(await broj(page, 'igra_liga_ulaz_neuspjeh')).toHaveLength(0);
  await bezOsobnog(page);
});

for (const razlog of ['nema', 'izbacen', 'puna', 'tvoja_granica', 'nepoznat']) {
  test('lige: neuspjeh ulaska (' + razlog + ') šalje igra_liga_ulaz_neuspjeh{razlog}, ne igra_liga_ulaz', async ({ page }, testInfo) => {
    test.skip(!LIGE_UKLJUCENE, LIGE_RAZLOG);
    test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
    await laziSocijalno(page, { join: { ok: false, razlog } });
    await hladno(page, '#/igra/liga/' + KOD, 'button.igra-liga-pridruzi');
    await page.locator('button.igra-liga-pridruzi').click();
    await expect.poll(async () => (await broj(page, 'igra_liga_ulaz_neuspjeh')).length).toBe(1);
    expect((await broj(page, 'igra_liga_ulaz_neuspjeh'))[0].params).toEqual({ razlog: razlog === 'nepoznat' ? 'ostalo' : razlog });
    expect(await broj(page, 'igra_liga_ulaz')).toHaveLength(0);
    await bezOsobnog(page);
  });
}

test('lige: izlazak i izbacivanje člana — po 1 događaj tek poslije potvrde', async ({ page }, testInfo) => {
  test.skip(!LIGE_UKLJUCENE, LIGE_RAZLOG);
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
  await laziSocijalno(page, { lige: [{ liga: LID, kod: KOD, predmet: SID, vlasnik: true, clanova: 2 }] });
  await hladno(page, '#/igra/liga/' + KOD, 'button.igra-liga-izbaci');
  await page.locator('button.igra-liga-izbaci').click();
  await page.locator('sokrat-confirm').waitFor({ state: 'attached' });
  expect(await broj(page, 'igra_liga_izbacen_clan'), 'prije potvrde ništa').toHaveLength(0);
  await potvrdiDijalog(page);
  await expect.poll(async () => (await broj(page, 'igra_liga_izbacen_clan')).length).toBe(1);
  expect((await broj(page, 'igra_liga_izbacen_clan'))[0].params).toEqual({ predmet: SID });

  await page.locator('button.igra-liga-izadi').click();
  await potvrdiDijalog(page);
  await expect(page.locator('.igra-lige')).toBeVisible({ timeout: 20000 });
  expect((await broj(page, 'igra_liga_izlaz')).map((e) => e.params)).toEqual([{ predmet: SID }]);
  expect(await broj(page, 'igra_liga_izbacen_clan')).toHaveLength(1);
  await bezOsobnog(page);
});

const pogledDvoboja = (o) => Object.assign({ dvoboj: DID, predmet: SID, stanje: 'ceka_protivnika', izazivac: 'Ana', protivnik: null, ja: null, ima_protivnika: false }, o || {});

test('dvoboj: stvoren na kraju izazova (1×), podijeli ne šalje novi; privatnost', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
  test.setTimeout(60000);
  await laziSocijalno(page);
  await page.goto('/#/igra/' + SID);
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  await page.locator('.igra-opcija').nth(1).click();
  await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
  await page.locator('.igra-ploca .igra-gumb').click();
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible({ timeout: 15000 });
  expect(await broj(page, 'igra_dvoboj_stvoren')).toHaveLength(0);
  await page.locator('button.igra-dvoboj-izazovi').dblclick();
  await expect(page.locator('.igra-dvoboj-poziv')).toBeVisible({ timeout: 15000 });
  await page.locator('button.igra-dvoboj-podijeli').click();
  await page.waitForTimeout(300);
  expect((await broj(page, 'igra_dvoboj_stvoren')).map((e) => e.params)).toEqual([{ predmet: SID }]);
  await bezOsobnog(page);
});

test('dvoboj: nesudionik — otvoren{nesudionik} 1×, prihvaćen 1× (dvoklik), ponovno crtanje i hashchange ne udvostručuju', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
  test.setTimeout(60000);
  await laziSocijalno(page, { view: pogledDvoboja() });
  await hladno(page, '#/igra/dvoboj/' + DID, 'button.igra-dvoboj-prihvati');
  expect((await broj(page, 'igra_dvoboj_otvoren')).map((e) => e.params)).toEqual([{ predmet: SID, uloga: 'nesudionik' }]);
  // popstate + hashchange na istoj adresi (poznati dug) i povratak na istu adresu: i dalje 1
  await page.evaluate(() => { window.dispatchEvent(new PopStateEvent('popstate')); window.dispatchEvent(new HashChangeEvent('hashchange')); });
  await page.waitForTimeout(800);
  // drugi ekran igre pa povratak; dok su Lige skrivene (tests/helpers/lige.js) to je izbor predmeta
  await page.evaluate((h) => { location.hash = h; }, LIGE_UKLJUCENE ? '#/igra/lige' : '#/igra');
  await expect(page.locator(LIGE_UKLJUCENE ? '.igra-lige' : '#igraRoot .igra-fakultet').first()).toBeVisible({ timeout: 20000 });
  await page.evaluate((h) => { location.hash = h; }, '#/igra/dvoboj/' + DID);
  await expect(page.locator('button.igra-dvoboj-prihvati')).toBeVisible({ timeout: 20000 });
  expect(await broj(page, 'igra_dvoboj_otvoren'), 'jednom po dvoboju').toHaveLength(1);
  expect(await broj(page, 'igra_dvoboj_prihvacen')).toHaveLength(0);

  await page.locator('button.igra-dvoboj-prihvati').dblclick();
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  expect((await broj(page, 'igra_dvoboj_prihvacen')).map((e) => e.params)).toEqual([{ predmet: SID }]);
  await bezOsobnog(page);
});

for (const [naziv, pobjednik, ishod] of [['pobjeda', 'izazivac', 'pobjeda'], ['poraz', 'protivnik', 'poraz'], ['neriješeno', 'nerijeseno', 'nerijeseno']]) {
  test('dvoboj: završen (' + naziv + ') — otvoren{izazivac} + kraj{ishod} po 1×', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
    await laziSocijalno(page, {
      view: pogledDvoboja({ stanje: 'gotovo', ja: 'izazivac', ima_protivnika: true, protivnik: 'Drugi' }),
      result: { stanje: 'gotovo', predmet: SID, pobjednik,
        izazivac: { ime: NADIMAK, km: 50, tocnih: 3, pitanja: 5, ja: true }, protivnik: { ime: 'Drugi', km: 40, tocnih: 2, pitanja: 5, ja: false } }
    });
    await hladno(page, '#/igra/dvoboj/' + DID, '.igra-dvoboj-ishod');
    expect((await broj(page, 'igra_dvoboj_otvoren')).map((e) => e.params)).toEqual([{ predmet: SID, uloga: 'izazivac' }]);
    expect((await broj(page, 'igra_dvoboj_kraj')).map((e) => e.params)).toEqual([{ predmet: SID, ishod }]);
    await page.evaluate(() => { window.dispatchEvent(new PopStateEvent('popstate')); window.dispatchEvent(new HashChangeEvent('hashchange')); });
    await page.waitForTimeout(800);
    expect(await broj(page, 'igra_dvoboj_kraj')).toHaveLength(1);
    await bezOsobnog(page);
  });
}

test('lige i dvoboji: bez pristanka ne šalju ništa; neispravna adresa dvoboja ne šalje otvoren', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
  await laziSocijalno(page, { view: pogledDvoboja(), join: { ok: true, liga: LID, kod: KOD, predmet: SID } });
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); } catch (e) { /* ništa */ } });
  if (LIGE_UKLJUCENE) {   // dio o ligama preskače se dok su skrivene (tests/helpers/lige.js); dvoboj ostaje
    await hladno(page, '#/igra/liga/' + KOD, 'button.igra-liga-pridruzi');
    await page.locator('button.igra-liga-pridruzi').click();
    await expect(page.locator('.igra-liga-ljestvica')).toBeVisible({ timeout: 20000 });
  }
  await hladno(page, '#/igra/dvoboj/' + DID, 'button.igra-dvoboj-prihvati');
  expect(await page.evaluate(() => window.__ga.some((a) => a[0] === 'consent')), 'bilježnica živa').toBe(true);
  expect(await igraDogadaji(page)).toEqual([]);
});

test('dvoboj: neispravan link i gost ne šalju događaj', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
  await laziSocijalno(page, { view: pogledDvoboja() });
  await hladno(page, '#/igra/dvoboj/abc', '.igra-dvoboj-poruka');
  await page.waitForTimeout(500);
  expect(await imena(page)).toEqual([]);
});

// ── dijeljenje kartice rezultata (cigla 4/6) ─────────────────────────────────────────────────────
// `igra_podijeli{predmet, izazov}` na klik + `igra_podijeli_ishod{predmet, nacin}`; nikad km, nadimak, link ni tekst.
/** Stub preglednika za jedan od ishoda; `greska` = crtanje PNG-a ne uspije. */
async function stubDijeljenja(page, nacin) {
  await page.addInitScript((n) => {
    const def = (o, k, v) => Object.defineProperty(o, k, { value: v, configurable: true, writable: true });
    window.__shareN = 0;
    if (n === 'preuzimanje') { def(navigator, 'canShare', undefined); def(navigator, 'share', undefined); }
    else {
      def(navigator, 'canShare', () => true);
      def(navigator, 'share', () => {
        window.__shareN++;
        if (n === 'odustao') return Promise.reject(new DOMException('odustao', 'AbortError'));
        return new Promise((ok) => setTimeout(ok, 300));
      });
    }
    def(navigator, 'clipboard', { writeText: () => Promise.resolve() });
    if (n === 'greska') HTMLCanvasElement.prototype.toBlob = function (cb) { cb(null); };
  }, nacin);
}
const gumbPodijeli = (page) => page.locator('.igra-ploca--kraj button.igra-podijeli-rezultat');
const podijeliDogadaji = async (page) => (await igraDogadaji(page)).filter((e) => /^igra_podijeli/.test(e.ime));

for (const nacin of ['share', 'odustao', 'preuzimanje', 'greska']) {
  test('dijeljenje (' + nacin + '): 1× igra_podijeli i 1× ishod po pokušaju; privatnost', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
    test.setTimeout(60000);
    await stubDijeljenja(page, nacin);
    await gostDoKraja(page, 'Lažno pitanje za mjerenje?');
    expect(await podijeliDogadaji(page), 'prije klika ništa').toEqual([]);
    // gumb je zaključan SAMO dok dijeljenje traje: dvoklik se ispituje na `share` (300 ms);
    // kod trenutnog ishoda drugi klik je novi, stvarni pokušaj
    if (nacin === 'share') await gumbPodijeli(page).dblclick();
    else await gumbPodijeli(page).click();
    await expect.poll(async () => (await broj(page, 'igra_podijeli_ishod')).length, { timeout: 15000 }).toBe(1);
    await expect(gumbPodijeli(page)).toBeEnabled({ timeout: 5000 });
    const klik = await broj(page, 'igra_podijeli');
    const ishod = await broj(page, 'igra_podijeli_ishod');
    expect(klik.map((e) => e.params)).toEqual([{ predmet: SID, izazov: 1 }]);
    expect(ishod.map((e) => e.params)).toEqual([{ predmet: SID, nacin }]);
    if (nacin === 'share') expect(await page.evaluate(() => window.__shareN), 'dvoklik = jedno dijeljenje').toBe(1);
    await bezOsobnog(page);
    expect(JSON.stringify(await podijeliDogadaji(page))).not.toContain('http');
  });
}

test('dijeljenje u lokalnoj vježbi: izazov 0', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
  test.setTimeout(90000);
  await pripremi(page, 'granted');
  await stubDijeljenja(page, 'share');
  await odigrajDoKraja(page);
  await gumbPodijeli(page).click();
  await expect.poll(async () => (await broj(page, 'igra_podijeli_ishod')).length, { timeout: 15000 }).toBe(1);
  expect((await broj(page, 'igra_podijeli'))[0].params).toEqual({ predmet: SID, izazov: 0 });
});

test('dijeljenje bez pristanka: share radi, nijedan igra_* događaj', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'sučelje se ispituje jednom');
  test.setTimeout(90000);
  await pripremi(page, 'denied');
  await stubDijeljenja(page, 'share');
  await odigrajDoKraja(page);
  await gumbPodijeli(page).click();
  await expect.poll(() => page.evaluate(() => window.__shareN), { timeout: 15000 }).toBe(1);
  await expect(gumbPodijeli(page)).toBeEnabled({ timeout: 5000 });
  expect(await igraDogadaji(page)).toEqual([]);
});
