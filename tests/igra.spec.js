// IGRA „Od Lovrana do Dubrovnika" (plan/IGRA.md faza 1) — CIJELI TOK kroz sučelje:
// izbor predmeta → pitanje → točan odgovor → putnik se pomakne po karti → tri kriva odgovora →
// kraj puta (rekord spremljen) → „Ponovi put" odvrti putovanje pa stane na pregledu.
//
// Pravila (km, životi, rok) mjeri `tests/unit/igra-jezgra.test.js`; ovdje se mjeri da ih SUČELJE
// stvarno provodi. `phone.spec` mjeri samo da ekran stane na telefon, ne da se igra da odigrati.
//
// Točan odgovor se ne pogađa: traži se u GRADIVU predmeta (isti izvor iz kojeg igra vuče pitanje),
// po tekstu pitanja, pa se klikne gumb s tim izvornim indeksom (`data-idx` = indeks PRIJE miješanja).
// `reducedMotion: 'reduce'` gasi let kamere → položaj putnika je konačan čim stigne presuda.
const { test, expect } = require('@playwright/test');

test.use({ reducedMotion: 'reduce' });

// ⚠️ RPC-ovi igre se BLOKIRAJU: čim je SQL faze 3 na bazi, igra bi kao gost otvorila izazov i pisala
// u PRODUKCIJU. Ovdje se mjeri lokalna vježba (rezerva); izazov mjeri `igra-izazov.spec.js` na stagingu.
const bezBazeIgre = (page) => page.route(/\/rest\/v1\/rpc\/game_/, (r) => r.abort());
// Za SVAKI test u datoteci, ne po testu: testovi izbora (s main-a) klikom na predmet otvaraju igru,
// a nisu znali za izazov — bez ovoga bi pisali u produkciju.
test.beforeEach(async ({ page }) => { await bezBazeIgre(page); });

