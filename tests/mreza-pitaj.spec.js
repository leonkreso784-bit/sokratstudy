// MREŽA 6/1: „Pitaj o ovome" iz lekcije. Lažni Supabase: `helpers/mreza-lazni.js` (gradivo pada na datoteke).
const { test, expect } = require('@playwright/test');
const { SOKRAT_CATALOG } = require('../data/catalog.js');
const { ID, KORISNIK, XSS, pripremi, idi, args } = require('./helpers/mreza-lazni');

const PREDMET = SOKRAT_CATALOG.subjects[0];
const LEKCIJA = PREDMET.lessons[0];
const adresa = (mod) => '#/subject/' + PREDMET.id + '/' + LEKCIJA.id + (mod ? '/' + mod : '');
const RASPRAVA = new RegExp('#/zajednica/' + PREDMET.id + '/rasprava$');

const forma = (page) => page.locator('#zajednica-page .mreza-nova-forma');
const naslov = (page) => forma(page).locator('[data-polje="naslov"]');
const tekst = (page) => forma(page).locator('[data-polje="tekst"]');
const gumb = (page, mod) => page.locator('#' + mod + ' .pitaj-gumb:visible').first();
const cisto = (page, s) => page.evaluate((x) => window.SokratPitaj.cisto(x), s);

async function lekcija(page, mod, o) {
  const st = await pripremi(page, o);
  await idi(page, adresa(mod));
  await page.waitForFunction(() => window.SokratPitaj && AppState.nav.data && AppState.cards.deck.length > 0);
  await expect(page.locator('#' + mod)).toHaveClass(/active/);
  return st;
}
const natragULekciju = async (page, mod) => {
  await page.evaluate(() => goBack());
  await expect(page).toHaveURL(new RegExp(adresa(mod).replace(/[/]/g, '\\/') + '$'));
  await expect(page.locator('#' + mod)).toHaveClass(/active/);
  await page.waitForTimeout(400);   // `hashchange` istog koraka i glatki skrol navigacije
};

// Špil je nasumičan, a pojam kraći od 5 znakova dobiva uvod („Pitanje o: …") — uvod ima svoj test.
const stalnaPitanja = (page) => page.evaluate(() => AppState.cards.deck.forEach((c, i) => { c.question = 'Pojam iz lekcije ' + i; }));

test('kartice: paket mreže stiže tek na dodir; obrazac nosi karticu i lekciju, ništa se ne objavi; Natrag na istu karticu', async ({ page }) => {
  const st = await lekcija(page, 'flashcards');
  await expect(gumb(page, 'flashcards')).toHaveText('Pitaj o ovome');
  expect(await page.evaluate(() => SokratLoad.imamo('mreza'))).toBe(false);
  await stalnaPitanja(page);
  await page.locator('#btnNext').click();
  await page.locator('#btnNext').click();
  const pitanje = await page.evaluate(() => AppState.cards.deck[2].question);
  await gumb(page, 'flashcards').click();
  await expect(page).toHaveURL(RASPRAVA);
  await expect(naslov(page)).toHaveValue(await cisto(page, pitanje));
  await expect(tekst(page)).toHaveValue(new RegExp('^Iz lekcije „' + LEKCIJA.name + '“ · Kartice'));
  await expect(forma(page).locator('[data-polje="vrsta"]')).toHaveValue('pitanje');
  await naslov(page).fill('Moj uređeni naslov');
  await natragULekciju(page, 'flashcards');
  // Potrošen povratak: drugi put se isti zapis ne koristi.
  expect(await page.evaluate(() => SokratPitaj.smijeNatrag({ subject: AppState.nav.subject, lesson: AppState.nav.lesson, section: 'flashcards' }))).toBe(false);
  await expect(page.locator('#cardProgress')).toContainText('3 / ');
  expect(await page.evaluate(() => AppState.cards.deck[AppState.cards.index].question)).toBe(pitanje);
  // Isti dodir ponovno: izmjena ostaje.
  await gumb(page, 'flashcards').click();
  await expect(naslov(page)).toHaveValue('Moj uređeni naslov');
  // Druga kartica: ono što je korisnik mijenjao ostaje njegovo.
  await page.goBack();
  await expect(page).toHaveURL(new RegExp('/flashcards$'));
  await page.locator('#btnNext').click();
  const iduce = await page.evaluate(() => AppState.cards.deck[AppState.cards.index].question);
  await gumb(page, 'flashcards').click();
  await expect(naslov(page)).toHaveValue('Moj uređeni naslov');
  expect(iduce).not.toBe(pitanje);
  expect(args(st, 'rasprava_objavi')).toEqual([]);
  expect(st.errors).toEqual([]);
});

