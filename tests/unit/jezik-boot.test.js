/* eslint-disable no-console */
// ===== JEZIK SE ODLUČUJE PRIJE PRVOG CRTANJA (boot.js + i18n.js, BEZ PREGLEDNIKA) =====
// Pokreni: node tests/unit/jezik-boot.test.js  (uključeno u `npm run test:unit`)
//
// ZAŠTO POSTOJI (F3/1, Leon 16.09.: „oba jezika u stranici"): pravne stranice nose engleski
// i hrvatski blok, a CSS skriva onaj koji nije izabran po `<html data-ui-lang>`. Taj atribut
// MORA postojati prije nego se blokovi nacrtaju — da ga postavlja `i18n.js` (defer), korisnik
// s hrvatskim bi na svakom otvaranju Pravila privatnosti vidio bljesak engleskog teksta.
// Zato ga postavlja `boot.js` (jedina sinkrona skripta), a `i18n.js` pri prebacivanju zove
// ISTU funkciju — jedno mjesto koje zna kako se jezik primjenjuje na `<html>`.
//
// Ubiti se to da tiho na tri načina, i sva tri se ovdje love:
//   ① boot prestane čitati spremljeni jezik → HR korisnik dobiva EN do defer-skripte (bljesak)
//   ② `setUiLang` postavi `lang`, ali ne i `data-ui-lang` → prekidač promijeni sučelje, a
//      tijelo pravne stranice ostane na starom jeziku
//   ③ boot piše atribute i kad se ništa ne mijenja → badava preračun stila na svakom učitavanju
//      (i lažna „promjena" u testu bljeska teme koji broji stvarne promjene)

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const KORIJEN = path.join(__dirname, '..', '..');
const BOOT = fs.readFileSync(path.join(KORIJEN, 'js', 'boot.js'), 'utf8');
const I18N = fs.readFileSync(path.join(KORIJEN, 'js', 'i18n.js'), 'utf8');

let pao = 0;
const tvrdi = (uvjet, ime, detalj) => {
    if (uvjet) console.log('  ✅ ' + ime);
    else { pao++; console.log('  ❌ ' + ime + (detalj !== undefined ? '  → ' + JSON.stringify(detalj) : '')); }
};

/* Lažni svijet: `<html lang="en" data-theme="academic">` kao na svakoj stranici. */
function svijet(o) {
    const store = Object.assign({}, o.spremljeno || {});
    const attrs = { lang: o.lang || 'en', 'data-theme': 'academic' };
    // Stranice iz `build-seo-pages.js` nose `data-lang-fixed` — jezik SADRŽAJA, ne sučelja.
    if (o.langFiksan) attrs['data-lang-fixed'] = '';
    const zapisi = [];
    const html = {
        getAttribute: (k) => (k in attrs ? attrs[k] : null),
        hasAttribute: (k) => k in attrs,
        setAttribute: (k, v) => { attrs[k] = String(v); zapisi.push(k); },
        style: {},
    };
    const document = {
        documentElement: html,
        readyState: 'complete',
        body: { classList: { remove() {} } },
        querySelectorAll: () => [],
        getElementById: () => null,
        addEventListener: () => {},
    };
    const baci = () => { throw new Error('SecurityError'); };
    const localStorage = o.storageBaca
        ? { getItem: baci, setItem: baci, removeItem: baci }
        : {
            getItem: (k) => (k in store ? store[k] : null),
            setItem: (k, v) => { store[k] = String(v); },
            removeItem: (k) => { delete store[k]; },
        };
    const ctx = { document, localStorage, location: { hash: '', search: '' }, console, matchMedia: () => ({ matches: false }) };
    // Jezik uređaja (F3/2 cigla 3). Bez `o.uredjaj` navigatora NEMA — stari sandbox mora ostati engleski.
    if (o.uredjaj) ctx.navigator = { language: o.uredjaj[0], languages: o.uredjaj.slice() };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(BOOT, ctx, { filename: 'boot.js' });
    const poslijeBoota = zapisi.slice();
    // Probni ključevi (bez „it" / s praznim „it") ubacuju se u rječnik SAMO u sandboxu: pravi ključevi
    // dobiju „it" s prijevodom, pa se pad na engleski ne bi imalo na čemu mjeriti.
    const PROBNI = "'probni.bezIt': { en: 'English only', hr: 'Samo hrvatski' },\n"
        + "    'probni.praznoIt': { en: 'Fallback', hr: 'Rezerva', it: '' },\n    ";
    if (o.i18n) vm.runInContext(I18N.replace('const DICT = {', 'const DICT = {\n    ' + PROBNI), ctx, { filename: 'i18n.js' });
    return { ctx, store, attrs, zapisi, poslijeBoota };
}

