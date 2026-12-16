// ===== SOKRAT STUDY — VJEŽBAJ (škola): LIJEPILO bez DOM-a =====
//
// Motor vježbi (`js/vendor/practice-engine.js`, izvor `platform/packages/practice`) zna pitanja,
// provjeru, lekciju o grešci i napredak. Ovdje je samo ono između motora i ekrana, a ne ovisi o
// pregledniku, pa ga testira `tests/unit/vjezbaj-jezgra.test.js` bez Playwrighta:
//   • što broj-tipkovnica upisuje u koje polje (ne sistemska tipkovnica: djeca ne vide ni
//     autoispravak ni tuđe prijedloge),
//   • čitanje/pisanje napretka u `localStorage` (NIKAD ne baca: pun disk ili privatni način
//     znači „ovaj put se ne pamti", ne bijeli ekran),
//   • hrvatski oblici broja ("1 greška / 2 greške / 5 grešaka"),
//   • `**podebljano**` iz motora u komade koje ekran gradi kroz `textContent` (nikad innerHTML).
//
// Napredak je NA UREĐAJU, pod vlastitim ključem (`sokrat-vjezbaj:<id predmeta>`); ništa ne ide
// na poslužitelj, a djetetu ne treba račun. Ključ izvodi katalog (`storageKey` predmeta škole).
//
// Node-potrošači: `require('./js/vjezbaj-jezgra.js')` (UMD na dnu).