test('kviz: naslov je pitanje; preglednikov Natrag vraća isto pitanje i rezultat', async ({ page }) => {
  const st = await lekcija(page, 'quiz');
  await expect(page.locator('#quizSetup .pitaj-gumb')).toHaveCount(0);
  await page.locator('#quiz .start-quiz-btn').click();
  await page.locator('#answersContainer .answer-btn').first().click();
  await expect.poll(() => page.evaluate(() => AppState.quiz.answers.length)).toBe(1);
  await page.evaluate(() => { if (AppState.quiz.index === 0) quizNext(); });
  await page.waitForTimeout(1700);   // točan odgovor sam prelazi dalje
  const prije = await page.evaluate(() => ({ i: AppState.quiz.index, q: AppState.quiz.questions[AppState.quiz.index].question, n: AppState.quiz.correct + AppState.quiz.wrong }));
  await gumb(page, 'quiz').click();
  await expect(naslov(page)).toHaveValue(await cisto(page, prije.q));
  await expect(tekst(page)).toHaveValue(/· Kviz/);
  await page.goBack();
  await expect(page.locator('#quizGame')).toBeVisible();
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => ({ i: AppState.quiz.index, q: AppState.quiz.questions[AppState.quiz.index].question, n: AppState.quiz.correct + AppState.quiz.wrong }))).toEqual(prije);
  expect(st.errors).toEqual([]);
});

test('Učenje: gumb na svakoj cjelini, naslov je njezino ime; Natrag na isti skrol', async ({ page }) => {
  const st = await lekcija(page, 'learn');
  const kartice = page.locator('#learnContent .learn-card');
  const n = await kartice.count();
  expect(n).toBeGreaterThan(1);
  await expect(page.locator('#learnContent .pitaj-gumb')).toHaveCount(n);
  const druga = kartice.nth(1);
  const ime = await page.evaluate(() => { const c = document.querySelectorAll('#learnContent .learn-card')[1]; return AppState.nav.data[c.dataset.category].name; });
  await druga.locator('.pitaj-gumb').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const y = await page.evaluate(() => window.scrollY);
  expect(y).toBeGreaterThan(200);
  await druga.locator('.pitaj-gumb').click();
  await expect(naslov(page)).toHaveValue(await cisto(page, ime));
  await natragULekciju(page, 'learn');
  await expect.poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - y)).toBeLessThan(30);
  await expect(page.locator('#learnContent .pitaj-gumb')).toHaveCount(n);
  expect(st.errors).toEqual([]);
});

test('Dopune: praznina je ___; engleski natpisi', async ({ page }) => {
  const st = await lekcija(page, 'fill');
  await page.evaluate(() => setUiLang('en', true));
  await expect(gumb(page, 'fill')).toHaveText('Ask about this');
  const r = await page.evaluate(() => AppState.fill.questions[AppState.fill.index].sentence);
  await gumb(page, 'fill').click();
  await expect(naslov(page)).toHaveValue(await cisto(page, r));
  expect(await naslov(page).inputValue()).not.toMatch(/____/);
  await expect(tekst(page)).toHaveValue(/^From the lesson “/);
  expect(st.errors).toEqual([]);
});