console.log('\n=== jezik prije prvog crtanja (boot.js + i18n.js u sandboxu) ===\n');

{
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'hr' } });
    tvrdi(s.attrs['data-ui-lang'] === 'hr', '① spremljen hrvatski → boot postavi data-ui-lang="hr"', s.attrs);
    tvrdi(s.attrs.lang === 'hr', '① … i <html lang="hr"> (čitač ekrana, WCAG 3.1.1)', s.attrs.lang);
}
{
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'en' } });
    tvrdi(s.attrs.lang === 'en' && !('data-ui-lang' in s.attrs), 'spremljen engleski → engleski', s.attrs);
    tvrdi(s.poslijeBoota.filter((k) => k === 'lang' || k === 'data-ui-lang').length === 0,
        '③ engleski iz markupa se NE prepisuje istom vrijednošću', s.poslijeBoota);
}
{
    const s = svijet({ spremljeno: {} });
    tvrdi(s.attrs.lang === 'en' && !('data-ui-lang' in s.attrs), 'bez izbora → engleski, bez zapisa', s.attrs);
}
{
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'fr' } });
    tvrdi(s.attrs.lang === 'en' && !('data-ui-lang' in s.attrs), 'nepoznat jezik („fr") → odbačen, engleski', s.attrs);
}
{
    let ok = true, s = null;
    try { s = svijet({ storageBaca: true }); } catch (e) { ok = false; }
    tvrdi(ok && s.attrs.lang === 'en', 'privatni način (localStorage baca) → engleski, bez pada');
}
{
    const s = svijet({ spremljeno: {} });
    tvrdi(typeof s.ctx.__sokratPrimijeniJezik === 'function', 'boot izlaže window.__sokratPrimijeniJezik');
}

/* ⑤ `data-lang-fixed` — generirane stranice predmeta (`scripts/build-seo-pages.js`).
   Dokument je CIJEL na jeziku svog programa i nema para na drugom jeziku, pa `lang`
   ondje opisuje SADRŽAJ. Prebacivanje sučelja ga ne smije pregaziti — inače čitač
   ekrana hrvatsku skriptu izgovara engleskim glasom (WCAG 3.1.1).
   Obrnuta provjera: bez `if (!fiksan …)` u `boot.js` prva tvrdnja pada. */
