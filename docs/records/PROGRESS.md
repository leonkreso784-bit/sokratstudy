# Progress Log

Dnevnik rada. Najnoviji unos na vrhu. Svaka sesija: što je napravljeno, što je
testirano, što slijedi.

---

## 2026-12-03 (OPUS, grana `claude/magical-davinci-ydwcgh`) — Pomorske agencije: treći fakultet u katalogu

**Povod (Leon):** skripta `Agencije_1.kol2.kol` (Word), *„s pomorskog u Rijeci, nautičar — pretraži s koje je godine i
predmeta i ubaci po normama u Sokrat"*.

**Identifikacija.** Dokument je *„Odgovori na ispitna pitanja iz Pomorskih agencija"* (I. kolokvij 45 · II. kolokvij 51
pitanje). Pretraga službenih dokumenata Pomorskog fakulteta: kolegij **Pomorske agencije** je **izborni** na
prijediplomskom studiju **Nautike i tehnologije pomorskog prometa**, u popisu nositelja 2026./27. u **V. (zimskom)
semestru** → 3. godina, sem. 1. (Popis 2024./25. ga je imao među izbornima VI. semestra — zapisano kao rub u ADR-044.)
Stranice fakulteta (`pfri.uniri.hr`) nisu bile dohvatljive iz ove okoline (mrežna politika), pa je izvor pretraga.

**Izgrađeno.** `data/maritime-agencies-pomfri/{midterm-1,midterm-2,final}.js` + JSON export, unos u katalog (novi
fakultet `pomfri` + program `nautical-studies-hr`), statični broj na naslovnici 59 → 60, `build:seo` + sitemap, bump.
Model 50 + 50 kao PFRI: 6 cjelina za K1, 7 za K2, `examPractice` s usporedbama i „brojkama napamet".

**Što je mjerenje uhvatilo:** prva verzija je u **33 od 105** pitanja imala najdulji odgovor kao točan (BUG-054) —
distraktori izjednačeni, provjera u generatoru sad pada na isti uzorak. Dopuna `674.` završavala točkom (ADR-042) →
`674`.

**Brane:** `validate:content` 0/0 · `validate:schema` · `export:json --check` · `verify` · `build:seo --check` ·
`check:seo` (71 stranica) · `bump:check` · `test:unit` · ostatak preflighta zelen. ⚠️ Lokalno **nije** prošlo:
`check:node` (okolina ima Node 22, projekt traži 24) i `check:names` (popis `.imena-zabrana.txt` je izvan gita) —
oboje okolina, ne izmjena; CI na grani vrti oboje.

**Ostaje:** Opus činjenična recenzija (letvica ADR-042) · `migrate-content.js` u bazu nakon OK-a · deploy = Leonova riječ.
