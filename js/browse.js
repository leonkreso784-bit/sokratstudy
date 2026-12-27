// ===== SOKRAT STUDY — PREGLED PREDMETA (fakultet → smjer → godina → predmet → lekcije) =====
// Izdvojeno iz js/navigation.js (25.12.2026). `browseState` čitaju i `goBack` (js/ruter.js) i mrvica (js/mrvice.js).

// ========== BROWSE (drill-down: Faculty → Program → Year → Subject) ==========
// Sve se renderira IZ data/catalog.js. Dodavanjem fakulteta/smjera/godine/predmeta
// u catalog, kartice se AUTOMATSKI pojave — bez ikakve izmjene ovog koda.

let browseState = { level: 'faculties', facultyId: null, programId: null, year: null };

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
                    <span><i class="fas fa-language"></i> ${browseEsc(jezikGradiva(p.lang))}</span>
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
                        <div class="browse-card-sub">${_unit(lessonCount, 'lesson')} &middot; ${browseEsc(jezikGradiva(SokratCatalog.uiLangOf(s)))}</div>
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

// Poveznice na isti predmet na DRUGOM jeziku gradiva (`verzijaOd` u katalogu): stranica predmeta i zajednica.
// Smjer se ispisuje samo kad ih je više (dvije hrvatske verzije zovu se jednako).
function dodajVerzije(kamo, sub, stranica, polje) {
    const druge = SokratCatalog.verzijeNaDrugomJeziku(sub);
    druge.forEach((d) => {
        const smjer = druge.length > 1 ? (SokratCatalog.getProgram(SokratCatalog.placementsOf(d)[0].program) || {}).name : '';
        const put = { [polje]: d.id };
        const a = document.createElement('a');
        a.className = 'mreza-verzija';
        a.textContent = jezikGradiva(SokratCatalog.uiLangOf(d)) + ': ' + d.name + (smjer ? ' (' + smjer + ')' : '');
        a.href = routeFor(stranica, put);
        a.addEventListener('click', (e) => { e.preventDefault(); navigateTo(stranica, put); });
        kamo.appendChild(a);
    });
}

function crtajVerzijePredmeta(subjectId) {
    const kamo = document.getElementById('predmetVerzije');
    if (!kamo) return;
    kamo.textContent = '';
    if (typeof SokratCatalog !== 'undefined') dodajVerzije(kamo, SokratCatalog.getSubject(subjectId), 'lessons', 'subject');
}
document.addEventListener('sokrat:lang', () => {
    if (AppState.nav.page === 'lessons') crtajVerzijePredmeta(AppState.nav.subject);
});

// ========== LESSONS PAGE ==========
function renderLessonsPage(subjectId) {
    const subject = subjectDataMap[subjectId];
    if (!subject) return;

    document.getElementById('currentSubjectTitle').textContent = subject.name;
    document.getElementById('subjectDescription').textContent = subject.description;
    crtajVerzijePredmeta(subjectId);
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

// Global exports
window.renderBrowse = renderBrowse;
window.enterBrowse = enterBrowse;
window.browseBack = browseBack;
window.initBrowse = initBrowse;
