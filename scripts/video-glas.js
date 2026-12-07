#!/usr/bin/env node
/* eslint-disable no-console */
// ===== VIDEO — glas za PROBU (Azure Neural TTS) =====
//
// Pokreni: `node scripts/video-glas.js [--glas=hr-HR-GabrijelaNeural|hr-HR-SreckoNeural] [--suho]`
//          `node scripts/video-glas.js --izvoz=<datoteka.json>` — popis {h, t, jezik} za druge motore (Kokoro, EN)
//          `node scripts/video-glas.js --indeks` — samo ponovno složi `index.json` iz svih mapa glasova
// Traži `AZURE_SPEECH_KEY` + `AZURE_SPEECH_REGION` u `.env` (gitignored).
//
// ZAŠTO: glas preglednika na hrvatskom je neupotrebljiv (Leon, 06.12.). Ova skripta JEDNOM
// sintetizira naraciju (i objašnjenje pitanja) svih kratkih videa u katalogu u mp3 i upiše
// `assets/video-audio/index.json`. Player traži mp3 po SHA-1 teksta; nema ga → rezerva je glas
// preglednika. Ime datoteke je hash TEKSTA, pa izmjena naracije sama traži novu sintezu, a
// nepromijenjen tekst se NE plaća ponovno (postojeći mp3 se preskače).
//
// Ovo je PROBA. Faza ZVUK (docs/plan/VIDEO.md §6) to seli u Edge Function pri objavi, s glasom
// iz tablice `glasovi` i datotekama u Storageu — mp3 tada ne živi u repozitoriju.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'video-audio');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=')[1] : d; };
const GLAS = arg('glas', 'hr-HR-GabrijelaNeural');
const SUHO = process.argv.includes('--suho');

function env() {
  const out = {};
  try {
    for (const red of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split('\n')) {
      const m = red.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  } catch (e) { /* nema .env */ }
  return Object.assign(out, process.env);
}

/** Isti hash kao player (`js/video-player.js`): SHA-1 hex točnog teksta, prvih 20 znakova. */
const hash = (t) => crypto.createHash('sha1').update(String(t), 'utf8').digest('hex').slice(0, 20);
const xml = (s) => String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));

const HR = /-(hr|mor|pfri|pomfri)$/;
function tekstovi(sJezikom) {
  const { SOKRAT_CATALOG, SokratCatalog } = require(path.join(ROOT, 'data', 'catalog.js'));
  const set = new Set();
  const jezik = new Map();
  for (const s of SOKRAT_CATALOG.subjects.filter((x) => x.content && x.content.scripts)) {
    const sandbox = { window: {}, console, Math, Object, Array, JSON, String, Number, Boolean, Date };
    sandbox.global = sandbox;
    const ctx = vm.createContext(sandbox);
    for (const rel of s.content.scripts) vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
    for (const lesson of (s.lessons || [])) {
      const payload = sandbox.window[SokratCatalog.resolveDataVar(s.id, lesson.id)];
      if (!payload) continue;
      for (const kat of Object.values(payload)) {
        for (const v of ((kat && kat.shorts) || [])) {
          for (const sc of v.scenes) {
            for (const t of [sc.narration, sc.t === 'pitanje' ? sc.explain : null]) {
              if (!t) continue;
              set.add(t);
              jezik.set(t, HR.test(s.id) ? 'hr' : 'en');
            }
          }
        }
      }
    }
  }
  return sJezikom ? [...set].map((t) => ({ h: hash(t), t, jezik: jezik.get(t) })) : [...set];
}

// Indeks = { datoteke: { <hash>: <mapa glasa> } } preko SVIH mapa u assets/video-audio/.
// Isti tekst u više mapa → prednost ima mapa ranije u PREDNOST (pravi glas ispred probe).
const PREDNOST = ['azure-', 'hr-HR-', 'elevenlabs-', 'kokoro-', 'speecht5-'];
function rang(d) { const i = PREDNOST.findIndex((p) => d.startsWith(p)); return i < 0 ? PREDNOST.length : i; }
function slozIndeks() {
  const trebaju = new Set(tekstovi().map(hash));
  const mape = fs.existsSync(OUT) ? fs.readdirSync(OUT).filter((d) => fs.statSync(path.join(OUT, d)).isDirectory()) : [];
  mape.sort((a, b) => rang(a) - rang(b) || a.localeCompare(b));
  const datoteke = {};
  for (const d of mape) {
    for (const f of fs.readdirSync(path.join(OUT, d))) {
      const h = f.replace(/\.mp3$/, '');
      if (f.endsWith('.mp3') && trebaju.has(h) && !datoteke[h]) datoteke[h] = d;
    }
  }
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify({ datoteke }, null, 2) + '\n');
  console.log('[video-glas] ✅ index.json: ' + Object.keys(datoteke).length + '/' + trebaju.size + ' tekstova ima glas');
}

async function sintetiziraj(tekst, key, region) {
  const ssml = '<speak version="1.0" xml:lang="hr-HR"><voice name="' + xml(GLAS) + '">' + xml(tekst) + '</voice></speak>';
  const r = await fetch('https://' + region + '.tts.speech.microsoft.com/cognitiveservices/v1', {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
      'User-Agent': 'sokrat-video-glas'
    },
    body: ssml
  });
  if (!r.ok) throw new Error('Azure ' + r.status + ': ' + (await r.text()).slice(0, 200));
  return Buffer.from(await r.arrayBuffer());
}

(async () => {
  const izvoz = arg('izvoz', null);
  if (izvoz) { const l = tekstovi(true); fs.writeFileSync(izvoz, JSON.stringify(l, null, 1)); console.log('[video-glas] izvoz: ' + l.length + ' tekstova → ' + izvoz); return; }
  if (process.argv.includes('--indeks')) { slozIndeks(); return; }
  const sve = tekstovi();
  const dir = path.join(OUT, GLAS);
  const fali = sve.filter((t) => !fs.existsSync(path.join(dir, hash(t) + '.mp3')));
  const znakova = fali.reduce((n, t) => n + t.length, 0);
  console.log('[video-glas] glas ' + GLAS + ' · tekstova ' + sve.length + ' · za sintezu ' + fali.length + ' (' + znakova + ' znakova)');
  if (SUHO) return;
  if (fali.length) {
    const e = env();
    if (!e.AZURE_SPEECH_KEY || !e.AZURE_SPEECH_REGION) {
      console.error('[video-glas] ❌ u .env fale AZURE_SPEECH_KEY i/ili AZURE_SPEECH_REGION');
      process.exit(1);
    }
    fs.mkdirSync(dir, { recursive: true });
    for (const t of fali) {
      const mp3 = await sintetiziraj(t, e.AZURE_SPEECH_KEY, e.AZURE_SPEECH_REGION);
      fs.writeFileSync(path.join(dir, hash(t) + '.mp3'), mp3);
      console.log('  ✓ ' + hash(t) + ' (' + Math.round(mp3.length / 1024) + ' KB) ' + t.slice(0, 60));
    }
  }
  slozIndeks();
})().catch((e) => { console.error('[video-glas] ❌ ' + e.message); process.exit(1); });
