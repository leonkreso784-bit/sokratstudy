# PILOT MREŽE — 1. godina FMTU-a, 3 tjedna

> Kako se pilot vodi, dan po dan. Zašto baš ta skupina i koji su ciljevi: [MREZA.md](../plan/MREZA.md) §2 (M8) i §6.
> Raspored, poruke i pravilo odluke potvrdio je Leon. Imena pozvanih se ovdje ne pišu: repozitorij je javan.

## 1 · Zašto baš ti datumi

[Kalendar fakulteta za 2026./27.](https://fthm.uniri.hr/wp-content/uploads/2026/04/Kalendar-nastave-26_27.pdf): zadnji tjedan nastave i
2. kolokvij 18.–23.1. · **1. ispitni rok 25.1.–6.2.** · 2. rok od 8.2. · ljetni semestar od **15.2.** Novi uvjeti vrijede od 18.1., pa mreža ne može prije.

- U siječnju studentima trebaju samo **zimski** predmeti: matematika, statistika, mikroekonomija, informatika, pisano djelo.
- Materijali ljetnih predmeta čekaju 12. i 13.2. Tko u siječnju otvori menadžment, vidi praznu zajednicu; to je u redu.
- ⚠️ U rokovima se uči više nego inače. Povrat iz pilota je zato **gornja** granica, pa se mjeri i 4. i 5. tjedan.

## 2 · Raspored (Leon potvrdio 30.12.)

| dan | što | tko |
|---|---|---|
| do 17.1. | materijali na polici i pregledani · nadimak · GA4 dimenzija (§5) · popis 5–10 ljudi | Leon |
| pon 18.1. | mreža na produkciju ([BACKEND.md](../architecture/BACKEND.md) §M2), uz izričit OK · prvih 5 materijala | Claude · Leon |
| uto 19.1. | druga 4 materijala (24 h poslije prvih) | Leon |
| sri 20.1. | **prvi krug:** poruka A za 5–10 ljudi | Leon |
| 20.–24.1. | popravci onoga što prvi krug zapne; novih mogućnosti nema | Claude |
| pon 25.1. | **početak pilota:** poruka B cijeloj godini | Leon |
| 25.1.–14.2. | dnevna rutina (§4) · ponedjeljkom brojke | oboje |
| 12. i 13.2. | 6 materijala ljetnih predmeta | Leon |
| pon 15.2. | odluka (§6) · pitanja (§3) | Leon |
| 1.3. | povrat u 4. i 5. tjednu (`--tjedana=5`) | Claude |

Što se kojeg dana objavljuje, s opisom za kopiranje: `npm run pocetni -- --raspored`.
**Uvjet za poruku B:** barem 3 osobe iz prvog kruga same su došle do učenja iz tuđeg materijala, a nijedan kvar koji to sprječava nije otvoren.

## 3 · Poruke i pitanja (poruke A i B Leon potvrdio 30.12.)

**A · prvi krug** (osobno, svakome zasebno):

> Hej! Radim Sokrat Study, besplatnu aplikaciju za učenje, i u njoj je od ovog tjedna zajednica za predmete s prve godine. Unutra su već
> riješeni zadaci iz matematike, statistike i mikre. Možeš li je isprobati prije roka i reći mi gdje si zapeo/la?
>
> Otvori https://www.sokratstudy.com/#/zajednica/math-hr, odaberi materijal i probaj učiti iz njega. Račun ti za to ne treba, samo ako
> želiš nešto pitati ili spremiti. Javi mi i sitnice, baš one mi najviše pomažu.

**B · cijela godina** (grupa godine):

> Bok svima! Za rok smo na Sokrat Study stavili riješene zadatke i kartice za matematiku, statistiku, mikroekonomiju, informatiku i pisano
> djelo. Besplatno je, a za učenje ne treba račun: https://www.sokratstudy.com
>
> Kod svakog predmeta je i zajednica: možeš postaviti pitanje, odgovoriti nekome ili podijeliti svoje materijale. Za to trebaš račun i
> barem 16 godina. Gradivo nije službeno, pa ako nađeš grešku, napiši je ispod materijala.

**C · poslije 1. roka** (samo prvom krugu, oko 8.2.):

> Hej, kako je prošao rok? Jesi li se vratio/la na Sokrat poslije prvog puta? Ako nisi, što te odbilo? Slobodno iskreno.

**Pitanja na kraju** (razgovor od 5 minuta s barem petero, i s nekim tko je **odustao**):
1. Kad si ga zadnji put otvorio/la i zbog čega?
2. Pokaži mi kako bi našao/la nešto za sljedeći ispit. *(Gledaj, ne pomaži.)*
3. Čiji si materijal koristio/la i jesi li mu vjerovao/la? Zašto?
4. Bi li ovdje postavio/la pitanje ili radije u grupi? Zašto?
5. Što bi ti nedostajalo da sutra nestane?

## 4 · Dnevna rutina (oko 10 minuta)

1. **Prijave:** mail stiže najviše jednom na sat; rješavaju se u administraciji isti dan.
2. **Pitanja bez odgovora:** filtar „Bez odgovora". Leon odgovara pod svojim nadimkom; nitko ne odgovara pod izmišljenim (ADR-045).
3. **Ponedjeljkom:** `npm run mreza:mjera -- --produkcija --pilot=2027-01-25`.

**Kad mrežu zatvoriti** (administracija → prekidač; učenje iz kataloga radi i dalje):

| što se dogodi | stanje |
|---|---|
| vidi se tuđi privatan sadržaj ili podatak | **zatvoreno**, odmah |
| val neprimjerenog sadržaja brži od moderacije | **samo čitanje** |
| pojedinačan neprimjeren sadržaj | ukloni se, mreža radi |

## 5 · Što se mjeri i gdje

| pitanje | gdje | cilj |
|---|---|---|
| vraćaju li se | `mreza:mjera --pilot`, tjedan po tjedan | ≥ 30 % |
| uče li iz tuđeg | GA4: sesije s `ucenje` (`predmet` = `objava`) kroz sesije s `mreza_zajednica`, `mreza_objava` ili `mreza_rasprava` | ≥ 20 % |
| dobiju li odgovor | `mreza:mjera --pilot`: pitanja, odgovoreno, čekanje | gleda se |
| koliko moderacije | isto: prijave | gleda se |

- **GA4 prije 18.1. (Leon):** Admin → Custom definitions → Create custom dimension, opseg *Event*, parametar `predmet`. Bez toga se drugi redak
  ne može izračunati, a GA4 dimenziju ne popunjava unatrag. GA4 vidi samo one koji su dali pristanak.
- **Račun autora:** administratorove objave se ne broje, pa početni materijali ne napuhuju brojke. S drugog računa bi ih trebalo izuzeti.
- Ispod **10** sudionika u tjednu postotak se ne tumači; tada odlučuju razgovori.

## 6 · Odluka 15.2. (pravilo Leon potvrdio 31.12.)

| brojke i razgovori | odluka |
|---|---|
| oba cilja ispunjena, barem 10 sudionika tjedno | širi se na 2. godinu FMTU-a i održivi razvoj |
| uče iz materijala, ali se ne vraćaju ili ne pišu | mreža ostaje, sljedeće se radi na razlogu za povratak; ne širi se |
| ni ne uče iz materijala | stane se s novim mogućnostima; prvo razgovor s barem petero |
| manje od 10 sudionika tjedno | ne zaključuje se ništa o mreži nego o pozivu: ponovi se uz 1. kolokvij (od 22.3.) |
