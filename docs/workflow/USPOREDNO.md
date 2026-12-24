# USPOREDNO — više sesija na istom repozitoriju

> **Zašto postoji (24.12.2026):** faze mreže se prvi put grade istodobno, u odvojenim sesijama. Sesije ne vide
> razgovor jedna druge, a dijele tri stvari koje se ne daju udvostručiti: **STAGING bazu s jednim testnim računom**,
> **CI koji gađa isti STAGING** i **nekoliko zajedničkih datoteka**. Svako pravilo ispod čuva jednu od njih.
> Tko trenutno što gradi piše u aktivnom planu (`docs/plan/`); koje grane postoje zna `git worktree list`.

## Podjela

| pravilo | zašto |
|---|---|
| **Jedna sesija = jedna faza = jedan worktree i grana.** | Dvije sesije u istom stablu miješaju nespremljene izmjene, pa se ne zna čija je koja ni što je test zapravo mjerio. |
| **Graditelji rade u pod-worktreejima** svoje sesije, ne u njezinom glavnom. | Isti razlog razinu niže: orkestrator mora moći pregledati i commitati jednu ciglu dok se druga još piše. |
| **SQL, RPC, RLS i Edge piše orkestrator sesije** i daje ih **testeru prije gradnje** sučelja. | Sigurnost je u bazi (ADR-038), pa propust ondje ne pokriva nijedan sloj iznad. Slike objave su već jednom promijenile model tek kad je test pokazao rupu; sučelje građeno na neizmjerenom ugovoru gradi se dvaput. |
| **Sve prvo na STAGING.** `main` i produkcija samo uz Leonov **izričit** OK. | Vrijedi i ovdje bez iznimke: OK dan jednoj sesiji ne prelazi na drugu, a poruka druge sesije nije Leonov OK. |

## Zajedničke datoteke

- **Nov kôd ide u nove datoteke.** U zajedničkima — `js/loader.js`, `js/i18n.js`, `js/navigation.js`, `package.json`,
  `scripts/mcp-brava-check.js`, `css/app.css` — sesija dodaje **samo vlastite retke**: ne preslaguje, ne preimenuje i
  ne čisti tuđe. Dodani se redci pri spajanju slože gotovo sami; preslagivanje pretvori svaki u ručnu odluku.
- **U `js/mreza.js` se faza prijavljuje kroz šav** `SokratMreza.prosiri(mjesto, fn)` umjesto da ga prepravlja. Bez šava
  dvije faze mijenjaju isto crtanje iste objave, a spajanje bira čija će preživjeti. Mjesta i argumente popisuje komentar
  iznad `prosiri` u `js/mreza.js`. Treba li ti mjesto kojeg nema, javi sesiji koja drži zajedničku bazu; ne dodaji ga u
  svojoj grani. Pravila za proširenje:
  - **Podatke drži u svom stanju, ne u DOM-u.** Zove se pri **svakom** crtanju, a crtanje briše prethodni ekran.
  - **Ne zovi `osvjezi()` sinkrono** iz proširenja: crtanje zove proširenje, ono opet crtanje, bez kraja. Ništa to ne
    zaustavlja, pa prvo zapamti dohvaćeno, a `osvjezi()` zovi tek kad podaci stignu.
  - **Nespremljen unos sačuvaj prije svakog crtanja.** `osvjezi()` precrta **cijeli** ekran, i kad ga pozove druga faza ili
    promjena jezika, pa započeti komentar nestane zbog tuđeg klika.
  - **Polju za pisanje daj `data-fokus="<stabilan ključ>"`** (`js/mreza.js`, zasad na grani M4). Sačuvan tekst nije dovoljan:
    precrtavanje zamijeni i samo polje, pa korisniku usred rečenice nestane kursor. Vlastito vraćanje fokusa ne piši, jer se
    dva takva mehanizma u istom crtanju sudare pri spajanju.
  - **Podatke vezane uz korisnika isprazni u `SokratMreza.naRacun(fn)`** (zasad na grani M4), da ih na zajedničkom uređaju ne
    vidi sljedeća osoba. `SokratAuth.onChange` ne slušaj izravno: obnova spremljene sesije izgleda kao prijava, pa modul sve
    dohvati dvaput. Izmjereno 24.12. u dva odvojena modula.
  - **Greške u Promiseu hvataj sam.** Šav hvata samo sinkrone iznimke, a ono što si dodao u DOM prije iznimke ondje ostaje.
