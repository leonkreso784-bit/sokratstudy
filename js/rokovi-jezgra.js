// ===== SOKRAT STUDY — ROKOVI / MOJ STUDIJ / MERLIN (čista jezgra; js/rokovi.js crta) =====
//
// Ovdje stoji samo ono što se može izmjeriti bez preglednika: grupiranje rokova, zagrebačko vrijeme,
// normalizacija odgovora Sokratova API-ja (GET /v1/merlin) i provjera odgovora launch.php prijave.
// Nijedan vidljivi tekst ne živi ovdje (check:i18n): funkcije vraćaju DIJELOVE, rečenice slaže
// `js/rokovi.js` kroz `js/i18n.js`.
//
// Ugovor API-ja: docs u repozitoriju Sokrata (services/api, rute /v1/merlin*). Ništa od ovoga ne dira
// token: pristupni token Supabase sesije čita samo `js/rokovi.js` i šalje ga samo u zaglavlju.
//
// Dvostruki izvoz: `window.SokratRokovi` u pregledniku, `module.exports` u Nodeu (tests/unit).

(function (root) {
  'use strict';

  /** Svaki datum na stranici je ZAGREBAČKI datum, bez obzira na vremensku zonu preglednika. */
  var TZ = 'Europe/Zagreb';
  var MERLIN_ORIGIN = 'https://moodle.srce.hr';
  var PENDING_KEY = 'sokrat.merlin.pending';
  var PENDING_MS = 15 * 60 * 1000;
  var URL_SCHEME = 'merlin-token';

  var str = function (v) { return typeof v === 'string' ? v : ''; };
  var rec = function (v) { return v && typeof v === 'object' ? v : {}; };
  var locale = function (lang) { return lang === 'en' ? 'en-GB' : (lang === 'it' ? 'it-IT' : (lang === 'de' ? 'de-DE' : 'hr-HR')); };

  // ── vrijeme (Zagreb) ───────────────────────────────────────────────────────────────────────
  var dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });

  /** Zagrebački kalendarski dan kao gggg-mm-dd. */
  function zagrebDay(ms) {
    var p = {};
    dayFmt.formatToParts(ms).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  }

  /** Zadnji dan (nedjelja) zagrebačkog tjedna u kojem je `day` (gggg-mm-dd). */
  function weekEnd(day) {
    var a = day.split('-').map(Number);
    var dt = new Date(Date.UTC(a[0], a[1] - 1, a[2]));
    var dow = dt.getUTCDay() === 0 ? 7 : dt.getUTCDay();
    dt.setUTCDate(dt.getUTCDate() + (7 - dow));
    return dt.toISOString().slice(0, 10);
  }

  function partsOf(iso, lang, opts) {
    var ms = Date.parse(iso);
    if (isNaN(ms)) return null;
    var o = { timeZone: TZ, hour12: false };
    Object.keys(opts).forEach(function (k) { o[k] = opts[k]; });
    var p = {};
    new Intl.DateTimeFormat(locale(lang), o).formatToParts(ms).forEach(function (x) { p[x.type] = x.value; });
    return p;
  }

  /** Dijelovi roka: { weekday, day, month, time } (zagrebačko vrijeme), ili null bez valjanog vremena. */
  function dueParts(iso, lang) {
    var p = partsOf(iso, lang, { weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
    return p ? { weekday: p.weekday, day: p.day, month: p.month, time: p.hour + ':' + p.minute } : null;
  }

  /** Samo sat, "23:59", zagrebačko vrijeme. Prazno bez valjanog vremena. */
  function formatClock(iso, lang) {
    var p = partsOf(iso, lang, { hour: '2-digit', minute: '2-digit' });
    return p ? p.hour + ':' + p.minute : '';
  }

  /** Kratki datum { day, month } ("28", "11"), ili null. */
  function shortDateParts(iso, lang) {
    var p = partsOf(iso, lang, { day: 'numeric', month: 'numeric' });
    return p ? { day: p.day, month: p.month } : null;
  }

  /** Koliko je prošlo: { unit: 'now' | 'min' | 'h' | 'd', n }. Null bez vremena. */
  function agoParts(iso, now) {
    if (!iso) return null;
    var ms = Date.parse(iso);
    if (isNaN(ms)) return null;
    var min = Math.floor(((now == null ? Date.now() : now) - ms) / 60000);
    if (min < 1) return { unit: 'now', n: 0 };
    if (min < 60) return { unit: 'min', n: min };
    var h = Math.floor(min / 60);
    if (h < 48) return { unit: 'h', n: h };
    return { unit: 'd', n: Math.floor(h / 24) };
  }

  // ── rokovi ─────────────────────────────────────────────────────────────────────────────────
  /** Samo Merlinove https adrese: sve drugo je prazno (i `safeUrl` ih još jednom sudi pri crtanju). */
  function merlinUrl(v) {
    var u = str(v);
    return /^https:\/\/moodle\.srce\.hr\//.test(u) ? u : '';
  }

  /** `sitting` iz API-ja ({ listPosted, url } ili vlastiti termin) u ono što ekran treba; ostalo se odbacuje. */
  function normalizeSitting(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var r = raw;
    if (r.listPosted === true) {
      var url = merlinUrl(r.url);
      return url ? { kind: 'listed', url: url } : null;
    }
    var clock = function (v) { return /^\d{2}:\d{2}$/.test(str(v)) ? str(v) : null; };
    var out = {
      kind: 'own', group: str(r.group) || null, from: clock(r.from), to: clock(r.to),
      room: str(r.room) || null, postedAt: str(r.postedAt)
    };
    return out.group || out.from || out.room ? out : null;
  }

  /** Redak API-ja u oblik za ekran. Trpi snake_case i camelCase; redak bez upotrebljivog vremena otpada. */
  function normalizeDeadline(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var r = raw;
    var dueAt = str(r.dueAt != null ? r.dueAt : r.due_at);
    if (isNaN(Date.parse(dueAt))) return null;
    var out = {
      id: str(r.uid != null ? r.uid : r.id) || (dueAt + ':' + str(r.title)),
      title: str(r.title),
      course: str(r.course != null ? r.course : r.courseName),
      dueAt: dueAt,
      url: merlinUrl(r.url),
      kind: str(r.kind)
    };
    if (str(r.ownGroup)) out.ownGroup = str(r.ownGroup);
    var sitting = normalizeSitting(r.sitting);
    if (sitting) out.sitting = sitting;
    if (Array.isArray(r.groups) && r.groups.length > 1) {
      out.groups = r.groups.reduce(function (acc, g) {
        var x = rec(g);
        if (str(x.group) && !isNaN(Date.parse(str(x.dueAt)))) acc.push({ group: str(x.group), dueAt: str(x.dueAt) });
        return acc;
      }, []);
    }
    return out;
  }

  /**
   * Danas: rok na današnji zagrebački datum (i raniji sat danas). Ovaj tjedan: kasnije u zagrebačkom tjednu
   * (do nedjelje). Kasnije: poslije toga. Raniji dani otpadaju. Svaka skupina je složena po roku.
   */
  function groupDeadlines(list, now) {
    var t = now == null ? Date.now() : now;
    var today = zagrebDay(t);
    var end = weekEnd(today);
    var out = { today: [], week: [], later: [] };
    list.slice().sort(function (a, b) { return Date.parse(a.dueAt) - Date.parse(b.dueAt); }).forEach(function (d) {
      var day = zagrebDay(Date.parse(d.dueAt));
      if (day < today) return;
      if (day === today) out.today.push(d);
      else if (day <= end) out.week.push(d);
      else out.later.push(d);
    });
    return out;
  }

  // ── odgovor GET /v1/merlin ─────────────────────────────────────────────────────────────────
  function normalizeMerlin(raw) {
    var r = rec(raw);
    var links = (Array.isArray(r.links) ? r.links : []).reduce(function (acc, l) {
      var x = rec(l);
      if (x.kind !== 'calendar' && x.kind !== 'token') return acc;
      acc.push({ kind: x.kind, year: str(x.year), status: str(x.status), lastSyncAt: str(x.lastSyncAt != null ? x.lastSyncAt : x.last_sync_at) || null });
      return acc;
    }, []);
    var deadlines = (Array.isArray(r.deadlines) ? r.deadlines : []).reduce(function (acc, d) {
      var n = normalizeDeadline(d);
      if (n) acc.push(n);
      return acc;
    }, []);
    var studies = null;
    if (r.studies && typeof r.studies === 'object') {
      var s = rec(r.studies);
      var path = s.programmePath != null ? s.programmePath : s.programme_path;
      var courses = (Array.isArray(s.courses) ? s.courses : []).reduce(function (acc, c) {
        var x = rec(c);
        var name = str(x.name);
        if (!name) return acc;
        // Povezivanje s katalogom dolazi poslije: dok API ne pošalje jedno od ovih polja, kolegij nema set.
        var hasSet = x.hasSet === true || x.inCatalogue === true || (typeof x.catalogueId === 'string' && x.catalogueId !== '');
        acc.push({ name: name, isvu: str(x.isvu) || null, hasSet: hasSet });
        return acc;
      }, []);
      studies = {
        university: str(s.university) || null,
        faculty: str(s.faculty) || null,
        programme: Array.isArray(path) ? path.filter(function (p) { return typeof p === 'string'; }) : [],
        courses: courses
      };
    }
    return { links: links, deadlines: deadlines, studies: studies };
  }

  /** Stanje veze za jedan redak: { tone: 'ok' | 'warn', key: 'relogin' | 'ok' | 'never' | 'failed', ago } */
  function linkStatus(l, now) {
    if (l.status === 'relogin') return { tone: 'warn', key: 'relogin', ago: null };
    if (l.status === 'ok') {
      var a = agoParts(l.lastSyncAt, now);
      return { tone: 'ok', key: a ? 'ok' : 'never', ago: a };
    }
    return { tone: 'warn', key: 'failed', ago: null };
  }

  /** Brza provjera prije slanja zalijepljenog linka kalendara (API ga provjeri još jednom). */
  function looksLikeCalendarLink(s) {
    try {
      var u = new URL(String(s).trim());
      return u.protocol === 'https:' && u.hostname === 'moodle.srce.hr' && /\/calendar\/export_execute\.php$/.test(u.pathname);
    } catch (e) { return false; }
  }

  /**
   * Naziv kolegija uz rok. Rokovi s linka kalendara nose samo Merlinovu kraticu ("2627-211959-5945"): srednji
   * broj je ISVU šifra, pa se naziv uzima iz Moj studij kad ga ima. Nepoznata šifra ne pokazuje ništa.
   */
  function courseLabel(course, studies) {
    var m = /^\d{4}-(\d+)-\d+$/.exec(String(course).trim());
    if (!m) return course;
    var found = studies && studies.courses.filter(function (c) { return c.isvu === m[1]; })[0];
    return found ? found.name : '';
  }

  // ── launch.php prijava (puni pristup) ──────────────────────────────────────────────────────
  var S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  var K = [];
  for (var ki = 0; ki < 64; ki++) K.push(Math.floor(Math.abs(Math.sin(ki + 1)) * 4294967296) >>> 0);

  /**
   * MD5 UTF-8 niza kao heksadekadski zapis. Služi SAMO za provjeru potpisa koji launch.php stavlja na token
   * (md5(adresa Merlina + passport)); to je vrijednost koju smo sami odabrali, ne tajna. Ništa se ne štiti ovim.
   */
  function md5(text) {
    var msg = new TextEncoder().encode(text);
    var len = ((msg.length + 8) >>> 6) * 64 + 64;
    var buf = new Uint8Array(len);
    buf.set(msg);
    buf[msg.length] = 0x80;
    var bits = msg.length * 8;
    var view = new DataView(buf.buffer);
    view.setUint32(len - 8, bits >>> 0, true);
    view.setUint32(len - 4, Math.floor(bits / 4294967296), true);
    var a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    for (var off = 0; off < len; off += 64) {
      var a = a0, b = b0, c = c0, d = d0;
      for (var i = 0; i < 64; i++) {
        var f, g;
        if (i < 16) { f = (b & c) | (~b & d); g = i; }
        else if (i < 32) { f = (d & b) | (~d & c); g = (5 * i + 1) % 16; }
        else if (i < 48) { f = b ^ c ^ d; g = (3 * i + 5) % 16; }
        else { f = c ^ (b | ~d); g = (7 * i) % 16; }
        var tmp = d;
        d = c;
        c = b;
        var sum = (a + f + K[i] + view.getUint32(off + g * 4, true)) >>> 0;
        b = (b + ((sum << S[i]) | (sum >>> (32 - S[i])))) >>> 0;
        a = tmp;
      }
      a0 = (a0 + a) >>> 0; b0 = (b0 + b) >>> 0; c0 = (c0 + c) >>> 0; d0 = (d0 + d) >>> 0;
    }
    var out = new DataView(new ArrayBuffer(16));
    [a0, b0, c0, d0].forEach(function (v, i) { out.setUint32(i * 4, v, true); });
    return Array.prototype.map.call(new Uint8Array(out.buffer), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }

  /** Akademska godina počinje u rujnu ("2026-2027"). */
  function currentYear(d) {
    d = d || new Date();
    var y = d.getFullYear();
    return d.getMonth() >= 8 ? y + '-' + (y + 1) : (y - 1) + '-' + y;
  }

  /** Tri ponuđene godine, od tekuće unatrag. */
  function yearOptions(d) {
    var a = Number(currentYear(d).split('-')[0]);
    return [0, 1, 2].map(function (k) { return (a - k) + '-' + (a - k + 1); });
  }

  /** Adresa prijave u Merlin; `passport` izdaje poslužitelj (POST /v1/merlin/passport), nikad ova stranica. */
  function launchUrl(year, passport, scheme) {
    return MERLIN_ORIGIN + '/' + year + '/admin/tool/mobile/launch.php?service=moodle_mobile_app&passport=' +
      encodeURIComponent(passport) + '&urlscheme=' + encodeURIComponent(scheme || URL_SCHEME);
  }

  /**
   * launch.php odgovara `token=base64(md5(adresa + passport):::token[:::privatni])`. Vraća true samo kad je
   * odgovor onaj za prijavu koju je pokrenula OVA stranica. Token se ne vraća: API ga provjeri ponovno.
   */
  function isOwnLaunchAnswer(answer, year, passport, origin) {
    var m = /(?:^|[^a-z0-9_])token=([^&\s]+)/i.exec(String(answer).trim());
    if (!m || !passport) return false;
    try {
      var parts = atob(decodeURIComponent(m[1]).trim()).split(':::');
      var token = (parts[1] || '').trim().toLowerCase();
      if (!/^[0-9a-f]{32}$/.test(token)) return false;
      return parts[0] === md5((origin || MERLIN_ORIGIN) + '/' + year + passport);
    } catch (e) { return false; }
  }

  /** Prijava na čekanju vrijedi 15 minuta; starija je null. */
  function pendingFresh(p, now) {
    return p && typeof p.at === 'number' && (now == null ? Date.now() : now) - p.at < PENDING_MS ? p : null;
  }

  /**
   * Sokratov kratkotrajni API token (sa1.): služi dok ne istekne za manje od 60 s, pa se mijenja za novi.
   * `kes` = { token, expiresAt (ms) } ili null; `now` je neobavezan (testovi).
   */
  var SESSION_MARGIN_MS = 60000;
  function sessionUsable(kes, now) {
    return !!(kes && typeof kes.token === 'string' && kes.token && typeof kes.expiresAt === 'number' &&
      kes.expiresAt - (now == null ? Date.now() : now) > SESSION_MARGIN_MS);
  }
  /** Odgovor POST /v1/session -> { token, expiresAt } ili null ako oblik nije ispravan. */
  function parseSession(j) {
    if (!j || typeof j.token !== 'string' || j.token.indexOf('sa1.') !== 0 || typeof j.expiresAt !== 'number') return null;
    return { token: j.token, expiresAt: j.expiresAt };
  }

  var api = {
    SESSION_MARGIN_MS: SESSION_MARGIN_MS, sessionUsable: sessionUsable, parseSession: parseSession,
    TZ: TZ, MERLIN_ORIGIN: MERLIN_ORIGIN, PENDING_KEY: PENDING_KEY, URL_SCHEME: URL_SCHEME,
    zagrebDay: zagrebDay, weekEnd: weekEnd, dueParts: dueParts, formatClock: formatClock,
    shortDateParts: shortDateParts, agoParts: agoParts,
    normalizeSitting: normalizeSitting, normalizeDeadline: normalizeDeadline, groupDeadlines: groupDeadlines,
    normalizeMerlin: normalizeMerlin, linkStatus: linkStatus, looksLikeCalendarLink: looksLikeCalendarLink,
    courseLabel: courseLabel, md5: md5, currentYear: currentYear, yearOptions: yearOptions, launchUrl: launchUrl,
    isOwnLaunchAnswer: isOwnLaunchAnswer, pendingFresh: pendingFresh
  };
  if (root) root.SokratRokovi = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
