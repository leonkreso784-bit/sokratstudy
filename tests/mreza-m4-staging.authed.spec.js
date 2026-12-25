// MREŽA M4 — POZITIVAN PUT na STAGINGU kroz PRAVO sučelje (pravilo #8): komentari uz objavu, rasprava
// zajednice, prijava teksta, administrator. Ni jedan RPC nije podmetnut (to rade `tests/mreza-*.spec.js`;
// bazu samu mjeri `npm run test:mreza-rasprava`). Ovdje se mjeri SPOJ sučelja i baze.
//
// ⚠️ PIŠE u bazu → radi SAMO na staging i traži `STAGING_SUPABASE_SERVICE_KEY`; bez njega se PRESKAČE.
//    Sve je jednokratno (`mreza-m4-…@sokrat-test.invalid`, tekst s prefiksom „ZZ M4 <hex>") i briše se u
//    `afterAll`. `mod_actions` i `*_content_versions` se NE diraju.
// ⚠️ Brane učestalosti (novi račun: 3 rasprave i 10 komentara u 24 h): svaki račun ima svoju ulogu.
// Kroz RPC se radi SAMO priprema (nadimak, materijal, objava i ono što korak ne mjeri).
const { test, expect } = require('@playwright/test');
const crypto = require('crypto');
const so = require('../scripts/lib/staging-oauth');

const STAGING_REF = 'czljmvigkgiajzjxtndq';
const IMA_STAGING = !!(so.BASE && so.ANON && so.SERVICE && so.ref() === STAGING_REF && !so.jeProdukcija());
const PREDMET = 'accounting';                 // predmet kataloga koji staging ima u `community_subjects`
const hex = (n) => crypto.randomBytes(n).toString('hex');
const OZNAKA = 'ZZ M4 ' + hex(3);
const XSS = '<img src=x onerror="window.__xss=1">';

test.skip(!IMA_STAGING, 'traži STAGING_SUPABASE_URL/ANON/SERVICE_KEY (test piše u bazu)');

// ── servisni pomoćnici ───────────────────────────────────────────────────────────────────────
const trag = { korisnici: [], nadimci: [] };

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

async function noviRacun(oznaka) {
  const k = await so.noviKorisnik({ prefiks: 'mreza-m4-' + oznaka });
  trag.korisnici.push(k.id);
  k.jwt = await so.prijava(k.email, k.password);
  k.nadimak = 'm4' + hex(5);
  await rpcKao(k.jwt, 'set_profile_handle', { p_handle: k.nadimak });
  trag.nadimci.push(k.nadimak);
  return k;
}
const racuni = {};
/** Jedan račun po ulozi, stvoren kad prvi put zatreba (štedi prijave: staging vraća 429). */
async function racun(uloga) { return racuni[uloga] || (racuni[uloga] = await noviRacun(uloga)); }

let objavaId = null;
/** Živa objava materijala računa `autor` (priprema kroz RPC; samu objavu mjeri M2 spec). */
async function objava() {
  if (objavaId) return objavaId;
  const a = await racun('autor');
  const node = await rpcKao(a.jwt, 'create_node', { p_parent: null, p_kind: 'study', p_name: OZNAKA + ' materijal' });
  const v = await svc('/rest/v1/node_content?node_id=eq.' + node + '&select=version');
  await rpcKao(a.jwt, 'publish_node', { p_node_id: node, p_base_version: v.json[0].version, p_payload: {
    schemaVersion: 2, prva: { name: 'Prva', flashcards: [{ id: 'k1', question: 'Pojam', answer: 'Objašnjenje' }] } } });
  objavaId = (await rpcKao(a.jwt, 'objavi_materijal', { p_node: node, p_subject: PREDMET })).id;
  return objavaId;
}
const temaRpc = async (k, naslov, extra) => (await rpcKao(k.jwt, 'rasprava_objavi',
  Object.assign({ p_subject: PREDMET, p_vrsta: 'pitanje', p_naslov: naslov }, extra))).id;
const komRpc = async (k, cilj, id, tekst, rod) => (await rpcKao(k.jwt, 'komentiraj',
  { p_cilj: cilj, p_id: id, p_tekst: tekst, p_roditelj: rod || null })).id;

// ── preglednik ───────────────────────────────────────────────────────────────────────────────
const greskeStranica = [];
const sesije = {};
/** Kontekst BEZ admin sesije po računu (`null` = gost), jedan za cijelu vrtnju. */
async function kao(browser, baseURL, tko, kljuc) {
  const ime = kljuc || (tko ? tko.id : 'gost');
  if (sesije[ime]) return sesije[ime].page;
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
  sesije[ime] = { page, context };
  return page;
}

