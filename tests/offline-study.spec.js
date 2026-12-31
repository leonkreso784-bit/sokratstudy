// ===== P3 (POLICA) — pravilo u Service Workeru, kroz pravi preglednik =====
//
// Ovo je KRITERIJ CIJELE FAZE, ne još jedna tvrdnja: „u zrakoplovnom načinu otvori
// skinuti predmet i on se otvori". P1 je skinuo bajtove, P2 ih je pokazao na polici,
// ali do P3 ih `sw.js` nije posluživao po pravilu — samo slučajno, dok se `?v=` poklapa.
//
// ⚠️ ZAŠTO OVAJ SPEC POSTOJI ODVOJEN OD `sw.spec.js`: ondje se dokazuje da app-SHELL
// radi offline (index.html + bundle). Ljuska bez gradiva je prazna aplikacija — student
// vidi izbornik i nijednu karticu. Ovdje se mjeri SADRŽAJ.
//
// ⚠️ OBRNUTA PROVJERA JE OBAVEZNA I NIJE UKRAS: predmet koji NIJE skinut mora offline
// PASTI. Bez nje test ne mjeri policu nego opći keš — stale-while-revalidate bi svaki
// posjećeni predmet ionako posluživao, pa bi tvrdnja prolazila i da P3 uopće ne postoji.

const { test, expect } = require('@playwright/test');

// Ovaj spec, kao i `sw.spec.js`, treba pravi Service Worker (globalni config ga gasi).
test.use({ serviceWorkers: 'allow' });

const PREDMET = 'statistics';              // ima i vježbe i lib → najgori slučaj plana
const NACINI = ['learn', 'flashcards', 'quiz', 'fill'];

/** Registriran, aktiviran i — najvažnije — SW koji KONTROLIRA ovu stranicu. */
async function podKontrolomSW(page) {
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 20000 });
}

/** Uređaj bez ijednog skinutog predmeta — testovi ne nasljeđuju tuđe stanje. */
async function cistUredaj(page) {
  await page.evaluate(async () => {
    window.localStorage.removeItem('sokrat-offline-v1');
    if (window.caches) await window.caches.delete('sokrat-offline');
  });
}

/** Prva lekcija predmeta — iz KATALOGA, da novi sadržaj ne ruši test. */
function prvaLekcija(page, id) {
  return page.evaluate((s) => {
    const x = SokratCatalog.getSubject(s);
    return (x && x.lessons && x.lessons[0]) ? x.lessons[0].id : null;
  }, id);
}

