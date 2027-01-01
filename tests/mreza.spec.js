// MREŽA M2 (2/3): zajednica predmeta → objava → učenje iz tuđe snimke.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: supabase-js se preusmjeri na LAŽNI projekt (`sokrat-supabase-override`,
// vrijedi samo na localhostu), a svaki zahtjev prema njemu odgovara ovaj test.
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const ID = '11111111-1111-4111-8111-111111111111';
const KLJUC = '22222222-2222-4222-8222-222222222222';
const JAVNA = PROJEKT + '/storage/v1/object/public/post-images/' + KLJUC + '/';
// sve što NIJE točan oblik `post-img:` — nijedno ne smije postati `<img>`
const KRIVE = ['post-img:../x', 'post-img:https://zlo.example/a.png', 'post-img:' + KLJUC + '/1.svg', 'post-img:' + KLJUC + '/123.png',
  'post-img:' + KLJUC + '/1.png?x=1', 'node-img:' + KLJUC + '/' + KLJUC + '/slika.png', 'https://zlo.example/vanjska.png', '/about.png'];
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
const XSS = '<img src=x onerror="window.__pwned=1"><script>window.__pwned=2</script>';

const KORISNIK = { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} };
const sesija = () => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r', user: KORISNIK });

const stavka = (i, dodatno) => Object.assign({
  id: ID.slice(0, -2) + String(10 + i), predmet: null, naslov: 'Objava ' + i, opis: null, autor: 'ana',
  brojke: { lekcija: 1, kartica: 2, pitanja: 1, dopuna: 1, blokova: 1 }, ima_poveznice: false, verzija: 1,
  objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', moja: false
}, dodatno);

const POVEZNICE = [
  { type: 'paragraph', text: [
    { text: 'vanjska ', href: 'https://zlo.example/a' }, { text: 'bezshemska ', href: '//zlo.example/b' },
    { text: 'kosacrta ', href: '/\\zlo.example/c' }, { text: 'posta ', href: 'mailto:x@zlo.example' },
    { text: 'sidro ', href: '#tu' }, { text: 'put', href: '/about.html' }
  ] }
];

function payload() {
  return {
    schemaVersion: 2,
    tema: {
      name: 'Tema ' + XSS, icon: 'fa-book',
      flashcards: [{ question: 'Pitanje kartice ' + XSS, answer: 'Odgovor kartice', explanation: XSS }],
      quiz: [{ question: 'Kviz ' + XSS, options: ['točno ' + XSS, 'krivo'], correct: 0, image: 'post-img:' + KLJUC + '/2.jpg' }],
      fillBlanks: [{ sentence: 'Dopuni ___ ovdje ' + XSS, answer: 'rijec' }],
      learn: { blocks: [
        { type: 'heading', level: 2, text: 'Naslov bloka ' + XSS },
        { type: 'paragraph', text: XSS },
        { type: 'callout', variant: 'info', title: XSS, text: XSS },
        { type: 'table', header: [XSS], rows: [[XSS]] },
        { type: 'legacy-html', html: '<a href="https://zlo.example/l">stara</a><img src=x onerror="window.__pwned=3">' },
        { type: 'image', src: 'post-img:' + KLJUC + '/0.png', alt: 'slika' }
      ].concat(KRIVE.map((src) => ({ type: 'image', src, alt: 'kriva' })), POVEZNICE) }
    }
  };
}

/** `o` = stanje lažnog projekta: { popis(p_offset), citaj(id) } vraćaju { status?, tijelo }. */
async function pripremi(page, o = {}) {
  const st = { pozivi: [], node_content: 0, potpisi: 0, errors: [] };
  page.on('pageerror', (e) => st.errors.push(e.message));
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    if (u.pathname === '/rest/v1/rpc/zajednica_popis' || u.pathname === '/rest/v1/rpc/objava_citaj') {
      const args = r.postDataJSON() || {};
      const ime = u.pathname.split('/').pop();
      st.pozivi.push({ ime, args });
      const odg = ime === 'zajednica_popis' ? o.popis(args) : o.citaj(args);
      return route.fulfill({ status: odg.status || 200, contentType: 'application/json', body: JSON.stringify(odg.tijelo) });
    }
    if (u.pathname.startsWith('/rest/v1/node_content')) st.node_content += 1;
    if (u.pathname.startsWith('/storage/v1/object/sign/')) st.potpisi += 1;
    if (u.pathname.startsWith('/storage/v1/object/public/post-images/')) return route.fulfill({ status: 200, contentType: 'image/png', body: PNG });
    if (u.pathname === '/auth/v1/user') return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(KORISNIK) });
    return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
  });
  await page.route('https://zlo.example/**', (route) => route.abort());
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, o.prijavljen ? sesija() : null]);
  await page.goto('/');
  await page.waitForFunction(() => window.SokratLoad && window.navigateTo && window.SOKRAT_CATALOG);
  st.sid = await page.evaluate(() => SOKRAT_CATALOG.subjects[0].id);
  st.ime = await page.evaluate(() => SOKRAT_CATALOG.subjects[0].name);
  return st;
}

const idi = (page, hash) => page.evaluate((h) => { location.hash = h; }, hash);
const popisOd = (sve) => (args) => ({ tijelo: { predmet: args.p_subject, ukupno: sve.length, od: args.p_offset || 0, objave: sve.slice(args.p_offset || 0, (args.p_offset || 0) + 20) } });
const objavaTijelo = (sid, dodatno) => Object.assign(stavka(1, { id: ID, predmet: sid, naslov: 'Naslov ' + XSS, opis: 'Opis ' + XSS, autor: XSS }),
  { stanje: 'ziva', payload: payload() }, dodatno);
const nisuIzvrsili = async (page) => expect(await page.evaluate(() => window.__pwned)).toBeUndefined();

