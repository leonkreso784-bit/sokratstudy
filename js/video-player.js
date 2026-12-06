// ===== SOKRAT STUDY — KRATKI VIDEO (VIDEO V/2, ADR-045) =====
//
// Video je PODATAK: `category.shorts[]` = popis scena iz ZATVORENOG skupa predložaka
// (`schema/subject-content.schema.json` → `#/definitions/scene`). Ovaj modul ih CRTA — nema
// renderiranja na poslužitelju i nema korisničkog koda. Novi predložak = nova grana i u shemi
// i u `SCENE` ispod; predložak koji player ne zna crta se kao prazna scena, nikad kao HTML.
//
// SIGURNOST: sav tekst iz podataka ide kroz `SokratBlocks.esc` (BUG-024/025); boja kroz
// `accentFrom` (samo #rrggbb), tinta kroz `inkForTint`. Formula ide kroz KaTeX `renderToString`
// (`throwOnError:false`, `trust` isključen po defaultu) — bez KaTeX-a se ispisuje escapan izvor.
//
// Paket `video` (js/loader.js) stiže tek kad se otvori tab „Video"; `study` (renderer, KaTeX) je
// tada već učitan jer se tab vidi samo unutar lekcije.

(function () {
    'use strict';

    var MIN_MS = 3500;
    var MAX_MS = 9000;

    // ── GLAS ZA PROBU (Leon 06.12.) ─────────────────────────────────────────────
    // Naraciju čita GLAS PREGLEDNIKA (Web Speech API) — besplatno, bez mreže, ali zvuči strojno i
    // ovisi o uređaju (macOS/iOS imaju hrvatski glas, neki Android nema). Pravi glas iz tablice
    // `glasovi` je faza ZVUK (VIDEO.md §6); ovo je samo da se video čuje dok se ne izmjeri.
    // Zadano ISKLJUČENO: preglednik ionako ne pušta govor bez korisnikova dodira.
    var ZVUK_KEY = 'sokrat-video-zvuk';
    function imaGovor() { return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance === 'function'; }
    function zvukUkljucen() { try { return imaGovor() && localStorage.getItem(ZVUK_KEY) === '1'; } catch (e) { return false; } }
    function postaviZvuk(on) { try { localStorage.setItem(ZVUK_KEY, on ? '1' : '0'); } catch (e) { /* privatni mod */ } }
    function glas() {
        var g = imaGovor() ? window.speechSynthesis.getVoices() : [];
        var jezik = (document.documentElement.lang || 'hr').slice(0, 2);
        var po = function (pref) { return g.filter(function (v) { return String(v.lang).toLowerCase().indexOf(pref) === 0; })[0]; };
        return po(jezik) || (jezik === 'hr' ? (po('bs') || po('sr')) : null) || null;
    }
    /** Izgovori tekst; `gotovo` se zove kad govor završi (ili odmah ako nema glasa/teksta). */
    function izgovori(tekst, gotovo) {
        if (!imaGovor()) { gotovo(); return; }
        window.speechSynthesis.cancel();
        if (!tekst) { gotovo(); return; }
        var u = new window.SpeechSynthesisUtterance(String(tekst));
        var v = glas();
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'hr-HR';
        u.rate = 1.02;
        var jednom = false;
        var kraj = function () { if (!jednom) { jednom = true; gotovo(); } };
        u.onend = kraj; u.onerror = kraj;
        window.speechSynthesis.speak(u);
    }
    function utisaj() { if (imaGovor()) window.speechSynthesis.cancel(); }

    function esc(s) {
        return (window.SokratBlocks && typeof SokratBlocks.esc === 'function') ? SokratBlocks.esc(s) : '';
    }
    function tr(key, fallback, params) {
        var v = (typeof window.t === 'function') ? window.t(key, params) : null;
        if (!v || v === key) v = fallback;
        if (params) Object.keys(params).forEach(function (k) { v = v.split('{' + k + '}').join(params[k]); });
        return v;
    }
    function boja(c) {
        return (window.SokratBlocks && typeof SokratBlocks.accentFrom === 'function') ? SokratBlocks.accentFrom([c]) : '';
    }
    function tekstScene(sc) {
        return [sc.narration, sc.title, sc.subtitle, sc.term, sc.def, sc.heading, sc.question]
            .concat(sc.items || []).filter(Boolean).join(' ');
    }
    /** Koliko scena traje: dovoljno za pročitati (≈ 55 ms po znaku), u granicama. */
    function trajanje(sc) {
        return Math.max(MIN_MS, Math.min(MAX_MS, 2000 + tekstScene(sc).length * 55));
    }
    function formula(latex) {
        if (window.katex && typeof katex.renderToString === 'function') {
            try { return katex.renderToString(String(latex), { throwOnError: false, displayMode: true }); }
            catch (e) { /* pada na escapan izvor ispod */ }
        }
        return '<code>' + esc(latex) + '</code>';
    }

    // ── PREDLOŠCI ───────────────────────────────────────────────────────────────
    var SCENE = {
        naslov: function (sc, ctx) {
            return '<div class="sv-k">' + esc(ctx.kategorija) + '</div>' +
                '<h3 class="sv-big">' + esc(sc.title) + '</h3>' +
                (sc.subtitle ? '<p class="sv-t">' + esc(sc.subtitle) + '</p>' : '');
        },
        pojam: function (sc) {
            return '<div class="sv-card"><div class="sv-k">' + esc(tr('video.term', 'Term')) + '</div>' +
                '<h3 class="sv-h">' + esc(sc.term) + '</h3><p class="sv-t">' + esc(sc.def) + '</p></div>';
        },
        nabrajanje: function (sc) {
            return '<h3 class="sv-h">' + esc(sc.heading) + '</h3><ol class="sv-items">' +
                (sc.items || []).map(function (it, i) {
                    return '<li class="sv-card" style="--sv-i:' + i + '">' + esc(it) + '</li>';
                }).join('') + '</ol>';
        },
        usporedba: function (sc) {
            var strana = function (s) {
                s = s || {};
                return '<div class="sv-card"><div class="sv-k">' + esc(s.label) + '</div><h3 class="sv-h">' + esc(s.title) + '</h3>' +
                    (s.text ? '<p class="sv-t">' + esc(s.text) + '</p>' : '') + '</div>';
            };
            return '<div class="sv-cmp">' + strana(sc.left) + strana(sc.right) + '</div>';
        },
        formula: function (sc) {
            return (sc.label ? '<div class="sv-k">' + esc(sc.label) + '</div>' : '') +
                '<div class="sv-card sv-formula">' + formula(sc.latex) + '</div>' +
                (sc.example ? '<p class="sv-t">' + esc(sc.example) + '</p>' : '');
        },
        pitanje: function (sc) {
            return '<div class="sv-k">' + esc(tr('video.check', 'Check yourself')) + '</div>' +
                '<h3 class="sv-h">' + esc(sc.question) + '</h3><div class="sv-opts">' +
                (sc.options || []).map(function (o, i) {
                    return '<button type="button" class="sv-opt" data-sv-opt="' + i + '">' + esc(o) + '</button>';
                }).join('') + '</div>' +
                '<p class="sv-t sv-explain" hidden>' + esc(sc.explain) + '</p>';
        },
        sazetak: function (sc) {
            return '<h3 class="sv-h">' + esc(sc.heading || tr('video.remember', 'Remember')) + '</h3><ul class="sv-items">' +
                (sc.items || []).map(function (it, i) {
                    return '<li class="sv-card" style="--sv-i:' + i + '"><i class="fas fa-check" aria-hidden="true"></i> ' + esc(it) + '</li>';
                }).join('') + '</ul>';
        }
    };

    // ── PLAYER ─────────────────────────────────────────────────────────────────
    /**
     * Montiraj jedan kratki video u `host`.
     * @param {HTMLElement} host
     * @param {{short:object, color:string, kategorija:string}} item
     * @returns {{destroy:Function}}
     */
    function mount(host, item) {
        var scenes = (item.short && Array.isArray(item.short.scenes)) ? item.short.scenes : [];
        var st = { i: 0, playing: true, timer: null, start: 0, left: 0, answered: false, zvuk: zvukUkljucen(), govori: false, istekao: false, gen: 0 };
        var acc = boja(item.color);

        host.innerHTML =
            '<div class="sv"' + (acc ? ' data-ink="' + window.inkForTint(acc) + '" style="--sv-acc:' + acc + '"' : '') + '>' +
              '<div class="sv-bars" aria-hidden="true">' + scenes.map(function () { return '<span class="sv-bar"><span></span></span>'; }).join('') + '</div>' +
              '<div class="sv-stage" aria-live="polite"></div>' +
              '<p class="sv-caption"></p>' +
              '<div class="sv-controls">' +
                '<button type="button" class="sv-btn" data-sv="prev" aria-label="' + esc(tr('video.prev', 'Previous scene')) + '"><i class="fas fa-backward-step" aria-hidden="true"></i></button>' +
                '<button type="button" class="sv-btn sv-btn--main" data-sv="play"></button>' +
                '<button type="button" class="sv-btn" data-sv="next" aria-label="' + esc(tr('video.next', 'Next scene')) + '"><i class="fas fa-forward-step" aria-hidden="true"></i></button>' +
                '<span class="sv-count"></span>' +
                (imaGovor() ? '<button type="button" class="sv-btn" data-sv="sound"></button>' : '') +
              '</div>' +
            '</div>';

        var root = host.querySelector('.sv');
        var stage = root.querySelector('.sv-stage');
        var caption = root.querySelector('.sv-caption');
        var playBtn = root.querySelector('[data-sv="play"]');
        var count = root.querySelector('.sv-count');
        var soundBtn = root.querySelector('[data-sv="sound"]');
        var bars = root.querySelectorAll('.sv-bar');

        function vidljiv() { return root.isConnected && root.offsetParent !== null; }
        function stop() { if (st.timer) { clearTimeout(st.timer); st.timer = null; } }
        /** Tekst koji se SAD čita: naracija scene, a na odgovorenom pitanju objašnjenje. */
        function zaGovor() {
            var sc = scenes[st.i] || {};
            return (sc.t === 'pitanje' && st.answered) ? sc.explain : sc.narration;
        }
        function govori() {
            if (!st.zvuk || !st.playing) return;
            var moj = ++st.gen;
            st.govori = true;
            izgovori(zaGovor(), function () {
                // `cancel()` javlja kraj i STAROM izgovoru — broji se samo zadnji pokrenuti.
                if (moj !== st.gen || !st.playing || !st.zvuk) return;
                st.govori = false;
                if (st.istekao) dalje();
            });
        }
        function jePitanje() { var sc = scenes[st.i]; return !!sc && sc.t === 'pitanje'; }
        function kraj() { return st.i >= scenes.length - 1; }

        function crtajKontrole() {
            var gotovo = kraj() && !st.playing && st.done;
            var ikona = gotovo ? 'fa-rotate-right' : (st.playing ? 'fa-pause' : 'fa-play');
            var oznaka = gotovo ? tr('video.replay', 'Replay') : (st.playing ? tr('video.pause', 'Pause') : tr('video.play', 'Play'));
            playBtn.innerHTML = '<i class="fas ' + ikona + '" aria-hidden="true"></i>';
            playBtn.setAttribute('aria-label', oznaka);
            count.textContent = tr('video.count', '{n} / {total}', { n: st.i + 1, total: scenes.length });
            root.classList.toggle('is-paused', !st.playing || (jePitanje() && !st.answered));
            if (soundBtn) {
                soundBtn.innerHTML = '<i class="fas ' + (st.zvuk ? 'fa-volume-high' : 'fa-volume-xmark') + '" aria-hidden="true"></i>';
                soundBtn.setAttribute('aria-label', st.zvuk ? tr('video.soundOff', 'Turn off voice') : tr('video.soundOn', 'Turn on voice'));
                soundBtn.setAttribute('aria-pressed', st.zvuk ? 'true' : 'false');
            }
        }

        function crtajTrake() {
            bars.forEach(function (b, n) {
                b.classList.toggle('is-done', n < st.i);
                b.classList.toggle('is-on', n === st.i);
                if (n === st.i) {
                    // Ponovno pokreni animaciju trake: makni i vrati klasu (reflow između).
                    b.classList.remove('is-on'); void b.offsetWidth; b.classList.add('is-on');
                    b.style.setProperty('--sv-dur', trajanje(scenes[n]) + 'ms');
                }
            });
        }

        function dalje() {
            if (!vidljiv()) { st.playing = false; utisaj(); crtajKontrole(); return; }   // tab napušten
            if (kraj()) { st.playing = false; st.done = true; crtajKontrole(); return; }
            idi(st.i + 1);
        }
        // Scena ide dalje kad istekne vrijeme ZA ČITANJE i (uz uključen glas) kad glas završi.
        function zakaziDalje(ms) {
            stop();
            st.istekao = false;
            if (!st.playing || (jePitanje() && !st.answered)) return;
            st.start = Date.now(); st.left = ms;
            st.timer = setTimeout(function () {
                st.timer = null;
                st.istekao = true;
                if (st.zvuk && st.govori) return;   // čeka kraj govora → govori() zove dalje()
                dalje();
            }, ms);
        }

        function idi(n) {
            if (!scenes.length) return;
            st.i = Math.max(0, Math.min(scenes.length - 1, n));
            st.answered = false; st.done = false;
            var sc = scenes[st.i];
            var crtaj = SCENE[sc && sc.t];
            stage.innerHTML = '<div class="sv-scene sv-scene--' + esc(sc && sc.t) + '">' +
                (crtaj ? crtaj(sc, { kategorija: item.kategorija || '' }) : '') + '</div>';
            caption.textContent = (sc && sc.narration) || '';
            caption.hidden = !caption.textContent;
            crtajTrake();
            crtajKontrole();
            st.govori = false;
            zakaziDalje(trajanje(sc));
            if (st.zvuk && st.playing) govori(); else utisaj();
        }

        function odgovori(btn) {
            var sc = scenes[st.i];
            if (!sc || st.answered) return;
            var izbor = Number(btn.getAttribute('data-sv-opt'));
            st.answered = true;
            stage.querySelectorAll('.sv-opt').forEach(function (b) {
                var i = Number(b.getAttribute('data-sv-opt'));
                b.disabled = true;
                if (i === sc.correct) b.classList.add('is-ok');
                else if (i === izbor) b.classList.add('is-bad');
            });
            var ex = stage.querySelector('.sv-explain');
            if (ex) {
                ex.hidden = false;
                ex.insertAdjacentHTML('afterbegin', '<strong>' + esc(izbor === sc.correct ? tr('video.correct', 'Correct!') : tr('video.wrong', 'Not quite.')) + '</strong> ');
            }
            crtajKontrole();
            st.govori = false;
            zakaziDalje(trajanje({ narration: sc.explain }));
            if (st.zvuk && st.playing) govori();
        }

        function onClick(e) {
            var opt = e.target.closest('[data-sv-opt]');
            if (opt && root.contains(opt)) { odgovori(opt); return; }
            var b = e.target.closest('[data-sv]');
            if (!b || !root.contains(b)) return;
            var a = b.getAttribute('data-sv');
            if (a === 'prev') { st.playing = true; idi(st.i - 1); }
            else if (a === 'next') { st.playing = true; idi(st.i + 1); }
            else if (a === 'sound') {
                st.zvuk = !st.zvuk;
                postaviZvuk(st.zvuk);
                if (st.zvuk) govori();
                else { utisaj(); st.govori = false; if (st.istekao) dalje(); }
                crtajKontrole();
            }
            else if (a === 'play') {
                if (st.done) { st.playing = true; idi(0); return; }
                st.playing = !st.playing;
                if (st.playing) {
                    // Nastavak: govor se ponavlja od početka scene (Web Speech pauza je nepouzdana).
                    zakaziDalje(Math.max(800, st.left || trajanje(scenes[st.i])));
                    govori();
                } else {
                    if (st.timer) { st.left = Math.max(800, st.left - (Date.now() - st.start)); stop(); }
                    utisaj(); st.govori = false;
                }
                crtajKontrole();
            }
        }

        root.addEventListener('click', onClick);
        idi(0);
        return {
            destroy: function () { stop(); utisaj(); root.removeEventListener('click', onClick); host.innerHTML = ''; }
        };
    }

    // ── TAB „VIDEO" U LEKCIJI (V/3) ─────────────────────────────────────────────
    var _aktivan = null;

    /** Svi kratki videi lekcije, redom kategorija. */
    function shortsOf(data) {
        var out = [];
        var keys = (typeof getCategories === 'function') ? getCategories(data || {}) : Object.keys(data || {});
        keys.forEach(function (k) {
            var kat = data[k];
            ((kat && kat.shorts) || []).forEach(function (s) {
                if (s && Array.isArray(s.scenes) && s.scenes.length) out.push({ short: s, color: kat.color, kategorija: kat.name || '' });
            });
        });
        return out;
    }

    function initVideo() {
        var host = document.getElementById('videoContent');
        if (!host) return;
        if (_aktivan) { _aktivan.destroy(); _aktivan = null; }
        var popis = shortsOf((window.AppState && AppState.nav && AppState.nav.data) || {});
        if (!popis.length) {
            host.innerHTML = '<p class="sv-empty">' + esc(tr('video.none', 'This lesson has no videos yet.')) + '</p>';
            return;
        }
        host.innerHTML =
            '<div class="sv-player"></div>' +
            '<ul class="sv-list" aria-label="' + esc(tr('video.list', 'Videos in this lesson')) + '">' +
            popis.map(function (p, i) {
                return '<li><button type="button" class="sv-pick' + (i === 0 ? ' is-on' : '') + '" data-sv-pick="' + i + '">' +
                    '<span class="sv-pick-t">' + esc(p.short.title) + '</span>' +
                    '<span class="sv-pick-m">' + esc(p.kategorija) + ' · ' + esc(tr('video.scenes', '{n} scenes', { n: p.short.scenes.length })) + '</span>' +
                    '</button></li>';
            }).join('') + '</ul>';
        var playerHost = host.querySelector('.sv-player');
        var otvori = function (i) {
            if (_aktivan) _aktivan.destroy();
            _aktivan = mount(playerHost, popis[i]);
            host.querySelectorAll('[data-sv-pick]').forEach(function (b) {
                b.classList.toggle('is-on', Number(b.getAttribute('data-sv-pick')) === i);
            });
        };
        host.onclick = function (e) {
            var b = e.target.closest('[data-sv-pick]');
            if (b) otvori(Number(b.getAttribute('data-sv-pick')));
        };
        otvori(0);
    }

    window.SokratVideo = { mount: mount, shortsOf: shortsOf, SCENE_TYPES: Object.keys(SCENE) };
    window.initVideo = initVideo;
})();
