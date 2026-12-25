// ===== SOKRAT STUDY — MREŽA M5: što pratim i koga blokiram (kartica na `#profile-page`) =====
//
// Paket `profile`, uz `mreza-vidljivost.js`; ne ovisi o `js/mreza.js`. Čita `moje_pracenje`, a mijenja
// kroz `prati_predmet` · `prati_osobu` · `blokiraj` (`supabase/m5-pracenje.sql`).
//
// ⚠️ Sve iz podataka ide ISKLJUČIVO kroz `textContent`.

(function () {
  'use strict';

  var zadnje = null;   // stanje po računu: profil se precrtava na svaki USER_UPDATED
  var seq = 0;

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime (CLAUDE.md).
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }
  function uid() { var u = (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null; return u ? u.id : null; }
  function rpc(ime, args) {
    var c = klijent();
    if (!c) return Promise.reject(new Error('bez_klijenta'));
    return Promise.resolve(c.rpc(ime, args)).then(function (r) {
      if (!r || r.error) throw (r && r.error) || new Error('bez_odgovora');
      return r.data;
    });
  }
  /** Živo je samo ono stanje koje pripada prijavljenom računu i kartici koja je još na ekranu. */
  function zivo(s) { return s === zadnje && s.uid === uid() && s.box && s.box.isConnected; }

  function gumb(cls, tekst, klik) {
    var b = el('button', 'cta-button secondary ' + cls, tekst);
    b.type = 'button';
    b.addEventListener('click', klik);
    return b;
  }
  function veza(stranica, put, tekst) {
    var a = el('a', 'mreza-pratim__ime', tekst);
    a.href = routeFor(stranica, put);
    a.addEventListener('click', function (e) { e.preventDefault(); navigateTo(stranica, put); });
    return a;
  }

  function ucitaj(s) {
    var moj = ++seq;
    s.greska = false;
    rpc('moje_pracenje').then(function (d) {
      if (moj !== seq || s !== zadnje) return;
      s.data = {
        predmeti: (d && Array.isArray(d.predmeti)) ? d.predmeti : [],
        osobe: (d && Array.isArray(d.osobe)) ? d.osobe : [],
        blokirani: (d && Array.isArray(d.blokirani)) ? d.blokirani : []
      };
    }, function (e) {
      // baza bez M5 (funkcija ne postoji) → kartica ostaje skrivena
      if (moj !== seq || s !== zadnje) return;
      s.greska = !(e && e.code === 'PGRST202');
    }).then(function () { if (moj === seq && zivo(s)) crtaj(s); });
  }

  /** Makni red tek kad baza potvrdi; dok traje, drugi dodir ne šalje ništa. */
  function makni(s, kljuc, ime, args, blok, ukloni) {
    if (s.zauzet[kljuc]) return;
    s.zauzet[kljuc] = true;
    s.poruka = null;
    crtaj(s);
    rpc(ime, args).then(function () {
      if (s !== zadnje || s.uid !== uid()) return;
      ukloni(s.data);
      document.dispatchEvent(new CustomEvent('sokrat:mreza-odnos', { detail: { blok: blok } }));
    }, function (e) {
      if (s === zadnje) s.poruka = (e && e.code === '53400') ? 'mreza.prati.cekaj' : 'materials.errGeneric';
    }).then(function () {
      delete s.zauzet[kljuc];
      if (zivo(s)) crtaj(s);
    });
  }

  function redak(s, popis, kljuc, ime, napomena, tekstGumba, klik) {
    var li = el('li', 'mreza-pratim__red');
    var lijevo = el('div', 'mreza-pratim__tko');
    lijevo.appendChild(ime);
    if (napomena) lijevo.appendChild(el('p', 'profile-meta', napomena));
    li.appendChild(lijevo);
    var b = gumb('mreza-pratim__gumb', t(tekstGumba), klik);
    b.setAttribute('data-red', kljuc);
    b.setAttribute('aria-label', t(tekstGumba) + ': ' + ime.textContent);
    if (s.zauzet[kljuc]) b.setAttribute('aria-disabled', 'true');
    li.appendChild(b);
    popis.appendChild(li);
  }

  function crtaj(s) {
    var box = s.box;
    var a = document.activeElement;
    var fokus = a && box.contains(a) ? a.getAttribute('data-red') : null;
    box.textContent = '';
    box.hidden = !s.data && !s.greska;
    if (box.hidden) return;
    box.appendChild(el('h3', 'profile-card-title', t('mreza.prati.naslov')));
    if (!s.data) {
      var g = el('p', 'profile-meta', t('mreza.errLoad'));
      g.setAttribute('role', 'status');
      box.appendChild(g);
      box.appendChild(gumb('mreza-pratim__ponovi', t('mreza.retry'), function () { ucitaj(s); }));
      return;
    }
    var d = s.data;
    if (!d.predmeti.length && !d.osobe.length) box.appendChild(el('p', 'profile-meta mreza-pratim__prazno', t('mreza.prati.nista')));
    else {
      var ul = el('ul', 'mreza-pratim');
      d.predmeti.forEach(function (id) {
        var p = typeof SokratCatalog !== 'undefined' ? SokratCatalog.getSubject(id) : null;
        redak(s, ul, 'p:' + id, p ? veza('zajednica', { predmet: id }, p.name) : el('span', 'mreza-pratim__ime', id), '', 'mreza.prati.prekini', function () {
          makni(s, 'p:' + id, 'prati_predmet', { p_subject: id, p_prati: false }, false, function (x) {
            x.predmeti = x.predmeti.filter(function (y) { return y !== id; });
          });
        });
      });
      d.osobe.forEach(function (o) {
        var n = String(o.nadimak);
        redak(s, ul, 'o:' + n, veza('korisnik', { nadimak: n }, '@' + n), o.privatan ? t('mreza.prati.privatan') : '', 'mreza.prati.prekini', function () {
          makni(s, 'o:' + n, 'prati_osobu', { p_handle: n, p_prati: false }, false, function (x) {
            x.osobe = x.osobe.filter(function (y) { return y.nadimak !== o.nadimak; });
          });
        });
      });
      box.appendChild(ul);
    }
    if (d.blokirani.length) {
      box.appendChild(el('h4', 'mreza-pratim__naslov', t('mreza.prati.blokirani')));
      var bl = el('ul', 'mreza-pratim mreza-pratim--blok');
      d.blokirani.forEach(function (ime) {
        var n = String(ime);
        redak(s, bl, 'b:' + n, veza('korisnik', { nadimak: n }, '@' + n), '', 'mreza.prati.odblok', function () {
          makni(s, 'b:' + n, 'blokiraj', { p_handle: n, p_blokiraj: false }, true, function (x) {
            x.blokirani = x.blokirani.filter(function (y) { return y !== ime; });
          });
        });
      });
      box.appendChild(bl);
    }
    if (s.poruka) {
      var p = el('p', 'profile-meta mreza-pratim__greska', t(s.poruka));
      p.setAttribute('role', 'alert');
      box.appendChild(p);
    }
    if (fokus) {
      var n = box.querySelector('[data-red="' + fokus + '"]');
      if (n) n.focus({ preventScroll: true });
    }
  }

  function mount(box, korisnikId) {
    if (!box) return;
    if (!zadnje || zadnje.uid !== korisnikId) zadnje = { uid: korisnikId, data: null, greska: false, poruka: null, zauzet: {}, box: null };
    zadnje.box = box;
    crtaj(zadnje);
    ucitaj(zadnje);
  }

  document.addEventListener('sokrat:lang', function () { if (zadnje && zivo(zadnje)) crtaj(zadnje); });

  window.SokratPopisPracenja = { mount: mount };
})();
