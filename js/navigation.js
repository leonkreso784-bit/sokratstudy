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

        const saved = localStorage.getItem('sokrat-last-position');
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
// K2a — JEDAN MODEL VRAĆANJA. Do K2a su ovdje živjela TRI paralelna: tvrdo ožičen
// roditelj u svakom gumbu (`backToLessons` → uvijek `lessons`), ručna jednodubinska
// povijest (`profileReturnPage`/`materialsReturnPage`) i — od K1 — prava povijest
// preglednika. Tri modela su se neizbježno razišla, i to na dva mjesta koja je Leon
// našao na živom ekranu:
//
//   ① Osobni materijal se uči kao sintetički predmet `node:<uuid>`, ali su gumbi natrag
//      poznavali SAMO katalošku hijerarhiju (browse → lessons → study). Vraćanje iz
//      vlastitog materijala vodilo je na lekcijsku stranicu ČVORA (koja crta prazninu,
//      „Matematika / undefined"), pa odande na izbor fakulteta.
//   ② `materialsReturnPage` je pamtio dolazak IZ EDITORA, pa je „natrag" s police vraćao
//      natrag u editor — petlja materijali ⇄ Studio. Isti izuzetak POSTOJAO je za profil
//      (komentar se izričito poziva na BUG-019 i petlju profil ⇄ admin) i nikad nije bio
//      prenesen na materijale.
//
// Sada je model jedan: `goBack()` koristi POVIJEST kad iza nas stoji naš unos, a inače
// pada na SEMANTIČKOG RODITELJA koji zna obje hijerarhije (`roditeljOd`). Ručna jednodubinska
// povijest je obrisana — dva zapisa o istoj stvari su i bila uzrok.

/**
 * Koliko smo unosa gurnuli u povijest U OVOJ SESIJI STRANICE.
 * Nula znači da iza nas nema NAŠEG unosa (hladan dolazak na dijeljeni link), pa bi
 * `history.back()` izašao sa stranice — tada ide semantički roditelj.
 * ⚠️ Broji se kroz `history.state`, ne brojačem: brojač bi `popstate` dekrementirao i pri
 * koraku NAPRIJED, pa bi dubina lagala čim korisnik krene naprijed-natrag.
 */
