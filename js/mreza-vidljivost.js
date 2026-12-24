// ===== SOKRAT STUDY — MREŽA M3: prekidač vidljivosti javnog profila (kartica na `#profile-page`) =====
//
// Čita SVOJ red `profile_identity` (owner-RLS, kao `profile.js`); UPIS ide ISKLJUČIVO kroz RPC
// `set_profile_visibility`. `link` (postoji u bazi) se ne nudi — prema drugima je isto što i javan.
// Baza bez stupca ili RPC-a → kartica ostaje skrivena.

(function () {
  'use strict';

  var NADIMAK = /^[a-z0-9_]{3,20}$/;
  var zadnje = null;   // { uid, javan, nadimak } — profil se precrtava na svaki USER_UPDATED
  var seq = 0;

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var el = function (tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  };
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }

  function crtaj(box, s) {
    box.textContent = '';
    box.hidden = false;
    var h = el('h3', 'profile-card-title', t('mreza.vis.title'));
    h.id = 'profileVidljivostNaslov';
    box.appendChild(h);
    box.appendChild(el('p', 'profile-meta', t('mreza.vis.desc')));

    var b = el('button', 'mail-switch');
    b.type = 'button';
    b.id = 'profileVidljivostSwitch';
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-checked', s.javan ? 'true' : 'false');
    b.setAttribute('aria-labelledby', 'profileVidljivostNaslov profileVidljivostStanje');
    var traka = el('span', 'mail-switch-track');
    traka.setAttribute('aria-hidden', 'true');
    traka.appendChild(el('span', 'mail-switch-thumb'));
    b.appendChild(traka);
    var stanje = el('span', 'mail-switch-label', t(s.javan ? 'mreza.vis.public' : 'mreza.vis.private'));
    stanje.id = 'profileVidljivostStanje';
    b.appendChild(stanje);
    b.addEventListener('click', function () { prebaci(box, s, b); });
    box.appendChild(b);

    var greska = el('p', 'profile-meta mreza-vis-greska', s.greska ? t('mreza.vis.error') : '');
    greska.setAttribute('role', 'alert');
    box.appendChild(greska);

    if (s.nadimak) {
      var a = el('a', 'mreza-autor', t('mreza.vis.view'));
      a.href = routeFor('korisnik', { nadimak: s.nadimak });
      a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('korisnik', { nadimak: s.nadimak }); });
      box.appendChild(a);
    } else {
      box.appendChild(el('p', 'profile-meta', t('mreza.vis.noHandle')));
    }
  }

  function prebaci(box, s, gumb) {
    var c = klijent();
    if (!c) return;
    gumb.disabled = true;
    s.greska = false;
    Promise.resolve(c.rpc('set_profile_visibility', { p_vidljivost: s.javan ? 'private' : 'public' })).then(function (r) {
      if (!r || r.error || !r.data) throw (r && r.error) || new Error('bez_odgovora');
      s.javan = r.data.vidljivost !== 'private';
    }).catch(function () { s.greska = true; }).then(function () {
      if (box.isConnected) crtaj(box, s);
      var novi = document.getElementById('profileVidljivostSwitch');
      if (novi) novi.focus({ preventScroll: true });
    });
  }

  function dovedi(box) {
    if (!window.sokratFokusVidljivosti) return;
    window.sokratFokusVidljivosti = false;
    box.scrollIntoView({ block: 'center' });
  }

  function mount(box, uid) {
    if (!box) return;
    var moj = ++seq;
    if (zadnje && zadnje.uid === uid) crtaj(box, zadnje);
    var c = klijent();
    if (!c) return;
    Promise.resolve(c.from('profile_identity').select('visibility, handle').eq('user_id', uid).maybeSingle()).then(function (r) {
      if (moj !== seq || !box.isConnected || !r || r.error) return;
      var red = r.data || {};
      var nadimak = typeof red.handle === 'string' && NADIMAK.test(red.handle) ? red.handle : '';
      zadnje = { uid: uid, javan: !!red.visibility && red.visibility !== 'private', nadimak: nadimak };
      crtaj(box, zadnje);
      dovedi(box);
    }).catch(function (e) { console.warn('[mreza]', e); });
  }

  window.SokratVidljivost = { mount: mount };
})();
