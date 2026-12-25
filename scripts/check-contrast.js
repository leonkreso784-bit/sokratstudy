#!/usr/bin/env node
/**
 * check-contrast.js — WCAG i hue-odvojenost za SVAKU temu  (cigla C2)
 *
 * ZAŠTO POSTOJI: s jednom paletom kontrast se da provjeriti rukom — i tako je i
 * bilo, jednokratnom skriptom. S četiri teme to je 4 × (3 plohe × ~10 boja) i
 * provjera okom prestaje biti provjera. Svaka nova tema ili jedna „samo malo
 * svjetlija" vrijednost tiho obori AA na plohi koju nitko nije pogledao.
 *
 * ŠTO PROVJERAVA, po temi:
 *   1. TEKST na plohama — ink-0/1/2 i `-ink` varijante statusa ≥ 4.5:1
 *   2. UI/ISPUNE — brand-400/600 i pune boje statusa ≥ 3.0:1
 *   3. TEKST NA GUMBU — on-brand vs brand-500 ≥ 4.5:1
 *      (povod: mentol + bijelo = 2.04. Stari indigo je podnosio bijelo, nove palete
 *      ne; u svijetlim temama je obrnuto. Zato je `on-brand` token, ne navika.)
 *   4. HUE-ODVOJENOST „točno" od marke ≥ 25°
 *      (povod: kad je marka bila mentol-zelena, zelena za točan odgovor stapala se
 *      s gumbima. U alatu za učenje je „točno/netočno" najvažniji signal na ekranu.)
 *
 * IZVOR ISTINE JE `css/tokens.css` — skripta ga PARSIRA, ne drži vlastitu kopiju
 * vrijednosti. Kopija bi se razišla, a onda bi gate čuvao paletu koje nema.
 */

'use strict';
const fs = require('fs');
const path = require('path');

const { TOKENS, bezKomentara, temeIzTokena } = require('./teme');

const TEXT_MIN = 4.5;   // WCAG AA, normalan tekst
const UI_MIN = 3.0;     // WCAG AA, veliki tekst / granice komponenti
const HUE_MIN = 25;     // naše pravilo, ne WCAG — v. gore

// ── boja ────────────────────────────────────────────────────────────────────
function parseHex(v) {
  const m = String(v).trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
/**
 * Kao `parseHex`, ali razumije i `rgb(R G B / A)` — oblik u kojem `--color-mark`
 * živi u temama `chalk` i `mint`. Vraća `{ rgb, a }`; alfa 1 kad je nema.
 *
 * ⚠️ Postoji jer je `parseHex` na taj oblik vraćao `null`, a pozivatelj je `null`
 * tumačio kao „preskoči" — pa je token tiho ispao iz mjerenja u baš onim temama
 * gdje je proziran. Prazan rezultat koji znači „ne mogu pročitati" ne smije se
 * čitati kao „nema što mjeriti".
 */
function parseColor(v) {
  const s = String(v == null ? '' : v).trim();
  const hex = parseHex(s);
  if (hex) return { rgb: hex, a: 1 };
  const m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[/,]\s*([\d.]+%?)\s*)?\)$/i);
  if (!m) return null;
  let a = m[4] == null ? 1 : (String(m[4]).endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]));
  if (!isFinite(a)) a = 1;
  return { rgb: [+m[1], +m[2], +m[3]].map((n) => Math.max(0, Math.min(255, Math.round(n)))), a: Math.max(0, Math.min(1, a)) };
}

