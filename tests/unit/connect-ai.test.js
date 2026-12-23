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
    const modal = { addEventListener: (t, f) => { klik = f; }, setAttribute() {}, open() { this.o = true; }, close() { this.o = false; }, isOpen() { return !!this.o; }, innerHTML: '' };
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
    assert.ok(/\[data-connect-ai\][\s\S]{0,300}SokratLoad\.paket\('connect'\)[\s\S]{0,120}SokratConnectAi\.otvori\(undefined, 'hero'\)/.test(nav), 'hero delegat ne otvara prozor kroz paket `connect`');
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
