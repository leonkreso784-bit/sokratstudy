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
// ⚠️ TALIJANSKI (`it`) JE STROJNO IZRAĐEN NACRT (BETA), JOŠ NIJE PROČITAO IZVORNI GOVORNIK.
// Napisan je za sučelje (svih ključeva ispod), ne za pravne stranice ni za sadržaj kataloga.
// Prije nego što se prikaže kao „gotov" treba ga proći izvorni govornik: popis što provjeriti
// i tablica najvidljivijih nizova je u `docs/i18n/IT-REVIEW.md`. Do tada izbornik jezika
// označava talijanski kao „beta", a pravne stranice za `it` pokazuju engleski tekst.
//
// JEZICI (issue #65): popis `LANGS` niže je JEDINI izvor „koji jezici sučelja postoje".
// `en` i `hr` su obvezni na svakom ključu; ostali (`it`, `de`) su NEOBVEZNO polje —
// ključ bez njega pada na `en`, pa na `hr`, a nikad ne ostaje prazan. Šifre koje boot.js
// zna prije prvog crtanja (`JEZICI`) moraju biti isti popis (čuva `tests/unit/jezik-boot.test.js`).

(function () {
  'use strict';

  // ---- Jezici sučelja. Redoslijed = redoslijed u izborniku. `beta` = nacrt, čeka recenziju. ----
  /** @type {ReadonlyArray<{ code: string, name: string, beta?: boolean }>} */
  const LANGS = [
    { code: 'hr', name: 'Hrvatski' },
    { code: 'en', name: 'English' },
    { code: 'it', name: 'Italiano', beta: true },
    { code: 'de', name: 'Deutsch', beta: true },
  ];
  const CODES = LANGS.map(function (l) { return l.code; });
  /** @param {unknown} v */
  const isLang = function (v) { return typeof v === 'string' && CODES.indexOf(v) >= 0; };
  // Kojim redom se traži prijevod kad trenutni jezik nema ključ (iza samog jezika).
  const FALLBACK = ['en', 'hr'];

  // ---- Rječnik (en je izvor; hr je prijevod; ostali jezici su neobvezni). Ključevi su točkasti za grupiranje. ----
  /** @type {Record<string, { en: string, hr: string, it?: string, de?: string }>} */
  const DICT = {
    // Study navigacija (tabovi) + home kartice
    'nav.home': { en: 'Home', hr: 'Početna', it: 'Home', de: 'Start' },
    'nav.learn': { en: 'Learn', hr: 'Učenje', it: 'Impara', de: 'Lernen' },
    'nav.flashcards': { en: 'Flashcards', hr: 'Kartice', it: 'Flashcard', de: 'Lernkarten' },
    'nav.cards': { en: 'Cards', hr: 'Kartice', it: 'Schede', de: 'Karten' },
    'nav.quiz': { en: 'Quiz', hr: 'Kviz', it: 'Quiz', de: 'Quiz' },
    'nav.fill': { en: 'Fill', hr: 'Dopuni', it: 'Completa', de: 'Lücken' },
    'nav.progress': { en: 'Progress', hr: 'Napredak', it: 'Progressi', de: 'Fortschritt' },
    'nav.map': { en: 'Map', hr: 'Karta', it: 'Mappa', de: 'Karte' },
    'nav.video': { en: 'Video', hr: 'Video', it: 'Video', de: 'Video' },
    'video.title': { en: 'Lesson videos', hr: 'Videi lekcije', it: 'Video della lezione', de: 'Lernvideos' },
    'video.none': { en: 'This lesson has no videos yet.', hr: 'Ova lekcija još nema videa.', it: 'Questa lezione non ha ancora video.', de: 'Zu dieser Lektion gibt es noch keine Videos.' },
    'video.list': { en: 'Videos in this lesson', hr: 'Videi u ovoj lekciji', it: 'Video in questa lezione', de: 'Videos in dieser Lektion' },
    'video.scenes': { en: '{n} scenes', hr: 'scena: {n}', it: '{n} scene', de: '{n} Szenen' },
    'video.count': { en: '{n} / {total}', hr: '{n} / {total}', it: '{n} / {total}', de: '{n} / {total}' },
    'video.play': { en: 'Play', hr: 'Pokreni', it: 'Riproduci', de: 'Abspielen' },
    'video.pause': { en: 'Pause', hr: 'Pauza', it: 'Pausa', de: 'Pause' },
    'video.replay': { en: 'Replay', hr: 'Pogledaj ponovno', it: 'Rivedi', de: 'Nochmal ansehen' },
    'video.prev': { en: 'Previous scene', hr: 'Prethodna scena', it: 'Scena precedente', de: 'Vorherige Szene' },
    'video.next': { en: 'Next scene', hr: 'Sljedeća scena', it: 'Scena successiva', de: 'Nächste Szene' },
    'video.term': { en: 'Term', hr: 'Pojam', it: 'Termine', de: 'Begriff' },
    'video.check': { en: 'Check yourself', hr: 'Provjeri se', it: 'Mettiti alla prova', de: 'Prüf dich selbst' },
    'video.remember': { en: 'Remember', hr: 'Zapamti', it: 'Ricorda', de: 'Merken' },
    'video.correct': { en: 'Correct!', hr: 'Točno!', it: 'Giusto!', de: 'Richtig!' },
    'video.wrong': { en: 'Not quite.', hr: 'Nije točno.', it: 'Non proprio.', de: 'Nicht ganz.' },
    'video.soundOn': { en: 'Turn on voice', hr: 'Uključi glas', it: 'Attiva la voce', de: 'Stimme einschalten' },
    'video.soundOff': { en: 'Turn off voice', hr: 'Isključi glas', it: 'Disattiva la voce', de: 'Stimme ausschalten' },
    'nav.exercises': { en: 'Exercises', hr: 'Vježbe', it: 'Esercizi', de: 'Übungen' },

    // a11y imena skrolabilnih regija (MREŽA B3c) — čita ih čitač ekrana, ne ekran
    'a11y.formula': { en: 'Mathematical formula', hr: 'Matematička formula', it: 'Formula matematica', de: 'Mathematische Formel' },
    'a11y.table': { en: 'Table', hr: 'Tablica', it: 'Tabella', de: 'Tabelle' },

    // Admin (F4 CRUD) — vidljivo samo adminu
    'admin.title': { en: 'Admin', hr: 'Admin', it: 'Admin', de: 'Admin' },
    'admin.openStudio': { en: 'Studio editor', hr: 'Studio editor', it: 'Editor Studio', de: 'Studio-Editor' },

    // ⚠️ T6 · ČUVAR STRANICE EDITORA. Editor od T6 ima pravu adresu, pa mora umjeti
    // REĆI zašto nekoga ne pušta — a to je prvi tekst koji posjetitelj ondje vidi.
    // Dvojezično od prvog retka: T4 je pokazao da je zakucani engleski dug koji se
    // plaća kasnije, i to na najgoroj mogućoj površini (ondje pravnoj, ovdje na vratima).
    'editor.checking': { en: 'Checking your access…', hr: 'Provjeravam pristup…', it: 'Controllo il tuo accesso…', de: 'Dein Zugang wird geprüft…' },
    'editor.backToMaterials': { en: 'Back to my materials', hr: 'Natrag na moje materijale', it: 'Torna ai miei materiali', de: 'Zurück zu meinen Materialien' },
    'editor.signInFirst': { en: 'Sign in to edit your material.', hr: 'Za uređivanje se treba prijaviti.', it: 'Accedi per modificare il tuo materiale.', de: 'Melde dich an, um dein Material zu bearbeiten.' },
    'editor.notYours': { en: "This material isn't available.", hr: 'Ovaj materijal nije dostupan.', it: 'Questo materiale non è disponibile.', de: 'Dieses Material ist nicht verfügbar.' },
    'editor.loadFail': { en: "The material couldn't be loaded.", hr: 'Materijal se nije mogao učitati.', it: 'Non è stato possibile caricare il materiale.', de: 'Das Material konnte nicht geladen werden.' },
    'editor.adminOnly': { en: 'Editing the catalogue is for administrators.', hr: 'Uređivanje kataloga je samo za administratora.', it: 'La modifica del catalogo è riservata agli amministratori.', de: 'Das Bearbeiten des Katalogs ist den Administratoren vorbehalten.' },
    'editor.noAuth': { en: 'Sign-in is unavailable right now.', hr: 'Prijava trenutno nije dostupna.', it: "L'accesso non è disponibile al momento.", de: 'Die Anmeldung ist derzeit nicht verfügbar.' },
    'admin.desc': { en: 'Edit study content directly. Every change is versioned and can be undone.', hr: 'Uređuj sadržaj izravno. Svaka izmjena se verzionira i može se poništiti.', it: 'Modifica direttamente i contenuti di studio. Ogni modifica viene salvata come versione e si può annullare.', de: 'Lerninhalte direkt bearbeiten. Jede Änderung wird versioniert und kann rückgängig gemacht werden.' },
    'admin.editContent': { en: 'Edit content', hr: 'Uredi sadržaj', it: 'Modifica contenuto', de: 'Inhalt bearbeiten' },
    'admin.comingSoon': { en: 'Content editor — coming in the next step.', hr: 'Uređivač sadržaja — stiže u sljedećem koraku.', it: 'Editor dei contenuti: arriva nel prossimo passaggio.', de: 'Inhaltseditor: folgt im nächsten Schritt.' },
    'admin.viewerNote': { en: 'Edit flashcards, quiz, fill-in-the-blank and learn content inline. Every change is versioned and can be undone.', hr: 'Uredi kartice, kviz, dopune i sadržaj učenja izravno. Svaka izmjena se verzionira i može poništiti.', it: 'Modifica direttamente flashcard, quiz, completamenti e contenuti di studio. Ogni modifica viene salvata come versione e si può annullare.', de: 'Bearbeite Lernkarten, Quiz, Lückentexte und Lerninhalte direkt im Text. Jede Änderung wird versioniert und kann rückgängig gemacht werden.' },
    'admin.subject': { en: 'Subject', hr: 'Predmet', it: 'Materia', de: 'Fach' },
    'admin.lesson': { en: 'Lesson', hr: 'Lekcija', it: 'Lezione', de: 'Lektion' },
    'admin.selectSubject': { en: '— select subject —', hr: '— odaberi predmet —', it: 'Seleziona la materia', de: 'Fach auswählen' },
    'admin.selectLesson': { en: '— select lesson —', hr: '— odaberi lekciju —', it: 'Seleziona la lezione', de: 'Lektion auswählen' },
    'admin.loading': { en: 'Loading…', hr: 'Učitavanje…', it: 'Caricamento…', de: 'Wird geladen…' },
    'admin.loadFail': { en: 'Could not load content.', hr: 'Nije moguće učitati sadržaj.', it: 'Impossibile caricare il contenuto.', de: 'Inhalt konnte nicht geladen werden.' },
    'admin.noCards': { en: 'No flashcards in this lesson.', hr: 'Nema kartica u ovoj lekciji.', it: 'Nessuna flashcard in questa lezione.', de: 'In dieser Lektion gibt es keine Lernkarten.' },
    'admin.edit': { en: 'Edit', hr: 'Uredi', it: 'Modifica', de: 'Bearbeiten' },
    'admin.editCard': { en: 'Edit flashcard', hr: 'Uredi karticu', it: 'Modifica flashcard', de: 'Lernkarte bearbeiten' },
    'admin.addCard': { en: 'Add flashcard', hr: 'Dodaj karticu', it: 'Aggiungi flashcard', de: 'Lernkarte hinzufügen' },
    'admin.addCardBtn': { en: 'Add flashcard', hr: 'Dodaj karticu', it: 'Aggiungi flashcard', de: 'Lernkarte hinzufügen' },
    'admin.addQuiz': { en: 'Add quiz question', hr: 'Dodaj kviz pitanje', it: 'Aggiungi domanda del quiz', de: 'Quizfrage hinzufügen' },
    'admin.addQuizBtn': { en: 'Add quiz question', hr: 'Dodaj kviz pitanje', it: 'Aggiungi domanda del quiz', de: 'Quizfrage hinzufügen' },
    'admin.addFill': { en: 'Add fill-in-the-blank', hr: 'Dodaj nadopunjavanje', it: 'Aggiungi completamento', de: 'Lückentext hinzufügen' },
    'admin.addFillBtn': { en: 'Add fill-in-the-blank', hr: 'Dodaj nadopunjavanje', it: 'Aggiungi completamento', de: 'Lückentext hinzufügen' },
    // U6d — kategorije-UI (dodaj/uredi kategoriju)
    'admin.addCategory': { en: 'Add category', hr: 'Dodaj kategoriju', it: 'Aggiungi categoria', de: 'Kategorie hinzufügen' },
    'admin.addCategoryBtn': { en: 'Add category', hr: 'Dodaj kategoriju', it: 'Aggiungi categoria', de: 'Kategorie hinzufügen' },
    'admin.editCategory': { en: 'Edit category', hr: 'Uredi kategoriju', it: 'Modifica categoria', de: 'Kategorie bearbeiten' },
    'admin.catName': { en: 'Name', hr: 'Naziv', it: 'Nome', de: 'Name' },
    'admin.catIcon': { en: 'Icon (FontAwesome class)', hr: 'Ikona (FontAwesome klasa)', it: 'Icona (classe FontAwesome)', de: 'Symbol (FontAwesome-Klasse)' },
    'admin.catColor': { en: 'Color', hr: 'Boja', it: 'Colore', de: 'Farbe' },
    'admin.catNameErr': { en: 'Category name must not be empty.', hr: 'Naziv kategorije ne smije biti prazan.', it: 'Il nome della categoria non può essere vuoto.', de: 'Der Kategoriename darf nicht leer sein.' },
    'admin.moveUp': { en: 'Move up', hr: 'Pomakni gore', it: 'Sposta su', de: 'Nach oben' },
    'admin.moveDown': { en: 'Move down', hr: 'Pomakni dolje', it: 'Sposta giù', de: 'Nach unten' },
    'admin.removeCategory': { en: 'Remove category', hr: 'Obriši kategoriju', it: 'Rimuovi categoria', de: 'Kategorie entfernen' },
    'admin.removeCatTitle': { en: 'Remove category?', hr: 'Obrisati kategoriju?', it: 'Rimuovere la categoria?', de: 'Kategorie entfernen?' },
    'admin.removeCatMsg': { en: 'This category and all its cards/quiz will be removed from the draft. You can restore it by discarding the draft.', hr: 'Ova kategorija i sve njezine kartice/kviz bit će uklonjeni iz drafta. Možeš ih vratiti odbacivanjem drafta.', it: 'Questa categoria e tutte le sue schede e domande del quiz verranno rimosse dalla bozza. Puoi ripristinarla scartando la bozza.', de: 'Diese Kategorie und alle zugehörigen Lernkarten und Quizfragen werden aus dem Entwurf entfernt. Du kannst sie wiederherstellen, indem du den Entwurf verwirfst.' },
    'admin.remove': { en: 'Remove', hr: 'Obriši', it: 'Rimuovi', de: 'Entfernen' },
    'admin.removeItem': { en: 'Remove', hr: 'Obriši', it: 'Rimuovi', de: 'Entfernen' },
    'admin.removeItemTitle': { en: 'Remove item?', hr: 'Obrisati stavku?', it: "Rimuovere l'elemento?", de: 'Eintrag entfernen?' },
    'admin.removeItemMsg': { en: 'This item will be removed from the draft. You can restore it by discarding the draft.', hr: 'Ova stavka bit će uklonjena iz drafta. Možeš je vratiti odbacivanjem drafta.', it: 'Questo elemento verrà rimosso dalla bozza. Puoi ripristinarlo scartando la bozza.', de: 'Dieser Eintrag wird aus dem Entwurf entfernt. Du kannst ihn wiederherstellen, indem du den Entwurf verwirfst.' },
    'admin.question': { en: 'Question', hr: 'Pitanje', it: 'Domanda', de: 'Frage' },
    'admin.answer': { en: 'Answer', hr: 'Odgovor', it: 'Risposta', de: 'Antwort' },
    'admin.save': { en: 'Save', hr: 'Spremi', it: 'Salva', de: 'Speichern' },
    'admin.saving': { en: 'Saving…', hr: 'Spremanje…', it: 'Salvataggio…', de: 'Wird gespeichert…' },
    'admin.saveOk': { en: 'Flashcard saved.', hr: 'Kartica spremljena.', it: 'Flashcard salvata.', de: 'Lernkarte gespeichert.' },
    'admin.saveErr': { en: 'Could not save.', hr: 'Spremanje nije uspjelo.', it: 'Impossibile salvare.', de: 'Konnte nicht gespeichert werden.' },
    'admin.emptyErr': { en: 'Question and answer must not be empty.', hr: 'Pitanje i odgovor ne smiju biti prazni.', it: 'La domanda e la risposta non possono essere vuote.', de: 'Frage und Antwort dürfen nicht leer sein.' },
    // M5a — mjera duljine kartice ({max} popunjava SokratCardLimits.HARD, da broj ne živi u dvije kopije)
    'admin.tooLongErr': {
      en: 'Too long — a flashcard holds at most {max} characters. Move the detail into Learn.',
      hr: 'Predugo — kartica prima najviše {max} znakova. Detalj prebaci u Učenje.',
      it: 'Troppo lunga: una flashcard può contenere al massimo {max} caratteri. Sposta il dettaglio in Impara.',
      de: 'Zu lang: Eine Lernkarte fasst höchstens {max} Zeichen. Verschiebe die Details nach „Lernen“.'
    },
    'admin.notInDb': { en: 'This subject is not in the database yet.', hr: 'Ovaj predmet još nije u bazi.', it: 'Questa materia non è ancora nel database.', de: 'Dieses Fach ist noch nicht in der Datenbank enthalten.' },
    // U3 — draft-mod (uredi → radna kopija → Objavi/Odbaci)
    'admin.editLesson': { en: 'Edit lesson', hr: 'Uredi lekciju', it: 'Modifica lezione', de: 'Lektion bearbeiten' },
    'admin.resumeEditing': { en: 'Resume editing', hr: 'Nastavi uređivanje', it: 'Riprendi la modifica', de: 'Bearbeitung fortsetzen' },
    'admin.draftOn': { en: 'Editing draft — changes stay local until you publish.', hr: 'Uređuješ draft — promjene su lokalne dok ne objaviš.', it: 'Stai modificando una bozza: le modifiche restano locali finché non pubblichi.', de: 'Du bearbeitest einen Entwurf: Änderungen bleiben lokal, bis du sie veröffentlichst.' },
    'admin.draftNote': { en: 'edits the draft — publish to save (final syncs on publish).', hr: 'uređuje draft — objavi za spremanje (finalni se sinka pri objavi).', it: 'modifica la bozza: pubblica per salvare (la versione finale si sincronizza alla pubblicazione).', de: 'bearbeitet den Entwurf: zum Speichern veröffentlichen (die endgültige Fassung wird beim Veröffentlichen synchronisiert).' },
    'admin.draftSaved': { en: 'Saved to draft.', hr: 'Spremljeno u draft.', it: 'Salvato nella bozza.', de: 'Als Entwurf gespeichert.' },
    'admin.draftRestored': { en: 'Unsaved draft restored.', hr: 'Vraćen nespremljeni draft.', it: 'Bozza non salvata ripristinata.', de: 'Ungespeicherter Entwurf wiederhergestellt.' },
    'admin.publish': { en: 'Publish', hr: 'Objavi', it: 'Pubblica', de: 'Veröffentlichen' },
    'admin.publishOk': { en: 'Published.', hr: 'Objavljeno.', it: 'Pubblicato.', de: 'Veröffentlicht.' },
    'admin.publishErr': { en: 'Publish failed.', hr: 'Objava nije uspjela.', it: 'Pubblicazione non riuscita.', de: 'Veröffentlichung fehlgeschlagen.' },
    // U4 — publish-RPC (base_version optimistic concurrency)
    'admin.publishConflict': { en: 'This lesson was changed elsewhere in the meantime — reopen it and repeat the edit.', hr: 'Netko je u međuvremenu promijenio ovu lekciju — ponovno je otvori i ponovi izmjenu.', it: 'Nel frattempo questa lezione è stata modificata altrove: riaprila e ripeti la modifica.', de: 'Diese Lektion wurde inzwischen an anderer Stelle geändert. Öffne sie erneut und wiederhole die Bearbeitung.' },
    'admin.discard': { en: 'Discard', hr: 'Odbaci', it: 'Scarta', de: 'Verwerfen' },
    'admin.discardTitle': { en: 'Discard changes?', hr: 'Odbaciti promjene?', it: 'Scartare le modifiche?', de: 'Änderungen verwerfen?' },
    'admin.discardMsg': { en: 'All unpublished changes to this lesson will be lost.', hr: 'Sve neobjavljene promjene ove lekcije bit će izgubljene.', it: 'Tutte le modifiche non pubblicate a questa lezione andranno perse.', de: 'Alle noch nicht veröffentlichten Änderungen an dieser Lektion gehen verloren.' },
    // F4.4 — quiz editing
    'admin.flashcards': { en: 'Flashcards', hr: 'Kartice', it: 'Flashcard', de: 'Lernkarten' },
    'admin.quiz': { en: 'Quiz', hr: 'Kviz', it: 'Quiz', de: 'Quiz' },
    'admin.noContent': { en: 'No flashcards or quiz in this lesson.', hr: 'Nema kartica ni kviza u ovoj lekciji.', it: 'Nessuna flashcard o quiz in questa lezione.', de: 'In dieser Lektion gibt es keine Lernkarten und kein Quiz.' },
    'admin.editQuiz': { en: 'Edit quiz question', hr: 'Uredi kviz pitanje', it: 'Modifica domanda del quiz', de: 'Quizfrage bearbeiten' },
    'admin.options': { en: 'Options (pick the correct one)', hr: 'Odgovori (odaberi točan)', it: 'Opzioni (scegli quella giusta)', de: 'Optionen (wähle die richtige aus)' },
    'admin.addOption': { en: 'Add option', hr: 'Dodaj odgovor', it: 'Aggiungi opzione', de: 'Option hinzufügen' },
    'admin.removeOption': { en: 'Remove option', hr: 'Ukloni odgovor', it: 'Rimuovi opzione', de: 'Option entfernen' },
    'admin.correct': { en: 'Correct', hr: 'Točan', it: 'Giusta', de: 'Richtig' },
    'admin.quizSaveOk': { en: 'Quiz question saved.', hr: 'Kviz pitanje spremljeno.', it: 'Domanda del quiz salvata.', de: 'Quizfrage gespeichert.' },
    'admin.quizEmptyErr': { en: 'Question and all options must not be empty.', hr: 'Pitanje i svi odgovori ne smiju biti prazni.', it: 'La domanda e tutte le opzioni non possono essere vuote.', de: 'Die Frage und alle Optionen dürfen nicht leer sein.' },
    'admin.quizCountErr': { en: 'A question needs 2–6 options.', hr: 'Pitanje treba 2–6 odgovora.', it: 'Una domanda ha bisogno di 2-6 opzioni.', de: 'Eine Frage braucht 2 bis 6 Optionen.' },
    'admin.quizCorrectErr': { en: 'Pick which option is correct.', hr: 'Odaberi koji je odgovor točan.', it: 'Scegli quale opzione è quella giusta.', de: 'Wähle die richtige Option aus.' },
    // F4.4 — fill-in-the-blank editing
    'admin.fill': { en: 'Fill blanks', hr: 'Dopune', it: 'Completa gli spazi', de: 'Lücken füllen' },
    'admin.editFill': { en: 'Edit fill-in-the-blank', hr: 'Uredi dopunjavanje', it: 'Modifica completamento', de: 'Lückentext bearbeiten' },
    'admin.sentence': { en: 'Sentence', hr: 'Rečenica', it: 'Frase', de: 'Satz' },
    'admin.insertBlank': { en: 'Insert blank', hr: 'Ubaci prazninu', it: 'Inserisci spazio vuoto', de: 'Lücke einfügen' },
    'admin.insertBlankHint': { en: 'Select a word — it becomes the blank and the answer.', hr: 'Označi riječ — postaje praznina i odgovor.', it: 'Seleziona una parola: diventa lo spazio vuoto e la risposta.', de: 'Wähle ein Wort aus: Es wird zur Lücke und zur Antwort.' },
    'admin.fillEmptyErr': { en: 'Sentence and answer must not be empty.', hr: 'Rečenica i odgovor ne smiju biti prazni.', it: 'La frase e la risposta non possono essere vuote.', de: 'Satz und Antwort dürfen nicht leer sein.' },
    'admin.fillBlankErr': { en: 'The sentence needs a blank — select a word and press the button.', hr: 'Rečenici treba praznina — označi riječ i pritisni gumb.', it: 'La frase ha bisogno di uno spazio vuoto: seleziona una parola e premi il pulsante.', de: 'Der Satz braucht eine Lücke: Wähle ein Wort aus und drücke auf den Button.' },
    'admin.fillAnswerCountErr': { en: 'Every blank needs its own answer.', hr: 'Svaka praznina treba svoj odgovor.', it: 'Ogni spazio vuoto ha bisogno di una risposta.', de: 'Jede Lücke braucht ihre eigene Antwort.' },
    'admin.fillSaveOk': { en: 'Sentence saved.', hr: 'Rečenica spremljena.', it: 'Frase salvata.', de: 'Satz gespeichert.' },
    // F4.4 — learn editing
    'admin.learn': { en: 'Learn', hr: 'Učenje', it: 'Impara', de: 'Lernen' },
    'admin.editLearn': { en: 'Edit learn content', hr: 'Uredi sadržaj učenja', it: 'Modifica contenuto di studio', de: 'Lerninhalte bearbeiten' },
    'admin.learnTitle': { en: 'Title (optional)', hr: 'Naslov (nije obavezno)', it: 'Titolo (facoltativo)', de: 'Titel (optional)' },
    'admin.learnContent': { en: 'Content (HTML)', hr: 'Sadržaj (HTML)', it: 'Contenuto (HTML)', de: 'Inhalt (HTML)' },
    'admin.learnEmptyErr': { en: 'Content must not be empty.', hr: 'Sadržaj ne smije biti prazan.', it: 'Il contenuto non può essere vuoto.', de: 'Der Inhalt darf nicht leer sein.' },
    'admin.learnSaveOk': { en: 'Learn content saved.', hr: 'Sadržaj učenja spremljen.', it: 'Contenuto di studio salvato.', de: 'Lerninhalte gespeichert.' },

    // Home tab
    'home.welcome': { en: '🎓 Welcome to Sokrat Study', hr: '🎓 Dobrodošli u Sokrat Study', it: '🎓 Benvenuto su Sokrat Study', de: '🎓 Willkommen bei Sokrat Study' },
    'home.subtitle': { en: 'Your interactive study guide', hr: 'Tvoj interaktivni vodič za učenje', it: 'La tua guida di studio interattiva', de: 'Dein interaktiver Lernbegleiter' },
    'home.guideTo': { en: 'Your interactive guide to', hr: 'Tvoj interaktivni vodič za', it: 'La tua guida interattiva a', de: 'Dein interaktiver Leitfaden zu' },
    'home.stat.questions': { en: 'Questions', hr: 'Pitanja', it: 'Domande', de: 'Fragen' },
    'home.stat.categories': { en: 'Categories', hr: 'Kategorija', it: 'Categorie', de: 'Kategorien' },
    'home.stat.bestScore': { en: 'Best Score', hr: 'Najbolji rezultat', it: 'Miglior punteggio', de: 'Bestes Ergebnis' },
    'home.stat.streak': { en: 'Day Streak', hr: 'Niz dana', it: 'Giorni di fila', de: 'Tage in Folge' },
    'home.chooseCategory': { en: '📚 Choose a category to study', hr: '📚 Odaberi kategoriju za učenje', it: '📚 Scegli una categoria da studiare', de: '📚 Wähle eine Kategorie zum Lernen aus' },
    // BUG-056: toast kategorije. Do popravka je bio zakucan engleski (`Category: …`) i bio je
    // JEDINA posljedica klika — izbor nije čitao nijedan mod. Sad potvrđuje stvarno suženje,
    // a druga poruka je potrebna jer se ponovnim klikom izbor poništava.
    'home.categoryOn': { en: 'Category:', hr: 'Kategorija:', it: 'Categoria:', de: 'Kategorie:' },
    'home.categoryOff': { en: 'All categories', hr: 'Sve kategorije', it: 'Tutte le categorie', de: 'Alle Kategorien' },
    // Vidljiv put natrag na cijelu lekciju — kartica „Sve" i prvi čip u traci Učenja dijele
    // isti ključ jer su ista odluka na dva ekrana.
    'home.categoryAll': { en: 'All', hr: 'Sve', it: 'Tutte', de: 'Alle' },
    'home.quickStart': { en: '🚀 Quick Start', hr: '🚀 Brzi početak', it: '🚀 Inizio rapido', de: '🚀 Schnellstart' },
    'home.quickQuiz': { en: 'Quick Quiz (10 questions)', hr: 'Brzi kviz (10 pitanja)', it: 'Quiz veloce (10 domande)', de: 'Schnellquiz (10 Fragen)' },
    'home.allFlashcards': { en: 'Flashcards', hr: 'Kartice', it: 'Flashcard', de: 'Lernkarten' },
    'home.startLearning': { en: 'Start Learning', hr: 'Započni učenje', it: 'Inizia a studiare', de: 'Mit dem Lernen beginnen' },

    // Learn
    'learn.title': { en: 'Learn - Complete Material', hr: 'Učenje – cjelovito gradivo', it: 'Impara - Materiale completo', de: 'Lernen: das gesamte Material' },
    'learn.imageClose': { en: 'Close image viewer', hr: 'Zatvori prikaz slike', it: 'Chiudi il visualizzatore di immagini', de: 'Bildbetrachter schließen' },
    // F3/2 cigla 4b: ime slike u gradivu (čitač ekrana) i opis slike koja ga nema (natpis preglednika).
    'learn.openImage': { en: 'Open image: {alt}', hr: 'Otvori sliku: {alt}', it: 'Apri immagine: {alt}', de: 'Bild öffnen: {alt}' },
    'learn.image': { en: 'Learn image', hr: 'Slika', it: 'Immagine della lezione', de: 'Bild zur Lektion' },
    'learn.noContent': { en: 'No content available. Please select a lesson.', hr: 'Nema sadržaja. Odaberi lekciju.', it: 'Nessun contenuto disponibile. Seleziona una lezione.', de: 'Es sind keine Inhalte verfügbar. Bitte wähle eine Lektion aus.' },
    'learn.noCategories': { en: 'No categories found in this lesson.', hr: 'U ovoj lekciji još nema sadržaja.', it: 'Nessuna categoria trovata in questa lezione.', de: 'In dieser Lektion wurden keine Kategorien gefunden.' },

    // Flashcards
    'fc.title': { en: 'Flashcards', hr: 'Kartice', it: 'Flashcard', de: 'Lernkarten' },
    'fc.clickForAnswer': { en: 'Click for answer', hr: 'Klikni za odgovor', it: 'Clicca per la risposta', de: 'Klick für die Antwort' },
    'fc.tapForAnswer': { en: 'Tap for answer', hr: 'Dodirni za odgovor', it: 'Tocca per la risposta', de: 'Antippen für die Antwort' },
    'fc.noCards': { en: 'No Cards', hr: 'Nema kartica', it: 'Nessuna scheda', de: 'Keine Karten' },
    'fc.noCardsAvailable': { en: 'No flashcards available for this lesson.', hr: 'Za ovu lekciju nema kartica.', it: 'Nessuna flashcard disponibile per questa lezione.', de: 'Für diese Lektion sind keine Lernkarten verfügbar.' },
    'fc.trySelecting': { en: 'Try selecting a different lesson or category.', hr: 'Pokušaj odabrati drugu lekciju ili kategoriju.', it: "Prova a scegliere un'altra lezione o categoria.", de: 'Versuch doch mal, eine andere Lektion oder Kategorie auszuwählen.' },
    'fc.dontKnow': { en: "Don't Know", hr: 'Ne znam', it: 'Non lo so', de: 'Weiß ich nicht' },
    'fc.know': { en: 'Know', hr: 'Znam', it: 'Lo so', de: 'Weiß ich' },
    'fc.prev': { en: 'Previous card', hr: 'Prethodna kartica', it: 'Scheda precedente', de: 'Vorherige Karte' },   // a11y aria-label (F3 3E)
    'fc.next': { en: 'Next card', hr: 'Sljedeća kartica', it: 'Scheda successiva', de: 'Nächste Karte' },        // a11y aria-label (F3 3E)

    // Zajednički gumbi
    'common.previous': { en: 'Previous', hr: 'Prethodno', it: 'Indietro', de: 'Zurück' },
    'common.next': { en: 'Next', hr: 'Dalje', it: 'Avanti', de: 'Weiter' },
    'common.check': { en: 'Check', hr: 'Provjeri', it: 'Controlla', de: 'Prüfen' },
    'common.submit': { en: 'Submit', hr: 'Predaj', it: 'Invia', de: 'Absenden' },
    'common.restart': { en: 'Restart', hr: 'Ponovno', it: 'Ricomincia', de: 'Neustart' },
    'common.skip': { en: 'Skip', hr: 'Preskoči', it: 'Salta', de: 'Überspringen' },
    'common.hint': { en: 'Hint', hr: 'Pomoć', it: 'Suggerimento', de: 'Hinweis' },
    'common.correct': { en: 'Correct', hr: 'Točno', it: 'Giusto', de: 'Richtig' },
    'common.wrong': { en: 'Wrong', hr: 'Netočno', it: 'Sbagliato', de: 'Falsch' },
    'common.cancel': { en: 'Cancel', hr: 'Odustani', it: 'Annulla', de: 'Abbrechen' },
    'common.confirm': { en: 'Confirm', hr: 'Potvrdi', it: 'Conferma', de: 'Bestätigen' },
    // Service Worker update-flow (F3 3A.3) — toast s klik-akcijom
    'sw.updateReady': { en: 'New version is ready — tap to update', hr: 'Nova verzija je spremna — dodirni za nadogradnju', it: 'Nuova versione pronta: tocca per aggiornare', de: 'Neue Version bereit: zum Aktualisieren antippen' },
    // a11y (F3 3E) — aria-label za skrolabilne learn tablice
    'a11y.scrollTable': { en: 'Table — scroll horizontally to see more', hr: 'Tablica — skrolaj vodoravno za više', it: 'Tabella: scorri in orizzontale per vedere il resto', de: 'Tabelle: horizontal scrollen, um mehr zu sehen' },
    // a11y (F3 3E.2) — landmark labela za statistike na landingu
    'a11y.heroStats': { en: 'Key statistics', hr: 'Ključne statistike', it: 'Statistiche principali', de: 'Wichtige Kennzahlen' },

    // Quiz
    'quiz.title': { en: 'Quiz Mode', hr: 'Način kviza', it: 'Modalità quiz', de: 'Quiz-Modus' },
    'quiz.empty': { en: 'No quiz questions yet.', hr: 'Još nema pitanja za kviz.', it: 'Ancora nessuna domanda del quiz.', de: 'Noch keine Quizfragen.' },
    'fill.empty': { en: 'No fill-in questions yet.', hr: 'Još nema pitanja za dopunjavanje.', it: 'Ancora nessun esercizio da completare.', de: 'Noch keine Lückentexte.' },
    'study.emptyEdit': { en: 'Open the editor', hr: 'Otvori uređivač', it: "Apri l'editor", de: 'Öffne den Editor' },
    'quiz.subtitle': { en: 'Test your knowledge!', hr: 'Provjeri svoje znanje!', it: 'Metti alla prova ciò che sai!', de: 'Teste dein Wissen!' },
    'quiz.numQuestions': { en: 'Number of questions:', hr: 'Broj pitanja:', it: 'Numero di domande:', de: 'Anzahl der Fragen:' },
    'quiz.opt.5': { en: '5 questions', hr: '5 pitanja', it: '5 domande', de: '5 Fragen' },
    'quiz.opt.10': { en: '10 questions', hr: '10 pitanja', it: '10 domande', de: '10 Fragen' },
    'quiz.opt.20': { en: '20 questions', hr: '20 pitanja', it: '20 domande', de: '20 Fragen' },
    'quiz.opt.all': { en: 'All questions', hr: 'Sva pitanja', it: 'Tutte le domande', de: 'Alle Fragen' },
    'quiz.categoryLabel': { en: 'Category:', hr: 'Kategorija:', it: 'Categoria:', de: 'Kategorie:' },
    'quiz.start': { en: 'Start Quiz', hr: 'Pokreni kviz', it: 'Inizia il quiz', de: 'Quiz starten' },
    'quiz.reviewWrong': { en: 'Review Wrong Answers', hr: 'Pregled netočnih odgovora', it: 'Rivedi le risposte sbagliate', de: 'Falsche Antworten überprüfen' },
    'quiz.tryAgain': { en: 'Try Again', hr: 'Pokušaj ponovno', it: 'Riprova', de: 'Nochmal versuchen' },
    'quiz.newQuiz': { en: 'New Quiz', hr: 'Novi kviz', it: 'Nuovo quiz', de: 'Neues Quiz' },
    'quiz.correct': { en: 'Correct!', hr: 'Točno!', it: 'Giusto!', de: 'Richtig!' },
    'quiz.incorrect': { en: 'Incorrect', hr: 'Netočno', it: 'Sbagliato', de: 'Falsch' },
    'quiz.question': { en: 'Question', hr: 'Pitanje', it: 'Domanda', de: 'Frage' },
    'quiz.review.question': { en: 'Question:', hr: 'Pitanje:', it: 'Domanda:', de: 'Frage:' },
    'quiz.review.yourAnswer': { en: 'Your answer:', hr: 'Tvoj odgovor:', it: 'La tua risposta:', de: 'Deine Antwort:' },
    'quiz.review.correctAnswer': { en: 'Correct answer:', hr: 'Točan odgovor:', it: 'Risposta corretta:', de: 'Richtige Antwort:' },
    'quiz.time': { en: 'Time', hr: 'Vrijeme', it: 'Tempo', de: 'Zeit' },
    // Quiz rezultat — naslovi/poruke po postotku (EN = ORIGINALNI tekst → EN nepromijenjen)
    'quiz.res.perfect.t': { en: 'Excellent!', hr: 'Izvrsno!', it: 'Ottimo!', de: 'Ausgezeichnet!' },
    'quiz.res.perfect.m': { en: 'Perfect knowledge!', hr: 'Savršeno znanje!', it: 'Conoscenza perfetta!', de: 'Perfektes Wissen!' },
    'quiz.res.great.t': { en: 'Great!', hr: 'Sjajno!', it: 'Bravo!', de: 'Klasse!' },
    'quiz.res.great.m': { en: 'Very good!', hr: 'Vrlo dobro!', it: 'Molto bene!', de: 'Sehr gut!' },
    'quiz.res.good.t': { en: 'Good!', hr: 'Dobro!', it: 'Bene!', de: 'Gut!' },
    'quiz.res.good.m': { en: 'Keep practicing!', hr: 'Nastavi vježbati!', it: 'Continua a esercitarti!', de: 'Übe weiter!' },
    'quiz.res.ok.t': { en: 'Need more study', hr: 'Treba još učenja', it: "Serve ancora un po' di studio", de: 'Lerne noch etwas mehr' },
    'quiz.res.ok.m': { en: 'Review the material and try again!', hr: 'Ponovi gradivo i pokušaj opet!', it: 'Ripassa il materiale e riprova!', de: 'Geh den Stoff noch mal durch und versuch’s noch einmal!' },

    // Fill
    'fill.title': { en: 'Fill in the Blank', hr: 'Dopuni prazninu', it: 'Completa gli spazi', de: 'Lückentext' },
    'fill.placeholder': { en: 'Type your answer...', hr: 'Upiši svoj odgovor...', it: 'Scrivi la tua risposta...', de: 'Gib deine Antwort ein...' },
    'fill.blankLabel': { en: 'Blank', hr: 'Praznina', it: 'Spazio vuoto', de: 'Lücke' },
    'fill.correctAnswerLabel': { en: 'Correct answer:', hr: 'Točan odgovor:', it: 'Risposta giusta:', de: 'Richtige Antwort:' },
    'fill.correct': { en: 'Correct!', hr: 'Točno!', it: 'Giusto!', de: 'Richtig!' },
    'fill.wrong': { en: 'Wrong!', hr: 'Netočno!', it: 'Sbagliato!', de: 'Falsch!' },
    'fill.completed': { en: 'You completed all Fill-in-the-blank questions!', hr: 'Riješio si sva pitanja Dopuni prazninu!', it: 'Hai completato tutte le domande da completare!', de: 'Du hast alle Lückentexte gelöst!' },

    // Progress
    'prog.title': { en: 'Your Progress', hr: 'Tvoj napredak', it: 'I tuoi progressi', de: 'Dein Fortschritt' },
    'prog.overall': { en: 'Overall Progress', hr: 'Ukupan napredak', it: 'Progresso complessivo', de: 'Gesamtfortschritt' },
    'prog.learned': { en: 'learned', hr: 'naučeno', it: 'imparato', de: 'gelernt' },
    'prog.avgScore': { en: 'Average score:', hr: 'Prosječan rezultat:', it: 'Punteggio medio:', de: 'Durchschnittliches Ergebnis:' },
    'prog.totalQuizzes': { en: 'Total quizzes:', hr: 'Ukupno kvizova:', it: 'Quiz svolti:', de: 'Gesamtzahl der Quizze:' },
    'prog.accuracy': { en: 'Accuracy:', hr: 'Točnost:', it: 'Precisione:', de: 'Genauigkeit:' },
    'prog.solved': { en: 'Solved:', hr: 'Riješeno:', it: 'Risolti:', de: 'Gelöst:' },
    'prog.completed': { en: 'Completed:', hr: 'Završeno:', it: 'Completati:', de: 'Abgeschlossen:' },
    'prog.attempts': { en: 'Attempts:', hr: 'Pokušaja:', it: 'Tentativi:', de: 'Versuche:' },
    'prog.avgBest': { en: 'Avg best score:', hr: 'Prosj. najbolji rezultat:', it: 'Media dei migliori punteggi:', de: 'Durchschnitt der besten Ergebnisse:' },
    'prog.byCategory': { en: 'Progress by Category', hr: 'Napredak po kategoriji', it: 'Progressi per categoria', de: 'Fortschritt nach Kategorie' },
    'prog.history': { en: 'Study History', hr: 'Povijest učenja', it: 'Cronologia di studio', de: 'Lernverlauf' },
    'prog.reset': { en: 'Reset Progress', hr: 'Poništi napredak', it: 'Azzera i progressi', de: 'Fortschritt zurücksetzen' },

    // Exercises
    'ex.subtitle': { en: 'Interactive, auto-graded practice problems.', hr: 'Interaktivni zadaci s automatskim ocjenjivanjem.', it: 'Esercizi interattivi, corretti in automatico.', de: 'Interaktive Übungsaufgaben mit automatischer Bewertung.' },
    'ex.empty': { en: 'No exercises yet for this lesson.', hr: 'Za ovu lekciju još nema vježbi.', it: 'Ancora nessun esercizio per questa lezione.', de: 'Für diese Lektion gibt es noch keine Übungen.' },

    // Slijepa karta (F3/2) — sučelje; imena mjesta su gradivo i ne prevode se (ADR-012).
    // `{…}` popunjava `js/blind-map.js` kroz `.replace`.
    'map.title': { en: 'Blind Map', hr: 'Slijepa karta', it: 'Mappa muta', de: 'Stumme Karte' },
    'map.heading': { en: 'Interactive Blind Map', hr: 'Interaktivna slijepa karta', it: 'Mappa muta interattiva', de: 'Interaktive stumme Karte' },
    'map.intro': { en: 'Click on the map to find the requested location', hr: 'Klikni na karti i pronađi traženo mjesto', it: 'Clicca sulla mappa per trovare il luogo richiesto', de: 'Klick auf die Karte, um den gewünschten Ort zu finden' },
    'map.level.cities': { en: 'Cities', hr: 'Gradovi', it: 'Città', de: 'Städte' },
    'map.level.islands': { en: 'Islands', hr: 'Otoci', it: 'Isole', de: 'Inseln' },
    'map.level.nationalParks': { en: 'National Parks', hr: 'Nacionalni parkovi', it: 'Parchi nazionali', de: 'Nationalparks' },
    'map.level.natureParks': { en: 'Nature Parks', hr: 'Parkovi prirode', it: 'Parchi naturali', de: 'Naturparks' },
    'map.level.regions': { en: 'Regions', hr: 'Regije', it: 'Regioni', de: 'Regionen' },
    'map.task': { en: 'Click on the location of:', hr: 'Pokaži na karti:', it: 'Clicca sulla posizione di:', de: 'Klicke auf den Ort:' },
    'map.noSelection': { en: 'No location selected', hr: 'Nijedno mjesto nije odabrano', it: 'Nessun luogo selezionato', de: 'Kein Ort ausgewählt' },
    'map.clicked': { en: 'Clicked: X={x}, Y={y}', hr: 'Odabrano: X={x}, Y={y}', it: 'Hai cliccato: X={x}, Y={y}', de: 'Angeklickt: X={x}, Y={y}' },
    'map.clear': { en: 'Clear', hr: 'Poništi', it: 'Cancella', de: 'Zurücksetzen' },
    'map.progress': { en: 'Progress:', hr: 'Napredak:', it: 'Progresso:', de: 'Fortschritt:' },
    'map.score': { en: 'Score:', hr: 'Bodovi:', it: 'Punteggio:', de: 'Punkte:' },
    'map.pts': { en: 'pts', hr: 'bod.', it: 'pt', de: 'Pkt.' },
    'map.selectFirst': { en: 'Click on the map to select a location first', hr: 'Najprije klikni na karti i odaberi mjesto', it: 'Prima clicca sulla mappa per scegliere un luogo', de: 'Klicke zuerst auf die Karte, um einen Ort auszuwählen' },
    'map.correct': { en: "Correct! That's {name}!", hr: 'Točno! To je {name}!', it: 'Giusto! È {name}!', de: 'Richtig! Das ist {name}!' },
    'map.wrong': { en: "That's not right. {name} is elsewhere. ({n}px off)", hr: 'Nije točno. {name} je drugdje (promašaj {n} px).', it: 'Sbagliato. {name} è altrove. (a {n}px di distanza)', de: 'Das stimmt nicht. {name} ist woanders. ({n} px daneben)' },
    'map.finished': { en: 'Finished! {correct}/{total} correct ({pct}%). Score: {score}', hr: 'Gotovo! Točno {correct}/{total} ({pct} %). Bodovi: {score}', it: 'Finito! {correct}/{total} giuste ({pct}%). Punteggio: {score}', de: 'Fertig! {correct}/{total} richtig ({pct} %). Punktzahl: {score}' },
    'map.loading': { en: 'Loading map...', hr: 'Učitavanje karte…', it: 'Caricamento della mappa...', de: 'Karte wird geladen...' },
    'map.loadError': { en: 'Map could not be loaded', hr: 'Karta se nije mogla učitati', it: 'Impossibile caricare la mappa', de: 'Die Karte konnte nicht geladen werden' },

    // ===== Landing (chrome — marketing copy; EN = originalni tekst) =====
    'lnav.subjects': { en: 'Subjects', hr: 'Predmeti', it: 'Materie', de: 'Fächer' },
    // `lnav.how` / `lnav.modes` / `lnav.about` obrisani u C2 zajedno sa sidrenim linkovima i
    // sekcijama „How it works" / „Study modes" na koje su pokazivali. Ključ koji nitko ne
    // čita je mrtav kod, ne rezerva (ADR-027).
    // ⚠️ Rječnik je presuđen u ADR-026: korisnikovo je „materijal", a „gradivo" = JAVNI katalog.
    // Ne piši „Moje gradivo" — to bi značilo suprotno od onoga što stranica pokazuje.
    'lnav.materials': { en: 'My materials', hr: 'Moji materijali', it: 'I miei materiali', de: 'Meine Materialien' },
    'cta.start.lower': { en: 'Start studying', hr: 'Počni učiti', it: 'Inizia a studiare', de: 'Jetzt lernen' },
    'auth.signIn': { en: 'Sign in', hr: 'Prijava', it: 'Accedi', de: 'Anmelden' },
    // ── HERO ──────────────────────────────────────────────────────────────
    // ⚠️ Tekst više NE spominje FMTU ni godine studija (Leon, 2026-08-12: „zbog UGC-a
    // platformu gradimo za sve"). Naslov tvrdi jednu mehaniku, a prikaz ispod je dokazuje.
    'hero.kicker': { en: 'Any subject · any language', hr: 'Bilo koje gradivo · bilo koji jezik', it: 'Qualsiasi materia · qualsiasi lingua', de: 'Jedes Fach · jede Sprache' },
    // ⚠️ Naslov POKRIVA OBA IZVORA gradiva (spec §7.13). „Napiši jednom" je bilo obećanje
    // UGC-a, kao što je „Nađi svoj predmet" obećanje kataloga — svaka od te dvije verzije
    // pola posjetitelja odmah isključi. Odakle gradivo dolazi je detalj nabave; proizvod
    // je pretvorba, i nju naslov imenuje.
    'hero.title.a': { en: 'Any material.', hr: 'Bilo koje gradivo.', it: 'Qualsiasi materiale.', de: 'Beliebiges Material.' },
    'hero.title.b': { en: 'Learn it ', hr: 'Uči na ', it: 'Impara in ', de: 'Lerne es auf ' },
    'hero.title.mark': { en: 'four ways', hr: 'četiri načina', it: 'quattro modi', de: 'vier Arten' },
    'hero.title.c': { en: '.', hr: '.', it: '.', de: '.' },
    // ⚠️ T5 · SKRAĆENO SA 135 NA 72 ZNAKA, I TO NIJE ŠTEDNJA NEGO BRISANJE DUPLIKATA.
    // Prva polovica („uzmi gotovo ili napiši svoje") stajala je DOSLOVNO u opisu prvih
    // vrata ispod, a druga je nabrajala četiri načina koje naslov IMENUJE i koje sekcija
    // niže POKAZUJE na pravoj lekciji — prvi ekran je istu stvar govorio tri puta. Ostalo
    // je ono što nigdje drugdje ne piše: da se ne pripremaju ručno. Mjereno na 320 px:
    // pet redaka → dva, i tek time vrata ulaze u prvi ekran (spec §9.12).
    'hero.sub': {
        en: 'Nothing to prepare — the cards, the quiz and the blanks write themselves.',
        hr: 'Ništa ne pripremaš — kartice, kviz i dopune nastaju sami.',
        it: 'Niente da preparare: schede, quiz e spazi da completare si scrivono da soli.',
        de: 'Du musst nichts vorbereiten: Karten, Quiz und Lückentexte schreiben sich von selbst.'
    },


    // ── DVOJE VRATA ───────────────────────────────────────────────────────
    'door.study.t': { en: 'Start studying', hr: 'Kreni učiti', it: 'Inizia a studiare', de: 'Jetzt lernen' },
    'door.study.d': { en: 'Pick your own material, or something ready from the catalog.', hr: 'Odaberi svoje gradivo ili gotovo iz kataloga.', it: 'Scegli un tuo materiale o qualcosa di già pronto dal catalogo.', de: 'Such dir dein eigenes Material aus oder wähle etwas Fertiges aus dem Katalog.' },
    'door.study.m': { en: ' subjects ready', hr: ' predmeta spremno', it: ' materie pronte', de: ' Fächer bereit' },
    'door.make.t': { en: 'Make your own', hr: 'Napravi svoje', it: 'Crea il tuo', de: 'Eigenes erstellen' },
    'door.make.d': { en: 'From your notes to flashcards in a few minutes.', hr: 'Od bilježaka do kartica u nekoliko minuta.', it: 'Dai tuoi appunti alle flashcard in pochi minuti.', de: 'In wenigen Minuten von deinen Notizen zu Lernkarten.' },
    // F3/1 (Leon, 16.09.): do tada „private until you share it" — obećanje dijeljenja koje ne postoji (PRD §7).
    'door.make.m': { en: 'Editor · private to you', hr: 'Editor · vidljivo samo tebi', it: 'Editor · privato, solo tuo', de: 'Editor · nur für dich' },
    'hero.ai.q': { en: 'Use Claude or ChatGPT?', hr: 'Koristiš Claude ili ChatGPT?', it: 'Usi Claude o ChatGPT?', de: 'Nutzt du Claude oder ChatGPT?' },
    'hero.ai.a': { en: 'Connect it — it builds the material from your notes.', hr: 'Poveži ga — on ti od bilježaka napravi materijal.', it: 'Collegalo: crea il materiale a partire dai tuoi appunti.', de: 'Verbinde es: Die KI erstellt das Material aus deinen Notizen.' },

    // ── KATALOG + ČINJENICE ───────────────────────────────────────────────
    'cat.title': { en: 'Or start from the catalog', hr: 'Ili kreni iz kataloga', it: 'Oppure parti dal catalogo', de: 'Oder fang mit dem Katalog an' },
    'cat.sub': { en: 'Complete subjects, already written — open one and study in seconds.', hr: 'Gotovi predmeti, već napisani — otvori i uči u nekoliko sekundi.', it: 'Materie complete, già scritte: aprine una e studia in pochi secondi.', de: 'Fertige Fächer, schon geschrieben: Öffne eines und lerne in Sekunden.' },
    'cat.search': { en: 'Search subjects', hr: 'Traži predmet', it: 'Cerca materie', de: 'Fächer suchen' },
    'cat.program': { en: 'Programme', hr: 'Program', it: 'Corso di studi', de: 'Studiengang' },
    'cat.all': { en: 'All', hr: 'Svi', it: 'Tutti', de: 'Alle' },
    'cat.none': { en: 'No subject matches that.', hr: 'Nijedan predmet ne odgovara.', it: 'Nessuna materia corrisponde.', de: 'Kein Fach passt dazu.' },
    // ➕ posljednja pločica — jedina koja kaže da katalog nije zatvoren popis (§7.13).
    'cat.make.t': { en: 'Your subject', hr: 'Tvoj predmet', it: 'La tua materia', de: 'Dein Fach' },
    'cat.make.d': { en: "Not on the list? Write it yourself.", hr: 'Nema ga na popisu? Napiši ga sam.', it: "Non è nell'elenco? Scrivila tu.", de: 'Nicht auf der Liste? Schreib es selbst.' },

    // ③ Svoje gradivo — puna sekcija (§7.13). Primjeri su NAMJERNO izvan fakulteta.
    'own.title': { en: 'Or write your own', hr: 'Ili napiši svoje', it: 'Oppure scrivi il tuo', de: 'Oder schreib dein eigenes' },
    'own.sub': {
      en: 'Anything you study — a law course, a language, your driving test. If you can write it down, you can study it here.',
      hr: 'Bilo što što učiš — kolegij prava, jezik, vozački ispit. Ako to možeš zapisati, ovdje to možeš i učiti.',
      it: 'Qualsiasi cosa tu studi: un corso di diritto, una lingua, la teoria per la patente. Se riesci a scriverla, puoi studiarla qui.',
      de: 'Alles, was du lernst: ein Jurakurs, eine Sprache, deine Führerscheinprüfung. Wenn du es aufschreiben kannst, kannst du es hier lernen.'
    },
    'own.s1.t': { en: 'Write it down', hr: 'Zapiši', it: 'Scrivilo', de: 'Schreib es auf' },
    'own.s1.d': {
      en: 'Paste your notes or type them straight in. Sections, images, tables and formulas all fit.',
      hr: 'Zalijepi bilješke ili piši izravno. Sekcije, slike, tablice i formule sve stanu.',
      it: 'Incolla i tuoi appunti o scrivili direttamente qui. Sezioni, immagini, tabelle e formule ci stanno tutte.',
      de: 'Füge deine Notizen ein oder tippe sie direkt ein. Abschnitte, Bilder, Tabellen und Formeln passen alle rein.'
    },
    'own.s2.t': { en: 'Add cards and questions', hr: 'Dodaj kartice i pitanja', it: 'Aggiungi schede e domande', de: 'Karten und Fragen hinzufügen' },
    'own.s2.d': {
      en: 'Flashcards, quiz questions and fill-in-the-blanks live next to the material they came from.',
      hr: 'Kartice, kviz-pitanja i dopune stoje uz gradivo iz kojeg su nastali.',
      it: 'Flashcard, domande del quiz e spazi da completare stanno accanto al materiale da cui nascono.',
      de: 'Lernkarten, Quizfragen und Lückentexte befinden sich direkt neben dem Material, aus dem sie stammen.'
    },
    'own.s3.t': { en: 'Study it four ways', hr: 'Uči na četiri načina', it: 'Studialo in quattro modi', de: 'Lerne auf vier Arten' },
    'own.s3.d': {
      en: 'The same four modes as every subject in the catalog. Progress is saved and synced.',
      hr: 'Ista četiri moda kao i svaki predmet u katalogu. Napredak se sprema i sinkronizira.',
      it: 'Le stesse quattro modalità di ogni materia del catalogo. I progressi vengono salvati e sincronizzati.',
      de: 'Die gleichen vier Modi wie bei jedem Fach im Katalog. Der Fortschritt wird gespeichert und synchronisiert.'
    },
    'own.shelf': {
      en: 'For example, a shelf that has nothing to do with any faculty:',
      hr: 'Na primjer, polica koja nema veze ni s jednim fakultetom:',
      it: "Per esempio, uno scaffale che non c'entra niente con nessuna facoltà:",
      de: 'Zum Beispiel ein Regal, das mit keiner Fakultät etwas zu tun hat:'
    },
    'own.ex1': { en: 'Roman Law', hr: 'Rimsko pravo', it: 'Diritto romano', de: 'Römisches Recht' },
    'own.ex2': { en: 'German B1', hr: 'Njemački B1', it: 'Tedesco B1', de: 'Deutsch B1' },
    'own.ex3': { en: 'Anatomy', hr: 'Anatomija', it: 'Anatomia', de: 'Anatomie' },
    'own.ex4': { en: 'Driving theory', hr: 'Vozački ispit', it: 'Teoria della patente', de: 'Führerscheintheorie' },
    'own.cta': { en: 'Make your own material', hr: 'Napravi svoj materijal', it: 'Crea il tuo materiale', de: 'Erstelle dein eigenes Material' },

    // ⑤ Četiri načina. NASLOVI MODOVA NAMJERNO KORISTE `nav.*` KLJUČEVE (Learn/
    // Flashcards/Quiz/Fill) — preimenuje li se mod, landing se mijenja s njim i ne
    // ostaje jedini ekran sa starim imenom. Ovdje su samo OPISI.
    'modes.title': { en: 'The four ways', hr: 'Četiri načina', it: 'I quattro modi', de: 'Die vier Arten' },
    'modes.sub': {
      en: 'Every subject — from the catalog or your own — opens in all four. Nothing to set up.',
      hr: 'Svaki predmet — iz kataloga ili tvoj — otvara se u sva četiri. Ništa se ne podešava.',
      it: "Ogni materia, del catalogo o tua, si apre in tutti e quattro. Non c'è nulla da configurare.",
      de: 'Jedes Fach, ob aus dem Katalog oder von dir, lässt sich in allen vier öffnen. Es muss nichts eingerichtet werden.'
    },
    'modes.learn.d': { en: 'The material itself — sections, images, tables, formulas.', hr: 'Samo gradivo — sekcije, slike, tablice, formule.', it: 'Il materiale vero e proprio: sezioni, immagini, tabelle, formule.', de: 'Das Material selbst: Abschnitte, Bilder, Tabellen, Formeln.' },
    'modes.cards.d': { en: 'Question on one side, answer on the other. Short by design.', hr: 'Pitanje s jedne strane, odgovor s druge. Kratko po pravilu.', it: "Da una parte la domanda, dall'altra la risposta. Brevi per scelta.", de: 'Auf der einen Seite die Frage, auf der anderen die Antwort. Absichtlich kurz gehalten.' },
    'modes.quiz.d': { en: 'Multiple choice, scored, with the reason behind each answer.', hr: 'Višestruki izbor, s bodovima i obrazloženjem svakog odgovora.', it: 'Scelta multipla, con punteggio e la spiegazione dietro ogni risposta.', de: 'Multiple-Choice-Fragen, mit Punktwertung und Begründung für jede Antwort.' },
    'modes.fill.d': { en: 'Type the missing term. Harder than recognising it in a list.', hr: 'Upiši pojam koji nedostaje. Teže nego prepoznati ga na popisu.', it: 'Scrivi il termine mancante. Più difficile che riconoscerlo in un elenco.', de: 'Gib den fehlenden Begriff ein. Das ist schwieriger, als ihn in einer Liste zu erkennen.' },

    // ⑥ MCP — ⚠️ BUDUĆE VRIJEME NAMJERNO. MCP ne postoji (ADR-030 ②: pristup nije
    // presuđen). Kad proradi: makni `mcp.soon`, prebaci u sadašnje vrijeme.
    'mcp.soon': { en: 'Coming soon', hr: 'Uskoro', it: 'In arrivo', de: 'Demnächst verfügbar' },
    'mcp.title': { en: 'Your own AI will write it for you', hr: 'Tvoj AI će ti ga napisati', it: 'La tua IA lo scriverà per te', de: 'Deine eigene KI schreibt das für dich' },
    'mcp.sub': {
      en: 'Connect the assistant you already use. It will read a chapter, build the material, and put it on your shelf — then check how you are doing and fix what you keep missing.',
      hr: 'Spoji asistenta kojeg već koristiš. Pročitat će poglavlje, napraviti materijal i staviti ga na tvoju policu — pa provjeriti kako ti ide i popraviti ono što stalno griješiš.',
      it: "Collega l'assistente che già usi. Leggerà un capitolo, creerà il materiale e lo metterà sul tuo scaffale. Poi controllerà come stai andando e correggerà ciò che continui a sbagliare.",
      de: 'Verbinde den Assistenten, den du bereits nutzt. Er liest ein Kapitel, stellt das Material zusammen und legt es in dein Regal. Dann prüft er, wie du vorankommst, und korrigiert, was du immer wieder falsch machst.'
    },
    'mcp.note': {
      en: 'It will work on your own material only. The catalog stays as it is.',
      hr: 'Radit će samo na tvom gradivu. Katalog ostaje kakav jest.',
      it: "Lavorerà solo sul tuo materiale. Il catalogo resta com'è.",
      de: 'Das funktioniert nur mit deinem eigenen Material. Der Katalog bleibt so, wie er ist.'
    },
    'facts.free.b': { en: 'Free', hr: 'Besplatno', it: 'Gratis', de: 'Kostenlos' },
    'facts.free.t': { en: ' and ad-free', hr: ' i bez reklama', it: ' e senza pubblicità', de: ' und werbefrei' },
    'facts.offline.t': { en: 'Works ', hr: 'Radi ', it: 'Funziona ', de: 'Funktioniert ' },
    'facts.offline.b': { en: 'offline', hr: 'offline', it: 'offline', de: 'Offline' },
    'facts.progress.t': { en: 'Progress is ', hr: 'Napredak se ', it: 'I progressi sono ', de: 'Der Fortschritt wird ' },
    'facts.progress.b': { en: 'saved', hr: 'pamti', it: 'salvati', de: 'gespeichert' },
    'facts.private.t': { en: 'Your material stays ', hr: 'Tvoje gradivo je ', it: 'Il tuo materiale resta ', de: 'Dein Material bleibt ' },
    'facts.private.b': { en: 'private', hr: 'privatno', it: 'privato', de: 'privat' },
    // `stats.*`, `sec.*`, `how.*`, `mode.*`, `cta.title/sub` obrisani u C2: stats bar i
    // sekcije „How it works" / „Study modes" / završni CTA više ne postoje. Sve su TVRDILE
    // ono što živi prikaz u heroju POKAZUJE — a tri odlomka koja objašnjavaju proizvod su
    // sama po sebi priznanje da proizvod nije razumljiv.
    'footer.tagline': { en: 'Write your own study material, or use one that is ready. Free, for everyone.', hr: 'Napravi vlastito gradivo ili uzmi gotovo. Besplatno, za svakoga.', it: 'Scrivi il tuo materiale di studio oppure usa uno già pronto. Gratis, per tutti.', de: 'Erstelle dein eigenes Lernmaterial oder nutze ein vorgefertigtes. Kostenlos für alle.' },
    'footer.explore': { en: 'Explore', hr: 'Istraži', it: 'Esplora', de: 'Entdecken' },
    /* Jedina POVEZNICA na generirane stranice kataloga (`/predmeti.html`) iz aplikacije.
       Namjerno u podnožju, ne u traci: ADR-035 kaže da je katalog „početna zaliha, nikad
       naslov priče", pa ulaz iz tražilice ne smije postati naslov. Tražilici je dovoljna
       jedna poveznica + sitemap; čovjeku je hero i dalje UGC. */
    'footer.allSubjects': { en: 'All subjects', hr: 'Svi predmeti', it: 'Tutte le materie', de: 'Alle Fächer' },
    'footer.about': { en: 'About', hr: 'O nama', it: 'Informazioni', de: 'Über' },
    'footer.aboutUs': { en: 'About us', hr: 'O nama', it: 'Chi siamo', de: 'Über uns' },
    'footer.contact': { en: 'Contact', hr: 'Kontakt', it: 'Contatti', de: 'Kontakt' },
    'footer.faq': { en: 'FAQ', hr: 'Česta pitanja', it: 'Domande frequenti', de: 'FAQ' },
    'footer.legal': { en: 'Legal', hr: 'Pravno', it: 'Note legali', de: 'Rechtliches' },
    'footer.privacy': { en: 'Privacy Policy', hr: 'Pravila privatnosti', it: 'Informativa sulla privacy', de: 'Datenschutzerklärung' },
    'footer.terms': { en: 'Terms of Use', hr: 'Uvjeti korištenja', it: "Condizioni d'uso", de: 'Nutzungsbedingungen' },
    'footer.cookies': { en: 'Cookie settings', hr: 'Postavke kolačića', it: 'Impostazioni dei cookie', de: 'Cookie-Einstellungen' },
    'footer.rights': { en: '© 2026 Sokrat Study · Leon Kreso. All rights reserved.', hr: '© 2026 Sokrat Study · Leon Kreso. Sva prava pridržana.', it: '© 2026 Sokrat Study · Leon Kreso. Tutti i diritti riservati.', de: '© 2026 Sokrat Study · Leon Kreso. Alle Rechte vorbehalten.' },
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
    'about.title': { en: 'About Sokrat Study', hr: 'O platformi Sokrat Study', it: 'Informazioni su Sokrat Study', de: 'Über Sokrat Study' },
    'about.tagline': { en: 'Study what is ready, or make your own', hr: 'Uči iz gotovog — ili napravi svoje', it: 'Studia ciò che è già pronto o crea il tuo', de: 'Lerne, was schon fertig ist, oder erstelle dein eigenes Material' },
    'about.mission.h': { en: 'Our Mission', hr: 'Naša misija', it: 'La nostra missione', de: 'Unsere Mission' },
    'about.mission.p': { en: 'Sokrat Study turns study material into something that asks you questions instead of just showing you answers. It is built by Leon Kreso and it is free — whether the material is already here or you write it yourself.', hr: 'Sokrat Study pretvara gradivo u nešto što te ispituje, umjesto da ti samo pokazuje odgovore. Radi ga Leon Kreso i besplatno je — svejedno je li gradivo već ovdje ili ga sam napišeš.', it: "Sokrat Study trasforma il materiale di studio in qualcosa che ti fa domande invece di mostrarti solo le risposte. L'ha creato Leon Kreso ed è gratuito, sia che il materiale sia già qui sia che lo scriva tu.", de: 'Sokrat Study verwandelt Lernmaterial in etwas, das dir Fragen stellt, anstatt dir nur Antworten zu zeigen. Die App wurde von Leon Kreso entwickelt und ist kostenlos, egal, ob das Material schon vorhanden ist oder du es selbst schreibst.' },
    'about.do.h': { en: 'What We Do', hr: 'Što radimo', it: 'Cosa facciamo', de: 'Was wir machen' },
    // F3/1 (Leon, 16.09.): „several programmes" nije bilo točno (jedan smjer, dva jezika) · oznake su
    // stvarni načini učenja (sažetaka nikad nije bilo) · „Contribute" je pozivao da se gradivo šalje,
    // pa je postao „Get in touch" · glas je MNOŽINA kao na FAQ-u, Kontaktu i u Pravilima („write to us").
    'about.do.p': { en: 'Wherever the material comes from, it works the same way: read it, then practise it as flashcards, a quiz or fill-in-the-blanks. The catalogue holds ready university subjects; the editor lets you build your own from your notes.', hr: 'Svejedno odakle gradivo dolazi, radi na isti način: pročitaš ga, pa uvježbaš karticama, kvizom ili dopunama. U katalogu stoje gotovi fakultetski predmeti, a u editoru napraviš vlastite iz svojih bilježaka.', it: "Da qualunque parte arrivi, il materiale funziona allo stesso modo: lo leggi, poi lo eserciti con flashcard, quiz o spazi da completare. Il catalogo contiene materie universitarie già pronte; con l'editor costruisci le tue a partire dagli appunti.", de: 'Egal, woher das Material stammt, es funktioniert immer gleich: Lies es dir durch und übe es anschließend mit Lernkarten, einem Quiz oder Lückentexten. Der Katalog enthält vorgefertigte Studienfächer; mit dem Editor kannst du aus deinen Notizen eigene erstellen.' },
    'about.feat.learn': { en: 'Learn', hr: 'Učenje', it: 'Impara', de: 'Lernen' },
    'about.feat.flashcards': { en: 'Flashcards', hr: 'Kartice', it: 'Flashcard', de: 'Lernkarten' },
    'about.feat.quiz': { en: 'Quiz', hr: 'Kviz', it: 'Quiz', de: 'Quiz' },
    'about.feat.fill': { en: 'Fill-in-the-blanks', hr: 'Dopune', it: 'Spazi da completare', de: 'Lückentext' },
    'about.contact.h': { en: 'Get in touch', hr: 'Javi nam se', it: 'Contattaci', de: 'Kontakt aufnehmen' },
    'about.contact.p': { en: 'Your own material you make right here, and it stays yours. Found a mistake or have an idea? Write to us.', hr: 'Vlastito gradivo napraviš ovdje i ostaje tvoje. Vidiš grešku ili imaš ideju? Piši nam.', it: "Il materiale che crei qui resta tuo. Hai trovato un errore o hai un'idea? Scrivici.", de: 'Dein eigenes Material erstellst du direkt hier, und es bleibt dein Eigentum. Hast du einen Fehler entdeckt oder eine Idee? Schreib uns.' },
    'about.creator.role': { en: 'Founder & developer', hr: 'Osnivač i developer', it: 'Fondatore e sviluppatore', de: 'Gründer und Entwickler' },
    // T4 · Cookie-traka. Do sada je bila JEDINA površina sa zakucanim engleskim tekstom —
    // a to je pravni tekst, ne ukras. ⚠️ Tekst je namjerno kraći nego prije (171 → 100
    // znakova): na 320 px je stara rečenica bila PET redaka i traka je uzimala 38 % ekrana.
    // Ono što je izostavljeno („kako bismo razumjeli kako posjetitelji koriste…") je
    // obrazloženje koje u cijelosti stoji u Pravilima privatnosti, na koja traka vodi.
    'cookie.text': { en: 'We use optional analytics and error-monitoring cookies. They load only if you accept.', hr: 'Koristimo neobavezne kolačiće za analitiku i praćenje grešaka. Učitavaju se samo ako prihvatiš.', it: 'Usiamo cookie facoltativi di analisi e di monitoraggio degli errori. Vengono caricati solo se accetti.', de: 'Wir verwenden optionale Cookies für Analysen und zur Fehlerüberwachung. Diese werden nur geladen, wenn du zustimmst.' },
    'cookie.privacy': { en: 'Privacy Policy', hr: 'Pravila privatnosti', it: 'Informativa sulla privacy', de: 'Datenschutzerklärung' },
    'cookie.accept': { en: 'Accept', hr: 'Prihvaćam', it: 'Accetta', de: 'Akzeptieren' },
    'cookie.reject': { en: 'Reject', hr: 'Odbijam', it: 'Rifiuta', de: 'Ablehnen' },
    'cookie.label': { en: 'Cookie consent', hr: 'Pristanak na kolačiće', it: 'Consenso ai cookie', de: 'Einwilligung zur Verwendung von Cookies' },
    // `footer.made.*` obrisani u C2 — „Made with ❤️ for students" je ukras koji ne nosi
    // značenje (izlazni uvjet §7.6.5), a i suzio je publiku na studente.
    'sidebar.choose': { en: 'Choose Subject', hr: 'Odaberi predmet', it: 'Scegli la materia', de: 'Fach auswählen' },
    'sidebar.close': { en: 'Close sidebar', hr: 'Zatvori bočnu traku', it: 'Chiudi il menu laterale', de: 'Seitenleiste schließen' },

    // ===== Browse drill-down (dinamički renderirano u navigation.js) =====
    'browse.trail.faculty': { en: 'Faculty', hr: 'Fakultet', it: 'Facoltà', de: 'Fakultät' },
    'browse.trail.program': { en: 'Program', hr: 'Smjer', it: 'Corso', de: 'Studiengang' },
    'browse.h.faculty': { en: 'Choose your faculty', hr: 'Odaberi svoj fakultet', it: 'Scegli la tua facoltà', de: 'Wähle deine Fakultät aus' },
    'browse.h.program': { en: 'Choose your program', hr: 'Odaberi svoj smjer', it: 'Scegli il tuo corso', de: 'Wähle deinen Studiengang aus' },
    'browse.h.year': { en: 'Choose your year', hr: 'Odaberi godinu', it: 'Scegli il tuo anno', de: 'Wähle dein Jahr aus' },
    'browse.i.faculty': { en: 'Select your faculty to find your subjects.', hr: 'Odaberi fakultet da pronađeš svoje predmete.', it: 'Seleziona la tua facoltà per trovare le tue materie.', de: 'Wähle deine Fakultät aus, um deine Fächer zu finden.' },
    'browse.i.program': { en: 'Select your study program.', hr: 'Odaberi svoj studijski smjer.', it: 'Seleziona il tuo corso di studi.', de: 'Wähle deinen Studiengang aus.' },
    'browse.i.year': { en: 'Pick the study year you want to review.', hr: 'Odaberi studijsku godinu koju želiš ponoviti.', it: "Scegli l'anno di studi che vuoi ripassare.", de: 'Wähle das Studienjahr aus, das du wiederholen möchtest.' },
    'browse.empty.faculties': { en: 'No faculties yet.', hr: 'Još nema fakulteta.', it: 'Ancora nessuna facoltà.', de: 'Noch keine Fakultäten.' },
    'browse.empty.programs': { en: 'No programs yet.', hr: 'Još nema smjerova.', it: 'Ancora nessun corso.', de: 'Noch keine Studiengänge.' },
    'browse.empty.years': { en: 'No years yet.', hr: 'Još nema godina.', it: 'Ancora nessun anno.', de: 'Noch keine Studienjahre.' },
    'browse.empty.subjects': { en: 'No subjects yet.', hr: 'Još nema predmeta.', it: 'Ancora nessuna materia.', de: 'Noch keine Fächer.' },
    'browse.studyYear': { en: 'Study year', hr: 'Studijska godina', it: 'Anno di studi', de: 'Studienjahr' },
    'browse.semester': { en: 'Semester', hr: 'Semestar', it: 'Semestre', de: 'Semester' },
    'unit.year.1': { en: 'year', hr: 'godina', it: 'anno', de: 'Jahr' },
    'unit.year.n': { en: 'years', hr: 'godine', it: 'anni', de: 'Jahre' },
    'unit.subject.1': { en: 'subject', hr: 'predmet', it: 'materia', de: 'Fach' },
    'unit.subject.n': { en: 'subjects', hr: 'predmeta', it: 'materie', de: 'Fächer' },
    'unit.lesson.1': { en: 'lesson', hr: 'lekcija', it: 'lezione', de: 'Lektion' },
    'unit.lesson.n': { en: 'lessons', hr: 'lekcije', it: 'lezioni', de: 'Lektionen' },

    // ===== Poruke (toast/confirm/status — dinamički iz JS-a) =====
    // Progress / analytics (analytics.js)
    'msg.confirmResetProgress': { en: 'Are you sure you want to reset all progress?', hr: 'Jesi li siguran/na da želiš poništiti sav napredak?', it: 'Vuoi davvero azzerare tutti i progressi?', de: 'Bist du sicher, dass du alle Fortschritte zurücksetzen möchtest?' },
    'msg.progressReset': { en: 'Progress reset!', hr: 'Napredak poništen!', it: 'Progressi azzerati!', de: 'Fortschritt zurückgesetzt!' },
    'msg.confirmResetAnalytics': { en: 'Are you sure you want to reset all analytics?', hr: 'Jesi li siguran/na da želiš poništiti svu statistiku?', it: 'Vuoi davvero azzerare tutte le statistiche?', de: 'Bist du sicher, dass du alle Statistiken zurücksetzen möchtest?' },
    'msg.analyticsReset': { en: 'Analytics reset!', hr: 'Statistika poništena!', it: 'Statistiche azzerate!', de: 'Statistiken zurückgesetzt!' },
    // Auth (auth.js)
    'msg.signedInSync': { en: 'Signed in — your progress now syncs to the cloud.', hr: 'Prijavljen/a — napredak se sad sinkronizira u oblak.', it: "Hai effettuato l'accesso: ora i tuoi progressi si sincronizzano nel cloud.", de: 'Angemeldet. Dein Fortschritt wird jetzt mit der Cloud synchronisiert.' },
    'msg.passwordUpdatedSignedIn': { en: 'Password updated — you are signed in.', hr: 'Lozinka promijenjena — prijavljen/a si.', it: "Password aggiornata: hai effettuato l'accesso.", de: 'Passwort aktualisiert. Du bist angemeldet.' },
    'msg.signedOut': { en: 'Signed out. Progress stays on this device.', hr: 'Odjavljen/a. Napredak ostaje na ovom uređaju.', it: 'Hai effettuato la disconnessione. I progressi restano su questo dispositivo.', de: 'Abgemeldet. Der Fortschritt bleibt auf diesem Gerät gespeichert.' },
    // Profile (profile.js)
    'msg.syncedJustNow': { en: 'Synced just now — everything is backed up.', hr: 'Sinkronizirano upravo — sve je sigurno pohranjeno.', it: 'Sincronizzato proprio ora: è tutto salvato.', de: 'Gerade synchronisiert. Alles ist gesichert.' },
    'msg.progressSynced': { en: 'Progress synced to cloud', hr: 'Napredak sinkroniziran u oblak', it: 'Progressi sincronizzati nel cloud', de: 'Fortschritt mit der Cloud synchronisiert' },
    'msg.passwordsNoMatch': { en: 'Passwords do not match.', hr: 'Lozinke se ne podudaraju.', it: 'Le password non coincidono.', de: 'Die Passwörter stimmen nicht überein.' },
    'msg.saving': { en: 'Saving…', hr: 'Spremanje…', it: 'Salvataggio…', de: 'Wird gespeichert…' },
    'msg.passwordUpdated': { en: 'Password updated.', hr: 'Lozinka promijenjena.', it: 'Password aggiornata.', de: 'Passwort aktualisiert.' },
    'msg.deleteCloudFail': { en: 'Could not delete study history: ', hr: 'Brisanje povijesti učenja nije uspjelo: ', it: 'Impossibile eliminare la cronologia di studio: ', de: 'Lernverlauf konnte nicht gelöscht werden: ' },
    'msg.cloudDataDeleted': { en: 'Study history deleted.', hr: 'Povijest učenja obrisana.', it: 'Cronologia di studio eliminata.', de: 'Lernverlauf gelöscht.' },
    'msg.confirmDeleteCloud': { en: 'Delete ALL study progress — in the cloud and on this device? Your account stays. This cannot be undone.', hr: 'Obrisati SAV napredak učenja — u oblaku i na ovom uređaju? Račun ostaje. Ovo se ne može poništiti.', it: 'Eliminare TUTTI i progressi di studio, nel cloud e su questo dispositivo? Il tuo account resta. Non si può annullare.', de: 'ALLE Lernfortschritte löschen, in der Cloud und auf diesem Gerät? Dein Konto bleibt bestehen. Das kann nicht rückgängig gemacht werden.' },

    // ===== Auth modal (građen u auth.js) =====
    // R1: dijalog više nije „backup napretka" nego ULAZ u platformu (spec RACUN).
    'auth.m.title': { en: 'Welcome to Sokrat', hr: 'Dobrodošli u Sokrat', it: 'Benvenuto su Sokrat', de: 'Willkommen bei Sokrat' },
    'auth.m.text': { en: 'One free account: progress synced on every device, plus your own study materials.', hr: 'Jedan besplatan račun: napredak na svim uređajima i vlastiti materijali.', it: 'Un solo account gratuito: progressi sincronizzati su ogni dispositivo e i tuoi materiali di studio.', de: 'Ein kostenloses Konto: Der Lernfortschritt wird auf allen Geräten synchronisiert, dazu gibt’s deine eigenen Lernmaterialien.' },
    'auth.oauth.google': { en: 'Continue with Google', hr: 'Nastavi s Googleom', it: 'Continua con Google', de: 'Weiter mit Google' },
    'auth.oauth.facebook': { en: 'Continue with Facebook', hr: 'Nastavi s Facebookom', it: 'Continua con Facebook', de: 'Weiter mit Facebook' },
    'auth.divider.or': { en: 'or', hr: 'ili', it: 'oppure', de: 'oder' },
    'auth.tab.signUp': { en: 'Create account', hr: 'Otvori račun', it: 'Crea account', de: 'Konto erstellen' },
    'auth.ph.password': { en: 'Password', hr: 'Lozinka', it: 'Password', de: 'Passwort' },
    'auth.forgot': { en: 'Forgot password?', hr: 'Zaboravljena lozinka?', it: 'Hai dimenticato la password?', de: 'Passwort vergessen?' },
    'auth.ph.name': { en: 'Your name', hr: 'Tvoje ime', it: 'Il tuo nome', de: 'Dein Name' },
    'auth.ph.passwordMin': { en: 'Password (min. 8 characters)', hr: 'Lozinka (min. 8 znakova)', it: 'Password (almeno 8 caratteri)', de: 'Passwort (mind. 8 Zeichen)' },
    'auth.forgot.text': { en: 'Enter your email and we will send you a link to reset your password.', hr: 'Upiši svoj e-mail i poslat ćemo ti link za promjenu lozinke.', it: 'Inserisci la tua email e ti invieremo un link per reimpostare la password.', de: 'Gib deine E-Mail-Adresse ein und wir schicken dir einen Link zum Zurücksetzen deines Passworts.' },
    'auth.btn.sendReset': { en: 'Send reset link', hr: 'Pošalji link za promjenu', it: 'Invia il link di reimpostazione', de: 'Link zum Zurücksetzen senden' },
    'auth.backToSignIn': { en: '← Back to sign in', hr: '← Natrag na prijavu', it: "← Torna all'accesso", de: '← Zurück zur Anmeldung' },
    'auth.terms.pre': { en: 'By signing in or creating an account you agree to our ', hr: 'Prijavom ili otvaranjem računa prihvaćaš naše ', it: 'Accedendo o creando un account accetti le nostre ', de: 'Indem du dich anmeldest oder ein Konto erstellst, stimmst du unseren ' },
    'auth.terms.mid': { en: ' and ', hr: ' i ', it: ' e la nostra ', de: ' und unserer ' },
    'auth.recovery.title': { en: 'Set a new password', hr: 'Postavi novu lozinku', it: 'Imposta una nuova password', de: 'Ein neues Passwort festlegen' },
    'auth.recovery.textPre': { en: 'Choose a new password for ', hr: 'Odaberi novu lozinku za ', it: 'Scegli una nuova password per ', de: 'Wähle ein neues Passwort für ' },
    'auth.signedIn.title': { en: 'Signed in', hr: 'Prijavljen/a', it: 'Accesso effettuato', de: 'Angemeldet' },
    'auth.signedInAs': { en: 'Signed in as ', hr: 'Prijavljen/a kao ', it: "Hai effettuato l'accesso come ", de: 'Angemeldet als ' },
    'auth.syncAuto': { en: 'Your progress syncs automatically.', hr: 'Tvoj napredak se automatski sinkronizira.', it: 'I tuoi progressi si sincronizzano automaticamente.', de: 'Dein Fortschritt wird automatisch synchronisiert.' },
    'sync.lastSyncedPre': { en: 'Your progress syncs automatically. Last synced ', hr: 'Tvoj napredak se automatski sinkronizira. Zadnja sinkronizacija ', it: 'I tuoi progressi si sincronizzano automaticamente. Ultima sincronizzazione alle ', de: 'Dein Fortschritt wird automatisch synchronisiert. Zuletzt synchronisiert um ' },
    // Auth status poruke
    'auth.st.signingIn': { en: 'Signing in…', hr: 'Prijava…', it: 'Accesso in corso…', de: 'Anmelden…' },
    'auth.st.wrongCreds': { en: 'Wrong email or password.', hr: 'Pogrešan e-mail ili lozinka.', it: 'Email o password non corrette.', de: 'Falsche E-Mail-Adresse oder falsches Passwort.' },
    'auth.st.confirmFirst': { en: 'Please confirm your email first — check your inbox for the confirmation link.', hr: 'Prvo potvrdi svoj e-mail — provjeri inbox za link za potvrdu.', it: 'Conferma prima la tua email: nella posta in arrivo trovi il link di conferma.', de: 'Bitte bestätige zuerst deine E-Mail-Adresse. Schau in deinem Posteingang nach dem Bestätigungslink.' },
    'auth.st.creating': { en: 'Creating account…', hr: 'Otvaranje računa…', it: "Creazione dell'account…", de: 'Konto wird erstellt…' },
    'auth.st.exists': { en: 'An account with this email already exists — switch to Sign in.', hr: 'Račun s ovim e-mailom već postoji — prebaci na Prijavu.', it: 'Esiste già un account con questa email: passa ad Accedi.', de: 'Ein Konto mit dieser E-Mail-Adresse existiert bereits. Wechsle zu „Anmelden“.' },
    'auth.st.created': { en: 'Account created! Check your inbox and click the confirmation link, then sign in.', hr: 'Račun otvoren! Provjeri inbox i klikni link za potvrdu, zatim se prijavi.', it: 'Account creato! Controlla la posta in arrivo e clicca sul link di conferma, poi accedi.', de: 'Dein Konto wurde erstellt! Schau in deinen Posteingang, klick auf den Bestätigungslink und melde dich dann an.' },
    'auth.st.sending': { en: 'Sending…', hr: 'Slanje…', it: 'Invio in corso…', de: 'Wird gesendet…' },
    'auth.st.resetSent': { en: 'If an account exists for that email, a reset link is on its way — check your inbox.', hr: 'Ako račun za taj e-mail postoji, link za promjenu stiže — provjeri inbox.', it: "Se esiste un account con quell'email, il link per reimpostare la password è in arrivo: controlla la posta.", de: 'Falls für diese E-Mail-Adresse ein Konto existiert, ist ein Link zum Zurücksetzen unterwegs. Schau in deinen Posteingang.' },
    // Poruke sa SERVERA (Supabase). Prije su isle sirove i na engleskom; procurjelu
    // lozinku obrazac ne moze uhvatiti unaprijed, pa je ovo jedini put do korisnika.
    'auth.st.weakPwned': { en: 'This password has appeared in a known data breach — please pick a different one.', hr: 'Ova se lozinka pojavila u poznatoj krađi podataka — odaberi drugu.', it: "Questa password è comparsa in una violazione di dati nota: scegline un'altra.", de: 'Dieses Passwort ist bei einem bekannten Datenleck aufgetaucht. Bitte wähle ein anderes.' },
    'auth.st.weakShort': { en: 'Password is too weak — use at least 8 characters.', hr: 'Lozinka je preslaba — koristi barem 8 znakova.', it: 'La password è troppo debole: usa almeno 8 caratteri.', de: 'Das Passwort ist zu schwach. Verwende mindestens 8 Zeichen.' },
    'auth.st.rateLimit': { en: 'Too many attempts — please wait a minute and try again.', hr: 'Previše pokušaja — pričekaj minutu pa pokušaj ponovno.', it: 'Troppi tentativi: aspetta un minuto e riprova.', de: 'Zu viele Versuche. Bitte warte eine Minute und versuche es dann erneut.' },
    'auth.st.badEmail': { en: 'That email address does not look valid.', hr: 'Taj e-mail ne izgleda ispravno.', it: 'Questo indirizzo email non sembra valido.', de: 'Diese E-Mail-Adresse sieht nicht gültig aus.' },
    'auth.st.samePass': { en: 'The new password must be different from the current one.', hr: 'Nova lozinka mora biti različita od trenutne.', it: 'La nuova password deve essere diversa da quella attuale.', de: 'Das neue Passwort muss sich vom aktuellen unterscheiden.' },
    // F6 ①/2b: poslužitelj za OBA slučaja šalje ISTU rečenicu („…required…"), pa se razlikuju
    // samo po KODU — zato ovdje stoje dvije poruke, a `authError` sudi po kodu, ne po tekstu.
    'auth.st.currentPassRequired': { en: 'Enter your current password to change it.', hr: 'Upiši trenutnu lozinku da bi je promijenio.', it: 'Inserisci la password attuale per cambiarla.', de: 'Gib dein aktuelles Passwort ein, um es zu ändern.' },
    'auth.st.currentPassWrong': { en: 'That is not your current password.', hr: 'To nije tvoja trenutna lozinka.', it: 'Questa non è la tua password attuale.', de: 'Das ist nicht dein aktuelles Passwort.' },
    'auth.st.genericErr': { en: 'Something went wrong. Please try again.', hr: 'Nešto je pošlo po zlu. Pokušaj ponovno.', it: 'Qualcosa è andato storto. Riprova.', de: 'Es ist ein Fehler aufgetreten. Bitte versuche es noch einmal.' },
    'auth.st.serverErr': { en: 'The server could not send the email right now — please try again in a few minutes.', hr: 'Server trenutno ne može poslati e-mail — pokušaj ponovno za par minuta.', it: "Al momento il server non riesce a inviare l'email: riprova tra qualche minuto.", de: 'Der Server konnte die E-Mail gerade nicht versenden. Bitte versuche es in ein paar Minuten erneut.' },
    'auth.st.redirect': { en: 'Opening secure sign-in…', hr: 'Otvaranje sigurne prijave…', it: "Apertura dell'accesso sicuro…", de: 'Sichere Anmeldung wird gestartet…' },
    'auth.st.providerOff': { en: 'This sign-in method is not available yet — please use email for now.', hr: 'Ovaj način prijave još nije dostupan — zasad koristi e-mail.', it: "Questo metodo di accesso non è ancora disponibile: per ora usa l'email.", de: 'Diese Anmeldemethode ist noch nicht verfügbar. Bitte nutze vorerst die E-Mail-Adresse.' },
    // R1: upitnik pri registraciji / prvoj OAuth-prijavi (spec RACUN §2)
    'auth.q.title': { en: 'Tell us who you are', hr: 'Reci nam tko si', it: 'Raccontaci chi sei', de: 'Sag uns, wer du bist' },
    'auth.q.text': { en: 'One quick step — it helps us show you the right subjects.', hr: 'Samo jedan korak — pomaže nam da ti pokažemo prave predmete.', it: 'Un passaggio veloce: ci aiuta a mostrarti le materie giuste.', de: 'Ein schneller Schritt. Damit können wir dir die richtigen Fächer anzeigen.' },
    'auth.q.rolesLabel': { en: 'Who are you?', hr: 'Tko si?', it: 'Chi sei?', de: 'Wer bist du?' },
    'auth.q.student': { en: 'University student', hr: 'Student/ica', it: 'Studente universitario', de: 'Studierende(r)' },
    'auth.q.pupil': { en: 'High school', hr: 'Srednja škola', it: 'Scuola superiore', de: 'Weiterführende Schule' },
    'auth.q.other': { en: 'Other', hr: 'Ostalo', it: 'Altro', de: 'Sonstiges' },
    'auth.q.schoolPh': { en: 'Your university or school (optional)', hr: 'Tvoj fakultet ili škola (neobavezno)', it: 'La tua università o scuola (facoltativo)', de: 'Deine Uni oder Schule (optional)' },
    'auth.q.consent': { en: 'Email me about new subjects and features.', hr: 'Šaljite mi e-mail o novim predmetima i mogućnostima.', it: 'Inviami email sulle nuove materie e funzioni.', de: 'Schreib mir eine E-Mail, wenn es neue Fächer und Funktionen gibt.' },
    'auth.q.age': { en: 'I am at least 16 years old.', hr: 'Imam najmanje 16 godina.', it: 'Ho almeno 16 anni.', de: 'Ich bin mindestens 16 Jahre alt.' },
    'auth.oauth.age': { en: 'By continuing with Google you confirm you are at least 16.', hr: 'Nastavkom s Googleom potvrđuješ da imaš najmanje 16 godina.', it: 'Continuando con Google confermi di avere almeno 16 anni.', de: 'Indem du mit Google fortfährst, bestätigst du, dass du mindestens 16 Jahre alt bist.' },
    'auth.st.age': { en: 'Please confirm you are at least 16 years old.', hr: 'Potvrdi da imaš najmanje 16 godina.', it: 'Conferma di avere almeno 16 anni.', de: 'Bitte bestätige, dass du mindestens 16 Jahre alt bist.' },
    'auth.q.continue': { en: 'Continue', hr: 'Nastavi', it: 'Continua', de: 'Weiter' },
    'auth.q.back': { en: '← Back', hr: '← Natrag', it: '← Indietro', de: '← Zurück' },
    'auth.q.skip': { en: 'Skip for now', hr: 'Preskoči zasad', it: 'Salta per ora', de: 'Vorerst überspringen' },
    'auth.q.thanks': { en: 'Thanks — welcome to Sokrat!', hr: 'Hvala — dobrodošli u Sokrat!', it: 'Grazie, benvenuto su Sokrat!', de: 'Danke. Willkommen bei Sokrat!' },
    // F3/2 cigla 4a: imena gumba bez vidljivog teksta (čita ih čitač ekrana). Oko lozinke dijele
    // prozor za prijavu i „Promijeni lozinku" u profilu; ime mijenja rukovatelj klika u auth.js.
    'auth.close': { en: 'Close', hr: 'Zatvori', it: 'Chiudi', de: 'Schließen' },
    'auth.showPassword': { en: 'Show password', hr: 'Prikaži lozinku', it: 'Mostra la password', de: 'Passwort anzeigen' },
    'auth.hidePassword': { en: 'Hide password', hr: 'Sakrij lozinku', it: 'Nascondi la password', de: 'Passwort ausblenden' },

    // ===== Profil (#profile-page; renderProfilePage u profile.js) =====
    'profile.title': { en: 'My Profile', hr: 'Moj profil', it: 'Il mio profilo', de: 'Mein Profil' },
    'profile.notSignedIn': { en: 'You are not signed in', hr: 'Nisi prijavljen/a', it: "Non hai effettuato l'accesso", de: 'Du bist nicht angemeldet' },
    'profile.signInToBackup': { en: 'Sign in to back up your progress and study on any device.', hr: 'Prijavi se da sigurno pohraniš napredak i učiš na bilo kojem uređaju.', it: 'Accedi per salvare i tuoi progressi e studiare su qualsiasi dispositivo.', de: 'Melde dich an, um deinen Fortschritt zu sichern und auf jedem Gerät zu lernen.' },
    'profile.memberSince': { en: 'Member since ', hr: 'Član od ', it: 'Iscritto dal ', de: 'Mitglied seit ' },
    'profile.changePassword': { en: 'Change password', hr: 'Promijeni lozinku', it: 'Cambia password', de: 'Passwort ändern' },
    'profile.signOut': { en: 'Sign out', hr: 'Odjava', it: 'Esci', de: 'Abmelden' },
    'profile.appearance': { en: 'Appearance', hr: 'Izgled', it: 'Aspetto', de: 'Erscheinungsbild' },
    'profile.appearanceDesc': { en: 'Automatic follows your device, like our emails. When you are signed in, your pick follows your account; otherwise it stays on this device.', hr: 'Automatski prati uređaj, kao i naši mailovi. Kad si prijavljen/a, odabir prati tvoj račun; inače se pamti na ovom uređaju.', it: "Automatico segue il tuo dispositivo, come le nostre email. Quando hai effettuato l'accesso, la tua scelta segue il tuo account; altrimenti resta su questo dispositivo.", de: '„Automatisch“ folgt deinem Gerät, genau wie unsere E-Mails. Wenn du angemeldet bist, gilt deine Auswahl für dein Konto; sonst bleibt sie auf diesem Gerät.' },
    'profile.themeAuto': { en: 'Automatic', hr: 'Automatski', it: 'Automatico', de: 'Automatisch' },
    'profile.themeAcademic': { en: 'Academic blue', hr: 'Akademsko plavo', it: 'Blu accademico', de: 'Akademisches Blau' },
    'profile.themeChalk': { en: 'Chalkboard', hr: 'Ploča', it: 'Lavagna', de: 'Tafel' },
    'profile.themeMint': { en: 'Mint', hr: 'Menta', it: 'Menta', de: 'Mint' },
    'profile.themeCarbon': { en: 'Carbon', hr: 'Ugljen', it: 'Carbone', de: 'Carbon' },
    // F6 ①/2b: polje „Trenutna lozinka" — vidi ga samo korisnik koji lozinku ima (`imaLozinku`).
    'profile.currentPassPlaceholder': { en: 'Current password', hr: 'Trenutna lozinka', it: 'Password attuale', de: 'Aktuelles Passwort' },
    'profile.newPassPlaceholder': { en: 'New password (min. 8 characters)', hr: 'Nova lozinka (min. 8 znakova)', it: 'Nuova password (almeno 8 caratteri)', de: 'Neues Passwort (mind. 8 Zeichen)' },
    'profile.repeatNewPass': { en: 'Repeat new password', hr: 'Ponovi novu lozinku', it: 'Ripeti la nuova password', de: 'Neues Passwort wiederholen' },
    'profile.saveNewPass': { en: 'Save new password', hr: 'Spremi novu lozinku', it: 'Salva la nuova password', de: 'Neues Passwort speichern' },

    // Zid (F2/3a) — identitet stoji IZNAD postavki; naslov „Postavke" je ta granica.
    'profile.settings': { en: 'Settings', hr: 'Postavke', it: 'Impostazioni', de: 'Einstellungen' },
    'profile.account': { en: 'Account', hr: 'Račun', it: 'Account', de: 'Konto' },
    'profile.edit': { en: 'Edit profile', hr: 'Uredi profil', it: 'Modifica profilo', de: 'Profil bearbeiten' },
    'profile.bioEmpty': { en: 'No description yet — say what you study and what you are building.', hr: 'Još nema opisa — napiši što učiš i što gradiš.', it: 'Ancora nessuna descrizione: racconta cosa studi e cosa stai costruendo.', de: 'Noch keine Beschreibung. Sag, was du studierst und was du entwickelst.' },
    // F2/5a — zid gradiva na profilu
    'profile.shelfAll': { en: 'All materials', hr: 'Svi materijali', it: 'Tutti i materiali', de: 'Alle Materialien' },
    'profile.shelfEmpty': { en: 'Make your first material', hr: 'Napravi prvi materijal', it: 'Crea il tuo primo materiale', de: 'Erstelle dein erstes Material' },
    'profile.shelfError': { en: 'Your materials did not load.', hr: 'Materijali se nisu učitali.', it: 'Impossibile caricare i tuoi materiali.', de: 'Deine Materialien wurden nicht geladen.' },
    // F2/4 — obavijesti mailom: prekidač u profilu, admin-forma, stranica odjave
    'profile.mailTitle': { en: 'Email updates', hr: 'Obavijesti mailom', it: 'Aggiornamenti via email', de: 'E-Mail-Updates' },
    'profile.mailDesc': { en: 'Now and then we let you know about a new subject or an important change. No ads — every email has a one-click unsubscribe.', hr: 'Povremeno ti javimo novi predmet ili važnu promjenu. Bez reklama — u svakom mailu je odjava jednim klikom.', it: "Ogni tanto ti avvisiamo di una nuova materia o di un cambiamento importante. Niente pubblicità: ogni email ha un link per annullare l'iscrizione con un clic.", de: 'Ab und zu informieren wir dich über ein neues Fach oder eine wichtige Änderung. Keine Werbung: Jede E-Mail enthält einen Link zum Abmelden mit einem Klick.' },
    'profile.mailOn': { en: 'On', hr: 'Uključeno', it: 'Attivi', de: 'An' },
    'profile.mailOff': { en: 'Off', hr: 'Isključeno', it: 'Disattivati', de: 'Aus' },
    'profile.mailOnToast': { en: 'You will get email updates.', hr: 'Primat ćeš obavijesti mailom.', it: 'Riceverai gli aggiornamenti via email.', de: 'Du erhältst Updates per E-Mail.' },
    'profile.mailOffToast': { en: 'Email updates are off.', hr: 'Obavijesti mailom su isključene.', it: 'Gli aggiornamenti via email sono disattivati.', de: 'E-Mail-Benachrichtigungen sind deaktiviert.' },
    'profile.aiTitle': { en: 'Connected AI apps', hr: 'Povezani AI-jevi', it: 'App di IA collegate', de: 'Verbundene KI-Apps' },
    'profile.aiDesc': { en: 'AI apps you allowed to reach your own materials. They never see the public catalogue or anyone’s materials but yours.', hr: 'AI aplikacije kojima si dopustio pristup svojim materijalima. Javni katalog i tuđe materijale nikad ne vide.', it: 'App di IA a cui hai permesso di accedere ai tuoi materiali. Non vedono mai il catalogo pubblico né i materiali di altri, solo i tuoi.', de: 'KI-Apps, denen du Zugriff auf deine eigenen Materialien gewährt hast. Diese Apps sehen nie den öffentlichen Katalog oder die Materialien anderer, nur deine eigenen.' },
    'profile.aiLoading': { en: 'Loading…', hr: 'Učitavanje…', it: 'Caricamento…', de: 'Wird geladen…' },
    'profile.aiNone': { en: 'No AI app is connected right now.', hr: 'Trenutačno nije povezana nijedna AI aplikacija.', it: 'Al momento nessuna app di IA è collegata.', de: 'Derzeit ist keine KI-App verbunden.' },
    'profile.aiSince': { en: 'Connected', hr: 'Povezano', it: 'Collegata', de: 'Verbunden' },
    'profile.aiUnnamed': { en: 'Unnamed app', hr: 'Aplikacija bez imena', it: 'App senza nome', de: 'Unbenannte App' },
    'profile.aiRevoke': { en: 'Disconnect', hr: 'Prekini vezu', it: 'Scollega', de: 'Trennen' },
    'profile.aiRevokeTitle': { en: 'Disconnect this app?', hr: 'Prekinuti vezu s ovom aplikacijom?', it: 'Scollegare questa app?', de: 'Diese App trennen?' },
    'profile.aiRevokeAsk': { en: 'From that moment it can no longer read or change your materials through the Sokrat connector.', hr: 'Od tog trenutka kroz Sokratov konektor više ne može ni čitati ni mijenjati tvoje materijale.', it: 'Da quel momento non potrà più leggere né modificare i tuoi materiali tramite il connettore di Sokrat.', de: 'Ab diesem Zeitpunkt kann die App deine Materialien nicht mehr über den Sokrat-Connector lesen oder ändern.' },
    'profile.aiRevoked': { en: 'Disconnected.', hr: 'Veza je prekinuta.', it: 'Scollegata.', de: 'Getrennt.' },
    'profile.aiRevokeErr': { en: 'Not disconnected — please try again.', hr: 'Veza nije prekinuta — pokušaj ponovno.', it: 'Non scollegata: riprova.', de: 'Nicht getrennt. Bitte versuch es noch einmal.' },
    'profile.aiError': { en: 'The list of connected apps did not load.', hr: 'Popis povezanih aplikacija nije se učitao.', it: "Impossibile caricare l'elenco delle app collegate.", de: 'Die Liste der verbundenen Apps wurde nicht geladen.' },
    'profile.aiRetry': { en: 'Try again', hr: 'Pokušaj ponovno', it: 'Riprova', de: 'Nochmal versuchen' },
    'profile.aiNote': { en: 'Disconnecting works at once: through the Sokrat connector the app can no longer read or change your materials.', hr: 'Prekid veze vrijedi odmah: kroz Sokratov konektor aplikacija više ne može ni čitati ni mijenjati tvoje materijale.', it: "Lo scollegamento è immediato: tramite il connettore di Sokrat l'app non può più leggere né modificare i tuoi materiali.", de: 'Das Trennen wirkt sofort: Über den Sokrat-Connector kann die App deine Materialien nicht mehr lesen oder ändern.' },
    'profile.mailErr': { en: 'Not saved — please try again.', hr: 'Nije spremljeno — pokušaj ponovno.', it: 'Non salvato: riprova.', de: 'Nicht gespeichert. Bitte versuche es noch einmal.' },
    'mail.adminOpen': { en: 'Send a notification', hr: 'Pošalji obavijest', it: 'Invia una notifica', de: 'Eine Benachrichtigung senden' },
    'mail.adminTitle': { en: 'Notification by email', hr: 'Obavijest mailom', it: 'Notifica via email', de: 'Benachrichtigung per E-Mail' },
    'mail.segment': { en: 'Who gets it', hr: 'Kome ide', it: 'Chi la riceve', de: 'Wer bekommt sie?' },
    'mail.segFmtu': { en: 'FMTU (opted in)', hr: 'FMTU (s pristankom)', it: 'FMTU (iscritti)', de: 'FMTU (eingewilligt)' },
    'mail.segAll': { en: 'Everyone who opted in', hr: 'Svi s pristankom', it: 'Tutti gli iscritti', de: 'Alle, die eingewilligt haben' },
    'mail.subject': { en: 'Subject', hr: 'Naslov', it: 'Oggetto', de: 'Betreff' },
    'mail.text': { en: 'Message', hr: 'Poruka', it: 'Messaggio', de: 'Nachricht' },
    'mail.url': { en: 'Link (optional, sokratstudy.com only)', hr: 'Poveznica (neobavezno, samo sokratstudy.com)', it: 'Link (facoltativo, solo sokratstudy.com)', de: 'Link (optional, nur sokratstudy.com)' },
    'mail.countLabel': { en: 'Recipients:', hr: 'Primatelja:', it: 'Destinatari:', de: 'Empfänger:' },
    'mail.countLoading': { en: 'counting…', hr: 'brojim…', it: 'conteggio in corso…', de: 'Zähle…' },
    'mail.test': { en: 'Send a test to me', hr: 'Pošalji probu meni', it: 'Inviami una prova', de: 'Test an mich senden' },
    'mail.send': { en: 'Send', hr: 'Pošalji', it: 'Invia', de: 'Senden' },
    'mail.confirmTitle': { en: 'Send this email?', hr: 'Poslati ovaj mail?', it: 'Inviare questa email?', de: 'Diese E-Mail versenden?' },
    'mail.confirmMsg': { en: 'Recipients: {n}. A sent email cannot be taken back.', hr: 'Primatelja: {n}. Poslan mail se ne može povući.', it: "Destinatari: {n}. Un'email inviata non si può richiamare.", de: 'Empfänger: {n}. Eine gesendete E-Mail kann nicht mehr zurückgenommen werden.' },
    'mail.sentTest': { en: 'Test sent to your address.', hr: 'Proba je poslana na tvoju adresu.', it: 'Prova inviata al tuo indirizzo.', de: 'Der Test wurde an deine Adresse geschickt.' },
    'mail.sent': { en: 'Sent: {n}.', hr: 'Poslano: {n}.', it: 'Inviate: {n}.', de: 'Gesendet: {n}.' },
    'mail.redirected': { en: '(staging: every email went to the test address)', hr: '(staging: svi mailovi su otišli na ispitnu adresu)', it: "(staging: tutte le email sono andate all'indirizzo di prova)", de: '(Staging: Alle E-Mails gingen an die Testadresse)' },
    'mail.none': { en: 'Nobody in this group has opted in — nothing to send.', hr: 'U ovoj skupini nitko nije pristao — nema kome poslati.', it: "Nessuno in questo gruppo ha dato il consenso: non c'è nulla da inviare.", de: 'Niemand in dieser Gruppe hat eingewilligt. Es gibt nichts zu versenden.' },
    'mail.errSubject': { en: 'A subject is required (up to 120 characters).', hr: 'Naslov je obavezan (do 120 znakova).', it: "L'oggetto è obbligatorio (fino a 120 caratteri).", de: 'Ein Betreff ist erforderlich (maximal 120 Zeichen).' },
    'mail.errText': { en: 'A message is required (up to 5000 characters).', hr: 'Poruka je obavezna (do 5000 znakova).', it: 'Il messaggio è obbligatorio (fino a 5000 caratteri).', de: 'Eine Nachricht ist erforderlich (bis zu 5000 Zeichen).' },
    'mail.errUrl': { en: 'The link must be https:// on sokratstudy.com.', hr: 'Poveznica mora biti https:// na sokratstudy.com.', it: 'Il link deve essere https:// su sokratstudy.com.', de: 'Der Link muss https:// auf sokratstudy.com lauten.' },
    'mail.errNotAdmin': { en: 'Only an administrator can send.', hr: 'Slati može samo administrator.', it: 'Solo un amministratore può inviare.', de: 'Nur ein Administrator kann Nachrichten versenden.' },
    'mail.errConfig': { en: 'Sending is not set up on this server yet.', hr: 'Slanje na ovom poslužitelju još nije postavljeno.', it: "L'invio non è ancora configurato su questo server.", de: 'Das Versenden ist auf diesem Server noch nicht eingerichtet.' },
    'mail.errSend': { en: 'Sending failed — part of it may have gone out. Sending again with the same form will not repeat what already went.', hr: 'Slanje nije uspjelo — dio je možda otišao. Ponovno slanje iz iste forme neće ponoviti ono što je već otišlo.', it: 'Invio non riuscito: una parte potrebbe essere partita. Inviare di nuovo con lo stesso modulo non ripete ciò che è già partito.', de: 'Das Senden ist fehlgeschlagen. Ein Teil davon ist möglicherweise bereits abgeschickt worden. Ein erneutes Senden mit demselben Formular führt nicht dazu, dass bereits gesendete Inhalte erneut verschickt werden.' },
    'mail.errGeneric': { en: 'Something went wrong. Please try again.', hr: 'Nešto je pošlo po zlu. Pokušaj ponovno.', it: 'Qualcosa è andato storto. Riprova.', de: 'Es ist ein Fehler aufgetreten. Bitte versuche es noch einmal.' },
    'unsub.pageTitle': { en: 'Unsubscribe — Sokrat Study', hr: 'Odjava — Sokrat Study', it: "Annulla l'iscrizione - Sokrat Study", de: 'Abbestellen - Sokrat Study' },
    'unsub.title': { en: 'Unsubscribe from email updates', hr: 'Odjava od obavijesti mailom', it: "Annulla l'iscrizione agli aggiornamenti via email", de: 'E-Mail-Updates abbestellen' },
    'unsub.desc': { en: 'After this you will get no more Sokrat Study updates. Account emails (sign-in, password reset) still work.', hr: 'Nakon ovoga više nećeš dobivati obavijesti Sokrat Studyja. Mailovi računa (prijava, nova lozinka) i dalje rade.', it: "Dopo questo passaggio non riceverai più aggiornamenti da Sokrat Study. Le email legate all'account (accesso, reimpostazione della password) continueranno ad arrivare.", de: 'Danach bekommst du keine Updates von Sokrat Study mehr. E-Mails zum Konto (Anmeldung, Passwort zurücksetzen) funktionieren weiterhin.' },
    'unsub.button': { en: 'Unsubscribe', hr: 'Odjavi me', it: "Annulla l'iscrizione", de: 'Abbestellen' },
    'unsub.done': { en: 'Done — you will not get any more updates. You can turn them back on in your profile.', hr: 'Gotovo — više ti nećemo slati obavijesti. Možeš ih ponovno uključiti u profilu.', it: 'Fatto: non riceverai più aggiornamenti. Puoi riattivarli dal tuo profilo.', de: 'Fertig. Du bekommst keine Updates mehr. Du kannst sie in deinem Profil wieder aktivieren.' },
    'unsub.bad': { en: 'This link is not valid. Turn off updates in your profile instead.', hr: 'Ova poveznica nije valjana. Obavijesti možeš isključiti u profilu.', it: 'Questo link non è valido. Disattiva gli aggiornamenti dal tuo profilo.', de: 'Dieser Link ist ungültig. Deaktiviere stattdessen die Updates in deinem Profil.' },
    'unsub.missing': { en: 'The link is incomplete — open it again from the email.', hr: 'Poveznica nije potpuna — otvori je ponovno iz maila.', it: "Il link è incompleto: aprilo di nuovo dall'email.", de: 'Der Link ist unvollständig. Öffne ihn noch einmal über die E-Mail.' },
    'unsub.error': { en: 'That did not work — please try again.', hr: 'Nije uspjelo — pokušaj ponovno.', it: 'Non ha funzionato: riprova.', de: 'Das hat nicht geklappt. Bitte versuch es noch einmal.' },
    'unsub.back': { en: 'Back to Sokrat Study', hr: 'Natrag na Sokrat Study', it: 'Torna a Sokrat Study', de: 'Zurück zu Sokrat Study' },
    // F6 ①/1 — odobrenje.html (korisnikov AI traži pristup, ADR-038)
    'oauth.pageTitle': { en: 'Connect your AI — Sokrat Study', hr: 'Poveži svoj AI — Sokrat Study', it: 'Collega la tua IA - Sokrat Study', de: 'Verbinde deine KI - Sokrat Study' },
    'oauth.title': { en: 'Connect your AI to Sokrat Study', hr: 'Poveži svoj AI sa Sokrat Studyjem', it: 'Collega la tua IA a Sokrat Study', de: 'Verbinde deine KI mit Sokrat Study' },
    'oauth.client': { en: 'App', hr: 'Aplikacija', it: 'App', de: 'App' },
    'oauth.host': { en: 'Returns to', hr: 'Vraća se na', it: 'Torna a', de: 'Zurück zu' },
    'oauth.account': { en: 'Your account', hr: 'Tvoj račun', it: 'Il tuo account', de: 'Dein Konto' },
    'oauth.switch': { en: 'Not you? Sign in with another account', hr: 'Nisi ti? Prijavi se drugim računom', it: 'Non sei tu? Accedi con un altro account', de: 'Das bist nicht du? Melde dich mit einem anderen Konto an' },
    'oauth.switched': { en: 'Signed out. Sign in with the right account, then start connecting again in your AI app — this request belonged to the other account.', hr: 'Odjavljen si. Prijavi se pravim računom, pa ponovno pokreni spajanje u svojoj AI aplikaciji — ovaj zahtjev pripadao je drugom računu.', it: "Disconnesso. Accedi con l'account giusto, poi riavvia il collegamento nella tua app di IA: questa richiesta apparteneva all'altro account.", de: 'Abgemeldet. Melde dich mit dem richtigen Konto an und stelle dann die Verbindung in deiner KI-App wieder her. Diese Anfrage stammte vom anderen Konto.' },
    'oauth.scope': { en: 'It will be able to see your own study materials. It never sees other people\'s materials.', hr: 'Moći će vidjeti tvoje materijale za učenje. Tuđe materijale nikad ne vidi.', it: 'Potrà vedere i tuoi materiali di studio. Non vede mai i materiali di altre persone.', de: 'Die App kann deine eigenen Lernmaterialien einsehen. Die Materialien anderer sieht sie nie.' },
    'oauth.allow': { en: 'Allow', hr: 'Dopusti', it: 'Consenti', de: 'Erlauben' },
    'oauth.deny': { en: 'Deny', hr: 'Odbij', it: 'Rifiuta', de: 'Ablehnen' },
    'oauth.signinLink': { en: 'Sign in to Sokrat Study', hr: 'Prijavi se u Sokrat Study', it: 'Accedi a Sokrat Study', de: 'Bei Sokrat Study anmelden' },
    'oauth.signin': { en: 'Sign in to Sokrat Study — we will open sign-in in a second window. Leave this page open; it continues on its own.', hr: 'Prijavi se u Sokrat Study — prijavu otvaramo u drugom prozoru. Ovu stranicu ostavi otvorenu, nastavlja sama.', it: "Accedi a Sokrat Study: apriremo l'accesso in una seconda finestra. Lascia aperta questa pagina, proseguirà da sola.", de: 'Melde dich bei Sokrat Study an: Wir öffnen die Anmeldung in einem zweiten Fenster. Lass diese Seite offen, sie geht von selbst weiter.' },
    'oauth.signinWaiting': { en: 'Waiting for you to sign in in the other window — come back here when you are done.', hr: 'Čekam da se prijaviš u drugom prozoru — vrati se ovamo kad završiš.', it: "In attesa che tu acceda nell'altra finestra: torna qui quando hai finito.", de: 'Wir warten darauf, dass du dich im anderen Fenster anmeldest. Komm danach hierher zurück.' },
    'oauth.signinBlocked': { en: 'Your browser blocked the new window. Open Sokrat Study in another tab, sign in there, then come back to this page.', hr: 'Preglednik je zaustavio novi prozor. Otvori Sokrat Study u drugoj kartici, prijavi se ondje i vrati se na ovu stranicu.', it: "Il browser ha bloccato la nuova finestra. Apri Sokrat Study in un'altra scheda, accedi lì e poi torna a questa pagina.", de: 'Dein Browser hat das neue Fenster blockiert. Öffne Sokrat Study in einem anderen Tab, melde dich dort an und kehre dann zu dieser Seite zurück.' },
    'oauth.missing': { en: 'This link is incomplete — start connecting again from your AI app.', hr: 'Poveznica nije potpuna — pokreni povezivanje ponovno iz svoje AI aplikacije.', it: 'Questo link è incompleto: riavvia il collegamento dalla tua app di IA.', de: 'Dieser Link ist unvollständig. Versuche erneut, über deine KI-App eine Verbindung herzustellen.' },
    'oauth.blocked': { en: 'This app is not one we recognise, so it cannot be connected.', hr: 'Ovu aplikaciju ne prepoznajemo, pa se ne može povezati.', it: 'Non riconosciamo questa app, quindi non può essere collegata.', de: 'Diese App ist uns nicht bekannt, daher kann keine Verbindung hergestellt werden.' },
    'oauth.noProject': { en: 'This page is running on localhost with no project selected, so it cannot connect anything. Set the staging override in this browser and reload.', hr: 'Ova stranica radi na localhostu bez odabranog projekta, pa ništa ne može povezati. Postavi prebacivanje na staging u ovom pregledniku i osvježi stranicu.', it: "Questa pagina è in esecuzione su localhost senza un progetto selezionato, quindi non può collegare nulla. Imposta l'override di staging in questo browser e ricarica.", de: 'Diese Seite läuft auf localhost, ohne dass ein Projekt ausgewählt ist, daher kann sie keine Verbindung herstellen. Lege in diesem Browser die Staging-Überschreibung fest und lade die Seite neu.' },
    'oauth.error': { en: 'That did not work — please try again.', hr: 'Nije uspjelo — pokušaj ponovno.', it: 'Non ha funzionato: riprova.', de: 'Das hat nicht geklappt. Bitte versuch es noch einmal.' },
    'oauth.done': { en: 'Connected — returning to your AI app…', hr: 'Povezano — vraćamo te u tvoju AI aplikaciju…', it: 'Collegata: torno alla tua app di IA…', de: 'Verbunden. Zurück zu deiner KI-App…' },
    'oauth.denied': { en: 'Not connected — returning to your AI app…', hr: 'Nije povezano — vraćamo te u tvoju AI aplikaciju…', it: 'Non collegata: torno alla tua app di IA…', de: 'Nicht verbunden. Zurück zu deiner KI-App…' },
    // F3/1: pravne stranice (contact/faq/privacy/terms) i odjava dijele zaglavlje — tekst TIJELA
    // pravnih stranica NIJE ovdje nego u jezičnim blokovima same stranice (`.jezik[lang]`).
    'legal.lang': { en: 'Language: English / Croatian / Italian', hr: 'Jezik: hrvatski / engleski / talijanski', it: 'Lingua: inglese / croato / italiano', de: 'Sprache: Englisch / Kroatisch' },
    'legal.back': { en: '← Back to app', hr: '← Natrag u aplikaciju', it: "← Torna all'app", de: '← Zurück zur App' },
    'legal.title.contact': { en: 'Contact — Sokrat Study', hr: 'Kontakt — Sokrat Study', it: 'Contatti - Sokrat Study', de: 'Kontakt - Sokrat Study' },
    'legal.title.faq': { en: 'FAQ — Sokrat Study', hr: 'Česta pitanja — Sokrat Study', it: 'Domande frequenti - Sokrat Study', de: 'FAQ - Sokrat Study' },
    'legal.title.privacy': { en: 'Privacy Policy — Sokrat Study', hr: 'Pravila privatnosti — Sokrat Study', it: 'Informativa sulla privacy - Sokrat Study', de: 'Datenschutzerklärung - Sokrat Study' },
    'legal.title.terms': { en: 'Terms of Use — Sokrat Study', hr: 'Uvjeti korištenja — Sokrat Study', it: "Condizioni d'uso - Sokrat Study", de: 'Nutzungsbedingungen - Sokrat Study' },
    'profile.editNamePh': { en: 'Your name', hr: 'Tvoje ime', it: 'Il tuo nome', de: 'Dein Name' },
    'profile.editBioPh': { en: 'A short description — what you study, what you are building.', hr: 'Kratak opis — što učiš i što gradiš.', it: 'Una breve descrizione: cosa studi, cosa stai costruendo.', de: 'Eine kurze Beschreibung. Was du studierst, was du entwickelst.' },
    // Temelj mreže (A1) — korisničko ime (`set_profile_handle`, supabase/f2-temelj-mreze.sql)
    'profile.handleLabel': { en: 'Username', hr: 'Korisničko ime', it: 'Nome utente', de: 'Benutzername' },
    'profile.handlePh': { en: 'username', hr: 'korisnicko_ime', it: 'nomeutente', de: 'Benutzername' },
    'profile.handleHint': { en: '3–20 characters: letters a–z, digits and _. You can change it once every 30 days.', hr: '3–20 znakova: slova a–z, brojke i _. Mijenja se jednom u 30 dana.', it: '3-20 caratteri: lettere a-z, cifre e _. Puoi cambiarlo una volta ogni 30 giorni.', de: '3-20 Zeichen: Buchstaben a-z, Ziffern und _. Du kannst den Namen alle 30 Tage einmal ändern.' },
    'profile.handleErrInvalid': { en: 'Username: 3–20 characters — letters a–z, digits and _.', hr: 'Korisničko ime: 3–20 znakova — slova a–z, brojke i _.', it: 'Nome utente: 3-20 caratteri, lettere a-z, cifre e _.', de: 'Benutzername: 3-20 Zeichen, Buchstaben a-z, Ziffern und _.' },
    'profile.handleErrReserved': { en: 'That username is reserved. Please pick another one.', hr: 'To ime je rezervirano. Odaberi drugo.', it: 'Questo nome utente è riservato. Scegline un altro.', de: 'Dieser Benutzername ist reserviert. Bitte wähle einen anderen aus.' },
    'profile.handleErrTaken': { en: 'That username is already taken.', hr: 'To korisničko ime je već zauzeto.', it: 'Questo nome utente è già in uso.', de: 'Dieser Benutzername ist bereits vergeben.' },
    'profile.handleErrCooldown': { en: 'You can change your username once every 30 days.', hr: 'Korisničko ime smiješ mijenjati jednom u 30 dana.', it: 'Puoi cambiare il nome utente una volta ogni 30 giorni.', de: 'Du kannst deinen Benutzernamen einmal alle 30 Tage ändern.' },
    'profile.handleErrClear': { en: 'A username can be changed, but not removed.', hr: 'Korisničko ime se može promijeniti, ali ne i obrisati.', it: 'Il nome utente si può cambiare, ma non rimuovere.', de: 'Ein Benutzername kann geändert, aber nicht gelöscht werden.' },
    'profile.editSave': { en: 'Save', hr: 'Spremi', it: 'Salva', de: 'Speichern' },
    'profile.editCancel': { en: 'Cancel', hr: 'Odustani', it: 'Annulla', de: 'Abbrechen' },
    'profile.editSaved': { en: 'Profile updated.', hr: 'Profil je spremljen.', it: 'Profilo aggiornato.', de: 'Profil aktualisiert.' },
    // F2/2 — profilna slika i naslovna (javan bucket; smanjivanje u pregledniku, js/profile-images.js)
    'profile.avatarLabel': { en: 'Profile photo', hr: 'Profilna slika', it: 'Foto del profilo', de: 'Profilfoto' },
    'profile.coverLabel': { en: 'Cover image', hr: 'Naslovna slika', it: 'Immagine di copertina', de: 'Titelbild' },
    'profile.avatarChange': { en: 'Change profile photo', hr: 'Promijeni profilnu sliku', it: 'Cambia la foto del profilo', de: 'Profilfoto ändern' },
    'profile.coverChange': { en: 'Edit cover', hr: 'Uredi naslovnu', it: 'Modifica la copertina', de: 'Titelbild bearbeiten' },
    'profile.cropTitleAvatar': { en: 'Adjust profile photo', hr: 'Namjesti profilnu sliku', it: 'Regola la foto del profilo', de: 'Profilfoto anpassen' },
    'profile.cropTitleCover': { en: 'Adjust cover image', hr: 'Namjesti naslovnu', it: "Regola l'immagine di copertina", de: 'Titelbild anpassen' },
    'profile.cropHint': { en: 'Drag to reposition, zoom with the slider.', hr: 'Povuci za pomak, zumiraj klizačem.', it: 'Trascina per riposizionare, usa il cursore per ingrandire.', de: 'Zum Verschieben ziehen, mit dem Schieberegler zoomen.' },
    'profile.cropZoom': { en: 'Zoom', hr: 'Zum', it: 'Zoom', de: 'Zoom' },
    'profile.imgRemove': { en: 'Remove', hr: 'Ukloni', it: 'Rimuovi', de: 'Entfernen' },
    'profile.imgUploading': { en: 'Uploading photo…', hr: 'Slika se šalje…', it: 'Caricamento della foto…', de: 'Foto wird hochgeladen…' },
    'profile.imgSaved': { en: 'Photo updated.', hr: 'Slika je spremljena.', it: 'Foto aggiornata.', de: 'Foto aktualisiert.' },
    'profile.imgRemoved': { en: 'Photo removed.', hr: 'Slika je uklonjena.', it: 'Foto rimossa.', de: 'Foto entfernt.' },
    'profile.imgErrDecode': { en: 'Could not read that file — choose a JPG, PNG or WebP image.', hr: 'Ne mogu pročitati datoteku — odaberi JPG, PNG ili WebP sliku.', it: "Impossibile leggere il file: scegli un'immagine JPG, PNG o WebP.", de: 'Diese Datei konnte nicht gelesen werden. Wähle ein JPG-, PNG- oder WebP-Bild aus.' },
    'profile.imgErrAuth': { en: 'Sign in again to change your photo.', hr: 'Prijavi se ponovno da promijeniš sliku.', it: 'Accedi di nuovo per cambiare la foto.', de: 'Melde dich erneut an, um dein Foto zu ändern.' },
    'profile.imgErrUpload': { en: 'Could not save the photo: ', hr: 'Slika nije spremljena: ', it: 'Impossibile salvare la foto: ', de: 'Das Foto konnte nicht gespeichert werden: ' },
    // Jedna gornja traka (K2b, spec §8). Do K2b je jezik bio dohvatljiv na 4 od 9
    // stranica, pa je i sam prekidač bio dio problema koji ova cigla rješava.
    'topbar.subjects': { en: 'Subjects', hr: 'Predmeti', it: 'Materie', de: 'Fächer' },
    'topbar.about': { en: 'About', hr: 'O nama', it: 'Informazioni', de: 'Über' },
    'topbar.subject': { en: 'Subject', hr: 'Predmet', it: 'Materia', de: 'Fach' },
    'topbar.study': { en: 'Study', hr: 'Učenje', it: 'Studio', de: 'Lernen' },
    'topbar.studio': { en: 'Studio', hr: 'Studio', it: 'Studio', de: 'Studio' },
    'topbar.back': { en: 'Go back', hr: 'Natrag', it: 'Indietro', de: 'Zurück' },
    'topbar.crumbs': { en: 'Breadcrumb', hr: 'Putanja', it: 'Percorso di navigazione', de: 'Navigationspfad' },
    // F3/2 (Leon, 16.09.): ime prekidača je NAMJERNO dvojezično u oba jezika — tko ne razumije
    // trenutni jezik, mora ipak naći gumb koji ga mijenja. Oznaka na gumbu = trenutni jezik.
    'topbar.lang': { en: 'Language / Jezik', hr: 'Jezik / Language', it: 'Lingua / Language', de: 'Sprache / Language' },
    'topbar.langCode': { en: 'EN', hr: 'HR', it: 'IT', de: 'DE' },
    // Nazivi godina studija ({n} = broj, {ord} = engleski redni broj) — prije zakucani u navigation.js / studio.js
    'year.name': { en: 'Year {n}', hr: '{n}. godina', it: 'Anno {n}', de: 'Jahr {n}' },
    'year.ordinal': { en: '{ord} Year', hr: '{n}. godina', it: '{n}° anno', de: '{n}. Jahr' },
    'year.subjects': { en: 'Year {n} subjects', hr: 'Predmeti {n}. godine', it: 'Materie del {n}° anno', de: 'Fächer im {n}. Jahr' },
    'lang.beta': { en: 'beta', hr: 'beta', it: 'beta', de: 'Beta' },

    // „Moji materijali" (F2) — osobni UGC-graditelj
    'materials.title': { en: 'My materials', hr: 'Moji materijali', it: 'I miei materiali', de: 'Meine Materialien' },
    'materials.desc': { en: 'Build your own study material — organise it in folders however you like. Private to you.', hr: 'Gradi vlastite materijale za učenje — složi ih na police kako god želiš. Vidljivo samo tebi.', it: 'Crea il tuo materiale di studio e organizzalo in cartelle come preferisci. Privato, solo tuo.', de: 'Erstelle dein eigenes Lernmaterial. Organisiere es in Ordnern, ganz wie du willst. Nur für dich.' },
    // C0 (ADR-029) — vlastiti materijal ima vlastitu stranicu; neprijavljen posjetitelj nikad ne vidi prazan ekran.
    'materials.signedOutTitle': { en: 'Build your own study material', hr: 'Gradi vlastiti materijal', it: 'Crea il tuo materiale di studio', de: 'Erstelle dein eigenes Lernmaterial' },
    'materials.signedOutDesc': { en: 'Your own cards, quizzes and notes — organised however you like, private to you, and synced across your devices. You need an account to start.', hr: 'Vlastite kartice, kvizovi i bilješke — složeni kako god želiš, vidljivi samo tebi i sinkronizirani među uređajima. Za početak treba račun.', it: 'Schede, quiz e appunti tuoi, organizzati come vuoi, privati e sincronizzati su tutti i tuoi dispositivi. Per iniziare serve un account.', de: 'Deine eigenen Lernkarten, Quizze und Notizen, ganz nach deinen Wünschen organisiert, nur für dich sichtbar und auf allen deinen Geräten synchronisiert. Du brauchst ein Konto, um loszulegen.' },
    'materials.signedOutCta': { en: 'Sign in to start', hr: 'Prijavi se za početak', it: 'Accedi per iniziare', de: 'Melde dich an, um loszulegen' },
    'materials.new': { en: 'New', hr: 'Novo', it: 'Nuovo', de: 'Neu' },
    'materials.newFolder': { en: 'New folder', hr: 'Nova polica', it: 'Nuova cartella', de: 'Neuer Ordner' },
    'materials.newStudy': { en: 'New material', hr: 'Novi materijal', it: 'Nuovo materiale', de: 'Neues Material' },
    'materials.addFolderIn': { en: 'New folder inside', hr: 'Nova polica unutra', it: 'Nuova cartella in', de: 'Neuer Ordner darin' },
    'materials.addStudyIn': { en: 'New material inside', hr: 'Novi materijal unutra', it: 'Nuovo materiale in', de: 'Neues Material darin' },
    'materials.rename': { en: 'Rename', hr: 'Preimenuj', it: 'Rinomina', de: 'Umbenennen' },
    'materials.delete': { en: 'Delete', hr: 'Obriši', it: 'Elimina', de: 'Löschen' },
    'materials.toggle': { en: 'Expand or collapse', hr: 'Otvori ili zatvori', it: 'Espandi o comprimi', de: 'Auf- oder zuklappen' },
    'materials.more': { en: 'More actions', hr: 'Više radnji', it: 'Altre azioni', de: 'Weitere Aktionen' },
    'materials.move': { en: 'Move to…', hr: 'Premjesti u…', it: 'Sposta in…', de: 'Verschieben nach…' },
    'materials.moveRoot': { en: 'Top level', hr: 'Na vrh (izvan police)', it: 'Livello principale', de: 'Oberste Ebene' },
    'materials.moveHere': { en: 'Here now', hr: 'Ovdje je', it: 'Già qui', de: 'Schon hier' },
    'materials.moveEmpty': { en: 'There is no folder to move it to yet — create one first.', hr: 'Još nema police u koju bi ga premjestio — prvo napravi policu.', it: "Non c'è ancora nessuna cartella in cui spostarlo: creane prima una.", de: 'Es gibt noch keinen Ordner, in den du es verschieben kannst. Erstelle zuerst einen.' },
    'materials.moved': { en: 'Moved.', hr: 'Premješteno.', it: 'Spostato.', de: 'Verschoben.' },
    'materials.loading': { en: 'Loading your materials…', hr: 'Učitavam tvoje materijale…', it: 'Caricamento dei tuoi materiali…', de: 'Deine Materialien werden geladen…' },
    'materials.retry': { en: 'Try again', hr: 'Pokušaj ponovno', it: 'Riprova', de: 'Nochmal versuchen' },
    'materials.emptyTitle': { en: 'Nothing here yet', hr: 'Ovdje još nema ničega', it: 'Ancora niente qui', de: 'Hier ist noch nichts' },
    'materials.emptySub': { en: 'Create a folder to organise your studies, or a material to start building.', hr: 'Napravi policu da posložiš materijale ili odmah kreni graditi novi materijal.', it: 'Crea una cartella per organizzare i tuoi studi o un materiale per iniziare a costruire.', de: 'Erstelle einen Ordner, um dein Lernen zu organisieren, oder ein Material, um loszulegen.' },
    'materials.errLoad': { en: 'Could not load your materials.', hr: 'Ne mogu učitati tvoje materijale.', it: 'Impossibile caricare i tuoi materiali.', de: 'Deine Materialien konnten nicht geladen werden.' },
    'materials.errAuth': { en: 'You need to be signed in.', hr: 'Moraš biti prijavljen.', it: "Devi aver effettuato l'accesso.", de: 'Du musst angemeldet sein.' },
    'materials.errDenied': { en: 'That is not yours.', hr: 'To nije tvoje.', it: 'Questo non è tuo.', de: 'Das gehört dir nicht.' },
    'materials.errMissing': { en: 'That item no longer exists.', hr: 'Ta stavka više ne postoji.', it: 'Questo elemento non esiste più.', de: 'Dieser Eintrag existiert nicht mehr.' },
    'materials.errDeleted': { en: 'That item is in the bin.', hr: 'Ta je stavka obrisana.', it: 'Questo elemento è nel cestino.', de: 'Dieser Eintrag ist im Papierkorb.' },
    'materials.errCycle': { en: 'A folder cannot be moved into itself.', hr: 'Polica se ne može premjestiti u samu sebe.', it: 'Una cartella non può essere spostata dentro se stessa.', de: 'Ein Ordner kann nicht in sich selbst verschoben werden.' },
    'materials.errNotFolder': { en: 'Only folders can contain items.', hr: 'Samo polica može sadržavati stavke.', it: 'Solo le cartelle possono contenere elementi.', de: 'Nur Ordner können Elemente enthalten.' },
    'materials.errParentDeleted': { en: 'Restore the parent folder first.', hr: 'Prvo vrati nadređenu policu.', it: 'Ripristina prima la cartella superiore.', de: 'Stelle zuerst den übergeordneten Ordner wieder her.' },
    'materials.errName': { en: 'Please enter a name.', hr: 'Upiši naziv.', it: 'Inserisci un nome.', de: 'Bitte gib einen Namen ein.' },
    'materials.errKind': { en: 'Unknown item type.', hr: 'Nepoznat tip stavke.', it: 'Tipo di elemento sconosciuto.', de: 'Unbekannter Elementtyp.' },
    'materials.errReorder': { en: 'The list changed — please try again.', hr: 'Popis se promijenio — pokušaj ponovno.', it: "L'elenco è cambiato: riprova.", de: 'Die Liste hat sich geändert. Bitte versuch es noch einmal.' },
    'materials.errQuota': { en: 'You have reached the limit of {n} folders and materials. Delete some you no longer need to make room.', hr: 'Granica je {n} polica i materijala i već je dosegnuta. Obriši nešto što ti više ne treba da oslobodiš mjesto.', it: 'Hai raggiunto il limite di {n} cartelle e materiali. Elimina quelli che non ti servono più per fare spazio.', de: 'Du hast die Obergrenze von {n} Ordnern und Materialien erreicht. Lösche einige, die du nicht mehr brauchst, um Platz zu schaffen.' },
    'materials.errConflict': { en: 'This was edited elsewhere. Reload and try again.', hr: 'Ovo je uređeno drugdje. Osvježi pa pokušaj ponovno.', it: 'È stato modificato altrove. Ricarica e riprova.', de: 'Das wurde an anderer Stelle bearbeitet. Lade die Seite neu und versuch es noch einmal.' },
    'materials.errNotStudy': { en: 'Only materials hold content, folders do not.', hr: 'Samo materijali nose sadržaj, police ne.', it: 'Solo i materiali contengono contenuti, le cartelle no.', de: 'Nur Materialien enthalten Inhalte, Ordner hingegen nicht.' },
    'materials.errGeneric': { en: 'Something went wrong. Please try again.', hr: 'Nešto je pošlo po zlu. Pokušaj ponovno.', it: 'Qualcosa è andato storto. Riprova.', de: 'Es ist ein Fehler aufgetreten. Bitte versuche es noch einmal.' },
    'materials.errNoTable': { en: 'Not available on this environment yet.', hr: 'Još nije dostupno na ovom okruženju.', it: 'Non ancora disponibile in questo ambiente.', de: 'In dieser Umgebung noch nicht verfügbar.' },
    'materials.drag': { en: 'Drag to move', hr: 'Povuci za premještanje', it: 'Trascina per spostare', de: 'Zum Verschieben ziehen' },
    'materials.phFolder': { en: 'Folder name…', hr: 'Naziv police…', it: 'Nome della cartella…', de: 'Ordnername…' },
    'materials.phStudy': { en: 'Material name…', hr: 'Naziv materijala…', it: 'Nome del materiale…', de: 'Name des Materials…' },
    'materials.save': { en: 'Save', hr: 'Spremi', it: 'Salva', de: 'Speichern' },
    'materials.cancel': { en: 'Cancel', hr: 'Odustani', it: 'Annulla', de: 'Abbrechen' },
    'materials.created': { en: 'Created.', hr: 'Napravljeno.', it: 'Creato.', de: 'Erstellt.' },
    'materials.renamed': { en: 'Renamed.', hr: 'Preimenovano.', it: 'Rinominato.', de: 'Umbenannt.' },
    'materials.deleted': { en: 'Deleted.', hr: 'Obrisano.', it: 'Eliminato.', de: 'Gelöscht.' },
    'materials.restored': { en: 'Restored.', hr: 'Vraćeno.', it: 'Ripristinato.', de: 'Wiederhergestellt.' },
    'materials.undo': { en: 'Undo delete', hr: 'Vrati obrisano', it: "Annulla l'eliminazione", de: 'Löschen rückgängig machen' },
    // F3 — otvaranje study-čvora u Studio editoru
    'materials.learn': { en: 'Study', hr: 'Uči', it: 'Studia', de: 'Lernen' },
    'materials.open': { en: 'Edit material', hr: 'Uredi materijal', it: 'Modifica il materiale', de: 'Material bearbeiten' },
    'materials.errLearn': { en: 'This material cannot be opened for studying.', hr: 'Ovaj se materijal ne može otvoriti za učenje.', it: 'Questo materiale non può essere aperto per lo studio.', de: 'Dieses Material kann nicht zum Lernen geöffnet werden.' },
    'materials.errNoEditor': { en: 'The editor is not available here yet.', hr: 'Editor ovdje još nije dostupan.', it: "L'editor non è ancora disponibile qui.", de: 'Der Editor ist hier noch nicht verfügbar.' },
    'studio.myMaterials': { en: 'My materials', hr: 'Moji materijali', it: 'I miei materiali', de: 'Meine Materialien' },
    'studio.nodeHint': { en: 'Personal material — only you can see it.', hr: 'Osobni materijal — vidiš ga samo ti.', it: 'Materiale personale: lo vedi solo tu.', de: 'Persönliches Material: Das kannst nur du sehen.' },
    'studio.loadingNode': { en: 'Loading your material…', hr: 'Učitavam materijal…', it: 'Caricamento del tuo materiale…', de: 'Dein Material wird geladen…' },
    'studio.structure': { en: 'Structure', hr: 'Struktura', it: 'Struttura', de: 'Struktur' },
    'studio.catalogNotLoaded': { en: 'The catalogue is not loaded.', hr: 'Katalog nije učitan.', it: 'Il catalogo non è stato caricato.', de: 'Der Katalog wurde nicht geladen.' },
    'studio.catalogEmpty': { en: 'There are no subjects in the catalogue.', hr: 'Nema predmeta u katalogu.', it: 'Non ci sono materie nel catalogo.', de: 'Es gibt keine Fächer im Katalog.' },
    'studio.oldEditor': { en: 'Old editor', hr: 'Stari editor', it: 'Vecchio editor', de: 'Alter Editor' },
    'studio.edit': { en: 'Edit', hr: 'Uredi', it: 'Modifica', de: 'Bearbeiten' },
    'studio.newScript': { en: 'New script', hr: 'Nova skripta', it: 'Nuovo script', de: 'Neues Skript' },
    'studio.wizardSoon': { en: 'The new script wizard is coming soon.', hr: 'Čarobnjak za novu skriptu uskoro stiže.', it: 'La procedura guidata per i nuovi script arriverà presto.', de: 'Der neue Skript-Assistent kommt bald.' },
    'studio.emptyTitle': { en: 'Select a script from the tree on the left', hr: 'Odaberi skriptu iz stabla lijevo', it: "Seleziona uno script dall'albero a sinistra", de: 'Wähle ein Skript aus der Baumstruktur auf der linken Seite aus' },
    'studio.colors': { en: 'Section colours', hr: 'Boje sekcija', it: 'Colori delle sezioni', de: 'Farben der Abschnitte' },
    'studio.colorsHint': { en: 'Click the square beside a section title to set its colour. Cards, quiz, fill and learn inherit it.', hr: 'Klikni kvadratić uz naslov sekcije — boja se nasljeđuje na kartice, kviz, dopune i learn.', it: 'Clicca sul quadratino accanto al titolo di una sezione per scegliere il colore. Schede, quiz, completamenti e studio lo ereditano.', de: 'Klicke auf das Quadrat neben einem Abschnittstitel, um dessen Farbe festzulegen. Lernkarten, Quiz, Lücken und Lernen übernehmen diese Farbe.' },
    'studio.howEdit': { en: 'How to edit', hr: 'Kako urediti', it: 'Come modificare', de: 'So bearbeitest du' },
    'studio.howEditHint': { en: 'Click Edit above to change titles, text and colours. Drag the handle to reorder blocks and sections.', hr: 'Klikni Uredi gore pa mijenjaj naslove, tekst i boje. Povuci ručku za preslagivanje blokova i sekcija.', it: 'Clicca su Modifica qui sopra per cambiare titoli, testo e colori. Trascina la maniglia per riordinare blocchi e sezioni.', de: 'Klick oben auf „Bearbeiten“, um Titel, Text und Farben zu ändern. Zieh den Griff, um Blöcke und Abschnitte neu anzuordnen.' },
    'studio.publishHint': { en: 'Publish saves your changes and checks for conflicts.', hr: 'Objava sprema promjene i provjerava sukobe.', it: 'Pubblica salva le tue modifiche e controlla se ci sono conflitti.', de: 'Mit „Veröffentlichen“ speicherst du deine Änderungen und überprüfst, ob Konflikte vorliegen.' },
    'studio.cards': { en: 'Cards', hr: 'Kartice', it: 'Schede', de: 'Karten' },
    'studio.quiz': { en: 'Quiz', hr: 'Kviz', it: 'Quiz', de: 'Quiz' },
    'studio.fill': { en: 'Fill', hr: 'Dopuni', it: 'Completa', de: 'Lücken' },
    'studio.modes': { en: 'modes', hr: 'moda', it: 'modalità', de: 'Modi' },
    'studio.editingTag': { en: 'editing draft', hr: 'uređuješ nacrt', it: 'modifica della bozza', de: 'Entwurf in Bearbeitung' },
    'studio.previewTag': { en: 'preview', hr: 'pregled', it: 'anteprima', de: 'Vorschau' },
    'studio.noModes': { en: 'This material has no content yet.', hr: 'Ova skripta još nema sadržaja.', it: 'Questo materiale non ha ancora contenuti.', de: 'Dieses Material enthält noch keinen Inhalt.' },
    'studio.dragCat': { en: 'Drag to reorder section', hr: 'Povuci za preslagivanje sekcije', it: 'Trascina per riordinare la sezione', de: 'Ziehen, um den Abschnitt neu anzuordnen' },
    'studio.renameCat': { en: 'Rename section', hr: 'Uredi naziv sekcije', it: 'Rinomina la sezione', de: 'Abschnitt umbenennen' },
    'studio.v1Note': { en: 'This is an older format. Convert it to blocks to edit:', hr: 'Stari format. Prebaci na blokove za uređivanje:', it: 'Questo è un formato più vecchio. Convertilo in blocchi per modificarlo:', de: 'Das ist ein älteres Format. Wandle es zur Bearbeitung in Blöcke um:' },
    'studio.migrate': { en: 'Edit as blocks', hr: 'Uredi kao blokove', it: 'Modifica come blocchi', de: 'Als Blöcke bearbeiten' },
    'studio.learnEmpty': { en: 'There is no learn content in this script.', hr: 'Nema learn-sadržaja u ovoj skripti.', it: 'Questo script non ha contenuti di studio.', de: 'Dieses Skript enthält keine Lerninhalte.' },
    'studio.paneEmpty': { en: 'There is no content in this mode.', hr: 'Nema sadržaja u ovom modu.', it: 'Non ci sono contenuti in questa modalità.', de: 'In diesem Modus gibt es keine Inhalte.' },
    'studio.migrated': { en: 'Section converted to blocks; existing content is the first block.', hr: 'Sekcija prebačena na blokove — postojeći sadržaj je sad prvi blok.', it: 'Sezione convertita in blocchi: il contenuto esistente è il primo blocco.', de: 'Der Abschnitt wurde in Blöcke umgewandelt; der bestehende Inhalt bildet den ersten Block.' },
    'studio.changes': { en: 'changes', hr: 'izmjena', it: 'modifiche', de: 'Änderungen' },
    'studio.oneChange': { en: 'change', hr: 'izmjena', it: 'modifica', de: 'Änderung' },
    'studio.published': { en: 'published', hr: 'objavljeno', it: 'pubblicato', de: 'veröffentlicht' },
    'studio.nothingToPublish': { en: 'There are no changes to publish.', hr: 'Nema izmjena za objavu.', it: 'Non ci sono modifiche da pubblicare.', de: 'Es gibt keine Änderungen zu veröffentlichen.' },
    'studio.nothingToDiscard': { en: 'There are no changes to discard.', hr: 'Nema izmjena za odbacivanje.', it: 'Non ci sono modifiche da scartare.', de: 'Es gibt keine Änderungen, die verworfen werden müssen.' },
    // M4 — panel „Tvoj AI". Ovi ključevi PRIJE nisu postojali, pa je engleski korisnik gledao
    // hrvatski rezervni niz iz studio.js. Tekst opisuje ADR-026: AI dolazi s korisnikove strane.
    'studio.aiTitle': { en: 'Your AI', hr: 'Tvoj AI', it: 'La tua IA', de: 'Deine KI' },
    'studio.soon': { en: 'SOON', hr: 'USKORO', it: 'PRESTO', de: 'BALD' },
    'studio.aiHint': { en: 'Connect the AI you already use, hand it your notes — it puts the finished material on your shelf.', hr: 'Spoji AI koji već koristiš pa mu daj svoje bilješke — gotov materijal stavit će ti na policu.', it: "Collega l'IA che già usi e dalle i tuoi appunti: il materiale finito arriva sul tuo scaffale.", de: 'Verbinde die KI, die du bereits nutzt, gib ihr deine Notizen. Sie legt das fertige Material in dein Regal.' },
    // F6 ②/5.1 — prozor „Spoji svoj AI" (js/connect-ai.js). Nazivi gumba u Claudeu/ChatGPT-u
    // ostaju na engleskom jer ih korisnik tako vidi u njihovoj aplikaciji (istraženo 03.10.).
    'connectAi.button': { en: 'Connect your AI', hr: 'Spoji svoj AI', it: 'Collega la tua IA', de: 'Verbinde deine KI' },
    'connectAi.title': { en: 'Connect your AI', hr: 'Spoji svoj AI', it: 'Collega la tua IA', de: 'Verbinde deine KI' },
    'connectAi.lead': { en: 'Add Sokrat to the AI you already use, once. Then ask it to build a study material from your notes — it lands on your shelf.', hr: 'Jednom dodaj Sokrat u AI koji već koristiš. Onda ga zamoli da od tvojih bilježaka napravi materijal — stići će ti na policu.', it: "Aggiungi Sokrat all'IA che già usi, una volta sola. Poi chiedile di creare un materiale di studio dai tuoi appunti: arriva sul tuo scaffale.", de: 'Füge Sokrat einmalig zu der KI hinzu, die du bereits nutzt. Bitte sie dann, aus deinen Notizen Lernmaterial zu erstellen. Es landet direkt in deinem Regal.' },
    // Put u Claudeu izmjeren 17.11. (Plugins → Add → Add custom connector → Continue → Add → Connect).
    'connectAi.claude1': { en: 'Copy the address below and click Open Claude.', hr: 'Kopiraj adresu ispod i klikni Otvori Claude.', it: "Copia l'indirizzo qui sotto e clicca su Apri Claude.", de: 'Kopiere die Adresse unten und klicke auf „Claude öffnen“.' },
    'connectAi.claude2': { en: 'Top right: Add → Add custom connector. Name it Sokrat, paste the address, then Continue → Add.', hr: 'Gore desno: Add → Add custom connector. Ime: Sokrat, zalijepi adresu, pa Continue → Add.', it: "In alto a destra: Aggiungi → Aggiungi connettore personalizzato. Chiamalo Sokrat, incolla l'indirizzo, poi Continua → Aggiungi.", de: 'Oben rechts: Hinzufügen → Benutzerdefinierten Connector hinzufügen. Nenne ihn „Sokrat“, füge die Adresse ein und klicke dann auf „Weiter“ → „Hinzufügen“.' },
    'connectAi.claude3': { en: 'Click Connect, then Allow on the Sokrat page.', hr: 'Klikni Connect, pa Dopusti na Sokratovoj stranici.', it: 'Clicca su Connetti, poi su Consenti nella pagina di Sokrat.', de: 'Klicke auf „Verbinden“ und dann auf „Zulassen“ auf der Sokrat-Seite.' },
    'connectAi.signinFirst': { en: 'Sign in to Sokrat first — then connecting takes one click.', hr: 'Prvo se prijavi u Sokrat — onda je spajanje jedan klik.', it: 'Accedi prima a Sokrat: poi il collegamento richiede un solo clic.', de: 'Melde dich zuerst bei Sokrat an. Dann klappt die Verbindung mit einem Klick.' },
    'connectAi.claudeNote': { en: 'Works on every Claude plan; the free plan allows one custom connector.', hr: 'Radi na svim Claude paketima; besplatni dopušta jedan vlastiti konektor.', it: 'Funziona con tutti i piani di Claude; il piano gratuito consente un connettore personalizzato.', de: 'Funktioniert mit jedem Claude-Tarif; der kostenlose Tarif erlaubt einen benutzerdefinierten Connector.' },
    'connectAi.gpt1': { en: 'In ChatGPT open Settings → Apps → Advanced settings and turn on Developer mode.', hr: 'U ChatGPT-u otvori Settings → Apps → Advanced settings i uključi Developer mode.', it: 'In ChatGPT apri Impostazioni → App → Impostazioni avanzate e attiva la modalità sviluppatore.', de: 'Öffne in ChatGPT „Einstellungen“ → „Apps“ → „Erweiterte Einstellungen“ und aktiviere den Entwicklermodus.' },
    'connectAi.gpt2': { en: 'Click Create app.', hr: 'Klikni Create app.', it: 'Clicca su Crea app.', de: 'Klicke auf „App erstellen“.' },
    'connectAi.gpt3': { en: 'Paste the address below, leave Authentication on OAuth and create the app.', hr: 'Zalijepi adresu ispod, Authentication ostavi na OAuth i napravi aplikaciju.', it: "Incolla l'indirizzo qui sotto, lascia l'autenticazione su OAuth e crea l'app.", de: 'Füge die Adresse unten ein, lass die Authentifizierung auf „OAuth“ stehen und erstelle die App.' },
    'connectAi.gpt4': { en: 'Sign in with your Sokrat account and allow access.', hr: 'Prijavi se svojim Sokrat računom i dopusti pristup.', it: "Accedi con il tuo account Sokrat e consenti l'accesso.", de: 'Melde dich mit deinem Sokrat-Konto an und erteile den Zugriff.' },
    'connectAi.gptNote': { en: 'Needs ChatGPT Plus or higher. Developer mode is meant for advanced users — ChatGPT explains it before you turn it on.', hr: 'Treba ChatGPT Plus ili više. Developer mode je za naprednije korisnike — ChatGPT ga objasni prije uključivanja.', it: 'Serve ChatGPT Plus o superiore. La modalità sviluppatore è pensata per utenti esperti: ChatGPT la spiega prima che tu la attivi.', de: 'Erfordert ChatGPT Plus oder höher. Der Entwicklermodus ist für fortgeschrittene Nutzer gedacht. ChatGPT erklärt das, bevor du ihn aktivierst.' },
    'connectAi.copy': { en: 'Copy address', hr: 'Kopiraj adresu', it: "Copia l'indirizzo", de: 'Adresse kopieren' },
    'connectAi.copied': { en: 'Address copied.', hr: 'Adresa je kopirana.', it: 'Indirizzo copiato.', de: 'Adresse kopiert.' },
    'connectAi.copyManual': { en: 'Copy the selected address.', hr: 'Kopiraj označenu adresu.', it: "Copia l'indirizzo selezionato.", de: 'Die ausgewählte Adresse kopieren.' },
    'connectAi.open': { en: 'Open', hr: 'Otvori', it: 'Apri', de: 'Öffnen' },
    'connectAi.close': { en: 'Close', hr: 'Zatvori', it: 'Chiudi', de: 'Schließen' },
    'connectAi.other': { en: 'Connect another AI', hr: 'Spoji drugi AI', it: "Collega un'altra IA", de: 'Eine weitere KI verbinden' },
    'studio.addSection': { en: 'New section', hr: 'Nova sekcija', it: 'Nuova sezione', de: 'Neuer Abschnitt' },
    'studio.newSectionName': { en: 'New section', hr: 'Nova sekcija', it: 'Nuova sezione', de: 'Neuer Abschnitt' },
    'studio.emptyEditHint': { en: 'Empty so far. Add your first section and start writing.', hr: 'Prazno je. Dodaj prvu sekciju pa počni pisati.', it: 'Ancora vuoto. Aggiungi la prima sezione e inizia a scrivere.', de: 'Bisher noch leer. Füge deinen ersten Abschnitt hinzu und fang an zu schreiben.' },
    'studio.addSectionFail': { en: 'Could not add the section.', hr: 'Sekciju nije bilo moguće dodati.', it: 'Impossibile aggiungere la sezione.', de: 'Der Abschnitt konnte nicht hinzugefügt werden.' },
    // M3b — kvadratići boje. „⊘" NIJE „bez boje" nego povratak na nasljeđivanje (UGC_SPEC §3).
    'studio.colorPick': { en: 'Section colour', hr: 'Boja sekcije', it: 'Colore della sezione', de: 'Farbe des Abschnitts' },
    'studio.colorCustom': { en: 'Custom colour', hr: 'Vlastita boja', it: 'Colore personalizzato', de: 'Individuelle Farbe' },
    'studio.colorPickItem': { en: 'Item colour', hr: 'Boja stavke', it: "Colore dell'elemento", de: 'Farbe der Elemente' },
    'studio.colorInherit': { en: 'Inherit the section colour', hr: 'Naslijedi boju sekcije', it: 'Eredita il colore della sezione', de: 'Die Farbe des Abschnitts übernehmen' },
    'studio.delCat': { en: 'Delete section', hr: 'Obriši sekciju', it: 'Elimina sezione', de: 'Abschnitt löschen' },
    'studio.delCatTitle': { en: 'Delete this section?', hr: 'Obrisati sekciju?', it: 'Eliminare questa sezione?', de: 'Diesen Abschnitt löschen?' },
    'studio.delCatMsg': {
      en: 'Section “{name}” and everything in it (cards, quiz, fill, learn) will be removed from the draft. You can bring it back with “Discard”.',
      hr: 'Sekcija „{name}" i sve u njoj (kartice, kviz, fill, learn) miču se iz drafta. Možeš je vratiti gumbom „Odbaci".',
      it: 'La sezione “{name}” e tutto ciò che contiene (schede, quiz, completamenti, studio) verranno rimossi dalla bozza. Puoi recuperarla con “Scarta”.',
      de: 'Der Abschnitt „{name}“ und alles darin (Lernkarten, Quiz, Lücken, Lernen) werden aus dem Entwurf entfernt. Du kannst ihn mit „Verwerfen“ wiederherstellen.'
    },
    'studio.del': { en: 'Delete', hr: 'Obriši', it: 'Elimina', de: 'Löschen' },
    'studio.delCatFail': { en: 'Could not delete the section.', hr: 'Sekciju nije bilo moguće obrisati.', it: 'Impossibile eliminare la sezione.', de: 'Der Abschnitt konnte nicht gelöscht werden.' },
    'studio.lastCat': {
      en: 'A material needs at least one section. Add a new one first, then delete this one.',
      hr: 'Materijal mora imati barem jednu sekciju. Najprije dodaj novu, pa obriši ovu.',
      it: 'Un materiale ha bisogno di almeno una sezione. Aggiungine prima una nuova, poi elimina questa.',
      de: 'Ein Material braucht mindestens einen Abschnitt. Füge zuerst einen neuen hinzu und lösche dann diesen hier.'
    },
    'studio.publishEmpty': { en: 'Add at least one section before publishing.', hr: 'Dodaj barem jednu sekciju prije objave.', it: 'Aggiungi almeno una sezione prima di pubblicare.', de: 'Füge vor der Veröffentlichung mindestens einen Abschnitt hinzu.' },
    'materials.delTitle': { en: 'Delete this item?', hr: 'Obrisati ovu stavku?', it: 'Eliminare questo elemento?', de: 'Diesen Eintrag löschen?' },
    'materials.delMsg': { en: 'You can restore it right after.', hr: 'Možeš je odmah vratiti.', it: 'Potrai ripristinarlo subito dopo.', de: 'Du kannst es gleich wiederherstellen.' },
    'materials.delMsgTree': { en: 'Everything inside it will be deleted too. You can restore it right after.', hr: 'Sve unutar nje se također briše. Možeš je odmah vratiti.', it: 'Verrà eliminato anche tutto ciò che contiene. Potrai ripristinarlo subito dopo.', de: 'Alles darin wird ebenfalls gelöscht. Du kannst es direkt danach wiederherstellen.' },
    'profile.cloudSync': { en: 'Cloud sync', hr: 'Sinkronizacija u oblak', it: 'Sincronizzazione cloud', de: 'Cloud-Synchronisierung' },
    'profile.syncAuto': { en: 'Your progress is backed up automatically while you study.', hr: 'Tvoj napredak se automatski sigurno pohranjuje dok učiš.', it: 'I tuoi progressi vengono salvati automaticamente mentre studi.', de: 'Dein Fortschritt wird während des Lernens automatisch gespeichert.' },
    'profile.syncNow': { en: 'Sync now', hr: 'Sinkroniziraj sada', it: 'Sincronizza ora', de: 'Jetzt synchronisieren' },
    'profile.progressOverview': { en: 'Progress overview', hr: 'Pregled napretka', it: 'Panoramica dei progressi', de: 'Fortschrittsübersicht' },
    'profile.privacyData': { en: 'Privacy & data', hr: 'Privatnost i podaci', it: 'Privacy e dati', de: 'Datenschutz und Daten' },
    // U2 (R1-UX): brisanje je sada STVARNO — cloud + ovaj uređaj, račun ostaje.
    'profile.deleteDesc': { en: 'Delete your entire study history — from the cloud and this device. Your account stays.', hr: 'Obriši cijelu povijest učenja — iz oblaka i s ovog uređaja. Račun ostaje.', it: 'Elimina tutta la tua cronologia di studio, dal cloud e da questo dispositivo. Il tuo account resta.', de: 'Lösche deinen gesamten Lernverlauf aus der Cloud und von diesem Gerät. Dein Konto bleibt bestehen.' },
    'profile.deleteCloud': { en: 'Delete study history', hr: 'Obriši povijest učenja', it: 'Elimina la cronologia di studio', de: 'Lernverlauf löschen' },
    // GDPR čl. 17 — self-service brisanje računa. Do 2026-08-08 je ovdje stajalo „pošalji mail".
    'profile.deleteAccount': { en: 'Delete account', hr: 'Obriši račun', it: "Elimina l'account", de: 'Konto löschen' },
    'profile.deleteAccountDesc': {
        en: 'Delete your account permanently. Everything goes: your progress, your materials and their images. This cannot be undone.',
        hr: 'Trajno obriši svoj račun. Ide sve: napredak, tvoji materijali i njihove slike. To se ne može poništiti.',
        it: 'Elimina il tuo account in modo definitivo. Sparisce tutto: progressi, materiali e relative immagini. Non si può annullare.',
        de: 'Lösche dein Konto endgültig. Alles wird gelöscht: dein Lernfortschritt, deine Materialien und deren Bilder. Dieser Vorgang kann nicht rückgängig gemacht werden.'
    },
    'profile.deleteAccountType': { en: 'Type DELETE to confirm', hr: 'Upiši DELETE za potvrdu', it: 'Scrivi DELETE per confermare', de: 'Gib „DELETE“ ein, um zu bestätigen' },
    'profile.deleteAccountGo': { en: 'Delete my account forever', hr: 'Obriši moj račun zauvijek', it: 'Elimina il mio account per sempre', de: 'Mein Konto endgültig löschen' },
    'profile.deleteAccountMismatch': { en: 'Type DELETE exactly to confirm.', hr: 'Upiši točno DELETE za potvrdu.', it: 'Scrivi esattamente DELETE per confermare.', de: 'Gib genau „DELETE“ ein, um zu bestätigen.' },
    'profile.deleteAccountTitle': { en: 'Delete account permanently?', hr: 'Trajno obrisati račun?', it: "Eliminare l'account in modo definitivo?", de: 'Konto endgültig löschen?' },
    'profile.deleteAccountConfirm': {
        en: 'Your account, progress, materials and images will be deleted for good. This cannot be undone.',
        hr: 'Tvoj račun, napredak, materijali i slike bit će obrisani zauvijek. To se ne može poništiti.',
        it: 'Il tuo account, i progressi, i materiali e le immagini verranno eliminati per sempre. Non si può annullare.',
        de: 'Dein Konto, dein Lernfortschritt, deine Materialien und Bilder werden endgültig gelöscht. Das lässt sich nicht rückgängig machen.'
    },
    'profile.deleteAccountWorking': { en: 'Deleting your account…', hr: 'Brišem tvoj račun…', it: "Eliminazione dell'account in corso…", de: 'Dein Konto wird gelöscht…' },
    'profile.deleteAccountFail': { en: 'Could not delete the account: ', hr: 'Račun se nije mogao obrisati: ', it: "Impossibile eliminare l'account: ", de: 'Das Konto konnte nicht gelöscht werden: ' },
    'profile.deleteAccountAdmin': {
        en: 'An administrator cannot delete their own account — the public catalogue images belong to it.',
        hr: 'Administrator ne može obrisati vlastiti račun — na njemu vise slike javnog kataloga.',
        it: "Un amministratore non può eliminare il proprio account: le immagini del catalogo pubblico appartengono a quell'account.",
        de: 'Ein Administrator kann sein eigenes Konto nicht löschen, denn die Bilder im öffentlichen Katalog gehören zu diesem Konto.'
    },
    'profile.deleteAccountStorage': { en: 'Your images could not be removed. Nothing was deleted.', hr: 'Tvoje slike se nisu mogle ukloniti. Ništa nije obrisano.', it: 'Non è stato possibile rimuovere le tue immagini. Non è stato eliminato nulla.', de: 'Deine Bilder konnten nicht entfernt werden. Es wurde nichts gelöscht.' },
    'profile.deleteAccountAuth': { en: 'You are not signed in.', hr: 'Nisi prijavljen.', it: "Non hai effettuato l'accesso.", de: 'Du bist nicht angemeldet.' },
    'profile.deleteAccountDone': { en: 'Your account has been deleted.', hr: 'Tvoj račun je obrisan.', it: 'Il tuo account è stato eliminato.', de: 'Dein Konto wurde gelöscht.' },
    'profile.noActivity': { en: 'No study activity yet — open a subject and start learning!', hr: 'Još nema aktivnosti — otvori predmet i počni učiti!', it: 'Ancora nessuna attività di studio: apri una materia e inizia a studiare!', de: 'Noch keine Lernaktivität. Öffne ein Fach und fang an zu lernen!' },
    'profile.cardsLearned': { en: 'cards learned', hr: 'naučenih kartica', it: 'schede imparate', de: 'Lernkarten gelernt' },
    'profile.quizzesTaken': { en: 'quizzes taken', hr: 'odrađenih kvizova', it: 'quiz svolti', de: 'absolvierte Quizze' },
    'profile.fillSolved': { en: 'fill-ins solved', hr: 'riješenih dopuna', it: 'completamenti risolti', de: 'Lückentexte gelöst' },
    'profile.tip.cards': { en: 'Flashcards learned', hr: 'Naučene kartice', it: 'Flashcard imparate', de: 'Lernkarten gelernt' },
    'profile.tip.quizzes': { en: 'Quizzes taken', hr: 'Odrađeni kvizovi', it: 'Quiz svolti', de: 'Absolvierte Quizze' },
    'profile.tip.fill': { en: 'Fill-in exercises solved', hr: 'Riješene dopune', it: 'Esercizi da completare risolti', de: 'Lückentexte gelöst' },
    'profile.avg': { en: 'avg', hr: 'prosj.', it: 'media', de: 'Ø' },

    // Lessons / Study chrome (dinamički iz navigation.js)
    'breadcrumb.lessons': { en: 'Lessons', hr: 'Lekcije', it: 'Lezioni', de: 'Lektionen' },
    'lesson.fallback': { en: 'Lesson', hr: 'Lekcija', it: 'Lezione', de: 'Lektion' },
    'toast.comingSoon': { en: 'Second Midterm is coming soon.', hr: 'Drugi kolokvij uskoro.', it: 'Il secondo parziale arriverà presto.', de: 'Die zweite Zwischenprüfung kommt bald.' },
    'lesson.comingSoonBadge': { en: 'coming soon', hr: 'uskoro', it: 'in arrivo', de: 'bald' },
    // P1 (POLICA) — skidanje predmeta na uređaj. Gumb nosi RADNJU, `offline.ready`
    // je stanje uz njega; zato „Ukloni s uređaja" i „Dostupno offline" nisu isti ključ.
    'offline.download': { en: 'Download for offline', hr: 'Skini za offline', it: "Scarica per l'uso offline", de: 'Für offline herunterladen' },
    'offline.working': { en: 'Downloading…', hr: 'Skidam…', it: 'Download in corso…', de: 'Wird heruntergeladen…' },
    'offline.ready': { en: 'Available offline', hr: 'Dostupno offline', it: 'Disponibile offline', de: 'Offline verfügbar' },
    'offline.remove': { en: 'Remove from device', hr: 'Ukloni s uređaja', it: 'Rimuovi dal dispositivo', de: 'Vom Gerät entfernen' },
    'offline.done': { en: 'Saved to device', hr: 'Spremljeno na uređaj', it: 'Salvato sul dispositivo', de: 'Auf dem Gerät gespeichert' },
    'offline.removed': { en: 'Removed from device', hr: 'Uklonjeno s uređaja', it: 'Rimosso dal dispositivo', de: 'Vom Gerät entfernt' },
    'offline.failed': { en: 'Download failed — nothing was saved', hr: 'Skidanje nije uspjelo — ništa nije spremljeno', it: 'Download non riuscito: non è stato salvato nulla', de: 'Download fehlgeschlagen. Es wurde nichts gespeichert' },
    // P3: skinuto ne zastarijeva samo (kes `sokrat-offline` prezivi deploy), pa
    // stanje mora biti VIDLJIVO. Osvjezavanje je na dodir -- nikad automatsko.
    'offline.stale': { en: 'Outdated version on device', hr: 'Zastarjela verzija na uređaju', it: 'Versione obsoleta sul dispositivo', de: 'Veraltete Version auf dem Gerät' },
    'offline.refresh': { en: 'Refresh', hr: 'Osvježi', it: 'Aggiorna', de: 'Aktualisieren' },
    'offline.refreshed': { en: 'Updated to the latest version', hr: 'Osvježeno na najnoviju verziju', it: "Aggiornato all'ultima versione", de: 'Auf die neueste Version aktualisiert' },
    // P2 (POLICA) — drugi izvor police: skinuti predmeti.
    'shelf.title': { en: 'Downloaded for offline', hr: 'Skinuto za offline', it: "Scaricato per l'uso offline", de: 'Zum Offline-Gebrauch heruntergeladen' },
    'shelf.empty': { en: 'Nothing downloaded yet. Open a subject and choose “Download for offline”.', hr: 'Još ništa nije skinuto. Otvori predmet i odaberi „Skini za offline”.', it: "Ancora niente di scaricato. Apri una materia e scegli “Scarica per l'uso offline”.", de: 'Es wurde noch nichts heruntergeladen. Öffne ein Fach und wähle „Für offline herunterladen“.' },
    'shelf.lastStudy': { en: 'Last studied', hr: 'Zadnje učenje', it: 'Ultimo studio', de: 'Zuletzt gelernt' },
    'shelf.notStarted': { en: 'Not started yet', hr: 'Još nedirnuto', it: 'Non ancora iniziato', de: 'Noch nicht begonnen' },
    'toast.loadError': { en: 'Could not load this subject. Please try again.', hr: 'Učitavanje predmeta nije uspjelo. Pokušaj ponovno.', it: 'Impossibile caricare questa materia. Riprova.', de: 'Dieses Fach konnte nicht geladen werden. Bitte versuche es erneut.' },

    // Razno
    'loading.subject': { en: 'Loading subject…', hr: 'Učitavanje predmeta…', it: 'Caricamento della materia…', de: 'Fach wird geladen…' },
    // ── IGRA „Od Lovrana do Dubrovnika" (plan/IGRA.md) ──
    'landing.igra.d': { en: 'Answer exam questions and travel down the Croatian coast. Three lives, 20 seconds a question.', hr: 'Odgovaraj na ispitna pitanja i putuj hrvatskom obalom. Tri života, 20 sekundi po pitanju.', it: "Rispondi alle domande d'esame e viaggia lungo la costa croata. Tre vite, 20 secondi a domanda.", de: 'Beantworte Prüfungsfragen und reise die kroatische Küste entlang. Drei Leben, 20 Sekunden pro Frage.' },
    'igra.play': { en: 'Play: From Lovran to Dubrovnik', hr: 'Igraj: Od Lovrana do Dubrovnika', it: 'Gioca: da Lovran a Dubrovnik', de: 'Spiel: Von Lovran nach Dubrovnik' },
    'igra.kicker': { en: 'Game · exam questions', hr: 'Igra · ispitna pitanja', it: "Gioco · domande d'esame", de: 'Spiel · Prüfungsfragen' },
    'igra.title': { en: 'From Lovran to Dubrovnik', hr: 'Od Lovrana do Dubrovnika', it: 'Da Lovran a Dubrovnik', de: 'Von Lovran nach Dubrovnik' },
    'igra.intro': { en: 'Answer exam questions and travel down the coast. The fewer people know an answer, the further it takes you. Three lives, 20 seconds per question, and the questions get harder as you head south.', hr: 'Odgovaraj na ispitna pitanja i putuj niz obalu. Što manje ljudi zna odgovor, to te dalje nosi. Tri života, 20 sekundi po pitanju, a pitanja su sve teža što si južnije.', it: "Rispondi alle domande d'esame e viaggia lungo la costa. Meno persone conoscono una risposta, più lontano ti porta. Tre vite, 20 secondi a domanda, e le domande si fanno più difficili man mano che scendi a sud.", de: 'Beantworte Prüfungsfragen und reise die Küste entlang. Je weniger Leute eine Antwort wissen, desto weiter kommst du. Drei Leben, 20 Sekunden pro Frage, und die Fragen werden schwieriger, je weiter du nach Süden kommst.' },
    'igra.stepFaculty': { en: 'Which faculty do you study at?', hr: 'Na kojem fakultetu studiraš?', it: 'A quale facoltà studi?', de: 'An welcher Fakultät studierst du?' },
    'igra.stepProgram': { en: 'Which programme?', hr: 'Koji studij?', it: 'Quale corso di studi?', de: 'Welcher Studiengang?' },
    'igra.stepSubject': { en: 'Choose a subject', hr: 'Izaberi predmet', it: 'Scegli una materia', de: 'Wähle ein Fach aus' },
    'igra.back': { en: 'Back', hr: 'Natrag', it: 'Indietro', de: 'Zurück' },
    'igra.year': { en: 'Year of study', hr: 'Godina studija', it: 'Anno di studi', de: 'Studienjahr' },
    'igra.yearN': { en: 'Year {n}', hr: '{n}. godina', it: 'Anno {n}', de: 'Jahr {n}' },
    'igra.best': { en: 'best {km} km', hr: 'rekord {km} km', it: 'record {km} km', de: 'Rekord {km} km' },
    'igra.new': { en: 'not played yet', hr: 'još nije igrano', it: 'non ancora giocato', de: 'noch nicht gespielt' },
    'igra.loading': { en: 'Loading the map and questions…', hr: 'Učitavam kartu i pitanja…', it: 'Caricamento della mappa e delle domande…', de: 'Die Karte und die Fragen werden geladen…' },
    'igra.loadError': { en: 'Could not load the game. Please try again.', hr: 'Igra se nije učitala. Pokušaj ponovno.', it: 'Impossibile caricare il gioco. Riprova.', de: 'Das Spiel konnte nicht geladen werden. Bitte versuche es noch einmal.' },
    'igra.tooFew': { en: 'This subject has {n} questions so far. The game needs at least {min}, so it is not ready yet.', hr: 'Ovaj predmet zasad ima {n} pitanja. Igra treba barem {min}, pa još nije spremna.', it: 'Questa materia ha finora {n} domande. Il gioco ne richiede almeno {min}, quindi non è ancora pronto.', de: 'Dieses Fach hat bisher {n} Fragen. Das Spiel braucht mindestens {min}, ist also noch nicht fertig.' },
    'igra.otherSubject': { en: 'Choose another subject', hr: 'Drugi predmet', it: "Scegli un'altra materia", de: 'Wähle ein anderes Fach aus' },
    'igra.kmFrom': { en: '{km} km from {start}', hr: '{km} km od {start}', it: '{km} km da {start}', de: '{km} km von {start} entfernt' },
    'igra.nextStop': { en: '{ime} in {km} km', hr: '{ime} za {km} km', it: '{ime} tra {km} km', de: '{ime} in {km} km' },
    'igra.pastGoal': { en: '{km} km past the finish', hr: '{km} km iza cilja', it: '{km} km oltre il traguardo', de: '{km} km hinter dem Ziel' },
    'igra.lives': { en: '{n} lives left', hr: 'Preostalo života: {n}', it: 'Vite rimaste: {n}', de: 'Noch {n} Leben übrig' },
    'igra.level1': { en: 'easy', hr: 'lako', it: 'facile', de: 'einfach' },
    'igra.level2': { en: 'medium', hr: 'srednje', it: 'media', de: 'mittel' },
    'igra.level3': { en: 'hard', hr: 'teško', it: 'difficile', de: 'schwer' },
    'igra.level4': { en: 'hardest', hr: 'najteže', it: 'molto difficile', de: 'am schwierigsten' },
    'igra.qN': { en: 'Question {n}', hr: '{n}. pitanje', it: 'Domanda {n}', de: 'Frage {n}' },
    'igra.rightKm': { en: 'Correct · +{km} km', hr: 'Točno · +{km} km', it: 'Giusto · +{km} km', de: 'Richtig · +{km} km' },
    'igra.wrong': { en: 'Wrong · you lose a life', hr: 'Netočno · gubiš život', it: 'Sbagliato · perdi una vita', de: 'Falsch · du verlierst ein Leben' },
    'igra.timeout': { en: 'Time is up · you lose a life', hr: 'Isteklo vrijeme · gubiš život', it: 'Tempo scaduto · perdi una vita', de: 'Die Zeit ist um · du verlierst ein Leben' },
    'igra.speed': { en: 'Answered in {s} s · speed ×{x}', hr: 'Odgovor za {s} s · brzina ×{x}', it: 'Risposta in {s} s · velocità ×{x}', de: 'Beantwortet in {s} s · Geschwindigkeit × {x}' },
    'igra.correctWas': { en: 'Correct answer: {odg}', hr: 'Točan odgovor: {odg}', it: 'Risposta giusta: {odg}', de: 'Richtige Antwort: {odg}' },
    'igra.next': { en: 'Next question', hr: 'Sljedeće pitanje', it: 'Prossima domanda', de: 'Nächste Frage' },
    'igra.end': { en: 'End of the road', hr: 'Kraj puta', it: 'Fine del viaggio', de: 'Ende der Reise' },
    'igra.inS': { en: 'in {s} s', hr: 'za {s} s', it: 'in {s} s', de: 'in {s} s' },
    'igra.noKm': { en: 'no kilometres', hr: 'bez kilometara', it: 'nessun chilometro', de: 'keine Kilometer' },
    'igra.endTitle': { en: 'end of the road', hr: 'kraj puta', it: 'fine del viaggio', de: 'Ende der Reise' },
    'igra.reached': { en: 'You reached {ime}', hr: 'Stigao si do: {ime}', it: 'Sei arrivato a {ime}', de: 'Du hast {ime} erreicht' },
    'igra.reachedGoal': { en: 'You made it to {ime}!', hr: 'Stigao si do cilja: {ime}!', it: "Ce l'hai fatta: sei arrivato a {ime}!", de: 'Du hast es bis {ime} geschafft!' },
    'igra.summary': { en: '{km} km in {n} questions, {tocnih} correct.', hr: '{km} km u {n} pitanja, točnih {tocnih}.', it: '{km} km in {n} domande, {tocnih} giuste.', de: '{km} km in {n} Fragen, {tocnih} richtig.' },
    'igra.newBest': { en: 'New personal best!', hr: 'Novi osobni rekord!', it: 'Nuovo record personale!', de: 'Neue persönliche Bestleistung!' },
    'igra.bestWas': { en: 'Your best: {km} km.', hr: 'Tvoj rekord: {km} km.', it: 'Il tuo record: {km} km.', de: 'Deine Bestleistung: {km} km.' },
    'igra.replay': { en: 'Replay the trip', hr: 'Ponovi put', it: 'Rivedi il viaggio', de: 'Die Reise noch einmal ansehen' },
    'igra.again': { en: 'Play again', hr: 'Igraj ponovno', it: 'Gioca ancora', de: 'Nochmal spielen' },
    // ŠKOLA › VJEŽBAJ (osnovna škola, bez računa). Sadržaj zadataka dolazi iz motora (hrvatski); ovdje je samo sučelje.
    'skola.title': { en: 'School', hr: 'Škola', it: 'Scuola', de: 'Schule' },
    'skola.kicker': { en: 'School · practice', hr: 'Škola · vježbanje', it: 'Scuola · esercizi', de: 'Schule · Übung' },
    'skola.entry.k': { en: 'School · practice', hr: 'Škola · vježbanje', it: 'Scuola · esercizi', de: 'Schule · Übung' },
    'skola.entry.t': { en: 'Primary school', hr: 'Osnovna škola', it: 'Scuola elementare', de: 'Grundschule' },
    'skola.entry.d': { en: 'Practise maths for 4th grade. No account needed.', hr: 'Vježbaj matematiku za 4. razred. Račun ti ne treba.', it: 'Esercitati con la matematica di quarta. Non serve un account.', de: 'Mathe üben für die 4. Klasse. Kein Konto erforderlich.' },
    'skola.grades.one': { en: '{n} grade', hr: '{n} razred', it: '{n} classe', de: '{n} Klasse' },
    'skola.grades.other': { en: '{n} grades', hr: '{n} razreda', it: '{n} classi', de: '{n} Klassen' },
    'skola.pickGrade': { en: 'Pick your grade', hr: 'Odaberi razred', it: 'Scegli la tua classe', de: 'Wähle deine Klassenstufe aus' },
    'skola.pickSubject': { en: 'Pick a subject', hr: 'Odaberi predmet', it: 'Scegli una materia', de: 'Wähle ein Fach aus' },
    'skola.gradeN': { en: 'Grade {n}', hr: '{n}. razred', it: 'Classe {n}', de: 'Klasse {n}' },
    'skola.practice': { en: 'Practise', hr: 'Vježbaj', it: 'Esercitati', de: 'Üben' },
    'skola.noAccount': { en: 'No account needed. Your progress stays on this device.', hr: 'Račun ti ne treba. Napredak ostaje na ovom uređaju.', it: 'Non serve un account. I tuoi progressi restano su questo dispositivo.', de: 'Kein Konto erforderlich. Dein Fortschritt bleibt auf diesem Gerät gespeichert.' },
    'skola.privacy': { en: 'Privacy for children', hr: 'Privatnost za djecu', it: 'Privacy per i bambini', de: 'Datenschutz für Kinder' },
    'skola.back': { en: 'Back', hr: 'Natrag', it: 'Indietro', de: 'Zurück' },
    'skola.today': { en: 'What shall we do today?', hr: 'Što ćemo danas?', it: 'Cosa facciamo oggi?', de: 'Was machen wir heute?' },
    'skola.howMany': { en: 'How many tasks:', hr: 'Koliko zadataka:', it: 'Quanti esercizi:', de: 'Wie viele Aufgaben:' },
    'skola.unitMeta': { en: '{n} tasks · about {n} minutes · Start', hr: '{n} zadataka · oko {n} minuta · Kreni', it: '{n} esercizi · circa {n} minuti · Inizia', de: '{n} Aufgaben · ca. {n} Minuten · Los geht’s' },
    'skola.fix': { en: 'Fix mistakes ({n})', hr: 'Popravi greške ({n})', it: 'Correggi gli errori ({n})', de: 'Fehler korrigieren ({n})' },
    'skola.fixSub': { en: 'Old tasks in new clothes', hr: 'Stari zadaci u novom ruhu', it: 'Vecchi esercizi con un vestito nuovo', de: 'Alte Aufgaben in neuem Gewand' },
    'skola.theory': { en: 'Theory', hr: 'Teorija', it: 'Teoria', de: 'Theorie' },
    'skola.theorySub': { en: 'Rules and examples for every topic', hr: 'Pravila i primjeri za svaku temu', it: 'Regole ed esempi per ogni argomento', de: 'Regeln und Beispiele zu jedem Thema' },
    'skola.week.one': { en: 'This week: {n} round', hr: 'Ovaj tjedan: {n} runda', it: 'Questa settimana: {n} round', de: 'Diese Woche: {n} Runde' },
    'skola.week.few': { en: 'This week: {n} rounds', hr: 'Ovaj tjedan: {n} runde', it: 'Questa settimana: {n} round', de: 'Diese Woche: {n} Runden' },
    'skola.week.other': { en: 'This week: {n} rounds', hr: 'Ovaj tjedan: {n} rundi', it: 'Questa settimana: {n} round', de: 'Diese Woche: {n} Runden' },
    'skola.loading': { en: 'Opening…', hr: 'Otvaram…', it: 'Apertura…', de: 'Wird geladen…' },
    'skola.loadError': { en: 'Could not open practice. Please try again.', hr: 'Vježbanje se nije otvorilo. Pokušaj ponovno.', it: 'Impossibile aprire gli esercizi. Riprova.', de: 'Die Übung konnte nicht geöffnet werden. Bitte versuche es erneut.' },
    'skola.taskOf': { en: 'Task {n} of {total}', hr: 'Zadatak {n} od {total}', it: 'Esercizio {n} di {total}', de: 'Aufgabe {n} von {total}' },
    'skola.exit': { en: 'Leave this round', hr: 'Izađi iz runde', it: 'Esci da questo round', de: 'Runde verlassen' },
    'skola.check': { en: 'Check', hr: 'Provjeri', it: 'Controlla', de: 'Prüfen' },
    'skola.next': { en: 'Next', hr: 'Dalje', it: 'Avanti', de: 'Weiter' },
    'skola.result': { en: 'Result', hr: 'Rezultat', it: 'Risultato', de: 'Ergebnis' },
    'skola.right': { en: 'Correct!', hr: 'Točno!', it: 'Giusto!', de: 'Richtig!' },
    'skola.wrong': { en: 'Not quite.', hr: 'Nije točno.', it: 'Non proprio.', de: 'Nicht ganz.' },
    'skola.correctIs': { en: 'The answer is: {x}', hr: 'Točno je: {x}', it: 'La risposta è: {x}', de: 'Die Antwort lautet: {x}' },
    'skola.explain': { en: 'Explain it to me', hr: 'Objasni mi', it: 'Spiegamelo', de: 'Erklär es mir' },
    'skola.yourAnswer': { en: 'Your answer', hr: 'Tvoj odgovor', it: 'La tua risposta', de: 'Deine Antwort' },
    'skola.correctAnswer': { en: 'Correct answer', hr: 'Točno je', it: 'Risposta giusta', de: 'Richtige Antwort' },
    'skola.pad': { en: 'Number pad', hr: 'Brojčanik', it: 'Tastierino numerico', de: 'Ziffernblock' },
    'skola.pad.delete': { en: 'Delete', hr: 'Obriši', it: 'Cancella', de: 'Löschen' },
    'skola.column.group': { en: 'Written calculation in columns', hr: 'Pisano računanje u stupcima', it: 'Calcolo in colonna', de: 'Schriftliches Rechnen in Spalten' },
    'skola.column.hint': { en: 'Write the result from right to left. You can write a carry in the small boxes above.', hr: 'Upiši rezultat zdesna nalijevo. Prijenos možeš upisati u mala polja iznad.', it: 'Scrivi il risultato da destra a sinistra. Puoi scrivere il riporto nelle caselle piccole in alto.', de: 'Schreib das Ergebnis von rechts nach links. Den Übertrag kannst du in die kleinen Kästchen oben schreiben.' },
    'skola.column.hintSub': { en: 'Write the result from right to left. When you borrow, write the smaller digit in the small box above.', hr: 'Upiši rezultat zdesna nalijevo. Kad posuđuješ, u malo polje iznad upiši manju znamenku.', it: 'Scrivi il risultato da destra a sinistra. Quando prendi in prestito, scrivi la cifra più piccola nella casella piccola in alto.', de: 'Schreib das Ergebnis von rechts nach links. Wenn du borgst, schreib die kleinere Ziffer in das kleine Kästchen oben.' },
    'skola.column.row1': { en: 'First number: {x}', hr: 'Prvi broj: {x}', it: 'Primo numero: {x}', de: 'Erste Zahl: {x}' },
    'skola.column.row2': { en: 'Second number: {x}', hr: 'Drugi broj: {x}', it: 'Secondo numero: {x}', de: 'Zweite Zahl: {x}' },
    'skola.column.result': { en: '{place}, result', hr: '{place}, rezultat', it: '{place}, risultato', de: '{place}, Ergebnis' },
    'skola.column.carry': { en: '{place}, carry', hr: '{place}, prijenos', it: '{place}, riporto', de: '{place}, Übertrag' },
    'skola.column.borrow': { en: '{place}, smaller digit after borrowing', hr: '{place}, manja znamenka nakon posudbe', it: '{place}, cifra più piccola dopo il prestito', de: '{place}, kleinere Ziffer nach dem Borgen' },
    'skola.column.right': { en: 'correct', hr: 'točno', it: 'giusto', de: 'richtig' },
    'skola.column.wrong': { en: 'not correct', hr: 'netočno', it: 'sbagliato', de: 'falsch' },
    'skola.column.empty': { en: 'empty', hr: 'prazno', it: 'vuoto', de: 'leer' },
    'skola.column.yours': { en: 'Your calculation', hr: 'Tvoj račun', it: 'Il tuo calcolo', de: 'Deine Rechnung' },
    'skola.column.place.0': { en: 'ones', hr: 'jedinice', it: 'unità', de: 'Einer' },
    'skola.column.place.1': { en: 'tens', hr: 'desetice', it: 'decine', de: 'Zehner' },
    'skola.column.place.2': { en: 'hundreds', hr: 'stotice', it: 'centinaia', de: 'Hunderter' },
    'skola.column.place.3': { en: 'thousands', hr: 'tisućice', it: 'migliaia', de: 'Tausender' },
    'skola.column.place.4': { en: 'ten thousands', hr: 'desettisućice', it: 'decine di migliaia', de: 'Zehntausender' },
    'skola.column.place.5': { en: 'hundred thousands', hr: 'stotisućice', it: 'centinaia di migliaia', de: 'Hunderttausender' },
    'skola.column.place.6': { en: 'millions', hr: 'milijuni', it: 'milioni', de: 'Millionen' },
    'skola.blankN': { en: 'Field {n}', hr: 'Polje {n}', it: 'Campo {n}', de: 'Feld {n}' },
    'skola.placeN': { en: 'Place {p}', hr: 'Mjesto {p}', it: 'Posto {p}', de: 'Stelle {p}' },
    'skola.numberLine': { en: 'Number line with an arrow where the number is missing', hr: 'Brojevni pravac sa strelicom na mjestu broja koji nedostaje', it: 'Retta dei numeri con una freccia dove manca il numero', de: 'Zahlenstrahl mit einem Pfeil an der Stelle, an der die Zahl fehlt' },
    'skola.mistakes.zero': { en: 'All correct!', hr: 'Sve točno!', it: 'Tutto giusto!', de: 'Alles richtig!' },
    'skola.mistakes.one': { en: 'One mistake. Let us look at it together.', hr: 'Jedna greška. Pogledajmo je zajedno.', it: 'Un errore. Guardiamolo insieme.', de: 'Ein Fehler. Schauen wir uns das mal gemeinsam an.' },
    'skola.mistakes.few': { en: '{n} mistakes. Let us look at them together.', hr: '{n} greške. Pogledajmo ih zajedno.', it: '{n} errori. Guardiamoli insieme.', de: '{n} Fehler. Schauen wir sie uns gemeinsam an.' },
    'skola.mistakes.other': { en: '{n} mistakes. Let us look at them together.', hr: '{n} grešaka. Pogledajmo ih zajedno.', it: '{n} errori. Guardiamoli insieme.', de: '{n} Fehler. Schauen wir sie uns gemeinsam an.' },
    'skola.headline.great': { en: 'Bravo!', hr: 'Bravo!', it: 'Bravo!', de: 'Bravo!' },
    'skola.headline.good': { en: 'Well done!', hr: 'Dobro je!', it: 'Ben fatto!', de: 'Gut gemacht!' },
    'skola.headline.again': { en: 'Let us go again!', hr: 'Idemo još jednom!', it: 'Riproviamo!', de: 'Los geht’s noch mal!' },
    'skola.scoreLine': { en: '{c} of {t}. {h}', hr: '{c} od {t}. {h}', it: '{c} su {t}. {h}', de: '{c} von {t}. {h}' },
    'skola.stars': { en: '{n} of 5 stars', hr: '{n} od 5 zvjezdica', it: '{n} stelle su 5', de: '{n} von 5 Sternen' },
    'skola.again': { en: 'New round', hr: 'Nova runda', it: 'Nuovo round', de: 'Neue Runde' },
    'skola.home': { en: 'Back to start', hr: 'Početna', it: "Torna all'inizio", de: 'Zurück zum Anfang' },
    'skola.learned': { en: 'Learned ✓', hr: 'Naučeno ✓', it: 'Imparato ✓', de: 'Gelernt ✓' },
    'skola.keepPracticing': { en: 'Keep practising', hr: 'Još vježbaj', it: 'Continua a esercitarti', de: 'Übe weiter' },
    'skola.lesson.close': { en: 'Close the lesson', hr: 'Zatvori lekciju', it: 'Chiudi la lezione', de: 'Lektion schließen' },
    'skola.lesson.mistake': { en: 'Your mistake', hr: 'Tvoja greška', it: 'Il tuo errore', de: 'Dein Fehler' },
    'skola.lesson.reminder': { en: 'Reminder', hr: 'Podsjetnik', it: 'Promemoria', de: 'Erinnerung' },
    'skola.lesson.yourTurn': { en: 'Your turn!', hr: 'Sad ti!', it: 'Tocca a te!', de: 'Jetzt bist du dran!' },
    'skola.lesson.your': { en: 'your answer', hr: 'tvoj odgovor', it: 'la tua risposta', de: 'Deine Antwort' },
    'skola.lesson.correct': { en: 'correct answer', hr: 'točno je', it: 'risposta giusta', de: 'richtige Antwort' },
    'skola.lesson.lookTogether': { en: 'Let us look together.', hr: 'Pogledajmo zajedno.', it: 'Guardiamo insieme.', de: 'Schauen wir uns das gemeinsam an.' },
    'skola.lesson.lookTogetherText': { en: 'Compare your answer with the correct one. The next steps show the way to it.', hr: 'Usporedi svoj odgovor s točnim. U sljedećim koracima je put do točnog rješenja.', it: 'Confronta la tua risposta con quella giusta. I prossimi passi mostrano la strada per arrivarci.', de: 'Vergleiche deine Antwort mit der richtigen. Die nächsten Schritte zeigen dir, wie du dorthin kommst.' },
    'skola.lesson.done': { en: 'Done', hr: 'Gotovo', it: 'Fatto', de: 'Erledigt' },
    'skola.lesson.similar': { en: 'Words that sound alike', hr: 'Riječi koje zvuče slično', it: 'Parole che suonano simili', de: 'Wörter, die ähnlich klingen' },
    // ── ROKOVI / MOJ STUDIJ / MERLIN (js/rokovi.js) ──
    'rokovi.title': { en: 'Deadlines', hr: 'Rokovi', it: 'Scadenze', de: 'Fristen' },
    'rokovi.nav': { en: 'Deadlines, my studies and Merlin', hr: 'Rokovi, moj studij i Merlin', it: 'Scadenze, i miei studi e Merlin', de: 'Fristen, mein Studium und Merlin' },
    'rokovi.tab.deadlines': { en: 'Deadlines', hr: 'Rokovi', it: 'Scadenze', de: 'Fristen' },
    'rokovi.tab.studies': { en: 'My studies', hr: 'Moj studij', it: 'I miei studi', de: 'Mein Studium' },
    'rokovi.tab.merlin': { en: 'Merlin', hr: 'Merlin', it: 'Merlin', de: 'Merlin' },
    'rokovi.entry.t': { en: 'Deadlines from Merlin', hr: 'Rokovi iz Merlina', it: 'Scadenze da Merlin', de: 'Fristen von Merlin' },
    'rokovi.entry.d': { en: 'Your deadlines and courses on one page.', hr: 'Tvoji rokovi i kolegiji na jednoj stranici.', it: "Le tue scadenze e i tuoi corsi in un'unica pagina.", de: 'Deine Fristen und Kurse auf einer Seite.' },
    'rokovi.entry.k': { en: 'Deadlines · My studies', hr: 'Rokovi · Moj studij', it: 'Scadenze · I miei studi', de: 'Fristen · Mein Studium' },
    'rokovi.signin.t': { en: 'Sign in to see your deadlines', hr: 'Prijavi se da vidiš svoje rokove', it: 'Accedi per vedere le tue scadenze', de: 'Melde dich an, um deine Fristen zu sehen' },
    'rokovi.signin.d': { en: 'Your deadlines and courses from Merlin in one place.', hr: 'Tvoji rokovi i kolegiji iz Merlina na jednom mjestu.', it: 'Le tue scadenze e i tuoi corsi di Merlin in un unico posto.', de: 'Deine Fristen und Kurse aus Merlin an einem Ort.' },
    'rokovi.signin.btn': { en: 'Sign in', hr: 'Prijavi se', it: 'Accedi', de: 'Anmelden' },
    'rokovi.loading': { en: 'Loading...', hr: 'Učitavam...', it: 'Caricamento...', de: 'Wird geladen...' },
    'rokovi.loadFailed': { en: 'The data did not load.', hr: 'Podaci se nisu učitali.', it: 'Impossibile caricare i dati.', de: 'Die Daten wurden nicht geladen.' },
    'rokovi.retry': { en: 'Try again', hr: 'Pokušaj ponovno', it: 'Riprova', de: 'Nochmal versuchen' },
    'rokovi.notEnabled.t': { en: 'Merlin is not switched on yet', hr: 'Merlin još nije uključen', it: 'Merlin non è ancora attivo', de: 'Merlin ist noch nicht eingeschaltet' },
    'rokovi.notEnabled.d': { en: 'Merlin in the cloud is only open for a closed test for now. Once it is switched on for you, your deadlines and studies show up here.', hr: 'Merlin u oblaku zasad je samo za zatvoreno testiranje. Kad ti ga uključimo, ovdje vidiš rokove i svoj studij.', it: 'Merlin nel cloud è per ora aperto solo a una prova chiusa. Quando sarà attivo per te, qui compariranno le tue scadenze e i tuoi studi.', de: '„Merlin in der Cloud“ ist vorerst nur für einen geschlossenen Testzugang verfügbar. Sobald es für dich freigeschaltet ist, werden hier deine Fristen und dein Studium angezeigt.' },
    'rokovi.notEnabled.contact': { en: 'Questions? Contact us', hr: 'Pitanja? Javi nam se', it: 'Domande? Contattaci', de: 'Fragen? Melde dich bei uns' },
    'rokovi.group.today': { en: 'Today', hr: 'Danas', it: 'Oggi', de: 'Heute' },
    'rokovi.group.week': { en: 'This week', hr: 'Ovaj tjedan', it: 'Questa settimana', de: 'Diese Woche' },
    'rokovi.group.later': { en: 'Later', hr: 'Kasnije', it: 'Più avanti', de: 'Später' },
    'rokovi.none.nolink': { en: 'You have not connected Merlin yet.', hr: 'Još nisi povezao Merlin.', it: 'Non hai ancora collegato Merlin.', de: 'Du hast Merlin noch nicht verbunden.' },
    'rokovi.none.empty': { en: 'No deadlines ahead of you.', hr: 'Nema rokova pred tobom.', it: 'Nessuna scadenza in vista.', de: 'Keine Fristen in Sicht.' },
    'rokovi.connect': { en: 'Connect Merlin', hr: 'Poveži Merlin', it: 'Collega Merlin', de: 'Mit Merlin verbinden' },
    'rokovi.due': { en: '{weekday} {day}/{month} at {time}', hr: '{weekday}, {day}. {month}. u {time}', it: '{weekday} {day}/{month} alle {time}', de: '{weekday} {day}.{month}. um {time}' },
    'rokovi.ownGroup': { en: 'Your group: {group}, at {time}', hr: 'Tvoja grupa: {group}, u {time}', it: 'Il tuo gruppo: {group}, alle {time}', de: 'Deine Gruppe: {group}, um {time}' },
    'rokovi.byGroup': { en: 'By group: {list}. Check your group.', hr: 'Po grupama: {list}. Provjeri svoju grupu.', it: 'Per gruppo: {list}. Controlla il tuo gruppo.', de: 'Nach Gruppe: {list}. Überprüfe deine Gruppe.' },
    'rokovi.sitting': { en: 'Your slot: {line}', hr: 'Tvoj termin: {line}', it: 'Il tuo turno: {line}', de: 'Dein Termin: {line}' },
    'rokovi.sittingRange': { en: '{from} to {to}', hr: '{from} do {to}', it: 'da {from} a {to}', de: '{from} bis {to}' },
    'rokovi.sittingSource': { en: 'from the list in Merlin', hr: 'iz popisa u Merlinu', it: "dall'elenco su Merlin", de: 'aus der Liste in Merlin' },
    'rokovi.sittingPosted': { en: '(posted {day}/{month})', hr: '(objavljen {day}. {month}.)', it: '(pubblicato il {day}/{month})', de: '(veröffentlicht am {day}.{month}.)' },
    'rokovi.listed': { en: 'The group list is posted,', hr: 'Popis grupa je objavljen,', it: "L'elenco dei gruppi è pubblicato,", de: 'Die Gruppenliste ist veröffentlicht,' },
    'rokovi.listedLink': { en: 'open it in Merlin', hr: 'otvori ga u Merlinu', it: 'aprilo su Merlin', de: 'öffne sie in Merlin' },
    'rokovi.open': { en: 'Open in Merlin', hr: 'Otvori u Merlinu', it: 'Apri su Merlin', de: 'In Merlin öffnen' },
    'rokovi.studies.none': { en: 'Your studies show up once you connect Merlin with full access.', hr: 'Tvoj studij se vidi nakon što povežeš Merlin s punim pristupom.', it: 'I tuoi studi compaiono quando colleghi Merlin con accesso completo.', de: 'Dein Studium wird angezeigt, sobald du Merlin mit Vollzugriff verbindest.' },
    'rokovi.studies.go': { en: 'Go to Merlin', hr: 'Idi na Merlin', it: 'Vai a Merlin', de: 'Weiter zu Merlin' },
    'rokovi.studies.university': { en: 'University', hr: 'Sveučilište', it: 'Università', de: 'Universität' },
    'rokovi.studies.faculty': { en: 'Faculty', hr: 'Fakultet', it: 'Facoltà', de: 'Fakultät' },
    'rokovi.studies.programme': { en: 'Programme', hr: 'Studij', it: 'Corso di studi', de: 'Studiengang' },
    'rokovi.studies.courses': { en: 'Courses', hr: 'Kolegiji', it: 'Corsi', de: 'Kurse' },
    'rokovi.course.isvu': { en: 'ISVU {code}', hr: 'ISVU {code}', it: 'ISVU {code}', de: 'ISVU {code}' },
    'rokovi.course.hasSet': { en: 'Set on Sokrat Study', hr: 'Set u Sokrat Studyju', it: 'Set su Sokrat Study', de: 'Set bei Sokrat Study' },
    'rokovi.course.noSet': { en: 'No set yet', hr: 'Još nema seta', it: 'Ancora nessun set', de: 'Noch kein Set' },
    'rokovi.merlin.notice': { en: 'Sokrat Study stores this access encrypted, uses it only to read from Merlin and never sends anything into it. You can remove it whenever you like.', hr: 'Sokrat Study sprema ovaj pristup šifriran, koristi ga samo za čitanje iz Merlina i ništa ne šalje u njega. Možeš ga ukloniti kad god želiš.', it: 'Sokrat Study conserva questo accesso in forma cifrata, lo usa solo per leggere da Merlin e non invia mai nulla al suo interno. Puoi rimuoverlo quando vuoi.', de: 'Sokrat Study speichert diesen Zugriff verschlüsselt, nutzt ihn nur zum Auslesen von Daten aus Merlin und sendet niemals etwas dorthin. Du kannst ihn jederzeit entfernen.' },
    'rokovi.cal.title': { en: 'Calendar link', hr: 'Link kalendara', it: 'Link del calendario', de: 'Kalender-Link' },
    'rokovi.cal.rec': { en: 'Recommended', hr: 'Preporučeno', it: 'Consigliato', de: 'Empfohlen' },
    'rokovi.cal.d': { en: 'Enough for deadlines, and it reveals nothing to Merlin except the calendar.', hr: 'Dovoljan je za rokove, a Merlinu ne otkriva ništa osim kalendara.', it: 'Basta per le scadenze e non rivela nulla a Merlin, tranne il calendario.', de: 'Genug für Fristen, und Merlin erfährt nichts außer dem Kalender.' },
    'rokovi.cal.s1': { en: 'Open Merlin and choose Calendar on the home page.', hr: 'Otvori Merlin i na početnoj stranici odaberi Kalendar.', it: 'Apri Merlin e scegli Calendario nella pagina iniziale.', de: 'Öffne Merlin und wähle auf der Startseite „Kalender“ aus.' },
    'rokovi.cal.s2': { en: 'Choose Import or export calendars, then Export calendar.', hr: 'Odaberi Uvoz ili izvoz kalendara, pa Izvoz kalendara.', it: 'Scegli Importa o esporta calendari, poi Esporta calendario.', de: 'Wähle „Kalender importieren oder exportieren“ und dann „Kalender exportieren“.' },
    'rokovi.cal.s3': { en: 'For events choose All events, for the period Recent and upcoming.', hr: 'Za događaje odaberi Svi događaji, za razdoblje Nedavno i nadolazeće.', it: 'Per gli eventi scegli Tutti gli eventi, per il periodo Recenti e futuri.', de: 'Für Veranstaltungen wähle „Alle Veranstaltungen“, für den Zeitraum „Aktuelle und bevorstehende“.' },
    'rokovi.cal.s4': { en: 'Click Get calendar URL and copy the link.', hr: 'Klikni Dohvati URL kalendara i kopiraj link.', it: "Clicca su Ottieni l'URL del calendario e copia il link.", de: 'Klicke auf „Kalender-URL abrufen“ und kopiere den Link.' },
    'rokovi.cal.labelNew': { en: 'New calendar link', hr: 'Novi link kalendara', it: 'Nuovo link del calendario', de: 'Neuer Kalender-Link' },
    'rokovi.cal.labelPaste': { en: 'Paste the calendar link', hr: 'Zalijepi link kalendara', it: 'Incolla il link del calendario', de: 'Füge den Kalender-Link ein' },
    'rokovi.cal.bad': { en: 'This does not look like a calendar link from Merlin. Copy it again.', hr: 'Ovo ne izgleda kao link kalendara s Merlina. Kopiraj ga ponovno.', it: 'Questo non sembra un link del calendario di Merlin. Copialo di nuovo.', de: 'Das sieht nicht nach einem Kalender-Link von Merlin aus. Kopiere ihn noch einmal.' },
    'rokovi.cal.connect': { en: 'Connect calendar', hr: 'Poveži kalendar', it: 'Collega il calendario', de: 'Kalender verbinden' },
    'rokovi.connecting': { en: 'Connecting...', hr: 'Povezujem...', it: 'Collegamento in corso...', de: 'Wird verbunden...' },
    'rokovi.tok.title': { en: 'Full access', hr: 'Puni pristup', it: 'Accesso completo', de: 'Voller Zugriff' },
    'rokovi.tok.d': { en: 'Sign in through Merlin with AAI@EduHr. Besides the calendar, Sokrat Study then also sees your courses and studies. We never see your password.', hr: 'Prijava preko Merlina uz AAI@EduHr. Uz kalendar, Sokrat Study tako vidi i tvoje kolegije i studij. Lozinku ne vidimo.', it: 'Accedi tramite Merlin con AAI@EduHr. Oltre al calendario, Sokrat Study vedrà anche i tuoi corsi e i tuoi studi. Non vediamo mai la tua password.', de: 'Melde dich über Merlin mit AAI@EduHr an. Neben dem Kalender sieht Sokrat Study dann auch deine Kurse und dein Studium. Wir sehen dein Passwort niemals.' },
    'rokovi.tok.year': { en: 'Academic year', hr: 'Akademska godina', it: 'Anno accademico', de: 'Akademisches Jahr' },
    'rokovi.tok.browsers': { en: 'On the web this works in Firefox or Chrome (the steps appear after the first click). Safari does not work here.', hr: 'Na webu radi u Firefoxu ili Chromeu (upute se pokažu nakon prvog klika). Safari tu ne radi.', it: 'Sul web funziona con Firefox o Chrome (i passaggi compaiono dopo il primo clic). Safari qui non funziona.', de: 'Im Web funktioniert das in Firefox oder Chrome (die Schritte erscheinen nach dem ersten Klick). Safari funktioniert hier nicht.' },
    'rokovi.tok.start': { en: 'Sign in to Merlin', hr: 'Prijavi se u Merlin', it: 'Accedi a Merlin', de: 'Bei Merlin anmelden' },
    'rokovi.tok.intro': { en: 'At the end of the sign-in the browser tries to open an address that starts with merlin-token:// and fails. Copy that address and paste it here:', hr: 'Na kraju prijave preglednik pokuša otvoriti adresu koja počinje s merlin-token:// i ne uspije. Tu adresu treba kopirati i zalijepiti ovdje:', it: "Alla fine dell'accesso il browser prova ad aprire un indirizzo che inizia con merlin-token:// e non ci riesce. Copia quell'indirizzo e incollalo qui:", de: 'Am Ende des Anmeldevorgangs versucht der Browser, eine Adresse zu öffnen, die mit „merlin-token://“ beginnt, was jedoch fehlschlägt. Kopiere diese Adresse und füge sie hier ein:' },
    'rokovi.tok.firefoxB': { en: 'Firefox (easiest):', hr: 'Firefox (najlakše):', it: 'Firefox (il più semplice):', de: 'Firefox (am einfachsten):' },
    'rokovi.tok.firefox': { en: 'it shows an error page, and the whole address is in the address bar. Copy it.', hr: 'pokaže stranicu s greškom, a cijela adresa je u traci za adresu. Kopiraj je.', it: "mostra una pagina di errore, e l'indirizzo completo è nella barra degli indirizzi. Copialo.", de: 'Es wird eine Fehlerseite angezeigt, und die gesamte Adresse steht in der Adressleiste. Kopiere sie.' },
    'rokovi.tok.chromeB': { en: 'Chrome or Edge:', hr: 'Chrome ili Edge:', it: 'Chrome o Edge:', de: 'Chrome oder Edge:' },
    'rokovi.tok.chrome': { en: 'before you click, open the developer tools (F12), the Network tab, and switch on Preserve log. After the sign-in click the launch.php row and copy the Location value.', hr: 'prije klika otvori alate za razvojnike (F12), karticu Network i uključi Preserve log. Nakon prijave klikni redak launch.php i kopiraj vrijednost Location.', it: "prima di cliccare apri gli strumenti per sviluppatori (F12), la scheda Rete (Network), e attiva Conserva log (Preserve log). Dopo l'accesso clicca sulla riga launch.php e copia il valore di Location.", de: 'Bevor du klickst, öffne die Entwicklertools (F12), den Reiter „Netzwerk“ (Network) und aktiviere „Protokoll beibehalten“ (Preserve log). Klicke nach der Anmeldung auf die Zeile „launch.php“ und kopiere den Wert unter „Location“.' },
    'rokovi.tok.safariB': { en: 'Safari', hr: 'Safari', it: 'Safari', de: 'Safari' },
    'rokovi.tok.safari': { en: 'does not show that address anywhere. Use Firefox or Chrome, or just the calendar link.', hr: 'tu adresu ne pokazuje nigdje. Koristi Firefox ili Chrome, ili samo link kalendara.', it: "non mostra quell'indirizzo da nessuna parte. Usa Firefox o Chrome, oppure solo il link del calendario.", de: 'zeigt diese Adresse nirgends an. Nutze Firefox oder Chrome oder einfach den Kalender-Link.' },
    'rokovi.tok.back': { en: 'Then come back to Sokrat Study (Back) and paste the address here.', hr: 'Zatim se vrati na Sokrat Study (Back) i zalijepi adresu ovdje.', it: "Poi torna a Sokrat Study (Indietro) e incolla qui l'indirizzo.", de: 'Dann geh zurück zu Sokrat Study (Zurück) und füge die Adresse hier ein.' },
    'rokovi.tok.answer': { en: 'Address from the end of the sign-in', hr: 'Adresa s kraja prijave', it: "Indirizzo alla fine dell'accesso", de: 'Adresse vom Ende der Anmeldung' },
    'rokovi.tok.answerPh': { en: 'merlin-token://token=...', hr: 'merlin-token://token=...', it: 'merlin-token://token=...', de: 'merlin-token://token=...' },
    'rokovi.tok.bad': { en: 'This is not the answer of the sign-in this page started. Start the sign-in again.', hr: 'Ovo nije odgovor prijave koju je pokrenula ova stranica. Pokreni prijavu ponovno.', it: "Questa non è la risposta dell'accesso avviato da questa pagina. Avvia di nuovo l'accesso.", de: 'Das ist nicht die Antwort auf die Anmeldung, mit der diese Seite gestartet wurde. Starte die Anmeldung erneut.' },
    'rokovi.status.relogin': { en: 'Sign in again', hr: 'Prijavi se ponovno', it: 'Accedi di nuovo', de: 'Erneut anmelden' },
    'rokovi.status.ok': { en: 'Connected, refreshed {ago}', hr: 'Povezano, osvježeno {ago}', it: 'Collegato, aggiornato {ago}', de: 'Verbunden, aktualisiert {ago}' },
    'rokovi.status.never': { en: 'Connected, not refreshed yet', hr: 'Povezano, još nije osvježeno', it: 'Collegato, non ancora aggiornato', de: 'Verbunden, noch nicht aktualisiert' },
    'rokovi.status.failed': { en: 'Refreshing did not work. Try again.', hr: 'Osvježavanje nije uspjelo. Pokušaj ponovno.', it: "L'aggiornamento non ha funzionato. Riprova.", de: 'Das Aktualisieren hat nicht funktioniert. Versuche es noch einmal.' },
    'rokovi.ago.now': { en: 'just now', hr: 'upravo sada', it: 'proprio ora', de: 'gerade eben' },
    'rokovi.ago.min': { en: '{n} min ago', hr: 'prije {n} min', it: '{n} min fa', de: 'vor {n} Minuten' },
    'rokovi.ago.h': { en: '{n} h ago', hr: 'prije {n} h', it: '{n} h fa', de: 'vor {n} h' },
    'rokovi.ago.d': { en: '{n} d ago', hr: 'prije {n} d', it: '{n} g fa', de: 'vor {n} Tagen' },
    'rokovi.refresh': { en: 'Refresh now', hr: 'Osvježi sada', it: 'Aggiorna ora', de: 'Jetzt aktualisieren' },
    'rokovi.disconnect': { en: 'Disconnect', hr: 'Odspoji', it: 'Scollega', de: 'Trennen' },
    'rokovi.disconnect.q': { en: 'Disconnect?', hr: 'Odspojiti?', it: 'Scollegare?', de: 'Trennen?' },
    'rokovi.disconnect.m': { en: 'This deletes the stored access and all saved deadlines and study data for it.', hr: 'Ovo briše spremljeni pristup i sve spremljene rokove i podatke o studiju za njega.', it: "Questo elimina l'accesso salvato e tutte le scadenze e i dati di studio salvati per esso.", de: 'Dadurch werden der gespeicherte Zugang sowie alle gespeicherten Fristen und Lerndaten dafür gelöscht.' },
    'rokovi.cancel': { en: 'Cancel', hr: 'Odustani', it: 'Annulla', de: 'Abbrechen' },
    'rokovi.syncSoon': { en: 'Refreshing is possible once every 10 minutes.', hr: 'Osvježavanje je moguće jednom u 10 minuta.', it: "L'aggiornamento è possibile una volta ogni 10 minuti.", de: 'Ein Aktualisieren ist alle 10 Minuten möglich.' },
    'rokovi.err.offline': { en: 'No connection to the server. Check your internet and try again.', hr: 'Nema veze s poslužiteljem. Provjeri internet i pokušaj ponovno.', it: 'Nessuna connessione al server. Controlla internet e riprova.', de: 'Keine Verbindung zum Server. Überprüfe deine Internetverbindung und versuche es erneut.' },
    'rokovi.err.rate_limited': { en: 'Too many attempts. Wait a moment and try again.', hr: 'Previše pokušaja. Pričekaj malo pa pokušaj ponovno.', it: 'Troppi tentativi. Aspetta un attimo e riprova.', de: 'Zu viele Versuche. Warte einen Moment und versuch es noch einmal.' },
    'rokovi.err.calendar_broken': { en: 'This link does not work. Copy it again from Merlin.', hr: 'Ovaj link ne radi. Kopiraj ga ponovno iz Merlina.', it: 'Questo link non funziona. Copialo di nuovo da Merlin.', de: 'Dieser Link funktioniert nicht. Kopiere ihn noch einmal aus Merlin.' },
    'rokovi.err.too_soon': { en: 'Too many connection attempts. Wait a moment and try again.', hr: 'Previše pokušaja povezivanja. Pričekaj malo pa pokušaj ponovno.', it: 'Troppi tentativi di collegamento. Aspetta un attimo e riprova.', de: 'Zu viele Verbindungsversuche. Warte einen Moment und versuche es erneut.' },
    'rokovi.err.merlin_not_enabled': { en: 'Connecting to Merlin is not open for your account yet.', hr: 'Povezivanje s Merlinom još nije otvoreno za tvoj račun.', it: 'Il collegamento a Merlin non è ancora aperto per il tuo account.', de: 'Die Verbindung zu Merlin ist für dein Konto noch nicht freigeschaltet.' },
    'rokovi.err.token_invalid': { en: 'The sign-in did not go through. Start it again.', hr: 'Prijava nije prošla. Pokreni je ponovno.', it: "L'accesso non è andato a buon fine. Avvialo di nuovo.", de: 'Die Anmeldung ist nicht gelungen. Versuch es noch einmal.' },
    'rokovi.err.unauthorized': { en: 'Your session has expired. Sign in again.', hr: 'Sesija je istekla. Prijavi se ponovno.', it: 'La tua sessione è scaduta. Accedi di nuovo.', de: 'Deine Sitzung ist abgelaufen. Melde dich bitte erneut an.' },
    'rokovi.err.error': { en: 'Something went wrong. Try again.', hr: 'Nešto je pošlo krivo. Pokušaj ponovno.', it: 'Qualcosa è andato storto. Riprova.', de: 'Es ist ein Fehler aufgetreten. Versuche es noch einmal.' },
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
    if (typeof window.renderSubjectsSidebar === 'function') window.renderSubjectsSidebar();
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
    // F3/1: `lang` + `data-ui-lang` postavlja `boot.js` (jedno mjesto; `data-ui-lang` bira blok
    // pravne stranice). Bez boota (npr. test u sandboxu) ostaje barem `lang`.
    if (typeof window.__sokratPrimijeniJezik === 'function') window.__sokratPrimijeniJezik(uiLang);
    else document.documentElement.setAttribute('lang', uiLang);
    if (persist !== false) { try { localStorage.setItem(LS_KEY, uiLang); } catch (_) { /* ignore */ } }
    // uvijek primijeni (i kad nema promjene) — npr. inicijalno bojanje toggle-labela
    applyTranslations();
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
  // natrag-kompatibilnost: stari poziv setUiLangForSubject sad samo „predloži"
  window.setUiLangForSubject = suggestLangForSubject;
  window.getUiLang = function () { return uiLang; };
  window.getUiLangs = function () { return CODES.slice(); };
})();
