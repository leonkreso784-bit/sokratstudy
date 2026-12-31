// NAVIGACIJA — BUG-063 (jedan dodir, jedno prebacivanje) i BUG-064 (što korisnik odabere DOK se lekcija učitava). Grana mreže ima ovu datoteku širu; pri spajanju vrijedi njezina.
const { test, expect } = require('@playwright/test');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'ponašanje ne ovisi o širini → vrti se jednom');
});

const KARTICE = '#landingSubjects .landing-subject-card:not(.landing-subject-card--make)';

async function naslovnica(page) {
  await page.goto('/');
  await expect(page.locator(KARTICE).first()).toBeAttached();
}

async function otvoriLekciju(page, predmet) {
  await page.evaluate((s) => window.navigateTo('study', { subject: s, lesson: SokratCatalog.getSubject(s).lessons[0].id }), predmet);
  // ⚠️ `#home.active` NIJE dokaz: klasa stoji već u markupu. Dodir prije kraja učitavanja poništi završni
  // `switchSection('home')` iz `initStudyPage`, pa bi test pod opterećenjem padao iz utrke.
  await page.waitForFunction(() => ucitanaLekcija !== null, null, { timeout: 20000 });
}

test('BUG-063: jedan dodir donjeg taba = jedno prebacivanje, i nakon više otvorenih lekcija', async ({ page }) => {
  await naslovnica(page);
  for (const predmet of ['geography', 'accounting', 'geography']) {
    await page.evaluate(() => window.navigateTo('landing'));
    await otvoriLekciju(page, predmet);
  }
  await page.evaluate(() => {
    window.__ucenje = [];
    window.SokratMetrika = { dogadaj: (ime, p) => { if (ime === 'ucenje') window.__ucenje.push(p.nacin); } };
  });
  await page.locator('.study-mobile-nav .mobile-nav-btn[data-section="learn"]').click();
  await page.locator('.study-mobile-nav .mobile-nav-btn[data-section="quiz"]').click();
  expect(await page.evaluate(() => window.__ucenje)).toEqual(['learn', 'quiz']);
});

// ── BUG-064: dodir taba DOK se lekcija učitava ──────────────────────────────────────────────────
// Kašnjenje zadnje skripte paketa `study` drži `initStudyPage` u čekanju dovoljno dugo da dodir stigne prije kraja.
async function lekcijaKojaKasni(page, sekcija) {
  const greske = [];
  page.on('pageerror', (e) => greske.push(e.message));
  let pusti;
  const cekaj = new Promise((r) => { pusti = r; });
  await page.route('**/js/progress.js*', async (r) => { await cekaj; await r.continue(); });
  await naslovnica(page);
  await page.evaluate((s) => {
    window.__ucenje = [];
    window.SokratMetrika = { dogadaj: (ime, p) => { if (ime === 'ucenje') window.__ucenje.push(p.nacin); } };
    window.navigateTo('study', { subject: 'geography', lesson: SokratCatalog.getSubject('geography').lessons[0].id, section: s });
  }, sekcija);
  await expect(page.locator('#studyLoading')).toBeVisible();
  return { greske, pusti };
}
const donjiTab = (page, s) => page.locator('.study-mobile-nav .mobile-nav-btn[data-section="' + s + '"]');
const gotova = (page) => page.waitForFunction(() => ucitanaLekcija !== null, null, { timeout: 20000 });