test.describe('popis zajednice', () => {
  test('prazno stanje: poruka i put do „Moji materijali"; gost', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([]) });
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#zajednica-page h1')).toHaveText(st.ime);
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toHaveText('Još nema objavljenih materijala');
    await expect(page.locator('#zajednica-page .mreza-poruka .cta-button.primary')).toHaveText('Moji materijali');
    await expect(page.locator('#crumbs')).toContainText('Zajednica');
    expect(await page.title()).toContain('Zajednica');
    expect(st.errors).toEqual([]);
  });

  test('jedna objava: kartica s autorom, brojkama i datumom; nema „Učitaj još"', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([stavka(1, { autor: null, moja: true })]) });
    await idi(page, '#/zajednica/' + st.sid);
    const k = page.locator('#zajednica-page a.lesson-card');
    await expect(k).toHaveCount(1);
    await expect(k).toContainText('Objava 1');
    await expect(k).toContainText('Igrač');
    await expect(k).toContainText('Kartice: 2 · Pitanja: 1 · Dopune: 1');
    await expect(k).toContainText('Tvoja objava');
    await expect(k).toHaveAttribute('href', '#/zajednica/' + st.sid + '/' + stavka(1).id);
    await expect(page.locator('.mreza-jos')).toHaveCount(0);
  });

  test('21 objava: 20 po stranici, „Učitaj još" traži odmak 20; prijavljen', async ({ page }) => {
    const sve = Array.from({ length: 21 }, (_, i) => stavka(i));
    const st = await pripremi(page, { prijavljen: true, popis: popisOd(sve) });
    await page.waitForFunction(() => !!SokratAuth.getUser());
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(20);
    await page.locator('.mreza-jos').click();
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(21);
    await expect(page.locator('.mreza-jos')).toHaveCount(0);
    expect(st.pozivi.map((p) => p.args.p_offset)).toEqual([0, 20]);
    expect(st.errors).toEqual([]);
  });

  test('greška pa „Pokušaj ponovno"; brana 53400 ima svoju rečenicu', async ({ page }) => {
    let n = 0;
    const st = await pripremi(page, {
      popis: (a) => (++n === 1 ? { status: 500, tijelo: { code: 'XX000', message: 'puklo' } }
        : n === 2 ? { status: 500, tijelo: { code: '53400', message: 'previše' } } : popisOd([stavka(1)])(a))
    });
    await idi(page, '#/zajednica/' + st.sid);
    const p = page.locator('#zajednica-page .mreza-poruka');
    await expect(p.locator('h2')).toContainText('Učitavanje nije uspjelo');
    await p.locator('.cta-button.primary').click();
    await expect(p.locator('h2')).toContainText('Previše zahtjeva');
    await p.locator('.cta-button.primary').click();
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
  });

  test('nepoznat predmet i neispravan id: poruka i povratak, BEZ ijednog poziva', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([]), citaj: () => ({ tijelo: null }) });
    await idi(page, '#/zajednica/ne-postoji');
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toHaveText('Ovaj predmet nema zajednicu.');
    await expect(page.locator('#zajednica-page .mreza-poruka .cta-button')).toHaveText('Natrag');
    await idi(page, '#/zajednica/' + st.sid + '/nije-uuid');
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toHaveText('Ovaj materijal nije dostupan.');
    expect(st.pozivi).toEqual([]);
  });

  test('predmet bez zajednice u bazi i `objava_nema` daju poruku; povučena pokazuje autoru razlog', async ({ page }) => {
    let stanje = 'nema';
    const st = await pripremi(page, {
      popis: () => ({ status: 400, tijelo: { code: '22023', message: 'objava_predmet: nepoznat predmet' } }),
      citaj: () => (stanje === 'nema' ? { status: 400, tijelo: { code: 'P0002', message: 'objava_nema' } }
        : { tijelo: Object.assign(stavka(1, { id: ID, predmet: st.sid, moja: true }), { stanje: 'uklonjena', razlog: 'Razlog ' + XSS }) })
    });
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toHaveText('Ovaj predmet nema zajednicu.');
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toHaveText('Ovaj materijal nije dostupan.');
    stanje = 'uklonjena';
    await idi(page, '#/zajednica/' + st.sid);
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toHaveText('Ovaj materijal je uklonjen.');
    await expect(page.locator('#zajednica-page .mreza-poruka p')).toContainText('Razlog: Razlog <img');
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(0);
    await nisuIzvrsili(page);
  });
});