const tekst = (page, kljuc) => page.evaluate((k) => window.t(k), kljuc);
const korijen = (page) => page.locator('#zajednicaRoot');
const BAZA_POPISA = '#/zajednica/' + PREDMET + '/rasprava';
/** Svjež ulazak na adresu (puno učitavanje) i čekanje odgovora RPC-a koji ekran čita. */
async function idi(page, hash, rpc) {
  await page.goto('/' + hash);
  const odgovor = page.waitForResponse((r) => r.url().includes('/rpc/' + rpc), { timeout: 30000 });
  await page.reload();
  const status = (await odgovor).status();
  expect(status, rpc).toBeLessThan(600);
  return status;
}
// ⚠️ Negativna tvrdnja smije doći tek kad je sadržaj NACRTAN: naslov niti i filtri postoje i dok piše
// „Učitavanje", pa bi `not.toContainText` / `toHaveCount(0)` prošli uprazno.
/** Popis ili „još nema komentara" crtaju se samo iz dohvaćene niti. */
const nitNacrtana = (page) => expect(korijen(page).locator('.mreza-kom > .mreza-kom__popis, .mreza-kom > .mreza-kom__prazno')).toBeVisible();
/** Popis rasprava je dočitan: nema ni „Učitavanje" ni kartice greške. */
async function popisNacrtan(page) {
  await expect(korijen(page).locator('.mreza-filtri')).toBeVisible();
  await expect(korijen(page).locator('.mreza-status', { hasText: 'Učitavanje' })).toHaveCount(0);
  await expect(korijen(page).locator('.mreza-poruka .cta-button.primary')).toHaveCount(0);
}
const naObjavu = async (page) => {
  await idi(page, '#/zajednica/' + PREDMET + '/' + objavaId, 'komentari_citaj');
  await nitNacrtana(page);
};
const naTemu = async (page, id) => {
  await idi(page, BAZA_POPISA + '/' + id, 'rasprava_citaj');
  await expect(korijen(page).locator('.mreza-clanak')).toBeVisible();
};
const naPopis = async (page) => {
  expect(await idi(page, BAZA_POPISA, 'rasprava_popis'), 'rasprava_popis').toBe(200);
  await popisNacrtan(page);
};
/** Klik na filtar + odgovor popisa. */
async function filtar(page, ime) {
  const odgovor = page.waitForResponse((r) => r.url().includes('/rpc/rasprava_popis'));
  await korijen(page).locator('[data-filtar="' + ime + '"]').click();
  expect((await odgovor).status()).toBe(200);
  await popisNacrtan(page);      // klik prazni popis: bez ovoga `toHaveCount(0)` prolazi prije podataka
}
const otvoriMoje = async (page) => {
  const r = page.waitForResponse((x) => x.url().includes('/rpc/moje_rasprave'));
  const c = page.waitForResponse((x) => x.url().includes('/rpc/moji_uklonjeni_komentari'));
  await korijen(page).locator('[data-filtar="moje"]').click();
  expect((await r).status()).toBe(200);
  expect((await c).status()).toBe(200);
};
const redakTeme = (page, naslov) => korijen(page).locator('a.mreza-tema', { has: page.locator('h3', { hasText: naslov }) });
/** Stavka niti po tekstu njezina VLASTITOG tijela (ne tijela odgovora ispod nje). */
const stavka = (page, t) => korijen(page).locator('li[data-komentar]')
  .filter({ has: page.locator(':scope > .mreza-kom__tijelo', { hasText: t }) });
const glavniObrazac = (page) => korijen(page).locator('.mreza-kom > form.mreza-kom__obrazac');
/** Napiši komentar prve razine kroz obrazac i pričekaj da se pojavi u niti. */
async function napisi(page, t) {
  await glavniObrazac(page).locator('textarea').fill(t);
  const odgovor = page.waitForResponse((r) => r.url().includes('/rpc/komentiraj'));
  await glavniObrazac(page).locator('button[type="submit"]').click();
  expect((await odgovor).status(), 'komentiraj').toBe(200);
  await expect(stavka(page, t)).toHaveCount(1, { timeout: 20000 });
  await expect(glavniObrazac(page).locator('textarea'), 'polje se isprazni').toHaveValue('');
}
const gumbKom = (page, t, cls) => stavka(page, t).locator(':scope > .mreza-kom__tijelo > .mreza-radnje > ' + cls);
const nemaXss = async (page) => {
  expect(await page.evaluate(() => window.__xss), 'window.__xss').toBeUndefined();
  await expect(page.locator('#zajednicaRoot img:not([src^="assets/nacini/"]), #adminPrijave img[src="x"]')).toHaveCount(0);
};

async function pometi() {
  if (!trag.korisnici.length) return;
  const u = 'in.(' + trag.korisnici.join(',') + ')';
  await svc('/rest/v1/community_text_reports?reporter_id=' + u, { method: 'DELETE' });
  await svc('/rest/v1/community_threads?author_id=' + u, { method: 'DELETE' });
  await svc('/rest/v1/community_posts?author_id=' + u, { method: 'DELETE' });
  await so.pometi();
  if (trag.nadimci.length) await svc('/rest/v1/reserved_handles?handle=in.(' + trag.nadimci.join(',') + ')', { method: 'DELETE' });
}

test.afterEach(() => {
  expect(greskeStranica.splice(0), 'neuhvaćene greške na stranici').toEqual([]);
});
test.afterAll(async () => {
  test.setTimeout(120000);
  for (const k of Object.keys(sesije)) { await sesije[k].context.close(); delete sesije[k]; }
  await pometi();
  if (!trag.korisnici.length) return;
  const u = 'in.(' + trag.korisnici.join(',') + ')';
  // Pometenost se TVRDI, ne pretpostavlja.
  expect(await redci('/rest/v1/community_threads?author_id=' + u + '&select=id'), 'ostale rasprave').toEqual([]);
  expect(await redci('/rest/v1/community_comments?author_id=' + u + '&select=id'), 'ostali komentari').toEqual([]);
  expect(await redci('/rest/v1/community_posts?author_id=' + u + '&select=id'), 'ostale objave').toEqual([]);
  expect(await redci('/rest/v1/community_text_reports?reporter_id=' + u + '&select=id'), 'ostale prijave').toEqual([]);
  for (const id of trag.korisnici) expect((await svc('/auth/v1/admin/users/' + id)).status, 'račun ' + id).toBe(404);
  console.log('[mreza-m4-staging] pometeno računa: ' + trag.korisnici.length);
});

test('1. komentar uz živu objavu: napiši, odgovori drugim računom, na odgovoru nema „Odgovori"', async ({ browser, baseURL }) => {
  await objava();
  const b = await racun('komentator');
  const PRVI = OZNAKA + ' komentar prvi', ODG = OZNAKA + ' odgovor autora';
  const pb = await kao(browser, baseURL, b);
  await naObjavu(pb);
  await napisi(pb, PRVI);
  await expect(stavka(pb, PRVI)).toContainText(b.nadimak);

  const pa = await kao(browser, baseURL, await racun('autor'));
  await naObjavu(pa);
  // Pričekaj da je nadimak pročitan (glavno polje postoji): klik prije toga ostavi polje odgovora bez fokusa.
  await expect(glavniObrazac(pa).locator('textarea')).toBeVisible();
  await gumbKom(pa, PRVI, '.mreza-odgovori').click();
  const polje = stavka(pa, PRVI).locator('textarea');
  await expect(polje).toBeFocused();
  await polje.fill(ODG);
  await stavka(pa, PRVI).locator('form button[type="submit"]').click();
  const pod = stavka(pa, PRVI).locator('.mreza-kom__odgovori > li');
  await expect(pod).toHaveCount(1, { timeout: 20000 });
  await expect(pod).toContainText(ODG);
  await expect(pod.locator('.mreza-odgovori'), 'na odgovoru nema „Odgovori"').toHaveCount(0);
  await expect(gumbKom(pa, PRVI, '.mreza-odgovori'), 'na prvoj razini ima').toHaveCount(1);
  await expect(stavka(pa, PRVI).locator(':scope > .mreza-kom__tijelo form'), 'obrazac odgovora se zatvorio').toHaveCount(0);

  await naObjavu(pb);                                   // trajno u bazi, ne samo u stanju drugog preglednika
  await expect(stavka(pb, PRVI).locator('.mreza-kom__odgovori > li')).toContainText(ODG);
});