const lin = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
function ratio(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function hue([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d === 0) return null;
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = Math.round(h * 60);
  return h < 0 ? h + 360 : h;
}
function hueGap(a, b) {
  const ha = hue(a), hb = hue(b);
  if (ha == null || hb == null) return 360;
  const d = Math.abs(ha - hb);
  return Math.min(d, 360 - d);
}

// ── parsiranje tokens.css ───────────────────────────────────────────────────
/** Vrati mapu `--ime` → vrijednost iz jednog CSS bloka (bez komentara). */
function varsIn(block) {
  const out = {};
  const clean = block.replace(/\/\*[\s\S]*?\*\//g, '');
  const re = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let m;
  while ((m = re.exec(clean)) !== null) out[m[1]] = m[2].trim();
  return out;
}
/** Izvuci tijelo prvog bloka koji počinje na `header` (broji vitičaste zagrade). */
function blockAfter(css, headerRe) {
  const m = headerRe.exec(css);
  if (!m) return null;
  let i = css.indexOf('{', m.index);
  if (i < 0) return null;
  let depth = 0;
  for (let j = i; j < css.length; j++) {
    if (css[j] === '{') depth++;
    else if (css[j] === '}') { depth--; if (depth === 0) return css.slice(i + 1, j); }
  }
  return null;
}

const css = fs.readFileSync(TOKENS, 'utf8');
const base = varsIn(blockAfter(css, /@theme\s+static\s*\{/) || '');

const themes = { '(zadana)': base };
// Imena tema daje JEDAN čitatelj (`scripts/teme.js`, F1/4); ovdje se za svako ime izvuče
// njegov blok — iz CSS-a BEZ komentara, da primjer bloka u komentaru ne postane tema.
// Do F1/4 je regex stajao ovdje kao kopija: ova brana je bila jedina koja je teme čitala,
// a živa i a11y brana nosile su svoje zakucane nizove (v. zaglavlje teme.js).
const cssBezKomentara = bezKomentara(css);
for (const ime of temeIzTokena(css)) {
  const body = blockAfter(cssBezKomentara, new RegExp(':root\\[data-theme="' + ime + '"\\]\\s*\\{'));
  themes[ime] = Object.assign({}, base, varsIn(body || ''));
}

// ── provjere ────────────────────────────────────────────────────────────────
const SURFACES = ['--color-surface-0', '--color-surface-1', '--color-surface-2'];
const AS_TEXT = ['--color-ink-0', '--color-ink-1', '--color-ink-2', '--color-brand-500', '--color-brand-ink',
                 '--color-ok', '--color-warn-ink', '--color-danger-ink',
                 /* TINTE AUTORA (`.lb-color-*` u gradivu, 8 nijansi iz trake editora).
                    Ušle su 2026-08-31 jer ih dotad NIJEDNA brana nije vidjela: `check:palette`
                    prepoznaje fatalno samo kad su boja i pozadina u ISTOM pravilu, a ove nemaju
                    vlastitu pozadinu — nasljeđuju plohu. Slijepa točka je time bila najčešći
                    slučaj koji postoji: obojen tekst. Mjereno prije popravka: 1.47–2.98 na
                    svijetlim temama, dakle nevidljivo, a `palette-breakdown` ih je svrstavao u
                    „stara = čitljivo". Sada ih ovdje ima 8 × 3 plohe × 4 teme = 96 provjera. */
                 '--color-ink-red', '--color-ink-amber', '--color-ink-green', '--color-ink-cyan',
                 '--color-ink-blue', '--color-ink-indigo', '--color-ink-violet', '--color-ink-pink'];
/* ⚠️ `--color-line` NAMJERNO NIJE OVDJE, `--color-line-strong` jest.
   Prva verzija ovog gatea mjerila je `--color-line` na 3:1 i oborila sve četiri teme.
   Provjera je bila kriva, ne palete: WCAG 1.4.11 traži 3:1 za granice KOJE SU NUŽNE
   da se komponenta prepozna — ukrasni razdjelnik između dvije plohe je izuzet, i
   svaki ozbiljan dizajn-sustav ga drži na ~1.2–1.5:1. Da smo „popravili" vrijednost,
   svaka hairline crta postala bi tvrda pruga.
   Nalaz je ipak bio koristan: razdjelnik i RUB KONTROLE (polje, gumb) dijelili su
   jedan token, a trebaju različite pragove. Zato `--color-line-strong` postoji. */
const AS_UI = ['--color-brand-400', '--color-brand-600', '--color-line-strong',
               '--color-ok-strong', '--color-warn', '--color-danger'];

// Postoci se čitaju iz css/profile.css, da pravilo i brana ne mogu otići svaki na svoju stranu.
const DANGER_MIX = [...bezKomentara(fs.readFileSync(path.resolve(__dirname, '..', 'css', 'profile.css'), 'utf8'))
  .matchAll(/\.profile-danger-btn(?:--hard)?(?::hover)?\s*\{[^}]*?background:\s*color-mix\(in srgb, var\(--color-danger\) (\d+)%, transparent\)/g)]
  .map((m) => +m[1]);
if (DANGER_MIX.length < 4) {
  console.log('❌ check:contrast: u css/profile.css očekujem 4 plohe .profile-danger-btn, našao ' + DANGER_MIX.length);
  process.exit(1);
}

console.log('\n=== check:contrast — WCAG po temi ===');
console.log(`    tekst ≥ ${TEXT_MIN} · UI/ispune ≥ ${UI_MIN} · hue „točno" vs marka ≥ ${HUE_MIN}°\n`);

let fails = 0;
let checks = 0;

for (const [name, t] of Object.entries(themes)) {
  const problems = [];

  const grounds = SURFACES.map((s) => [s, parseHex(t[s])]).filter(([, v]) => v);

  function sweep(list, min, kind) {
    for (const key of list) {
      const fg = parseHex(t[key]);
      if (!fg) continue;                       // rgba/alpha (npr. --color-mark) — ne mjeri se ovako
      for (const [gname, gv] of grounds) {
        checks++;
        const r = ratio(fg, gv);
        if (r < min) {
          problems.push(`${key} na ${gname}: ${r.toFixed(2)} < ${min}  (${kind})`);
        }
      }
    }
  }
  sweep(AS_TEXT, TEXT_MIN, 'tekst');
  sweep(AS_UI, UI_MIN, 'UI/ispuna');

  // ── TEKST NA MARKERU (`--color-mark`) ─────────────────────────────────────
  //
  // ⚠️ OVAJ TOKEN NIJE BIO MJEREN NI U JEDNOJ TEMI DO 2026-08-16, a nosi
  // isticanje u HEROJU — prvu stvar koju posjetitelj pročita. Ispao je kroz
  // rupu koju je `sweep()` izrijekom priznavao: `if (!fg) continue` preskače
  // svaki token s alfom, i u komentaru navodi baš `--color-mark` kao primjer.
  // U `chalk` i `mint` marker JEST alfa (`rgb(… / .30)`), pa je bio preskočen;
  // u `academic` i `paper` je neproziran, ali nije stajao ni na jednom popisu.
  //
  // Peti put isti obrazac: GATE KOJI MJERI NEKE TOKENE STVARA TIHU PRETPOSTAVKU
  // DA MJERI SVE. Zato se alfa ovdje ne preskače nego SLAŽE preko plohe teme —
  // kompozicija je jednoznačna, a piksel koji korisnik vidi je upravo ona.
  //
  // Mjeri se protiv `--color-ink-0` jer `.hero-mark` baš to i radi: tekst boje
  // ink-0 preko donjih 58 % markera.
  const mark = parseColor(t['--color-mark']);
  const ink0 = parseHex(t['--color-ink-0']);
  const surf0 = parseHex(t['--color-surface-0']);
  if (mark && ink0 && surf0) {
    checks++;
    const slozen = mark.a >= 1 ? mark.rgb : mark.rgb.map((v, i) => Math.round(mark.a * v + (1 - mark.a) * surf0[i]));
    const r = ratio(slozen, ink0);
    if (r < TEXT_MIN) {
      problems.push(`--color-ink-0 na --color-mark: ${r.toFixed(2)} < ${TEXT_MIN}  (tekst na markeru` +
        (mark.a < 1 ? `, alfa ${mark.a} složena preko --color-surface-0` : '') + ')');
    }
  }

  // tekst na ispuni marke
  const brand = parseHex(t['--color-brand-500']);
  const onBrand = parseHex(t['--color-on-brand']);
  if (brand && onBrand) {
    checks++;
    const r = ratio(brand, onBrand);
    if (r < TEXT_MIN) problems.push(`--color-on-brand na --color-brand-500: ${r.toFixed(2)} < ${TEXT_MIN}  (tekst na gumbu)`);
  }

  // Opasni gumbi profila: tinta `--color-danger-ink` na plohi kartice zatonjenoj `--color-danger`
  // (mirovanje i hover). Povod: CI 24.12., „Obriši račun" u carbon temi 4.48 na 18 % — par je
  // nastajao tek u pregledniku (`color-mix`), pa ga je vidio samo prijavljeni a11y.
  const inkD = parseHex(t['--color-danger-ink']);
  const dng = parseHex(t['--color-danger']);
  const karta = parseHex(t['--color-surface-1']);
  if (inkD && dng && karta) {
    for (const pct of DANGER_MIX) {
      checks++;
      const bg = dng.map((v, i) => Math.round(v * pct / 100 + karta[i] * (1 - pct / 100)));
      const r = ratio(inkD, bg);
      if (r < TEXT_MIN) problems.push(`--color-danger-ink na ${pct} % --color-danger preko --color-surface-1: ${r.toFixed(2)} < ${TEXT_MIN}  (opasni gumb profila)`);
    }
  }

  // „točno" se ne smije stopiti s markom
  const ok = parseHex(t['--color-ok']);
  if (brand && ok) {
    checks++;
    const g = hueGap(ok, brand);
    if (g < HUE_MIN) problems.push(`--color-ok je ${g}° od --color-brand-500 (< ${HUE_MIN}°): „točno" se stapa s bojom akcije`);
  }

  if (problems.length) {
    fails += problems.length;
    console.log(`❌ ${name}`);
    problems.forEach((p) => console.log(`      ${p}`));
  } else {
    console.log(`   ${name.padEnd(12)} ✅`);
  }
}

// ── PLOČICE NAČINA UČENJA (otvoren materijal, `css/mreza-materijal.css`) ─────────────
// Bijelo ime stoji na gornjoj boji ISPOD odsjaja (20 % bijele), pa se mjeri posvijetljena boja;
// sitna jedinica („kartice") stoji na donjoj i traži punih 4.5.
{
  const bijela = [255, 255, 255];
  const problems = [];
  for (const n of ['learn', 'flashcards', 'quiz', 'fill']) {
    const a = parseHex(base[`--color-nacin-${n}-a`]);
    const b = parseHex(base[`--color-nacin-${n}-b`]);
    checks += 2;
    if (!a || !b) { problems.push(`--color-nacin-${n}-a/-b nedostaje u @theme static`); continue; }
    const sjaj = a.map((c) => c + (255 - c) * 0.2);
    if (ratio(sjaj, bijela) < UI_MIN) problems.push(`--color-nacin-${n}-a pod odsjajem daje ${ratio(sjaj, bijela).toFixed(2)} < ${UI_MIN} uz bijelo ime`);
    if (ratio(b, bijela) < 4.5) problems.push(`--color-nacin-${n}-b daje ${ratio(b, bijela).toFixed(2)} < 4.5 uz bijeli sitan tekst`);
  }
  fails += problems.length;
  console.log(problems.length ? '❌ pločice načina učenja' : '   pločice načina učenja ✅');
  problems.forEach((p) => console.log(`      ${p}`));
}

// ── SJAJ (WIDGETI 12) ────────────────────────────────────────────────────────────
// Dvije stvari koje `axe` ne vidi (na gradijentu vraća `incomplete`):
//   ① tekst na ispuni marke/statusa pod odsjajem `--gloss` — uz sredinu gumba odsjaj je ≤ 8 % bijele;
//   ② bijeli tekst na pločici izvedenoj iz boje PODATKA (`css/sjaj.css`). Granice svjetline se ČITAJU
//      iz CSS-a, pa promjena ondje bez mjerenja ne prolazi. Točka teksta: 18 % puta od gornje prema
//      donjoj boji (odmak 14 px+), odsjaj 9 %.
{
  const problems = [];
  const bijelo = (c, p) => c.map((x) => x + (255 - x) * p);
  for (const [ime, vars] of Object.entries(themes)) {
    for (const [ploha, tinta] of [['--color-brand-500', '--color-on-brand'], ['--color-brand-600', '--color-on-brand'], ['--color-ok', '--color-on-ok'], ['--color-danger', '--color-on-danger']]) {
      checks++;
      const r = ratio(bijelo(parseHex(vars[ploha]), 0.08), parseHex(vars[tinta]));
      if (r < TEXT_MIN) problems.push(`${ime}: ${tinta} na ${ploha} pod odsjajem = ${r.toFixed(2)} < ${TEXT_MIN}`);
    }
  }
  const sjaj = bezKomentara(fs.readFileSync(path.resolve(__dirname, '..', 'css', 'sjaj.css'), 'utf8'));
  const ma = sjaj.match(/--sj-a: oklch\(from var\(--boja\) min\(l, ([\d.]+) - ([\d.]+) \* max\(0, 1 - max\(h - 180, 180 - h\) \/ 100\)\) c calc\(h - ([\d.]+) \*/);
  const mb = sjaj.match(/--sj-b: oklch\(from var\(--boja\) min\(l, ([\d.]+)\) c calc\(h - ([\d.]+) \*/);
  if (!ma || !mb) problems.push('css/sjaj.css: recept --sj-a/--sj-b se ne da pročitati (promijenjen oblik → uskladi ovu provjeru)');
  else {
    const uOk = (c) => {
      const [r, g, b] = c.map(lin);
      const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
      const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
      return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(A, B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360];
    };
    const izOk = (L, C, H) => {
      const A = C * Math.cos(H * Math.PI / 180), B = C * Math.sin(H * Math.PI / 180);
      const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
      return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
        .map((x) => { const v = Math.min(1, Math.max(0, x)); return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055); });
    };
    const boje = new Set();
    const skupi = (p) => {
      if (fs.statSync(p).isDirectory()) return fs.readdirSync(p).forEach((d) => skupi(path.join(p, d)));
      if (!/\.(js|json)$/.test(p)) return;
      for (const m of fs.readFileSync(p, 'utf8').matchAll(/color['"]?\s*:\s*['"](#[0-9a-f]{6})['"]/gi)) boje.add(m[1].toLowerCase());
    };
    skupi(path.resolve(__dirname, '..', 'data'));
    skupi(path.resolve(__dirname, '..', 'js'));
    if (boje.size < 10) problems.push(`nađeno samo ${boje.size} boja u podacima — skener ne radi`);
    for (const hex of boje) {
      checks++;
      const [l, c, h] = uOk(parseHex(hex));
      const zuto = Math.max(0, 1 - Math.abs(h - 75) / 45), zeleno = Math.max(0, 1 - Math.abs(h - 180) / 100);
      const a = izOk(Math.min(l, ma[1] - ma[2] * zeleno), c, h - ma[3] * zuto), b = izOk(Math.min(l, +mb[1]), c, h - mb[2] * zuto);
      const r = ratio(bijelo(a.map((x, i) => x + (b[i] - x) * 0.18), 0.09), [255, 255, 255]);
      if (r < TEXT_MIN) problems.push(`${hex}: bijeli tekst na sjajnoj pločici = ${r.toFixed(2)} < ${TEXT_MIN}`);
    }
    console.log(`   (sjaj: ${boje.size} boja iz podataka)`);
  }
  fails += problems.length;
  console.log(problems.length ? '❌ sjaj na gumbima i pločicama' : '   sjaj na gumbima i pločicama ✅');
  problems.forEach((p) => console.log(`      ${p}`));
}

// ── GLIF NA PLOČICI PREDMETA ────────────────────────────────────────────────────
//
// Ovo je JEDINA provjera u datoteci koja NIJE po temama, i to je namjerno: pločica
// predmeta nosi boju iz `data/catalog.js`, koja se s temom ne mijenja, pa se ni tinta
// na njoj ne smije mijenjati (v. `--color-on-tint-*` u tokens.css).
//
// Povod: glif je do 2026-08-15 nosio `--color-on-brand` — token izračunat za boju MARKE.
// Nijedan gate ga nikad nije usporedio s 11 boja predmeta, a bijela na `#f59e0b` daje
// **2.15**; tu boju nosi 5 predmeta. 10 od 24 predmeta bilo je ispod praga u ZADANOJ temi.
// Pouka je ista kao kod tvrde zabrane #2: gate koji provjerava NEKE tokene stvara tihu
// pretpostavku da su provjereni SVI.
{
  const catalogPath = path.resolve(__dirname, '..', 'data', 'catalog.js');
  const w = {};
  new Function('window', fs.readFileSync(catalogPath, 'utf8'))(w);
  const subjects = ((w.SOKRAT_CATALOG || {}).subjects) || [];

  const dark = parseHex(base['--color-on-tint-dark']);
  const light = parseHex(base['--color-on-tint-light']);
  const problems = [];

  if (!dark || !light) {
    problems.push('--color-on-tint-dark/-light nedostaju u @theme static — pločice predmeta nemaju definiranu tintu');
  } else {
    // (a) SJECIŠTE mora pratiti tokene. `inkForTint()` (od MREŽA C2; od učitavanja po ruti
    //     stanuje u js/utils.js — jedini fajl koji dijele index.html i editor.html, jer tintu
    //     traže i landing i study-kartice i editorov pretpregled) bira tintu po pragu
    //     luminancije; taj prag je funkcija ove dvije vrijednosti i mora se PRERAČUNATI,
    //     ne prepisati. Prva verzija praga bila je napisana napamet i promašena za 0.013.
    //     Gate ga izvodi iz same definicije kontrasta i traži da se poklopi s kodom.
    const krizanje = Math.sqrt((lum(dark) + 0.05) * (lum(light) + 0.05)) - 0.05;
    const IZVOR_TINTE = 'js/utils.js';
    const nav = fs.readFileSync(path.resolve(__dirname, '..', IZVOR_TINTE), 'utf8');
    const m = nav.match(/const TINT_INK_CROSSOVER\s*=\s*([0-9.]+)\s*;/);
    checks++;
    if (!m) {
      problems.push(IZVOR_TINTE + ' nema TINT_INK_CROSSOVER — tinta pločice se bira nepoznatim pragom');
    } else if (Math.abs(parseFloat(m[1]) - krizanje) > 0.0005) {
      problems.push(`TINT_INK_CROSSOVER je ${m[1]}, a iz tokena izlazi ${krizanje.toFixed(4)} — postavi ${krizanje.toFixed(4)} u ${IZVOR_TINTE}`);
    }

    // (b) Za svaku boju predmeta: tinta koju kod STVARNO odabere mora prelaziti 3:1.
    //     Nije „najbolja od dvije" (to gotovo nikad ne padne s crno-bijelim parom), nego
    //     baš odabrana — inače gate potvrđuje da čitljiv izbor postoji, ne da je napravljen.
    const prag = m ? parseFloat(m[1]) : krizanje;
    const seen = new Set();
    for (const s of subjects) {
      const boja = (Array.isArray(s.iconGradient) && s.iconGradient[0]) || s.color;
      const rgb = parseHex(boja);
      if (!rgb || seen.has(boja)) continue;
      seen.add(boja);
      checks++;
      const odabrana = lum(rgb) > prag ? dark : light;
      const r = ratio(rgb, odabrana);
      if (r < UI_MIN) {
        const ime = lum(rgb) > prag ? 'on-tint-dark' : 'on-tint-light';
        problems.push(`boja predmeta ${boja} (npr. ${s.id}): odabrana tinta ${ime} daje ${r.toFixed(2)} < ${UI_MIN} — boju predmeta treba preugoditi`);
      }
    }

    // (c) NIJEDNA boja predmeta ne smije nositi INDIGO ZNAKA.
    //
    //     Spec §7.13: znak zadržava vlastiti indigo kroz sve četiri teme — „znak definira
    //     boju marke, ne obrnuto". Ta konstanta vrijedi samo ako je znak JEDINA stvar te
    //     boje; do 2026-08-16 nosila su je i ČETIRI predmeta (te2, te2-hr, management,
    //     management-hr), pa marka nije bila konstanta nego jedna od boja u mreži.
    //
    //     ⚠️ Zašto od ZNAKA, a ne od `--color-brand-500`: marka se PO TEMI mijenja
    //     (academic #1657d0 plava · chalk #f2c14e zlatna), pa bi fiksna boja predmeta
    //     bila odvojena u jednoj temi i sudarala se u drugoj. Znak je jedina nepomična
    //     meta. Zato se indigo ČITA IZ `assets/logo.svg` — ne prepisuje se ovamo, da
    //     pravilo prati znak ako se ikad promijeni (ADR-027: jedna činjenica, jedno mjesto).
    //
    //     ⚠️ Odvojenost se NE traži međusobno između predmeta: zatečena paleta ima
    //     `#059669` (161°) i `#14b8a6` (173°) na 12° razmaka, pa bi takvo pravilo bilo
    //     crveno od prvog dana. Brana koju zatečeno stanje ne može proći nije brana.
    const logoPath = path.resolve(__dirname, '..', 'assets', 'logo.svg');
    const logoHexes = [...new Set((fs.readFileSync(logoPath, 'utf8').match(/#[0-9a-fA-F]{6}/g) || []))]
      .map((h) => h.toLowerCase())
      .filter((h) => { const p = parseHex(h); return p && lum(p) > 0.02 && lum(p) < 0.6; }); // bijelo/crno iz znaka nisu marka

    checks++;
    if (!logoHexes.length) {
      problems.push('assets/logo.svg nema nijednu boju marke — pravilo o odvojenosti od znaka ne može se provjeriti');
    } else {
      const znakHue = hue(parseHex(logoHexes[0]));
      for (const boja of seen) {
        const rgb = parseHex(boja);
        if (!rgb) continue;
        checks++;
        const d = hueGap(rgb, parseHex(logoHexes[0]));
        if (d < HUE_MIN) {
          const ids = subjects
            .filter((s) => ((Array.isArray(s.iconGradient) && s.iconGradient[0]) || s.color) === boja)
            .map((s) => s.id);
          problems.push(
            `boja predmeta ${boja} je ${d.toFixed(0)}° od indiga ZNAKA (${logoHexes[0]}, ${znakHue.toFixed(0)}°) — traži se ≥ ${HUE_MIN}°. ` +
            `Nosi je: ${ids.join(', ')}. Znak mora ostati jedina stvar te boje.`
          );
        }
      }
    }
  }

  if (problems.length) {
    fails += problems.length;
    console.log('❌ glif na pločici predmeta');
    problems.forEach((p) => console.log(`      ${p}`));
  } else {
    console.log(`   ${'pločice predmeta'.padEnd(12)} ✅  (${seenCount(subjects)} boja, tinta se bira izračunom)`);
  }
}

function seenCount(subjects) {
  return new Set(subjects.map((s) => (Array.isArray(s.iconGradient) && s.iconGradient[0]) || s.color).filter(Boolean)).size;
}

console.log(`\n   ${Object.keys(themes).length} tema · ${checks} provjera`);
if (fails) {
  console.log(`\n❌ ${fails} pada. Popravi vrijednost u css/tokens.css — ne prag ovdje.\n`);
  process.exit(1);
}
console.log('\n✅ sve teme prolaze AA na sve tri plohe.\n');
