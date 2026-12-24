// ===== SOKRAT STUDY — MREŽA M3: „Iz zajednice · @nadimak" na kopiji (polica i zaglavlje materijala) =====
//
// Izvor kopije živi na čvoru (supabase/m3-korisnost.sql); čita ga RPC `materijal_izvor` (samo vlastiti,
// samo kopije). Dok objava nije živa, `objava`/`autor` su null → ostaje samo „Iz zajednice".
// Jedan poziv po učitavanju police; greška (i stari backend bez RPC-a) = tiho ništa.
// `jeKopija`/`provjeri` čita `mreza-objavi.js`: kopija se ne nudi za objavu (baza je ionako odbija).
//
// ⚠️ Nadimak ide ISKLJUČIVO kroz `textContent`.

(function (window) {
  'use strict';

  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var poCvoru = Object.create(null);   // node → {objava, predmet, autor}
  var poznato = Object.create(null);   // node → je li kopija; čvor to ne mijenja, pa vrijedi do kraja stranice
  var polica = null;                   // zadnji `#myMaterials`
  var zaglavljeNode = null;
  var uTijeku = null;                  // {kljuc, p}: dva istodobna crtanja police = jedan poziv
  var vlasnik = null;                  // čije je sve gore; drugi račun ne vidi ništa od toga

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }

  function uid() {
    var u = (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null;
    return u ? (u.id || '') : null;
  }
  /** Bez vlastitog slušača prijave: svaki ulaz najprije provjeri je li to još isti račun. */
  function uskladi() {
    var id = uid();
    if (id === vlasnik) return id;
    vlasnik = id;
    poCvoru = Object.create(null);
    poznato = Object.create(null);
    uTijeku = null;
    return id;
  }

  /** Redci kopija među `ids`, ili `null` kad se ne zna (pad, stari backend, rok). */
  function citaj(ids) {
    if (!ids.length) return Promise.resolve([]);
    var c = klijent();
    if (!c) return Promise.resolve(null);
    var trazeni = ids.slice(0, 2000);
    var tko = uskladi();
    var upit = Promise.resolve(c.rpc('materijal_izvor', { p_nodes: trazeni })).then(function (r) {
      if (!r || r.error || uid() !== tko) return null;   // odgovor prethodnog računa se odbacuje
      uskladi();
      var d = Array.isArray(r.data) ? r.data : [];
      trazeni.forEach(function (id) { poznato[id] = false; });
      d.forEach(function (x) { poznato[x.node] = true; });
      return d;
    }, function () { return null; });
    var rok = new Promise(function (ok) { setTimeout(function () { ok(null); }, 10000); });
    return Promise.race([upit, rok]);
  }

  /** `true` / `false` / `undefined` (još se ne zna), bez mreže. */
  function jeKopija(node) { uskladi(); return poznato[node]; }
  /** Kao `jeKopija`, ali pita bazu ako se ne zna. Nepoznato i poslije toga = `false` (baza presuđuje). */
  function provjeri(node) {
    uskladi();
    if (poznato[node] !== undefined) return Promise.resolve(poznato[node]);
    return citaj([node]).then(function () { return poznato[node] === true; });
  }

  function oznaka(x) {
    var ziva = UUID.test(x.objava || '') && !!x.predmet;
    var e = document.createElement(ziva ? 'a' : 'span');
    e.className = 'mreza-izvor';
    if (ziva) e.href = '#/zajednica/' + encodeURIComponent(x.predmet) + '/' + encodeURIComponent(x.objava);
    e.textContent = t('mreza.izvor.oznaka') + (ziva && x.autor ? ' · @' + x.autor : '');
    return e;
  }

  /** Polica poslije svakog crtanja (bez mreže). */
  function ukrasi(el) {
    uskladi();
    polica = el;
    el.querySelectorAll('.mm-row .mreza-izvor').forEach(function (e) { e.remove(); });
    el.querySelectorAll('.mm-row--study[data-mm-id]').forEach(function (li) {
      var x = poCvoru[li.getAttribute('data-mm-id')];
      if (!x) return;
      li.classList.add('mm-row--izvor');
      li.appendChild(oznaka(x));
    });
  }

  /** Polica poslije UČITAVANJA stabla: jedan poziv za sve materijale. */
  function ucitaj(rows) {
    var ids = (rows || []).filter(function (r) { return r.kind === 'study' && !r.deleted_at; }).map(function (r) { return r.id; });
    uskladi();
    var kljuc = ids.slice().sort().join();
    if (uTijeku && uTijeku.kljuc === kljuc) return uTijeku.p;
    var p = citaj(ids).then(function (d) {
      if (uTijeku && uTijeku.p === p) uTijeku = null;
      if (!d) return;
      poCvoru = Object.create(null);
      d.forEach(function (x) { poCvoru[x.node] = x; });
      if (!polica || !polica.isConnected) return;
      ukrasi(polica);
      if (window.SokratObjave) window.SokratObjave.ukrasi(polica);   // kopiji makni „Objavi u zajednicu"
    });
    uTijeku = { kljuc: kljuc, p: p };
    return p;
  }

  /** Zaglavlje materijala (učenje): `null` = katalog ili tuđa snimka, oznaka se miče. */
  function zaglavlje(nodeId) {
    zaglavljeNode = nodeId;
    var stari = document.getElementById('homeIzvor');
    if (stari) stari.remove();
    if (!nodeId) return Promise.resolve();
    return citaj([nodeId]).then(function (d) {
      var sub = document.getElementById('homeSubtitle');
      if (zaglavljeNode !== nodeId || !sub || !d || !d[0] || document.getElementById('homeIzvor')) return;
      var p = document.createElement('p');
      p.id = 'homeIzvor';
      p.appendChild(oznaka(d[0]));
      sub.insertAdjacentElement('afterend', p);
    });
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('sokrat:lang', function () {
      if (polica && polica.isConnected) ukrasi(polica);
      if (document.getElementById('homeIzvor')) zaglavlje(zaglavljeNode);
    });
  }

  window.SokratMrezaIzvor = { ucitaj: ucitaj, ukrasi: ukrasi, zaglavlje: zaglavlje, jeKopija: jeKopija, provjeri: provjeri };
})(typeof window !== 'undefined' ? window : this);
