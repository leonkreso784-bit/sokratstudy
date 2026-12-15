# AGENTI — kako se cigla radi kroz agente

> **Zašto (Leon, 2026-12-15):** *„trebao bi radit sa agentima, radiš jako rapidno sam"* — kad orkestrator sam
> izvodi pet cigli u nizu, Leon gubi pregled. Agenti dijele posao na vidljive korake, a svaki korak vraća
> izmjereni ishod. Uz to vrijedi štednja: najviše 2–3 agenta usporedo, Sonnet za sve osim orkestratora.
> Definicije agenata: `.claude/agents/` (u repou, da prežive novi klon).

## Uloge

| tko | model | smije | posao |
|---|---|---|---|
| **orkestrator** (glavna sesija) | Opus | sve osim pusha na `main` bez OK-a | reže fazu na cigle, piše zadatke, **SQL/RPC/RLS i odluke**, provjerava ishode, commita, javlja Leonu |
| `istrazivac` | Sonnet | samo čita | kontekst iz više datoteka → zaključak s `datoteka:redak` |
| `graditelj` | Sonnet | piše kod na zadanoj grani | jedna cigla: sučelje, JS, CSS, i18n, docs |
| `tester` | Sonnet | piše i vrti testove; baza samo staging | ciljani test + **obrnuta provjera** |
| `recenzent` | Sonnet | samo čita | diff protiv `CLAUDE.md` i stvarnih bugova |

## Tok jedne cigle

1. **Orkestrator** napiše zadatak (predložak dolje) i kaže Leonu jednim retkom koju ciglu pokreće.
2. `istrazivac` — samo ako kontekst nije poznat (preskače se kad je cigla mala).
3. `graditelj` izvede ciglu u **worktreeju grane** (`git worktree add …`), vrti preflight i ciljane specove.
4. `tester` napiše/proširi test i napravi obrnutu provjeru. Smije ići **usporedo** s graditeljem kad je
   kriterij jasan unaprijed (test se piše protiv kriterija, ne protiv koda).
5. `recenzent` pregleda diff. Važni nalazi → natrag graditelju (isti agent, nastavak), pa ponovno recenzent.
6. **Orkestrator** sam provjeri ishod (preflight + specovi, snimka ekrana gdje se nešto vidi), commita na granu,
   pusha granu (preview) i javi Leonu: što je gotovo, što je izmjereno, što slijedi.

Kraj FAZE (ne cigle) = zastanak za Leonov OK (CLAUDE.md pravilo #5). Merge na `main` i svaki upis u
produkciju = **izričit OK**, uvijek, bez obzira na to što je agent javio.

## Predložak zadatka

Agent ne vidi razgovor. Zadatak zato mora stajati sam:

```
Cigla: <faza/broj — ime>
Radni direktorij: <apsolutna putanja worktreeja>   Grana: <ime>   Baza diffa: <grana/commit>
Gotovo kad korisnik može: <jedna rečenica, ponašanje, ne „test je zelen">
Datoteke: <koje se diraju; što se NE dira>
Već odlučeno: <Leonove odluke i ADR-ovi koji vrijede za ciglu>
Ne radi: <SQL/RPC, push, produkcija, druge cigle>
Provjera: npm run preflight + <specovi>  ·  vrati: izmjene, naredba → ishod, otvorena pitanja
```

## Pravila za orkestratora

- **Zaključak agenta nije dokaz.** Prije commita orkestrator sam vrti preflight i ciljane specove i čita ispis
  (izlazni kod, `skipped`) — agenti znaju javiti uvjerljiv krivi ishod.
- Sigurnosni kod (SQL, RPC, RLS, Edge Functions, brane koje pišu u bazu) ne delegira se graditelju.
- Najviše 2–3 agenta odjednom; ne pokreći agenta za posao od par naredbi.
- Agent koji je radio ciglu nastavlja se porukom (SendMessage), ne novim agentom — zadržava kontekst.

## Naredba

`/cigla <opis>` (`.claude/commands/cigla.md`) pokreće ovaj tok za jednu ciglu.