(function (/** @type {any} */ root) {
  'use strict';

  var MAX_ZNAMENAKA = 7;
  var VELICINE = [5, 10, 20];
  var KLJUC_VELICINE = 'sokrat-vjezbaj-velicina';

  /** Dopuštene veličine runde; sve drugo pada na 5. */
  function velicina(n) {
    n = Number(n);
    return VELICINE.indexOf(n) >= 0 ? n : 5;
  }

  /**
   * Znamenka s brojčanika u odgovor. `odgovor.kind` je 'blanks' (više polja, `values[i]` je tekst)
   * 'pv' (šest ćelija mjesne tablice, po jedna znamenka) ili 'column' (račun u stupcima, v. dolje). Vraća NOVI odgovor i polje u fokusu;
   * ulaz se ne mijenja. Pitanja s gumbima (mc, tiles, order) ovdje ne ulaze.
   */
  function upisi(pitanje, odgovor, fokus, d) {
    var b = pitanje.body;
    if (b.kind === 'blanks' && odgovor.kind === 'blanks') {
      var trenutno = odgovor.values[fokus] || '';
      if (trenutno.length >= MAX_ZNAMENAKA) return { response: odgovor, focus: fokus };
      var values = odgovor.values.slice();
      values[fokus] = trenutno + d;
      var sljedece = fokus;
      // Samo jednoznamenkasti odgovori skaču dalje. Kod duljih bi skok prelio dječju znamenku
      // u susjedno polje i odao koliko je odgovor dug.
      if (b.answers[fokus] < 10 && values[fokus].length >= 1) {
        for (var i = fokus + 1; i < values.length; i++) { if (values[i] === '') { sljedece = i; break; } }
      }
      return { response: { kind: 'blanks', values: values }, focus: sljedece };
    }
    if (b.kind === 'pv' && odgovor.kind === 'pv') {
      var cells = odgovor.cells.slice();
      cells[fokus] = d;
      return { response: { kind: 'pv', cells: cells }, focus: Math.min(fokus + 1, 5) };
    }
    if (b.kind === 'column' && odgovor.kind === 'column') return upisiStupac(odgovor, fokus, d);
    return { response: odgovor, focus: fokus };
  }

  // Pisano zbrajanje/oduzimanje u stupcima. Polje u fokusu je JEDAN broj: 0…w-1 = znamenka rezultata stupca p (0 = jedinice,
  // zdesna nalijevo), w…2w-1 = mala bilješka iznad stupca p = f - w (prijenos ili posuđena znamenka). Polje drži jednu znamenku
  // (nova zamjenjuje staru), jer je stupac jedna znamenka, a ne broj.
  function stupac(odgovor, f) {
    var w = odgovor.digits.length;
    return { w: w, p: f >= w ? f - w : f, bilj: f >= w };
  }

  function upisiStupac(odgovor, fokus, d) {
    var s = stupac(odgovor, fokus);
    if (fokus < 0 || fokus >= 2 * s.w) return { response: odgovor, focus: fokus };
    var digits = odgovor.digits.slice(), carries = odgovor.carries.slice();
    if (s.bilj) {
      carries[s.p] = d;
      // Bilješka je napisana: dalje se računa stupac ispod nje.
      return { response: { kind: 'column', digits: digits, carries: carries }, focus: s.p };
    }
    digits[s.p] = d;
    return { response: { kind: 'column', digits: digits, carries: carries }, focus: Math.min(s.p + 1, s.w - 1) };
  }

  function obrisiStupac(odgovor, fokus) {
    var s = stupac(odgovor, fokus);
    if (fokus < 0 || fokus >= 2 * s.w) return { response: odgovor, focus: fokus };
    var digits = odgovor.digits.slice(), carries = odgovor.carries.slice(), f = fokus;
    if (s.bilj) {
      if (carries[s.p] === '') f = s.p;            // prazna bilješka: natrag na znamenku ispod nje
      else carries[s.p] = '';
    } else {
      if (digits[s.p] === '' && s.p > 0) f = s.p - 1;   // prazno polje: korak udesno, pa briši ondje
      digits[stupac(odgovor, f).p] = '';
    }
    return { response: { kind: 'column', digits: digits, carries: carries }, focus: f };
  }

  /**
   * Strelice na računalu. 'lijevo'/'desno' = sljedeći/prethodni stupac u istom redu, 'gore' = iz znamenke u bilješku iznad nje,
   * 'dolje' = obratno. Na rubu ostaje gdje jest. Za pitanja koja nisu stupci vraća isti fokus.
   */
  function kreni(pitanje, odgovor, fokus, smjer) {
    if (pitanje.body.kind !== 'column' || odgovor.kind !== 'column') return fokus;
    var s = stupac(odgovor, fokus);
    if (fokus < 0 || fokus >= 2 * s.w) return fokus;
    var red = s.bilj ? s.w : 0;
    if (smjer === 'lijevo') return red + Math.min(s.p + 1, s.w - 1);
    if (smjer === 'desno') return red + Math.max(s.p - 1, 0);
    if (smjer === 'gore') return s.w + s.p;
    if (smjer === 'dolje') return s.p;
    return fokus;
  }

  /** ⌫: briše zadnju znamenku u polju; ako je polje prazno, vraća se na prethodno. */
  function obrisi(pitanje, odgovor, fokus) {
    var f = fokus;
    if (odgovor.kind === 'blanks') {
      var values = odgovor.values.slice();
      if (values[f] === '' && f > 0) f -= 1;
      values[f] = (values[f] || '').slice(0, -1);
      return { response: { kind: 'blanks', values: values }, focus: f };
    }
    if (odgovor.kind === 'pv') {
      var cells = odgovor.cells.slice();
      if (cells[f] === '' && f > 0) f -= 1;
      cells[f] = '';
      return { response: { kind: 'pv', cells: cells }, focus: f };
    }
    if (odgovor.kind === 'column') return obrisiStupac(odgovor, f);
    return { response: odgovor, focus: f };
  }

  /** Koristi li pitanje brojčanik (polja za brojeve), a ne gumbe. */
  function trebaBrojcanik(pitanje) { var k = pitanje.body.kind; return k === 'blanks' || k === 'pv' || k === 'column'; }

  /** `**podebljano**` → [{ text, bold }]. Neparan broj oznaka = sve je običan tekst (kao u aplikaciji). */
  function komadi(s) {
    s = String(s == null ? '' : s);
    var dijelovi = s.split('**');
    if (dijelovi.length % 2 === 0) return [{ text: s, bold: false }];
    return dijelovi.map(function (text, i) { return { text: text, bold: i % 2 === 1 }; })
      .filter(function (p) { return p.text !== ''; });
  }

  /** 'one' | 'few' | 'other' (hr: 1, 21 · 2–4, 22–24 · ostalo, 11–14 su 'other'; en: 1 je 'one'). */
  function oblik(n, jezik) {
    n = Math.abs(Number(n) || 0);
    if (jezik !== 'hr') return n === 1 ? 'one' : 'other';
    var z = n % 10, dz = n % 100;
    if (z === 1 && dz !== 11) return 'one';
    if (z >= 2 && z <= 4 && !(dz >= 12 && dz <= 14)) return 'few';
    return 'other';
  }

  /** Ponedjeljak 00:00 tjedna u kojem je `sad` (lokalno vrijeme), u ms. */
  function ponedjeljak(sad) {
    var d = new Date(sad); d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d.getTime();
  }

  /** Napredak iz pohrane. `parse` je `parseProgress` iz motora (prazno/pokvareno → prazan napredak). */
  function ucitajNapredak(pohrana, kljuc, parse) {
    var tekst = null;
    try { tekst = pohrana.getItem(kljuc); } catch (e) { tekst = null; }
    return parse(tekst);
  }
  /** Sprema napredak; `true` ako je uspjelo. Nikad ne baca (pun disk, privatni način). */
  function spremiNapredak(pohrana, kljuc, napredak) {
    try { pohrana.setItem(kljuc, JSON.stringify(napredak)); return true; } catch (e) { return false; }
  }

  function ucitajVelicinu(pohrana) {
    try { return velicina(pohrana.getItem(KLJUC_VELICINE)); } catch (e) { return 5; }
  }
  function spremiVelicinu(pohrana, n) {
    try { pohrana.setItem(KLJUC_VELICINE, String(velicina(n))); } catch (e) { /* ne pamti se */ }
  }

  var api = {
    MAX_ZNAMENAKA: MAX_ZNAMENAKA, VELICINE: VELICINE, KLJUC_VELICINE: KLJUC_VELICINE,
    velicina: velicina, upisi: upisi, obrisi: obrisi, kreni: kreni, trebaBrojcanik: trebaBrojcanik, komadi: komadi,
    oblik: oblik, ponedjeljak: ponedjeljak, ucitajNapredak: ucitajNapredak, spremiNapredak: spremiNapredak,
    ucitajVelicinu: ucitajVelicinu, spremiVelicinu: spremiVelicinu
  };
  root.SokratVjezbajJezgra = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
