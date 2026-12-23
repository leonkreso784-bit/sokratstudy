// MREŽA M2 — POZITIVAN PUT na STAGINGU kroz PRAVO sučelje (pravilo #8): autor, gost, prijavitelj i
// administrator. Ni jedan RPC ni Edge funkcija nisu podmetnuti (to rade `tests/mreza*.spec.js`; bazu
// samu mjeri `npm run test:mreza-objava`). Ovdje se mjeri SPOJ sučelja i baze.
//
// ⚠️ PIŠE u bazu → radi SAMO na staging i traži `STAGING_SUPABASE_SERVICE_KEY`; bez njega se PRESKAČE.
//    Sve je jednokratno (`mreza-ui-…@sokrat-test.invalid`) i briše se u `afterAll`. Zajednički admin
//    račun se samo koristi za red prijava; njegov `mod_actions` zapis se briše.
//
// Kroz servisni ključ / RPC se radi SAMO priprema (korisnik, nadimak, materijal, slika), izmjena
// sadržaja u koraku 4 (editor mjere drugi specovi) i pomicanje `updated_at` (brana 60 s).
const { test, expect } = require('@playwright/test');
const crypto = require('crypto');
const so = require('../scripts/lib/staging-oauth');

const STAGING_REF = 'czljmvigkgiajzjxtndq';
const IMA_STAGING = !!(so.BASE && so.ANON && so.SERVICE && so.ref() === STAGING_REF && !so.jeProdukcija());
const PREDMET = 'accounting';                 // predmet kataloga koji staging ima u `community_subjects`
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const hex = (n) => crypto.randomBytes(n).toString('hex');

test.skip(!IMA_STAGING, 'traži STAGING_SUPABASE_URL/ANON/SERVICE_KEY (test piše u bazu)');

// ── servisni pomoćnici ───────────────────────────────────────────────────────────────────────
const trag = { korisnici: [], nadimci: [], objave: new Set(), kljucevi: new Set() };

