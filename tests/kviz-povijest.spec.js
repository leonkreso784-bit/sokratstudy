// Issue #34 — Natrag usred kviza vodio je na naslovnicu, a Naprijed vraćao resetiran kviz.
// Tvrdi ISHOD za korisnika: gdje se nađe nakon Natrag, i je li kviz isti nakon Naprijed.
// Mod se otvara pravim klikom na tab (kao korisnik), ne pozivom funkcije.
const { test, expect } = require('@playwright/test');

const PREDMET = 'statistics';

async function udiULekciju(page) {
  await page.goto('/');
  await page.waitForFunction(() => window.AppState && window.SokratCatalog || window.SOKRAT_CATALOG);
  const lekcija = await page.evaluate((id) => {
    const x = SokratCatalog.getSubject(id);
    return x.lessons[0].id;
  }, PREDMET);
  await page.evaluate(([s, l]) => navigateTo('study', { subject: s, lesson: l }), [PREDMET, lekcija]);
  await page.waitForFunction(() => AppState.nav.page === 'study' && document.querySelector('#home.active') && AppState.nav.data && Object.keys(AppState.nav.data).length, null, { timeout: 20000 });
  return lekcija;
}

const stanje = (page) => page.evaluate(() => ({
  page: AppState.nav.page, section: AppState.nav.section, hash: location.hash,
}));

test('Natrag iz moda vodi na početnu lekcije, a ne na naslovnicu', async ({ page }) => {
  const lekcija = await udiULekciju(page);
  const baza = '#/subject/' + PREDMET + '/' + lekcija;
  expect((await stanje(page)).hash).toBe(baza);

  for (const mod of ['flashcards', 'quiz', 'fill', 'learn']) {
    await page.evaluate((m) => document.querySelector('.study-nav-btn[data-section="' + m + '"]').click(), mod);
    await page.waitForFunction((m) => AppState.nav.section === m, mod);
    await page.goBack();
    await page.waitForFunction(() => AppState.nav.section === 'home');
    const s = await stanje(page);
    expect(s.page, 'mod ' + mod).toBe('study');
    expect(s.hash).toBe(baza);
    await expect(page.locator('#home')).toHaveClass(/active/);
  }
});

test('prebacivanje između modova ne puni povijest: jedan Natrag vodi na početnu', async ({ page }) => {
  const lekcija = await udiULekciju(page);
  for (const mod of ['flashcards', 'quiz', 'fill']) {
    await page.evaluate((m) => document.querySelector('.study-nav-btn[data-section="' + m + '"]').click(), mod);
    await page.waitForFunction((m) => AppState.nav.section === m, mod);
  }
  await page.goBack();
  await page.waitForFunction(() => AppState.nav.section === 'home');
  const s = await stanje(page);
  expect(s.page).toBe('study');
  expect(s.hash).toBe('#/subject/' + PREDMET + '/' + lekcija);
});

test('nedovršeni kviz preživi Natrag pa Naprijed (isto pitanje, isti rezultat)', async ({ page }) => {
  await udiULekciju(page);
  await page.evaluate(() => document.querySelector('.study-nav-btn[data-section="quiz"]').click());
  await page.waitForFunction(() => AppState.nav.section === 'quiz');
  await page.evaluate(() => startQuiz());
  await page.waitForSelector('#quizGame .answer-btn');
  // odgovori na prvo pitanje, idi na sljedeće → u kvizu smo na indeksu 1 s jednim odgovorom
  await page.locator('#quizGame .answer-btn').first().click();
  await page.evaluate(() => quizNext());
  const prije = await page.evaluate(() => ({
    index: AppState.quiz.index, correct: AppState.quiz.correct, wrong: AppState.quiz.wrong,
    n: AppState.quiz.questions.length, tekst: document.querySelector('#quizGame').innerText,
  }));
  expect(prije.index).toBe(1);

  await page.goBack();
  await page.waitForFunction(() => AppState.nav.section === 'home');
  await page.goForward();
  await page.waitForFunction(() => AppState.nav.section === 'quiz');

  const poslije = await page.evaluate(() => ({
    index: AppState.quiz.index, correct: AppState.quiz.correct, wrong: AppState.quiz.wrong,
    n: AppState.quiz.questions.length, tekst: document.querySelector('#quizGame').innerText,
    igra: !document.getElementById('quizGame').hidden && getComputedStyle(document.getElementById('quizGame')).display !== 'none',
  }));
  expect(poslije.index).toBe(prije.index);
  expect(poslije.correct).toBe(prije.correct);
  expect(poslije.wrong).toBe(prije.wrong);
  expect(poslije.n).toBe(prije.n);
  expect(poslije.tekst).toBe(prije.tekst);
  expect(poslije.igra).toBe(true);
});