test.describe('objava i učenje iz snimke', () => {
  async function otvoriObjavu(page, o = {}) {
    const st = await pripremi(page, Object.assign({ popis: popisOd([]) }, o, {
      citaj: (a) => ({ tijelo: objavaTijelo(st.sid, o.dodatno) })
    }));
    await page.evaluate(() => { window.__ev = []; window.SokratMetrika.dogadaj = (i, p) => { window.__ev.push([i, p]); return true; }; });
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(page.locator('#zajednica-page h1')).toContainText('Naslov <img');
    return st;
  }
  const udi = async (page, mod) => {
    await page.locator('#zajednica-page a[data-mod="' + mod + '"]').click();
    await expect(page.locator('#' + mod)).toHaveClass(/active/, { timeout: 30000 });
  };

  test('naslov, opis i autor su tekst; četiri ulaza; kartice → kviz → dopune → učenje', async ({ page }) => {
    const st = await otvoriObjavu(page);
    await expect(page.locator('#zajednica-page a.mat-plocica')).toHaveCount(4);
    await expect(page.locator('#zajednica-page .mreza-opis')).toContainText('Opis <img');
    await expect(page.locator('#zajednica-page header')).toContainText('<img src=x');
    await expect(page.locator('#zajednica-page img:not([src^="assets/nacini/"])')).toHaveCount(0);
    await expect(page.locator('#crumbs .crumb-current')).toHaveText('Materijal');

    await udi(page, 'flashcards');
    await expect(page.locator('#cardQuestion')).toContainText('Pitanje kartice <img');
    await page.locator('#flashcard').click();
    await expect(page.locator('#flashcard')).toHaveClass(/flipped/);
    await page.locator('#btnCorrect').click();   // „znam" → napredak pod ključem objave (gost: lokalno)
    await expect.poll(() => page.evaluate((k) => (JSON.parse(localStorage.getItem(k) || '{}').flashcardsLearned || []).length, 'objava:' + ID)).toBe(1);
    await expect(page).toHaveURL(new RegExp('#/subject/objava%3A' + ID + '/content/flashcards$'));
    await expect(page.locator('#exercisesNavBtn')).toBeHidden();
    await expect(page.locator('#videoNavBtn')).toBeHidden();
    await expect(page.locator('#crumbs')).toContainText('Zajednica');

    // natrag iz učenja vodi na objavu
    await page.evaluate(() => goBack());
    await expect(page.locator('#zajednica-page a[data-mod="quiz"]')).toBeVisible();

    await udi(page, 'quiz');
    await page.evaluate(() => startQuiz());
    await expect(page.locator('#answersContainer .answer-btn')).toHaveCount(2);
    await expect(page.locator('#quiz img[src="' + JAVNA + '2.jpg"]')).toHaveCount(1);
    await page.locator('#answersContainer .answer-btn', { hasText: 'točno' }).click();
    await expect(page.locator('#answersContainer .answer-btn.correct')).toHaveCount(1);
    await page.evaluate(() => goBack());

    await udi(page, 'fill');
    await expect(page.locator('#fillSentence')).toContainText('Dopuni');
    await page.locator('#fillInput').fill('rijec');
    await page.locator('#checkFill').click();
    await expect(page.locator('#fillFeedback')).toHaveClass(/correct/);
    await page.evaluate(() => goBack());

    await udi(page, 'learn');
    await expect(page.locator('#learnContent')).toContainText('Naslov bloka <img');
    // jedina slika je ona s točnim `post-img:` oblikom (gost, bez potpisa); krive oznake ne daju `<img>`
    await expect(page.locator('#learnContent img')).toHaveCount(1);
    await expect(page.locator('#learnContent img')).toHaveAttribute('src', JAVNA + '0.png');
    expect(st.potpisi).toBe(0);

    // VANJSKE poveznice su obični tekst, unutarnje ostaju poveznice
    const hrefovi = await page.locator('#learnContent a').evaluateAll((a) => a.map((x) => x.getAttribute('href')));
    expect(hrefovi).toEqual(['#tu', '/about.html']);
    await expect(page.locator('#learnContent')).toContainText('vanjska bezshemska kosacrta posta sidro put');

    // node_content se nikad ne čita
    expect(st.node_content).toBe(0);
    await nisuIzvrsili(page);
    expect(st.errors).toEqual([]);
    const sve = await page.evaluate(() => window.__ev);
    const ev = sve.filter((e) => e[0].indexOf('mreza_') === 0);
    expect(sve).toContainEqual(['ucenje', { nacin: 'flashcards', predmet: 'objava' }]);
    expect(JSON.stringify(sve), 'id objave nikad ne ide u analitiku').not.toContain(ID);
    expect(ev).toContainEqual(['mreza_objava', { predmet: st.sid, prijavljen: 0 }]);
    expect(ev).toContainEqual(['mreza_uci', { predmet: st.sid, mod: 'flashcards' }]);
    expect(ev.filter((e) => e[0] === 'mreza_uci').map((e) => e[1].mod)).toEqual(['flashcards', 'quiz', 'fill', 'learn']);
  });

  test('prikazuju se samo ulazi za koje snimka ima stavke', async ({ page }) => {
    await otvoriObjavu(page, { dodatno: { payload: { tema: { name: 'T', flashcards: [{ question: 'q', answer: 'a' }] } } } });
    await expect(page.locator('#zajednica-page a.mat-plocica')).toHaveCount(1);
    await expect(page.locator('#zajednica-page a[data-mod="flashcards"]')).toBeVisible();
  });

  test('prijavljen: ključ objave ulazi u sinkronizaciju napretka', async ({ page }) => {
    const st = await otvoriObjavu(page, { prijavljen: true });
    await udi(page, 'flashcards');
    await page.waitForFunction(() => typeof CloudSync !== 'undefined');
    expect(await page.evaluate(() => CloudSync.watchedKeys())).toContain('objava:' + ID);
    expect(st.errors).toEqual([]);
  });

  test('hladan start na adresi učenja iz objave radi i bez prethodne stranice objave', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([]), citaj: () => ({ tijelo: objavaTijelo(st.sid) }) });
    await page.goto('about:blank');
    await page.goto('/#/subject/objava%3A' + ID + '/content/flashcards');
    await expect(page.locator('#flashcards')).toHaveClass(/active/, { timeout: 30000 });
    await expect(page.locator('#cardQuestion')).toContainText('Pitanje kartice');
    expect(st.pozivi.filter((p) => p.ime === 'objava_citaj')).toHaveLength(1);
  });

  test('video blok iz objave se ne crta: obavijest umjesto gumba; bez objave gumb ostaje', async ({ page }) => {
    const video = { type: 'video', videoId: 'dQw4w9WgXcQ' };
    const st = await otvoriObjavu(page, { dodatno: { payload: { tema: { name: 'T', learn: { blocks: [video] } } } } });
    await udi(page, 'learn');
    await expect(page.locator('#learnContent')).toContainText('Video nije dostupan u objavama zajednice.');
    await expect(page.locator('#learnContent [data-lb-yt]')).toHaveCount(0);
    await expect(page.locator('#learnContent iframe')).toHaveCount(0);
    await expect(page.locator('#learnContent a[href*="youtu"]')).toHaveCount(0);
    // kontrola: polica i katalog zovu isti renderer bez pretvorbe snimke
    expect(await page.evaluate((b) => renderContentBlocks([b]), video)).toContain('data-lb-yt="dQw4w9WgXcQ"');
    expect(st.errors).toEqual([]);
  });

  test('katalog i osobni materijal zadržavaju vanjske poveznice (renderer bez podrijetla)', async ({ page }) => {
    await pripremi(page, { popis: popisOd([]) });
    const n = await page.evaluate(async (b) => {
      await SokratLoad.paket('study');
      const d = document.createElement('div');
      d.innerHTML = renderContentBlocks(b);
      const katalog = d.querySelectorAll('a').length;
      d.innerHTML = renderContentBlocks(b, { podrijetlo: 'objava' });
      const objava = d.querySelectorAll('a').length;
      d.innerHTML = renderContentBlocks(b);
      return [katalog, objava, d.querySelectorAll('a').length];
    }, POVEZNICE);
    expect(n).toEqual([6, 2, 6]);
  });
});

