// ===== SOKRAT STUDY — NAVIGATION =====

// ========== POSITION PERSISTENCE ==========
function saveCurrentPosition(page, data) {
    const nav = AppState.nav;
    const position = {
        page: page,
        subject: data.subject || nav.subject,
        lesson: data.lesson || nav.lesson,
        section: nav.section,
        category: nav.category,
        timestamp: Date.now()
    };
    localStorage.setItem('sokrat-last-position', JSON.stringify(position));
}

/**
 * BUG-023 — smijemo li UOPĆE otvoriti ovaj subjekt?
 *
 * Katalog-subjekti su u `subjectDataMap` od učitavanja skripte. Osobni materijali su
 * SINTETIČKI (`node:<uuid>`) i u mapu ulaze tek kad `SokratMaterials` učita korisnikovo
 * stablo — što na hladnom startu nije napravljeno. Zato ih ovdje treba zatražiti.
 *
 * `false` = ne otvaraj stranicu. Prazna study-stranica za nepostojeći subjekt gora je
 * od landinga: izgleda kao da je gradivo nestalo, a svaka radnja na njoj puca.
 */
async function isSubjectOpenable(subjectId) {
    if (typeof subjectDataMap === 'undefined' || !subjectId) return false;
    if (subjectDataMap[subjectId]) return true;
    // MREŽA M2: tuđa objavljena snimka (`objava:<uuid>`) — isti obrazac, registrira je `js/mreza.js`.
    if (String(subjectId).indexOf('objava:') === 0) {
        await SokratLoad.paket('mreza').catch(function (e) { console.warn('[loader]', e); });
        const Z = (typeof window !== 'undefined') ? window.SokratMreza : null;
        return !!Z && !!(await Z.ensureRegistered(String(subjectId)));
    }
    // Samo materijali imaju odgođenu registraciju; sve ostalo je obrisan ili pokvaren zapis.
    if (String(subjectId).indexOf('node:') !== 0) return false;
    // Dijeljiva ruta smije voditi RAVNO u vlastiti materijal (`#/subject/node%3A…`), dakle na
    // hladnom startu — a `my-materials.js` od učitavanja po ruti dolazi tek s tim putem.
    await SokratLoad.paket('materials').catch(function (e) { console.warn('[loader]', e); });
    const M = (typeof window !== 'undefined') ? window.SokratMaterials : null;
    if (!M || typeof M.ensureRegistered !== 'function') return false;
    await M.ensureRegistered();          // tiho `false` ako nije prijavljen / nema mreže
    return !!subjectDataMap[subjectId];
}

// BUG-060: broji SVAKU navigaciju. Obnova (ispod) zapamti broj na početku i odustane ako se
// promijenio dok je čekala mrežu — korisnik je u međuvremenu sam negdje otišao, a njegov izbor
// pobjeđuje spremljenu poziciju. Do BUG-060 je obnova navigirala bezuvjetno i odbacivala ga.
let brojNavigacija = 0;

/**
 * Ključ lekcije (`predmet|lekcija`) koja je CIJELA učitana i prikazana; `null` dok se učitava,
 * ako učitavanje padne i čim se napusti stranicu učenja. Služi samo `applyRoute`-u: povratak
 * unutar iste učitane lekcije prebacuje mod, ne učitava lekciju ispočetka (inače bi
 * nedovršeni kviz nakon Natrag/Naprijed bio resetiran). Ne guta ništa — tabovi ne ovise o njemu.
 */
let ucitanaLekcija = null;

/** Nosi li adresa odgovor prijave: Google (`id_token`), poveznica iz maila (`access_token`) ili grešku? */
function jePovratakPrijave(hash) {
    if (!hash || hash.indexOf('#/') === 0) return false;
    const dio = new URLSearchParams(hash.slice(1));
    return ['id_token', 'access_token', 'error', 'error_description'].some((k) => dio.has(k));
}