async function svc(put, opt = {}) {
  const r = await so.http(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
  const tekst = await r.text();
  let json = null;
  try { json = tekst ? JSON.parse(tekst) : null; } catch (e) { /* nije json */ }
  return { status: r.status, tekst, json };
}
async function redci(put) {
  const r = await svc(put);
  if (!Array.isArray(r.json)) throw new Error(put + ' → ' + r.status + ' ' + r.tekst);
  return r.json;
}
async function rpcKao(jwt, ime, args) {
  const r = await so.rpc(jwt, ime, args);
  if (r.status >= 300) throw new Error(ime + ' ' + r.status + ' ' + r.tekst);
  return r.json;
}
const objaveZa = async (node) => {
  const v = await redci('/rest/v1/community_posts?node_id=eq.' + node + '&select=id,stanje,verzija,slike_kljuc,razlog,subject_id');
  v.forEach((o) => { trag.objave.add(o.id); if (o.slike_kljuc) trag.kljucevi.add(o.slike_kljuc); });
  return v;
};
const objavaRed = async (id) => (await redci('/rest/v1/community_posts?id=eq.' + id + '&select=stanje,verzija,slike_kljuc,razlog'))[0];
const kljucStanje = async (k) => ((await redci('/rest/v1/community_post_keys?kljuc=eq.' + k + '&select=stanje'))[0] || {}).stanje;
const datoteke = async (bucket, prefix) => {
  const r = await svc('/storage/v1/object/list/' + bucket, { method: 'POST', body: JSON.stringify({ prefix, limit: 100 }) });
  if (!Array.isArray(r.json)) throw new Error('list ' + bucket + ' ' + r.status + ' ' + r.tekst);
  return r.json;
};
/** Slika ključa je nestala: objekt ne postoji i javni URL (jedinstven upit = mimo CDN-a) je ne vraća. */
async function slikaNestala(kljuc) {
  await expect.poll(async () => (await datoteke('post-images', kljuc)).length, { message: 'datoteke ključa ' + kljuc + ' i dalje postoje', timeout: 30000 }).toBe(0);
  const r = await so.http('/storage/v1/object/public/post-images/' + kljuc + '/0.png?svjeze=' + hex(6), { method: 'GET' });
  expect(r.status, 'javni URL obrisane slike').toBeGreaterThanOrEqual(400);
  await expect.poll(() => kljucStanje(kljuc), { message: 'stanje ključa poslije čišćenja' }).toBe('obrisan');
}

const kartica = (id, tekst) => ({ id, question: 'Pojam ' + id + ' ' + tekst, answer: 'Objašnjenje ' + tekst });
const gradivo = (oznaka, slika) => ({
  schemaVersion: 2,
  prva: {
    name: 'Prva ' + oznaka,
    flashcards: [kartica('k1', oznaka), kartica('k2', oznaka)],
    quiz: [{ id: 'q1', question: 'Pitanje ' + oznaka + '?', options: ['da', 'ne'], correct: 0 }],
    learn: {
      title: 'Učenje',
      blocks: [{ id: 'b1', type: 'paragraph', text: 'Tekst ' + oznaka }]
        .concat(slika ? [{ id: 'b2', type: 'image', src: 'node-img:' + slika }] : [])
    }
  }
});

async function upisi(k, node, payload) {
  const v = await svc('/rest/v1/node_content?node_id=eq.' + node + '&select=version');
  await rpcKao(k.jwt, 'publish_node', { p_node_id: node, p_payload: payload, p_base_version: v.json[0].version });
}
/** Jednokratni korisnik (s nadimkom) + materijal s karticama, pitanjem i jednom pravom slikom. */
async function autorSMaterijalom(oznaka, { nadimak = true } = {}) {
  const k = await noviRacun(oznaka, { nadimak });
  k.naslov = 'ZZ M2 ' + oznaka + ' ' + hex(4);
  k.node = await rpcKao(k.jwt, 'create_node', { p_parent: null, p_kind: 'study', p_name: k.naslov });
  k.slika = k.id + '/' + k.node + '/' + crypto.randomUUID() + '.png';
  const r = await so.http('/storage/v1/object/node-images/' + k.slika, {
    method: 'POST', headers: { apikey: so.ANON, Authorization: 'Bearer ' + k.jwt, 'Content-Type': 'image/png' }, body: PNG
  });
  if (r.status !== 200) throw new Error('upload ' + r.status + ' ' + await r.text());
  await upisi(k, k.node, gradivo('v1', k.slika));
  return k;
}
async function noviRacun(oznaka, { nadimak = true } = {}) {
  const k = await so.noviKorisnik({ prefiks: 'mreza-ui-' + oznaka });
  trag.korisnici.push(k.id);
  k.jwt = await so.prijava(k.email, k.password);
  if (nadimak) {
    k.nadimak = 'mu' + hex(5);
    await rpcKao(k.jwt, 'set_profile_handle', { p_handle: k.nadimak });
    trag.nadimci.push(k.nadimak);
  }
  return k;
}

async function pometi() {
  if (!trag.korisnici.length) return;
  const u = 'in.(' + trag.korisnici.join(',') + ')';
  for (const o of await redci('/rest/v1/community_posts?author_id=' + u + '&select=id,slike_kljuc')) {
    trag.objave.add(o.id);
    if (o.slike_kljuc) trag.kljucevi.add(o.slike_kljuc);
  }
  for (const q of await redci('/rest/v1/community_post_keys?user_id=' + u + '&select=kljuc')) trag.kljucevi.add(q.kljuc);
  const meta = [...trag.objave].concat(trag.nadimci);
  if (meta.length) await svc('/rest/v1/mod_actions?target_id=in.(' + meta.join(',') + ')', { method: 'DELETE' });
  await svc('/rest/v1/community_posts?author_id=' + u, { method: 'DELETE' });
  for (const k of trag.kljucevi) {
    const p = (await datoteke('post-images', k)).map((x) => k + '/' + x.name);
    if (p.length) await svc('/storage/v1/object/post-images', { method: 'DELETE', body: JSON.stringify({ prefixes: p }) });
    await svc('/rest/v1/community_post_keys?kljuc=eq.' + k, { method: 'DELETE' });
  }
  for (const id of trag.korisnici) {          // Storage PRIJE računa (vlasnik objekata)
    const putevi = [];
    for (const m of await datoteke('node-images', id)) {
      if (m.id) putevi.push(id + '/' + m.name);
      else for (const f of await datoteke('node-images', id + '/' + m.name)) putevi.push(id + '/' + m.name + '/' + f.name);
    }
    if (putevi.length) await svc('/storage/v1/object/node-images', { method: 'DELETE', body: JSON.stringify({ prefixes: putevi }) });
  }
  await so.pometi();
  if (trag.nadimci.length) await svc('/rest/v1/reserved_handles?handle=in.(' + trag.nadimci.join(',') + ')', { method: 'DELETE' });
}

test.afterAll(async () => {
  test.setTimeout(120000);
  await pometi();
  // Pometenost se TVRDI, ne pretpostavlja.
  if (!trag.korisnici.length) return;
  const u = 'in.(' + trag.korisnici.join(',') + ')';
  expect(await redci('/rest/v1/community_posts?author_id=' + u + '&select=id'), 'ostale objave').toEqual([]);
  expect(await redci('/rest/v1/community_reports?reporter_id=' + u + '&select=id'), 'ostale prijave').toEqual([]);
  for (const k of trag.kljucevi) expect((await datoteke('post-images', k)).length, 'ostale slike ' + k).toBe(0);
  for (const id of trag.korisnici) expect((await svc('/auth/v1/admin/users/' + id)).status, 'račun ' + id).toBe(404);
  console.log('[mreza-staging] pometeno: ' + trag.korisnici.length + ' računa, ' + trag.objave.size + ' objava, ' + trag.kljucevi.size + ' ključeva');
});

// ── preglednik ───────────────────────────────────────────────────────────────────────────────
const greskeStranica = [];
/** Novi kontekst BEZ admin sesije; `tko` = račun koji se prijavi (null = gost). */
async function otvoriKao(browser, baseURL, tko) {
  const context = await browser.newContext({ baseURL, storageState: { cookies: [], origins: [] }, viewport: { width: 1280, height: 800 } });
  await context.addInitScript((cfg) => {
    localStorage.setItem('sokrat-supabase-override', JSON.stringify(cfg));
    localStorage.setItem('sokrat-cookie-consent', 'denied');
    localStorage.setItem('sokrat-ui-lang', 'hr');
  }, { url: so.BASE, publishableKey: so.ANON });
  const page = await context.newPage();
  page.on('pageerror', (e) => greskeStranica.push(e.message));
  await page.goto('/');
  await page.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getClient(), null, { timeout: 25000 });
  if (tko) {
    const greska = await page.evaluate(async (p) => {
      const r = await SokratAuth.getClient().auth.signInWithPassword(p);
      return r.error ? r.error.message : null;
    }, { email: tko.email, password: tko.password });
    expect(greska, 'prijava jednokratnog računa').toBeNull();
    await page.waitForFunction(() => !!SokratAuth.getUser());
  }
  return { page, context };
}
const tekst = (page, kljuc) => page.evaluate((k) => window.t(k), kljuc);

