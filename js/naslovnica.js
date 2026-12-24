// ===== SOKRAT STUDY — WIDGETI 4: slika (naslovnica) materijala =====
//
// Prozor iz „⋯ › Slika" na polici. Stiže lijeno (paket `naslovnica`). Ugovor baze: `supabase/w2-naslovnica.sql`
// — datoteka u PRIVATNOM `node-images` pod `<uid>/<čvor>/<ime>.<ext>`, a `nodes.cover_path` postavlja
// ISKLJUČIVO RPC `postavi_naslovnicu`. Granica PRIJENOSA i vrste su iste kao kod slika gradiva
// (`block-editor-media.js`; da se ne raziđu čuva `tests/unit/naslovnica.test.js`), a bucket ih nameće i sam.
// Granica IZVORNE datoteke je veća jer se fotografija prije prijenosa smanjuje na uređaju (urednik to ne radi).
//
// ⚠️ Ime materijala ide ISKLJUČIVO kroz `textContent`. Pregled prije spremanja je `data:` adresa jer CSP
//    ne dopušta `blob:`.

(function () {
  'use strict';

  var NAJVISE_BAJTOVA = 5 * 1024 * 1024;       // prijenos (= bucket file_size_limit)
  var NAJVISE_IZVORNIH = 25 * 1024 * 1024;     // datoteka s uređaja; veća se ne čita
  var NAJVECA_STRANICA = 1600;                 // px, dulja stranica poslije smanjivanja
  var MALI_PNG = 1024 * 1024;                  // PNG do ove veličine (i ≤ 1600 px) ostaje PNG i kad je neproziran
  var KVALITETA = 0.82;
  var VRSTE = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };

  var t = function (k) { return typeof window.t === 'function' ? window.t('materials.cover.' + k) : k; };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  var ikona = function (cls) {
    var i = el('i', 'fas ' + cls);
    i.setAttribute('aria-hidden', 'true');
    return i;
  };
  function toast(m) { if (typeof window.showToast === 'function') window.showToast(m); }
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }
  function korisnik() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null; }

  /** Datoteka s uređaja: `null` ako se smije čitati, inače ključ poruke. HEIC i sl. prolaze — dekoder odlučuje. */
  function provjeri(file) {
    var vrsta = file ? String(file.type || '') : '';
    var slika = vrsta ? vrsta.indexOf('image/') === 0 && vrsta !== 'image/svg+xml' : /\.hei[cf]$/i.test(String(file && file.name));
    if (!slika) return 'errType';
    if (file.size > NAJVISE_IZVORNIH) return 'errSizeSource';
    return null;
  }

  /** Ono što stvarno ide na poslužitelj. */
  function provjeriPrijenos(blob) {
    if (!blob || !Object.prototype.hasOwnProperty.call(VRSTE, blob.type)) return 'errType';
    if (blob.size > NAJVISE_BAJTOVA) return 'errSize';
    return null;
  }

  function mjere(w, h) {
    var k = Math.min(1, NAJVECA_STRANICA / Math.max(w, h));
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

  function izPlatna(platno, vrsta) {
    return new Promise(function (ok) { platno.toBlob(ok, vrsta, KVALITETA); });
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
   * Priprema za prijenos. PRIVATNOST: objavljena naslovnica je javna, pa se svaka slika (bez povećavanja) crta
   * na canvas i kodira iznova — EXIF s GPS lokacijom i ostali metapodaci nikad ne odu, ni kad je izlaz veći
   * od izvora. PNG ostaje PNG ako je proziran ili malen i stane u granicu; ostalo ide na bijelu podlogu kao
   * JPEG, ili WebP kad ga preglednik zna i manji je. Odbija se s ključem poruke.
   * ⚠️ Jedina iznimka je GIF (canvas bi ubio animaciju): ide netaknut. Nema EXIF GPS u praksi; njegove
   * aplikacijske (XMP) i komentarske blokove NE čistimo.
   */
  function smanji(file) {
    var poznata = Object.prototype.hasOwnProperty.call(VRSTE, file.type);
    var pad = function () { throw { poruka: poznata ? 'errRead' : 'errDecode' }; };
    return jeGif(file).then(function (gif) {
      if (gif && file.type === 'image/gif') return file;
      return dekodiraj(file).then(function (d) {
        if (!d.w || !d.h) throw new Error('prazna');
        var m = mjere(d.w, d.h), cijela = m.w === d.w && m.h === d.h;
        var platno = document.createElement('canvas');
        platno.width = m.w;
        platno.height = m.h;
        var x = platno.getContext('2d');
        x.drawImage(d.slika, 0, 0, m.w, m.h);
        if (d.slika.close) d.slika.close();
        var png = file.type === 'image/png' && ((cijela && file.size <= MALI_PNG) || prozirna(x, m.w, m.h));
        return (png ? izPlatna(platno, 'image/png') : Promise.resolve(null)).then(function (izlazPng) {
          if (izlazPng && izlazPng.size <= NAJVISE_BAJTOVA) return izlazPng;
          x.globalCompositeOperation = 'destination-over';   // bijela podloga IZA slike: prozirnost bi u JPEG-u postala crna
          x.fillStyle = 'white';
          x.fillRect(0, 0, m.w, m.h);
          return Promise.all([izPlatna(platno, 'image/jpeg'), izPlatna(platno, 'image/webp')]).then(function (r) {
            var jpg = r[0], webp = r[1];    // bez WebP kodera `toBlob` vrati PNG
            var izlaz = webp && webp.type === 'image/webp' && (!jpg || webp.size < jpg.size) ? webp : jpg;
            if (!izlaz) throw new Error('koder');
            return izlaz;
          });
        });
      });
    }).catch(pad);
  }

  function obrisi(put) {
    var c = klijent();
    if (!c) return Promise.resolve();
    return c.storage.from(window.SokratNodeImages.BUCKET).remove([put])
      .then(function () {}, function () { /* siroče u privatnom bucketu; korisniku ništa ne mijenja */ });
  }

  /**
   * Staru naslovnicu briše SAMO kad se pouzdano zna da je gradivo tog materijala ne koristi (ista putanja
   * može stajati kao `node-img:`). Nečitljivo gradivo = dvojba = datoteka ostaje.
   */
  function obrisiStaru(node, put) {
    var c = klijent();
    if (!put || !c) return Promise.resolve();
    return Promise.resolve(c.from('node_content').select('payload').eq('node_id', node).single()).then(function (r) {
      if (!r || r.error || !r.data) return;
      if (JSON.stringify(r.data.payload || {}).indexOf(put) !== -1) return;
      return obrisi(put);
    }, function () {});
  }

  function postavi(node, put) {
    var c = klijent();
    return Promise.resolve(c.rpc('postavi_naslovnicu', { p_node: node, p_put: put })).then(function (r) {
      if (r && r.error) throw r.error;
    });
  }

  /** Prijenos pa RPC; padne li RPC, netom prenesena datoteka se briše. */
  function prenesi(node, file) {
    var c = klijent(), u = korisnik(), NI = window.SokratNodeImages;
    if (!c || !u || !NI) return Promise.reject({ poruka: 'errUpload' });
    var put = NI.newPath(u.id, node, VRSTE[file.type]);
    return Promise.resolve(c.storage.from(NI.BUCKET).upload(put, file, { contentType: file.type, upsert: false }))
      .then(function (r) { if (r && r.error) throw r.error; })
      .catch(function () { throw { poruka: 'errUpload' }; })
      .then(function () {
        return postavi(node, put).catch(function (e) {
          return obrisi(put).then(function () { throw { poruka: 'errSave', izvor: e }; });
        });
      })
      .then(function () { return put; });
  }

  /**
   * @param {{node:string, ime:string, boja:string, put:(string|null), greska:function, spremljeno:function, zatvoreno:function}} o
   */
  function otvori(o) {
    if (document.querySelector('.naslovnica-modal')) return;
    var m = el('sokrat-modal', 'naslovnica-modal');
    m.setAttribute('aria-labelledby', 'naslovnicaNaslov');
    var k = el('div', 'naslovnica__card');
    var h = el('h3', 'naslovnica__title', t('title'));
    h.id = 'naslovnicaNaslov';
    k.appendChild(h);

    var pregled = el('div', 'naslovnica__pregled ploha-boje');
    pregled.style.setProperty('--tile-color', o.boja);
    pregled.setAttribute('data-ink', typeof window.inkForTint === 'function' ? window.inkForTint(o.boja) : 'light');
    pregled.appendChild(el('span', null, t('preview')));
    pregled.appendChild(el('b', null, o.ime));
    k.appendChild(pregled);

    var odabrana = null, uTijeku = false;
    function pokazi(url, neuspjeh) {
      var stara = pregled.querySelector('img');
      if (stara) stara.remove();
      pregled.classList.remove('naslovnica__pregled--foto');
      if (!url) return;
      var img = el('img');
      img.alt = '';
      img.decoding = 'async';
      img.addEventListener('load', function () { pregled.classList.add('naslovnica__pregled--foto'); });
      img.addEventListener('error', function () { img.remove(); if (neuspjeh) neuspjeh(); });
      img.src = url;
      pregled.insertBefore(img, pregled.firstChild);
    }
    if (o.put && window.SokratNodeImages) {
      window.SokratNodeImages.sign(o.put).then(function (url) { if (!odabrana) pokazi(url); });
    }

    var status = el('p', 'naslovnica__status');
    status.setAttribute('role', 'status');
    status.hidden = true;
    function javi(tekst, greska) {
      status.hidden = !tekst;
      status.classList.toggle('is-error', !!greska);
      status.textContent = tekst || '';
    }

    function izbor(ime, ikonaCls, natpis, napomena, klik) {
      var b = el('button', 'naslovnica__izbor');
      b.type = 'button';
      b.setAttribute('data-naslovnica', ime);
      b.appendChild(ikona(ikonaCls));
      var s = el('span', null, natpis);
      if (napomena) s.appendChild(el('small', null, napomena));
      b.appendChild(s);
      b.addEventListener('click', klik);
      k.appendChild(b);
      return b;
    }
    function polje(kamera) {
      var f = el('input');
      f.type = 'file';
      f.accept = 'image/*';
      if (kamera) f.setAttribute('capture', 'environment');
      f.hidden = true;
      f.setAttribute('data-naslovnica-datoteka', kamera ? 'kamera' : 'galerija');
      f.addEventListener('change', function () {
        var file = f.files && f.files[0];
        f.value = '';                    // ista datoteka smije se izabrati ponovno
        if (file) odaberi(file);
      });
      k.appendChild(f);
      return f;
    }
    var kamera = polje(true), galerija = polje(false);
    izbor('kamera', 'fa-camera', t('camera'), t('cameraHint'), function () { kamera.click(); });
    izbor('galerija', 'fa-image', t('gallery'), t('galleryHint'), function () { galerija.click(); });
    var makni = o.put ? izbor('makni', 'fa-trash', t('remove'), null, ukloni) : null;
    if (makni) makni.classList.add('naslovnica__izbor--makni');

    k.appendChild(el('p', 'naslovnica__napomena', t('note')));
    k.appendChild(status);

    var radnje = el('div', 'naslovnica__radnje');
    var odustani = el('button', 'cta-button secondary', t('cancel'));
    odustani.type = 'button';
    odustani.addEventListener('click', function () { m.close(); });
    var spremi = el('button', 'cta-button primary', t('save'));
    spremi.type = 'button';
    spremi.setAttribute('data-naslovnica', 'spremi');
    spremi.hidden = true;
    spremi.addEventListener('click', posalji);
    radnje.appendChild(odustani);
    radnje.appendChild(spremi);
    k.appendChild(radnje);
    m.appendChild(k);

    function zauzmi(da) {
      uTijeku = da;
      k.setAttribute('aria-busy', String(da));
      k.querySelectorAll('.naslovnica__izbor').forEach(function (b) { b.disabled = da; });
      spremi.disabled = da;
    }
    function ponisti() { odabrana = null; spremi.hidden = true; }
    function neCitljiva() { ponisti(); javi(t('errRead'), true); }
    function odaberi(file) {
      if (uTijeku) return;
      ponisti();
      var kljuc = provjeri(file);
      if (kljuc) { javi(t(kljuc), true); return; }
      zauzmi(true);
      javi(t('prepare'));
      smanji(file).then(function (blob) {
        var k2 = provjeriPrijenos(blob);
        if (k2) throw { poruka: k2 };
        return uDataUrl(blob).then(function (url) {
          zauzmi(false);
          odabrana = blob;
          spremi.hidden = false;
          javi('');
          pokazi(url, neCitljiva);
          spremi.focus();
        });
      }).catch(function (e) {
        zauzmi(false);
        javi(t((e && e.poruka) || 'errRead'), true);
      });
    }

    /** Uspjeh: polica se osvježi, stara datoteka ide ako je nitko ne drži, prozor se zatvara. */
    function gotovo(put, poruka) {
      o.spremljeno(put);
      obrisiStaru(o.node, o.put);
      if (m.isConnected) m.close();
      toast(poruka);
    }
    function pad(e, zadano) {
      zauzmi(false);
      var izvor = e && e.izvor;
      var tekst = izvor && /node_|auth_required|JWT/.test(String(izvor.message)) ? o.greska(izvor) : t((e && e.poruka) || zadano);
      if (m.isConnected) javi(tekst, true); else toast(tekst);
    }
    function posalji() {
      if (uTijeku || !odabrana) return;
      zauzmi(true);
      javi(t('busy'));
      prenesi(o.node, odabrana).then(function (put) { gotovo(put, t('saved')); }, function (e) { pad(e, 'errSave'); });
    }
    function ukloni() {
      if (uTijeku) return;
      zauzmi(true);
      javi(t('busy'));
      postavi(o.node, null).then(function () { gotovo(null, t('removed')); },
        function (e) { pad({ poruka: 'errSave', izvor: e }, 'errSave'); });
    }

    m.addEventListener('sokrat-modal:close', function () { m.remove(); o.zatvoreno(); });
    document.body.appendChild(m);
    m.open();
  }

  window.SokratNaslovnica = { otvori: otvori, _: { provjeri: provjeri, provjeriPrijenos: provjeriPrijenos, mjere: mjere,
    NAJVISE_BAJTOVA: NAJVISE_BAJTOVA, NAJVISE_IZVORNIH: NAJVISE_IZVORNIH, VRSTE: VRSTE } };
})();
