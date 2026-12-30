// ===== SOKRAT STUDY — prekidač „mail kad netko odgovori" (MREZA.md §8/5; paket `mreza`) =====
//
// `SokratMrezaMail.prekidac(izvor)` vraća redak s prekidačem; `izvor` = `obavijesti` | `rasprava` | `objava`.
// Na raspravi i objavi redak se otkriva samo ako je isključeno (i ostaje do odlaska sa stranice).
// Pristanak je u bazi (`supabase/m9-mail-sazetak.sql`), odvojen od „Obavijesti mailom" u profilu.

(function () {
  'use strict';

  var M = window.SokratMreza;
  if (!M) return;
  var el = M.alati.el;
  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };

  var S = null;          // { uid, v: null|bool, salje, greska: null|broj navigacije }
  var otkriven = null;   // broj navigacije na kojoj je redak otkriven na sadržaju
  var broj = 0;

  // ⚠️ `SokratAuth` i `brojNavigacija` su leksički globali → GOLO ime (CLAUDE.md).
  function uid() { var u = (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null; return (u && u.id) || null; }
  function mjesto() { return typeof brojNavigacija === 'number' ? brojNavigacija : 0; }

  function prikazi(n) {
    var s = S, b = n.querySelector('button'), oznaka = n.querySelector('.mail-switch-label');
    var zna = !!s && s.v !== null;
    var smije = !!s && s.greska === null;
    if (smije && n.getAttribute('data-izvor') !== 'obavijesti') {
      if (s.v === false) otkriven = mjesto();
      smije = zna && otkriven === mjesto();
    }
    n.hidden = !smije;
    b.disabled = !zna;
    if (zna) b.setAttribute('aria-checked', s.v ? 'true' : 'false');
    else b.removeAttribute('aria-checked');
    // ne `disabled` dok se sprema: onemogućen gumb gubi fokus
    if (zna && s.salje) b.setAttribute('aria-disabled', 'true');
    else b.removeAttribute('aria-disabled');
    oznaka.textContent = zna ? t(s.v ? 'profile.mailOn' : 'profile.mailOff') : '';
  }

  function sve() { Array.prototype.forEach.call(document.querySelectorAll('.mreza-mail'), prikazi); }

  function ucitaj(id) {
    var s = S = { uid: id, v: null, salje: false, greska: null };
    M.rpc('mail_sazetak_stanje').then(function (d) {
      if (!d || typeof d.ukljuceno !== 'boolean') throw new Error('oblik');
      s.v = d.ukljuceno;
    }).catch(function () { s.greska = mjesto(); }).then(function () { if (S === s) sve(); });
  }

  function prebaci() {
    var s = S;
    if (!s || s.v === null || s.salje || s.uid !== uid()) return;
    var novo = !s.v, izvor = this.closest('.mreza-mail').getAttribute('data-izvor');
    s.v = novo;
    s.salje = true;
    sve();
    var jezik = typeof window.getUiLang === 'function' && window.getUiLang() === 'hr' ? 'hr' : 'en';
    M.rpc('mail_sazetak_postavi', { p_ukljuceno: novo, p_izvor: izvor, p_jezik: jezik }).then(function (d) {
      if (!d || typeof d.ukljuceno !== 'boolean') throw new Error('oblik');
      s.v = d.ukljuceno;
      return s.v ? 'mreza.mail.on' : 'mreza.mail.off';
    }).catch(function () {
      s.v = !novo;
      return 'profile.mailErr';
    }).then(function (poruka) {
      s.salje = false;
      if (S !== s) return;   // račun se promijenio dok je odgovor putovao
      sve();
      if (typeof showToast === 'function') showToast(t(poruka));
    });
  }

  function prekidac(izvor) {
    var id = uid(), n = el('div', 'mreza-mail'), i = ++broj;
    n.setAttribute('data-izvor', izvor);
    var tekst = el('div', 'mreza-mail__tekst');
    var naslov = el('p', 'mreza-mail__naslov', t('mreza.mail.title'));
    var opis = el('p', 'mreza-mail__opis', t('mreza.mail.desc'));
    naslov.id = 'mrezaMailNaslov' + i;
    opis.id = 'mrezaMailOpis' + i;
    tekst.appendChild(naslov);
    tekst.appendChild(opis);
    n.appendChild(tekst);
    var b = el('button', 'mail-switch');
    b.type = 'button';
    b.setAttribute('role', 'switch');
    b.setAttribute('data-fokus', 'mail:' + izvor);
    var traka = el('span', 'mail-switch-track');
    traka.setAttribute('aria-hidden', 'true');
    traka.appendChild(el('span', 'mail-switch-thumb'));
    b.appendChild(traka);
    var stanje = el('span', 'mail-switch-label');
    stanje.id = 'mrezaMailStanje' + i;
    b.appendChild(stanje);
    b.setAttribute('aria-labelledby', naslov.id + ' ' + stanje.id);
    b.setAttribute('aria-describedby', opis.id);
    b.addEventListener('click', prebaci);
    n.appendChild(b);
    if (!id) S = null;
    else if (!S || S.uid !== id || (S.greska !== null && S.greska !== mjesto())) ucitaj(id);
    prikazi(n);
    return n;
  }

  // Zajednički uređaj: tuđi izbor se ne pamti. Ova se datoteka prijavljuje PRIJE modula koji crtaju redak.
  M.naRacun(function () {
    S = null;
    otkriven = null;
    sve();
  });

  window.SokratMrezaMail = { prekidac: prekidac };
})();
