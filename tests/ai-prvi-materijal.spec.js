// MREŽA 1/7 — PRVI MATERIJAL BEZ PRAZNOG EKRANA: poslije spajanja AI-ja prozor kaže što mu reći, a polica
// sama najavi materijal kad ga AI preda.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU (`helpers/mreza-lazni`). Lažna baza ovdje PRIMJENJUJE filtre koje klijent
// pošalje (`client_id`, `edited_at`): bez toga bi test bio zelen i kad bi se najavljivao ručni upis.
// Čekanje od 20 s se ne čeka: krug pokreće povratak u karticu (`visibilitychange`), isti kao kod korisnika.
const { test, expect } = require('@playwright/test');
const { PROJEKT, pripremi } = require('./helpers/mreza-lazni');

const MAPA = '55555555-5555-4555-8555-555555555555';
const NOVI = '66666666-6666-4666-8666-666666666666';
const IME = '<img src=x onerror="window.__pwned=1">Marketing';
const cvor = (id, kind, name, parent) => ({ id, parent_id: parent || null, kind, name, position: 0, icon: null, color: null, cover_path: null, created_at: new Date().toISOString(), deleted_at: null, node_content: null });

async function polica(page, o = {}) {
  const st = await pripremi(page);
  const b = { veze: o.veze || [], cvorovi: [cvor(MAPA, 'folder', 'Ispiti')], upisi: [], upita: 0 };
  await page.route(PROJEKT + '/auth/v1/user/oauth/grants**', (r) => r.fulfill({ json: b.veze }));
  await page.route(PROJEKT + '/rest/v1/nodes?**', (r) => r.fulfill({
    json: b.cvorovi, headers: { 'content-range': '0-' + (b.cvorovi.length - 1) + '/' + b.cvorovi.length, 'access-control-expose-headers': 'content-range', 'access-control-allow-origin': '*' } }));
  await page.route(PROJEKT + '/rest/v1/node_content_versions?**', (r) => {
    b.upita++;
    const q = new URL(r.request().url()).searchParams;
    const od = Date.parse(String(q.get('edited_at')).replace(/^gt\./, ''));
    const samoAi = q.get('client_id') === 'not.is.null';
    r.fulfill({ json: b.upisi.filter((u) => (!samoAi || u.client_id) && Date.parse(u.edited_at) > od).sort((x, y) => y.id - x.id) });
  });
  b.predaj = (id, client, name) => {
    b.cvorovi.push(cvor(NOVI, 'study', name || 'Marketing', MAPA));
    b.upisi.push({ id, node_id: NOVI, client_id: client, edited_at: new Date().toISOString(), nodes: { created_at: new Date().toISOString() } });
  };
  await page.evaluate(() => navigateTo('materials'));
  await expect(page.locator('.mm-row--folder')).toBeVisible();
  return Object.assign(b, { st });
}
const povratak = (page) => page.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); });
const ceka = (page) => page.evaluate(() => localStorage.setItem('sokrat-cai-ceka', String(Date.now())));
const CLAUDE = [{ client: { id: 'c', name: 'Claude' }, scopes: [], granted_at: '2026-12-25T10:00:00Z' }];

test('povratak iz AI-ja: koraci se zamijene porukom, a gumb na polici postane prečac', async ({ page }) => {
  const b = await polica(page);
  await page.click('[data-cai-entry]');
  await expect(page.locator('#caiModal .cai__steps')).toBeVisible();
  await povratak(page);                                    // veze još nema → koraci ostaju
  await page.waitForTimeout(300);
  await expect(page.locator('#caiModal .cai__steps')).toBeVisible();

  b.veze = CLAUDE;
  await povratak(page);
  await expect(page.locator('#caiModal [data-cai-msg]')).toHaveText('Napravi Sokrat materijal od ovih bilješki. Obuhvati cijeli izvor.');
  await expect(page.locator('#caiTitle')).toBeFocused();
  await expect(page.locator('#caiModal .cai__open')).toHaveAttribute('href', 'https://claude.ai/new');
  await expect(page.locator('#materials-page a.cai-entry')).toHaveCount(1);

  expect(await page.evaluate(() => localStorage.getItem('sokrat-cai-ceka'))).toBeNull();
  await page.click('[data-cai-copy-msg]');
  expect(await page.evaluate(() => Number(localStorage.getItem('sokrat-cai-ceka')))).toBeGreaterThan(0);
  await page.click('#caiModal .cai__shelf');
  await expect(page.locator('#caiModal')).not.toHaveClass(/is-open/);
  await expect(page.locator('#materials-page')).toHaveClass(/active/);
  expect(b.st.errors).toEqual([]);
});

test('naslovnica: „Moja polica" iz prozora vodi na policu; već spojen AI odmah dobiva poruku', async ({ page }) => {
  await polica(page, { veze: CLAUDE });
  await page.evaluate(() => navigateTo('landing'));
  await page.evaluate(() => window.SokratConnectAi.otvori(undefined, 'hero'));
  await expect(page.locator('#caiModal [data-cai-msg]')).toBeVisible();
  await page.click('#caiModal .cai__shelf');
  await expect(page.locator('#materials-page')).toHaveClass(/active/);
});

