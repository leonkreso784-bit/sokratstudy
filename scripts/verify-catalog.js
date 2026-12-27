/* eslint-disable no-console */
// ===== Catalog integrity checker =====
// Pokreni: `node scripts/verify-catalog.js`
// Provjerava da je data/catalog.js konzistentan i ispravno povezan s data-*.js.
// Korisno nakon SVAKOG dodavanja/izmjene predmeta (vidi docs/workflow/TESTING.md).

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
// CATALOG_PATH (env) = alternativni catalog za fixture-testove gate-a (default: pravi catalog).
const CATALOG_PATH = process.env.CATALOG_PATH
  ? path.resolve(ROOT, process.env.CATALOG_PATH)
  : path.join(ROOT, 'data', 'catalog.js');
const { SOKRAT_CATALOG } = require(CATALOG_PATH);

// Lokalni helperi (ne ovise o exportanom SokratCatalog → gate radi i nad fixture-katalozima).
const getProgram = (id) => {
  for (const f of (SOKRAT_CATALOG.faculties || [])) {
    const p = (f.programs || []).find((p) => p.id === id);
    if (p) return { ...p, facultyId: f.id };
  }
  return null;
};
const resolveDataVar = (s, lessonId) => {
  const r = (s.content && s.content.resolve) || {};
  return r[lessonId] || r['*'] || null;
};

let errors = 0;
let warnings = 0;
const fail = (m) => { console.error('  ✗ ' + m); errors++; };
const warn = (m) => { console.warn('  ! ' + m); warnings++; };
const ok = (m) => console.log('  ✓ ' + m);

// (Stara A2 regresijska usporedba uklonjena — ovo je sad opći validator catalog-a.)

const REQUIRED_FIELDS = ['name', 'shortName', 'icon', 'color', 'description', 'storageKey', 'lessons'];

console.log(`\nProvjeravam ${SOKRAT_CATALOG.subjects.length} predmeta...\n`);

const seenIds = new Set();
const fileCache = {};
const readFile = (rel) => {
  if (!(rel in fileCache)) {
    const p = path.join(ROOT, rel);
    fileCache[rel] = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
  }
  return fileCache[rel];
};