let dubinaPovijesti = 0;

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
    document.querySelectorAll('.landing-page, .browse-page, .lessons-page, .study-page, .about-page, .materials-page, .profile-page, .admin-page, .studio-page, .igra-page, .rokovi-page, .skola-page, .zajednica-page, .korisnik-page, .pocetna-page').forEach(p => {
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
                initStudyPage(data.subject, data.lesson, data.section);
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

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== RUTER (K1, faza „KOSTUR" — spec §8) ==========
//
// Do K1 je aplikacija imala DEVET stranica i JEDNU adresu (`#/materials`). Posljedice su
// se plaćale svaki dan: „natrag" je odvodio sa stranice, nijedan predmet ni lekcija nisu
// se dali podijeliti, tražilice su vidjele jednu stranicu, a dijeljenje materijala —
// faza odmah iza MCP-a (ADR-030) — nije imalo na što objesiti token.
//
// ⚠️ OVO NIJE NOVA ARHITEKTURA. `saveCurrentPosition()` odozgo VEĆ serijalizira
// `{page, subject, lesson, section, category}` — potpun opis rute — samo ga piše u
// `localStorage` umjesto u adresu. K1 je preusmjeravanje istog opisa, ne novi model.
// Zato `saveCurrentPosition` i dalje živi: on je pamćenje („gdje sam stao", 24 h),
// adresa je identitet („što gledam"). Kad se razilaze, ADRESA POBJEĐUJE.
//
// ⚠️ SVE RUTE SU `#/`-PREFIKSIRANE. Landing koristi gole sidrene linkove (`#top`,
// `#subjects`), pa bi goli `#subjects` bio u istom prostoru imena i ruter bi otimao
// obično skrolanje po landingu. Sve što ne počinje s `#/` ruter NE dira.

const MATERIALS_ROUTE = '#/materials';   // C0 · zadržana doslovno — vanjski linkovi već postoje

/**
 * ⚠️ `profile`, `admin` i `editor` NAMJERNO NEMAJU RUTU.
 *
 * Njihov prikaz ovisi o auth-sesiji i admin-statusu koji na hladnom startu još nisu
 * spremni — to je isti razlog zbog kojeg ih `saveCurrentPosition` gore ne sprema, i
 * točno razred kvara iz BUG-023 (obnova je gađala subjekt koji još nije registriran i
 * otvarala praznu stranicu koja puca pri svakom spremanju). Deep-link na `#/admin`
 * pokazao bi prazan admin bilo kome tko zna adresu.
 *
 * Za te tri stranice adresa se ČISTI, ali kroz `pushState` — v. upozorenje u `syncRoute`.
 * Time „natrag" iz Studija vraća na materijale, odakle se i ušlo.
 */
const UNROUTED_PAGES = ['profile'];

/** Gdje smo u školi (razred, predmet); `roditeljOd` i mrvica ga čitaju. Piše ga `navigateTo('skola')`. */
let skolaStanje = { grade: null, slug: null };
/** Gdje smo u zajednici (predmet, objava); čitaju ga `roditeljOd` i mrvica. */
let zajednicaStanje = { predmet: null, objava: null, rasprava: null };

/** Stanje aplikacije → adresa. `null` = stranica nema rutu (v. `UNROUTED_PAGES`). */
function routeFor(page, data) {
    const d = data || {};
    const subject = d.subject || AppState.nav.subject;
    const lesson = d.lesson || AppState.nav.lesson;
    const enc = encodeURIComponent;

    switch (page) {
        case 'landing':   return '#/';
        case 'browse':    return '#/subjects';
        case 'about':     return '#/about';
        case 'pocetna':   return '#/pocetna';
        case 'materials': return MATERIALS_ROUTE;
        case 'rokovi':    return d.tab && d.tab !== 'rokovi' ? '#/rokovi/' + enc(d.tab) : '#/rokovi';
        case 'igra':      if (d.napredak) return '#/igra/napredak';
                      if (d.lige) return '#/igra/lige';
                      if (d.liga) return '#/igra/liga/' + enc(String(d.liga).toUpperCase());
                      if (d.dvoboj) return '#/igra/dvoboj/' + enc(String(d.dvoboj));
                      return d.subject ? '#/igra/' + enc(d.subject) + (d.ljestvica ? '/ljestvica' : '') : '#/igra';
        case 'zajednica': return d.predmet ? '#/zajednica/' + enc(d.predmet)
                      + (d.rasprava ? '/rasprava' + (d.rasprava === true ? '' : '/' + enc(d.rasprava)) : d.objava ? '/' + enc(d.objava) : '')
                      : '#/zajednica';
        case 'korisnik':  return d.nadimak ? '#/u/' + enc(d.nadimak) : null;
        case 'skola':     return d.grade ? (d.slug ? '#/skola/' + enc(d.grade) + '/' + enc(d.slug) : '#/skola/' + enc(d.grade)) : '#/skola';
        case 'lessons':   return subject ? '#/subject/' + enc(subject) : null;
        case 'study': {
            if (!subject || !lesson) return null;
            const base = '#/subject/' + enc(subject) + '/' + enc(lesson);
            const sec = d.section || AppState.nav.section;
            // `home` je zadano stanje i ne piše se — inače bi svaka lekcija imala dvije
            // adrese za isti prikaz, a dijeljeni link bi ovisio o tome je li netko dirao tabove.
            return (sec && sec !== 'home') ? base + '/' + enc(sec) : base;
        }
        default:          return null;
    }
}

/** Adresa → stanje. `null` = nije naša ruta (golo sidro, prazno, smeće). */
function parseRoute(hash) {
    if (!hash || hash.indexOf('#/') !== 0) return null;
    const parts = hash.slice(2).split('/').filter(Boolean).map(function (s) {
        try { return decodeURIComponent(s); } catch (e) { return s; }
    });

    if (parts.length === 0) return { page: 'landing', data: {} };
    if (parts[0] === 'subjects' && parts.length === 1) return { page: 'browse', data: {} };
    if (parts[0] === 'about' && parts.length === 1) return { page: 'about', data: {} };
    if (parts[0] === 'pocetna' && parts.length === 1) return { page: 'pocetna', data: {} };
    if (parts[0] === 'materials' && parts.length === 1) return { page: 'materials', data: {} };
    if (parts[0] === 'rokovi' && parts.length <= 2 && (!parts[1] || parts[1] === 'studij' || parts[1] === 'merlin')) {
        return { page: 'rokovi', data: parts[1] ? { tab: parts[1] } : {} };
    }
    if (parts[0] === 'igra' && parts.length === 2 && (parts[1] === 'lige' || parts[1] === 'liga')) return { page: 'igra', data: { lige: true } };
    if (parts[0] === 'igra' && parts.length === 3 && parts[1] === 'liga') return { page: 'igra', data: { liga: String(parts[2]).toUpperCase() } };
    if (parts[0] === 'igra' && parts.length === 3 && parts[1] === 'dvoboj') return { page: 'igra', data: { dvoboj: String(parts[2]) } };
    if (parts[0] === 'igra' && parts.length === 2 && parts[1] === 'napredak') return { page: 'igra', data: { napredak: true } };
    if (parts[0] === 'igra' && parts.length <= 2) return { page: 'igra', data: parts[1] ? { subject: parts[1] } : {} };
    if (parts[0] === 'igra' && parts.length === 3 && parts[2] === 'ljestvica') return { page: 'igra', data: { subject: parts[1], ljestvica: true } };
    if (parts[0] === 'zajednica' && parts.length === 1) return { page: 'zajednica', data: {} };   // popis zajednica
    // `rasprava` kao treći segment ima prednost pred objavom (id objave je UUID, pa se ne sudaraju).
    if (parts[0] === 'zajednica' && parts[2] === 'rasprava' && parts.length <= 4) {
        return { page: 'zajednica', data: { predmet: parts[1], rasprava: parts[3] || true } };
    }
    if (parts[0] === 'zajednica' && (parts.length === 2 || parts.length === 3)) {
        return { page: 'zajednica', data: parts[2] ? { predmet: parts[1], objava: parts[2] } : { predmet: parts[1] } };
    }
    if (parts[0] === 'u' && parts.length === 2) return { page: 'korisnik', data: { nadimak: parts[1] } };
    if (parts[0] === 'skola' && parts.length <= 3) {
        // `grade` i `slug`, NE `subject`: `applyRoute` bi `subject` provjeravao kao predmet kataloga.
        // Oblik se provjerava OVDJE (paket `vjezbaj` na hladnom startu još nije učitan); postoji li razred
        // i predmet, odlučuje `initSkola` iz kataloga, a nepoznato završava na izboru razreda.
        if (parts[1] && !/^\d{1,2}$/.test(parts[1])) return null;
        if (parts[2] && !/^[a-z0-9-]{1,40}$/.test(parts[2])) return null;
        const skola = {};
        if (parts[1]) skola.grade = parts[1];
        if (parts[2]) skola.slug = parts[2];
        return { page: 'skola', data: skola };
    }

    if (parts[0] === 'subject' && parts[1]) {
        if (parts.length === 2) return { page: 'lessons', data: { subject: parts[1] } };
        if (parts.length === 3 || parts.length === 4) {
            return { page: 'study', data: { subject: parts[1], lesson: parts[2], section: parts[3] || 'home' } };
        }
    }
    return null;
}

/**
 * Upisuje adresu nakon što je `navigateTo` već prikazao stranicu.
 *
 * ⚠️ `pushState` NE OKIDA `hashchange` — zato ruter ne reagira na vlastiti upis i nije
 * potrebna zastavica koja se može zaglaviti. Jedini čuvar je usporedba s trenutnom
 * adresom, dakle idempotencija umjesto stanja.
 */
/**
 * Naslov dokumenta prati rutu.
 *
 * ⚠️ Do 2026-11-28 `document.title` se NIJE mijenjao NIGDJE (nula pojava u cijelom
 * `js/`), pa je svih 59 predmeta i 171 lekcija dijelilo naslov naslovnice: u povijesti
 * preglednika, u popisu kartica i u čitaču ekrana sve je pisalo isto. Ovo nije SEO —
 * hash-rute se ionako ne indeksiraju, za to služe generirane stranice — nego
 * orijentacija: naslov je prvo što čitač ekrana izgovori nakon promjene stranice.
 *
 * Marka ostaje na kraju: naziv predmeta je ono što se vidi u uskoj kartici.
 */
function syncTitle(page, data) {
    if (typeof document === 'undefined') return;
    const MARKA = 'Sokrat Study';
    if (!ZADANI_NASLOV) ZADANI_NASLOV = document.title || MARKA;

    const d = data || {};
    const subjectId = d.subject || AppState.nav.subject;
    const subject = (subjectId && typeof SokratCatalog !== 'undefined')
        ? SokratCatalog.getSubject(subjectId) : null;

    let naslov = null;
    if ((page === 'lessons' || page === 'study') && subject) {
        const lessonId = d.lesson || AppState.nav.lesson;
        const lekcija = lessonId && (subject.lessons || []).find((l) => l.id === lessonId);
        naslov = (page === 'study' && lekcija)
            ? subject.name + ' · ' + lekcija.name + ' — ' + MARKA
            : subject.name + ' — ' + MARKA;
    }
    if (page === 'zajednica') {
        const pred = d.predmet && typeof SokratCatalog !== 'undefined' ? SokratCatalog.getSubject(d.predmet) : null;
        naslov = [_pt('mreza.title', 'Community'), pred && pred.name].filter(Boolean).join(' · ') + ' — ' + MARKA;
    }
    if (page === 'pocetna') naslov = _pt('pocetna.title', 'Home') + ' — ' + MARKA;
    // Nadimak u naslov upisuje `initProfil`, i to samo za profil koji nije privatan.
    if (page === 'korisnik') naslov = _pt('mreza.profil.title', 'Profile') + ' — ' + MARKA;
    if (page === 'skola') {
        const ime = (typeof window.t === 'function') ? window.t('skola.title') : 'School';
        const razred = (d.grade && typeof SokratCatalog !== 'undefined') ? SokratCatalog.schoolGrade(d.grade) : null;
        const pred = (razred && d.slug) ? SokratCatalog.schoolSubject(razred.grade, d.slug) : null;
        naslov = [ime, razred && razred.name, pred && pred.name].filter(Boolean).join(' · ') + ' — ' + MARKA;
    }
    // Ostale stranice nemaju vlastito ime koje bi bilo točnije od naslovnice.
    document.title = naslov || ZADANI_NASLOV;
}
let ZADANI_NASLOV = '';

function syncRoute(page, data) {
    syncTitle(page, data);
    if (!history || !history.pushState) return;
    const want = routeFor(page, data);
    const sad = location.hash;

    if (want === null) {
        // ⚠️ ČISTI SE `pushState`-om, NE `replaceState`-om. Prva verzija je ovdje imala
        // `replaceState` uz obrazloženje „ne diraj povijest" — a `replaceState` **pojede
        // unos na kojem stojiš**, dakle baš onaj s kojeg si došao. Posljedica: „natrag" iz
        // Studija preskakao je materijale i završavao na landingu. Oborio ga je test, ne
        // čitanje koda; komentar je tvrdio suprotno od onoga što je kod radio.
        if (sad) gurniUnos(location.pathname + location.search);
        return;
    }
    if (sad === want) return;

    if (want === '#/') {
        // Prazan hash JE landing — normalizacija u `#/` samo bi potrošila jedan „natrag".
        if (!sad) return;
        // ⚠️ GOLO SIDRO NA LANDINGU JE PRECIZNIJA POZICIJA OD `#/` — ne gazi se.
        // Bez ovoga `restoreLastPosition()` na hladnom startu završi u `navigateTo('landing')`
        // i prepiše `#subjects` u `#/`, pa preglednik nema kamo skrolati: podijeljeni link na
        // sekciju landinga tiho prestane raditi. I ovo je našla proba, ne čitanje koda.
        if (sad.indexOf('#/') !== 0) return;
    }

    gurniUnos(want);
}

/**
 * Ulazak u mod s početne stranice lekcije gura JEDAN unos u povijest (pa „natrag" vodi na
 * početnu lekcije, ne na naslovnicu); prebacivanje između modova ga samo zamjenjuje, da
 * „natrag" ne prolazi kroz svaki klik na tab. Povratak na početnu također zamjenjuje.
 * ⚠️ `replaceState` zadržava `history.state` — inače bi se izgubila `sokratDubina`.
 */
function syncSectionRoute(prethodnaSekcija) {
    if (!history || !history.replaceState) return;
    if (AppState.nav.page !== 'study') return;
    const want = routeFor('study', {});
    if (!want || location.hash === want) return;
    if (prethodnaSekcija === 'home' && AppState.nav.section !== 'home') {
        gurniUnos(want, true);
    } else if (AppState.nav.section === 'home' && history.state && history.state.sokratMod && (history.state.sokratDubina || 0) > 0) {
        // dubina iz STANJA unosa, ne iz `dubinaPovijesti`: preglednik čuva state kroz reload, a brojač ne
        // Povratak na početnu iz unosa koji smo gurnuli pri ulasku u mod: vrati se KORAK NATRAG
        // umjesto replaceState-a, inače povijest ima dva jednaka unosa početne (treba dva Natrag).
        // `popstate` zatim zove `switchSection('home')`, a adresa je već jednaka → ništa se ne gura.
        history.back();
    } else {
        history.replaceState(history.state, '', want);
    }
}

/**
 * Jednokratno: sljedeći upis u adresu ZAMJENJUJE trenutni unos umjesto da gura novi.
 * Postavlja ga samo kretanje GORE (`goBack` bez povijesti) — v. obrazloženje u `gurniUnos`.
 */
let zamijeniSljedeciUnos = false;

/**
 * Jedini put kojim unos ulazi u povijest — da dubina i povijest ne mogu razići.
 *
 * ⚠️ KRETANJE GORE ZAMJENJUJE, NE GURA. Prva verzija K2a je i za roditelja gurala unos, pa
 * je hladan dolazak na dijeljenu lekciju davao petlju: „natrag" je vodio na predmet, a
 * sljedeći „natrag" NAZAD U LEKCIJU — jer je odlazak gore sam sebi stvorio povratni unos.
 * Popravak je stvarao petlju koju je trebao ukloniti; našla ga je proba u pregledniku.
 * Zamjenom se dijete odbacuje, pa uzastopni „natrag" penje hijerarhiju do landinga, a
 * preglednikov „natrag" uredno izlazi onamo odakle je korisnik i došao.
 */
function gurniUnos(url, ulazUMod) {
    if (zamijeniSljedeciUnos) {
        zamijeniSljedeciUnos = false;
        history.replaceState({ sokratDubina: dubinaPovijesti }, '', url);
        return;
    }
    dubinaPovijesti += 1;
    // `sokratMod` označava unos gurnut pri ulasku u mod lekcije (v. `syncSectionRoute`).
    history.pushState(ulazUMod ? { sokratDubina: dubinaPovijesti, sokratMod: true } : { sokratDubina: dubinaPovijesti }, '', url);
}

/**
 * Semantički roditelj stranice — REZERVNI put, za slučaj kad iza nas nema našeg unosa
 * (hladan dolazak na dijeljeni link). Zna OBJE hijerarhije, i to je cijela poanta:
 * katalog ide `browse → lessons → study`, a vlastito gradivo `polica → study`, bez
 * lekcijskog međukoraka — jer ga čvor nema.
 */
function roditeljOd(page, nav) {
    const subjekt = (nav && nav.subject) ? String(nav.subject) : '';
    const cvor = subjekt.indexOf('node:') === 0;

    switch (page) {
        // MREŽA: objava → popis zajednice → lekcije predmeta.
        case 'zajednica':
            if (zajednicaStanje.objava) return { page: 'zajednica', data: { predmet: zajednicaStanje.predmet } };
            if (typeof zajednicaStanje.rasprava === 'string') return { page: 'zajednica', data: { predmet: zajednicaStanje.predmet, rasprava: true } };
            if (typeof SokratCatalog !== 'undefined' && SokratCatalog.getSubject(zajednicaStanje.predmet)) {
                return { page: 'lessons', data: { subject: zajednicaStanje.predmet } };
            }
            return { page: 'landing', data: {} };
        case 'korisnik': return { page: 'zajednica', data: {} };
        // ŠKOLA: predmet → razred → izbor razreda → naslovnica (isti lanac kao mrvica).
        case 'skola':
            if (skolaStanje.slug) return { page: 'skola', data: { grade: skolaStanje.grade } };
            if (skolaStanje.grade) return { page: 'skola', data: {} };
            return { page: 'landing', data: {} };
        case 'study': {
            const meta = subjekt.indexOf('objava:') === 0 && typeof subjectDataMap !== 'undefined' ? subjectDataMap[subjekt] : null;
            if (meta) return { page: 'zajednica', data: { predmet: meta._predmet, objava: meta._objavaId } };
            return cvor ? { page: 'materials', data: {} } : { page: 'lessons', data: { subject: subjekt } };
        }
        case 'lessons': return cvor ? { page: 'materials', data: {} } : { page: 'browse', data: {} };
        // ⚠️ T6: editor i admin-preglednik VIŠE NISU STRANICE OVE APLIKACIJE — od tada žive
        // na `editor.html`, pa im ovdje nema ni roditelja ni imena. Povratak iz editora nije
        // izgubljen nego je postao ono što i jest: povijest preglednika između dva dokumenta
        // (v. `goBack` u `js/editor-page.js`). K2b-ov nalog — hijerarhija na JEDNOM mjestu —
        // stoji i dalje; ova je funkcija i dalje to jedno mjesto, samo za sedam stranica.
        default:        return { page: 'landing', data: {} };
    }
}

/**
 * „Natrag" za SVE gumbe u aplikaciji. Jedan ulaz umjesto sedam tvrdo ožičenih odredišta.
 *
 * @param {string} [rezervni] Stranica na koju se pada kad povijesti nema. Prosljeđuju je
 *   samo pozivatelji koji o kontekstu znaju više od `AppState`-a — Studio zna je li otvorio
 *   osobni čvor ili katalog, a `AppState.nav.subject` mu to ne kaže.
 */
function goBack(rezervni) {
    // K2b — DUBINA UNUTAR STRANICE IDE PRIJE DUBINE MEĐU STRANICAMA. Browse ima vlastiti
    // drill-down (fakultet → smjer → godina → predmeti) koji NE stvara unose u povijesti,
    // jer se ne mijenja stranica nego samo njezin sadržaj. Da globalni „natrag" to ne zna,
    // s razine „predmeti" izletio bi ravno s browsea i preskočio tri razine kroz koje je
    // korisnik upravo prošao. `browseBack()` na vrhunskoj razini vraća poziv ovamo, pa
    // rekurzija staje.
    if (!rezervni && AppState.nav.page === 'browse' && typeof browseState !== 'undefined'
        && browseState.level && browseState.level !== 'faculties') {
        browseBack();
        return;
    }
    // Iza nas stoji NAŠ unos → koristi pravu povijest. Time „natrag" u aplikaciji i
    // sistemska gesta natrag konačno govore isto; do K2a su se razilazili.
    if (dubinaPovijesti > 0 && history && typeof history.back === 'function') {
        history.back();
        return;
    }
    // Bez povijesti idemo GORE. Kretanje gore zamjenjuje unos (v. gurniUnos) -- inace
    // bi si samo stvorilo povratni unos i sljedeci natrag bi pao natrag u dijete.
    zamijeniSljedeciUnos = true;
    if (rezervni) { navigateTo(rezervni, {}); return; }
    const r = roditeljOd(AppState.nav.page, AppState.nav);
    navigateTo(r.page, r.data);
}

/* ═══════════════════════════════════════════════════════════════════════
   K2b — JEDNA GORNJA TRAKA (spec §8)

   Mrvica se NE gradi iz vlastite tablice nego se PENJE kroz `roditeljOd()` —
   istu funkciju koja pogoni „natrag". To nije ušteda koda nego jedina brana
   protiv razilaženja: put koji mrvica pokazuje i put kojim gumb vodi ne mogu
   se raziĆi ako su isti izraz. (Do K2b su tri paralelna modela vraćanja i
   proizvela BUG-026 i BUG-027 — dva zapisa o istoj stvari.)

   ⚠️ NIŠTA OVDJE NE IDE KROZ `innerHTML`. Nazivi materijala su KORISNIČKI
   tekst, a mrvica je nova površina koja ga prikazuje. Umjesto da se oslanjamo
   na escape (granica #3, BUG-025), gradimo čvorove i pišemo u `textContent` —
   tekst tad ne može biti markup, pa nema što ni pobjeći.
   ═══════════════════════════════════════════════════════════════════════ */

/** Prijevod s rezervnim tekstom; `t()` vraća KLJUČ kad prijevoda nema. */
function _pt(key, fb) {
    if (typeof window.t === 'function') { const s = window.t(key); if (s && s !== key) return s; }
    return fb;
}

/** Naziv predmeta iz karte koja pokriva OBA izvora — katalog i `node:` materijale. */
function _nazivPredmeta(id) {
    if (typeof subjectDataMap === 'undefined' || !id) return '';
    const s = subjectDataMap[id];
    return (s && s.name) ? s.name : '';
}

function _nazivLekcije(subjectId, lessonId) {
    if (typeof subjectDataMap === 'undefined' || !subjectId || !lessonId) return '';
    const s = subjectDataMap[subjectId];
    if (!s || !Array.isArray(s.lessons)) return '';
    const l = s.lessons.find((x) => x && x.id === lessonId);
    return (l && l.name) ? l.name : '';
}

/** Kako se stranica ZOVE u mrvici. Prazan naziv znači „preskoči" (nema što pokazati). */
function nazivStranice(page, nav) {
    switch (page) {
        case 'browse':    return _pt('topbar.subjects', 'Subjects');
        case 'materials': return _pt('materials.title', 'My materials');
        case 'profile':   return _pt('profile.title', 'My Profile');
        case 'about':     return _pt('topbar.about', 'About');
        case 'rokovi':    return _pt('rokovi.title', 'Deadlines');
        case 'skola':     return _pt('skola.title', 'School');
        case 'zajednica': return _pt('mreza.title', 'Community');
        case 'korisnik':  return _pt('mreza.profil.title', 'Profile');
        case 'lessons':   return _nazivPredmeta(nav && nav.subject) || _pt('topbar.subject', 'Subject');
        case 'study':     return _nazivLekcije(nav && nav.subject, nav && nav.lesson)
                              || _nazivPredmeta(nav && nav.subject)
                              || _pt('topbar.study', 'Study');
        default:          return '';
    }
}

/**
 * Lanac predaka od korijena do TRENUTNE stranice. Penje se `roditeljOd()`-om i staje na
 * landingu — landing je znak u traci, ne mrvica. Ograničeno na 8 koraka: hijerarhija je
 * duboka najviše 3, pa je sve preko toga ciklus, a ciklus ovdje ne smije zamrznuti stranicu.
 */
function lanacMrvica(page, nav) {
    const lanac = [];
    let p = page;
    let straza = 0;
    while (p && p !== 'landing' && straza < 8) {
        lanac.unshift(p);
        // Škola ima unutarnju dubinu (razred › predmet) koju crta `renderPathbar`; njezin „roditelj" je ona sama.
        if (p === 'skola' || p === 'zajednica') break;
        const r = roditeljOd(p, nav);
        p = r ? r.page : 'landing';
        straza += 1;
    }
    return lanac;
}

/** Kamo vodi klik na mrvicu — isti opis rute koji `navigateTo` očekuje. */
function _odredisteMrvice(page, nav) {
    if (page === 'lessons') return { page: 'lessons', data: { subject: (nav && nav.subject) || '' } };
    return { page: page, data: {} };
}

/**
 * T2 — DUBINA KATALOGA U MRVICI. Do T2 je katalog u traci imao jednu jedinu mrvicu
 * („Predmeti"), dok je pravi položaj (fakultet › smjer › godina) živio u zaglavlju
 * stranice. Bila su to **dva prikaza istog puta na istom ekranu**, u različitoj mjeri
 * detalja — a zaglavlje je za to trošilo 140 px, odnosno 54 % iPhonea SE zajedno s
 * trakom i putanjom. Sada put postoji **jednom**, i to ondje gdje mu je mjesto.
 *
 * Vraća stavke `{ naziv, razina }`; posljednja je uvijek trenutna razina.
 */
function _mrviceKataloga() {
    const korijen = { naziv: _pt('topbar.subjects', 'Subjects'), razina: 'faculties' };
    if (typeof SokratCatalog === 'undefined' || typeof browseState === 'undefined' || !browseState) return [korijen];

    const stavke = [korijen];
    const razina = browseState.level;
    if (razina === 'faculties') return stavke;

    // ⚠️ `shortName` prije `name`: puni pravni naziv fakulteta ima 65 znakova i u mrvicu
    // ne stane ni na jednom telefonu. Kartica fakulteta i dalje pokazuje pun naziv.
    const f = SokratCatalog.faculties().find((x) => x.id === browseState.facultyId);
    stavke.push({ naziv: (f && (f.shortName || f.name)) || _pt('browse.trail.faculty', 'Faculty'), razina: 'programs' });
    if (razina === 'programs') return stavke;

    const p = SokratCatalog.getProgram(browseState.programId);
    stavke.push({ naziv: (p && p.name) || _pt('browse.trail.program', 'Program'), razina: 'years' });
    if (razina === 'years') return stavke;

    stavke.push({
        naziv: _yearFmt('year.name', browseState.year),
        razina: 'subjects'
    });
    return stavke;
}

/**
 * Nacrtaj drugi red. Zove se iz `navigateTo` NAKON što je stanje postavljeno, jer nazivi
 * (predmet, lekcija, materijal) dolaze iz stanja koje `navigateTo` tek upisuje.
 */
function renderPathbar() {
    const traka = document.getElementById('pathbar');
    const spremnik = document.getElementById('crumbs');
    if (!traka || !spremnik) return;

    const nav = (typeof AppState !== 'undefined' && AppState.nav) ? AppState.nav : {};
    const page = nav.page || 'landing';

    // Landing nema položaj — nema kamo „gore". Klasa gasi i visinu (`--pathbar-h: 0`),
    // pa sekcije ne oduzimaju prostor koji se ne crta. Početna je vrh isto: ima vlastiti veliki
    // naslov i odredište u traci, pa bi drugi red samo ponovio isto ime.
    const bezPutanje = page === 'landing' || page === 'pocetna';
    document.body.classList.toggle('no-pathbar', bezPutanje);
    document.body.classList.toggle('on-landing', page === 'landing');
    if (bezPutanje) { spremnik.textContent = ''; return; }

    // T2 — od lanca STRANICA do lanca STAVKI. Katalog se razmotava u svoje razine, ali
    // **samo dok smo NA njemu**: kad korisnik ode na lekciju ili u učenje, međurazine
    // (fakultet › smjer › godina) više nisu njegov položaj nego povijest putovanja, a
    // „Predmeti" ga i dalje vraćaju točno onamo gdje je stao (`browseState` se pamti).
    // Bez tog reza lanac bi na učenju imao ŠEST mrvica, koje se na 320 px svedu na niz
    // kvačica — a gate koji prijavljuje šum se isključi, kao i mrvica koju nitko ne čita.
    const stavke = [];
    lanacMrvica(page, nav).forEach((p) => {
        if (p === 'browse' && page === 'browse') {
            _mrviceKataloga().forEach((k) => {
                stavke.push({
                    naziv: k.naziv,
                    klik: () => { browseNaRazinu(k.razina); }
                });
            });
            return;
        }
        if (p === 'zajednica' && page === 'korisnik') {
            stavke.push({ naziv: _pt('mreza.title', 'Community'), klik: () => { navigateTo('zajednica', {}); } });
            return;
        }
        if (p === 'zajednica') {
            // Predmeti › <predmet> › Zajednica (› Materijal). Naslov objave je h1 stranice; u mrvici bi bio odrezan
            // (phone ⑤). Na učenju iz snimke naslov nosi mrvica učenja.
            const meta = (page === 'study' && typeof subjectDataMap !== 'undefined') ? subjectDataMap[nav.subject] : null;
            const predmet = meta && meta._objava ? meta._predmet : zajednicaStanje.predmet;
            const pred = typeof SokratCatalog !== 'undefined' ? SokratCatalog.getSubject(predmet) : null;
            // Popis zajednica (bez predmeta) ima samo sebe; neispravan predmet zadržava put do kataloga.
            if (page === 'zajednica' && !predmet) { stavke.push({ naziv: _pt('mreza.title', 'Community'), klik: () => { navigateTo('zajednica', {}); } }); return; }
            stavke.push({ naziv: _pt('topbar.subjects', 'Subjects'), klik: () => { navigateTo('browse', {}); } });
            if (pred) {
                stavke.push({ naziv: pred.name, klik: () => { navigateTo('lessons', { subject: predmet }); } });
                stavke.push({ naziv: _pt('mreza.title', 'Community'), klik: () => { navigateTo('zajednica', { predmet: predmet }); } });
                const id = page === 'zajednica' ? zajednicaStanje.objava : null;
                if (id) stavke.push({ naziv: _pt('mreza.post', 'Material'), klik: () => { navigateTo('zajednica', { predmet: predmet, objava: id }); } });
                const rasprava = page === 'zajednica' ? zajednicaStanje.rasprava : null;
                if (rasprava) stavke.push({ naziv: _pt('mreza.rasprava.tab', 'Discussion'), klik: () => { navigateTo('zajednica', { predmet: predmet, rasprava: true }); } });
                if (typeof rasprava === 'string') stavke.push({ naziv: _pt('mreza.rasprava.thread', 'Topic'), klik: () => { navigateTo('zajednica', { predmet: predmet, rasprava: rasprava }); } });
            }
            return;
        }
        if (p === 'skola') {
            // Škola › 4. razred › Matematika: svaka razina vodi na sebe (nazivi iz kataloga, `textContent`).
            stavke.push({ naziv: nazivStranice('skola', nav), klik: () => { navigateTo('skola', {}); } });
            const razred = skolaStanje.grade ? SokratCatalog.schoolGrade(skolaStanje.grade) : null;
            if (razred) {
                stavke.push({ naziv: razred.name, klik: () => { navigateTo('skola', { grade: String(razred.grade) }); } });
                const pred = skolaStanje.slug ? SokratCatalog.schoolSubject(razred.grade, skolaStanje.slug) : null;
                if (pred) stavke.push({ naziv: pred.name, klik: () => { navigateTo('skola', { grade: String(razred.grade), slug: pred.slug }); } });
            }
            return;
        }
        const naziv = nazivStranice(p, nav);
        if (!naziv) return;
        const cilj = _odredisteMrvice(p, nav);
        stavke.push({ naziv: naziv, klik: () => { navigateTo(cilj.page, cilj.data); } });
    });

    spremnik.textContent = '';

    stavke.forEach((s, i) => {
        const zadnji = i === stavke.length - 1;
        const naziv = s.naziv;
        if (!naziv) return;

        if (i > 0) {
            const sep = document.createElement('span');
            sep.className = 'crumb-sep';
            sep.setAttribute('aria-hidden', 'true');
            sep.textContent = '›';
            spremnik.appendChild(sep);
        }

        if (zadnji) {
            // Gdje JESMO — nije gumb, jer nema kamo voditi.
            const ovdje = document.createElement('span');
            ovdje.className = 'crumb crumb-current';
            ovdje.setAttribute('aria-current', 'page');
            ovdje.textContent = naziv;
            spremnik.appendChild(ovdje);
            return;
        }

        const gumb = document.createElement('button');
        gumb.type = 'button';
        gumb.className = 'crumb';
        gumb.textContent = naziv;
        gumb.addEventListener('click', s.klik);
        spremnik.appendChild(gumb);
    });

    // ⚠️ Mrvica se skrola vodoravno, a novi sadržaj dolazi ZDESNA — bez ovoga bi na uskom
    // ekranu ostala prikazana lijeva strana lanca (preci), dok je trenutna razina, jedina
    // koja odgovara na pitanje „gdje sam?", ostala izvan ekrana. Preci se doduše i stišću
    // (v. `.crumb` u topbar.css), ali ovo je druga brana za slučaj da ni to ne dostaje.
    spremnik.scrollLeft = spremnik.scrollWidth;

    // T2: označavanje odredišta u traci je OBRISANO jer traka više nema nijedno odredište
    // („Predmeti" su otišli 2026-08-19, „Moji materijali" u T2). `aria-current` je bio
    // vezan uz gumbe kojih nema; položaj sada nosi isključivo mrvica, koja `aria-current`
    // stavlja na svoju zadnju stavku.
}

/** Ožiči traku. Znak je jedini ulaz koji nema postojeću kuku. */
function initTopbar() {
    const dom = document.getElementById('topbarHome');
    if (dom) dom.addEventListener('click', (e) => { e.preventDefault(); navigateTo('landing'); });

    const zajednica = document.getElementById('topbarCommunity');
    if (zajednica) zajednica.addEventListener('click', () => { navigateTo('zajednica', {}); });

    const natrag = document.getElementById('pathbarBack');
    if (natrag) natrag.addEventListener('click', () => { goBack(); });

    // DONJA TRAKA (telefon): prave adrese, ali klik ide kroz `navigateTo` (jedini upisivač povijesti).
    document.querySelectorAll('#donjaTraka [data-traka]').forEach((a) => {
        a.addEventListener('click', (e) => {
            e.preventDefault();
            const cilj = a.getAttribute('data-traka');
            // Profil je isto što gumb računa u traci: gost → prijava, prijavljen → profil.
            if (cilj === 'profile') { const g = document.getElementById('authNavBtn'); if (g) g.click(); return; }
            if (cilj === 'browse' && AppState.nav.page === 'browse') { enterBrowse(); return; }
            navigateTo(cilj, {});
        });
    });
}

/** Koje odredište donje trake pripada stranici; stranice izvan popisa ne označavaju ništa. */
const TRAKA_ODREDISTE = {
    pocetna: 'pocetna', browse: 'browse', lessons: 'browse', zajednica: 'browse',
    materials: 'materials', profile: 'profile'
};
function oznaciTraku(page) {
    document.querySelectorAll('#donjaTraka [data-traka]').forEach((a) => {
        if (a.getAttribute('data-traka') === TRAKA_ODREDISTE[page]) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
    });
}

/**
 * Primjenjuje adresu na aplikaciju. `async` jer subjekt iz URL-a treba provjeriti.
 *
 * ⚠️ URL JE NEPOVJERLJIVIJI ULAZ OD `localStorage`-a, ne manje. Spremljena pozicija je
 * bar nekad bila valjana na ovom uređaju; adresa može imenovati **tuđi ili obrisan**
 * čvor jer ju je netko utipkao ili poslao. Zato ide kroz `isSubjectOpenable()` — isti
 * čuvar koji je zatvorio BUG-023.
 */
async function applyRoute(route) {
    if (!route) return false;
    const d = route.data || {};

    if (d.subject && !(await isSubjectOpenable(d.subject))) {
        // Nepoznat subjekt: ostani gdje jesi i očisti adresu, umjesto prazne stranice
        // koja izgleda kao da je gradivo nestalo (BUG-023).
        if (history && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
        return false;
    }
    // Sekcija se provjerava po TIPKI KOJA POSTOJI, ne po prepisanom popisu — popis bi se
    // razišao sa sučeljem čim neki mod dođe ili ode (ADR-027).
    // ⚠️ Usporedbom preko `dataset`, NE sastavljanjem selektora: `d.section` dolazi iz
    // adrese, pa bi ulazio u niz selektora — isti razred kao tekst iz podataka u `innerHTML`.
    if (route.page === 'study' && d.section && d.section !== 'home') {
        const modovi = Array.prototype.slice.call(document.querySelectorAll('.study-nav-btn'));
        if (!modovi.some(function (b) { return b.dataset.section === d.section; })) d.section = 'home';
    }
    // Natrag/Naprijed unutar već učitane lekcije samo prebacuje mod: AppState.quiz i DOM kviza
    // ostaju netaknuti, pa nedovršeni kviz preživi (nema reinicijalizacije lekcije).
    if (route.page === 'study' && AppState.nav.page === 'study' && ucitanaLekcija &&
        ucitanaLekcija === d.subject + '|' + d.lesson) {
        switchSection(d.section || 'home');
        return true;
    }
    navigateTo(route.page, d);
    return true;
}

/** Vezuje „natrag"/„naprijed" i ručnu izmjenu adrese. */
function initRouter() {
    // `popstate` = sistemska gesta natrag/naprijed (uklj. Androidov gumb).
    window.addEventListener('popstate', function (e) {
        // ⚠️ Dubina se ČITA iz unosa, ne dekrementira brojačem: `popstate` okida i pri koraku
        // NAPRIJED, pa bi brojač nakon naprijed-natrag lagao i „natrag" bi počeo izlaziti
        // sa stranice. Unos bez naše oznake = tuđi/početni → dubina 0.
        dubinaPovijesti = (e && e.state && typeof e.state.sokratDubina === 'number') ? e.state.sokratDubina : 0;
        const route = parseRoute(location.hash);
        // Golo sidro ili prazan hash u povijesti znači „bili smo na landingu".
        applyRoute(route || { page: 'landing', data: {} });
    });

    // `hashchange` = netko je adresu izmijenio rukom ili došao izvana. Vlastiti upisi
    // idu kroz `pushState`/`replaceState`, koji ovo NE okidaju.
    window.addEventListener('hashchange', function () {
        const route = parseRoute(location.hash);
        if (route) applyRoute(route);
    });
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

// ========== ŽIVA KARTICA IGRE NA NASLOVNICI (IGRA faza 3, cigla 3/5) ==========
// Paket `igra` se na naslovnici NE učitava (check:budget), pa ovo je mali neovisni kod: jedan RPC
// `game_landing`, keš 5 min u sessionStorage. Bez podataka kartica ostaje kakva je (href `#/igra`).
const IGRA_NASL_KES = 'sokrat-igra-naslovnica';
const IGRA_NASL_TTL = 5 * 60 * 1000;
let _igraNaslOdgovor = null;   // zadnji uspješan odgovor (i kad sessionStorage baca)

// `sokrat-last-position` na naslovnici postaje {page:'landing', subject:null}, pa se predmet zadnjeg
// učenja prije toga prepiše u vlastiti ključ (čita ga samo kartica igre; nastavak učenja ne mijenjamo).
function zapamtiZadnjeUcenje() {
    try {
        const pos = JSON.parse(localStorage.getItem('sokrat-last-position')) || {};
        if (pos.subject) localStorage.setItem('sokrat-igra-ucenje', String(pos.subject));
    } catch (e) { /* nema pohrane */ }
}

function _igraNaslPredmet() {
    const uKatalogu = (id) => id && typeof SokratCatalog !== 'undefined' && SokratCatalog.getSubject(id) ? id : null;
    try {
        const p = JSON.parse(localStorage.getItem('sokrat-igra')) || {};
        const zadnji = [p.zadnji]
            .concat(Object.keys(p.nedavno || {}).reverse(), Object.keys(p.rekord || {}).reverse())
            .map(uKatalogu).filter(Boolean)[0];
        if (zadnji) return zadnji;
    } catch (e) { /* kvar pohrane = nema povijesti */ }
    try {
        const pos = JSON.parse(localStorage.getItem('sokrat-last-position')) || {};
        return uKatalogu(pos.subject) || uKatalogu(localStorage.getItem('sokrat-igra-ucenje'));
    } catch (e) { return null; }
}

// Keš vrijedi samo za isti `p_subject` koji je poslan i dok nije istekao.
function _igraNaslKes(predmet) {
    const svjež = (k) => k && k.at && Date.now() - k.at < IGRA_NASL_TTL && k.p === predmet;
    try {
        const k = JSON.parse(sessionStorage.getItem(IGRA_NASL_KES));
        return svjež(k) ? k : null;   // zapis odsutan = nema keša (memorija se NE koristi)
    } catch (e) { /* sessionStorage baca → memorijska kopija */ }
    return svjež(_igraNaslOdgovor) ? _igraNaslOdgovor : null;
}
// Kraj igre: stanje dana se promijenilo, pa se ni memorijska kopija ne smije više crtati.
document.addEventListener('sokrat:igra-kraj', () => {
    _igraNaslOdgovor = null;
    try { sessionStorage.removeItem(IGRA_NASL_KES); } catch (e) { /* bez keša */ }
});

function _igraNaslKlijent(ms) {
    return new Promise((ok) => {
        const rok = Date.now() + ms;
        (function provjeri() {
            const c = typeof SokratAuth !== 'undefined' && SokratAuth.getClient ? SokratAuth.getClient() : null;
            if (c) return ok(c);
            if (typeof SokratAuth === 'undefined' || Date.now() > rok) return ok(null);
            setTimeout(provjeri, 100);
        })();
    });
}

function _igraNaslMnozina(n) {
    const hr = typeof getUiLang === 'function' && getUiLang() === 'hr';
    let k = 'other';
    if (hr) {
        if (n % 10 === 1 && n % 100 !== 11) k = 'one';
        else if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) k = 'few';
    } else if (n === 1) k = 'one';
    return _t('landing.igra.danas.' + k).replace('{n}', n);
}

function _igraNaslNacrtaj(d) {
    const kartica = document.getElementById('landingIgra');
    if (!kartica) return;
    const stari = kartica.querySelector('.hero-igra-uzivo');
    if (stari) stari.remove();
    kartica.setAttribute('href', '#/igra');
    if (!d || !d.predmet || !(d.igraca_danas > 0)) return;
    const sub = typeof SokratCatalog !== 'undefined' ? SokratCatalog.getSubject(d.predmet) : null;
    const uzivo = document.createElement('div');
    uzivo.className = 'hero-igra-uzivo';
    const mk = (cls, txt) => { const e = document.createElement('span'); e.className = cls; e.textContent = txt; return e; };
    uzivo.appendChild(mk('hero-igra-danas', _igraNaslMnozina(d.igraca_danas)));
    uzivo.appendChild(mk('hero-igra-predmet', (sub && sub.name) || d.predmet));
    const top = Array.isArray(d.top) ? d.top.slice(0, 3) : [];
    if (top.length) {
        const ol = document.createElement('ol');
        ol.className = 'hero-igra-top';
        top.forEach((r) => {
            const li = document.createElement('li');
            // Ime po pravilu ljestvice (g3c, Leon 22.12.): nadimak, a bez njega „Igrač".
            const ime = (typeof r.ime === 'string' && r.ime) ? r.ime : _t('igra.player');
            li.textContent = r.mjesto + '. ' + ime + ' · ' + r.km + ' km';
            ol.appendChild(li);
        });
        uzivo.appendChild(ol);
    }
    uzivo.appendChild(mk('hero-igra-cta', _t('landing.igra.cta')));
    const tekst = kartica.querySelector('.hero-igra-tekst');
    (tekst || kartica).appendChild(uzivo);
    kartica.setAttribute('href', '#/igra/' + encodeURIComponent(d.predmet));
}

let _igraNaslBroj = 0;
function osvjeziIgruNaslovnice() {
    const moj = ++_igraNaslBroj;
    const predmet = _igraNaslPredmet();
    const kes = _igraNaslKes(predmet);
    if (kes) { _igraNaslNacrtaj(kes.d); return; }
    _igraNaslKlijent(3000).then((klijent) => {
        // Klijent zna stići i 3 s kasnije: tko je u međuvremenu otišao s naslovnice (npr. dijete u
        // `#/skola`, gdje se bazu NE zove — tests/skola.spec.js), ne šalje ništa.
        if (!klijent || moj !== _igraNaslBroj || AppState.nav.page !== 'landing') return null;
        return klijent.rpc('game_landing', { p_subject: predmet }).then((r) => {
            if (!r || r.error || !r.data || typeof r.data !== 'object') return null;
            const zapis = { at: Date.now(), p: predmet, d: r.data };
            _igraNaslOdgovor = zapis;
            try { sessionStorage.setItem(IGRA_NASL_KES, JSON.stringify(zapis)); } catch (e) { /* radi bez keša */ }
            return zapis;
        });
    }).then((zapis) => { if (zapis && moj === _igraNaslBroj) _igraNaslNacrtaj(zapis.d); })
      .catch(() => { /* kartica ostaje kakva je */ });
}
document.addEventListener('sokrat:lang', () => {
    // iz zadnjeg odgovora u memoriji, bez provjere isteka (samo precrtava tekst)
    if (_igraNaslOdgovor && document.querySelector('#landingIgra .hero-igra-uzivo')) _igraNaslNacrtaj(_igraNaslOdgovor.d);
});

/**
 * Svi predmeti do kojih posjetitelj MOŽE doći, kroz sve programe (Leon, 2026-08-09).
 *
 * Landing je dotad brojao samo primarni (EN) program → pisalo je 17, a platforma ih ima 22
 * (17 EN + 5 HR). HR predmeti su zaseban program (ADR-012, klon-program), ne prijevod u istom —
 * pa ih brojanje jednog programa nije vidjelo.
 *
 * Broji se preko programa, a ne `SOKRAT_CATALOG.subjects.length`, da predmet koji nije nigdje
 * smješten (pa mu se ne može doći) ne bi napuhao brojku. Deduplicira se po id-u jer isti predmet
 * smije stajati u više programa (vezni predmeti 1. godine, ADR-022).
 */
function allReachableSubjects() {
    if (typeof SokratCatalog === 'undefined' || typeof SOKRAT_CATALOG === 'undefined') return [];
    const seen = Object.create(null);
    const out = [];
    (SOKRAT_CATALOG.faculties || []).forEach((f) => {
        (f.programs || []).forEach((p) => {
            SokratCatalog.subjectsOf(p.id).forEach((s) => {
                if (s && s.id && !seen[s.id]) { seen[s.id] = true; out.push(s); }
            });
        });
    });
    return out;
}

// i18n kratice za dinamički renderirane stringove (browse/landing kartice)
function _t(key, fallback) { return (typeof t === 'function') ? t(key) : (fallback != null ? fallback : key); }
// Nazivi godina studija po jeziku sučelja (`year.*` u i18n.js). Prije je ovdje stajalo
// `_hr()` — dvojezično grananje, koje bi svaki novi jezik tiho slalo na engleski.
// `{ord}` = engleski redni broj (1st, 2nd …), `{n}` = broj.
function _yearFmt(key, y) {
    const ordinal = ['', '1st', '2nd', '3rd', '4th', '5th', '6th'];
    return _t(key).replace('{ord}', ordinal[y] || (y + '.')).replace('{n}', y);
}
// jezično ispravna jedinica (1 vs množina)
function _unit(n, base) { return n + ' ' + _t('unit.' + base + (n === 1 ? '.1' : '.n')); }

// ========== BROWSE (drill-down: Faculty → Program → Year → Subject) ==========
// Sve se renderira IZ data/catalog.js. Dodavanjem fakulteta/smjera/godine/predmeta
// u catalog, kartice se AUTOMATSKI pojave — bez ikakve izmjene ovog koda.

let browseState = { level: 'faculties', facultyId: null, programId: null, year: null };

// HTML-escape (lokalni helper za browse renderere)
function browseEsc(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Pošten napredak po predmetu: best quiz score (0–100) iz spremljenog stanja.
function getSubjectProgress(storageKey) {
    try {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return { started: false, bestScore: 0 };
        const p = JSON.parse(raw);
        const best = (Array.isArray(p.quizScores) && p.quizScores.length)
            ? Math.max(...p.quizScores) : 0;
        const started = best > 0
            || (Array.isArray(p.flashcardsLearned) && p.flashcardsLearned.length > 0)
            || (p.fillSolved > 0);
        return { started, bestScore: best };
    } catch (e) {
        return { started: false, bestScore: 0 };
    }
}

// Ulaz u browse: uvijek kreni od vrha drill-downa (Fakulteti).
function enterBrowse() {
    browseState = { level: 'faculties', facultyId: null, programId: null, year: null };
    navigateTo('browse');
}

/**
 * T2 — JEDAN ulaz za promjenu razine kataloga: stanje, prikaz i MRVICA idu zajedno.
 *
 * ⚠️ Postoji jer je od T2 dubina drill-downa vidljiva u gornjoj traci. Do tada je svaka
 * promjena razine zvala samo `renderBrowse()`, pa bi mrvica ostala na zatečenoj razini —
 * i opet bismo imali dva prikaza istog puta koji se razilaze, što je K2b već jednom
 * platio (dva modela vraćanja → BUG-026 i BUG-027). Ovdje su spojeni u izraz, ne u
 * dogovor: tko mijenja razinu, mijenja je kroz ovu funkciju.
 */
function browseNaRazinu(razina, podaci) {
    const p = podaci || {};
    const s = browseState;
    if (razina === 'faculties') {
        browseState = { level: 'faculties', facultyId: null, programId: null, year: null };
    } else if (razina === 'programs') {
        browseState = { level: 'programs', facultyId: (p.facultyId != null ? p.facultyId : s.facultyId), programId: null, year: null };
    } else if (razina === 'years') {
        browseState = { level: 'years', facultyId: s.facultyId, programId: (p.programId != null ? p.programId : s.programId), year: null };
    } else if (razina === 'subjects') {
        browseState = { level: 'subjects', facultyId: s.facultyId, programId: s.programId, year: (p.year != null ? Number(p.year) : s.year) };
    } else {
        return;
    }
    // F1/8 ②: kartice nove razine dolaze na mjesto starih, pod isti nepomični miš — Leonov
    // točan scenarij (fakultet → smjer → godina). Ovo NIJE `navigateTo` (stranica ostaje
    // `browse`), pa pauza mora stajati i ovdje; sonda `hover-probe --profil=prelaz` mjeri baš ovo.
    pauzirajHover();
    renderBrowse();
    if (typeof renderPathbar === 'function') renderPathbar();
}

// Back gumb na browse stranici: korak unatrag kroz hijerarhiju.
function browseBack() {
    switch (browseState.level) {
        case 'subjects': browseNaRazinu('years'); break;
        case 'years':    browseNaRazinu('programs'); break;
        case 'programs': browseNaRazinu('faculties'); break;
        default:
            // Vrhunska razina browsea nema svoj roditelj u drill-downu -> izlazi kroz
            // zajednicki model (povijest, pa landing).
            goBack();
    }
}

/* ── C4b · SKELA BROWSEA U UTILITYJIMA ──────────────────────────────────────────
   Nizovi su DOSLOVNI i stoje na jednom mjestu. Doslovni jer Tailwind skenira izvor
   kao tekst: ime sastavljeno u runtimeu nikad ne vidi, pa bi pravilo izostalo iz izlaza
   (ADR-028, granica #5, brana `check:tailwind` #1). Na jednom mjestu jer isti raspored crtaju ČETIRI renderera
   (fakultet · smjer · godina · predmet) — prije C4b je `browse-grid` bio napisan
   pet puta, pa bi utility-niz bio pet kopija koje se raziđu prvom izmjenom.

   ⚠️ Semantička imena (`browse-grid`, `browse-empty`, …) OSTAJU uz utilityje: gađa ih
   delegacija klika niže u ovoj datoteci i 23 tvrdnje u `tests/browse.spec.js`. C4b seli
   STIL, ne imena — inače bi suita pozelenjela zato što više ništa ne nalazi (spec §5). */
const BROWSE_GRID = 'browse-grid grid min-w-0 grid-cols-1 gap-3.5 sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] sm:gap-4';
const BROWSE_SECTION_TITLE = 'browse-section-title mb-4 flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.6px] text-ink-2 after:h-px after:flex-1 after:bg-line after:content-[\'\']';

function browseEmpty(msg) {
    return `<div class="browse-empty px-4 py-12 text-center text-ink-2"><i class="fas fa-inbox mb-3 text-3xl opacity-60"></i><p>${browseEsc(msg)}</p></div>`;
}

function renderFacultyCards() {
    const fs = SokratCatalog.faculties();
    if (!fs.length) return browseEmpty(_t('browse.empty.faculties', 'No faculties yet.'));
    return `<div class="${BROWSE_GRID}">` + fs.map(f => {
        const n = SokratCatalog.programsOf(f.id).length;
        return `
            <button type="button" class="browse-card" data-browse="faculty" data-id="${browseEsc(f.id)}">
                <div class="browse-card-top">
                    <div class="browse-card-icon"><i class="fas fa-building-columns"></i></div>
                    <div class="browse-card-headings">
                        <div class="browse-card-title">${browseEsc(f.name)}</div>
                    </div>
                </div>
                <div class="browse-card-meta"><span><i class="fas fa-graduation-cap"></i> ${n} ${n === 1 ? 'program' : 'programs'}</span></div>
                <i class="fas fa-chevron-right browse-card-arrow"></i>
            </button>`;
    }).join('') + renderSchoolCards() + `</div>`;
}

/** „Škola" uz fakultete (vidljiva i gostima): obična poveznica na `#/skola`, bez prijave. Dječje područje. */
function renderSchoolCards() {
    return SokratCatalog.schools().map(sc => {
        const n = SokratCatalog.schoolGrades(sc.id).length;
        return `
            <a class="browse-card" href="#/skola" data-skola-ulaz="${browseEsc(sc.id)}">
                <div class="browse-card-top">
                    <div class="browse-card-icon"><i class="fas fa-school"></i></div>
                    <div class="browse-card-headings">
                        <div class="browse-card-title">${browseEsc(sc.name)}</div>
                    </div>
                </div>
                <div class="browse-card-meta"><span><i class="fas fa-child-reaching"></i> ${browseEsc(_t(n === 1 ? 'skola.grades.one' : 'skola.grades.other', 'Grades').replace('{n}', String(n)))}</span></div>
                <i class="fas fa-chevron-right browse-card-arrow"></i>
            </a>`;
    }).join('');
}

function renderProgramCards(facultyId) {
    const ps = SokratCatalog.programsOf(facultyId);
    if (!ps.length) return browseEmpty(_t('browse.empty.programs', 'No programs yet.'));
    return `<div class="${BROWSE_GRID}">` + ps.map(p => {
        const years = SokratCatalog.yearsOf(p.id).length;
        const subs = SokratCatalog.subjectsOf(p.id).length;
        return `
            <button type="button" class="browse-card" data-browse="program" data-id="${browseEsc(p.id)}">
                <div class="browse-card-top">
                    <div class="browse-card-icon"><i class="fas fa-graduation-cap"></i></div>
                    <div class="browse-card-headings">
                        <div class="browse-card-title">${browseEsc(p.name)}</div>
                    </div>
                </div>
                <div class="browse-card-meta">
                    <span><i class="fas fa-calendar-days"></i> ${_unit(years, 'year')}</span>
                    <span><i class="fas fa-book"></i> ${_unit(subs, 'subject')}</span>
                </div>
                <i class="fas fa-chevron-right browse-card-arrow"></i>
            </button>`;
    }).join('') + `</div>`;
}

function renderYearCards(programId) {
    const years = SokratCatalog.yearsOf(programId);
    if (!years.length) return browseEmpty(_t('browse.empty.years', 'No years yet.'));
    return `<div class="${BROWSE_GRID}">` + years.map(y => {
        const subs = SokratCatalog.subjectsOf(programId, y).length;
        const yearTitle = _yearFmt('year.ordinal', y);
        return `
            <button type="button" class="browse-card" data-browse="year" data-id="${y}">
                <div class="browse-card-top">
                    <div class="browse-card-icon is-year">${y}</div>
                    <div class="browse-card-headings">
                        <div class="browse-card-title">${yearTitle}</div>
                        <div class="browse-card-sub">${_t('browse.studyYear', 'Study year')} ${y}</div>
                    </div>
                </div>
                <div class="browse-card-meta"><span><i class="fas fa-book"></i> ${_unit(subs, 'subject')}</span></div>
                <i class="fas fa-chevron-right browse-card-arrow"></i>
            </button>`;
    }).join('') + `</div>`;
}

function subjectBrowseCard(s) {
    const grad = (Array.isArray(s.iconGradient) && s.iconGradient.length === 2)
        ? s.iconGradient : [s.color, s.color];
    const lessonCount = (s.lessons || []).length;
    const prog = getSubjectProgress(s.storageKey);
    const progressHtml = prog.started ? `
                <div class="browse-progress">
                    <div class="browse-progress-track"><div class="browse-progress-fill" style="width:${prog.bestScore}%"></div></div>
                    <span class="browse-progress-label">${prog.bestScore}%</span>
                </div>` : '';
    return `
            <button type="button" class="browse-card" data-browse="subject" data-id="${browseEsc(s.id)}" style="--card-accent:${browseEsc(grad[0])}">
                <div class="browse-card-top">
                    <div class="browse-card-icon" data-ink="${inkForTint(grad[0])}" style="background:linear-gradient(135deg, ${browseEsc(grad[0])}, ${browseEsc(grad[1])});">
                        <i class="fas ${browseEsc(s.icon)}"></i>
                    </div>
                    <div class="browse-card-headings">
                        <div class="browse-card-title">${browseEsc(s.name)}</div>
                        <div class="browse-card-sub">${_unit(lessonCount, 'lesson')}</div>
                    </div>
                </div>
                <div class="browse-card-desc">${browseEsc(s.description)}</div>
                ${progressHtml}
                <i class="fas fa-chevron-right browse-card-arrow"></i>
            </button>`;
}

function renderSubjectCards(programId, year) {
    const semesters = SokratCatalog.semestersOf(programId, year);
    if (!semesters.length) return browseEmpty(_t('browse.empty.subjects', 'No subjects yet.'));
    return semesters.map(sem => {
        const subs = SokratCatalog.subjectsOf(programId, year).filter(s => s.semester === sem);
        return `
            <section class="browse-section min-w-0">
                <h2 class="${BROWSE_SECTION_TITLE}">${_t('browse.semester', 'Semester')} ${sem}</h2>
                <div class="${BROWSE_GRID}">${subs.map(subjectBrowseCard).join('')}</div>
            </section>`;
    }).join('');
}

function renderBrowse() {
    if (typeof SokratCatalog === 'undefined') return;
    const grid = document.getElementById('browseGrid');
    const heading = document.getElementById('browseHeading');
    const intro = document.getElementById('browseIntro');
    if (!grid) return;

    // T2: `trail` se više ne ispisuje na stranici — položaj nosi mrvica u traci
    // (`_mrviceKataloga`). Varijabla je obrisana zajedno s `#browseBreadcrumb`; ostao je
    // samo `title`, koji je UPUTA („Odaberi smjer"), i seli u sadržaj gdje se smije
    // odskrolati.
    let html = '', title = '', introText = '';

    if (browseState.level === 'programs') {
        title = _t('browse.h.program', 'Choose your program');
        introText = _t('browse.i.program', 'Select your study program.');
        html = renderProgramCards(browseState.facultyId);
    } else if (browseState.level === 'years') {
        title = _t('browse.h.year', 'Choose your year');
        introText = _t('browse.i.year', 'Pick the study year you want to review.');
        html = renderYearCards(browseState.programId);
    } else if (browseState.level === 'subjects') {
        title = _yearFmt('year.subjects', browseState.year);
        introText = '';
        html = renderSubjectCards(browseState.programId, browseState.year);
    } else {
        // 'faculties' (default / entry)
        title = _t('browse.h.faculty', 'Choose your faculty');
        introText = _t('browse.i.faculty', 'Select your faculty to find your subjects.');
        html = renderFacultyCards();
    }

    if (heading) heading.textContent = title;
    if (intro) intro.textContent = introText;
    grid.innerHTML = html;
}

// Jedan delegirani click listener za sve browse kartice (veže se jednom).
function initBrowse() {
    const grid = document.getElementById('browseGrid');
    if (!grid || grid.dataset.bound === '1') return;
    grid.dataset.bound = '1';
    grid.addEventListener('click', (e) => {
        const card = e.target.closest('.browse-card');
        if (!card) return;
        const kind = card.dataset.browse;
        const id = card.dataset.id;
        if (kind === 'faculty') {
            browseNaRazinu('programs', { facultyId: id });
        } else if (kind === 'program') {
            browseNaRazinu('years', { programId: id });
        } else if (kind === 'year') {
            browseNaRazinu('subjects', { year: Number(id) });
        } else if (kind === 'subject') {
            navigateTo('lessons', { subject: id });
            return;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========== LANDING META (dynamic counts from catalog) ==========
// Drži landing brojeve usklađene s catalog-om: dodavanjem predmeta broj raste sam.
function renderLandingMeta() {
    if (typeof SOKRAT_CATALOG === 'undefined' || !Array.isArray(SOKRAT_CATALOG.subjects)) return;
    // Cijela platforma, ne samo EN program — vitrina ispod i dalje prikazuje primarni program.
    const count = allReachableSubjects().length;
    document.querySelectorAll('[data-meta="subjectCount"]').forEach((el) => {
        el.textContent = count;
    });
    // Ukupan broj pitanja (autogeneriran u data/landing-stats.js → window.SOKRAT_STATS). Fallback: ostavi HTML tekst.
    const stats = (typeof window !== 'undefined') ? window.SOKRAT_STATS : null;
    if (stats && typeof stats.questionCount === 'number' && stats.questionCount > 0) {
        const label = stats.questionCount.toLocaleString('en-US') + '+';
        document.querySelectorAll('[data-meta="questionCount"]').forEach((el) => {
            el.textContent = label;
        });
    }
}

// ========== LANDING SUBJECTS SHOWCASE (rendered from catalog) ==========
// `inkForTint` + TINT_INK_CROSSOVER žive u `js/utils.js` (globalno, jedna definicija).
// Do učitavanja po ruti su bili u `js/blocks-renderer.js`, a ovdje je stajao prečac na
// njega — što je značilo da vitrina na landingu vuče CIJELI renderer prije prvog kadra
// zbog jedne čiste funkcije. Povijest, izvod praga i brana koja ga preračunava
// (`check:contrast`) žive uz definiciju.

// Stanje filtra vitrine. Živi ovdje, a ne u `AppState`, jer ne preživljava odlazak s
// landinga: vrati li se posjetitelj, katalog počinje otvoren — to je namjerno.
const landingFilter = { q: '', program: '' };   // '' = svi programi

function _pretraziv(s, q) {
    const polja = [s.name, s.shortName, s.description].filter(Boolean).join(' ').toLowerCase();
    return polja.includes(q);
}

/** Predmeti koje vitrina trenutno pokazuje, po filtru i tražilici (ravan popis). */
function filteredLandingSubjects() {
    const q = landingFilter.q.trim().toLowerCase();
    const base = landingFilter.program
        ? ((typeof SokratCatalog !== 'undefined') ? SokratCatalog.subjectsOf(landingFilter.program) : [])
        : allReachableSubjects();
    return q ? base.filter((s) => _pretraziv(s, q)) : base;
}

/**
 * Isti popis, ali GRUPIRAN PO PROGRAMU — samo kad nije odabran nijedan program.
 *
 * ⚠️ POVOD JE NALAZ KOJI SE VIDIO TEK NA RENDERIRANOJ STRANICI, ne u brojkama.
 * HR program je po ADR-012 KLON EN-a, pa ravna mreža od 24 stavlja „Management" i
 * „Menadžment", „Tourism Economics" i „Ekonomika turizma" jedno do drugoga — SEDAM
 * takvih parova. Posjetitelj tad ne vidi 24 predmeta nego 17 i sedam ponavljanja:
 * točno po brojci, krivo po dojmu. Naslov programa parovima daje razlog.
 *
 * Predmet ide u PRVI program koji ga sadrži (vezni predmeti 1. godine stoje u više
 * programa, ADR-022) — inače bi grupiranje vratilo duplikate koje dedup baš uklanja.
 */
function groupedLandingSubjects() {
    const q = landingFilter.q.trim().toLowerCase();
    if (landingFilter.program || typeof SokratCatalog === 'undefined') return null;

    const uzet = Object.create(null);
    const grupe = [];
    (SOKRAT_CATALOG.faculties || []).forEach((f) => (f.programs || []).forEach((p) => {
        const svoji = SokratCatalog.subjectsOf(p.id).filter((s) => {
            if (!s || !s.id || uzet[s.id]) return false;
            uzet[s.id] = true;
            return true;
        }).filter((s) => !q || _pretraziv(s, q));
        if (svoji.length) grupe.push({ id: p.id, name: p.name, subjects: svoji });
    }));
    // Jedan program = nema što grupirati; naslov bi bio šum.
    return grupe.length > 1 ? grupe : null;
}

/**
 * Gumbi filtra po programu — CRTANI IZ KATALOGA, nikad iz zakucanog popisa.
 *
 * Isti razlog zbog kojeg se broj predmeta ne piše rukom: doda li se treći program,
 * ova traka ga dobije sama. Do 2026-08-16 je HR postojao u katalogu i bio nedohvatljiv
 * s landinga, pa su vrata pisala 24 a mreža nudila 17.
 */
function renderCatalogPrograms() {
    const wrap = document.getElementById('catalogPrograms');
    if (!wrap || typeof SOKRAT_CATALOG === 'undefined') return;
    const programi = [];
    (SOKRAT_CATALOG.faculties || []).forEach((f) => (f.programs || []).forEach((p) => {
        const n = (typeof SokratCatalog !== 'undefined') ? SokratCatalog.subjectsOf(p.id).length : 0;
        if (n > 0) programi.push({ id: p.id, name: p.name, n: n });
    }));
    // Gumb „svi" nosi ukupan broj kroz sve programe — istu brojku koju piše i hero.
    const svi = allReachableSubjects().length;
    const tipke = [{ id: '', name: _t('cat.all', 'All'), n: svi }].concat(programi);
    wrap.innerHTML = tipke.map((p) => `
        <button type="button" class="cat-program" data-program="${browseEsc(p.id)}"
                aria-pressed="${p.id === landingFilter.program ? 'true' : 'false'}">
            <span class="cat-program-name">${browseEsc(p.name)}</span>
            <span class="cat-program-n">${browseEsc(p.n)}</span>
        </button>`).join('');
}

/** Jedna pločica predmeta. Boja i ikona dolaze iz podatka → sve kroz `browseEsc`. */
function landingSubjectCard(s) {
    const grad = (Array.isArray(s.iconGradient) && s.iconGradient.length === 2)
        ? s.iconGradient : [s.color, s.color];
    const lessonCount = (s.lessons || []).length;
    return `
        <button type="button" class="landing-subject-card" data-landing-subject="${browseEsc(s.id)}" style="--card-accent:${browseEsc(grad[0])}">
            <div class="landing-subject-icon" data-ink="${inkForTint(grad[0])}" style="background:linear-gradient(135deg, ${browseEsc(grad[0])}, ${browseEsc(grad[1])});">
                <i class="fas ${browseEsc(s.icon)}"></i>
            </div>
            <div class="landing-subject-info">
                <h3>${browseEsc(s.name)}</h3>
                <p>${browseEsc(_yearFmt('year.name', s.year))} &middot; ${_unit(lessonCount, 'lesson')}</p>
            </div>
            <i class="fas fa-arrow-right landing-subject-arrow" aria-hidden="true"></i>
        </button>`;
}

// ➕ POSLJEDNJA PLOČICA (§7.13). Puna mreža čita kao ZATVOREN POPIS — ta jedna
// isprekidana pločica jedina kaže da platforma nije popis, i to bez ijedne riječi
// marketinga. Ide IZA POSLJEDNJEG predmeta, nikad na fiksnu poziciju.
function landingMakeCard() {
    return `
        <button type="button" class="landing-subject-card landing-subject-card--make" data-goto-materials>
            <div class="landing-subject-icon landing-subject-icon--make" aria-hidden="true">
                <i class="fas fa-plus"></i>
            </div>
            <div class="landing-subject-info">
                <h3>${browseEsc(_t('cat.make.t', 'Your subject'))}</h3>
                <p>${browseEsc(_t('cat.make.d', 'Not on the list? Write it yourself.'))}</p>
            </div>
            <i class="fas fa-arrow-right landing-subject-arrow" aria-hidden="true"></i>
        </button>`;
}

function renderLandingSubjects() {
    const wrap = document.getElementById('landingSubjects');
    if (!wrap || typeof SOKRAT_CATALOG === 'undefined' || !Array.isArray(SOKRAT_CATALOG.subjects)) return;
    const lista = filteredLandingSubjects();
    const grupe = groupedLandingSubjects();
    // ＋ pločica se ne prikazuje dok tražilica filtrira: „nema rezultata za X" pa ponuda
    // da napraviš svoj predmet je odgovor na pitanje koje nitko nije postavio.
    const pokaziPlus = !landingFilter.q.trim();

    if (grupe) {
        wrap.innerHTML = grupe.map((g, i) => `
            <h3 class="cat-group">${browseEsc(g.name)}</h3>
            <div class="landing-subjects-grid">
                ${g.subjects.map(landingSubjectCard).join('')}
                ${(pokaziPlus && i === grupe.length - 1) ? landingMakeCard() : ''}
            </div>`).join('');
    } else {
        wrap.innerHTML = `<div class="landing-subjects-grid">${
            lista.map(landingSubjectCard).join('') + (pokaziPlus ? landingMakeCard() : '')
        }</div>`;
    }

    const brojac = document.getElementById('catalogCount');
    if (brojac) {
        brojac.textContent = lista.length
            ? (landingFilter.q.trim() ? _unit(lista.length, 'subject') : '')
            : _t('cat.none', 'No subject matches that.');
    }
    // ⚠️ OVDJE SE NE SMIJE ZVATI `applyTranslations()`. Ona na kraju sama zove
    // `renderCatalogPrograms()` i `renderLandingSubjects()` (jer liste crtane preko
    // innerHTML ne hvataju `[data-i18n]`) → poziv odavde je IZRAVNA MEĐUSOBNA REKURZIJA
    // i ruši stranicu s „Maximum call stack size exceeded" pri svakom tipkanju u
    // tražilicu. Zato sav tekst ovdje ide kroz `_t()` inline, kao i ostale kartice.
}

// Delegirani click za showcase kartice (veže se jednom) → otvori lekcije predmeta.
function initLandingSubjects() {
    const wrap = document.getElementById('landingSubjects');
    if (wrap && wrap.dataset.bound !== '1') {
        wrap.dataset.bound = '1';
        wrap.addEventListener('click', (e) => {
            // ＋ pločica ide u vlastito gradivo; `data-goto-materials` hvata globalni
            // rukovatelj, pa je ovdje samo propuštamo dalje.
            if (e.target.closest('[data-goto-materials]')) return;
            const card = e.target.closest('[data-landing-subject]');
            if (!card) return;
            navigateTo('lessons', { subject: card.dataset.landingSubject });
        });
    }

    const trazilica = document.getElementById('catalogSearch');
    if (trazilica && trazilica.dataset.bound !== '1') {
        trazilica.dataset.bound = '1';
        trazilica.addEventListener('input', () => {
            landingFilter.q = trazilica.value || '';
            renderLandingSubjects();
        });
    }

    const programi = document.getElementById('catalogPrograms');
    if (programi && programi.dataset.bound !== '1') {
        programi.dataset.bound = '1';
        programi.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-program]');
            if (!btn) return;
            landingFilter.program = btn.dataset.program || '';
            renderCatalogPrograms();
            renderLandingSubjects();
        });
    }
}

// ========== HERO: ŽIVI PRIKAZ (C2) ==========
// ŽIVI PRIKAZ U HEROJU JE OBRISAN (spec §7.13, 2026-08-15).
//
// Leon ga je odbio kad ga je vidio: „samo uđeš na landing i vidiš tutorial kako se
// rade materijali je bez veze." Kvar nije bio u izvedbi nego u REDOSLIJEDU — hero je
// tražio od posjetitelja da RADI prije nego mu je dan razlog da mu je stalo.
//
// S njim su otišle i `landingT()` (nitko je više ne zove) te sve `demo.*` i18n-poruke.
// ⚠️ Ako se ikad vrati BILO KAKAV unos posjetitelja na landing, vraća se i pravilo koje
// je ovdje vrijedilo: NIJEDAN `innerHTML`, samo `textContent`/`createElement`. To je
// jače od escapea — BUG-025 se dogodio točno ondje gdje je escape izostao.

// ========== LESSONS PAGE ==========
function renderLessonsPage(subjectId) {
    const subject = subjectDataMap[subjectId];
    if (!subject) return;

    document.getElementById('currentSubjectTitle').textContent = subject.name;
    document.getElementById('subjectDescription').textContent = subject.description;
    const uvod = document.querySelector('.lessons-intro');
    if (uvod) uvod.style.setProperty('--tile-color', subject.color || '');

    // P1 (POLICA): „skini ovaj predmet na uređaj". Montira se pri SVAKOM renderu jer
    // stanje ovisi o UREĐAJU, ne o predmetu — isti predmet je na jednom telefonu skinut,
    // na drugom nije. Modul se tiho ne montira ako preglednik nema Cache Storage.
    // Od učitavanja po ruti stiže sa svojim paketom; kontrola se docrta kad stigne, a
    // popis lekcija se zbog nje ne čeka.
    SokratLoad.paket('polica').then(function () {
        if (window.SokratOffline) window.SokratOffline.mount(document.getElementById('offlineControl'), subjectId);
    }).catch(function (e) { console.warn('[loader]', e); });

    // IGRA: ulaz s predmeta (adresa je prava, pa radi i „otvori u novoj kartici").
    const ulaz = document.getElementById('igraUlaz');
    if (ulaz) {
        ulaz.href = '#/igra/' + encodeURIComponent(subjectId);
        ulaz.hidden = String(subjectId).indexOf('node:') === 0;
        ulaz.onclick = function (e) { e.preventDefault(); navigateTo('igra', { subject: subjectId }); };
    }

    // MREŽA 2/6: ulaz u zajednicu predmeta (samo predmeti kataloga).
    const zaj = document.getElementById('zajednicaUlaz');
    if (zaj) {
        zaj.hidden = typeof SokratCatalog === 'undefined' || !SokratCatalog.getSubject(subjectId);
        zaj.href = routeFor('zajednica', { predmet: subjectId });
        zaj.onclick = function (e) { e.preventDefault(); navigateTo('zajednica', { predmet: subjectId }); };
    }

    const grid = document.getElementById('lessonsGrid');
    grid.innerHTML = '';

    subject.lessons.forEach((lesson, index) => {
        // Data-driven: lekcija bez mapiranja u catalog.content.resolve = coming soon.
        const isComingSoon = (typeof SokratCatalog !== 'undefined')
            ? SokratCatalog.isLessonComingSoon(subjectId, lesson.id)
            : (lesson.id === 'second-midterm');

        // ── BUG-032 ───────────────────────────────────────────────────────────────────
        // Kartica je do 2026-08-24 bila `<div>` sa slušačem klika: tipkovnica je nije mogla
        // fokusirati, čitač ekrana ju je čitao kao običan tekst, a ovo je JEDINI put u svaku
        // lekciju kataloga. Nijedna brana to nije vidjela jer sve traže KONTROLU — a kvar je
        // bio u tome što kontrole nema (phone-brana je zato `lessons` prijavljivala kao ekran
        // bez ijedne dohvatljive kontrole, tvrdnja ④).
        //
        // ELEMENT SLIJEDI POSLJEDICU, ne izgled: lekcija koja se DA otvoriti je `<a>` s pravom
        // adresom (K1 joj ju je već dao, pa je i dijeljiva i otvoriva u novoj kartici), a ona
        // koja se ne da nije poveznica nego `<button>` — ne vodi nikamo, nego objašnjava zašto.
        // Klik se presreće, kao kod loga u traci: `navigateTo` mora ostati jedini upisivač
        // povijesti, inače `dubinaPovijesti` (K2a) prestane vrijediti.
        const card = document.createElement(isComingSoon ? 'button' : 'a');
        card.className = 'lesson-card' + (isComingSoon ? ' lesson-card--soon' : '');
        if (isComingSoon) card.type = 'button';
        else card.href = routeFor('study', { subject: subjectId, lesson: lesson.id, section: 'home' });

        // ⚠️ Tekst iz podataka ide kroz `textContent`, ne kroz `innerHTML`. Escape (BUG-025)
        // ovdje time ne treba jer se opasnost NE MOŽE pojaviti — to je jača obrana od ispravnog
        // escapea, koji vrijedi dok ga se netko sjeti pozvati.
        const num = document.createElement('div');
        num.className = 'lesson-number';
        num.textContent = String(index + 1);

        const info = document.createElement('div');
        info.className = 'lesson-info';
        const naslov = document.createElement('h3');
        naslov.textContent = lesson.name || '';
        const opis = document.createElement('p');
        opis.textContent = lesson.description || '';
        info.appendChild(naslov);
        info.appendChild(opis);

        // Strelica/sat su UKRAS — ime kontrole ih ne smije sadržavati.
        const strelica = document.createElement('i');
        strelica.className = (isComingSoon ? 'fas fa-clock' : 'fas fa-chevron-right') + ' lesson-arrow';
        strelica.setAttribute('aria-hidden', 'true');

        card.appendChild(num);
        card.appendChild(info);
        card.appendChild(strelica);

        if (isComingSoon) {
            // Stanje mora ući u IME kontrole: toast objašnjava tek POSLIJE klika, a odluka
            // „vrijedi li mi ovo otvoriti" pada prije njega. Vidljivo je ionako (sat + prigušenje).
            const oznaka = document.createElement('span');
            oznaka.className = 'visually-hidden';
            oznaka.textContent = ' (' + (window.t ? t('lesson.comingSoonBadge') : 'coming soon') + ')';
            card.appendChild(oznaka);
            card.addEventListener('click', () => {
                showToast(window.t ? t('toast.comingSoon') : 'Second Midterm is coming soon.');
            });
        } else {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                navigateTo('study', { subject: subjectId, lesson: lesson.id });
            });
        }
        grid.appendChild(card);
    });
}

// ========== STUDY PAGE INIT ==========
function showStudyLoading(on) {
    const el = document.getElementById('studyLoading');
    if (el) el.hidden = !on;
}

// Show/hide a paired (desktop + mobile) nav button.
function setNavButtonVisible(navId, mobileId, visible) {
    [navId, mobileId].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (visible) el.style.removeProperty('display');
        else el.style.display = 'none';
    });
}

// Data-driven optional sections: show a subject's special tabs based on its catalog
// `features` flags (e.g. blindMap for Geography, exercises for Accounting). Adding a
// flag in data/catalog.js is all it takes — no per-subject code here.
function applyFeatureNav(subjectId) {
    // M2: osobni materijal NIJE u katalogu → `getSubject` bi vratio null i tabovi bi se sakrili
    // slučajno. Radimo to NAMJERNO: vježbe su kôd i u osobnom materijalu ih nema (ADR-025 §1),
    // a slijepa karta je vezana uz katalog-asset. Sučelje ne smije nuditi ono što ne postoji.
    const meta = (typeof subjectDataMap !== 'undefined') ? subjectDataMap[subjectId] : null;
    if (meta && (meta._node || meta._objava)) {
        setNavButtonVisible('blindMapNavBtn', 'blindMapMobileBtn', false);
        setNavButtonVisible('exercisesNavBtn', 'exercisesMobileBtn', false);
        return;
    }
    const subject = (typeof SokratCatalog !== 'undefined') ? SokratCatalog.getSubject(subjectId) : null;
    const features = (subject && subject.features) || {};
    setNavButtonVisible('blindMapNavBtn', 'blindMapMobileBtn', !!features.blindMap);
    setNavButtonVisible('exercisesNavBtn', 'exercisesMobileBtn', !!features.exercises);
}

async function initStudyPage(subjectId, lessonId, targetSection) {
    const pocetak = brojNavigacija;
    const subject = subjectDataMap[subjectId];
    if (!subject) {
        console.error('Subject not found:', subjectId);
        return;
    }

    // Lazy-load kroz ContentRepository (S1, Faza 2): jedan poziv `loadLesson` objedini
    // učitavanje (catalog zna koje datoteke) + resolve u podatkovni objekt. Repo je šav
    // prema backendu/CRUD-u. FALLBACK na stari dvokorak ako Repo nije prisutan (skripta padne).
    let fullData = {};
    showStudyLoading(true);
    try {
        // Načini učenja stižu TEK SADA (v. `js/loader.js`): posjetitelj koji nikad ne otvori
        // lekciju ih ne plaća prvim kadrom. Stoji unutar istog `try` kao i dohvat sadržaja
        // jer je posljedica ista — lekcija se ne može prikazati — pa i poruka mora biti ista.
        await SokratLoad.paket('study');
        initLearnImageModal();      // idempotentno; do učitavanja po ruti ga je zvao init.js
        if (subject._node) {
            await SokratLoad.paket('materials');    // vlasnik toka stiže sa svojim paketom
            // M2 — OSOBNI MATERIJAL. Sadržaj traži vlasnik toka (`SokratMaterials`), ne katalog-repo:
            // svjetovi se namjerno ne miješaju (ADR-024), pa dual-read ostaje čist za katalog.
            // Nema fallbacka i ne treba ga — materijal postoji samo u bazi.
            fullData = await SokratMaterials.loadNodeContent(subject._nodeId);
        } else if (subject._objava) {
            // MREŽA M2: snimka iz `objava_citaj`; `node_content` se ovdje nikad ne čita.
            await SokratLoad.paket('mreza');
            fullData = await window.SokratMreza.sadrzaj(subject._objavaId);
        } else if (typeof SokratContent !== 'undefined' && SokratContent.loadLesson) {
            fullData = await SokratContent.loadLesson(subjectId, lessonId);
        } else {
            if (typeof loadSubjectContent === 'function') await loadSubjectContent(subjectId);
            fullData = getSubjectData(subjectId, lessonId);
        }
    } catch (e) {
        showStudyLoading(false);
        console.error(e);
        if (typeof showToast === 'function') showToast(window.t ? t('toast.loadError') : 'Could not load this subject. Please try again.');
        return;
    }
    showStudyLoading(false);
    // MREŽA M3: „Iz zajednice" u zaglavlju vlastite kopije; za sve ostalo oznaka se miče.
    if (window.SokratMrezaIzvor) window.SokratMrezaIzvor.zaglavlje(subject._node ? subject._nodeId : null);

    // BUG-055: `nav.data` puni SAMO `getStudyData` — samo lekcije, svaka s nizovima (meta-ključ v2
    // dokumenta i lekcija bez `quiz` ne smiju doći ni do jednog načina učenja).
    const subjectLessonMap = lessonCategoryMap[subjectId];
    AppState.nav.data = getStudyData(fullData, subjectLessonMap && subjectLessonMap[lessonId]);
    // MREŽA M2: podrijetlo ide UZ PODATKE (skriveno od `getCategories`), ne u zaseban global — tako se
    // ne može razići s njima. `learn.js` po njemu gasi vanjske poveznice u tuđoj snimci.
    if (subject._objava && AppState.nav.data) Object.defineProperty(AppState.nav.data, '__podrijetlo', { value: 'objava' });

    // VIDEO S/2 (ADR-045): PRAZAN osobni materijal nema što učiti — prikaz za učenje mu je nudio
    // „Brzi kviz (10 pitanja)" nad nula pitanja. Ide u editor, gdje se sadržaj i piše — ALI SAMO
    // kad ga je korisnik upravo dodirnuo (`learnNode`). Vraćanje zadnje pozicije (sinkronizirano
    // s računom) ostaje na „Nema sadržaja": aplikacija koja sama odvede u editor usred druge
    // stranice srušila je profil i radionicu u authed brani (CI, 07.12.).
    let naDodir = false;
    try { naDodir = sessionStorage.getItem('sokrat-dodir-materijala') === '1'; sessionStorage.removeItem('sokrat-dodir-materijala'); } catch (e) { /* privatni mod */ }
    if (naDodir && subject._node && !Object.keys(AppState.nav.data || {}).length) {
        location.replace('editor.html?node=' + encodeURIComponent(subject._nodeId));
        return;
    }

    // VIDEO V/3 (ADR-045): tab „Video" postoji samo kad lekcija ima kratke videe — odlučuju PODACI,
    // ne katalog-flag (videi stižu kategoriju po kategoriju, pilot je jedan predmet).
    const imaVideo = window.SOKRAT_VIDEO && Object.keys(AppState.nav.data || {}).some((k) => {
        const kat = AppState.nav.data[k];
        return kat && Array.isArray(kat.shorts) && kat.shorts.length > 0;
    });
    // U tuđoj snimci video-tab ne postoji: ulazi su Uči/Kartice/Kviz/Dopune, a video-prikazivač nije mjeren za tuđi tekst.
    setNavButtonVisible('videoNavBtn', 'videoMobileBtn', imaVideo && !subject._objava);

    // K2b: `#studyBreadcrumb` je obrisan — pisao je „Predmet > Lekcije" dok je globalni
    // drugi red već crtao `Predmeti › Predmet › Lekcija`, i to kao NAVIGACIJU, a ovaj je
    // bio samo tekst. Naslov lekcije ostaje: to je naslov STRANICE, ne putanja.
    document.getElementById('currentLessonTitle').textContent = subject.lessons.find(l => l.id === lessonId)?.name || (window.t ? t('lesson.fallback') : 'Lesson');

    loadProgress();
    loadAnalytics();

    initNavigation();
    updateCategoryButtons();
    updateLearnFilters();

    // ⚠️ RESET SVIH STUDY POD-MODOVA NA UČITAVANJU LEKCIJE.
    // Study-stranica je JEDAN dijeljeni DOM za sve lekcije/predmete (isti #quizGame,
    // #flashcard, #fill… + globalni AppState). Ako novi mod ne resetira svoje stanje I
    // svoj vidljivi panel, sadržaj prethodne lekcije PROCURI (BUG-020: kviz je ostajao
    // od prošlog predmeta). Svaki NOVI study-mod OBAVEZNO dodaje svoj reset OVDJE.
    updateQuizCategories();  // napuni dropdown kategorija za novi predmet
    resetQuiz();             // + očisti stanje/panel kviza (bila rupa → BUG-020)
    initFlashcards();        // reset deck/index/known/unknown
    initFill();              // reset pitanja/index/correct/wrong

    renderLearnContent();
    renderProgressPage();
    updateHomeStats();

    // BUG-056: kategorija odabrana na početnoj (i obnovljena iz zadnje pozicije, 24 h) gura
    // se u sva četiri moda TEK SADA — poslije `renderLearnContent`, jer ona prevezuje čipove
    // filtra i pregazila bi raniji izbor. Stoji na kraju namjerno: jedan poziv koji ne ovisi
    // o tome kojim redom su se modovi inicijalizirali iznad.
    // `false` = ne gradi špil i dopune ponovno: `initFlashcards()`/`initFill()` gore su ih
    // upravo izgradili i oba sama čitaju `aktivnaKategorija()`. Ovdje treba samo uskladiti
    // ono što oni ne diraju — kviz-select i čip u Učenju.
    if (typeof primijeniKategoriju === 'function') primijeniKategoriju(false);

    // Data-driven optional tabs (blind map, exercises, …) from catalog `features`.
    applyFeatureNav(subjectId);

    if (pocetak === brojNavigacija) ucitanaLekcija = subjectId + '|' + lessonId;
    switchSection(targetSection || 'home');
}

// ========== SECTION SWITCHING ==========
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

function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            switchSection(section);
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            syncMobileNav(section);
        });
    });

    const mobileNavBtns = document.querySelectorAll('.mobile-nav-btn');
    mobileNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            switchSection(section);
            mobileNavBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            navBtns.forEach(b => {
                b.classList.toggle('active', b.dataset.section === section);
            });
        });
    });
}

