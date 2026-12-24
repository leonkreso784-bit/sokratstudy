// ===== SOKRAT STUDY — priprema slike prije prijenosa (naslovnica + urednik gradiva) =====
//
// PRIVATNOST (BUG-062): objavljena slika je javna (naslovnica; slike gradiva kopira Edge `objava-slike` u javni
// `post-images`), pa se svaka JPEG/PNG/WebP crta na canvas i kodira iznova — EXIF s GPS lokacijom i ostali
// metapodaci nikad ne odu, ni kad je izlaz veći od izvora. Kad se ne da pripremiti, NIŠTA se ne šalje.
// ⚠️ Jedina iznimka je GIF (canvas bi ubio animaciju), prepoznat po SADRŽAJU: ide netaknut. Nema EXIF GPS u
// praksi; njegove aplikacijske (XMP) i komentarske blokove NE čistimo.
//
// Jedini izvor granica i vrsta. Učitava se PRIJE `naslovnica.js` (paket) i `block-editor-media.js` (editor.html).

(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  var NAJVISE_BAJTOVA = 5 * 1024 * 1024;       // prijenos (= bucket file_size_limit)
  var NAJVISE_IZVORNIH = 25 * 1024 * 1024;     // datoteka s uređaja; veća se ne čita
  var VRSTE = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };

  /** Dimenzije poslije smanjivanja (bez povećavanja). */
  function mjere(w, h, stranica) {
    var k = Math.min(1, stranica / Math.max(w, h));
    return { w: Math.max(1, Math.round(w * k)), h: Math.max(1, Math.round(h * k)) };
  }

  function uDataUrl(blob) {
    return new Promise(function (ok, ne) {
      var citac = new FileReader();
      citac.onload = function () { ok(String(citac.result)); };
      citac.onerror = ne;
      citac.readAsDataURL(blob);
    });
  }

  /** `<img>` + `data:` (CSP ne dopušta `blob:`); preglednik EXIF orijentaciju primijeni sam. */
  function dekodirajImg(file) {
    return uDataUrl(file).then(function (url) {
      var img = new Image();
      img.src = url;
      return img.decode().then(function () {
        return { slika: img, w: img.naturalWidth, h: img.naturalHeight };
      });
    });
  }

  function dekodiraj(file) {
    if (typeof createImageBitmap !== 'function') return dekodirajImg(file);
    return createImageBitmap(file, { imageOrientation: 'from-image' }).then(function (b) {
      return { slika: b, w: b.width, h: b.height };
    }, function () { return dekodirajImg(file); });
  }

  /** GIF po SADRŽAJU: `file.type` dolazi iz nastavka, pa bi preimenovan JPEG inače prošao netaknut. */
  function jeGif(file) {
    return file.slice(0, 4).arrayBuffer().then(function (b) {
      return String.fromCharCode.apply(null, new Uint8Array(b)) === 'GIF8';
    });
  }

  function prozirna(x, w, h) {
    var p = x.getImageData(0, 0, w, h).data;
    for (var i = 3; i < p.length; i += 4) if (p[i] < 255) return true;
    return false;
  }

  /**
   * PNG ostaje PNG ako je proziran, uz `cuvajPng` ili je izvor malen i nesmanjen, a izlaz stane u granicu; ostalo ide na
   * bijelu podlogu kao JPEG, ili WebP kad ga preglednik zna i manji je. Proziran WebP ostaje proziran.
   * @param {File|Blob} file
   * @param {{stranica?:number, cuvajPng?:boolean, kvaliteta?:number}} [o] zadano = naslovnica
   * @returns {Promise<Blob>} `type` je stvarna vrsta izlaza; odbija se s `{poruka:'errRead'|'errDecode'}`.
   */
  function pripremi(file, o) {
    o = o || {};
    var stranica = o.stranica || 1600, malPng = 1024 * 1024, kvaliteta = o.kvaliteta || 0.82;
    var poznata = Object.prototype.hasOwnProperty.call(VRSTE, file.type);
    var pad = function () { throw { poruka: poznata ? 'errRead' : 'errDecode' }; };
    return jeGif(file).then(function (gif) {
      if (gif) return file.type === 'image/gif' ? file : file.slice(0, file.size, 'image/gif');
      return dekodiraj(file).then(function (d) {
        if (!d.w || !d.h) throw new Error('prazna');
        var m = mjere(d.w, d.h, stranica), cijela = m.w === d.w && m.h === d.h;
        var platno = document.createElement('canvas');
        platno.width = m.w;
        platno.height = m.h;
        var x = platno.getContext('2d');
        x.drawImage(d.slika, 0, 0, m.w, m.h);
        if (d.slika.close) d.slika.close();
        var izPlatna = function (vrsta) {
          return new Promise(function (ok) { platno.toBlob(ok, vrsta, kvaliteta); });
        };
        var proziran = (file.type === 'image/png' || file.type === 'image/webp') && prozirna(x, m.w, m.h);
        var png = proziran || (file.type === 'image/png' && (o.cuvajPng || (cijela && file.size <= malPng)));
        return (png ? izPlatna('image/png') : Promise.resolve(null)).then(function (izlazPng) {
          if (izlazPng && izlazPng.size <= NAJVISE_BAJTOVA) return izlazPng;
          x.globalCompositeOperation = 'destination-over';   // bijela podloga IZA slike: prozirnost bi u JPEG-u postala crna
          x.fillStyle = 'white';
          x.fillRect(0, 0, m.w, m.h);
          return Promise.all([izPlatna('image/jpeg'), izPlatna('image/webp')]).then(function (r) {
            var jpg = r[0], webp = r[1];    // bez WebP kodera `toBlob` vrati PNG
            var izlaz = webp && webp.type === 'image/webp' && (!jpg || webp.size < jpg.size) ? webp : jpg;
            if (!izlaz) throw new Error('koder');
            return izlaz;
          });
        });
      });
    }).catch(pad);
  }

  window.SokratSlika = { NAJVISE_BAJTOVA: NAJVISE_BAJTOVA, NAJVISE_IZVORNIH: NAJVISE_IZVORNIH, VRSTE: VRSTE,
    mjere: mjere, uDataUrl: uDataUrl, pripremi: pripremi };
})();
