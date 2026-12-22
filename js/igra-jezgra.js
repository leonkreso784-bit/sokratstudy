// ===== SOKRAT STUDY — IGRA „Od Lovrana do Dubrovnika": PRAVILA (čista jezgra) =====
//
// Zašto zaseban modul bez DOM-a: ista pravila čitaju TRI strane — sučelje igre (`js/igra.js`),
// unit test i, od faze 3 (plan/IGRA.md), baza koja na ljestvici SAMA računa km. Pravilo koje
// živi u sučelju ne može se ni testirati ni prenijeti na server bez kopije (ADR-027).
//
// Pravila (Leon 15.12., plan/IGRA.md §2 faza 1 t.3–7):
//   • pitanja nisu ograničena; igra traje dok igrač ne izgubi ŽIVOTA (3) — krivo ili isteklo vrijeme;
//   • ROK po pitanju je 20 s;
//   • Dubrovnik je CILJ, ne kraj: km se zbrajaju i iza njega;
//   • težina raste po DIONICAMA rute (razine 1–4, `assets/igra/karta.json` → `dionice`);
//   • km = osnovica razine × brzina; krivo/isteklo = 0 km.
//   • svaka igra ima druga pitanja: nasumično unutar razine, bez ponavljanja u igri, a ono viđeno
//     u nedavnim igrama tek kad se bazen razine potroši. Sjeme (`seed`) → isti slijed za isto sjeme.
//
// Node-potrošači: `require('./js/igra-jezgra.js')` (UMD na dnu).

