// ===== SOKRAT STUDY — MREŽA M4/3: rasprava zajednice predmeta (plan/MREZA.md §5) =====
//
// `#/zajednica/<predmet>/rasprava` (popis + nova rasprava) i `…/rasprava/<id>` (jedna, s niti iz
// `mreza-komentari.js`). Ekran drži `js/mreza.js` (`tip: 'rasprava'`); ovdje je samo crtanje i stanje.
// Upis samo kroz RPC-ove iz `supabase/m4-rasprava.sql`.
//
// ⚠️ Sve iz podataka ide ISKLJUČIVO kroz `textContent`.

(function () {
  'use strict';

  var popisi = Object.create(null);   // predmet → filtri, stranice i nespremljen obrazac
  var teme = Object.create(null);     // id → jedna rasprava
  var moje = praznoMoje();            // autorove rasprave svih stanja i uklonjeni komentari (svi predmeti)

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var M = window.SokratMreza, K = window.SokratMrezaKomentari;
  var A = M.alati, el = A.el, gumb = A.gumb, status = K.status;

  var osvjezi = M.osvjezi;   // fokus preko precrtavanja čuva `mreza.js` (`data-fokus`)
  /** Stoji li korisnik još na ovoj adresi (zakašnjeli upis ne smije preotimati stranicu). */
  function naAdresi(predmet, rasprava) { return location.hash === routeFor('zajednica', { predmet: predmet, rasprava: rasprava }); }

  /** Jednom po otvaranju stranice, i samo ako je korisnik još na njoj; filtri i „Učitaj još" ne broje ponovno. */
  function brojiPosjet(v, sto) {
    if (v.brojano || !naAdresi(v.predmet, v.id || true)) return;
    v.brojano = true;
    A.metrika('mreza_rasprava', { predmet: v.predmet, sto: sto, prijavljen: A.prijavljen() });
  }

  var VRSTE = [
    ['pitanje', 'mreza.rasprava.question', 'mreza.rasprava.questions', 'fa-circle-question'],
    ['savjet', 'mreza.rasprava.tip', 'mreza.rasprava.tips', 'fa-lightbulb'],
    ['rok', 'mreza.rasprava.deadline', 'mreza.rasprava.deadlines', 'fa-calendar-day'],
    ['rezultat', 'mreza.rezultat.vrsta', 'mreza.rezultat.vise', 'fa-route']   // samo s kraja igre (`mreza-rezultat.js`), ne iz obrasca
  ];
  function vrsta(v) { return VRSTE.filter(function (x) { return x[0] === v; })[0] || VRSTE[0]; }
  /** Datum bez sata: podne, da ga zapadne zone ne pomaknu na dan prije. */
  function dan(d) { return A.datum(d + 'T12:00:00'); }
  /** „Točnih: 12 od 15 · dnevni izazov 25. pro 2026." — brojke je upisala baza. */
  function rezultat(z) {
    var v = { n: Number(z.tocnih) || 0, m: Number(z.pitanja) || 0, d: dan(z.dan) };
    return t('mreza.rezultat.tocnih').replace(/\{([nmd])\}/g, function (_, k) { return String(v[k]); });
  }
  function autor(o) { return o.autor || t('igra.player'); }

  /** „Materijali | Rasprava": poveznice, ne gumbi. */
  function kartice(main, predmet, trenutna) {
    var nav = el('nav', 'mreza-kartice seg');
    nav.setAttribute('aria-label', t('mreza.title'));
    [['materijali', 'mreza.rasprava.materials', { predmet: predmet }], ['rasprava', 'mreza.rasprava.tab', { predmet: predmet, rasprava: true }]]
      .forEach(function (k) {
        var a = el('a', 'cta-button ' + (k[0] === trenutna ? 'primary' : 'secondary'), t(k[1]));
        a.href = routeFor('zajednica', k[2]);
        if (k[0] === trenutna) a.setAttribute('aria-current', 'page');
        a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('zajednica', k[2]); });
        nav.appendChild(a);
      });
    main.appendChild(nav);
  }

  function karticaPoruke(naslov, tekst, gumbi) {
    var k = el('div', 'profile-card profile-card--center mreza-poruka');
    k.setAttribute('role', 'status');
    k.appendChild(el('h2', null, naslov));
    if (tekst) k.appendChild(el('p', null, tekst));
    var w = el('div', 'mreza-gumbi');
    (gumbi || []).forEach(function (g) { w.appendChild(g); });
    k.appendChild(w);
    return k;
  }
  function natrag() { return gumb('secondary', t('mreza.back'), function () { goBack(); }); }

  // ── popis ───────────────────────────────────────────────────────────────────────────────────
  function stanjePopisa(predmet) {
    return popisi[predmet] || (popisi[predmet] = {
      predmet: predmet, v: null, gen: 0, vrsta: '', bez: false, stavke: [], od: 0, ima: false,
      ucitava: false, greska: null, zastarjelo: false, moje: false, o: praznObrazac()
    });
  }
  function praznObrazac() { return { otvoren: false, vrsta: 'pitanje', naslov: '', tekst: '', rok: '', salje: false, poruka: null }; }

  function ucitaj(P, ispocetka) {
    if (ispocetka) { P.stavke = []; P.od = 0; P.ima = false; }
    var g = ++P.gen, od = P.od;
    var v = P.v;
    P.ucitava = v.ucitava = true;   // `v.ucitava`: brana od dvostrukog otvaranja u `initZajednica`
    P.greska = null;
    P.zastarjelo = false;
    M.rpc('rasprava_popis', { p_subject: P.predmet, p_vrsta: P.vrsta || null, p_bez_odgovora: P.bez, p_offset: od }).then(function (d) {
      if (g !== P.gen) return;
      var novi = (d && Array.isArray(d.rasprave)) ? d.rasprave : [];
      P.od = od + novi.length;
      novi.forEach(function (r) {
        if (r && !P.stavke.some(function (x) { return x.id === r.id; })) P.stavke.push(r);
      });
      P.ima = novi.length > 0 && P.od < (Number(d && d.ukupno) || 0);
      brojiPosjet(v, 'popis');
    }, function (e) {
      if (g === P.gen) P.greska = K.greska(e);
    }).then(function () {
      if (g !== P.gen) return;
      P.ucitava = v.ucitava = false;
      osvjezi();
    });
  }

  function crtajPopis(main, v) {
    var P = stanjePopisa(v.predmet);
    if (P.v !== v || P.zastarjelo) { P.v = v; ucitaj(P, true); }
    if (P.moje && !K.korisnik()) P.moje = false;
    kartice(main, v.predmet, 'rasprava');
    if (!P.moje) novaRasprava(main, P, v);
    filtri(main, P);
    if (P.moje) { crtajMoje(main, v); return; }
    if (P.stavke.length) {
      var popis = el('div', 'mreza-popis');
      P.stavke.forEach(function (r) { popis.appendChild(redak(v.predmet, r)); });
      main.appendChild(popis);
    }
    if (P.greska) {
      main.appendChild(karticaPoruke(t(P.greska), '', [gumb('primary', t('mreza.retry'), function () { ucitaj(P, !P.stavke.length); osvjezi(); }), natrag()]));
    } else if (P.ucitava && !P.stavke.length) {
      main.appendChild(status('mreza.loading'));
    } else if (!P.stavke.length) {
      var filtrirano = P.vrsta || P.bez;
      main.appendChild(karticaPoruke(t(filtrirano ? 'mreza.rasprava.emptyFilter' : 'mreza.rasprava.emptyTitle'),
        filtrirano ? '' : t('mreza.rasprava.emptySub'), []));
    } else if (P.ima) {
      var w = el('div', 'mreza-gumbi');
      var b = gumb('secondary mreza-jos', t(P.ucitava ? 'mreza.loading' : 'mreza.more'), function () { ucitaj(P, false); osvjezi(); });
      b.disabled = P.ucitava;
      w.appendChild(b);
      main.appendChild(w);
    }
  }

  function filtri(main, P) {
    var w = el('div', 'mreza-filtri');
    function filtar(oznaka, kljuc, ukljucen, primijeni) {
      var b = gumb(ukljucen ? 'primary' : 'secondary', t(kljuc), function () {
        var izMojih = P.moje;
        P.moje = false;
        primijeni(izMojih);
        ucitaj(P, true);
        osvjezi();
      });
      b.setAttribute('data-filtar', oznaka);
      b.setAttribute('data-fokus', 'rasprava:filtar:' + oznaka);
      b.setAttribute('aria-pressed', String(ukljucen));
      w.appendChild(b);
    }
    filtar('sve', 'mreza.rasprava.all', !P.moje && !P.vrsta, function () { P.vrsta = ''; });
    VRSTE.forEach(function (x) { filtar(x[0], x[2], !P.moje && P.vrsta === x[0], function () { P.vrsta = x[0]; }); });
    filtar('bez', 'mreza.rasprava.unanswered', !P.moje && P.bez, function (izMojih) { P.bez = izMojih || !P.bez; });   // iz „Mojih" je gumb isključen → klik uključuje
    if (K.korisnik()) {
      var m = gumb(P.moje ? 'primary' : 'secondary', t('mreza.rasprava.mineAll'), function () {
        P.moje = !P.moje;
        if (P.moje) moje = praznoMoje();   // svako otvaranje čita iznova
        osvjezi();
      });
      m.setAttribute('data-filtar', 'moje');
      m.setAttribute('data-fokus', 'rasprava:filtar:moje');
      m.setAttribute('aria-pressed', String(P.moje));
      w.appendChild(m);
    }
    main.appendChild(w);
  }

  function redak(predmet, r, predmetIme) {
    var put = { predmet: predmet, rasprava: r.id };
    var a = el('a', 'lesson-card mreza-tema');
    a.href = routeFor('zajednica', put);
    var broj = el('div', 'lesson-number');
    broj.appendChild(A.ikona('fas ' + vrsta(r.vrsta)[3]));
    a.appendChild(broj);
    var info = el('div', 'lesson-info');
    info.appendChild(el('h3', null, r.naslov));
    var oznake = [t(vrsta(r.vrsta)[1])];
    if (predmetIme) oznake.push(predmetIme);
    if (r.rok) oznake.push(t('mreza.rasprava.due').replace('{d}', dan(r.rok)));
    var prvi = el('p', null, oznake.join(' · '));
    if (r.rijeseno) prvi.appendChild(el('span', 'mreza-oznaka', t('mreza.rasprava.solved')));
    info.appendChild(prvi);
    info.appendChild(el('p', null, [autor(r), A.datum(r.objavljeno), t('mreza.rasprava.replies').replace('{n}', Number(r.odgovora) || 0)].join(' · ')));
    if (r.rezultat) info.appendChild(el('p', 'mreza-rezultat', rezultat(r.rezultat)));
    if (r.pocetak) info.appendChild(el('p', 'mreza-pocetak', r.pocetak));
    a.appendChild(info);
    a.appendChild(A.ikona('fas fa-chevron-right lesson-arrow'));
    a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('zajednica', put); });
    return a;
  }

  // ── moje ────────────────────────────────────────────────────────────────────────────────────
  // Jedino mjesto na kojem autor nađe uklonjeno (javni popis ga nema), pa i obrazloženje.
  function praznoMoje() { return { v: null, rasprave: dio(), zivi: dio(), komentari: dio() }; }
  function dio() { return { gen: 0, podaci: null, greska: null, ucitava: false, od: 0, ima: false, poruka: null }; }
  /** Svaki RPC ima svoje stanje: pad jednog ne skriva drugi. */
  function ucitajDio(D, ime) {
    var g = ++D.gen;
    D.ucitava = true;
    D.greska = null;
    M.rpc(ime).then(function (d) {
      if (g === D.gen) D.podaci = Array.isArray(d) ? d : [];
    }, function (e) {
      if (g === D.gen) D.greska = K.greska(e);
    }).then(function () {
      if (g !== D.gen) return;
      D.ucitava = false;
      osvjezi();
    });
  }
  /** Moji živi komentari, po 20. `od` broji dohvaćene i smanjuje se povlačenjem, da „Učitaj još" ništa ne preskoči. */
  function ucitajZive(D) {
    var g = ++D.gen, od = D.od;
    D.ucitava = true;
    D.greska = null;
    M.rpc('moji_komentari', { p_offset: od }).then(function (d) {
      if (g !== D.gen) return;
      var novi = (d && Array.isArray(d.komentari)) ? d.komentari : [];
      D.podaci = D.podaci || [];
      novi.forEach(function (c) { if (c && !D.podaci.some(function (x) { return x.id === c.id; })) D.podaci.push(c); });
      D.od += novi.length;   // ne `od + …`: komentar povučen dok je odgovor putovao već je odbijen
      D.ima = novi.length > 0 && D.od < (Number(d && d.ukupno) || 0);
    }, function (e) {
      if (g === D.gen) D.greska = K.greska(e);
    }).then(function () {
      if (g !== D.gen) return;
      D.ucitava = false;
      osvjezi();
    });
  }
  function greskaDijela(main, D, ime, naslov) {
    main.appendChild(karticaPoruke(t(naslov), t(D.greska), [gumb('primary', t('mreza.retry'), function () { ucitajDio(D, ime); osvjezi(); })]));
  }
  function imePredmeta(id) {
    var s = SokratCatalog.getSubject(id);
    return s ? s.name : '';
  }
  function razlog(tekst) { return el('p', 'mreza-kom__tekst mreza-razlog', t('mreza.reason').replace('{r}', function () { return tekst; })); }

  function crtajMoje(main, v) {
    if (moje.v !== v) {
      moje.v = v;
      ucitajDio(moje.rasprave, 'moje_rasprave');
      ucitajZive(moje.zivi);
      ucitajDio(moje.komentari, 'moji_uklonjeni_komentari');
    }
    var R = moje.rasprave, C = moje.komentari;
    if (R.greska) greskaDijela(main, R, 'moje_rasprave', 'mreza.rasprava.mine');
    else if (!R.podaci) main.appendChild(status('mreza.loading'));
    else if (!R.podaci.length) main.appendChild(el('p', 'mreza-status mreza-moje-prazno', t('mreza.rasprava.mineEmpty')));
    else {
      var popis = el('div', 'mreza-popis');
      R.podaci.forEach(function (r) { popis.appendChild(moja(r)); });
      main.appendChild(popis);
    }
    mojiKomentari(main, moje.zivi);
    if (C.greska) greskaDijela(main, C, 'moji_uklonjeni_komentari', 'mreza.rasprava.removedComments');
    else if (C.podaci && C.podaci.length) uklonjeniKomentari(main, C.podaci);
  }

  function moja(r) {
    if (r.stanje === 'ziva') return redak(r.predmet, r, imePredmeta(r.predmet));
    var k = el('div', 'profile-card mreza-moja');
    k.appendChild(el('p', 'mreza-oznaka mreza-oznaka--stanje', t(r.stanje === 'povucena' ? 'mreza.rasprava.stateWithdrawn' : 'mreza.rasprava.stateRemoved')));
    // Povlačenje briše i naslov; uklonjena ga čuva.
    k.appendChild(el('h3', null, r.naslov || t('mreza.rasprava.noTitle')));
    k.appendChild(el('p', 'mreza-kom__autor', [t(vrsta(r.vrsta)[1]), imePredmeta(r.predmet), A.datum(r.objavljeno)].join(' · ')));
    if (r.razlog) k.appendChild(razlog(r.razlog));
    return k;
  }

  /** Poveznica na ono pod čim komentar stoji; null kad toga više nema. */
  function ciljKomentara(c) {
    var put = c.rasprava ? { predmet: c.predmet, rasprava: c.rasprava } : c.objava ? { predmet: c.predmet, objava: c.objava } : null;
    if (!put) return null;
    var a = el('a', 'cta-button secondary mreza-cilj', c.naslov || t('mreza.rasprava.thread'));
    a.href = routeFor('zajednica', put);
    a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('zajednica', put); });
    return a;
  }

  /** Jedino mjesto na kojem autor nađe i povuče komentar ispod objave ili rasprave koje više nema. */
  function mojiKomentari(main, D) {
    if (!D.podaci && !D.greska) return;   // učitavanje već javlja popis rasprava
    if (D.podaci && !D.podaci.length && !D.greska && !D.poruka) return;
    var s = el('section', 'mreza-kom mreza-moji-kom');
    var h = el('h2', 'mreza-kom__naslov', t('mreza.rasprava.myComments'));
    h.tabIndex = -1;
    s.appendChild(h);
    var ul = el('ul', 'mreza-kom__popis');
    (D.podaci || []).forEach(function (c) {
      var li = el('li', 'mreza-kom__stavka');
      li.appendChild(el('p', 'mreza-kom__autor', [imePredmeta(c.predmet), A.datum(c.objavljeno)].filter(Boolean).join(' · ')));
      li.appendChild(el('p', 'mreza-kom__tekst', c.tekst));
      var cilj = ciljKomentara(c);
      if (!cilj) li.appendChild(el('p', 'mreza-status', t('mreza.rasprava.commentHidden')));
      var radnje = el('div', 'mreza-radnje');
      if (cilj) radnje.appendChild(cilj);
      var b = gumb('secondary mreza-povuci', t('mreza.moje.povuci'), function () { povuciSvoj(D, c, b); });
      b.setAttribute('data-fokus', 'moj-komentar:' + c.id);
      b.disabled = !!c.salje;
      radnje.appendChild(b);
      li.appendChild(radnje);
      ul.appendChild(li);
    });
    if (ul.firstChild) s.appendChild(ul);
    if (D.poruka) s.appendChild(status(D.poruka, D.poruka !== 'mreza.rasprava.commentWithdrawn'));
    if (D.greska) s.appendChild(status(D.greska, true));
    if (D.greska || D.ima) {
      var jos = gumb('secondary mreza-jos', t(D.ucitava ? 'mreza.loading' : D.greska ? 'mreza.retry' : 'mreza.more'), function () { ucitajZive(D); osvjezi(); });
      jos.disabled = D.ucitava;
      var w = el('div', 'mreza-gumbi');
      w.appendChild(jos);
      s.appendChild(w);
    }
    main.appendChild(s);
  }

  function povuciSvoj(D, c, b) {
    window.askConfirm({ title: t('mreza.komentari.confirmTitle'), message: t('mreza.komentari.confirmMsg'), confirmText: t('mreza.moje.povuci'), danger: true }).then(function (da) {
      if (!da || c.salje || moje.zivi !== D) return;      // račun se promijenio dok je potvrda stajala
      c.salje = true;
      b.disabled = true;
      D.poruka = null;
      M.rpc('povuci_komentar', { p_id: c.id }).then(function () { return 'mreza.rasprava.commentWithdrawn'; }, function (e) {
        c.salje = false;
        // P0002: već povučen ili uklonjen (druga kartica, administrator) → iz popisa ide i tada
        return K.greska(e);
      }).then(function (poruka) {
        if (moje.zivi !== D) return;
        D.poruka = poruka;
        if (poruka === 'mreza.rasprava.commentWithdrawn' || poruka === 'mreza.komentari.errNema') {
          var i = D.podaci.indexOf(c);
          if (i !== -1) { D.podaci.splice(i, 1); D.od = Math.max(0, D.od - 1); }
        }
        osvjezi();
        var h = document.querySelector('#zajednicaRoot .mreza-moji-kom h2');
        if (h && document.activeElement === document.body) h.focus({ preventScroll: true });
      });
    });
  }

  function uklonjeniKomentari(main, niz) {
    var s = el('section', 'mreza-kom mreza-uklonjeni');
    s.appendChild(el('h2', 'mreza-kom__naslov', t('mreza.rasprava.removedComments')));
    var ul = el('ul', 'mreza-kom__popis');
    niz.forEach(function (c) {
      var li = el('li', 'mreza-kom__stavka');
      li.appendChild(el('p', 'mreza-kom__autor', A.datum(c.uklonjeno)));
      if (c.razlog) li.appendChild(razlog(c.razlog));
      li.appendChild(ciljKomentara(c) || el('p', 'mreza-status', t('mreza.rasprava.gone')));
      ul.appendChild(li);
    });
    s.appendChild(ul);
    main.appendChild(s);
  }

  // ── nova rasprava ───────────────────────────────────────────────────────────────────────────
  function novaRasprava(main, P, v) {
    var O = P.o;
    var otvori = gumb(O.otvoren ? 'secondary mreza-nova' : 'primary mreza-nova', t('mreza.rasprava.new'), function () {
      O.otvoren = !O.otvoren;
      osvjezi();
    });
    otvori.setAttribute('aria-expanded', String(O.otvoren));
    var w = el('div', 'mreza-gumbi mreza-nova-red');
    w.appendChild(otvori);
    main.appendChild(w);
    if (!O.otvoren) return;
    main.appendChild(K.vrata(v, function () { osvjezi(); }) || obrazac(P));
  }

  function polje(forma, kljuc, unos, ime, P) {
    var O = P.o;
    var natpis = el('label', 'mreza-polje');
    natpis.appendChild(el('span', null, t(kljuc)));
    unos.classList.add('auth-modal__input');
    unos.setAttribute('data-polje', ime);
    unos.setAttribute('data-fokus', 'rasprava:nova:' + P.predmet + ':' + ime);
    unos.value = O[ime];
    unos.addEventListener('input', function () { O[ime] = unos.value; });
    natpis.appendChild(unos);
    forma.appendChild(natpis);
    return natpis;
  }

  function obrazac(P) {
    var O = P.o;
    var forma = el('form', 'profile-card mreza-obrazac mreza-nova-forma');
    forma.noValidate = true;
    var izbor = el('select');
    VRSTE.forEach(function (x) {
      if (x[0] === 'rezultat') return;
      var op = el('option', null, t(x[1]));
      op.value = x[0];
      izbor.appendChild(op);
    });
    polje(forma, 'mreza.rasprava.kind', izbor, 'vrsta', P);
    var naslov = el('input');
    naslov.type = 'text';
    naslov.maxLength = 150;
    polje(forma, 'mreza.rasprava.title', naslov, 'naslov', P);
    var tekst = el('textarea');
    tekst.rows = 4;
    tekst.maxLength = 2000;
    polje(forma, 'mreza.rasprava.text', tekst, 'tekst', P);
    var rok = el('input');
    rok.type = 'date';
    var rokRed = polje(forma, 'mreza.rasprava.date', rok, 'rok', P);
    rokRed.hidden = O.vrsta !== 'rok';
    izbor.addEventListener('change', function () { O.vrsta = izbor.value; rokRed.hidden = O.vrsta !== 'rok'; });
    var salji = el('button', 'cta-button primary', t('mreza.objavi.objavi'));
    salji.type = 'submit';
    salji.disabled = O.salje;
    forma.appendChild(salji);
    if (O.poruka) forma.appendChild(status(O.poruka, true));
    function javi(k) { O.poruka = k; osvjezi(); }
    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      if (O.salje) return;
      if (Array.from(O.naslov.trim()).length < 5) return javi('mreza.rasprava.errNaslov');
      if (O.vrsta === 'rok' && !O.rok) return javi('mreza.rasprava.errRok');
      O.salje = true;
      javi(null);
      M.rpc('rasprava_objavi', { p_subject: P.predmet, p_vrsta: O.vrsta, p_naslov: O.naslov, p_tekst: O.tekst || null,
        p_rok: O.vrsta === 'rok' ? O.rok : null }).then(function (d) {
        var bioTu = naAdresi(P.predmet, true);
        P.o = praznObrazac();
        P.zastarjelo = true;
        if (bioTu && d && d.id) navigateTo('zajednica', { predmet: P.predmet, rasprava: d.id });
        else osvjezi();
      }, function (err) {
        O.salje = false;
        javi(K.greska(err));
      });
    });
    return forma;
  }

  function igraj(predmet) {
    var a = el('a', 'cta-button primary mreza-igraj mreza-cilj', t('mreza.rezultat.igraj'));
    a.href = routeFor('igra', { subject: predmet });
    a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('igra', { subject: predmet }); });
    return a;
  }

  // ── jedna rasprava ──────────────────────────────────────────────────────────────────────────
  function ucitajTemu(T) {
    var g = ++T.gen, v = T.v;
    v.ucitava = true;
    T.greska = null;
    T.zastarjelo = false;
    return M.rpc('rasprava_citaj', { p_id: T.id }).then(function (d) {
      if (g !== T.gen) return;
      if (!d || !d.id || d.predmet !== T.predmet) { T.podaci = null; T.greska = 'mreza.rasprava.errNema'; }
      else { T.podaci = d; brojiPosjet(v, 'jedna'); }
    }, function (e) {
      if (g !== T.gen) return;
      T.podaci = null;
      T.greska = e && e.code === 'P0002' ? 'mreza.rasprava.errNema' : K.greska(e);
    }).then(function () { if (g !== T.gen) return; v.ucitava = false; osvjezi(); });
  }

  function crtajTemu(main, v) {
    kartice(main, v.predmet, 'rasprava');
    if (!M._.UUID.test(v.id)) { main.appendChild(karticaPoruke(t('mreza.rasprava.errNema'), '', [natrag()])); return; }
    var id = v.id.toLowerCase();
    var T = teme[id] || (teme[id] = { id: id, predmet: v.predmet, v: null, gen: 0, podaci: null, greska: null, zastarjelo: false, poruka: null });
    if (T.v !== v || T.zastarjelo || T.predmet !== v.predmet) {
      if (T.predmet !== v.predmet) { T.predmet = v.predmet; T.podaci = null; }
      T.v = v;
      T.poruka = null;
      ucitajTemu(T);
    }
    if (T.greska) {
      var gumbi = [natrag()];
      if (T.greska !== 'mreza.rasprava.errNema') gumbi.unshift(gumb('primary', t('mreza.retry'), function () { ucitajTemu(T); osvjezi(); }));
      main.appendChild(karticaPoruke(t(T.greska), '', gumbi));
      return;
    }
    var r = T.podaci;
    if (!r) { main.appendChild(status('mreza.loading')); return; }
    if (r.stanje !== 'ziva') {
      main.appendChild(karticaPoruke(t(r.stanje === 'povucena' ? 'mreza.rasprava.withdrawn' : 'mreza.rasprava.removed'),
        r.razlog ? t('mreza.reason').replace('{r}', function () { return r.razlog; }) : '', [natrag()]));
      return;
    }
    var clanak = el('article', 'profile-card mreza-clanak');
    var oznake = [t(vrsta(r.vrsta)[1])];
    if (r.rok) oznake.push(t('mreza.rasprava.due').replace('{d}', dan(r.rok)));
    var vr = el('p', 'mreza-kom__autor', oznake.join(' · '));
    if (r.prihvacen) vr.appendChild(el('span', 'mreza-oznaka', t('mreza.rasprava.solved')));
    clanak.appendChild(vr);
    clanak.appendChild(el('h2', null, r.naslov));
    var potpisRed = el('div', 'mreza-kom__glava');
    potpisRed.appendChild(M.ui.avatar(autor(r)));
    potpisRed.appendChild(el('p', 'mreza-kom__autor', [autor(r), A.datum(r.objavljeno)].join(' · ')));
    clanak.appendChild(potpisRed);
    if (r.rezultat) clanak.appendChild(el('p', 'mreza-rezultat', rezultat(r.rezultat)));
    if (r.tekst) clanak.appendChild(el('p', 'mreza-kom__tekst', r.tekst));
    var radnje = el('div', 'mreza-radnje');
    if (r.rezultat) radnje.appendChild(igraj(r.predmet));
    if (r.moja) {
      var pov = gumb('secondary mreza-povuci-raspravu', t('mreza.rasprava.withdraw'), function () {
        window.askConfirm({ title: t('mreza.rasprava.withdrawTitle'), message: t('mreza.rasprava.withdrawMsg'), confirmText: t('mreza.moje.povuci'), danger: true })
          .then(function (da) {
            if (!da) return;
            pov.disabled = true;
            M.rpc('povuci_raspravu', { p_id: T.id }).then(function () {
              delete teme[id];
              if (popisi[v.predmet]) popisi[v.predmet].zastarjelo = true;
              if (naAdresi(v.predmet, T.id)) navigateTo('zajednica', { predmet: v.predmet, rasprava: true });
            }, function (e) { T.poruka = K.greska(e); osvjezi(); });
          });
      });
      radnje.appendChild(pov);
    } else {
      radnje.appendChild(gumb('secondary mreza-prijavi-raspravu', t('mreza.prijava.button'), function () {
        if (window.SokratMrezaPrijava) window.SokratMrezaPrijava.otvori(T.id, 'rasprava');
      }));
    }
    clanak.appendChild(radnje);
    if (T.poruka) clanak.appendChild(status(T.poruka, true));
    main.appendChild(clanak);
    if (r.moja && window.SokratMrezaMail) main.appendChild(window.SokratMrezaMail.prekidac('rasprava'));
    K.nacrtaj(main, {
      cilj: 'rasprava', id: T.id, pogled: v, autor: r.autor,
      komentari: Array.isArray(r.komentari) ? r.komentari : [],
      prihvacen: r.prihvacen || null,
      ucitaj: function () { return ucitajTemu(T); },
      prihvati: r.moja && r.vrsta === 'pitanje' ? function (kid) {
        return M.rpc('prihvati_odgovor', { p_rasprava: T.id, p_komentar: kid }).then(function () { return ucitajTemu(T); });
      } : null
    });
  }

  function crtaj(main, v) {
    if (v.id) crtajTemu(main, v);
    else crtajPopis(main, v);
  }

  M.naRacun(function (novi, bio) {
    moje = praznoMoje();
    // Briše se i dohvaćeno (razlog, `moja`), ne samo označi: ne smije stajati dok stiže novi odgovor.
    Object.keys(teme).forEach(function (k) {
      var T = teme[k];
      T.gen++;
      T.podaci = null;
      T.greska = null;
      T.zastarjelo = true;
      T.poruka = null;
    });
    Object.keys(popisi).forEach(function (k) {
      popisi[k].zastarjelo = true;
      if (bio) popisi[k].o = praznObrazac();   // tuđi nedovršen tekst ne prelazi na drugi račun
    });
  });

  // Blokiranje: popisi i niti dohvaćeni prije njega se bacaju (vlastiti nedovršen tekst ostaje).
  document.addEventListener('sokrat:mreza-odnos', function (e) {
    if (!e.detail || !e.detail.blok) return;
    Object.keys(teme).forEach(function (k) { var T = teme[k]; T.gen++; T.podaci = null; T.zastarjelo = true; });
    Object.keys(popisi).forEach(function (k) { var P = popisi[k]; P.gen++; P.stavke = []; P.zastarjelo = true; });
  });

  M.prosiri('popis-glava', function (main, v) { kartice(main, v.predmet, 'materijali'); });

  /**
   * Početna („Postavi pitanje") i „Pitaj o ovome" iz lekcije: popis se otvara s već raširenim obrascem.
   * `pocetak` {naslov, tekst} upisuje se u polja samo ako su naslov I tekst još točno ono što je ranije
   * upisano odavde, ili su oba prazna. Sve ostalo je korisnikovo i ostaje, zajedno s vrstom.
   */
  function otvoriObrazac(predmet, pocetak) {
    var P = stanjePopisa(predmet);
    var O = P.o;
    var njegovo = !!(O.naslov || O.tekst)
      && !(O.upisano && O.naslov === O.upisano.naslov && O.tekst === O.upisano.tekst);
    O.otvoren = true;
    P.moje = false;
    if (pocetak && njegovo) return;
    O.vrsta = 'pitanje';
    if (!pocetak) return;
    O.naslov = pocetak.naslov;
    O.tekst = pocetak.tekst;
    O.upisano = { naslov: pocetak.naslov, tekst: pocetak.tekst };
  }

  window.SokratMrezaRasprava = { crtaj: crtaj, otvoriObrazac: otvoriObrazac, rezultat: rezultat };
})();
