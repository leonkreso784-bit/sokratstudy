// WIDGETI 12 — sjaj na ostalim ekranima (`css/sjaj.css`). Kontrast boja mjeri `check:contrast`;
// ovdje je ono što se vidi tek u pregledniku: tinta, slike načina učenja i ulaz ekrana.
const { test, expect } = require('@playwright/test');

const PREDMET = '#/subject/microeconomics-hr';

test('stranica predmeta: naslov je vidljiv, a uvod u boji predmeta s bijelim tekstom', async ({ page }) => {
  await page.goto('/' + PREDMET);
  const naslov = page.locator('.lessons-intro #currentSubjectTitle');
  await expect(naslov).toBeVisible();
  await expect(naslov).toHaveText('Mikroekonomija');
  const s = await page.locator('.lessons-intro').evaluate((e) => ({
    tinta: getComputedStyle(e).color, boja: e.style.getPropertyValue('--tile-color'), podloga: getComputedStyle(e).backgroundImage,
  }));
  expect(s.boja).toMatch(/^#[0-9a-f]{6}$/i);
  expect(s.tinta).toBe('rgb(255, 255, 255)');
  expect(s.podloga).toContain('gradient');
});

test('kartica učenja: tekst je bijel bez obzira na boju kategorije', async ({ page }) => {
  await page.goto('/' + PREDMET);
  const href = await page.locator('#lessonsGrid a.lesson-card').first().getAttribute('href');
  await page.goto('/' + href.replace(/\/home$/, '') + '/flashcards');
  const lice = page.locator('.flashcard[data-ink] .flashcard-front');
  await expect(lice).toBeVisible();
  expect(await lice.evaluate((e) => getComputedStyle(e).color)).toBe('rgb(255, 255, 255)');
});

test('brzi početak: sve tri slike načina učenja postoje', async ({ page, request }) => {
  await page.goto('/' + PREDMET);
  await page.locator('#lessonsGrid a.lesson-card').first().click();
  await expect(page.locator('.quick-actions .action-btn')).toHaveCount(3);
  const slike = await page.locator('.quick-actions .action-btn').evaluateAll((g) =>
    g.map((e) => (getComputedStyle(e, '::after').backgroundImage.match(/url\("([^"]+)"\)/) || [])[1]));
  expect(new Set(slike).size).toBe(3);
  for (const u of slike) expect((await request.get(u)).status(), u).toBe(200);
});

test('ulaz ekrana: ide odozdo prema gore, a uz smanjeno kretanje ga nema', async ({ page }) => {
  const ime = () => page.locator('.browse-card').first().evaluate((e) => getComputedStyle(e).animationName);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#/subjects');
  await expect(page.locator('.browse-card').first()).toBeVisible();
  expect(await ime()).toBe('mat-gore');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await ime()).toBe('none');
});
