// ===== SOKRAT STUDY — „Spoji svoj AI" (F6 ②/5.1, ADR-026 ①, anketa 03.10.) =====
//
// JEDNA radnja, DVA ulaza (ADR-026): inspektor Studija i stranica „Moji materijali". Oba zovu
// `SokratConnectAi.ugradi(el)`; ništa od ovoga ne živi u njima, da se ne izgradi dvaput.
//
// ─── TIJEK (ADR-026 ①) ──────────────────────────────────────────────────────────────────────────
// Nijedan AI „ne zna" za nas dok ga korisnik jednom ne doda kod sebe. Zato: bez povezanog AI-ja gumb
// otvara prozor s uputama (Claude · ChatGPT) i adresom za kopiranje; s povezanim AI-jem gumb je PREČAC
// koji otvara taj AI, a upute ostaju iza „Spoji drugi AI".
//
// ─── PRVO PRIJAVA (MREŽA 1/3) ───────────────────────────────────────────────────────────────────
// Odjavljen je dotad dobio upute, a prijavu tek na `odobrenje.html` (u pregledniku koji otvori AI) —
// s potvrdom maila zahtjev istekne. Zato prozor odjavljenom PRVO nudi prijavu; poslije nje se sam
// vrati na korake (`nastavi()`; oznaka u localStorageu preživi Googleov redirect i karticu iz maila).
//
// ─── MJERENJE (MREŽA 1/2) ───────────────────────────────────────────────────────────────────────
// Samo kodovi, kroz `SokratMetrika` (bez pristanka tih). Popis događaja: `js/consent.js`.
//
// ─── „DODAJ U CLAUDE" (MREŽA 1/4) ───────────────────────────────────────────────────────────────
// Claude ima poveznicu koja otvori „Add custom connector" s već upisanim imenom i adresom
// (claude.com/docs/connectors/building/directory-vs-custom, pročitano 23.12.) — korisnik samo potvrdi.
// ⚠️ Poznata iz dokumentacije, NE isprobana na živom računu: zato adresa za kopiranje i ručni put
// ostaju u prozoru kao rezerva (ADR-026: zajamčen put je kopiranje). ChatGPT takvu poveznicu nema.
// Gemini prima vlastite konektore samo u SAD-u, za punoljetne, na engleskom → ne nudi se (plan ②/5).
//
// ─── POSLIJE SPAJANJA (MREŽA 1/7) ───────────────────────────────────────────────────────────────
// Izmjereno 06.12.: svih 7 materijala običnih korisnika bilo je prazno — spojen AI bez rečenice koju mu
// treba reći ne vodi nikamo. Kad se korisnik vrati iz AI-ja, prozor ponovno pročita veze i umjesto koraka
// pokaže gotovu poruku za kopiranje. Isti prozor otvara „Što mu reći" uz prečac. Od tog trenutka polica
// ČEKA materijal (`cekaj`), a najavljuje ga `js/ai-dolazak.js`.
//
// ─── PRODUKCIJA (K/10, 17.11.) ──────────────────────────────────────────────────────────────────
// Konektor je živ na kanonskoj adresi (ADR-038 ②), pa je ograda „null do ⑥" skinuta. `null` i dalje
// znači „ovdje ne radi" (pokvaren override) → gumb onemogućen (Studio) ili ga nema (Moji materijali).
// TREĆI ulaz: naslovnica (`data-connect-ai`: redak u herou i sekcija „tvoj AI") — paket `connect` stiže tek na klik.
//
// ─── SIGURNOST ──────────────────────────────────────────────────────────────────────────────────
// Ime povezane aplikacije dolazi iz DCR-a (registrirati ga može bilo tko, ADR-038 ③): služi SAMO za
// prepoznavanje, nikad ne ide u markup, a poveznice prečaca su naše konstante.

