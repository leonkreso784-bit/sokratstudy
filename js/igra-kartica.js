// IGRA › kartica rezultata kao SLIKA (plan/IGRA.md §2 · 4). Sve u pregledniku: canvas → PNG →
// Web Share s datotekom; gdje toga nema, preuzimanje + link u međuspremnik. Nema poslužitelja,
// baze ni vanjskih zahtjeva (og:image po rezultatu otpada: Supabase ne poslužuje HTML, izmjereno 22.12.).
//
// TEMA: crta se u AKTIVNOJ temi (tokeni se čitaju iz :root). Svih pet tema ima iste tokene
// (ploha/tinta/marka) pa kartica izgleda kao igra na korisnikovu ekranu; zasebna „uvijek svijetla"
// paleta bila bi druga kopija boja izvan tokena (check:palette).
// Tekst ide kroz `fillText` — nema DOM-a, pa ni XSS-a; predugo ime se skraćuje po izmjerenoj širini.
(function () {
  'use strict';
  var W = 1080, H = 1350, PAD = 72;
  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var fmt = function (k, o) { return t(k).replace(/\{(\w+)\}/g, function (_, x) { return o[x] != null ? o[x] : ''; }); };

  function boja(ime, rez) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(ime).trim();
    return v || rez;
  }

  /** Skrati tekst s „…" dok ne stane u `sirina` (mjeri se već postavljenim fontom). */
  function skrati(ctx, tekst, sirina) {
    var s = String(tekst == null ? '' : tekst);
    if (ctx.measureText(s).width <= sirina) return s;
    while (s.length > 1 && ctx.measureText(s + '…').width > sirina) s = s.slice(0, -1);
    return s.replace(/\s+$/, '') + '…';
  }

  function ucitajKartu() {
    var v = (document.querySelector('script[src*="js/loader.js"]') || {}).src || '';
    var tok = (/[?&]v=(\d+)/.exec(v) || [])[1];
    return fetch('assets/igra/karta.json' + (tok ? '?v=' + tok : '')).then(function (r) {
      if (!r.ok) throw new Error('karta ' + r.status);
      return r.json();
    });
  }

  function crtaj(p, karta) {
    var J = window.SokratIgra;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var ctx = c.getContext('2d');
    var obitelj = getComputedStyle(document.body).fontFamily || 'sans-serif';
    var ink0 = boja('--color-ink-0', 'CanvasText'), ink1 = boja('--color-ink-1', 'CanvasText');
    var brand = boja('--color-brand-500', 'Highlight');
    var line = boja('--color-line-strong', 'GrayText');
    function font(w, px) { ctx.font = w + ' ' + px + 'px ' + obitelj; }

    ctx.fillStyle = boja('--color-surface-1', 'Canvas');
    ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';

    // zaglavlje
    ctx.fillStyle = brand; font(700, 34);
    ctx.fillText(skrati(ctx, t('igra.cardRoute'), W - 2 * PAD), PAD, PAD + 34);

    // karta: okvir, more, kopno, ruta
    var mx = PAD, my = 150, mw = W - 2 * PAD, mh = 760;
    ctx.save();
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(mx, my, mw, mh, 36); else ctx.rect(mx, my, mw, mh);
    ctx.clip();
    ctx.fillStyle = boja('--color-surface-0', 'Canvas');
    ctx.fillRect(mx, my, mw, mh);
    var ruta = karta.ruta;
    var xs = ruta.map(function (q) { return q.x; }), ys = ruta.map(function (q) { return q.y; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var rub = 48;
    var sk = Math.min((mw - 2 * rub) / Math.max(1, x1 - x0), (mh - 2 * rub) / Math.max(1, y1 - y0));
    var tx = mx + (mw - (x1 - x0) * sk) / 2 - x0 * sk, ty = my + (mh - (y1 - y0) * sk) / 2 - y0 * sk;
    ctx.translate(tx, ty); ctx.scale(sk, sk);
    try {
      var obala = new Path2D(karta.obala), kopno = boja('--color-surface-2', 'Canvas');
      ctx.fillStyle = kopno;   // iza ruba karte (gore, desno) je kopno, kao u igri (`.igra-kopno-van`)
      ctx.fillRect(-400, -400, karta.W + 800, 400.5);
      ctx.fillRect(karta.W - 0.5, -400, 400.5, karta.H + 800);
      ctx.fill(obala, 'evenodd');
      ctx.save();
      ctx.beginPath(); ctx.rect(2, 2, karta.W - 4, karta.H - 4); ctx.clip();   // okvir karte nije obala
      ctx.strokeStyle = line; ctx.lineWidth = 2 / sk; ctx.stroke(obala);
      ctx.restore();
    } catch (e) { /* Path2D bez SVG-a: ruta bez obale i dalje govori */ }
    function put(do_) {
      ctx.beginPath();
      ctx.moveTo(ruta[0].x, ruta[0].y);
      for (var i = 1; i <= do_.i; i++) ctx.lineTo(ruta[i].x, ruta[i].y);
      ctx.lineTo(do_.x, do_.y);
    }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(ruta[0].x, ruta[0].y);
    ruta.forEach(function (q) { ctx.lineTo(q.x, q.y); });
    ctx.strokeStyle = line; ctx.globalAlpha = 0.55; ctx.lineWidth = 7 / sk; ctx.stroke(); ctx.globalAlpha = 1;
    var pol = J.polozaj(p.km, ruta);
    put(pol);
    ctx.strokeStyle = brand; ctx.lineWidth = 12 / sk; ctx.stroke();
    ctx.beginPath(); ctx.arc(pol.x, pol.y, 22 / sk, 0, Math.PI * 2);
    ctx.fillStyle = boja('--color-surface-1', 'Canvas'); ctx.fill();
    ctx.beginPath(); ctx.arc(pol.x, pol.y, 14 / sk, 0, Math.PI * 2);
    ctx.fillStyle = brand; ctx.fill();
    ctx.restore();

    // tekst
    var sir = W - 2 * PAD, y = my + mh + 100;
    ctx.fillStyle = ink0;
    font(800, 64);
    ctx.fillText(skrati(ctx, p.cilj ? fmt('igra.cardGoal', { ime: p.stanica }) : fmt('igra.cardReached', { ime: p.stanica }), sir), PAD, y);
    y += 70; font(700, 46); ctx.fillStyle = ink1;
    ctx.fillText(skrati(ctx, fmt('igra.cardStats', { km: Math.round(p.km), tocnih: p.tocnih, n: p.pitanja }), sir), PAD, y);
    y += 56; font(500, 36);
    ctx.fillText(skrati(ctx, p.predmetIme + (p.ime ? '  ·  @' + p.ime : ''), sir), PAD, y);
    ctx.fillStyle = boja('--color-ink-2', 'GrayText'); font(500, 30);
    ctx.fillText(skrati(ctx, t('igra.cardFooter'), sir), PAD, H - PAD + 10);
    return c;
  }

  var zadnji = { kljuc: null, obecanje: null };

  /** @returns {Promise<Blob>} PNG 1080×1350; isti podaci → isti (keširan) rezultat, pa je klik na „Podijeli" odmah. */
  function nacrtaj(p) {
    var kljuc = JSON.stringify([p.predmetId, p.predmetIme, p.km, p.stanica, p.cilj, p.tocnih, p.pitanja, p.ime, p.izazov,
      document.documentElement.getAttribute('data-theme'), document.documentElement.lang]);
    if (zadnji.kljuc === kljuc && zadnji.obecanje) return zadnji.obecanje;
    var ob = (p.karta ? Promise.resolve(p.karta) : ucitajKartu()).then(function (karta) {
      return new Promise(function (ok, ne) {
        crtaj(p, karta).toBlob(function (b) { b ? ok(b) : ne(new Error('toBlob')); }, 'image/png');
      });
    });
    zadnji = { kljuc: kljuc, obecanje: ob };
    ob.catch(function () { if (zadnji.obecanje === ob) zadnji = { kljuc: null, obecanje: null }; });
    return ob;
  }

  var blobUrl = null;
  function oslobodi() {
    if (blobUrl) { URL.revokeObjectURL(blobUrl); blobUrl = null; }
    window.removeEventListener('hashchange', oslobodi);
  }

  function poruka(korijen, tekst) {
    var m = korijen.querySelector('.igra-kartica-poruka');
    if (!m) {
      m = document.createElement('p');
      m.className = 'igra-kartica-poruka';
      m.setAttribute('role', 'status');
      korijen.appendChild(m);
    }
    m.textContent = tekst;
  }

  /**
   * @param {object} p v. zaglavlje · @param {Element} [korijen] gdje se prikazuju poruka i veza za preuzimanje
   * @returns {Promise<'share'|'odustao'|'preuzimanje'|'greska'>} ishod (za mjerenje); nikad ne odbija
   */
  function podijeli(p, korijen) {
    korijen = korijen || document.body;
    var url = location.origin + '/#/igra/' + encodeURIComponent(p.predmetId);
    return nacrtaj(p).then(function (blob) {
      var ime = 'sokrat-igra-' + String(p.predmetId).replace(/[^\w-]+/g, '_') + '.png';
      var datoteka = typeof File === 'function' ? new File([blob], ime, { type: 'image/png' }) : null;
      var tekst = fmt('igra.cardShareText', { km: Math.round(p.km), ime: p.stanica }) + ' ' + url;
      function preuzmi() {
        oslobodi();
        blobUrl = URL.createObjectURL(blob);
        window.addEventListener('hashchange', oslobodi);
        var a = korijen.querySelector('.igra-kartica-preuzmi');
        if (!a) {
          a = document.createElement('a');
          a.className = 'igra-kartica-preuzmi';
          korijen.appendChild(a);
        }
        a.href = blobUrl; a.download = ime; a.textContent = t('igra.cardDownload');
        var kopirano = navigator.clipboard && navigator.clipboard.writeText
          ? navigator.clipboard.writeText(url).then(function () { return true; }, function () { return false; })
          : Promise.resolve(false);
        return kopirano.then(function (da) { poruka(korijen, t(da ? 'igra.cardCopied' : 'igra.cardSaved')); return 'preuzimanje'; });
      }
      // neki preglednici bacaju TypeError za canShare({files}): to je „ne može", ne greška → preuzimanje
      var moze = false;
      try { moze = !!(datoteka && navigator.canShare && navigator.canShare({ files: [datoteka] }) && navigator.share); } catch (e) { moze = false; }
      if (moze) {
        return navigator.share({ files: [datoteka], title: t('igra.cardRoute'), text: tekst }).then(function () {
          // uspjeh: ostaci prošlog (neuspjelog) pokušaja više ne govore istinu
          oslobodi();
          var stara = korijen.querySelector('.igra-kartica-preuzmi'); if (stara) stara.remove();
          var por = korijen.querySelector('.igra-kartica-poruka'); if (por) por.remove();
          return 'share';
        }, function (e) {
          if (e && e.name === 'AbortError') return 'odustao';   // korisnik je odustao: nije greška
          return preuzmi();                            // share nije uspio (npr. NotAllowedError): isti put kao bez canShare
        });
      }
      return preuzmi();
    }).catch(function () { poruka(korijen, t('igra.cardError')); return 'greska'; });
  }

  window.SokratIgraKartica = { nacrtaj: nacrtaj, podijeli: podijeli, oslobodi: oslobodi };
})();
