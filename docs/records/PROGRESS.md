# Progress Log

Dnevnik rada. Najnoviji unos na vrhu. Svaka sesija: što je napravljeno, što je
testirano, što slijedi.

---

## 2026-12-04 (OPUS) — korisnička prijava (jezik gradiva) + stanje prije nastavka PFRI-ja

- **Korisnička prijava:** studentica FMTU-a nije znala da je „Hospitality Management" engleski blizanac njezina
  hrvatskog programa. Dijagnoza i cigla: `BACKLOG.md` (vrh, 04.12.) — **odgovor joj je obećao oznaku jezika**.
- **Mail je poslan sa `sokrat@sokratstudy.com` kroz Resend SMTP** (`smtp.resend.com:587`, korisnik doslovno `resend`,
  lozinka = API ključ iz `.env`), s `In-Reply-To`/`References` pa se niže u istu nit. Zašto ne drugim putem:
  Gmail MCP nema polje `from`; Gmail alias nije postavljen; Porkbun `fwd1` samo **prima**; `send-notification` je
  **masovna obavijest s filtrom privole** (ne odgovara jednoj adresi). Resend račun je prijavljen **preko GitHuba**.
- **`main` se pomaknuo bez ove grane:** PR #13 (03.12., cloud-sesija) — treći fakultet `pomfri`, ADR-044; produkcija
  izmjerena: token `20261203180524`, `/predmet/maritime-agencies-pomfri.html` 200, sitemap 71.
- ⚠️ **Ova grana i `main` su NEZAVISNO dodale 60. predmet** (`civil-obligations-pfri` ↔ `maritime-agencies-pomfri`).
  **Spajanje `origin/main` izvedeno istog dana:** 15 sukoba — 10 samo `?v=` tokeni (uzet `main`, pa `npm run bump`);
  `index.html` uzet s `main`-a uz fallback **61**; preflight = unija (`check:kviz` s grane + `build:seo --check` s
  `main`-a, isto u tablici `CLAUDE.md`); `CLAUDE_BUDGET` 33 250 → 33 450 (redak `check:kviz`); unos 27.11. o
  civil-obligations preseljen u `PROGRESS-2026-11.md` (`main` je studeni već rotirao). SEO regeneriran (+1 predmet).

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