test('BUG-064: tab dodirnut tijekom učitavanja ostaje, pun je i broji se jednom', async ({ page }) => {
  const { greske, pusti } = await lekcijaKojaKasni(page);
  await donjiTab(page, 'flashcards').click();
  await expect(page.locator('#flashcards')).toHaveClass(/active/);      // odziv odmah, ne tek na kraju
  expect(await page.evaluate(() => ucitanaLekcija), 'lekcija je stigla prije dodira — test ne mjeri ništa').toBeNull();
  pusti();
  await gotova(page);

  await expect(page.locator('#flashcards')).toHaveClass(/active/);
  await expect(donjiTab(page, 'flashcards')).toHaveClass(/active/);
  await expect(page).toHaveURL(/\/flashcards$/);
  expect(await page.evaluate(() => AppState.cards.deck.length)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.__ucenje)).toEqual(['flashcards']);
  expect(greske).toEqual([]);

  await page.goBack();                                                    // jedan „natrag" = početna lekcije
  await expect(page.locator('#home')).toHaveClass(/active/);
  await expect(page.locator('#study-page')).toHaveClass(/active/);
});

test('BUG-064: na adresi moda dodir početne tijekom učitavanja vodi na početnu, a bez dodira ostaje mod', async ({ page }) => {
  const { greske, pusti } = await lekcijaKojaKasni(page, 'quiz');
  await donjiTab(page, 'home').click();
  pusti();
  await gotova(page);
  await expect(page.locator('#home')).toHaveClass(/active/);

  await page.evaluate(() => window.navigateTo('study', { subject: 'geography', lesson: SokratCatalog.getSubject('geography').lessons[0].id, section: 'quiz' }));
  await gotova(page);
  await expect(page.locator('#quiz')).toHaveClass(/active/);
  expect(greske).toEqual([]);
});

test('BUG-064: odlazak s lekcije tijekom učitavanja — zakašnjeli kraj ne dira novu stranicu', async ({ page }) => {
  const { greske, pusti } = await lekcijaKojaKasni(page);
  await page.evaluate(() => window.navigateTo('browse'));
  pusti();
  await page.waitForFunction(() => typeof renderProgressPage === 'function' && document.getElementById('studyLoading').hidden);
  await page.waitForTimeout(300);
  await expect(page.locator('#browse-page')).toHaveClass(/active/);
  await expect(page).toHaveURL(/#\/subjects$/);
  expect(await page.evaluate(() => window.__ucenje), 'učenje se broji onome tko je otišao').toEqual([]);
  expect(greske).toEqual([]);
});

test('BUG-064: druga lekcija otvorena dok se prva učitava — zakašnjela prva ne upiše svoj sadržaj', async ({ page }) => {
  await naslovnica(page);
  await otvoriLekciju(page, 'geography');                                  // paket `study` je tu, ostaje samo sadržaj
  const [prva, druga] = await page.evaluate(() => {
    const pravi = SokratContent.loadLesson.bind(SokratContent);
    window.__prvaGotova = false;
    SokratContent.loadLesson = async (s, l) => {
      const d = await pravi(s, l);
      if (s === 'geography') { await new Promise((r) => { window.__pustiPrvu = r; }); setTimeout(() => { window.__prvaGotova = true; }, 0); }
      return d;
    };
    const lekcija = (s) => SokratCatalog.getSubject(s).lessons;
    window.navigateTo('study', { subject: 'geography', lesson: lekcija('geography')[0].id });
    return [lekcija('geography')[0].name, lekcija('accounting')[1].name];
  });
  expect(prva, 'nazivi se ne razlikuju — naslov ne bi ništa dokazao').not.toBe(druga);
  await page.waitForFunction(() => typeof window.__pustiPrvu === 'function');

  await page.evaluate(() => window.navigateTo('study', { subject: 'accounting', lesson: SokratCatalog.getSubject('accounting').lessons[1].id, section: 'quiz' }));
  await gotova(page);
  const stanje = () => page.evaluate(() => ({ kategorije: Object.keys(AppState.nav.data), naslov: document.getElementById('currentLessonTitle').textContent,
    mod: document.querySelector('.study-page .section.active').id, adresa: location.hash }));
  const prije = await stanje();
  expect(prije.naslov).toBe(druga);
  await page.evaluate(() => window.__pustiPrvu());
  await page.waitForFunction(() => window.__prvaGotova);
  expect(await stanje()).toEqual(prije);
});
