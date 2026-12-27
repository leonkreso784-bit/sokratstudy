// Privola na traci vrijedi samo za mjerenje: privacy.html kaže da oglasnih kolačića nema.
const { test, expect } = require('@playwright/test');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

test('„Prihvaćam" odobri analitiku, a oglasne privole ostaju odbijene', async ({ page }) => {
  await page.route(/googletagmanager\.com/, (route) => route.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-cookie-consent', 'granted'); } catch (e) { /* privatni način */ } });
  await page.goto('/');
  // i ulaz u Školu pa izlaz (`postaviSkolu`) smije dirati samo mjerenje
  await page.evaluate(() => { location.hash = '#/skola'; });
  await expect(page.locator('#skola-page')).toHaveClass(/active/);
  const privole = () => page.evaluate(() => window.dataLayer.map((a) => Array.from(a)).filter((a) => a[0] === 'consent').map((a) => [a[1], a[2]]));
  const zadnja = async () => (await privole()).pop()[1].analytics_storage;
  await expect.poll(zadnja).toBe('denied');
  await page.evaluate(() => { location.hash = '#/'; });
  await expect.poll(zadnja).toBe('granted');
  const sve = await privole();
  expect(sve[0][1]).toMatchObject({ ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  const izmjene = sve.slice(1).map((p) => p[1]);
  expect(izmjene.some((p) => p.analytics_storage === 'granted')).toBe(true);
  expect(izmjene.flatMap((p) => Object.keys(p)).filter((k) => k !== 'analytics_storage')).toEqual([]);
});