(function (window) {
  'use strict';

  /** Kanonska adresa na produkciji (ADR-038 ②; Vercel je prepisuje na funkciju `mcp`). */
  const PRODUKCIJA = 'https://www.sokratstudy.com/mcp';
  /** Put funkcije na Supabase projektu (staging): `<projekt>/functions/v1/mcp`. */
  const PUT_FUNKCIJE = '/functions/v1/mcp';

  /** Ime pod kojim se konektor upiše u korisnikov AI. */
  const IME_KONEKTORA = 'Sokrat Study';

  /** Aplikacije za koje dajemo upute (plan ②/5 ①). `otvori` = stranica s konektorima, `chat` = prečac. */
  const APLIKACIJE = [
    { id: 'claude', ime: 'Claude', prepoznaj: /claude|anthropic/i,
      otvori: 'https://claude.ai/customize/connectors', chat: 'https://claude.ai/new',
      dodaj: function (url) {
        return 'https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=' +
          encodeURIComponent(IME_KONEKTORA) + '&connectorUrl=' + encodeURIComponent(url);
      },
      koraci: ['connectAi.claude1', 'connectAi.claude2', 'connectAi.claude3'],
      napomena: 'connectAi.claudeNote' },
    { id: 'chatgpt', ime: 'ChatGPT', prepoznaj: /chatgpt|openai/i,
      otvori: 'https://chatgpt.com/', chat: 'https://chatgpt.com/',
      koraci: ['connectAi.gpt1', 'connectAi.gpt2', 'connectAi.gpt3', 'connectAi.gpt4'],
      napomena: 'connectAi.gptNote' }
  ];

  function tt(key, fb) {
    if (!window.t) return fb;
    const v = window.t(key);
    return (v === key) ? fb : v;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /**
   * Adresa konektora za ovu stranicu, ili `null` kad konektor ovdje ne radi.
   * `override` = ispitni šav iz `js/auth.js` (`sokrat-supabase-override`): stranica govori sa
   * stagingom → konektor je funkcija na tom projektu. Bez njega = produkcija → `PRODUKCIJA`.
   * @param {{url?: string}|null} override
   * @returns {string|null}
   */
  function adresaKonektora(override) {
    if (override && typeof override.url === 'string') {
      try {
        const u = new URL(override.url);
        if (u.protocol === 'https:') return u.origin + PUT_FUNKCIJE;
      } catch (e) { /* nije adresa → kao da overridea nema */ }
      return null;
    }
    return PRODUKCIJA;
  }
  function trenutniOverride() {
    return (typeof _readSupabaseOverride === 'function') ? _readSupabaseOverride() : null;
  }
  function adresa() { return adresaKonektora(trenutniOverride()); }

  /**
   * Koje od naših aplikacija je korisnik već povezao (po imenu iz DCR-a), redom popisa.
   * @param {Array<{client?: {name?: string}}>} veze
   * @returns {string[]} id-evi aplikacija
   */
  function povezane(veze) {
    const imena = (Array.isArray(veze) ? veze : []).map(function (g) { return String((g && g.client && g.client.name) || ''); });
    return APLIKACIJE.filter(function (a) { return imena.some(function (n) { return a.prepoznaj.test(n); }); }).map(function (a) { return a.id; });
  }

  /** Povezane aplikacije prijavljenog korisnika; `[]` kad se ne da pročitati (gumb tada nudi upute).
   *  Pamti se 60 s: „Moji materijali" crtaju traku pri svakoj izmjeni, a popis se rijetko mijenja. */
  let _povezane = null;
  function ucitajPovezane() {
    if (!_povezane || Date.now() - _povezane.kada > 60000) _povezane = { kada: Date.now(), p: dohvatiPovezane() };
    return _povezane.p;
  }
  async function dohvatiPovezane() {
    try {
      const c = (typeof SokratAuth !== 'undefined' && SokratAuth.getClient) ? SokratAuth.getClient() : null;
      const oauth = c && c.auth && c.auth.oauth;
      if (!oauth || typeof oauth.listGrants !== 'function') return [];
      const r = await oauth.listGrants();
      if (!r || r.error) return [];
      const d = r.data;
      return povezane(Array.isArray(d) ? d : (d && Array.isArray(d.grants) ? d.grants : []));
    } catch (e) { return []; }
  }

  // ── prozor ────────────────────────────────────────────────────────────────────────────────
  let _app = 'claude';

  /** Treba li PRVO prijava. Bez auth modula (ili bez njegovog klijenta) ne znamo → pokaži korake. */
  function trebaPrijavu() {
    try {
      if (typeof SokratAuth === 'undefined' || typeof SokratAuth.getUser !== 'function') return false;
      if (SokratAuth.getClient && !SokratAuth.getClient()) return false;
      return !SokratAuth.getUser();
    } catch (e) { return false; }
  }

  function metrika(ime, params) {
    try { if (window.SokratMetrika) window.SokratMetrika.dogadaj(ime, params); } catch (e) { /* mjerenje nikad ne smeta spajanju */ }
  }

  let _odakle = 'ostalo';
  /** `ai` samo kad ga je korisnik (ili prečac) izabrao — zadana kartica nije izbor. */
  function javiOtvaranje(app) {
    const p = { odakle: _odakle, prijavljen: trebaPrijavu() ? 0 : 1 };
    if (app) p.ai = app;
    metrika('ai_upute_otvorene', p);
  }

  // Oznaka „krenuo je na prijavu radi spajanja". localStorage (ne session): link iz potvrdnog maila
  // otvara novu karticu. Rok 30 min — poslije toga prozor više ne iskače sam.
  const NASTAVI = 'sokrat-cai-nastavi';
  const NASTAVI_ROK = 30 * 60 * 1000;

  function zapamtiNastavak() {
    try { window.localStorage.setItem(NASTAVI, JSON.stringify({ kada: Date.now(), odakle: _odakle, app: _app })); } catch (e) { /* private */ }
  }

  // Potvrdni mail otvara NOVU karticu, a Supabase prijavu javi i ovoj staroj (skrivenoj). Oznaku smije
  // potrošiti samo kartica koju korisnik gleda; skrivena pričeka da postane vidljiva.
  let _cekaVidljivost = false;
  function cekajVidljivost() {
    if (_cekaVidljivost) return;
    _cekaVidljivost = true;
    document.addEventListener('visibilitychange', function naVidljivost() {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', naVidljivost);
      _cekaVidljivost = false;
      nastavi();
    });
  }

  /** Prozor prijave zatvoren bez prijave = odustao je: prozor ne smije iskočiti kasnije (ni drugom
   *  korisniku). Iznimka: mail je poslan (`data-ceka-mail`, js/auth.js) — tada prijava tek slijedi.
   *  Googleov put je redirect: stranica ode bez `close`, pa oznaka ostaje. */
  function odustajanje() {
    const auth = document.getElementById('authModal');
    if ((auth && auth.getAttribute('data-ceka-mail')) || !trebaPrijavu()) return;
    try { window.localStorage.removeItem(NASTAVI); } catch (e) { /* private */ }
  }

  /** Poslije prijave: vrati prozor na korake (jednom). Upitnik prve prijave ide prvi. */
  function nastavi() {
    let z = null;
    try { z = JSON.parse(window.localStorage.getItem(NASTAVI) || 'null'); } catch (e) { return; }
    if (!z || trebaPrijavu()) return;
    // Odgoda: auth.js tek POSLIJE slušača zatvara svoj prozor (i time bi otključao scroll našem).
    window.setTimeout(function () {
      const auth = document.getElementById('authModal');
      if (auth && auth.isOpen && auth.isOpen()) {
        auth.addEventListener('sokrat-modal:close', nastavi, { once: true });
        return;
      }
      if (document.visibilityState === 'hidden') { cekajVidljivost(); return; }
      try {
        if (!window.localStorage.getItem(NASTAVI)) return;   // već nastavljeno (i u drugoj kartici)
        window.localStorage.removeItem(NASTAVI);
      } catch (e) { return; }
      if (Date.now() - z.kada < NASTAVI_ROK) { otvori(z.app, z.odakle); provjeriVezu(true); }
    }, 0);
  }

  // Oznaka „rekao je AI-ju što da napravi, čeka materijal". localStorage: AI se otvara u drugoj kartici,
  // a polica smije biti otvorena i u trećoj. Rok 2 h — poslije toga polica više ne pita bazu.
  const CEKA = 'sokrat-cai-ceka';
  const CEKA_ROK = 2 * 60 * 60 * 1000;
  function cekaj() {
    try { window.localStorage.setItem(CEKA, String(Date.now())); } catch (e) { /* private */ }
  }
  /** Otkad čeka (ms), ili 0 kad ne čeka ili je rok prošao. */
  function cekaOd() {
    try {
      const k = Number(window.localStorage.getItem(CEKA)) || 0;
      return (k && Date.now() - k < CEKA_ROK) ? k : 0;
    } catch (e) { return 0; }
  }

  /**
   * Ako je AI već spojen, zamijeni korake porukom. Prozor se dira samo dok još pokazuje KORAKE.
   * @param {boolean} [bilokoji] otvoren bez izbora aplikacije → vrijedi i neki drugi spojeni AI
   */
  function provjeriVezu(bilokoji) {
    return ucitajPovezane().then(function (ids) {
      const m = document.getElementById('caiModal');
      if (!m || !m.isOpen || !m.isOpen() || m._korak !== 'upute') return;
      const id = ids.indexOf(_app) >= 0 ? _app : (bilokoji ? ids[0] : null);
      if (id) crtajSpojeno(m, id);
    });
  }

  /** Povratak iz AI-ja (druga kartica ili prozor): veza je možda upravo nastala, pa zapamćeni popis ne vrijedi. */
  function naPovratak() {
    if (document.visibilityState === 'hidden') return;
    const m = document.getElementById('caiModal');
    if (!m || !m.isOpen || !m.isOpen() || m._korak !== 'upute') return;
    _povezane = null;
    provjeriVezu();
  }

  function ensureModal() {
    let m = document.getElementById('caiModal');
    if (m) return m;
    m = document.createElement('sokrat-modal');
    m.id = 'caiModal';
    m.className = 'cai';
    m.setAttribute('aria-labelledby', 'caiTitle');
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      const tab = e.target.closest('[data-cai-app]');
      if (tab) { _app = tab.getAttribute('data-cai-app'); crtaj(m); return; }
      if (e.target.closest('[data-cai-copy]')) { metrika('ai_adresa_kopirana', { ai: _app }); kopirajAdresu(m); return; }
      if (e.target.closest('[data-cai-copy-msg]')) { metrika('ai_poruka_kopirana', { ai: _app }); cekaj(); kopirajPoruku(m); return; }
      const drugi = e.target.closest('[data-cai-other]');
      if (drugi) { _app = drugi.getAttribute('data-cai-other'); crtaj(m); naslov(m); return; }
      if (e.target.closest('.cai__open')) {                                       // poveznica se otvara sama
        metrika('ai_otvoren', { ai: _app });
        if (m._korak === 'spojeno') cekaj();
      }
      if (e.target.closest('[data-cai-signin]')) {
        zapamtiNastavak();
        m.close();
        SokratAuth.openModal();
        // Tek POSLIJE openModal: na drugom jeziku on prozor gradi iznova.
        const auth = document.getElementById('authModal');
        if (auth) auth.addEventListener('sokrat-modal:close', odustajanje, { once: true });
        return;
      }
      if (e.target.closest('[data-cai-close]')) m.close();
    });
    return m;
  }

  /** Tekst se upisuje pri SVAKOM otvaranju (jezik se smije promijeniti između dva otvaranja). */
  function crtaj(m) {
    m._vrata = trebaPrijavu();
    m._korak = m._vrata ? 'vrata' : 'upute';
    if (m._vrata) { crtajPrijavu(m); return; }
    const url = adresa() || '';
    const a = APLIKACIJE.find(function (x) { return x.id === _app; }) || APLIKACIJE[0];
    m.innerHTML =
      '<div class="cai__card">' +
      '  <h3 class="cai__title" id="caiTitle">' + esc(tt('connectAi.title', 'Connect your AI')) + '</h3>' +
      '  <p class="cai__lead">' + esc(tt('connectAi.lead', 'Add Sokrat to the AI you already use, once. Then ask it to build a study material from your notes — it lands on your shelf.')) + '</p>' +
      '  <div class="cai__tabs" role="tablist">' +
      APLIKACIJE.map(function (x) {
        const on = x.id === a.id;
        return '<button type="button" role="tab" class="cai__tab" data-cai-app="' + x.id + '" aria-selected="' + on + '"' +
          (on ? '' : ' tabindex="-1"') + '>' + esc(x.ime) + '</button>';
      }).join('') +
      '  </div>' +
      '  <ol class="cai__steps" role="tabpanel">' +
      a.koraci.map(function (k) { return '<li>' + esc(tt(k, k)) + '</li>'; }).join('') +
      '  </ol>' +
      '  <div class="cai__url">' +
      '    <code class="cai__addr" data-cai-addr>' + esc(url) + '</code>' +
      '    <button type="button" class="cta-button secondary cai__copy" data-cai-copy>' +
      '<i class="fas fa-copy" aria-hidden="true"></i><span>' + esc(tt('connectAi.copy', 'Copy address')) + '</span></button>' +
      '  </div>' +
      '  <p class="cai__note">' + esc(tt(a.napomena, '')) + '</p>' +
      '  <p class="cai__note"><a data-cai-guide href="ai.html" target="_blank" rel="noopener">' + esc(tt('connectAi.guide', 'Detailed instructions')) + '</a></p>' +
      '  <div class="cai__actions">' +
      '    <a class="cta-button primary cai__open" href="' + esc(a.dodaj && url ? a.dodaj(url) : a.otvori) + '" target="_blank" rel="noopener noreferrer">' +
      '<span>' + esc(a.dodaj ? tt('connectAi.addTo', 'Add to {ai}').replace('{ai}', a.ime) : tt('connectAi.open', 'Open') + ' ' + a.ime) + '</span><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>' +
      '    <button type="button" class="cta-button secondary" data-cai-close><span>' + esc(tt('connectAi.close', 'Close')) + '</span></button>' +
      '  </div>' +
      '</div>';
  }

  /** Fokus na naslov poslije zamjene sadržaja: element koji ga je držao više ne postoji. */
  function naslov(m) {
    const h = m.querySelector('#caiTitle');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
  }

  /** AI je spojen: što mu reći i gdje će materijal stići (MREŽA 1/7). */
  function crtajSpojeno(m, id) {
    _app = id;
    m._vrata = false;
    m._korak = 'spojeno';
    const a = APLIKACIJE.find(function (x) { return x.id === id; });
    const drugi = APLIKACIJE.find(function (x) { return x.id !== id; });
    m.innerHTML =
      '<div class="cai__card">' +
      '  <h3 class="cai__title" id="caiTitle">' + esc(tt('connectAi.doneTitle', 'Connected. Now tell it what to make')) + '</h3>' +
      '  <p class="cai__lead">' + esc(tt('connectAi.doneLead', 'In {ai}, attach your notes or a PDF and send this message:').replace('{ai}', a.ime)) + '</p>' +
      '  <div class="cai__url">' +
      '    <p class="cai__msg" data-cai-msg>' + esc(tt('connectAi.message', 'Make a Sokrat material from these notes. Cover the whole source.')) + '</p>' +
      '    <button type="button" class="cta-button secondary cai__copy" data-cai-copy-msg>' +
      '<i class="fas fa-copy" aria-hidden="true"></i><span>' + esc(tt('connectAi.copyMsg', 'Copy message')) + '</span></button>' +
      '  </div>' +
      '  <p class="cai__note">' + esc(tt('connectAi.doneNote', 'When your AI finishes, the material appears on your shelf by itself.')) + '</p>' +
      '  <div class="cai__actions">' +
      '    <a class="cta-button primary cai__open" href="' + esc(a.chat) + '" target="_blank" rel="noopener noreferrer">' +
      '<span>' + esc(tt('connectAi.open', 'Open') + ' ' + a.ime) + '</span><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>' +
      '    <a class="cta-button secondary cai__shelf" href="/#/materials" data-cai-close><span>' + esc(tt('connectAi.shelf', 'My shelf')) + '</span></a>' +
      '  </div>' +
      '  <div class="cai__more">' +
      '    <button type="button" class="cai-other" data-cai-other="' + esc(drugi.id) + '">' + esc(tt('connectAi.other', 'Connect another AI')) + '</button>' +
      '    <button type="button" class="cai-other" data-cai-close>' + esc(tt('connectAi.close', 'Close')) + '</button>' +
      '  </div>' +
      '</div>';
    naslov(m);
    if (_ulaz && _ulaz.el.isConnected) ugradi(_ulaz.el, _ulaz.opcije);   // gumb iza prozora postaje prečac
  }

  /** Vrata za odjavljenog: bez koraka i adrese, samo prijava. */
  function crtajPrijavu(m) {
    m.innerHTML =
      '<div class="cai__card">' +
      '  <h3 class="cai__title" id="caiTitle">' + esc(tt('connectAi.title', 'Connect your AI')) + '</h3>' +
      '  <p class="cai__lead cai__gate">' + esc(tt('connectAi.signinGate', 'First sign in to Sokrat — your AI will ask for access to your account.')) + '</p>' +
      '  <p class="cai__note"><a data-cai-guide href="ai.html" target="_blank" rel="noopener">' + esc(tt('connectAi.guide', 'Detailed instructions')) + '</a></p>' +
      '  <div class="cai__actions">' +
      '    <button type="button" class="cta-button primary" data-cai-signin><span>' + esc(tt('connectAi.signin', 'Sign in or register')) + '</span></button>' +
      '    <button type="button" class="cta-button secondary" data-cai-close><span>' + esc(tt('connectAi.close', 'Close')) + '</span></button>' +
      '  </div>' +
      '</div>';
  }

  async function kopiraj(m, tekst, sel, uspjeh, rucno) {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(tekst); ok = true; }
    } catch (e) { ok = false; }
    if (!ok) {
      // Bez dozvole za međuspremnik: označi tekst, korisnik ga kopira sam.
      const el = m.querySelector(sel);
      const odabir = window.getSelection && window.getSelection();
      if (el && odabir && document.createRange) { const r = document.createRange(); r.selectNodeContents(el); odabir.removeAllRanges(); odabir.addRange(r); }
    }
    if (typeof showToast === 'function') showToast(ok ? uspjeh : rucno);
  }
  function kopirajAdresu(m) {
    const url = adresa();
    if (url) kopiraj(m, url, '[data-cai-addr]', tt('connectAi.copied', 'Address copied.'), tt('connectAi.copyManual', 'Copy the selected address.'));
  }
  function kopirajPoruku(m) {
    const el = m.querySelector('[data-cai-msg]');
    if (el) kopiraj(m, el.textContent, '[data-cai-msg]', tt('connectAi.msgCopied', 'Message copied.'), tt('connectAi.msgManual', 'Copy the selected message.'));
  }

  function otvori(app, odakle) {
    if (!adresa()) return;
    if (app) _app = app;
    _odakle = odakle || 'ostalo';
    const m = ensureModal();
    crtaj(m);
    m.open();
    javiOtvaranje(app);
    if (!app && m._korak === 'upute') provjeriVezu(true);
  }

  /** „Što mu reći" uz prečac: AI je već spojen, pa se koraci preskaču. */
  function otvoriPoruku(id, odakle) {
    _odakle = odakle || 'ostalo';
    _app = id;
    const m = ensureModal();
    m.open();
    if (trebaPrijavu()) crtaj(m); else crtajSpojeno(m, id);
  }

  // Promjena prijave dok stranica stoji (i iz druge kartice): otvoren prozor se precrta.
  if (typeof SokratAuth !== 'undefined' && typeof SokratAuth.onChange === 'function') {
    SokratAuth.onChange(function (user) {
      const m = document.getElementById('caiModal');
      if (m && m.isOpen && m.isOpen() && m._vrata !== trebaPrijavu()) {
        const bilaVrata = m._vrata;
        crtaj(m);
        if (bilaVrata) javiOtvaranje();
      }
      if (user) nastavi();
    });
  }

  if (document.addEventListener) document.addEventListener('visibilitychange', naPovratak);
  if (window.addEventListener) window.addEventListener('focus', naPovratak);

  // ── ulaz ──────────────────────────────────────────────────────────────────────────────────
  /**
   * Nacrtaj ulaz u `el`. Bez konektora (produkcija do ⑥): `opcije.bezKonektora` = 'onemoguci'
   * (Studio: gumb stoji, onemogućen) ili 'sakrij' (Moji materijali: ništa).
   * @param {HTMLElement} el
   * @param {{bezKonektora?: 'onemoguci'|'sakrij', odakle?: 'polica'|'studio'}} [opcije] `odakle` ide u mjerenje;
   *   naslovnica zove `otvori` izravno s 'hero' ili 'naslovnica' (js/navigation.js).
   */
  let _ulaz = null;   // zadnji nacrtani ulaz: poslije spajanja se precrta u prečac
  function ugradi(el, opcije) {
    if (!el) return;
    const o = opcije || {};
    _ulaz = { el: el, opcije: o };
    const tekst = tt('connectAi.button', 'Connect your AI');
    if (!adresa()) {
      el.innerHTML = o.bezKonektora === 'onemoguci'
        ? '<button type="button" class="cta-button primary cai-entry" disabled>' + esc(tekst) + '</button>'
        : '';
      el.hidden = o.bezKonektora !== 'onemoguci';
      return;
    }
    el.hidden = false;
    el.innerHTML = '<button type="button" class="cta-button primary cai-entry" data-cai-entry>' +
      '<i class="fas fa-wand-magic-sparkles" aria-hidden="true"></i><span>' + esc(tekst) + '</span></button>';
    el.onclick = function (e) {
      if (e.target.closest('[data-cai-entry]')) otvori(undefined, o.odakle);
      const drugi = e.target.closest('[data-cai-other]');
      if (drugi) otvori(drugi.getAttribute('data-cai-other'), o.odakle);
      const sto = e.target.closest('[data-cai-what]');
      if (sto) otvoriPoruku(sto.getAttribute('data-cai-what'), o.odakle);
      if (e.target.closest('a.cai-entry')) cekaj();   // prečac: krenuo je u AI, polica čeka materijal
    };
    // Prečac (ADR-026 ①): povezan AI → gumb ga otvara; upute (za prvu NEpovezanu) iza „Spoji drugi AI".
    ucitajPovezane().then(function (ids) {
      if (!ids.length || !el.isConnected) return;
      const a = APLIKACIJE.find(function (x) { return x.id === ids[0]; });
      const drugi = APLIKACIJE.find(function (x) { return ids.indexOf(x.id) < 0; }) || a;
      el.innerHTML =
        '<a class="cta-button primary cai-entry" href="' + esc(a.chat) + '" target="_blank" rel="noopener noreferrer">' +
        '<span>' + esc(tt('connectAi.open', 'Open') + ' ' + a.ime) + '</span><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>' +
        '<button type="button" class="cai-other" data-cai-what="' + esc(a.id) + '">' + esc(tt('connectAi.what', 'What to tell it')) + '</button>' +
        '<button type="button" class="cai-other" data-cai-other="' + esc(drugi.id) + '">' + esc(tt('connectAi.other', 'Connect another AI')) + '</button>';
    });
  }

  window.SokratConnectAi = {
    ugradi: ugradi,
    otvori: otvori,
    nastavi: nastavi,
    cekaOd: cekaOd,
    dostupno: function () { return !!adresa(); },
    // čisti dijelovi za unit (tests/unit/connect-ai.test.js)
    _adresaKonektora: adresaKonektora,
    _povezane: povezane,
    _APLIKACIJE: APLIKACIJE
  };
})(window);
