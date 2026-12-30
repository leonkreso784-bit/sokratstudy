// ===== SOKRAT STUDY — MREŽA M7: popis obavijesti `#/obavijesti` (paket `mreza`) =====
//
// Čita `obavijesti_popis(p_offset)` i javlja `obavijesti_vidjene(p_do)` (`supabase/m7-obavijesti.sql`).
// ⚠️ `do` se vraća bazi TOČNO kakav je stigao (kroz `Date` bi izgubio mikrosekunde).
// ⚠️ Sve iz podataka (nadimak, naslov, isječak) ide ISKLJUČIVO kroz `textContent`.

(function () {
  'use strict';

  var M = window.SokratMreza;
  if (!M) return;
  var U = M.ui, el = M.alati.el, gumb = M.alati.gumb, ikona = M.alati.ikona;
  var IKONE = { komentar: 'far fa-comment', odgovor: 'fas fa-reply', prihvacen: 'fas fa-check', spremljeno: 'fas fa-bookmark' };

  var stanje = null;   // { gost, stavke, od, ima, do_, ucitava, greska }

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime (CLAUDE.md).
  function korisnik() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null; }
  function naStranici() { return typeof AppState !== 'undefined' && AppState.nav.page === 'obavijesti'; }

  /** `false` = sigurno gost. Na hladnom startu čeka obnovu spremljene sesije (inače bi prijavljeni vidio poziv). */
  function imaSesiju() {
    return new Promise(function (ok) {
      var rok = Date.now() + 3000;
      (function provjeri() {
        if (typeof SokratAuth === 'undefined') return ok(true);
        var c = SokratAuth.getClient();
        if (c) return c.auth.getSession().then(function (r) { ok(!!(r && r.data && r.data.session)); }, function () { ok(true); });
        if (Date.now() > rok) return ok(true);   // bez klijenta: poziv pada i nudi ponovni pokušaj
        setTimeout(provjeri, 100);
      })();
    });
  }

  // ── dodir: objava ili rasprava, pa komentar na ekran ────────────────────────────────────────
  function dovedi(kom) {
    var mjesto = brojNavigacija, rok = Date.now() + 10000, kraj = 0, zadnji = null;
    var sat = setInterval(function () {
      var sad = Date.now();
      // korisnik je otišao, komentara više nema ili je istaknuto dovoljno dugo
      if (brojNavigacija !== mjesto || sad > (kraj || rok)) {
        clearInterval(sat);
        if (zadnji) zadnji.classList.remove('obav-istakni');
        return;
      }
      var n = document.querySelector('#zajednicaRoot [data-komentar="' + kom + '"]');
      if (!n || n === zadnji) return;
      n.classList.add('obav-istakni');
      if (!kraj) {
        kraj = sad + 2500;
        var mirno = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        n.scrollIntoView({ block: 'center', behavior: mirno ? 'instant' : 'smooth' });
      }
      zadnji = n;
    }, 100);
  }

  // ── redak ───────────────────────────────────────────────────────────────────────────────────
  function naslov(o) {
    if (o.vrsta === 'prihvacen') return t('obav.k.prihvacen');
    if (o.vrsta === 'spremljeno') {
      var n = Number(o.broj) || 1;
      return t('obav.saved.' + U.oblikBroja(n)).replace('{n}', n);
    }
    var ime = typeof o.autor === 'string' && o.autor ? o.autor : t('igra.player');
    if (U.NADIMAK.test(ime)) ime = '@' + ime;
    var k = o.vrsta === 'odgovor' ? 'obav.k.odgovor' : o.cilj === 'rasprava' ? 'obav.k.odgovorR' : 'obav.k.komentar';
    return t(k).replace('{a}', function () { return ime; });
  }

  function redak(o) {
    var put = { predmet: o.predmet };
    put[o.cilj === 'rasprava' ? 'rasprava' : 'objava'] = o.cilj_id;
    var a = el('a', 'pocetna-stavka obav-red' + (o.novo ? ' obav-red--novo' : ''));
    a.href = routeFor('zajednica', put);
    a.setAttribute('data-vrsta', o.vrsta);
    a.setAttribute('data-fokus', 'obav:' + o.id);
    var z = el('span', 'obav-red__znak');
    z.appendChild(ikona(IKONE[o.vrsta] || IKONE.komentar));
    a.appendChild(z);
    var tijelo = el('span', 'obav-red__tijelo');
    var glava = el('span', 'obav-red__glava');
    glava.appendChild(el('b', 'obav-red__sto', naslov(o)));
    if (o.novo) glava.appendChild(el('span', 'obav-red__novo', t('obav.novo')));
    tijelo.appendChild(glava);
    tijelo.appendChild(el('span', 'obav-red__naslov', o.naslov));
    if (o.isjecak) tijelo.appendChild(el('span', 'obav-red__isjecak', o.isjecak));
    var p = typeof SokratCatalog !== 'undefined' ? SokratCatalog.getSubject(o.predmet) : null;
    tijelo.appendChild(el('small', null, [U.vrijeme(o.kad), p ? p.name : ''].filter(Boolean).join(' · ')));
    a.appendChild(tijelo);
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      navigateTo('zajednica', put);
      if (U.UUID.test(o.komentar || '')) dovedi(o.komentar);
    });
    return a;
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
      for (var j = 0; j < 3; j++) k.appendChild(el('i'));
      w.appendChild(k);
    }
    return w;
  }

  function sadrzaj(main, v) {
    if (v.gost) {
      main.appendChild(U.poruka(t('obav.guest'), t('obav.guestSub'),
        [gumb('primary obav-prijava', t('auth.signIn'), function () { SokratAuth.openModal(); })]));
      return;
    }
    if (v.greska && !v.stavke.length) { main.appendChild(U.porukaGreske(v.greska, function () { ucitaj(v); })); return; }
    if (v.ucitava && !v.stavke.length) { main.appendChild(kostur()); return; }
    if (!v.stavke.length) { main.appendChild(U.poruka(t('obav.empty'), t('obav.emptySub'), [])); return; }
    var popis = el('div', 'pocetna-tok obav-popis');
    v.stavke.forEach(function (o) { popis.appendChild(redak(o)); });
    main.appendChild(popis);
    if (v.greska) main.appendChild(U.porukaGreske(v.greska, function () { ucitaj(v); }));
    else if (v.ima) {
      var w = el('div', 'mreza-gumbi');
      var b = gumb('secondary obav-jos', t(v.ucitava ? 'mreza.loading' : 'obav.more'), function () { ucitaj(v); });
      b.setAttribute('data-fokus', 'obav:jos');
      if (v.ucitava) b.setAttribute('aria-disabled', 'true');   // ne `disabled`: onemogućen gumb gubi fokus
      w.appendChild(b);
      main.appendChild(w);
    }
  }

  function crtaj() {
    var root = document.getElementById('obavijestiRoot');
    if (!root || !stanje) return;
    var a = document.activeElement;
    var fokus = a && root.contains(a) ? a.getAttribute('data-fokus') : null;
    root.textContent = '';
    var main = el('main', 'pocetna-stup');
    var h = el('header', 'pocetna-naslov');
    h.appendChild(el('p', 'pocetna-nad', t('mreza.title')));
    h.appendChild(el('h1', null, t('obav.title')));
    main.appendChild(h);
    if (!stanje.gost && korisnik() && window.SokratMrezaMail) main.appendChild(window.SokratMrezaMail.prekidac('obavijesti'));
    root.appendChild(main);
    sadrzaj(main, stanje);
    if (fokus) {
      var n = root.querySelector('[data-fokus="' + fokus + '"]');
      if (n) n.focus({ preventScroll: true });
    }
  }

  // ── čitanje ─────────────────────────────────────────────────────────────────────────────────
  /** Prva stranica je na ekranu i ima novih → baza ih bilježi viđenima; retci „novo" zadržavaju do odlaska.
   *  Bez novih: zvono možda još drži broj povučenog ili viđenog na drugom uređaju, pa se pita odmah. */
  function vidjeno(v) {
    var u = korisnik();
    if (!u || !naStranici()) return;
    if (typeof v.do_ !== 'string' || !v.stavke.some(function (o) { return o.novo; })) {
      SokratLoad.paket('obavijesti').then(function () { window.SokratObavijesti.uskladi(); }).catch(function () { /* tiho */ });
      return;
    }
    M.rpc('obavijesti_vidjene', { p_do: v.do_ }).then(function (d) {
      return SokratLoad.paket('obavijesti').then(function () { if (d) window.SokratObavijesti.postavi(d.novih, u.id); });
    }).catch(function () { /* tiho: ostaju neviđene do idućeg otvaranja */ });
  }

  function ucitaj(v) {
    if (v.ucitava) return;
    var root = document.getElementById('obavijestiRoot'), od = v.od, prije = v.stavke.length;
    var tipkovnica = !!root && root.contains(document.activeElement);   // krenulo s gumba koji će nestati
    v.ucitava = true;
    v.greska = null;
    crtaj();
    M.rpc('obavijesti_popis', { p_offset: od }).then(function (d) {
      if (stanje !== v) return;
      var novi = d && Array.isArray(d.stavke) ? d.stavke : [];
      v.od = od + novi.length;
      novi.forEach(function (o) {
        if (!o || !U.UUID.test(o.cilj_id)) return;
        // nova obavijest između dviju stranica pomakne odmak → ista ne smije dvaput
        if (!v.stavke.some(function (x) { return x.id === o.id; })) v.stavke.push(o);
      });
      v.ima = !!(d && d.ima) && novi.length > 0;
      if (od === 0) v.do_ = d && d.do;
    }, function (e) {
      if (stanje === v) v.greska = M.alati.vrstaGreske(e);
    }).then(function () {
      v.ucitava = false;
      if (stanje !== v) return;
      var jos = document.activeElement;
      tipkovnica = tipkovnica && (jos === document.body || root.contains(jos));   // u međuvremenu nije otišao drugamo
      crtaj();
      if (tipkovnica) {
        var cilj = v.greska ? root.querySelector('.mreza-poruka button') : root.querySelectorAll('.obav-red')[prije];
        if (cilj) cilj.focus({ preventScroll: true });
      }
      if (od === 0 && !v.greska) vidjeno(v);
    });
  }

  /** `tko`: `true`/`false` kad se već zna (promjena računa), inače se pita sesija. */
  function pokreni(tko) {
    var v = stanje = { gost: false, stavke: [], od: 0, ima: false, do_: null, ucitava: true, greska: null };
    crtaj();
    (tko === undefined ? imaSesiju() : Promise.resolve(tko)).then(function (prijavljen) {
      if (stanje !== v) return;
      v.ucitava = false;
      if (!prijavljen) { v.gost = true; crtaj(); return; }
      ucitaj(v);
    });
  }

  function init() {
    if (!naStranici()) return;
    // ručna izmjena adrese okine i `popstate` i `hashchange` → isti ekran dvaput dok prvi još učitava
    if (stanje && stanje.ucitava) { crtaj(); return; }
    pokreni();
  }

  function isprazni() {
    stanje = null;
    var root = document.getElementById('obavijestiRoot');
    if (root) root.textContent = '';
  }

  // Promjena računa (zajednički uređaj): tuđe obavijesti ne smiju ostati.
  M.naRacun(function (novi) {
    isprazni();
    if (naStranici()) pokreni(!!novi);
  });
  document.addEventListener('sokrat:lang', function () { if (stanje) crtaj(); });
  document.addEventListener('sokrat:mreza-odnos', function (e) {
    if (!e.detail || !e.detail.blok || !stanje) return;
    isprazni();
    init();
  });

  window.initObavijesti = init;
  // Gost koji se prijavi na samoj stranici: obnova i prva prijava ne prolaze kroz `naRacun` (javlja brojač).
  window.SokratObavijestiStranica = { prijava: function () { if (stanje && stanje.gost) { isprazni(); if (naStranici()) pokreni(true); } } };
})();
