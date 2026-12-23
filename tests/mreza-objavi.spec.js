// MREŽA 2/4: objava materijala s police, nova verzija, povlačenje, „Moje objave" i brisanje s objavom.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: supabase-js se preusmjeri na LAŽNI projekt (`sokrat-supabase-override`,
// vrijedi samo na localhostu), a REST, RPC i Edge funkciju odgovara ovaj test.
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const NODE = '33333333-3333-4333-8333-333333333333';
const POLICA = '44444444-4444-4444-8444-444444444444';
const POST = '11111111-1111-4111-8111-111111111111';
const KLJUC = '22222222-2222-4222-8222-222222222222';
const XSS = '<img src=x onerror="window.__pwned=1">';
const KORISNIK = { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} };
const sesija = () => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r', user: KORISNIK });

const cvor = (id, kind, name, parent_id) => ({ id, parent_id: parent_id || null, kind, name, position: 0, icon: null, color: null, created_at: '2026-12-01T10:00:00Z', deleted_at: null, node_content: null });
const objava = (dodatno) => Object.assign({
  id: POST, predmet: null, naslov: 'Moj materijal', opis: null, autor: 'ana', brojke: {}, verzija: 1,
  objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', moja: true, stanje: 'ziva', razlog: null, materijal: NODE
}, dodatno);

/**
 * Lažni projekt. `st.objave` = stanje `moje_objave`; `o.edge(tijelo)` i `o.rpc(args)` vraćaju
 * { status?, tijelo } za Edge funkciju odnosno `objavi_materijal`.
 */
async function pripremi(page, o = {}) {
  const st = { pozivi: [], errors: [], objave: o.objave || [], cvorovi: o.cvorovi || [cvor(NODE, 'study', 'Moj materijal')] };
  const odgovor = (route, odg) => route.fulfill({
    status: odg.status || 200, contentType: 'application/json', body: JSON.stringify(odg.tijelo),
    headers: Object.assign({ 'access-control-allow-origin': '*', 'access-control-expose-headers': 'content-range' }, odg.headers)
  });
  page.on('pageerror', (e) => st.errors.push(e.message));
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    if (r.method() === 'OPTIONS') {
      return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
    }
    if (u.pathname === '/functions/v1/objava-slike') {
      const tijelo = r.postDataJSON();
      st.pozivi.push({ ime: tijelo.akcija, args: tijelo, zaglavlja: r.headers() });
      if (tijelo.akcija === 'pocisti') return odgovor(route, { tijelo: { ok: true } });
      return odgovor(route, o.edge ? o.edge(tijelo) : { tijelo: { kljuc: null, slike: {} } });
    }
    if (u.pathname.startsWith('/rest/v1/rpc/')) {
      const ime = u.pathname.split('/').pop();
      const args = r.postDataJSON() || {};
      st.pozivi.push({ ime, args });
      if (ime === 'moje_objave') return odgovor(route, o.moje ? o.moje() : { tijelo: st.objave });
      if (ime === 'objavi_materijal') {
        const odg = o.rpc ? o.rpc(args) : { tijelo: { id: POST, verzija: 1, nova: true } };
        if (!odg.status) st.objave = [objava({ predmet: args.p_subject, opis: args.p_opis })];
        return odgovor(route, odg);
      }
      if (ime === 'povuci_objavu') {
        st.objave = st.objave.map((x) => (x.id === args.p_id ? Object.assign({}, x, { stanje: 'povucena' }) : x));
        return odgovor(route, { tijelo: { ok: true } });
      }
      if (ime === 'delete_node') {
        st.cvorovi = st.cvorovi.filter((c) => c.id !== args.p_id && c.parent_id !== args.p_id);
        return odgovor(route, { tijelo: null });
      }
      if (ime === 'objava_citaj') {
        return odgovor(route, { tijelo: Object.assign(objava({ predmet: st.sid }), { payload: { content: { flashcards: [{ question: 'q', answer: 'a' }] } } }) });
      }
      return odgovor(route, { tijelo: null });
    }
    if (u.pathname === '/rest/v1/nodes') {
      return odgovor(route, { tijelo: st.cvorovi, headers: { 'content-range': '0-' + Math.max(0, st.cvorovi.length - 1) + '/' + st.cvorovi.length } });
    }
    if (u.pathname === '/auth/v1/user') return odgovor(route, { tijelo: KORISNIK });
    return odgovor(route, { tijelo: [] });
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
      localStorage.setItem('sokrat-materials-open', JSON.stringify({ '44444444-4444-4444-8444-444444444444': true }));
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, sesija()]);
  await page.goto('/');
  await page.waitForFunction(() => window.navigateTo && window.SOKRAT_CATALOG && SokratAuth.getUser());
  st.sid = await page.evaluate(() => SOKRAT_CATALOG.subjects[0].id);
  st.ime = await page.evaluate(() => SOKRAT_CATALOG.subjects[0].name);
  await page.evaluate(() => navigateTo('materials'));
  await expect(page.locator('#myMaterials .mm-row[data-mm-id]').first()).toBeVisible();
  return st;
}