// ── „Ukloni objavu" na stranici objave (objava koju nitko nije prijavio) ─────────────────────
test.describe('administrator na stranici objave', () => {
  async function otvoriKaoAdmin(page, admin, prijavljen = true) {
    const st = await pripremi(page, { prijavljen, popis: popisOd([]), citaj: () => (st.uklonjena
      ? { status: 400, tijelo: { code: 'P0002', message: 'objava_nema' } } : { tijelo: objavaTijelo(st.sid) }) });
    st.admin = [];
    await page.route(PROJEKT + '/rest/v1/rpc/{is_admin,admin_rijesi_prijave}', (route) => {
      const ime = route.request().url().split('/').pop();
      st.admin.push({ ime, args: route.request().postDataJSON() });
      if (ime === 'admin_rijesi_prijave') st.uklonjena = true;
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(ime === 'is_admin' ? admin : { ok: true, prijava: 0 }) });
    });
    if (prijavljen) await page.waitForFunction(() => !!SokratAuth.getUser());
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(page.locator('#zajednica-page a[data-mod="quiz"]')).toBeVisible();
    return st;
  }

  test('administrator: obrazloženje 10–500, potvrda, `ukloni`, pa stranica bez objave', async ({ page }) => {
    const st = await otvoriKaoAdmin(page, true);
    await page.locator('.mreza-ukloni-otvori').click();
    await page.locator('.mreza-ukloni-okvir textarea').fill('kratko');
    await page.locator('.mreza-ukloni-potvrdi').click();
    await expect(page.locator('#toastMessage')).toHaveText('Obrazloženje mora imati od 10 do 500 znakova.');
    await page.locator('.mreza-ukloni-okvir textarea').fill('Zahtjev nositelja prava e-mailom');
    await page.locator('.mreza-ukloni-potvrdi').click();
    await page.locator('#confirmDialog .sokrat-confirm__ok').click();
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toHaveText('Ovaj materijal nije dostupan.');
    expect(st.admin.filter((p) => p.ime === 'admin_rijesi_prijave').map((p) => p.args))
      .toEqual([{ p_objava: ID, p_odluka: 'ukloni', p_razlog: 'Zahtjev nositelja prava e-mailom' }]);
    expect(st.errors).toEqual([]);
  });

  test('prijavljen koji nije administrator nema gumb; gost ni ne preuzima kod', async ({ page }) => {
    const st = await otvoriKaoAdmin(page, false);
    await expect.poll(() => st.admin.length).toBeGreaterThan(0);
    await expect(page.locator('.mreza-ukloni-otvori')).toHaveCount(0);
    const gost = await page.context().browser().newPage({ baseURL: new URL(page.url()).origin });
    const skripte = [];
    gost.on('request', (r) => { if (/mreza-ukloni|admin-reveal/.test(r.url())) skripte.push(r.url()); });
    const g = await otvoriKaoAdmin(gost, true, false);
    await expect(gost.locator('.mreza-ukloni-otvori')).toHaveCount(0);
    expect(skripte).toEqual([]);
    expect(g.admin).toEqual([]);
    await gost.close();
  });

  test('320 px: gumb i obrazac ne šire stranicu', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await otvoriKaoAdmin(page, true);
    await page.locator('.mreza-ukloni-otvori').click();
    await expect(page.locator('.mreza-ukloni-potvrdi')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
});

// ── napredak nad tuđom objavom ne prelazi na drugi račun ni preživljava brisanje povijesti ───
test.describe('napredak iz objave i računi', () => {
  const KLJUCEVI = () => Object.keys(localStorage).filter((k) => k.indexOf('objava:') === 0).sort();

  async function uciKaoA(page) {
    const st = await pripremi(page, { prijavljen: true, popis: popisOd([]), citaj: () => ({ tijelo: objavaTijelo(st.sid) }) });
    await page.waitForFunction(() => !!SokratAuth.getUser());
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await page.locator('#zajednica-page a[data-mod="flashcards"]').click();
    await expect(page.locator('#flashcards')).toHaveClass(/active/, { timeout: 30000 });
    await page.locator('#flashcard').click();
    await page.locator('#btnCorrect').click();
    await expect.poll(() => page.evaluate(KLJUCEVI)).toContain('objava:' + ID);
    await page.waitForFunction(() => typeof CloudSync !== 'undefined' && localStorage.getItem('sokrat-progress-owner'));
    // biljeg koji se prepoznaje: app poslije brisanja smije stvoriti PRAZAN zapis (vraća zadnju poziciju), ali ne ovaj
    await page.evaluate((k) => {
      [k, k + '-analytics'].forEach((x) => localStorage.setItem(x, JSON.stringify(Object.assign(JSON.parse(localStorage.getItem(x) || '{}'), { biljegA: 1 }))));
    }, 'objava:' + ID);
    return st;
  }
  const OD_A = () => Object.keys(localStorage).filter((k) => k.indexOf('objava:') === 0 && /biljegA|flashcardsLearned":\["/.test(localStorage.getItem(k)));

  test('A uči, odjava, B na svježem učitavanju nema A-ov napredak', async ({ page }) => {
    await uciKaoA(page);
    const B = Object.assign({}, KORISNIK, { id: '00000000-0000-4000-8000-00000000beef', email: 'b@primjer.hr' });
    await page.route(PROJEKT + '/auth/v1/user', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(B) }));
    // init-skripte idu redom: ova pobjeđuje A-ovu sesiju iz `pripremi`
    await page.addInitScript((s) => { localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s)); },
      Object.assign(sesija(), { user: B }));
    await page.goto('about:blank');
    await page.goto('/');
    await page.waitForFunction((id) => localStorage.getItem('sokrat-progress-owner') === id, B.id);
    expect(await page.evaluate(OD_A)).toEqual([]);
    expect(await page.evaluate(KLJUCEVI)).not.toContain('objava:' + ID);
  });

  test('brisanje povijesti u novoj sesiji odnosi i ključeve objave', async ({ page }) => {
    await uciKaoA(page);
    await page.evaluate(() => localStorage.removeItem('sokrat-last-position'));   // inače boot vrati i registrira objavu
    await page.goto('about:blank');
    await page.goto('/');          // svježa sesija: objava nije registrirana u `subjectDataMap`
    await page.waitForFunction(() => typeof CloudSync !== 'undefined' && !!SokratAuth.getUser());
    expect(await page.evaluate(KLJUCEVI)).toEqual(['objava:' + ID, 'objava:' + ID + '-analytics']);
    expect(await page.evaluate(OD_A)).toContain('objava:' + ID);
    expect(await page.evaluate(() => CloudSync.watchedKeys())).not.toContain('objava:' + ID);
    expect(await page.evaluate(() => CloudSync.wipeAll())).toEqual({ ok: true });
    expect(await page.evaluate(OD_A)).toEqual([]);
  });
});

// ── formule iz tuđe snimke ne smiju mijenjati kasnije formule ────────────────────────────────
test('KaTeX: `\\gdef` vrijedi samo unutar svog poziva, a veličina je ograničena', async ({ page }) => {
  await pripremi(page, { popis: popisOd([]) });
  const r = await page.evaluate(async () => {
    await SokratLoad.paket('study');
    const crtaj = (tex) => {
      const d = document.createElement('div');
      d.textContent = '\\(' + tex + '\\)';
      renderMath(d);
      return d;
    };
    crtaj('\\gdef\\RR{ZLO}\\RR');
    const poslije = crtaj('\\RR');
    const velika = crtaj('\\rule{9999em}{1em}');
    return { poslije: poslije.textContent, sirina: velika.querySelector('.katex .rule').style.borderRightWidth };
  });
  expect(r.poslije).not.toContain('ZLO');
  expect(r.sirina).toBe('20em');
});

