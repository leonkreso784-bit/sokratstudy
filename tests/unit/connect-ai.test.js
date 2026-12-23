/* eslint-disable no-console */
// ===== „Spoji svoj AI" (F6 ②/5.1) — js/connect-ai.js, BEZ preglednika =====
// Pokreni: node tests/unit/connect-ai.test.js  (uključeno u `npm run test:unit`)
//
// ZAŠTO POSTOJI: gumb vodi korisnika da u SVOJ AI upiše adresu. Pogrešna adresa = konektor koji se
// ne spaja, a nijedna druga brana to ne vidi. Tvrdi se:
//   ① adresa: uz staging = funkcija `mcp` TOG projekta (isti put kao `index.ts`); bez overridea =
//     produkcija `www.sokratstudy.com/mcp` (K/10); pokvaren override = nema adrese → gumb onemogućen
//     (Studio) ili ga nema (Moji materijali)
//   ② aplikacije = točno Claude i ChatGPT (plan ②/5 ①; Gemini ne radi izvan SAD-a)
//   ③ prečac (ADR-026 ①): povezan AI → gumb ga otvara, „Spoji drugi AI" vodi na NEpovezanu
//   ④ ime iz DCR-a (tuđi tekst, ADR-038 ③) nikad ne ulazi u markup
//   ⑤ svaki tekst ima HR i EN u js/i18n.js

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const KORIJEN = path.join(__dirname, '..', '..');
const IZVOR = fs.readFileSync(path.join(KORIJEN, 'js', 'connect-ai.js'), 'utf8');
let pao = 0; let proslo = 0;
const test = async (ime, fn) => {
  try { await fn(); proslo++; console.log('  ✓ ' + ime); } catch (e) { pao++; console.log('  ✗ ' + ime + '\n      ' + e.message); }
};

const STAGING = { url: 'https://czljmvigkgiajzjxtndq.supabase.co', publishableKey: 'sb_publishable_x' };

