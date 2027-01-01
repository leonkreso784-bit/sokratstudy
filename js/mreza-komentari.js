// ===== SOKRAT STUDY — MREŽA M4/2: komentari uz objavu i uz raspravu (plan/MREZA.md §5) =====
//
// Jedna komponenta niti: `SokratMrezaKomentari.nacrtaj(kontejner, opcije)`. Uz objavu sama čita
// `komentari_citaj`; uz raspravu nit dobiva od pozivatelja (stiže u `rasprava_citaj`). Upis samo kroz
// RPC (`komentiraj`, `povuci_komentar`); dvije razine i sve brane drži baza (`supabase/m4-rasprava.sql`).
//
// ⚠️ Ekran se precrtava izvana (`SokratMreza.osvjezi`), pa nit i NESPREMLJEN tekst žive ovdje, po cilju.
// ⚠️ Sve iz podataka ide ISKLJUČIVO kroz `textContent`; prijelome redaka čuva CSS.

(function () {
  'use strict';

  var NAJVISE = 1500;
  var niti = Object.create(null);   // 'cilj:id' → stanje

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var A = window.SokratMreza.alati;
  var el = A.el, gumb = A.gumb, F = window.SokratMreza.fokus;

  // ── račun i nadimak ─────────────────────────────────────────────────────────────────────────
  // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime (CLAUDE.md).
  function korisnik() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null; }

  var nad = { uid: null, ima: null, v: null, ceka: [] };
  /** `true`/`false` = ima li nadimak; `null` = još se čita (tada `poslije` javlja kraj). */
  function nadimak(v, poslije) {
    var u = korisnik();
    if (!u) return null;
    if (nad.uid !== u.id) nad = { uid: u.id, ima: null, v: null, ceka: [] };
    // „nema" se ne pamti preko ekrana: korisnik ga je možda upravo postavio na profilu.
    if (nad.ima === true || nad.v === v) { if (nad.ima === null) nad.ceka.push(poslije); return nad.ima; }
    var n = nad;
    n.v = v; n.ima = null; n.ceka = [poslije];
    Promise.resolve().then(function () {
      return SokratAuth.getClient().from('profile_identity').select('handle').eq('user_id', u.id).maybeSingle();
    }).then(function (r) {
      // Neuspjelo čitanje ne zaključava polje: bazna brana (`objava_nadimak`) i dalje vrijedi.
      return r && r.error ? true : !!(r && r.data && r.data.handle);
    }, function () { return true; }).then(function (ima) {
      if (nad !== n || n.v !== v) return;
      n.ima = ima;
      var zovi = n.ceka; n.ceka = [];
      zovi.forEach(function (fn) { fn(); });
    });
    return null;
  }

  /** Postojeći put do nadimka: profil → „Uredi profil" → polje korisničkog imena. */
  function naProfil() {
    navigateTo('profile');
    SokratLoad.paket('profile').then(function () {
      var uredi = document.getElementById('profileEditBtn');
      var forma = document.getElementById('profileEditForm');
      if (uredi && forma && forma.hidden) uredi.click();
      var polje = document.getElementById('profileEditHandle');
      if (polje) polje.focus();
    }).catch(function (e) { console.warn('[loader]', e); });
  }

  /** Što stoji umjesto obrasca: poziv gostu, poruka bez nadimka, učitavanje — ili `null` (smije pisati). */
  function vrata(v, poslije) {
    var w = el('div', 'mreza-vrata');
    if (!korisnik()) {
      w.appendChild(el('p', null, t('mreza.komentari.signIn')));
      w.appendChild(gumb('secondary mreza-prijava-gumb', t('auth.signIn'), function () { SokratAuth.openModal(); }));
      return w;
    }
    var ima = nadimak(v, poslije);
    if (ima === true) return null;
    if (ima === null) w.appendChild(el('p', null, t('mreza.loading')));
    else {
      w.appendChild(el('p', null, t('mreza.komentari.nickname')));
      w.appendChild(gumb('secondary mreza-nadimak-gumb', t('mreza.objavi.postaviNadimak'), naProfil));
    }
    return w;
  }

  // ── greške ──────────────────────────────────────────────────────────────────────────────────
  var GRESKE = {
    komentar_limit: 'mreza.komentari.errLimit',
    komentar_puno: 'mreza.komentari.errPuno',
    komentar_razina: 'mreza.komentari.errRazina',
    komentar_roditelj: 'mreza.komentari.errRoditelj',
    komentar_tekst: 'mreza.komentari.errTekst',
    komentar_nema: 'mreza.komentari.errNema',
    komentar_nedostupan: 'mreza.prati.komentar',
    mreza_samo_citanje: 'mreza.errPauza',
    mreza_zatvorena: 'mreza.closed',
    objava_nadimak: 'mreza.objavi.errNadimak',
    objava_zabrana: 'mreza.objavi.errZabrana',
    objava_nema: 'mreza.noPost',
    objava_predmet: 'mreza.noSubject',
    rasprava_nema: 'mreza.rasprava.errNema',
    rasprava_limit: 'mreza.rasprava.errLimit',
    rasprava_naslov: 'mreza.rasprava.errNaslov',
    rasprava_tekst: 'mreza.rasprava.errTekst',
    rasprava_rok: 'mreza.rasprava.errRok',
    odgovor_vrsta: 'mreza.rasprava.errVrsta',
    auth_required: 'mreza.objavi.errPrijava'
  };
  /** Ključ rečenice za grešku RPC-a: po početku `message`, pa po `code` (53400 i P0002 stižu kao HTTP 500). */
  function greska(e) {
    var poruka = String((e && e.message) || '');
    var ime = poruka.split(':')[0].trim();
    if (/_(tekst|naslov)$/.test(ime) && poruka.indexOf('nedopu') !== -1) return 'mreza.komentari.errZnakovi';
    if (GRESKE.hasOwnProperty(ime)) return GRESKE[ime];
    if (e && e.code === '53400') return 'mreza.errLimit';
    if (e && e.code === '42501') return 'mreza.objavi.errPrijava';
    return e && e.code ? 'mreza.objavi.errOpca' : 'mreza.objavi.errMreza';
  }

  // ── nit ─────────────────────────────────────────────────────────────────────────────────────
  function stanjeNiti(k) {
    return niti[k] || (niti[k] = { v: null, gen: 0, komentari: null, greska: null, zastarjelo: false,
      nacrti: {}, otvoreni: {}, poruke: {}, salje: {} });
  }

  function dohvati(S) {
    var g = ++S.gen;
    S.zastarjelo = false;
    S.greska = null;
    return window.SokratMreza.rpc('komentari_citaj', { p_objava: S.o.id }).then(function (d) {
      if (g !== S.gen) return;
      S.komentari = (d && Array.isArray(d.komentari)) ? d.komentari : [];
      crtaj(S);
    }, function (e) {
      if (g !== S.gen) return;
      S.greska = greska(e);
      crtaj(S);
    });
  }
  /** Poslije upisa: uz raspravu nit donosi pozivatelj, uz objavu je čitamo sami. */
  function osvjeziNit(S) { return S.o.ucitaj ? S.o.ucitaj() : dohvati(S); }

  function nacrtaj(kontejner, o) {
    var S = stanjeNiti(o.cilj + ':' + o.id);
    S.o = o;
    S.okvir = el('section', 'mreza-kom');
    kontejner.appendChild(S.okvir);
    if (o.komentari) S.komentari = o.komentari;
    if (S.v !== o.pogled) delete S.poruke.nit;
    if (o.cilj === 'objava' && (S.v !== o.pogled || S.zastarjelo)) { S.v = o.pogled; dohvati(S); }
    S.v = o.pogled;
    crtaj(S);
  }

  /** Precrtava samo nit. Polje u kojem se tipka zadržava fokus i položaj kursora (`data-fokus`). */
  function crtaj(S) {
    var okvir = S.okvir;
    F.zapamti(okvir);
    okvir.textContent = '';
    okvir.appendChild(el('h2', 'mreza-kom__naslov', t(S.o.cilj === 'objava' ? 'mreza.komentari.title' : 'mreza.komentari.answers')));
    if (S.greska) {
      okvir.appendChild(status(S.greska, true));
      okvir.appendChild(gumb('secondary mreza-ponovi', t('mreza.retry'), function () { dohvati(S); crtaj(S); }));
    } else if (!S.komentari) {
      okvir.appendChild(status('mreza.loading'));
    } else {
      popis(S, okvir);
      if (S.poruke.nit) okvir.appendChild(status(S.poruke.nit, true));
      okvir.appendChild(vrata(S.v, function () { crtaj(S); }) || obrazac(S, ''));
    }
    F.vrati();
    oznaciProcitane(S);
  }

  /** Prikazani odgovor = viđena obavijest (`obavijesti_procitane`): samo kad zvono ima broj i kartica se vidi.
   *  Isti skup ide jednom po prikazu; greška je tiha (ostaje neviđeno). */
  function oznaciProcitane(S) {
    var u = korisnik(), B = window.SokratObavijesti;
    if (!u || !B || !B.broj || !(B.broj(u.id) > 0) || document.hidden) return;
    if (!S.komentari || S.greska || !S.okvir || !S.okvir.isConnected) return;
    if (typeof AppState === 'undefined' || AppState.nav.page !== 'zajednica') return;
    var ids = S.komentari.filter(function (c) { return c.stanje === 'ziva'; }).map(function (c) { return c.id; });
    var kljuc = brojNavigacija + '|' + ids.slice().sort().join(',');
    if (!ids.length || S.procitano === kljuc) return;
    S.procitano = kljuc;
    var zadnji = null, lanac = Promise.resolve();
    function komad(od) {
      lanac = lanac.then(function () {
        if ((korisnik() || {}).id !== u.id) return null;
        return window.SokratMreza.rpc('obavijesti_procitane', { p_komentari: ids.slice(od, od + 200) })
          .then(function (d) { zadnji = d; });
      });
    }
    for (var i = 0; i < ids.length; i += 200) komad(i);
    lanac.then(function () {
      if (zadnji && typeof zadnji.novih === 'number') B.postavi(zadnji.novih, u.id);
    }).catch(function () { /* tiho */ });
  }
  function oznaciSve() { Object.keys(niti).forEach(function (k) { oznaciProcitane(niti[k]); }); }
  document.addEventListener('sokrat:obavijesti-broj', oznaciSve);   // zvono zna broj tek poslije komentara
  document.addEventListener('visibilitychange', oznaciSve);

  function status(kljuc, jeGreska) {
    var p = el('p', 'mreza-status' + (jeGreska ? ' is-error' : ''), t(kljuc));
    p.setAttribute('role', 'status');
    return p;
  }

  function popis(S, okvir) {
    var sve = S.komentari;
    if (!sve.length) { okvir.appendChild(el('p', 'mreza-status mreza-kom__prazno', t('mreza.komentari.empty'))); return; }
    var ids = {}, djeca = {}, korijeni = [];
    sve.forEach(function (c) { ids[c.id] = true; });
    sve.forEach(function (c) {
      if (c.roditelj && ids[c.roditelj]) (djeca[c.roditelj] || (djeca[c.roditelj] = [])).push(c);
      else korijeni.push(c);
    });
    var prih = S.o.prihvacen;
    if (prih) korijeni.sort(function (x, y) { return (y.id === prih) - (x.id === prih); });   // stabilno: ostali po vremenu
    var ul = el('ul', 'mreza-kom__popis');
    korijeni.forEach(function (c) {
      var li = stavka(S, c);
      if (djeca[c.id]) {
        var pod = el('ul', 'mreza-kom__popis mreza-kom__odgovori');
        djeca[c.id].forEach(function (d) { pod.appendChild(stavka(S, d)); });
        li.appendChild(pod);
      }
      ul.appendChild(li);
    });
    okvir.appendChild(ul);
  }

  function stavka(S, c) {
    var li = el('li', 'mreza-kom__stavka');
    li.setAttribute('data-komentar', c.id);
    var tijelo = el('div', 'mreza-kom__tijelo');
    li.appendChild(tijelo);
    if (c.stanje !== 'ziva') {
      // `skriven` = živ komentar osobe koju sam blokirao (M5): nije uklonjen i to se ne smije tvrditi.
      tijelo.appendChild(el('p', 'mreza-kom__prazno-mjesto', t(c.stanje === 'povucena' ? 'mreza.komentari.withdrawn'
        : c.stanje === 'skriven' ? 'mreza.prati.skriven' : 'mreza.komentari.removed')));
      if (c.razlog) tijelo.appendChild(el('p', 'mreza-kom__tekst', t('mreza.reason').replace('{r}', function () { return c.razlog; })));
      return li;
    }
    if (c.id === S.o.prihvacen) {
      li.classList.add('is-prihvacen');
      tijelo.appendChild(el('p', 'mreza-oznaka', t('mreza.komentari.accepted')));
    }
    var ime = c.autor || t('igra.player');
    var glava = el('div', 'mreza-kom__glava');
    glava.appendChild(window.SokratMreza.ui.avatar(ime));
    glava.appendChild(el('p', 'mreza-kom__autor', [ime, A.datum(c.objavljeno)].join(' · ')));
    if (c.autor && c.autor === S.o.autor) glava.appendChild(el('span', 'mreza-znacka', t('mreza.komentari.author')));
    tijelo.appendChild(glava);
    tijelo.appendChild(el('p', 'mreza-kom__tekst', c.tekst));
    var radnje = el('div', 'mreza-radnje');
    var prvaRazina = !c.roditelj;
    if (prvaRazina && korisnik()) {
      var odg = gumb('secondary mreza-odgovori', t('mreza.komentari.reply'), function () {
        S.otvoreni[c.id] = !S.otvoreni[c.id];
        crtaj(S);
        // Dok se nadimak čita polja još nema: ključ čeka da ga `crtaj` nacrta.
        if (S.otvoreni[c.id]) F.cekaj('odgovor:' + c.id);
        else F.otkazi('odgovor:' + c.id);
      });
      odg.setAttribute('aria-expanded', String(!!S.otvoreni[c.id]));
      radnje.appendChild(odg);
    }
    if (prvaRazina && S.o.prihvati) {
      var jest = c.id === S.o.prihvacen;
      var pr = gumb('secondary mreza-prihvati', t(jest ? 'mreza.komentari.unaccept' : 'mreza.komentari.accept'), function () {
        radnja(S, pr, S.o.prihvati(jest ? null : c.id));
      });
      radnje.appendChild(pr);
    }
    if (c.moja) {
      var pov = gumb('secondary mreza-povuci', t('mreza.moje.povuci'), function () {
        window.askConfirm({ title: t('mreza.komentari.confirmTitle'), message: t('mreza.komentari.confirmMsg'), confirmText: t('mreza.moje.povuci'), danger: true })
          .then(function (da) {
            if (da) radnja(S, pov, window.SokratMreza.rpc('povuci_komentar', { p_id: c.id }).then(function () { return osvjeziNit(S); }));
          });
      });
      radnje.appendChild(pov);
    } else {
      radnje.appendChild(gumb('secondary mreza-prijavi-tekst', t('mreza.prijava.button'), function () {
        if (window.SokratMrezaPrijava) window.SokratMrezaPrijava.otvori(c.id, 'komentar');
      }));
    }
    tijelo.appendChild(radnje);
    if (prvaRazina && S.otvoreni[c.id]) {
      var w = vrata(S.v, function () { crtaj(S); }) || obrazac(S, c.id);
      tijelo.appendChild(w);
    }
    return li;
  }

  /** Gumb se zaključa dok radnja traje; greška ima svoju rečenicu iznad obrasca. */
  function radnja(S, b, obecanje) {
    b.disabled = true;
    delete S.poruke.nit;
    obecanje.then(null, function (e) {
      S.poruke.nit = greska(e);
      return osvjeziNit(S);
    }).then(function () { b.disabled = false; crtaj(S); });
  }

  /** `rod` = '' za komentar prve razine, inače id komentara na koji se odgovara. */
  function obrazac(S, rod) {
    var polje = rod || 'novi';
    var forma = el('form', 'mreza-obrazac mreza-kom__obrazac');
    forma.noValidate = true;
    var natpis = el('label', 'mreza-polje');
    natpis.appendChild(el('span', null, t(rod ? 'mreza.komentari.replyLabel' : 'mreza.komentari.label')));
    var unos = el('textarea', 'auth-modal__input');
    unos.rows = 3;
    unos.setAttribute('data-polje', polje);
    unos.setAttribute('data-fokus', rod ? 'odgovor:' + rod : 'komentar:' + S.o.cilj + ':' + S.o.id);
    unos.value = S.nacrti[polje] || '';
    natpis.appendChild(unos);
    forma.appendChild(natpis);
    var brojac = el('p', 'mreza-brojac');
    function izbroji() {
      var n = Array.from(unos.value).length;
      brojac.textContent = n + ' / ' + NAJVISE;
      brojac.classList.toggle('is-error', n > NAJVISE);
      return n;
    }
    unos.addEventListener('input', function () { S.nacrti[polje] = unos.value; izbroji(); });
    izbroji();
    forma.appendChild(brojac);
    var salji = el('button', 'cta-button primary', t('mreza.objavi.objavi'));
    salji.type = 'submit';
    salji.disabled = !!S.salje[polje];
    forma.appendChild(salji);
    if (S.poruke[polje]) forma.appendChild(status(S.poruke[polje], true));
    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      if (S.salje[polje]) return;
      var tekst = S.nacrti[polje] || '';
      if (!tekst.trim() || izbroji() > NAJVISE) { S.poruke[polje] = 'mreza.komentari.errTekst'; crtaj(S); return; }
      S.salje[polje] = true;
      delete S.poruke[polje];
      delete S.poruke.nit;
      crtaj(S);
      window.SokratMreza.rpc('komentiraj', { p_cilj: S.o.cilj, p_id: S.o.id, p_tekst: tekst, p_roditelj: rod || null }).then(function () {
        // Što je upisano dok je slanje trajalo, ostaje.
        if (S.nacrti[polje] === tekst) { delete S.nacrti[polje]; delete S.otvoreni[rod]; }
        return osvjeziNit(S);
      }, function (err) {
        var k = greska(err);
        if (k === 'mreza.objavi.errNadimak') nad.ima = false;
        // Nestao roditelj: njegov obrazac nestaje s njim, pa rečenica ide u zajednički redak.
        if (k === 'mreza.komentari.errRoditelj') { S.poruke.nit = k; return osvjeziNit(S); }
        S.poruke[polje] = k;
      }).then(function () {
        S.salje[polje] = false;
        crtaj(S);
      });
    });
    return forma;
  }

  window.SokratMreza.naRacun(function (novi, bio) {
    Object.keys(niti).forEach(function (k) {
      var S = niti[k];
      // Podaci se BRIŠU, ne samo označe: razlog uklanjanja i „Povuci" prethodnog računa ne smiju
      // stajati dok stiže odgovor. `gen` odbacuje i njegov upit koji je još na putu.
      S.gen++;
      S.komentari = null;
      S.greska = null;
      S.procitano = null;
      S.zastarjelo = true;
      S.poruke = {};
      if (bio) { S.nacrti = {}; S.otvoreni = {}; S.salje = {}; }   // tuđi nedovršen tekst ne prelazi na drugi račun
    });
  });

  // Blokiranje: dohvaćene niti se bacaju, da tekst blokiranog ne stoji dok stiže novi odgovor.
  document.addEventListener('sokrat:mreza-odnos', function (e) {
    if (!e.detail || !e.detail.blok) return;
    Object.keys(niti).forEach(function (k) {
      var S = niti[k];
      S.gen++;
      S.komentari = null;
      S.zastarjelo = true;
    });
  });

  window.SokratMreza.prosiri('objava', function (main, o, v) {
    nacrtaj(main, { cilj: 'objava', id: o.id, pogled: v, autor: o.autor });
  });

  window.SokratMrezaKomentari = {
    nacrtaj: nacrtaj,
    greska: greska,
    status: status,
    vrata: vrata,
    korisnik: korisnik
  };
})();
