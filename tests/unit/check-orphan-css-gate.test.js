/* eslint-disable no-console */
// ===== OBRNUTA PROVJERA ZA `check:orphan-css` (BUG-060, 2026-12-12) =====
// Pokreni: node tests/unit/check-orphan-css-gate.test.js
//
// ZAŠTO POSTOJI: brana nije vidjela imena SASTAVLJENA u kodu (`'lb-color-' + run.color`), pa ih je
// osnovica nosila kao „siročad" — i taj je popis otišao u issue za doprinositelje, koji je obrisao
// CSS živog gradiva (PR #24). Ovdje stoji dokaz da sastavljeno ime prepozna (i u `${}`), da cijelo
// ime iza kojeg slijedi `+ ' is-on'` NE spasi `<ime>-bilo-što`, i da prava siročad i dalje pada.
//
// ⚠️ MJERI SE U LAŽNOM STABLU: svaki slučaj ima svoj direktorij s `css/`, `js/` i osnovicom.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const IZVOR = path.join(__dirname, '..', '..', 'scripts', 'check-orphan-css.js');
let passed = 0;
let failed = 0;

function stablo({ css, js }) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'orphancss-'));
  for (const m of ['scripts', 'css', 'js']) fs.mkdirSync(path.join(d, m));
  fs.copyFileSync(IZVOR, path.join(d, 'scripts', 'check-orphan-css.js'));
  for (const [ime, s] of Object.entries(css)) fs.writeFileSync(path.join(d, 'css', ime), s);
  for (const [ime, s] of Object.entries(js || {})) fs.writeFileSync(path.join(d, 'js', ime), s);
  fs.writeFileSync(path.join(d, 'scripts', 'orphan-css-baseline.json'), '{}\n');
  return d;
}

function vrti(d) {
  return spawnSync(process.execPath, [path.join(d, 'scripts', 'check-orphan-css.js')], { cwd: d, encoding: 'utf8' });
}

function slucaj(ime, ocekivanExit, r, dodatno) {
  const izlaz = (r.stdout || '') + (r.stderr || '');
  if (r.status === ocekivanExit && (!dodatno || dodatno(izlaz))) { passed++; console.log('  ✅ ' + ime); return; }
  failed++;
  console.log('  ❌ ' + ime + '  (exit ' + r.status + ', očekivan ' + ocekivanExit + ')');
  console.log(izlaz.split('\n').map((l) => '     | ' + l).join('\n'));
}

console.log('\n=== obrnuta provjera: check:orphan-css ===\n');

slucaj('① klasa koju nitko ne spominje PADA', 1, vrti(stablo({
  css: { 'a.css': '.mrtva-klasa { color: red; }\n' },
})), (iz) => iz.includes('NOVE: mrtva-klasa'));

slucaj('② `\'lb-color-\' + boja` spašava lb-color-violet (i to ispiše)', 0, vrti(stablo({
  css: { 'a.css': '.lb-color-violet { color: violet; }\n' },
  js: { 'r.js': "html = '<span class=\"lb-color-' + run.color + '\">';\n" },
})), (iz) => iz.includes('"lb-color-" + … → lb-color-violet'));

slucaj('③ predložak `lb-callout--${v}` spašava lb-callout--tip', 0, vrti(stablo({
  css: { 'a.css': '.lb-callout--tip { color: green; }\n' },
  js: { 'r.js': 'const h = `<div class="lb-callout lb-callout--${v}">`;\n' },
})));

slucaj('④ `\'be-edit--h\' + lvl` spašava be-edit--h3 (ostatak su znamenke)', 0, vrti(stablo({
  css: { 'a.css': '.be-edit--h3 { font-size: 17px; }\n' },
  js: { 'e.js': "cls = 'be-edit--h' + lvl;\n" },
})));

slucaj('⑤ cijelo ime + `\' is-on\'` NE spašava <ime>-naslov', 1, vrti(stablo({
  css: { 'a.css': '.lesson-card-naslov { color: red; }\n' },
  js: { 'l.js': "el.className = 'lesson-card' + (on ? ' is-on' : '');\n" },
})), (iz) => iz.includes('NOVE: lesson-card-naslov'));

slucaj('⑥ prekratak prefiks (`\'is-\' + x`) NE spašava is-bilo-sto', 1, vrti(stablo({
  css: { 'a.css': '.is-zaboravljeno { color: red; }\n' },
  js: { 'x.js': "el.classList.add('is-' + stanje);\n" },
})), (iz) => iz.includes('NOVE: is-zaboravljeno'));

// ⑦ PRAVO stablo: sastavljena imena živog gradiva NIKAD više ne smiju u osnovicu.
const osnovica = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'scripts', 'orphan-css-baseline.json'), 'utf8'));
const uOsnovici = Object.values(osnovica).flat();
const zabranjene = uOsnovici.filter((k) => /^(lb-color-|lb-callout--|be-edit--h)/.test(k));
if (zabranjene.length === 0) { passed++; console.log('  ✅ ⑦ osnovica ne nosi sastavljena imena (lb-color-*, lb-callout--*, be-edit--h*)'); }
else { failed++; console.log('  ❌ ⑦ osnovica nosi sastavljena imena: ' + zabranjene.join(' ')); }

console.log('\n  ' + passed + ' passed, ' + failed + ' failed\n');
process.exit(failed ? 1 : 0);
