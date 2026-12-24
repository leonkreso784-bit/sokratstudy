// MREŽA M3 — POZITIVAN PUT na STAGINGU kroz PRAVO sučelje (pravilo #8): „Korisno", „Spremi na policu",
// javni profil, poredak i pretraga, gost. Nijedan RPC ni Edge funkcija nisu podmetnuti (sučelje nad
// lažnim projektom mjere `tests/mreza*.spec.js`, bazu `npm run test:mreza-m3`). AI-token mjeri `mcp:brava`.
//
// ⚠️ PIŠE u bazu → radi SAMO na staging i traži `STAGING_SUPABASE_SERVICE_KEY`; bez njega se PRESKAČE.
//    Sve je jednokratno (`mreza-m3ui-…@sokrat-test.invalid`) i briše se u `afterAll`.
//
// Kroz RPC / servisni ključ radi se SAMO priprema (korisnik, nadimak, materijal, slika, objava, glasovi
// drugih) i pomicanje vremena glasa (brana 2 s). Radnja koja se mjeri uvijek je klik.
const { test, expect } = require('@playwright/test');
const crypto = require('crypto');
const so = require('../scripts/lib/staging-oauth');

const STAGING_REF = 'czljmvigkgiajzjxtndq';
const IMA_STAGING = !!(so.BASE && so.ANON && so.SERVICE && so.ref() === STAGING_REF && !so.jeProdukcija());
const PREDMET = 'accounting';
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
async function rpcKao(k, ime, args) {
  const r = await so.rpc(k.jwt, ime, args);
  if (r.status >= 300) throw new Error(ime + ' ' + r.status + ' ' + r.tekst);
  return r.json;
}
const datoteke = async (bucket, prefix) => {
  const r = await svc('/storage/v1/object/list/' + bucket, { method: 'POST', body: JSON.stringify({ prefix, limit: 100 }) });
  if (!Array.isArray(r.json)) throw new Error('list ' + bucket + ' ' + r.status + ' ' + r.tekst);
  return r.json;
};
const objavaRed = async (id) => (await redci('/rest/v1/community_posts?id=eq.' + id + '&select=stanje,slike_kljuc'))[0];
const glasRed = (post, k) => redci('/rest/v1/community_votes?post_id=eq.' + post + '&user_id=eq.' + k.id + '&select=aktivan');
const kopije = (k) => redci('/rest/v1/nodes?owner_id=eq.' + k.id + '&source_saved_at=not.is.null&deleted_at=is.null&select=id,parent_id,name,source_post_id');

async function noviRacun(oznaka, { nadimak = false } = {}) {
  const k = await so.noviKorisnik({ prefiks: 'mreza-m3ui-' + oznaka });
  trag.korisnici.push(k.id);
  k.jwt = await so.prijava(k.email, k.password);
  if (nadimak) {
    k.nadimak = 'm3' + hex(5);
    await rpcKao(k, 'set_profile_handle', { p_handle: k.nadimak });
    trag.nadimci.push(k.nadimak);
  }
  return k;
}
const cvor = (k, vrsta, ime) => rpcKao(k, 'create_node', { p_parent: null, p_kind: vrsta, p_name: ime });

