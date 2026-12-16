// Pomoćnik za testove ŠKOLE › VJEŽBAJ (tests/skola.spec.js, phone-gate): rješava zadatke KROZ SUČELJE.
//
// Zadatci su slučajni, pa test ne zna što će doći — osim što `js/vjezbaj.js` čita sjeme iz
// `sessionStorage['sokrat-vjezbaj-sjeme']` (šav za testove). S istim sjemenom i ISTIM motorom
// (`js/vendor/practice-engine.js`, učitan u stranici) test unaprijed izračuna iste zadatke i njihove
// točne i krive odgovore, pa ih upiše dodirima po pravom sučelju: brojčanik, polja, gumbi, kartice.
// Time se mjeri ono što dijete radi, ne motor (njega mjere vitest testovi u platform/packages/practice).
'use strict';

const SJEME = 4242;

/** Isto sjeme na prvom učitavanju stranice; pohrana se NE briše pri ponovnom učitavanju (napredak preživi reload). */
async function pripremi(page, sjeme = SJEME) {
  await page.addInitScript((s) => {
    try {
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      if (!sessionStorage.getItem('sokrat-vjezbaj-pripremljeno')) {
        Object.keys(localStorage).filter((k) => k.indexOf('sokrat-vjezbaj') === 0).forEach((k) => localStorage.removeItem(k));
        sessionStorage.setItem('sokrat-vjezbaj-pripremljeno', '1');
      }
      sessionStorage.setItem('sokrat-vjezbaj-sjeme', String(s));
    } catch (e) { /* privatni način */ }
  }, sjeme);
}

/**
 * Zadatci runde koju će sučelje izgraditi za `jedinica` (indeks u UNITS), `n` zadataka, `sjeme`.
 * Svaki ima točan i (provjereno) kriv odgovor. Obični JSON, može preko granice `evaluate`.
 */
async function planRunde(page, { jedinica = 0, n = 5, sjeme = SJEME } = {}) {
  return page.evaluate(async ({ jedinica, n, sjeme }) => {
    const m = await import('/js/vendor/practice-engine.js');
    const pitanja = m.buildRound(m.UNITS[jedinica], n, m.createRng(sjeme), []);
    const kriv = (q) => {
      const b = q.body;
      let r;
      if (b.kind === 'blanks') r = { kind: 'blanks', values: b.answers.map((a) => String(a + 1)) };
      else if (b.kind === 'mc') r = { kind: 'mc', choice: (b.correct + 1) % b.options.length };
      else if (b.kind === 'tiles') r = { kind: 'tiles', picked: m.correctResponse(q).picked.slice().reverse() };
      else if (b.kind === 'order') r = { kind: 'order', picked: m.correctResponse(q).picked.slice().reverse() };
      else { const d = String(b.answer).padStart(6, '0').split(''); r = { kind: 'pv', cells: [...d.slice(1), d[0]] }; }
      if (m.check(q, r)) {
        // Rubni slučaj (npr. palindrom): pomakni prvo polje/izbor na sigurno krivo.
        if (r.kind === 'blanks') r.values[0] = String(Number(r.values[0]) + 7);
        else if (r.kind === 'mc') r.choice = (r.choice + 1) % b.options.length;
        else if (r.kind === 'pv') r.cells = ['', '', '', '', '', '9'];
        else r.picked = r.picked.slice(0, 1);
      }
      return r;
    };
    return pitanja.map((q) => ({ kind: q.body.kind, tocan: m.correctResponse(q), kriv: kriv(q),
      tocanTekst: m.correctText(q), tipovi: q.body.kind === 'blanks' ? q.body.answers : null }));
  }, { jedinica, n, sjeme });
}

/** Prvo sjeme (1…500) čija runda od `n` zadataka u `jedinica` sadrži zadatak tog oblika (`body.kind`) ili slike (`visual.type`). */
async function nadjiSjeme(page, { jedinica = 0, n = 5, ima }) {
  return page.evaluate(async (a) => {
    const m = await import('/js/vendor/practice-engine.js');
    for (let s = 1; s <= 500; s++) {
      const qs = m.buildRound(m.UNITS[a.jedinica], a.n, m.createRng(s), []);
      if (qs.some((q) => q.body.kind === a.ima || (q.visual && q.visual.type === a.ima) || (a.ima === 'calc' && q.calc))) return s;
    }
    return null;
  }, { jedinica, n, ima });
}

/** Postavi sjeme za SLJEDEĆU rundu (stranica ga čita pri početku runde). */
async function postaviSjeme(page, s) {
  await page.evaluate((x) => sessionStorage.setItem('sokrat-vjezbaj-sjeme', String(x)), s);
}

/** „Sad ti!" lekcije za zadatak `i` runde, ako je dijete odgovorilo `odgovor` (lekcija koristi sjeme + 1). */
async function planSadTi(page, { jedinica = 0, n = 5, sjeme = SJEME, i, odgovor }) {
  return page.evaluate(async (a) => {
    const m = await import('/js/vendor/practice-engine.js');
    const q = m.buildRound(m.UNITS[a.jedinica], a.n, m.createRng(a.sjeme), [])[a.i];
    const t = m.buildLesson(q, a.odgovor, m.createRng(a.sjeme + 1)).tryIt;
    return { kind: t.body.kind, tocan: m.correctResponse(t) };
  }, { jedinica, n, sjeme, i, odgovor });
}

/** Upiši odgovor dodirima po sučelju (nikad izravno u stanje). */
async function unesi(page, zadatak, odgovor) {
  const q = page.locator('.vj-pitanje');
  const pad = (znamenke) => znamenke.split('').reduce(async (p, z) => {
    await p;
    await q.locator('.vj-brojcanik .vj-tipka', { hasText: new RegExp('^' + z + '$') }).click();
  }, Promise.resolve());

  if (odgovor.kind === 'blanks') {
    for (let i = 0; i < odgovor.values.length; i++) {
      await q.locator('.vj-polje[data-i="' + i + '"]').click();
      await pad(odgovor.values[i]);
    }
  } else if (odgovor.kind === 'pv') {
    for (let i = 0; i < odgovor.cells.length; i++) {
      if (odgovor.cells[i] === '') continue;
      await q.locator('.vj-polje[data-i="' + i + '"]').click();
      await pad(odgovor.cells[i]);
    }
  } else if (odgovor.kind === 'mc') {
    await q.locator('.vj-odabir[data-k="' + odgovor.choice + '"]').click();
  } else if (odgovor.kind === 'tiles') {
    for (const k of odgovor.picked) await q.locator('.vj-banka .vj-plocica[data-k="' + k + '"]').click();
  } else if (odgovor.kind === 'order') {
    for (const k of odgovor.picked) await q.locator('.vj-redak[data-k="' + k + '"]').click();
  }
}

/** Uđi u predmet: `#/skola/4/matematika`, pričekaj popis jedinica. */
async function udiUHub(page) {
  await page.goto('/#/skola/4/matematika');
  await page.waitForSelector('.vj-jedinica', { timeout: 20000 });
}

module.exports = { SJEME, pripremi, planRunde, planSadTi, nadjiSjeme, postaviSjeme, unesi, udiUHub };
