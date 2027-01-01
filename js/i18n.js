// ===== Sokrat Study — UI i18n (HRV program; vidi docs/archive/HRV_PLAN.md, Cigla 5) =====
// Lagani rječnik SUČELJA (NE sadržaja — sadržaj je već jednojezičan po datoteci/programu).
// Jezik se bira po AKTIVNOM PROGRAMU: program s `lang: 'hr'` u katalogu → 'hr', inače 'en'.
//
// Korištenje:
//   - statički HTML: <span data-i18n="nav.flashcards">Flashcards</span>  → applyTranslations() postavi tekst
//   - iz JS-a: t('quiz.correct')  → vrati string na trenutnom jeziku (fallback en → ključ)
//   - prebacivanje: setUiLang('hr'|'en'|'it'|'de') ili setUiLangForSubject(subjectId)
//
// Engine sadržaja se NE dira. Default je 'en' → EN iskustvo nepromijenjeno.
//
// ⚠️ TALIJANSKI (`it`) I NJEMAČKI (`de`) SU STROJNO IZRAĐENI NACRTI (BETA), JOŠ IH NIJE PROČITAO IZVORNI GOVORNIK.
// Napisani su za sučelje (svih ključeva), ne za pravne stranice ni za sadržaj kataloga. Popis što provjeriti:
// `docs/i18n/IT-REVIEW.md` i `docs/i18n/DE-REVIEW.md`. Izbornik jezika ih označava kao „beta", a pravne
// stranice za njih pokazuju engleski tekst.
//
// JEZICI (issue #65, ADR-050): popis `LANGS` niže je JEDINI izvor „koji jezici sučelja postoje".
// Jezgra (ova datoteka) nosi SAMO `en` i `hr`. Ostali jezici (`it`, `de`) žive u LIJENIM PAKETIMA
// `js/i18n-<šifra>.js` koji se dovlače tek kad ih korisnik IZABERE (spremljen izbor ili klik u izborniku)
// i upisuju se u DICT kroz `window.SokratI18nPaket(šifra, { ključ: 'tekst' })`. Nikad se ne biraju po
// uređaju (boot.js to ne zna) i nikad nisu na posjetiteljevom putu (`check:budget`). Dok paket ne stigne
// (ili ako ne stigne, npr. offline) ključ pada na `en`, pa na `hr`, a nikad ne ostaje prazan.
// Šifre koje boot.js zna prije prvog crtanja (`JEZICI`) moraju biti isti popis (čuva `tests/unit/jezik-boot.test.js`).

