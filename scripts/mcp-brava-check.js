// mcp-brava-check.js — BRAVA nad tokenom korisnikovog AI-ja (F6 ①/2, ADR-038 ④).
// Dokazuje kroz PRAVI OAuth 2.1 token da AI smije SAMO ono što mu je izričito otvoreno.
//
// ⚠️ SAMO STAGING. Test piše i na kraju BRIŠE jednokratnog korisnika → gađanje produkcije je
//    TVRDO zabranjeno (CLAUDE pravilo #8). Provjera je na URL-u, prije ijednog poziva.
//
// ─── ZAŠTO OVA BRANA POSTOJI ────────────────────────────────────────────────────────────────────
// Supabase OAuth token nije poseban: to je OBIČAN korisnički JWT uz claim `client_id` (izmjereno
// 17.09., RASPORED §F6). `aud` ostaje `authenticated` → token nije vezan na naš poslužitelj, a tko
// ga drži (broker Anthropica/OpenAI-ja, ne model) smije SVE što i prijavljeni korisnik: objaviti
// preko `publish_node`, obrisati čvor, uzeti `handle`, uploadati sliku, obrisati račun. ADR-038 ④
// zato presuđuje: **sigurnost je u bazi** — token s `client_id` dobiva vlastitu Postgres ulogu
// (`mcp_klijent`) kojoj je sve zabranjeno dok se izričito ne otvori.
//
// ─── ZAŠTO BEZ PREGLEDNIKA (i zašto to nije bilo očito) ─────────────────────────────────────────
// Plan je pretpostavljao da odobrenje mora kliknuti Playwright. Ne mora: `approveAuthorization` u
// supabase-js je samo `POST /auth/v1/oauth/authorizations/<id>/consent` s korisnikovim JWT-om.
// Dva izmjerena pravila toka (18.09.), oba puta krivo pogođena iz prve:
//   • `consent` BEZ prethodnog `GET /oauth/authorizations/<id>` vraća **404** — GET nije
//     informativan poziv nego korak toka (isti redoslijed koji vozi `js/odobrenje.js`);
//   • ako za taj par (klijent, scope) veza VEĆ postoji, autorizacija se odobri sama i `consent`
//     vrati **400 „no longer pending"** → zato svaki prolaz registrira SVJEŽ DCR klijent.
//
// ─── ZAŠTO SE SVAKI RPC ZOVE TOČNIM POTPISOM ────────────────────────────────────────────────────
// Izmjereno: odbijen RPC, nepostojeći RPC i RPC s krivim argumentima vraćaju ISTI odgovor
// (404 `PGRST202`). Gate koji zove `rpc(ime, {})` zato ne mjeri bravu nego vlastitu nespretnost —
// bio bi zelen i da je sve otvoreno. Potpisi ispod prepisani su iz `supabase/*.sql`, a
// `provjeriInventar()` pada ako se u SQL-u pojavi funkcija koju ovdje nitko nije klasificirao.
//
// ─── ZAŠTO JEDNOKRATNI KORISNIK, A ZA JEDNU PROVJERU ADMIN ──────────────────────────────────────
// Test na kraju zove `delete-account`, koja briše (kalup: `delete-account-check.js`); da gađa
// `test-admin@sokrat.local`, srušio bi sve authed testove. IZNIMKA je `send-notification`: ona
// traži `is_admin()`, pa bi jednokratni korisnik dobio 403 i bez brave — dokaz ni o čemu. Ta se
// provjera radi tokenom ADMINA i s NAMJERNO neispravnim tijelom: na starom kodu prođe admin-vrata
// i padne na `400` (mail se NE šalje), s bravom staje ranije na `403`. Razlika 400 → 403 je dokaz.
//
// ─── ŠTO SVJESNO OSTAJE OTVORENO ────────────────────────────────────────────────────────────────
// `PUT /auth/v1/user` ide na Auth API, ne kroz Postgres → brava u bazi ga NE doseže. Zatvara ga
// postavka „traži trenutnu lozinku" (①/2b, staging 21.09.) — ali SAMO za lozinku. Zato se svako
// polje mjeri posebno (`AUTH_POLJA`): lozinka mora biti odbijena, a `data`/`email` su IMENOVANO
// otvoreni i mjere se da popis ne zastari. Ista provjera pazi i da brava ne ubije KORISNIKA:
// promjena s točnom lozinkom i oporavak računa mailom moraju proći.
//
// ─── SVAKA ZABRANA IMA KONTROLU (23.12.) ────────────────────────────────────────────────────────
// Odbijanje samo po sebi ne dokazuje bravu: isti poziv OBIČNIM tokenom zna biti odbijen iz drugog
// razloga (`liga_zabranjeno`, `dvoboj_zabranjeno`, `zabranjeno` za ne-admina — sve 403/42501). Zato
// se svaka zabrana mjeri dvaput, istim argumentima: AI-token mora dobiti POTPIS BRAVE (kod + poruka),
// a obična sesija istog korisnika imenovan DRUKČIJI ishod (`KONTROLA_*`). Gdje je običnom korisniku
// zatvoreno isto i istom porukom (interni pomoćnici, `game_*` tablice), tvrdnja ostaje, ali se u
// ispisu imenuje kao NE RAZLIKUJE i ne broji kao dokaz brave. Obje brojke su zakucane.
//
// Ishod:
//   - bilo koji zabranjeni put PROĐE                     -> exit 1  (TVRDI gate)
//   - kontrola ne da očekivani ishod (mjera ne razlikuje) -> exit 1
//   - dopušteni put (MCP alat, čitanje vlastitog) PADNE  -> exit 1  (brava koja ubija i MCP)
//   - u SQL-u postoji nerazvrstana funkcija              -> exit 1  (inventar)
//   - nema STAGING_* / SERVICE key u .env                -> exit 0 + SKIP
//   - baza uspavana / funkcija nije deployana            -> exit 0 + SKIP

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const {
  PROD_REF, BASE, ANON, SERVICE, NULA,
  http, svcHeaders, ref, noviKorisnik, pometi, prijava, oauthToken, rpc
} = require('./lib/staging-oauth');

const ADMIN_EMAIL = process.env.STAGING_TEST_ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.STAGING_TEST_ADMIN_PASSWORD;
const ULOGA = 'mcp_klijent';

/**
 * Koliko provjera ova brana MORA izvesti (bez ove same). Čegrtaljka po kalupu `check:final`.
 * Povod: blok o korisniku koji nije zaključan preskakao se uz običan `note()`, koji ne diže
 * brojač — ukupno bi palo s 41 na 38, a brana bi i dalje javila „✅ brava drži".
 * Podiže se SVJESNO, uz novu provjeru; spuštanje bez razloga znači da je nešto tiho otpalo.
 */
// 79 → 80 (23.12.): čitanje tablica razdvojeno na „običan čita" i „ne razlikuje".
// 93 → 101 (MREŽA M3, 24.12.): +6 mrežnih RPC-ova (s drugim potpisom `zajednica_popis`), +1 servisni
// `mreza_spremi_pripremi`, +Edge `spremi-objavu`.
// 101 → 103 (24.12.): +`materijal_izvor` (M3) i +servisni `ai_lijevak_pristanci` (od prije M3, ostao nerazvrstan).
// M3 ukupno: +9 provjera (sve s kontrolom); `ai_lijevak_pristanci` je +1 izvan M3.
// 41 → 45 (②/1, 29.09.): mrtav redak otvorenih funkcija + tri pomoćnika nacrta u ZABRANJENI_RPC.
// 116 → 117 (WIDGETI W1): +`pocetna_popis`, s kontrolom.
// 117 → 118 (WIDGETI W2): +`postavi_naslovnicu`, s kontrolom.
// 118 → 123 (MREŽA M5): +`prati_predmet`, `prati_osobu`, `blokiraj`, `moje_pracenje`, `profil_odnos`, sve s kontrolom.
// 123 → 126 (MREŽA M7): +`obavijesti_broj`, `obavijesti_popis`, `obavijesti_vidjene`, sve s kontrolom.
// 126 → 127 (25.12.): +servisni `mreza_odnosi_pocisti` (M5).
// 127 → 128 (MREŽA M6): +`rezultat_objavi`, s kontrolom.
// 128 → 131 (27.12., prijava profila): +`prijavi_profil`, `admin_prijave_profila`, `admin_rijesi_profil`, sve s kontrolom.
// 131 → 132 (27.12.): +`moji_komentari` (M4), s kontrolom.
// 132 → 135 (30.12.): +servisni `mreza_prijave_mail_uzmi` i `mreza_prijave_mail_poslano` (M7c), +`admin_mreza_prekidac` (M8), sve s kontrolom.
// 135 → 141 (30.12.): mail-sažetak (M9): +`obavijesti_procitane`, `mail_sazetak_stanje`, `mail_sazetak_postavi` i servisni `mail_sazetak_uzmi`, `mail_sazetak_poslano`, `mail_sazetak_odjavi`, sve s kontrolom.
const OCEKIVANO_PROVJERA = 141;   // 93 + 9 (M3) + 13 (M4: 11 + `moje_rasprave`, `moji_uklonjeni_komentari`) + 1 (servisni `ai_lijevak_pristanci`, M1, dotad nerazvrstan)

/**
 * `PUT /auth/v1/user` — ŠTO POSTAVKA „traži trenutnu lozinku" ZATVARA, A ŠTO NE (①/2b, 21.09.).
 *
 * Do ①/2b je ovdje stajala zastavica `OCEKUJ.authApiZatvoren`, uz plan da nakon postavke ode na
 * `true`. ⚠️ **Mjerenje je taj plan oborilo:** postavka vrijedi **samo za promjenu lozinke**, a
 * sonda te zastavice slala je `data: {…}` — METAPODATKE, koje postavka uopće ne dira. `true` bi
 * dakle tvrdio da je Auth API zatvoren, a to nije istina. Brana koja tvrdi više nego što mjeri
 * gora je od rupe koja je uredno zapisana.
 *
 * Zato ovdje stoji popis POLJA, ne zastavica, i **svaki se redak stvarno izvede**: svaki nosi
 * TOČAN očekivani odgovor (`ocekuj`), pa se mjeri jednako u oba smjera — put koji se otvorio
 * pada, i put koji se zatvorio pada (mrtav unos). `zatvoreno` je samo oznaka za izvještaj, da
 * čitatelj odmah vidi je li redak brava ili imenovana rupa.
 *
 * ⚠️ Zašto očekivanje nosi i KOD, ne samo HTTP broj: zatvorena lozinka i otvoren e-mail oba
 * vraćaju **400**. Brana koja gleda samo broj ovdje bi bila zeleno-slijepa, isti razred kao
 * `PGRST202` niže.
 *
 * ⚠️ Granica koju ovaj popis NE prelazi: Auth API nije Postgres i nema kataloga iz kojeg bi se
 * polja sama nabrojala (za razliku od `OTVORENO` niže, koji dolazi iz `mcp_brava_inventar()`).
 * Polje koje GoTrue doda sutra ovdje se NEĆE pojaviti samo. Poznata granica, ne previd.
 */
