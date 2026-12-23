// ===== SOKRAT STUDY — MREŽA M2: „Ukloni objavu" na stranici objave, za administratora (plan/MREZA.md §4) =====
//
// Zahtjev e-mailom (pravila zajednice §9) pogađa i objavu koju NITKO nije prijavio, a red prijava nju ne nosi.
// Paket `mreza-admin`: stiže samo prijavljenom koji gleda objavu. Prava provjera je u bazi (`is_admin()` unutar
// `admin_rijesi_prijave`); gumb je samo UX.
//
// ⚠️ Naslov je tekst nepoznatog korisnika → samo `textContent` (potvrda ga isto tako ispisuje).

(function () {
  'use strict';

  var GRESKE = { zabranjeno: 'mreza.admin.errZabranjeno', razlog_obavezan: 'mreza.admin.errRazlog', objava_nema: 'mreza.admin.errObjava' };
  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  function javi(tekst) { if (typeof window.showToast === 'function') window.showToast(tekst); }
  // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime (CLAUDE.md).
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }

  function ukloni(o, razlog) {
    var c = klijent();
    if (!c) return Promise.reject(new Error('bez_klijenta'));
    return Promise.resolve(c.rpc('admin_rijesi_prijave', { p_objava: o.id, p_odluka: 'ukloni', p_razlog: razlog })).then(function (res) {
      if (res && res.error) throw res.error;
      // Javne slike uklonjene objave briše Edge funkcija; ne čeka se (nema navigacije), a raspored pokriva pad.
      try { c.functions.invoke('objava-slike', { method: 'POST', body: { akcija: 'pocisti' } }).catch(function () {}); } catch (e) { /* isto */ }
    });
  }

  function nacrtaj(main, o, poslije) {
    var okvir = el('div', 'mreza-ukloni-okvir admin-only');
    var gumbi = el('div', 'mreza-gumbi');
    var otvori = el('button', 'cta-button secondary mreza-ukloni-otvori', t('mreza.ukloni.gumb'));
    otvori.type = 'button';
    otvori.setAttribute('aria-expanded', 'false');
    var forma = el('div');
    forma.hidden = true;
    var natpis = el('label', 'admin-field');
    natpis.appendChild(el('span', null, t('mreza.admin.reason')));
    var obraz = el('textarea', 'auth-modal__input');
    obraz.rows = 3;
    obraz.maxLength = 500;
    natpis.appendChild(obraz);
    forma.appendChild(natpis);
    var salji = el('button', 'cta-button primary mreza-ukloni-potvrdi', t('mreza.admin.remove'));
    salji.type = 'button';
    forma.appendChild(salji);
    otvori.addEventListener('click', function () {
      forma.hidden = !forma.hidden;
      otvori.setAttribute('aria-expanded', String(!forma.hidden));
      if (!forma.hidden) obraz.focus();
    });
    salji.addEventListener('click', function () {
      var razlog = obraz.value.trim();
      if (razlog.length < 10 || razlog.length > 500) { javi(t('mreza.admin.errRazlog')); obraz.focus(); return; }
      salji.disabled = true;
      window.askConfirm({
        title: t('mreza.ukloni.gumb'),
        message: t('mreza.ukloni.potvrda').replace('{t}', function () { return o.naslov; }),
        confirmText: t('mreza.admin.remove'),
        danger: true
      }).then(function (da) {
        if (!da) { salji.disabled = false; return; }
        return ukloni(o, razlog).then(function () {
          javi(t('mreza.ukloni.gotovo'));
          poslije();
        }, function (e) {
          salji.disabled = false;
          var kod = String((e && e.message) || '').split(':')[0].trim();
          javi(t(GRESKE.hasOwnProperty(kod) ? GRESKE[kod] : 'mreza.admin.errOpce'));
        });
      });
    });
    gumbi.appendChild(otvori);
    okvir.appendChild(gumbi);
    okvir.appendChild(forma);
    main.appendChild(okvir);
  }

  /** Doda gumb samo ako `is_admin()` potvrdi (postojeći `SokratAdmin`, js/admin-reveal.js). */
  function dodaj(main, o, poslije) {
    if (!window.SokratAdmin) return Promise.resolve();
    return window.SokratAdmin.refresh().then(function (jest) {
      if (jest && main.isConnected && !main.querySelector('.mreza-ukloni-okvir')) nacrtaj(main, o, poslije);
    });
  }

  window.SokratMrezaUkloni = { dodaj: dodaj };
})();