/** Izvorni indeks točnog odgovora za pitanje koje je trenutno na ploči. */
async function tocanIndeks(page, sid) {
  return page.evaluate(async (s) => {
    const tekst = document.querySelector('.igra-pitanje').textContent;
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

/**
 * Korisnikov put do popisa predmeta: fakultet → (studij, samo ako ih ima više) → predmeti.
 * Klikće prvi ponuđeni na svakom koraku; stane čim se pojavi `a.igra-predmet`.
 * Idempotentno: ako je popis već otvoren, ne radi ništa (npr. poslije „premalo pitanja").
 */
async function doPopisaPredmeta(page) {
  const predmet = page.locator('a.igra-predmet').first();
  for (let korak = 0; korak < 3; korak++) {
    await expect(page.locator('a.igra-predmet, .igra-fakultet, .igra-program').first()).toBeVisible({ timeout: 20000 });
    if (await predmet.count()) return;
    if (await page.locator('.igra-program').count()) await page.locator('.igra-program').first().click();
    else await page.locator('.igra-fakultet').first().click();
  }
  await expect(predmet).toBeVisible({ timeout: 20000 });
}

const zivih = (page) => page.locator('.igra-zivot:not(.je-izgubljen)').count();
const polozaj = (page) => page.evaluate(() => {
  const j = document.querySelector('.igra-ja');
  return { x: Number(j.getAttribute('cx')), y: Number(j.getAttribute('cy')) };
});

test('igra: izbor → pitanje → karta → kraj nakon 3 života → ponovi put', async ({ page }) => {
  test.setTimeout(90000);
  await bezBazeIgre(page);
  await page.addInitScript(() => {
    try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); } catch (e) {}
  });
  await page.goto('/#/igra');

  // ── 1) izbor: fakultet → (studij) → predmet; KLIK na predmet (prvi koji ima dovoljno pitanja) ─
  await expect(page.locator('.igra-fakultet').first()).toBeVisible({ timeout: 20000 });
  await expect(page.locator('a.igra-predmet')).toHaveCount(0);        // bez predmeta dok se ne izabere fakultet
  await doPopisaPredmeta(page);
  const n = await page.locator('a.igra-predmet').count();
  let sid = null;
  for (let i = 0; i < Math.min(n, 6) && !sid; i++) {
    await doPopisaPredmeta(page);                                    // poslije „premalo pitanja" vrati se na izbor
    const link = page.locator('a.igra-predmet').nth(i);
    const kand = decodeURIComponent((await link.getAttribute('href')).replace('#/igra/', ''));
    await link.click();
    await page.waitForSelector('.igra-opcija, #igraRoot .igra-uvod', { timeout: 30000 });
    if (await page.locator('.igra-opcija').count()) sid = kand;
    else await page.locator('#igraRoot .igra-gumb').click();     // „premalo pitanja" → natrag na izbor
  }
  expect(sid, 'jedan od prvih predmeta u popisu ima dovoljno pitanja za igru').not.toBeNull();
  await expect(page).toHaveURL(new RegExp('#/igra/' + sid + '$'));

  // ── 2) pitanje: tekst, odgovori, tri života, putnik na startu ────────────────────────────────
  await expect(page.locator('.igra-pitanje')).not.toBeEmpty();
  expect(await page.locator('.igra-opcija').count()).toBeGreaterThanOrEqual(2);
  expect(await zivih(page)).toBe(3);
  await expect(page.locator('.igra-mjesto-km')).toHaveText(/^0 km/);
  const start = await polozaj(page);

  // ── 3) točan odgovor → kilometri, putnik se POMAKNE po karti, prijeđeni put se nacrta ────────
  const tocan = await tocanIndeks(page, sid);
  expect(tocan, 'pitanje s ploče postoji u gradivu predmeta').not.toBeNull();
  await page.locator('.igra-opcija[data-idx="' + tocan + '"]').click();
  await expect(page.locator('.igra-ploca.je-tocno')).toBeVisible();
  await expect(page.locator('.igra-presuda')).toHaveText(/\+\d+ km/);
  // putnik je stigao kad „Sljedeće pitanje" dobije fokus (poziva ga kraj leta u `putuj`)
  await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
  await expect(page.locator('.igra-mjesto-km')).not.toHaveText(/^0 km/);
  const poslije = await polozaj(page);
  expect(Math.hypot(poslije.x - start.x, poslije.y - start.y), 'putnik se pomaknuo po karti').toBeGreaterThan(0.5);
  expect((await page.locator('.igra-ruta').getAttribute('points')).trim().split(/\s+/).length).toBeGreaterThan(1);
  await expect(page.locator('.igra-oblacic.je-vidljiv')).toBeVisible();
  expect(await zivih(page)).toBe(3);
  const kmNakonTocnog = await page.locator('.igra-mjesto-km').textContent();

  // ── 4) tri kriva odgovora → životi 2, 1, 0 → kraj puta ──────────────────────────────────────
  for (let k = 1; k <= 3; k++) {
    await page.locator('.igra-ploca .igra-gumb').click();         // „Sljedeće pitanje"
    await expect(page.locator('.igra-opcija').first()).toBeVisible();
    const t = await tocanIndeks(page, sid);
    expect(t).not.toBeNull();
    await page.locator('.igra-opcija:not([data-idx="' + t + '"])').first().click();
    await expect(page.locator('.igra-ploca.je-krivo')).toBeVisible();
    await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
    expect(await zivih(page)).toBe(3 - k);
    // krivi odgovor ne vozi: kilometri stoje
    await expect(page.locator('.igra-mjesto-km')).toHaveText(kmNakonTocnog);
  }
  await page.locator('.igra-ploca .igra-gumb').click();           // „Kraj puta"
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();
  await expect(page.locator('.igra-kraj-mjesto')).not.toBeEmpty();
  await expect(page.locator('.igra-kraj-opis')).toHaveText(/\b4 (questions|pitanja)/);   // 1 točno + 3 kriva
  const rekord = await page.evaluate((s) => JSON.parse(localStorage.getItem('sokrat-igra')).rekord[s], sid);
  expect(rekord, 'rekord predmeta spremljen').toBeGreaterThan(0);

  // ── 5) „Ponovi put": oblačić odvrti pitanja jedno po jedno, pa nestane na pregledu rute ────────
  await page.locator('.igra-gumbi .igra-gumb--drugi').click();
  await expect(page.locator('.igra-oblacic.je-vidljiv')).toBeVisible();
  await expect(page.locator('.igra-oblacic')).toContainText('+');     // prvo pitanje je bilo točno
  await expect(page.locator('.igra-oblacic.je-vidljiv')).toHaveCount(0, { timeout: 15000 });
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();     // kraj ostaje, igra se ne vraća
});

// Leon 15.12.: igra mora imati ulaz na POČETNOJ stranici. Klik s naslovnice vodi na izbor predmeta.
test('igra: ulaz s naslovnice vodi na izbor fakulteta', async ({ page }) => {
  await bezBazeIgre(page);
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); } catch (e) {} });
  await page.goto('/');
  const ulaz = page.locator('#landing-page #landingIgra');
  await expect(ulaz).toBeVisible();
  await expect(ulaz.locator('.hero-igra-t')).not.toBeEmpty();
  await ulaz.click();
  await expect(page).toHaveURL(/#\/igra$/);
  // prvi korak su FAKULTETI, ne predmeti
  await expect(page.locator('#igra-page.active .igra-fakultet').first()).toBeVisible({ timeout: 20000 });
  await expect(page.locator('#igra-page.active .igra-korak-naslov')).not.toBeEmpty();
  await expect(page.locator('#igra-page a.igra-predmet')).toHaveCount(0);
});