// ── MREŽA 2/6: treće odredište, popis zajednica, kartica na predmetu (gost) ──────────────────
test.describe('ulazi u zajednicu', () => {
  test('odredište u traci → popis predmeta iz kataloga, bez poziva; redak vodi u zajednicu predmeta', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([]) });
    await page.setViewportSize({ width: 1024, height: 800 });   // na telefonu gumb zamjenjuje donja traka (ADR-053)
    await expect(page.locator('.topbar #topbarCommunity')).toHaveCount(1);
    await expect(page.locator('#topbarCommunity')).toHaveAccessibleName('Zajednica');
    await page.locator('#topbarCommunity').click();
    await expect(page).toHaveURL(/#\/zajednica$/);
    await expect(page.locator('#zajednica-page h1')).toHaveText('Zajednica');
    await expect(page.locator('#crumbs .crumb')).toHaveText(['Zajednica']);
    expect(await page.title()).toBe('Zajednica — Sokrat Study');
    // svaki predmet svakog smjera, grupirano po smjeru
    const ocekivano = await page.evaluate(() => {
      const redci = [];
      let smjerova = 0;
      SokratCatalog.faculties().forEach((f) => SokratCatalog.programsOf(f.id).forEach((p) => {
        const s = SokratCatalog.subjectsOf(p.id);
        if (s.length) smjerova += 1;
        s.forEach((x) => redci.push('#/zajednica/' + x.id));
      }));
      return { redci: redci.sort(), smjerova };
    });
    await expect(page.locator('#zajednica-page h2.mreza-smjer')).toHaveCount(ocekivano.smjerova);
    expect((await page.locator('#zajednica-page a.lesson-card').evaluateAll((a) => a.map((x) => x.getAttribute('href')))).sort()).toEqual(ocekivano.redci);
    expect(st.pozivi).toEqual([]);
    const redak = page.locator('#zajednica-page a.lesson-card[href="#/zajednica/' + st.sid + '"]').first();
    await redak.click();
    await expect(page.locator('#zajednica-page h1')).toHaveText(st.ime);
    await page.evaluate(() => goBack());
    await expect(page.locator('#zajednica-page h1')).toHaveText('Zajednica');
    expect(st.errors).toEqual([]);
  });

  test('hladan dolazak na `#/zajednica`', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([]) });
    await page.goto('about:blank');
    await page.goto('/#/zajednica');
    await expect(page.locator('#zajednica-page a.lesson-card').first()).toBeVisible();
    expect(st.errors).toEqual([]);
  });

  test('kartica „Zajednica" na stranici predmeta vodi na njegovu zajednicu', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([]) });
    await idi(page, '#/subject/' + st.sid);
    const k = page.locator('#zajednicaUlaz');
    await expect(k).toBeVisible();
    await expect(k).toContainText('Zajednica');
    await expect(k).toHaveAttribute('href', '#/zajednica/' + st.sid);
    await expect(page.locator('#lessonsGrid #zajednicaUlaz')).toHaveCount(0);
    await k.click();
    await expect(page.locator('#zajednica-page h1')).toHaveText(st.ime);
    expect(st.errors).toEqual([]);
  });

  test('dječje područje (škola) nema odredište zajednice', async ({ page }) => {
    await pripremi(page, { popis: popisOd([]) });
    await idi(page, '#/skola');
    await expect(page.locator('body')).toHaveClass(/on-skola/);
    await expect(page.locator('#topbarCommunity')).toBeHidden();
  });
});

