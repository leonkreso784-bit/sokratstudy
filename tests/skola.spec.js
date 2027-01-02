// ŠKOLA › VJEŽBAJ (osnovna škola, bez računa) — CIJELI TOK kroz sučelje, kao dijete:
// Škola → 4. razred → Matematika → runda → jedan točan i jedan kriv odgovor → lekcija o grešci
// (korak po korak, „Sad ti!") → završetak runde → sažetak i „Naučeno".
//
// Zadatke ne pogađa nitko: `tests/helpers/skola.js` ih unaprijed izračuna istim motorom i istim sjemenom
// koje stranica čita iz `sessionStorage`, pa ih upiše dodirima po pravom sučelju.
// Pravila dječjeg područja (bez računa, bez poslužitelja, bez sistemske tipkovnice, mete >= 48 px) mjere se
// ovdje; raspored na 320/393/430 mjeri `tests/phone.spec.js` (ekrani `skola…`).
const { test, expect } = require('@playwright/test');
const S = require('./helpers/skola');
const { odaberiJezik } = require('./helpers/jezik');

test.beforeEach(async ({ page }) => { await S.pripremi(page); });

const KLJUC = 'sokrat-vjezbaj:os-4-matematika';
// „Dalje" sjedi gdje je bio „Provjeri": motor ga prvih 600 ms ignorira da dvostruki dodir ne preskoči povratnu informaciju.
const iza = async (page, ime) => { await page.waitForTimeout(650); await page.getByRole('button', { name: ime }).click(); };

