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
