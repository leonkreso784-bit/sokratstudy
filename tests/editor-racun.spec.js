// `editor.html` I PROMJENA RAČUNA: odjava ili drugi račun (i u drugoj kartici) isprazni administratorsku stranicu
// i Studio. Red prijava ima svoj spec (`mreza-admin-racun.spec.js`); ovdje je sve ostalo na stranici.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU. Račun se mijenja PRAVIM putem (supabase-js → `onAuthStateChange`).
// ⚠️ Stranica se poslije pražnjenja ponovno učitava, pa se zatečeno stanje mjeri na čuvaru, ne na vremenu.
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const ADMIN = '00000000-0000-4000-8000-00000000abcd';
const DRUGI = '00000000-0000-4000-8000-00000000dcba';
const CVOR = '22222222-2222-4222-8222-222222222222';
const PREDMET = 'accounting', LEKCIJA = 'first-midterm';
const IME = 'TAJNI_MATERIJAL_51', SEKCIJA = 'TAJNA_SEKCIJA_52', KARTICA = 'TAJNA_KARTICA_53', IZMJENA = 'IZMJENA_54';
const PAYLOAD = { a: { name: SEKCIJA, icon: 'fa-book', color: '#6366f1', learn: { title: 'L', blocks: [{ id: 'b1', type: 'paragraph', text: 'tekst' }] },
  flashcards: [{ id: 'k1', question: KARTICA, answer: 'odgovor' }], quiz: [], fillBlanks: [] } };

const korisnik = (id) => ({ id, aud: 'authenticated', role: 'authenticated', email: id.slice(-4) + '@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} });
const sesija = (id) => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r-' + id, user: korisnik(id) });

async function pripremi(context, page) {
  const st = { tko: ADMIN, errors: [], dijalozi: 0, pozivi: [] };
  page.on('pageerror', (e) => st.errors.push(e.message));
  page.on('dialog', (d) => { st.dijalozi++; d.accept().catch(() => {}); });      // „napustiti stranicu?" se ne smije pojaviti
  await context.route(PROJEKT + '/**', async (route) => {
    const zahtjev = route.request(), u = new URL(zahtjev.url());
    const jedan = /pgrst\.object/.test(zahtjev.headers().accept || '');
    const json = (tijelo) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(tijelo) });
    if (u.pathname === '/auth/v1/token') return json(sesija(st.tko));
    if (u.pathname === '/auth/v1/user') return json(korisnik(st.tko));
    const put = u.pathname.replace('/rest/v1/', '');
    st.pozivi.push(put);
    if (put === 'rpc/is_admin') return json(st.tko === ADMIN);
    if (put === 'subject_content') return json(jedan ? { payload: PAYLOAD, version: 1 } : await varovi(page));
    if (put === 'nodes') return json(st.tko === ADMIN ? [{ name: IME }] : []);
    if (put === 'node_content') return json({ payload: PAYLOAD, version: 1 });
    return json([]);
  });
  await context.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (!localStorage.getItem('posijano')) {
        localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
        localStorage.setItem('posijano', '1');
      }
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, sesija(ADMIN)]);
  return st;
}
/** Baza vraća podmetnuti sadržaj za SVE varijable predmeta. */
const varovi = (page) => page.evaluate(([id, p]) => Array.from(new Set(Object.values(SokratCatalog.getSubject(id).content.resolve)))
  .map((v) => ({ var_name: v, payload: p })), [PREDMET, PAYLOAD]);

const cuvar = (page) => page.locator('#edGuardMsg');
const natrag = (page) => page.locator('#edGuardBack');
const skice = (page) => page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('sokrat-draft:')).map((k) => localStorage.getItem(k)).join('\n'));

/** Odjava u DRUGOJ kartici istog preglednika. */
async function odjaviDrugdje(context) {
  const druga = await context.newPage();
  await druga.goto('/editor.html');
  await druga.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getUser());
  await druga.evaluate(() => { window.__stara = true; SokratAuth.signOut(); });
  await druga.waitForFunction(() => !window.__stara && typeof SokratAuth !== 'undefined' && !!SokratAuth.getClient());   // i ona se ponovno učita
  return druga;
}
const prijaviSe = async (page, st, id) => {
  st.tko = id;
  await page.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getClient());
  await page.evaluate(() => { SokratAuth.getClient().auth.signInWithPassword({ email: 'a@primjer.hr', password: 'lozinka123' }); });
};
async function ocekujPrazno(page, st, poruka) {
  await expect(natrag(page)).toBeVisible({ timeout: 30000 });
  await expect(cuvar(page)).toHaveText(poruka);
  const s = await page.evaluate(() => ({ admin: document.getElementById('adminContent').innerHTML.trim(), studio: document.getElementById('editor-page').innerHTML.trim(),
    mrvica: document.getElementById('crumbs').textContent.trim(), aktivne: document.querySelectorAll('#admin-page.active, #editor-page.active').length, tekst: document.body.textContent }));
  expect([s.admin, s.studio, s.mrvica, s.aktivne]).toEqual(['', '', '', 0]);
  for (const t of [IME, SEKCIJA, KARTICA, IZMJENA]) expect(s.tekst).not.toContain(t);
  expect(st.dijalozi).toBe(0);
  expect(st.errors).toEqual([]);
}
const ODJAVLJEN = 'Za uređivanje se treba prijaviti.';

