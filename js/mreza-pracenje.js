// ===== SOKRAT STUDY — MREŽA M5: „Prati predmet", „Prati" na profilu i blokiranje (plan/MREZA.md §5) =====
//
// Prijavljuje se kroz `SokratMreza.prosiri` ('popis-glava' i 'profil'). Model i brane drži BAZA
// (`supabase/m5-pracenje.sql`); ovdje je samo sučelje. Vlastiti popis na `#profile-page` je
// `js/mreza-popis-pracenja.js` (drugi paket, ne ovisi o ovoj datoteci).
//
// ⚠️ Poslije svake promjene odnosa ide događaj `sokrat:mreza-odnos` ({ blok: bool }): moduli koji drže
// dohvaćene popise (komentari, rasprava, Početna) na blokiranje ih bace i dohvate iznova.
// ⚠️ Sve iz podataka ide ISKLJUČIVO kroz `textContent`.

(function () {
  'use strict';

  var M = window.SokratMreza;
  if (!M) return;
  var el = M.alati.el, gumb = M.alati.gumb;

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var gen = 0;             // raste s promjenom računa: odgovor prethodnog se ne prima i ne crta
  var S = novo();          // predmeti koje pratim (jedan upit za sve zajednice)

  function novo() { return { v: null, seq: 0, skup: null, greska: false, zauzet: false, poruka: null, box: null }; }
  // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime (CLAUDE.md).
  function korisnik() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null; }
  function javi(blok) { document.dispatchEvent(new CustomEvent('sokrat:mreza-odnos', { detail: { blok: !!blok } })); }

  /** Gost: prijava, a poslije Googleova povratka (koji gubi adresu) `js/auth.js` vraća ovamo. */
  function prijava() {
    try { window.sessionStorage.setItem('sokrat-povratak', JSON.stringify({ h: location.hash, t: Date.now() })); } catch (e) { /* privatni način */ }
    if (typeof SokratAuth === 'undefined' || !SokratAuth.openModal) return;
    SokratAuth.openModal();
    // Zatvoren prozor = odustao ili se prijavio ovdje; u oba slučaja kasnija Google prijava ne smije skočiti ovamo.
    // Tek POSLIJE openModal: na drugom jeziku on prozor gradi iznova.
    var prozor = document.getElementById('authModal');
    if (prozor) prozor.addEventListener('sokrat-modal:close', function () {
      try { window.sessionStorage.removeItem('sokrat-povratak'); } catch (e) { /* privatni način */ }
    }, { once: true });
  }

  function kljucGreske(e) {
    var poruka = String((e && e.message) || '');
    if (poruka.indexOf('pracenje_nedostupno') === 0) return 'mreza.prati.nedostupno';
    if (poruka.indexOf('odnos_prebrzo') === 0) return 'mreza.prati.cekaj';
    if (poruka.indexOf('mreza_samo_citanje') === 0) return 'mreza.errPauza';
    if (e && e.code === '53400') return 'mreza.prati.limit';
    return e && e.code === '42501' ? 'mreza.objavi.errPrijava' : 'materials.errGeneric';
  }
  function napomena(kljuc) {
    var p = el('p', 'mreza-status is-error mreza-prati__greska', t(kljuc));
    p.setAttribute('role', 'status');
    return p;
  }
  /** Gumb praćenja; `zauzet` ne gasi gumb (fokus ostaje), klik tada ne radi ništa. */
  function prati(ime, pratim, zauzet, fokus, klik) {
    var b = gumb((pratim ? 'secondary' : 'primary') + ' mreza-prati__gumb', t(pratim ? 'mreza.prati.on' : ime), klik);
    b.setAttribute('aria-pressed', String(!!pratim));
    b.setAttribute('data-fokus', fokus);
    if (zauzet) b.setAttribute('aria-disabled', 'true');
    return b;
  }

  // ── predmet ─────────────────────────────────────────────────────────────────────────────────
  function ucitajMoje() {
    var g = gen, s = S, q = ++s.seq;
    s.greska = false;
    M.rpc('moje_pracenje').then(function (d) {
      if (g !== gen || q !== s.seq) return;
      s.skup = (d && Array.isArray(d.predmeti)) ? d.predmeti.slice() : [];
    }, function () {
      if (g !== gen || q !== s.seq) return;
      s.greska = true;
    }).then(function () { if (g === gen && q === s.seq) nacrtajPredmet(); });
  }

  function nacrtajPredmet() {
    var box = S.box;
    if (!box) return;
    var id = box.getAttribute('data-predmet');
    var imaoFokus = box.contains(document.activeElement);
    box.textContent = '';
    var kljuc = 'prati:predmet';
    if (!korisnik()) box.appendChild(prati('mreza.prati.predmet', false, false, kljuc, prijava));
    else if (S.skup) {
      var pratim = S.skup.indexOf(id) !== -1;
      box.appendChild(prati('mreza.prati.predmet', pratim, S.zauzet, kljuc, function () { prebaciPredmet(id, !pratim); }));
    } else if (S.greska) {
      box.appendChild(napomena('mreza.errLoad'));
      box.appendChild(gumb('secondary mreza-prati__ponovi', t('mreza.retry'), function () { ucitajMoje(); nacrtajPredmet(); }));
    } else {
      var c = prati('mreza.prati.predmet', false, true, kljuc, function () {});
      c.setAttribute('aria-busy', 'true');
      box.appendChild(c);
    }
    if (S.poruka && S.poruka.id === id) box.appendChild(napomena(S.poruka.kljuc));
    if (imaoFokus && box.firstChild) box.firstChild.focus({ preventScroll: true });
  }

  function prebaciPredmet(id, zelim) {
    if (S.zauzet) return;
    var g = gen, s = S;
    s.zauzet = true;
    s.poruka = null;
    s.seq++;          // dohvat koji je još na putu ne smije pregaziti ishod
    nacrtajPredmet();
    M.rpc('prati_predmet', { p_subject: id, p_prati: zelim }).then(function (d) {
      if (g !== gen) return;
      var i = s.skup.indexOf(id), da = !!(d && d.pratim);
      if (da && i === -1) s.skup.push(id);
      else if (!da && i !== -1) s.skup.splice(i, 1);
      javi(false);
    }, function (e) {
      if (g === gen) s.poruka = { id: id, kljuc: kljucGreske(e) };
    }).then(function () {
      if (g !== gen) return;
      s.zauzet = false;
      nacrtajPredmet();
    });
  }

  M.prosiri('popis-glava', function (main, v) {
    var box = el('div', 'mreza-prati');
    box.setAttribute('data-predmet', v.predmet);
    main.appendChild(box);
    S.box = box;
    if (korisnik() && S.v !== v && !S.zauzet) { S.v = v; S.poruka = null; ucitajMoje(); }
    nacrtajPredmet();
  });

  // ── javni profil ────────────────────────────────────────────────────────────────────────────
  function ucitajOdnos(v, o) {
    var g = gen;
    o.ceka = true;
    o.greska = false;
    M.rpc('profil_odnos', { p_handle: v.nadimak }).then(function (d) {
      if (g === gen) o.data = d || null;
    }, function () {
      if (g === gen) o.greska = true;
    }).then(function () {
      if (g !== gen) return;
      o.ceka = false;
      v.crtaj();
    });
  }

  function radnja(v, o, ime, args, uspjeh) {
    var g = gen;
    o.zauzet = true;
    o.poruka = null;
    v.crtaj();
    M.rpc(ime, args).then(function (d) {
      if (g !== gen) return;
      o.zauzet = false;
      uspjeh(d || {});
    }, function (e) {
      if (g !== gen) return;
      o.zauzet = false;
      o.poruka = kljucGreske(e);
      // baza zna više od nas (profil je u međuvremenu zatvoren) → pitaj je iznova
      if (o.poruka === 'mreza.prati.nedostupno') { o.data = null; ucitajOdnos(v, o); }
      v.crtaj();
    });
  }

  function blokiraj(v, o, nadimak) {
    if (o.zauzet) return;
    var g = gen;
    o.zauzet = true;      // drugi dodir ne smije otvoriti drugu potvrdu
    window.askConfirm({
      title: t('mreza.prati.blokNaslov').replace('{n}', nadimak),
      message: t('mreza.prati.blokPoruka'),
      confirmText: t('mreza.prati.blok'),
      danger: true
    }).then(function (da) {
      if (g !== gen) return;          // račun se promijenio dok je prozor stajao: ništa se ne šalje
      o.zauzet = false;
      if (!da) return;
      radnja(v, o, 'blokiraj', { p_handle: nadimak, p_blokiraj: true }, function () {
        o.data.blokiran = true;
        o.data.pratim = false;
        javi(true);
        v.ponovi();
      });
    });
  }

  M.prosiri('profil', function (main, p, v) {
    if (p.moj) return;
    var box = el('div', 'mreza-prati mreza-prati--profil');
    main.appendChild(box);
    if (!korisnik()) {
      if (!p.privatan) box.appendChild(prati('mreza.prati.osoba', false, false, 'prati:osoba', prijava));
      return;
    }
    var o = v.odnos;
    if (!o || o.gen !== gen) { o = v.odnos = { gen: gen, data: null, ceka: false, greska: false, zauzet: false, poruka: null }; ucitajOdnos(v, o); }
    var d = o.data;
    if (!d) {
      if (o.greska) {
        box.appendChild(napomena('mreza.errLoad'));
        box.appendChild(gumb('secondary mreza-prati__ponovi', t('mreza.retry'), function () { ucitajOdnos(v, o); v.crtaj(); }));
      }
      return;
    }
    if (d.moj) return;
    if (d.blokiran) {
      v.bezObjava = true;
      box.appendChild(el('p', 'mreza-prati__blokiran', t('mreza.prati.blokiran')));
      var u = gumb('secondary mreza-prati__odblokiraj', t('mreza.prati.odblok'), function () {
        if (o.zauzet) return;
        radnja(v, o, 'blokiraj', { p_handle: d.nadimak, p_blokiraj: false }, function () {
          v.odnos = null;          // `moze_pratiti` se čita iznova
          javi(true);
          v.ponovi();
        });
      });
      u.setAttribute('data-fokus', 'prati:blok');
      if (o.zauzet) u.setAttribute('aria-disabled', 'true');
      box.appendChild(u);
    } else {
      if (d.moze_pratiti || d.pratim) {   // praćen profil koji je postao privatan: prekid mora ostati moguć
        box.appendChild(prati('mreza.prati.osoba', d.pratim, o.zauzet, 'prati:osoba', function () {
          if (o.zauzet) return;
          radnja(v, o, 'prati_osobu', { p_handle: d.nadimak, p_prati: !d.pratim }, function (r) {
            d.pratim = !!r.pratim;
            javi(false);
            v.crtaj();
          });
        }));
      }
      var b = el('button', 'mreza-prati__blok', t('mreza.prati.blok'));
      b.type = 'button';
      b.setAttribute('data-fokus', 'prati:blok');
      b.addEventListener('click', function () { blokiraj(v, o, d.nadimak); });
      box.appendChild(b);
    }
    if (o.poruka) box.appendChild(napomena(o.poruka));
  });

  M.naRacun(function () { gen++; S = novo(); });
  // promjena s vlastitog popisa (profil) → zapamćeni predmeti se čitaju iznova
  document.addEventListener('sokrat:mreza-odnos', function () { S.v = null; });
})();