test('2. nespremljen tekst (komentar, odgovor, nova rasprava) preživi SokratMreza.osvjezi()', async ({ browser, baseURL }) => {
  await objava();
  const b = await racun('komentator');
  await komRpc(await racun('autor'), 'objava', objavaId, OZNAKA + ' meta za odgovor');
  const p = await kao(browser, baseURL, b);
  await naObjavu(p);
  await glavniObrazac(p).locator('textarea').fill('nespremljen glavni');
  await gumbKom(p, OZNAKA + ' meta za odgovor', '.mreza-odgovori').click();
  const odg = stavka(p, OZNAKA + ' meta za odgovor').locator('textarea');
  await odg.fill('nespremljen odgovor');
  await p.evaluate(() => window.SokratMreza.osvjezi());
  await expect(glavniObrazac(p).locator('textarea')).toHaveValue('nespremljen glavni');
  await expect(odg).toHaveValue('nespremljen odgovor');
  // `soft`: tekst i fokus su dvije tvrdnje; pad fokusa ne smije sakriti ostatak testa.
  await expect.soft(odg, 'fokus ostaje u polju odgovora poslije vanjskog osvjezi() (objava)').toBeFocused({ timeout: 3000 });

  await naPopis(p);
  await korijen(p).locator('.mreza-nova').click();
  await korijen(p).locator('[data-polje="naslov"]').fill('nespremljen naslov');
  await korijen(p).locator('[data-polje="tekst"]').fill('nespremljen tekst');
  await p.evaluate(() => window.SokratMreza.osvjezi());
  await expect(korijen(p).locator('[data-polje="naslov"]')).toHaveValue('nespremljen naslov');
  await expect(korijen(p).locator('[data-polje="tekst"]')).toHaveValue('nespremljen tekst');
  await expect.soft(korijen(p).locator('[data-polje="tekst"]'), 'fokus u obrascu nove rasprave poslije vanjskog osvjezi()').toBeFocused({ timeout: 3000 });
});