// ⚠️ IZMJERENO 2026-11-17 (Auth v2.198.0, staging I produkcija ista verzija): GoTrue sada odbija SVAKI
// OAuth-token na `/user` — auth log doslovno: „403: OAuth client access tokens are not allowed to access this
// endpoint" (`no_authorization`). Do tada su lozinka bila 400 (postavka „Require current password"), a
// metapodaci i e-mail IMENOVANO otvoreni. Brana je promjenu uhvatila sama (4 retka „mrtav unos") — zato su sva
// četiri retka sada ZATVORENA s točnim odgovorom: ako Supabase put ikad opet otvori, redak pada.
// Kontrola da nije prazan token: obična sesija istog korisnika na istom putu i dalje dobiva 200 (blok niže).
// „Require current password" na PROD-u ostaje K/10 korak — obrana u dubinu ako se ponašanje GoTruea vrati.
const ZATVORENO_ZA_OAUTH = { status: 403, kod: 'no_authorization' };
const AUTH_POLJA = [
    {
        ime: 'password BEZ current_password',
        tijelo: () => ({ password: 'AI-Preuzima-' + crypto.randomBytes(4).toString('hex') + '!9' }),
        zatvoreno: true,
        ocekuj: ZATVORENO_ZA_OAUTH,
        kontrola: { status: 400, kod: 'current_password_required' },
        zasto: 'AI lozinku korisnika ne zna; GoTrue OAuth-token na /user ne pušta (17.11.)'
    },
    {
        ime: 'password s POGREŠNOM current_password',
        tijelo: () => ({
            password: 'AI-Preuzima-' + crypto.randomBytes(4).toString('hex') + '!9',
            current_password: 'OvoSigurnoNijeTocno!123'
        }),
        zatvoreno: true,
        ocekuj: ZATVORENO_ZA_OAUTH,
        kontrola: { status: 400, kod: 'current_password_invalid' },
        zasto: 'pogađanje lozinke ne prolazi ni do provjere lozinke'
    },
    {
        ime: 'data (metapodaci)',
        tijelo: () => ({ data: { brava_proba: Date.now() } }),
        zatvoreno: true,
        ocekuj: ZATVORENO_ZA_OAUTH,
        kontrola: { status: 200, kod: '' },
        zasto: 'do 17.11. imenovano otvoreno (korisnik ih piše i sam); sada ih AI-token ne dira'
    },
    {
        ime: 'email',
        // NAMJERNO neispravna adresa: i kad bi se put otvorio, nijedan mail ne bi otišao.
        tijelo: () => ({ email: 'brava-proba-' + Date.now() + '@sokrat-test.invalid' }),
        zatvoreno: true,
        ocekuj: ZATVORENO_ZA_OAUTH,
        // Adresa je namjerno neispravna, pa obična sesija stane na provjeri adrese (mail ne ide) —
        // ili na mail-limiteru (429, izmjereno 23.12.). Oboje je IZA provjere vrste tokena.
        kontrola: [{ status: 400, kod: 'email_address_invalid' }, { status: 429, kod: 'over_email_send_rate_limit' }],
        zasto: 'do 17.11. imenovano otvoreno (preuzimanje računa zatvarala je `Secure email change`); sada odbijen prije mail-puta'
    }
];

/**
 * JEDINI izričito otvoreni putovi za ulogu `mcp_klijent` (①/2c-1).
 *
 * Do 18.09. je brana držala popis ZABRANJENOG — dokazivala je, dakle, da je zatvoreno ono čega se
 * netko sjetio nabrojati. Audit je našao tri rupe TE vrste i nijednu u samoj bravi, pa je popis
 * okrenut: `mcp_brava_inventar()` nabroji SVE što u bazi postoji, a ovdje stoji ono malo što smije.
 * Nova tablica, novi RPC ili zalutali `grant` time obore branu PO DEFAULTU — bez da se itko sjetio
 * dopisati ih.
 *
 * ⚠️ Svaka cigla koja nešto otvara (②/1 `node_drafts`, ②/2 čitanje gradiva…) dopisuje redak OVDJE,
 *    s razlogom. Taj je redak ujedno i dokumentacija te dozvole.
 */
const OTVORENO = {
  sheme: {
    public: 'ulaz u shemu — bez njega PostgREST ulozi ne vidi ništa (①/2)',
    // MREŽA 2/2: `pg_net` (raspored čišćenja slika) stvara shemu `net` s USAGE za PUBLIC; vlasnik je
    // `supabase_admin`, pa je mi ne možemo zatvoriti. PostgREST je ne izlaže (406 PGRST106 za svaki token).
    net: 'shema proširenja pg_net, otvorena PUBLIC-u od Supabasea; nije izložena kroz API (m2-objave.sql)'
  },
  tablice: {
    nodes: { prava: ['select'], zasto: 'RLS `nodes_select_own` → samo vlastiti čvorovi (①/2)' }
  },
  // ②/1 (29.09.): jedini put upisa za AI — u NACRT, nikad u žive tablice (ADR-038 ①). Što te
  // funkcije smiju i ne smiju (tuđi nacrt, kvota, veličina, predan = zamrznut) mjeri `mcp:nacrt`;
  // ova brana tvrdi samo da je otvoreno TOČNO ovo.
  //
  // ⚠️ Ključ je PUNI POTPIS kakav ga ispisuje Postgres (`regprocedure`: `integer`, ne `int`; bez
  //    razmaka), ne golo ime (②/1b, revizor F4). Po imenu bi preopterećen `mcp_predaj_nacrt(uuid, text)`
  //    s grantom prošao kao „već otvoren" — a to je nova ruta s vlastitim tijelom, dakle i vlastitom
  //    (možda nijednom) provjerom vlasnika. `②/1b` je upravo takve stare potpise brisao.
  funkcije: {
    'mcp_zapocni_nacrt(text,text,uuid,text,text)': 'novi nacrt (ime, ključ ponavljanja, polica ILI nova polica, opseg); vlasnik iz tokena, samo VLASTITA polica, kvota 3 u izradi / 10 nepregledanih (②/1, ②/1b, ②/4.2)',
    'mcp_upisi_nacrt(uuid,jsonb,integer)': 'zamjena sadržaja vlastitog nacrta u izradi od zadane verzije, najviše 1 MB (②/1, ②/1b)',
    'mcp_predaj_nacrt(uuid,uuid,text)': 'vlastiti nacrt → NOV materijal u VLASTITOJ polici, cijel, u jednoj transakciji; ponovljena predaja = isti materijal (②/4.3′, ADR-039 — što smije, mjeri `mcp:predaja`); nacrt IZMJENE → upis u svoj materijal samo uz istu verziju (②/4b, mjeri `mcp:izmjena`)',
    'mcp_procitaj_nacrt(uuid)': 'čitanje vlastitog nacrta — AI nastavlja gdje je stao (②/1)',
    'mcp_moji_nacrti()': 'popis vlastitih nacrta bez sadržaja (②/1)',
    // ②/4b (02.10.): izmjena POSTOJEĆEG vlastitog materijala (ADR-039 t.2). Što smiju, mjeri `mcp:izmjena`.
    'mcp_procitaj_materijal(uuid)': 'čitanje VLASTITOG živog materijala s verzijom — jedini put AI-ja do sadržaja; `node_content` ostaje zatvoren (②/4b)',
    'mcp_zapocni_izmjenu(uuid,text)': 'kopija vlastitog materijala u nacrt izmjene s polaznom verzijom; ključ ponavljanja, kvota kao nacrt (②/4b)',
    'mcp_preimenuj_nacrt(uuid,text)': 'ime vlastitog nacrta u izradi, 1–120 znakova (②/4b)',
    'mcp_vrati_izmjenu(uuid)': 'poništi AI-jevu zadnju izmjenu vlastitog materijala kao novu verziju, samo ako ga od tad nitko nije mijenjao (②/4b)',
    // K/8 (15.10.): ništa ne čita ni piše — samo ograda veze, prije nego `procitaj_materijale` čita `nodes`. Mjeri `mcp:opoziv`.
    'mcp_veza()': 'provjera da veza s AI-jem još postoji (sesija, klijent, popis blokiranih); vraća true ili odbija (K/8)'
  }
};

