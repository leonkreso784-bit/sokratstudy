// ===== SOKRAT STUDY — RUTER: ADRESE, POVIJEST I „NATRAG" =====
// Izdvojeno iz js/navigation.js (25.12.2026). `navigateTo` (js/navigation.js) prikazuje stranicu i zove `syncRoute`;
// ovdje je sve što zna adresu: stanje ⇄ adresa, upis u povijest, semantički roditelj i primjena adrese.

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
        case 'obavijesti': return '#/obavijesti';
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
    if (parts[0] === 'obavijesti' && parts.length === 1) return { page: 'obavijesti', data: {} };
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
    if (page === 'obavijesti') naslov = _pt('obav.title', 'Notifications') + ' — ' + MARKA;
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

/** Redni broj zadnje zatražene rute: starija koja je dotad čekala mrežu odustaje. */
let zadnjaRuta = 0;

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

    // Provjera osobnog materijala čeka mrežu. Tko u međuvremenu ode drugamo (dodirom ili novim „natrag"), ne vraća se:
    // vrijedi zadnja zatražena ruta, i samo ako korisnik nije sam navigirao (BUG-070, ista klasa kao BUG-060 i BUG-064).
    const ova = ++zadnjaRuta;
    const pocetak = brojNavigacija;
    const otvoriv = !d.subject || await isSubjectOpenable(d.subject);
    if (ova !== zadnjaRuta || pocetak !== brojNavigacija) return true;
    if (!otvoriv) {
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
        // Isti mod se ne pokreće ponovno: drugi događaj istog koraka (`hashchange`) promiješao bi špil.
        if ((d.section || 'home') !== AppState.nav.section) switchSection(d.section || 'home');
        return true;
    }
    // „Pitaj o ovome" → Natrag: ista, još učitana lekcija — na isto mjesto (`js/pitaj.js`).
    if (route.page === 'study' && window.SokratPitaj && window.SokratPitaj.smijeNatrag(d)) {
        navigateTo('study', Object.assign({ zadrzi: true }, d));
        window.SokratPitaj.vratiSkrol();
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

// Global exports
window.goBack = goBack;   // K2a — jedini „natrag“ u aplikaciji
window.roditeljOd = roditeljOd;       // K2b — brana dohvatljivosti (K3) mjeri hijerarhiju, ne gumbe