test('3+4. pitanje kroz obrazac → popis, Moje, Bez odgovora; prihvat = „Riješeno" i prvi; poništavanje', async ({ browser, baseURL }) => {
  const q = await racun('pitac');
  const NASLOV = OZNAKA + ' kako se knjiži amortizacija?';
  const p = await kao(browser, baseURL, q);
  await naPopis(p);
  await korijen(p).locator('.mreza-nova').click();
  await korijen(p).locator('[data-polje="vrsta"]').selectOption('pitanje');
  await korijen(p).locator('[data-polje="naslov"]').fill(NASLOV);
  await korijen(p).locator('[data-polje="tekst"]').fill('Prvi redak\n\nDrugi redak');
  await korijen(p).locator('.mreza-nova-forma button[type="submit"]').click();
  await expect(p).toHaveURL(new RegExp(BAZA_POPISA + '/[0-9a-f-]{36}$'), { timeout: 30000 });
  const id = p.url().split('/').pop();
  await expect(korijen(p).locator('.mreza-clanak h2')).toHaveText(NASLOV);
  await expect(korijen(p).locator('.mreza-clanak .mreza-kom__tekst')).toHaveText('Prvi redak\n\nDrugi redak', { useInnerText: true });

  await naPopis(p);
  await expect(redakTeme(p, NASLOV)).toHaveCount(1);
  await expect(redakTeme(p, NASLOV)).toContainText('Odgovora: 0');
  await filtar(p, 'bez');
  await expect(redakTeme(p, NASLOV), 'bez odgovora je sadrži').toHaveCount(1);
  await otvoriMoje(p);
  await expect(redakTeme(p, NASLOV), 'Moje rasprave').toHaveCount(1);

  const K1 = OZNAKA + ' odgovor raniji', K2 = OZNAKA + ' odgovor kasniji';
  const pb = await kao(browser, baseURL, await racun('komentator'));
  await naTemu(pb, id);
  await expect(gumbKom(pb, NASLOV, '.mreza-prihvati')).toHaveCount(0);
  await napisi(pb, K1);
  await naPopis(p);
  await expect(redakTeme(p, NASLOV)).toContainText('Odgovora: 1');
  await filtar(p, 'bez');
  await expect(korijen(p).locator('[data-filtar="bez"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(redakTeme(p, NASLOV), 'poslije prvog odgovora nije „bez odgovora"').toHaveCount(0);

  const pa = await kao(browser, baseURL, await racun('autor'));
  await naTemu(pa, id);
  await napisi(pa, K2);
  await expect(pa.locator('#zajednicaRoot .mreza-prihvati'), 'tko nije autor pitanja ne prihvaća').toHaveCount(0);

  await naTemu(p, id);
  const prva = korijen(p).locator('.mreza-kom > .mreza-kom__popis > li').first();
  await expect(prva).toContainText(K1);
  await gumbKom(p, K2, '.mreza-prihvati').click();
  await expect(stavka(p, K2)).toHaveClass(/is-prihvacen/, { timeout: 20000 });
  await expect(prva, 'prihvaćen stoji prvi').toContainText(K2);
  await expect(korijen(p).locator('.mreza-clanak .mreza-oznaka')).toHaveText(await tekst(p, 'mreza.rasprava.solved'));
  await naPopis(p);
  await expect(redakTeme(p, NASLOV).locator('.mreza-oznaka')).toHaveText(await tekst(p, 'mreza.rasprava.solved'));
  await naTemu(pb, id);                                 // i drugome je prvi
  await expect(korijen(pb).locator('.mreza-kom > .mreza-kom__popis > li').first()).toContainText(K2);

  await naTemu(p, id);
  await gumbKom(p, K2, '.mreza-prihvati').click();
  await expect(stavka(p, K2)).not.toHaveClass(/is-prihvacen/, { timeout: 20000 });
  await expect(prva, 'poništeno: opet po vremenu').toContainText(K1);
  await expect(korijen(p).locator('.mreza-clanak .mreza-oznaka')).toHaveCount(0);
  await naPopis(p);
  await expect(redakTeme(p, NASLOV)).toHaveCount(1);
  await expect(redakTeme(p, NASLOV).locator('.mreza-oznaka')).toHaveCount(0);
});

test('5. vrsta „rok" traži datum; naslov bez slova i brojke dobiva razumljivu rečenicu', async ({ browser, baseURL }) => {
  const p = await kao(browser, baseURL, await racun('pitac'));
  const pozivi = [];
  const slusaj = (r) => { if (r.url().includes('/rpc/rasprava_objavi')) pozivi.push(r); };
  p.on('request', slusaj);
  await naPopis(p);
  await korijen(p).locator('.mreza-nova').click();
  const datumRed = korijen(p).locator('[data-polje="rok"]');
  const salji = korijen(p).locator('.mreza-nova-forma button[type="submit"]');
  const status = korijen(p).locator('.mreza-nova-forma .mreza-status');
  await korijen(p).locator('[data-polje="vrsta"]').selectOption('pitanje');
  await expect(datumRed).toBeHidden();
  await korijen(p).locator('[data-polje="vrsta"]').selectOption('rok');
  await expect(datumRed).toBeVisible();
  const NASLOV = OZNAKA + ' rok za seminar';
  await korijen(p).locator('[data-polje="naslov"]').fill(NASLOV);
  await salji.click();
  await expect(status).toHaveText(await tekst(p, 'mreza.rasprava.errRok'));
  expect(pozivi, 'bez datuma se ne šalje').toHaveLength(0);

  await datumRed.fill('2031-01-01');                    // izvan dvije godine → baza
  await salji.click();
  await expect.poll(() => pozivi.length).toBe(1);
  await expect(status).toHaveText(await tekst(p, 'mreza.rasprava.errRok'), { timeout: 20000 });

  const za10 = new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10);
  await datumRed.fill(za10);
  await korijen(p).locator('[data-polje="naslov"]').fill('?!?!?!');
  await salji.click();
  await expect.poll(() => pozivi.length).toBe(2);
  await expect(status).toHaveText(await tekst(p, 'mreza.rasprava.errNaslov'), { timeout: 20000 });
  await expect(korijen(p)).not.toContainText('rasprava_naslov');
  await expect(korijen(p).locator('[data-polje="naslov"]'), 'upisano ostaje').toHaveValue('?!?!?!');
  await expect(datumRed).toHaveValue(za10);

  await korijen(p).locator('[data-polje="naslov"]').fill(NASLOV);
  await salji.click();
  await expect(p).toHaveURL(new RegExp(BAZA_POPISA + '/[0-9a-f-]{36}$'), { timeout: 30000 });
  await expect(korijen(p).locator('.mreza-clanak')).toContainText('Rok:');
  await naPopis(p);
  await filtar(p, 'rok');
  await expect(redakTeme(p, NASLOV)).toContainText('Rok:');
  p.off('request', slusaj);
});

test('6. prijava komentara i rasprave → administrator ostavi i ukloni → autor vidi razlog', async ({ page, browser, baseURL }) => {
  page.on('pageerror', (e) => greskeStranica.push(e.message));
  await objava();
  const v = await racun('prijavljeni');
  const NASLOV = OZNAKA + ' sporna rasprava', KOSTAJE = OZNAKA + ' komentar koji ostaje', KUKLONJEN = OZNAKA + ' komentar za uklanjanje';
  const RAZLOG_T = OZNAKA + ' razlog uklanjanja rasprave', RAZLOG_K = OZNAKA + ' razlog uklanjanja komentara';
  const id = await temaRpc(v, NASLOV, { p_tekst: OZNAKA + ' tekst sporne' });
  await komRpc(v, 'rasprava', id, KOSTAJE);
  await komRpc(v, 'objava', objavaId, KUKLONJEN);

  const pr = await kao(browser, baseURL, await racun('prijavitelj'));
  const prijavi = async (gumb, naslovKljuc) => {
    await gumb.click();
    const m = pr.locator('#prijavaModal');
    await expect(m.locator('#prijavaNaslov')).toHaveText(await tekst(pr, naslovKljuc));
    expect(await m.locator('#prijavaRazlog option').evaluateAll((o) => o.map((x) => x.value)), 'razlozi BEZ autorskih prava')
      .toEqual(['', 'netocno', 'spam', 'uvredljivo', 'ostalo']);
    await m.locator('#prijavaRazlog').selectOption('uvredljivo');
    await m.locator('button[type="submit"]').click();
    await expect(m.locator('.auth-modal__status')).toHaveText(await tekst(pr, 'mreza.prijava.sent'), { timeout: 20000 });
    await m.locator('.auth-modal__close').click();
    await expect(m.locator('.auth-modal__card')).toBeHidden();
  };
  await naTemu(pr, id);
  await prijavi(korijen(pr).locator('.mreza-prijavi-raspravu'), 'mreza.komentari.reportThread');
  await prijavi(gumbKom(pr, KOSTAJE, '.mreza-prijavi-tekst'), 'mreza.komentari.reportComment');
  await naObjavu(pr);
  await prijavi(gumbKom(pr, KUKLONJEN, '.mreza-prijavi-tekst'), 'mreza.komentari.reportComment');

  await page.goto('/editor.html?view=admin');
  const red = page.locator('#adminPrijave .mreza-prijt li.admin-card');
  const tema = red.filter({ has: page.locator('.mreza-prijt-tekst', { hasText: OZNAKA + ' tekst sporne' }) });
  const ostaje = red.filter({ has: page.locator('.mreza-prijt-tekst', { hasText: KOSTAJE }) });
  const ukloni = red.filter({ has: page.locator('.mreza-prijt-tekst', { hasText: KUKLONJEN }) });
  for (const k of [tema, ostaje, ukloni]) await expect(k).toHaveCount(1, { timeout: 30000 });
  await expect(tema).toContainText(v.nadimak);

  await ostaje.locator('.mreza-ostavi').click();
  await page.locator('.sokrat-confirm__ok').click();
  await expect(ostaje).toHaveCount(0, { timeout: 20000 });
  await tema.locator('textarea').first().fill(RAZLOG_T);
  await tema.locator('.mreza-ukloni').click();
  await page.locator('.sokrat-confirm__ok').click();
  await expect(tema).toHaveCount(0, { timeout: 20000 });
  await ukloni.locator('textarea').first().fill(RAZLOG_K);
  await ukloni.locator('.mreza-ukloni').click();
  await page.locator('.sokrat-confirm__ok').click();
  await expect(ukloni).toHaveCount(0, { timeout: 20000 });

  const pv = await kao(browser, baseURL, v);
  await naPopis(pv);
  await expect(redakTeme(pv, NASLOV), 'uklonjene nema na javnom popisu').toHaveCount(0);
  await otvoriMoje(pv);
  const moja = korijen(pv).locator('.mreza-moja', { hasText: NASLOV });
  await expect(moja).toContainText(await tekst(pv, 'mreza.rasprava.stateRemoved'));
  await expect(moja.locator('.mreza-razlog')).toContainText(RAZLOG_T);
  const uk = korijen(pv).locator('.mreza-uklonjeni li', { hasText: RAZLOG_K });
  await expect(uk).toHaveCount(1);
  await expect(uk.locator('.mreza-razlog')).toContainText(RAZLOG_K);
  await expect(korijen(pv).locator('.mreza-uklonjeni'), 'ostavljeni komentar nije među uklonjenima').not.toContainText(KOSTAJE);
  await expect(korijen(pv).locator('.mreza-uklonjeni')).not.toContainText(KUKLONJEN);
  await uk.locator('a.mreza-cilj').click();
  await expect(pv).toHaveURL(new RegExp('#/zajednica/' + PREDMET + '/' + objavaId + '$'));
  await expect(korijen(pv).locator('.mreza-kom__naslov')).toBeVisible();
  await expect(korijen(pv), 'autor vidi razlog i u niti').toContainText(RAZLOG_K, { timeout: 20000 });

  await idi(pr, BAZA_POPISA + '/' + id, 'rasprava_citaj');
  await expect(korijen(pr).locator('.mreza-poruka h2')).toHaveText(await tekst(pr, 'mreza.rasprava.errNema'), { timeout: 20000 });
  await naObjavu(pr);
  await expect(korijen(pr)).not.toContainText(KUKLONJEN);
  await expect(korijen(pr)).not.toContainText(RAZLOG_K);
});

test('7. povučen komentar sa živim odgovorom ostavlja prazno mjesto; povučena rasprava nestaje s popisa', async ({ browser, baseURL }) => {
  await objava();
  const b = await racun('povlacitelj');
  const ROD = OZNAKA + ' komentar koji povlačim', DIJETE = OZNAKA + ' živ odgovor ispod';
  const NASLOV = OZNAKA + ' rasprava koju povlačim';
  const k = await komRpc(b, 'objava', objavaId, ROD);
  await komRpc(await racun('autor'), 'objava', objavaId, DIJETE, k);
  const id = await temaRpc(b, NASLOV);

  const p = await kao(browser, baseURL, b);
  await naObjavu(p);
  await gumbKom(p, ROD, '.mreza-povuci').click();
  await p.locator('.sokrat-confirm__ok').click();
  const mjesto = korijen(p).locator('li[data-komentar="' + k + '"]');
  await expect(mjesto.locator(':scope > .mreza-kom__tijelo .mreza-kom__prazno-mjesto')).toHaveText(await tekst(p, 'mreza.komentari.withdrawn'), { timeout: 20000 });
  await expect(mjesto.locator(':scope > .mreza-kom__tijelo button')).toHaveCount(0);
  await expect(mjesto.locator('.mreza-kom__odgovori > li')).toContainText(DIJETE);
  await expect(korijen(p)).not.toContainText(ROD);

  await naPopis(p);
  await expect(redakTeme(p, NASLOV)).toHaveCount(1);
  await redakTeme(p, NASLOV).click();
  await korijen(p).locator('.mreza-povuci-raspravu').click();
  await p.locator('.sokrat-confirm__ok').click();
  await expect(p).toHaveURL(new RegExp(BAZA_POPISA + '$'), { timeout: 20000 });
  await popisNacrtan(p);
  await expect(redakTeme(p, NASLOV)).toHaveCount(0);
  await naPopis(p);                                     // i iz svježeg dohvata
  await expect(redakTeme(p, NASLOV)).toHaveCount(0);
  await otvoriMoje(p);
  await expect(korijen(p).locator('.mreza-moja', { hasText: await tekst(p, 'mreza.rasprava.stateWithdrawn') })).toHaveCount(1);
  expect((await redci('/rest/v1/community_threads?id=eq.' + id + '&select=stanje,naslov'))[0]).toEqual({ stanje: 'povucena', naslov: '' });
});

test('8. gost: vidi raspravu i komentare, ne vidi polje ni „Moje rasprave"', async ({ browser, baseURL }) => {
  await objava();
  const b = await racun('povlacitelj');
  const NASLOV = OZNAKA + ' rasprava za gosta', ODG = OZNAKA + ' odgovor za gosta', UZ = OZNAKA + ' komentar za gosta';
  const id = await temaRpc(b, NASLOV, { p_tekst: OZNAKA + ' tekst za gosta' });
  await komRpc(b, 'rasprava', id, ODG);
  await komRpc(b, 'objava', objavaId, UZ);
  const g = await kao(browser, baseURL, null);
  await naPopis(g);
  await expect(redakTeme(g, NASLOV)).toHaveCount(1);
  await expect(korijen(g).locator('[data-filtar="moje"]')).toHaveCount(0);
  await korijen(g).locator('.mreza-nova').click();
  await expect(korijen(g).locator('.mreza-vrata .mreza-prijava-gumb')).toBeVisible();
  await expect(korijen(g).locator('textarea')).toHaveCount(0);
  await redakTeme(g, NASLOV).click();
  await expect(korijen(g).locator('.mreza-clanak h2')).toHaveText(NASLOV, { timeout: 20000 });
  await expect(korijen(g).locator('.mreza-clanak')).toContainText(OZNAKA + ' tekst za gosta');
  await expect(stavka(g, ODG)).toHaveCount(1);
  for (const [nacin, poruka] of [[naTemu, ODG], [naObjavu, UZ]]) {
    await nacin(g, id);
    await expect(stavka(g, poruka)).toHaveCount(1);
    await expect(korijen(g).locator('textarea')).toHaveCount(0);
    await expect(korijen(g).locator('.mreza-odgovori, .mreza-povuci, .mreza-povuci-raspravu, .mreza-prihvati')).toHaveCount(0);
    await expect(korijen(g).locator('.mreza-vrata .mreza-prijava-gumb')).toBeVisible();
  }
});

test('9. telefon 320 px: rasprava, popis i objava s komentarima bez vodoravnog pomaka', async ({ browser, baseURL }) => {
  await objava();
  const b = await racun('telefon');
  const DUGO = 'https://example.com/' + 'a'.repeat(110);
  const id = await temaRpc(b, OZNAKA + ' ' + 'Ž'.repeat(130), { p_vrsta: 'rok', p_rok: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10), p_tekst: DUGO });
  const k = await komRpc(b, 'rasprava', id, DUGO);
  await komRpc(b, 'rasprava', id, DUGO, k);
  const uz = await komRpc(b, 'objava', objavaId, OZNAKA + ' ' + DUGO);
  await komRpc(b, 'objava', objavaId, DUGO, uz);
  const p = await kao(browser, baseURL, b);
  await p.setViewportSize({ width: 320, height: 568 });
  const mjeri = async (ime) => {
    const m = await p.evaluate(() => ({
      sirina: document.documentElement.scrollWidth,
      van: [...document.querySelectorAll('#zajednica-page *')].filter((x) => x.getClientRects().length && x.getBoundingClientRect().right > innerWidth + 1)
        .slice(0, 6).map((x) => x.tagName.toLowerCase() + '.' + x.className + ' → ' + Math.round(x.getBoundingClientRect().right))
    }));
    console.log('[9] ' + ime + ': scrollWidth ' + m.sirina + ', izvan ekrana ' + m.van.length);
    expect.soft(m.van, ime + ': elementi izvan 320 px').toEqual([]);
    expect.soft(m.sirina, ime + ': vodoravni skrol').toBeLessThanOrEqual(321);
  };
  await naTemu(p, id);
  await expect(korijen(p).locator('li[data-komentar]')).toHaveCount(2);
  await gumbKom(p, DUGO, '.mreza-odgovori').first().click();
  await mjeri('rasprava');
  await naObjavu(p);
  await expect(korijen(p).locator('li[data-komentar="' + uz + '"]')).toHaveCount(1);
  await mjeri('objava s komentarima');
  await naPopis(p);
  await mjeri('popis');
  await otvoriMoje(p);
  await mjeri('moje rasprave');
});

