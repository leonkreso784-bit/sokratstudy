// ===== SOKRAT STUDY — POMOĆNE FUNKCIJE KATALOGA =====
// Izdvojeno iz js/navigation.js (25.12.2026). Zajedničko naslovnici, pregledu predmeta, mrvici i paketu `mreza`:
// popis dohvatljivih predmeta, kratice za prijevod, escape i napredak po predmetu. Bez stanja i bez DOM-a.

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