// Izbor je lijevak: fakultet → studij (preskače se kad je studij jedan) → godine i predmeti;
// svaki korak od drugog pokazuje put (`.igra-put`) i ima „natrag" (`.igra-put-natrag`).
// Što je „više" ili „jedan" studij izvodi se iz KATALOGA u pregledniku, ne zakucava se.
test('igra: izbor: fakultet → studij → predmet, i natrag', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); } catch (e) {} });
  await page.goto('/#/igra');
  const fak = page.locator('.igra-fakultet');
  await expect(fak.first()).toBeVisible({ timeout: 20000 });

  const kat = await page.evaluate(() => ({
    fakulteti: SokratCatalog.faculties().map((f) => ({
      id: f.id,
      programi: SokratCatalog.programsOf(f.id).map((p) => ({ id: p.id, godine: SokratCatalog.yearsOf(p.id) })),
    })),
  }));

  // ── korak 1: točno po jedan gumb za svaki fakultet iz kataloga, bez puta/natrag ────────────
  expect(await fak.count()).toBe(kat.fakulteti.length);
  const ids = await fak.evaluateAll((els) => els.map((e) => e.getAttribute('data-fakultet')));
  expect(ids.slice().sort()).toEqual(kat.fakulteti.map((f) => f.id).sort());
  await expect(page.locator('.igra-korak-naslov')).not.toBeEmpty();
  await expect(page.locator('.igra-put-natrag')).toHaveCount(0);
  await expect(page.locator('.igra-program, a.igra-predmet')).toHaveCount(0);

  /** Popis predmeta na ekranu == katalog za (program, godina) za SVAKU godinu. */
  async function predmetiOdgovaraju(programId, godine) {
    const tabovi = page.locator('.igra-godina');
    await expect(tabovi).toHaveCount(godine.length);
    for (let i = 0; i < godine.length; i++) {
      await tabovi.nth(i).click();
      await expect(tabovi.nth(i)).toHaveAttribute('aria-selected', 'true');
      const ocekivano = await page.evaluate(([p, g]) => SokratCatalog.subjectsOf(p, g).map((s) => s.id), [programId, godine[i]]);
      expect(ocekivano.length).toBeGreaterThan(0);
      const stvarno = await page.locator('a.igra-predmet').evaluateAll((els) => els.map((e) => decodeURIComponent(e.getAttribute('href').replace('#/igra/', ''))));
      expect(stvarno.slice().sort()).toEqual(ocekivano.slice().sort());
    }
  }

  const viseStudija = kat.fakulteti.find((f) => f.programi.length > 1 && f.programi.some((p) => p.godine.length));
  const jedanStudij = kat.fakulteti.find((f) => f.programi.length === 1 && f.programi[0].godine.length);
  test.skip(!viseStudija && !jedanStudij, 'katalog nema ni fakultet s više studija ni s jednim');

  // ── fakultet s VIŠE studija: korak 2, pa predmeti tog studija, pa natrag dvaput ────────────
  if (viseStudija) {
    await page.locator('.igra-fakultet[data-fakultet="' + viseStudija.id + '"]').click();
    const prog = page.locator('.igra-program');
    await expect(prog).toHaveCount(viseStudija.programi.length);
    expect((await prog.evaluateAll((els) => els.map((e) => e.getAttribute('data-program')))).sort())
      .toEqual(viseStudija.programi.map((p) => p.id).sort());
    await expect(page.locator('.igra-fakultet')).toHaveCount(0);
    await expect(page.locator('.igra-put')).toBeVisible();
    await expect(page.locator('.igra-korak-naslov')).not.toBeEmpty();

    // natrag s koraka 2 → korak 1
    await page.locator('.igra-put-natrag').click();
    await expect(page.locator('.igra-fakultet')).toHaveCount(kat.fakulteti.length);
    await expect(page.locator('.igra-program')).toHaveCount(0);

    // opet naprijed, izaberi studij koji ima godine
    await page.locator('.igra-fakultet[data-fakultet="' + viseStudija.id + '"]').click();
    const izabran = viseStudija.programi.find((p) => p.godine.length);
    await page.locator('.igra-program[data-program="' + izabran.id + '"]').click();
    await expect(page.locator('a.igra-predmet').first()).toBeVisible();
    await expect(page.locator('.igra-program')).toHaveCount(0);
    await expect(page.locator('.igra-put')).toBeVisible();
    await predmetiOdgovaraju(izabran.id, izabran.godine);

    // natrag s koraka 3 → korak 2 (studiji istog fakulteta), pa → korak 1
    await page.locator('.igra-put-natrag').click();
    await expect(page.locator('.igra-program')).toHaveCount(viseStudija.programi.length);
    await expect(page.locator('a.igra-predmet')).toHaveCount(0);
    await page.locator('.igra-put-natrag').click();
    await expect(page.locator('.igra-fakultet')).toHaveCount(kat.fakulteti.length);
  }

  // ── fakultet s JEDNIM studijem: korak 2 se preskače, natrag iz 3 vodi odmah na fakultete ───
  if (jedanStudij) {
    await page.locator('.igra-fakultet[data-fakultet="' + jedanStudij.id + '"]').click();
    await expect(page.locator('a.igra-predmet').first()).toBeVisible();
    await expect(page.locator('.igra-program')).toHaveCount(0);
    await expect(page.locator('.igra-put')).toBeVisible();
    await predmetiOdgovaraju(jedanStudij.programi[0].id, jedanStudij.programi[0].godine);
    await page.locator('.igra-put-natrag').click();
    await expect(page.locator('.igra-fakultet')).toHaveCount(kat.fakulteti.length);
    await expect(page.locator('a.igra-predmet')).toHaveCount(0);
    await expect(page.locator('.igra-program')).toHaveCount(0);
    // ponovno naprijed da bi se mjerio klik na predmet
    await page.locator('.igra-fakultet[data-fakultet="' + jedanStudij.id + '"]').click();
  } else {
    await page.locator('.igra-fakultet[data-fakultet="' + viseStudija.id + '"]').click();
    await page.locator('.igra-program[data-program="' + viseStudija.programi.find((p) => p.godine.length).id + '"]').click();
  }

  // ── klik na predmet → URL #/igra/<id> ───────────────────────────────────────────────────────
  const prvi = page.locator('a.igra-predmet').first();
  await expect(prvi).toBeVisible();
  const sid = decodeURIComponent((await prvi.getAttribute('href')).replace('#/igra/', ''));
  await prvi.click();
  await expect(page).toHaveURL(new RegExp('#/igra/' + encodeURIComponent(sid).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$'));
});