test('10. XSS kroz pravu bazu: naslov i komentar su TEKST i kod autora, gosta i administratora', async ({ page, browser, baseURL }) => {
  page.on('pageerror', (e) => greskeStranica.push(e.message));
  const x = await racun('xss');
  const NASLOV = OZNAKA + ' ' + XSS, KOM = OZNAKA + ' kom ' + XSS;
  const p = await kao(browser, baseURL, x);
  await naPopis(p);
  await korijen(p).locator('.mreza-nova').click();
  await korijen(p).locator('[data-polje="naslov"]').fill(NASLOV);
  await korijen(p).locator('[data-polje="tekst"]').fill(XSS);
  await korijen(p).locator('.mreza-nova-forma button[type="submit"]').click();
  await expect(p).toHaveURL(new RegExp(BAZA_POPISA + '/[0-9a-f-]{36}$'), { timeout: 30000 });
  const id = p.url().split('/').pop();
  await expect(korijen(p).locator('.mreza-clanak h2')).toHaveText(NASLOV);
  await expect(korijen(p).locator('.mreza-clanak .mreza-kom__tekst')).toHaveText(XSS);
  await napisi(p, KOM);
  await expect(stavka(p, KOM).locator('.mreza-kom__tijelo > .mreza-kom__tekst')).toHaveText(KOM);
  await nemaXss(p);

  const g = await kao(browser, baseURL, null);
  await naPopis(g);
  await expect(redakTeme(g, OZNAKA + ' <img').locator('h3')).toHaveText(NASLOV);
  await expect(redakTeme(g, OZNAKA + ' <img').locator('.mreza-pocetak')).toHaveText(XSS);
  await nemaXss(g);
  await naTemu(g, id);
  await expect(stavka(g, KOM)).toHaveCount(1);
  await nemaXss(g);

  const rep = await racun('prijavitelj');
  const kid = (await redci('/rest/v1/community_comments?thread_id=eq.' + id + '&select=id'))[0].id;
  await rpcKao(rep.jwt, 'prijavi_tekst', { p_vrsta: 'komentar', p_id: kid, p_razlog: 'spam', p_napomena: XSS });
  await page.goto('/editor.html?view=admin');
  const kartica = page.locator('#adminPrijave li.admin-card', { has: page.locator('.mreza-prijt-tekst', { hasText: KOM }) });
  await expect(kartica).toHaveCount(1, { timeout: 30000 });
  await expect(kartica.locator('.admin-card-q')).toHaveText(NASLOV);
  await expect(kartica.locator('.mreza-prijt-tekst')).toHaveText(KOM);
  await nemaXss(page);

  await otvoriMojeSvjeze(p);
  await expect(korijen(p).locator('a.mreza-tema h3')).toHaveText(NASLOV);
  await nemaXss(p);
});
async function otvoriMojeSvjeze(p) { await naPopis(p); await otvoriMoje(p); }

