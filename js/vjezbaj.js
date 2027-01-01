// ===== SOKRAT STUDY — ŠKOLA › VJEŽBAJ (osnovna škola, bez računa) =====
//
// Ruta `#/skola` (razredi) → `#/skola/4` (predmeti) → `#/skola/4/matematika` (vježbanje).
// Pitanja, provjeru, lekciju o grešci, teoriju i napredak daje MOTOR (`js/vendor/practice-engine.js`,
// izvor `platform/packages/practice`, ES modul koji se učitava tek kad dijete otvori predmet).
// Ovdje je samo ekran. Ništa se ne generira uživo umjetnom inteligencijom: svaki zadatak i svaka
// rečenica objašnjenja ispisana je u motoru.
//
// PRAVILA DJEČJEG PODRUČJA (docs: privacy.html §8a; Leon pregledava):
//   • bez računa, bez prijave, bez poziva na prijavu; napredak ostaje u `localStorage` ovog uređaja
//     pod `sokrat-vjezbaj:<predmet>`; na poslužitelj ne ide ništa,
//   • bez sistemske tipkovnice (brojčanik i gumbi), bez mjerača vremena, bez ljestvice, bez chata,
//   • nikad alarmno crveno: pogreška je „Tvoj odgovor" uz „Točno je", ne kazna.
//
// ⚠️ Tekst iz motora i kataloga ide ISKLJUČIVO kroz `textContent` (nikad `innerHTML`): DOM se gradi
// čvor po čvor, pa nema ni markupa koji bi mogao pobjeći (CLAUDE.md, BUG-024/025).
// ⚠️ Cijeli prikaz se crta iz `S` (stanje) — promjena jezika sučelja crta ISTO stanje iznova
// (`renderSkolaText`), pa runda u tijeku ne nestaje.