async function restoreLastPosition() {
    const pocetak = brojNavigacija;
    const preteknuta = () => brojNavigacija !== pocetak;
    try {
        // IZRIČITA RUTA U ADRESI POBJEĐUJE SPREMLJENU POZICIJU (C0, prošireno u K1). Obnova je
        // asinkrona (`isSubjectOpenable` čeka mrežu), pa bi inače dvije sekunde nakon otvaranja
        // dijeljenog linka korisnika odbacila na prošli predmet — a on je tražio točno određenu
        // stranicu. Do K1 je ovo vrijedilo samo za `#/materials`; sad za svaku rutu.
        const route = parseRoute(location.hash);
        if (route) { if (await applyRoute(route)) return; }

        // BUG-068: povratak s prijave nosi token (ili grešku) u adresi, a čita ga `SokratAuth.init` tek
        // kad mu stigne SDK. Obnova lekcije bi dotad prepisala adresu i prijava bi nestala bez poruke.
        const saved = jePovratakPrijave(location.hash) ? null : localStorage.getItem('sokrat-last-position');
        if (saved) {
            const position = JSON.parse(saved);
            const hoursSinceSave = (Date.now() - position.timestamp) / (1000 * 60 * 60);

            if (hoursSinceSave < 24 && position.page && position.page !== 'landing') {
                if (position.page === 'study' && position.subject && position.lesson) {
                    // BUG-023: provjeri PRIJE navigacije — `navigateTo` odmah prikaže stranicu
                    // i postavi `AppState.nav.subject`, pa kasnije odustajanje ostavlja krš.
                    if (!(await isSubjectOpenable(position.subject))) return;
                    if (preteknuta()) return;
                    AppState.nav.category = position.category || 'all';
                    // Pass the saved section into init; it switches there AFTER lazy content
                    // loads (no setTimeout race with async loading).
                    navigateTo('study', {
                        subject: position.subject,
                        lesson: position.lesson,
                        section: position.section || 'home'
                    });
                    return;
                } else if (position.page === 'lessons' && position.subject) {
                    if (!(await isSubjectOpenable(position.subject))) return;
                    if (preteknuta()) return;
                    navigateTo('lessons', { subject: position.subject });
                    return;
                }
            }
        }
    } catch (e) {
        // Could not restore position
    }
    if (preteknuta()) return;
    navigateTo('landing');
}

// ========== PAGE NAVIGATION ==========
//

