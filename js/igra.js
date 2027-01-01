// ===== SOKRAT STUDY — IGRA „Od Lovrana do Dubrovnika" (sučelje; plan/IGRA.md faza 1) =====
//
// Pravila NISU ovdje nego u `js/igra-jezgra.js` (SokratIgra) — ovaj modul samo crta i mjeri vrijeme.
// Pitanja se ne kopiraju: čitaju se iz gradiva predmeta kroz `SokratContent` (kviz + `examPractice`).
// Karta je generirana (`scripts/build-karta.py` → `assets/igra/karta.json` + `reljef.png`).
//
// ⚠️ Tekst iz podataka (pitanja, odgovori, imena mjesta) ide ISKLJUČIVO kroz `textContent`
// (CLAUDE.md, BUG-024/025). Matematika: `renderMath()` nad čvorom nakon upisa teksta.

(function () {
  'use strict';

  var J = window.SokratIgra;
  var SVG = 'http://www.w3.org/2000/svg';
  var POHRANA = 'sokrat-igra';
  var NEDAVNO_MAX = 80;
  var MIN_BAZEN = 30;          // ispod ovoga predmet se ne nudi (AI dopuna, plan/IGRA.md §2 t.6)
  var ZOOM_PRATI = 7;          // px po jedinici karte dok kamera prati putnika
  var tiho = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // LIGE SKRIVENE (Leon, 24.12.2026: „ja bi to privremeno maknuo dok nismo skroz završili cijeli frontend";
  // povod: izgled Liga na mobitelu). Samo Lige, na svim širinama; dvoboji ostaju. `false` = nema ulaza,
  // `#/igra/lige` i `#/igra/liga/<KOD>` vode na izbor predmeta, nijedan `game_league_*`/`game_my_leagues` poziv.
  // VRAĆANJE: postavi `true` i pokreni `npm run bump`. Kod, CSS, i18n i baza su netaknuti; testovi
  // čitaju ovaj redak (`tests/helpers/lige.js`) i sami se uključe.
  var LIGE_UKLJUCENE = false;

  var RAZINA = { 1: 'igra.level1', 2: 'igra.level2', 3: 'igra.level3', 4: 'igra.level4' };
  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var fmt = function (k, o) { return t(k).replace(/\{(\w+)\}/g, function (_, x) { return o[x] != null ? o[x] : ''; }); };
  /** Decimalni broj po jeziku sučelja (×1,3 / ×1.3). */
  var dec = function (n, d) {
    var s = Number(n).toFixed(d == null ? 1 : d);
    var l = typeof window.getUiLang === 'function' ? window.getUiLang() : 'en';
    return (l === 'hr' || l === 'it' || l === 'de') ? s.replace('.', ',') : s;   // hr, it i de pišu decimalni zarez
  };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };

  // ── pohrana: rekord i nedavno viđena pitanja po predmetu ────────────────────────────────────
  function citaj() {
    try { return JSON.parse(localStorage.getItem(POHRANA)) || { rekord: {}, nedavno: {} }; } catch (e) { return { rekord: {}, nedavno: {} }; }
  }
  function spremi(p) { try { localStorage.setItem(POHRANA, JSON.stringify(p)); } catch (e) { /* pun disk / privatni način */ } }

  // ── karta ──────────────────────────────────────────────────────────────────────────────────
  var karta = null;
  /** `?v=<token>` iz loadera (isti kao ostali asseti), da novi PNG/JSON ne ostane u starom kešu. */
  function zig() {
    var v = (document.querySelector('script[src*="js/loader.js"]') || {}).src || '';
    var tok = (/[?&]v=(\d+)/.exec(v) || [])[1];
    return tok ? '?v=' + tok : '';
  }
  function ucitajKartu() {
    if (karta) return Promise.resolve(karta);
    return fetch('assets/igra/karta.json' + zig()).then(function (r) {
      if (!r.ok) throw new Error('karta ' + r.status);
      return r.json();
    }).then(function (k) { karta = k; return k; });
  }

  // ── bazen pitanja ──────────────────────────────────────────────────────────────────────────
  /** Jednostavan stabilan sažetak teksta (pitanje bez `id`-a). */
  function sazetak(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  /**
   * Procjena težine dok baza ne izmjeri pravu (faza 2): `tezina` na pitanju ako postoji;
   * inače `examPractice` = 3–4, kviz = 1–2 (podjela po sažetku → stabilna između igara).
   */
  function razina(pitanje, izIspita, kljuc) {
    var z = Number(pitanje.tezina);
    if (z >= 1 && z <= 4) return z;
    var par = parseInt(kljuc.slice(-1), 36) % 2;
    return izIspita ? 3 + par : 1 + par;
  }
  /**
   * Lekcije iz kojih predmet crpi gradivo: `final` = M1 ⊕ M2 + examPractice (CLAUDE.md) → dovoljan sam;
   * inače unija. Jedino mjesto te logike (bazen igre, „Moj napredak" i veza s kraja igre).
   */
  function izvorLekcija(sid) {
    var sub = SokratCatalog.getSubject(sid);
    var lekcije = ((sub && sub.lessons) || []).filter(function (l) { return !SokratCatalog.isLessonComingSoon(sid, l.id); });
    var fin = lekcije.filter(function (l) { return l.id === 'final'; });
    return fin.length ? fin : lekcije;
  }
  function bazenPredmeta(sid) {
    var sub = SokratCatalog.getSubject(sid);
    if (!sub || !window.SokratContent) return Promise.resolve([]);
    var izvor = izvorLekcija(sid);
    return Promise.all(izvor.map(function (l) {
      return Promise.resolve(window.SokratContent.loadLesson(sid, l.id)).then(function (d) { return { l: l.id, d: d }; }).catch(function () { return null; });
    })).then(function (podaci) {
      var vidjeno = {}, out = [];
      podaci.forEach(function (pd) {
        if (!pd || !pd.d) return;
        var d = pd.d;
        Object.keys(d).forEach(function (kat) {
          var c = d[kat];
          if (!c || typeof c !== 'object' || !Array.isArray(c.quiz)) return;
          c.quiz.forEach(function (q) {
            if (!q || !q.question || !Array.isArray(q.options) || q.options.length < 2 || q.options[q.correct] == null) return;
            if (J.jeRacun(q)) return;      // račun se ne stigne u 20 s (Leon 15.12.)
            var kljuc = sid + ':' + (q.id || sazetak(q.question));
            if (vidjeno[kljuc]) return;
            vidjeno[kljuc] = true;
            out.push({ kljuc: kljuc, razina: razina(q, kat === 'examPractice', kljuc), q: q, lekcija: pd.l });
          });
        });
      });
      return out;
    });
  }

  // ── prava težina (faza 2, plan/IGRA.md §2): baza mjeri koliko je ljudi točno odgovorilo ─────
  // Ključ pitanja = prvih 16 hex SHA-256 teksta (isto računa `_igra_kljuc` u bazi). Sve je
  // NAJBOLJI POKUŠAJ: bez mreže, bez klijenta ili za predmet kojeg nema u bazi igra radi kao u
  // fazi 1 (procjena težine), a upis odgovora tiho propadne.
  // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime, ne `window.SokratAuth` (CLAUDE.md).
  function klijent() {
    return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null;
  }
  function kljucTeksta(s) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
      return Array.prototype.map.call(new Uint8Array(b).slice(0, 8), function (x) { return (x < 16 ? '0' : '') + x.toString(16); }).join('');
    });
  }
  /** Izmjerena težina pregazi procjenu (samo pitanja s ≥ 30 pokušaja). Najviše 2,5 s čekanja. */
  function tezineIzBaze(sid, bazen) {
    var c = klijent();
    if (!c || !window.crypto || !crypto.subtle || typeof TextEncoder !== 'function') return Promise.resolve(bazen);
    var upit = Promise.resolve(c.rpc('game_tezina', { p_subject: sid })).then(function (res) {
      var redovi = (res && !res.error && res.data) || [];
      if (!redovi.length) return bazen;
      var po = {};
      redovi.forEach(function (r) { po[r.kljuc] = r; });
      return Promise.all(bazen.map(function (p) {
        return kljucTeksta(p.q.question).then(function (k) {
          var r = po[k];
          var z = r ? J.razinaIzUdjela(r.pokusaja, r.tocnih) : null;
          if (z) { p.razina = z; p.izmjereno = true; }
        });
      })).then(function () { return bazen; });
    });
    var rok = new Promise(function (ok) { setTimeout(function () { ok(bazen); }, 2500); });
    return Promise.race([upit, rok]).catch(function () { return bazen; });
  }
  /** Odgovor u mjerenje: šalje se TEKST odabranog odgovora, točnost odlučuje baza. */
  function zabiljezi(sid, pitanje, odgovor, ms) {
    var c = klijent();
    if (!c) return;
    Promise.resolve(c.rpc('game_record_answer', { p_subject: sid, p_pitanje: pitanje, p_odgovor: odgovor, p_ms: Math.round(ms) }))
      .catch(function () { /* bez mreže / predmet nije u bazi — igra ne ovisi o mjerenju */ });
  }

  // ── stanje ekrana ──────────────────────────────────────────────────────────────────────────
  var root = null;
  var igra = null;            // { sid, stanje, bazen, uIgri, slucaj, pitanje, pocetak, tajmer }
  var kamera = { x: 0, y: 0, zoom: ZOOM_PRATI, km: 0 };
  var raf = 0;

  function ocisti() {
    cancelAnimationFrame(raf);
    if (igra && igra.tajmer) clearTimeout(igra.tajmer);
    var K = window.SokratIgraKartica;
    if (K && K.oslobodi) K.oslobodi();   // blob URL kartice s prošlog kraja ne ostaje živ
  }

  // ── 1) IZBOR PREDMETA ──────────────────────────────────────────────────────────────────────
  var izbor = { fakultet: null, program: null, godina: null, preskocen: false };
  function fakultetPrograma(pid) {
    var r = null;
    SokratCatalog.faculties().forEach(function (f) {
      SokratCatalog.programsOf(f.id).forEach(function (p) { if (p.id === pid) r = f; });
    });
    return r;
  }
  function kratko(f) { return f.shortName || f.id.toUpperCase(); }
  function naslovKoraka(w, kljuc) { var h = el('h2', 'igra-korak-naslov', t(kljuc)); h.tabIndex = -1; w.appendChild(h); }
  /** Poznat predmet (npr. povratak s karte) = ravno na korak 3 njegovog programa. SAMO pri ulazu, ne pri svakom crtanju. */
  function izborIzPredmeta() {
    var sid = AppState.nav && AppState.nav.subject;
    if (!sid || !SokratCatalog.getSubject(sid)) return;
    var mj = SokratCatalog.placementsOf(SokratCatalog.getSubject(sid))[0] || {};
    var pl = mj.program;
    var pf = pl && fakultetPrograma(pl);
    if (pf) { izbor.fakultet = pf.id; izbor.program = pl; izbor.godina = mj.year == null ? null : mj.year; izbor.preskocen = SokratCatalog.programsOf(pf.id).length === 1; }
  }
  /** Fokus poslije prelaska koraka koji je izazvala korisnikova radnja (innerHTML='' ubija fokusirani gumb). */
  /**
   * GA4 (cigla 3/6): jedini put je SokratMetrika.dogadaj (bez pristanka tih). Samo brojke i kratki
   * kodovi — nikad tekst pitanja/odgovora ni nadimak. Popis: komentar uz SokratMetrika u consent.js.
   */
  function metrika(ime, params) {
    try { if (window.SokratMetrika) window.SokratMetrika.dogadaj(ime, params); } catch (e) { /* mjerenje nikad ne smije smetati igri */ }
  }
  /** Izazov: server javlja `nastavljen` (isti run, i s druge kartice/uređaja); stari server → `broj > 0`. */
  function startVecPoslan() {
    var r = igra.server;
    if (!r) return false;
    return typeof r.nastavljen === 'boolean' ? r.nastavljen : r.broj > 0;
  }
  function izazovBroj() { return igra && igra.server && igra.server.izazov ? 1 : 0; }

  function fokusiraj(kamo) {
    if (!kamo) return;
    var c = kamo === 'godina' ? root.querySelector('.igra-godina[aria-selected="true"]') : root.querySelector('.igra-korak-naslov');
    if (c) c.focus({ preventScroll: true });
  }
  function crtajIzbor(fokus) {
    ocisti();
    root.innerHTML = '';
    var w = el('div', 'igra-izbor');
    var glava = el('header', 'igra-glava');
    glava.appendChild(el('p', 'igra-nadnaslov', t('igra.kicker')));
    glava.appendChild(el('h1', 'igra-naslov', t('igra.title')));
    w.appendChild(glava);
    osvjeziUlaz(w);

    var fakulteti = SokratCatalog.faculties();
    var fak = fakulteti.filter(function (f) { return f.id === izbor.fakultet; })[0] || null;
    if (!fak) { izbor.fakultet = null; izbor.program = null; }
    var programiF = fak ? SokratCatalog.programsOf(fak.id) : [];
    if (fak && !izbor.program && programiF.length === 1) { izbor.program = programiF[0].id; izbor.preskocen = true; }
    var prog = programiF.filter(function (p) { return p.id === izbor.program; })[0] || null;
    if (!prog) izbor.program = null;

    function natrag() {
      if (izbor.program && !izbor.preskocen) { izbor.program = null; }
      else { izbor.fakultet = null; izbor.program = null; izbor.preskocen = false; }
      izbor.godina = null;
      crtajIzbor('naslov');
    }
    if (fak) {
      var put = el('div', 'igra-put');
      var nb = el('button', 'igra-put-natrag', t('igra.back'));
      nb.type = 'button';
      nb.addEventListener('click', natrag);
      put.appendChild(nb);
      put.appendChild(el('span', 'igra-put-tekst', kratko(fak) + (prog ? ' · ' + prog.name : '')));
      w.appendChild(put);
    }

    if (!fak) {
      naslovKoraka(w, 'igra.stepFaculty');
      var lf = el('div', 'igra-predmeti');
      fakulteti.forEach(function (f) {
        var b = el('button', 'igra-predmet igra-fakultet');
        b.type = 'button';
        b.setAttribute('data-fakultet', f.id);
        b.appendChild(el('span', 'igra-fakultet-kratko', kratko(f)));
        b.appendChild(el('span', 'igra-fakultet-ime', f.name));
        b.addEventListener('click', function () { izbor.fakultet = f.id; izbor.program = null; izbor.preskocen = false; izbor.godina = null; crtajIzbor('naslov'); });
        lf.appendChild(b);
      });
      w.appendChild(lf);
      w.appendChild(el('p', 'igra-uvod', t('igra.intro')));
      root.appendChild(w);
      fokusiraj(fokus);
      return;
    }
    if (!prog) {
      naslovKoraka(w, 'igra.stepProgram');
      var lp = el('div', 'igra-predmeti');
      programiF.forEach(function (p) {
        var b = el('button', 'igra-predmet igra-program');
        b.type = 'button';
        b.setAttribute('data-program', p.id);
        b.appendChild(el('span', 'igra-predmet-ime', p.name));
        b.addEventListener('click', function () { izbor.program = p.id; izbor.godina = null; crtajIzbor('naslov'); });
        lp.appendChild(b);
      });
      w.appendChild(lp);
      root.appendChild(w);
      fokusiraj(fokus);
      return;
    }
    naslovKoraka(w, 'igra.stepSubject');

    var godine = SokratCatalog.yearsOf(izbor.program);
    if (izbor.godina == null || godine.indexOf(izbor.godina) < 0) izbor.godina = godine[0];
    var tabovi = el('div', 'igra-godine');
    tabovi.setAttribute('role', 'tablist');
    tabovi.setAttribute('aria-label', t('igra.year'));
    var panelId = 'igra-predmeti-panel';
    godine.forEach(function (g, idx) {
      var aktivna = g === izbor.godina;
      var b = el('button', 'igra-godina', fmt('igra.yearN', { n: g }));
      b.type = 'button';
      b.id = 'igra-godina-tab-' + g;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(aktivna));
      b.setAttribute('tabindex', aktivna ? '0' : '-1');
      b.setAttribute('aria-controls', panelId);
      b.addEventListener('click', function () { izbor.godina = g; crtajIzbor('godina'); });
      b.addEventListener('keydown', function (e) {
        if (e.altKey || e.ctrlKey || e.metaKey) return; // prečaci preglednika (Alt/Cmd + strelica = natrag)
        var novi = -1;
        if (e.key === 'ArrowRight') novi = (idx + 1) % godine.length;
        else if (e.key === 'ArrowLeft') novi = (idx - 1 + godine.length) % godine.length;
        else if (e.key === 'Home') novi = 0;
        else if (e.key === 'End') novi = godine.length - 1;
        if (novi < 0) return;
        e.preventDefault();
        izbor.godina = godine[novi];
        crtajIzbor('godina');
      });
      tabovi.appendChild(b);
    });
    if (godine.length) w.appendChild(tabovi);

    var popis = el('div', 'igra-predmeti');
    if (godine.length) {
      popis.id = panelId;
      popis.setAttribute('role', 'tabpanel');
      popis.setAttribute('aria-labelledby', 'igra-godina-tab-' + izbor.godina);
    }
    var pohrana = citaj();
    SokratCatalog.subjectsOf(izbor.program, izbor.godina).forEach(function (s) {
      var a = el('a', 'igra-predmet');
      a.href = '#/igra/' + encodeURIComponent(s.id);
      a.appendChild(el('span', 'igra-predmet-ime', s.name));
      var rek = pohrana.rekord[s.id];
      a.appendChild(el('span', 'igra-predmet-rekord', rek ? fmt('igra.best', { km: rek }) : t('igra.new')));
      a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('igra', { subject: s.id }); });
      popis.appendChild(a);
    });
    w.appendChild(popis);
    // pravila ispod popisa: na malom ekranu prvi dohvatljivi korak je IZBOR, ne čitanje
    w.appendChild(el('p', 'igra-uvod', t('igra.intro')));
    root.appendChild(w);
    fokusiraj(fokus);
  }

  // ── 2) IGRA ────────────────────────────────────────────────────────────────────────────────
  // ── dnevni izazov (faza 3): pitanja, vrijeme, km i živote vodi SERVER ──────────────────────
  // Klijent šalje samo TEKST odabranog odgovora. Bez klijenta, bez mreže ili kad server odbije
  // (npr. SQL faze 3 još nije na bazi) igra pada na lokalnu vježbu iz faze 1 — nikad na grešku.
  function rpcIgre(ime, args, rokMs) {
    var c = klijent();
    if (!c) return Promise.reject(new Error('bez_klijenta'));
    var upit = Promise.resolve(c.rpc(ime, args)).then(function (res) {
      if (res && res.error) throw res.error;
      return res ? res.data : null;
    });
    var rok = new Promise(function (_, ne) { setTimeout(function () { ne(new Error('rok')); }, rokMs || 6000); });
    return Promise.race([upit, rok]);
  }
  /** Klijent stiže ASINKRONO (SDK s CDN-a, `SokratAuth.init`); izravan dolazak na `#/igra/<predmet>`
   *  bi ga inače uvijek zatekao praznog i tiho pao na vježbu. Čeka se najviše 3 s. */
  function cekajKlijenta(ms) {
    return new Promise(function (ok) {
      var do_ = Date.now() + ms;
      (function provjeri() {
        if (klijent()) return ok(true);
        if (typeof SokratAuth === 'undefined' || Date.now() > do_) return ok(false);
        setTimeout(provjeri, 100);
      })();
    });
  }
  function zapocniIzazov(sid) {
    return cekajKlijenta(3000).then(function () {
      return rpcIgre('game_start_run', { p_subject: sid }, 4000);
    }).then(function (d) {
      return d && d.run ? d : null;
    }).catch(function () { return null; });
  }

  /** `dv` (dvoboj, faza 4/4): `{ id, d }` s odgovorom `game_duel_accept` — igra se POSTOJEĆI run, ne novi izazov. */
  function zapocni(sid, dv) {
    ocisti();
    root.innerHTML = '';
    root.appendChild(el('p', 'igra-ucitavanje', t('igra.loading')));
    var runVeza = dv
      ? Promise.resolve({ run: dv.d.run, izazov: false, gost: false, km: dv.d.km, zivoti: dv.d.zivoti, broj: dv.d.broj, tocnih: dv.d.tocnih, nastavljen: !!dv.d.nastavljen })
      : zapocniIzazov(sid);
    Promise.all([runVeza, ucitajKartu()]).then(function (r) {
      var run = r[0];
      if (!run) return zapocniLokalno(sid);
      igra = { sid: sid, server: run, pitanje: null, dvoboj: dv ? dv.id : null,
        stanje: { km: run.km || 0, zivoti: run.zivoti, broj: run.broj || 0, tocnih: typeof run.tocnih === 'number' ? run.tocnih : 0, gotovo: false, povijest: [] } };
      kamera = { x: karta.ruta[0].x, y: karta.ruta[0].y, zoom: ZOOM_PRATI, km: igra.stanje.km };
      crtajKostur();
      sljedecePitanje();
    }).catch(function (e) {
      if (!dv) { prikaziGresku(e); return; }
      // dvoboj: prihvat je prošao, a karta nije stigla → `Nastavi` ponovno zove accept (server to vodi kao nastavak istog runa)
      console.warn('[igra]', e);
      root.innerHTML = '';
      root.appendChild(el('p', 'igra-ucitavanje', t('igra.loadError')));
      var nb = el('button', 'igra-gumb igra-dvoboj-nastavi', t('igra.duelContinue'));
      nb.type = 'button';
      var por = el('p', 'igra-mjesto-dana-opis igra-dvoboj-poruka');
      por.setAttribute('role', 'status');
      nb.addEventListener('click', function () {
        if (nb.disabled) return;
        nb.disabled = true;
        rpcIgre('game_duel_accept', { p_duel: dv.id }, 10000).then(function (d) {
          if (!d || !d.run || !SokratCatalog.getSubject(d.predmet)) throw new Error('bez_runa');
          if (d.gotovo) { crtajDvoboj(dv.id); return; }
          zapocni(d.predmet, { id: dv.id, d: d });
        }).catch(function (e2) { console.warn('[igra] dvoboj nastavak', e2); nb.disabled = false; por.textContent = t(dvobojGreska(e2)); });
      });
      root.appendChild(nb);
      root.appendChild(por);
    });
  }
  function prikaziGresku(e) {
    console.warn('[igra]', e);
    root.innerHTML = '';
    root.appendChild(el('p', 'igra-ucitavanje', t('igra.loadError')));
  }

  /** Vježba (faza 1): pitanja iz gradiva u pregledniku, km broji jezgra. */
  function zapocniLokalno(sid) {
    return Promise.all([bazenPredmeta(sid).then(function (b) { return tezineIzBaze(sid, b); }), ucitajKartu()]).then(function (r) {
      var bazen = r[0];
      if (bazen.length < MIN_BAZEN) { crtajPremalo(sid, bazen.length); return; }
      var sjeme = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
      // SAV ZA TESTOVE (kao `sokrat-vjezbaj-sjeme` u Skoli): sjeme iz sessionStorage daje isti tijek igre,
      // pa mjera telefona (phone.spec ④) ne ovisi o tome koliko je dugo slucajno izvuceno pitanje.
      try {
        var zadano = Number(window.sessionStorage.getItem('sokrat-igra-sjeme'));
        if (zadano > 0) sjeme = zadano >>> 0;
      } catch (e) { /* privatni nacin */ }
      igra = { sid: sid, stanje: J.nova(), bazen: bazen, uIgri: {}, slucaj: J.rng(sjeme), pitanje: null };
      kamera = { x: karta.ruta[0].x, y: karta.ruta[0].y, zoom: ZOOM_PRATI, km: 0 };
      crtajKostur();
      sljedecePitanje();
    });
  }

  function crtajPremalo(sid, n) {
    root.innerHTML = '';
    var w = el('div', 'igra-izbor');
    w.appendChild(el('h1', 'igra-naslov', SokratCatalog.getSubject(sid).name));
    w.appendChild(el('p', 'igra-uvod', fmt('igra.tooFew', { n: n, min: MIN_BAZEN })));
    var b = el('button', 'igra-gumb igra-gumb--drugi', t('igra.otherSubject'));
    b.type = 'button';
    b.addEventListener('click', function () { navigateTo('igra', {}); });
    w.appendChild(b);
    root.appendChild(w);
  }

  var dom = {};
  /** Polje igre zauzima TOČNO slobodnu visinu ispod kroma (traka + red s natrag). CSS ne zna
   *  visinu drugog reda, pa bi `100dvh - traka` prelio ekran i odrezao ploču na telefonu. */
  function prilagodiVisinu() {
    var w = root && root.querySelector('.igra-polje-igre');
    if (!w) return;
    var vrh = w.getBoundingClientRect().top + (window.scrollY || 0);
    // `--bottom-inset` objavljuje `consent.js`: koliko dna zauzima traka o kolačićima (fixed, iznad
    // svega). Bez toga bi ploča s odgovorima na prvom posjetu stajala ISPOD trake.
    var dno = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bottom-inset')) || 0;
    var vis = (window.visualViewport ? window.visualViewport.height : window.innerHeight) - vrh - dno;
    w.style.height = Math.max(260, Math.round(vis)) + 'px';
  }
  // traka o kolačićima se zatvori/otvori → `--bottom-inset` se promijeni na <html style>
  if (typeof MutationObserver === 'function') {
    new MutationObserver(function () {
      if (dom.svg && root && root.isConnected && root.offsetParent !== null) { prilagodiVisinu(); osvjeziKartu(); }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
  }
  function crtajKostur() {
    root.innerHTML = '';
    var w = el('div', 'igra-polje-igre');
    // karta je pozadina cijelog ekrana igre
    var kartaOkvir = el('div', 'igra-karta');
    kartaOkvir.appendChild(crtajSvg());
    w.appendChild(kartaOkvir);

    var vrh = el('div', 'igra-vrh');
    dom.mjesto = el('div', 'igra-mjesto');
    dom.mjestoIme = el('span', 'igra-mjesto-ime');
    dom.mjestoKm = el('span', 'igra-mjesto-km');
    dom.mjesto.appendChild(dom.mjestoIme);
    dom.mjesto.appendChild(dom.mjestoKm);
    vrh.appendChild(dom.mjesto);
    var desno = el('div', 'igra-vrh-desno');
    dom.zivoti = el('div', 'igra-zivoti');
    dom.zivoti.setAttribute('role', 'img');
    desno.appendChild(dom.zivoti);
    dom.sljedeca = el('div', 'igra-sljedeca');
    desno.appendChild(dom.sljedeca);
    vrh.appendChild(desno);
    w.appendChild(vrh);

    dom.oblacic = el('div', 'igra-oblacic');
    dom.oblacic.setAttribute('aria-live', 'polite');
    w.appendChild(dom.oblacic);

    dom.ploca = el('div', 'igra-ploca');
    w.appendChild(dom.ploca);
    w.appendChild(el('span', 'igra-izvor', karta.izvor));
    root.appendChild(w);
    window.scrollTo(0, 0);
    prilagodiVisinu();
    osvjeziKartu();
    osvjeziVrh();
  }

  function crtajSvg() {
    var s = document.createElementNS(SVG, 'svg');
    s.setAttribute('class', 'igra-svg');
    s.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    s.setAttribute('aria-hidden', 'true');
    var dodaj = function (tag, atr, roditelj) {
      var e = document.createElementNS(SVG, tag);
      Object.keys(atr).forEach(function (k) { e.setAttribute(k, atr[k]); });
      (roditelj || s).appendChild(e);
      return e;
    };
    // Iza okvira podataka: sjever i istok su KOPNO (Gorski kotar, zaleđe), jug i zapad more —
    // inače bi rub isječka izgledao kao obala. Obalni rub i plićina se režu malo UNUTAR okvira,
    // da se rez okvira ne nacrta kao crta.
    var defs = dodaj('defs', {});
    var clip = dodaj('clipPath', { id: 'igra-unutra' }, defs);
    dodaj('rect', { x: 2, y: 2, width: karta.W - 4, height: karta.H - 4 }, clip);
    dodaj('rect', { x: -400, y: -400, width: karta.W + 800, height: karta.H + 800, class: 'igra-more' });
    dodaj('rect', { x: -400, y: -400, width: karta.W + 800, height: 400.5, class: 'igra-kopno-van' });
    dodaj('rect', { x: karta.W - 0.5, y: -400, width: 400.5, height: karta.H + 800, class: 'igra-kopno-van' });
    dodaj('path', { d: karta.obala, class: 'igra-plicina', 'clip-path': 'url(#igra-unutra)' });
    dodaj('path', { d: karta.obala, class: 'igra-kopno', 'fill-rule': 'evenodd' });
    dodaj('path', { d: karta.obala, class: 'igra-obala', 'clip-path': 'url(#igra-unutra)' });
    dodaj('image', { href: 'assets/igra/reljef.png' + zig(), x: 0, y: 0, width: karta.W, height: karta.H, preserveAspectRatio: 'none' });
    dodaj('path', { d: karta.ceste.glavne, class: 'igra-cesta-rub' });
    dodaj('path', { d: karta.ceste.glavne, class: 'igra-cesta' });
    dodaj('path', { d: karta.ceste.brze, class: 'igra-brza-rub' });
    dodaj('path', { d: karta.ceste.brze, class: 'igra-brza' });
    var tocke = karta.ruta.map(function (p) { return p.x + ',' + p.y; }).join(' ');
    dodaj('polyline', { points: tocke, class: 'igra-ruta-sva' });
    dom.prijedjeno = [dodaj('polyline', { points: '', class: 'igra-ruta-rub' }), dodaj('polyline', { points: '', class: 'igra-ruta' })];
    dom.natpisi = [];
    var stanice = {};
    karta.ruta.forEach(function (p) { if (p.ime) stanice[p.ime] = true; });
    karta.mjesta.forEach(function (m) {
      if (stanice[m.n]) return;
      var e = dodaj('text', { x: m.x, y: m.y, class: 'igra-natpis igra-natpis--' + m.t });
      e.textContent = m.n;
      dom.natpisi.push({ e: e, m: m, vel: m.t === 'grad' ? 14 : 12, pomak: m.t === 'otok' ? 0 : 6 });
    });
    dom.stanice = [];
    karta.ruta.forEach(function (p) {
      if (!p.ime) return;
      var k = dodaj('circle', { cx: p.x, cy: p.y, class: 'igra-stanica' + (p.cilj ? ' igra-stanica--cilj' : '') });
      var n = dodaj('text', { x: p.x, y: p.y, class: 'igra-natpis igra-natpis--stanica' });
      n.textContent = p.ime;
      dom.stanice.push({ k: k, n: n, p: p });
    });
    dom.aura = dodaj('circle', { class: 'igra-ja-aura' });
    dom.ja = dodaj('circle', { class: 'igra-ja' });
    dom.svg = s;
    return s;
  }

  function osvjeziKartu() {
    if (!dom.svg) return;
    var okvir = dom.svg.getBoundingClientRect();
    var sirina = okvir.width || 390, visina = okvir.height || 700;
    var u = 1 / kamera.zoom;
    var vw = sirina * u, vh = visina * u;
    // putnik malo iznad sredine: ploča s pitanjem/odgovorom zauzima donji dio
    // kamera nikad ne gleda izvan karte (iza okvira nema podataka, pa bi izgledalo kao more)
    var stisni = function (v, raspon, granica) { return raspon >= granica ? (granica - raspon) / 2 : Math.max(0, Math.min(granica - raspon, v)); };
    // putnik stoji u sredini SLOBODNOG dijela karte (između gornjih oznaka i ploče)
    var plocaVrh = dom.ploca && dom.ploca.offsetHeight ? dom.ploca.offsetTop : visina * 0.6;
    var udio = Math.max(0.25, Math.min(0.5, (plocaVrh + 70) / 2 / visina));
    // polegnuto: ploča je desno → putnik u sredini lijevog, slobodnog dijela
    // Ploča je „desno" samo ako stvarno dodiruje desni rub i počinje u gornjoj polovici; na širokom
    // ekranu je centrirana DOLJE, a stari test (lijevi rub u 30–80 % širine) ju je ondje krivo
    // proglasio desnom pa je putnik na 1920 px stajao u lijevoj petini ekrana.
    var pl = dom.ploca && dom.ploca.offsetHeight ? dom.ploca : null;
    var plocaLijevo = pl ? pl.offsetLeft : sirina;
    var desno = pl && plocaLijevo > sirina * 0.3 && plocaLijevo + pl.offsetWidth >= sirina - 40 && pl.offsetTop < visina * 0.5;
    var udioX = desno ? plocaLijevo / 2 / sirina : 0.5;
    if (udioX !== 0.5) udio = 0.5;
    // Dok kamera PRATI, putnik je UVIJEK u fokusu (Leon 15.12.) — pogled se ne steže na okvir karte.
    // Steganje je na širokom ekranu (pogled širi od pola karte) držalo Lovran u kutu, a kamera se
    // nije micala s putnikom. Iza okvira se crta kopno/more (`crtajSvg`), a okvir je dovoljno širok
    // (`build-karta.py`, cijela Istra) da se ondje ne vidi more umjesto kopna.
    var prati = kamera.zoom >= 2.5;
    var vx = prati ? kamera.x - vw * udioX : stisni(kamera.x - vw * udioX, vw, karta.W);
    var vy = kamera.y - vh * udio;   // pregled: ruta u sredini slobodnog dijela, rub karte smije ispod oznaka
    dom.svg.setAttribute('viewBox', vx + ' ' + vy + ' ' + vw + ' ' + vh);
    var pol = J.polozaj(kamera.km, karta.ruta);
    var put = karta.ruta.slice(0, pol.i + 1).map(function (p) { return p.x + ',' + p.y; }).join(' ') + ' ' + pol.x + ',' + pol.y;
    dom.prijedjeno.forEach(function (p) { p.setAttribute('points', put); });
    dom.ja.setAttribute('cx', pol.x); dom.ja.setAttribute('cy', pol.y); dom.ja.setAttribute('r', 9 * u);
    if (dom.oblacic) {   // oblačić prati putnika (piksel = (karta − pogled) × zoom)
      var bx = Math.max(110, Math.min(sirina - 110, (pol.x - vx) * kamera.zoom));
      var py = (pol.y - vy) * kamera.zoom;
      var ispod = py - 26 < 160;        // pri vrhu karte nema mjesta iznad (oznake mjesta/života)
      dom.oblacic.style.left = bx + 'px';
      dom.oblacic.style.top = (ispod ? py + 26 : py - 26) + 'px';
      dom.oblacic.classList.toggle('je-ispod', ispod);
    }
    dom.aura.setAttribute('cx', pol.x); dom.aura.setAttribute('cy', pol.y); dom.aura.setAttribute('r', 22 * u);
    var daleko = kamera.zoom < 2.5;
    dom.natpisi.forEach(function (n) {
      var vidi = !daleko || n.m.t === 'grad';
      n.e.style.display = vidi ? '' : 'none';
      if (!vidi) return;
      n.e.setAttribute('font-size', n.vel * u);
      n.e.setAttribute('stroke-width', 3 * u);
      n.e.setAttribute('x', n.m.x + n.pomak * u);
      n.e.setAttribute('y', n.m.y + 4 * u);
      n.e.setAttribute('text-anchor', n.m.t === 'otok' ? 'middle' : 'start');
    });
    dom.stanice.forEach(function (s) {
      var prosao = s.p.km <= kamera.km + 0.01;
      s.n.style.display = daleko && s.p.sitna ? 'none' : '';
      s.k.setAttribute('r', 5.5 * u);
      s.k.classList.toggle('je-prosao', prosao);
      s.n.setAttribute('font-size', 15 * u);
      s.n.setAttribute('stroke-width', 3.5 * u);
      var lijevo = s.p.strana === 'l';
      s.n.setAttribute('x', s.p.x + (lijevo ? -9 : 9) * u);
      s.n.setAttribute('y', s.p.y + 5 * u);
      s.n.setAttribute('text-anchor', lijevo ? 'end' : 'start');
      s.n.classList.toggle('je-prosao', prosao);
    });
  }

  function staniceOko(kmSada) {
    var imenovane = karta.ruta.filter(function (p) { return p.ime; });
    var iza = imenovane.filter(function (p) { return p.km <= kmSada + 0.01; });
    return { ovdje: iza[iza.length - 1] || imenovane[0], dalje: imenovane.filter(function (p) { return p.km > kmSada + 0.01; })[0] || null };
  }

  function osvjeziVrh() {
    var s = igra.stanje;
    var o = staniceOko(kamera.km);
    var cilj = karta.ruta.filter(function (p) { return p.cilj; })[0];
    dom.mjestoIme.textContent = o.ovdje.ime;
    dom.mjestoKm.textContent = fmt('igra.kmFrom', { km: Math.round(kamera.km), start: karta.ruta[0].ime });
    dom.sljedeca.textContent = o.dalje
      ? fmt('igra.nextStop', { ime: o.dalje.ime, km: Math.max(1, Math.round(o.dalje.km - kamera.km)) })
      : fmt('igra.pastGoal', { km: Math.round(kamera.km - (cilj ? cilj.km : 0)) });
    dom.zivoti.innerHTML = '';
    dom.zivoti.setAttribute('aria-label', t('igra.lives').replace('{n}', String(s.zivoti)));
    for (var i = 0; i < J.ZIVOTA; i++) {
      var z = document.createElementNS(SVG, 'svg');
      z.setAttribute('viewBox', '0 0 24 24');
      z.setAttribute('class', 'igra-zivot' + (i < s.zivoti ? '' : ' je-izgubljen'));
      var p = document.createElementNS(SVG, 'path');
      p.setAttribute('d', 'M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z');
      z.appendChild(p);
      dom.zivoti.appendChild(z);
    }
  }

  function sljedecePitanje() {
    if (igra.server) {
      rpcIgre('game_next_question', { p_run: igra.server.run }).then(function (d) {
        if (!d || d.gotovo) { igra.stanje.gotovo = true; zavrsi(); return; }
        var p = { kljuc: d.pitanje, q: { question: d.pitanje, options: d.opcije || [] } };
        igra.pitanje = p;
        igra.preostalo = typeof d.preostalo_ms === 'number' ? d.preostalo_ms : J.ROK_MS;
        crtajPitanje(p, d.razina || J.razinaNa(igra.stanje.km, karta.dionice, karta.ruta));
      }).catch(prikaziGresku);
      return;
    }
    var s = igra.stanje;
    var r = J.razinaNa(s.km, karta.dionice, karta.ruta);
    var pohrana = citaj();
    var nedavno = {};
    (pohrana.nedavno[igra.sid] || []).forEach(function (k) { nedavno[k] = true; });
    var p = J.sljedece(igra.bazen, r, igra.uIgri, nedavno, igra.slucaj);
    if (!p) { zavrsi(); return; }       // potrošen cijeli predmet: rijetko, ali kraj je pošten
    igra.uIgri[p.kljuc] = true;
    igra.pitanje = p;
    crtajPitanje(p, r);
  }

  function crtajPitanje(p, r) {
    // jedna igra = jedan start: nastavljen izazov (`game_start_run.nastavljen`) ne šalje ponovno
    if (!igra.poslanStart) {
      igra.poslanStart = true;
      if (startVecPoslan()) { /* nastavak */ } else metrika('igra_start', { predmet: igra.sid, izazov: izazovBroj() }); }
    dom.oblacic.classList.remove('je-vidljiv');
    var pl = dom.ploca;
    pl.innerHTML = '';
    pl.className = 'igra-ploca igra-ploca--pitanje';
    var info = el('div', 'igra-info');
    info.appendChild(el('span', 'igra-razina igra-razina--' + r, t(RAZINA[r])));
    info.appendChild(el('span', 'igra-broj', fmt('igra.qN', { n: igra.stanje.broj + 1 })));
    pl.appendChild(info);
    var traka = el('div', 'igra-rok');
    var punjenje = el('div', 'igra-rok-traka');
    traka.appendChild(punjenje);
    pl.appendChild(traka);
    var tekst = el('p', 'igra-pitanje', p.q.question);
    tekst.dataset.izvor = p.q.question;   // izvorni tekst (KaTeX poslije prepiše textContent)
    pl.appendChild(tekst);
    var opcije = el('div', 'igra-opcije');
    // miješanje odgovora istim slučajem igre (pravilo sheme: bitan je indeks PRIJE miješanja)
    var red = p.q.options.map(function (_, i) { return i; });
    // izazov: odgovore je izmiješao SERVER (isti red pri ponovnom učitavanju), ovdje se ne dira
    if (!igra.server) for (var i = red.length - 1; i > 0; i--) { var j = Math.floor(igra.slucaj() * (i + 1)); var x = red[i]; red[i] = red[j]; red[j] = x; }
    var gumbi = [];
    red.forEach(function (idx) {
      var b = el('button', 'igra-opcija', String(p.q.options[idx]));
      b.type = 'button';
      b.addEventListener('click', function () { odgovori(idx, gumbi); });
      b.dataset.idx = String(idx);
      b.dataset.tekst = String(p.q.options[idx]);   // izvorni tekst: KaTeX poslije prepiše textContent
      gumbi.push(b);
      opcije.appendChild(b);
    });
    // kratki odgovori u mrežu 2×2: ploča je niža, karte se vidi više
    var kratki = p.q.options.every(function (o) { return String(o).length <= 22; }) && p.q.options.length === 4;
    opcije.classList.toggle('igra-opcije--mreza', kratki);
    pl.appendChild(opcije);
    if (typeof window.renderMath === 'function') window.renderMath(pl);
    osvjeziKartu();
    igra.pocetak = performance.now();
    // vrijeme se mjeri satom, traka je samo prikaz (CSS animacija)
    punjenje.style.animationDuration = (J.ROK_MS / 1000) + 's';
    var rok = igra.server ? Math.max(0, igra.preostalo) : J.ROK_MS;
    // nastavljeno pitanje (ponovno učitavanje): traka kreće od već potrošenog dijela
    if (rok < J.ROK_MS) punjenje.style.animationDelay = -((J.ROK_MS - rok) / 1000) + 's';
    igra.tajmer = setTimeout(function () { odgovori(-1, gumbi); }, rok + 50);
    // fokus na PLOČU, ne na prvi odgovor: fokusiran odgovor izgleda kao već odabran (Tab vodi dalje)
    pl.tabIndex = -1;
    pl.focus({ preventScroll: true });
  }

  function odgovori(idx, gumbi) {
    if (!igra || igra.odgovoreno === igra.pitanje) return;
    igra.odgovoreno = igra.pitanje;
    clearTimeout(igra.tajmer);
    if (igra.server) { odgovoriServeru(idx, gumbi); return; }
    var p = igra.pitanje;
    var ms = idx < 0 ? J.ROK_MS + 1 : performance.now() - igra.pocetak;
    var r = J.razinaNa(igra.stanje.km, karta.dionice, karta.ruta);
    var tocno = idx === p.q.correct;
    zabiljezi(igra.sid, p.q.question, idx < 0 ? null : String(p.q.options[idx]), ms);
    var prije = igra.stanje.km;
    igra.stanje = J.odgovor(igra.stanje, { razina: r, tocno: tocno, ms: ms, kljuc: p.kljuc });
    var zadnji = igra.stanje.povijest[igra.stanje.povijest.length - 1];
    gumbi.forEach(function (b) {
      b.disabled = true;
      var i = Number(b.dataset.idx);
      if (i === p.q.correct) b.classList.add('je-tocan');
      else if (i === idx) b.classList.add('je-kriv');
    });
    dom.ploca.querySelector('.igra-rok-traka').style.animationPlayState = 'paused';
    // nedavno viđeno (za sljedeće igre)
    var poh = citaj();
    var nd = (poh.nedavno[igra.sid] || []).filter(function (k) { return k !== p.kljuc; });
    nd.push(p.kljuc);
    poh.nedavno[igra.sid] = nd.slice(-NEDAVNO_MAX);
    poh.zadnji = igra.sid;   // naslovnica (kartica igre) pita za ovaj predmet
    spremi(poh);

    setTimeout(function () { prikaziPresudu(prije, zadnji, r, idx, String(p.q.options[p.q.correct])); }, 650);
  }

  /** Izazov: presudu, km i živote vraća server; ekran samo prikazuje. */
  function odgovoriServeru(idx, gumbi) {
    var p = igra.pitanje;
    var odabrano = idx < 0 ? null : String(p.q.options[idx]);
    gumbi.forEach(function (b) { b.disabled = true; });
    var tr = dom.ploca.querySelector('.igra-rok-traka');
    if (tr) tr.style.animationPlayState = 'paused';
    var cekaj = new Promise(function (ok) { setTimeout(ok, 650); });
    Promise.all([rpcIgre('game_answer', { p_run: igra.server.run, p_odgovor: odabrano }), cekaj]).then(function (r) {
      var d = r[0];
      gumbi.forEach(function (b) {
        if (b.dataset.tekst === String(d.tocan)) b.classList.add('je-tocan');
        else if (Number(b.dataset.idx) === idx) b.classList.add('je-kriv');
      });
      var prije = igra.stanje.km;
      var zadnji = { kljuc: p.kljuc, razina: d.razina, tocno: d.tocno, ms: d.ms, km: d.km_dobio };
      igra.stanje = { km: d.km, zivoti: d.zivoti, broj: d.broj, tocnih: d.tocnih, gotovo: d.gotovo,
        povijest: igra.stanje.povijest.concat([zadnji]) };
      if (d.gotovo) igra.mjesto = d.mjesto || null;
      setTimeout(function () { prikaziPresudu(prije, zadnji, d.razina, idx, String(d.tocan)); }, 350);
    }).catch(prikaziGresku);
  }

  function prikaziPresudu(prije, zadnji, r, idx, tocanTekst) {
    (function () {
      dom.ploca.innerHTML = '';
      dom.ploca.className = 'igra-ploca igra-ploca--odgovor ' + (zadnji.tocno ? 'je-tocno' : 'je-krivo');
      var naslov = zadnji.tocno ? fmt('igra.rightKm', { km: zadnji.km }) : (idx < 0 ? t('igra.timeout') : t('igra.wrong'));
      dom.ploca.appendChild(el('p', 'igra-presuda', naslov));
      dom.ploca.appendChild(el('p', 'igra-presuda-opis', zadnji.tocno
        ? fmt('igra.speed', { s: dec(zadnji.ms / 1000), x: dec(J.brzina(zadnji.ms), J.brzina(zadnji.ms) % 1 ? (J.brzina(zadnji.ms) * 10 % 1 ? 2 : 1) : 0) })
        : fmt('igra.correctWas', { odg: tocanTekst })));
      var dalje = el('button', 'igra-gumb', igra.stanje.gotovo ? t('igra.end') : t('igra.next'));
      dalje.type = 'button';
      dalje.addEventListener('click', function () { igra.stanje.gotovo ? zavrsi() : sljedecePitanje(); });
      dom.ploca.appendChild(dalje);
      if (typeof window.renderMath === 'function') window.renderMath(dom.ploca);
      osvjeziKartu();
      pokaziOblacic(igra.stanje.broj, r, zadnji);
      osvjeziVrh();
      putuj(prije, igra.stanje.km, ZOOM_PRATI, zadnji.tocno ? trajanjeLeta(zadnji.km) : 0, function () { osvjeziVrh(); dalje.focus({ preventScroll: true }); });
    })();
  }

  function pokaziOblacic(n, r, z) {
    dom.oblacic.innerHTML = '';
    var tekst = el('div', 'igra-oblacic-tekst');
    tekst.appendChild(el('span', 'igra-oblacic-naslov', fmt('igra.qN', { n: n }) + ' · ' + t(RAZINA[r])));
    tekst.appendChild(el('span', 'igra-oblacic-opis', z.tocno ? fmt('igra.inS', { s: dec(z.ms / 1000) }) : t('igra.noKm')));
    dom.oblacic.appendChild(tekst);
    dom.oblacic.appendChild(el('span', 'igra-oblacic-km' + (z.tocno ? '' : ' je-nula'), (z.tocno ? '+' : '') + z.km + ' km'));
    dom.oblacic.classList.add('je-vidljiv');
  }

  /** Let traje prema prijeđenom putu (Leon 15.12.: „animacija baš kako se miče kroz mapu"):
   *  kratki skok se ne odvuče, a 60 km se vidi kao vožnja, ne kao teleport. */
  function trajanjeLeta(km) { return Math.round(Math.min(4200, 1400 + km * 55)); }

  /** Kamera i putnik od km do km (ease-in-out); `tiho` = bez leta. */
  function putuj(od, doKm, zoomDo, ms, gotovo) {
    cancelAnimationFrame(raf);
    var zoomOd = kamera.zoom;
    var pocetak = performance.now();
    if (tiho) ms = 0;
    var korak = function (sad) {
      var x = ms ? Math.min(1, (sad - pocetak) / ms) : 1;
      var e = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
      kamera.km = od + (doKm - od) * e;
      kamera.zoom = zoomOd + (zoomDo - zoomOd) * e;
      var pol = J.polozaj(kamera.km, karta.ruta);
      var pregled = Math.max(0, Math.min(1, (ZOOM_PRATI - kamera.zoom) / (ZOOM_PRATI - pregledZoom())));
      var o = okvirRute();
      kamera.x = pol.x + ((o.x0 + o.x1) / 2 - pol.x) * pregled;
      kamera.y = pol.y + ((o.y0 + o.y1) / 2 - pol.y) * pregled;
      osvjeziKartu();
      if (dom.sljedeca) osvjeziVrh();
      if (x < 1) raf = requestAnimationFrame(korak); else if (gotovo) gotovo();
    };
    raf = requestAnimationFrame(korak);
  }
  /** Odmak na kraju: cijela RUTA (ne cijela karta) stane u slobodni dio iznad ploče. */
  function okvirRute() {
    var xs = karta.ruta.map(function (p) { return p.x; }), ys = karta.ruta.map(function (p) { return p.y; });
    return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) };
  }
  function pregledZoom() {
    var r = dom.svg ? dom.svg.getBoundingClientRect() : { width: 390, height: 700 };
    var o = okvirRute();
    var slobodno = (dom.ploca && dom.ploca.offsetHeight ? dom.ploca.offsetTop : (r.height || 700) * 0.6) - 90;
    // karta ispuni širinu ekrana (bez praznih pruga sa strane); ako ruta ne stane u visinu, malo manje
    return Math.min((r.width || 390) / karta.W, Math.max(160, slobodno) / (o.y1 - o.y0 + 16));
  }

  // ── 3) KRAJ PUTA ───────────────────────────────────────────────────────────────────────────
  function zavrsi() {
    clearTimeout(igra.tajmer);
    var s = igra.stanje;
    var km = Math.round(s.km);
    // naslovnica mora pitati ponovno: događaj je jedini ugovor za poništenje keša (landing-igra.js)
    document.dispatchEvent(new CustomEvent('sokrat:igra-kraj'));
    var poh = citaj();
    var stari = poh.rekord[igra.sid] || 0;
    var novi = !igra.dvoboj && km > stari;   // rekord je vježbe/izazova, dvoboj ga ne mijenja
    if (novi) { poh.rekord[igra.sid] = km; spremi(poh); }
    var o = staniceOko(s.km);
    var cilj = karta.ruta.filter(function (p) { return p.cilj; })[0];
    if (!igra.poslanKraj) {
      igra.poslanKraj = true;
      metrika('igra_kraj', { predmet: igra.sid, izazov: izazovBroj(), km: km, pitanja: s.broj, tocnih: s.tocnih,
        mjesto: o && o.ovdje ? o.ovdje.ime : '', prijavljen: (igra.server ? !igra.server.gost : !!trenutniKorisnik()) ? 1 : 0 });
    }
    dom.oblacic.classList.remove('je-vidljiv');
    var pl = dom.ploca;
    pl.innerHTML = '';
    pl.className = 'igra-ploca igra-ploca--kraj';
    pl.appendChild(el('p', 'igra-nadnaslov', SokratCatalog.getSubject(igra.sid).name + ' · ' + t('igra.endTitle')));
    pl.appendChild(el('h2', 'igra-kraj-mjesto', cilj && s.km >= cilj.km ? fmt('igra.reachedGoal', { ime: cilj.ime }) : fmt('igra.reached', { ime: o.ovdje.ime })));
    pl.appendChild(el('p', 'igra-kraj-opis', fmt('igra.summary', { km: km, n: s.broj, tocnih: s.tocnih }) + ' ' +
      (igra.dvoboj ? '' : (novi ? t('igra.newBest') : fmt('igra.bestWas', { km: stari })))));
    if (igra.server && !igra.dvoboj) pl.appendChild(crtajMjesto());
    var red = el('div', 'igra-gumbi');
    var ponovi = el('button', 'igra-gumb igra-gumb--drugi', t('igra.replay'));
    ponovi.type = 'button';
    ponovi.addEventListener('click', function () { metrika('igra_ponovi_put', { predmet: igra.sid }); ponoviPut(); });
    var opet = el('button', 'igra-gumb', t('igra.again'));
    opet.type = 'button';
    opet.addEventListener('click', function () { zapocni(igra.sid); });
    red.appendChild(ponovi);
    if (igra.dvoboj) {
      var ishodVeza = el('a', 'igra-gumb igra-gumb--poveznica igra-dvoboj-ishod-veza', t('igra.duelSeeResult'));
      ishodVeza.href = '#/igra/dvoboj/' + encodeURIComponent(igra.dvoboj);
      var dvId = igra.dvoboj;
      ishodVeza.addEventListener('click', function (e) { e.preventDefault(); navigateTo('igra', { dvoboj: dvId }); });
      red.appendChild(ishodVeza);
    } else red.appendChild(opet);
    pl.appendChild(red);
    if (igra.server && !igra.dvoboj && !igra.server.gost && igra.server.izazov) pl.appendChild(dvobojIzazovi(igra.server.run, igra.sid));
    if (igra.server && !igra.dvoboj) {
      var lj = el('button', 'igra-gumb igra-gumb--tekst', t('igra.leaderboard'));
      lj.type = 'button';
      lj.addEventListener('click', function () { navigateTo('igra', { subject: igra.sid, ljestvica: true }); });
      pl.appendChild(lj);
    }
    // dvoboj: km se ne pokazuju dok oba ne završe (4/4) — kartica bi ih odala protivniku prije njegove igre
    var dijeli = igra.dvoboj ? null : crtajPodijeli(cilj, o, km);
    if (dijeli) pl.appendChild(dijeli);
    if (igra.server && !igra.dvoboj && !igra.server.gost && igra.server.izazov && s.broj) pl.appendChild(crtajObjavu(igra.server.run, igra.sid));
    var uGradivo = crtajUGradivo(lekcijaKraja());
    if (uGradivo) pl.appendChild(uGradivo);
    if (igra.server && !igra.server.gost) pl.appendChild(napredakVeza());
    var drugi = el('button', 'igra-gumb igra-gumb--tekst', t('igra.otherSubject'));
    drugi.type = 'button';
    drugi.addEventListener('click', function () { navigateTo('igra', {}); });
    pl.appendChild(drugi);
    putuj(s.km, s.km, pregledZoom(), 1200);
    (igra.dvoboj ? pl.querySelector('.igra-dvoboj-ishod-veza') : opet).focus({ preventScroll: true });
  }

  /** Gumb „Podijeli rezultat" (slika iz `js/igra-kartica.js`); null ako modul nije stigao. */
  function crtajPodijeli(cilj, o, km) {
    var K = window.SokratIgraKartica;
    if (!K) return null;
    var s = igra.stanje;
    var podaci = { predmetId: igra.sid, predmetIme: SokratCatalog.getSubject(igra.sid).name, km: s.km,
      stanica: cilj && s.km >= cilj.km ? cilj.ime : o.ovdje.ime, cilj: !!(cilj && s.km >= cilj.km),
      tocnih: s.tocnih, pitanja: s.broj, ime: null, izazov: !!izazovBroj(), karta: karta };   // ime: null — kartica crta `p.ime` samo ako stigne; nadimak se ovdje (još) ne prosljeđuje
    var w = el('div', 'igra-podijeli');
    var b = el('button', 'igra-gumb igra-gumb--drugi igra-podijeli-rezultat', t('igra.shareResult'));
    b.type = 'button';
    b.addEventListener('click', function () {
      if (b.disabled) return;
      b.disabled = true;
      var params = { predmet: podaci.predmetId, izazov: podaci.izazov ? 1 : 0 };   // nikad km, nadimak ni link
      metrika('igra_podijeli', params);
      K.podijeli(podaci, w).then(function (nacin) {
        b.disabled = false;
        metrika('igra_podijeli_ishod', { predmet: params.predmet, nacin: nacin });
      }, function () { b.disabled = false; });
    });
    w.appendChild(b);
    // gotova slika = dijeljenje unutar geste; crta se u mirovanju da ne trza let od 1,2 s. Klik prije toga crta odmah
    // (`nacrtaj` je keširan po podacima pa se ne crta dvaput); napuštena ploča ne crta ništa.
    function unaprijed() { if (w.isConnected) K.nacrtaj(podaci).catch(function () { /* greška se pokaže tek na klik */ }); }
    if (typeof requestIdleCallback === 'function') requestIdleCallback(unaprijed, { timeout: 2500 });
    else setTimeout(unaprijed, 1300);
    return w;
  }

  /** Kraj izazova (prijavljen): objava u zajednici predmeta. Obrazac i upis su u `js/mreza-rezultat.js`. */
  function crtajObjavu(run, sid) {
    var w = el('div', 'igra-podijeli igra-objavi');
    var b = el('button', 'igra-gumb igra-gumb--drugi igra-objavi-rezultat', t('mreza.rezultat.objavi'));
    b.type = 'button';
    var poruka = el('p', 'igra-mjesto-dana-opis');
    poruka.setAttribute('role', 'status');
    b.addEventListener('click', function () {
      if (b.disabled) return;
      b.disabled = true;
      poruka.textContent = '';
      SokratLoad.paket('mreza').then(function () {
        if (!w.isConnected) return;
        window.SokratMrezaRezultat.otvori(w, run, function (nova) { if (nova) metrika('igra_objavljen_rezultat', { predmet: sid }); });
      }).catch(function (e) {
        console.warn('[igra] objava rezultata', e);
        b.disabled = false;
        poruka.textContent = t('mreza.objavi.errMreza');
      });
    });
    w.appendChild(b);
    w.appendChild(poruka);
    return w;
  }

  /** Lekcija za vezu s kraja: ona s najviše promašaja u ovoj igri; inače `final`/prva iz kataloga. null = ne crtaj. */
  function lekcijaKraja() {
    var poLekciji = {}, najbolja = null;
    ((igra.stanje && igra.stanje.povijest) || []).forEach(function (z) {
      if (!z || z.tocno) return;
      var p = (igra.bazen || []).filter(function (b) { return b.kljuc === z.kljuc; })[0];
      if (!p || !p.lekcija) return;
      poLekciji[p.lekcija] = (poLekciji[p.lekcija] || 0) + 1;
      if (!najbolja || poLekciji[p.lekcija] > poLekciji[najbolja]) najbolja = p.lekcija;
    });
    if (najbolja) return najbolja;
    var izvor = izvorLekcija(igra.sid);
    if (izvor.length) return izvor[0].id;   // `final` ako postoji (izvorLekcija ga vraća samog), inače prva
    return null;
  }

  /** Kartice / kviz tog predmeta jednim dodirom (pravi href; klik = metrika pa navigacija). */
  function crtajUGradivo(lekcija) {
    if (!lekcija) return null;
    var sid = igra.sid;
    var w = el('div', 'igra-u-gradivo');
    [['flashcards', 'igra.endFlashcards'], ['quiz', 'igra.endQuiz']].forEach(function (m) {
      var a = el('a', 'igra-u-gradivo-veza', t(m[1]));
      a.dataset.mod = m[0];
      a.href = '#/subject/' + encodeURIComponent(sid) + '/' + encodeURIComponent(lekcija) + '/' + m[0];
      a.addEventListener('click', function (e) {
        e.preventDefault();
        metrika('igra_u_gradivo', { predmet: sid, odakle: 'kraj', mod: m[0] });
        navigateTo('study', { subject: sid, lesson: lekcija, section: m[0] });
      });
      w.appendChild(a);
    });
    return w;
  }

  /** Kraj izazova: prijavljeni vidi svoje mjesto danas, gost gdje BI bio (i kako da ostane). */
  function crtajMjesto() {
    var w = el('div', 'igra-mjesto-dana');
    var m = igra.mjesto;
    if (igra.server.gost) {
      if (m) w.appendChild(el('p', 'igra-mjesto-dana-tekst', fmt('igra.wouldBe', { n: m.mjesto, od: m.od })));
      w.appendChild(el('p', 'igra-mjesto-dana-opis', t('igra.guestNote')));
      var prijava = el('button', 'igra-gumb', t('igra.signInToStay'));
      prijava.type = 'button';
      prijava.addEventListener('click', function () {
        metrika('igra_prijava_s_kraja', { predmet: igra.sid });
        if (typeof SokratAuth !== 'undefined' && SokratAuth.openModal) SokratAuth.openModal();
      });
      w.appendChild(prijava);
    } else if (igra.server.izazov) {
      if (m) w.appendChild(el('p', 'igra-mjesto-dana-tekst', fmt('igra.rankToday', { n: m.mjesto, od: m.od })));
    } else {
      w.appendChild(el('p', 'igra-mjesto-dana-opis', t('igra.practiceNote')));
    }
    return w;
  }

  function ponoviPut() {
    var pov = igra.stanje.povijest;
    var i = 0, acc = 0;
    kamera.km = 0;
    var korak = function () {
      if (i >= pov.length) { dom.oblacic.classList.remove('je-vidljiv'); putuj(acc, acc, pregledZoom(), 900); return; }
      var z = pov[i];
      pokaziOblacic(i + 1, z.razina, z);
      var od = acc;
      acc += z.km;
      i++;
      putuj(od, acc, ZOOM_PRATI, z.tocno ? Math.round(trajanjeLeta(z.km) * 0.6) : 450, function () { setTimeout(korak, 300); });
    };
    putuj(0, 0, ZOOM_PRATI, 600, korak);
  }

  // ── 4) LJESTVICA (faza 3) ──────────────────────────────────────────────────────────────────
  // Poredak računa baza (`game_leaderboard`); ovdje se samo crta. Ime = `handle` ako ga korisnik ima,
  // inače „Igrač" (Leon 15.12.). Tekst iz baze ide ISKLJUČIVO kroz `textContent`.
  var RAZDOBLJA = [['dan', 'igra.lbToday'], ['tjedan', 'igra.lbWeek'], ['sve', 'igra.lbAll']];
  function crtajLjestvicu(sid, razdoblje) {
    ocisti();
    root.innerHTML = '';
    var w = el('div', 'igra-izbor igra-ljestvica');
    var glava = el('header', 'igra-glava');
    glava.appendChild(el('p', 'igra-nadnaslov', SokratCatalog.getSubject(sid).name));
    glava.appendChild(el('h1', 'igra-naslov', t('igra.leaderboard')));
    w.appendChild(glava);
    var tabovi = el('div', 'igra-godine');
    tabovi.setAttribute('role', 'tablist');
    tabovi.setAttribute('aria-label', t('igra.leaderboard'));
    RAZDOBLJA.forEach(function (r) {
      var b = el('button', 'igra-godina', t(r[1]));
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(r[0] === razdoblje));
      b.dataset.razdoblje = r[0];
      b.addEventListener('click', function () { crtajLjestvicu(sid, r[0]); });
      tabovi.appendChild(b);
    });
    w.appendChild(tabovi);
    var popis = el('ol', 'igra-lj-popis');
    popis.setAttribute('aria-busy', 'true');
    w.appendChild(popis);
    var igraj = el('button', 'igra-gumb', t('igra.playChallenge'));
    igraj.type = 'button';
    igraj.addEventListener('click', function () { navigateTo('igra', { subject: sid }); });
    w.appendChild(igraj);
    var natrag = el('button', 'igra-gumb igra-gumb--tekst', t('igra.otherSubject'));
    natrag.type = 'button';
    natrag.addEventListener('click', function () { navigateTo('igra', {}); });
    w.appendChild(natrag);
    root.appendChild(w);

    cekajKlijenta(3000).then(function () {
      return rpcIgre('game_leaderboard', { p_subject: sid, p_razdoblje: razdoblje });
    }).then(function (d) {
      popis.removeAttribute('aria-busy');
      var redovi = (d && d.redovi) || [];
      if (!redovi.length) {
        popis.replaceWith(el('p', 'igra-uvod igra-lj-prazno', t(razdoblje === 'dan' ? 'igra.lbEmptyToday' : 'igra.lbEmpty')));
      }
      var redak = function (r) {
        var li = el('li', 'igra-lj-red' + (r.ja ? ' je-ja' : ''));
        li.appendChild(el('span', 'igra-lj-mjesto', String(r.mjesto)));
        li.appendChild(el('span', 'igra-lj-ime' + (r.ime ? '' : ' je-bez-imena'), r.ime ? '@' + r.ime : t('igra.player')));
        li.appendChild(el('span', 'igra-lj-km', r.km + ' km'));
        return li;
      };
      redovi.forEach(function (r) { popis.appendChild(redak(r)); });
      var ja = d && d.ja;
      if (ja && !redovi.some(function (r) { return r.ja; })) {
        popis.appendChild(el('li', 'igra-lj-razmak', '…'));
        popis.appendChild(redak({ mjesto: ja.mjesto, ime: ja.ime, km: ja.km, ja: true }));
      }
      var opis = ja ? (ja.ime ? null : t('igra.lbNoHandle')) : t('igra.lbGuest');
      if (opis) w.insertBefore(el('p', 'igra-mjesto-dana-opis igra-lj-napomena', opis), igraj);
    }).catch(function (e) {
      console.warn('[igra] ljestvica', e);
      popis.replaceWith(el('p', 'igra-uvod igra-lj-prazno', t('igra.lbUnavailable')));
    });
  }

  // ── 5) NAPREDAK PRIJAVLJENOG (faza 3, cigla 3/4) ───────────────────────────────────────────
  // Sve zbraja baza (`game_my_progress`); ovdje se samo crta. Pitanja koja je korisnik promašio stižu kao
  // KLJUČ (hash teksta) — tekst i točan odgovor traže se u javnom gradivu predmeta istim hashom.
  // ⚠️ Tekst pitanja i odgovora je PODATAK → samo `textContent` (el()), nikad innerHTML.
  var ulazVezan = false;
  var napredakKorisnik = null;  // tko je bio prijavljen kad je napredak crtan; promjena = precrtaj (prijava/odjava)
  var napredakSeq = 0;          // svako crtanje napretka dobiva broj; kasni odgovor starijeg crtanja se odbacuje
  var napredakPodaci = null;   // zadnji uspješan odgovor + gradivo, za precrtavanje pri promjeni jezika

  function trenutniKorisnik() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null; }
  /** Id prijavljenog ili null. `getUser()` zna tek kad stigne događaj sesije, pa se na prazno pita i klijent. */
  function idPrijavljenog() {
    var u = trenutniKorisnik();
    if (u && u.id) return Promise.resolve(u.id);
    var c = klijent();
    if (!c || !c.auth || !c.auth.getSession) return Promise.resolve(null);
    return Promise.resolve(c.auth.getSession()).then(function (r) {
      var se = r && r.data && r.data.session;
      return se && se.user && se.user.id ? se.user.id : null;
    }).catch(function () { return null; });
  }
  /** Poveznica „Moj napredak" (izbor, kraj izazova). */
  function napredakVeza() {
    var a = el('a', 'igra-napredak-ulaz', t('igra.progressLink'));
    a.href = '#/igra/napredak';
    a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('igra', { napredak: true }); });
    return a;
  }
  /** Ulaz na izboru igre: samo prijavljenom; idempotentno (poziva se i pri promjeni prijave). */
  function osvjeziUlaz(w) {
    if (!w) return;
    var ima = w.querySelector('.igra-napredak-ulaz');
    var user = !!trenutniKorisnik();
    if (user && !ima) {
      var glava = w.querySelector('.igra-glava');
      var v = napredakVeza();
      if (glava && glava.nextSibling) w.insertBefore(v, glava.nextSibling); else w.appendChild(v);
    } else if (!user && ima) ima.remove();
    // lige: poveznica je vidljiva i gostu (ruta mu pokaže poziv na prijavu, bez poziva baze)
    if (LIGE_UKLJUCENE && !w.querySelector('.igra-lige-ulaz')) {
      var gl = w.querySelector('.igra-glava');
      if (gl) w.insertBefore(ligeVeza(), (w.querySelector('.igra-napredak-ulaz') || gl).nextSibling); else w.appendChild(ligeVeza());
    }
  }

  function imePredmeta(id) {
    var s = (typeof SokratCatalog !== 'undefined') ? SokratCatalog.getSubject(id) : null;
    return s && s.name ? s.name : id;
  }
  function datum(dan) {
    var d = new Date(String(dan) + 'T12:00:00');
    if (isNaN(d.getTime())) return String(dan || '');
    var l = ({ hr: 'hr-HR', it: 'it-IT', de: 'de-DE' })[typeof window.getUiLang === 'function' ? window.getUiLang() : ''] || 'en-GB';
    return d.toLocaleDateString(l, { day: 'numeric', month: 'numeric' });
  }
  /** Gradivo jednog predmeta kao mapa ključ → { q, lekcija }. Lekcija je `final` ako postoji, inače ona u kojoj je pitanje. */
  function gradivoPoKljucu(sid) {
    var sub = SokratCatalog.getSubject(sid);
    if (!sub || !window.SokratContent || !window.crypto || !crypto.subtle) return Promise.resolve({});
    return Promise.all(izvorLekcija(sid).map(function (l) {
      return Promise.resolve(window.SokratContent.loadLesson(sid, l.id)).then(function (d) { return { l: l.id, d: d }; }).catch(function () { return null; });
    })).then(function (podaci) {
      var pitanja = [];
      podaci.forEach(function (p) {
        if (!p || !p.d) return;
        Object.keys(p.d).forEach(function (kat) {
          var c = p.d[kat];
          if (!c || typeof c !== 'object' || !Array.isArray(c.quiz)) return;
          c.quiz.forEach(function (q) {
            if (!q || !q.question || !Array.isArray(q.options) || q.options[q.correct] == null) return;
            pitanja.push({ q: q, lekcija: p.l });
          });
        });
      });
      return Promise.all(pitanja.map(function (p) { return kljucTeksta(String(p.q.question)); })).then(function (kljucevi) {
        var mapa = {};
        pitanja.forEach(function (p, i) { if (!mapa[kljucevi[i]]) mapa[kljucevi[i]] = p; });
        return mapa;
      });
    }).catch(function () { return {}; });
  }

  function crtajNapredak() {
    ocisti();
    root.innerHTML = '';
    var w = el('div', 'igra-izbor igra-napredak');
    var glava = el('header', 'igra-glava');
    glava.appendChild(el('p', 'igra-nadnaslov', t('igra.kicker')));
    glava.appendChild(el('h1', 'igra-naslov', t('igra.progressTitle')));
    w.appendChild(glava);
    if (LIGE_UKLJUCENE) w.appendChild(ligeVeza());
    var sadrzaj = el('div', 'igra-napredak-sadrzaj');
    sadrzaj.appendChild(el('p', 'igra-ucitavanje', t('igra.loading')));
    w.appendChild(sadrzaj);
    var drugi = el('button', 'igra-gumb igra-gumb--tekst', t('igra.otherSubject'));
    drugi.type = 'button';
    drugi.addEventListener('click', function () { navigateTo('igra', {}); });
    w.appendChild(drugi);
    root.appendChild(w);
    napredakPodaci = null;
    napredakKorisnik = undefined;   // nepoznat dok se sesija ne razriješi
    var seq = ++napredakSeq;
    function zivo() { return seq === napredakSeq && sadrzaj.isConnected; }

    function prazno(kljuc, veza) {
      sadrzaj.innerHTML = '';
      var p = el('div', 'igra-napredak-prazno');
      p.appendChild(el('p', 'igra-uvod', t(kljuc)));
      if (veza) p.appendChild(veza);
      sadrzaj.appendChild(p);
    }
    function igrajPrvu() {
      var a = el('a', 'igra-gumb igra-gumb--poveznica', t('igra.playFirst'));
      a.href = '#/igra';
      a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('igra', {}); });
      return a;
    }

    cekajKlijenta(3000).then(idPrijavljenog).then(function (uid) {
      if (!zivo()) return;
      napredakKorisnik = uid;
      if (!uid) {
        sadrzaj.innerHTML = '';
        var g = el('div', 'igra-napredak-gost');
        g.appendChild(el('p', 'igra-uvod', t('igra.progGuest')));
        var b = el('button', 'igra-gumb', t('igra.progSignIn'));
        b.type = 'button';
        b.addEventListener('click', function () { if (typeof SokratAuth !== 'undefined' && SokratAuth.openModal) SokratAuth.openModal(); });
        g.appendChild(b);
        sadrzaj.appendChild(g);
        return;
      }
      return rpcIgre('game_my_progress', { p_subject: null }).then(function (d) {
        if (!zivo()) return;
        d = d || {};
        var predmeti = d.predmeti || [], igre = d.igre || [], promaseno = d.promaseno || [];
        if (!predmeti.length && !igre.length && !promaseno.length) { prazno('igra.progEmpty', igrajPrvu()); return; }
        var ids = [];
        promaseno.forEach(function (m) { if (ids.indexOf(m.predmet) < 0 && SokratCatalog.getSubject(m.predmet)) ids.push(m.predmet); });
        var dvoboji = rpcIgre('game_my_duels', {}).then(function (r) { return Array.isArray(r) ? r : []; }).catch(function () { return []; });
        return Promise.all([Promise.all(ids.map(gradivoPoKljucu)), dvoboji]).then(function (rr) {
          if (!zivo()) return;
          var mape = rr[0];
          var gradivo = {};
          ids.forEach(function (id, i) { gradivo[id] = mape[i]; });
          napredakPodaci = { d: d, gradivo: gradivo, dvoboji: rr[1] };
          crtajNapredakSadrzaj(sadrzaj, napredakPodaci);
        });
      });
    }).catch(function (e) {
      if (!zivo()) return;
      console.warn('[igra] napredak', e);
      prazno('igra.progUnavailable');
    });
  }

  function crtajNapredakSadrzaj(sadrzaj, pod) {
    var d = pod.d;
    sadrzaj.innerHTML = '';
    var niz = d.niz || { trenutni: 0, najdulji: 0, danas_igrao: false };
    var nz = el('div', 'igra-niz');
    nz.appendChild(el('p', 'igra-niz-broj', fmt('igra.streak', { n: niz.trenutni || 0, m: niz.najdulji || 0 })));
    nz.appendChild(el('p', 'igra-niz-opis', niz.danas_igrao ? t('igra.streakToday') : ((niz.trenutni || 0) > 0 ? t('igra.streakKeep') : t('igra.streakStart'))));
    sadrzaj.appendChild(nz);

    function odjeljak(kljuc) { var h = el('h2', 'igra-napredak-naslov', t(kljuc)); sadrzaj.appendChild(h); }

    var predmeti = d.predmeti || [];
    if (predmeti.length) {
      odjeljak('igra.progSubjects');
      var lp = el('div', 'igra-predmeti');
      predmeti.forEach(function (p) {
        var kart = el('div', 'igra-napredak-predmet');
        kart.appendChild(el('span', 'igra-predmet-ime', imePredmeta(p.predmet)));
        kart.appendChild(el('span', 'igra-predmet-rekord', fmt('igra.progBest', { km: p.rekord || 0, n: p.igara || 0 })));
        var a = el('a', 'igra-napredak-igraj', t('igra.playAgain'));
        a.href = '#/igra/' + encodeURIComponent(p.predmet);
        a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('igra', { subject: p.predmet }); });
        kart.appendChild(a);
        lp.appendChild(kart);
      });
      sadrzaj.appendChild(lp);
    }

    var igre = d.igre || [];
    if (igre.length) {
      odjeljak('igra.progRecent');
      var ul = el('ul', 'igra-napredak-igre');
      igre.forEach(function (g) {
        var li = el('li', 'igra-napredak-igra');
        li.appendChild(el('span', 'igra-napredak-igra-ime', imePredmeta(g.predmet)));
        li.appendChild(el('span', 'igra-napredak-igra-opis',
          datum(g.dan) + ' · ' + (g.km || 0) + ' km · ' + (g.tocnih || 0) + '/' + (g.pitanja || 0) + (g.izazov ? ' · ' + t('igra.progChallenge') : '')));
        ul.appendChild(li);
      });
      sadrzaj.appendChild(ul);
    }

    var dvoboji = pod.dvoboji || [];
    if (dvoboji.length) {
      var dsek = el('div', 'igra-dvoboji');
      dsek.appendChild(el('h2', 'igra-napredak-naslov', t('igra.duelsTitle')));
      dvoboji.forEach(function (x) {
        if (!x || !DVOBOJ_UUID.test(String(x.dvoboj))) return;
        var a = el('a', 'igra-predmet igra-dvoboj-stavka');
        a.href = '#/igra/dvoboj/' + encodeURIComponent(x.dvoboj);
        a.appendChild(el('span', 'igra-predmet-ime', imePredmeta(x.predmet) + ' · ' + (x.drugi ? '@' + x.drugi : t('igra.player'))));
        a.appendChild(el('span', 'igra-predmet-rekord', t(DVOBOJ_STANJE[x.stanje] || 'igra.duelStateWaiting')));
        a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('igra', { dvoboj: String(x.dvoboj) }); });
        dsek.appendChild(a);
      });
      if (dsek.querySelector('.igra-dvoboj-stavka')) sadrzaj.appendChild(dsek);
    }

    var promaseno = d.promaseno || [];
    var nasao = 0, nema = 0;
    var lm = el('ul', 'igra-promaseno');
    promaseno.forEach(function (m) {
      var p = pod.gradivo[m.predmet] && pod.gradivo[m.predmet][m.kljuc];
      if (!p) { nema++; return; }
      nasao++;
      var li = el('li', 'igra-promaseno-stavka');
      li.appendChild(el('p', 'igra-promaseno-pitanje', String(p.q.question)));
      li.appendChild(el('p', 'igra-promaseno-odgovor', fmt('igra.correctAnswer', { odg: String(p.q.options[p.q.correct]) })));
      li.appendChild(el('p', 'igra-promaseno-meta', imePredmeta(m.predmet) + (m.puta > 1 ? ' · ' + fmt('igra.missedTimes', { n: m.puta }) : '')));
      var a = el('a', 'igra-promaseno-kviz', t('igra.practiceQuiz'));
      a.href = '#/subject/' + encodeURIComponent(m.predmet) + '/' + encodeURIComponent(p.lekcija) + '/quiz';
      a.addEventListener('click', function (e) { e.preventDefault(); metrika('igra_u_gradivo', { predmet: m.predmet, odakle: 'napredak' }); navigateTo('study', { subject: m.predmet, lesson: p.lekcija, section: 'quiz' }); });
      li.appendChild(a);
      lm.appendChild(li);
    });
    if (nasao) {
      odjeljak('igra.progMissed');
      sadrzaj.appendChild(lm);
      if (typeof window.renderMath === 'function') window.renderMath(lm);
    }
    if (nema) sadrzaj.appendChild(el('p', 'igra-napredak-napomena', fmt('igra.progGone', { n: nema })));
  }

  // ── 6) LIGE (faza 4, cigla 4/2) ────────────────────────────────────────────────────────────
  // Liga = predmet + kod od 6 znakova; NEMA slobodnog teksta (ime lige ne postoji). Poredak i članstvo
  // računa baza (`game_league_*`); ovdje se samo crta. Jedini tuđi tekst je `handle` → samo `textContent`.
  // Gost NE zove bazu: vidi poziv na prijavu.
  var KOD_OBLIK = /^[A-HJ-NP-Z2-9]{6}$/;
  var ligeSeq = 0;
  var ligeKorisnik;        // tko je bio prijavljen pri zadnjem crtanju (undefined = još nepoznato)
  var ligeObnovi = null;   // zadnji crtač lige (prijava/odjava ga zove ponovno)

  function ligeVeza() {
    var a = el('a', 'igra-lige-ulaz', t('igra.leaguesLink'));
    a.href = '#/igra/lige';
    a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('igra', { lige: true }); });
    return a;
  }
  function ligaGost(w, klasa, kljuc) {
    var g = el('div', 'igra-liga-prijava' + (klasa ? ' ' + klasa : ''));
    g.appendChild(el('p', 'igra-uvod', t(kljuc || 'igra.leagueGuest')));
    var b = el('button', 'igra-gumb', t('igra.progSignIn'));
    b.type = 'button';
    b.addEventListener('click', function () { if (typeof SokratAuth !== 'undefined' && SokratAuth.openModal) SokratAuth.openModal(); });
    g.appendChild(b);
    w.appendChild(g);
  }
  function ligaOkvir(klasa, naslov) {
    ocisti();
    root.innerHTML = '';
    var w = el('div', 'igra-izbor ' + klasa);
    var glava = el('header', 'igra-glava');
    glava.appendChild(el('p', 'igra-nadnaslov', t('igra.kicker')));
    glava.appendChild(el('h1', 'igra-naslov', naslov));
    w.appendChild(glava);
    root.appendChild(w);
    return w;
  }
  function ligaNatrag(w, kamo) {
    var b = el('button', 'igra-gumb igra-gumb--tekst', t(kamo ? 'igra.leaguesBack' : 'igra.otherSubject'));
    b.type = 'button';
    b.addEventListener('click', function () { navigateTo('igra', kamo ? { lige: true } : {}); });
    w.appendChild(b);
  }
  function ligaGreska(e) {
    if (e && e.code === '22023') return 'igra.leagueBadSubject';
    return (e && e.code === '53400') ? 'igra.leagueWait' : 'igra.leagueUnavailable';
  }
  /** Predmeti za osnivanje: svi iz kataloga, grupirani po programu; opcija = id predmeta. */
  /** Id-ovi predmeta koji postoje u bazi (`subject_content`; `game_league_create` ostalo odbija s 22023). Nema = null → puni popis. */
  function predmetiUBazi() {
    var c = klijent();
    if (!c) return Promise.resolve(null);
    var upit = Promise.resolve(c.from('subject_content').select('subject_id')).then(function (res) {
      if (!res || res.error || !Array.isArray(res.data) || !res.data.length) return null;
      var m = {};
      res.data.forEach(function (r) { if (r && r.subject_id) m[r.subject_id] = 1; });
      return m;
    });
    var rok = new Promise(function (ok) { setTimeout(function () { ok(null); }, 4000); });
    return Promise.race([upit, rok]).catch(function () { return null; });
  }
  function predmetiZaLigu(sel, uBazi) {
    var viden = {};
    SokratCatalog.faculties().forEach(function (f) {
      SokratCatalog.programsOf(f.id).forEach(function (p) {
        var grupa = document.createElement('optgroup');
        grupa.label = kratko(f) + ' · ' + p.name;
        SokratCatalog.yearsOf(p.id).forEach(function (g) {
          SokratCatalog.subjectsOf(p.id, g).forEach(function (s) {
            if (viden[s.id] || (uBazi && !uBazi[s.id])) return;
            viden[s.id] = 1;
            var o = document.createElement('option');
            o.value = s.id;
            o.textContent = s.name;
            grupa.appendChild(o);
          });
        });
        if (grupa.children.length) sel.appendChild(grupa);
      });
    });
  }

  function crtajLige() {
    var seq = ++ligeSeq;
    ligeObnovi = crtajLige;
    var w = ligaOkvir('igra-lige', t('igra.leaguesTitle'));
    var sad = el('div', 'igra-liga-sadrzaj');
    w.appendChild(sad);
    sad.appendChild(el('p', 'igra-ucitavanje', t('igra.loading')));
    ligaNatrag(w, false);
    function zivo() { return seq === ligeSeq && sad.isConnected; }

    cekajKlijenta(3000).then(idPrijavljenog).then(function (uid) {
      if (!zivo()) return;
      ligeKorisnik = uid;
      sad.innerHTML = '';
      if (!uid) { ligaGost(sad); return; }
      var poruka = el('p', 'igra-liga-poruka igra-mjesto-dana-opis');
      poruka.setAttribute('role', 'status');
      var lista = el('div', 'igra-predmeti');

      var forma = el('form', 'igra-liga-ulaz');
      var lab = el('label', 'igra-napredak-naslov', t('igra.leagueJoinTitle'));
      var inp = el('input', 'igra-liga-kod');
      inp.type = 'text';
      inp.maxLength = 6;
      inp.autocomplete = 'off';
      inp.setAttribute('autocapitalize', 'characters');
      inp.setAttribute('autocorrect', 'off');
      inp.spellcheck = false;
      inp.id = 'igraLigaKod';
      inp.setAttribute('placeholder', t('igra.leagueCodePh'));
      lab.setAttribute('for', 'igraLigaKod');
      var ul = el('button', 'igra-gumb', t('igra.leagueJoin'));
      ul.type = 'submit';
      forma.appendChild(lab); forma.appendChild(inp); forma.appendChild(ul);
      forma.addEventListener('submit', function (e) {
        e.preventDefault();
        var kod = inp.value.trim().toUpperCase();
        if (!KOD_OBLIK.test(kod)) { poruka.textContent = t('igra.leagueBadCode'); return; }
        navigateTo('igra', { liga: kod });
      });

      var osnuj = el('div', 'igra-liga-osnivanje');
      var ob = el('button', 'igra-gumb igra-gumb--drugi igra-liga-osnuj', t('igra.leagueCreate'));
      ob.type = 'button';
      var oblast = el('div', 'igra-liga-osnuj-forma');
      oblast.hidden = true;
      var sel = el('select', 'igra-liga-predmet');
      sel.setAttribute('aria-label', t('igra.leagueSubject'));
      predmetiUBazi().then(function (m) { predmetiZaLigu(sel, m); });
      var pot = el('button', 'igra-gumb igra-liga-osnuj-potvrdi', t('igra.leagueCreateGo'));
      pot.type = 'button';
      oblast.appendChild(sel); oblast.appendChild(pot);
      ob.setAttribute('aria-expanded', 'false');
      ob.addEventListener('click', function () {
        oblast.hidden = !oblast.hidden;
        ob.setAttribute('aria-expanded', String(!oblast.hidden));
        if (!oblast.hidden) sel.focus();
      });
      pot.addEventListener('click', function () {
        if (!sel.value) return;
        pot.disabled = true;
        poruka.textContent = '';
        var predmetLige = sel.value;
        rpcIgre('game_league_create', { p_subject: sel.value }, 10000).then(function (d) {
          if (!d || !d.kod) throw new Error('bez_koda');
          metrika('igra_liga_osnovana', { predmet: predmetLige });
          navigateTo('igra', { liga: String(d.kod) });
        }).catch(function (e) {
          console.warn('[igra] liga osnivanje', e);
          pot.disabled = false;
          poruka.textContent = t(ligaGreska(e));
        });
      });

      var moje = el('div', 'igra-liga-moje');
      moje.appendChild(el('h2', 'igra-napredak-naslov', t('igra.leaguesMine')));
      moje.appendChild(lista);
      sad.appendChild(moje);
      osnuj.appendChild(ob); osnuj.appendChild(oblast);
      sad.appendChild(osnuj);
      sad.appendChild(forma);
      sad.appendChild(poruka);

      return rpcIgre('game_my_leagues', {}).then(function (d) {
        if (!zivo()) return;
        var niz = Array.isArray(d) ? d : [];
        if (!niz.length) { lista.appendChild(el('p', 'igra-uvod', t('igra.leaguesNone'))); return; }
        niz.forEach(function (l) {
          var a = el('a', 'igra-predmet igra-liga-stavka');
          a.dataset.kod = String(l.kod);
          a.href = '#/igra/liga/' + encodeURIComponent(l.kod);
          a.appendChild(el('span', 'igra-predmet-ime', imePredmeta(l.predmet) + ' · ' + l.kod));
          a.appendChild(el('span', 'igra-predmet-rekord', fmt('igra.leagueMembers', { n: l.clanova || 0 })));
          a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('igra', { liga: String(l.kod) }); });
          lista.appendChild(a);
        });
      }).catch(function (e) {
        if (!zivo()) return;
        console.warn('[igra] moje lige', e);
        lista.appendChild(el('p', 'igra-uvod', t('igra.leagueUnavailable')));
      });
    }).catch(function (e) {
      if (!zivo()) return;
      console.warn('[igra] lige', e);
      sad.innerHTML = '';
      sad.appendChild(el('p', 'igra-uvod igra-liga-poruka', t('igra.leagueUnavailable')));
    });
  }

  function crtajLigu(kodUlaz) {
    var seq = ++ligeSeq;
    var kod = String(kodUlaz || '').toUpperCase();
    ligeObnovi = function () { crtajLigu(kod); };
    var w = ligaOkvir('igra-liga', t('igra.leagueTitle'));
    var naslov = w.querySelector('.igra-naslov');
    if (KOD_OBLIK.test(kod)) w.querySelector('.igra-glava').appendChild(el('p', 'igra-liga-kod-oznaka', kod));
    var sad = el('div', 'igra-liga-sadrzaj');
    w.appendChild(sad);
    ligaNatrag(w, true);
    function zivo() { return seq === ligeSeq && sad.isConnected; }

    if (!KOD_OBLIK.test(kod)) {
      var bp = el('p', 'igra-uvod igra-liga-poruka', t('igra.leagueBadCode'));
      bp.setAttribute('role', 'status');
      sad.appendChild(bp);
      return;
    }
    sad.appendChild(el('p', 'igra-ucitavanje', t('igra.loading')));

    function nacrtaj(liga, razdoblje) {
      sad.innerHTML = '';
      var imeP = imePredmeta(liga.predmet);
      naslov.textContent = imeP;
      var poruka = el('p', 'igra-liga-poruka igra-mjesto-dana-opis');
      poruka.setAttribute('role', 'status');

      var tabovi = el('div', 'igra-godine');
      RAZDOBLJA.forEach(function (r) {
        var b = el('button', 'igra-godina igra-liga-razdoblje', t(r[1]));
        b.type = 'button';
        b.dataset.razdoblje = r[0];
        b.setAttribute('aria-pressed', String(r[0] === razdoblje));
        b.addEventListener('click', function () { ucitaj(r[0]); });
        tabovi.appendChild(b);
      });
      sad.appendChild(tabovi);
      var popis = el('ol', 'igra-lj-popis igra-liga-ljestvica');
      popis.setAttribute('aria-busy', 'true');
      sad.appendChild(popis);
      var meta = el('p', 'igra-mjesto-dana-opis igra-liga-meta');
      sad.appendChild(meta);

      var podijeli = el('button', 'igra-gumb igra-liga-podijeli', t('igra.leagueShare'));
      podijeli.type = 'button';
      podijeli.addEventListener('click', function () {
        var url = location.origin + '/#/igra/liga/' + kod;
        if (navigator.share) {
          Promise.resolve(navigator.share({ url: url, title: imeP + ' · ' + kod })).catch(function () { /* odustao */ });
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { poruka.textContent = t('igra.leagueCopied'); }, function () { poruka.textContent = url; });
        } else { poruka.textContent = url; }
      });
      var izadi = el('button', 'igra-gumb igra-gumb--drugi igra-liga-izadi', t('igra.leagueLeave'));
      izadi.type = 'button';
      izadi.addEventListener('click', function () {
        if (izadi.disabled) return;
        izadi.disabled = true;
        var radi = typeof window.askConfirm === 'function'
          ? window.askConfirm({ title: t('igra.leagueLeaveTitle'), message: t('igra.leagueLeaveMsg'), confirmText: t('igra.leagueLeave'), danger: true })
          : Promise.resolve(true);
        Promise.resolve(radi).then(function (ok) {
          if (!ok) { izadi.disabled = false; return; }
          return rpcIgre('game_league_leave', { p_league: liga.liga }, 10000).then(function () { metrika('igra_liga_izlaz', { predmet: liga.predmet }); navigateTo('igra', { lige: true }); });
        }).catch(function (e) { console.warn('[igra] liga izlaz', e); izadi.disabled = false; poruka.textContent = t(ligaGreska(e)); });
      });
      sad.appendChild(podijeli);
      sad.appendChild(izadi);
      sad.appendChild(poruka);

      var razSeq = 0;
      function ucitaj(r) {
        var moj = ++razSeq;
        tabovi.querySelectorAll('.igra-liga-razdoblje').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.razdoblje === r)); });
        popis.setAttribute('aria-busy', 'true');
        rpcIgre('game_league_board', { p_league: liga.liga, p_razdoblje: r }).then(function (d) {
          if (!zivo() || moj !== razSeq) return;
          popis.removeAttribute('aria-busy');
          popis.innerHTML = '';
          d = d || {};
          meta.textContent = fmt('igra.leagueMembers', { n: d.clanova || 0 });
          (d.redovi || []).forEach(function (x) {
            var li = el('li', 'igra-lj-red igra-liga-red' + (x.ja ? ' je-ja' : ''));
            li.dataset.clan = String(x.clan);
            li.appendChild(el('span', 'igra-lj-mjesto', String(x.mjesto)));
            var im = el('span', 'igra-lj-ime' + (x.ime ? '' : ' je-bez-imena'), x.ime ? '@' + x.ime : t('igra.player'));
            if (x.vlasnik) im.appendChild(el('span', 'igra-liga-vlasnik-oznaka', t('igra.leagueOwner')));
            li.appendChild(im);
            li.appendChild(el('span', 'igra-lj-km', x.km + ' km'));
            if (d.vlasnik && !x.ja) {
              var ib = el('button', 'igra-liga-izbaci', t('igra.leagueKick'));
              ib.type = 'button';
              ib.dataset.clan = String(x.clan);
              ib.addEventListener('click', function () {
                if (ib.disabled) return;
                ib.disabled = true;
                var radi = typeof window.askConfirm === 'function'
                  ? window.askConfirm({ title: t('igra.leagueKickTitle'), message: t('igra.leagueKickMsg'), confirmText: t('igra.leagueKick'), danger: true })
                  : Promise.resolve(true);
                Promise.resolve(radi).then(function (ok) {
                  if (!ok) { ib.disabled = false; return; }
                  return rpcIgre('game_league_kick', { p_league: liga.liga, p_clan: x.clan }, 10000).then(function () { metrika('igra_liga_izbacen_clan', { predmet: liga.predmet }); if (zivo()) ucitaj(r); });
                }).catch(function (e) { console.warn('[igra] liga izbacivanje', e); ib.disabled = false; poruka.textContent = t(ligaGreska(e)); });
              });
              li.appendChild(ib);
            }
            popis.appendChild(li);
          });
          if (!(d.redovi || []).length) popis.appendChild(el('li', 'igra-lj-razmak', t('igra.lbEmpty')));
        }).catch(function (e) {
          if (!zivo() || moj !== razSeq) return;
          console.warn('[igra] ljestvica lige', e);
          popis.removeAttribute('aria-busy');
          poruka.textContent = t(ligaGreska(e));
        });
      }
      ucitaj(razdoblje);
    }

    cekajKlijenta(3000).then(idPrijavljenog).then(function (uid) {
      if (!zivo()) return;
      ligeKorisnik = uid;
      if (!uid) { sad.innerHTML = ''; ligaGost(sad); return; }
      return rpcIgre('game_my_leagues', {}).then(function (d) {
        if (!zivo()) return;
        var moja = (Array.isArray(d) ? d : []).filter(function (l) { return String(l.kod).toUpperCase() === kod; })[0];
        if (moja) { nacrtaj(moja, 'dan'); return; }
        sad.innerHTML = '';
        sad.appendChild(el('p', 'igra-uvod', t('igra.leagueInvite')));
        var b = el('button', 'igra-gumb igra-liga-pridruzi', t('igra.leagueJoin'));
        b.type = 'button';
        var poruka = el('p', 'igra-liga-poruka igra-mjesto-dana-opis');
        poruka.setAttribute('role', 'status');
        b.addEventListener('click', function () {
          b.disabled = true;
          poruka.textContent = '';
          rpcIgre('game_league_join', { p_kod: kod }, 10000).then(function (r) {
            if (r && r.ok && !r.vec_clan) metrika('igra_liga_ulaz', { predmet: r.predmet });
            if (!zivo()) return;
            if (r && r.ok) { nacrtaj({ liga: r.liga, kod: r.kod || kod, predmet: r.predmet }, 'dan'); return; }
            b.disabled = false;
            var razlog = r && r.razlog;
            metrika('igra_liga_ulaz_neuspjeh', { razlog: ({ nema: 1, izbacen: 1, puna: 1, tvoja_granica: 1 })[razlog] ? razlog : 'ostalo' });
            poruka.textContent = t(({ nema: 'igra.leagueNone', izbacen: 'igra.leagueBanned', puna: 'igra.leagueFull', tvoja_granica: 'igra.leagueLimit' })[razlog] || 'igra.leagueUnavailable');
          }).catch(function (e) {
            if (!zivo()) return;
            console.warn('[igra] liga ulaz', e);
            b.disabled = false;
            poruka.textContent = t(ligaGreska(e));
          });
        });
        sad.appendChild(b);
        sad.appendChild(poruka);
      });
    }).catch(function (e) {
      if (!zivo()) return;
      console.warn('[igra] liga', e);
      sad.innerHTML = '';
      sad.appendChild(el('p', 'igra-uvod igra-liga-poruka', t('igra.leagueUnavailable')));
    });
  }

  // ── 7) DVOBOJ (faza 4, cigla 4/4) ──────────────────────────────────────────────────────────
  // Dvoboj = izazivačev završeni IZAZOV DANA + protivnik na ISTI set (`game_duel_*`). Sve odlučuje baza (tko smije,
  // kad je gotovo, tko je pobijedio); ovdje se samo crta. km se ne vide dok oba ne završe (`game_duel_result`).
  // Ime = `handle` ili „Igrač" → samo `textContent`. Gost NE zove bazu.
  var DVOBOJ_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var DVOBOJ_STANJE = { ceka_protivnika: 'igra.duelStateWaiting', igra_protivnik: 'igra.duelStatePlaying', gotovo: 'igra.duelStateDone', isteklo: 'igra.duelStateExpired' };
  /** GA4 dvoboja: jednom po dvoboju i radnji u ovom učitavanju stranice (ponovno crtanje / popstate+hashchange ne udvostručuje). Samo predmet + enum. */
  var dvobojVidjeno = {};
  function dvobojMetrika(kljuc, ime, params) {
    if (dvobojVidjeno[kljuc]) return;
    dvobojVidjeno[kljuc] = 1;
    metrika(ime, params);
  }
  var dvobojLink = function (id) { return location.origin + '/#/igra/dvoboj/' + id; };
  function ime(x) { return x ? '@' + x : t('igra.player'); }
  function dvobojGreska(e) {
    var k = e && e.code;
    if (k === '53400') return 'igra.duelWait';
    if (k === '42501') return 'igra.duelTaken';
    if (k === '22023') return 'igra.duelNotAllowed';
    if (k === 'P0002') return 'igra.duelNone';
    return 'igra.duelUnavailable';
  }
  /** Podijeli link dvoboja: `navigator.share` ako postoji, inače međuspremnik (+ poruka), inače prikaz linka. */
  function dvobojPodijeli(id, naslov, poruka) {
    var url = dvobojLink(id);
    if (navigator.share) {
      Promise.resolve(navigator.share({ url: url, title: naslov })).catch(function () { /* odustao */ });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { poruka.textContent = t('igra.leagueCopied'); }, function () { poruka.textContent = url; });
    } else { poruka.textContent = url; }
  }
  function dvobojPodijeliGumb(id, naslov, poruka) {
    var b = el('button', 'igra-gumb igra-dvoboj-podijeli', t('igra.duelShare'));
    b.type = 'button';
    b.addEventListener('click', function () { dvobojPodijeli(id, naslov, poruka); });
    return b;
  }

  /** Kraj izazova dana (prijavljen): gumb → `game_duel_create(run)` → poziv s linkom. */
  function dvobojIzazovi(run, sid) {
    var w = el('div', 'igra-dvoboj-izazov-okvir');
    var poruka = el('p', 'igra-mjesto-dana-opis igra-dvoboj-poruka');
    poruka.setAttribute('role', 'status');
    var b = el('button', 'igra-gumb igra-gumb--drugi igra-dvoboj-izazovi', t('igra.duelChallenge'));
    b.type = 'button';
    b.addEventListener('click', function () {
      if (b.disabled) return;
      b.disabled = true;
      poruka.textContent = '';
      rpcIgre('game_duel_create', { p_run: run }, 10000).then(function (d) {
        if (!d || !d.dvoboj || !DVOBOJ_UUID.test(String(d.dvoboj))) throw new Error('bez_dvoboja');
        metrika('igra_dvoboj_stvoren', { predmet: sid });
        var poziv = el('div', 'igra-dvoboj-poziv');
        poziv.appendChild(el('p', 'igra-uvod', t('igra.duelInvite')));
        poziv.appendChild(el('p', 'igra-dvoboj-link', dvobojLink(d.dvoboj)));
        poziv.appendChild(dvobojPodijeliGumb(d.dvoboj, imePredmeta(sid), poruka));
        b.replaceWith(poziv);
      }).catch(function (e) {
        console.warn('[igra] dvoboj izazov', e);
        b.disabled = false;
        poruka.textContent = t(dvobojGreska(e));
      });
    });
    w.appendChild(b);
    w.appendChild(poruka);
    return w;
  }

  function crtajDvoboj(id) {
    var seq = ++ligeSeq;
    ligeObnovi = function () { crtajDvoboj(id); };
    var w = ligaOkvir('igra-dvoboj', t('igra.duelTitle'));
    var sad = el('div', 'igra-liga-sadrzaj igra-dvoboj-sadrzaj');
    w.appendChild(sad);
    var nat = el('button', 'igra-gumb igra-gumb--tekst', t('igra.otherSubject'));
    nat.type = 'button';
    nat.addEventListener('click', function () { navigateTo('igra', {}); });
    w.appendChild(nat);
    function zivo() { return seq === ligeSeq && sad.isConnected; }
    function poruka(kljuc, klasa) {
      sad.innerHTML = '';
      var p = el('p', 'igra-uvod igra-dvoboj-poruka' + (klasa ? ' ' + klasa : ''), t(kljuc));
      p.setAttribute('role', 'status');
      sad.appendChild(p);
      return p;
    }
    if (!DVOBOJ_UUID.test(String(id))) { poruka('igra.duelBadLink'); return; }
    sad.appendChild(el('p', 'igra-ucitavanje', t('igra.loading')));

    function ishod() {
      return rpcIgre('game_duel_result', { p_duel: id }, 10000).then(function (r) {
        if (!zivo()) return;
        if (!r || r.stanje !== 'gotovo') { poruka('igra.duelStatePlayingMsg'); return; }
        sad.innerHTML = '';
        var moja = r.izazivac && r.izazivac.ja ? 'izazivac' : (r.protivnik && r.protivnik.ja ? 'protivnik' : null);
        var kljuc = r.pobjednik === 'nerijeseno' ? 'igra.duelDraw' : (r.pobjednik === moja ? 'igra.duelWin' : 'igra.duelLose');
        dvobojMetrika('k:' + id, 'igra_dvoboj_kraj', { predmet: r.predmet, ishod: r.pobjednik === 'nerijeseno' ? 'nerijeseno' : (r.pobjednik === moja ? 'pobjeda' : 'poraz') });
        var o = el('div', 'igra-dvoboj-ishod');
        o.appendChild(el('h2', 'igra-dvoboj-ishod-naslov', t(kljuc)));
        o.appendChild(el('p', 'igra-nadnaslov', imePredmeta(r.predmet)));
        ['izazivac', 'protivnik'].forEach(function (strana) {
          var x = r[strana] || {};
          var k = el('div', 'igra-dvoboj-igrac' + (x.ja ? ' je-ja' : '') + (r.pobjednik === strana ? ' je-pobjednik' : ''));
          k.appendChild(el('span', 'igra-dvoboj-igrac-ime', ime(x.ime) + (x.ja ? ' · ' + t('igra.duelYou') : '')));
          k.appendChild(el('span', 'igra-dvoboj-igrac-km', (x.km || 0) + ' km'));
          k.appendChild(el('span', 'igra-dvoboj-igrac-tocnih', fmt('igra.duelCorrect', { tocnih: x.tocnih || 0, pitanja: x.pitanja || 0 })));
          o.appendChild(k);
        });
        sad.appendChild(o);
      });
    }

    function prihvat(v) {
      var izaz = el('div', 'igra-dvoboj-pozvan');
      izaz.appendChild(el('p', 'igra-uvod igra-dvoboj-izazov-tekst', ime(v.izazivac) + ' ' + t('igra.duelChallengesYou') + ' · ' + imePredmeta(v.predmet)));
      izaz.appendChild(el('p', 'igra-mjesto-dana-opis', t('igra.duelRules')));
      var por = el('p', 'igra-mjesto-dana-opis igra-dvoboj-poruka');
      por.setAttribute('role', 'status');
      var b = el('button', 'igra-gumb igra-dvoboj-prihvati', t('igra.duelAccept'));
      b.type = 'button';
      var radi = false;   // dvoklik = jedan poziv
      b.addEventListener('click', function () {
        if (radi) return;
        radi = true;
        b.disabled = true;
        por.textContent = '';
        rpcIgre('game_duel_accept', { p_duel: id }, 10000).then(function (d) {
          if (d && d.run && d.predmet) metrika('igra_dvoboj_prihvacen', { predmet: d.predmet });
          if (!zivo()) return;    // otišao je s ekrana: run ostaje, nastavlja se s linka
          if (!d || !d.run || !SokratCatalog.getSubject(d.predmet)) throw new Error('bez_runa');
          if (d.gotovo) { crtajDvoboj(id); return; }
          zapocni(d.predmet, { id: id, d: d });
        }).catch(function (e) {
          if (!zivo()) return;
          console.warn('[igra] dvoboj prihvat', e);
          radi = false;
          b.disabled = false;
          por.textContent = t(dvobojGreska(e));
        });
      });
      izaz.appendChild(b);
      izaz.appendChild(por);
      return izaz;
    }
    function nastavi(v) {
      var o = el('div', 'igra-dvoboj-nastavak');
      o.appendChild(el('p', 'igra-uvod', t('igra.duelResume')));
      var por = el('p', 'igra-mjesto-dana-opis igra-dvoboj-poruka');
      por.setAttribute('role', 'status');
      var b = el('button', 'igra-gumb igra-dvoboj-nastavi', t('igra.duelContinue'));
      b.type = 'button';
      var radi = false;
      b.addEventListener('click', function () {
        if (radi) return;
        radi = true;
        b.disabled = true;
        rpcIgre('game_duel_accept', { p_duel: id }, 10000).then(function (d) {
          if (!zivo()) return;
          if (!d || !d.run || !SokratCatalog.getSubject(d.predmet)) throw new Error('bez_runa');
          if (d.gotovo) { crtajDvoboj(id); return; }
          zapocni(d.predmet, { id: id, d: d });
        }).catch(function (e) {
          if (!zivo()) return;
          console.warn('[igra] dvoboj nastavak', e);
          radi = false;
          b.disabled = false;
          por.textContent = t(dvobojGreska(e));
        });
      });
      o.appendChild(b);
      o.appendChild(por);
      return o;
    }

    cekajKlijenta(3000).then(idPrijavljenog).then(function (uid) {
      if (!zivo()) return;
      ligeKorisnik = uid;
      if (!uid) { sad.innerHTML = ''; ligaGost(sad, 'igra-dvoboj-prijava', 'igra.duelGuest'); return; }
      return rpcIgre('game_duel_view', { p_duel: id }, 10000).then(function (v) {
        if (!zivo()) return;
        v = v || {};
        dvobojMetrika('o:' + id, 'igra_dvoboj_otvoren', { predmet: v.predmet, uloga: v.ja === 'izazivac' ? 'izazivac' : (v.ja === 'protivnik' ? 'protivnik' : 'nesudionik') });
        var por = el('p', 'igra-mjesto-dana-opis igra-dvoboj-poruka');
        por.setAttribute('role', 'status');
        if (v.stanje === 'gotovo' && v.ja) return ishod();
        if (!v.ja) {
          if (v.stanje === 'isteklo') { poruka('igra.duelExpired'); return; }
          if (v.ima_protivnika || v.stanje !== 'ceka_protivnika') { poruka('igra.duelTakenMsg'); return; }
          sad.innerHTML = '';
          sad.appendChild(prihvat(v));
          return;
        }
        if (v.stanje === 'isteklo') { poruka('igra.duelExpired'); return; }
        if (v.ja === 'izazivac') {
          if (v.stanje === 'ceka_protivnika') {
            poruka('igra.duelWaitingMsg');
            sad.appendChild(dvobojPodijeliGumb(id, imePredmeta(v.predmet), por));
            sad.appendChild(por);
          } else poruka('igra.duelStatePlayingMsg');
          return;
        }
        // ja === 'protivnik', run nije gotov
        sad.innerHTML = '';
        sad.appendChild(nastavi(v));
      });
    }).catch(function (e) {
      if (!zivo()) return;
      console.warn('[igra] dvoboj', e);
      poruka(dvobojGreska(e));
    });
  }

  // ── ulaz ───────────────────────────────────────────────────────────────────────────────────
  /** Poziva `navigateTo('igra', { subject })`. Bez predmeta = izbor. */
  function initIgra(sid, ljestvica, napredak, lige) {
    root = document.getElementById('igraRoot');
    if (!root) return;
    if (!ulazVezan && typeof SokratAuth !== 'undefined' && SokratAuth.onChange) {
      ulazVezan = true;
      SokratAuth.onChange(function (user, event) {
        if (!root || !root.isConnected) return;
        if (root.querySelector('.igra-lige, .igra-liga, .igra-dvoboj')) {
          // samo stvarna promjena računa; ponovljeni SIGNED_IN (povratak na karticu) ne briše upisani kod ni razdoblje
          var lid = (user && user.id) || null;
          if ((event === 'SIGNED_IN' || event === 'SIGNED_OUT') && ligeObnovi && lid !== ligeKorisnik) ligeObnovi();
          return;
        }
        if (root.querySelector('.igra-napredak')) {
          // samo stvarna prijava/odjava; INITIAL_SESSION i obnova tokena ne mijenjaju tko gleda
          if (event !== 'SIGNED_IN' && event !== 'SIGNED_OUT') return;
          // prijava/odjava na ekranu napretka: tuđi podaci ne smiju ostati, gostova poruka ne smije ostati
          var id = (user && user.id) || null;
          if (napredakKorisnik !== undefined && id !== napredakKorisnik) { napredakPodaci = null; crtajNapredak(); }
          return;
        }
        osvjeziUlaz(root.querySelector('.igra-izbor:not(.igra-ljestvica)'));
      });
    }
    if (!napredak) napredakPodaci = null;
    if (!LIGE_UKLJUCENE && lige && !lige.dvoboj && (lige.lige || lige.liga)) {
      // Stara poveznica (i ona s kodom): adresa se ZAMJENJUJE (bez novog unosa u povijest) i crta se izbor.
      // Uvjet na hash: ako je korisnik otišao dok je paket stizao, tuđa adresa se ne dira.
      if (/^#\/igra\/(lige|liga)(\/|$)/.test(location.hash)) history.replaceState(history.state, '', '#/igra');
      lige = null;
    }
    if (lige && lige.dvoboj) crtajDvoboj(String(lige.dvoboj));
    else if (lige && lige.liga) crtajLigu(lige.liga);
    else if (lige && lige.lige) crtajLige();
    else if (napredak) crtajNapredak();
    else if (sid && SokratCatalog.getSubject(sid)) { if (ljestvica) crtajLjestvicu(sid, 'dan'); else zapocni(sid); }
    else { izbor = { fakultet: null, program: null, godina: null, preskocen: false }; izborIzPredmeta(); crtajIzbor(); }
  }
  window.addEventListener('resize', function () { if (dom.svg && root && root.isConnected) { prilagodiVisinu(); osvjeziKartu(); } });
  // Jezik promijenjen ili je lijeni paket (it/de) stigao: izbor se precrta iz stanja. Igra u tijeku se NE dira
  // (precrtavanje bi pojelo pitanje i sat); novi jezik vrijedi od sljedećeg pitanja.
  document.addEventListener('sokrat:lang', function () {
    if (root && root.isConnected && root.querySelector('.igra-napredak-sadrzaj')) {
      var sd = root.querySelector('.igra-napredak-sadrzaj');
      if (napredakPodaci) crtajNapredakSadrzaj(sd, napredakPodaci);
      return;
    }
    if (!root || !root.isConnected || !root.querySelector('.igra-izbor .igra-korak-naslov')) return;
    crtajIzbor(root.contains(document.activeElement) ? 'naslov' : undefined);
  });
  window.initIgra = initIgra;
  window.zaustaviIgru = ocisti;
})();
