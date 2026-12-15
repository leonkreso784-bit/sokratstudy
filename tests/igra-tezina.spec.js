// IGRA faza 2 „PRAVA TEŽINA" — preglednik kao GOST, spojen na STAGING (plan/IGRA.md §2 faza 2).
//
// Mjeri ono što REST-brana (`npm run test:igra-tezina`) ne vidi: da igra u pregledniku stvarno
// pošalje odgovor u bazu, da pošalje TEKST odabranog odgovora (ne indeks iz izmiješanog reda), i da
// se presuda baze slaže s presudom na ekranu. Igra pritom ne smije čekati bazu ni pasti bez nje.
//
// ⚠️ PIŠE u staging (anonimni odgovor, briše se sam za 24 h). Bez STAGING_* u okolini se preskače —
// nikad ne gađa produkciju: prekidač `sokrat-supabase-override` usmjeri klijent na staging.
const { test, expect } = require('@playwright/test');

const URL = process.env.STAGING_SUPABASE_URL;
const KLJUC = process.env.STAGING_SUPABASE_ANON;

test.use({ reducedMotion: 'reduce' });

test('igra (gost, staging): odgovor ide u bazu, a baza presudi isto što i ekran', async ({ page }) => {
  test.skip(!URL || !KLJUC || !URL.includes('czljmvigkgiajzjxtndq'), 'nema STAGING_* — test piše u bazu i smije samo na staging');
  test.setTimeout(60000);
  // mjeri VJEŽBU (faza 2 upis): izazov (faza 3) se ne otvara, pa igra radi lokalno
  await page.route(/\/rest\/v1\/rpc\/game_start_run/, (r) => r.abort());
  await page.addInitScript((o) => {
    try {
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify(o));
    } catch (e) {}
  }, { url: URL, publishableKey: KLJUC });

  const tezina = page.waitForRequest((r) => r.url().includes('/rest/v1/rpc/game_tezina'), { timeout: 30000 });
  await page.goto('/#/igra/te2');
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  expect((await tezina).url(), 'igra pita bazu za izmjerenu težinu').toContain(URL.replace(/\/$/, ''));

  const odabrani = page.locator('.igra-opcija').first();
  const tekst = (await odabrani.textContent()).trim();
  const pitanje = await page.locator('.igra-pitanje').textContent();   // prije klika: ploča se poslije zamijeni
  const [zahtjev, odgovor] = await Promise.all([
    page.waitForRequest((r) => r.url().includes('/rest/v1/rpc/game_record_answer')),
    page.waitForResponse((r) => r.url().includes('/rest/v1/rpc/game_record_answer')),
    odabrani.click(),
  ]);
  const poslano = JSON.parse(zahtjev.postData());
  expect(poslano.p_subject).toBe('te2');
  expect(poslano.p_pitanje).toBe(pitanje);
  expect(poslano.p_odgovor, 'šalje se TEKST odgovora, ne indeks').toBe(tekst);
  expect(odgovor.status()).toBe(200);
  const baza = await odgovor.json();

  await expect(page.locator('.igra-ploca.je-tocno, .igra-ploca.je-krivo')).toBeVisible();
  const ekranTocno = await page.locator('.igra-ploca.je-tocno').count() === 1;
  expect(baza.tocno, 'presuda baze == presuda ekrana').toBe(ekranTocno);
});