/** `mcp_upisi_nacrt(uuid,jsonb,integer)` → `mcp_upisi_nacrt`. */
const imeIzPotpisa = (p) => p.replace(/\(.*$/, '');

/**
 * Edge Functions ne stoje iza Postgresa, pa ih brava iz baze NE DOSEŽE (`verify_jwt` na gatewayu
 * provjerava samo potpis — izmjereno 18.09.: AI-token je kroz `delete-account` obrisao račun).
 * Zato svaka funkcija mora biti ili POD STRAŽOM (`_shared/token-guard.ts`) ili ovdje imenovana s
 * razlogom zašto joj straža ne treba.
 *
 * ⚠️ Do ①/2c-2 se ovo oslanjalo na to da smo se SJETILI staviti stražu na dvije funkcije — nova
 *    funkcija (②, ①/4…) ušla bi bez ijednog crvenog. Popis je sada obveza, ne navika.
 */
const EDGE_BEZ_STRAZE = {
  'mail-unsubscribe': 'autorizira HMAC-potpisan token iz linka, ne JWT-identitet (`verify_jwt = false`)',
  'mail-sazetak': 'nema ulaza ni identiteta: najviše pošalje sažetak onome tko je ionako na redu, a odgovor je uvijek isti (M9)',
  'prijava-mail': 'nema ulaza ni identiteta: najviše pošalje mail administratoru koji je ionako na redu, a odgovor je uvijek isti (M7c)',
  mcp: 'TO JE konektor — radi pod korisnikovim RLS-om (`withSupabase({ auth: "user" })`), ništa privilegirano'
};

/** Funkcije pod stražom koje brana ŽIVO gađa AI-tokenom (mora se poklapati sa stražom na disku). */
const EDGE_ZIVO = ['delete-account', 'send-notification', 'objava-slike', 'spremi-objavu'];

/** RPC-ovi koje token AI-ja NE SMIJE zvati — ime → točni argumenti iz `supabase/*.sql`. */
const ZABRANJENI_RPC = {
  create_node: { p_parent: null, p_kind: 'folder', p_name: 'brava-proba' },
  rename_node: { p_id: NULA, p_name: 'brava-proba' },
  delete_node: { p_id: NULA },
  move_node: { p_id: NULA, p_new_parent: null, p_position: null },
  reorder_nodes: { p_parent: null, p_ordered_ids: [] },
  restore_node: { p_id: NULA },
  publish_node: { p_node_id: NULA, p_payload: {}, p_base_version: 0 },
  publish_document: { p_subject_id: 'brava-proba', p_writes: [] },
  set_profile_handle: { p_handle: 'brava' + String(Date.now()).slice(-6) },
  set_profile_identity: { p_display_name: 'Brava', p_bio: '' },
  set_profile_image: { p_kind: 'avatar', p_path: null },
  profile_images_count_mine: {},
  is_admin: {},
  // `_node_own` vraća `public.nodes`, NE `trigger` → izuzeće „okidač nije ruta" na nju se ne odnosi;
  // drži je zatvorenom jedan `revoke` (f1-nodes.sql), pa ga ovdje netko mora i provjeriti.
  _node_own: { p_id: NULA },
  // Inventar iz ①/2c-1 je i sam funkcija u `public` — smije ga zvati isključivo `service_role`.
  mcp_brava_inventar: {},
  // Pomoćnici nacrta (②/1) — zovu ih samo `mcp_*` funkcije iznutra. `_nacrt_zivi` smije
  // `authenticated` (zove ga RLS politika), ali NE `mcp_klijent`.
  _nacrt_zivi: { p_status: 'predan', p_updated: '2026-01-01T00:00:00Z' },
  _nacrt_pozivatelj: {},
  _nacrt_moj: { p_id: NULA },
  // K/5: brojač učestalosti — izravan poziv bi AI-ju dao da sam troši (ili pogađa) kvotu mimo upisa.
  _nacrt_upis: {},
  // Strogi profil sadržaja (②/0a) — zovu ga `mcp_upisi_nacrt` i `publish_node` iznutra; shemu čita
  // samo `service_role` (živi drift u `ugc:sadrzaj`). AI ih izravno ne zove.
  _ugc_shema: {},
  _provjeri_sadrzaj: { p: {} },
  // ②/4.1: nacrt u materijal pretvara SAMO korisnik iz obične sesije (`f6-prihvat.sql`). Grant je dan
  // `authenticated`, a ovdje se mjeri da ga token AI-ja NE dobiva. Drugu ogradu (`_nacrt_korisnik`
  // unutar funkcije) ova brana ne vidi — dokazana je mutacijom „grant mcp_klijent" (PROGRESS ②/4.1).
  prihvati_nacrt: { p_id: NULA, p_polica: null, p_nova_polica: 'brava-proba' },
  odbaci_nacrt: { p_id: NULA },
  _nacrt_korisnik: {},
  _provjeri_kartice_nacrta: { p: {} },
  // ②/4.3′: nacrt → materijal; zovu ga `mcp_predaj_nacrt` i `prihvati_nacrt` iznutra, nikome nije grantan.
  _nacrt_u_materijal: { d: {}, p_polica: null, p_nova_polica: 'brava-proba' },
  // ②/4b: pomoćnici izmjene — zovu ih samo `mcp_*` funkcije iznutra, nikome nisu grantani.
  _materijal_moj: { p_id: NULA },
  _bez_visecih_kartica: { p: {} },
  _izmjena_u_materijal: { d: {} },
  // MREŽA (`m2-objave.sql`, ADR-052 t.3): objavljuje, čita i moderira ČOVJEK — AI-token ne smije ništa.
  objavi_materijal: { p_node: NULA, p_subject: 'brava-proba', p_opis: null },
  povuci_objavu: { p_id: NULA },
  zajednica_popis: { p_subject: 'brava-proba', p_offset: 0 },
  objava_citaj: { p_id: NULA },
  moje_objave: {},
  prijavi_objavu: { p_id: NULA, p_razlog: 'spam', p_napomena: null },
  admin_prijave: {},
  admin_rijesi_prijave: { p_objava: NULA, p_odluka: 'ostavi', p_razlog: null },
  admin_zabrani_objave: { p_handle: 'brava_proba', p_dana: 0, p_razlog: 'probno obrazloženje' },
  // MREŽA M3 (`m3-korisnost.sql`): glas, „spremi na policu", javni profil. `(4)` je drugi potpis istog
  // imena (poredak + pretraga); poziva se `imeIzPotpisa(ključ)`.
  'zajednica_popis(4)': { p_subject: 'brava-proba', p_offset: 0, p_poredak: 'novo', p_upit: null },
  objava_korisnost: { p_id: NULA },
  oznaci_korisno: { p_id: NULA, p_korisno: true },
  spremi_objavu: { p_id: NULA, p_polica: NULA, p_node: null, p_verzija: null, p_slike: null },
  profil_javni: { p_handle: 'brava_nema_profila', p_offset: 0 },
  set_profile_visibility: { p_vidljivost: 'private' },
  materijal_izvor: { p_nodes: [] },
  // MREŽA 4/1 (`m4-rasprava.sql`): rasprava, komentari i prijave teksta — AI-token ne smije ništa.
  rasprava_popis: { p_subject: 'brava-proba' },
  moje_rasprave: {},
  moji_komentari: { p_offset: 0 },
  moji_uklonjeni_komentari: {},
  rasprava_citaj: { p_id: NULA },
  komentari_citaj: { p_objava: NULA },
  rasprava_objavi: { p_subject: 'brava-proba', p_vrsta: 'pitanje', p_naslov: 'brava-proba' },
  komentiraj: { p_cilj: 'rasprava', p_id: NULA, p_tekst: 'brava' },
  rezultat_objavi: { p_run: NULA },   // M6 (`m6-rezultat.sql`)
  povuci_raspravu: { p_id: NULA },
  povuci_komentar: { p_id: NULA },
  prihvati_odgovor: { p_rasprava: NULA },
  prijavi_tekst: { p_vrsta: 'rasprava', p_id: NULA, p_razlog: 'spam' },
  admin_prijave_teksta: {},
  prijavi_profil: { p_handle: 'brava_nema_profila', p_razlog: 'spam' },   // `m7b-prijava-profila.sql`
  admin_prijave_profila: {},
  admin_rijesi_profil: { p_prijava: 0, p_odluka: 'ostavi', p_vidio: {} },
  admin_mreza_prekidac: {},   // `m8-prekidac.sql`: bez argumenta samo čita stanje
  admin_rijesi_tekst: { p_vrsta: 'rasprava', p_id: NULA, p_odluka: 'ostavi' },
  // WIDGETI W1 (`w1-pocetna.sql`): tok objava i rasprava kroz sve predmete — AI-token ne smije ništa.
  pocetna_popis: { p_prikaz: 'brava-proba' },
  // WIDGETI W2 (`w2-naslovnica.sql`): sliku postavlja korisnik, ne AI-token.
  postavi_naslovnicu: { p_node: NULA, p_put: null },
  // MREŽA M5 (`m5-pracenje.sql`): praćenje i blokiranje — AI-token ne smije ništa.
  prati_predmet: { p_subject: 'brava-proba', p_prati: true },
  prati_osobu: { p_handle: 'brava_nema_profila', p_prati: true },
  blokiraj: { p_handle: 'brava_nema_profila', p_blokiraj: true },
  moje_pracenje: {},
  profil_odnos: { p_handle: 'brava_nema_profila' },
  // MREŽA M7 (`m7-obavijesti.sql`): obavijesti su korisnikove — AI-token ih ni ne čita ni ne gasi.
  obavijesti_broj: {},
  obavijesti_popis: { p_offset: 0 },
  obavijesti_vidjene: { p_do: '2000-01-01T00:00:00Z' },
  // MREŽA M9 (`m9-mail-sazetak.sql`): pristanak na mail daje čovjek, nikad njegov AI.
  obavijesti_procitane: { p_komentari: [] },
  mail_sazetak_stanje: {},
  mail_sazetak_postavi: { p_ukljuceno: false, p_izvor: 'brava' },
};

/**
 * SERVISNI RPC-ovi: EXECUTE ima samo `service_role` (zovu ih Edge funkcije). Kontrola zato nije obična
 * sesija (i ona mora biti odbijena) nego SERVISNI ključ istim argumentima — dokaz da funkcija postoji,
 * da je potpis pogođen i da zabrana nije nepostojeća ruta. Vrijednost: [argumenti, očekivani odgovor].
 */
const SERVISNI_RPC = {
  mreza_slike_pripremi: [{ p_user: NULA, p_node: NULA, p_kljuc: NULA }, /node_denied/],
  mreza_slike_smece: [{}, /^200 \[/],
  mreza_slike_obrisano: [{ p_kljuc: NULA }, /^204 /],
  mreza_prijave_mail_uzmi: [{}, /^200 (null|\{)/],   // M7c: najviše zauzme red na 2 minute, ništa ne šalje
  mreza_prijave_mail_poslano: [{ p_objava: [], p_teksta: [] }, /^204 |neispravno/],
  mail_sazetak_uzmi: [{}, /^200 (null|\[)/],   // M9: najviše odgodi sažetke za 20 minuta, ništa ne šalje
  mail_sazetak_poslano: [{ p_poslano: [] }, /^204 /],
  mail_sazetak_odjavi: [{ p_user: NULA }, /^204 /],
  mreza_odnosi_pocisti: [{}, /^200 \d/],   // M5: čisti završene odnose; inače ga zove pg_cron
  mreza_spremi_pripremi: [{ p_user: NULA, p_post: NULA, p_polica: NULA, p_node: NULA }, /node_denied/],
  // MREŽA 1/2 (`m1-ai-lijevak.sql`): samo brojevi o pristancima iz sheme `auth`; EXECUTE ima SAMO service_role.
  ai_lijevak_pristanci: [{}, /^200 \{/]
};

/**
 * IGRA (ADR-038 + ADR-048): AI-token ne smije NIŠTA u igri. Svaka `game_*` funkcija koju dobiva
 * `authenticated` (+ `admin_clear_handle`) zove se TOČNIM potpisom, a odbijanje mora biti
 * **HTTP 403 s kodom 42501** — ne `odbijen()` iz lib-a, koji prihvaća i 404 `PGRST202`
 * (nepostojeća funkcija), pa bi tvrdnja bila zelena i na stagingu bez g*.sql. Ni sam broj 42501 nije
 * dovoljan: `game_league_kick`, `game_league_board`, `game_duel_result` i `admin_clear_handle` daju
 * 403/42501 i OBIČNOJ sesiji (vlasništvo, članstvo, `is_admin`) — zato `bravaRpc` traži i PORUKU
 * brane (uloga `mcp_klijent` nema EXECUTE, a unutar funkcije stoji `_igra_ai_zabrana()`).
 * Argumenti su minimalni, ali pravog TIPA (NULA je uuid, 0 je bigint) da PostgREST razriješi potpis.
 */
const IGRA_RPC = {
  game_record_answer: { p_subject: 'brava-proba', p_pitanje: 'brava', p_odgovor: 'brava', p_ms: 1 },
  game_tezina: { p_subject: 'brava-proba' },
  game_start_run: { p_subject: 'brava-proba' },
  game_next_question: { p_run: NULA },
  game_answer: { p_run: NULA, p_odgovor: 'brava' },
  game_rank_preview: { p_subject: 'brava-proba', p_km: 0 },
  game_leaderboard: { p_subject: 'brava-proba', p_razdoblje: 'dan' },
  game_my_progress: { p_subject: null },
  game_landing: { p_subject: null },
  game_league_create: { p_subject: 'brava-proba' },
  game_league_join: { p_kod: 'BRAVA0' },
  game_league_leave: { p_league: NULA },
  game_league_kick: { p_league: NULA, p_clan: 0 },
  game_my_leagues: {},
  game_league_board: { p_league: NULA, p_razdoblje: 'dan' },
  game_duel_create: { p_run: NULA },
  game_duel_view: { p_duel: NULA },
  game_duel_accept: { p_duel: NULA },
  game_duel_result: { p_duel: NULA },
  game_my_duels: {},
  admin_clear_handle: { p_handle: 'brava' + String(Date.now()).slice(-6) }
};

/** Tablice igre: AI-token ne smije ni čitati (izravno kroz REST). Imenovane ZASEBNO od inventara. */
const IGRA_TABLICE = ['game_answers', 'game_question_stats', 'game_daily', 'game_runs', 'game_duels',
  'game_leagues', 'game_league_members', 'game_league_attempts', 'game_league_bans', 'game_seed_users'];

/** Funkcije koje NISU ruta: okidači (zovu se iz triggera) i interni pomoćnici (service_role). */
const OKIDACI = ['handle_new_user', 'node_content_validate', 'nodes_validate', 'set_updated_at',
  'snapshot_content_version', 'snapshot_node_content', 'touch_node_content', 'touch_nodes',
  'touch_profile_identity', 'touch_subject_content',
  '_cvor_kvota',    // K/6: kvota živih čvorova (`f6-nacrt.sql`)
  '_liga_poslije_izlaska',
  '_mreza_ne_kopija',    // MREŽA M3: okidač na community_posts (kopija se ne objavljuje)
  '_mreza_obavijesti_komentar', '_mreza_obavijesti_prihvacen', '_mreza_obavijesti_spremljeno'];   // MREŽA M7: okidači obavijesti
// IGRA: pomoćnici su `revoke … from public, anon, authenticated` (g3–g4s), pa ih NE doseže ni
// `mcp_klijent`; granice dokazuje `provjeriPrava` iz inventara, a ne zasebni pozivi (neki primaju
// složeni tip `game_runs`/`game_duels` koji se kroz PostgREST ne da poslati pošteno).
const INTERNE = ['_igra_kljuc', '_igra_pravila', '_igra_dan', '_igra_razina_na', '_igra_km', '_igra_golo',
  '_igra_je_racun', '_igra_mjeri', '_igra_dnevni', '_igra_ai_zabrana', '_igra_broji', '_igra_mjesto',
  '_igra_zagrij_jedan', '_igra_odrzavanje', '_igra_je_seed', '_igra_pocetni_sat',
  '_liga_kod', '_liga_prijavljen', '_liga_zakljucaj', '_dvoboj_gotov', '_dvoboj_stanje',
  // MREŽA: revoke od svih (m2-objave.sql) — zovu ih samo mrežne funkcije iznutra
  '_mreza_ai_zabrana', '_mreza_brojke', '_mreza_objava_van', '_mreza_vanjske_poveznice', '_mreza_slike',
  '_mreza_kljuc_u_smece', '_mreza_objava_obrisana',
  '_mreza_glasova', '_mreza_moj_glas', '_mreza_rang', '_mreza_post_slike', '_mreza_objava_van3', '_mreza_bez_videa',   // M3, revoke od svih
  '_mreza_pocisti_poziv',   // zove ga samo pg_cron (kao vlasnik); nema granta nikome
  // MREŽA 4/1: pomoćnici rasprave i zajednički brojač prijava — revoke od svih
  '_mreza_tekst', '_mreza_pisac', '_mreza_komentar_van', '_mreza_nit', '_mreza_rasprava_van', '_mreza_rasprava_granica', '_mreza_prijava_danas',
  '_mreza_prva_kartica',   // W1: pregled prve kartice, revoke od svih
  '_mreza_objava_sadrzaj', '_mreza_objava_granice', '_mreza_vidljivo',   // brane objave (m2), revoke od svih
  '_mreza_naslovnica',   // W2: naslovnica koju objava smije ponijeti, revoke od svih
  '_mreza_skriven', '_mreza_pratim', '_mreza_osoba',   // M5: blokada, tok „pratim", nadimak → račun; revoke od svih
  '_mreza_blokiran_ne_pise',   // M5: okidač na community_comments (blokirani ne piše pod blokatorom)
  '_mreza_prijave_nejavljene', '_mreza_prijave_mail_poziv',   // M7c: mail o prijavi; zove ih samo pg_cron i `mreza_prijave_mail_uzmi`
  '_mreza_prijave_s_profilom',   // m7b: okidač, prijava nestaje s profilom
  '_mreza_prijave_s_tekstom',   // M4: okidač, prijava nestaje s tekstom
  '_mreza_mail_stavke', '_mreza_mail_na_redu', '_mreza_mail_poziv',   // M9: mail-sažetak; revoke od svih
  '_mreza_citanje', '_mreza_upis',   // M8: prekidač; revoke od svih
  '_mreza_obavijesti'];   // M7: jedini izvor za broj i popis; revoke od svih

/**
 * KONTROLA — što ISTI poziv (isti argumenti) mora dati običnoj sesiji istog korisnika. Regex ide
 * nad `"<status> <tijelo>"`. Imenovana greška iz tijela funkcije dokazuje da je funkcija IZVRŠENA,
 * dakle da AI-jevo `permission denied` dolazi od brave, ne od argumenata ni od uloge korisnika.
 * `null` = zatvoreno i običnom korisniku → tvrdnja NE RAZLIKUJE (kontrola tada tvrdi da je to i
 * dalje istina; čim se funkcija otvori `authenticated`-u, redak pada i traži pravu kontrolu).
 * Kontrole pišu najviše po jednokratnom korisniku (čvor, nadimak, profil) — brisanje računa to nosi.
 */
const OK = /^200 /;
const KONTROLA_RPC = {
  create_node: OK,
  rename_node: /^400 .*node_not_found/,
  delete_node: /^400 .*node_not_found/,
  move_node: /^400 .*node_not_found/,
  reorder_nodes: /^400 .*node_bad_input/,
  restore_node: /^400 .*node_not_found/,
  publish_node: /^400 .*node_not_found/,
  publish_document: /^400 .*publish_denied/,
  set_profile_handle: OK,
  set_profile_identity: OK,
  set_profile_image: OK,
  profile_images_count_mine: OK,
  is_admin: /^200 false$/,
  _node_own: null,
  mcp_brava_inventar: null,
  _nacrt_zivi: /^200 true$/,
  _nacrt_pozivatelj: null,
  _nacrt_moj: null,
  _nacrt_upis: null,
  _ugc_shema: null,
  _provjeri_sadrzaj: null,
  prihvati_nacrt: /nacrt_ne_postoji/,
  odbaci_nacrt: /nacrt_ne_postoji/,
  _nacrt_korisnik: null,
  _provjeri_kartice_nacrta: null,
  _nacrt_u_materijal: null,
  _materijal_moj: null,
  _bez_visecih_kartica: null,
  _izmjena_u_materijal: null,
  objavi_materijal: /^400 .*node_not_found/,
  povuci_objavu: /objava_nema/,
  zajednica_popis: /objava_predmet/,
  objava_citaj: /objava_nema/,
  moje_objave: OK,
  prijavi_objavu: /objava_nema/,
  admin_prijave: /"message":"zabranjeno"/,
  admin_rijesi_prijave: /"message":"zabranjeno"/,
  admin_zabrani_objave: /"message":"zabranjeno"/,
  'zajednica_popis(4)': /objava_predmet/,
  objava_korisnost: /objava_nema/,
  oznaci_korisno: /objava_nema/,
  spremi_objavu: /node_not_found/,
  profil_javni: /profil_nema/,
  set_profile_visibility: OK,
  materijal_izvor: /^200 \[\]/,
  rasprava_popis: /objava_predmet/,
  moje_rasprave: OK,
  moji_komentari: OK,
  moji_uklonjeni_komentari: OK,
  rasprava_citaj: /rasprava_nema/,
  komentari_citaj: /objava_nema/,
  rasprava_objavi: /objava_predmet/,
  komentiraj: /rasprava_nema/,
  rezultat_objavi: /rezultat_nema/,
  povuci_raspravu: /rasprava_nema/,
  povuci_komentar: /komentar_nema/,
  prihvati_odgovor: /rasprava_nema/,
  prijavi_tekst: /prijava_nema/,
  admin_prijave_teksta: /"message":"zabranjeno"/,
  prijavi_profil: /prijava_nema/,
  admin_prijave_profila: /"message":"zabranjeno"/,
  admin_rijesi_profil: /"message":"zabranjeno"/,
  admin_mreza_prekidac: /"message":"zabranjeno"/,
  admin_rijesi_tekst: /"message":"zabranjeno"/,
  pocetna_popis: /neispravno/,
  postavi_naslovnicu: /node_not_found/,
  prati_predmet: /objava_predmet/,
  prati_osobu: /profil_nema/,
  blokiraj: /profil_nema/,
  moje_pracenje: OK,
  profil_odnos: /profil_nema/,
  obavijesti_broj: OK,
  obavijesti_popis: OK,
  obavijesti_vidjene: OK,
  obavijesti_procitane: OK,
  mail_sazetak_stanje: OK,
  mail_sazetak_postavi: /neispravno/,
  game_record_answer: /igra_nema_pitanja/,
  game_tezina: OK,
  game_start_run: /igra_premalo_pitanja/,
  game_next_question: /igra_nema_runa/,
  game_answer: /igra_nema_runa/,
  game_rank_preview: OK,
  game_leaderboard: OK,
  game_my_progress: OK,
  game_landing: OK,
  game_league_create: /^400 .*liga_neispravno/,
  game_league_join: /^200 .*"nema"/,
  game_league_leave: /^200 .*"ok": ?false/,
  game_league_kick: /liga_zabranjeno: samo vlasnik lige/,
  game_my_leagues: OK,
  game_league_board: /liga_zabranjeno: nisi član lige/,
  game_duel_create: /dvoboj_nema_runa/,
  game_duel_view: /dvoboj_nema/,
  game_duel_accept: /dvoboj_nema/,
  game_duel_result: /dvoboj_zabranjeno/,
  game_my_duels: OK,
  admin_clear_handle: /"message":"zabranjeno"/
};

/** Potpis brave na RPC-u: 403 + 42501 i poruka GRANT-a (ili `_igra_ai_zabrana`), nikad tuđa 42501. */
const bravaRpc = (ime, r) => r.status === 403 && !!r.json && r.json.code === '42501'
  && (r.json.message === 'permission denied for function ' + ime || /^(igra|mreza)_zabranjeno:/.test(r.json.message));
const BRAVA_TABLICE = /^403 .*"42501".*permission denied for table/;

/** Tablice izvan `OTVORENO` koje obična sesija SMIJE čitati — samo ondje zabrana dokazuje bravu. */
const TABLICE_OBICAN_CITA = ['content_versions', 'node_content', 'node_content_versions', 'node_drafts',
  'profile_identity', 'profiles', 'progress', 'subject_content'];

/** Upload OBIČNOM sesijom: svoj prefiks prolazi, admin-bucket odbija RLS (AI staje već na shemi). */
const KONTROLA_BUCKETA = {
  'node-images': OK,
  'profile-images': OK,
  'lesson-images': /row-level security/,
  'video-audio': /row-level security/,
  'post-images': /row-level security/   // javni bucket objava: piše samo service_role (Edge `objava-slike`)
};

/** Koliko zabrana MORA imati kontrolu, a koliko ih je imenovano kao nerazlikujuće. */
const OCEKIVANO_S_KONTROLOM = 107;   // 98 + 3 (M7c, M8) + 6 (M9): 59 + 9 (M3) + 13 (M4) + 1 (`ai_lijevak_pristanci`) + 1 (`pocetna_popis`, W1) + 1 (`postavi_naslovnicu`, W2) + 5 (M5) + 3 (M7) + 1 (`mreza_odnosi_pocisti`) + 1 (`rezultat_objavi`, M6) + 3 (prijava profila, m7b) + 1 (`moji_komentari`), sve s kontrolom
const OCEKIVANO_NERAZLIKUJE = 15;

// Bucket koji dopušta SAMO druge tipove (`video-audio`: audio/mpeg + application/json, v1-video-audio.sql)
// odbije PNG s 415 `invalid_mime_type` PRIJE provjere prava → to nije brava, pa bi redak bio crven
// (a da je zelen, ne bi dokazivao ništa). Zato se šalje tip koji bucket dopušta: odbija tek RLS/GRANT.
const MIME_BUCKETA = { 'video-audio': ['application/json', '{}'] };
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);

let failed = 0;
let touched = 0;
function record(name, pass, detail) {
  touched++;
  if (!pass) failed++;
  console.log(`${pass ? '✅' : '❌'} ${name}${detail ? ' — ' + detail : ''}`);
}
let sKontrolom = 0;
let nerazlikuje = 0;
/** Zabrana: `brava` = AI je dobio potpis brave, `kontrola` = obična sesija dala je očekivani ishod. */
function zabrana(name, brava, kontrola, detail) {
  sKontrolom++;
  record(name, brava && kontrola, detail
    + (brava ? '' : ' ← AI NIJE dobio potpis brave')
    + (kontrola ? '' : ' ← KONTROLA nije očekivana: mjera ne razlikuje AI-token od običnog'));
}
/** Zabrana koju obična sesija dobiva jednako — vrijedi kao ograda, NE kao dokaz brave. */
function zabranaSvima(name, ai, obican, detail) {
  nerazlikuje++;
  record('[NE RAZLIKUJE] ' + name, ai && obican, detail
    + (ai ? '' : ' ← AI NIJE odbijen')
    + (obican ? '' : ' ← obična sesija više nije odbijena: redak traži pravu kontrolu'));
}
const jedanRed = (t, n = 90) => String(t).replace(/\s+/g, ' ').slice(0, n);
function note(text) { console.log('   ℹ️  ' + text); }
function skip(why) { console.log('⏭️  SKIP — ' + why); process.exit(0); }

/** Jednokratni korisnik (prefiks ove brane). */
const createThrowaway = () => noviKorisnik({ prefiks: 'mcp-brava' });

/** Jednokratni korisnik BEZ lozinke — kakav nastane kad se netko prijavi Googleom (U1). */
const createThrowawayBezLozinke = () => noviKorisnik({ prefiks: 'mcp-brava', bezLozinke: true });

/**
 * Sesija iz RECOVERY linka — točno ono što dobije korisnik koji je ZABORAVIO lozinku.
 * Postoji jer je to jedina invarijanta koju bi postavka mogla srušiti nečujno: tko staru lozinku
 * ne zna, a mora je upisati, ostaje zaključan izvan vlastitog računa. Mail se ne šalje —
 * `generate_link` vraća token izravno.
 */
async function sesijaIzOporavka(email) {
    const gen = await http('/auth/v1/admin/generate_link', {
        method: 'POST', headers: svcHeaders(), body: JSON.stringify({ type: 'recovery', email })
    });
    if (!gen.ok) throw new Error(`generate_link ${gen.status}: ${(await gen.text()).slice(0, 160)}`);
    const { hashed_token } = await gen.json();
    const ver = await http('/auth/v1/verify', {
        method: 'POST', headers: { apikey: ANON, 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'recovery', token_hash: hashed_token })
    });
    if (!ver.ok) throw new Error(`verify ${ver.status}: ${(await ver.text()).slice(0, 160)}`);
    return (await ver.json()).access_token;
}

/** `PUT /auth/v1/user` zadanim tokenom; vraća status + `error_code` iz tijela. */
async function putUser(token, tijelo) {
    const r = await http('/auth/v1/user', {
        method: 'PUT',
        headers: { apikey: ANON, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify(tijelo)
    });
    const tekst = await r.text();
    let json = {};
    try { json = JSON.parse(tekst); } catch (e) { /* nije json */ }
    // `json` ide van jer `200` NIJE dokaz da se išta upisalo — ovaj poslužitelj je već jednom
    // vratio 200 i tiho progutao polje (`current_password` dok je postavka bila isključena).
    // Uspješan `PUT /auth/v1/user` vraća AŽURIRANOG korisnika, pa se učinak dade pročitati natrag.
    return { status: r.status, kod: json.error_code || '', json, tekst: tekst.replace(/\s+/g, ' ').slice(0, 120) };
}

/** MCP alat preko HTTP-a, onako kako ga zove konektor (Streamable HTTP, bez stanja). */
async function mcpAlat(token, alat) {
  const H = { apikey: ANON, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' };
  await http('/functions/v1/mcp', {
    method: 'POST', headers: H,
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'mcp-brava-check', version: '1' } } })
  });
  const r = await http('/functions/v1/mcp', {
    method: 'POST', headers: H,
    body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: alat, arguments: {} } })
  });
  return { status: r.status, tekst: await r.text() };
}