test('škola: razred → predmet → runda: točno, krivo, lekcija o grešci, kraj runde', async ({ page }) => {
  test.setTimeout(120000);
  const zahtjevi = [];
  page.on('request', (r) => zahtjevi.push({ m: r.method(), u: r.url() }));

  // 1) naslovnica nudi Školu GOSTU (bez prijave), pa se dolazi do predmeta
  await page.goto('/');
  const ulaz = page.locator('#landingSkola');
  await expect(ulaz).toBeVisible();
  await ulaz.click();
  await expect(page).toHaveURL(/#\/skola$/);
  // Mjeri se DJEČJE PODRUČJE (privacy.html §8a), ne naslovnica: naslovnica svakom posjetitelju čita
  // anonimni agregat dnevnog izazova (`game_landing`, IGRA 3/5). Da poziv ne stigne ni zakašnjeli
  // u školu, čuva js/navigation.js (`osvjeziIgruNaslovnice`: samo dok je stranica naslovnica).
  zahtjevi.length = 0;
  await page.locator('[data-razred="4"]').click();
  await expect(page).toHaveURL(/#\/skola\/4$/);
  await page.locator('[data-predmet="matematika"]').click();
  await expect(page).toHaveURL(/#\/skola\/4\/matematika$/);
  await expect(page.locator('#skola-page h1')).toContainText('Što ćemo danas?');

  // dječje područje: nema ni prijave ni „Moji materijali" u traci, nema ni jednog polja za tipkanje
  await expect(page.locator('body')).toHaveClass(/on-skola/);
  await expect(page.locator('#authNavBtn')).toBeHidden();
  await expect(page.locator('#topbarMaterials')).toBeHidden();
  await expect(page.locator('#skola-page input, #skola-page textarea, #skola-page select')).toHaveCount(0);

  // 2) runda od 5 iz prve jedinice
  const plan = await S.planRunde(page, { jedinica: 0, n: 5 });
  await page.locator('[data-jedinica="brojevi-do-milijun"]').click();
  await expect(page.locator('.vj-pitanje')).toBeVisible();
  await expect(page.locator('.vj-brojac')).toContainText('Zadatak 1 od 5');

  // zadatak 1: točno
  await S.unesi(page, plan[0], plan[0].tocan);
  await page.getByRole('button', { name: 'Provjeri' }).click();
  await expect(page.locator('.vj-povrat.je-tocno')).toContainText('Točno!');
  await iza(page, 'Dalje');
  await expect(page.locator('.vj-brojac')).toContainText('Zadatak 2 od 5');

  // zadatak 2: krivo → „Tvoj odgovor / Točno je", nikad crveno, pa lekcija
  await S.unesi(page, plan[1], plan[1].kriv);
  await page.getByRole('button', { name: 'Provjeri' }).click();
  const povrat = page.locator('.vj-povrat.je-netocno');
  await expect(povrat).toContainText('Nije točno.');
  await expect(povrat).toContainText('Točno je:');
  const boja = await povrat.evaluate((e) => getComputedStyle(e).backgroundColor);
  const [r, g, b] = boja.match(/\d+(\.\d+)?/g).map(Number);
  expect(r > 200 && g < 90 && b < 90, 'pogreška se ne smije bojati alarmno crveno (' + boja + ')').toBe(false);

  await page.getByRole('button', { name: 'Objasni mi' }).click();
  await expect(page.locator('.vj-oznaka-koraka')).toHaveText('Tvoja greška');
  await expect(page.locator('.vj-kutija.je-moj')).toBeVisible();
  await expect(page.locator('.vj-kutija.je-tocan')).toBeVisible();
  await expect(page.locator('.vj-dijagnoza')).toBeVisible();
  // kroz korake do „Sad ti!"
  let korak = 0;
  while (!(await page.locator('.vj-pitanje').count()) && korak++ < 8) {
    await page.locator('[data-lekcija-dalje]').click();
  }
  await expect(page.locator('.vj-oznaka-koraka')).toHaveText('Sad ti!');
  const sadTi = await S.planSadTi(page, { jedinica: 0, n: 5, i: 1, odgovor: plan[1].kriv });
  await S.unesi(page, sadTi, sadTi.tocan);
  await page.getByRole('button', { name: 'Provjeri' }).click();
  await expect(page.locator('.vj-povrat.je-tocno')).toBeVisible();
  await iza(page, 'Gotovo');

  // povratak u rundu na istom zadatku, u povratnoj informaciji
  await expect(page.locator('.vj-brojac')).toContainText('Zadatak 2 od 5');
  await expect(page.locator('.vj-povrat.je-netocno')).toBeVisible();
  await iza(page, 'Dalje');

  // zadatci 3–5: točno; zadnji gumb je „Rezultat"
  for (let i = 2; i < 5; i++) {
    await S.unesi(page, plan[i], plan[i].tocan);
    await page.getByRole('button', { name: 'Provjeri' }).click();
    await expect(page.locator('.vj-povrat.je-tocno')).toBeVisible();
    await iza(page, i === 4 ? 'Rezultat' : 'Dalje');
  }

  // 3) sažetak
  await expect(page.locator('#skola-page h1')).toContainText('4 od 5');
  await expect(page.locator('.vj-greska')).toHaveCount(1);
  await expect(page.locator('.vj-greska .vj-odgovor.je-moj')).toBeVisible();
  await expect(page.locator('.vj-greska .vj-odgovor.je-tocan')).toBeVisible();
  await expect(page.locator('.vj-stanje.je-naucen')).toContainText('Naučeno');

  // napredak je na uređaju, pod vlastitim ključem
  const spremljeno = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KLJUC);
  expect(spremljeno.rounds).toHaveLength(1);
  expect(spremljeno.rounds[0]).toMatchObject({ unit: 'brojevi-do-milijun', correct: 4, total: 5 });
  expect(spremljeno.mistakes).toHaveLength(1);
  expect(spremljeno.mistakes[0].state).toBe('learned');

  await page.getByRole('button', { name: 'Početna' }).click();
  await expect(page.locator('.vj-tjedan')).toContainText('1 runda');
  await page.reload();
  await expect(page.locator('.vj-tjedan')).toContainText('1 runda');

  // 4) bez poslužitelja: ništa osim čitanja statičkih datoteka, ništa prema bazi
  const pisanje = zahtjevi.filter((z) => z.m !== 'GET' && z.m !== 'HEAD' && z.m !== 'OPTIONS');
  expect(pisanje, 'dječje područje ne smije ništa slati').toEqual([]);
  const baza = zahtjevi.filter((z) => /supabase\.co|sokrat-api|\/rest\/v1|\/rpc\//.test(z.u));
  expect(baza.map((z) => z.u), 'dječje područje ne zove bazu').toEqual([]);
});

// Teško (po rundi ~5 s), pa samo na jednom profilu: širina ne mijenja koje zadatke motor gradi.
test('škola: svaki oblik zadatka i svaka slika rješivi su dodirima', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-15Pro-393', 'zadatci su isti na svakoj širini; raspored mjeri phone.spec.js');
  test.setTimeout(240000);
  await S.udiUHub(page);
  const slucajevi = [
    [0, 'mc'], [0, 'order'], [0, 'tiles'], [0, 'pv'], [0, 'compare'], [0, 'numberLine'], [0, 'digitCards'], [0, 'placeCards'], [0, 'big'], [1, 'calc'], [2, 'compare'], [2, 'column'], [3, 'dataTable'], [3, 'bars'], [3, 'bag'], [5, 'angles'], [5, 'circle'], [5, 'triangle']
  ];
  for (const [jedinica, ima] of slucajevi) {
    const sjeme = await S.nadjiSjeme(page, { jedinica, n: 5, ima });
    expect(sjeme, 'nema runde sa „' + ima + '" u prvih 500 sjemena').not.toBeNull();
    await S.postaviSjeme(page, sjeme);
    const plan = await S.planRunde(page, { jedinica, n: 5, sjeme });
    const id = await page.evaluate(async (j) => (await import('/js/vendor/practice-engine.js')).UNITS[j].id, jedinica);
    await page.locator('[data-jedinica="' + id + '"]').click();
    for (let i = 0; i < 5; i++) {
      await expect(page.locator('.vj-brojac')).toContainText('Zadatak ' + (i + 1) + ' od 5');
      await S.unesi(page, plan[i], plan[i].tocan);
      await page.getByRole('button', { name: 'Provjeri' }).click();
      await expect(page.locator('.vj-povrat.je-tocno'), ima + ' zadatak ' + (i + 1) + ' (' + plan[i].kind + ')').toBeVisible();
      await iza(page, i === 4 ? 'Rezultat' : 'Dalje');
    }
    await expect(page.locator('#skola-page h1')).toContainText('5 od 5');
    await page.getByRole('button', { name: 'Početna' }).click();
    await page.waitForSelector('.vj-jedinica');
  }
});

test('škola: treća jedinica „Pisano zbrajanje i oduzimanje" se otvara, runda se rješava, teorija je tu', async ({ page }) => {
  test.setTimeout(120000);
  await S.udiUHub(page);
  await expect(page.locator('.vj-jedinica')).toHaveCount(5);
  await expect(page.locator('[data-jedinica="pisano-zbrajanje-oduzimanje"] .vj-jedinica-ime')).toHaveText('Pisano zbrajanje i oduzimanje');
  const sjeme = await S.nadjiSjeme(page, { jedinica: 2, n: 5, ima: 'big' });
  expect(sjeme, 'nema runde s računom u prvih 500 sjemena').not.toBeNull();
  await S.postaviSjeme(page, sjeme);
  const plan = await S.planRunde(page, { jedinica: 2, n: 5, sjeme });
  await page.locator('[data-jedinica="pisano-zbrajanje-oduzimanje"]').click();
  for (let i = 0; i < 5; i++) {
    await expect(page.locator('.vj-brojac')).toContainText('Zadatak ' + (i + 1) + ' od 5');
    await S.unesi(page, plan[i], plan[i].tocan);
    await page.getByRole('button', { name: 'Provjeri' }).click();
    await expect(page.locator('.vj-povrat.je-tocno'), 'zadatak ' + (i + 1) + ' (' + plan[i].kind + ')').toBeVisible();
    await iza(page, i === 4 ? 'Rezultat' : 'Dalje');
  }
  await expect(page.locator('#skola-page h1')).toContainText('5 od 5');
  await page.getByRole('button', { name: 'Početna' }).click();
  await page.locator('[data-teorija]').click();
  for (const tema of ['pzb', 'poo', 'veza', 'jed', 'nej']) await expect(page.locator('[data-tema="' + tema + '"]')).toBeVisible();
});

test('škola: pisano zbrajanje u stupcima — tipkanje zdesna nalijevo, točan i kriv stupac, lekcija imenuje stupac', async ({ page }) => {
  test.setTimeout(120000);
  await S.udiUHub(page);
  const sjeme = await S.nadjiSjeme(page, { jedinica: 2, n: 5, ima: 'column', prvih: 2 });
  expect(sjeme, 'nema runde kojoj su prva dva zadatka u stupcima (prvih 500 sjemena)').not.toBeNull();
  await S.postaviSjeme(page, sjeme);
  const plan = await S.planRunde(page, { jedinica: 2, n: 5, sjeme });
  await page.locator('[data-jedinica="pisano-zbrajanje-oduzimanje"]').click();

  // 1) rešetka: skupina s natpisom, fokus na jedinicama, nema sistemske tipkovnice, stane na ekran bez vodoravnog klizača
  const mreza = page.locator('.vj-pitanje .vj-stupci');
  await expect(mreza).toBeVisible();
  await expect(mreza).toHaveAttribute('role', 'group');
  await expect(mreza).toHaveAttribute('aria-label', 'Pisano računanje u stupcima');
  const w = plan[0].tocan.digits.length;
  await expect(page.locator('.vj-polje--stupac')).toHaveCount(w);
  await expect(page.locator('.vj-polje--bilj')).toHaveCount(w);
  await expect(page.locator('.vj-polje--stupac[data-i="0"]')).toHaveClass(/je-aktivno/);
  await expect(page.locator('.vj-polje--stupac[data-i="0"]')).toHaveAttribute('aria-label', 'jedinice, rezultat: prazno');
  await expect(page.locator('#skola-page input, #skola-page textarea, #skola-page [contenteditable]')).toHaveCount(0);
  const mjere = await page.evaluate(() => ({
    klizac: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    najuze: Math.min(...[...document.querySelectorAll('.vj-polje--stupac')].map((e) => e.getBoundingClientRect().width)),
  }));
  expect(mjere.klizac, 'rešetka ne smije stvoriti vodoravni klizač').toBeLessThanOrEqual(0);
  expect(mjere.najuze, 'ćelija rezultata je najmanje 36 px').toBeGreaterThanOrEqual(35.5);

  // cijelo pitanje (naslov, rešetka, cijeli brojčanik) stoji iznad ljepljive ploče bez skrolanja, i na 375 × 667 i na 320 × 568
  for (const [sirina, visina] of [[375, 667], [320, 568]]) {
    await page.setViewportSize({ width: sirina, height: visina });
    await page.evaluate(() => window.scrollTo(0, 0));
    const kutije = await page.evaluate(() => {
      const ploca = document.querySelector('.vj-ploca').getBoundingClientRect();
      return { ploca: ploca.top, vh: window.innerHeight, sy: window.scrollY,
        tipke: [...document.querySelectorAll('.vj-brojcanik .vj-tipka')].map((k) => { const r = k.getBoundingClientRect(); return { t: r.top, b: r.bottom, h: r.height }; }) };
    });
    expect(kutije.tipke).toHaveLength(11);
    for (const k of kutije.tipke) {
      expect(k.t, sirina + ': tipka ispod gornjeg ruba').toBeGreaterThanOrEqual(0);
      expect(k.b, sirina + ': tipka ispod ljepljive ploče (' + k.b + ' > ' + kutije.ploca + ')').toBeLessThanOrEqual(kutije.ploca + 0.5);
      expect(k.b, sirina + ': tipka izvan ekrana').toBeLessThanOrEqual(kutije.vh);
      expect(k.h, sirina + ': tipka niža od 44 px').toBeGreaterThanOrEqual(43.5);
    }
  }
  await page.setViewportSize({ width: 375, height: 667 });

  // 2) zadatak 1: samo brojčanik, bez dodirivanja polja; fokus sam ide ulijevo; jedna bilješka (prijenos/posudba) upisana dodirom
  const t = plan[0].tocan;
  const upisano = t.digits.filter((d) => d !== '');
  for (let p = 0; p < upisano.length; p++) {
    await expect(page.locator('.vj-polje--stupac[data-i="' + p + '"]')).toHaveClass(/je-aktivno/);
    await page.locator('.vj-brojcanik .vj-tipka', { hasText: new RegExp('^' + upisano[p] + '$') }).click();
    await expect(page.locator('.vj-polje--stupac[data-i="' + p + '"]')).toHaveText(upisano[p]);
  }
  const bilj = t.carries.findIndex((c) => c !== '');
  if (bilj >= 0) {
    await page.locator('.vj-polje--bilj[data-i="' + (w + bilj) + '"]').click();
    await expect(page.locator('.vj-polje--bilj[data-i="' + (w + bilj) + '"]')).toHaveClass(/je-aktivno/);
    await page.locator('.vj-brojcanik .vj-tipka', { hasText: new RegExp('^' + t.carries[bilj] + '$') }).click();
    await expect(page.locator('.vj-polje--bilj[data-i="' + (w + bilj) + '"]')).toHaveText(t.carries[bilj]);
    await expect(page.locator('.vj-polje--stupac[data-i="' + bilj + '"]')).toHaveClass(/je-aktivno/);   // fokus se vraća na znamenku ispod bilješke
  }
  await page.getByRole('button', { name: 'Provjeri' }).click();
  await expect(page.locator('.vj-povrat.je-tocno')).toContainText('Točno!');
  await expect(page.locator('.vj-polje--stupac.je-tocno')).toHaveCount(w);
  await expect(page.locator('.vj-polje--stupac.je-krivo')).toHaveCount(0);
  await iza(page, 'Dalje');

  // 3) tipkovnica na računalu: strelica gore ide u bilješku, ⌫ briše, Delete isto, znamenke upisuju
  await expect(page.locator('.vj-brojac')).toContainText('Zadatak 2 od 5');
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('.vj-polje--bilj[data-i="' + (plan[1].tocan.digits.length) + '"]')).toHaveClass(/je-aktivno/);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.vj-polje--stupac[data-i="1"]')).toHaveClass(/je-aktivno/);
  await page.keyboard.press('7');
  await expect(page.locator('.vj-polje--stupac[data-i="1"]')).toHaveText('7');
  await page.keyboard.press('Backspace');
  await expect(page.locator('.vj-polje--stupac[data-i="1"]')).toHaveText('');

  // 4) zadatak 2: kriva znamenka desetica → samo taj stupac je označen, ostali su točni; poruka „Točno je", ne crveno
  await S.unesi(page, plan[1], plan[1].kriv);
  await page.getByRole('button', { name: 'Provjeri' }).click();
  const w2 = plan[1].tocan.digits.length;
  await expect(page.locator('.vj-povrat.je-netocno')).toContainText('Točno je:');
  await expect(page.locator('.vj-polje--stupac.je-krivo')).toHaveCount(1);
  await expect(page.locator('.vj-polje--stupac[data-i="1"]')).toHaveClass(/je-krivo/);
  await expect(page.locator('.vj-polje--stupac.je-tocno')).toHaveCount(w2 - 1);
  await expect(page.locator('.vj-polje--stupac[data-i="1"]')).toHaveAttribute('aria-label', /^desetice, rezultat: \d, netočno$/);
  const boja = await page.locator('.vj-polje--stupac[data-i="1"]').evaluate((e) => getComputedStyle(e).backgroundColor);
  const [r, g, b] = boja.match(/\d+(\.\d+)?/g).map(Number);
  expect(r > 200 && g < 90 && b < 90, 'kriva ćelija se ne smije bojati alarmno crveno (' + boja + ')').toBe(false);

  // 5) lekcija: tvoj račun s istim stupcem označenim, dijagnoza imenuje stupac desetica
  await page.getByRole('button', { name: 'Objasni mi' }).click();
  await expect(page.locator('.vj-oznaka-koraka')).toHaveText('Tvoja greška');
  const prikaz = page.locator('.vj-stupci.je-prikaz');
  await expect(prikaz).toBeVisible();
  await expect(prikaz.locator('.vj-stupci-rez.je-krivo')).toHaveCount(1);
  await expect(prikaz.locator('.vj-stupci-rez.je-krivo')).toHaveAttribute('data-p', '1');
  await expect(prikaz.locator('.je-stupac')).not.toHaveCount(0);
  for (const e of await prikaz.locator('.je-stupac').all()) await expect(e).toHaveAttribute('data-p', '1');
  await expect(page.locator('.vj-dijagnoza')).toContainText('desetica');
  // na kraju skrola kartica dijagnoze je cijela iznad ljepljivog „Dalje"
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, document.documentElement.scrollHeight); });
  await page.waitForTimeout(250);
  const kraj = await page.evaluate(() => ({ kartica: document.querySelector('.vj-dijagnoza').getBoundingClientRect().bottom, traka: document.querySelector('.vj-dno').getBoundingClientRect().top }));
  expect(kraj.kartica, 'kartica dijagnoze ostaje ispod trake „Dalje"').toBeLessThanOrEqual(kraj.traka + 0.5);
  let korak = 0;
  while (!(await page.locator('.vj-pitanje').count()) && korak++ < 8) await page.locator('[data-lekcija-dalje]').click();
  await expect(page.locator('.vj-oznaka-koraka')).toHaveText('Sad ti!');

  // „Sad ti!" je nov račun u stupcima, rješiv istim sučeljem
  const sadTi = await S.planSadTi(page, { jedinica: 2, n: 5, sjeme, i: 1, odgovor: plan[1].kriv });
  expect(sadTi.kind).toBe('column');
  await S.unesi(page, sadTi, sadTi.tocan, { biljeske: true });
  await page.getByRole('button', { name: 'Provjeri' }).click();
  await expect(page.locator('.vj-povrat.je-tocno')).toBeVisible();
  await iza(page, 'Gotovo');
  await expect(page.locator('.vj-brojac')).toContainText('Zadatak 2 od 5');
  await expect(page.locator('.vj-polje--stupac[data-i="1"]')).toHaveClass(/je-krivo/);
  await iza(page, 'Dalje');

  // zadatci 3–5: točno (uz sve bilješke gdje je račun u stupcima); sažetak pokazuje račun s pogrešnim stupcem
  for (let i = 2; i < 5; i++) {
    await S.unesi(page, plan[i], plan[i].tocan, { biljeske: true });
    await page.getByRole('button', { name: 'Provjeri' }).click();
    await expect(page.locator('.vj-povrat.je-tocno'), 'zadatak ' + (i + 1) + ' (' + plan[i].kind + ')').toBeVisible();
    await iza(page, i === 4 ? 'Rezultat' : 'Dalje');
  }
  await expect(page.locator('#skola-page h1')).toContainText('4 od 5');
  await expect(page.locator('.vj-greska .vj-stupci.je-prikaz .vj-stupci-rez.je-krivo')).toHaveCount(1);
});