function navigateTo(page, data = {}) {
    brojNavigacija++;
    ucitanaLekcija = null;
    // K2a — ČUVAR DVIJU HIJERARHIJA. Osobni materijal nema lekcijsku stranicu: ima točno
    // jednu lekciju i živi u polici, ne u katalogu. Čuvar stoji OVDJE, a ne u gumbu natrag,
    // jer je ruta od K1 dijeljiva — `#/subject/node%3A<uuid>` se da poslati i utipkati.
    if (page === 'lessons' && data.subject && String(data.subject).indexOf('node:') === 0) {
        page = 'materials';
        data = {};
    }
    // Ni objava nema lekcijsku stranicu: njezina „polica" je stranica objave.
    if (page === 'lessons' && data.subject && String(data.subject).indexOf('objava:') === 0) {
        const meta = (typeof subjectDataMap !== 'undefined') ? subjectDataMap[data.subject] : null;
        page = meta ? 'zajednica' : 'landing';
        data = meta ? { predmet: meta._predmet, objava: meta._objavaId } : {};
    }
    AppState.nav.page = page;
    // Privola: ulazak u Školu ili izlazak iz nje mora proći kroz consent.js i kad ruter mijenja adresu
    // `pushState`-om (koji ne okida `hashchange`). Vidi `SokratConsent.uskladiSkolu`.
    if (window.SokratConsent) window.SokratConsent.uskladiSkolu(page === 'skola', page === 'skola' ? routeFor(page, data) : null);
    // Profile/Admin/Editor/Materials se NE spremaju kao "last position" (ovise o auth sesiji / admin
    // statusu koji na reloadu još nisu spremni — obnova bi otvorila prazan ekran; usp. BUG-023).
    // T6: editor i admin-preglednik više nisu stranice ove aplikacije (v. `editor.html`).
    if (page !== 'profile' && page !== 'materials') {
        zapamtiZadnjeUcenje();   // PRIJE spremanja: dolazak na naslovnicu inače briše predmet
        saveCurrentPosition(page, data);
    }

    // F1/8 ②: stranica se mijenja ispod nepomičnog miša → hover miruje do prvog pomaka (`utils.js`).
    pauzirajHover();

    if (typeof window.zaustaviIgru === 'function') window.zaustaviIgru();   // tajmer pitanja ne smije trčati iza druge stranice
    if (typeof window.zaustaviSkolu === 'function') window.zaustaviSkolu();  // slušač tipkovnice vježbanja ne smije nadživjeti stranicu
    // Dječje područje (škola): u traci nema ni „Sign in" ni „My materials" — nigdje poziva na prijavu (CSS: `body.on-skola`).
    document.body.classList.toggle('on-skola', page === 'skola');
    document.querySelectorAll('.landing-page, .browse-page, .lessons-page, .study-page, .about-page, .materials-page, .profile-page, .admin-page, .studio-page, .igra-page, .rokovi-page, .skola-page, .zajednica-page, .korisnik-page, .pocetna-page, .obavijesti-page').forEach(p => {
        p.classList.remove('active');
    });

    switch (page) {
        case 'landing':
            // Jezik sučelja = GLOBALNI toggle (ne diramo ga po stranici); chrome se već boja iz i18n inita.
            document.getElementById('landing-page').classList.add('active');
            osvjeziIgruNaslovnice();
            break;
        case 'browse':
            renderBrowse();
            document.getElementById('browse-page').classList.add('active');
            break;
        case 'lessons':
            if (data.subject) {
                AppState.nav.subject = data.subject;
                if (typeof suggestLangForSubject === 'function') suggestLangForSubject(data.subject);
                renderLessonsPage(data.subject);
            }
            document.getElementById('lessons-page').classList.add('active');
            break;
        case 'study':
            if (data.subject && data.lesson) {
                AppState.nav.subject = data.subject;
                AppState.nav.lesson = data.lesson;
                AppState.nav.section = data.section || 'home';   // ne naslijeđuj mod prethodne lekcije
                if (typeof suggestLangForSubject === 'function') suggestLangForSubject(data.subject);  // prvi put HR program → predloži hrvatski
                // „Pitaj o ovome" → Natrag: lekcija je još učitana, ne gradi je iznova.
                if (data.zadrzi) ucitanaLekcija = data.subject + '|' + data.lesson;
                else initStudyPage(data.subject, data.lesson, data.section);
            }
            document.getElementById('study-page').classList.add('active');
            break;
        case 'about':
            document.getElementById('about-page').classList.add('active');
            break;
        case 'materials':
            document.getElementById('materials-page').classList.add('active');
            // Stranica se PRIKAŽE odmah, sadržaj stiže sa svojim paketom. Da se čekalo prije
            // prikaza, klik na „Moji materijali" ne bi radio ništa vidljivo dok mreža ne
            // odgovori — a stranica ima vlastito prazno stanje i bez podataka.
            SokratLoad.paket('materials').then(function () {
                // C0 / ADR-029: vlastiti materijal je ravnopravno odredište. Stranica se smije otvoriti i
                // BEZ prijave — renderPage() tada pokaže poziv na prijavu umjesto stabla.
                if (window.SokratMaterials) SokratMaterials.renderPage();
                // P2: drugi izvor police. NE ovisi o prijavi — crta se uvijek, i prazan popis
                // ima svoje stanje (inače korisnik ne bi imao odakle saznati da skidanje postoji).
                if (window.SokratOffline) window.SokratOffline.mountShelf(document.getElementById('shelfList'));
            }).catch(pakerPao);
            break;
        case 'igra':
            // IGRA (plan/IGRA.md): bez predmeta = izbor, s predmetom = nova igra. Paket stiže na svoj događaj.
            document.getElementById('igra-page').classList.add('active');
            SokratLoad.paket('igra')
                .then(function () { if (typeof window.initIgra === 'function') window.initIgra(data.subject, !!data.ljestvica, !!data.napredak, { lige: !!data.lige, liga: data.liga || null, dvoboj: data.dvoboj || null }); })
                .catch(pakerPao);
            break;
        case 'zajednica':
            // MREŽA M2: zajednica predmeta / jedna objava. Predmet je `predmet`, NE `subject`: nepoznat
            // mora dobiti poruku (a `applyRoute` bi `subject` tiho odbacio). Id i predmet provjerava paket.
            zajednicaStanje = { predmet: data.predmet || null, objava: data.objava || null, rasprava: data.rasprava || null };
            document.getElementById('zajednica-page').classList.add('active');
            SokratLoad.paket('mreza')
                .then(function () { if (typeof window.initZajednica === 'function') window.initZajednica(data); })
                .catch(pakerPao);
            break;
        case 'pocetna':
            // POČETNA (WIDGETI 3): tok objava i rasprava kroz sve predmete; crta `js/mreza-pocetna.js`.
            document.getElementById('pocetna-page').classList.add('active');
            SokratLoad.paket('mreza')
                .then(function () { if (typeof window.initPocetna === 'function') window.initPocetna(); })
                .catch(pakerPao);
            break;
        case 'obavijesti':
            // MREŽA M7: popis obavijesti; crta `js/mreza-obavijesti.js`.
            document.getElementById('obavijesti-page').classList.add('active');
            SokratLoad.paket('mreza')
                .then(function () { if (typeof window.initObavijesti === 'function') window.initObavijesti(); })
                .catch(pakerPao);
            break;
        case 'korisnik':
            // MREŽA M3: javni profil `#/u/<nadimak>`; nadimak provjerava paket.
            document.getElementById('korisnik-page').classList.add('active');
            SokratLoad.paket('mreza')
                .then(function () { if (typeof window.initProfil === 'function') window.initProfil(data); })
                .catch(pakerPao);
            break;
        case 'skola':
            // ŠKOLA › VJEŽBAJ: bez računa i bez prijave. Sadržaj je na hrvatskom, pa bez izričitog izbora jezika
            // sučelje ide na hrvatski — isto pravilo kao `suggestLangForSubject` za HR programe.
            skolaStanje = { grade: data.grade || null, slug: data.slug || null };
            try { if (!localStorage.getItem('sokrat-ui-lang') && typeof setUiLang === 'function') setUiLang('hr', false); } catch (e) { /* privatni način */ }
            document.getElementById('skola-page').classList.add('active');
            SokratLoad.paket('vjezbaj')
                .then(function () { if (typeof window.initSkola === 'function') window.initSkola(data); })
                .catch(pakerPao);
            break;
        case 'rokovi':
            // ROKOVI / MOJ STUDIJ / MERLIN: samo za prijavljene (odjavljen vidi poziv na prijavu). Podstranica = tab.
            document.getElementById('rokovi-page').classList.add('active');
            SokratLoad.paket('rokovi')
                .then(function () { if (typeof window.initRokovi === 'function') window.initRokovi(data.tab); })
                .catch(pakerPao);
            break;
        case 'profile':
            document.getElementById('profile-page').classList.add('active');
            SokratLoad.paket('profile')
                .then(function () { if (typeof renderProfilePage === 'function') renderProfilePage(); })
                .catch(pakerPao);
            break;
    }

    // K1: adresa prati stranicu. Do K1 je ovdje stajao `replaceState` za JEDNU rutu
    // (`#/materials`), uz obrazloženje „ne trpa u povijest". To je bilo točno dok je ruta
    // bila jedna; sad je upravo povijest ono što se gradi — bez nje „natrag" izlazi sa
    // stranice (BUG-019/BUG-020 traže pravi nav-model, v. §8 specifikacije).
    syncRoute(page, data);
    // Jednokratna zastavica NIKAD ne smije preziviti navigaciju: syncRoute ima rane izlaze
    // (ista adresa, golo sidro) u kojima se ne upisuje nista, pa bi inace procurila u sljedecu.
    zamijeniSljedeciUnos = false;

    // K2b: drugi red se crta NAKON što je stanje postavljeno — nazivi predmeta, lekcije i
    // materijala dolaze iz istog stanja koje `navigateTo` gore tek upisuje.
    renderPathbar();
    oznaciTraku(page);
    if (window.SokratObavijesti) window.SokratObavijesti.provjeri();   // najviše jednom u 60 s

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== VLASTITO GRADIVO — ulazi (C0 / ADR-029) ==========

/**
 * Sve ulaze u vlastiti materijal veže JEDAN delegirani listener, jer se dio njih (gumb na profilu)
 * renderira `innerHTML`-om nakon što bi izravno vezivanje već prošlo.
 */
function initMaterialsEntries() {
    document.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-goto-materials]');
        if (!btn) return;
        e.preventDefault();
        navigateTo('materials');
    });

    // „Poveži AI" na naslovnici (hero i sekcija „tvoj AI"): prozor s uputama (`SokratConnectAi`) stiže tek na klik, paket `connect`.
    document.addEventListener('click', function (e) {
        const ulaz = e.target.closest('[data-connect-ai]');
        if (!ulaz) return;
        const odakle = ulaz.closest('.landing-mcp') ? 'naslovnica' : 'hero';
        e.preventDefault();
        if (typeof SokratLoad === 'undefined') return;
        SokratLoad.paket('connect').then(function () {
            if (window.SokratConnectAi) window.SokratConnectAi.otvori(undefined, odakle);
        }).catch(function () { /* mreža: klik se smije ponoviti — paket ne drži odbijeno obećanje */ });
    });

    // MREŽA 1/3: prijava radi spajanja AI-ja može ići preko redirecta (Google) ili nove kartice
    // (potvrdni mail) — ondje prozor još nije učitan, pa ga po oznaci dovlačimo ovdje.
    if (typeof SokratAuth !== 'undefined' && SokratAuth.onChange) {
        SokratAuth.onChange(function (user) {
            let ceka = false;
            try { ceka = !!localStorage.getItem('sokrat-cai-nastavi'); } catch (e) { /* private */ }
            if (!user || !ceka || typeof SokratLoad === 'undefined') return;
            SokratLoad.paket('connect').then(function () {
                if (window.SokratConnectAi) window.SokratConnectAi.nastavi();
            }).catch(function () { /* mreža: korisnik otvara prozor sam */ });
        });
    }

    // MREŽA 6/1: gost je dodirnuo „Pitaj o ovome" pa se prijavio uz ponovno učitavanje stranice (Google).
    // Prijava bez učitavanja ostavlja ga na obrascu, pa se zapis iz istog učitavanja samo briše.
    if (typeof SokratAuth !== 'undefined' && SokratAuth.onChange) {
        SokratAuth.onChange(function (user) {
            if (!user) return;
            let z = null;
            try {
                z = JSON.parse(sessionStorage.getItem('sokrat-pitaj'));
                if (z) sessionStorage.removeItem('sokrat-pitaj');
            } catch (e) { /* private */ }
            if (!z || z.ucitanje === performance.timeOrigin || Date.now() - z.kada > 10 * 60 * 1000) return;
            const mjesto = brojNavigacija;
            SokratLoad.paket('mreza').then(function () {
                if (brojNavigacija !== mjesto) return;   // dok je paket stizao, korisnik je otišao drugamo (BUG-064)
                window.SokratMrezaRasprava.otvoriObrazac(z.predmet, z);
                navigateTo('zajednica', { predmet: z.predmet, rasprava: true });
            }).catch(pakerPao);
        });
    }

    const back = document.getElementById('backFromMaterials');
    if (back) {
        // K2a: ovdje je živjela petlja koju je Leon našao. `materialsReturnPage` je pamtio
        // dolazak IZ EDITORA, pa je „natrag" s police vraćao u editor iz kojeg si upravo izašao.
        back.addEventListener('click', function () { goBack(); });
    }

    const signIn = document.getElementById('materialsSignInBtn');
    if (signIn) {
        signIn.addEventListener('click', function () {
            if (typeof SokratAuth !== 'undefined') SokratAuth.openModal();
        });
    }

    // Otvaranje izravnim linkom i `hashchange` više NISU ovdje: od K1 to radi ruter za
    // sve stranice odjednom (`initRouter` + `restoreLastPosition`). Dvije kopije istog
    // posla razišle bi se čim ruta dobije segment.

    // Prijava/odjava dok je stranica otvorena mora prebaciti plohu (stablo ⇄ poziv na prijavu),
    // inače odjavljen korisnik gleda tuđe stablo do sljedeće navigacije.
    if (typeof SokratAuth !== 'undefined') {
        SokratAuth.onChange(function () {
            if (AppState.nav.page === 'materials' && window.SokratMaterials) SokratMaterials.renderPage();
            osvjeziUlazRokovi();
        });
        osvjeziUlazRokovi();
    }
}

