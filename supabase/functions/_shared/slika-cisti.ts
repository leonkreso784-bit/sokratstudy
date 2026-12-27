// ===== SOKRAT STUDY — čišćenje metapodataka iz slike prije JAVNE kopije (BUG-062) =====
//
// ZAŠTO POSTOJI: slika iz osobnog gradiva pri objavi dobiva kopiju u javnom `post-images`. Fotografija s
// telefona nosi EXIF, uključivo GPS mjesto snimanja, pa bi objava materijala objavila i gdje je autor bio.
// Preglednik sliku čisti prije prijenosa (js/slika-priprema.js), ali to je klijent: stare slike i svaki
// drugi klijent ga zaobilaze. Zato javnu kopiju čisti ONAJ TKO JE PRAVI — Edge funkcija.
//
// KAKO: bez dekodiranja slike (Edge nema canvas). Spremnik se čita blok po blok i ostaju SAMO blokovi s popisa
// (ono što mijenja prikaz); sve ostalo, i nepoznato, otpada. Pikseli ostaju bajt u bajt isti.
//   JPEG  od APPn ostaju JFIF, profil boja i Adobe; COM otpada. ORIJENTACIJA se čuva: bez nje bi se uspravna
//         fotografija prikazala polegnuta, pa se umjesto cijelog EXIF-a upisuje najmanji mogući, samo s njom.
//         Kopija staje na EOI-ju: telefoni iza njega dopisuju drugu sliku ili video (MPF, motion photo) s
//         vlastitim GPS-om. Zato se prolazi i kroz piksele; JPEG bez EOI-ja je odbijen kao i PNG bez IEND-a.
//   PNG   popis `PNG_OSTAJE`. WebP: popis `WEBP_OSTAJE`, a zastavice EXIF i XMP u VP8X se gase.
//   GIF   ostaje netaknut (nema EXIF; komentarski i aplikacijski blokovi se ne čiste — svjesno).
//
// PADA ZATVORENO: datoteka čija se građa ne da pročitati baca grešku i NE kopira se. Slika koju ne znamo
// očistiti ne smije postati javna samo zato što je ne razumijemo.
//
// Čisti TS bez Deno API-ja: isti modul vrti i `tests/unit/slika-cisti.test.js` pod Nodeom.

export type Vrsta = 'jpg' | 'png' | 'webp' | 'gif';

function ascii(b: Uint8Array, od: number, n: number): string {
  let s = '';
  for (let i = od; i < od + n && i < b.length; i++) s += String.fromCharCode(b[i]);
  return s;
}

function spoji(dijelovi: Uint8Array[]): Uint8Array {
  let n = 0;
  for (const d of dijelovi) n += d.length;
  const van = new Uint8Array(n);
  let p = 0;
  for (const d of dijelovi) { van.set(d, p); p += d.length; }
  return van;
}

/** Orijentacija (1–8) iz EXIF tijela koje počinje TIFF zaglavljem; 0 ako je nema ili je neispravna. */
function orijentacija(t: Uint8Array): number {
  if (t.length < 14) return 0;
  const mali = t[0] === 0x49 && t[1] === 0x49;
  if (!mali && !(t[0] === 0x4d && t[1] === 0x4d)) return 0;
  const u16 = (o: number) => (mali ? t[o] | (t[o + 1] << 8) : (t[o] << 8) | t[o + 1]);
  const u32 = (o: number) => (mali
    ? (t[o] | (t[o + 1] << 8) | (t[o + 2] << 16) | (t[o + 3] << 24)) >>> 0
    : ((t[o] << 24) | (t[o + 1] << 16) | (t[o + 2] << 8) | t[o + 3]) >>> 0);
  const ifd = u32(4);
  if (ifd + 2 > t.length) return 0;
  const n = u16(ifd);
  for (let i = 0; i < n; i++) {
    const o = ifd + 2 + i * 12;
    if (o + 12 > t.length) return 0;
    if (u16(o) === 0x0112) {
      const v = u16(o + 8);
      return v >= 1 && v <= 8 ? v : 0;
    }
  }
  return 0;
}

