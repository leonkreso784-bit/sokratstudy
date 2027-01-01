// ===== SOKRAT STUDY — MREŽA M7: zvono i broj novih obavijesti (paket `obavijesti`, stiže s prijavom) =====
//
// Čita `obavijesti_broj` (`supabase/m7-obavijesti.sql`): pri prijavi, pri povratku na karticu i pri promjeni
// rute, najviše jednom u 60 s; blokiranje pita odmah. Bez intervala. Greška = tiho, zadnja brojka ostaje.
// Popis i „viđeno" crta `js/mreza-obavijesti.js`; pročitano u niti javlja `js/mreza-komentari.js`.

(function () {
  'use strict';

  var RAZMAK = 60000;
  var uid = null, novih = 0, zadnji = -Infinity, redni = 0;   // `redni` odbacuje svaki zakašnjeli odgovor

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  function oblik(n) {
    if (n % 10 === 1 && n % 100 !== 11) return 'one';
    return n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'few' : 'other';
  }

  function nacrtaj() {
    var b = document.getElementById('topbarBell');
    if (!b) return;
    b.hidden = !uid;
    var o = b.querySelector('.topbar-bell__broj');
    o.hidden = !novih;
    o.textContent = novih > 99 ? '99+' : (novih ? String(novih) : '');
    var ime = t('obav.title');
    if (novih) ime += ', ' + (novih > 99 ? t('obav.new.max') : t('obav.new.' + oblik(novih)).replace('{n}', novih));
    b.setAttribute('aria-label', ime);
    b.title = ime;
  }

  function uzmi(n) {
    novih = Math.max(0, Math.floor(Number(n)) || 0);
    nacrtaj();
    document.dispatchEvent(new Event('sokrat:obavijesti-broj'));   // `mreza-komentari.js` čeka da ih ima
  }

  /** Broj iz odgovora `obavijesti_vidjene`; vrijedi samo ako je račun i dalje isti. */
  function postavi(n, za) {
    if (!uid || za !== uid) return;
    redni++;
    uzmi(n);
  }

  function provjeri(odmah) {
    // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime (CLAUDE.md).
    var c = typeof SokratAuth !== 'undefined' && SokratAuth.getClient();
    if (!uid || !c) return;
    var sad = Date.now();
    if (!odmah && sad - zadnji < RAZMAK) return;
    zadnji = sad;
    var r = ++redni;
    Promise.resolve(c.rpc('obavijesti_broj')).then(function (o) {
      if (r === redni && o && !o.error && o.data) uzmi(o.data.novih);
    }).catch(function () { /* tiho */ });
  }

  function naKorisnika(korisnik) {
    var id = (korisnik && korisnik.id) || null;
    if (id === uid) return;   // osvježenje tokena, ponovljeni SIGNED_IN
    uid = id;
    redni++;
    zadnji = -Infinity;
    uzmi(0);
    if (!uid) return;
    provjeri();
    if (window.SokratObavijestiStranica) window.SokratObavijestiStranica.prijava();
  }

  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') provjeri(); });
  document.addEventListener('sokrat:mreza-odnos', function (e) { if (e.detail && e.detail.blok) provjeri(true); });
  document.addEventListener('sokrat:lang', nacrtaj);

  /** Popis nema novih, a zvono ima broj → pitaj odmah. */
  function uskladi() { if (novih) provjeri(true); }

  /** Broj neviđenih tog računa; 0 i dok se ne zna. */
  function broj(za) { return uid && za === uid ? novih : 0; }

  window.SokratObavijesti = { provjeri: provjeri, postavi: postavi, uskladi: uskladi, broj: broj };

  if (typeof SokratAuth !== 'undefined') {
    SokratAuth.onChange(naKorisnika);
    naKorisnika(SokratAuth.getUser());   // događaj koji je dovukao paket već je prošao
  }
})();
