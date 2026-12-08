#!/usr/bin/env node
/* eslint-disable no-console */
// ===== VIDEO — glas u Storage (bucket `video-audio`, supabase/v1-video-audio.sql) =====
//
// Pokreni: `node scripts/video-glas-upload.js [--staging] [--suho]`
// Traži SUPABASE_URL + SUPABASE_SERVICE_KEY (ili STAGING_SUPABASE_URL + STAGING_SUPABASE_SERVICE_KEY) u `.env`.
//
// ZAŠTO: mp3 glasa (`assets/video-audio/`) je gitignored — u deploy ne ide, pa ga player na
// produkciji čita iz javnog bucketa. Učitava se SAMO glas koji je odobren za objavu (`ODOBRENO`):
// probni SpeechT5-hr je ocijenjen lošim (Leon, 06.12.) i ostaje lokalni. Datoteka koja već postoji
// se preskače (ime = hash teksta, pa isti tekst = isti mp3); `index.json` ide ZADNJI i nosi samo
// ono što je stvarno gore — player ne smije tražiti mp3 kojeg nema.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'assets', 'video-audio');
const ODOBRENO = /^(kokoro-|azure-|hr-HR-|elevenlabs-)/;
const STAGING = process.argv.includes('--staging');
const SUHO = process.argv.includes('--suho');

function env() {
  const out = {};
  for (const red of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split('\n')) {
    const m = red.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return out;
}

(async () => {
  const e = env();
  const url = STAGING ? e.STAGING_SUPABASE_URL : e.SUPABASE_URL;
  const key = STAGING ? e.STAGING_SUPABASE_SERVICE_KEY : e.SUPABASE_SERVICE_KEY;
  if (!url || !key) { console.error('[glas-upload] ❌ u .env fali URL ili SERVICE ključ'); process.exit(1); }
  const { datoteke } = JSON.parse(fs.readFileSync(path.join(DIR, 'index.json'), 'utf8'));
  const posao = Object.entries(datoteke).filter(([, mapa]) => ODOBRENO.test(mapa));
  console.log('[glas-upload] ' + (STAGING ? 'STAGING' : 'PRODUKCIJA') + ' · ' + posao.length + ' od ' + Object.keys(datoteke).length + ' mp3 (odobreni glasovi)');
  if (SUHO) return;

  const put = (obj, body, tip, cache) => fetch(url + '/storage/v1/object/video-audio/' + obj, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, apikey: key, 'Content-Type': tip, 'Cache-Control': cache, 'x-upsert': 'false' },
    body
  });
  let novo = 0, bilo = 0;
  const gore = {};
  const red = posao.slice();
  async function radnik() {
    for (let x = red.shift(); x; x = red.shift()) {
      const [h, mapa] = x;
      const r = await put(mapa + '/' + h + '.mp3', fs.readFileSync(path.join(DIR, mapa, h + '.mp3')), 'audio/mpeg', 'max-age=31536000');
      if (r.ok) novo++;
      else if (r.status === 409 || /exists|Duplicate/i.test(await r.text())) bilo++;
      else throw new Error(mapa + '/' + h + ' → HTTP ' + r.status);
      gore[h] = mapa;
      if ((novo + bilo) % 200 === 0) console.log('  … ' + (novo + bilo) + '/' + posao.length);
    }
  }
  await Promise.all(Array.from({ length: 8 }, radnik));
  // index.json ZADNJI, s prepisivanjem: nosi samo ono što je gore.
  const ix = JSON.stringify({ datoteke: gore });
  const r = await fetch(url + '/storage/v1/object/video-audio/index.json', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, apikey: key, 'Content-Type': 'application/json', 'Cache-Control': 'max-age=60', 'x-upsert': 'true' },
    body: ix
  });
  if (!r.ok) throw new Error('index.json → HTTP ' + r.status + ' ' + (await r.text()).slice(0, 200));
  console.log('[glas-upload] ✅ novih ' + novo + ' · već gore ' + bilo + ' · index.json: ' + Object.keys(gore).length + ' tekstova');
})().catch((err) => { console.error('[glas-upload] ❌ ' + err.message); process.exit(1); });