test('škola: mete su najmanje 48 px, a unos nikad ne otvara sistemsku tipkovnicu', async ({ page }) => {
  await S.udiUHub(page);
  const sve = async () => page.evaluate(() => {
    const out = [];
    document.querySelectorAll('#skola-page button, #skola-page a').forEach((e) => {
      const r = e.getBoundingClientRect();
      const cs = getComputedStyle(e);
      if (r.width === 0 || r.height === 0 || cs.visibility === 'hidden') return;
      if (cs.display === 'inline') return;                 // poveznica usred rečenice
      if (r.width < 47.5 || r.height < 47.5) out.push((e.className || e.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    });
    return out;
  });
  expect(await sve(), 'hub').toEqual([]);
  await page.locator('.vj-jedinica').first().click();
  await expect(page.locator('.vj-pitanje')).toBeVisible();
  expect(await sve(), 'pitanje').toEqual([]);
  expect(await page.locator('#skola-page input, #skola-page textarea, #skola-page [contenteditable]').count()).toBe(0);
});

test('škola: rute, natrag i „Popravi greške"', async ({ page }) => {
  test.setTimeout(90000);
  // nepoznat razred/predmet pada na izbor, ne na prazan ekran; smeće u adresi nije škola
  await page.goto('/#/skola/9');
  await expect(page.locator('[data-razred="4"]')).toBeVisible();
  await page.goto('/#/skola/4/nepoznato');
  await expect(page.locator('[data-predmet="matematika"]')).toBeVisible();

  await S.udiUHub(page);
  await expect(page.locator('#crumbs')).toContainText('Škola');
  await expect(page.locator('#crumbs')).toContainText('4. razred');
  await expect(page.locator('#crumbs')).toContainText('Matematika');
  // natrag u traci vodi razinu više, ne van iz škole
  await page.locator('#pathbarBack').click();
  await expect(page).toHaveURL(/#\/skola\/4$/);
  await page.locator('#pathbarBack').click();
  await expect(page).toHaveURL(/#\/skola$/);

  // greška koja je dospjela vraća se kao „Popravi greške": namjesti jučerašnju grešku u pohrani
  await S.udiUHub(page);
  const plan = await S.planRunde(page, { jedinica: 0, n: 5 });
  await page.locator('[data-jedinica="brojevi-do-milijun"]').click();
  await S.unesi(page, plan[0], plan[0].kriv);
  await page.getByRole('button', { name: 'Provjeri' }).click();
  await page.getByRole('button', { name: 'Izađi iz runde' }).click();            // izlaz usred runde ne sprema ništa
  expect(await page.evaluate((k) => localStorage.getItem(k), KLJUC)).toBeNull();
  await expect(page.locator('[data-popravi]')).toHaveCount(0);

  await page.evaluate((k) => {
    const m = { id: 'x', at: Date.now() - 2 * 86400000, state: 'new', dueAt: Date.now() - 86400000, r: { kind: 'blanks', values: ['1'] },
      q: { skill: 'dek:fillUnits', topic: 'dek', prompt: 'p', body: { kind: 'blanks', parts: [null], answers: [5] }, solution: { text: 't' } } };
    localStorage.setItem(k, JSON.stringify({ version: 1, rounds: [], skills: {}, mistakes: [m] }));
  }, KLJUC);
  await page.reload();
  await page.waitForSelector('.vj-jedinica');
  await expect(page.locator('[data-popravi]')).toContainText('Popravi greške (1)');
});

test('škola: engleski nikad ne dira zadatke, a sučelje se prebacuje bez gubitka runde', async ({ page }) => {
  await S.udiUHub(page);
  await page.locator('.vj-jedinica').first().click();
  const prompt = await page.locator('.vj-zadatak').first().textContent();
  await odaberiJezik(page, '[data-action="toggleUiLang"]', 'en');
  await expect(page.locator('.vj-brojac')).toContainText('Task 1 of 5');
  await expect(page.getByRole('button', { name: 'Check' })).toBeVisible();
  expect(await page.locator('.vj-zadatak').first().textContent()).toBe(prompt);
});

test('škola: nema analitike ni bannera za kolačiće, ni uz ranije prihvaćenu privolu na istom pregledniku', async ({ page }) => {
  const zahtjevi = [];
  page.on('request', (r) => zahtjevi.push(r.url()));
  // Odrasla osoba je na ovom pregledniku ranije prihvatila kolačiće; dijete otvara Školu.
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'granted'); } catch (e) { /* */ } });
  await page.goto('/#/skola');
  await page.waitForTimeout(1500);
  expect(zahtjevi.some((u) => /googletagmanager|google-analytics|sentry/.test(u))).toBe(false);
  await expect(page.locator('#cookieBanner')).toHaveCount(0);

  // Bez ikakve odluke: u Školi se banner ne pokazuje.
  const p2 = await page.context().newPage();
  await p2.goto('/#/skola');
  await p2.evaluate(() => { try { localStorage.removeItem('sokrat-cookie-consent'); } catch (e) { /* */ } });
  await p2.reload();
  await p2.waitForTimeout(1000);
  await expect(p2.locator('#cookieBanner')).toHaveCount(0);
});

