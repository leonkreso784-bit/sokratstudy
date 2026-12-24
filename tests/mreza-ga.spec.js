// @ts-check
// ===== MREŽA M3 — nadimak NE ide u analitiku (GA4 uz dan pristanak) =====
// Javni profil `#/u/<nadimak>` nosi nadimak u adresi i (uz `@nadimak`) u naslovu kartice. GA4 iz
// `gtag('config')` i iz praćenja povijesti šalje `dl` (page_location) i `dt` (page_title), pa bi nadimak
// bez zaštite otišao u Googleovu analitiku. Ovaj spec gleda SVAKI zahtjev prema `/g/collect` (i URL i tijelo)
// i tvrdi da nijedan ne nosi nadimak. Zahtjevi se HVATAJU i odgovaraju lokalno (204) — test ne šalje
// ništa u pravo GA svojstvo. Skripta `gtag/js` se učitava s Googlea (samo čitanje).
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const NADIMAK = 'tajni_nadimak_42';

async function pripremi(page) {
  const ga = [];
  await page.route(/\/g\/collect/, (route) => {
    const r = route.request();
    ga.push(decodeURIComponent(r.url()) + '\n' + decodeURIComponent(r.postData() || ''));
    return route.fulfill({ status: 204, body: '' });
  });
  await page.route(PROJEKT + '/**', (route) => {
    const u = new URL(route.request().url());
    if (u.pathname === '/rest/v1/rpc/profil_javni') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        nadimak: NADIMAK, privatan: false, moj: false, ime: 'Ana', opis: 'Opis', ukupno: 0, korisno: 0, od: 0, objave: [] }) });
    }
    return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
  });
  await page.addInitScript((p) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'granted');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
    } catch (e) { /* privatni način */ }
  }, PROJEKT);
  return ga;
}

/** GA skuplja događaje u paket (~1 s) i šalje ga i pri skrivanju stranice → izazovi slanje i pričekaj. */
async function isprazni(page, ga) {
  await page.waitForTimeout(2500);
  await page.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(800);
  return ga;
}

test.describe('nadimak u analitici', () => {
  test('hladan dolazak na #/u/<nadimak>: nijedan GA zahtjev ne nosi nadimak, a pregled stranice JEST poslan', async ({ page }) => {
    const ga = await pripremi(page);
    await page.goto('/#/u/' + NADIMAK);
    await expect(page.locator('#korisnik-page h1')).toContainText(NADIMAK);
    await isprazni(page, ga);
    expect(ga.length, 'GA mora poslati barem jedan zahtjev (inače mjera ne mjeri ništa)').toBeGreaterThan(0);
    expect(ga.filter((z) => /en=page_view/.test(z)).length, 'pregled stranice mora otići').toBeGreaterThan(0);
    expect(ga.filter((z) => z.toLowerCase().includes(NADIMAK))).toEqual([]);
  });

  test('ulaz kroz ruter (navigateTo) s naslovnice: nadimak ne ide ni u dl ni u dt', async ({ page }) => {
    const ga = await pripremi(page);
    await page.goto('/');
    await page.waitForFunction(() => window.navigateTo && window.SokratLoad);
    await page.waitForTimeout(1500);
    await page.evaluate((n) => navigateTo('korisnik', { nadimak: n }), NADIMAK);
    await expect(page.locator('#korisnik-page h1')).toContainText(NADIMAK);
    await isprazni(page, ga);
    expect(ga.length).toBeGreaterThan(0);
    expect(ga.filter((z) => z.toLowerCase().includes(NADIMAK))).toEqual([]);
  });
});