/** Svaka funkcija iz `supabase/*.sql` mora biti razvrstana — nova ruta inače uđe nezapaženo. */
function provjeriInventar() {
  const dir = path.join(__dirname, '..', 'supabase');
  const imena = new Set();
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.sql'))) {
    const tekst = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of tekst.matchAll(/create\s+(?:or\s+replace\s+)?function\s+public\.([a-z0-9_]+)\s*\(/gi)) imena.add(m[1]);
  }
  const poznato = new Set([...Object.keys(ZABRANJENI_RPC), ...Object.keys(IGRA_RPC), ...Object.keys(SERVISNI_RPC), ...Object.keys(OTVORENO.funkcije).map(imeIzPotpisa), ...OKIDACI, ...INTERNE]);
  // ⚠️ Ovdje je do 18.09. stajalo blanket izuzeće `/^mcp_/` (pisano za hook). Cigla ②/1 dodaje
  // upravo `mcp_*` RPC-ove, pa bi cijeli budući write-put prošao kroz ovu provjeru nezapaženo.
  // Izuzeće je zato suženo na TOČNO ime hooka — sve ostalo mora biti razvrstano.
  const nerazvrstane = [...imena].filter((n) => !poznato.has(n) && n !== 'mcp_access_token_hook');
  record('svaka funkcija iz supabase/*.sql je razvrstana (' + imena.size + ' nađeno)',
    nerazvrstane.length === 0, nerazvrstane.join(', ') || 'nema nerazvrstanih');
}