/** Priprema: materijal (po želji s pravom slikom) i živa objava istim putem kojim ide sučelje. */
async function objavi(autor, naslov, { slika = false } = {}) {
  const node = await cvor(autor, 'study', naslov);
  let put = null;
  if (slika) {
    put = autor.id + '/' + node + '/' + crypto.randomUUID() + '.png';
    const r = await so.http('/storage/v1/object/node-images/' + put, {
      method: 'POST', headers: { apikey: so.ANON, Authorization: 'Bearer ' + autor.jwt, 'Content-Type': 'image/png' }, body: PNG
    });
    if (r.status !== 200) throw new Error('upload ' + r.status + ' ' + await r.text());
  }
  const v = await svc('/rest/v1/node_content?node_id=eq.' + node + '&select=version');
  await rpcKao(autor, 'publish_node', {
    p_node_id: node, p_base_version: v.json[0].version,
    p_payload: {
      schemaVersion: 2,
      prva: {
        name: 'Prva',
        flashcards: [{ id: 'k1', question: 'Pojam', answer: 'Objašnjenje' }],
        quiz: [{ id: 'q1', question: 'Pitanje?', options: ['da', 'ne'], correct: 0 }],
        learn: {
          title: 'Učenje',
          blocks: [{ id: 'b1', type: 'paragraph', text: 'Tekst' }]
            .concat(put ? [{ id: 'b2', type: 'image', src: 'node-img:' + put }] : [])
        }
      }
    }
  });
  const args = { p_node: node, p_subject: PREDMET };
  if (slika) {
    const r = await so.http('/functions/v1/objava-slike', {
      method: 'POST', headers: { apikey: so.ANON, Authorization: 'Bearer ' + autor.jwt, 'Content-Type': 'application/json' },
      body: JSON.stringify({ akcija: 'pripremi', node })
    });
    const p = await r.json();
    if (r.status !== 200 || !p.kljuc) throw new Error('pripremi ' + r.status + ' ' + JSON.stringify(p));
    trag.kljucevi.add(p.kljuc);
    Object.assign(args, { p_kljuc: p.kljuc, p_slike: p.slike });
  }
  const id = (await rpcKao(autor, 'objavi_materijal', args)).id;
  trag.objave.add(id);
  return { id, node, naslov };
}

test.afterAll(async () => {
  test.setTimeout(120000);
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
  const slikeRacuna = async (id) => {             // Storage PRIJE računa (vlasnik objekata)
    const putevi = [];
    for (const m of await datoteke('node-images', id)) {
      if (m.id) putevi.push(id + '/' + m.name);
      else for (const f of await datoteke('node-images', id + '/' + m.name)) putevi.push(id + '/' + m.name + '/' + f.name);
    }
    return putevi;
  };
  for (const id of trag.korisnici) {
    const putevi = await slikeRacuna(id);
    if (putevi.length) await svc('/storage/v1/object/node-images', { method: 'DELETE', body: JSON.stringify({ prefixes: putevi }) });
  }
  await so.pometi();
  if (trag.nadimci.length) await svc('/rest/v1/reserved_handles?handle=in.(' + trag.nadimci.join(',') + ')', { method: 'DELETE' });
  // Pometenost se TVRDI, ne pretpostavlja.
  expect(await redci('/rest/v1/community_posts?author_id=' + u + '&select=id'), 'ostale objave').toEqual([]);
  expect(await redci('/rest/v1/community_votes?user_id=' + u + '&select=post_id'), 'ostali glasovi').toEqual([]);
  expect(await redci('/rest/v1/community_saves?user_id=' + u + '&select=post_id'), 'ostala spremanja').toEqual([]);
  for (const k of trag.kljucevi) expect((await datoteke('post-images', k)).length, 'ostale slike ' + k).toBe(0);
  for (const id of trag.korisnici) {
    expect(await slikeRacuna(id), 'ostale osobne slike ' + id).toEqual([]);
    expect((await svc('/auth/v1/admin/users/' + id)).status, 'račun ' + id).toBe(404);
  }
  console.log('[mreza-m3-staging] pometeno: ' + trag.korisnici.length + ' računa, ' + trag.objave.size + ' objava, ' + trag.kljucevi.size + ' ključeva');
});

