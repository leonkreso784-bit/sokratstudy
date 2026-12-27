/* ===== Sokrat Study — Cookie consent + Google Analytics (GA4) =====
 * GDPR-friendly: Google Consent Mode v2 defaults to DENIED (set inline in <head>),
 * and Google Analytics (gtag.js) is loaded ONLY after the visitor clicks "Accept".
 * The choice is remembered in localStorage; visitors can change it later via the
 * "Cookie settings" footer link (window.openCookieSettings).
 *
 * ⚙️  SETUP: paste your GA4 Measurement ID below (looks like "G-XXXXXXXXXX").
 *     Until a real ID is set, the banner still works but no analytics is loaded.
 *
 * Ovdje zivi i `window.SokratMetrika` — jedini nas put do GA4 dogadaja (aktivacija i
 * povratak). Stoji BAS ovdje jer CLAUDE.md trazi da se ponasanje GA mijenja samo u ovoj
 * datoteci: gate pristanka i ono sto kroz njega prolazi ne smiju stanovati odvojeno.
 */
(function () {
    'use strict';

    var GA_MEASUREMENT_ID = 'G-ME0V58NJ1Z'; // GA4 Measurement ID for www.sokratstudy.com
    var STORAGE_KEY = 'sokrat-cookie-consent'; // 'granted' | 'denied'

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag;

    // Consent Mode v2 default = DENIED. Do bloka D je ovaj push živio kao inline <script>
    // u <head>-u svake stranice; CSP zabranjuje inline, a redoslijed ostaje ispravan jer
    // gtag.js učitava ISKLJUČIVO ova datoteka (loadGoogleAnalytics), dakle uvijek POSLIJE
    // ovog defaulta.
    window.gtag('consent', 'default', {
        ad_storage: 'denied', ad_user_data: 'denied',
        ad_personalization: 'denied', analytics_storage: 'denied',
        wait_for_update: 500
    });

    var gaLoaded = false;
    function hasRealId() {
        return /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID);
    }

    // Podrucje Skola (#/skola) je za djecu: dijete ispod 16 ne moze dati privolu (GDPR cl. 8), pa ondje nema
    // ni GA ni Sentryja ni bannera, bez obzira na to sto je netko ranije prihvatio na istom pregledniku.
    // Ruter (navigateTo) javlja ulazak i izlazak kroz SokratConsent.uskladiSkolu, jer `pushState` ne okida
    // `hashchange` i adresa se upisuje tek poslije. Dok ruter nije javio nista, vrijedi adresa (hladni start).
    var skolaRuta = null;
    function naSkoli() {
        if (skolaRuta !== null) return skolaRuta;
        if (typeof location === 'undefined') return false;
        // Isto rastavljanje kao parseRoute u ruter.js (dijeli na '/', bez praznih dijelova, decodeURIComponent),
        // da ruter i ova odluka nikad ne vide razlicitu adresu. Svaka adresa ciji je prvi dio "skola" racuna se kao
        // Skola, i kad je ruter odbije (sigurnija strana).
        var h = location.hash || '';
        if (h.indexOf('#/') !== 0) return false;
        var prvi = h.slice(2).split('/').filter(Boolean)[0];
        if (prvi === undefined) return false;
        try { prvi = decodeURIComponent(prvi); } catch (e) { /* ostaje kakav jest */ }
        return prvi === 'skola';
    }

    /** U Skoli: Consent Mode odbijen i GA ugasen, cak i ako je ucitan ranije na istom pregledniku; izvan Skole vraca se izbor posjetitelja. */
    function postaviSkolu(uSkoli) {
        var dopusti = !uSkoli && pristanak;
        window['ga-disable-' + GA_MEASUREMENT_ID] = !dopusti;
        if (typeof window.gtag === 'function' && (uSkoli || pristanak)) {
            var v = dopusti ? 'granted' : 'denied';
            window.gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
        }
        if (window.SokratMonitor) {
            if (dopusti) window.SokratMonitor.enable();
            else window.SokratMonitor.disable();
        }
    }

    function loadGoogleAnalytics() {
        if (gaLoaded || naSkoli()) return;
        gaLoaded = true;
        if (!hasRealId()) {
            // No real Measurement ID yet — consent is recorded, but nothing is loaded.
            console.info('[consent] Analytics consent granted, but no GA4 Measurement ID is configured yet.');
            return;
        }
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
        document.head.appendChild(s);
        window.gtag('js', new Date());
        window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
    }

    function applyConsent(granted) {
        window.gtag('consent', 'update', {
            ad_storage: granted ? 'granted' : 'denied',
            ad_user_data: granted ? 'granted' : 'denied',
            ad_personalization: granted ? 'granted' : 'denied',
            analytics_storage: granted ? 'granted' : 'denied'
        });
        pristanak = !!granted;
        if (granted) loadGoogleAnalytics();
        // Faza 2 (2E): praćenje grešaka (Sentry) slijedi ISTI gate pristanka. No-op ako modul
        // nije učitan (npr. pravne stranice) ili DSN nije konfiguriran.
        if (window.SokratMonitor) {
            if (granted && !naSkoli()) window.SokratMonitor.enable();
            else window.SokratMonitor.disable();
        }
        // Tek SADA brojanje dana: `loadGoogleAnalytics()` je gore vec gurnuo `config` u
        // dataLayer, pa dogadaj stize iza njega — obrnut redoslijed GA4 ne veze uz mjerenje.
        if (granted) zabiljeziDan();
    }

    function saveChoice(value) {
        try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* private mode */ }
    }

    /* ===== MJERENJE AKTIVACIJE I POVRATKA =====
     * Do danas se mjerio SAMO dolazak: `gtag('config')` posalje pregled stranice i time je
     * mjerenje gotovo. Za listopadski val je to premalo — pregled ne razlikuje posjetitelja
     * koji je otvorio stranicu i otisao od onoga koji je poceo uciti, ni njega od onoga koji
     * se sutra vratio. Bez ove dvije brojke val prolazi bez traga.
     *
     * Dvije mjere, obje kroz ISTI gate pristanka kao GA i Sentry:
     *   ① AKTIVACIJA — dogadaj `ucenje`: posjetitelj je otvorio nacin ucenja. Salje ga
     *      `switchSection()` u `js/ucenje.js` — jedino grlo kroz koje se ulazi u SVAKI mod.
     *   ② POVRATAK — dogadaj `povratak`: koji je ovo po redu RAZLICIT dan otkad je posjetitelj
     *      pristao. `dan: 1` je prvi, sve iznad je povratnik.
     *
     * ⚠️ ZASTO SE DANI BROJE TEK NAKON PRISTANKA: brojac razlicitih dana u localStorageu je
     * trag posjetitelja kroz vrijeme, dakle isto sto i kolacic — bez pristanka se NE zapisuje,
     * jednako kao sto se bez njega ne ucitava GA. Cijena je postena i svjesna: tko odbije, u
     * ovoj brojci ne postoji.
     *
     * ⚠️ Isti dan, vise ucitavanja = vise `povratak` dogadaja s ISTIM `dan`. Namjerno: mjeri se
     * koliko KORISNIKA ima koju vrijednost `dan`, ne koliko je dogadaja stiglo.
     */
    var DANI_KEY = 'sokrat-dani';   // { prvi, zadnji, broj } — samo uz pristanak
    var pristanak = false;
    var danPoslan = false;

    function danas() {
        var d = new Date(), m = d.getMonth() + 1, dan = d.getDate();
        return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dan < 10 ? '0' : '') + dan;
    }

    /** Razmak u danima izmedu dva `YYYY-MM-DD`. Racuna se u UTC-u da ljetno racunanje
     *  vremena ne pretvori 24 sata u 23 i ne pojede dan. */
    function razmakDana(od, doDana) {
        var a = String(od || '').split('-'), b = String(doDana || '').split('-');
        if (a.length !== 3 || b.length !== 3) return 0;
        var x = Date.UTC(+a[0], +a[1] - 1, +a[2]), y = Date.UTC(+b[0], +b[1] - 1, +b[2]);
        if (isNaN(x) || isNaN(y)) return 0;
        return Math.round((y - x) / 86400000);
    }

    function citajDane() {
        try {
            var sirovo = localStorage.getItem(DANI_KEY);
            if (!sirovo) return null;
            var z = JSON.parse(sirovo);
            if (!z || typeof z !== 'object' || !z.prvi) return null;
            return { prvi: String(z.prvi), zadnji: String(z.zadnji || z.prvi), broj: Number(z.broj) || 1 };
        } catch (e) { return null; }   // privatni nacin ili pokvaren zapis — broji se kao prvi dan
    }

    function pisiDane(z) {
        try { localStorage.setItem(DANI_KEY, JSON.stringify(z)); } catch (e) { /* private mode */ }
    }

    function zabiljeziDan() {
        if (danPoslan) return;
        danPoslan = true;
        var d = danas();
        var z = citajDane();
        if (!z) z = { prvi: d, zadnji: d, broj: 1 };
        else if (z.zadnji !== d) { z.broj = z.broj + 1; z.zadnji = d; }
        pisiDane(z);
        window.SokratMetrika.dogadaj('povratak', { dan: z.broj, od_prvog: razmakDana(z.prvi, d) });
    }

    /**
     * Dogadaji igre (js/igra.js, samo brojke/kratki kodovi — NIKAD tekst pitanja ni nadimak):
     *   igra_start {predmet, izazov 1|0} · igra_kraj {predmet, izazov, km, pitanja, tocnih, mjesto (stanica), prijavljen 1|0} ·
     *   igra_ponovi_put {predmet} · igra_u_gradivo {predmet, odakle:'napredak'|'kraj', mod:'flashcards'|'quiz' (samo s kraja)} · igra_prijava_s_kraja {predmet}.
     *   Lige i dvoboji (4/6; samo predmet + enum, NIKAD kod lige, id dvoboja ni nadimak):
     *   igra_liga_osnovana {predmet} · igra_liga_ulaz {predmet} · igra_liga_ulaz_neuspjeh {razlog: nema|izbacen|puna|tvoja_granica|ostalo} ·
     *   igra_liga_izlaz {predmet} · igra_liga_izbacen_clan {predmet} · igra_dvoboj_stvoren {predmet} ·
     *   igra_dvoboj_otvoren {predmet, uloga: izazivac|protivnik|nesudionik} · igra_dvoboj_prihvacen {predmet} ·
     *   igra_dvoboj_kraj {predmet, ishod: pobjeda|poraz|nerijeseno}.
     *   igra_podijeli {predmet, izazov 1|0} · igra_podijeli_ishod {predmet, nacin: share|odustao|preuzimanje|greska}.
     *   igra_objavljen_rezultat {predmet} (M6; samo prva objava te igre, NIKAD id objave ni komentar).
     *   Zasto: koliko se igara pokrece/zavrsava, tko ponavlja, tko iz igre ide u gradivo, koliko gostiju klikne prijavu.
     *
     * Spajanje AI-ja (js/connect-ai.js, MREZA 1/2; samo kodovi, nikad tekst/mail/id):
     *   ai_upute_otvorene {odakle: hero|naslovnica|polica|studio|ostalo, prijavljen 1|0, ai?: claude|chatgpt} — prozor otvoren;
     *     prijavljen 0 = vidio je samo vrata za prijavu, a poslije prijave stize jos jedan s 1 ·
     *   ai_adresa_kopirana {ai} · ai_otvoren {ai} (gumb "Otvori Claude/ChatGPT" u prozoru) ·
     *   ai_poruka_kopirana {ai} — gotova poruka za AI (1/7) · ai_materijal_stigao {vrsta: nov|izmjena} — polica ga je najavila.
     *   Odobrenje (`odobrenje.html`) NE ucitava GA — ishod spajanja se mjeri iz baze (`npm run ai:lijevak`).
     *
     * Zajednica predmeta (js/mreza.js, MREZA M2; samo kodovi, nikad naslov/opis/nadimak/id objave):
     *   mreza_zajednica {predmet, prijavljen 1|0} — popis objava otvoren · mreza_objava {predmet, prijavljen} — objava otvorena ·
     *   mreza_uci {predmet, mod: learn|flashcards|quiz|fill} — ulaz u ucenje iz snimke ·
     *   mreza_rasprava {predmet, sto: popis|jedna, prijavljen} — rasprava otvorena.
     *   Cilj „posjet zavrsi ucenjem" (plan/MREZA.md §6) = sesije s `ucenje` {predmet: 'objava'} kroz sesije s ijednim od
     *   mreza_zajednica · mreza_objava · mreza_rasprava.
     *
     * Jedini nas put do GA4 dogadaja. Bez pristanka je TIH — ne salje, ne zapisuje, ne javlja
     * gresku; pozivatelj ne mora znati je li posjetitelj pristao. Vraca je li dogadaj otisao,
     * sto brana i koristi kao dokaz.
     */
    window.SokratMetrika = {
        dogadaj: function (ime, params) {
            if (!pristanak || !ime || naSkoli()) return false;
            window.gtag('event', ime, params || {});
            return true;
        }
    };

    function removeBanner() {
        var el = document.getElementById('cookieBanner');
        if (el && el.parentNode) el.parentNode.removeChild(el);
        pratiNamjestaj(false);
        postavi('--bottom-furniture-h', 0);
        setBottomInset(0);
    }

    /**
     * Objavi koliko DNA ekrana zauzima trajni namjestaj, da plutajuci izbornici znaju
     * gdje im je stvarni rub. Banner je `position:fixed` na dnu sa `z-index: 2147483000`
     * (namjerno iznad svega), pa svaki popup koji se otvori preko njega postaje NEKLIKABILAN
     * — banner presretne pokazivac.
     *
     * ⚠️ Povod je stvaran kvar, ne opreznost: izbornik blokova (`.be-menu`) racunao je
     * okretanje prema `window.innerHeight`, sto je tocno za VIEWPORT, ali ne i za ono sto
     * je u njemu zauzeto. Dok je Studio pocinjao na vrhu ekrana, izbornik je slucajno padao
     * iznad bannera; cim ga je K2b spustio za visinu trake, poceo je padati U njega.
     * *Provjera „stane li u ekran" nije isto sto i „vidi li se".*
     */
    function postavi(token, px) {
        try { document.documentElement.style.setProperty(token, Math.max(0, px) + 'px'); }
        catch (e) { /* bez CSSOM-a (stariji preglednik) — pada na zadanu vrijednost iz CSS-a */ }
    }

    function setBottomInset(px) { postavi('--bottom-inset', px); }

    /**
     * T4 · Visina TRAJNOG DONJEG NAMJESTAJA — svega sto trajno sjedi na dnu ekrana i NIJE
     * ova traka. Danas je to tocno jedna stvar: `.study-mobile-nav`, kojom se na telefonu
     * mijenja nacin ucenja.
     *
     * ⚠️ Povod je izmjeren kvar, ne urednost. Traka je `z-index: 2147483000`, navigacija
     * 9999 — pa je na PRVOM POSJETU traka pokrivala svih sest gumba, i na 320 px nije
     * ostajala nijedna dohvatljiva kontrola bez skrola. **Fiksni element ne vidi drugi
     * fiksni element**: navigacija ne moze odgurnuti traku, a traka ne zna da navigacija
     * postoji. Netko dakle mora izmjeriti i objaviti — isti obrazac kao `--bottom-inset`,
     * samo u suprotnom smjeru.
     *
     * ⚠️ ZASTO SE VISINA MJERI, A NE PISE KAO KONSTANTA: navigacija svoju visinu dobiva iz
     * nekoliko pravila (`min-height` gumba + razmaci + sigurni rub) i **razlikuje se po
     * sirini** — izmjereno 93 px na 320 i 97 px na 393. Svaka konstanta upisana ovdje bila
     * bi drugi izvor iste istine i tocno bi jednom bila kriva.
     *
     * ⚠️ ZASTO SAMO `nav`/`footer`, A NE SVI ELEMENTI: ovo se vrti u pregledniku posjetitelja
     * pri svakoj navigaciji dok je traka otvorena, pa `getComputedStyle` nad tisucama
     * elemenata nije prihvatljiv trosak. Iscrpno skeniranje radi BRANA (`tests/helpers/
     * phone-gate.js`, tvrdnja ⑧), gdje cijena ne postoji — pa novi donji namjestaj koji nije
     * `nav`/`footer` pada na testu, a ne kod korisnika. Izricit izlaz za takav slucaj je
     * `data-bottom-furniture`.
     */
    function visinaDonjegNamjestaja() {
        var vh = window.innerHeight, vw = window.innerWidth, najvise = 0;
        var kandidati = document.querySelectorAll('nav, footer, [data-bottom-furniture]');
        for (var i = 0; i < kandidati.length; i++) {
            var el = kandidati[i];
            if (el.id === 'cookieBanner') continue;
            var cs = window.getComputedStyle(el);
            if (cs.position !== 'fixed' || cs.visibility !== 'visible' || cs.display === 'none') continue;
            var r = el.getBoundingClientRect();
            if (r.width < vw * 0.6) continue;      // odgurnuto ustranu = nije donji namjestaj
            if (r.bottom < vh - 1) continue;       // ne sjedi na dnu
            if (r.height > vh * 0.5) continue;     // to je ljuska stranice, ne namjestaj
            if (r.height > najvise) najvise = r.height;
        }
        return Math.round(najvise);
    }

    /** Premjesti traku iznad donjeg namjestaja i objavi koliko je dna ukupno zauzeto. */
    function osvjeziPodnozje() {
        var banner = document.getElementById('cookieBanner');
        if (!banner) { postavi('--bottom-furniture-h', 0); setBottomInset(0); return; }
        var pod = visinaDonjegNamjestaja();
        postavi('--bottom-furniture-h', pod);
        // Tek sada visina trake: podizanje mijenja `bottom`, ali i `padding-bottom` (sigurni
        // rub se oduzima za ono sto je vec ispod), pa se visina cita NAKON premjestanja.
        setBottomInset(pod + banner.getBoundingClientRect().height);
    }

    /**
     * Namjestaj se pojavljuje i nestaje s NAVIGACIJOM (donja navigacija postoji samo na
     * stranici ucenja), pa se prati promjena klase `.active` na sekcijama. Promatrac zivi
     * SAMO dok traka postoji — dakle do prvog pristanka, i nikad nakon njega.
     */
    var promatrac = null, mjeracVisine = null;
    function pratiNamjestaj(ukljuci) {
        if (!ukljuci) {
            if (promatrac) { promatrac.disconnect(); promatrac = null; }
            if (mjeracVisine) { mjeracVisine.disconnect(); mjeracVisine = null; }
            window.removeEventListener('resize', osvjeziPodnozje);
            window.removeEventListener('orientationchange', osvjeziPodnozje);
            return;
        }
        window.addEventListener('resize', osvjeziPodnozje);
        window.addEventListener('orientationchange', osvjeziPodnozje);

        if (!promatrac && typeof MutationObserver !== 'undefined') {
            promatrac = new MutationObserver(osvjeziPodnozje);
            var sekcije = document.querySelectorAll('section[id$="-page"]');
            for (var i = 0; i < sekcije.length; i++) {
                promatrac.observe(sekcije[i], { attributes: true, attributeFilter: ['class'] });
            }
        }

        // ⚠️ NAVIGACIJA MOZE PROMIJENITI VISINU BEZ IJEDNE PROMJENE KLASE: njezina visina sadrzi
        // `var(--safe-bottom)`, pa raste i pada s rotacijom uredaja. Tada objavljena vrijednost
        // ostane STARA i traka sjedne PREDUBOKO.
        // Izmjereno sondom (objavljeno 63 px umjesto 97 → traka preklapa gornji rub navigacije za
        // 34 px, tocno ondje gdje su ikone). ⚠️ POSTENO: taj konkretan preklop je bio ARTEFAKT
        // REDOSLIJEDA U TESTU — ondje se `--safe-bottom` postavlja NAKON sto se navigacija pojavi,
        // dok se na uredaju `env()` razrijesi pri prvom crtanju. Realan slucaj (rotacija) pokrivaju
        // i `resize`/`orientationchange` nize; ovo je pojas uz naramenice, i tako se i vodi.
        if (!mjeracVisine && typeof ResizeObserver !== 'undefined') {
            mjeracVisine = new ResizeObserver(osvjeziPodnozje);
            var kandidati = document.querySelectorAll('nav, footer, [data-bottom-furniture]');
            for (var j = 0; j < kandidati.length; j++) {
                if (kandidati[j].id === 'cookieBanner') continue;
                // ⚠️ `box: 'border-box'` NIJE kozmetika — bez njega ova provjera NE RADI.
                // Zadani `content-box` ne vidi promjenu razmaka, a visina donje navigacije
                // raste TOCNO razmakom (`padding-bottom: calc(.5rem + var(--safe-bottom))`).
                // Prva izvedba je zato sutjela i preklop od 34 px je ostao. *Promatrac koji
                // gleda krivu kutiju je promatrac koji ne gleda.*
                mjeracVisine.observe(kandidati[j], { box: 'border-box' });
            }
        }
    }

    /**
     * Prijevod s pricuvom. Traka se stvara u `defer`-skripti, dakle NAKON sto je `js/i18n.js`
     * vec izvrsen — pa `window.t` u aplikaciji postoji. Pravne stranice ga nemaju, i zato
     * pricuva nije opreznost nego jedini tekst koji ondje postoji.
     */
    var PRICUVA = {
        'cookie.text': 'We use optional analytics and error-monitoring cookies. They load only if you accept.',
        'cookie.privacy': 'Privacy Policy',
        'cookie.accept': 'Accept',
        'cookie.reject': 'Reject',
        'cookie.label': 'Cookie consent'
    };
    function T(kljuc) {
        var v = (typeof window.t === 'function') ? window.t(kljuc) : null;
        return (v && v !== kljuc) ? v : PRICUVA[kljuc];
    }

    function showBanner() {
        if (naSkoli()) return;   // u Skoli nema bannera ni izbora (dijete ne moze dati privolu)
        if (document.getElementById('cookieBanner')) return;

        var banner = document.createElement('div');
        banner.id = 'cookieBanner';
        banner.className = 'cookie-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-live', 'polite');
        banner.setAttribute('data-i18n-aria', 'cookie.label');
        banner.setAttribute('aria-label', T('cookie.label'));

        // ⚠️ T4 · TRAKA JE DO SADA BILA JEDINA POVRSINA BEZ PRIJEVODA. Tekst je bio zakucan
        // engleski `innerHTML`, pa je posjetitelj s ukljucenim HR-om dobivao ponudu na
        // engleskom — a to je pravni tekst, ne ukras. Sada nosi `data-i18n`, dakle prati i
        // naknadnu promjenu jezika (`applyTranslations` prolazi cijelim dokumentom).
        // Gradi se kroz DOM API umjesto `innerHTML`-a: tekst ovdje jest nas, ali granica iz
        // BUG-025 se ne pomice po tome cije su rijeci (SokratBlocks.esc ovdje ne postoji —
        // `consent.js` se ucitava i na pravnim stranicama, bez ijedne druge nase skripte).
        var inner = document.createElement('div');
        inner.className = 'cookie-banner__inner';

        var p = document.createElement('p');
        p.className = 'cookie-banner__text';
        var span = document.createElement('span');
        span.setAttribute('data-i18n', 'cookie.text');
        span.textContent = T('cookie.text');
        var veza = document.createElement('a');
        veza.href = '/privacy.html';
        veza.setAttribute('data-i18n', 'cookie.privacy');
        veza.textContent = T('cookie.privacy');
        p.appendChild(span);
        p.appendChild(document.createTextNode(' '));
        p.appendChild(veza);

        var akcije = document.createElement('div');
        akcije.className = 'cookie-banner__actions';
        var odbij = document.createElement('button');
        odbij.type = 'button';
        odbij.className = 'cookie-btn cookie-btn--reject';
        odbij.id = 'cookieReject';
        odbij.setAttribute('data-i18n', 'cookie.reject');
        odbij.textContent = T('cookie.reject');
        var prihvati = document.createElement('button');
        prihvati.type = 'button';
        prihvati.className = 'cookie-btn cookie-btn--accept';
        prihvati.id = 'cookieAccept';
        prihvati.setAttribute('data-i18n', 'cookie.accept');
        prihvati.textContent = T('cookie.accept');
        akcije.appendChild(odbij);
        akcije.appendChild(prihvati);

        inner.appendChild(p);
        inner.appendChild(akcije);
        banner.appendChild(inner);

        document.body.appendChild(banner);
        pratiNamjestaj(true);
        osvjeziPodnozje();

        document.getElementById('cookieAccept').addEventListener('click', function () {
            saveChoice('granted');
            applyConsent(true);
            removeBanner();
        });
        document.getElementById('cookieReject').addEventListener('click', function () {
            saveChoice('denied');
            applyConsent(false);
            removeBanner();
        });
    }

    var inicijaliziran = false;
    function init() {
        // U Skoli se nista ne ucitava i banner se ne pokazuje; odluka se primijeni tek kad posjetitelj izide iz nje.
        if (naSkoli()) return;
        if (inicijaliziran) return;
        inicijaliziran = true;
        var saved = null;
        try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* private mode */ }

        if (saved === 'granted') {
            applyConsent(true);
        } else if (saved === 'denied') {
            // stays denied (Consent Mode default) — nothing to load
        } else {
            showBanner();
        }
    }

    // Ulazak u Skolu nakon sto su GA ili Sentry vec ucitani: odmah uskrati privolu, zatvori Sentry
    // i ucitaj stranicu iznova na adresi Skole. Hladni start na #/skola nista ne ucitava, pa nijedan SDK
    // ne ostaje ziv u djetetovoj sesiji (Leonov pregled, #59). Djeluje samo na prijelaz (ulaz ili izlaz).
    var zadnjeUSkoli = naSkoli();
    function uskladiSkolu(uSkoli, adresa) {
        var bio = zadnjeUSkoli;
        zadnjeUSkoli = !!uSkoli;
        skolaRuta = !!uSkoli;
        if (uSkoli) {
            removeBanner();
            postaviSkolu(true);
            if (gaLoaded || window.Sentry) {
                try { if (window.Sentry && typeof window.Sentry.close === 'function') window.Sentry.close(0); } catch (e) { /* ignore */ }
                try {
                    if (adresa && location.hash !== adresa) location.hash = adresa;
                    location.reload();
                } catch (e) { /* ignore */ }
            }
        } else if (bio) {
            if (!inicijaliziran) {
                init();
            } else {
                var izbor = null;
                try { izbor = localStorage.getItem(STORAGE_KEY); } catch (e) { /* private mode */ }
                if (izbor !== 'granted' && izbor !== 'denied') showBanner();
                postaviSkolu(false);
            }
        }
    }
    window.SokratConsent = { uskladiSkolu: uskladiSkolu };

    // `popstate` stize PRIJE `hashchange`, a GA (pracenje povijesti) slusa bas njega: bez ovoga je GA stigao
    // poslati page_view za #/skola prije nego sto ga je gate ugasio (CI #64). Ovaj slusac je registriran pri
    // ucitavanju consent.js, dakle prije GA-ova, pa se izvrsi prvi.
    function naPromjenuAdrese() {
        skolaRuta = null;            // adresa je sada izvor istine
        uskladiSkolu(naSkoli());
    }
    if (typeof window.addEventListener === 'function') {
        window.addEventListener('popstate', naPromjenuAdrese);
        window.addEventListener('hashchange', naPromjenuAdrese);
    }

    // Let users re-open the choice later (e.g. a "Cookie settings" footer link).
    window.openCookieSettings = function () {
        if (naSkoli()) return;
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
        gaLoaded = false;
        showBanner();
    };

    // "Cookie settings" linkovi su nosili onclick atribut; CSP (blok D) ga zabranjuje,
    // pa ih veže delegirani listener. Ovdje (a ne u navigation.js) jer pravne stranice
    // učitavaju SAMO consent.js — a privola je njegova domena.
    document.addEventListener('click', function (e) {
        var link = e.target instanceof Element ? e.target.closest('[data-consent-settings]') : null;
        if (!link) return;
        e.preventDefault();
        window.openCookieSettings();
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