for (const s of SOKRAT_CATALOG.subjects) {
  console.log(`[${s.id}] ${s.name}`);

  // 1) Jedinstven id
  if (seenIds.has(s.id)) fail(`duplikat id "${s.id}"`); else seenIds.add(s.id);

  // 2) Obavezna polja
  const missing = REQUIRED_FIELDS.filter((f) => s[f] === undefined || s[f] === null);
  if (missing.length) fail(`nedostaju polja: ${missing.join(', ')}`); else ok('sva obavezna polja prisutna');

  // 3) Smještaj u hijerarhiju — dual-mode (U2.5, ADR-022 / docs/architecture/CATALOG_ARCHITECTURE.md §6):
  //    legacy (programId+year+semester) XOR placement[] — nikad oboje, nikad nijedno.
  const hasLegacy = s.programId != null || s.year != null || s.semester != null;
  const hasPlacement = Array.isArray(s.placement);
  if (hasLegacy && hasPlacement) {
    fail('ima I legacy smještaj (programId/year/semester) I placement[] — dozvoljen je točno jedan način (ADR-022)');
  } else if (!hasLegacy && !hasPlacement) {
    fail('nema ni programId/year/semester ni placement[] — predmet nije smješten u hijerarhiju');
  } else if (hasLegacy) {
    if (!getProgram(s.programId)) fail(`programId "${s.programId}" ne postoji u faculties`);
    if (!Number.isFinite(s.year) || !Number.isFinite(s.semester)) fail('legacy smještaj traži numerički year i semester');
  } else {
    if (!s.placement.length) fail('placement[] je prazan');
    const seenCoords = new Set();
    const facultySet = new Set();
    for (const pl of s.placement) {
      const f = (SOKRAT_CATALOG.faculties || []).find((x) => x.id === pl.faculty);
      if (!f) { fail(`placement faculty "${pl.faculty}" ne postoji`); continue; }
      facultySet.add(pl.faculty);
      if (!(f.programs || []).some((p) => p.id === pl.program)) {
        fail(`placement program "${pl.program}" ne postoji u fakultetu "${pl.faculty}"`);
      }
      if (!Number.isFinite(pl.year) || !Number.isFinite(pl.semester)) {
        fail(`placement (${pl.program}) traži numerički year i semester`);
      }
      const key = `${pl.program}|${pl.year}|${pl.semester}`;
      if (seenCoords.has(key)) fail(`duplicirana placement koordinata: ${key}`); else seenCoords.add(key);
    }
    if (facultySet.size > 1) {
      fail('placement preko VIŠE fakulteta — preko fakulteta se UVIJEK duplicira, ne dijeli (ADR-022 §3)');
    }
    for (const fid of facultySet) {
      if (!s.id.startsWith(fid + '-')) {
        fail(`placement-predmet mora nositi prefiks fakulteta u id-u: očekivano "${fid}-…", a id je "${s.id}" (ADR-022 §2)`);
      }
    }
    if (!/-(hr|en)$/.test(s.id)) {
      warn(`kanonski id je <fakultet>-<predmet>-<jezik> — "${s.id}" nema -hr/-en sufiks (ADR-022 §2)`);
    }
    if (seenCoords.size) ok(`placement: ${seenCoords.size} koordinata (dijeljeni sadržaj, jedan storageKey)`);
  }

  // 4) Datoteke iz content.scripts postoje
  const scripts = (s.content && s.content.scripts) || [];
  for (const rel of scripts) {
    if (readFile(rel) === null) fail(`datoteka ne postoji: ${rel}`);
  }

  // 5) resolveDataVar == staro ponašanje + var postoji i izvozi se na window
  for (const lesson of (s.lessons || [])) {
    const got = resolveDataVar(s, lesson.id);
    if (got) {
      // varijabla mora biti deklarirana i izložena na window u nekoj od skripti
      const declared = scripts.some((rel) => {
        const src = readFile(rel) || '';
        return new RegExp(`\\b(const|let|var)\\s+${got}\\b`).test(src) || src.includes(`window.${got}`);
      });
      const exposed = scripts.some((rel) => (readFile(rel) || '').includes(`window.${got}`));
      if (!declared) fail(`var "${got}" (lekcija ${lesson.id}) nije deklariran ni u jednoj content.scripts datoteci`);
      else if (!exposed) warn(`var "${got}" nije izložen na window — radit će u browseru tek ako je globalni const u istom scopeu`);
      else ok(`lekcija "${lesson.id}" → ${got} (deklariran + na window)`);
    } else {
      ok(`lekcija "${lesson.id}" → prazno (coming soon), kako se očekuje`);
    }
  }

  // 6) BUG-012 čuvar: predmet s interaktivnim vježbama MORA imati content.codeScripts koji
  //    pokriva exercises (i lib). Vježbe su KOD (generate() funkcije) → uvijek se učitaju iz
  //    DATOTEKE, nikad iz baze (JSON briše funkcije). Bez codeScripts vježbe pucaju u DB-modu.
  const hasExercises = !!(s.content && s.content.exercises) || !!(s.features && s.features.exercises);
  const codeScripts = (s.content && s.content.codeScripts) || [];
  if (hasExercises) {
    if (!codeScripts.length) {
      fail('ima vježbe ali nema content.codeScripts → vježbe bi pukle iz baze (BUG-012)');
    } else {
      for (const rel of codeScripts) {
        if (readFile(rel) === null) fail(`codeScripts datoteka ne postoji: ${rel}`);
        if (!scripts.includes(rel)) warn(`codeScripts "${rel}" nije u content.scripts → offline/fallback put ga neće učitati`);
      }
      const exVar = s.content && s.content.exercises;
      if (exVar) {
        const inCode = codeScripts.some((rel) => {
          const src = readFile(rel) || '';
          return new RegExp(`\\b(const|let|var)\\s+${exVar}\\b`).test(src) || src.includes(`window.${exVar}`);
        });
        if (!inCode) fail(`exercises var "${exVar}" nije definiran ni u jednoj codeScripts datoteci`);
        else ok(`vježbe: codeScripts pokriva "${exVar}" → učita se iz datoteke (ne iz baze)`);
      } else {
        ok('vježbe (features.exercises): codeScripts prisutan');
      }
    }
  } else if (codeScripts.length) {
    warn('nema vježbe ali ima codeScripts — neočekivano (provjeri)');
  }

  // 7) F2 2A.3 čuvar (dual-read): predmet s content.dataFormat === 'json' MORA imati generirane
  //    JSON datoteke za SVAKI razriješeni lekcijski var (data/json/<id>/<var>.json). Bez njih bi
  //    loader pao na .js fallback (radi), ali flag bez datoteka = greška u namjeri → hard-fail.
  if (s.content && s.content.dataFormat === 'json') {
    const jsonVars = new Set();
    for (const lesson of (s.lessons || [])) {
      const v = resolveDataVar(s, lesson.id);
      if (v) jsonVars.add(v);
    }
    for (const v of jsonVars) {
      const rel = `data/json/${s.id}/${v}.json`;
      if (readFile(rel) === null) fail(`dataFormat 'json' ali nedostaje ${rel} (pokreni: npm run export:json ${s.id})`);
      else ok(`JSON dual-read: ${rel} prisutan`);
    }
  }
  console.log('');
}