const redak = (page, id = NODE) => page.locator('#myMaterials .mm-row[data-mm-id="' + id + '"]');
async function izbornik(page, stavka, id = NODE) {
  await expect(redak(page, id).locator('.mm-menu ' + stavka)).toHaveCount(1);
  await redak(page, id).locator('[data-mm-more]').click();
  await redak(page, id).locator('.mm-menu ' + stavka).click();
}
const dijalog = (page) => page.locator('sokrat-modal.mreza-dijalog');
const imena = (st) => st.pozivi.map((p) => p.ime).filter((i) => ['pripremi', 'objavi_materijal', 'pocisti', 'povuci_objavu', 'delete_node'].includes(i));
const nemaXss = async (page) => expect(await page.evaluate(() => window.__pwned)).toBeUndefined();

async function objavi(page, st) {
  await izbornik(page, '[data-mm-post]');
  await dijalog(page).locator('select').selectOption(st.sid);
  await dijalog(page).locator('button[type="submit"]').click();
}

test.describe('objava s police', () => {
  test('sretan put bez slika: izbor predmeta s pretragom, opis s brojačem, pravila, pa na stranicu objave', async ({ page }) => {
    const st = await pripremi(page, { cvorovi: [cvor(NODE, 'study', 'Materijal ' + XSS)] });
    await expect(page.locator('#myPostsCard')).toBeHidden();
    await izbornik(page, '[data-mm-post]');
    const d = dijalog(page);
    await expect(d.locator('.admin-edit__title')).toHaveText('Objavi u zajednicu');
    await expect(d.locator('.mreza-dijalog__ime')).toHaveText('Materijal ' + XSS);
    await expect(d.locator('a[href="pravila-zajednice.html"]')).toHaveText('Pravila zajednice');
    await expect(d.locator('.mreza-nadimak')).toBeHidden();

    // bez predmeta se ne šalje ništa
    await d.locator('button[type="submit"]').click();
    await expect(d.locator('.admin-edit__status')).toHaveText('Prvo odaberi predmet.');
    expect(imena(st)).toEqual([]);

    const svih = await d.locator('select option').count();
    expect(svih).toBeGreaterThan(60);
    await d.locator('input[type="search"]').fill('qqqqqq');
    await expect(d.locator('select option')).toHaveText(['Nema takvog predmeta']);
    await d.locator('input[type="search"]').fill(st.ime);
    expect(await d.locator('select option').count()).toBeLessThan(svih);
    await d.locator('select').selectOption(st.sid);
    await d.locator('textarea').fill('  Skripta za kolokvij  ');
    await expect(d.locator('.admin-edit__count')).toHaveText('23/300');
    await expect(d.locator('textarea')).toHaveAttribute('maxlength', '300');
    await d.locator('button[type="submit"]').click();

    await expect(page).toHaveURL(new RegExp('#/zajednica/' + st.sid + '/' + POST + '$'));
    await expect(dijalog(page)).toHaveCount(0);
    await expect(page.locator('sokrat-toast, .toast').filter({ hasText: 'Objavljeno.' }).first()).toBeVisible();
    await expect.poll(() => imena(st)).toEqual(['pripremi', 'objavi_materijal', 'pocisti']);
    const priprema = st.pozivi.find((p) => p.ime === 'pripremi');
    expect(priprema.args).toEqual({ akcija: 'pripremi', node: NODE });
    expect(priprema.zaglavlja.apikey).toBe('sb_publishable_test');
    expect(priprema.zaglavlja.authorization).toBe('Bearer e30.e30.e30');
    expect(st.pozivi.find((p) => p.ime === 'objavi_materijal').args)
      .toEqual({ p_node: NODE, p_subject: st.sid, p_opis: 'Skripta za kolokvij', p_kljuc: null, p_slike: {} });
    await nemaXss(page);
    expect(st.errors).toEqual([]);
  });

  test('sa slikama: RPC dobije `p_kljuc` i `p_slike` iz odgovora funkcije', async ({ page }) => {
    const slike = { 'a/b/c.png': KLJUC + '/0.png' };
    const st = await pripremi(page, { edge: () => ({ tijelo: { kljuc: KLJUC, slike } }) });
    await objavi(page, st);
    await expect.poll(() => imena(st)).toEqual(['pripremi', 'objavi_materijal', 'pocisti']);
    expect(st.pozivi.find((p) => p.ime === 'objavi_materijal').args)
      .toEqual({ p_node: NODE, p_subject: st.sid, p_opis: null, p_kljuc: KLJUC, p_slike: slike });
  });

  const RPC = [
    ['objava_nadimak', 'Prvo postavi nadimak'], ['objava_zabrana', 'privremeno onemogućeno'], ['objava_predmet', 'još nema zajednicu'],
    ['objava_uklonjena', 'uklonio je administrator'], ['objava_prazna', 'Materijal je prazan'], ['objava_prevelika', 'prevelik za objavu'],
    ['objava_opis', '300 znakova'], ['objava_slike', 'Slike se nisu mogle'], ['objava_poveznice', 'vanjskim poveznicama'],
    ['objava_limit', 'ograničenje objavljivanja'], ['objava_nije_materijal', 'ne polica'], ['node_denied', 'vlastiti materijal'],
    ['node_deleted', 'je obrisan'], ['auth_required', 'Prijavi se ponovno'], ['nesto_novo', 'Nešto je pošlo po zlu']
  ];
  test('svaka greška baze ima svoju poruku; `pocisti` ide i poslije pada', async ({ page }) => {
    let kod = '';
    const st = await pripremi(page, { rpc: () => ({ status: 400, tijelo: { code: '22023', message: kod + ': tekst iz baze' } }) });
    await izbornik(page, '[data-mm-post]');
    const d = dijalog(page);
    await d.locator('select').selectOption(st.sid);
    for (const [k, poruka] of RPC) {
      kod = k;
      const prije = imena(st).filter((i) => i === 'pocisti').length;
      await d.locator('button[type="submit"]').click();
      await expect(d.locator('.admin-edit__status')).toContainText(poruka);
      await expect(d.locator('.admin-edit__status')).toHaveClass(/is-error/);
      await expect(d.locator('button[type="submit"]')).toBeEnabled();
      await expect(d.locator('.mreza-nadimak'))[k === 'objava_nadimak' ? 'toBeVisible' : 'toBeHidden']();
      await expect.poll(() => imena(st).filter((i) => i === 'pocisti').length).toBe(prije + 1);
    }
    expect(st.errors).toEqual([]);
  });

  const EDGE = [
    [403, 'node_denied', 'vlastiti materijal'], [403, 'objava_nadimak', 'Prvo postavi nadimak'], [403, 'objava_zabrana', 'privremeno'],
    [403, 'objava_uklonjena', 'administrator'], [403, 'objava_slike', 'Slike se nisu mogle'], [403, 'ai_token_forbidden', 'ne preko AI veze'],
    [429, 'objava_limit', 'ograničenje'], [400, 'neispravno', 'Nešto je pošlo po zlu'], [401, 'unauthorized', 'Prijavi se ponovno'],
    [500, 'priprema_pala', 'Nešto je pošlo po zlu']
  ];
  test('greške Edge funkcije: svaka svoja poruka, RPC se ne zove', async ({ page }) => {
    let trenutna = null;
    const st = await pripremi(page, { edge: () => ({ status: trenutna[0], tijelo: { error: trenutna[1] } }) });
    await izbornik(page, '[data-mm-post]');
    const d = dijalog(page);
    await d.locator('select').selectOption(st.sid);
    for (const e of EDGE) {
      trenutna = e;
      await d.locator('button[type="submit"]').click();
      await expect(d.locator('.admin-edit__status')).toContainText(e[2]);
    }
    expect(imena(st).filter((i) => i !== 'pripremi')).toEqual([]);
  });

  test('„Postavi nadimak" vodi u postojeći tok na profilu', async ({ page }) => {
    const st = await pripremi(page, { edge: () => ({ status: 403, tijelo: { error: 'objava_nadimak' } }) });
    await objavi(page, st);
    await dijalog(page).locator('.mreza-nadimak').click();
    await expect(dijalog(page)).toHaveCount(0);
    await expect(page.locator('#profileEditForm')).toBeVisible();
    await expect(page.locator('#profileEditHandle')).toBeFocused();
    expect(st.errors).toEqual([]);
  });
});