function syncMobileNav(section) {
    document.querySelectorAll('.mobile-nav-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.section === section);
    });
}

function switchSection(section) {
    if (!AppState.nav.subject) {
        showSubjectSelector();
        return;
    }

    // Stara poveznica ili zapamćen položaj na `/video` dok je video sakriven → početni ekran lekcije.
    if (section === 'video' && !window.SOKRAT_VIDEO) section = 'home';

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

    const targetSection = document.getElementById(section);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    const prethodnaSekcija = AppState.nav.section;
    AppState.nav.section = section;

    // AKTIVACIJA: ovo je jedino grlo kroz koje se ulazi u SVAKI nacin ucenja, pa je i jedino
    // mjesto gdje se mjeri razlika izmedu „dosao na stranicu" i „poceo uciti". Tiho bez
    // pristanka na kolacice; sto se salje i zasto stoji u `js/consent.js` (SokratMetrika).
    if (window.SokratMetrika) {
        SokratMetrika.dogadaj('ucenje', { nacin: section, predmet: AppState.nav.subject });
    }

    document.querySelectorAll('.study-nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.section === section);
    });
    document.querySelectorAll('.study-mobile-nav .mobile-nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.section === section);
    });

    saveCurrentPosition(AppState.nav.page, { subject: AppState.nav.subject, lesson: AppState.nav.lesson });
    syncSectionRoute(prethodnaSekcija);   // K1: mod je dio adrese → dijeljen link vodi točno u taj mod
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (section === 'flashcards') {
        initFlashcards();
    } else if (section === 'fill') {
        initFill();
    } else if (section === 'progress') {
        renderProgressPage();
    } else if (section === 'learn') {
        cleanupLearnContentForMobile();
    } else if (section === 'blind-map') {
        // Slijepu kartu i vježbe ima SAMO dio predmeta (catalog `features`), pa im kod stiže
        // tek kad se otvori njihov tab. Panel je već vidljiv (gore), učitavanje je kratko i
        // jednokratno — a pad se vidi kao poruka, ne kao prazan tab koji nikad ne oživi.
        // ⚠️ MORA biti omotano u funkciju. `.then(initBlindMap)` izgleda jednako, ali ime se
        // razriješi ODMAH — a tada skripta koja ga definira još nije stigla, pa je to
        // ReferenceError, ne odgođeni poziv. (Uhvaćeno dim-testom pri samoj selidbi.)
        SokratLoad.paket('blind-map').then(function () { initBlindMap(); }).catch(pakerPao);
    } else if (section === 'video') {
        SokratLoad.paket('video').then(function () { initVideo(); }).catch(pakerPao);
    } else if (section === 'exercises') {
        SokratLoad.paket('exercises')
            .then(function () { if (typeof initExercises === 'function') initExercises(); })
            .catch(pakerPao);
    }
}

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
window.switchSection = switchSection;
window.renderBrowse = renderBrowse;
window.enterBrowse = enterBrowse;
window.browseBack = browseBack;
window.goBack = goBack;   // K2a — jedini „natrag“ u aplikaciji
window.initTopbar = initTopbar;       // K2b
window.renderPathbar = renderPathbar; // K2b — i18n ga zove pri promjeni jezika (mrvica je prevedena)
window.roditeljOd = roditeljOd;       // K2b — brana dohvatljivosti (K3) mjeri hijerarhiju, ne gumbe
window.initBrowse = initBrowse;
window.renderLandingMeta = renderLandingMeta;
window.renderLandingSubjects = renderLandingSubjects;
window.renderCatalogPrograms = renderCatalogPrograms;
window.initLandingSubjects = initLandingSubjects;
