// ===== SOKRAT STUDY — MREŽA M2 2/5: red prijava za administratora (plan/MREZA.md §4) =====
// M4 4/4: ispod objava drugi, neovisan popis — prijavljene rasprave i komentari (plan/MREZA.md §5).
// Treći popis: prijavljena imena i opisi na javnim profilima (supabase/m7b-prijava-profila.sql).
//
// Živi SAMO na `editor.html?view=admin` (poziva ga `renderAdminPage` iz `js/admin.js`); posjetitelj
// ga ne preuzima. Prava provjera je u bazi (`is_admin()` unutar svakog `admin_*` RPC-a).
//
// Promjena računa se ovdje NE prati: `js/editor-page.js` isprazni cijelu stranicu i ponovno je učita.
//
// ⚠️ Naslov, tekst, nadimak i napomene piše nepoznat korisnik → SVE ide kroz `textContent`.

(function () {
  'use strict';

  var RAZLOG = {
    autorska_prava: 'mreza.prijava.razlog.autorska',
    netocno: 'mreza.prijava.razlog.netocno',
    spam: 'mreza.prijava.razlog.spam',
    uvredljivo: 'mreza.prijava.razlog.uvredljivo',
    ostalo: 'mreza.prijava.razlog.ostalo',
    lazno: 'mreza.prijava.razlog.lazno'
  };
  var GRESKE = {
    zabranjeno: 'mreza.admin.errZabranjeno',
    razlog_obavezan: 'mreza.admin.errRazlog',
    neispravno: 'mreza.admin.errNeispravno',
    objava_nema: 'mreza.admin.errObjava',
    korisnik_nema: 'mreza.admin.errKorisnik'
  };
  var host = null;
  // Tri neovisna popisa: svaki ima svoj okvir i svoj brojač (zakašnjeli odgovor ne smije pregaziti noviji),
  // pa pad jednog RPC-a ne dira ostale.
  var OBJAVE = { okvir: null, zahtjev: 0 };
  var TEKST = { okvir: null, zahtjev: 0 };
  var PROFILI = { okvir: null, zahtjev: 0 };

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

  /** Potvrda → RPC → poruka → svjež popis. Gumbi retka su zaključani dok traje.
   *  `greska(e)` smije sam obraditi pad (vraća true); inače ide opća poruka. */
  function radnja(red, opts, ime, args, uspjeh, osvjezi, greska) {
    var gumbi = red.querySelectorAll('button');
    var zakljucaj = function (da) { Array.prototype.forEach.call(gumbi, function (b) { b.disabled = da; }); };
    zakljucaj(true);
    return window.askConfirm(opts).then(function (ok) {
      if (!ok) { zakljucaj(false); return; }
      return rpc(ime, args).then(function (d) {
        uspjeh(d);
        osvjezi();
      }, function (e) {
        zakljucaj(false);
        if (greska && greska(e)) return;
        javi(t(kljucGreske(e)));
        if (kljucGreske(e) === 'mreza.admin.errObjava') osvjezi();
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
        }, ucitajObjave);
    }));
    radnje.appendChild(gumb('secondary mreza-ostavi', t('mreza.admin.keep'), function () {
      radnja(li, { message: uvrsti('mreza.admin.confirmKeep', { t: p.naslov }), confirmText: t('mreza.admin.keep') },
        'admin_rijesi_prijave', { p_objava: p.objava, p_odluka: 'ostavi', p_razlog: obraz.value.trim() || null }, function (d) {
          javi(uvrsti('mreza.admin.kept', { n: (d && d.prijava) || 0 }));
        }, ucitajObjave);
    }));
    tijelo.appendChild(radnje);

    if (p.autor) zabrana(li, tijelo, radnje, p.autor, ucitajObjave);
    return li;
  }

  /** Pad rješavanja teksta ili profila: nestao cilj miče redak, a tuđi kod dobiva razumljivu poruku. */
  function nestalo(li, poruka, osvjezi) {
    return function (e) {
      var poznata = GRESKE.hasOwnProperty(String((e && e.message) || '').split(':')[0].trim());
      if (e && e.code === 'P0002') {
        li.remove();
        javi(t(poruka));
        osvjezi();
      } else if (!poznata && e && e.code === '42501') {
        javi(t('mreza.admin.errZabranjeno'));
      } else if (!poznata && e && e.code === '22023') {
        javi(t('mreza.admin.errRazlog'));
      } else return false;
      return true;
    };
  }

  /** Redak prijavljene rasprave ili komentara (`admin_prijave_teksta`, supabase/m4-rasprava.sql). */
  function redakTeksta(p) {
    var li = el('li', 'admin-card');
    var tijelo = el('div', 'admin-card-body');
    li.appendChild(tijelo);
    var vrsta = t(p.vrsta === 'rasprava' ? 'mreza.admin.tekst.thread' : 'mreza.admin.tekst.comment');
    var povucena = p.stanje === 'povucena';
    // Povlačenje briše i naslov, pa ga povučena rasprava (i komentar pod njom) nema.
    tijelo.appendChild(el('div', 'admin-card-q', p.naslov || t('mreza.admin.tekst.noTitle')));
    var sub = (typeof SokratCatalog !== 'undefined') ? SokratCatalog.getSubject(p.predmet) : null;
    tijelo.appendChild(el('div', 'admin-card-a mreza-prijt-meta', uvrsti('mreza.admin.tekst.meta', {
      v: vrsta,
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
    // Živa rasprava smije biti bez teksta (samo naslov), pa prazno NIJE isto što i povučeno.
    if (povucena) tijelo.appendChild(el('div', 'admin-card-a mreza-povucena', t('mreza.admin.tekst.withdrawn')));
    else tijelo.appendChild(el('div', 'admin-card-a mreza-prijt-tekst', p.tekst || t('mreza.admin.tekst.noText')));

    var obraz = el('textarea');
    obraz.rows = 2;
    obraz.maxLength = 500;
    var obrazPolje = el('div', 'admin-pickers');
    obrazPolje.appendChild(polje(t('mreza.admin.reason'), obraz));
    tijelo.appendChild(obrazPolje);

    var radnje = el('div', 'admin-pickers');
    // Povučena rasprava više nema stranicu; komentar vodi na ono pod čim stoji.
    // `cilj_ziv` kaže baza: je li ta stranica još javna. Starija baza polje ne šalje → sudi se kao prije.
    var nijeJavna = p.cilj_ziv !== undefined && p.cilj_ziv !== true;
    var cilj = nijeJavna ? null : p.rasprava
      ? (povucena && p.vrsta === 'rasprava' ? null : 'rasprava/' + encodeURIComponent(p.rasprava))
      : (p.objava ? encodeURIComponent(p.objava) : null);
    if (nijeJavna) tijelo.appendChild(el('div', 'admin-card-a mreza-nije-javna', t('mreza.admin.tekst.gone')));
    if (cilj) {
      var otvori = el('a', 'cta-button secondary mreza-otvori', t('mreza.admin.tekst.open'));
      otvori.href = '/#/zajednica/' + encodeURIComponent(p.predmet) + '/' + cilj;
      otvori.target = '_blank';
      otvori.rel = 'noopener';
      radnje.appendChild(otvori);
    }

    function rijesi(odluka, razlog, opts, poruka) {
      radnja(li, opts, 'admin_rijesi_tekst', { p_vrsta: p.vrsta, p_id: p.id, p_odluka: odluka, p_razlog: razlog }, function (d) {
        javi(uvrsti(poruka, { n: (d && d.prijava) || 0 }));
      }, ucitajTekst, nestalo(li, 'mreza.admin.tekst.errGone', ucitajTekst));
    }
    radnje.appendChild(gumb('primary mreza-ukloni', t('mreza.admin.remove'), function () {
      var r = obraz.value.trim();
      if (r.length < 10 || r.length > 500) { javi(t('mreza.admin.errRazlog')); obraz.focus(); return; }
      rijesi('ukloni', r, {
        message: uvrsti(povucena ? 'mreza.admin.tekst.confirmRemoveWithdrawn' : 'mreza.admin.tekst.confirmRemove', { v: vrsta }),
        confirmText: t('mreza.admin.remove'), danger: true
      }, 'mreza.admin.removed');
    }));
    radnje.appendChild(gumb('secondary mreza-ostavi', t('mreza.admin.keep'), function () {
      rijesi('ostavi', obraz.value.trim() || null,
        { message: uvrsti('mreza.admin.tekst.confirmKeep', { v: vrsta }), confirmText: t('mreza.admin.keep') }, 'mreza.admin.kept');
    }));
    tijelo.appendChild(radnje);

    if (p.autor) zabrana(li, tijelo, radnje, p.autor, ucitajTekst);
    return li;
  }

  /** Ime i opis, svaki u svom retku; prazno se kaže riječima. */
  function imeOpis(cls, natpis, x) {
    x = x || {};
    var d = el('div', 'admin-card-a ' + cls);
    d.appendChild(el('strong', null, t(natpis)));
    [['mreza.admin.profil.name', x.ime], ['mreza.admin.profil.bio', x.opis]].forEach(function (r) {
      d.appendChild(el('div', 'mreza-prijt-tekst', uvrsti(r[0], { x: r[1] || t('mreza.admin.profil.none') })));
    });
    return d;
  }

  /** Redak prijavljenog imena i opisa (`admin_prijave_profila`, supabase/m7b-prijava-profila.sql). */
  function redakProfila(p) {
    var li = el('li', 'admin-card');
    var tijelo = el('div', 'admin-card-body');
    li.appendChild(tijelo);
    var tko = p.autor ? '@' + p.autor : t('mreza.admin.noName');
    tijelo.appendChild(el('div', 'admin-card-q', tko));
    tijelo.appendChild(el('div', 'admin-card-a mreza-prijp-meta', uvrsti('mreza.admin.profil.meta', { n: Number(p.prijava) || 0, d: datum(p.prva) })));
    tijelo.appendChild(el('div', 'admin-card-a', uvrsti('mreza.admin.reasons', {
      r: (Array.isArray(p.razlozi) ? p.razlozi : []).map(function (r) { return RAZLOG.hasOwnProperty(r) ? t(RAZLOG[r]) : r; }).join(', ')
    })));
    (Array.isArray(p.napomene) ? p.napomene : []).forEach(function (n) {
      tijelo.appendChild(el('div', 'admin-card-a mreza-napomena', '– ' + n));
    });
    // „Ukloni" briše ono što piše SADA, pa se to vidi čim se razlikuje od prijavljenog.
    var bilo = p.prijavljeno || {};
    tijelo.appendChild(imeOpis('mreza-prijp-bilo', 'mreza.admin.profil.reported', bilo));
    if ((bilo.ime || null) !== (p.ime || null) || (bilo.opis || null) !== (p.opis || null)) {
      tijelo.appendChild(imeOpis('mreza-prijp-sada', 'mreza.admin.profil.now', p));
    }

    var obraz = el('textarea');
    obraz.rows = 2;
    obraz.maxLength = 500;
    var obrazPolje = el('div', 'admin-pickers');
    obrazPolje.appendChild(polje(t('mreza.admin.reason'), obraz));
    tijelo.appendChild(obrazPolje);

    var radnje = el('div', 'admin-pickers');
    if (p.autor && p.javan) {
      var otvori = el('a', 'cta-button secondary mreza-otvori', t('mreza.admin.profil.open'));
      otvori.href = '/#/u/' + encodeURIComponent(p.autor);
      otvori.target = '_blank';
      otvori.rel = 'noopener';
      radnje.appendChild(otvori);
    } else {
      tijelo.appendChild(el('div', 'admin-card-a mreza-nije-javna', t('mreza.admin.profil.gone')));
    }
    function rijesi(odluka, razlog, opts, poruka) {
      radnja(li, opts, 'admin_rijesi_profil', { p_prijava: p.id, p_odluka: odluka, p_razlog: razlog, p_vidio: { ime: p.ime || null, opis: p.opis || null } }, function (d) {
        javi(uvrsti(poruka, { n: (d && d.prijava) || 0 }));
      }, ucitajProfile, function (e) {
        if (String((e && e.message) || '').indexOf('profil_promijenjen') !== 0) return nestaloProfil(e);
        javi(t('mreza.admin.profil.errChanged'));
        ucitajProfile();                         // odluka vrijedi samo za tekst koji je bio na ekranu
        return true;
      });
    }
    var nestaloProfil = nestalo(li, 'mreza.admin.profil.errGone', ucitajProfile);
    radnje.appendChild(gumb('primary mreza-ukloni', t('mreza.admin.remove'), function () {
      var r = obraz.value.trim();
      if (r.length < 10 || r.length > 500) { javi(t('mreza.admin.errRazlog')); obraz.focus(); return; }
      rijesi('ukloni', r, { message: uvrsti('mreza.admin.profil.confirmRemove', { a: tko }), confirmText: t('mreza.admin.remove'), danger: true }, 'mreza.admin.removed');
    }));
    radnje.appendChild(gumb('secondary mreza-ostavi', t('mreza.admin.keep'), function () {
      rijesi('ostavi', obraz.value.trim() || null, { message: uvrsti('mreza.admin.profil.confirmKeep', { a: tko }), confirmText: t('mreza.admin.keep') }, 'mreza.admin.kept');
    }));
    tijelo.appendChild(radnje);
    if (p.autor) zabrana(li, tijelo, radnje, p.autor, ucitajProfile);
    return li;
  }

  function zabrana(li, tijelo, radnje, autor, osvjezi) {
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
      zabrani(li, autor, dani, razlog, osvjezi);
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
      zabrani(okvir, a, dani, razlog, function () {
        // Obrazac se ne crta iznova: isprazni ga i otključaj sam (`radnja` otključava samo pri padu).
        okvir.reset();
        salji.disabled = false;
        ucitajObjave();
        ucitajTekst();
        ucitajProfile();
      });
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
  function zabrani(red, autor, dani, razlog, osvjezi) {
    var n = dani.value.trim() === '' ? NaN : Number(dani.value);
    var r = razlog.value.trim();
    if (!Number.isInteger(n) || n < 0 || n > 365) { javi(t('mreza.admin.errDani')); dani.focus(); return; }
    if (r.length < 10 || r.length > 500) { javi(t('mreza.admin.errRazlog')); razlog.focus(); return; }
    radnja(red, {
      message: uvrsti(n === 0 ? 'mreza.admin.confirmUnban' : 'mreza.admin.confirmBan', { a: autor, n: n }),
      confirmText: t('mreza.admin.banApply'), danger: n > 0
    }, 'admin_zabrani_objave', { p_handle: autor, p_dana: n, p_razlog: r }, function () {
      javi(t(n === 0 ? 'mreza.admin.unbanned' : 'mreza.admin.banned'));
    }, osvjezi);
  }

  /** Jedan popis: RPC → redci, „prazno" ili greška s ponovnim pokušajem. Klase stanja su po popisu. */
  function ucitajPopis(stanje, o) {
    if (!stanje.okvir) return;
    var okvir = stanje.okvir;
    var moj = ++stanje.zahtjev;
    function isprazni() {
      okvir.textContent = '';
      if (o.naslov) okvir.appendChild(el('h3', 'admin-card-q', t(o.naslov)));
    }
    if (!o.tih && !okvir.querySelector('.profile-meta, ul')) {
      isprazni();
      okvir.appendChild(el('p', 'profile-meta', t('mreza.admin.loading')));
    }
    rpc(o.rpc).then(function (popis) {
      if (moj !== stanje.zahtjev) return;
      isprazni();
      if (!Array.isArray(popis) || !popis.length) {
        if (o.tih) { okvir.textContent = ''; return; }
        okvir.appendChild(el('p', 'profile-meta ' + o.prazno, t(o.praznoTekst)));
        return;
      }
      var ul = el('ul', 'admin-card-list');
      popis.forEach(function (p) { ul.appendChild(o.redak(p)); });   // poredak (po broju prijava) daje baza
      okvir.appendChild(ul);
    }, function (e) {
      if (moj !== stanje.zahtjev) return;
      isprazni();
      okvir.appendChild(el('p', 'profile-meta ' + o.greska,
        t(kljucGreske(e) === 'mreza.admin.errZabranjeno' ? 'mreza.admin.errZabranjeno' : o.padTekst)));
      okvir.appendChild(gumb('secondary ' + o.ponovi, t('mreza.admin.retry'), function () { ucitajPopis(stanje, o); }));
    });
  }

  function ucitajObjave() {
    ucitajPopis(OBJAVE, {
      rpc: 'admin_prijave', redak: redak, prazno: 'mreza-prazno', praznoTekst: 'mreza.admin.empty',
      greska: 'mreza-greska', padTekst: 'mreza.admin.loadFail', ponovi: 'mreza-ponovi'
    });
  }

  function ucitajTekst() {
    ucitajPopis(TEKST, {
      naslov: 'mreza.admin.tekst.title', rpc: 'admin_prijave_teksta', redak: redakTeksta,
      prazno: 'mreza-prijt-prazno', praznoTekst: 'mreza.admin.tekst.empty',
      greska: 'mreza-prijt-greska', padTekst: 'mreza.admin.tekst.loadFail', ponovi: 'mreza-prijt-ponovi'
    });
  }

  /** `tih`: prazan popis se ne crta; inače gura prvu kontrolu ispod ruba na 320 px (phone.authed ④). */
  function ucitajProfile() {
    ucitajPopis(PROFILI, {
      naslov: 'mreza.admin.profil.title', rpc: 'admin_prijave_profila', redak: redakProfila,
      tih: true,
      greska: 'mreza-prijp-greska', padTekst: 'mreza.admin.profil.loadFail', ponovi: 'mreza-prijp-ponovi'
    });
  }

  // Prekidač cijele mreže (`supabase/m8-prekidac.sql`). Stoji zadnji: rijetko treba, a red prijava stalno.
  var STANJA = { radi: 'mreza.admin.sw.on', citanje: 'mreza.admin.sw.read', zatvoreno: 'mreza.admin.sw.closed' };
  function prekidac(okvir) {
    var naslov = el('h3', 'admin-card-q', t('mreza.admin.sw.title'));
    okvir.textContent = '';
    okvir.appendChild(naslov);
    rpc('admin_mreza_prekidac', {}).then(function (d) {
      var sada = d && d.stanje;
      var izbor = el('select');
      Object.keys(STANJA).forEach(function (k) {
        var o = el('option', null, t(STANJA[k]));
        o.value = k;
        izbor.appendChild(o);
      });
      izbor.value = sada;
      var red = el('div', 'admin-pickers');
      red.appendChild(polje(t('mreza.admin.sw.label'), izbor));
      red.appendChild(gumb('secondary mreza-prekidac-primijeni', t('mreza.admin.banApply'), function () {
        var novo = izbor.value;
        if (novo === sada) return;
        radnja(red, {
          message: uvrsti('mreza.admin.sw.confirm', { s: t(STANJA[novo]) }), confirmText: t('mreza.admin.banApply'), danger: novo !== 'radi'
        }, 'admin_mreza_prekidac', { p_stanje: novo }, function () { javi(t('mreza.admin.sw.saved')); }, function () { prekidac(okvir); });
      }));
      okvir.appendChild(red);
    }, function (e) {
      okvir.appendChild(el('p', 'profile-meta', t(kljucGreske(e))));
      okvir.appendChild(gumb('secondary', t('mreza.admin.retry'), function () { prekidac(okvir); }));
    });
  }

  function nacrtaj(element) {
    if (!element) return;
    host = element;
    host.textContent = '';
    var k = el('div', 'profile-card profile-card--wide mreza-admin');
    k.appendChild(el('h2', 'profile-card-title', t('mreza.admin.title')));
    OBJAVE.okvir = el('div', 'mreza-prijave-objava');
    TEKST.okvir = el('div', 'mreza-prijt');
    PROFILI.okvir = el('div', 'mreza-prijp');
    k.appendChild(OBJAVE.okvir);
    k.appendChild(TEKST.okvir);
    k.appendChild(PROFILI.okvir);
    k.appendChild(zabranaPoNadimku());
    var sklopka = el('div', 'mreza-prekidac');
    k.appendChild(sklopka);
    host.appendChild(k);
    ucitajObjave();
    ucitajTekst();
    ucitajProfile();
    prekidac(sklopka);
  }

  window.SokratMrezaAdmin = { nacrtaj: nacrtaj };
})();
