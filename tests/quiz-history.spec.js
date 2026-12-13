const { test, expect } = require('@playwright/test');

test('browser Back returns to lesson home and Forward resumes an unfinished quiz', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('sokrat-cookie-consent', 'denied'));
  await page.goto('/');
  await page.waitForFunction(() => window.SOKRAT_CATALOG && window.navigateTo);
  await page.evaluate(() => window.navigateTo('study', { subject: 'sit', lesson: 'first-midterm' }));
  await page.waitForSelector('#quizCategory option[value="all"]', { state: 'attached' });
  await page.evaluate(() => window.startQuickQuiz());
  await expect(page.locator('#quizGame')).toBeVisible();
  await page.locator('.answer-btn').first().click();
  await page.waitForFunction(() => window.AppState.quiz.index === 1);
  const before = await page.evaluate(() => ({
    index: window.AppState.quiz.index,
    answers: window.AppState.quiz.answers,
    correct: window.AppState.quiz.correct,
    wrong: window.AppState.quiz.wrong,
    question: document.getElementById('questionText').textContent
  }));
  await page.goBack();
  await page.waitForFunction(() => window.AppState.nav.page === 'study' && window.AppState.nav.section === 'home');
  await expect(page.locator('#home')).toBeVisible();
  await page.goForward();
  await page.waitForFunction(() => window.AppState.nav.page === 'study' && window.AppState.nav.section === 'quiz');
  await expect(page.locator('#quizGame')).toBeVisible();
  const after = await page.evaluate(() => ({
    index: window.AppState.quiz.index,
    answers: window.AppState.quiz.answers,
    correct: window.AppState.quiz.correct,
    wrong: window.AppState.quiz.wrong,
    question: document.getElementById('questionText').textContent
  }));
  expect(after).toEqual(before);
});