test('tabovi rade odmah i nakon Natrag; deep-link na mod ostaje u modu', async ({ page }) => {
  const lekcija = await udiULekciju(page);
  await page.evaluate(() => document.querySelector('.study-nav-btn[data-section="learn"]').click());
  await page.goBack();
  await page.waitForFunction(() => AppState.nav.section === 'home');
  await page.evaluate(() => document.querySelector('.study-nav-btn[data-section="fill"]').click());
  await page.waitForFunction(() => AppState.nav.section === 'fill');
  expect((await stanje(page)).hash).toBe('#/subject/' + PREDMET + '/' + lekcija + '/fill');

  await page.goto('/#/subject/' + PREDMET + '/' + lekcija + '/quiz');
  await page.reload();
  await page.waitForFunction(() => AppState.nav.page === 'study' && AppState.nav.section === 'quiz', null, { timeout: 20000 });
  expect((await stanje(page)).hash).toBe('#/subject/' + PREDMET + '/' + lekcija + '/quiz');
});

test('tab „Početna" iz moda: JEDAN Natrag napušta lekciju, povijest ne raste', async ({ page }) => {
  await udiULekciju(page);
  const duljina0 = await page.evaluate(() => history.length);
  await page.evaluate(() => document.querySelector('.study-nav-btn[data-section="quiz"]').click());
  await page.waitForFunction(() => AppState.nav.section === 'quiz');
  const duljinaMod = await page.evaluate(() => history.length);
  expect(duljinaMod).toBe(duljina0 + 1);
  await page.evaluate(() => document.querySelector('.study-nav-btn[data-section="home"]').click());
  await page.waitForFunction(() => AppState.nav.section === 'home');
  await page.waitForTimeout(300);
  // Natrag je vratio KORAK (history.back), ne dodao unos.
  expect(await page.evaluate(() => history.length)).toBe(duljinaMod);
  expect((await stanje(page)).page).toBe('study');
  await page.goBack();
  await page.waitForFunction(() => AppState.nav.page !== 'study');
  expect((await stanje(page)).page).not.toBe('study');
});

test('reload u modu pa tab „Početna": i dalje JEDAN Natrag napušta lekciju', async ({ page }) => {
  // Preglednik čuva history.state kroz reload, a brojač dubine u JS-u ne — odluka mora čitati stanje.
  await udiULekciju(page);
  await page.evaluate(() => document.querySelector('.study-nav-btn[data-section="quiz"]').click());
  await page.waitForFunction(() => AppState.nav.section === 'quiz');
  const duljinaMod = await page.evaluate(() => history.length);
  await page.reload();
  await page.waitForFunction(() => AppState.nav.page === 'study' && AppState.nav.section === 'quiz', null, { timeout: 20000 });
  await page.evaluate(() => document.querySelector('.study-nav-btn[data-section="home"]').click());
  // povratak je history.back() preko granice dokumenta (reload ga je napravio novim) → čekaj da
  // traversal STVARNO završi: unos početne nema oznaku moda, a AppState je opet podignut
  await page.waitForFunction(() => typeof AppState !== 'undefined' && AppState.nav.section === 'home' && history.state && !history.state.sokratMod, null, { timeout: 20000 });
  expect(await page.evaluate(() => history.length)).toBe(duljinaMod);
  await page.goBack();
  // povratak nakon reloada prelazi granicu dokumenta → stranica se učita iznova; čekaj da AppState postoji
  await page.waitForFunction(() => typeof AppState !== 'undefined' && AppState.nav && AppState.nav.page !== 'study', null, { timeout: 20000 });
  expect((await stanje(page)).page).not.toBe('study');
});
