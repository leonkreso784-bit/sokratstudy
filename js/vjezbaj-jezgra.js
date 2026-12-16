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
   * ili 'pv' (šest ćelija mjesne tablice, po jedna znamenka). Vraća NOVI odgovor i polje u fokusu;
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
    return { response: odgovor, focus: fokus };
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
    return { response: odgovor, focus: f };
  }

  /** Koristi li pitanje brojčanik (polja za brojeve), a ne gumbe. */
  function trebaBrojcanik(pitanje) { return pitanje.body.kind === 'blanks' || pitanje.body.kind === 'pv'; }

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
    velicina: velicina, upisi: upisi, obrisi: obrisi, trebaBrojcanik: trebaBrojcanik, komadi: komadi,
    oblik: oblik, ponedjeljak: ponedjeljak, ucitajNapredak: ucitajNapredak, spremiNapredak: spremiNapredak,
    ucitajVelicinu: ucitajVelicinu, spremiVelicinu: spremiVelicinu
  };
  root.SokratVjezbajJezgra = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
