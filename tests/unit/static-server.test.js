// Lokalni poslužitelj sluša na cijeloj mreži: ništa što počinje točkom (`.env`, `.git`, `tests/.auth`) ne smije izaći.
const { spawn } = require('child_process');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sokrat-srv-'));
fs.mkdirSync(path.join(root, 'tests', '.auth'), { recursive: true });
for (const f of ['.env', 'tests/.auth/admin.json', 'index.html', 'a.b.js']) fs.writeFileSync(path.join(root, f), 'x');
const PORT = 20000 + (process.pid % 20000);
const srv = spawn(process.execPath, [path.join(__dirname, '../../scripts/static-server.js')], { env: { ...process.env, PORT, SERVE_ROOT: root } });

/** `http.get` šalje putanju kakva jest; `fetch` bi `..` sam sredio. */
const status = (put) => new Promise((ok, ne) => http.get({ port: PORT, path: put }, (r) => { r.resume(); ok(r.statusCode); }).on('error', ne));

let palo = 0;
srv.stdout.once('data', async () => {
  try {
    for (const [put, zeli] of [['/', 200], ['/a.b.js', 200], ['/.env', 404], ['/%2eenv', 404], ['/tests/.auth/admin.json', 404], ['/tests/../.env', 404], ['/../', 404], ['/%', 400], ['/index.html', 200]]) {
      const s = await status(put);
      if (s !== zeli) palo++;
      console.log((s === zeli ? '  ✓ ' : '  ✗ ') + put + ' → ' + s + (s === zeli ? '' : ' (treba ' + zeli + ')'));
    }
  } catch (e) { palo++; console.log('  ✗ ' + e.message); }
  srv.kill();
  fs.rmSync(root, { recursive: true, force: true });
  console.log(palo ? 'PALO: ' + palo : 'Sve prošlo.');
  process.exit(palo ? 1 : 0);
});
