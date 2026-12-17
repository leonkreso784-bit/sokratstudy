// Usporedba prijevoda sučelja: en / naš nacrt / DeepL, po ključu (issue #65).
// Upotreba: node scripts/i18n-crosscheck.mjs <deepl.json> [it|de] [--only-diff] [--from N --count M]
// Izvlači DICT iz js/i18n.js (+ lijeni paketi js/i18n-it.js / i18n-de.js) isto kao deepl-i18n.mjs (uparivanje vitičastih zagrada, bez izvršavanja ostatka datoteke).
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const korijen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const pozicijski = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--') && ['--from', '--count'].includes(args[i - 1])));
const deeplPut = pozicijski[0];
const lang = pozicijski[1] || 'it';
if (!deeplPut) { console.error('usage: node scripts/i18n-crosscheck.mjs <deepl.json> [it|de] [--only-diff] [--from N --count M]'); process.exit(2); }

export function ucitajDict(izvor = path.join(korijen, 'js/i18n.js')) {
  const text = fs.readFileSync(izvor, 'utf8');
  const start = text.indexOf('const DICT = {');
  const i = text.indexOf('{', start);
  let depth = 0, end = -1;
  for (let j = i, q = null; j < text.length; j++) {
    const c = text[j];
    if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if (c === '/' && text[j + 1] === '/') { j = text.indexOf('\n', j); continue; }
    if (c === '{') depth++; else if (c === '}') { depth--; if (!depth) { end = j; break; } }
  }
  const dict = Function('return ' + text.slice(i, end + 1))();
  // it/de žive u lijenim paketima (ADR-049) — spoji ih natrag da usporedba vidi puni rječnik.
  for (const j of ['it', 'de']) {
    const put = path.join(path.dirname(izvor), 'i18n-' + j + '.js');
    if (!fs.existsSync(put)) continue;
    vm.runInNewContext(fs.readFileSync(put, 'utf8'), {
      window: { SokratI18nPaket(l, r) { for (const k of Object.keys(r)) if (dict[k]) dict[k][l] = r[k]; } },
    });
  }
  return dict;
}

const DICT = ucitajDict();
const deepl = JSON.parse(fs.readFileSync(deeplPut, 'utf8'));
const redovi = Object.keys(DICT).map((k) => ({
  key: k, en: DICT[k].en, hr: DICT[k].hr, ours: DICT[k][lang] ?? '', deepl: deepl[k]?.t ?? null,
}));
const razlicito = (r) => r.deepl !== null && r.deepl !== r.ours;
let izlaz = redovi;
if (args.includes('--only-diff')) izlaz = izlaz.filter(razlicito);
const od = Number(opt('--from', 0)), n = Number(opt('--count', izlaz.length));
izlaz = izlaz.slice(od, od + n);
const sazetak = { kljuceva: redovi.length, bezDeepl: redovi.filter((r) => r.deepl === null).length, identicno: redovi.filter((r) => r.deepl !== null && r.deepl === r.ours).length, razlicito: redovi.filter(razlicito).length };
console.error(JSON.stringify(sazetak));
for (const r of izlaz) {
  console.log(`# ${r.key}\n en : ${r.en}\n hr : ${r.hr}\n ${lang} : ${r.ours}\n dl : ${r.deepl === null ? '(nema DeepL)' : r.deepl === r.ours ? '(isto)' : r.deepl}`);
}