(function () {
  'use strict';

  // ---- Jezici sučelja. Redoslijed = redoslijed u izborniku. `beta` = nacrt, čeka recenziju. ----
  // `paket: true` = jezik NIJE u jezgri nego u lijenom paketu `js/i18n-<šifra>.js`.
  /** @type {ReadonlyArray<{ code: string, name: string, beta?: boolean, paket?: boolean }>} */
  const LANGS = [
    { code: 'hr', name: 'Hrvatski' },
    { code: 'en', name: 'English' },
    { code: 'it', name: 'Italiano', beta: true, paket: true },
    { code: 'de', name: 'Deutsch', beta: true, paket: true },
  ];
  const CODES = LANGS.map(function (l) { return l.code; });
  /** @param {unknown} v */
  const isLang = function (v) { return typeof v === 'string' && CODES.indexOf(v) >= 0; };
  // Kojim redom se traži prijevod kad trenutni jezik nema ključ (iza samog jezika).
  const FALLBACK = ['en', 'hr'];

  // ---- Rječnik (en je izvor; hr je prijevod; ostali jezici dolaze iz lijenih paketa). Ključevi su točkasti za grupiranje. ----
  // ⚠️ Jedini `it`/`de` koji ostaje ovdje je `topbar.langCode`: oznaka u gumbu mora biti točna od prvog kadra.
  /** @type {Record<string, { en: string, hr: string, [jezik: string]: string | undefined }>} */
  const DICT = {
    // Study navigacija (tabovi) + home kartice
    'nav.home': { en: 'Home', hr: 'Početna' },
    'nav.learn': { en: 'Learn', hr: 'Učenje' },
    'nav.flashcards': { en: 'Flashcards', hr: 'Kartice' },
    'nav.cards': { en: 'Cards', hr: 'Kartice' },
    'nav.quiz': { en: 'Quiz', hr: 'Kviz' },
    'nav.fill': { en: 'Fill', hr: 'Dopuni' },
    'nav.progress': { en: 'Progress', hr: 'Napredak' },
    'nav.map': { en: 'Map', hr: 'Karta' },
    'nav.video': { en: 'Video', hr: 'Video' },
    'video.title': { en: 'Lesson videos', hr: 'Videi lekcije' },
    'video.none': { en: 'This lesson has no videos yet.', hr: 'Ova lekcija još nema videa.' },
    'video.list': { en: 'Videos in this lesson', hr: 'Videi u ovoj lekciji' },
    'video.scenes': { en: '{n} scenes', hr: 'scena: {n}' },
    'video.count': { en: '{n} / {total}', hr: '{n} / {total}' },
    'video.play': { en: 'Play', hr: 'Pokreni' },
    'video.pause': { en: 'Pause', hr: 'Pauza' },
    'video.replay': { en: 'Replay', hr: 'Pogledaj ponovno' },
    'video.prev': { en: 'Previous scene', hr: 'Prethodna scena' },
    'video.next': { en: 'Next scene', hr: 'Sljedeća scena' },
    'video.term': { en: 'Term', hr: 'Pojam' },
    'video.check': { en: 'Check yourself', hr: 'Provjeri se' },
    'video.remember': { en: 'Remember', hr: 'Zapamti' },
    'video.correct': { en: 'Correct!', hr: 'Točno!' },
    'video.wrong': { en: 'Not quite.', hr: 'Nije točno.' },
    'video.soundOn': { en: 'Turn on voice', hr: 'Uključi glas' },
    'video.soundOff': { en: 'Turn off voice', hr: 'Isključi glas' },
    'nav.exercises': { en: 'Exercises', hr: 'Vježbe' },

    // a11y imena skrolabilnih regija (MREŽA B3c) — čita ih čitač ekrana, ne ekran
    'a11y.formula': { en: 'Mathematical formula', hr: 'Matematička formula' },
    'a11y.table': { en: 'Table', hr: 'Tablica' },
    'a11y.videoPlay': { en: 'Load and play YouTube video', hr: 'Učitaj i pokreni YouTube video' },
    'a11y.video': { en: 'YouTube video', hr: 'YouTube video' },

    // Admin (F4 CRUD) — vidljivo samo adminu
    'admin.title': { en: 'Admin', hr: 'Admin' },
    'admin.openStudio': { en: 'Studio editor', hr: 'Studio editor' },

    // ⚠️ T6 · ČUVAR STRANICE EDITORA. Editor od T6 ima pravu adresu, pa mora umjeti
    // REĆI zašto nekoga ne pušta — a to je prvi tekst koji posjetitelj ondje vidi.
    // Dvojezično od prvog retka: T4 je pokazao da je zakucani engleski dug koji se
    // plaća kasnije, i to na najgoroj mogućoj površini (ondje pravnoj, ovdje na vratima).
    'editor.checking': { en: 'Checking your access…', hr: 'Provjeravam pristup…' },
    'editor.backToMaterials': { en: 'Back to my materials', hr: 'Natrag na moje materijale' },
    'editor.signInFirst': { en: 'Sign in to edit your material.', hr: 'Za uređivanje se treba prijaviti.' },
    'editor.notYours': { en: "This material isn't available.", hr: 'Ovaj materijal nije dostupan.' },
    'editor.loadFail': { en: "The material couldn't be loaded.", hr: 'Materijal se nije mogao učitati.' },
    'editor.adminOnly': { en: 'Editing the catalogue is for administrators.', hr: 'Uređivanje kataloga je samo za administratora.' },
    'editor.noAuth': { en: 'Sign-in is unavailable right now.', hr: 'Prijava trenutno nije dostupna.' },
    'admin.desc': { en: 'Edit study content directly. Every change is versioned and can be undone.', hr: 'Uređuj sadržaj izravno. Svaka izmjena se verzionira i može se poništiti.' },
    'admin.editContent': { en: 'Edit content', hr: 'Uredi sadržaj' },
    'admin.comingSoon': { en: 'Content editor — coming in the next step.', hr: 'Uređivač sadržaja — stiže u sljedećem koraku.' },
    'admin.viewerNote': { en: 'Edit flashcards, quiz, fill-in-the-blank and learn content inline. Every change is versioned and can be undone.', hr: 'Uredi kartice, kviz, dopune i sadržaj učenja izravno. Svaka izmjena se verzionira i može poništiti.' },
    'admin.subject': { en: 'Subject', hr: 'Predmet' },
    'admin.lesson': { en: 'Lesson', hr: 'Lekcija' },
    'admin.selectSubject': { en: '— select subject —', hr: '— odaberi predmet —' },
    'admin.selectLesson': { en: '— select lesson —', hr: '— odaberi lekciju —' },
    'admin.loading': { en: 'Loading…', hr: 'Učitavanje…' },
    'admin.loadFail': { en: 'Could not load content.', hr: 'Nije moguće učitati sadržaj.' },
    'admin.noCards': { en: 'No flashcards in this lesson.', hr: 'Nema kartica u ovoj lekciji.' },
    'admin.edit': { en: 'Edit', hr: 'Uredi' },
    'admin.editCard': { en: 'Edit flashcard', hr: 'Uredi karticu' },
    'admin.addCard': { en: 'Add flashcard', hr: 'Dodaj karticu' },
    'admin.addCardBtn': { en: 'Add flashcard', hr: 'Dodaj karticu' },
    'admin.addQuiz': { en: 'Add quiz question', hr: 'Dodaj kviz pitanje' },
    'admin.addQuizBtn': { en: 'Add quiz question', hr: 'Dodaj kviz pitanje' },
    'admin.addFill': { en: 'Add fill-in-the-blank', hr: 'Dodaj nadopunjavanje' },
    'admin.addFillBtn': { en: 'Add fill-in-the-blank', hr: 'Dodaj nadopunjavanje' },
    // U6d — kategorije-UI (dodaj/uredi kategoriju)
    'admin.addCategory': { en: 'Add category', hr: 'Dodaj kategoriju' },
    'admin.addCategoryBtn': { en: 'Add category', hr: 'Dodaj kategoriju' },
    'admin.editCategory': { en: 'Edit category', hr: 'Uredi kategoriju' },
    'admin.catName': { en: 'Name', hr: 'Naziv' },
    'admin.catIcon': { en: 'Icon (FontAwesome class)', hr: 'Ikona (FontAwesome klasa)' },
    'admin.catColor': { en: 'Color', hr: 'Boja' },
    'admin.catNameErr': { en: 'Category name must not be empty.', hr: 'Naziv kategorije ne smije biti prazan.' },
    'admin.moveUp': { en: 'Move up', hr: 'Pomakni gore' },
    'admin.moveDown': { en: 'Move down', hr: 'Pomakni dolje' },
    'admin.removeCategory': { en: 'Remove category', hr: 'Obriši kategoriju' },
    'admin.removeCatTitle': { en: 'Remove category?', hr: 'Obrisati kategoriju?' },
    'admin.removeCatMsg': { en: 'This category and all its cards/quiz will be removed from the draft. You can restore it by discarding the draft.', hr: 'Ova kategorija i sve njezine kartice/kviz bit će uklonjeni iz drafta. Možeš ih vratiti odbacivanjem drafta.' },
    'admin.remove': { en: 'Remove', hr: 'Obriši' },
    'admin.removeItem': { en: 'Remove', hr: 'Obriši' },
    'admin.removeItemTitle': { en: 'Remove item?', hr: 'Obrisati stavku?' },
    'admin.removeItemMsg': { en: 'This item will be removed from the draft. You can restore it by discarding the draft.', hr: 'Ova stavka bit će uklonjena iz drafta. Možeš je vratiti odbacivanjem drafta.' },
    'admin.question': { en: 'Question', hr: 'Pitanje' },
    'admin.answer': { en: 'Answer', hr: 'Odgovor' },
    'admin.save': { en: 'Save', hr: 'Spremi' },
    'admin.saving': { en: 'Saving…', hr: 'Spremanje…' },
    'admin.saveOk': { en: 'Flashcard saved.', hr: 'Kartica spremljena.' },
    'admin.saveErr': { en: 'Could not save.', hr: 'Spremanje nije uspjelo.' },
    'admin.emptyErr': { en: 'Question and answer must not be empty.', hr: 'Pitanje i odgovor ne smiju biti prazni.' },
    // M5a — mjera duljine kartice ({max} popunjava SokratCardLimits.HARD, da broj ne živi u dvije kopije)
    'admin.tooLongErr': {
      en: 'Too long — a flashcard holds at most {max} characters. Move the detail into Learn.',
      hr: 'Predugo — kartica prima najviše {max} znakova. Detalj prebaci u Učenje.'
    },
    'admin.notInDb': { en: 'This subject is not in the database yet.', hr: 'Ovaj predmet još nije u bazi.' },
    // U3 — draft-mod (uredi → radna kopija → Objavi/Odbaci)
    'admin.editLesson': { en: 'Edit lesson', hr: 'Uredi lekciju' },
    'admin.resumeEditing': { en: 'Resume editing', hr: 'Nastavi uređivanje' },
    'admin.draftOn': { en: 'Editing draft — changes stay local until you publish.', hr: 'Uređuješ draft — promjene su lokalne dok ne objaviš.' },
    'admin.draftNote': { en: 'edits the draft — publish to save (final syncs on publish).', hr: 'uređuje draft — objavi za spremanje (finalni se sinka pri objavi).' },
    'admin.draftSaved': { en: 'Saved to draft.', hr: 'Spremljeno u draft.' },
    'admin.draftRestored': { en: 'Unsaved draft restored.', hr: 'Vraćen nespremljeni draft.' },
    'admin.publish': { en: 'Publish', hr: 'Objavi' },
    'admin.publishOk': { en: 'Published.', hr: 'Objavljeno.' },
    'admin.publishErr': { en: 'Publish failed.', hr: 'Objava nije uspjela.' },
    // U4 — publish-RPC (base_version optimistic concurrency)
    'admin.publishConflict': { en: 'This lesson was changed elsewhere in the meantime — reopen it and repeat the edit.', hr: 'Netko je u međuvremenu promijenio ovu lekciju — ponovno je otvori i ponovi izmjenu.' },
    'admin.discard': { en: 'Discard', hr: 'Odbaci' },
    'admin.discardTitle': { en: 'Discard changes?', hr: 'Odbaciti promjene?' },
    'admin.discardMsg': { en: 'All unpublished changes to this lesson will be lost.', hr: 'Sve neobjavljene promjene ove lekcije bit će izgubljene.' },
    // F4.4 — quiz editing
    'admin.flashcards': { en: 'Flashcards', hr: 'Kartice' },
    'admin.quiz': { en: 'Quiz', hr: 'Kviz' },
    'admin.noContent': { en: 'No flashcards or quiz in this lesson.', hr: 'Nema kartica ni kviza u ovoj lekciji.' },
    'admin.editQuiz': { en: 'Edit quiz question', hr: 'Uredi kviz pitanje' },
    'admin.options': { en: 'Options (pick the correct one)', hr: 'Odgovori (odaberi točan)' },
    'admin.addOption': { en: 'Add option', hr: 'Dodaj odgovor' },
    'admin.removeOption': { en: 'Remove option', hr: 'Ukloni odgovor' },
    'admin.correct': { en: 'Correct', hr: 'Točan' },
    'admin.quizSaveOk': { en: 'Quiz question saved.', hr: 'Kviz pitanje spremljeno.' },
    'admin.quizEmptyErr': { en: 'Question and all options must not be empty.', hr: 'Pitanje i svi odgovori ne smiju biti prazni.' },
    'admin.quizCountErr': { en: 'A question needs 2–6 options.', hr: 'Pitanje treba 2–6 odgovora.' },
    'admin.quizCorrectErr': { en: 'Pick which option is correct.', hr: 'Odaberi koji je odgovor točan.' },
    // F4.4 — fill-in-the-blank editing
    'admin.fill': { en: 'Fill blanks', hr: 'Dopune' },
    'admin.editFill': { en: 'Edit fill-in-the-blank', hr: 'Uredi dopunjavanje' },
    'admin.sentence': { en: 'Sentence', hr: 'Rečenica' },
    'admin.insertBlank': { en: 'Insert blank', hr: 'Ubaci prazninu' },
    'admin.insertBlankHint': { en: 'Select a word — it becomes the blank and the answer.', hr: 'Označi riječ — postaje praznina i odgovor.' },
    'admin.fillEmptyErr': { en: 'Sentence and answer must not be empty.', hr: 'Rečenica i odgovor ne smiju biti prazni.' },
    'admin.fillBlankErr': { en: 'The sentence needs a blank — select a word and press the button.', hr: 'Rečenici treba praznina — označi riječ i pritisni gumb.' },
    'admin.fillAnswerCountErr': { en: 'Every blank needs its own answer.', hr: 'Svaka praznina treba svoj odgovor.' },
    'admin.fillSaveOk': { en: 'Sentence saved.', hr: 'Rečenica spremljena.' },
    // F4.4 — learn editing
    'admin.learn': { en: 'Learn', hr: 'Učenje' },
    'admin.editLearn': { en: 'Edit learn content', hr: 'Uredi sadržaj učenja' },
    'admin.learnTitle': { en: 'Title (optional)', hr: 'Naslov (nije obavezno)' },
    'admin.learnContent': { en: 'Content (HTML)', hr: 'Sadržaj (HTML)' },
    'admin.learnEmptyErr': { en: 'Content must not be empty.', hr: 'Sadržaj ne smije biti prazan.' },
    'admin.learnSaveOk': { en: 'Learn content saved.', hr: 'Sadržaj učenja spremljen.' },

    // Home tab
    'home.welcome': { en: '🎓 Welcome to Sokrat Study', hr: '🎓 Dobrodošli u Sokrat Study' },
    'home.subtitle': { en: 'Your interactive study guide', hr: 'Tvoj interaktivni vodič za učenje' },
    'home.guideTo': { en: 'Your interactive guide to', hr: 'Tvoj interaktivni vodič za' },
    'home.stat.questions': { en: 'Questions', hr: 'Pitanja' },
    'home.stat.categories': { en: 'Categories', hr: 'Kategorija' },
    'home.stat.bestScore': { en: 'Best Score', hr: 'Najbolji rezultat' },
    'home.stat.streak': { en: 'Day Streak', hr: 'Niz dana' },
    'home.chooseCategory': { en: '📚 Choose a category to study', hr: '📚 Odaberi kategoriju za učenje' },
    // BUG-056: toast kategorije. Do popravka je bio zakucan engleski (`Category: …`) i bio je
    // JEDINA posljedica klika — izbor nije čitao nijedan mod. Sad potvrđuje stvarno suženje,
    // a druga poruka je potrebna jer se ponovnim klikom izbor poništava.
    'home.categoryOn': { en: 'Category:', hr: 'Kategorija:' },
    'home.categoryOff': { en: 'All categories', hr: 'Sve kategorije' },
    // Vidljiv put natrag na cijelu lekciju — kartica „Sve" i prvi čip u traci Učenja dijele
    // isti ključ jer su ista odluka na dva ekrana.
    'home.categoryAll': { en: 'All', hr: 'Sve' },
    'home.quickStart': { en: '🚀 Quick Start', hr: '🚀 Brzi početak' },
    'home.quickQuiz': { en: 'Quick Quiz (10 questions)', hr: 'Brzi kviz (10 pitanja)' },
    'home.allFlashcards': { en: 'Flashcards', hr: 'Kartice' },
    'home.startLearning': { en: 'Start Learning', hr: 'Započni učenje' },

    // Learn
    'learn.title': { en: 'Learn - Complete Material', hr: 'Učenje – cjelovito gradivo' },
    'learn.imageClose': { en: 'Close image viewer', hr: 'Zatvori prikaz slike' },
    // F3/2 cigla 4b: ime slike u gradivu (čitač ekrana) i opis slike koja ga nema (natpis preglednika).
    'learn.openImage': { en: 'Open image: {alt}', hr: 'Otvori sliku: {alt}' },
    'learn.image': { en: 'Learn image', hr: 'Slika' },
    'learn.noContent': { en: 'No content available. Please select a lesson.', hr: 'Nema sadržaja. Odaberi lekciju.' },
    'learn.noCategories': { en: 'No categories found in this lesson.', hr: 'U ovoj lekciji još nema sadržaja.' },
    'learn.noContentForCategory': { en: 'No learn content available for this category.', hr: 'Za ovu kategoriju nema sadržaja za učenje.' },
    'learn.terms': { en: '{n} terms', hr: 'pojmova: {n}' },
    'progress.allCategories': { en: 'All Categories', hr: 'Sve kategorije' },

    // Flashcards
    'fc.title': { en: 'Flashcards', hr: 'Kartice' },
    'fc.clickForAnswer': { en: 'Click for answer', hr: 'Klikni za odgovor' },
    'fc.tapForAnswer': { en: 'Tap for answer', hr: 'Dodirni za odgovor' },
    'fc.noCards': { en: 'No Cards', hr: 'Nema kartica' },
    'fc.noCardsAvailable': { en: 'No flashcards available for this lesson.', hr: 'Za ovu lekciju nema kartica.' },
    'fc.trySelecting': { en: 'Try selecting a different lesson or category.', hr: 'Pokušaj odabrati drugu lekciju ili kategoriju.' },
    'fc.dontKnow': { en: "Don't Know", hr: 'Ne znam' },
    'fc.know': { en: 'Know', hr: 'Znam' },
    'fc.prev': { en: 'Previous card', hr: 'Prethodna kartica' },   // a11y aria-label (F3 3E)
    'fc.next': { en: 'Next card', hr: 'Sljedeća kartica' },        // a11y aria-label (F3 3E)

    // Zajednički gumbi
    'common.previous': { en: 'Previous', hr: 'Prethodno' },
    'common.next': { en: 'Next', hr: 'Dalje' },
    'common.check': { en: 'Check', hr: 'Provjeri' },
    'common.submit': { en: 'Submit', hr: 'Predaj' },
    'common.restart': { en: 'Restart', hr: 'Ponovno' },
    'common.skip': { en: 'Skip', hr: 'Preskoči' },
    'common.hint': { en: 'Hint', hr: 'Pomoć' },
    'common.correct': { en: 'Correct', hr: 'Točno' },
    'common.wrong': { en: 'Wrong', hr: 'Netočno' },
    'common.cancel': { en: 'Cancel', hr: 'Odustani' },
    'common.confirm': { en: 'Confirm', hr: 'Potvrdi' },
    // Service Worker update-flow (F3 3A.3) — toast s klik-akcijom
    'sw.updateReady': { en: 'New version is ready — tap to update', hr: 'Nova verzija je spremna — dodirni za nadogradnju' },
    // a11y (F3 3E) — aria-label za skrolabilne learn tablice
    'a11y.scrollTable': { en: 'Table — scroll horizontally to see more', hr: 'Tablica — skrolaj vodoravno za više' },
    // a11y (F3 3E.2) — landmark labela za statistike na landingu
    'a11y.heroStats': { en: 'Key statistics', hr: 'Ključne statistike' },

    // Quiz
    'quiz.title': { en: 'Quiz Mode', hr: 'Način kviza' },
    'quiz.empty': { en: 'No quiz questions yet.', hr: 'Još nema pitanja za kviz.' },
    'fill.empty': { en: 'No fill-in questions yet.', hr: 'Još nema pitanja za dopunjavanje.' },
    'study.emptyEdit': { en: 'Open the editor', hr: 'Otvori uređivač' },
    'quiz.subtitle': { en: 'Test your knowledge!', hr: 'Provjeri svoje znanje!' },
    'quiz.numQuestions': { en: 'Number of questions:', hr: 'Broj pitanja:' },
    'quiz.opt.5': { en: '5 questions', hr: '5 pitanja' },
    'quiz.opt.10': { en: '10 questions', hr: '10 pitanja' },
    'quiz.opt.20': { en: '20 questions', hr: '20 pitanja' },
    'quiz.opt.all': { en: 'All questions', hr: 'Sva pitanja' },
    'quiz.categoryLabel': { en: 'Category:', hr: 'Kategorija:' },
    'quiz.start': { en: 'Start Quiz', hr: 'Pokreni kviz' },
    'quiz.reviewWrong': { en: 'Review Wrong Answers', hr: 'Pregled netočnih odgovora' },
    'quiz.tryAgain': { en: 'Try Again', hr: 'Pokušaj ponovno' },
    'quiz.newQuiz': { en: 'New Quiz', hr: 'Novi kviz' },
    'quiz.correct': { en: 'Correct!', hr: 'Točno!' },
    'quiz.incorrect': { en: 'Incorrect', hr: 'Netočno' },
    'quiz.question': { en: 'Question', hr: 'Pitanje' },
    'quiz.review.question': { en: 'Question:', hr: 'Pitanje:' },
    'quiz.review.yourAnswer': { en: 'Your answer:', hr: 'Tvoj odgovor:' },
    'quiz.review.correctAnswer': { en: 'Correct answer:', hr: 'Točan odgovor:' },
    'quiz.time': { en: 'Time', hr: 'Vrijeme' },
    // Quiz rezultat — naslovi/poruke po postotku (EN = ORIGINALNI tekst → EN nepromijenjen)
    'quiz.res.perfect.t': { en: 'Excellent!', hr: 'Izvrsno!' },
    'quiz.res.perfect.m': { en: 'Perfect knowledge!', hr: 'Savršeno znanje!' },
    'quiz.res.great.t': { en: 'Great!', hr: 'Sjajno!' },
    'quiz.res.great.m': { en: 'Very good!', hr: 'Vrlo dobro!' },
    'quiz.res.good.t': { en: 'Good!', hr: 'Dobro!' },
    'quiz.res.good.m': { en: 'Keep practicing!', hr: 'Nastavi vježbati!' },
    'quiz.res.ok.t': { en: 'Need more study', hr: 'Treba još učenja' },
    'quiz.res.ok.m': { en: 'Review the material and try again!', hr: 'Ponovi gradivo i pokušaj opet!' },

    // Fill
    'fill.title': { en: 'Fill in the Blank', hr: 'Dopuni prazninu' },
    'fill.placeholder': { en: 'Type your answer...', hr: 'Upiši svoj odgovor...' },
    'fill.blankLabel': { en: 'Blank', hr: 'Praznina' },
    'fill.correctAnswerLabel': { en: 'Correct answer:', hr: 'Točan odgovor:' },
    'fill.correct': { en: 'Correct!', hr: 'Točno!' },
    'fill.wrong': { en: 'Wrong!', hr: 'Netočno!' },
    'fill.completed': { en: 'You completed all Fill-in-the-blank questions!', hr: 'Riješio si sva pitanja Dopuni prazninu!' },

    // Progress
    'prog.title': { en: 'Your Progress', hr: 'Tvoj napredak' },
    'prog.overall': { en: 'Overall Progress', hr: 'Ukupan napredak' },
    'prog.learned': { en: 'learned', hr: 'naučeno' },
    'prog.avgScore': { en: 'Average score:', hr: 'Prosječan rezultat:' },
    'prog.totalQuizzes': { en: 'Total quizzes:', hr: 'Ukupno kvizova:' },
    'prog.accuracy': { en: 'Accuracy:', hr: 'Točnost:' },
    'prog.solved': { en: 'Solved:', hr: 'Riješeno:' },
    'prog.completed': { en: 'Completed:', hr: 'Završeno:' },
    'prog.attempts': { en: 'Attempts:', hr: 'Pokušaja:' },
    'prog.avgBest': { en: 'Avg best score:', hr: 'Prosj. najbolji rezultat:' },
    'prog.byCategory': { en: 'Progress by Category', hr: 'Napredak po kategoriji' },
    'prog.history': { en: 'Study History', hr: 'Povijest učenja' },
    'prog.reset': { en: 'Reset Progress', hr: 'Poništi napredak' },

    // Exercises
    'ex.subtitle': { en: 'Interactive, auto-graded practice problems.', hr: 'Interaktivni zadaci s automatskim ocjenjivanjem.' },
    'ex.empty': { en: 'No exercises yet for this lesson.', hr: 'Za ovu lekciju još nema vježbi.' },

    // Slijepa karta (F3/2) — sučelje; imena mjesta su gradivo i ne prevode se (ADR-012).
    // `{…}` popunjava `js/blind-map.js` kroz `.replace`.
    'map.title': { en: 'Blind Map', hr: 'Slijepa karta' },
    'map.heading': { en: 'Interactive Blind Map', hr: 'Interaktivna slijepa karta' },
    'map.intro': { en: 'Click on the map to find the requested location', hr: 'Klikni na karti i pronađi traženo mjesto' },
    'map.level.cities': { en: 'Cities', hr: 'Gradovi' },
    'map.level.islands': { en: 'Islands', hr: 'Otoci' },
    'map.level.nationalParks': { en: 'National Parks', hr: 'Nacionalni parkovi' },
    'map.level.natureParks': { en: 'Nature Parks', hr: 'Parkovi prirode' },
    'map.level.regions': { en: 'Regions', hr: 'Regije' },
    'map.task': { en: 'Click on the location of:', hr: 'Pokaži na karti:' },
    'map.noSelection': { en: 'No location selected', hr: 'Nijedno mjesto nije odabrano' },
    'map.clicked': { en: 'Clicked: X={x}, Y={y}', hr: 'Odabrano: X={x}, Y={y}' },
    'map.clear': { en: 'Clear', hr: 'Poništi' },
    'map.progress': { en: 'Progress:', hr: 'Napredak:' },
    'map.score': { en: 'Score:', hr: 'Bodovi:' },
    'map.pts': { en: 'pts', hr: 'bod.' },
    'map.selectFirst': { en: 'Click on the map to select a location first', hr: 'Najprije klikni na karti i odaberi mjesto' },
    'map.correct': { en: "Correct! That's {name}!", hr: 'Točno! To je {name}!' },
    'map.wrong': { en: "That's not right. {name} is elsewhere. ({n}px off)", hr: 'Nije točno. {name} je drugdje (promašaj {n} px).' },
    'map.finished': { en: 'Finished! {correct}/{total} correct ({pct}%). Score: {score}', hr: 'Gotovo! Točno {correct}/{total} ({pct} %). Bodovi: {score}' },
    'map.loading': { en: 'Loading map...', hr: 'Učitavanje karte…' },
    'map.loadError': { en: 'Map could not be loaded', hr: 'Karta se nije mogla učitati' },

    // ===== Landing (chrome — marketing copy; EN = originalni tekst) =====
    'lnav.subjects': { en: 'Subjects', hr: 'Predmeti' },
    // `lnav.how` / `lnav.modes` / `lnav.about` obrisani u C2 zajedno sa sidrenim linkovima i
    // sekcijama „How it works" / „Study modes" na koje su pokazivali. Ključ koji nitko ne
    // čita je mrtav kod, ne rezerva (ADR-027).
    // ⚠️ Rječnik je presuđen u ADR-026: korisnikovo je „materijal", a „gradivo" = JAVNI katalog.
    // Ne piši „Moje gradivo" — to bi značilo suprotno od onoga što stranica pokazuje.
    'lnav.materials': { en: 'My materials', hr: 'Moji materijali' },
    'cta.start.lower': { en: 'Start studying', hr: 'Počni učiti' },
    'auth.signIn': { en: 'Sign in', hr: 'Prijava' },
    // ── HERO ──────────────────────────────────────────────────────────────
    // ⚠️ Tekst više NE spominje FMTU ni godine studija (Leon, 2026-08-12: „zbog UGC-a
    // platformu gradimo za sve"). Naslov tvrdi jednu mehaniku, a prikaz ispod je dokazuje.
    'hero.kicker': { en: 'Any subject · any language', hr: 'Bilo koje gradivo · bilo koji jezik' },
    // ⚠️ Naslov POKRIVA OBA IZVORA gradiva (spec §7.13). „Napiši jednom" je bilo obećanje
    // UGC-a, kao što je „Nađi svoj predmet" obećanje kataloga — svaka od te dvije verzije
    // pola posjetitelja odmah isključi. Odakle gradivo dolazi je detalj nabave; proizvod
    // je pretvorba, i nju naslov imenuje.
    'hero.title.a': { en: 'Any material.', hr: 'Bilo koje gradivo.' },
    'hero.title.b': { en: 'Learn it ', hr: 'Uči na ' },
    'hero.title.mark': { en: 'four ways', hr: 'četiri načina' },
    'hero.title.c': { en: '.', hr: '.' },
    // ⚠️ T5 · SKRAĆENO SA 135 NA 72 ZNAKA, I TO NIJE ŠTEDNJA NEGO BRISANJE DUPLIKATA.
    // Prva polovica („uzmi gotovo ili napiši svoje") stajala je DOSLOVNO u opisu prvih
    // vrata ispod, a druga je nabrajala četiri načina koje naslov IMENUJE i koje sekcija
    // niže POKAZUJE na pravoj lekciji — prvi ekran je istu stvar govorio tri puta. Ostalo
    // je ono što nigdje drugdje ne piše: da se ne pripremaju ručno. Mjereno na 320 px:
    // pet redaka → dva, i tek time vrata ulaze u prvi ekran (spec §9.12).
    'hero.sub': {
        en: 'Nothing to prepare — the cards, the quiz and the blanks write themselves.',
        hr: 'Ništa ne pripremaš — kartice, kviz i dopune nastaju sami.'
    },


    // ── DVOJE VRATA ───────────────────────────────────────────────────────
    'door.study.t': { en: 'Start studying', hr: 'Kreni učiti' },
    'door.study.d': { en: 'Pick your own material, or something ready from the catalog.', hr: 'Odaberi svoje gradivo ili gotovo iz kataloga.' },
    'door.study.m': { en: ' subjects ready', hr: ' predmeta spremno' },
    'door.make.t': { en: 'Make your own', hr: 'Napravi svoje' },
    'door.make.d': { en: 'From your notes to flashcards in a few minutes.', hr: 'Od bilježaka do kartica u nekoliko minuta.' },
    // F3/1 (Leon, 16.09.): do tada „private until you share it" — obećanje dijeljenja koje ne postoji (PRD §7).
    'door.make.m': { en: 'Editor · private to you', hr: 'Editor · vidljivo samo tebi' },
    'hero.ai.q': { en: 'Use Claude or ChatGPT?', hr: 'Koristiš Claude ili ChatGPT?' },
    'hero.ai.a': { en: 'Connect it — it builds the material from your notes.', hr: 'Poveži ga — on ti od bilježaka napravi materijal.' },

    // ── KATALOG + ČINJENICE ───────────────────────────────────────────────
    'cat.title': { en: 'Or start from the catalog', hr: 'Ili kreni iz kataloga' },
    'cat.sub': { en: 'Complete subjects, already written — open one and study in seconds.', hr: 'Gotovi predmeti, već napisani — otvori i uči u nekoliko sekundi.' },
    'cat.search': { en: 'Search subjects', hr: 'Traži predmet' },
    'cat.program': { en: 'Programme', hr: 'Program' },
    'cat.all': { en: 'All', hr: 'Svi' },
    'cat.none': { en: 'No subject matches that.', hr: 'Nijedan predmet ne odgovara.' },
    // ➕ posljednja pločica — jedina koja kaže da katalog nije zatvoren popis (§7.13).
    'cat.make.t': { en: 'Your subject', hr: 'Tvoj predmet' },
    'cat.make.d': { en: "Not on the list? Write it yourself.", hr: 'Nema ga na popisu? Napiši ga sam.' },

    // ③ Svoje gradivo — puna sekcija (§7.13). Primjeri su NAMJERNO izvan fakulteta.
    'own.title': { en: 'Or write your own', hr: 'Ili napiši svoje' },
    'own.sub': {
      en: 'Anything you study — a law course, a language, your driving test. If you can write it down, you can study it here.',
      hr: 'Bilo što što učiš — kolegij prava, jezik, vozački ispit. Ako to možeš zapisati, ovdje to možeš i učiti.'
    },
    'own.s1.t': { en: 'Write it down', hr: 'Zapiši' },
    'own.s1.d': {
      en: 'Paste your notes or type them straight in. Sections, images, tables and formulas all fit.',
      hr: 'Zalijepi bilješke ili piši izravno. Sekcije, slike, tablice i formule sve stanu.'
    },
    'own.s2.t': { en: 'Add cards and questions', hr: 'Dodaj kartice i pitanja' },
    'own.s2.d': {
      en: 'Flashcards, quiz questions and fill-in-the-blanks live next to the material they came from.',
      hr: 'Kartice, kviz-pitanja i dopune stoje uz gradivo iz kojeg su nastali.'
    },
    'own.s3.t': { en: 'Study it four ways', hr: 'Uči na četiri načina' },
    'own.s3.d': {
      en: 'The same four modes as every subject in the catalog. Progress is saved and synced.',
      hr: 'Ista četiri moda kao i svaki predmet u katalogu. Napredak se sprema i sinkronizira.'
    },
    'own.shelf': {
      en: 'For example, a shelf that has nothing to do with any faculty:',
      hr: 'Na primjer, polica koja nema veze ni s jednim fakultetom:'
    },
    'own.ex1': { en: 'Roman Law', hr: 'Rimsko pravo' },
    'own.ex2': { en: 'German B1', hr: 'Njemački B1' },
    'own.ex3': { en: 'Anatomy', hr: 'Anatomija' },
    'own.ex4': { en: 'Driving theory', hr: 'Vozački ispit' },
    'own.cta': { en: 'Make your own material', hr: 'Napravi svoj materijal' },

    // ⑤ Četiri načina. NASLOVI MODOVA NAMJERNO KORISTE `nav.*` KLJUČEVE (Learn/
    // Flashcards/Quiz/Fill) — preimenuje li se mod, landing se mijenja s njim i ne
    // ostaje jedini ekran sa starim imenom. Ovdje su samo OPISI.
    'modes.title': { en: 'The four ways', hr: 'Četiri načina' },
    'modes.sub': {
      en: 'Every subject — from the catalog or your own — opens in all four. Nothing to set up.',
      hr: 'Svaki predmet — iz kataloga ili tvoj — otvara se u sva četiri. Ništa se ne podešava.'
    },
    'modes.learn.d': { en: 'The material itself — sections, images, tables, formulas.', hr: 'Samo gradivo — sekcije, slike, tablice, formule.' },
    'modes.cards.d': { en: 'Question on one side, answer on the other. Short by design.', hr: 'Pitanje s jedne strane, odgovor s druge. Kratko po pravilu.' },
    'modes.quiz.d': { en: 'Multiple choice, scored, with the reason behind each answer.', hr: 'Višestruki izbor, s bodovima i obrazloženjem svakog odgovora.' },
    'modes.fill.d': { en: 'Type the missing term. Harder than recognising it in a list.', hr: 'Upiši pojam koji nedostaje. Teže nego prepoznati ga na popisu.' },

    // ⑥ MCP — samo ono što konektor DANAS radi (supabase/functions/mcp/alati.ts).
    'mcp.title': { en: 'Your AI writes it from your script', hr: 'Tvoj AI ga napiše iz tvoje skripte' },
    'mcp.sub': {
      en: 'Connect Claude or ChatGPT and give it your script. It writes the explanation, flashcards, quiz and fill-ins, and puts the material on your shelf.',
      hr: 'Spoji Claude ili ChatGPT i daj mu svoju skriptu. Napisat će objašnjenje, kartice, kviz i dopune i staviti materijal na tvoju policu.'
    },
    'mcp.note': {
      en: 'It works only with your own material. The catalog stays as it is.',
      hr: 'Radi samo s tvojim gradivom. Katalog ostaje kakav jest.'
    },
    'facts.free.b': { en: 'Free', hr: 'Besplatno' },
    'facts.free.t': { en: ' and ad-free', hr: ' i bez reklama' },
    'facts.offline.t': { en: 'Works ', hr: 'Radi ' },
    'facts.offline.b': { en: 'offline', hr: 'offline' },
    'facts.progress.t': { en: 'Progress is ', hr: 'Napredak se ' },
    'facts.progress.b': { en: 'saved', hr: 'pamti' },
    'facts.private.t': { en: 'Your material stays ', hr: 'Tvoje gradivo je ' },
    'facts.private.b': { en: 'private', hr: 'privatno' },
    // `stats.*`, `sec.*`, `how.*`, `mode.*`, `cta.title/sub` obrisani u C2: stats bar i
    // sekcije „How it works" / „Study modes" / završni CTA više ne postoje. Sve su TVRDILE
    // ono što živi prikaz u heroju POKAZUJE — a tri odlomka koja objašnjavaju proizvod su
    // sama po sebi priznanje da proizvod nije razumljiv.
    'footer.tagline': { en: 'Write your own study material, or use one that is ready. Free, for everyone.', hr: 'Napravi vlastito gradivo ili uzmi gotovo. Besplatno, za svakoga.' },
    'footer.explore': { en: 'Explore', hr: 'Istraži' },
    /* Jedina POVEZNICA na generirane stranice kataloga (`/predmeti.html`) iz aplikacije.
       Namjerno u podnožju, ne u traci: ADR-035 kaže da je katalog „početna zaliha, nikad
       naslov priče", pa ulaz iz tražilice ne smije postati naslov. Tražilici je dovoljna
       jedna poveznica + sitemap; čovjeku je hero i dalje UGC. */
    'footer.allSubjects': { en: 'All subjects', hr: 'Svi predmeti' },
    'footer.about': { en: 'About', hr: 'O nama' },
    'footer.aboutUs': { en: 'About us', hr: 'O nama' },
    'footer.contact': { en: 'Contact', hr: 'Kontakt' },
    'footer.faq': { en: 'FAQ', hr: 'Česta pitanja' },
    'footer.legal': { en: 'Legal', hr: 'Pravno' },
    'footer.privacy': { en: 'Privacy Policy', hr: 'Pravila privatnosti' },
    'footer.terms': { en: 'Terms of Use', hr: 'Uvjeti korištenja' },
    'footer.community': { en: 'Community rules', hr: 'Pravila zajednice' },
    'footer.cookies': { en: 'Cookie settings', hr: 'Postavke kolačića' },
    'footer.rights': { en: '© 2026 Sokrat Study · Leon Kreso. All rights reserved.', hr: '© 2026 Sokrat Study · Leon Kreso. Sva prava pridržana.' },
    // ⚠️ `about.*` · DRUGA površina sa zakucanim engleskim, nađena tek 2026-08-24 —
    // cijela stranica „O nama" imala je NULA `data-i18n` atributa. T4 je istu stvar
    // našao na cookie-traci i zapisao pouku („zakucani engleski je dug koji se plaća
    // kasnije"), ali je pouka bila zapisana kao ANEGDOTA o jednoj traci, pa nitko nije
    // prebrojao ostale površine. Zato od danas postoji brana koja to broji, a ne pamti.
    //
    // ⚠️ Odlomak misije je izgubio inline `<strong>`/`<em>`: `applyTranslations` postavlja
    // `textContent`, pa bi svaki `data-i18n` na odlomku s markupom taj markup pojeo.
    // Alternativa je bila dodati `data-i18n-html` — dakle NOV innerHTML-put, i to točno
    // ondje gdje je projekt već jednom platio granicu (BUG-025). Tri kurzivne riječi ne
    // vrijede novog sinka; ime autora ionako stoji podebljano u kartici „Creator".
    // ⚠️ TEKST JE LEONOVA ODLUKA, ne nusprodukt cigle (2026-08-24): od tri ponuđena smjera
    // izabran je **B — oboje ravnopravno**, koji prati ADR-029 kakav danas stoji. Zatečeni
    // tekst je platformu opisivao kao mjesto koje **dijeli gotovo gradivo** i nije imao nijednu
    // rečenicu o tome da korisnik smije napraviti svoje — dakle proizvod je otišao naprijed,
    // a opis je ostao. Isti opis živi i u `<title>`/`meta`/OG u `index.html`; **jedna priča,
    // tri mjesta** — ako se mijenja, mijenja se svugdje (brana: `tests/seo.spec.js`).
    // ⚠ **NIJEDNA REČENICA NE SMIJE NOSITI BROJ PREDMETA.** Jedini ručno pisan broj u projektu
    // je statični fallback u `index.html` i njega čuva `npm run verify`; svaki drugi bi tiho
    // ostario (landing je to već jednom imao NA PRODUKCIJI — pisao 17 kad ih je bilo 22).
    'about.title': { en: 'About Sokrat Study', hr: 'O platformi Sokrat Study' },
    'about.tagline': { en: 'Study what is ready, or make your own', hr: 'Uči iz gotovog — ili napravi svoje' },
    'about.mission.h': { en: 'Our Mission', hr: 'Naša misija' },
    'about.mission.p': { en: 'Sokrat Study turns study material into something that asks you questions instead of just showing you answers. It is built by Leon Kreso and it is free — whether the material is already here or you write it yourself.', hr: 'Sokrat Study pretvara gradivo u nešto što te ispituje, umjesto da ti samo pokazuje odgovore. Radi ga Leon Kreso i besplatno je — svejedno je li gradivo već ovdje ili ga sam napišeš.' },
    'about.do.h': { en: 'What We Do', hr: 'Što radimo' },
    // F3/1 (Leon, 16.09.): „several programmes" nije bilo točno (jedan smjer, dva jezika) · oznake su
    // stvarni načini učenja (sažetaka nikad nije bilo) · „Contribute" je pozivao da se gradivo šalje,
    // pa je postao „Get in touch" · glas je MNOŽINA kao na FAQ-u, Kontaktu i u Pravilima („write to us").
    'about.do.p': { en: 'Wherever the material comes from, it works the same way: read it, then practise it as flashcards, a quiz or fill-in-the-blanks. The catalogue holds ready university subjects; the editor lets you build your own from your notes.', hr: 'Svejedno odakle gradivo dolazi, radi na isti način: pročitaš ga, pa uvježbaš karticama, kvizom ili dopunama. U katalogu stoje gotovi fakultetski predmeti, a u editoru napraviš vlastite iz svojih bilježaka.' },
    'about.feat.learn': { en: 'Learn', hr: 'Učenje' },
    'about.feat.flashcards': { en: 'Flashcards', hr: 'Kartice' },
    'about.feat.quiz': { en: 'Quiz', hr: 'Kviz' },
    'about.feat.fill': { en: 'Fill-in-the-blanks', hr: 'Dopune' },
    'about.contact.h': { en: 'Get in touch', hr: 'Javi nam se' },
    'about.contact.p': { en: 'Your own material you make right here, and it stays yours. Found a mistake or have an idea? Write to us.', hr: 'Vlastito gradivo napraviš ovdje i ostaje tvoje. Vidiš grešku ili imaš ideju? Piši nam.' },
    'about.creator.role': { en: 'Founder & developer', hr: 'Osnivač i developer' },
    // T4 · Cookie-traka. Do sada je bila JEDINA površina sa zakucanim engleskim tekstom —
    // a to je pravni tekst, ne ukras. ⚠️ Tekst je namjerno kraći nego prije (171 → 100
    // znakova): na 320 px je stara rečenica bila PET redaka i traka je uzimala 38 % ekrana.
    // Ono što je izostavljeno („kako bismo razumjeli kako posjetitelji koriste…") je
    // obrazloženje koje u cijelosti stoji u Pravilima privatnosti, na koja traka vodi.
    'cookie.text': { en: 'We use optional analytics and error-monitoring cookies. They load only if you accept.', hr: 'Koristimo neobavezne kolačiće za analitiku i praćenje grešaka. Učitavaju se samo ako prihvatiš.' },
    'cookie.privacy': { en: 'Privacy Policy', hr: 'Pravila privatnosti' },
    'cookie.accept': { en: 'Accept', hr: 'Prihvaćam' },
    'cookie.reject': { en: 'Reject', hr: 'Odbijam' },
    'cookie.label': { en: 'Cookie consent', hr: 'Pristanak na kolačiće' },
    // `footer.made.*` obrisani u C2 — „Made with ❤️ for students" je ukras koji ne nosi
    // značenje (izlazni uvjet §7.6.5), a i suzio je publiku na studente.

    // ===== Browse drill-down (dinamički renderirano u browse.js) =====
    'browse.trail.faculty': { en: 'Faculty', hr: 'Fakultet' },
    'browse.trail.program': { en: 'Program', hr: 'Smjer' },
    'browse.h.faculty': { en: 'Choose your faculty', hr: 'Odaberi svoj fakultet' },
    'browse.h.program': { en: 'Choose your program', hr: 'Odaberi svoj smjer' },
    'browse.h.year': { en: 'Choose your year', hr: 'Odaberi godinu' },
    'browse.i.faculty': { en: 'Select your faculty to find your subjects.', hr: 'Odaberi fakultet da pronađeš svoje predmete.' },
    'browse.i.program': { en: 'Select your study program.', hr: 'Odaberi svoj studijski smjer.' },
    'browse.i.year': { en: 'Pick the study year you want to review.', hr: 'Odaberi studijsku godinu koju želiš ponoviti.' },
    'browse.empty.faculties': { en: 'No faculties yet.', hr: 'Još nema fakulteta.' },
    'browse.empty.programs': { en: 'No programs yet.', hr: 'Još nema smjerova.' },
    'browse.empty.years': { en: 'No years yet.', hr: 'Još nema godina.' },
    'browse.empty.subjects': { en: 'No subjects yet.', hr: 'Još nema predmeta.' },
    'browse.studyYear': { en: 'Study year', hr: 'Studijska godina' },
    'browse.semester': { en: 'Semester', hr: 'Semestar' },
    'unit.year.1': { en: 'year', hr: 'godina' },
    'unit.year.n': { en: 'years', hr: 'godine' },
    'unit.subject.1': { en: 'subject', hr: 'predmet' },
    'unit.subject.n': { en: 'subjects', hr: 'predmeta' },
    'unit.lesson.1': { en: 'lesson', hr: 'lekcija' },
    'unit.lesson.n': { en: 'lessons', hr: 'lekcije' },
    'gradivo.hr': { en: 'In Croatian', hr: 'Na hrvatskom' },
    'gradivo.en': { en: 'In English', hr: 'Na engleskom' },

    // ===== Poruke (toast/confirm/status — dinamički iz JS-a) =====
    // Progress / analytics (analytics.js)
    'msg.confirmResetProgress': { en: 'Are you sure you want to reset all progress?', hr: 'Jesi li siguran/na da želiš poništiti sav napredak?' },
    'msg.progressReset': { en: 'Progress reset!', hr: 'Napredak poništen!' },
    'msg.confirmResetAnalytics': { en: 'Are you sure you want to reset all analytics?', hr: 'Jesi li siguran/na da želiš poništiti svu statistiku?' },
    'msg.analyticsReset': { en: 'Analytics reset!', hr: 'Statistika poništena!' },
    // Auth (auth.js)
    'msg.signedInSync': { en: 'Signed in — your progress now syncs to the cloud.', hr: 'Prijavljen/a — napredak se sad sinkronizira u oblak.' },
    'msg.passwordUpdatedSignedIn': { en: 'Password updated — you are signed in.', hr: 'Lozinka promijenjena — prijavljen/a si.' },
    'msg.signedOut': { en: 'Signed out. Progress stays on this device.', hr: 'Odjavljen/a. Napredak ostaje na ovom uređaju.' },
    // Profile (profile.js)
    'msg.syncedJustNow': { en: 'Synced just now — everything is backed up.', hr: 'Sinkronizirano upravo — sve je sigurno pohranjeno.' },
    'msg.progressSynced': { en: 'Progress synced to cloud', hr: 'Napredak sinkroniziran u oblak' },
    'msg.passwordsNoMatch': { en: 'Passwords do not match.', hr: 'Lozinke se ne podudaraju.' },
    'msg.saving': { en: 'Saving…', hr: 'Spremanje…' },
    'msg.passwordUpdated': { en: 'Password updated.', hr: 'Lozinka promijenjena.' },
    'msg.deleteCloudFail': { en: 'Could not delete study history: ', hr: 'Brisanje povijesti učenja nije uspjelo: ' },
    'msg.cloudDataDeleted': { en: 'Study history deleted.', hr: 'Povijest učenja obrisana.' },
    'msg.confirmDeleteCloud': { en: 'Delete ALL study progress — in the cloud and on this device? Your account stays. This cannot be undone.', hr: 'Obrisati SAV napredak učenja — u oblaku i na ovom uređaju? Račun ostaje. Ovo se ne može poništiti.' },

    // ===== Auth modal (građen u auth.js) =====
    // R1: dijalog više nije „backup napretka" nego ULAZ u platformu (spec RACUN).
    'auth.m.title': { en: 'Welcome to Sokrat', hr: 'Dobrodošli u Sokrat' },
    'auth.m.text': { en: 'One free account: progress synced on every device, plus your own study materials.', hr: 'Jedan besplatan račun: napredak na svim uređajima i vlastiti materijali.' },
    'auth.oauth.google': { en: 'Continue with Google', hr: 'Nastavi s Googleom' },
    'auth.oauth.facebook': { en: 'Continue with Facebook', hr: 'Nastavi s Facebookom' },
    'auth.divider.or': { en: 'or', hr: 'ili' },
    'auth.tab.signUp': { en: 'Create account', hr: 'Otvori račun' },
    'auth.ph.password': { en: 'Password', hr: 'Lozinka' },
    'auth.forgot': { en: 'Forgot password?', hr: 'Zaboravljena lozinka?' },
    'auth.ph.name': { en: 'Your name', hr: 'Tvoje ime' },
    'auth.ph.passwordMin': { en: 'Password (min. 8 characters)', hr: 'Lozinka (min. 8 znakova)' },
    'auth.forgot.text': { en: 'Enter your email and we will send you a link to reset your password.', hr: 'Upiši svoj e-mail i poslat ćemo ti link za promjenu lozinke.' },
    'auth.btn.sendReset': { en: 'Send reset link', hr: 'Pošalji link za promjenu' },
    'auth.backToSignIn': { en: '← Back to sign in', hr: '← Natrag na prijavu' },
    'auth.terms.pre': { en: 'By signing in or creating an account you agree to our ', hr: 'Prijavom ili otvaranjem računa prihvaćaš naše ' },
    'auth.terms.mid': { en: ' and ', hr: ' i ' },
    'auth.recovery.title': { en: 'Set a new password', hr: 'Postavi novu lozinku' },
    'auth.recovery.textPre': { en: 'Choose a new password for ', hr: 'Odaberi novu lozinku za ' },
    'auth.signedIn.title': { en: 'Signed in', hr: 'Prijavljen/a' },
    'auth.signedInAs': { en: 'Signed in as ', hr: 'Prijavljen/a kao ' },
    'auth.syncAuto': { en: 'Your progress syncs automatically.', hr: 'Tvoj napredak se automatski sinkronizira.' },
    'sync.lastSyncedPre': { en: 'Your progress syncs automatically. Last synced ', hr: 'Tvoj napredak se automatski sinkronizira. Zadnja sinkronizacija ' },
    // Auth status poruke
    'auth.st.signingIn': { en: 'Signing in…', hr: 'Prijava…' },
    'auth.st.wrongCreds': { en: 'Wrong email or password.', hr: 'Pogrešan e-mail ili lozinka.' },
    'auth.st.confirmFirst': { en: 'Please confirm your email first — check your inbox for the confirmation link.', hr: 'Prvo potvrdi svoj e-mail — provjeri inbox za link za potvrdu.' },
    'auth.st.creating': { en: 'Creating account…', hr: 'Otvaranje računa…' },
    'auth.st.exists': { en: 'An account with this email already exists — switch to Sign in.', hr: 'Račun s ovim e-mailom već postoji — prebaci na Prijavu.' },
    'auth.st.created': { en: 'Account created! Check your inbox and click the confirmation link, then sign in.', hr: 'Račun otvoren! Provjeri inbox i klikni link za potvrdu, zatim se prijavi.' },
    'auth.st.sending': { en: 'Sending…', hr: 'Slanje…' },
    'auth.st.resetSent': { en: 'If an account exists for that email, a reset link is on its way — check your inbox.', hr: 'Ako račun za taj e-mail postoji, link za promjenu stiže — provjeri inbox.' },
    // Poruke sa SERVERA (Supabase). Prije su isle sirove i na engleskom; procurjelu
    // lozinku obrazac ne moze uhvatiti unaprijed, pa je ovo jedini put do korisnika.
    'auth.st.weakPwned': { en: 'This password has appeared in a known data breach — please pick a different one.', hr: 'Ova se lozinka pojavila u poznatoj krađi podataka — odaberi drugu.' },
    'auth.st.weakShort': { en: 'Password is too weak — use at least 8 characters.', hr: 'Lozinka je preslaba — koristi barem 8 znakova.' },
    'auth.st.rateLimit': { en: 'Too many attempts — please wait a minute and try again.', hr: 'Previše pokušaja — pričekaj minutu pa pokušaj ponovno.' },
    'auth.st.badEmail': { en: 'That email address does not look valid.', hr: 'Taj e-mail ne izgleda ispravno.' },
    'auth.st.samePass': { en: 'The new password must be different from the current one.', hr: 'Nova lozinka mora biti različita od trenutne.' },
    // F6 ①/2b: poslužitelj za OBA slučaja šalje ISTU rečenicu („…required…"), pa se razlikuju
    // samo po KODU — zato ovdje stoje dvije poruke, a `authError` sudi po kodu, ne po tekstu.
    'auth.st.currentPassRequired': { en: 'Enter your current password to change it.', hr: 'Upiši trenutnu lozinku da bi je promijenio.' },
    'auth.st.currentPassWrong': { en: 'That is not your current password.', hr: 'To nije tvoja trenutna lozinka.' },
    'auth.st.genericErr': { en: 'Something went wrong. Please try again.', hr: 'Nešto je pošlo po zlu. Pokušaj ponovno.' },
    'auth.st.serverErr': { en: 'The server could not send the email right now — please try again in a few minutes.', hr: 'Server trenutno ne može poslati e-mail — pokušaj ponovno za par minuta.' },
    'auth.st.redirect': { en: 'Opening secure sign-in…', hr: 'Otvaranje sigurne prijave…' },
    'auth.st.providerOff': { en: 'This sign-in method is not available yet — please use email for now.', hr: 'Ovaj način prijave još nije dostupan — zasad koristi e-mail.' },
    // R1: upitnik pri registraciji / prvoj OAuth-prijavi (spec RACUN §2)
    'auth.q.title': { en: 'Tell us who you are', hr: 'Reci nam tko si' },
    'auth.q.text': { en: 'One quick step — it helps us show you the right subjects.', hr: 'Samo jedan korak — pomaže nam da ti pokažemo prave predmete.' },
    'auth.q.rolesLabel': { en: 'Who are you?', hr: 'Tko si?' },
    'auth.q.student': { en: 'University student', hr: 'Student/ica' },
    'auth.q.pupil': { en: 'High school', hr: 'Srednja škola' },
    'auth.q.other': { en: 'Other', hr: 'Ostalo' },
    'auth.q.schoolPh': { en: 'Your university or school (optional)', hr: 'Tvoj fakultet ili škola (neobavezno)' },
    'auth.q.consent': { en: 'Email me about new subjects and features.', hr: 'Šaljite mi e-mail o novim predmetima i mogućnostima.' },
    'auth.q.age': { en: 'I am at least 16 years old.', hr: 'Imam najmanje 16 godina.' },
    'auth.oauth.age': { en: 'By continuing with Google you confirm you are at least 16.', hr: 'Nastavkom s Googleom potvrđuješ da imaš najmanje 16 godina.' },
    'auth.st.age': { en: 'Please confirm you are at least 16 years old.', hr: 'Potvrdi da imaš najmanje 16 godina.' },
    'auth.q.continue': { en: 'Continue', hr: 'Nastavi' },
    'auth.q.back': { en: '← Back', hr: '← Natrag' },
    'auth.q.skip': { en: 'Skip for now', hr: 'Preskoči zasad' },
    'auth.q.thanks': { en: 'Thanks — welcome to Sokrat!', hr: 'Hvala — dobrodošli u Sokrat!' },
    // F3/2 cigla 4a: imena gumba bez vidljivog teksta (čita ih čitač ekrana). Oko lozinke dijele
    // prozor za prijavu i „Promijeni lozinku" u profilu; ime mijenja rukovatelj klika u auth.js.
    'auth.close': { en: 'Close', hr: 'Zatvori' },
    'auth.showPassword': { en: 'Show password', hr: 'Prikaži lozinku' },
    'auth.hidePassword': { en: 'Hide password', hr: 'Sakrij lozinku' },

    // ===== Profil (#profile-page; renderProfilePage u profile.js) =====
    'profile.title': { en: 'My Profile', hr: 'Moj profil' },
    'profile.notSignedIn': { en: 'You are not signed in', hr: 'Nisi prijavljen/a' },
    'profile.signInToBackup': { en: 'Sign in to back up your progress and study on any device.', hr: 'Prijavi se da sigurno pohraniš napredak i učiš na bilo kojem uređaju.' },
    'profile.memberSince': { en: 'Member since ', hr: 'Član od ' },
    'profile.changePassword': { en: 'Change password', hr: 'Promijeni lozinku' },
    'profile.signOut': { en: 'Sign out', hr: 'Odjava' },
    'profile.appearance': { en: 'Appearance', hr: 'Izgled' },
    'profile.appearanceDesc': { en: 'Automatic follows your device, like our emails. When you are signed in, your pick follows your account; otherwise it stays on this device.', hr: 'Automatski prati uređaj, kao i naši mailovi. Kad si prijavljen/a, odabir prati tvoj račun; inače se pamti na ovom uređaju.' },
    'profile.themeAuto': { en: 'Automatic', hr: 'Automatski' },
    'profile.themeAcademic': { en: 'Academic blue', hr: 'Akademsko plavo' },
    'profile.themeCarbon': { en: 'Carbon', hr: 'Ugljen' },
    // F6 ①/2b: polje „Trenutna lozinka" — vidi ga samo korisnik koji lozinku ima (`imaLozinku`).
    'profile.currentPassPlaceholder': { en: 'Current password', hr: 'Trenutna lozinka' },
    'profile.newPassPlaceholder': { en: 'New password (min. 8 characters)', hr: 'Nova lozinka (min. 8 znakova)' },
    'profile.repeatNewPass': { en: 'Repeat new password', hr: 'Ponovi novu lozinku' },
    'profile.saveNewPass': { en: 'Save new password', hr: 'Spremi novu lozinku' },

    // Zid (F2/3a) — identitet stoji IZNAD postavki; naslov „Postavke" je ta granica.
    'profile.settings': { en: 'Settings', hr: 'Postavke' },
    'profile.account': { en: 'Account', hr: 'Račun' },
    'profile.edit': { en: 'Edit profile', hr: 'Uredi profil' },
    'profile.bioEmpty': { en: 'No description yet — say what you study and what you are building.', hr: 'Još nema opisa — napiši što učiš i što gradiš.' },
    // F2/5a — zid gradiva na profilu
    'profile.shelfAll': { en: 'All materials', hr: 'Svi materijali' },
    'profile.shelfEmpty': { en: 'Make your first material', hr: 'Napravi prvi materijal' },
    'profile.shelfError': { en: 'Your materials did not load.', hr: 'Materijali se nisu učitali.' },
    // F2/4 — obavijesti mailom: prekidač u profilu, admin-forma, stranica odjave
    'profile.mailTitle': { en: 'Email updates', hr: 'Obavijesti mailom' },
    'profile.mailDesc': { en: 'Now and then we let you know about a new subject or an important change. No ads — every email has a one-click unsubscribe.', hr: 'Povremeno ti javimo novi predmet ili važnu promjenu. Bez reklama — u svakom mailu je odjava jednim klikom.' },
    'profile.mailOn': { en: 'On', hr: 'Uključeno' },
    'profile.mailCommunity': { en: 'Turn on emails about community replies in Notifications.', hr: 'Mailove o odgovorima u zajednici uključuješ u Obavijestima.' },
    'profile.mailOff': { en: 'Off', hr: 'Isključeno' },
    'profile.mailOnToast': { en: 'You will get email updates.', hr: 'Primat ćeš obavijesti mailom.' },
    'profile.mailOffToast': { en: 'Email updates are off.', hr: 'Obavijesti mailom su isključene.' },
    'profile.aiTitle': { en: 'Connected AI apps', hr: 'Povezani AI-jevi' },
    'profile.aiDesc': { en: 'AI apps you allowed to reach your own materials. They never see the public catalogue or anyone’s materials but yours.', hr: 'AI aplikacije kojima si dopustio pristup svojim materijalima. Javni katalog i tuđe materijale nikad ne vide.' },
    'profile.aiLoading': { en: 'Loading…', hr: 'Učitavanje…' },
    'profile.aiNone': { en: 'No AI app is connected right now.', hr: 'Trenutačno nije povezana nijedna AI aplikacija.' },
    'profile.aiSince': { en: 'Connected', hr: 'Povezano' },
    'profile.aiUnnamed': { en: 'Unnamed app', hr: 'Aplikacija bez imena' },
    'profile.aiRevoke': { en: 'Disconnect', hr: 'Prekini vezu' },
    'profile.aiRevokeTitle': { en: 'Disconnect this app?', hr: 'Prekinuti vezu s ovom aplikacijom?' },
    'profile.aiRevokeAsk': { en: 'From that moment it can no longer read or change your materials through the Sokrat connector.', hr: 'Od tog trenutka kroz Sokratov konektor više ne može ni čitati ni mijenjati tvoje materijale.' },
    'profile.aiRevoked': { en: 'Disconnected.', hr: 'Veza je prekinuta.' },
    'profile.aiRevokeErr': { en: 'Not disconnected — please try again.', hr: 'Veza nije prekinuta — pokušaj ponovno.' },
    'profile.aiError': { en: 'The list of connected apps did not load.', hr: 'Popis povezanih aplikacija nije se učitao.' },
    'profile.aiRetry': { en: 'Try again', hr: 'Pokušaj ponovno' },
    'profile.aiNote': { en: 'Disconnecting works at once: through the Sokrat connector the app can no longer read or change your materials.', hr: 'Prekid veze vrijedi odmah: kroz Sokratov konektor aplikacija više ne može ni čitati ni mijenjati tvoje materijale.' },
    'profile.mailErr': { en: 'Not saved — please try again.', hr: 'Nije spremljeno — pokušaj ponovno.' },
    'mail.adminOpen': { en: 'Send a notification', hr: 'Pošalji obavijest' },
    'mail.adminTitle': { en: 'Notification by email', hr: 'Obavijest mailom' },
    'mail.segment': { en: 'Who gets it', hr: 'Kome ide' },
    'mail.segFmtu': { en: 'FMTU (opted in)', hr: 'FMTU (s pristankom)' },
    'mail.segAll': { en: 'Everyone who opted in', hr: 'Svi s pristankom' },
    'mail.subject': { en: 'Subject', hr: 'Naslov' },
    'mail.text': { en: 'Message', hr: 'Poruka' },
    'mail.url': { en: 'Link (optional, sokratstudy.com only)', hr: 'Poveznica (neobavezno, samo sokratstudy.com)' },
    'mail.countLabel': { en: 'Recipients:', hr: 'Primatelja:' },
    'mail.countLoading': { en: 'counting…', hr: 'brojim…' },
    'mail.test': { en: 'Send a test to me', hr: 'Pošalji probu meni' },
    'mail.send': { en: 'Send', hr: 'Pošalji' },
    'mail.confirmTitle': { en: 'Send this email?', hr: 'Poslati ovaj mail?' },
    'mail.confirmMsg': { en: 'Recipients: {n}. A sent email cannot be taken back.', hr: 'Primatelja: {n}. Poslan mail se ne može povući.' },
    'mail.sentTest': { en: 'Test sent to your address.', hr: 'Proba je poslana na tvoju adresu.' },
    'mail.sent': { en: 'Sent: {n}.', hr: 'Poslano: {n}.' },
    'mail.redirected': { en: '(staging: every email went to the test address)', hr: '(staging: svi mailovi su otišli na ispitnu adresu)' },
    'mail.none': { en: 'Nobody in this group has opted in — nothing to send.', hr: 'U ovoj skupini nitko nije pristao — nema kome poslati.' },
    'mail.errSubject': { en: 'A subject is required (up to 120 characters).', hr: 'Naslov je obavezan (do 120 znakova).' },
    'mail.errText': { en: 'A message is required (up to 5000 characters).', hr: 'Poruka je obavezna (do 5000 znakova).' },
    'mail.errUrl': { en: 'The link must be https:// on sokratstudy.com.', hr: 'Poveznica mora biti https:// na sokratstudy.com.' },
    'mail.errNotAdmin': { en: 'Only an administrator can send.', hr: 'Slati može samo administrator.' },
    'mail.errConfig': { en: 'Sending is not set up on this server yet.', hr: 'Slanje na ovom poslužitelju još nije postavljeno.' },
    'mail.errSend': { en: 'Sending failed — part of it may have gone out. Sending again with the same form will not repeat what already went.', hr: 'Slanje nije uspjelo — dio je možda otišao. Ponovno slanje iz iste forme neće ponoviti ono što je već otišlo.' },
    'mail.errGeneric': { en: 'Something went wrong. Please try again.', hr: 'Nešto je pošlo po zlu. Pokušaj ponovno.' },
    'unsub.pageTitle': { en: 'Unsubscribe — Sokrat Study', hr: 'Odjava — Sokrat Study' },
    'unsub.title': { en: 'Unsubscribe from email updates', hr: 'Odjava od obavijesti mailom' },
    'unsub.desc': { en: 'After this you will get no more Sokrat Study updates. Account emails (sign-in, password reset) still work.', hr: 'Nakon ovoga više nećeš dobivati obavijesti Sokrat Studyja. Mailovi računa (prijava, nova lozinka) i dalje rade.' },
    'unsub.button': { en: 'Unsubscribe', hr: 'Odjavi me' },
    'unsub.done': { en: 'Done — you will not get any more updates. You can turn them back on in your profile.', hr: 'Gotovo — više ti nećemo slati obavijesti. Možeš ih ponovno uključiti u profilu.' },
    'unsub.bad': { en: 'This link is not valid. Turn off updates in your profile instead.', hr: 'Ova poveznica nije valjana. Obavijesti možeš isključiti u profilu.' },
    'unsub.missing': { en: 'The link is incomplete — open it again from the email.', hr: 'Poveznica nije potpuna — otvori je ponovno iz maila.' },
    'unsub.error': { en: 'That did not work — please try again.', hr: 'Nije uspjelo — pokušaj ponovno.' },
    'unsub.back': { en: 'Back to Sokrat Study', hr: 'Natrag na Sokrat Study' },
    'unsub.zaj.title': { en: 'Unsubscribe from community emails', hr: 'Odjava od mailova iz zajednice' },
    'unsub.zaj.desc': { en: 'After this we will not email you when someone replies in the community. Other updates stay as they are.', hr: 'Nakon ovoga ti nećemo slati mail kad ti netko odgovori u zajednici. Ostale obavijesti ostaju kako jesu.' },
    'unsub.zaj.done': { en: 'Done — no more community emails. You can turn them back on in Notifications.', hr: 'Gotovo — mailove iz zajednice više ti ne šaljemo. Ponovno ih uključuješ u Obavijestima.' },
    'unsub.zaj.bad': { en: 'This link is not valid. Turn off community emails in Notifications instead.', hr: 'Ova poveznica nije valjana. Mailove iz zajednice možeš isključiti u Obavijestima.' },
    // F6 ①/1 — odobrenje.html (korisnikov AI traži pristup, ADR-038)
    'oauth.pageTitle': { en: 'Connect your AI — Sokrat Study', hr: 'Poveži svoj AI — Sokrat Study' },
    'oauth.title': { en: 'Connect your AI to Sokrat Study', hr: 'Poveži svoj AI sa Sokrat Studyjem' },
    'oauth.client': { en: 'App', hr: 'Aplikacija' },
    'oauth.host': { en: 'Returns to', hr: 'Vraća se na' },
    'oauth.account': { en: 'Your account', hr: 'Tvoj račun' },
    'oauth.switch': { en: 'Not you? Sign in with another account', hr: 'Nisi ti? Prijavi se drugim računom' },
    'oauth.switched': { en: 'Signed out. Sign in with the right account, then start connecting again in your AI app — this request belonged to the other account.', hr: 'Odjavljen si. Prijavi se pravim računom, pa ponovno pokreni spajanje u svojoj AI aplikaciji — ovaj zahtjev pripadao je drugom računu.' },
    'oauth.scope': { en: 'It will be able to read, create and change your own study materials. It also receives your email address and basic account details. It never sees other people\'s materials.', hr: 'Moći će čitati, stvarati i mijenjati tvoje materijale za učenje. Dobiva i tvoju e-adresu i osnovne podatke računa. Tuđe materijale nikad ne vidi.' },
    'oauth.allow': { en: 'Allow', hr: 'Dopusti' },
    'oauth.deny': { en: 'Deny', hr: 'Odbij' },
    'oauth.signinLink': { en: 'Sign in to Sokrat Study', hr: 'Prijavi se u Sokrat Study' },
    'oauth.signin': { en: 'Sign in to Sokrat Study — we will open sign-in in a second window. Leave this page open; it continues on its own.', hr: 'Prijavi se u Sokrat Study — prijavu otvaramo u drugom prozoru. Ovu stranicu ostavi otvorenu, nastavlja sama.' },
    'oauth.signinWaiting': { en: 'Waiting for you to sign in in the other window — come back here when you are done.', hr: 'Čekam da se prijaviš u drugom prozoru — vrati se ovamo kad završiš.' },
    'oauth.signinBlocked': { en: 'Your browser blocked the new window. Open Sokrat Study in another tab, sign in there, then come back to this page.', hr: 'Preglednik je zaustavio novi prozor. Otvori Sokrat Study u drugoj kartici, prijavi se ondje i vrati se na ovu stranicu.' },
    'oauth.missing': { en: 'This link is incomplete — start connecting again from your AI app.', hr: 'Poveznica nije potpuna — pokreni povezivanje ponovno iz svoje AI aplikacije.' },
    'oauth.blocked': { en: 'This app is not one we recognise, so it cannot be connected.', hr: 'Ovu aplikaciju ne prepoznajemo, pa se ne može povezati.' },
    'oauth.noProject': { en: 'This page is running on localhost with no project selected, so it cannot connect anything. Set the staging override in this browser and reload.', hr: 'Ova stranica radi na localhostu bez odabranog projekta, pa ništa ne može povezati. Postavi prebacivanje na staging u ovom pregledniku i osvježi stranicu.' },
    'oauth.error': { en: 'That did not work. Reload the page; if it fails again, start connecting again in your AI.', hr: 'Nije uspjelo. Osvježi stranicu, a ako opet ne ide, ponovno pokreni spajanje u svom AI-ju.' },
    'oauth.expired': { en: 'This request has expired. Go back to your AI and start connecting again (Connect).', hr: 'Zahtjev je istekao. Vrati se u svoj AI i ponovno pokreni spajanje (Connect).' },
    'oauth.done': { en: 'Connected — returning to your AI app…', hr: 'Povezano — vraćamo te u tvoju AI aplikaciju…' },
    'oauth.denied': { en: 'Not connected — returning to your AI app…', hr: 'Nije povezano — vraćamo te u tvoju AI aplikaciju…' },
    // F3/1: pravne stranice (contact/faq/privacy/terms) i odjava dijele zaglavlje — tekst TIJELA
    // pravnih stranica NIJE ovdje nego u jezičnim blokovima same stranice (`.jezik[lang]`).
    'legal.lang': { en: 'Language: English / Croatian / Italian / German', hr: 'Jezik: hrvatski / engleski / talijanski / njemački' },
    'legal.back': { en: '← Back to app', hr: '← Natrag u aplikaciju' },
    'legal.title.ai': { en: 'Connect your AI — Sokrat Study', hr: 'Poveži svoj AI — Sokrat Study' },
    'legal.title.community': { en: 'Community Rules — Sokrat Study', hr: 'Pravila zajednice — Sokrat Study' },
    'legal.title.contact': { en: 'Contact — Sokrat Study', hr: 'Kontakt — Sokrat Study' },
    'legal.title.faq': { en: 'FAQ — Sokrat Study', hr: 'Česta pitanja — Sokrat Study' },
    'legal.title.privacy': { en: 'Privacy Policy — Sokrat Study', hr: 'Pravila privatnosti — Sokrat Study' },
    'legal.title.terms': { en: 'Terms of Use — Sokrat Study', hr: 'Uvjeti korištenja — Sokrat Study' },
    'legal.title.najava': { en: 'Changes to our terms — Sokrat Study', hr: 'Izmjene uvjeta — Sokrat Study' },
    'najava.uvjeti': { en: 'New terms apply from 18 January 2027. See what changes', hr: 'Od 18. siječnja 2027. vrijede novi uvjeti. Pogledaj što se mijenja' },
    'profile.editNamePh': { en: 'Your name', hr: 'Tvoje ime' },
    'profile.editBioPh': { en: 'A short description — what you study, what you are building.', hr: 'Kratak opis — što učiš i što gradiš.' },
    // Temelj mreže (A1) — korisničko ime (`set_profile_handle`, supabase/f2-temelj-mreze.sql)
    'profile.handleLabel': { en: 'Username', hr: 'Korisničko ime' },
    'profile.handlePh': { en: 'username', hr: 'korisnicko_ime' },
    'profile.handleHint': { en: '3–20 characters: letters a–z, digits and _. You can change it once every 30 days.', hr: '3–20 znakova: slova a–z, brojke i _. Mijenja se jednom u 30 dana.' },
    'profile.handleErrInvalid': { en: 'Username: 3–20 characters — letters a–z, digits and _.', hr: 'Korisničko ime: 3–20 znakova — slova a–z, brojke i _.' },
    'profile.handleErrReserved': { en: 'That username is reserved. Please pick another one.', hr: 'To ime je rezervirano. Odaberi drugo.' },
    'profile.handleErrTaken': { en: 'That username is already taken.', hr: 'To korisničko ime je već zauzeto.' },
    'profile.handleErrCooldown': { en: 'You can change your username once every 30 days.', hr: 'Korisničko ime smiješ mijenjati jednom u 30 dana.' },
    'profile.identityRemoved': { en: 'An administrator removed your name and description. You can enter new ones from {d}.', hr: 'Administrator je uklonio tvoje ime i opis. Nove možeš upisati od {d}' },
    'profile.identityReason': { en: 'Reason:', hr: 'Razlog:' },
    'profile.handleErrClear': { en: 'A username can be changed, but not removed.', hr: 'Korisničko ime se može promijeniti, ali ne i obrisati.' },
    'profile.editSave': { en: 'Save', hr: 'Spremi' },
    'profile.editCancel': { en: 'Cancel', hr: 'Odustani' },
    'profile.editSaved': { en: 'Profile updated.', hr: 'Profil je spremljen.' },
    // F2/2 — profilna slika i naslovna (javan bucket; smanjivanje u pregledniku, js/profile-images.js)
    'profile.avatarLabel': { en: 'Profile photo', hr: 'Profilna slika' },
    'profile.coverLabel': { en: 'Cover image', hr: 'Naslovna slika' },
    'profile.avatarChange': { en: 'Change profile photo', hr: 'Promijeni profilnu sliku' },
    'profile.coverChange': { en: 'Edit cover', hr: 'Uredi naslovnu' },
    'profile.cropTitleAvatar': { en: 'Adjust profile photo', hr: 'Namjesti profilnu sliku' },
    'profile.cropTitleCover': { en: 'Adjust cover image', hr: 'Namjesti naslovnu' },
    'profile.cropHint': { en: 'Drag to reposition, zoom with the slider.', hr: 'Povuci za pomak, zumiraj klizačem.' },
    'profile.cropZoom': { en: 'Zoom', hr: 'Zum' },
    'profile.imgRemove': { en: 'Remove', hr: 'Ukloni' },
    'profile.imgUploading': { en: 'Uploading photo…', hr: 'Slika se šalje…' },
    'profile.imgSaved': { en: 'Photo updated.', hr: 'Slika je spremljena.' },
    'profile.imgRemoved': { en: 'Photo removed.', hr: 'Slika je uklonjena.' },
    'profile.imgErrDecode': { en: 'Could not read that file — choose a JPG, PNG or WebP image.', hr: 'Ne mogu pročitati datoteku — odaberi JPG, PNG ili WebP sliku.' },
    'profile.imgErrAuth': { en: 'Sign in again to change your photo.', hr: 'Prijavi se ponovno da promijeniš sliku.' },
    'profile.imgErrUpload': { en: 'Could not save the photo: ', hr: 'Slika nije spremljena: ' },
    // Jedna gornja traka (K2b, spec §8). Do K2b je jezik bio dohvatljiv na 4 od 9
    // stranica, pa je i sam prekidač bio dio problema koji ova cigla rješava.
    'topbar.subjects': { en: 'Subjects', hr: 'Predmeti' },
    'topbar.about': { en: 'About', hr: 'O nama' },
    'topbar.subject': { en: 'Subject', hr: 'Predmet' },
    'topbar.study': { en: 'Study', hr: 'Učenje' },
    'topbar.studio': { en: 'Studio', hr: 'Studio' },
    'topbar.community': { en: 'Community', hr: 'Zajednica' },
    // WIDGETI 3: donja traka i Početna s objavama.
    'traka.label': { en: 'Main navigation', hr: 'Glavna navigacija' },
    'traka.home': { en: 'Home', hr: 'Početna' },
    'traka.subjects': { en: 'Subjects', hr: 'Predmeti' },
    'traka.shelf': { en: 'Materials', hr: 'Polica' },
    'traka.profile': { en: 'Profile', hr: 'Profil' },
    // MREŽA M7: zvono i popis obavijesti.
    'obav.title': { en: 'Notifications', hr: 'Obavijesti' },
    'mreza.mail.title': { en: 'Email me when someone replies', hr: 'Mail kad ti netko odgovori' },
    'mreza.mail.desc': { en: 'Once a day at most, and only if you have not seen the notification yet. No ads.', hr: 'Najviše jednom dnevno, i samo ako obavijest još nisi vidio/la. Bez reklama.' },
    'mreza.mail.on': { en: 'Reply emails are on.', hr: 'Mailovi o odgovorima su uključeni.' },
    'mreza.mail.off': { en: 'Reply emails are off.', hr: 'Mailovi o odgovorima su isključeni.' },
    'obav.new.one': { en: '{n} new', hr: '{n} nova' },
    'obav.new.few': { en: '{n} new', hr: '{n} nove' },
    'obav.new.other': { en: '{n} new', hr: '{n} novih' },
    'obav.new.max': { en: 'more than 99 new', hr: 'više od 99 novih' },
    'obav.novo': { en: 'new', hr: 'novo' },
    'obav.k.komentar': { en: 'New comment from {a}', hr: 'Novi komentar od {a}' },
    'obav.k.odgovorR': { en: 'New answer from {a}', hr: 'Novi odgovor od {a}' },
    'obav.k.odgovor': { en: 'Reply to your comment from {a}', hr: 'Odgovor na tvoj komentar od {a}' },
    'obav.k.prihvacen': { en: 'Your answer was accepted', hr: 'Tvoj odgovor je prihvaćen' },
    'obav.saved.one': { en: '{n} person saved your material', hr: 'Materijal ti je spremila {n} osoba' },
    'obav.saved.few': { en: '{n} people saved your material', hr: 'Materijal su ti spremile {n} osobe' },
    'obav.saved.other': { en: '{n} people saved your material', hr: 'Materijal ti je spremilo {n} osoba' },
    'obav.more': { en: 'Show more', hr: 'Prikaži još' },
    'obav.empty': { en: 'No notifications yet', hr: 'Još nema obavijesti' },
    'obav.emptySub': { en: 'Replies and saves will show up here.', hr: 'Ovdje stižu odgovori i spremanja.' },
    'obav.guest': { en: 'Sign in to see notifications', hr: 'Prijavi se za obavijesti' },
    'obav.guestSub': { en: 'You will see who replied to you.', hr: 'Vidjet ćeš tko ti je odgovorio.' },
    'pocetna.title': { en: 'Home', hr: 'Početna' },
    'pocetna.viewLabel': { en: 'Feed order', hr: 'Poredak' },
    'pocetna.forYou': { en: 'For you', hr: 'Za tebe' },
    'pocetna.new': { en: 'New', hr: 'Novo' },
    'pocetna.questions': { en: 'Questions', hr: 'Pitanja' },
    'pocetna.subjectsLabel': { en: 'Subjects', hr: 'Predmeti' },
    'pocetna.mine': { en: 'My subjects', hr: 'Moji predmeti' },
    'pocetna.composer': { en: 'New post', hr: 'Nova objava' },
    'pocetna.publish': { en: 'Publish material', hr: 'Objavi materijal' },
    'pocetna.ask': { en: 'Ask a question', hr: 'Postavi pitanje' },
    'pocetna.askPick': { en: 'Which subject is the question about?', hr: 'Iz kojeg je predmeta pitanje?' },
    'pocetna.askGo': { en: 'Continue', hr: 'Nastavi' },
    'pocetna.card': { en: 'Flashcard', hr: 'Kartica' },
    'pocetna.study': { en: 'Study from this material', hr: 'Uči iz ovog materijala' },
    'pocetna.useful': { en: 'Useful · {n}', hr: 'Korisno · {n}' },
    'pocetna.comments': { en: 'Comments: {n}', hr: 'Komentara: {n}' },
    'pocetna.justNow': { en: 'just now', hr: 'upravo sada' },
    'pocetna.emptyTitle': { en: 'Nothing here yet', hr: 'Još nema ničega' },
    'pocetna.emptySub': { en: 'Be the first: publish your material or ask a question.', hr: 'Budi prvi: objavi svoj materijal ili postavi pitanje.' },
    'pocetna.emptyFilter': { en: 'Nothing for this choice yet', hr: 'Za ovaj izbor još nema ničega' },
    'pocetna.showAll': { en: 'Show everything', hr: 'Prikaži sve' },
    'mreza.prati.predmet': { en: 'Follow subject', hr: 'Prati predmet' },
    'mreza.prati.osoba': { en: 'Follow', hr: 'Prati' },
    'mreza.prati.on': { en: 'Following', hr: 'Pratiš' },
    'mreza.prati.prekini': { en: 'Unfollow', hr: 'Prestani pratiti' },
    'mreza.prati.blok': { en: 'Block', hr: 'Blokiraj' },
    'mreza.prati.odblok': { en: 'Unblock', hr: 'Odblokiraj' },
    'mreza.prati.blokNaslov': { en: 'Block @{n}?', hr: 'Blokirati @{n}?' },
    'mreza.prati.blokPoruka': { en: 'Posts, discussions and comments from this profile will be hidden from you. You stop following it, and it can no longer comment on your content.', hr: 'Objave, rasprave i komentare s tog profila više nećeš vidjeti. Prestaješ pratiti taj profil, a s njega više nema komentara na tvoj sadržaj.' },
    'mreza.prati.blokiran': { en: 'You have blocked this profile.', hr: 'Ovaj profil je na tvom popisu blokiranih.' },
    'mreza.prati.skriven': { en: 'Hidden comment from a blocked profile.', hr: 'Skriven komentar s blokiranog profila.' },
    'mreza.prati.komentar': { en: 'You cannot comment here.', hr: 'Ovdje ne možeš komentirati.' },
    'mreza.prati.nedostupno': { en: 'Following is not available.', hr: 'Praćenje nije dostupno.' },
    'mreza.prati.cekaj': { en: 'Wait a moment and try again.', hr: 'Pričekaj trenutak pa pokušaj ponovno.' },
    'mreza.prati.limit': { en: 'You have reached the limit.', hr: 'Dosegnuto je ograničenje.' },
    'mreza.prati.naslov': { en: 'Following', hr: 'Pratim' },
    'mreza.prati.blokirani': { en: 'Blocked', hr: 'Blokirani' },
    'mreza.prati.nista': { en: 'You are not following anything yet.', hr: 'Još ništa ne pratiš.' },
    'mreza.prati.privatan': { en: 'Now private: posts are not reaching you.', hr: 'Profil je sada privatan, pa objave ne stižu.' },
    'pocetna.following': { en: 'Following', hr: 'Pratim' },
    'pocetna.followNone': { en: 'You are not following anything yet', hr: 'Još ništa ne pratiš' },
    'pocetna.followHint': { en: 'Open a subject community and follow it.', hr: 'Otvori zajednicu predmeta i zaprati ga.' },
    'pocetna.followGo': { en: 'Browse subjects', hr: 'Pregledaj predmete' },
    'pocetna.followQuiet': { en: 'Nothing new from what you follow', hr: 'Nema novoga od onoga što pratiš' },
    'topbar.back': { en: 'Go back', hr: 'Natrag' },
    'topbar.crumbs': { en: 'Breadcrumb', hr: 'Putanja' },
    // F3/2 (Leon, 16.09.): ime prekidača je NAMJERNO dvojezično u oba jezika — tko ne razumije
    // trenutni jezik, mora ipak naći gumb koji ga mijenja. Oznaka na gumbu = trenutni jezik.
    'topbar.lang': { en: 'Language / Jezik', hr: 'Jezik / Language' },
    'topbar.langCode': { en: 'EN', hr: 'HR', it: 'IT', de: 'DE' },
    // Nazivi godina studija ({n} = broj, {ord} = engleski redni broj) — prije zakucani u navigation.js / studio.js
    'year.name': { en: 'Year {n}', hr: '{n}. godina' },
    'year.ordinal': { en: '{ord} Year', hr: '{n}. godina' },
    'year.subjects': { en: 'Year {n} subjects', hr: 'Predmeti {n}. godine' },
    'lang.beta': { en: 'beta', hr: 'beta' },

    // „Moji materijali" (F2) — osobni UGC-graditelj
    'materials.title': { en: 'My materials', hr: 'Moji materijali' },
    'materials.desc': { en: 'Build your own study material — organise it in folders however you like. Private until you publish it to the community yourself.', hr: 'Gradi vlastite materijale za učenje — složi ih na police kako god želiš. Privatno je dok ga sam ne objaviš u zajednicu.' },
    // C0 (ADR-029) — vlastiti materijal ima vlastitu stranicu; neprijavljen posjetitelj nikad ne vidi prazan ekran.
    'materials.signedOutTitle': { en: 'Build your own study material', hr: 'Gradi vlastiti materijal' },
    'materials.signedOutDesc': { en: 'Your own cards, quizzes and notes — organised however you like, private until you publish them yourself, and synced across your devices. You need an account to start.', hr: 'Vlastite kartice, kvizovi i bilješke — složeni kako god želiš, privatni dok ih sam ne objaviš i sinkronizirani među uređajima. Za početak treba račun.' },
    'materials.signedOutCta': { en: 'Sign in to start', hr: 'Prijavi se za početak' },
    'materials.new': { en: 'New', hr: 'Novo' },
    'materials.newFolder': { en: 'New folder', hr: 'Nova polica' },
    'materials.newStudy': { en: 'New material', hr: 'Novi materijal' },
    'materials.addFolderIn': { en: 'New folder inside', hr: 'Nova polica unutra' },
    'materials.addStudyIn': { en: 'New material inside', hr: 'Novi materijal unutra' },
    'materials.rename': { en: 'Rename', hr: 'Preimenuj' },
    'materials.delete': { en: 'Delete', hr: 'Obriši' },
    'materials.toggle': { en: 'Expand or collapse', hr: 'Otvori ili zatvori' },
    'materials.more': { en: 'More actions', hr: 'Više radnji' },
    'materials.move': { en: 'Move to…', hr: 'Premjesti u…' },
    'materials.moveRoot': { en: 'Top level', hr: 'Na vrh (izvan police)' },
    'materials.moveHere': { en: 'Here now', hr: 'Ovdje je' },
    'materials.moveEmpty': { en: 'There is no folder to move it to yet — create one first.', hr: 'Još nema police u koju bi ga premjestio — prvo napravi policu.' },
    'materials.moved': { en: 'Moved.', hr: 'Premješteno.' },
    'materials.loading': { en: 'Loading your materials…', hr: 'Učitavam tvoje materijale…' },
    'materials.retry': { en: 'Try again', hr: 'Pokušaj ponovno' },
    'materials.emptyTitle': { en: 'Nothing here yet', hr: 'Ovdje još nema ničega' },
    'materials.emptySub': { en: 'Create a folder to organise your studies, or a material to start building.', hr: 'Napravi policu da posložiš materijale ili odmah kreni graditi novi materijal.' },
    'materials.errLoad': { en: 'Could not load your materials.', hr: 'Ne mogu učitati tvoje materijale.' },
    'materials.errAuth': { en: 'You need to be signed in.', hr: 'Moraš biti prijavljen.' },
    'materials.errDenied': { en: 'That is not yours.', hr: 'To nije tvoje.' },
    'materials.errMissing': { en: 'That item no longer exists.', hr: 'Ta stavka više ne postoji.' },
    'materials.errDeleted': { en: 'That item is in the bin.', hr: 'Ta je stavka obrisana.' },
    'materials.errCycle': { en: 'A folder cannot be moved into itself.', hr: 'Polica se ne može premjestiti u samu sebe.' },
    'materials.errNotFolder': { en: 'Only folders can contain items.', hr: 'Samo polica može sadržavati stavke.' },
    'materials.errParentDeleted': { en: 'Restore the parent folder first.', hr: 'Prvo vrati nadređenu policu.' },
    'materials.errName': { en: 'Please enter a name.', hr: 'Upiši naziv.' },
    'materials.errKind': { en: 'Unknown item type.', hr: 'Nepoznat tip stavke.' },
    'materials.errReorder': { en: 'The list changed — please try again.', hr: 'Popis se promijenio — pokušaj ponovno.' },
    'materials.errQuota': { en: 'You have reached the limit of {n} folders and materials. Delete some you no longer need to make room.', hr: 'Granica je {n} polica i materijala i već je dosegnuta. Obriši nešto što ti više ne treba da oslobodiš mjesto.' },
    'materials.errConflict': { en: 'This was edited elsewhere. Reload and try again.', hr: 'Ovo je uređeno drugdje. Osvježi pa pokušaj ponovno.' },
    'materials.errNotStudy': { en: 'Only materials hold content, folders do not.', hr: 'Samo materijali nose sadržaj, police ne.' },
    'materials.errGeneric': { en: 'Something went wrong. Please try again.', hr: 'Nešto je pošlo po zlu. Pokušaj ponovno.' },
    'materials.errNoTable': { en: 'Not available on this environment yet.', hr: 'Još nije dostupno na ovom okruženju.' },
    'materials.drag': { en: 'Drag to move', hr: 'Povuci za premještanje' },
    'materials.phFolder': { en: 'Folder name…', hr: 'Naziv police…' },
    'materials.phStudy': { en: 'Material name…', hr: 'Naziv materijala…' },
    'materials.save': { en: 'Save', hr: 'Spremi' },
    'materials.cancel': { en: 'Cancel', hr: 'Odustani' },
    'materials.cover.add': { en: 'Picture', hr: 'Slika' },
    'materials.cover.change': { en: 'Change picture', hr: 'Promijeni sliku' },
    'materials.cover.title': { en: 'Material picture', hr: 'Slika materijala' },
    'materials.cover.preview': { en: 'How it will look', hr: 'Ovako će izgledati' },
    'materials.cover.camera': { en: 'Take a photo', hr: 'Snimi fotografiju' },
    'materials.cover.cameraHint': { en: 'Opens your phone camera', hr: 'Otvara kameru telefona' },
    'materials.cover.gallery': { en: 'Choose from gallery', hr: 'Izaberi iz galerije' },
    'materials.cover.galleryHint': { en: 'JPG, PNG, WEBP or GIF. Large photos are resized automatically.', hr: 'JPG, PNG, WEBP ili GIF. Velike fotografije same se smanje.' },
    'materials.cover.remove': { en: 'Remove picture', hr: 'Makni sliku' },
    'materials.cover.save': { en: 'Save picture', hr: 'Spremi sliku' },
    'materials.cover.cancel': { en: 'Cancel', hr: 'Odustani' },
    'materials.cover.note': { en: 'Everyone sees the picture once you publish the material. Only add a photo you are allowed to share.', hr: 'Sliku vide svi kad materijal objaviš. Stavi samo fotografiju koju smiješ dijeliti.' },
    'materials.cover.busy': { en: 'Saving…', hr: 'Spremam…' },
    'materials.cover.saved': { en: 'Picture saved.', hr: 'Slika spremljena.' },
    'materials.cover.removed': { en: 'Picture removed.', hr: 'Slika maknuta.' },
    'materials.cover.errType': { en: 'Allowed formats: PNG, JPG, WEBP, GIF.', hr: 'Dopušteni formati: PNG, JPG, WEBP, GIF.' },
    'materials.cover.errSizeSource': { en: 'The file is too large (max 25 MB).', hr: 'Datoteka je prevelika (max 25 MB).' },
    'materials.cover.errDecode': { en: 'This browser cannot open that kind of picture. Choose a JPG or PNG.', hr: 'Ovaj preglednik ne može otvoriti tu vrstu slike. Odaberi JPG ili PNG.' },
    'materials.cover.prepare': { en: 'Preparing the picture…', hr: 'Pripremam sliku…' },
    'materials.cover.errSize': { en: 'The picture is too large (max 5 MB).', hr: 'Slika je prevelika (max 5 MB).' },
    'materials.cover.errRead': { en: 'This file could not be read as a picture.', hr: 'Datoteka se ne može pročitati kao slika.' },
    'materials.cover.errUpload': { en: 'The upload failed. Please try again.', hr: 'Prijenos nije uspio. Pokušaj ponovno.' },
    'materials.cover.errSave': { en: 'The picture could not be saved. Please try again.', hr: 'Sliku nije bilo moguće spremiti. Pokušaj ponovno.' },
    'materials.created': { en: 'Created.', hr: 'Napravljeno.' },
    'materials.renamed': { en: 'Renamed.', hr: 'Preimenovano.' },
    'materials.deleted': { en: 'Deleted.', hr: 'Obrisano.' },
    'materials.restored': { en: 'Restored.', hr: 'Vraćeno.' },
    'materials.undo': { en: 'Undo delete', hr: 'Vrati obrisano' },
    // F3 — otvaranje study-čvora u Studio editoru
    'materials.learn': { en: 'Study', hr: 'Uči' },
    'materials.open': { en: 'Edit material', hr: 'Uredi materijal' },
    'materials.errLearn': { en: 'This material cannot be opened for studying.', hr: 'Ovaj se materijal ne može otvoriti za učenje.' },
    'materials.errNoEditor': { en: 'The editor is not available here yet.', hr: 'Editor ovdje još nije dostupan.' },
    'studio.myMaterials': { en: 'My materials', hr: 'Moji materijali' },
    'studio.nodeHint': { en: 'Personal material — only you can see it until you publish it to the community.', hr: 'Osobni materijal — vidiš ga samo ti dok ga sam ne objaviš u zajednicu.' },
    'studio.loadingNode': { en: 'Loading your material…', hr: 'Učitavam materijal…' },
    'studio.structure': { en: 'Structure', hr: 'Struktura' },
    'studio.catalogNotLoaded': { en: 'The catalogue is not loaded.', hr: 'Katalog nije učitan.' },
    'studio.catalogEmpty': { en: 'There are no subjects in the catalogue.', hr: 'Nema predmeta u katalogu.' },
    'studio.oldEditor': { en: 'Old editor', hr: 'Stari editor' },
    'studio.edit': { en: 'Edit', hr: 'Uredi' },
    'studio.newScript': { en: 'New script', hr: 'Nova skripta' },
    'studio.wizardSoon': { en: 'The new script wizard is coming soon.', hr: 'Čarobnjak za novu skriptu uskoro stiže.' },
    'studio.emptyTitle': { en: 'Select a script from the tree on the left', hr: 'Odaberi skriptu iz stabla lijevo' },
    'studio.colors': { en: 'Section colours', hr: 'Boje sekcija' },
    'studio.colorsHint': { en: 'Click the square beside a section title to set its colour. Cards, quiz, fill and learn inherit it.', hr: 'Klikni kvadratić uz naslov sekcije — boja se nasljeđuje na kartice, kviz, dopune i learn.' },
    'studio.block.type.heading': { en: 'Heading', hr: 'Naslov' },
    'studio.block.type.paragraph': { en: 'Text', hr: 'Tekst' },
    'studio.block.type.list': { en: 'List', hr: 'Lista' },
    'studio.block.type.callout': { en: 'Callout', hr: 'Isticanje' },
    'studio.block.type.image': { en: 'Image', hr: 'Slika' },
    'studio.block.type.video': { en: 'Video', hr: 'Video' },
    'studio.block.type.formula': { en: 'Formula', hr: 'Formula' },
    'studio.block.type.table': { en: 'Table', hr: 'Tablica' },
    'studio.block.type.unknown': { en: 'Block', hr: 'Blok' },
    'studio.block.color.red': { en: 'Red', hr: 'Crvena' },
    'studio.block.color.amber': { en: 'Amber', hr: 'Jantar' },
    'studio.block.color.green': { en: 'Green', hr: 'Zelena' },
    'studio.block.color.cyan': { en: 'Cyan', hr: 'Tirkiz' },
    'studio.block.color.blue': { en: 'Blue', hr: 'Plava' },
    'studio.block.color.indigo': { en: 'Indigo', hr: 'Indigo' },
    'studio.block.color.violet': { en: 'Violet', hr: 'Ljubičasta' },
    'studio.block.color.pink': { en: 'Pink', hr: 'Roza' },
    'studio.block.colorLabel': { en: 'Block color', hr: 'Boja bloka' },
    'studio.block.callout.info': { en: 'ℹ️ Info', hr: 'ℹ️ Info' },
    'studio.block.callout.warning': { en: '⚠️ Warning', hr: '⚠️ Upozorenje' },
    'studio.block.callout.tip': { en: '💡 Tip', hr: '💡 Savjet' },
    'studio.block.placeholder.heading': { en: 'Heading…', hr: 'Naslov…' },
    'studio.block.placeholder.paragraph': { en: 'Write text…', hr: 'Piši tekst…' },
    'studio.block.placeholder.calloutTitle': { en: 'Callout title (optional)', hr: 'Naslov isticanja (opcionalno)' },
    'studio.block.placeholder.calloutText': { en: 'Callout text…', hr: 'Tekst isticanja…' },
    'studio.block.placeholder.listItem': { en: 'List item…', hr: 'Stavka…' },
    'studio.block.dragTitle': { en: 'Drag to reorder', hr: 'Povuci za preslagivanje' },
    'studio.block.dragLabel': { en: 'Drag block', hr: 'Povuci blok' },
    'studio.block.remove': { en: 'Remove block', hr: 'Ukloni blok' },
    'studio.block.addHere': { en: 'Add block here', hr: 'Dodaj blok ovdje' },
    'studio.block.add': { en: 'Add block', hr: 'Dodaj blok' },
    'studio.block.empty': { en: 'No blocks yet — add the first one ↓', hr: 'Još nema blokova — dodaj prvi ↓' },
    'studio.block.addSummary': { en: '＋ Add a block (heading · text · image · video …)', hr: '＋ Dodaj blok (naslov · tekst · slika · video …)' },
    'studio.block.toolbar.bold': { en: 'Bold', hr: 'Podebljano' },
    'studio.block.toolbar.italic': { en: 'Italic', hr: 'Kurziv' },
    'studio.block.toolbar.removeColor': { en: 'Remove color', hr: 'Ukloni boju' },
    'studio.block.toolbar.link': { en: 'Link (leave blank to remove)', hr: 'Link (prazno = ukloni)' },
    'studio.block.toolbar.inlineMath': { en: 'Inline math (click again to return to text)', hr: 'Matematika u rečenici (ponovni klik = natrag u tekst)' },
    'studio.block.prompt.linkUrl': { en: 'Link URL (leave blank to remove):', hr: 'URL linka (prazno = ukloni):' },
    'studio.block.upload.loading': { en: 'Uploading…', hr: 'Prenosim…' },
    'studio.block.upload.success': { en: '✓ Uploaded', hr: '✓ Preneseno' },
    'studio.block.upload.error': { en: 'Upload error', hr: 'Greška pri uploadu' },
    'studio.block.image.placeholder': { en: 'Paste image URL ↓', hr: 'Zalijepi URL slike ↓' },
    'studio.block.image.resizeTitle': { en: 'Drag to resize image', hr: 'Povuci za širinu slike' },
    'studio.block.image.resizeLabel': { en: 'Resize image', hr: 'Promijeni širinu slike' },
    'studio.block.image.choose': { en: '📁 Choose image', hr: '📁 Odaberi sliku' },
    'studio.block.image.dragHint': { en: 'or drag an image here', hr: 'ili povuci sliku ovamo' },
    'studio.block.image.alt': { en: 'Accessibility description (alt text)', hr: 'Opis za pristupačnost (alt)' },
    'studio.block.image.caption': { en: 'Caption (optional)', hr: 'Naslov ispod (opcionalno)' },
    'studio.block.upload.noFile': { en: 'No file selected.', hr: 'Nema datoteke.' },
    'studio.block.upload.allowedFormats': { en: 'Allowed formats: PNG, JPG, WEBP, GIF.', hr: 'Dopušteni formati: PNG, JPG, WEBP, GIF.' },
    'studio.block.upload.tooLarge': { en: 'Image is too large (max 5 MB).', hr: 'Slika je prevelika (max 5 MB).' },
    'studio.block.upload.tooLargeSource': { en: 'File is too large (max 25 MB).', hr: 'Datoteka je prevelika (max 25 MB).' },
    'studio.block.upload.unreadable': { en: 'The file cannot be read as an image.', hr: 'Datoteka se ne može pročitati kao slika.' },
    'studio.block.upload.authNotReady': { en: 'Sign-in is not ready. Please sign in and try again.', hr: 'Prijava nije spremna — uloguj se pa pokušaj ponovno.' },
    'studio.block.upload.authRequired': { en: 'Sign in to upload an image.', hr: 'Prijavi se za upload slike.' },
    'studio.block.upload.displayFailed': { en: 'The image uploaded, but could not be displayed.', hr: 'Upload je uspio, ali slika se nije mogla prikazati.' },
    'studio.block.upload.failed': { en: 'Upload failed.', hr: 'Upload nije uspio.' },
    'studio.block.upload.urlMissing': { en: 'Upload succeeded, but no URL was returned.', hr: 'Upload uspio, ali URL nije dobiven.' },
    'studio.block.video.placeholder': { en: 'Paste YouTube link or ID ↓', hr: 'Zalijepi YouTube link ili ID ↓' },
    'studio.block.video.url': { en: 'YouTube link or ID (e.g. youtu.be/abc123)', hr: 'YouTube link ili ID (npr. youtu.be/abc123)' },
    'studio.block.formula.placeholder': { en: 'LaTeX (e.g. E = mc^2)', hr: 'LaTeX (npr. E = mc^2)' },
    'studio.block.formula.fallbackPlaceholder': { en: 'LaTeX (e.g. E = mc^2  ·  \\frac{a}{b})', hr: 'LaTeX (npr. E = mc^2  ·  \\frac{a}{b})' },
    'studio.block.formula.empty': { en: 'Enter LaTeX formula ↓', hr: 'Upiši LaTeX formulu ↓' },
    'studio.block.formula.display': { en: 'Display as a centered block (turn off for an inline formula)', hr: 'Veliki blok (centrirano) — isključi za formulu u redu s tekstom' },
    'studio.block.table.empty': { en: 'Fill in table cells ↓', hr: 'Ispuni ćelije tablice ↓' },
    'studio.block.table.headerPlaceholder': { en: 'Header', hr: 'Zaglavlje' },
    'studio.block.table.removeRow': { en: 'Remove row', hr: 'Ukloni red' },
    'studio.block.table.removeColumn': { en: 'Remove column', hr: 'Ukloni stupac' },
    'studio.block.table.header': { en: 'First row = header', hr: 'Prvi red = zaglavlje' },
    'studio.block.table.addRow': { en: '＋ row', hr: '＋ red' },
    'studio.block.table.addColumn': { en: '＋ column', hr: '＋ stupac' },
    'studio.howEdit': { en: 'How to edit', hr: 'Kako urediti' },
    'studio.howEditHint': { en: 'Click Edit above to change titles, text and colours. Drag the handle to reorder blocks and sections.', hr: 'Klikni Uredi gore pa mijenjaj naslove, tekst i boje. Povuci ručku za preslagivanje blokova i sekcija.' },
    'studio.publishHint': { en: 'Publish saves your changes and checks for conflicts.', hr: 'Objava sprema promjene i provjerava sukobe.' },
    'studio.cards': { en: 'Cards', hr: 'Kartice' },
    'studio.quiz': { en: 'Quiz', hr: 'Kviz' },
    'studio.fill': { en: 'Fill', hr: 'Dopuni' },
    'studio.modes': { en: 'modes', hr: 'moda' },
    'studio.editingTag': { en: 'editing draft', hr: 'uređuješ nacrt' },
    'studio.previewTag': { en: 'preview', hr: 'pregled' },
    'studio.noModes': { en: 'This material has no content yet.', hr: 'Ova skripta još nema sadržaja.' },
    'studio.dragCat': { en: 'Drag to reorder section', hr: 'Povuci za preslagivanje sekcije' },
    'studio.renameCat': { en: 'Rename section', hr: 'Uredi naziv sekcije' },
    'studio.v1Note': { en: 'This is an older format. Convert it to blocks to edit:', hr: 'Stari format. Prebaci na blokove za uređivanje:' },
    'studio.migrate': { en: 'Edit as blocks', hr: 'Uredi kao blokove' },
    'studio.learnEmpty': { en: 'There is no learn content in this script.', hr: 'Nema learn-sadržaja u ovoj skripti.' },
    'studio.paneEmpty': { en: 'There is no content in this mode.', hr: 'Nema sadržaja u ovom modu.' },
    'studio.migrated': { en: 'Section converted to blocks; existing content is the first block.', hr: 'Sekcija prebačena na blokove — postojeći sadržaj je sad prvi blok.' },
    'studio.changes': { en: 'changes', hr: 'izmjena' },
    'studio.oneChange': { en: 'change', hr: 'izmjena' },
    'studio.published': { en: 'published', hr: 'objavljeno' },
    'studio.nothingToPublish': { en: 'There are no changes to publish.', hr: 'Nema izmjena za objavu.' },
    'studio.nothingToDiscard': { en: 'There are no changes to discard.', hr: 'Nema izmjena za odbacivanje.' },
    // M4 — panel „Tvoj AI". Ovi ključevi PRIJE nisu postojali, pa je engleski korisnik gledao
    // hrvatski rezervni niz iz studio.js. Tekst opisuje ADR-026: AI dolazi s korisnikove strane.
    'studio.aiTitle': { en: 'Your AI', hr: 'Tvoj AI' },
    'studio.soon': { en: 'SOON', hr: 'USKORO' },
    'studio.aiHint': { en: 'Connect the AI you already use, hand it your notes — it puts the finished material on your shelf.', hr: 'Spoji AI koji već koristiš pa mu daj svoje bilješke — gotov materijal stavit će ti na policu.' },
    // F6 ②/5.1 — prozor „Spoji svoj AI" (js/connect-ai.js). Nazivi gumba u Claudeu/ChatGPT-u
    // ostaju na engleskom jer ih korisnik tako vidi u njihovoj aplikaciji (istraženo 03.10.).
    'connectAi.button': { en: 'Connect your AI', hr: 'Spoji svoj AI' },
    'connectAi.title': { en: 'Connect your AI', hr: 'Spoji svoj AI' },
    'connectAi.lead': { en: 'Add Sokrat to the AI you already use, once. Then ask it to build a study material from your notes — it lands on your shelf.', hr: 'Jednom dodaj Sokrat u AI koji već koristiš. Onda ga zamoli da od tvojih bilježaka napravi materijal — stići će ti na policu.' },
    // Put u Claudeu izmjeren 17.11. (Plugins → Add → Add custom connector → Continue → Add → Connect).
    'connectAi.claude1': { en: 'Click Add to Claude below. The form opens with the name and address already filled in.', hr: 'Klikni Dodaj u Claude ispod. Obrazac se otvori s već upisanim imenom i adresom.' },
    'connectAi.claude2': { en: 'Confirm with Add, then click Connect.', hr: 'Potvrdi s Add, pa klikni Connect.' },
    'connectAi.claude3': { en: 'On the Sokrat page click Allow.', hr: 'Na Sokratovoj stranici klikni Dopusti.' },
    'connectAi.signinGate': { en: 'First sign in to Sokrat — your AI will ask for access to your account.', hr: 'Prvo se prijavi u Sokrat — tvoj AI će tražiti pristup tvom računu.' },
    'connectAi.signin': { en: 'Sign in or register', hr: 'Prijavi se ili registriraj' },
    'connectAi.claudeNote': { en: 'Form not filled in? Click Add → Add custom connector and paste the address above. The free Claude plan allows one custom connector.', hr: 'Obrazac nije ispunjen? Klikni Add → Add custom connector i zalijepi adresu odozgo. Besplatni Claude dopušta jedan vlastiti konektor.' },
    'connectAi.addTo': { en: 'Add to {ai}', hr: 'Dodaj u {ai}' },
    'connectAi.gpt1': { en: 'In ChatGPT open Settings → Apps → Advanced settings and turn on Developer mode.', hr: 'U ChatGPT-u otvori Settings → Apps → Advanced settings i uključi Developer mode.' },
    'connectAi.gpt2': { en: 'Click Create app.', hr: 'Klikni Create app.' },
    'connectAi.gpt3': { en: 'Paste the address below, leave Authentication on OAuth and create the app.', hr: 'Zalijepi adresu ispod, Authentication ostavi na OAuth i napravi aplikaciju.' },
    'connectAi.gpt4': { en: 'Sign in with your Sokrat account and allow access.', hr: 'Prijavi se svojim Sokrat računom i dopusti pristup.' },
    'connectAi.gptNote': { en: 'Needs ChatGPT Plus or higher. Developer mode is meant for advanced users — ChatGPT explains it before you turn it on.', hr: 'Treba ChatGPT Plus ili više. Developer mode je za naprednije korisnike — ChatGPT ga objasni prije uključivanja.' },
    'connectAi.copy': { en: 'Copy address', hr: 'Kopiraj adresu' },
    'connectAi.copied': { en: 'Address copied.', hr: 'Adresa je kopirana.' },
    'connectAi.copyManual': { en: 'Copy the selected address.', hr: 'Kopiraj označenu adresu.' },
    'connectAi.open': { en: 'Open', hr: 'Otvori' },
    'connectAi.close': { en: 'Close', hr: 'Zatvori' },
    'connectAi.guide': { en: 'Detailed instructions', hr: 'Detaljne upute' },
    'connectAi.other': { en: 'Connect another AI', hr: 'Spoji drugi AI' },
    'connectAi.doneTitle': { en: 'Connected. Now tell it what to make', hr: 'Spojeno. Sada mu reci što da napravi' },
    'connectAi.doneLead': { en: 'In {ai}, attach your notes or a PDF and send this message:', hr: 'U aplikaciji {ai} priloži bilješke ili PDF i pošalji ovu poruku:' },
    'connectAi.message': { en: 'Make a Sokrat material from these notes. Cover the whole source.', hr: 'Napravi Sokrat materijal od ovih bilješki. Obuhvati cijeli izvor.' },
    'connectAi.copyMsg': { en: 'Copy message', hr: 'Kopiraj poruku' },
    'connectAi.msgCopied': { en: 'Message copied.', hr: 'Poruka je kopirana.' },
    'connectAi.msgManual': { en: 'Copy the selected message.', hr: 'Kopiraj označenu poruku.' },
    'connectAi.doneNote': { en: 'When your AI finishes, the material appears on your shelf by itself.', hr: 'Kad AI završi, materijal se sam pojavi na tvojoj polici.' },
    'connectAi.shelf': { en: 'My shelf', hr: 'Moja polica' },
    'connectAi.what': { en: 'What to tell it', hr: 'Što mu reći' },
    'materials.aiNew': { en: 'Your AI added “{ime}”.', hr: 'Tvoj AI je dodao „{ime}“.' },
    'materials.aiEdit': { en: 'Your AI updated “{ime}”.', hr: 'Tvoj AI je izmijenio „{ime}“.' },
    'studio.addSection': { en: 'New section', hr: 'Nova sekcija' },
    'studio.newSectionName': { en: 'New section', hr: 'Nova sekcija' },
    'studio.emptyEditHint': { en: 'Empty so far. Add your first section and start writing.', hr: 'Prazno je. Dodaj prvu sekciju pa počni pisati.' },
    'studio.addSectionFail': { en: 'Could not add the section.', hr: 'Sekciju nije bilo moguće dodati.' },
    // M3b — kvadratići boje. „⊘" NIJE „bez boje" nego povratak na nasljeđivanje (UGC_SPEC §3).
    'studio.colorPick': { en: 'Section colour', hr: 'Boja sekcije' },
    'studio.colorCustom': { en: 'Custom colour', hr: 'Vlastita boja' },
    'studio.colorPickItem': { en: 'Item colour', hr: 'Boja stavke' },
    'studio.colorInherit': { en: 'Inherit the section colour', hr: 'Naslijedi boju sekcije' },
    'studio.delCat': { en: 'Delete section', hr: 'Obriši sekciju' },
    'studio.delCatTitle': { en: 'Delete this section?', hr: 'Obrisati sekciju?' },
    'studio.delCatMsg': {
      en: 'Section “{name}” and everything in it (cards, quiz, fill, learn) will be removed from the draft. You can bring it back with “Discard”.',
      hr: 'Sekcija „{name}" i sve u njoj (kartice, kviz, fill, learn) miču se iz drafta. Možeš je vratiti gumbom „Odbaci".'
    },
    'studio.del': { en: 'Delete', hr: 'Obriši' },
    'studio.delCatFail': { en: 'Could not delete the section.', hr: 'Sekciju nije bilo moguće obrisati.' },
    'studio.lastCat': {
      en: 'A material needs at least one section. Add a new one first, then delete this one.',
      hr: 'Materijal mora imati barem jednu sekciju. Najprije dodaj novu, pa obriši ovu.'
    },
    'studio.publishEmpty': { en: 'Add at least one section before publishing.', hr: 'Dodaj barem jednu sekciju prije objave.' },
    'materials.delTitle': { en: 'Delete this item?', hr: 'Obrisati ovu stavku?' },
    'materials.delMsg': { en: 'You can restore it right after.', hr: 'Možeš je odmah vratiti.' },
    'materials.delMsgTree': { en: 'Everything inside it will be deleted too. You can restore it right after.', hr: 'Sve unutar nje se također briše. Možeš je odmah vratiti.' },
    'profile.cloudSync': { en: 'Cloud sync', hr: 'Sinkronizacija u oblak' },
    'profile.syncAuto': { en: 'Your progress is backed up automatically while you study.', hr: 'Tvoj napredak se automatski sigurno pohranjuje dok učiš.' },
    'profile.syncNow': { en: 'Sync now', hr: 'Sinkroniziraj sada' },
    'profile.progressOverview': { en: 'Progress overview', hr: 'Pregled napretka' },
    'profile.privacyData': { en: 'Privacy & data', hr: 'Privatnost i podaci' },
    // U2 (R1-UX): brisanje je sada STVARNO — cloud + ovaj uređaj, račun ostaje.
    'profile.deleteDesc': { en: 'Delete your entire study history — from the cloud and this device. Your account stays.', hr: 'Obriši cijelu povijest učenja — iz oblaka i s ovog uređaja. Račun ostaje.' },
    'profile.deleteCloud': { en: 'Delete study history', hr: 'Obriši povijest učenja' },
    // GDPR čl. 17 — self-service brisanje računa. Do 2026-08-08 je ovdje stajalo „pošalji mail".
    'profile.deleteAccount': { en: 'Delete account', hr: 'Obriši račun' },
    'profile.deleteAccountDesc': {
        en: 'Delete your account permanently. Everything goes: your progress, your materials and their images. This cannot be undone.',
        hr: 'Trajno obriši svoj račun. Ide sve: napredak, tvoji materijali i njihove slike. To se ne može poništiti.'
    },
    'profile.deleteAccountType': { en: 'Type DELETE to confirm', hr: 'Upiši DELETE za potvrdu' },
    'profile.deleteAccountGo': { en: 'Delete my account forever', hr: 'Obriši moj račun zauvijek' },
    'profile.deleteAccountMismatch': { en: 'Type DELETE exactly to confirm.', hr: 'Upiši točno DELETE za potvrdu.' },
    'profile.deleteAccountTitle': { en: 'Delete account permanently?', hr: 'Trajno obrisati račun?' },
    'profile.deleteAccountConfirm': {
        en: 'Your account, progress, materials and images will be deleted for good. This cannot be undone.',
        hr: 'Tvoj račun, napredak, materijali i slike bit će obrisani zauvijek. To se ne može poništiti.'
    },
    'profile.deleteAccountWorking': { en: 'Deleting your account…', hr: 'Brišem tvoj račun…' },
    'profile.deleteAccountFail': { en: 'Could not delete the account: ', hr: 'Račun se nije mogao obrisati: ' },
    'profile.deleteAccountAdmin': {
        en: 'An administrator cannot delete their own account — the public catalogue images belong to it.',
        hr: 'Administrator ne može obrisati vlastiti račun — na njemu vise slike javnog kataloga.'
    },
    'profile.deleteAccountStorage': { en: 'Your images could not be removed. Nothing was deleted.', hr: 'Tvoje slike se nisu mogle ukloniti. Ništa nije obrisano.' },
    'profile.deleteAccountAuth': { en: 'You are not signed in.', hr: 'Nisi prijavljen.' },
    'profile.deleteAccountDone': { en: 'Your account has been deleted.', hr: 'Tvoj račun je obrisan.' },
    'profile.noActivity': { en: 'No study activity yet — open a subject and start learning!', hr: 'Još nema aktivnosti — otvori predmet i počni učiti!' },
    'profile.cardsLearned': { en: 'cards learned', hr: 'naučenih kartica' },
    'profile.quizzesTaken': { en: 'quizzes taken', hr: 'odrađenih kvizova' },
    'profile.fillSolved': { en: 'fill-ins solved', hr: 'riješenih dopuna' },
    'profile.tip.cards': { en: 'Flashcards learned', hr: 'Naučene kartice' },
    'profile.tip.quizzes': { en: 'Quizzes taken', hr: 'Odrađeni kvizovi' },
    'profile.tip.fill': { en: 'Fill-in exercises solved', hr: 'Riješene dopune' },
    'profile.avg': { en: 'avg', hr: 'prosj.' },

    // Lessons / Study chrome (dinamički iz browse.js i ucenje.js)
    'breadcrumb.lessons': { en: 'Lessons', hr: 'Lekcije' },
    'lesson.fallback': { en: 'Lesson', hr: 'Lekcija' },
    'toast.comingSoon': { en: 'Second Midterm is coming soon.', hr: 'Drugi kolokvij uskoro.' },
    'lesson.comingSoonBadge': { en: 'coming soon', hr: 'uskoro' },
    'lesson.communitySub': { en: 'Materials other students published for this subject', hr: 'Materijali koje su za ovaj predmet objavili drugi studenti' },
    // P1 (POLICA) — skidanje predmeta na uređaj. Gumb nosi RADNJU, `offline.ready`
    // je stanje uz njega; zato „Ukloni s uređaja" i „Dostupno offline" nisu isti ključ.
    'offline.download': { en: 'Download for offline', hr: 'Skini za offline' },
    'offline.working': { en: 'Downloading…', hr: 'Skidam…' },
    'offline.ready': { en: 'Available offline', hr: 'Dostupno offline' },
    'offline.remove': { en: 'Remove from device', hr: 'Ukloni s uređaja' },
    'offline.done': { en: 'Saved to device', hr: 'Spremljeno na uređaj' },
    'offline.removed': { en: 'Removed from device', hr: 'Uklonjeno s uređaja' },
    'offline.failed': { en: 'Download failed — nothing was saved', hr: 'Skidanje nije uspjelo — ništa nije spremljeno' },
    // P3: skinuto ne zastarijeva samo (kes `sokrat-offline` prezivi deploy), pa
    // stanje mora biti VIDLJIVO. Osvjezavanje je na dodir -- nikad automatsko.
    'offline.stale': { en: 'Outdated version on device', hr: 'Zastarjela verzija na uređaju' },
    'offline.refresh': { en: 'Refresh', hr: 'Osvježi' },
    'offline.refreshed': { en: 'Updated to the latest version', hr: 'Osvježeno na najnoviju verziju' },
    // P2 (POLICA) — drugi izvor police: skinuti predmeti.
    'shelf.title': { en: 'Downloaded for offline', hr: 'Skinuto za offline' },
    'shelf.empty': { en: 'Nothing downloaded yet. Open a subject and choose “Download for offline”.', hr: 'Još ništa nije skinuto. Otvori predmet i odaberi „Skini za offline”.' },
    'shelf.lastStudy': { en: 'Last studied', hr: 'Zadnje učenje' },
    'shelf.notStarted': { en: 'Not started yet', hr: 'Još nedirnuto' },
    'toast.loadError': { en: 'Could not load this subject. Please try again.', hr: 'Učitavanje predmeta nije uspjelo. Pokušaj ponovno.' },

    // Razno
    'loading.subject': { en: 'Loading subject…', hr: 'Učitavanje predmeta…' },
    // ── IGRA „Od Lovrana do Dubrovnika" (plan/IGRA.md) ──
    'landing.igra.d': { en: 'Answer exam questions and travel down the Croatian coast. Three lives, 20 seconds a question.', hr: 'Odgovaraj na ispitna pitanja i putuj hrvatskom obalom. Tri života, 20 sekundi po pitanju.' },
    'landing.igra.danas.one': { en: '{n} player today', hr: '{n} igrač danas' },
    'landing.igra.danas.few': { en: '{n} players today', hr: '{n} igrača danas' },
    'landing.igra.danas.other': { en: '{n} players today', hr: '{n} igrača danas' },
    'landing.igra.cta': { en: 'Play today’s challenge', hr: 'Igraj današnji izazov' },
    'igra.wouldBe': { en: 'You would be {n}. of {od} on today’s leaderboard.', hr: 'Na današnjoj ljestvici bio bi {n}. od {od}.' },
    'igra.rankToday': { en: 'Today you are {n}. of {od}.', hr: 'Danas si {n}. od {od}.' },
    'igra.guestNote': { en: 'Guests are not on the leaderboard and nothing is saved. Sign in and your first game each day counts.', hr: 'Gosti nisu na ljestvici i ništa im se ne sprema. Prijavi se i prva igra svakog dana se broji.' },
    'igra.signInToStay': { en: 'Sign in to stay on the board', hr: 'Prijavi se da ostaneš na ljestvici' },
    'igra.practiceNote': { en: 'Practice — only your first game of the day goes on the leaderboard.', hr: 'Vježba — na ljestvicu ide samo prva igra dana.' },
    'igra.leaderboard': { en: 'Leaderboard', hr: 'Ljestvica' },
    'igra.lbToday': { en: 'Today', hr: 'Danas' },
    'igra.lbWeek': { en: 'This week', hr: 'Ovaj tjedan' },
    'igra.lbAll': { en: 'All time', hr: 'Svih vremena' },
    'igra.player': { en: 'Player', hr: 'Igrač' },
    'igra.playChallenge': { en: 'Play today’s challenge', hr: 'Igraj današnji izazov' },
    'igra.lbEmptyToday': { en: 'Nobody has played today’s challenge yet — be the first on the board.', hr: 'Današnji izazov još nitko nije odigrao — budi prvi na ljestvici.' },
    'igra.lbEmpty': { en: 'No results yet for this period.', hr: 'Za ovo razdoblje još nema rezultata.' },
    'igra.lbGuest': { en: 'Sign in and your first game each day goes on the board.', hr: 'Prijavi se i tvoja prva igra svakog dana ide na ljestvicu.' },
    'igra.lbNoHandle': { en: 'You appear as “Player”. Set a username in your profile to show your name.', hr: 'Na ljestvici si „Igrač". Postavi korisničko ime u profilu da se vidi tvoje ime.' },
    'igra.lbUnavailable': { en: 'The leaderboard is not available right now.', hr: 'Ljestvica trenutno nije dostupna.' },
    'igra.progressLink': { en: 'My progress', hr: 'Moj napredak' },
    'igra.progressTitle': { en: 'My progress', hr: 'Moj napredak' },
    'igra.progGuest': { en: 'Sign in to see your streak, records and the questions you missed.', hr: 'Prijavi se da vidiš svoj niz, rekorde i pitanja koja si promašio.' },
    'igra.progSignIn': { en: 'Sign in', hr: 'Prijava' },
    'igra.streak': { en: 'Day streak: {n} · longest {m}', hr: 'Niz dana: {n} · najdulji {m}' },
    'igra.streakToday': { en: 'You played today. Keep it going tomorrow.', hr: 'Današnja igra je odigrana. Nastavi i sutra.' },
    'igra.streakKeep': { en: 'Play today to keep your streak alive.', hr: 'Odigraj danas da sačuvaš niz.' },
    'igra.streakStart': { en: 'Play a game today to start a streak.', hr: 'Odigraj igru danas i započni niz.' },
    'igra.progSubjects': { en: 'Records by subject', hr: 'Rekordi po predmetu' },
    'igra.progBest': { en: '{km} km · {n} games', hr: '{km} km · igara: {n}' },
    'igra.playAgain': { en: 'Play again', hr: 'Igraj opet' },
    'igra.progRecent': { en: 'Recent games', hr: 'Zadnje igre' },
    'igra.progChallenge': { en: 'Daily challenge', hr: 'Dnevni izazov' },
    'igra.progMissed': { en: 'Missed questions', hr: 'Promašena pitanja' },
    'igra.correctAnswer': { en: 'Correct answer: {odg}', hr: 'Točan odgovor: {odg}' },
    'igra.missedTimes': { en: 'missed {n} times', hr: 'promašeno {n} puta' },
    'igra.practiceQuiz': { en: 'Practice in the quiz', hr: 'Vježbaj u kvizu' },
    'igra.progGone': { en: '{n} missed questions are no longer in the material.', hr: 'Pitanja koja više nisu u gradivu: {n}.' },
    'igra.leaguesLink': { en: 'Leagues', hr: 'Lige' },
    'igra.leaguesTitle': { en: 'Leagues', hr: 'Lige' },
    'igra.leaguesBack': { en: 'All leagues', hr: 'Sve lige' },
    'igra.leaguesMine': { en: 'My leagues', hr: 'Moje lige' },
    'igra.leaguesNone': { en: 'You are not in any league yet. Start one or join with a code.', hr: 'Još nisi ni u jednoj ligi. Osnuj svoju ili uđi kodom.' },
    'igra.leagueMembers': { en: 'Members: {n}', hr: 'Članova: {n}' },
    'igra.leagueTitle': { en: 'League', hr: 'Liga' },
    'igra.leagueGuest': { en: 'Sign in to start or join a league. Leagues show only your group’s results.', hr: 'Prijavi se da osnuješ ligu ili uđeš u nju. Liga prikazuje samo rezultate tvoje grupe.' },
    'igra.leagueCreate': { en: 'Start a league', hr: 'Osnuj ligu' },
    'igra.leagueCreateGo': { en: 'Create league', hr: 'Napravi ligu' },
    'igra.leagueSubject': { en: 'Subject', hr: 'Predmet' },
    'igra.leagueJoinTitle': { en: 'Join with a code', hr: 'Uđi kodom' },
    'igra.leagueCodePh': { en: 'CODE', hr: 'KOD' },
    'igra.leagueJoin': { en: 'Join league', hr: 'Uđi u ligu' },
    'igra.leagueBadCode': { en: 'The code has 6 letters and digits.', hr: 'Kod ima 6 znakova (slova i znamenke).' },
    'igra.leagueInvite': { en: 'You have been invited to this league.', hr: 'Pozvan si u ovu ligu.' },
    'igra.leagueNone': { en: 'There is no league with that code.', hr: 'Ne postoji liga s tim kodom.' },
    'igra.leagueBanned': { en: 'You can no longer join this league.', hr: 'U ovu ligu više ne možeš ući.' },
    'igra.leagueFull': { en: 'This league is full.', hr: 'Ova liga je puna.' },
    'igra.leagueLimit': { en: 'You are in the maximum number of leagues (or started too many today).', hr: 'U najvećem si broju liga (ili si danas osnovao previše).' },
    'igra.leagueWait': { en: 'Too many attempts. Try again a little later.', hr: 'Previše pokušaja. Pokušaj malo kasnije.' },
    'igra.leagueBadSubject': { en: 'This subject cannot have a league yet.', hr: 'Za ovaj predmet još nije moguće osnovati ligu.' },
    'igra.leagueUnavailable': { en: 'Leagues are not available right now.', hr: 'Lige trenutno nisu dostupne.' },
    'igra.leagueShare': { en: 'Share code', hr: 'Podijeli kod' },
    'igra.leagueCopied': { en: 'Link copied', hr: 'Link kopiran' },
    'igra.leagueLeave': { en: 'Leave league', hr: 'Izađi iz lige' },
    'igra.leagueLeaveTitle': { en: 'Leave this league?', hr: 'Izaći iz lige?' },
    'igra.leagueLeaveMsg': { en: 'You can join again with the code.', hr: 'Možeš se vratiti kodom.' },
    'igra.leagueOwner': { en: 'owner', hr: 'vlasnik' },
    'igra.leagueKick': { en: 'Remove', hr: 'Izbaci' },
    'igra.leagueKickTitle': { en: 'Remove this member?', hr: 'Izbaciti člana?' },
    'igra.leagueKickMsg': { en: 'They will not be able to rejoin with the same code.', hr: 'Neće se moći vratiti istim kodom.' },
    'igra.duelTitle': { en: 'Duel', hr: 'Dvoboj' },
    'igra.duelsTitle': { en: 'Duels', hr: 'Dvoboji' },
    'igra.duelBadLink': { en: 'This duel link is not valid.', hr: 'Ovaj link dvoboja nije ispravan.' },
    'igra.duelGuest': { en: 'Sign in to take on a duel. Your result and your opponent’s stay hidden until you both finish.', hr: 'Prijavi se da prihvatiš dvoboj. Rezultati ostaju skriveni dok oboje ne završite.' },
    'igra.duelChallenge': { en: 'Challenge a friend', hr: 'Izazovi kolegu' },
    'igra.duelInvite': { en: 'Send this link. Your friend plays the same set of questions.', hr: 'Pošalji ovaj link. Kolega igra isti set pitanja.' },
    'igra.duelShare': { en: 'Share link', hr: 'Podijeli link' },
    'igra.duelSeeResult': { en: 'See duel result', hr: 'Vidi ishod dvoboja' },
    'igra.duelStateWaiting': { en: 'waiting for an opponent', hr: 'čeka protivnika' },
    'igra.duelStatePlaying': { en: 'opponent is playing', hr: 'protivnik igra' },
    'igra.duelStateDone': { en: 'finished', hr: 'gotovo' },
    'igra.duelStateExpired': { en: 'expired', hr: 'isteklo' },
    'igra.duelStatePlayingMsg': { en: 'Your opponent is still playing. The result shows when you both finish.', hr: 'Protivnik još igra. Ishod se vidi kad oboje završite.' },
    'igra.duelWaitingMsg': { en: 'Waiting for an opponent. Share the link so a friend can accept.', hr: 'Čeka se protivnik. Podijeli link da ga kolega prihvati.' },
    'igra.duelExpired': { en: 'This duel has expired.', hr: 'Ovaj dvoboj je istekao.' },
    'igra.duelTakenMsg': { en: 'This duel already has an opponent.', hr: 'Ovaj dvoboj već ima protivnika.' },
    'igra.duelChallengesYou': { en: 'challenges you', hr: 'te izaziva' },
    'igra.duelRules': { en: 'Same questions, three lives, 20 seconds each. The winner is whoever travels further.', hr: 'Isti set pitanja, tri života, 20 sekundi po pitanju. Pobjeđuje tko stigne dalje.' },
    'igra.duelAccept': { en: 'Accept the duel', hr: 'Prihvati dvoboj' },
    'igra.duelResume': { en: 'You have a duel in progress. Pick up where you left off.', hr: 'Imaš dvoboj u tijeku. Nastavi gdje si stao.' },
    'igra.duelContinue': { en: 'Continue the duel', hr: 'Nastavi dvoboj' },
    'igra.duelWin': { en: 'Victory', hr: 'Pobjeda' },
    'igra.duelLose': { en: 'Defeat', hr: 'Poraz' },
    'igra.duelDraw': { en: 'Draw', hr: 'Neriješeno' },
    'igra.duelYou': { en: 'you', hr: 'ti' },
    'igra.duelCorrect': { en: '{tocnih}/{pitanja} correct', hr: '{tocnih}/{pitanja} točnih' },
    'igra.duelWait': { en: 'Too many duels today. Try again tomorrow.', hr: 'Previše dvoboja danas. Pokušaj sutra.' },
    'igra.duelTaken': { en: 'Someone else just accepted this duel.', hr: 'Netko je upravo prihvatio ovaj dvoboj.' },
    'igra.duelNotAllowed': { en: 'You cannot take this duel (your own duel, or it has expired).', hr: 'Ovaj dvoboj ne možeš prihvatiti (vlastiti je ili je istekao).' },
    'igra.duelNone': { en: 'This duel does not exist.', hr: 'Ovaj dvoboj ne postoji.' },
    'igra.duelUnavailable': { en: 'Duels are not available right now.', hr: 'Dvoboji trenutno nisu dostupni.' },
    'igra.progEmpty': { en: 'No games yet. Play your first one and your progress will show up here.', hr: 'Još nema igara. Odigraj prvu i napredak će se pokazati ovdje.' },
    'igra.playFirst': { en: 'Play your first game', hr: 'Odigraj prvu igru' },
    'igra.progUnavailable': { en: 'Your progress is not available right now.', hr: 'Napredak trenutno nije dostupan.' },
    'igra.play': { en: 'Play: From Lovran to Dubrovnik', hr: 'Igraj: Od Lovrana do Dubrovnika' },
    'mreza.prijava.button': { en: 'Report', hr: 'Prijavi' },
    'mreza.prijava.title': { en: 'Report this material', hr: 'Prijavi materijal' },
    'mreza.prijava.reason': { en: 'Reason', hr: 'Razlog' },
    'mreza.prijava.choose': { en: 'Choose a reason', hr: 'Izaberi razlog' },
    'mreza.prijava.razlog.autorska': { en: 'Copyright', hr: 'Autorska prava' },
    'mreza.prijava.razlog.netocno': { en: 'Inaccurate', hr: 'Netočno' },
    'mreza.prijava.razlog.spam': { en: 'Spam', hr: 'Spam' },
    'mreza.prijava.razlog.uvredljivo': { en: 'Offensive', hr: 'Uvredljivo' },
    'mreza.prijava.razlog.lazno': { en: 'Impersonation', hr: 'Lažno predstavljanje' },
    'mreza.prijava.razlog.ostalo': { en: 'Other', hr: 'Ostalo' },
    'mreza.prijava.note': { en: 'Note (optional, up to 300 characters)', hr: 'Napomena (neobavezno, do 300 znakova)' },
    'mreza.prijava.send': { en: 'Send report', hr: 'Pošalji prijavu' },
    'mreza.prijava.close': { en: 'Close', hr: 'Zatvori' },
    'mreza.prijava.sent': { en: 'Report sent. Thank you.', hr: 'Prijava je poslana. Hvala.' },
    'mreza.prijava.already': { en: 'You have already reported this material.', hr: 'Ovaj materijal već si prijavio.' },
    'mreza.prijava.errRazlog': { en: 'Choose a reason.', hr: 'Izaberi razlog.' },
    'mreza.prijava.errNapomena': { en: 'The note can be at most 300 characters.', hr: 'Napomena smije imati najviše 300 znakova.' },
    'mreza.prijava.errVlastita': { en: 'You cannot report your own material. You can withdraw it instead.', hr: 'Svoj materijal ne možeš prijaviti. Možeš ga povući.' },
    'mreza.prijava.errLimit': { en: 'You have reached 20 reports in 24 hours. Try again tomorrow.', hr: 'Dosegnuo si 20 prijava u 24 sata. Pokušaj sutra.' },
    'mreza.prijava.errPrijava': { en: 'Sign in to report this material.', hr: 'Prijavi se u aplikaciju da bi prijavio materijal.' },
    'mreza.prijava.profil.button': { en: 'Report name or description', hr: 'Prijavi ime ili opis' },
    'mreza.prijava.profil.title': { en: 'Report name or description', hr: 'Prijavi ime ili opis' },
    'mreza.prijava.profil.errVlastita': { en: 'You can change your own name and description on your profile.', hr: 'Svoje ime i opis promijeni na svom profilu.' },
    'mreza.prijava.profil.errNema': { en: 'This profile no longer has a public name or description.', hr: 'Ovaj profil više nema javno ime ni opis.' },
    'mreza.prijava.errOpce': { en: 'The report was not sent. Try again.', hr: 'Prijava nije poslana. Pokušaj ponovno.' },
    'mreza.admin.withdrawn': { en: 'The author withdrew it', hr: 'Autor ju je povukao' },
    'mreza.admin.confirmRemoveWithdrawn': { en: 'Remove the withdrawn post “{t}”? Its material can then no longer be published, and the author will see your explanation.', hr: 'Ukloniti povučenu objavu „{t}"? Njezin se materijal tada više neće moći objaviti, a autor će vidjeti tvoje obrazloženje.' },
    'mreza.ukloni.gumb': { en: 'Remove post', hr: 'Ukloni objavu' },
    'mreza.ukloni.potvrda': { en: 'Remove “{t}” from the community? Its material can then no longer be published, and the author will see your explanation.', hr: 'Ukloniti „{t}" iz zajednice? Njezin se materijal tada više neće moći objaviti, a autor će vidjeti tvoje obrazloženje.' },
    'mreza.ukloni.gotovo': { en: 'The post was removed.', hr: 'Objava je uklonjena.' },
    'mreza.admin.title': { en: 'Reports', hr: 'Prijave' },
    'mreza.admin.loading': { en: 'Loading…', hr: 'Učitavanje…' },
    'mreza.admin.empty': { en: 'No open reports.', hr: 'Nema otvorenih prijava.' },
    'mreza.admin.loadFail': { en: 'Could not load the reports.', hr: 'Prijave se nisu učitale.' },
    'mreza.admin.retry': { en: 'Try again', hr: 'Pokušaj ponovno' },
    'mreza.admin.meta': { en: '{predmet} · author: {autor} · reports: {n} · first: {d}', hr: '{predmet} · autor: {autor} · prijava: {n} · prva: {d}' },
    'mreza.admin.noName': { en: 'no nickname', hr: 'bez nadimka' },
    'mreza.admin.reasons': { en: 'Reasons: {r}', hr: 'Razlozi: {r}' },
    'mreza.admin.open': { en: 'Open the post', hr: 'Otvori objavu' },
    'mreza.admin.reason': { en: 'Explanation (the author sees it when removed)', hr: 'Obrazloženje (autor ga vidi kod uklanjanja)' },
    'mreza.admin.remove': { en: 'Remove', hr: 'Ukloni' },
    'mreza.admin.keep': { en: 'Keep', hr: 'Ostavi' },
    'mreza.admin.ban': { en: 'Ban from publishing', hr: 'Zabrani objavljivanje' },
    'mreza.admin.banByName': { en: 'Publishing ban by username', hr: 'Zabrana objavljivanja po nadimku' },
    'mreza.admin.banHandle': { en: 'Username', hr: 'Nadimak' },
    'mreza.admin.banDays': { en: 'Days (1–365, 0 = lift the ban)', hr: 'Dana (1–365, 0 = ukidanje)' },
    'mreza.admin.banReason': { en: 'Reason for the ban', hr: 'Razlog zabrane' },
    'mreza.admin.banApply': { en: 'Apply', hr: 'Primijeni' },
    'mreza.admin.confirmRemove': { en: 'Remove “{t}” from the community? The author will see your explanation.', hr: 'Ukloniti „{t}" iz zajednice? Autor će vidjeti tvoje obrazloženje.' },
    'mreza.admin.confirmKeep': { en: 'Keep “{t}” and close its reports?', hr: 'Ostaviti „{t}" i zatvoriti prijave?' },
    'mreza.admin.confirmBan': { en: 'Ban {a} from publishing for {n} days?', hr: 'Zabraniti korisniku {a} objavljivanje na {n} dana?' },
    'mreza.admin.confirmUnban': { en: 'Lift the publishing ban for {a}?', hr: 'Ukinuti zabranu objavljivanja korisniku {a}?' },
    'mreza.admin.removed': { en: 'Removed. Reports closed: {n}', hr: 'Uklonjeno. Zatvoreno prijava: {n}' },
    'mreza.admin.kept': { en: 'Kept. Reports closed: {n}', hr: 'Ostavljeno. Zatvoreno prijava: {n}' },
    'mreza.admin.banned': { en: 'Publishing ban saved.', hr: 'Zabrana je spremljena.' },
    'mreza.admin.unbanned': { en: 'Publishing ban lifted.', hr: 'Zabrana je ukinuta.' },
    'mreza.admin.errZabranjeno': { en: 'Only an administrator can do this.', hr: 'Ovo može samo administrator.' },
    'mreza.admin.errRazlog': { en: 'The explanation must have 10 to 500 characters.', hr: 'Obrazloženje mora imati od 10 do 500 znakova.' },
    'mreza.admin.errDani': { en: 'Days must be a whole number from 0 to 365.', hr: 'Broj dana mora biti cijeli broj od 0 do 365.' },
    'mreza.admin.errNadimakPrazan': { en: 'Enter a username.', hr: 'Upiši nadimak.' },
    'mreza.admin.errNeispravno': { en: 'The request is not valid.', hr: 'Zahtjev nije ispravan.' },
    'mreza.admin.errObjava': { en: 'This post no longer exists.', hr: 'Ova objava više ne postoji.' },
    'mreza.admin.errKorisnik': { en: 'There is no user with that nickname.', hr: 'Nema korisnika s tim nadimkom.' },
    'mreza.admin.errOpce': { en: 'The action did not succeed. Try again.', hr: 'Radnja nije uspjela. Pokušaj ponovno.' },
    'mreza.admin.sw.title': { en: 'Network switch', hr: 'Prekidač mreže' },
    'mreza.admin.sw.label': { en: 'State', hr: 'Stanje' },
    'mreza.admin.sw.on': { en: 'On', hr: 'Radi' },
    'mreza.admin.sw.read': { en: 'Read only', hr: 'Samo čitanje' },
    'mreza.admin.sw.closed': { en: 'Closed', hr: 'Zatvoreno' },
    'mreza.admin.sw.confirm': { en: 'Switch the network for everyone to “{s}”?', hr: 'Prebaciti mrežu za sve na „{s}"?' },
    'mreza.admin.sw.saved': { en: 'Network state saved.', hr: 'Stanje mreže je spremljeno.' },
    'mreza.sort.label': { en: 'Sort', hr: 'Poredak' },
    'mreza.sort.new': { en: 'Newest', hr: 'Najnovije' },
    'mreza.sort.best': { en: 'Best', hr: 'Najbolje' },
    'mreza.search.label': { en: 'Search this community', hr: 'Pretraži zajednicu' },
    'mreza.search.go': { en: 'Search', hr: 'Traži' },
    'mreza.search.clear': { en: 'Clear', hr: 'Očisti' },
    'mreza.search.none': { en: 'Nothing found for “{q}”.', hr: 'Nema rezultata za „{q}".' },
    'mreza.useful': { en: 'Useful', hr: 'Korisno' },
    'mreza.korisno.gost': { en: 'Sign in to mark it useful or save it', hr: 'Prijavi se za „Korisno" i spremanje' },
    'mreza.korisno.pricekaj': { en: 'Wait a moment and try again.', hr: 'Pričekaj malo pa pokušaj ponovno.' },
    'mreza.spremi.gumb': { en: 'Save to my shelf', hr: 'Spremi na policu' },
    'mreza.spremi.izbor': { en: 'Choose a folder', hr: 'Izaberi policu' },
    'mreza.spremi.novaPolica': { en: 'New folder…', hr: 'Nova polica…' },
    'mreza.spremi.potvrdi': { en: 'Save', hr: 'Spremi' },
    'mreza.spremi.spremam': { en: 'Saving…', hr: 'Spremam…' },
    'mreza.spremi.napomena': { en: 'Your copy is private; the author stays credited while the post is public.', hr: 'Kopija je privatna, autor ostaje naveden dok je objava javna.' },
    'mreza.spremi.uspjeh': { en: 'Saved to your shelf.', hr: 'Spremljeno na policu.' },
    'mreza.spremi.vec': { en: 'Already on your shelf.', hr: 'Već je na tvojoj polici.' },
    'mreza.spremi.otvori': { en: 'Open', hr: 'Otvori' },
    'mreza.spremi.naPolici': { en: 'On your shelf · Open', hr: 'Na tvojoj polici · Otvori' },
    'mreza.spremi.errLimit': { en: 'You have reached 20 saves in 24 hours. Try again tomorrow.', hr: 'Dosegnuo si 20 spremanja u 24 sata. Pokušaj sutra.' },
    'mreza.spremi.errPromijenjena': { en: 'The author has published a new version. Reload the post and try again.', hr: 'Autor je objavio novu verziju. Ponovno učitaj objavu pa pokušaj.' },
    'mreza.spremi.errKvota': { en: 'You have reached the limit of folders and materials. Delete some you no longer need.', hr: 'Dosegnuta je granica polica i materijala. Obriši nešto što ti više ne treba.' },
    'mreza.spremi.ponovno': { en: 'Reload post', hr: 'Ponovno učitaj objavu' },
    'mreza.izvor.oznaka': { en: 'From the community', hr: 'Iz zajednice' },
    'mreza.profil.title': { en: 'Profile', hr: 'Profil' },
    'mreza.profil.private': { en: 'This profile is private', hr: 'Ovaj profil je privatan' },
    'mreza.profil.none': { en: 'This profile does not exist', hr: 'Ovaj profil ne postoji' },
    'mreza.profil.totals': { en: 'Posts: {n} · Useful: {k}', hr: 'Objave: {n} · Korisno: {k}' },
    'mreza.profil.empty': { en: 'No posts yet.', hr: 'Još nema objava.' },
    'mreza.profil.visPublic': { en: 'Your profile is public.', hr: 'Tvoj profil je javan.' },
    'mreza.profil.visPrivate': { en: 'Your profile is private: others only see that it is private.', hr: 'Tvoj profil je privatan: drugi vide samo da je privatan.' },
    'mreza.profil.visChange': { en: 'Change visibility', hr: 'Promijeni vidljivost' },
    'mreza.vis.title': { en: 'Public profile', hr: 'Javni profil' },
    'mreza.vis.desc': { en: 'A public profile shows your name, description and posts in one place; a private one shows none of that (posts stay public in communities under your username).', hr: 'Javni profil na jednom mjestu pokazuje tvoje ime, opis i objave; privatni ne pokazuje ništa od toga (objave u zajednicama i dalje su javne pod tvojim nadimkom).' },
    'mreza.vis.public': { en: 'Public', hr: 'Javan' },
    'mreza.vis.private': { en: 'Private', hr: 'Privatan' },
    'mreza.vis.view': { en: 'View your public profile', hr: 'Pogledaj svoj javni profil' },
    'mreza.vis.noHandle': { en: 'To get a profile address, first choose a username in “Edit profile”.', hr: 'Za adresu profila prvo odaberi nadimak u „Uredi profil".' },
    'mreza.vis.error': { en: 'The setting was not saved. Try again.', hr: 'Postavka nije spremljena. Pokušaj ponovno.' },
    'mreza.admin.profil.title': { en: 'Reported names and descriptions', hr: 'Prijavljena imena i opisi' },
    'mreza.admin.profil.loadFail': { en: 'Could not load the reported profiles.', hr: 'Prijavljeni profili se nisu učitali.' },
    'mreza.admin.profil.meta': { en: 'reports: {n} · first: {d}', hr: 'prijava: {n} · prva: {d}' },
    'mreza.admin.profil.reported': { en: 'Reported', hr: 'Prijavljeno' },
    'mreza.admin.profil.now': { en: 'On the profile now', hr: 'Sada na profilu' },
    'mreza.admin.profil.name': { en: 'Name: {x}', hr: 'Ime: {x}' },
    'mreza.admin.profil.bio': { en: 'Description: {x}', hr: 'Opis: {x}' },
    'mreza.admin.profil.none': { en: '(empty)', hr: '(prazno)' },
    'mreza.admin.profil.open': { en: 'Open the profile', hr: 'Otvori profil' },
    'mreza.admin.profil.gone': { en: 'The profile is not public right now.', hr: 'Profil trenutačno nije javan.' },
    'mreza.admin.profil.confirmRemove': { en: 'Remove the name and description of {a}? They cannot enter new ones for 30 days and will see your explanation.', hr: 'Ukloniti ime i opis korisnika {a}? Nove ne može upisati 30 dana i vidjet će tvoje obrazloženje.' },
    'mreza.admin.profil.confirmKeep': { en: 'Keep the name and description of {a} and close the reports?', hr: 'Ostaviti ime i opis korisnika {a} i zatvoriti prijave?' },
    'mreza.admin.profil.errGone': { en: 'This report is no longer open.', hr: 'Ova prijava više nije otvorena.' },
    'mreza.admin.profil.errChanged': { en: 'The name or bio has changed in the meantime. Check it again.', hr: 'Ime ili opis su se u međuvremenu promijenili. Pregledaj ponovno.' },
    'mreza.admin.tekst.title': { en: 'Reported text', hr: 'Prijavljeni tekst' },
    'mreza.admin.tekst.empty': { en: 'No reported text.', hr: 'Nema prijavljenog teksta.' },
    'mreza.admin.tekst.loadFail': { en: 'Could not load the reported text.', hr: 'Prijavljeni tekst se nije učitao.' },
    'mreza.admin.tekst.thread': { en: 'Discussion', hr: 'Rasprava' },
    'mreza.admin.tekst.comment': { en: 'Comment', hr: 'Komentar' },
    'mreza.admin.tekst.meta': { en: '{v} · {predmet} · author: {autor} · reports: {n} · first: {d}', hr: '{v} · {predmet} · autor: {autor} · prijava: {n} · prva: {d}' },
    'mreza.admin.tekst.noTitle': { en: '(no title)', hr: '(bez naslova)' },
    'mreza.admin.tekst.noText': { en: '(no text, title only)', hr: '(bez teksta, samo naslov)' },
    'mreza.admin.tekst.withdrawn': { en: 'The author withdrew the text', hr: 'Autor je povukao tekst' },
    'mreza.admin.tekst.open': { en: 'Open', hr: 'Otvori' },
    'mreza.admin.tekst.confirmRemove': { en: 'Remove the reported text ({v})? The author will see your explanation.', hr: 'Ukloniti prijavljeni tekst ({v})? Autor će vidjeti tvoje obrazloženje.' },
    'mreza.admin.tekst.confirmRemoveWithdrawn': { en: 'The author already withdrew this text ({v}). Remove it anyway? The author will see your explanation.', hr: 'Autor je ovaj tekst već povukao ({v}). Svejedno ukloniti? Autor će vidjeti tvoje obrazloženje.' },
    'mreza.admin.tekst.confirmKeep': { en: 'Keep the text ({v}) and close its reports?', hr: 'Ostaviti tekst ({v}) i zatvoriti prijave?' },
    'mreza.admin.tekst.gone': { en: 'The page with this text is no longer public.', hr: 'Stranica s ovim tekstom više nije javna.' },
    'mreza.admin.tekst.errGone': { en: 'This text no longer exists.', hr: 'Ovaj tekst više ne postoji.' },
    'mreza.komentari.title': { en: 'Comments', hr: 'Komentari' },
    'mreza.komentari.answers': { en: 'Answers', hr: 'Odgovori' },
    'mreza.komentari.empty': { en: 'No comments yet.', hr: 'Još nema komentara.' },
    'mreza.komentari.label': { en: 'Your comment', hr: 'Tvoj komentar' },
    'mreza.komentari.reply': { en: 'Reply', hr: 'Odgovori' },
    'mreza.komentari.replyLabel': { en: 'Your reply', hr: 'Tvoj odgovor' },
    'mreza.komentari.withdrawn': { en: 'Comment withdrawn', hr: 'Komentar je povučen' },
    'mreza.komentari.removed': { en: 'Comment removed', hr: 'Komentar je uklonjen' },
    'mreza.komentari.confirmTitle': { en: 'Withdraw this comment?', hr: 'Povući komentar?' },
    'mreza.komentari.confirmMsg': { en: 'The text is deleted. Replies stay.', hr: 'Tekst se briše. Odgovori ostaju.' },
    'mreza.komentari.accept': { en: 'Accept answer', hr: 'Prihvati odgovor' },
    'mreza.komentari.unaccept': { en: 'Undo', hr: 'Poništi' },
    'mreza.komentari.accepted': { en: 'Accepted answer', hr: 'Prihvaćen odgovor' },
    'mreza.komentari.author': { en: 'Author', hr: 'Autor' },
    'mreza.komentari.signIn': { en: 'Sign in to write.', hr: 'Prijavi se da bi pisao.' },
    'mreza.komentari.nickname': { en: 'Set a username before writing.', hr: 'Prije pisanja postavi nadimak.' },
    'mreza.komentari.errTekst': { en: 'Write 1 to 1500 characters.', hr: 'Upiši od 1 do 1500 znakova.' },
    'mreza.komentari.errZnakovi': { en: 'The text has characters that are not allowed.', hr: 'Tekst sadrži nedopuštene znakove.' },
    'mreza.komentari.errLimit': { en: 'Comment limit for 24 hours reached.', hr: 'Dosegnut je broj komentara u 24 sata.' },
    'mreza.komentari.errPuno': { en: 'No more comments fit here.', hr: 'Ovdje više ne stane komentara.' },
    'mreza.komentari.errRazina': { en: 'You cannot reply to a reply.', hr: 'Na odgovor se ne može odgovoriti.' },
    'mreza.komentari.errRoditelj': { en: 'That comment is gone.', hr: 'Komentara na koji odgovaraš više nema.' },
    'mreza.komentari.errNema': { en: 'This comment no longer exists.', hr: 'Ovog komentara više nema.' },
    'mreza.komentari.errNedostupno': { en: 'This text is no longer available.', hr: 'Ovaj tekst više nije dostupan.' },
    'mreza.komentari.errVlastita': { en: 'Withdraw your own text instead.', hr: 'Svoj tekst povuci, ne prijavljuj.' },
    'mreza.komentari.errPrijava': { en: 'Sign in to report.', hr: 'Prijavi se da bi prijavio.' },
    'mreza.komentari.reportComment': { en: 'Report comment', hr: 'Prijavi komentar' },
    'mreza.komentari.reportThread': { en: 'Report topic', hr: 'Prijavi raspravu' },
    'mreza.komentari.reported': { en: 'You have already reported this.', hr: 'Ovo si već prijavio.' },
    'mreza.rasprava.tab': { en: 'Discussion', hr: 'Rasprava' },
    'mreza.rasprava.materials': { en: 'Materials', hr: 'Materijali' },
    'mreza.rasprava.thread': { en: 'Topic', hr: 'Tema' },
    'mreza.rasprava.all': { en: 'All', hr: 'Sve' },
    'mreza.rasprava.questions': { en: 'Questions', hr: 'Pitanja' },
    'mreza.rasprava.tips': { en: 'Tips', hr: 'Savjeti' },
    'mreza.rasprava.deadlines': { en: 'Deadlines', hr: 'Rokovi' },
    'mreza.rasprava.unanswered': { en: 'Unanswered', hr: 'Bez odgovora' },
    'mreza.rasprava.question': { en: 'Question', hr: 'Pitanje' },
    'mreza.rasprava.tip': { en: 'Tip', hr: 'Savjet' },
    'mreza.rasprava.deadline': { en: 'Deadline', hr: 'Rok' },
    'mreza.rasprava.replies': { en: 'Answers: {n}', hr: 'Odgovora: {n}' },
    'mreza.rasprava.solved': { en: 'Solved', hr: 'Riješeno' },
    'mreza.rasprava.due': { en: 'Due {d}', hr: 'Rok: {d}' },
    'pitaj.gumb': { en: 'Ask about this', hr: 'Pitaj o ovome' },
    'pitaj.izvor': { en: 'From the lesson “{l}” · {n}', hr: 'Iz lekcije „{l}“ · {n}' },
    'pitaj.kratki': { en: 'Question about: {x}', hr: 'Pitanje o: {x}' },
    'mreza.rezultat.vrsta': { en: 'Game result', hr: 'Rezultat igre' },
    'mreza.rezultat.vise': { en: 'Game results', hr: 'Rezultati igre' },
    'mreza.rezultat.tocnih': { en: 'Correct: {n} of {m} · daily challenge, {d}', hr: 'Točnih: {n} od {m} · dnevni izazov, {d}' },
    'mreza.rezultat.objavi': { en: 'Post to the community', hr: 'Objavi u zajednici' },
    'mreza.rezultat.komentar': { en: 'Comment (optional)', hr: 'Komentar (neobavezno)' },
    'mreza.rezultat.opis': { en: 'Everyone can see your username, your km and your correct answers.', hr: 'Svi vide tvoj nadimak, kilometre i broj točnih.' },
    'mreza.rezultat.gotovo': { en: 'Your result is in the community.', hr: 'Rezultat je u zajednici.' },
    'mreza.rezultat.pogledaj': { en: 'View post', hr: 'Pogledaj objavu' },
    'mreza.rezultat.igraj': { en: 'Play this subject', hr: 'Igraj ovaj predmet' },
    'mreza.rezultat.errStar': { en: 'Only today’s and yesterday’s challenge can be posted.', hr: 'Objaviti se mogu samo današnji i jučerašnji izazov.' },
    'mreza.rezultat.errPrijavljen': { en: 'Your earlier post of this result was reported. You can post it again after the review.', hr: 'Ranija objava ovog rezultata je prijavljena. Možeš je ponovno objaviti nakon pregleda.' },
    'mreza.rezultat.errNema': { en: 'This game cannot be posted.', hr: 'Ova se igra ne može objaviti.' },
    'mreza.rasprava.new': { en: 'New topic', hr: 'Nova rasprava' },
    'mreza.rasprava.kind': { en: 'Type', hr: 'Vrsta' },
    'mreza.rasprava.title': { en: 'Title', hr: 'Naslov' },
    'mreza.rasprava.text': { en: 'Text (optional)', hr: 'Tekst (neobavezno)' },
    'mreza.rasprava.date': { en: 'Deadline date', hr: 'Datum roka' },
    'mreza.rasprava.emptyTitle': { en: 'No topics yet', hr: 'Još nema rasprava' },
    'mreza.rasprava.emptySub': { en: 'Ask the first question.', hr: 'Postavi prvo pitanje.' },
    'mreza.rasprava.emptyFilter': { en: 'Nothing matches this filter', hr: 'Ništa ne odgovara filtru' },
    'mreza.rasprava.withdraw': { en: 'Withdraw topic', hr: 'Povuci raspravu' },
    'mreza.rasprava.withdrawTitle': { en: 'Withdraw this topic?', hr: 'Povući raspravu?' },
    'mreza.rasprava.withdrawMsg': { en: 'Its title and text are deleted.', hr: 'Naslov i tekst se brišu.' },
    'mreza.rasprava.withdrawn': { en: 'You withdrew this topic.', hr: 'Povukao si ovu raspravu.' },
    'mreza.rasprava.removed': { en: 'This topic was removed.', hr: 'Ova rasprava je uklonjena.' },
    'mreza.rasprava.errNema': { en: 'This topic is not available.', hr: 'Ova rasprava nije dostupna.' },
    'mreza.rasprava.errLimit': { en: 'Topic limit for 24 hours reached.', hr: 'Dosegnut je broj rasprava u 24 sata.' },
    'mreza.rasprava.errNaslov': { en: 'Title: 5 to 150 characters, one line, with a letter or digit.', hr: 'Naslov: 5 do 150 znakova, jedan redak, sa slovom ili brojkom.' },
    'mreza.rasprava.errTekst': { en: 'Text: up to 2000 characters.', hr: 'Tekst: do 2000 znakova.' },
    'mreza.rasprava.errRok': { en: 'Choose a date within two years.', hr: 'Odaberi datum unutar dvije godine.' },
    'mreza.rasprava.errVrsta': { en: 'Only questions have accepted answers.', hr: 'Odgovor se prihvaća samo na pitanju.' },
    'mreza.rasprava.mine': { en: 'My topics', hr: 'Moje rasprave' },
    'mreza.rasprava.mineEmpty': { en: 'You have no topics yet.', hr: 'Još nemaš rasprava.' },
    'mreza.rasprava.stateRemoved': { en: 'Removed', hr: 'Uklonjena' },
    'mreza.rasprava.stateWithdrawn': { en: 'Withdrawn', hr: 'Povučena' },
    'mreza.rasprava.noTitle': { en: '(withdrawn topic)', hr: '(povučena rasprava)' },
    'mreza.rasprava.mineAll': { en: 'Mine', hr: 'Moje' },
    'mreza.rasprava.myComments': { en: 'My comments', hr: 'Moji komentari' },
    'mreza.rasprava.commentHidden': { en: 'What you commented on no longer exists, so others cannot see this comment.', hr: 'Onoga ispod čega si pisao više nema, pa drugi ovaj komentar ne vide.' },
    'mreza.rasprava.commentWithdrawn': { en: 'Comment withdrawn.', hr: 'Komentar je povučen.' },
    'mreza.rasprava.removedComments': { en: 'Removed comments', hr: 'Uklonjeni komentari' },
    'mreza.rasprava.gone': { en: 'The discussion is no longer available.', hr: 'Rasprava više nije dostupna.' },
    'mreza.title': { en: 'Community', hr: 'Zajednica' },
    'mreza.kicker': { en: 'Subject community', hr: 'Zajednica predmeta' },
    'mreza.loading': { en: 'Loading…', hr: 'Učitavanje…' },
    'mreza.emptyTitle': { en: 'No published materials yet', hr: 'Još nema objavljenih materijala' },
    'mreza.emptySub': { en: 'Meanwhile, build your own in My materials.', hr: 'U međuvremenu napravi svoj u „Moji materijali".' },
    'mreza.more': { en: 'Load more', hr: 'Učitaj još' },
    'mreza.errLoad': { en: 'Could not load this. Check your connection and try again.', hr: 'Učitavanje nije uspjelo. Provjeri vezu i pokušaj ponovno.' },
    'mreza.errLimit': { en: 'Too many requests right now. Wait a minute and try again.', hr: 'Previše zahtjeva u kratkom vremenu. Pričekaj minutu pa pokušaj ponovno.' },
    'mreza.errPauza': { en: 'Posting is turned off for now. Try again later.', hr: 'Objavljivanje je privremeno isključeno. Pokušaj kasnije.' },
    'mreza.closed': { en: 'Communities are closed for now', hr: 'Zajednice su privremeno zatvorene' },
    'mreza.closedSub': { en: 'Subjects, the game and your materials work as usual.', hr: 'Gradivo, igra i tvoji materijali rade kao i inače.' },
    'mreza.retry': { en: 'Try again', hr: 'Pokušaj ponovno' },
    'mreza.back': { en: 'Back', hr: 'Natrag' },
    'mreza.noSubject': { en: 'This subject has no community.', hr: 'Ovaj predmet nema zajednicu.' },
    'mreza.noPost': { en: 'This material is not available.', hr: 'Ovaj materijal nije dostupan.' },
    'mreza.withdrawn': { en: 'You withdrew this material.', hr: 'Povukao si ovaj materijal.' },
    'mreza.videoNema': { en: 'Video is not available in community posts.', hr: 'Video nije dostupan u objavama zajednice.' },
    'mreza.removed': { en: 'This material was removed.', hr: 'Ovaj materijal je uklonjen.' },
    'mreza.reason': { en: 'Reason: {r}', hr: 'Razlog: {r}' },
    'mreza.cards': { en: 'Cards: {n}', hr: 'Kartice: {n}' },
    'mreza.questions': { en: 'Questions: {n}', hr: 'Pitanja: {n}' },
    'mreza.fills': { en: 'Fill-ins: {n}', hr: 'Dopune: {n}' },
    // Jedinica ispod broja na pločici načina učenja (`plocicaNacina`): „84 kartice", „5 lekcija".
    'mreza.kol.learn.one': { en: 'lesson', hr: 'lekcija' },
    'mreza.kol.learn.few': { en: 'lessons', hr: 'lekcije' },
    'mreza.kol.learn.other': { en: 'lessons', hr: 'lekcija' },
    'mreza.kol.flashcards.one': { en: 'card', hr: 'kartica' },
    'mreza.kol.flashcards.few': { en: 'cards', hr: 'kartice' },
    'mreza.kol.flashcards.other': { en: 'cards', hr: 'kartica' },
    'mreza.kol.quiz.one': { en: 'question', hr: 'pitanje' },
    'mreza.kol.quiz.few': { en: 'questions', hr: 'pitanja' },
    'mreza.kol.quiz.other': { en: 'questions', hr: 'pitanja' },
    'mreza.kol.fill.one': { en: 'fill-in', hr: 'dopuna' },
    'mreza.kol.fill.few': { en: 'fill-ins', hr: 'dopune' },
    'mreza.kol.fill.other': { en: 'fill-ins', hr: 'dopuna' },
    'mreza.published': { en: 'Published {d}', hr: 'Objavljeno {d}' },
    'mreza.updated': { en: 'Updated {d}', hr: 'Ažurirano {d}' },
    'mreza.post': { en: 'Material', hr: 'Materijal' },
    'mreza.mine': { en: 'Your post', hr: 'Tvoja objava' },
    'mreza.objavi.uklonjenaStavka': { en: 'Post removed by an administrator', hr: 'Objavu je uklonio administrator' },
    'mreza.objavi.brisanjeNeprovjereno': { en: 'We could not check whether this has a public post. If it does, the post stays public.', hr: 'Nismo mogli provjeriti ima li materijal javnu objavu. Ako je ima, ona ostaje javna.' },
    'mreza.objavi.akcija': { en: 'Publish to community', hr: 'Objavi u zajednicu' },
    'mreza.objavi.novaVerzija': { en: 'Publish new version', hr: 'Objavi novu verziju' },
    'mreza.objavi.objavi': { en: 'Publish', hr: 'Objavi' },
    'mreza.objavi.odustani': { en: 'Cancel', hr: 'Odustani' },
    'mreza.objavi.zatvori': { en: 'Close', hr: 'Zatvori' },
    'mreza.objavi.predmet': { en: 'Subject', hr: 'Predmet' },
    'mreza.objavi.trazi': { en: 'Search subjects…', hr: 'Pretraži predmete…' },
    'mreza.objavi.odaberi': { en: 'Choose a subject', hr: 'Odaberi predmet' },
    'mreza.objavi.nemaPogodaka': { en: 'No subject matches', hr: 'Nema takvog predmeta' },
    'mreza.objavi.odaberiPrvo': { en: 'Choose a subject first.', hr: 'Prvo odaberi predmet.' },
    'mreza.objavi.opis': { en: 'Description (optional)', hr: 'Opis (neobavezno)' },
    'mreza.objavi.javno': { en: 'The post is public: anyone can see it, under your username. A copy of the material as it is now gets published. Publish only material you are allowed to share.', hr: 'Objava je javna: vide je svi, pod tvojim nadimkom. Objavljuje se kopija materijala kakav je sada. Objavi samo gradivo koje smiješ dijeliti.' },
    'mreza.objavi.pravila': { en: 'Community rules', hr: 'Pravila zajednice' },
    'mreza.objavi.pravilaVeza': { en: 'community rules', hr: 'pravila zajednice' },
    'mreza.objavi.potvrda': { en: 'This is my material, or I have the right to publish it; I have read the', hr: 'Ovo je moj materijal ili imam pravo objaviti ga; pročitao/la sam' },
    'mreza.objavi.pregled': { en: 'What becomes public', hr: 'Što postaje javno' },
    'mreza.objavi.pregledUcitavam': { en: 'Loading the preview…', hr: 'Učitavam pregled…' },
    'mreza.objavi.pregledPao': { en: 'The preview could not be loaded. Close this and try again.', hr: 'Pregled se nije učitao. Zatvori pa pokušaj ponovno.' },
    'mreza.objavi.pregledNaslov': { en: 'Title: {t}', hr: 'Naslov: {t}' },
    'mreza.objavi.pregledNadimak': { en: 'Published under the username: {a}', hr: 'Izlazi pod nadimkom: {a}' },
    'mreza.objavi.pregledBrojke': { en: 'Lessons: {l} · Cards: {k} · Questions: {p} · Fill-ins: {d} · Images: {s}', hr: 'Lekcija: {l} · Kartica: {k} · Pitanja: {p} · Dopuna: {d} · Slika: {s}' },
    'mreza.objavi.pregledVeze': { en: 'The material contains links or a video from another site. In the public post links appear as plain text.', hr: 'Materijal sadrži poveznice ili video s druge stranice. U javnoj objavi poveznice se crtaju kao običan tekst.' },
    'mreza.objavi.pregledVideo': { en: 'The video will not be shown in the public post: readers see a short notice instead.', hr: 'Video se u javnoj objavi neće prikazati: čitatelji umjesto njega vide kratku obavijest.' },
    'mreza.objavi.nacrt': { en: 'You have unsaved changes. Save them with “Publish” first (or discard them), then publish to the community.', hr: 'Imaš nespremljene izmjene. Prvo ih spremi gumbom „Objavi" (ili ih odbaci), pa objavi u zajednicu.' },
    'mreza.objavi.saljem': { en: 'Publishing…', hr: 'Objavljujem…' },
    'mreza.objavi.uspjeh': { en: 'Published.', hr: 'Objavljeno.' },
    'mreza.objavi.uspjehVerzija': { en: 'New version published.', hr: 'Nova verzija je objavljena.' },
    'mreza.objavi.postaviNadimak': { en: 'Set a username', hr: 'Postavi nadimak' },
    'mreza.objavi.povuci': { en: 'Withdraw post', hr: 'Povuci objavu' },
    'mreza.objavi.povuciNaslov': { en: 'Withdraw this post?', hr: 'Povući objavu?' },
    'mreza.objavi.povuciPoruka': { en: 'It disappears from the community and its published content is deleted. Your material stays in My materials.', hr: 'Objava nestaje iz zajednice, a objavljeni sadržaj se briše. Tvoj materijal ostaje u „Moji materijali".' },
    'mreza.objavi.povuceno': { en: 'Post withdrawn.', hr: 'Objava je povučena.' },
    'mreza.objavi.brisanjeNaslov': { en: 'This is published', hr: 'Ovo je objavljeno' },
    'mreza.objavi.brisanjeJedna': { en: 'Deleting does not withdraw the post: it stays public until you withdraw it.', hr: 'Brisanje ne povlači objavu: ostaje javna dok je ne povučeš.' },
    'mreza.objavi.brisanjeVise': { en: 'Materials with a public post here: {n}. Deleting does not withdraw them: they stay public until you withdraw them.', hr: 'Materijala s javnom objavom ovdje: {n}. Brisanje ih ne povlači: ostaju javni dok ih ne povučeš.' },
    'mreza.objavi.samoObrisi': { en: 'Delete only', hr: 'Samo obriši' },
    'mreza.objavi.povuciObrisi': { en: 'Withdraw post and delete', hr: 'Povuci objavu i obriši' },
    'mreza.objavi.povuciObrisiVise': { en: 'Withdraw posts and delete', hr: 'Povuci objave i obriši' },
    'mreza.objavi.errNadimak': { en: 'Set a username first. Posts are published under it.', hr: 'Prvo postavi nadimak. Objave izlaze pod njim.' },
    'mreza.objavi.errZabrana': { en: 'Publishing is temporarily disabled for your account.', hr: 'Objavljivanje ti je privremeno onemogućeno.' },
    'mreza.objavi.errPredmet': { en: 'This subject has no community yet. Choose another one.', hr: 'Ovaj predmet još nema zajednicu. Odaberi drugi.' },
    'mreza.objavi.errUklonjena': { en: 'An administrator removed the post of this material, so it cannot be published again.', hr: 'Objavu ovog materijala uklonio je administrator, pa se ne može ponovno objaviti.' },
    'mreza.objavi.errPrazna': { en: 'The material is empty. Add cards, questions or text first.', hr: 'Materijal je prazan. Prvo dodaj kartice, pitanja ili tekst.' },
    'mreza.objavi.errPrevelika': { en: 'The material is too large to publish (1 MB at most).', hr: 'Materijal je prevelik za objavu (najviše 1 MB).' },
    'mreza.objavi.errOpis': { en: 'The description can have 300 characters at most.', hr: 'Opis može imati najviše 300 znakova.' },
    'mreza.objavi.errSlike': { en: 'The images could not be prepared. A post can have 40 images at most; check that they all open in the material.', hr: 'Slike se nisu mogle pripremiti. Objava može imati najviše 40 slika; provjeri da se sve otvaraju u materijalu.' },
    'mreza.objavi.errPoveznice': { en: 'New accounts cannot publish material with links or a video from another site for the first 7 days.', hr: 'Novi računi prvih 7 dana ne mogu objaviti materijal s poveznicama ili videom s druge stranice.' },
    'mreza.objavi.errLimit': { en: 'You have reached the publishing limit. New posts: 5 per day (1 in the first week). A new version: one minute after the previous one.', hr: 'Dosegnuto je ograničenje objavljivanja. Nove objave: 5 dnevno (prvi tjedan 1). Nova verzija: minutu nakon prethodne.' },
    'mreza.objavi.errLimitPriprema': { en: 'You have reached the image preparation limit: 10 attempts in 24 hours. Try again later.', hr: 'Dosegnuta je granica priprema slika: 10 u 24 sata. Pokušaj ponovno kasnije.' },
    'mreza.objavi.errNijeMaterijal': { en: 'Only a material can be published, not a folder.', hr: 'Objaviti se može samo materijal, ne polica.' },
    'mreza.objavi.errKopija': { en: 'A material saved from the community can’t be published again.', hr: 'Materijal spremljen iz zajednice ne može se ponovno objaviti.' },
    'mreza.objavi.errTudje': { en: 'You can publish only your own material.', hr: 'Objaviti možeš samo vlastiti materijal.' },
    'mreza.objavi.errObrisan': { en: 'This material is in the bin.', hr: 'Ovaj materijal je obrisan.' },
    'mreza.objavi.errPrijava': { en: 'Sign in again, then retry.', hr: 'Prijavi se ponovno pa pokušaj još jednom.' },
    'mreza.objavi.errAi': { en: 'Publishing is done by you in the app, not through an AI connection.', hr: 'Objavljuješ ti u aplikaciji, ne preko AI veze.' },
    'mreza.objavi.errNema': { en: 'That post no longer exists.', hr: 'Te objave više nema.' },
    'mreza.objavi.errMreza': { en: 'No connection to the server. Check your internet and try again.', hr: 'Nema veze s poslužiteljem. Provjeri internet i pokušaj ponovno.' },
    'mreza.objavi.errOpca': { en: 'Something went wrong. Please try again.', hr: 'Nešto je pošlo po zlu. Pokušaj ponovno.' },
    'mreza.moje.title': { en: 'My posts', hr: 'Moje objave' },
    'mreza.moje.ziva': { en: 'Public', hr: 'Javna' },
    'mreza.moje.povucena': { en: 'Withdrawn', hr: 'Povučena' },
    'mreza.moje.uklonjena': { en: 'Removed by an administrator', hr: 'Uklonio administrator' },
    'mreza.moje.otvori': { en: 'Open', hr: 'Otvori' },
    'mreza.moje.povuci': { en: 'Withdraw', hr: 'Povuci' },
    // 2/6
    'mreza.pick': { en: 'Choose a subject', hr: 'Izaberi predmet' },
    'igra.kicker': { en: 'Game · exam questions', hr: 'Igra · ispitna pitanja' },
    'igra.title': { en: 'From Lovran to Dubrovnik', hr: 'Od Lovrana do Dubrovnika' },
    'igra.intro': { en: 'Answer exam questions and travel down the coast. The fewer people know an answer, the further it takes you. Three lives, 20 seconds per question, and the questions get harder as you head south.', hr: 'Odgovaraj na ispitna pitanja i putuj niz obalu. Što manje ljudi zna odgovor, to te dalje nosi. Tri života, 20 sekundi po pitanju, a pitanja su sve teža što si južnije.' },
    'igra.stepFaculty': { en: 'Which faculty do you study at?', hr: 'Na kojem fakultetu studiraš?' },
    'igra.stepProgram': { en: 'Which programme?', hr: 'Koji studij?' },
    'igra.stepSubject': { en: 'Choose a subject', hr: 'Izaberi predmet' },
    'igra.back': { en: 'Back', hr: 'Natrag' },
    'igra.year': { en: 'Year of study', hr: 'Godina studija' },
    'igra.yearN': { en: 'Year {n}', hr: '{n}. godina' },
    'igra.best': { en: 'best {km} km', hr: 'rekord {km} km' },
    'igra.new': { en: 'not played yet', hr: 'još nije igrano' },
    'igra.loading': { en: 'Loading the map and questions…', hr: 'Učitavam kartu i pitanja…' },
    'igra.loadError': { en: 'Could not load the game. Please try again.', hr: 'Igra se nije učitala. Pokušaj ponovno.' },
    'igra.tooFew': { en: 'This subject has {n} questions so far. The game needs at least {min}, so it is not ready yet.', hr: 'Ovaj predmet zasad ima {n} pitanja. Igra treba barem {min}, pa još nije spremna.' },
    'igra.otherSubject': { en: 'Choose another subject', hr: 'Drugi predmet' },
    'igra.kmFrom': { en: '{km} km from {start}', hr: '{km} km od {start}' },
    'igra.nextStop': { en: '{ime} in {km} km', hr: '{ime} za {km} km' },
    'igra.pastGoal': { en: '{km} km past the finish', hr: '{km} km iza cilja' },
    'igra.lives': { en: '{n} lives left', hr: 'Preostalo života: {n}' },
    'igra.level1': { en: 'easy', hr: 'lako' },
    'igra.level2': { en: 'medium', hr: 'srednje' },
    'igra.level3': { en: 'hard', hr: 'teško' },
    'igra.level4': { en: 'hardest', hr: 'najteže' },
    'igra.qN': { en: 'Question {n}', hr: '{n}. pitanje' },
    'igra.rightKm': { en: 'Correct · +{km} km', hr: 'Točno · +{km} km' },
    'igra.wrong': { en: 'Wrong · you lose a life', hr: 'Netočno · gubiš život' },
    'igra.timeout': { en: 'Time is up · you lose a life', hr: 'Isteklo vrijeme · gubiš život' },
    'igra.speed': { en: 'Answered in {s} s · speed ×{x}', hr: 'Odgovor za {s} s · brzina ×{x}' },
    'igra.correctWas': { en: 'Correct answer: {odg}', hr: 'Točan odgovor: {odg}' },
    'igra.next': { en: 'Next question', hr: 'Sljedeće pitanje' },
    'igra.end': { en: 'End of the road', hr: 'Kraj puta' },
    'igra.inS': { en: 'in {s} s', hr: 'za {s} s' },
    'igra.noKm': { en: 'no kilometres', hr: 'bez kilometara' },
    'igra.endTitle': { en: 'end of the road', hr: 'kraj puta' },
    'igra.reached': { en: 'You reached {ime}', hr: 'Stigao si do: {ime}' },
    'igra.reachedGoal': { en: 'You made it to {ime}!', hr: 'Stigao si do cilja: {ime}!' },
    'igra.summary': { en: '{km} km in {n} questions, {tocnih} correct.', hr: '{km} km u {n} pitanja, točnih {tocnih}.' },
    'igra.newBest': { en: 'New personal best!', hr: 'Novi osobni rekord!' },
    'igra.bestWas': { en: 'Your best: {km} km.', hr: 'Tvoj rekord: {km} km.' },
    'igra.replay': { en: 'Replay the trip', hr: 'Ponovi put' },
    'igra.endFlashcards': { en: 'Review flashcards', hr: 'Ponovi kartice' },
    'igra.endQuiz': { en: 'Take the quiz', hr: 'Riješi kviz' },
    'igra.shareResult': { en: 'Share result', hr: 'Podijeli rezultat' },
    'igra.cardRoute': { en: 'From Lovran to Dubrovnik', hr: 'Od Lovrana do Dubrovnika' },
    'igra.cardReached': { en: 'I got as far as {ime}', hr: 'Stigao/la sam do: {ime}' },
    'igra.cardGoal': { en: 'I made it to {ime}!', hr: 'Stigao/la sam do cilja: {ime}!' },
    'igra.cardStats': { en: '{km} km · {tocnih}/{n} correct', hr: '{km} km · {tocnih}/{n} točnih' },
    'igra.cardFooter': { en: 'From Lovran to Dubrovnik · sokratstudy.com', hr: 'Od Lovrana do Dubrovnika · sokratstudy.com' },
    'igra.cardShareText': { en: '{km} km on the road from Lovran to Dubrovnik — I got as far as {ime}. Beat that:', hr: '{km} km na putu od Lovrana do Dubrovnika — stigao/la sam do: {ime}. Probaj bolje:' },
    'igra.cardDownload': { en: 'Download image', hr: 'Preuzmi sliku' },
    'igra.cardCopied': { en: 'Sharing is not available here. The image is ready to download and the link to the game is copied.', hr: 'Dijeljenje ovdje nije dostupno. Slika je spremna za preuzimanje, a link na igru je kopiran.' },
    'igra.cardSaved': { en: 'Sharing is not available here. The image is ready to download.', hr: 'Dijeljenje ovdje nije dostupno. Slika je spremna za preuzimanje.' },
    'igra.cardError': { en: 'The image could not be made. Try again.', hr: 'Slika se nije mogla napraviti. Pokušaj ponovno.' },
    'igra.again': { en: 'Play again', hr: 'Igraj ponovno' },
    // ŠKOLA › VJEŽBAJ (osnovna škola, bez računa). Sadržaj zadataka dolazi iz motora (hrvatski); ovdje je samo sučelje.
    'skola.title': { en: 'School', hr: 'Škola' },
    'skola.kicker': { en: 'School · practice', hr: 'Škola · vježbanje' },
    'skola.entry.k': { en: 'School · practice', hr: 'Škola · vježbanje' },
    'skola.entry.t': { en: 'Primary school', hr: 'Osnovna škola' },
    'skola.entry.d': { en: 'Practise maths for 4th grade. No account needed.', hr: 'Vježbaj matematiku za 4. razred. Račun ti ne treba.' },
    'skola.grades.one': { en: '{n} grade', hr: '{n} razred' },
    'skola.grades.other': { en: '{n} grades', hr: '{n} razreda' },
    'skola.pickGrade': { en: 'Pick your grade', hr: 'Odaberi razred' },
    'skola.pickSubject': { en: 'Pick a subject', hr: 'Odaberi predmet' },
    'skola.gradeN': { en: 'Grade {n}', hr: '{n}. razred' },
    'skola.practice': { en: 'Practise', hr: 'Vježbaj' },
    'skola.noAccount': { en: 'No account needed. Your progress stays on this device.', hr: 'Račun ti ne treba. Napredak ostaje na ovom uređaju.' },
    'skola.privacy': { en: 'Privacy for children', hr: 'Privatnost za djecu' },
    'skola.back': { en: 'Back', hr: 'Natrag' },
    'skola.today': { en: 'What shall we do today?', hr: 'Što ćemo danas?' },
    'skola.howMany': { en: 'How many tasks:', hr: 'Koliko zadataka:' },
    'skola.unitMeta': { en: '{n} tasks · about {n} minutes · Start', hr: '{n} zadataka · oko {n} minuta · Kreni' },
    'skola.fix': { en: 'Fix mistakes ({n})', hr: 'Popravi greške ({n})' },
    'skola.fixSub': { en: 'Old tasks in new clothes', hr: 'Stari zadaci u novom ruhu' },
    'skola.theory': { en: 'Theory', hr: 'Teorija' },
    'skola.theorySub': { en: 'Rules and examples for every topic', hr: 'Pravila i primjeri za svaku temu' },
    'skola.week.one': { en: 'This week: {n} round', hr: 'Ovaj tjedan: {n} runda' },
    'skola.week.few': { en: 'This week: {n} rounds', hr: 'Ovaj tjedan: {n} runde' },
    'skola.week.other': { en: 'This week: {n} rounds', hr: 'Ovaj tjedan: {n} rundi' },
    'skola.loading': { en: 'Opening…', hr: 'Otvaram…' },
    'skola.loadError': { en: 'Could not open practice. Please try again.', hr: 'Vježbanje se nije otvorilo. Pokušaj ponovno.' },
    'skola.taskOf': { en: 'Task {n} of {total}', hr: 'Zadatak {n} od {total}' },
    'skola.exit': { en: 'Leave this round', hr: 'Izađi iz runde' },
    'skola.check': { en: 'Check', hr: 'Provjeri' },
    'skola.next': { en: 'Next', hr: 'Dalje' },
    'skola.result': { en: 'Result', hr: 'Rezultat' },
    'skola.right': { en: 'Correct!', hr: 'Točno!' },
    'skola.wrong': { en: 'Not quite.', hr: 'Nije točno.' },
    'skola.correctIs': { en: 'The answer is: {x}', hr: 'Točno je: {x}' },
    'skola.explain': { en: 'Explain it to me', hr: 'Objasni mi' },
    'skola.yourAnswer': { en: 'Your answer', hr: 'Tvoj odgovor' },
    'skola.correctAnswer': { en: 'Correct answer', hr: 'Točno je' },
    'skola.pad': { en: 'Number pad', hr: 'Brojčanik' },
    'skola.pad.delete': { en: 'Delete', hr: 'Obriši' },
    'skola.column.group': { en: 'Written calculation in columns', hr: 'Pisano računanje u stupcima' },
    'skola.column.hint': { en: 'Write the result from right to left. You can write a carry in the small boxes above.', hr: 'Upiši rezultat zdesna nalijevo. Prijenos možeš upisati u mala polja iznad.' },
    'skola.column.hintSub': { en: 'Write the result from right to left. When you borrow, write the smaller digit in the small box above.', hr: 'Upiši rezultat zdesna nalijevo. Kad posuđuješ, u malo polje iznad upiši manju znamenku.' },
    'skola.column.row1': { en: 'First number: {x}', hr: 'Prvi broj: {x}' },
    'skola.column.row2': { en: 'Second number: {x}', hr: 'Drugi broj: {x}' },
    'skola.column.result': { en: '{place}, result', hr: '{place}, rezultat' },
    'skola.column.carry': { en: '{place}, carry', hr: '{place}, prijenos' },
    'skola.column.borrow': { en: '{place}, smaller digit after borrowing', hr: '{place}, manja znamenka nakon posudbe' },
    'skola.column.right': { en: 'correct', hr: 'točno' },
    'skola.column.wrong': { en: 'not correct', hr: 'netočno' },
    'skola.column.empty': { en: 'empty', hr: 'prazno' },
    'skola.column.yours': { en: 'Your calculation', hr: 'Tvoj račun' },
    'skola.column.place.0': { en: 'ones', hr: 'jedinice' },
    'skola.column.place.1': { en: 'tens', hr: 'desetice' },
    'skola.column.place.2': { en: 'hundreds', hr: 'stotice' },
    'skola.column.place.3': { en: 'thousands', hr: 'tisućice' },
    'skola.column.place.4': { en: 'ten thousands', hr: 'desettisućice' },
    'skola.column.place.5': { en: 'hundred thousands', hr: 'stotisućice' },
    'skola.column.place.6': { en: 'millions', hr: 'milijuni' },
    'skola.blankN': { en: 'Field {n}', hr: 'Polje {n}' },
    'skola.placeN': { en: 'Place {p}', hr: 'Mjesto {p}' },
    'skola.numberLine': { en: 'Number line with an arrow where the number is missing', hr: 'Brojevni pravac sa strelicom na mjestu broja koji nedostaje' },
    'skola.mistakes.zero': { en: 'All correct!', hr: 'Sve točno!' },
    'skola.mistakes.one': { en: 'One mistake. Let us look at it together.', hr: 'Jedna greška. Pogledajmo je zajedno.' },
    'skola.mistakes.few': { en: '{n} mistakes. Let us look at them together.', hr: '{n} greške. Pogledajmo ih zajedno.' },
    'skola.mistakes.other': { en: '{n} mistakes. Let us look at them together.', hr: '{n} grešaka. Pogledajmo ih zajedno.' },
    'skola.headline.great': { en: 'Bravo!', hr: 'Bravo!' },
    'skola.headline.good': { en: 'Well done!', hr: 'Dobro je!' },
    'skola.headline.again': { en: 'Let us go again!', hr: 'Idemo još jednom!' },
    'skola.scoreLine': { en: '{c} of {t}. {h}', hr: '{c} od {t}. {h}' },
    'skola.stars': { en: '{n} of 5 stars', hr: '{n} od 5 zvjezdica' },
    'skola.again': { en: 'New round', hr: 'Nova runda' },
    'skola.home': { en: 'Back to start', hr: 'Početna' },
    'skola.learned': { en: 'Learned ✓', hr: 'Naučeno ✓' },
    'skola.keepPracticing': { en: 'Keep practising', hr: 'Još vježbaj' },
    'skola.lesson.close': { en: 'Close the lesson', hr: 'Zatvori lekciju' },
    'skola.lesson.mistake': { en: 'Your mistake', hr: 'Tvoja greška' },
    'skola.lesson.reminder': { en: 'Reminder', hr: 'Podsjetnik' },
    'skola.lesson.yourTurn': { en: 'Your turn!', hr: 'Sad ti!' },
    'skola.lesson.your': { en: 'your answer', hr: 'tvoj odgovor' },
    'skola.lesson.correct': { en: 'correct answer', hr: 'točno je' },
    'skola.lesson.lookTogether': { en: 'Let us look together.', hr: 'Pogledajmo zajedno.' },
    'skola.lesson.lookTogetherText': { en: 'Compare your answer with the correct one. The next steps show the way to it.', hr: 'Usporedi svoj odgovor s točnim. U sljedećim koracima je put do točnog rješenja.' },
    'skola.lesson.done': { en: 'Done', hr: 'Gotovo' },
    'skola.lesson.similar': { en: 'Words that sound alike', hr: 'Riječi koje zvuče slično' },
    // ── ROKOVI / MOJ STUDIJ / MERLIN (js/rokovi.js) ──
    'rokovi.title': { en: 'Deadlines', hr: 'Rokovi' },
    'rokovi.nav': { en: 'Deadlines, my studies and Merlin', hr: 'Rokovi, moj studij i Merlin' },
    'rokovi.tab.deadlines': { en: 'Deadlines', hr: 'Rokovi' },
    'rokovi.tab.studies': { en: 'My studies', hr: 'Moj studij' },
    'rokovi.tab.merlin': { en: 'Merlin', hr: 'Merlin' },
    'rokovi.entry.t': { en: 'Deadlines from Merlin', hr: 'Rokovi iz Merlina' },
    'rokovi.entry.d': { en: 'Your deadlines and courses on one page.', hr: 'Tvoji rokovi i kolegiji na jednoj stranici.' },
    'rokovi.entry.k': { en: 'Deadlines · My studies', hr: 'Rokovi · Moj studij' },
    'rokovi.signin.t': { en: 'Sign in to see your deadlines', hr: 'Prijavi se da vidiš svoje rokove' },
    'rokovi.signin.d': { en: 'Your deadlines and courses from Merlin in one place.', hr: 'Tvoji rokovi i kolegiji iz Merlina na jednom mjestu.' },
    'rokovi.signin.btn': { en: 'Sign in', hr: 'Prijavi se' },
    'rokovi.loading': { en: 'Loading...', hr: 'Učitavam...' },
    'rokovi.loadFailed': { en: 'The data did not load.', hr: 'Podaci se nisu učitali.' },
    'rokovi.retry': { en: 'Try again', hr: 'Pokušaj ponovno' },
    'rokovi.notEnabled.t': { en: 'Merlin is not switched on yet', hr: 'Merlin još nije uključen' },
    'rokovi.notEnabled.d': { en: 'Merlin in the cloud is only open for a closed test for now. Once it is switched on for you, your deadlines and studies show up here.', hr: 'Merlin u oblaku zasad je samo za zatvoreno testiranje. Kad ti ga uključimo, ovdje vidiš rokove i svoj studij.' },
    'rokovi.notEnabled.contact': { en: 'Questions? Contact us', hr: 'Pitanja? Javi nam se' },
    'rokovi.group.today': { en: 'Today', hr: 'Danas' },
    'rokovi.group.week': { en: 'This week', hr: 'Ovaj tjedan' },
    'rokovi.group.later': { en: 'Later', hr: 'Kasnije' },
    'rokovi.none.nolink': { en: 'You have not connected Merlin yet.', hr: 'Još nisi povezao Merlin.' },
    'rokovi.none.empty': { en: 'No deadlines ahead of you.', hr: 'Nema rokova pred tobom.' },
    'rokovi.connect': { en: 'Connect Merlin', hr: 'Poveži Merlin' },
    'rokovi.due': { en: '{weekday} {day}/{month} at {time}', hr: '{weekday}, {day}. {month}. u {time}' },
    'rokovi.ownGroup': { en: 'Your group: {group}, at {time}', hr: 'Tvoja grupa: {group}, u {time}' },
    'rokovi.byGroup': { en: 'By group: {list}. Check your group.', hr: 'Po grupama: {list}. Provjeri svoju grupu.' },
    'rokovi.sitting': { en: 'Your slot: {line}', hr: 'Tvoj termin: {line}' },
    'rokovi.sittingRange': { en: '{from} to {to}', hr: '{from} do {to}' },
    'rokovi.sittingSource': { en: 'from the list in Merlin', hr: 'iz popisa u Merlinu' },
    'rokovi.sittingPosted': { en: '(posted {day}/{month})', hr: '(objavljen {day}. {month}.)' },
    'rokovi.listed': { en: 'The group list is posted,', hr: 'Popis grupa je objavljen,' },
    'rokovi.listedLink': { en: 'open it in Merlin', hr: 'otvori ga u Merlinu' },
    'rokovi.open': { en: 'Open in Merlin', hr: 'Otvori u Merlinu' },
    'rokovi.studies.none': { en: 'Your studies show up once you connect Merlin with full access.', hr: 'Tvoj studij se vidi nakon što povežeš Merlin s punim pristupom.' },
    'rokovi.studies.go': { en: 'Go to Merlin', hr: 'Idi na Merlin' },
    'rokovi.studies.university': { en: 'University', hr: 'Sveučilište' },
    'rokovi.studies.faculty': { en: 'Faculty', hr: 'Fakultet' },
    'rokovi.studies.programme': { en: 'Programme', hr: 'Studij' },
    'rokovi.studies.courses': { en: 'Courses', hr: 'Kolegiji' },
    'rokovi.course.isvu': { en: 'ISVU {code}', hr: 'ISVU {code}' },
    'rokovi.course.hasSet': { en: 'Set on Sokrat Study', hr: 'Set u Sokrat Studyju' },
    'rokovi.course.noSet': { en: 'No set yet', hr: 'Još nema seta' },
    'rokovi.merlin.notice': { en: 'Sokrat Study stores this access encrypted, uses it only to read from Merlin and never sends anything into it. You can remove it whenever you like.', hr: 'Sokrat Study sprema ovaj pristup šifriran, koristi ga samo za čitanje iz Merlina i ništa ne šalje u njega. Možeš ga ukloniti kad god želiš.' },
    'rokovi.cal.title': { en: 'Calendar link', hr: 'Link kalendara' },
    'rokovi.cal.rec': { en: 'Recommended', hr: 'Preporučeno' },
    'rokovi.cal.d': { en: 'Enough for deadlines, and it reveals nothing to Merlin except the calendar.', hr: 'Dovoljan je za rokove, a Merlinu ne otkriva ništa osim kalendara.' },
    'rokovi.cal.s1': { en: 'Open Merlin and choose Calendar on the home page.', hr: 'Otvori Merlin i na početnoj stranici odaberi Kalendar.' },
    'rokovi.cal.s2': { en: 'Choose Import or export calendars, then Export calendar.', hr: 'Odaberi Uvoz ili izvoz kalendara, pa Izvoz kalendara.' },
    'rokovi.cal.s3': { en: 'For events choose All events, for the period Recent and upcoming.', hr: 'Za događaje odaberi Svi događaji, za razdoblje Nedavno i nadolazeće.' },
    'rokovi.cal.s4': { en: 'Click Get calendar URL and copy the link.', hr: 'Klikni Dohvati URL kalendara i kopiraj link.' },
    'rokovi.cal.labelNew': { en: 'New calendar link', hr: 'Novi link kalendara' },
    'rokovi.cal.labelPaste': { en: 'Paste the calendar link', hr: 'Zalijepi link kalendara' },
    'rokovi.cal.bad': { en: 'This does not look like a calendar link from Merlin. Copy it again.', hr: 'Ovo ne izgleda kao link kalendara s Merlina. Kopiraj ga ponovno.' },
    'rokovi.cal.connect': { en: 'Connect calendar', hr: 'Poveži kalendar' },
    'rokovi.connecting': { en: 'Connecting...', hr: 'Povezujem...' },
    'rokovi.tok.title': { en: 'Full access', hr: 'Puni pristup' },
    'rokovi.tok.d': { en: 'Sign in through Merlin with AAI@EduHr. Besides the calendar, Sokrat Study then also sees your courses and studies. We never see your password.', hr: 'Prijava preko Merlina uz AAI@EduHr. Uz kalendar, Sokrat Study tako vidi i tvoje kolegije i studij. Lozinku ne vidimo.' },
    'rokovi.tok.year': { en: 'Academic year', hr: 'Akademska godina' },
    'rokovi.tok.browsers': { en: 'On the web this works in Firefox or Chrome (the steps appear after the first click). Safari does not work here.', hr: 'Na webu radi u Firefoxu ili Chromeu (upute se pokažu nakon prvog klika). Safari tu ne radi.' },
    'rokovi.tok.start': { en: 'Sign in to Merlin', hr: 'Prijavi se u Merlin' },
    'rokovi.tok.intro': { en: 'At the end of the sign-in the browser tries to open an address that starts with merlin-token:// and fails. Copy that address and paste it here:', hr: 'Na kraju prijave preglednik pokuša otvoriti adresu koja počinje s merlin-token:// i ne uspije. Tu adresu treba kopirati i zalijepiti ovdje:' },
    'rokovi.tok.firefoxB': { en: 'Firefox (easiest):', hr: 'Firefox (najlakše):' },
    'rokovi.tok.firefox': { en: 'it shows an error page, and the whole address is in the address bar. Copy it.', hr: 'pokaže stranicu s greškom, a cijela adresa je u traci za adresu. Kopiraj je.' },
    'rokovi.tok.chromeB': { en: 'Chrome or Edge:', hr: 'Chrome ili Edge:' },
    'rokovi.tok.chrome': { en: 'before you click, open the developer tools (F12), the Network tab, and switch on Preserve log. After the sign-in click the launch.php row and copy the Location value.', hr: 'prije klika otvori alate za razvojnike (F12), karticu Network i uključi Preserve log. Nakon prijave klikni redak launch.php i kopiraj vrijednost Location.' },
    'rokovi.tok.safariB': { en: 'Safari', hr: 'Safari' },
    'rokovi.tok.safari': { en: 'does not show that address anywhere. Use Firefox or Chrome, or just the calendar link.', hr: 'tu adresu ne pokazuje nigdje. Koristi Firefox ili Chrome, ili samo link kalendara.' },
    'rokovi.tok.back': { en: 'Then come back to Sokrat Study (Back) and paste the address here.', hr: 'Zatim se vrati na Sokrat Study (Back) i zalijepi adresu ovdje.' },
    'rokovi.tok.answer': { en: 'Address from the end of the sign-in', hr: 'Adresa s kraja prijave' },
    'rokovi.tok.answerPh': { en: 'merlin-token://token=...', hr: 'merlin-token://token=...' },
    'rokovi.tok.bad': { en: 'This is not the answer of the sign-in this page started. Start the sign-in again.', hr: 'Ovo nije odgovor prijave koju je pokrenula ova stranica. Pokreni prijavu ponovno.' },
    'rokovi.status.relogin': { en: 'Sign in again', hr: 'Prijavi se ponovno' },
    'rokovi.status.ok': { en: 'Connected, refreshed {ago}', hr: 'Povezano, osvježeno {ago}' },
    'rokovi.status.never': { en: 'Connected, not refreshed yet', hr: 'Povezano, još nije osvježeno' },
    'rokovi.status.failed': { en: 'Refreshing did not work. Try again.', hr: 'Osvježavanje nije uspjelo. Pokušaj ponovno.' },
    'rokovi.ago.now': { en: 'just now', hr: 'upravo sada' },
    'rokovi.ago.min': { en: '{n} min ago', hr: 'prije {n} min' },
    'rokovi.ago.h': { en: '{n} h ago', hr: 'prije {n} h' },
    'rokovi.ago.d': { en: '{n} d ago', hr: 'prije {n} d' },
    'rokovi.refresh': { en: 'Refresh now', hr: 'Osvježi sada' },
    'rokovi.disconnect': { en: 'Disconnect', hr: 'Odspoji' },
    'rokovi.disconnect.q': { en: 'Disconnect?', hr: 'Odspojiti?' },
    'rokovi.disconnect.m': { en: 'This deletes the stored access and all saved deadlines and study data for it.', hr: 'Ovo briše spremljeni pristup i sve spremljene rokove i podatke o studiju za njega.' },
    'rokovi.cancel': { en: 'Cancel', hr: 'Odustani' },
    'rokovi.syncSoon': { en: 'Refreshing is possible once every 10 minutes.', hr: 'Osvježavanje je moguće jednom u 10 minuta.' },
    'rokovi.err.offline': { en: 'No connection to the server. Check your internet and try again.', hr: 'Nema veze s poslužiteljem. Provjeri internet i pokušaj ponovno.' },
    'rokovi.err.rate_limited': { en: 'Too many attempts. Wait a moment and try again.', hr: 'Previše pokušaja. Pričekaj malo pa pokušaj ponovno.' },
    'rokovi.err.calendar_broken': { en: 'This link does not work. Copy it again from Merlin.', hr: 'Ovaj link ne radi. Kopiraj ga ponovno iz Merlina.' },
    'rokovi.err.too_soon': { en: 'Too many connection attempts. Wait a moment and try again.', hr: 'Previše pokušaja povezivanja. Pričekaj malo pa pokušaj ponovno.' },
    'rokovi.err.merlin_not_enabled': { en: 'Connecting to Merlin is not open for your account yet.', hr: 'Povezivanje s Merlinom još nije otvoreno za tvoj račun.' },
    'rokovi.err.token_invalid': { en: 'The sign-in did not go through. Start it again.', hr: 'Prijava nije prošla. Pokreni je ponovno.' },
    'rokovi.err.unauthorized': { en: 'Your session has expired. Sign in again.', hr: 'Sesija je istekla. Prijavi se ponovno.' },
    'rokovi.err.error': { en: 'Something went wrong. Try again.', hr: 'Nešto je pošlo krivo. Pokušaj ponovno.' },
  };

  const LS_KEY = 'sokrat-ui-lang';   // GLOBALNI izbor jezika sučelja (master); sadržaj se NE dira

  function readStored() {
    try { const v = localStorage.getItem(LS_KEY); return isLang(v) ? v : null; } catch (_) { return null; }
  }
  // Početni jezik = spremljeni izbor korisnika, inače jezik UREĐAJA (F3/2 cigla 3). Pravilo „koji
  // uređaj je hrvatski" zna samo `boot.js`; bez boota (sandbox) ostaje engleski.
  /** @type {string} */
  let uiLang = readStored()
    || (typeof window.__sokratJezikUredjaja === 'function' ? window.__sokratJezikUredjaja() : 'en');

  // ---- Lijeni paketi jezika (`js/i18n-it.js`, `js/i18n-de.js`) ----
  // ⚠️ Zašto OVDJE, a ne kroz `SokratLoad` (`js/loader.js`): `i18n.js` je na stranicama koje loader
  // nemaju (pravne, odjava, odobrenje, editor, generirane stranice predmeta) — paket mora doći
  // svugdje gdje i prekidač jezika. Adresa i `?v=` token se izvode iz adrese OVE skripte (isti
  // razlog kao u loaderu: `npm run bump` ne piše tokene u `js/**`), pa radi i za `/js/i18n.js`
  // iz podmape. CSP: običan `<script src>` s iste domene, bez inline koda.
  const SKRIPTA = (typeof document !== 'undefined' && document.currentScript && /** @type {HTMLScriptElement} */ (document.currentScript).src) || '';
  /** @type {Record<string, 'ucitava' | 'ok' | 'pad'>} */
  const paketStanje = {};

  /** @param {string} lang */
  function jePaketni(lang) { return LANGS.some(function (l) { return l.code === lang && l.paket === true; }); }

  /** @param {string} lang @returns {string} */
  function paketAdresa(lang) {
    const m = /^(.*\/)i18n\.js(\?.*)?$/.exec(SKRIPTA);
    return (m ? m[1] : 'js/') + 'i18n-' + lang + '.js' + (m && m[2] ? m[2] : '');
  }

  // Dovuci paket jezika. Jedan pokušaj po učitavanju stranice; pad (offline, 404) NE ruši ništa:
  // ostaje englesko sučelje, izbor ostaje spremljen, a nove pokušaje otvara samo IZRIČIT klik
  // korisnika na taj jezik (`ponovi`) — nikad petlja.
  /** @param {string} lang @param {boolean} [ponovi] */
  function ucitajPaket(lang, ponovi) {
    if (!jePaketni(lang)) return;
    const st = paketStanje[lang];
    if (st === 'ucitava' || st === 'ok' || (st === 'pad' && !ponovi)) return;
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') return;   // sandbox bez DOM-a
    paketStanje[lang] = 'ucitava';
    try {
      const el = document.createElement('script');
      el.src = paketAdresa(lang);
      el.async = true;
      el.addEventListener('load', function () { if (paketStanje[lang] !== 'ok') paketStanje[lang] = 'pad'; });
      el.addEventListener('error', function () { paketStanje[lang] = 'pad'; el.remove(); });
      (document.head || document.documentElement).appendChild(el);
    } catch (_) { paketStanje[lang] = 'pad'; }
  }

  // `<html lang>` za trenutni jezik: za jezik iz paketa ostaje `en` DOK paket ne stigne (ili ako ne stigne),
  // jer je tekst do tada engleski, a pogrešan `lang` čitaču ekrana daje krivi glas (WCAG 3.1.1).
  // `data-ui-lang` (boot.js) i dalje nosi IZABRANI jezik.
  function primijeniAtribute() {
    const tekst = (jePaketni(uiLang) && paketStanje[uiLang] !== 'ok') ? 'en' : uiLang;
    if (typeof window.__sokratPrimijeniJezik === 'function') window.__sokratPrimijeniJezik(uiLang, tekst);
    else document.documentElement.setAttribute('lang', tekst);
  }

  // DOGAĐAJ `sokrat:lang` (document, `detail: { lang }`): okine se kad je jezik postavljen i kad
  // lijeni paket stigne — moduli koji su već ispisali `t()` tekst mogu se po njemu precrtati.
  // Nijedan modul ga još ne sluša (ADR-050); `applyTranslations()` pokriva ono što je već ožičeno.
  function javiJezik() {
    try {
      if (typeof CustomEvent === 'function' && typeof document.dispatchEvent === 'function') {
        document.dispatchEvent(new CustomEvent('sokrat:lang', { detail: { lang: uiLang } }));
      }
    } catch (_) { /* sandbox bez događaja */ }
  }

  // Poziva ga SAM paket. Ključ kojeg nema u DICT-u se ignorira (statički ga lovi `check:i18n`).
  // Ako je taj jezik upravo aktivan, sve vidljivo se ponovno prevodi — time paket koji stigne
  // nakon prvog crtanja (uvijek tako) zamjenjuje engleski rezervni tekst.
  /** @param {string} lang @param {Record<string, string>} rjecnik */
  window.SokratI18nPaket = function (lang, rjecnik) {
    if (!jePaketni(lang) || !rjecnik) return;
    Object.keys(rjecnik).forEach(function (k) {
      const e = DICT[k];
      if (e && typeof rjecnik[k] === 'string') e[lang] = rjecnik[k];
    });
    paketStanje[lang] = 'ok';
    if (uiLang === lang) {
      primijeniAtribute();   // tek sad `<html lang>` smije reći it/de — tekst je doista na njemu
      applyTranslations();
      javiJezik();
    }
  };

  /** @param {string} key @returns {string} */
  function t(key) {
    /** @type {Record<string, string | undefined> | undefined} */
    const e = DICT[key];
    if (!e) return key;                       // nepoznat ključ → vrati ključ (vidljivo u dev-u)
    // Trenutni jezik, pa en, pa hr. Prazan niz se računa kao „nema" (nikad prazan ekran);
    // samo ako SVI jezici nemaju ništa, vraća se ključ.
    const chain = [uiLang].concat(FALLBACK);
    for (let i = 0; i < chain.length; i++) {
      const v = e[chain[i]];
      if (v != null && v !== '') return v;
    }
    return key;
  }

  // Postavi tekst svih [data-i18n] / [data-i18n-placeholder|-value|-aria|-title] + precrtaj liste.
  /** @param {Document | Element} [root] */
  function applyTranslations(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach((el) => {
      const touchKey = el.getAttribute('data-i18n-touch');
      const key = (touchKey && window.matchMedia && window.matchMedia('(hover: none)').matches)
        ? touchKey
        : el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    scope.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    // C2 — POČETNA vrijednost polja (živi prikaz na landingu piše primjer u polje, ne u
    // placeholder, jer se iz njega odmah crtaju sva četiri moda).
    // ⚠️ `data-touched` je brana, ne uljepšavanje: bez nje bi prebacivanje jezika obrisalo
    // rečenicu koju je posjetitelj upravo upisao. Prevodi se samo NETAKNUT primjer.
    scope.querySelectorAll('[data-i18n-value]').forEach((node) => {
      const el = /** @type {HTMLInputElement | HTMLTextAreaElement} */ (node);
      const key = el.getAttribute('data-i18n-value');
      if (key && el.dataset.touched !== '1') el.value = t(key);
    });
    // a11y (F3 3E): lokaliziraj aria-label za ikone-gumbe bez vidljivog teksta (npr. flashcard prev/next).
    scope.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });
    // F3/2: tooltip (`title`) — do tada je gumb za jezik nosio engleski title bez lijeka.
    scope.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });
    // Oznaka prekidača (`.lang-toggle-label`) do F3/2 je imala zaseban pisac ovdje, mimo
    // rječnika; sad nosi `data-i18n="topbar.langCode"` kao svaki drugi tekst.
    // auth nav-gumb ima dinamičan tekst (ime / „Sign in") → prepusti njemu da se osvježi
    if (typeof window.refreshAuthNav === 'function') window.refreshAuthNav();
    enhanceLangButtons();
    // Liste renderirane iz catalog-a (innerHTML) ne hvataju [data-i18n] → re-renderiraj ih na promjenu jezika.
    // Gumbi filtra nose ime programa i riječ „Svi" → i oni se moraju precrtati na
    // promjenu jezika, inače traka ostane na starom jeziku dok se mreža ispod prevede.
    if (typeof window.renderCatalogPrograms === 'function') window.renderCatalogPrograms();
    if (typeof window.renderLandingSubjects === 'function') window.renderLandingSubjects();
    // K2b: mrvicu crta JavaScript u `textContent` (nikad `innerHTML`), pa je `[data-i18n]`
    // ne dohvaća — mora se precrtati kao i ostale liste iz kataloga.
    if (typeof window.renderPathbar === 'function') window.renderPathbar();
    // ŠKOLA › VJEŽBAJ: ekran se crta JS-om iz stanja (runda u tijeku ostaje) → precrtaj ga na promjenu jezika.
    if (typeof window.renderSkolaText === 'function') window.renderSkolaText();
    // F3/2: poruke slijepe karte ovise o STANJU (odabrane koordinate, završni rezultat) → precrtaj
    // ih iz stanja. Kuka postoji tek kad je paket `blind-map` učitan.
    if (typeof window.renderBlindMapText === 'function') window.renderBlindMapText();
    const bp = document.getElementById('browse-page');
    if (bp && bp.classList.contains('active') && typeof window.renderBrowse === 'function') window.renderBrowse();
    // Profil je renderiran innerHTML-om (ne hvata [data-i18n]) → re-renderiraj ako je otvoren.
    // F3/2 cigla 4c: kroz `renderProfileText`, koji vrati otvorene forme i ono što korisnik piše.
    const pp = document.getElementById('profile-page');
    if (pp && pp.classList.contains('active') && typeof window.renderProfileText === 'function') window.renderProfileText();
    // F3/2 cigla 4d: „Moji materijali" (stablo, traka, unos) i polica crtaju se JS-om iz već učitanih
    // podataka → precrtaj ih bez mreže. Kuke postoje tek kad je paket `materials` učitan.
    const mp = document.getElementById('materials-page');
    if (mp && mp.classList.contains('active')) {
      if (typeof window.renderMaterialsText === 'function') window.renderMaterialsText();
      if (typeof window.renderShelfText === 'function') window.renderShelfText();
    }
  }

  // Postavi jezik sučelja. persist=true → zapamti kao globalni izbor (default).
  /** @param {string} lang @param {boolean} [persist] @returns {boolean} */
  function setUiLang(lang, persist) {
    if (!isLang(lang)) return false;          // nepoznata šifra se ignorira, ne pretvara u en
    const next = /** @type {string} */ (lang);
    const changed = next !== uiLang;
    uiLang = next;
    // Jezik izvan jezgre: paket kreće odmah. Do njegova dolaska t() daje engleski.
    // `persist !== false` = izričit korisnikov izbor → smije ponoviti pokušaj nakon pada.
    ucitajPaket(next, persist !== false);
    // F3/1: `lang` + `data-ui-lang` postavlja `boot.js` (jedno mjesto; `data-ui-lang` bira blok
    // pravne stranice). Bez boota (npr. test u sandboxu) ostaje barem `lang`.
    primijeniAtribute();
    if (persist !== false) { try { localStorage.setItem(LS_KEY, uiLang); } catch (_) { /* ignore */ } }
    // uvijek primijeni (i kad nema promjene) — npr. inicijalno bojanje toggle-labela
    applyTranslations();
    javiJezik();
    return changed;
  }

  // Programski alias iz doba dvaju jezika: HR ↔ EN (korisnikov eksplicitni izbor → pamti se).
  // Iz bilo kojeg trećeg jezika vodi na hr. KLIK na gumb `[data-action="toggleUiLang"]` više
  // ne prebacuje nego otvara izbornik jezika (dolje).
  function toggleUiLang() { setUiLang(uiLang === 'hr' ? 'en' : 'hr', true); }

  // ---- Izbornik jezika (zamjena za dvostrani prekidač) ----
  // Gumb ostaje isti (`data-action="toggleUiLang"`, oznaka = šifra jezika); klik otvara mali
  // izbornik `role="menu"` s `menuitemradio` stavkama. Tipkovnica: ↑ ↓ Home End kreću se po
  // stavkama, Enter/razmak bira, Esc zatvara i vraća fokus na gumb, Tab zatvara. Stavke su
  // ≥ 44 px, a položaj se stežu u vidljivo područje (radi i na 320 px). Stil: css/lang-picker.css.
  /** @type {HTMLElement | null} */
  let menuEl = null;
  /** @type {HTMLElement | null} */
  let menuOwner = null;

  function menuItems() {
    return menuEl ? Array.prototype.slice.call(menuEl.querySelectorAll('[role="menuitemradio"]')) : [];
  }

  function positionMenu() {
    if (!menuEl || !menuOwner) return;
    const r = menuOwner.getBoundingClientRect();
    const w = menuEl.offsetWidth, h = menuEl.offsetHeight;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    const left = Math.max(8, Math.min(r.right - w, vw - w - 8));
    let top = r.bottom + 6;
    if (top + h + 8 > vh && r.top - h - 6 >= 8) top = r.top - h - 6;   // nema mjesta dolje → iznad
    menuEl.style.left = left + 'px';
    menuEl.style.top = Math.max(8, top) + 'px';
  }

  /** @param {boolean} [vratiFokus] */
  function closeLangPicker(vratiFokus) {
    if (!menuEl || menuEl.hidden) return;
    menuEl.hidden = true;
    const owner = menuOwner;
    menuOwner = null;
    if (owner) {
      owner.setAttribute('aria-expanded', 'false');
      if (vratiFokus) owner.focus();
    }
  }

  /** @param {HTMLElement} btn */
  function openLangPicker(btn) {
    if (!menuEl) {
      menuEl = document.createElement('div');
      menuEl.id = 'lang-menu';
      menuEl.className = 'lang-menu';
      menuEl.setAttribute('role', 'menu');
      menuEl.hidden = true;
      document.body.appendChild(menuEl);
    }
    closeLangPicker(false);
    const menu = menuEl;
    menu.setAttribute('aria-label', t('topbar.lang'));
    menu.textContent = '';
    LANGS.forEach(function (l) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lang-menu-item';
      b.setAttribute('role', 'menuitemradio');
      b.setAttribute('aria-checked', l.code === uiLang ? 'true' : 'false');
      b.setAttribute('data-lang', l.code);
      b.setAttribute('lang', l.code);     // čitač ekrana izgovara ime jezika njegovim glasom
      b.tabIndex = -1;
      const ime = document.createElement('span');
      ime.textContent = l.name;
      b.appendChild(ime);
      if (l.beta) {
        const tag = document.createElement('span');
        tag.className = 'lang-menu-beta';
        tag.textContent = t('lang.beta');
        b.appendChild(tag);
      }
      menu.appendChild(b);
    });
    slusajMenu();
    menuOwner = btn;
    menuEl.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-controls', 'lang-menu');
    positionMenu();
    const aktivna = menuEl.querySelector('[aria-checked="true"]') || menuEl.querySelector('[role="menuitemradio"]');
    if (aktivna) /** @type {HTMLElement} */ (aktivna).focus();
  }

  // Gumbi za jezik su u markupu bez ARIA-e izbornika (stari markup, 8 stranica); JS im je dodaje.
  function enhanceLangButtons() {
    document.querySelectorAll('[data-action="toggleUiLang"]').forEach(function (b) {
      if (!b.hasAttribute('aria-haspopup')) b.setAttribute('aria-haspopup', 'menu');
      if (!b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', 'false');
    });
  }

  document.addEventListener('keydown', function (e) {
    const btn = e.target instanceof Element ? e.target.closest('[data-action="toggleUiLang"]') : null;
    if (btn && !(menuEl && !menuEl.hidden) && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      openLangPicker(/** @type {HTMLElement} */ (btn));
      return;
    }
    if (!menuEl || menuEl.hidden) return;
    const items = menuItems();
    const i = items.indexOf(/** @type {any} */ (document.activeElement));
    if (e.key === 'Escape') { e.preventDefault(); closeLangPicker(true); }
    else if (e.key === 'Tab') closeLangPicker(false);
    else if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i <= 0 ? items.length : i) - 1].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
  });
  // Preglednik promijeni veličinu / stranica se pomakne → izbornik bi ostao na starom mjestu; zatvori ga.
  // Veže se tek pri prvom otvaranju (sandbox bez `window.addEventListener` ne smije pasti pri učitavanju).
  let menuSlusa = false;
  function slusajMenu() {
    if (menuSlusa || typeof window.addEventListener !== 'function') return;
    menuSlusa = true;
    window.addEventListener('resize', function () { closeLangPicker(false); });
    window.addEventListener('scroll', function () { closeLangPicker(false); }, true);
  }

  // Blagi prijedlog: ako korisnik NIJE eksplicitno birao jezik, a otvara HR program →
  // predloži hrvatsko sučelje (i zapamti). Ako je već birao, toggle je gospodar → ništa.
  /** @param {string} [subjectId] */
  function suggestLangForSubject(subjectId) {
    if (readStored()) return;                 // korisnik je već odlučio → ne diraj
    if (subjectId && typeof SokratCatalog !== 'undefined') {
      const s = SokratCatalog.getSubject(subjectId);
      // Jezik nosi PROGRAM (`lang` u katalogu), ne zakucano ime — do 2026-11-14 je ovdje stajao
      // samo MUH, pa bi svaki novi HR program (MOR) tiho dobio englesko sučelje.
      if (s && SokratCatalog.uiLangOf(s) === 'hr') setUiLang('hr', true);
    }
  }

  // Jezik GRADIVA kao tekst („Na hrvatskom"). Isti program postoji na dva jezika, a prekidač mijenja samo sučelje.
  // Nepoznat jezik = prazno, nikad pogađanje.
  /** @param {string|null|undefined} lang */
  function jezikGradiva(lang) {
    return lang === 'hr' ? t('gradivo.hr') : lang === 'en' ? t('gradivo.en') : '';
  }

  // Primijeni spremljeni jezik na prvo bojanje (da persistirani HR odmah uhvati sve [data-i18n]).
  //
  // ⚠️ IDE KROZ `setUiLang`, NE KROZ GOLI `applyTranslations` (2026-08-24). Do danas je
  // ovdje stajao goli poziv, pa se tekst prevodio, ali je `<html lang>` OSTAJAO `en` —
  // atribut se postavlja jedino u `setUiLang`, a nju boot nije zvao. Posljedica: korisnik
  // koji je jednom odabrao 🇭🇷 dobivao je hrvatski tekst pod engleskom deklaracijom na
  // SVAKOJ stranici i pri svakom posjetu, sve dok ponovno ne pritisne prekidač — a čitač
  // ekrana tada hrvatske rečenice izgovara engleskim glasovima (WCAG 3.1.1).
  // ⚠️ Nijedan gate to nije mogao vidjeti: axe provjerava da `lang` POSTOJI i da je valjan,
  // a `en` je oboje — samo nije istina. `persist: false` jer ovo nije korisnikov izbor
  // nego primjena već zapamćenog.
  const primijeniSpremljeni = function () { setUiLang(uiLang, false); };
  // Spremljen it/de: paket kreće ČIM se i18n.js izvrši (ne tek na DOMContentLoaded), da vrijeme
  // u kojem se vidi engleski bude što kraće.
  ucitajPaket(uiLang);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', primijeniSpremljeni);
  } else { primijeniSpremljeni(); }

  // Jezični gumb je nosio onclick atribut; CSP (D1) ga zabranjuje. Vezan OVDJE (ne u
  // navigation.js) jer editor.html nema navigation.js, a i18n.js je na objema stranicama.
  document.addEventListener('click', function (e) {
    var el = e.target instanceof Element ? e.target : null;
    var stavka = el ? el.closest('.lang-menu-item') : null;
    if (stavka) {
      e.preventDefault();
      setUiLang(stavka.getAttribute('data-lang') || '', true);
      closeLangPicker(true);
      return;
    }
    var btn = el ? el.closest('[data-action="toggleUiLang"]') : null;
    if (!btn) { closeLangPicker(false); return; }   // klik izvan izbornika zatvara ga
    e.preventDefault();
    if (menuEl && !menuEl.hidden && menuOwner === btn) closeLangPicker(false);
    else openLangPicker(/** @type {HTMLElement} */ (btn));
  });

  // Globalno
  window.t = t;
  window.applyTranslations = applyTranslations;
  window.setUiLang = setUiLang;
  window.toggleUiLang = toggleUiLang;
  window.suggestLangForSubject = suggestLangForSubject;
  window.jezikGradiva = jezikGradiva;
  // natrag-kompatibilnost: stari poziv setUiLangForSubject sad samo „predloži"
  window.setUiLangForSubject = suggestLangForSubject;
  window.getUiLang = function () { return uiLang; };
  window.getUiLangs = function () { return CODES.slice(); };
})();