// ── preglednik ───────────────────────────────────────────────────────────────────────────────
const greskeStranica = [];
const konteksti = [];
/** Novi kontekst BEZ admin sesije; `tko` = račun koji se prijavi (null = gost). */
async function otvoriKao(browser, baseURL, tko) {
  const context = await browser.newContext({ baseURL, storageState: { cookies: [], origins: [] }, viewport: { width: 1280, height: 800 } });
  konteksti.push(context);
  await context.addInitScript((cfg) => {
    localStorage.setItem('sokrat-supabase-override', JSON.stringify(cfg));
    localStorage.setItem('sokrat-cookie-consent', 'denied');
    localStorage.setItem('sokrat-ui-lang', 'hr');
  }, { url: so.BASE, publishableKey: so.ANON });
  const page = await novaKartica(context);
  if (tko) {
    const greska = await page.evaluate(async (p) => {
      const r = await SokratAuth.getClient().auth.signInWithPassword(p);
      return r.error ? r.error.message : null;
    }, { email: tko.email, password: tko.password });
    expect(greska, 'prijava jednokratnog računa').toBeNull();
    await page.waitForFunction(() => !!SokratAuth.getUser());
  }
  return page;
}
async function novaKartica(context) {
  const page = await context.newPage();
  page.on('pageerror', (e) => greskeStranica.push(e.message));
  await page.goto('/');
  await page.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getClient(), null, { timeout: 25000 });
  return page;
}
test.afterEach(async () => {
  for (const c of konteksti.splice(0)) await c.close();
  expect(greskeStranica.splice(0), 'neuhvaćene greške na stranici').toEqual([]);
});

const tekst = (page, kljuc) => page.evaluate((k) => window.t(k), kljuc);
const rpcOdgovor = (page, ime, sadrzi = '') => page.waitForResponse((r) => r.url().endsWith('/rpc/' + ime)
  && (r.request().postData() || '').includes(sadrzi), { timeout: 30000 });
/** Puno učitavanje adrese (sama izmjena `#` ne učitava stranicu nanovo) i čekanje odgovora baze. */
async function otvoriAdresu(page, hash, rpc) {
  await page.goto('/' + hash);
  const o = rpcOdgovor(page, rpc);
  await page.reload();
  expect((await o).status(), rpc).toBe(200);
}
const adresaObjave = (p) => '#/zajednica/' + PREDMET + '/' + p.id;
const korijen = (page) => page.locator('#zajednicaRoot');
const kartica = (page, id) => page.locator('#zajednicaRoot a.lesson-card[href$="' + id + '"]');
/** Poredak MOJIH objava na popisu (tuđi redovi na stagingu se ne gledaju). */
const poredak = (page, ids) => page.locator('#zajednicaRoot a.lesson-card').evaluateAll(
  (a, moji) => a.map((x) => x.getAttribute('href').split('/').pop()).filter((i) => moji.includes(i)), ids);

const redakPolice = (page, id) => page.locator('#myMaterials .mm-row[data-mm-id="' + id + '"]');
async function otvoriPolicu(page, folder) {
  const izvor = rpcOdgovor(page, 'materijal_izvor');
  await page.locator('#topbarMaterials').click();
  if (folder) {
    const f = redakPolice(page, folder);
    await expect(f).toBeVisible({ timeout: 20000 });
    if (await f.getAttribute('aria-expanded') !== 'true') await f.locator('[data-mm-toggle]').click();
  }
  await izvor;
}
async function slikaKopije(page, tko, node) {
  await page.locator('.study-nav-btn[data-section="learn"]').click();
  const img = page.locator('#study-page img.lb-figure__img');
  await expect(img).toHaveCount(1, { timeout: 20000 });
  await expect(img, 'potpisan URL iz spremačeva prefiksa').toHaveAttribute('src',
    new RegExp('/storage/v1/object/sign/node-images/' + tko.id + '/' + node + '/0\\.png\\?token='));
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((i) => i.naturalWidth), { message: 'slika se nije učitala', timeout: 20000 }).toBeGreaterThan(0);
}

