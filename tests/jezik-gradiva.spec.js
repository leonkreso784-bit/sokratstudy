// Oznaka jezika GRADIVA (obećana korisnici 4.12.2026.): isti program postoji na dva jezika, a prekidač mijenja samo
// sučelje. Očekivanje se čita IZ kataloga; ništa se ne nabraja rukom.
const { test, expect } = require('@playwright/test');
const { SokratCatalog: K } = require('../data/catalog.js');

const TEKST = { hr: { hr: 'Na hrvatskom', en: 'Na engleskom' }, en: { hr: 'In Croatian', en: 'In English' } };
const programi = K.faculties().flatMap((f) => K.programsOf(f.id).map((p) => ({ f: f.id, p })));
const prvi = (lang) => { const x = programi.find((y) => y.p.lang === lang); const god = K.yearsOf(x.p.id)[0]; return { f: x.f, p: x.p, god, s: K.subjectsOf(x.p.id, god)[0] }; };

async function otvori(page, sucelje) {
  const greske = [];
  page.on('pageerror', (e) => greske.push(e.message));
  await page.route('**/*.supabase.co/**', (r) => r.abort());
  await page.addInitScript((l) => { localStorage.setItem('sokrat-ui-lang', l); localStorage.setItem('sokrat-cookie-consent', 'denied'); }, sucelje);
  await page.goto('/');
  await page.waitForFunction(() => typeof enterBrowse === 'function' && document.querySelector('[data-landing-subject]'));
  return greske;
}

for (const sucelje of ['hr', 'en']) {
  test(`sučelje ${sucelje}: jezik gradiva piše na početnoj, programu, predmetu i u zajednici`, async ({ page }) => {
    const greske = await otvori(page, sucelje);
    for (const lang of ['hr', 'en']) {
      const { f, p, god, s } = prvi(lang), ocekuj = TEKST[sucelje][lang], drugi = TEKST[sucelje][lang === 'hr' ? 'en' : 'hr'];
      const jeste = async (l) => { await expect(l).toContainText(ocekuj); await expect(l).not.toContainText(drugi); };
      await page.evaluate(() => { location.hash = '#/'; });
      await jeste(page.locator(`[data-landing-subject="${s.id}"]`).first());
      await page.evaluate(() => enterBrowse());
      await page.locator(`.browse-card[data-browse="faculty"][data-id="${f}"]`).click();
      await jeste(page.locator(`.browse-card[data-browse="program"][data-id="${p.id}"]`));
      await page.locator(`.browse-card[data-browse="program"][data-id="${p.id}"]`).click();
      await page.locator(`.browse-card[data-browse="year"][data-id="${god}"]`).click();
      await jeste(page.locator(`.browse-card[data-browse="subject"][data-id="${s.id}"]`));
      await page.evaluate((id) => { location.hash = '#/zajednica/' + id; }, s.id);
      await expect(page.locator('#zajednicaRoot .mreza-glava h1')).toHaveText(s.name);
      await jeste(page.locator('#zajednicaRoot .mreza-glava .profile-meta'));   // ispod stoji i poveznica na drugi jezik
    }
    expect(greske).toEqual([]);
  });
}

test('svaka kartica predmeta na početnoj nosi jezik svog programa', async ({ page }) => {
  await otvori(page, 'hr');
  const kartice = await page.$$eval('[data-landing-subject]', (l) => l.map((e) => [e.dataset.landingSubject, e.textContent]));
  expect(kartice.length).toBeGreaterThan(50);
  for (const [id, tekst] of kartice) expect(tekst, id).toContain(TEKST.hr[K.uiLangOf(K.getSubject(id))]);
});
