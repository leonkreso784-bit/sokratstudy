// ===== SOKRAT STUDY — MREŽA M3: javni profil `#/u/<nadimak>` (plan/MREZA.md §5) =====
//
// Čita JEDAN javni RPC (`profil_javni`; smije i gost). Što se smije vidjeti odlučuje BAZA: privatan
// profil stiže bez imena, opisa i objava. Zajednički dijelovi su iz `js/mreza.js` (isti paket).
//
// ⚠️ Sve iz podataka (nadimak, ime, opis, naslovi) ide ISKLJUČIVO kroz `textContent`.

(function () {
  'use strict';

  var pogled = null;
  var Z = function () { return window.SokratMreza.ui; };
  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };

  function crtaj() {
    var root = document.getElementById('korisnikRoot');
    var v = pogled;
    if (!root || !v) return;
    var ui = Z();
    var el = ui.el;
    var p = v.profil;
    var a = document.activeElement;
    var fokus = a && root.contains(a) ? a.getAttribute('data-fokus') : null;
    root.textContent = '';
    v.bezObjava = !!(p && p.blokiran);   // i proširenje 'profil', odmah po blokiranju, prije novog odgovora
    var main = el('main', 'profile-content w-full max-w-[860px] mx-auto');
    var javan = !!p && !p.privatan;
    var glava = ui.glava(javan ? '@' + p.nadimak : t('mreza.profil.title'), javan && p.ime ? p.ime : null);
    if (javan) glava.firstChild.insertBefore(ui.avatar(p.nadimak, true), glava.firstChild.firstChild);
    root.appendChild(glava);

    if (v.greska && !v.stavke.length) {
      main.appendChild(v.greska === 'nemaProfila' ? ui.poruka(t('mreza.profil.none'), '', [ui.natrag()])
        : ui.porukaGreske(v.greska, function () { ucitaj(v); }));
    } else if (!p) {
      main.appendChild(ui.ucitavanje());
    } else if (p.privatan) {
      main.appendChild(ui.poruka(t('mreza.profil.private'), '', [ui.natrag()]));
      window.SokratMreza.pozovi('profil', main, p, v);
    } else if ((window.SokratMreza.pozovi('profil', main, p, v), !v.bezObjava)) {
      if (p.opis) main.appendChild(el('p', 'mreza-tekst mreza-profil-opis', p.opis));
      main.appendChild(el('p', 'mreza-profil-zbroj', t('mreza.profil.totals')
        .replace('{n}', Number(p.ukupno) || 0).replace('{k}', Number(p.korisno) || 0)));
      if (p.moj) main.appendChild(vlasnik(p));
      crtajObjave(main, v);
      if (!p.moj && (p.ime || p.opis)) main.appendChild(prijavi(p));
    }
    root.appendChild(main);
    var n = fokus && root.querySelector('[data-fokus="' + fokus + '"]');
    if (n) n.focus({ preventScroll: true });
  }

  /** Prijavljuje se ono što se vidi: bez imena i opisa nema ni gumba (isto drži i `prijavi_profil`). */
  function prijavi(p) {
    var ui = Z();
    var w = ui.el('div', 'mreza-gumbi');
    var b = ui.gumb('secondary mreza-prijavi-profil', t('mreza.prijava.profil.button'), function () {
      if (window.SokratMrezaPrijava) window.SokratMrezaPrijava.otvori(p.nadimak, 'profil');
    });
    b.setAttribute('data-fokus', 'prijavi-profil');
    w.appendChild(b);
    return w;
  }

  function vlasnik(p) {
    var ui = Z();
    var k = ui.el('div', 'profile-card mreza-profil-moj');
    k.appendChild(ui.el('p', 'profile-meta', t(p.vidljivost === 'private' ? 'mreza.profil.visPrivate' : 'mreza.profil.visPublic')));
    k.appendChild(ui.gumb('secondary mreza-profil-postavka', t('mreza.profil.visChange'), function () {
      window.sokratFokusVidljivosti = true;   // `mreza-vidljivost.js` dovede karticu na ekran
      navigateTo('profile');
    }));
    return k;
  }

  function crtajObjave(main, v) {
    var ui = Z();
    var el = ui.el;
    if (!v.stavke.length) { main.appendChild(v.ucitava ? ui.ucitavanje() : el('p', 'mreza-ucitavanje', t('mreza.profil.empty'))); return; }
    var popis = el('div', 'mreza-popis mreza-plocice');
    v.stavke.forEach(function (o) {
      var sub = SokratCatalog.getSubject(o.predmet);
      var a = ui.karticaObjave(o, o.predmet, [sub ? sub.name : '', ui.potpisOstalo(o), ui.brojkeTekst(o.brojke)]);
      var boja = (sub && sub.color) || bojaMaterijala(o.predmet);
      a.classList.add('ploha-boje', 'mreza-plocica');
      a.style.setProperty('--tile-color', boja);
      a.setAttribute('data-ink', inkForTint(boja));
      popis.appendChild(a);
    });
    main.appendChild(popis);
    if (v.greska) {
      main.appendChild(ui.porukaGreske(v.greska, function () { ucitaj(v); }));
    } else if (v.ima) {
      var w = el('div', 'mreza-gumbi');
      var b = ui.gumb('secondary mreza-jos', t(v.ucitava ? 'mreza.loading' : 'mreza.more'), function () { ucitaj(v); });
      b.disabled = v.ucitava;
      w.appendChild(b);
      main.appendChild(w);
    }
  }

  function ucitaj(v) {
    if (v.ucitava) return;
    var ui = Z();
    v.ucitava = true;
    v.greska = null;
    crtaj();
    var od = v.od;
    ui.rpc('profil_javni', { p_handle: v.nadimak, p_offset: od }).then(function (d) {
      if (!d || !d.nadimak) throw { code: 'P0002', message: 'profil_nema' };
      v.profil = d;
      var novi = (!d.privatan && Array.isArray(d.objave)) ? d.objave : [];
      v.od = od + novi.length;
      novi.forEach(function (o) {
        if (o && ui.UUID.test(o.id) && !v.stavke.some(function (x) { return x.id === o.id; })) v.stavke.push(o);
      });
      v.ima = novi.length > 0 && v.od < (Number(d.ukupno) || 0);
      if (d.privatan) v.stavke = [];
    }).catch(function (e) {
      v.greska = String((e && e.message) || '').indexOf('profil_nema') === 0 ? 'nemaProfila' : ui.vrstaGreske(e);
      if (v.greska === 'nemaProfila') { v.profil = null; v.stavke = []; }
    }).then(function () {
      v.ucitava = false;
      if (pogled !== v) return;
      crtaj();
      // Naslov kartice OSTAJE opći („Profil — Sokrat Study", postavlja ga ruter): GA4 šalje `document.title` kao
      // `dt`, pa bi `@nadimak` u naslovu otišao u analitiku (izmjereno 24.12., tests/mreza-ga.spec.js).
    });
  }

  function noviPogled(nadimak, profil, odnos) {
    var v = { nadimak: nadimak, profil: profil, odnos: odnos, stavke: [], od: 0, ima: false, ucitava: false, greska: null, crtaj: crtaj };
    // Poslije blokiranja ili odblokiranja: isti profil, objave iznova; odgovor starog pogleda se odbacuje.
    v.ponovi = function () {
      if (pogled !== v) return;
      pogled = noviPogled(nadimak, v.profil, v.odnos);
      ucitaj(pogled);
    };
    return v;
  }

  function initProfil(data) {
    if (typeof AppState !== 'undefined' && AppState.nav.page !== 'korisnik') return;
    var nadimak = String((data && data.nadimak) || '').toLowerCase();
    // `popstate` i `hashchange` za istu adresu → ne pitaj bazu dvaput dok prvi odgovor još stiže
    if (pogled && pogled.ucitava && pogled.nadimak === nadimak) { crtaj(); return; }
    pogled = noviPogled(nadimak, null, null);
    if (!Z().NADIMAK.test(nadimak)) { pogled.greska = 'nemaProfila'; crtaj(); return; }
    ucitaj(pogled);
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('sokrat:lang', function () { crtaj(); });
  }

  // Promjena računa: `moj`, `vidljivost` i `moj_glas` u objavama pripadaju PRETHODNOM računu → nov pogled i nov
  // dohvat; kasni odgovor starog pogleda pada na `pogled !== v` u `ucitaj`. Jedini izvor promjene je
  // `SokratMreza.naRacun` (stiže s M4 — izravan `SokratAuth.onChange` je ondje dao dvostruki dohvat); dok ga nema,
  // profil ne sluša ništa, a nova navigacija ionako crta iznova.
  if (window.SokratMreza && typeof window.SokratMreza.naRacun === 'function') {
    window.SokratMreza.naRacun(function () {
      if (!pogled) return;
      if (typeof AppState !== 'undefined' && AppState.nav.page !== 'korisnik') {
        pogled = null;
        var skriven = document.getElementById('korisnikRoot');   // skriveni DOM ne smije čuvati podatke prethodnog računa
        if (skriven) skriven.textContent = '';
        return;
      }
      var nadimak = pogled.nadimak;
      pogled = null;
      initProfil({ nadimak: nadimak });
    });
  }

  window.initProfil = initProfil;
})();