const redakMaterijala = (page, node) => page.locator('#myMaterials .mm-row[data-mm-id="' + node + '"]');
const dijalog = (page) => page.locator('sokrat-modal.mreza-dijalog');
async function otvoriPolicu(page) {
  await page.locator('#topbarMaterials').click();
  await expect(page.locator('#myMaterials .mm-row[data-mm-id]').first()).toBeVisible({ timeout: 20000 });
}
async function izbornik(page, node, stavka) {
  const r = redakMaterijala(page, node);
  await expect(r.locator('.mm-menu ' + stavka)).toHaveCount(1, { timeout: 20000 });
  await r.locator('[data-mm-more]').click();
  await r.locator('.mm-menu ' + stavka).click();
}
/** „⋯ → Objavi" → predmet → opis → gumb. Ne čeka ishod. */
async function ispuniObjavu(page, node, opis) {
  await izbornik(page, node, '[data-mm-post]');
  await dijalog(page).locator('select').selectOption(PREDMET);
  await dijalog(page).locator('textarea').fill(opis);
  await dijalog(page).locator('button[type="submit"]').click();
}
/** Uspješna objava: poruka, adresa objave i čišćenje koje je sučelje samo pozvalo. Vraća id. */
async function objaviUspjesno(page, node, opis, porukaKljuc) {
  const ciscenje = cekajCiscenje(page);
  await ispuniObjavu(page, node, opis);
  await expect(page.locator('sokrat-toast, .toast').getByText(await tekst(page, porukaKljuc)).first()).toBeVisible({ timeout: 60000 });
  await expect(page).toHaveURL(new RegExp('#/zajednica/' + PREDMET + '/[0-9a-f-]{36}$'));
  await ciscenje;
  return page.url().split('/').pop();
}
/** Sučelje MORA samo pozvati `objava-slike {akcija:'pocisti'}` i dobiti 200. Postaviti PRIJE radnje. */
function cekajCiscenje(page) {
  const p = page.waitForResponse((r) => r.url().endsWith('/functions/v1/objava-slike')
    && r.request().method() === 'POST' && (r.request().postData() || '').includes('pocisti'), { timeout: 60000 })
    .then((r) => ({ status: r.status() }), () => ({ status: 'sučelje nije pozvalo pocisti' }));
  return { then: (ok, ne) => p.then((r) => { expect(r.status, 'poziv čišćenja iz sučelja').toBe(200); }).then(ok, ne) };
}

