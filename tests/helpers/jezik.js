// Pomoćnik za izbornik jezika (issue #65): gumb `[data-action="toggleUiLang"]` otvara izbornik,
// a jezik se bira stavkom `[role="menuitemradio"][data-lang]`. Zamjena za stari „klik = prebaci HR/EN".
/**
 * @param {import('@playwright/test').Page} page
 * @param {string} okidac selektor gumba (zadano: prvi gumb za jezik na stranici)
 * @param {'hr'|'en'|'it'|'de'} jezik
 */
async function odaberiJezik(page, okidac, jezik) {
  await page.locator(okidac || '[data-action="toggleUiLang"]').first().click();
  await page.locator('.lang-menu-item[data-lang="' + jezik + '"]').click();
}
module.exports = { odaberiJezik };