test.describe('živa objava', () => {
  test('„Objavi novu verziju" s popunjenim poljima; „Moje objave" nose stanje i razlog', async ({ page }) => {
    let moje = [];
    const st = await pripremi(page, {
      objave: [], rpc: () => ({ tijelo: { id: POST, verzija: 2, nova: false } }),
      moje: () => ({ tijelo: moje })
    });
    moje = [
      objava({ predmet: st.sid, opis: 'Stari opis', naslov: 'Živa ' + XSS }),
      objava({ id: KLJUC, predmet: st.sid, stanje: 'uklonjena', razlog: 'Razlog ' + XSS, materijal: null, naslov: 'Maknuta' }),
      objava({ id: POLICA, predmet: st.sid, stanje: 'povucena', materijal: null, naslov: 'Povučena' })
    ];
    await page.evaluate(() => SokratObjave.osvjezi());
    const k = page.locator('#myPostsCard');
    await expect(k.locator('.admin-card')).toHaveCount(3);
    await expect(k.locator('h3')).toContainText('Moje objave');
    await expect(k.locator('.admin-card').nth(0)).toContainText('Javna');
    await expect(k.locator('.admin-card').nth(1)).toContainText('Uklonio administrator');
    await expect(k.locator('.admin-card').nth(1)).toContainText('Razlog: Razlog <img');
    await expect(k.locator('.admin-card').nth(2)).toContainText('Povučena');
    await expect(k.locator('.mreza-povuci')).toHaveCount(1);
    await expect(k.locator('.admin-card a').first()).toHaveAttribute('href', '#/zajednica/' + st.sid + '/' + POST);
    await expect(k.locator('img')).toHaveCount(0);

    await izbornik(page, '[data-mm-post]');
    const d = dijalog(page);
    await expect(d.locator('.admin-edit__title')).toHaveText('Objavi novu verziju');
    await expect(d.locator('select')).toHaveValue(st.sid);
    await expect(d.locator('textarea')).toHaveValue('Stari opis');
    await d.locator('button[type="submit"]').click();
    await expect(page.locator('sokrat-toast, .toast').filter({ hasText: 'Nova verzija je objavljena.' }).first()).toBeVisible();
    await nemaXss(page);
    expect(st.errors).toEqual([]);
  });

  test('povlačenje iz „Mojih objava": potvrda, `povuci_objavu`, pa `pocisti`', async ({ page }) => {
    const st = await pripremi(page, { objave: [objava({ predmet: 'x' })] });
    const k = page.locator('#myPostsCard');
    await k.locator('.mreza-povuci').click();
    await expect(page.locator('#confirmDialog')).toContainText('Povući objavu?');
    await page.locator('#confirmDialog button', { hasText: 'Povuci objavu' }).click();
    await expect.poll(() => imena(st)).toEqual(['povuci_objavu', 'pocisti']);
    expect(st.pozivi.find((p) => p.ime === 'povuci_objavu').args).toEqual({ p_id: POST });
    await expect(k.locator('.admin-card')).toContainText('Povučena');
    await expect(k.locator('.mreza-povuci')).toHaveCount(0);
    await expect(redak(page).locator('[data-mm-withdraw]')).toHaveCount(0);
  });

  test('povlačenje iz izbornika retka; odustajanje ne zove ništa', async ({ page }) => {
    const st = await pripremi(page, { objave: [objava({ predmet: 'x' })] });
    await izbornik(page, '[data-mm-withdraw]');
    await page.locator('#confirmDialog button', { hasText: 'Odustani' }).click();
    expect(imena(st)).toEqual([]);
    await izbornik(page, '[data-mm-withdraw]');
    await page.locator('#confirmDialog button', { hasText: 'Povuci objavu' }).click();
    await expect.poll(() => imena(st)).toEqual(['povuci_objavu', 'pocisti']);
  });

  test('bez funkcije u bazi (PGRST202) nema ni stavke ni popisa', async ({ page }) => {
    const st = await pripremi(page, { moje: () => ({ status: 404, tijelo: { code: 'PGRST202', message: 'nema funkcije' } }) });
    await expect.poll(() => st.pozivi.filter((p) => p.ime === 'moje_objave').length).toBeGreaterThan(0);
    await expect(redak(page).locator('[data-mm-rename]')).toHaveCount(1);
    await expect(redak(page).locator('[data-mm-post]')).toHaveCount(0);
    await expect(page.locator('#myPostsCard')).toBeHidden();
  });
});