test('čišćenje teksta i duljina: HTML i KaTeX ne idu u naslov, dugačko pitanje ostaje cijelo u tekstu', async ({ page }) => {
  await lekcija(page, 'flashcards');
  expect(await cisto(page, '<b>Elastičnost</b> \\( \\frac{\\Delta Q}{\\Delta P} \\) <br>i H<sub>2</sub>O')).toBe('Elastičnost Delta Q/Delta P i H2O');
  expect(await cisto(page, 'Koliko je \\( P(Z<z) \\) kad je $5 &amp; $6?')).toBe('Koliko je P(Z<z) kad je $5 & $6?');
  await page.evaluate((x) => { AppState.cards.deck[0].question = 'Dugo pitanje ' + 'riječ '.repeat(60) + x; }, XSS);
  await gumb(page, 'flashcards').click();
  const t = await naslov(page).inputValue();
  expect(t.length).toBeLessThanOrEqual(150);
  expect(t.endsWith('…')).toBe(true);
  expect(await tekst(page).inputValue()).toContain('riječ '.repeat(59) + 'riječ');
  await expect(page.locator('#zajednicaRoot img[src="x"], #zajednicaRoot script')).toHaveCount(0);
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
});

test('kratak pojam dobiva uvod (baza traži barem 5 znakova); izmjena istog početka ostaje', async ({ page }) => {
  await lekcija(page, 'flashcards');
  await page.evaluate(() => { AppState.cards.deck[0].question = 'BDP'; });
  await gumb(page, 'flashcards').click();
  await expect(naslov(page)).toHaveValue('Pitanje o: BDP');
  await page.evaluate(() => { window.SokratMrezaRasprava.otvoriObrazac(AppState.nav.subject); });
  await naslov(page).fill('');
  await tekst(page).fill('Ovo sam sam napisao');
  await page.evaluate(() => goBack());
  await gumb(page, 'flashcards').click();
  await expect(tekst(page)).toHaveValue('Ovo sam sam napisao');
  await expect(naslov(page)).toHaveValue('');
});

test('netaknut početak druga kartica zamjenjuje; izmijenjen samo tekst ili vrsta ostaju', async ({ page }) => {
  await lekcija(page, 'flashcards');
  await stalnaPitanja(page);
  await gumb(page, 'flashcards').click();
  const prvi = await naslov(page).inputValue();
  const druga = async () => {
    await page.evaluate(() => goBack());
    await expect(page.locator('#flashcards')).toHaveClass(/active/);
    await page.locator('#btnNext').click();
    await gumb(page, 'flashcards').click();
    await expect(forma(page)).toBeVisible();
    return cisto(page, await page.evaluate(() => AppState.cards.deck[AppState.cards.index].question));
  };
  const q2 = await druga();
  expect(q2).not.toBe(prvi);
  await expect(naslov(page)).toHaveValue(q2);
  await tekst(page).fill('Moj tekst');
  await forma(page).locator('[data-polje="vrsta"]').selectOption('savjet');
  await druga();
  await expect(naslov(page)).toHaveValue(q2);
  await expect(tekst(page)).toHaveValue('Moj tekst');
  await expect(forma(page).locator('[data-polje="vrsta"]')).toHaveValue('savjet');
});

test('neuspjelo učitavanje druge lekcije: na ekranu je stara, gumb ne pita ni o čemu', async ({ page }) => {
  const st = await lekcija(page, 'flashcards');
  const B = SOKRAT_CATALOG.subjects.find((x) => x.id !== PREDMET.id && x.lessons.length);
  await page.evaluate(() => { window.SokratContent.loadLesson = () => Promise.reject(new Error('mreza')); });
  await idi(page, '#/subject/' + B.id + '/' + B.lessons[0].id + '/flashcards');
  await page.waitForFunction((id) => AppState.nav.subject === id, B.id);
  await expect(page.locator('#studyLoading')).toBeHidden();
  await gumb(page, 'flashcards').click();
  await page.waitForTimeout(700);
  await expect(page).toHaveURL(new RegExp('#/subject/' + B.id + '/'));
  expect(await page.evaluate(() => SokratLoad.imamo('mreza'))).toBe(false);
});

