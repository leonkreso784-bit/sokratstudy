// ===== SOKRAT STUDY — MREŽA M2 2/5: prijava objave (plan/MREZA.md §4) =====
//
// Dijalog nad `<sokrat-modal>` s postojećim klasama prijavnog prozora. Jedini poziv je RPC
// `prijavi_objavu` (samo prijavljeni; brane — razlog, 300 znakova, 20 u 24 h, vlastita objava —
// drži baza). Gost ide na postojeću prijavu u aplikaciju.
//
// ⚠️ Sav tekst ide kroz `textContent`.

(function () {
  'use strict';

  var RAZLOZI = [
    ['autorska_prava', 'mreza.prijava.razlog.autorska'],
    ['netocno', 'mreza.prijava.razlog.netocno'],
    ['spam', 'mreza.prijava.razlog.spam'],
    ['uvredljivo', 'mreza.prijava.razlog.uvredljivo'],
    ['ostalo', 'mreza.prijava.razlog.ostalo']
  ];
  // kod greške = dio poruke prije dvotočke
  var GRESKE = {
    prijava_razlog: 'mreza.prijava.errRazlog',
    prijava_napomena: 'mreza.prijava.errNapomena',
    prijava_vlastita: 'mreza.prijava.errVlastita',
    prijava_limit: 'mreza.prijava.errLimit',
    objava_nema: 'mreza.noPost',
    auth_required: 'mreza.prijava.errPrijava'
  };

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };

  function kljucGreske(e) {
    var kod = String((e && e.message) || '').split(':')[0].trim();
    return GRESKE.hasOwnProperty(kod) ? GRESKE[kod] : 'mreza.prijava.errOpce';
  }

  // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime (CLAUDE.md).
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }
  function prijavljen() { return !!(typeof SokratAuth !== 'undefined' && SokratAuth.getUser && SokratAuth.getUser()); }

  function posalji(args) {
    var c = klijent();
    if (!c) return Promise.reject(new Error('bez_klijenta'));
    var upit = Promise.resolve(c.rpc('prijavi_objavu', args)).then(function (res) {
      if (res && res.error) throw res.error;
      return res ? res.data : null;
    });
    var rok = new Promise(function (_, ne) { setTimeout(function () { ne(new Error('rok')); }, 10000); });
    return Promise.race([upit, rok]);
  }

  function prozor() {
    var m = document.getElementById('prijavaModal');
    if (m) return m;
    m = document.createElement('sokrat-modal');
    m.id = 'prijavaModal';
    m.className = 'auth-modal';
    m.setAttribute('aria-labelledby', 'prijavaNaslov');
    document.body.appendChild(m);
    return m;
  }

  /** Obrazac se gradi pri SVAKOM otvaranju (druga objava, drugi jezik). */
  function crtaj(m, id) {
    m.textContent = '';
    var kartica = el('div', 'auth-modal__card');
    var x = el('button', 'auth-modal__close', '×');
    x.type = 'button';
    x.setAttribute('aria-label', t('mreza.prijava.close'));
    x.addEventListener('click', function () { m.close(); });
    kartica.appendChild(x);
    var h = el('h3', 'auth-modal__title', t('mreza.prijava.title'));
    h.id = 'prijavaNaslov';
    kartica.appendChild(h);

    var forma = el('form', 'auth-modal__form');
    forma.noValidate = true;
    var izbor = el('select', 'auth-modal__input');
    izbor.id = 'prijavaRazlog';
    izbor.setAttribute('aria-label', t('mreza.prijava.reason'));
    var prazno = el('option', null, t('mreza.prijava.choose'));
    prazno.value = '';
    izbor.appendChild(prazno);
    RAZLOZI.forEach(function (r) {
      var o = el('option', null, t(r[1]));
      o.value = r[0];
      izbor.appendChild(o);
    });
    var napomena = el('textarea', 'auth-modal__input');
    napomena.id = 'prijavaNapomena';
    napomena.rows = 3;
    napomena.maxLength = 300;
    napomena.setAttribute('aria-label', t('mreza.prijava.note'));
    napomena.placeholder = t('mreza.prijava.note');
    var salji = el('button', 'cta-button primary auth-modal__submit', t('mreza.prijava.send'));
    salji.type = 'submit';
    forma.appendChild(izbor);
    forma.appendChild(napomena);
    forma.appendChild(salji);
    kartica.appendChild(forma);

    var stanje = el('p', 'auth-modal__status');
    stanje.setAttribute('role', 'status');
    stanje.hidden = true;
    kartica.appendChild(stanje);
    function javi(kljuc, greska) {
      stanje.textContent = t(kljuc);
      stanje.classList.toggle('is-error', !!greska);
      stanje.hidden = false;
    }

    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      if (salji.disabled) return;
      if (!izbor.value) { javi('mreza.prijava.errRazlog', true); return; }
      salji.disabled = true;
      stanje.hidden = true;
      posalji({ p_id: id, p_razlog: izbor.value, p_napomena: napomena.value.trim() || null }).then(function (d) {
        forma.hidden = true;
        if (!(d && d.nova === false)) {
          try { if (window.SokratMetrika) window.SokratMetrika.dogadaj('mreza_prijava', { razlog: izbor.value }); } catch (e2) { /* mjerenje nikad ne smeta */ }
        }
        javi(d && d.nova === false ? 'mreza.prijava.already' : 'mreza.prijava.sent', false);
        x.focus();
      }, function (err) {
        salji.disabled = false;
        javi(kljucGreske(err), true);
      });
    });
    m.appendChild(kartica);
  }

  function otvori(id) {
    if (!prijavljen()) {
      if (typeof SokratAuth !== 'undefined' && SokratAuth.openModal) SokratAuth.openModal();
      return;
    }
    var m = prozor();
    crtaj(m, id);
    m.open();
  }

  // „Natrag" preglednika s otvorenim dijalogom ne smije ga ostaviti nad drugom stranicom.
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('hashchange', function () {
      var m = document.getElementById('prijavaModal');
      if (m && m.close) m.close();
    });
  }

  window.SokratMrezaPrijava = { otvori: otvori, _: { kljucGreske: kljucGreske, RAZLOZI: RAZLOZI } };
})();