// Recenzent: poznat predmet (AppState.nav.subject, npr. povratak s karte ili iz lekcija) vodi RAVNO
// na korak 3, ali „natrag" mora i odatle voditi korak po korak do fakulteta — i kad je preskok
// studija bio samo zato što je predmet poznat (fakultet s VIŠE studija ima korak 2).
test('igra: izbor: s poznatim predmetom počinje na koraku 3, a natrag vodi do fakulteta', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); } catch (e) {} });
  await page.goto('/#/subjects');
  await expect(page.locator('#browse-page')).toBeAttached();
  // predmet s prvim smještajem u studij fakulteta koji ima VIŠE studija — iz kataloga
  const cilj = await page.evaluate(() => {
    for (const f of SokratCatalog.faculties()) {
      const ps = SokratCatalog.programsOf(f.id);
      if (ps.length < 2) continue;
      for (const p of ps) {
        const s = SokratCatalog.subjectsOf(p.id, SokratCatalog.yearsOf(p.id)[0]).find((x) => (SokratCatalog.placementsOf(x)[0] || {}).program === p.id);   // prva godina = ona koju korak 3 otvara
        if (s) return { fakultet: f.id, program: p.id, programa: ps.length, subject: s.id };
      }
    }
    return null;
  });
  test.skip(!cilj, 'katalog nema predmet na fakultetu s više studija');

  // otvori predmet (ruta lekcija postavlja AppState.nav.subject), pa prijeđi na igru
  await page.evaluate((id) => { location.hash = '#/subject/' + encodeURIComponent(id); }, cilj.subject);
  await expect(page.locator('#lessons-page.active')).toBeVisible({ timeout: 20000 });
  expect(await page.evaluate(() => AppState.nav.subject)).toBe(cilj.subject);
  await page.evaluate(() => { location.hash = '#/igra'; });

  // korak 3: odmah popis predmeta, s tim predmetom
  await expect(page.locator('#igra-page.active a.igra-predmet').first()).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.igra-fakultet')).toHaveCount(0);
  await expect(page.locator('#igra-page a.igra-predmet[href="#/igra/' + encodeURIComponent(cilj.subject) + '"]').first()).toBeAttached();
  await expect(page.locator('.igra-put')).toBeVisible();

  // natrag → korak 2 (studiji tog fakulteta)
  await page.locator('.igra-put-natrag').click();
  await expect(page.locator('.igra-program')).toHaveCount(cilj.programa);
  await expect(page.locator('a.igra-predmet')).toHaveCount(0);
  // natrag → korak 1
  await page.locator('.igra-put-natrag').click();
  await expect(page.locator('.igra-fakultet').first()).toBeVisible();
  await expect(page.locator('.igra-program')).toHaveCount(0);
});

