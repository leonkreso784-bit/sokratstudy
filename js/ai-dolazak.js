// ===== SOKRAT STUDY — materijal koji je stigao od korisnikova AI-ja (MREŽA 1/7) =====
//
// Korisnik je svom AI-ju rekao što da napravi (`js/connect-ai.js`) i vratio se na policu. Dotad se nije
// događalo ništa dok sam ne osvježi stranicu, pa nije znao je li uspjelo. Dok čeka, polica se sama
// provjeri i pokaže traku „Tvoj AI je dodao …" s gumbom za učenje.
//
// ─── KAKO ZNA DA JE AI ──────────────────────────────────────────────────────────────────────────
// `node_content_versions.client_id` upisuje baza iz AI-tokena (`snapshot_node_content`, f6-nacrt.sql);
// ručni upis ga nema. Zato se materijal koji korisnik sam napravi ili spremi iz zajednice NE najavljuje.
// Čita se vlastiti redak (RLS `ncv_select_own`), bez `payload`-a.
//
// ─── KADA PITA ──────────────────────────────────────────────────────────────────────────────────
// Samo dok čekanje traje (`SokratConnectAi.cekaOd`, rok ondje), samo na otvorenoj polici i samo u
// vidljivoj kartici. Bez čekanja nema nijednog zahtjeva. Sat uređaja i baze se razilaze → `ZALIHA`
// unatrag, a da se isto ne najavi dvaput brine zapamćeni `id` zadnjeg najavljenog retka.

(function (window) {
  'use strict';

  const RAZMAK = 20 * 1000;
  const ZALIHA = 10 * 60 * 1000;
  const ZADNJI = 'sokrat-ai-zadnji';

  let _stigao = null;      // { id, nov } — materijal u traci
  let _uTijeku = false;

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
  function zadnji() {
    try { return Number(window.localStorage.getItem(ZADNJI)) || 0; } catch (e) { return 0; }
  }
  function zapamti(id) {
    try { window.localStorage.setItem(ZADNJI, String(id)); } catch (e) { /* privatni način */ }
  }
  function naPolici() {
    const s = document.getElementById('materials-page');
    return !!(s && s.classList.contains('active')) && document.visibilityState === 'visible';
  }

  /**
   * Najnoviji AI-jev upis koji još nije najavljen.
   * @param {Array<{id:number,node_id:string}>} retci @param {number} vecNajavljen
   * @returns {{id:number,node_id:string}|null}
   */
  function najnoviji(retci, vecNajavljen) {
    return (Array.isArray(retci) ? retci : []).reduce(function (naj, r) {
      if (!r || !r.node_id || !(Number(r.id) > vecNajavljen)) return naj;
      return (!naj || Number(r.id) > Number(naj.id)) ? r : naj;
    }, null);
  }

  /** Je li AI nešto predao otkad korisnik čeka? Ako jest, osvježi policu i pokaži traku. */
  async function provjeri() {
    const C = window.SokratConnectAi;
    const M = window.SokratMaterials;
    const od = C && C.cekaOd ? C.cekaOd() : 0;
    if (!od || _uTijeku || !M || !M.isAvailable() || !naPolici() || !M.miruje()) return;
    _uTijeku = true;
    try {
      const res = await SokratAuth.getClient()
        .from('node_content_versions')
        .select('id,node_id,nodes!inner(created_at)')
        .not('client_id', 'is', null)
        .is('nodes.deleted_at', null)
        .gt('edited_at', new Date(od - ZALIHA).toISOString())
        .order('id', { ascending: false })
        .limit(5);
      if (res.error) return;                       // tiho: sljedeći krug, a polica radi i bez ovoga
      const r = najnoviji(res.data, zadnji());
      // Korisnik je u međuvremenu počeo pisati ime, povlačiti ili otvorio izbornik → ne crtaj mu preko ruku.
      if (!r || !naPolici() || !M.miruje()) return;
      const nov = !!(r.nodes && Date.parse(r.nodes.created_at) > od - ZALIHA);
      zapamti(r.id);
      _stigao = { id: r.node_id, nov: nov };
      M.pokazi(r.node_id);
      await M.refresh();
      // Prozor s porukom je odradio svoje; traka je ispod njega.
      const m = document.getElementById('caiModal');
      if (m && m.isOpen && m.isOpen() && m._korak === 'spojeno') m.close();
      try { if (window.SokratMetrika) window.SokratMetrika.dogadaj('ai_materijal_stigao', { vrsta: nov ? 'nov' : 'izmjena' }); } catch (e) { /* mjerenje ne smeta */ }
    } catch (e) { /* mreža → sljedeći krug */ } finally { _uTijeku = false; }
  }

  /** Traka u polici; zove ju `my-materials.js` pri svakom crtanju, s redcima koje je upravo nacrtao. */
  function ukrasi(host, rows) {
    const el = host && host.querySelector('[data-mm-stigao]');
    if (!el) return;
    const row = _stigao && (rows || []).find(function (r) { return r.id === _stigao.id; });
    el.hidden = !row;
    if (!row) { el.innerHTML = ''; return; }
    const tekst = _stigao.nov
      ? tt('materials.aiNew', 'Your AI added “{ime}”.')
      : tt('materials.aiEdit', 'Your AI updated “{ime}”.');
    el.innerHTML =
      '<p class="mm-stigao__tekst">' + esc(tekst.replace('{ime}', function () { return row.name; })) + '</p>' +
      '<button type="button" class="cta-button primary" data-stigao-uci><span>' + esc(tt('materials.learn', 'Study')) + '</span></button>' +
      '<button type="button" class="mm-stigao__x" data-stigao-x aria-label="' + esc(tt('connectAi.close', 'Close')) + '">' +
      '<i class="fas fa-xmark" aria-hidden="true"></i></button>';
    el.onclick = function (e) {
      const uci = e.target.closest('[data-stigao-uci]');
      if (!uci && !e.target.closest('[data-stigao-x]')) return;
      const id = row.id;
      _stigao = null;
      el.hidden = true;
      el.innerHTML = '';
      if (uci) window.SokratMaterials.learnNode(id);
    };
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('visibilitychange', provjeri);
    window.setInterval(provjeri, RAZMAK);
  }

  window.SokratAiDolazak = { provjeri: provjeri, ukrasi: ukrasi, _najnoviji: najnoviji };
})(window);