// ── a ────────────────────────────────────────────────────────────────────────────────────────
test('a. „Korisno": klik daje 1 i aria-pressed, ponovni klik 0; poslije učitavanja stanje je iz baze; autor nema gumb', async ({ browser, baseURL }) => {
  const autor = await noviRacun('a', { nadimak: true });
  const post = await objavi(autor, 'ZZ M3 a ' + hex(4));
  const glasac = await noviRacun('a2');
  const page = await otvoriKao(browser, baseURL, glasac);
  const b = page.locator('#mrezaKorisno');
  const stanje = async (pritisnut, broj, poruka) => {
    await expect(b, poruka + ': aria-pressed').toHaveAttribute('aria-pressed', pritisnut, { timeout: 20000 });
    await expect(b.locator('.mreza-korisno-broj'), poruka + ': broj').toHaveText(broj);
  };
  const klik = async () => {
    const o = rpcOdgovor(page, 'oznaci_korisno');
    await b.click();
    expect((await o).status()).toBe(200);
  };

  await otvoriAdresu(page, adresaObjave(post), 'objava_korisnost');
  await stanje('false', '0', 'prije glasa');
  await klik();
  await stanje('true', '1', 'poslije klika');
  expect(await glasRed(post.id, glasac)).toEqual([{ aktivan: true }]);
  await otvoriAdresu(page, adresaObjave(post), 'objava_korisnost');
  await stanje('true', '1', 'poslije učitavanja');

  // brana „2 s između promjena" — vrijeme glasa se pomakne, ne čeka se
  const p = await svc('/rest/v1/community_votes?post_id=eq.' + post.id + '&user_id=eq.' + glasac.id,
    { method: 'PATCH', body: JSON.stringify({ updated_at: new Date(Date.now() - 60000).toISOString() }) });
  expect(p.status).toBeLessThan(300);
  await klik();
  await stanje('false', '0', 'poslije ponovnog klika');
  expect(await glasRed(post.id, glasac)).toEqual([{ aktivan: false }]);
  await otvoriAdresu(page, adresaObjave(post), 'objava_korisnost');
  await stanje('false', '0', 'poslije drugog učitavanja');

  const svoj = await otvoriKao(browser, baseURL, autor);
  await otvoriAdresu(svoj, adresaObjave(post), 'objava_korisnost');
  await expect(svoj.locator('.mreza-korisnost .mreza-korisno-broj')).toHaveText('0', { timeout: 20000 });
  await expect(svoj.locator('#mrezaKorisno'), 'autor na svojoj objavi nema gumb glasa').toHaveCount(0);
  await expect(svoj.locator('#mrezaSpremi'), 'autor svoju objavu ne sprema').toHaveCount(0);
});

