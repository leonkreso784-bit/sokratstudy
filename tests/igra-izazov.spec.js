// IGRA faza 3 — DNEVNI IZAZOV kroz preglednik, kao GOST, spojen na STAGING (plan/IGRA.md §2 faza 3).
//
// Mjeri ono što REST-brana (`npm run test:igra-izazov`) ne vidi: da sučelje stvarno vodi igru preko
// servera — pitanje stiže s RPC-a, šalje se TEKST odgovora, presuda/km/životi na ekranu su ONI koje
// vrati server, a na kraju gost vidi „bio bi N." i put do prijave. Točan odgovor se traži u gradivu
// (isti izvor), ne pogađa se.
//
// ⚠️ PIŠE u staging (gostov run se briše sam na kraju igre). Bez STAGING_* se preskače.
const { test, expect } = require('@playwright/test');

const URL = process.env.STAGING_SUPABASE_URL;
const KLJUC = process.env.STAGING_SUPABASE_ANON;

test.use({ reducedMotion: 'reduce' });

/** Točan odgovor (tekst) za pitanje s ploče — iz gradiva predmeta koje je stranica učitala. */
async function tocanTekst(page, sid) {
  return page.evaluate(async (s) => {
    const tekst = document.querySelector('.igra-pitanje').getAttribute('data-izvor') || document.querySelector('.igra-pitanje').textContent;
    for (const l of SokratCatalog.getSubject(s).lessons || []) {
      const d = await Promise.resolve(window.SokratContent.loadLesson(s, l.id)).catch(() => null);
      if (!d) continue;
      for (const kat of Object.keys(d)) {
        const q = ((d[kat] && d[kat].quiz) || []).find((x) => x && x.question === tekst);
        if (q) return String(q.options[q.correct]);
      }
    }
    return null;
  }, sid);
}

test('igra (gost, staging): dnevni izazov vodi server — presuda, km, životi i „bio bi N."', async ({ page }) => {
  test.skip(!URL || !KLJUC || !URL.includes('czljmvigkgiajzjxtndq'), 'nema STAGING_* — test piše u bazu i smije samo na staging');
  test.setTimeout(90000);
  await page.addInitScript((o) => {
    try {
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify(o));
    } catch (e) {}
  }, { url: URL, publishableKey: KLJUC });

  const start = page.waitForResponse((r) => r.url().includes('/rpc/game_start_run'), { timeout: 30000 });
  await page.goto('/#/igra/te2');
  const s = await (await start).json();
  expect(s.gost, 'gost otvara izazov').toBe(true);
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });

  // 1) točan odgovor: presuda i km su serverovi
  const tocan = await tocanTekst(page, 'te2');
  expect(tocan, 'pitanje s ploče postoji u gradivu').not.toBeNull();
  const [zahtjev, odgovor] = await Promise.all([
    page.waitForRequest((r) => r.url().includes('/rpc/game_answer')),
    page.waitForResponse((r) => r.url().includes('/rpc/game_answer')),
    page.locator('.igra-opcija[data-tekst="' + tocan.replace(/"/g, '\\"') + '"]').click(),
  ]);
  expect(JSON.parse(zahtjev.postData()).p_odgovor, 'šalje se TEKST').toBe(tocan);
  const d = await odgovor.json();
  expect(d.tocno).toBe(true);
  await expect(page.locator('.igra-ploca.je-tocno .igra-presuda')).toContainText('+' + d.km_dobio + ' km');
  await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
  await expect(page.locator('.igra-mjesto-km')).toHaveText(new RegExp('^' + d.km + ' km'));

  // 2) tri kriva → kraj, gost vidi „bio bi N." i put do prijave
  for (let k = 1; k <= 3; k++) {
    await page.locator('.igra-ploca .igra-gumb').click();
    await expect(page.locator('.igra-opcija').first()).toBeVisible();
    const t = await tocanTekst(page, 'te2');
    const [o] = await Promise.all([
      page.waitForResponse((r) => r.url().includes('/rpc/game_answer')),
      page.locator('.igra-opcija:not([data-tekst="' + t.replace(/"/g, '\\"') + '"])').first().click(),
    ]);
    const odg = await o.json();
    expect(odg.tocno).toBe(false);
    expect(odg.zivoti).toBe(3 - k);
    await expect(page.locator('.igra-ploca.je-krivo')).toBeVisible();
    await expect(page.locator('.igra-zivot:not(.je-izgubljen)')).toHaveCount(3 - k);
  }
  await page.locator('.igra-ploca .igra-gumb').click();
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();
  await expect(page.locator('.igra-mjesto-dana-tekst')).toHaveText(/\d+\D+\d+/);
  await expect(page.locator('.igra-mjesto-dana .igra-gumb')).toBeVisible();
});

test('igra (gost, staging): ljestvica predmeta — kartice, redovi iz baze, gost nema svoj red', async ({ page }) => {
  test.skip(!URL || !KLJUC || !URL.includes('czljmvigkgiajzjxtndq'), 'nema STAGING_*');
  await page.addInitScript((o) => {
    try {
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify(o));
    } catch (e) {}
  }, { url: URL, publishableKey: KLJUC });
  // „sve": staging ima izazove test-admina (npm run test:igra-izazov), pa redova MORA biti
  const odg = page.waitForResponse((r) => r.url().includes('/rpc/game_leaderboard'), { timeout: 30000 });
  await page.goto('/#/igra/te2/ljestvica');
  await odg;
  await expect(page.locator('.igra-ljestvica [role="tab"]')).toHaveCount(3);
  const [sve] = await Promise.all([
    page.waitForResponse((r) => r.url().includes('/rpc/game_leaderboard')),
    page.locator('.igra-ljestvica [data-razdoblje="sve"]').click(),
  ]);
  const d = await sve.json();
  expect(d.redovi.length, 'staging ima rezultate „svih vremena"').toBeGreaterThan(0);
  await expect(page.locator('.igra-lj-red')).toHaveCount(d.redovi.length);
  await expect(page.locator('.igra-lj-red').first().locator('.igra-lj-km')).toHaveText(d.redovi[0].km + ' km');
  await expect(page.locator('.igra-lj-red.je-ja')).toHaveCount(0);           // gost nema svoj red
  await expect(page.locator('.igra-lj-napomena')).toBeVisible();              // …ali vidi kako ući
  await expect(page.locator('.igra-ljestvica [data-razdoblje="sve"]')).toHaveAttribute('aria-selected', 'true');
});
