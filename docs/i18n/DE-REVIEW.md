# German interface: review list (DRAFT)

**Status: DeepL draft, reviewed by an AI model against the English and Croatian strings. No native
speaker has read it yet.** Do not present it as finished and do not remove the "beta" tag in the language
picker until the review below is done.

Issue: https://github.com/leonkreso784-bit/sokratstudy/issues/65

## How it was made

1. DeepL (API Free, `formality: prefer_less`, placeholders protected) translated every key from the English
   string (file `docs/i18n/deepl-de.json` in the sokrat archive repo).
2. Every DeepL string was read against `en` and `hr`. 214 strings were rewritten for meaning,
   register or terminology; 33 more only lost a dash (see below). The rest is DeepL as it came.
3. 4 keys have no DeepL entry (`year.*`, `lang.beta`) and were written by hand.

Rules held: informal **du** everywhere, `{x}` placeholders and markup identical to `en` (checked by
`npm run check:i18n`), no em or en dashes (a dash joining two clauses became a full stop or colon; number ranges
use a hyphen: "3-20"), button length close to `en`.

About the formal "Sie" in `profile.aiDesc`: the DeepL text read "Sie sehen niemals ...". That is the third
person plural ("they never see", the apps), not the polite address, so it was correct. It is reworded
to "Diese Apps sehen nie ..." so that it cannot be mistaken for one. A search for Sie, Ihr and Ihnen finds no
formal address anywhere else.

## What is covered / not covered

Same as Italian (see `IT-REVIEW.md`): all keys of `js/i18n.js` are covered; the German text lives in `js/i18n-de.js`, a lazy package loaded only when German is chosen (ADR-050). Legal pages (`privacy.html`,
`terms.html`, `faq.html`, `contact.html`) show the English block for German. Catalogue content stays in the
language it was written in. Škola task text (generated maths prompts) is still Croatian. Dates use
`de-DE`, decimals use a comma, German is never picked from the device language: it is used only after an explicit choice in the language menu (ADR-050).

## Terminology used (please confirm or change)

| Concept | German used | Notes |
| --- | --- | --- |
| subject (catalogue course) | Fach, Fächer | not "Thema" (topic) |
| lesson | Lektion | |
| flashcards | Lernkarten | "Karten" for the generic Cards tab, never "Karteikarten" |
| quiz | Quiz (pl. Quizze), Quizfrage | |
| fill in the blank | Lückentext; tab and mode verb "Lücken" / "Lücken füllen" | |
| deadlines (Rokovi) | Fristen | "Termine" only for a fixed date such as a group slot ("Dein Termin") |
| midterm | Zwischenprüfung | |
| primary school (Škola) | Schule, Grundschule | grade = Klasse (not "Note", which is a mark) |
| faculty / programme | Fakultät / Studiengang | not "Fachbereich", not "Programm" |
| study year | Studienjahr; "Jahr {n}" in the catalogue browser | Merlin academic year = Akademisches Jahr |
| material | Material, Lernmaterial | |
| account, login | Konto, anmelden, abmelden | unsubscribe from email = abbestellen |
| AI | KI | |
| blind map | Stumme Karte | German geography term |
| number line | Zahlenstrahl | school term |
| try again | Nochmal versuchen | one wording everywhere |
| email | E-Mail | |

## Things the reviewer should look at first

1. Tone of the Škola text for children: **du** is right, but some phrases ("Schauen wir uns das gemeinsam an")
   may want a simpler register.