// Radnja korisnika briše gumb koji je kliknuo (korak se iscrta iznova) — fokus ne smije otpasti na <body>.
test('igra: izbor: nakon klika na fakultet fokus ostaje unutar igre, ne na body', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); } catch (e) {} });
  await page.goto('/#/igra');
  const fak = page.locator('.igra-fakultet').first();
  await expect(fak).toBeVisible({ timeout: 20000 });
  await fak.click();
  await expect(page.locator('.igra-fakultet')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => {
    const a = document.activeElement;
    return !!a && a !== document.body && !!a.closest('#igraRoot');
  }), { message: 'fokus je unutar #igraRoot' }).toBe(true);
});

test('igra: izbor: nakon klika na program fokus ostaje unutar igre', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); } catch (e) {} });
  await page.route('**/rpc/game_*', (route) => route.abort());
  await page.goto('/#/igra');
  await expect(page.locator('.igra-fakultet').first()).toBeVisible({ timeout: 20000 });
  const cilj = await page.evaluate(() => {
    for (const f of SokratCatalog.faculties()) {
      const p = SokratCatalog.programsOf(f.id).find((program) => SokratCatalog.yearsOf(program.id).length);
      if (p) return { fakultet: f.id, program: p.id };
    }
    return null;
  });
  test.skip(!cilj, 'katalog nema program s godinama');

  await page.locator('.igra-fakultet[data-fakultet="' + cilj.fakultet + '"]').click();
  await page.locator('.igra-program[data-program="' + cilj.program + '"]').click();
  await expect.poll(() => page.evaluate(() => {
    const a = document.activeElement;
    return !!a && a !== document.body && !!a.closest('#igraRoot');
  }), { message: 'fokus je unutar #igraRoot' }).toBe(true);
});