(function (/** @type {any} */ root) {
  'use strict';

  var ZIVOTA = 3;
  var ROK_MS = 20000;
  /** km po razini težine (1 = lako … 4 = najteže); teže pitanje nosi dalje. */
  var OSNOVICA = { 1: 12, 2: 22, 3: 35, 4: 50 };

  /** Množitelj brzine: brzo znanje vrijedi više; isteklo vrijeme se ovdje ne pojavljuje (to je 0 km). */
  function brzina(ms) {
    if (ms <= 5000) return 1.3;
    if (ms <= 12000) return 1.15;
    return 1;
  }

  /**
   * Koliko km donosi jedan odgovor.
   * @param {{razina:number, tocno:boolean, ms:number}} o
   * @returns {number}
   */
  function km(o) {
    if (!o.tocno || o.ms > ROK_MS) return 0;
    var b = OSNOVICA[o.razina] || OSNOVICA[1];
    return Math.round(b * brzina(o.ms));
  }

  /**
   * Razina težine na danom km: dionica traje do km imenovane stanice; zadnja (`do: null`) zauvijek.
   * @param {number} kmSada
   * @param {{do:(string|null), razina:number}[]} dionice
   * @param {{ime:string, km:number}[]} ruta
   */
  function razinaNa(kmSada, dionice, ruta) {
    for (var i = 0; i < dionice.length; i++) {
      var d = dionice[i];
      if (d.do === null) return d.razina;
      var st = ruta.filter(function (t) { return t.ime === d.do; })[0];
      if (st && kmSada < st.km) return d.razina;
    }
    return dionice.length ? dionice[dionice.length - 1].razina : 1;
  }

  /**
   * Položaj na ruti za km; iza zadnje točke stoji na zadnjoj (km se i dalje broje, ruta ne).
   * @param {number} kmSada
   * @param {{x:number, y:number, km:number}[]} ruta
   * @returns {{x:number, y:number, i:number, iza:number}} i = indeks točke iza koje je; iza = km preko kraja rute
   */
  function polozaj(kmSada, ruta) {
    var zadnja = ruta[ruta.length - 1];
    if (kmSada >= zadnja.km) return { x: zadnja.x, y: zadnja.y, i: ruta.length - 1, iza: kmSada - zadnja.km };
    var k = 0;
    while (k < ruta.length - 2 && ruta[k + 1].km <= kmSada) k++;
    var a = ruta[k], b = ruta[k + 1];
    var t = b.km === a.km ? 0 : Math.max(0, (kmSada - a.km) / (b.km - a.km));
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, i: k, iza: 0 };
  }

  /** Deterministički PRNG (mulberry32): isto sjeme → isti slijed pitanja (dnevni izazov u fazi 3). */
  function rng(sjeme) {
    var s = sjeme >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * Sljedeće pitanje: iz razine dionice, bez ponavljanja u igri; „nedavno viđeno" tek kad nema
   * svježeg. Prazna razina → najbliža razina koja ima ijedno pitanje (prvo niža, pa viša), da mali
   * predmet ne zapne — pravilo „nudi se tek uz dovoljno pitanja" provodi sučelje, ne ova funkcija.
   * @param {{kljuc:string, razina:number}[]} bazen
   * @param {number} razina
   * @param {Object<string,boolean>} uIgri   ključevi već postavljeni u ovoj igri
   * @param {Object<string,boolean>} nedavno ključevi iz nedavnih igara
   * @param {() => number} slucaj
   * @returns {(null|{kljuc:string, razina:number})}
   */
  function sljedece(bazen, razina, uIgri, nedavno, slucaj) {
    var redoslijed = [razina];
    for (var d = 1; d <= 3; d++) { redoslijed.push(razina - d); redoslijed.push(razina + d); }
    for (var r = 0; r < redoslijed.length; r++) {
      var naRazini = bazen.filter(function (p) { return p.razina === redoslijed[r] && !uIgri[p.kljuc]; });
      if (!naRazini.length) continue;
      var svjeze = naRazini.filter(function (p) { return !nedavno[p.kljuc]; });
      var izbor = svjeze.length ? svjeze : naRazini;
      return izbor[Math.floor(slucaj() * izbor.length)];
    }
    return null;
  }

  /** Nova igra. */
  function nova() {
    return { km: 0, zivoti: ZIVOTA, broj: 0, tocnih: 0, gotovo: false, povijest: [] };
  }

  /**
   * Primijeni odgovor na stanje (vraća NOVO stanje; staro se ne dira).
   * @param {{km:number, zivoti:number, broj:number, tocnih:number, gotovo:boolean, povijest:any[]}} s
   * @param {{razina:number, tocno:boolean, ms:number, kljuc?:string}} o
   */
  function odgovor(s, o) {
    if (s.gotovo) return s;
    var dobio = km(o);
    var ok = o.tocno && o.ms <= ROK_MS;
    var zivoti = ok ? s.zivoti : s.zivoti - 1;
    return {
      km: s.km + dobio, zivoti: zivoti, broj: s.broj + 1, tocnih: s.tocnih + (ok ? 1 : 0),
      gotovo: zivoti <= 0,
      povijest: s.povijest.concat([{ kljuc: o.kljuc, razina: o.razina, tocno: ok, ms: o.ms, km: dobio }])
    };
  }

  // ── pitanja s RAČUNANJEM ne ulaze u igru (Leon 15.12.: „nitko neće u 20 sekundi izračunati nešto") ──
  // Prepoznaje se ZADATAK, ne tema: (a) pitanje traži račun riječima, ili (b) SVI odgovori su
  // brojke, a pitanje zadaje barem DVA podatka-broja (godine 1500–2099 se ne broje). Uvjet (b) bez
  // „dva podatka" je izbacivao činjenice („Koje godine…", „Koliko od 300 senatora…"): izmjereno
  // nad svim gradivom 15.12., 1049 → 883 pitanja, svaki predmet zadržava ≥ 100.
  // Formula za PREPOZNAVANJE (\(\int x^n dx\) = ?) nije račun i ostaje.
  var GLAGOL_RACUNA = /\b(calculate|compute|izra[čc]unaj\w*|koliko iznosi|what is the (value|amount|result)|how much (is|will|would|does)|determine the (value|amount))\b/i;
  var BROJCANO = /^[\s\d.,%€$£+\-−–×x*/:=()]*\d[\s\d.,%€$£+\-−–×x*/:=()]*(kn|eur|hrk|€|%|km|h|god\.?|years?|units?|kom\.?)?$/i;
  var GODINA = /^(1[5-9]|20)\d\d$/;
  /** Tekst bez KaTeX omotača i naredbi (`\(\frac{1}{2}\)` → `12`) — dovoljno da se vide brojke. */
  function golo(s) {
    return String(s == null ? '' : s).replace(/\\[()[\]]/g, '').replace(/\\[a-z]+/gi, '').replace(/[{}^_]/g, '').trim();
  }
  /** Je li pitanje zadatak koji traži računanje (onda ga igra preskače). */
  function jeRacun(q) {
    if (!q || !q.question) return false;
    if (GLAGOL_RACUNA.test(q.question)) return true;
    var opcije = Array.isArray(q.options) ? q.options : [];
    if (!opcije.length || !opcije.every(function (o) { return BROJCANO.test(golo(o)); })) return false;
    var podaci = (golo(q.question).match(/\d+(?:[.,]\d+)?/g) || []).filter(function (n) { return !GODINA.test(n); });
    return podaci.length >= 2;
  }

  // ── prava težina (faza 2): udio točnih iz baze → razina 1–4 ────────────────────────────────
  // Ispod MIN_POKUSAJA pitanje ostaje na procjeni (inače prvi igrači određuju težinu svima);
  // baza ionako vraća samo ≥ 30 (`game_tezina`), ovdje je ista granica da jezgra ne ovisi o tome.
  var MIN_POKUSAJA = 30;
  /** Razina iz izmjerenog udjela točnih (plan/IGRA.md §2 faza 2): ≥ 70 % → 1 · 40–70 → 2 · 20–40 → 3 · < 20 → 4. */
  function razinaIzUdjela(pokusaja, tocnih) {
    if (!(pokusaja >= MIN_POKUSAJA)) return null;
    var u = tocnih / pokusaja;
    if (u >= 0.7) return 1;
    if (u >= 0.4) return 2;
    if (u >= 0.2) return 3;
    return 4;
  }

  var api = { ZIVOTA: ZIVOTA, ROK_MS: ROK_MS, OSNOVICA: OSNOVICA, brzina: brzina, km: km, razinaNa: razinaNa,
    polozaj: polozaj, rng: rng, sljedece: sljedece, nova: nova, odgovor: odgovor, jeRacun: jeRacun, razinaIzUdjela: razinaIzUdjela, MIN_POKUSAJA: MIN_POKUSAJA };
  root.SokratIgra = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
