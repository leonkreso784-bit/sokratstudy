# Italian interface: review list (DRAFT)

**Status: machine-drafted DRAFT, pending native-speaker review.** The Italian text in
`js/i18n-it.js` (a lazy package, loaded only when Italian is chosen; ADR-050) was drafted by an AI model from the English and
Croatian strings. No native speaker has read it yet. Do not present it as finished and do not
remove the "beta" tag in the language picker until the review below is done.

Issue: https://github.com/leonkreso784-bit/sokratstudy/issues/65

## What is covered

- Every key in `js/i18n.js` (about 940): navigation, landing, auth, profile, materials, Studio
  editor, offline, the game, Škola, Rokovi (deadlines), Merlin, e-mail notices.
- Form of address: **tu** (informal), friendly, aimed at students.

## What is NOT covered (still English for Italian users)

- Legal pages (`privacy.html`, `terms.html`, `faq.html`, `contact.html`): the English block is
  shown until a native speaker has reviewed an Italian legal text.
- Catalogue content (subjects, lessons, cards, quizzes): stays in the language it was written in.
- Škola task text (the generated maths prompts): the engine still produces Croatian prompts.
  An Italian variant of the templates is a separate step.
- Text that is hard-coded outside `js/i18n.js` (tracked by `npm run check:i18n`, baseline in
  `scripts/i18n-baseline.json`), page `<title>` and meta tags, generated SEO pages.

## Terminology used (please confirm or change)

| Concept | Italian used | Notes |
| --- | --- | --- |
| subject (course in the catalogue) | materia | alternative: corso. "corso" is used for the study programme ("corso di studi") |
| lesson | lezione | |
| flashcards | flashcard (mode name), schede (generic "cards") | both appear; check they read consistently |
| quiz | quiz | |
| fill in the blank | completa / spazi da completare | |
| Rokovi (deadlines) | scadenze | exams may rather be "appelli" in Italian universities, but Rokovi are Merlin deadlines |
| midterm | parziale | |
| primary school (Škola) | scuola elementare, classe | "classe" for grade |
| faculty / programme | facoltà / corso di studi | |
| account, login | accedi / esci / account | |
| AI | IA | "AI" is also common in Italian; pick one and keep it |
| practice round (Škola) | round | not "giro"; see IT-CROSSCHECK.md |

## Things the reviewer should look at first

1. Tone: is **tu** right for the Italian-language primary schools (children) as well as for
   university students? Škola text may need a simpler register.
2. Gender: strings address the user without gender where possible, but a few remain masculine
   by default ("Benvenuto su Sokrat", "Hai effettuato l'accesso", "Bravo!"). Suggest neutral
   wording if you prefer.
3. Strings split around a link or a value (the second half is appended in code), for example
   `auth.terms.pre` + link + `auth.terms.mid` + link, `sync.lastSyncedPre` + time,
   `facts.*`, `hero.title.*`. Check that the join still reads as one sentence.
4. Merlin / Rokovi screens describe menu names of a Croatian site (SRCE Merlin). Menu labels
   were translated; if Italian users see those menus in English or Croatian, keep the original
   names instead.
5. Plural forms: Italian has one/other. Where the code asks for a "few" form it gets the
   "other" text.
6. Proper names and tokens left as they are: Sokrat Study, Merlin, ISVU, AAI@EduHr, FMTU,
   Lovran, Dubrovnik, `DELETE` (the word the user types to confirm account deletion).

## How to review and hand back

Edit the values in `js/i18n-it.js` directly (`'key': 'text'`; a key that does not exist in `js/i18n.js` is an error) (keep placeholders such as `{n}`, HTML tags and
entities exactly as they are, and use no em or en dashes), or reply with a list of
`key: corrected text`. Then run `npm run check:i18n` and `npm run test:unit`.

## About 50 of the most visible strings