// ── šav `SokratMreza.prosiri` (M3/M4 se prijavljuju na tri mjesta) ──────────────────────────
test.describe('šav za proširenja', () => {
  // Svako proširenje ostavi čvor `.prosirenje-<mjesto>` i zapiše što je dobilo.
  const prijavi = (page) => page.evaluate(async () => {
    await SokratLoad.paket('mreza');
    const Z = window.SokratMreza;
    window.__poz = [];
    const cvor = (m) => Z.alati.el('span', 'prosirenje-' + m, m);
    Z.prosiri('popis-glava', (main, v) => {
      window.__poz.push({ m: 'popis-glava', main: main.tagName, uDok: main.isConnected, tip: v.tip, predmet: v.predmet });
      main.appendChild(cvor('popis-glava'));
    });
    Z.prosiri('redak', (a, o, v) => {
      window.__poz.push({ m: 'redak', a: a.tagName, uDok: a.isConnected, id: o.id, tip: v.tip });
      a.appendChild(cvor('redak'));
    });
    Z.prosiri('objava', (main, o, v) => {
      window.__poz.push({ m: 'objava', main: main.tagName, uDok: main.isConnected, id: o.id, isti: v.objava === o, tip: v.tip });
      main.appendChild(cvor('objava'));
    });
  });
  const pozivi = (page, m) => page.evaluate((x) => window.__poz.filter((p) => p.m === x), m);
  const redoslijed = (page) => page.locator('#zajednica-page main > *').evaluateAll((e) => e.map((x) => x.className.split(' ')[0]));

  test('popis-glava i redak: točni argumenti i mjesto u DOM-u', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([stavka(1), stavka(2)]) });
    await prijavi(page);
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#zajednica-page a.lesson-card > .prosirenje-redak')).toHaveCount(2);
    // kartice (M4) su prvo proširenje paketa; ispod njih alati poretka i pretrage (M3), pa popis
    expect(await redoslijed(page)).toEqual(['mreza-kartice', 'mreza-prati', 'prosirenje-popis-glava', 'mreza-alati', 'mreza-popis']);
    const glave = await pozivi(page, 'popis-glava');
    expect(glave[glave.length - 1]).toEqual({ m: 'popis-glava', main: 'MAIN', uDok: true, tip: 'popis', predmet: st.sid });
    expect(await pozivi(page, 'redak')).toEqual([1, 2].map((i) => ({ m: 'redak', a: 'A', uDok: false, id: stavka(i).id, tip: 'popis' })));
    expect(await pozivi(page, 'objava')).toEqual([]);
    expect(st.errors).toEqual([]);
  });

  test('popis-glava stoji i nad praznim popisom i nad greškom', async ({ page }) => {
    let puklo = false;
    const st = await pripremi(page, { popis: (a) => (puklo ? { status: 500, tijelo: { code: 'XX000', message: 'puklo' } } : popisOd([])(a)) });
    await prijavi(page);
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toHaveText('Još nema objavljenih materijala');
    expect(await redoslijed(page)).toEqual(['mreza-kartice', 'mreza-prati', 'prosirenje-popis-glava', 'mreza-alati', 'profile-card']);
    puklo = true;
    await idi(page, '#/zajednica');
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toContainText('Učitavanje nije uspjelo');
    expect(await redoslijed(page)).toEqual(['mreza-kartice', 'mreza-prati', 'prosirenje-popis-glava', 'mreza-alati', 'profile-card']);
  });

  test('objava: pravi id, iznad „Prijavi"; povučena objava ne zove proširenje', async ({ page }) => {
    let ziva = true;
    const st = await pripremi(page, { popis: popisOd([]), citaj: () => ({
      tijelo: objavaTijelo(st.sid, ziva ? {} : { stanje: 'povucena', payload: null }) }) });
    await prijavi(page);
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(page.locator('#zajednica-page .prosirenje-objava')).toHaveCount(1);
    expect(await redoslijed(page)).toEqual(['mreza-popis', 'mreza-tekst', 'mreza-korisnost', 'mreza-kom', 'prosirenje-objava', 'mreza-gumbi']);
    await expect(page.locator('#zajednica-page .prosirenje-objava + .mreza-gumbi .mreza-prijavi')).toHaveCount(1);
    expect(await pozivi(page, 'objava')).toEqual([{ m: 'objava', main: 'MAIN', uDok: true, id: ID, isti: true, tip: 'objava' }]);

    ziva = false;
    await page.evaluate(() => { window.__poz = []; });
    await idi(page, '#/zajednica');
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toBeVisible();
    expect(await pozivi(page, 'objava')).toEqual([]);
  });

  test('proširenje koje baci ne ruši stranicu; sljedeća se zovu redom prijave', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([stavka(1)]), citaj: () => ({ tijelo: objavaTijelo(st.sid) }) });
    const upozorenja = [];
    page.on('console', (m) => { if (m.type() === 'warning' && m.text().startsWith('[mreza] prosirenje')) upozorenja.push(m.text().split(' ')[2]); });
    await page.evaluate(async () => {
      await SokratLoad.paket('mreza');
      window.__red = [];
      ['popis-glava', 'redak', 'objava'].forEach((m) => {
        SokratMreza.prosiri(m, () => { window.__red.push(m + ':1'); throw new Error('puklo'); });
        SokratMreza.prosiri(m, () => { window.__red.push(m + ':2'); });
      });
    });
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
    expect((await page.evaluate(() => window.__red)).slice(-4)).toEqual(['popis-glava:1', 'popis-glava:2', 'redak:1', 'redak:2']);
    await page.evaluate(() => { window.__red = []; });
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(page.locator('#zajednica-page .mreza-prijavi')).toBeVisible();
    expect(await page.evaluate(() => window.__red)).toEqual(['objava:1', 'objava:2']);
    expect([...new Set(upozorenja)].sort()).toEqual(['objava', 'popis-glava', 'redak']);
    expect(st.errors).toEqual([]);
  });

  test('kasna prijava precrta bez mreže; dvostruka prijava je jedan poziv', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([]), citaj: () => ({ tijelo: objavaTijelo(st.sid) }) });
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await expect(page.locator('#zajednica-page .mreza-prijavi')).toBeVisible();
    await expect(page.locator('#zajednica-page .mreza-korisnost-glas')).toBeVisible();   // M3 okvir se puni poslije svog dohvata
    await expect(page.locator('#zajednica-page .mreza-kom .mreza-vrata')).toBeVisible();   // M4: nit stiže zasebno
    const prije = await page.locator('#zajednicaRoot').innerHTML();
    await page.evaluate(() => {
      window.__n = 0;
      window.__f = () => { window.__n += 1; };
      SokratMreza.prosiri('objava', window.__f);
      SokratMreza.prosiri('objava', window.__f);
    });
    expect(await page.evaluate(() => window.__n)).toBe(1);
    expect(await page.locator('#zajednicaRoot').innerHTML()).toBe(prije);   // prazno proširenje = isti DOM
    await page.evaluate(() => SokratMreza.osvjezi());
    expect(await page.evaluate(() => window.__n)).toBe(2);
    await page.evaluate(() => SokratMreza.prosiri('objava', (main) => main.appendChild(SokratMreza.alati.el('span', 'kasno', 'k'))));
    await expect(page.locator('#zajednica-page .kasno')).toHaveCount(1);
    expect(st.pozivi).toHaveLength(1);
    expect(st.errors).toEqual([]);
  });

  test('nepoznato mjesto i ne-funkcija bacaju TypeError; `rpc` i `alati` su izloženi', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([stavka(1)]) });
    const r = await page.evaluate(async (sid) => {
      await SokratLoad.paket('mreza');
      const baca = (m, f) => { try { SokratMreza.prosiri(m, f); return 'prošlo'; } catch (e) { return e.name; } };
      const d = await SokratMreza.rpc('zajednica_popis', { p_subject: sid, p_offset: 0 });
      return {
        greske: [baca('komentari', () => {}), baca('toString', () => {}), baca('redak', 'x'), baca('objava')],
        ukupno: d.ukupno,
        alati: Object.keys(SokratMreza.alati).filter((k) => typeof SokratMreza.alati[k] === 'function')
      };
    }, st.sid);
    expect(r.greske).toEqual(['TypeError', 'TypeError', 'TypeError', 'TypeError']);
    expect(r.ukupno).toBe(1);
    expect(r.alati).toEqual(['el', 'gumb', 'ikona', 'datum', 'potpis', 'prijavljen', 'porukaGreske', 'vrstaGreske', 'metrika']);
  });
});

