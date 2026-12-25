// ===== SOKRAT STUDY — „PITAJ O OVOME" IZ LEKCIJE (MREŽA 6/1, plan/MREZA.md §5) =====
//
// Paket `study`: ovdje je samo gumb i sastavljanje početka pitanja. Obrazac je `js/mreza-rasprava.js`
// (paket `mreza`), koji stiže tek na dodir. Ništa se ne objavljuje samo — upis je i dalje obrazac.
//
// ⚠️ Gradivo ide u obrazac ISKLJUČIVO kao vrijednost polja (`value`), nikad kao HTML.

(function () {
  'use strict';

  var NASLOV_MAX = 150, TEKST_MAX = 2000;   // granice RPC-a `rasprava_objavi`
  var povratak = null;                      // lekcija iz koje se upravo otišlo pitati

  var tr = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };

  // ── tekst iz gradiva → čist tekst ───────────────────────────────────────────────────────────
  // Samo POZNATE oznake: formula `P(Z<z)` nije tag i ne smije se pojesti.
  var UMETNUTE = /<\/?(?:b|i|u|s|em|strong|sub|sup|code|span|mark|small|font|a)(?:\s[^<>]*)?\/?>/gi;
  var BLOKOVI = /<\/?(?:br|p|div|ul|ol|li|table|thead|tbody|tr|td|th|h[1-6]|hr|pre|img)(?:\s[^<>]*)?\/?>/gi;
  var ENTITETI = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
  var ZNAKOVI = { times: '×', cdot: '·', div: '÷', pm: '±', le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', approx: '≈', to: '→', rightarrow: '→' };

  function formula(s) {
    return s.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '$1/$2')
      .replace(/\\(?:left|right)(?![a-z])/g, '')
      .replace(/\\([a-zA-Z]+)/g, function (_, n) {
        if (Object.prototype.hasOwnProperty.call(ZNAKOVI, n)) return ' ' + ZNAKOVI[n] + ' ';
        return /^(text|mathrm|mathbf|mathit|operatorname)$/.test(n) ? '' : n + ' ';
      })
      .replace(/\\[,;!: ]/g, ' ').replace(/\\([%$&#_{}])/g, '$1').replace(/[{}]/g, '');
  }

  function cisto(s) {
    return String(s == null ? '' : s)
      .replace(UMETNUTE, '').replace(BLOKOVI, ' ')
      .replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]|\$\$([\s\S]*?)\$\$/g, function (_, a, b, c) { return formula(a || b || c || ''); })
      .replace(/&(?:lt|gt|amp|quot|#39|nbsp);/g, function (e) { return ENTITETI[e]; })
      .replace(/_{3,}/g, '___')
      .replace(/\s+/g, ' ').trim();
  }

  function skrati(s, max) {
    if (s.length <= max) return s;
    var r = s.slice(0, max - 1).replace(/[\uD800-\uDBFF]$/, '');
    var razmak = r.lastIndexOf(' ');
    if (razmak > max / 2) r = r.slice(0, razmak);
    return r.replace(/\s+$/, '') + '…';
  }

  // ── gdje smo ────────────────────────────────────────────────────────────────────────────────
  /** Predmet KATALOGA ili `null`: osobni materijal i tuđa snimka nemaju zajednicu predmeta. */
  function predmet() {
    var id = AppState.nav.subject;
    var meta = (typeof subjectDataMap !== 'undefined') ? subjectDataMap[id] : null;
    if (!meta || meta._node || meta._objava) return null;
    return (typeof SokratCatalog !== 'undefined' && SokratCatalog.getSubject(id)) ? { id: id, meta: meta } : null;
  }
  function kljucLekcije() { return AppState.nav.subject + '|' + AppState.nav.lesson; }
  /** Je li na ekranu baš ta lekcija. Poslije neuspjelog učitavanja `AppState` već kaže novu, a DOM drži staru. */
  function naEkranu() { return ucitanaLekcija === kljucLekcije(); }

  var NACINI = {
    learn: ['nav.learn', function (gumb) {
      var card = gumb.closest('.learn-card');
      var kat = card && AppState.nav.data && AppState.nav.data[card.dataset.category];
      return kat ? { pojam: kat.name } : null;
    }],
    flashcards: ['nav.flashcards', function () {
      var c = AppState.cards.deck && AppState.cards.deck[AppState.cards.index];
      return c ? { pojam: c.question, kategorija: c.categoryName } : null;
    }],
    quiz: ['nav.quiz', function () {
      var q = AppState.quiz.questions && AppState.quiz.questions[AppState.quiz.index];
      return q ? { pojam: q.question, kategorija: q.categoryName } : null;
    }],
    fill: ['nav.fill', function () {
      var q = AppState.fill.questions && AppState.fill.questions[AppState.fill.index];
      return q ? { pojam: q.sentence, kategorija: q.categoryName } : null;
    }]
  };

  function pocetak(nacin, gumb, p) {
    var lekcije = p.meta.lessons || [];
    var l = lekcije.filter(function (x) { return x.id === AppState.nav.lesson; })[0];
    var lekcija = l ? l.name : tr('lesson.fallback');
    var s = NACINI[nacin][1](gumb) || { pojam: lekcija };
    var puni = cisto(s.pojam) || cisto(lekcija);
    var naslov = puni.length < 5 ? tr('pitaj.kratki').replace('{x}', function () { return puni; }) : skrati(puni, NASLOV_MAX);
    var gdje = tr(NACINI[nacin][0]);
    var kategorija = cisto(s.kategorija);
    if (kategorija) gdje += ' · ' + kategorija;
    var tekst = tr('pitaj.izvor').replace('{l}', function () { return cisto(lekcija); }).replace('{n}', function () { return gdje; });
    if (puni.length > NASLOV_MAX) tekst += '\n\n' + puni;   // skraćen naslov ne smije pojesti pitanje
    return { predmet: p.id, naslov: naslov, tekst: skrati(tekst, TEKST_MAX - 2) + '\n\n', kljuc: [kljucLekcije(), nacin, puni].join('|') };
  }

  // ── dodir ───────────────────────────────────────────────────────────────────────────────────
  function pitaj(nacin, gumb) {
    var p = predmet();
    if (!p || !naEkranu()) return;
    var z = pocetak(nacin, gumb, p);
    var lekcija = kljucLekcije();
    gumb.disabled = true;
    SokratLoad.paket('mreza').then(function () {
      // Paket je stigao kasno, a korisnik je već drugdje → ne otimaj mu ekran.
      if (AppState.nav.page !== 'study' || kljucLekcije() !== lekcija || !naEkranu()) return;
      povratak = { kljuc: lekcija, section: AppState.nav.section, y: window.scrollY };
      window.SokratMrezaRasprava.otvoriObrazac(p.id, z);
      navigateTo('zajednica', { predmet: p.id, rasprava: true });
      if (typeof SokratAuth === 'undefined' || SokratAuth.getUser()) return;
      // Google prijava učita stranicu ispočetka: početak pitanja mora preživjeti (`navigation.js`).
      try {
        sessionStorage.setItem('sokrat-pitaj', JSON.stringify(Object.assign({ kada: Date.now(), ucitanje: performance.timeOrigin }, z)));
      } catch (e) { /* privatni način: ostaje prijava bez ponovnog učitavanja */ }
      SokratAuth.openModal();
      // Tek POSLIJE openModal: na drugom jeziku on prozor gradi iznova.
      var prozor = document.getElementById('authModal');
      if (prozor) prozor.addEventListener('sokrat-modal:close', odustajanje, { once: true });
    }).catch(pakerPao).then(function () { gumb.disabled = false; });
  }

  /** Prozor prijave zatvoren bez prijave = odustao je: početak pitanja ne smije iskočiti kasnije (ni drugom
   *  korisniku). Uz poslan potvrdni mail prijava tek slijedi — isto pravilo kao u `js/connect-ai.js`. */
  function odustajanje() {
    var prozor = document.getElementById('authModal');
    if (SokratAuth.getUser() || (prozor && prozor.getAttribute('data-ceka-mail'))) return;
    try { sessionStorage.removeItem('sokrat-pitaj'); } catch (e) { /* privatni način */ }
  }

  // ── povratak na isto mjesto (`js/ruter.js`) ─────────────────────────────────────────────────
  /**
   * Smije li se lekcija samo ponovno POKAZATI. `povratak` nastaje samo dok je ta lekcija na ekranu
   * (`naEkranu` u `pitaj`), a svako uspjelo učitavanje ga briše (`osvjezi`). Sam `ucitanaLekcija` ovdje
   * je već `null` — `navigateTo` ga prazni pri odlasku u zajednicu.
   */
  function smijeNatrag(d) {
    return !!povratak && povratak.kljuc === d.subject + '|' + d.lesson && povratak.kljuc === kljucLekcije()
      && (d.section || 'home') === povratak.section && AppState.nav.section === povratak.section;
  }
  function vratiSkrol() {
    var y = povratak ? povratak.y : 0;
    // Potrošeno: drugi događaj istog koraka (`hashchange`) zatječe učitanu lekciju i isti mod (`js/ruter.js`).
    povratak = null;
    var skoci = function () { window.scrollTo({ top: y, behavior: 'instant' }); };
    skoci();
    requestAnimationFrame(skoci);
  }

  // ── gumbi ───────────────────────────────────────────────────────────────────────────────────
  function redak(nacin) {
    var red = document.createElement('div');
    red.className = 'pitaj-red';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pitaj-gumb';
    var i = document.createElement('i');
    i.className = 'fas fa-circle-question';
    i.setAttribute('aria-hidden', 'true');
    var natpis = document.createElement('span');
    natpis.setAttribute('data-i18n', 'pitaj.gumb');
    natpis.textContent = tr('pitaj.gumb');
    b.appendChild(i);
    b.appendChild(natpis);
    b.addEventListener('click', function () { pitaj(nacin, b); });
    red.appendChild(b);
    return red;
  }

  var MJESTA = { flashcards: '#flashcards .flashcard-container', quiz: '#quizGame', fill: '#fill .fill-container' };

  function dodajULearn() {
    if (!predmet()) return;
    document.querySelectorAll('#learnContent .learn-card').forEach(function (card) {
      if (!card.querySelector('.pitaj-red')) card.appendChild(redak('learn'));
    });
  }

  /** Zove `initStudyPage` pri svakom učitavanju lekcije. */
  function osvjezi() {
    povratak = null;
    var ima = !!predmet();
    Object.keys(MJESTA).forEach(function (nacin) {
      var mjesto = document.querySelector(MJESTA[nacin]);
      if (!mjesto) return;
      var red = mjesto.querySelector('.pitaj-red');
      if (!red) red = mjesto.appendChild(redak(nacin));
      red.hidden = !ima;
    });
    dodajULearn();
  }

  // Learn se crta iznova (`renderLearnContent`) i mimo učitavanja lekcije.
  var learn = document.getElementById('learnContent');
  if (learn) new MutationObserver(dodajULearn).observe(learn, { childList: true });

  window.SokratPitaj = { osvjezi: osvjezi, smijeNatrag: smijeNatrag, vratiSkrol: vratiSkrol, cisto: cisto };
})();