test('nacrt pisan rukom, bez lekcije, dodir ne gazi', async ({ page }) => {
  await lekcija(page, 'flashcards');
  await page.evaluate(() => SokratLoad.paket('mreza').then(() => {
    window.SokratMrezaRasprava.otvoriObrazac(AppState.nav.subject);
    navigateTo('zajednica', { predmet: AppState.nav.subject, rasprava: true });
  }));
  await naslov(page).fill('Moje vlastito pitanje');
  await page.evaluate(() => goBack());
  await gumb(page, 'flashcards').click();
  await expect(naslov(page)).toHaveValue('Moje vlastito pitanje');
});

test('nema gumba u tuđoj snimci (ni u Učenju)', async ({ page }) => {
  const st = await pripremi(page);
  await idi(page, '#/subject/' + encodeURIComponent('objava:' + ID) + '/content/learn');
  await page.waitForFunction(() => window.SokratPitaj && AppState.cards.deck.length > 0);
  await expect(page.locator('#learn')).toHaveClass(/active/);
  await expect(page.locator('#learnContent .learn-card').first()).toBeVisible();
  await expect(page.locator('#learnContent .pitaj-gumb')).toHaveCount(0);
  await expect(page.locator('.pitaj-gumb:visible')).toHaveCount(0);
  await idi(page, adresa('flashcards'));
  await expect(gumb(page, 'flashcards')).toBeVisible();   // i vraća se u katalogu
  expect(st.errors).toEqual([]);
});

test('nema gumba u osobnom materijalu (ni u Učenju), ni poslije lekcije iz kataloga', async ({ page }) => {
  const st = await lekcija(page, 'learn');
  await expect(page.locator('#learnContent .pitaj-gumb').first()).toBeVisible();
  await page.evaluate(() => SokratLoad.paket('materials').then(() => {
    window.SokratMaterials.loadNodeContent = () => Promise.resolve({ tema: { name: 'Moja tema', flashcards: [{ question: 'P', answer: 'O' }] } });
    subjectDataMap['node:x'] = { _node: true, _nodeId: 'x', name: 'Moje', lessons: [{ id: 'content', name: 'Moje' }] };
    lessonCategoryMap['node:x'] = {};
    navigateTo('study', { subject: 'node:x', lesson: 'content', section: 'learn' });
  }));
  await expect(page.locator('#learnContent .learn-card-title')).toContainText('Moja tema');
  await expect(page.locator('#learnContent .pitaj-gumb')).toHaveCount(0);
  await expect(page.locator('.pitaj-gumb:visible')).toHaveCount(0);
  expect(st.errors).toEqual([]);
});

test('gost: dodir otvara prijavu, a poslije nje stoji isti obrazac s istim početkom', async ({ page }) => {
  const st = await lekcija(page, 'flashcards', { gost: true });
  await page.route('https://mrezatest.supabase.co/auth/v1/token**', (r) => r.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r', user: KORISNIK }) }));
  await stalnaPitanja(page);
  const q = await page.evaluate(() => AppState.cards.deck[0].question);
  await gumb(page, 'flashcards').click();
  await expect(page).toHaveURL(RASPRAVA);
  await expect(page.locator('#authModal')).toBeVisible();
  const zapis = await page.evaluate(() => JSON.parse(sessionStorage.getItem('sokrat-pitaj')));
  expect(zapis).toMatchObject({ predmet: PREDMET.id, naslov: await cisto(page, q), ucitanje: await page.evaluate(() => performance.timeOrigin) });
  expect(zapis.kljuc).toContain(PREDMET.id + '|' + LEKCIJA.id + '|flashcards|');
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'b@primjer.hr', password: 'lozinka123' }));
  await expect(naslov(page)).toHaveValue(await cisto(page, q));
  expect(await page.evaluate(() => sessionStorage.getItem('sokrat-pitaj'))).toBeNull();
  expect(args(st, 'rasprava_objavi')).toEqual([]);
  expect(st.errors).toEqual([]);
});

