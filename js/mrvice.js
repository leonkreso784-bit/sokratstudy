// ===== SOKRAT STUDY — GORNJA TRAKA, MRVICA I DONJA TRAKA =====
// Izdvojeno iz js/navigation.js (25.12.2026). `navigateTo` zove `renderPathbar` i `oznaciTraku` nakon upisa stanja;
// hijerarhiju drži `roditeljOd` u js/ruter.js, a dubinu kataloga `browseState` u js/browse.js.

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
        case 'obavijesti': return _pt('obav.title', 'Notifications');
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

    const zvono = document.getElementById('topbarBell');
    if (zvono) zvono.addEventListener('click', () => { navigateTo('obavijesti', {}); });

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
    const zvono = document.getElementById('topbarBell');
    if (zvono) {
        if (page === 'obavijesti') zvono.setAttribute('aria-current', 'page');
        else zvono.removeAttribute('aria-current');
    }
    document.querySelectorAll('#donjaTraka [data-traka]').forEach((a) => {
        if (a.getAttribute('data-traka') === TRAKA_ODREDISTE[page]) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
    });
}

// Global exports
window.initTopbar = initTopbar;       // K2b
window.renderPathbar = renderPathbar; // K2b — i18n ga zove pri promjeni jezika (mrvica je prevedena)
