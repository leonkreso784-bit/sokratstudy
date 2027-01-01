// ===== SOKRAT STUDY — MREŽA M3: glas „korisno" i „Spremi na policu" (plan/MREZA.md §5) =====
//
// Prijavljuje se na stranicu objave kroz `SokratMreza.prosiri`. Stanje je po id-u objave: precrtavanje
// (jezik) ne zove bazu ponovno, a novi ulazak na objavu (nov pogled) dohvaća svježe. ⚠️ Klik i dolazak
// podataka mijenjaju SAMO svoj kontejner, nikad `osvjezi()`: ostatak ekrana (npr. tekst koji korisnik
// piše) ostaje netaknut. Sve brane drži BAZA i Edge `spremi-objavu`; ovdje je samo sučelje.
//
// ⚠️ Sve iz podataka (imena polica, kodovi) ide ISKLJUČIVO kroz `textContent`.

(function () {
  'use strict';

  var Z = window.SokratMreza;
  if (!Z) return;
  var NOVA = 'nova';                       // vrijednost izbora „Nova polica…"
  var NAJVISE_POLICA = 2000, STRANICA = 1000;
  var stanja = Object.create(null);        // id objave → stanje
  // Gumb koji nestane s crtanjem predaje fokus nasljedniku, inače tipkovnica i čitač ekrana kreću od vrha stranice.
  var NASLJEDNIK = {
    mrezaSpremi: ['mrezaPolica'],
    mrezaPolica: ['mrezaOtvori'],
    mrezaPolicaIme: ['mrezaOtvori'],
    mrezaSpremiPotvrdi: ['mrezaOtvori'],
    mrezaKorisnostPonovi: ['mrezaKorisno']
  };

  // kod greške Edgea (dio poruke prije dvotočke) → ključ rječnika
  var GRESKE_SPREMI = {
    spremi_limit: 'mreza.spremi.errLimit',
    spremi_promijenjena: 'mreza.spremi.errPromijenjena',
    objava_nema: 'mreza.noPost',
    node_kvota: 'mreza.spremi.errKvota',
    mreza_samo_citanje: 'mreza.errPauza'
  };

  var t = function (k) { return typeof window.t === 'function' ? window.t(k) : k; };
  var el = Z.alati.el, gumb = Z.alati.gumb;
  // ⚠️ `SokratAuth` je leksički globalni `const` → GOLO ime (CLAUDE.md).
  function klijent() { return (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null; }
  function uid() {
    var u = (typeof SokratAuth !== 'undefined' && SokratAuth.getUser) ? SokratAuth.getUser() : null;
    return u ? (u.id || '') : null;
  }
  function kod(e) { return String((e && e.message) || '').split(':')[0].trim(); }

  function novoStanje(o, v) {
    return { o: o, v: v, uid: uid(), dohvat: 'ceka', broj: null, glas: false, spremljeno: null, upravo: null,
      glasZauzet: false, glasPoruka: null, panel: false, police: null, izbor: '', ime: '', zauzet: false, greska: null, fokusCeka: '', el: null };
  }

  function dohvati(s) {
    s.dohvat = 'ceka';
    Z.rpc('objava_korisnost', { p_id: s.o.id }).then(function (d) {
      s.broj = Number(d && d.korisno) || 0;
      s.glas = !!(d && d.moj_glas);
      s.spremljeno = (d && d.spremljeno) || null;
      s.dohvat = 'ok';
    }, function (e) {
      // stari backend nema RPC → tiho ništa
      s.dohvat = e && e.code === 'PGRST202' ? 'nema' : 'palo';
    }).then(function () { nacrtaj(s); });
  }

  function ikonaRedak() {
    var i = el('i', 'fas fa-thumbs-up');
    i.setAttribute('aria-hidden', 'true');
    return i;
  }
  function napomena(kljuc, cls) {
    var p = el('p', 'mreza-tekst ' + (cls || ''), t(kljuc));
    p.setAttribute('role', 'status');
    return p;
  }

  // ── glas ──────────────────────────────────────────────────────────────────────────────────
  function glasaj(s) {
    if (s.glasZauzet) return;
    var zelim = !s.glas;
    s.glasZauzet = true;
    s.glasPoruka = null;
    nacrtaj(s);
    Z.rpc('oznaci_korisno', { p_id: s.o.id, p_korisno: zelim }).then(function (d) {
      s.glas = !!(d && d.korisno);
      s.broj = Number(d && d.glasova) || 0;
      s.o.korisno = s.broj;
      s.glasano = true;
    }, function (e) {
      s.glasPoruka = (e && e.code === '53400') ? 'mreza.korisno.pricekaj'
        : kod(e) === 'objava_nema' ? 'mreza.noPost' : kod(e) === 'mreza_samo_citanje' ? 'mreza.errPauza' : 'materials.errGeneric';
    }).then(function () { s.glasZauzet = false; nacrtaj(s); });
  }

  function glasRedak(s) {
    var w = el('div', 'mreza-korisnost-glas');
    var javno = s.uid !== null && !s.o.moja;
    if (javno) {
      var b = gumb(s.glas ? 'primary mreza-korisno-gumb' : 'secondary mreza-korisno-gumb', '', function () { glasaj(s); });
      b.id = 'mrezaKorisno';
      b.setAttribute('data-fokus', b.id);
      b.setAttribute('aria-pressed', s.glas ? 'true' : 'false');
      if (s.glasZauzet) b.setAttribute('aria-disabled', 'true');
      b.appendChild(ikonaRedak());
      b.appendChild(el('span', null, t('mreza.useful')));
      b.appendChild(el('span', 'mreza-korisno-broj', String(s.broj)));
      w.appendChild(b);
    } else {
      var p = el('p', 'mreza-korisno');
      p.appendChild(ikonaRedak());
      p.appendChild(el('span', null, t('mreza.useful')));
      p.appendChild(el('span', 'mreza-korisno-broj', String(s.broj)));
      w.appendChild(p);
    }
    if (s.glasPoruka) w.appendChild(napomena(s.glasPoruka, 'mreza-korisno-poruka'));
    return w;
  }

  // ── kopija na polici ──────────────────────────────────────────────────────────────────────
  /** Otvori kopiju istim putem kojim polica otvara materijal (učenje). */
  function otvori(node) {
    var mjesto = brojNavigacija;                          // tko je u međuvremenu otišao, ne vraća se
    SokratLoad.paket('materials').then(function () {
      var M = window.SokratMaterials;
      return M.ensureRegistered().then(function (ok) {
        if (brojNavigacija !== mjesto) return;
        if (ok && subjectDataMap['node:' + node]) M.learnNode(node);
        else if (typeof window.showToast === 'function') window.showToast(t('materials.errMissing'));
      });
    }).catch(function (e) { console.warn('[mreza] otvaranje kopije', e); });
  }
  function veza(node, kljuc, cls) {
    var a = el('a', cls, t(kljuc));
    a.id = 'mrezaOtvori';
    a.setAttribute('data-fokus', a.id);
    a.href = routeFor('study', { subject: 'node:' + node, lesson: 'content' });
    a.addEventListener('click', function (e) { e.preventDefault(); otvori(node); });
    return a;
  }

  /** Police = čvorovi `folder` (isto čitanje kao polica: rasponi + `count`, RLS = samo vlastiti). */
  function ucitajPolice() {
    var c = klijent();
    if (!c) return Promise.reject(new Error('bez_klijenta'));
    var sve = [], od = 0;
    function stranica() {
      return c.from('nodes').select('id,parent_id,name', { count: 'exact' })
        .eq('kind', 'folder').is('deleted_at', null).order('id', { ascending: true })
        .range(od, od + STRANICA - 1).then(function (r) {
          if (r.error) throw r.error;
          var dio = r.data || [];
          sve = sve.concat(dio);
          od += dio.length;
          return (dio.length && od < (r.count || 0) && od < NAJVISE_POLICA) ? stranica() : sve;
        });
    }
    return stranica().then(function (rows) {
      var po = Object.create(null);
      rows.forEach(function (r) { po[r.id] = r; });
      return rows.map(function (r) {
        var put = [r.name], x = po[r.parent_id], n = 0;
        while (x && n++ < 20) { put.unshift(x.name); x = po[x.parent_id]; }
        return { id: r.id, naziv: put.join(' / ') };
      }).sort(function (a, b) { return a.naziv.localeCompare(b.naziv); });
    });
  }

  /** Edge `spremi-objavu` (SDK sam šalje `apikey` i korisnikov token). */
  function posalji(objava, polica) {
    var c = klijent();
    if (!c) return Promise.reject(new Error('bez_klijenta'));
    var upit = Promise.resolve(c.functions.invoke('spremi-objavu', { body: { objava: objava, polica: polica } }));
    var rok = new Promise(function (_, ne) { setTimeout(function () { ne(new Error('rok')); }, 90000); });
    return Promise.race([upit, rok]).then(function (res) {
      if (!res.error) return res.data;
      var odgovor = res.error.context;
      if (!odgovor || typeof odgovor.json !== 'function') throw new Error('spremanje_palo');
      return odgovor.json().then(function (j) { return j || {}; }, function () { return {}; })
        .then(function (j) { throw new Error(j.error || 'spremanje_palo'); });
    });
  }

  function otvoriPanel(s) {
    s.panel = true;
    s.greska = null;
    s.police = null;
    nacrtaj(s);
    ucitajPolice().then(function (p) {
      s.police = p;
      s.izbor = p.length ? p[0].id : NOVA;
    }, function () { s.panel = false; s.greska = 'materials.errGeneric'; }).then(function () { nacrtaj(s); });
  }

  function spremi(s) {
    if (s.zauzet) return;
    var ime = s.ime.trim();
    if (s.izbor === NOVA && !ime) { s.greska = 'materials.errName'; nacrtaj(s); return; }
    s.zauzet = true;
    s.greska = null;
    nacrtaj(s);
    var polica = s.izbor !== NOVA ? Promise.resolve(s.izbor)
      : Z.rpc('create_node', { p_parent: null, p_kind: 'folder', p_name: ime }).then(function (id) {
        // upamti novu policu: ponovni pokušaj poslije pada ne smije napraviti drugu istoimenu
        s.police.push({ id: id, naziv: ime });
        s.izbor = id;
        return id;
      });
    polica.then(function (id) { return posalji(s.o.id, id); }).then(function (d) {
      if (!d || !d.node) throw new Error('spremanje_palo');
      s.spremljeno = d.node;
      s.upravo = d.nova === false ? 'vec' : 'nova';
      s.panel = false;
    }).catch(function (e) {
      var k = kod(e);
      s.greska = GRESKE_SPREMI[k] || 'materials.errGeneric';
    }).then(function () { s.zauzet = false; nacrtaj(s); });
  }

  function panel(s) {
    if (!s.police) return napomena('mreza.loading', 'mreza-ucitavanje');
    var f = el('form', 'auth-modal__form mreza-spremi-panel');
    f.noValidate = true;
    var izbor = el('select', 'auth-modal__input');
    izbor.id = 'mrezaPolica';
    izbor.setAttribute('data-fokus', izbor.id);
    izbor.setAttribute('aria-label', t('mreza.spremi.izbor'));
    s.police.forEach(function (p) {
      var op = el('option', null, p.naziv);
      op.value = p.id;
      izbor.appendChild(op);
    });
    var nova = el('option', null, t('mreza.spremi.novaPolica'));
    nova.value = NOVA;
    izbor.appendChild(nova);
    izbor.value = s.izbor;
    var ime = el('input', 'auth-modal__input');
    ime.id = 'mrezaPolicaIme';
    ime.setAttribute('data-fokus', 'mrezaPolicaIme');
    ime.type = 'text';
    ime.maxLength = 120;
    ime.autocomplete = 'off';
    ime.placeholder = t('materials.phFolder');
    ime.setAttribute('aria-label', t('materials.phFolder'));
    ime.value = s.ime;
    ime.hidden = s.izbor !== NOVA;
    ime.addEventListener('input', function () { s.ime = ime.value; });
    izbor.addEventListener('change', function () { s.izbor = izbor.value; ime.hidden = s.izbor !== NOVA; });
    var ok = el('button', 'cta-button primary auth-modal__submit', t(s.zauzet ? 'mreza.spremi.spremam' : 'mreza.spremi.potvrdi'));
    ok.type = 'submit';
    ok.id = 'mrezaSpremiPotvrdi';
    ok.setAttribute('data-fokus', ok.id);
    if (s.zauzet) ok.setAttribute('aria-disabled', 'true');   // ne `disabled`: ugašen gumb gubi fokus (dvostruki upis brani `spremi`)
    f.appendChild(izbor);
    f.appendChild(ime);
    f.appendChild(ok);
    f.addEventListener('submit', function (e) { e.preventDefault(); spremi(s); });
    return f;
  }

  function spremiDio(s) {
    var w = el('div', 'mreza-spremi');
    if (s.spremljeno) {
      if (s.upravo) {
        var r = el('p', 'mreza-tekst mreza-spremljeno', t(s.upravo === 'vec' ? 'mreza.spremi.vec' : 'mreza.spremi.uspjeh') + ' ');
        r.setAttribute('role', 'status');
        r.appendChild(veza(s.spremljeno, 'mreza.spremi.otvori', 'mreza-otvori'));
        w.appendChild(r);
      } else {
        w.appendChild(veza(s.spremljeno, 'mreza.spremi.naPolici', 'cta-button secondary mreza-otvori'));
      }
      return w;
    }
    if (s.panel) w.appendChild(panel(s));
    else {
      var b = gumb('secondary mreza-spremi-gumb', t('mreza.spremi.gumb'), function () { otvoriPanel(s); });
      b.id = 'mrezaSpremi';
      b.setAttribute('data-fokus', b.id);
      w.appendChild(b);
    }
    w.appendChild(el('p', 'mreza-tekst mreza-spremi-napomena', t('mreza.spremi.napomena')));
    if (s.greska) {
      w.appendChild(napomena(s.greska, 'mreza-spremi-greska'));
      if (s.greska === 'mreza.spremi.errPromijenjena') {
        w.appendChild(gumb('secondary mreza-spremi-ponovno', t('mreza.spremi.ponovno'), function () {
          window.initZajednica({ predmet: s.o.predmet, objava: s.o.id });
        }));
      }
    }
    return w;
  }

  function nacrtaj(s) {
    var box = s.el;
    if (!box || stanja[s.o.id] !== s) return;
    var ziv = box.contains(document.activeElement) ? document.activeElement : null;
    var fokus = ziv ? ziv.id : '';
    // između dva crtanja (učitavanje) nasljednika još nema: fokus čeka, osim ako ga je korisnik odnio drugamo
    if (!fokus && s.fokusCeka && (!document.activeElement || document.activeElement === document.body)) fokus = s.fokusCeka;
    s.fokusCeka = '';
    var izbor = ziv && typeof ziv.selectionStart === 'number' ? [ziv.selectionStart, ziv.selectionEnd] : null;
    box.textContent = '';
    if (s.dohvat === 'palo') {
      box.appendChild(napomena('mreza.errLoad', 'mreza-korisnost-greska'));
      var opet = gumb('secondary mreza-korisnost-ponovi', t('mreza.retry'), function () { dohvati(s); nacrtaj(s); });
      opet.id = 'mrezaKorisnostPonovi';
      opet.setAttribute('data-fokus', opet.id);
      box.appendChild(opet);
    } else if (s.dohvat === 'ok') {
      box.appendChild(glasRedak(s));
      if (s.uid === null) {
        var p = gumb('secondary mreza-korisno-prijava', t('mreza.korisno.gost'), function () {
          if (typeof SokratAuth !== 'undefined' && SokratAuth.openModal) SokratAuth.openModal();
        });
        box.appendChild(p);
      } else if (!s.o.moja) box.appendChild(spremiDio(s));
    }
    var n = null;
    if (fokus) [fokus].concat(NASLJEDNIK[fokus] || []).some(function (id) { n = box.querySelector('#' + id); return !!n; });
    if (fokus && !n && NASLJEDNIK[fokus]) s.fokusCeka = fokus;
    if (n) {
      n.focus({ preventScroll: true });
      if (izbor && n.id === fokus && n.setSelectionRange) try { n.setSelectionRange(izbor[0], izbor[1]); } catch (e) { /* polje bez kursora */ }
    }
    // vanjsko precrtavanje (`SokratMreza.osvjezi`, promjena jezika) je okvir odspojilo prije ovog crtanja:
    // fokus tada čeka u zajedničkom mehanizmu, a ovo je „zakašnjelo crtanje" koje ga smije vratiti
    else if (window.SokratMreza && window.SokratMreza.fokus) window.SokratMreza.fokus.vrati();
  }

  // ⚠️ Vlastitog slušača prijave NEMA: na promjenu računa `js/mreza.js` stvara nov pogled, pa ovdje
  // nastaje nov kontejner i nov dohvat; kasni odgovor starog računa puni samo odbačeno stanje.
  Z.prosiri('objava', function (main, o, v) {
    var s = stanja[o.id];
    if (!s || s.v !== v || s.uid !== uid()) {
      s = stanja[o.id] = novoStanje(o, v);
      s.el = el('div', 'mreza-korisnost');
      dohvati(s);
    } else s.o = o;
    main.appendChild(s.el);
    nacrtaj(s);
  });

  // Redak popisa: stavka koja moj glas još ne zna (`moj_glas` se ne slaže) dobiva broj iz mog stanja;
  // čim se slaže, popis je svježiji od mene.
  Z.prosiri('redak', function (a, o) {
    var s = stanja[o.id];
    if (!s || s.uid !== uid() || !s.glasano || !!o.moj_glas === s.glas) return;   // tuđi glas se ne crta
    var broj = a.querySelector('.mreza-korisno span');
    if (broj) broj.textContent = String(s.broj);
  });
})();
