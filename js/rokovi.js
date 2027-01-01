// ===== SOKRAT STUDY — ROKOVI / MOJ STUDIJ / MERLIN (sučelje; pravila su u js/rokovi-jezgra.js) =====
//
// Jedna stranica (`#/rokovi`, `#/rokovi/studij`, `#/rokovi/merlin`) za prijavljene korisnike. Podatke daje
// Sokratov API (GET /v1/merlin). Supabase pristupni token ide API-ju samo jednom, na POST /v1/session,
// koji ga mijenja za vlastiti 15-minutni token (sa1.) što Supabase nikad ne bi prihvatio; dalje ide samo on.
// Tokeni se čitaju tek pri pozivu, idu samo u zaglavlje, kes je samo u memoriji i nikad se ne zapisuje,
// ne logira ni ne stavlja u adresu.
//
// ⚠️ Sav tekst iz podataka (naslovi, kolegiji, grupe) ide ISKLJUČIVO kroz `textContent`; adrese kroz
// `SokratBlocks.safeUrl` (jezgra ih već suzi na https://moodle.srce.hr/). Nigdje `innerHTML`.

(function () {
  'use strict';

  var R = window.SokratRokovi;
  var API = 'https://naxjubnedhrbhsuasayu.supabase.co/functions/v1/sokrat-api';
  var TABOVI = ['rokovi', 'studij', 'merlin'];

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var fmt = function (k, o) { return t(k).replace(/\{(\w+)\}/g, function (_, x) { return o[x] != null ? o[x] : ''; }); };
  var lang = function () { var l = typeof window.getUiLang === 'function' ? window.getUiLang() : 'en'; return (l === 'hr' || l === 'it' || l === 'de') ? l : 'en'; };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  var safeUrl = function (u) { return window.SokratBlocks && window.SokratBlocks.safeUrl ? window.SokratBlocks.safeUrl(u) : ''; };

  // stanje stranice; `data` = zadnji uspješan odgovor, `greska` = '' | 'failed' | 'not_enabled'
  var S = { tab: 'rokovi', data: null, greska: '', sig: '', unos: { cal: '', answer: '', year: '' }, pretplacen: false };

  // ── API ────────────────────────────────────────────────────────────────────────────────────
  function klijent() {
    return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null;
  }
  function prijavljen() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? !!SokratAuth.getUser() : false; }

  function ApiError(status, code) { this.status = status; this.code = code; }

  function pristup(osvjezi) {
    var c = klijent();
    if (!c) return Promise.resolve(null);
    var p = osvjezi ? c.auth.refreshSession().then(function (r) { return r.data && r.data.session; })
      : c.auth.getSession().then(function (r) { return r.data && r.data.session; });
    return p.then(function (s) { return s ? s.access_token : null; }, function () { return null; });
  }

  // Kratkotrajni API token (sa1.), samo u memoriji. Supabase token ide API-ju samo na POST /v1/session.
  // `kes` = { token, expiresAt } | null; `bezKljuca` = API još nema SESSION_KEY (503), pa se šalje Supabase token.
  var kes = null;
  var bezKljuca = false;
  var traziSesiju = null;
  // Kes pripada jednom korisniku: odjava ili prijava drugim računom ga baca (nikad tuđi token).
  var kesZa = null;
  function trenutniKorisnik() {
    var u = (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null;
    return u && u.id ? String(u.id) : null;
  }
  function uskladiKorisnika() {
    var uid = trenutniKorisnik();
    if (uid !== kesZa) { kes = null; bezKljuca = false; traziSesiju = null; kesZa = uid; }
    return uid;
  }

  function dohvatiSesiju(supa) {
    if (traziSesiju) return traziSesiju;
    var za = kesZa;
    traziSesiju = fetch(API + '/v1/session', { method: 'POST', headers: { Authorization: 'Bearer ' + supa } })
      .catch(function () { throw new ApiError(0, 'offline'); })
      .then(function (res) {
        if (res.status === 503) { bezKljuca = true; return supa; }
        if (!res.ok) throw new ApiError(res.status, 'error');
        return res.json().catch(function () { return null; }).then(function (j) {
          var s = R.parseSession(j);
          if (!s) throw new ApiError(res.status, 'error');
          if (za !== kesZa) throw new ApiError(401, 'unauthorized');   // korisnik se u međuvremenu promijenio
          kes = s;
          return s.token;
        });
      })
      .then(function (tok) { traziSesiju = null; return tok; }, function (e) { traziSesiju = null; throw e; });
    return traziSesiju;
  }

  /** Token za API: kesirani sa1. dok vrijedi, inače nova razmjena; `osvjezi` ga baca i traži novu Supabase sesiju. */
  function apiToken(osvjezi) {
    if (!uskladiKorisnika()) { kes = null; return Promise.resolve(null); }
    if (osvjezi) kes = null;
    if (!osvjezi && R.sessionUsable(kes)) return Promise.resolve(kes.token);
    return pristup(!!osvjezi).then(function (supa) {
      if (!supa) return null;
      if (bezKljuca) return supa;
      return dohvatiSesiju(supa);
    });
  }

  function posalji(method, put, body, token) {
    var h = { Authorization: 'Bearer ' + token };
    if (body !== undefined) h['Content-Type'] = 'application/json';
    return fetch(API + put, { method: method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) })
      .catch(function () { throw new ApiError(0, 'offline'); });
  }

  /** Jedan poziv; na 401 jednom baci kes i osvježi sesiju. Greška je ApiError s kodom API-ja. */
  function api(method, put, body) {
    return apiToken(false).then(function (token) {
      if (!token) throw new ApiError(401, 'unauthorized');
      return posalji(method, put, body, token);
    }).then(function (res) {
      if (res.status !== 401) return res;
      return apiToken(true).then(function (token) {
        if (!token) return res;
        return posalji(method, put, body, token);
      });
    }).then(function (res) {
      if (res.status === 204) return null;
      return res.json().catch(function () { return null; }).then(function (j) {
        if (!res.ok) throw new ApiError(res.status, j && typeof j.error === 'string' ? j.error : 'error');
        return j;
      });
    });
  }

  function tekstGreske(e) {
    var code = e instanceof ApiError ? e.code : 'error';
    var k = 'rokovi.err.' + code;
    return t(t(k) !== k ? k : 'rokovi.err.error');
  }

  function ucitaj() {
    if (!prijavljen()) return Promise.resolve();
    return api('GET', '/v1/merlin').then(function (j) {
      S.data = R.normalizeMerlin(j);
      S.greska = '';
    }, function (e) {
      S.greska = (e instanceof ApiError && e.code === 'merlin_not_enabled') ? 'not_enabled' : 'failed';
    }).then(function () { crtaj(false); });
  }

  // ── pomoćni dijelovi sučelja ───────────────────────────────────────────────────────────────
  function link(href, tekst, cilj) {
    var a = el('a', null, tekst);
    var h = safeUrl(href);
    if (!h) return el('span', null, tekst);
    a.href = h;
    if (cilj) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  }
  function gumb(tekst, cls, onclick) {
    var b = el('button', cls || 'rokovi-gumb', tekst);
    b.type = 'button';
    if (onclick) b.addEventListener('click', onclick);
    return b;
  }
  function polje(tag, id, labelKljuc, vrijednost) {
    var wrap = el('div', 'rokovi-polje');
    var l = el('label', null, t(labelKljuc));
    l.htmlFor = id;
    var i = document.createElement(tag);
    i.id = id;
    i.setAttribute('autocomplete', 'off');
    i.spellcheck = false;
    if (vrijednost) i.value = vrijednost;
    wrap.appendChild(l);
    wrap.appendChild(i);
    return { wrap: wrap, input: i, label: l };
  }

  function dueText(iso) {
    var p = R.dueParts(iso, lang());
    return p ? fmt('rokovi.due', p) : '';
  }

  function sittingLine(s) {
    var vrijeme = s.from ? (s.to ? fmt('rokovi.sittingRange', { from: s.from, to: s.to }) : s.from) : null;
    return fmt('rokovi.sitting', { line: [s.group, vrijeme, s.room].filter(Boolean).join(' · ') });
  }

  // ── Rokovi ─────────────────────────────────────────────────────────────────────────────────
  function skupina(naslovKljuc, popis, studij, hitno) {
    if (!popis.length) return null;
    var sec = el('section', 'rokovi-skupina');
    sec.appendChild(el('h2', 'rokovi-h2', t(naslovKljuc)));
    var ul = el('ul', 'rokovi-popis');
    popis.forEach(function (d, i) {
      var li = el('li', 'rokovi-stavka');
      var tijelo = el('div', 'rokovi-tijelo');
      tijelo.appendChild(el('strong', 'rokovi-naslov', d.title));
      var kolegij = R.courseLabel(d.course, studij);
      if (kolegij) tijelo.appendChild(el('small', 'rokovi-meta', kolegij));
      // Crveno je samo prvi rok koji istječe danas: jedina stvar na ekranu koja zaista žuri.
      tijelo.appendChild(el('small', 'rokovi-meta' + (hitno && i === 0 ? ' rokovi-hitno' : ''), dueText(d.dueAt)));
      if (d.ownGroup) {
        var g = el('small', 'rokovi-meta');
        g.appendChild(el('strong', null, fmt('rokovi.ownGroup', { group: d.ownGroup, time: R.formatClock(d.dueAt, lang()) })));
        tijelo.appendChild(g);
      } else if (d.groups) {
        tijelo.appendChild(el('small', 'rokovi-meta', fmt('rokovi.byGroup', {
          list: d.groups.map(function (x) { return x.group + ' ' + R.formatClock(x.dueAt, lang()); }).join(', ')
        })));
      }
      if (d.sitting && d.sitting.kind === 'own') {
        var s = el('small', 'rokovi-meta');
        s.appendChild(el('strong', null, sittingLine(d.sitting)));
        var posted = R.shortDateParts(d.sitting.postedAt, lang());
        s.appendChild(document.createTextNode(' ' + t('rokovi.sittingSource') + (posted ? ' ' + fmt('rokovi.sittingPosted', posted) : '')));
        tijelo.appendChild(s);
      } else if (d.sitting && d.sitting.kind === 'listed') {
        var l = el('small', 'rokovi-meta', t('rokovi.listed') + ' ');
        l.appendChild(link(d.sitting.url, t('rokovi.listedLink'), true));
        tijelo.appendChild(l);
      }
      li.appendChild(tijelo);
      if (d.url) {
        var a = link(d.url, t('rokovi.open'), true);
        a.className = 'rokovi-otvori';
        li.appendChild(a);
      }
      ul.appendChild(li);
    });
    sec.appendChild(ul);
    return sec;
  }

  function crtajRokove(korijen) {
    var g = R.groupDeadlines(S.data.deadlines);
    var nista = !g.today.length && !g.week.length && !g.later.length;
    if (nista) {
      var k = el('div', 'rokovi-kartica');
      k.appendChild(el('p', null, t(S.data.links.length ? 'rokovi.none.empty' : 'rokovi.none.nolink')));
      if (!S.data.links.length) {
        var a = el('a', 'rokovi-gumb', t('rokovi.connect'));
        a.href = '#/rokovi/merlin';
        k.appendChild(a);
      }
      korijen.appendChild(k);
    }
    [['rokovi.group.today', g.today, true], ['rokovi.group.week', g.week, false], ['rokovi.group.later', g.later, false]].forEach(function (x) {
      var s = skupina(x[0], x[1], S.data.studies, x[2]);
      if (s) korijen.appendChild(s);
    });
  }

  // ── Moj studij ─────────────────────────────────────────────────────────────────────────────
  function crtajStudij(korijen) {
    var s = S.data.studies;
    if (!s) {
      var k = el('div', 'rokovi-kartica');
      k.appendChild(el('p', null, t('rokovi.studies.none')));
      var a = el('a', 'rokovi-gumb', t('rokovi.studies.go'));
      a.href = '#/rokovi/merlin';
      k.appendChild(a);
      korijen.appendChild(k);
      return;
    }
    var kartica = el('div', 'rokovi-kartica');
    var dl = el('dl', 'rokovi-cinjenice');
    [['rokovi.studies.university', s.university], ['rokovi.studies.faculty', s.faculty],
      ['rokovi.studies.programme', s.programme.length ? s.programme.join(', ') : null]].forEach(function (r) {
      if (!r[1]) return;
      dl.appendChild(el('dt', null, t(r[0])));
      dl.appendChild(el('dd', null, r[1]));
    });
    kartica.appendChild(dl);
    korijen.appendChild(kartica);
    korijen.appendChild(el('h2', 'rokovi-h2', t('rokovi.studies.courses')));
    var ul = el('ul', 'rokovi-popis');
    s.courses.forEach(function (c) {
      var li = el('li', 'rokovi-stavka');
      var tijelo = el('div', 'rokovi-tijelo');
      tijelo.appendChild(el('strong', 'rokovi-naslov', c.name));
      if (c.isvu) tijelo.appendChild(el('small', 'rokovi-meta', fmt('rokovi.course.isvu', { code: c.isvu })));
      li.appendChild(tijelo);
      li.appendChild(el('span', 'rokovi-oznaka' + (c.hasSet ? ' rokovi-oznaka--da' : ''), t(c.hasSet ? 'rokovi.course.hasSet' : 'rokovi.course.noSet')));
      ul.appendChild(li);
    });
    korijen.appendChild(ul);
  }

  // ── Merlin ─────────────────────────────────────────────────────────────────────────────────
  function statusTekst(l) {
    var s = R.linkStatus(l);
    if (s.key === 'ok') return fmt('rokovi.status.ok', { ago: s.ago.unit === 'now' ? t('rokovi.ago.now') : fmt('rokovi.ago.' + s.ago.unit, { n: s.ago.n }) });
    return t('rokovi.status.' + s.key);
  }

  function radi(zauzeto, poruka, f) {
    zauzeto(true);
    poruka('');
    return f().then(function () { return ucitaj(); }, function (e) {
      poruka(e instanceof ApiError && e.status === 429 && e.code === 'too_soon' ? t('rokovi.syncSoon') : tekstGreske(e));
    }).then(function () { zauzeto(false); });
  }

  function crtajVezu(l) {
    var box = el('div', 'rokovi-veza');
    var p = el('p', 'rokovi-veza-stanje ' + (l.status === 'ok' ? 'rokovi-ok' : 'rokovi-upozorenje'));
    p.appendChild(el('strong', null, statusTekst(l)));
    box.appendChild(p);
    var poruka = el('p', 'rokovi-greska');
    poruka.setAttribute('role', 'alert');
    poruka.hidden = true;
    var redak = el('div', 'rokovi-gumbi');
    var osvjezi, odspoji;
    var zauzeto = function (on) { osvjezi.disabled = on; odspoji.disabled = on; };
    var javi = function (m) { poruka.textContent = m; poruka.hidden = !m; };
    osvjezi = gumb(t('rokovi.refresh'), 'rokovi-gumb', function () {
      radi(zauzeto, javi, function () { return api('POST', '/v1/merlin/sync'); });
    });
    odspoji = gumb(t('rokovi.disconnect'), 'rokovi-gumb rokovi-gumb--tih', function () {
      var potvrda = typeof window.askConfirm === 'function'
        ? window.askConfirm({ title: t('rokovi.disconnect.q'), message: t('rokovi.disconnect.m'), confirmText: t('rokovi.disconnect'), cancelText: t('rokovi.cancel'), danger: true })
        : Promise.resolve(true);
      potvrda.then(function (ok) {
        if (ok) radi(zauzeto, javi, function () { return api('DELETE', '/v1/merlin?kind=' + encodeURIComponent(l.kind)); });
      });
    });
    redak.appendChild(osvjezi);
    redak.appendChild(odspoji);
    box.appendChild(redak);
    box.appendChild(poruka);
    return box;
  }

  function karticaKalendara(veza) {
    var k = el('section', 'rokovi-kartica');
    var h = el('h2', 'rokovi-h2', t('rokovi.cal.title') + ' ');
    h.appendChild(el('span', 'rokovi-oznaka rokovi-oznaka--da', t('rokovi.cal.rec')));
    k.appendChild(h);
    k.appendChild(el('p', null, t('rokovi.cal.d')));
    if (veza) k.appendChild(crtajVezu(veza));
    var ol = el('ol', 'rokovi-koraci');
    ['s1', 's2', 's3', 's4'].forEach(function (s) { ol.appendChild(el('li', null, t('rokovi.cal.' + s))); });
    k.appendChild(ol);
    var f = polje('input', 'rokoviCal', veza ? 'rokovi.cal.labelNew' : 'rokovi.cal.labelPaste', S.unos.cal);
    f.input.type = 'url';
    f.input.placeholder = 'https://moodle.srce.hr/...';
    f.input.addEventListener('input', function () { S.unos.cal = f.input.value; spoji.disabled = busy || !f.input.value.trim(); });
    k.appendChild(f.wrap);
    var poruka = el('p', 'rokovi-greska');
    poruka.setAttribute('role', 'alert');
    poruka.hidden = true;
    k.appendChild(poruka);
    var busy = false;
    var spoji = gumb(t('rokovi.cal.connect'), 'rokovi-gumb', function () {
      var url = f.input.value;
      if (!R.looksLikeCalendarLink(url)) { poruka.textContent = t('rokovi.cal.bad'); poruka.hidden = false; return; }
      busy = true;
      spoji.disabled = true;
      spoji.textContent = t('rokovi.connecting');
      poruka.hidden = true;
      api('PUT', '/v1/merlin/calendar', { url: url.trim() }).then(function () {
        S.unos.cal = '';
        return ucitaj();
      }, function (e) {
        poruka.textContent = tekstGreske(e);
        poruka.hidden = false;
        busy = false;
        spoji.disabled = false;
        spoji.textContent = t('rokovi.cal.connect');
      });
    });
    spoji.disabled = !S.unos.cal.trim();
    var p = el('p', 'rokovi-gumbi');
    p.appendChild(spoji);
    k.appendChild(p);
    return k;
  }

  function citajPending() {
    try { return R.pendingFresh(JSON.parse(localStorage.getItem(R.PENDING_KEY) || 'null')); } catch (e) { return null; }
  }

  function karticaPristupa(veza) {
    var k = el('section', 'rokovi-kartica');
    k.appendChild(el('h2', 'rokovi-h2', t('rokovi.tok.title')));
    k.appendChild(el('p', null, t('rokovi.tok.d')));
    if (veza) k.appendChild(crtajVezu(veza));
    var godine = R.yearOptions();
    var fg = polje('select', 'rokoviYear', 'rokovi.tok.year');
    godine.forEach(function (g) { var o = el('option', null, g.replace('-', '/')); o.value = g; fg.input.appendChild(o); });
    fg.input.value = S.unos.year || godine[0];
    fg.input.addEventListener('change', function () { S.unos.year = fg.input.value; });
    k.appendChild(fg.wrap);

    var krenuo = citajPending() !== null;
    var poruka = el('p', 'rokovi-greska');
    poruka.setAttribute('role', 'alert');
    poruka.hidden = true;
    var upute = el('div', 'rokovi-upute');
    upute.hidden = !krenuo;
    if (!krenuo) k.appendChild(el('p', 'rokovi-sitno', t('rokovi.tok.browsers')));

    var start = gumb(t('rokovi.tok.start'), 'rokovi-gumb rokovi-gumb--drugi', function () {
      poruka.hidden = true;
      // Ista kartica, bez skočnog prozora: Safari blokira novi prozor, a jedna kartica čuva Network zapis
      // alata za razvojnike kroz cijelu prijavu. Prijava na čekanju čeka u localStorageu dok se ne vratiš.
      api('POST', '/v1/merlin/passport').then(function (j) {
        var p = { year: fg.input.value, passport: String(j && j.passport || ''), at: Date.now() };
        if (!p.passport) throw new ApiError(0, 'error');
        try { localStorage.setItem(R.PENDING_KEY, JSON.stringify(p)); } catch (e) { /* provjera niže javlja jasnu poruku */ }
        window.location.assign(R.launchUrl(p.year, p.passport, R.URL_SCHEME));
      }, function (e) { poruka.textContent = tekstGreske(e); poruka.hidden = false; });
    });
    var pr = el('p', 'rokovi-gumbi');
    pr.appendChild(start);
    k.appendChild(pr);

    upute.appendChild(el('p', null, t('rokovi.tok.intro')));
    var ul = el('ul', 'rokovi-koraci');
    [['firefoxB', 'firefox'], ['chromeB', 'chrome'], ['safariB', 'safari']].forEach(function (x) {
      var li = el('li');
      li.appendChild(el('strong', null, t('rokovi.tok.' + x[0])));
      li.appendChild(document.createTextNode(' ' + t('rokovi.tok.' + x[1])));
      ul.appendChild(li);
    });
    upute.appendChild(ul);
    upute.appendChild(el('p', null, t('rokovi.tok.back')));
    var fa = polje('textarea', 'rokoviAnswer', 'rokovi.tok.answer', S.unos.answer);
    fa.input.placeholder = t('rokovi.tok.answerPh');
    var poslati = gumb(t('rokovi.connect'), 'rokovi-gumb', function () {
      var p = citajPending();
      if (!p || !R.isOwnLaunchAnswer(fa.input.value, p.year, p.passport)) {
        poruka.textContent = t('rokovi.tok.bad');
        poruka.hidden = false;
        return;
      }
      poslati.disabled = true;
      poslati.textContent = t('rokovi.connecting');
      poruka.hidden = true;
      api('PUT', '/v1/merlin/token', { answer: fa.input.value.trim(), passport: p.passport, year: p.year }).then(function () {
        try { localStorage.removeItem(R.PENDING_KEY); } catch (e) { /* nema pohrane */ }
        S.unos.answer = '';
        return ucitaj();
      }, function (e) {
        poruka.textContent = tekstGreske(e);
        poruka.hidden = false;
        poslati.disabled = false;
        poslati.textContent = t('rokovi.connect');
      });
    });
    poslati.disabled = !S.unos.answer.trim();
    fa.input.addEventListener('input', function () { S.unos.answer = fa.input.value; poslati.disabled = !fa.input.value.trim(); });
    upute.appendChild(fa.wrap);
    var pp = el('p', 'rokovi-gumbi');
    pp.appendChild(poslati);
    upute.appendChild(pp);
    k.appendChild(upute);
    k.appendChild(poruka);
    return k;
  }

  function crtajMerlin(korijen) {
    korijen.appendChild(el('p', 'rokovi-napomena', t('rokovi.merlin.notice')));
    var veza = function (v) { return S.data ? S.data.links.filter(function (l) { return l.kind === v; })[0] : null; };
    korijen.appendChild(karticaKalendara(veza('calendar')));
    korijen.appendChild(karticaPristupa(veza('token')));
  }

  // ── okvir ──────────────────────────────────────────────────────────────────────────────────
  function traka() {
    var nav = el('nav', 'rokovi-tabovi');
    nav.setAttribute('aria-label', t('rokovi.nav'));
    var imena = { rokovi: 'rokovi.tab.deadlines', studij: 'rokovi.tab.studies', merlin: 'rokovi.tab.merlin' };
    TABOVI.forEach(function (id) {
      var a = el('a', 'rokovi-tab', t(imena[id]));
      a.href = id === 'rokovi' ? '#/rokovi' : '#/rokovi/' + id;
      if (id === S.tab) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    return nav;
  }

  /** Što je u poljima prije ponovnog crtanja: pozadinsko osvježavanje ne smije pojesti ono što je netko tipkao. */
  function zapamtiUnos() {
    var c = document.getElementById('rokoviCal');
    var a = document.getElementById('rokoviAnswer');
    var y = document.getElementById('rokoviYear');
    if (c) S.unos.cal = c.value;
    if (a) S.unos.answer = a.value;
    if (y) S.unos.year = y.value;
  }

  function crtaj(sila) {
    var korijen = document.getElementById('rokoviRoot');
    if (!korijen) return;
    zapamtiUnos();
    var potpis = JSON.stringify([S.tab, S.greska, prijavljen(), lang(), t('rokovi.signin.d'), S.data]);
    if (!sila && potpis === S.sig) return;
    S.sig = potpis;
    korijen.textContent = '';

    var okvir = el('div', 'rokovi-okvir');
    var naslov = el('h1', 'rokovi-naslov-stranice', t('rokovi.title'));
    naslov.tabIndex = -1;
    okvir.appendChild(naslov);

    if (!prijavljen()) {
      var k = el('div', 'rokovi-kartica');
      k.appendChild(el('h2', 'rokovi-h2', t('rokovi.signin.t')));
      k.appendChild(el('p', null, t('rokovi.signin.d')));
      k.appendChild(gumb(t('rokovi.signin.btn'), 'rokovi-gumb', function () {
        if (typeof SokratAuth !== 'undefined') SokratAuth.openModal();
      }));
      okvir.appendChild(k);
      korijen.appendChild(okvir);
      return;
    }

    okvir.appendChild(traka());
    if (S.greska === 'failed') {
      var f = el('p', 'rokovi-greska', t('rokovi.loadFailed') + ' ');
      f.setAttribute('role', 'alert');
      f.appendChild(gumb(t('rokovi.retry'), 'rokovi-gumb', function () { ucitaj(); }));
      okvir.appendChild(f);
    }
    if (S.greska === 'not_enabled') {
      var n = el('div', 'rokovi-kartica');
      n.appendChild(el('h2', 'rokovi-h2', t('rokovi.notEnabled.t')));
      n.appendChild(el('p', null, t('rokovi.notEnabled.d')));
      var c = el('a', null, t('rokovi.notEnabled.contact'));
      c.href = 'contact.html';
      n.appendChild(c);
      okvir.appendChild(n);
    } else if (!S.data) {
      if (S.greska !== 'failed') okvir.appendChild(el('p', 'rokovi-sitno', t('rokovi.loading')));
      if (S.tab === 'merlin') crtajMerlin(okvir);
    } else if (S.tab === 'rokovi') crtajRokove(okvir);
    else if (S.tab === 'studij') crtajStudij(okvir);
    else crtajMerlin(okvir);

    korijen.appendChild(okvir);
  }

  // Jezik promijenjen ili je lijeni paket (it/de) stigao nakon crtanja: stranica se crta JS-om pa je
  // `applyTranslations()` ne dohvaća. `lang()` je `it` i prije paketa, zato potpis nosi i jedan prevedeni tekst.
  // Fokus se vraća na isto polje, jer paket može stići dok netko tipka.
  document.addEventListener('sokrat:lang', function () {
    var stranica = document.getElementById('rokovi-page');
    if (!stranica || !stranica.classList.contains('active')) return;
    var fokus = document.activeElement && stranica.contains(document.activeElement) ? document.activeElement.id : '';
    crtaj();
    var polje = fokus && document.getElementById(fokus);
    if (polje && polje !== document.activeElement) polje.focus({ preventScroll: true });
  });

  /** Ulaz s rute: `tab` iz adrese (rokovi | studij | merlin). */
  window.initRokovi = function (tab) {
    S.tab = TABOVI.indexOf(tab) >= 0 ? tab : 'rokovi';
    if (!S.pretplacen && typeof SokratAuth !== 'undefined') {
      S.pretplacen = true;
      SokratAuth.onChange(function () {
        if (!prijavljen()) { S.data = null; S.greska = ''; }
        var stranica = document.getElementById('rokovi-page');
        if (stranica && stranica.classList.contains('active')) { crtaj(true); ucitaj(); }
      });
    }
    crtaj(true);
    ucitaj();
    var h = document.querySelector('#rokoviRoot .rokovi-naslov-stranice');
    if (h && typeof h.focus === 'function') h.focus({ preventScroll: true });
  };
})();