/** Gost otvori popis predmeta i pričeka da se učita. */
async function popisPredmeta(page) {
  const odgovor = page.waitForResponse((r) => r.url().includes('/rpc/zajednica_popis'));
  await page.goto('/#/zajednica/' + PREDMET);
  await page.reload();
  expect((await odgovor).status()).toBe(200);
  await expect(page.locator('#zajednicaRoot .mreza-ucitavanje')).toHaveCount(0);
}
const uPopisu = (page, id) => page.locator('#zajednicaRoot a.lesson-card[href$="' + id + '"]');
async function slikaUcitana(page, kljuc) {
  await page.locator('#zajednicaRoot [data-mod="learn"]').click();
  const img = page.locator('#study-page img.lb-figure__img');
  await expect(img).toHaveCount(1, { timeout: 20000 });
  await expect(img).toHaveAttribute('src', new RegExp('/storage/v1/object/public/post-images/' + kljuc + '/0\\.png'));
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((i) => i.naturalWidth), { message: 'slika se nije učitala', timeout: 20000 }).toBeGreaterThan(0);
}
async function gostNeVidi(browser, baseURL, id) {
  const g = await otvoriKao(browser, baseURL, null);
  try {
    await popisPredmeta(g.page);
    await expect(uPopisu(g.page, id), 'maknuta objava ne smije biti na popisu').toHaveCount(0);
    await g.page.goto('/#/zajednica/' + PREDMET + '/' + id);
    await expect(g.page.locator('#zajednicaRoot .mreza-poruka h2')).toHaveText(await tekst(g.page, 'mreza.noPost'), { timeout: 20000 });
    await expect(g.page.locator('#zajednicaRoot [data-mod]')).toHaveCount(0);
  } finally {
    await g.context.close();
  }
}

