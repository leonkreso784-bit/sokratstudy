// ===== SOKRAT STUDY — KNJIŽNICA LIKOVA I PREDMETA ZA KRATKI VIDEO (ADR-045) =====
//
// Video je PODATAK: scenarij (scena `prizor`) imenuje lik, pozu, predmet i pozadinu IZ OVE
// KNJIŽNICE — nikad ne nosi vlastiti SVG/HTML. Crta ovaj modul, pa sigurnosni model ostaje
// ADR-018 (korisnik/AI šalje podatke, ne kod). Nepoznato ime → prazan niz, nikad greška.
// Jedini tekst iz podataka koji ulazi u SVG je `natpis` predmeta i on ide kroz `esc` ispod.
//
// Skupovi imena (LIKOVI · POZE · RASPOLOZENJA · PREDMETI · POZADINE) MORAJU biti jednaki
// enumima u `schema/subject-content.schema.json` → `#/definitions/prizorLik` itd.; to drži
// `tests/unit/video-shema.test.js`.
//
// Crtež lika (kosa, lice, ruke, noge, trup, poze) prenesen je iz Leonova Best Stay videa
// (2026-12, ravni vektorski stil); likovi, predmeti i pozadine ovdje su Sokratovi.
// Determinističko (bez Math.random) — isti scenarij uvijek isto izgleda.

