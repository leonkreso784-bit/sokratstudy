// Lažni Supabase za MREŽU M3 (RPC, REST, Edge) — dijele ga `mreza-korisno.spec.js` i `mreza-telefon.spec.js`.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: supabase-js se preusmjeri na LAŽNI projekt (`sokrat-supabase-override`,
// vrijedi samo na localhostu), a svaki zahtjev prema njemu odgovara test.
'use strict';

const PROJEKT = 'https://mrezatest.supabase.co';
const ID = '11111111-1111-4111-8111-111111111111';
const P1 = '33333333-3333-4333-8333-333333333331';
const P2 = '33333333-3333-4333-8333-333333333332';
const NOVA_POLICA = '33333333-3333-4333-8333-333333333339';
const KOPIJA = '44444444-4444-4444-8444-444444444441';
const MRTVA = '44444444-4444-4444-8444-444444444442';
const OBICNI = '44444444-4444-4444-8444-444444444443';
const XSS = '<img src=x onerror="window.__pwned=1">';

const KORISNIK = { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} };
const sesija = () => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r', user: KORISNIK });
const PAYLOAD = { content: { name: 'T', flashcards: [{ question: 'Pitanje', answer: 'Odgovor' }] } };

const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': 'content-range' };

/** `o`: prijavljen, moja, stanje (objava_korisnost), glas, edge, nodes, izvor. */
async function pripremi(page, o = {}) {
  const st = { pozivi: [], edge: [], errors: [] };
  page.on('pageerror', (e) => st.errors.push('pageerror: ' + e.message));
  const json = (route, tijelo, status = 200, extra) => route.fulfill({ status, contentType: 'application/json', headers: Object.assign({}, CORS, extra), body: JSON.stringify(tijelo) });
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
    if (u.pathname.startsWith('/rest/v1/rpc/')) {
      const ime = u.pathname.split('/').pop();
      const args = r.postDataJSON() || {};
      st.pozivi.push({ ime, args });
      if (ime === 'objava_citaj') {
        return json(route, { id: ID, predmet: st.sid, naslov: 'Objava', autor: 'ana', brojke: {}, verzija: 1,
          objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', moja: !!o.moja, stanje: 'ziva', payload: PAYLOAD });
      }
      if (ime === 'zajednica_popis') return json(route, o.popis ? o.popis(args) : { ukupno: 0, od: 0, objave: [] });
      if (ime === 'objava_korisnost') {
        const d = o.korisnost ? await o.korisnost(args) : { korisno: 4, moj_glas: false, spremljeno: null };
        return json(route, d.tijelo || d, d.status || 200);
      }
      if (ime === 'oznaci_korisno') {
        const d = o.glas ? o.glas(args) : { tijelo: { korisno: args.p_korisno, glasova: args.p_korisno ? 5 : 4 } };
        return json(route, d.tijelo, d.status || 200);
      }
      if (ime === 'profil_javni') return json(route, o.profil ? o.profil(args) : {});
      if (ime === 'create_node') return json(route, NOVA_POLICA);
      if (ime === 'materijal_izvor') {
        const d = o.izvor ? await o.izvor(args) : { tijelo: [] };
        return json(route, d.tijelo, d.status || 200);
      }
      return json(route, ime === 'is_admin' ? false : []);
    }
    if (u.pathname === '/functions/v1/spremi-objavu') {
      st.edge.push({ tijelo: r.postDataJSON(), auth: r.headers()['authorization'] });
      const d = o.edge ? await o.edge(st.edge.length) : { tijelo: { node: KOPIJA, nova: true, verzija: 1 } };
      return json(route, d.tijelo, d.status || 200);
    }
    if (u.pathname === '/rest/v1/nodes') {
      const sve = o.nodes || [{ id: P1, parent_id: null, kind: 'folder', name: 'Ispiti' }, { id: P2, parent_id: P1, kind: 'folder', name: XSS }];
      const red = u.searchParams.get('kind') === 'eq.folder' ? sve.filter((n) => n.kind === 'folder') : sve;
      return json(route, red, 200, { 'content-range': (red.length ? '0-' + (red.length - 1) : '*') + '/' + red.length });
    }
    if (u.pathname === '/rest/v1/profile_identity' && o.identitet) return json(route, o.identitet);
    if (u.pathname === '/rest/v1/node_content') return json(route, { payload: PAYLOAD });
    if (u.pathname === '/auth/v1/user') return json(route, KORISNIK);
    return json(route, []);
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, o.prijavljen === false ? null : sesija()]);
  await page.goto('/');
  await page.waitForFunction(() => window.SokratLoad && window.navigateTo && window.SOKRAT_CATALOG);
  if (o.prijavljen !== false) await page.waitForFunction(() => !!SokratAuth.getUser());
  st.sid = await page.evaluate(() => SOKRAT_CATALOG.subjects[0].id);
  return st;
}

module.exports = { PROJEKT, ID, P1, P2, NOVA_POLICA, KOPIJA, MRTVA, OBICNI, XSS, pripremi };
