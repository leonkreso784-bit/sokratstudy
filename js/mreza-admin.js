// ===== SOKRAT STUDY — MREŽA M2 2/5: red prijava za administratora (plan/MREZA.md §4) =====
//
// Živi SAMO na `editor.html?view=admin` (poziva ga `renderAdminPage` iz `js/admin.js`); posjetitelj
// ga ne preuzima. Prava provjera je u bazi (`is_admin()` unutar svakog `admin_*` RPC-a).
//
// ⚠️ Naslov, nadimak i napomene piše nepoznat korisnik → SVE ide kroz `textContent`.

(function () {
  'use strict';

  var RAZLOG = {
    autorska_prava: 'mreza.prijava.razlog.autorska',
    netocno: 'mreza.prijava.razlog.netocno',
    spam: 'mreza.prijava.razlog.spam',
    uvredljivo: 'mreza.prijava.razlog.uvredljivo',
    ostalo: 'mreza.prijava.razlog.ostalo'
  };
  var GRESKE = {
    zabranjeno: 'mreza.admin.errZabranjeno',
    razlog_obavezan: 'mreza.admin.errRazlog',
    neispravno: 'mreza.admin.errNeispravno',
    objava_nema: 'mreza.admin.errObjava',
    korisnik_nema: 'mreza.admin.errKorisnik'
  };
  var host = null;
  var zahtjev = 0;   // zakašnjeli odgovor starijeg učitavanja ne smije pregaziti novije
  var racun = null;  // pod čijim je računom red nacrtan
  var epoha = 0;     // raste s promjenom računa: potvrda i odgovor starog računa otpadaju
  var upit = false;  // je li otvorena potvrda OVOG reda

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  /** Zamjena funkcijom: `$&` u naslovu iz podataka ne smije se protumačiti. */
  function uvrsti(kljuc, v) {
    return t(kljuc).replace(/\{(\w+)\}/g, function (m, k) { return v.hasOwnProperty(k) ? String(v[k]) : m; });
  }
  function gumb(cls, tekst, klik) {
    var b = el('button', 'cta-button ' + cls, tekst);
    b.type = 'button';
    if (klik) b.addEventListener('click', klik);
    return b;
  }
  function javi(tekst) { if (typeof showToast === 'function') showToast(tekst); }

  // ⚠️ `SokratAuth`/`SokratCatalog` su leksički globali → GOLA imena (CLAUDE.md).
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }
  function rpc(ime, args) {
    var c = klijent();
    if (!c) return Promise.reject(new Error('bez_klijenta'));
    return Promise.resolve(c.rpc(ime, args)).then(function (res) {
      if (res && res.error) throw res.error;
      return res ? res.data : null;
    });
  }
  function kljucGreske(e) {
    var kod = String((e && e.message) || '').split(':')[0].trim();
    return GRESKE.hasOwnProperty(kod) ? GRESKE[kod] : 'mreza.admin.errOpce';
  }
  /** Javne slike uklonjene objave briše Edge funkcija; ne čeka se i pad se ne prikazuje. */
  function pocistiSlike() {
    try {
      var c = klijent();
      c.functions.invoke('objava-slike', { method: 'POST', body: { akcija: 'pocisti' } }).catch(function () {});
    } catch (e) { /* čišćenje ionako vrti i raspored u bazi */ }
  }

  function datum(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(typeof window.getUiLang === 'function' ? window.getUiLang() : 'en',
        { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
    } catch (e) { return d.toISOString().slice(0, 10); }
  }

  function polje(natpis, kontrola) {
    var l = el('label', 'admin-field');
    l.appendChild(el('span', null, natpis));
    kontrola.className = 'auth-modal__input';
    l.appendChild(kontrola);
    return l;
  }

  /** Potvrda → RPC → poruka → svjež popis. Gumbi retka su zaključani dok traje. */
  function radnja(red, opts, ime, args, uspjeh) {
    var gumbi = red.querySelectorAll('button');
    var zakljucaj = function (da) { Array.prototype.forEach.call(gumbi, function (b) { b.disabled = da; }); };
    zakljucaj(true);
    var moja = epoha;
    upit = true;
    return window.askConfirm(opts).then(function (ok) {
      upit = false;
      if (moja !== epoha) return;
      if (!ok) { zakljucaj(false); return; }
      return rpc(ime, args).then(function (d) {
        if (moja !== epoha) return;
        uspjeh(d);
        ucitaj();
      }, function (e) {
        if (moja !== epoha) return;
        zakljucaj(false);
        javi(t(kljucGreske(e)));
        if (kljucGreske(e) === 'mreza.admin.errObjava') ucitaj();
      });
    });
  }

  function redak(p) {
    var li = el('li', 'admin-card');
    var tijelo = el('div', 'admin-card-body');
    li.appendChild(tijelo);
    tijelo.appendChild(el('div', 'admin-card-q', p.naslov));
    var sub = (typeof SokratCatalog !== 'undefined') ? SokratCatalog.getSubject(p.predmet) : null;
    tijelo.appendChild(el('div', 'admin-card-a', uvrsti('mreza.admin.meta', {
      predmet: sub ? sub.name : p.predmet,
      autor: p.autor || t('mreza.admin.noName'),
      n: Number(p.prijava) || 0,
      d: datum(p.prva)
    })));
    tijelo.appendChild(el('div', 'admin-card-a', uvrsti('mreza.admin.reasons', {
      r: (Array.isArray(p.razlozi) ? p.razlozi : []).map(function (r) { return RAZLOG.hasOwnProperty(r) ? t(RAZLOG[r]) : r; }).join(', ')
    })));
    (Array.isArray(p.napomene) ? p.napomene : []).forEach(function (n) {
      tijelo.appendChild(el('div', 'admin-card-a mreza-napomena', '– ' + n));
    });

    var obraz = el('textarea');
    obraz.rows = 2;
    obraz.maxLength = 500;
    var obrazPolje = el('div', 'admin-pickers');
    obrazPolje.appendChild(polje(t('mreza.admin.reason'), obraz));
    tijelo.appendChild(obrazPolje);

    var radnje = el('div', 'admin-pickers');
    var povucena = p.stanje === 'povucena';
    if (povucena) {
      // Poveznica bi vodila na „nema objave" → umjesto nje oznaka.
      tijelo.appendChild(el('div', 'admin-card-a mreza-povucena', t('mreza.admin.withdrawn')));
    } else {
      var otvori = el('a', 'cta-button secondary mreza-otvori', t('mreza.admin.open'));
      otvori.href = '/#/zajednica/' + encodeURIComponent(p.predmet) + '/' + encodeURIComponent(p.objava);
      otvori.target = '_blank';
      otvori.rel = 'noopener';
      radnje.appendChild(otvori);
    }
    radnje.appendChild(gumb('primary mreza-ukloni', t('mreza.admin.remove'), function () {
      var r = obraz.value.trim();
      if (r.length < 10 || r.length > 500) { javi(t('mreza.admin.errRazlog')); obraz.focus(); return; }
      radnja(li, { message: uvrsti(povucena ? 'mreza.admin.confirmRemoveWithdrawn' : 'mreza.admin.confirmRemove', { t: p.naslov }), confirmText: t('mreza.admin.remove'), danger: true },
        'admin_rijesi_prijave', { p_objava: p.objava, p_odluka: 'ukloni', p_razlog: r }, function (d) {
          javi(uvrsti('mreza.admin.removed', { n: (d && d.prijava) || 0 }));
          pocistiSlike();
        });
    }));
    radnje.appendChild(gumb('secondary mreza-ostavi', t('mreza.admin.keep'), function () {
      radnja(li, { message: uvrsti('mreza.admin.confirmKeep', { t: p.naslov }), confirmText: t('mreza.admin.keep') },
        'admin_rijesi_prijave', { p_objava: p.objava, p_odluka: 'ostavi', p_razlog: obraz.value.trim() || null }, function (d) {
          javi(uvrsti('mreza.admin.kept', { n: (d && d.prijava) || 0 }));
        });
    }));
    tijelo.appendChild(radnje);

    if (p.autor) zabrana(li, tijelo, radnje, p.autor);
    return li;
  }

  function zabrana(li, tijelo, radnje, autor) {
    var okvir = el('div', 'mreza-zabrana');
    okvir.hidden = true;
    var polja = el('div', 'admin-pickers');
    var dani = poljeDana();
    var razlog = el('textarea');
    razlog.rows = 2;
    razlog.maxLength = 500;
    polja.appendChild(polje(t('mreza.admin.banDays'), dani));
    polja.appendChild(polje(t('mreza.admin.banReason'), razlog));
    okvir.appendChild(polja);
    var w = el('div', 'admin-pickers');
    w.appendChild(gumb('primary mreza-zabrani', t('mreza.admin.banApply'), function () {
      zabrani(li, autor, dani, razlog);
    }));
    okvir.appendChild(w);
    var sklopka = gumb('secondary mreza-zabrana-otvori', t('mreza.admin.ban'), function () {
      okvir.hidden = !okvir.hidden;
      sklopka.setAttribute('aria-expanded', String(!okvir.hidden));
    });
    sklopka.setAttribute('aria-expanded', 'false');
    radnje.appendChild(sklopka);
    tijelo.appendChild(okvir);
  }

  /** Zabrana po nadimku: ukidanje mora biti moguće i kad autor više nema otvorenu prijavu. */
  function zabranaPoNadimku() {
    var okvir = el('form', 'mreza-zabrana-nadimak');
    okvir.noValidate = true;
    okvir.appendChild(el('h3', 'admin-card-q', t('mreza.admin.banByName')));
    var polja = el('div', 'admin-pickers');
    var nadimak = el('input');
    nadimak.type = 'text';
    nadimak.autocomplete = 'off';
    nadimak.autocapitalize = 'none';
    var dani = poljeDana();
    var razlog = el('textarea');
    razlog.rows = 2;
    razlog.maxLength = 500;
    polja.appendChild(polje(t('mreza.admin.banHandle'), nadimak));
    polja.appendChild(polje(t('mreza.admin.banDays'), dani));
    polja.appendChild(polje(t('mreza.admin.banReason'), razlog));
    okvir.appendChild(polja);
    var w = el('div', 'admin-pickers');
    var salji = gumb('primary mreza-zabrani-nadimak', t('mreza.admin.banApply'));
    salji.type = 'submit';
    w.appendChild(salji);
    okvir.appendChild(w);
    okvir.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = nadimak.value.trim();
      if (!a) { javi(t('mreza.admin.errNadimakPrazan')); nadimak.focus(); return; }
      zabrani(okvir, a, dani, razlog);
    });
    return okvir;
  }

  function poljeDana() {
    var dani = el('input');
    dani.type = 'number';
    dani.min = '0';
    dani.max = '365';
    dani.step = '1';
    dani.inputMode = 'numeric';
    return dani;
  }

  /** Jedan put za oba obrasca: provjera dana i razloga, potvrda, RPC. */
  function zabrani(red, autor, dani, razlog) {
    var n = dani.value.trim() === '' ? NaN : Number(dani.value);
    var r = razlog.value.trim();
    if (!Number.isInteger(n) || n < 0 || n > 365) { javi(t('mreza.admin.errDani')); dani.focus(); return; }
    if (r.length < 10 || r.length > 500) { javi(t('mreza.admin.errRazlog')); razlog.focus(); return; }
    radnja(red, {
      message: uvrsti(n === 0 ? 'mreza.admin.confirmUnban' : 'mreza.admin.confirmBan', { a: autor, n: n }),
      confirmText: t('mreza.admin.banApply'), danger: n > 0
    }, 'admin_zabrani_objave', { p_handle: autor, p_dana: n, p_razlog: r }, function () {
      javi(t(n === 0 ? 'mreza.admin.unbanned' : 'mreza.admin.banned'));
    });
  }

  function ljuska() {
    host.textContent = '';
    var k = el('div', 'profile-card profile-card--wide mreza-admin');
    k.appendChild(el('h2', 'profile-card-title', t('mreza.admin.title')));
    host.appendChild(k);
    return k;
  }

  function ucitaj() {
    if (!host) return;
    var moj = ++zahtjev;
    if (!host.firstChild) ljuska().appendChild(el('p', 'profile-meta', t('mreza.admin.loading')));
    rpc('admin_prijave').then(function (popis) {
      if (moj !== zahtjev) return;
      var k = ljuska();
      if (!Array.isArray(popis) || !popis.length) {
        k.appendChild(el('p', 'profile-meta mreza-prazno', t('mreza.admin.empty')));
        k.appendChild(zabranaPoNadimku());
        return;
      }
      var ul = el('ul', 'admin-card-list');
      popis.forEach(function (p) { ul.appendChild(redak(p)); });   // poredak (po broju prijava) daje baza
      k.appendChild(ul);
      k.appendChild(zabranaPoNadimku());
    }, function (e) {
      if (moj !== zahtjev) return;
      var k = ljuska();
      k.appendChild(el('p', 'profile-meta mreza-greska',
        t(kljucGreske(e) === 'mreza.admin.errZabranjeno' ? 'mreza.admin.errZabranjeno' : 'mreza.admin.loadFail')));
      k.appendChild(gumb('secondary mreza-ponovi', t('mreza.admin.retry'), ucitaj));
    });
  }

  function nacrtaj(element) {
    if (!element) return;
    host = element;
    host.textContent = '';
    racun = trenutniRacun();
    ucitaj();
  }

  // ── promjena računa (odjava i u drugoj kartici): prijave i napomene ne smiju ostati na ekranu ──
  function trenutniRacun() {
    return (typeof SokratAuth !== 'undefined' && SokratAuth.getUser && (SokratAuth.getUser() || {}).id) || null;
  }
  function naPromjenuRacuna(user) {
    var novi = (user && user.id) || null;
    if (!host || novi === racun) return;         // osvježenje tokena, ponovljeni SIGNED_IN
    racun = novi;
    epoha += 1;
    zahtjev += 1;
    host.textContent = '';
    var otkazi = upit && document.querySelector('#confirmDialog .sokrat-confirm__cancel');
    if (otkazi) otkazi.click();                  // potvrda nosi naslov ili nadimak
    var admin = window.SokratAdmin;              // ista provjera kojom se pogled i otvara (`editor-page.js`)
    if (!novi || !admin) return;
    var moja = epoha;
    admin.refresh().then(function (jest) { if (jest && moja === epoha) ucitaj(); });
  }
  if (typeof SokratAuth !== 'undefined' && SokratAuth.onChange) SokratAuth.onChange(naPromjenuRacuna);

  window.SokratMrezaAdmin = { nacrtaj: nacrtaj };
})();