/** Ulaz u Rokove na naslovnici vide samo prijavljeni (Merlin u oblaku je vezan uz račun). */
function osvjeziUlazRokovi() {
    const ulaz = document.getElementById('landingRokovi');
    if (!ulaz) return;
    ulaz.hidden = !(typeof SokratAuth !== 'undefined' && SokratAuth.getUser && SokratAuth.getUser());
}

// ========== DATA-ACTION: gumbi iz markupa bez on* atributa ==========
/* Gumbi koji su nosili `onclick="fn()"` atribut sad nose `data-action="fn"` (+ `data-arg`
   za jedini parametrizirani slučaj, težinu slijepe karte): CSP (blok D) zabranjuje on*
   atribute. Bijela lista je ZATVOREN skup — `data-action` NIJE generički most do
   `window[ime]`, inače bi svaki ubačeni atribut u sadržaju postao poziv proizvoljne
   globalne funkcije (ista klasa rupe kao BUG-025). Delegirano na `document` jer se dio
   gumba (npr. quiz-setup) renderira `innerHTML`-om nakon što bi izravno vezivanje prošlo. */
const INLINE_ACTIONS = new Set([
    'startQuiz', 'startQuickQuiz', 'startFlashcards', 'startLearning', 'showQuizSetup',
    'showAboutUs', 'retryQuiz', 'resetProgress', 'quizPrev', 'quizNext',
    'submitMapAnswer', 'skipMapQuestion', 'clearMapSelection', 'setBlindMapDifficulty'
]);
/* toggleUiLang NIJE ovdje: editor.html nema navigation.js (ruter pripada aplikaciji),
   pa jezični gumb veže i18n.js — koji je na objema stranicama. Da stoji na oba mjesta,
   klik na indexu bi togglao dvaput = neto ništa. */