test('igra: izbor: nakon odabira godine fokus ostaje na odabranoj kartici', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); } catch (e) {} });
  await page.route('**/rpc/game_*', (route) => route.abort());
  await page.goto('/#/igra');
  await expect(page.locator('.igra-fakultet').first()).toBeVisible({ timeout: 20000 });
  const cilj = await page.evaluate(() => {
    for (const f of SokratCatalog.faculties()) {
      for (const p of SokratCatalog.programsOf(f.id)) {
        if (SokratCatalog.yearsOf(p.id).length > 1) return { fakultet: f.id, program: p.id };
      }
    }
    return null;
  });
  test.skip(!cilj, 'katalog nema program s više godina');

  await page.locator('.igra-fakultet[data-fakultet="' + cilj.fakultet + '"]').click();
  await page.locator('.igra-program[data-program="' + cilj.program + '"]').click();
  const yearTab = page.locator('.igra-godina').nth(1);
  await yearTab.click();
  await expect(yearTab).toHaveAttribute('aria-selected', 'true');
  await expect(yearTab).toBeFocused();
});

test('igra: izbor: nakon povratka fokus je na naslovu koraka', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); } catch (e) {} });
  await page.route('**/rpc/game_*', (route) => route.abort());
  await page.goto('/#/igra');
  await expect(page.locator('.igra-fakultet').first()).toBeVisible({ timeout: 20000 });
  const facultyId = await page.evaluate(() =>
    SokratCatalog.faculties().find((f) => SokratCatalog.programsOf(f.id).length > 1)?.id || null
  );
  test.skip(!facultyId, 'katalog nema fakultet s više studija');

  await page.locator('.igra-fakultet[data-fakultet="' + facultyId + '"]').click();
  await page.locator('.igra-put-natrag').click();
  await expect(page.locator('.igra-korak-naslov')).toBeFocused();
});

// Bez baze (RPC blokiran) ljestvica kaže da nije dostupna — ne prazan ekran ni beskonačno učitavanje.
test('igra: ljestvica bez baze pokaže poruku, a izazov ostaje dohvatljiv', async ({ page }) => {
  await bezBazeIgre(page);
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); } catch (e) {} });
  await page.goto('/#/igra/te2/ljestvica');
  await expect(page.locator('.igra-ljestvica .igra-lj-prazno')).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.igra-ljestvica [role="tab"]')).toHaveCount(3);
  await page.locator('.igra-ljestvica > .igra-gumb:not(.igra-gumb--tekst)').click();
  await expect(page).toHaveURL(/#\/igra\/te2$/);
});

