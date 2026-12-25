// Otvoren materijal: glava s naslovnicom, pločice načina učenja s brojkama, ulazak odozdo (WIDGETI 11).
const { test, expect } = require('@playwright/test');
const { ID, PROJEKT, XSS, pripremi, idi, nisuIzvrsili } = require('./helpers/mreza-lazni');

const n = (k, x) => Array.from({ length: k }, () => x);
const lekcija = (karte, pitanja, dopune) => ({ name: 'L', learn: { blocks: [{ type: 'p', text: 'x' }] }, flashcards: n(karte, { question: 'q', answer: 'a' }),
  quiz: n(pitanja, { question: 'q', options: ['a', 'b'], correct: 0 }), fillBlanks: n(dopune, { sentence: 'a ___', answer: 'b' }) });
const plocica = (page, mod) => page.locator('#zajednica-page a.mat-plocica[data-mod="' + mod + '"]');

async function otvori(page, payload, dodatno = {}) {
  const st = await pripremi(page, { gost: true, rpc: { objava_citaj: (a, s, zadano) => { const o = zadano(); Object.assign(o.tijelo, { payload }, dodatno); return o; } } });
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await expect(page.locator('#zajednica-page .mat-plocica').first()).toBeVisible();
  return st;
}

test('pločice zbrajaju sve lekcije i broj slažu s jedinicom', async ({ page }) => {
  const st = await otvori(page, { a: lekcija(60, 1, 21), b: lekcija(62, 0, 1), c: { name: 'prazna' } }, { brojke: { kartica: 999 } });
  await expect(plocica(page, 'learn')).toHaveText('Učenje2lekcije');
  await expect(plocica(page, 'flashcards')).toHaveText('Kartice122kartice');   // broji se sadržaj, ne `brojke`
  await expect(plocica(page, 'quiz')).toHaveText('Kviz1pitanje');
  await expect(plocica(page, 'fill')).toHaveText('Dopuni22dopune');
  expect(st.errors).toEqual([]);
});

// Riječi su birane tako da se kriva grana VIDI: „1 kartica" i „11 kartica" su isti oblik, pa ne bi ništa dokazale.
test('hrvatska množina: 11 nije jednina, 112 nije 2–4, 101 jest jednina', async ({ page }) => {
  await otvori(page, { a: lekcija(101, 11, 112) });
  await expect(plocica(page, 'quiz')).toHaveText('Kviz11pitanja');
  await expect(plocica(page, 'fill')).toHaveText('Dopuni112dopuna');
  await expect(plocica(page, 'flashcards')).toHaveText('Kartice101kartica');
});

test('način bez sadržaja nema pločicu; neparna zadnja je široka kao cijeli red', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await otvori(page, { a: lekcija(3, 2, 0) });
  await expect(page.locator('#zajednica-page .mat-plocica')).toHaveCount(3);
  const [red, zadnja] = await page.evaluate(() => ['.mat-nacini', '.mat-plocica:last-child'].map((s) => document.querySelector('#zajednica-page ' + s).getBoundingClientRect().width));
  expect(Math.abs(red - zadnja)).toBeLessThan(1);
});

test('dvije pločice u redu ne ulaze jedna u drugu, a broj ne ide pod predmet (320 px, tri znamenke)', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await otvori(page, { a: lekcija(188, 188, 188) });
  const m = await page.evaluate(() => [...document.querySelectorAll('#zajednica-page .mat-plocica')].map((p) => {
    const b = p.querySelector('b'); const r = document.createRange(); r.selectNodeContents(b);
    return { broj: r.getBoundingClientRect().right, slika: p.querySelector('img').getBoundingClientRect().left, desno: p.getBoundingClientRect().right };
  }));
  // Predmet na slici ima prazan rub: 12 % širine slike (94 px) smije se preklopiti bez dodira.
  m.forEach((x) => expect(x.broj).toBeLessThanOrEqual(x.slika + 94 * 0.12));
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('glava: naslov je tekst, a naslovnica koja se ne učita ostavlja boju s knjigom', async ({ page }) => {
  await page.route(PROJEKT + '/storage/**', (r) => r.fulfill({ status: 404, body: 'nema' }));
  const st = await otvori(page, { a: lekcija(1, 0, 0) }, { naslov: 'Naslov ' + XSS, naslovnica: '66666666-6666-4666-8666-666666666666/0.png' });
  await expect(page.locator('.mat-glava h1')).toHaveText('Naslov ' + XSS);
  await expect(page.locator('.mat-glava .mreza-naslovnica')).toHaveCount(0);
  await expect(page.locator('.mat-glava .mat-znak')).toBeVisible();
  await nisuIzvrsili(page);
  expect(st.errors).toEqual([]);
});

test('ulazak se odigra jednom i ne ostavlja transform; uz smanjeno kretanje ga nema', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await otvori(page, { a: lekcija(3, 2, 1) });
  const pokreti = () => page.evaluate(() => document.getAnimations().filter((a) => a.animationName === 'mat-gore').length);
  expect(await pokreti()).toBeGreaterThan(0);
  await expect.poll(pokreti).toBe(0);
  expect(await plocica(page, 'quiz').evaluate((e) => getComputedStyle(e).transform + getComputedStyle(e).opacity)).toBe('none1');
  // Ponovno crtanje iste objave (promjena jezika) ne pušta ulazak ispočetka.
  await page.waitForTimeout(700);
  await page.evaluate(() => setUiLang('en'));
  await expect(plocica(page, 'flashcards')).toHaveText('Flashcards3cards');
  expect(await pokreti()).toBe(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(plocica(page, 'learn')).toBeVisible();
  expect(await pokreti()).toBe(0);
});