document.addEventListener('click', function (e) {
    const el = e.target instanceof Element ? e.target.closest('[data-action]') : null;
    if (!el) return;
    const name = el.getAttribute('data-action');
    if (!INLINE_ACTIONS.has(name)) return;
    const fn = window[name];
    if (typeof fn !== 'function') return;
    e.preventDefault();
    const arg = el.getAttribute('data-arg');
    if (arg !== null) fn(arg); else fn();
});

/** Paket nije stigao (mreža/CDN) — jedina poruka koju korisnik može iskoristiti je „probaj opet". */
function pakerPao(e) {
    console.error(e);
    if (typeof showToast === 'function') showToast(window.t ? t('toast.loadError') : 'Could not load this subject. Please try again.');
}

// ========== ABOUT US ==========
function showAboutUs() {
    navigateTo('about');
}

function hideAboutUs() {
    navigateTo('landing');
}

// Legacy compatibility
function selectSubject(subject) {
    navigateTo('lessons', { subject: subject });
}

function showSubjectSelector() {
    navigateTo('landing');
}

// Global exports
window.selectSubject = selectSubject;
window.showSubjectSelector = showSubjectSelector;
window.showAboutUs = showAboutUs;
window.hideAboutUs = hideAboutUs;
window.navigateTo = navigateTo;
