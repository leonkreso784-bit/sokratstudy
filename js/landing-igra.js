// ===== SOKRAT STUDY — ŽIVA KARTICA IGRE NA NASLOVNICI =====
// Izdvojeno iz js/navigation.js (25.12.2026). Zove ju samo `navigateTo`: `osvjeziIgruNaslovnice` pri dolasku na
// naslovnicu, `zapamtiZadnjeUcenje` prije svakog spremanja pozicije. U prvom je kadru jer se crta na naslovnici.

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