console.log('\n--- ⑤ data-lang-fixed: sadržaj nadjača sučelje ---\n');
{
    const s = svijet({ lang: 'hr', langFiksan: true, spremljeno: { 'sokrat-ui-lang': 'en' } });
    tvrdi(s.attrs.lang === 'hr', '⑤ hrvatska stranica predmeta + englesko sučelje → lang OSTAJE hr', s.attrs.lang);
}
{
    const s = svijet({ lang: 'en', langFiksan: true, spremljeno: { 'sokrat-ui-lang': 'hr' } });
    tvrdi(s.attrs.lang === 'en', '⑤ engleska stranica + hrvatsko sučelje → lang ostaje en', s.attrs.lang);
    tvrdi(s.attrs['data-ui-lang'] === 'hr',
        '⑤ … a data-ui-lang se I DALJE postavlja (cookie-traka, podnožje)', s.attrs);
}
{
    // Bez atributa se ništa ne mijenja: aplikacija i pravne stranice rade kao dosad.
    const s = svijet({ lang: 'en', spremljeno: { 'sokrat-ui-lang': 'hr' } });
    tvrdi(s.attrs.lang === 'hr', '⑤ bez data-lang-fixed → staro ponašanje (lang prati sučelje)', s.attrs.lang);
}
{
    // ② prekidač: i18n.js mora ići kroz boot-funkciju, inače tijelo pravne stranice ne prati prekidač
    const s = svijet({ spremljeno: {}, i18n: true });
    s.ctx.setUiLang('hr');
    tvrdi(s.attrs['data-ui-lang'] === 'hr' && s.attrs.lang === 'hr', '② setUiLang("hr") → data-ui-lang i lang = hr', s.attrs);
    tvrdi(s.store['sokrat-ui-lang'] === 'hr', '② … i izbor je zapamćen', s.store);
    s.ctx.setUiLang('en');
    tvrdi(s.attrs['data-ui-lang'] === 'en' && s.attrs.lang === 'en', '② natrag na „en" → oba atributa en', s.attrs);
}

// ④ JEZIK PRATI UREĐAJ (F3/2 cigla 3, Leon 16.09.): bez izbora presuđuje PRVI jezik uređaja, i to
// SAMO hrvatski otvara hrvatsko sučelje (*„nemamo veze sa srpskim niti crnogorskim niti bosanskim,
// eng i hrvatski su jednako bitni"*). Izbor uvijek pobjeđuje, a jezik uređaja se NE pamti kao izbor.
console.log('\n--- ④ jezik uređaja ---\n');
for (const [uredjaj, ocekivano] of [
    [['hr-HR'], 'hr'], [['hr'], 'hr'], [['HR-hr'], 'hr'],
    [['en-US'], 'en'], [['fr-FR'], 'en'],
    [['sr-RS'], 'en'], [['bs-BA'], 'en'], [['cnr-ME'], 'en'], [['sr-Latn-RS'], 'en'],
    [['hrv'], 'en'],                         // nije BCP 47 oznaka hrvatskog — ne nagađa se
    [['en-US', 'hr-HR'], 'en'],              // hrvatski kao DRUGI jezik nije jezik uređaja
]) {
    const s = svijet({ spremljeno: {}, uredjaj });
    tvrdi(s.attrs.lang === ocekivano && (s.attrs['data-ui-lang'] || 'en') === ocekivano,
        `④ bez izbora, uređaj ${JSON.stringify(uredjaj)} → ${ocekivano}`, s.attrs);
}
{
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'en' }, uredjaj: ['hr-HR'] });
    tvrdi(s.attrs.lang === 'en', '④ izbor „en" pobjeđuje hrvatski uređaj', s.attrs);
}
{
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'hr' }, uredjaj: ['en-US'] });
    tvrdi(s.attrs.lang === 'hr', '④ izbor „hr" pobjeđuje engleski uređaj', s.attrs);
}
{
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'fr' }, uredjaj: ['hr-HR'] });
    tvrdi(s.attrs.lang === 'hr', '④ nevaljan zapis („fr") nije izbor → presuđuje uređaj', s.attrs);
}
{
    const s = svijet({ storageBaca: true, uredjaj: ['hr-HR'] });
    tvrdi(s.attrs.lang === 'hr', '④ privatni način (localStorage baca) → i dalje uređaj', s.attrs);
}
{
    const s = svijet({ spremljeno: {}, uredjaj: ['hr-HR'], i18n: true });
    tvrdi(s.ctx.getUiLang() === 'hr', '④ i18n.js počinje istim jezikom kao boot (hrvatski uređaj)', s.ctx.getUiLang());
    tvrdi(!('sokrat-ui-lang' in s.store), '④ … a jezik uređaja se NE zapisuje kao izbor', s.store);
    s.ctx.toggleUiLang();
    tvrdi(s.store['sokrat-ui-lang'] === 'en' && s.attrs.lang === 'en', '④ prekidač → „en" zapamćen kao izbor', s.store);
}
{
    const s = svijet({ spremljeno: {}, uredjaj: ['sr-RS'], i18n: true });
    tvrdi(s.ctx.getUiLang() === 'en', '④ i18n.js: srpski uređaj → engleski', s.ctx.getUiLang());
}
{
    const s = svijet({ spremljeno: {} });
    tvrdi(typeof s.ctx.__sokratJezikUredjaja === 'function', '④ boot izlaže window.__sokratJezikUredjaja (jedno mjesto)');
}

