---
description: Izvedi JEDNU ciglu kroz agente (istrazivac → graditelj + tester → recenzent), po docs/workflow/AGENTI.md
argument-hint: <faza/broj i što korisnik nakon cigle može>
---
Izvedi ciglu: $ARGUMENTS

Pravila toka su u `docs/workflow/AGENTI.md` — pročitaj ga prije prvog agenta. Ukratko:

1. Javi Leonu jednim retkom koju ciglu pokrećeš i na kojoj grani/worktreeju.
2. Napiši zadatak po predlošku iz AGENTI.md (agent ne vidi razgovor). Ako cigla traži SQL/RPC/RLS, taj dio
   napiši SAM, prije graditelja.
3. Pokreni `istrazivac` samo ako kontekst nije poznat; zatim `graditelj` i `tester` (usporedo kad je kriterij
   jasan), pa `recenzent` nad diffom. Važne nalaze vrati istom graditelju (SendMessage), pa ponovno recenzent.
4. Sam provjeri: `npm run preflight` (izlazni kod) + ciljani specovi (prebroji `skipped`); gdje se nešto vidi,
   snimka ekrana na 393 px.
5. Commit na granu, push grane (preview). NIKAD push na `main` ni upis u produkciju bez Leonovog izričitog OK-a.
6. Javi: što korisnik sada može, što je izmjereno (naredba → ishod), nalazi recenzenta i što je s njima, sljedeća cigla.