// ── 1–7: životni put jedne objave ────────────────────────────────────────────────────────────
test.describe.serial('MREŽA M2 na stagingu — objava, gost, verzija, prijava, uklanjanje', () => {
  let autor, post, kljuc1, kljuc2;
  const OPIS = 'Opis objave ' + hex(4);
  const NAPOMENA = 'Napomena prijave ' + hex(4);
  const RAZLOG = 'Obrazloženje uklanjanja ' + hex(4);

  test('1+2. autor objavi materijal sa slikom s police → toast, adresa objave, živa objava i ključ u_objavi', async ({ browser, baseURL }) => {
    autor = await autorSMaterijalom('a');
    const a = await otvoriKao(browser, baseURL, autor);
    try {
      await otvoriPolicu(a.page);
      post = await objaviUspjesno(a.page, autor.node, OPIS, 'mreza.objavi.uspjeh');
      trag.objave.add(post);
      const red = await objaveZa(autor.node);
      expect(red).toHaveLength(1);
      expect(red[0]).toMatchObject({ id: post, stanje: 'ziva', verzija: 1, subject_id: PREDMET });
      expect(red[0].slike_kljuc, 'objava sa slikom mora imati ključ slika').toBeTruthy();
      kljuc1 = red[0].slike_kljuc;
      expect(await kljucStanje(kljuc1)).toBe('u_objavi');
    } finally {
      await a.context.close();
    }
  });

  test('3. gost vidi objavu, slika se učita iz post-images, uči iz snimke; nijedan odgovor ne nosi user_id autora', async ({ browser, baseURL }) => {
    const g = await otvoriKao(browser, baseURL, null);
    const odgovori = [];
    g.page.on('response', (r) => {
      if (r.url().startsWith(so.BASE) && !r.url().includes('/storage/v1/object/public/')) {
        odgovori.push(r.text().then((t) => ({ url: r.url(), t }), () => ({ url: r.url(), t: '' })));
      }
    });
    try {
      await popisPredmeta(g.page);
      const k = uPopisu(g.page, post);
      await expect(k.locator('h3')).toHaveText(autor.naslov);
      await expect(k).toContainText(autor.nadimak);
      await k.click();
      await expect(g.page.locator('#zajednicaRoot h1')).toHaveText(autor.naslov);
      await expect(g.page.locator('#zajednicaRoot .mreza-opis')).toHaveText(OPIS);
      await expect(g.page.locator('#zajednicaRoot .mreza-brojke')).toHaveText('Kartice: 2 · Pitanja: 1');
      await slikaUcitana(g.page, kljuc1);
      await g.page.goBack();
      await g.page.locator('#zajednicaRoot [data-mod="flashcards"]').click();
      await expect(g.page.locator('#cardQuestion')).toBeVisible();
      await expect(g.page.locator('#cardQuestion')).toHaveText(/^Pojam k[12] v1$/);

      const svi = await Promise.all(odgovori);
      expect(svi.filter((o) => o.url.includes('/rpc/zajednica_popis')).length, 'popis nije uhvaćen').toBeGreaterThan(0);
      expect(svi.filter((o) => o.url.includes('/rpc/objava_citaj') && o.t.includes(autor.naslov)).length, 'čitanje objave nije uhvaćeno').toBeGreaterThan(0);
      expect(svi.filter((o) => o.t.includes(autor.id)).map((o) => o.url), 'odgovor gostu nosi user_id autora').toEqual([]);
    } finally {
      await g.context.close();
    }
  });

  test('4. nova verzija iz sučelja: verzija 2, gost vidi novi sadržaj, stara slika obrisana', async ({ browser, baseURL }) => {
    await upisi(autor, autor.node, gradivo('v2', autor.slika));
    // brana „60 s između verzija"
    const p = await svc('/rest/v1/community_posts?id=eq.' + post, { method: 'PATCH', body: JSON.stringify({ updated_at: new Date(Date.now() - 300000).toISOString() }) });
    expect(p.status).toBeLessThan(300);
    const a = await otvoriKao(browser, baseURL, autor);
    try {
      await otvoriPolicu(a.page);
      await expect(redakMaterijala(a.page, autor.node).locator('.mm-menu [data-mm-post]'))
        .toHaveText(await tekst(a.page, 'mreza.objavi.novaVerzija'), { timeout: 20000 });
      expect(await objaviUspjesno(a.page, autor.node, OPIS, 'mreza.objavi.uspjehVerzija'), 'ista objava').toBe(post);
    } finally {
      await a.context.close();
    }
    const red = await objavaRed(post);
    if (red.slike_kljuc) trag.kljucevi.add(red.slike_kljuc);
    expect(red).toMatchObject({ stanje: 'ziva', verzija: 2 });
    kljuc2 = red.slike_kljuc;
    expect(kljuc2).toBeTruthy();
    expect(kljuc2).not.toBe(kljuc1);
    await slikaNestala(kljuc1);
    const g = await otvoriKao(browser, baseURL, null);
    try {
      await popisPredmeta(g.page);
      await uPopisu(g.page, post).click();
      await slikaUcitana(g.page, kljuc2);
      await g.page.goBack();
      await g.page.locator('#zajednicaRoot [data-mod="flashcards"]').click();
      await expect(g.page.locator('#cardQuestion')).toHaveText(/^Pojam k[12] v2$/);
    } finally {
      await g.context.close();
    }
  });

  test('5. drugi korisnik prijavi objavu; ponovna prijava javlja da je već prijavljeno', async ({ browser, baseURL }) => {
    const b = await noviRacun('b');
    const s = await otvoriKao(browser, baseURL, b);
    try {
      await s.page.goto('/#/zajednica/' + PREDMET + '/' + post);
      const prijavi = async (ocekivano) => {
        await s.page.locator('#zajednicaRoot .mreza-prijavi').click();
        const m = s.page.locator('#prijavaModal');
        await m.locator('#prijavaRazlog').selectOption('netocno');
        await m.locator('#prijavaNapomena').fill(NAPOMENA);
        await m.locator('button[type="submit"]').click();
        await expect(m.locator('.auth-modal__status')).toHaveText(await tekst(s.page, ocekivano), { timeout: 20000 });
        await m.locator('.auth-modal__close').click();
        await expect(m.locator('.auth-modal__card')).toBeHidden();
      };
      await prijavi('mreza.prijava.sent');
      const upit = '/rest/v1/community_reports?post_id=eq.' + post + '&select=reporter_id,stanje,razlog,napomena';
      expect(await redci(upit)).toEqual([{ reporter_id: b.id, stanje: 'otvorena', razlog: 'netocno', napomena: NAPOMENA }]);
      await prijavi('mreza.prijava.already');
      expect(await redci(upit)).toHaveLength(1);
    } finally {
      await s.context.close();
    }
  });

  test('6. administrator vidi prijavu i ukloni s obrazloženjem; gost je ne vidi, slika nestane, autor vidi razlog', async ({ page, browser, baseURL }) => {
    page.on('pageerror', (e) => greskeStranica.push(e.message));
    await page.goto('/editor.html?view=admin');
    const k = page.locator('#adminPrijave li.admin-card', { hasText: autor.naslov });
    await expect(k).toHaveCount(1, { timeout: 30000 });
    await expect(k.locator('.admin-card-q')).toHaveText(autor.naslov);
    await expect(k).toContainText(autor.nadimak);
    await expect(k.locator('.mreza-napomena')).toHaveText('– ' + NAPOMENA);
    await k.locator('textarea').first().fill(RAZLOG);
    await k.locator('.mreza-ukloni').click();
    const ciscenje = cekajCiscenje(page);
    await page.locator('.sokrat-confirm__ok').click();
    await ciscenje;
    await expect(k).toHaveCount(0, { timeout: 20000 });
    expect(await objavaRed(post)).toMatchObject({ stanje: 'uklonjena', razlog: RAZLOG, slike_kljuc: null });
    await slikaNestala(kljuc2);
    await gostNeVidi(browser, baseURL, post);

    const a = await otvoriKao(browser, baseURL, autor);
    try {
      await otvoriPolicu(a.page);
      const moja = a.page.locator('#myPostsCard li[data-post="' + post + '"]');
      await expect(moja).toContainText(await tekst(a.page, 'mreza.moje.uklonjena'), { timeout: 20000 });
      await expect(moja).toContainText(RAZLOG);
      await expect(moja.locator('.mreza-povuci')).toHaveCount(0);
    } finally {
      await a.context.close();
    }
  });

  test('7. ponovna objava uklonjenog materijala je odbijena razumljivom porukom', async ({ browser, baseURL }) => {
    const a = await otvoriKao(browser, baseURL, autor);
    try {
      await otvoriPolicu(a.page);
      await ispuniObjavu(a.page, autor.node, OPIS);
      await expect(dijalog(a.page).locator('.admin-edit__status.is-error'))
        .toHaveText(await tekst(a.page, 'mreza.objavi.errUklonjena'), { timeout: 60000 });
      expect((await objaveZa(autor.node)).map((o) => o.stanje)).toEqual(['uklonjena']);
    } finally {
      await a.context.close();
    }
  });
});

