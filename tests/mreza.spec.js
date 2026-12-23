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
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(4);
    await expect(page.locator('#zajednica-page .mreza-opis')).toContainText('Opis <img');
    await expect(page.locator('#zajednica-page header')).toContainText('<img src=x');
    await expect(page.locator('#zajednica-page img')).toHaveCount(0);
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
    const ev = await page.evaluate(() => window.__ev.filter((e) => e[0].indexOf('mreza_') === 0));
    expect(ev).toContainEqual(['mreza_objava', { predmet: st.sid, prijavljen: 0 }]);
    expect(ev).toContainEqual(['mreza_uci', { predmet: st.sid, mod: 'flashcards' }]);
    expect(ev.filter((e) => e[0] === 'mreza_uci').map((e) => e[1].mod)).toEqual(['flashcards', 'quiz', 'fill', 'learn']);
  });

  test('prikazuju se samo ulazi za koje snimka ima stavke', async ({ page }) => {
    await otvoriObjavu(page, { dodatno: { payload: { tema: { name: 'T', flashcards: [{ question: 'q', answer: 'a' }] } } } });
    await expect(page.locator('#zajednica-page a.lesson-card')).toHaveCount(1);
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

// ── MREŽA 2/6: treće odredište, popis zajednica, kartica na predmetu (gost) ──────────────────
test.describe('ulazi u zajednicu', () => {
  test('odredište u traci → popis predmeta iz kataloga, bez poziva; redak vodi u zajednicu predmeta', async ({ page }) => {
    const st = await pripremi(page, { popis: popisOd([]) });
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
