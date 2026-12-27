// ===== SOKRAT STUDY — MREŽA M2 (2/4): objava materijala s police, „Moje objave" i povlačenje (plan/MREZA.md) =====
//
// Paket `materials` + `editor.html` (Studio). Tok objave: Edge `objava-slike` (kopija slika pod ključem objave) → RPC
// `objavi_materijal` → `objava-slike` {akcija:'pocisti'}. Sve pravo i sve brane provodi BAZA
// (supabase/m2-objave.sql); ovdje je samo sučelje i prijevod kodova grešaka.
//
// ⚠️ Sve iz podataka (naslov, predmet, razlog) ide ISKLJUČIVO kroz `textContent` — ovdje nema `innerHTML`.
// Polica (`my-materials.js`) zove tri šava: `ukrasi` (stavke izbornika „⋯"), `osvjezi`, `prijeBrisanja`.
// Studio (`studio.js`) zove `izStudija` i `dostupno` — isti dijalog, ne kopija.

(function (window) {
  'use strict';

  var PRAVILA = 'pravila-zajednice.html';
  var NAJVISE_OPIS = 300;
  var NA_NADIMAK = 'sokrat-na-nadimak';   // Studio → aplikacija: „otvori polje nadimka"

  // Kod greške (baza i Edge funkcija) → ključ rječnika. Sve što ovdje ne piše je opća poruka.
  var GRESKE = {
    objava_nadimak: 'mreza.objavi.errNadimak',
    objava_zabrana: 'mreza.objavi.errZabrana',
    objava_predmet: 'mreza.objavi.errPredmet',
    objava_uklonjena: 'mreza.objavi.errUklonjena',
    objava_prazna: 'mreza.objavi.errPrazna',
    objava_prevelika: 'mreza.objavi.errPrevelika',
    objava_opis: 'mreza.objavi.errOpis',
    objava_slike: 'mreza.objavi.errSlike',
    objava_poveznice: 'mreza.objavi.errPoveznice',
    objava_limit: 'mreza.objavi.errLimit',
    objava_limit_priprema: 'mreza.objavi.errLimitPriprema',   // isti kod iz Edge funkcije (429) = druga granica
    objava_nije_materijal: 'mreza.objavi.errNijeMaterijal',
    objava_kopija: 'mreza.objavi.errKopija',
    node_denied: 'mreza.objavi.errTudje',
    objava_zabranjeno: 'mreza.objavi.errTudje',
    node_deleted: 'mreza.objavi.errObrisan',
    auth_required: 'mreza.objavi.errPrijava',
    unauthorized: 'mreza.objavi.errPrijava',
    missing_token: 'mreza.objavi.errPrijava',
    ai_token_forbidden: 'mreza.objavi.errAi',
    mreza_zabranjeno: 'mreza.objavi.errAi',
    objava_nema: 'mreza.objavi.errNema',
    mreza: 'mreza.objavi.errMreza'
  };

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  var ikona = function (cls) {
    var i = el('i', cls);
    i.setAttribute('aria-hidden', 'true');
    return i;
  };
  function gumb(cls, ikonaCls, tekst) {
    var b = el('button', 'cta-button ' + cls);
    b.type = 'button';
    b.appendChild(ikona('fas ' + ikonaCls));
    b.appendChild(el('span', null, tekst));
    return b;
  }
  function toast(m) { if (typeof window.showToast === 'function') window.showToast(m); }
  function metrika(ime, params) {
    try { if (window.SokratMetrika) window.SokratMetrika.dogadaj(ime, params); } catch (e) { /* mjerenje nikad ne smeta */ }
  }

  // ── čista logika (mjeri je `tests/unit/mreza-objavi.test.js`) ───────────────────────────────
  /** `kod: tekst` (baza) i `{error:'kod'}` (Edge) → kod. */
  function kodGreske(e) {
    var poruka = String((e && (e.message || e.error)) || '');
    if (/^(bez_klijenta|rok)$|fetch|network|load failed/i.test(poruka)) return 'mreza';
    return poruka.split(':')[0].trim();
  }
  function tekstGreske(kod) { return t(GRESKE[kod] || 'mreza.objavi.errOpca'); }
  /** Bez dijakritika i velikih slova: „racun" nalazi „Računovodstvo". */
  function zaTrazenje(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  }
  function filtriraj(predmeti, upit) {
    var rijeci = zaTrazenje(upit).split(/\s+/).filter(Boolean);
    return predmeti.filter(function (p) {
      var sve = zaTrazenje(p.ime + ' ' + p.smjer + ' ' + p.fakultet);
      return rijeci.every(function (r) { return sve.indexOf(r) !== -1; });
    });
  }

  /** Što bi objava iznijela u javnost. Broji isto što i baza (`_mreza_brojke`, `_mreza_slike`, `_mreza_vanjske_poveznice`). */
  function sazmi(payload) {
    var br = { lekcija: 0, kartica: 0, pitanja: 0, dopuna: 0, slika: 0, vanjske: false, video: false };
    var slike = Object.create(null);
    var duljina = function (a) { return Array.isArray(a) ? a.length : 0; };
    Object.keys(payload || {}).forEach(function (k) {
      var l = payload[k];
      if (!l || typeof l !== 'object' || Array.isArray(l)) return;
      br.lekcija++;
      br.kartica += duljina(l.flashcards);
      br.pitanja += duljina(l.quiz);
      br.dopuna += duljina(l.fillBlanks);
    });
    (function obidi(v, kljuc) {
      if (typeof v === 'string') {
        if (v.indexOf('node-img:') === 0) slike[v] = true;
        if (kljuc === 'href' && !/^(#|\/([^\/\\]|$))/.test(v)) br.vanjske = true;
      } else if (v && typeof v === 'object') {
        if (v.type === 'video') br.vanjske = br.video = true;   // video blok = sadržaj s druge stranice, isto pravilo kao SQL
        Object.keys(v).forEach(function (k) { obidi(v[k], Array.isArray(v) ? kljuc : k); });
      }
    })(payload);
    br.slika = Object.keys(slike).length;
    return br;
  }

  // ── mreža ──────────────────────────────────────────────────────────────────────────────────
  // ⚠️ `SokratAuth`/`SokratCatalog` su leksički globalni `const` → GOLO ime (CLAUDE.md).
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }
  function korisnik() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null; }
  function uRoku(obecanje, ms) {
    var sat;
    var rok = new Promise(function (_, ne) { sat = setTimeout(function () { ne(new Error('rok')); }, ms); });
    return Promise.race([obecanje, rok]).finally(function () { clearTimeout(sat); });
  }
  function rpc(ime, args) {
    var c = klijent();
    if (!c) return Promise.reject(new Error('bez_klijenta'));
    return uRoku(Promise.resolve(c.rpc(ime, args)), 20000).then(function (res) {
      if (res && res.error) throw res.error;
      return res ? res.data : null;
    });
  }
  /** Edge `objava-slike` — isti put kao `delete-account`: SDK sam šalje `apikey` i korisnikov token. */
  function funkcija(tijelo) {
    var c = klijent();
    if (!c) return Promise.reject(new Error('bez_klijenta'));
    return uRoku(Promise.resolve(c.functions.invoke('objava-slike', { body: tijelo })), 90000).then(function (res) {
      if (!res.error) return res.data;
      var odgovor = res.error.context;
      if (!odgovor || typeof odgovor.json !== 'function') throw new Error('rok');
      return odgovor.json().then(function (j) { return j || {}; }, function () { return {}; })
        .then(function (j) { throw new Error(j.error || 'priprema_pala'); });
    });
  }
  /** Počisti slike koje više nijedna objava ne treba. Ne javlja grešku; obećanje čeka samo tko odmah odlazi sa stranice. */
  function pocisti() { return funkcija({ akcija: 'pocisti' }).catch(function () { /* mrežu pokriva raspored u bazi */ }); }

  /** Ono što će izaći: sadržaj kakav je U BAZI (isto čitanje kao učenje `node:`) i nadimak autora. */
  function dohvatiPregled(nodeId) {
    var c = klijent(), u = korisnik();
    if (!c || !u) return Promise.reject(new Error('bez_klijenta'));
    var sadrzaj = Promise.resolve(c.from('node_content').select('payload').eq('node_id', nodeId).single());
    var nadimak = Promise.resolve(c.from('profile_identity').select('handle').eq('user_id', u.id).maybeSingle());
    return uRoku(Promise.all([sadrzaj, nadimak]), 20000).then(function (r) {
      if (r[0].error || !r[0].data) throw (r[0].error || new Error('bez_klijenta'));
      return { br: sazmi(r[0].data.payload || {}), nadimak: (r[1].data && r[1].data.handle) || null, nadimakNepoznat: !!r[1].error };
    });
  }

  // ── stanje ─────────────────────────────────────────────────────────────────────────────────
  var objave = [];          // zadnji odgovor `moje_objave`
  var stanje = 'nepoznato'; // nepoznato | spremno | greska | nema (baza bez mreže: ništa se ne nudi)
  var vlasnik = null;       // čije su `objave` — tuđe se nikad ne pokazuju poslije promjene računa

  function uskladiVlasnika() {
    var u = korisnik(), id = u ? u.id : null;
    if (id !== vlasnik) { vlasnik = id; objave = []; stanje = 'nepoznato'; }
    return id;
  }
  function osvjezi() {
    var id = uskladiVlasnika();
    if (!id) { nacrtaj(); return Promise.resolve(); }
    return rpc('moje_objave').then(function (d) {
      if (id !== vlasnik) return;
      objave = Array.isArray(d) ? d : [];
      stanje = 'spremno';
    }, function (e) {
      if (id !== vlasnik) return;
      // PGRST202 = funkcije nema na ovoj bazi (klijent stigao prije SQL-a) → značajke nema.
      stanje = (e && e.code === 'PGRST202') ? 'nema' : 'greska';
    }).then(function () {
      nacrtaj();
      ukrasi(document.getElementById('myMaterials'));
      if (id === vlasnik && trazenNadimak()) naNadimak();
    });
  }
  /** Zastavica iz Studija (druga stranica nema profil) — troši se jednom. */
  function trazenNadimak() {
    if (typeof SokratLoad === 'undefined') return false;
    try {
      if (!sessionStorage.getItem(NA_NADIMAK)) return false;
      sessionStorage.removeItem(NA_NADIMAK);
      return true;
    } catch (e) { return false; }
  }
  function dostupno() { return stanje === 'spremno' || stanje === 'greska'; }
  function izStudija(nodeId, ime) {
    return osvjezi().then(function () {
      if (dostupno()) otvori(nodeId, ime);
      else toast(t('mreza.objavi.errOpca'));
    });
  }
  function zivaZa(nodeId) {
    return objave.find(function (o) { return o.stanje === 'ziva' && o.materijal === nodeId; }) || null;
  }

  /** Objava ovog materijala koju je uklonio administrator — baza novu odbija (`objava_uklonjena`). */
  function uklonjenaZa(nodeId) {
    return objave.find(function (o) { return o.stanje === 'uklonjena' && o.materijal === nodeId; }) || null;
  }
  /** Umjesto obrasca koji bi svakako bio odbijen: što se dogodilo i zašto. */
  function javiUklonjena(o) {
    var w = prozor(t('mreza.objavi.uklonjenaStavka'));
    w.k.appendChild(el('p', 'admin-edit__note', t('mreza.objavi.errUklonjena')));
    if (o.razlog) w.k.appendChild(el('p', 'admin-edit__status mreza-razlog', t('mreza.reason').replace('{r}', function () { return o.razlog; })));
    var radnje = el('div', 'admin-edit__actions');
    var zatvori = gumb('secondary', 'fa-xmark', t('mreza.objavi.zatvori'));
    zatvori.addEventListener('click', function () { w.m.close(); });
    radnje.appendChild(zatvori);
    w.k.appendChild(radnje);
    w.m.open();
  }

  // ── izbornik „⋯" ───────────────────────────────────────────────────────────────────────────
  function stavka(atribut, ikonaCls, tekst) {
    var b = el('button', 'mm-menu-item');
    b.type = 'button';
    b.setAttribute('role', 'menuitem');
    b.setAttribute(atribut, '');
    b.appendChild(ikona('fas ' + ikonaCls));
    b.appendChild(el('span', null, tekst));
    return b;
  }
  /** Upiši stavke objave u već nacrtane izbornike — bez ponovnog crtanja police (otvoren izbornik ostaje). */
  function ukrasi(root) {
    if (!root) return;
    uskladiVlasnika();
    root.querySelectorAll('.mm-row--study[data-mm-id]').forEach(function (redak) {
      var menu = redak.querySelector('.mm-menu');
      if (!menu) return;
      menu.querySelectorAll('[data-mm-post], [data-mm-withdraw]').forEach(function (s) { s.remove(); });
      if (stanje !== 'spremno' && stanje !== 'greska') return;
      var ziva = zivaZa(redak.getAttribute('data-mm-id'));
      var prije = menu.querySelector('[data-mm-rename]');
      var uklonjena = !ziva && uklonjenaZa(redak.getAttribute('data-mm-id'));
      if (!jeKopija(redak.getAttribute('data-mm-id'))) {   // kopija iz zajednice se ne objavljuje
        menu.insertBefore(uklonjena ? stavka('data-mm-post', 'fa-ban', t('mreza.objavi.uklonjenaStavka'))
          : stavka('data-mm-post', 'fa-users', t(ziva ? 'mreza.objavi.novaVerzija' : 'mreza.objavi.akcija')), prije);
      }
      if (ziva) menu.insertBefore(stavka('data-mm-withdraw', 'fa-eye-slash', t('mreza.objavi.povuci')), prije);
    });
  }

  // ── dijalozi ───────────────────────────────────────────────────────────────────────────────
  /** Prozor od postojećih dijelova (`<sokrat-modal>` + kartica urednika); nestaje čim se zatvori. */
  function prozor(naslov) {
    var m = el('sokrat-modal', 'admin-edit mreza-dijalog');
    m.setAttribute('aria-labelledby', 'mrezaDijalogNaslov');
    var k = el('div', 'admin-edit__card');
    var x = el('button', 'admin-edit__close', '×');
    x.type = 'button';
    x.setAttribute('aria-label', t('mreza.objavi.zatvori'));
    x.addEventListener('click', function () { m.close(); });
    k.appendChild(x);
    var h = el('h3', 'admin-edit__title', naslov);
    h.id = 'mrezaDijalogNaslov';
    k.appendChild(h);
    m.appendChild(k);
    m.addEventListener('sokrat-modal:close', function () { m.remove(); });
    document.body.appendChild(m);
    return { m: m, k: k };
  }
  // Prozor nosi materijal prethodnog računa: druga prijava ili odjava ga zatvara (`izborBrisanja` = odustani).
  var racunProzora = null;
  function idRacuna() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getUser && (SokratAuth.getUser() || {}).id) || null; }
  if (typeof SokratAuth !== 'undefined' && SokratAuth.onChange) SokratAuth.onChange(function () {
    var prije = racunProzora;
    racunProzora = idRacuna();
    if (prije && prije !== racunProzora) document.querySelectorAll('sokrat-modal.mreza-dijalog').forEach(function (m) { m.close(); m.remove(); });
  });
  racunProzora = idRacuna();
  function polje(natpis, kontrola) {
    var l = el('label', 'admin-edit__field');
    l.appendChild(el('span', null, natpis));
    l.appendChild(kontrola);
    return l;
  }

  function predmetiKataloga() {
    return SokratCatalog.all().map(function (s) {
      var mjesto = SokratCatalog.placementsOf(s)[0];
      var smjer = mjesto ? SokratCatalog.getProgram(mjesto.program) : null;
      return { id: s.id, ime: s.name, smjer: smjer ? smjer.name : '', fakultet: smjer ? smjer.facultyName : '' };
    });
  }
  function napuniIzbor(select, predmeti, odabran) {
    select.textContent = '';
    var prazna = el('option', null, t(predmeti.length ? 'mreza.objavi.odaberi' : 'mreza.objavi.nemaPogodaka'));
    prazna.value = '';
    select.appendChild(prazna);
    var grupe = Object.create(null);
    predmeti.forEach(function (p) {
      var g = grupe[p.fakultet];
      if (!g) {
        g = grupe[p.fakultet] = el('optgroup');
        g.label = p.fakultet;
        select.appendChild(g);
      }
      var o = el('option', null, p.smjer ? p.ime + ' · ' + p.smjer : p.ime);
      o.value = p.id;
      g.appendChild(o);
    });
    select.value = predmeti.some(function (p) { return p.id === odabran; }) ? odabran : '';
  }

  /** Je li već POZNATO da je materijal kopija iz zajednice (`js/mreza-izvor.js`). */
  function jeKopija(nodeId) {
    var I = window.SokratMrezaIzvor;
    return !!I && I.jeKopija(nodeId) === true;
  }
  /** Ulaz u objavu: provjera izvora ide PRIJE dijaloga, da Edge ne kopira slike materijala koji baza odbija. */
  function otvori(nodeId, imeMaterijala) {
    var I = window.SokratMrezaIzvor;
    if (!I || I.jeKopija(nodeId) === false) { dijalogObjave(nodeId, imeMaterijala); return; }
    I.provjeri(nodeId).then(function (kopija) {
      if (kopija) toast(tekstGreske('objava_kopija'));
      else dijalogObjave(nodeId, imeMaterijala);
    });
  }

  /** Otvori dijalog objave (nova objava ili nova verzija žive). */
  function dijalogObjave(nodeId, imeMaterijala) {
    if (document.querySelector('.mreza-dijalog')) return;
    var ziva = zivaZa(nodeId);
    var uklonjena = !ziva && uklonjenaZa(nodeId);
    if (uklonjena) { javiUklonjena(uklonjena); return; }
    var w = prozor(t(ziva ? 'mreza.objavi.novaVerzija' : 'mreza.objavi.akcija'));
    var forma = el('form');
    forma.noValidate = true;
    forma.appendChild(el('p', 'admin-edit__note mreza-dijalog__ime', imeMaterijala));

    var predmeti = predmetiKataloga();
    var trazi = el('input', 'admin-edit__input');
    trazi.type = 'search';
    trazi.autocomplete = 'off';
    trazi.placeholder = t('mreza.objavi.trazi');
    trazi.setAttribute('aria-label', t('mreza.objavi.trazi'));
    var izbor = el('select', 'admin-edit__input');
    izbor.setAttribute('aria-label', t('mreza.objavi.predmet'));
    napuniIzbor(izbor, predmeti, ziva ? ziva.predmet : '');
    trazi.addEventListener('input', function () {
      var bio = izbor.value;
      var nadjeni = filtriraj(predmeti, trazi.value);
      napuniIzbor(izbor, nadjeni, nadjeni.length === 1 ? nadjeni[0].id : bio);
    });
    var blok = el('div', 'admin-edit__field');
    blok.appendChild(el('span', null, t('mreza.objavi.predmet')));
    blok.appendChild(trazi);
    blok.appendChild(izbor);
    forma.appendChild(blok);

    var opis = el('textarea', 'admin-edit__input');
    opis.rows = 3;
    opis.maxLength = NAJVISE_OPIS;
    opis.value = (ziva && ziva.opis) || '';
    var opisPolje = polje(t('mreza.objavi.opis'), opis);
    var brojac = el('span', 'admin-edit__count');
    var broji = function () { brojac.textContent = opis.value.length + '/' + NAJVISE_OPIS; };
    opis.addEventListener('input', broji);
    broji();
    opisPolje.appendChild(brojac);
    forma.appendChild(opisPolje);

    var pregled = el('div', 'admin-edit__field mreza-pregled');
    pregled.appendChild(el('span', null, t('mreza.objavi.pregled')));
    var ucitavanje = el('p', 'admin-edit__note', t('mreza.objavi.pregledUcitavam'));
    pregled.appendChild(ucitavanje);
    forma.appendChild(pregled);
    forma.appendChild(el('p', 'admin-edit__note', t('mreza.objavi.javno')));

    var potvrda = el('label', 'mreza-potvrda');
    var kvacica = el('input');
    kvacica.type = 'checkbox';
    kvacica.required = true;
    var tekstPotvrde = el('span', null, t('mreza.objavi.potvrda') + ' ');
    var veza = el('a', null, t('mreza.objavi.pravilaVeza'));
    veza.href = PRAVILA;
    veza.target = '_blank';
    veza.rel = 'noopener';
    tekstPotvrde.appendChild(veza);
    potvrda.appendChild(kvacica);
    potvrda.appendChild(tekstPotvrde);
    forma.appendChild(potvrda);

    var status = el('p', 'admin-edit__status');
    status.setAttribute('role', 'status');
    status.hidden = true;
    forma.appendChild(status);
    var nadimak = gumb('secondary mreza-nadimak', 'fa-user', t('mreza.objavi.postaviNadimak'));
    nadimak.hidden = true;
    nadimak.addEventListener('click', function () { w.m.close(); naNadimak(); });
    forma.appendChild(nadimak);

    var radnje = el('div', 'admin-edit__actions');
    var odustani = gumb('secondary', 'fa-xmark', t('mreza.objavi.odustani'));
    odustani.addEventListener('click', function () { w.m.close(); });
    var objavi = gumb('primary', 'fa-paper-plane', t('mreza.objavi.objavi'));
    objavi.type = 'submit';
    radnje.appendChild(odustani);
    radnje.appendChild(objavi);
    forma.appendChild(radnje);
    w.k.appendChild(forma);

    function javi(tekst, greska) {
      status.hidden = false;
      status.classList.toggle('is-error', !!greska);
      status.textContent = tekst;
    }
    var uTijeku = false, pregledan = false;
    function uskladiGumb() { objavi.disabled = uTijeku || !pregledan || !kvacica.checked; }
    kvacica.addEventListener('change', uskladiGumb);
    uskladiGumb();
    dohvatiPregled(nodeId).then(function (p) {
      var br = p.br;
      ucitavanje.remove();
      var redci = [
        t('mreza.objavi.pregledNaslov').replace('{t}', function () { return imeMaterijala; }),
        p.nadimak ? t('mreza.objavi.pregledNadimak').replace('{a}', function () { return p.nadimak; })
          : (p.nadimakNepoznat ? null : t('mreza.objavi.errNadimak')),
        t('mreza.objavi.pregledBrojke').replace('{l}', br.lekcija).replace('{k}', br.kartica)
          .replace('{p}', br.pitanja).replace('{d}', br.dopuna).replace('{s}', br.slika)
      ];
      redci.forEach(function (r) { if (r) pregled.appendChild(el('p', 'admin-edit__note', r)); });
      if (br.vanjske) pregled.appendChild(el('p', 'admin-edit__status mreza-pregled__veze', t('mreza.objavi.pregledVeze')));
      if (br.video) pregled.appendChild(el('p', 'admin-edit__status mreza-pregled__video', t('mreza.objavi.pregledVideo')));
      pregledan = true;
      uskladiGumb();
    }, function (e) {
      console.warn('[objava]', e);
      ucitavanje.textContent = t('mreza.objavi.pregledPao');
    });
    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      if (uTijeku || !pregledan || !kvacica.checked) return;
      var predmet = izbor.value;
      if (!predmet) { javi(t('mreza.objavi.odaberiPrvo'), true); izbor.focus(); return; }
      uTijeku = true;
      uskladiGumb();
      nadimak.hidden = true;
      javi(t('mreza.objavi.saljem'), false);
      posalji(nodeId, predmet, opis.value.trim()).then(function (r) {
        w.m.close();
        toast(t(r.nova ? 'mreza.objavi.uspjeh' : 'mreza.objavi.uspjehVerzija'));
        metrika('mreza_objavljeno', { predmet: predmet, nova: !!r.nova });
        // Studio je zasebna stranica bez rutera → prava navigacija na objavu.
        if (typeof routeFor !== 'function') {
          pricekajCiscenje().then(function () {
            location.href = 'index.html#/zajednica/' + encodeURIComponent(predmet) + '/' + encodeURIComponent(r.id);
          });
          return;
        }
        osvjezi();
        if (typeof navigateTo === 'function') navigateTo('zajednica', { predmet: predmet, objava: r.id });
      }, function (err) {
        var kod = kodGreske(err);
        uTijeku = false;
        uskladiGumb();
        // Prozor zatvoren dok je objava trajala → poruka ne smije nestati s njim.
        if (!w.m.isConnected) { toast(tekstGreske(kod)); return; }
        javi(tekstGreske(kod), true);
        nadimak.hidden = kod !== 'objava_nadimak';
      });
    });
    w.m.open();
  }

  var ciscenje = Promise.resolve();   // zadnji `pocisti` poslije objave
  /** Puna navigacija prekida zahtjev u letu → pričekaj ga, ali najviše sekundu. */
  function pricekajCiscenje() {
    return Promise.race([ciscenje, new Promise(function (ok) { setTimeout(ok, 1000); })]);
  }

  function posalji(nodeId, predmet, opis) {
    var zvanaBaza = false;
    function jednom() {
      return funkcija({ akcija: 'pripremi', node: nodeId }).catch(function (e) {
        // Edge funkcija s `objava_limit` (429) broji PRIPREME SLIKA, ne objave.
        throw kodGreske(e) === 'objava_limit' ? new Error('objava_limit_priprema') : e;
      }).then(function (p) {
        zvanaBaza = true;
        return rpc('objavi_materijal', {
          p_node: nodeId, p_subject: predmet, p_opis: opis || null,
          p_kljuc: (p && p.kljuc) || null, p_slike: (p && p.slike) || {}
        });
      });
    }
    // `objava_slike` = slike su se promijenile između pripreme i objave (i naslovnica) → još JEDNOM.
    return jednom().catch(function (e) {
      if (!zvanaBaza || kodGreske(e) !== 'objava_slike') throw e;
      return jednom();
    }).finally(function () { if (zvanaBaza) ciscenje = pocisti(); });
  }

  /** Postojeći tok nadimka: profil → „Uredi profil" → polje korisničkog imena. */
  function naNadimak() {
    if (typeof SokratLoad === 'undefined') {   // Studio (`editor.html`): profil živi u aplikaciji
      try { sessionStorage.setItem(NA_NADIMAK, '1'); } catch (e) { /* privatni način */ }
      location.href = 'index.html#/materials';
      return;
    }
    if (typeof navigateTo !== 'function') return;
    navigateTo('profile');
    // Isto obećanje kao u navigaciji, a njezin `then` (crtanje profila) registriran je prije.
    SokratLoad.paket('profile').then(function () {
      var uredi = document.getElementById('profileEditBtn');
      var forma = document.getElementById('profileEditForm');
      if (uredi && forma && forma.hidden) uredi.click();
      var polje = document.getElementById('profileEditHandle');
      if (polje) polje.focus();
    }).catch(function (e) { console.warn('[loader]', e); });
  }

  // ── povlačenje ─────────────────────────────────────────────────────────────────────────────
  function povuciBezPitanja(id) {
    var o = objave.find(function (x) { return x.id === id; });
    return rpc('povuci_objavu', { p_id: id }).then(function () {
      metrika('mreza_povuceno', { predmet: o ? o.predmet : '' });
      pocisti();
    });
  }
  function povuci(id) {
    var pitaj = typeof window.askConfirm === 'function'
      ? window.askConfirm({
        title: t('mreza.objavi.povuciNaslov'),
        message: t('mreza.objavi.povuciPoruka'),
        confirmText: t('mreza.objavi.povuci'),
        danger: true
      })
      : Promise.resolve(true);
    return pitaj.then(function (da) {
      if (!da) return null;
      return povuciBezPitanja(id).then(function () { toast(t('mreza.objavi.povuceno')); },
        function (e) { toast(tekstGreske(kodGreske(e))); }).then(osvjezi);
    });
  }

  // ── brisanje materijala s objavom ──────────────────────────────────────────────────────────
  function izborBrisanja(n) {
    return new Promise(function (ok) {
      var w = prozor(t('mreza.objavi.brisanjeNaslov'));
      var odgovor = null;
      w.k.appendChild(el('p', 'admin-edit__status', n === 1 ? t('mreza.objavi.brisanjeJedna')
        : t('mreza.objavi.brisanjeVise').replace('{n}', n)));
      var radnje = el('div', 'admin-edit__actions');
      [['secondary', 'fa-xmark', 'mreza.objavi.odustani', null, 'odustani'],
        ['secondary', 'fa-trash', 'mreza.objavi.samoObrisi', 'obrisi', 'obrisi'],
        ['primary', 'fa-eye-slash', n === 1 ? 'mreza.objavi.povuciObrisi' : 'mreza.objavi.povuciObrisiVise', 'povuci', 'povuci']
      ].forEach(function (g) {
        var b = gumb(g[0], g[1], t(g[2]));
        b.setAttribute('data-brisanje', g[4]);
        b.addEventListener('click', function () { odgovor = g[3]; w.m.close(); });
        radnje.appendChild(b);
      });
      w.k.appendChild(radnje);
      w.m.addEventListener('sokrat-modal:close', function () { ok(odgovor); });
      w.m.open();
    });
  }
  /**
   * Prije brisanja s police. `ids` = sve što brisanje odnosi (polica nosi i sadržaj).
   * @returns {Promise<'nista'|'neprovjereno'|'potvrdjeno'|'odustani'>} `nista` = nema žive objave, vrijedi
   * obična potvrda; `neprovjereno` = `moje_objave` se nije učitao, obična potvrda to mora reći.
   */
  function prijeBrisanja(ids) {
    return osvjezi().then(function () {
      var zive = objave.filter(function (o) { return o.stanje === 'ziva' && ids.indexOf(o.materijal) !== -1; });
      if (!zive.length) return stanje === 'greska' ? 'neprovjereno' : 'nista';
      return izborBrisanja(zive.length).then(function (izbor) {
        if (!izbor) return 'odustani';
        if (izbor === 'obrisi') return 'potvrdjeno';
        return zive.reduce(function (lanac, o) {
          return lanac.then(function () { return povuciBezPitanja(o.id); });
        }, Promise.resolve()).then(function () { return 'potvrdjeno'; }, function (e) {
          // Povlačenje palo → ništa se ne briše, inače bi korisnik mislio da je objava maknuta.
          toast(tekstGreske(kodGreske(e)));
          return 'odustani';
        }).then(function (r) { return osvjezi().then(function () { return r; }); });
      });
    });
  }

  // ── „Moje objave" (stranica „Moji materijali") ──────────────────────────────────────────────
  function kartica() {
    var k = document.getElementById('myPostsCard');
    var uz = document.getElementById('materialsCard');
    if (k || !uz) return k;
    k = el('div', 'profile-card profile-card--wide mreza-moje');
    k.id = 'myPostsCard';
    uz.insertAdjacentElement('afterend', k);
    return k;
  }
  function datum(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(typeof window.getUiLang === 'function' ? window.getUiLang() : 'en',
        { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
    } catch (e) { return d.toISOString().slice(0, 10); }
  }
  function redakObjave(o) {
    var li = el('li', 'admin-card');
    li.setAttribute('data-post', o.id);
    var tijelo = el('div', 'admin-card-body');
    tijelo.appendChild(el('div', 'admin-card-q', o.naslov));
    var predmet = SokratCatalog.getSubject(o.predmet);
    var stanjeKljuc = o.stanje === 'ziva' ? 'mreza.moje.ziva' : o.stanje === 'povucena' ? 'mreza.moje.povucena' : 'mreza.moje.uklonjena';
    tijelo.appendChild(el('div', 'admin-card-a', [predmet ? predmet.name : o.predmet, t(stanjeKljuc), datum(o.izmijenjeno)]
      .filter(Boolean).join(' · ')));
    if (o.stanje === 'uklonjena' && o.razlog) tijelo.appendChild(el('div', 'admin-card-a', t('mreza.reason').replace('{r}', o.razlog)));
    li.appendChild(tijelo);
    var radnje = el('div', 'mreza-moje__radnje');
    if (predmet) {
      var a = el('a', 'cta-button secondary', t('mreza.moje.otvori'));
      a.href = routeFor('zajednica', { predmet: o.predmet, objava: o.id });
      a.addEventListener('click', function (e) {
        e.preventDefault();
        navigateTo('zajednica', { predmet: o.predmet, objava: o.id });
      });
      radnje.appendChild(a);
    }
    if (o.stanje === 'ziva') {
      var p = gumb('secondary mreza-povuci', 'fa-eye-slash', t('mreza.moje.povuci'));
      p.addEventListener('click', function () { povuci(o.id); });
      radnje.appendChild(p);
    }
    li.appendChild(radnje);
    return li;
  }
  function nacrtaj() {
    if (typeof document === 'undefined') return;
    var u = uskladiVlasnika();
    var k = kartica();
    if (!k) return;
    k.textContent = '';
    k.hidden = !u || !objave.length;
    if (k.hidden) return;
    var h = el('h3', 'profile-card-title');
    h.appendChild(ikona('fas fa-users'));
    h.appendChild(document.createTextNode(' ' + t('mreza.moje.title')));
    k.appendChild(h);
    var ul = el('ul', 'admin-card-list');
    objave.forEach(function (o) { ul.appendChild(redakObjave(o)); });
    k.appendChild(ul);
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    // `row-menu.js` je registriran prije i izbornik zatvori prije ove radnje.
    document.addEventListener('click', function (e) {
      var s = e.target.closest && e.target.closest('#myMaterials [data-mm-post], #myMaterials [data-mm-withdraw]');
      if (!s || s.closest('.mm-busy')) return;
      var redak = s.closest('[data-mm-id]');
      if (!redak) return;
      var id = redak.getAttribute('data-mm-id');
      if (s.hasAttribute('data-mm-post')) {
        otvori(id, redak.querySelector('.mm-name').textContent);
        return;
      }
      var ziva = zivaZa(id);
      if (ziva) povuci(ziva.id);
    });
    document.addEventListener('sokrat:lang', function () { nacrtaj(); });   // stavke izbornika crta polica
  }

  window.SokratObjave = {
    ukrasi: ukrasi,
    osvjezi: osvjezi,
    prijeBrisanja: prijeBrisanja,
    izStudija: izStudija,
    dostupno: dostupno,
    zivaZa: zivaZa,
    uklonjenaZa: uklonjenaZa,
    _: { GRESKE: GRESKE, kodGreske: kodGreske, filtriraj: filtriraj, sazmi: sazmi }
  };
})(typeof window !== 'undefined' ? window : this);
