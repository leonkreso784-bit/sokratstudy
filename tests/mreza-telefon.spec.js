// MREŽA M3 na TELEFONU: nove površine istom mjerom kao `phone.spec.js` (`helpers/phone-gate.js`), na sve
// četiri njezine veličine (320 · 393 · 430 · 852×393). Traži NULU nalaza; osnovica se ne dira. Većina
// površina treba prijavu, pa stoje ovdje s lažnim backendom (kao telefon u `rokovi.spec.js`), a ne u
// `phone.authed.spec.js`, koji bi ih mjerio samo uz pravi staging s M3 bazom.
const { test, expect } = require('@playwright/test');
const G = require('./helpers/phone-gate');
const { ID, P1, P2, KOPIJA, MRTVA, pripremi } = require('./helpers/mreza-lazni-m3');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec sam postavlja veličine — vrti se jednom');
});

const NASLOV = 'Vrlo dugačak naslov objavljenog materijala za provjeru prelamanja na telefonu';
const NADIMAK = 'ana_anic_12345678';
const stavka = () => ({ id: ID, predmet: null, naslov: NASLOV, opis: 'Kratki opis materijala.', autor: NADIMAK, verzija: 2, moja: false,
  brojke: { lekcija: 3, kartica: 24, pitanja: 12, dopuna: 6 }, korisno: 128, moj_glas: false,
  objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-02T10:00:00Z' });
const POLICE = [
  { id: P1, parent_id: null, kind: 'folder', name: 'Ispitni rokovi i pripreme za zimski semestar' },
  { id: P2, parent_id: P1, kind: 'folder', name: 'Makroekonomija' }
];
const MATERIJALI = [
  // ⚠️ Ime uobičajene duljine: vrlo dugo ime vlastitog materijala reže mrvicu globalne trake na 320 px
  // (postojeće ponašanje `span.crumb`, neovisno o M3).
  { id: KOPIJA, parent_id: null, kind: 'study', name: 'Makroekonomija', position: 0 },
  { id: MRTVA, parent_id: null, kind: 'study', name: 'Mrtva', position: 1 }
];
const profil = (privatan) => () => (privatan ? { nadimak: NADIMAK, privatan: true, moj: false }
  : { nadimak: NADIMAK, privatan: false, moj: true, vidljivost: 'public', ime: 'Ana Anić-Dugačkoprezimenović',
    opis: 'Studentica treće godine, pišem skripte iz ekonomskih kolegija.', ukupno: 21, korisno: 340, objave: [stavka()] });

const idi = (page, hash) => page.evaluate((h) => { location.hash = h; }, hash);
const naObjavi = async (page, sid) => {
  await idi(page, '#/zajednica/' + sid + '/' + ID);
  await page.waitForSelector('#mrezaKorisno');
};

const POVRSINE = {
  'javni profil': { o: { profil: profil(false) }, otvori: async (page) => {
    await idi(page, '#/u/' + NADIMAK);
    await page.waitForSelector('#korisnikRoot a.lesson-card');
  } },
  'privatni profil': { o: { profil: profil(true) }, otvori: async (page) => {
    await idi(page, '#/u/' + NADIMAK);
    await page.waitForSelector('#korisnikRoot .mreza-poruka');
  } },
  'kartica vidljivosti': { o: { identitet: [{ handle: NADIMAK, visibility: 'public' }] }, otvori: async (page) => {
    await page.evaluate(() => navigateTo('profile'));   // profil nema rutu
    await page.waitForSelector('#profileVidljivostSwitch');
  } },
  'popis zajednice (poredak i pretraga)': { o: {}, otvori: async (page, sid) => {
    await idi(page, '#/zajednica/' + sid);
    await page.waitForSelector('#zajednicaRoot a.lesson-card');
    await expect(page.locator('#mrezaUpit')).toBeVisible();
  } },
  'objava s „Korisno" i „Spremi"': { o: {}, otvori: async (page, sid) => {
    await naObjavi(page, sid);
    await page.waitForSelector('#mrezaSpremi');
  } },
  'objava s otvorenim izborom police': { o: { nodes: POLICE }, otvori: async (page, sid) => {
    await naObjavi(page, sid);
    await page.locator('#mrezaSpremi').click();
    await page.locator('#mrezaPolica').selectOption('nova');   // najviši oblik: i polje za ime
  } },
  'objava poslije spremanja': { o: { nodes: POLICE }, otvori: async (page, sid) => {
    await naObjavi(page, sid);
    await page.locator('#mrezaSpremi').click();
    await page.locator('#mrezaSpremiPotvrdi').click();
    await page.waitForSelector('.mreza-spremljeno');
  } },
  'polica s „Iz zajednice"': { o: { nodes: MATERIJALI, izvor: () => ({ tijelo: [
    { node: KOPIJA, objava: ID, predmet: 'te2', autor: NADIMAK }, { node: MRTVA, objava: null, predmet: null, autor: null }] }) },
  otvori: async (page) => {
    await idi(page, '#/materials');
    await page.waitForSelector('#myMaterials a.mreza-izvor');
    // oznaka leži UNUTAR svoje pločice — neovisno o širini slova (na macOS-u vodoravni skrol to ne pokaže)
    const vani = await page.locator('#myMaterials .mreza-izvor').evaluateAll((els) => els.filter((e) => {
      const a = e.getBoundingClientRect(), b = e.closest('.mm-row').getBoundingClientRect();
      return a.left < b.left - 0.5 || a.right > b.right + 0.5 || a.bottom > b.bottom + 0.5;
    }).length);
    expect(vani).toBe(0);
  } },
  'materijal s „Iz zajednice"': { o: { nodes: MATERIJALI, izvor: () => ({ tijelo: [{ node: KOPIJA, objava: ID, predmet: 'te2', autor: NADIMAK }] }) },
    otvori: async (page) => {
      await idi(page, '#/subject/node%3A' + KOPIJA + '/content');
      await page.waitForSelector('#homeIzvor a');
    } }
};

for (const e of G.EKRANI) {
  for (const [ime, p] of Object.entries(POVRSINE)) {
    test('telefon ' + e.w + '×' + e.h + ' · ' + ime + ': nula nalaza', async ({ browser, baseURL }) => {
      const ctx = await browser.newContext({ viewport: { width: e.w, height: e.h }, deviceScaleFactor: 3,
        isMobile: true, hasTouch: true, reducedMotion: 'reduce', baseURL });
      const page = await ctx.newPage();
      const sid = { v: null };
      const popis = () => ({ predmet: sid.v, ukupno: 21, od: 0, objave: [stavka()] });
      const st = await pripremi(page, Object.assign({ popis }, p.o));
      sid.v = st.sid;
      await p.otvori(page, st.sid);
      // isto što radi `G.idiNa`: prikaz se smiri i prolazna obavijest ode prije mjere
      await page.waitForTimeout(400);
      await page.waitForFunction(() => { const t = document.getElementById('toast'); return !t || !t.classList.contains('show'); }, null, { timeout: 6000 }).catch(() => {});
      // ⚠️ `behavior: 'instant'` + čekanje vrha: klik na gumb ispod ruba ekrana pokrene GLATKI skrol, a obično
      // `scrollTo(0, 0)` ga tada samo preusmjeri — mjera je hvatala stranicu usred pomaka (y = 145), pa je
      // poveznica autora „ušla u otok". Izmjereno 24.12. poslije spajanja M3 + M4: s komentarima je objava
      // prvi put viša od ekrana 320×568.
      await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); });
      await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 4000 });
      await G.postaviRub(page, e.rub);
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const m = await G.mjeriStranicu(page, e.rub);
      const r = await G.mjeriRubove(page, e.rub);
      const nalazi = [].concat(m.uOtoku, m.sudari, m.namjestaj, m.zaglavlja, m.sitnaPolja, m.bocno, r.dno, r.bocno, r.spremnik);
      if (m.kromoPct > G.KROMO_BUDZET_PCT) nalazi.push('kromo ' + m.kromoPct + ' %');
      if (m.upotrebljivih === 0) nalazi.push('nijedna dohvatljiva kontrola bez skrola');
      const sirina = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (sirina > 0) nalazi.push('vodoravni skrol ' + sirina + ' px');
      expect(nalazi).toEqual([]);
      expect(st.errors).toEqual([]);
      await ctx.close();
    });
  }
}