// ── MREŽA M3: poredak, pretraga, „korisno", javni profil i vidljivost ─────────────────────────
const json = (route, tijelo, status) => route.fulfill({ status: status || 200, contentType: 'application/json', body: JSON.stringify(tijelo) });
const bezPreljeva = async (page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

test.describe('poredak i pretraga', () => {
  const sve = [stavka(1, { korisno: 7 }), stavka(2, { korisno: 0, autor: XSS, naslov: 'Naslov ' + XSS })];
  const odgovor = (a) => ({ tijelo: { ukupno: a.p_upit === 'nema' ? 0 : sve.length, od: a.p_offset, objave: a.p_upit === 'nema' ? [] : sve.slice(a.p_offset) } });

  test('alati nose data-fokus (mehanizam fokusa s M4) s istim ključem kao id', async ({ page }) => {
    const st = await pripremi(page, { popis: odgovor });
    await idi(page, '#/zajednica/' + st.sid);
    await expect(page.locator('#mrezaUpit')).toBeVisible();
    await page.locator('#mrezaUpit').fill('nema');
    await page.locator('#mrezaUpit').press('Enter');
    await expect(page.locator('#mrezaOcisti')).toBeVisible();
    for (const id of ['mrezaPoredak-novo', 'mrezaPoredak-najbolje', 'mrezaUpit', 'mrezaTrazi', 'mrezaOcisti']) {
      await expect(page.locator('#' + id)).toHaveAttribute('data-fokus', id);
    }
  });

  test('uvijek četiri ključa; Najbolje kreće od prve stranice; upit ide kao p_upit; brisanje vraća sve', async ({ page }) => {
    const st = await pripremi(page, { popis: odgovor });
    await idi(page, '#/zajednica/' + st.sid);
    const k = page.locator('#zajednica-page a.lesson-card');
    await expect(k).toHaveCount(2);
    await expect(k.first().locator('.mreza-korisno')).toHaveText('7');
    await expect(k.first().locator('.mreza-korisno [aria-label="Korisno"]')).toHaveCount(1);
    await expect(page.locator('#mrezaPoredak-novo')).toHaveAttribute('aria-pressed', 'true');

    await page.locator('#mrezaPoredak-najbolje').click();
    await expect(page.locator('#mrezaPoredak-najbolje')).toHaveAttribute('aria-pressed', 'true');
    await expect(k).toHaveCount(2);

    await page.locator('#mrezaUpit').fill('  nema  ');
    await page.locator('#mrezaUpit').press('Enter');
    await expect(page.locator('#zajednica-page .mreza-poruka h2')).toHaveText('Nema rezultata za „nema".');
    await expect(page.locator('#mrezaUpit')).toBeFocused();
    await page.locator('#mrezaOcisti').click();
    await expect(k).toHaveCount(2);
    await expect(page.locator('#mrezaUpit')).toHaveValue('');

    await page.locator('#mrezaUpit').fill(XSS);
    await page.locator('#mrezaTrazi').click();
    await expect(page.locator('#mrezaOcisti')).toBeVisible();
    await expect(k).toHaveCount(2);

    const svi = st.pozivi.map((p) => p.args);
    expect(svi.map((a) => Object.keys(a).sort().join())).toEqual(svi.map(() => 'p_offset,p_poredak,p_subject,p_upit'));
    expect(svi.map((a) => [a.p_poredak, a.p_upit, a.p_offset])).toEqual([
      ['novo', null, 0], ['najbolje', null, 0], ['najbolje', 'nema', 0], ['najbolje', null, 0], ['najbolje', XSS, 0]
    ]);
    // tuđi naslov i nadimak su tekst; nadimak koji nije valjan nije ni poveznica
    await expect(page.locator('#zajednica-page .mreza-popis')).toContainText('Naslov <img');
    await expect(page.locator('#zajednica-page .mreza-popis img')).toHaveCount(0);
    await expect(page.locator('#zajednica-page a.mreza-autor')).toHaveCount(1);
    await nisuIzvrsili(page);
    expect(st.errors).toEqual([]);
  });

  test('„Učitaj još" nosi poredak i upit; povratak s objave pamti izbor', async ({ page }) => {
    const mnogo = Array.from({ length: 21 }, (_, i) => stavka(i));
    const st = await pripremi(page, { popis: popisOd(mnogo), citaj: () => ({ tijelo: objavaTijelo(st.sid) }) });
    await idi(page, '#/zajednica/' + st.sid);
    await page.locator('#mrezaPoredak-najbolje').click();
    await page.locator('#mrezaUpit').fill('obj');
    await page.locator('#mrezaTrazi').click();
    await expect(page.locator('.mreza-jos')).toBeVisible();
    await page.locator('.mreza-jos').click();
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(21);
    const zadnji = st.pozivi[st.pozivi.length - 1].args;
    expect([zadnji.p_offset, zadnji.p_poredak, zadnji.p_upit]).toEqual([20, 'najbolje', 'obj']);
    await page.locator('#zajednica-page a.lesson-card').first().click();
    await expect(page.locator('#zajednica-page a[data-mod="quiz"]')).toBeVisible();
    await page.evaluate(() => goBack());
    await expect(page.locator('#mrezaUpit')).toHaveValue('obj');
    await expect(page.locator('#mrezaPoredak-najbolje')).toHaveAttribute('aria-pressed', 'true');
  });

  test('320 px: alati, autor i profil ne šire stranicu', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    const dug = 'a'.repeat(20);
    const st = await pripremi(page, { popis: popisOd([stavka(1, { autor: dug, naslov: 'N'.repeat(120), korisno: 12345 })]) });
    await page.route(PROJEKT + '/rest/v1/rpc/profil_javni', (r) => json(r, { nadimak: dug, privatan: false, moj: true,
      vidljivost: 'public', ime: 'I'.repeat(60), opis: 'O'.repeat(280), ukupno: 1, korisno: 1, od: 0,
      objave: [stavka(1, { predmet: st.sid, autor: dug, naslov: 'N'.repeat(120) })] }));
    await idi(page, '#/zajednica/' + st.sid);
    await page.locator('#mrezaUpit').fill('x'.repeat(80));
    await page.locator('#mrezaTrazi').click();
    await expect(page.locator('#mrezaOcisti')).toBeVisible();
    await bezPreljeva(page);
    await page.locator('#zajednica-page a.mreza-autor').click();
    await expect(page.locator('#korisnik-page a.lesson-card')).toHaveCount(1);
    await bezPreljeva(page);
  });
});

