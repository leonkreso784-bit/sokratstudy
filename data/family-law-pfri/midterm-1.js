// Obiteljsko pravo (PFRI) — Međuispit
// Granica iz izvedbenog plana 2026./27.: tematske cjeline 1–5 (izvori, bračno pravo, izvanbračna zajednica i životno partnerstvo, imovinski odnosi, status djeteta).
// Plan i izvori: docs/subjects/FAMILY_LAW_PLAN.md
// ⚠️ Piše se PROTIV Obiteljskog zakona (pročišćeni tekst do NN 156/23) — gdje postoji broj članka, navodi se.

const obzPfriM1 = {
  uvodIzvori: {
    id: "oba01cat",
    name: "Uvod: pojam, izvori i načela obiteljskog prava",
    icon: "fa-book",
    color: "#4338ca",
    flashcards: [
      {"id":"oba01c01","question":"Što uređuje Obiteljski zakon (čl. 1.)?","answer":"Brak, izvanbračnu zajednicu žene i muškarca, odnose roditelja i djece, mjere zaštite djeteta, posvojenje, skrbništvo, uzdržavanje, savjetovanje i medijaciju te obiteljske postupke.","explanation":"Čl. 1. st. 1. ObZ-a; izrazi s rodnim značenjem koriste se neutralno (st. 2.)."},
      {"id":"oba01c02","question":"Koji je glavni izvor obiteljskog prava u RH?","answer":"Obiteljski zakon (pročišćeni tekst NN 103/15, 98/19, 47/20, 49/23, 156/23).","explanation":"Zakon je neposredni izvor; običaji, sudska praksa i znanost to nisu."},
      {"id":"oba01c03","question":"Što o obitelji i braku propisuje Ustav RH?","answer":"Obitelj je pod osobitom zaštitom države, a brak i pravni odnosi u braku, izvanbračnoj zajednici i obitelji uređuju se zakonom.","explanation":"Ustavni temelj (odredbe Ustava RH o zaštiti obitelji i braka) na kojem počiva Obiteljski zakon."},
      {"id":"oba01c04","question":"Koji posebni zakoni dopunjuju ObZ?","answer":"Npr. Zakon o životnom partnerstvu osoba istog spola, Zakon o medicinski pomognutoj oplodnji i Zakon o privremenom uzdržavanju.","explanation":"Uz njih: zakon o zaštiti od nasilja u obitelji, o pravobranitelju za djecu i o Centru za posebno skrbništvo."},
      {"id":"oba01c05","question":"Koji međunarodni izvori uređuju obiteljske odnose?","answer":"Npr. Konvencija UN o pravima djeteta (1989.) i Europska konvencija za zaštitu ljudskih prava (čl. 8. i 12.).","explanation":"Čl. 8. štiti privatni i obiteljski život, čl. 12. pravo na sklapanje braka i osnivanje obitelji."},
      {"id":"oba01c06","question":"Tko je donio Konvenciju o pravima djeteta?","answer":"Generalna skupština Ujedinjenih naroda (1989.).","explanation":"Nije je donijelo Vijeće Europe ni Europski sud za ljudska prava."},
      {"id":"oba01c07","question":"Što propisuje načelo ravnopravnosti žene i muškarca (čl. 3.)?","answer":"Žena i muškarac imaju jednaka prava i dužnosti u svim obiteljskopravnim odnosima, posebno u roditeljskoj skrbi.","explanation":"U partnerskim odnosima zabranjena je diskriminacija prema spolu i nasilje prema partneru."},
      {"id":"oba01c08","question":"Što propisuje načelo solidarnosti (čl. 4.)?","answer":"Solidarnost je temeljno načelo obiteljskog života: članovi obitelji moraju se uzajamno poštovati i pomagati.","explanation":"Nasilje u obitelji je osobito teška povreda tog načela; uređuje se posebnim zakonom."},
      {"id":"oba01c09","question":"Što znači načelo prvenstvene zaštite dobrobiti djeteta (čl. 5.)?","answer":"Sudovi i javnopravna tijela u postupcima o pravima djeteta moraju ponajprije štititi njegova prava i dobrobit.","explanation":"Dijete ima pravo na osobne odnose s oba roditelja, osim ako je to protivno njegovoj dobrobiti."},
      {"id":"oba01c10","question":"Što znači načelo prvenstvenog prava roditelja (čl. 6.)?","answer":"Roditelji prije svih imaju pravo, dužnost i odgovornost živjeti s djetetom i skrbiti o njemu; pomoć im se pruža samo u slučaju potrebe.","explanation":"Intervencija države je supsidijarna prema roditeljskoj skrbi."},
      {"id":"oba01c11","question":"Što znači načelo razmjerne i najblaže intervencije (čl. 7.)?","answer":"Zahvat u obiteljski život dopušten je ako je nužan i ako se svrha ne može ostvariti blažim mjerama, uključujući preventivnu pomoć.","explanation":"Prvo se pokušava pomoći i potpora obitelji, a tek onda zahvat."},
      {"id":"oba01c12","question":"Što propisuje načelo skrbničke zaštite (čl. 8.)?","answer":"Zaštita djeteta bez roditeljske skrbi i osoba koje se ne mogu same brinuti mora biti primjerena potrebi, uz poštivanje temeljnih prava.","explanation":"Odnosi se i na osobe s invaliditetom; temelj je dobrobit osobe pod skrbništvom."},
      {"id":"oba01c13","question":"Što propisuje načelo sporazumnog rješavanja odnosa (čl. 9.)?","answer":"Poticanje sporazumnog rješavanja obiteljskih odnosa zadaća je svih koji obitelji pružaju stručnu pomoć ili odlučuju o tim odnosima.","explanation":"Ostvaruje se npr. obveznim savjetovanjem i obiteljskom medijacijom."},
      {"id":"oba01c14","question":"Što propisuje načelo žurnosti (čl. 10.)?","answer":"U obiteljskopravnim stvarima u vezi s djetetom tijela moraju postupati žurno uz istodobnu zaštitu djetetove dobrobiti.","explanation":"Postupovnu konkretizaciju čini čl. 347. ObZ-a (prvo ročište u roku od 15 dana)."},
      {"id":"oba01c15","question":"Koji je zakonski pojam izvanbračne zajednice (čl. 11.)?","answer":"Životna zajednica neudane žene i neoženjenog muškarca koja traje najmanje tri godine.","explanation":"Kraće traje li zajedničko dijete ili je nastavljena sklapanjem braka; ima učinke kao bračna zajednica."},
      {"id":"oba01c16","question":"Što je brak prema čl. 12. ObZ-a?","answer":"Zakonom uređena životna zajednica žene i muškarca.","explanation":"Istospolne zajednice uređuje poseban Zakon o životnom partnerstvu osoba istog spola."},
      {"id":"oba01c17","question":"Što je diskriminacija na temelju obiteljskog statusa (čl. 11. st. 3.)?","answer":"Nepovoljno postupanje prema izvanbračnim drugovima u koristima i povlasticama koje ne opravdavaju objektivni razlozi.","explanation":"Različito postupanje u izboru prezimena (čl. 30.) nije takva diskriminacija."}
    ],
    quiz: [
      {"id":"oba01q01","question":"Prema Obiteljskom zakonu, načelo prvenstvene zaštite obvezuje sudove i javnopravna tijela da ponajprije štite:","options":["interese roditelja koji skrbi o djetetu","prava i dobrobit djeteta","javni interes države i društva","imovinske interese obitelji"],"correct":1},
      {"id":"oba01q02","question":"Izvanbračna zajednica ima učinke bračne zajednice ako traje najmanje:","options":["jednu godinu, a kraće ako je rođeno dijete","pet godina, bez iznimaka ni za dijete","tri godine, a kraće ako je rođeno dijete","dvije godine, bez obzira na zajedničko dijete"],"correct":2},
      {"id":"oba01q03","question":"Konvenciju o pravima djeteta usvojila je:","options":["Vijeće Europe u Strasbourgu","Europski sud za ljudska prava","Europski parlament i Vijeće EU","Generalna skupština UN-a"],"correct":3},
      {"id":"oba01q04","question":"Neposredni izvor obiteljskog prava je:","options":["zakon","običaj","sudska praksa","obiteljskopravna znanost"],"correct":0},
      {"id":"oba01q05","question":"Prevencija, suzbijanje i sankcioniranje nasilja u obitelji prema Obiteljskom zakonu uređuje se:","options":["odlukama suda","Obiteljskim zakonom u cijelosti","posebnim zakonom","pravilnikom nadležnog ministra"],"correct":2},
      {"id":"oba01q06","question":"Načelo razmjerne i najblaže intervencije znači da je zahvat u obiteljski život dopušten ako:","options":["je nužan i blaže mjere ne bi uspjele","ga predloži Hrvatski zavod za socijalni rad","roditelji s njim izričito pristanu","se odnosi na dijete mlađe od 14 godina"],"correct":0},
      {"id":"oba01q07","question":"Što od navedenog propisuje Ustav RH?","options":["Odnose u izvanbračnoj zajednici treba urediti isto kao u braku","Brak i pravni odnosi u braku i obitelji uređuju se zakonom","Obiteljske odnose uređuje Vlada uredbom","Odnose u izvanbračnoj zajednici uređuju običaji"],"correct":1},
      {"id":"oba01q08","question":"Prvenstveno pravo, dužnost i odgovornost živjeti s djetetom i skrbiti o njemu prema načelu iz čl. 6. imaju:","options":["Hrvatski zavod za socijalni rad","najbliži srodnici djeteta","roditelji","sud nadležan za obiteljske stvari"],"correct":2},
      {"id":"oba01q09","question":"Načelo žurnosti iz čl. 10. odnosi se na postupke:","options":["o imovinskim odnosima bračnih drugova","o poništaju braka među punoljetnim osobama","o izboru prezimena pri sklapanju braka","u kojima se odlučuje o djetetu"],"correct":3},
      {"id":"oba01q10","question":"Dijete ima pravo na osobne odnose s oba roditelja, osim ako je to:","options":["u suprotnosti s djetetovom dobrobiti","u suprotnosti s voljom jednog roditelja","neugodno majci djeteta","u suprotnosti s odlukom Hrvatskog zavoda za socijalni rad"],"correct":0},
      {"id":"oba01q11","question":"Poticanje sporazumnog rješavanja obiteljskih odnosa zadaća je:","options":["obiteljskih medijatora i stručnih savjetnika u savjetovalištu","svih koji pomažu obitelji ili o njoj odlučuju","sudaca za obiteljske stvari u postupcima o djetetu","Hrvatskog zavoda za socijalni rad i obiteljskih medijatora"],"correct":1},
      {"id":"oba01q12","question":"Pravilnik o sadržaju i obliku potvrde za sklapanje braka (čl. 20. st. 6.) donosi:","options":["Hrvatski sabor","ministar nadležan za poslove pravosuđa","ministar nadležan za poslove uprave","ministar nadležan za poslove socijalne skrbi"],"correct":2},
      {"id":"oba01q13","question":"Načelo ravnopravnosti žene i muškarca iz čl. 3. ObZ-a posebno se ističe u odnosu na:","options":["imovinske odnose bračnih drugova","izbor prezimena","uzdržavanje srodnika","roditeljsku skrb"],"correct":3}
    ],
    fillBlanks: [
      {"id":"oba01f01","sentence":"Prema čl. 11. ObZ-a izvanbračna zajednica traje najmanje _______ godine.","answer":"tri","hint":"Broj riječima; kraće ako se u zajednici rodi dijete."},
      {"id":"oba01f02","sentence":"Konvenciju o pravima djeteta donijela je Generalna skupština _______ naroda.","answer":"Ujedinjenih","hint":"Organizacija sa sjedištem u New Yorku."},
      {"id":"oba01f03","sentence":"Načelo _______ je temeljno načelo obiteljskog života: članovi obitelji uzajamno se poštuju i pomažu.","answer":"solidarnosti","hint":"Imenica; zajedništvo i uzajamna pomoć."},
      {"id":"oba01f04","sentence":"Postupci u obiteljskim stvarima u vezi s djetetom moraju biti _______, uz zaštitu dobrobiti djeteta.","answer":"žurni","hint":"Pridjev uz načelo iz čl. 10."},
      {"id":"oba01f05","sentence":"Brak je zakonom uređena životna zajednica _______ i muškarca.","answer":"žene","hint":"Genitiv; zakon je navodi prije muškarca."},
      {"id":"oba01f06","sentence":"Sudovi i javnopravna tijela moraju ponajprije štititi prava i _______ djeteta.","answer":"dobrobit","hint":"Imenica; ono što je za dijete najbolje."},
      {"id":"oba01f07","sentence":"Nasilje u obitelji uređuje se posebnim _______.","answer":"zakonom","hint":"Ne pravilnikom ni uredbom."}
    ],
    learn: {
      id: "oba01lrn",
      title: "Uvod: pojam, izvori i načela obiteljskog prava",
      content: `<h3>Predmet Obiteljskog zakona</h3>
<p>Obiteljski zakon (ObZ; pročišćeni tekst NN 103/15, 98/19, 47/20, 49/23, 156/23) u <strong>čl. 1.</strong> određuje svoj sadržaj. Njime se uređuju:</p>
<ul>
<li><strong>brak</strong> i <strong>izvanbračna zajednica</strong> žene i muškarca,</li>
<li>odnosi <strong>roditelja i djece</strong>,</li>
<li><strong>mjere za zaštitu prava i dobrobiti djeteta</strong>,</li>
<li><strong>posvojenje</strong> i <strong>skrbništvo</strong>,</li>
<li><strong>uzdržavanje</strong>,</li>
<li><strong>obvezno savjetovanje</strong> i <strong>obiteljska medijacija</strong>,</li>
<li><strong>postupci</strong> u vezi s obiteljskim odnosima i skrbništvom.</li>
</ul>
<p>Izrazi koji imaju rodno značenje koriste se <strong>neutralno</strong> i jednako se odnose na muški i ženski spol, osim ako iz smisla odredbe ne proizlazi drukčije (čl. 1. st. 2.). Zakon sadrži i odredbe usklađene s aktima Europske unije (čl. 2.).</p>

<h3>Izvori obiteljskog prava</h3>
<p>Izvori se dijele na <strong>neposredne</strong> (zakon) i posredne. Obiteljskopravne odnose pretežito uređuju <strong>prisilne (kogentne) norme</strong>, a dispozitivnost je ograničena pa se stranke ne mogu slobodno odreći svojih statusnih zahtjeva.</p>
<table>
<thead><tr><th>Razina</th><th>Izvor</th><th>Što uređuje</th></tr></thead>
<tbody>
<tr><td>Ustav RH</td><td>odredbe o zaštiti obitelji i braka</td><td>obitelj je pod osobitom zaštitom države; brak i pravni odnosi u braku, izvanbračnoj zajednici i obitelji uređuju se zakonom</td></tr>
<tr><td>Opći zakon</td><td>Obiteljski zakon</td><td>brak, roditeljska skrb, posvojenje, skrbništvo, uzdržavanje, postupak</td></tr>
<tr><td>Posebni zakoni</td><td>Zakon o životnom partnerstvu osoba istog spola, Zakon o medicinski pomognutoj oplodnji, Zakon o privremenom uzdržavanju, Zakon o zaštiti od nasilja u obitelji, Zakon o pravobranitelju za djecu, Zakon o Centru za posebno skrbništvo</td><td>pojedina uža područja koja ObZ ne razrađuje do kraja</td></tr>
<tr><td>Međunarodni izvori</td><td>Konvencija UN o pravima djeteta (1989.), Europska konvencija za zaštitu ljudskih prava (čl. 8. i 12.)</td><td>prava djeteta, poštivanje privatnog i obiteljskog života, pravo na sklapanje braka</td></tr>
</tbody>
</table>
<p><strong>Konvenciju o pravima djeteta</strong> usvojila je <strong>Generalna skupština Ujedinjenih naroda</strong>, a ne Vijeće Europe ni Europski sud za ljudska prava. Europska konvencija u čl. 8. štiti privatni i obiteljski život, a u čl. 12. pravo na sklapanje braka i osnivanje obitelji.</p>
<p>ObZ na više mjesta ovlašćuje ministra da pravilnikom razradi pojedina pitanja. Primjerice, <em>sadržaj i oblik potvrde</em> o ispunjenju pretpostavki za sklapanje braka propisuje <strong>ministar nadležan za poslove uprave</strong> (čl. 20. st. 6.), kao i mjerila za naknadu za sklapanje braka izvan službene prostorije (čl. 18. st. 4.).</p>

<h3>Temeljna načela (čl. 3. do 10.)</h3>
<table>
<thead><tr><th>Članak</th><th>Načelo</th><th>Bit</th></tr></thead>
<tbody>
<tr><td>3.</td><td>ravnopravnosti žene i muškarca</td><td>jednaka prava i dužnosti u svim obiteljskopravnim odnosima, posebno u roditeljskoj skrbi; u partnerskim odnosima zabranjena diskriminacija prema spolu i nasilje prema partneru</td></tr>
<tr><td>4.</td><td>solidarnosti, uzajamnoga poštovanja i pomaganja</td><td>temeljno načelo obiteljskog života; nasilje u obitelji je posebno teška povreda tog načela i uređuje se posebnim zakonom</td></tr>
<tr><td>5.</td><td>prvenstvene zaštite dobrobiti i prava djeteta</td><td>sudovi i javnopravna tijela moraju ponajprije štititi prava i dobrobit djeteta; dijete ima pravo na osobne odnose s oba roditelja, osim ako je to protivno dobrobiti</td></tr>
<tr><td>6.</td><td>prvenstvenog prava roditelja da skrbe o djetetu</td><td>roditelji prije svih imaju pravo, dužnost i odgovornost živjeti s djetetom i skrbiti o njemu; pomoć i intervencija samo u slučaju potrebe</td></tr>
<tr><td>7.</td><td>razmjerne i najblaže intervencije</td><td>zahvati su prihvatljivi ako su nužni i ako se svrha ne može ostvariti blažim mjerama, uključujući preventivnu pomoć i potporu obitelji</td></tr>
<tr><td>8.</td><td>skrbničke zaštite</td><td>zaštita djeteta bez roditeljske skrbi, osobe s invaliditetom i osobe koja se ne može sama brinuti mora biti primjerena potrebi, uz poštivanje temeljnih ljudskih prava i dobrobiti štićenika</td></tr>
<tr><td>9.</td><td>sporazumnog rješavanja obiteljskih odnosa</td><td>zadaća svih koji obitelji pružaju stručnu pomoć ili odlučuju o obiteljskim odnosima</td></tr>
<tr><td>10.</td><td>žurnosti</td><td>u svim postupcima u obiteljskopravnim stvarima u vezi s djetetom nadležna tijela postupaju žurno uz zaštitu dobrobiti djeteta</td></tr>
</tbody>
</table>
<h4>Odnos načela 5., 6. i 7.</h4>
<p>Načela se nadopunjuju. <strong>Roditelji imaju prednost</strong> u skrbi o djetetu (čl. 6.), a država se miješa tek kad je to <strong>nužno</strong> i kad blaže mjere ne bi uspjele (čl. 7.). Kad do zahvata ipak dođe, pri odlučivanju je ključna <strong>dobrobit djeteta</strong> (čl. 5.). Načelo žurnosti dobiva postupovnu razradu u čl. 347. (prvo ročište u roku od 15 dana od pokretanja postupka u stvarima o osobnim pravima djeteta).</p>

<h3>Izvanbračna zajednica (čl. 11.)</h3>
<p>Učinci izvanbračne zajednice prema ObZ-u vežu se uz <strong>životnu zajednicu neudane žene i neoženjenoga muškarca</strong> koja traje <strong>najmanje tri godine</strong>, a <strong>kraće</strong> ako je u njoj rođeno zajedničko dijete ili je nastavljena sklapanjem braka. Takva zajednica stvara <strong>osobne i imovinske učinke kao bračna zajednica</strong>, pa se na nju na odgovarajući način primjenjuju odredbe o osobnim i imovinskim odnosima bračnih drugova te odredbe drugih zakona (npr. poreznih).</p>
<p>Nepovoljno postupanje prema izvanbračnim drugovima u pristupu koristima, povlasticama i obvezama zajamčenima bračnim drugovima, ako se ne može opravdati objektivnim razlozima, jest <strong>diskriminacija temeljem obiteljskog statusa</strong> (čl. 11. st. 3.). Različito postupanje u izboru prezimena iz čl. 30. nije takva diskriminacija (st. 4.).</p>

<h3>Pojam braka</h3>
<p>Prema čl. 12. ObZ-a <strong>brak je zakonom uređena životna zajednica žene i muškarca</strong>. Time je brak u hrvatskom pravu određen kao zajednica različitog spola, dok istospolne zajednice uređuje poseban zakon o životnom partnerstvu osoba istog spola.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li>koji je neposredni izvor obiteljskog prava (<em>zakon</em>),</li>
<li>što propisuje Ustav RH (brak i pravni odnosi u braku i obitelji uređuju se <em>zakonom</em>),</li>
<li>tko je usvojio Konvenciju o pravima djeteta (<em>Generalna skupština UN-a</em>),</li>
<li>tko donosi pravilnik o sadržaju potvrde za sklapanje braka (<em>ministar nadležan za poslove uprave</em>),</li>
<li>koje se načelo krije u pojedinom članku (3. do 10.) i što propisuje,</li>
<li>koliko traje izvanbračna zajednica s učincima braka (<em>tri godine</em>).</li>
</ul>`
    }
  },

  brakSklapanje: {
    id: "oba02cat",
    name: "Brak: pojam, sklapanje, građanski i vjerski oblik",
    icon: "fa-ring",
    color: "#be123c",
    flashcards: [
      {"id":"oba02c01","question":"Kako se sklapa brak (čl. 13. st. 1.)?","answer":"Suglasnom izjavom žene i muškarca u građanskom ili vjerskom obliku.","explanation":"Izražava načelo konsenzusa: brak nastaje slobodnim pristankom oboje."},
      {"id":"oba02c02","question":"Pred kim se sklapa građanski, a pred kim vjerski brak?","answer":"Građanski pred matičarom; vjerski pred službenikom vjerske zajednice koja s RH ima uređene pravne odnose.","explanation":"Čl. 13. st. 2. i 3. ObZ-a."},
      {"id":"oba02c03","question":"Gdje i tko prijavljuje namjeru sklapanja građanskog braka (čl. 14.)?","answer":"Nevjesta i ženik osobno, matičaru nadležnom za mjesto u kojem žele sklopiti brak.","explanation":"Na zahtjev matičara dostavljaju odgovarajuće isprave."},
      {"id":"oba02c04","question":"Kako azilanti i stranci pod supsidijarnom zaštitom dokazuju nepostojanje drugog braka?","answer":"Izjavom pod materijalnom i kaznenom odgovornošću pred javnim bilježnikom ili matičarom.","explanation":"Uz potvrdu o odobrenom azilu, odnosno supsidijarnoj zaštiti (čl. 14. st. 3. i 4.)."},
      {"id":"oba02c05","question":"Što matičar provjerava prije sklapanja braka (čl. 15.)?","answer":"Jesu li ispunjene pretpostavke za sklapanje braka, na temelju izjava nevjeste i ženika i na drugi način.","explanation":"Ako treba sudska odluka (npr. za maloljetnika), uputit će ih da je pribave."},
      {"id":"oba02c06","question":"Što matičar učini ako utvrdi da pretpostavka nije ispunjena?","answer":"Usmeno priopći da nije dopušteno sklopiti brak i sastavi bilješku u prijavi namjere.","explanation":"Čl. 15. st. 3. ObZ-a."},
      {"id":"oba02c07","question":"Koji je rok za zahtjev kad matičar odbije sklapanje braka (čl. 16.)?","answer":"Osam dana od priopćenja, upravnom tijelu županije (Grada Zagreba), koje odlučuje u roku od petnaest dana.","explanation":"Zahtjev za utvrđivanje ispunjavaju li pretpostavke za sklapanje braka."},
      {"id":"oba02c08","question":"Kada se u pravilu određuje dan sklapanja braka (čl. 17.)?","answer":"U razdoblju od 30. do 45. dana od prijave namjere.","explanation":"Matičar ga određuje u dogovoru s nevjestom i ženikom."},
      {"id":"oba02c09","question":"Kada je iznimno moguće sklopiti brak izvan roka od 30 do 45 dana?","answer":"Zbog opravdanih razloga: prije 30. dana, a najkasnije do 90. dana od prijave namjere.","explanation":"Odobrava matičar (čl. 17. st. 2.)."},
      {"id":"oba02c10","question":"Što matičar preporučuje nevjesti i ženiku (čl. 17. st. 3.)?","answer":"Da do dana sklapanja braka posjete savjetovalište za brak i obitelj.","explanation":"Preporuka, ne obveza."},
      {"id":"oba02c11","question":"Gdje se i uz koga sklapa brak (čl. 18.)?","answer":"Svečano u službenoj prostoriji, uz nevjestu, ženika, matičara i dva punoljetna i poslovno sposobna svjedoka.","explanation":"Iznimno na drugom prikladnom mjestu, uz posebnu naknadu."},
      {"id":"oba02c12","question":"Što ako nevjesta ili ženik neopravdano ne dođu na dan sklapanja braka?","answer":"Smatra se da je prijava namjere sklapanja braka povučena.","explanation":"Čl. 18. st. 3. ObZ-a."},
      {"id":"oba02c13","question":"Kada je brak sklopljen u građanskom obliku (čl. 19. st. 4.)?","answer":"Kad nevjesta i ženik izjave svoj pristanak.","explanation":"Ne tek objavom matičara ni upisom u maticu vjenčanih; upis je naknadna radnja."},
      {"id":"oba02c14","question":"Što matičar radi nakon izjave pristanka?","answer":"Objavi da je brak sklopljen, upiše ga u maticu vjenčanih i odmah uruči izvadak iz matice vjenčanih.","explanation":"Čl. 19. st. 5. do 7."},
      {"id":"oba02c15","question":"Što nevjesta i ženik trebaju prije vjerskog oblika braka (čl. 20.)?","answer":"Potvrdu matičara o ispunjenju pretpostavki za sklapanje braka, koja vrijedi tri mjeseca.","explanation":"Matičar primjenjuje čl. 15. i 16.; sadržaj potvrde propisuje ministar nadležan za poslove uprave."},
      {"id":"oba02c16","question":"Što službenik vjerske zajednice dostavlja nakon sklapanja braka (čl. 21.)?","answer":"Ispravu o sklopljenom braku matičaru u roku od pet dana; matičar brak upisuje u roku od tri dana od primitka.","explanation":"Isprava je potpisana od žene, muža, svjedoka i službenika vjerske zajednice."},
      {"id":"oba02c17","question":"Od kada vjerski brak ima učinke građanskog braka (čl. 22.)?","answer":"Od dana sklapanja braka, ako je sklopljen prema čl. 13. st. 3. te čl. 20. st. 1. i 4.","explanation":"Učinak ne nastaje tek upisom ni izdavanjem izvatka."},
      {"id":"oba02c18","question":"Što mogu nevjesta i ženik dogovoriti o prezimenu pri sklapanju braka (čl. 30.)?","answer":"Da svatko zadrži svoje, da uzmu zajedničko prezime jednoga, oba prezimena ili da uz svoje uzmu i prezime drugoga.","explanation":"Matičar uzima izjave o sporazumu o prezimenu (čl. 15. st. 4.)."}
    ],
    quiz: [
      {"id":"oba02q01","question":"Brak u građanskom obliku sklapa se pred:","options":["matičarom","javnim bilježnikom","sucem općinskog suda","službenikom vjerske zajednice"],"correct":0},
      {"id":"oba02q02","question":"Dan sklapanja braka u građanskom obliku matičar u pravilu određuje:","options":["od 7. do 30. dana od prijave namjere","od 30. do 45. dana od prijave namjere","od 45. do 90. dana od prijave namjere","isključivo prema želji nevjeste i ženika"],"correct":1},
      {"id":"oba02q03","question":"Svjedok pri sklapanju braka može biti osoba koja je:","options":["bilo koja punoljetna osoba","poslovno sposobna maloljetna osoba","punoljetna i poslovno sposobna","bilo koji srodnik nevjeste ili ženika"],"correct":2},
      {"id":"oba02q04","question":"Brak sklopljen u vjerskom obliku ima učinke građanskog braka:","options":["od upisa u maticu vjenčanih","od izdavanja izvatka iz matice vjenčanih","od dostave isprave matičaru","od dana sklapanja braka"],"correct":3},
      {"id":"oba02q05","question":"Potvrda o ispunjenju pretpostavki za sklapanje braka u vjerskom obliku vrijedi:","options":["tri mjeseca od dana izdavanja","šest mjeseci od dana izdavanja","godinu dana od dana izdavanja","trideset dana od dana izdavanja"],"correct":0},
      {"id":"oba02q06","question":"Građanski brak je sklopljen onog trenutka kada:","options":["matičar objavi da je brak sklopljen","nevjesta i ženik izjave svoj pristanak","matičar upiše brak u maticu vjenčanih","bračni drugovi dobiju izvadak iz matice"],"correct":1},
      {"id":"oba02q07","question":"Nevjesta i ženik mogu zatražiti utvrđivanje ispunjavaju li pretpostavke za brak u roku od:","options":["petnaest dana od priopćenja matičara","trideset dana od same prijave namjere","osam dana od priopćenja o nedopustivosti","tri mjeseca od izdavanja potvrde matičara"],"correct":2},
      {"id":"oba02q08","question":"Zahtjev za utvrđivanje ispunjavaju li pretpostavke za sklapanje braka podnosi se:","options":["općinskom sudu prema prebivalištu","ministarstvu nadležnom za poslove pravosuđa","Hrvatskom zavodu za socijalni rad","upravnom tijelu županije (Grada Zagreba)"],"correct":3},
      {"id":"oba02q09","question":"Službenik vjerske zajednice dostavlja ispravu o sklopljenom braku matičaru u roku od:","options":["pet dana od sklapanja braka","tri dana od sklapanja braka","osam dana od sklapanja braka","petnaest dana od sklapanja braka"],"correct":0},
      {"id":"oba02q10","question":"Ako nevjesta ili ženik na dan sklapanja braka neopravdano izostanu, smatra se da je:","options":["brak sklopljen u odsutnosti","prijava namjere sklapanja braka povučena","dan sklapanja braka automatski odgođen za 30 dana","brak nepostojeći"],"correct":1},
      {"id":"oba02q11","question":"Namjeru sklapanja braka u građanskom obliku nevjesta i ženik osobno prijavljuju:","options":["javnom bilježniku prema prebivalištu","upravnom tijelu županije ili Grada","matičaru nadležnom za mjesto braka","sudu prema prebivalištu nevjeste"],"correct":2},
      {"id":"oba02q12","question":"Iznimno, kad postoje opravdani razlozi, matičar može odobriti sklapanje braka najkasnije do:","options":["60. dana od prijave namjere","45. dana od prijave namjere","120. dana od prijave namjere","90. dana od prijave namjere"],"correct":3},
      {"id":"oba02q13","question":"Matičar nevjesti i ženiku prije sklapanja braka:","options":["preporučuje posjet savjetovalištu","nalaže obvezno savjetovanje prije braka","preporučuje sklapanje bračnog ugovora","nalaže izbor zajedničkog prezimena"],"correct":0}
    ],
    fillBlanks: [
      {"id":"oba02f01","sentence":"Građanski brak sklapa se pred _______.","answer":"matičarom","hint":"Službena osoba u uredu matične knjige."},
      {"id":"oba02f02","sentence":"Brak je sklopljen kad nevjesta i ženik izjave svoj _______.","answer":"pristanak","hint":"Izjava volje oboje."},
      {"id":"oba02f03","sentence":"Sklopljeni brak matičar upisuje u maticu _______.","answer":"vjenčanih","hint":"Državna matica uz maticu rođenih i umrlih."},
      {"id":"oba02f04","sentence":"Brak se sklapa u nazočnosti matičara i dvaju _______.","answer":"svjedoka","hint":"Moraju biti punoljetni i poslovno sposobni."},
      {"id":"oba02f05","sentence":"Dan sklapanja braka određuje se u pravilu od tridesetoga do _______ dana od prijave namjere.","answer":"četrdeset petoga","hint":"Redni broj između 40. i 50."},
      {"id":"oba02f06","sentence":"Potvrda o ispunjenju pretpostavki za vjerski oblik braka vrijedi _______ mjeseca.","answer":"tri","hint":"Broj riječima; kraće od pola godine."},
      {"id":"oba02f07","sentence":"Uz građanski, zakon poznaje i brak pred službenikom _______ zajednice koja s RH ima uređene pravne odnose.","answer":"vjerske","hint":"Pridjev uz riječ „zajednica“; nije građanska."},
      {"id":"oba02f08","sentence":"Brak sklopljen u vjerskom obliku ima učinke građanskog braka od dana _______ braka.","answer":"sklapanja","hint":"Ne od upisa u maticu."}
    ],
    learn: {
      id: "oba02lrn",
      title: "Brak: pojam, sklapanje, građanski i vjerski oblik",
      content: `<h3>Pojam braka i oblici sklapanja</h3>
<p>Prema čl. 12. ObZ-a <strong>brak je zakonom uređena životna zajednica žene i muškarca</strong>. Nastaje <strong>suglasnom izjavom</strong> nevjeste i ženika (načelo konsenzusa) i može se sklopiti u dva oblika (čl. 13.):</p>
<table>
<thead><tr><th>Oblik</th><th>Pred kim se sklapa</th><th>Učinak</th></tr></thead>
<tbody>
<tr><td><strong>Građanski</strong></td><td>pred matičarom</td><td>učinci braka nastaju sklapanjem</td></tr>
<tr><td><strong>Vjerski</strong></td><td>pred službenikom vjerske zajednice koja s RH ima uređene pravne odnose</td><td>sve učinke građanskog braka ima od dana sklapanja (čl. 22.)</td></tr>
</tbody>
</table>
<p>Vjerski brak ima građanskopravne učinke samo ako je sklopljen uz <strong>potvrdu matičara</strong> i u skladu sa zakonom. Vjerska zajednica mora s Republikom Hrvatskom imati <em>uređene pravne odnose</em>.</p>

<h3>1. Sklapanje braka u građanskom obliku</h3>
<h4>Prijava namjere (čl. 14.)</h4>
<ul>
<li>Nevjesta i ženik namjeru <strong>osobno</strong> prijavljuju <strong>matičaru nadležnom za mjesto</strong> u kojem žele sklopiti brak.</li>
<li>Dostavljaju isprave ako to matičar zahtijeva.</li>
<li><strong>Azilanti i stranci pod supsidijarnom zaštitom</strong> prilažu potvrdu nadležnog tijela o odobrenju azila, odnosno supsidijarne zaštite, te dokaz o nepostojanju drugog braka. Dokaz je <strong>izjava pod materijalnom i kaznenom odgovornošću</strong> pred javnim bilježnikom ili pred matičarom, koji osobu moraju upozoriti na pravne posljedice davanja izjave.</li>
</ul>
<h4>Dužnosti matičara prije sklapanja (čl. 15.)</h4>
<ul>
<li>Na temelju izjava i na drugi način <strong>provjerava jesu li ispunjene pretpostavke</strong> za sklapanje braka.</li>
<li>Ako treba <strong>sudska odluka</strong> (npr. dopuštenje za sklapanje braka maloljetne osobe), uputit će ih da je pribave.</li>
<li>Ako pretpostavka nije ispunjena, <strong>usmeno priopćuje</strong> da brak nije dopušten i sastavlja <strong>bilješku</strong> u prijavi namjere.</li>
<li>Kad su pretpostavke ispunjene, uzima izjave o <strong>sporazumu o izboru prezimena</strong>.</li>
<li>Nevjesta i ženik <strong>potpisom potvrđuju</strong> da su upoznati s osobnim pravima i dužnostima u braku te s mogućnošću uređenja imovinskih odnosa prema ObZ-u.</li>
</ul>
<h4>Zahtjev zbog nedopustivosti (čl. 16.)</h4>
<p>Nevjesta i ženik mogu u roku od <strong>osam dana</strong> od priopćenja o nedopustivosti braka podnijeti zahtjev <strong>nadležnom upravnom tijelu županije, odnosno Grada Zagreba</strong> da utvrdi ispunjavaju li pretpostavke za sklapanje braka. Upravno tijelo mora odlučiti u roku od <strong>petnaest dana</strong> od primitka zahtjeva.</p>
<h4>Dan i mjesto sklapanja (čl. 17. i 18.)</h4>
<table>
<thead><tr><th>Pitanje</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Dan sklapanja u pravilu</td><td>od <strong>30. do 45. dana</strong> od prijave namjere, u dogovoru s nevjestom i ženikom</td></tr>
<tr><td>Iznimno (opravdani razlozi)</td><td>prije 30. dana, a najkasnije do <strong>90. dana</strong> od prijave</td></tr>
<tr><td>Savjetovalište</td><td>matičar <em>preporučuje</em> posjet savjetovalištu za brak i obitelj (nije obveza)</td></tr>
<tr><td>Mjesto</td><td>svečano u službenoj prostoriji; iznimno na drugom prikladnom mjestu (odluka matičara, posebna naknada)</td></tr>
<tr><td>Nazočni</td><td>nevjesta, ženik, matičar i <strong>dva svjedoka</strong> koji moraju biti <strong>punoljetni i poslovno sposobni</strong></td></tr>
<tr><td>Izostanak</td><td>ako nevjesta, ženik ili oboje neopravdano ne pristupe, <strong>prijava se smatra povučenom</strong></td></tr>
</tbody>
</table>
<p>Mjerila za visinu naknade za sklapanje braka izvan službene prostorije propisuje ministar nadležan za poslove uprave pravilnikom.</p>
<h4>Dan sklapanja i trenutak sklapanja (čl. 19.)</h4>
<ol>
<li>Matičar objavljuje da su osobno nazočni nevjesta, ženik i svjedoci te da nema zapreka.</li>
<li>Prigodnim govorom upoznaje ih s pravima i dužnostima i ističe značenje braka.</li>
<li>Poimence ih pita <strong>pristaju li međusobno sklopiti brak</strong>.</li>
<li><strong>Brak je sklopljen kad nevjesta i ženik izjave svoj pristanak</strong> (st. 4.). To je trenutak sklapanja, ne objava matičara ni upis.</li>
<li>Matičar objavljuje da je brak sklopljen, upisuje ga u <strong>maticu vjenčanih</strong> i odmah uručuje <strong>izvadak iz matice vjenčanih</strong>.</li>
</ol>

<h3>2. Sklapanje braka u vjerskom obliku s građanskopravnim učincima</h3>
<h4>Potvrda matičara (čl. 20.)</h4>
<ul>
<li>Nevjesta i ženik pribavljaju od matičara nadležnog za mjesto sklapanja <strong>potvrdu o ispunjenju pretpostavki</strong>.</li>
<li>Matičar na odgovarajući način primjenjuje čl. 15. i 16. (provjera pretpostavki i zahtjev zbog nedopustivosti).</li>
<li>U potvrdi navodi da je upoznao nevjestu i ženika s osobnim pravima i dužnostima, mogućnošću uređenja imovinskih odnosa i da su dali sporazumne izjave o prezimenu.</li>
<li>Potvrda <strong>vrijedi tri mjeseca</strong> od izdavanja.</li>
<li>Sadržaj i oblik potvrde propisuje <strong>ministar nadležan za poslove uprave</strong> pravilnikom.</li>
</ul>
<h4>Dužnosti nakon sklapanja (čl. 21.)</h4>
<ul>
<li>Službenik vjerske zajednice dostavlja matičaru <strong>ispravu</strong> koju su potpisali žena, muž, svjedoci i službenik, u roku od <strong>pet dana</strong> od sklapanja braka.</li>
<li>Matičar brak upisuje u maticu vjenčanih u roku od <strong>tri dana</strong> od primitka isprave i odmah dostavlja izvadak.</li>
</ul>
<h4>Građanskopravni učinci (čl. 22.)</h4>
<p>Brak sklopljen u vjerskom obliku prema čl. 13. st. 3. i čl. 20. st. 1. i 4. ima <strong>od dana sklapanja</strong> sve učinke građanskog braka. Dakle, učinci ne nastaju tek upisom u maticu niti izdavanjem izvatka.</p>

<h3>Izbor prezimena (čl. 30.)</h3>
<p>Pri sklapanju braka nevjesta i ženik mogu se sporazumjeti da: (1) svatko zadrži svoje prezime, (2) kao zajedničko uzmu prezime jednoga od njih, (3) kao zajedničko uzmu oba prezimena ili (4) jedan ili oboje uz svoje prezime uzmu i prezime bračnog druga. Kod opcija 3. i 4. odlučuju koje će prezime biti na prvom, a koje na drugom mjestu.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li>kako se brak sklapa (<em>suglasnom izjavom</em> u građanskom ili vjerskom obliku) i koje je to načelo,</li>
<li>kome se prijavljuje namjera (<em>matičaru</em>; za vjerski oblik matičar izdaje potvrdu),</li>
<li>od kada vjerski brak ima učinke građanskog (<em>od dana sklapanja</em>),</li>
<li>kada je brak sklopljen (<em>kad nevjesta i ženik izjave pristanak</em>),</li>
<li>u kojem roku matičar određuje dan (<em>od 30. do 45. dana, iznimno do 90.</em>),</li>
<li>tko može biti svjedok (<em>punoljetna i poslovno sposobna osoba</em>),</li>
<li>kome se podnosi zahtjev nakon odbijanja matičara (<em>upravno tijelo županije, u roku od 8 dana</em>).</li>
</ul>`
    }
  },

  pretpostavkePostojanje: {
    id: "oba03cat",
    name: "Pretpostavke za postojanje braka",
    icon: "fa-circle-check",
    color: "#0f766e",
    flashcards: [
      {"id":"oba03c01","question":"Koje su tri pretpostavke za postojanje braka (čl. 23. st. 1.)?","answer":"Različit spol nevjeste i ženika, njihov izjavljeni pristanak i sklapanje pred matičarom ili u vjerskom obliku prema zakonu.","explanation":"Sve tri su kumulativne; nedostatak jedne znači da brak ne postoji."},
      {"id":"oba03c02","question":"Što je prva pretpostavka za postojanje braka?","answer":"Da su nevjesta i ženik osobe različita spola.","explanation":"Slijedi iz definicije braka kao zajednice žene i muškarca (čl. 12.)."},
      {"id":"oba03c03","question":"Što je druga pretpostavka za postojanje braka?","answer":"Da su nevjesta i ženik izjavili svoj pristanak za sklapanje braka.","explanation":"Bez izjave pristanka nema ni trenutka sklapanja braka (čl. 19. st. 4.)."},
      {"id":"oba03c04","question":"Što je treća pretpostavka za postojanje braka?","answer":"Da je brak sklopljen pred matičarom ili u vjerskom obliku prema čl. 13. st. 3. te čl. 20. st. 1. i 4.","explanation":"Vjerski brak postoji samo uz potvrdu matičara koja vrijedi tri mjeseca."},
      {"id":"oba03c05","question":"Koja je posljedica ako u vrijeme sklapanja braka nije ispunjena neka pretpostavka za postojanje?","answer":"Ne nastaju pravni učinci braka.","explanation":"Čl. 23. st. 2. ObZ-a; brak se smatra nepostojećim."},
      {"id":"oba03c06","question":"Tko ima pravo na tužbu za utvrđivanje postoji li brak (čl. 24.)?","answer":"Svaka osoba s pravnim interesom i Hrvatski zavod za socijalni rad.","explanation":"Do 2023. zakon je govorio „centar za socijalnu skrb“; danas je to Hrvatski zavod za socijalni rad."},
      {"id":"oba03c07","question":"Je li tužba za utvrđivanje postojanja braka vremenski ograničena?","answer":"Nije: pravo na tužbu u bračnom sporu nije ograničeno rokom, osim ako zakon nije drukčije odredio.","explanation":"Čl. 369. st. 2.; za nepostojanje braka ObZ ne propisuje rok."},
      {"id":"oba03c08","question":"Što su bračni sporovi (čl. 369.)?","answer":"Parnični postupci radi utvrđivanja postoji li brak ili ne postoji, poništaja ili razvoda braka; pokreću se tužbom.","explanation":"Bračne stvari su statusne stvari (čl. 345.)."},
      {"id":"oba03c09","question":"U kojem je položaju Hrvatski zavod za socijalni rad u postupku utvrđivanja postojanja braka?","answer":"Ima položaj stranke ako sam pokrene postupak ili se prema zakonu mora uključiti.","explanation":"Čl. 354. st. 2. t. 1. ObZ-a."},
      {"id":"oba03c10","question":"Može li se u bračnom sporu donijeti presuda na temelju priznanja ili zbog izostanka?","answer":"Ne; u statusnim stvarima sud ne može donijeti presudu na temelju priznanja, odricanja, zbog ogluhe niti zbog izostanka.","explanation":"Čl. 349. st. 2.; stranke se ne mogu ni nagoditi."},
      {"id":"oba03c11","question":"Koje je načelo isključenja javnosti (čl. 351.)?","answer":"U statusnim stvarima, uključujući bračne sporove, javnost je isključena.","explanation":"Isto vrijedi za roditeljsku skrb, osobne odnose i uzdržavanje djeteta."},
      {"id":"oba03c12","question":"Što može učiniti tuženik u bračnom sporu (čl. 371.)?","answer":"Podnijeti protutužbu radi utvrđivanja da brak ne postoji ili radi poništaja braka.","explanation":"O tužbi i protutužbi sud u pravilu odlučuje jednom presudom."},
      {"id":"oba03c13","question":"Čime se razlikuje nepostojeći brak od nevaljanog braka?","answer":"Nepostojeći brak ne proizvodi učinke braka; nevaljani brak postoji do poništaja, na njega se primjenjuju odredbe o poništaju.","explanation":"Valjanost: čl. 25. do 29.; postojanje: čl. 23."},
      {"id":"oba03c14","question":"Koje su pretpostavke za valjanost braka, za razliku od pretpostavki za postojanje?","answer":"Punoljetnost, poslovna sposobnost i sposobnost za rasuđivanje, nepostojanje srodstva i nepostojanje braka ili životnog partnerstva.","explanation":"Čl. 25. do 28.; povreda dovodi do poništaja (čl. 29.)."},
      {"id":"oba03c15","question":"Je li proglašenje braka nepostojećim osnova prestanka braka?","answer":"Nije; brak prestaje smrću, proglašenjem nestalog umrlim, poništajem ili razvodom.","explanation":"Čl. 47. st. 1. ObZ-a; nepostojeći brak nikad nije ni nastao."},
      {"id":"oba03c16","question":"Što je potrebno za postojanje braka sklopljenog u vjerskom obliku?","answer":"Potvrda matičara o ispunjenju pretpostavki, valjana kad je brak sklopljen, i sklapanje pred službenikom vjerske zajednice.","explanation":"Čl. 13. st. 3. i čl. 20.; potvrda vrijedi tri mjeseca."},
      {"id":"oba03c17","question":"Kako se dokazuje prijašnji brak u postupku poništaja kad nema isprave?","answer":"Sud prekida postupak i upućuje stranku da pokrene parnicu radi utvrđivanja postoji li prijašnji brak.","explanation":"Čl. 378. ObZ-a; tako se pitanje postojanja braka rješava kao prethodno."}
    ],
    quiz: [
      {"id":"oba03q01","question":"Pretpostavka za postojanje braka je da su nevjesta i ženik:","options":["osobe različita spola","osobe istog državljanstva","osobe koje žive zajedno","osobe s prebivalištem u istoj općini"],"correct":0},
      {"id":"oba03q02","question":"Ako u vrijeme sklapanja braka nije ispunjena neka pretpostavka za postojanje braka:","options":["brak je valjan, ali se može poništiti","ne nastaju pravni učinci braka","brak prestaje razvodom","brak postoji do pravomoćne presude"],"correct":1},
      {"id":"oba03q03","question":"Pravo na tužbu radi utvrđivanja postoji li brak ili ne postoji ima:","options":["bračni drug koji je sklopio brak u vjerskom obliku","punoljetno dijete bračnih drugova rođeno u tom braku","osoba s pravnim interesom i Hrvatski zavod za socijalni rad","Hrvatski zavod za socijalni rad i državno odvjetništvo kao javni tužitelj"],"correct":2},
      {"id":"oba03q04","question":"Obredom sklopljen vjerski brak bez izjave pristanka nevjeste i ženika:","options":["bio bi valjan, ali ga je moguće poništiti","bio bi postojeći, ali nevaljan","bio bi razvediv kao i svaki drugi brak","bio bi nepostojeći"],"correct":3},
      {"id":"oba03q05","question":"Tužba radi utvrđivanja postoji li brak ili ne postoji:","options":["nije ograničena rokom","podnosi se u roku od jedne godine","podnosi se u roku od šest mjeseci","podnosi se u roku od osam dana"],"correct":0},
      {"id":"oba03q06","question":"Koja od navedenih pretpostavki spada u pretpostavke za POSTOJANJE, a ne za valjanost braka?","options":["punoljetnost nevjeste i ženika","izjava pristanka za brak","nepostojanje srodstva među njima","nepostojanje prijašnjeg braka"],"correct":1},
      {"id":"oba03q07","question":"Brak sklopljen među osobama u srodstvu zabranjenom čl. 27. ObZ-a:","options":["ne postoji","prestaje po sili zakona","nije valjan, primjenjuje se poništaj","valjan je ako se nitko ne usprotivi braku"],"correct":2},
      {"id":"oba03q08","question":"U bračnom sporu radi utvrđivanja postojanja braka sud NE može donijeti:","options":["presudu o utvrđenju da brak ne postoji","presudu o utvrđenju da brak postoji u sporu","odluku o isključenju javnosti","presudu zbog izostanka ili priznanja"],"correct":3},
      {"id":"oba03q09","question":"Brak sklopljen u vjerskom obliku postoji ako je sklopljen uz potvrdu matičara koja vrijedi:","options":["tri mjeseca od dana izdavanja","šest mjeseci od dana izdavanja","dvije godine od dana izdavanja","trideset dana od dana izdavanja"],"correct":0},
      {"id":"oba03q10","question":"Koja je od navedenih osnova prestanka braka prema ObZ-u?","options":["proglašenje braka nepostojećim","poništaj braka","sporazum bračnih drugova","odluka matičara"],"correct":1},
      {"id":"oba03q11","question":"Protutužbu radi utvrđivanja da brak ne postoji u bračnom sporu može podnijeti:","options":["svaki srodnik bračnih drugova","Ministarstvo nadležno za poslove uprave","tuženi bračni drug","matičar koji je brak upisao u maticu"],"correct":2},
      {"id":"oba03q12","question":"Javnost u postupku o utvrđivanju postojanja braka je:","options":["dopuštena ako to zatraže stranke","dopuštena na raspravi","dopuštena uz odobrenje Hrvatskog zavoda za socijalni rad","isključena"],"correct":3},
      {"id":"oba03q13","question":"Treća pretpostavka za postojanje braka u građanskom obliku je da je brak sklopljen:","options":["pred matičarom","pred javnim bilježnikom","pred sudom","pred službenikom Hrvatskog zavoda za socijalni rad"],"correct":0}
    ],
    fillBlanks: [
      {"id":"oba03f01","sentence":"Za postojanje braka potrebno je da su nevjesta i ženik osobe _______ spola.","answer":"različita","hint":"Pridjev; navodi se u čl. 23. st. 1. t. 1."},
      {"id":"oba03f02","sentence":"Ako pretpostavka za postojanje braka nije ispunjena, ne nastaju _______ učinci braka.","answer":"pravni","hint":"Pridjev; učinci po pravu."},
      {"id":"oba03f03","sentence":"Tužbu radi utvrđivanja postojanja braka može podnijeti svaka osoba koja za to ima pravni _______.","answer":"interes","hint":"Imenica; opravdan razlog za zaštitu."},
      {"id":"oba03f04","sentence":"Uz osobe s pravnim interesom, tužbu za utvrđivanje postojanja braka može podnijeti Hrvatski zavod za _______ rad.","answer":"socijalni","hint":"Pridjev uz riječ „rad“; naziv iz 2023."},
      {"id":"oba03f05","sentence":"Bračni sporovi pokreću se _______.","answer":"tužbom","hint":"Ne prijedlogom ni zahtjevom."},
      {"id":"oba03f06","sentence":"U bračnom sporu javnost je _______.","answer":"isključena","hint":"Pridjev ženskog roda; načelo iz čl. 351."},
      {"id":"oba03f07","sentence":"Bračni drug može na tužbu odgovoriti _______ radi utvrđivanja da brak ne postoji.","answer":"protutužbom","hint":"Tužba tuženika protiv tužitelja."}
    ],
    learn: {
      id: "oba03lrn",
      title: "Pretpostavke za postojanje braka",
      content: `<h3>Pretpostavke za postojanje braka (čl. 23.)</h3>
<p>ObZ razlikuje dvije razine zahtjeva za brak. <strong>Pretpostavke za postojanje</strong> (čl. 23.) su minimum bez kojeg brak uopće ne nastaje. <strong>Pretpostavke za valjanost</strong> (čl. 25. do 28.) važne su za to može li se postojeći brak poništiti. Za <strong>postojanje braka</strong> potrebno je:</p>
<ol>
<li>da su nevjesta i ženik osobe <strong>različita spola</strong>,</li>
<li>da su nevjesta i ženik <strong>izjavili svoj pristanak</strong> za sklapanje braka,</li>
<li>da je brak u <strong>građanskom obliku sklopljen pred matičarom</strong>, ili da je brak u <strong>vjerskom obliku</strong> sklopljen prema čl. 13. st. 3. i čl. 20. st. 1. i 4. ObZ-a (pred službenikom vjerske zajednice koja s RH ima uređene pravne odnose, uz potvrdu matičara koja vrijedi tri mjeseca).</li>
</ol>
<p>Pretpostavke su <strong>kumulativne</strong>. Ako u vrijeme sklapanja braka nije bila ispunjena <strong>ijedna</strong> od njih, <strong>ne nastaju pravni učinci braka</strong> (čl. 23. st. 2.), pa se takav „brak“ naziva nepostojećim.</p>
<table>
<thead><tr><th>Pretpostavka</th><th>Veza s drugim odredbama</th></tr></thead>
<tbody>
<tr><td>različit spol</td><td>čl. 12.: brak je životna zajednica žene i muškarca</td></tr>
<tr><td>izjava pristanka</td><td>čl. 19. st. 4.: brak je sklopljen kad nevjesta i ženik izjave pristanak</td></tr>
<tr><td>propisani oblik i tijelo</td><td>čl. 13.: matičar ili službenik vjerske zajednice (uz potvrdu matičara)</td></tr>
</tbody>
</table>
<p>Primjer: obred sklapanja braka u vjerskom obliku obavljen <strong>bez izjave pristanka</strong> nevjeste i ženika nije obred koji bi stvorio postojeći brak, nego <strong>nepostojeći brak</strong>. Slično bi bilo i kad bi „brak“ sklopila dvije osobe istog spola ili kad bi ga „sklopila“ osoba koja nije matičar niti ovlašteni službenik vjerske zajednice.</p>

<h3>Postojanje i valjanost: razlika</h3>
<table>
<thead><tr><th></th><th>Nepostojeći brak</th><th>Nevaljan brak</th></tr></thead>
<tbody>
<tr><td>Povreda</td><td>pretpostavki za <strong>postojanje</strong> (čl. 23.)</td><td>pretpostavki za <strong>valjanost</strong> (čl. 25. do 28.)</td></tr>
<tr><td>Učinci</td><td>ne nastaju pravni učinci braka</td><td>brak postoji i ima učinke dok se ne poništi</td></tr>
<tr><td>Postupak</td><td>tužba radi utvrđivanja da brak ne postoji</td><td>tužba radi poništaja braka (čl. 29.)</td></tr>
<tr><td>Prestanak braka</td><td>nije osnova prestanka; brak nikad nije nastao</td><td>poništaj je osnova prestanka (čl. 47.)</td></tr>
</tbody>
</table>
<p>Pretpostavke za valjanost su: <strong>punoljetnost</strong> (čl. 25.), <strong>poslovna sposobnost i sposobnost za rasuđivanje</strong> (čl. 26.), <strong>nepostojanje srodstva</strong> (čl. 27., uključujući srodstvo nastalo posvojenjem) i <strong>nepostojanje braka ili životnog partnerstva</strong> osoba istog spola (čl. 28.). Brak sklopljen protivno njima nije valjan i primjenjuju se odredbe o <strong>poništaju braka</strong> (čl. 29.). Primjerice, brak osoba u trećem stupnju pobočne loze srodstva po posvojenju (dijete i brat ili sestra posvojitelja) obuhvaćen je čl. 27. st. 1. i 2., pa se poništava, a ne proglašava nepostojećim.</p>
<p>Prema čl. 47. st. 1. brak, bez obzira na oblik, prestaje <strong>smrću</strong> bračnog druga, <strong>proglašenjem nestalog umrlim</strong>, <strong>poništajem</strong> ili <strong>razvodom</strong>. Proglašenje braka nepostojećim nije među tim osnovama.</p>

<h3>Utvrđivanje postojanja braka (čl. 24.)</h3>
<p>Pravo na tužbu radi utvrđivanja <strong>postoji li brak ili ne postoji</strong> ima <strong>svaka osoba koja za to ima pravni interes</strong> te <strong>Hrvatski zavod za socijalni rad</strong>. (U starijim tekstovima i skriptama umjesto toga stoji „centar za socijalnu skrb“; prema važećem zakonu mjerodavan je Hrvatski zavod za socijalni rad.)</p>
<table>
<thead><tr><th>Tko može tužiti</th><th>Napomena</th></tr></thead>
<tbody>
<tr><td>osoba s <strong>pravnim interesom</strong></td><td>npr. bračni drug, nasljednik, treća osoba čija prava ovise o tome postoji li brak</td></tr>
<tr><td><strong>Hrvatski zavod za socijalni rad</strong></td><td>u postupku ima položaj <strong>stranke</strong> (čl. 354.)</td></tr>
</tbody>
</table>

<h3>Postupak pred sudom</h3>
<p>Postupak se vodi prema osmom dijelu ObZ-a kao <strong>bračni spor</strong> (parnični postupak) i općim odredbama o bračnim sporovima:</p>
<ul>
<li>pokreće se <strong>tužbom</strong> (čl. 369. st. 1.),</li>
<li>pravo na tužbu <strong>nije ograničeno rokom</strong>, osim ako ObZ nije drukčije odredio (čl. 369. st. 2.); za utvrđivanje (ne)postojanja braka ObZ ne propisuje rok,</li>
<li>punomoćnik u punomoći mora izričito navesti koju tužbu može podnijeti (čl. 370.),</li>
<li>tuženik može podnijeti <strong>protutužbu</strong> radi utvrđivanja da brak ne postoji ili radi poništaja braka; o tužbi i protutužbi odlučuje se u pravilu jednom presudom, a protutužba se može podnijeti i kad je za tužbu rok istekao (čl. 371.),</li>
<li>ne primjenjuju se odredbe ZPP-a o odgovoru na tužbu i pripremnom ročištu (čl. 372.),</li>
<li>revizija protiv drugostupanjske presude nije dopuštena, a protiv pravomoćne presude kojom se utvrđuje da brak ne postoji nisu dopušteni izvanredni pravni lijekovi (čl. 373.),</li>
<li>u statusnim stvarima stranke se ne mogu odreći zahtjeva, priznati zahtjev niti se nagoditi; <strong>sud ne može donijeti presudu na temelju priznanja ili odricanja, zbog ogluhe niti zbog izostanka</strong> (čl. 349.), a sud po službenoj dužnosti može utvrđivati i činjenice koje stranke nisu iznijele (istražno načelo, čl. 350.),</li>
<li><strong>javnost je isključena</strong> (čl. 351.).</li>
</ul>
<p>Pitanje postoji li brak može se pojaviti i <strong>prethodno</strong> u drugom postupku. U postupku poništaja braka zbog prijašnjeg braka postojanje prijašnjeg braka dokazuje se izvatkom iz matice vjenčanih ili drugom javnom ispravom. Ako stranka to ne može dokazati, sud <strong>prekida postupak</strong> i upućuje je da u određenom roku pokrene parnicu radi utvrđivanja postoji li brak (čl. 378.). Ako parnica ne bude pokrenuta, smatra se da je tužba povučena (kad je upućen tužitelj), odnosno da je tuženik odustao od tvrdnje da prijašnji brak ne postoji (kad je upućen tuženik).</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li>koje su pretpostavke za <em>postojanje</em> braka (različit spol, pristanak, oblik i tijelo),</li>
<li>što se događa ako vjerski obred bude obavljen bez izjave pristanka (<em>brak ne postoji</em>),</li>
<li>tko ima pravo na tužbu radi utvrđivanja postoji li brak (<em>osoba s pravnim interesom i Hrvatski zavod za socijalni rad</em>),</li>
<li>je li proglašenje braka nepostojećim osnova prestanka braka (<em>nije</em>),</li>
<li>koje se sankcije primjenjuju na brak sklopljen među zabranjenim srodnicima (<em>poništaj braka</em>),</li>
<li>jesu li bračni sporovi vremenski ograničeni (<em>općenito nisu, osim ako zakon izričito određuje rok</em>).</li>
</ul>`
    }
  },

  valjanostPonistaj: {
    id: "oba04cat",
    name: "Pretpostavke za valjanost braka i poništaj braka",
    icon: "fa-ban",
    color: "#b45309",
    flashcards: [
      {"id":"oba04c01","question":"Koje su pretpostavke za valjanost braka?","answer":"Punoljetnost, poslovna sposobnost i sposobnost za rasuđivanje, nepostojanje srodstva te nepostojanje braka ili životnog partnerstva.","explanation":"Četiri pretpostavke uređene su člancima 25. do 28. ObZ-a; nedostatak neke od njih čini brak nevaljanim."},
      {"id":"oba04c02","question":"Što je posljedica braka sklopljenog protivno čl. 25. do 28. ObZ-a?","answer":"Takav brak nije valjan i na njega se primjenjuju odredbe o poništaju braka.","explanation":"Čl. 29. ObZ-a. Nevaljan brak postoji i proizvodi učinke sve dok sud pravomoćno ne odluči o poništaju."},
      {"id":"oba04c03","question":"Koja je opća dobna granica za sklapanje braka?","answer":"Brak ne može sklopiti osoba koja nije navršila osamnaest godina života.","explanation":"Čl. 25. st. 1. ObZ-a: pretpostavka punoljetnosti."},
      {"id":"oba04c04","question":"Kada se iznimno može sklopiti brak prije osamnaeste godine?","answer":"Kad sud dopusti osobi s navršenih šesnaest godina jer je mentalno i tjelesno zrela za brak i to je u skladu s njezinom dobrobiti.","explanation":"Čl. 25. st. 2. ObZ-a. Dopuštenje daje sud, a ne matičar ni roditelji."},
      {"id":"oba04c05","question":"U kojem postupku sud dopušta brak osobi mlađoj od osamnaest godina?","answer":"U izvanparničnom postupku.","explanation":"Čl. 25. st. 2. ObZ-a; mjesno je nadležan sud opće mjesne nadležnosti za predlagatelja (čl. 451.)."},
      {"id":"oba04c06","question":"Može li brak sklopiti osoba nesposobna za rasuđivanje?","answer":"Ne. Osoba nesposobna za rasuđivanje ne može sklopiti brak.","explanation":"Čl. 26. st. 1. ObZ-a. Razlikuje se od lišenja poslovne sposobnosti, koje zahtijeva sudsku odluku."},
      {"id":"oba04c07","question":"Kako brak sklapa osoba lišena poslovne sposobnosti u davanju izjava koje se odnose na osobna stanja?","answer":"Uz odobrenje skrbnika.","explanation":"Čl. 26. st. 2. ObZ-a; poslovna sposobnost se promatra samo u dijelu osobnih stanja."},
      {"id":"oba04c08","question":"Što ako skrbnik odbije odobriti brak osobi lišenoj poslovne sposobnosti u osobnim stanjima?","answer":"Ta osoba može sudu podnijeti prijedlog za odobrenje sklapanja braka.","explanation":"Čl. 26. st. 3. i čl. 450. st. 1. ObZ-a; prijedlog podnosi samostalno."},
      {"id":"oba04c09","question":"Što sud utvrđuje pri dopuštenju braka osobi lišenoj poslovne sposobnosti?","answer":"Da je sposobna shvatiti značenje braka i obveza iz njega te da je brak u skladu s njezinom dobrobiti.","explanation":"Čl. 450. st. 2. i 3. ObZ-a: prije odluke pribavlja mišljenje skrbnika i Hrvatskog zavoda za socijalni rad."},
      {"id":"oba04c10","question":"Je li valjan brak koji osoba lišena poslovne sposobnosti u osobnim stanjima sklopi bez odobrenja skrbnika ili suda?","answer":"Nije valjan; na njega se primjenjuju odredbe o poništaju braka.","explanation":"Čl. 26. i 29. ObZ-a; ispitno pitanje „u kojem je dijelu valjan brak osobe lišene poslovne sposobnosti“."},
      {"id":"oba04c11","question":"Koji srodnici međusobno ne mogu sklopiti brak?","answer":"Krvni srodnici u ravnoj lozi te u pobočnoj lozi brat i sestra, polubrat i polusestra, dijete s bratom ili sestrom svog roditelja i djeca braće i sestara.","explanation":"Čl. 27. st. 1. ObZ-a; vrijedi i za polusestre i polubraću."},
      {"id":"oba04c12","question":"Vrijedi li zabrana braka među srodnicima i za srodstvo po posvojenju?","answer":"Da, primjenjuje se i na odnose nastale posvojenjem.","explanation":"Čl. 27. st. 2. ObZ-a; brak posvojenih srodnika u zabranjenom stupnju nije valjan."},
      {"id":"oba04c13","question":"Tko ne može sklopiti brak zbog pretpostavke nepostojanja braka?","answer":"Osoba koja je u braku ili u registriranom životnom partnerstvu osoba istog spola.","explanation":"Čl. 28. ObZ-a; zabrana dvobračnosti i istodobnosti braka i partnerstva."},
      {"id":"oba04c14","question":"Tko može podnijeti tužbu radi poništaja braka?","answer":"Bračni drug, Hrvatski zavod za socijalni rad i osoba koja ima pravni interes.","explanation":"Čl. 49. st. 1. ObZ-a."},
      {"id":"oba04c15","question":"Tko još ima pravo tužbe kad je brak sklopljen protivno čl. 25. (maloljetnost)?","answer":"Roditelji maloljetnika.","explanation":"Čl. 49. st. 2. ObZ-a; uz osobe iz st. 1."},
      {"id":"oba04c16","question":"Koji su rokovi za tužbu radi poništaja braka zbog maloljetnosti?","answer":"Ne može se podnijeti nakon osamnaestog rođendana; maloljetni bračni drug može tužiti u roku od jedne godine od punoljetnosti.","explanation":"Čl. 374. st. 1. i 2. ObZ-a."},
      {"id":"oba04c17","question":"Koji su rokovi za tužbu radi poništaja braka zbog lišenja poslovne sposobnosti?","answer":"Tužba se ne može podnijeti nakon pravomoćnosti odluke o vraćanju poslovne sposobnosti; sam bračni drug može i unutar jedne godine od nje.","explanation":"Čl. 375. st. 2. i 3. ObZ-a; riječ je o poslovnoj sposobnosti u davanju izjava o osobnim stanjima."},
      {"id":"oba04c18","question":"Kada sud mora odbiti tužbu zbog prijašnjeg braka ili životnog partnerstva?","answer":"Ako su prijašnji brak ili registrirano životno partnerstvo prestali do zaključenja glavne rasprave.","explanation":"Čl. 376. ObZ-a; nedostatak je tada otklonjen prije presude."},
      {"id":"oba04c19","question":"Kada sud može odbiti tužbeni zahtjev za poništaj braka iako je pretpostavka bila povrijeđena?","answer":"Ako je osoba starija od šesnaest godina sklopila brak bez dopuštenja suda, a to je u skladu s njezinom dobrobiti.","explanation":"Čl. 374. st. 3. ObZ-a; slično čl. 375. st. 1. za osobu lišenu poslovne sposobnosti."},
      {"id":"oba04c20","question":"Može li se protutužbom tražiti poništaj kad je rok za tužbu istekao?","answer":"Da, protutužba se može podnijeti i zbog razloga zbog kojih tužba zbog isteka roka ne bi bila moguća.","explanation":"Čl. 371. st. 3. ObZ-a; o tužbi i protutužbi u pravilu se odlučuje jednom presudom."},
      {"id":"oba04c21","question":"Kako se dokazuje prijašnji brak ili životno partnerstvo u postupku poništaja?","answer":"Izvatkom iz matice vjenčanih, odnosno iz registra životnog partnerstva, ili drugom odgovarajućom javnom ispravom.","explanation":"Čl. 378. ObZ-a; ako nije moguće, sud prekida postupak i upućuje stranku na parnicu o postojanju braka."}
    ],
    quiz: [
      {"id":"oba04q01","question":"Opća dobna granica za sklapanje braka prema ObZ-u iznosi:","options":["osamnaest godina","šesnaest godina","dvadeset i jednu godinu","četrnaest godina"],"correct":0},
      {"id":"oba04q02","question":"Sud može dopustiti brak osobi koja je navršila šesnaest godina ako utvrdi da je:","options":["trudna ili već ima dijete s osobom s kojom se želi vjenčati","mentalno i tjelesno zrela te je brak u skladu s njezinom dobrobiti","pristanak dali oba roditelja, a potpisi su ovjereni kod javnog bilježnika","zaposlena i ima vlastiti izvor prihoda dovoljan za uzdržavanje obitelji"],"correct":1},
      {"id":"oba04q03","question":"Dopuštenje za brak osobi mlađoj od osamnaest godina daje se u:","options":["upravnom postupku pred matičarom","parničnom postupku pred općinskim sudom","izvanparničnom postupku","ovršnom postupku"],"correct":2},
      {"id":"oba04q04","question":"Osoba lišena poslovne sposobnosti u davanju izjava koje se odnose na osobna stanja može sklopiti brak:","options":["bez ikakvih ograničenja","uz odobrenje roditelja","samo uz odobrenje Hrvatskog zavoda za socijalni rad","uz odobrenje skrbnika"],"correct":3},
      {"id":"oba04q05","question":"Brak koji bez odobrenja skrbnika odnosno dopuštenja suda sklopi osoba lišena poslovne sposobnosti u osobnim stanjima je:","options":["nevaljan, uz primjenu odredbi o poništaju","nepostojeći, pa se ne mora poništavati","valjan, ali ga skrbnik naknadno može opozvati","valjan sve do pravomoćnosti odluke o razvodu"],"correct":0},
      {"id":"oba04q06","question":"Zabrana sklapanja braka među srodnicima primjenjuje se i na:","options":["tazbinsko srodstvo","srodstvo po posvojenju","duhovno srodstvo","srodstvo iznad četvrtog stupnja"],"correct":1},
      {"id":"oba04q07","question":"Koji od navedenih parova ne smije međusobno sklopiti brak zbog srodstva?","options":["pastorak i maćeha nakon razvoda roditelja","kum i kumče (duhovno srodstvo)","dijete i polubrat njegova roditelja","bivši zet i bivša punica"],"correct":2},
      {"id":"oba04q08","question":"Brak ne može sklopiti osoba koja je u braku ili u:","options":["izvanbračnoj zajednici koja traje dulje od tri godine","zarukama pred službenikom vjerske zajednice","životnoj zajednici s djetetom bez upisa u maticu","registriranom životnom partnerstvu osoba istog spola"],"correct":3},
      {"id":"oba04q09","question":"Osim bračnog druga, tužbu radi poništaja braka mogu podnijeti:","options":["Hrvatski zavod za socijalni rad i osoba s pravnim interesom","državni odvjetnik i matičar koji je upisao brak u maticu","samo roditelji i skrbnici oba bračna druga, ali zajedno i u istom roku","svaka punoljetna osoba, čak i bez ikakvog pravnog interesa za brak"],"correct":0},
      {"id":"oba04q10","question":"Bračni drug koji je u vrijeme sklapanja braka bio maloljetan može podnijeti tužbu radi poništaja braka u roku od:","options":["tri mjeseca od dana sklapanja braka","jedne godine od punoljetnosti","tri godine od dana njegove punoljetnosti","dvije godine od dana sklapanja braka"],"correct":1},
      {"id":"oba04q11","question":"Ako su prijašnji brak ili životno partnerstvo prestali do zaključenja glavne rasprave, sud će:","options":["poništiti brak unatoč prestanku","prekinuti postupak do pravomoćnosti razvoda","odbiti tužbeni zahtjev radi poništaja braka","proglasiti brak nepostojećim"],"correct":2},
      {"id":"oba04q12","question":"Bračni drug lišen poslovne sposobnosti u osobnim stanjima može tužiti radi poništaja braka i unutar roka od:","options":["tri mjeseca od dana sklapanja braka s trećom osobom","šest mjeseci od pravomoćnosti odluke o lišenju sposobnosti","jedne godine od dana njegova rođenja u matici rođenih","jedne godine od pravomoćne odluke o povratu sposobnosti"],"correct":3},
      {"id":"oba04q13","question":"Koja se obiteljskopravna sankcija primjenjuje na brak osoba u trećem stupnju pobočne loze srodstva po posvojenju?","options":["poništaj braka","proglašenje braka nepostojećim","raskid posvojenja","nikakva, brak je valjan"],"correct":0}
    ],
    fillBlanks: [
      {"id":"oba04f01","sentence":"Brak ne može sklopiti osoba koja nije navršila _______ godina života.","answer":"osamnaest","hint":"Opća dobna granica punoljetnosti; iznimka je 16."},
      {"id":"oba04f02","sentence":"Dopuštenje za brak osobi koja je navršila šesnaest godina daje u izvanparničnom postupku _______.","answer":"sud","hint":"Ne matičar i ne roditelji."},
      {"id":"oba04f03","sentence":"Brak sklopljen protivno pretpostavkama valjanosti nije valjan i primjenjuju se odredbe o _______ braka.","answer":"poništaju","hint":"Sudska odluka koja ukida nevaljan brak."},
      {"id":"oba04f04","sentence":"Tužbu radi poništaja braka može podnijeti bračni drug, Hrvatski zavod za socijalni rad i osoba koja ima pravni _______.","answer":"interes","hint":"Treća skupina tužitelja, treba je dokazati."},
      {"id":"oba04f05","sentence":"Bračni drug koji je bio maloljetan može tužiti u roku od jedne godine od dana _______.","answer":"punoljetnosti","hint":"Trenutak kad navrši osamnaest godina."},
      {"id":"oba04f06","sentence":"Brak ne mogu međusobno sklopiti krvni srodnici u _______ lozi.","answer":"ravnoj","hint":"Npr. roditelj i dijete, djed i unuka."},
      {"id":"oba04f07","sentence":"Osoba lišena poslovne sposobnosti u osobnim stanjima brak može sklopiti uz odobrenje _______.","answer":"skrbnika","hint":"Zakonski zastupnik štićenika."},
      {"id":"oba04f08","sentence":"Sud će odbiti tužbeni zahtjev ako su prijašnji brak ili partnerstvo prestali do zaključenja glavne _______.","answer":"rasprave","hint":"Završni dio parničnog postupka prije presude."}
    ],
    learn: {
      id: "oba04lrn",
      title: "Pretpostavke za valjanost braka i poništaj braka",
      content: `<h3>Valjanost braka u sustavu pretpostavki</h3>
<p>Obiteljski zakon razlikuje tri razine „ispravnosti“ braka. <strong>Pretpostavke za postojanje</strong> (različit spol, izjava o pristanku, sklapanje pred ovlaštenom osobom) obrađuju se zasebno; nedostatak neke od njih znači da brak <em>ne postoji</em>. <strong>Pretpostavke za valjanost</strong> uređene su člancima 25. do 28. ObZ-a. Brak koji ih ne ispunjava postoji, ali <em>nije valjan</em>, pa se na njega primjenjuju odredbe o poništaju braka (čl. 29.). Treća razina je prestanak braka razvodom, smrću ili proglašenjem nestalog umrlim.</p>
<p>Ključna razlika: nevaljan brak <strong>proizvodi učinke sve dok sud pravomoćno ne odluči o poništaju</strong>. Za razliku od nepostojećeg braka, ovdje je potrebna sudska odluka.</p>

<h3>Četiri pretpostavke valjanosti</h3>
<table>
<thead><tr><th>Pretpostavka</th><th>Članak</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Punoljetnost</td><td>25.</td><td>Brak ne može sklopiti osoba mlađa od 18 godina; iznimno uz sudsko dopuštenje od navršenih 16 godina</td></tr>
<tr><td>Poslovna sposobnost i sposobnost za rasuđivanje</td><td>26.</td><td>Osoba nesposobna za rasuđivanje ne može sklopiti brak; osoba lišena poslovne sposobnosti u osobnim stanjima samo uz odobrenje skrbnika</td></tr>
<tr><td>Nepostojanje srodstva</td><td>27.</td><td>Zabrana braka krvnih srodnika u ravnoj lozi i određenih srodnika u pobočnoj lozi; vrijedi i za posvojenje</td></tr>
<tr><td>Nepostojanje braka odnosno životnog partnerstva</td><td>28.</td><td>Ne može sklopiti brak osoba u braku ili u registriranom životnom partnerstvu osoba istog spola</td></tr>
</tbody>
</table>

<h3>Punoljetnost i iznimka od šesnaest godina</h3>
<p>Opće je pravilo da brak ne može sklopiti osoba koja nije navršila <strong>osamnaest godina</strong> života. Iznimka: sud u <strong>izvanparničnom postupku</strong> može dopustiti brak osobi koja je navršila <strong>šesnaest godina</strong>, ali samo ako utvrdi dva uvjeta zajedno: da je osoba <em>mentalno i tjelesno zrela</em> za brak i da je sklapanje braka u skladu s <em>dobrobiti te osobe</em>. Dopuštenje ne daje matičar niti roditelji.</p>
<ul>
<li>Mjesno je nadležan sud koji je opće mjesno nadležan za osobu koja je podnijela prijedlog (čl. 451.).</li>
<li>Žalbu protiv rješenja kojim se odbija prijedlog mogu podnijeti samo maloljetna osoba i osoba s kojom namjerava sklopiti brak.</li>
<li>Žalbu protiv rješenja kojim se dopušta brak maloljetniku mogu podnijeti njegovi roditelji, odnosno skrbnik i Hrvatski zavod za socijalni rad (čl. 452.).</li>
</ul>

<h3>Poslovna sposobnost i sposobnost za rasuđivanje</h3>
<p>Dva su odvojena pravila. Prvo, <strong>osoba nesposobna za rasuđivanje</strong> ne može sklopiti brak (čl. 26. st. 1.); tu nije potrebna sudska odluka o lišenju, nego se prosuđuje stvarna sposobnost u trenutku sklapanja. Drugo, <strong>osoba lišena poslovne sposobnosti u davanju izjava koje se odnose na osobna stanja</strong> može sklopiti brak <em>uz odobrenje skrbnika</em> (st. 2.). Zakon promatra poslovnu sposobnost samo u dijelu osobnih stanja, a ne u cijelosti.</p>
<p>Ako skrbnik odbije dati odobrenje, ta osoba može sudu podnijeti <strong>prijedlog za odobrenje sklapanja braka</strong> (st. 3. i čl. 450.). Prijedlog podnosi samostalno. Sud prije odluke pribavlja mišljenje skrbnika i Hrvatskog zavoda za socijalni rad te donosi rješenje o dopuštenju ako utvrdi da je osoba <em>sposobna shvatiti značenje braka i obveza koje iz njega proizlaze</em> i da je brak u skladu s njezinom dobrobiti.</p>
<p>Žalbu protiv odbijajućeg rješenja mogu podnijeti osoba lišena poslovne sposobnosti i osoba s kojom namjerava sklopiti brak, a protiv rješenja kojim se brak dopušta skrbnik i Hrvatski zavod za socijalni rad.</p>

<h3>Nepostojanje srodstva</h3>
<p>Brak ne mogu međusobno sklopiti:</p>
<ul>
<li><strong>krvni srodnici u ravnoj lozi</strong> (roditelj i dijete, djed i unuk, bez obzira na stupanj),</li>
<li>u pobočnoj lozi: <strong>brat i sestra, polubrat i polusestra</strong>,</li>
<li><strong>dijete sa sestrom ili polusestrom, odnosno bratom ili polubratom svojega roditelja</strong> (treći stupanj pobočne loze),</li>
<li><strong>djeca sestara i braće</strong> te polusestara i polubraće.</li>
</ul>
<p>Zabrana se primjenjuje i na <strong>odnose nastale posvojenjem</strong> (st. 2.). Tazbinsko srodstvo i duhovno srodstvo (kumstvo) zakon ne spominje kao zapreku.</p>

<h3>Nepostojanje braka i životnog partnerstva</h3>
<p>Brak ne može sklopiti osoba koja je <strong>u braku</strong> ili u <strong>životnom partnerstvu osoba istog spola koje je registrirano</strong> sukladno posebnom propisu (čl. 28.). Time se štiti monogamni karakter braka i sprječava istodobnost braka i registriranog partnerstva. Prijašnji brak ili partnerstvo mogu prestati razvodom, smrću ili poništajem; to je posebno važno za rok i ishod postupka (v. čl. 376.).</p>

<h3>Poništaj braka</h3>
<p>Brak sklopljen protivno člancima 25. do 28. nije valjan, ali se nevaljanost može istaknuti samo <strong>tužbom radi poništaja</strong>. Poništaj je dio bračnih sporova (čl. 369.), pokreće se tužbom, a pravo na tužbu u bračnom sporu načelno nije ograničeno rokom, osim ako zakon drukčije odredi. Brak prestaje poništajem kad odluka suda postane <strong>pravomoćna</strong> (čl. 47. st. 2.).</p>

<h4>Tko može tužiti (čl. 49.)</h4>
<table>
<thead><tr><th>Ovlaštenik</th><th>Napomena</th></tr></thead>
<tbody>
<tr><td>Bračni drug</td><td>Svaki od bračnih drugova</td></tr>
<tr><td>Hrvatski zavod za socijalni rad</td><td>Javni interes; do 2023. zakon je govorio „centar za socijalnu skrb“</td></tr>
<tr><td>Osoba koja ima pravni interes</td><td>Mora dokazati interes</td></tr>
<tr><td>Roditelji maloljetnika</td><td>Samo kad je brak sklopljen protivno čl. 25. (maloljetnost)</td></tr>
</tbody>
</table>

<h4>Rokovi i posebna pravila (čl. 374. do 378.)</h4>
<table>
<thead><tr><th>Razlog</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Maloljetnost</td><td>Tužba se ne može podnijeti nakon što je maloljetnik u braku navršio 18 godina. Bračni drug koji je bio maloljetan može tužiti u roku od <strong>jedne godine od dana punoljetnosti</strong>. Sud može odbiti zahtjev ako je brak sklopila osoba starija od 16 godina bez dopuštenja suda, a to je u skladu s njezinom dobrobiti.</td></tr>
<tr><td>Lišenje poslovne sposobnosti</td><td>Sud može odbiti zahtjev ako je to u skladu s dobrobiti osobe. Tužba se ne može podnijeti nakon pravomoćnosti odluke o vraćanju poslovne sposobnosti u osobnim stanjima; sam bračni drug može tužiti i unutar <strong>jedne godine</strong> od te pravomoćnosti.</td></tr>
<tr><td>Prijašnji brak ili životno partnerstvo</td><td>Sud odbija zahtjev ako su prijašnji brak ili partnerstvo prestali do zaključenja glavne rasprave.</td></tr>
</tbody>
</table>
<p><strong>Nastavak postupka (čl. 377.):</strong> ako tužitelj umre, osobe koje ostvaruju pravo na nasljedstvo mogu nastaviti postupak radi utvrđivanja da je tužba bila osnovana, ali samo ako od smrti ostavitelja nije proteklo više od <strong>šest mjeseci</strong>; poslije toga zahtjev se može isticati samo u posebnom parničnom postupku.</p>
<p><strong>Dokazivanje (čl. 378.):</strong> prijašnji brak ili registrirano partnerstvo dokazuje se izvatkom iz matice vjenčanih odnosno registra životnog partnerstva ili drugom javnom ispravom. Ako stranka to ne može dokazati, sud prekida postupak i upućuje je u parnicu o postojanju braka; ako parnica ne bude pokrenuta u određenom roku, smatra se da je tužba povučena (za tužitelja) odnosno da je tuženik odustao od tvrdnje (za tuženika).</p>

<h4>Ostala postupovna pravila</h4>
<ul>
<li><strong>Punomoć</strong> (čl. 370.): kod tužbe za poništaj u punomoći se mora izričito navesti zbog kojeg se razloga tužba može podnijeti.</li>
<li><strong>Protutužba</strong> (čl. 371.): bračni drug koji je tužen može protutužbom tražiti da brak ne postoji ili poništaj, čak i ako bi rok za tužbu inače bio istekao; o tužbi i protutužbi odlučuje se u pravilu jednom presudom.</li>
<li><strong>Bez odgovora na tužbu i pripremnog ročišta</strong> (čl. 372.).</li>
<li><strong>Pravni lijekovi</strong> (čl. 373.): revizija protiv drugostupanjske presude u bračnom sporu nije dopuštena, a protiv pravomoćne presude o poništaju nisu dopušteni izvanredni pravni lijekovi.</li>
</ul>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>U kojem je dijelu valjan brak osobe lišene poslovne sposobnosti?</strong> Skripta odgovara da brak koji osoba lišena poslovne sposobnosti sklopi bez sudskog dopuštenja nije valjan i primjenjuju se odredbe o poništaju. Zakon dodaje da je dovoljno i odobrenje skrbnika, a sud odlučuje kad skrbnik odbije.</li>
<li><strong>Tko ima pravo na tužbu radi poništaja braka?</strong> Bračni drug, Hrvatski zavod za socijalni rad, osoba s pravnim interesom; kod maloljetnosti i roditelji.</li>
<li><strong>Koja se sankcija primjenjuje na brak sklopljen u trećem stupnju pobočne loze srodstva po posvojenju?</strong> Poništaj braka.</li>
<li><strong>Osoba u registriranom životnom partnerstvu sklopila je brak.</strong> Brak nije valjan i podliježe poništaju (skripta ga u jednom odgovoru naziva „nepostojećim“; zakon traži poništaj).</li>
<li><strong>Rokovi:</strong> godina dana od punoljetnosti; godina dana od pravomoćnosti odluke o vraćanju poslovne sposobnosti; do zaključenja glavne rasprave za prestanak prijašnjeg braka.</li>
</ul>`
    }
  },

  prestanakRazvod: {
    id: "oba05cat",
    name: "Prestanak braka i razvod",
    icon: "fa-heart-crack",
    color: "#7c3aed",
    flashcards: [
      {"id":"oba05c01","question":"Koji su osnovi prestanka braka?","answer":"Smrt bračnog druga, proglašenje nestalog bračnog druga umrlim, poništaj i razvod braka.","explanation":"Čl. 47. st. 1. ObZ-a; vrijedi bez obzira na oblik u kojem je brak sklopljen."},
      {"id":"oba05c02","question":"Kada brak prestaje poništajem ili razvodom?","answer":"Kad odluka suda o poništaju ili razvodu postane pravomoćna.","explanation":"Čl. 47. st. 2. ObZ-a; ne danom donošenja ni dostave presude."},
      {"id":"oba05c03","question":"Kada brak prestaje ako je nestali bračni drug proglašen umrlim?","answer":"Danom koji je pravomoćnom odlukom suda utvrđen kao dan smrti nestalog bračnog druga.","explanation":"Čl. 47. st. 3. ObZ-a; ne danom pravomoćnosti odluke."},
      {"id":"oba05c04","question":"Utječe li prestanak braka sklopljenog u vjerskom obliku na vjerske obveze?","answer":"Ne, obveze iz propisa vjerske zajednice pred kojom je brak sklopljen ostaju.","explanation":"Čl. 47. st. 4. ObZ-a; država uređuje samo građanske učinke prestanka."},
      {"id":"oba05c05","question":"Što je s prezimenom nakon poništaja ili razvoda?","answer":"Svaki prijašnji bračni drug može zadržati prezime koje je imao u trenutku prestanka braka.","explanation":"Čl. 48. ObZ-a; zadržavanje je pravo, a ne obveza."},
      {"id":"oba05c06","question":"Tko i kako može zahtijevati razvod braka?","answer":"Jedan bračni drug tužbom, a oba bračna druga prijedlogom za sporazumni razvod.","explanation":"Čl. 50. st. 1. ObZ-a; sporazumni razvod vodi se kao izvanparnični postupak."},
      {"id":"oba05c07","question":"Ima li osoba lišena poslovne sposobnosti pravo na tužbu radi razvoda?","answer":"Da, u dijelu koji se odnosi na osobna stanja; sud odlučuje hoće li joj dopustiti daljnje radnje u postupku.","explanation":"Čl. 50. st. 2. i čl. 364. ObZ-a; prije odluke traži se mišljenje Hrvatskog zavoda za socijalni rad."},
      {"id":"oba05c08","question":"Kada muž nema pravo na tužbu radi razvoda?","answer":"Za vrijeme trudnoće žene te sve dok njihovo dijete ne navrši godinu dana života.","explanation":"Čl. 50. st. 3. ObZ-a; ograničenje se odnosi samo na tužbu muža."},
      {"id":"oba05c09","question":"Koje su pravne osnove razvoda braka?","answer":"Sporazum bračnih drugova, teško i trajno poremećeni bračni odnosi ili protek godine dana od prestanka bračne zajednice.","explanation":"Čl. 51. ObZ-a; sud razvodi brak ako je ispunjena bilo koja od tri osnove."},
      {"id":"oba05c10","question":"O čemu se bračni drugovi mogu sporazumjeti kao o pravnim posljedicama razvoda?","answer":"O stanovanju i skrbi za dijete, uzdržavanju djeteta, imovinskim odnosima i uzdržavanju bračnog druga.","explanation":"Čl. 52. st. 1. ObZ-a; točke 1. i 2. čine sastavni dio plana o zajedničkoj roditeljskoj skrbi."},
      {"id":"oba05c11","question":"Što je plan o zajedničkoj roditeljskoj skrbi?","answer":"Pisani sporazum roditelja o načinu ostvarivanja zajedničke skrbi kad trajno ne žive u obiteljskoj zajednici.","explanation":"Čl. 106. st. 1. i 5. ObZ-a; sastavlja se samostalno, u savjetovanju ili u obiteljskoj medijaciji."},
      {"id":"oba05c12","question":"Što se mora detaljno urediti planom o zajedničkoj roditeljskoj skrbi?","answer":"Mjesto stanovanja, vrijeme s roditeljima, razmjena informacija, visina uzdržavanja i rješavanje budućih sporova.","explanation":"Čl. 106. st. 2. ObZ-a; pet obveznih sastojaka."},
      {"id":"oba05c13","question":"Što ako bračni drugovi ne sastave plan o zajedničkoj roditeljskoj skrbi?","answer":"Sud po službenoj dužnosti odlučuje o stanovanju, skrbi, osobnim odnosima i uzdržavanju djeteta u postupku razvoda tužbom.","explanation":"Čl. 53. i čl. 56. st. 3. ObZ-a; sud nije vezan ni prijedlogom bračnih drugova (st. 2.)."},
      {"id":"oba05c14","question":"Što moraju bračni drugovi sa zajedničkim maloljetnim djetetom prije razvoda?","answer":"Sudjelovati u obveznom savjetovanju prije pokretanja sudskog postupka radi razvoda.","explanation":"Čl. 54. st. 1. ObZ-a; provodi ga stručni tim Hrvatskog zavoda za socijalni rad (čl. 321.)."},
      {"id":"oba05c15","question":"Što moraju sastaviti drugovi s maloljetnim djetetom koji se razvode sporazumno?","answer":"Plan o zajedničkoj roditeljskoj skrbi.","explanation":"Čl. 54. st. 2. ObZ-a; ako ga ne sastave, mogu na prvi sastanak obiteljske medijacije (st. 3.)."},
      {"id":"oba05c16","question":"Koliko vrijedi izvješće o obveznom savjetovanju?","answer":"Šest mjeseci od dana kad je okončano savjetovanje.","explanation":"Čl. 324. st. 3. ObZ-a; starije izvješće sud ne prihvaća."},
      {"id":"oba05c17","question":"Što prilaže tužitelj koji ima maloljetno dijete s tuženim bračnim drugom?","answer":"Izvješće o obveznom savjetovanju; ako je starije od šest mjeseci, sud tužbu odbacuje.","explanation":"Čl. 379. ObZ-a; ako izvješće nedostaje, sud daje rok od osam dana, inače se tužba smatra povučenom."},
      {"id":"oba05c18","question":"Što podnose bračni drugovi s maloljetnim djetetom uz prijedlog za sporazumni razvod?","answer":"Izvješće o obveznom savjetovanju i plan o zajedničkoj roditeljskoj skrbi.","explanation":"Čl. 456. ObZ-a; za dopunu ili ispravak sud određuje rok od osam dana (čl. 458.)."},
      {"id":"oba05c19","question":"Što ako jedan drug odustane od prijedloga za sporazumni razvod, a drugi ostane pri zahtjevu?","answer":"Zahtjev se smatra tužbom radi razvoda i postupak se nastavlja po pravilima o bračnim sporovima.","explanation":"Čl. 453. st. 2. ObZ-a; slično čl. 369. st. 3. kad tuženi izričito ne osporava osnovanost tužbe."},
      {"id":"oba05c20","question":"Može li se tužba povući bez pristanka tuženika?","answer":"Da, dok postupak nije pravomoćno okončan; prijedlog za sporazumni razvod bračni drugovi mogu povući do pravomoćnosti.","explanation":"Čl. 381. i čl. 459. ObZ-a."},
      {"id":"oba05c21","question":"Jesu li protiv pravomoćne presude o razvodu dopušteni izvanredni pravni lijekovi?","answer":"Nisu, a revizija protiv drugostupanjske presude u bračnom sporu također nije dopuštena.","explanation":"Čl. 373. ObZ-a; za sporazumni razvod vrijedi čl. 460. st. 2."},
      {"id":"oba05c22","question":"Što se događa s razvodom kad umre bračni drug koji je tužio?","answer":"Nasljednici mogu nastaviti postupak radi utvrđivanja da je tužba bila osnovana, ako nije prošlo šest mjeseci od smrti.","explanation":"Čl. 380. ObZ-a; poslije roka samo u posebnoj parnici."}
    ],
    quiz: [
      {"id":"oba05q01","question":"Koji od navedenih NIJE osnov prestanka braka prema ObZ-u?","options":["smrt bračnog druga","proglašenje nestalog bračnog druga umrlim","poništaj ili razvod braka","odluka vjerske zajednice o prestanku"],"correct":3},
      {"id":"oba05q02","question":"Brak prestaje razvodom u trenutku kad:","options":["sud donese prvostupanjsku presudu o razvodu","odluka suda o razvodu postane pravomoćna","presuda bude dostavljena drugom bračnom drugu","bračni drugovi prestanu živjeti zajedno godinu dana"],"correct":1},
      {"id":"oba05q03","question":"Ako je nestali bračni drug proglašen umrlim, brak prestaje:","options":["danom donošenja odluke o proglašenju umrlim","danom pravomoćnosti odluke o proglašenju umrlim","danom utvrđenim u odluci kao dan smrti","istekom pet godina od nestanka"],"correct":2},
      {"id":"oba05q04","question":"Muž nema pravo na tužbu radi razvoda za vrijeme trudnoće žene te sve dok dijete ne navrši:","options":["šest mjeseci života","tri godine života","dvije godine života","godinu dana života"],"correct":3},
      {"id":"oba05q05","question":"Koja od navedenih NIJE pravna osnova razvoda braka po čl. 51. ObZ-a?","options":["krivnja jednog bračnog druga za prekid zajednice","oba bračna druga predlažu razvod na temelju sporazuma","bračni odnosi su teško i trajno poremećeni","od prestanka bračne zajednice protekla je godina dana"],"correct":0},
      {"id":"oba05q06","question":"Nakon razvoda braka svaki od bivših bračnih drugova:","options":["mora vratiti prezime koje je imao prije sklapanja braka","mora zadržati zajedničko prezime iz braka","mora se u roku od osam dana odlučiti za jedno prezime","može zadržati prezime iz trenutka prestanka braka"],"correct":3},
      {"id":"oba05q07","question":"Obvezno savjetovanje prije razvoda braka, kad postoji zajedničko maloljetno dijete, provodi:","options":["stručni tim Hrvatskog zavoda za socijalni rad","općinski sud kod kojeg se podnosi tužba","obiteljski medijator koji je upisan u popis medijatora","javni bilježnik koji sastavlja plan o zajedničkoj skrbi"],"correct":0},
      {"id":"oba05q08","question":"Izvješće o obveznom savjetovanju prije razvoda vrijedi:","options":["trideset dana od dana izdavanja izvješća","šest mjeseci od okončanja savjetovanja","tri mjeseca od okončanja savjetovanja","godinu dana od okončanja savjetovanja"],"correct":1},
      {"id":"oba05q09","question":"Ako tužitelj uz tužbu radi razvoda podnese izvješće o obveznom savjetovanju starije od šest mjeseci, sud će:","options":["prekinuti postupak i poslati ga ponovno na savjetovanje","prihvatiti tužbu uz opomenu tužitelju","odbaciti tužbu","pozvati tuženika da se izjasni o izvješću"],"correct":2},
      {"id":"oba05q10","question":"Ako izvješće o savjetovanju nije priloženo, sud poziva tužitelja da ga podnese u roku od:","options":["petnaest dana","trideset dana","tri dana","osam dana"],"correct":3},
      {"id":"oba05q11","question":"Uz prijedlog za sporazumni razvod bračni drugovi sa zajedničkim maloljetnim djetetom moraju podnijeti:","options":["izvješće o savjetovanju i plan o skrbi","samo plan o zajedničkoj roditeljskoj skrbi","samo izvješće o obveznom savjetovanju","samo potvrdu o prebivalištu djeteta"],"correct":0},
      {"id":"oba05q12","question":"Ako jedan bračni drug odustane od prijedloga za sporazumni razvod, a drugi ostane pri zahtjevu da se brak razvede:","options":["postupak se obustavlja bez daljnjih posljedica","zahtjev se smatra tužbom radi razvoda braka","sud odbacuje zahtjev kao nedopušten","brak se razvodi na temelju jednog prijedloga"],"correct":1},
      {"id":"oba05q13","question":"Koja je posljedica ako bračni drugovi ne sastave plan o zajedničkoj roditeljskoj skrbi, a razvod se vodi tužbom?","options":["razvod se odgađa dok plan ne bude potpisan","sud odbija tužbu kao preranu i upućuje na medijaciju","sud po službenoj dužnosti odlučuje o djetetu","dijete automatski stanuje s majkom do punoljetnosti"],"correct":2},
      {"id":"oba05q14","question":"Protiv rješenja kojim se sporazumno razvodi brak žalba se, među ostalim, može podnijeti zbog:","options":["nezadovoljstva visinom uzdržavanja koje je dogovoreno","činjenice da je jedan bračni drug promijenio mišljenje","preseljenja bračnih drugova nakon razvoda braka","pristanka na razvod danog u zabludi ili pod prisilom"],"correct":3}
    ],
    fillBlanks: [
      {"id":"oba05f01","sentence":"Brak prestaje razvodom kad odluka suda postane _______.","answer":"pravomoćna","hint":"Odluka protiv koje više nema redovnog pravnog lijeka."},
      {"id":"oba05f02","sentence":"Razvod može tužbom zahtijevati jedan bračni drug, a oba prijedlogom za _______ razvod braka.","answer":"sporazumni","hint":"Vrsta razvoda koja nije spor."},
      {"id":"oba05f03","sentence":"Obvezno savjetovanje provodi stručni tim Hrvatskog zavoda za _______ rad.","answer":"socijalni","hint":"Tijelo iz područja skrbi za obitelj."},
      {"id":"oba05f04","sentence":"Izvješće o obveznom savjetovanju vrijedi _______ mjeseci od okončanja savjetovanja.","answer":"šest","hint":"Dulje od tri mjeseca, kraće od godine dana."},
      {"id":"oba05f05","sentence":"Plan o zajedničkoj roditeljskoj skrbi je pisani _______ roditelja o načinu ostvarivanja skrbi.","answer":"sporazum","hint":"Akt koji nije presuda ni rješenje."},
      {"id":"oba05f06","sentence":"Svaki od prijašnjih bračnih drugova može zadržati _______ koje je imao u trenutku prestanka braka.","answer":"prezime","hint":"Dio osobnog imena."},
      {"id":"oba05f07","sentence":"Muž nema pravo na tužbu radi razvoda za vrijeme _______ žene.","answer":"trudnoće","hint":"Stanje prije rođenja djeteta."},
      {"id":"oba05f08","sentence":"Ako plan nije sastavljen, sud o djetetu odlučuje po _______ dužnosti.","answer":"službenoj","hint":"Bez prijedloga stranaka."}
    ],
    learn: {
      id: "oba05lrn",
      title: "Prestanak braka i razvod",
      content: `<h3>Prestanak braka</h3>
<p>Brak prestaje <strong>bez obzira na oblik u kojem je sklopljen</strong> (građanski ili vjerski) u četiri slučaja (čl. 47. st. 1. ObZ-a):</p>
<ul>
<li>smrću bračnog druga,</li>
<li>proglašenjem nestalog bračnog druga umrlim,</li>
<li>poništajem,</li>
<li>razvodom.</li>
</ul>
<p>Proglašenje braka nepostojećim nije osnov prestanka: nepostojeći brak nikad nije ni nastao.</p>

<h4>Vrijeme prestanka</h4>
<table>
<thead><tr><th>Osnov</th><th>Kad brak prestaje</th></tr></thead>
<tbody>
<tr><td>Smrt bračnog druga</td><td>Trenutkom smrti</td></tr>
<tr><td>Proglašenje nestalog umrlim</td><td>Danom koji je pravomoćnom odlukom suda utvrđen kao dan smrti nestalog bračnog druga</td></tr>
<tr><td>Poništaj ili razvod</td><td>Kad odluka suda postane pravomoćna</td></tr>
</tbody>
</table>
<p>Ako brak sklopljen u vjerskom obliku prestane poništajem ili razvodom, to <strong>ne utječe na obveze iz propisa vjerske zajednice</strong> pred kojom je sklopljen (st. 4.). Prezime: svaki od prijašnjih bračnih drugova <strong>može zadržati</strong> prezime koje je imao u trenutku prestanka braka (čl. 48.).</p>

<h3>Tko može zahtijevati razvod (čl. 50.)</h3>
<ul>
<li><strong>Tužbom</strong> jedan bračni drug.</li>
<li><strong>Prijedlogom za sporazumni razvod</strong> oba bračna druga.</li>
<li>Pravo na tužbu odnosno prijedlog ima i osoba lišena poslovne sposobnosti u dijelu koji se odnosi na osobna stanja. Sud će odlučiti hoće li joj dopustiti daljnje radnje u postupku (čl. 364.: dopušta ih ako je u stanju shvatiti značenje i posljedice radnji; traži se mišljenje Hrvatskog zavoda za socijalni rad).</li>
<li><strong>Ograničenje:</strong> muž nema pravo na tužbu radi razvoda za vrijeme trudnoće žene te sve dok njihovo dijete ne navrši godinu dana života. Ograničenje se odnosi samo na tužbu muža; sporazumni razvod i tužba žene nisu ograničeni.</li>
</ul>

<h3>Pravna osnova razvoda (čl. 51.)</h3>
<p>Sud će razvesti brak:</p>
<ol>
<li>ako oba bračna druga predlažu razvod na temelju sporazuma,</li>
<li>ako utvrdi da su bračni odnosi <strong>teško i trajno poremećeni</strong>, ili</li>
<li>ako je od prestanka bračne zajednice protekla <strong>godina dana</strong>.</li>
</ol>
<p>Zakon ne poznaje razvod zbog krivnje. Krivnja za raspad braka nije pretpostavka razvoda niti utječe na odluku o njemu.</p>

<h3>Sporazum o pravnim posljedicama razvoda (čl. 52.)</h3>
<table>
<thead><tr><th>Predmet sporazuma</th><th>Napomena</th></tr></thead>
<tbody>
<tr><td>Mjesto stanovanja djeteta, obiteljski dom, način ostvarivanja roditeljske skrbi, osobni odnosi s djetetom</td><td>Sastavni dio plana o zajedničkoj roditeljskoj skrbi</td></tr>
<tr><td>Uzdržavanje djeteta</td><td>Sastavni dio plana o zajedničkoj roditeljskoj skrbi</td></tr>
<tr><td>Uređenje imovinskih odnosa bračnih drugova</td><td>Uređuje se prema imovinskim odredbama</td></tr>
<tr><td>Uzdržavanje bračnog druga</td><td>Može se predložiti odobrenje sporazuma u izvanparničnom postupku</td></tr>
</tbody>
</table>

<h3>Plan o zajedničkoj roditeljskoj skrbi (čl. 106.)</h3>
<p>To je <strong>pisani sporazum roditelja</strong> o načinu ostvarivanja zajedničke roditeljske skrbi u okolnostima kad roditelji trajno ne žive u obiteljskoj zajednici. Roditelji ga mogu sastaviti samostalno, u postupku obveznog savjetovanja ili u postupku obiteljske medijacije. Planom se mora detaljno urediti:</p>
<ol>
<li>mjesto i adresa djetetova stanovanja,</li>
<li>vrijeme koje dijete provodi sa svakim roditeljem,</li>
<li>način razmjene informacija i davanja suglasnosti pri odlukama bitnim za dijete,</li>
<li>visina uzdržavanja koju plaća roditelj kod kojeg dijete ne stanuje,</li>
<li>način rješavanja budućih spornih pitanja.</li>
</ol>
<p>Roditelji su dužni upoznati dijete sa sadržajem plana i omogućiti mu da izrazi mišljenje prema dobi i zrelosti. Plan može steći svojstvo ovršne isprave odobravanjem suda u izvanparničnom postupku (čl. 107.).</p>

<h3>Razvod kad postoji maloljetno dijete</h3>
<ul>
<li><strong>Obvezno savjetovanje</strong> (čl. 54. st. 1.): bračni drugovi sa zajedničkim maloljetnim djetetom dužni su prije pokretanja sudskog postupka radi razvoda sudjelovati u obveznom savjetovanju (čl. 321. do 328.). Provodi ga stručni tim Hrvatskog zavoda za socijalni rad. Savjetovanje se ne provodi prema osobi lišenoj poslovne sposobnosti koja ne razumije postupak niti uz stručnu pomoć, osobi nesposobnoj za rasuđivanje te osobi nepoznatog prebivališta (čl. 326.).</li>
<li><strong>Plan o zajedničkoj roditeljskoj skrbi</strong> (st. 2.): ako se razvode sporazumno, dužni su ga sastaviti.</li>
<li><strong>Medijacija</strong> (st. 3.): ako ne sastave plan do završetka savjetovanja, <em>mogu</em> pristupiti prvom sastanku obiteljske medijacije, osim kad zakon medijaciju isključuje (čl. 332.). Medijacija se obrađuje u posebnoj kategoriji.</li>
<li><strong>Izvješće o savjetovanju</strong> vrijedi šest mjeseci od okončanja savjetovanja (čl. 324. st. 3.). Hrvatski zavod za socijalni rad dostavlja ga najkasnije u roku od šezdeset dana od primitka zahtjeva.</li>
<li><strong>Sud nije vezan</strong> prijedlogom bračnih drugova o stanovanju, skrbi, osobnim odnosima i uzdržavanju djeteta (čl. 56. st. 2.). Ako nisu predložili uređenje tih pitanja, sud po službenoj dužnosti odlučuje o njima (st. 3., čl. 53.).</li>
</ul>

<h3>Postupak radi razvoda tužbom</h3>
<ul>
<li><strong>Prilozi uz tužbu</strong> (čl. 379.): kad postoji zajedničko maloljetno dijete, tužitelj prilaže izvješće o obveznom savjetovanju. Izvješće starije od šest mjeseci znači <strong>odbacivanje tužbe</strong>. Ako izvješće nedostaje, sud određuje rok od <strong>osam dana</strong> i upozorava na posljedice; nepodnošenje znači da se tužba smatra povučenom, a ponovna tužba bez izvješća se odbacuje. Savjetovanje se ne zahtijeva u slučajevima iz čl. 326.</li>
<li><strong>Bez odgovora na tužbu i pripremnog ročišta</strong> (čl. 372.).</li>
<li><strong>Tuženik ne osporava</strong> osnovanost tužbe najkasnije do zaključenja glavne rasprave: smatra se da je podnesen prijedlog za sporazumni razvod (čl. 369. st. 3.).</li>
<li><strong>Povlačenje tužbe</strong> bez pristanka tuženika, dok postupak nije pravomoćno okončan (čl. 381.).</li>
<li><strong>Smrt tužitelja</strong>: nasljednici mogu nastaviti postupak radi utvrđivanja da je tužba bila osnovana, ako nije prošlo šest mjeseci od smrti; poslije toga samo u posebnoj parnici (čl. 380.).</li>
<li><strong>Pravni lijekovi</strong> (čl. 373.): revizija protiv drugostupanjske presude nije dopuštena; protiv pravomoćne presude o razvodu nema izvanrednih pravnih lijekova.</li>
</ul>

<h3>Sporazumni razvod (čl. 453. do 460.)</h3>
<ul>
<li>Vodi se kao <strong>izvanparnični postupak</strong> na prijedlog oba bračna druga.</li>
<li><strong>Mjesna nadležnost</strong>: sud na čijem području su bračni drugovi imali posljednje zajedničko prebivalište (čl. 455.).</li>
<li><strong>Prilozi</strong> (čl. 456.): uz zajedničko maloljetno dijete izvješće o obveznom savjetovanju i plan o zajedničkoj roditeljskoj skrbi. Izvješće starije od šest mjeseci znači odbacivanje prijedloga (čl. 457.). Nedostatke sud poziva ispraviti u roku od osam dana; inače se prijedlog smatra povučenim (čl. 458.).</li>
<li><strong>Odustanak jednog</strong> druga: ako drugi ostane pri zahtjevu, zahtjev se smatra tužbom radi razvoda (čl. 453. st. 2.).</li>
<li><strong>Povlačenje</strong>: prijedlog se može povući do pravomoćnosti (čl. 459.).</li>
<li><strong>Žalba</strong> (čl. 460.): zbog bitnih povreda odredbi parničnog postupka, zbog pristanka na razvod danog u bitnoj zabludi, pod prisilom ili prijevarom, ili ako nisu bile ispunjene pretpostavke iz zakona. Protiv pravomoćnog rješenja izvanredni pravni lijekovi nisu dopušteni.</li>
</ul>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Kada prestaje brak?</strong> Smrću bračnog druga, proglašenjem nestalog umrlim, poništajem ili razvodom.</li>
<li><strong>Kada prestaje brak poništajem ili razvodom?</strong> Kad odluka suda postane pravomoćna.</li>
<li><strong>Postoji li ograničenje prava na tužbu za razvod?</strong> Muž nema pravo na tužbu za vrijeme trudnoće žene i dok dijete ne navrši godinu dana.</li>
<li><strong>Pravne osnove razvoda:</strong> sporazum, teško i trajno poremećeni odnosi, godina dana od prestanka zajednice.</li>
<li><strong>Obvezno savjetovanje:</strong> postupak koji se provodi prije razvoda braka (uz zajedničko maloljetno dijete) i prije ostalih sudskih postupaka o roditeljskoj skrbi i osobnim odnosima.</li>
<li><strong>O čemu se bračni drugovi mogu sporazumjeti?</strong> Stanovanje i skrb za dijete, uzdržavanje djeteta, imovinski odnosi, uzdržavanje bračnog druga.</li>
</ul>`
    }
  },

  savjetovanjeMedijacija: {
    id: "oba06cat",
    name: "Obvezno savjetovanje i obiteljska medijacija",
    icon: "fa-comments",
    color: "#0369a1",
    flashcards: [
      {"id":"oba06c01","question":"Što je obvezno savjetovanje (čl. 321. ObZ-a)?","answer":"Oblik pomoći članovima obitelji da donesu sporazumne odluke o obiteljskim odnosima, uz posebnu brigu za odnose u kojima sudjeluje dijete.","explanation":"Postupak se provodi samo u slučajevima propisanim Zakonom (čl. 320. st. 1.); upozorava i na pravne posljedice nepostizanja sporazuma."},
      {"id":"oba06c02","question":"Tko provodi obvezno savjetovanje?","answer":"Stručni tim Hrvatskog zavoda za socijalni rad nadležnog prema prebivalištu, odnosno boravištu djeteta.","explanation":"Ili prema mjestu zadnjeg zajedničkog prebivališta bračnih ili izvanbračnih drugova (čl. 321. st. 2.)."},
      {"id":"oba06c03","question":"Tko i kako sudjeluje u obveznom savjetovanju?","answer":"Članovi obitelji sudjeluju osobno i bez punomoćnika.","explanation":"Čl. 321. st. 4. ObZ-a; savjetovanje se ne obavlja preko odvjetnika ni drugog zastupnika."},
      {"id":"oba06c04","question":"Kada se provodi obvezno savjetovanje (čl. 322.)?","answer":"Prije razvoda braka sa zajedničkim maloljetnim djetetom i prije ostalih sudskih postupaka o roditeljskoj skrbi i osobnim odnosima s djetetom.","explanation":"Dvije vrste savjetovanja; na ono radi uređenja skrbi nakon prestanka zajednice roditelja primjenjuju se pravila o savjetovanju prije razvoda."},
      {"id":"oba06c05","question":"Prije kojih se postupaka obvezno savjetovanje NE provodi (čl. 321. st. 3.)?","answer":"Prije pokretanja postupka ovrhe i osiguranja.","explanation":"Isto vrijedi za obiteljsku medijaciju (čl. 334. st. 2.), uz iznimku iz čl. 522. st. 2. ObZ-a."},
      {"id":"oba06c06","question":"Kako se pokreće obvezno savjetovanje (čl. 323.)?","answer":"Zahtjevom stranke Hrvatskom zavodu za socijalni rad, pisano ili usmeno na zapisnik; zavod zakazuje sastanak i poziva stranke.","explanation":"Odvojeni razgovori zakazuju se kod saznanja o obiteljskom nasilju, ako zajednički sastanak nije svrhovit ili to opravdano zahtijeva stranka."},
      {"id":"oba06c07","question":"Što sadrži izvješće o obveznom savjetovanju (čl. 324. st. 1.)?","answer":"Tko je sudjelovao, spremnost stranaka na sporazum, tko namjerava tužiti, upoznatost s posljedicama nesporazuma i tvrdnje o nasilju.","explanation":"Točka o upoznatosti s pravnim posljedicama odnosi se na savjetovanje prije razvoda (plan o zajedničkoj roditeljskoj skrbi, čl. 327.)."},
      {"id":"oba06c08","question":"Do kada se strankama dostavlja izvješće o obveznom savjetovanju?","answer":"Najkasnije u 60 dana od zahtjeva (prije razvoda), odnosno u 30 dana (prije ostalih postupaka o skrbi i osobnim odnosima).","explanation":"Dostava je osobna (čl. 324. st. 2. ObZ-a)."},
      {"id":"oba06c09","question":"Koliko vrijedi izvješće o obveznom savjetovanju?","answer":"Šest mjeseci od dana kad je savjetovanje okončano.","explanation":"Tužba uz koju je priloženo starije izvješće odbacuje se (čl. 324. st. 3. i čl. 379. st. 2.)."},
      {"id":"oba06c10","question":"Koji je sadržaj obveznog savjetovanja prije razvoda braka (čl. 325.)?","answer":"Bračno savjetovanje, posljedice razvoda, dobrobit djeteta, plan o zajedničkoj roditeljskoj skrbi, prednosti medijacije, postupak razvoda tužbom.","explanation":"U slučajevima iz čl. 326. i 328. ne primjenjuju se točke o bračnom savjetovanju, planu i medijaciji."},
      {"id":"oba06c11","question":"Prema kome se obvezno savjetovanje prije razvoda ne provodi (čl. 326.)?","answer":"Bračni drug lišen poslovne sposobnosti koji ne razumije postupak ni uz pomoć, nesposoban za rasuđivanje ili nepoznata prebivališta.","explanation":"Ista tri razloga vrijede i za savjetovanje prije ostalih postupaka o skrbi (čl. 329. st. 4.)."},
      {"id":"oba06c12","question":"Na što Zavod upozorava roditelje koji se nisu sporazumjeli o planu (čl. 327. st. 2.)?","answer":"Da će sud u postupku razvoda po službenoj dužnosti odlučiti o stanovanju, skrbi, osobnim odnosima i uzdržavanju djeteta.","explanation":"Sud će djetetu omogućiti izražavanje mišljenja i imenovati posebnog skrbnika; troškove skrbnika mogu snositi roditelji (čl. 327. st. 3.)."},
      {"id":"oba06c13","question":"Što Zavod čini kod sumnje na ugroženost djeteta ili obiteljsko nasilje (čl. 328.)?","answer":"Provodi druge postupke procjene, po službenoj dužnosti određuje mjeru zaštite djeteta i žurno pokreće postupak zaštite od nasilja.","explanation":"Mjeru određuje sam Zavod ili predlaže sudu mjeru iz nadležnosti suda."},
      {"id":"oba06c14","question":"Što je obiteljska medijacija i tko je obiteljski medijator (čl. 331.)?","answer":"Postupak u kojem stranke uz pomoć medijatora sporazumno rješavaju spor; medijator je nepristrana, educirana osoba upisana u registar.","explanation":"Sudjelovanje je dobrovoljno (čl. 320. st. 2.); na medijaciju se primjenjuje i zakon o mirenju (čl. 333.)."},
      {"id":"oba06c15","question":"Koja je glavna svrha obiteljske medijacije?","answer":"Postizanje plana o zajedničkoj roditeljskoj skrbi i drugih sporazuma u vezi s djetetom.","explanation":"Uz to se stranke mogu sporazumjeti i o drugim imovinskim i neimovinskim pitanjima (čl. 331. st. 3.)."},
      {"id":"oba06c16","question":"Kada se obiteljska medijacija ne provodi (čl. 332.)?","answer":"Kod tvrdnji o obiteljskom nasilju, lišenosti poslovne sposobnosti bez razumijevanja, nesposobnosti za rasuđivanje i nepoznatog prebivališta.","explanation":"Isto se primjenjuje i na druge članove obitelji koji sudjeluju u medijaciji (st. 2.)."},
      {"id":"oba06c17","question":"U kojem se trenutku može provoditi obiteljska medijacija (čl. 334.)?","answer":"Neovisno o sudskom postupku: prije njegova pokretanja, tijekom trajanja i nakon dovršetka.","explanation":"Ne provodi se prije ovrhe i osiguranja, ali sud u ovrsi radi osobnih odnosa s djetetom može predložiti medijaciju."},
      {"id":"oba06c18","question":"Što je načelo povjerljivosti u medijaciji i koje su iznimke (čl. 335.)?","answer":"Medijator i drugi sudionici čuvaju saznanja iz postupka; iznimno ako je nužno za provedbu ili ovrhu sporazuma ili zaštitu djeteta.","explanation":"Iznimka vrijedi i radi uklanjanja opasnosti od teške psihičke ili fizičke povrede integriteta osobe; medijator upućuje stranke u opseg povjerljivosti."},
      {"id":"oba06c19","question":"Kako sporazum iz medijacije postaje ovršna isprava (čl. 336.)?","answer":"Mora biti pisan i potpisan od svih stranaka, a sud ga na prijedlog stranaka u izvanparničnom postupku odobri.","explanation":"Medijator pazi da stranke razumiju činjenice i sadržaj sporazuma te ih upućuje na provjeru kod drugog stručnjaka."},
      {"id":"oba06c20","question":"Što se događa kad se stranke ne sporazume u medijaciji (čl. 337.)?","answer":"Medijator u izvješću o obustavi navodi jesu li obje stranke aktivno sudjelovale; izvješće se uručuje sudionicima i dostavlja sudu.","explanation":"Izvješće se dostavlja sudu koji je zastao s postupkom radi medijacije."},
      {"id":"oba06c21","question":"Koliko traje zastoj sudskog postupka radi obiteljske medijacije (čl. 338.)?","answer":"Sud određuje rok od tri mjeseca; ako spor nije riješen ili stranke predlože nastavak, sud nastavlja postupak.","explanation":"Prije zastoja sud procjenjuje je li on prikladan zbog žurnosti postupaka u kojima se odlučuje o pravima djeteta."},
      {"id":"oba06c22","question":"Tko snosi troškove obiteljske medijacije (čl. 343.)?","answer":"U sustavu socijalne skrbi stranke ne plaćaju medijatora; kod medijatora izvan sustava troškove snose stranke.","explanation":"Medijator koji je proveo medijaciju ne smije sudjelovati u sudskom postupku među istim strankama (čl. 340.), osim iznimki iz čl. 335. st. 1."}
    ],
    quiz: [
      {"id":"oba06q01","question":"Obvezno savjetovanje prema ObZ-u provodi:","options":["sud koji je nadležan prema djetetovu prebivalištu","stručni tim Hrvatskog zavoda za socijalni rad","obiteljski medijator upisan u registar medijatora","javni bilježnik uz nazočnost obaju roditelja"],"correct":1},
      {"id":"oba06q02","question":"Izvješće o obveznom savjetovanju prije razvoda braka dostavlja se strankama najkasnije u roku od:","options":["trideset dana od zahtjeva","petnaest dana od zahtjeva","šezdeset dana od zahtjeva","devedeset dana od zahtjeva"],"correct":2},
      {"id":"oba06q03","question":"Izvješće o obveznom savjetovanju vrijedi:","options":["tri mjeseca od okončanja savjetovanja","godinu dana od okončanja savjetovanja","dva mjeseca od dostave izvješća strankama","šest mjeseci od okončanja savjetovanja"],"correct":3},
      {"id":"oba06q04","question":"Obvezno savjetovanje prije razvoda braka NE provodi se prema bračnom drugu:","options":["koji je nepoznatog prebivališta i boravišta","koji se protivi razvodu braka i savjetovanju","koji živi u inozemstvu duže od godine dana","koji je u međuvremenu zasnovao novu zajednicu"],"correct":0},
      {"id":"oba06q05","question":"U obveznom savjetovanju članovi obitelji sudjeluju:","options":["osobno i bez punomoćnika","preko punomoćnika odvjetnika po izboru","preko posebnog skrbnika imenovanog od suda","uz obveznu nazočnost suca nadležnog suda"],"correct":0},
      {"id":"oba06q06","question":"Ako tužitelj uz tužbu radi razvoda braka sa zajedničkim maloljetnim djetetom podnese izvješće starije od šest mjeseci, sud će:","options":["zastati s postupkom i poslati stranke na medijaciju","tužbu odbaciti","tužbu odbiti kao neosnovanu nakon rasprave","pozvati tužitelja da u roku osam dana dopuni izvješće"],"correct":1},
      {"id":"oba06q07","question":"Obiteljski medijator je nepristrana i posebno educirana osoba koja je:","options":["isključivo zaposlena u Hrvatskom zavodu za socijalni rad","imenovana od suda za svaki pojedini predmet","upisana u registar obiteljskih medijatora","ovlaštena od Hrvatske odvjetničke komore"],"correct":2},
      {"id":"oba06q08","question":"Plan o zajedničkoj roditeljskoj skrbi postignut u medijaciji postaje ovršna isprava kad ga:","options":["Hrvatski zavod za socijalni rad potvrdi ovjerom","javni bilježnik potvrdi klauzulom ovršnosti","medijator i stranke potpišu pred svjedocima","sud na prijedlog stranaka odobri"],"correct":3},
      {"id":"oba06q09","question":"Ako stranke tijekom sudskog postupka pristanu na obiteljsku medijaciju, sud zastaje s postupkom i određuje rok od:","options":["šezdeset dana","šest mjeseci","trideset dana","tri mjeseca"],"correct":3},
      {"id":"oba06q10","question":"Registar obiteljskih medijatora vodi:","options":["Hrvatski zavod za socijalni rad","Ministarstvo pravosuđa i uprave","ministarstvo nadležno za socijalnu skrb","Središnji državni ured za demografiju i mlade"],"correct":2},
      {"id":"oba06q11","question":"Troškove obiteljske medijacije koju provodi medijator izvan sustava socijalne skrbi snose:","options":["Republika Hrvatska iz državnog proračuna","stranke","Hrvatski zavod za socijalni rad","stranka koja izgubi sudski spor"],"correct":1},
      {"id":"oba06q12","question":"Obiteljski medijator smije otkriti povjerljive informacije trećima ako je to nužno radi:","options":["zaštite djeteta čija je dobrobit ugrožena","zahtjeva jedne od stranaka u sudskom postupku","izvješćivanja suda o tijeku svake medijacije","dokazivanja činjenica u kasnijoj parnici stranaka"],"correct":0}
    ],
    fillBlanks: [
      {"id":"oba06f01","sentence":"Obvezno savjetovanje provodi stručni tim Hrvatskog zavoda za _______ rad.","answer":"socijalni","hint":"Naziv struke koja pruža pomoć obiteljima."},
      {"id":"oba06f02","sentence":"Izvješće o obveznom savjetovanju vrijedi _______ mjeseci od dana kad je savjetovanje okončano.","answer":"šest","hint":"Brojčana riječ; razdoblje kraće od godine."},
      {"id":"oba06f03","sentence":"Obiteljski medijator je osoba upisana u _______ obiteljskih medijatora.","answer":"registar","hint":"Javni popis koji vodi ministarstvo nadležno za socijalnu skrb."},
      {"id":"oba06f04","sentence":"Plan o zajedničkoj roditeljskoj skrbi postignut u medijaciji mora biti u _______ obliku i potpisan od svih stranaka.","answer":"pisanom","hint":"Suprotno od usmenog."},
      {"id":"oba06f05","sentence":"Kad stranke tijekom sudskog postupka predlože obiteljsku medijaciju, sud određuje rok od _______ mjeseca.","answer":"tri","hint":"Brojčana riječ."},
      {"id":"oba06f06","sentence":"Obvezno savjetovanje ne provodi se prije pokretanja postupka _______ i osiguranja.","answer":"ovrhe","hint":"Prisilno ostvarenje tražbine."},
      {"id":"oba06f07","sentence":"Glavna svrha obiteljske medijacije je postizanje plana o zajedničkoj _______ skrbi.","answer":"roditeljskoj","hint":"Pridjev koji određuje vrstu skrbi o djetetu."},
      {"id":"oba06f08","sentence":"Obiteljska medijacija se ne provodi kad postoje tvrdnje o obiteljskom _______.","answer":"nasilju","hint":"Razlog zbog kojeg ravnopravno sudjelovanje stranaka nije moguće."}
    ],
    learn: {
      id: "oba06lrn",
      title: "Obvezno savjetovanje i obiteljska medijacija",
      content: `<h3>Opća odredba (čl. 320. ObZ-a)</h3>
<p>Sedmi dio ObZ-a uređuje dva postupka koja se često miješaju. <strong>Obvezno savjetovanje</strong> je postupak koji se provodi u slučajevima propisanim Zakonom. <strong>Obiteljska medijacija</strong> je postupak u kojem članovi obitelji sudjeluju <strong>dobrovoljno</strong>. Savjetovanje je obvezno kao procesna pretpostavka, medijacija nije.</p>

<h3>Obvezno savjetovanje: svrha i provedba (čl. 321.)</h3>
<p>Obvezno savjetovanje je oblik pomoći članovima obitelji da donesu <strong>sporazumne odluke</strong> o obiteljskim odnosima, uz posebnu brigu za zaštitu odnosa u kojima sudjeluje dijete te za upoznavanje s pravnim posljedicama nepostizanja sporazuma i pokretanja sudskih postupaka o osobnim pravima djeteta.</p>
<ul>
<li><strong>Tko provodi:</strong> stručni tim <strong>Hrvatskog zavoda za socijalni rad</strong> nadležnog prema mjestu djetetova prebivališta, odnosno boravišta, ili prema mjestu zadnjeg zajedničkog prebivališta, odnosno boravišta bračnih ili izvanbračnih drugova.</li>
<li><strong>Tko sudjeluje:</strong> članovi obitelji <strong>osobno i bez punomoćnika</strong>.</li>
<li><strong>Ne provodi se</strong> prije postupka <strong>ovrhe i osiguranja</strong>.</li>
</ul>

<h3>Vrste obveznog savjetovanja (čl. 322.)</h3>
<table>
<thead><tr><th>Vrsta</th><th>Prije kojeg postupka</th></tr></thead>
<tbody>
<tr><td>Savjetovanje prije razvoda</td><td>postupak radi razvoda braka u kojem postoji <strong>zajedničko maloljetno dijete</strong></td></tr>
<tr><td>Savjetovanje prije ostalih postupaka</td><td>ostali sudski postupci o ostvarivanju roditeljske skrbi i osobnih odnosa s djetetom</td></tr>
</tbody>
</table>
<p>Na savjetovanje radi uređenja skrbi i osobnih odnosa nakon prestanka životne zajednice roditelja primjenjuju se na odgovarajući način pravila o savjetovanju prije razvoda.</p>

<h3>Pokretanje i tijek (čl. 323.)</h3>
<ol>
<li>Postupak se pokreće <strong>zahtjevom stranke</strong> koji se podnosi Hrvatskom zavodu za socijalni rad pisano ili usmeno na zapisnik.</li>
<li>Zavod je dužan nakon primitka zahtjeva <strong>zakazati sastanak i pozvati stranke</strong>.</li>
<li>Iznimno se zakazuju i provode <strong>odvojeni razgovori</strong> sa strankama: kad Zavod ima saznanja o obiteljskom nasilju, kad procijeni da zajednički sastanak ne bi bio svrhovit ili kad to jedna ili obje stranke iz opravdanih razloga zahtijevaju.</li>
</ol>

<h3>Izvješće o obveznom savjetovanju (čl. 324.)</h3>
<p>Po okončanju savjetovanja Zavod sastavlja <strong>izvješće</strong> u kojem se navodi:</p>
<ul>
<li>tko je sudjelovao u postupku,</li>
<li>spremnost svake stranke na sporazumno rješavanje spora,</li>
<li>tko namjerava pokrenuti sudski postupak,</li>
<li>kod razvoda: jesu li bračni drugovi upoznati s posljedicama nepostizanja sporazuma, odnosno plana o zajedničkoj roditeljskoj skrbi,</li>
<li>tvrdnje o obiteljskom nasilju, ako se navode.</li>
</ul>
<table>
<thead><tr><th>Pitanje</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Rok dostave prije razvoda</td><td>najkasnije <strong>60 dana</strong> od dana primitka zahtjeva</td></tr>
<tr><td>Rok dostave prije ostalih postupaka o skrbi i osobnim odnosima</td><td>najkasnije <strong>30 dana</strong> od dana primitka zahtjeva</td></tr>
<tr><td>Valjanost izvješća</td><td><strong>šest mjeseci</strong> od dana kad je savjetovanje okončano</td></tr>
</tbody>
</table>
<p>Izvješće se prilaže tužbi za razvod (čl. 379.) i tužbi ili prijedlogu u ostalim postupcima o skrbi. Starije od šest mjeseci znači <strong>odbacivanje</strong>; ako ga nema, sud poziva stranku da ga podnese u roku od osam dana, a inače se tužba smatra povučenom.</p>

<h3>Savjetovanje prije razvoda braka (čl. 54., 325.–328.)</h3>
<p>Bračni drugovi sa zajedničkim maloljetnim djetetom dužni su prije pokretanja sudskog postupka radi razvoda sudjelovati u obveznom savjetovanju (čl. 54. st. 1.). Ako se namjeravaju razvesti sporazumno, dužni su sastaviti <strong>plan o zajedničkoj roditeljskoj skrbi</strong> (čl. 106.). Ako plan ne sastave do okončanja savjetovanja, <strong>mogu</strong> pristupiti prvom sastanku medijacije, osim u slučajevima iz čl. 332.</p>
<h4>Sadržaj savjetovanja (čl. 325.)</h4>
<ul>
<li>mogućnost <strong>bračnog savjetovanja</strong>,</li>
<li>pravne i psihosocijalne posljedice razvoda za njih i djecu,</li>
<li>dužnost brige o djetetovoj dobrobiti,</li>
<li>sadržaj <strong>plana o zajedničkoj roditeljskoj skrbi</strong> i pomoć pri izradi,</li>
<li>prednosti <strong>obiteljske medijacije</strong> i dostupni medijatori,</li>
<li>postupak razvoda tužbom jednog bračnog druga (čl. 327.).</li>
</ul>
<p>U slučajevima iz čl. 326. i 328. ne primjenjuju se točke o bračnom savjetovanju, planu i medijaciji.</p>
<h4>Neprovođenje savjetovanja prije razvoda (čl. 326.)</h4>
<p>Savjetovanje se ne provodi prema bračnom drugu ili objema bračnim drugovima:</p>
<ol>
<li>lišenima poslovne sposobnosti, ako nisu u stanju shvatiti značenje i posljedice postupka ni uz stručnu pomoć,</li>
<li>nesposobnima za rasuđivanje,</li>
<li>nepoznatog prebivališta i boravišta.</li>
</ol>
<h4>Posljedice nepostizanja sporazuma o planu (čl. 327.)</h4>
<p>Zavod će roditelje savjetovati da pokušaju postići sporazum u obiteljskoj medijaciji (osim u slučajevima iz čl. 332.). Roditelje koji se namjeravaju razvesti upozorit će da će sud u postupku razvoda pokrenutom tužbom jednog bračnog druga <strong>po službenoj dužnosti</strong>: (1) odlučiti s kojim će roditeljem dijete stanovati, o roditeljskoj skrbi, osobnim odnosima s drugim roditeljem i uzdržavanju djeteta, (2) omogućiti djetetu izražavanje mišljenja (čl. 360.) i (3) imenovati djetetu <strong>posebnog skrbnika</strong> (čl. 240. st. 1. t. 2.). Troškove posebnog skrbnika sud može naložiti roditeljima (čl. 366. st. 2.).</p>
<h4>Nasilje i ugroženost djeteta (čl. 328.)</h4>
<p>Kod sumnje na ugroženost djeteta ili obiteljsko nasilje Zavod nakon savjetovanja provodi procjenu te <strong>po službenoj dužnosti</strong> određuje mjeru zaštite djeteta ili je predlaže sudu i žurno pokreće postupak zaštite od obiteljskog nasilja.</p>

<h3>Savjetovanje prije ostalih sudskih postupaka (čl. 329.–330.)</h3>
<p>Roditelji i drugi članovi obitelji dužni su pokrenuti obvezno savjetovanje i u njemu sudjelovati prije sudskih postupaka u kojima se odlučuje o:</p>
<ul>
<li>medicinskim postupcima na djetetu i obrazovanju djeteta,</li>
<li>odobravanju plana o zajedničkoj roditeljskoj skrbi ili sporazuma o osobnim odnosima (osim izmjene),</li>
<li>ostvarivanju roditeljske skrbi i zastupanju djeteta u vezi s bitnim osobnim pravima,</li>
<li>pravu na informacije o osobnim pravima djeteta te ostvarivanju, ograničavanju ili zabrani osobnih odnosa s djetetom.</li>
</ul>
<p>Za <strong>izmjenu</strong> odluke ili sporazuma o skrbi savjetovanje je obvezno samo ako stranke nisu postigle sporazum. Ne provodi se prema osobama iz čl. 329. st. 4. (isti razlozi kao u čl. 326.). <strong>Posebni ciljevi</strong> (čl. 330.): dobrobit djeteta, negativni učinci sukoba i prednosti sporazuma, mogućnost medijacije.</p>

<h3>Obiteljska medijacija: pojam (čl. 331.)</h3>
<ul>
<li><strong>Pojam:</strong> postupak u kojem stranke nastoje sporazumno riješiti spor iz obiteljskih odnosa uz pomoć jednog ili više <strong>obiteljskih medijatora</strong>.</li>
<li><strong>Medijator:</strong> nepristrana i posebno educirana osoba <strong>upisana u registar obiteljskih medijatora</strong>.</li>
<li><strong>Svrha:</strong> glavna je svrha plan o zajedničkoj roditeljskoj skrbi i drugi sporazumi u vezi s djetetom; uz to stranke se mogu sporazumjeti i o drugim imovinskim i neimovinskim pitanjima.</li>
</ul>
<p>Primjenjuje se i zakon o mirenju, osim ako ObZ drukčije određuje (čl. 333.).</p>

<h3>Neprovođenje medijacije (čl. 332.)</h3>
<p>Obiteljska medijacija se ne provodi: (1) u slučajevima postojanja <strong>tvrdnji o obiteljskom nasilju</strong>, (2) ako su jedan ili oba bračna druga lišeni poslovne sposobnosti i ne mogu shvatiti značenje i pravne posljedice postupka ni uz stručnu pomoć, (3) ako su nesposobni za rasuđivanje, (4) ako bračni drug ima nepoznato prebivalište i boravište.</p>

<h3>Provedba i vrijeme medijacije (čl. 334., 338.)</h3>
<p>Medijacija se provodi <strong>neovisno o sudskom postupku</strong>: prije pokretanja, tijekom trajanja i nakon dovršetka. Ne provodi se prije pokretanja ovrhe i osiguranja; iznimno sud tijekom ovrhe radi osobnih odnosa s djetetom može strankama predložiti medijaciju (čl. 522. st. 2.).</p>
<p>Tijekom sudskog postupka sud može <strong>zastati</strong> s postupkom ako stranke sporazumno predlože medijaciju ili ako sud procijeni da ima izgleda za sporazum, a stranke pristanu. Određuje <strong>rok od tri mjeseca</strong>. Ako spor u roku nije riješen ili stranke predlože nastavak prije isteka roka, sud nastavlja. Sud prije zastoja procjenjuje je li prikladan s obzirom na žurnost postupaka o pravima djeteta.</p>

<h3>Povjerljivost, dijete, izuzeće (čl. 335., 339., 340.)</h3>
<ul>
<li><strong>Povjerljivost:</strong> medijator i druge uključene osobe čuvaju povjerljive informacije u odnosu na treće osobe, osim ako je priopćenje nužno za provedbu ili ovrhu sporazuma ili radi zaštite djeteta čija je dobrobit ugrožena odnosno uklanjanja opasnosti od teške psihičke ili fizičke povrede integriteta osobe.</li>
<li><strong>Dijete:</strong> medijator upozorava sudionike na dobrobit djeteta i može mu omogućiti izražavanje mišljenja uz pristanak roditelja.</li>
<li><strong>Izuzeće:</strong> medijator koji je proveo medijaciju ne smije sudjelovati u pisanju stručnog mišljenja, obiteljske procjene niti na drugi način u sudskom postupku među istim strankama, osim u slučajevima iz čl. 335. st. 1.</li>
</ul>

<h3>Sporazum i okončanje postupka (čl. 336., 337.)</h3>
<ol>
<li>Medijator pazi da stranke razumiju sporazum i upućuje ih na provjeru kod drugog stručnjaka.</li>
<li>Plan o zajedničkoj roditeljskoj skrbi ili drugi sporazum mora biti <strong>pisan i potpisan od svih stranaka</strong>.</li>
<li>Sporazum stječe svojstvo <strong>ovršne isprave</strong> ako ga sud na prijedlog stranaka u izvanparničnom postupku <strong>odobri</strong>.</li>
<li>Ako nema sporazuma, medijator u <strong>izvješću o obustavi</strong> navodi jesu li obje stranke aktivno sudjelovale; izvješće se uručuje sudionicima, a dostavlja se i sudu koji je zastao s postupkom.</li>
</ol>

<h3>Medijatori: registar, edukacija, troškovi (čl. 341.–344.)</h3>
<table>
<thead><tr><th>Tema</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Registar</td><td>vodi ga ministarstvo nadležno za socijalnu skrb; <strong>javan</strong> je; upis rješenjem (protiv njega upravni spor, ne žalba)</td></tr>
<tr><td>Edukacija</td><td>načela medijacije, tehnike pregovaranja, dinamika obiteljskih odnosa, ObZ i prava djeteta, vježbe i supervizija; kontinuirano usavršavanje</td></tr>
<tr><td>Troškovi</td><td>medijatori u sustavu socijalne skrbi: stranke ne plaćaju; medijatori izvan sustava: <strong>troškove snose stranke</strong></td></tr>
</tbody>
</table>

<h3>Razlike prema skripti</h3>
<p>Skripta (prema starijem tekstu) navodi da je prvi sastanak medijacije prije razvoda <strong>obvezan</strong> i da izvješće sadrži spremnost na medijaciju. Prema važećem tekstu bračni drugovi bez plana <strong>mogu</strong> pristupiti prvom sastanku medijacije (čl. 54. st. 3.); obvezno je samo savjetovanje. Medijacija se ne provodi kad postoje <strong>tvrdnje o obiteljskom nasilju</strong>. Piše se prema Zakonu.</p>

<h3>Na ispitu se pita</h3>
<ul>
<li>U kojim je slučajevima propisano obvezno savjetovanje (prije razvoda sa zajedničkim maloljetnim djetetom i prije ostalih postupaka o skrbi i osobnim odnosima).</li>
<li>Tko snosi troškove medijacije (stranke, ako medijator nije u sustavu socijalne skrbi).</li>
<li>Može li dijete u medijaciji izraziti mišljenje (da, uz pristanak roditelja; čl. 339.).</li>
<li>Prisustvuje li savjetovanju osoba lišena poslovne sposobnosti (ne, ako ne razumije postupak; čl. 326.).</li>
</ul>`
    }
  },

  izvanbracnaPartnerstvo: {
    id: "oba07cat",
    name: "Izvanbračna zajednica i životno partnerstvo osoba istog spola",
    icon: "fa-people-arrows",
    color: "#9d174d",
    flashcards: [
      {"id":"oba07c01","question":"Što je izvanbračna zajednica prema čl. 11. ObZ-a?","answer":"Životna zajednica neudane žene i neoženjenoga muškarca koja traje najmanje tri godine.","explanation":"Kraće traje ako je u njoj rođeno zajedničko dijete ili ako je nastavljena sklapanjem braka (čl. 11. st. 1.)."},
      {"id":"oba07c02","question":"Kada izvanbračna zajednica može trajati kraće od tri godine?","answer":"Ako je u njoj rođeno zajedničko dijete ili ako je nastavljena sklapanjem braka.","explanation":"Dva zakonska izuzetka od trogodišnjeg roka iz čl. 11. st. 1. ObZ-a."},
      {"id":"oba07c03","question":"Koje učinke stvara izvanbračna zajednica (čl. 11. st. 2.)?","answer":"Osobne i imovinske učinke kao bračna zajednica; na nju se na odgovarajući način primjenjuju odredbe o odnosima bračnih drugova.","explanation":"Vrijedi i za druge zakone koji uređuju porezne, osobne, imovinske i druge odnose bračnih drugova."},
      {"id":"oba07c04","question":"Što je diskriminacija izvanbračnih drugova prema čl. 11. st. 3.?","answer":"Nepovoljno postupanje u pristupu koristima, povlasticama i obvezama bračnih drugova, bez objektivnog opravdanja i nužnosti.","explanation":"Takvo postupanje je diskriminacija temeljem obiteljskog statusa."},
      {"id":"oba07c05","question":"Što ne predstavlja nepovoljno postupanje prema izvanbračnim drugovima (čl. 11. st. 4.)?","answer":"Različito postupanje iz čl. 30. ObZ-a, tj. pravila o izboru prezimena pri sklapanju braka.","explanation":"Izbor prezimena veže se uz sklapanje braka pa izvanbračnim drugovima ne pripada."},
      {"id":"oba07c06","question":"Imaju li izvanbračni drugovi pravo na uzdržavanje za trajanja zajednice (čl. 303. st. 1.)?","answer":"Da; primjenjuju se odredbe ObZ-a o uzdržavanju bračnih drugova.","explanation":"Izvanbračni drugovi uzdržavanje najprije ostvaruju međusobno, potom od srodnika (čl. 283. st. 2.)."},
      {"id":"oba07c07","question":"Tko ima pravo na uzdržavanje nakon prestanka izvanbračne zajednice (čl. 303. st. 2.)?","answer":"Izvanbračni drug koji ispunjava pretpostavke za uzdržavanje bračnog druga (čl. 295.), ako je zajednica ispunjavala uvjete iz čl. 11. st. 1.","explanation":"Nema dovoljno sredstava za život, nije sposoban za rad ili se ne može zaposliti, a drugi ima dovoljno sredstava."},
      {"id":"oba07c08","question":"U kojem se roku podnosi tužba za uzdržavanje nakon prestanka izvanbračne zajednice?","answer":"Najkasnije u roku od šest mjeseci od dana prestanka izvanbračne zajednice.","explanation":"Čl. 303. st. 3. ObZ-a; nakon isteka roka tužba se ne može podnijeti."},
      {"id":"oba07c09","question":"Koliko dugo roditelj izvanbračnog djeteta uzdržava drugog roditelja (čl. 305. st. 1.)?","answer":"Godinu dana od rođenja zajedničkog djeteta, ako se taj roditelj skrbi o djetetu, a nema dovoljno sredstava za život.","explanation":"Naknada za uskraćeno uzdržavanje duguje se i za vrijeme do podnošenja tužbe; tražbina zastarijeva za jednu godinu."},
      {"id":"oba07c10","question":"Što je otac izvanbračnog djeteta dužan prema majci tijekom trudnoće (čl. 305. st. 4.)?","answer":"Uzdržavati je za vrijeme trudnoće, ako nema dovoljno sredstava za život.","explanation":"Troškove trudnoće i poroda izvanbračnog djeteta namiruju majka i otac prema imovinskim mogućnostima (čl. 74.)."},
      {"id":"oba07c11","question":"Tko se smatra ocem djeteta začetog darovanim sjemenom izvan braka (čl. 83. st. 2.)?","answer":"Izvanbračni drug majke koji je dao pisani pristanak za postupak oplodnje i izjavu o priznanju djeteta.","explanation":"Očinstvo utvrđeno na taj način nije dopušteno osporavati (čl. 83. st. 3.)."},
      {"id":"oba07c12","question":"Mogu li izvanbračni drugovi posvojiti dijete (čl. 185. ObZ-a)?","answer":"Da, zajednički, ili jedan od njih ako je drugi roditelj ili posvojitelj djeteta, odnosno uz pristanak drugog izvanbračnog druga.","explanation":"Izvanbračni drug izjednačen je s bračnim u pravilima o statusu posvojitelja."},
      {"id":"oba07c13","question":"Kad prestaje pravo bivšeg bračnog druga na uzdržavanje zbog nove zajednice (čl. 300. st. 2.)?","answer":"Kad zasnuje izvanbračnu ili istospolnu zajednicu.","explanation":"Pravo prestaje i kad postane nedostojan ili nestanu pretpostavke; sklapanjem novog braka prestaje čl. 300. st. 1."},
      {"id":"oba07c14","question":"Što je životno partnerstvo prema Zakonu o životnom partnerstvu osoba istog spola (čl. 2.)?","answer":"Zajednica obiteljskog života dviju osoba istog spola sklopljena pred nadležnim tijelom.","explanation":"Zakon uređuje načela, sklapanje i prestanak, registar i pravne učinke životnog partnerstva."},
      {"id":"oba07c15","question":"Koje su pretpostavke za sklapanje životnog partnerstva (čl. 7.)?","answer":"Da su osobe istog spola, da su izjavile pristanak i da je partnerstvo sklopljeno pred matičarom.","explanation":"Ako koja pretpostavka nije ispunjena, životno partnerstvo nije sklopljeno (nepostojanje)."},
      {"id":"oba07c16","question":"Koje su smetnje za valjanost životnog partnerstva (čl. 8.–11.)?","answer":"Maloljetnost (do 18 godina), nesposobnost za rasuđivanje, srodstvo (ravna loza i pobočna do 4. stupnja) i već postojeći brak ili partnerstvo.","explanation":"Partnerstvo sklopljeno protivno tim odredbama nije valjano i može se poništiti (čl. 12.)."},
      {"id":"oba07c17","question":"Kako se sklapa životno partnerstvo (čl. 13., 17., 20.)?","answer":"Prijavom namjere matičaru, a sklapa se pred matičarom i dvama svjedocima, u pravilu 30. do 45. dana od prijave.","explanation":"Matičar iznimno iz opravdanih razloga može odobriti sklapanje i prije 30. dana."},
      {"id":"oba07c18","question":"Što je neformalno životno partnerstvo (čl. 3.)?","answer":"Zajednica dviju osoba istog spola koja nije sklopljena pred tijelom, traje najmanje tri godine i od početka ispunjava pretpostavke valjanosti.","explanation":"Dokazuje se kao izvanbračna zajednica; u sporu pred nadležnim sudom (čl. 3. st. 2. i 3.)."},
      {"id":"oba07c19","question":"Kako prestaje životno partnerstvo (čl. 23.)?","answer":"Smrću partnera, proglašenjem nestalog partnera umrlim, poništajem i raskidom.","explanation":"Poništaj i raskid djeluju pravomoćnošću presude odnosno potpisom izjave o sporazumnom prestanku."},
      {"id":"oba07c20","question":"Kad se životno partnerstvo može raskinuti izjavom kod matičara (čl. 29. st. 3.)?","answer":"Sporazumnom izjavom, pod uvjetom da u životnoj zajednici ne živi maloljetno dijete.","explanation":"Inače raskida sud: na sporazumni prijedlog, kod teško i trajno poremećenih odnosa ili ako je od prestanka zajednice protekla godina dana."},
      {"id":"oba07c21","question":"Što je partnerska skrb (čl. 44.–45.)?","answer":"Oblik skrbi za maloljetno dijete koju životni partner može pružiti nakon smrti partnera roditelja, iznimno i za njegova života.","explanation":"Iznimno kad drugi roditelj nije poznat ili mu je oduzeta roditeljska skrb zbog zlostavljanja; partnera-skrbnika imenuje općinski sud."},
      {"id":"oba07c22","question":"Kako se uređuje imovina životnih partnera (čl. 50.–53.)?","answer":"Partnerska stečevina (stečena radom) je u jednakim dijelovima zajednička; vlastita imovina ostaje svakoga; ugovor mora ovjeriti javni bilježnik.","explanation":"Ugovor o imovini mora biti pisan, a potpisi ovjereni od javnog bilježnika; strano pravo ne smije se ugovoriti."}
    ],
    quiz: [
      {"id":"oba07q01","question":"Izvanbračna zajednica stvara učinke prema ObZ-u ako u pravilu traje najmanje:","options":["dvije godine","pet godina","tri godine","godinu dana"],"correct":2},
      {"id":"oba07q02","question":"Izvanbračna zajednica može trajati kraće od propisanog roka ako je u njoj:","options":["rođeno zajedničko dijete","kupljena zajednička nekretnina","sklopljen ugovor o imovini ovjeren kod javnog bilježnika","podignut zajednički kredit za stambene potrebe"],"correct":0},
      {"id":"oba07q03","question":"Tužba za uzdržavanje izvanbračnog druga nakon prestanka zajednice može se podnijeti najkasnije u roku od:","options":["tri mjeseca od prestanka","tri godine od prestanka","jedne godine od prestanka","šest mjeseci od prestanka"],"correct":3},
      {"id":"oba07q04","question":"Roditelj izvanbračnog djeteta dužan je uzdržavati drugog roditelja koji se skrbi o djetetu:","options":["šest mjeseci od rođenja djeteta","godinu dana od rođenja djeteta","do djetetove punoljetnosti","tri godine od rođenja djeteta"],"correct":1},
      {"id":"oba07q05","question":"Različito postupanje u izboru prezimena (čl. 30. ObZ-a) prema izvanbračnim drugovima:","options":["predstavlja diskriminaciju temeljem obiteljskog statusa u svakom slučaju","dopušteno je isključivo uz odobrenje nadležnog suda","ne predstavlja nepovoljno postupanje prema izvanbračnim drugovima","dopušteno je samo ako je u zajednici rođeno dijete"],"correct":2},
      {"id":"oba07q06","question":"Ocem djeteta začetog darovanim sjemenom smatra se izvanbračni drug majke koji je:","options":["dao pisani pristanak za oplodnju i izjavu o priznanju","upisan u maticu rođenih kao otac na temelju izjave majke","živio s majkom u izvanbračnoj zajednici najmanje tri godine","priznao dijete pred sudom u roku od trideset dana od rođenja"],"correct":0},
      {"id":"oba07q07","question":"Životno partnerstvo osoba istog spola sklapa se pred:","options":["javnim bilježnikom u nazočnosti svjedoka","sudom u posebnom izvanparničnom postupku","Hrvatskim zavodom za socijalni rad","matičarom, uz dvojicu svjedoka"],"correct":3},
      {"id":"oba07q08","question":"Neformalno životno partnerstvo postoji ako zajednica traje najmanje:","options":["dvije godine","tri godine","pet godina","godinu dana"],"correct":1},
      {"id":"oba07q09","question":"Životno partnerstvo ne može sklopiti osoba koja nije navršila:","options":["osamnaest godina života","šesnaest godina života","dvadeset i jednu godinu života","petnaest godina života"],"correct":0},
      {"id":"oba07q10","question":"Matičar će dan sklapanja životnog partnerstva u pravilu odrediti u razdoblju od:","options":["osmog do petnaestog dana od prijave","petnaestog do tridesetog dana od prijave","tridesetog do četrdeset petog dana od prijave","četrdeset petog do devedesetog dana od prijave"],"correct":2},
      {"id":"oba07q11","question":"Životno partnerstvo može se raskinuti sporazumnom izjavom kod matičara ako:","options":["partneri žive zajedno manje od tri godine","partneri nemaju zajedničke imovine","drugi partner nije prisutan na dan izjave","u zajednici ne živi maloljetno dijete"],"correct":3},
      {"id":"oba07q12","question":"Partnerska skrb je:","options":["obveza međusobnog uzdržavanja koju životni partneri imaju za trajanja zajednice","oblik skrbi životnog partnera za dijete nakon smrti partnera roditelja","način stjecanja zajedničke imovine životnih partnera tijekom partnerstva","posvojenje djeteta životnog partnera uz odluku nadležnog suda i centra"],"correct":1}
    ],
    fillBlanks: [
      {"id":"oba07f01","sentence":"Izvanbračna zajednica stvara osobne i imovinske učinke kao _______ zajednica.","answer":"bračna","hint":"Pridjev; uzor kojem se izvanbračna zajednica izjednačuje."},
      {"id":"oba07f02","sentence":"Tužba za uzdržavanje nakon prestanka izvanbračne zajednice podnosi se u roku od _______ mjeseci.","answer":"šest","hint":"Brojčana riječ; razdoblje kraće od godine."},
      {"id":"oba07f03","sentence":"Otac izvanbračnog djeteta dužan je uzdržavati majku za vrijeme _______ ako nema dovoljno sredstava za život.","answer":"trudnoće","hint":"Razdoblje prije poroda."},
      {"id":"oba07f04","sentence":"Životno partnerstvo je zajednica obiteljskog života dviju osoba istog _______.","answer":"spola","hint":"Obilježje koje mora biti zajedničko objema osobama."},
      {"id":"oba07f05","sentence":"Životno partnerstvo sklapa se pred matičarom i dvama _______.","answer":"svjedocima","hint":"Punoljetne i poslovno sposobne osobe koje su nazočne činu."},
      {"id":"oba07f06","sentence":"Imovina životnih partnera dijeli se na vlastitu imovinu i partnersku _______.","answer":"stečevina","hint":"Imenica; imovina nastala radom partnera tijekom zajednice, u jednakim dijelovima."},
      {"id":"oba07f07","sentence":"Partnera-skrbnika djeteta imenuje općinski _______ nadležan prema prebivalištu djeteta.","answer":"sud","hint":"Pravosudno tijelo, a ne zavod."},
      {"id":"oba07f08","sentence":"Ugovor o imovini životnih partnera mora biti pisan, a potpisi ovjereni od javnog _______.","answer":"bilježnika","hint":"Osoba koja ovjerava potpise i isprave."}
    ],
    learn: {
      id: "oba07lrn",
      title: "Izvanbračna zajednica i životno partnerstvo osoba istog spola",
      content: `<h3>Izvanbračna zajednica (čl. 11. ObZ-a)</h3>
<p>Prema Obiteljskom zakonu brak je zakonom uređena životna zajednica žene i muškarca (čl. 12.). Uz brak Zakon priznaje i <strong>izvanbračnu zajednicu</strong>, ali samo žene i muškarca. Odredbe o učincima izvanbračne zajednice primjenjuju se na životnu zajednicu <strong>neudane žene i neoženjenoga muškarca</strong> koja traje najmanje tri godine, a kraće ako je u njoj rođeno zajedničko dijete ili ako je nastavljena sklapanjem braka.</p>
<table>
<thead><tr><th>Pretpostavka</th><th>Sadržaj</th></tr></thead>
<tbody>
<tr><td>Osobe</td><td>neudana žena i neoženjeni muškarac (nijedno nije u braku)</td></tr>
<tr><td>Trajanje</td><td><strong>najmanje tri godine</strong></td></tr>
<tr><td>Kraće trajanje</td><td>ako je rođeno <strong>zajedničko dijete</strong> ili je zajednica <strong>nastavljena sklapanjem braka</strong></td></tr>
</tbody>
</table>

<h3>Učinci izvanbračne zajednice</h3>
<ul>
<li>Stvara <strong>osobne i imovinske učinke kao bračna zajednica</strong>; na nju se na odgovarajući način primjenjuju odredbe ObZ-a o osobnim i imovinskim odnosima bračnih drugova te odredbe drugih zakona (porezni, osobni, imovinski i drugi odnosi bračnih drugova) (čl. 11. st. 2.).</li>
<li><strong>Zabrana diskriminacije:</strong> nepovoljno postupanje prema izvanbračnim drugovima u pristupu koristima, povlasticama i obvezama zajamčenim bračnim drugovima, koje se ne može opravdati objektivnim razlozima niti je nužno, jest diskriminacija temeljem obiteljskog statusa (st. 3.).</li>
<li><strong>Iznimka:</strong> različito postupanje iz čl. 30. (izbor prezimena pri sklapanju braka) nije nepovoljno postupanje (st. 4.).</li>
</ul>

<h3>Izvanbračna zajednica u drugim dijelovima ObZ-a</h3>
<table>
<thead><tr><th>Područje</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Uzdržavanje za trajanja zajednice (čl. 303. st. 1.)</td><td>na odgovarajući način odredbe o uzdržavanju bračnih drugova</td></tr>
<tr><td>Uzdržavanje nakon prestanka (čl. 303. st. 2.–3.)</td><td>pravo ima izvanbračni drug koji ispunjava pretpostavke iz čl. 295. (zajednica je ispunjavala čl. 11. st. 1.); tužba najkasnije u <strong>šest mjeseci</strong> od prestanka zajednice</td></tr>
<tr><td>Način, trajanje, prestanak (čl. 304.)</td><td>kao kod bračnih drugova, uključujući odbijanje zahtjeva zbog očite nepravde</td></tr>
<tr><td>Uzdržavanje roditelja izvanbračnog djeteta (čl. 305.)</td><td><strong>godinu dana</strong> od rođenja djeteta, ako se skrbi o djetetu, a nema dovoljno sredstava; tražbina zastarijeva za godinu dana; otac uzdržava majku i <strong>za trajanja trudnoće</strong></td></tr>
<tr><td>Troškovi trudnoće i poroda (čl. 74.)</td><td>namiruju ih majka i otac prema imovinskim mogućnostima</td></tr>
<tr><td>Medicinski pomognuta oplodnja (čl. 83. st. 2.)</td><td>ocem se smatra izvanbračni drug majke s pisanim pristankom i izjavom o priznanju; ne može se osporavati</td></tr>
<tr><td>Posvojenje (čl. 185.)</td><td>izvanbračni drugovi posvajaju zajednički; izvanbračni drug roditelja može posvojiti dijete partnera; potreban je pristanak izvanbračnog druga</td></tr>
<tr><td>Prestanak uzdržavanja bivšeg bračnog druga (čl. 300. st. 2.)</td><td>kad zasnuje izvanbračnu ili istospolnu zajednicu</td></tr>
</tbody>
</table>
<p>Uzdržavanje djece ima prednost pred uzdržavanjem bračnog ili izvanbračnog druga i roditelja; izvanbračni drugovi najprije uzdržavanje ostvaruju međusobno, a potom od srodnika (čl. 283.).</p>

<h3>Zakon o životnom partnerstvu osoba istog spola: pojam</h3>
<p>Zakon uređuje životno partnerstvo osoba istog spola, načela, sklapanje i prestanak, postupke nadležnih tijela, vođenje registra i pravne učinke. <strong>Životno partnerstvo</strong> je zajednica obiteljskog života dviju osoba istog spola <strong>sklopljena pred nadležnim tijelom</strong> (čl. 2.). Načela: ravnopravnost, poštovanje dostojanstva, pomaganje; zabranjeno je nasilje i svaki oblik diskriminacije na temelju sklopljenog partnerstva, seksualne orijentacije i rodnog identiteta (čl. 6.).</p>

<h3>Neformalno životno partnerstvo (čl. 3.–4.)</h3>
<p>To je zajednica obiteljskog života dviju osoba istog spola koje nisu sklopile životno partnerstvo pred nadležnim tijelom, ako zajednica traje <strong>najmanje tri godine</strong> i od početka je udovoljavala pretpostavkama za valjanost životnog partnerstva. Dokazuje se kao izvanbračna zajednica, a u sporu pred nadležnim sudom.</p>
<ul>
<li>Stvara osobne i imovinske učinke (osobna prava, odnosi vezani uz djecu, imovina) <strong>osim izbora prezimena</strong> (čl. 38.).</li>
<li>U nasljeđivanju, porezima, mirovinskom i zdravstvenom osiguranju, socijalnoj skrbi, radnim odnosima i drugome ima <strong>iste učinke kao izvanbračna zajednica</strong>.</li>
<li>Ne primjenjuje se na osobe koje su već u životnom partnerstvu ili braku s trećom osobom.</li>
</ul>

<h3>Sklapanje životnog partnerstva</h3>
<table>
<thead><tr><th>Tema</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Pretpostavke (čl. 7.)</td><td>osobe su <strong>istog spola</strong>; izjavljen <strong>pristanak</strong>; sklopljeno <strong>pred matičarom</strong>; inače partnerstvo nije sklopljeno</td></tr>
<tr><td>Valjanost, dob (čl. 8.)</td><td>ne može ga sklopiti osoba koja nije navršila <strong>18 godina</strong></td></tr>
<tr><td>Rasuđivanje i poslovna sposobnost (čl. 9.)</td><td>nesposobna za rasuđivanje ne može; osoba lišena poslovne sposobnosti može uz odobrenje skrbnika, a ako ga skrbnik odbije, sud odlučuje u izvanparničnom postupku</td></tr>
<tr><td>Srodstvo (čl. 10.)</td><td>zabrana za krvne srodnike u <strong>ravnoj lozi</strong> i u <strong>pobočnoj do četvrtog stupnja</strong>; i za posvojenje</td></tr>
<tr><td>Ranija veza (čl. 11.)</td><td>ne može ga sklopiti osoba koja je već u životnom partnerstvu ili braku</td></tr>
<tr><td>Odbijanje (čl. 15.)</td><td>zahtjev upravnom tijelu županije u roku od <strong>osam dana</strong>; rješenje u roku od <strong>petnaest dana</strong>; žalba ministarstvu</td></tr>
<tr><td>Dan sklapanja (čl. 17.)</td><td>u pravilu od <strong>30. do 45. dana</strong> od prijave; iznimno prije 30. dana</td></tr>
<tr><td>Sklapanje (čl. 20.–22.)</td><td>pred matičarom i <strong>dvama svjedocima</strong> (punoljetnima i poslovno sposobnima); sklopljeno je izjavom pristanka; upis u registar</td></tr>
</tbody>
</table>
<p>Pravo na tužbu radi utvrđenja postojanja ili nepostojanja životnog partnerstva ima svaka osoba s pravnim interesom i centar za socijalnu skrb (taj naziv zakon još rabi; u ObZ-u to je danas Hrvatski zavod za socijalni rad) (čl. 7. st. 3.). Partnerstvo sklopljeno protivno čl. 8.–11. nije valjano i poništava se (čl. 12.).</p>

<h3>Prestanak životnog partnerstva</h3>
<p>Prestaje <strong>smrću</strong> partnera, <strong>proglašenjem nestalog partnera umrlim</strong>, <strong>poništajem</strong> i <strong>raskidom</strong> (čl. 23.). Poništaj i raskid djeluju od pravomoćnosti presude odnosno od potpisivanja izjave o sporazumnom prestanku; kod proglašenja umrlim od dana smrti utvrđenog odlukom suda. Prezime se može zadržati (čl. 24.).</p>
<ul>
<li><strong>Poništaj (čl. 25.–28.):</strong> tužbu imaju partneri, centar za socijalnu skrb i osobe s pravnim interesom; pravo na tužbu ne prelazi na nasljednike, ali oni mogu nastaviti postupak. Tužba se ne može podnijeti nakon pravomoćnosti odluke o vraćanju poslovne sposobnosti; osoba lišena poslovne sposobnosti može tužiti u roku od <strong>jedne godine</strong> od pravomoćnosti te odluke. Sud odbija tužbu ako je raniji brak ili partnerstvo prestalo do zaključenja rasprave.</li>
<li><strong>Raskid (čl. 29.):</strong> tužbom jedan partner, a oba sporazumnim prijedlogom. Sud raskida partnerstvo na sporazumni prijedlog, kad su odnosi <strong>teško i trajno poremećeni</strong> ili kad je od prestanka zajednice protekla <strong>godina dana</strong>. Iznimno se partnerstvo raskida <strong>sporazumnom izjavom kod matičara</strong>, ako u zajednici ne živi maloljetno dijete.</li>
</ul>

<h3>Registar životnog partnerstva</h3>
<p>Jedinstvena središnja elektronička baza koju vodi ministarstvo nadležno za opću upravu, a neposredno matičari; iz nje se izdaju izvadak i potvrda kao javne isprave (čl. 31.–36.).</p>

<h3>Pravni učinci životnog partnerstva</h3>
<ul>
<li><strong>Opća prava i obveze (čl. 37.):</strong> partneri sporazumno i zajednički odlučuju o važnim pitanjima, imaju pravo na zaštitu privatnosti, obvezu međusobnog pomaganja i njege te jednaka postupovna prava kao bračni drugovi.</li>
<li><strong>Prezime (čl. 38.):</strong> svaki zadrži svoje, zajedničko prezime jednoga, oba prezimena ili svoje uz partnerovo.</li>
<li><strong>Uzdržavanje (čl. 39.):</strong> dužnost i pravo partnera; primjenjuju se odredbe ObZ-a o uzdržavanju bračnih drugova.</li>
<li><strong>Roditeljska skrb partnera (čl. 40.–42.):</strong> partner roditelja može ostvarivati skrb zajedno s roditeljima ili umjesto njih na temelju odluke suda; roditelj mu skrb može privremeno povjeriti, a ako je povjerena na dulje od <strong>trideset dana</strong>, izjava se ovjerava kod javnog bilježnika. Bivši partner koji nije roditelj može sudu predložiti osobne odnose s djetetom.</li>
</ul>

<h3>Partnerska skrb (čl. 44.–49.)</h3>
<p>Partnerska skrb je oblik skrbi za maloljetno dijete koju može pružiti životni partner <strong>nakon smrti partnera roditelja</strong>, a iznimno i za njegova života, ako drugi roditelj nije poznat ili mu je oduzeta roditeljska skrb zbog zlostavljanja djeteta.</p>
<table>
<thead><tr><th>Pitanje</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Tko imenuje partnera-skrbnika</td><td><strong>općinski sud</strong> nadležan prema djetetovu prebivalištu (čl. 46.)</td></tr>
<tr><td>Uvjet</td><td>najbolji interes djeteta; drugi roditelj nije živ, proglašen umrlim ili mu je skrb oduzeta; dijete je živjelo u zajednici partnera</td></tr>
<tr><td>Mišljenje</td><td>sud traži stručno mišljenje centra za socijalnu skrb, koji pribavlja i mišljenje djeteta</td></tr>
<tr><td>Rok za odluku</td><td><strong>devedeset dana</strong> od podnošenja zahtjeva</td></tr>
<tr><td>Učinak</td><td>partner-skrbnik stječe roditeljsku skrb; trajna prava i dužnosti kao između roditelja i djece; bilješka u maticu rođenih (čl. 47.–48.)</td></tr>
<tr><td>Prestanak (čl. 49.)</td><td>rješenjem suda (prijedlog centra, sporazum, zahtjev partnera-skrbnika ili djeteta, prijedlog roditelja kojem je skrb vraćena)</td></tr>
</tbody>
</table>

<h3>Imovinski odnosi, nasljeđivanje, porezi</h3>
<ul>
<li><strong>Partnerska stečevina</strong> je imovina stečena radom za vrijeme partnerstva ili iz te imovine; partneri su <strong>suvlasnici u jednakim dijelovima</strong>, ako nije drukčije dogovoreno. Autorsko pravo ostvareno za trajanja partnerstva i dobitak od igara na sreću također su stečevina (čl. 51.).</li>
<li><strong>Vlastita imovina:</strong> ona iz trenutka sklapanja partnerstva i ona stečena na drugoj pravnoj osnovi; autorsko djelo je vlastita imovina autora (čl. 52.).</li>
<li><strong>Ugovor o imovini:</strong> pisan, s potpisima ovjerenima od <strong>javnog bilježnika</strong>; ne smije se ugovoriti primjena stranog prava (čl. 53.).</li>
<li><strong>Nasljeđivanje:</strong> partner je izjednačen s bračnim drugom (čl. 55.). Zakon jamči i poreznu ravnopravnost s bračnom zajednicom (čl. 56.–60.).</li>
</ul>

<h3>Napomena</h3>
<p>Zakon o životnom partnerstvu još rabi izraz „centar za socijalnu skrb", dok ObZ (2023.) govori o <strong>Hrvatskom zavodu za socijalni rad</strong>.</p>

<h3>Na ispitu se pita</h3>
<ul>
<li>Izvanbračna zajednica i pravo na uzdržavanje: tužba se podnosi najkasnije u roku od šest mjeseci od prestanka zajednice (ne dvanaest mjeseci).</li>
<li>Prestaje li pravo na uzdržavanje bivšeg bračnog druga kad zasnuje izvanbračnu zajednicu (da; čl. 300. st. 2.).</li>
<li>Osoba u registriranom životnom partnerstvu sklopi brak: brak nije valjan i poništava se (čl. 28. ObZ-a).</li>
<li>Troškovi poroda izvanbračnog djeteta (čl. 74.) i uzdržavanje izvanbračnog roditelja.</li>
</ul>`
    }
  },

  imovinskiOdnosi: {
    id: "oba08cat",
    name: "Imovinski odnosi bračnih drugova",
    icon: "fa-house",
    color: "#15803d",
    flashcards: [
      {"id":"oba08c01","question":"Što je bračna stečevina?","answer":"Imovina koju su bračni drugovi stekli radom za vrijeme trajanja bračne zajednice ili koja potječe iz te imovine.","explanation":"Čl. 36. st. 1. ObZ-a. Odlučni su rad i vrijeme trajanja bračne zajednice."},
      {"id":"oba08c02","question":"U kojem su omjeru bračni drugovi suvlasnici bračne stečevine?","answer":"U jednakim dijelovima, ako nisu drukčije ugovorili (npr. bračnim ugovorom).","explanation":"Čl. 36. st. 3. ObZ-a; omjer se može promijeniti samo ugovorom."},
      {"id":"oba08c03","question":"Koji dobici se izričito smatraju bračnom stečevinom?","answer":"Dobitak od igara na sreću te imovinska korist od autorskog prava i srodnih prava ostvarena tijekom bračne zajednice.","explanation":"Čl. 36. st. 2. ObZ-a. Samo autorsko djelo nije stečevina, nego vlastita imovina autora."},
      {"id":"oba08c04","question":"Što je vlastita imovina bračnog druga?","answer":"Imovina koju ima u času sklapanja braka te ona stečena u braku na pravnom temelju različitom od rada (npr. nasljedstvo, dar).","explanation":"Čl. 39. st. 1. i 2. ObZ-a. Autorsko djelo je vlastita imovina onoga tko ga je stvorio (st. 3.)."},
      {"id":"oba08c05","question":"Čija je vlastita imovina autorsko djelo nastalo u braku, a čija imovinska korist od njega?","answer":"Djelo je vlastita imovina autora; imovinska korist ostvarena tijekom bračne zajednice je bračna stečevina.","explanation":"Čl. 39. st. 3. i čl. 36. st. 2. ObZ-a; često ispitna zamka."},
      {"id":"oba08c06","question":"Što se pretpostavlja kod poslova redovite uprave bračnom stečevinom?","answer":"Smatra se da je drugi bračni drug dao suglasnost, ako se ne dokaže suprotno.","explanation":"Čl. 37. st. 1. ObZ-a: redovito održavanje, iskorištavanje i upotreba stvari za redovitu svrhu."},
      {"id":"oba08c07","question":"Što je potrebno za izvanredne poslove na bračnoj stečevini?","answer":"Zajedničko poduzimanje posla ili pisana suglasnost drugoga bračnog druga s potpisom ovjerenim kod javnog bilježnika.","explanation":"Čl. 37. st. 2. ObZ-a (npr. otuđenje cijele stvari, hipoteka, zakup dulji od godine dana)."},
      {"id":"oba08c08","question":"Što ako izvanredni posao bude poduzet bez suglasnosti drugog bračnog druga?","answer":"Ne utječe na prava poštene treće osobe, a bračni drug ima pravo na naknadu štete od drugog bračnog druga.","explanation":"Čl. 37. st. 3. ObZ-a: zaštićena je poštena treća osoba."},
      {"id":"oba08c09","question":"Što je bračni ugovor i što se njime može urediti?","answer":"Ugovor kojim bračni drugovi uređuju imovinskopravne odnose na postojećoj ili budućoj imovini.","explanation":"Čl. 40. st. 1. ObZ-a. Bez bračnog ugovora primjenjuje se zakonsko uređenje (čl. 34.)."},
      {"id":"oba08c10","question":"Kojeg oblika mora biti bračni ugovor?","answer":"Pisan, a potpisi bračnih drugova moraju biti ovjereni kod javnog bilježnika.","explanation":"Čl. 40. st. 3. ObZ-a; ovjera potpisa kod javnog bilježnika dio je zakonom propisanog oblika bračnog ugovora."},
      {"id":"oba08c11","question":"Kada bračni ugovor djeluje prema trećim osobama?","answer":"Kad su uglavci o upravljanju ili raspolaganju imovinom upisani u zemljišne knjige ili druge javne upisnike.","explanation":"Čl. 40. st. 2. ObZ-a; vrijedi ondje gdje je upis nužan za stjecanje prava."},
      {"id":"oba08c12","question":"Tko i kako sklapa bračni ugovor za bračnog druga lišenog poslovne sposobnosti?","answer":"Njegov skrbnik, uz prethodno odobrenje Hrvatskog zavoda za socijalni rad, u obliku javnobilježničkog akta.","explanation":"Čl. 41. ObZ-a; odnosi se na izvanredne imovinske pravne poslove."},
      {"id":"oba08c13","question":"Što je zabranjeno ugovoriti bračnim ugovorom?","answer":"Primjenu stranoga prava na imovinskopravne odnose bračnih drugova.","explanation":"Čl. 42. ObZ-a; zakonom izričito zabranjen uglavak."},
      {"id":"oba08c14","question":"Odgovara li bračni drug za obveze koje je drugi preuzeo sam?","answer":"Ne, za obveze prije braka i samostalno preuzete obveze izvan tekućih potreba obitelji drugi bračni drug ne odgovara.","explanation":"Čl. 43. ObZ-a (pojedinačne obveze)."},
      {"id":"oba08c15","question":"Za koje obveze bračni drugovi odgovaraju solidarno?","answer":"Za obveze radi tekućih potreba bračne i obiteljske zajednice te one preuzete zajednički u vezi s bračnom stečevinom.","explanation":"Čl. 44. st. 1. ObZ-a; odgovara se bračnom stečevinom i vlastitom imovinom."},
      {"id":"oba08c16","question":"Što ako je jedan bračni drug platio više od svojeg dijela zajedničkog duga?","answer":"Ima pravo na naknadu razlike od drugog bračnog druga; smatra se da odgovaraju u jednakim dijelovima.","explanation":"Čl. 44. st. 2. i 3. ObZ-a; regres, osim ako su drukčije ugovorili."},
      {"id":"oba08c17","question":"Što je potrebno da bračni drug otuđi ili optereti obiteljski dom?","answer":"Pisana suglasnost drugog bračnog druga s ovjerom potpisa kod javnog bilježnika; ako je neopravdano odbije, može je zamijeniti sud.","explanation":"Čl. 32. st. 2. i 4. ObZ-a; vrijedi za dom koji je bračna stečevina, a u njemu stanuje i dijete pod roditeljskom skrbi."},
      {"id":"oba08c18","question":"Kako se uređuju imovinski odnosi nakon prestanka braka ili bračne zajednice?","answer":"Sporazumno, a ako sporazuma nema, sudskom odlukom.","explanation":"Čl. 45. ObZ-a; ako ObZ nešto ne uređuje, primjenjuju se stvarnopravni i obveznopravni propisi."},
      {"id":"oba08c19","question":"Što se događa s pokretninama koje pretežito koriste maloljetna djeca pri razvrgnuću bračne stečevine?","answer":"Ne uzimaju se u obzir, nego ostaju u posjedu djece, odnosno roditelja s kojim će djeca stanovati.","explanation":"Čl. 46. st. 1. ObZ-a; zaštita dobrobiti djece."},
      {"id":"oba08c20","question":"Može li sud jednom roditelju dodijeliti pravo stanovanja u obiteljskom domu?","answer":"Da, na zahtjev bračnog druga, s djecom pod roditeljskom skrbi, najdulje do razvrgnuća suvlasništva na nekretnini.","explanation":"Čl. 46. st. 2. i 3. ObZ-a; sud može odrediti i paušalnu najamninu drugom roditelju."}
    ],
    quiz: [
      {"id":"oba08q01","question":"Bračni ugovor valjan je ako je sklopljen:","options":["u pisanom obliku uz ovjeru potpisa kod javnog bilježnika","usmeno, ali uz prisutnost dvaju svjedoka pri sklapanju braka","pisano, uz potvrdu Hrvatskog zavoda za socijalni rad","pisano, bez ovjere, ako je upisan u zemljišne knjige"],"correct":0},
      {"id":"oba08q02","question":"Ako bračni drugovi nisu drukčije ugovorili, bračnu stečevinu čine u suvlasništvu:","options":["onaj bračni drug koji je u radnom odnosu","oba bračna druga u jednakim dijelovima","bračni drugovi razmjerno svojim prihodima","bračni drugovi razmjerno doprinosu u stjecanju"],"correct":1},
      {"id":"oba08q03","question":"Koja se imovina NE ubraja u bračnu stečevinu?","options":["dobitak od igara na sreću ostvaren tijekom braka","plaća koju je bračni drug primio za rad u braku","imovinska korist od autorskog prava ostvarena u braku","nekretnina koju je bračni drug naslijedio u braku"],"correct":3},
      {"id":"oba08q04","question":"Za otuđenje cijele nekretnine koja je bračna stečevina potrebno je:","options":["obavijestiti drugog bračnog druga o namjeravanom poslu prije potpisivanja ugovora","prethodno odobrenje Hrvatskog zavoda za socijalni rad uz mišljenje suda","zajedničko poduzimanje posla ili ovjerena pisana suglasnost","odluka suda donesena u parničnom postupku radi dopuštenja posla"],"correct":2},
      {"id":"oba08q05","question":"Bračni drug je bez suglasnosti drugog prodao cijelu nekretninu pošteni kupac. Prema ObZ-u:","options":["posao ne utječe na prava poštene treće osobe, a oštećeni ima pravo na naknadu štete","prodaja je ništetna i kupac mora vratiti nekretninu prodavatelju bez ikakve naknade","prodaja vrijedi ako je kupac imao pisano odobrenje nadležnog općinskog suda","prodaja vrijedi za onaj dio nekretnine koji je pripadao bračnom drugu prodavatelju"],"correct":0},
      {"id":"oba08q06","question":"Primjena stranoga prava na imovinske odnose bračnih drugova bračnim ugovorom:","options":["potrebna je potvrda matičara","dopušteno je ako je jedan bračni drug strani državljanin","primjena stranog prava nije dopuštena","dopušteno je uz suglasnost nadležnog suda"],"correct":2},
      {"id":"oba08q07","question":"Za obvezu koju je bračni drug samostalno preuzeo i koja ne služi tekućim potrebama obitelji odgovara:","options":["oba bračna druga solidarno","drugi bračni drug do visine bračne stečevine","oba bračna druga u jednakim dijelovima","samo onaj bračni drug koji ju je preuzeo"],"correct":3},
      {"id":"oba08q08","question":"Obveze radi tekućih potreba bračne i obiteljske zajednice bračni drugovi snose:","options":["solidarno, bračnom stečevinom i vlastitom imovinom","bračnom stečevinom i to razmjerno doprinosu svakog druga","podijeljeno, tako da svaki odgovara svojom vlastitom imovinom","solidarno, ali bračnom stečevinom bez vlastite imovine"],"correct":0},
      {"id":"oba08q09","question":"Bračni ugovor u ime bračnog druga lišenog poslovne sposobnosti može sklopiti:","options":["drugi bračni drug, uz prethodno odobrenje nadležnog općinskog suda","skrbnik, uz prethodno odobrenje Hrvatskog zavoda za socijalni rad","javni bilježnik, po službenoj dužnosti i bez ikakvog odobrenja","roditelj štićenika, uz prethodnu suglasnost nadležnog matičara"],"correct":1},
      {"id":"oba08q10","question":"Koja tvrdnja o autorskom djelu nastalom tijekom braka je točna?","options":["djelo i korist od njega su vlastita imovina autora, bez ikakvog izuzetka u braku","djelo i korist od njega su bračna stečevina koju bračni drugovi dijele jednako","djelo je vlastita imovina autora, korist ostvarena u braku je bračna stečevina","djelo je bračna stečevina, a korist od njega je vlastita imovina autora"],"correct":2},
      {"id":"oba08q11","question":"Pokretne stvari koje pretežito koriste maloljetna djeca pri razvrgnuću bračne stečevine:","options":["dijele se na jednake dijelove između bračnih drugova prigodom razvrgnuća","prodaju se, a dobiveni novac dijeli se među bračnim drugovima na jednake dijelove","pripadaju onom roditelju koji ima viša mjesečna primanja i veći dohodak","ostaju u posjedu djece, odnosno roditelja s kojim će stanovati"],"correct":3},
      {"id":"oba08q12","question":"Bračni drug neopravdano odbija dati suglasnost za otuđenje obiteljskog doma. Što može učiniti drugi bračni drug?","options":["tražiti da sud u izvanparničnom postupku zamijeni suglasnost","samostalno prodati dom jer je suvlasnik u polovici i ima pravo raspolagati","pokrenuti postupak radi poništaja braka pred nadležnim općinskim sudom","tražiti da Hrvatski zavod za socijalni rad odluči o prodaji doma"],"correct":0},
      {"id":"oba08q13","question":"Tijekom braka jedan bračni drug mora imati suglasnost drugoga za otuđenje obiteljskog doma kad:","options":["je dom vlastita imovina bračnog druga koji ga otuđuje, a drugi u njemu stanuje","je dom bračna stečevina, a u njemu stanuju bračni drug i dijete pod skrbi","u domu stanuje bračni drug koji ga namjerava otuđiti, bez djece","je dom stečen nasljeđivanjem prije sklapanja braka i upisan na jednog druga"],"correct":1}
    ],
    fillBlanks: [
      {"id":"oba08f01","sentence":"Bračni drugovi su u jednakim dijelovima _______ bračne stečevine, ako nisu drukčije ugovorili.","answer":"suvlasnici","hint":"Vlasnici zajedničke stvari, svaki u idealnom dijelu."},
      {"id":"oba08f02","sentence":"Za obveze radi tekućih potreba obitelji bračni drugovi odgovaraju _______, bračnom stečevinom i vlastitom imovinom.","answer":"solidarno","hint":"Vjerovnik može tražiti cijeli dug od svakoga."},
      {"id":"oba08f03","sentence":"Imovina koju bračni drug ima u trenutku sklapanja braka ostaje njegova _______ imovina.","answer":"vlastita","hint":"Nije bračna stečevina."},
      {"id":"oba08f04","sentence":"Bračnim ugovorom nije dopušteno ugovoriti primjenu _______ prava na imovinskopravne odnose.","answer":"stranoga","hint":"Pravo druge države."},
      {"id":"oba08f05","sentence":"Bračni ugovor sklapa se u pisanom obliku, a potpisi moraju biti ovjereni kod javnog _______.","answer":"bilježnika","hint":"Osoba koja ovjerava potpise i sastavlja javne isprave."},
      {"id":"oba08f06","sentence":"Nepostojanje suglasnosti za izvanredni posao ne utječe na prava poštene _______ osobe.","answer":"treće","hint":"Osoba koja nije bračni drug."},
      {"id":"oba08f07","sentence":"U ime bračnog druga lišenog poslovne sposobnosti bračni ugovor sklapa _______ uz odobrenje Hrvatskog zavoda za socijalni rad.","answer":"skrbnik","hint":"Zakonski zastupnik štićenika."},
      {"id":"oba08f08","sentence":"Pravo stanovanja jednog roditelja u obiteljskom domu može trajati najdulje do razvrgnuća _______ na nekretnini.","answer":"suvlasništva","hint":"Imovinski odnos dvije ili više osoba prema istoj nekretnini."}
    ],
    learn: {
      id: "oba08lrn",
      title: "Imovinski odnosi bračnih drugova",
      content: `<h3>Pregled i izvori</h3>
<p>Imovinske odnose bračnih drugova uređuje <strong>Obiteljski zakon</strong> (ObZ) u dijelu <em>Brak</em>, poglavlje IV. (čl. 34.–46.). Prije toga zakon u čl. 31.–33. ukratko uređuje <strong>osobna prava i dužnosti</strong> bračnih drugova. Pravilo je dvoslojno: bračni drugovi mogu imovinske odnose urediti <strong>bračnim ugovorom</strong>; ako to nisu učinili, primjenjuje se <strong>zakonsko uređenje</strong> (čl. 34.). Zakon razlikuje <strong>bračnu stečevinu</strong> i <strong>vlastitu imovinu</strong> (čl. 35.).</p>

<h3>Osobna prava i dužnosti bračnih drugova (ukratko)</h3>
<ul>
<li><strong>Ravnopravnost</strong> bračnih drugova (čl. 31. st. 1.).</li>
<li>Dužnosti: biti <strong>vjerni</strong>, uzajamno se <strong>pomagati i uzdržavati</strong>, međusobno se <strong>poštovati</strong> te održavati skladne bračne i obiteljske odnose (čl. 31. st. 2.).</li>
<li>O <strong>rađanju i podizanju djece</strong> te o poslovima u obiteljskoj zajednici odlučuju <strong>sporazumno</strong> (čl. 31. st. 3.).</li>
<li>Svaki bračni drug <strong>samostalno</strong> odlučuje o izboru rada i zanimanja (čl. 33.).</li>
<li><strong>Obiteljski dom</strong> (čl. 32.): mjesto stanovanja i obiteljsku kuću ili stan određuju sporazumno.</li>
</ul>

<h3>Zaštita obiteljskog doma (čl. 32.)</h3>
<p>Bračni drug <strong>ne smije za trajanja braka otuđiti ili opteretiti</strong> obiteljsku kuću ili stan koji je <strong>bračna stečevina</strong> i ujedno <strong>obiteljski dom</strong> u kojem stanuje drugi bračni drug i djeca pod roditeljskom skrbi, bez <strong>pisane suglasnosti drugoga bračnog druga s ovjerom potpisa kod javnog bilježnika</strong>. Isto vrijedi za <strong>otkaz ugovora o najmu</strong> stana u kojem bračni drugovi stanuju s djecom (osim službenog stana). Ako bračni drug <strong>bez opravdanog razloga odbije</strong> dati suglasnost, <strong>sud</strong> u <strong>izvanparničnom postupku</strong> može rješenjem <strong>zamijeniti suglasnost</strong>, vodeći računa o stambenim potrebama obaju bračnih drugova i djece.</p>

<h3>Bračna stečevina (čl. 36.–38.)</h3>
<p><strong>Pojam:</strong> imovina koju su bračni drugovi <strong>stekli radom za vrijeme trajanja bračne zajednice</strong> ili koja <strong>potječe iz te imovine</strong> (npr. plodovi, zamjenska stvar). Posebno je određeno da su <strong>dobitak od igara na sreću</strong> i <strong>imovinska korist od autorskog prava</strong> i srodnih prava ostvarena tijekom bračne zajednice <strong>bračna stečevina</strong>.</p>
<p><strong>Udjeli:</strong> bračni drugovi su <strong>suvlasnici u jednakim dijelovima</strong>, ako nisu drukčije ugovorili. Drukčiji omjer, dakle, moguć je samo ugovorom.</p>
<p><strong>Uknjižba:</strong> vlasništvo na nekretnini koja je bračna stečevina može se uknjižiti i na temelju prijedloga obaju bračnih drugova koji sadrži <strong>izričitu, pisanu i bezuvjetnu izjavu</strong> jednog da pristaje na uknjižbu drugoga (u jednakim dijelovima ili drukčije ako su tako ugovorili); njegov <strong>potpis mora biti ovjeren kod javnog bilježnika</strong>.</p>
<p><strong>Primjena drugih propisa:</strong> na bračnu stečevinu primjenjuju se i stvarnopravni i obveznopravni propisi, ako ObZ ne određuje drukčije (čl. 38.).</p>

<h3>Upravljanje i raspolaganje bračnom stečevinom (čl. 37.)</h3>
<table>
<thead><tr><th>Vrsta posla</th><th>Što je potrebno</th></tr></thead>
<tbody>
<tr><td><strong>Redovita uprava</strong> (redovito održavanje, iskorištavanje i upotreba stvari za redovitu svrhu)</td><td>Pretpostavlja se suglasnost drugog bračnog druga, ako se ne dokaže suprotno</td></tr>
<tr><td><strong>Izvanredni poslovi</strong> na nekretninama i pokretninama koje se upisuju u javne upisnike (promjena namjene, veći popravci, dogradnja, nadogradnja, preuređenje, otuđenje cijele stvari, zakup ili najam dulji od jedne godine, hipoteka na cijeloj stvari, zalog pokretne stvari, služnosti, stvarni teret, pravo građenja)</td><td>Zajedničko poduzimanje posla ili <strong>pisana suglasnost drugoga bračnog druga s ovjerom potpisa kod javnog bilježnika</strong></td></tr>
</tbody>
</table>
<p><strong>Učinak nedostatka suglasnosti:</strong> ne utječe na prava i obveze <strong>poštene treće osobe</strong>. Bračni drug bez čije je suglasnosti izvanredni posao poduzet ima pravo na <strong>naknadu štete</strong> od drugog bračnog druga.</p>

<h3>Vlastita imovina (čl. 39.)</h3>
<ul>
<li>Imovina koju bračni drug ima u <strong>trenutku sklapanja braka</strong>.</li>
<li>Imovina stečena tijekom bračne zajednice na <strong>pravnom temelju različitom od rada</strong> (npr. <strong>nasljedstvo, darovanje</strong>).</li>
<li><strong>Autorsko djelo</strong> je vlastita imovina onoga tko ga je stvorio; ali <strong>imovinska korist</strong> ostvarena u braku je bračna stečevina.</li>
</ul>

<h3>Ugovorno uređenje: bračni ugovor (čl. 40.–42.)</h3>
<table>
<thead><tr><th>Pitanje</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Predmet</td><td>Imovinskopravni odnosi na <strong>postojećoj ili budućoj imovini</strong> (čl. 40. st. 1.)</td></tr>
<tr><td>Oblik</td><td><strong>Pisan</strong>, potpisi bračnih drugova <strong>ovjereni kod javnog bilježnika</strong> (čl. 40. st. 3.)</td></tr>
<tr><td>Učinak prema trećima</td><td>Uglavci o upravljanju ili raspolaganju imovinom djeluju prema trećima ako su <strong>upisani u zemljišne knjige</strong> ili javne upisnike u kojima je upis nužan za stjecanje prava (čl. 40. st. 2.)</td></tr>
<tr><td>Osoba lišena poslovne sposobnosti</td><td>Za izvanredne imovinske pravne poslove ugovor sklapa <strong>skrbnik</strong> uz <strong>prethodno odobrenje Hrvatskog zavoda za socijalni rad</strong>, u obliku <strong>javnobilježničkog akta</strong> (čl. 41.)</td></tr>
<tr><td>Ograničenje</td><td>Nije dopušteno ugovoriti <strong>primjenu stranoga prava</strong> na imovinskopravne odnose (čl. 42.)</td></tr>
</tbody>
</table>

<h3>Odgovornost bračnih drugova za obveze prema trećima (čl. 43.–44.)</h3>
<table>
<thead><tr><th>Vrsta obveze</th><th>Tko odgovara</th></tr></thead>
<tbody>
<tr><td><strong>Pojedinačne</strong>: obveze prije braka te samostalno preuzete obveze koje nisu tekuće potrebe obitelji (čl. 43.)</td><td>Samo bračni drug koji ih je preuzeo; drugi ne odgovara</td></tr>
<tr><td><strong>Solidarne</strong>: obveze za tekuće potrebe bračne i obiteljske zajednice te obveze koje su zajednički preuzeli u vezi s bračnom stečevinom (čl. 44.)</td><td>Oba bračna druga <strong>solidarno</strong>, bračnom stečevinom i vlastitom imovinom</td></tr>
</tbody>
</table>
<p><strong>Regres:</strong> tko je iz svojeg suvlasničkog dijela ili vlastite imovine platio <strong>više od svojeg dijela duga</strong>, ima pravo na naknadu razlike od drugog. Smatra se da odgovaraju <strong>u jednakim dijelovima</strong>, ako nisu drukčije ugovorili.</p>

<h3>Uređenje nakon prestanka braka i izvanbračne zajednice (čl. 45.–46. i čl. 11.)</h3>
<p>Ako bračni drugovi nakon prestanka braka (<strong>razvodom ili poništajem</strong>) ili bračne zajednice nisu imovinske odnose uredili <strong>sporazumno</strong>, uređuju se <strong>sudskom odlukom</strong> (čl. 45.). Gdje ObZ ništa ne propisuje, primjenjuju se obveznopravni, stvarnopravni i drugi imovinskopravni propisi.</p>
<p>Za <strong>zaštitu dobrobiti djece i obiteljskog doma</strong> čl. 46. propisuje:</p>
<ul>
<li><strong>pokretne stvari koje pretežito koriste maloljetna djeca</strong> ne uzimaju se u obzir pri razvrgnuću bračne stečevine, nego ostaju u posjedu djece, odnosno roditelja s kojim će djeca stanovati;</li>
<li>sud može na zahtjev bračnog druga odrediti da <strong>pravo stanovanja u obiteljskom domu</strong> (bračna stečevina iz čl. 32.) ostvaruje <strong>samo jedan roditelj</strong> sa zajedničkom maloljetnom djecom, i to najdulje do <strong>razvrgnuća suvlasništva</strong> na nekretnini;</li>
<li>sud može tom roditelju odrediti <strong>paušalnu najamninu</strong> drugom roditelju i plaćanje režija, uz načelo razmjernosti i pravedno postupanje prema roditelju na čiji se teret stanuje;</li>
<li>sud može <strong>odbiti zahtjev</strong> ako ukupni prihodi ne bi mogli osigurati troškove odvojenog stanovanja i života;</li>
<li>zbog promijenjenih okolnosti roditelji mogu tražiti <strong>izmjenu odluke</strong>.</li>
</ul>
<p><strong>Izvanbračna zajednica</strong> (čl. 11.): traje najmanje <strong>tri godine</strong> (kraće ako je u njoj rođeno zajedničko dijete ili je nastavljena sklapanjem braka) i stvara <strong>osobne i imovinske učinke kao bračna</strong>, pa se na odgovarajući način primjenjuju odredbe o imovinskim odnosima bračnih drugova (uključujući stečevinu).</p>

<h3>Što je razlika između pojmova koje treba razlikovati</h3>
<table>
<thead><tr><th>Pojam</th><th>Bračna stečevina</th><th>Vlastita imovina</th></tr></thead>
<tbody>
<tr><td>Temelj stjecanja</td><td>Rad tijekom bračne zajednice (i ono što iz toga potječe)</td><td>Imovina prije braka; nasljedstvo, dar, drugi temelj</td></tr>
<tr><td>Vlasništvo</td><td>Suvlasništvo u jednakim dijelovima</td><td>Isključivo bračnog druga</td></tr>
<tr><td>Raspolaganje</td><td>Izvanredni poslovi traže suglasnost drugog</td><td>Slobodno, bračni drug sam odlučuje</td></tr>
</tbody>
</table>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Što ulazi u bračnu stečevinu</strong> (i da je imovinska korist od autorskog djela stečevina, a samo djelo vlastita imovina).</li>
<li><strong>Što je bračni ugovor</strong>, njegov oblik i ograničenja.</li>
<li><strong>Što je potrebno za izvanredno raspolaganje</strong> bračnom stečevinom.</li>
<li><strong>Odgovornost za obveze</strong>: pojedinačne i solidarne (tekuće potrebe obitelji i zajednička obveza vezana uz stečevinu).</li>
<li>Uknjižba vlasništva na nekretnini koja je bračna stečevina (izjava s ovjerom potpisa).</li>
</ul>`
    }
  },

  utvrdjivanjePodrijetla: {
    id: "oba09cat",
    name: "Utvrđivanje majčinstva i očinstva",
    icon: "fa-baby",
    color: "#c2410c",
    flashcards: [
      {"id":"oba09c01","question":"Na koje se načine može utvrditi majčinstvo?","answer":"Presumpcijom majčinstva, priznanjem ili sudskom odlukom.","explanation":"Redoslijed je ujedno i hijerarhija: sudska odluka dolazi tek kad majčinstvo nije utvrđeno presumpcijom ili priznanjem (čl. 58. i 59. ObZ-a)."},
      {"id":"oba09c02","question":"Što je presumpcija majčinstva?","answer":"Djetetova majka jest žena koja ga je rodila.","explanation":"Pravilo vrijedi i kad je dijete začeto darovanom jajnom stanicom ili zametkom (čl. 58.a i 82. ObZ-a)."},
      {"id":"oba09c03","question":"Pred kojim se tijelima priznaje majčinstvo?","answer":"Na zapisnik pred matičarom, Hrvatskim zavodom za socijalni rad ili sudom; može se priznati i u oporuci.","explanation":"Tijela zapisnik bez odgode dostavljaju matičaru nadležnom za upis djeteta (čl. 58.b ObZ-a)."},
      {"id":"oba09c04","question":"Tko može priznati majčinstvo?","answer":"Punoljetna osoba neovisno o poslovnoj sposobnosti; maloljetnica od 16 godina ako shvaća posljedice; mlađa od 16 uz suglasnost zakonskog zastupnika.","explanation":"Isti uvjeti vrijede za priznanje očinstva (čl. 58.c ObZ-a)."},
      {"id":"oba09c05","question":"Što je potrebno da se priznanje majčinstva upiše u maticu rođenih?","answer":"Prethodno mišljenje Hrvatskog zavoda za socijalni rad i pristanak djeteta koje je navršilo 14 godina.","explanation":"Zavod mišljenje dostavlja u roku od 15 dana od zahtjeva matičara (čl. 58.d ObZ-a)."},
      {"id":"oba09c06","question":"Koje su posebne odredbe o priznanju majčinstva?","answer":"Priznanje je neopozivo; nakon djetetove smrti majčinstvo se ne može priznati, osim ako dijete ima potomstvo.","explanation":"Neopozivost štiti stabilnost djetetova statusa (čl. 58.e ObZ-a)."},
      {"id":"oba09c07","question":"Tko može podnijeti tužbu radi utvrđivanja majčinstva?","answer":"Dijete, žena koja sebe smatra majkom djeteta i Hrvatski zavod za socijalni rad.","explanation":"Ako osoba za koju se tvrdi da je majka nije živa, tuži se njezine nasljednike (čl. 59. ObZ-a)."},
      {"id":"oba09c08","question":"Na koje se načine može utvrditi očinstvo?","answer":"Presumpcijom bračnog očinstva, priznanjem ili sudskom odlukom.","explanation":"Za razliku od majčinstva, presumpcija je vezana uz brak majke (čl. 60. ObZ-a)."},
      {"id":"oba09c09","question":"Što je presumpcija bračnog očinstva?","answer":"Ocem se smatra majčin muž ako je dijete rođeno za trajanja braka ili do 300 dana od prestanka braka.","explanation":"Prestanak braka znači smrt, razvod ili poništaj (čl. 61. st. 1. ObZ-a)."},
      {"id":"oba09c10","question":"Tko je otac ako se majka u roku od 300 dana od prestanka braka preudala?","answer":"Muž majke iz posljednjega sklopljenog braka.","explanation":"Kasniji brak ima prednost pred ranijim, pa se presumpcije ne sudaraju (čl. 61. st. 2. ObZ-a)."},
      {"id":"oba09c11","question":"Što je iznimka od presumpcije bračnog očinstva?","answer":"Muškarac koji sebe smatra ocem može uz pristanak majke i njezina muža priznati dijete do upisa u maticu rođenih.","explanation":"Bez ove iznimke priznanje bi bilo isključeno jer je otac već određen presumpcijom (čl. 61.a ObZ-a)."},
      {"id":"oba09c12","question":"Pred kojim se tijelima priznaje očinstvo?","answer":"Pred matičarom, Hrvatskim zavodom za socijalni rad, sudom, u konzularnom uredu ili u oporuci.","explanation":"Maloljetna osoba i osoba lišena poslovne sposobnosti izjavu daju pred Hrvatskim zavodom za socijalni rad (čl. 62. ObZ-a)."},
      {"id":"oba09c13","question":"Koji su pristanci potrebni za upis priznanja očinstva?","answer":"Pristanak majke i pristanak djeteta od 14 godina; uz iznimku iz čl. 61. i pristanak majčina muža.","explanation":"Pristanak maloljetne majke ovisi o dobi i zrelosti, a od 16 godina daje se samostalno (čl. 64. st. 1. ObZ-a)."},
      {"id":"oba09c14","question":"Što ako majka nije živa ili joj je boravište nepoznato najmanje dva mjeseca?","answer":"Potrebni su pristanak djetetova skrbnika uz prethodno odobrenje Zavoda i pristanak djeteta od 14 godina.","explanation":"Dijete tako ne ostaje bez oca zbog nedostupnosti majke (čl. 64. st. 3. ObZ-a)."},
      {"id":"oba09c15","question":"Koje su posebne odredbe o priznanju očinstva?","answer":"Priznanje je neopozivo; začeto dijete djeluje ako se rodi živo; nakon smrti djeteta samo ako ima potomstvo.","explanation":"Iznimno se očinstvo može priznati i mrtvorođenu djetetu uz pisani pristanak majke (čl. 65. ObZ-a)."},
      {"id":"oba09c16","question":"Što matičar čini kad primi priznanje očinstva bez potrebnih pristanaka?","answer":"Traži ih od osoba; rok za pristanak je 15 dana od dostave poziva, a priznatelja obavijesti u roku od 30 dana.","explanation":"Pristanke djeteta traži posredstvom Hrvatskog zavoda za socijalni rad (čl. 66. ObZ-a)."},
      {"id":"oba09c17","question":"Što čini matičar kad nema podatka o ocu?","answer":"Upoznaje majku s djetetovim pravom da zna tko mu je otac; njezina izjava o ocu vrijedi kao pristanak na priznanje.","explanation":"Ako upiše dijete bez oca, odmah obavještava Zavod prema prebivalištu majke (čl. 67. ObZ-a)."},
      {"id":"oba09c18","question":"Što čini Zavod kad nema podatka o ocu?","answer":"U roku od 15 dana poziva majku da izjavi koga smatra ocem; uz njezinu pisanu suglasnost kao zastupnik djeteta pokreće utvrđivanje očinstva.","explanation":"Imenovanu osobu Zavod poziva u roku od 15 dana (čl. 68. i 69. ObZ-a)."},
      {"id":"oba09c19","question":"Tko može podnijeti tužbu radi utvrđivanja očinstva?","answer":"Dijete, majka djeteta, muškarac koji sebe smatra ocem djeteta i Hrvatski zavod za socijalni rad.","explanation":"Ako je navodni otac umro, tuži se njegove nasljednike (čl. 71. i 72. ObZ-a)."},
      {"id":"oba09c20","question":"Koji su rokovi za tužbe radi utvrđivanja podrijetla?","answer":"Dijete do 25. godine života; majka, žena koja sebe smatra majkom i Zavod do 18. godine života djeteta.","explanation":"Rokovi su u čl. 383.–387. ObZ-a, a čl. 73. samo upućuje na njih."},
      {"id":"oba09c21","question":"Koji rok ima muškarac koji sebe smatra ocem?","answer":"Godinu dana od obavijesti da nije pribavljen pristanak, najkasnije do djetetove 18. godine.","explanation":"Rok teče od obavijesti matičara o nepribavljenim pristancima (čl. 385. st. 2. ObZ-a)."},
      {"id":"oba09c22","question":"Koji je rok za tužbu protiv nasljednika umrle osobe?","answer":"Godinu dana od smrti navodnog roditelja ili šest mjeseci od pravomoćnosti rješenja o nasljeđivanju.","explanation":"Rok vrijedi za utvrđivanje i majčinstva i očinstva (čl. 386. ObZ-a)."}
    ],
    quiz: [
      {"id":"oba09q01","question":"Prema presumpciji majčinstva djetetova je majka:","options":["žena čija je genetska osnova pronađena u djetetu","žena upisana u maticu vjenčanih uz muža","žena koja je dijete rodila","žena koja je dijete prva priznala"],"correct":2},
      {"id":"oba09q02","question":"Prethodno mišljenje za upis priznanja majčinstva u maticu rođenih daje:","options":["matičar nadležan za upis djeteta u maticu rođenih","Hrvatski zavod za socijalni rad prema mjestu rođenja djeteta","općinski sud nadležan prema prebivalištu majke i prebivalištu djeteta","javni bilježnik pred kojim su dani svi pristanci"],"correct":1},
      {"id":"oba09q03","question":"Presumpcija bračnog očinstva vrijedi za dijete rođeno u razdoblju od prestanka braka do:","options":["180 dana","200 dana","365 dana","300 dana"],"correct":3},
      {"id":"oba09q04","question":"Ako se majka u roku od 300 dana od prestanka prvog braka preudala, ocem se smatra:","options":["muž majke iz posljednjega sklopljenog braka","muž majke iz prvog, prestalog braka","muškarac kojeg majka imenuje pred matičarom","nitko, jer se očinstvo tada uvijek utvrđuje sudom"],"correct":0},
      {"id":"oba09q05","question":"Pristanak djeteta za upis priznanja očinstva potreban je ako je dijete navršilo:","options":["dvanaest godina života","petnaest godina života","šesnaest godina života","četrnaest godina"],"correct":3},
      {"id":"oba09q06","question":"Priznanje očinstva u pravilu je:","options":["opozivo u roku od šest mjeseci","neopozivo","opozivo do upisa u maticu rođenih","opozivo uz pristanak majke djeteta"],"correct":1},
      {"id":"oba09q07","question":"Rok za davanje pristanka punoljetne i poslovno sposobne osobe na poziv matičara iznosi:","options":["petnaest dana od dostave poziva","osam dana od dostave poziva","trideset dana od dostave poziva","šezdeset dana od dostave poziva"],"correct":0},
      {"id":"oba09q08","question":"Kad matičar upiše dijete u maticu rođenih bez podataka o ocu, o tome odmah obavještava:","options":["županijsko državno odvjetništvo nadležno prema prebivalištu majke","ministarstvo nadležno za poslove pravosuđa i uprave","Hrvatski zavod za socijalni rad prema prebivalištu majke","općinski sud nadležan prema rođenju djeteta"],"correct":2},
      {"id":"oba09q09","question":"Majka koja je dala pisanu suglasnost Hrvatskom zavodu za socijalni rad:","options":["mora sama pokrenuti postupak pred nadležnim sudom","mora čekati do djetetove punoljetnosti i tek tada tužiti","može tada priznati očinstvo samo u oporuci","ima Zavod koji kao zastupnik djeteta pokreće postupak"],"correct":3},
      {"id":"oba09q10","question":"Majka djeteta tužbu radi utvrđivanja očinstva može podnijeti do:","options":["navršene osamnaeste godine života djeteta","navršene sedme godine života djeteta","navršene dvadeset pete godine života djeteta","šest mjeseci od rođenja djeteta"],"correct":0},
      {"id":"oba09q11","question":"Dijete tužbu radi utvrđivanja očinstva može podnijeti do navršene:","options":["osamnaeste godine života","dvadeset pete godine života","dvadeset i prve godine života","sedme godine života"],"correct":1},
      {"id":"oba09q12","question":"Rok muškarca koji sebe smatra ocem za tužbu utvrđivanja očinstva teče od:","options":["rođenja djeteta, a traje šest mjeseci","upisa djeteta u maticu rođenih, a traje tri godine","obavijesti da nema pristanka, rok je godinu dana","smrti majke djeteta, a traje dvije godine"],"correct":2},
      {"id":"oba09q13","question":"Rok za izvođenje dokaza medicinskim vještačenjem u postupku utvrđivanja očinstva ne može biti dulji od:","options":["tri mjeseca od dostave rješenja strankama","šest mjeseci od dostave rješenja strankama","trideset dana od dostave rješenja strankama","godine dana od dostave rješenja strankama"],"correct":0},
      {"id":"oba09q14","question":"Protiv drugostupanjske presude o utvrđivanju majčinstva ili očinstva:","options":["žalba nije dopuštena","dopuštena je revizija","dopušten je samo prijedlog za ponavljanje postupka","dopušten je samo ustavni zahtjev"],"correct":1}
    ],
    fillBlanks: [
      {"id":"oba09f01","sentence":"Prema presumpciji majčinstva, djetetova majka jest žena koja je dijete _______.","answer":"rodila","hint":"Glagol u ženskom rodu, prošlo vrijeme."},
      {"id":"oba09f02","sentence":"Majčin muž smatra se ocem djeteta rođenog do _______ dana od prestanka braka.","answer":"tristo","hint":"Broj ispisan slovima."},
      {"id":"oba09f03","sentence":"Priznanje očinstva je _______, što znači da se ne može naknadno povući.","answer":"neopozivo","hint":"Pravno svojstvo same izjave."},
      {"id":"oba09f04","sentence":"Za upis priznanja očinstva potreban je pristanak djeteta koje je navršilo _______ godina.","answer":"četrnaest","hint":"Broj ispisan slovima, manji od punoljetnosti."},
      {"id":"oba09f05","sentence":"Dijete može podnijeti tužbu radi utvrđivanja očinstva do navršene _______ godine života.","answer":"dvadeset i pete","hint":"Redni broj ispisan slovima."},
      {"id":"oba09f06","sentence":"Ako osoba za koju se tvrdi da je otac nije živa, tužba se podnosi protiv njegovih _______.","answer":"nasljednika","hint":"Osobe koje nasljeđuju ostavinu."},
      {"id":"oba09f07","sentence":"Hrvatski zavod za socijalni rad poziva majku da izjavi koga smatra ocem u roku od _______ dana.","answer":"petnaest","hint":"Broj ispisan slovima, jednak roku za mišljenje zavoda."},
      {"id":"oba09f08","sentence":"Majka djeteta tužbu radi utvrđivanja očinstva može podnijeti do navršene _______ godine života djeteta.","answer":"osamnaeste","hint":"Redni broj ispisan slovima."}
    ],
    learn: {
      id: "oba09lrn",
      title: "Utvrđivanje majčinstva i očinstva",
      content: `<h3>Zašto je podrijetlo važno</h3>
<p>Utvrđivanje majčinstva i očinstva određuje <strong>tko je pravno majka i otac djeteta</strong>, a od toga ovise roditeljska skrb, uzdržavanje, nasljeđivanje i prezime. Obiteljski zakon (ObZ) u trećem dijelu, pod naslovom „Majčinstvo i očinstvo“, razlikuje <strong>utvrđivanje</strong> (kad podrijetlo još nije upisano) i <strong>osporavanje</strong> (kad je upisano, a tvrdi se da nije istinito).</p>
<p>Odredbe o načinima utvrđivanja nalaze se u čl. 58.–74. ObZ-a, a <strong>rokovi za tužbe</strong> su u postupovnim odredbama, čl. 383.–387. ObZ-a. Zakon se u materijalnim odredbama samo poziva na te rokove (čl. 59. st. 5. i čl. 73.), pa ih treba učiti zajedno.</p>

<h3>Utvrđivanje majčinstva</h3>
<p>Majčinstvo se može utvrditi na tri načina (čl. 58.): <strong>presumpcijom majčinstva</strong>, <strong>priznanjem</strong> ili <strong>sudskom odlukom</strong>.</p>
<h4>Presumpcija majčinstva</h4>
<p>Djetetova majka jest <strong>žena koja ga je rodila</strong> (čl. 58.a). Pravilo vrijedi i za dijete začeto darovanom jajnom stanicom ili darovanim zametkom (čl. 82. ObZ-a).</p>
<h4>Priznanje majčinstva</h4>
<ul>
<li><strong>Oblik:</strong> izjava na zapisnik pred matičarom, Hrvatskim zavodom za socijalni rad (u daljnjem tekstu: Zavod) ili sudom; može se dati i <strong>u oporuci</strong> (čl. 58.b). Zapisnik se bez odgode dostavlja matičaru nadležnom za upis djeteta.</li>
<li><strong>Maloljetna osoba ili osoba lišena poslovne sposobnosti</strong> u dijelu koji se odnosi na osobna stanja izjavu daje pred Zavodom prema svom prebivalištu odnosno boravištu.</li>
<li><strong>Tko priznaje (čl. 58.c):</strong> punoljetna osoba neovisno o poslovnoj sposobnosti; maloljetna osoba koja je navršila 16 godina ako shvaća značenje i pravne posljedice priznanja; maloljetna osoba mlađa od 16 godina uz suglasnost zakonskog zastupnika (ako su zastupnici roditelji, potrebna je suglasnost prema čl. 100.).</li>
<li><strong>Uvjeti upisa (čl. 58.d):</strong> prethodno mišljenje Zavoda nadležnog prema mjestu djetetova rođenja (dostavlja ga u roku od <strong>15 dana</strong> od zahtjeva matičara) i <strong>pristanak djeteta</strong> koje je navršilo 14 godina.</li>
<li><strong>Posebne odredbe (čl. 58.e):</strong> priznanje je <strong>neopozivo</strong>; majčinstvo se ne može priznati nakon djetetove smrti, osim ako dijete ima potomstvo.</li>
</ul>
<h4>Postupanje matičara (čl. 58.f)</h4>
<p>Ako primi izjavu bez pristanaka, suglasnosti i prethodnog mišljenja, matičar ih sam traži. Poziv za punoljetne i poslovno sposobne osobe dostavlja osobno, a rok za pristanak je <strong>15 dana</strong> od dostave. Pristanke djeteta i osobe lišene poslovne sposobnosti traži preko Zavoda, koji ih mora dostaviti u roku od 15 dana. Priznatelja i njegove zakonske zastupnike matičar u roku od <strong>30 dana</strong> od priznanja obavještava jesu li pristanci pribavljeni.</p>
<h4>Utvrđivanje sudskom odlukom (čl. 59.)</h4>
<p>Ako majčinstvo nije utvrđeno presumpcijom ni priznanjem, utvrđuje se u sudskom postupku. Tužbu mogu podnijeti:</p>
<ul>
<li>dijete,</li>
<li>žena koja sebe smatra majkom djeteta,</li>
<li>Zavod.</li>
</ul>
<p>Ako je moguća majka lišena poslovne sposobnosti u dijelu koji se odnosi na osobna stanja, a priznanje nije uspjelo, njezin je skrbnik dužan pokrenuti postupak u roku od <strong>30 dana</strong> od obavijesti da pristanak nije pribavljen. Ako navodna majka nije živa, tuži se njezine nasljednike.</p>

<h3>Utvrđivanje očinstva</h3>
<p>Očinstvo se može utvrditi (čl. 60.): <strong>presumpcijom bračnog očinstva</strong>, <strong>priznanjem</strong> ili <strong>sudskom odlukom</strong>. Za razliku od majčinstva, presumpcija ovdje počiva na braku majke.</p>
<h4>Presumpcija bračnog očinstva (čl. 61.)</h4>
<table>
<thead><tr><th>Situacija</th><th>Tko je otac</th></tr></thead>
<tbody>
<tr><td>dijete rođeno za trajanja braka</td><td>majčin muž</td></tr>
<tr><td>dijete rođeno do 300 dana od prestanka braka (smrt, razvod, poništaj)</td><td>majčin muž iz tog braka</td></tr>
<tr><td>majka je u 300 dana od prestanka braka sklopila novi brak</td><td>muž iz posljednjega sklopljenog braka</td></tr>
<tr><td>brak ne postoji (nisu ispunjene pretpostavke za postojanje braka, čl. 23.)</td><td>presumpcija se ne primjenjuje; očinstvo se utvrđuje priznanjem ili sudom</td></tr>
</tbody>
</table>
<h4>Iznimka od presumpcije (čl. 61.a)</h4>
<p>Muškarac koji sebe smatra ocem djeteta rođenog za trajanja braka ili u 300 dana od prestanka braka razvodom ili poništajem može <strong>uz pristanak majke i majčina muža</strong> priznati dijete, i to <strong>do upisa djeteta u maticu rođenih</strong>. Isto vrijedi kad je dijete rođeno u novom braku sklopljenom u 300 dana od prestanka prethodnog; tada je potreban pristanak majke i muža iz kasnijeg braka. Na to se priznanje primjenjuju opća pravila o priznanju očinstva.</p>
<h4>Priznanje očinstva</h4>
<ul>
<li><strong>Oblik (čl. 62.):</strong> na zapisnik pred matičarom, Zavodom ili sudom, u oporuci te na zapisnik u <strong>konzularnom uredu ili diplomatskom predstavništvu</strong> RH. Maloljetnik i osoba lišena poslovne sposobnosti (u dijelu osobnih stanja) izjavu daju pred Zavodom.</li>
<li><strong>Tko priznaje (čl. 63.):</strong> ista tri slučaja kao kod majčinstva: punoljetna osoba neovisno o poslovnoj sposobnosti; maloljetnik od 16 godina ako shvaća posljedice; mlađi od 16 uz suglasnost zakonskog zastupnika.</li>
</ul>
<table>
<thead><tr><th>Pristanak ili suglasnost (čl. 64.)</th><th>Uvjet</th></tr></thead>
<tbody>
<tr><td>majka punoljetna</td><td>neovisno o poslovnoj sposobnosti</td></tr>
<tr><td>majka maloljetna, 16 i više godina</td><td>ako shvaća značenje i posljedice pristanka</td></tr>
<tr><td>majka maloljetna, mlađa od 16 godina</td><td>uz suglasnost zakonskog zastupnika</td></tr>
<tr><td>dijete</td><td>ako je navršilo 14 godina</td></tr>
<tr><td>majka i njezin muž</td><td>kad očinstvo priznaje muškarac iz iznimke čl. 61.a</td></tr>
</tbody>
</table>
<p>Ako majka <strong>nije živa ili joj je boravište nepoznato najmanje dva mjeseca</strong>, potrebni su pristanak djetetova skrbnika uz prethodno odobrenje Zavoda i pristanak djeteta od 14 godina.</p>
<h4>Posebne odredbe (čl. 65.)</h4>
<ul>
<li>priznanje je <strong>neopozivo</strong>,</li>
<li>priznanje začetog, a nerođenog djeteta djeluje ako se dijete <strong>rodi živo</strong>,</li>
<li>nakon djetetove smrti očinstvo se ne može priznati, osim ako dijete ima potomstvo ili rođenje još nije upisano u maticu,</li>
<li>iznimno se može priznati očinstvo mrtvorođenu djetetu ili djetetu umrlom za poroda, uz vlastoručno napisan i potpisan pristanak majke (ili usmeni pred dva svjedoka ako zbog zdravlja ne može pisati),</li>

</ul>
<h4>Postupanje matičara (čl. 66. i 67.)</h4>
<p>Kad primi priznanje bez pristanaka, matičar ih traži; rok za davanje je <strong>15 dana od dostave poziva</strong>, a o ishodu obavještava priznatelja u roku od <strong>30 dana</strong> od priznanja.</p>
<p>Kad pri upisu djeteta <strong>nema podataka o ocu</strong>, matičar upoznaje majku s djetetovim pravom da zna tko mu je otac i s postupcima za ostvarenje tog prava. Majka može na zapisnik izjaviti koga smatra ocem, a ta se izjava smatra <strong>pristankom na priznanje očinstva</strong>. Ako dijete ipak upiše bez oca, matičar odmah obavještava Zavod nadležan prema prebivalištu majke.</p>
<h4>Postupanje Zavoda (čl. 68. i 69.)</h4>
<ol>
<li>U roku od <strong>15 dana</strong> od obavijesti matičara Zavod poziva majku da izjavi koga smatra ocem.</li>
<li>Upozorava je da bi radi dobrobiti djeteta trebala imenovati oca i nudi pomoć. Uz njezinu <strong>pisanu suglasnost</strong> Zavod kao zastupnik djeteta pokreće postupak utvrđivanja očinstva.</li>
<li>Kad primi majčinu izjavu, Zavod u roku od 15 dana poziva imenovanu osobu, predočuje joj izjavu i upoznaje je sa zakonom. Ako prizna očinstvo, zapisnici idu matičaru radi upisa.</li>
<li>Ako očinstvo nije utvrđeno priznanjem, majku obavještava o mogućnosti sudskog utvrđivanja.</li>
<li>Ako su majka ili mogući otac lišeni poslovne sposobnosti, njihov skrbnik mora pokrenuti postupak u roku od <strong>30 dana</strong> od obavijesti o nepribavljenom pristanku odnosno uskrati suglasnosti.</li>
</ol>
<h4>Utvrđivanje sudskom odlukom (čl. 70.–72.)</h4>
<p>Ako očinstvo nije utvrđeno presumpcijom ni priznanjem, utvrđuje se u sudskom postupku. Tužbu mogu podnijeti <strong>dijete, majka djeteta, muškarac koji sebe smatra ocem i Zavod</strong>. Ako navodni otac nije živ, tužba se podnosi protiv njegovih nasljednika.</p><p>Čl. 74.: <strong>troškove trudnoće i poroda izvanbračnog djeteta</strong> namiruju majka i otac prema svojim imovinskim mogućnostima.</p>

<h3>Rokovi za tužbe radi utvrđivanja</h3>
<table>
<thead><tr><th>Tužitelj</th><th>Što utvrđuje</th><th>Rok</th></tr></thead>
<tbody>
<tr><td>dijete (čl. 383.)</td><td>majčinstvo ili očinstvo</td><td>do navršene 25. godine života</td></tr>
<tr><td>majka djeteta (čl. 384.)</td><td>očinstvo</td><td>do navršene 18. godine života djeteta</td></tr>
<tr><td>žena koja sebe smatra majkom (čl. 385. st. 1.)</td><td>majčinstvo</td><td>do navršene 18. godine života djeteta</td></tr>
<tr><td>muškarac koji sebe smatra ocem (čl. 385. st. 2.)</td><td>očinstvo</td><td>1 godina od primitka obavijesti da nije pribavljen pristanak odnosno suglasnost, najkasnije do 18. godine života djeteta</td></tr>
<tr><td>Hrvatski zavod za socijalni rad (čl. 387.)</td><td>majčinstvo ili očinstvo</td><td>do navršene 18. godine života djeteta</td></tr>
<tr><td>protiv nasljednika umrle osobe (čl. 386.)</td><td>majčinstvo ili očinstvo</td><td>1 godina od smrti navodnog roditelja ili 6 mjeseci od pravomoćnosti rješenja o nasljeđivanju</td></tr>
</tbody>
</table>
<p>Maloljetno dijete zastupa zakonski zastupnik; tužbu radi očinstva u njegovo ime može podnijeti i Zavod. Uz Zavod i majka smije poduzimati radnje u postupku, a kad su njihove radnje suprotne, sud procjenjuje čiju će uzeti u obzir, osobito s obzirom na dobrobit djeteta (čl. 383. st. 4. i 5.).</p>

<h3>Postupak i dokazi</h3>
<ul>
<li>U postupcima utvrđivanja i osporavanja podrijetla <strong>ne primjenjuju se</strong> odredbe parničnog postupka o odgovoru na tužbu i pripremnom ročištu (čl. 382.).</li>
<li><strong>Stranke</strong> u postupku utvrđivanja očinstva su dijete, majka i muškarac čije se očinstvo utvrđuje, a Zavod ili muškarac koji sebe smatra ocem samo ako su pokrenuli postupak (čl. 388.). Sud poučuje tužitelja da tuži i osobe koje moraju biti stranke; više tužitelja ili tuženika su jedinstveni suparničari (čl. 389.).</li>
<li><strong>Medicinsko vještačenje</strong> (čl. 390.): sud određuje rok čekanja koji ne može biti dulji od <strong>tri mjeseca</strong> od dostave rješenja. Kad rok istekne, rasprava se provodi i bez tog dokaza. Ako se stranka ne odazove ili uskrati vještačenje, sud procjenjuje od kakvog je to značenja.</li>
<li>Protiv drugostupanjske presude dopuštena je <strong>revizija</strong> (čl. 392.).</li>
</ul>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Dijete rođeno u nepostojećem braku:</strong> budući da brak koji ne postoji ne proizvodi pravne učinke (čl. 23. st. 2.), presumpcija bračnog očinstva iz čl. 61. ne vrijedi pa se očinstvo utvrđuje kao za izvanbračno dijete, priznanjem ili sudskom odlukom.</li>
<li><strong>Tijela nadležna za priznanje:</strong> matičar, Hrvatski zavod za socijalni rad i sud (uz konzularni ured kod očinstva).</li>
<li><strong>Pristanci na priznanje majčinstva i očinstva</strong> te je li dopuštena <strong>revizija</strong> (da, protiv drugostupanjske presude).</li>
<li><strong>Tko može utvrditi očinstvo</strong> i koje uvjete ima Zavod (pozivi u 15 dana, pisana suglasnost majke).</li>
<li><strong>Troškovi poroda izvanbračnog djeteta:</strong> namiruju ih majka i otac prema imovinskim mogućnostima; zakon ne određuje poseban rok.</li>
</ul>`
    }
  },

  osporavanjePodrijetla: {
    id: "oba10cat",
    name: "Osporavanje majčinstva i očinstva",
    icon: "fa-scale-balanced",
    color: "#1d4ed8",
    flashcards: [
      {"id":"oba10c01","question":"Tko može osporavati majčinstvo ženi upisanoj u maticu rođenih?","answer":"Dijete, žena upisana kao majka i žena koja sebe smatra majkom ako istodobno traži utvrđivanje svog majčinstva.","explanation":"Popis je iscrpan: majčin muž i Hrvatski zavod za socijalni rad ne mogu osporavati majčinstvo (čl. 75. ObZ-a)."},
      {"id":"oba10c02","question":"Kad osporavanje majčinstva nije dopušteno?","answer":"Kad je majčinstvo utvrđeno odlukom suda i nakon djetetove smrti.","explanation":"Sudska odluka je konačna, a smrću djeteta nestaje interes za promjenu statusa (čl. 77. i 78. ObZ-a)."},
      {"id":"oba10c03","question":"Koji rok ima dijete za osporavanje majčinstva i očinstva?","answer":"Do navršene 25. godine života; maloljetno dijete zastupa posebni skrbnik kojeg imenuje Hrvatski zavod za socijalni rad.","explanation":"Kad posebni skrbnik podnese tužbu, prestaje ovlaštenje roditelja za zastupanje u tom postupku (čl. 393. i 400. ObZ-a)."},
      {"id":"oba10c04","question":"Koji rok ima žena upisana kao majka za osporavanje svog majčinstva?","answer":"Šest mjeseci od saznanja za činjenicu koja isključuje majčinstvo, najkasnije do 7. godine života djeteta.","explanation":"Dvostruki rok: subjektivni (6 mjeseci od saznanja) i objektivni (7 godina) (čl. 394. ObZ-a)."},
      {"id":"oba10c05","question":"Koji uvjeti vrijede za ženu koja sebe smatra majkom?","answer":"Osporava majčinstvo uz zahtjev za utvrđivanje svog; rok 6 mjeseci od saznanja, najkasnije do 7. godine djeteta.","explanation":"Prije rasprave sud na trošak tužiteljice određuje medicinsko vještačenje (čl. 395. ObZ-a)."},
      {"id":"oba10c06","question":"Što ako vještačenje pokaže da tužiteljica nije majka?","answer":"Sud presudom odbija tužbeni zahtjev u cijelosti.","explanation":"Ako je tužiteljica majka, sud nastavlja i odlučuje o oba zahtjeva u jednoj presudi (čl. 395. st. 5.–7. ObZ-a)."},
      {"id":"oba10c07","question":"Koji je učinak presude kojom se osporava majčinstvo?","answer":"Osporenim se smatra i očinstvo majčina muža odnosno muškarca čije je očinstvo utvrđeno priznanjem.","explanation":"Očinstvo je izvedeno iz majčinstva, pa pada s njim (čl. 398. ObZ-a)."},
      {"id":"oba10c08","question":"Tko nastavlja postupak osporavanja nakon smrti tužitelja?","answer":"Osoba s pravnim interesom, u roku od šest mjeseci od smrti ili mjesec dana od pravomoćnosti odluke o nasljeđivanju.","explanation":"Ista pravila vrijede za osporavanje majčinstva i očinstva (čl. 396. i 405. ObZ-a)."},
      {"id":"oba10c09","question":"Tko može osporavati bračno očinstvo?","answer":"Dijete, majčin muž i majka djeteta.","explanation":"Bračno očinstvo je ono utvrđeno presumpcijom (čl. 79. st. 1. ObZ-a)."},
      {"id":"oba10c10","question":"Tko može osporavati očinstvo utvrđeno priznanjem?","answer":"Dijete, muškarac upisan kao otac i muškarac koji sebe smatra ocem ako istodobno traži utvrđivanje svog očinstva.","explanation":"Majka se ne nalazi na popisu, pa izvanbračno (priznato) očinstvo ne može osporavati (čl. 79. st. 2. ObZ-a)."},
      {"id":"oba10c11","question":"Kad osporavanje očinstva nije dopušteno?","answer":"Kad je očinstvo utvrđeno odlukom suda i nakon djetetove smrti.","explanation":"Jednako kao kod majčinstva (čl. 81. ObZ-a)."},
      {"id":"oba10c12","question":"Koji rok ima majčin muž za osporavanje očinstva?","answer":"Šest mjeseci od saznanja za činjenicu koja dovodi u sumnju upisano očinstvo, najkasnije do 7. godine života djeteta.","explanation":"Vrijedi za dijete rođeno za trajanja braka ili u 300 dana od prestanka braka (čl. 401. ObZ-a)."},
      {"id":"oba10c13","question":"Koji rok ima muškarac koji je priznao očinstvo?","answer":"Šest mjeseci od saznanja za činjenicu koja isključuje očinstvo, najkasnije do 7. godine života djeteta.","explanation":"Za osporavanje svog priznanja (čl. 402. st. 1. ObZ-a)."},
      {"id":"oba10c14","question":"Koji rok ima muškarac koji je očinstvo priznao pod prisilom?","answer":"Šest mjeseci od priznanja, najkasnije do 7. godine života djeteta.","explanation":"Rok teče od priznanja, a ne od saznanja (čl. 402. st. 2. ObZ-a)."},
      {"id":"oba10c15","question":"Koji rok ima muškarac koji sebe smatra ocem?","answer":"Godinu dana od upisa priznanja očinstva u maticu rođenih, uz istodobni zahtjev za utvrđivanje svog očinstva.","explanation":"Sud prije rasprave na trošak tužitelja određuje medicinsko vještačenje (čl. 403. ObZ-a)."},
      {"id":"oba10c16","question":"Što ako vještačenje pokaže da tužitelj nije otac?","answer":"Sud presudom odbija tužbeni zahtjev u cijelosti.","explanation":"Ako je tužitelj otac, sud nastavlja i odlučuje o oba zahtjeva u jednoj presudi (čl. 403. st. 5.–7. ObZ-a)."},
      {"id":"oba10c17","question":"Koji rok ima majka za osporavanje očinstva?","answer":"Šest mjeseci od rođenja djeteta; samo za dijete rođeno za trajanja braka ili u 300 dana od prestanka braka.","explanation":"Rok teče od rođenja djeteta, ne od saznanja (čl. 404. ObZ-a)."},
      {"id":"oba10c18","question":"Tko su stranke u postupku osporavanja očinstva?","answer":"Dijete, majka djeteta i muškarac čije se očinstvo osporava; kod priznanja i muškarac koji osporava.","explanation":"Primjenjuju se i pravila o suparničarstvu, dokazima i reviziji (čl. 406. i 407. ObZ-a)."},
      {"id":"oba10c19","question":"Tko su stranke kad se isključivo osporava majčinstvo?","answer":"Dijete, žena čije se majčinstvo osporava i otac djeteta.","explanation":"Kad druga žena traži svoje majčinstvo, stranke su i ona te muškarac koji bi bio otac (čl. 397. ObZ-a)."},
      {"id":"oba10c20","question":"Može li se osporavati majčinstvo djeteta začetog MPO-om uz valjane pristanke?","answer":"Ne, nije dopušteno osporavati majčinstvo ako su dani pristanci propisani za medicinski pomognutu oplodnju.","explanation":"Bez pristanaka osporavanje je moguće prema čl. 394. i 395. ObZ-a (čl. 82. ObZ-a)."},
      {"id":"oba10c21","question":"Može li se osporavati očinstvo djeteta začetog MPO-om?","answer":"Ne, ako je dan pristanak; bez pristanka očinstvo se osporava prema pravilima čl. 401.–403. (čl. 83. st. 4.)","explanation":"Drugi muškarac ima 6 mjeseci od saznanja da je do oplodnje došlo bez njegova pristanka, najkasnije do 7. godine djeteta (čl. 83. ObZ-a)."}
    ],
    quiz: [
      {"id":"oba10q01","question":"Tužbu radi osporavanja majčinstva ženi upisanoj u maticu rođenih NE može podnijeti:","options":["dijete, uz zastupanje posebnog skrbnika","žena upisana u maticu kao majka djeteta","žena koja sebe smatra majkom ako istodobno traži utvrđivanje svog majčinstva","majčin muž, odnosno muškarac upisan kao otac"],"correct":3},
      {"id":"oba10q02","question":"Osporavanje majčinstva nije dopušteno ako je majčinstvo:","options":["utvrđeno odlukom suda","utvrđeno priznanjem pred matičarom","utvrđeno presumpcijom majčinstva rođenjem","upisano u maticu rođenih prije više od sedam godina"],"correct":0},
      {"id":"oba10q03","question":"Žena upisana kao majka može osporavati svoje majčinstvo u roku od:","options":["godinu dana od rođenja, a najkasnije do 18. godine života djeteta","šest mjeseci od rođenja, a najkasnije do 25. godine života djeteta","šest mjeseci od saznanja, a najkasnije do 7. godine života djeteta","tri mjeseca od saznanja, a najkasnije do 7. godine života djeteta"],"correct":2},
      {"id":"oba10q04","question":"Dijete može podnijeti tužbu radi osporavanja očinstva do navršene:","options":["sedme godine života","osamnaeste godine života","dvadeset i prve godine života","dvadeset pete godine života"],"correct":3},
      {"id":"oba10q05","question":"Tužbu radi osporavanja bračnog očinstva mogu podnijeti:","options":["dijete i majčin muž, ali ne i majka djeteta","dijete, majčin muž i majka djeteta","majka i Hrvatski zavod za socijalni rad uz dijete","samo majčin muž i muškarac koji sebe smatra ocem"],"correct":1},
      {"id":"oba10q06","question":"Tužbu radi osporavanja očinstva utvrđenog priznanjem NE može podnijeti:","options":["majka djeteta","dijete koje osporava upisano očinstvo","muškarac koji je upisan u maticu kao otac","muškarac koji sebe smatra ocem i istodobno traži utvrđivanje očinstva"],"correct":0},
      {"id":"oba10q07","question":"Majčin muž može osporavati očinstvo u roku od šest mjeseci od:","options":["rođenja djeteta, najkasnije do sedme godine","razvoda braka s majkom, najkasnije do 18. godine","saznanja za činjenicu koja dovodi u sumnju očinstvo","pravomoćnosti presude o razvodu braka, najkasnije do 25. godine"],"correct":2},
      {"id":"oba10q08","question":"Muškarac koji je pod prisilom priznao očinstvo može ga osporavati u roku od šest mjeseci od:","options":["upisa priznanja u maticu rođenih, bez krajnjeg roka","saznanja za činjenicu koja isključuje očinstvo, bez krajnjeg roka","rođenja djeteta, najkasnije do 18. godine života djeteta","priznanja, a najkasnije do 7. godine života djeteta"],"correct":3},
      {"id":"oba10q09","question":"Muškarac koji sebe smatra ocem, a dijete je priznao drugi, može osporavati očinstvo u roku od:","options":["šest mjeseci od rođenja djeteta, najkasnije do sedme godine","godinu dana od upisa priznanja očinstva u maticu rođenih","godinu dana od saznanja, najkasnije do 18. godine života","do navršene 25. godine života djeteta, bez drugih rokova"],"correct":1},
      {"id":"oba10q10","question":"Majka može osporavati očinstvo djeteta rođenog u braku u roku od:","options":["šest mjeseci od rođenja djeteta","šest mjeseci od saznanja, najkasnije do sedme godine","godinu dana od rođenja djeteta, najkasnije do 18. godine","do navršene sedme godine života djeteta, bez drugih rokova"],"correct":0},
      {"id":"oba10q11","question":"Pravomoćnom presudom o osporavanju majčinstva smatra se osporenim i:","options":["pravo djeteta na uzdržavanje od majke i oca","prava i dužnosti roditeljske skrbi oca djeteta","pravo žene na ponovno priznanje djeteta","očinstvo muža majke odnosno priznatelja"],"correct":3},
      {"id":"oba10q12","question":"Osoba s pravnim interesom može nastaviti postupak osporavanja nakon smrti tužitelja u roku od šest mjeseci od smrti ili:","options":["godinu dana od smrti, bez obzira na ostavinu","tri mjeseca od otvaranja oporuke tužitelja","mjesec dana od pravomoćnosti odluke o nasljeđivanju","šest mjeseci od pravomoćnosti odluke o nasljeđivanju"],"correct":2},
      {"id":"oba10q13","question":"Očinstvo muža majke koji je dao pristanak na medicinski pomognutu oplodnju darovanim sjemenom:","options":["on može osporavati u roku od šest mjeseci","nije dopušteno osporavati","može osporavati samo uz odobrenje Zavoda","on može osporavati do sedme godine djeteta"],"correct":1},
      {"id":"oba10q14","question":"Maloljetno dijete u postupku osporavanja očinstva zastupa:","options":["majka djeteta, bez ikakvih ograničenja u tom postupku","otac koji je upisan u maticu rođenih, uz odobrenje suda","posebni skrbnik kojeg imenuje Hrvatski zavod za socijalni rad","odvjetnik kojeg po službenoj dužnosti odredi nadležni općinski sud"],"correct":2}
    ],
    fillBlanks: [
      {"id":"oba10f01","sentence":"Osporavanje majčinstva nije dopušteno ako je majčinstvo utvrđeno odlukom _______.","answer":"suda","hint":"Tijelo koje presuđuje."},
      {"id":"oba10f02","sentence":"Osporavanje očinstva nije dopušteno nakon _______ djeteta.","answer":"smrti","hint":"Imenica u genitivu."},
      {"id":"oba10f03","sentence":"Majčin muž može osporavati očinstvo u roku od _______ mjeseci od saznanja za činjenicu koja dovodi u sumnju očinstvo.","answer":"šest","hint":"Broj ispisan slovima."},
      {"id":"oba10f04","sentence":"Rok za osporavanje od saznanja najkasnije ističe do navršene _______ godine života djeteta.","answer":"sedme","hint":"Redni broj ispisan slovima."},
      {"id":"oba10f05","sentence":"Dijete može osporavati majčinstvo i očinstvo do navršene _______ godine života.","answer":"dvadeset pete","hint":"Redni broj ispisan slovima."},
      {"id":"oba10f06","sentence":"Muškarac koji sebe smatra ocem osporava priznanje u roku od godine dana od _______ priznanja u maticu rođenih.","answer":"upisa","hint":"Imenica u genitivu; radnja matičara."},
      {"id":"oba10f07","sentence":"Majka može osporavati očinstvo u roku od šest mjeseci od _______ djeteta.","answer":"rođenja","hint":"Imenica u genitivu; događaj iz prvog dana djetetova života."},
      {"id":"oba10f08","sentence":"Maloljetno dijete u postupku osporavanja zastupa _______ skrbnik koji se imenuje putem Hrvatskog zavoda za socijalni rad.","answer":"posebni","hint":"Pridjev, različit od stalnog."}
    ],
    learn: {
      id: "oba10lrn",
      title: "Osporavanje majčinstva i očinstva",
      content: `<h3>Pojam i svrha osporavanja</h3>
<p>Osporavanje je sudski postupak kojim se želi dokazati da <strong>upisano ili utvrđeno majčinstvo odnosno očinstvo nije istinito</strong>. Njime se ruši ono što je već utvrđeno presumpcijom ili priznanjem. Zato zakon strogo uređuje <strong>tko smije tužiti</strong>, u <strong>kojem roku</strong>, i kada je osporavanje <strong>uopće isključeno</strong>.</p>
<p>Materijalne odredbe nalaze se u čl. 75.–83. ObZ-a, a rokovi i postupak u čl. 393.–407. ObZ-a (čl. 76. i 80. samo upućuju na rokove). Pravilo kojim se sve slaže: <strong>kratki rokovi (6 mjeseci) štite stabilnost djetetova statusa</strong>, a dijete ima najdulji rok jer njegov interes prevladava.</p>

<h3>Osporavanje majčinstva</h3>
<h4>Tko može tužiti (čl. 75.)</h4>
<ul>
<li><strong>dijete,</strong></li>
<li><strong>žena upisana u maticu rođenih kao djetetova majka,</strong></li>
<li><strong>žena koja sebe smatra majkom djeteta</strong>, ako istodobno traži da se utvrdi njezino majčinstvo.</li>
</ul>
<p>Popis je iscrpan: majčin muž i Hrvatski zavod za socijalni rad (u daljnjem tekstu: Zavod) majčinstvo ne mogu osporavati.</p>
<h4>Kad osporavanje nije dopušteno</h4>
<ul>
<li>ako je majčinstvo utvrđeno <strong>odlukom suda</strong> (čl. 77.),</li>
<li><strong>nakon smrti djeteta</strong> (čl. 78.),</li>
<li>kad je dijete začeto medicinski pomognutom oplodnjom uz propisane pristanke (čl. 82. st. 2.). Ako je oplodnja provedena bez pristanaka, majčinstvo se osporava prema čl. 394. i 395.</li>
</ul>
<h4>Tužba žene koja sebe smatra majkom (čl. 395.)</h4>
<p>Tužiteljica osporava majčinstvo upisane žene i <strong>istodobno traži utvrđivanje svog majčinstva</strong>. Prije same rasprave sud <strong>na trošak tužiteljice</strong> određuje medicinsko vještačenje radi utvrđivanja njezina majčinstva. Ako vještačenje pokaže da nije majka, sud presudom <strong>odbija tužbeni zahtjev u cijelosti</strong>. Ako je majka, sud nastavlja raspravljati o oba zahtjeva i o njima odlučuje <strong>jednom presudom</strong>.</p>
<h4>Stranke i učinak presude</h4>
<ul>
<li>Kad se isključivo osporava majčinstvo, stranke su <strong>dijete, žena čije se majčinstvo osporava i otac djeteta</strong> (čl. 397.). Kad druga žena traži svoje majčinstvo, stranke su dijete, ona, upisana majka te otac i muškarac koji bi bio otac da se majčinstvo utvrdi.</li>
<li>Pravomoćnom presudom o osporavanju majčinstva <strong>osporenim se smatra i očinstvo</strong> majčina muža odnosno muškarca čije je očinstvo utvrđeno priznanjem (čl. 398.).</li>
</ul>

<h3>Rokovi za tužbe radi osporavanja majčinstva</h3>
<table>
<thead><tr><th>Tužitelj</th><th>Rok</th></tr></thead>
<tbody>
<tr><td>dijete (čl. 393.)</td><td>do navršene 25. godine života; maloljetno dijete zastupa posebni skrbnik kojeg imenuje Zavod</td></tr>
<tr><td>žena upisana kao majka (čl. 394.)</td><td>6 mjeseci od saznanja za činjenicu koja isključuje njezino majčinstvo, najkasnije do 7. godine života djeteta</td></tr>
<tr><td>žena koja sebe smatra majkom (čl. 395.)</td><td>6 mjeseci od saznanja da je majka djeteta, najkasnije do 7. godine života djeteta</td></tr>
<tr><td>nastavak postupka (čl. 396.)</td><td>osoba s pravnim interesom: 6 mjeseci od smrti tužiteljice ili mjesec dana od pravomoćnosti odluke o nasljeđivanju</td></tr>
</tbody>
</table>

<h3>Osporavanje očinstva</h3>
<h4>Tko može tužiti (čl. 79.)</h4>
<table>
<thead><tr><th>Vrsta očinstva</th><th>Tko može osporavati</th></tr></thead>
<tbody>
<tr><td>bračno očinstvo (presumpcija)</td><td>dijete, majčin muž, majka djeteta</td></tr>
<tr><td>očinstvo utvrđeno priznanjem</td><td>dijete, muškarac upisan kao otac, muškarac koji sebe smatra ocem ako istodobno traži utvrđivanje svog očinstva</td></tr>
</tbody>
</table>
<p>Majka se u drugom popisu ne nalazi: <strong>ne može osporavati priznato očinstvo</strong>, jer je ono utvrđeno uz njezin pristanak.</p>
<h4>Kad osporavanje nije dopušteno (čl. 81.)</h4>
<ul>
<li>ako je očinstvo utvrđeno <strong>odlukom suda</strong>,</li>
<li><strong>nakon smrti djeteta</strong>,</li>
<li>kad je dijete začeto medicinski pomognutom oplodnjom uz pristanak (čl. 83. st. 3.).</li>
</ul>

<h3>Rokovi za tužbe radi osporavanja očinstva</h3>
<table>
<thead><tr><th>Tužitelj</th><th>Rok</th></tr></thead>
<tbody>
<tr><td>dijete (čl. 400.)</td><td>do navršene 25. godine života; maloljetno dijete zastupa posebni skrbnik kojeg imenuje Zavod</td></tr>
<tr><td>majčin muž (čl. 401.)</td><td>6 mjeseci od saznanja za činjenicu koja dovodi u sumnju upisano očinstvo, najkasnije do 7. godine života djeteta</td></tr>
<tr><td>muškarac koji je priznao očinstvo (čl. 402. st. 1.)</td><td>6 mjeseci od saznanja za činjenicu koja isključuje očinstvo, najkasnije do 7. godine života djeteta</td></tr>
<tr><td>muškarac koji je očinstvo priznao pod prisilom (čl. 402. st. 2.)</td><td>6 mjeseci od priznanja, najkasnije do 7. godine života djeteta</td></tr>
<tr><td>muškarac koji sebe smatra ocem (čl. 403.)</td><td>godinu dana od upisa priznanja očinstva u maticu rođenih</td></tr>
<tr><td>majka (čl. 404.)</td><td>6 mjeseci od rođenja djeteta (dijete rođeno za trajanja braka ili u 300 dana od prestanka braka)</td></tr>
<tr><td>nastavak postupka (čl. 405.)</td><td>osoba s pravnim interesom: 6 mjeseci od smrti tužitelja ili mjesec dana od pravomoćnosti odluke o nasljeđivanju</td></tr>
</tbody>
</table>
<p>Kod osobe lišene poslovne sposobnosti u dijelu koji se odnosi na osobna stanja tužbu u njezino ime podnosi zakonski zastupnik (čl. 394.–395., 401.–404.).</p>

<h3>Tužba muškarca koji sebe smatra ocem</h3>
<p>Kao i kod majčinstva, tužitelj <strong>istodobno traži utvrđivanje svog očinstva</strong> (čl. 403.). Prije rasprave sud na njegov trošak određuje medicinsko vještačenje. Ako ono pokaže da nije otac, <strong>tužbeni zahtjev odbija u cijelosti</strong>. Ako je otac, sud nastavlja i o oba zahtjeva odlučuje <strong>jednom presudom</strong>.</p>

<h3>Stranke, dokazi i pravni lijekovi</h3>
<ul>
<li><strong>Stranke u osporavanju očinstva (čl. 406.):</strong> dijete, majka djeteta i muškarac čije se očinstvo osporava; kod očinstva utvrđenog priznanjem i muškarac koji ga osporava.</li>
<li>Na suparničarstvo, <strong>medicinsko vještačenje</strong> (rok čekanja najviše tri mjeseca) i <strong>reviziju</strong> primjenjuju se čl. 389., 390. i 392. (čl. 399. i 407.).</li>
<li>Ne primjenjuju se pravila o odgovoru na tužbu i pripremnom ročištu (čl. 382.).</li>
</ul>

<h3>Medicinski pomognuta oplodnja</h3>
<table>
<thead><tr><th>Situacija</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>majčinstvo, pristanci dani (čl. 82. st. 2.)</td><td>osporavanje nije dopušteno</td></tr>
<tr><td>majčinstvo, bez pristanaka (čl. 82. st. 3.)</td><td>osporavaju upisana majka ili žena koja sebe smatra majkom prema čl. 394. i 395.</td></tr>
<tr><td>očinstvo muža ili izvanbračnog druga uz pristanak (čl. 83. st. 3.)</td><td>osporavanje nije dopušteno</td></tr>
<tr><td>očinstvo, bez pristanaka (čl. 83. st. 4.)</td><td>osporava se uz primjenu čl. 401.–403.</td></tr>
<tr><td>drugi muškarac osporava upisanog oca (čl. 83. st. 5.)</td><td>6 mjeseci od saznanja da je oplodnja provedena bez njegova pristanka, najkasnije do 7. godine života djeteta</td></tr>
</tbody>
</table>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Muškarac koji je priznao očinstvo pod prisilom</strong> osporava u roku od 6 mjeseci od priznanja (odgovor „6 mj od priznanja“; najkasnije do 7. godine djeteta).</li>
<li><strong>Tko ima aktivnu, a tko pasivnu legitimaciju</strong> u osporavanju izvanbračnog (priznatog) očinstva: aktivnu imaju dijete, upisani otac i muškarac koji sebe smatra ocem; pasivnu stranke iz čl. 406.</li>
<li><strong>Koje se očinstvo ne može osporavati:</strong> utvrđeno sudskom odlukom i očinstvo nakon djetetove smrti.</li>
<li><strong>Zašto majka ne može osporavati izvanbračno očinstvo:</strong> čl. 79. st. 2. ne navodi majku među tužiteljima, jer je priznanje dano uz njezin pristanak.</li>
<li><strong>Kad će ići sudskim putem osporavanje očinstva:</strong> kad muškarac koji sebe smatra ocem u postupku priznanja nije dobio potrebne pristanke, pa traži utvrđivanje svog očinstva.</li>
<li><strong>Heterologna inseminacija bez pismenog pristanka muža:</strong> osporavanje je dopušteno (čl. 83. st. 4.) po pravilima čl. 401.: 6 mjeseci od saznanja, najkasnije do 7. godine djeteta. Dakle, tvrdnja „nema pravo na tužbu“ je netočna, a „subjektivni rok određen je saznanjem“ točna.</li>
<li><strong>Tko ne može osporavati nakon 6 mjeseci:</strong> pitanje se u skripti odgovara „majčin muž, priznatelj i majka“. Zakon samo za majku ima fiksan rok od 6 mjeseci od rođenja; majčin muž i priznatelj imaju 6 mjeseci od saznanja.</li>
</ul>`
    }
  },

  medicinskaOplodnja: {
    id: "oba11cat",
    name: "Medicinski pomognuta oplodnja",
    icon: "fa-flask",
    color: "#0891b2",
    flashcards: [
      {"id":"oba11c01","question":"Što je medicinski pomognuta oplodnja (MPO)?","answer":"Medicinski postupak kojim se spajaju ženska i muška spolna stanica radi trudnoće i porođaja, na način drukčiji od snošaja.","explanation":"Čl. 5. t. 1. Zakona o medicinski pomognutoj oplodnji (ZMPO)."},
      {"id":"oba11c02","question":"Kada se provodi postupak MPO-a?","answer":"Tek kad je dotadašnje liječenje neplodnosti bezuspješno ili bezizgledno te radi izbjegavanja prijenosa teške nasljedne bolesti.","explanation":"Čl. 4. st. 1. ZMPO-a; bezuspješnost utvrđuje specijalist ginekologije s užom specijalizacijom iz humane reprodukcije."},
      {"id":"oba11c03","question":"Što je homologna oplodnja?","answer":"MPO pri kojoj se koriste vlastite spolne stanice bračnih, odnosno izvanbračnih drugova.","explanation":"Čl. 5. t. 5. ZMPO-a; prema čl. 7. ima prednost pred heterolognom."},
      {"id":"oba11c04","question":"Što je heterologna oplodnja?","answer":"MPO pri kojoj se koriste spolne stanice jednog bračnog (izvanbračnog) druga i spolne stanice darivatelja.","explanation":"Čl. 5. t. 6. ZMPO-a; mogući su i darovani zameci (čl. 8. st. 2.)."},
      {"id":"oba11c05","question":"Kada je dopuštena heterologna oplodnja?","answer":"Kad nije moguće koristiti vlastite spolne stanice jednog od drugova ili radi sprječavanja prijenosa teške nasljedne bolesti.","explanation":"Čl. 8. st. 1. ZMPO-a; prednost se daje intrauterinoj inseminaciji (IUI)."},
      {"id":"oba11c06","question":"Koje vrste postupaka MPO-a poznaje zakon?","answer":"Intrauterina inseminacija (IUI), izvantjelesna oplodnja (IVF) i ICSI, uz zamrzavanje, prijenos u jajovod i preimplantacijsku dijagnostiku.","explanation":"Čl. 9. ZMPO-a; IUI, IVF i ICSI mogu biti homologni ili heterologni."},
      {"id":"oba11c07","question":"Tko ima pravo na MPO prema čl. 10. st. 1. ZMPO-a?","answer":"Punoljetni i poslovno sposobni žena i muškarac u braku ili izvanbračnoj zajednici, sposobni za roditeljsku skrb.","explanation":"Uz uvjete iz čl. 4. ZMPO-a (neplodnost ili teška nasljedna bolest)."},
      {"id":"oba11c08","question":"Ima li pravo na MPO žena koja ne živi u zajednici?","answer":"Da, punoljetna poslovno sposobna žena koja ne živi u braku, izvanbračnoj ni istospolnoj zajednici, ako je liječenje bezuspješno.","explanation":"Čl. 10. st. 2. ZMPO-a."},
      {"id":"oba11c09","question":"Do koje dobi i koliko pokušaja pokriva HZZO?","answer":"U pravilu do 42. godine života; četiri pokušaja IUI i šest pokušaja IVF-a (od toga dva u prirodnom ciklusu).","explanation":"Čl. 10. st. 4. i 5. ZMPO-a."},
      {"id":"oba11c10","question":"Kako se dokazuje brak, a kako izvanbračna zajednica?","answer":"Brak javnim ispravama, a izvanbračna zajednica izjavom ovjerenom kod javnog bilježnika.","explanation":"Čl. 11. st. 2. i 3. ZMPO-a; zajednica mora postojati u trenutku unošenja stanica ili zametaka u tijelo žene."},
      {"id":"oba11c11","question":"Što je obvezno prije heterologne oplodnje?","answer":"Pravno i psihološko (psihoterapijsko) savjetovanje, uz pisanu potvrdu magistra prava odnosno psihologa ili psihijatra.","explanation":"Čl. 13. st. 2.–4. ZMPO-a; pravnik upoznaje i s pravom djeteta na saznanje podrijetla."},
      {"id":"oba11c12","question":"Kako se daje pristanak na MPO?","answer":"Slobodno, u pisanom obliku, ovjeren, za svaki postupak posebno prema vrsti postupka i podrijetlu stanica.","explanation":"Čl. 14. st. 1. i 2. ZMPO-a."},
      {"id":"oba11c13","question":"Do kada se pristanak na MPO može povući?","answer":"Sve dok sjemene ili jajne stanice, odnosno zameci nisu uneseni u tijelo žene.","explanation":"Čl. 14. st. 3. ZMPO-a; povući ga mogu pojedinačno ili zajedno."},
      {"id":"oba11c14","question":"Što dijete začeto darovanim stanicama ima pravo saznati i kada?","answer":"Nakon 18. godine ima pravo uvida u podatke o biološkom podrijetlu, uključujući identitet darivatelja.","explanation":"Čl. 15. st. 1. ZMPO-a; podaci su u Državnom registru, a roditelji ga moraju upoznati s načinom začeća najkasnije do 18. godine."},
      {"id":"oba11c15","question":"Tko može biti darivatelj spolnih stanica?","answer":"Punoljetna, poslovno sposobna i zdrava osoba koja je pristala darivati stanice.","explanation":"Čl. 17. st. 1. ZMPO-a; pristanak darivatelja je pisan."},
      {"id":"oba11c16","question":"Kakav je pravni status darivatelja prema djetetu?","answer":"Darivatelj nema nikakve obiteljskopravne ni druge obveze ni prava prema djetetu, a ne smije znati identitet žene i djeteta.","explanation":"Čl. 19. st. 4. i 5. ZMPO-a."},
      {"id":"oba11c17","question":"Smije li se davati ili primati naknada za darivanje stanica?","answer":"Ne, zabranjena je novčana naknada ili druga korist; darivatelj ima samo pravo na naknadu nužnih troškova.","explanation":"Čl. 21. ZMPO-a; ugovor o ustupanju uz naknadu je ništetan."},
      {"id":"oba11c18","question":"Koliko se djece smije roditi iz stanica jednog darivatelja?","answer":"Najviše troje djece; nakon toga se preostale spolne stanice uništavaju.","explanation":"Čl. 26. ZMPO-a; prije heterologne oplodnje provjerava se Državni registar."},
      {"id":"oba11c19","question":"Što je zabranjeno u vezi s odabirom spola i surogat-majčinstvom?","answer":"Zabranjen je odabir spola djeteta (osim zbog teške nasljedne bolesti vezane uz spol) i zamjensko majčinstvo.","explanation":"Čl. 27. i čl. 31. ZMPO-a; zabranjeno je i ugovaranje ili oglašavanje usluge rađanja za druge."},
      {"id":"oba11c20","question":"Tko je majka djeteta začetog darovanom jajnom stanicom ili zametkom?","answer":"Žena koja je dijete rodila; majčinstvo se ne smije osporavati ako su dani pristanci za tu vrstu oplodnje.","explanation":"Čl. 82. st. 1. i 2. ObZ-a."},
      {"id":"oba11c21","question":"Tko je otac djeteta začetog darovanim sjemenom u braku?","answer":"Muž majke, ako je dijete rođeno u braku ili do 300 dana od prestanka braka i ako je dao pristanak za postupak.","explanation":"Čl. 83. st. 1. ObZ-a; izvanbračni drug majke je otac ako je dao pisani pristanak i izjavu o priznanju (st. 2.)."},
      {"id":"oba11c22","question":"Je li dopušteno osporavati očinstvo djeteta začetog uz valjan pristanak?","answer":"Ne; osporavanje je nedopušteno, osim ako je dijete začeto bez pristanaka koje traži zakon.","explanation":"Čl. 83. st. 3. i 4. ObZ-a; tada se primjenjuju čl. 401.–403. ObZ-a."}
    ],
    quiz: [
      {"id":"oba11q01","question":"Heterologna oplodnja je postupak u kojem se koriste:","options":["vlastite spolne stanice oba bračna druga","spolne stanice jednog druga i spolne stanice darivatelja","spolne stanice oba druga, uz dodatne stanice darivatelja","spolne stanice dvaju darivatelja, bez ikoga od drugova"],"correct":1},
      {"id":"oba11q02","question":"Prije postupka heterologne oplodnje zakon obvezno traži:","options":["liječničko mišljenje o trajnoj neplodnosti žene","pisani pristanak roditelja oba bračna druga","mišljenje Hrvatskog zavoda za socijalni rad o podobnosti","pravno i psihološko ili psihoterapijsko savjetovanje"],"correct":3},
      {"id":"oba11q03","question":"Osoba začeta darovanim spolnim stanicama ima pravo na uvid u podatke o darivatelju kad navrši:","options":["15 godina","16 godina","18 godina","21 godinu"],"correct":2},
      {"id":"oba11q04","question":"Pristanak na postupak MPO-a može se povući:","options":["do unosa stanica ili zametaka u tijelo žene","prije prvog liječničkog pregleda","do rođenja djeteta ako je trudnoća nastupila","uz odobrenje Povjerenstva za medicinski pomognutu oplodnju"],"correct":0},
      {"id":"oba11q05","question":"Koja tvrdnja o pravnom položaju darivatelja spolnih stanica je točna?","options":["ima pravo na uzdržavanje od djeteta kad ono postane punoljetno","ima pravo znati identitet djeteta i žene koja ga je rodila","nema obiteljskopravnih prava ni obveza prema djetetu","mora plaćati uzdržavanje djetetu do navršene punoljetnosti"],"correct":2},
      {"id":"oba11q06","question":"Majkom djeteta začetog darovanom jajnom stanicom smatra se:","options":["darivateljica jajne stanice","žena koja je dijete rodila","žena koja je platila postupak","žena koju odredi Povjerenstvo za MPO"],"correct":1},
      {"id":"oba11q07","question":"Muž majke nije dao pristanak na heterolognu oplodnju. Očinstvo može osporavati:","options":["u roku od šest mjeseci od saznanja, najkasnije do sedme godine djeteta","ne može, jer je osporavanje djeteta začetog MPO-om potpuno isključeno bez obzira na pristanak","do navršene 25. godine života djeteta, jednako kao i samo dijete","u roku od tri godine od rođenja djeteta bez obzira na saznanje"],"correct":0},
      {"id":"oba11q08","question":"Koliko se djece najviše smije roditi iz stanica jednog darivatelja u skladu sa ZMPO-om?","options":["jedno dijete","dvoje djece","četvero djece","troje djece"],"correct":3},
      {"id":"oba11q09","question":"Ugovor o ustupanju spolnih stanica uz novčanu naknadu je:","options":["ništetan","valjan ako je ovjeren kod javnog bilježnika","valjan ako je naknada primjerena i unaprijed dogovorena","rušljiv, a pobija ga darivatelj u roku od godine dana"],"correct":0},
      {"id":"oba11q10","question":"Izvanbračni drug majke otac je djeteta začetog darovanim sjemenom ako je dao:","options":["usmeni pristanak koji je dao pred liječnikom u bolnici","pisani pristanak za postupak i izjavu o priznanju djeteta","ovjerenu izjavu o zajedničkom stanovanju s majkom djeteta","odobrenje Hrvatskog zavoda za socijalni rad za postupak"],"correct":1},
      {"id":"oba11q11","question":"Odabir spola djeteta pomoću MPO-a dopušten je:","options":["na zahtjev majke ako je ranije rođeno dijete istog spola i želi sestru ili brata","ako je to potrebno radi izbjegavanja teške nasljedne bolesti vezane uz spol","uz suglasnost oba druga i ovjeru potpisa kod javnog bilježnika, bez ograničenja","ne, jer zakon ne poznaje iznimku od zabrane odabira spola"],"correct":1},
      {"id":"oba11q12","question":"Zamjensko majčinstvo (rađanje djeteta za drugu osobu) prema ZMPO-u je:","options":["dopušteno uz odobrenje Povjerenstva","dopušteno ako ne postoji naknada","dopušteno u okviru obitelji","zabranjeno"],"correct":3},
      {"id":"oba11q13","question":"Za provođenje svakog postupka heterologne oplodnje potrebna je suglasnost:","options":["Povjerenstva za medicinski pomognutu oplodnju ovlaštene ustanove","općinskog suda na čijem je području prebivalište žene koja se liječi","matičara nadležnog prema prebivalištu bračnih ili izvanbračnih drugova","Hrvatskog zavoda za zdravstveno osiguranje i Hrvatskog zavoda za socijalni rad"],"correct":0}
    ],
    fillBlanks: [
      {"id":"oba11f01","sentence":"MPO u kojem se koriste vlastite spolne stanice bračnih drugova zove se _______ oplodnja.","answer":"homologna","hint":"Prefiks znači „jednak, isti“."},
      {"id":"oba11f02","sentence":"Osoba začeta darovanim stanicama ima pravo na uvid u podatke o darivatelju nakon navršene _______ godine života.","answer":"osamnaeste","hint":"Redni broj ispisan slovima."},
      {"id":"oba11f03","sentence":"Darivatelj spolnih stanica nema prema djetetu nikakva obiteljskopravna prava ni _______.","answer":"obveze","hint":"Suprotno od prava."},
      {"id":"oba11f04","sentence":"Žena koja je rodila dijete začeto darovanom jajnom stanicom je njegova _______.","answer":"majka","hint":"Imenica ženskog roda; pravilo iz čl. 82. st. 1. ObZ-a."},
      {"id":"oba11f05","sentence":"Zakon zabranjuje _______ majčinstvo, tj. rađanje djeteta za drugu osobu.","answer":"zamjensko","hint":"Poznato i pod pojmom surogat."},
      {"id":"oba11f06","sentence":"Nije dopušteno osporavati očinstvo djeteta začetog MPO-om ako je otac dao _______.","answer":"pristanak","hint":"Pisana izjava volje za postupak."},
      {"id":"oba11f07","sentence":"Iz stanica jednog darivatelja smije se roditi najviše _______ djece.","answer":"troje","hint":"Zbirni broj ispisan slovima, u obliku za djecu."},
      {"id":"oba11f08","sentence":"Postojanje izvanbračne zajednice izvanbračni drugovi dokazuju izjavom ovjerenom kod javnog _______.","answer":"bilježnika","hint":"Osoba koja ovjerava potpise."}
    ],
    learn: {
      id: "oba11lrn",
      title: "Medicinski pomognuta oplodnja",
      content: `<h3>Izvori i pojam</h3>
<p>Medicinski pomognutu oplodnju (MPO) uređuje <strong>Zakon o medicinski pomognutoj oplodnji</strong> (ZMPO) koji govori o <em>uvjetima, pravima i obvezama</em> sudionika. Njegove <strong>obiteljskopravne posljedice</strong> (tko je majka, tko otac, može li se osporavati) uređuje <strong>Obiteljski zakon</strong> (ObZ) u čl. 82.–83. i u pravilima o osporavanju (čl. 394.–395., 401.–403.). ZMPO u čl. 16. izričito upućuje da se podrijetlo djeteta začetog MPO-om utvrđuje <strong>prema obiteljskopravnim propisima</strong>.</p>
<p><strong>MPO</strong> je medicinski postupak kojim se primjenom suvremenih, znanstveno provjerenih dostignuća omogućava <strong>spajanje ženske i muške spolne stanice</strong> radi trudnoće i porođaja <strong>na način drukčiji od snošaja</strong> (čl. 5. t. 1.). Postupak štiti dostojanstvo i privatnost svih sudionika, uključujući darivatelje (čl. 3.).</p>

<h3>Kada se postupak provodi (čl. 4.)</h3>
<ul>
<li>tek kad je dotadašnje liječenje neplodnosti <strong>bezuspješno ili bezizgledno</strong> (utvrđuje ga specijalist ginekologije i opstetricije s užom specijalizacijom iz humane reprodukcije);</li>
<li>radi izbjegavanja <strong>prijenosa teške nasljedne bolesti</strong> na dijete (određuje stručnjak humane genetike).</li>
</ul>

<h3>Homologna i heterologna oplodnja</h3>
<table>
<thead><tr><th>Vrsta</th><th>Spolne stanice</th><th>Napomena</th></tr></thead>
<tbody>
<tr><td><strong>Homologna</strong> (čl. 5. t. 5., čl. 7.)</td><td>Vlastite spolne stanice bračnih, odnosno izvanbračnih drugova</td><td>Ima <strong>prednost</strong> u postupcima MPO-a; savjetovanje je moguće, ne i obvezno</td></tr>
<tr><td><strong>Heterologna</strong> (čl. 5. t. 6., čl. 8.)</td><td>Stanice jednog druga i stanice <strong>darivatelja</strong>; iznimno darovani zametak</td><td>Dopuštena kad nema vlastitih stanica jednog druga ili radi teške nasljedne bolesti; prednost IUI; obvezno <strong>savjetovanje</strong> i <strong>suglasnost Povjerenstva</strong></td></tr>
</tbody>
</table>
<p>Postupci (čl. 9.): <strong>intrauterina inseminacija (IUI)</strong>, <strong>izvantjelesna oplodnja (IVF)</strong>, intracitoplazmatska mikroinjekcija spermija (ICSI), zamrzavanje i odmrzavanje, prijenos u jajovod i preimplantacijska genetska dijagnostika. IUI, IVF i ICSI mogu biti homologni ili heterologni. U homolognoj izvantjelesnoj oplodnji dobiva se najviše dvanaest jajnih stanica, a unosi najviše dva zametka (iznimno tri kod žena starijih od 38 godina i drugih navedenih skupina).</p>

<h3>Tko ima pravo na MPO (čl. 10.–11.)</h3>
<ul>
<li><strong>Žena i muškarac u braku ili izvanbračnoj zajednici</strong> koji su punoljetni, poslovno sposobni i sposobni za roditeljsku skrb (st. 1.).</li>
<li><strong>Punoljetna poslovno sposobna žena</strong> koja ne živi u braku, izvanbračnoj ni istospolnoj zajednici, ako je liječenje bezuspješno (st. 2.).</li>
<li>Na teret <strong>HZZO-a</strong> žena u pravilu do 42. godine; četiri pokušaja IUI i šest IVF (dva u prirodnom ciklusu) (st. 4. i 5.).</li>
<li>Brak ili izvanbračna zajednica moraju <strong>postojati u trenutku unošenja</strong> stanica ili zametaka u tijelo žene. Brak se dokazuje <strong>javnim ispravama</strong>, izvanbračna zajednica <strong>izjavom ovjerenom kod javnog bilježnika</strong>.</li>
</ul>

<h3>Informiranje, savjetovanje i pristanak (čl. 12.–14.)</h3>
<p>Prije postupka liječnik mora objasniti postupak, izglede i rizike. Prije <strong>heterologne</strong> oplodnje obvezno je <strong>pravno</strong> i <strong>psihološko ili psihoterapijsko</strong> savjetovanje. Magistar prava upoznaje stranke s pravnim značenjem pristanka, obiteljskopravnim učincima te s <strong>pravom djeteta</strong> da sazna da je začeto MPO-om i tko su mu biološki roditelji.</p>
<p><strong>Pristanak</strong>: slobodan, <strong>pisan</strong>, ovjeren, daje se <strong>za svaki postupak posebno</strong>. Može se <strong>povući</strong> pojedinačno ili zajedno <strong>sve dok stanice ili zameci nisu uneseni u tijelo žene</strong>; nakon povlačenja stanice se uništavaju, a zametak se pohranjuje radi darivanja.</p>

<h3>Podrijetlo djeteta i pravo na saznanje (čl. 15.–16. ZMPO-a)</h3>
<ul>
<li>Osoba začeta darovanom stanicom ili zametkom ima nakon <strong>18. godine</strong> pravo uvida u upisnik podataka o začeću i o biološkom podrijetlu, <strong>uključujući identitet darivatelja</strong> (Državni registar).</li>
<li>Roditelji ju moraju <strong>najkasnije do 18. godine</strong> upoznati s načinom začeća.</li>
<li>Do punoljetnosti uvid može omogućiti zakonskom zastupniku ili liječniku Nacionalno povjerenstvo, zbog medicinski opravdanih razloga i dobrobiti osobe.</li>
<li>Kod <strong>izvanbračnih drugova</strong> muškarac prije postupka daje <strong>ovjerenu izjavu o priznanju očinstva</strong>, a žena ovjerenu izjavu o pristanku na priznanje; izjave se sastavljaju u pet primjeraka (dva zdravstvenoj ustanovi, jedan javnom bilježniku, po jedan strankama).</li>
</ul>

<h3>Darivatelji (čl. 17.–21.)</h3>
<table>
<thead><tr><th>Tema</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Tko može darivati</td><td>Punoljetna, poslovno sposobna i zdrava osoba koja je pristala; pristanak darivatelja je pisan</td></tr>
<tr><td>Darivatelji zametaka</td><td>Bračni, odnosno izvanbračni drugovi koji su odustali od vlastite prokreacije, uz ovjereni pristanak <strong>oboje</strong> (kod javnog bilježnika)</td></tr>
<tr><td>Anonimnost</td><td>Darivatelj nema pravo znati identitet žene i djeteta</td></tr>
<tr><td>Pravni status</td><td>Darivatelj nema <strong>nikakve obiteljskopravne ni druge obveze ni prava</strong> prema djetetu</td></tr>
<tr><td>Povlačenje pristanka</td><td>Do unosa darovanih stanica odnosno zametaka u spolne organe žene</td></tr>
<tr><td>Naknada</td><td><strong>Zabranjena</strong> (samo nužni troškovi); ugovor uz naknadu je ništetan</td></tr>
</tbody>
</table>
<p><strong>Ograničenja:</strong> darovane sjemene stanice ne smiju se koristiti ako su darivatelj i žena srodnici (zapreke braka) (čl. 25.); stanice jednog darivatelja smiju dovesti do rođenja <strong>najviše troje djece</strong> (čl. 26.).</p>

<h3>Zabrane (čl. 27.–32., 36.)</h3>
<ul>
<li><strong>odabir spola</strong> djeteta (iznimno radi izbjegavanja teške nasljedne bolesti vezane uz spol);</li>
<li>istodobni unos darovanih sjemenih i darovanih jajnih stanica; miješanje stanica više osoba;</li>
<li><strong>trgovanje</strong> stanicama i zamecima te njihovo <strong>oglašavanje</strong>;</li>
<li><strong>zamjensko majčinstvo</strong> (surogat): traženje ili nuđenje usluge rađanja za drugog, ugovaranje ili provođenje MPO-a radi rađanja za druge;</li>
<li><strong>kloniranje</strong> ljudskog bića;</li>
<li>zaštita zametka: izvantjelesni razvoj stariji od šest dana, stvaranje zametaka za istraživanje, istraživanje na zametku.</li>
</ul>

<h3>Obiteljskopravni učinci prema ObZ-u (čl. 82.–83.)</h3>
<table>
<thead><tr><th>Osoba</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td><strong>Majka</strong> (čl. 82.)</td><td>Žena koja je dijete <strong>rodila</strong> (i kad je začeto darovanom jajnom stanicom ili zametkom). Osporavanje je <strong>nedopušteno</strong> ako su dani pristanci prema propisima o MPO-u.</td></tr>
<tr><td><strong>Otac – muž majke</strong> (čl. 83. st. 1.)</td><td>Ako je dijete rođeno za trajanja braka ili do <strong>300 dana</strong> od prestanka braka i ako je dao <strong>pristanak</strong> za odgovarajući postupak MPO-a</td></tr>
<tr><td><strong>Otac – izvanbračni drug</strong> (čl. 83. st. 2.)</td><td>Dao je <strong>pisani pristanak</strong> za postupak i <strong>izjavu o priznanju</strong> djeteta</td></tr>
<tr><td>Osporavanje očinstva</td><td><strong>Nedopušteno</strong> (čl. 83. st. 3.). <strong>Iznimka:</strong> dijete začeto <strong>bez traženih pristanaka</strong> – očinstvo se osporava uz odgovarajuću primjenu čl. 401.–403. (st. 4.)</td></tr>
<tr><td>Osporavanje od drugog muškarca (čl. 83. st. 5.)</td><td>Tužba u roku od <strong>šest mjeseci</strong> od saznanja da je do oplodnje došlo bez njegova pristanka, najkasnije do <strong>sedme godine života</strong> djeteta</td></tr>
<tr><td>Osporavanje majčinstva bez pristanaka (čl. 82. st. 3.)</td><td>Žena upisana kao majka ili ona koja sebe smatra majkom prema čl. 394. i 395. ObZ-a (šest mjeseci od saznanja, najkasnije do sedme godine djeteta)</td></tr>
</tbody>
</table>

<h3>Što ako muž majke nije dao pristanak</h3>
<p>Ako je dijete začeto darovanim sjemenom bez pristanka koji zakon traži, <strong>muž majke ne gubi mogućnost osporavanja</strong>: prema čl. 401. ObZ-a može podnijeti tužbu u roku od <strong>šest mjeseci</strong> od saznanja za činjenicu koja dovodi u sumnju istinitost upisanog očinstva, a <strong>najkasnije do navršene sedme godine</strong> života djeteta. Rok ima dva elementa: <em>subjektivni</em> (šest mjeseci od saznanja) i <em>objektivni</em> (do sedme godine djeteta).</p>

<h3>Ostalo vrijedno znanja</h3>
<ul>
<li>Postupke smije obavljati samo <strong>ovlaštena zdravstvena ustanova</strong> uz odobrenje ministra (čl. 38.).</li>
<li>Za svaku heterolognu oplodnju potrebna je suglasnost <strong>Povjerenstva</strong> (pet članova, najmanje po jedan ginekolog, magistar biologije i magistar prava) (čl. 23.).</li>
<li>Pohranjene stanice čuvaju se u pravilu <strong>pet godina</strong>, uz mogućnost produljenja za još pet (čl. 33.–34.).</li>
<li>Zdravstveni radnici imaju pravo na <strong>priziv savjesti</strong> (čl. 44.); svi sudionici čuvaju <strong>profesionalnu tajnu</strong> (čl. 45.).</li>
</ul>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Homologna i heterologna inseminacija</strong> – definicije (umjetna oplodnja vlastitim sjemenom muža odnosno sjemenom darivatelja).</li>
<li><strong>Heterologna oplodnja, otac nije dao pisani pristanak</strong> (saznanje prije rođenja djeteta): očinstvo se osporava prema čl. 401. ObZ-a – šest mjeseci od saznanja, najkasnije do sedme godine djeteta.</li>
<li><strong>Surogatno majčinstvo</strong> – zabranjeno (čl. 31. ZMPO-a); majka je žena koja je rodila.</li>
<li>Pravo djeteta na saznanje podrijetla, anonimnost darivatelja i status darivatelja.</li>
</ul>`
    }
  }
};

if (typeof window !== 'undefined') window.obzPfriM1 = obzPfriM1;
if (typeof module !== 'undefined' && module.exports) module.exports = obzPfriM1;