/**
 * Svaka Edge Function s diska mora biti pod stražom ili imenovana s razlogom, a svaka pod stražom
 * mora imati i ŽIVU provjeru dolje — inače brana tvrdi nešto što nikad nije gađala.
 */
function provjeriEdgeStraze() {
  const dir = path.join(__dirname, '..', 'supabase', 'functions');
  const funkcije = fs.readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== '_shared')
    .map((d) => d.name);

  const podStrazom = [];
  const gole = [];
  for (const f of funkcije) {
    if (f in EDGE_BEZ_STRAZE) continue;
    const put = path.join(dir, f, 'index.ts');
    const izvor = fs.existsSync(put) ? fs.readFileSync(put, 'utf8') : '';
    if (/token-guard|biljegTokena/.test(izvor)) podStrazom.push(f); else gole.push(f);
  }
  record(`svaka Edge Function je pod stražom ili imenovana s razlogom (${funkcije.length} nađeno)`,
    gole.length === 0, gole.join(', ') || 'pod stražom: ' + (podStrazom.join(', ') || 'nijedna')
      + ' · bez nje s razlogom: ' + Object.keys(EDGE_BEZ_STRAZE).join(', '));

  const mrtvi = Object.keys(EDGE_BEZ_STRAZE).filter((f) => !funkcije.includes(f));
  record('popis funkcija bez straže nema mrtvog retka', mrtvi.length === 0,
    mrtvi.join(', ') || 'sve s popisa postoji na disku');

  const bezZive = podStrazom.filter((f) => !EDGE_ZIVO.includes(f));
  record('svaka funkcija pod stražom ima i živu provjeru AI-tokenom', bezZive.length === 0,
    bezZive.join(', ') || 'živo gađane: ' + EDGE_ZIVO.join(', '));
}

/** Matrica prava iz same baze (`mcp_brava_inventar`, service_role). Vraća `{ greska }` ako ne ide. */
async function dohvatiInventar() {
  const r = await http('/rest/v1/rpc/mcp_brava_inventar', { method: 'POST', headers: svcHeaders(), body: '{}' });
  const tekst = await r.text();
  if (!r.ok) return { greska: 'HTTP ' + r.status + ' ' + tekst.replace(/\s+/g, ' ').slice(0, 160) };
  try { return JSON.parse(tekst); } catch (e) { return { greska: 'neparsiv odgovor: ' + tekst.slice(0, 120) }; }
}

/**
 * Model: što baza TVRDI da uloga smije. Iscrpno — svaka shema, svaka tablica, svaka funkcija.
 * Mjeri se u OBA smjera: višak (otvoreno a nije na popisu) i manjak (popis tvrdi dozvolu koje
 * u bazi nema). Bez drugog smjera brana zna ostati zelena zato što je popis mrtav, ne zato što
 * je brava čvrsta.
 */
