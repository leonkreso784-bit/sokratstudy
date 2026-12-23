/* eslint-disable no-console */
// ===== IGRA faza 5/2 — izvještaj pilota iz baze (READ-ONLY) =====
//   npm run igra:pilot -- --od=2027-01-07 --do=2027-01-20        (PRODUKCIJA, SUPABASE_URL + SUPABASE_SERVICE_KEY)
//   npm run igra:pilot -- --staging                               (STAGING_* iz .env)
//   bez --od/--do: zadnjih 14 dana do JUČER (HR) · --json: sirovi odgovor
//
// Zašto PRODUKCIJA bez zastavice (za razliku od `igra:pocetni`): skripta ne piše ništa — zove samo
// `game_pilot_izvjestaj` (supabase/g5b-igra-pilot.sql), koja je `stable` i vraća samo zbrojeve, bez user_id-a,
// nadimka ili e-maila. EXECUTE ima samo service_role, pa ključ ostaje u `.env`.
//
// Što baza NE zna (IGRA.md §5): goste (gostov run nestane s kraja igre) i prelazak iz igre u kartice/kviz.
// To je u GA4 (`igra_kraj` s `prijavljen`, `igra_u_gradivo`) — izvještaj to ispiše na kraju, da se ne zaboravi.
// Isključeni su početni igrači (ADR-051) i administratori; koliko je toga dotaknuto i isključeno piše u izlazu.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
for (const line of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}
const S = require('./lib/staging-oauth');

const arg = (ime) => { const a = process.argv.find((x) => x.startsWith('--' + ime + '=')); return a ? a.slice(ime.length + 3) : null; };
const STAGING = process.argv.includes('--staging');
const JSON_IZLAZ = process.argv.includes('--json');
const BASE = STAGING ? S.BASE : (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
const SERVICE = STAGING ? S.SERVICE : process.env.SUPABASE_SERVICE_KEY;
const ref = () => (BASE.match(/https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1] || '';

/** HR datum (YYYY-MM-DD) za trenutak `ms`. */
const hrDan = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zagreb' }).format(new Date(ms));
const DATUM = /^\d{4}-\d{2}-\d{2}$/;

function razdoblje() {
  const dok = arg('do') || hrDan(Date.now() - 864e5);
  const od = arg('od') || new Date(Date.parse(dok + 'T12:00:00Z') - 13 * 864e5).toISOString().slice(0, 10);
  if (!DATUM.test(od) || !DATUM.test(dok)) { console.error('❌ --od i --do su oblika YYYY-MM-DD.'); process.exit(2); }
  return { od, dok };
}

const posto = (x) => (x === null || x === undefined ? '—' : (Math.round(x * 1000) / 10).toLocaleString('hr-HR') + ' %');
const hrDatum = (d) => { const [g, m, dd] = d.split('-'); return Number(dd) + '.' + Number(m) + '.' + g + '.'; };

function ispisi(j) {
  const d = j.dotaknuto, p = j.povratak;
  console.log('\nIGRA — izvještaj pilota · ' + (STAGING ? 'staging' : 'PRODUKCIJA') + ' ' + ref());
  console.log('Razdoblje: ' + hrDatum(j.razdoblje.od) + ' – ' + hrDatum(j.razdoblje.do) + ' (' + j.razdoblje.dana + ' dana, HR vrijeme)');
  console.log('Dotaknuto: ' + d.runova_prijavljenih + ' igara prijavljenih · isključeno ' + d.iskljuceno_pocetni + ' početnih i '
    + d.iskljuceno_admin + ' administratorskih · broji se ' + d.brojano);
  console.log('\nIgrača (prijavljenih): ' + j.igraca + ' · igara: ' + j.igara + ' (izazova ' + j.izazova + ', dvoboja ' + j.dvoboj_igara + ')');

  const doDan = p.osnovica_do < j.razdoblje.od ? null : p.osnovica_do;
  console.log('\nPovratak — novi igrači s PRVIM danom ' + (doDan ? hrDatum(j.razdoblje.od) + ' – ' + hrDatum(doDan) : '(još nijedan dan s prošlim „sutra")')
    + ' („sutra" im je već prošao):');
  const ispunjen = p.udio_sutra !== null && p.udio_sutra >= p.prag_sutra;
  console.log('  vratio se SUTRA: ' + p.sutra + ' od ' + p.osnovica + ' = ' + posto(p.udio_sutra) + '   prag ' + posto(p.prag_sutra) + ' → '
    + (p.udio_sutra === null ? 'nema osnovice' : ispunjen ? '✅ ispunjen' : '❌ nije ispunjen'));
  console.log('  vratio se ikad:  ' + p.ikad + ' od ' + p.osnovica + ' = ' + posto(p.udio_ikad));

  console.log('\nPo tjednu (pon–ned):');
  if (!j.po_tjednu.length) console.log('  —');
  for (const t of j.po_tjednu) console.log('  od ' + hrDatum(t.tjedan) + ': ' + t.igraca + ' igrača · ' + t.igara + ' igara · ' + String(t.po_igracu).replace('.', ',') + ' po igraču');

  console.log('\nPo danu:            igrača  novih  igara');
  for (const x of j.po_danu) console.log('  ' + hrDatum(x.dan).padEnd(16) + String(x.igraca).padStart(7) + String(x.novih).padStart(7) + String(x.igara).padStart(7));

  console.log('\nPo predmetu:');
  if (!j.po_predmetu.length) console.log('  —');
  for (const x of j.po_predmetu) console.log('  ' + x.predmet.padEnd(28) + x.igraca + ' igrača · ' + x.igara + ' igara');

  console.log('\nLige koje još postoje: osnovano ' + j.lige.osnovano + ' · članstava koja traju ' + j.lige.ulazaka
    + '   Dvoboji: stvoreno ' + j.dvoboji.stvoreno + ' · prihvaćeno ' + j.dvoboji.prihvaceno + ' · završeno ' + j.dvoboji.zavrseno);

  console.log('\n⚠️ Baza ne zna goste ni prelazak iz igre u kartice/kviz (drugi prag, ≥ 20 %) — to je u GA4 (IGRA.md §5).');
}

(async () => {
  if (!BASE || !SERVICE) {
    console.error(STAGING ? '❌ Treba STAGING_SUPABASE_URL / _SERVICE_KEY u .env.' : '❌ Treba SUPABASE_URL / SUPABASE_SERVICE_KEY u .env.');
    process.exit(2);
  }
  if (STAGING && S.jeProdukcija()) { console.error('❌ ODBIJENO: --staging, a STAGING_* gađa produkciju.'); process.exit(2); }
  if (!STAGING && ref() !== S.PROD_REF) { console.error('❌ ODBIJENO: SUPABASE_URL nije produkcija (' + ref() + '); za staging dodaj --staging.'); process.exit(2); }

  const { od, dok } = razdoblje();
  const r = await fetch(BASE + '/rest/v1/rpc/game_pilot_izvjestaj', {
    method: 'POST',
    signal: AbortSignal.timeout(30000),
    headers: { apikey: SERVICE, Authorization: 'Bearer ' + SERVICE, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_od: od, p_do: dok })
  });
  const tekst = await r.text();
  if (!r.ok) { console.error('❌ ' + r.status + ' ' + tekst.slice(0, 300)); process.exit(1); }
  const j = JSON.parse(tekst);
  if (JSON_IZLAZ) console.log(JSON.stringify(j, null, 2));
  else ispisi(j);
})().catch((e) => { console.error('❌', e.message || e); process.exit(1); });