console.log('\n--- ⑤ više jezika sučelja (issue #65) ---\n');
{
    // popis šifri u boot.js i i18n.js je isti (dvije kopije, jedna istina — ovo ih veže)
    const boot = /var JEZICI = \[([^\]]*)\]/.exec(BOOT)[1].match(/'(\w+)'/g).map((x) => x.replace(/'/g, '')).sort();
    const i18n = /code: '(\w+)'/g;
    const kodovi = []; let m;
    while ((m = i18n.exec(I18N)) !== null) kodovi.push(m[1]);
    tvrdi(JSON.stringify(boot) === JSON.stringify(kodovi.slice().sort()), '⑤ boot.js JEZICI = LANGS u i18n.js', { boot, kodovi });
}
{
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'it' }, i18n: true });
    tvrdi(s.attrs.lang === 'en' && s.attrs['data-ui-lang'] === 'it', '⑤ spremljen „it", paket još nije stigao → lang=en (tekst je engleski, WCAG 3.1.1), data-ui-lang=it', s.attrs);
    vm.runInContext(fs.readFileSync(path.join(KORIJEN, 'js', 'i18n-it.js'), 'utf8'), s.ctx, { filename: 'i18n-it.js' });
    tvrdi(s.attrs.lang === 'it' && s.attrs['data-ui-lang'] === 'it', '⑤ paket stigao → lang=it', s.attrs);
    tvrdi(s.ctx.getUiLang() === 'it', '⑤ getUiLang() = it');
    tvrdi(s.ctx.t('topbar.langCode') === 'IT', '⑤ oznaka u gumbu = IT');
    tvrdi(s.ctx.t('probni.bezIt') === 'English only', '⑤ ključ bez „it" pada na engleski, nikad prazan', s.ctx.t('probni.bezIt'));
    tvrdi(s.ctx.t('probni.praznoIt') === 'Fallback', '⑤ prazan „it" se računa kao da fali (engleski)', s.ctx.t('probni.praznoIt'));
    s.ctx.setUiLang('hr');
    tvrdi(s.ctx.getUiLang() === 'hr' && s.store['sokrat-ui-lang'] === 'hr', '⑤ setUiLang("hr") radi iz „it"');
    s.ctx.setUiLang('xx');
    tvrdi(s.ctx.getUiLang() === 'hr', '⑤ nepoznata šifra se ignorira (jezik ostaje hr)', s.ctx.getUiLang());
    tvrdi(s.ctx.getUiLangs().join() === 'hr,en,it,de', '⑤ popis jezika hr,en,it,de', s.ctx.getUiLangs());
}
{
    // ADR-050 (Leon, 2026-12-17): it/de se NIKAD ne biraju po uređaju — uređaj bez izbora dobiva engleski.
    for (const uredjaj of [['it-IT'], ['de-AT'], ['de'], ['it'], ['en-US', 'it-IT'], ['en-US', 'de-DE']]) {
        const s = svijet({ spremljeno: {}, uredjaj });
        tvrdi(s.attrs.lang === 'en' && !('data-ui-lang' in s.attrs),
            `⑤ bez izbora, uređaj ${JSON.stringify(uredjaj)} → engleski (it/de samo na izričit izbor)`, s.attrs);
    }
    const s = svijet({ spremljeno: {}, uredjaj: ['de-DE'], i18n: true });
    tvrdi(s.ctx.getUiLang() === 'en', '⑤ i18n.js: njemački uređaj bez izbora → en', s.ctx.getUiLang());
    const s2 = svijet({ spremljeno: { 'sokrat-ui-lang': 'it' }, uredjaj: ['en-US'] });
    tvrdi(s2.attrs.lang === 'en' && s2.attrs['data-ui-lang'] === 'it', '⑤ SPREMLJEN it vrijedi i na engleskom uređaju (boot: lang=en do paketa)', s2.attrs);
    const s3 = svijet({ spremljeno: { 'sokrat-ui-lang': 'de' }, uredjaj: ['hr-HR'] });
    tvrdi(s3.attrs.lang === 'en' && s3.attrs['data-ui-lang'] === 'de', '⑤ SPREMLJEN de pobjeđuje hrvatski uređaj (data-ui-lang=de, lang=en do paketa)', s3.attrs);
}
{
    // prazan „it" nikad ne smije izaći na ekran: t() preskače prazan niz
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'it' }, i18n: true });
    tvrdi(s.ctx.t('nav.home') !== '' && s.ctx.t('nav.quiz') !== '', '⑤ t() ne vraća prazno za „it"');
    s.ctx.setUiLang('hr');
    tvrdi(s.ctx.t('probni.bezIt') === 'Samo hrvatski', '⑤ hr i dalje vraća svoj prijevod');
}