// ── cigla 4/0: kraj igre vodi u kartice / kviz predmeta ──────────────────────────────────────────
// Lokalna vježba (RPC blokiran u beforeEach). te2 ima `final` → veze vode u lekciju `final`.
test('igra: kraj → dvije veze u gradivo (kartice, kviz) s ispravnim adresama i HR/EN tekstom', async ({ page }) => {
  test.setTimeout(90000);
  await page.addInitScript(() => {
    try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); localStorage.setItem('sokrat-ui-lang', 'hr'); sessionStorage.setItem('sokrat-igra-sjeme', '12345'); } catch (e) {}
  });
  await page.goto('/#/igra/te2');
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  for (let k = 0; k < 4; k++) {
    const t = await tocanIndeks(page, 'te2');
    expect(t).not.toBeNull();
    const gumb = k === 0 ? '.igra-opcija[data-idx="' + t + '"]' : '.igra-opcija:not([data-idx="' + t + '"])';
    await page.locator(gumb).first().click();
    await expect(page.locator('.igra-ploca.je-tocno, .igra-ploca.je-krivo')).toBeVisible();
    await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
    await page.locator('.igra-ploca .igra-gumb').click();
    if (k < 3) await expect(page.locator('.igra-opcija').first()).toBeVisible();
  }
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();

  const omot = page.locator('.igra-ploca--kraj .igra-u-gradivo');
  await expect(omot.locator('a.igra-u-gradivo-veza')).toHaveCount(2);
  const kartice = omot.locator('a[data-mod="flashcards"]');
  const kviz = omot.locator('a[data-mod="quiz"]');
  await expect(kartice).toHaveAttribute('href', '#/subject/te2/final/flashcards');
  await expect(kviz).toHaveAttribute('href', '#/subject/te2/final/quiz');
  await expect(kartice).toHaveText('Ponovi kartice');
  await expect(kviz).toHaveText('Riješi kviz');

  // klik na kartice otvara study u modu kartica
  await kartice.click();
  await expect(page).toHaveURL(/#\/subject\/te2\/final\/flashcards$/);
  await expect(page.locator('#flashcards')).toBeVisible({ timeout: 30000 });
  await expect(page.locator('#quiz')).toBeHidden();
});

test('igra: kraj, EN sučelje: veze „Review flashcards" / „Take the quiz"', async ({ page }) => {
  test.setTimeout(90000);
  await page.addInitScript(() => {
    try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); localStorage.setItem('sokrat-ui-lang', 'en'); sessionStorage.setItem('sokrat-igra-sjeme', '12345'); } catch (e) {}
  });
  await page.goto('/#/igra/te2');
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  for (let k = 0; k < 3; k++) {
    const t = await tocanIndeks(page, 'te2');
    await page.locator('.igra-opcija:not([data-idx="' + t + '"])').first().click();
    await expect(page.locator('.igra-ploca.je-krivo')).toBeVisible();
    await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
    await page.locator('.igra-ploca .igra-gumb').click();
    if (k < 2) await expect(page.locator('.igra-opcija').first()).toBeVisible();
  }
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();
  await expect(page.locator('.igra-u-gradivo a[data-mod="flashcards"]')).toHaveText('Review flashcards');
  await expect(page.locator('.igra-u-gradivo a[data-mod="quiz"]')).toHaveText('Take the quiz');
});

test('telefon 320 px: kraj igre s vezama u gradivo bez vodoravnog prelijevanja', async ({ browser, baseURL }) => {
  test.setTimeout(90000);
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, reducedMotion: 'reduce', baseURL });
  const page = await ctx.newPage();
  await bezBazeIgre(page);
  await page.addInitScript(() => {
    try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); localStorage.setItem('sokrat-ui-lang', 'en'); sessionStorage.setItem('sokrat-igra-sjeme', '12345'); } catch (e) {}
  });
  await page.goto('/#/igra/te2');
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  for (let k = 0; k < 3; k++) {
    const t = await tocanIndeks(page, 'te2');
    await page.locator('.igra-opcija:not([data-idx="' + t + '"])').first().click();
    await expect(page.locator('.igra-ploca.je-krivo')).toBeVisible();
    await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
    await page.locator('.igra-ploca .igra-gumb').click();
    if (k < 2) await expect(page.locator('.igra-opcija').first()).toBeVisible();
  }
  await expect(page.locator('.igra-u-gradivo a.igra-u-gradivo-veza')).toHaveCount(2);
  const m = await page.evaluate(() => {
    const desno = Math.max(...Array.from(document.querySelectorAll('.igra-u-gradivo-veza')).map((a) => a.getBoundingClientRect().right));
    return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, desno };
  });
  expect(m.sw, 'nema vodoravnog prelijevanja').toBeLessThanOrEqual(m.iw);
  expect(m.desno, 'veze stanu u širinu ekrana').toBeLessThanOrEqual(m.iw);
  await ctx.close();
});