test.describe('javni profil', () => {
  async function profil(page, odgovor, o = {}) {
    const st = await pripremi(page, Object.assign({ popis: popisOd([stavka(1, { autor: 'ana_1' })]) }, o));
    st.profil = [];
    await page.route(PROJEKT + '/rest/v1/rpc/profil_javni', (r) => {
      const a = r.request().postDataJSON();
      st.profil.push(a);
      const x = odgovor(a, st);
      return json(r, x.tijelo, x.status);
    });
    return st;
  }
  const javni = (a, st, dodatno) => ({ tijelo: Object.assign({
    nadimak: a.p_handle, privatan: false, moj: false, vidljivost: null, ime: 'Ime ' + XSS, opis: 'Bio ' + XSS, ukupno: 21, korisno: 5, od: a.p_offset,
    objave: Array.from({ length: a.p_offset ? 1 : 20 }, (_, i) => stavka(i + a.p_offset, { predmet: st.sid, naslov: 'Naslov ' + XSS, autor: a.p_handle, korisno: 3 }))
  }, dodatno) });

  test('poveznica s nadimka (popis i objava) vodi na profil; ime, opis i naslovi su tekst; „Učitaj još"', async ({ page }) => {
    const st = await profil(page, javni, { citaj: () => ({ tijelo: objavaTijelo(st.sid, { autor: 'ana_1' }) }) });
    await idi(page, '#/zajednica/' + st.sid);
    await page.locator('#zajednica-page a.mreza-autor').click();
    await expect(page).toHaveURL(/#\/u\/ana_1$/);
    await expect(page.locator('#korisnik-page h1')).toHaveText('@ana_1');
    await expect(page.locator('#korisnik-page header .profile-meta')).toContainText('Ime <img');
    await expect(page.locator('#korisnik-page .mreza-profil-opis')).toContainText('Bio <img');
    await expect(page.locator('#korisnik-page .mreza-profil-zbroj')).toHaveText('Objave: 21 · Korisno: 5');
    await expect(page.locator('#korisnik-page a.lesson-card')).toHaveCount(20);
    await expect(page.locator('#korisnik-page img')).toHaveCount(0);
    await expect(page.locator('#korisnik-page .mreza-profil-moj')).toHaveCount(0);
    await expect(page.locator('#crumbs .crumb')).toHaveText(['Zajednica', 'Profil']);
    await page.locator('#korisnik-page .mreza-jos').click();
    await expect(page.locator('#korisnik-page a.lesson-card')).toHaveCount(21);
    expect(st.profil).toEqual([{ p_handle: 'ana_1', p_offset: 0 }, { p_handle: 'ana_1', p_offset: 20 }]);
    await expect(page.locator('#korisnik-page a.lesson-card').first()).toHaveAttribute('href', '#/zajednica/' + st.sid + '/' + stavka(0).id);
    await page.locator('#korisnik-page a.lesson-card').first().click();
    await expect(page).toHaveURL(new RegExp('#/zajednica/' + st.sid + '/' + stavka(0).id + '$'));
    // s objave: potpis → profil
    await idi(page, '#/zajednica/' + st.sid + '/' + ID);
    await page.locator('#zajednica-page header a.mreza-autor').click();
    await expect(page.locator('#korisnik-page h1')).toHaveText('@ana_1');
    await nisuIzvrsili(page);
    expect(st.errors).toEqual([]);
  });

  test('privatan: samo poruka; nepoznat i neispravan nadimak: „ne postoji"', async ({ page }) => {
    const st = await profil(page, (a) => (a.p_handle === 'tajni'
      ? { tijelo: { nadimak: 'tajni', privatan: true, moj: false, ime: 'CURI', opis: 'CURI' } }
      : { status: 400, tijelo: { code: 'P0002', message: 'profil_nema' } }));
    await idi(page, '#/u/tajni');
    await expect(page.locator('#korisnik-page .mreza-poruka h2')).toHaveText('Ovaj profil je privatan');
    await expect(page.locator('#korisnik-page')).not.toContainText('CURI');
    await expect(page.locator('#korisnik-page')).not.toContainText('tajni');
    await idi(page, '#/u/nepoznat');
    await expect(page.locator('#korisnik-page .mreza-poruka h2')).toHaveText('Ovaj profil ne postoji');
    const prije = st.profil.length;
    await idi(page, '#/u/' + encodeURIComponent('<img src=x>'));
    await expect(page.locator('#korisnik-page .mreza-poruka h2')).toHaveText('Ovaj profil ne postoji');
    expect(st.profil.length).toBe(prije);
    await nisuIzvrsili(page);
    expect(st.errors).toEqual([]);
  });

  test('vlasnik vidi oznaku vidljivosti i put do postavke; hladan dolazak na adresu', async ({ page }) => {
    const st = await profil(page, (a, s) => javni(a, s, { moj: true, vidljivost: 'private', ukupno: 0, objave: [] }), { prijavljen: true });
    await page.goto('about:blank');
    await page.goto('/#/u/ana_1');
    await expect(page.locator('#korisnik-page .mreza-profil-moj')).toContainText('Tvoj profil je privatan');
    await expect(page.locator('#korisnik-page')).toContainText('Još nema objava.');
    await page.locator('.mreza-profil-postavka').click();
    await expect(page.locator('#profile-page')).toHaveClass(/active/);
    expect(st.errors).toEqual([]);
  });

  test('prekidač vidljivosti na profilu zove RPC i ne piše u tablicu', async ({ page }) => {
    const st = await profil(page, javni, { prijavljen: true });
    const upisi = [];
    const rpc = [];
    await page.route(PROJEKT + '/rest/v1/profile_identity*', (r) => {
      if (r.request().method() !== 'GET') upisi.push(r.request().method());
      const red = { handle: 'ana_1', visibility: 'private' };
      return json(r, /vnd\.pgrst\.object/.test(r.request().headers().accept || '') ? red : [red]);
    });
    await page.route(PROJEKT + '/rest/v1/rpc/set_profile_visibility', (r) => {
      const a = r.request().postDataJSON();
      rpc.push(a);
      return json(r, { vidljivost: a.p_vidljivost });
    });
    await page.waitForFunction(() => !!SokratAuth.getUser());
    await page.evaluate(() => navigateTo('profile'));
    const sw = page.locator('#profileVidljivostSwitch');
    await expect(sw).toHaveAttribute('aria-checked', 'false');
    await expect(page.locator('#profileVidljivost a.mreza-autor')).toHaveAttribute('href', '#/u/ana_1');
    await sw.click();
    await expect(sw).toHaveAttribute('aria-checked', 'true');
    await expect(sw).toContainText('Javan');
    await sw.click();
    await expect(sw).toHaveAttribute('aria-checked', 'false');
    expect(rpc).toEqual([{ p_vidljivost: 'public' }, { p_vidljivost: 'private' }]);
    expect(upisi).toEqual([]);
    await page.locator('#profileVidljivost a.mreza-autor').click();
    await expect(page.locator('#korisnik-page h1')).toHaveText('@ana_1');
    expect(st.errors).toEqual([]);
  });
});