test('škola: put naslovnica → Škola uz raniju privolu ponovno učita stranicu, pa ni GA ni Sentry ne žive u djetetovoj sesiji', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'granted'); } catch (e) { /* */ } });
  await page.goto('/');
  await page.waitForTimeout(800);
  // Na naslovnici je GA ucitan (privola je dana).
  expect(await page.evaluate(() => !!document.querySelector('script[src*="googletagmanager"]'))).toBe(true);
  // Dvije mjere: (1) nijedan zahtjev prema GA/Sentryju ne nosi adresu Skole; (2) nakon ponovnog ucitavanja
  // u Skolu ne ide nijedan. GA skuplja dogadaje u paket (~1 s), pa paket s NASLOVNICE (dl=/, privola odrasle
  // osobe) smije otici u trenutku klika: to nisu podaci iz Skole (CI #64, dogadaj `povratak`).
  const sviNakonKlika = [];
  const nakonUcitavanja = [];
  let ucitano = false;
  const prati = (u) => /google-analytics\.com\/g\/collect|googletagmanager|sentry/.test(u);
  page.on('request', (r) => { const u = r.url(); if (!prati(u)) return; sviNakonKlika.push(u); if (ucitano) nakonUcitavanja.push(u); });
  await Promise.all([page.waitForEvent('load'), page.locator('#landingSkola').click()]);
  ucitano = true;
  await expect(page).toHaveURL(/#\/skola$/);
  await page.evaluate(() => { setTimeout(() => { throw new Error('test-greska-u-skoli'); }, 0); });
  await page.waitForTimeout(1200);
  const s = await page.evaluate(() => ({
    gaSkripta: !!document.querySelector('script[src*="googletagmanager"]'),
    sentry: typeof window.Sentry !== 'undefined',
    banner: !!document.getElementById('cookieBanner'),
  }));
  expect(s).toEqual({ gaSkripta: false, sentry: false, banner: false });
  expect(sviNakonKlika.filter((u) => /skola|%73kola/i.test(decodeURIComponent(u)))).toEqual([]);
  expect(nakonUcitavanja).toEqual([]);
  // Izlaz iz Skole vraca analitiku prema spremljenoj privoli.
  await page.evaluate(() => { location.hash = '#/'; });
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => !!document.querySelector('script[src*="googletagmanager"]'))).toBe(true);
});