// 8) Globalno: duplikat storageKey preko RAZLIČITIH predmeta = fail (ADR-022 §4/§6-2).
//    "Lažno dijeljenje" kroz dva unosa s istim ključem miješa napredak dvaju sadržaja;
//    pravo dijeljenje = JEDAN unos s placement[] (jedan storageKey po konstrukciji).
{
  const byKey = new Map();
  for (const s of SOKRAT_CATALOG.subjects) {
    if (!s.storageKey) continue;
    if (!byKey.has(s.storageKey)) byKey.set(s.storageKey, []);
    byKey.get(s.storageKey).push(s.id);
  }
  for (const [key, ids] of byKey) {
    if (ids.length > 1) fail(`storageKey "${key}" dijele predmeti [${ids.join(', ')}] — dijeljenje ide kroz placement[], ne kroz dva unosa`);
  }
}

// 8b) `verzijaOd`: isti predmet na drugom jeziku (poveznica između dviju zajednica). Pokazuje na englesku verziju; kopija
//     imenovana `-hr`/`-mor` bez tog polja tiho bi ostala bez poveznice.
{
  const { SokratCatalog: K } = require(CATALOG_PATH);
  const po = new Map(SOKRAT_CATALOG.subjects.map((s) => [s.id, s]));
  for (const s of SOKRAT_CATALOG.subjects) {
    const osnova = String(s.id).replace(/-(hr|mor)$/, '');
    if (!s.verzijaOd) { if (osnova !== s.id && po.has(osnova)) fail(`"${s.id}": nema verzijaOd, a "${osnova}" postoji`); continue; }
    const cilj = po.get(s.verzijaOd);
    if (!cilj) fail(`"${s.id}": verzijaOd "${s.verzijaOd}" ne postoji`);
    else if (cilj.verzijaOd) fail(`"${s.id}": verzijaOd pokazuje na "${cilj.id}", koji je i sam verzija`);
    else if (K && K.uiLangOf && K.uiLangOf(cilj) === K.uiLangOf(s)) fail(`"${s.id}": verzijaOd "${cilj.id}" je na istom jeziku`);
  }
}

// 9b) ŠKOLE (`SOKRAT_CATALOG.schools`, vježbanje bez računa).
//
//    Škola je zaseban ključ da je ne bi pogazili potrošači koji hodaju `faculties`/`subjects` i
//    pretpostavljaju špilove (v. komentar uz `schools` u data/catalog.js). Zato je ovdje
//    posebna provjera, ne dio petlje gore: id-evi jedinstveni, razredi jedinstveni, svaki
//    predmet nosi `content.practice.units`, a svaka navedena jedinica POSTOJI u vendoranom
//    motoru (`js/vendor/practice-engine.js`) — ime koje motor ne zna bi se tek na ekranu
//    pokazalo kao prazna lista vježbi.
{
  const schools = SOKRAT_CATALOG.schools || [];
  const engine = readFile('js/vendor/practice-engine.js');
  const seenSchool = new Set();
  const seenGrade = new Set();
  const seenSubject = new Set(SOKRAT_CATALOG.subjects.map((x) => x.id));
  const seenKeys = new Set(SOKRAT_CATALOG.subjects.map((x) => x.storageKey));
  console.log(`[škole] ${schools.length} ustanova`);
  for (const sc of schools) {
    if (!sc.id || !sc.name) fail('škola bez id/name');
    if (seenSchool.has(sc.id)) fail(`duplikat id škole "${sc.id}"`); else seenSchool.add(sc.id);
    if ((SOKRAT_CATALOG.faculties || []).some((f) => f.id === sc.id)) fail(`id škole "${sc.id}" sudara se s fakultetom`);
    for (const p of (sc.programs || [])) {
      if (!Number.isInteger(p.grade) || p.grade < 1 || p.grade > 8) fail(`program "${p.id}": grade mora biti cijeli broj 1–8`);
      if (seenGrade.has(p.grade)) fail(`dva programa za razred ${p.grade}`); else seenGrade.add(p.grade);
      if (getProgram(p.id)) fail(`id programa škole "${p.id}" sudara se s programom fakulteta`);
      if (!(p.subjects || []).length) fail(`program "${p.id}" nema predmeta`);
      for (const sub of (p.subjects || [])) {
        const miss = ['id', 'slug', 'name', 'icon', 'color', 'description', 'storageKey'].filter((f) => !sub[f]);
        if (miss.length) fail(`predmet škole "${sub.id}": nedostaju polja ${miss.join(', ')}`);
        if (seenSubject.has(sub.id)) fail(`predmet škole "${sub.id}" ima isti id kao drugi predmet`); else seenSubject.add(sub.id);
        if (seenKeys.has(sub.storageKey)) fail(`storageKey "${sub.storageKey}" već postoji`); else seenKeys.add(sub.storageKey);
        const units = sub.content && sub.content.practice && sub.content.practice.units;
        if (!Array.isArray(units) || !units.length) { fail(`predmet škole "${sub.id}": content.practice.units je prazan`); continue; }
        if (sub.content.scripts || sub.content.resolve) fail(`predmet škole "${sub.id}" nosi špilove (scripts/resolve) — škola vježba, ne uči iz špilova`);
        for (const u of units) {
          if (engine === null) { fail('js/vendor/practice-engine.js ne postoji (cd platform && pnpm --filter @sokrat/practice build)'); break; }
          if (!new RegExp(`id:\\s*["']${u}["']`).test(engine)) fail(`predmet "${sub.id}": jedinica "${u}" ne postoji u js/vendor/practice-engine.js`);
        }
        ok(`škola ${sc.id} › ${p.name} › ${sub.name}: ${units.length} jedinica u motoru`);
      }
    }
  }
  console.log('');
}