// ── promjena računa DOK ekran stoji (M4/8) ────────────────────────────────────────────────────
// ⚠️ Račun se mijenja u DRUGOJ kartici istog preglednika: odlazak na profil pa povratak otvara ekran
//    iznova i kvar se ne bi vidio. Prva kartica se poslije toga NE navigira.
/** Prozori računa `tko` u vlastitom kontekstu; prvi je prijavljen, ostali dijele tu prijavu. */
async function prozori(browser, baseURL, tko, kljuc, koliko) {
  const prvi = await kao(browser, baseURL, tko, kljuc);
  const svi = [prvi];
  while (svi.length < koliko) {
    const s = await prvi.context().newPage();
    s.on('pageerror', (e) => greskeStranica.push(e.message));
    await s.goto('/');
    await s.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getUser(), null, { timeout: 25000 });
    svi.push(s);
  }
  return svi;
}
/** Odjava (i, uz `novi`, prijava drugog računa) kroz prozor prijave aplikacije u NOVOJ kartici. */
async function promijeniRacunDrugdje(context, novi) {
  const k = await context.newPage();
  k.on('pageerror', (e) => greskeStranica.push(e.message));
  await k.goto('/');
  await k.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getUser(), null, { timeout: 25000 });
  await k.evaluate(() => SokratAuth.openModal());
  await k.locator('#authSignOutBtn').click();
  await k.waitForFunction(() => !SokratAuth.getUser());
  if (novi) {
    await k.evaluate(() => SokratAuth.openModal());
    await k.locator('#authSignInEmail').fill(novi.email);
    await k.locator('#authSignInPassword').fill(novi.password);
    await k.locator('#authSignInForm button[type="submit"]').click();
    await k.waitForFunction((id) => (SokratAuth.getUser() || {}).id === id, novi.id, { timeout: 20000 });
  }
  return k;
}
const vidiRacun = (page, id) => page.waitForFunction((x) => ((typeof SokratAuth !== 'undefined' && SokratAuth.getUser()) || {}).id === x
  || (x === null && !SokratAuth.getUser()), id, { timeout: 20000 });