| # | Key | English | Croatian | Italian (draft) |
| --- | --- | --- | --- | --- |
| 1 | `nav.home` | Home | Početna | Home |
| 2 | `nav.learn` | Learn | Učenje | Impara |
| 3 | `nav.flashcards` | Flashcards | Kartice | Flashcard |
| 4 | `nav.cards` | Cards | Kartice | Schede |
| 5 | `nav.quiz` | Quiz | Kviz | Quiz |
| 6 | `nav.fill` | Fill | Dopuni | Completa |
| 7 | `nav.progress` | Progress | Napredak | Progressi |
| 8 | `nav.exercises` | Exercises | Vježbe | Esercizi |
| 9 | `topbar.subjects` | Subjects | Predmeti | Materie |
| 10 | `topbar.about` | About | O nama | Informazioni |
| 11 | `topbar.lang` | Language / Jezik | Jezik / Language | Lingua / Language |
| 12 | `auth.signIn` | Sign in | Prijava | Accedi |
| 13 | `lnav.materials` | My materials | Moji materijali | I miei materiali |
| 14 | `hero.kicker` | Any subject · any language | Bilo koje gradivo · bilo koji jezik | Qualsiasi materia · qualsiasi lingua |
| 15 | `hero.title.a` | Any material. | Bilo koje gradivo. | Qualsiasi materiale. |
| 16 | `hero.title.b` | Learn it | Uči na | Impara in |
| 17 | `hero.title.mark` | four ways | četiri načina | quattro modi |
| 18 | `hero.sub` | Nothing to prepare — the cards, the quiz and the blanks write themselves. | Ništa ne pripremaš — kartice, kviz i dopune nastaju sami. | Niente da preparare: schede, quiz e spazi da completare si scrivono da soli. |
| 19 | `door.study.t` | Start studying | Kreni učiti | Inizia a studiare |
| 20 | `door.study.d` | Pick your own material, or something ready from the catalog. | Odaberi svoje gradivo ili gotovo iz kataloga. | Scegli un tuo materiale o qualcosa di già pronto dal catalogo. |
| 21 | `door.make.t` | Make your own | Napravi svoje | Crea il tuo |
| 22 | `door.make.d` | From your notes to flashcards in a few minutes. | Od bilježaka do kartica u nekoliko minuta. | Dai tuoi appunti alle flashcard in pochi minuti. |
| 23 | `hero.ai.q` | Use Claude or ChatGPT? | Koristiš Claude ili ChatGPT? | Usi Claude o ChatGPT? |
| 24 | `hero.ai.a` | Connect it — it builds the material from your notes. | Poveži ga — on ti od bilježaka napravi materijal. | Collegalo: crea il materiale a partire dai tuoi appunti. |
| 25 | `cat.title` | Or start from the catalog | Ili kreni iz kataloga | Oppure parti dal catalogo |
| 26 | `cat.sub` | Complete subjects, already written — open one and study in seconds. | Gotovi predmeti, već napisani — otvori i uči u nekoliko sekundi. | Materie complete, già scritte: aprine una e studia in pochi secondi. |
| 27 | `cat.search` | Search subjects | Traži predmet | Cerca materie |
| 28 | `own.title` | Or write your own | Ili napiši svoje | Oppure scrivi il tuo |
| 29 | `modes.title` | The four ways | Četiri načina | I quattro modi |
| 30 | `modes.quiz.d` | Multiple choice, scored, with the reason behind each answer. | Višestruki izbor, s bodovima i obrazloženjem svakog odgovora. | Scelta multipla, con punteggio e la spiegazione dietro ogni risposta. |
| 31 | `facts.free.t` | and ad-free | i bez reklama | e senza pubblicità |
| 32 | `footer.tagline` | Write your own study material, or use one that is ready. Free, for everyone. | Napravi vlastito gradivo ili uzmi gotovo. Besplatno, za svakoga. | Scrivi il tuo materiale di studio oppure usa uno già pronto. Gratis, per tutti. |
| 33 | `cookie.text` | We use optional analytics and error-monitoring cookies. They load only if you accept. | Koristimo neobavezne kolačiće za analitiku i praćenje grešaka. Učitavaju se samo ako prihvatiš. | Usiamo cookie facoltativi di analisi e di monitoraggio degli errori. Vengono caricati solo se accetti. |
| 34 | `skola.entry.t` | Primary school | Osnovna škola | Scuola elementare |
| 35 | `skola.entry.d` | Practise maths for 4th grade. No account needed. | Vježbaj matematiku za 4. razred. Račun ti ne treba. | Esercitati con la matematica di quarta. Non serve un account. |
| 36 | `skola.pickGrade` | Pick your grade | Odaberi razred | Scegli la tua classe |
| 37 | `skola.howMany` | How many tasks: | Koliko zadataka: | Quanti esercizi: |
| 38 | `skola.fix` | Fix mistakes ({n}) | Popravi greške ({n}) | Correggi gli errori ({n}) |
| 39 | `skola.fixSub` | Old tasks in new clothes | Stari zadaci u novom ruhu | Vecchi esercizi con un vestito nuovo |
| 40 | `skola.theory` | Theory | Teorija | Teoria |
| 41 | `skola.theorySub` | Rules and examples for every topic | Pravila i primjeri za svaku temu | Regole ed esempi per ogni argomento |
| 42 | `skola.taskOf` | Task {n} of {total} | Zadatak {n} od {total} | Esercizio {n} di {total} |
| 43 | `skola.check` | Check | Provjeri | Controlla |
| 44 | `skola.right` | Correct! | Točno! | Giusto! |
| 45 | `skola.wrong` | Not quite. | Nije točno. | Non proprio. |
| 46 | `skola.correctIs` | The answer is: {x} | Točno je: {x} | La risposta è: {x} |
| 47 | `skola.explain` | Explain it to me | Objasni mi | Spiegamelo |
| 48 | `skola.mistakes.one` | One mistake. Let us look at it together. | Jedna greška. Pogledajmo je zajedno. | Un errore. Guardiamolo insieme. |
| 49 | `skola.headline.great` | Bravo! | Bravo! | Bravo! |
| 50 | `skola.lesson.yourTurn` | Your turn! | Sad ti! | Tocca a te! |
| 51 | `skola.noAccount` | No account needed. Your progress stays on this device. | Račun ti ne treba. Napredak ostaje na ovom uređaju. | Non serve un account. I tuoi progressi restano su questo dispositivo. |
| 52 | `skola.privacy` | Privacy for children | Privatnost za djecu | Privacy per i bambini |
