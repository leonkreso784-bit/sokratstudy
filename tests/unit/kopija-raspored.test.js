// Raspored dnevne kopije (`scripts/kopija-raspored.js`): odluke, izdvajanje ključeva i ljuska koja bira Node. Bez launchd-a i mreže.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const K = require('../../scripts/kopija-raspored.js');

test('snima se kad kopije nema ili je starija od 20 h', () => {
  assert.deepEqual([null, 0, 19.9, 20, 300].map(K.trebaSnimiti), [true, false, false, true, true]);
});

test('upozorava se tek poslije 48 h bez kopije, najviše jednom dnevno', () => {
  assert.deepEqual([[null, null], [47, null], [48, null], [60, 23], [60, 24], [null, 1]].map((x) => K.trebaUpozoriti(...x)), [true, false, true, false, true, false]);
});

test('iz .env izlaze samo tri vrijednosti; ako ijedna nedostaje, ništa', () => {
  const env = 'RESEND_API_KEY=tajna1\nSUPABASE_URL=https://x\n# SUPABASE_SERVICE_KEY=stari\n SUPABASE_SERVICE_KEY = "k=1" \nBACKUP_KEY=a+/=\nSTAGING_SUPABASE_URL=y\n';
  assert.equal(K.izdvoji(env), 'SUPABASE_URL=https://x\nSUPABASE_SERVICE_KEY="k=1"\nBACKUP_KEY=a+/=\n');
  assert.throws(() => K.izdvoji('SUPABASE_URL=x\nBACKUP_KEY=\n'), (e) => /SUPABASE_SERVICE_KEY, BACKUP_KEY/.test(e.message) && !/=x/.test(e.message));
});

test('plist je ispravan i ne nosi ključ', { skip: process.platform !== 'darwin' }, () => {
  const p = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'kopija-')), 'x.plist');
  fs.writeFileSync(p, K.plist('/a & b/pokreni.sh', '/a & b/d.txt'));
  const r = spawnSync('/usr/bin/plutil', ['-convert', 'json', '-o', '-', p], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  const j = JSON.parse(r.stdout);
  assert.deepEqual(j.ProgramArguments, ['/bin/sh', '/a & b/pokreni.sh']);
  assert.equal(j.StartInterval, 10800);
  assert.equal(j.RunAtLoad, true);
});

test('ljuska: nestao Node zamijeni drugi; radi iz bilo koje mape', { skip: process.platform === 'win32' }, () => {
  const m = fs.mkdtempSync(path.join(os.tmpdir(), "kopija o'x "));
  const drugi = path.join(m, '.local/share/fnm/node-versions/v24/installation/bin');
  fs.mkdirSync(drugi, { recursive: true });
  fs.writeFileSync(path.join(drugi, 'node'), '#!/bin/sh\necho "drugi $* $(basename "$PWD")"\n', { mode: 0o755 });
  const mapa = path.join(m, 'pokretac'); fs.mkdirSync(mapa);
  const vrti = (node) => { fs.writeFileSync(path.join(mapa, 'pokreni.sh'), K.pokreni(node)); return spawnSync('/bin/sh', [path.join(mapa, 'pokreni.sh')], { encoding: 'utf8', cwd: '/', env: { HOME: m, PATH: '/usr/bin:/bin' } }).stdout.trim(); };
  assert.equal(vrti('/nema/node'), 'drugi scripts/kopija-raspored.js --vrti pokretac');
  const prvi = path.join(m, 'moj node'); fs.writeFileSync(prvi, '#!/bin/sh\necho prvi\n', { mode: 0o755 });
  assert.equal(vrti(prvi), 'prvi');
});
