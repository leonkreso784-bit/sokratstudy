const { test, expect } = require('@playwright/test');

test('browser Back returns to lesson home and Forward resumes an unfinished quiz', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('sokrat-cookie-consent', 'denied'));
  await page.goto('/');
  await page.waitForFunction(() => window.SOKRAT_CATALOG && window.navigateTo);
  await page.evaluate(() => window.navigateTo('study', { subject: 'sit', lesson: 'first-midterm' }));
  await page.waitForSelector('#quizCategory option[value="all"]', { state: 'attached' });
  await page.evaluate(() => window.startQuickQuiz());
  await expect(page.locator('#quizGame')).toBeVisible();
  const correctIndex = await page.evaluate(() => window.AppState.quiz.shuffledCorrectIndex);
  await page.locator('.answer-btn').nth(correctIndex).click();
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

test('in-app Back skips visited modes, then leaves the lesson', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('sokrat-cookie-consent', 'denied'));
  await page.goto('/');
  await page.waitForFunction(() => window.SOKRAT_CATALOG && window.navigateTo);
  await page.evaluate(() => {
    navigateTo('lessons', { subject: 'sit' });
    navigateTo('study', { subject: 'sit', lesson: 'first-midterm' });
  });
  await expect(page.locator('#home')).toBeVisible();
  const depth = await page.evaluate(() => history.length);
  for (const section of ['quiz', 'fill']) {
    await page.locator(`button[data-section="${section}"]:visible`).first().click();
    await expect(page.locator(`#${section}`)).toBeVisible();
  }
  expect(await page.evaluate(() => history.length)).toBe(depth + 1);
  await page.locator('#pathbarBack').click();
  await expect(page.locator('#home')).toBeVisible();
  await page.locator('#pathbarBack').click();
  await expect(page.locator('#lessons-page')).toHaveClass(/\bactive\b/);
});

test('a failed lesson load cannot reuse the preceding lesson on a history route', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('sokrat-cookie-consent', 'denied'));
  await page.goto('/');
  await page.waitForFunction(() => window.SOKRAT_CATALOG && window.navigateTo);
  await page.evaluate(() => navigateTo('study', { subject: 'sit', lesson: 'first-midterm' }));
  await expect(page.locator('#home')).toBeVisible();
  await page.evaluate(() => {
    const original = SokratContent.loadLesson;
    let first = true;
    SokratContent.loadLesson = async function (subject, lesson) {
      if (lesson === 'second-midterm' && first) {
        first = false;
        throw new Error('Fixture: lesson load failed');
      }
      return original.call(this, subject, lesson);
    };
    navigateTo('study', { subject: 'sit', lesson: 'second-midterm' });
  });
  await expect(page.locator('#studyLoading')).toBeHidden();
  expect(await page.evaluate(() => AppState.nav.data)).toEqual({});
  await expect(page.locator('#home')).toBeHidden();
  await page.goBack();
  await page.waitForFunction(() => AppState.nav.lesson === 'first-midterm' && Object.keys(AppState.nav.data).length);
  await page.goForward();
  await page.waitForFunction(() => AppState.nav.lesson === 'second-midterm' && Object.keys(AppState.nav.data).length);
  await expect(page.locator('#home')).toBeVisible();
});
