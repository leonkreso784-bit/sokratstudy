// ===== SOKRAT STUDY — NASLOVNICA: BROJKE, VITRINA, TRAŽILICA I FILTAR =====
// Izdvojeno iz js/navigation.js (25.12.2026). Veže ju js/init.js, a pri promjeni jezika precrta js/i18n.js.
// Pomoćne (`_t`, `_unit`, `browseEsc`, `allReachableSubjects`) su u js/katalog-pomocne.js.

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
                <p>${browseEsc(_yearFmt('year.name', s.year))} &middot; ${_unit(lessonCount, 'lesson')} &middot; <span class="whitespace-nowrap">${browseEsc(jezikGradiva(SokratCatalog.uiLangOf(s)))}</span></p>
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

// Global exports
window.renderLandingMeta = renderLandingMeta;
window.renderLandingSubjects = renderLandingSubjects;
window.renderCatalogPrograms = renderCatalogPrograms;
window.initLandingSubjects = initLandingSubjects;
