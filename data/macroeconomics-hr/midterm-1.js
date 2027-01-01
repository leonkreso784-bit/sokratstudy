// Makroekonomija (HR) — M1 (1. kolokvij)
// AUTORSKI IZ HR MATERIJALA (predavanja/vježbe FMTU Opatija, Merlin, ljetni sem. 2025/26) — NE prijevod EN macroeconomics.
// MODEL: kartice <200 znak, detalj u learn (riješeni zadaci korak po korak u learn).
// ⚠️ NE pokretati translate-subject.js nad ovim predmetom!
//
// M1 = Predavanja 1–5 („Redovni Opatija uvodne informacije”): temeljni pojmovi makroekonomije · nacionalno računovodstvo ·
// makroekonomski model AD–AS · potrošnja, štednja i investicije · uvod u fiskalnu politiku. Raspored uz Predavanje 1 traži
// i „ponoviti osnove mikroekonomije” → kratka uvodna kategorija m1MicroReview. (M2 = Predavanja 6–11, zasebna datoteka.)
//
// IZVORI PO KATEGORIJI (_materials/macroeconomics-hr/):
//   m1MicroReview        — „P0_predavanja_mikroekonomija_2022” · „S1_VJEŽBA_0_OSNOVE_MIKROEKONOMIJE” · Predavanje 1 sl. 1–4
//   m1MacroBasics        — „Predavanje 1 Temeljni pojmovi makroekonomije” sl. 5–12, 83–95 · „Seminar - vježba 1” sl. 1–7 ·
//                          „Priprema za 1.kolokvij” sl. 4–12 · „M1_BASICS_PRACTICAS EXAMPLES” zad. 1 (EN tvrdnje)
//   m1GdpReal            — Predavanje 1 sl. 13–29, 41–62 (sl. 43 pročitan renderiranjem: formule realnog BDP-a i deflatora) ·
//                          Seminar - vježba 1 sl. 8–17 · „M1_BASICS” zad. 2–5 · Priprema 1 sl. 5–7, primjeri 1–7
//   m1PricesLabour       — Predavanje 1 sl. 30–38, 63–82 (sl. 74 i 85 pročitani renderiranjem) · Seminar 1 sl. 3 · Priprema 1 sl. 7–8
//   m1DataAnalysis       — „Predavanje1 Temeljni pojmovi makroekonomije” (1. LEKCIJA – VJEŽBA, tablice HR/DE/PL 2019–2024) ·
//                          „Priprema za esej.xlsx” (BDP/CPI 2020–2024, bazni i verižni indeksi). Zemlja X i esej 2015–2019
//                          detaljno obrađuje M2 (m2EssayData) — ovdje samo metoda.
//   m1NationalAccounts   — „Predavanje 2 Nacionalno računovodstvo” sl. 1–78 (sl. 56, 77, 79 pročitani renderiranjem: DZS
//                          rashodna tablica, tablica BDP→NI, NI→raspoloživi dohodak) · „ppt - vjezba 2” sl. 1–5 ·
//                          „M2_GDP_NATIONAL_ACCOUNTING” (EN zad. 1–2) · Priprema 1 sl. 21–33
//   m1CircularFlow       — Predavanje 2 sl. 3–11, 79–104 · vježba 2 sl. 5–13 · Priprema 1 sl. 24–26
//   m1AdAs               — „Predavanje 3 Makroekonomski model Osnove AD i AS modela” (cijelo) · „ppt - vjezba 3” (cijelo) ·
//                          Priprema 1 sl. 35–42
//   m1ConsumptionSaving  — „Predavanje 4” sl. 1–53 · „ppt - vjezba 4” (cijelo) · Priprema 1 sl. 44–54
//   m1Investment         — Predavanje 4 sl. 54–74 · Priprema 1 sl. 54–55
//   m1FiscalIntro        — „Predavanje 5” (cijelo) · Priprema 1 sl. 57–62 · „Priprema za esej i aktivnost 2” zad. 1 (a–e)
//                          (d–e samo uputa: multiplikatori Ta i TR su gradivo vježbe 5 → M2 m2FiscalModels)
//   Dopuna gdje HR šuti: data/macroeconomics/midterm-1.js (EN, Blanchard — isti udžbenik).
//
// RUPE U IZVORIMA: grafikoni predavanja (AD, AS, 6 modela, kružni tok, krivulja potrošnje) postoje samo kao slike →
//   opisani su riječima (osi, smjer pomaka). Predavanje 1 sl. 17, 20, 38, 50, 69–70 (grafikoni SAD/HR bez teksta) nisu
//   prepisivani. „Predavanje 2” sl. 55 (DZS tablica rashodne metode) sažeta, brojke za 2010.–2014. nisu prenesene.
//   Zadaci iz izvora bez rješenja (npr. vježba 4 „Zadatak za vježbu”, Priprema za aktivnost 2 d–e, Primjer 1 iz
//   Predavanja 1) RIJEŠENI su ovdje i preračunati Nodeom.
// GREŠKE U IZVORIMA ispravljene u tekstu (popis u izvještaju): Seminar 1 zad. 6 (realni BDP 423,81, ne 425,81; pad 9,83 %, ne
//   9,40 %) · Predavanje 2 sl. 75 („BNP + NFP = BDP” je obrnuto) · vježba 3 sl. 4 (ekspanzivna vanjskotrgovinska politika
//   = PAD, ne rast tečaja) · „Priprema za esej” (CPI 102 = +2 %, ne „0,2”; 31,68 % je UKUPNA, ne prosječna stopa) ·
//   vježba 1 (58 343, ne „58 353”; prosjek stanovnika HR 3,887 i PL 36,97 mil.) · S1 vježba 0 zad. 13 (dohodovna
//   elastičnost) · Predavanje 3 zad. 4 (nijedna ponuđena opcija nije točna).
//
// ⚠ KVANTITATIVNI PREDMET — KaTeX: inline "\\( … \\)", blok "\\[ … \\]"; NIKAD jedan dolar.
//   Decimalni zarez u formuli: 3{,}45 · postotak u formuli: \\% · iznosi izvan formule („1 250,50 €”, „mlrd EUR”).
// ⚠ KONVENCIJA TEČAJA (predavanja 1 i 3): „rast tečaja” = jačanje domaće valute (aprecijacija/revalvacija),
//   „pad tečaja” = slabljenje (deprecijacija/devalvacija). Na kolokviju se ravnaj po riječima aprecijacija/deprecijacija.