/** Učitaj modul u svjež kontekst: `override` = ispitni šav iz auth.js, `veze` = odgovor listGrants. */
function ucitaj(override, veze) {
  const ctx = {
    console, URL, Date, Promise,
    _readSupabaseOverride: () => override,
    SokratAuth: { getClient: () => ({ auth: { oauth: { listGrants: async () => ({ data: veze || [], error: null }) } } }) },
    navigator: {}, document: { getElementById: () => null }
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(IZVOR, ctx);
  return ctx.SokratConnectAi;
}
const element = () => ({ innerHTML: 'staro', hidden: true, isConnected: true, onclick: null });
const tick = () => new Promise((r) => setTimeout(r, 0));

(async () => {
  console.log('\n=== Spoji svoj AI (F6 ②/5.1) ===\n');

  await test('① uz staging: adresa = <projekt>/functions/v1/mcp — isti put koji funkcija javlja kao svoj (index.ts)', () => {
    const C = ucitaj(STAGING);
    assert.strictEqual(C._adresaKonektora(STAGING), 'https://czljmvigkgiajzjxtndq.supabase.co/functions/v1/mcp');
    assert.strictEqual(C._adresaKonektora({ url: 'https://czljmvigkgiajzjxtndq.supabase.co/' }), 'https://czljmvigkgiajzjxtndq.supabase.co/functions/v1/mcp', 'kosa crta na kraju projekta udvostručila put');
    const index = fs.readFileSync(path.join(KORIJEN, 'supabase', 'functions', 'mcp', 'index.ts'), 'utf8');
    assert.ok(index.includes('`${SUPABASE_URL}/functions/v1/mcp`'), 'index.ts više ne javlja adresu na /functions/v1/mcp — gumb bi vodio krivo');
    assert.strictEqual(C.dostupno(), true);
  });

  await test('① produkcija (K/10): adresa = TOČNO kanonska `www.sokratstudy.com/mcp`, i nju funkcija oglašava kao resurs', () => {
    const C = ucitaj(null);
    assert.strictEqual(C._adresaKonektora(null), 'https://www.sokratstudy.com/mcp');
    assert.strictEqual(C.dostupno(), true);
    // Ista adresa mora biti i u brani funkcija (očekivani resurs na PROD-u) — inače bi gumb i
    // `MCP_RESOURCE_URL` mogli tiho otići svaki na svoju stranu.
    const brana = fs.readFileSync(path.join(KORIJEN, 'scripts', 'check-edge-functions.js'), 'utf8');
    assert.ok(/JE_PROD \? SITE \+ '\/mcp'/.test(brana) && brana.includes("const SITE = 'https://www.sokratstudy.com'"), 'check-edge-functions više ne očekuje www.sokratstudy.com/mcp');
  });

  await test('① javne upute (ai.html): ista adresa i isti koraci sučelja kao gumb', () => {
    // ai.html ponavlja korake iz `connectAi.*`; promijene li se adresa ili sučelje samo na jednom mjestu, upute lažu.
    const ai = fs.readFileSync(path.join(KORIJEN, 'ai.html'), 'utf8');
    const adrese = [...ai.matchAll(/<code data-ai-addr>([^<]*)<\/code>/g)].map((m) => m[1]);
    assert.deepStrictEqual(adrese, ['https://www.sokratstudy.com/mcp', 'https://www.sokratstudy.com/mcp'], 'adresa u ai.html (EN + HR)');
    assert.strictEqual(ucitaj(null)._adresaKonektora(null), adrese[0]);
    const i18n = fs.readFileSync(path.join(KORIJEN, 'js', 'i18n.js'), 'utf8');
    const [en, hr] = ai.split('<div class="jezik" lang="hr">');
    for (const izraz of ['Add custom connector', 'Settings → Apps → Advanced settings', 'Developer mode', 'Create app']) {
      assert.ok(i18n.includes(izraz), 'gumb više ne kaže „' + izraz + '"');
      assert.ok(en.includes(izraz) && hr.includes(izraz), 'ai.html ne kaže „' + izraz + '" u oba jezika');
    }
    assert.ok(/data-cai-guide href="ai\.html"/.test(IZVOR), 'prozor nema poveznicu na upute');
    // MREŽA 1/4: poveznica „Dodaj u Claude" u uputama je ISTA koju gradi gumb (u HTML-u je & zapisan kao &amp;)
    const poveznica = ucitaj(null)._APLIKACIJE.find((x) => x.id === 'claude').dodaj(adrese[0]).replace(/&/g, '&amp;');
    assert.ok(en.includes('href="' + poveznica + '"') && hr.includes('href="' + poveznica + '"'), 'ai.html nema istu poveznicu za Claude kao gumb, u oba jezika');
  });

  await test('① javne upute citiraju TOČNO poruku o isteku (`oauth.expired`), u svakom jeziku svoju', () => {
    const [en, hr] = fs.readFileSync(path.join(KORIJEN, 'ai.html'), 'utf8').split('<div class="jezik" lang="hr">');
    const i18n = fs.readFileSync(path.join(KORIJEN, 'js', 'i18n.js'), 'utf8');
    const m = i18n.match(/'oauth\.expired':\s*\{\s*en:\s*'([^']+)',\s*hr:\s*'([^']+)'/);
    assert.ok(m, 'oauth.expired nije nađen u rječniku');
    assert.ok(en.includes(m[1]), 'ai.html (EN) ne citira: ' + m[1]);
    assert.ok(hr.includes(m[2]), 'ai.html (HR) ne citira: ' + m[2]);
  });

  await test('natpis „Dodaj u Claude" je cijeli ključ s {ai}, a prvi korak citira ISTI natpis u sva četiri jezika', () => {
    const rjecnik = (f) => fs.readFileSync(path.join(KORIJEN, 'js', f), 'utf8');
    const en = rjecnik('i18n.js');
    const par = (k) => en.match(new RegExp("'connectAi\\." + k + "':\\s*\\{\\s*en:\\s*'([^']+)',\\s*hr:\\s*'([^']+)'"));
    const jedan = (f, k) => (rjecnik(f).match(new RegExp("'connectAi\\." + k + "':\\s*(?:'([^']*)'|\"([^\"]*)\")")) || []).slice(1).find(Boolean);
    const parovi = [[par('addTo')[1], par('claude1')[1]], [par('addTo')[2], par('claude1')[2]],
      [jedan('i18n-it.js', 'addTo'), jedan('i18n-it.js', 'claude1')], [jedan('i18n-de.js', 'addTo'), jedan('i18n-de.js', 'claude1')]];
    for (const [natpis, korak] of parovi) {
      assert.ok(natpis && natpis.includes('{ai}'), 'natpis bez {ai}: ' + natpis);
      assert.ok(korak.includes(natpis.replace('{ai}', 'Claude')), 'korak „' + korak + '" ne citira „' + natpis + '"');
    }
  });

  await test('① pokvaren override NEMA adrese: http i smeće ne prolaze', () => {
    assert.strictEqual(ucitaj(null)._adresaKonektora({ url: 'http://evil.example' }), null, 'http adresa prošla');
    assert.strictEqual(ucitaj(null)._adresaKonektora({ url: 'nije adresa' }), null);
  });

  await test('① ulaz bez konektora (pokvaren override): Studio = onemogućen gumb, Moji materijali = ništa (i sakriveno)', () => {
    const C = ucitaj({ url: 'http://evil.example' });
    const s = element(); C.ugradi(s, { bezKonektora: 'onemoguci' });
    assert.ok(/<button[^>]*disabled/.test(s.innerHTML) && !/data-cai-entry/.test(s.innerHTML), 'Studio: ' + s.innerHTML);
    assert.strictEqual(s.hidden, false);
    const m = element(); C.ugradi(m, { bezKonektora: 'sakrij' });
    assert.deepStrictEqual([m.innerHTML, m.hidden], ['', true]);
  });

  await test('② aplikacije = točno Claude i ChatGPT, poveznice su https konstante', () => {
    const C = ucitaj(STAGING);
    assert.deepStrictEqual([...C._APLIKACIJE.map((a) => a.id)], ['claude', 'chatgpt']);
    for (const a of C._APLIKACIJE) for (const u of [a.otvori, a.chat]) assert.ok(/^https:\/\/[a-z.]+\//.test(u), a.id + ': ' + u);
    const cl = C._APLIKACIJE.find((a) => a.id === 'claude');
    assert.ok(cl.otvori.endsWith('/customize/connectors'), 'Claude ne vodi na stranicu s konektorima');
    // MREŽA 1/4: poveznica koja sama upiše ime i adresu — adresa mora biti KODIRANA i točno ona koju dajemo za kopiranje
    assert.strictEqual(cl.dodaj('https://www.sokratstudy.com/mcp'),
      'https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Sokrat%20Study&connectorUrl=https%3A%2F%2Fwww.sokratstudy.com%2Fmcp');
    assert.strictEqual(new URL(cl.dodaj('https://x.supabase.co/functions/v1/mcp?a=1&b=2')).searchParams.get('connectorUrl'), 'https://x.supabase.co/functions/v1/mcp?a=1&b=2', 'adresa s & mora preživjeti kodiranje');
    assert.strictEqual(C._APLIKACIJE.find((a) => a.id === 'chatgpt').dodaj, undefined, 'ChatGPT nema takvu poveznicu — ne izmišljaj je');
  });

  await test('③ uz staging bez povezanog AI-ja: gumb otvara upute (data-cai-entry), vidljiv', async () => {
    const C = ucitaj(STAGING, []);
    const el = element(); C.ugradi(el, { bezKonektora: 'sakrij' });
    await tick();
    assert.ok(/data-cai-entry/.test(el.innerHTML) && !/<a /.test(el.innerHTML), el.innerHTML);
    assert.strictEqual(el.hidden, false);
    assert.strictEqual(typeof el.onclick, 'function');
  });

  await test('③ prečac: povezan Claude → gumb OTVARA Claude, „Spoji drugi AI" vodi na ChatGPT; povezan ChatGPT → obrnuto', async () => {
    let C = ucitaj(STAGING, [{ client: { id: 'c1', name: 'Claude' } }]);
    let el = element(); C.ugradi(el, {}); await tick();
    assert.ok(el.innerHTML.includes('href="https://claude.ai/new"'), el.innerHTML);
    assert.ok(el.innerHTML.includes('data-cai-other="chatgpt"'), el.innerHTML);
    C = ucitaj(STAGING, { grants: [{ client: { name: 'ChatGPT' } }] });   // i oblik { grants: [...] }
    el = element(); C.ugradi(el, {}); await tick();
    assert.ok(el.innerHTML.includes('href="https://chatgpt.com/"') && el.innerHTML.includes('data-cai-other="claude"'), el.innerHTML);
  });

  await test('④ ime iz DCR-a (tuđi tekst) nikad u markupu; nepoznata aplikacija = nije prečac', async () => {
    const zlo = '<img src=x onerror=alert(1)> Claude';
    const C = ucitaj(STAGING, [{ client: { name: zlo } }, { client: { name: 'Neki AI' } }]);
    assert.deepStrictEqual([...C._povezane([{ client: { name: 'Neki AI' } }])], []);
    const el = element(); C.ugradi(el, {}); await tick();
    assert.ok(!/onerror|<img|Neki AI/.test(el.innerHTML), 'tuđe ime u markupu: ' + el.innerHTML);
    assert.ok(el.innerHTML.includes('href="https://claude.ai/new"'), 'kontrola: „… Claude" je ipak prepoznat');
  });

  await test('⑥ (MREŽA 1/3) odjavljen → prvo prijava (bez koraka i adrese); prijavljen → koraci · 1/2: točna imena događaja', async () => {
    let user = null; const dogadaji = []; let authOtvoren = 0; let klik = null; let slusac = null;
    const spremiste = new Map();
    const modal = { addEventListener: (t, f) => { klik = f; }, setAttribute() {}, open() { this.o = true; }, close() { this.o = false; }, isOpen() { return !!this.o; }, querySelector: () => null, innerHTML: '' };
    let uDom = false;
    const ctx = {
      console, URL, Date, Promise, JSON, setTimeout,
      _readSupabaseOverride: () => null,
      SokratAuth: { getClient: () => ({}), getUser: () => user, openModal: () => { authOtvoren++; }, onChange: (f) => { slusac = f; } },
      SokratMetrika: { dogadaj: (i, p) => dogadaji.push([i, { ...p }]) },
      localStorage: { getItem: (k) => spremiste.get(k) || null, setItem: (k, v) => spremiste.set(k, v), removeItem: (k) => spremiste.delete(k) },
      navigator: {}, getSelection: () => null,
      document: { getElementById: (id) => (id === 'caiModal' && uDom ? modal : null), createElement: () => modal, body: { appendChild: () => { uDom = true; } } }
    };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(IZVOR, ctx);
    const meta = (sel) => ({ target: { closest: (s) => (s === sel ? { getAttribute: () => null } : null) } });

    ctx.SokratConnectAi.otvori(undefined, 'hero');
    assert.ok(/data-cai-signin/.test(modal.innerHTML) && !/cai__steps|data-cai-addr/.test(modal.innerHTML), 'odjavljen vidi korake: ' + modal.innerHTML);
    klik(meta('[data-cai-signin]'));
    assert.deepStrictEqual([authOtvoren, modal.isOpen()], [1, false]);
    user = { id: 'u' }; slusac(user); await tick(); await tick();
    assert.ok(modal.isOpen() && /cai__steps/.test(modal.innerHTML), 'prozor se nije vratio na korake');
    klik(meta('[data-cai-copy]')); klik(meta('.cai__open'));
    assert.deepStrictEqual(dogadaji, [
      ['ai_upute_otvorene', { odakle: 'hero', prijavljen: 0 }],
      ['ai_upute_otvorene', { odakle: 'hero', prijavljen: 1, ai: 'claude' }],
      ['ai_adresa_kopirana', { ai: 'claude' }],
      ['ai_otvoren', { ai: 'claude' }]
    ]);
    assert.strictEqual(spremiste.size, 0, 'oznaka nastavka ostala');
  });

  /** Modul nad lažnim DOM-om s prozorom prijave (`auth`) i vidljivošću kartice; `ctx.user` = prijava. */
  function uKartici({ otvorenAuth = false, vidljivost = 'visible', attr = {} } = {}) {
    const spremiste = new Map();
    const slusaci = () => {
      const m = new Map();
      return {
        addEventListener: (t, f) => { if (!m.has(t)) m.set(t, new Set()); m.get(t).add(f); },
        removeEventListener: (t, f) => { if (m.has(t)) m.get(t).delete(f); },
        javi: (t) => { for (const f of [...(m.get(t) || [])]) { if (t === 'sokrat-modal:close') m.get(t).delete(f); f({}); } }
      };
    };
    const auth = Object.assign(slusaci(), { otvoren: otvorenAuth, isOpen() { return this.otvoren; }, getAttribute: (k) => attr[k] || null });
    const modal = Object.assign(slusaci(), { innerHTML: '', setAttribute() {}, open() { this.o = true; }, close() { this.o = false; }, isOpen() { return !!this.o; } });
    let uDom = false;
    const document = Object.assign(slusaci(), {
      visibilityState: vidljivost,
      getElementById: (id) => (id === 'authModal' ? auth : (id === 'caiModal' && uDom ? modal : null)),
      createElement: () => modal, body: { appendChild: () => { uDom = true; } }
    });
    const ctx = {
      console, URL, Date, Promise, JSON, setTimeout, document, user: null,
      _readSupabaseOverride: () => null,
      localStorage: { getItem: (k) => spremiste.get(k) || null, setItem: (k, v) => spremiste.set(k, v), removeItem: (k) => spremiste.delete(k) },
      navigator: {}, getSelection: () => null
    };
    ctx.SokratAuth = { getClient: () => ({}), getUser: () => ctx.user, openModal: () => { auth.otvoren = true; } };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(IZVOR, ctx);
    const oznaka = () => spremiste.get('sokrat-cai-nastavi');
    const zapisi = (kada) => spremiste.set('sokrat-cai-nastavi', JSON.stringify({ kada: kada || Date.now(), odakle: 'hero', app: 'claude' }));
    return { C: ctx.SokratConnectAi, ctx, auth, modal, document, oznaka, zapisi };
  }

  await test('nastavak: otvoren prozor prijave → čeka `sokrat-modal:close`, tek tada otvara', async () => {
    const k = uKartici({ otvorenAuth: true });
    k.ctx.user = { id: 'u' }; k.zapisi(); k.C.nastavi(); await tick(); await tick();
    assert.deepStrictEqual([k.modal.isOpen(), !!k.oznaka()], [false, true], 'otvorio preko prozora prijave');
    k.auth.otvoren = false; k.auth.javi('sokrat-modal:close'); await tick(); await tick();
    assert.deepStrictEqual([k.modal.isOpen(), !!k.oznaka()], [true, false]);
  });

  await test('nastavak: skrivena kartica NE troši oznaku; kad postane vidljiva, otvara (jednom)', async () => {
    const k = uKartici({ vidljivost: 'hidden' });
    k.ctx.user = { id: 'u' }; k.zapisi(); k.C.nastavi(); k.C.nastavi(); await tick(); await tick();
    assert.deepStrictEqual([k.modal.isOpen(), !!k.oznaka()], [false, true], 'skrivena kartica potrošila oznaku');
    k.document.javi('visibilitychange'); await tick();   // još skrivena
    assert.strictEqual(k.modal.isOpen(), false);
    k.document.visibilityState = 'visible'; k.document.javi('visibilitychange'); await tick(); await tick();
    assert.deepStrictEqual([k.modal.isOpen(), !!k.oznaka()], [true, false]);
  });

  await test('nastavak: oznaku je u međuvremenu potrošila druga kartica → ništa; starija od 30 min → ništa i briše se', async () => {
    let k = uKartici({ vidljivost: 'hidden' });
    k.ctx.user = { id: 'u' }; k.zapisi(); k.C.nastavi(); await tick();
    k.ctx.localStorage.removeItem('sokrat-cai-nastavi');
    k.document.visibilityState = 'visible'; k.document.javi('visibilitychange'); await tick(); await tick();
    assert.strictEqual(k.modal.isOpen(), false);
    k = uKartici();
    k.ctx.user = { id: 'u' }; k.zapisi(Date.now() - 31 * 60 * 1000); k.C.nastavi(); await tick(); await tick();
    assert.deepStrictEqual([k.modal.isOpen(), k.oznaka()], [false, undefined]);
  });

  await test('odustajanje: prijava zatvorena bez prijave briše oznaku; poslan mail ili prijava je čuvaju; redirect (bez close) isto', async () => {
    const klikPrijava = (attr, user) => {
      const k = uKartici({ attr });
      let klik = null; k.modal.addEventListener = (t, f) => { klik = f; };
      k.C.otvori(undefined, 'hero');
      klik({ target: { closest: (s) => (s === '[data-cai-signin]' ? {} : null) } });
      assert.ok(k.oznaka(), 'klik na prijavu nije zapamtio nastavak (ili ga je redirect obrisao)');
      k.ctx.user = user || null; k.auth.otvoren = false; k.auth.javi('sokrat-modal:close');
      return !!k.oznaka();
    };
    assert.strictEqual(klikPrijava({}), false, 'odustao, a oznaka ostala');
    assert.strictEqual(klikPrijava({ 'data-ceka-mail': '1' }), true, 'registracija mailom izgubila nastavak');
    assert.strictEqual(klikPrijava({}, { id: 'u' }), true, 'prijavljenom obrisana oznaka prije nastavka');
  });

  await test('⑤ svaki ključ koji modul koristi ima HR i EN u js/i18n.js (i nijedan connectAi.* nije mrtav)', () => {
    const i18n = fs.readFileSync(path.join(KORIJEN, 'js', 'i18n.js'), 'utf8');
    const u = new Set([...IZVOR.matchAll(/'(connectAi\.[A-Za-z0-9]+)'/g)].map((m) => m[1]));
    assert.ok(u.size >= 15, 'premalo ključeva izvučeno iz modula: ' + u.size);
    const rjecnik = new Set();
    for (const m of i18n.matchAll(/'(connectAi\.[A-Za-z0-9]+)':\s*\{\s*en:\s*'[^']+',\s*hr:\s*'[^']+'(?:,\s*it:\s*(?:'[^']*'|"[^"]*"))?(?:,\s*de:\s*(?:'[^']*'|"[^"]*"))?\s*\}/g)) rjecnik.add(m[1]);
    assert.deepStrictEqual({ bez: [...u].filter((k) => !rjecnik.has(k)), mrtvi: [...rjecnik].filter((k) => !u.has(k)) }, { bez: [], mrtvi: [] });
  });

  await test('oba ulaza zovu ISTU funkciju (ADR-026: jedna radnja, dva ulaza) i modul stiže na oba mjesta', () => {
    const studio = fs.readFileSync(path.join(KORIJEN, 'js', 'studio.js'), 'utf8');
    const mm = fs.readFileSync(path.join(KORIJEN, 'js', 'my-materials.js'), 'utf8');
    assert.ok(/SokratConnectAi\.ugradi\(el, \{ bezKonektora: 'onemoguci', odakle: 'studio' \}\)/.test(studio), 'Studio ne zove ugradi');
    assert.ok(/SokratConnectAi\.ugradi\([^;]*bezKonektora: 'sakrij', odakle: 'polica'/.test(mm), 'Moji materijali ne zovu ugradi');
    assert.ok(!/studio\.aiBtn|disabled>' \+ esc\(t\('studio/.test(studio), 'stari onemogućeni gumb još stoji u Studiju');
    const editor = fs.readFileSync(path.join(KORIJEN, 'editor.html'), 'utf8');
    assert.ok(editor.indexOf('js/connect-ai.js') > 0 && editor.indexOf('js/connect-ai.js') < editor.indexOf('js/studio.js'), 'editor.html ne učita connect-ai.js prije studio.js');
    const loader = fs.readFileSync(path.join(KORIJEN, 'js', 'loader.js'), 'utf8');
    // Treći ulaz (hero naslovnice): delegat u navigation.js učitava paket `connect` = samo ovaj modul.
    assert.ok(/\n\s*connect: \['js\/connect-ai\.js'\]/.test(loader), 'nema paketa `connect` za hero');
    const nav = fs.readFileSync(path.join(KORIJEN, 'js', 'navigation.js'), 'utf8');
    assert.ok(/\[data-connect-ai\][\s\S]{0,300}SokratLoad\.paket\('connect'\)[\s\S]{0,120}SokratConnectAi\.otvori\(undefined, odakle\)/.test(nav), 'hero delegat ne otvara prozor kroz paket `connect`');
    const index = fs.readFileSync(path.join(KORIJEN, 'index.html'), 'utf8');
    assert.ok(/class="hero-ai" data-connect-ai/.test(index) && !/js\/connect-ai\.js/.test(index), 'hero: ulaz nedostaje ili je skripta zakucana u markup');
    for (const paket of ['materials', 'profile']) {
      const red = (loader.match(new RegExp('\\n\\s*' + paket + ": \\[([^\\]]*)\\]")) || [])[1] || '';
      assert.ok(red.indexOf('connect-ai.js') >= 0 && red.indexOf('connect-ai.js') < red.indexOf('my-materials.js'), paket + ': connect-ai.js nije prije my-materials.js');
    }
  });

  console.log('\n  ' + proslo + ' prošlo, ' + pao + ' palo\n');
  process.exit(pao ? 1 : 0);
})();