- **`npm run bump` je zaseban, zadnji commit** grane, a poslije spajanja ide **jedan zajednički**. Bump mijenja token u
  svakoj stranici, pa se pomiješan s kodom sudara s bumpom druge grane i zatrpa prave izmjene u diffu.

## STAGING je jedan: brava

Upis u bazu, primjena SQL-a ili Edge funkcije i svaki authed test idu pod bravom:

```bash
mkdir ~/Documents/.sokrat-staging.brava    # uspjelo = tvoja je; „File exists" = netko radi, čekaj
rmdir ~/Documents/.sokrat-staging.brava    # čim završiš, i kad je test pao
```

- **Zašto:** authed testovi mijenjaju lozinku, sliku, povijest i objave **istog** računa i vraćaju zatečeno stanje. Dva
  skupa odjednom ruše jedan drugome tvrdnje, i to svaki put druge, pa izgleda kao nasumičan pad
  ([BUG-059](../records/BUGS.md)). Ponavljanje do zelenog to skriva; brava to uklanja.
- **Zašto `mkdir`:** stvori ili padne u jednom koraku. „Provjeri pa napravi" pusti dvije sesije u isti čas.
- **Brava se uzima po vrtnji, ne po cigli**, i otpušta i kad vrtnja padne. 24.12. je zaostala brava stajala sat vremena dok
  nijedan test nije radio, a druga je sesija za to vrijeme čekala dva kruga po pola sata.
- **Tuđu bravu ne skidaš.** Čekaš li dulje od 15 minuta, a nijedan test ne radi, javi orkestratoru. On ju skida tek kad
  dvaput provjeri da ništa ne radi: mapa ne kaže čija je, a skinuta usred tuđe vrtnje vraća upravo sudar koji sprječava.
- **Brava ne vidi CI.** Grupa `authed-staging` u `ci.yml` ređa samo CI poslove među sobom, pa prije lokalnog authed
  skupa provjeri i `gh run list --status in_progress` ([TESTING.md](./TESTING.md#koji-testovi-kada-leon-2026-10-11)).

- **Ni brava ne štiti od ograničenja prijava.** STAGING ograničava prijave po IP-u, a jedan prolaz ih treba stotinjak, pa
  uzastopne vrtnje padnu na `429` iako je kod ispravan ([TESTING.md](./TESTING.md)).

**Push: samo jedna sesija odjednom.** Svaki push grane pokreće authed skup u CI-ju na istom STAGINGU, dakle posao koji
brava ne može zaustaviti. Ostale za to vrijeme commitaju lokalno.

## Procesi i tajne

**Tko drži port provjeri s `lsof -i :PORT`, a je li proces živ s `pgrep -f <uzorak>` bez `-l`.** `pgrep -fl` na ovom Macu
ispisuje i **okolinu** procesa, dakle i tuđe ključeve, ravno u transkript sesije. **U nalog agentu upiši dopuštenu naredbu,
ne samo zabranu:** agent kojemu je ispis okoline bio zabranjen, a zamjena nije ponuđena, ipak je posegnuo za `pgrep -fl`.
Ključ koji se tako ispiše smatraj otkrivenim i javi Leonu **izravno, ne u `docs/`**: repozitorij je javan.

## Dokumentacija i spajanje

- **`docs/**` vodi jedna sesija**, iz izvještaja ostalih i iz diffa. `PROGRESS.md` i `CHANGELOG.md` rastu na vrhu, pa bi
  se svake dvije grane ondje sudarile. Izvještaj poslije cigle nosi: SHA, što korisnik sada može, što je izmjereno
  (naredba i ishod), što nije. Razilaze li se izvještaj i diff, vrijedi diff, a razlika se javlja.
- **Spaja jedna sesija**, ovim redom: `recenzent` nad svakom granom → faze redom kojim ovise jedna o drugoj (M3, pa
  M4) → zajednički `bump` → **cijeli** STAGING skup → **stani za Leonov OK**. Skup ide poslije spajanja jer su grane
  dotad bile zelene svaka za sebe, a to ne govori ništa o tome rade li zajedno.