/** Stvarni odgovori baze STOJE do `pusti()`: ništa se ne podmeće, samo se kasni. */
async function zadrzi(page) {
  let pusti;
  const stoji = new Promise((ok) => { pusti = ok; });
  const uzorak = /\/rest\/v1\/rpc\/(rasprava_citaj|komentari_citaj|objava_citaj)/;
  await page.route(uzorak, async (route) => { await stoji; await route.continue(); });
  return async () => { pusti(); await page.unrouteAll({ behavior: 'wait' }); };
}

let zamjena = null;
/** Priprema kroz RPC i servisni ključ: A-ova uklonjena rasprava i živo pitanje s vlastitim komentarima. */
async function zaZamjenu() {
  if (zamjena) return zamjena;
  const a = await racun('mijenja');
  const z = { razlogT: OZNAKA + ' RAZLOG-RASPRAVE', razlogK: OZNAKA + ' RAZLOG-KOMENTARA', kom: OZNAKA + ' moj komentar u zamjeni' };
  const uklonjeno = async (tablica, id, razlog) => {
    const r = await svc('/rest/v1/' + tablica + '?id=eq.' + id, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ stanje: 'uklonjena', razlog }) });
    expect(r.json && r.json.length, 'priprema: uklanjanje u ' + tablica + ' ' + r.tekst).toBe(1);
  };
  z.uklonjena = await temaRpc(a, OZNAKA + ' uklonjena u zamjeni');
  await uklonjeno('community_threads', z.uklonjena, z.razlogT);
  z.ziva = await temaRpc(a, OZNAKA + ' živa u zamjeni');
  await komRpc(a, 'rasprava', z.ziva, z.kom);
  await uklonjeno('community_comments', await komRpc(a, 'rasprava', z.ziva, OZNAKA + ' komentar koji admin miče'), z.razlogK);
  return (zamjena = z);
}

for (const [naziv, dajNovi] of [['odjava', async () => null], ['prijava drugim računom', () => racun('drugi')]]) {
  test('11. promjena računa (' + naziv + ') dok stoji rasprava: ni razloga, ni radnji, ni nacrta prethodnog', async ({ browser, baseURL }) => {
    const z = await zaZamjenu();
    const a = await racun('mijenja');
    const novi = await dajNovi();
    const [p1, p2] = await prozori(browser, baseURL, a, 'zamjena-rasprava-' + naziv, 2);

    await idi(p1, BAZA_POPISA + '/' + z.uklonjena, 'rasprava_citaj');
    await expect(korijen(p1)).toContainText(z.razlogT);
    await naTemu(p2, z.ziva);
    await expect(korijen(p2)).toContainText(z.razlogK);
    await expect(korijen(p2).locator('.mreza-povuci-raspravu')).toHaveCount(1);
    await expect(korijen(p2).locator('.mreza-povuci')).toHaveCount(1);
    await expect(korijen(p2).locator('.mreza-prihvati')).toHaveCount(1);
    const nacrt = glavniObrazac(p2).locator('textarea');
    await nacrt.fill(OZNAKA + ' A-ov nacrt');
    await gumbKom(p2, z.kom, '.mreza-odgovori').click();
    await stavka(p2, z.kom).locator('textarea').fill(OZNAKA + ' A-ov nacrt odgovora');

    const pusti1 = await zadrzi(p1), pusti2 = await zadrzi(p2);
    // Signal da je prva kartica obradila promjenu: sama je ponovno zatražila raspravu (odgovor stoji na ruti).
    const upiti = [p1, p2].map((p) => p.waitForRequest((r) => r.url().includes('/rpc/rasprava_citaj'), { timeout: 30000 }));
    await promijeniRacunDrugdje(p1.context(), novi);
    for (const p of [p1, p2]) await vidiRacun(p, novi ? novi.id : null);
    await Promise.all(upiti);
    // Prije novog odgovora baze.
    await expect(korijen(p1)).not.toContainText(z.razlogT, { timeout: 500 });
    await expect(korijen(p2)).not.toContainText(z.razlogK, { timeout: 500 });
    await expect(korijen(p2).locator('.mreza-povuci, .mreza-povuci-raspravu, .mreza-prihvati')).toHaveCount(0, { timeout: 500 });
    await expect(korijen(p2).locator('textarea')).toHaveCount(0, { timeout: 500 });
    for (const p of [p1, p2]) await expect(korijen(p).locator('.mreza-status', { hasText: 'Učitavanje' }).first()).toBeVisible();

    // Poslije stvarnog odgovora baze.
    const o1 = p1.waitForResponse((r) => r.url().includes('/rpc/rasprava_citaj'));
    const o2 = p2.waitForResponse((r) => r.url().includes('/rpc/rasprava_citaj'));
    await pusti1(); await pusti2();
    await o1; await o2;
    await expect(korijen(p1).locator('.mreza-poruka h2')).toHaveText(await tekst(p1, 'mreza.rasprava.errNema'), { timeout: 20000 });
    await expect(korijen(p1)).not.toContainText(z.razlogT);
    await expect(stavka(p2, z.kom)).toHaveCount(1, { timeout: 20000 });
    await expect(korijen(p2)).not.toContainText(z.razlogK);
    await expect(korijen(p2).locator('.mreza-povuci, .mreza-povuci-raspravu, .mreza-prihvati')).toHaveCount(0);
    await expect(korijen(p2)).not.toContainText('A-ov nacrt');
    if (novi) {
      await expect(glavniObrazac(p2).locator('textarea'), 'B dobiva prazno polje').toHaveValue('', { timeout: 20000 });
      await expect(korijen(p2).locator('.mreza-kom textarea'), 'obrazac odgovora ne ostaje otvoren').toHaveCount(1);
    } else await expect(korijen(p2).locator('textarea')).toHaveCount(0);
  });
}

