#!/usr/bin/env node
/* eslint-disable no-console */
// ===== SOKRAT STUDY — DNEVNA KOPIJA: raspored na macOS-u za `backup-db.js` =====
//
//   npm run backup:raspored                 postavi (i ponovno: poslije zamjene ključa ili izmjene `backup-db.js`)
//   npm run backup:raspored -- --stanje     radi li, kad je zadnja kopija, je li postavljena skripta ona iz repozitorija
//   npm run backup:raspored -- --ukloni     ugasi raspored (kopije ostaju)
//
// ZAŠTO KOPIJA SKRIPTE IZVAN REPOZITORIJA: macOS programu iz rasporeda brani mapu Documents (traži klik na ekranu), a grana u
// radnom stablu se mijenja. Zato raspored vrti `~/.sokrat-kopije/pokretac/`, s vlastitim `.env` (0600) u kojem su SAMO tri vrijednosti.
// ⚠️ To je druga kopija servisnog ključa: poslije zamjene ključa pokreni postavljanje ponovno (inače stiže obavijest niže).
//
// KAD: launchd budi svaka 3 sata i pri prijavi, a snima se samo ako je zadnja kopija starija od 20 sati. Tako ugašeno ili uspavano
// računalo ne preskoči dan, a pad mreže se ponovi za 3 sata.
// TIŠINA NIJE USPJEH: bez kopije dulje od 48 sati stiže obavijest macOS-a, najviše jednom dnevno. Snimka se poslije upisa i otključa
// i provjeri; neispravna se broji kao neuspjeh. Dnevnik (bez podataka i ključeva): `pokretac/dnevnik.txt`.
// ⚠️ NE ŠTITI od gubitka ovog računala: kopije su samo na njemu.

'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const OZNAKA = 'com.sokratstudy.kopija';
const SVJEZA_H = 20;
const UPOZORI_H = 48;
const VARIJABLE = ['SUPABASE_URL', 'SUPABASE_SERVICE_KEY', 'BACKUP_KEY'];
const DATOTEKE = ['backup-db.js', 'kopija-raspored.js'];

/** Što napraviti: `starost` = sati od zadnje dobre kopije (null = nema je), `upozoreno` = sati od zadnje obavijesti (null = nikad). */
const trebaSnimiti = (starost) => starost === null || starost >= SVJEZA_H;
const trebaUpozoriti = (starost, upozoreno) => (starost === null || starost >= UPOZORI_H) && (upozoreno === null || upozoreno >= 24);
/** Samo potrebne vrijednosti iz `.env`; nedostaje li ijedna, ne postavlja se ništa. */
function izdvoji(tekst) {
  const nadeno = {};
  for (const l of tekst.split(/\r?\n/)) { const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && VARIJABLE.includes(m[1]) && m[2]) nadeno[m[1]] = m[2]; }
  const fale = VARIJABLE.filter((v) => !nadeno[v]);
  if (fale.length) throw new Error('u .env nedostaje: ' + fale.join(', '));
  return VARIJABLE.map((v) => v + '=' + nadeno[v]).join('\n') + '\n';
}
const xml = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
function plist(sh, dnevnik) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>${OZNAKA}</string>
  <key>ProgramArguments</key><array><string>/bin/sh</string><string>${xml(sh)}</string></array>
  <key>RunAtLoad</key><true/>
  <key>StartInterval</key><integer>10800</integer>
  <key>ProcessType</key><string>Background</string>
  <key>StandardOutPath</key><string>${xml(dnevnik)}</string>
  <key>StandardErrorPath</key><string>${xml(dnevnik)}</string>
</dict></plist>
`;
}
/** Node zna nestati s nadogradnjom: tada se uzme bilo koji drugi, a kad ga nema, i to se javi. */
function pokreni(node) {
  return `#!/bin/sh
# Stvorio scripts/kopija-raspored.js; ne uređuj ovdje.
cd "$(dirname "$0")" || exit 1
for n in '${node.replace(/'/g, "'\\''")}' "$HOME"/.local/share/fnm/node-versions/*/installation/bin/node /opt/homebrew/bin/node /usr/local/bin/node; do
  [ -x "$n" ] && exec "$n" scripts/kopija-raspored.js --vrti