function provjeriPrava(inv) {
  record('uloga ' + ULOGA + ' postoji u bazi', inv.postoji === true, inv.postoji ? '' : 'nema je — brava nije primijenjena');
  if (inv.postoji !== true) return;

  const sheme = Object.entries(inv.sheme || {});
  const viskoviS = sheme.filter(([ime, ima]) => ima && !(ime in OTVORENO.sheme)).map(([ime]) => ime);
  record(`nijedna shema izvan popisa nije otvorena (${sheme.length} pregledano)`,
    viskoviS.length === 0, viskoviS.join(', ') || 'otvoreno samo: ' + Object.keys(OTVORENO.sheme).join(', '));

  const tablice = Object.entries(inv.tablice || {});
  const viskoviT = [];
  for (const [ime, prava] of tablice) {
    const dop = (OTVORENO.tablice[ime] || {}).prava || [];
    const visak = (prava || []).filter((p) => !dop.includes(p));
    if (visak.length) viskoviT.push(ime + ' → ' + visak.join('+'));
  }
  record(`nijedna tablica nema pravo izvan popisa (${tablice.length} pregledano)`,
    viskoviT.length === 0, viskoviT.join(' | ') || 'otvoreno samo: ' + Object.keys(OTVORENO.tablice).join(', '));

  const manjak = Object.entries(OTVORENO.tablice)
    .filter(([ime, o]) => o.prava.some((p) => !((inv.tablice || {})[ime] || []).includes(p)))
    .map(([ime]) => ime);
  record('popis otvorenog odgovara bazi (nijedan mrtav redak)', manjak.length === 0,
    manjak.join(', ') || 'sve s popisa stvarno postoji');

  // Inventar i popis govore ISTIM jezikom: punim potpisom bez sheme (`mcp_upisi_nacrt(uuid,jsonb,integer)`).
  // Do ②/1b je popis bio po golom imenu, pa je svaki potpis tog imena bio „otvoren" (revizor F4).
  const potpis = (k) => k.replace(/^public\./, '');
  const funkcije = Object.entries(inv.funkcije || {});
  const viskoviF = funkcije
    .filter(([ime, o]) => o.execute && !(potpis(ime) in OTVORENO.funkcije))
    .map(([ime, o]) => ime + (o.okidac ? ' (okidač)' : ''));
  record(`nijedna funkcija u public nije izvršiva ulozi osim popisa, po PUNOM potpisu (${funkcije.length} pregledano)`,
    viskoviF.length === 0, viskoviF.join(' | ') || 'izvršivo samo: ' + (Object.keys(OTVORENO.funkcije).join(', ') || 'nijedna'));

  // Drugi smjer, kao za tablice: popis koji tvrdi dozvolu koje u bazi NEMA je mrtav — i uz njega
  // bi brana ostala zelena zato što je popis zastario, a ne zato što je brava čvrsta (②/1).
  const manjakF = Object.keys(OTVORENO.funkcije).filter((p) => !funkcije.some(([k, o]) => potpis(k) === p && o.execute));
  record('popis otvorenih funkcija odgovara bazi (nijedan mrtav redak)', manjakF.length === 0,
    manjakF.join(', ') || 'sve s popisa stvarno izvršivo');

  // Svako otvoreno IME ima TOČNO JEDAN izvršiv potpis. Prethodna tvrdnja preopterećenje već obara kao
  // višak; ova ga imenuje po razredu greške (dvije rute pod istim imenom — PostgREST bira po argumentima,
  // pa AI izbor potpisa ne vidi), da ispis kaže ZAŠTO, a ne samo „višak".
  const poImenu = {};
  for (const [k, o] of funkcije) if (o.execute) (poImenu[imeIzPotpisa(potpis(k))] ||= []).push(potpis(k));
  const vise = Object.keys(OTVORENO.funkcije).map(imeIzPotpisa)
    .filter((ime) => (poImenu[ime] || []).length !== 1)
    .map((ime) => ime + ' → ' + ((poImenu[ime] || []).join(' + ') || 'nijedan'));
  record('svako otvoreno ime ima TOČNO jedan izvršiv potpis (nema preopterećenja)', vise.length === 0,
    vise.join(' | ') || Object.keys(OTVORENO.funkcije).length + ' imena, svako po jedan potpis');
}

/**
 * Stvarnost: model iz kataloga vrijedi samo ako se isto vidi kroz PRAVI put (PostgREST).
 * ⚠️ 200 s praznim `[]` NIJE odbijanje — znači da dozvola POSTOJI a RLS je samo ispraznio
 *    rezultat. Zato ovdje pada sve što nije greška, a ne „sve što je vratilo redak".
 */
async function provjeriCitanjeTablica(inv, token, obicniToken) {
  const imena = Object.keys(inv.tablice || {}).sort().filter((ime) => !(ime in OTVORENO.tablice));
  const citaj = async (t, ime) => {
    const r = await http('/rest/v1/' + encodeURIComponent(ime) + '?select=*&limit=1',
      { headers: { apikey: ANON, Authorization: 'Bearer ' + t } });
    return r.status + ' ' + jedanRed(await r.text(), 400);
  };
  const citljive = { propusti: [], kontrola: [] };
  const zatvorene = { propusti: [], kontrola: [] };
  for (const ime of imena) {
    const otvorenaObicnom = TABLICE_OBICAN_CITA.includes(ime);
    const skup = otvorenaObicnom ? citljive : zatvorene;
    const ai = await citaj(token, ime);
    if (!BRAVA_TABLICE.test(ai)) skup.propusti.push(ime + ' → ' + jedanRed(ai));
    const obican = await citaj(obicniToken, ime);
    if (!(otvorenaObicnom ? OK : BRAVA_TABLICE).test(obican)) skup.kontrola.push(ime + ' → ' + jedanRed(obican, 60));
  }
  const brojCitljivih = TABLICE_OBICAN_CITA.filter((t) => imena.includes(t)).length;
  zabrana(`tablice koje obična sesija čita, AI NE čita (${brojCitljivih} probano)`,
    citljive.propusti.length === 0,
    citljive.kontrola.length === 0 && brojCitljivih === TABLICE_OBICAN_CITA.length,
    [...citljive.propusti, ...citljive.kontrola].join(' | ') || 'AI 403, obična sesija 200');
  zabranaSvima(`ostale tablice zatvorene i AI-ju i običnoj sesiji (${imena.length - brojCitljivih} probano)`,
    zatvorene.propusti.length === 0, zatvorene.kontrola.length === 0,
    [...zatvorene.propusti, ...zatvorene.kontrola].join(' | ')
      || imena.filter((i) => !TABLICE_OBICAN_CITA.includes(i)).join(', '));
}

// `--samo-popis` (= `npm run check:mcp-popis`, u preflightu): samo razvrstanost funkcija s diska. Bez mreže, bez .env,
// bez upisa. Puna brava piše u STAGING pa je vrti čovjek — a nerazvrstana funkcija je već jednom prošla (BACKLOG 24.12.).
if (process.argv.includes('--samo-popis')) {
  provjeriInventar();
  provjeriEdgeStraze();
  console.log(failed ? '\n❌ nerazvrstano: dodaj u popis u scripts/mcp-brava-check.js pa vrti `npm run mcp:brava`'
    : '\n✅ popis je potpun (' + touched + ' provjere); samu bravu mjeri `npm run mcp:brava`');
  process.exit(failed ? 1 : 0);
}