// Nalaz D: `js/mreza.js` ne sluša promjenu računa. `soft`: mjeri se SVAKA tvrdnja, test smije pasti.
for (const [naziv, dajNovi] of [['odjava', async () => null], ['prijava drugim računom', () => racun('drugi')]]) {
  test('12. promjena računa (' + naziv + ') dok stoji objava: ni razloga ni oznake „moja" prethodnog', async ({ browser, baseURL }) => {
    const a = await racun('vlasnik');
    const RAZLOG = OZNAKA + ' RAZLOG-OBJAVE';
    if (!a.objave) {
      // Živa kroz pravi RPC; uklonjena servisnim ključem (brana: novi račun smije 1 objavu u 24 h).
      const node = await rpcKao(a.jwt, 'create_node', { p_parent: null, p_kind: 'study', p_name: OZNAKA + ' A živa' });
      const v = await svc('/rest/v1/node_content?node_id=eq.' + node + '&select=version');
      await rpcKao(a.jwt, 'publish_node', { p_node_id: node, p_base_version: v.json[0].version, p_payload: {
        schemaVersion: 2, prva: { name: 'Prva', flashcards: [{ id: 'k1', question: 'Pojam', answer: 'Objašnjenje' }] } } });
      const ziva_ = (await rpcKao(a.jwt, 'objavi_materijal', { p_node: node, p_subject: PREDMET })).id;
      const r = await svc('/rest/v1/community_posts', { method: 'POST', headers: { Prefer: 'return=representation' },
        body: JSON.stringify({ subject_id: PREDMET, author_id: a.id, naslov: OZNAKA + ' A uklonjena', payload: {}, stanje: 'uklonjena', razlog: RAZLOG }) });
      expect(r.json && r.json.length, 'priprema: uklonjena objava ' + r.tekst).toBe(1);
      a.objave = [ziva_, r.json[0].id];
    }
    const [ziva, uklonjena] = a.objave;
    const novi = await dajNovi();
    const [p1, p2, p3] = await prozori(browser, baseURL, a, 'zamjena-objava-' + naziv, 3);
    const MOJA = await tekst(p1, 'mreza.mine');

    await idi(p1, '#/zajednica/' + PREDMET + '/' + uklonjena, 'objava_citaj');
    await expect(korijen(p1)).toContainText(RAZLOG);
    await naObjavuA(p2, ziva);
    await expect(korijen(p2).locator('.mreza-glava')).toContainText(MOJA);
    await expect(korijen(p2).locator('.mreza-prijavi')).toHaveCount(0);
    await idi(p3, '#/zajednica/' + PREDMET, 'zajednica_popis');
    const redakZive = korijen(p3).locator('a.lesson-card[href$="' + ziva + '"]');
    await expect(redakZive).toContainText(MOJA);

    await promijeniRacunDrugdje(p1.context(), novi);
    for (const p of [p1, p2, p3]) await vidiRacun(p, novi ? novi.id : null);
    // Živa objava: nova nit komentara je znak da je kartica obradila promjenu i ponovno crtala.
    await expect(korijen(p2).locator('.mreza-kom > .mreza-kom__popis, .mreza-kom > .mreza-kom__prazno')).toBeVisible({ timeout: 20000 });
    await expect.soft(korijen(p1), 'uklonjena objava: razlog ne smije ostati').not.toContainText(RAZLOG, { timeout: 12000 });
    await expect.soft(korijen(p2).locator('.mreza-glava'), 'živa objava: oznaka „moja" ne smije ostati').not.toContainText(MOJA, { timeout: 3000 });
    await expect.soft(korijen(p2).locator('.mreza-prijavi'), 'živa objava: drugi korisnik ima „Prijavi"').toHaveCount(1, { timeout: 3000 });
    await expect.soft(redakZive, 'popis: oznaka „moja" ne smije ostati').not.toContainText(MOJA, { timeout: 3000 });
    console.log('[12 ' + naziv + '] razlog na ekranu: ' + await korijen(p1).getByText(RAZLOG).count()
      + ' · „moja" u glavi: ' + await korijen(p2).locator('.mreza-glava', { hasText: MOJA }).count()
      + ' · „Prijavi": ' + await korijen(p2).locator('.mreza-prijavi').count()
      + ' · „moja" u popisu: ' + await korijen(p3).locator('a.lesson-card', { hasText: MOJA }).count());

    // Kontrola: baza B-u/gostu uklonjenu objavu ne daje — ono što je ostalo je stanje klijenta.
    await idi(p1, '#/zajednica/' + PREDMET + '/' + uklonjena, 'objava_citaj');
    await expect(korijen(p1).locator('.mreza-poruka h2')).toHaveText(await tekst(p1, 'mreza.noPost'), { timeout: 20000 });
    await expect(korijen(p1)).not.toContainText(RAZLOG);
  });
}
async function naObjavuA(page, id) {
  await idi(page, '#/zajednica/' + PREDMET + '/' + id, 'komentari_citaj');
  await nitNacrtana(page);
}
