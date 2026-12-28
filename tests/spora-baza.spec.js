// BUG-066: baza koja ne odgovara ne smije držati lekciju — isto gradivo postoji u datotekama.
// Rok vrijedi DO PRVOG ODGOVORA, ne do kraja preuzimanja: najveći predmet ima preko 1 MB, pa bi rok na cijeli dohvat
// na slaboj vezi prekidao preuzimanje koje uredno teče. Odgovor baze se glumi u pregledniku, da nijedan slučaj ne ovisi o mreži.
const { test, expect } = require('@playwright/test');

const PREDMET = 'sit';
const LEKCIJA = 'first-midterm';

/**
 * @param {import('@playwright/test').Page} page
 * @param {{ zaglavljeMs: number, tijeloMs?: number, status?: number }} baza
 */
async function glumiBazu(page, baza) {
  await page.addInitScript((b) => {
    const pravi = window.fetch.bind(window);
    const cekaj = (ms, signal) => new Promise((ok, ne) => {
      const s = setTimeout(ok, ms);
      if (signal) signal.addEventListener('abort', () => { clearTimeout(s); window.__prekinuto = true; ne(new DOMException('prekid', 'AbortError')); });
    });
    window.fetch = async (ulaz, init) => {
      const url = String((ulaz && ulaz.url) || ulaz);
      if (url.indexOf('/rest/v1/subject_content') === -1) return pravi(ulaz, init);
      window.__upita = (window.__upita || 0) + 1;
      // `gluhi` = mreža koja ne poštuje prekid: odgovor stigne i nakon roka.
      await cekaj(b.zaglavljeMs, b.gluhi ? null : init && init.signal);
      const tekst = JSON.stringify([{ var_name: 'sitM1', payload: { izBaze: { name: 'IZ BAZE', flashcards: [], quiz: [], fillBlanks: [] } } }]);
      const tijelo = new ReadableStream({
        async start(c) {
          c.enqueue(new TextEncoder().encode(tekst.slice(0, 10)));
          await new Promise((ok) => setTimeout(ok, b.tijeloMs || 0));
          c.enqueue(new TextEncoder().encode(tekst.slice(10)));
          c.close();
          window.__odgovorGotov = true;
        },
      });
      return new Response(tijelo, { status: b.status || 200, headers: { 'content-type': 'application/json' } });
    };
  }, baza);
  await page.goto('/');
  // Klijent mora postojati PRIJE mjerenja, inače bi se mjerilo čekanje SDK-a, a ne baze.
  await page.waitForFunction(() => window.SokratContent && typeof SokratAuth !== 'undefined' && SokratAuth.getClient());
}

const ucitaj = (page) => page.evaluate(async ({ p, l }) => {
  const t = performance.now();
  const d = await window.SokratContent.loadLesson(p, l);
  return { ms: performance.now() - t, izBaze: 'izBaze' in d, lekcija: Object.keys(d).length, upita: window.__upita };
}, { p: PREDMET, l: LEKCIJA });

test('baza ne odgovara: lekcija se otvori iz datoteka, upit se prekine', async ({ page }) => {
  await glumiBazu(page, { zaglavljeMs: 20000 });
  const r = await ucitaj(page);
  expect(r.upita, 'baza je pitana').toBeGreaterThan(0);
  expect(r.izBaze).toBe(false);
  expect(r.lekcija).toBeGreaterThan(0);
  expect(r.ms).toBeGreaterThan(2500);
  expect(r.ms).toBeLessThan(8000);
  expect(await page.evaluate(() => window.__prekinuto)).toBe(true);
});

test('zakašnjeli odgovor baze ne pregazi gradivo koje je već otvoreno', async ({ page }) => {
  await glumiBazu(page, { zaglavljeMs: 5000, gluhi: true });
  expect((await ucitaj(page)).izBaze).toBe(false);
  await page.waitForFunction(() => window.__odgovorGotov);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => 'izBaze' in window.sitM1)).toBe(false);
});

test('baza odgovori odmah, a preuzimanje traje dulje od roka: čeka se baza', async ({ page }) => {
  await glumiBazu(page, { zaglavljeMs: 50, tijeloMs: 5000 });
  const r = await ucitaj(page);
  expect(r.izBaze).toBe(true);
  expect(r.ms).toBeGreaterThan(4500);
});

test('baza vraća 503: ponavljanje ne produljuje rok', async ({ page }) => {
  await glumiBazu(page, { zaglavljeMs: 50, status: 503 });
  const r = await ucitaj(page);
  expect(r.izBaze).toBe(false);
  expect(r.lekcija).toBeGreaterThan(0);
  expect(r.ms).toBeLessThan(5000);
});
