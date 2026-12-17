const { test, expect } = require('@playwright/test');

test('empty quiz and fill offer the personal-material editor, and recover with questions', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('sokrat-cookie-consent', 'denied'));
  await page.goto('/');
  await page.waitForFunction(() => window.SOKRAT_CATALOG && window.navigateTo);
  await page.evaluate(() => window.navigateTo('study', { subject: 'sit', lesson: 'first-midterm' }));
  await page.waitForFunction(() => window.isSubjectContentLoaded && window.isSubjectContentLoaded('sit'));
  await page.waitForFunction(() => typeof window.startQuickQuiz === 'function' && typeof window.initFill === 'function');
  await page.waitForSelector('#quizCategory option[value="all"]', { state: 'attached' });

  await page.evaluate(() => {
    window.AppState.nav.subject = 'node:material 1';
    window.AppState.nav.category = 'all';
    window.AppState.nav.data = { chapter: {
      name: 'Chapter', flashcards: [{ question: 'Card', answer: 'Answer' }], quiz: [], fillBlanks: []
    } };
    document.querySelector('#quizCategory').value = 'all';
    window.startQuickQuiz();
  });
  await expect(page.locator('#quizResults')).toBeHidden();
  await expect(page.locator('#quizEmpty')).toContainText('No quiz questions yet.');
  await expect(page.locator('#quizEmpty a')).toHaveAttribute('href', 'editor.html?node=material%201');
  await expect(page.locator('#quiz')).not.toContainText('NaN');

  await page.evaluate(() => window.initFill());
  await expect(page.locator('#fillSentence')).toContainText('No fill-in questions yet.');
  await expect(page.locator('#fillSentence a')).toHaveAttribute('href', 'editor.html?node=material%201');
  await expect(page.locator('#fillProgress')).toHaveText('0 / 0');
  await expect(page.locator('#btnSkip')).toBeDisabled();

  await page.evaluate(() => {
    const chapter = window.AppState.nav.data.chapter;
    chapter.quiz = [{ question: 'Question?', options: ['Yes', 'No'], correct: 0 }];
    chapter.fillBlanks = [{ sentence: 'Say _______.', answer: 'yes' }];
    window.startQuiz();
    window.initFill();
  });
  await expect(page.locator('#quizEmpty')).toBeHidden();
  await expect(page.locator('#quizGame')).toBeVisible();
  await expect(page.locator('#fillProgress')).toHaveText('1 / 1');
  await expect(page.locator('#btnSkip')).toBeEnabled();
});
