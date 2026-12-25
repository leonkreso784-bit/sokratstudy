// VIDEO V/2–V/3 (ADR-045) — kratki video lekcije: tab se pojavi samo kad lekcija ima `shorts`,
// player crta scene iz PODATAKA, pitanje čeka odgovor, a tekst iz podataka ne prolazi kao HTML.
//
// ⚠️ Baza se čita PRVA (`content-loader.js`), a pilot je u bazi tek poslije `migrate-content.js`.
// Zato test presreće `subject_content` i vraća prazno → loader pada na datoteke, gdje video JEST.
// Mjeri se ono što ova grana mijenja (datoteke + player), ne stanje tuđe baze.
const { test, expect } = require('@playwright/test');

// Pilot je ENGLESKI Accounting Theory (Leon 08.12.: na produkciju ide samo engleski, hrvatski videi čekaju glas).
const PILOT = { id: 'accounting', lesson: 'first-midterm' };
const BEZ_VIDEA = { id: 'accounting-hr', lesson: 'first-midterm' };

async function otvoriLekciju(page, t, ukljucen = true) {
  // Video je korisnicima sakriven (`js/config.js`); player se i dalje čuva od kvara, pa ga test pali.
  if (ukljucen) await page.addInitScript(() => { window.SOKRAT_VIDEO = true; });
  // Natpis o kolačićima na položenom telefonu prekrije kontrole — klik tada čeka, a video za to vrijeme sam odmakne.
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'denied'); } catch (e) { /* privatni mod */ } });
  await page.route('**/rest/v1/subject_content*', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
  await page.goto('/');
  await page.waitForFunction(() => window.SOKRAT_CATALOG && window.navigateTo && window.switchSection);
  await page.evaluate((x) => window.navigateTo('study', { subject: x.id, lesson: x.lesson }), t);
  await page.waitForFunction((id) => window.isSubjectContentLoaded && window.isSubjectContentLoaded(id), t.id, { timeout: 15000 });
}

test('lekcija s kratkim videom: tab „Video" se vidi i player crta scene', async ({ page }) => {
  await otvoriLekciju(page, PILOT);
  const tab = page.locator('#videoNavBtn:visible, #videoMobileBtn:visible').first();
  await expect(tab, 'tab Video za lekciju koja ima shorts').toBeVisible({ timeout: 10000 });
  await page.evaluate(() => window.switchSection('video'));

  const player = page.locator('#videoContent .sv');
  await expect(player).toBeVisible({ timeout: 15000 });
  await expect(player.locator('.sv-bar')).toHaveCount(6);
  await expect(player.locator('.sv-scene--naslov .sv-big')).toHaveText('The accounting equation');
  await expect(player).toHaveAttribute('data-ink', /^(dark|light)$/);

  // 2. scena je PRIZOR: pozadina + lik + predmeti iz knjižnice, nacrtani kao SVG.
  const dalje = player.locator('[data-sv="next"]');
  await dalje.click();
  const svp = player.locator('.sv-scene--prizor .svp');
  await expect(svp).toBeVisible();
  await expect(svp.locator('svg.svl-bg--ured')).toHaveCount(1);
  await expect(svp.locator('.svp-lik .svp-faza:not(.svp-faza--hod) svg.svl-lik--racunovodja')).toHaveCount(1);
  // Kretanje (zadano `ulazi`): lik dohoda — faza u hodu postoji i nosi pozu `walk`.
  await expect(svp.locator('.svp-lik--ulazi .svp-faza--hod svg[data-pose="walk"]')).toHaveCount(1);
  await expect(svp.locator('.svp-p svg.svl-p--vaga')).toHaveCount(1);
  // Sekcija pri otvaranju klizi ~400 ms, pa je player dotad ~19 px niži (`velicina` u video-player.js) — čekaj smireno stanje.
  await expect.poll(() => svp.evaluate((el) => el.getBoundingClientRect().height), { message: 'prizor ima visinu (nije spljošten u fleksu)' }).toBeGreaterThan(150);

  // „Dalje" do pitanja (5. scena) — tamo se video NE smije sam pomaknuti dok nema odgovora.
  for (let i = 0; i < 3; i++) await dalje.click();
  await expect(player.locator('.sv-scene--pitanje')).toBeVisible();
  await expect(player).toHaveClass(/is-paused/);
  await player.locator('[data-sv-opt="0"]').click();
  await expect(player.locator('[data-sv-opt="1"]')).toHaveClass(/is-ok/);
  await expect(player.locator('[data-sv-opt="0"]')).toHaveClass(/is-bad/);
  await expect(player.locator('.sv-explain')).toBeVisible();
});