test('„Što mu reći" uz prečac otvara poruku; „Spoji drugi AI" u prozoru vraća korake', async ({ page }) => {
  await polica(page, { veze: CLAUDE });
  await page.click('[data-cai-what]');
  await expect(page.locator('#caiModal [data-cai-msg]')).toBeVisible();
  await page.click('#caiModal [data-cai-other]');
  await expect(page.locator('#caiModal .cai__steps')).toBeVisible();
  await expect(page.locator('#caiModal [data-cai-app="chatgpt"]')).toHaveAttribute('aria-selected', 'true');
  await povratak(page);                                    // Claude je spojen, ali korisnik spaja ChatGPT
  await page.waitForTimeout(300);
  await expect(page.locator('#caiModal .cai__steps')).toBeVisible();
});

test('AI preda materijal: polica ga sama pokaže u zatvorenoj mapi, jednom, a ime je tekst', async ({ page }) => {
  const b = await polica(page);
  await ceka(page);
  await povratak(page);
  await expect.poll(() => b.upita).toBeGreaterThan(0);
  await expect(page.locator('[data-mm-stigao]')).toBeHidden();

  b.predaj(7, 'claude', IME);
  await povratak(page);
  await expect(page.locator('.mm-stigao__tekst')).toHaveText('Tvoj AI je dodao „' + IME + '“.');
  await expect(page.locator('.mm-row--study[data-mm-id="' + NOVI + '"]')).toBeVisible();   // mapa se otvorila
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();

  await page.click('[data-stigao-x]');
  await povratak(page);
  await page.waitForTimeout(300);
  await expect(page.locator('[data-mm-stigao]')).toBeHidden();
  expect(b.st.errors).toEqual([]);
});

// ⚠️ Materijal mora imati SADRŽAJ: prazan namjerno ide u uređivač (`js/ucenje.js`, S/2), pa je test s praznim
// prolazio samo kad bi uhvatio stranicu za učenje prije preusmjeravanja (CI 31.12.; lokalno 2 pada od 25).
test('„Uči" u traci otvara taj materijal', async ({ page }) => {
  const b = await polica(page);
  await page.route(PROJEKT + '/rest/v1/node_content?**', (r) => r.fulfill({
    json: { payload: { tema: { name: 'Marketinški splet', flashcards: [{ question: 'Što je 4P?', answer: 'Proizvod, cijena, mjesto, promocija' }] } } } }));
  await ceka(page);
  b.predaj(7, 'claude');
  await povratak(page);
  await page.click('[data-stigao-uci]');
  await expect(page.locator('#study-page')).toHaveClass(/active/);
  await expect(page.locator('#study-page')).toContainText('Marketinški splet');   // sadržaj je stigao, dakle nije otišao u uređivač
  expect(page.url()).not.toContain('editor.html');
});

test('ručni upis se ne najavljuje; bez čekanja polica bazu ne pita', async ({ page }) => {
  const b = await polica(page);
  await povratak(page);
  await page.waitForTimeout(300);
  expect(b.upita).toBe(0);
  await ceka(page);
  b.predaj(7, null);
  await povratak(page);
  await expect.poll(() => b.upita).toBeGreaterThan(0);
  await page.waitForTimeout(300);
  await expect(page.locator('[data-mm-stigao]')).toBeHidden();
});

test('dok korisnik upisuje ime, polica se ne precrta; poslije odustajanja najava stigne', async ({ page }) => {
  const b = await polica(page);
  await ceka(page);
  await page.evaluate(() => window.SokratMaterials.startCreate(null, 'folder'));
  await page.fill('[data-mm-input]', 'Moja nova mapa');
  b.predaj(7, 'claude');
  await povratak(page);
  await page.waitForTimeout(300);
  await expect(page.locator('[data-mm-input]')).toHaveValue('Moja nova mapa');
  await page.keyboard.press('Escape');
  await povratak(page);
  await expect(page.locator('.mm-stigao__tekst')).toBeVisible();
});

test('320 px: prozor s porukom i traka stanu, dodirne plohe su barem 44 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const b = await polica(page, { veze: CLAUDE });
  await page.click('[data-cai-what]');
  await expect(page.locator('#caiModal [data-cai-msg]')).toBeVisible();
  const mjere = (sel) => page.locator(sel).evaluateAll((g) => g.map((x) => { const r = x.getBoundingClientRect(); return { h: Math.round(r.height), desno: r.right <= 320, lijevo: r.left >= 0 }; }));
  const provjeri = async (sel) => { const m = await mjere(sel); expect(m.length).toBeGreaterThan(0); for (const x of m) expect(x).toEqual({ h: expect.any(Number), desno: true, lijevo: true }); expect(Math.min(...m.map((x) => x.h))).toBeGreaterThanOrEqual(44); };
  await provjeri('#caiModal button, #caiModal .cai__actions a');
  await page.click('.cai__more [data-cai-close]');
  await ceka(page);
  b.predaj(7, 'claude', 'Vrlo dugačak naziv materijala o međunarodnom marketingu u turizmu');
  await povratak(page);
  await expect(page.locator('.mm-stigao__tekst')).toBeVisible();
  await provjeri('[data-mm-stigao] button');
  const redak = await page.locator('[data-mm-stigao] button').evaluateAll((g) => g.map((x) => { const r = x.getBoundingClientRect(); return Math.round(r.top + r.height / 2); }));
  expect(Math.abs(redak[0] - redak[1]), '„×" je pao u drugi red').toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
