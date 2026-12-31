// ===== SOKRAT STUDY — MREŽA M6: rezultat dnevnog izazova kao objava u zajednici (plan/MREZA.md §5) =====
//
// Obrazac na kraju igre (gumb crta `js/igra.js`; paket `mreza` stiže tek na dodir). Šalje se SAMO id igre i
// komentar: km i broj točnih upisuje baza (`supabase/m6-rezultat.sql`), pa se ovdje brojke nikad ne predaju.
//
// ⚠️ Sve iz podataka ide ISKLJUČIVO kroz `textContent`.

(function () {
  'use strict';

  var M = window.SokratMreza, K = window.SokratMrezaKomentari, el = M.alati.el;
  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var GRESKE = {
    rezultat_nema: 'mreza.rezultat.errNema', rezultat_neispravno: 'mreza.rezultat.errNema',
    rezultat_star: 'mreza.rezultat.errStar', rezultat_uklonjen: 'mreza.rasprava.removed',
    rezultat_prijavljen: 'mreza.rezultat.errPrijavljen',
    handle_invalid: 'profile.handleErrInvalid', handle_reserved: 'profile.handleErrReserved',
    handle_taken: 'profile.handleErrTaken', handle_cooldown: 'profile.handleErrCooldown'
  };
  function ime(e) { return String((e && e.message) || '').split(':')[0].trim(); }
  function greska(e) { return GRESKE.hasOwnProperty(ime(e)) ? GRESKE[ime(e)] : K.greska(e); }

  function polje(forma, kljuc, unos) {
    var n = el('label', 'mreza-polje');
    n.appendChild(el('span', null, t(kljuc)));
    unos.classList.add('auth-modal__input');
    n.appendChild(unos);
    forma.appendChild(n);
    return n;
  }

  function objavljeno(okvir, d) {
    var put = { predmet: d.predmet, rasprava: d.id };
    okvir.textContent = '';
    var p = el('p', 'mreza-status', t('mreza.rezultat.gotovo'));
    p.setAttribute('role', 'status');
    okvir.appendChild(p);
    var a = el('a', 'igra-gumb igra-gumb--poveznica mreza-rezultat-veza', t('mreza.rezultat.pogledaj'));
    a.href = routeFor('zajednica', put);
    a.addEventListener('click', function (e) { e.preventDefault(); navigateTo('zajednica', put); });
    okvir.appendChild(a);
    a.focus({ preventScroll: true });
  }

  /** Zamijeni sadržaj `okvir`a obrascem. `poslije(nova)` javlja uspjeh (metrika). */
  function otvori(okvir, run, poslije) {
    var forma = el('form', 'mreza-obrazac mreza-rezultat-forma');
    forma.noValidate = true;
    var tekst = el('textarea');
    tekst.rows = 2;
    tekst.maxLength = 500;
    polje(forma, 'mreza.rezultat.komentar', tekst);
    // Nadimak se traži TU, i to tek kad ga baza zatraži: odlazak na profil bi zatvorio kraj igre, a s njim i rezultat.
    var nadimak = el('input');
    nadimak.type = 'text';
    nadimak.maxLength = 20;
    nadimak.autocapitalize = 'none';
    nadimak.autocomplete = 'off';
    nadimak.spellcheck = false;
    var nadimakRed = polje(forma, 'profile.handleLabel', nadimak);
    nadimakRed.appendChild(el('small', 'mreza-kom__autor', t('profile.handleHint')));
    nadimakRed.hidden = true;
    forma.appendChild(el('p', 'mreza-kom__autor', t('mreza.rezultat.opis')));
    var salji = el('button', 'igra-gumb', t('mreza.objavi.objavi'));
    salji.type = 'submit';
    forma.appendChild(salji);
    var poruka = el('p', 'mreza-status is-error');
    poruka.setAttribute('role', 'alert');
    forma.appendChild(poruka);

    forma.addEventListener('submit', function (e) {
      e.preventDefault();
      if (salji.disabled) return;
      salji.disabled = true;
      poruka.textContent = '';
      var prvo = nadimakRed.hidden ? Promise.resolve()
        : M.rpc('set_profile_handle', { p_handle: nadimak.value.trim().toLowerCase() }).then(function () { nadimakRed.hidden = true; });
      prvo.then(function () {
        return M.rpc('rezultat_objavi', { p_run: run, p_tekst: tekst.value || null });
      }).then(function (d) {
        if (!d || !d.id) throw new Error('bez_objave');
        if (poslije) poslije(d.nova !== false);
        if (okvir.isConnected) objavljeno(okvir, d);
      }).catch(function (err) {
        salji.disabled = false;
        poruka.textContent = t(greska(err));
        if (ime(err) === 'objava_nadimak') { nadimakRed.hidden = false; nadimak.focus(); }
      });
    });
    okvir.textContent = '';
    okvir.appendChild(forma);
    tekst.focus({ preventScroll: true });
  }

  window.SokratMrezaRezultat = { otvori: otvori };
})();