const macroeconomicsHrM1 = {
  "m1MicroReview": {
    "name": "Ponavljanje: osnove mikroekonomije",
    "icon": "fa-rotate-left",
    "color": "#64748b",
    "flashcards": [
      {
        "question": "Što proučava EKONOMIJA?",
        "answer": "Način na koji društvo upotrebljava RIJETKE resurse za proizvodnju korisnih dobara i kako ih raspodjeljuje između različitih skupina.",
        "explanation": "Definicija s početka Predavanja 1 — temelj i mikro i makroekonomije."
      },
      {
        "question": "Kakvog je oblika krivulja POTRAŽNJE i zašto?",
        "answer": "Opadajuća: uz nižu cijenu potrošači su spremni kupiti veću količinu jer proizvod postaje relativno jeftiniji.",
        "explanation": "Osi: količina Q na vodoravnoj, cijena P na okomitoj osi."
      },
      {
        "question": "Kretanje DUŽ krivulje ili POMAK krivulje?",
        "answer": "Promjena cijene samog proizvoda → kretanje duž krivulje. Promjena bilo čega drugog (dohodak, ukus, cijene supstituta, troškovi) → pomak cijele krivulje.",
        "explanation": "Ista logika vrijedi kasnije za AD i AS (Predavanje 3)."
      },
      {
        "question": "Kako smanjenje cijena sirovina djeluje na PONUDU?",
        "answer": "Pomiče krivulju ponude udesno (S → S’): uz svaku cijenu nudi se veća količina jer je proizvodnja jeftinija.",
        "explanation": "Rast troškova (rad, kapital, sirovine) pomiče ponudu ulijevo."
      },
      {
        "question": "Što je TRŽIŠNA RAVNOTEŽA?",
        "answer": "Stanje u kojem je potraživana količina jednaka ponuđenoj uz ravnotežnu cijenu — nema viškova ni manjkova.",
        "explanation": "Grafički: sjecište krivulja ponude i potražnje."
      },
      {
        "question": "Cijena IZNAD ravnotežne — što se događa?",
        "answer": "Višak ponude (Qs > Qd) → pritisak na pad cijene dok se tržište ne vrati u ravnotežu.",
        "explanation": "Cijena ispod ravnotežne: manjak robe (Qd > Qs) → cijena raste."
      },
      {
        "question": "Što je CJENOVNA ELASTIČNOST POTRAŽNJE?",
        "answer": "Postotna promjena tražene količine koja rezultira iz promjene cijene od 1 %. |E| > 1 elastična, |E| < 1 neelastična.",
        "explanation": "Najčešće je negativnog predznaka. Glavna odrednica: broj supstituta."
      },
      {
        "question": "Savršeno elastična i savršeno neelastična potražnja?",
        "answer": "Savršeno elastična: vodoravna krivulja, E = ∞. Savršeno neelastična: okomita krivulja, E = 0.",
        "explanation": "Što je krivulja okomitija, to je potražnja neelastičnija."
      },
      {
        "question": "Vrste DOHODOVNE elastičnosti potražnje?",
        "answer": "E > 1 luksuzna dobra · 0 < E < 1 normalna (nužna) dobra · E < 0 inferiorna dobra (rast dohotka smanjuje potražnju).",
        "explanation": "Primjer inferiornog dobra iz vježbe: autobusne karte."
      },
      {
        "question": "Što pokazuje predznak UKRIŽENE elastičnosti?",
        "answer": "Pozitivan → supstituti (maslac i margarin). Negativan → komplementi (automobili i gume).",
        "explanation": "Mjeri % promjenu količine jednog dobra na 1 % promjene cijene drugog."
      }
    ],
    "quiz": [
      {
        "question": "Kako se ponaša krivulja potražnje u koordinatnom sustavu (Q na vodoravnoj, P na okomitoj osi)?",
        "options": ["Opadajuća — uz nižu cijenu traži se veća količina", "Rastuća — uz višu cijenu traži se veća količina", "Okomita — tražena količina ne ovisi o cijeni", "Vodoravna — uz istu cijenu traži se bilo koja količina"],
        "correct": 0
      },
      {
        "question": "Cijena proizvoda X padne. Što se događa s potražnjom za X?",
        "options": ["Kretanje duž krivulje potražnje", "Pomak cijele krivulje potražnje udesno", "Pomak cijele krivulje potražnje ulijevo", "Pomak krivulje ponude udesno uz istu potražnju"],
        "correct": 0
      },
      {
        "question": "Cijene sirovina se smanje. Kako to djeluje na tržište?",
        "options": ["Ponuda se pomiče udesno — uz istu cijenu nudi se više", "Ponuda se pomiče ulijevo — uz istu cijenu nudi se manje", "Potražnja se pomiče udesno", "Samo kretanje duž krivulje ponude, bez pomaka"],
        "correct": 0
      },
      {
        "question": "Dohodak potrošača poraste (normalno dobro). Što se događa s ravnotežom?",
        "options": ["Potražnja udesno; ravnotežna cijena i količina rastu", "Potražnja ulijevo; ravnotežna cijena i količina padaju", "Ponuda udesno; ravnotežna cijena pada, količina raste", "Ravnoteža ostaje ista jer se cijena proizvoda nije mijenjala"],
        "correct": 0
      },
      {
        "question": "Tržišna cijena je IZNAD ravnotežne. Koja je tvrdnja točna?",
        "options": ["Postoji višak ponude (Qs > Qd) i pritisak na pad cijene", "Postoji manjak robe (Qd > Qs) i pritisak na rast cijene", "Tržište je u ravnoteži", "Tražena količina je veća od ponuđene"],
        "correct": 0
      },
      {
        "question": "Funkcija potražnje je \\( Q_d = 500\\,000 - 80\\,000p \\), a ponude \\( Q_s = 110\\,000 + 50\\,000p \\). Ravnoteža je:",
        "options": ["p = 3; Q = 260 000", "p = 3; Q = 240 000", "p = 2; Q = 210 000", "p = 4,69; Q = 124 600"],
        "correct": 0
      },
      {
        "question": "Cijena poraste s 8,3 kn na 12 kn, a količina padne s 1000 na 800. Lučna cjenovna elastičnost potražnje iznosi:",
        "options": ["−0,61 (neelastična potražnja)", "−1,64 (elastična potražnja)", "−0,45 (neelastična potražnja)", "−0,20"],
        "correct": 0
      },
      {
        "question": "Količina ponuđenog mesa naraste sa 130 na 170 mil. kg, a cijena s 14 na 22 EUR. Lučna elastičnost ponude je:",
        "options": ["0,60", "1,67", "0,54", "−0,60"],
        "correct": 0
      },
      {
        "question": "Kada je apsolutna vrijednost cjenovne elastičnosti potražnje manja od 1, potražnja je:",
        "options": ["Cjenovno neelastična", "Cjenovno elastična", "Jedinično elastična", "Savršeno elastična"],
        "correct": 0
      },
      {
        "question": "Kako izgleda savršeno elastična potražnja?",
        "options": ["Vodoravna krivulja, elastičnost beskonačna", "Okomita krivulja, elastičnost jednaka nuli", "Pravac pod kutom od 45°, elastičnost 1", "Rastuća krivulja, elastičnost pozitivna"],
        "correct": 0
      },
      {
        "question": "Dohodovna elastičnost potražnje za nekim dobrom je negativna. Riječ je o:",
        "options": ["Inferiornom dobru", "Luksuznom dobru", "Normalnom (nužnom) dobru", "Komplementarnom dobru"],
        "correct": 0
      },
      {
        "question": "Cijena maslaca raste, a tražena količina margarina raste. Maslac i margarin su:",
        "options": ["Supstituti — ukrižena elastičnost je pozitivna", "Komplementi — ukrižena elastičnost je negativna", "Inferiorna dobra", "Nepovezana dobra"],
        "correct": 0
      },
      {
        "question": "Na linearnoj krivulji potražnje \\( Q = 8 - 2P \\) elastičnost je jedinična (E = −1) u točki:",
        "options": ["P = 2, Q = 4", "P = 4, Q = 0", "P = 0, Q = 8", "P = 1, Q = 6"],
        "correct": 0
      },
      {
        "question": "Kakva je potražnja za benzinom u dugom roku u odnosu na kratki rok?",
        "options": ["Cjenovno elastičnija", "Cjenovno neelastičnija", "Jednako elastična kao u kratkom roku", "Savršeno neelastična"],
        "correct": 0
      },
      {
        "question": "Ponuda pšenice \\( Q_s = 1800 + 240P \\), potražnja \\( Q_d = 3550 - 266P \\) (Q u mil. bušela). Ravnoteža je približno:",
        "options": ["P ≈ 3,46 USD; Q ≈ 2630 mil. bušela", "P ≈ 7,29 USD; Q ≈ 3550 mil. bušela", "P ≈ 6,58 USD; Q ≈ 1800 mil. bušela", "P ≈ 1,75 USD; Q ≈ 2220 mil. bušela"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Ekonomija proučava način na koji društvo upotrebljava _______ resurse za proizvodnju korisnih dobara.",
        "answer": "rijetke",
        "hint": "Resursi su ograničeni."
      },
      {
        "sentence": "Promjena cijene proizvoda uzrokuje kretanje _______ krivulje potražnje, a promjena dohotka _______ cijele krivulje.",
        "answer": "duž",
        "answers": ["duž", "pomak"],
        "hint": "Dvije praznine; druga je imenica iz izraza „… krivulje udesno”."
      },
      {
        "sentence": "Kada je tržišna cijena iznad ravnotežne, na tržištu postoji višak _______.",
        "answer": "ponude",
        "hint": "Qs > Qd."
      },
      {
        "sentence": "Kod savršeno neelastične potražnje krivulja je okomita, a koeficijent elastičnosti iznosi _______.",
        "answer": "0",
        "hint": "Upiši brojku."
      },
      {
        "sentence": "Dobra čija je dohodovna elastičnost negativna nazivaju se _______ dobra.",
        "answer": "inferiorna",
        "hint": "Rast dohotka smanjuje potražnju za njima."
      },
      {
        "sentence": "Ako rast cijene maslaca povećava potražnju za margarinom, ta su dva dobra _______.",
        "answer": "supstituti",
        "hint": "Ukrižena elastičnost je pozitivna."
      }
    ],
    "learn": {
      "title": "Ponavljanje: osnove mikroekonomije",
      "content":
        '<h3>Zašto ponavljamo mikroekonomiju?</h3>' +
        '<p>Raspored kolegija uz uvodne informacije traži <strong>samostalno ponavljanje osnova mikroekonomije</strong>, a Predavanje 1 počinje popisom „Što trebam znati iz Osnova mikroekonomije”: što je ekonomija i tržište, što određuje cijenu i količinu, potražnja i ponuda (tko ih ostvaruje, kako se kreću, što ih određuje, kako se crtaju), odnos kupaca i proizvođača (potrošači maksimiziraju korisnost, proizvođači profit), elastičnost te grafički prikazi (kretanje duž krivulje, pomak krivulje). Sve što ovdje naučiš o <em>kretanju duž</em> i <em>pomaku</em> krivulje ponovno koristiš kod agregatne potražnje i ponude (AD–AS).</p>' +
        '<p><strong>Ekonomija</strong> proučava <strong>način</strong> na koji društvo upotrebljava <strong>rijetke</strong> resurse za proizvodnju <strong>korisnih</strong> dobara i kako ih <strong>raspodjeljuje</strong> između različitih skupina. Mikroekonomija se bavi ograničenim resursima, vremenom i mogućnostima za proizvodnju — kako ih najbolje iskoristiti i alocirati.</p>' +

        '<h4>Tržište</h4>' +
        '<p><strong>Tržište</strong> je skupina kupaca i prodavača koji kroz stalne interakcije određuju cijene proizvoda. Kupci su potrošači roba i poduzeća koja kupuju rad i inpute; prodavači su potrošači koji prodaju rad, vlasnici resursa koji prodaju inpute i poduzeća koja prodaju robu.</p>' +
        '<ul>' +
        '<li><strong>Savršeno konkurentno tržište</strong> — mnogo kupaca i prodavača, nitko sam ne može utjecati na cijenu (većina poljoprivrednih tržišta).</li>' +
        '<li><strong>Nekonkurentno tržište</strong> — pojedini proizvođač može utjecati na cijenu; npr. <strong>karteli</strong> (OPEC na svjetskom tržištu nafte).</li>' +
        '</ul>' +

        '<h4>Potražnja i ponuda</h4>' +
        '<table><tr><th></th><th>Potražnja (D)</th><th>Ponuda (S)</th></tr>' +
        '<tr><td>Odnos</td><td>količina koju su potrošači voljni kupiti uz određenu cijenu</td><td>količina koju su proizvođači spremni prodati uz određenu cijenu</td></tr>' +
        '<tr><td>Oblik</td><td><strong>opadajuća</strong> — uz nižu cijenu kupuje se više</td><td><strong>rastuća</strong> — uz višu cijenu poduzeća proizvode više</td></tr>' +
        '<tr><td>Kretanje duž krivulje</td><td>promjena cijene samog proizvoda</td><td>promjena cijene samog proizvoda</td></tr>' +
        '<tr><td>Pomak krivulje</td><td>dohodak, ukus potrošača, cijene supstituta i komplemenata</td><td>troškovi proizvodnje (rad, kapital, sirovine)</td></tr>' +
        '</table>' +
        '<p>Osi uvijek označi: <strong>količina Q na vodoravnoj</strong>, <strong>cijena P na okomitoj</strong> osi.</p>' +
        '<div class="example-box"><strong>Vježba 0, zad. 1 — smanjenje cijena sirovina:</strong> krivulja ponude pomiče se udesno (S → S’). Prije se uz P1 proizvodilo Q1, a uz P2 količina Q0; sada se uz P1 proizvodi Q2, a uz P2 količina Q1. Niži troškovi čine proizvodnju profitabilnijom — ista količina uz nižu cijenu ili veća količina uz istu cijenu.<br><strong>Zad. 2 — pad cijene proizvoda X:</strong> to je <em>kretanje duž</em> krivulje potražnje (tražena količina raste), ne pomak krivulje.<br><strong>Zad. 3 — povećanje dohotka:</strong> potražnja se pomiče udesno (D → D’). Uz staru cijenu P1 nastaje manjak robe (od Q1 do Q3), cijena raste do nove ravnoteže P3, Q3.</div>' +

        '<h4>Tržišni mehanizam i ravnoteža</h4>' +
        '<p><strong>Tržišni mehanizam</strong> je tendencija slobodnog tržišta da se cijena mijenja sve dok se tržište ne uravnoteži. U <strong>ravnoteži</strong> nema viškova ni manjkova ponude i potražnje — svatko tko želi kupiti ili prodati po tekućoj cijeni to može učiniti.</p>' +
        '<ul>' +
        '<li><strong>Cijena iznad ravnotežne</strong> (P1): Qs > Qd → <strong>višak ponude</strong> → pritisak na pad cijene; tražena količina raste, ponuđena pada, dok se ne dosegne ravnoteža.</li>' +
        '<li><strong>Cijena ispod ravnotežne</strong> (P2): Qd > Qs → <strong>manjak (nedostatak) robe</strong> → pritisak na rast cijene.</li>' +
        '<li><strong>Istodobni pomaci</strong> (npr. rast dohotka i pad cijena sirovina → D i S udesno): količina sigurno raste, a učinak na cijenu ovisi o <em>relativnoj veličini i smjeru</em> pomaka te o izgledu krivulja.</li>' +
        '</ul>' +
        '<div class="formula-box">Ravnoteža: \\( Q_s = Q_d \\)</div>' +
        '<div class="example-box"><strong>Vježba 0, zad. 7:</strong> \\( Q_d = 500\\,000 - 80\\,000p \\), \\( Q_s = 110\\,000 + 50\\,000p \\).<br>1) \\( 110\\,000 + 50\\,000p = 500\\,000 - 80\\,000p \\) → \\( 130\\,000p = 390\\,000 \\) → \\( p = 3 \\)<br>2) \\( Q = 110\\,000 + 50\\,000 \\cdot 3 = 260\\,000 \\)<br><strong>Zaključak:</strong> ravnotežna cijena je 3, a ravnotežna količina 260 000.<br><br><strong>Zadatak iz P0 (bez rješenja u izvoru):</strong> \\( Q_d = 200\\,000 - 80\\,000p \\), \\( Q_s = 110\\,000 + 40\\,000p \\) → \\( 120\\,000p = 90\\,000 \\) → \\( p = 0{,}75 \\); \\( Q = 110\\,000 + 40\\,000 \\cdot 0{,}75 = 140\\,000 \\).</div>' +

        '<h4>Elastičnost</h4>' +
        '<p><strong>Elastičnost</strong> je mjera koja govori za koliko će se promijeniti jedna varijabla s promjenom druge — postotna promjena jedne varijable koja rezultira iz promjene druge za 1 %.</p>' +
        '<div class="formula-box">Cjenovna elastičnost potražnje: \\( E_P = \\frac{\\%\\Delta Q}{\\%\\Delta P} = \\frac{\\Delta Q / Q}{\\Delta P / P} \\)<br>Lučna elastičnost (koristi se u zadacima):\\[ E_{d,p} = \\frac{(Q_1 - Q_0) / \\frac{Q_1 + Q_0}{2}}{(P_1 - P_0) / \\frac{P_1 + P_0}{2}} \\]P0, Q0 = početna cijena i količina; P1, Q1 = nova cijena i količina.</div>' +
        '<ul>' +
        '<li>|E| > 1 → <strong>cjenovno elastična</strong> (|%ΔQ| > |%ΔP|); |E| < 1 → <strong>neelastična</strong>; |E| = 1 → jedinična.</li>' +
        '<li>Glavna odrednica: <strong>dostupnost supstituta</strong> (mnogo supstituta → elastična). Elastičnost raste i s udjelom cijene u dohotku, luksuznošću proizvoda i duljinom razdoblja prilagodbe.</li>' +
        '<li>Na <strong>linearnoj</strong> krivulji elastičnost se mijenja: gornji dio (visoka cijena, mala količina) je elastičan, donji neelastičan. Za \\( Q = 8 - 2P \\): E = −1 pri P = 2, Q = 4; E = 0 pri P = 0; E → −∞ pri P = 4.</li>' +
        '<li><strong>Savršeno elastična</strong> potražnja je vodoravna (E = ∞) — uz neznatan rast cijene tražena količina pada na nulu. <strong>Savršeno neelastična</strong> je okomita (E = 0).</li>' +
        '<li><strong>Dohodovna elastičnost</strong> \\( E_I = \\frac{\\Delta Q / Q}{\\Delta I / I} \\): E > 1 luksuzna dobra (jahte); 0 < E < 1 normalna dobra; E < 0 inferiorna dobra (autobusne karte).</li>' +
        '<li><strong>Ukrižena elastičnost</strong>: pozitivna za supstitute (maslac–margarin), negativna za komplemente (automobili–gume).</li>' +
        '<li><strong>Kratki i dugi rok:</strong> potražnja je u dugom roku elastičnija (benzin — ljudi prelaze na manje, štedljivije automobile). Kod trajnih dobara (automobili) potražnja je elastičnija u kratkom roku — kupnja se odgađa, ali se stari automobili dugoročno ipak moraju zamijeniti. Dugoročna cjenovna elastičnost ponude je za većinu dobara veća od kratkoročne (iznimka: npr. sekundarni bakar iz otpada).</li><li><strong>Dohodovna elastičnost kroz vrijeme:</strong> za većinu dobara i usluga veća je u <em>dugom</em> roku, jer treba vremena da se potrošnja prilagodi promjeni dohotka. Iznimka su <strong>trajna dobra</strong> (automobili): dohodovna elastičnost manja je u dugom nego u kratkom roku — rast dohotka odmah potakne kupnju, a dugoročno se kupuje razmjerno manje novih automobila.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Vježba 0, zad. 8:</strong> P0 = 8,3 → P1 = 12 kn; Q0 = 1000 → Q1 = 800.<br>\\( \\frac{800 - 1000}{900} = -0{,}2222 \\); \\( \\frac{12 - 8{,}3}{10{,}15} = 0{,}3645 \\) → \\( E_{d,p} = -0{,}61 \\) → |E| < 1, <strong>neelastična</strong> potražnja (malo supstituta).<br><br><strong>Zad. 10 (meso):</strong> Q 130 → 170 mil. kg, P 14 → 22 EUR: \\( \\frac{40}{150} = 0{,}2667 \\); \\( \\frac{8}{18} = 0{,}4444 \\) → \\( E_{s,p} = 0{,}60 \\) (izvor zaokružuje na 0,59). Postotni rast ponuđene količine manji je od postotnog rasta cijene.<br><br><strong>Zad. 11 (pšenica):</strong> \\( 1800 + 240P = 3550 - 266P \\) → \\( 506P = 1750 \\) → \\( P = 3{,}46 \\) USD/bušel; \\( Q = 1800 + 240 \\cdot 3{,}46 = 2630 \\) mil. bušela.<br>Elastičnost u točki: \\( E_D = \\frac{P}{Q} \\cdot \\frac{\\Delta Q}{\\Delta P} = \\frac{3{,}46}{2630} \\cdot (-266) = -0{,}35 \\); \\( E_S = \\frac{3{,}46}{2630} \\cdot 240 = 0{,}32 \\).<br>B) Nepogoda pomakne ponudu ulijevo i cijena skoči na 4 USD: \\( Q_D = 3550 - 266 \\cdot 4 = 2486 \\) → \\( E_D = \\frac{4}{2486} \\cdot (-266) = -0{,}43 \\) — viša cijena, elastičniji dio krivulje.<br><br><strong>Zad. 12 (blokovi):</strong> 0,75 → 1 kn, 10 → 9 kom.: \\( \\frac{-1}{9{,}5} \\,/\\, \\frac{0{,}25}{0{,}875} = -0{,}37 \\) → neelastična.<br><strong>P0, primjeri 1–2 (bez rješenja u izvoru):</strong> hamburger 0,50 → 0,70 EUR, 1000 → 900 kom.: \\( -0{,}1053 / 0{,}3333 = -0{,}32 \\) (neelastična). Pivo 10 → 6 EUR, 300 → 500 sanduka: \\( 0{,}5 / (-0{,}5) = -1 \\) (jedinična elastičnost).</div>' +
        '<div class="warning-box"><strong>Česte greške:</strong> (1) miješanje kretanja duž krivulje (cijena) i pomaka (sve ostalo); (2) kod lučne elastičnosti dijeliš s <em>prosjekom</em> starih i novih vrijednosti, ne s početnom vrijednošću; (3) u izvornoj vježbi 0 (zad. 13) piše da je kod dohodovne elastičnosti promjena potražnje „istog smjera kao promjena cijena” — misli se na promjenu <em>dohotka</em>; a E < 0 nije „dohodovno neelastična” potražnja, nego obilježje <strong>inferiornih</strong> dobara (neelastična je 0 < E < 1).</div>'
    }
  },

  "m1MacroBasics": {
    "name": "Temeljni pojmovi, ciljevi i ekonomske politike",
    "icon": "fa-globe",
    "color": "#0ea5e9",
    "flashcards": [
      {
        "question": "Što je MAKROEKONOMIJA?",
        "answer": "Znanost o funkcioniranju privrede kao cjeline — bavi se cjelokupnom nacionalnom proizvodnjom, zaposlenosti, cijenama i vanjskom trgovinom.",
        "explanation": "Grč. makros = velik; mikroekonomija (micros = malen) analizira pojedinačne cijene, tržišta, potrošače i proizvođače."
      },
      {
        "question": "Koja su dva temeljna ekonomska entiteta u makroekonomiji?",
        "answer": "Potrošači = SVA kućanstva i proizvođači = SVA poduzeća (gospodarstvo).",
        "explanation": "U mikro modelu to su pojedinačni potrošač i pojedinačni proizvođač."
      },
      {
        "question": "Kakvu ulogu imaju KUĆANSTVA, a kakvu PODUZEĆA?",
        "answer": "Kućanstva su središte potrošnje: troše raspoloživi dohodak, maksimiziraju korisnost i novcem određuju što će se proizvoditi. Poduzeća su središte proizvodnje i maksimiziraju profit.",
        "explanation": "Agregiranjem potražnje kućanstava dobiva se AD, a ponude poduzeća AS."
      },
      {
        "question": "Koja su 4 temeljna makroekonomska cilja?",
        "answer": "1) visoka i rastuća proizvodnja (BDP) · 2) visoka zaposlenost / niska nezaposlenost · 3) stabilnost cijena · 4) unutarnja i vanjska stabilnost (međunarodna razmjena).",
        "explanation": "Na kolokviju: nabrojiti i objasniti što svaki znači."
      },
      {
        "question": "Koje su glavne makroekonomske varijable?",
        "answer": "BDP, stopa nezaposlenosti, stopa inflacije, kamatna stopa (kamatnjak) i vanjskotrgovinska bilanca (izvoz − uvoz).",
        "explanation": "Seminar navodi prve četiri; predavanje dodaje i vanjskotrgovinsku bilancu."
      },
      {
        "question": "Ekspanzivne i restriktivne mjere ekonomske politike?",
        "answer": "Ekspanzivne potiču rast gospodarstva (BDP raste). Restriktivne smanjuju ekonomsku aktivnost (BDP pada, npr. radi suzbijanja inflacije).",
        "explanation": "Svaka ekonomska politika može biti ekspanzivna ili restriktivna."
      },
      {
        "question": "Koje su četiri najznačajnije ekonomske politike?",
        "answer": "Fiskalna, monetarna, politika međunarodnih ekonomskih odnosa i politika dohodaka.",
        "explanation": "Detalji i instrumenti svake — u skripti."
      },
      {
        "question": "Ekspanzivna FISKALNA politika?",
        "answer": "Povećanje javne potrošnje G, smanjenje poreza i povećanje transfera (pomoći stanovništvu) → BDP raste.",
        "explanation": "Restriktivna: ograničavanje osobne i javne potrošnje (npr. rast poreza, pad G)."
      },
      {
        "question": "Ekspanzivna MONETARNA politika?",
        "answer": "Povećanje ponude novca i smanjenje kamatnjaka → rast investicija i ekonomske aktivnosti.",
        "explanation": "Restriktivna: manja ponuda novca → viši kamatnjak → manje investicije, pad BDP-a i niža inflacija."
      },
      {
        "question": "Deprecijacija vs DEVALVACIJA?",
        "answer": "Obje su pad vrijednosti valute. Deprecijacija nastaje djelovanjem ponude i potražnje na deviznom tržištu, devalvacija odlukom monetarnih vlasti.",
        "explanation": "Isto vrijedi za rast: aprecijacija (tržište) i revalvacija (monetarne vlasti)."
      },
      {
        "question": "Što je DEVIZNI TEČAJ?",
        "answer": "Cijena strane valute izražena u jedinicama domaće valute (ili recipročno).",
        "explanation": "U predavanjima „rast tečaja” = jačanje domaće valute → domaća roba skuplja, izvoz pada, uvoz raste."
      },
      {
        "question": "Nominalna i realna kamatna stopa?",
        "answer": "Nominalna: stopa rasta nominalne vrijednosti uloga. Realna: stopa rasta kupovne moći uloga; \\( i_r = i - r_p \\) (nominalna minus stopa inflacije).",
        "explanation": "8 % kamate uz 3 % inflacije = 5 % realne kamate."
      },
      {
        "question": "Što određuje BDP u kratkom, srednjem i dugom roku?",
        "answer": "Kratki rok (nekoliko godina): potražnja. Srednji rok (desetljeće): ponuda — kapital, tehnologija, radna snaga. Dugi rok (desetljeća): inovacije, štednja, obrazovanje, kvaliteta upravljanja.",
        "explanation": "Blanchardova podjela na kratki, srednji i dugi rok."
      }
    ],
    "quiz": [
      {
        "question": "Što proučava makroekonomija?",
        "options": ["Funkcioniranje privrede kao cjeline", "Pojedinačne cijene i tržišta pojedinih proizvoda", "Ponašanje jednog potrošača koji maksimizira korisnost", "Troškove i profit jednog poduzeća u grani"],
        "correct": 0
      },
      {
        "question": "Koja su dva temeljna ekonomska entiteta u makroekonomiji?",
        "options": ["Sva kućanstva i sva poduzeća", "Pojedinačni potrošač i pojedinačni proizvođač", "Središnja banka i sve poslovne banke", "Svi izvoznici i svi uvoznici"],
        "correct": 0
      },
      {
        "question": "Agregiranjem potražnje svih kućanstava dobiva se:",
        "options": ["Agregatna potražnja", "Agregatna ponuda", "Bruto nacionalni proizvod", "Potencijalni BDP"],
        "correct": 0
      },
      {
        "question": "Što od navedenog NIJE temeljni makroekonomski cilj?",
        "options": ["Što viša stopa inflacije", "Visoka i rastuća razina proizvodnje", "Visoka zaposlenost (niska nezaposlenost)", "Stabilnost cijena"],
        "correct": 0
      },
      {
        "question": "Koji niz čine glavne makroekonomske varijable iz predavanja?",
        "options": ["BDP, stopa nezaposlenosti, stopa inflacije, kamatna stopa, vanjskotrgovinska bilanca", "BDP, cijene dionica, dobit banaka, broj registriranih poduzeća, porez na dobit", "Plaća, najamnina, renta, profit, kamata i dohodak samozaposlenih", "Tečaj, cijena nafte, cijena zlata, inozemni BDP, carine i kvote"],
        "correct": 0
      },
      {
        "question": "Koja kombinacija mjera predstavlja EKSPANZIVNU fiskalnu politiku?",
        "options": ["Povećanje javne potrošnje, smanjenje poreza, povećanje transfera", "Povećanje poreza, smanjenje javne potrošnje, smanjenje transfera", "Povećanje ponude novca i smanjenje kamatnjaka središnje banke", "Povećanje carina, uvoznih kvota i ostalih mjera razmjene"],
        "correct": 0
      },
      {
        "question": "Ograničavanje ponude novca prema predavanju vodi do:",
        "options": ["Viših kamatnjaka, manjih investicija, pada BDP-a i niže inflacije", "Nižih kamatnjaka, većih investicija, rasta BDP-a i više inflacije", "Rasta BDP-a i zaposlenosti uz nepromijenjene kamatnjake", "Promjene poreznih stopa i javne potrošnje, bez učinka na BDP"],
        "correct": 0
      },
      {
        "question": "Pad vrijednosti valute koji nastaje djelovanjem ponude i potražnje na deviznom tržištu zove se:",
        "options": ["Deprecijacija", "Devalvacija", "Aprecijacija", "Revalvacija valute"],
        "correct": 0
      },
      {
        "question": "Porast vrijednosti valute ODLUKOM monetarnih vlasti zove se:",
        "options": ["Revalvacija", "Aprecijacija", "Devalvacija", "Deprecijacija"],
        "correct": 0
      },
      {
        "question": "Kako deprecijacija i devalvacija domaće valute djeluju na gospodarstvo (Priprema za 1. kolokvij)?",
        "options": ["Potiču rast izvoza i rast BDP-a", "Potiču rast uvoza i pad BDP-a", "Ne utječu ni na izvoz ni na uvoz", "Smanjuju izvoz, a istodobno povećavaju BDP"],
        "correct": 0
      },
      {
        "question": "Nominalna kamatna stopa je 8 %, a cijene rastu 3 % godišnje. Realna kamatna stopa je:",
        "options": ["5 %", "11 %", "2,67 %", "24 %"],
        "correct": 0
      },
      {
        "question": "Nominalna kamatna stopa je 4 %, a stopa inflacije 6 %. Realna kamatna stopa je:",
        "options": ["−2 %", "2 %", "10 %", "0,67 %"],
        "correct": 0
      },
      {
        "question": "Godišnje promjene BDP-a u KRATKOM roku (nekoliko godina) primarno su rezultat promjena:",
        "options": ["Potražnje", "Količine kapitala i tehnologije", "Sposobnosti za inovacije", "Kvalitete obrazovnog sustava"],
        "correct": 0
      },
      {
        "question": "Razina BDP-a u SREDNJEM roku (oko deset godina) primarno je određena:",
        "options": ["Faktorima ponude: kapitalom, tehnologijom i radnom snagom", "Kratkoročnim promjenama agregatne potražnje", "Očekivanjima potrošača o budućim cijenama", "Tečajem nacionalne valute i neto izvozom"],
        "correct": 0
      },
      {
        "question": "Što obuhvaća politika međunarodnih ekonomskih odnosa?",
        "options": ["Politiku razmjene i upravljanje deviznim tečajevima", "Kontrolu nadnica i kontrolu cijena", "Oporezivanje i javnu potrošnju te transfere", "Upravljanje novčanom ponudom i kreditima banaka"],
        "correct": 0
      },
      {
        "question": "Izvoz je manji od uvoza. Neto izvoz je:",
        "options": ["Negativan — trgovinski deficit", "Pozitivan — trgovinski suficit", "Jednak nuli", "Jednak uvozu"],
        "correct": 0
      },
      {
        "question": "Kako se, prema predavanju, ostvaruju makroekonomski ciljevi?",
        "options": ["Mjerama ekonomske politike vlade i države", "Isključivo slobodnim djelovanjem tržišta bez ikakvih mjera", "Samo poslovnim odlukama velikih poduzeća", "Samo promjenom broja stanovnika i radne snage"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Makroekonomija se bavi cjelokupnom nacionalnom proizvodnjom, zaposlenosti, cijenama i _______ trgovinom.",
        "answer": "vanjskom",
        "hint": "Međunarodna razmjena."
      },
      {
        "sentence": "Neto izvoz jednak je izvozu umanjenom za _______.",
        "answer": "uvoz",
        "hint": "NX = E − U."
      },
      {
        "sentence": "Promjene tečaja pod utjecajem ponude i potražnje na deviznom tržištu zovu se deprecijacija i _______.",
        "answer": "aprecijacija",
        "hint": "Rast vrijednosti valute na tržištu."
      },
      {
        "sentence": "Mjere koje potiču rast gospodarstva nazivamo _______ mjerama, a one koje smanjuju ekonomsku aktivnost _______ mjerama.",
        "answer": "ekspanzivnim",
        "answers": ["ekspanzivnim", "restriktivnim"],
        "hint": "Dvije praznine."
      },
      {
        "sentence": "Realna kamatna stopa jednaka je nominalnoj kamatnoj stopi umanjenoj za stopu _______.",
        "answer": "inflacije",
        "hint": "Formula ir = i − rp."
      },
      {
        "sentence": "Kamata je naknada za posuđeni novac, odnosno _______ novca.",
        "answer": "cijena",
        "hint": "Predavanje 1, sl. Kamatna stopa."
      }
    ],
    "learn": {
      "title": "Temeljni pojmovi, ciljevi i ekonomske politike",
      "content":
        '<h3>Mikroekonomija i makroekonomija</h3>' +
        '<ul>' +
        '<li><strong>Mikroekonomija</strong> (grč. <em>micros</em> — malen) analizira pojedinačne cijene, količine, tržišta, odnose, akcije i posljedice u djelovanju <strong>pojedinačnog</strong> proizvođača i potrošača (ili manje skupine): dohotke, prihode, potrošnju, troškove, korisnost; poduzeća ili grane (parcijalna tržišta). Mikroekonomski model temelji se na pojedincima koji nastoje <strong>maksimirati</strong> osobnu ekonomsku satisfakciju uz dane potrebe, želje i izvore. Entiteti: potrošač i proizvođač.</li>' +
        '<li><strong>Makroekonomija</strong> (grč. <em>makros</em> — velik) je znanost o funkcioniranju <strong>privrede kao cjeline</strong>: cjelokupna nacionalna proizvodnja, zaposlenost, cijene i vanjska trgovina. Entiteti: <strong>potrošači = sva kućanstva</strong> i <strong>proizvođači = sva poduzeća = gospodarstvo</strong>.</li>' +
        '</ul>' +
        '<p><strong>Kućanstva</strong> su središte potrošnje: koriste raspoloživi dohodak, žele maksimizirati korisnost, na tržištu su nositelji potražnje i svojim novcem (dohotkom) određuju <em>što će se proizvoditi</em>. <strong>Poduzeća</strong> su središte proizvodnje (ponude): organiziraju proizvodnju za koju vjeruju da će njezinom prodajom maksimizirati profit po danom ulaganju.</p>' +
        '<div class="formula-box">agregiranje potražnje kućanstava → <strong>agregatna potražnja (AD)</strong> · agregiranje ponude poduzeća → <strong>agregatna ponuda (AS)</strong></div>' +

        '<h4>Četiri temeljna makroekonomska cilja</h4>' +
        '<table><tr><th>Cilj</th><th>Što znači</th><th>Pokazatelj</th></tr>' +
        '<tr><td>1. Visoka i rastuća razina proizvodnje</td><td>što veći BDP i BDP po stanovniku; rast realnog BDP-a zbog rasta <em>količine</em>, a ne cijena; stope rasta iz godine u godinu (predavanje: optimalno oko 5 % godišnje)</td><td>BDP, BDP pc, stopa rasta</td></tr>' +
        '<tr><td>2. Visoka zaposlenost / niska nezaposlenost</td><td>što viša stopa zaposlenosti, odgovarajuća struktura zaposlenosti, što niža stopa nezaposlenosti</td><td>stopa nezaposlenosti</td></tr>' +
        '<tr><td>3. Stabilnost cijena</td><td>stopa inflacije oko 2 % godišnje; promjena cijena na nacionalnoj razini očitava se pomoću CPI</td><td>CPI, stopa inflacije</td></tr>' +
        '<tr><td>4. Unutarnja i vanjska stabilnost</td><td>smanjivanje uvoza, povećavanje izvoza (i proizvoda i usluga, npr. turističkih); eksterna ravnoteža, stabilan devizni tečaj</td><td>neto izvoz, tečaj</td></tr>' +
        '</table>' +
        '<p><strong>Glavne makroekonomske varijable:</strong> 1) BDP (agregatni output) · 2) stopa nezaposlenosti · 3) stopa inflacije · 4) kamatna stopa ili kamatnjak · 5) vanjskotrgovinska bilanca — razlika izvoza i uvoza. (Seminar 1 navodi prve četiri.) Detalji: kategorije o BDP-u te o cijenama i nezaposlenosti.</p>' +

        '<h4>Kamatna stopa</h4>' +
        '<p><strong>Kamata</strong> je naknada za posuđeni novac — <strong>cijena novca</strong>. <strong>Nominalna</strong> kamatna stopa je stopa po kojoj se nominalna vrijednost uloga povećala u vremenu, a <strong>realna</strong> stopa po kojoj se povećala realna vrijednost, tj. kupovna moć uloga.</p>' +
        '<div class="formula-box">\\[ i_r = i - r_p \\]\\( i_r \\) = realna kamatna stopa, \\( i \\) = nominalna, \\( r_p \\) = stopa inflacije.</div>' +
        '<div class="example-box"><strong>Primjer iz predavanja:</strong> kamatna stopa 8 %, cijene rastu 3 % → realna kamatna stopa \\( 8\\% - 3\\% = 5\\% \\).<br><strong>Primjer za vježbu:</strong> štedni ulog nosi 4 %, a inflacija je 6 % → \\( i_r = 4\\% - 6\\% = -2\\% \\): nominalno imaš više novca, ali realno si izgubio 2 % kupovne moći.</div>' +

        '<h4>Međunarodna razmjena i devizni tečaj (4. cilj)</h4>' +
        '<ul>' +
        '<li><strong>Neto izvoz</strong> = izvoz − uvoz (NX = E − U). Pozitivan → <strong>trgovinski suficit</strong>; negativan → <strong>trgovinski deficit</strong>.</li>' +
        '<li><strong>Devizni tečaj</strong> je cijena strane valute izražena u jedinicama domaće valute (ili recipročno). Prema predavanju: kada devizni tečaj <em>raste</em>, domaća roba postaje skuplja, uvoz je veći od izvoza, zemlja je manje konkurentna i neto izvoz pada.</li>' +
        '<li><strong>Deprecijacija</strong> (pad) i <strong>aprecijacija</strong> (rast vrijednosti valute) — promjene pod utjecajem <strong>ponude i potražnje na deviznom tržištu</strong>.</li>' +
        '<li><strong>Devalvacija</strong> (snižavanje) i <strong>revalvacija</strong> (porast vrijednosti valute) — promjene pod utjecajem <strong>monetarnih vlasti</strong>.</li>' +
        '</ul>' +
        '<div class="warning-box"><strong>Zamka s tečajem:</strong> u predavanjima „rast tečaja” znači <em>jačanje domaće valute</em> (aprecijacija/revalvacija) → izvoz pada, AD pada. U statistici se tečaj često piše kao broj jedinica domaće valute za jednu stranu, pa bi tamo „rast” značio slabljenje. Na kolokviju se oslanjaj na riječi: <strong>deprecijacija/devalvacija = ekspanzivno</strong> (izvoz raste, BDP raste), <strong>aprecijacija/revalvacija = restriktivno</strong> (uvoz raste, BDP pada).</div>' +

        '<h4>Kratkoročne, srednjoročne i dugoročne promjene</h4>' +
        '<ul>' +
        '<li><strong>Kratki rok</strong> (nekoliko godina): godišnje promjene BDP-a primarno su rezultat promjena <strong>potražnje</strong>.</li>' +
        '<li><strong>Srednji rok</strong> (desetak godina): razina proizvodnje određena je faktorima <strong>ponude</strong> — količinom kapitala, razinom tehnologije i veličinom radne snage.</li>' +
        '<li><strong>Dugi rok</strong> (više desetljeća): sposobnost za inovacije i nove tehnologije, štednja stanovništva, kvaliteta obrazovnog sustava, kvaliteta državnog upravljanja.</li>' +
        '</ul>' +

        '<h3>Ekonomska politika</h3>' +
        '<p>Vlade i države donose mjere kojima usmjeravaju ekonomsku politiku i makroekonomske ciljeve. <strong>Ekonomske politike</strong> usmjeravaju rast BDP-a i ostvarivanje svih makroekonomskih ciljeva, prvenstveno rasta BDP-a. Svaka može biti <strong>ekspanzivna</strong> (dovodi do rasta ekonomije, potiče pozitivne trendove) ili <strong>restriktivna</strong> (dovodi do pada BDP-a i smanjenja ekonomske aktivnosti). Najznačajnije su:</p>' +
        '<table><tr><th>Politika</th><th>Instrumenti</th><th>Ekspanzivna (BDP ↑)</th><th>Restriktivna (BDP ↓)</th></tr>' +
        '<tr><td><strong>Fiskalna</strong></td><td>oporezivanje, javna potrošnja G, transferi</td><td>↑ G, ↓ porezi, ↑ transferi</td><td>ograničavanje osobne (C) i javne potrošnje (G), ↑ porezi</td></tr>' +
        '<tr><td><strong>Monetarna</strong></td><td>kontrola novčane ponude: novac, krediti, bankovni sustav; utjecaj ponude novca na kamatnjak, kamatnjaka na investicije i štednju te na proizvodnju, zaposlenost i cijene</td><td>↑ ponuda novca, ↓ kamatnjak → ↑ investicije</td><td>↓ ponuda novca, ↑ kamatnjak → ↓ investicije, niža inflacija</td></tr>' +
        '<tr><td><strong>Međunarodnih ekonomskih odnosa</strong></td><td>politika razmjene (carine, kvote, ostale mjere); upravljanje tržištem deviznih tečajeva (fiksni, fluktuirajući)</td><td>↑ izvoz, ↓ uvoz, deprecijacija/devalvacija</td><td>↑ uvoz, aprecijacija/revalvacija</td></tr>' +
        '<tr><td><strong>Politika dohodaka</strong></td><td>kontrola nadnica, kontrola cijena</td><td>više minimalne i prosječne plaće → ↑ osobna potrošnja → ↑ BDP</td><td>smanjenje plaća</td></tr>' +
        '</table>' +
        '<p>Fiskalna politika u predavanju 1: porezi na dohodak smanjuju dohodak i osobnu potrošnju, a time i BDP; visoki porezi na dobit mogu destimulirati rast; povećanje javne potrošnje stimulira rast BDP-a.</p>' +
        '<div class="tip-box"><strong>Sumarno iz Pripreme za 1. kolokvij — „želimo rast BDP-a”:</strong> blagi rast cijena (do 5 % godišnje) · niska nezaposlenost · veće plaće · veća osobna potrošnja · niži kamatnjak · veće investicije · veća javna potrošnja · niži porezi i doprinosi · veći izvoz · manji uvoz · deprecijacija nacionalne valute · optimalna količina novca u opticaju.</div>' +

        '<h4>Tvrdnje iz engleskih primjera (Lecture 1, zad. 1)</h4>' +
        '<ul>' +
        '<li>„Stopa nezaposlenosti pada u ekspanzijama, a raste u recesijama.” — <strong>točno</strong>.</li>' +
        '<li>„Središnje banke snižavaju kamatne stope kada žele izbjeći recesiju, a podižu ih kada žele usporiti rast.” — <strong>točno</strong> (ekspanzivna odnosno restriktivna monetarna politika).</li>' +
        '<li>„Proizvodnja po osobi vrlo je različita u europodručju, SAD-u i Kini.” — <strong>točno</strong> (Kina je po ukupnom outputu blizu SAD-a, ali po osobi daleko iza).</li>' +
        '<li>„Kamatne stope u SAD-u bile su na nuli ili blizu nule od 2009. do 2015.” — <strong>točno</strong> (odgovor na krizu 2008.–2009.).</li>' +
        '<li>„Kada gospodarstvo normalno funkcionira, stopa nezaposlenosti je nula.” — <strong>netočno</strong> (uvijek postoji dio nezaposlenih koji mijenjaju posao ili ga traže).</li>' +
        '</ul>'
    }
  },
  "m1GdpReal": {
    "name": "BDP: nominalni, realni i potencijalni",
    "icon": "fa-chart-line",
    "color": "#2563eb",
    "flashcards": [
      {
        "question": "Kako glasi definicija BDP-a?",
        "answer": "BDP je tržišna vrijednost svih FINALNIH proizvoda i usluga proizvedenih u nekoj zemlji tijekom jedne godine.",
        "explanation": "Najobuhvatnija mjera ukupne proizvodnje; iskazuje se u novcu (financijski pokazatelj)."
      },
      {
        "question": "Ulazi li proizvodnja poduzeća u stranom vlasništvu u BDP Hrvatske?",
        "answer": "Da. BDP je zemljopisno lociran: ulazi proizvodnja svih poduzeća registriranih i aktivnih u zemlji, bez obzira na domaće ili inozemno vlasništvo.",
        "explanation": "Primjer iz predavanja: Erste banka, hoteli u stranom vlasništvu."
      },
      {
        "question": "Što je BDP PER CAPITA i što pokazuje?",
        "answer": "BDP po glavi stanovnika = (realni) BDP / broj stanovnika. Pokazuje godišnju proizvodnju po stanovniku — što je viši, to je životni standard viši.",
        "explanation": "Formula iz seminara: BDPpc = realni BDP / broj stanovnika."
      },
      {
        "question": "NOMINALNI vs REALNI BDP?",
        "answer": "Nominalni: u tekućim cijenama, mijenja se zbog količine I cijena (ΣQt·Pt). Realni: u stalnim cijenama baznog razdoblja, mijenja se samo zbog količine (ΣQt·P0).",
        "explanation": "Realni se uvijek izračunava iz nominalnog."
      },
      {
        "question": "Kako se iz nominalnog računa REALNI BDP?",
        "answer": "Realni BDP n-te godine = nominalni BDP n-te godine × CPI bazne godine / CPI n-te godine (= nominalni / deflator).",
        "explanation": "Deflator = CPI n-te / CPI bazne godine; nominalni = realni × deflator."
      },
      {
        "question": "Odnos realnog i nominalnog BDP-a kad cijene rastu, padaju ili miruju?",
        "answer": "Cijene rasle → realni MANJI od nominalnog. Cijene padale → realni VEĆI. Cijene iste → realni = nominalni.",
        "explanation": "Isto vrijedi za plaće i dohodak: uz rast cijena kupovna moć pada."
      },
      {
        "question": "Kako se računa STOPA RASTA BDP-a?",
        "answer": "Stopa rasta = (Yt − Yt−1) / Yt−1 · 100. Yt = BDP te godine, Yt−1 = BDP prethodne godine.",
        "explanation": "Za realnu stopu uvrsti realne, za nominalnu nominalne vrijednosti."
      },
      {
        "question": "Ekspanzija, recesija — i kada se službeno govori o recesiji?",
        "answer": "Ekspanzija = razdoblje pozitivnog, recesija = negativnog rasta BDP-a. O recesiji se govori kad je rast negativan najmanje dva uzastopna tromjesečja.",
        "explanation": "Zato je SAD 2001. bio u recesiji iako je godišnji BDP porastao."
      },
      {
        "question": "Što je POTENCIJALNI BDP?",
        "answer": "Maksimalna količina dobara koju privreda može proizvesti pri stabilnim cijenama — proizvodnja s visokom razinom zaposlenosti.",
        "explanation": "Zbog poslovnih ciklusa stvarni BDP se razlikuje od potencijalnog."
      },
      {
        "question": "RECESIJSKI BDP jaz?",
        "answer": "Stvarni (ravnotežni) BDP manji je od potencijalnog — postoje neiskorišteni resursi. Rješenje: EKSPANZIVNE mjere (povećati BDP).",
        "explanation": "Javlja se u krizama, pandemiji, zbog nerazvijenosti; prisutan u većini zemalja."
      },
      {
        "question": "INFLACIJSKI BDP jaz?",
        "answer": "Stvarni BDP veći je od potencijalnog (privreda na granici ili iznad svojih mogućnosti). Rješenje: RESTRIKTIVNE mjere (smanjiti BDP).",
        "explanation": "Prema predavanju rijetka situacija, samo kod najrazvijenijih zemalja."
      }
    ],
    "quiz": [
      {
        "question": "Koja je definicija BDP-a točna?",
        "options": ["Tržišna vrijednost svih finalnih proizvoda i usluga proizvedenih u zemlji tijekom godine", "Tržišna vrijednost svih finalnih i intermedijarnih proizvoda proizvedenih u zemlji tijekom godine", "Vrijednost proizvodnje domaćih državljana i poduzeća bez obzira na to gdje posluju", "Ukupna količina proizvoda i usluga izražena u fizičkim jedinicama, a ne u novcu"],
        "correct": 0
      },
      {
        "question": "Poslovanje banke u Hrvatskoj koja je u inozemnom vlasništvu:",
        "options": ["Ulazi u BDP Hrvatske", "Ulazi samo u BDP zemlje vlasnika", "Ne ulazi ni u jedan BDP", "Ulazi u BDP Hrvatske samo ako se dobit reinvestira"],
        "correct": 0
      },
      {
        "question": "Nominalni BDP se mijenja pod utjecajem:",
        "options": ["Obima proizvodnje i tržišnih cijena", "Isključivo obima proizvodnje", "Isključivo tržišnih cijena", "Isključivo broja stanovnika i zaposlenih"],
        "correct": 0
      },
      {
        "question": "U godini u kojoj su cijene rasle vrijedi:",
        "options": ["Realni BDP manji je od nominalnog", "Realni BDP veći je od nominalnog", "Realni i nominalni BDP su jednaki", "Realni BDP je uvijek nula"],
        "correct": 0
      },
      {
        "question": "BDP je 2015. iznosio 50 000 mlrd EUR, a 2018. 55 000 mlrd EUR; cijene su u razdoblju porasle 15 %. Točno je:",
        "options": ["Realni BDP 2018. ≈ 47 826 mlrd EUR; životni standard realno se smanjio", "Realni BDP 2018. = 55 000 mlrd EUR; životni standard ostao je isti", "Realni BDP 2018. ≈ 63 250 mlrd EUR; životni standard realno je porastao", "Realni BDP 2018. ≈ 47 826 mlrd EUR; životni standard realno je porastao"],
        "correct": 0
      },
      {
        "question": "BDP je 2014. iznosio 20 000, a 2015. 25 000 mlrd EUR; indeks cijena 2015. je 95. Točno je:",
        "options": ["Realni BDP 2015. ≈ 26 316 mlrd EUR — viši od nominalnog; realni dohodak porastao", "Realni BDP 2015. = 25 000 mlrd EUR — isti kao nominalni; realni dohodak nepromijenjen", "Realni BDP 2015. ≈ 23 750 mlrd EUR — niži od nominalnog; realni dohodak se smanjio", "Realni BDP 2015. ≈ 26 316 mlrd EUR — viši od nominalnog; realni dohodak se smanjio"],
        "correct": 0
      },
      {
        "question": "BDP je 1980. iznosio 260, a 1990. 325 mlrd USD; CPI 1980 = 100, CPI 1990 = 130. Realni BDP 1990. i realna stopa rasta su:",
        "options": ["250 mlrd USD; −3,85 %", "422,5 mlrd USD; +62,5 %", "250 mlrd USD; +25 %", "325 mlrd USD; +25 %"],
        "correct": 0
      },
      {
        "question": "BDP je 1990. iznosio 450, a 2000. 680 mlrd EUR; cijene su porasle 15 %. Realni BDP 2000. i realna stopa rasta su:",
        "options": ["591,3 mlrd EUR; +31,4 %", "782 mlrd EUR; +73,8 %", "578 mlrd EUR; +28,4 %", "591,3 mlrd EUR; +51,1 %"],
        "correct": 0
      },
      {
        "question": "BDP zemlje A 2010. iznosio je 125, a 2018. 185 mlrd EUR; cijene su porasle 4,5 %. Realni BDP 2018. je:",
        "options": ["177,03 mlrd EUR", "193,33 mlrd EUR", "176,68 mlrd EUR", "185 mlrd EUR"],
        "correct": 0
      },
      {
        "question": "Realni BDP 2018. iznosi 290 mlrd USD, a cijene su 2018. porasle 1,5 % u odnosu na 2015. (baza). Nominalni BDP 2018. je:",
        "options": ["294,35 mlrd USD", "285,71 mlrd USD", "290 mlrd USD", "304,50 mlrd USD"],
        "correct": 0
      },
      {
        "question": "BDP u tržišnim cijenama pao je s 350 (2019.) na 300 mlrd USD (2020.), a cijene su se smanjile 3,5 %. Realni BDP 2020. i realna stopa promjene su:",
        "options": ["310,88 mlrd USD; −11,18 %", "289,50 mlrd USD; −17,29 %", "310,88 mlrd USD; −14,29 %", "300 mlrd USD; −14,29 %"],
        "correct": 0
      },
      {
        "question": "BDP u tržišnim cijenama pao je s 470 (2019.) na 445 mlrd USD (2020.), a cijene su porasle 5 %. Realni BDP 2020. i realna stopa promjene su:",
        "options": ["423,81 mlrd USD; −9,83 %", "425,81 mlrd USD; −9,40 %", "467,25 mlrd USD; −0,59 %", "445 mlrd USD; −5,32 %"],
        "correct": 0
      },
      {
        "question": "Proizvodnja je 2023. vrijedila 105, a 2024. 120 mlrd EUR; cijene su 2024. porasle 5,5 %. Realna stopa rasta 2024. je:",
        "options": ["8,33 %", "14,29 %", "8,79 %", "5,5 %"],
        "correct": 0
      },
      {
        "question": "Gospodarstvo proizvodi automobile, računala i naranče (2005.: 10 × 2000, 4 × 1000, 1000 × 1; 2006.: 12 × 3000, 6 × 500, 1000 × 1). Realni rast BDP-a uz cijene 2005. iznosi:",
        "options": ["24 %", "60 %", "21,21 %", "0 %"],
        "correct": 0
      },
      {
        "question": "Kako se prema predavanju računa BDP deflator?",
        "options": ["CPI n-te godine / CPI bazne godine", "CPI bazne godine / CPI n-te godine", "Realni BDP / nominalni BDP", "Nominalni BDP − realni BDP"],
        "correct": 0
      },
      {
        "question": "Kada se prema tromjesečnim podacima govori o recesiji?",
        "options": ["Kad gospodarstvo najmanje dva uzastopna tromjesečja ima negativne stope rasta", "Kad je godišnja stopa rasta BDP-a manja od optimalnih 5 %", "Kad stopa nezaposlenosti prijeđe 10 % radne snage", "Kad je stopa inflacije dva uzastopna tromjesečja negativna"],
        "correct": 0
      },
      {
        "question": "Potencijalni BDP pokazuje:",
        "options": ["Maksimalnu količinu dobara koju privreda može proizvesti pri stabilnim cijenama", "Stvarno ostvarenu proizvodnju u tekućim cijenama u protekloj godini", "BDP prethodne godine uvećan za očekivanu stopu rasta", "BDP podijeljen brojem stanovnika, izražen u stalnim cijenama"],
        "correct": 0
      },
      {
        "question": "Ravnotežni BDP je 2 000 000, a potencijalni 3 000 000 mlrd EUR. Točno je:",
        "options": ["Recesijski jaz od 1 000 000 — treba povećati BDP ekspanzivnim mjerama", "Inflacijski jaz od 1 000 000 — treba smanjiti BDP restriktivnim mjerama", "Recesijski jaz od 1 000 000 — treba provoditi restriktivne mjere", "Inflacijski jaz od 1 000 000 — treba povećati BDP ekspanzivnim mjerama"],
        "correct": 0
      },
      {
        "question": "Ravnotežni BDP je 2 000 000, a potencijalni 1 500 000 EUR. Što je pozitivno učiniti?",
        "options": ["Povećati kamatnjak — inflacijski jaz od 500 000 traži restriktivne mjere", "Povećati javnu potrošnju — recesijski jaz od 500 000 traži ekspanzivne mjere", "Povećati plaće — inflacijski jaz od 500 000 traži ekspanzivne mjere", "Povećati izvoz — to otklanja recesijski jaz od 500 000"],
        "correct": 0
      },
      {
        "question": "Stvarni BDP je 1,5 % ispod potencijalnog. Kako se takvo stanje u predavanjima naziva?",
        "options": ["Recesijski BDP jaz", "Inflacijski BDP jaz", "Hiperinflacija", "Trgovinski suficit"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Nominalni BDP mijenja se zbog promjene obima proizvodnje i tržišnih _______, a realni samo zbog promjene obima proizvodnje.",
        "answer": "cijena",
        "hint": "Realni BDP to „isključuje” pomoću CPI."
      },
      {
        "sentence": "Razlika između stvarnog i potencijalnog BDP-a zove se BDP _______.",
        "answer": "jaz",
        "hint": "Može biti recesijski ili inflacijski."
      },
      {
        "sentence": "Razdoblja pozitivnog rasta BDP-a nazivaju se ekspanzijama, a razdoblja negativnog rasta _______.",
        "answer": "recesijama",
        "hint": "Predavanje 1, stopa rasta/pada BDP-a."
      },
      {
        "sentence": "BDP deflator računa se kao CPI n-te godine podijeljen s CPI _______ godine.",
        "answer": "bazne",
        "hint": "U baznoj godini CPI = 100."
      },
      {
        "sentence": "Kad privreda proizvodi manje od svojih mogućnosti i ima neiskorištenih resursa, vlada _______ BDP jaz.",
        "answer": "recesijski",
        "hint": "Rješenje su ekspanzivne mjere."
      },
      {
        "sentence": "Pokazatelj prosječnog životnog standarda je realni BDP po _______.",
        "answer": "stanovniku",
        "hint": "BDP per capita."
      },
      {
        "sentence": "Nominalni BDP je 350 mlrd EUR, a cijene su u odnosu na baznu godinu porasle 8 %. Realni BDP iznosi _______ mlrd EUR.",
        "answer": "324,07",
        "hint": "350 · 100 / 108; dvije decimale, decimalni zarez."
      }
    ],
    "learn": {
      "title": "BDP: nominalni, realni i potencijalni",
      "content":
        '<h3>Bruto domaći proizvod (BDP)</h3>' +
        '<p><strong>BDP</strong> (engl. <em>Gross Domestic Product</em>, GDP) je najobuhvatnija mjera ukupne proizvodnje neke privrede i mjera agregatne ekonomske aktivnosti. Iskazuje se u <strong>novcu</strong> (financijski pokazatelj), prati se mjesečno, kvartalno i godišnje za sve zemlje, a podaci su javno dostupni (DZS, Eurostat, MMF/IMF, Knoema). Definicije iz predavanja:</p>' +
        '<ul>' +
        '<li>BDP je <strong>tržišna vrijednost svih finalnih proizvoda i usluga</strong> proizvedenih u nekoj zemlji tijekom jedne godine;</li>' +
        '<li>vrijednost proizvodnje jedne zemlje u određenom razdoblju;</li>' +
        '<li>umnožak proizvodnje svih proizvoda i usluga s njihovom tržišnom cijenom — za cijelu ekonomiju tijekom jedne godine.</li>' +
        '</ul>' +
        '<p><strong>Cilj 1:</strong> proizvoditi što više, jer to znači veće ekonomsko blagostanje. <strong>Cilj 2:</strong> da BDP raste i da rast bude što veći (npr. rast 2 % = proizvodnja se povećala za 2 %); predavanje navodi da se optimalnim smatra rast oko 5 % godišnje.</p>' +
        '<div class="tip-box"><strong>Važno — BDP je zemljopisno lociran.</strong> U BDP jedne zemlje ulazi proizvodnja svih poduzeća <strong>registriranih</strong> i aktivnih u toj zemlji <strong>bez obzira na vlasništvo</strong> — domaće ili inozemno. Poslovanje Erste banke u Hrvatskoj i prihodi hotela koji nisu u hrvatskom vlasništvu ulaze u BDP <em>Hrvatske</em>. (Po vlasništvu, tj. „čiji je dohodak”, mjeri se BNP — vidi nacionalno računovodstvo.)</div>' +
        '<p>BDP je pokazatelj prosperiteta i životnog standarda: što je veći i što kontinuirano raste, to je bolje. Za usporedbu životnog standarda prati se <strong>BDP po glavi stanovnika (per capita)</strong> — godišnja proizvodnja po stanovniku; što je viši, to je životni standard viši.</p>' +
        '<div class="formula-box">\\[ BDP_{pc} = \\frac{\\text{realni BDP}}{\\text{broj stanovnika}} \\]</div>' +

        '<h4>Nominalna i realna vrijednost</h4>' +
        '<p>U ekonomiji je bitna <strong>vrijednost</strong> robe, a vrijednost nije isto što i cijena. Svaki podatak iskazan u novcu (plaća, potrošnja, dohodak, troškovi) je <strong>nominalni</strong> podatak — u <strong>tekućim</strong> cijenama. Ekonomiste uvijek zanimaju <strong>realne</strong> vrijednosti — u <strong>stalnim</strong> cijenama, kad se „isključi” posljedica rasta ili pada cijena. Uz pretpostavku da se mijenjaju samo cijene, moguće su tri situacije:</p>' +
        '<ol>' +
        '<li><strong>Cijene iste</strong> → realni = nominalni podaci.</li>' +
        '<li><strong>Cijene rasle</strong> (najčešće) → realna vrijednost MANJA od nominalne; nepovoljnije za potrošače jer je kupovna moć smanjena.</li>' +
        '<li><strong>Cijene padale</strong> → realna vrijednost VEĆA od nominalne; potrošači imaju veću kupovnu moć, ali makroekonomski to nije povoljna situacija (deflacija).</li>' +
        '</ol>' +
        '<div class="example-box"><strong>Primjer 1 iz Predavanja 1 (u izvoru bez rješenja):</strong> tri godine zarađujemo 5 000 EUR neto mjesečno.<br>A) Druge godine cijene su za 10 % više nego prve → realno: \\( 5000 \\cdot \\frac{100}{110} = 4545{,}45 \\) EUR u cijenama prve godine — realna primanja pala su oko 9,1 %.<br>B) Treće godine cijene su 5 % niže nego prve → \\( 5000 \\cdot \\frac{100}{95} = 5263{,}16 \\) EUR — realna primanja porasla su oko 5,3 %.<br>C) Za potrošače je povoljnija situacija B (veća kupovna moć), ali makroekonomski je pad cijena nepovoljan (deflacija, opasnost od recesije).</div>' +

        '<h4>Nominalni, realni i potencijalni BDP</h4>' +
        '<ul>' +
        '<li><strong>Nominalni BDP</strong> — u <strong>tekućim</strong> tržišnim cijenama; mijenja se pod utjecajem <strong>obima proizvodnje i tržišnih cijena</strong>. Nepovoljno: ako cijene porastu (inflacija), nominalni BDP raste čak i ako se proizvodnja nije povećala.</li>' +
        '<li><strong>Realni BDP</strong> — u <strong>stalnim</strong> cijenama (bazne godine); mijenja se <strong>isključivo</strong> pod utjecajem obima proizvodnje; pokazatelj stvarnog ekonomskog kretanja i proizvodne snage. Uvijek se izračunava iz nominalnog.</li>' +
        '<li><strong>Potencijalni BDP</strong> — maksimalna količina dobara koju privreda može proizvesti pri stabilnim cijenama (proizvodnja s visokom razinom zaposlenosti).</li>' +
        '</ul>' +
        '<div class="formula-box">\\[ \\text{Nominalni BDP} = \\sum Q_t \\cdot P_t \\qquad \\text{Realni BDP} = \\sum Q_t \\cdot P_0 \\]\\( Q_t \\) = količine tekuće godine, \\( P_t \\) = cijene tekuće godine, \\( P_0 \\) = cijene bazne godine.<br><br><strong>Postupak iz predavanja (preko CPI indeksa):</strong>\\[ rBDP_n = nBDP_n \\cdot \\frac{CPI_{\\text{bazne godine}}}{CPI_{n\\text{-te godine}}} \\qquad \\text{BDP deflator} = \\frac{CPI_{n\\text{-te godine}}}{CPI_{\\text{bazne godine}}} \\]\\[ \\text{Nominalni BDP} = \\text{Realni BDP} \\cdot \\text{deflator} \\qquad \\text{Realni BDP} = \\frac{\\text{Nominalni BDP}}{\\text{deflator}} \\]CPI u baznoj godini je 100. „Cijene su porasle 8 %” → CPI = 108; „smanjile se 3,5 %” → CPI = 96,5.</div>' +
        '<div class="tip-box"><strong>Brzo pravilo za komentar:</strong> cijene rasle → realni BDP „manji” od nominalnog; cijene padale → realni „veći”; cijene iste → jednaki. Rast realnog BDP-a znači rast količine proizvodnje i kupovne moći; rast samo nominalnog uz pad realnog znači da je „rast” posljedica cijena.</div>' +

        '<h4>Stopa rasta / pada BDP-a</h4>' +
        '<div class="formula-box">\\[ \\text{Stopa rasta} = \\frac{Y_t - Y_{t-1}}{Y_{t-1}} \\cdot 100 \\]\\( Y_t \\) = BDP te godine, \\( Y_{t-1} \\) = BDP prethodne (ili početne) godine.</div>' +
        '<p>Stopa rasta je pokazatelj dinamike, a razina BDP-a pokazatelj ekonomske snage. Razdoblja pozitivnog rasta su <strong>ekspanzije</strong>, negativnog <strong>recesije</strong>. SAD je od 1960. prolazio razdoblja ekspanzije prekidana kratkim recesijama; recesija 2008.–2009. bila je najozbiljnija u razdoblju 1960.–2014. <strong>Za upamtiti:</strong> iako je SAD 2001. zabilježio godišnji rast, govori se o recesiji 2001. — ekonomisti gledaju <strong>tromjesečja</strong>, a o recesiji se govori ako gospodarstvo <strong>najmanje dva uzastopna tromjesečja</strong> ostvari negativne stope rasta.</p>' +

        '<h4>BDP jaz: recesijski i inflacijski</h4>' +
        '<p>Zbog poslovnih ciklusa stvarni BDP razlikuje se od potencijalnog. Ta razlika je <strong>BDP jaz</strong> — privreda ne posluje na granici proizvodnih mogućnosti. Cilj svake zemlje je da jaz bude što manji, a ravnotežni BDP što bliži potencijalnom.</p>' +
        '<table><tr><th></th><th>Recesijski jaz</th><th>Inflacijski jaz</th></tr>' +
        '<tr><td>Odnos</td><td>stvarni BDP &lt; potencijalni (Y &lt; Ymax)</td><td>stvarni BDP &gt; potencijalni (Y &gt; Ymax)</td></tr>' +
        '<tr><td>Stanje</td><td>neiskorišteni resursi: nezaposleni, neiskorištena zemlja, stara tehnologija, neefikasne tvornice</td><td>privreda na granici ili iznad maksimalnog korištenja resursa</td></tr>' +
        '<tr><td>Kada</td><td>krize, pandemija, nerazvijenost — prisutan u većini zemalja</td><td>rijetko, prema predavanju kod najrazvijenijih zemalja</td></tr>' +
        '<tr><td>Cilj / mjere</td><td>povećati BDP — <strong>ekspanzivne</strong> mjere</td><td>smanjiti BDP — <strong>restriktivne</strong> mjere</td></tr>' +
        '</table>' +

        '<h3>Riješeni zadaci</h3>' +
        '<div class="example-box"><strong>Zadatak 4 (Predavanje 1):</strong> proizvodnja 2023. = 105, 2024. = 120 mlrd EUR; cijene 2024. porasle 5,5 %.<br>1) Nominalni rast: \\( \\frac{120 - 105}{105} \\cdot 100 = 14{,}29\\% \\)<br>2) Realni BDP 2024. u cijenama 2023.: \\( 120 \\cdot \\frac{100}{105{,}5} = 113{,}74 \\) mlrd EUR<br>3) Realni rast: \\( \\frac{113{,}74 - 105}{105} \\cdot 100 = 8{,}33\\% \\)<br><strong>Ocjena:</strong> proizvodnja je realno porasla 8,33 % — povoljno; dio nominalnog rasta (14,29 %) posljedica je rasta cijena. (Oduzimanje 14,29 − 5,5 = 8,79 % samo je približno — računaj preko deflatora.)</div>' +
        '<div class="example-box"><strong>Zadatak 5 (realni BDP, 2009 = 100, cijena automobila 24 000 USD):</strong> 2008.: 10 · 24 000 = 240 000 USD · 2009.: 12 · 24 000 = 288 000 USD · 2010.: 13 · 24 000 = 312 000 USD.<br>Komentar: realni BDP raste jer raste <em>količina</em> (cijena je fiksirana na razini bazne godine): +20 % 2009., +8,33 % 2010. — rast se usporava.</div>' +
        '<div class="example-box"><strong>Primjer 6:</strong> nBDP1980 = 260, nBDP1990 = 325 mlrd USD; CPI1980 = 100 (bazni), CPI1990 = 130.<br>A) \\( rBDP_{1980} = 260 \\cdot \\frac{100}{100} = 260 \\); \\( rBDP_{1990} = 325 \\cdot \\frac{100}{130} = 250 \\)<br>B) Realni rast: \\( \\frac{250 - 260}{260} \\cdot 100 = -3{,}85\\% \\)<br>C) Nominalni rast: \\( \\frac{325 - 260}{260} \\cdot 100 = 25\\% \\)<br>D) Realni BDP pao je 3,85 % → realna kupovna moć stanovništva u 10 godina se <strong>smanjila</strong>. Nepovoljno — rješava se povećanjem količine proizvodnje, a ne cijena.</div>' +
        '<div class="example-box"><strong>Primjer 7:</strong> nBDP1990 = 450, nBDP2000 = 680 mlrd EUR; cijene +15 % → CPI2000 = 115.<br>A) \\( rBDP_{2000} = 680 \\cdot \\frac{100}{115} = 591{,}3 \\) mlrd EUR<br>B) \\( \\frac{591{,}3 - 450}{450} \\cdot 100 = 31{,}4\\% \\) (nominalno bi bilo 51,1 %)<br>C) Realni BDP porastao je zbog promjene <em>količine</em> proizvodnje → kupovna moć raste; pozitivno.</div>' +
        '<div class="example-box"><strong>Seminar — vježba 1 (zadaci 1–7):</strong><br>1) nBDP2000 = 250, nBDP2015 = 350, cijene +8 %: \\( rBDP_{2015} = 350 \\cdot \\frac{100}{108} = 324{,}07 \\) mlrd EUR; realni BDP 2000. = nominalni = 250 (bazna godina).<br>2) nBDP2010 = 125, nBDP2018 = 185, cijene +4,5 %: \\( rBDP_{2018} = 185 \\cdot \\frac{100}{104{,}5} = 177{,}03 \\); realni 2010. = 125.<br>3) Realni rast 2010.–2018.: \\( \\frac{177{,}03 - 125}{125} \\cdot 100 = 41{,}62\\% \\).<br>4) rBDP2015 = 300, rBDP2018 = 290, cijene 2018. +1,5 %: deflator = 101,5 / 100 = 1,015 → \\( nBDP_{2018} = 290 \\cdot 1{,}015 = 294{,}35 \\) mlrd USD. Nominalni 2015. jednak je realnom (300) jer je to bazna godina; nominalna stopa 2015.–2018. = \\( \\frac{294{,}35 - 300}{300} \\cdot 100 = -1{,}88\\% \\).<br>5) Realna stopa 2015.–2018.: \\( \\frac{290 - 300}{300} \\cdot 100 = -3{,}33\\% \\) — pad.<br>6) nBDP2019 = 470, nBDP2020 = 445, cijene +5 %: \\( rBDP_{2020} = 445 \\cdot \\frac{100}{105} = 423{,}81 \\); realna stopa \\( \\frac{423{,}81 - 470}{470} \\cdot 100 = -9{,}83\\% \\); nominalna −5,32 %.<br>7) nBDP2019 = 350, nBDP2020 = 300, cijene −3,5 % (CPI = 96,5): \\( rBDP_{2020} = 300 \\cdot \\frac{100}{96{,}5} = 310{,}88 \\); realna stopa \\( \\frac{310{,}88 - 350}{350} \\cdot 100 = -11{,}18\\% \\); nominalna −14,29 %. Pad cijena „ublažio” je realni pad.</div>' +
        '<div class="warning-box"><strong>Greška u izvornom seminaru (zad. 6):</strong> ondje piše rBDP2020 = 425,81 i pad 9,40 %. Ispravno je \\( 445 / 1{,}05 = 423{,}81 \\) i pad 9,83 %. U zadatku 4 rečenica „nominalni BDP 2015. isti je kao nominalni 2018.” je omaška — misli se da je u baznoj godini nominalni jednak realnom.</div>' +
        '<div class="example-box"><strong>Lecture 1 (EN), zad. 4 — tri dobra:</strong><br><table><tr><th></th><th>2005. Q × P</th><th>2006. Q × P</th></tr><tr><td>Automobili</td><td>10 × 2000</td><td>12 × 3000</td></tr><tr><td>Računala</td><td>4 × 1000</td><td>6 × 500</td></tr><tr><td>Naranče</td><td>1000 × 1</td><td>1000 × 1</td></tr></table>A) Nominalni BDP: 2005. = 20 000 + 4 000 + 1 000 = <strong>25 000</strong>; 2006. = 36 000 + 3 000 + 1 000 = <strong>40 000</strong> → +60 %.<br>B) Realni u cijenama 2005.: 2005. = 25 000; 2006. = 12·2000 + 6·1000 + 1000 = <strong>31 000</strong> → +24 %.<br>C) Realni u cijenama 2006.: 2005. = 10·3000 + 4·500 + 1000 = <strong>33 000</strong>; 2006. = 40 000 → +21,21 %.<br>D) Stope se razlikuju jer se količine vrednuju različitim <em>relativnim</em> cijenama (automobili su 2006. poskupjeli, računala pojeftinila). Nijedna nije „jedina točna” — zato statistika koristi lančane (verižne) indekse s prosjekom cijena susjednih godina. Deflator 2006. (baza 2005.) = 40 000 / 31 000 · 100 = 129,03.</div>' +
        '<div class="example-box"><strong>Lecture 1 (EN), zad. 5 — Kina i SAD:</strong> SAD 2018. = 20,5 bilijuna USD (rast 2,2 % godišnje), Kina 2017. = 13,5 bilijuna USD (rast 7,9 %). Kina bi ukupni output SAD-a dostigla za oko 7 godina (≈ 2025.), jer se omjer smanjuje za faktor 1,079 / 1,022 ≈ 1,056 godišnje. B) To <strong>ne znači</strong> isti životni standard: Kina ima višestruko više stanovnika, pa je BDP po stanovniku i dalje mnogo niži. C–D) Kina je output po osobi podizala akumulacijom kapitala i preuzimanjem tehnologije (sustizanje); razvijene zemlje poput SAD-a to ne mogu ponoviti jer su već na tehnološkoj granici.</div>' +
        '<div class="warning-box"><strong>Česte greške:</strong> (1) CPI se mora upisati kao indeks (rast 15 % → 115, ne 15 ni 0,15); (2) realni BDP bazne godine = nominalni; (3) kad su cijene pale, dijeliš s brojem manjim od 100, pa je realni <em>veći</em>; (4) za realnu stopu rasta uvrštavaš realne, a ne nominalne vrijednosti; (5) stopa rasta dijeli se s <em>početnom</em> vrijednošću \\( Y_{t-1} \\).</div>'
    }
  },

  "m1PricesLabour": {
    "name": "Cijene, inflacija i nezaposlenost",
    "icon": "fa-percent",
    "color": "#dc2626",
    "flashcards": [
      {
        "question": "Kojim se pokazateljima prati razina cijena u zemlji?",
        "answer": "Indeks potrošačkih cijena (CPI), stopa inflacije, indeks proizvođačkih cijena (PPI) i harmonizirani indeks potrošačkih cijena (HICP).",
        "explanation": "U zadacima kolegija gotovo uvijek koristiš CPI."
      },
      {
        "question": "Što mjeri INDEKS POTROŠAČKIH CIJENA (CPI)?",
        "answer": "Promjenu cijena (trošak) fiksne košarice dobara i usluga koju kupuje prosječno kućanstvo — mjera troška života. U baznom razdoblju CPI = 100.",
        "explanation": "Hrana, stanovanje, gorivo, odjeća, usluge…; prati se od 1917., objavljuje mjesečno."
      },
      {
        "question": "Što je INFLACIJA?",
        "answer": "Trajni porast opće razine cijena dobara i usluga kroz određeno vrijeme — za isti novac kupuje se manje, kupovna moć i životni standard padaju.",
        "explanation": "Rast cijene jednog proizvoda nije inflacija; mora rasti većina cijena."
      },
      {
        "question": "Kako se računa STOPA INFLACIJE?",
        "answer": "Stopa inflacije = (CPIt − CPIt−1) / CPIt−1 · 100 — koliko su cijene porasle u odnosu na prethodnu godinu.",
        "explanation": "CPI 105 → 110: (110 − 105)/105 · 100 = 4,76 %."
      },
      {
        "question": "Vrste inflacije prema visini?",
        "answer": "Umjerena: 2–3 % godišnje (često cilj središnjih banaka) · visoka: dvoznamenkasta · hiperinflacija: ekstremno visoka.",
        "explanation": "Optimalna prema predavanju: niska i stabilna, 1–4 % (oko 2 %)."
      },
      {
        "question": "Što je DEFLACIJA i je li dobra?",
        "answer": "Trajno kontinuirano smanjenje razine cijena (negativna inflacija). Nije dobra: stvara nesigurnost, a monetarna politika ograničeno utječe na proizvodnju.",
        "explanation": "Rijetka pojava — Japan krajem 1990-ih."
      },
      {
        "question": "Zašto ekonomisti brinu oko inflacije?",
        "answer": "Cijene i plaće ne rastu proporcionalno (cijene brže od nadnica), raste nesigurnost, otežano je investiranje, mijenjaju se relativne cijene, a uz neindeksirane poreze plaća se sve više poreza.",
        "explanation": "„Čista” inflacija (sve cijene i plaće istom stopom) ne bi bila problem."
      },
      {
        "question": "Što je RADNA SNAGA?",
        "answer": "Zaposleni (E) + nezaposleni (U): L = E + U. Ne pripadaju joj oni koji se školuju, kućanice, umirovljenici, nesposobni za rad i oni koji ne žele raditi.",
        "explanation": "Nezaposleni = žele raditi uz uobičajenu plaću, ali ne mogu naći posao."
      },
      {
        "question": "Stopa nezaposlenosti i stopa zaposlenosti?",
        "answer": "Stopa nezaposlenosti = U / L. Stopa zaposlenosti (kako je definira predavanje) = E / L.",
        "explanation": "Nezaposlenost raste u recesiji i depresiji, a opada u ekspanziji."
      },
      {
        "question": "Što je EKONOMSKI TROŠAK NEZAPOSLENOSTI?",
        "answer": "Razlika između potencijalnog proizvoda pune zaposlenosti i stvarnog proizvoda — iza svake nezaposlenosti stoji gubitak proizvodnje.",
        "explanation": "Nezaposlenost je signal da gospodarstvo neefikasno koristi resurse."
      },
      {
        "question": "OKUNOV ZAKON?",
        "answer": "Pad nacionalnog proizvoda od 2 % u odnosu na potencijalni povećava nezaposlenost za 1 %. Rast iznad trenda smanjuje, a ispod trenda povećava nezaposlenost.",
        "explanation": "Arthur Melvin Okun (1928–1980)."
      },
      {
        "question": "PHILLIPSOVA KRIVULJA?",
        "answer": "Inverzan odnos nezaposlenosti i inflacije: niža nezaposlenost → brži rast plaća i cijena (viša inflacija); viša nezaposlenost → niža inflacija.",
        "explanation": "A. W. Phillips, 1958. Zemlja bira kombinaciju nezaposlenosti i inflacije."
      }
    ],
    "quiz": [
      {
        "question": "Što mjeri indeks potrošačkih cijena (CPI)?",
        "options": ["Promjenu cijena košarice dobara i usluga prosječnog kućanstva", "Promjenu cijena koje proizvođači primaju za svoje proizvode", "Promjenu cijena dionica i obveznica na burzi", "Promjenu deviznog tečaja domaće valute prema euru"],
        "correct": 0
      },
      {
        "question": "CPI je 2015. bio 100, a 2017. 95,5. Što je točno?",
        "options": ["Cijene su se smanjile 4,5 % — deflacija", "Cijene su porasle 95,5 % — inflacija", "Cijene su porasle 4,5 % — inflacija", "Cijene su se smanjile 95,5 % — deflacija"],
        "correct": 0
      },
      {
        "question": "CPI 2024. = 105, CPI 2025. = 110. Stopa inflacije 2025. je:",
        "options": ["4,76 %", "5 %", "4,55 %", "10 %"],
        "correct": 0
      },
      {
        "question": "CPI Poljske (2019 = 100) bio je 2022. 124,6, a 2023. 135,5. Stopa inflacije 2023. je:",
        "options": ["8,75 %", "10,9 %", "35,5 %", "8,04 %"],
        "correct": 0
      },
      {
        "question": "Što je inflacija?",
        "options": ["Trajni porast opće razine cijena dobara i usluga", "Jednokratni porast cijene jednog važnog proizvoda", "Trajni pad opće razine cijena dobara i usluga", "Porast nominalnih plaća brži od rasta cijena"],
        "correct": 0
      },
      {
        "question": "Koja je optimalna stopa inflacije prema predavanju?",
        "options": ["Niska i stabilna, 1–4 % (oko 2 %)", "Točno 0 % — cijene se ne smiju mijenjati", "Dvoznamenkasta, jer potiče rast BDP-a", "Negativna, jer povećava kupovnu moć stanovništva"],
        "correct": 0
      },
      {
        "question": "Je li deflacija (negativna inflacija) dobra za gospodarstvo?",
        "options": ["Nije — izaziva nesigurnost, a monetarna politika tada ograničeno djeluje", "Jest — uvijek povećava BDP jer potrošači imaju veću kupovnu moć", "Jest — jer je svaka inflacija loša pa je pad cijena uvijek poželjan", "Nema nikakav utjecaj na proizvodnju, zaposlenost ni očekivanja"],
        "correct": 0
      },
      {
        "question": "Tko ČINI radnu snagu?",
        "options": ["Zaposleni i nezaposleni", "Zaposleni i umirovljenici", "Cijelo stanovništvo", "Nezaposleni i studenti"],
        "correct": 0
      },
      {
        "question": "Tko NE pripada radnoj snazi?",
        "options": ["Studenti, umirovljenici i kućanice", "Nezaposleni koji aktivno traže posao", "Zaposleni u javnom sektoru", "Samozaposleni"],
        "correct": 0
      },
      {
        "question": "U zemlji je 1 850 000 zaposlenih i 150 000 nezaposlenih. Stopa nezaposlenosti je:",
        "options": ["7,5 %", "8,11 %", "92,5 %", "15 %"],
        "correct": 0
      },
      {
        "question": "Prema Okunovom zakonu, pad nacionalnog proizvoda od 2 % u odnosu na potencijalni:",
        "options": ["Povećava nezaposlenost za 1 %", "Povećava nezaposlenost za 2 %", "Smanjuje nezaposlenost za 1 %", "Povećava inflaciju za 1 %"],
        "correct": 0
      },
      {
        "question": "Proizvodnja je 4 % ispod potencijalne. Prema Okunovom pravilu iz predavanja nezaposlenost je viša za približno:",
        "options": ["2 postotna boda", "4 postotna boda", "8 postotnih bodova", "1 postotni bod"],
        "correct": 0
      },
      {
        "question": "Što pokazuje Phillipsova krivulja?",
        "options": ["Inverzan odnos nezaposlenosti i stope inflacije", "Pozitivan odnos stope rasta BDP-a i nezaposlenosti", "Odnos kamatnjaka i investicija poduzeća", "Odnos neto izvoza i deviznog tečaja"],
        "correct": 0
      },
      {
        "question": "CPI Japana trenutačno je 108, a SAD-a 104. Što možemo zaključiti?",
        "options": ["Ništa o inflaciji — razina indeksa nije stopa promjene", "Inflacija je sigurno viša u Japanu jer je indeks veći", "Inflacija je sigurno viša u SAD-u jer je indeks manji", "Obje zemlje imaju deflaciju jer su indeksi iznad 100"],
        "correct": 0
      },
      {
        "question": "Kako se kreće stopa nezaposlenosti kroz poslovni ciklus?",
        "options": ["Raste u recesiji i depresiji, opada u ekspanziji", "Opada u recesiji i depresiji, raste u ekspanziji", "Ne mijenja se tijekom poslovnog ciklusa", "Pada na nulu u ekspanziji, raste samo u depresiji"],
        "correct": 0
      },
      {
        "question": "Ekonomski trošak nezaposlenosti izračunava se kao:",
        "options": ["Razlika potencijalnog proizvoda pune zaposlenosti i stvarnog proizvoda", "Broj nezaposlenih podijeljen s ukupnom radnom snagom zemlje", "Ukupan iznos naknada koje država isplaćuje nezaposlenima", "Razlika između stope nezaposlenosti i stope inflacije"],
        "correct": 0
      },
      {
        "question": "Zašto inflacija nije „bezopasna” ni kada plaće također rastu?",
        "options": ["Jer cijene obično rastu brže od nadnica, a raste i nesigurnost", "Jer inflacija uvijek povećava kupovnu moć svih kućanstava", "Jer inflacija smanjuje nominalni dohodak i nominalne plaće", "Jer inflacija ukida kamatne stope i time zaustavlja štednju"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Radna snaga jednaka je zbroju zaposlenih i _______.",
        "answer": "nezaposlenih",
        "hint": "L = E + U."
      },
      {
        "sentence": "Stopa nezaposlenosti je omjer broja nezaposlenih i _______ snage.",
        "answer": "radne",
        "hint": "U / L."
      },
      {
        "sentence": "Prema Okunovom zakonu pad nacionalnog proizvoda od _______ % u odnosu na potencijalni povećava nezaposlenost za 1 %.",
        "answer": "2",
        "hint": "Upiši brojku."
      },
      {
        "sentence": "Prema Phillipsovoj krivulji, što je stopa nezaposlenosti niža, to je stopa inflacije _______.",
        "answer": "viša",
        "hint": "Jedna riječ, komparativ."
      },
      {
        "sentence": "Kratica CPI označava indeks _______ cijena.",
        "answer": "potrošačkih",
        "hint": "Consumer Price Index."
      },
      {
        "sentence": "Trajno kontinuirano smanjenje razine cijena naziva se _______.",
        "answer": "deflacija",
        "hint": "Negativna stopa inflacije."
      }
    ],
    "learn": {
      "title": "Cijene, inflacija i nezaposlenost",
      "content":
        '<h3>3. makroekonomski cilj: stabilnost cijena</h3>' +
        '<p>Cijene se u makroekonomiji iskazuju pomoću <strong>indeksa</strong>. Najčešći pokazatelji razine cijena: <strong>indeks potrošačkih cijena (CPI)</strong>, <strong>stopa inflacije</strong>, <strong>indeks proizvođačkih cijena (PPI)</strong> i <strong>harmonizirani indeks potrošačkih cijena (HICP)</strong>.</p>' +
        '<ul>' +
        '<li><strong>CPI</strong> (<em>Consumer Price Index</em>) mjeri promjenu cijena <strong>fiksne košarice</strong> dobara i usluga koju kupuje tipični potrošač — hrana, stanovanje, gorivo, odjeća, usluge. Koristi se za mjerenje prosječne cijene potrošnje ili <strong>troška života</strong>, prati se od 1917. i objavljuje mjesečno. U baznom razdoblju CPI = 100, a kretanje se analizira u odnosu na 100.</li>' +
        '<li>Čitanje indeksa: CPI 102,4 → razina cijena 2,4 % viša nego u baznom (usporednom) razdoblju; CPI 97,8 → 2,2 % niža.</li>' +
        '</ul>' +
        '<div class="warning-box"><strong>Oprez sa zadatkom iz predavanja (HR, Statistički ljetopis):</strong> u slajdu uz podatke 102,4 · 97,8 · 99,3 · 92,7 ocjene „pozitivan/negativan trend” nisu međusobno dosljedne (i pad cijena je u jednom retku nazvan pozitivnim, a u drugom negativnim). Za kolokvij je važno <em>čitanje</em>: indeks − 100 = postotak promjene prema usporednom razdoblju. Umjeren rast cijena ocjenjuje se prihvatljivim, a kontinuirani pad cijena nosi opasnost od deflacije i recesije.</div>' +

        '<h4>Inflacija i deflacija</h4>' +
        '<p><strong>Inflacija</strong> je trajni porast opće razine cijena dobara i usluga u gospodarstvu kroz određeno vrijeme: za isti iznos novca može se kupiti manje → smanjuje se kupovna moć novca i životni standard. (Ako je proizvod lani koštao 10 €, a sada 12 €, poskupio je; ako se to događa kod većine proizvoda — inflacija.) <strong>Stopa inflacije</strong> je stopa po kojoj cijene rastu, tj. koliko su cijene porasle u odnosu na prethodnu godinu. <strong>Deflacija</strong> je trajno kontinuirano smanjenje razine cijena — negativna stopa inflacije (rijetka; Japan krajem 1990-ih).</p>' +
        '<div class="formula-box">\\[ \\text{Stopa inflacije} = \\frac{CPI_t - CPI_{t-1}}{CPI_{t-1}} \\cdot 100 \\]</div>' +
        '<div class="example-box"><strong>Primjer iz predavanja:</strong> CPI 2024 = 105, CPI 2025 = 110 → \\( \\frac{110 - 105}{105} \\cdot 100 = 4{,}76\\% \\) — cijene su porasle 4,76 % u odnosu na prethodnu godinu.<br><strong>Vježba (Poljska):</strong> CPI 2022 = 124,6, CPI 2023 = 135,5 → \\( \\frac{135{,}5 - 124{,}6}{124{,}6} \\cdot 100 = 8{,}75\\% \\) (izvor: 8,7 %).<br><strong>Zamka:</strong> razlika indeksa 135,5 − 124,6 = 10,9 <em>nije</em> stopa inflacije — to su indeksni bodovi prema 2019., a stopa se računa prema prethodnoj godini.</div>' +
        '<table><tr><th>Vrsta inflacije</th><th>Visina</th></tr>' +
        '<tr><td>Umjerena</td><td>2–3 % godišnje (često cilj središnjih banaka)</td></tr>' +
        '<tr><td>Visoka</td><td>dvoznamenkasta stopa</td></tr>' +
        '<tr><td>Hiperinflacija</td><td>ekstremno visoka inflacija</td></tr>' +
        '</table>' +
        '<ul>' +
        '<li><strong>Optimalna stopa inflacije:</strong> niska i stabilna, 1–4 %; cilj oko 2 % godišnje (seminar: „optimalna 1–4 %; 2 % godišnje”).</li>' +
        '<li><strong>Priprema za 1. kolokvij</strong> formulira to ovako: porast cijena od 3–5 % godišnje može se ocijeniti pozitivnim; iznad 5 % prijeti opasnost inflacije; kontinuirani pad cijena nosi opasnost deflacije i recesije.</li>' +
        '<li><strong>Zašto ekonomisti brinu oko inflacije?</strong> Kad bi sve cijene i plaće rasle istom stopom („čista inflacija”), to ne bi bio problem. U stvarnosti odnosi nisu proporcionalni — cijene dobara rastu brže od nadnica; raste nesigurnost, otežavaju se uvjeti investiranja, mijenjaju se relativne cijene; ako porezi ne prate inflaciju, kako raste nominalni dohodak plaća se sve više poreza iako realni dohodak ostaje isti.</li>' +
        '<li><strong>Je li deflacija dobra?</strong> Nije — i takva nestabilnost dovodi do nesigurnosti na tržištu, a monetarna politika tada ograničeno može utjecati na proizvodnju.</li>' +
        '</ul>' +

        '<h3>2. makroekonomski cilj: zaposlenost</h3>' +
        '<p>Cilj je što viša stopa zaposlenosti, odgovarajuća struktura zaposlenosti i što niža stopa nezaposlenosti. <strong>Nezaposlenost</strong> znači postojanje radnika koji žele raditi uz uobičajenu plaću za svoje kvalifikacije, ali ne mogu naći posao.</p>' +
        '<div class="formula-box">\\[ L = E + U \\qquad \\text{stopa nezaposlenosti} = \\frac{U}{L} \\qquad \\text{stopa zaposlenosti} = \\frac{E}{L} \\]L = radna snaga (statistički evidentirani zaposleni + nezaposleni), E = zaposleni, U = nezaposleni.</div>' +
        '<p>U radnu snagu <strong>ne pripadaju</strong>: oni koji se školuju, kućanice, umirovljenici, nesposobni za rad i oni koji ne žele raditi. Stopa nezaposlenosti kreće se s poslovnim ciklusom: <strong>raste</strong> u recesiji i depresiji, <strong>opada</strong> u ekspanziji. U SAD-u je od 1960. fluktuirala između 3 i 10 %, a nakon krize 2008. narasla je na gotovo 10 % (2010.), najviše od 1980-ih.</p>' +
        '<div class="example-box"><strong>Primjer za vježbu:</strong> 1 850 000 zaposlenih i 150 000 nezaposlenih → L = 2 000 000; stopa nezaposlenosti \\( \\frac{150\\,000}{2\\,000\\,000} \\cdot 100 = 7{,}5\\% \\). Česta greška: dijeliti nezaposlene sa zaposlenima (\\( 150 / 1850 = 8{,}11\\% \\)).</div>' +
        '<ul>' +
        '<li><strong>Ekonomski smisao:</strong> iza svake nezaposlenosti stoji <strong>gubitak</strong> — gospodarstvo proizvodi manje od mogućeg; što je nezaposlenost veća, proizvodnja se više udaljava od potencijalne. <strong>Ekonomski trošak nezaposlenosti</strong> = potencijalni proizvod pune zaposlenosti − stvarni proizvod.</li>' +
        '<li><strong>Zašto ekonomisti brinu:</strong> izravni učinci na blagostanje nezaposlenih (u SAD-u su ljudi kraće nezaposleni i brže nalaze posao, u Europi ostaju nezaposleni dulje); nezaposlenost je <strong>signal</strong> da gospodarstvo neke resurse ne koristi efikasno. Ali i <em>preniska</em> nezaposlenost može biti opasna — nastaje nedostatak radne snage.</li>' +
        '</ul>' +

        '<h3>Zakonitosti: BDP, nezaposlenost i inflacija</h3>' +
        '<ul>' +
        '<li><strong>Pravilo 1 — Okunov zakon</strong> (prof. Arthur Melvin Okun, 1928.–1980.): promjene proizvodnje i zaposlenosti. <strong>Pad nacionalnog proizvoda od 2 % u odnosu na potencijalni povećava nezaposlenost za 1 %.</strong> Rast proizvodnje <em>viši od trenda</em> povezan je sa <strong>smanjenjem</strong> nezaposlenosti, a rast <em>niži od trenda</em> s <strong>povećanjem</strong> nezaposlenosti.</li>' +
        '<li><strong>Pravilo 2 — Phillipsova krivulja</strong> (prof. A. W. Phillips, 1958.): <strong>inverzan odnos</strong> nezaposlenosti i stope inflacije. Što je nezaposlenost niža, to je veća stopa rasta plaća i cijena, tj. viša inflacija; visoka nezaposlenost vodi smanjenju inflacije. Zemlja mora odlučiti želi li veću nezaposlenost uz nižu inflaciju ili nižu nezaposlenost uz višu inflaciju.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Okun u brojkama:</strong> proizvodnja je 4 % ispod potencijalne → prema pravilu 2 : 1 nezaposlenost je viša za \\( 4 / 2 = 2 \\) postotna boda. Ako je proizvodnja 1 % ispod potencijalne → +0,5 p. b.</div>' +
        '<div class="tip-box"><strong>Dopuna iz Blancharda (EN primjeri):</strong> grafikon u predavanju za SAD 1960.–2014. prikazuje <em>promjenu</em> stope inflacije prema stopi nezaposlenosti — u modernom obliku Phillipsova krivulja povezuje niska nezaposlenost s <em>rastom</em> inflacije. Tvrdnja „Ako je CPI Japana 108, a SAD-a 104, inflacija je viša u Japanu” je <strong>netočna/neodređena</strong>: razina indeksa ne govori o stopi promjene, a bazne godine mogu biti različite. „Okunov zakon pokazuje da uz rast outputa niži od normalnog nezaposlenost raste” — <strong>točno</strong>. „Phillipsova krivulja je odnos između RAZINE inflacije i RAZINE nezaposlenosti” — <strong>netočno</strong>: ne povezuje razine cijena ni broj nezaposlenih, nego <em>stopu</em> inflacije (u Blanchardovu modernom obliku njezinu promjenu) sa <em>stopom</em> nezaposlenosti.</div>' +
        '<div class="warning-box"><strong>Česte greške:</strong> (1) inflacija je <em>stopa promjene</em>, a CPI <em>razina</em>; (2) stopa inflacije dijeli se s CPI <em>prethodne</em> godine; (3) umirovljenici i studenti nisu nezaposleni — nisu u radnoj snazi; (4) Okun: 2 % proizvoda ↔ 1 % nezaposlenosti, ne obrnuto.</div>'
    }
  },

  "m1DataAnalysis": {
    "name": "Rad s podacima: indeksi, stope i usporedba zemalja",
    "icon": "fa-table",
    "color": "#0891b2",
    "flashcards": [
      {
        "question": "BAZNI i VERIŽNI indeks?",
        "answer": "Bazni: Yt / Yb · 100 — usporedba sa stalnom (baznom) godinom. Verižni: Yt / Yt−1 · 100 — usporedba s prethodnom godinom.",
        "explanation": "Stopa promjene = indeks − 100 (verižni 106,08 → +6,08 %)."
      },
      {
        "question": "Kako ispravno pročitati „58,343 M €” u tablici?",
        "answer": "58 343 milijuna EUR = 58 343 000 000 EUR (≈ 58,3 mlrd). U engleskom zapisu zarez odvaja tisuće, a točka decimale.",
        "explanation": "Prvi zadatak vježbe uz Predavanje 1: „ispravno pročitajte”."
      },
      {
        "question": "Zašto se CPI Hrvatske, Njemačke i Poljske smiju izravno uspoređivati?",
        "answer": "Jer imaju ISTU baznu godinu (2019 = 100) — indeks − 100 daje rast cijena od iste početne točke.",
        "explanation": "Indeksi s različitim bazama ne smiju se uspoređivati „na oko”."
      },
      {
        "question": "Kako se računa UDIO komponente u BDP-u?",
        "answer": "Udio = dio / cjelina · 100, npr. C/BDP, I/BDP, G/BDP, E/BDP, U/BDP, (E − U)/BDP u %.",
        "explanation": "Tako se prati struktura BDP-a i uspoređuju zemlje."
      },
      {
        "question": "Što je potrebno za izračun realnog BDP-a po stanovniku?",
        "answer": "Nominalni BDP i CPI s istom baznom godinom (→ realni BDP), te broj stanovnika (realni BDP / broj stanovnika).",
        "explanation": "Bez tih ulaznih podataka izračun nije moguć."
      },
      {
        "question": "Prosječna godišnja stopa ili ukupna promjena?",
        "answer": "(Y_kraj − Y_početak)/Y_početak daje UKUPNU promjenu razdoblja. Prosječna godišnja stopa je manja; točno je geometrijska sredina verižnih indeksa.",
        "explanation": "2020.–2024.: ukupno +31,68 %, prosječno ≈ 7,12 % godišnje."
      },
      {
        "question": "Prosječni broj stanovnika HR, DE i PL 2019.–2024.?",
        "answer": "Hrvatska ≈ 3,89 mil., Njemačka ≈ 83,9 mil., Poljska ≈ 37,0 mil. (aritmetička sredina šest godina).",
        "explanation": "HR i PL gube stanovništvo, DE raste — nepovoljan trend za HR i PL."
      }
    ],
    "quiz": [
      {
        "question": "U tablici nominalnog BDP-a (u milijunima EUR) za Hrvatsku 2021. piše „58,343 M €”. To znači:",
        "options": ["58 343 milijuna EUR", "58,343 milijuna EUR", "58 343 tisuća EUR", "58,343 bilijuna EUR"],
        "correct": 0
      },
      {
        "question": "BDP Njemačke 2024. = 4 328 970, Poljske 848 000 mil. EUR. Koliko je puta njemački BDP veći?",
        "options": ["5,10 puta", "50,39 puta", "0,20 puta", "9,87 puta"],
        "correct": 0
      },
      {
        "question": "Omjer BDP-a Njemačke i Hrvatske pao je sa 68,0 (2020.) na 50,4 (2024.). Što to znači?",
        "options": ["Položaj Hrvatske se poboljšava", "Položaj Hrvatske se pogoršava", "Njemački BDP se smanjio na polovicu", "Hrvatski BDP se u tom razdoblju smanjio"],
        "correct": 0
      },
      {
        "question": "CPI Hrvatske 2022. je 113,7 (2019 = 100). To znači:",
        "options": ["Cijene su 2022. bile 13,7 % više nego 2019.", "Cijene su 2022. bile 13,7 % više nego 2021.", "Cijene su porasle 113,7 %", "Inflacija 2022. iznosila je 1,137 %"],
        "correct": 0
      },
      {
        "question": "CPI Hrvatske (2019 = 100): 2021. = 102,7, 2022. = 113,7. Stopa inflacije 2022. je:",
        "options": ["10,71 %", "11,00 %", "13,70 %", "9,67 %"],
        "correct": 0
      },
      {
        "question": "Nominalni BDP Hrvatske 2021. = 58 343 mil. EUR, CPI 2021. = 102,7 (2019 = 100). Realni BDP 2021. u cijenama 2019. je:",
        "options": ["56 809,15 mil. EUR", "59 918,26 mil. EUR", "58 343 mil. EUR", "55 643,00 mil. EUR"],
        "correct": 0
      },
      {
        "question": "Zašto se u vježbi smije reći da je rast cijena 2019.–2022. bio najveći u Poljskoj (124,6 prema 113,7 i 111,9)?",
        "options": ["Jer sva tri indeksa imaju istu baznu godinu", "Jer Poljska ima najviše stanovnika od tri zemlje", "Jer je poljski BDP najveći od tri zemlje", "Jer se indeksi cijena uvijek smiju uspoređivati"],
        "correct": 0
      },
      {
        "question": "Verižni indeks BDP-a za 2024. iznosi 106,08. To znači:",
        "options": ["BDP je porastao 6,08 % u odnosu na 2023.", "BDP je porastao 106,08 %", "BDP je porastao 6,08 % u odnosu na baznu godinu", "BDP je pao 6,08 %"],
        "correct": 0
      },
      {
        "question": "BDP zemlje X porastao je s 54 300 (2020.) na 71 500 mil. EUR (2024.). Točno je:",
        "options": ["Ukupna promjena +31,68 %; prosječna godišnja stopa ≈ 7,12 %", "Ukupna promjena +31,68 %; prosječna godišnja stopa 31,68 %", "Ukupna promjena +131,68 %; prosječna godišnja stopa ≈ 7,12 %", "Ukupna promjena +31,68 %; prosječna godišnja stopa 7,92 %"],
        "correct": 0
      },
      {
        "question": "CPI zemlje X (2020 = 100) za 2021. iznosi 102. Točno je:",
        "options": ["Cijene su 2 % više nego 2020.", "Cijene su 0,2 % više nego 2020.", "Cijene su 102 % više nego 2020.", "Cijene su 2 % niže nego 2020."],
        "correct": 0
      },
      {
        "question": "Realni BDP Hrvatske 2024. = 67 165,75 mil. EUR, stanovnika 3,866 mil. Realni BDP po stanovniku je približno:",
        "options": ["17 373 EUR", "17,37 EUR", "259 684 EUR", "22 220 EUR"],
        "correct": 0
      },
      {
        "question": "Osobna potrošnja 200 605, BDP 339 696 mil. kn. Udio osobne potrošnje u BDP-u je:",
        "options": ["59,05 %", "169,34 %", "40,95 %", "5,91 %"],
        "correct": 0
      },
      {
        "question": "Broj stanovnika Hrvatske 2019.–2024.: 3,949 · 3,914 · 3,879 · 3,856 · 3,86 · 3,866 mil. Prosječan broj stanovnika je:",
        "options": ["≈ 3,887 mil.", "≈ 3,8 mil.", "≈ 3,949 mil.", "≈ 23,3 mil."],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Indeks koji uspoređuje s prethodnim razdobljem zove se _______ indeks, a onaj koji uspoređuje sa stalnom osnovom _______ indeks.",
        "answer": "verižni",
        "answers": ["verižni", "bazni"],
        "hint": "Dvije praznine."
      },
      {
        "sentence": "Stopa promjene jednaka je indeksu umanjenom za _______.",
        "answer": "100",
        "hint": "Upiši brojku."
      },
      {
        "sentence": "Udio komponente u BDP-u = dio / cjelina · _______.",
        "answer": "100",
        "hint": "Rezultat u postocima."
      },
      {
        "sentence": "Realni BDP po stanovniku dobije se dijeljenjem realnog BDP-a s brojem _______.",
        "answer": "stanovnika",
        "hint": "BDP per capita."
      },
      {
        "sentence": "Ako je verižni indeks BDP-a 95, BDP je u odnosu na prethodnu godinu pao za _______ %.",
        "answer": "5",
        "hint": "95 − 100."
      }
    ],
    "learn": {
      "title": "Rad s podacima: indeksi, stope i usporedba zemalja",
      "content":
        '<h3>Zašto ovo treba?</h3>' +
        '<p>Seminarski sat uz Predavanje 1 posvećen je <strong>makroekonomskim istraživanjima</strong>: sekundarni podaci (Eurostat, DZS, MMF), obrada u Excelu, <strong>indeksi, stope promjena i trendovi</strong> te komentiranje. Isto traže seminarski rad („Kretanje ekonomskih indikatora za zemlju x 2019.–2024.”), aktivnosti i esej. Datoteke „Priprema za esej” i „esej” izričito kažu: <em>PONOVITI uvodno predavanje — bazni i verižni indeksi, čitanje i komentiranje postotaka, stope rasta/pada</em>.</p>' +
        '<div class="formula-box">Bazni indeks: \\( I_t = \\frac{Y_t}{Y_b} \\cdot 100 \\) · verižni indeks: \\( V_t = \\frac{Y_t}{Y_{t-1}} \\cdot 100 \\) · stopa promjene: \\( s_t = V_t - 100 \\)<br>Udio: \\( \\frac{\\text{dio}}{\\text{cjelina}} \\cdot 100 \\) · prosjek: \\( \\bar{Y} = \\frac{\\sum Y}{N} \\) · prosječna godišnja stopa: \\( \\left( \\sqrt[n]{\\frac{Y_{\\text{kraj}}}{Y_{\\text{početak}}}} - 1 \\right) \\cdot 100 \\)</div>' +

        '<h4>Vježba uz Predavanje 1 — Hrvatska, Njemačka, Poljska (2019.–2024.)</h4>' +
        '<table><tr><th>Godina</th><th>BDP HR</th><th>BDP DE</th><th>BDP PL</th><th>DE/HR</th><th>PL/HR</th></tr>' +
        '<tr><td>2019</td><td>54 906</td><td>3 537 280</td><td>538 424</td><td>64,42</td><td>9,81</td></tr>' +
        '<tr><td>2020</td><td>50 744</td><td>3 450 720</td><td>530 000</td><td>68,00</td><td>10,44</td></tr>' +
        '<tr><td>2021</td><td>58 343</td><td>3 682 340</td><td>580 000</td><td>63,12</td><td>9,94</td></tr>' +
        '<tr><td>2022</td><td>67 615</td><td>3 989 390</td><td>660 000</td><td>59,00</td><td>9,76</td></tr>' +
        '<tr><td>2023</td><td>78 060</td><td>4 219 310</td><td>750 000</td><td>54,05</td><td>9,61</td></tr>' +
        '<tr><td>2024</td><td>85 905</td><td>4 328 970</td><td>848 000</td><td>50,39</td><td>9,87</td></tr>' +
        '</table>' +
        '<p>Nominalni BDP u milijunima EUR. <strong>Zad. 1 — ispravno čitanje:</strong> „58,343 M €” = <strong>58 343 milijuna EUR</strong> = 58 343 000 000 EUR (izvorni odgovor piše „58 353” — omaška). Engleski zapis: zarez odvaja tisuće.</p>' +
        '<ul>' +
        '<li><strong>Zad. 2:</strong> 2024. DE/PL = 4 328 970 / 848 000 = <strong>5,10</strong> → njemačka proizvodnja 5,1 puta veća od poljske; DE/HR = 4 328 970 / 85 905 = <strong>50,39</strong> puta.</li>' +
        '<li><strong>Zad. 3–5:</strong> omjer DE/HR pada sa 64,42 (68,00 u 2020.) na 50,39 → položaj Hrvatske u odnosu na Njemačku se <strong>poboljšava</strong> (HR BDP raste brže). Omjer PL/HR kreće se oko 9,6–10,4 → odnos s Poljskom <strong>relativno uravnotežen</strong>.</li>' +
        '</ul>' +
        '<table><tr><th>Godina</th><th>CPI HR</th><th>CPI DE</th><th>CPI PL</th><th>Inflacija HR</th><th>Inflacija DE</th><th>Inflacija PL</th></tr>' +
        '<tr><td>2019</td><td>100</td><td>100</td><td>100</td><td colspan="3">prva godina se ne računa</td></tr>' +
        '<tr><td>2020</td><td>100,1</td><td>100,7</td><td>103,8</td><td>0,10 %</td><td>0,70 %</td><td>3,80 %</td></tr>' +
        '<tr><td>2021</td><td>102,7</td><td>103,8</td><td>109,0</td><td>2,60 %</td><td>3,08 %</td><td>5,01 %</td></tr>' +
        '<tr><td>2022</td><td>113,7</td><td>111,9</td><td>124,6</td><td>10,71 %</td><td>7,80 %</td><td>14,31 %</td></tr>' +
        '<tr><td>2023</td><td>123,0</td><td>119,1</td><td>135,5</td><td>8,18 %</td><td>6,43 %</td><td>8,75 %</td></tr>' +
        '<tr><td>2024</td><td>127,9</td><td>121,9</td><td>140,6</td><td>3,98 %</td><td>2,35 %</td><td>3,76 %</td></tr>' +
        '</table>' +
        '<ul>' +
        '<li><strong>Zad. 1:</strong> CPI HR 2022. = 113,7 → cijene su 2022. bile <strong>13,7 % više nego 2019.</strong> (113,7 − 100).</li>' +
        '<li><strong>Zad. 2:</strong> rast od 13,7 % u 3 godine → izvor računa prosjek 13,7 / 3 ≈ 4,6 % godišnje (točnije, geometrijski ≈ 4,37 %) — umjereno visoko i relativno nepovoljno; objašnjenje: inflacija nakon covid-krize.</li>' +
        '<li><strong>Zad. 3:</strong> 2022. prema 2019.: HR +13,7 %, DE +11,9 %, PL +24,6 % → najveća inflacija i najnepovoljnija situacija u Poljskoj. Uspoređivati smijemo jer tablica ima <strong>istu baznu godinu</strong>. Zaključak: poljski nominalni BDP najviše je rastao pod utjecajem cijena.</li>' +
        '<li><strong>Zad. 4–5:</strong> stope inflacije računaju se prema <strong>prethodnoj</strong> godini: npr. PL 2023. \\( \\frac{135{,}5 - 124{,}6}{124{,}6} \\cdot 100 = 8{,}75\\% \\) (sve godine u tablici gore).</li>' +
        '</ul>' +
        '<h4>Realni BDP i realni BDP po stanovniku (2019 = 100)</h4>' +
        '<p>Ulazni podaci: nominalni BDP (tablica 1) i CPI s bazom 2019 (tablica 2) → \\( rBDP_t = nBDP_t \\cdot \\frac{100}{CPI_t} \\); zatim broj stanovnika (tablica 3) → realni BDP po stanovniku.</p>' +
        '<table><tr><th>Godina</th><th>rBDP HR</th><th>rBDP DE</th><th>rBDP PL</th><th>Stan. HR</th><th>Stan. DE</th><th>Stan. PL</th><th>rBDP pc HR</th><th>rBDP pc DE</th><th>rBDP pc PL</th></tr>' +
        '<tr><td>2019</td><td>54 906,00</td><td>3 537 280,00</td><td>538 424,00</td><td>3,949</td><td>83,0</td><td>37,96</td><td>13 903,77</td><td>42 617,83</td><td>14 183,98</td></tr>' +
        '<tr><td>2020</td><td>50 693,31</td><td>3 426 732,87</td><td>510 597,30</td><td>3,914</td><td>83,5</td><td>37,07</td><td>12 951,79</td><td>41 038,72</td><td>13 773,87</td></tr>' +
        '<tr><td>2021</td><td>56 809,15</td><td>3 547 533,72</td><td>532 110,09</td><td>3,879</td><td>83,7</td><td>36,89</td><td>14 645,31</td><td>42 383,92</td><td>14 424,24</td></tr>' +
        '<tr><td>2022</td><td>59 467,90</td><td>3 565 138,52</td><td>529 695,02</td><td>3,856</td><td>84,0</td><td>36,75</td><td>15 422,17</td><td>42 442,13</td><td>14 413,47</td></tr>' +
        '<tr><td>2023</td><td>63 463,41</td><td>3 542 661,63</td><td>553 505,54</td><td>3,860</td><td>84,4</td><td>36,62</td><td>16 441,30</td><td>41 974,66</td><td>15 114,84</td></tr>' +
        '<tr><td>2024</td><td>67 165,75</td><td>3 551 246,92</td><td>603 129,45</td><td>3,866</td><td>84,7</td><td>36,50</td><td>17 373,45</td><td>41 927,35</td><td>16 524,09</td></tr>' +
        '</table>' +
        '<p>Realni BDP u mil. EUR, stanovnici u mil., BDP pc u EUR (mil. EUR / mil. stanovnika = EUR po stanovniku). Izvor je dovršio samo prve retke; ostatak je preračunat. <strong>Komentar:</strong> realni BDP pc Hrvatske porastao je s 13 904 na 17 373 EUR (+25 %) i 2024. prestigao Poljsku; Njemačka stagnira oko 42 000 EUR. Pad 2020. vidljiv je u sve tri zemlje (covid).</p>' +
        '<ul>' +
        '<li><strong>Broj stanovnika:</strong> prosjek 2019.–2024. — HR ≈ <strong>3,887 mil.</strong>, DE ≈ 83,88 mil., PL ≈ <strong>36,97 mil.</strong> (izvorni odgovor zaokružuje HR na „oko 3,8” i PL na „oko 36,6” — prenisko). Trendovi: nepovoljni u Hrvatskoj i Poljskoj (pad stanovništva), u Njemačkoj broj stanovnika raste.</li>' +
        '</ul>' +

        '<h4>Priprema za esej — zemlja X 2020.–2024. (mil. EUR, CPI 2020 = 100)</h4>' +
        '<table><tr><th>Godina</th><th>BDP</th><th>Stan. (mil.)</th><th>CPI</th><th>BDP pc (EUR)</th><th>Verižni indeks</th></tr>' +
        '<tr><td>2020</td><td>54 300</td><td>4,03</td><td>100</td><td>13 474</td><td>—</td></tr>' +
        '<tr><td>2021</td><td>59 200</td><td>4,03</td><td>102</td><td>14 690</td><td>109,02</td></tr>' +
        '<tr><td>2022</td><td>63 100</td><td>4,01</td><td>104</td><td>15 736</td><td>106,59</td></tr>' +
        '<tr><td>2023</td><td>67 400</td><td>4,00</td><td>105</td><td>16 850</td><td>106,81</td></tr>' +
        '<tr><td>2024</td><td>71 500</td><td>3,99</td><td>106</td><td>17 920</td><td>106,08</td></tr>' +
        '</table>' +
        '<ul>' +
        '<li><strong>Verižni indeksi:</strong> 2021. BDP +9 %, zatim +6,59 %, +6,81 %, +6,08 % — pozitivan trend.</li>' +
        '<li><strong>Cijelo razdoblje:</strong> \\( \\frac{71\\,500 - 54\\,300}{54\\,300} \\cdot 100 = 31{,}68\\% \\) — to je <strong>ukupna</strong> promjena (izvor je naziva „prosječna stopa”). Prosječna godišnja stopa: \\( \\left( \\sqrt[4]{71\\,500 / 54\\,300} - 1 \\right) \\cdot 100 = 7{,}12\\% \\).</li>' +
        '<li><strong>Zbroj i prosjek:</strong> ukupno 315 500 mil. EUR, prosječno 63 100 mil. EUR godišnje.</li>' +
        '<li><strong>Cijene:</strong> CPI 102, 104, 105, 106 → cijene su 2 %, 4 %, 5 % i 6 % više nego 2020. (u izvoru piše „povećanje 0,2 / 0,4 / 0,5 / 0,6” — treba čitati kao postotke 2, 4, 5, 6). Realni BDP 2024. = 71 500 · 100/106 = 67 452,8 mil. EUR → realni rast 2020.–2024. = 24,22 %.</li>' +
        '<li><strong>BDP pc</strong> 2024. = 71 500 / 3,99 = 17 919,8 EUR (izvor: 17,91 tisuća; zaokruženo 17,92). U izvornoj tablici jedinica „(mil)” je pogrešna — riječ je o EUR po stanovniku.</li>' +
        '</ul>' +
        '<div class="tip-box"><strong>Udjeli u BDP-u (drugi list iste datoteke i esej 2015.–2019.):</strong> prati se C/BDP (≈ 58–59 %), G/BDP (≈ 19,5–20 %), I/BDP, E/BDP i U/BDP te (E − U)/BDP. Podaci eseja (u mil. kn) zadovoljavaju identitet \\( BDP = C + I + G + E - U \\): za 2015. \\( 200\\,605 + 70\\,035 + 68\\,310 + 157\\,550 - 156\\,804 = 339\\,696 \\). Detaljna analiza eseja i „zemlje X 2010.–2019.” je u gradivu 2. kolokvija.</div>' +
        '<div class="warning-box"><strong>Česte greške:</strong> (1) ukupnu promjenu razdoblja nazvati „prosječnom godišnjom”; (2) dijeliti ukupnu promjenu brojem godina umjesto geometrijske sredine (daje nešto veći broj); (3) zaboraviti jedinice — mil. EUR / mil. stanovnika = EUR po stanovniku; (4) uspoređivati indekse s različitim baznim godinama.</div>'
    }
  },
  "m1NationalAccounts": {
    "name": "Nacionalno računovodstvo: NKD, tri pristupa i agregati",
    "icon": "fa-building-columns",
    "color": "#7c3aed",
    "flashcards": [
      {
        "question": "Tri načina iskazivanja BDP-a?",
        "answer": "Proizvodni (proizvedeni output bez međufaza), potrošni ili rashodni (trošenje krajnjih kupaca) i dohodovni (primljeni dohoci). Sva tri daju istu (približnu) vrijednost.",
        "explanation": "Temelj: ukupna proizvodnja = ukupna potrošnja = ukupni dohodak."
      },
      {
        "question": "Što je NKD?",
        "answer": "Nacionalna klasifikacija djelatnosti — službeni sustav podjele svih gospodarskih djelatnosti; poduzeća se razvrstavaju prema vrsti posla. Propisuje je Vlada RH, metodologiju provodi DZS.",
        "explanation": "Hrvatska inačica EU klasifikacije NACE; UN-ova je ISIC."
      },
      {
        "question": "Razine NKD 2025 (od općenite prema detaljnoj)?",
        "answer": "Područje (slovo A–U) → odjeljak (2 znamenke) → skupina (3) → razred (4) → podrazred (5 znamenki, nacionalna razina).",
        "explanation": "G → 47 → 47.1 → 47.11 → 47.11.0 (trgovina na malo)."
      },
      {
        "question": "Je li turizam djelatnost u NKD-u?",
        "answer": "Nije. Turizam nema ni kao djelatnost ni kao sektor ni na jednoj razini klasifikacije — složena je gospodarska aktivnost prisutna u nizu djelatnosti, najviše u području I.",
        "explanation": "I = djelatnosti pružanja smještaja te pripreme i usluživanja hrane."
      },
      {
        "question": "Što je DODANA VRIJEDNOST?",
        "answer": "Vrijednost proizvodnje − međufazna (intermedijarna) potrošnja, tj. inputi kupljeni od drugih proizvođača.",
        "explanation": "Kruh: 200 + (250 − 200) + (320 − 250) = 320 €."
      },
      {
        "question": "BDP po PROIZVODNOM pristupu?",
        "answer": "BDP = zbroj bruto dodanih vrijednosti svih djelatnosti + porezi na proizvode − subvencije na proizvode.",
        "explanation": "Najčešće korištena metoda; iskazuje se po djelatnostima NKD-a."
      },
      {
        "question": "BDP po POTROŠNOM (rashodnom) pristupu?",
        "answer": "Y = C + I + G + (E − U): osobna potrošnja + investicije + državna potrošnja + neto izvoz.",
        "explanation": "Uvoz se oduzima jer nije domaća proizvodnja."
      },
      {
        "question": "Ulaze li transferi u državnu potrošnju G?",
        "answer": "Ne. Transferna plaćanja (socijalne naknade, mirovine) i kamate na javni dug nisu kupnja dobara i usluga pa ne ulaze u G.",
        "explanation": "G = plaće javnih službenika, javne usluge, materijalni troškovi uprave."
      },
      {
        "question": "Što obuhvaćaju investicije I u rashodnoj metodi?",
        "answer": "Bruto formiranje fiksnog kapitala (oprema, strojevi, zgrade; stambene i nestambene investicije) + promjenu zaliha.",
        "explanation": "Kupnja dionica nije investicija u smislu BDP-a."
      },
      {
        "question": "BDP po DOHODOVNOM pristupu?",
        "answer": "Zbroj svih dohodaka: plaće, profiti, rente, kamate + (porezi na proizvodnju − subvencije).",
        "explanation": "Neprodana zaliha tretira se kao da ju je poduzeće kupilo za sebe."
      },
      {
        "question": "BNP i BDP?",
        "answer": "BNP = BDP + primici faktorskih dohodaka iz inozemstva − isplate faktorskih dohodaka inozemstvu.",
        "explanation": "Primjer iz predavanja: 13 246 + 666 − 636 = 13 276."
      },
      {
        "question": "NDP i NNP?",
        "answer": "NDP (neto domaći proizvod) = BDP − amortizacija. NNP (neto nacionalni proizvod) = BNP − amortizacija.",
        "explanation": "Amortizacija = potrošnja fiksnog kapitala."
      },
      {
        "question": "Što je NACIONALNI DOHODAK (NI)?",
        "answer": "Dohodak od proizvodnje dobara i usluga stanovnika zemlje: NI = NNP − neizravni poslovni porezi (npr. PDV).",
        "explanation": "5 sastavnica: naknade zaposlenima, vlasnički dohoci, rente, profiti korporacija, neto kamate."
      },
      {
        "question": "Sektori prema razvijenosti (primarni … kvintarni)?",
        "answer": "Primarni: prirodni resursi (A) · sekundarni: prerada i gradnja (B–F) · tercijarni: usluge (G–U) · kvartarni: znanje, IT (J, M) · kvintarni: najviše odlučivanje (O).",
        "explanation": "Što je zemlja razvijenija, to više prevladavaju tercijarni, kvartarni i kvintarni."
      }
    ],
    "quiz": [
      {
        "question": "Izračun BDP-a proizvodnim, potrošnim i dohodovnim pristupom daje:",
        "options": ["Istu (približnu) vrijednost", "Tri potpuno različite vrijednosti", "Najveću vrijednost proizvodnim pristupom", "Najveću vrijednost dohodovnim pristupom"],
        "correct": 0
      },
      {
        "question": "Na kojoj se jednakosti temelje računi nacionalnog dohotka?",
        "options": ["Ukupna proizvodnja = ukupna potrošnja = ukupni dohodak", "Ukupna štednja = ukupni porezi = ukupni državni transferi", "Ukupni izvoz = ukupni uvoz, pa je neto izvoz jednak nuli", "BDP = BNP = NDP u svakoj godini promatranja"],
        "correct": 0
      },
      {
        "question": "Poljoprivrednik proizvede pšenicu za 200 €, mlin od nje brašno za 250 €, pekara kruh za 320 €. BDP po proizvodnom principu je:",
        "options": ["320 €", "770 €", "570 €", "120 €"],
        "correct": 0
      },
      {
        "question": "Industrija: proizvodnja 300, međufazna 150; trgovina: 500 i 250; usluge: 800 i 450; porezi na proizvode 120, subvencije 20 (mil. €). BDP je:",
        "options": ["850 mil. €", "870 mil. €", "750 mil. €", "1 700 mil. €"],
        "correct": 0
      },
      {
        "question": "Potrošnja kućanstava 150, države 30, ukupna proizvodnja 300 mlrd USD, vanjskotrgovinski suficit 100. Investicije su:",
        "options": ["20 mlrd USD", "220 mlrd USD", "120 mlrd USD", "−80 mlrd USD"],
        "correct": 0
      },
      {
        "question": "Potrošnja države 30, investicije 80, proizvodnja 350 mlrd USD, vanjskotrgovinski DEFICIT 100. Potrošnja kućanstava i njezin udio u BDP-u su:",
        "options": ["340 mlrd USD; 97,1 %", "140 mlrd USD; 40 %", "240 mlrd USD; 68,6 %", "440 mlrd USD; 125,7 %"],
        "correct": 0
      },
      {
        "question": "C = 500, I = 150, G = 200, izvoz = 120, uvoz = 100 (mil. €). BDP po rashodnoj metodi je:",
        "options": ["870 mil. €", "1 070 mil. €", "850 mil. €", "970 mil. €"],
        "correct": 0
      },
      {
        "question": "Plaće 520, profiti 250, rente i kamate 80, porezi na proizvodnju 40, subvencije 20 (mil. €). BDP po dohodovnoj metodi je:",
        "options": ["870 mil. €", "910 mil. €", "850 mil. €", "830 mil. €"],
        "correct": 0
      },
      {
        "question": "Mirovine i socijalne naknade u rashodnoj metodi:",
        "options": ["Ne ulaze u državnu potrošnju G", "Ulaze u državnu potrošnju G", "Ulaze u investicije I kao ulaganje", "Ulaze u neto izvoz jer ih prima i inozemstvo"],
        "correct": 0
      },
      {
        "question": "Investicije (I) u rashodnoj metodi obuhvaćaju:",
        "options": ["Bruto formiranje fiksnog kapitala i promjenu zaliha", "Kupnju dionica i obveznica na financijskom tržištu", "Transferna plaćanja države kućanstvima", "Kupnju hrane, odjeće i usluga kućanstava"],
        "correct": 0
      },
      {
        "question": "Kako se BNP izvodi iz BDP-a?",
        "options": ["BDP + primici − isplate faktorskih dohodaka inozemstvu", "BDP − amortizacija, odnosno potrošnja fiksnog kapitala", "BDP + neizravni poslovni porezi − subvencije na proizvode", "BDP − isplate faktorskih dohodaka + državni transferi"],
        "correct": 0
      },
      {
        "question": "Neto domaći proizvod (NDP) jednak je:",
        "options": ["BDP − amortizacija", "BNP − amortizacija", "BDP + amortizacija", "BDP − neizravni porezi"],
        "correct": 0
      },
      {
        "question": "Profiti korporacija čine dio BDP-a prema kojoj metodi?",
        "options": ["Dohodovnoj", "Proizvodnoj", "Rashodnoj (potrošnoj)", "Nijednoj"],
        "correct": 0
      },
      {
        "question": "Gdje se turizam nalazi u NKD-u?",
        "options": ["Ne postoji kao djelatnost — najviše je prisutan u području I", "Zasebno je područje T — turističke djelatnosti", "Nalazi se samo u području H — prijevoz i skladištenje", "Svrstan je u odjeljak 47 — trgovina na malo"],
        "correct": 0
      },
      {
        "question": "Područje I u NKD-u obuhvaća:",
        "options": ["Djelatnosti pružanja smještaja te pripreme i usluživanja hrane", "Informacije i komunikacije te računalno programiranje i savjetovanje", "Financijske djelatnosti i djelatnosti osiguranja", "Javnu upravu i obranu; obvezno socijalno osiguranje"],
        "correct": 0
      },
      {
        "question": "Koja razina NKD 2025 ima šifru od 5 znamenki?",
        "options": ["Podrazred", "Područje", "Odjeljak", "Skupina"],
        "correct": 0
      },
      {
        "question": "Kvartarni sektor obuhvaća:",
        "options": ["Djelatnosti temeljene na znanju — IT, istraživanje i razvoj", "Poljoprivredu, šumarstvo i ribarstvo — prirodne resurse", "Prerađivačku industriju, energiju i građevinarstvo", "Najvišu državnu upravu i političko odlučivanje"],
        "correct": 0
      },
      {
        "question": "Udio djelatnosti I (smještaj i hrana) u BDP-u Hrvatske 2020. pao je na:",
        "options": ["≈ 2,5 %", "≈ 6,2 %", "≈ 12,0 %", "≈ 25,0 %"],
        "correct": 0
      },
      {
        "question": "Restoran kupi ribe za 100 USD od ribara. Kako to izravno utječe na BDP?",
        "options": ["Ne ulazi posebno — riba je međufazni proizvod", "Povećava BDP za 100 USD kao osobna potrošnja", "Povećava BDP za 100 USD kao investicija", "Smanjuje BDP za 100 USD kao trošak restorana"],
        "correct": 0
      },
      {
        "question": "Proizvođač plati radnicima 10 mil. EUR i proda automobile trgovcu za 12 mil.; trgovac plati prodavačima 1 mil. i proda automobile potrošačima za 15 mil. BDP po dohodovnom pristupu je:",
        "options": ["15 mil. EUR", "27 mil. EUR", "11 mil. EUR", "38 mil. EUR"],
        "correct": 0
      },
      {
        "question": "Zemlja ima velik udio inozemnih ulaganja pa strani vlasnici iz nje isplaćuju velike dohotke. Kakav je odnos BNP-a i BDP-a?",
        "options": ["BNP je manji od BDP-a", "BNP je veći od BDP-a", "BNP je jednak BDP-u", "BNP je uvijek dvostruko veći"],
        "correct": 0
      },
      {
        "question": "Koliki udio BDP-a čini osobna potrošnja C?",
        "options": ["Oko 60–80 % — najveći udio", "Oko 5 % — najmanji udio", "Oko 20 % — kao državna potrošnja", "Više od 100 % — zbog uvoza"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "BDP po proizvodnom principu = zbroj bruto dodanih vrijednosti + porezi na proizvode − _______ na proizvode.",
        "answer": "subvencije",
        "hint": "Oduzimaju se."
      },
      {
        "sentence": "Klasifikacija djelatnosti Ujedinjenih naroda zove se _______, a klasifikacija EU NACE.",
        "answer": "ISIC",
        "hint": "International Standard Industrial Classification."
      },
      {
        "sentence": "Neto domaći proizvod računa se kao: BDP minus _______.",
        "answer": "amortizacija",
        "hint": "Potrošnja fiksnog kapitala."
      },
      {
        "sentence": "Vrijednost proizvodnje umanjena za međufaznu potrošnju zove se _______ vrijednost.",
        "answer": "dodana",
        "hint": "Kruh: 200 + 50 + 70 = 320 €."
      },
      {
        "sentence": "Prema NKD 2025 djelatnosti su podijeljene u _______ područje, označeno slovima A–U.",
        "answer": "21",
        "hint": "Upiši brojku."
      },
      {
        "sentence": "Trajna dobra imaju prosječni rok trajanja najmanje _______ godine.",
        "answer": "3",
        "hint": "Upiši brojku."
      },
      {
        "sentence": "Nacionalni dohodak dobije se kada se od NNP-a oduzmu neizravni poslovni _______.",
        "answer": "porezi",
        "hint": "Npr. PDV."
      }
    ],
    "learn": {
      "title": "Nacionalno računovodstvo: NKD, tri pristupa i agregati",
      "content":
        '<h3>Što učimo u ovoj lekciji</h3>' +
        '<p>Djelatnosti, sektori i nacionalna klasifikacija djelatnosti; je li turizam djelatnost; tri načina iskazivanja BDP-a (proizvodni, potrošni/rashodni, dohodovni); četiri makroekonomska modela; makroekonomski agregati i zakonitosti (BNP, NDP, NNP, NI). Preduvjet: gradivo Predavanja 1 i kružni tok iz mikroekonomije (vidi kategoriju o kružnom toku).</p>' +
        '<div class="formula-box">Računi nacionalnog dohotka (<em>National income accounts</em>) izrađuju se od 1947. i temelje se na jednakosti:<br><strong>UKUPNA PROIZVODNJA = UKUPNA POTROŠNJA = UKUPNI DOHODAK</strong></div>' +

        '<h4>Nacionalna klasifikacija djelatnosti (NKD)</h4>' +
        '<ul>' +
        '<li>Službeni sustav podjele svih gospodarskih djelatnosti u državi; služi za statistiku, praćenje strukture gospodarstva, izračun BDP-a te registraciju i evidenciju poduzeća. Razvrstavaju se pravne osobe (poduzeća), fizičke osobe (obrti), tijela državne uprave i lokalne samouprave.</li>' +
        '<li>NKD <strong>propisuje Vlada RH</strong>, a metodologiju primjene provodi <strong>Državni zavod za statistiku (DZS)</strong> (statistički broj poduzeća).</li>' +
        '<li>Svjetske klasifikacije: <strong>ISIC</strong> (UN — <em>International Standard Industrial Classification</em>) i <strong>NACE</strong> (EU) — u Hrvatskoj NKD.</li>' +
        '<li>Poduzeće koje se bavi s više djelatnosti razvrstava se u onu u kojoj ostvaruje <strong>najveće prihode</strong>.</li>' +
        '<li>Verzije: <strong>NKD 2002</strong> (do 2008.) · <strong>NKD 2007</strong> (2008.–2024., usklađena s NACE Rev. 2) · <strong>NKD 2025</strong> (od 1. 1. 2025., NACE Rev. 2.1, šifre s 5 znamenki; prijelazno razdoblje do 2027.).</li>' +
        '</ul>' +
        '<table><tr><th>Razina</th><th>Oznaka</th><th>Primjer</th></tr>' +
        '<tr><td>1. Područje</td><td>slovo A–U</td><td>G — trgovina na veliko i malo</td></tr>' +
        '<tr><td>2. Odjeljak</td><td>2 znamenke</td><td>47 — trgovina na malo</td></tr>' +
        '<tr><td>3. Skupina</td><td>3 znamenke</td><td>47.1 — trgovina na malo u nespecijaliziranim prodavaonicama</td></tr>' +
        '<tr><td>4. Razred</td><td>4 znamenke</td><td>47.11 — … pretežno hranom</td></tr>' +
        '<tr><td>5. Podrazred</td><td>5 znamenki (nacionalna razina)</td><td>47.11.0 — … pretežno hranom, pićima i duhanskim proizvodima</td></tr>' +
        '</table>' +
        '<p><strong>21 područje NKD 2025:</strong> A poljoprivreda, šumarstvo i ribarstvo · B rudarstvo i vađenje · C prerađivačka industrija · D opskrba energijom · E opskrba vodom, otpad · F građevinarstvo · G trgovina · H prijevoz i skladištenje · <strong>I djelatnosti pružanja smještaja te pripreme i usluživanja hrane</strong> · J informacije i komunikacije · K financije i osiguranje · L poslovanje nekretninama · M stručne, znanstvene i tehničke djelatnosti · N administrativne i pomoćne usluge · O javna uprava i obrana · P obrazovanje · Q zdravstvo i socijalna skrb · R umjetnost, zabava i rekreacija · S ostale usluge · T kućanstva kao poslodavci · U izvanteritorijalne organizacije.</p>' +

        '<h4>Sektorska struktura BDP-a</h4>' +
        '<p>Agregiranjem djelatnosti NKD-a na višu razinu dobiva se sektorska struktura. Važnost sektora određuje <strong>stupanj gospodarskog razvoja</strong>: na najnižem stupnju prevladava primarni, a razvijenije zemlje imaju sve više zaposlenih u tercijarnom, kvartarnom i kvintarnom sektoru.</p>' +
        '<table><tr><th>Sektor</th><th>Sadržaj</th><th>NKD</th></tr>' +
        '<tr><td>Primarni</td><td>iskorištavanje prirodnih resursa — poljoprivreda, šumarstvo, ribarstvo, lov (i rudarstvo); proizvodi sirovine</td><td>uglavnom A</td></tr>' +
        '<tr><td>Sekundarni</td><td>prerada sirovina i proizvodnja proizvoda — industrija, rudarstvo, energija, građevinarstvo</td><td>B, C, D, E, F</td></tr>' +
        '<tr><td>Tercijarni</td><td>uslužne djelatnosti — trgovina, promet, turizam, bankarstvo, obrazovanje, zdravstvo, uprava</td><td>većina G–U</td></tr>' +
        '<tr><td>Kvartarni</td><td>djelatnosti temeljene na znanju — IT, istraživanje i razvoj, znanost, telekomunikacije, analiza podataka</td><td>J, M, dio P</td></tr>' +
        '<tr><td>Kvintarni</td><td>najviša razina odlučivanja — najviša državna uprava, vrhunski menadžment, međunarodne organizacije</td><td>O i upravljačke funkcije</td></tr>' +
        '</table>' +

        '<h4>Mjesto turizma u nacionalnom gospodarstvu</h4>' +
        '<p>Turizam je <strong>gospodarska aktivnost</strong>, ali u međunarodnim klasifikacijama <strong>nema turističke djelatnosti</strong> ni turističke potrošnje kao makroekonomske veličine — ni kao djelatnosti ni kao sektora, ni na jednoj razini klasifikacije. Djelatnost se definira prema proizvođaču, odnosno obilježjima proizvoda, a turizam je zbog svoje specifičnosti prisutan u čitavom nizu povezanih djelatnosti. Turizam je dakle <strong>složena gospodarska aktivnost</strong> prisutna u svim djelatnostima, najvećim dijelom u području <strong>I</strong>.</p>' +
        '<div class="example-box"><strong>Zadatak 1 (DZS, BDP RH po djelatnostima, mil. EUR, tekuće cijene):</strong> udio = dio / cjelina · 100.<br><table><tr><th>Godina</th><th>2019</th><th>2020</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th></tr><tr><td>I (smještaj i hrana)</td><td>2 785</td><td>1 280</td><td>2 433</td><td>3 860</td><td>4 566</td><td>5 288</td></tr><tr><td>BDP</td><td>54 906</td><td>50 744</td><td>58 343</td><td>67 613</td><td>79 186</td><td>85 905</td></tr><tr><td>Udio I</td><td>5,1 %</td><td>2,5 %</td><td>4,2 %</td><td>5,7 %</td><td>5,8 %</td><td>6,2 %</td></tr><tr><td>Udio C (industrija)</td><td>12,0 %</td><td>12,2 %</td><td>11,7 %</td><td>12,3 %</td><td>12,2 %</td><td>10,5 %</td></tr><tr><td>Udio L (nekretnine)</td><td>7,5 %</td><td>8,2 %</td><td>7,6 %</td><td>7,5 %</td><td>7,0 %</td><td>7,1 %</td></tr></table><strong>Komentar:</strong> djelatnost I 2020. pada s 5,1 % na 2,5 % (verižni indeks 1 280 / 2 785 · 100 = 46 — vrijednost se prepolovila zbog pandemije), zatim se oporavlja i 2024. doseže 6,2 % BDP-a. Industrija (C) ima najveći udio, ali pada na 10,5 %; nekretnine (L) blago padaju sa 7,5 na 7,1 %. Razlika između djelatnosti I i nekretnina smanjila se na manje od jednog postotnog boda. Bruto dodana vrijednost čini oko 82–84 % BDP-a, a ostatak su porezi na proizvode minus subvencije.</div>' +
        '<div class="warning-box">U tablici po djelatnostima BDP 2023. iznosi 79 186, a u tablici vježbe uz Predavanje 1 78 060 mil. EUR — riječ je o različitim revizijama podataka. U zadatku koristi podatke iz tablice koju zadatak navodi.</div>' +

        '<h3>1. Proizvodni pristup</h3>' +
        '<p>Iznos proizvedenog outputa <strong>bez outputa u međufazama</strong> proizvodnje — zbroj tržišnih vrijednosti svih <strong>konačnih (finalnih)</strong> proizvoda i usluga za finalnu potrošnju u razdoblju (uobičajeno godina). <strong>Intermedijarna potrošnja</strong> (proizvodi koji nisu namijenjeni finalnoj potrošnji nego su u tijeku proizvodnog ciklusa, npr. krumpir u proizvodnji čipsa) <strong>ne</strong> uključuje se. U BDP se uključuju kapitalna dobra, investicije u zalihe i usluge države. Ne zbraja se ukupna prodajna vrijednost svega proizvedenog, nego <strong>dodana vrijednost</strong>. Metoda se najčešće koristi.</p>' +
        '<div class="formula-box">Dodana vrijednost = vrijednost proizvodnje − međufazna (intermedijarna) potrošnja<br>\\[ BDP = \\sum \\text{BDV svih djelatnosti} + \\text{porezi na proizvode} - \\text{subvencije na proizvode} \\]Službeno: bruto vrijednost proizvodnje u bazičnim cijenama − međufazna potrošnja u kupovnim cijenama + porezi na proizvode − subvencije na proizvode.<br>Postupak: 1) dodana vrijednost svake tvrtke/djelatnosti · 2) zbroji za cijelo gospodarstvo · 3) dodaj poreze na proizvode · 4) oduzmi subvencije.</div>' +
        '<div class="example-box"><strong>Proizvodnja kruha:</strong> poljoprivrednik proizvede pšenicu za 200 €, mlin od nje brašno za 250 €, pekara proda kruh za 320 €.<br>Dodane vrijednosti: poljoprivreda 200 € · mlin 250 − 200 = 50 € · pekara 320 − 250 = 70 € → <strong>BDP = 200 + 50 + 70 = 320 €</strong> = vrijednost finalnog proizvoda. Broji se samo nova vrijednost, ne svaka transakcija (zbroj svih transakcija 770 € bio bi dvostruko brojanje).<br><br><strong>Zadatak 7 (mil. €):</strong> industrija 300 − 150 = 150 · trgovina 500 − 250 = 250 · usluge 800 − 450 = 350 → BDV = 750; <strong>BDP = 750 + 120 − 20 = 850 mil. €</strong>.</div>' +
        '<p><strong>Međunarodna usporedba po proizvodnom principu</strong> (Zadatak 2): BDP per capita, BDP po km² površine, stope rasta/pada BDP-a u razdoblju i iz godine u godinu (verižni indeksi), usporedba pojedinih djelatnosti (npr. industrija, industrija po stanovniku).</p>' +

        '<h3>2. Potrošni (rashodni) pristup</h3>' +
        '<p>Iznos ukupne potrošnje krajnjih kupaca u godini: zbroj izdataka svih sektora — kućanstava C, poduzeća I, države G i salda izvoza i uvoza.</p>' +
        '<div class="formula-box">\\[ Y = BDP = C + I + G + (E - U) = C + I + G + NX \\]Osnovne komponente: ukupna domaća potrošnja C + G · bruto investicije I · neto izvoz E − U.</div>' +
        '<table><tr><th>Komponenta</th><th>Što obuhvaća</th><th>Što NE obuhvaća</th></tr>' +
        '<tr><td><strong>C</strong> — potrošnja kućanstava</td><td>sve finalne kupnje kućanstava: hrana, piće, duhan; stanovanje i režije; promet; rekreacija, kultura, obrazovanje; zdravstvo. Trajna dobra (rok ≥ 3 godine, npr. automobil), netrajna (&lt; 3 godine) i usluge (ne mogu se uskladištiti)</td><td>kupnju sredstava za daljnju proizvodnju (to je investicija)</td></tr>' +
        '<tr><td><strong>NPUSK</strong></td><td>usluge neprofitnih organizacija kućanstvima besplatno ili po simboličnoj cijeni (humanitarne udruge, vjerske organizacije)</td><td></td></tr>' +
        '<tr><td><strong>G</strong> — državna potrošnja</td><td>plaće javnih službenika, javne usluge (obrazovanje, zdravstvo), materijalni troškovi uprave</td><td>transferna plaćanja (socijalne naknade, mirovine) i kamate na javni dug</td></tr>' +
        '<tr><td><strong>I</strong> — investicije</td><td>bruto formiranje fiksnog kapitala (oprema, strojevi, zgrade) i promjena zaliha; nestambene (strukture, oprema i softver) i stambene investicije; sve investicije unutar granica države</td><td>kupnju financijske imovine</td></tr>' +
        '<tr><td><strong>E − U</strong> — neto izvoz</td><td>izvoz roba i usluga (doprinos BDP-u) minus uvoz (nije domaća proizvodnja); može biti pozitivan ili negativan</td><td></td></tr>' +
        '</table>' +
        '<p><strong>Osobna potrošnja C</strong> najveća je komponenta — oko 70 % BDP-a (60–80 %). <strong>Promjene zaliha:</strong> proizvodnja može biti manja od kupovina ako poduzeća smanjuju zalihe, ili veća ako ih akumuliraju.</p>' +
        '<p><strong>DZS tablica „BDP prema rashodnoj metodi”</strong> ima strukturu: konačna potrošnja = kućanstva + NPUSK + država (individualna i kolektivna) · bruto investicije = investicije u fiksni kapital + promjena zaliha · izvoz roba i usluga (robe + usluge) · minus uvoz roba i usluga. Uspješnost zemalja prema potrošnom principu uspoređuje se udjelima: C/BDP, I/BDP, G/BDP, E/BDP, U/BDP i (E − U)/BDP u %.</p>' +
        '<div class="example-box"><strong>Zadatak 4:</strong> C = 150, G = 30, BDP = 300 mlrd USD, vanjskotrgovinski suficit 100.<br>Prepoznaj model: spominju se izvoz i uvoz → četverosektorski model \\( BDP = C + I + G + NX \\).<br>A) \\( 300 = 150 + I + 30 + 100 \\) → \\( 300 = 280 + I \\) → \\( I = 20 \\) mlrd USD.<br>B) \\( I / BDP = 20 / 300 = 0{,}0667 = 6{,}67\\% \\) ukupne proizvodnje.<br><br><strong>Zadatak 5:</strong> G = 30, I = 80, BDP = 350, vanjskotrgovinski <strong>deficit</strong> 100 → \\( E - U = -100 \\) (pazi na predznak!).<br>\\( 350 = C + 80 + 30 - 100 \\) → \\( C = 340 \\) mlrd USD; \\( C / BDP = 340 / 350 = 97{,}1\\% \\).<br><br><strong>Zadatak 6 — rashodni:</strong> \\( 500 + 150 + 200 + (120 - 100) = 870 \\) mil. €.</div>' +

        '<h3>3. Dohodovni pristup</h3>' +
        '<p>Iznos primljenih dohodaka: gleda se <strong>kome ide novac zarađen proizvodnjom</strong>. Zbrajaju se dohoci potrošača (plaće), proizvođača (profit), rente, kamate, porezi na proizvodnju umanjeni za subvencije (te dohoci iz inozemstva). Ako dio proizvedenog ostane na zalihi, za račune nacionalnog dohotka zaliha je dio potrošnje — kao da ju je poduzeće kupilo za sebe. Vježba 2 dodaje: BDP se mjeri zbrajanjem dohodaka, profita, poreza plaćenih državi i amortizacije.</p>' +
        '<div class="example-box"><strong>Zadatak 6 — dohodovni:</strong> plaće 520 + profiti 250 + rente i kamate 80 + (porezi 40 − subvencije 20) = <strong>870 mil. €</strong> — isto kao rashodnom metodom.<br><br><strong>Lecture 2 (EN), zad. 2:</strong> proizvođač plati radnicima 10 mil. EUR za 5000 automobila i proda ih trgovcu za 12 mil.; trgovac plati prodavačima 1 mil. i proda automobile za 15 mil.<br>I) Finalni proizvodi: <strong>BDP = 15 mil. EUR</strong> (prodaja potrošačima).<br>II) Dodana vrijednost: proizvođač 12 (nema kupljenih inputa), trgovac 15 − 12 = 3 → 12 + 3 = 15.<br>III) Dohodovno: plaće 10 + 1 = 11; profiti (12 − 10) + (15 − 12 − 1) = 2 + 2 = 4 → 11 + 4 = 15. Sva tri pristupa daju isto.</div>' +
        '<div class="example-box"><strong>Lecture 2 (EN), zad. 1 — učinak na BDP SAD-a:</strong><br>I) Restoran kupi ribe za 100 USD → međufazni proizvod, izravno ne mijenja BDP (ulazi kroz cijenu večere).<br>II) Obitelj potroši 100 USD na večeru u restoranu → C +100, BDP +100.<br>III) China Airlines kupi kineski C919 → kineski BDP, na BDP SAD-a nema učinka.<br>IV) Nacionalni zračni prijevoznik tvoje zemlje kupi novi Boeing za 200 mil. USD → izvoz SAD-a, BDP SAD-a +200 mil.<br>V) Europska kompanija proda <em>korišteni</em> Airbus američkoj tvrtki → nema nove proizvodnje; u SAD-u investicija +100 mil. i uvoz −100 mil. se poništavaju.</div>' +

        '<h3>Makroekonomski agregati</h3>' +
        '<p><strong>Subjekti</strong> nacionalne ekonomije: 1) stanovništvo (kućanstva) · 2) gospodarstvo — privatna poduzeća · 3) država i poduzeća u državnom vlasništvu · 4) inozemstvo. Svaki subjekt kreira svoju potrošnju, ima svoju proizvodnju i svoje dohotke. <strong>Potrošnja subjekata:</strong> stanovništvo → osobna potrošnja C; gospodarstvo → investicijska potrošnja I; država → javna potrošnja G; inozemstvo → (E − U); ukupno → BDP ili Y. <strong>Temeljni agregati:</strong> Y (BDP), C, I, G, E, U, S (štednja), T (porezi), TR (transferi).</p>' +
        '<div class="formula-box">\\( BNP = BDP + \\text{primici} - \\text{isplate faktorskih dohodaka iz ostatka svijeta} \\)<br>\\( NDP = BDP - \\text{amortizacija} \\qquad NNP = BNP - \\text{amortizacija} \\)<br>\\( NI = NNP - \\text{neizravni poslovni porezi} \\)</div>' +
        '<ul>' +
        '<li><strong>BNP</strong> (bruto nacionalni proizvod) — primici su dohoci od domaćeg kapitala u svijetu i dohoci domaćih državljana u inozemstvu; isplate su dohoci koje prima inozemni kapital i strani državljani u našoj zemlji (primjer: američke tvrtke u Kini — njihov dohodak ulazi u BDP Kine, a u BNP SAD-a).</li>' +
        '<li><strong>Amortizacija</strong> (potrošnja fiksnog kapitala) — deprecijacija vrijednosti imovine koja se knjigovodstveno može otpisati u godini.</li>' +
        '<li><strong>Neizravni poslovni porezi</strong> — porezi uključeni u prodajne cijene, npr. porez na dodanu vrijednost.</li>' +
        '<li><strong>Nacionalni dohodak (NI)</strong> — dohodak zarađen od isporučitelja svih činitelja proizvodnje; najveći dio BDP-a. Pet sastavnica: 1) naknade zaposlenima (plaće, nadnice, beneficije, doprinosi — bez samozaposlenih) · 2) vlasnički dohoci (rad i kapital samozaposlenih) · 3) dohodak od renti (iznajmljivanje zemlje i građevina) · 4) profiti korporacija · 5) neto kamate.</li>' +
        '<li><strong>Osobni dohodak</strong> — dohoci koje kućanstva stvarno primaju; <strong>osobni raspoloživi dohodak</strong> izvodi se iz nacionalnog dohotka.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Tablica iz predavanja (SAD 2006., mil. USD):</strong><br>BDP 13 246 + primici 666 − isplate 636 = <strong>BNP 13 276</strong> − potrošnja fiksnog kapitala 1 577 = <strong>NNP 11 699</strong> (+ statistička diskrepancija 3) = <strong>NI 11 702</strong>.<br>NI = indirektni porezi 912 + naknade zaposlenicima 7 489 + korporativni profiti 1 700 + neto kamata 509 + vlasnički dohodak 1 015 + rente 77 = 11 702.<br>Od NI do raspoloživog: 11 702 − 912 − 1 700 − 509 + dohodak od imovine 1 656 + osobni transferi 1 602 − doprinosi 956 = <strong>osobni dohodak 10 883</strong>; − osobni porezi 1 360 = <strong>raspoloživi dohodak ≈ 9 522</strong> (točno 9 523; razlika je zaokruživanje).</div>' +
        '<div class="warning-box"><strong>Greška u slajdu „Od nacionalnog dohotka do BDP-a”:</strong> ondje piše „BNP + neto plaćanja činitelja iz inozemstva (NFP) = BDP”. Iz definicije i iz same tablice slijedi obrnuto: <strong>BDP + NFP = BNP</strong>, odnosno BDP = BNP − NFP. Slično, u jednom slajdu piše „NDP − neizravni porezi = NI” — ispravno je <strong>NNP</strong> − neizravni porezi = NI (vidi tablicu).</div>' +
        '<div class="tip-box"><strong>Tvrdnje iz Pripreme za 1. kolokvij:</strong><br>• „BNP je BDP uvećan za primitke naših građana ili tvrtki iz inozemstva i umanjen za isplate stranim građanima ili tvrtkama iz naše zemlje.” — <strong>točno</strong>.<br>• „Zemlja s velikim udjelom inozemnih ulaganja može očekivati BNP manji od BDP-a.” — <strong>točno</strong> (strani vlasnici izvlače dohotke).<br>• „Profiti korporacija čine dio BDP-a po proizvodnoj metodi.” — <strong>netočno</strong> (dohodovna metoda).<br>• BDP i NDP: BDP je uvijek <strong>veći</strong> od NDP-a (za amortizaciju), neovisno o stranim ulaganjima.<br>• BDP prema potrošnoj metodi je zbroj izdataka <strong>svih</strong> sektora; ako se uvoz poveća, BDP se prema toj metodi smanjuje; ako se aktivnost gospodarstva poveća, BDP raste.</div>'
    }
  },

  "m1CircularFlow": {
    "name": "Kružni tok, modeli gospodarstva i identiteti",
    "icon": "fa-arrows-spin",
    "color": "#9333ea",
    "flashcards": [
      {
        "question": "Što pokazuje KRUŽNI TOK gospodarske aktivnosti?",
        "answer": "Kako novac, roba i usluge kruže kroz gospodarstvo: proizvodnja stvara dohodak, dohodak stvara potrošnju, potrošnja potiče novu proizvodnju — tako nastaje BDP.",
        "explanation": "Tok dobara i tok novca kreću se u suprotnim smjerovima."
      },
      {
        "question": "Što kućanstva daju poduzećima i što dobivaju?",
        "answer": "Daju faktore proizvodnje (rad, kapital, zemlju), a dobivaju dohotke: plaće, kamate, rente i profit.",
        "explanation": "Dohodak troše na hranu, odjeću, usluge, stanovanje — osobna potrošnja."
      },
      {
        "question": "Tržište roba vs tržište proizvodnih faktora?",
        "answer": "Na tržištu roba ponudu stvaraju poduzeća, a potražnju kućanstva. Na tržištu faktora (rad, kapital, znanje) ponudu čine kućanstva, a potražnju poduzeća.",
        "explanation": "Preduvjet makro ravnoteže: oba tržišta uravnotežena."
      },
      {
        "question": "Tri CURENJA iz kružnog toka?",
        "answer": "Štednja (S), porezi (T) i uvoz (U) — dijelovi dohotka koji se ne troše na domaću proizvodnju.",
        "explanation": "Točnije: neto porezi (porezi umanjeni za transfere)."
      },
      {
        "question": "Tri UBRIZGAVANJA u kružni tok?",
        "answer": "Investicije (I), državna potrošnja (G) i izvoz (E) — novac koji ulazi u gospodarstvo i povećava aktivnost.",
        "explanation": "Ravnoteža: curenja = ubrizgavanja."
      },
      {
        "question": "Uvjet ravnoteže otvorenog (4-sektorskog) gospodarstva?",
        "answer": "S + T + U = I + G + E; uz transfere: S + T + U = I + G + TR + E.",
        "explanation": "Transferi su oblik državne potrošnje."
      },
      {
        "question": "Četiri modela gospodarstva i njihovi identiteti?",
        "answer": "Y = C (nema S ni I) · Y = C + I → S = I · Y = C + I + G → S − I = G + TR − T · Y = C + I + G + E − U → S − I = (G + TR − T) + NX.",
        "explanation": "Jednosektorski, dvosektorski, trosektorski i četverosektorski model."
      },
      {
        "question": "Kako iz izraza G + TR − T čitamo budžet?",
        "answer": "G + TR − T > 0 → budžetski DEFICIT; G + TR − T < 0 → budžetski SUFICIT.",
        "explanation": "Budžetski suficit od 80 upisuje se u formulu kao −80."
      },
      {
        "question": "Što slijedi iz negativnog, a što iz pozitivnog neto izvoza?",
        "answer": "Negativan saldo izvoza i uvoza → neto priljev kapitala (zaduživanje u inozemstvu). Pozitivan → neto izvoz kapitala.",
        "explanation": "Inozemstvo utječe kroz uvoz, izvoz i međunarodne financijske transakcije."
      }
    ],
    "quiz": [
      {
        "question": "Koja su tri curenja iz kružnog toka?",
        "options": ["Štednja, porezi i uvoz", "Investicije, državna potrošnja i izvoz", "Plaće, kamate i rente", "Potrošnja, izvoz i transferi"],
        "correct": 0
      },
      {
        "question": "Koja su tri ubrizgavanja u kružni tok?",
        "options": ["Investicije, državna potrošnja i izvoz", "Štednja, porezi i uvoz", "Plaće, profiti, rente i porezi", "Uvoz, izvoz i štednja kućanstava"],
        "correct": 0
      },
      {
        "question": "Uvjet ravnoteže četverosektorskog modela (curenja = ubrizgavanja) glasi:",
        "options": ["S + T + U = I + G + E", "S + I + E = T + G + U", "S = I", "C + S = I + G"],
        "correct": 0
      },
      {
        "question": "Koji uvjet ravnoteže vrijedi u dvosektorskom modelu (bez države i inozemstva)?",
        "options": ["S = I", "S − I = G + TR − T", "S + T = I + G", "Y = C"],
        "correct": 0
      },
      {
        "question": "Koji identitet vrijedi u trosektorskom modelu Y = C + I + G?",
        "options": ["S − I = G + TR − T", "S = I", "S − I = NX = E − U", "S + I = G + T"],
        "correct": 0
      },
      {
        "question": "Izraz G + TR − T ima pozitivnu vrijednost. To znači:",
        "options": ["Budžetski deficit", "Budžetski suficit", "Trgovinski suficit", "Uravnotežen budžet"],
        "correct": 0
      },
      {
        "question": "Otvorena privreda: štednja 750, budžetski deficit 150, trgovinski suficit 50 mlrd USD. Investicije su:",
        "options": ["550 mlrd USD", "950 mlrd USD", "650 mlrd USD", "850 mlrd USD"],
        "correct": 0
      },
      {
        "question": "Otvorena ekonomija: investicije 450, budžetski SUFICIT 80, trgovinski deficit 75 mlrd. Štednja je:",
        "options": ["295 mlrd", "605 mlrd", "445 mlrd", "455 mlrd"],
        "correct": 0
      },
      {
        "question": "Osobna potrošnja 800, štednja 500, investicije 300, državna potrošnja 200, budžetski deficit 100. BDP je:",
        "options": ["1 400", "1 300", "1 200", "1 500"],
        "correct": 0
      },
      {
        "question": "Štednja 300, budžetski deficit 150, trgovinski deficit 50. Investicije su:",
        "options": ["200", "100", "400", "0"],
        "correct": 0
      },
      {
        "question": "Investicije 700, budžetski suficit 250, izvoz veći od uvoza za 100. Štednja je:",
        "options": ["550", "850", "1 050", "350"],
        "correct": 0
      },
      {
        "question": "Osobna potrošnja 700, javna potrošnja 450, izvoz 100, uvoz 250 mlrd EUR, BDP 1 200 mlrd EUR. Investicijska potrošnja je:",
        "options": ["200 mlrd EUR", "−300 mlrd EUR", "300 mlrd EUR", "450 mlrd EUR"],
        "correct": 0
      },
      {
        "question": "Tko na tržištu proizvodnih faktora čini PONUDU?",
        "options": ["Kućanstva", "Poduzeća", "Država", "Banke"],
        "correct": 0
      },
      {
        "question": "Kućanstva odluče više štedjeti. Što se prema kružnom toku događa u kratkom roku?",
        "options": ["Potrošnja pada, poduzeća prodaju manje — BDP može pasti", "Potrošnja raste jer banke daju više kredita — BDP raste", "Ništa se ne mijenja jer štednja ne utječe na tok", "Rastu porezi i državna potrošnja pa BDP raste"],
        "correct": 0
      },
      {
        "question": "Država poveća poreze. Kako to prema kružnom toku djeluje na BDP?",
        "options": ["Raspoloživi dohodak i potrošnja padaju → BDP pada", "Raspoloživi dohodak raste → potrošnja i BDP rastu", "Porezi su ubrizgavanje u tok → BDP raste", "Porezi ne utječu na potrošnju → BDP je isti"],
        "correct": 0
      },
      {
        "question": "Zemlja ima negativan saldo izvoza i uvoza. Što slijedi?",
        "options": ["Neto priljev kapitala iz inozemstva", "Neto izvoz kapitala u inozemstvo", "Budžetski suficit države", "Automatski rast domaće štednje"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Uvjet ravnoteže dvosektorskog modela glasi S = _______.",
        "answer": "I",
        "hint": "Upiši simbol (jedno slovo)."
      },
      {
        "sentence": "Na tržištu roba ponudu stvaraju _______, a potražnju kućanstva.",
        "answer": "poduzeća",
        "hint": "Gospodarstvo."
      },
      {
        "sentence": "U kružnom toku tok dobara i tok _______ kreću se u suprotnim smjerovima.",
        "answer": "novca",
        "hint": "Kupnja i prodaja posredstvom…"
      },
      {
        "sentence": "Trosektorski model bez inozemstva ima uvjet ravnoteže S + T = I + _______.",
        "answer": "G",
        "hint": "Državna potrošnja."
      },
      {
        "sentence": "Ako je saldo neto izvoza pozitivan, slijedi neto _______ kapitala.",
        "answer": "izvoz",
        "hint": "Suprotno od priljeva."
      },
      {
        "sentence": "Porezi umanjeni za transfere zovu se neto _______.",
        "answer": "porezi",
        "hint": "Curenje u trosektorskom modelu."
      }
    ],
    "learn": {
      "title": "Kružni tok, modeli gospodarstva i identiteti",
      "content":
        '<h3>Kružni tok gospodarske aktivnosti</h3>' +
        '<p>Kružni tok pokazuje kako <strong>novac, roba i usluge</strong> kruže kroz gospodarstvo — jedan od osnovnih modela makroekonomije, izravno povezan s BDP-om. U najjednostavnijem obliku postoje dvije skupine, <strong>kućanstva</strong> i <strong>poduzeća</strong>, a između njih stalno kruže faktori proizvodnje (rad, kapital, zemlja), roba i usluge te novac.</p>' +
        '<ol>' +
        '<li><strong>Kućanstva → poduzeća:</strong> daju faktore proizvodnje (rad, kapital, zemlju); poduzeća ih koriste za proizvodnju.</li>' +
        '<li><strong>Poduzeća → kućanstva:</strong> plaćaju plaće, kamate, rente i profit — to su dohoci kućanstava.</li>' +
        '<li><strong>Kućanstva → tržište dobara:</strong> troše dohodak na hranu, odjeću, usluge, stanovanje — osobna potrošnja.</li>' +
        '<li><strong>Poduzeća → tržište dobara:</strong> prodaju robu i usluge; novac se vraća poduzećima i ciklus se nastavlja.</li>' +
        '</ol>' +
        '<p><strong>Prošireni kružni tok</strong> uključuje <strong>državu</strong> (ubire poreze i troši) i <strong>inozemstvo</strong> (izvoz i uvoz), pa u model ulaze porezi, državna potrošnja, izvoz i uvoz te štednja i investicije. Poruka: proizvodnja stvara dohodak → dohodak stvara potrošnju → potrošnja potiče novu proizvodnju — tako se stalno stvara BDP.</p>' +
        '<h4>Dva tržišta i dva toka</h4>' +
        '<ul>' +
        '<li>Prodaja i kupnja obavljaju se posredstvom novca: <strong>tok dobara</strong> i <strong>tok novca</strong> kreću se u <strong>suprotnim</strong> smjerovima. Subjekti: poduzeća, kućanstva, država, inozemstvo.</li>' +
        '<li><strong>Tržište roba</strong> — susreću se ponuda i potražnja za robama; ponudu stvaraju <strong>poduzeća</strong>, potražnju <strong>kućanstva</strong>. Za poduzeća to su prihodi od prodaje, za kućanstva troškovi.</li>' +
        '<li><strong>Tržište proizvodnih faktora</strong> (rad, kapital, znanje) — potražnju stvaraju <strong>poduzeća</strong> (za njih su to troškovi proizvodnje), ponudu <strong>kućanstva</strong> (za njih je to dohodak).</li>' +
        '<li><strong>Preduvjet makroekonomske ravnoteže:</strong> oba tržišta uravnotežena — bez viškova i manjkova na tržištu roba, usluga, rada, zemljišta i drugim parcijalnim tržištima. Svaki poremećaj na bilo kojem tržištu posljedično djeluje na sve agregate.</li>' +
        '</ul>' +

        '<h4>Curenja i ubrizgavanja</h4>' +
        '<table><tr><th>Curenja (<em>leakages</em>) — novac izlazi iz potrošnje</th><th>Ubrizgavanja (<em>injections</em>) — novac ulazi u tok</th></tr>' +
        '<tr><td><strong>Štednja S</strong> — dio dohotka koji kućanstva ne potroše nego stave u banke</td><td><strong>Investicije I</strong> — ulaganje poduzeća u strojeve, zgrade, opremu, tehnologiju</td></tr>' +
        '<tr><td><strong>Porezi T</strong> (točnije neto porezi = porezi − transferi) — smanjuju novac za potrošnju</td><td><strong>Državna potrošnja G</strong> — ceste, škole, bolnice, javne usluge</td></tr>' +
        '<tr><td><strong>Uvoz U</strong> — novac odlazi inozemnim proizvođačima</td><td><strong>Izvoz E</strong> — druge države kupuju našu robu i usluge, novac ulazi</td></tr>' +
        '</table>' +
        '<div class="formula-box">Ravnoteža: curenja = ubrizgavanja \\[ S + T + U = I + G + E \\]Uz transfere (oblik državne potrošnje): \\( S + T + U = I + G + TR + E \\)</div>' +
        '<div class="example-box"><strong>Povećanje štednje:</strong> 1) dio dohotka ne troši se nego ide u štednju → 2) potrošnja pada, poduzeća prodaju manje → 3) manji prihod poduzeća → manje plaće → još manji dohodak kućanstava → 4) ukupna aktivnost može pasti: manje trošenja = manja proizvodnja = manji BDP (ideja paradoksa štednje, Predavanje 4).<br><strong>Povećanje poreza:</strong> manji raspoloživi dohodak → manje trošenja → poduzeća prodaju manje → manja proizvodnja → BDP pada.</div>' +

        '<h3>Četiri modela gospodarstva</h3>' +
        '<table><tr><th>Model</th><th>Jednadžba</th><th>Identitet štednje</th><th>Napomena</th></tr>' +
        '<tr><td>I. jednosektorski (jednostavna reprodukcija)</td><td>Y = C</td><td>nema S ni I</td><td>sve što se proizvede to se i potroši; zamišljeni model, nema razvoja</td></tr>' +
        '<tr><td>II. dvosektorski (kućanstva i poduzeća)</td><td>Y = C + I</td><td>\\( S = I \\)</td><td>razvoj novčane ekonomije i bankarstva, prva akumulacija kapitala</td></tr>' +
        '<tr><td>III. trosektorski (+ država)</td><td>Y = C + I + G</td><td>\\( S - I = G + TR - T \\) (tj. \\( S + T = I + G \\) bez TR)</td><td>aktivna uloga države (Keynes)</td></tr>' +
        '<tr><td>IV. četverosektorski (otvoreno gospodarstvo)</td><td>Y = C + I + G + E − U</td><td>\\( S - I = (G + TR - T) + NX \\)</td><td>dominantan model nakon 2. svjetskog rata</td></tr>' +
        '</table>' +
        '<ul>' +
        '<li><strong>Dvosektorski:</strong> kućanstva i poduzeća ne troše sav dohodak nego dio štede (dohodak = potrošnja + štednja). Štednja je gubitak iz toka, investicije dodatak toku → uvjet ravnoteže <strong>investicije = štednja</strong>.</li>' +
        '<li><strong>Trosektorski:</strong> država je porezima, trošenjem i posuđivanjem povezana s gospodarstvom; financira se porezima, obavlja plaćanja i transfere (socijalni programi, pomoći, povrat poreza); budžetski deficit financira se zaduživanjem — prodajom obveznica u zemlji ili inozemstvu. Gubitak iz toka: štednja i neto porezi; dodatak: investicije i državno trošenje.</li>' +
        '<li><strong>Četverosektorski:</strong> kućanstva daju zemlju, rad i financijski kapital poduzećima i državi; dio dohotka troše, dio plaćaju kao porez, dio štede na financijskim tržištima. Financijske institucije od štednje posuđuju kućanstvima, poduzećima i (kod deficita) državi. Inozemstvo djeluje kroz uvoz, izvoz i međunarodno zaduživanje: <strong>negativan</strong> saldo neto izvoza → neto <strong>priljev</strong> kapitala; <strong>pozitivan</strong> → neto <strong>izvoz</strong> kapitala.</li>' +
        '</ul>' +
        '<div class="formula-box"><strong>Temeljne formule (vježba 2):</strong><br>1) \\( BDP = C + I + G + E - U = C + I + G + NX \\), \\( NX = E - U \\): NX &lt; 0 → trgovinski deficit, NX &gt; 0 → suficit.<br>2) \\( S - I = (G + TR - TA) + NX \\) (TA = porezi): \\( G + TR - TA &gt; 0 \\) → <strong>budžetski deficit</strong>; \\( G + TR - TA &lt; 0 \\) → <strong>budžetski suficit</strong>.</div>' +

        '<h4>Riješeni zadaci (vježba 2)</h4>' +
        '<div class="example-box"><strong>1)</strong> C = 700, G = 450, E = 100, U = 250, BDP = 1 200 mlrd EUR; I = ?<br>\\( 1200 = 700 + I + 450 + 100 - 250 \\) → \\( I = 200 \\) mlrd EUR. (U izvoru je uvoz omaškom označen kao „I = 250”.)<br><br><strong>2)</strong> S = 750, budžetski deficit \\( G + TR - TA = 150 \\), trgovinski suficit NX = 50; I = ?<br>\\( 750 - I = 150 + 50 \\) → \\( I = 550 \\) mlrd USD.<br><br><strong>3)</strong> I = 450, budžetski <strong>suficit</strong> 80 → \\( G + TR - TA = -80 \\); trgovinski <strong>deficit</strong> 75 → NX = −75; S = ?<br>\\( S - 450 = (-80) + (-75) \\) → \\( S = 295 \\) mlrd.<br><br><strong>4)</strong> C = 800, S = 500, I = 300, G = 200, budžetski deficit 100; BDP = ?<br>\\( 500 - 300 = 100 + NX \\) → \\( NX = 100 \\); \\( BDP = 800 + 300 + 200 + 100 = 1400 \\).<br><br><strong>5)</strong> S = 300, budžetski deficit 150, trgovinski deficit 50 (NX = −50): \\( 300 - I = 150 + (-50) \\) → \\( I = 200 \\).<br><br><strong>6)</strong> I = 700, budžetski suficit 250 (→ −250), E − U = 100: \\( S - 700 = -250 + 100 \\) → \\( S = 550 \\).</div>' +
        '<div class="warning-box"><strong>Najčešća greška — predznaci:</strong> budžetski <em>suficit</em> i trgovinski <em>deficit</em> upisuju se s <strong>minusom</strong>. Prije uvrštavanja napiši „zadano je” s predznacima (kao u rješenjima vježbe). Druga greška: tvrdnja „model makroekonomske ravnoteže uvijek glasi S = I” — <strong>netočno</strong>, S = I vrijedi samo u dvosektorskom modelu. Treća: „porezi i transferi su budžetski prihodi” — <strong>netočno</strong>, transferi su rashod.</div>' +
        '<div class="tip-box"><strong>Povijesni kontekst modela (vježba 4):</strong> Y = C pripisuje se ranim ekonomskim teorijama (17.–18. st.), Y = C + I razvoju novčane ekonomije i bankarstva, Y = C + I + G ulozi države koju je istaknuo J. M. Keynes (Opća teorija, 1936.; vježba to datira „krajem 18. stoljeća”, što se ne slaže s Keynesovim razdobljem), a otvoreno gospodarstvo dominira nakon 2. svjetskog rata.</div>'
    }
  },
  "m1AdAs": {
    "name": "Agregatna potražnja, agregatna ponuda i AD–AS model",
    "icon": "fa-arrows-to-dot",
    "color": "#059669",
    "flashcards": [
      {
        "question": "Što je MAKROEKONOMSKA RAVNOTEŽA?",
        "answer": "Unutarnja ekonomska stabilnost uz što viši BDP i što stabilnije cijene; prikazuje se sjecištem krivulja AD i AS. Cilj: ravnotežni BDP što bliže potencijalnom.",
        "explanation": "Određuju je elementi potražnje i elementi ponude u zemlji."
      },
      {
        "question": "Što je AGREGATNA POTRAŽNJA (AD)?",
        "answer": "Razina realne potrošnje svih sektora (stanovništva, poduzeća, države i inozemstva) uz danu razinu cijena i ostale uvjete konstantne: AD = Y = C + I + G + E.",
        "explanation": "Graf: CPI na okomitoj osi, BDP (Y) na vodoravnoj."
      },
      {
        "question": "Zašto je krivulja AD OPADAJUĆA?",
        "answer": "Efekt novčane ponude: rast cijena smanjuje realnu novčanu masu → raste kamatnjak → padaju investicije (i osobna potrošnja) → pada AD.",
        "explanation": "Rast cijena djeluje na AD indirektno, putem kamatnjaka."
      },
      {
        "question": "Što izaziva kretanje DUŽ krivulje AD, a što POMAK?",
        "answer": "Duž: promjena razine cijena (CPI) i domaćeg proizvoda. Pomak: kamatnjak r, realna novčana masa M/p, G, porezi T, tečaj R, odnos domaćih i inozemnih cijena, očekivanja.",
        "explanation": "Pomak udesno = ekspanzivna, ulijevo = restriktivna politika."
      },
      {
        "question": "Kada je pomak AD UDESNO, a kada ULIJEVO pozitivan?",
        "answer": "Udesno (ekspanzivno) pozitivno je kod RECESIJSKOG BDP jaza. Ulijevo (restriktivno) pozitivno je kod INFLACIJSKOG BDP jaza.",
        "explanation": "Npr. rast kamatnjaka → AD ulijevo → dobro samo kad treba smanjiti BDP."
      },
      {
        "question": "Kako tečaj djeluje na AD?",
        "answer": "Deprecijacija/devalvacija → domaća roba relativno jeftinija → izvoz raste → AD udesno. Aprecijacija/revalvacija → izvoz pada → AD ulijevo.",
        "explanation": "U predavanju „rast tečaja” = aprecijacija."
      },
      {
        "question": "Što je AGREGATNA PONUDA (AS)?",
        "answer": "Ukupna količina dobara i usluga koju je nacionalni poslovni sektor voljan proizvesti i ponuditi u razdoblju (najčešće godina); iskazuje se u novcu.",
        "explanation": "Zakonitost: rast cijena potiče proizvodnju. Pitanje je koliko brzo proizvodnja reagira."
      },
      {
        "question": "Tri oblika krivulje AS?",
        "answer": "Klasična — okomita, neelastična (E = 0), puna zaposlenost. Keynesova — vodoravna, savršeno elastična (E = ∞). Neoklasična — rastuća, elastična (E > 0).",
        "explanation": "Neoklasična spaja Keynesov, neoklasični i klasični dio."
      },
      {
        "question": "AS u KRATKOM i u DUGOM roku?",
        "answer": "Kratki rok: elastična, rastućeg nagiba, troškovi fiksni. Dugi rok: neelastična (okomita), troškovi varijabilni.",
        "explanation": "Dugoročna AS je na razini potencijalnog BDP-a."
      },
      {
        "question": "Determinante (pomak) krivulje AS?",
        "answer": "1) troškovi inputa (sirovine, energija, uvoz, carine, trošarine): pad → AS udesno, rast → AS ulijevo; 2) potencijalni BDP: rast → AS udesno, pad → ulijevo.",
        "explanation": "Rast cijene energije: AS ulijevo, BDP i blagostanje padaju."
      },
      {
        "question": "Rast AD u KLASIČNOM (neelastičnom) dijelu AS?",
        "answer": "Rastu samo cijene, BDP ostaje isti — ekonomski neopravdana (neefikasna) odluka.",
        "explanation": "Pad AD ondje: padaju samo cijene — efikasno (Model 2)."
      },
      {
        "question": "Rast AD u KEYNESOVOM dijelu AS?",
        "answer": "BDP raste uz istu razinu cijena — efikasna odluka. Pad AD ondje smanjuje BDP uz iste cijene — neefikasno.",
        "explanation": "Keynesov dio = savršeno elastičan, puno neiskorištenih resursa."
      },
      {
        "question": "Rast/pad AD u NEOKLASIČNOM (rastućem) dijelu AS?",
        "answer": "Rast AD: rastu i BDP i cijene (efikasno). Pad AD: padaju i BDP i cijene (opravdano ako BDP treba smanjiti).",
        "explanation": "Tu je ravnoteža za većinu gospodarstava."
      },
      {
        "question": "Temelj KLASIČNOG pristupa?",
        "answer": "Država ima ograničenu ulogu, „nevidljiva ruka” vodi slobodno tržište; cijene i plaće su fleksibilne, AS je okomita, a output uvijek jednak potencijalnom.",
        "explanation": "Adam Smith, „Bogatstvo naroda” (1776.); Sayov zakon: ponuda kreira vlastitu potražnju."
      },
      {
        "question": "Temelj KEJNZIJANSKOG pristupa?",
        "answer": "Plaće i cijene nisu fleksibilne, AS je vodoravna ili pozitivnog nagiba; output raste dok raste AD i postoje neiskorišteni resursi — država je dužna voditi makroekonomsku politiku.",
        "explanation": "J. M. Keynes, „Opća teorija zaposlenosti, kamata i novca” (1936.)."
      }
    ],
    "quiz": [
      {
        "question": "Kakvog je oblika krivulja agregatne potražnje (CPI na okomitoj, BDP na vodoravnoj osi)?",
        "options": ["Opadajuća", "Rastuća", "Okomita", "Vodoravna"],
        "correct": 0
      },
      {
        "question": "Zašto krivulja AD opada?",
        "options": ["Viša razina cijena smanjuje realnu novčanu ponudu i diže kamatnjak", "Viša razina cijena izravno povećava investicije poduzeća", "Viša razina cijena povećava realnu novčanu masu u opticaju", "Viša razina cijena snižava troškove proizvodnje poduzeća"],
        "correct": 0
      },
      {
        "question": "Promjena razine cijena (CPI) na domaćem tržištu utječe na AD tako da:",
        "options": ["Izaziva samo kretanje duž krivulje AD", "Pomiče cijelu krivulju AD udesno", "Pomiče cijelu krivulju AD ulijevo", "Pomiče krivulju AS, a AD ostaje ista"],
        "correct": 0
      },
      {
        "question": "Smanjenje porezne stope za 3 % djeluje na AD tako da:",
        "options": ["AD se pomiče udesno — ekspanzivna fiskalna politika", "AD se pomiče ulijevo — restriktivna fiskalna politika", "Samo kretanje duž AD — ekspanzivna monetarna politika", "AS se pomiče ulijevo — restriktivna fiskalna politika"],
        "correct": 0
      },
      {
        "question": "Smanjenje novčane ponude u uvjetima RECESIJSKOG jaza je:",
        "options": ["Nepovoljno — AD se pomiče ulijevo", "Povoljno — AD se pomiče udesno", "Povoljno — kamatnjak se smanjuje", "Neutralno — AD se ne mijenja"],
        "correct": 0
      },
      {
        "question": "Deprecijacija tečaja nacionalne valute:",
        "options": ["Povećava izvoz — AD se pomiče udesno", "Smanjuje izvoz — AD se pomiče ulijevo", "Povećava uvoz — AD se pomiče ulijevo", "Pomiče krivulju AS udesno, AD ista"],
        "correct": 0
      },
      {
        "question": "Klasična krivulja AS je:",
        "options": ["Okomita — potpuno neelastična (E = 0)", "Vodoravna — savršeno elastična (E = ∞)", "Rastuća — elastična na cijene (E > 0)", "Opadajuća — kao krivulja agregatne potražnje"],
        "correct": 0
      },
      {
        "question": "Keynesova krivulja AS je:",
        "options": ["Savršeno elastična (vodoravna)", "Potpuno neelastična (okomita)", "Rastuća i elastična (E > 0)", "Opadajuća funkcija razine cijena"],
        "correct": 0
      },
      {
        "question": "Povećanje cijene energije djeluje na AD–AS model tako da:",
        "options": ["Pomiče AS ulijevo — BDP i blagostanje padaju", "Pomiče AD udesno — BDP i blagostanje rastu", "Pomiče AS udesno — BDP i blagostanje rastu", "Pomiče AD ulijevo, a AS udesno — BDP isti"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u KLASIČNOM dijelu AS i povećaju se plaće u zemlji. Što se događa?",
        "options": ["AD udesno; opća razina cijena raste", "AD ulijevo; opća razina cijena pada", "AD udesno; rastu proizvodnja i cijene", "AS ulijevo; rastu proizvodnja i cijene"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u NEOKLASIČNOM dijelu AS i poveća se kamatna stopa. Što se događa?",
        "options": ["AD ulijevo; padaju proizvodnja i cijene", "AD udesno; rastu proizvodnja i cijene", "AD ulijevo; proizvodnja pada, cijene rastu", "AD ulijevo; padaju samo cijene, proizvodnja ista"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u KEYNESOVOM dijelu AS i poveća se izvoz. Što se događa?",
        "options": ["AD udesno; proizvodnja raste, cijene iste", "AD ulijevo; proizvodnja pada, cijene iste", "AD udesno; rastu samo cijene, BDP isti", "AD ulijevo; padaju proizvodnja i cijene"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u KEYNESOVOM dijelu AS, a provodi se restriktivna monetarna politika. Posljedica je:",
        "options": ["AD ulijevo; proizvodnja pada, cijene iste", "AD udesno; proizvodnja raste, cijene iste", "AD ulijevo; padaju samo cijene, BDP isti", "AS udesno; proizvodnja raste, cijene padaju"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u KLASIČNOM dijelu AS, a provodi se ekspanzivna fiskalna politika. Posljedica je:",
        "options": ["AD se pomiče udesno i opća razina cijena raste", "AD se pomiče udesno i proizvodnja raste uz iste cijene", "AD se pomiče ulijevo i opća razina cijena pada", "AD se pomiče ulijevo i proizvodnja pada"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u savršeno NEELASTIČNOM dijelu AS i poveća se kamatna stopa. Što se može očekivati?",
        "options": ["Pad AD, pad cijena, BDP isti", "Pad AD, pad BDP-a, cijene iste", "Porast AD i porast cijena", "Porast BDP-a"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u savršeno ELASTIČNOM dijelu AS i AD se poveća. Koja je tvrdnja točna?",
        "options": ["AD udesno, BDP raste, cijene iste — efikasno", "AD udesno, BDP isti, cijene rastu — neefikasno", "AD ulijevo, BDP pada, cijene iste — neefikasno", "AD udesno, BDP pada, cijene rastu — neefikasno"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u rastućem dijelu AS, a smanje se investicije. Što se događa?",
        "options": ["AD se pomiče ulijevo; padaju i proizvodnja i cijene", "AD se pomiče udesno; rastu proizvodnja i cijene", "AD se pomiče ulijevo; proizvodnja i cijene rastu", "AD se pomiče udesno; cijene rastu, a proizvodnja pada"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u klasičnom dijelu AS i dogodi se deprecijacija tečaja. Posljedica je:",
        "options": ["AD se pomiče udesno i opća razina cijena raste", "AD se pomiče ulijevo i opća razina cijena pada", "AD se pomiče udesno i proizvodnja raste", "AD se pomiče ulijevo i proizvodnja pada"],
        "correct": 0
      },
      {
        "question": "Ravnoteža je u klasičnom dijelu AS i dogodi se APRECIJACIJA tečaja. Posljedica je:",
        "options": ["AD ulijevo; cijene padaju, proizvodnja ista", "AD udesno; proizvodnja raste, cijene iste", "AD ulijevo; padaju i proizvodnja i cijene", "AD udesno; cijene rastu, a proizvodnja pada"],
        "correct": 0
      },
      {
        "question": "Što tvrdi Sayov zakon?",
        "options": ["Ponuda kreira vlastitu potražnju", "Potražnja kreira vlastitu ponudu", "Država mora voditi fiskalnu politiku", "Inflacija i nezaposlenost su u inverznom odnosu"],
        "correct": 0
      },
      {
        "question": "Koji je temeljni zaključak Keynesa?",
        "options": ["Plaće i cijene nisu fleksibilne, pa država mora voditi politiku", "Output je uvijek jednak potencijalnom jer su cijene fleksibilne", "Država se ne smije uplitati jer tržište vodi „nevidljiva ruka”", "Politika može utjecati samo na cijene, a nikad na output"],
        "correct": 0
      },
      {
        "question": "Teorija ekonomike ponude zagovara:",
        "options": ["Poticanje rasta proizvodnje smanjivanjem poreza", "Povećanje poreza radi suzbijanja inflacije", "Isključivo poticanje agregatne potražnje", "Fiksni devizni tečaj i kontrolu cijena"],
        "correct": 0
      },
      {
        "question": "Što je krivulja AD vodoravnija, to je:",
        "options": ["Elastičnija na promjene razine cijena", "Neelastičnija na promjene razine cijena", "Manje osjetljiva na promjene kamatnjaka", "Sličnija klasičnoj (okomitoj) krivulji AS"],
        "correct": 0
      },
      {
        "question": "Prema vježbi 3, klasična (okomita) krivulja AS karakteristična je za:",
        "options": ["Visokorazvijene zemlje na granici pune zaposlenosti", "Nerazvijene ekonomije s mnogo neiskorištenih resursa", "Najveći broj gospodarstava u svijetu", "Zemlje u hiperinflaciji i dubokoj krizi"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Krivulja agregatne potražnje je _______ krivulja razine cijena.",
        "answer": "opadajuća",
        "hint": "Nagib je negativan."
      },
      {
        "sentence": "Keynesova krivulja AS je savršeno _______ na promjene opće razine cijena.",
        "answer": "elastična",
        "hint": "Vodoravna krivulja."
      },
      {
        "sentence": "Sayov zakon kaže da _______ kreira vlastitu potražnju.",
        "answer": "ponuda",
        "hint": "Klasični pristup."
      },
      {
        "sentence": "Rast troškova sirovina i energije pomiče krivulju AS _______.",
        "answer": "ulijevo",
        "hint": "Jedna riječ, oblik kao „udesno”."
      },
      {
        "sentence": "U klasičnom dijelu krivulje AS rast agregatne potražnje povećava samo _______, a BDP ostaje isti.",
        "answer": "cijene",
        "hint": "Ekonomska neefikasnost."
      },
      {
        "sentence": "Keynes je 1936. objavio djelo „Opća teorija zaposlenosti, kamata i _______”.",
        "answer": "novca",
        "hint": "Naslov djela."
      },
      {
        "sentence": "Adam Smith objavio je „Bogatstvo naroda” _______. godine.",
        "answer": "1776",
        "hint": "Upiši godinu."
      }
    ],
    "learn": {
      "title": "Agregatna potražnja, agregatna ponuda i AD–AS model",
      "content":
        '<h3>Makroekonomska ravnoteža</h3>' +
        '<p><strong>Cilj:</strong> postići unutarnju (internu) ekonomsku stabilnost uz što viši BDP i što stabilnije cijene. Ravnoteža se prikazuje <strong>sjecištem krivulja AD i AS</strong> — određuju je elementi potražnje i elementi ponude. Krajnji cilj je da ravnotežni BDP bude <strong>što bliže potencijalnom</strong>. Ponovi iz Lekcije 1: BDP jaz (recesijski, inflacijski), ciljeve ekspanzivnih i restriktivnih mjera te smjernice fiskalne, monetarne i vanjskotrgovinske politike.</p>' +

        '<h3>Agregatna potražnja (AD)</h3>' +
        '<p><strong>Definicija:</strong> AD pokazuje razinu <strong>realne potrošnje svih sektora</strong> privrede (poduzeća, stanovništva, vlade i inozemstva) uz danu razinu cijena i ostale uvjete konstantne.</p>' +
        '<div class="formula-box">\\[ AD = Y = C + I + G + E \\]Graf: na <strong>okomitoj</strong> osi razina cijena (CPI ili P), na <strong>vodoravnoj</strong> BDP = Y. Krivulja AD je <strong>opadajuća</strong>. (U nacionalnom računovodstvu Y = C + I + G + E − U; ovdje predavanje navodi komponente potražnje.)</div>' +
        '<h4>Zašto AD opada — efekt novčane ponude</h4>' +
        '<ol>' +
        '<li>Porast cijena smanjuje <strong>realnu novčanu ponudu</strong> (manja je realna količina novca).</li>' +
        '<li>Manja realna novčana ponuda povećava cijenu novca — <strong>kamatnjak</strong>.</li>' +
        '<li>Viši kamatnjak smanjuje komponente AD — prije svega <strong>investicije</strong>, ali i osobnu potrošnju.</li>' +
        '<li>Zato se smanjuje ukupna AD. Porast cijena <em>indirektno</em>, putem kamatnjaka, smanjuje AD.</li>' +
        '</ol>' +
        '<h4>Kretanje duž AD i pomak AD</h4>' +
        '<ul>' +
        '<li><strong>Kretanje duž AD</strong>: razina cijena CPI (rast cijena → pad BDP-a i AD; pad cijena → rast) i veličina domaćeg proizvoda Y (rast BDP-a povezan je sa smanjenjem cijena i obratno).</li>' +
        '<li><strong>Pomak cijele AD</strong> (pri istim cijenama AD se povećava ili smanjuje): kamatnjak r i realna novčana masa M/p (monetarna politika) · budžetska potrošnja G i porezi T (fiskalna) · tečaj R i odnos domaćih i inozemnih cijena p/pf (vanjskotrgovinska) · očekivanja O.</li>' +
        '<li><strong>Pomak udesno</strong> = ekspanzivna politika (Y1 → Y2 pri istoj cijeni); <strong>pomak ulijevo</strong> = restriktivna.</li>' +
        '</ul>' +
        '<table><tr><th>Promjena</th><th>Lanac</th><th>AD</th><th>Politika</th><th>Pozitivno kod</th></tr>' +
        '<tr><td>↑ državna potrošnja G</td><td>↑ BDP</td><td>udesno</td><td>ekspanzivna FP</td><td>recesijskog jaza</td></tr>' +
        '<tr><td>↓ G</td><td>↓ BDP</td><td>ulijevo</td><td>restriktivna FP</td><td>inflacijskog jaza</td></tr>' +
        '<tr><td>↑ porezi T</td><td>↓ C, ↓ BDP</td><td>ulijevo</td><td>restriktivna FP</td><td>inflacijskog jaza</td></tr>' +
        '<tr><td>↓ porezi T</td><td>↑ C, ↑ BDP</td><td>udesno</td><td>ekspanzivna FP</td><td>recesijskog jaza</td></tr>' +
        '<tr><td>↑ kamatnjak r</td><td>↓ investicije, ↓ BDP</td><td>ulijevo</td><td>restriktivna MP</td><td>inflacijskog jaza</td></tr>' +
        '<tr><td>↓ kamatnjak r</td><td>↑ investicije, ↑ BDP</td><td>udesno</td><td>ekspanzivna MP</td><td>recesijskog jaza</td></tr>' +
        '<tr><td>↑ realna novčana masa M/p</td><td>↑ BDP</td><td>udesno</td><td>ekspanzivna MP</td><td>recesijskog jaza</td></tr>' +
        '<tr><td>↓ M/p</td><td>↓ BDP</td><td>ulijevo</td><td>restriktivna MP</td><td>inflacijskog jaza</td></tr>' +
        '<tr><td>aprecijacija / revalvacija („rast tečaja”)</td><td>domaće cijene ↑ prema inozemnim, ↓ izvoz</td><td>ulijevo</td><td>restriktivna VTP</td><td>inflacijskog jaza</td></tr>' +
        '<tr><td>deprecijacija / devalvacija („pad tečaja”)</td><td>domaće cijene ↓ prema inozemnim, ↑ izvoz</td><td>udesno</td><td>ekspanzivna VTP</td><td>recesijskog jaza</td></tr>' +
        '<tr><td>↑ domaće cijene prema inozemnim</td><td>↓ izvoz</td><td>ulijevo</td><td>restriktivna VTP</td><td>inflacijskog jaza</td></tr>' +
        '<tr><td>očekivanje rasta cijena</td><td>kupuje se prije poskupljenja</td><td>kratkoročno udesno</td><td colspan="2">kratkoročni utjecaj</td></tr>' +
        '<tr><td>očekivanje pada cijena</td><td>kupnja se odgađa</td><td>kratkoročno ulijevo</td><td colspan="2">kratkoročni utjecaj</td></tr>' +
        '</table>' +
        '<p><strong>Eksterne varijable</strong> koje djeluju na AD: inozemni BDP, vrijednosti na financijskim tržištima, cijena nafte, cijena zlata…</p>' +
        '<div class="example-box"><strong>Primjeri 1–5 iz predavanja:</strong><br>A1) Smanjenje novčane ponude → raste cijena novca (kamatnjak) → pada investicijska potrošnja → AD ulijevo — restriktivna MP. A2) U recesijskom jazu mjera <strong>nije</strong> pozitivna.<br>B1) Smanjenje porezne stope za 3 % → raste osobna potrošnja → AD udesno — ekspanzivna FP. B2) U inflacijskom jazu to <strong>nije</strong> pozitivno.<br>C) Povećanje izdvajanja za zdravstvo → raste državna potrošnja → AD udesno — ekspanzivna FP.<br>D) Smanjivanje plaća (u izvoru bez rješenja) → pada osobna potrošnja → AD ulijevo — restriktivna mjera (politika dohodaka).<br>E) Deprecijacija tečaja → raste izvoz → AD udesno — ekspanzivna vanjskotrgovinska politika.</div>' +
        '<h4>Nagib (elastičnost) krivulje AD</h4>' +
        '<p>AD je opadajuća, ali može imati različit nagib. Nagib pokazuje elastičnost na promjene cijena: <strong>što je AD vodoravnija, to je elastičnija</strong>. Na elastičnost djeluju: granična sklonost potrošnji, granična sklonost oporezivanju, granična sklonost investiranju, osjetljivost investicija na kamatnjak, brzina kolanja novca i elastičnost potražnje za novcem na kamatnjak (objašnjavaju se u idućim lekcijama).</p>' +

        '<h3>Agregatna ponuda (AS)</h3>' +
        '<p><strong>Definicija:</strong> ukupna količina dobara i usluga koju je nacionalni poslovni sektor voljan proizvesti i ponuditi u razdoblju, najčešće godini; iskazuje se u novčanim jedinicama. <strong>Osnovna zakonitost:</strong> porast cijena potiče proizvodnju (rast BDP-a). Pitanje je <strong>koliko brzo</strong> proizvodnja može reagirati na promjenu cijena — odatle tri oblika krivulje (treba znati svaku nacrtati i objasniti):</p>' +
        '<table><tr><th>Oblik</th><th>Izgled i elastičnost</th><th>Obilježja (predavanje i vježba 3)</th></tr>' +
        '<tr><td><strong>1. Klasična</strong> — AS pri punoj zaposlenosti</td><td><strong>okomita</strong> na razini BDP max; potpuno neelastična, E = 0</td><td>svi proizvodni faktori zaposleni; bez obzira na cijene ponuda je uvijek ista; karakteristična za visokorazvijene zemlje na granici pune zaposlenosti</td></tr>' +
        '<tr><td><strong>2. Keynesova</strong></td><td><strong>vodoravna</strong>; savršeno elastična, E = ∞</td><td>najmanja promjena cijena izaziva velike promjene ponude i BDP-a; proizvodnja je ispod pune zaposlenosti; cijena rada i najamnine nefleksibilne; ključna je uloga države; veličinu BDP-a diktira AD; karakteristična za nerazvijene ekonomije</td></tr>' +
        '<tr><td><strong>3. Neoklasična</strong></td><td><strong>rastuća</strong>; elastična, E > 0</td><td>uz veliku nezaposlenost jako elastična (Keynesov dio), uz visoku zaposlenost sve okomitija (klasični dio); između je neoklasični dio; vrijedi za najveći broj gospodarstava</td></tr>' +
        '</table>' +
        '<p><strong>Kratki i dugi rok:</strong> AS u kratkom roku je elastična, rastućeg nagiba, troškovi su fiksni; AS u dugom roku je neelastična (okomita), troškovi su varijabilni.</p>' +
        '<h4>Determinante i pomak krivulje AS</h4>' +
        '<ol>' +
        '<li><strong>Troškovi sirovina (inputa)</strong> — cijene sirovina, energije, uvoznih proizvoda, davanja, carine, trošarine. Smanjenje troškova → AS raste, BDP raste, <strong>AS udesno</strong>; povećanje → AS pada, BDP pada, <strong>AS ulijevo</strong> (prema gore).</li>' +
        '<li><strong>Potencijalni BDP</strong> — potencijal do kojeg BDP raste bez značajnijeg rasta cijena. Povećanje → AS udesno; smanjenje → AS ulijevo.</li>' +
        '</ol>' +
        '<div class="tip-box"><strong>Priprema za 1. kolokvij:</strong> „kada troškovi rastu agregatna ponuda se smanjuje i pomiče AS ulijevo — to je restriktivno jer se smanjuje BDP”. Primjer 17-1: povećanje cijene energije djeluje <strong>primarno na AS i pomiče je ulijevo</strong> → <strong>pad BDP-a i pad blagostanja</strong>.</div>' +

        '<h3>Makroekonomski model AD–AS</h3>' +
        '<p>Model prikazuje zajedno opadajuću AD i neoklasičnu AS. Sjecište je <strong>točka interne ravnoteže</strong> (ravnotežni BDP i razina cijena). Ravnoteža može biti u tri zone: <strong>Keynesov</strong> (savršeno elastični) dio, <strong>neoklasični</strong> (rastući) dio i <strong>klasični</strong> (neelastični) dio. Da bi se postigao cilj (npr. željena zaposlenost i cijene), mjerama politike mogu se pomicati AS i/ili AD — <strong>uglavnom se koriste mjere koje pomiču AD</strong> i njima se povećava BDP ili korigiraju cijene.</p>' +
        '<table><tr><th>Model</th><th>Zona AS</th><th>Promjena AD (primjer)</th><th>BDP</th><th>Cijene</th><th>Ocjena iz predavanja</th></tr>' +
        '<tr><td>1</td><td>klasični</td><td>rast (porast plaća)</td><td>isti (Y0)</td><td>rastu (P0 → P1)</td><td>neefikasno — cilj je rast BDP-a, a rastu samo cijene</td></tr>' +
        '<tr><td>2</td><td>klasični</td><td>pad (povećanje kamatnjaka)</td><td>isti</td><td>padaju</td><td>efikasno — BDP nije pao, pale su cijene</td></tr>' +
        '<tr><td>3</td><td>neoklasični</td><td>rast (porast osobne potrošnje)</td><td>raste (Y1)</td><td>rastu</td><td>efikasno</td></tr>' +
        '<tr><td>4</td><td>neoklasični</td><td>pad (pad javne potrošnje)</td><td>pada</td><td>padaju</td><td>efikasno — opravdano ako BDP treba smanjiti</td></tr>' +
        '<tr><td>5</td><td>Keynesov</td><td>rast (porast investicija)</td><td>raste</td><td>iste (P0)</td><td>efikasno</td></tr>' +
        '<tr><td>6</td><td>Keynesov</td><td>pad (pad plaća)</td><td>pada</td><td>iste</td><td>neefikasno</td></tr>' +
        '</table>' +
        '<p><strong>Kako crtati:</strong> osi CPI (okomito) i BDP = Y (vodoravno); nacrtaj AS s tri dijela; ucrtaj AD0 i točku ravnoteže (P0, Y0) u zadanoj zoni; ekspanzivna mjera → AD1 desno od AD0, restriktivna → lijevo; očitaj novu ravnotežu (P1, Y1) i napiši ocjenu efikasnosti.</p>' +
        '<div class="example-box"><strong>Zadaci iz Predavanja 3:</strong><br>1) Klasični dio + povećanje plaća → <strong>AD udesno i opća razina cijena raste</strong>.<br>2) Neoklasični dio + povećanje kamatne stope → <strong>AD ulijevo; padaju razina proizvodnje i razina cijena</strong>.<br>3) Keynesov dio + povećanje izvoza → <strong>AD udesno i razina proizvodnje raste</strong>.<br>4) Neelastična AS + veća izdvajanja za školstvo → AD udesno, <strong>rastu samo cijene, proizvodnja ista — odluka je neefikasna</strong>. ⚠ Nijedna od četiriju ponuđenih opcija u izvoru ne kaže to — sve su netočne (dvije tvrde rast proizvodnje, dvije pomak ulijevo). Na kolokviju napiši i obrazloži ispravan odgovor.<br>5) Rastuća AS + porast tečaja nacionalne valute (aprecijacija) → <strong>AD ulijevo; padaju proizvodnja i cijene — odluka je efikasna</strong> (u smislu Modela 4, ako je BDP trebalo smanjiti).<br>6) Keynesov dio + restriktivna monetarna politika → <strong>AD ulijevo i razina proizvodnje pada</strong>.<br>7) Klasični dio + ekspanzivna fiskalna politika → <strong>AD udesno i opća razina cijena raste</strong>.</div>' +
        '<div class="example-box"><strong>Vježba 3 (objasni i grafički prikaži):</strong><br>1) Klasični + povećanje osobne potrošnje → a) AD udesno, cijene rastu (Y0 isti).<br>2) Neoklasični + smanjenje investicija → b) AD ulijevo, padaju proizvodnja i cijene.<br>3) Keynesov + povećanje izvoza → c) AD udesno, proizvodnja raste (P0 = P1).<br>4) Keynesov + restriktivna monetarna politika → d) AD ulijevo, proizvodnja pada.<br>5) Klasični + povećanje količine novca → c) AD udesno, cijene rastu (Y0 = Y1).<br>6) Keynesov + povećanje dohodaka → c) AD udesno, proizvodnja raste.<br>7) Klasični + deprecijacija tečaja → c) AD udesno, cijene rastu.<br>8) Neelastični dio + aprecijacija tečaja → d) AD ulijevo, cijene padaju, proizvodnja ista.<br>9) Rastući dio + povećanje kamatne stope → b) AD ulijevo, padaju proizvodnja i cijene.</div>' +
        '<div class="tip-box"><strong>Elastičnost AS (vježba 3):</strong> savršeno elastična E = ∞ — i malo povećanje cijena drastično povećava BDP i ponudu; elastična E > 0 — svako povećanje cijena povećava BDP; savršeno neelastična E = 0 — puna zaposlenost, uz promjene cijena BDP ostaje isti.</div>' +
        '<div class="warning-box"><strong>Kontradikcija u vježbi 3 (sl. 4):</strong> ondje piše da je ekspanzivna vanjskotrgovinska politika „rast tečaja R (rast domaćih u odnosu na inozemne cijene)”, a restriktivna „pad tečaja”. To je suprotno tablici u istom slajdu i predavanju 3. <strong>Ispravno:</strong> ekspanzivna = deprecijacija/devalvacija (pad tečaja u terminologiji predavanja, pad domaćih cijena prema inozemnim, izvoz raste); restriktivna = aprecijacija/revalvacija. Tako i Priprema za 1. kolokvij.</div>' +

        '<h3>Makroekonomske teorije i ravnoteža</h3>' +
        '<h4>Klasični pristup</h4>' +
        '<ul>' +
        '<li><strong>Adam Smith</strong> (1723.–1790.), otac ekonomske znanosti, „Bogatstvo naroda” (1776.). Sljedbenici: J. B. Say, David Ricardo, T. R. Malthus, J. S. Mill, A. Marshall, A. C. Pigou.</li>' +
        '<li><strong>Temelj:</strong> država ima ograničenu ulogu i ne treba se uplitati u tržišna pitanja; „nevidljiva ruka” vodi slobodno tržište i omogućuje maksimalno društveno blagostanje.</li>' +
        '<li><strong>Sayov zakon:</strong> ponuda kreira vlastitu potražnju — ukupna kupovna moć jednaka je ukupnim dohocima i outputu; nema viška ni manjka, puna zaposlenost i stabilne cijene.</li>' +
        '<li>Cijene i plaće su <strong>fleksibilne</strong>, poremećaji kratkotrajni; AS je <strong>okomita</strong> na razini pune zaposlenosti.</li>' +
        '<li><strong>Zaključci:</strong> nema gubitaka ni neiskorištenih resursa — output je uvijek jednak potencijalnom; makroekonomska politika ne može utjecati na output i nezaposlenost — fiskalna i monetarna politika pomiču samo AD, dakle cijene; u središtu je <strong>novac</strong>; uloga države je <strong>stabilizirati količinu novca</strong> (i time AD), ostale politike nisu potrebne.</li>' +
        '</ul>' +
        '<h4>Kejnzijanski pristup</h4>' +
        '<ul>' +
        '<li><strong>John Maynard Keynes</strong> (1883.–1946.). Kriza 30-ih pokazala je nezaposlenost i BDP značajno ispod potencijalnog. „Opća teorija zaposlenosti, kamata i novca” (1936.). Paradigma: država makroekonomskom politikom treba utjecati na gospodarska kretanja.</li>' +
        '<li>Nova koncepcija <strong>agregatne potražnje</strong> (potrošnja i investicije); plaće i cijene nisu fleksibilne pa AS nije okomita nego <strong>vodoravna ili pozitivnog nagiba</strong>.</li>' +
        '<li><strong>Output raste dok raste AD</strong>, tj. dok postoje neiskorišteni resursi; ako AD pada, pada i BDP uz rast nezaposlenosti → država je dužna voditi politiku. Keynes podržava <strong>labavu fiskalnu i rigidnu monetarnu</strong> politiku.</li>' +
        '<li>Dominantna do 70-ih godina 20. st., kada se javljaju <strong>visoka nezaposlenost i visoka inflacija</strong> istodobno.</li>' +
        '</ul>' +
        '<h4>Nakon 1970-ih</h4>' +
        '<ul>' +
        '<li><strong>Neoklasična doktrina</strong> — temelj rasta u čvrstoj monetarnoj politici i slobodnom djelovanju tržišta.</li>' +
        '<li><strong>Teorija racionalnih očekivanja</strong> — potrošači odlučuju na temelju raspoloživih informacija.</li>' +
        '<li><strong>Teorija ekonomike ponude</strong> — Keynesovo poticanje potražnje vodilo je u inflaciju; rast proizvodnje treba poticati fiskalnom politikom, <strong>smanjivanjem poreza</strong> → rastu investicije i ponuda, što smanjuje cijene.</li>' +
        '<li><strong>Nova keynesijanska ekonomija</strong> — politika treba podjednako rješavati nezaposlenost i inflaciju.</li>' +
        '</ul>' +
        '<div class="warning-box"><strong>Česte greške:</strong> (1) promjena opće razine cijena <em>ne</em> pomiče AD — to je kretanje duž krivulje (pomiče ga promjena domaćih cijena <em>u odnosu na inozemne</em>, jer mijenja izvoz); (2) rast troškova pomiče AS, ne AD; (3) u klasičnom dijelu BDP se nikad ne mijenja; (4) „efikasno” u predavanju znači ekonomski opravdano s obzirom na cilj (rast BDP-a ili suzbijanje inflacije) — rast samo cijena je neefikasan; (5) osi: cijene na okomitoj, BDP na vodoravnoj.</div>'
    }
  },
  "m1ConsumptionSaving": {
    "name": "Potrošnja, štednja i multiplikator",
    "icon": "fa-cart-shopping",
    "color": "#d97706",
    "flashcards": [
      {
        "question": "Što je OSOBNA POTROŠNJA C i koliki joj je udio u BDP-u?",
        "answer": "Ukupna potrošnja svih kućanstava za finalna dobra i usluge (trajna, potrošna dobra, usluge) u razdoblju; 60–80 % BDP-a — najveća i najvažnija komponenta.",
        "explanation": "Rastuća je funkcija dohotka ili proizvodnje."
      },
      {
        "question": "Što je ŠTEDNJA?",
        "answer": "Dio dohotka koji nije potrošen: S = Y − C. Dohodak je primarna odrednica i potrošnje i štednje.",
        "explanation": "„Najvažnije luksuzno dobro je štednja” — bogati štede više, siromašni ne štede."
      },
      {
        "question": "Funkcija potrošnje u modelu Y = C + I?",
        "answer": "C = α + β·Y. α = autonomna potrošnja (neovisna o dohotku, odsječak na ordinati); β = granična sklonost potrošnji, 0 < β < 1.",
        "explanation": "Cilj: i α i β što veći → veća potrošnja i BDP."
      },
      {
        "question": "PROSJEČNA i GRANIČNA sklonost potrošnji?",
        "answer": "Prosječna = C/Y (koji se dio dohotka prosječno troši). Granična = ΔC/ΔY (koliko se potroši od dodatne jedinice dohotka; najviše 1).",
        "explanation": "Prema predavanju pozitivno je da su obje što veće."
      },
      {
        "question": "ELASTIČNOST POTROŠNJE na dohodak?",
        "answer": "εC,Y = β / (C/Y) — za koliko % poraste potrošnja kad dohodak poraste 1 %. Prema kolegiju pozitivno je da je što veća.",
        "explanation": "ε > 1 elastičan, ε < 1 neelastičan odnos."
      },
      {
        "question": "Funkcija štednje i njezini pokazatelji?",
        "answer": "S = Y − C = −α + (1 − β)·Y. Granična sklonost štednji 1 − β, prosječna S/Y, elastičnost εS,Y = (1 − β)/(S/Y) — sve poželjno što manje.",
        "explanation": "ΔC/ΔY + ΔS/ΔY = 1."
      },
      {
        "question": "Model jednostavne reprodukcije Y = C?",
        "answer": "Sve što se proizvede se i potroši: granična i prosječna sklonost potrošnji = 1, elastičnost = 1, nema štednje ni investicija — nema razvoja (zamišljeni model).",
        "explanation": "Povećanje dohotka za 100 → potrošnja +100."
      },
      {
        "question": "Načelo MULTIPLIKATORA?",
        "answer": "Svaka promjena autonomnog trošenja (potrošnja, investicije, državno trošenje, izvoz) ima višestruki (multiplikativni) učinak na agregatni output — u oba smjera.",
        "explanation": "Jedinično povećanje investicija povećava BDP za iznos multiplikatora."
      },
      {
        "question": "Formula investicijskog multiplikatora u modelu Y = C + I?",
        "answer": "Multiplikator = 1 / (1 − β) = 1 / granična sklonost štednji. β = 0,75 → 4; β = 0,8 → 5; β = 0,9 → 10.",
        "explanation": "Cilj: β što veći, multiplikator što veći."
      },
      {
        "question": "Kako se multiplikatorom otklanja BDP jaz?",
        "answer": "Potrebna promjena autonomnog trošenja = BDP jaz / multiplikator. Recesijski jaz → povećati (npr. investicije), inflacijski → smanjiti.",
        "explanation": "Jaz 500, multiplikator 4 → investicije +125."
      },
      {
        "question": "PARADOKS ŠTEDNJE?",
        "answer": "Veća sklonost štednji → manji multiplikator → isto povećanje autonomne potrošnje daje manji rast dohotka, pa na kraju i manju štednju.",
        "explanation": "Npr. kad ljudi zbog krize počnu više štedjeti."
      },
      {
        "question": "Teorija APSOLUTNOG dohotka (Keynes)?",
        "answer": "Potrošač određuje dio dohotka koji troši; udio potrošnje u dohotku opada s rastom dohotka (u kratkom roku prosječna sklonost veća od granične).",
        "explanation": "Kuznets (1946.): dugoročno C/Y ne opada nego je konstantna."
      },
      {
        "question": "Teorija RELATIVNOG dohotka?",
        "answer": "James Duesenberry (1949.): potrošnja ovisi o odnosu vlastitog dohotka i dohotka susjeda — „demonstracijski efekt” (imitiranje susjeda).",
        "explanation": "Uz to „ratchet” (zaporac) efekt: u recesiji potrošnja pada sporije nego što raste u boomu."
      },
      {
        "question": "Teorija PERMANENTNOG dohotka?",
        "answer": "Milton Friedman: potrošnja ovisi o permanentnom (očekivanom prosječnom) dohotku, a ne o tekućem; dohodak i potrošnja dijele se na permanentni i tranzitorni dio.",
        "explanation": "U boomu je ostvareni dohodak veći od permanentnog, u recesiji manji."
      },
      {
        "question": "Teorija ŽIVOTNOG CIKLUSA?",
        "answer": "Ando i Modigliani: potrošnja je funkcija očekivanog dohotka iz rada i imetka tijekom cijelog života. Mladi i stari troše više nego zarađuju, srednja dob štedi.",
        "explanation": "Što je veći udio mladih i starih, agregatna štednja je manja."
      }
    ],
    "quiz": [
      {
        "question": "Zadana je funkcija potrošnje C = 40 + 0,6Y. Pri dohotku 1000 potrošnja i štednja iznose:",
        "options": ["C = 640, S = 360", "C = 600, S = 400", "C = 640, S = 400", "C = 1040, S = −40"],
        "correct": 0
      },
      {
        "question": "Granična sklonost potrošnji u zemlji A iznosi 0,75. Točno je:",
        "options": ["Uz 1 jedinicu više dohotka potrošnja raste 0,75, štednja 0,25", "Uz 1 jedinicu više dohotka štednja raste 0,75, potrošnja 0,25", "Uz 1 jedinicu više dohotka potrošnja se smanji za 75 %", "Bilo bi ekonomski povoljnije da granična sklonost iznosi 0,6"],
        "correct": 0
      },
      {
        "question": "Granična sklonost potrošnji je 0,8. Investicijski multiplikator u modelu Y = C + I iznosi:",
        "options": ["5", "1,25", "0,2", "8"],
        "correct": 0
      },
      {
        "question": "Granična sklonost štednji je 0,25. Multiplikator je:",
        "options": ["4", "1,33", "0,25", "0,75"],
        "correct": 0
      },
      {
        "question": "Model: C = 0,75Y + 150, Y = C + I. Koliki je domaći proizvod uz investicije od 100?",
        "options": ["1000", "700", "400", "1150"],
        "correct": 0
      },
      {
        "question": "Isti model (C = 0,75Y + 150, I = 100, Y = 1000); potencijalni proizvod je 1500. Što treba učiniti?",
        "options": ["Recesijski jaz 500 → povećati investicije za 125", "Recesijski jaz 500 → povećati investicije za 500", "Inflacijski jaz 500 → smanjiti investicije za 125", "Recesijski jaz 500 → povećati investicije za 2000"],
        "correct": 0
      },
      {
        "question": "Isti model (Y = 1000); potencijalni proizvod je 800. Što treba učiniti?",
        "options": ["Inflacijski jaz 200 → smanjiti investicije za 50", "Recesijski jaz 200 → povećati investicije za 50", "Inflacijski jaz 200 → smanjiti investicije za 200", "Inflacijski jaz 200 → smanjiti investicije za 800"],
        "correct": 0
      },
      {
        "question": "C = 80 + 0,8Y, Y = C + I. Uz investicije od 500 domaći proizvod i osobna potrošnja su:",
        "options": ["Y = 2900, C = 2400", "Y = 2500, C = 2080", "Y = 900, C = 800", "Y = 2900, C = 2320"],
        "correct": 0
      },
      {
        "question": "C = 10 + 0,9Y. Pri dohotku 1000 prosječna sklonost potrošnji i elastičnost potrošnje na dohodak su:",
        "options": ["0,91 i 0,989", "0,90 i 1,000", "0,91 i 1,011", "0,09 i 1,111"],
        "correct": 0
      },
      {
        "question": "Elastičnost potrošnje na dohodak iznosi 2,5. Točno je:",
        "options": ["Uz +1 % dohotka potrošnja raste 2,5 % — elastičan odnos", "Uz +1 % dohotka potrošnja pada 2,5 % — elastičan odnos", "Uz +1 % dohotka potrošnja raste 2,5 % — neelastičan odnos", "Uz +1 % dohotka potrošnja raste 0,4 % — neelastičan odnos"],
        "correct": 0
      },
      {
        "question": "Koja je tvrdnja o sklonostima i multiplikatoru točna?",
        "options": ["Što je granična sklonost štednji manja, to je multiplikator veći", "Zbroj granične sklonosti potrošnji i štednji je 0,5", "Pozitivno je da štednja raste brže od potrošnje", "Ako je granična sklonost štednji 0,2, granična sklonost porezima je 0,3"],
        "correct": 0
      },
      {
        "question": "Multiplikator neke zemlje iznosi 5. Koja je tvrdnja točna?",
        "options": ["Ako se investicije smanje za 1 jedinicu, BDP se smanji za 5 jedinica", "Ako se investicije povećaju za 10 jedinica, BDP poraste za 60 jedinica", "U recesijskom jazu pozitivno je da je multiplikator što manji", "U inflacijskom jazu pozitivno je da je multiplikator što veći"],
        "correct": 0
      },
      {
        "question": "U privredi je recesijski BDP jaz, a multiplikator je veći od 1. Investicije porastu za 100. Što je točno?",
        "options": ["BDP raste za više od 100; poželjan je veći multiplikator", "BDP raste točno za 100; multiplikator ne utječe na rast", "BDP raste za manje od 100; poželjan je manji multiplikator", "BDP treba smanjiti; poželjan je manji multiplikator"],
        "correct": 0
      },
      {
        "question": "Što opisuje paradoks štednje?",
        "options": ["Veća sklonost štednji smanjuje multiplikator, pa i dohodak i štednju", "Veća sklonost štednji povećava multiplikator, a time i BDP", "Veća štednja uvijek povećava investicije i dohodak u kratkom roku", "Štednja i potrošnja uvijek rastu istom stopom kao dohodak"],
        "correct": 0
      },
      {
        "question": "Tko je autor teorije relativnog dohotka i koji efekt ističe?",
        "options": ["James Duesenberry — demonstracijski efekt", "Milton Friedman — demonstracijski efekt", "Ando i Modigliani — ratchet efekt", "J. M. Keynes — efekt permanentnog dohotka"],
        "correct": 0
      },
      {
        "question": "Prema teoriji permanentnog dohotka potrošnja u dugom roku ovisi o:",
        "options": ["Permanentnom dohotku", "Isključivo tekućem dohotku", "Dohotku svojih susjeda", "Visini kamatne stope"],
        "correct": 0
      },
      {
        "question": "Prema teoriji životnog ciklusa tipičan potrošač:",
        "options": ["Na početku i kraju života troši više nego zarađuje", "Cijeli život troši točno onoliko koliko zarađuje", "Najviše štedi u mladosti, a najmanje u srednjoj dobi", "Troši isključivo iz tekućeg dohotka, bez imetka"],
        "correct": 0
      },
      {
        "question": "Kuznetsova istraživanja (1946.) pokazala su da je u dugom roku:",
        "options": ["Granična sklonost potrošnji jednaka je prosječnoj (C/Y konstantna)", "Udio potrošnje u dohotku stalno opada s rastom dohotka", "Granična sklonost potrošnji veća je od 1 u svim razdobljima", "Štednja je dugoročno jednaka nuli, a potrošnja dohotku"],
        "correct": 0
      },
      {
        "question": "Što opisuje „ratchet” (zaporac) efekt?",
        "options": ["U recesiji potrošnja opada sporije nego što raste u boomu", "U recesiji potrošnja opada brže nego što pada dohodak", "Potrošnja raste samo kada raste kamatna stopa", "U recesiji štednja raste brže nego što pada dohodak"],
        "correct": 0
      },
      {
        "question": "U modelu jednostavne reprodukcije Y = C vrijedi:",
        "options": ["Granična i prosječna sklonost potrošnji jednake su 1", "Granična sklonost potrošnji je 0,5, a štednji 0,5", "Štednja je jednaka investicijama i veća od nule", "Multiplikator je 1/(1 − β) uz 0 < β < 1"],
        "correct": 0
      },
      {
        "question": "C = 60 + 0,8Y. Prosječna sklonost štednji pri dohotku 300 iznosi:",
        "options": ["0,0", "0,2", "0,8", "−0,2"],
        "correct": 0
      },
      {
        "question": "Autonomna potrošnja 130, granična sklonost potrošnji 0,8, investicije 300, potencijalni proizvod 1500. Što treba učiniti?",
        "options": ["Y = 2150 → inflacijski jaz 650 → smanjiti investicije za 130", "Y = 2150 → recesijski jaz 650 → povećati investicije za 130", "Y = 1500 → nema jaza", "Y = 2150 → inflacijski jaz 650 → smanjiti investicije za 650"],
        "correct": 0
      },
      {
        "question": "C = 10 + 0,9Y, investicije 500, potencijalni proizvod 5500. Što treba učiniti?",
        "options": ["Y = 5100 → recesijski jaz 400 → povećati investicije za 40", "Y = 5100 → recesijski jaz 400 → povećati investicije za 400", "Y = 5100 → inflacijski jaz 400 → smanjiti investicije za 40", "Y = 510 → recesijski jaz 4990"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Dio potrošnje neovisan o dohotku zove se _______ potrošnja.",
        "answer": "autonomna",
        "hint": "α u funkciji C = α + βY."
      },
      {
        "sentence": "Zbroj granične sklonosti potrošnji i granične sklonosti štednji iznosi _______.",
        "answer": "1",
        "hint": "Upiši brojku."
      },
      {
        "sentence": "Investicijski multiplikator je recipročna vrijednost granične sklonosti _______.",
        "answer": "štednji",
        "hint": "1 / (1 − β)."
      },
      {
        "sentence": "Ako je C = 40 + 0,6Y, funkcija štednje glasi S = −40 + _______Y.",
        "answer": "0,4",
        "hint": "1 − β, decimalni zarez."
      },
      {
        "sentence": "Teoriju permanentnog dohotka razvio je Milton _______.",
        "answer": "Friedman",
        "hint": "Prezime."
      },
      {
        "sentence": "Učinak potrošnje koji potječe od imitiranja susjeda naziva se _______ efekt.",
        "answer": "demonstracijski",
        "hint": "Duesenberry."
      },
      {
        "sentence": "Investicije agregatnom potražnjom utječu na proizvodnju u _______ roku, a agregatnom ponudom u _______ roku.",
        "answer": "kratkom",
        "answers": ["kratkom", "dugom"],
        "hint": "Dvije praznine."
      }
    ],
    "learn": {
      "title": "Potrošnja, štednja i multiplikator",
      "content":
        '<h3>Osobna potrošnja C</h3>' +
        '<p><strong>Osobna potrošnja kućanstava</strong> iskazuje se u novcu: ukupna potrošnja svih kućanstava u godini (kvartalu, mjesecu) za finalna dobra i usluge — trajna potrošna dobra (predavanje navodi gradnju privatne kuće), potrošna dobra (namirnice, odjeća) i usluge (zdravstvene). Čini <strong>najveći udio BDP-a</strong> svih zemalja, <strong>60–80 %</strong>, najvažnija je za kretanje BDP-a i <strong>rastuća je funkcija dohotka</strong> ili proizvodnje.</p>' +
        '<p><strong>Štednja</strong> je dio dohotka koji nije potrošen (dohodak − potrošnja). Predavanje: „od svih dobara najvažnije luksuzno dobro je štednja” — bogati štede više, siromašni ne štede. <strong>Dohodak je primarna odrednica i potrošnje i štednje</strong>; kad dohodak raste, rastu obje, ali potrošnja brže (vježba 4).</p>' +
        '<div class="example-box"><strong>Kućanstvo koje dohodak dijeli samo na potrošnju i štednju (USD):</strong><br><table><tr><th></th><th>Raspoloživi dohodak</th><th>Potrošnja</th><th>Neto štednja</th></tr><tr><td>A</td><td>24 000</td><td>24 110</td><td>−110</td></tr><tr><td>B</td><td>25 000</td><td>25 000</td><td>0</td></tr><tr><td>C</td><td>26 000</td><td>25 850</td><td>+150</td></tr><tr><td>D</td><td>27 000</td><td>26 600</td><td>+400</td></tr><tr><td>E</td><td>28 000</td><td>27 240</td><td>+760</td></tr><tr><td>F</td><td>29 000</td><td>27 830</td><td>+1 170</td></tr><tr><td>G</td><td>30 000</td><td>28 360</td><td>+1 640</td></tr></table>Ispod 25 000 kućanstvo troši više nego što zarađuje (smanjuje štednju); u točki B sav dohodak se potroši; s rastom dohotka štednja raste sve brže — viši dohodak, veći udio štednje.</div>' +

        '<h4>Četiri modela gospodarstva</h4>' +
        '<p>Definicija i izvođenje funkcije potrošnje ovise o modelu: <strong>I.</strong> Y = C — jednostavna reprodukcija · <strong>II.</strong> Y = C + I — potrošnja i investicije (štednja) · <strong>III.</strong> Y = C + I + G — s javnom potrošnjom · <strong>IV.</strong> Y = C + I + G + E − U — otvoreno gospodarstvo.</p>' +
        '<ul>' +
        '<li><strong>Model jednostavne reprodukcije Y = C:</strong> C = f(Y); povećanje dohotka za 100 → potrošnja +100; granična sklonost potrošnji = 1, prosječna C/Y = 1, elastičnost = 1/1 = 1; nema investicija ni štednje; uvijek se reproducira ista proizvodnja i potrošnja — <strong>nema razvoja</strong>, zamišljeni model. Grafički: pravac Y = C (ΔC = ΔY).</li>' +
        '</ul>' +

        '<h3>Model Y = C + I: funkcija potrošnje</h3>' +
        '<div class="formula-box">\\[ C = \\alpha + \\beta Y \\]\\( \\alpha \\) = <strong>autonomna potrošnja</strong> (autonomna sklonost potrošnji) — dio potrošnje neovisan o dohotku, odsječak na ordinati; cilj: što veća.<br>\\( \\beta \\) = <strong>granična sklonost potrošnji</strong> — dio potrošnje ovisan o dohotku, \\( 0 &lt; \\beta &lt; 1 \\); cilj: što veća.<br><br>Prosječna sklonost potrošnji \\( = \\frac{C}{Y} \\) · granična \\( = \\frac{\\Delta C}{\\Delta Y} \\) · elastičnost potrošnje na dohodak \\( \\varepsilon_{C,Y} = \\frac{\\beta}{C/Y} \\)</div>' +
        '<p><strong>Crtanje:</strong> C na okomitoj, Y na vodoravnoj osi; za C = 50 + 0,80Y pravac počinje u 50 na ordinati; kad Y poraste za 100, C poraste za 80 (\\( \\Delta C / \\Delta Y = 0{,}8 \\)). <strong>Nagib:</strong> što je β veća (npr. s 0,5 na 0,7), to je funkcija potrošnje strmija.</p>' +
        '<p><strong>Tumačenje C = 50 + 0,8Y:</strong> α = 50 je potrošnja koja ne ovisi o dohotku; β = 0,8 znači da se 80 % dodatnog dohotka potroši, a 20 % uštedi — kad dohodak poraste 1 jedinicu, potrošnja raste 0,8, a štednja 0,2 jedinice. Za rast je pozitivno da se što više troši, a što manje štedi, jer to generira brži rast.</p>' +
        '<ul>' +
        '<li><strong>Prosječna sklonost potrošnji C/Y</strong> — koji se dio dohotka prosječno troši; pozitivno što veća.</li>' +
        '<li><strong>Granična sklonost potrošnji ΔC/ΔY</strong> — kako potrošnja reagira na promjenu dohotka, dodatni iznos potrošen od dodatne jedinice dohotka; pozitivno što veća, najviše 1.</li>' +
        '<li><strong>Elastičnost potrošnje na dohodak</strong> — odnos granične i prosječne sklonosti; pokazuje za koliko % raste C kad Y raste 1 %. Npr. 2,5 → potrošnja +2,5 % uz +1 % dohotka (elastičan odnos). Prema predavanju pozitivno je da je što veća.</li>' +
        '</ul>' +
        '<h4>Funkcija štednje</h4>' +
        '<div class="formula-box">U modelu Y = C + I štednja je jednaka investicijama: \\( Y = C + I = C + S \\Rightarrow S = I \\)\\[ S = Y - C = Y - (\\alpha + \\beta Y) = -\\alpha + (1 - \\beta) Y \\]Granična sklonost štednji \\( = 1 - \\beta = \\frac{\\Delta S}{\\Delta Y} \\) · prosječna \\( = \\frac{S}{Y} \\) · elastičnost \\( \\varepsilon_{S,Y} = \\frac{1 - \\beta}{S/Y} \\) · \\( \\frac{\\Delta C}{\\Delta Y} + \\frac{\\Delta S}{\\Delta Y} = 1 \\)</div>' +
        '<p>Za štednju je prema kolegiju pozitivno da su prosječna, granična sklonost i elastičnost <strong>što manje</strong> (graf: S = −50 + 0,20Y počinje u −50).</p>' +
        '<div class="example-box"><strong>Granična sklonost potrošnji i štednji iz tablice:</strong><br><table><tr><th></th><th>Dohodak</th><th>C</th><th>ΔC/ΔY</th><th>S</th><th>ΔS/ΔY</th></tr><tr><td>A</td><td>15 000</td><td>15 400</td><td>—</td><td>−400</td><td>—</td></tr><tr><td>B</td><td>17 000</td><td>17 000</td><td>1600/2000 = 0,80</td><td>0</td><td>400/2000 = 0,20</td></tr><tr><td>C</td><td>19 000</td><td>18 500</td><td>1500/2000 = 0,75</td><td>500</td><td>0,25</td></tr><tr><td>D</td><td>21 000</td><td>19 700</td><td>1200/2000 = 0,60</td><td>1 300</td><td>0,40</td></tr><tr><td>E</td><td>23 000</td><td>20 800</td><td>1100/2000 = 0,55</td><td>2 200</td><td>0,45</td></tr></table>S rastom dohotka granična sklonost potrošnji opada, a štednji raste; u svakom retku zbroj je 1.</div>' +

        '<h3>Investicije i multiplikator</h3>' +
        '<p><strong>Dvojak utjecaj investicija:</strong> agregatnom <em>ponudom</em> — veće investicije povećavaju kapitalnu opremljenost rada, proizvodnju, AS i nacionalni dohodak; agregatnom <em>potražnjom</em> — investicijska potrošnja važna je sastavnica AD i njezina promjena <strong>višestruko</strong> utječe na BDP. <strong>Bitno razlikovati:</strong> investicije agregatnom potražnjom utječu na proizvodnju u <strong>kratkom</strong>, a agregatnom ponudom u <strong>dugom</strong> roku.</p>' +
        '<p><strong>Načelo multiplikatora:</strong> svaka promjena <strong>autonomnog</strong> trošenja koja povećava AD (osobna potrošnja, investicije, državno trošenje, izvoz) ima multiplikativni učinak na agregatni output. Jedinično povećanje investicija povećava domaći proizvod za iznos multiplikatora, a jedinično smanjenje ga smanjuje za isti iznos — <strong>djeluje u oba smjera</strong>.</p>' +
        '<div class="formula-box">\\[ \\text{Investicijski multiplikator} = \\frac{1}{1 - \\beta} = \\frac{1}{1 - \\frac{\\Delta C}{\\Delta Y}} = \\frac{1}{\\Delta S / \\Delta Y} \\qquad \\Delta Y = \\text{multiplikator} \\cdot \\Delta I \\]</div>' +
        '<div class="example-box"><strong>Kako multiplikator „radi” (C = 50 + 0,75Y, ΔI = 100 u 1. razdoblju):</strong><br><table><tr><th>Razdoblje</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>…∞</th></tr><tr><td>ΔY</td><td>100</td><td>75</td><td>56,25</td><td>42,19</td><td>31,64</td><td>23,73</td><td>17,80</td><td>Σ = 400</td></tr><tr><td>ΔC</td><td>75</td><td>56,25</td><td>42,19</td><td>31,64</td><td>23,73</td><td>17,80</td><td>13,35</td><td>Σ = 300</td></tr></table>Nakon 7 razdoblja ΣΔY = 346,61; u beskonačnosti 100 · 1/(1 − 0,75) = 400, od čega je 300 dodatna potrošnja.<br><strong>BITNO 1–4 iz predavanja:</strong> rast investicija od 100 povećava BDP odmah za 100, ali kroz vrijeme sigurno za više; što je povećanje veće, ekonomija je propulzivnija i efikasnija; multiplikator 2 → BDP +200, multiplikator 5 → +500; <strong>isti učinak vrijedi i kad investicije padaju</strong>. Cilj: β što veći → multiplikator što veći.</div>' +
        '<h4>Primjena na BDP jaz</h4>' +
        '<ul>' +
        '<li><strong>Recesijski jaz</strong> (Y &lt; Ymax): povećati neku komponentu AD (npr. autonomne investicije) za \\( \\frac{Y_{max} - Y}{\\text{multiplikator}} \\).</li>' +
        '<li><strong>Inflacijski jaz</strong> (Y &gt; Ymax): smanjiti komponentu AD za \\( \\frac{Y - Y_{max}}{\\text{multiplikator}} \\).</li>' +
        '<li>Cilj: izjednačiti ravnotežni i potencijalni proizvod.</li>' +
        '</ul>' +
        '<p><strong>Paradoks štednje:</strong> što je veća granična sklonost štednji, to je manji multiplikator; manji multiplikator znači da će isto povećanje autonomne potrošnje u nepotpunoj zaposlenosti dati manji rast dohotka — pa i štednje. Npr. kad se zbog neizvjesnosti krize poveća sklonost štednji, iz istih autonomnih investicija rezultira manji dohodak i posljedično manja štednja.</p>' +

        '<h3>Riješeni zadaci</h3>' +
        '<div class="example-box"><strong>Primjer 1 (Predavanje 4):</strong> C = 40 + 0,6Y.<br>A) \\( C = 40 + 0{,}6 \\cdot 1000 = 640 \\) → 640 se potroši, 360 uštedi.<br>B) β = 0,6: povećanje dohotka za 1 jedinicu → 0,6 jedinica potrošnje i 0,4 štednje.<br>C) Elastičnost pri Y = 1000: \\( \\frac{0{,}6}{(40 + 600)/1000} = 0{,}9375 \\); pri Y = 500: \\( \\frac{0{,}6}{(40 + 300)/500} = 0{,}88 \\) → smanjenje dohotka smanjuje elastičnost potrošnje.<br>D) \\( S = Y - 40 - 0{,}6Y = -40 + 0{,}4Y \\).<br>E) \\( S(1000) = -40 + 400 = 360 \\) (C = 640).<br>F) Granična sklonost štednji 0,4.<br>G) \\( \\varepsilon_{S,Y} = \\frac{0{,}4}{(-40 + 400)/1000} = 1{,}1111 \\).</div>' +
        '<div class="example-box"><strong>Primjer 2 (Predavanje 4):</strong> C = 0,75Y + 150, Y = C + I.<br>A) \\( Y = 0{,}75Y + 150 + I \\) → \\( 0{,}25Y = 150 + I \\) → \\( Y = 600 + 4I \\).<br>B) Multiplikator = 1/(1 − 0,75) = <strong>4</strong>: investicije +1 → proizvodnja +4.<br>C) \\( S = Y - 0{,}75Y - 150 = -150 + 0{,}25Y \\).<br>D) I = 100 → \\( Y = 600 + 400 = 1000 \\).<br>E) \\( C = 0{,}75(600 + 4I) + 150 = 600 + 3I = 900 \\); S = 1000 − 900 = 100 = I (obilježje modela).<br>F) Ymax = 1500 → <strong>recesijski jaz 500</strong> (neiskorišteni resursi) → ekspanzivne mjere; ΔI = 500/4 = <strong>125</strong>.<br>G) Ymax = 800 → <strong>inflacijski jaz 200</strong> → restriktivne mjere; ΔI = −200/4 = <strong>−50</strong>.</div>' +
        '<div class="example-box"><strong>Vježba 4, zad. 1:</strong> C = 60 + 0,80Y. a) β = 0,80 (80 % dodatne jedinice se potroši), 1 − β = 0,20. b) \\( S = 0{,}2Y - 60 \\). c) \\( S/Y = (0{,}2 \\cdot 300 - 60)/300 = 0 \\) — pri dohotku 300 sve se potroši.<br><strong>Zad. 2:</strong> C = 80 + 0,8Y. a) \\( 0{,}2Y = 80 + I \\) → \\( Y = 400 + 5I \\); \\( C = 80 + 0{,}8(400 + 5I) = 400 + 4I \\). b) Multiplikator 5. c) I = 500 → Y = 2900, C = 2400. d) Ymax = 900 → inflacijski jaz 2000 → \\( 2000 = 5 \\cdot \\Delta I \\) → investicije smanjiti za <strong>400</strong>.<br><strong>Zad. 3:</strong> C = 10 + 0,9Y. e) β = 0,9. f) C/Y = (10 + 900)/1000 = 0,91. g) ε = 0,9/0,91 = 0,9890 &lt; 1 → neelastičan odnos. h) S = 0,1Y − 10. i) 1 − β = 0,1. j) S/Y = 90/1000 = 0,09. k) \\( \\varepsilon_S = 0{,}1/0{,}09 = 1{,}1111 \\). l) Multiplikator 10. m) \\( 0{,}1Y = 10 + I \\) → Y = 100 + 10I → uz I = 500, <strong>Y = 5100</strong>. n) Ymax = 5500 → recesijski jaz 400 → investicije povećati za 400/10 = <strong>40</strong>.</div>' +
        '<div class="example-box"><strong>Zadatak za vježbu (u izvoru bez rješenja):</strong> α = 130, β = 0,80, model Y = C + I.<br>a) C = 130 + 0,8Y (pravac iz 130 na ordinati, nagib 0,8).<br>b) Pri Y = 1200: C = 1090, C/Y = 0,9083 → ε = 0,8/0,9083 = <strong>0,88</strong> (neelastičan odnos).<br>c) S = −130 + 0,2Y (pravac iz −130, nagib 0,2).<br>d) Pri Y = 1000: S = 70 → S/Y = <strong>0,07</strong>.<br>e) \\( 0{,}2Y = 130 + I \\) → Y = 650 + 5I → uz I = 300, <strong>Y = 2150</strong>.<br>f) Multiplikator 1/0,2 = <strong>5</strong>: investicije +1 → BDP +5.<br>g) Ymax = 1500 &lt; 2150 → <strong>inflacijski jaz 650</strong> → investicije smanjiti za 650/5 = <strong>130</strong>.</div>' +

        '<h3>Teorije funkcije potrošnje</h3>' +
        '<p>Zajedničko svim teorijama: osobna potrošnja je, ceteris paribus, funkcija <strong>raspoloživog dohotka</strong> (osobna primanja umanjena za transferne rashode stanovništva, uglavnom izravne poreze). Uz tekući dohodak na potrošnju djeluje i akumulirani imetak — realni (nekretnine, trajna dobra) ili financijski (gotovina, depoziti, vrijednosnice).</p>' +
        '<table><tr><th>Teorija</th><th>Autor</th><th>Bit</th></tr>' +
        '<tr><td><strong>Apsolutnog dohotka</strong></td><td>J. M. Keynes</td><td>potrošač određuje dio dohotka koji troši; udio potrošnje u dohotku opada s rastom dohotka (raste udio štednje); definirao prosječnu i graničnu sklonost; u kratkom roku prosječna sklonost veća od granične. <strong>Kuznets</strong> (1946., podaci 1869.–1938.): dugoročno je granična = prosječnoj, funkcija prolazi kroz ishodište, C/Y konstantna — suprotno teoriji (objašnjenja: migracija selo–grad, promjena dobne strukture, akumulacija bogatstva)</td></tr>' +
        '<tr><td><strong>Relativnog dohotka</strong></td><td>James Duesenberry (1949.)</td><td>potrošnja ovisi o odnosu vlastitog dohotka i dohotka susjeda — <strong>demonstracijski efekt</strong>; osobe s nižim dohotkom imaju veću prosječnu sklonost potrošnji; ako drugima dohodak raste, a meni ne, povećat ću udio potrošnje da sačuvam relativni standard; <strong>ratchet (zaporac) efekt</strong>: u recesiji potrošnja opada sporije nego što raste u boomu — privreda ne sklizne potpuno natrag</td></tr>' +
        '<tr><td><strong>Permanentnog dohotka</strong></td><td>Milton Friedman</td><td>egzogena varijabla je <strong>permanentni</strong> (očekivani prosječni) dohodak umjesto tekućeg; dohodak i potrošnja dijele se na permanentni i tranzitorni dio; dugoročno potrošnja ovisi o permanentnom dohotku; u boomu je ostvareni dohodak veći od permanentnog, u recesiji manji (aktivna 1980-ih i 1990-ih)</td></tr>' +
        '<tr><td><strong>Životnog ciklusa</strong></td><td>Ando i Modigliani</td><td>potrošnja cijelog života funkcija je očekivanog dohotka iz rada i imetka tijekom života; potrošač maksimizira blagostanje uz uvjet da sadašnja vrijednost potrošnje = sadašnja vrijednost dohotka; na početku i kraju života troši više nego zarađuje, u sredini štedi; što je veći udio mladih i/ili starih, agregatna štednja je manja; veća produktivnost sadašnjih aktivnih → raste nacionalna štednja</td></tr>' +
        '</table>' +
        '<p><strong>Sažetak:</strong> funkcija potrošnje veže potrošnju s raspoloživim dohotkom, funkcija štednje štednju s raspoloživim dohotkom; ušteđeno je raspoloživo za investicije, a investicije su pogonska snaga dugoročnog rasta. Potrošnja i štednja ključne su za razumijevanje rasta i konjunkturnih ciklusa.</p>' +
        '<div class="tip-box"><strong>Iz Pripreme za 1. kolokvij:</strong> autonomna i granična potrošnja trebaju biti što veće da bi C i BDP bili što veći · što je granična sklonost potrošnji veća (bolje!), multiplikator je veći (bolje!) · što je granična sklonost štednji manja (bolje!), multiplikator je veći · pozitivno je da potrošnja raste brže od štednje · ako je MPC 0,6, MPS je 0,4 · u recesijskom jazu poželjan je veći, u inflacijskom manji multiplikator.</div>' +
        '<div class="warning-box"><strong>Česte greške:</strong> (1) multiplikator se dijeli s graničnom sklonošću <em>štednji</em>, ne potrošnji (1/0,75 = 1,33 je pogrešno); (2) potrebna promjena investicija = jaz / multiplikator, ne jaz · multiplikator; (3) elastičnost od 2,5 je koeficijent (2,5 %), nije „2,5 % elastičnosti”; (4) S = I vrijedi samo u modelu Y = C + I; (5) prosječna sklonost se računa za zadani Y — prvo izračunaj C ili S.</div>'
    }
  },

  "m1Investment": {
    "name": "Investicije, kamatnjak i odabir projekata",
    "icon": "fa-industry",
    "color": "#b45309",
    "flashcards": [
      {
        "question": "Što znači INVESTIRATI?",
        "answer": "Transformirati ekonomska dobra u oblik koji omogućava povećanje dohotka.",
        "explanation": "Investicije pokreću akumulaciju kapitala i dugoročni rast."
      },
      {
        "question": "Investicije u najširem, širem, užem i najužem smislu?",
        "answer": "Najšire: sva ulaganja materijalnih i novčanih sredstava (i u vrijednosne papire). Šire: dio BDP-a uložen u fiksne i opticajne fondove. Uže: stalna i tekuća imovina. Najuže: samo stalna imovina.",
        "explanation": "Predavanje 4."
      },
      {
        "question": "Dvojaka uloga investicija?",
        "answer": "U kratkom roku djeluju na proizvodnju i zaposlenost preko AGREGATNE POTRAŽNJE, a u dugom roku preko AGREGATNE PONUDE.",
        "explanation": "Investicije vode akumulaciji kapitala i rastu potencijalnog proizvoda."
      },
      {
        "question": "O čemu ovise investicijske odluke?",
        "answer": "1) potražnji za proizvodnjom koju nova investicija proizvodi · 2) kamatnjaku i porezima (trošak investiranja) · 3) očekivanjima poduzeća o stanju privrede.",
        "explanation": "Poduzeća investiraju kad očekuju da će prihod biti veći od troška."
      },
      {
        "question": "Investicije i kamatnjak?",
        "answer": "I = f(r), dI/dr < 0 — investicije su OPADAJUĆA funkcija (nominalnog) kamatnjaka, a rastuća funkcija očekivane stope inflacije.",
        "explanation": "Realni kamatnjak = nominalni − očekivana inflacija."
      },
      {
        "question": "Krivulja granične učinkovitosti investicija?",
        "answer": "Pokazuje učinkovitost dodatnih investicija; ima negativan nagib jer s rastom investicija njihova učinkovitost pada. Poduzetnik investira do točke u kojoj je stopa prinosa jednaka kamatnoj stopi.",
        "explanation": "Jednaka je krivulji granične efikasnosti kapitala kad su troškovi kapitalnih dobara konstantni."
      },
      {
        "question": "Metoda SADAŠNJE VRIJEDNOSTI (SV)?",
        "answer": "SV = R0 + R1/(1+r) + … + Rn/(1+r)^n − T. Opravdani su projekti sa SV > 0; između više projekata bira se onaj s većom SV.",
        "explanation": "Ri = dohodak u razdoblju i, T = trošak projekta, r = kamatna stopa."
      },
      {
        "question": "INTERNA STOPA RENTABILNOSTI (granična efikasnost investicija)?",
        "answer": "Kamatnjak j uz koji je sadašnja vrijednost neto dohotka projekta jednaka nuli. Opravdani su projekti s j > r (tržišni kamatnjak).",
        "explanation": "Ako se SV i IRR razlikuju, rangira se prema sadašnjoj vrijednosti."
      }
    ],
    "quiz": [
      {
        "question": "Kakva je funkcija investicija prema kamatnjaku?",
        "options": ["Opadajuća — viši kamatnjak, manje investicije", "Rastuća — viši kamatnjak, veće investicije", "Konstantna — investicije ne ovise o kamatnjaku", "Opadajuća — ali samo prema očekivanoj inflaciji"],
        "correct": 0
      },
      {
        "question": "Kako se prema predavanju sagledava realni kamatnjak?",
        "options": ["Nominalni kamatnjak minus očekivana inflacija", "Nominalni kamatnjak plus očekivana inflacija", "Nominalni kamatnjak podijeljen s BDP-om", "Kamatnjak središnje banke minus porezi"],
        "correct": 0
      },
      {
        "question": "Investicije su prema predavanju RASTUĆA funkcija:",
        "options": ["Očekivane inflacije", "Nominalnog kamatnjaka", "Poreza na dobit", "Troškova investiranja"],
        "correct": 0
      },
      {
        "question": "Uz danu kamatnu stopu poduzetnik investira do točke u kojoj je:",
        "options": ["Stopa prinosa jednaka kamatnoj stopi", "Stopa prinosa dvostruko veća od kamatne", "Kamatna stopa jednaka stopi inflacije", "Investicija jednaka štednji kućanstava"],
        "correct": 0
      },
      {
        "question": "Prema metodi sadašnje vrijednosti projekt je ekonomski opravdan ako je:",
        "options": ["SV > 0", "SV < 0", "SV = trošku projekta", "SV manja od kamatne stope"],
        "correct": 0
      },
      {
        "question": "Interna stopa rentabilnosti je:",
        "options": ["Kamatnjak uz koji je SV neto dohotka projekta nula", "Tržišna kamatna stopa na dan početka projekta", "Stopa inflacije uz koju projekt postaje neisplativ", "Omjer ukupnog dohotka i ukupnog troška projekta"],
        "correct": 0
      },
      {
        "question": "Prema metodi interne stope rentabilnosti opravdani su projekti za koje vrijedi:",
        "options": ["j > r", "j < r", "j = 0", "j = r_p"],
        "correct": 0
      },
      {
        "question": "Metode sadašnje vrijednosti i interne stope rentabilnosti daju različit poredak projekata. Što je opravdanije?",
        "options": ["Rangirati prema sadašnjoj vrijednosti", "Rangirati prema internoj stopi rentabilnosti", "Odabrati projekt s najmanjim troškom", "Odabrati projekt s najdužim trajanjem"],
        "correct": 0
      },
      {
        "question": "Projekt: trošak 100 000 EUR, prinosi 10 000 (0.), 20 000 (1.), 40 000 (2.) i 50 000 EUR (3. godina), kamatna stopa 3,5 %. Sadašnja vrijednost je:",
        "options": ["≈ 11 761 EUR — ulaganje je isplativo", "≈ −11 761 EUR — ulaganje nije isplativo", "20 000 EUR — isplativo", "≈ 1 761 EUR — isplativo"],
        "correct": 0
      },
      {
        "question": "Tržišna kamatna stopa je 4 %. Koja je odluka investitora racionalna?",
        "options": ["Odabrati projekte s internom stopom rentabilnosti većom od 4 %", "Uložiti u projekte čija je sadašnja vrijednost negativna", "Odabrati projekte s internom stopom rentabilnosti manjom od 4 %", "Ne investirati dok tržišna kamatna stopa ne padne na 0 %"],
        "correct": 0
      },
      {
        "question": "Kamatna stopa smanji se s 4 % na 3 %. Što se prema modelu događa?",
        "options": ["Investicije rastu i BDP raste", "Investicije padaju i BDP pada", "Investicije i BDP se ne mijenjaju", "Raste samo štednja, BDP pada"],
        "correct": 0
      },
      {
        "question": "Dvojaka uloga investicija znači da one:",
        "options": ["Kratkoročno djeluju preko AD, dugoročno preko AS", "Kratkoročno djeluju preko AS, dugoročno preko AD", "I kratkoročno i dugoročno djeluju samo na cijene", "I kratkoročno i dugoročno djeluju samo preko uvoza"],
        "correct": 0
      },
      {
        "question": "Investicije u NAJUŽEM smislu su:",
        "options": ["Samo ulaganja u stalnu imovinu", "Ulaganja u stalnu i tekuću imovinu", "Sva ulaganja materijalnih i novčanih sredstava, uključujući vrijednosne papire", "Dio BDP-a uložen u fiksne i opticajne fondove"],
        "correct": 0
      },
      {
        "question": "Kako izgleda krivulja potražnje za investicijama?",
        "options": ["r na okomitoj, I na vodoravnoj osi; krivulja opada", "I na okomitoj, r na vodoravnoj osi; krivulja raste", "r na okomitoj, I na vodoravnoj osi; krivulja raste", "Vodoravna krivulja na razini tržišne kamatne stope"],
        "correct": 0
      },
      {
        "question": "Kada poduzeća kupuju kapitalna dobra?",
        "options": ["Kad očekuju da će prihod biti veći od troškova investiranja", "Kad kamatne stope rastu, jer je tada štednja skuplja", "Samo kad država to zatraži ili subvencionira", "Kad očekuju pad potražnje za svojim proizvodima"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Investicije su _______ funkcija kamatnjaka.",
        "answer": "opadajuća",
        "hint": "dI/dr < 0."
      },
      {
        "sentence": "Svi projekti čija je sadašnja vrijednost veća od _______ ekonomski su opravdani.",
        "answer": "0",
        "hint": "Upiši brojku."
      },
      {
        "sentence": "Interna stopa rentabilnosti je kamatnjak uz koji je sadašnja vrijednost neto dohotka projekta jednaka _______.",
        "answer": "0",
        "hint": "Upiši brojku."
      },
      {
        "sentence": "Ako se rezultati metoda razlikuju, projekte je opravdanije rangirati prema kriteriju _______ vrijednosti.",
        "answer": "sadašnje",
        "hint": "SV."
      },
      {
        "sentence": "Investicije vode akumulaciji _______, čime se povećava potencijalni proizvod.",
        "answer": "kapitala",
        "hint": "Dugoročni rast."
      }
    ],
    "learn": {
      "title": "Investicije, kamatnjak i odabir projekata",
      "content":
        '<h3>Investicije i investiranje</h3>' +
        '<p><strong>Investirati</strong> znači transformirati ekonomska dobra u oblik koji omogućava povećanje dohotka. <strong>Investicije</strong>:</p>' +
        '<ul>' +
        '<li><strong>u najširem smislu</strong> — sva ulaganja materijalnih i novčanih sredstava u privredne i neprivredne djelatnosti ili pretvaranje tih sredstava u vrijednosne papire i druge pravne naslove za dobivanje dohotka;</li>' +
        '<li><strong>u širem smislu</strong> — dio domaćeg proizvoda (nacionalnog dohotka) koji se ulaže u fiksne i opticajne fondove;</li>' +
        '<li><strong>u užem smislu</strong> — ulaganja u stalnu i tekuću imovinu;</li>' +
        '<li><strong>u najužem smislu</strong> — samo ulaganja u stalnu imovinu.</li>' +
        '</ul>' +
        '<p><strong>Dvojaka uloga:</strong> u kratkom roku investicije djeluju na proizvodnju i zaposlenost preko <strong>agregatne potražnje</strong>, a u dugom roku preko <strong>agregatne ponude</strong>.</p>' +
        '<p><strong>Kada poduzeća investiraju?</strong> Kupuju kapitalna dobra kada očekuju profit — da prihod bude veći od troškova investiranja. <strong>Investicijske odluke ovise o:</strong> 1) potražnji za proizvodnjom koju nove investicije proizvode · 2) kamatnjaku i porezima, koji određuju troškove investiranja · 3) očekivanjima poduzeća o stanju privrede.</p>' +
        '<p><strong>Odrednice investicija:</strong> promjene investiranja snažno djeluju na AD, a AD na proizvodnju i zaposlenost; investicije vode <strong>akumulaciji kapitala</strong>, time se povećava potencijalni proizvod i potiče dugoročni rast.</p>' +

        '<h4>Investicije kao funkcija kamatnjaka</h4>' +
        '<div class="formula-box">\\[ I = f(r), \\qquad \\frac{dI}{dr} &lt; 0 \\]Realni kamatnjak = nominalni kamatnjak − očekivana stopa inflacije. Investicije su <strong>opadajuća</strong> funkcija nominalnog kamatnjaka i <strong>rastuća</strong> funkcija očekivane stope inflacije.</div>' +
        '<ul>' +
        '<li><strong>Krivulja potražnje za investicijama</strong> — država na investicije djeluje prije svega kamatnom stopom; krivulja pokazuje odnos kamatne stope i investicija: što je kamatna stopa veća, investicije su manje. Graf: <strong>r na okomitoj, I na vodoravnoj osi</strong>, opadajuća krivulja (primjer iz predavanja: prinos/kamatna stopa 5–20 %, investicijsko trošenje 10–50 mil. USD).</li>' +
        '<li><strong>Krivulja granične učinkovitosti investicija</strong> — pokazuje učinkovitost dodatnih investicija; s rastom investicija učinkovitost pada, pa ima <strong>negativan nagib</strong>. Uz danu kamatnu stopu poduzetnik investira do točke u kojoj je <strong>stopa prinosa jednaka kamatnoj stopi</strong>, jer tada maksimizira dobit. Agregatne investicije su opadajuća funkcija kamatnjaka — ta se krivulja naziva krivulja granične efikasnosti investicija i jednaka je krivulji granične efikasnosti kapitala kad su troškovi nabave kapitalnih dobara konstantni.</li>' +
        '</ul>' +

        '<h3>Metode odabira projekata</h3>' +
        '<h4>Metoda sadašnje vrijednosti</h4>' +
        '<div class="formula-box">\\[ SV = R_0 + \\frac{R_1}{1+r} + \\frac{R_2}{(1+r)^2} + \\dots + \\frac{R_n}{(1+r)^n} - T \\]\\( R_i \\) = dohodak od investicije u razdoblju i · \\( T \\) = troškovi investicijskog projekta · \\( SV \\) = sadašnja vrijednost razlike svih očekivanih dohodaka i ukupnih troškova.</div>' +
        '<p>Projekti čija je sadašnja vrijednost budućih dohodaka veća od troškova ekonomski su opravdani: <strong>SV &gt; 0</strong>. Ako je projekata više, bira se onaj s <strong>većom</strong> SV.</p>' +
        '<div class="example-box"><strong>Primjer iz predavanja:</strong> trošak 100 000 EUR; prinosi 10 000 (0.), 20 000 (1.), 40 000 (2.), 50 000 EUR (3. godina); kamatna stopa 3,5 %.<br>1) \\( \\frac{20\\,000}{1{,}035} = 19\\,323{,}67 \\)<br>2) \\( \\frac{40\\,000}{1{,}035^2} = 37\\,340{,}43 \\)<br>3) \\( \\frac{50\\,000}{1{,}035^3} = 45\\,097{,}13 \\)<br>4) \\( SV = 10\\,000 + 19\\,323{,}67 + 37\\,340{,}43 + 45\\,097{,}13 - 100\\,000 = 11\\,761{,}23 \\) EUR<br><strong>Zaključak:</strong> SV &gt; 0 → ulaganje je isplativo (izvor: 111 762,2 − 100 000 = 11 762 — razlika u zaokruživanju).<br><strong>Provjera:</strong> uz kamatnu stopu 4 % SV bi bila ≈ 10 663 EUR — i dalje isplativo. Bez diskontiranja (zbroj prinosa 120 000 − 100 000 = 20 000) precijenio bi se projekt.</div>' +
        '<h4>Interna stopa rentabilnosti (granična efikasnost investicija)</h4>' +
        '<div class="formula-box">\\[ 0 = \\frac{R_1}{1+j} + \\frac{R_2}{(1+j)^2} + \\dots + \\frac{R_n}{(1+j)^n} - T \\]j = kamatnjak uz koji je sadašnja vrijednost neto dohotka (dobiti) projekta jednaka nuli.</div>' +
        '<p>Samo projekti čija je granična efikasnost veća od tržišnog kamatnjaka, <strong>j &gt; r</strong>, ekonomski su opravdani. Ako se rezultati dviju metoda razlikuju, projekte je opravdanije rangirati prema kriteriju <strong>sadašnje vrijednosti</strong>. (Za projekt iz primjera interna stopa iznosi oko 9,3 % &gt; 3,5 % — obje metode kažu „isplativo”.)</p>' +
        '<p><strong>Investicijski proces</strong> je proces između početka i završetka investicije: počinje prvim rashodom (izdaci za nabavu predmeta investiranja), slijede prihodi, a posljednji prihod može biti likvidacijska dobit.</p>' +
        '<div class="tip-box"><strong>Primjer 22 iz Pripreme (tržišna kamatna stopa 4 %) — što je racionalno:</strong> odabrati projekte čija je interna stopa rentabilnosti <strong>veća od 4 %</strong> · prioritet dati ulaganjima prema ostvarenoj profitabilnosti (novčano tržište ili tržište kapitala) · investicije (granična učinkovitost) su <strong>opadajuća funkcija kamatnjaka</strong>. Netočno: „bolje je uložiti u projekte negativne SV” i „ako kamatna stopa padne s 4 na 3 %, tržište je manje propulzivno i BDP pada” — niži kamatnjak potiče investicije i BDP. (Izvor traži 4 točna odgovora, a ponuđene su samo tri obranjive tvrdnje — vjerojatno omaška u broju.)</div>' +
        '<div class="warning-box"><strong>Česte greške:</strong> (1) R₀ (prinos u nultoj godini) se ne diskontira; (2) diskontni faktor raste s potencijom (1,035²; 1,035³); (3) kamatnjak i investicije su u <em>obrnutom</em> odnosu; (4) na grafu je kamatna stopa na okomitoj osi.</div>'
    }
  },
  "m1FiscalIntro": {
    "name": "Uvod u fiskalnu politiku: javna potrošnja i porezi",
    "icon": "fa-file-invoice-dollar",
    "color": "#db2777",
    "flashcards": [
      {
        "question": "Što je FISKALNA POLITIKA?",
        "answer": "Upravljanje promjenama javnih prihoda i javnih rashoda radi zadovoljavajuće stope rasta BDP-a i stabilnosti cijena (i ostalih makroekonomskih ciljeva).",
        "explanation": "Instrumenti: G, autonomni porezi Ta, transferi TR i porezna stopa t."
      },
      {
        "question": "Zadaće vlade prema predavanju 5?",
        "answer": "Rast domaćeg proizvoda ili BDP-a per capita, stabilnost cijena i domaćeg proizvoda te pravednija raspodjela dohotka."
      },
      {
        "question": "Što je JAVNA POTROŠNJA G?",
        "answer": "Potrošnja roba i usluga namijenjenih podmirenju zajedničkih i općih potreba društva (budžetska ili državna potrošnja).",
        "explanation": "Uvođenjem G dobiva se III. model AD = Y = C + I + G — ravnotežni BDP raste."
      },
      {
        "question": "Kako se financira budžetska potrošnja G?",
        "answer": "Porezima i budžetskim deficitom koji se pokriva zaduživanjem kod nefinancijskog ili financijskog sektora.",
        "explanation": "Deficit se financira zaduživanjem."
      },
      {
        "question": "Saldo DRŽAVNOG BUDŽETA?",
        "answer": "B = T − (G + TR). Uravnotežen: T = G + TR · suficit: T > G + TR · deficit: T < G + TR.",
        "explanation": "Prihodi = porezi T; rashodi = javna potrošnja G + transferi TR."
      },
      {
        "question": "Funkcija ukupnih poreza?",
        "answer": "T = Ta + t·Y — linearna rastuća funkcija dohotka. Ta = autonomni porezi (neovisni o dohotku), t = granična porezna stopa (dT/dY, manja od 1).",
        "explanation": "t < 1 je uvjet stimulativnosti poreza."
      },
      {
        "question": "Prosječna porezna stopa i elastičnost poreza?",
        "answer": "Prosječna = T/Y (prosječno porezno opterećenje). Elastičnost ET,Y = t / (T/Y): > 1 progresivni, < 1 degresivni, = 1 proporcionalni porezi.",
        "explanation": "Pokazuje % porast poreza kad dohodak poraste 1 %."
      },
      {
        "question": "Neizravni i izravni porezi?",
        "answer": "Neizravni: porez na promet ili potrošnju (PDV) i trošarine (auti, jahte, naftni derivati, duhan, alkohol, kava…). Izravni: porez na dohodak i porez na dobit."
      },
      {
        "question": "Što je RASPOLOŽIVI DOHODAK?",
        "answer": "Yd = Y − T + TR = Y − (Ta + tY) + TR. Osobna potrošnja je funkcija raspoloživog dohotka: C = α + β·Yd.",
        "explanation": "U načelu je Yd uvijek manji od Y."
      },
      {
        "question": "Granična sklonost potrošnji u modelu s porezima?",
        "answer": "β·(1 − t) < β — uvođenjem poreza granična sklonost potrošnji smanjuje se za t·β, pa slabi i djelovanje multiplikatora.",
        "explanation": "Dio efikasnosti gospodarstva gubi se uvođenjem poreza."
      },
      {
        "question": "Multiplikator u modelu Y = C + I + G?",
        "answer": "dY/dA = 1 / (1 − β(1 − t)) — manji nego u modelu Y = C + I; što je porezna stopa veća, multiplikator je manji.",
        "explanation": "β = 0,9, t = 0,1 → 5,26 (bez poreza 10)."
      },
      {
        "question": "Zašto porez djeluje kao AUTOMATSKI STABILIZATOR?",
        "answer": "Smanjuje multiplikator: ublažava mogući porast BDP-a u fazi rasta i njegovo opadanje u recesiji.",
        "explanation": "U recesiji manji multiplikator znači manji pad BDP-a."
      },
      {
        "question": "Štednja u trosektorskom modelu?",
        "answer": "S − I = G + TR − T — ovdje NE vrijedi S = I. Budžetski višak dodatni je izvor financiranja investicija; ako je G veći od T, dio štednje ide na financiranje države.",
        "explanation": "Izvod: Y = C + I + G = C + S + T − TR."
      },
      {
        "question": "Instrumenti fiskalne politike i njihov ekspanzivni smjer?",
        "answer": "Javna potrošnja G ↑ · autonomni porezi Ta ↓ · transferi TR ↑ · porezna stopa t ↓ — sve to povećava BDP.",
        "explanation": "Restriktivno: obrnuto."
      }
    ],
    "quiz": [
      {
        "question": "Što je fiskalna politika prema predavanju 5?",
        "options": ["Upravljanje promjenama javnih prihoda i javnih rashoda", "Upravljanje ponudom novca, kreditima i kamatnjakom", "Upravljanje deviznim tečajem i međunarodnom razmjenom", "Kontrola nadnica i cijena radi suzbijanja inflacije"],
        "correct": 0
      },
      {
        "question": "Uvođenje javne potrošnje G u model (AD = Y = C + I + G):",
        "options": ["Povećava AD i ravnotežni domaći proizvod", "Smanjuje AD i ravnotežni domaći proizvod", "Ne mijenja ni AD ni ravnotežni proizvod", "Povećava AD, ali smanjuje ravnotežni proizvod"],
        "correct": 0
      },
      {
        "question": "Porezi iznose 150, javna potrošnja 140, transferi 30. Budžet je:",
        "options": ["U deficitu od 20", "U suficitu od 20", "Uravnotežen (0)", "U suficitu od 40"],
        "correct": 0
      },
      {
        "question": "U funkciji poreza T = Ta + tY veličina t označava:",
        "options": ["Graničnu poreznu stopu", "Autonomne poreze", "Prosječnu poreznu stopu", "Transfere kućanstvima"],
        "correct": 0
      },
      {
        "question": "Elastičnost poreza na dohodak iznosi 1,5. Riječ je o:",
        "options": ["Progresivnim porezima", "Degresivnim porezima", "Proporcionalnim porezima", "Autonomnim porezima"],
        "correct": 0
      },
      {
        "question": "Ta = 20, t = 0,2, Y = 1000. Prosječna porezna stopa i elastičnost poreza na dohodak su:",
        "options": ["0,22 i 0,91 — degresivni porezi", "0,20 i 1,00 — proporcionalni porezi", "0,22 i 1,10 — progresivni porezi", "0,02 i 10 — progresivni porezi"],
        "correct": 0
      },
      {
        "question": "Kako glasi raspoloživi dohodak?",
        "options": ["Yd = Y − T + TR", "Yd = Y + T − TR", "Yd = Y − T − TR", "Yd = C + S + T"],
        "correct": 0
      },
      {
        "question": "Proizvodnja je 1000, porezna stopa 10 %, autonomni porezi 10, transferi 20. Raspoloživi dohodak je:",
        "options": ["910", "890", "1010", "900"],
        "correct": 0
      },
      {
        "question": "Uvođenjem poreza granična sklonost potrošnji postaje:",
        "options": ["β·(1 − t)", "β·(1 + t)", "β − Ta·t", "(1 − β)·t"],
        "correct": 0
      },
      {
        "question": "β = 0,9, t = 0,1. Multiplikator potrošnje u modelu Y = C + I + G je:",
        "options": ["≈ 5,26", "10,00", "≈ 9,09", "≈ 1,23"],
        "correct": 0
      },
      {
        "question": "Kako uvođenje poreza na dohodak djeluje na multiplikator?",
        "options": ["Smanjuje ga — to više što je stopa veća", "Povećava ga — to više što je stopa veća", "Ne mijenja ga jer porez ne ovisi o dohotku", "Smanjuje ga — to više što je stopa manja"],
        "correct": 0
      },
      {
        "question": "α = 100, β = 0,9, TR = 10, t = 10 %, Ta = 5, I = G = 100. Ravnotežni domaći proizvod je:",
        "options": ["≈ 1 602,6", "≈ 1 555,3", "3 090", "1 000"],
        "correct": 0
      },
      {
        "question": "U istom modelu (Y ≈ 1 602,6; Ta = 5, t = 10 %, TR = 10) raspoloživi dohodak je:",
        "options": ["≈ 1 447,3", "≈ 1 767,9", "≈ 1 437,3", "≈ 1 612,6"],
        "correct": 0
      },
      {
        "question": "U istom modelu (T ≈ 165,3; G = 100; TR = 10) budžet je:",
        "options": ["U suficitu ≈ 55,3", "U deficitu ≈ 55,3", "U suficitu ≈ 65,3", "Uravnotežen"],
        "correct": 0
      },
      {
        "question": "Recesijski BDP jaz — koja je kombinacija fiskalnih mjera ispravna?",
        "options": ["Povećati G i transfere, smanjiti poreze", "Povećati poreze, smanjiti javnu potrošnju", "Smanjiti transfere, imati budžetski suficit", "Povećati autonomne poreze, smanjiti transfere"],
        "correct": 0
      },
      {
        "question": "Recesijski jaz: što je od navedenog povoljnije za rast BDP-a?",
        "options": ["Porezna stopa 5 % umjesto 10 %", "Autonomni porezi 10 umjesto 5", "Zaduživanje uz 3 % umjesto uz 2 %", "Granična sklonost potrošnji 0,6 umjesto 0,8"],
        "correct": 0
      },
      {
        "question": "Koji su instrumenti fiskalne politike?",
        "options": ["Budžetska potrošnja, autonomni porezi, transferi i porezna stopa", "Kamatnjak, ponuda novca, diskontna stopa i obvezna rezerva", "Carine, kvote, fiksni tečaj i devizne intervencije", "Minimalne plaće, kontrola cijena i kontrola nadnica"],
        "correct": 0
      },
      {
        "question": "Zašto porez na dohodak djeluje kao automatski stabilizator?",
        "options": ["Smanjuje multiplikator pa ublažava i uspon i pad BDP-a", "Povećava multiplikator pa ubrzava izlazak iz recesije", "Automatski ukida budžetski deficit u svakoj fazi ciklusa", "Povećava raspoloživi dohodak u fazi uspona gospodarstva"],
        "correct": 0
      },
      {
        "question": "PDV i trošarine su:",
        "options": ["Neizravni porezi", "Izravni porezi", "Transferi", "Autonomni izdaci države"],
        "correct": 0
      },
      {
        "question": "Koji identitet štednje vrijedi u modelu Y = C + I + G?",
        "options": ["S − I = G + TR − T", "S = I", "S = T − G", "S − I = E − U"],
        "correct": 0
      },
      {
        "question": "Ukupni porezi T = Ta + tY uz Ta = 5, t = 10 % i Y = 1 602,63 iznose:",
        "options": ["≈ 165,26", "≈ 160,26", "≈ 155,26", "≈ 170,26"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Funkcija ukupnih poreza glasi T = Ta + _______·Y.",
        "answer": "t",
        "hint": "Granična porezna stopa."
      },
      {
        "sentence": "Raspoloživi dohodak: Yd = Y − T + _______.",
        "answer": "TR",
        "hint": "Transferi."
      },
      {
        "sentence": "Ako je elastičnost poreza na dohodak veća od 1, riječ je o _______ porezima.",
        "answer": "progresivnim",
        "hint": "Manja od 1 = degresivni."
      },
      {
        "sentence": "Budžetski suficit postoji kada su porezi T _______ od G + TR.",
        "answer": "veći",
        "hint": "T > G + TR."
      },
      {
        "sentence": "PDV i trošarine su neizravni porezi, a porez na dohodak i porez na _______ izravni.",
        "answer": "dobit",
        "hint": "Porez koji plaćaju poduzeća."
      },
      {
        "sentence": "Multiplikator je u modelu s porezima _______ nego u modelu Y = C + I.",
        "answer": "manji",
        "hint": "1/(1 − β(1 − t)) < 1/(1 − β)."
      },
      {
        "sentence": "Porez smanjuje oscilacije BDP-a pa djeluje kao automatski _______.",
        "answer": "stabilizator",
        "hint": "Predavanje 5."
      }
    ],
    "learn": {
      "title": "Uvod u fiskalnu politiku: javna potrošnja i porezi",
      "content":
        '<h3>Fiskalna politika — 1. dio (Predavanje 5)</h3>' +
        '<p><strong>Fiskalna politika</strong> je upravljanje promjenama <strong>javnih prihoda i javnih rashoda</strong> radi postizanja zadovoljavajuće stope rasta i kretanja BDP-a te stabilnosti cijena — državna politika usmjerena na promjene državnih prihoda i rashoda sa svrhom ostvarivanja osnovnih makroekonomskih ciljeva. <strong>Zadaće vlade:</strong> rast domaćeg proizvoda ili BDP-a per capita · stabilnost cijena i domaćeg proizvoda · pravednija raspodjela dohotka.</p>' +
        '<h4>Javna potrošnja i III. model</h4>' +
        '<p><strong>Javna (budžetska, državna) potrošnja G</strong> je potrošnja roba i usluga namijenjenih podmirenju zajedničkih i općih potreba društva. Prošireni model agregatne potražnje u zatvorenoj privredi — <strong>III. model</strong>:</p>' +
        '<div class="formula-box">\\[ AD = Y = C + I + G \\qquad \\text{uvjet ravnoteže: } AS = AD = C + I + G \\]</div>' +
        '<p>Uvođenje G povećava AD i <strong>ravnotežni domaći proizvod</strong> — sa stajališta BDP-a pozitivno djeluje na rast i ekspanziju. <strong>Graf:</strong> na vodoravnoj osi Y, na okomitoj C, I, G; pravac 45° AD = AS; krivulje C, C + I i C + I + G leže jedna iznad druge pa ravnoteža raste s Y1 na Y2 i Y3, prema Ymax. Uvođenjem novih komponenti autonomne potrošnje ravnotežni proizvod raste, <strong>uz uvjet Ymax &gt; Y</strong>.</p>' +
        '<p><strong>Financiranje G:</strong> porezima i budžetskim deficitom koji se pokriva zaduživanjem kod nefinancijskog ili financijskog sektora.</p>' +
        '<h4>Državni budžet</h4>' +
        '<div class="formula-box">\\[ B = T - (G + TR) \\]Prihodi budžeta: porezi T · rashodi: javna potrošnja G i transferi TR (državna pomoć najugroženijima).<br>Uravnotežen: \\( T = G + TR \\) · suficit: \\( T &gt; G + TR \\) · deficit: \\( T &lt; G + TR \\) → financira se zaduživanjem.</div>' +

        '<h3>Porezi</h3>' +
        '<div class="formula-box">\\[ T = T_a + t \\cdot Y \\]Funkcija ukupnih poreza — linearna <strong>rastuća</strong> funkcija dohotka (veći dohoci → veći porezi). \\( T_a \\) = autonomni porezi, neovisni o dohotku (odsječak na osi T); \\( tY \\) = porezi koji ovise o domaćem proizvodu.<br>Prosječna porezna stopa \\( = \\frac{T}{Y} \\) (prosječno porezno opterećenje) · granična porezna stopa \\( = \\frac{dT}{dY} = t \\), \\( t &lt; 1 \\) (uvjet stimulativnosti)<br>\\[ E_{T,Y} = \\frac{dT/dY}{T/Y} = \\frac{\\text{granični porezi}}{\\text{prosječni porezi}} \\]</div>' +
        '<p><strong>Elastičnost poreza na dohodak</strong> pokazuje postotni porast poreza koji rezultira iz porasta dohotka za 1 %. <strong>E &gt; 1 → progresivni</strong>, <strong>E &lt; 1 → degresivni</strong>, <strong>E = 1 → proporcionalni</strong> porezi. Prema Pripremi za 1. kolokvij za rast je poželjno da prosječni porezi, granična porezna stopa i elastičnost poreza budu što niži.</p>' +
        '<div class="example-box"><strong>Ilustracija (brojke nisu iz izvora):</strong> Ta = 20, t = 0,2, Y = 1000 → \\( T = 20 + 0{,}2 \\cdot 1000 = 220 \\); \\( T/Y = 0{,}22 \\); \\( E_{T,Y} = 0{,}2 / 0{,}22 = 0{,}91 \\) &lt; 1 → degresivno. Uz pozitivne autonomne poreze prosječna stopa uvijek je veća od granične pa je E &lt; 1; uz Ta = 0 porez je proporcionalan (E = 1).</div>' +
        '<p><strong>Vrste poreza:</strong> <em>neizravni</em> — porez na promet (PDV) ili potrošnju, trošarine (oporezivanje luksuza: automobili, jahte, naftni derivati, duhan, pivo, bezalkoholna i alkoholna pića, kava…); <em>izravni</em> — porez na dohodak, porez na dobit.</p>' +

        '<h3>Raspoloživi dohodak i potrošnja</h3>' +
        '<div class="formula-box">\\[ Y_d = Y - T + TR = Y - (T_a + tY) + TR \\qquad C = \\alpha + \\beta Y_d \\]Granična sklonost potrošnji u ovom modelu: \\( \\beta (1 - t) &lt; \\beta \\)</div>' +
        '<p>Osobna potrošnja nije više funkcija samog dohotka nego <strong>raspoloživog dohotka</strong> (korekcija za poreze i transfere). U načelu je Yd uvijek <strong>manji</strong> od Y. Uvođenjem poreza granična sklonost potrošnji smanjuje se za t·β, a time slabi i djelovanje multiplikatora autonomne potrošnje — dio efikasnosti gospodarstva se gubi.</p>' +
        '<h4>Štednja u modelu Y = C + I + G</h4>' +
        '<div class="formula-box">\\( Y = C + I + G \\) i \\( Y = C + S + T - TR \\) → \\( S + T - TR = I + G \\) → \\( S + (T - TR - G) = I \\) → \\[ S - I = G + TR - T \\]</div>' +
        '<p>U ovom modelu <strong>ne vrijedi S = I</strong>. Eventualni višak u budžetu dodatni je izvor financiranja investicija; ako je G veći od T, investicije bi trebale biti manje od štednje — dio štednje troši se na financiranje države.</p>' +
        '<div class="tip-box"><strong>BITNO:</strong> uvođenje budžetske potrošnje G povećava domaći proizvod, a uvođenje poreza ga smanjuje. Povećanje budžetskih rashoda iznad prihoda (deficit) povećava domaći proizvod u situaciji <strong>nepotpune zaposlenosti</strong> — zato se pozitivnom može ocijeniti politika veće državne potrošnje u odnosu na poreze kad postoji recesijski jaz.</div>' +

        '<h3>Multiplikator u modelu Y = C + I + G</h3>' +
        '<div class="formula-box">\\[ \\frac{dY}{dA} = \\frac{1}{1 - \\beta (1 - t)} \\]t = porezna stopa; A = bilo koja autonomna komponenta (I, G, α).</div>' +
        '<ul>' +
        '<li>Uvođenje poreza na dohodak kojim se financira G <strong>smanjuje multiplikator</strong>, a time i rast BDP-a — multiplikator u modelu Y = C + I + G <strong>manji</strong> je nego u modelu Y = C + I.</li>' +
        '<li>Multiplikator je to manji što je porezna stopa veća; ako je cilj što veći multiplikator, cilj je što niža porezna stopa.</li>' +
        '<li>U recesiji smanjeni multiplikator djeluje <strong>pozitivno</strong> jer je pad BDP-a manji — porez djeluje kao <strong>automatski stabilizator</strong> (ublažava porast BDP-a u rastu i pad u recesiji).</li>' +
        '</ul>' +
        '<h4>Instrumenti fiskalne politike</h4>' +
        '<table><tr><th>Instrument</th><th>Ekspanzivna FP (BDP ↑)</th><th>Obrazloženje</th></tr>' +
        '<tr><td>1. Javna potrošnja G</td><td>povećati G</td><td>rast G izravno povećava BDP</td></tr>' +
        '<tr><td>2. Autonomni porezi Ta</td><td>smanjiti Ta</td><td>povećanje poreza smanjuje BDP</td></tr>' +
        '<tr><td>3. Transferi TR</td><td>povećati TR</td><td>sredstva za kućanstva → raste Yd i potrošnja</td></tr>' +
        '<tr><td>4. Porezna stopa t</td><td>smanjiti t</td><td>veći Yd i veći multiplikator</td></tr>' +
        '</table>' +
        '<p>Instrumenti se koriste s ciljem povećanja BDP-a i dohotka, stabiliziranja cijena i nezaposlenosti te eksterne ravnoteže. Restriktivna politika (kod inflacijskog jaza) čini obrnuto.</p>' +
        '<div class="tip-box"><strong>„Ako želimo rast BDP-a” (Priprema za 1. kolokvij):</strong> javna potrošnja što veća · autonomni porezi što niži · transferi što veći · porezna stopa što niža · granična sklonost potrošnji što veća · multiplikator što veći · granična sklonost štednji što niža · prosječni porezi što niži · elastičnost poreza na dohodak što niža.<br><strong>Primjer 23 (recesijski jaz, 5 točnih):</strong> smanjiti autonomne poreze, povećati transfere, povećati javnu potrošnju, imati budžetski deficit, smanjiti poreze.<br><strong>Primjer 24 (5 točnih):</strong> porezna stopa 5 % umjesto 10 % · granična sklonost potrošnji 0,8 umjesto 0,6 · granična sklonost štednji 0,2 umjesto 0,25 · multiplikator 5 umjesto 4 · povećati javnu potrošnju sa 100 na 200. (Netočno: autonomni porezi 10 umjesto 5; zaduživanje uz 3 % umjesto 2 %.)</div>' +

        '<h3>Riješeni zadatak — Priprema za esej i aktivnost 2, zad. 1</h3>' +
        '<div class="example-box"><strong>Zadano:</strong> model s osobnom, investicijskom i javnom potrošnjom; α = 100, β = 0,9, TR = 10, t = 0,1, Ta = 5, I = G = 100.<br><br><strong>a) Ravnotežni domaći proizvod</strong><br>1) \\( C = 100 + 0{,}9 \\cdot (Y - (5 + 0{,}1Y) + 10) = 100 + 0{,}9 \\cdot (0{,}9Y + 5) = 104{,}5 + 0{,}81Y \\)<br>2) \\( Y = 104{,}5 + 0{,}81Y + 100 + 100 \\) → \\( 0{,}19Y = 304{,}5 \\) → \\( Y = 1602{,}63 \\) (izvor: 1 602,6)<br><br><strong>b) Raspoloživi dohodak</strong><br>\\( Y_d = 1602{,}63 - (5 + 0{,}1 \\cdot 1602{,}63) + 10 = 1447{,}37 \\) (izvor računa s Y = 1 602,6 i dobiva 1 447,34)<br><br><strong>c) Multiplikator javne potrošnje</strong><br>\\( m_G = \\frac{1}{1 - 0{,}9(1 - 0{,}1)} = \\frac{1}{0{,}19} = 5{,}26 \\) — ako se G poveća za 1 jedinicu, domaća proizvodnja raste za 5,26 jedinica. Bez poreza i fiskalne politike bio bi \\( 1/(1 - 0{,}9) = 10 \\): fiskalna politika (porezi) smanjuje multiplikativni učinak.<br><br><strong>d) i e) — ekspanzija autonomnim porezima i saldo budžeta u ovom modelu:</strong> rješavaju se multiplikatorima autonomnih poreza i transfera, koji su gradivo vježbe 5 (2. kolokvij) — potpuno riješeno u kategoriji „Fiskalna politika: modeli i multiplikatori”. Za 1. kolokvij zapamti smjer: smanjenje autonomnih poreza i povećanje transfera povećavaju BDP, ali slabije od jednakog povećanja javne potrošnje G; budžet se računa kao B = T − (G + TR).</div>' +
        '<div class="warning-box"><strong>Česte greške:</strong> (1) uvrstiti Y umjesto Yd u funkciju potrošnje; (2) zaboraviti da se autonomni porezi i transferi također množe s β (0,9 · (−5 + 10) = 4,5); (3) u budžetu zaboraviti transfere (B = T − G − TR); (4) multiplikator poreza ima negativan predznak — povećanje poreza smanjuje BDP; (5) „porezi i transferi su budžetski prihodi” je netočno — transferi su rashod.</div>'
    }
  }
};

if (typeof window !== 'undefined') { window.macroeconomicsHrM1 = macroeconomicsHrM1; }
if (typeof module !== 'undefined' && module.exports) { module.exports = macroeconomicsHrM1; }