// ── 8–11 ─────────────────────────────────────────────────────────────────────────────────────
test('8. „Povuci objavu" iz sučelja: gost je ne vidi, slika nestane', async ({ browser, baseURL }) => {
  const c = await autorSMaterijalom('c');
  const a = await otvoriKao(browser, baseURL, c);
  try {
    await otvoriPolicu(a.page);
    const id = await objaviUspjesno(a.page, c.node, 'za povlačenje', 'mreza.objavi.uspjeh');
    const kljuc = (await objaveZa(c.node))[0].slike_kljuc;
    await otvoriPolicu(a.page);
    await izbornik(a.page, c.node, '[data-mm-withdraw]');
    const ciscenje = cekajCiscenje(a.page);
    await a.page.locator('.sokrat-confirm__ok').click();
    await ciscenje;
    await expect.poll(async () => (await objavaRed(id)).stanje).toBe('povucena');
    await slikaNestala(kljuc);
    await gostNeVidi(browser, baseURL, id);
  } finally {
    await a.context.close();
  }
});

test('9. brisanje materijala sa živom objavom nudi tri izbora; „Povuci objavu i obriši" makne oboje', async ({ browser, baseURL }) => {
  const d = await autorSMaterijalom('d');
  const a = await otvoriKao(browser, baseURL, d);
  try {
    await otvoriPolicu(a.page);
    const id = await objaviUspjesno(a.page, d.node, 'za brisanje', 'mreza.objavi.uspjeh');
    const kljuc = (await objaveZa(d.node))[0].slike_kljuc;
    await otvoriPolicu(a.page);
    await izbornik(a.page, d.node, '[data-mm-del]');
    const m = dijalog(a.page);
    await expect(m.locator('[data-brisanje]')).toHaveCount(3);
    for (const izbor of ['odustani', 'obrisi', 'povuci']) await expect(m.locator('[data-brisanje="' + izbor + '"]')).toBeVisible();
    const ciscenje = cekajCiscenje(a.page);
    await m.locator('[data-brisanje="povuci"]').click();
    await ciscenje;
    await expect(redakMaterijala(a.page, d.node)).toHaveCount(0, { timeout: 20000 });
    await expect.poll(async () => (await redci('/rest/v1/nodes?id=eq.' + d.node + '&select=deleted_at'))[0].deleted_at).not.toBeNull();
    expect((await objavaRed(id)).stanje).toBe('povucena');
    await slikaNestala(kljuc);
    await gostNeVidi(browser, baseURL, id);
  } finally {
    await a.context.close();
  }
});

