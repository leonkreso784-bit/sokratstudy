// Playwright AUTH SETUP — prijavi se kao admin JEDNOM i spremi sesiju (storageState) za
// `authenticated` projekt (playwright.config.js). Pokreće se SAMO kad su TEST_ADMIN_EMAIL/
// TEST_ADMIN_PASSWORD postavljeni (config tada doda ovaj projekt).
//
// Supabase klijent koristi DEFAULT persistenciju (persistSession:true, storage:localStorage) →
// sesija završi u localStorage, a Playwright storageState ga uhvati. Prijavljujemo se kroz
// APLIKACIJIN klijent (SokratAuth.getClient()) → točno isti put kao pravi korisnik.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const AUTH_DIR = path.join(__dirname, '.auth');
const AUTH_FILE = path.join(AUTH_DIR, 'admin.json');

test('authenticate as admin', async ({ page }) => {
  // U1: ako su STAGING_* postavljeni → prijava/testovi idu na STAGING projekt (prod audit ostaje čist).
  // Inače (nema staging env) → staro ponašanje: prod TEST_ADMIN_*.
  const staging = !!(process.env.STAGING_SUPABASE_URL && process.env.STAGING_SUPABASE_ANON
    && process.env.STAGING_TEST_ADMIN_EMAIL && process.env.STAGING_TEST_ADMIN_PASSWORD);
  const email = staging ? process.env.STAGING_TEST_ADMIN_EMAIL : process.env.TEST_ADMIN_EMAIL;
  const password = staging ? process.env.STAGING_TEST_ADMIN_PASSWORD : process.env.TEST_ADMIN_PASSWORD;

  if (staging) {
    // Preusmjeri app na staging PRIJE učitavanja skripti (window global za ovaj setup) I
    // upiši u localStorage da override preživi u storageState → svi *.authed.spec ga naslijede.
    const cfg = { url: process.env.STAGING_SUPABASE_URL, publishableKey: process.env.STAGING_SUPABASE_ANON };
    await page.addInitScript((c) => {
      try { window.__SOKRAT_SUPABASE__ = c; localStorage.setItem('sokrat-supabase-override', JSON.stringify(c)); } catch (e) {}
    }, cfg);
    console.log('[auth.setup] STAGING mode → ' + cfg.url);
  }

  // ⚠️ PRISTANAK NA KOLAČIĆE SE UPISUJE PRIJE PRVOG UČITAVANJA, i to nije zaobilaženje
  // gatea nego vjernija simulacija. Prijavljen admin je tu odluku donio davno; svježa
  // sesija bez nje drži banner na dnu ekrana TRAJNO, a on je `position:fixed` sa
  // `z-index: 2147483000` — dakle presreće pokazivač nad svime što padne u donjih ~70 px.
  // U K2b je to oborilo TRI Studio-testa čim je editor spušten za visinu globalne trake:
  // izbornik blokova i zona ispuštanja pri povlačenju sekcije počeli su padati U banner.
  // Sama kolizija je popravljena u kodu (`--bottom-inset`, v. js/consent.js), ali test
  // koji je vozi kao pozadinski šum mjeri banner, a ne ono što tvrdi.
  await page.addInitScript(() => {
    try { localStorage.setItem('sokrat-cookie-consent', 'granted'); } catch (e) { /* privatni način */ }
  });

  await page.goto('/');

  // supabase-js CDN se učita async nakon DOMContentLoaded → pričekaj klijent.
  await page.waitForFunction(
    () => typeof SokratAuth !== 'undefined' && typeof SokratAuth.getClient === 'function' && !!SokratAuth.getClient(),
    null,
    { timeout: 25000 }
  );

  const result = await page.evaluate(async ({ email, password }) => {
    const c = SokratAuth.getClient();
    const signIn = await c.auth.signInWithPassword({ email, password });
    if (signIn.error) return { ok: false, error: signIn.error.message };

    // ⚠️ `is_admin` SE PONAVLJA, I TO NIJE MASKIRANJE KVARA NEGO ČEKANJE STANJA.
    // Zatečeno: puna suita je 2026-08-24 dvaput (od sedam prolaza) pala već ovdje, uz
    // `is_admin() = false` i PRAZAN `rpcError` — dakle poziv je uspio, samo je odgovor bio
    // „ne". Izolirano se ne reproducira (5/5 prolaza), pa nije stvar konfiguracije nego
    // UTRKE: RPC se zove u istoj milisekundi u kojoj je token izdan, a ako ga PostgREST još
    // ne prihvaća, kontekst je ANONIMAN i `is_admin()` uredno vrati `false`. Ista obitelj
    // kao zapisani `JWT issued at future`, samo bez greške — zato je i bilo teže vidjeti.
    //
    // Cijena propuštanja je nesrazmjerna: ovaj setup je preduvjet cijelog `authenticated`
    // projekta, pa jedan promašaj obori **92 testa** koja nikad ne krenu. Čeka se STANJE
    // (da tvrdnja postane istinita), ne fiksno vrijeme — isto pravilo koje je T0 već platio.
    // Ako korisnik STVARNO nije admin, svih šest pokušaja vrati `false` i tvrdnja i dalje
    // padne, samo ~1,5 s kasnije i s brojem pokušaja u poruci.
    let rpc = null;
    let pokusaja = 0;
    for (let i = 0; i < 6; i++) {
      pokusaja = i + 1;
      rpc = await c.rpc('is_admin');
      if (rpc && rpc.data === true) break;
      await new Promise((r) => setTimeout(r, 250));
    }
    return {
      ok: true,
      isAdmin: !!(rpc && rpc.data === true),
      pokusaja: pokusaja,
      rpcError: rpc && rpc.error ? rpc.error.message : null,
      // ⚠️ Dijagnostika se SKUPLJALA i bacala. Bez nje poruka „nije admin" tjera na
      // pogađanje: ne razlikuje krivi PROJEKT (override nije primljen → app gleda prod)
      // od krive ULOGE. Ista pouka kao `a11y.spec` u §7.8 — gate mora reći ŠTO vidi.
      // `getClient()` ne izlaže URL, pa ga čitamo iz overridea koji setup sam postavi.
      url: (() => { try { return (window.__SOKRAT_SUPABASE__ || {}).url || '(bez overridea → prod)'; } catch (e) { return '(nedostupno)'; } })(),
      uid: (signIn.data && signIn.data.user && signIn.data.user.id) || null,
      signedInAs: (signIn.data && signIn.data.user && signIn.data.user.email) || null,
    };
  }, { email, password });

  expect(result.ok, 'sign-in failed: ' + (result.error || '')).toBeTruthy();
  expect(
    result.isAdmin,
    'is_admin() = false\n'
      + '   projekt : ' + result.url + '\n'
      + '   prijavljen: ' + result.signedInAs + '  (uid ' + result.uid + ')\n'
      + '   rpcError : ' + (result.rpcError || '(nema)') + '\n'

      + '   pokusaja : ' + result.pokusaja + ' (ponavlja se zbog utrke s izdavanjem tokena)\n'
      + '   → ako je projekt PROD, override nije primljen; ako je STAGING, provjeri profiles.role'
  ).toBeTruthy();

  // ČISTO POLAZIŠTE (BUG-059, 08.12.): otkazan ili srušen run prekine test PRIJE njegovog `finally`,
  // a testovi slika vraćaju ZATEČENO stanje — pa jednom ostavljena slika ostaje zauvijek. Sa slikom
  // profil crta dvaput, a to je rušilo testove lozinke i police koji sa slikama nemaju veze.
  // Zato setup prije svakog runa skine ostatke s testnog admina — ISKLJUČIVO na stagingu.
  const ciscenje = await page.evaluate(async () => {
    const url = (window.__SOKRAT_SUPABASE__ || {}).url || '';
    if (!/czljmvigkgiajzjxtndq/.test(url)) return ['preskočeno — nije staging'];
    const c = SokratAuth.getClient();
    const { data: { user } } = await c.auth.getUser();
    const out = [];
    const { data: red } = await c.from('profile_identity').select('avatar_path, cover_path').eq('user_id', user.id).maybeSingle();
    for (const vrsta of ['avatar', 'cover']) {
      if (red && red[vrsta + '_path']) {
        const r = await c.rpc('set_profile_image', { p_kind: vrsta, p_path: null });
        out.push(vrsta + (r.error ? ' ✗ ' + r.error.message : ''));
      }
      const { data: dat } = await c.storage.from('profile-images').list(user.id + '/' + vrsta);
      const imena = (dat || []).filter((x) => x && x.name && !x.name.startsWith('.')).map((x) => user.id + '/' + vrsta + '/' + x.name);
      if (imena.length) { await c.storage.from('profile-images').remove(imena); out.push(vrsta + ' datoteka ×' + imena.length); }
    }
    if ((user.user_metadata || {}).avatar_path) { await c.auth.updateUser({ data: { avatar_path: null } }); out.push('preslik avatara'); }
    return out;
  });
  if (ciscenje.length) console.log('[auth.setup] čisto polazište: ' + ciscenje.join(', '));

  // Pričekaj da SDK perzistira sesiju u localStorage prije snimanja.
  await page.waitForFunction(
    () => Object.keys(localStorage).some((k) => k.startsWith('sb-') && k.includes('auth-token')),
    null,
    { timeout: 10000 }
  );

  if (!fs.existsSync(AUTH_DIR)) fs.mkdirSync(AUTH_DIR, { recursive: true });
  await page.context().storageState({ path: AUTH_FILE });
});