test('škola: kodirana adresa (#/%73kola) je ista Škola, a banner se vraća pri izlasku ako odluke još nema', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.removeItem('sokrat-cookie-consent'); } catch (e) { /* */ } });
  await page.goto('/');
  await expect(page.locator('#cookieBanner')).toHaveCount(1);
  await page.evaluate(() => { location.hash = '#/%73kola/4'; });
  await expect(page.locator('#cookieBanner')).toHaveCount(0);
  await page.evaluate(() => { location.hash = '#/'; });
  await expect(page.locator('#cookieBanner')).toHaveCount(1);
});

test('škola: ulaz kroz ruter (pushState, bez hashchange) uz raniju privolu isto ponovno učita stranicu bez GA i Sentryja', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'granted'); } catch (e) { /* */ } });
  await page.goto('/');
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => !!document.querySelector('script[src*="googletagmanager"]'))).toBe(true);
  await Promise.all([page.waitForEvent('load'), page.evaluate(() => navigateTo('skola', {}))]);
  await expect(page).toHaveURL(/#\/skola$/);
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => ({
    ga: !!document.querySelector('script[src*="googletagmanager"]'),
    sentry: typeof window.Sentry !== 'undefined',
  }))).toEqual({ ga: false, sentry: false });
});

test('škola: postavke kolačića u Školi ne otvaraju banner niti uključuju Sentry', async ({ page }) => {
  await page.goto('/#/skola');
  await page.waitForTimeout(500);
  await page.evaluate(() => { window.openCookieSettings(); });
  await expect(page.locator('#cookieBanner')).toHaveCount(0);
  expect(await page.evaluate(() => typeof window.Sentry)).toBe('undefined');
});