test('10. bez nadimka: „Objavi" vodi na postavljanje nadimka, objava ne nastane', async ({ browser, baseURL }) => {
  const e = await autorSMaterijalom('e', { nadimak: false });
  const a = await otvoriKao(browser, baseURL, e);
  try {
    await otvoriPolicu(a.page);
    await ispuniObjavu(a.page, e.node, 'bez nadimka');
    await expect(dijalog(a.page).locator('.admin-edit__status.is-error'))
      .toHaveText(await tekst(a.page, 'mreza.objavi.errNadimak'), { timeout: 60000 });
    await dijalog(a.page).locator('.mreza-nadimak').click();
    await expect(a.page.locator('#profileEditHandle')).toBeFocused({ timeout: 20000 });
    await expect(a.page.locator('.profile-page')).toHaveClass(/\bactive\b/);   // profil nema vlastitu adresu
    await expect(dijalog(a.page)).toHaveCount(0);
    expect(await objaveZa(e.node)).toEqual([]);
    expect(await redci('/rest/v1/community_post_keys?user_id=eq.' + e.id + '&select=kljuc'), 'bez nadimka nema ni javne kopije slike').toEqual([]);
  } finally {
    await a.context.close();
  }
});

test('11. traka „Zajednica" vodi na popis zajednica; kartica na stranici predmeta vodi u zajednicu predmeta', async ({ browser, baseURL }) => {
  const g = await otvoriKao(browser, baseURL, null);
  try {
    await g.page.locator('#topbarCommunity').click();
    await expect(g.page).toHaveURL(/#\/zajednica$/);
    const veza = g.page.locator('#zajednicaRoot a.lesson-card[href="#/zajednica/' + PREDMET + '"]').first();
    const popis = g.page.waitForResponse((r) => r.url().includes('/rpc/zajednica_popis'));
    await veza.click();
    expect((await popis).status()).toBe(200);
    await expect(g.page).toHaveURL(new RegExp('#/zajednica/' + PREDMET + '$'));

    await g.page.goto('/#/subject/' + PREDMET);
    const ulaz = g.page.locator('#zajednicaUlaz');
    await expect(ulaz).toBeVisible();
    const popis2 = g.page.waitForResponse((r) => r.url().includes('/rpc/zajednica_popis'));
    await ulaz.click();
    expect((await popis2).status()).toBe(200);
    await expect(g.page).toHaveURL(new RegExp('#/zajednica/' + PREDMET + '$'));
    await expect(g.page.locator('#zajednicaRoot h1')).toHaveText(await g.page.evaluate((id) => SokratCatalog.getSubject(id).name, PREDMET));
    await expect(g.page.locator('#zajednicaRoot .mreza-ucitavanje')).toHaveCount(0);
  } finally {
    await g.context.close();
  }
});

test.afterEach(() => {
  expect(greskeStranica.splice(0), 'neuhvaćene greške na stranici').toEqual([]);
});