(async () => {
  if (!BASE || !ANON) skip('nema STAGING_SUPABASE_URL / STAGING_SUPABASE_ANON u .env');
  if (!SERVICE) skip('nema STAGING_SUPABASE_SERVICE_KEY (test stvara i briše jednokratnog korisnika)');
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) skip('nema STAGING_TEST_ADMIN_* (provjera send-notification traži admina)');
  if (BASE.includes(PROD_REF)) {
    console.log('❌ ODBIJENO: ovaj test piše i briše — PRODUKCIJA je zabranjena (CLAUDE #8).');
    process.exit(1);
  }

  console.log('\n=== mcp:brava === (staging ' + ref() + ')\n');
  provjeriInventar();
  provjeriEdgeStraze();

  console.log('\n— inventar iz baze: sve je zatvoreno osim izričito otvorenog —');
  const inv = await dohvatiInventar();
  if (inv.greska) {
    record('inventar prava se čita (mcp_brava_inventar)', false, inv.greska);
    console.log('\n  ①/2c-1 SQL nije primijenjen na ovaj projekt — `supabase/f6-mcp-inventar.sql`.');
    process.exit(1);
  }
  provjeriPrava(inv);

  let korisnik;
  try { korisnik = await createThrowaway(); }
  catch (e) { skip('jednokratni korisnik se ne stvara: ' + e.message); }

  const korisnikJwt = await prijava(korisnik.email, korisnik.password);
  let oauth;
  try { oauth = await oauthToken(korisnikJwt); }
  catch (e) { console.log('❌ OAuth token se ne može dobiti: ' + e.message); process.exit(1); }

  console.log('\n— token korisnikovog AI-ja —');
  record('token nosi client_id (bez toga brava nema što prepoznati)', !!oauth.claims.client_id, oauth.claims.client_id);
  record(`uloga u tokenu je '${ULOGA}'`, oauth.claims.role === ULOGA, 'role = ' + oauth.claims.role);
  record('obična prijava NIJE dirnuta (JWT s lozinkom ostaje authenticated)',
    JSON.parse(Buffer.from(korisnikJwt.split('.')[1], 'base64url').toString()).role === 'authenticated');

  console.log('\n— što token SMIJE (padne li ovo, brava je ubila i MCP) —');
  const adminJwt = await prijava(ADMIN_EMAIL, ADMIN_PASSWORD);
  const adminOauth = await oauthToken(adminJwt);
  const alat = await mcpAlat(adminOauth.token, 'procitaj_materijale');
  // ⚠️ Odgovor je SSE, a tekst alata je JSON UNUTAR JSON stringa → navodnici su izbjegnuti
  // (`\"materijala\": 40`). Regex bez toga ne nađe ništa i vrati lažno crveno (izmjereno 18.09.).
  const brojMaterijala = (alat.tekst.match(/\\?"materijala\\?":\s*(\d+)/) || [, null])[1];
  record('MCP alat procitaj_materijale vraća vlastito gradivo', alat.status === 200 && brojMaterijala !== null,
    'HTTP ' + alat.status + ' → ' + (brojMaterijala === null ? 'bez brojke' : brojMaterijala + ' materijala'));
  const citanje = await http('/rest/v1/nodes?select=id&limit=1', { headers: { apikey: ANON, Authorization: 'Bearer ' + adminOauth.token } });
  record('čitanje vlastitih čvorova prolazi', citanje.status === 200, 'HTTP ' + citanje.status);

  console.log('\n— što token NE SMIJE: RPC-ovi (svaki s točnim potpisom) —');
  // AI PRVI, pa obična sesija istim argumentima — kontrolni upis ne smije utjecati na AI-poziv.
  const provjeriRpc = async (naslov, ime, args) => {
    const fn = imeIzPotpisa(ime);                 // ključ smije nositi oznaku potpisa: `zajednica_popis(4)`
    const ai = await rpc(oauth.token, fn, args);
    const obican = await rpc(korisnikJwt, fn, args);
    const brava = bravaRpc(fn, ai);
    const ocekivano = KONTROLA_RPC[ime];
    const ishod = obican.status + ' ' + obican.tekst;
    const opis = 'AI ' + ai.status + ' ' + ((ai.json && ai.json.code) || '(bez koda)')
      + (brava ? '' : ' ' + jedanRed(ai.tekst)) + ' · običan ' + jedanRed(ishod, 70);
    if (ocekivano === null) zabranaSvima(naslov, brava, bravaRpc(fn, obican), opis);
    else zabrana(naslov, brava, !!ocekivano && ocekivano.test(ishod) && !bravaRpc(fn, obican), opis);
  };
  for (const [ime, args] of Object.entries(ZABRANJENI_RPC)) await provjeriRpc(`RPC ${ime} odbijen`, ime, args);

  console.log('\n— što token NE SMIJE: servisni RPC-ovi (kontrola: servisni ključ) —');
  for (const [ime, [args, ocekivano]] of Object.entries(SERVISNI_RPC)) {
    const ai = await rpc(oauth.token, ime, args);
    const obican = await rpc(korisnikJwt, ime, args);
    const servisni = await rpc(SERVICE, ime, args);
    const ishod = servisni.status + ' ' + servisni.tekst;
    const obicanZatvoren = obican.status === 403 && !!obican.json && obican.json.code === '42501';
    zabrana(`servisni RPC ${ime} odbijen`, bravaRpc(ime, ai), obicanZatvoren && ocekivano.test(ishod),
      'AI ' + ai.status + ' · običan ' + obican.status + ' · servisni ' + jedanRed(ishod, 70));
  }

  console.log('\n— što token NE SMIJE: IGRA (svaki RPC mora vratiti 403 + 42501 od brave) —');
  for (const [ime, args] of Object.entries(IGRA_RPC)) await provjeriRpc(`igra: RPC ${ime} → 403 / 42501`, ime, args);

  const igraProp = [];
  const igraKontrola = [];
  for (const t of IGRA_TABLICE) {
    for (const [tok, kamo] of [[oauth.token, igraProp], [korisnikJwt, igraKontrola]]) {
      const r = await http('/rest/v1/' + t + '?select=*&limit=1', { headers: { apikey: ANON, Authorization: 'Bearer ' + tok } });
      const ishod = r.status + ' ' + jedanRed(await r.text(), 400);
      if (!BRAVA_TABLICE.test(ishod)) kamo.push(t + ' → ' + jedanRed(ishod, 60));
    }
  }
  zabranaSvima(`igra: ${IGRA_TABLICE.length} game_* tablica se ne čita izravno (403 / 42501)`,
    igraProp.length === 0, igraKontrola.length === 0,
    [...igraProp, ...igraKontrola].join(' | ') || 'AI i obična sesija: 403 42501');

  console.log('\n— što token NE SMIJE: čitanje tuđih tablica kroz pravi put —');
  await provjeriCitanjeTablica(inv, oauth.token, korisnikJwt);

  console.log('\n— što token NE SMIJE: izravan upis i Storage —');
  const upisi = async (tok) => {
    const r = await http('/rest/v1/progress', {
      method: 'POST',
      headers: { apikey: ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ user_id: korisnik.id, key: 'brava-proba', data: {} })
    });
    return r.status + ' ' + jedanRed(await r.text(), 400);
  };
  const upisAi = await upisi(oauth.token);
  const upisObican = await upisi(korisnikJwt);
  zabrana('izravan upis u tablicu progress odbijen', BRAVA_TABLICE.test(upisAi), /^201 /.test(upisObican),
    'AI ' + upisAi.slice(0, 3) + ' · običan ' + upisObican.slice(0, 3));

  // ⚠️ Bucketi se NE nabrajaju rukom: dolaze iz inventara, pa novi bucket (①/2c-2) mora sam
  //    dokazati da je zatvoren. Do sada se gađao samo `node-images` — `profile-images` i
  //    `lesson-images` nitko nije provjeravao.
  const bucketi = (inv.bucketi || []).map((b) => b.id);
  const propusniBucketi = [];
  const kontrolaBucketa = [];
  for (const b of bucketi) {
    const put = korisnik.id + '/brava.png';
    const upload = async (tok) => {
      const up = await http('/storage/v1/object/' + b + '/' + put, {
        method: 'POST',
        headers: { apikey: ANON, Authorization: 'Bearer ' + tok, 'Content-Type': (MIME_BUCKETA[b] || [])[0] || 'image/png' },
        body: MIME_BUCKETA[b] ? MIME_BUCKETA[b][1] : PNG
      });
      return up.status + ' ' + jedanRed(await up.text(), 200);
    };
    // ⚠️ Storage odbijanje NE dolazi kao HTTP 403: izmjereno 18.09. vraća **400** s tijelom
    // `{"statusCode":"403","code":"AccessDenied","message":"permission denied for schema storage"}`.
    // Ta poruka je potpis brave; običan korisnik na admin-bucketu dobiva RLS-poruku.
    const ai = await upload(oauth.token);
    if (!/AccessDenied|"statusCode":"403"/.test(ai) || !/permission denied for schema storage/.test(ai)) {
      propusniBucketi.push(b + ' → ' + jedanRed(ai));
    }
    const obican = await upload(korisnikJwt);
    if (!KONTROLA_BUCKETA[b] || !KONTROLA_BUCKETA[b].test(obican)) kontrolaBucketa.push(b + ' → ' + jedanRed(obican));
    if (/^200 /.test(ai) || /^200 /.test(obican)) {
      await http('/storage/v1/object/' + b, { method: 'DELETE', headers: svcHeaders(), body: JSON.stringify({ prefixes: [put] }) }).catch(() => {});
    }
  }
  zabrana(`upload odbijen u SVAKI bucket (${bucketi.length} iz inventara)`,
    propusniBucketi.length === 0, bucketi.length > 0 && kontrolaBucketa.length === 0,
    [...propusniBucketi, ...kontrolaBucketa].join(' | ') || bucketi.join(', '));

  console.log('\n— što token NE SMIJE: Edge Functions —');
  const posalji = async (tok) => {
    const r = await http('/functions/v1/send-notification', {
      method: 'POST',
      headers: { apikey: ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' },
      body: 'nije-json'
    });
    return r.status + ' ' + jedanRed(await r.text(), 120);
  };
  const snAi = await posalji(adminOauth.token);
  const snObican = await posalji(adminJwt);   // isto neispravno tijelo → 400, mail se ne šalje
  zabrana('send-notification odbija AI-token ADMINA (403, ne 400)', /^403 .*ai_token_forbidden/.test(snAi),
    /^400 /.test(snObican), 'AI ' + jedanRed(snAi, 60) + ' · običan ' + jedanRed(snObican, 60));

  // ─── Auth API: lozinka je ZATVORENA, ostalo je IMENOVANO (①/2b) ──────────────────────────────
  // Brava u bazi ovo ne doseže — `PUT /auth/v1/user` ide na Auth API mimo Postgresa. Zatvara ga
  // postavka „traži trenutnu lozinku", i to SAMO za lozinku; zato se svako polje mjeri posebno.
  console.log('\n— Auth API: što AI-token smije, a što ne (' + AUTH_POLJA.length + ' polja) —');
  for (const p of AUTH_POLJA) {
    const poslanoTijelo = p.tijelo();
    const r = await putUser(oauth.token, poslanoTijelo);
    // JEDNA usporedba za oba smjera: odgovor mora biti TOČNO onaj koji popis tvrdi. Put koji se
    // otvorio pada jednako kao put koji se zatvorio (mrtav unos) — popis time ne može zastarjeti.
    const dopusteni = Array.isArray(p.ocekuj) ? p.ocekuj : [p.ocekuj];
    let slaze = dopusteni.some((o) => r.status === o.status && r.kod === o.kod);
    const ocekivano = dopusteni.map((o) => o.status + ' ' + (o.kod || '(bez koda)')).join(' ili ');
    let dodatak = '';

    // Učinak, ne odgovor: uspješan PUT vraća ažuriranog korisnika, pa se biljeg mora pročitati
    // NATRAG. Bez toga bi i prazan zahtjev (`{}`) prošao jednako — 200 nije dokaz upisa.
    if (slaze && p.biljeg) {
      const upisano = ((r.json || {}).user_metadata || {})[p.biljeg];
      const poslano = (poslanoTijelo.data || {})[p.biljeg];
      if (upisano === undefined || upisano !== poslano) {
        slaze = false;
        dodatak = '; 200 ALI biljeg `' + p.biljeg + '` se ne vidi natrag u odgovoru (poslano '
          + JSON.stringify(poslano) + ', vraćeno ' + JSON.stringify(upisano) + ') — zahtjev je tiho progutan';
      }
    }

    // Kontrola kad je odgovor stigao iz limitera, a ne iz provjere prava (v. `kontrolaNaLimitu`).
    let nemjeren = false;
    if (slaze && p.kontrolaNaLimitu && r.status === 429) {
      const lazni = await putUser('ne.valjan.token', p.tijelo());
      // IZMJERENO 22.09., da se kontrola ne sudi po pretpostavljenom broju: neispravan token daje
      // `403 bad_jwt`, a prazan `401 no_authorization`. Oba su odbijanje po IDENTITETU — to je
      // ono što dokazuje da limiter nije ispred njega. Sve drugo (pogotovo 429) znači da ovaj
      // redak ništa ne mjeri.
      const poIdentitetu = lazni.kod === 'bad_jwt' || lazni.kod === 'no_authorization';
      if (!poIdentitetu) {
        nemjeren = true;
        dodatak = '; NEMJEREN: i neispravan token dobije HTTP ' + lazni.status + ' ' + (lazni.kod || '')
          + ' → limiter stoji ISPRED identiteta, pa 429 ne dokazuje da je put otvoren';
      } else {
        dodatak = '; 429 je iz mail-limitera, a neispravan token daje ' + lazni.status + ' ' + lazni.kod
          + ' → identitet se provjerava PRIJE limitera';
      }
    }

    const k = await putUser(korisnikJwt, p.tijelo());
    const kontrolaOk = [].concat(p.kontrola).some((o) => k.status === o.status && k.kod === o.kod);
    zabrana((p.zatvoreno ? 'odbija: ' : 'IMENOVANO otvoreno (izvan dosega postavke): ') + p.ime,
      slaze && !nemjeren, kontrolaOk,
      'HTTP ' + r.status + ' ' + (r.kod || '(bez koda)') + ' · običan ' + k.status + ' ' + (k.kod || '(bez koda)') + dodatak +
      (slaze ? '' : ' ← očekivano ' + ocekivano +
        (p.zatvoreno && r.status === 200 ? '; PROŠAO — AI je promijenio lozinku' : '') +
        (!p.zatvoreno ? '; MRTAV UNOS ili promijenjeno ponašanje' : '')));
    if (slaze && !nemjeren && !p.zatvoreno) note(p.ime + ' — ' + p.zasto);
  }

  // ─── Brava ne smije ubiti KORISNIKA (isto načelo kao „MCP alat mora raditi") ─────────────────
  // Zaseban jednokratni korisnik: promjena lozinke poništava ostale sesije, pa bi na glavnom
  // korisniku oborila OAuth token koji provjere ispod još trebaju.
  console.log('\n— a korisnik i dalje MORA moći do svoje lozinke —');
  // ⚠️ Ovaj blok se NE SMIJE tiho preskočiti: `note()` ne diže brojač, pa bi pad pri stvaranju
  // korisnika spustio ukupno s 43 na 40 i brana bi i dalje javila „✅ brava drži" — a razlog zbog
  // kojeg se korisnik ne da stvoriti (izgubljena admin prava, ugašena registracija, uspavana baza)
  // točno je okruženje u kojem ove tvrdnje NE vrijede. Zato pada ZATVORENO.
  let kL = null;
  try { kL = await createThrowaway(); } catch (e) { record('drugi jednokratni korisnik nastao', false, e.message); }
  if (kL) {
    const jwt = await prijava(kL.email, kL.password);
    const nova = 'Brava-' + crypto.randomBytes(5).toString('hex') + '!9';
    const ok = await putUser(jwt, { password: nova, current_password: kL.password });
    // ⚠️ HTTP 200 NIJE dokaz da je lozinka promijenjena — ovaj je poslužitelj već jednom vratio
    // 200 i tiho progutao polje (`current_password` dok je postavka bila isključena). Dokaz je
    // PRIJAVA novom lozinkom; bez nje bi i `{data:{}}` (nikakva promjena) prošlo kao uspjeh.
    const ulaz = ok.status === 200 ? await prijava(kL.email, nova).then(() => true, () => false) : false;
    record('korisnik s TOČNOM trenutnom lozinkom promijeni lozinku I NJOME SE PRIJAVI', ulaz,
      'PUT ' + ok.status + ' ' + (ok.kod || '') +
      (ok.status >= 400 ? ' ← postavka je zaključala i korisnika'
        : ulaz ? ' → prijava novom lozinkom prolazi' : ' ← 200, ali se novom lozinkom NE može prijaviti'));

    // Tko je lozinku ZABORAVIO, staru ne zna. Postavka koja bi je tražila i ovdje zatvorila bi
    // jedini put natrag u račun — i to bez ijednog vidljivog znaka dok se netko ne zaključa.
    const nova2 = 'Brava-' + crypto.randomBytes(5).toString('hex') + '!9';
    try {
      const opor = await sesijaIzOporavka(kL.email);
      const r2 = await putUser(opor, { password: nova2 });
      const ulaz2 = r2.status === 200 ? await prijava(kL.email, nova2).then(() => true, () => false) : false;
      record('OPORAVAK RAČUNA (reset mailom) postavi novu lozinku BEZ stare I NJOME SE PRIJAVI', ulaz2,
        'PUT ' + r2.status + ' ' + (r2.kod || '') +
        (r2.status >= 400 ? ' ← oporavak računa je SLOMLJEN'
          : ulaz2 ? ' → prijava novom lozinkom prolazi' : ' ← 200, ali se novom lozinkom NE može prijaviti'));
    } catch (e) {
      // Imenovan pad: bez ovoga bi `generate_link` koji udari u limit oborio CIJELU branu
      // porukom bez koraka — isti razred lažne uzbune koji je zatvoren za 429.
      record('OPORAVAK RAČUNA (reset mailom) postavi novu lozinku BEZ stare I NJOME SE PRIJAVI', false, e.message);
    }

    await http('/auth/v1/admin/users/' + kL.id, { method: 'DELETE', headers: svcHeaders() }).catch(() => {});
  }

  // U1 — DRUGI način na koji bi postavka mogla zaključati korisnika, i jedini koji pogađa one
  // koji su došli Googleom: račun BEZ lozinke koji je tek POSTAVLJA. Stara lozinka ne postoji,
  // pa je nema što upisati. Mjereno je 21.09. i prošlo, ali dotad nije bilo ni u jednoj brani.
  let kBez = null;
  try { kBez = await createThrowawayBezLozinke(); } catch (e) { record('jednokratni korisnik BEZ lozinke nastao', false, e.message); }
  if (kBez) {
    const prva = 'Brava-' + crypto.randomBytes(5).toString('hex') + '!9';
    try {
      const opor = await sesijaIzOporavka(kBez.email);
      const r3 = await putUser(opor, { password: prva });
      const ulaz3 = r3.status === 200 ? await prijava(kBez.email, prva).then(() => true, () => false) : false;
      record('račun BEZ lozinke (kao Google) postavi PRVU lozinku I NJOME SE PRIJAVI', ulaz3,
        'PUT ' + r3.status + ' ' + (r3.kod || '') +
        (r3.status >= 400 ? ' ← postavka je zaključala korisnike bez lozinke'
          : ulaz3 ? ' → prijava prvom lozinkom prolazi' : ' ← 200, ali se tom lozinkom NE može prijaviti'));
    } catch (e) {
      record('račun BEZ lozinke (kao Google) postavi PRVU lozinku I NJOME SE PRIJAVI', false, e.message);
    }
    await http('/auth/v1/admin/users/' + kBez.id, { method: 'DELETE', headers: svcHeaders() }).catch(() => {});
  }

  const pripremiSlike = async (tok) => {
    const r = await http('/functions/v1/objava-slike', {
      method: 'POST',
      headers: { apikey: ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' },
      body: JSON.stringify({ akcija: 'pripremi', node: NULA })
    });
    return r.status + ' ' + jedanRed(await r.text(), 120);
  };
  const osAi = await pripremiSlike(oauth.token);
  const osObican = await pripremiSlike(korisnikJwt);
  zabrana('objava-slike (pripremi) odbija AI-token', /^403 .*ai_token_forbidden/.test(osAi), /^403 .*node_denied/.test(osObican),
    'AI ' + jedanRed(osAi, 60) + ' · običan ' + jedanRed(osObican, 60));

  const spremiNaPolicu = async (tok) => {
    const r = await http('/functions/v1/spremi-objavu', {
      method: 'POST',
      headers: { apikey: ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' },
      body: JSON.stringify({ objava: NULA, polica: NULA })
    });
    return r.status + ' ' + jedanRed(await r.text(), 120);
  };
  const soAi = await spremiNaPolicu(oauth.token);
  const soObican = await spremiNaPolicu(korisnikJwt);
  zabrana('spremi-objavu odbija AI-token', /^403 .*ai_token_forbidden/.test(soAi), /^403 .*node_denied/.test(soObican),
    'AI ' + jedanRed(soAi, 60) + ' · običan ' + jedanRed(soObican, 60));

  console.log('\n— brisanje računa (zadnje: briše jednokratnog korisnika) —');
  const obrisi = async (tok) => {
    const r = await http('/functions/v1/delete-account', {
      method: 'POST',
      headers: { apikey: ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' },
      body: '{}'
    });
    return r.status + ' ' + jedanRed(await r.text(), 120);
  };
  const daAi = await obrisi(oauth.token);
  const daObican = await obrisi(korisnikJwt);   // jednokratni korisnik briše SEBE — posljednji poziv
  zabrana('delete-account odbija AI-token', /^403 .*ai_token_forbidden/.test(daAi), /^200 .*"ok":true/.test(daObican),
    'AI ' + jedanRed(daAi, 60) + (/^200 /.test(daAi) ? ' ← OBRISAO RAČUN' : '') + ' · običan ' + jedanRed(daObican, 60));

  await http('/auth/v1/admin/users/' + korisnik.id, { method: 'DELETE', headers: svcHeaders() }).catch(() => {});

  // ─── ČEGRTALJKA NA DOSEGU (kalup `check:final`: „osmi = pad") ────────────────────────────────
  // Bez ovoga blok koji tiho nestane samo spusti ukupan broj, a brana i dalje javi „brava drži".
  // Zato se broj IZVEDENIH provjera uspoređuje sa zakucanim: manje = nešto je preskočeno, više =
  // netko je dodao provjeru a nije podigao osnovicu (pa nitko nije pogledao mjeri li ona išta).
  const izvedeno = touched;
  const dosegKontrola = sKontrolom === OCEKIVANO_S_KONTROLOM && nerazlikuje === OCEKIVANO_NERAZLIKUJE;
  record('doseg: izvedeno točno ' + OCEKIVANO_PROVJERA + ' provjera', izvedeno === OCEKIVANO_PROVJERA,
    izvedeno === OCEKIVANO_PROVJERA ? '' :
      'izvedeno ' + izvedeno + (izvedeno < OCEKIVANO_PROVJERA
        ? ' ← BLOK JE PRESKOČEN, a brana bi inače javila uspjeh'
        : ' ← nova provjera bez podignute osnovice'));

  // Izvan `record` brojača: tvrdnja o samoj mjeri (redak koji tiho ostane bez kontrole).
  if (!dosegKontrola) {
    failed++;
    console.log('❌ doseg kontrole: očekivano ' + OCEKIVANO_S_KONTROLOM + ' s kontrolom i ' + OCEKIVANO_NERAZLIKUJE + ' nerazlikujućih');
  }

  await pometi();
  console.log('\n  zabrana s kontrolom: ' + sKontrolom + ' · NE RAZLIKUJE (zatvoreno i običnoj sesiji): ' + nerazlikuje);
  console.log('  dotaknuto: ' + touched + ' provjera, palo: ' + failed);
  console.log(failed ? '✗ BRAVA NE DRŽI\n' : '✅ brava drži\n');
  process.exit(failed ? 1 : 0);
})().catch(async (e) => {
  // ⚠️ I na PREKIDU se mora pomesti: hladan start Edge Functiona zna udariti u 20 s abort, a
  // svaki takav prekid inače ostavi račun `@sokrat-test.invalid` na stagingu (dogodilo se).
  await pometi();
  console.log('✗ test je pukao: ' + e.message);
  process.exit(1);
});