// ── b ────────────────────────────────────────────────────────────────────────────────────────
test('b. „Spremi na policu": postojeća i nova polica, „Već je na tvojoj polici", slika i „Iz zajednice" na kopiji, kopija preživi povlačenje', async ({ browser, baseURL }) => {
  test.setTimeout(240000);
  const autor = await noviRacun('b', { nadimak: true });
  const post = await objavi(autor, 'ZZ M3 b ' + hex(4), { slika: true });
  const s1 = await noviRacun('b1');
  const s2 = await noviRacun('b2');
  const polica = await cvor(s1, 'folder', 'ZZ postojeća ' + hex(3));
  const novaPolica = 'ZZ nova ' + hex(3);

  const p1 = await otvoriKao(browser, baseURL, s1);
  await otvoriAdresu(p1, adresaObjave(post), 'objava_korisnost');
  const druga = await novaKartica(p1.context());        // ista sesija, stanje „još nije spremljeno"
  await otvoriAdresu(druga, adresaObjave(post), 'objava_korisnost');
  await expect(druga.locator('#mrezaSpremi')).toBeVisible();

  const spremi = async (page, izbor, ime) => {
    await page.locator('#mrezaSpremi').click();
    await expect(page.locator('#mrezaPolica')).toBeVisible({ timeout: 20000 });
    await page.locator('#mrezaPolica').selectOption(izbor);
    if (ime) await page.locator('#mrezaPolicaIme').fill(ime);
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremljeno')).toBeVisible({ timeout: 60000 });
  };
  const poruka = async (page, kljuc) => {
    await expect(page.locator('.mreza-spremljeno')).toHaveText((await tekst(page, kljuc)) + ' ' + await tekst(page, 'mreza.spremi.otvori'));
    await expect(page.locator('.mreza-spremljeno a.mreza-otvori')).toHaveAttribute('href', /#\/subject\/node/);
  };

  await spremi(p1, polica);
  await poruka(p1, 'mreza.spremi.uspjeh');
  let moje = await kopije(s1);
  expect(moje).toHaveLength(1);
  expect(moje[0]).toMatchObject({ parent_id: polica, name: post.naslov, source_post_id: post.id });
  const node = moje[0].id;

  await spremi(druga, polica);
  await poruka(druga, 'mreza.spremi.vec');
  expect(await kopije(s1), 'drugi klik ne radi drugu kopiju').toHaveLength(1);
  await druga.close();

  // poslije učitavanja: poveznica na kopiju, bez gumba
  await otvoriAdresu(p1, adresaObjave(post), 'objava_korisnost');
  await expect(p1.locator('.mreza-spremi a.mreza-otvori')).toHaveText(await tekst(p1, 'mreza.spremi.naPolici'), { timeout: 20000 });
  await expect(p1.locator('#mrezaSpremi')).toHaveCount(0);

  const potpis = (await tekst(p1, 'mreza.izvor.oznaka')) + ' · @' + autor.nadimak;
  const vezaObjave = adresaObjave(post);
  // „Otvori" → materijal: zaglavlje i slika
  await p1.locator('.mreza-spremi a.mreza-otvori').click();
  await expect(p1.locator('#homeIzvor a.mreza-izvor')).toHaveText(potpis, { timeout: 30000 });
  await expect(p1.locator('#homeIzvor a.mreza-izvor')).toHaveAttribute('href', vezaObjave);
  await slikaKopije(p1, s1, node);
  // polica
  await otvoriPolicu(p1, polica);
  await expect(redakPolice(p1, node).locator('a.mreza-izvor')).toHaveText(potpis, { timeout: 20000 });
  await expect(redakPolice(p1, node).locator('a.mreza-izvor')).toHaveAttribute('href', vezaObjave);

  // nova polica, a materijal se otvara s police
  const p2 = await otvoriKao(browser, baseURL, s2);
  await otvoriAdresu(p2, vezaObjave, 'objava_korisnost');
  await spremi(p2, 'nova', novaPolica);
  await poruka(p2, 'mreza.spremi.uspjeh');
  const folderi = await redci('/rest/v1/nodes?owner_id=eq.' + s2.id + '&kind=eq.folder&select=id,name');
  expect(folderi.map((f) => f.name)).toEqual([novaPolica]);
  moje = await kopije(s2);
  expect(moje.map((m) => m.parent_id)).toEqual([folderi[0].id]);
  await otvoriPolicu(p2, folderi[0].id);
  await expect(redakPolice(p2, moje[0].id).locator('a.mreza-izvor')).toHaveText(potpis, { timeout: 20000 });
  await redakPolice(p2, moje[0].id).locator('[data-mm-main]').click();
  await expect(p2.locator('#homeIzvor a.mreza-izvor')).toHaveText(potpis, { timeout: 30000 });
  await slikaKopije(p2, s2, moje[0].id);

  // autor povuče objavu kroz sučelje
  const pa = await otvoriKao(browser, baseURL, autor);
  await pa.locator('#topbarMaterials').click();
  await expect(redakPolice(pa, post.node).locator('.mm-menu [data-mm-withdraw]')).toHaveCount(1, { timeout: 30000 });
  await redakPolice(pa, post.node).locator('[data-mm-more]').click();
  await redakPolice(pa, post.node).locator('.mm-menu [data-mm-withdraw]').click();
  await pa.locator('.sokrat-confirm__ok').click();
  await expect.poll(async () => (await objavaRed(post.id)).stanje, { timeout: 30000 }).toBe('povucena');
  const kljuc = [...trag.kljucevi].pop();
  await expect.poll(async () => (await datoteke('post-images', kljuc)).length, { message: 'javne slike povučene objave', timeout: 30000 }).toBe(0);

  const poslije = await otvoriKao(browser, baseURL, s1);
  await otvoriPolicu(poslije, polica);
  const bez = await tekst(poslije, 'mreza.izvor.oznaka');
  await expect(redakPolice(poslije, node), 'kopija ostaje na polici').toBeVisible();
  await expect(redakPolice(poslije, node).locator('.mreza-izvor')).toHaveText(bez, { timeout: 20000 });
  await expect(redakPolice(poslije, node).locator('a.mreza-izvor'), 'bez poveznice na povučenu objavu').toHaveCount(0);
  await redakPolice(poslije, node).locator('[data-mm-main]').click();
  await expect(poslije.locator('#homeIzvor .mreza-izvor')).toHaveText(bez, { timeout: 30000 });
  await expect(poslije.locator('#homeIzvor a')).toHaveCount(0);
  await slikaKopije(poslije, s1, node);
});

// ── c ────────────────────────────────────────────────────────────────────────────────────────
test('c. javni profil: privatan (zadano) kaže da je privatan; poslije prekidača drugi korisnik i gost vide ime, opis i objave', async ({ browser, baseURL }) => {
  const autor = await noviRacun('c', { nadimak: true });
  const IME = 'Ime ' + hex(4), OPIS = 'Opis profila ' + hex(4);
  await rpcKao(autor, 'set_profile_identity', { p_display_name: IME, p_bio: OPIS });
  const post = await objavi(autor, 'ZZ M3 c ' + hex(4));
  const hash = '#/u/' + autor.nadimak;

  const drugi = await otvoriKao(browser, baseURL, await noviRacun('c2'));
  const root = drugi.locator('#korisnikRoot');
  await otvoriAdresu(drugi, adresaObjave(post), 'objava_citaj');
  const odgovor = rpcOdgovor(drugi, 'profil_javni');
  await drugi.locator('#zajednicaRoot a.mreza-autor').click();
  expect((await odgovor).status()).toBe(200);
  await expect(drugi).toHaveURL(new RegExp(hash + '$'));

  const privatan = async (page) => {
    const r = page.locator('#korisnikRoot');
    await expect(r.locator('.mreza-poruka h2'), 'poruka o privatnosti').toHaveText(await tekst(page, 'mreza.profil.private'), { timeout: 20000 });
    await expect(r.locator('a.lesson-card')).toHaveCount(0);
    for (const tajna of [IME, OPIS, post.naslov]) await expect(r).not.toContainText(tajna);
  };
  await privatan(drugi);
  const gost = await otvoriKao(browser, baseURL, null);
  await otvoriAdresu(gost, hash, 'profil_javni');
  await privatan(gost);

  const svoj = await otvoriKao(browser, baseURL, autor);
  await svoj.locator('#authNavBtn').click();
  const prekidac = svoj.locator('#profileVidljivostSwitch');
  await expect(prekidac, 'zadano je privatan').toHaveAttribute('aria-checked', 'false', { timeout: 30000 });
  const upis = rpcOdgovor(svoj, 'set_profile_visibility');
  await prekidac.click();
  expect((await upis).status()).toBe(200);
  await expect(prekidac).toHaveAttribute('aria-checked', 'true');
  expect((await redci('/rest/v1/profile_identity?user_id=eq.' + autor.id + '&select=visibility'))[0].visibility).toBe('public');

  for (const page of [drugi, gost]) {
    await otvoriAdresu(page, hash, 'profil_javni');
    const r = page.locator('#korisnikRoot');
    await expect(r.locator('h1')).toHaveText('@' + autor.nadimak, { timeout: 20000 });
    await expect(r.locator('.mreza-glava .profile-meta'), 'ime').toHaveText(IME);
    await expect(r.locator('.mreza-profil-opis'), 'opis').toHaveText(OPIS);
    await expect(r.locator('a.lesson-card h3'), 'objave').toHaveText([post.naslov]);
  }
  await root.locator('a.lesson-card').click();
  await expect(drugi.locator('#zajednicaRoot h1')).toHaveText(post.naslov, { timeout: 20000 });
});

// ── d ────────────────────────────────────────────────────────────────────────────────────────
test('d. poredak Najnovije/Najbolje i pretraga: token vraća samo moje; nadimak privatnog autora ništa, javnog njegovu objavu', async ({ browser, baseURL }) => {
  const token = 'tk' + hex(6);
  const privatni = await noviRacun('d', { nadimak: true });
  const javni = await noviRacun('d2', { nadimak: true });
  await rpcKao(javni, 'set_profile_visibility', { p_vidljivost: 'public' });
  const starija = await objavi(privatni, 'ZZ M3 ' + token + ' starija');
  const novija = await objavi(javni, 'ZZ M3 ' + token + ' novija');
  for (const o of ['d3', 'd4']) await rpcKao(await noviRacun(o), 'oznaci_korisno', { p_id: starija.id, p_korisno: true });
  const moji = [starija.id, novija.id];

  const page = await otvoriKao(browser, baseURL, null);
  await otvoriAdresu(page, '#/zajednica/' + PREDMET, 'zajednica_popis');
  const radnja = async (klik) => {
    const o = rpcOdgovor(page, 'zajednica_popis');
    await klik();
    expect((await o).status()).toBe(200);
    await expect(korijen(page).locator('.mreza-ucitavanje')).toHaveCount(0);
  };
  const ocekuj = (ids, poruka) => expect.poll(() => poredak(page, moji), { message: poruka, timeout: 20000 }).toEqual(ids);

  await expect(page.locator('#mrezaPoredak-novo')).toHaveAttribute('aria-pressed', 'true');
  await ocekuj([novija.id, starija.id], 'Najnovije');
  await radnja(() => page.locator('#mrezaPoredak-najbolje').click());
  await expect(page.locator('#mrezaPoredak-najbolje')).toHaveAttribute('aria-pressed', 'true');
  await ocekuj([starija.id, novija.id], 'Najbolje');
  await expect(kartica(page, starija.id).locator('.mreza-korisno span')).toHaveText('2');
  await radnja(() => page.locator('#mrezaPoredak-novo').click());
  await ocekuj([novija.id, starija.id], 'opet Najnovije');

  const trazi = (upit) => radnja(async () => {
    await page.locator('#mrezaUpit').fill(upit);
    await page.locator('#mrezaTrazi').click();
  });
  const sve = korijen(page).locator('a.lesson-card h3');
  await trazi(token);
  await expect(sve, 'token vraća samo moje').toHaveText([novija.naslov, starija.naslov]);
  await trazi(privatni.nadimak);
  await expect(korijen(page).locator('.mreza-poruka h2'), 'nadimak privatnog autora')
    .toHaveText((await tekst(page, 'mreza.search.none')).replace('{q}', privatni.nadimak), { timeout: 20000 });
  await expect(sve).toHaveCount(0);
  await trazi(javni.nadimak);
  await expect(sve, 'nadimak javnog autora').toHaveText([novija.naslov]);
  await radnja(() => page.locator('#mrezaOcisti').click());
  await ocekuj([novija.id, starija.id], 'poslije „Očisti"');
});

// ── e ────────────────────────────────────────────────────────────────────────────────────────
test('e. gost vidi broj „korisno", nema gumba glasa ni „Spremi", ima poziv na prijavu', async ({ browser, baseURL }) => {
  const autor = await noviRacun('e', { nadimak: true });
  const post = await objavi(autor, 'ZZ M3 e ' + hex(4));
  await rpcKao(await noviRacun('e2'), 'oznaci_korisno', { p_id: post.id, p_korisno: true });

  const page = await otvoriKao(browser, baseURL, null);
  await otvoriAdresu(page, '#/zajednica/' + PREDMET, 'zajednica_popis');
  await expect(kartica(page, post.id).locator('.mreza-korisno span'), 'broj na popisu').toHaveText('1', { timeout: 20000 });
  const o = rpcOdgovor(page, 'objava_korisnost');
  await kartica(page, post.id).click();
  expect((await o).status()).toBe(200);

  const blok = page.locator('.mreza-korisnost');
  await expect(blok.locator('.mreza-korisno-broj'), 'broj na objavi').toHaveText('1', { timeout: 20000 });
  await expect(page.locator('#mrezaKorisno'), 'gost nema gumb glasa').toHaveCount(0);
  await expect(page.locator('#mrezaSpremi'), 'gost nema „Spremi"').toHaveCount(0);
  const poziv = blok.locator('.mreza-korisno-prijava');
  await expect(poziv).toHaveText(await tekst(page, 'mreza.korisno.gost'));
  await expect(page.locator('#authModal .auth-modal__card')).toBeHidden();
  await poziv.click();
  await expect(page.locator('#authModal .auth-modal__card'), 'poziv otvara prijavu').toBeVisible();
});