test.describe('brisanje materijala s objavom', () => {
  async function obrisi(page, id = NODE) {
    await izbornik(page, '[data-mm-del]', id);
    await expect(dijalog(page)).toContainText('javn');
  }

  test('upozorenje; Odustani ne briše ništa; „Samo obriši" ne povlači objavu', async ({ page }) => {
    const st = await pripremi(page, { objave: [objava({ predmet: 'x' })] });
    await obrisi(page);
    await expect(dijalog(page)).toContainText('ostaje javna dok je ne povučeš');
    await dijalog(page).locator('[data-brisanje="odustani"]').click();
    await expect(dijalog(page)).toHaveCount(0);
    expect(imena(st)).toEqual([]);
    await obrisi(page);
    await dijalog(page).locator('[data-brisanje="obrisi"]').click();
    await expect.poll(() => imena(st)).toEqual(['delete_node']);
    await expect(page.locator('#myPostsCard .admin-card')).toContainText('Javna');
  });

  test('„Povuci objavu i obriši": prvo povlačenje, pa brisanje', async ({ page }) => {
    const st = await pripremi(page, { objave: [objava({ predmet: 'x' })] });
    await obrisi(page);
    await dijalog(page).locator('[data-brisanje="povuci"]').click();
    await expect.poll(() => imena(st)).toEqual(['povuci_objavu', 'pocisti', 'delete_node']);
    await expect(redak(page)).toHaveCount(0);
  });

  test('polica s objavljenim materijalom unutra upozorava i povlači', async ({ page }) => {
    const st = await pripremi(page, {
      cvorovi: [cvor(POLICA, 'folder', 'Polica'), cvor(NODE, 'study', 'Unutra', POLICA)],
      objave: [objava({ predmet: 'x' })]
    });
    await obrisi(page, POLICA);
    await expect(dijalog(page)).toContainText('Ovo je objavljeno');
    await dijalog(page).locator('[data-brisanje="povuci"]').click();
    await expect.poll(() => imena(st)).toEqual(['povuci_objavu', 'pocisti', 'delete_node']);
  });

  test('bez objave vrijedi obična potvrda', async ({ page }) => {
    const st = await pripremi(page);
    await izbornik(page, '[data-mm-del]');
    await expect(page.locator('#confirmDialog')).toContainText('Obrisati');
    await expect(dijalog(page)).toHaveCount(0);
    expect(imena(st)).toEqual([]);
  });
});

test('telefon 320 px: dijalog i „Moje objave" stanu u širinu', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const st = await pripremi(page, { objave: [] });
  const mjeri = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await izbornik(page, '[data-mm-post]');
  const k = await dijalog(page).locator('.admin-edit__card').boundingBox();
  expect(k.x).toBeGreaterThanOrEqual(0);
  expect(k.x + k.width).toBeLessThanOrEqual(320);
  expect(await dijalog(page).locator('.admin-edit__card').evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
  await dijalog(page).locator('select').selectOption(st.sid);
  await dijalog(page).locator('button[type="submit"]').scrollIntoViewIfNeeded();
  await dijalog(page).locator('.admin-edit__close').click();
  st.objave = [objava({ predmet: st.sid, naslov: 'Vrlodugnaslovbezijednograzmaka'.repeat(3) })];
  await page.evaluate(() => SokratObjave.osvjezi());
  await expect(page.locator('#myPostsCard .admin-card')).toHaveCount(1);
  expect(await mjeri()).toBeLessThanOrEqual(0);
});