console.log('\n--- ⑥ lijeni paketi jezika (ADR-050) ---\n');
const PAKET = { it: fs.readFileSync(path.join(KORIJEN, 'js', 'i18n-it.js'), 'utf8'), de: fs.readFileSync(path.join(KORIJEN, 'js', 'i18n-de.js'), 'utf8') };
{
    // jezgra NE nosi prijevode it/de (osim oznake u gumbu) — to je cijela poanta lazy-loada
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'it' }, i18n: true });
    tvrdi(s.ctx.t('door.study.t') === 'Start studying', '⑥ prije paketa „it" pada na engleski', s.ctx.t('door.study.t'));
    vm.runInContext(PAKET.it, s.ctx, { filename: 'i18n-it.js' });
    tvrdi(s.ctx.t('door.study.t') === 'Inizia a studiare', '⑥ poslije paketa „it" je talijanski', s.ctx.t('door.study.t'));
    s.ctx.setUiLang('en');
    tvrdi(s.ctx.t('door.study.t') === 'Start studying', '⑥ paket ne mijenja en');
    s.ctx.setUiLang('de');
    tvrdi(s.ctx.t('door.study.t') === 'Start studying', '⑥ „de" bez svog paketa → engleski (talijanski ne curi)');
    vm.runInContext(PAKET.de, s.ctx, { filename: 'i18n-de.js' });
    tvrdi(s.ctx.t('door.study.t') === 'Jetzt lernen', '⑥ poslije paketa „de" je njemački', s.ctx.t('door.study.t'));
}
{
    // paket koji stigne dok je aktivan taj jezik ponovno prevodi stranicu
    let prevoda = 0;
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'it' } });
    s.ctx.document.querySelectorAll = () => { prevoda++; return []; };
    vm.runInContext(I18N, s.ctx, { filename: 'i18n.js' });
    const prije = prevoda;
    vm.runInContext(PAKET.it, s.ctx, { filename: 'i18n-it.js' });
    tvrdi(prevoda > prije, '⑥ paket koji stigne za aktivan jezik zove applyTranslations', { prije, poslije: prevoda });
    // nepoznat ključ i tuđi jezik se ignoriraju, ne ruše
    let ok = true;
    try {
        s.ctx.SokratI18nPaket('it', { 'nema.takvog.kljuca': 'x' });
        s.ctx.SokratI18nPaket('hr', { 'nav.home': 'PREGAZENO' });
        s.ctx.SokratI18nPaket('fr', { 'nav.home': 'x' });
    } catch (e) { ok = false; }
    s.ctx.setUiLang('hr');
    tvrdi(ok && s.ctx.t('nav.home') !== 'PREGAZENO' && s.ctx.t('nema.takvog.kljuca') === 'nema.takvog.kljuca', '⑥ nepoznat ključ / „hr" / „fr" paket se ignoriraju');
}
{
    // dinamično učitavanje: lažni DOM bilježi ubačene <script>
    const ubaceno = [];
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'it' } });
    const sluh = [];
    s.ctx.document.createElement = () => { const el = { addEventListener: (n, f) => sluh.push([n, f]), remove() {} }; return el; };
    s.ctx.document.head = { appendChild: (el) => ubaceno.push(el) };
    s.ctx.document.currentScript = { src: 'https://x.test/js/i18n.js?v=123' };
    vm.runInContext(I18N, s.ctx, { filename: 'i18n.js' });
    tvrdi(ubaceno.length === 1 && ubaceno[0].src === 'https://x.test/js/i18n-it.js?v=123',
        '⑥ spremljen „it" → paket kreće odmah, s istim ?v= tokenom', ubaceno.map((e) => e.src));
    s.ctx.setUiLang('it', false);
    tvrdi(ubaceno.length === 1, '⑥ drugi poziv za isti jezik ne skida ponovno');
    s.ctx.setUiLang('hr');
    tvrdi(ubaceno.length === 1, '⑥ hr i en nikad ne pokreću paket');
    // pad (offline): jedan pokušaj, nikad petlja; izbor ostaje; izričit klik smije ponoviti
    sluh.filter(([n]) => n === 'error').forEach(([, f]) => f());
    s.ctx.setUiLang('it', false);
    tvrdi(ubaceno.length === 1, '⑥ nakon pada automatska primjena NE ponavlja pokušaj (nema petlje)');
    s.ctx.setUiLang('en', true);
    s.ctx.setUiLang('it', true);
    tvrdi(ubaceno.length === 2 && s.store['sokrat-ui-lang'] === 'it', '⑥ izričit klik poslije pada smije ponoviti; izbor ostaje spremljen', { n: ubaceno.length, izbor: s.store });
    tvrdi(s.ctx.t('door.study.t') === 'Start studying', '⑥ bez paketa sučelje ostaje engleski (bez rušenja)');
}
{
    // hr korisnik i engleski posjetitelj ne dobivaju NIJEDAN paket
    for (const spremljeno of [{}, { 'sokrat-ui-lang': 'hr' }, { 'sokrat-ui-lang': 'en' }]) {
        const ubaceno = [];
        const s = svijet({ spremljeno, uredjaj: ['de-DE'] });
        s.ctx.document.createElement = () => ({ addEventListener() {}, remove() {} });
        s.ctx.document.head = { appendChild: (el) => ubaceno.push(el) };
        vm.runInContext(I18N, s.ctx, { filename: 'i18n.js' });
        tvrdi(ubaceno.length === 0, '⑥ bez izbora it/de (' + JSON.stringify(spremljeno) + ') nijedan paket se ne dira');
    }
}

{
    // `sokrat:lang`: okine se pri postavljanju jezika i kad paket stigne
    const s = svijet({ spremljeno: { 'sokrat-ui-lang': 'it' } });
    const javljeno = [];
    s.ctx.CustomEvent = function (n, o) { this.type = n; this.detail = o && o.detail; };
    s.ctx.document.dispatchEvent = (e) => javljeno.push(e.type + ':' + e.detail.lang);
    vm.runInContext(I18N, s.ctx, { filename: 'i18n.js' });
    vm.runInContext(PAKET.it, s.ctx, { filename: 'i18n-it.js' });
    tvrdi(javljeno.includes('sokrat:lang:it') && javljeno.length >= 2, '⑥ događaj sokrat:lang pri postavljanju i kad paket stigne', javljeno);
}
if (pao) { console.log('\n❌ ' + pao + ' pad(ova)\n'); process.exit(1); }
console.log('\n✅ sve prolazi\n');
