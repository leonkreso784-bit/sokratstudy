// ===== SOKRAT STUDY — MREŽA M2: zajednica predmeta, objava i učenje iz snimke (plan/MREZA.md) =====
//
// Čita javne RPC-ove (`zajednica_popis`, `objava_citaj`; smije i gost); javni profil je `js/mreza-profil.js`. Učenje iz objave koristi
// isti put kao osobni materijal: snimka se registrira kao SINTETIČKI predmet `objava:<uuid>` u
// `subjectDataMap`, a `initStudyPage` sadržaj traži od `SokratMreza.sadrzaj` (nikad `node_content`).
//
// ⚠️ Sve iz podataka (naslov, opis, autor, razlog) ide ISKLJUČIVO kroz `textContent`.

(function () {
  'use strict';

  var LEKCIJA = 'content';   // isti id jedine lekcije kao kod osobnog materijala
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var objave = Object.create(null);   // id → zadnji odgovor `objava_citaj` (živa, s payloadom)
  var pogled = null;                  // stanje trenutnog ekrana; `crtaj()` ga samo preslika
  var izbori = Object.create(null);   // predmet → {poredak, upit}: povratak s objave vraća isti popis
  var NADIMAK = /^[a-z0-9_]{3,20}$/;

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

  // Slika snimke = `post-img:<ključ>/<broj>.<ext>` u JAVNOM bucketu; adresa bez potpisa i bez mreže.
  var SLIKA = /^post-img:([0-9a-f-]{36}\/[0-9]{1,2}\.(?:png|jpg|webp|gif))$/;
  /** Adresa slike u NAŠEM Storageu (isti projekt kao klijent, i ispitni) ili `''` za sve ostalo. */
  function slikaUrl(oznaka) {
    var m = typeof oznaka === 'string' ? oznaka.match(SLIKA) : null;
    var c = m ? klijent() : null;
    return c && c.storage ? c.storage.from('post-images').getPublicUrl(m[1]).data.publicUrl : '';
  }
  /**
   * WIDGETI 4: naslovnica objave (`naslovnica` = `<ključ>/<broj>.<ext>` u `post-images`) → `<img>` ili `null`.
   * Isti pomoćnik i ista provjera oblika kao za `post-img:`; slika koja se ne učita nestaje bez traga.
   */
  function naslovnica(o) {
    var url = o && typeof o.naslovnica === 'string' ? slikaUrl('post-img:' + o.naslovnica) : '';
    if (url && window.SokratBlocks) url = window.SokratBlocks.safeUrl(url, { image: true });
    if (!/^https?:\/\//i.test(url || '')) return null;
    var img = el('img', 'mreza-naslovnica');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 640;
    img.height = 360;
    img.addEventListener('error', function () { img.remove(); });
    img.src = url;
    return img;
  }
  /**
   * Kopija snimke u kojoj su `quiz[].image` i `learn.image` adrese (ili prazno). Te dvije ne idu kroz
   * blok-renderer, koji sam razrješava blokove. Izvorni odgovor ostaje netaknut.
   * Video blok postaje redak teksta (Leon 24.12.): ovo je jedini ulaz snimke u modove, pa renderer
   * ne treba zastavicu, a polica i katalog ostaju netaknuti.
   */
  function pripremiSlike(value) {
    if (Array.isArray(value)) return value.map(pripremiSlike);
    if (!value || typeof value !== 'object') return value;
    if (value.type === 'video') return { type: 'paragraph', text: t('mreza.videoNema') };
    var copy = {};
    Object.keys(value).forEach(function (k) {
      copy[k] = (k === 'image' && typeof value[k] === 'string') ? slikaUrl(value[k]) : pripremiSlike(value[k]);
    });
    return copy;
  }

  // ── čista logika (mjeri je `tests/unit/mreza.test.js`) ──────────────────────────────────────
  /** „Kartice: 12 · Pitanja: 5" — bez nula; oblik „naziv: broj" ne traži hrvatsku množinu. */
  function brojkeTekst(b) {
    var out = [];
    [['kartica', 'mreza.cards'], ['pitanja', 'mreza.questions'], ['dopuna', 'mreza.fills']].forEach(function (p) {
      var n = Number(b && b[p[0]]) || 0;
      if (n > 0) out.push(t(p[1]).replace('{n}', n));
    });
    return out.join(' · ');
  }
  /** Koliko čega ima po načinu učenja (0 = načina nema) — broji se SADRŽAJ, ne `brojke`. */
  function nacini(payload) {
    var ima = { learn: 0, flashcards: 0, quiz: 0, fill: 0 };
    Object.keys(payload || {}).forEach(function (k) {
      var c = payload[k];
      if (!c || typeof c !== 'object') return;
      if (c.learn && Array.isArray(c.learn.blocks) && c.learn.blocks.length) ima.learn += 1;
      if (Array.isArray(c.flashcards)) ima.flashcards += c.flashcards.length;
      if (Array.isArray(c.quiz)) ima.quiz += c.quiz.length;
      if (Array.isArray(c.fillBlanks)) ima.fill += c.fillBlanks.length;
    });
    return ima;
  }
  function vrstaGreske(e) {
    var kod = e && e.code, poruka = String((e && e.message) || '');
    if (kod === '53400') return 'limit';
    if (kod === 'P0002' || poruka.indexOf('objava_nema') === 0) return 'nemaObjave';
    if (poruka.indexOf('objava_predmet') === 0) return 'nemaPredmeta';
    return 'mreza';
  }
  function datum(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(typeof window.getUiLang === 'function' ? window.getUiLang() : 'en',
        { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
    } catch (e) { return d.toISOString().slice(0, 10); }
  }
  function autor(o) { return (typeof o.autor === 'string' && o.autor) ? o.autor : t('igra.player'); }
  function kada(o) {
    return o.verzija > 1 ? t('mreza.updated').replace('{d}', datum(o.izmijenjeno))
      : t('mreza.published').replace('{d}', datum(o.objavljeno));
  }
  /** Potpis bez autora (autor koji ima profil crta se kao zasebna poveznica). */
  function potpisOstalo(o) { return [kada(o)].concat(o.moja ? [t('mreza.mine')] : []).join(' · '); }
  function potpis(o) { return autor(o) + ' · ' + potpisOstalo(o); }
  function imaProfil(o) { return typeof o.autor === 'string' && NADIMAK.test(o.autor); }
  function autorVeza(nadimak) {
    var a = el('a', 'mreza-autor', '@' + nadimak);
    a.href = routeFor('korisnik', { nadimak: nadimak });
    a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('korisnik', { nadimak: nadimak }); });
    return a;
  }
  /** Avatar s inicijalom; boja je stalna po imenu. Slovo crta CSS (`data-ini`), tekst retka ostaje isti. */
  function avatar(ime, velik) {
    var a = el('span', 'av ploha-boje' + (velik ? ' av--xl' : ''));
    var boja = bojaMaterijala(ime);
    a.style.setProperty('--tile-color', boja);
    a.setAttribute('data-ink', inkForTint(boja));
    a.setAttribute('data-ini', Array.from(String(ime))[0].toUpperCase());
    a.setAttribute('aria-hidden', 'true');
    return a;
  }
  /** Potpis ispod naslova objave: nadimak je poveznica na profil. */
  function potpisCvor(o) {
    var p = el('p', 'profile-meta mreza-potpis');
    p.appendChild(avatar(autor(o)));
    if (!imaProfil(o)) { p.appendChild(el('span', null, potpis(o))); return p; }
    p.appendChild(autorVeza(o.autor));
    p.appendChild(el('span', null, ' · ' + potpisOstalo(o)));
    return p;
  }
  /** Broj „korisno" uz objavu (samo broj, bez gumba). */
  function korisnoRedak(o) {
    var p = el('p', 'mreza-korisno');
    var i = el('i', 'fas fa-thumbs-up');
    i.setAttribute('role', 'img');
    i.setAttribute('aria-label', t('mreza.useful'));
    p.appendChild(i);
    p.appendChild(el('span', null, String(Number(o.korisno) || 0)));
    return p;
  }
  /** Kartica objave u popisu (zajednica i profil): redak + broj „korisno". */
  function karticaObjave(o, predmet, podnaslovi) {
    var put = { predmet: predmet, objava: o.id };
    var a = redak(routeFor('zajednica', put), 'fa-file-lines', o.naslov, podnaslovi, function () { navigateTo('zajednica', put); });
    a.querySelector('.lesson-info').appendChild(korisnoRedak(o));
    var img = naslovnica(o);
    if (img) { a.classList.add('mreza-s-naslovnicom'); a.appendChild(img); }
    return a;
  }

  // ── mreža ──────────────────────────────────────────────────────────────────────────────────
  // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime (CLAUDE.md).
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }
  /** Klijent stiže asinkrono (SDK s CDN-a): izravan dolazak na adresu zatekao bi ga praznog. */
  function cekajKlijenta(ms) {
    return new Promise(function (ok) {
      var do_ = Date.now() + ms;
      (function provjeri() {
        if (klijent() || typeof SokratAuth === 'undefined' || Date.now() > do_) return ok();
        setTimeout(provjeri, 100);
      })();
    });
  }
  var authSpreman = false;   // supabase je dovršio obnovu spremljene sesije
  /** `getSession` se razriješi tek poslije obnove, dakle i poslije njezina `SIGNED_IN`. */
  function cekajPocetnoStanje() {
    var c = klijent();
    if (authSpreman || !c || !c.auth || !c.auth.getSession) return;
    var gotovo = function () { authSpreman = true; };
    c.auth.getSession().then(gotovo, gotovo);
  }
  function rpc(ime, args) {
    return cekajKlijenta(3000).then(function () {
      cekajPocetnoStanje();
      var c = klijent();
      if (!c) throw new Error('bez_klijenta');
      var upit = Promise.resolve(c.rpc(ime, args)).then(function (res) {
        if (res && res.error) throw res.error;
        return res ? res.data : null;
      });
      var rok = new Promise(function (_, ne) { setTimeout(function () { ne(new Error('rok')); }, 10000); });
      return Promise.race([upit, rok]);
    });
  }
  function metrika(ime, params) {
    try { if (window.SokratMetrika) window.SokratMetrika.dogadaj(ime, params); } catch (e) { /* mjerenje nikad ne smeta */ }
  }
  function prijavljen() { return typeof SokratAuth !== 'undefined' && SokratAuth.getUser && SokratAuth.getUser() ? 1 : 0; }

  // ── sintetički predmet `objava:<uuid>` ─────────────────────────────────────────────────────
  function registriraj(o) {
    var sub = SokratCatalog.getSubject(o.predmet);
    if (!sub || !UUID.test(o.id)) return null;
    var key = 'objava:' + o.id;
    subjectDataMap[key] = {
      name: o.naslov,
      shortName: o.naslov,
      icon: 'fa-users',
      color: sub.color || '#6366f1',
      description: '',
      storageKey: key,          // napredak i sinkronizacija žive pod ovim ključem, kao `node:`
      lessons: [{ id: LEKCIJA, name: o.naslov }],
      _objava: true,
      _objavaId: o.id,
      _predmet: o.predmet
    };
    return key;
  }
  function zaboravi(id) {
    delete objave[id];
    delete subjectDataMap['objava:' + id];
  }
  /** Dohvati objavu i zapamti je; živu registrira. Baca grešku RPC-a. */
  function dohvati(id) {
    var g = generacija;
    return rpc('objava_citaj', { p_id: id }).then(function (o) {
      if (!o || !o.id) throw { code: 'P0002', message: 'objava_nema' };
      if (g !== generacija) return o;   // odgovor prethodnog računa se ne pamti
      if (o.stanje === 'ziva' && o.payload) { objave[o.id] = o; registriraj(o); }
      else { delete objave[o.id]; delete subjectDataMap['objava:' + o.id]; }
      return o;
    }, function (e) {
      if (g === generacija && vrstaGreske(e) === 'nemaObjave') zaboravi(id);
      throw e;
    });
  }
  /** Za hladan start (`#/subject/objava%3A…`). `false` = ne otvaraj. */
  function ensureRegistered(key) {
    var id = String(key).slice('objava:'.length);
    if (!UUID.test(id)) return Promise.resolve(false);
    return dohvati(id).then(function () { return !!subjectDataMap[key]; }, function () { return false; });
  }
  /** Sadržaj za `initStudyPage`. */
  function sadrzaj(id) {
    var spremno = objave[id] ? Promise.resolve(objave[id]) : dohvati(id);
    return spremno.then(function (o) {
      if (!o || !o.payload) throw new Error('objava_nema');
      return pripremiSlike(o.payload);
    });
  }

  // ── šav za proširenja (`SokratMreza.prosiri`) ───────────────────────────────────────────────
  // Zovu se pri SVAKOM crtanju, redom prijave:
  //   'popis-glava' fn(main, pogled)       prije popisa, praznog stanja, greške i učitavanja
  //   'redak'       fn(a, objava, pogled)  složen redak popisa, još NIJE u dokumentu
  //   'objava'      fn(main, objava, pogled)  samo živa objava, iznad „Prijavi" i admin-radnji
  //   'profil'      fn(main, profil, pogled)  javni profil, ispod glave; `pogled.bezObjava = true` skriva objave
  // ⚠️ `fn` ne smije SINKRONO zvati `osvjezi` (beskonačno crtanje); dohvaćeno se pamti, pa se tek onda zove.
  var prosirenja = { 'popis-glava': [], redak: [], objava: [], profil: [] };
  function prosiri(mjesto, fn) {
    if (!Object.prototype.hasOwnProperty.call(prosirenja, mjesto)) throw new TypeError('prosiri: nepoznato mjesto ' + mjesto);
    if (typeof fn !== 'function') throw new TypeError('prosiri: fn nije funkcija');
    if (prosirenja[mjesto].indexOf(fn) !== -1) return;
    prosirenja[mjesto].push(fn);
    if (pogled) crtaj();   // paketi stižu i kad je ekran već nacrtan
  }
  function pozovi(mjesto, a, b, c) {
    prosirenja[mjesto].forEach(function (fn) {
      try { fn(a, b, c); } catch (e) { console.warn('[mreza] prosirenje', mjesto, e); }
    });
  }

  // ── fokus preko precrtavanja ───────────────────────────────────────────────────────────────
  // Element s `data-fokus="<stabilan ključ>"` zadržava fokus, izbor i skrol kad se ekran (ili njegov dio)
  // nacrta iznova. Ako ga još nema (nadimak se čita), ključ čeka dok ga modul ne nacrta — osim ako
  // korisnik u međuvremenu fokusira drugo ili napusti ekran.
  var ceka = null;   // { kljuc, pogled, izbor, skrol }
  function kljucFokusa(e) { return e && e.getAttribute ? e.getAttribute('data-fokus') : null; }
  /** Zove se PRIJE pražnjenja `korijen`-a. */
  function zapamtiFokus(korijen) {
    var a = document.activeElement, k = kljucFokusa(a);
    if (k && korijen.contains(a)) ceka = { kljuc: k, pogled: pogled, izbor: [a.selectionStart, a.selectionEnd], skrol: a.scrollTop };
  }
  /** Zove se POSLIJE crtanja, i onog zakašnjelog. */
  function vratiFokus(smijeSkrol) {
    if (!ceka) return;
    if (ceka.pogled !== pogled || (typeof AppState !== 'undefined' && AppState.nav.page !== 'zajednica')) { ceka = null; return; }
    var root = document.getElementById('zajednicaRoot');
    var n = root && root.querySelector('[data-fokus="' + ceka.kljuc + '"]');
    if (!n) return;
    var c = ceka;
    ceka = null;
    n.focus({ preventScroll: !smijeSkrol });
    if (!c.izbor) return;
    if (c.izbor[0] != null) try { n.setSelectionRange(c.izbor[0], c.izbor[1]); } catch (e) { /* polje bez kursora */ }
    n.scrollTop = c.skrol;
  }
  /** Korisnik je zatražio polje koje možda još nije nacrtano. */
  function cekajFokus(kljuc) {
    var a = document.activeElement, k = kljucFokusa(a);
    if (k && k !== kljuc) a.blur();   // inače bi ga iduće crtanje vratilo umjesto traženog
    ceka = { kljuc: kljuc, pogled: pogled };
    vratiFokus(true);
  }
  function otkaziFokus(kljuc) { if (ceka && ceka.kljuc === kljuc) ceka = null; }

  // ── crtanje ────────────────────────────────────────────────────────────────────────────────
  function glava(naslov, ispod) {
    var h = el('header', 'profile-header mreza-glava');
    var d = el('div');
    d.appendChild(el('h1', null, naslov));
    if (ispod) d.appendChild(typeof ispod === 'string' ? el('p', 'profile-meta', ispod) : ispod);
    h.appendChild(d);
    return h;
  }
  /** Poveznica na zajednicu istog predmeta na drugom jeziku. Više njih istog imena razlikuje smjer. */
  function verzije(kamo, sub) {
    var druge = SokratCatalog.verzijeNaDrugomJeziku(sub);
    druge.forEach(function (d) {
      var smjer = druge.length > 1 ? (SokratCatalog.getProgram(SokratCatalog.placementsOf(d)[0].program) || {}).name : '';
      var put = { predmet: d.id };
      var a = el('a', 'mreza-verzija', jezikGradiva(SokratCatalog.uiLangOf(d)) + ': ' + d.name + (smjer ? ' (' + smjer + ')' : ''));
      a.href = routeFor('zajednica', put);
      a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('zajednica', put); });
      kamo.appendChild(a);
    });
  }
  function ukras(cls, datoteka) {   // slika bez značenja: čitač je preskače
    var i = el('img', cls);
    i.alt = '';
    i.decoding = 'async';
    i.src = 'assets/nacini/' + datoteka + '.webp';
    return i;
  }
  /** Glava žive objave: naslov i autor na naslovnici; bez slike (ili kad se ne učita) ostaje boja s knjigom. */
  function glavaMaterijala(o, sub) {
    var h = glava(o.naslov, potpisCvor(o));
    h.classList.add('mat-glava');
    if (sub) h.firstChild.insertBefore(el('p', 'mat-predmet', sub.name), h.firstChild.firstChild);
    h.insertBefore(ukras('mat-znak', 'learn'), h.firstChild);
    var slika = naslovnica(o);
    if (slika) h.insertBefore(slika, h.firstChild);
    return h;
  }
  function oblikBroja(n) {
    if (getUiLang() !== 'hr') return n === 1 ? 'one' : 'other';
    if (n % 10 === 1 && n % 100 !== 11) return 'one';
    return n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'few' : 'other';
  }
  /** Pločica jednog načina učenja: ime, broj stavki i predmet. */
  function plocicaNacina(mod, ime, broj, href, klik) {
    var a = el('a', 'mat-plocica');
    a.href = href;
    a.setAttribute('data-mod', mod);
    a.appendChild(el('span', 'mat-plocica__ime', ime));
    var k = el('span', 'mat-plocica__kol');
    k.appendChild(el('b', broj > 99 ? 'je-dug' : null, String(broj)));
    k.appendChild(el('small', null, t('mreza.kol.' + mod + '.' + oblikBroja(broj))));
    a.appendChild(k);
    a.appendChild(ukras('mat-plocica__slika', mod));
    a.addEventListener('click', function (e) { e.preventDefault(); klik(); });
    return a;
  }
  function gumb(cls, tekst, klik) {
    var b = el('button', 'cta-button ' + cls, tekst);
    b.type = 'button';
    b.addEventListener('click', klik);
    return b;
  }
  /** Kartica poruke: naslov + (neobavezno) tekst + gumbi. */
  function poruka(naslov, tekst, gumbi) {
    var k = el('div', 'profile-card profile-card--center mreza-poruka');
    k.setAttribute('role', 'status');
    k.appendChild(el('h2', null, naslov));
    if (tekst) k.appendChild(el('p', null, tekst));
    var w = el('div', 'mreza-gumbi');
    (gumbi || []).forEach(function (g) { w.appendChild(g); });
    k.appendChild(w);
    return k;
  }
  function natrag() { return gumb('secondary', t('mreza.back'), function () { goBack(); }); }
  function porukaGreske(vrsta, ponovi) {
    if (vrsta === 'nemaPredmeta') return poruka(t('mreza.noSubject'), '', [natrag()]);
    if (vrsta === 'nemaObjave') return poruka(t('mreza.noPost'), '', [natrag()]);
    return poruka(t(vrsta === 'limit' ? 'mreza.errLimit' : 'mreza.errLoad'), '',
      [gumb('primary', t('mreza.retry'), ponovi), natrag()]);
  }
  /** Redak koji vodi nekamo — ista kartica kao lekcija (`<a>` s pravom adresom, klik ide kroz `navigateTo`). */
  function redak(href, ikonaCls, naslov, podnaslovi, klik) {
    var a = el('a', 'lesson-card');
    a.href = href;
    var num = el('div', 'lesson-number');
    num.appendChild(ikona('fas ' + ikonaCls));
    a.appendChild(num);
    var info = el('div', 'lesson-info');
    info.appendChild(el('h3', null, naslov));
    podnaslovi.forEach(function (p) { if (p) info.appendChild(el('p', null, p)); });
    a.appendChild(info);
    a.appendChild(ikona('fas fa-chevron-right lesson-arrow'));
    a.addEventListener('click', function (e) { e.preventDefault(); klik(); });
    return a;
  }

  /** Poredak (Najnovije/Najbolje) + pretraga unutar zajednice. */
  function alati(v) {
    var w = el('div', 'mreza-alati');
    var seg = el('div', 'mreza-poredak seg');
    seg.setAttribute('role', 'group');
    seg.setAttribute('aria-label', t('mreza.sort.label'));
    [['novo', 'mreza.sort.new'], ['najbolje', 'mreza.sort.best']].forEach(function (p) {
      var b = gumb(v.poredak === p[0] ? 'primary' : 'secondary', t(p[1]), function () {
        if (v.poredak !== p[0]) promijeni(v, p[0], v.upit);
      });
      b.id = 'mrezaPoredak-' + p[0];
      b.setAttribute('data-fokus', b.id);   // mehanizam fokusa s M4 (`SokratMreza.fokus`)
      b.setAttribute('aria-pressed', v.poredak === p[0] ? 'true' : 'false');
      seg.appendChild(b);
    });
    w.appendChild(seg);
    var f = el('form', 'mreza-trazi');
    f.setAttribute('role', 'search');
    var u = el('input', 'auth-modal__input');
    u.id = 'mrezaUpit';
    u.setAttribute('data-fokus', u.id);
    u.type = 'search';
    u.maxLength = 80;
    u.autocomplete = 'off';
    u.placeholder = t('mreza.search.label');
    u.setAttribute('aria-label', t('mreza.search.label'));
    u.value = v.unos;
    u.addEventListener('input', function () { v.unos = u.value; });
    f.appendChild(u);
    var go = el('button', 'cta-button secondary mreza-trazi-gumb', t('mreza.search.go'));
    go.type = 'submit';
    go.id = 'mrezaTrazi';
    go.setAttribute('data-fokus', go.id);
    f.appendChild(go);
    if (v.upit) {
      var x = gumb('secondary mreza-ocisti', t('mreza.search.clear'), function () { cekajFokus('mrezaUpit'); promijeni(v, v.poredak, ''); });   // gumb nestaje s upitom → fokus ide u polje
      x.id = 'mrezaOcisti';
      x.setAttribute('data-fokus', x.id);
      f.appendChild(x);
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = v.unos.trim().slice(0, 80);
      if (q !== v.upit) promijeni(v, v.poredak, q);
    });
    w.appendChild(f);
    return w;
  }

  function noviPopis(predmet, sub, poredak, upit) {
    return { tip: 'popis', predmet: predmet, sub: sub, poredak: poredak, upit: upit, unos: upit,
      stavke: [], od: 0, ima: false, ucitava: false, greska: null };
  }
  /** Novi poredak ili upit = nov pogled od prve stranice; kasni odgovor starog se više ne crta. */
  function promijeni(v, poredak, upit) {
    izbori[v.predmet] = { poredak: poredak, upit: upit };
    pogled = noviPopis(v.predmet, v.sub, poredak, upit);
    pogled.izmjena = true;   // nije nov ulazak u zajednicu (mjerenje)
    ucitajStranicu(pogled);
  }

  function crtajPopis(main, v) {
    pozovi('popis-glava', main, v);
    if (v.greska !== 'nemaPredmeta') main.appendChild(alati(v));
    if (v.greska && !v.stavke.length) { main.appendChild(porukaGreske(v.greska, function () { ucitajStranicu(v); })); return; }
    if (v.ucitava && !v.stavke.length) { main.appendChild(ucitavanje()); return; }
    if (!v.stavke.length) {
      if (v.upit) {
        main.appendChild(poruka(t('mreza.search.none').replace('{q}', function () { return v.upit; }), '',
          [gumb('secondary', t('mreza.search.clear'), function () { promijeni(v, v.poredak, ''); })]));
        return;
      }
      main.appendChild(poruka(t('mreza.emptyTitle'), t('mreza.emptySub'),
        [gumb('primary', t('materials.title'), function () { navigateTo('materials'); })]));
      return;
    }
    var popis = el('div', 'mreza-popis');
    v.stavke.forEach(function (o) {
      var s = el('div', 'mreza-stavka');
      var veza = imaProfil(o);
      if (veza) {
        var g = el('div', 'mreza-stavka__glava');
        g.appendChild(avatar(o.autor));
        g.appendChild(autorVeza(o.autor));
        s.appendChild(g);
      }
      var a = karticaObjave(o, v.predmet, [veza ? potpisOstalo(o) : potpis(o), brojkeTekst(o.brojke)]);
      pozovi('redak', a, o, v);
      s.appendChild(a);
      popis.appendChild(s);
    });
    main.appendChild(popis);
    if (v.greska) {
      main.appendChild(porukaGreske(v.greska, function () { ucitajStranicu(v); }));
    } else if (v.ima) {
      var w = el('div', 'mreza-gumbi');
      var b = gumb('secondary mreza-jos', t(v.ucitava ? 'mreza.loading' : 'mreza.more'), function () { ucitajStranicu(v); });
      b.disabled = v.ucitava;
      w.appendChild(b);
      main.appendChild(w);
    }
  }

  function crtajObjavu(main, v) {
    if (v.greska) { main.appendChild(porukaGreske(v.greska, function () { ucitajObjavu(v); })); return; }
    var o = v.objava;
    if (!o) { main.appendChild(ucitavanje()); return; }
    if (o.stanje !== 'ziva' || !o.payload) {
      main.appendChild(poruka(t(o.stanje === 'povucena' ? 'mreza.withdrawn' : 'mreza.removed'),
        o.razlog ? t('mreza.reason').replace('{r}', o.razlog) : '', [natrag()]));
      return;
    }
    var ima = nacini(o.payload);
    var popis = el('div', 'mreza-popis mat-nacini');
    [['learn', 'nav.learn'], ['flashcards', 'nav.flashcards'], ['quiz', 'nav.quiz'], ['fill', 'nav.fill']].forEach(function (m) {
      if (!ima[m[0]]) return;
      var put = { subject: 'objava:' + o.id, lesson: LEKCIJA, section: m[0] };
      popis.appendChild(plocicaNacina(m[0], t(m[1]), ima[m[0]], routeFor('study', put), function () {
        if (!registriraj(o)) return;
        metrika('mreza_uci', { predmet: o.predmet, mod: m[0] });
        navigateTo('study', put);
      }));
    });
    main.appendChild(popis);
    // Opis ide ISPOD ulaza: na 320 px dug naslov inače gurne sve ulaze ispod ruba (phone ④).
    if (o.opis) main.appendChild(el('p', 'mreza-tekst mreza-opis', o.opis));
    pozovi('objava', main, o, v);
    if (!o.moja) {
      var w = el('div', 'mreza-gumbi');
      w.appendChild(gumb('secondary mreza-prijavi', t('mreza.prijava.button'), function () {
        if (window.SokratMrezaPrijava) window.SokratMrezaPrijava.otvori(o.id);
      }));
      main.appendChild(w);
    }
    adminRadnje(main, v, o);
  }

  /** Administrator uklanja i objavu koju nitko nije prijavio. Kod stiže lijeno i samo prijavljenom. */
  function adminRadnje(main, v, o) {
    if (!prijavljen() || typeof SokratLoad === 'undefined') return;
    SokratLoad.paket('mreza-admin').then(function () {
      if (!main.isConnected || !window.SokratMrezaUkloni) return;
      return window.SokratMrezaUkloni.dodaj(main, o, function () {
        zaboravi(o.id);
        if (pogled === v) ucitajObjavu(v);
      });
    }).catch(function (e) { console.warn('[loader]', e); });
  }

  function ucitavanje() {
    var p = el('p', 'mreza-ucitavanje', t('mreza.loading'));
    p.setAttribute('role', 'status');
    return p;
  }

  function crtaj() {
    var root = document.getElementById('zajednicaRoot');
    var v = pogled;
    if (!root || !v) return;
    zapamtiFokus(root);
    root.textContent = '';
    var main = el('main', 'profile-content w-full max-w-[860px] mx-auto');
    var o = v.objava;
    if (v.tip === 'objava' && o && o.stanje === 'ziva' && o.payload) {
      root.appendChild(glavaMaterijala(o, SokratCatalog.getSubject(o.predmet)));
      // Ulazak odozdo prema gore samo pri otvaranju. Ponovno crtanje (glas, sesija) ga NASTAVLJA, ne ponavlja.
      v.ulazOd = v.ulazOd || Date.now();
      var proslo = Date.now() - v.ulazOd;
      root.classList.toggle('mat-ulaz', proslo < 1200);
      root.style.setProperty('--mat-proslo', proslo + 'ms');
    } else if (v.tip === 'objava' && o) root.appendChild(glava(o.naslov, potpisCvor(o)));
    else if (v.sub) {
      var gl = glava(v.sub.name, [t('mreza.kicker'), jezikGradiva(SokratCatalog.uiLangOf(v.sub))].filter(Boolean).join(' · '));
      verzije(gl.firstChild, v.sub);
      root.appendChild(gl);
    }
    else root.appendChild(glava(t('mreza.title'), v.tip === 'sve' ? t('mreza.pick') : null));
    root.appendChild(main);   // prije punjenja: proširenja dobivaju `main` koji je već u dokumentu
    if (v.tip === 'popis') crtajPopis(main, v);
    else if (v.tip === 'sve') crtajSve(main);
    else if (v.tip === 'objava') crtajObjavu(main, v);
    else if (v.tip === 'rasprava') window.SokratMrezaRasprava.crtaj(main, v);   // M4/3: `mreza-rasprava.js`
    else main.appendChild(porukaGreske(v.greska));
    vratiFokus();
  }

  // ── tok ────────────────────────────────────────────────────────────────────────────────────
  function ucitajStranicu(v) {
    if (v.ucitava) return;
    v.ucitava = true;
    v.greska = null;
    crtaj();
    var od = v.od;
    // SVA četiri ključa: po imenima PostgREST bira novi potpis (dva ključa = stari, m2-objave.sql).
    rpc('zajednica_popis', { p_subject: v.predmet, p_offset: od, p_poredak: v.poredak, p_upit: v.upit || null }).then(function (d) {
      v.ucitava = false;
      var novi = (d && Array.isArray(d.objave)) ? d.objave : [];
      v.od = od + novi.length;
      // nova objava između dviju stranica pomakne odmak → ista stavka ne smije dvaput
      novi.forEach(function (o) {
        if (o && UUID.test(o.id) && !v.stavke.some(function (x) { return x.id === o.id; })) v.stavke.push(o);
      });
      v.ima = novi.length > 0 && v.od < (Number(d && d.ukupno) || 0);
      if (od === 0 && !v.izmjena && pogled === v) metrika('mreza_zajednica', { predmet: v.predmet, prijavljen: prijavljen() });
    }).catch(function (e) {
      v.ucitava = false;
      v.greska = vrstaGreske(e);
    }).then(function () { if (pogled === v) crtaj(); });
  }

  function ucitajObjavu(v) {
    v.ucitava = true;
    v.greska = null;
    v.objava = null;
    crtaj();
    dohvati(v.id).then(function (o) {
      // Adresa kaže jedan predmet, objava drugi → ne prikazuj tuđu pod krivim zaglavljem.
      if (o.predmet !== v.predmet) { v.greska = 'nemaObjave'; return; }
      v.objava = o;
    }).catch(function (e) { v.greska = vrstaGreske(e); }).then(function () {
      v.ucitava = false;
      if (pogled !== v) return;
      if (v.objava && !v.brojano) { v.brojano = true; metrika('mreza_objava', { predmet: v.predmet, prijavljen: prijavljen() }); }
      // ⚠️ `document.title` se ovdje NE dira: GA4 (uz pristanak) šalje naslov kao `page_title`, a naslov objave
      // je korisnički tekst. Vrijedi ruterov naslov (`syncTitle`): „Zajednica · <predmet>".
      crtaj();
    });
  }

  function initZajednica(data) {
    if (typeof AppState !== 'undefined' && AppState.nav.page !== 'zajednica') return;
    var predmet = String((data && data.predmet) || '');
    var id = data && data.objava ? String(data.objava) : '';
    var sub = SokratCatalog.getSubject(predmet) || null;
    var tema = data && data.rasprava ? (data.rasprava === true ? '' : String(data.rasprava)) : null;   // M4/3: popis (`''`) ili jedna
    // Ručna izmjena adrese okine i `popstate` i `hashchange` → isti ekran dvaput dok prvi još učitava.
    if (pogled && pogled.ucitava && pogled.predmet === predmet && (pogled.tip === 'rasprava') === (tema !== null)
      && (pogled.id || '') === (tema === null ? id.toLowerCase() : tema)) { crtaj(); return; }
    if (tema !== null && sub) { pogled = { tip: 'rasprava', predmet: predmet, sub: sub, id: tema }; crtaj(); return; }
    if (!predmet) { pogled = { tip: 'sve' }; crtaj(); return; }   // `#/zajednica` — popis zajednica, bez mreže
    if (!sub) { pogled = { tip: 'greska', greska: 'nemaPredmeta' }; crtaj(); return; }
    if (id) {
      if (!UUID.test(id)) { pogled = { tip: 'greska', greska: 'nemaObjave', sub: sub }; crtaj(); return; }
      pogled = { tip: 'objava', predmet: predmet, sub: sub, id: id.toLowerCase(), objava: null, greska: null };
      ucitajObjavu(pogled);
      return;
    }
    var izbor = izbori[predmet] || { poredak: 'novo', upit: '' };
    pogled = noviPopis(predmet, sub, izbor.poredak, izbor.upit);
    ucitajStranicu(pogled);
  }

  // ── popis zajednica `#/zajednica` (2/6): zajednica = predmet kataloga, grupirano po smjerovima ──
  function crtajSve(main) {
    SokratCatalog.faculties().forEach(function (f) {
      SokratCatalog.programsOf(f.id).forEach(function (p) {
        var predmeti = SokratCatalog.subjectsOf(p.id).slice().sort(function (a, b) {
          return (a.year - b.year) || (a.semester - b.semester);
        });
        if (!predmeti.length) return;
        main.appendChild(el('h2', BROWSE_SECTION_TITLE + ' mreza-smjer', [f.shortName || f.name, p.name].join(' · ')));
        var popis = el('div', 'mreza-popis');
        predmeti.forEach(function (s) {
          popis.appendChild(redak(routeFor('zajednica', { predmet: s.id }), s.icon || 'fa-book', s.name,
            [_yearFmt('year.name', s.year)], function () { navigateTo('zajednica', { predmet: s.id }); }));
        });
        main.appendChild(popis);
      });
    });
  }

  // ── promjena računa (zajednički uređaj): ništa dohvaćeno pod prethodnim računom ne smije ostati ──
  var generacija = 0;
  var slusaciRacuna = [];   // JEDINI izvor promjene računa za module mreže (`SokratMreza.naRacun`)
  /** `fn(noviId|null, stariId|null)`: poslije pražnjenja jezgre, prije ponovnog crtanja. */
  function naRacun(fn) { slusaciRacuna.push(fn); }
  var racun = (typeof SokratAuth !== 'undefined' && SokratAuth.getUser && (SokratAuth.getUser() || {}).id) || null;
  function naPromjenuRacuna(user) {
    var prije = racun;
    racun = (user && user.id) || null;
    if (racun === prije) return;                 // osvježenje tokena, ponovljeni SIGNED_IN
    // `izbori` (zapamćena pretraga i poredak) su TUĐI unos: bez pražnjenja ih sljedeća osoba na istom uređaju
    // vidi u polju, a zahtjev s tim upitom ide pod njezinim računom (nalaz 24.12.).
    if (prije) { generacija += 1; objave = Object.create(null); izbori = Object.create(null); }   // gost nema što ostaviti
    else if (!authSpreman) return;               // obnova spremljene sesije: prvi dohvat već nosi njezin token
    slusaciRacuna.forEach(function (fn) {
      try { fn(racun, prije); } catch (e) { console.warn('[mreza] naRacun', e); }
    });
    var v = pogled;
    if (!v) return;
    var root = document.getElementById('zajednicaRoot');
    if (v.tip !== 'popis' && v.tip !== 'objava') {   // stanje su ispraznili slušači; izvan stranice se ne dohvaća
      if (typeof AppState === 'undefined' || AppState.nav.page === 'zajednica') crtaj();
      else if (root) root.textContent = '';
      return;
    }
    pogled = null;                               // novi objekt: zakašnjeli odgovor puni samo stari
    if (root) root.textContent = '';
    initZajednica({ predmet: v.predmet, objava: v.id });   // izvan stranice zajednice ne radi ništa
  }
  if (typeof SokratAuth !== 'undefined' && SokratAuth.onChange) SokratAuth.onChange(naPromjenuRacuna);
  cekajPocetnoStanje();

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('sokrat:lang', function () { crtaj(); });   // precrtaj iz stanja, bez mreže
    document.addEventListener('focusin', function (e) { if (ceka && kljucFokusa(e.target) !== ceka.kljuc) ceka = null; });   // ne kradi fokus
  }

  window.initZajednica = initZajednica;
  window.SokratMreza = {
    ensureRegistered: ensureRegistered,
    sadrzaj: sadrzaj,
    slikaUrl: slikaUrl,
    prosiri: prosiri,
    pozovi: pozovi,   // samo za `js/mreza-profil.js` (mjesto 'profil')
    osvjezi: crtaj,
    naRacun: naRacun,
    rpc: rpc,
    alati: { el: el, gumb: gumb, ikona: ikona, datum: datum, potpis: potpis, prijavljen: prijavljen, porukaGreske: porukaGreske, vrstaGreske: vrstaGreske, metrika: metrika },
    // zajednički dijelovi za `js/mreza-profil.js` (isti paket, učitava se poslije ove datoteke)
    ui: { el: el, gumb: gumb, avatar: avatar, poruka: poruka, natrag: natrag, glava: glava, ucitavanje: ucitavanje, rpc: rpc, oblikBroja: oblikBroja,
      karticaObjave: karticaObjave, naslovnica: naslovnica, potpisOstalo: potpisOstalo, brojkeTekst: brojkeTekst, vrstaGreske: vrstaGreske,
      porukaGreske: porukaGreske, NADIMAK: NADIMAK, UUID: UUID },
    fokus: { zapamti: zapamtiFokus, vrati: vratiFokus, cekaj: cekajFokus, otkazi: otkaziFokus },   // za module koji sami docrtavaju
    _: { pripremiSlike: pripremiSlike, brojkeTekst: brojkeTekst, nacini: nacini, vrstaGreske: vrstaGreske, UUID: UUID }
  };
})();
