// MREŽA 2/4: objava materijala s police i iz Studija, nova verzija, povlačenje, „Moje objave" i brisanje s objavom.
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

// Sadržaj materijala za pregled: 2 lekcije, 3 kartice, 2 pitanja, 1 dopuna, 2 RAZLIČITE slike (jedna dvaput).
const SLIKA_A = 'node-img:' + KORISNIK.id + '/' + NODE + '/a.png';
const SLIKA_B = 'node-img:' + KORISNIK.id + '/' + NODE + '/b.png';
const par = { question: 'q', answer: 'a' };
const sadrzaj = (href) => ({
  schemaVersion: 2,
  prva: { name: 'Prva', flashcards: [par, par], quiz: [{ question: 'p', options: ['x', 'y'], correct: 0 }], fillBlanks: [{ sentence: '___', answer: 'x' }],
    learn: { blocks: [{ type: 'image', src: SLIKA_A }, { type: 'paragraph', runs: [{ text: 'veza', href: href || '#sidro' }] }] } },
  druga: { name: 'Druga', flashcards: [par], quiz: [{ question: 'r', options: ['x', 'y'], correct: 1 }],
    learn: { blocks: [{ type: 'image', src: SLIKA_A }, { type: 'image', src: SLIKA_B }] } }
});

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
      if (ime === 'materijal_izvor' && o.izvor) return odgovor(route, await o.izvor(args));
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
    if (u.pathname === '/rest/v1/node_content') {
      st.pozivi.push({ ime: 'node_content', args: u.search });
      if (o.sadrzajPada) return odgovor(route, { status: 500, tijelo: { message: 'puklo' } });
      return odgovor(route, { tijelo: { payload: o.sadrzaj || sadrzaj(), version: 1 } });
    }
    if (u.pathname === '/rest/v1/profile_identity') {
      return odgovor(route, { tijelo: o.bezNadimka ? [] : [{ handle: 'ana' }] });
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
  if (o.studio) {
    await page.goto('/editor.html?node=' + NODE);
    await expect(page.locator('#editor-page .st-head h1')).toHaveText('Moj materijal', { timeout: 30000 });
    st.sid = await page.evaluate(() => SOKRAT_CATALOG.subjects[0].id);
    return st;
  }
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
  await potvrdi(page);
  await dijalog(page).locator('button[type="submit"]').click();
}
const potvrdi = (page) => dijalog(page).locator('input[type="checkbox"]').check();

test('odjava dok je prozor „Objavi" otvoren: zatvara se i ništa se ne šalje', async ({ page }) => {
  const st = await pripremi(page);
  await izbornik(page, '[data-mm-post]');
  await dijalog(page).locator('select').selectOption(st.sid);
  await page.evaluate(() => SokratAuth.getClient().auth.signOut({ scope: 'local' }));
  await page.waitForFunction(() => !SokratAuth.getUser());
  await expect(dijalog(page)).toHaveCount(0);
  expect(imena(st)).toEqual([]);
  expect(st.errors).toEqual([]);
});

