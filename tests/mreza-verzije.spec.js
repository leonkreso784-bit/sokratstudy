// Zajednice su ODVOJENE po jeziku gradiva i vode jedna na drugu (Leon, 27.12.2026.). Parovi se čitaju IZ kataloga
// (`verzijaOd`). ⚠️ NIŠTA NE IDE NA PRAVU BAZU: svi zahtjevi prema Supabaseu su prekinuti.
const { test, expect } = require('@playwright/test');
const { SokratCatalog: K } = require('../data/catalog.js');

const jezik = { hr: 'Na hrvatskom', en: 'Na engleskom' };
const smjer = (s) => K.getProgram(K.placementsOf(s)[0].program).name;
const svi = K.all().map((s) => ({ s, druge: K.verzijeNaDrugomJeziku(s) }));
const hrv = svi.find((x) => x.s.verzijaOd), dvije = svi.find((x) => x.druge.length === 2), bez = svi.find((x) => !x.druge.length);

async function otvori(page, put) {
  const greske = [];
  page.on('pageerror', (e) => greske.push(e.message));
  await page.route('**/*.supabase.co/**', (r) => r.abort());
  await page.addInitScript(() => { localStorage.setItem('sokrat-ui-lang', 'hr'); localStorage.setItem('sokrat-cookie-consent', 'denied'); });
  await page.goto('/#/zajednica/' + put);
  return greske;
}
const h1 = (page) => page.locator('#zajednicaRoot .mreza-glava h1');
const veze = (page) => page.locator('#zajednicaRoot .mreza-verzija');

test('hrvatska zajednica vodi na englesku i natrag', async ({ page }) => {
  const en = hrv.druge[0];
  const greske = await otvori(page, hrv.s.id);
  await expect(h1(page)).toHaveText(hrv.s.name);
  await expect(veze(page)).toHaveText([`${jezik.en}: ${en.name}`]);
  expect((await veze(page).boundingBox()).height).toBeGreaterThanOrEqual(44);
  await veze(page).click();
  await expect(page).toHaveURL(new RegExp('#/zajednica/' + en.id + '$'));
  await expect(h1(page)).toHaveText(en.name);
  await page.goBack();
  await expect(h1(page)).toHaveText(hrv.s.name);
  expect(greske).toEqual([]);
});

test('dvije hrvatske verzije razlikuju se smjerom, i u raspravi', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const ocekuj = dvije.druge.map((d) => `${jezik.hr}: ${d.name} (${smjer(d)})`);
  const greske = await otvori(page, dvije.s.id + '/rasprava');
  await expect(veze(page)).toHaveText(ocekuj);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  expect(greske).toEqual([]);
});

test('predmet bez druge verzije nema poveznice', async ({ page }) => {
  await otvori(page, bez.s.id);
  await expect(h1(page)).toHaveText(bez.s.name);
  await expect(veze(page)).toHaveCount(0);
});

test('katalog: poveznica je uzajamna i uvijek na drugom jeziku', () => {
  expect(svi.filter((x) => x.druge.length).length).toBeGreaterThan(30);
  for (const { s, druge } of svi) for (const d of druge) {
    expect(K.uiLangOf(d), s.id).not.toBe(K.uiLangOf(s));
    expect(K.verzijeNaDrugomJeziku(d).map((x) => x.id), d.id).toContain(s.id);
  }
});
