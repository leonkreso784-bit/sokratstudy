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

  // ── 1) izbor predmeta: KLIK na predmet iz popisa (prvi koji ima dovoljno pitanja) ──────────
  await expect(page.locator('.igra-predmet').first()).toBeVisible({ timeout: 20000 });
  const n = await page.locator('.igra-predmet').count();
  let sid = null;
  for (let i = 0; i < Math.min(n, 6) && !sid; i++) {
    const link = page.locator('.igra-predmet').nth(i);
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
test('igra: ulaz s naslovnice vodi na izbor predmeta', async ({ page }) => {
  await bezBazeIgre(page);
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); } catch (e) {} });
  await page.goto('/');
  const ulaz = page.locator('#landing-page #landingIgra');
  await expect(ulaz).toBeVisible();
  await expect(ulaz.locator('.hero-igra-t')).not.toBeEmpty();
  await ulaz.click();
  await expect(page).toHaveURL(/#\/igra$/);
  await expect(page.locator('#igra-page.active .igra-predmet').first()).toBeVisible({ timeout: 20000 });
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