test('škola: Priroda i društvo, runda iz Prošlosti moje domovine: točno, krivo, „Zapamti.” i „Sad ti!” pita istu činjenicu drukčije', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto('/#/skola/4/priroda-i-drustvo');
  await expect(page.locator('[data-jedinica="proslost-moje-domovine"]')).toBeVisible({ timeout: 20000 });
  const jedinica = await page.evaluate(async () => (await import('/js/vendor/practice-engine.js')).UNITS.findIndex((u) => u.id === 'proslost-moje-domovine'));
  const plan = await S.planRunde(page, { jedinica });
  await page.locator('[data-jedinica="proslost-moje-domovine"]').click();
  await expect(page.locator('.vj-brojac')).toContainText('Zadatak 1 od 5');

  // 1) točno
  await S.unesi(page, plan[0], plan[0].tocan);
  await page.getByRole('button', { name: 'Provjeri' }).click();
  await expect(page.locator('.vj-povrat.je-tocno')).toBeVisible();
  await iza(page, 'Dalje');

  // 2) krivo → lekcija: činjenica se ne „rješava”, nego pamti; „Sad ti!” je drugo pitanje o istoj stvari
  const prvo = await page.locator('.vj-pitanje .vj-zadatak').first().textContent();
  await S.unesi(page, plan[1], plan[1].kriv);
  await page.getByRole('button', { name: 'Provjeri' }).click();
  await expect(page.locator('.vj-povrat.je-netocno')).toBeVisible();
  await page.getByRole('button', { name: 'Objasni mi' }).click();
  let korak = 0;
  while (!(await page.locator('.vj-pitanje').count()) && korak++ < 8) {
    if (await page.getByText('Zapamti.', { exact: true }).count()) await expect(page.getByText('Zapamti.', { exact: true })).toBeVisible();
    await page.locator('[data-lekcija-dalje]').click();
  }
  await expect(page.locator('.vj-oznaka-koraka')).toHaveText('Sad ti!');
  const sadTi = await page.locator('.vj-pitanje .vj-zadatak').first().textContent();
  expect(sadTi).not.toBe(prvo);
});