// 10) STATIČNI FALLBACK BROJA PREDMETA u `index.html` mora pratiti katalog.
//
//    Landing broj računa `renderLandingMeta()` iz `allReachableSubjects()`, pa je točan
//    čim JS odradi. Ali `index.html` nosi i RUČNO PISAN broj — ono što posjetitelj vidi
//    dok skripta ne stigne. To je jedini ručno pisan broj predmeta u projektu i **već je
//    jednom tiho ostario**: pisao je „8" iz doba kad ih je stvarno bilo osam, dok ih je
//    bilo 22 (CHANGELOG 2026-08-09). Isti dan kad su mergeane dvije HR grane 22 je
//    postalo 24, pa se pokazalo da se na pamćenje ne može računati.
//
//    ⚠️ Broji se kroz PROGRAME, ne `subjects.length` — predmet koji nije nigdje smješten
//    posjetitelju je nedostupan, pa ne smije napuhati brojku. Deduplikacija po id-u jer
//    isti predmet smije stajati u više programa (vezni predmeti, ADR-022).
//
//    ⚠️ Provjera vrijedi SAMO nad pravim katalogom. `catalog-placement.test.js` vrti ovaj
//    gate nad sintetičkim fixture-katalogom (`CATALOG_PATH`), a `index.html` je uvijek
//    pravi — pa bi usporedba bila besmislena („fixture ima 2, HTML piše 24"). Prva verzija
//    to nije izuzela i oborila je vlastiti unit-test; izuzetak stoji ovdje, s razlogom,
//    jer izuzetak bez zapisanog razloga je sljedeća rupa u brani.
if (process.env.CATALOG_PATH) {
  ok('statični fallback broja predmeta — preskočeno (fixture-katalog, ne pravi)');
} else {
  const html = readFile('index.html');
  if (!html) {
    fail('index.html se ne može pročitati — statični broj predmeta nije provjeren');
  } else {
    const vidljivi = new Set();
    for (const f of (SOKRAT_CATALOG.faculties || [])) {
      for (const p of (f.programs || [])) {
        // Jezik gradiva piše na karticama i u zajednici; bez njega bi oznaka tiho izostala.
        if (p.lang !== 'hr' && p.lang !== 'en') fail(`program "${p.id}": lang mora biti 'hr' ili 'en' (jezik gradiva)`);
        for (const s of SOKRAT_CATALOG.subjects) {
          if (!s || !s.id) continue;
          const uProgramu = Array.isArray(s.placement)
            ? s.placement.some((pl) => pl && pl.program === p.id)
            : s.programId === p.id;
          if (uProgramu) vidljivi.add(s.id);
        }
      }
    }
    const stvarno = vidljivi.size;
    const m = html.match(/data-meta="subjectCount"[^>]*>([^<]*)</);
    if (!m) {
      fail('u index.html nema [data-meta="subjectCount"] — landing je ostao bez broja predmeta');
    } else if (m[1].trim() !== String(stvarno)) {
      fail(`statični broj predmeta u index.html je "${m[1].trim()}", a katalog ima ${stvarno} dostupnih — ispravi fallback (v. komentar uz njega)`);
    } else {
      ok(`statični fallback broja predmeta = ${stvarno} (usklađen s katalogom)`);
    }
  }
}

console.log('================ REZULTAT ================');
console.log(`Greške: ${errors} · Upozorenja: ${warnings}`);
if (errors === 0) {
  console.log('✅ Catalog je konzistentan (struktura, datoteke, varijable + window).');
  process.exit(0);
} else {
  console.log('❌ Ima grešaka — popravi prije nastavka.');
  process.exit(1);
}