/** Najmanji EXIF blok: samo oznaka orijentacije. */
function exifOrijentacije(v: number): Uint8Array {
  return new Uint8Array([
    0xff, 0xe1, 0x00, 0x22,                               // APP1, duljina 34
    0x45, 0x78, 0x69, 0x66, 0x00, 0x00,                   // "Exif\0\0"
    0x4d, 0x4d, 0x00, 0x2a, 0x00, 0x00, 0x00, 0x08,       // TIFF, veliki kraj, IFD0 na 8
    0x00, 0x01,                                           // jedna oznaka
    0x01, 0x12, 0x00, 0x03, 0x00, 0x00, 0x00, 0x01, 0x00, v, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00                                // nema sljedećeg IFD-a
  ]);
}

/** Prvi marker iza komprimiranih piksela; `FF 00` (umetnuta nula), RST0–7 i ispuna `FF FF` su dio piksela. */
function krajSkena(b: Uint8Array, p: number): number {
  while (true) {
    p = b.indexOf(0xff, p);
    if (p < 0 || p + 1 >= b.length) throw new Error('slika_gradja');       // slika nema kraja
    const x = b[p + 1];
    if (x !== 0x00 && x !== 0xff && !(x >= 0xd0 && x <= 0xd7)) return p;
    p++;
  }
}

function jpeg(b: Uint8Array): Uint8Array {
  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) throw new Error('slika_gradja');
  const zadrzi: Uint8Array[] = [];
  let or = 0;
  let p = 2;
  let piksela = false;
  while (true) {
    if (p + 2 > b.length || b[p] !== 0xff) throw new Error('slika_gradja');
    let m = b[p + 1];
    while (m === 0xff) { p++; if (p + 2 > b.length) throw new Error('slika_gradja'); m = b[p + 1]; }   // ispuna
    if (m === 0xd9 && piksela) { zadrzi.push(b.subarray(p, p + 2)); break; }   // EOI: sve iza njega nije ova slika
    if (m <= 0x01 || (m >= 0xd0 && m <= 0xd9) || p + 4 > b.length) throw new Error('slika_gradja');
    const d = (b[p + 2] << 8) | b[p + 3];
    if (d < 2 || p + 2 + d > b.length) throw new Error('slika_gradja');
    const seg = b.subarray(p, p + 2 + d);
    const exif = m === 0xe1 && ascii(b, p + 4, 6) === 'Exif\0\0';
    if (exif && !or) or = orijentacija(b.subarray(p + 10, p + 2 + d));
    // POPIS DOPUŠTENOG, ne zabranjenog: proizvođači pišu mjesto, sličicu i povijest i u APP3–APP15 (C2PA je APP11),
    // a JFXX (APP0) nosi sličicu neizrezanog izvornika. Od APPn ostaje samo ono što mijenja prikaz; COM i JPGn otpadaju.
    const app = m >= 0xe0 && m <= 0xef;
    const treba = app
      ? (m === 0xe0 && ascii(b, p + 4, 5) === 'JFIF\0') || (m === 0xe2 && ascii(b, p + 4, 12) === 'ICC_PROFILE\0') || (m === 0xee && ascii(b, p + 4, 5) === 'Adobe')
      : m < 0xf0;
    if (treba) zadrzi.push(seg);
    p += 2 + d;
    if (m === 0xda) {                                     // SOS; progresivni JPEG ih ima više, s blokovima između
      const kraj = krajSkena(b, p);
      zadrzi.push(b.subarray(p, kraj));
      p = kraj;
      piksela = true;
    }
  }
  const glava: Uint8Array[] = [b.subarray(0, 2)];
  if (or > 1) glava.push(exifOrijentacije(or));
  return spoji([...glava, ...zadrzi]);
}

const PNG_POTPIS = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
// Samo ono što mijenja prikaz (i animacija); sve ostalo, i nepoznato, otpada (npr. `caBX` = C2PA, `tEXt`, `eXIf`).
const PNG_OSTAJE = new Set(['IHDR', 'PLTE', 'IDAT', 'IEND', 'tRNS', 'gAMA', 'cHRM', 'sRGB', 'iCCP', 'sBIT', 'bKGD', 'pHYs', 'cICP', 'mDCV', 'cLLI', 'acTL', 'fcTL', 'fdAT']);

