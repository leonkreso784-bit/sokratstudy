// ===== SOKRAT STUDY — MREŽA M3: „Iz zajednice · @nadimak" na kopiji (polica i zaglavlje materijala) =====
//
// Izvor kopije živi na čvoru (supabase/m3-korisnost.sql); čita ga RPC `materijal_izvor` (samo vlastiti,
// samo kopije). Dok objava nije živa, `objava`/`autor` su null → ostaje samo „Iz zajednice".
// Jedan poziv po učitavanju police; greška (i stari backend bez RPC-a) = tiho ništa.
//
// ⚠️ Nadimak ide ISKLJUČIVO kroz `textContent`.

(function (window) {
  'use strict';

  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var poCvoru = Object.create(null);   // node → {objava, predmet, autor}
  var polica = null;                   // zadnji `#myMaterials`
  var zaglavljeNode = null;
  var uTijeku = null;                  // {kljuc, p}: dva istodobna crtanja police = jedan poziv

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }

  function citaj(ids) {
    var c = klijent();
    if (!c || !ids.length) return Promise.resolve([]);
    return Promise.resolve(c.rpc('materijal_izvor', { p_nodes: ids.slice(0, 2000) })).then(function (r) {
      return (r && !r.error && Array.isArray(r.data)) ? r.data : [];
    }, function () { return []; });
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
    var kljuc = ids.slice().sort().join();
    if (uTijeku && uTijeku.kljuc === kljuc) return uTijeku.p;
    var p = citaj(ids).then(function (d) {
      uTijeku = null;
      poCvoru = Object.create(null);
      d.forEach(function (x) { poCvoru[x.node] = x; });
      if (polica && polica.isConnected) ukrasi(polica);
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
      if (zaglavljeNode !== nodeId || !sub || !d[0] || document.getElementById('homeIzvor')) return;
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

  window.SokratMrezaIzvor = { ucitaj: ucitaj, ukrasi: ukrasi, zaglavlje: zaglavlje };
})(typeof window !== 'undefined' ? window : this);