(function () {
  'use strict';
  var uid = 0;
  function nid() { uid++; return 'chx' + uid; }
  function hx(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function tohex(a) { return '#' + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function shade(h, f) { var a = hx(h); return tohex(a.map(function (v) { return v * (1 - f); })); }
  function tint(h, f) { var a = hx(h); return tohex(a.map(function (v) { return v + (255 - v) * f; })); }
  var INK = '#1D2A30';
  var OL = 'style="transform-box:fill-box;transform-origin:50% 6%"';   // shoulder / hip
  var OF = 'style="transform-box:fill-box;transform-origin:50% 4%"';   // elbow

  /* ---------- pose table: [upperL, foreL, upperR, foreR, legL, legR] (degrees) ---------- */
  var POSES = {
    stand: [7, -5, -7, 5, 0, 0],
    walk: [16, -12, -10, -14, 9, -7],
    wave: [7, -5, -128, -38, 0, 0],
    sit: [6, -34, -6, 34, 4, -4],
    work: [5, -36, -5, 36, 0, 0],
    hold: [18, -64, -18, 64, 0, 0],
    point: [7, -5, -96, -8, 0, 0]
  };

  /* ---------- hair styles: returns [back, front] ---------- */
  function hair(style, c) {
    var d = shade(c, 0.22);
    switch (style) {
      case 'bob': return [
        '<path d="M33 42 Q30 12 60 11 Q90 12 87 42 L89 63 Q84 69 76 64 L44 64 Q36 69 31 63Z" fill="' + c + '"/>',
        '<path d="M36 40 Q36 14 60 13 Q84 14 85 38 Q83 30 77 27 Q66 33 49 30 Q42 32 36 40Z" fill="' + c + '"/><path d="M49 30 Q60 34 77 27 Q70 25 60 26 Q53 27 49 30Z" fill="' + d + '"/><path d="M80 34 Q86 44 85 58 Q88 50 86 40Z" fill="' + d + '"/>'];
      case 'short': return ['',
        '<path d="M37 37 Q35 13 61 12 Q85 13 84 36 Q81 26 74 24 Q64 31 49 26 Q41 28 37 37Z" fill="' + c + '"/><path d="M49 26 Q62 31 74 24 Q66 20 58 21Z" fill="' + d + '"/><path d="M37 37 Q36 43 38 46 L39 36Z" fill="' + c + '"/><path d="M84 36 Q85 43 82 46 L81 35Z" fill="' + c + '"/>'];
      case 'long': return [
        '<path d="M34 42 Q31 11 60 11 Q89 11 86 42 L90 96 Q76 102 60 100 Q44 102 30 96Z" fill="' + c + '"/><path d="M74 60 L88 95 Q80 99 72 99Z" fill="' + d + '"/>',
        '<path d="M37 42 Q36 14 60 13 Q84 14 83 42 Q80 26 66 22 Q62 32 46 30 Q40 33 37 42Z" fill="' + c + '"/>'];
      case 'bun': return [
        '<circle cx="60" cy="9" r="10" fill="' + c + '"/><circle cx="63" cy="7" r="4" fill="' + tint(c, 0.15) + '"/>',
        '<path d="M37 38 Q36 15 60 14 Q84 15 83 38 Q78 24 60 23 Q42 24 37 38Z" fill="' + c + '"/><path d="M60 14 Q72 16 80 28 Q74 20 60 20Z" fill="' + d + '"/>'];
      case 'curly': var s = '', pts = [[40, 30], [46, 21], [55, 16], [65, 16], [74, 21], [80, 30], [38, 39], [82, 39], [60, 13]];
        pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8.5" fill="' + c + '"/>'; });
        s += '<circle cx="68" cy="18" r="4" fill="' + d + '"/><circle cx="78" cy="27" r="3.5" fill="' + d + '"/>';
        return ['', s];
      case 'bald': return ['',
        '<path d="M37 47 Q35 38 39 32 L42 44Z" fill="' + c + '"/><path d="M83 47 Q85 38 81 32 L78 44Z" fill="' + c + '"/><path d="M48 18 Q58 15 68 17" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none" stroke-linecap="round"/>'];
      case 'pony': return [
        '<path d="M80 26 Q100 34 92 70 Q88 52 80 44Z" fill="' + c + '"/>',
        '<path d="M37 38 Q36 14 60 13 Q84 14 83 38 Q76 22 58 24 Q44 26 37 38Z" fill="' + c + '"/><circle cx="82" cy="27" r="3" fill="' + d + '"/>'];
      default: return ['', ''];
    }
  }

  /* ---------- headwear ---------- */
  function hat(kind, c) {
    if (kind === 'flatcap') return '<path d="M33 33 Q32 17 52 13 Q74 10 86 20 Q91 26 88 32 Z" fill="' + c + '"/><path d="M62 12 Q78 12 86 20 Q91 26 88 32 L66 32 Q72 22 62 12Z" fill="' + shade(c, 0.18) + '"/>' +
      '<path d="M40 22 Q60 16 82 22" stroke="' + shade(c, 0.3) + '" stroke-width="1.2" fill="none" opacity=".6"/>' +
      '<path d="M32 31 Q60 26 89 31 Q91 36 86 37 Q60 33 35 37 Q30 35 32 31Z" fill="' + shade(c, 0.34) + '"/><circle cx="56" cy="14" r="1.8" fill="' + shade(c, 0.4) + '"/>';
    if (kind === 'cap') return '<path d="M36 32 Q36 11 60 11 Q84 11 84 32Z" fill="' + c + '"/><path d="M40 32 Q60 28 96 34 Q92 39 82 38 L38 36Z" fill="' + shade(c, 0.25) + '"/><circle cx="60" cy="12" r="2" fill="' + shade(c, 0.3) + '"/>';
    if (kind === 'captain') return '<path d="M34 30 Q32 13 60 11 Q88 13 86 30Z" fill="#FBF8F3"/><path d="M72 13 Q86 16 86 30 L74 30Z" fill="#E6DED2"/><path d="M33 25 L87 25 L87 31 L33 31Z" fill="#1D2A30"/>' +
      '<path d="M36 31 Q60 27 94 34 Q90 40 80 39 L38 37Z" fill="#1D2A30"/><circle cx="60" cy="20" r="4.5" fill="#E9B96E"/><path d="M48 28 L72 28" stroke="#E9B96E" stroke-width="1.6"/>';
    if (kind === 'sun') return '<path d="M38 30 Q38 9 60 9 Q82 9 82 30Z" fill="' + c + '"/><path d="M38 24 L82 24 L82 30 L38 30Z" fill="' + shade(c, 0.3) + '"/>' +
      '<ellipse cx="60" cy="31" rx="42" ry="8" fill="' + c + '"/><path d="M18 31 A42 8 0 0 0 102 31" fill="' + shade(c, 0.12) + '"/>';
    if (kind === 'chef') return '<path d="M40 30 L40 14 Q34 4 44 -1 Q50 -10 60 -5 Q70 -10 76 -1 Q86 4 80 14 L80 30Z" fill="#FBF8F3"/><path d="M40 24 L80 24 L80 31 L40 31Z" fill="#E6DED2"/><path d="M68 -5 Q76 -2 78 10 L78 24 L72 24Z" fill="#E6DED2" opacity=".7"/>';
    return '';
  }

  /* ---------- face ---------- */
  function face(sp) {
    var sk = sp.skin, ds = shade(sk, 0.28), m = sp.mood || 'calm', ey = m === 'think' ? 41 : 43, ex = m === 'think' ? 1.5 : 0;
    var mouth = { calm: 'M56.5 56.5 Q60 58.8 63.5 56.5', happy: 'M54.5 55.5 Q60 61.5 65.5 55.5', sad: 'M56 58.5 Q60 55.8 64 58.5', think: 'M57 57.5 L62.5 57' }[m] || 'M56.5 56.5 Q60 58.8 63.5 56.5';
    var lids = m === 'sad' ? '<path d="M47 38.5 L54 37.5" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round" opacity=".55"/><path d="M73 38.5 L66 37.5" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>' :
      '<path d="M47 37.5 Q50.5 35.5 54 37" stroke="' + shade(sp.hair || INK, 0.1) + '" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/><path d="M73 37.5 Q69.5 35.5 66 37" stroke="' + shade(sp.hair || INK, 0.1) + '" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>';
    if (sp.hat === 'flatcap') lids = '';
    var s = '<circle cx="46.5" cy="51" r="4.2" fill="#E0805F" opacity=".22"/><circle cx="73.5" cy="51" r="4.2" fill="#E0805F" opacity=".22"/>' + lids +
      '<g class="ch-eyes" style="transform-box:fill-box;transform-origin:50% 50%"><ellipse cx="' + (51 + ex) + '" cy="' + ey + '" rx="2.5" ry="2.9" fill="' + INK + '"/><ellipse cx="' + (69 + ex) + '" cy="' + ey + '" rx="2.5" ry="2.9" fill="' + INK + '"/>' +
      '<circle cx="' + (51.8 + ex) + '" cy="' + (ey - 1) + '" r=".8" fill="#fff"/><circle cx="' + (69.8 + ex) + '" cy="' + (ey - 1) + '" r=".8" fill="#fff"/></g>' +
      '<path d="M60.5 45 Q62.8 49.5 59.2 50.5" stroke="' + ds + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    if (!sp.beard) s += '<path d="' + mouth + '" stroke="' + shade(sk, 0.45) + '" stroke-width="1.7" fill="none" stroke-linecap="round"/>';
    return s;
  }

  /* ---------- arm ---------- */
  function arm(side, sp, up, fore, x, y) {
    var sl = sp.sleeve, sld = shade(sl, 0.18), fa = sp.rolled ? sp.skin : sl, fad = shade(fa, 0.18), sk = sp.skin;
    var cls = side === 'L' ? 'ch-armL' : 'ch-armR', fcls = side === 'L' ? 'ch-foreL' : 'ch-foreR';
    var w = sp.armW || 14, hw = w / 2;
    var s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + up + ')"><g class="' + cls + '" ' + OL + '>' +
      '<rect x="' + (-hw) + '" y="-6" width="' + w + '" height="52" rx="' + hw + '" fill="' + sld + '"/>' +
      '<rect x="' + (-hw) + '" y="-6" width="' + (w - 4) + '" height="50" rx="' + (hw - 1) + '" fill="' + sl + '"/>' +
      '<g transform="translate(0 42) rotate(' + fore + ')"><g class="' + fcls + '" ' + OF + '>' +
      '<rect x="' + (-hw + 0.5) + '" y="-4" width="' + (w - 1) + '" height="44" rx="' + (hw - 0.5) + '" fill="' + fad + '"/>' +
      '<rect x="' + (-hw + 0.5) + '" y="-4" width="' + (w - 4.5) + '" height="42" rx="' + (hw - 1.5) + '" fill="' + fa + '"/>';
    if (sp.rolled) s += '<rect x="' + (-hw - 0.5) + '" y="-6" width="' + (w + 1) + '" height="8" rx="4" fill="' + tint(sl, 0.1) + '"/><rect x="' + (-hw - 0.5) + '" y="-1" width="' + (w + 1) + '" height="3" rx="1.5" fill="' + sld + '"/>';
    else if (sp.cuff) s += '<rect x="' + (-hw + 0.5) + '" y="33" width="' + (w - 1) + '" height="5" rx="2.5" fill="' + sp.cuff + '"/>';
    s += '<ellipse cx="0" cy="43" rx="7.2" ry="7.8" fill="' + shade(sk, 0.12) + '"/><ellipse cx="-0.8" cy="42.5" rx="6" ry="6.8" fill="' + sk + '"/>' +
      '</g></g></g></g>';
    return s;
  }

  /* ---------- leg ---------- */
  function leg(side, sp, rot, x, y, sit) {
    var c = sp.leg, d = shade(c, 0.2), sh = sp.shoe || '#2A2522', dir = side === 'L' ? -1 : 1;
    var cls = side === 'L' ? 'ch-legL' : 'ch-legR', s;
    s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><g class="' + cls + '" ' + OL + '>';
    if (sit) {
      s += '<rect x="-9" y="-4" width="18" height="30" rx="9" fill="' + d + '"/><rect x="-9" y="-4" width="15" height="28" rx="8" fill="' + c + '"/>' +
        '<rect x="-7.5" y="18" width="15" height="60" rx="7" fill="' + d + '"/><rect x="-7.5" y="18" width="11.5" height="58" rx="6" fill="' + c + '"/>' +
        '<ellipse cx="-1" cy="20" rx="9.5" ry="8" fill="' + c + '"/><ellipse cx="-2.5" cy="18" rx="5" ry="3.5" fill="#fff" opacity=".12"/>';
      if (sp.skirt && !sp.coat) s += '<rect x="-6" y="40" width="12" height="38" rx="6" fill="' + sp.skin + '"/>';
      s += '<path d="M' + (-8 + dir * 1) + ' 76 Q' + (dir * 2) + ' 70 ' + (8 + dir * 4) + ' 78 Q' + (10 + dir * 4) + ' 85 ' + (dir * 2) + ' 85 L' + (-8 + dir * 1) + ' 85Z" fill="' + sh + '"/>';
    } else {
      s += '<rect x="-7.5" y="-4" width="15" height="122" rx="7.5" fill="' + d + '"/><rect x="-7.5" y="-4" width="11.5" height="120" rx="6.5" fill="' + c + '"/>';
      if (sp.skirt && !sp.coat) s += '<rect x="-5.5" y="56" width="11" height="62" rx="5.5" fill="' + shade(sp.skin, 0.05) + '"/>';
      s += '<path d="M-8 114 Q' + (dir * 2) + ' 108 ' + (dir * 12 + (dir > 0 ? 0 : 0)) + ' 118 Q' + (dir * 13) + ' 125 ' + (dir * 3) + ' 125 L' + (-dir * 8) + ' 125 Q' + (-dir * 9) + ' 119 ' + (-dir * 8) + ' 114Z" fill="' + sh + '"/>' +
        '<path d="M' + (-dir * 8) + ' 124 L' + (dir * 10) + ' 124" stroke="' + shade(sh, 0.3) + '" stroke-width="2" stroke-linecap="round"/>';
    }
    return s + '</g></g>';
  }

  /* ---------- torso ---------- */
  function torso(sp, id) {
    var sw = sp.sw || 24, L = 60 - sw, R = 60 + sw, c = sp.top, d = shade(c, 0.17), belly = sp.belly || 0;
    var T = 'M' + L + ' 82 Q' + L + ' 69 ' + (L + 13) + ' 67 L' + (R - 13) + ' 67 Q' + R + ' 69 ' + R + ' 82 L' + (R + 1 + belly) + ' 140 Q' + (R + 2) + ' 168 ' + (R - 1) + ' 170 Q60 176 ' + (L + 1) + ' 170 Q' + (L - 2) + ' 168 ' + (L - 1 - belly) + ' 140Z';
    var cid = id + 't';
    var s = '<defs><clipPath id="' + cid + '"><path d="' + T + '"/></clipPath></defs>' +
      '<path d="' + T + '" fill="' + c + '"/>' +
      '<g clip-path="url(#' + cid + ')"><path d="M' + (60 + sw * 0.42) + ' 60 Q' + (60 + sw * 0.25) + ' 120 ' + (60 + sw * 0.4) + ' 180 L' + (R + 20) + ' 180 L' + (R + 20) + ' 60Z" fill="' + d + '"/>' +
      '<rect x="' + (L - 20) + '" y="66" width="' + (sw * 2 + 40) + '" height="5" fill="#fff" opacity=".12"/>';
    var st = sp.style;
    if (st === 'sweater') {
      s += '<rect x="' + (L - 10) + '" y="160" width="' + (sw * 2 + 20) + '" height="14" fill="' + shade(c, 0.1) + '"/>' +
        '<path d="M' + (L - 10) + ' 163 L' + (R + 10) + ' 163" stroke="' + shade(c, 0.22) + '" stroke-width="1" stroke-dasharray="2 3"/>';
    }
    if (st === 'blazer') {
      s += '<path d="M51 67 L60 104 L69 67Z" fill="#F6F1EA"/><path d="M57 67 L60 74 L63 67Z" fill="#DCD3C6"/>' +
        '<path d="M56 74 L60 102 L64 74 L60 70Z" fill="' + sp.tie + '"/>' +
        '<path d="M51 67 L46 80 L52 86 L60 108 L54 84 L50 79 L54 67Z" fill="' + shade(c, 0.28) + '"/><path d="M69 67 L74 80 L68 86 L60 108 L66 84 L70 79 L66 67Z" fill="' + shade(c, 0.35) + '"/>' +
        '<circle cx="60" cy="122" r="2.2" fill="' + shade(c, 0.45) + '"/><circle cx="60" cy="140" r="2.2" fill="' + shade(c, 0.45) + '"/>' +
        '<path d="M' + (L + 2) + ' 150 L' + (L + 16) + ' 150" stroke="' + shade(c, 0.35) + '" stroke-width="2" stroke-linecap="round"/><path d="M' + (R - 16) + ' 150 L' + (R - 2) + ' 150" stroke="' + shade(c, 0.4) + '" stroke-width="2" stroke-linecap="round"/>';
      if (sp.badge) s += '<rect x="68" y="92" width="14" height="6" rx="1.5" fill="#E9B96E"/><rect x="70" y="94.2" width="8" height="1.6" rx=".8" fill="#8A6A35"/>';
    }
    if (st === 'shirt' || st === 'apron' || st === 'polo' || st === 'chef' || st === 'tunic' || st === 'vest') {
      // collar
      var cc = st === 'polo' ? shade(c, 0.12) : (st === 'chef' ? '#EDE6DB' : tint(c, 0.25));
      s += '<path d="M50 66 L60 76 L70 66 L72 72 L60 82 L48 72Z" fill="' + cc + '"/><path d="M60 76 L60 ' + (st === 'polo' ? 92 : 170) + '" stroke="' + shade(c, 0.2) + '" stroke-width="1.2"/>';
      if (st !== 'polo' && st !== 'chef') for (var b = 96; b < 165; b += 20) s += '<circle cx="62.5" cy="' + b + '" r="1.5" fill="' + shade(c, 0.3) + '"/>';
      if (st === 'chef') s += '<circle cx="54" cy="100" r="2" fill="#CFC5B6"/><circle cx="66" cy="100" r="2" fill="#CFC5B6"/><circle cx="54" cy="120" r="2" fill="#CFC5B6"/><circle cx="66" cy="120" r="2" fill="#CFC5B6"/>';
      if (st === 'polo') s += '<circle cx="60" cy="84" r="1.3" fill="' + shade(c, 0.35) + '"/>';
    }
    if (st === 'apron' || st === 'vest') {
      var a = sp.apron, ad = shade(a, 0.2);
      if (st === 'apron') {
        var AP = 'M' + (60 - sw * 0.62) + ' 88 L' + (60 + sw * 0.62) + ' 88 L' + (R + belly) + ' 140 L' + (R + 4) + ' 190 Q60 196 ' + (L - 4) + ' 190 L' + (L - belly) + ' 140Z';
        s += '<path d="M' + (60 - sw * 0.55) + ' 88 L52 66 M' + (60 + sw * 0.55) + ' 88 L68 66" stroke="' + ad + '" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="' + AP + '" fill="' + a + '"/><path d="M' + (60 + sw * 0.35) + ' 88 L' + (60 + sw * 0.62) + ' 88 L' + (R + belly) + ' 140 L' + (R + 4) + ' 190 L' + (60 + sw * 0.4) + ' 192Z" fill="' + ad + '"/>' +
          '<path d="M' + (L - belly) + ' 138 L' + (R + belly) + ' 138" stroke="' + ad + '" stroke-width="3"/>' +
          '<rect x="49" y="146" width="22" height="18" rx="3" fill="' + ad + '"/><path d="M49 150 L71 150" stroke="' + shade(a, 0.35) + '" stroke-width="1.2"/>' +
          '<rect x="66" y="140" width="3" height="12" rx="1" fill="#C9A06A"/>';
      } else {
        s += '<path d="M' + (L) + ' 82 L51 67 L60 104 L69 67 L' + R + ' 82 L' + (R + 1) + ' 170 Q60 176 ' + (L - 1) + ' 170Z" fill="' + a + '"/><path d="M60 104 L69 67 L' + R + ' 82 L' + (R + 1) + ' 170 L' + (60 + sw * 0.4) + ' 172Z" fill="' + ad + '"/>' +
          '<circle cx="60" cy="122" r="1.8" fill="' + tint(a, 0.4) + '"/><circle cx="60" cy="142" r="1.8" fill="' + tint(a, 0.4) + '"/>';
      }
    }
    if (st === 'tunic') s += '<rect x="' + (L - 10) + '" y="118" width="' + (sw * 2 + 20) + '" height="6" fill="' + shade(c, 0.15) + '"/>';
    if (sp.lanyard) s += '<path d="M51 70 Q55 100 60 110 Q65 100 69 70" stroke="' + sp.lanyard + '" stroke-width="2" fill="none"/><rect x="55" y="108" width="10" height="13" rx="1.5" fill="#F6F1EA" stroke="' + sp.lanyard + '" stroke-width="1"/>';
    if (st === 'stripes') for (var py = 78; py < 174; py += 13) s += '<rect x="' + (L - 10) + '" y="' + py + '" width="' + (sw * 2 + 20) + '" height="5" fill="' + (sp.stripe || '#22364A') + '"/>';
    if (sp.bowtie) s += '<path d="M60 72 L50 66 L50 78Z M60 72 L70 66 L70 78Z" fill="' + sp.bowtie + '"/><circle cx="60" cy="72" r="2.6" fill="' + shade(sp.bowtie, 0.2) + '"/>';
    if (sp.steth) s += '<path d="M50 68 Q46 96 58 104 Q70 96 70 68" stroke="#5E6B70" stroke-width="2.4" fill="none"/><path d="M58 104 Q60 120 66 124" stroke="#5E6B70" stroke-width="2.4" fill="none"/><circle cx="67" cy="126" r="4.5" fill="#AEB4B6" stroke="#5E6B70" stroke-width="1.5"/>';
    if (sp.camera) s += '<path d="M48 68 L66 112 M72 68 L66 112" stroke="#1D2A30" stroke-width="1.6"/><rect x="54" y="106" width="24" height="16" rx="3" fill="#1D2A30"/><circle cx="66" cy="114" r="5" fill="#5E6B70"/><circle cx="66" cy="114" r="2.4" fill="#AEB4B6"/>';
    if (sp.necklace) s += '<path d="M52 68 Q60 82 68 68" stroke="#E9B96E" stroke-width="1.4" fill="none"/><circle cx="60" cy="77" r="1.8" fill="#E9B96E"/>';
    s += '</g>';
    return s;
  }

  /* ---------- whole figure ---------- */
  function figure(sp, pose, extraCls) {
    pose = POSES[pose] ? pose : 'stand';
    var P = POSES[pose], id = nid(), sit = pose === 'sit', dy = sit ? 40 : 0, sw = sp.sw || 24;
    var sx = sp.shX || (sw - 4.5);
    var s = '<svg class="ch ' + (extraCls || '') + ' ch-pose-' + pose + '" data-pose="' + pose + '" viewBox="-20 -10 160 320" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">' +
      '<ellipse class="ch-shadow" cx="60" cy="297" rx="' + (sw + 12) + '" ry="5" fill="' + INK + '" opacity=".14"/>' +
      '<g class="ch-body" style="transform-box:fill-box;transform-origin:50% 100%">';
    // legs
    var hipY = 164 + dy;
    s += leg('L', sp, P[4], 52, hipY, sit) + leg('R', sp, P[5], 68, hipY, sit);
    // upper body
    s += '<g class="ch-upper" transform="translate(0 ' + dy + ')">';
    if (!sp.skirt || sit) s += '<rect x="' + (60 - sw + 3) + '" y="152" width="' + (sw * 2 - 6) + '" height="24" rx="9" fill="' + sp.leg + '"/>';
    else s += '<path d="M' + (60 - sw + 2) + ' 150 L' + (60 + sw - 2) + ' 150 L' + (60 + sw + 8) + ' 214 Q60 220 ' + (60 - sw - 8) + ' 214Z" fill="' + sp.skirt + '"/><path d="M68 150 L' + (60 + sw - 2) + ' 150 L' + (60 + sw + 8) + ' 214 L72 218Z" fill="' + shade(sp.skirt, 0.18) + '"/>';
    if (sp.belt) s += '<rect x="' + (60 - sw + 2) + '" y="160" width="' + (sw * 2 - 4) + '" height="5" rx="2" fill="' + sp.belt + '"/>';
    // back hair
    var H = hair(sp.hairStyle, sp.hair || '#3A2A20');
    s += '<g class="ch-hairback">' + H[0] + '</g>';
    // neck
    s += '<rect x="53.5" y="54" width="13" height="18" rx="5" fill="' + shade(sp.skin, 0.16) + '"/>';
    s += torso(sp, id);
    s += arm('L', sp, P[0], P[1], 60 - sx, 76) + arm('R', sp, P[2], P[3], 60 + sx, 76);
    // head
    s += '<g class="ch-head" style="transform-box:fill-box;transform-origin:50% 92%">' +
      '<ellipse cx="38" cy="45" rx="4" ry="5.5" fill="' + shade(sp.skin, 0.1) + '"/><ellipse cx="82" cy="45" rx="4" ry="5.5" fill="' + shade(sp.skin, 0.16) + '"/>' +
      '<ellipse cx="60" cy="40" rx="22" ry="24" fill="' + sp.skin + '"/>' +
      '<path d="M71 18 Q84 28 82 46 Q80 60 66 64 Q78 52 76 36 Q75 26 71 18Z" fill="' + shade(sp.skin, 0.08) + '"/>';
    if (sp.beard) s += '<path d="M38 42 Q38 66 60 68 Q82 66 82 42 Q80 52 74 55 Q66 51 60 53 Q54 51 46 55 Q40 52 38 42Z" fill="' + sp.beard + '"/>' +
      '<path d="M50 53 Q60 49 70 53 Q66 56 60 55 Q54 56 50 53Z" fill="' + shade(sp.beard, 0.12) + '"/><path d="M68 60 Q76 58 80 48 Q80 60 70 65Z" fill="' + shade(sp.beard, 0.14) + '"/>';
    s += face(sp);
    if (sp.glasses) s += '<g fill="none" stroke="' + sp.glasses + '" stroke-width="1.5"><circle cx="51" cy="43" r="5.5"/><circle cx="69" cy="43" r="5.5"/><path d="M56.5 43 L63.5 43"/></g>';
    s += '<g class="ch-hair">' + H[1] + '</g>';
    if (sp.hairSide) s += '<path d="M37 34 Q35 42 38 48 L40 34Z" fill="' + sp.hairSide + '"/><path d="M83 34 Q85 42 82 48 L80 34Z" fill="' + sp.hairSide + '"/>';
    if (sp.hat) s += '<g class="ch-hat">' + hat(sp.hat, sp.hatColor || '#5E6B70') + '</g>';
    if (sp.earring) s += '<circle cx="38" cy="52" r="1.8" fill="#E9B96E"/>';
    s += '</g>'; // head
    s += '</g>'; // upper
    s += '</g></svg>';
    return s;
  }


  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function copy(a, b) { var r = {}, k; for (k in a) r[k] = a[k]; for (k in b) r[k] = b[k]; return r; }

  /* ---------- LIKOVI (Sokrat) ---------- */
  var SK = ['#F2C9A9', '#E8B391', '#D29A74', '#B57A55', '#8D5B3D', '#F5D5BD'];
  var LIKOVI = {
    student: { skin: SK[1], hair: '#4A3426', hairStyle: 'short', top: '#2F6E80', style: 'shirt', sleeve: '#2F6E80', rolled: 1, leg: '#3F5F7A', shoe: '#F4ECE2', sw: 23 },
    studentica: { skin: SK[0], hair: '#8E3B24', hairStyle: 'pony', top: '#E9B96E', style: 'sweater', sleeve: '#E9B96E', leg: '#26343B', shoe: '#C0623B', sw: 21, earring: 1 },
    profesor: { skin: SK[5], hair: '#C9C3BA', hairStyle: 'bald', hairSide: '#C9C3BA', beard: '#C9C3BB', glasses: '#1D2A30', top: '#5E6B70', style: 'blazer', tie: '#C0623B', sleeve: '#5E6B70', cuff: '#F6F1EA', leg: '#3A3F44', sw: 25, belly: 2 },
    profesorica: { skin: SK[2], hair: '#2B211C', hairStyle: 'bun', glasses: '#1D2A30', top: '#2A3F55', style: 'blazer', tie: '#E9B96E', sleeve: '#2A3F55', leg: '#2A3F55', skirt: '#2A3F55', sw: 21 },
    poduzetnik: { skin: SK[3], hair: '#1D1915', hairStyle: 'short', top: '#22364A', style: 'blazer', tie: '#C0623B', sleeve: '#22364A', cuff: '#F6F1EA', leg: '#1D2A30', sw: 25, badge: 1 },
    racunovodja: { skin: SK[0], hair: '#6B4A2E', hairStyle: 'bob', top: '#E8DCCB', style: 'shirt', sleeve: '#E8DCCB', lanyard: '#2F6E80', glasses: '#1D2A30', leg: '#5E6B70', sw: 21 },
    kupac: { skin: SK[4], hair: '#1D1915', hairStyle: 'curly', top: '#7C8B5A', style: 'polo', sleeve: '#7C8B5A', leg: '#C8B79C', shoe: '#5A4433', sw: 24 },
    radnik: { skin: SK[1], hair: '#7A5A3A', hairStyle: 'short', top: '#F6F1EA', style: 'apron', apron: '#2F6E80', sleeve: '#F6F1EA', rolled: 1, hat: 'cap', hatColor: '#C0623B', leg: '#3A3F44', sw: 25, belly: 2 },
    // turizam i ugostiteljstvo (FMTU)
    recepcionar: { skin: SK[2], hair: '#4A3426', hairStyle: 'short', top: '#2A3F55', style: 'blazer', tie: '#E9B96E', sleeve: '#2A3F55', cuff: '#F6F1EA', leg: '#1D2A30', sw: 24, badge: 1 },
    konobar: { skin: SK[0], hair: '#1D1915', hairStyle: 'short', top: '#FBF8F3', style: 'vest', apron: '#1D2A30', sleeve: '#FBF8F3', bowtie: '#1D2A30', leg: '#1D2A30', sw: 23 },
    kuhar: { skin: SK[3], hair: '#2B211C', hairStyle: 'short', top: '#FBF8F3', style: 'chef', sleeve: '#FBF8F3', rolled: 1, hat: 'chef', leg: '#3A3F44', sw: 25, belly: 3 },
    sobarica: { skin: SK[1], hair: '#2B211C', hairStyle: 'bun', top: '#8FB3BC', style: 'tunic', sleeve: '#8FB3BC', leg: '#8FB3BC', shoe: '#F4ECE2', sw: 22 },
    turist: { skin: SK[0], hair: '#D9B26A', hairStyle: 'short', top: '#E08A5F', style: 'shirt', sleeve: '#E08A5F', leg: '#C8B79C', shoe: '#F4ECE2', sw: 25, belly: 2, hat: 'sun', hatColor: '#E3C996', camera: 1 },
    turistkinja: { skin: SK[5], hair: '#D9B26A', hairStyle: 'long', top: '#7C8B5A', style: 'shirt', sleeve: '#7C8B5A', leg: '#7C8B5A', skirt: '#E9B96E', shoe: '#C0623B', sw: 21, necklace: 1 },
    // more (Pomorski fakultet)
    kapetan: { skin: SK[1], hair: '#C9C3BA', hairStyle: 'short', beard: '#C9C3BB', top: '#FBF8F3', style: 'blazer', tie: '#1D2A30', sleeve: '#FBF8F3', cuff: '#E9B96E', leg: '#FBF8F3', shoe: '#1D2A30', sw: 25, hat: 'captain', badge: 1 },
    mornar: { skin: SK[2], hair: '#4A3426', hairStyle: 'short', top: '#F6F1EA', style: 'stripes', stripe: '#22364A', sleeve: '#F6F1EA', rolled: 1, leg: '#22364A', sw: 24, hat: 'cap', hatColor: '#22364A' },
    // zdravstvo i pravo
    lijecnica: { skin: SK[5], hair: '#6B4A2E', hairStyle: 'pony', top: '#FBF8F3', style: 'blazer', tie: '#8FB3BC', sleeve: '#FBF8F3', skirt: '#FBF8F3', coat: 1, steth: 1, leg: '#5E6B70', sw: 22 },
    odvjetnica: { skin: SK[1], hair: '#2B211C', hairStyle: 'bob', glasses: '#1D2A30', top: '#3A3F44', style: 'blazer', tie: '#F6F1EA', sleeve: '#3A3F44', skirt: '#3A3F44', leg: '#3A3F44', sw: 21, earring: 1 },
    sudac: { skin: SK[0], hair: '#B8B2AA', hairStyle: 'short', glasses: '#5E4A3A', top: '#1D1915', style: 'blazer', tie: '#FBF8F3', sleeve: '#1D1915', skirt: '#1D1915', coat: 1, leg: '#1D1915', sw: 25 },
    // obitelj
    baka: { skin: SK[5], hair: '#D8D4CE', hairStyle: 'bun', glasses: '#5E4A3A', top: '#B9AE9C', style: 'sweater', sleeve: '#B9AE9C', skirt: '#5E6B70', leg: '#5E6B70', shoe: '#3A3330', sw: 22, necklace: 1 },
    djed: { skin: SK[1], hair: '#B8B2AA', hairStyle: 'bald', hairSide: '#B8B2AA', top: '#7C8B5A', style: 'sweater', sleeve: '#7C8B5A', leg: '#5E6B70', shoe: '#3A2A20', sw: 25, belly: 3, hat: 'flatcap', hatColor: '#6B6A64' }
  };
  var POZE = { stoji: 'stand', hoda: 'walk', mase: 'wave', sjedi: 'sit', radi: 'work', drzi: 'hold', pokazuje: 'point' };
  var RASPOLOZENJA = { smiren: 'calm', sretan: 'happy', tuzan: 'sad', razmislja: 'think' };
  // Kretanje lika u prizoru — crta ga player/CSS (`svp-lik--<ime>`), knjižnica samo drži SKUP imena.
  // ulazi = dohoda s ruba · prilazi = dođe nekoliko koraka · skace = skok od veselja · kima · miruje.
  var KRETANJA = ['ulazi', 'prilazi', 'skace', 'kima', 'miruje'];

  function lik(ime, o) {
    o = o || {};
    var sp = Object.prototype.hasOwnProperty.call(LIKOVI, ime) ? LIKOVI[ime] : null;
    if (!sp) return '';
    var poza = Object.prototype.hasOwnProperty.call(POZE, o.poza) ? POZE[o.poza] : 'stand';
    var mood = Object.prototype.hasOwnProperty.call(RASPOLOZENJA, o.raspolozenje) ? RASPOLOZENJA[o.raspolozenje] : 'happy';
    return figure(copy(sp, { mood: mood }), poza, 'svl-lik svl-lik--' + ime);
  }

  /* ---------- PREDMETI (računovodstvo i posao) ---------- */
  var SJENA = '#173B48';
  function svg(name, vb, body) { return '<svg class="prop svl-p--' + name + '" viewBox="' + vb + '" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">' + body + '</svg>'; }
  function sjena(cx, cy, rx) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="6" fill="' + SJENA + '" opacity=".14"/>'; }
  function natpis(x, y, t, size, fill) {
    if (!t) return '';
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="' + size + '" font-weight="800" letter-spacing=".5" fill="' + fill + '">' + esc(t) + '</text>';
  }
  function crte(x, y, n, w, razmak, boja) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<path d="M' + x + ' ' + (y + i * razmak) + ' L' + (x + w - (i % 3) * 14) + ' ' + (y + i * razmak) + '" stroke="' + boja + '" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }

  var PREDMETI = {
    vaga: function (id, o) {
      var dio = String(o.natpis || '').split('|');
      var zdjela = function (x, t) {
        return '<g class="svl-zdjela"><path d="M' + (x - 2) + ' 52 L' + (x - 34) + ' 112 M' + (x + 2) + ' 52 L' + (x + 34) + ' 112" stroke="#8A6A35" stroke-width="2"/>' +
          '<path d="M' + (x - 44) + ' 112 L' + (x + 44) + ' 112 Q' + (x + 40) + ' 134 ' + x + ' 134 Q' + (x - 40) + ' 134 ' + (x - 44) + ' 112Z" fill="#E9B96E"/>' +
          '<path d="M' + x + ' 112 L' + (x + 44) + ' 112 Q' + (x + 40) + ' 134 ' + x + ' 134Z" fill="#D4A257"/>' +
          natpis(x, 156, t, 15, '#1D2A30') + '</g>';
      };
      return svg('vaga', '0 0 280 230',
        sjena(140, 222, 70) +
        '<path d="M100 220 L180 220 L168 204 L112 204Z" fill="#5E6B70"/><rect x="134" y="40" width="12" height="166" rx="5" fill="#7A858A"/>' +
        '<g class="svl-greda" style="transform-box:fill-box;transform-origin:50% 50%">' +
        '<rect x="36" y="44" width="208" height="10" rx="5" fill="#5E6B70"/>' + zdjela(48, dio[0]) + zdjela(232, dio[1]) + '</g>' +
        '<circle cx="140" cy="48" r="11" fill="#E9B96E"/><circle cx="140" cy="48" r="5" fill="#8A6A35"/>');
    },
    novac: function (id, o) {
      var nov = function (dx, dy, c) {
        return '<g transform="translate(' + dx + ' ' + dy + ')"><rect x="0" y="0" width="170" height="80" rx="6" fill="' + c + '"/>' +
          '<rect x="8" y="8" width="154" height="64" rx="4" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>' +
          '<circle cx="85" cy="40" r="20" fill="#fff" opacity=".35"/><text x="85" y="47" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="20" font-weight="800" fill="#fff">€</text>' +
          '<rect x="18" y="18" width="26" height="8" rx="3" fill="#fff" opacity=".45"/><rect x="126" y="54" width="26" height="8" rx="3" fill="#fff" opacity=".45"/></g>';
      };
      return svg('novac', '0 0 220 150', sjena(110, 142, 92) + nov(30, 52, '#4E7F5C') + nov(20, 36, '#5E9470') + nov(10, 20, '#6FA780') + natpis(110, 16, o.natpis, 16, '#1D2A30'));
    },
    kovanice: function (id, o) {
      var st = function (x, n) {
        var s = '';
        for (var i = 0; i < n; i++) s += '<ellipse cx="' + x + '" cy="' + (120 - i * 12) + '" rx="30" ry="10" fill="#C99A3E"/><ellipse cx="' + x + '" cy="' + (116 - i * 12) + '" rx="30" ry="10" fill="#E9B96E"/>';
        return s + '<ellipse cx="' + x + '" cy="' + (116 - (n - 1) * 12) + '" rx="16" ry="5" fill="none" stroke="#C99A3E" stroke-width="2"/>';
      };
      return svg('kovanice', '0 0 200 150', sjena(100, 134, 86) + st(50, 4) + st(112, 7) + st(160, 2) + natpis(100, 20, o.natpis, 16, '#1D2A30'));
    },
    racun: function (id, o) {
      return svg('racun', '0 0 160 210',
        sjena(80, 202, 64) +
        '<path d="M20 10 L140 10 L140 190 L128 182 L116 190 L104 182 L92 190 L80 182 L68 190 L56 182 L44 190 L32 182 L20 190Z" fill="#FFFBF4"/>' +
        '<path d="M110 10 L140 10 L140 190 L128 182 L116 190 L110 186Z" fill="#EFE6D8"/>' +
        natpis(80, 40, o.natpis || '', 17, '#C0623B') +
        crte(36, 62, 5, 88, 16, '#B9AE9C') +
        '<rect x="34" y="146" width="92" height="20" rx="4" fill="#2F6E80"/><path d="M42 156 L76 156" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M98 156 L118 156" stroke="#fff" stroke-width="3" stroke-linecap="round"/>');
    },
    mjenica: function (id, o) {
      var rub = '';
      for (var i = 0; i < 17; i++) rub += '<circle cx="' + (22 + i * 14) + '" cy="16" r="3" fill="#C9B48A"/><circle cx="' + (22 + i * 14) + '" cy="124" r="3" fill="#C9B48A"/>';
      return svg('mjenica', '0 0 270 150',
        sjena(135, 142, 118) +
        '<rect x="8" y="6" width="254" height="128" rx="6" fill="#F3E7C9"/><rect x="18" y="24" width="234" height="92" rx="3" fill="none" stroke="#C9B48A" stroke-width="2"/>' + rub +
        natpis(110, 52, o.natpis || '', 18, '#5E4A2A') +
        crte(34, 72, 2, 150, 14, '#B9A57E') +
        '<path d="M150 104 Q162 88 172 102 Q180 112 192 96 Q200 88 212 100" stroke="#2A3F55" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<g class="svl-zig"><circle cx="216" cy="56" r="22" fill="none" stroke="#C0623B" stroke-width="3"/><circle cx="216" cy="56" r="14" fill="#C0623B" opacity=".25"/></g>');
    },
    ugovor: function (id, o) {
      return svg('ugovor', '0 0 190 210',
        sjena(95, 202, 74) +
        '<rect x="34" y="8" width="124" height="180" rx="4" fill="#FFFBF4"/><path d="M126 8 L158 8 L158 188 L126 188Z" fill="#EFE6D8"/>' +
        natpis(96, 36, o.natpis || '', 15, '#2A3F55') +
        crte(50, 56, 7, 92, 14, '#B9AE9C') +
        '<path d="M52 166 Q64 150 74 164 Q82 174 94 158" stroke="#2A3F55" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<g class="svl-olovka" transform="translate(120 120) rotate(38)"><rect x="0" y="0" width="12" height="78" rx="3" fill="#2A3F55"/><path d="M0 78 L12 78 L6 94Z" fill="#E9B96E"/><rect x="0" y="0" width="12" height="12" rx="3" fill="#C0623B"/></g>');
    },
    knjiga: function (id, o) {
      return svg('knjiga', '0 0 220 150',
        sjena(110, 142, 100) +
        '<path d="M16 48 Q61 28 108 50 L110 132 Q62 110 18 130 Q14 130 14 125 L14 54 Q14 50 16 48Z" fill="#245A69"/>' +
        '<path d="M112 50 Q159 28 204 48 Q206 50 206 54 L206 125 Q206 130 202 130 Q158 110 110 132Z" fill="#2F6E80"/>' +
        '<path d="M20 40 Q62 24 108 47 L108 119 Q63 98 20 117 Q18 118 18 114 L18 44 Q18 41 20 40Z" fill="#FFFBF4" stroke="#D8C9B2" stroke-width="2"/>' +
        '<path d="M112 47 Q158 24 200 40 Q202 41 202 44 L202 114 Q202 118 198 117 Q157 98 112 119Z" fill="#FFFBF4" stroke="#D8C9B2" stroke-width="2"/>' +
        '<path d="M26 50 Q64 39 100 53 M26 62 Q64 51 100 65 M26 74 Q64 63 100 77 M26 86 Q64 75 100 89 M26 98 Q64 87 100 101" fill="none" stroke="#B9AE9C" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M120 53 Q156 39 194 50 M120 65 Q156 51 194 62 M120 77 Q156 63 194 74 M120 89 Q156 75 194 86 M120 101 Q156 87 194 98" fill="none" stroke="#B9AE9C" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M108 47 Q110 45 112 47 L112 119 Q110 117 108 119Z" fill="#E9B96E"/>' +
        '<path d="M110 50 L110 128" stroke="#8A6A35" stroke-width="2" stroke-linecap="round"/>');
    },
    kalkulator: function (id, o) {
      var t = '';
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) t += '<rect x="' + (26 + c * 28) + '" y="' + (78 + r * 26) + '" width="22" height="18" rx="4" fill="' + (c === 3 ? '#C0623B' : '#E8DCCB') + '"/>';
      return svg('kalkulator', '0 0 170 200',
        sjena(85, 192, 64) +
        '<rect x="14" y="8" width="142" height="180" rx="14" fill="#2A3F55"/><rect x="26" y="22" width="118" height="42" rx="6" fill="#CFE0D2"/>' +
        '<text x="136" y="52" text-anchor="end" font-family="Inter,system-ui,sans-serif" font-size="22" font-weight="700" fill="#1D2A30">' + esc(o.natpis || '0') + '</text>' + t);
    },
    laptop: function (id, o) {
      return svg('laptop', '0 0 220 150',
        sjena(110, 144, 104) +
        '<rect x="30" y="8" width="160" height="110" rx="8" fill="#AEB4B6"/><rect x="38" y="16" width="144" height="94" rx="3" fill="#E8F0F2"/>' +
        '<g class="svl-ekran"><rect x="52" y="74" width="14" height="26" fill="#2F6E80"/><rect x="74" y="60" width="14" height="40" fill="#2F6E80"/><rect x="96" y="46" width="14" height="54" fill="#C0623B"/><rect x="118" y="34" width="14" height="66" fill="#2F6E80"/>' +
        natpis(110, 30, o.natpis || '', 12, '#1D2A30') + '</g>' +
        '<path d="M8 118 L212 118 L204 136 Q202 140 196 140 L24 140 Q18 140 16 136Z" fill="#C9CED0"/><path d="M8 118 L212 118 L210 124 L10 124Z" fill="#DDE1E2"/><rect x="92" y="126" width="36" height="5" rx="2.5" fill="#AEB4B6"/>');
    },
    kasa: function (id, o) {
      return svg('kasa', '0 0 220 190',
        sjena(110, 182, 96) +
        '<rect x="70" y="8" width="80" height="40" rx="6" fill="#2A3F55"/><rect x="78" y="16" width="64" height="24" rx="3" fill="#CFE0D2"/>' +
        '<text x="136" y="34" text-anchor="end" font-family="Inter,system-ui,sans-serif" font-size="14" font-weight="700" fill="#1D2A30">' + esc(o.natpis || '') + '</text>' +
        '<path d="M30 60 L190 60 L204 140 L16 140Z" fill="#5E6B70"/><path d="M110 60 L190 60 L204 140 L110 140Z" fill="#4A565B"/>' +
        '<g fill="#E8DCCB"><rect x="50" y="74" width="20" height="12" rx="3"/><rect x="78" y="74" width="20" height="12" rx="3"/><rect x="106" y="74" width="20" height="12" rx="3"/><rect x="46" y="94" width="20" height="12" rx="3"/><rect x="74" y="94" width="20" height="12" rx="3"/><rect x="102" y="94" width="20" height="12" rx="3"/></g>' +
        '<rect x="140" y="80" width="34" height="34" rx="4" fill="#C0623B"/>' +
        '<rect x="10" y="140" width="200" height="34" rx="4" fill="#2A3F55"/><rect x="80" y="152" width="60" height="6" rx="3" fill="#5E6B70"/>');
    },
    kutije: function (id, o) {
      var k = function (x, y, w, h) {
        return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#C9A06A"/><rect x="' + (x + w * 0.62) + '" y="' + y + '" width="' + (w * 0.38) + '" height="' + h + '" fill="#B08650"/>' +
          '<rect x="' + (x + w * 0.4) + '" y="' + y + '" width="' + (w * 0.2) + '" height="' + (h * 0.35) + '" fill="#E3C996"/></g>';
      };
      return svg('kutije', '0 0 230 200', sjena(115, 192, 104) + k(14, 110, 96, 80) + k(116, 110, 100, 80) + k(60, 34, 104, 76) + natpis(112, 150, o.natpis || '', 14, '#5E4A2A'));
    },
    zgrada: function (id, o) {
      var p = '';
      for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) p += '<rect x="' + (52 + c * 46) + '" y="' + (60 + r * 40) + '" width="30" height="24" rx="2" fill="' + ((r + c) % 3 ? '#CFE0E4' : '#F4E2B8') + '"/>';
      return svg('zgrada', '0 0 240 270',
        sjena(120, 262, 104) +
        '<rect x="32" y="20" width="176" height="240" rx="4" fill="#E8DCCB"/><rect x="140" y="20" width="68" height="240" fill="#D8C9B2"/>' +
        '<rect x="24" y="10" width="192" height="16" rx="3" fill="#2A3F55"/>' + p +
        '<rect x="96" y="214" width="48" height="46" rx="2" fill="#2A3F55"/>' +
        '<rect x="62" y="30" width="116" height="22" rx="4" fill="#C0623B"/>' + natpis(120, 46, o.natpis || '', 13, '#FFFBF4'));
    },
    banka: function (id, o) {
      var st = '';
      for (var i = 0; i < 5; i++) st += '<rect x="' + (44 + i * 34) + '" y="92" width="16" height="118" rx="3" fill="#F4ECE2"/><rect x="' + (54 + i * 34) + '" y="92" width="6" height="118" fill="#DCD3C6"/>';
      return svg('banka', '0 0 260 250',
        sjena(130, 242, 116) +
        '<path d="M20 86 L130 20 L240 86Z" fill="#5E6B70"/><path d="M130 20 L240 86 L130 86Z" fill="#4A565B"/>' +
        '<rect x="26" y="84" width="208" height="12" rx="2" fill="#E8DCCB"/>' + st +
        '<rect x="20" y="210" width="220" height="16" rx="2" fill="#E8DCCB"/><rect x="10" y="224" width="240" height="14" rx="2" fill="#D8C9B2"/>' +
        '<circle cx="130" cy="62" r="13" fill="#E9B96E"/><text x="130" y="68" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="16" font-weight="800" fill="#5E4A2A">€</text>' +
        natpis(130, 112, o.natpis || '', 12, '#2A3F55'));
    },
    stroj: function (id, o) {
      var zupci = '';
      for (var i = 0; i < 8; i++) zupci += '<rect x="-7" y="-40" width="14" height="14" rx="2" fill="#7A858A" transform="rotate(' + (i * 45) + ')"/>';
      return svg('stroj', '0 0 240 200',
        sjena(120, 192, 108) +
        '<rect x="20" y="70" width="200" height="114" rx="8" fill="#2F6E80"/><rect x="120" y="70" width="100" height="114" rx="8" fill="#245A69"/>' +
        '<rect x="36" y="88" width="64" height="40" rx="4" fill="#CFE0E4"/><circle cx="56" cy="150" r="9" fill="#C0623B"/><circle cx="82" cy="150" r="9" fill="#E9B96E"/>' +
        '<g transform="translate(166 64)"><g class="svl-zupcanik">' + zupci + '<circle r="30" fill="#7A858A"/><circle r="12" fill="#4A565B"/></g></g>' +
        '<rect x="14" y="182" width="212" height="10" rx="3" fill="#3A3F44"/>' + natpis(120, 30, o.natpis || '', 15, '#1D2A30'));
    },
    graf: function (id, o) {
      var h = [40, 66, 58, 96, 128];
      var s = '';
      h.forEach(function (v, i) { s += '<rect class="svl-stup" style="--svl-i:' + i + '" x="' + (40 + i * 34) + '" y="' + (180 - v) + '" width="24" height="' + v + '" rx="3" fill="' + (i === h.length - 1 ? '#C0623B' : '#2F6E80') + '"/>'; });
      return svg('graf', '0 0 240 210',
        sjena(120, 202, 104) +
        '<rect x="14" y="14" width="212" height="182" rx="10" fill="#FFFBF4"/>' +
        '<path d="M32 30 L32 180 L214 180" stroke="#B9AE9C" stroke-width="3" fill="none" stroke-linecap="round"/>' + s +
        '<path d="M50 140 L86 116 L120 124 L154 88 L196 52" stroke="#E9B96E" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M184 50 L198 50 L196 64" stroke="#E9B96E" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        natpis(120, 34, o.natpis || '', 13, '#1D2A30'));
    },
    registrator: function (id, o) {
      var b = ['#2F6E80', '#C0623B', '#E9B96E', '#7C8B5A'], s = '';
      b.forEach(function (c, i) {
        s += '<rect x="' + (24 + i * 46) + '" y="20" width="40" height="160" rx="4" fill="' + c + '"/><rect x="' + (32 + i * 46) + '" y="44" width="24" height="40" rx="3" fill="#FFFBF4"/>' +
          '<circle cx="' + (44 + i * 46) + '" cy="150" r="7" fill="#fff" opacity=".5"/>';
      });
      return svg('registrator', '0 0 230 200', sjena(115, 190, 100) + s + natpis(115, 14, o.natpis || '', 13, '#1D2A30'));
    },
    kamion: function (id, o) {
      return svg('kamion', '0 0 280 170',
        sjena(140, 160, 128) +
        '<rect x="14" y="20" width="170" height="104" rx="6" fill="#E8DCCB"/><rect x="120" y="20" width="64" height="104" fill="#D8C9B2"/>' +
        '<path d="M184 52 L236 52 L264 90 L264 124 L184 124Z" fill="#C0623B"/><path d="M196 62 L232 62 L252 90 L196 90Z" fill="#CFE0E4"/>' +
        '<rect x="10" y="120" width="258" height="12" rx="4" fill="#3A3F44"/>' +
        '<circle cx="62" cy="138" r="20" fill="#1D2A30"/><circle cx="62" cy="138" r="8" fill="#AEB4B6"/><circle cx="216" cy="138" r="20" fill="#1D2A30"/><circle cx="216" cy="138" r="8" fill="#AEB4B6"/>' +
        natpis(98, 78, o.natpis || '', 18, '#5E4A2A'));
    }
  };

  function predmet(ime, o) {
    o = o || {};
    var f = Object.prototype.hasOwnProperty.call(PREDMETI, ime) ? PREDMETI[ime] : null;
    return f ? f(nid(), o) : '';
  }

  /* ---------- POZADINE (1600×900, pod na y≈700) ---------- */
  function prozor(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#F6F1EA"/>' +
      '<rect x="' + (x + 12) + '" y="' + (y + 12) + '" width="' + (w - 24) + '" height="' + (h - 24) + '" fill="#CFE0E4"/>' +
      '<path d="M' + (x + 12) + ' ' + (y + h - 70) + ' L' + (x + 70) + ' ' + (y + h - 110) + ' L' + (x + 120) + ' ' + (y + h - 80) + ' L' + (x + 190) + ' ' + (y + h - 140) + ' L' + (x + w - 12) + ' ' + (y + h - 90) + ' L' + (x + w - 12) + ' ' + (y + h - 12) + ' L' + (x + 12) + ' ' + (y + h - 12) + 'Z" fill="#8FA7AE"/>' +
      '<rect x="' + (x + w / 2 - 5) + '" y="' + (y + 12) + '" width="10" height="' + (h - 24) + '" fill="#F6F1EA"/><rect x="' + (x + 12) + '" y="' + (y + h / 2 - 5) + '" width="' + (w - 24) + '" height="10" fill="#F6F1EA"/>';
  }
  function biljka(x, y) {
    return '<path d="M' + (x - 24) + ' ' + y + ' L' + (x + 24) + ' ' + y + ' L' + (x + 18) + ' ' + (y + 54) + ' L' + (x - 18) + ' ' + (y + 54) + 'Z" fill="#C0623B"/>' +
      '<path d="M' + x + ' ' + y + ' Q' + (x - 40) + ' ' + (y - 60) + ' ' + (x - 20) + ' ' + (y - 110) + ' Q' + (x - 6) + ' ' + (y - 50) + ' ' + x + ' ' + y + 'Z M' + x + ' ' + y + ' Q' + (x + 44) + ' ' + (y - 70) + ' ' + (x + 26) + ' ' + (y - 120) + ' Q' + (x + 8) + ' ' + (y - 60) + ' ' + x + ' ' + y + 'Z M' + x + ' ' + y + ' Q' + (x + 4) + ' ' + (y - 90) + ' ' + (x + 2) + ' ' + (y - 140) + ' Q' + (x - 10) + ' ' + (y - 80) + ' ' + x + ' ' + y + 'Z" fill="#6F8F5A"/>';
  }
  function polica(x, y, w) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" rx="3" fill="#B8794A"/>', b = ['#2F6E80', '#C0623B', '#E9B96E', '#7C8B5A', '#5E6B70'];
    for (var i = 0; i * 30 < w - 40; i++) s += '<rect x="' + (x + 14 + i * 30) + '" y="' + (y - 70 + (i % 3) * 6) + '" width="24" height="' + (70 - (i % 3) * 6) + '" rx="3" fill="' + b[i % b.length] + '"/>';
    return s;
  }
  function pod(boja, rub) { return '<rect x="0" y="700" width="1600" height="200" fill="' + boja + '"/><rect x="0" y="696" width="1600" height="8" fill="' + rub + '"/>'; }
  function bg(ime, tijelo) { return '<svg class="svl-bg svl-bg--' + ime + '" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + tijelo + '</svg>'; }

  var POZADINE = {
    ured: function () {
      return bg('ured', '<rect width="1600" height="900" fill="#EFE6D8"/>' + prozor(1060, 150, 360, 300) + polica(170, 300, 330) + polica(170, 440, 260) + pod('#D8C9B2', '#C6B597') + biljka(1490, 646));
    },
    ucionica: function () {
      var kreda = '<path d="M520 230 L760 230 M520 290 L880 290 M520 350 L700 350" stroke="#E8F0EA" stroke-width="10" stroke-linecap="round" opacity=".75"/><path d="M930 360 L1000 260 L1070 330 L1140 230" stroke="#F4E2B8" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>';
      return bg('ucionica', '<rect width="1600" height="900" fill="#E3ECE6"/><rect x="460" y="150" width="760" height="330" rx="10" fill="#8A6A45"/><rect x="476" y="166" width="728" height="298" rx="4" fill="#2E4A3E"/>' + kreda +
        '<rect x="460" y="480" width="760" height="14" rx="4" fill="#8A6A45"/>' + prozor(110, 170, 250, 280) + pod('#CDBDA3', '#BBA988'));
    },
    trgovina: function () {
      var t = '', c = ['#C0623B', '#F6F1EA'];
      for (var i = 0; i < 16; i++) t += '<path d="M' + (i * 100) + ' 60 L' + (i * 100 + 100) + ' 60 L' + (i * 100 + 100) + ' 150 Q' + (i * 100 + 50) + ' 180 ' + (i * 100) + ' 150Z" fill="' + c[i % 2] + '"/>';
      var roba = '';
      [[200, 360], [200, 520], [1180, 360], [1180, 520]].forEach(function (p, j) {
        roba += '<rect x="' + p[0] + '" y="' + p[1] + '" width="260" height="12" rx="3" fill="#B8794A"/>';
        for (var k = 0; k < 6; k++) roba += '<rect x="' + (p[0] + 12 + k * 41) + '" y="' + (p[1] - 50 + (k % 2) * 10) + '" width="32" height="' + (50 - (k % 2) * 10) + '" rx="5" fill="' + ['#7C8B5A', '#E9B96E', '#2F6E80', '#C0623B'][(k + j) % 4] + '"/>';
      });
      return bg('trgovina', '<rect width="1600" height="900" fill="#F3EADC"/>' + t + roba + pod('#D8C9B2', '#C6B597'));
    },
    skladiste: function () {
      var s = '';
      [120, 1160].forEach(function (x) {
        s += '<rect x="' + x + '" y="180" width="16" height="520" fill="#5E6B70"/><rect x="' + (x + 304) + '" y="180" width="16" height="520" fill="#5E6B70"/>';
        [330, 500, 680].forEach(function (y, r) {
          s += '<rect x="' + x + '" y="' + y + '" width="320" height="12" fill="#7A858A"/>';
          for (var k = 0; k < 3; k++) s += '<rect x="' + (x + 24 + k * 96) + '" y="' + (y - 84 + ((k + r) % 2) * 14) + '" width="84" height="' + (84 - ((k + r) % 2) * 14) + '" rx="3" fill="#C9A06A"/><rect x="' + (x + 24 + k * 96 + 52) + '" y="' + (y - 84 + ((k + r) % 2) * 14) + '" width="32" height="' + (84 - ((k + r) % 2) * 14) + '" fill="#B08650"/>';
        });
      });
      return bg('skladiste', '<rect width="1600" height="900" fill="#DCDDD8"/><rect x="0" y="0" width="1600" height="90" fill="#C9CBC5"/>' + s + pod('#B9BBB4', '#A5A7A0'));
    },
    grad: function () {
      var z = '', b = ['#8FA7AE', '#A9BCC1', '#7E979F', '#B7C6C9'];
      [[0, 360, 200], [190, 300, 160], [340, 420, 220], [1040, 330, 180], [1210, 260, 170], [1370, 380, 230]].forEach(function (p, i) {
        z += '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + (700 - p[1]) + '" fill="' + b[i % 4] + '"/>';
        for (var r = p[1] + 30; r < 660; r += 60) for (var c = p[0] + 24; c < p[0] + p[2] - 30; c += 50) z += '<rect x="' + c + '" y="' + r + '" width="24" height="30" fill="#E8F0F2" opacity=".7"/>';
      });
      return bg('grad', '<rect width="1600" height="900" fill="#DCE8EC"/><circle cx="1280" cy="160" r="70" fill="#F4D58A"/>' +
        '<ellipse cx="300" cy="140" rx="90" ry="26" fill="#fff" opacity=".8"/><ellipse cx="820" cy="110" rx="120" ry="30" fill="#fff" opacity=".7"/>' + z +
        '<rect x="0" y="700" width="1600" height="200" fill="#9AA3A6"/><rect x="0" y="690" width="1600" height="16" fill="#C9CBC5"/><path d="M0 800 L1600 800" stroke="#F6F1EA" stroke-width="8" stroke-dasharray="60 50"/>');
    }
  };

  function pozadina(ime) {
    var f = Object.prototype.hasOwnProperty.call(POZADINE, ime) ? POZADINE[ime] : null;
    return f ? f() : '';
  }

  window.SokratLikovi = {
    lik: lik,
    predmet: predmet,
    pozadina: pozadina,
    LIKOVI: Object.keys(LIKOVI),
    POZE: Object.keys(POZE),
    RASPOLOZENJA: Object.keys(RASPOLOZENJA),
    KRETANJA: KRETANJA.slice(),
    PREDMETI: Object.keys(PREDMETI),
    POZADINE: Object.keys(POZADINE)
  };
})();