async function otvoriLekciju(page) {
  await page.locator('#adminSubjectSel').selectOption(PREDMET);
  await page.locator('#adminLessonSel').selectOption(LEKCIJA);
  await expect(page.locator('#adminCards')).toContainText(KARTICA);
}

test('stari admin: odjava u drugoj kartici isprazni karticu lekcije, traku i otvoren uređivač, a skica ostane na uređaju', async ({ context, page }) => {
  const st = await pripremi(context, page);
  await page.goto('/editor.html?view=admin');
  await expect(page.locator('#adminSubjectSel')).toBeVisible({ timeout: 30000 });
  await otvoriLekciju(page);
  await page.locator('#adminDraftBtn').click();
  await expect(page.locator('#adminDiscardBtn')).toBeVisible();
  await page.evaluate((n) => SokratAdmin.studioBridge.applyOp({ type: 'updateCategory', catId: 'a', patch: { name: n } }), IZMJENA);
  await page.locator('[data-admin-edit][data-type="flashcard"]').first().click();
  await expect(page.locator('sokrat-modal.is-open')).toHaveCount(1);

  const druga = await odjaviDrugdje(context);
  await ocekujPrazno(page, st, ODJAVLJEN);
  expect(await skice(page)).toContain(IZMJENA);

  // isti administrator se vrati: stranica se otvori sama i ponudi nastavak skice
  await prijaviSe(druga, st, ADMIN);
  await expect(page.locator('#adminSubjectSel')).toBeVisible({ timeout: 30000 });
  await expect(page.locator('#edGuard')).toBeHidden();
  await otvoriLekciju(page);
  await page.locator('#adminDraftBtn').click();
  await expect(page.locator('#adminCards')).toContainText(IZMJENA);
  expect(st.errors).toEqual([]);
});

test('Studio, katalog: naslov koji se upravo piše ulazi u skicu, a stranica se isprazni', async ({ context, page }) => {
  const st = await pripremi(context, page);
  await page.goto('/editor.html');
  await expect(page.locator('#editor-page.active #stCanvas')).toBeVisible({ timeout: 30000 });
  await page.evaluate(([s, l]) => document.querySelector('#stTree [data-subj="' + s + '"][data-lesson="' + l + '"]').click(), [PREDMET, LEKCIJA]);
  await expect(page.locator('#stCanvas')).toContainText(SEKCIJA);
  await page.locator('#stEdit').click();
  const naslov = page.locator('[data-st-catname="a"]').first();
  await naslov.click();
  await naslov.evaluate((e, t) => { e.focus(); e.textContent = t; }, IZMJENA);
  expect(await skice(page)).not.toContain(IZMJENA);                    // kontrola: još nije spremljen
  await odjaviDrugdje(context);
  await ocekujPrazno(page, st, ODJAVLJEN);
  expect(await skice(page)).toContain(IZMJENA);
});

test('Studio, osobni materijal: drugi račun ne vidi ni ime ni sadržaj', async ({ context, page }) => {
  const st = await pripremi(context, page);
  await page.goto('/editor.html?node=' + CVOR);
  await expect(page.locator('#stCanvas')).toContainText(SEKCIJA, { timeout: 30000 });
  await expect(page.locator('#crumbs')).toContainText(IME);
  const druga = await context.newPage();
  await druga.goto('/editor.html');
  await druga.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getUser());
  await prijaviSe(druga, st, DRUGI);
  await ocekujPrazno(page, st, 'Ovaj materijal nije dostupan.');
});

test('osvježenje tokena i ponovna prijava istog računa ne diraju stranicu', async ({ context, page }) => {
  const st = await pripremi(context, page);
  await page.goto('/editor.html?view=admin');
  await expect(page.locator('#adminSubjectSel')).toBeVisible({ timeout: 30000 });
  await otvoriLekciju(page);
  await page.locator('#adminDraftBtn').click();
  await page.evaluate(() => { window.__isti = true; window.__e = []; SokratAuth.onChange((u, e) => window.__e.push(e)); });
  await page.evaluate(() => SokratAuth.getClient().auth.refreshSession());
  await prijaviSe(page, st, ADMIN);
  await expect.poll(() => page.evaluate(() => window.__e)).toEqual(expect.arrayContaining(['TOKEN_REFRESHED', 'SIGNED_IN']));
  await expect(page.locator('#adminDiscardBtn')).toBeVisible();
  await expect(page.locator('#adminCards')).toContainText(KARTICA);
  expect(await page.evaluate(() => window.__isti)).toBe(true);
  expect(st.errors).toEqual([]);
});