test.describe('objava s police', () => {
  test('sretan put bez slika: izbor predmeta s pretragom, opis s brojačem, pravila, pa na stranicu objave', async ({ page }) => {
    const st = await pripremi(page, { cvorovi: [cvor(NODE, 'study', 'Materijal ' + XSS)] });
    await expect(page.locator('#myPostsCard')).toBeHidden();
    await izbornik(page, '[data-mm-post]');
    const d = dijalog(page);
    await expect(d.locator('.admin-edit__title')).toHaveText('Objavi u zajednicu');
    await expect(d.locator('.mreza-dijalog__ime')).toHaveText('Materijal ' + XSS);
    await expect(d.locator('a[href="pravila-zajednice.html"]')).toHaveText('pravila zajednice');
    await expect(d.locator('.mreza-nadimak')).toBeHidden();

    // bez predmeta se ne šalje ništa
    await potvrdi(page);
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

  test('`objava_slike` iz baze: priprema i objava ponove se JEDNOM', async ({ page }) => {
    let puta = 0;
    const pad = { status: 400, tijelo: { code: '22023', message: 'objava_slike: promijenjene' } };
    const st = await pripremi(page, { rpc: () => (++puta === 1 ? pad : { tijelo: { id: POST, verzija: 1, nova: true } }) });
    await objavi(page, st);
    await expect.poll(() => imena(st)).toEqual(['pripremi', 'objavi_materijal', 'pripremi', 'objavi_materijal', 'pocisti']);
    await expect(page).toHaveURL(new RegExp(POST + '$'));
  });

  const RPC = [
    ['objava_nadimak', 'Prvo postavi nadimak'], ['objava_zabrana', 'privremeno onemogućeno'], ['objava_predmet', 'još nema zajednicu'],
    ['objava_uklonjena', 'uklonio je administrator'], ['objava_prazna', 'Materijal je prazan'], ['objava_prevelika', 'prevelik za objavu'],
    ['objava_opis', '300 znakova'], ['objava_slike', 'Slike se nisu mogle'], ['objava_poveznice', 'videom s druge stranice'],
    ['objava_limit', 'ograničenje objavljivanja'], ['objava_nije_materijal', 'ne polica'], ['node_denied', 'vlastiti materijal'],
    ['node_deleted', 'je obrisan'], ['auth_required', 'Prijavi se ponovno'], ['nesto_novo', 'Nešto je pošlo po zlu']
  ];
  test('svaka greška baze ima svoju poruku; `pocisti` ide i poslije pada', async ({ page }) => {
    let kod = '';
    const st = await pripremi(page, { rpc: () => ({ status: 400, tijelo: { code: '22023', message: kod + ': tekst iz baze' } }) });
    await izbornik(page, '[data-mm-post]');
    const d = dijalog(page);
    await d.locator('select').selectOption(st.sid);
    await potvrdi(page);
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
    [429, 'objava_limit_priprema', 'granica priprema slika: 10 u 24 sata'], [429, 'objava_limit', 'ograničenje objavljivanja'], [400, 'neispravno', 'Nešto je pošlo po zlu'], [401, 'unauthorized', 'Prijavi se ponovno'],
    [500, 'priprema_pala', 'Nešto je pošlo po zlu']
  ];
  test('greške Edge funkcije: svaka svoja poruka, RPC se ne zove', async ({ page }) => {
    let trenutna = null;
    const st = await pripremi(page, { edge: () => ({ status: trenutna[0], tijelo: { error: trenutna[1] } }) });
    await izbornik(page, '[data-mm-post]');
    const d = dijalog(page);
    await d.locator('select').selectOption(st.sid);
    await potvrdi(page);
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

test.describe('pregled i potvrda autorstva', () => {
  const gumb = (page) => dijalog(page).locator('button[type="submit"]');

  test('bez kvačice gumb je onemogućen i ništa se ne šalje', async ({ page }) => {
    const st = await pripremi(page);
    await izbornik(page, '[data-mm-post]');
    const d = dijalog(page);
    await d.locator('select').selectOption(st.sid);
    await expect(d.locator('.mreza-pregled')).toContainText('Lekcija: 2');
    await expect(gumb(page)).toBeDisabled();
    await d.locator('input[type="search"]').press('Enter');   // ni Enter ne zaobilazi potvrdu
    await expect(d.locator('.mreza-potvrda')).toContainText('Ovo je moj materijal ili imam pravo objaviti ga');
    await expect(d.locator('.mreza-potvrda a[href="pravila-zajednice.html"]')).toHaveText('pravila zajednice');
    await potvrdi(page);
    await expect(gumb(page)).toBeEnabled();
    await d.locator('input[type="checkbox"]').uncheck();
    await expect(gumb(page)).toBeDisabled();
    expect(imena(st)).toEqual([]);
  });

  test('pregled: naslov, nadimak i prave brojke; bez upozorenja za unutarnje poveznice', async ({ page }) => {
    const st = await pripremi(page);
    await izbornik(page, '[data-mm-post]');
    const p = dijalog(page).locator('.mreza-pregled');
    await expect(p).toContainText('Naslov: Moj materijal');
    await expect(p).toContainText('Izlazi pod nadimkom: ana');
    await expect(p).toContainText('Lekcija: 2 · Kartica: 3 · Pitanja: 2 · Dopuna: 1 · Slika: 2');
    await expect(p.locator('.mreza-pregled__veze')).toHaveCount(0);
    expect(st.pozivi.find((x) => x.ime === 'node_content').args).toContain('node_id=eq.' + NODE);
  });

  test('vanjske poveznice daju upozorenje; bez nadimka to piše', async ({ page }) => {
    await pripremi(page, { sadrzaj: sadrzaj('https://primjer.hr/x'), bezNadimka: true });
    await izbornik(page, '[data-mm-post]');
    const p = dijalog(page).locator('.mreza-pregled');
    await expect(p.locator('.mreza-pregled__veze')).toContainText('poveznice ili video s druge stranice');
    await expect(p.locator('.mreza-pregled__video')).toHaveCount(0);   // samo poveznice
    await expect(p).toContainText('Prvo postavi nadimak');
  });

  test('pregled koji se ne učita ne da objaviti', async ({ page }) => {
    const st = await pripremi(page, { sadrzajPada: true });
    await izbornik(page, '[data-mm-post]');
    await expect(dijalog(page).locator('.mreza-pregled')).toContainText('Pregled se nije učitao');
    await potvrdi(page);
    await expect(gumb(page)).toBeDisabled();
    expect(imena(st)).toEqual([]);
  });

  test('GA4: objava i povlačenje bez ikakvih id-a korisnika', async ({ page }) => {
    const st = await pripremi(page);
    await page.evaluate(() => { window.__ga = []; window.SokratMetrika = { dogadaj: (i, p) => window.__ga.push([i, p]) }; });
    await objavi(page, st);
    await expect.poll(() => page.evaluate(() => window.__ga.filter((x) => x[0] === 'mreza_objavljeno')))
      .toEqual([['mreza_objavljeno', { predmet: st.sid, nova: true }]]);
    await page.evaluate((id) => { navigateTo('materials'); return id; }, POST);
    await page.locator('#myPostsCard .mreza-povuci').click();
    await page.locator('#confirmDialog button', { hasText: 'Povuci objavu' }).click();
    await expect.poll(() => page.evaluate(() => window.__ga.filter((x) => x[0] === 'mreza_povuceno')))
      .toEqual([['mreza_povuceno', { predmet: st.sid }]]);
  });
});

test.describe('objava iz Studija', () => {
  const uStudiju = (page) => page.locator('#stObjavi');

  test('isti dijalog kao na polici, pa stranica objave u aplikaciji', async ({ page }) => {
    const st = await pripremi(page, { studio: true });
    await expect(uStudiju(page)).toHaveText('Objavi u zajednicu');
    await uStudiju(page).click();
    const d = dijalog(page);
    await expect(d.locator('.admin-edit__title')).toHaveText('Objavi u zajednicu');
    await expect(d.locator('.mreza-pregled')).toContainText('Lekcija: 2 · Kartica: 3');
    await d.locator('select').selectOption(st.sid);
    await potvrdi(page);
    await d.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(new RegExp('index\\.html#/zajednica/' + st.sid + '/' + POST + '$'));
    expect(st.pozivi.find((p) => p.ime === 'objavi_materijal').args.p_node).toBe(NODE);
    expect(st.errors).toEqual([]);
  });

  test('živa objava: gumb nudi novu verziju', async ({ page }) => {
    await pripremi(page, { studio: true, objave: [objava({ predmet: 'x' })] });
    await expect(uStudiju(page)).toHaveText('Objavi novu verziju');
  });

  test('nespremljen nacrt blokira i kaže zašto; poslije odbacivanja radi', async ({ page }) => {
    const st = await pripremi(page, { studio: true });
    await page.locator('#stEdit').click();
    await page.locator('[data-st-addcat]').first().click();
    await expect(page.locator('#stDraftChip')).toHaveClass(/dirty/);
    await uStudiju(page).click();
    await expect(page.locator('#toastMessage')).toContainText('nespremljene izmjene');
    await expect(dijalog(page)).toHaveCount(0);
    expect(imena(st)).toEqual([]);
    await page.locator('#stDiscard').click();
    await page.locator('#confirmDialog .sokrat-confirm__ok').click();
    await expect(page.locator('#stDraftChip')).not.toHaveClass(/dirty/);
    await uStudiju(page).click();
    await expect(dijalog(page)).toHaveCount(1);
  });

  test('„Postavi nadimak" iz Studija vodi u polje na profilu', async ({ page }) => {
    await pripremi(page, { studio: true, edge: () => ({ status: 403, tijelo: { error: 'objava_nadimak' } }) });
    await uStudiju(page).click();
    await dijalog(page).locator('select').selectOption({ index: 1 });
    await potvrdi(page);
    await dijalog(page).locator('button[type="submit"]').click();
    await dijalog(page).locator('.mreza-nadimak').click();
    await expect(page.locator('#profileEditHandle')).toBeFocused({ timeout: 15000 });
  });

  test('bez funkcije u bazi gumba nema', async ({ page }) => {
    const st = await pripremi(page, { studio: true, moje: () => ({ status: 404, tijelo: { code: 'PGRST202', message: 'nema' } }) });
    await expect.poll(() => st.pozivi.filter((p) => p.ime === 'moje_objave').length).toBeGreaterThan(0);
    await expect(uStudiju(page)).toBeHidden();
  });

  for (const sirina of [320, 390]) {
    test('telefon ' + sirina + ' px: gumb i dijalog stanu u Studiju', async ({ page }) => {
      await page.setViewportSize({ width: sirina, height: 568 });
      await pripremi(page, { studio: true });
      for (const uredi of [false, true]) {
        if (uredi) await page.locator('#stEdit').click();
        const b = await uStudiju(page).boundingBox();
        expect(b.x).toBeGreaterThanOrEqual(0);
        expect(b.x + b.width).toBeLessThanOrEqual(sirina);
        const van = await page.evaluate((w) => [...document.querySelectorAll('#editor-page .st-topbar > *')]
          .filter((e) => e.getClientRects().length && e.getBoundingClientRect().right > w + 1).map((e) => e.id || e.className), sirina);
        expect(van).toEqual([]);
      }
      await uStudiju(page).click();
      await potvrdi(page);
      await dijalog(page).locator('button[type="submit"]').click({ trial: true });
    });
  }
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
    await expect(d.locator('input[type="checkbox"]')).not.toBeChecked();   // potvrda se traži i za novu verziju
    await potvrdi(page);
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

test.describe('vanjski sadržaj, uklonjena objava, neprovjereno brisanje', () => {
  test('video blok bilo gdje u sadržaju daje upozorenje (isto pravilo kao SQL)', async ({ page }) => {
    const p = sadrzaj();
    p.prva.learn.blocks.push({ type: 'video', videoId: 'dQw4w9WgXcQ' });
    await pripremi(page, { sadrzaj: p });
    await izbornik(page, '[data-mm-post]');
    await expect(dijalog(page).locator('.mreza-pregled__veze')).toContainText('video');
    await expect(dijalog(page).locator('.mreza-pregled__video')).toContainText('Video se u javnoj objavi neće prikazati');
  });

  test('uklonjena objava: stavka to kaže i otvara razlog umjesto obrasca', async ({ page }) => {
    const st = await pripremi(page, { objave: [objava({ predmet: 'x', stanje: 'uklonjena', razlog: 'Razlog ' + XSS })] });
    await expect(redak(page).locator('[data-mm-post]')).toHaveText('Objavu je uklonio administrator');
    await izbornik(page, '[data-mm-post]');
    await expect(dijalog(page).locator('.mreza-razlog')).toContainText('Razlog: Razlog <img');
    await expect(dijalog(page).locator('form, select')).toHaveCount(0);
    expect(imena(st)).toEqual([]);
    await nemaXss(page);
  });

  test('uklonjena objava: Studio nudi istu poruku', async ({ page }) => {
    await pripremi(page, { studio: true, objave: [objava({ predmet: 'x', stanje: 'uklonjena', razlog: 'Zato' })] });
    await expect(page.locator('#stObjavi')).toHaveText('Objavu je uklonio administrator');
    await page.locator('#stObjavi').click();
    await expect(dijalog(page)).toContainText('Zato');
    await expect(dijalog(page).locator('select')).toHaveCount(0);
  });

  test('`moje_objave` padne: potvrda brisanja kaže da objavu nismo mogli provjeriti', async ({ page }) => {
    const st = await pripremi(page, { moje: () => ({ status: 500, tijelo: { code: 'XX000', message: 'puklo' } }) });
    await izbornik(page, '[data-mm-del]');
    await expect(page.locator('#confirmDialog')).toContainText('Nismo mogli provjeriti ima li materijal javnu objavu. Ako je ima, ona ostaje javna.');
    await page.locator('#confirmDialog .sokrat-confirm__ok').click();
    await expect.poll(() => imena(st)).toEqual(['delete_node']);
  });

  test('Studio: navigacija poslije objave čeka `pocisti`', async ({ page }) => {
    const st = await pripremi(page, { studio: true });
    const tijek = [];
    // kasnija ruta ima prednost: čišćenje odgovara sporo, ostalo ide u lažni projekt
    await page.route(PROJEKT + '/functions/v1/objava-slike', async (route) => {
      const r = route.request();
      if (r.method() !== 'POST' || r.postDataJSON().akcija !== 'pocisti') return route.fallback();
      await new Promise((ok) => setTimeout(ok, 400));
      tijek.push('pocisti');
      return route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}', headers: { 'access-control-allow-origin': '*' } });
    });
    page.on('framenavigated', (f) => { if (f === page.mainFrame() && f.url().includes('#/zajednica/')) tijek.push('navigacija'); });
    await page.locator('#stObjavi').click();
    await dijalog(page).locator('select').selectOption(st.sid);
    await potvrdi(page);
    await dijalog(page).locator('button[type="submit"]').click();
    await expect.poll(() => tijek[tijek.length - 1]).toBe('navigacija');
    expect(tijek.indexOf('pocisti'), JSON.stringify(tijek)).toBe(0);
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
  await expect(dijalog(page).locator('.mreza-pregled')).toContainText('Slika: 2');
  await potvrdi(page);
  // gumb mora biti stvarno dohvatljiv prstom (ne samo u DOM-u)
  await dijalog(page).locator('button[type="submit"]').click({ trial: true });
  const g = await dijalog(page).locator('button[type="submit"]').boundingBox();
  expect(g.y).toBeGreaterThanOrEqual(0);
  expect(g.y + g.height).toBeLessThanOrEqual(568);
  await dijalog(page).locator('.admin-edit__close').click();
  st.objave = [objava({ predmet: st.sid, naslov: 'Vrlodugnaslovbezijednograzmaka'.repeat(3) })];
  await page.evaluate(() => SokratObjave.osvjezi());
  await expect(page.locator('#myPostsCard .admin-card')).toHaveCount(1);
  expect(await mjeri()).toBeLessThanOrEqual(0);
});

// ── kopija iz zajednice se ne objavljuje ─────────────────────────────────────────────────────
test.describe('kopija iz zajednice', () => {
  const OBICNI = '55555555-5555-4555-8555-555555555555';
  const PORUKA = 'Materijal spremljen iz zajednice ne može se ponovno objaviti.';
  const kopija = (args) => ({ tijelo: [{ node: NODE, objava: null, predmet: null, autor: null }].filter((x) => args.p_nodes.includes(x.node)) });
  const cvorovi = () => [cvor(NODE, 'study', 'Moj materijal'), cvor(OBICNI, 'study', 'Obični')];
  const pripreme = (st) => st.pozivi.filter((p) => p.ime === 'pripremi').length;
  const izvora = (st) => st.pozivi.filter((p) => p.ime === 'materijal_izvor').length;

  test('polica: kopija nema „Objavi u zajednicu", obični materijal je ima', async ({ page }) => {
    const st = await pripremi(page, { cvorovi: cvorovi(), izvor: kopija });
    await expect(redak(page).locator('.mreza-izvor')).toHaveCount(1);
    await expect(redak(page, OBICNI).locator('.mm-menu [data-mm-post]')).toHaveCount(1);
    await expect(redak(page).locator('.mm-menu [data-mm-post]')).toHaveCount(0);
    expect(st.errors).toEqual([]);
  });

  test('polica: klik prije nego stanje stigne → poruka, bez dijaloga i bez `objava-slike`', async ({ page }) => {
    let pusti;
    const ceka = new Promise((ok) => { pusti = ok; });
    const st = await pripremi(page, { cvorovi: cvorovi(), izvor: (a) => ceka.then(() => kopija(a)) });
    await izbornik(page, '[data-mm-post]');
    pusti();
    await expect(page.locator('#toastMessage')).toHaveText(PORUKA);
    await expect(dijalog(page)).toHaveCount(0);
    await expect(redak(page).locator('.mm-menu [data-mm-post]')).toHaveCount(0);
    expect(pripreme(st)).toBe(0);
  });

  test('Studio: kopija nema gumb', async ({ page }) => {
    const st = await pripremi(page, { studio: true, izvor: kopija });
    await expect.poll(() => izvora(st)).toBe(1);
    await expect.poll(() => st.pozivi.filter((p) => p.ime === 'moje_objave').length).toBeGreaterThan(0);
    await page.waitForTimeout(500);
    await expect(page.locator('#stObjavi')).toBeHidden();
    await page.evaluate((id) => SokratObjave.izStudija(id, 'Moj materijal'), NODE);   // ni mimo gumba
    await expect(page.locator('#toastMessage')).toHaveText(PORUKA);
    await expect(dijalog(page)).toHaveCount(0);
    expect(pripreme(st)).toBe(0);
    expect(izvora(st)).toBe(1);
  });

  test('Studio: obični materijal ima gumb', async ({ page }) => {
    await pripremi(page, { studio: true, izvor: () => ({ tijelo: [] }) });
    await expect(page.locator('#stObjavi')).toHaveText('Objavi u zajednicu');
  });

  test('izvor se ne da pročitati: objava se nudi, a `objava_kopija` iz baze ima svoju poruku', async ({ page }) => {
    const st = await pripremi(page, {
      izvor: () => ({ status: 404, tijelo: { code: 'PGRST202', message: 'nema funkcije' } }),
      rpc: () => ({ status: 403, tijelo: { code: '42501', message: 'objava_kopija: materijal spremljen iz zajednice ne objavljuje se ponovno' } })
    });
    await objavi(page, st);
    await expect(dijalog(page).locator('.admin-edit__status')).toHaveText(PORUKA);
  });
});