2. Gender: `auth.q.student` is "Studierende(r)"; other strings address the user without gender where possible.
3. Strings split around a link or a value (second half added in code): `auth.terms.pre` / `mid` ("... unseren
   Nutzungsbedingungen und unserer Datenschutzerklärung"), `sync.lastSyncedPre` ("... Zuletzt synchronisiert um " + time),
   `facts.*`, `hero.title.*` ("Lerne es auf " + "vier Arten"), `rokovi.listed` + `listedLink`.
4. Merlin / Rokovi screens quote menu names of the Croatian Merlin site. Where Merlin is shown in German the
   German menu names were used ("Kalender importieren oder exportieren"); if the site shows other wording, keep its names.
5. Plural forms: German has one/other, "few" gets the "other" text.
6. Left as they are: Sokrat Study, Merlin, ISVU, AAI@EduHr, FMTU, Lovran, Dubrovnik, `DELETE`, "Studio", "Skript" (the Studio word for a material).
7. Words that stay English on purpose: "staging" (`mail.redirected`), "Connector", "Set" (`rokovi.course.*`).

## Changes made to the DeepL output

Dash-only changes (33 keys, " – " became ". " and the next word was capitalised, no other edit):
`msg.signedInSync`, `msg.passwordUpdatedSignedIn`, `msg.syncedJustNow`, `auth.st.confirmFirst`, `auth.st.exists`, `auth.st.weakPwned`, `auth.st.weakShort`, `auth.st.rateLimit`, `auth.st.serverErr`, `auth.st.providerOff`, `auth.q.text`, `auth.q.thanks`, `profile.bioEmpty`, `profile.mailErr`, `mail.errSend`, `unsub.done`, `unsub.missing`, `unsub.error`, `oauth.switched`, `oauth.missing`, `oauth.error`, `oauth.done`, `profile.editBioPh`, `profile.imgErrDecode`, `materials.desc`, `materials.moveEmpty`, `materials.errReorder`, `studio.aiHint`, `connectAi.lead`, `connectAi.signinFirst`, `connectAi.gptNote`, `profile.noActivity`, `offline.failed`.

Everything else:

| Key | English | DeepL | Final | Reason |
| --- | --- | --- | --- | --- |
| `video.scenes` | {n} scenes | {n}-Szenen | {n} Szenen | Bindestrich vor Zähler falsch |
| `video.check` | Check yourself | Prüfe es selbst | Prüf dich selbst | Du-Form, Sinn "Provjeri se" |
| `video.soundOn` | Turn on voice | Sprache aktivieren | Stimme einschalten | "voice" ist die Vorlesestimme, nicht "Sprache" |
| `video.soundOff` | Turn off voice | Sprache ausschalten | Stimme ausschalten | wie video.soundOn |
| `editor.checking` | Checking your access… | Deine Zugangsdaten werden überprüft… | Dein Zugang wird geprüft… | "Zugangsdaten" = Passwörter; gemeint ist der Zugriff |
| `editor.signInFirst` | Sign in to edit your material. | Melde dich an, um deine Inhalte zu bearbeiten. | Melde dich an, um dein Material zu bearbeiten. | Begriff Material statt Inhalte |
| `admin.comingSoon` | Content editor — coming in the next step. | Inhaltseditor – folgt im nächsten Schritt. | Inhaltseditor: folgt im nächsten Schritt. | Gedankenstrich |
| `admin.viewerNote` | Edit flashcards, quiz, fill-in-the-blank and learn content inline. Every change is versioned and can be undone. | Bearbeite Lernkarten, Quizfragen, Lückentexte und lerne Inhalte direkt in der App. Jede Änderung wird protokolliert und kann rückgängig gemacht werden. | Bearbeite Lernkarten, Quiz, Lückentexte und Lerninhalte direkt im Text. Jede Änderung wird versioniert und kann rückgängig gemacht werden. | "learn content" war als Verb übersetzt; "versioniert" |
| `admin.subject` | Subject | Thema | Fach | Fach statt Thema |
| `admin.selectSubject` | — select subject — | — Fach auswählen — | Fach auswählen | Gedankenstriche (wie im Italienischen entfernt) |
| `admin.selectLesson` | — select lesson — | — Lektion auswählen — | Lektion auswählen | Gedankenstriche |
| `admin.editCard` | Edit flashcard | Karteikarte bearbeiten | Lernkarte bearbeiten | Lernkarten statt Karteikarte |
| `admin.addCard` | Add flashcard | Karte hinzufügen | Lernkarte hinzufügen | Lernkarten statt Karte |
| `admin.addCardBtn` | Add flashcard | Karte hinzufügen | Lernkarte hinzufügen | Lernkarten statt Karte |
| `admin.saveOk` | Flashcard saved. | Karteikarte gespeichert. | Lernkarte gespeichert. | Lernkarten statt Karteikarte |
| `admin.moveDown` | Move down | Weiter nach unten | Nach unten | "Weiter nach unten" klingt nach Scrollen |
| `admin.removeCatMsg` | This category and all its cards/quiz will be removed from the draft. You can restore it by discarding the draft. | Diese Kategorie und alle dazugehörigen Karten/Quizze werden aus dem Entwurf entfernt. Du kannst sie wiederherstellen, indem du den Entwurf verwirfst. | Diese Kategorie und alle zugehörigen Lernkarten und Quizfragen werden aus dem Entwurf entfernt. Du kannst sie wiederherstellen, indem du den Entwurf verwirfst. | Lernkarten statt "Karten/Quizze" |
| `admin.removeItemTitle` | Remove item? | Element löschen? | Eintrag entfernen? | "löschen" statt entfernen, passt nicht zur Meldung |
| `admin.tooLongErr` | Too long — a flashcard holds at most {max} characters. Move the detail into Learn. | Zu lang – eine Lernkarte fasst höchstens {max} Zeichen. Verschiebe die Details in den Bereich „Lernen“. | Zu lang: Eine Lernkarte fasst höchstens {max} Zeichen. Verschiebe die Details nach „Lernen“. | Gedankenstrich |
| `admin.notInDb` | This subject is not in the database yet. | Dieses Thema ist noch nicht in der Datenbank enthalten. | Dieses Fach ist noch nicht in der Datenbank enthalten. | Fach statt Thema |
| `admin.draftOn` | Editing draft — changes stay local until you publish. | Entwurf bearbeiten – Änderungen bleiben lokal, bis du sie veröffentlichst. | Du bearbeitest einen Entwurf: Änderungen bleiben lokal, bis du sie veröffentlichst. | Gedankenstrich; Satz klarer |
| `admin.draftNote` | edits the draft — publish to save (final syncs on publish). | Bearbeite den Entwurf – veröffentliche ihn, um zu speichern (die endgültige Synchronisierung erfolgt bei der Veröffentlichung). | bearbeitet den Entwurf: zum Speichern veröffentlichen (die endgültige Fassung wird beim Veröffentlichen synchronisiert). | war als Befehl übersetzt, en ist eine Beschreibung |
| `admin.publishConflict` | This lesson was changed elsewhere in the meantime — reopen it and repeat the edit. | Diese Lektion wurde inzwischen an anderer Stelle geändert – öffne sie erneut und wiederhole die Bearbeitung. | Diese Lektion wurde inzwischen an anderer Stelle geändert. Öffne sie erneut und wiederhole die Bearbeitung. | Gedankenstrich |
| `admin.quizEmptyErr` | Question and all options must not be empty. | Die Frage und alle Antwortmöglichkeiten dürfen nicht leer sein. | Die Frage und alle Optionen dürfen nicht leer sein. | Optionen einheitlich |
| `admin.quizCountErr` | A question needs 2–6 options. | Eine Frage braucht 2–6 Antwortmöglichkeiten. | Eine Frage braucht 2 bis 6 Optionen. | Bis-Strich, Optionen einheitlich |
| `nav.fill` | Fill | Ausfüllen | Lücken | "Ausfüllen" ist ein Formular-Verb; Modus heißt Lückentext |
| `admin.fill` | Fill blanks | Lückentext ausfüllen | Lücken füllen | Modus Lückentext, Verb passend zu "Fill blanks" |
| `admin.insertBlank` | Insert blank | Leerzeichen einfügen | Lücke einfügen | "Leerzeichen" ist das Zeichen, gemeint ist die Lücke |
| `admin.insertBlankHint` | Select a word — it becomes the blank and the answer. | Wähle ein Wort aus – es wird zur Lücke und zur Antwort. | Wähle ein Wort aus: Es wird zur Lücke und zur Antwort. | Gedankenstrich |
| `admin.fillBlankErr` | The sentence needs a blank — select a word and press the button. | In dem Satz fehlt ein Wort – wähle ein Wort aus und drücke auf den Button. | Der Satz braucht eine Lücke: Wähle ein Wort aus und drücke auf den Button. | "Es fehlt ein Wort" sagt etwas anderes |
| `admin.learnSaveOk` | Learn content saved. | Gespeicherte Lerninhalte. | Lerninhalte gespeichert. | DeepL gab ein Partizip-Label statt Meldung |
| `home.stat.streak` | Day Streak | Tägliche Serie | Tage in Folge | "Tägliche Serie" unklar |
| `learn.title` | Learn - Complete Material | Lernen – Lernmaterial abschließen | Lernen: das gesamte Material | "abschließen" fasst "Complete" als Verb auf |
| `learn.image` | Learn image | Lernbild | Bild zur Lektion | "Lernbild" ist kein Wort |
| `fc.tapForAnswer` | Tap for answer | Zum Antworten antippen | Antippen für die Antwort | "Zum Antworten" = zum Beantworten |
| `fc.dontKnow` | Don't Know | Weiß nicht | Weiß ich nicht | Button-Paar einheitlich |
| `fc.know` | Know | Wissen | Weiß ich | "Wissen" ist ein Infinitiv, gemeint ist "Ich weiß es" |
| `sw.updateReady` | New version is ready — tap to update | Die neue Version ist fertig – zum Aktualisieren einfach antippen | Neue Version bereit: zum Aktualisieren antippen | Gedankenstrich |
| `a11y.scrollTable` | Table — scroll horizontally to see more | Tabelle – horizontal scrollen, um mehr zu sehen | Tabelle: horizontal scrollen, um mehr zu sehen | Gedankenstrich |
| `fill.empty` | No fill-in questions yet. | Noch keine Fragen zum Ausfüllen. | Noch keine Lückentexte. | "Fragen zum Ausfüllen" statt Lückentext |
| `quiz.res.perfect.t` | Excellent! | Super! | Ausgezeichnet! | doppelt "Super!" für perfect und great |
| `quiz.res.great.t` | Great! | Super! | Klasse! | doppelt "Super!" |
| `quiz.res.ok.t` | Need more study | Brauchst du mehr Lernmaterial? | Lerne noch etwas mehr | DeepL machte eine Frage über Lernmaterial daraus |
| `fill.blankLabel` | Blank | Leer | Lücke | "Leer" ist ein Adjektiv |
| `prog.avgScore` | Average score: | Durchschnittliche Bewertung: | Durchschnittliches Ergebnis: | "Bewertung" = Rating |
| `prog.avgBest` | Avg best score: | Durchschnittliche Bestnote: | Durchschnitt der besten Ergebnisse: | "Bestnote" ist ein Schulnoten-Begriff |
| `prog.completed` | Completed: | Fertiggestellt: | Abgeschlossen: | "Fertiggestellt" passt zu Dokumenten |
| `prog.attempts` | Attempts: | Entwürfe: | Versuche: | "Entwürfe" = Drafts, falsch übersetzt |
| `map.title` | Blind Map | Blind Map | Stumme Karte | "Blind Map" bleibt englisch; deutscher Fachbegriff |
| `map.heading` | Interactive Blind Map | Interaktive Blindkarte | Interaktive stumme Karte | "Blindkarte" ist kein Begriff |
| `map.noSelection` | No location selected | Kein Standort ausgewählt | Kein Ort ausgewählt | "Standort" ≠ Ort auf der Karte |
| `map.clear` | Clear | Klar | Zurücksetzen | "Klar" = clear (Adjektiv) |
| `map.score` | Score: | Bewertung: | Punkte: | "Bewertung" = Rating |
| `map.pts` | pts | Punkte | Pkt. | Einheit, kurz wie en |
| `cta.start.lower` | Start studying | Fang mit dem Lernen an | Jetzt lernen | zu lang, englisch kurz |
| `door.study.t` | Start studying | Fang mit dem Lernen an | Jetzt lernen | zu lang für Button |
| `hero.title.b` | Learn it  | Lerne es  | Lerne es auf  | passt mit hero.title.mark zu einem Satz |
| `hero.title.mark` | four ways | vier Möglichkeiten | vier Arten | passt mit hero.title.b |
| `hero.sub` | Nothing to prepare — the cards, the quiz and the blanks write themselves. | Du musst nichts vorbereiten – die Karten, das Quiz und die Lückentexte erstellen sich von selbst. | Du musst nichts vorbereiten: Karten, Quiz und Lückentexte schreiben sich von selbst. | Gedankenstrich |
| `door.make.t` | Make your own | Erstelle deine eigene | Eigenes erstellen | "deine eigene" ohne Nomen unvollständig |
| `door.make.m` | Editor · private to you | Redakteur · nur für dich | Editor · nur für dich | "Redakteur" = Zeitungsredakteur |
| `hero.ai.q` | Use Claude or ChatGPT? | Soll man Claude oder ChatGPT nutzen? | Nutzt du Claude oder ChatGPT? | DeepL: unpersönlich "Soll man ...?" |
| `hero.ai.a` | Connect it — it builds the material from your notes. | Verbinde es – die App erstellt das Lernmaterial aus deinen Notizen. | Verbinde es: Die KI erstellt das Material aus deinen Notizen. | Gedankenstrich; "Material" |
| `cat.sub` | Complete subjects, already written — open one and study in seconds. | Fertige Themen, bereits vorformuliert – öffne eines und lerne in Sekundenschnelle. | Fertige Fächer, schon geschrieben: Öffne eines und lerne in Sekunden. | "Themen" statt Fächer; Gedankenstrich |
| `cat.program` | Programme | Programm | Studiengang | Glossar: Studiengang statt "Programm" |
| `cat.none` | No subject matches that. | Es gibt kein passendes Thema. | Kein Fach passt dazu. | Fach statt Thema |
| `cat.make.t` | Your subject | Dein Thema | Dein Fach | Fach statt Thema |
| `own.title` | Or write your own | Oder schreib deine eigene | Oder schreib dein eigenes | grammatisch vollständig |
| `own.sub` | Anything you study — a law course, a language, your driving test. If you can write it down, you can study it here. | Egal, was du lernst – ein Jura-Kurs, eine Sprache, deine Führerscheinprüfung. Wenn du es aufschreiben kannst, kannst du es hier lernen. | Alles, was du lernst: ein Jurakurs, eine Sprache, deine Führerscheinprüfung. Wenn du es aufschreiben kannst, kannst du es hier lernen. | Gedankenstrich |
| `own.s1.d` | Paste your notes or type them straight in. Sections, images, tables and formulas all fit. | Füge deine Notizen ein oder tippe sie direkt ein. Absätze, Bilder, Tabellen und Formeln passen alle rein. | Füge deine Notizen ein oder tippe sie direkt ein. Abschnitte, Bilder, Tabellen und Formeln passen alle rein. | "Absätze" statt Abschnitte |
| `own.s3.t` | Study it four ways | Lerne auf vier verschiedene Arten | Lerne auf vier Arten | einheitlich "Arten" |
| `own.shelf` | For example, a shelf that has nothing to do with any faculty: | Zum Beispiel ein Regal, das mit keinem Fachbereich etwas zu tun hat: | Zum Beispiel ein Regal, das mit keiner Fakultät etwas zu tun hat: | "Fachbereich" statt Fakultät |
| `own.ex4` | Driving theory | Theorie des Autofahrens | Führerscheintheorie | "Theorie des Autofahrens" falsch |
| `modes.title` | The four ways | Die vier Möglichkeiten | Die vier Arten | einheitlich "Arten" |
| `modes.sub` | Every subject — from the catalog or your own — opens in all four. Nothing to set up. | Jedes Thema – aus dem Katalog oder von dir selbst – lässt sich in allen vier Bereichen öffnen. Es muss nichts eingerichtet werden. | Jedes Fach, ob aus dem Katalog oder von dir, lässt sich in allen vier öffnen. Es muss nichts eingerichtet werden. | Fach statt Thema; Gedankenstrich |
| `modes.learn.d` | The material itself — sections, images, tables, formulas. | Der Inhalt selbst – Abschnitte, Bilder, Tabellen, Formeln. | Das Material selbst: Abschnitte, Bilder, Tabellen, Formeln. | Gedankenstrich |
| `mcp.sub` | Connect the assistant you already use. It will read a chapter, build the material, and put it on your shelf — then check how you are doing and fix what you keep missing. | Verbinde den Assistenten, den du bereits nutzt. Er liest dir ein Kapitel vor, stellt das Lernmaterial zusammen und legt es in dein Regal – dann überprüft er, wie du vorankommst, und korrigiert, was du immer wieder falsch machst. | Verbinde den Assistenten, den du bereits nutzt. Er liest ein Kapitel, stellt das Material zusammen und legt es in dein Regal. Dann prüft er, wie du vorankommst, und korrigiert, was du immer wieder falsch machst. | "liest dir vor" falsch; Gedankenstrich |
| `about.tagline` | Study what is ready, or make your own | Lerne das, was schon fertig ist, oder erstelle deine eigenen Inhalte | Lerne, was schon fertig ist, oder erstelle dein eigenes Material | Satzbau, "Inhalte" statt Material |
| `about.mission.p` | Sokrat Study turns study material into something that asks you questions instead of just showing you answers. It is built by Leon Kreso and it is free — whether the material is already here or you write it yourself. | Sokrat Study verwandelt Lernmaterial in etwas, das dir Fragen stellt, anstatt dir nur Antworten zu zeigen. Die App wurde von Leon Kreso entwickelt und ist kostenlos – egal, ob das Material bereits vorhanden ist oder du es selbst verfasst. | Sokrat Study verwandelt Lernmaterial in etwas, das dir Fragen stellt, anstatt dir nur Antworten zu zeigen. Die App wurde von Leon Kreso entwickelt und ist kostenlos, egal, ob das Material schon vorhanden ist oder du es selbst schreibst. | Gedankenstrich |
| `about.creator.role` | Founder & developer | Gründer &amp; Entwickler | Gründer und Entwickler | DeepL schrieb &amp; in den Text |
| `browse.trail.program` | Program | Programm | Studiengang | Glossar: Studiengang |
| `browse.h.faculty` | Choose your faculty | Wähle deinen Studiengang aus | Wähle deine Fakultät aus | "Studiengang" statt Fakultät, Bedeutungsfehler |
| `browse.h.program` | Choose your program | Wähle dein Programm aus | Wähle deinen Studiengang aus | Glossar: Studiengang |
| `browse.i.faculty` | Select your faculty to find your subjects. | Wähle deinen Studiengang aus, um deine Fächer zu finden. | Wähle deine Fakultät aus, um deine Fächer zu finden. | "Studiengang" statt Fakultät, Bedeutungsfehler |
| `browse.i.program` | Select your study program. | Wähle dein Studienprogramm aus. | Wähle deinen Studiengang aus. | Glossar: Studiengang |
| `browse.empty.faculties` | No faculties yet. | Noch keine Fachbereiche. | Noch keine Fakultäten. | "Fachbereiche" statt Fakultäten |
| `browse.empty.programs` | No programs yet. | Noch keine Programme. | Noch keine Studiengänge. | Glossar: Studiengang |
| `browse.empty.years` | No years yet. | Noch keine Jahresangaben. | Noch keine Studienjahre. | "Jahresangaben" unklar |
| `browse.empty.subjects` | No subjects yet. | Noch keine Themen. | Noch keine Fächer. | Fach statt Thema |
| `unit.subject.1` | subject | Thema | Fach | Fach statt Thema |
| `msg.confirmResetAnalytics` | Are you sure you want to reset all analytics? | Bist du sicher, dass du alle Analysedaten zurücksetzen möchtest? | Bist du sicher, dass du alle Statistiken zurücksetzen möchtest? | "Analysedaten"/"Analytics" uneinheitlich, jetzt Statistiken |
| `msg.analyticsReset` | Analytics reset! | Analytics zurückgesetzt! | Statistiken zurückgesetzt! | "Analytics" uneinheitlich |
| `msg.progressSynced` | Progress synced to cloud | Fortschritt wird mit der Cloud synchronisiert | Fortschritt mit der Cloud synchronisiert | Zeitform (Ergebnis, nicht "wird") |
| `msg.confirmDeleteCloud` | Delete ALL study progress — in the cloud and on this device? Your account stays. This cannot be undone. | Alle Lernfortschritte löschen – in der Cloud und auf diesem Gerät? Dein Konto bleibt bestehen. Dieser Vorgang kann nicht rückgängig gemacht werden. | ALLE Lernfortschritte löschen, in der Cloud und auf diesem Gerät? Dein Konto bleibt bestehen. Das kann nicht rückgängig gemacht werden. | Großschreibung "ALL" aus en verloren; Gedankenstrich |
| `auth.terms.mid` |  and  |  und  |  und unserer  | Dativ: "unseren Nutzungsbedingungen und unserer Datenschutzerklärung" |
| `sync.lastSyncedPre` | Your progress syncs automatically. Last synced  | Dein Fortschritt wird automatisch synchronisiert. Zuletzt synchronisiert  | Dein Fortschritt wird automatisch synchronisiert. Zuletzt synchronisiert um  | Uhrzeit wird angehängt, "um" fehlte |
| `auth.st.resetSent` | If an account exists for that email, a reset link is on its way — check your inbox. | Falls für diese E-Mail-Adresse ein Konto existiert, ist ein Link zum Zurücksetzen des Passworts unterwegs – schau mal in deinen Posteingang. | Falls für diese E-Mail-Adresse ein Konto existiert, ist ein Link zum Zurücksetzen unterwegs. Schau in deinen Posteingang. | Gedankenstrich |
| `auth.q.student` | University student | Studierender | Studierende(r) | geschlechtsneutral statt "Studierender" |
| `auth.q.pupil` | High school | Gymnasium | Weiterführende Schule | "Gymnasium" ist nur ein Schultyp, en/hr = High school |
| `auth.q.consent` | Email me about new subjects and features. | Schreib mir eine E-Mail, wenn es neue Themen und Funktionen gibt. | Schreib mir eine E-Mail, wenn es neue Fächer und Funktionen gibt. | Fach statt Thema |
| `auth.q.skip` | Skip for now | Jetzt überspringen | Vorerst überspringen | "Jetzt überspringen" widersprüchlich |
| `profile.appearanceDesc` | Automatic follows your device, like our emails. When you are signed in, your pick follows your account; otherwise it stays on this device. | Die App passt sich automatisch an dein Gerät an, genau wie unsere E-Mails. Wenn du angemeldet bist, wird deine Auswahl mit deinem Konto synchronisiert; andernfalls bleibt sie auf diesem Gerät gespeichert. | „Automatisch“ folgt deinem Gerät, genau wie unsere E-Mails. Wenn du angemeldet bist, gilt deine Auswahl für dein Konto; sonst bleibt sie auf diesem Gerät. | DeepL erklärte die ganze App statt der Option "Automatisch" |
| `quiz.tryAgain` | Try Again | Noch mal versuchen | Nochmal versuchen | einheitlich für "Try again" |
| `profile.aiRetry` | Try again | Versuch’s noch mal | Nochmal versuchen | einheitlich für "Try again" |
| `materials.retry` | Try again | Versuch’s noch mal | Nochmal versuchen | einheitlich für "Try again" |
| `profile.shelfError` | Your materials did not load. | Deine Inhalte wurden nicht geladen. | Deine Materialien wurden nicht geladen. | "Inhalte" statt Materialien |
| `profile.mailDesc` | Now and then we let you know about a new subject or an important change. No ads — every email has a one-click unsubscribe. | Ab und zu informieren wir dich über ein neues Thema oder eine wichtige Änderung. Keine Werbung – jede E-Mail enthält einen Link zum Abmelden mit nur einem Klick. | Ab und zu informieren wir dich über ein neues Fach oder eine wichtige Änderung. Keine Werbung: Jede E-Mail enthält einen Link zum Abmelden mit einem Klick. | Fach statt Thema; Gedankenstrich |
| `profile.mailOn` | On | Auf | An | "Auf" ist falsch (on/off) |
| `profile.aiDesc` | AI apps you allowed to reach your own materials. They never see the public catalogue or anyone’s materials but yours. | KI-Apps, denen du Zugriff auf deine eigenen Materialien gewährt hast. Sie sehen niemals den öffentlichen Katalog oder die Materialien anderer, sondern nur deine eigenen. | KI-Apps, denen du Zugriff auf deine eigenen Materialien gewährt hast. Diese Apps sehen nie den öffentlichen Katalog oder die Materialien anderer, nur deine eigenen. | "Sie sehen" (= sie, 3. Person Plural, korrekt) umformuliert, damit es nicht wie Höflichkeits-Sie wirkt |
| `profile.aiRevoked` | Disconnected. | Offline. | Getrennt. | "Offline" ist falsch |
| `profile.aiRevokeErr` | Not disconnected — please try again. | Keine Verbindung – bitte versuch es noch einmal. | Nicht getrennt. Bitte versuch es noch einmal. | "Keine Verbindung" sagt das Gegenteil |
| `profile.aiNote` | Disconnecting works at once: through the Sokrat connector the app can no longer read or change your materials. | Die Trennung funktioniert sofort: Über den Sokrat-Connector kann die App deine Daten nicht mehr lesen oder ändern. | Das Trennen wirkt sofort: Über den Sokrat-Connector kann die App deine Materialien nicht mehr lesen oder ändern. | "Daten" statt Materialien |
| `mail.segment` | Who gets it | Für wen ist das gedacht? | Wer bekommt sie? | DeepL fragt nach dem Zweck |
| `mail.segFmtu` | FMTU (opted in) | FMTU (aktiviert) | FMTU (eingewilligt) | "aktiviert" verfälscht opted in |
| `mail.segAll` | Everyone who opted in | Alle, die sich dafür entschieden haben | Alle, die eingewilligt haben | "sich dafür entschieden" unklar |
| `mail.subject` | Subject | Thema | Betreff | "Thema" falsch für E-Mail |
| `mail.text` | Message | Botschaft | Nachricht | "Botschaft" falsch |
| `mail.countLabel` | Recipients: | Zielgruppe: | Empfänger: | "Zielgruppe" ist unscharf |
| `mail.test` | Send a test to me | Schick mir einen Test | Test an mich senden | "Schick mir einen Test" klingt wie Quiz |
| `mail.redirected` | (staging: every email went to the test address) | (Testphase: Alle E-Mails gingen an die Testadresse) | (Staging: Alle E-Mails gingen an die Testadresse) | Fachwort "staging" bleibt |
| `mail.none` | Nobody in this group has opted in — nothing to send. | Niemand in dieser Gruppe hat sich angemeldet – es gibt nichts zu versenden. | Niemand in dieser Gruppe hat eingewilligt. Es gibt nichts zu versenden. | "angemeldet" statt eingewilligt |
| `unsub.pageTitle` | Unsubscribe — Sokrat Study | Abmelden — Sokrat Study | Abbestellen - Sokrat Study | "Abmelden" = Logout; Gedankenstrich im Titel |
| `unsub.button` | Unsubscribe | Abmelden | Abbestellen | "Abmelden" = Logout |
| `unsub.desc` | After this you will get no more Sokrat Study updates. Account emails (sign-in, password reset) still work. | Danach bekommst du keine Updates mehr für Sokrat Study. E-Mails zum Konto (Anmeldung, Passwort zurücksetzen) funktionieren weiterhin. | Danach bekommst du keine Updates von Sokrat Study mehr. E-Mails zum Konto (Anmeldung, Passwort zurücksetzen) funktionieren weiterhin. | Wortstellung |
| `oauth.pageTitle` | Connect your AI — Sokrat Study | Verbinde deine KI – Sokrat Study | Verbinde deine KI - Sokrat Study | Gedankenstrich im Titel |
| `oauth.allow` | Allow | Erlaube | Erlauben | Button: Infinitiv statt Imperativ "Erlaube" |
| `oauth.scope` | It will be able to see your own study materials. It never sees other people's materials. | Du kannst deine eigenen Lernmaterialien einsehen. Die Materialien anderer Nutzer werden dir nie angezeigt. | Die App kann deine eigenen Lernmaterialien einsehen. Die Materialien anderer sieht sie nie. | DeepL sprach den Nutzer an statt der App |
| `oauth.signin` | Sign in to Sokrat Study — we will open sign-in in a second window. Leave this page open; it continues on its own. | Melde dich bei Sokrat Study an – wir öffnen das Anmeldefenster in einem separaten Fenster. Lass diese Seite offen; sie läuft von selbst weiter. | Melde dich bei Sokrat Study an: Wir öffnen die Anmeldung in einem zweiten Fenster. Lass diese Seite offen, sie geht von selbst weiter. | Gedankenstrich; "Anmeldefenster in einem Fenster" doppelt |
| `oauth.signinWaiting` | Waiting for you to sign in in the other window — come back here when you are done. | Warte darauf, dass du dich im anderen Fenster anmeldest – komm hierher zurück, wenn du fertig bist. | Wir warten darauf, dass du dich im anderen Fenster anmeldest. Komm danach hierher zurück. | "Warte darauf" ist ein Befehl an den Nutzer |
| `oauth.denied` | Not connected — returning to your AI app… | Keine Verbindung – zurück zu deiner KI-App… | Nicht verbunden. Zurück zu deiner KI-App… | "Keine Verbindung" unklar |
| `legal.title.contact` | Contact — Sokrat Study | Kontakt — Sokrat Study | Kontakt - Sokrat Study | Gedankenstrich im Titel |
| `legal.title.faq` | FAQ — Sokrat Study | FAQ – Sokrat Study | FAQ - Sokrat Study | Gedankenstrich im Titel |
| `legal.title.privacy` | Privacy Policy — Sokrat Study | Datenschutzerklärung – Sokrat Study | Datenschutzerklärung - Sokrat Study | Gedankenstrich im Titel |
| `legal.title.terms` | Terms of Use — Sokrat Study | Nutzungsbedingungen – Sokrat Study | Nutzungsbedingungen - Sokrat Study | Gedankenstrich im Titel |
| `profile.handleHint` | 3–20 characters: letters a–z, digits and _. You can change it once every 30 days. | 3–20 Zeichen: Buchstaben a–z, Ziffern und _. Du kannst den Namen alle 30 Tage einmal ändern. | 3-20 Zeichen: Buchstaben a-z, Ziffern und _. Du kannst den Namen alle 30 Tage einmal ändern. | Gedankenstrich (Bis-Strich) |
| `profile.handleErrInvalid` | Username: 3–20 characters — letters a–z, digits and _. | Benutzername: 3–20 Zeichen – Buchstaben a–z, Ziffern und _. | Benutzername: 3-20 Zeichen, Buchstaben a-z, Ziffern und _. | Gedankenstriche |
| `profile.handleErrReserved` | That username is reserved. Please pick another one. | Dieser Benutzername ist bereits vergeben. Bitte wähle einen anderen aus. | Dieser Benutzername ist reserviert. Bitte wähle einen anderen aus. | "bereits vergeben" = handleErrTaken |
| `profile.avatarChange` | Change profile photo | Profilbild ändern | Profilfoto ändern | einheitlich mit avatarLabel |
| `profile.imgErrAuth` | Sign in again to change your photo. | Melde dich erneut an, um dein Profilbild zu ändern. | Melde dich erneut an, um dein Foto zu ändern. | en: "your photo" |
| `topbar.subject` | Subject | Thema | Fach | Fach statt Thema |
| `topbar.crumbs` | Breadcrumb | Breadcrumb | Navigationspfad | "Breadcrumb" ist englisch |
| `topbar.lang` | Language / Jezik | Sprache / Jezik | Sprache / Language | Beschriftung wie bei den anderen Sprachen |
| `topbar.langCode` | EN | EN | DE | DeepL ließ "EN" stehen |
| `materials.signedOutDesc` | Your own cards, quizzes and notes — organised however you like, private to you, and synced across your devices. You need an account to start. | Deine eigenen Karteikarten, Quizze und Notizen – ganz nach deinen Wünschen organisiert, nur für dich sichtbar und auf allen deinen Geräten synchronisiert. Du brauchst ein Konto, um loszulegen. | Deine eigenen Lernkarten, Quizze und Notizen, ganz nach deinen Wünschen organisiert, nur für dich sichtbar und auf allen deinen Geräten synchronisiert. Du brauchst ein Konto, um loszulegen. | Lernkarten statt Karteikarten; Gedankenstrich |
| `materials.addStudyIn` | New material inside | Neues Material im Inneren | Neues Material darin | "im Inneren" holprig |
| `materials.toggle` | Expand or collapse | Erweitern oder reduzieren | Auf- oder zuklappen | "reduzieren" falsch |
| `materials.move` | Move to… | Weiter zu… | Verschieben nach… | "Weiter zu…" bedeutet etwas anderes |
| `materials.moveHere` | Here now | Hier geht’s weiter | Schon hier | "Hier geht's weiter" falsch |
| `materials.emptySub` | Create a folder to organise your studies, or a material to start building. | Erstelle einen Ordner, um dein Lernen zu organisieren, oder ein Lernmaterial, um mit dem Aufbau zu beginnen. | Erstelle einen Ordner, um dein Lernen zu organisieren, oder ein Material, um loszulegen. | "Aufbau" holprig |
| `studio.nodeHint` | Personal material — only you can see it. | Persönliche Inhalte – die kannst nur du sehen. | Persönliches Material: Das kannst nur du sehen. | "Inhalte" statt Material; Gedankenstrich |
| `studio.colorsHint` | Click the square beside a section title to set its colour. Cards, quiz, fill and learn inherit it. | Klicke auf das Quadrat neben einem Abschnitts-Titel, um dessen Farbe festzulegen. Karten, Quiz, Ausfüllen und Lernen übernehmen diese Farbe. | Klicke auf das Quadrat neben einem Abschnittstitel, um dessen Farbe festzulegen. Lernkarten, Quiz, Lücken und Lernen übernehmen diese Farbe. | Lernkarten/Lücken einheitlich; Wortbildung |
| `studio.fill` | Fill | Ausfüllen | Lücken | "Ausfüllen" einheitlich mit nav.fill |
| `studio.editingTag` | editing draft | Entwurf bearbeiten | Entwurf in Bearbeitung | "Entwurf bearbeiten" klingt wie Befehl |
| `studio.dragCat` | Drag to reorder section | Zum Neuanordnen per Drag &amp; Drop ziehen | Ziehen, um den Abschnitt neu anzuordnen | "&amp;" im Text, Wortlaut |
| `studio.oneChange` | change | ändern | Änderung | "ändern" ist ein Verb |
| `connectAi.claude1` | Copy the address below and click Open Claude. | Kopiere den unten stehenden Link und klicke auf „Claude öffnen“. | Kopiere die Adresse unten und klicke auf „Claude öffnen“. | "Link" statt Adresse |
| `connectAi.claude2` | Top right: Add → Add custom connector. Name it Sokrat, paste the address, then Continue → Add. | Oben rechts: Hinzufügen → Benutzerdefinierten Link hinzufügen. Nenne ihn „Sokrat“, füge die Adresse ein und klicke dann auf „Weiter“ → „Hinzufügen“. | Oben rechts: Hinzufügen → Benutzerdefinierten Connector hinzufügen. Nenne ihn „Sokrat“, füge die Adresse ein und klicke dann auf „Weiter“ → „Hinzufügen“. | "Connector" ist der Menüname, nicht "Link" |
| `connectAi.gpt3` | Paste the address below, leave Authentication on OAuth and create the app. | Füge die unten stehende Adresse ein, belasse die Authentifizierung auf „OAuth“ und erstelle die App. | Füge die Adresse unten ein, lass die Authentifizierung auf „OAuth“ stehen und erstelle die App. | "belasse ... auf" ist falsch |
| `connectAi.copy` | Copy address | Text kopieren | Adresse kopieren | "Text kopieren" ≠ Adresse |
| `studio.lastCat` | A material needs at least one section. Add a new one first, then delete this one. | Ein Lernstoff braucht mindestens einen Abschnitt. Füge zuerst einen neuen hinzu und lösche dann diesen hier. | Ein Material braucht mindestens einen Abschnitt. Füge zuerst einen neuen hinzu und lösche dann diesen hier. | "Lernstoff" ≠ Material |
| `studio.delCatMsg` | Section “{name}” and everything in it (cards, quiz, fill, learn) will be removed from the draft. You can bring it back with “Discard”. | Der Abschnitt „{name}“ und alles darin (Karten, Quiz, Ausfüllen, Lernen) werden aus dem Entwurf entfernt. Du kannst ihn mit „Verwerfen“ wiederherstellen. | Der Abschnitt „{name}“ und alles darin (Lernkarten, Quiz, Lücken, Lernen) werden aus dem Entwurf entfernt. Du kannst ihn mit „Verwerfen“ wiederherstellen. | Lernkarten/Lücken einheitlich |
| `profile.privacyData` | Privacy & data | Datenschutz &amp; Daten | Datenschutz und Daten | "&amp;" im Text |
| `profile.deleteDesc` | Delete your entire study history — from the cloud and this device. Your account stays. | Lösche deinen gesamten Lernverlauf – aus der Cloud und von diesem Gerät. Dein Konto bleibt bestehen. | Lösche deinen gesamten Lernverlauf aus der Cloud und von diesem Gerät. Dein Konto bleibt bestehen. | Gedankenstrich, Satzbau |
| `profile.deleteAccountWorking` | Deleting your account… | Dein Konto löschen… | Dein Konto wird gelöscht… | "Dein Konto löschen…" klingt wie Befehl |
| `profile.deleteAccountAdmin` | An administrator cannot delete their own account — the public catalogue images belong to it. | Ein Administrator kann sein eigenes Konto nicht löschen – die Bilder im öffentlichen Katalog gehören dazu. | Ein Administrator kann sein eigenes Konto nicht löschen, denn die Bilder im öffentlichen Katalog gehören zu diesem Konto. | Gedankenstrich, Bezug unklar |
| `profile.cardsLearned` | cards learned | Gelerntes | Lernkarten gelernt | "Gelerntes" ist zu vage |
| `profile.tip.cards` | Flashcards learned | Gelerntes auf Lernkarten | Lernkarten gelernt | "Gelerntes auf Lernkarten" holprig |
| `profile.avg` | avg | avg | Ø | "avg" blieb englisch |
| `toast.comingSoon` | Second Midterm is coming soon. | Die zweite Zwischenprüfung steht bald an. | Die zweite Zwischenprüfung kommt bald. | "steht bald an" = Prüfungstermin, gemeint ist Inhalt in der App |
| `lesson.comingSoonBadge` | coming soon | Demnächst verfügbar | bald | Badge kurz halten |
| `offline.download` | Download for offline | Zum Herunterladen für den Offline-Gebrauch | Für offline herunterladen | muss zu shelf.empty passen, DeepL zu lang |
| `shelf.empty` | Nothing downloaded yet. Open a subject and choose “Download for offline”. | Es wurde noch nichts heruntergeladen. Öffne ein Thema und wähle „Für offline herunterladen“. | Es wurde noch nichts heruntergeladen. Öffne ein Fach und wähle „Für offline herunterladen“. | Fach statt Thema |
| `toast.loadError` | Could not load this subject. Please try again. | Dieses Thema konnte nicht geladen werden. Bitte versuche es erneut. | Dieses Fach konnte nicht geladen werden. Bitte versuche es erneut. | Fach statt Thema |
| `igra.stepFaculty` | Which faculty do you study at? | An welchem Fachbereich studierst du? | An welcher Fakultät studierst du? | "Fachbereich" statt Fakultät |
| `igra.stepProgram` | Which programme? | Welches Programm? | Welcher Studiengang? | Glossar: Studiengang |
| `igra.new` | not played yet | noch nicht abgespielt | noch nicht gespielt | "abgespielt" gilt für Medien |
| `igra.tooFew` | This subject has {n} questions so far. The game needs at least {min}, so it is not ready yet. | Dieses Thema hat bisher {n} Fragen. Das Spiel braucht mindestens {min}, ist also noch nicht fertig. | Dieses Fach hat bisher {n} Fragen. Das Spiel braucht mindestens {min}, ist also noch nicht fertig. | Fach statt Thema |
| `igra.best` | best {km} km | beste {km} km | Rekord {km} km | "beste" unvollständig |
| `igra.timeout` | Time is up · you lose a life | Die Zeit ist um – du verlierst ein Leben | Die Zeit ist um · du verlierst ein Leben | Gedankenstrich statt Trennpunkt wie in en |
| `igra.end` | End of the road | Das war’s | Ende der Reise | "Das war's" sagt etwas anderes als "End of the road" |
| `igra.endTitle` | end of the road | Das war’s | Ende der Reise | wie igra.end |
| `igra.reachedGoal` | You made it to {ime}! | Du hast es bei {ime} geschafft! | Du hast es bis {ime} geschafft! | "bei" statt "bis" |
| `igra.replay` | Replay the trip | Die Reise noch einmal erleben | Die Reise noch einmal ansehen | "erleben" statt Wiederholung ansehen |
| `igra.again` | Play again | Nochmal abspielen | Nochmal spielen | "abspielen" gilt für Medien |
| `skola.grades.one` | {n} grade | {n}. Klasse | {n} Klasse | "{n}. Klasse" ist eine Ordnungszahl |
| `skola.grades.other` | {n} grades | {n}. Klassenstufen | {n} Klassen | "Klassenstufen" holprig und Ordnungszahl |
| `skola.gradeN` | Grade {n} | Note {n} | Klasse {n} | "Note" = Schulnote, gemeint ist die Klasse |
| `skola.week.one` | This week: {n} round | Diese Woche: {n}. Runde | Diese Woche: {n} Runde | "{n}. Runde" ist eine Ordnungszahl |
| `skola.exit` | Leave this round | Diese Runde überspringen | Runde verlassen | "überspringen" = skip, gemeint ist beenden |
| `skola.explain` | Explain it to me | Erklär mir das mal | Erklär es mir | "Erklär mir das mal" klingt gereizt |
| `skola.placeN` | Place {p} | Platz {p} | Stelle {p} | Stellenwert einer Ziffer, nicht "Platz" |
| `skola.numberLine` | Number line with an arrow where the number is missing | Zahlenreihe mit einem Pfeil an der Stelle, an der die Zahl fehlt | Zahlenstrahl mit einem Pfeil an der Stelle, an der die Zahl fehlt | Schulbegriff Zahlenstrahl |
| `rokovi.entry.d` | Your deadlines and courses on one page. | Deine Abgabetermine und Kurse auf einer Seite. | Deine Fristen und Kurse auf einer Seite. | "Abgabetermine" statt Fristen |
| `rokovi.signin.d` | Your deadlines and courses from Merlin in one place. | Deine Termine und Kurse aus Merlin an einem Ort. | Deine Fristen und Kurse aus Merlin an einem Ort. | "Termine" statt Fristen |
| `rokovi.disconnect.m` | This deletes the stored access and all saved deadlines and study data for it. | Dadurch werden der gespeicherte Zugang sowie alle gespeicherten Termine und Lerndaten dafür gelöscht. | Dadurch werden der gespeicherte Zugang sowie alle gespeicherten Fristen und Lerndaten dafür gelöscht. | "Termine" statt Fristen |
| `rokovi.sitting` | Your slot: {line} | Dein Platzhalter: {line} | Dein Termin: {line} | "Platzhalter" ist falsch |
| `rokovi.notEnabled.d` | Merlin in the cloud is only open for a closed test for now. Once it is switched on for you, your deadlines and studies show up here. | „Merlin in der Cloud“ ist vorerst nur für einen geschlossenen Testzugang verfügbar. Sobald es für dich freigeschaltet ist, werden hier deine Fristen und Lerninhalte angezeigt. | „Merlin in der Cloud“ ist vorerst nur für einen geschlossenen Testzugang verfügbar. Sobald es für dich freigeschaltet ist, werden hier deine Fristen und dein Studium angezeigt. | "Lerninhalte" statt Studium |
| `rokovi.none.empty` | No deadlines ahead of you. | Keine Fristen, die auf dich warten. | Keine Fristen in Sicht. | "die auf dich warten" unnötig |
| `rokovi.due` | {weekday} {day}/{month} at {time} | {weekday} {day}/{month} um {time} | {weekday} {day}.{month}. um {time} | deutsches Datum mit Punkten |
| `rokovi.sittingPosted` | (posted {day}/{month}) | (veröffentlicht am {day}/{month}) | (veröffentlicht am {day}.{month}.) | deutsches Datum mit Punkten |
| `rokovi.listedLink` | open it in Merlin | In Merlin öffnen | öffne sie in Merlin | Satzanschluss nach Komma |
| `rokovi.studies.none` | Your studies show up once you connect Merlin with full access. | Deine Studieninhalte werden angezeigt, sobald du Merlin mit Vollzugriff verbindest. | Dein Studium wird angezeigt, sobald du Merlin mit Vollzugriff verbindest. | "Studieninhalte" statt Studium |
| `rokovi.studies.programme` | Programme | Programm | Studiengang | Glossar: Studiengang |
| `rokovi.course.hasSet` | Set on Sokrat Study | Einstellung bei Sokrat Study | Set bei Sokrat Study | "Einstellung" ist falsch |
| `rokovi.course.noSet` | No set yet | Noch nicht festgelegt | Noch kein Set | "nicht festgelegt" ist falsch |
| `rokovi.cal.bad` | This does not look like a calendar link from Merlin. Copy it again. | Das sieht nicht nach einem Kalender-Link von Merlin aus. Kopiere es noch einmal. | Das sieht nicht nach einem Kalender-Link von Merlin aus. Kopiere ihn noch einmal. | "es" statt "ihn" (der Link) |
| `rokovi.tok.year` | Academic year | Studienjahr | Akademisches Jahr | "Studienjahr" ist ein anderes Wort |
| `rokovi.tok.chrome` | before you click, open the developer tools (F12), the Network tab, and switch on Preserve log. After the sign-in click the launch.php row and copy the Location value. | Bevor du klickst, öffne die Entwicklertools (F12), den Reiter „Netzwerk“ und aktiviere „Protokoll beibehalten“. Klicke nach der Anmeldung auf die Zeile „launch.php“ und kopiere den Wert unter „Location“. | Bevor du klickst, öffne die Entwicklertools (F12), den Reiter „Netzwerk“ (Network) und aktiviere „Protokoll beibehalten“ (Preserve log). Klicke nach der Anmeldung auf die Zeile „launch.php“ und kopiere den Wert unter „Location“. | englische Originalnamen in Klammern, wie im Italienischen |
| `rokovi.tok.safari` | does not show that address anywhere. Use Firefox or Chrome, or just the calendar link. | Diese Ansprache kommt nirgendwo vor. Nutze Firefox oder Chrome oder einfach den Kalender-Link. | zeigt diese Adresse nirgends an. Nutze Firefox oder Chrome oder einfach den Kalender-Link. | DeepL: "Ansprache" (Anrede) falsch |
| `rokovi.tok.answer` | Address from the end of the sign-in | Anrede ab dem Ende des Anmeldebereichs | Adresse vom Ende der Anmeldung | DeepL: "Anrede" falsch |
| `rokovi.disconnect.q` | Disconnect? | Abmelden? | Trennen? | "Abmelden" = Logout |
| `rokovi.retry` | Try again | Versuch’s noch mal | Nochmal versuchen | einheitlich für "Try again" |
| `nav.home` | Home | Startseite | Start | "Startseite" zu lang für die untere Navigation |
| `video.replay` | Replay | Nochmal abspielen | Nochmal ansehen | "abspielen" kollidiert mit video.play |

Not in DeepL (written by hand): `year.name`, `year.ordinal`, `year.subjects`, `lang.beta`.