function png(b: Uint8Array): Uint8Array {
  for (let i = 0; i < 8; i++) if (b[i] !== PNG_POTPIS[i]) throw new Error('slika_gradja');
  const van: Uint8Array[] = [b.subarray(0, 8)];
  let p = 8;
  let kraj = false;
  while (p < b.length) {
    if (p + 12 > b.length) throw new Error('slika_gradja');
    const d = ((b[p] << 24) | (b[p + 1] << 16) | (b[p + 2] << 8) | b[p + 3]) >>> 0;
    const tip = ascii(b, p + 4, 4);
    const dalje = p + 12 + d;
    if (dalje > b.length) throw new Error('slika_gradja');
    if (PNG_OSTAJE.has(tip)) van.push(b.subarray(p, dalje));
    p = dalje;
    if (tip === 'IEND') { kraj = true; break; }           // sve iza IEND-a nije slika: ne kopira se
  }
  if (!kraj) throw new Error('slika_gradja');
  return spoji(van);
}

const WEBP_OSTAJE = new Set(['VP8 ', 'VP8L', 'VP8X', 'ALPH', 'ANIM', 'ANMF', 'ICCP']);

function webp(b: Uint8Array): Uint8Array {
  if (b.length < 12 || ascii(b, 0, 4) !== 'RIFF' || ascii(b, 8, 4) !== 'WEBP') throw new Error('slika_gradja');
  const van: Uint8Array[] = [];
  let p = 12;
  while (p < b.length) {
    if (p + 8 > b.length) throw new Error('slika_gradja');
    const tip = ascii(b, p, 4);
    const d = (b[p + 4] | (b[p + 5] << 8) | (b[p + 6] << 16) | (b[p + 7] << 24)) >>> 0;
    const dalje = p + 8 + d + (d & 1);                    // blokovi su poravnati na paran broj bajtova
    if (p + 8 + d > b.length) throw new Error('slika_gradja');
    if (WEBP_OSTAJE.has(tip)) {
      const blok = b.slice(p, Math.min(dalje, b.length));
      if (tip === 'VP8X' && d >= 1) blok[8] &= ~0x0c;     // ugasi zastavice EXIF (0x08) i XMP (0x04)
      van.push(blok);
      if (blok.length & 1) van.push(new Uint8Array(1));
    }
    p = dalje;
  }
  if (!van.length) throw new Error('slika_gradja');
  let n = 4;
  for (const d of van) n += d.length;
  const glava = new Uint8Array(12);
  glava.set(b.subarray(0, 12));
  glava[4] = n & 0xff; glava[5] = (n >>> 8) & 0xff; glava[6] = (n >>> 16) & 0xff; glava[7] = (n >>> 24) & 0xff;
  return spoji([glava, ...van]);
}

/** Vrsta po SADRŽAJU, ne po imenu datoteke; `null` ako nije nijedna od četiri. */
export function vrstaPoSadrzaju(b: Uint8Array): Vrsta | null {
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.length >= 8 && PNG_POTPIS.every((x, i) => b[i] === x)) return 'png';
  if (b.length >= 12 && ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 4) === 'WEBP') return 'webp';
  if (b.length >= 6 && (ascii(b, 0, 6) === 'GIF87a' || ascii(b, 0, 6) === 'GIF89a')) return 'gif';
  return null;
}

/**
 * Vrati iste piksele bez metapodataka. `ext` je nastavak putanje: sadržaj mu mora odgovarati, inače bi
 * JPEG s GPS-om preimenovan u `.gif` prošao netaknut.
 */
export function ocistiSliku(b: Uint8Array, ext: string): Uint8Array {
  const v = vrstaPoSadrzaju(b);
  if (!v || v !== ext) throw new Error('slika_vrsta');
  if (v === 'jpg') return jpeg(b);
  if (v === 'png') return png(b);
  if (v === 'webp') return webp(b);
  return b;
}
