# Italian cross-check: Claude draft vs DeepL

Script: `node scripts/i18n-crosscheck.mjs <deepl-it.json> it [--only-diff] [--from N --count M]` lists
en / hr / claude / deepl per key. DeepL file: `docs/i18n/deepl-it.json` in the sokrat archive repo.
Every pair that differs was read and judged against en and hr and the UI context.

## Counts

| | Keys |
| --- | --- |
| Keys in `js/i18n.js` | 943 |
| No DeepL entry (`year.*`, `lang.beta`) | 4 |
| Identical text in both | 430 |
| Different wording | 509 |
| of which same meaning (Claude kept, style only) | 429 |
| of which meaning differs or one side is wrong (table below) | 80 |
| Italian text changed in `js/i18n.js` | 10 |

Almost every meaning disagreement was DeepL being wrong (wrong sense of the word, wrong referent, a question
instead of a statement, an imperative instead of a label), so Claude's text stayed. Claude's own errors found
by the comparison: auth.q.consent (plural imperative, not tu), map.wrong ("Non è giusto" means "that is
unfair"), about.title ("Chi è" is for people). Other changes: the "round" glossary term, skola.unitMeta
("Inizia" from DeepL instead of "Via"), rokovi.tok.chrome (Italian DevTools menu names added).

## Glossary change

"round" (Škola practice round, hr "runda") is now **round**, not "giro": skola.exit, skola.again, skola.week.*.
"giro" also means lap/tour and is not how Italian practice apps name a set of exercises.

## Disagreements

Rows marked **changed** were edited; all others kept Claude's text. Wording that differs only in style
is not listed.

| Key | en | Claude (before) | DeepL | Final | Reason |
| --- | --- | --- | --- | --- | --- |
| `admin.subject` | Subject | Materia | Argomento | Materia | Subject = school subject; 'Argomento' means topic |
| `admin.moveUp` | Move up | Sposta su | Torna su | Sposta su | DeepL 'Torna su' = go back up, not reorder |
| `admin.moveDown` | Move down | Sposta giù | Scorri verso il basso | Sposta giù | DeepL 'Scorri' = scroll, not reorder |
| `admin.discard` | Discard | Scarta | Ignora | Scarta | 'Ignora' = ignore; the action throws the draft away |
| `admin.discardTitle` | Discard changes? | Scartare le modifiche? | Vuoi annullare le modifiche? | Scartare le modifiche? | 'annullare' blurs discard vs undo; Claude matches the button |
| `admin.addFill` | Add fill-in-the-blank | Aggiungi completamento | Aggiungi gli spazi da riempire | Aggiungi completamento | DeepL names the blanks, not the exercise type; Claude matches the mode name |
| `admin.insertBlankHint` | Select a word — it becomes the blank and the answer. | Seleziona una parola: diventa lo spazio vuoto e la risposta. | Scegli una parola: diventerà sia la domanda che la risposta. | Seleziona una parola: diventa lo spazio vuoto e la risposta. | DeepL says the word becomes the 'question', en says blank and answer |
| `admin.fillBlankErr` | The sentence needs a blank — select a word and press the button. | La frase ha bisogno di uno spazio vuoto: seleziona una parola e premi il pulsante. | Nella frase manca qualcosa: scegli una parola e premi il pulsante. | La frase ha bisogno di uno spazio vuoto: seleziona una parola e premi il pulsante. | DeepL 'manca qualcosa' loses the instruction to select a word |
| `admin.openStudio` | Studio editor | Editor Studio | Redattore dello studio | Editor Studio | 'Redattore dello studio' = wrong; Studio is the product name of the editor |
| `fc.know` | Know | Lo so | Sappi | Lo so | DeepL 'Sappi' is an imperative (know!); button means 'I know it' |
| `fc.tapForAnswer` | Tap for answer | Tocca per la risposta | Tocca per rispondere | Tocca per la risposta | 'Tocca per rispondere' = tap to answer; en = reveal the answer |
| `fill.empty` | No fill-in questions yet. | Ancora nessun esercizio da completare. | Non ci sono ancora domande a risposta aperta. | Ancora nessun esercizio da completare. | 'risposta aperta' = open-answer questions, not fill-in-the-blank |
| `quiz.res.ok.t` | Need more study | Serve ancora un po' di studio | Hai bisogno di studiare di più? | Serve ancora un po' di studio | en is a statement, DeepL turned it into a question |
| `video.replay` | Replay | Rivedi | Riproduci | Rivedi | DeepL 'Riproduci' = Play, which is already video.play |
| `video.check` | Check yourself | Mettiti alla prova | Verifica tu stesso | Mettiti alla prova | Masculine 'tu stesso' excludes female users; Claude is neutral |
| `map.title` | Blind Map | Mappa muta | Mappa cieca | Mappa muta | 'Mappa muta' is the Italian geography term; 'cieca' / 'per non vedenti' is wrong |
| `map.heading` | Interactive Blind Map | Mappa muta interattiva | Mappa interattiva per non vedenti | Mappa muta interattiva | DeepL 'per non vedenti' = for blind people |
| `map.clear` | Clear | Cancella | Chiaro | Cancella | DeepL 'Chiaro' = light/clear colour, not the Clear button |
| `map.correct` | Correct! That's {name}! | Giusto! È {name}! | Giusto! Sei proprio tu, {name}! | Giusto! È {name}! | DeepL 'Sei proprio tu, {name}!' = You are {name}! |
| `map.wrong` **changed** | That's not right. {name} is elsewhere. ({n}px off) | Non è giusto. {name} è altrove. (fuori di {n}px) | Non va bene. {name} è da un’altra parte. (Spostato di {n} px) | Sbagliato. {name} è altrove. (a {n}px di distanza) | Claude 'Non è giusto' = 'that is unfair'; fixed to 'Sbagliato' |
| `hero.title.b` | Learn it  | Impara in  | Scopri di più  | Impara in  | DeepL 'Scopri di più' = learn more; en continues with 'four ways' |
| `materials.new` | New | Nuovo | Novità | Nuovo | DeepL 'Novità' = news, not the New button |
| `materials.move` | Move to… | Sposta in… | Vai a… | Sposta in… | DeepL 'Vai a' = go to, not move |
| `materials.moveHere` | Here now | Già qui | Ecco qui | Già qui | DeepL 'Ecco qui' = here you go; en says the item is already here |
| `materials.learn` | Study | Studia | Studio | Studia | DeepL 'Studio' = noun (office/study); button is the verb 'Study' |
| `studio.newScript` | New script | Nuovo script | Nuovo copione | Nuovo script | 'copione' = theatre script; Studio scripts are study materials |
| `studio.wizardSoon` | The new script wizard is coming soon. | La procedura guidata per i nuovi script arriverà presto. | La nuova procedura guidata per la scrittura arriverà presto. | La procedura guidata per i nuovi script arriverà presto. | DeepL 'procedura guidata per la scrittura' loses 'script' |
| `studio.delCatMsg` | Section “{name}” and everything in it (cards, quiz, fill, learn) will be removed from the draft. You can bring it back with “Discard”. | La sezione “{name}” e tutto ciò che contiene (schede, quiz, completamenti, studio) verranno rimossi dalla bozza. Puoi recuperarla con “Scarta”. | La sezione “{name}” e tutto ciò che contiene (schede, quiz, riempimento, apprendimento) verrà rimossa dalla bozza. Puoi ripristinarla con “Elimina”. | La sezione “{name}” e tutto ciò che contiene (schede, quiz, completamenti, studio) verranno rimossi dalla bozza. Puoi recuperarla con “Scarta”. | DeepL says restore with 'Elimina'; the button is 'Scarta' (admin.discard) |
| `materials.delMsg` | You can restore it right after. | Potrai ripristinarlo subito dopo. | Puoi ripristinarla subito dopo. | Potrai ripristinarlo subito dopo. | DeepL 'ripristinarla' wrong gender (item is masculine) |
| `studio.colorsHint` | Click the square beside a section title to set its colour. Cards, quiz, fill and learn inherit it. | Clicca sul quadratino accanto al titolo di una sezione per scegliere il colore. Schede, quiz, completamenti e studio lo ereditano. | Clicca sul quadratino accanto al titolo di una sezione per impostarne il colore. Le schede, i quiz, gli esercizi a completamento e le schede didattiche lo riprendono automaticamente. | Clicca sul quadratino accanto al titolo di una sezione per scegliere il colore. Schede, quiz, completamenti e studio lo ereditano. | DeepL 'schede didattiche' invents a term for Learn |
| `studio.howEditHint` | Click Edit above to change titles, text and colours. Drag the handle to reorder blocks and sections. | Clicca su Modifica qui sopra per cambiare titoli, testo e colori. Trascina la maniglia per riordinare blocchi e sezioni. | Clicca su "Modifica" qui sopra per cambiare titoli, testo e colori. Trascina il cursore per riorganizzare blocchi e sezioni. | Clicca su Modifica qui sopra per cambiare titoli, testo e colori. Trascina la maniglia per riordinare blocchi e sezioni. | DeepL 'il cursore' for the drag handle is wrong |
| `studio.fill` | Fill | Completa | Compila | Completa | 'Compila' = fill in a form; mode name is 'Completa' (nav.fill) |
| `cat.make.d` | Not on the list? Write it yourself. | Non è nell'elenco? Scrivila tu. | Non c'è nella lista? Scrivilo tu stesso. | Non è nell'elenco? Scrivila tu. | DeepL 'Scrivilo tu stesso' wrong referent (subject is feminine) and masculine |
| `cat.search` | Search subjects | Cerca materie | Cerca argomenti | Cerca materie | 'argomenti' = topics; en says subjects (materie) |
| `cat.sub` | Complete subjects, already written — open one and study in seconds. | Materie complete, già scritte: aprine una e studia in pochi secondi. | Argomenti già pronti: aprine uno e inizia a studiare in pochi secondi. | Materie complete, già scritte: aprine una e studia in pochi secondi. | 'Argomenti' = topics, see above |
| `own.shelf` | For example, a shelf that has nothing to do with any faculty: | Per esempio, uno scaffale che non c'entra niente con nessuna facoltà: | Ad esempio, una sezione che non ha nulla a che vedere con nessuna facoltà: | Per esempio, uno scaffale che non c'entra niente con nessuna facoltà: | DeepL 'sezione' loses the shelf metaphor used in mcp.sub / studio.aiHint |
| `door.make.m` | Editor · private to you | Editor · privato, solo tuo | Redattore · solo per te | Editor · privato, solo tuo | DeepL 'Redattore' = newspaper editor |
| `own.s1.t` | Write it down | Scrivilo | Prendi nota | Scrivilo | DeepL 'Prendi nota' = take a note, not write down the material |
| `unit.subject.1` | subject | materia | argomento | materia | 'argomento' = topic |
| `browse.empty.subjects` | No subjects yet. | Ancora nessuna materia. | Non ci sono ancora argomenti. | Ancora nessuna materia. | 'argomenti' = topics |
| `toast.loadError` | Could not load this subject. Please try again. | Impossibile caricare questa materia. Riprova. | Impossibile caricare questo argomento. Riprova. | Impossibile caricare questa materia. Riprova. | 'argomento' = topic |
| `topbar.subject` | Subject | Materia | Argomento | Materia | 'Argomento' = topic |
| `mail.subject` | Subject | Oggetto | Argomento | Oggetto | 'Argomento' = topic; for an email it is 'Oggetto' |
| `mail.segFmtu` | FMTU (opted in) | FMTU (iscritti) | FMTU (opzionale) | FMTU (iscritti) | DeepL '(opzionale)' loses 'opted in' |
| `skola.grades.other` | {n} grades | {n} classi | {n} voti | {n} classi | DeepL 'voti' = marks, not school grades |
| `skola.gradeN` | Grade {n} | Classe {n} | Voto {n} | Classe {n} | DeepL 'Voto' = mark, not grade (classe) |
| `skola.grades.one` | {n} grade | {n} classe | {n}a classe | {n} classe | DeepL '{n}a classe' is a wrong ordinal form for '1 grade' |
| `skola.exit` **changed** | Leave this round | Esci da questo giro | Lascia perdere questa volta | Esci da questo round | DeepL 'Lascia perdere questa volta' = forget it for now; fixed to 'round' as in hr 'runda' |
| `skola.again` **changed** | New round | Nuovo giro | Nuovo ciclo | Nuovo round | Aligned with skola.exit / skola.week ('round' replaces 'giro') |
| `skola.week.one` **changed** | This week: {n} round | Questa settimana: {n} giro | Questa settimana: round {n} | Questa settimana: {n} round | Aligned with skola.exit ('round' replaces 'giro') |
| `skola.week.few` **changed** | This week: {n} rounds | Questa settimana: {n} giri | Questa settimana: {n} round | Questa settimana: {n} round | Aligned with skola.exit ('round' replaces 'giro') |
| `skola.week.other` **changed** | This week: {n} rounds | Questa settimana: {n} giri | Questa settimana: {n} round | Questa settimana: {n} round | Aligned with skola.exit ('round' replaces 'giro') |
| `skola.unitMeta` **changed** | {n} tasks · about {n} minutes · Start | {n} esercizi · circa {n} minuti · Via | {n} attività · circa {n} minuti · Inizia | {n} esercizi · circa {n} minuti · Inizia | 'Via' can read as 'street' in a meta line; DeepL 'Inizia' is clearer |
| `skola.howMany` | How many tasks: | Quanti esercizi: | Quante attività: | Quanti esercizi: | DeepL 'attività' = activities; tasks are exercises |
| `skola.taskOf` | Task {n} of {total} | Esercizio {n} di {total} | Compito {n} di {total} | Esercizio {n} di {total} | DeepL 'Compito' = homework assignment, not one exercise |
| `skola.fixSub` | Old tasks in new clothes | Vecchi esercizi con un vestito nuovo | Vecchie attività in una veste nuova | Vecchi esercizi con un vestito nuovo | DeepL 'attività' as above |
| `igra.new` | not played yet | non ancora giocato | non è ancora stato riprodotto | non ancora giocato | DeepL 'riprodotto' = played back (media), not game played |
| `igra.again` | Play again | Gioca ancora | Riproduci di nuovo | Gioca ancora | DeepL 'Riproduci' = play media |
| `igra.reachedGoal` | You made it to {ime}! | Ce l'hai fatta: sei arrivato a {ime}! | Ce l'hai fatta, {ime}! | Ce l'hai fatta: sei arrivato a {ime}! | DeepL 'Ce l'hai fatta, {ime}!' addresses the user as {ime} |
| `igra.reached` | You reached {ime} | Sei arrivato a {ime} | Sei arrivato su {ime} | Sei arrivato a {ime} | DeepL 'su {ime}' wrong preposition |
| `profile.aiRevokeTitle` | Disconnect this app? | Scollegare questa app? | Vuoi disattivare questa app? | Scollegare questa app? | 'disattivare' = deactivate; en/hr = disconnect |
| `profile.aiRevoked` | Disconnected. | Scollegata. | Non connesso. | Scollegata. | 'Non connesso' = not connected, en says Disconnected (done) |
| `profile.aiRevokeErr` | Not disconnected — please try again. | Non scollegata: riprova. | Connessione interrotta — riprova. | Non scollegata: riprova. | DeepL 'Connessione interrotta' says the connection broke |
| `profile.mailOn` | On | Attivi | Su | Attivi | DeepL 'Su' = up/on top; toggle label |
| `auth.q.consent` **changed** | Email me about new subjects and features. | Scrivetemi per email delle nuove materie e funzioni. | Mandami un’e-mail per segnalarmi nuove materie e funzionalità. | Inviami email sulle nuove materie e funzioni. | Claude 'Scrivetemi' used a plural/formal imperative; fixed to tu |
| `oauth.scope` | It will be able to see your own study materials. It never sees other people's materials. | Potrà vedere i tuoi materiali di studio. Non vede mai i materiali di altre persone. | Potrai vedere i tuoi materiali di studio. Non vedrai mai quelli degli altri. | Potrà vedere i tuoi materiali di studio. Non vede mai i materiali di altre persone. | DeepL addresses the user ('Potrai vedere'); en talks about the app |
| `oauth.done` | Connected — returning to your AI app… | Collegata: torno alla tua app di IA… | Connesso — torni alla tua app con IA… | Collegata: torno alla tua app di IA… | DeepL 'torni' (you return); en = the app returns |
| `oauth.denied` | Not connected — returning to your AI app… | Non collegata: torno alla tua app di IA… | Non connesso — stai per tornare alla tua app AI… | Non collegata: torno alla tua app di IA… | DeepL 'stai per tornare' (you); en = the page returns |
| `learn.openImage` | Open image: {alt} | Apri immagine: {alt} | Immagine aperta: {alt} | Apri immagine: {alt} | DeepL 'Immagine aperta' = the image is open; en is an action |
| `rokovi.sitting` | Your slot: {line} | Il tuo turno: {line} | Il tuo spazio: {line} | Il tuo turno: {line} | DeepL 'spazio' = space; it is the student's exam slot |
| `rokovi.course.hasSet` | Set on Sokrat Study | Set su Sokrat Study | Ambientato su Sokrat Study | Set su Sokrat Study | DeepL 'Ambientato' = (film) set in |
| `rokovi.course.noSet` | No set yet | Ancora nessun set | Non è ancora stato definito | Ancora nessun set | DeepL 'non è stato definito' loses 'set' |
| `rokovi.tok.safari` | does not show that address anywhere. Use Firefox or Chrome, or just the calendar link. | non mostra quell'indirizzo da nessuna parte. Usa Firefox o Chrome, oppure solo il link del calendario. | Non mostrare quel messaggio da nessuna parte. Usa Firefox o Chrome, oppure semplicemente il link al calendario. | non mostra quell'indirizzo da nessuna parte. Usa Firefox o Chrome, oppure solo il link del calendario. | DeepL 'Non mostrare' is an imperative (do not show) |
| `rokovi.tok.answer` | Address from the end of the sign-in | Indirizzo alla fine dell'accesso | Messaggio che appare al termine della procedura di accesso | Indirizzo alla fine dell'accesso | DeepL 'Messaggio' is not the address |
| `rokovi.tok.chrome` **changed** | before you click, open the developer tools (F12), the Network tab, and switch on Preserve log. After the sign-in click the launch.php row and copy the Location value. | prima di cliccare apri gli strumenti per sviluppatori (F12), la scheda Network, e attiva Preserve log. Dopo l'accesso clicca sulla riga launch.php e copia il valore di Location. | Prima di cliccare, apri gli strumenti di sviluppo (F12), vai alla scheda Rete e attiva l’opzione “Conserva log”. Dopo aver effettuato l’accesso, clicca sulla riga launch.php e copia il valore di “Location”. | prima di cliccare apri gli strumenti per sviluppatori (F12), la scheda Rete (Network), e attiva Conserva log (Preserve log). Dopo l'accesso clicca sulla riga launch.php e copia il valore di Location. | Menu names shown translated in Italian DevTools; added original in brackets |
| `rokovi.syncSoon` | Refreshing is possible once every 10 minutes. | L'aggiornamento è possibile una volta ogni 10 minuti. | È possibile aggiornare la pagina una volta ogni 10 minuti. | L'aggiornamento è possibile una volta ogni 10 minuti. | DeepL 'aggiornare la pagina' = reload the page |
| `toast.comingSoon` | Second Midterm is coming soon. | Il secondo parziale arriverà presto. | Il secondo esame di metà semestre è alle porte. | Il secondo parziale arriverà presto. | DeepL 'alle porte' is wrong ('midterm' = parziale) |
| `msg.progressReset` | Progress reset! | Progressi azzerati! | Azzeramento dei progressi! | Progressi azzerati! | DeepL 'Azzeramento dei progressi!' is a noun, not a result message |
| `msg.analyticsReset` | Analytics reset! | Statistiche azzerate! | Analisi azzerate! | Statistiche azzerate! | DeepL 'Analisi' = analyses; analytics = statistics |
| `about.title` **changed** | About Sokrat Study | Chi è Sokrat Study | Informazioni su Sokrat Study | Informazioni su Sokrat Study | 'Chi è' is for people; changed to 'Informazioni su' |