test.describe('POLICA · P3 (pravilo u SW-u) + P4 (napredak bez mreže)', () => {
  test('⛔ KRITERIJ FAZE: skinut predmet se offline OTVORI i sva četiri načina rade', async ({ page, context }) => {
    await page.goto('/index.html');
    await podKontrolomSW(page);

    await page.goto('/#/subject/' + PREDMET);
    await page.waitForFunction(() => !!window.SokratOffline);
    await cistUredaj(page);
    await page.reload();
    await page.waitForFunction(() => !!window.SokratOffline);

    await page.locator('#offlineControl .offline-btn').click();
    await expect(page.locator('#offlineControl .offline-row'))
      .toHaveAttribute('data-offline-state', 'ready', { timeout: 45000 });

    const lekcija = await prvaLekcija(page, PREDMET);
    expect(lekcija, 'katalog mora imati bar jednu lekciju').toBeTruthy();

    // Ljuska (app JS/CSS) mora biti u kešu PRIJE nego mreža padne — inače test mjeri
    // stale-while-revalidate ljuske, a ne policu.
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    await context.setOffline(true);
    try {
      await page.goto('/#/subject/' + PREDMET + '/' + lekcija);
      await page.waitForFunction(() => window.AppState && AppState.nav.page === 'study', null, { timeout: 25000 });

      // ① Gradivo je STVARNO stiglo. Sama `study` stranica se nacrta i kad sadržaj
      //    padne, pa bi tvrdnja o adresi prolazila nad praznom stranicom.
      const ucitano = await page.evaluate(async (arg) => {
        try {
          const d = await window.SokratContent.loadLesson(arg[0], arg[1]);
          // Lekcija je kljucana po KATEGORIJAMA gradiva, ne po nacinima ucenja
          // (`flashcards`/`quiz`/…) — prva verzija ovog testa je to pretpostavila i
          // pala nad ISPRAVNIM kodom. Mjeri se ono sto stvarno dodje: ima li sadrzaja.
          return !!(d && typeof d === 'object' && Object.keys(d).length > 0);
        } catch (e) { return false; }
      }, [PREDMET, lekcija]);
      expect(ucitano, 'gradivo skinutog predmeta mora doći iz keša').toBe(true);

      // ② Ono što student stvarno radi: sva četiri načina se nacrtaju.
      for (const nacin of NACINI) {
        await page.evaluate((s) => {
          const b = document.querySelector('.study-nav-btn[data-section="' + s + '"]');
          if (b) b.click();
        }, nacin);
        await page.waitForFunction((s) => {
          const el = document.getElementById(s);
          return !!el && el.classList.contains('active') && el.getBoundingClientRect().height > 0;
        }, nacin, { timeout: 20000 });
      }
    } finally {
      await context.setOffline(false);
    }
  });

  test('⛔ OBRNUTO: predmet koji NIJE skinut offline PADNE (inače test mjeri opći keš)', async ({ page, context }) => {
    await page.goto('/index.html');
    await podKontrolomSW(page);

    await page.goto('/#/subject/' + PREDMET);
    await page.waitForFunction(() => !!window.SokratOffline);
    await cistUredaj(page);
    await page.reload();
    await page.waitForFunction(() => !!window.SokratOffline);

    // Drugi predmet se bira IZ KATALOGA, ne zakucava: bilo koji koji nije naš i ima lekcije.
    const drugi = await page.evaluate((nas) => {
      // `SokratCatalog.all()`, ne `listSubjects()` — potonji postoji na `SokratContent`,
      // a ne na katalogu. Prva verzija je zvala krivi i test se TIHO PRESKAKAO,
      // sto je gore od pada: obrnuta provjera je izgledala kao da postoji.
      const svi = SokratCatalog.all ? SokratCatalog.all() : [];
      const kandidat = svi.filter((s) => s && s.id !== nas && s.lessons && s.lessons.length)[0];
      return kandidat ? kandidat.id : null;
    }, PREDMET);
    test.skip(!drugi, 'katalog nema drugi predmet za obrnutu provjeru');

    await page.locator('#offlineControl .offline-btn').click();
    await expect(page.locator('#offlineControl .offline-row'))
      .toHaveAttribute('data-offline-state', 'ready', { timeout: 45000 });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const lekcija = await prvaLekcija(page, drugi);
    test.skip(!lekcija, 'drugi predmet nema lekciju');

    await context.setOffline(true);
    try {
      const uspjelo = await page.evaluate(async (arg) => {
        try {
          const d = await window.SokratContent.loadLesson(arg[0], arg[1]);
          return !!(d && typeof d === 'object' && Object.keys(d).length > 0);
        } catch (e) { return false; }
      }, [drugi, lekcija]);
      expect(uspjelo, 'neskinut predmet NE SMIJE raditi offline — inače polica ne znači ništa').toBe(false);
    } finally {
      await context.setOffline(false);
    }
  });

  // ⚠️ OVO JE JEDINI TEST KOJI MJERI BAS P3, i to treba reci naglas.
  //
  // Tvrdnja „skinut predmet radi offline" prolazila bi i BEZ ove cigle: `caches.match(req)`
  // bez `cacheName` pretrazuje SVE kesove, pa se skinuta datoteka posluzi sama od sebe —
  // dok se `?v=` tocno poklapa. Prvi deploy to razbije: stranica trazi `?v=novi`, u kesu
  // lezi `?v=stari`, poklapanja nema i skinut predmet postane NEVIDLJIV.
  // To je kvar zbog kojeg faza POLICA postoji, i hvata ga samo ovaj test.
  test('⛔ POSLIJE DEPLOYA: skinuto se offline i dalje otvara, iako je `?v=` drugi', async ({ page, context }) => {
    await page.goto('/index.html');
    await podKontrolomSW(page);

    await page.goto('/#/subject/' + PREDMET);
    await page.waitForFunction(() => !!window.SokratOffline);
    await cistUredaj(page);
    await page.reload();
    await page.waitForFunction(() => !!window.SokratOffline);

    await page.locator('#offlineControl .offline-btn').click();
    await expect(page.locator('#offlineControl .offline-row'))
      .toHaveAttribute('data-offline-state', 'ready', { timeout: 45000 });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const plan = await page.evaluate((s) => window.SokratOffline.plan(s), PREDMET);
    expect(plan.length).toBeGreaterThan(0);

    await context.setOffline(true);
    try {
      const rez = await page.evaluate(async (adrese) => {
        const izlaz = [];
        for (const stara of adrese) {
          // „Deploy": ista datoteka, drugi token. Nista drugo se ne mijenja.
          const nova = stara.replace(/\?v=.*$/, '?v=20990101000000');
          try {
            const r = await fetch(nova);
            const t = await r.text();
            izlaz.push({ url: nova, ok: !!(r && r.ok), duljina: t.length });
          } catch (e) {
            izlaz.push({ url: nova, ok: false, err: String(e) });
          }
        }
        return izlaz;
      }, plan);

      rez.forEach((r) => {
        expect(r.ok, 'poslije deploya mora doci STARA kopija umjesto nicega: ' + r.url + ' ' + (r.err || '')).toBe(true);
        expect(r.duljina, 'prazan odgovor je isto sto i nista: ' + r.url).toBeGreaterThan(0);
      });

      // Obrnuto u istom dahu: datoteka koja NIJE skinuta ne smije se pojaviti ni sa
      // starim ni s novim tokenom — inace bi `ignoreSearch` posluzivao bilo sto.
      const tudje = await page.evaluate(async () => {
        try {
          const r = await fetch('data/json/statistics/nepostojeci.json?v=20990101000000');
          return !!(r && r.ok);
        } catch (e) { return false; }
      });
      expect(tudje, 'neskinuta datoteka ne smije doci iz police').toBe(false);
    } finally {
      await context.setOffline(false);
    }
  });

  // Druga polovica P3, i nije ukras. SW poslije deploya posluzi STARU kopiju kad mreze
  // nema — to je namjerno (staro gradivo > prazan ekran), ali korisnik tada uci staru
  // verziju. Ako mu to nitko ne kaze, cigla je tiho pogorsala tocnost gradiva.
  test('⛔ ZASTARJELO SE VIDI i da se osvjeziti (cijena dvorazinskog kesa ide na ekran)', async ({ page }) => {
    await page.goto('/#/subject/' + PREDMET);
    await page.waitForFunction(() => !!window.SokratOffline);
    await cistUredaj(page);
    await page.reload();
    await page.waitForFunction(() => !!window.SokratOffline);

    const red = page.locator('#offlineControl .offline-row');
    await page.locator('#offlineControl .offline-btn').click();
    await expect(red).toHaveAttribute('data-offline-state', 'ready', { timeout: 45000 });
    await expect(page.locator('#offlineControl .offline-refresh')).toBeHidden();

    // „Deploy" bez deploya: token se pomakne, uredjaj ostaje isti.
    await page.evaluate((s) => {
      window.CONTENT_VERSION = '20990101000000';
      window.SokratOffline.mount(document.getElementById('offlineControl'), s);
    }, PREDMET);

    await expect(red).toHaveAttribute('data-offline-state', 'stale');
    await expect(page.locator('#offlineControl .offline-meta')).toHaveText(/Outdated|Zastarjel/i);
    const osvjezi = page.locator('#offlineControl .offline-refresh');
    await expect(osvjezi).toBeVisible();

    // Osvjezavanje je NA DODIR (nikad automatsko — trosi tudji promet) i mora ugasiti alarm.
    await osvjezi.click();
    await expect(red).toHaveAttribute('data-offline-state', 'ready', { timeout: 45000 });
    await expect(osvjezi).toBeHidden();
  });

  test('polica takodjer pokazuje zastarjelost — isti zapis, isti sud', async ({ page }) => {
    await page.goto('/#/subject/' + PREDMET);
    await page.waitForFunction(() => !!window.SokratOffline);
    await cistUredaj(page);
    await page.reload();
    await page.waitForFunction(() => !!window.SokratOffline);

    await page.locator('#offlineControl .offline-btn').click();
    await expect(page.locator('#offlineControl .offline-row'))
      .toHaveAttribute('data-offline-state', 'ready', { timeout: 45000 });

    await page.goto('/#/materials');
    await page.waitForFunction(() => !!document.querySelector('#shelfList .shelf-tile'), null, { timeout: 20000 });
    await expect(page.locator('#shelfList .shelf-tile').first()).not.toHaveAttribute('data-shelf-stale', '1');

    await page.evaluate(() => {
      window.CONTENT_VERSION = '20990101000000';
      window.SokratOffline.mountShelf(document.getElementById('shelfList'));
    });
    const plocica = page.locator('#shelfList .shelf-tile[data-shelf-id="' + PREDMET + '"]');
    await expect(plocica).toHaveAttribute('data-shelf-stale', '1');
    // F2/5c: „Osvježi" je PRVA stavka u „⋯" (radnja zbog koje je redak označen).
    await plocica.locator('[data-mm-more]').click();
    await expect(plocica.locator('.mm-menu [role="menuitem"]').first()).toHaveAttribute('data-shelf-refresh', PREDMET);
    await expect(plocica.locator('.mm-menu [data-shelf-refresh]')).toBeVisible();
  });

  // P4 zatvara petlju: sinkronizacija je vec offline-first (dokazano u
  // tests/unit/cloud-sync.test.js), ali to nista ne vrijedi ako se offline uopce
  // NEMA sto spremiti. Ovo je jedina karika koju jedinicni test ne moze vidjeti.
  test('⛔ P4: napredak steceni BEZ MREZE stvarno zavrsi na uredjaju', async ({ page, context }) => {
    // Isti razlog kao u `sw.spec.js`: fiksni cookie-banner presrece dodir. Ovo je jedini
    // test u specu koji stvarno KLIKCE duboko u stranici, pa jedini to treba.
    await page.addInitScript(() => {
      try { localStorage.setItem('sokrat-cookie-consent', 'denied'); } catch (e) { /* private mode */ }
    });
    await page.goto('/index.html');
    await podKontrolomSW(page);

    await page.goto('/#/subject/' + PREDMET);
    await page.waitForFunction(() => !!window.SokratOffline);
    await cistUredaj(page);
    await page.reload();
    await page.waitForFunction(() => !!window.SokratOffline);

    await page.locator('#offlineControl .offline-btn').click();
    await expect(page.locator('#offlineControl .offline-row'))
      .toHaveAttribute('data-offline-state', 'ready', { timeout: 45000 });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const kljuc = await page.evaluate((s) => {
      const x = SokratCatalog.getSubject(s);
      return x ? x.storageKey : null;
    }, PREDMET);
    expect(kljuc, 'predmet mora imati storageKey').toBeTruthy();

    // Zateceno stanje se pamti, ne pretpostavlja: uredjaj je mozda vec ucio.
    const prije = await page.evaluate((k) => window.localStorage.getItem(k), kljuc);

    const lekcija = await prvaLekcija(page, PREDMET);
    await context.setOffline(true);
    try {
      await page.goto('/#/subject/' + PREDMET + '/' + lekcija);
      await page.waitForFunction(() => window.AppState && AppState.nav.page === 'study', null, { timeout: 25000 });

      await page.evaluate(() => {
        const b = document.querySelector('.study-nav-btn[data-section="flashcards"]');
        if (b) b.click();
      });
      await page.waitForFunction(() => {
        const el = document.getElementById('flashcards');
        return !!el && el.classList.contains('active') && el.getBoundingClientRect().height > 0;
      }, null, { timeout: 20000 });
      // ⚠️ Panel je vidljiv i dok se lekcija UČITAVA. Do BUG-064 je test ovdje kliknuo nad špilom od 0 kartica, a tvrdnja
      // ispod je prolazila jer se spremio PRAZAN napredak. Zato se čeka špil i traži naučena kartica.
      await page.waitForFunction(() => ucitanaLekcija !== null && AppState.cards.deck.length > 0, null, { timeout: 25000 });

      // Jedna kartica oznacena kao naucena — najmanja radnja koja proizvodi napredak.
      //
      // ⚠️ Klik ide kroz `evaluate`, a ne kao pravi dodir, i to je namjerno: na telefonskom
      // profilu je bocni izbornik s predmetima DIO RASPOREDA i prekriva studijski stupac,
      // pa Playwrightova provjera izvedivosti nikad ne prodje. DOHVATLJIVOST kontrola na
      // telefonu mjeri phone-gate (osnovica je prazna) — ovdje bi bila druga kopija iste
      // cinjenice. Ovaj test tvrdi TRAJNOST napretka bez mreze, ne pogodak prsta.
      await page.evaluate(() => {
        const b = document.getElementById('btnCorrect');
        if (b) b.click();
      });
      await page.waitForTimeout(300);

      const poslije = await page.evaluate((k) => window.localStorage.getItem(k), kljuc);
      expect(poslije, 'bez mreze se napredak MORA zapisati na uredjaj').toBeTruthy();
      expect(poslije).not.toBe(prije);
      expect(JSON.parse(poslije).flashcardsLearned.length, 'zapis postoji, ali u njemu nema naučene kartice').toBeGreaterThan(0);
    } finally {
      await context.setOffline(false);
    }
  });

  // ── BUG-045 (2026-09-06) — HLADNO OTVARANJE BEZ MREŽE, BEZ HTTP-KEŠA ───────────────
  // Skinut predmet se na iPhoneu otvarao PRAZAN: gradivo je bilo na polici, ali paket načina
  // učenja (`js/flashcards.js`…) nije imao odakle doći — SW ga nikad nije spremio (klon
  // prekasno, v. `sw.js` `spremi()`), a iOS HTTP-keš izbacuje. Tvrdnje iznad to nisu vidjele
  // jer Chromiumov HTTP-keš skripte drži: zato ovdje HTTP-keš ISKLJUČUJEMO (CDP) i lekciju
  // otvaramo u NOVOJ stranici (nijedna skripta u memoriji) — jedini put koji mjeri policu, a ne
  // slučajnost preglednika. Obrnuto (sw.js prije popravka): špil 0, „Could not load" → crveno.
  test('⛔ BUG-045: skinut predmet se otvori HLADNO bez mreže i bez HTTP-keša (paket načina učenja je u SW-kešu)', async ({ page, context }) => {
    await page.addInitScript(() => {
      try { localStorage.setItem('sokrat-cookie-consent', 'denied'); } catch (e) { /* private mode */ }
    });
    await page.goto('/index.html');
    await podKontrolomSW(page);
    await page.goto('/#/subject/' + PREDMET);
    await page.waitForFunction(() => !!window.SokratOffline);
    await cistUredaj(page);
    await page.reload();
    await page.waitForFunction(() => !!window.SokratOffline);
    await page.locator('#offlineControl .offline-btn').click();
    await expect(page.locator('#offlineControl .offline-row'))
      .toHaveAttribute('data-offline-state', 'ready', { timeout: 45000 });
    // „ready" od BUG-045 znači i zagrijan paket načina učenja — ali brana ne vjeruje riječi:
    // provjeri da je paket `study` STVARNO u SW-kešu prije nego ugasi mrežu.
    await expect.poll(async () => await page.evaluate(async () => {
      const imena = await caches.keys();
      const app = imena.find((k) => k.startsWith('sokrat-cache-'));
      if (!app) return 0;
      const ks = await (await caches.open(app)).keys();
      return ks.filter((k) => /\/js\/flashcards\.js\?/.test(k.url)).length;
    }), { message: 'paket načina učenja (js/flashcards.js) mora biti u SW-kešu poslije skidanja', timeout: 15000 }).toBe(1);
    const lekcija = await prvaLekcija(page, PREDMET);
    expect(lekcija).toBeTruthy();
    const hladna = await context.newPage();
    const cdp = await context.newCDPSession(hladna);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });   // iOS-ov izbačen HTTP-keš, namjerno
    await context.setOffline(true);
    try {
      await hladna.goto('/#/subject/' + PREDMET + '/' + lekcija, { waitUntil: 'commit' });
      await hladna.waitForFunction(() => window.AppState && AppState.nav.page === 'study', null, { timeout: 25000 });
      await hladna.waitForFunction((s) => typeof isSubjectContentLoaded === 'function' && isSubjectContentLoaded(s), PREDMET, { timeout: 20000 });
      await expect.poll(async () => await hladna.evaluate(() => {
        const b = document.querySelector('.study-nav-btn[data-section="flashcards"]');
        if (b) b.click();
        return window.AppState && AppState.cards && AppState.cards.deck ? AppState.cards.deck.length : 0;
      }), { message: 'špil skinutog predmeta mora imati kartice i pri hladnom otvaranju bez mreže', timeout: 20000 }).toBeGreaterThan(0);
    } finally {
      await context.setOffline(false);
      await cdp.detach().catch(() => {});
      await hladna.close();
    }
  });

  test('skinuto se poslužuje IZ KEŠA, bez ijednog mrežnog poziva (② ne troši tuđi promet)', async ({ page }) => {
    await page.goto('/index.html');
    await podKontrolomSW(page);

    await page.goto('/#/subject/' + PREDMET);
    await page.waitForFunction(() => !!window.SokratOffline);
    await cistUredaj(page);
    await page.reload();
    await page.waitForFunction(() => !!window.SokratOffline);

    await page.locator('#offlineControl .offline-btn').click();
    await expect(page.locator('#offlineControl .offline-row'))
      .toHaveAttribute('data-offline-state', 'ready', { timeout: 45000 });

    const plan = await page.evaluate((s) => window.SokratOffline.plan(s), PREDMET);
    expect(plan.length).toBeGreaterThan(0);

    // Točan `?v=` → cache-first BEZ mreže. Mjeri se ono što je stvarno otišlo van:
    // `requestfinished` puca i za odgovore koje je SW poslužio iz keša, pa se gleda
    // `response.fromServiceWorker()`.
    const izMreze = [];
    page.on('response', (res) => {
      const u = res.url();
      if (plan.some((p) => u.endsWith(p)) && !res.fromServiceWorker()) izMreze.push(u);
    });

    const lekcija = await prvaLekcija(page, PREDMET);
    await page.goto('/#/subject/' + PREDMET + '/' + lekcija);
    await page.waitForFunction(() => window.AppState && AppState.nav.page === 'study', null, { timeout: 25000 });
    await page.waitForTimeout(1000);

    expect(izMreze, 'skinuto gradivo ne smije ponovno ići na mrežu').toEqual([]);
  });
});
