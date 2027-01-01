// ===== SOKRAT STUDY — STRANICA UČENJA: OTVARANJE LEKCIJE I NAČINI UČENJA =====
// Izdvojeno iz js/navigation.js (25.12.2026). Same načine učenja (kartice, kviz…) donosi paket `study` (js/loader.js),
// pa se njihova imena ovdje zovu golo tek NAKON `await SokratLoad.paket('study')` — v. tests/unit/loader-packages.test.js.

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

/**
 * Lekcija koja se upravo učitava (`null` = nijedna). `mod` je tab koji je korisnik dodirnuo dok čeka: `switchSection`
 * ga pokaže odmah i upiše ovdje, a `initStudyPage` ga na kraju otvori s podacima (BUG-064).
 * @type {{ mod: string|null }|null}
 */
let ucitavanjeLekcije = null;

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
    const ovoUcitavanje = { mod: null };
    ucitavanjeLekcije = ovoUcitavanje;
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
    } finally {
        // Odavde do kraja nema čekanja, pa dodir više ne može uletjeti; `finally` da pad ne ostavi tabove zauvijek na čekanju.
        if (ucitavanjeLekcije === ovoUcitavanje) ucitavanjeLekcije = null;
    }
    if (!ucitavanjeLekcije) showStudyLoading(false);   // novija lekcija se možda još učitava
    // Korisnik je u međuvremenu otišao ili otvorio drugu lekciju: ne upisuj ništa. Bez ovoga bi zakašnjela lekcija pregazila
    // sadržaj nove (gradivo jednog predmeta pod adresom drugog) i brojila učenje koje se nije dogodilo (BUG-064).
    if (pocetak !== brojNavigacija) return;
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
    if (window.SokratPitaj) window.SokratPitaj.osvjezi();   // „Pitaj o ovome" (samo predmeti kataloga)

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

    ucitanaLekcija = subjectId + '|' + lessonId;
    switchSection(ovoUcitavanje.mod || targetSection || 'home');
}

// ========== SECTION SWITCHING ==========
/* Klik na tabove obiju traka veže JEDNOM `js/init.js`; oznake `active` upisuje `switchSection` ispod. Do 25.12.2026.
   ih je pri svakom otvaranju lekcije ponovno vezao i `initNavigation()` odavde (BUG-063). */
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

    // Dok se lekcija učitava, dodir mijenja samo prikaz i adresu: podataka i skripti modova još nema, a `initStudyPage`
    // na kraju ponovno zove ovu funkciju s istim modom — ondje se mod napuni i JEDNOM izbroji (BUG-064).
    const cekaLekciju = ucitavanjeLekcije;
    if (cekaLekciju) cekaLekciju.mod = section;

    // AKTIVACIJA: ovo je jedino grlo kroz koje se ulazi u SVAKI nacin ucenja, pa je i jedino
    // mjesto gdje se mjeri razlika izmedu „dosao na stranicu" i „poceo uciti". Tiho bez
    // pristanka na kolacice; sto se salje i zasto stoji u `js/consent.js` (SokratMetrika).
    if (window.SokratMetrika && !cekaLekciju) {
        // `objava:<id>` i `node:<id>` → samo vrsta: id tuđe objave ni vlastitog materijala ne ide u analitiku.
        SokratMetrika.dogadaj('ucenje', { nacin: section, predmet: String(AppState.nav.subject || '').split(':')[0] });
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
    if (cekaLekciju) return;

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

// Global exports
window.switchSection = switchSection;