test('igra: tabovi godina rade tipkovnicom (strelice, Home/End, tabpanel)', async ({ page }) => {
  await bezBazeIgre(page);
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); localStorage.removeItem('sokrat-igra'); } catch (e) {} });
  await page.goto('/#/igra');
  const fak = page.locator('.igra-fakultet');
  await expect(fak.first()).toBeVisible({ timeout: 20000 });

  const par = await page.evaluate(() => {
    for (const f of SokratCatalog.faculties()) {
      for (const p of SokratCatalog.programsOf(f.id)) {
        const g = SokratCatalog.yearsOf(p.id);
        if (g.length >= 2) return { fid: f.id, pid: p.id, vise: SokratCatalog.programsOf(f.id).length > 1, godine: g };
      }
    }
    return null;
  });
  test.skip(!par, 'nema programa s barem dvije godine');

  await page.locator('.igra-fakultet[data-fakultet="' + par.fid + '"]').click();
  if (par.vise) await page.locator('.igra-program[data-program="' + par.pid + '"]').click();

  const tabovi = page.locator('.igra-godina');
  await expect(tabovi).toHaveCount(par.godine.length);

  const panel = page.locator('[role="tabpanel"]');
  await expect(panel).toBeVisible();
  const panelId = await panel.getAttribute('id');
  expect(panelId).toBeTruthy();

  // samo prvi (odabrani) tab ima tabindex="0"
  for (let i = 0; i < par.godine.length; i++) {
    await expect(tabovi.nth(i)).toHaveAttribute('aria-controls', panelId);
    await expect(tabovi.nth(i)).toHaveAttribute('tabindex', i === 0 ? '0' : '-1');
    await expect(tabovi.nth(i)).toHaveAttribute('aria-selected', i === 0 ? 'true' : 'false');
  }
  await expect(panel).toHaveAttribute('aria-labelledby', await tabovi.nth(0).getAttribute('id'));

  await tabovi.nth(0).focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabovi.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(tabovi.nth(1)).toHaveAttribute('tabindex', '0');
  await expect(tabovi.nth(0)).toHaveAttribute('tabindex', '-1');
  await expect(tabovi.nth(1)).toBeFocused();
  await expect(panel).toHaveAttribute('aria-labelledby', await tabovi.nth(1).getAttribute('id'));

  // prečaci preglednika (Alt/Ctrl/Cmd + strelica) nisu naši: godina ostaje, a događaj nije zaustavljen
  for (const tipka of ['altKey', 'ctrlKey', 'metaKey']) {
    const zaustavljen = await tabovi.nth(1).evaluate((b, k) => {
      const d = new KeyboardEvent('keydown', { key: 'ArrowLeft', [k]: true, bubbles: true, cancelable: true });
      b.dispatchEvent(d);
      return d.defaultPrevented;
    }, tipka);
    expect(zaustavljen, tipka + ' + strelica ostaje pregledniku').toBe(false);
    await expect(tabovi.nth(1)).toHaveAttribute('aria-selected', 'true');
  }

  await page.keyboard.press('End');
  const zadnji = par.godine.length - 1;
  await expect(tabovi.nth(zadnji)).toHaveAttribute('aria-selected', 'true');
  await expect(tabovi.nth(zadnji)).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await expect(tabovi.nth(0)).toHaveAttribute('aria-selected', 'true');
  await expect(tabovi.nth(0)).toBeFocused();

  await page.keyboard.press('ArrowLeft');
  await expect(tabovi.nth(zadnji)).toHaveAttribute('aria-selected', 'true');
  await expect(tabovi.nth(zadnji)).toBeFocused();

  await page.keyboard.press('Home');
  await expect(tabovi.nth(0)).toHaveAttribute('aria-selected', 'true');
  await expect(tabovi.nth(0)).toBeFocused();
});