(function () {
  'use strict';

  var J = window.SokratVjezbajJezgra;
  var SVG = 'http://www.w3.org/2000/svg';
  var tr = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var fmt = function (k, o) { return tr(k).replace(/\{(\w+)\}/g, function (_, x) { return o && o[x] != null ? o[x] : ''; }); };
  var jezik = function () { return typeof window.getUiLang === 'function' ? window.getUiLang() : 'hr'; };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  var gumb = function (cls, tekst, klik) {
    var b = el('button', cls, tekst);
    b.type = 'button';
    if (klik) b.addEventListener('click', klik);
    return b;
  };
  var ARIA = function (e, k, v) { e.setAttribute(k, v); return e; };

  // `?v=<token>` iz adrese OVE skripte (loader ga dodaje svakom paketu); isti token ide na motor,
  // da se nova inačica motora ne zaglavi u starom kešu.
  var TOKEN = (function () {
    var s = (document.currentScript && document.currentScript.src) || '';
    var m = /[?&]v=(\d+)/.exec(s);
    return m ? m[1] : '';
  })();

  var motor = null;          // ES modul motora, kad se učita
  var motorObecanje = null;
  function ucitajMotor() {
    if (motor) return Promise.resolve(motor);
    if (!motorObecanje) {
      var url = new URL('js/vendor/practice-engine.js' + (TOKEN ? '?v=' + TOKEN : ''), document.baseURI).href;
      motorObecanje = import(url).then(function (m) { motor = m; return m; });
      motorObecanje.catch(function () { motorObecanje = null; });   // pad se zaboravlja: sljedeći pokušaj smije probati ponovno
    }
    return motorObecanje;
  }

  // ── stanje ───────────────────────────────────────────────────────────────────────────────
  var korijen = null;
  var S = { pogled: 'razredi', grade: null, slug: null, predmet: null, napredak: null, velicina: 5,
    runda: null, zadnja: null, lekcija: null, tema: null };
  var tipke = null;           // odjava slušača tipkovnice
  var pohrana = (function () { try { return window.localStorage; } catch (e) { return { getItem: function () { return null; }, setItem: function () {} }; } })();

  function spremi() { J.spremiNapredak(pohrana, S.predmet.storageKey, S.napredak); }
  function ocisti() {
    if (tipke) { tipke(); tipke = null; }
    if (korijen) korijen.textContent = '';
  }
  function uvrh(fokusEl) {
    window.scrollTo(0, 0);
    if (fokusEl) { try { fokusEl.focus({ preventScroll: true }); } catch (e) { /* stari preglednik */ } }
  }
  function okvir(cls) {
    ocisti();
    var w = el('div', 'vj-okvir' + (cls ? ' ' + cls : ''));
    korijen.appendChild(w);
    return w;
  }
  function naslov(roditelj, k, tekst) {
    var h = el('h1', 'vj-naslov', tekst != null ? tekst : tr(k));
    h.tabIndex = -1;
    roditelj.appendChild(h);
    return h;
  }

  /** `**podebljano**` → tekstni čvorovi i <strong>; nikad innerHTML. */
  function bogato(roditelj, tekst) {
    J.komadi(tekst).forEach(function (p) {
      roditelj.appendChild(p.bold ? el('strong', null, p.text) : document.createTextNode(p.text));
    });
    return roditelj;
  }
  var tekstEl = function (tag, cls, tekst) { return bogato(el(tag, 'vj-bogato' + (cls ? ' ' + cls : '')), tekst); };

  // ── 1) RAZREDI i PREDMETI (bez motora) ──────────────────────────────────────────────────────
  function crtajRazrede() {
    S.pogled = 'razredi';
    var w = okvir();
    var glava = el('header', 'vj-glava');
    glava.appendChild(el('p', 'vj-nadnaslov', tr('skola.kicker')));
    var h = naslov(glava, 'skola.pickGrade');
    w.appendChild(glava);
    var popis = el('div', 'vj-izbor');
    SokratCatalog.schoolGrades().forEach(function (p) {
      var b = gumb('vj-kartica', null, function () { navigateTo('skola', { grade: String(p.grade) }); });
      b.setAttribute('data-razred', String(p.grade));
      b.appendChild(el('span', 'vj-kartica-ime', fmt('skola.gradeN', { n: p.grade })));
      b.appendChild(el('span', 'vj-kartica-sub', p.schoolName));
      popis.appendChild(b);
    });
    w.appendChild(popis);
    w.appendChild(napomenaPrivatnosti());
    uvrh(h);
  }

  function crtajPredmete(razred) {
    S.pogled = 'predmeti';
    var w = okvir();
    var glava = el('header', 'vj-glava');
    glava.appendChild(el('p', 'vj-nadnaslov', fmt('skola.gradeN', { n: razred.grade })));
    var h = naslov(glava, 'skola.pickSubject');
    w.appendChild(glava);
    var popis = el('div', 'vj-izbor');
    (razred.subjects || []).forEach(function (s) {
      var b = gumb('vj-kartica vj-kartica--ikona', null, function () { navigateTo('skola', { grade: String(razred.grade), slug: s.slug }); });
      b.setAttribute('data-predmet', s.slug);
      var ikona = el('span', 'vj-kartica-ikona');
      ikona.appendChild(ARIA(el('i', 'fas ' + String(s.icon).replace(/[^a-z0-9-]/gi, '')), 'aria-hidden', 'true'));
      b.appendChild(ikona);
      var tijelo = el('span', 'vj-kartica-tijelo');
      tijelo.appendChild(el('span', 'vj-kartica-ime', s.name));
      tijelo.appendChild(el('span', 'vj-kartica-sub', tr('skola.practice')));
      b.appendChild(tijelo);
      popis.appendChild(b);
    });
    w.appendChild(popis);
    w.appendChild(napomenaPrivatnosti());
    uvrh(h);
  }

  function napomenaPrivatnosti() {
    var p = el('p', 'vj-napomena');
    p.appendChild(document.createTextNode(tr('skola.noAccount') + ' '));
    var a = el('a', 'vj-veza', tr('skola.privacy'));
    // Hrvatski blok samo za hrvatsko sučelje; en i it (bez talijanskog pravnog teksta) vode na engleski blok.
    a.href = 'privacy.html#' + (jezik() === 'hr' ? 'skola-hr' : 'skola');
    p.appendChild(a);
    return p;
  }

  // ── 2) POČETNA vježbanja ────────────────────────────────────────────────────────────────
  function brojDospjelih() { return motor.dueMistakes(S.napredak, Date.now()).length; }

  function crtajHub() {
    S.pogled = 'hub';
    var w = okvir();
    var glava = el('header', 'vj-glava');
    glava.appendChild(el('p', 'vj-nadnaslov', fmt('skola.gradeN', { n: S.grade }) + ' · ' + S.predmet.name));
    var h = naslov(glava, 'skola.today');
    w.appendChild(glava);

    var velicine = el('div', 'vj-velicine');
    velicine.setAttribute('role', 'group');
    velicine.setAttribute('aria-label', tr('skola.howMany'));
    velicine.appendChild(el('span', 'vj-velicine-ime', tr('skola.howMany')));
    J.VELICINE.forEach(function (n) {
      var b = gumb('vj-cip', String(n), function () { S.velicina = n; J.spremiVelicinu(pohrana, n); crtajHub(); });
      b.setAttribute('aria-pressed', String(n === S.velicina));
      b.setAttribute('data-n', String(n));
      velicine.appendChild(b);
    });
    w.appendChild(velicine);

    var popis = el('div', 'vj-izbor');
    var jedinice = (S.predmet.content.practice.units || []).map(function (id) {
      return motor.UNITS.filter(function (u) { return u.id === id; })[0];
    }).filter(Boolean);
    jedinice.forEach(function (u, i) {
      var b = gumb('vj-jedinica' + (i === 0 ? ' je-prva' : ''), null, function () { pokreniRundu(u, null); });
      b.setAttribute('data-jedinica', u.id);
      b.appendChild(el('span', 'vj-jedinica-ime', u.title));
      b.appendChild(el('span', 'vj-jedinica-sub', fmt('skola.unitMeta', { n: S.velicina })));
      popis.appendChild(b);
    });
    var dosp = brojDospjelih();
    if (dosp > 0) {
      var c = gumb('vj-kartica vj-kartica--popravi', null, function () { pokreniRundu(null, 'review'); });
      c.setAttribute('data-popravi', '1');
      c.appendChild(el('span', 'vj-kartica-ime', fmt('skola.fix', { n: dosp })));
      c.appendChild(el('span', 'vj-kartica-sub', tr('skola.fixSub')));
      popis.appendChild(c);
    }
    var teo = gumb('vj-kartica', null, function () { crtajTeoriju(); });
    teo.setAttribute('data-teorija', '1');
    teo.appendChild(el('span', 'vj-kartica-ime', tr('skola.theory')));
    teo.appendChild(el('span', 'vj-kartica-sub', tr('skola.theorySub')));
    popis.appendChild(teo);
    w.appendChild(popis);

    var tjedan = S.napredak.rounds.filter(function (r) { return r.at >= J.ponedjeljak(Date.now()); }).length;
    if (tjedan > 0) w.appendChild(el('p', 'vj-tjedan', fmt('skola.week.' + J.oblik(tjedan, jezik()), { n: tjedan })));
    w.appendChild(napomenaPrivatnosti());
    uvrh(h);
  }

  // ── 3) TEORIJA ───────────────────────────────────────────────────────────────────────────
  function crtajTeoriju() {
    S.pogled = 'teorija';
    var w = okvir();
    var veza = gumb('vj-natrag', tr('skola.back'), function () { crtajHub(); });
    w.appendChild(veza);
    var h = naslov(w, 'skola.theory');
    (S.predmet.content.practice.units || []).forEach(function (id) {
      var u = motor.UNITS.filter(function (x) { return x.id === id; })[0];
      if (!u) return;
      w.appendChild(el('h2', 'vj-podnaslov', u.title));
      var popis = el('div', 'vj-izbor');
      u.topics.forEach(function (tema) {
        var b = gumb('vj-kartica', null, function () { crtajTemu(tema); });
        b.setAttribute('data-tema', tema.id);
        b.appendChild(el('span', 'vj-kartica-ime', tema.title));
        b.appendChild(el('span', 'vj-kartica-sub', motor.theoryFor(tema.id).map(function (r) { return r.title; }).join(' · ')));
        popis.appendChild(b);
      });
      w.appendChild(popis);
    });
    uvrh(h);
  }

  function crtajTemu(tema) {
    S.pogled = 'tema';
    S.tema = tema;
    var w = okvir();
    w.appendChild(gumb('vj-natrag', tr('skola.theory'), function () { crtajTeoriju(); }));
    var h = naslov(w, null, tema.title);
    motor.theoryFor(tema.id).forEach(function (r) {
      var k = el('section', 'vj-kartica-teorija');
      k.appendChild(el('h2', 'vj-podnaslov', r.title));
      k.appendChild(podsjetnik(r));
      w.appendChild(k);
    });
    uvrh(h);
  }

  /** Pravilo, jedan primjer, „riječi koje zvuče slično" i trik — isto u teoriji i u lekciji. */
  function podsjetnik(r) {
    var d = el('div', 'vj-podsjetnik');
    d.appendChild(tekstEl('p', 'vj-pravilo', r.rule));
    var pr = el('div', 'vj-primjer');
    pr.appendChild(tekstEl('p', null, r.example));
    d.appendChild(pr);
    if (r.pairs) {
      var g = el('div', 'vj-parovi');
      g.appendChild(el('p', 'vj-malo', tr('skola.lesson.similar')));
      r.pairs.forEach(function (par, i) {
        var red = el('div', 'vj-par' + (i % 2 ? ' je-druga' : ''));
        red.appendChild(el('span', null, par[0]));
        red.appendChild(el('span', null, par[1]));
        g.appendChild(red);
      });
      d.appendChild(g);
    }
    if (r.tip) d.appendChild(tekstEl('p', 'vj-trik', r.tip));
    return d;
  }

  // ── slike (motor daje opis, ovdje se crta) ──────────────────────────────────────────────────
  function mjesnaTablica(n, naglasiNule, mjesta) {
    var d = motor.digitsOf(n);
    var prvi = d.findIndex(function (x) { return x !== 0; });
    var red = el('div', 'vj-mjesta');
    motor.PLACES.forEach(function (p, i) {
      var prazno = i < prvi && i < 5;
      var naglas = (mjesta || []).indexOf(i) >= 0 || (naglasiNule && !prazno && d[i] === 0);
      var k = el('div', 'vj-mjesto');
      k.appendChild(el('span', 'vj-mjesto-ime', p));
      k.appendChild(el('span', 'vj-mjesto-znam' + (naglas ? ' je-naglaseno' : ''), prazno ? ' ' : String(d[i])));
      red.appendChild(k);
    });
    return red;
  }

  function brojevniPravac(v) {
    var W = 340, X0 = 40, DX = 26;
    var s = document.createElementNS(SVG, 'svg');
    s.setAttribute('class', 'vj-pravac');
    s.setAttribute('viewBox', '0 0 ' + W + ' 110');
    s.setAttribute('role', 'img');
    s.setAttribute('aria-label', tr('skola.numberLine'));
    var crta = function (x1, y1, x2, y2, w, cls) {
      var l = document.createElementNS(SVG, 'line');
      l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2);
      l.setAttribute('stroke-width', w); l.setAttribute('class', cls);
      s.appendChild(l);
    };
    var tekst = function (x, y, size, str, cls) {
      var tx = document.createElementNS(SVG, 'text');
      tx.setAttribute('x', x); tx.setAttribute('y', y); tx.setAttribute('font-size', size);
      tx.setAttribute('text-anchor', 'middle'); tx.setAttribute('class', cls);
      tx.textContent = str;
      s.appendChild(tx);
    };
    crta(6, 60, W - 6, 60, 3, 'vj-pravac-crta');
    for (var i = 0; i < 11; i++) crta(X0 + i * DX, i % 5 ? 52 : 46, X0 + i * DX, i % 5 ? 68 : 74, i % 5 ? 2 : 3, 'vj-pravac-crta');
    tekst(X0, 98, 15, motor.fmt(v.start), 'vj-pravac-broj');
    tekst(X0 + 10 * DX, 98, 15, motor.fmt(v.start + 10 * v.step), 'vj-pravac-broj');
    var ax = X0 + v.arrowAt * DX;
    var strelica = document.createElementNS(SVG, 'path');
    strelica.setAttribute('d', 'M' + ax + ' 44 l-9 -16 h18 z');
    strelica.setAttribute('class', 'vj-pravac-strelica');
    s.appendChild(strelica);
    tekst(ax, 20, 18, '?', 'vj-pravac-pitanje');
    return s;
  }

  /** Tablica s dva stupca; `null` = podatak koji nedostaje (crta se „?"), `mark` = redak istaknut u lekciji. */
  function tablicaPodataka(v) {
    var t = el('table', 'vj-tablica');
    t.appendChild(el('caption', null, v.title));
    var zag = el('thead'), tijelo = el('tbody'), r = el('tr');
    v.head.forEach(function (h) { var th = el('th', null, h); th.setAttribute('scope', 'col'); r.appendChild(th); });
    zag.appendChild(r);
    v.rows.forEach(function (x, i) {
      var tr1 = el('tr', i === v.mark ? 'je-oznaceno' : null);
      var ime = el('th', null, x.label);
      ime.setAttribute('scope', 'row');
      tr1.appendChild(ime);
      tr1.appendChild(el('td', x.value === null ? 'je-nepoznato' : null, x.value === null ? '?' : motor.fmt(x.value)));
      tijelo.appendChild(tr1);
    });
    t.appendChild(zag);
    t.appendChild(tijelo);
    return t;
  }

  function svgEl(ime, atributi, tekst) {
    var e = document.createElementNS(SVG, ime);
    Object.keys(atributi).forEach(function (k) { e.setAttribute(k, String(atributi[k])); });
    if (tekst !== undefined) e.textContent = tekst;
    return e;
  }

  /** Stupčasti grafikon: crta za svaki razmak, broj uz svaku DRUGU crtu (dijete samo odredi koliko vrijedi razmak). */
  function grafikon(v) {
    var LIJEVO = 46, DNO = 152, VRH = 14, SIRINA = 340, korak = (DNO - VRH) / v.steps, polje = (SIRINA - LIJEVO - 4) / v.bars.length;
    var f = el('figure', 'vj-grafikon');
    f.appendChild(el('figcaption', null, v.title));
    var s = svgEl('svg', { viewBox: '0 0 ' + SIRINA + ' 178', role: 'img' });
    // Čitač ekrana dobiva iste podatke koje drugi vide u visini stupaca.
    s.setAttribute('aria-label', v.title + ': ' + v.bars.map(function (b) { return b.label + ' ' + motor.fmt(b.value); }).join(', '));
    for (var i = 0; i <= v.steps; i++) {
      var y = DNO - i * korak;
      s.appendChild(svgEl('line', { x1: LIJEVO, x2: SIRINA - 4, y1: y, y2: y, 'class': i ? 'vj-grafikon-crta' : 'vj-grafikon-os' }));
      if (i % 2 === 0) s.appendChild(svgEl('text', { x: LIJEVO - 8, y: y + 5, 'text-anchor': 'end', 'class': 'vj-grafikon-broj' }, motor.fmt(i * v.step)));
    }
    v.bars.forEach(function (b, j) {
      var h = b.value / v.step * korak, x = LIJEVO + j * polje + polje * 0.2;
      s.appendChild(svgEl('rect', { x: x, y: DNO - h, width: polje * 0.6, height: h, 'class': 'vj-grafikon-stupac' + (j === v.mark ? ' je-oznaceno' : '') }));
      s.appendChild(svgEl('text', { x: LIJEVO + (j + 0.5) * polje, y: 171, 'text-anchor': 'middle', 'class': 'vj-grafikon-ime' }, b.label));
    });
    f.appendChild(s);
    return f;
  }

  // Boja kuglice je PODATAK zadatka („izvući crvenu"), ne tema sučelja, pa ne ide kroz tokene. Uz boju stoji i slovo: tko boje
  // ne razlikuje, broji slova.
  var KUGLICE = { crvena: ['#c62828', '#ffffff'], plava: ['#1e4fa8', '#ffffff'], zelena: ['#1b6e33', '#ffffff'], 'žuta': ['#ffd22e', '#2b2100'] };

  function vrecica(v) {
    var d = el('div', 'vj-vrecica');
    d.setAttribute('role', 'img');
    d.setAttribute('aria-label', v.balls.map(function (b) { return motor.ballText(b.color, b.count); }).join(', '));
    v.balls.forEach(function (b) {
      for (var i = 0; i < b.count; i++) {
        var k = el('span', 'vj-kuglica', b.color.charAt(0).toUpperCase());
        k.style.background = KUGLICE[b.color][0];
        k.style.color = KUGLICE[b.color][1];
        d.appendChild(k);
      }
    });
    return d;
  }

  // ── geometrija: kut, krug i trokut ──
  // Motor računa prema gore (kao u bilježnici), SVG prema dolje, zato svaki y ovdje mijenja predznak.
  function geoSvg(x, y, w, h, opis) {
    var s = svgEl('svg', { viewBox: [x, y, w, h].map(Math.round).join(' '), role: 'img' });
    if (opis) s.setAttribute('aria-label', opis); else s.setAttribute('aria-hidden', 'true');
    return s;
  }
  function geoCrta(s, a, b, klasa) { s.appendChild(svgEl('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], 'class': klasa || 'vj-geo-crta' })); }
  function geoSlovo(s, x, y, t, sidro) { s.appendChild(svgEl('text', { x: x, y: y + 6, 'text-anchor': sidro || 'middle', 'class': 'vj-geo-slovo' }, t)); }
  function geoTocka(s, x, y) { s.appendChild(svgEl('circle', { cx: x, cy: y, r: 5, 'class': 'vj-geo-tocka' })); }
  function smjer(st, r) { return [r * Math.cos(st * Math.PI / 180), -r * Math.sin(st * Math.PI / 180)]; }
  /** Luk od smjera `od` za `st` stupnjeva oko (cx, cy); `klin` ga zatvori u isječak. */
  function geoLuk(s, cx, cy, od, st, r, klasa, klin) {
    var a = smjer(od, r), b = smjer(od + st, r);
    s.appendChild(svgEl('path', { 'class': klasa, d: (klin ? 'M' + cx + ' ' + cy + 'L' : 'M') + (cx + a[0]) + ' ' + (cy + a[1]) +
      'A' + r + ' ' + r + ' 0 ' + (st > 180 ? 1 : 0) + ' 0 ' + (cx + b[0]) + ' ' + (cy + b[1]) + (klin ? 'Z' : '') }));
  }

  function jedanKut(a, v, opis) {
    var k1 = smjer(a.rot, a.legs[0]), k2 = smjer(a.rot + a.deg, a.legs[1]);
    var t = (v.points || []).map(function (p) { return [p.x, -p.y]; });
    var xs = [0, k1[0], k2[0]].concat(t.map(function (p) { return p[0]; })), ys = [0, k1[1], k2[1]].concat(t.map(function (p) { return p[1]; }));
    var sx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, sy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
    // Više kutova: uvijek isto mjerilo, jer se uspoređuju okom. Jedan kut: izreži prazninu oko njega.
    var w = opis ? Math.max.apply(null, xs) - Math.min.apply(null, xs) + 64 : 208, h = opis ? Math.max.apply(null, ys) - Math.min.apply(null, ys) + 64 : 208;
    var s = geoSvg(sx - w / 2, sy - h / 2, w, h, opis);
    geoLuk(s, 0, 0, a.rot, a.deg, 26, 'vj-geo-luk');
    geoCrta(s, [0, 0], k1); geoCrta(s, [0, 0], k2);
    geoTocka(s, 0, 0);
    if (a.right) { var d = smjer(a.rot + a.deg / 2, 14); s.appendChild(svgEl('circle', { cx: d[0], cy: d[1], r: 3, 'class': 'vj-geo-tocka' })); }
    if (v.names) {
      var n0 = smjer(a.rot + a.deg / 2 + 180, 20), n1 = smjer(a.rot, a.legs[0] + 14), n2 = smjer(a.rot + a.deg, a.legs[1] + 14);
      geoSlovo(s, n0[0], n0[1], 'V'); geoSlovo(s, n1[0], n1[1], 'a'); geoSlovo(s, n2[0], n2[1], 'b');
    }
    (v.points || []).forEach(function (p) {
      var r = Math.hypot(p.x, p.y), q = (r + 17) / r;
      geoTocka(s, p.x, -p.y); geoSlovo(s, p.x * q, -p.y * q, p.label);
    });
    return s;
  }
  function kutovi(v) {
    var f = el('div', 'vj-geo' + (v.angles.length > 1 ? ' je-vise' : ''));
    if (v.angles.length === 1) { f.appendChild(jedanKut(v.angles[0], v, motor.geoText(v))); return f; }
    f.setAttribute('role', 'img');
    f.setAttribute('aria-label', motor.geoText(v));
    v.angles.forEach(function (a, i) {
      var d = el('div', 'vj-geo-kut');
      d.appendChild(jedanKut(a, v));
      d.appendChild(el('span', 'vj-geo-ime', 'Kut ' + (i + 1)));
      f.appendChild(d);
    });
    return f;
  }

  function krug(v) {
    var R = 100, polje = v.radius ? R / v.radius : 0, vani = (v.points || []).some(function (p) { return Math.hypot(p.x, p.y) > 1.01; });
    var rub = v.radius ? R + polje : vani ? 166 : 128, f = el('div', 'vj-geo' + (vani ? ' je-siroko' : '')), s = geoSvg(-rub - 2, -rub - 2, 2 * rub + 4, 2 * rub + 4, motor.geoText(v));
    if (v.radius) for (var i = -v.radius - 1; i <= v.radius + 1; i++) {
      geoCrta(s, [i * polje, -rub], [i * polje, rub], 'vj-geo-mreza');
      geoCrta(s, [-rub, i * polje], [rub, i * polje], 'vj-geo-mreza');
    }
    s.appendChild(svgEl('circle', { cx: 0, cy: 0, r: R, 'class': 'vj-geo-crta' + (v.fill ? ' je-puno' : '') }));
    var t = v.spoke && v.points ? v.points[0] : null;
    if (t) geoCrta(s, [0, 0], [t.x * R, -t.y * R], 'vj-geo-crta je-istaknuto');
    if (v.center) { geoTocka(s, 0, 0); geoSlovo(s, t ? -t.x * 18 : -14, t ? t.y * 18 : 14, 'S'); }
    (v.points || []).forEach(function (p) {
      var r = Math.hypot(p.x, p.y), q = (r * R + 17) / r;
      geoTocka(s, p.x * R, -p.y * R); geoSlovo(s, p.x * q, -p.y * q, p.label);
    });
    f.appendChild(s);
    return f;
  }

  function trokut(v) {
    var t = v.pts.map(function (p) { return [p[0], -p[1]]; }), SL = ['A', 'B', 'C'], m = v.mark;
    var sred = [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3];
    var xs = t.map(function (p) { return p[0]; }), ys = t.map(function (p) { return p[1]; });
    var siroko = (v.sides || []).some(function (x) { return x.length > 1; }) ? 74 : 36;
    var x0 = Math.min.apply(null, xs) - siroko, y0 = Math.min.apply(null, ys) - 34;
    var f = el('div', 'vj-geo'), s = geoSvg(x0, y0, Math.max.apply(null, xs) + siroko - x0, Math.max.apply(null, ys) + 34 - y0, motor.geoText(v));
    if (m && m.part === 'angle') {
      var p = t[m.i], q = t[(m.i + 1) % 3], r = t[(m.i + 2) % 3];
      var od = Math.atan2(p[1] - q[1], q[0] - p[0]) * 180 / Math.PI, d = Math.atan2(p[1] - r[1], r[0] - p[0]) * 180 / Math.PI;
      geoLuk(s, p[0], p[1], od, (d - od + 360) % 360, 42, 'vj-geo-klin', true);
    }
    s.appendChild(svgEl('polygon', { points: t.map(function (x) { return x.join(','); }).join(' '), 'class': 'vj-geo-crta' }));
    [0, 1, 2].forEach(function (i) {
      var a = t[(i + 1) % 3], b = t[(i + 2) % 3], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      if (m && m.part === 'side' && m.i === i) geoCrta(s, a, b, 'vj-geo-crta je-istaknuto');
      if (!v.sides) return;
      // okomito na stranicu, prema van
      var nx = b[1] - a[1], ny = a[0] - b[0], n = Math.hypot(nx, ny);
      if (nx * (mx - sred[0]) + ny * (my - sred[1]) < 0) n = -n;
      nx /= n; ny /= n;
      // natpis je pravokutnik: odmakni ga toliko da mu ni najbliži kut ne dodirne kosu stranicu
      var o = 9 + Math.abs(nx) * v.sides[i].length * 5.6 + Math.abs(ny) * 9;
      geoSlovo(s, mx + nx * o, my + ny * o, v.sides[i]);
    });
    t.forEach(function (x, i) {
      var dx = x[0] - sred[0], dy = x[1] - sred[1], n = Math.hypot(dx, dy);
      if (m && m.part === 'vertex' && m.i === i) s.appendChild(svgEl('circle', { cx: x[0], cy: x[1], r: 10, 'class': 'vj-geo-tocka je-istaknuto' }));
      geoSlovo(s, x[0] + dx / n * 21, x[1] + dy / n * 21, SL[i]);
    });
    f.appendChild(s);
    return f;
  }

  function slika(v) {
    var d;
    switch (v.type) {
      case 'dataTable': return tablicaPodataka(v);
      case 'bars': return grafikon(v);
      case 'bag': return vrecica(v);
      case 'angles': return kutovi(v);
      case 'circle': return krug(v);
      case 'triangle': return trokut(v);
      case 'big':
        d = el('div', 'vj-veliko' + (v.words ? ' je-rijecima' : ''), v.text);
        return d;
      case 'placeCards':
        d = el('div', 'vj-kartice');
        v.values.forEach(function (c) {
          var k = el('span', 'vj-karta', motor.fmt(c));
          k.setAttribute('data-vrijednost', String(c));
          d.appendChild(k);
        });
        return d;
      case 'digitCards':
        d = el('div', 'vj-znamenke');
        v.digits.forEach(function (x) { d.appendChild(el('span', 'vj-znamenka', String(x))); });
        return d;
      case 'numberLine': return brojevniPravac(v);
      case 'compare':
        d = el('div', 'vj-usporedba');
        d.appendChild(el('span', 'vj-usporedba-broj', v.left));
        d.appendChild(el('span', 'vj-usporedba-polje', '?'));
        d.appendChild(el('span', 'vj-usporedba-broj', v.right));
        return d;
      case 'pvCells': return mjesnaTablica(v.n, v.highlightZeros);
      case 'wordSplit':
        d = el('div', 'vj-rastav');
        d.appendChild(el('span', 'vj-cip-rijec je-tisuce', v.left));
        if (v.right) d.appendChild(el('span', 'vj-cip-rijec', v.right));
        return d;
      case 'column':
        d = el('div', 'vj-stupac');
        d.appendChild(el('div', 'vj-stupac-red', motor.fmt(v.top)));
        var d2 = el('div', 'vj-stupac-red');
        d2.appendChild(el('span', 'vj-stupac-znak', v.op === '+' ? '+' : '−'));
        d2.appendChild(el('span', null, motor.fmt(v.bottom)));
        d.appendChild(d2);
        d.appendChild(el('div', 'vj-stupac-crta'));
        d.appendChild(el('div', 'vj-stupac-red je-rezultat', motor.fmt(v.result)));
        return d;
      default: return null;
    }
  }

  /** Broj u kojem su znamenke na mjestima `oznake` (0–5 = ST…J) označene. */
  function oznacenBroj(tekst, oznake) {
    var n = motor.parseNum(tekst);
    var d = el('span', 'vj-broj');
    if (n === null || n > 999999 || !oznake.length) { d.textContent = tekst; return d; }
    var znakovi = tekst.split(''), pos = 0;
    var mjesto = znakovi.map(function (c) { return /\d/.test(c) ? pos++ : -1; }).map(function (i) { return i < 0 ? -1 : 6 - pos + i; });
    znakovi.forEach(function (c, i) {
      d.appendChild(oznake.indexOf(mjesto[i]) >= 0 ? el('span', 'vj-oznaka', c) : document.createTextNode(c));
    });
    return d;
  }

  // ── račun u stupcima (body.kind === 'column'): knjiga, ne obrazac ───────────────────────────────
  // Jedna rešetka za unos (gumbi, brojčanik) i za prikaz (lekcija, sažetak: samo čitanje). Stupci se broje zdesna (0 = jedinice),
  // a redovi idu: mala bilješka iznad (prijenos ili manja znamenka), dva broja, crta, rezultat. Fokus je JEDAN broj kao u jezgri:
  // 0…w-1 = znamenka rezultata stupca p, w…2w-1 = bilješka iznad stupca p = k - w (v. `upisiStupac` u jezgri).
  function mjestoIme(p) { return tr('skola.column.place.' + Math.min(p, 6)); }

  /** Natpis (čitač ekrana) i stanje „točno/krivo" jedne ćelije; `prov` = motor.columnCheck nakon provjere, inače null. */
  function oznaciCeliju(e, q, p, bilj, v, prov) {
    var rod = bilj ? (q.body.op === '-' ? 'skola.column.borrow' : 'skola.column.carry') : 'skola.column.result';
    var tekst = fmt(rod, { place: mjestoIme(p) }) + ': ' + (v === '' ? tr('skola.column.empty') : v);
    if (prov && !bilj) {
      var ok = !!prov.digits[p];
      tekst += ', ' + tr(ok ? 'skola.column.right' : 'skola.column.wrong');
      e.classList.toggle('je-tocno', ok);
      e.classList.toggle('je-krivo', !ok);
    } else if (!bilj) { e.classList.remove('je-tocno', 'je-krivo'); }
    e.setAttribute('aria-label', tekst);
  }

  /**
   * o: { unos: bool, odgovor, prov?, naglasi?: stupac, fokus?(k) }.
   * `naglasi` = stupac koji se posebno ističe (lekcija: ondje je prva greška).
   */
  function mrezaStupaca(q, o) {
    var b = q.body, w = b.carries.length, sub = b.op === '-', r = o.odgovor;
    var mreza = el('div', 'vj-stupci' + (o.unos ? '' : ' je-prikaz'));
    mreza.style.setProperty('--n', String(w));
    mreza.setAttribute('role', 'group');
    mreza.setAttribute('aria-label', tr('skola.column.group'));
    mreza.setAttribute('data-op', sub ? '-' : '+');
    var znamenka = function (n, p) { var d = String(n); return p < d.length ? d.charAt(d.length - 1 - p) : ''; };
    var red = function (cls, natpis) {
      var x = el('div', 'vj-stupci-red ' + cls);
      if (natpis) { x.setAttribute('aria-label', natpis); x.setAttribute('role', 'group'); }
      return x;
    };
    var naglasen = function (e, p) { if (o.naglasi === p) e.classList.add('je-stupac'); return e; };
    var dodirni = function (k) { return function () { o.fokus(k); }; };

    var gore = red('je-bilj');
    gore.appendChild(el('span', 'vj-stupci-znak'));
    for (var p = w - 1; p >= 0; p--) {
      var bi, v = (r && r.carries[p]) || '';
      if (o.unos) {
        bi = gumb('vj-polje vj-polje--bilj', null, dodirni(w + p));
        bi.setAttribute('data-i', String(w + p));
        oznaciCeliju(bi, q, p, true, v, null);
      } else {
        bi = el('span', 'vj-stupci-bilj', v);
        bi.setAttribute('aria-hidden', 'true');
      }
      bi.setAttribute('data-p', String(p));
      gore.appendChild(naglasen(bi, p));
    }
    mreza.appendChild(gore);

    [0, 1].forEach(function (i) {
      var br = b.rows[i];
      var rr = red('je-broj', fmt(i === 0 ? 'skola.column.row1' : 'skola.column.row2', { x: motor.fmt(br) }));
      var znak = el('span', 'vj-stupci-znak', i === 1 ? (sub ? '−' : '+') : '');
      znak.setAttribute('aria-hidden', 'true');
      rr.appendChild(znak);
      for (var c = w - 1; c >= 0; c--) {
        var zn = el('span', 'vj-stupci-znam', znamenka(br, c));
        zn.setAttribute('aria-hidden', 'true');
        zn.setAttribute('data-p', String(c));
        rr.appendChild(naglasen(zn, c));
      }
      mreza.appendChild(rr);
    });
    var crta = el('div', 'vj-stupci-crta');
    crta.setAttribute('aria-hidden', 'true');
    mreza.appendChild(crta);

    var rez = red('je-rezultat');
    rez.appendChild(el('span', 'vj-stupci-znak'));
    for (var p2 = w - 1; p2 >= 0; p2--) {
      var vv = (r && r.digits[p2]) || '', ce;
      if (o.unos) {
        ce = gumb('vj-polje vj-polje--stupac', null, dodirni(p2));
        ce.setAttribute('data-i', String(p2));
      } else {
        ce = el('span', 'vj-stupci-rez', vv);
        ce.setAttribute('role', 'img');
      }
      ce.setAttribute('data-p', String(p2));
      oznaciCeliju(ce, q, p2, false, vv, o.prov || null);
      rez.appendChild(naglasen(ce, p2));
    }
    mreza.appendChild(rez);
    return mreza;
  }

  /** Samo za čitanje: što je dijete upisalo, s pogrešnim stupcima označenima (lekcija o grešci, sažetak). */
  function mrezaPrikaz(q, odgovor, naglasi) {
    return mrezaStupaca(q, { unos: false, odgovor: odgovor, prov: motor.columnCheck(q, odgovor), naglasi: naglasi });
  }

  var STRELICE = { ArrowLeft: 'lijevo', ArrowRight: 'desno', ArrowUp: 'gore', ArrowDown: 'dolje' };

  // ── 4) PITANJE (isti prikaz za rundu i za „Sad ti!") ──────────────────────────────────────
  /**
   * cfg: { q, onRespond(r), onSubmit(), onNext(), nextLabel, onExplain? }
   * `postavi({ response, locked, feedback })` crta stanje; unos se ne prebacuje u novi čvor pri tipkanju
   * (fokus i čitač ekrana ostaju), tek pri promjeni koja mijenja raspored (kartice, redoslijed).
   */
  function Pitanje(cfg) {
    var q = cfg.q;
    var kind = q.body.kind;
    var pad = J.trebaBrojcanik(q);
    var jedno = kind === 'blanks' && q.body.parts.length === 1;
    var fokus = 0;
    var st = { response: motor.emptyResponse(q), locked: false, feedback: null };
    var bilo = false;           // je li prethodno stanje bilo zaključano (za fokus nakon provjere)
    var izgradeno = false;      // je li unos već nacrtan

    var kolona = el('div', 'vj-pitanje' + (kind === 'column' ? ' vj-pitanje--stupci' : ''));
    var sadrzaj = el('div', 'vj-sadrzaj');
    var tekst = tekstEl('p', 'vj-zadatak', q.prompt);
    tekst.tabIndex = -1;
    sadrzaj.appendChild(tekst);
    if (q.visual) { var vz = slika(q.visual); if (vz) sadrzaj.appendChild(vz); }
    var unos = el('div', 'vj-unos');
    sadrzaj.appendChild(unos);
    kolona.appendChild(sadrzaj);

    // Ljepljiva je SAMO donja ploča (povratna informacija + gumb), niska i uz dno. Polje i brojčanik teku sa
    // stranicom: ljepljiv brojčanik jede pola telefona od 320 px (mjeri `tests/phone.spec.js` ②, ④).
    var ploca = el('div', 'vj-ploca');
    var unosDno = el('div', 'vj-unos-dno');
    var jednoMjesto = el('div', 'vj-jedno');
    var povrat = el('div', 'vj-povrat');
    povrat.setAttribute('role', 'status');
    povrat.setAttribute('aria-live', 'polite');
    var brojcanik = el('div', 'vj-brojcanik');
    brojcanik.setAttribute('role', 'group');
    brojcanik.setAttribute('aria-label', tr('skola.pad'));
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].forEach(function (d) {
      var b = gumb('vj-tipka', d, function () { upisiZnamenku(d); });
      brojcanik.appendChild(b);
    });
    var brisi = gumb('vj-tipka vj-tipka--brisi', '⌫', function () { brisiZnamenku(); });
    brisi.setAttribute('aria-label', tr('skola.pad.delete'));
    brojcanik.appendChild(brisi);
    var akcije = el('div', 'vj-akcije');
    var provjeri = gumb('vj-cta', tr('skola.check'), function () { cfg.onSubmit(); });
    var objasni = cfg.onExplain ? gumb('vj-cta vj-cta--zuti', tr('skola.explain'), function () { cfg.onExplain(); }) : null;
    var dalje = gumb('vj-cta vj-cta--dalje', cfg.nextLabel, function () { cfg.onNext(); });
    unosDno.appendChild(jednoMjesto);
    if (pad) unosDno.appendChild(brojcanik);
    sadrzaj.appendChild(unosDno);
    ploca.appendChild(povrat);
    ploca.appendChild(akcije);
    kolona.appendChild(ploca);

    function upisiZnamenku(d) {
      if (st.locked) return;
      var r = J.upisi(q, st.response, fokus, d);
      fokus = r.focus;
      cfg.onRespond(r.response);
    }
    function brisiZnamenku() {
      if (st.locked) return;
      var r = J.obrisi(q, st.response, fokus);
      fokus = r.focus;
      cfg.onRespond(r.response);
    }
    function odgovori(r) { if (!st.locked) cfg.onRespond(r); }

    // — unos —
    function polja() {
      unos.textContent = ''; jednoMjesto.textContent = '';
      var b = q.body;
      if (kind === 'blanks') {
        var cilj = jedno ? jednoMjesto : unos;
        var red = el('div', 'vj-polja' + (b.answers.length >= 6 ? ' je-malo' : ''));
        var i = -1;
        b.parts.forEach(function (p) {
          if (p !== null) { red.appendChild(tekstEl('span', 'vj-dio', p)); return; }
          i += 1;
          var k = i;
          var f = gumb('vj-polje', null, function () { fokus = k; osvjeziPolja(); });
          f.setAttribute('data-i', String(k));
          var oznakaPolja = fmt('skola.blankN', { n: k + 1 });
          f.setAttribute('aria-label', oznakaPolja);
          red.appendChild(f);
        });
        cilj.appendChild(red);
      } else if (kind === 'pv') {
        var tab = el('div', 'vj-mjesta vj-mjesta--unos');
        motor.PLACES.forEach(function (p, k) {
          var c = el('div', 'vj-mjesto');
          c.appendChild(el('span', 'vj-mjesto-ime', p));
          var f = gumb('vj-polje vj-polje--mjesto', null, function () { fokus = k; osvjeziPolja(); });
          f.setAttribute('data-i', String(k));
          var oznakaMjesta = fmt('skola.placeN', { p: p });
          f.setAttribute('aria-label', oznakaMjesta);
          c.appendChild(f);
          tab.appendChild(c);
        });
        unos.appendChild(tab);
      } else if (kind === 'column') {
        unos.appendChild(mrezaStupaca(q, { unos: true, odgovor: st.response, prov: st.locked ? motor.columnCheck(q, st.response) : null,
          fokus: function (k) { if (st.locked) return; fokus = k; osvjeziPolja(); } }));
        unos.appendChild(el('p', 'vj-malo vj-stupci-upute', tr(q.body.op === '-' ? 'skola.column.hintSub' : 'skola.column.hint')));
      } else if (kind === 'mc') {
        var g = el('div', 'vj-izbori' + (b.layout === 'cmp' ? ' je-cmp' : b.layout === 'wide' ? ' je-wide' : ''));
        g.setAttribute('role', 'group');
        b.options.forEach(function (o, k) {
          var on = st.response.choice === k;
          var x = gumb('vj-odabir' + (on ? ' je-odabran' : ''), o, function () { odgovori({ kind: 'mc', choice: k }); });
          x.setAttribute('aria-pressed', String(on));
          x.setAttribute('data-k', String(k));
          x.disabled = st.locked;
          g.appendChild(x);
        });
        unos.appendChild(g);
      } else if (kind === 'tiles') {
        var odabrano = st.response.picked;
        var odg = el('div', 'vj-slozeno');
        odabrano.forEach(function (k) {
          var x = gumb('vj-plocica je-slozena', b.tiles[k], function () { odgovori({ kind: 'tiles', picked: odabrano.filter(function (y) { return y !== k; }) }); });
          x.setAttribute('data-k', String(k));
          x.disabled = st.locked;
          odg.appendChild(x);
        });
        var banka = el('div', 'vj-banka');
        b.tiles.forEach(function (_, k) {
          if (odabrano.indexOf(k) >= 0) return;
          var x = gumb('vj-plocica', b.tiles[k], function () { odgovori({ kind: 'tiles', picked: odabrano.concat([k]) }); });
          x.setAttribute('data-k', String(k));
          x.disabled = st.locked;
          banka.appendChild(x);
        });
        unos.appendChild(odg); unos.appendChild(banka);
      } else if (kind === 'order') {
        var pick = st.response.picked;
        var lista = el('div', 'vj-redoslijed');
        b.items.forEach(function (v, k) {
          var pos = pick.indexOf(k), on = pos >= 0;
          var x = gumb('vj-odabir vj-redak' + (on ? ' je-odabran' : ''), null,
            function () { odgovori({ kind: 'order', picked: on ? pick.filter(function (y) { return y !== k; }) : pick.concat([k]) }); });
          x.setAttribute('aria-pressed', String(on));
          x.setAttribute('data-k', String(k));
          x.disabled = st.locked;
          x.appendChild(el('span', 'vj-redni', on ? String(pos + 1) : ''));
          x.appendChild(el('span', 'vj-redak-broj', motor.fmt(v)));
          lista.appendChild(x);
        });
        unos.appendChild(lista);
      }
    }
    function osvjeziPolja() {
      var b = q.body, r = st.response;
      var svi = kolona.querySelectorAll('.vj-polje');
      var prov = kind === 'column' && st.locked ? motor.columnCheck(q, r) : null;
      // Uputa nestaje čim dijete počne tipkati: pad mora stati iznad ljepljive ploče i na 320 × 568.
      if (kind === 'column') kolona.classList.toggle('je-pocelo', r.digits.some(function (d) { return d !== ''; }) || r.carries.some(function (d) { return d !== ''; }));
      Array.prototype.forEach.call(svi, function (f) {
        var k = Number(f.getAttribute('data-i'));
        var v;
        if (kind === 'column') {
          var w = b.carries.length, bilj = k >= w, p = bilj ? k - w : k;
          v = (bilj ? r.carries[p] : r.digits[p]) || '';
          oznaciCeliju(f, q, p, bilj, v, prov);
        } else v = kind === 'blanks' ? (r.values[k] || '') : (r.cells[k] || '');
        if (kind === 'blanks') { var n = motor.parseNum(v); v = n === null ? v : motor.fmt(n); }
        f.textContent = v;
        var aktivno = k === fokus && !st.locked;
        f.classList.toggle('je-aktivno', aktivno);
        if (aktivno) f.setAttribute('aria-current', 'true'); else f.removeAttribute('aria-current');
        f.disabled = st.locked;
      });
      return b;
    }
    function dugmad() {
      akcije.textContent = '';
      if (st.locked) {
        if (objasni && st.feedback && !st.feedback.correct) akcije.appendChild(objasni);
        akcije.appendChild(dalje);
      } else {
        akcije.appendChild(provjeri);
      }
      brojcanik.hidden = st.locked || !pad;
    }
    function povratak() {
      povrat.textContent = '';
      povrat.className = 'vj-povrat';
      if (!st.feedback) return;
      povrat.classList.add(st.feedback.correct ? 'je-tocno' : 'je-netocno');
      povrat.appendChild(el('strong', 'vj-povrat-naslov', st.feedback.correct ? tr('skola.right') : tr('skola.wrong')));
      if (!st.feedback.correct) povrat.appendChild(el('span', 'vj-povrat-tekst', fmt('skola.correctIs', { x: motor.correctText(q) })));
    }

    function postavi(novo) {
      var prije = st;
      st = novo;
      var treba = !izgradeno || prije.locked !== st.locked
        || (kind !== 'blanks' && kind !== 'pv' && kind !== 'column' && prije.response !== st.response);
      var fokusiran = document.activeElement && document.activeElement.getAttribute && document.activeElement.closest && document.activeElement.closest('.vj-unos')
        ? document.activeElement.getAttribute('data-k') : null;
      if (treba) {
        polja();
        if (fokusiran !== null) {
          var natrag = unos.querySelector('[data-k="' + String(fokusiran).replace(/[^0-9]/g, '') + '"]');
          if (natrag && !natrag.disabled) natrag.focus({ preventScroll: true });
        }
      }
      izgradeno = true;
      if (pad) osvjeziPolja();
      provjeri.disabled = !motor.isComplete(q, st.response);
      dugmad();
      povratak();
      if (st.locked && !bilo) dalje.focus({ preventScroll: true });
      bilo = st.locked;
    }

    // Prava tipkovnica na računalu: znamenke, Backspace i Enter (Provjeri / Dalje).
    function kad(e) {
      var stranica = document.getElementById('skola-page');
      if (!stranica || !stranica.classList.contains('active') || e.ctrlKey || e.metaKey || e.altKey) return;
      var meta = e.target && e.target.closest ? e.target.closest('button, a') : null;
      if (e.key === 'Enter') {
        if (meta) return;           // fokusirani gumb sam odgovara na Enter
        e.preventDefault();
        if (st.locked) cfg.onNext(); else if (motor.isComplete(q, st.response)) cfg.onSubmit();
        return;
      }
      if (st.locked || !pad) return;
      if (/^[0-9]$/.test(e.key)) upisiZnamenku(e.key);
      else if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); brisiZnamenku(); }
      else if (kind === 'column' && STRELICE[e.key]) {
        e.preventDefault();
        fokus = J.kreni(q, st.response, fokus, STRELICE[e.key]);
        osvjeziPolja();
      }
    }
    if (tipke) tipke();         // jedan slušač odjednom: novo pitanje ne smije ostaviti staro uz sebe
    document.addEventListener('keydown', kad);
    tipke = function () { document.removeEventListener('keydown', kad); };

    return { el: kolona, postavi: postavi, fokusZadatak: function () { try { tekst.focus({ preventScroll: true }); } catch (e) { /* ništa */ } } };
  }

  // ── 5) RUNDA ────────────────────────────────────────────────────────────────────────────
  /**
   * Sjeme generatora runde: vrijeme. Jedino mjesto gdje se može zadati izvana je `sessionStorage`
   * (`sokrat-vjezbaj-sjeme`), i to je ŠAV ZA TESTOVE: Playwright tako zna koji će zadatci doći pa ih
   * može točno (ili namjerno krivo) riješiti kroz sučelje. Dijete ga nikad ne postavlja.
   */
  function sjeme(pomak) {
    try {
      var x = Number(window.sessionStorage.getItem('sokrat-vjezbaj-sjeme'));
      if (x > 0 && isFinite(x)) return (x + (pomak || 0)) >>> 0;
    } catch (e) { /* privatni način */ }
    return Date.now() >>> 0;
  }

  function pokreniRundu(jedinica, nacin) {
    var rng = motor.createRng(sjeme());
    var vel = S.velicina;
    // Stare greške se vraćaju kao slični zadatci: do 2 u običnoj rundi, cijela runda u „Popravi greške".
    var dospjele = motor.dueMistakes(S.napredak, Date.now()).slice(0, nacin === 'review' ? vel : 2);
    var vraceni = [];
    dospjele.forEach(function (m) {
      try { var s = motor.similar(m.q, rng); vraceni.push(Object.assign({}, s, { review: m.id })); } catch (e) { /* tema bez generatora: preskoči */ }
    });
    var jed = jedinica || motor.UNITS.filter(function (u) { return (S.predmet.content.practice.units || []).indexOf(u.id) >= 0; })[0];
    var pitanja = (nacin === 'review' && vraceni.length) ? vraceni : motor.buildRound(jed, vel, rng, vraceni);
    S.runda = { jedinica: nacin === 'review' ? null : jed, nacin: nacin, velicina: vel, state: motor.startRound(pitanja), naucene: [] };
    crtajRundu();
  }

  function crtajRundu() {
    S.pogled = 'runda';
    var R = S.runda;
    var w = okvir('vj-okvir--runda');
    var vrh = el('div', 'vj-vrh');
    var izlaz = gumb('vj-zatvori', '✕', function () { S.runda = null; crtajHub(); });
    izlaz.setAttribute('aria-label', tr('skola.exit'));
    vrh.appendChild(izlaz);
    var crtice = el('div', 'vj-crtice');
    crtice.setAttribute('role', 'presentation');
    R.state.questions.forEach(function () { crtice.appendChild(el('span', 'vj-crtica')); });
    vrh.appendChild(crtice);
    w.appendChild(vrh);
    var brojac = el('p', 'vj-brojac');
    brojac.setAttribute('aria-live', 'polite');
    w.appendChild(brojac);

    function osvjeziVrh() {
      var s = R.state;
      Array.prototype.forEach.call(crtice.children, function (c, i) {
        c.className = 'vj-crtica' + (i < s.results.length ? ' je-gotova' : i === s.index ? ' je-trenutna' : '');
      });
      brojac.textContent = fmt('skola.taskOf', { n: Math.min(s.index + 1, s.questions.length), total: s.questions.length });
    }

    var pitanje = null;
    function gradiPitanje() {
      var s = R.state, q = s.questions[s.index];
      if (pitanje) pitanje.el.remove();
      pitanje = Pitanje({
        q: q,
        onRespond: function (r) { R.state = motor.roundReducer(R.state, { type: 'respond', response: r }); osvjezi(); },
        onSubmit: function () { R.state = motor.roundReducer(R.state, { type: 'submit', at: Date.now() }); osvjezi(); },
        onNext: function () {
          var prije = R.state.index;
          R.state = motor.roundReducer(R.state, { type: 'next', at: Date.now() });
          if (R.state.phase === 'done') { zavrsiRundu(); return; }
          if (R.state.index !== prije) { gradiPitanje(); osvjezi(); pitanje.fokusZadatak(); }
        },
        nextLabel: s.index + 1 < s.questions.length ? tr('skola.next') : tr('skola.result'),
        onExplain: function () { otvoriLekciju(R.state.results[R.state.results.length - 1], 'runda'); }
      });
      w.appendChild(pitanje.el);
    }
    function osvjezi() {
      var s = R.state;
      osvjeziVrh();
      var zadnji = s.results[s.results.length - 1];
      pitanje.postavi({ response: s.response, locked: s.phase !== 'answering',
        feedback: s.phase === 'feedback' && zadnji ? { correct: zadnji.correct } : null });
    }
    gradiPitanje();
    osvjezi();
    uvrh(null);
    pitanje.fokusZadatak();
  }

  function zavrsiRundu() {
    var R = S.runda;
    var sad = Date.now();
    var n = motor.recordRound(S.napredak, R.jedinica ? R.jedinica.id : (S.predmet.content.practice.units[0]), R.state.results, sad);
    // Lekcije dovršene usred runde: greška je tek sad upisana, pa se „naučeno" primjenjuje poslije.
    R.naucene.forEach(function (l) { n = motor.lessonDone(n, motor.recordIdFor(l.q, n), l.tocno, sad); });
    S.napredak = n;
    spremi();
    S.zadnja = { state: R.state, jedinica: R.jedinica, velicina: R.velicina, nacin: R.nacin };
    S.runda = null;
    crtajSazetak();
  }

  // ── 6) SAŽETAK ───────────────────────────────────────────────────────────────────────────
  function crtajSazetak() {
    S.pogled = 'sazetak';
    var Z = S.zadnja;
    var w = okvir();
    var sc = motor.score(Z.state);
    var zv = el('div', 'vj-zvijezde');
    zv.setAttribute('role', 'img');
    var opisZvijezda = fmt('skola.stars', { n: sc.stars });
    zv.setAttribute('aria-label', opisZvijezda);
    for (var i = 0; i < 5; i++) zv.appendChild(el('span', 'vj-zvijezda' + (i < sc.stars ? ' je-puna' : ''), i < sc.stars ? '★' : '☆'));
    w.appendChild(zv);
    var glava = sc.correct >= 4 ? 'skola.headline.great' : sc.correct >= 2 ? 'skola.headline.good' : 'skola.headline.again';
    var h = naslov(w, null, fmt('skola.scoreLine', { c: sc.correct, t: sc.total, h: tr(glava) }));
    var krive = Z.state.results.filter(function (r) { return !r.correct; });
    w.appendChild(el('p', 'vj-malo', krive.length === 0 ? tr('skola.mistakes.zero') : fmt('skola.mistakes.' + J.oblik(krive.length, jezik()), { n: krive.length })));

    krive.forEach(function (r) {
      var k = el('section', 'vj-greska');
      k.appendChild(tekstEl('p', 'vj-zadatak je-manji', r.q.prompt));
      if (r.q.visual) { var vz = slika(r.q.visual); if (vz) k.appendChild(vz); }
      if (r.q.body.kind === 'column' && r.r.kind === 'column') k.appendChild(mrezaPrikaz(r.q, r.r));
      k.appendChild(odgovorRed('skola.yourAnswer', motor.responseText(r.q, r.r), 'je-moj'));
      k.appendChild(odgovorRed('skola.correctAnswer', motor.correctText(r.q), 'je-tocan'));
      if (r.q.solution.pvTable) k.appendChild(mjesnaTablica(r.q.solution.pvTable.n, r.q.solution.pvTable.highlightZeros));
      k.appendChild(tekstEl('p', 'vj-rjesenje', r.q.solution.text));
      if (r.q.solution.tip) k.appendChild(tekstEl('p', 'vj-trik', r.q.solution.tip));
      var stanje = (S.napredak.mistakes.filter(function (m) { return m.id === motor.recordIdFor(r.q, S.napredak); })[0] || {}).state;
      if (stanje === 'learned' || stanje === 'tried') {
        k.appendChild(el('span', 'vj-stanje' + (stanje === 'learned' ? ' je-naucen' : ''), stanje === 'learned' ? tr('skola.learned') : tr('skola.keepPracticing')));
      }
      k.appendChild(gumb('vj-cta vj-cta--zuti', tr('skola.explain'), function () { otvoriLekciju(r, 'sazetak'); }));
      w.appendChild(k);
    });

    var kraj = el('div', 'vj-kraj');
    kraj.appendChild(gumb('vj-cta', tr('skola.again'), function () {
      if (Z.nacin === 'review') pokreniRundu(null, 'review'); else pokreniRundu(Z.jedinica, null);
    }));
    kraj.appendChild(gumb('vj-cta vj-cta--sporedni', tr('skola.home'), function () { crtajHub(); }));
    w.appendChild(kraj);
    uvrh(h);
  }

  function odgovorRed(kljuc, vrijednost, cls) {
    var r = el('div', 'vj-odgovor ' + cls);
    r.appendChild(el('span', 'vj-odgovor-ime', tr(kljuc)));
    r.appendChild(el('span', 'vj-odgovor-vrijednost', vrijednost));
    return r;
  }

  // ── 7) LEKCIJA O GREŠCI ──────────────────────────────────────────────────────────────────
  function otvoriLekciju(rezultat, odakle) {
    var rng = motor.createRng(sjeme(1));
    S.lekcija = { res: rezultat, od: odakle, lekcija: motor.buildLesson(rezultat.q, rezultat.r, rng), korak: 0, r: null, provjereno: null, provjerenoU: 0 };
    crtajLekciju();
  }

  function zatvoriLekciju() {
    var od = S.lekcija.od;
    S.lekcija = null;
    if (od === 'runda') crtajRundu(); else crtajSazetak();
  }

  function crtajLekciju() {
    S.pogled = 'lekcija';
    var L = S.lekcija;
    var ukupno = L.lekcija.steps.length + 1;
    var w = okvir('vj-okvir--lekcija');
    var zadnji = L.korak >= L.lekcija.steps.length;
    var korak = zadnji ? null : L.lekcija.steps[L.korak];
    var oznaka = zadnji ? tr('skola.lesson.yourTurn')
      : korak.kind === 'mistake' ? tr('skola.lesson.mistake')
      : korak.kind === 'how' ? korak.label : tr('skola.lesson.reminder');
    var naslovKoraka = zadnji ? null : korak.kind === 'how' ? korak.title : korak.kind === 'reminder' ? korak.reminder.title : null;

    var vrh = el('div', 'vj-vrh');
    var zat = gumb('vj-zatvori', '✕', function () { zatvoriLekciju(); });
    zat.setAttribute('aria-label', tr('skola.lesson.close'));
    vrh.appendChild(zat);
    var crtice = el('div', 'vj-crtice');
    for (var i = 0; i < ukupno; i++) crtice.appendChild(el('span', 'vj-crtica' + (i < L.korak ? ' je-gotova' : i === L.korak ? ' je-trenutna' : '')));
    vrh.appendChild(crtice);
    w.appendChild(vrh);
    w.appendChild(el('p', 'vj-oznaka-koraka', oznaka));
    var h = el('h1', 'vj-naslov vj-naslov--lekcija', naslovKoraka || '');
    h.tabIndex = -1;
    if (naslovKoraka) w.appendChild(h);

    if (zadnji) {
      var t = L.lekcija.tryIt;
      var pitanje = Pitanje({
        q: t,
        onRespond: function (r) { L.r = r; osvjezi(); },
        onSubmit: function () { L.provjereno = motor.check(t, L.r || motor.emptyResponse(t)); L.provjerenoU = Date.now(); osvjezi(); },
        onNext: function () {
          if (Date.now() - L.provjerenoU < motor.NEXT_LOCK_MS) return;     // dvostruki dodir ne preskače povratnu informaciju
          var res = L.res;
          if (S.runda) S.runda.naucene.push({ q: res.q, tocno: !!L.provjereno });
          else { S.napredak = motor.lessonDone(S.napredak, motor.recordIdFor(res.q, S.napredak), !!L.provjereno, Date.now()); spremi(); }
          zatvoriLekciju();
        },
        nextLabel: tr('skola.lesson.done')
      });
      w.appendChild(pitanje.el);
      var osvjezi = function () {
        pitanje.postavi({ response: L.r || motor.emptyResponse(t), locked: L.provjereno !== null,
          feedback: L.provjereno === null ? null : { correct: L.provjereno } });
      };
      osvjezi();
      uvrh(null);
      pitanje.fokusZadatak();
      return;
    }

    var tijelo = el('div', 'vj-lekcija-tijelo');
    if (korak.kind === 'mistake') {
      tijelo.appendChild(tekstEl('p', 'vj-zadatak je-manji', korak.prompt));
      if (korak.visual) { var vz = slika(korak.visual); if (vz) tijelo.appendChild(vz); }
      var res = L.res;
      if (res.q.body.kind === 'column' && res.r.kind === 'column') {
        // Tvoj račun u stupcima: pogrešne znamenke označene, a stupac prve greške istaknut.
        tijelo.appendChild(el('p', 'vj-malo', tr('skola.column.yours')));
        tijelo.appendChild(mrezaPrikaz(res.q, res.r, korak.column));
      }
      var par = el('div', 'vj-usporedi');
      [['skola.lesson.your', korak.your, 'je-moj'], ['skola.lesson.correct', korak.correct, 'je-tocan']].forEach(function (x) {
        var k = el('div', 'vj-kutija ' + x[2]);
        k.appendChild(el('span', 'vj-kutija-ime', tr(x[0])));
        var b = oznacenBroj(x[1], korak.marks);
        b.classList.add('vj-kutija-broj');
        k.appendChild(b);
        par.appendChild(k);
      });
      tijelo.appendChild(par);
      var d = korak.diagnosis;
      var zuta = el('div', 'vj-dijagnoza');
      zuta.appendChild(el('p', 'vj-dijagnoza-naslov', d ? d.title : tr('skola.lesson.lookTogether')));
      zuta.appendChild(tekstEl('p', null, d ? d.text : tr('skola.lesson.lookTogetherText')));
      tijelo.appendChild(zuta);
    } else if (korak.kind === 'how') {
      if (korak.visual) { var sl = slika(korak.visual); if (sl) tijelo.appendChild(sl); }
      tijelo.appendChild(tekstEl('p', 'vj-lekcija-tekst', korak.text));
    } else {
      tijelo.appendChild(podsjetnik(korak.reminder));
    }
    w.appendChild(tijelo);
    var pod = el('div', 'vj-dno');
    var d2 = gumb('vj-cta', tr('skola.next'), function () { L.korak += 1; crtajLekciju(); });
    d2.setAttribute('data-lekcija-dalje', '1');
    pod.appendChild(d2);
    w.appendChild(pod);
    uvrh(naslovKoraka ? h : null);
    if (!naslovKoraka) { var oz = w.querySelector('.vj-oznaka-koraka'); oz.tabIndex = -1; try { oz.focus({ preventScroll: true }); } catch (e) { /* ništa */ } }
  }

  // ── ulaz iz rutera ───────────────────────────────────────────────────────────────────────
  function ulaz(d) {
    d = d || {};
    korijen = document.getElementById('skolaRoot');
    if (!korijen) return;
    S.runda = null; S.lekcija = null;
    var razred = d.grade ? SokratCatalog.schoolGrade(d.grade) : null;
    if (!razred) { S.grade = null; S.slug = null; crtajRazrede(); return; }
    S.grade = razred.grade;
    var predmet = d.slug ? SokratCatalog.schoolSubject(razred.grade, d.slug) : null;
    if (!predmet) { S.slug = null; crtajPredmete(razred); return; }
    S.slug = predmet.slug;
    S.predmet = predmet;
    ocisti();
    korijen.appendChild(el('p', 'vj-ucitavanje', tr('skola.loading')));
    ucitajMotor().then(function () {
      // Uđi li netko drugi u međuvremenu na drugu rutu, ne crtaj preko nje.
      if (!(AppState.nav.page === 'skola')) return;
      S.napredak = J.ucitajNapredak(pohrana, predmet.storageKey, motor.parseProgress);
      S.velicina = J.ucitajVelicinu(pohrana);
      crtajHub();
    }).catch(function (e) {
      console.warn('[skola]', e);
      ocisti();
      korijen.appendChild(el('p', 'vj-ucitavanje', tr('skola.loadError')));
    });
  }

  /** Promjena jezika sučelja: ista stranica iznova, runda i lekcija ostaju gdje jesu. */
  function crtajTrenutno() {
    var stranica = document.getElementById('skola-page');
    if (!korijen || !stranica || !stranica.classList.contains('active')) return;
    if (S.pogled === 'razredi') crtajRazrede();
    else if (S.pogled === 'predmeti') crtajPredmete(SokratCatalog.schoolGrade(S.grade));
    else if (!motor || !S.predmet) return;
    else if (S.pogled === 'hub') crtajHub();
    else if (S.pogled === 'teorija') crtajTeoriju();
    else if (S.pogled === 'tema') crtajTemu(S.tema);
    else if (S.pogled === 'runda' && S.runda) crtajRundu();
    else if (S.pogled === 'sazetak' && S.zadnja) crtajSazetak();
    else if (S.pogled === 'lekcija' && S.lekcija) crtajLekciju();
  }

  /** Router (navigateTo) odlazi sa stranice: makni slušač tipkovnice i ne drži rundu u tijeku. */
  function zaustavi() { if (tipke) { tipke(); tipke = null; } }

  window.initSkola = ulaz;
  window.renderSkolaText = crtajTrenutno;
  window.zaustaviSkolu = zaustavi;
})();
