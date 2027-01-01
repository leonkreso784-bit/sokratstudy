// ===== SOKRAT STUDY — POČETNA `#/pocetna`: objave i rasprave kroz sve predmete (WIDGETI 3) =====
//
// Čita javni RPC `pocetna_popis(p_prikaz, p_predmeti, p_offset)` (`supabase/w1-pocetna.sql`; smije i gost).
// Glas „korisno" i spremanje NE dupliciraju `mreza-korisno.js`: u toku su poveznice na otvorenu objavu.
//
// ⚠️ Sve iz podataka (naslov, kartica, autor, početak) ide ISKLJUČIVO kroz `textContent`.

(function () {
  'use strict';

  var M = window.SokratMreza;
  if (!M) return;
  var U = M.ui, el = M.alati.el, gumb = M.alati.gumb;
  var PRIKAZI = [['za_tebe', 'pocetna.forYou'], ['novo', 'pocetna.new'], ['pitanja', 'pocetna.questions'], ['pratim', 'pocetna.following']];
  var VRSTE = { pitanje: 'mreza.rasprava.question', savjet: 'mreza.rasprava.tip', rok: 'mreza.rasprava.deadline', rezultat: 'mreza.rezultat.vrsta' };
  var NAJVISE_CIPOVA = 10, NAJVISE_PREDMETA = 60, STRANICA = 20;

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var n_ = function (k, n) { return t(k).replace('{n}', function () { return String(n); }); };

  var prikaz = 'za_tebe';
  var izbor = '';          // '' = sve · 'moji' · id predmeta
  var videni = [];         // predmeti viđeni u toku (za čipove); javni podaci
  var stanje = null;       // { stavke, od, ima, ucitava, greska }
  var pitaj = false;       // otvoren izbor predmeta za pitanje

  function predmet(id) { return typeof SokratCatalog !== 'undefined' ? SokratCatalog.getSubject(id) : null; }

  /** „Moji predmeti" = predmeti kataloga s napretkom na ovom uređaju (sinkronizacija ga spaja s računom). */
  function moji() {
    if (typeof allReachableSubjects !== 'function' || typeof getSubjectProgress !== 'function') return [];
    return allReachableSubjects().filter(function (s) { return getSubjectProgress(s.storageKey).started; })
      .map(function (s) { return s.id; }).slice(0, NAJVISE_PREDMETA);
  }
  function filtar() {
    if (izbor === 'moji') { var m = moji(); return m.length ? m : null; }
    return izbor ? [izbor] : null;
  }

  function vrijeme(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var s = Math.round((d.getTime() - Date.now()) / 1000), a = Math.abs(s);
    if (a < 60) return t('pocetna.justNow');
    var jed = a < 3600 ? ['minute', 60] : a < 86400 ? ['hour', 3600] : a < 604800 ? ['day', 86400] : null;
    if (!jed || typeof Intl.RelativeTimeFormat !== 'function') return M.alati.datum(iso);
    var lang = typeof window.getUiLang === 'function' ? window.getUiLang() : 'en';
    try { return new Intl.RelativeTimeFormat(lang, { numeric: 'auto', style: 'short' }).format(Math.round(s / jed[1]), jed[0]); }
    catch (e) { return M.alati.datum(iso); }
  }

  function veza(cls, put, tekst, stranica) {
    var a = el('a', cls, tekst);
    var ruta = stranica || 'zajednica';
    a.href = routeFor(ruta, put);
    a.addEventListener('click', function (e) { e.preventDefault(); navigateTo(ruta, put); });
    return a;
  }
  function ikona(cls) { return M.alati.ikona(cls); }

  // ── stavke ──────────────────────────────────────────────────────────────────────────────────
  function glavaStavke(o, znacka, vrstaCls) {
    var h = el('header', 'pocetna-stavka__glava');
    var ime = typeof o.autor === 'string' && o.autor ? o.autor : '';
    var av = el('span', 'pocetna-avatar', (ime || t('igra.player')).charAt(0).toUpperCase());
    av.setAttribute('aria-hidden', 'true');
    h.appendChild(av);
    var tko = el('div', 'pocetna-stavka__tko');
    if (ime && U.NADIMAK.test(ime)) tko.appendChild(veza('pocetna-autor', { nadimak: ime }, '@' + ime, 'korisnik'));
    else tko.appendChild(el('span', 'pocetna-autor', ime || t('igra.player')));
    var p = predmet(o.predmet);
    tko.appendChild(el('small', null, [p ? p.name : o.predmet, vrijeme(o.objavljeno)].filter(Boolean).join(' · ')));
    h.appendChild(tko);
    h.appendChild(el('span', 'pocetna-znacka' + (vrstaCls || ''), znacka));
    return h;
  }

  function radnja(put, ikonaCls, tekst, ime) {
    var a = veza('pocetna-radnja', put);
    a.appendChild(ikona(ikonaCls));
    if (tekst != null) a.appendChild(el('span', null, tekst));
    if (ime) a.setAttribute('aria-label', ime);
    return a;
  }

  function objava(o) {
    var put = { predmet: o.predmet, objava: o.id };
    var c = el('article', 'pocetna-stavka');
    c.setAttribute('data-tip', 'objava');
    c.appendChild(glavaStavke(o, t('mreza.post')));
    var h = el('h2', 'pocetna-stavka__naslov');
    h.appendChild(veza(null, put, o.naslov));
    c.appendChild(h);
    var img = U.naslovnica(o);
    if (img) c.appendChild(img);
    var k = o.kartica;
    if (k && k.pitanje) {
      var pr = el('div', 'pocetna-kartica');
      pr.appendChild(el('small', null, t('pocetna.card')));
      pr.appendChild(el('b', null, k.pitanje));
      if (k.odgovor) pr.appendChild(el('p', null, k.odgovor));
      c.appendChild(pr);
    }
    var uci = veza('pocetna-uci', put, t('pocetna.study'));
    uci.appendChild(ikona('fas fa-chevron-right'));
    c.appendChild(uci);
    var f = el('footer', 'pocetna-stavka__radnje');
    var korisno = Number(o.korisno) || 0, kom = Number(o.komentara) || 0;
    var kor = radnja(put, (o.moj_glas ? 'fas' : 'far') + ' fa-thumbs-up', n_('pocetna.useful', korisno));
    if (o.moj_glas) kor.classList.add('pocetna-radnja--moj');
    f.appendChild(kor);
    f.appendChild(radnja(put, 'far fa-comment', String(kom), n_('pocetna.comments', kom)));
    var sp = radnja(put, 'far fa-bookmark', null, t('mreza.spremi.gumb'));
    sp.classList.add('pocetna-radnja--kraj');
    f.appendChild(sp);
    c.appendChild(f);
    return c;
  }

  function rasprava(o) {
    var put = { predmet: o.predmet, rasprava: o.id };
    var c = el('article', 'pocetna-stavka');
    c.setAttribute('data-tip', 'rasprava');
    c.appendChild(glavaStavke(o, t(VRSTE[o.vrsta] || VRSTE.pitanje), ' pocetna-znacka--rasprava'));
    var h = el('h2', 'pocetna-stavka__naslov');
    h.appendChild(veza(null, put, o.naslov));
    c.appendChild(h);
    if (o.rezultat) c.appendChild(el('p', 'pocetna-stavka__tekst mreza-rezultat', window.SokratMrezaRasprava.rezultat(o.rezultat)));
    if (o.pocetak) c.appendChild(el('p', 'pocetna-stavka__tekst', o.pocetak));
    if (o.rezultat) {
      var igraj = veza('pocetna-uci mreza-igraj', { subject: o.predmet }, t('mreza.rezultat.igraj'), 'igra');
      igraj.appendChild(ikona('fas fa-chevron-right'));
      c.appendChild(igraj);
    }
    var f = el('footer', 'pocetna-stavka__radnje');
    f.appendChild(radnja(put, 'far fa-comment', n_('mreza.rasprava.replies', Number(o.odgovora) || 0)));
    if (o.rijeseno) f.appendChild(el('span', 'pocetna-rijeseno', t('mreza.rasprava.solved')));
    c.appendChild(f);
    return c;
  }

  // ── glava stranice ──────────────────────────────────────────────────────────────────────────
  function dugme(cls, tekst, pritisnut, fokus, klik) {
    var b = el('button', cls, tekst);
    b.type = 'button';
    if (pritisnut != null) b.setAttribute('aria-pressed', String(pritisnut));
    b.setAttribute('data-fokus', 'pocetna:' + fokus);
    b.addEventListener('click', klik);
    return b;
  }

  function prekidac() {
    var w = el('div', 'pocetna-prekidac');
    w.setAttribute('role', 'group');
    w.setAttribute('aria-label', t('pocetna.viewLabel'));
    PRIKAZI.forEach(function (p) {
      if (p[0] === 'pratim' && !M.alati.prijavljen()) return;   // tok „Pratim" je samo za prijavljene
      var b = dugme('pocetna-prekidac__gumb', t(p[1]), prikaz === p[0], 'prikaz:' + p[0], function () {
        if (prikaz !== p[0]) { prikaz = p[0]; ucitaj(true); }
      });
      b.setAttribute('data-prikaz', p[0]);
      w.appendChild(b);
    });
    return w;
  }

  function cipovi() {
    var w = el('div', 'pocetna-cipovi');
    w.setAttribute('role', 'group');
    w.setAttribute('aria-label', t('pocetna.subjectsLabel'));
    function cip(id, tekst) {
      var b = dugme('pocetna-cip', tekst, izbor === id, 'cip:' + id, function () {
        if (izbor !== id) { izbor = id; ucitaj(true); }
      });
      b.setAttribute('data-cip', id || 'sve');
      w.appendChild(b);
    }
    cip('', t('mreza.rasprava.all'));
    var m = moji();
    if (m.length) cip('moji', t('pocetna.mine'));
    var ids = [];
    (izbor && izbor !== 'moji' ? [izbor] : []).concat(m, videni).forEach(function (id) {
      if (ids.indexOf(id) === -1 && predmet(id) && ids.length < NAJVISE_CIPOVA) ids.push(id);
    });
    ids.forEach(function (id) { cip(id, predmet(id).name); });
    return w;
  }

  /** „Postavi pitanje": rasprava živi pod predmetom → najprije predmet, pa postojeći obrazac. */
  function izborPredmeta() {
    var f = el('form', 'pocetna-pitaj');
    var natpis = el('label', 'pocetna-pitaj__polje');
    natpis.appendChild(el('span', null, t('pocetna.askPick')));
    var s = el('select', 'auth-modal__input');
    s.setAttribute('data-fokus', 'pocetna:predmet');
    var svi = typeof allReachableSubjects === 'function' ? allReachableSubjects() : [];
    var m = moji();
    svi.slice().sort(function (a, b) {
      return (m.indexOf(b.id) !== -1) - (m.indexOf(a.id) !== -1) || a.name.localeCompare(b.name);
    }).forEach(function (p) {
      var op = el('option', null, p.name);
      op.value = p.id;
      s.appendChild(op);
    });
    if (predmet(izbor)) s.value = izbor;
    natpis.appendChild(s);
    f.appendChild(natpis);
    var ok = el('button', 'cta-button primary', t('pocetna.askGo'));
    ok.type = 'submit';
    f.appendChild(ok);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!s.value) return;
      pitaj = false;
      if (window.SokratMrezaRasprava) window.SokratMrezaRasprava.otvoriObrazac(s.value);
      navigateTo('zajednica', { predmet: s.value, rasprava: true });
    });
    return f;
  }

  function sastavljac() {
    var s = el('section', 'pocetna-sastav');
    s.setAttribute('aria-label', t('pocetna.composer'));
    var red = el('div', 'pocetna-sastav__red');
    var obj = dugme('pocetna-sastav__gumb', null, null, 'objavi', function () { navigateTo('materials'); });
    obj.id = 'pocetnaObjavi';
    obj.appendChild(ikona('fas fa-plus'));
    obj.appendChild(el('span', null, t('pocetna.publish')));
    var pit = dugme('pocetna-sastav__gumb', null, null, 'pitaj', function () { pitaj = !pitaj; crtaj(); });
    pit.id = 'pocetnaPitaj';
    pit.setAttribute('aria-expanded', String(pitaj));
    pit.appendChild(ikona('far fa-comment-dots'));
    pit.appendChild(el('span', null, t('pocetna.ask')));
    red.appendChild(obj);
    red.appendChild(pit);
    s.appendChild(red);
    if (pitaj) s.appendChild(izborPredmeta());
    return s;
  }

  // ── crtanje ─────────────────────────────────────────────────────────────────────────────────
  function kostur() {
    var w = el('div', 'pocetna-tok');
    var p = el('p', 'visually-hidden', t('mreza.loading'));
    p.setAttribute('role', 'status');
    w.appendChild(p);
    for (var i = 0; i < 3; i++) {
      var k = el('div', 'pocetna-stavka pocetna-kostur');
      k.setAttribute('aria-hidden', 'true');
      k.appendChild(el('i'));
      k.appendChild(el('i'));
      k.appendChild(el('i'));
      w.appendChild(k);
    }
    return w;
  }

  /** Prazan tok „Pratim": ne pratiš ništa (put do predmeta) ili pratiš, a nema novoga. */
  function prazanPratim(main, v) {
    if (v.pratim === undefined) {
      v.pratim = null;
      M.rpc('moje_pracenje').then(function (d) {
        v.pratim = !!(d && ((d.predmeti || []).length || (d.osobe || []).length));
      }, function () { v.pratim = true; }).then(function () { if (stanje === v) crtaj(); });
    }
    if (v.pratim === null) { main.appendChild(kostur()); return; }
    main.appendChild(v.pratim ? U.poruka(t('pocetna.followQuiet'), '', [])
      : U.poruka(t('pocetna.followNone'), t('pocetna.followHint'),
        [gumb('primary pocetna-predmeti', t('pocetna.followGo'), function () { navigateTo('zajednica'); })]));
  }

  function tok(main) {
    var v = stanje;
    if (v.greska && !v.stavke.length) { main.appendChild(U.porukaGreske(v.greska, function () { ucitaj(true); })); return; }
    if (v.ucitava && !v.stavke.length) { main.appendChild(kostur()); return; }
    if (!v.stavke.length && prikaz === 'pratim' && !izbor) { prazanPratim(main, v); return; }
    if (!v.stavke.length) {
      var filtrirano = !!izbor || prikaz === 'pitanja';
      main.appendChild(U.poruka(t(filtrirano ? 'pocetna.emptyFilter' : 'pocetna.emptyTitle'),
        filtrirano ? '' : t('pocetna.emptySub'),
        filtrirano
          ? [gumb('secondary pocetna-sve', t('pocetna.showAll'), function () { izbor = ''; prikaz = 'za_tebe'; ucitaj(true); })]
          : [gumb('primary', t('materials.title'), function () { navigateTo('materials'); })]));
      return;
    }
    var popis = el('div', 'pocetna-tok');
    v.stavke.forEach(function (o) { popis.appendChild(o.tip === 'rasprava' ? rasprava(o) : objava(o)); });
    main.appendChild(popis);
    if (v.greska) main.appendChild(U.porukaGreske(v.greska, function () { ucitaj(false); }));
    else if (v.ima) {
      var w = el('div', 'mreza-gumbi');
      var b = gumb('secondary pocetna-jos', t(v.ucitava ? 'mreza.loading' : 'mreza.more'), function () { ucitaj(false); });
      b.setAttribute('data-fokus', 'pocetna:jos');
      b.disabled = v.ucitava;
      w.appendChild(b);
      main.appendChild(w);
    }
  }

  function crtaj() {
    var root = document.getElementById('pocetnaRoot');
    if (!root || !stanje) return;
    var a = document.activeElement;
    var fokus = a && root.contains(a) ? a.getAttribute('data-fokus') : null;
    var redak = root.querySelector('.pocetna-cipovi');
    var pomak = redak ? redak.scrollLeft : 0;
    root.textContent = '';
    var main = el('main', 'pocetna-stup');
    var h = el('header', 'pocetna-naslov');
    h.appendChild(el('p', 'pocetna-nad', t('mreza.title')));
    h.appendChild(el('h1', null, t('pocetna.title')));
    h.appendChild(prekidac());
    main.appendChild(h);
    var c = cipovi();
    main.appendChild(c);
    main.appendChild(sastavljac());
    root.appendChild(main);
    tok(main);
    c.scrollLeft = pomak;
    if (fokus) {
      var n = root.querySelector('[data-fokus="' + fokus + '"]');
      if (n) n.focus({ preventScroll: true });
    }
  }

  // ── čitanje ─────────────────────────────────────────────────────────────────────────────────
  function ucitaj(ispocetka) {
    var v = stanje;
    if (ispocetka || !v) v = stanje = { stavke: [], od: 0, ima: false, ucitava: false, greska: null };
    if (v.ucitava) return;
    v.ucitava = true;
    v.greska = null;
    crtaj();
    var od = v.od;
    M.rpc('pocetna_popis', { p_prikaz: prikaz, p_predmeti: filtar(), p_offset: od }).then(function (d) {
      if (stanje !== v) return;
      var novi = d && Array.isArray(d.stavke) ? d.stavke : [];
      v.od = od + novi.length;
      novi.forEach(function (o) {
        if (!o || !U.UUID.test(o.id)) return;
        // nova stavka između dviju stranica pomakne odmak → ista ne smije dvaput
        if (!v.stavke.some(function (x) { return x.id === o.id; })) v.stavke.push(o);
        if (videni.indexOf(o.predmet) === -1) videni.push(o.predmet);
      });
      v.ima = novi.length >= STRANICA && v.od < (Number(d && d.ukupno) || 0);
    }, function (e) {
      if (stanje === v) v.greska = M.alati.vrstaGreske(e);
    }).then(function () {
      v.ucitava = false;
      if (stanje === v) crtaj();
    });
  }

  function init() {
    if (typeof AppState !== 'undefined' && AppState.nav.page !== 'pocetna') return;
    // ručna izmjena adrese okine i `popstate` i `hashchange` → isti ekran dvaput dok prvi još učitava
    if (stanje && stanje.ucitava) { crtaj(); return; }
    pitaj = false;
    ucitaj(true);
  }

  // Promjena računa (zajednički uređaj): tuđi `moj_glas`, izbor i stavke ne smiju ostati.
  M.naRacun(function () {
    stanje = null;
    izbor = '';
    prikaz = 'za_tebe';
    pitaj = false;
    var root = document.getElementById('pocetnaRoot');
    if (root) root.textContent = '';
    init();
  });
  document.addEventListener('sokrat:lang', function () { if (stanje) crtaj(); });
  // Blokiranje: već učitan tok se baca; idući ulazak ga ionako čita iznova.
  document.addEventListener('sokrat:mreza-odnos', function (e) {
    if (!e.detail || !e.detail.blok || !stanje) return;
    stanje = null;
    var root = document.getElementById('pocetnaRoot');
    if (root) root.textContent = '';
  });

  U.vrijeme = vrijeme;   // isto relativno vrijeme crtaju i obavijesti
  window.initPocetna = init;
})();