test('gost: zatvoren prozor prijave briše zapis', async ({ page }) => {
  await lekcija(page, 'flashcards', { gost: true });
  await gumb(page, 'flashcards').click();
  await expect(page.locator('#authModal')).toBeVisible();
  expect(await page.evaluate(() => sessionStorage.getItem('sokrat-pitaj'))).not.toBeNull();
  await page.locator('#authModal [data-auth-close]').click();
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('sokrat-pitaj'))).toBeNull();
});

test('poslije prijave: tko je u međuvremenu otišao drugamo, ne biva vraćen na obrazac', async ({ page }) => {
  const st = await pripremi(page, { gost: true });
  await page.route('https://mrezatest.supabase.co/auth/v1/token**', (r) => r.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r', user: KORISNIK }) }));
  let pusti = null;
  await page.route('**/js/mreza-rasprava.js*', (r) => { pusti = () => r.continue(); });
  await page.evaluate((id) => {
    sessionStorage.setItem('sokrat-pitaj', JSON.stringify({ predmet: id, naslov: 'Što je ponuda?', tekst: 't', kljuc: 'k', kada: Date.now(), ucitanje: 1 }));
  }, PREDMET.id);
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'b@primjer.hr', password: 'lozinka123' }));
  await expect.poll(() => !!pusti).toBe(true);
  await page.evaluate(() => navigateTo('about'));
  await pusti();
  await page.evaluate(() => SokratLoad.paket('mreza'));
  await page.waitForTimeout(400);
  await expect(page).toHaveURL(/#\/about$/);
  expect(st.errors).toEqual([]);
});

test('gost: prijava s ponovnim učitavanjem stranice (Google) vraća na obrazac s početkom', async ({ page }) => {
  await page.addInitScript((id) => {
    if (!sessionStorage.getItem('jednom')) {
      sessionStorage.setItem('jednom', '1');
      sessionStorage.setItem('sokrat-pitaj', JSON.stringify({ predmet: id, naslov: 'Što je ponuda?', tekst: 'Iz lekcije\n\n', kljuc: 'k', kada: Date.now(), ucitanje: 1 }));
    }
  }, PREDMET.id);
  const st = await pripremi(page);
  await expect(page).toHaveURL(RASPRAVA);
  await expect(naslov(page)).toHaveValue('Što je ponuda?');
  await expect(tekst(page)).toHaveValue('Iz lekcije\n\n');
  expect(st.errors).toEqual([]);
});

test('320 px: meta barem 44 px, ne prekriva kontrole, bez vodoravnog pomaka', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await lekcija(page, 'flashcards');
  for (const [mod, kontrole] of [['flashcards', '#flashcard, #flashcards .control-btn'], ['quiz', '#quiz .quiz-nav-btn, #quiz .answer-btn'], ['fill', '#fill .control-btn, #fill .fill-card'], ['learn', '#learn .learn-card-content']]) {
    await page.evaluate((m) => { switchSection(m); if (m === 'quiz') startQuiz(); }, mod);
    const g = gumb(page, mod);
    await g.scrollIntoViewIfNeeded();
    const b = await g.boundingBox();
    expect(b.height, mod).toBeGreaterThanOrEqual(44);
    const preklapa = await page.locator(kontrole).evaluateAll((els, r) => els.filter((e) => e.offsetParent).filter((e) => {
      const k = e.getBoundingClientRect();
      return k.left < r.x + r.width && k.right > r.x && k.top < r.y + r.height && k.bottom > r.y;
    }).map((e) => e.id || e.className), b);
    expect(preklapa, mod).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), mod).toBeLessThanOrEqual(320);
  }
});