done
echo "$(date -u +%FT%TZ) nema Nodea"
/usr/bin/osascript -e 'display notification "Node nije pronađen, pa se kopija baze ne radi." with title "Sokrat: kopija baze"'
exit 1
`;
}

module.exports = { trebaSnimiti, trebaUpozoriti, izdvoji, plist, pokreni };
if (require.main !== module) return;

const KORIJEN = path.join(process.env.BACKUP_DIR || path.join(os.homedir(), '.sokrat-kopije'), 'pokretac');
const u = (...x) => path.join(KORIJEN, ...x);
const PLIST = path.join(os.homedir(), 'Library', 'LaunchAgents', OZNAKA + '.plist');
const DOMENA = 'gui/' + process.getuid();
const launchctl = (...a) => spawnSync('/bin/launchctl', a, { encoding: 'utf8' });
const otisak = (f) => (fs.existsSync(f) ? crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex') : null);
const sati = (t) => (Date.now() - t) / 3600000;

function starost() {
  const { Spremiste, projekt, okolina } = require('./backup-db.js');
  okolina();
  const sp = new Spremiste(projekt(false).mapa, process.env.BACKUP_KEY);
  return sp.snimke().length ? sati(Date.parse(sp.snimka().nastala)) : null;
}

function vrti() {
  const pise = (s) => console.log(new Date().toISOString() + ' ' + s);
  if (fs.existsSync(u('dnevnik.txt')) && fs.statSync(u('dnevnik.txt')).size > 200000) fs.truncateSync(u('dnevnik.txt'), 0);
  // Neispravna snimka je i dalje „zadnja" po datumu, pa se njezin pad pamti: dok stoji, ne vrijedi kao svježa.
  const losa = u('zadnja-neispravna'), upoz = u('upozoreno');
  let h = null;
  try { h = starost(); } catch (e) { pise('ne čitam kopije: ' + e.message); }
  if (!fs.existsSync(losa) && !trebaSnimiti(h)) return 0;
  for (const [ime, arg] of [['snimanje', []], ['provjera', ['--verify']]]) {
    const r = spawnSync(process.execPath, [path.join(__dirname, 'backup-db.js'), ...arg], { encoding: 'utf8', timeout: 30 * 60000 });
    const kraj = ((r.stdout || '') + (r.stderr || '')).trim().split('\n').pop().slice(0, 300);
    pise(ime + ': ' + (r.status === 0 ? 'u redu' : 'PALO (' + (r.status === null ? 'prekinuto' : r.status) + ')') + ' · ' + kraj);
    if (r.status === 0) continue;
    if (ime === 'provjera') fs.writeFileSync(losa, '');
    const zadnje = fs.existsSync(upoz) ? sati(fs.statSync(upoz).mtimeMs) : null;
    if (trebaUpozoriti(fs.existsSync(losa) ? null : h, zadnje)) {
      fs.writeFileSync(upoz, '');
      spawnSync('/usr/bin/osascript', ['-e', 'display notification "Kopija baze ne uspijeva. Reci Claudeu: pogledaj dnevnu kopiju." with title "Sokrat: kopija baze"']);
    }
    return 1;
  }
  fs.rmSync(losa, { force: true });
  fs.rmSync(upoz, { force: true });
  return 0;
}

function postavi() {
  if (process.platform !== 'darwin') throw new Error('raspored je napravljen za macOS');
  const env = izdvoji(fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8'));
  fs.mkdirSync(u('scripts'), { recursive: true, mode: 0o700 });
  fs.chmodSync(KORIJEN, 0o700);
  fs.writeFileSync(u('.env'), env, { mode: 0o600 });
  fs.chmodSync(u('.env'), 0o600);
  for (const f of DATOTEKE) fs.copyFileSync(path.join(__dirname, f), u('scripts', f));
  fs.writeFileSync(u('pokreni.sh'), pokreni(fs.realpathSync(process.execPath)), { mode: 0o700 });
  fs.mkdirSync(path.dirname(PLIST), { recursive: true });
  launchctl('bootout', DOMENA + '/' + OZNAKA);
  fs.writeFileSync(PLIST, plist(u('pokreni.sh'), u('dnevnik.txt')));
  let r;
  for (let i = 0; i < 10; i++) {                         // `bootout` završava s odgodom
    r = launchctl('bootstrap', DOMENA, PLIST);
    if (r.status === 0) break;
    spawnSync('/bin/sleep', ['0.5']);
  }
  if (r.status !== 0) throw new Error('launchctl: ' + (r.stderr || '').trim());
  console.log('✅ dnevna kopija je uključena; prva provjera kreće odmah (npm run backup:raspored -- --stanje)');
}

function stanje() {
  const r = launchctl('print', DOMENA + '/' + OZNAKA), radi = r.status === 0;
  const kod = (r.stdout || '').match(/last exit code = (.*)/);
  const h = starost();
  const ista = DATOTEKE.every((f) => otisak(path.join(__dirname, f)) === otisak(u('scripts', f)));
  console.log((radi ? '✅ raspored je uključen' : '❌ raspored NIJE uključen') + (kod ? ' · zadnji izlaz: ' + kod[1] : ''));
  console.log((h !== null && h < UPOZORI_H ? '✅' : '❌') + ' zadnja kopija: ' + (h === null ? 'nema je' : 'prije ' + h.toFixed(1) + ' h'));
  if (radi && !ista) console.log('⚠️ postavljena skripta se razlikuje od ove u repozitoriju (postavi ponovno: npm run backup:raspored)');
  if (fs.existsSync(u('dnevnik.txt'))) console.log(fs.readFileSync(u('dnevnik.txt'), 'utf8').trim().split('\n').slice(-6).map((x) => '   ' + x).join('\n'));
  return radi && h !== null && h < UPOZORI_H ? 0 : 1;
}

try {
  const a = process.argv.slice(2);
  if (a.includes('--vrti')) process.exitCode = vrti();
  else if (a.includes('--stanje')) process.exitCode = stanje();
  else if (a.includes('--ukloni')) {
    launchctl('bootout', DOMENA + '/' + OZNAKA);
    fs.rmSync(PLIST, { force: true });
    fs.rmSync(u('.env'), { force: true });
    console.log('✅ raspored je ugašen, a kopija ključa obrisana; snimke su ostale');
  } else postavi();
} catch (e) { console.error('❌ raspored kopije: ' + e.message); process.exit(1); }