test('škola: „Podatci i vjerojatnost" — tablica, grafikon i vrećica stanu na najuži ekran i čitač ekrana dobiva podatke', async ({ page }) => {
  test.setTimeout(120000);
  await S.udiUHub(page);
  for (const [vrsta, izbor] of [['dataTable', '.vj-tablica'], ['bars', '.vj-grafikon svg'], ['bag', '.vj-vrecica']]) {
    const sjeme = await S.nadjiSjeme(page, { jedinica: 3, n: 5, ima: vrsta, prvih: 1 });
    expect(sjeme, 'nema runde koja počinje s ' + vrsta).not.toBeNull();
    await S.postaviSjeme(page, sjeme);
    const plan = await S.planRunde(page, { jedinica: 3, n: 5, sjeme });
    await page.locator('[data-jedinica="podatci-i-vjerojatnost"]').click();
    const slika = page.locator('.vj-pitanje ' + izbor);
    await expect(slika).toBeVisible();
    if (vrsta === 'dataTable') await expect(slika.locator('tbody tr')).not.toHaveCount(0);
    else await expect(slika).toHaveAttribute('aria-label', vrsta === 'bars' ? /: .+ \d+, .+ \d+/ : /^\d+ (crven|plav|zelen|žut)/);
    // stilovi su stvarno u bundleu (bez njih je stupac crn, tablica bez crta, a kuglice slova bez kruga)
    const stil = await slika.evaluate((e, v) => {
      const c = (x) => getComputedStyle(x);
      if (v === 'dataTable') return c(e.querySelector('td')).borderTopStyle;
      if (v === 'bars') return c(e.querySelector('rect')).fill === 'rgb(0, 0, 0)' ? 'crno' : 'solid';
      return c(e.firstElementChild).borderTopLeftRadius === '50%' ? 'solid' : 'bez kruga';
    }, vrsta);
    expect(stil, vrsta + ': stil nije učitan').toBe('solid');
    for (const sirina of [375, 320]) {
      await page.setViewportSize({ width: sirina, height: 667 });
      const m = await slika.evaluate((e) => ({ klizac: document.documentElement.scrollWidth - document.documentElement.clientWidth, d: e.getBoundingClientRect().right }));
      expect(m.klizac, vrsta + ' na ' + sirina + ': vodoravni klizač').toBeLessThanOrEqual(0);
      expect(m.d, vrsta + ' na ' + sirina + ': izvan ekrana').toBeLessThanOrEqual(sirina);
    }
    // krivo → lekcija se otvori i dođe do „Sad ti!"
    await S.unesi(page, plan[0], plan[0].kriv);
    await page.getByRole('button', { name: 'Provjeri' }).click();
    await expect(page.locator('.vj-povrat.je-netocno')).toBeVisible();
    await page.getByRole('button', { name: 'Objasni mi' }).click();
    let korak = 0;
    while (!(await page.locator('.vj-pitanje').count()) && korak++ < 8) await page.locator('[data-lekcija-dalje]').click();
    await expect(page.locator('.vj-oznaka-koraka')).toHaveText('Sad ti!');
    await page.goto('/#/skola/4/matematika');
    await page.reload();
    await page.waitForSelector('.vj-jedinica');
  }
});

