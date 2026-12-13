const { test, expect } = require('@playwright/test');
const path = require('path');

for (const lang of ['en', 'hr']) {
  test('personal material editor and add-card flow use ' + lang, async ({ page }) => {
    await page.goto('/missing-editor-language-test');
    await page.setContent('<div id="editor-page" class="active"></div>');
    await page.evaluate((language) => {
      localStorage.setItem('sokrat-ui-lang', language);
      window.SokratAdmin = {};
      window.SokratAuth = { getClient: () => ({ from: () => ({ select: () => ({ eq: () => ({
        single: async () => ({ data: { payload: {}, version: 1 }, error: null })
      }) }) }) }) };
      customElements.define('sokrat-modal', class extends HTMLElement {
        open() { this.setAttribute('open', ''); }
        close() { this.removeAttribute('open'); }
      });
    }, lang);
    for (const file of ['i18n.js', 'draft-store.js', 'admin.js', 'admin-editors.js', 'studio.js']) {
      await page.addScriptTag({ path: path.join(__dirname, '..', 'js', file) });
    }
    await page.evaluate(() => {
      window.navigateTo = () => window.SokratStudio.render();
      return window.SokratStudio.openNode('language-test', 'Material');
    });
    await expect(page.locator('#stEdit')).toHaveText(lang === 'en' ? 'Edit' : 'Uredi');
    await page.click('#stEdit');
    await page.locator('#stCanvas [data-st-addcat]').first().click();
    await page.locator('#stTabs [data-mode="cards"]').click();
    const add = page.locator('#stCanvas [data-admin-add][data-type="flashcard"]');
    await expect(add).toContainText(lang === 'en' ? 'Add flashcard' : 'Dodaj karticu');
    await add.click();
    await expect(page.locator('#adminEditTitle')).toContainText(lang === 'en' ? 'Add flashcard' : 'Dodaj karticu');
    await page.fill('#adminEditQ', 'Question?');
    await page.fill('#adminEditA', 'Answer');
    await page.click('#adminEditSave');
    await expect(page.locator('#stCanvas')).toContainText('Question?');
    if (lang === 'en') {
      const text = await page.locator('#editor-page').innerText();
      expect(text).not.toMatch(/Uredi|Dodaj|Kartice|Spremljeno|objavljeno|izmjena/);
    }
  });
}
