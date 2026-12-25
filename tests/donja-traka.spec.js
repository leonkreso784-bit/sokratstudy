// WIDGETI 3 (ADR-053): donja traka s četiri odredišta na telefonu.
const { test, expect } = require('@playwright/test');
const { pripremi } = require('./helpers/mreza-lazni');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec sam postavlja širine — vrti se jednom');
});

const ODREDISTA = ['pocetna', 'browse', 'materials', 'profile'];
const traka = (page) => page.locator('#donjaTraka');
const trenutno = (page) => page.locator('#donjaTraka [aria-current="page"]').evaluateAll((a) => a.map((x) => x.getAttribute('data-traka')));

async function spreman(page, consent = 'denied') {
  if (consent) await page.addInitScript((c) => { try { localStorage.setItem('sokrat-cookie-consent', c); } catch (e) { /* */ } }, consent);
  await page.route(/\/rest\/v1\/rpc\//, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"stavke":[],"ukupno":0}' }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.waitForFunction(() => document.querySelectorAll('#landingSubjects .landing-subject-card').length > 0);
}

test('četiri odredišta; aria-current prati rutu', async ({ page }) => {
  await spreman(page);
  await expect(traka(page)).toBeVisible();
  expect(await page.locator('#donjaTraka [data-traka]').evaluateAll((a) => a.map((x) => x.getAttribute('data-traka')))).toEqual(ODREDISTA);
  expect(await trenutno(page)).toEqual([]);   // naslovnica nije nijedno odredište
  for (const [klik, ruta, stranica] of [['pocetna', '#/pocetna', 'pocetna'], ['browse', '#/subjects', 'browse'], ['materials', '#/materials', 'materials']]) {
    await traka(page).locator('[data-traka="' + klik + '"]').click();
    await expect(page.locator('#' + stranica + '-page')).toHaveClass(/active/);
    expect(new URL(page.url()).hash).toBe(ruta);
    expect(await trenutno(page)).toEqual([klik]);
  }
  await page.evaluate(() => navigateTo('lessons', { subject: 'te2' }));
  expect(await trenutno(page)).toEqual(['browse']);
  await page.evaluate(() => navigateTo('profile'));
  expect(await trenutno(page)).toEqual(['profile']);
  await page.evaluate(() => navigateTo('about'));
  expect(await trenutno(page)).toEqual([]);
  await page.goBack();
  await expect(page.locator('#materials-page')).not.toHaveClass(/active/);
});

test('gost: „Profil" otvara prijavu kao gumb u traci', async ({ page }) => {
  await spreman(page);
  try { await page.locator('#authNavBtn').waitFor({ state: 'visible', timeout: 15000 }); }
  catch (e) { test.skip(true, 'supabase-js CDN nedostupan — prijava se gasi po dizajnu'); }
  await expect(page.locator('#authNavBtn')).toBeVisible();   // gostu gornji gumb prijave ostaje i na telefonu
  await traka(page).locator('[data-traka="profile"]').click();
  await expect(page.locator('#authModal')).toBeVisible();
  await expect(traka(page)).toBeHidden();   // modal otvoren → traka se miče
});

test('prijavljen: gornji avatar je skriven na telefonu, „Profil" dolje vodi na profil; od 768 px je gore', async ({ page }) => {
  await pripremi(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('#authNavBtn')).toHaveClass(/is-signed-in/);
  await expect(page.locator('#authNavBtn')).toBeHidden();
  await traka(page).locator('[data-traka="profile"]').click();
  await expect(page.locator('#profile-page')).toHaveClass(/active/);
  expect(await trenutno(page)).toEqual(['profile']);
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(page.locator('#authNavBtn')).toBeVisible();
});

test('skrivena na učenju, u školi, dok se tipka i na širokom ekranu', async ({ page }) => {
  await spreman(page);
  await page.locator('#catalogSearch').focus();
  await expect(traka(page)).toBeHidden();
  await page.locator('#catalogSearch').blur();
  await expect(traka(page)).toBeVisible();   // povratak kasni ~0,4 s, da ne uhvati dodir koji je maknuo fokus
  await page.evaluate(() => navigateTo('study', { subject: 'te2', lesson: SokratCatalog.getSubject('te2').lessons[0].id }));
  await expect(page.locator('#study-page')).toHaveClass(/active/);
  await expect(traka(page)).toBeHidden();
  await expect(page.locator('.study-mobile-nav')).toBeVisible();
  await page.evaluate(() => navigateTo('skola', {}));
  await expect(traka(page)).toBeHidden();
  await page.evaluate(() => navigateTo('landing'));
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(traka(page)).toBeHidden();
  await expect(page.locator('#topbarMaterials')).toBeVisible();
  await expect(page.locator('#topbarCommunity')).toBeVisible();
});

test('320 / 393 / 430: mete ≥ 44 px, ništa je ne prekriva, sadržaj nije ispod nje, bez vodoravnog skrola', async ({ page }) => {
  // Mjeri se MIRNO stanje: ulaz ekrana (`css/sjaj.css`) kratko drži kartice 34 px niže.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await spreman(page);
  for (const w of [320, 393, 430]) {
    await page.setViewportSize({ width: w, height: 800 });
    for (const jezik of ['en', 'hr', 'de', 'it']) {
      await page.evaluate((l) => window.setUiLang(l, true), jezik);
      for (const stranica of ['landing', 'pocetna', 'browse', 'materials']) {
        await page.evaluate((s) => { navigateTo(s); }, stranica);
        const gdje = w + ' ' + jezik + ' ' + stranica;
        await expect(traka(page)).toBeVisible();
        const nalaz = await page.evaluate(() => {
          document.documentElement.style.scrollBehavior = 'auto';
          window.scrollTo(0, document.documentElement.scrollHeight);
          const out = { prelijev: document.documentElement.scrollWidth > window.innerWidth + 1, male: [], prekrivene: [], ispod: [] };
          const vrh = document.querySelector('.donja-traka__kapsula').getBoundingClientRect().top;
          document.querySelectorAll('#donjaTraka [data-traka]').forEach((a) => {
            const r = a.getBoundingClientRect();
            if (r.width < 44 || r.height < 44) out.male.push(a.dataset.traka);
            const pogodak = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            if (!a.contains(pogodak)) out.prekrivene.push(a.dataset.traka);
          });
          // najniže što se vidi na dnu dokumenta mora završiti iznad kapsule
          document.querySelectorAll('section[id$="-page"].active a, section[id$="-page"].active button, footer.footer').forEach((e) => {
            const r = e.getBoundingClientRect();
            if (r.height > 0 && r.bottom > vrh + 1 && r.top < window.innerHeight) out.ispod.push(e.className || e.tagName);
          });
          window.scrollTo(0, 0);
          return out;
        });
        expect(nalaz, gdje).toEqual({ prelijev: false, male: [], prekrivene: [], ispod: [] });
      }
    }
  }
});

test('banner privole i traka ne leže jedno preko drugog', async ({ page }) => {
  await spreman(page, null);
  for (const w of [320, 393]) {
    await page.setViewportSize({ width: w, height: 700 });
    await expect(page.locator('#cookieBanner')).toBeVisible();
    await expect.poll(async () => {
      const b = await page.locator('#cookieBanner').boundingBox();
      const t = await page.locator('.donja-traka__kapsula').boundingBox();
      return Math.round(t.y - (b.y + b.height));
    }, { message: 'banner preklapa traku @ ' + w }).toBeGreaterThanOrEqual(0);
  }
});

test('dodir na gumb dok je polje u fokusu ne upada u traku koja se vraća', async ({ page }) => {
  await spreman(page);
  await page.locator('#catalogSearch').focus();
  await expect(traka(page)).toBeHidden();
  const odmah = await page.evaluate(() => {
    document.activeElement.blur();
    return getComputedStyle(document.getElementById('donjaTraka')).visibility;
  });
  expect(odmah).toBe('hidden');
});

test('nizak telefon s bannerom privole: trake nema dok se ne odluči', async ({ page }) => {
  await spreman(page, null);
  await page.setViewportSize({ width: 320, height: 568 });
  await expect(page.locator('#cookieBanner')).toBeVisible();
  await expect(traka(page)).toBeHidden();
  await page.locator('#cookieBanner button').last().click();
  await expect(page.locator('#cookieBanner')).toHaveCount(0);
  await expect(traka(page)).toBeVisible();
});