test('video je sakriven: nema taba, a stara poveznica na /video vodi na početak lekcije', async ({ page }) => {
  await otvoriLekciju(page, PILOT, false);
  await expect(page.locator('#home')).toHaveClass(/active/);
  await expect(page.locator('#videoNavBtn')).toBeHidden();
  await expect(page.locator('#videoMobileBtn')).toBeHidden();
  await page.evaluate((x) => { location.hash = '#/subject/' + x.id + '/' + x.lesson + '/video'; }, PILOT);
  await page.reload();
  await expect(page.locator('#home')).toHaveClass(/active/);
  await expect(page.locator('#video')).not.toHaveClass(/active/);
  await expect(page).not.toHaveURL(/\/video$/);
});

test('lekcija BEZ kratkih videa nema tab „Video"', async ({ page }) => {
  await otvoriLekciju(page, BEZ_VIDEA);
  await expect(page.locator('#videoNavBtn')).toBeHidden();
  await expect(page.locator('#videoMobileBtn')).toBeHidden();
});

test('tekst iz podataka se crta kao TEKST, ne kao HTML (BUG-024/025)', async ({ page }) => {
  await otvoriLekciju(page, PILOT);
  await page.evaluate(() => window.SokratLoad.paket('video'));
  const html = await page.evaluate(() => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    window.SokratVideo.mount(host, {
      color: '#22c55e', kategorija: '<b>x</b>',
      short: { id: 'x', title: 'x', scenes: [
        { t: 'naslov', title: '<img src=x onerror="window.__xss=1">' },
        { t: 'pojam', term: 'a', def: 'b' },
        { t: 'sazetak', items: ['c', 'd'] }
      ] }
    });
    const prvi = host.innerHTML;
    // Prizor: natpis predmeta ide u SVG <text> — mora biti escapan; nepoznat lik crta ništa.
    window.SokratVideo.mount(host, {
      color: '#22c55e', kategorija: 'x',
      short: { id: 'y', title: 'y', scenes: [
        { t: 'prizor', likovi: [{ lik: '"><img src=x onerror="window.__xss=2">' }], predmeti: [{ p: 'racun', natpis: '<img src=x onerror="window.__xss=3">' }] },
        { t: 'pojam', term: 'a', def: 'b' },
        { t: 'sazetak', items: ['c', 'd'] }
      ] }
    });
    return prvi + host.innerHTML;
  });
  expect(html).toContain('&lt;img');
  expect(html).not.toContain('<img');
  expect(await page.evaluate(() => window.__xss)).toBeUndefined();
});

// Glazbena podloga svira SAMO uz uključen zvuk dok video ide, a stane čim korisnik ode s taba.
test('glazba svira uz zvuk i stane kad se ode s taba Video', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('sokrat-video-zvuk', '1');
    window.__glazba = [];
    const play = HTMLMediaElement.prototype.play, pause = HTMLMediaElement.prototype.pause;
    HTMLMediaElement.prototype.play = function () { if (/video-glazba/.test(this.src)) window.__glazba.push('play'); return play.apply(this, arguments); };
    HTMLMediaElement.prototype.pause = function () { if (/video-glazba/.test(this.src)) window.__glazba.push('pause'); return pause.apply(this, arguments); };
  });
  await otvoriLekciju(page, PILOT);
  await page.evaluate(() => window.switchSection('video'));
  await expect(page.locator('#videoContent .sv')).toBeVisible({ timeout: 15000 });
  await expect.poll(() => page.evaluate(() => window.__glazba[0])).toBe('play');
  const datoteka = await page.request.get('/assets/video-glazba/podloga.mp3');
  expect(datoteka.status(), 'datoteka glazbe postoji').toBe(200);

  await page.evaluate(() => window.switchSection('learn'));
  await expect.poll(() => page.evaluate(() => window.__glazba[window.__glazba.length - 1]), { timeout: 4000 }).toBe('pause');
});