// IGRA 3/5: naslovnica čeka Supabase klijenta do 3 s prije `game_landing`. Dijete koje u tom
// razmaku uđe u Školu ne smije povući taj poziv za sobom (privacy.html §8a). Spori SDK se glumi
// zadrškom CDN-a; poziv se i bilježi i odbija (nikad u pravu bazu).
test('škola: zakašnjeli klijent s naslovnice ne zove bazu kad je dijete već u Školi', async ({ page }) => {
  test.setTimeout(60000);
  const pozivi = [];
  await page.route(/\/rest\/v1\/rpc\//, (r) => { pozivi.push(r.request().url()); return r.abort(); });
  // SDK se pušta TEK kad je dijete u Školi (vrata, ne sat: pod opterećenjem bi klik trajao dulje
  // od bilo koje zadrške i poziv bi legitimno otišao još s naslovnice).
  let pusti;
  const vrata = new Promise((ok) => { pusti = ok; });
  await page.route(/supabase-js@[\d.]+\/dist\/umd\/supabase\.js/, async (r) => { await vrata; return r.continue(); });
  await page.goto('/', { waitUntil: 'domcontentloaded' });   // `load` čeka zadržani SDK
  await page.locator('#landingSkola').click();
  await expect(page).toHaveURL(/#\/skola$/);
  pusti();
  // klijent stiže sad, dok naslovnica još čeka (do 3 s); pričeka se da prođe i to čekanje
  await page.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getClient(), null, { timeout: 15000 });
  await page.waitForTimeout(3500);
  expect(pozivi.filter((u) => /game_landing/.test(u)), 'nijedan game_landing iz Škole').toEqual([]);
});

test('škola: „Kut, krug i trokut" — slike stanu na najuži ekran, imaju opis za čitač i stilove iz bundlea', async ({ page }) => {
  test.setTimeout(120000);
  await S.udiUHub(page);
  for (const vrsta of ['angles', 'circle', 'triangle']) {
    const sjeme = await S.nadjiSjeme(page, { jedinica: 5, n: 5, ima: vrsta, prvih: 1 });
    expect(sjeme, 'nema runde koja počinje s ' + vrsta).not.toBeNull();
    await S.postaviSjeme(page, sjeme);
    const plan = await S.planRunde(page, { jedinica: 5, n: 5, sjeme });
    await page.locator('[data-jedinica="kut-krug-trokut"]').click();
    const slika = page.locator('.vj-pitanje .vj-geo');
    await expect(slika).toBeVisible();
    await expect(page.locator('.vj-pitanje .vj-geo[role="img"], .vj-pitanje .vj-geo [role="img"]')).toHaveAttribute('aria-label', /^(Kut|Zaobljena crta|Trokut)/);
    expect(await slika.locator('.vj-geo-crta').first().evaluate((e) => parseFloat(getComputedStyle(e).strokeWidth)), vrsta + ': stil nije učitan').toBeGreaterThan(3);
    for (const sirina of [375, 320]) {
      await page.setViewportSize({ width: sirina, height: 667 });
      const m = await slika.evaluate((e) => {
        const okvir = [...e.querySelectorAll('svg')].map((s) => [s.getBoundingClientRect(), [...s.querySelectorAll('text')].map((t) => t.getBoundingClientRect())]);
        return { klizac: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          odrezano: okvir.some(([o, t]) => t.some((b) => b.left < o.left - 1 || b.right > o.right + 1 || b.top < o.top - 2 || b.bottom > o.bottom + 2)) };
      });
      expect(m.klizac, vrsta + ' na ' + sirina + ': vodoravni klizač').toBeLessThanOrEqual(0);
      expect(m.odrezano, vrsta + ' na ' + sirina + ': slovo je odrezano').toBe(false);
    }
    await S.unesi(page, plan[0], plan[0].kriv);
    await page.getByRole('button', { name: 'Provjeri' }).click();
    await expect(page.locator('.vj-povrat.je-netocno')).toBeVisible();
    await page.getByRole('button', { name: 'Objasni mi' }).click();
    let korak = 0;
    while (!(await page.locator('.vj-pitanje').count()) && korak++ < 8) await page.locator('[data-lekcija-dalje]').click();
    await expect(page.locator('.vj-oznaka-koraka')).toHaveText('Sad ti!');
    await page.goto('/#/skola/4/matematika');
    await page.reload();
    await page.waitForSelector('.vj-jedinica');
  }
});
