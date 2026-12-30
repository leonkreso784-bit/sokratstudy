// Makroekonomija (HR) — M2 (2. kolokvij)
// AUTORSKI IZ HR MATERIJALA (predavanja/vježbe FMTU Opatija, Merlin, ljetni sem. 2025/26) — NE prijevod EN macroeconomics.
// MODEL: kartice <200 znak, detalj u learn (riješeni zadaci korak po korak u learn).
// ⚠️ NE pokretati translate-subject.js nad ovim predmetom!
//
// M2 = Predavanja 6–11 („Redovni Opatija uvodne informacije”): fiskalna politika (modeli) · monetarna makroekonomija ·
// IS-LM (ravnoteža robno-novčanog tržišta) · globalizacija i otvoreno gospodarstvo · tržište rada (Blanchard pogl. 6) ·
// ekonomske krize · turizam u makroekonomskom sustavu. (M1 = Predavanja 1–5, zasebna datoteka.)
// Uz 2. kolokvij pišu se i Aktivnost 2 (računski zadaci) i ESEJ → zasebna kategorija m2EssayData.
//
// IZVORI PO KATEGORIJI (_materials/macroeconomics-hr/):
//   m2FiscalModels      — „Fiskalna politika” (2. dio predavanja, sl. 1–24) · „ppt - vjezba 5 Fiskalna politika” ·
//                         „Priprema 2.kolokvij” pit. 1–10 + Aktivnost 2 zad. 1 · „Priprema za esej i aktivnost 2” zad. 1
//                         · „Predavanje IS-LM model” sl. 3–7 (ponavljanje fiskalne politike)
//   m2TaxesBudget       — „Fiskalna politika” sl. 25–47 (proračun RH, vrste poreza, Eurostat deficit/dug, mrtvi teret
//                         oporezivanja; sl. 25–32 su slike — pročitane renderiranjem stranica) · vježba 5 (funkcija poreza)
//   m2Money             — „Monetarna politika” (7. lekcija, sl. 1–50) · „vjezba Monetarna makroekonomija” (Vježba 8)
//   m2MonetaryPolicy    — „Monetarna politika” sl. 21–24, 51–85 · Vježba 8 · Priprema 2 pit. 11–19 · IS-LM sl. 43–47
//   m2GoodsMarketIS     — „Predavanje IS-LM model” sl. 8–42 · „Vjezba 9 - ravnoteza na robno-novcanom trzistu” ·
//                         Priprema 2 pit. 20, 24 + Aktivnost 2 zad. 3
//   m2MoneyMarketLM     — IS-LM sl. 48–75 · Vježba 9 · Priprema 2 pit. 21 + Aktivnost 2 zad. 4
//   m2IsLm              — IS-LM sl. 76–116 (ravnoteža, efikasnost politika, kombinirane mjere, kamatnjaci) · Vježba 9 ·
//                         Priprema 2 pit. 22–29 · dopuna EN data/macroeconomics/midterm-1.js (isLmModel)
//   m2OpenEconomy       — „predavanje_otvorena_2024” sl. 1–26 · Priprema 2 Aktivnost 2 zad. 2 ·
//                         dopuna EN data/macroeconomics/midterm-2.js (openEconomyGoods: tečaj, NX)
//   m2BalanceOfPayments — „predavanje_otvorena_2024” sl. 27–77 (platna bilanca, BP krivulja, unutarnja/vanjska ravnoteža)
//                         · Priprema 2 pit. 32 i zad. 5 · dopuna EN balanceOfPayments
//   m2LaborMarket       — „Chapter 6_2024_Labor Market_HR” (Blanchard pogl. 6, uklj. „Aktivnost tržište rada”)
//   m2EconomicCrises    — ⚠ NEMA ZASEBNOG MATERIJALA na Merlinu (Predavanje 10). Sastavljeno iz dijelova tečaja koji
//                         se dotiču kriza (Predavanje 3: Keynes i kriza 30-ih; IS-LM sl. 97–100: kombinirane mjere,
//                         COVID; Fiskalna politika sl. 30–32: Eurostat deficit/dug 2021–2024; Predavanje1-vježba: post-covid
//                         inflacija) + OPĆE makroekonomsko znanje (poslovni ciklus, 2008., dužnička kriza eurozone).
//                         Kraća kategorija; NIGDJE se ne tvrdi „što je nastavnik rekao”.
//   m2TourismMacro      — ⚠ NEMA ZASEBNOG MATERIJALA (Predavanje 11). Sastavljeno iz: Predavanje 2 i vježba 2
//                         (turizam nije djelatnost u NKD-u), otvorena ekonomija („turizam je nevidljivi izvoz”,
//                         turistička bilanca, platna bilanca RH 2000–2024) + primjena modela iz ovog kolegija
//                         (multiplikator) + opće znanje. Kraća kategorija.
//   m2EssayData         — Priprema 2 zad. 4 (zemlja X 2010–2019) · „esej.pdf” + „esej tablica +izračuni.xlsx”
//
// RUPE U IZVORIMA: „Monetarna politika” najavljuje „4 verzije kvantitativne teorije — detaljnije na kraju lekcije”,
//   ali ih na kraju nema → preuzeto iz Vježbe 8 (ondje jesu). Sl. 54–62 i 66–67 monetarne su slike grafikona
//   (ponuda/potražnja novca) — opisane riječima prema Blanchardu. Vježba 5 „Zadatak za vježbu 2/4” nema rješenja
//   (riješeno ovdje, preračunato); zad. 4 NE zadaje I ni G → riješen u reduciranom obliku.
//
// ⚠ KVANTITATIVNI PREDMET — KaTeX: inline "\\( … \\)", blok "\\[ … \\]"; NIKAD jedan dolar.
//   Decimalni zarez u formuli: 3{,}45; postotak \\%. Iznosi izvan formule („1 250,50 €”, „mlrd EUR”).
//   Svi računi preračunati Nodeom (scratchpad k2/calc.js); greške izvora ispravljene i označene u learnu.

const macroeconomicsHrM2 = {
  "m2FiscalModels": {
    "name": "Fiskalna politika: modeli i multiplikatori",
    "icon": "fa-landmark",
    "color": "#6366f1",
    "flashcards": [
      {
        "question": "Što je FISKALNA POLITIKA?",
        "answer": "Upravljanje fiskalnim prihodima (porezima) i fiskalnim rashodima (državnom potrošnjom i transferima) radi ostvarenja makroekonomskih ciljeva.",
        "explanation": "Provodi je država (vlada) kroz proračun."
      },
      {
        "question": "Koja su 4 INSTRUMENTA fiskalne politike?",
        "answer": "Javna (budžetska) potrošnja G, autonomni porezi Ta, porezna stopa t i transferi TR.",
        "explanation": "Svaki djeluje na BDP preko svog multiplikatora — i svaki ima drukčiju veličinu."
      },
      {
        "question": "Kako glasi RASPOLOŽIVI DOHODAK u modelu Y = C + I + G?",
        "answer": "\\( Y_d = Y - T + TR = Y - (T_a + tY) + TR \\)",
        "explanation": "Uvijek je manji od ravnotežnog Y jer je umanjen za poreze (i uvećan za transfere)."
      },
      {
        "question": "Funkcija potrošnje u trosektorskom modelu?",
        "answer": "\\( C = \\alpha + \\beta Y_d = \\alpha + \\beta (Y - (T_a + tY) + TR) \\)",
        "explanation": "Potrošnja više nije funkcija Y nego raspoloživog dohotka Yd."
      },
      {
        "question": "Granična sklonost potrošnji u modelu s porezima?",
        "answer": "\\( \\beta (1 - t) \\) — manja od β, jer se dio svake dodatne jedinice dohotka odvaja za porez.",
        "explanation": "β = 0,8, t = 0,1 → 0,72."
      },
      {
        "question": "MULTIPLIKATOR JAVNE POTROŠNJE (= investicijski)?",
        "answer": "\\( \\frac{dY}{dG} = \\frac{1}{1 - \\beta(1-t)} \\) — pozitivan i NAJJAČI od svih fiskalnih multiplikatora.",
        "explanation": "Isti je kao multiplikator investicija u modelu Y = C + I + G."
      },
      {
        "question": "MULTIPLIKATOR AUTONOMNIH POREZA?",
        "answer": "\\( \\frac{dY}{dT_a} = \\frac{-\\beta}{1 - \\beta(1-t)} \\) — NEGATIVAN i po iznosu slabiji od multiplikatora G.",
        "explanation": "Rast Ta smanjuje Y. Porezna stopa t djeluje u istom smjeru kao Ta."
      },
      {
        "question": "MULTIPLIKATOR TRANSFERA?",
        "answer": "\\( \\frac{dY}{dTR} = \\frac{\\beta}{1 - \\beta(1-t)} \\) — pozitivan, isti iznos kao kod Ta, ali slabiji od multiplikatora G.",
        "explanation": "Transfer ide preko Yd, pa ga „smanjuje” β (dio se uštedi)."
      },
      {
        "question": "Zašto je multiplikator u modelu Y = C + I + G MANJI nego u Y = C + I?",
        "answer": "Jer porezi „odlijevaju” dio svakog kruga dohotka: \\( \\frac{1}{1-\\beta(1-t)} < \\frac{1}{1-\\beta} \\).",
        "explanation": "β = 0,9, t = 0,1: 5,26 umjesto 10."
      },
      {
        "question": "Temeljni identitet TROSEKTORSKOG modela (štednja)?",
        "answer": "\\( S - I = G + TR - T \\)",
        "explanation": "Proračunski deficit (G + TR > T) financira se viškom štednje nad investicijama."
      },
      {
        "question": "Kako se računa SALDO PRORAČUNA?",
        "answer": "\\( B = T - (G + TR) \\); T > G + TR → suficit, T < G + TR → deficit.",
        "explanation": "T = Ta + tY — uvijek uvrsti RAVNOTEŽNI Y."
      },
      {
        "question": "RECESIJSKI i INFLACIJSKI BDP jaz?",
        "answer": "Recesijski: ravnotežni Y manji od potencijalnog → ekspanzivne mjere. Inflacijski: Y veći od potencijalnog → restriktivne mjere.",
        "explanation": "Jaz = |Yp − Y|."
      },
      {
        "question": "Kako izračunati potrebnu promjenu instrumenta za zatvaranje jaza?",
        "answer": "\\( \\Delta \\text{instrumenta} = \\frac{\\Delta Y}{\\text{multiplikator tog instrumenta}} \\)",
        "explanation": "Kod Ta je multiplikator negativan → dobiješ negativan ΔTa = smanjenje poreza."
      },
      {
        "question": "EKSPANZIVNA fiskalna politika — što se radi?",
        "answer": "Povećava se G i TR, smanjuju se autonomni porezi Ta i porezna stopa t → AD i Y rastu.",
        "explanation": "Koristi se kod recesijskog jaza (nezaposlenosti)."
      },
      {
        "question": "RESTRIKTIVNA fiskalna politika — što se radi?",
        "answer": "Smanjuje se G i TR, povećavaju se Ta i t → AD i Y padaju.",
        "explanation": "Koristi se kod inflacijskog jaza."
      },
      {
        "question": "Koje su varijable ENDOGENE, a koje EGZOGENE u trosektorskom modelu?",
        "answer": "Endogene (nepoznanice): Y i C. Egzogene (zadane): I, G, α, β, Ta, t i TR.",
        "explanation": "Vježba 5, „rješavanje makroekonomskog modela”."
      }
    ],
    "quiz": [
      {
        "question": "Zadano: α = 100, β = 0,9, TR = 10, t = 10 %, Ta = 5, I = G = 100. Ravnotežni domaći proizvod iznosi:",
        "options": ["1 508,8", "1 448,7", "1 325,5", "1 602,6"],
        "correct": 3
      },
      {
        "question": "Zadano: α = 100, β = 0,9, TR = 10, t = 10 %, Ta = 5, I = G = 100, ravnotežni Y = 1 602,6. Raspoloživi dohodak iznosi:",
        "options": ["1 356,35", "1 225,40", "1 447,34", "1 505,28"],
        "correct": 2
      },
      {
        "question": "β = 0,9 i t = 10 %. Multiplikator javne potrošnje i njegovo značenje:",
        "options": ["10 — rast G za 1 povećava Y za 10", "5,26 — rast G za 1 povećava Y za 5,26", "4,74 — rast G za 1 povećava Y za 4,74", "5,26 — rast Y za 1 povećava G za 5,26"],
        "correct": 1
      },
      {
        "question": "Ravnotežni Y = 1 602,6, potencijalni 2 000, β = 0,9, t = 10 %. Što treba učiniti s transferima?",
        "options": ["Recesijski jaz — povećati transfere za 83,9", "Recesijski jaz — povećati transfere za 75,5", "Inflacijski jaz — smanjiti transfere za 83,9", "Inflacijski jaz — smanjiti transfere za 397,4"],
        "correct": 0
      },
      {
        "question": "Ako su investicije 500, štednja 700, budžetska potrošnja 400 i porezi 600, koliki su transferi u trosektorskom modelu?",
        "options": ["200", "0", "600", "400"],
        "correct": 3
      },
      {
        "question": "Razina proizvodnje je 1 000, porezna stopa 10 %, autonomni porezi 10, transferi 20. Raspoloživi dohodak iznosi:",
        "options": ["890", "930", "910", "1 010"],
        "correct": 2
      },
      {
        "question": "Ravnotežni Y = 1 000, potencijalni 1 200, β = 0,7, t = 10 %. Što treba učiniti s autonomnim porezima?",
        "options": ["Povećati ih za oko 105,7", "Smanjiti ih za oko 105,7", "Smanjiti ih za 200", "Smanjiti ih za oko 74"],
        "correct": 1
      },
      {
        "question": "Ravnotežni Y = 1 500, potencijalni 1 800, β = 0,8, t = 5 %. Za koliko treba povećati transfere?",
        "options": ["90", "72", "300", "60"],
        "correct": 0
      },
      {
        "question": "Ravnotežni Y = 1 456,25, potencijalni 1 600, investicijski multiplikator 3,125. Potrebna promjena investicija je:",
        "options": ["Povećanje za 57,5", "Smanjenje za 46", "Povećanje za 143,75", "Povećanje za 46"],
        "correct": 3
      },
      {
        "question": "Multiplikator javne potrošnje u trosektorskom modelu u odnosu na multiplikator autonomnih poreza je:",
        "options": ["Istog predznaka i istog iznosa", "Suprotnog predznaka, ali istog iznosa", "Suprotnog predznaka i po iznosu veći", "Istog predznaka, ali po iznosu manji"],
        "correct": 2
      },
      {
        "question": "Investicijski multiplikator u dvosektorskom modelu (Y = C + I) u odnosu na onaj u trosektorskom modelu je:",
        "options": ["Manji i istog predznaka", "Veći i istog predznaka", "Jednak", "Veći i suprotnog predznaka"],
        "correct": 1
      },
      {
        "question": "Ako je multiplikator javne potrošnje 3, točna je tvrdnja:",
        "options": ["Smanjenje javne potrošnje za 100 smanjuje BDP za 300", "Smanjenje javne potrošnje za 100 povećava BDP za 300", "Povećanje transfera za 100 smanjuje BDP za 300", "Povećanje BDP-a za 1 povećava javnu potrošnju za 3"],
        "correct": 0
      },
      {
        "question": "Povećanje autonomnih poreza — koja je kombinacija posljedica točna?",
        "options": ["Povećava BDP, zaposlenost i osobnu potrošnju te smanjuje suficit", "Smanjuje multiplikator autonomnih poreza i povećava zaposlenost", "Smanjuje recesijski BDP jaz i povećava raspoloživi dohodak", "Smanjuje BDP i zaposlenost, a povećava ukupne poreze i suficit"],
        "correct": 3
      },
      {
        "question": "Ravnotežni Y = 1 000, potencijalni 1 200 (trosektorski model). Koja je mjera ispravna?",
        "options": ["Povećati autonomne poreze da se otkloni recesijski jaz od 200", "Smanjiti investicije da se otkloni inflacijski jaz od 200", "Smanjiti poreznu stopu da se otkloni recesijski jaz od 200", "Povećati transfere da se otkloni inflacijski jaz od 200"],
        "correct": 2
      },
      {
        "question": "Multiplikator transfera iznosi 5. To znači:",
        "options": ["Povećanje BDP-a za 1 jedinicu povećava transfere za 5 jedinica", "Povećanje transfera za 1 jedinicu povećava BDP za 5 jedinica", "Povećanje transfera za 5 jedinica povećava BDP za 1 jedinicu", "Povećanje transfera za 1 jedinicu smanjuje BDP za 5 jedinica"],
        "correct": 1
      },
      {
        "question": "Zadano: α = 120, β = 0,8, TR = 10, t = 10 %, Ta = 0, I = G = 100. Saldo proračuna je:",
        "options": ["Suficit od oko 7,14", "Deficit od oko 7,14", "Suficit od 17,14", "Deficit od 110"],
        "correct": 0
      },
      {
        "question": "C = 0,8Yd + 120, TR = 30, t = 15 %, Ta = 10, I = 150, G = 100. Ravnotežni Y iznosi:",
        "options": ["1 930,00", "1 131,25", "1 250,00", "1 206,25"],
        "correct": 3
      },
      {
        "question": "Želimo li povećati ekonomski rast, treba (3 točna odgovora s predavanja):",
        "options": ["Povećati autonomne poreze, poreznu stopu i štednju", "Povećati transfere, poreznu stopu i recesijski jaz", "Povećati transfere, državnu i osobnu potrošnju", "Povećati štednju, autonomne poreze i državnu potrošnju"],
        "correct": 2
      },
      {
        "question": "Koji instrument fiskalne politike po jedinici NAJJAČE mijenja domaći proizvod?",
        "options": ["Transferi TR", "Javna potrošnja G", "Autonomni porezi Ta", "Svi jednako"],
        "correct": 1
      },
      {
        "question": "β = 0,9, t = 10 %, Ta = 5, TR = 10, I = G = 100 (Y = 1 602,6). Kako povećati BDP za 1 000 pomoću autonomnih poreza?",
        "options": ["Smanjiti Ta za oko 211,1", "Povećati Ta za oko 211,1", "Smanjiti Ta za oko 190", "Smanjiti Ta za 1 000"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Raspoloživi dohodak Yd = Y − T + TR uvijek je manji od Y jer je umanjen za _______ (a uvećan za transfere).",
        "answer": "poreze",
        "hint": "T = Ta + tY."
      },
      {
        "sentence": "Multiplikator javne potrošnje glasi 1 / (1 − β(1 − _______)).",
        "answer": "t",
        "hint": "Porezna stopa."
      },
      {
        "sentence": "Multiplikator autonomnih poreza ima _______ predznak.",
        "answer": "negativan",
        "hint": "Rast poreza smanjuje Y."
      },
      {
        "sentence": "Temeljni identitet trosektorskog modela glasi S − I = G + TR − _______.",
        "answer": "T",
        "hint": "Porezi."
      },
      {
        "sentence": "Ako je ravnotežni BDP manji od potencijalnog, u privredi vlada _______ BDP jaz.",
        "answer": "recesijski",
        "hint": "Nezaposlenost."
      },
      {
        "sentence": "Kod recesijskog jaza autonomne poreze treba _______, a transfere _______ (upiši „povećati” ili „smanjiti”).",
        "answer": "smanjiti",
        "answers": ["smanjiti", "povećati"],
        "hint": "Dvije praznine — obje mjere su ekspanzivne."
      },
      {
        "sentence": "Uz β = 0,8 i t = 0,1 multiplikator investicija iznosi _______ (dvije decimale, decimalni zarez).",
        "answer": "3,57",
        "hint": "1 / 0,28 — upiši u obliku 3,57."
      }
    ],
    "learn": {
      "title": "Fiskalna politika — trosektorski model i multiplikatori",
      "content":
        '<h3>Što je fiskalna politika</h3>' +
        '<p><strong>Fiskalna politika</strong> je upravljanje <strong>fiskalnim prihodima</strong> (porezima) i <strong>fiskalnim rashodima</strong> (državnom potrošnjom G i transferima TR) radi ostvarenja makroekonomskih ciljeva (rast BDP-a, zaposlenost, stabilnost cijena).</p>' +
        '<ul>' +
        '<li>Uvođenje javne potrošnje G u model <strong>povećava agregatnu potražnju</strong> i ravnotežni domaći proizvod — pozitivno djeluje na rast.</li>' +
        '<li>G se <strong>financira porezima</strong> i/ili <strong>proračunskim deficitom</strong> (zaduživanjem kod financijskog ili nefinancijskog sektora).</li>' +
        '<li>Uvođenje <strong>poreza smanjuje</strong> domaći proizvod. Porezi su <strong>rastuća funkcija dohotka</strong>; rast Ta ili t povećava ukupne poreze.</li>' +
        '<li>Država nastoji imati <strong>uravnotežen proračun ili proračunski deficit</strong>, jer to poticajno djeluje na ekonomski rast (stav predavanja).</li>' +
        '</ul>' +

        '<h4>Model Y = C + I + G (trosektorski model)</h4>' +
        '<div class="formula-box">\\[ Y = C + I + G \\qquad C = \\alpha + \\beta Y_d \\qquad Y_d = Y - T + TR \\qquad T = T_a + tY \\]' +
        '\\[ C = \\alpha + \\beta\\,(Y - (T_a + tY) + TR) \\qquad S - I = G + TR - T \\]</div>' +
        '<ul>' +
        '<li><strong>Endogene varijable</strong> (nepoznanice): Y i C. <strong>Egzogene</strong> (zadane): I, G, α, β, Ta, t, TR.</li>' +
        '<li><strong>Raspoloživi dohodak</strong> Yd je uvijek manji od ravnotežnog Y (umanjen je za poreze, uvećan za transfere).</li>' +
        '<li><strong>Osobna potrošnja</strong> je sada funkcija Yd, a ne Y — niža je nego u modelu Y = C + I jer se dio sredstava „gubi” na poreze.</li>' +
        '<li><strong>Granična sklonost potrošnji</strong> u ovom modelu je \\( \\beta(1-t) \\).</li>' +
        '<li><strong>Funkcija štednje</strong> \\( S - I = G + TR - T \\): eventualni višak u proračunu (T > G + TR) dodatni je izvor financiranja investicija; ako je G veći od T, investicije moraju biti manje od štednje — dio štednje troši se na financiranje deficita.</li>' +
        '</ul>' +

        '<h4>Četiri multiplikatora fiskalne politike</h4>' +
        '<table>' +
        '<tr><th>Instrument</th><th>Multiplikator</th><th>Predznak i jačina</th></tr>' +
        '<tr><td>Javna potrošnja G (= investicije I)</td><td>\\( \\frac{1}{1-\\beta(1-t)} \\)</td><td>pozitivan, najjači</td></tr>' +
        '<tr><td>Autonomni porezi Ta</td><td>\\( \\frac{-\\beta}{1-\\beta(1-t)} \\)</td><td>negativan, slabiji od G</td></tr>' +
        '<tr><td>Porezna stopa t</td><td>djeluje u istom smjeru kao Ta</td><td>negativan</td></tr>' +
        '<tr><td>Transferi TR</td><td>\\( \\frac{\\beta}{1-\\beta(1-t)} \\)</td><td>pozitivan, slabiji od G</td></tr>' +
        '</table>' +
        '<ul>' +
        '<li><strong>G</strong>: u situaciji nepotpune zaposlenosti jedinični rast G povećava Y za iznos multiplikatora. Kod nezaposlenosti G se povećava, kod inflacije smanjuje. \\( \\Delta Y = m_G \\cdot \\Delta G \\).</li>' +
        '<li><strong>Ta</strong>: promjena Ta mijenja Yd → osobnu potrošnju i štednju → Y. Rast Ta smanjuje Y. Kod nezaposlenosti Ta se smanjuje, kod inflacije povećava.</li>' +
        '<li><strong>t</strong>: rast porezne stope povećava graničnu sklonost štednji (smanjuje graničnu sklonost potrošnji), smanjuje AD i Y. Kod nezaposlenosti t se smanjuje, kod inflacije povećava.</li>' +
        '<li><strong>TR</strong>: rast transfera povećava Yd i osobnu potrošnju. Kod nezaposlenosti TR se povećava, kod inflacije smanjuje.</li>' +
        '</ul>' +
        '<div class="tip-box"><strong>Zašto je G jači od TR?</strong> Javna potrošnja je izravno dio AD (cijeli iznos ulazi u prvi krug potrošnje). Transfer najprije postaje raspoloživi dohodak, od kojeg se potroši samo dio β, a ostatak uštedi. Zato je \\( m_{TR} = \\beta \\cdot m_G \\). Isto vrijedi za Ta, samo s negativnim predznakom: \\( m_{Ta} = -\\beta \\cdot m_G \\).</div>' +
        '<div class="tip-box"><strong>Multiplikator s porezima vs bez njih:</strong> bez poreza \\( \\frac{1}{1-\\beta} \\), s porezima \\( \\frac{1}{1-\\beta(1-t)} \\) — uvijek manji. Pozitivni učinak potrošnje na rast BDP-a u modelu s državom je slabiji jer porezi odlijevaju dio svakog kruga dohotka.</div>' +

        '<h4>Riješeni zadatak 1 (predavanje): α = 120, β = 0,8, TR = 10, t = 10 %, I = G = 100</h4>' +
        '<div class="example-box"><strong>A) Ravnotežni domaći proizvod.</strong> Ta nisu zadani → Ta = 0.<br>' +
        '• \\( Y_d = Y - (0 + 0{,}1Y) + 10 = 0{,}9Y + 10 \\)<br>' +
        '• \\( C = 120 + 0{,}8(0{,}9Y + 10) = 120 + 0{,}72Y + 8 = 128 + 0{,}72Y \\)<br>' +
        '• \\( Y = 128 + 0{,}72Y + 100 + 100 \\Rightarrow 0{,}28Y = 328 \\Rightarrow Y = 1\\,171{,}43 \\)<br>' +
        '• \\( Y_d = 0{,}9 \\cdot 1\\,171{,}43 + 10 = 1\\,064{,}29 \\) — manji od Y.<br>' +
        '<strong>B) Osobna potrošnja:</strong> \\( C = 128 + 0{,}72 \\cdot 1\\,171{,}43 = 971{,}43 \\).<br>' +
        '<strong>C) Multiplikator bez i s porezima:</strong> \\( \\frac{1}{1-0{,}8} = 5 \\); \\( \\frac{1}{1-0{,}8(1-0{,}1)} = \\frac{1}{0{,}28} = 3{,}57 \\). Povećanje investicija za 1 jedinicu povećava BDP za 5 odnosno 3,57 jedinica kroz određeno vrijeme.<br>' +
        '<strong>D) Proračun:</strong> \\( B = T_a + tY - (G + TR) = 0 + 117{,}14 - 110 = 7{,}14 \\) → prihodi veći od rashoda → <strong>proračunski suficit</strong>.<br>' +
        '<strong>E) Potencijalni BDP 1 500:</strong> recesijski jaz \\( 1\\,500 - 1\\,171{,}43 = 328{,}57 \\). Potrebno je provesti ekspanzivne mjere — povećati investicije: \\( \\Delta I = \\frac{328{,}57}{3{,}57} = 92{,}0 \\) (predavanje: 92,04 zbog zaokruženog multiplikatora).</div>' +

        '<h4>Riješeni zadatak 2 (vježba 5 / Aktivnost 2): α = 100, β = 0,9, TR = 10, t = 10 %, Ta = 5, I = G = 100</h4>' +
        '<div class="example-box"><strong>1. korak — model:</strong> Y = C + I + G; α = 100, β = 0,9, Ta = 5, t = 0,10, TR = 10, I = G = 100.<br>' +
        '<strong>2. korak — C:</strong> \\( C = 100 + 0{,}9(Y - 5 - 0{,}1Y + 10) = 100 + 0{,}9(0{,}9Y + 5) = 104{,}5 + 0{,}81Y \\)<br>' +
        '<strong>3. korak — Y:</strong> \\( Y = 104{,}5 + 0{,}81Y + 200 \\Rightarrow 0{,}19Y = 304{,}5 \\Rightarrow Y = 1\\,602{,}6 \\)<br>' +
        '<strong>4. korak — Yd:</strong> \\( Y_d = 1\\,602{,}6 - (5 + 160{,}26) + 10 = 1\\,447{,}34 \\)<br>' +
        '<strong>Multiplikator G:</strong> \\( \\frac{1}{1 - 0{,}9 \\cdot 0{,}9} = \\frac{1}{0{,}19} = 5{,}26 \\) (bez fiskalne politike \\( \\frac{1}{0{,}1} = 10 \\)). Jedinično povećanje G povećava Y za 5,26 jedinica — manji učinak nego u ekonomiji bez fiskalne politike.<br>' +
        '<strong>Proračun:</strong> \\( T = 5 + 0{,}1 \\cdot 1\\,602{,}63 = 165{,}26 \\); \\( B = 165{,}26 - (100 + 10) = 55{,}26 \\) → <strong>suficit</strong>. Sa stajališta što bržeg rasta suficit nije poticajan (država više uzima nego vraća u gospodarstvo); prostor postoji za ekspanzivne mjere.<br>' +
        '<strong>Potencijalni Y = 2 000:</strong> recesijski jaz 397,37; \\( m_{TR} = \\frac{0{,}9}{0{,}19} = 4{,}74 \\) → \\( \\Delta TR = \\frac{397{,}37}{4{,}74} = 83{,}9 \\) — transfere treba <strong>povećati za 83,9</strong>.<br>' +
        '<strong>Recesijski jaz 500 pomoću transfera (Priprema za 2. kolokvij):</strong> \\( \\Delta TR = 500 / 4{,}737 = 105{,}56 \\).<br>' +
        '<strong>Rast BDP-a za 1 000 pomoću autonomnih poreza:</strong> \\( m_{Ta} = -\\frac{0{,}9}{0{,}19} = -4{,}737 \\) → \\( \\Delta T_a = \\frac{1\\,000}{-4{,}737} = -211{,}1 \\) — autonomne poreze treba <strong>smanjiti za 211,1</strong>.</div>' +
        '<div class="warning-box"><strong>Česta greška:</strong> za transfere se uzme multiplikator G (5,26) pa se dobije 75,5 umjesto 83,9. Transferi i porezi imaju β u brojniku!</div>' +

        '<h4>Temeljni identitet — Priprema za 2. kolokvij, pitanje 2</h4>' +
        '<div class="example-box"><strong>Zadatak:</strong> investicije su 500, štednja 700, budžetska potrošnja 400, porezi 600. Koliko iznose transferi u trosektorskom modelu?<br>' +
        '• Formula koju TREBA koristiti — temeljni identitet trosektorskog modela: \\( S - I = G + TR - T \\)<br>' +
        '• Uvrštavanje: \\( 700 - 500 = 400 + TR - 600 \\Rightarrow 200 = TR - 200 \\)<br>' +
        '• \\( TR = 400 \\)<br>' +
        '<strong>Provjera i tumačenje:</strong> rashodi države G + TR = 800 veći su od poreza 600 → proračunski deficit 200, koji se financira viškom štednje nad investicijama (S − I = 200).</div>' +
        '<div class="warning-box"><strong>Česta greška:</strong> zamijeniti strane identiteta (npr. I − S = G + TR − T) pa dobiti TR = 0. Lijevo je uvijek višak štednje S − I, desno proračunski deficit G + TR − T.</div>' +

        '<h4>Riješeni primjeri s predavanja: autonomni porezi i transferi</h4>' +
        '<div class="example-box"><strong>Primjer 2 — autonomni porezi:</strong> Y = 1 000, potencijalni 1 200, β = 0,7, t = 10 %.<br>' +
        '• \\( m_{Ta} = -\\frac{0{,}7}{1 - 0{,}7 \\cdot 0{,}9} = -\\frac{0{,}7}{0{,}37} = -1{,}89 \\) · recesijski jaz = 200<br>' +
        '• \\( \\Delta T_a = \\frac{200}{-1{,}892} = -105{,}7 \\) → autonomne poreze treba <strong>SMANJITI</strong> za oko 105,7 (predavanje s multiplikatorom zaokruženim na −1,89 dobiva 105,82).</div>' +
        '<div class="example-box"><strong>Primjer 3 — transferi:</strong> Y = 1 500, potencijalni 1 800, β = 0,8, t = 5 %.<br>' +
        '• \\( m_{TR} = \\frac{0{,}8}{1 - 0{,}8 \\cdot 0{,}95} = \\frac{0{,}8}{0{,}24} = 3{,}33 \\) · recesijski jaz = 300<br>' +
        '• \\( \\Delta TR = \\frac{300}{3{,}333} = 90 \\) → transfere treba <strong>POVEĆATI</strong> za 90 (predavanje dijeli s 3,33 pa piše 90,09).</div>' +
        '<div class="example-box"><strong>Vježba 5, zadatak 2 i 3:</strong> Y = 1 456,25, potencijalni 1 600, investicijski multiplikator 3,125.<br>' +
        '• recesijski jaz 143,75 → \\( \\Delta I = 143{,}75 / 3{,}125 = 46 \\)<br>' +
        '• pomoću transfera (multiplikator TR = 2,5): \\( \\Delta TR = 143{,}75 / 2{,}5 = 57{,}5 \\). (Brojke odgovaraju β = 0,8 i t = 15 %.)</div>' +

        '<h4>Zadaci za vježbu 2 (vježba 5) — riješeni</h4>' +
        '<div class="example-box"><strong>1.</strong> C = 0,8Yd + 120, TR = 30, t = 15 %, Ta = 10, I = 150, G = 100.<br>' +
        'a) \\( C = 120 + 0{,}8(Y - 10 - 0{,}15Y + 30) = 136 + 0{,}68Y \\); \\( Y = 136 + 0{,}68Y + 250 \\Rightarrow 0{,}32Y = 386 \\Rightarrow Y = 1\\,206{,}25 \\)<br>' +
        'b) \\( Y_d = 0{,}85 \\cdot 1\\,206{,}25 + 20 = 1\\,045{,}31 \\)<br>' +
        'c) \\( m_I = 1/0{,}32 = 3{,}125 \\) (bez poreza \\( 1/0{,}2 = 5 \\)) — rast I za 1 povećava Y za 3,125.<br>' +
        'd) uz Y = 1 000: \\( C = 136 + 680 = 816 \\)<br>' +
        'e) potencijalni 2 000 → recesijski jaz 793,75: transferi +317,5 (\\( m_{TR} = 2{,}5 \\)); autonomni porezi −317,5 (\\( m_{Ta} = -2{,}5 \\)); javna potrošnja +254; investicije +254.<br>' +
        '<strong>2.</strong> Ta = 50, t = 5 %, TR = 150, Y = 1 000: \\( Y_d = 1\\,000 - (50 + 50) + 150 = 1\\,050 \\).<br>' +
        '<strong>3.</strong> Y = 1 500, potencijalni 2 000, β = 0,8, t = 15 %: \\( m_{Ta} = -0{,}8/0{,}32 = -2{,}5 \\) → \\( \\Delta T_a = 500 / (-2{,}5) = -200 \\) → Ta smanjiti za 200.<br>' +
        '<strong>4.</strong> α = 200, β = 0,9, Ta = 10, TR = 20, t = 10 % — izvor ne zadaje I ni G, pa se rješava do reduciranog oblika: \\( C = 209 + 0{,}81Y \\) → \\( Y = \\frac{209 + I + G}{0{,}19} \\) (npr. uz I = G = 100: Y = 2 152,63).</div>' +

        '<h4>Pitanja s kolokvija (tip „odaberite točne odgovore”) — ključ</h4>' +
        '<ul>' +
        '<li><strong>Povećanje autonomnih poreza:</strong> smanjuje zaposlenost i BDP, povećava ukupne poreze, povećava suficit / smanjuje deficit. NE mijenja multiplikator Ta (on ovisi samo o β i t) i NE smanjuje recesijski jaz (povećava ga).</li>' +
        '<li><strong>Multiplikator G = 3:</strong> rast G (ili I) za 1 → Y +3; smanjenje G za 100 → Y −300; u recesiji je bolji veći multiplikator (npr. 4).</li>' +
        '<li><strong>m_G vs m_Ta:</strong> različitog (suprotnog) predznaka i različitog iznosa; m_G je po iznosu veći.</li>' +
        '<li><strong>Investicijski multiplikator 2-sektorski vs 3-sektorski:</strong> u 2-sektorskom je veći, istog predznaka.</li>' +
        '<li><strong>Y = 1 000 &lt; Yp = 1 200:</strong> recesijski jaz 200 → smanjiti poreznu stopu ili povećati investicije (G, TR).</li>' +
        '<li><strong>Za smanjenje recesijskog jaza</strong> poželjno je imati što veći investicijski multiplikator, multiplikator G i multiplikator TR, te što veću elastičnost potrošnje na dohodak; pomaknuti AD, potrošnju i investicije udesno.</li>' +
        '</ul>'
    }
  },
  "m2TaxesBudget": {
    "name": "Porezi, proračun i mrtvi teret oporezivanja",
    "icon": "fa-file-invoice-dollar",
    "color": "#8b5cf6",
    "flashcards": [
      {
        "question": "Funkcija poreza?",
        "answer": "\\( T = T_a + tY \\) — autonomni porezi Ta plus porezi koji rastu s dohotkom (t = granična porezna stopa).",
        "explanation": "Porezi su rastuća funkcija dohotka (BDP-a)."
      },
      {
        "question": "PROSJEČNA porezna stopa?",
        "answer": "\\( T / Y \\) — prosječno porezno opterećenje domaćeg proizvoda.",
        "explanation": "T = 110, Y = 1 000 → 11 %."
      },
      {
        "question": "GRANIČNA porezna stopa?",
        "answer": "\\( dT / dY = t \\) — koji se dio DODATNE jedinice dohotka oduzima u obliku poreza.",
        "explanation": "t = 0,1 → od svakog dodatnog eura 10 centi ide državi."
      },
      {
        "question": "ELASTIČNOST poreza na dohodak?",
        "answer": "\\( E_{T,Y} = \\frac{dT/dY}{T/Y} \\) — za koliko % rastu porezi kad dohodak poraste 1 %.",
        "explanation": "Omjer granične i prosječne porezne stope."
      },
      {
        "question": "Elastičnost poreza veća od 1 znači…",
        "answer": "PROGRESIVNE poreze — porezi rastu brže od dohotka. Manja od 1 → degresivni porezi.",
        "explanation": "E = 1,5: rast dohotka 1 % → porezi +1,5 %."
      },
      {
        "question": "Kako uvođenje poreza djeluje na gospodarstvo (predavanje)?",
        "answer": "Smanjuje efikasnost, smanjuje multiplikativne učinke i osobnu potrošnju; ravnoteža je na nižoj razini outputa.",
        "explanation": "Teorija: porezi su negativno korelirani s ekonomskim rastom."
      },
      {
        "question": "NEIZRAVNI porezi — primjeri?",
        "answer": "PDV (porez na promet / potrošnju) i trošarine (automobili, jahte, naftni derivati, duhan, alkohol, kava…).",
        "explanation": "Plaćaju se pri potrošnji."
      },
      {
        "question": "IZRAVNI porezi — primjeri?",
        "answer": "Porez na dohodak i porez na dobit.",
        "explanation": "Plaćaju se na dohodak/dobit subjekta."
      },
      {
        "question": "Što je POTROŠAČKI VIŠAK?",
        "answer": "Vrijednost koju je potrošač spreman platiti minus cijena koju stvarno plaća; površina između krivulje potražnje i cijene.",
        "explanation": "Bez poreza: površina A + B + C."
      },
      {
        "question": "Što je PROIZVOĐAČKI VIŠAK?",
        "answer": "Ono što proizvođač dobiva na tržištu minus trošak proizvodnje; površina između cijene i krivulje ponude.",
        "explanation": "Bez poreza: površina D + E + F."
      },
      {
        "question": "Što je MRTVI TERET OPOREZIVANJA?",
        "answer": "Smanjenje ukupnog viška nakon uvođenja poreza koje ne pripada nikome (ni državi) — na grafu površina C + E.",
        "explanation": "Porez je smanjio višak potrošača i proizvođača više nego što je država prihodovala."
      },
      {
        "question": "O čemu ovisi veličina mrtvog tereta?",
        "answer": "O cjenovnoj elastičnosti ponude i potražnje (veća elastičnost → veći teret) i o veličini poreza.",
        "explanation": "Udvostručenje porezne stope ≈ učetverostručenje mrtvog tereta."
      },
      {
        "question": "Porezni prihod države na grafu poreza?",
        "answer": "\\( Q_2 \\cdot T \\) — nova (manja) količina puta iznos poreza; površina B + D.",
        "explanation": "Kupci plaćaju Pb (višu), prodavači dobivaju Ps (nižu) cijenu."
      },
      {
        "question": "Koliki je proračunski deficit/dug RH 2024. (Eurostat, slajd predavanja)?",
        "answer": "Deficit oko 1,9 % BDP-a (−1 673 mil. EUR), javni dug 57,4 % BDP-a.",
        "explanation": "Dug je pao sa 78,2 % (2021.) — ispod Maastrichtske granice od 60 %."
      }
    ],
    "quiz": [
      {
        "question": "Ako je elastičnost poreza na dohodak 1,5, radi se o:",
        "options": ["Degresivnim porezima", "Proporcionalnim porezima", "Autonomnim porezima", "Progresivnim porezima"],
        "correct": 3
      },
      {
        "question": "Elastičnost poreza na dohodak je 1,5. Koja je tvrdnja u skladu s predavanjem?",
        "options": ["Povoljnija je situacija nego uz elastičnost 0,8", "Uvođenje poreza povećava efikasnost gospodarstva", "Povoljnija je situacija nego uz elastičnost 3", "Poželjno je da elastičnost bude što veća"],
        "correct": 2
      },
      {
        "question": "Uvođenje poreza u gospodarstvu:",
        "options": ["Povećava efikasnost i jača multiplikativne učinke", "Smanjuje efikasnost, multiplikator i osobnu potrošnju", "Povećava osobnu potrošnju i raspoloživi dohodak", "Ne utječe na multiplikator ni na osobnu potrošnju"],
        "correct": 1
      },
      {
        "question": "Povećanje poreza je pozitivna mjera u uvjetima:",
        "options": ["Inflacijskog BDP jaza", "Recesijskog BDP jaza", "Visoke nezaposlenosti", "Pada agregatne potražnje"],
        "correct": 0
      },
      {
        "question": "Y = 1 000, T = 110. Prosječna porezna stopa iznosi:",
        "options": ["10 %", "1,1 %", "0,909", "11 %"],
        "correct": 3
      },
      {
        "question": "T = 10 + 0,1Y, Y = 1 000. Elastičnost poreza na dohodak je (na tri decimale):",
        "options": ["1,100", "0,100", "0,909", "0,110"],
        "correct": 2
      },
      {
        "question": "Granična porezna stopa pokazuje:",
        "options": ["Prosječno porezno opterećenje cijelog BDP-a", "Dio dodatne jedinice dohotka koji ide u porez", "Postotni rast poreza pri rastu dohotka od 1 %", "Omjer autonomnih poreza i ukupnih poreza"],
        "correct": 1
      },
      {
        "question": "Mrtvi teret oporezivanja je:",
        "options": ["Smanjenje ukupnog viška koje ne pripada nikome", "Porezni prihod države", "Potrošački višak nakon poreza", "Razlika cijene koju plaća kupac i cijene prije poreza"],
        "correct": 0
      },
      {
        "question": "Mrtvi teret oporezivanja je veći kada su:",
        "options": ["Ponuda i potražnja savršeno neelastične", "Porezi manji", "Cijene stabilne", "Ponuda i potražnja cjenovno elastičnije"],
        "correct": 3
      },
      {
        "question": "Nakon uvođenja poreza cijena koju plaćaju potrošači (Pb) i cijena koju dobivaju proizvođači (Ps):",
        "options": ["Obje rastu", "Obje padaju", "Pb raste, Ps pada", "Pb pada, Ps raste"],
        "correct": 2
      },
      {
        "question": "Prije poreza ukupni višak je A+B+C+D+E+F, nakon poreza A+B+D+F. Mrtvi teret je:",
        "options": ["B + D", "C + E", "A + F", "B + C + D + E"],
        "correct": 1
      },
      {
        "question": "Ako se porezna stopa udvostruči, mrtvi teret oporezivanja približno se:",
        "options": ["Učetverostruči", "Udvostruči", "Ostane isti", "Utrostruči"],
        "correct": 0
      },
      {
        "question": "Koji je porez NEIZRAVAN?",
        "options": ["Porez na dohodak", "Porez na dobit", "Autonomni porez na dohodak", "PDV"],
        "correct": 3
      },
      {
        "question": "Cilj ekspanzivne fiskalne politike u području poreza je:",
        "options": ["Povećati autonomne poreze i poreznu stopu", "Povećati samo poreznu stopu", "Smanjiti autonomne poreze i poreznu stopu", "Smanjiti transfere"],
        "correct": 2
      },
      {
        "question": "Ukupni rashodi državnog proračuna RH 2015. bili su 118 607 857 tis. kn, a za zdravstvo 8 846 934 tis. kn. Udio zdravstva je:",
        "options": ["8,84 %", "7,46 %", "3,57 %", "74,6 %"],
        "correct": 1
      },
      {
        "question": "Hrvatska 2024. (Eurostat): BDP 85 905 mil. EUR, javni dug 49 284 mil. EUR. Dug u % BDP-a je:",
        "options": ["57,4 %", "60,0 %", "78,2 %", "174,3 %"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Funkcija poreza glasi T = Ta + _______Y.",
        "answer": "t",
        "hint": "Granična porezna stopa."
      },
      {
        "sentence": "Elastičnost poreza je omjer granične i _______ porezne stope.",
        "answer": "prosječne",
        "hint": "T/Y."
      },
      {
        "sentence": "Smanjenje ukupnog viška nakon uvođenja poreza naziva se _______ teret oporezivanja.",
        "answer": "mrtvi",
        "hint": "Površina C + E."
      },
      {
        "sentence": "PDV i trošarine su _______ porezi, a porez na dohodak i dobit _______ porezi.",
        "answer": "neizravni",
        "answers": ["neizravni", "izravni"],
        "hint": "Dvije praznine."
      },
      {
        "sentence": "Porezni prihod države na grafu jednak je umnošku nove količine i poreza po jedinici: Q2 · _______ (oznaka poreza).",
        "answer": "T",
        "hint": "Jedno slovo."
      }
    ],
    "learn": {
      "title": "Porezi, proračun i mrtvi teret oporezivanja",
      "content":
        '<h3>Pokazatelji poreza</h3>' +
        '<div class="formula-box">\\[ T = T_a + tY \\qquad \\text{prosječna stopa} = \\frac{T}{Y} \\qquad \\text{granična stopa} = \\frac{dT}{dY} = t \\qquad E_{T,Y} = \\frac{dT/dY}{T/Y} \\]</div>' +
        '<ul>' +
        '<li><strong>Prosječna porezna stopa T/Y</strong> — prosječno opterećenje domaćeg proizvoda porezima.</li>' +
        '<li><strong>Granična porezna stopa t</strong> — koji se dio dodatne jedinice dohotka oduzima u obliku poreza.</li>' +
        '<li><strong>Elastičnost poreza na dohodak</strong> — postotno povećanje poreza koje rezultira iz povećanja dohotka za 1 %. E > 1 → <strong>progresivni</strong> porezi (rastu brže od dohotka); E &lt; 1 → <strong>degresivni</strong>.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Ilustracija (vlastiti primjer za vježbu):</strong> T = 10 + 0,1Y, Y = 1 000 → T = 110.<br>' +
        '• prosječna stopa \\( 110 / 1\\,000 = 11\\% \\) · granična stopa 10 %<br>' +
        '• \\( E = \\frac{0{,}1}{0{,}11} = 0{,}909 \\) → porezi rastu sporije od dohotka (degresivno). Uz T = −50 + 0,2Y (Y = 1 000): \\( E = 0{,}2 / 0{,}15 = 1{,}33 \\) → progresivno.</div>' +
        '<div class="tip-box"><strong>Na kolokviju (pitanje „elastičnost 1,5”):</strong> radi se o progresivnim porezima; uvođenje poreza smanjuje efikasnost gospodarstva; situacija s elastičnošću 1,5 povoljnija je nego s elastičnošću 3 (porezi manje „progrizu” rast dohotka), a nepovoljnija nego s 0,8. NIJE pozitivno da je elastičnost što veća.</div>' +

        '<h4>Vrste poreza</h4>' +
        '<ul>' +
        '<li><strong>Neizravni porezi:</strong> porez na promet (PDV) ili porez na potrošnju; <strong>trošarine</strong> — oporezivanje luksuza i posebnih proizvoda (automobili, jahte, naftni derivati, duhan, pivo, bezalkoholna i alkoholna pića, kava…). Predavanje prikazuje i standardne stope PDV-a u EU (Hrvatska 25 %, među najvišima; Mađarska 27 % najviša).</li>' +
        '<li><strong>Izravni porezi:</strong> porez na dohodak, porez na dobit.</li>' +
        '</ul>' +

        '<h4>Proračun RH — struktura rashoda (slajd predavanja, zadatak za benchmarking)</h4>' +
        '<p>Zadatak s predavanja: a) izračunajte udjele za obranu, zdravstvo i obrazovanje u ukupnim rashodima; b) stope promjena pojedinih rashoda. Podaci: rashodi državnog proračuna prema funkcijskoj klasifikaciji (tis. kn).</p>' +
        '<table>' +
        '<tr><th>Rashod</th><th>2015.</th><th>2016.</th><th>2017.</th><th>Udio 2015. / 2016. / 2017.</th></tr>' +
        '<tr><td>Ukupni rashodi</td><td>118 607 857</td><td>120 228 329</td><td>124 092 829</td><td>100 %</td></tr>' +
        '<tr><td>Obrana</td><td>4 236 907</td><td>4 073 530</td><td>4 439 030</td><td>3,57 / 3,39 / 3,58 %</td></tr>' +
        '<tr><td>Zdravstvo</td><td>8 846 934</td><td>9 533 770</td><td>10 966 039</td><td>7,46 / 7,93 / 8,84 %</td></tr>' +
        '<tr><td>Obrazovanje</td><td>12 244 508</td><td>5 004 760</td><td>5 246 575</td><td>10,32 / 4,16 / 4,23 %</td></tr>' +
        '<tr><td>Socijalna zaštita</td><td>46 644 791</td><td>46 398 951</td><td>47 269 404</td><td>39,33 / 38,59 / 38,09 %</td></tr>' +
        '</table>' +
        '<div class="example-box"><strong>Rješenje (b):</strong> udio = dio / cjelina · 100. Stopa promjene zdravstva 2016./2015.: \\( (9\\,533\\,770 / 8\\,846\\,934 - 1) \\cdot 100 = 7{,}76\\% \\); 2017./2016.: +15,02 %. Obrazovanje 2016./2015.: −59,1 % — tako nagli pad upućuje na promjenu obuhvata/klasifikacije u izvoru, a ne na stvarno prepolovljenje (to treba reći u komentaru). Ukupni rashodi 2017./2015.: +4,62 %. Najveća stavka je <strong>socijalna zaštita</strong> (oko 38–39 %).</div>' +

        '<h4>Deficit i dug — EU i Hrvatska (Eurostat, slajd predavanja)</h4>' +
        '<table>' +
        '<tr><th></th><th>2021.</th><th>2022.</th><th>2023.</th><th>2024.</th></tr>' +
        '<tr><td>Eurozona — deficit (% BDP-a)</td><td>−5,1</td><td>−3,4</td><td>−3,5</td><td>−3,1</td></tr>' +
        '<tr><td>Eurozona — dug (% BDP-a)</td><td>93,8</td><td>89,3</td><td>87,0</td><td>87,1</td></tr>' +
        '<tr><td>Hrvatska — saldo (% BDP-a)</td><td>−2,6</td><td>+0,1</td><td>−0,8</td><td>−1,9</td></tr>' +
        '<tr><td>Hrvatska — dug (% BDP-a)</td><td>78,2</td><td>68,5</td><td>60,9</td><td>57,4</td></tr>' +
        '<tr><td>Italija — dug (% BDP-a)</td><td>145,8</td><td>138,4</td><td>133,9</td><td>134,9</td></tr>' +
        '</table>' +
        '<p>2024. su suficit imale samo Danska, Cipar, Irska, Grčka, Luksemburg i Portugal; najveći deficiti Rumunjska (−9,3 %), Poljska, Francuska i Slovačka. Najniži dug Estonija (23,5 %), najviši Grčka (154,2 %) i Italija. Rashodi eurozone ≈ 49,5 % BDP-a, prihodi ≈ 46,4 %. (Maastrichtski kriteriji iz općeg znanja: deficit do 3 %, dug do 60 % BDP-a.)</p>' +
        '<div class="example-box"><strong>Račun:</strong> Hrvatska 2024.: deficit \\( -1\\,673 / 85\\,905 = -1{,}95\\% \\) BDP-a; dug \\( 49\\,284 / 85\\,905 = 57{,}4\\% \\). Dug u apsolutnom iznosu raste (45 629 → 49 284 mil. EUR), ali udio pada jer nominalni BDP raste brže (+47 % 2021.–2024.).</div>' +

        '<h4>Državno oporezivanje — posljedice (teorija s predavanja)</h4>' +
        '<ul>' +
        '<li>Teorija smatra da su porezi <strong>negativno korelirani s ekonomskim rastom</strong>: veći porezi → niže stope rasta; oporezivanje uvodi neefikasnost.</li>' +
        '<li>Porezi mijenjaju ponašanje: ljudi mogu raditi više i ne smanjiti potrošnju, ili raditi isto i smanjiti potrošnju.</li>' +
        '<li>Porezi utječu na ponudu i potražnju: ravnoteža se uspostavlja na <strong>nižoj razini outputa</strong>; kupci plaćaju višu, a proizvođači dobivaju nižu cijenu; tržište se sužava; alokacija resursa više nije Pareto-efikasna.</li>' +
        '</ul>' +
        '<h4>Mrtvi teret oporezivanja (graf ponude i potražnje)</h4>' +
        '<ul>' +
        '<li><strong>Bez poreza</strong> (ravnoteža Q1, p1): potrošački višak A + B + C, proizvođački višak D + E + F, ukupni višak A + B + C + D + E + F.</li>' +
        '<li><strong>Uvođenjem poreza T</strong>: kupci plaćaju višu cijenu Pb, proizvođači dobivaju nižu Ps, razmjenjuje se manja količina Q2. Potrošački višak = A, proizvođački = F, porezni prihod države = \\( Q_2 \\cdot T \\) = B + D.</li>' +
        '<li>Ukupno blagostanje nakon poreza = A + B + D + F. <strong>Mrtvi teret = C + E</strong> — dio viška koji nije pripao nikome.</li>' +
        '<li><strong>Bitno:</strong> smanjenje blagostanja potrošača i proizvođača veće je od poreznog prihoda koji ubire država.</li>' +
        '</ul>' +
        '<p><strong>Veličina mrtvog tereta</strong> ovisi o (1) cjenovnoj elastičnosti ponude i potražnje — što su elastičnije, to je teret veći (subjekti više mijenjaju ponašanje) i (2) veličini poreza — mrtvi teret raste brže od poreza: udvostruči li se porezna stopa, mrtvi teret se <strong>učetverostruči</strong> (raste s kvadratom stope).</p>' +
        '<div class="warning-box"><strong>Napomena o izvoru:</strong> slajd kaže da teret raste „eksponencijalno” — točnije je <em>kvadratno</em> (primjer „2× stopa → 4× teret” upravo to pokazuje). Također jedan slajd piše „ravnoteža pri nižim cijenama”, a drugi „višoj razini cijena”: obje tvrdnje su dio istog: <strong>kupci plaćaju višu</strong>, a <strong>prodavači primaju nižu</strong> cijenu.</div>'
    }
  },
  "m2Money": {
    "name": "Novac i potražnja za novcem",
    "icon": "fa-coins",
    "color": "#84cc16",
    "flashcards": [
      {
        "question": "MONETARNA ANALIZA vs MONETARNA POLITIKA?",
        "answer": "Analiza objašnjava kako promjene MONETARNIH varijabli utječu na REALNE. Politika promjenama monetarnih varijabli (novčane ponude) nastoji postići željene promjene AD.",
        "explanation": "Monetarne varijable kontrolira monetarna vlast (središnja banka)."
      },
      {
        "question": "Tri FUNKCIJE novca?",
        "answer": "Sredstvo plaćanja (posrednik u razmjeni), mjerilo vrijednosti i pričuva vrijednosti (zgrtanje blaga → štednja).",
        "explanation": "Za mjerilo vrijednosti novac mora biti stabilan."
      },
      {
        "question": "Zašto je funkcija PRIČUVE VRIJEDNOSTI uvjet razvoja?",
        "answer": "Omogućuje razliku dohotka i potrošnje, tj. ŠTEDNJU — a štednja je osnova financiranja investicija.",
        "explanation": "Keynes iz nje izvodi špekulativnu potražnju za novcem."
      },
      {
        "question": "Svojstva novca?",
        "answer": "Prihvatljivost, rijetkost, prepoznatljivost, djeljivost, stabilnost, homogenost, prenosivost i trajnost.",
        "explanation": "Rijetkost = mala i kontrolirana ponuda."
      },
      {
        "question": "Što čini novac M1?",
        "answer": "Kovani i papirnati novac (efektivni) + depoziti po viđenju (depozitni novac). Izražava transakcijsku funkciju.",
        "explanation": "Na slajdovima zvan i „primarni novac” — ne brkati s monetarnom bazom M0."
      },
      {
        "question": "Što čini novac M2?",
        "answer": "M1 + štedni i oročeni depoziti (ne mogu se izdavati čekovi, ali se brzo pretvaraju u gotovinu). Odražava pričuvu vrijednosti.",
        "explanation": "Šira definicija novca („sekundarni novac”)."
      },
      {
        "question": "DEVALVACIJA i REVALVACIJA (mjerilo cijena)?",
        "answer": "Devalvacija = smanjenje mjerila cijena (vrijednosti novca), revalvacija = povećanje. Odlučuje monetarna vlast.",
        "explanation": "Danas je na snazi zlatno-devizni standard."
      },
      {
        "question": "Novac vs NEMONETARNA IMOVINA?",
        "answer": "Novac (gotovina, čekovni računi) služi za transakcije, ali ne nosi kamatu. Nemonetarna imovina (obveznice, dionice) nosi kamatu, ali ne služi za plaćanje.",
        "explanation": "Novac + nemonetarna imovina = financijsko bogatstvo."
      },
      {
        "question": "O čemu ovisi omjer držanja novca i nemonetarne imovine?",
        "answer": "O razini (broju) transakcija i o kamatnoj stopi na nemonetarnu imovinu.",
        "explanation": "Više transakcija → više novca; viša kamata → više obveznica."
      },
      {
        "question": "Tri Keynesova motiva potražnje za novcem?",
        "answer": "Transakcijski (poslovni), zbog neizvjesnosti (opreza) i špekulativni (davanje prednosti likvidnosti).",
        "explanation": "Klasičari: samo funkcija plaćanja; Keynes: plaćanje + pričuva vrijednosti."
      },
      {
        "question": "Transakcijska potražnja L1?",
        "answer": "\\( L_1 = k(Y) \\) — rastuća funkcija dohotka; uz Baumola i Tobina \\( L_1 = f(Y, r) \\), opadajuća funkcija kamatnjaka.",
        "explanation": "Viši kamatnjak = veći oportunitetni trošak gotovine."
      },
      {
        "question": "Špekulativna potražnja L2?",
        "answer": "\\( L_2 = f(r, p) \\) — opadajuća funkcija kamatnjaka i rastuća funkcija stope inflacije.",
        "explanation": "Kad je inflacija veća od kamatnjaka, novac ide u nekretnine i trajna dobra."
      },
      {
        "question": "Ukupna potražnja za novcem?",
        "answer": "\\( L = L_1 + L_2 = k(Y) + l(r, p) \\); uz stabilne cijene \\( L = f(r, Y) \\), \\( dL/dr < 0 \\), \\( dL/dY > 0 \\).",
        "explanation": "Graf: r na okomitoj osi, L na vodoravnoj — opadajuća krivulja."
      },
      {
        "question": "ZAMKA LIKVIDNOSTI?",
        "answer": "Pri vrlo niskom kamatnjaku potražnja za novcem je savršeno elastična — povećanje ponude novca više ne može sniziti kamatnjak.",
        "explanation": "Ljudi su indiferentni između gotovine i obveznica."
      },
      {
        "question": "Fisherova jednadžba razmjene?",
        "answer": "\\( M \\cdot V = P \\cdot T \\) — M količina novca, V brzina optjecaja, P razina cijena, T broj transakcija.",
        "explanation": "Verzija dohotka: \\( MV = PY \\)."
      },
      {
        "question": "Cambridge jednadžba (A. Marshall)?",
        "answer": "\\( M = k \\cdot P \\cdot y \\), gdje je \\( k = 1/V \\) — udio nominalnog dohotka koji se drži u novcu.",
        "explanation": "Veća brzina optjecaja V → manji k."
      },
      {
        "question": "Dohodovna i kamatna ELASTIČNOST potražnje za novcem?",
        "answer": "Dohodovna: najčešće manja od 1 (potražnja raste sporije od dohotka). Kamatna: negativna (rast kamate smanjuje potražnju).",
        "explanation": "Dohodovna = % promjene Md pri rastu realnog dohotka 1 %."
      }
    ],
    "quiz": [
      {
        "question": "Koja kombinacija varijabli POVEĆAVA potražnju za novcem (M1)?",
        "options": ["Pad razine cijena, rast kamatne stope, rast inflacije", "Rast likvidnosti nemonetarne imovine i pad bogatstva", "Rast kamatne stope i rast očekivane stope inflacije", "Rast cijena, pad kamatne stope, veći rizik obveznica"],
        "correct": 3
      },
      {
        "question": "Povećanje OČEKIVANE STOPE INFLACIJE utječe na potražnju za novcem tako da je:",
        "options": ["Povećava proporcionalno", "Ne mijenja", "Smanjuje", "Povećava samo transakcijsku potražnju"],
        "correct": 2
      },
      {
        "question": "Povećanje nominalne kamatne stope NA NOVAC (npr. na tekuće račune):",
        "options": ["Smanjuje potražnju za novcem", "Povećava potražnju za novcem", "Ne utječe", "Premješta bogatstvo u obveznice"],
        "correct": 1
      },
      {
        "question": "Ako se razina cijena udvostruči, potražnja za novcem potrebna za transakcije:",
        "options": ["Raste dvostruko", "Pada na pola", "Ne mijenja se", "Raste četverostruko"],
        "correct": 0
      },
      {
        "question": "Veća učinkovitost tehnologije plaćanja (kartice, internetsko bankarstvo):",
        "options": ["Povećava potražnju za novcem", "Povećava brzinu kolanja pa i potražnju", "Ne utječe na potražnju", "Smanjuje potražnju za novcem"],
        "correct": 3
      },
      {
        "question": "L1 (transakcijska potražnja) je:",
        "options": ["Opadajuća funkcija dohotka i rastuća funkcija kamatnjaka", "Rastuća funkcija kamatnjaka i stope inflacije", "Rastuća funkcija dohotka, opadajuća kamatnjaka", "Funkcija špekulativne potražnje i stope inflacije"],
        "correct": 2
      },
      {
        "question": "L2 (špekulativna potražnja) je:",
        "options": ["Rastuća funkcija dohotka i opadajuća stope inflacije", "Opadajuća funkcija kamatnjaka, rastuća inflacije", "Rastuća funkcija kamatnjaka i opadajuća dohotka", "Funkcija transakcijske potražnje i dohotka"],
        "correct": 1
      },
      {
        "question": "Ukupna potražnja za novcem L pri NISKIM kamatnjacima je velika zbog:",
        "options": ["Velike špekulativne potražnje za novcem", "Niske poslovne i niske špekulativne potražnje", "Velike ponude novca", "Visoke stope inflacije"],
        "correct": 0
      },
      {
        "question": "Keynes je potražnju za novcem izvodio iz:",
        "options": ["Samo iz funkcije plaćanja (sredstva razmjene)", "Samo iz funkcije mjerila vrijednosti", "Iz funkcije mjerila vrijednosti i trampe", "Iz funkcije plaćanja i pričuve vrijednosti"],
        "correct": 3
      },
      {
        "question": "Novac M2 obuhvaća:",
        "options": ["Samo kovani i papirnati novac", "Gotovinu i depozite po viđenju", "M1 + štedne i oročene depozite", "Obveznice i dionice"],
        "correct": 2
      },
      {
        "question": "Depoziti po viđenju pripadaju:",
        "options": ["Samo novcu M2 izvan M1", "Novcu M1", "Nemonetarnoj imovini", "Zlatnim rezervama"],
        "correct": 1
      },
      {
        "question": "Zamka likvidnosti nastaje:",
        "options": ["Pri vrlo niskim kamatnjacima, kad rast M ne snižava r", "Pri visokim kamatnjacima, kad špekulativna potražnja nestaje", "Kad je stopa inflacije viša od nominalnog kamatnjaka", "Kad središnja banka prodaje obveznice na otvorenom tržištu"],
        "correct": 0
      },
      {
        "question": "Pri VISOKIM kamatnjacima krivulja potražnje za novcem postaje:",
        "options": ["Vodoravna (savršeno elastična) — zamka likvidnosti", "Rastuća, jer viši kamatnjak povećava potražnju", "Paralelna s osi količine novca pri nultoj kamati", "Gotovo okomita (neelastična)"],
        "correct": 3
      },
      {
        "question": "Fisher: P = 2, T = 500, V = 5. Potrebna količina novca M iznosi:",
        "options": ["2 000", "5 000", "200", "20"],
        "correct": 2
      },
      {
        "question": "U Cambridge jednadžbi M = k · P · y, koeficijent k jednak je:",
        "options": ["V", "1 / V", "P / y", "1 − V"],
        "correct": 1
      },
      {
        "question": "Klasična (kvantitativna) teorija smatra da subjekti drže novac:",
        "options": ["Isključivo zbog funkcije plaćanja", "Zbog špekulacije kamatnjakom na obveznice", "Prvenstveno zbog opreza i neizvjesnosti", "Zbog zaštite od očekivane inflacije"],
        "correct": 0
      },
      {
        "question": "Dohodovna elastičnost potražnje za novcem je prema studijama najčešće:",
        "options": ["Veća od 1", "Negativna", "Točno 1", "Manja od 1"],
        "correct": 3
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Novac M1 čine kovani i papirnati novac te depoziti po _______.",
        "answer": "viđenju",
        "hint": "Nisu oročeni."
      },
      {
        "sentence": "Špekulativna potražnja za novcem je _______ funkcija kamatnjaka.",
        "answer": "opadajuća",
        "hint": "Viši r → manje gotovine."
      },
      {
        "sentence": "Transakcijska potražnja L1 = k(Y) je _______ funkcija dohotka.",
        "answer": "rastuća",
        "hint": "Veći dohodak → više transakcija."
      },
      {
        "sentence": "Fisherova jednadžba razmjene glasi M · _______ = P · T.",
        "answer": "V",
        "hint": "Brzina optjecaja."
      },
      {
        "sentence": "Situacija u kojoj rast ponude novca više ne snižava kamatnjak naziva se zamka _______.",
        "answer": "likvidnosti",
        "hint": "Liquidity trap."
      },
      {
        "sentence": "Funkcija pričuve vrijednosti omogućuje da se dohodak i potrošnja razlikuju, tj. da nastane _______.",
        "answer": "štednja",
        "hint": "Osnova financiranja investicija."
      }
    ],
    "learn": {
      "title": "Novac, novčani agregati i potražnja za novcem",
      "content":
        '<h3>Monetarna analiza i monetarna politika</h3>' +
        '<p><strong>Monetarna analiza</strong> objašnjava međuovisnost realnih i monetarnih makroekonomskih varijabli — kako promjene <em>monetarnih</em> varijabli utječu na <em>realne</em>, odnosno kako se razina i promjene agregatne potražnje objašnjavaju promjenama veličine i strukture novčane ponude. <strong>Monetarna politika</strong> nastoji postići željene promjene realnih varijabli (AD) promjenama monetarnih varijabli koje su pod kontrolom monetarne vlasti.</p>' +
        '<p><strong>Preduvjeti za vođenje monetarne politike</strong> (vježba 8): (1) AD ovisi o novčanoj ponudi; (2) novčana ponuda mora biti neovisna o razini AD; (3) novčana ponuda mora biti pod kontrolom monetarnih vlasti.</p>' +

        '<h4>Što je novac — povijesni razvoj</h4>' +
        '<ul>' +
        '<li><strong>Trampa</strong> — razmjena robe za robu (visoki transakcijski troškovi vremena i energije).</li>' +
        '<li><strong>Robni novac</strong> — stoka, koža, krzno, bakar, zlato, srebro…</li>' +
        '<li><strong>Papirnati novac</strong> — u početku sa <strong>zlatnim pokrićem</strong> (prvo mjerilo cijena 1 USD = 0,89 g zlata). Promjenom mjerila cijena država mijenja vrijednost novca: <strong>devalvacija</strong> = smanjenje mjerila cijena, <strong>revalvacija</strong> = povećanje. Danas vrijedi <strong>zlatno-devizni standard</strong>: vrijednost novčanica jamči se dijelom zlatnim polugama, a dijelom devizama u središnjoj banci.</li>' +
        '<li><strong>Bankovni novac</strong> — čekovi i kartice izdane na temelju depozita.</li>' +
        '</ul>' +
        '<p><strong>Svojstva novca:</strong> prihvatljivost, rijetkost (mala i kontrolirana ponuda), prepoznatljivost (da se ne krivotvori), djeljivost, stabilnost, homogenost, prenosivost, trajnost.</p>' +
        '<h4>Funkcije novca</h4>' +
        '<ol>' +
        '<li><strong>Sredstvo plaćanja</strong> — posrednik u razmjeni; uklanja troškove trampe.</li>' +
        '<li><strong>Mjerilo vrijednosti</strong> — razmjena se razdvaja na dva dijela (roba → novac → roba), ubrzava se i pojeftinjuje; novac mora biti <strong>stabilan</strong>.</li>' +
        '<li><strong>Pričuva vrijednosti</strong> (zgrtanje blaga) — omogućuje da se dohodak i potrošnja razlikuju, tj. nastaje <strong>štednja</strong>, osnova financiranja investicija → uvjet privrednog razvoja.</li>' +
        '</ol>' +

        '<h4>Novčani agregati</h4>' +
        '<table>' +
        '<tr><th>Agregat</th><th>Sadržaj</th><th>Funkcija</th></tr>' +
        '<tr><td><strong>M1</strong></td><td>kovani i papirnati novac (efektivni) + depoziti po viđenju (depozitni, likvidni, nisu oročeni)</td><td>transakcijska — služi za plaćanje</td></tr>' +
        '<tr><td><strong>M2</strong></td><td>M1 + štedni i oročeni depoziti (bez čekova, ali brzo pretvorivi u gotovinu)</td><td>pričuva vrijednosti</td></tr>' +
        '<tr><td><strong>M0</strong> (monetarna baza)</td><td>gotov novac + pričuve poslovnih banaka; stvara je središnja banka</td><td>temelj ponude novca</td></tr>' +
        '</table>' +
        '<div class="warning-box"><strong>Pozor na nazive:</strong> slajdovi i vježba 8 zovu M1 „primarni novac”, a M2 „sekundarni novac”; drugi slajd istog predavanja „primarnim novcem M0” zove monetarnu bazu. Na kolokviju razlikuj: <strong>M1 = gotovina + depoziti po viđenju</strong>, <strong>M0 = monetarna baza</strong> (gotovina + rezerve banaka).</div>' +

        '<h4>Novac i nemonetarna imovina</h4>' +
        '<p>U razvijenim zemljama stanovništvo bira između <strong>držanja novca</strong> (gotovina, čekovni računi — za transakcije, bez kamate) i <strong>nemonetarne imovine</strong> (obveznice, dionice — nose kamatu po stopi i, ali ne služe za plaćanje; pretpostavka: i = očekivana realna kamatna stopa + očekivana inflacija). Zbroj novca i nemonetarne imovine = <strong>financijsko bogatstvo</strong>. Omjer ovisi o (1) <strong>razini transakcija</strong> — više transakcija, više gotovine; (2) <strong>kamatnoj stopi</strong> — viša kamata, više nemonetarne imovine.</p>' +
        '<p>Primjer (Blanchard, na slajdu): od financijskog bogatstva od 100 000 € koliko držati u novcu? Ovisi o broju transakcija i o kamatnoj stopi na obveznice: \\( M^d = \\text{€}\\,Y \\cdot L(i) \\) — potražnja za novcem raste proporcionalno nominalnom dohotku i pada s kamatnom stopom.</p>' +

        '<h4>Čimbenici potražnje za novcem Md</h4>' +
        '<table>' +
        '<tr><th>Porast…</th><th>Potražnja za novcem</th><th>Razlog</th></tr>' +
        '<tr><td>razine cijena</td><td>raste proporcionalno</td><td>cijene 2× → novac za transakcije 2×</td></tr>' +
        '<tr><td>realnog dohotka Y</td><td>raste</td><td>više transakcija</td></tr>' +
        '<tr><td>očekivane realne kamatne stope</td><td>pada</td><td>veći povrat na nemonetarnu imovinu</td></tr>' +
        '<tr><td>očekivane stope inflacije</td><td>pada</td><td>novac gubi vrijednost → bijeg u nemonetarnu imovinu</td></tr>' +
        '<tr><td>nominalne kamatne stope NA NOVAC</td><td>raste</td><td>viši povrat na novac</td></tr>' +
        '<tr><td>bogatstva</td><td>raste</td><td>bogatiji drže više novca</td></tr>' +
        '<tr><td>rizika nemonetarne imovine</td><td>raste</td><td>novac postaje privlačniji</td></tr>' +
        '<tr><td>likvidnosti nemonetarne imovine</td><td>pada</td><td>nemonetarna imovina postaje privlačnija</td></tr>' +
        '<tr><td>učinkovitosti tehnologije plaćanja</td><td>pada</td><td>transakcije s manje novca</td></tr>' +
        '</table>' +

        '<h4>Teorije potražnje za novcem</h4>' +
        '<p><strong>1. Klasična (kvantitativna) teorija</strong> (18. i 19. st.) — novac se drži isključivo zbog funkcije plaćanja. Četiri verzije (vježba 8):</p>' +
        '<ul>' +
        '<li><strong>Transakcijska teorija I. Fishera:</strong> \\( M \\cdot V = P \\cdot T \\Rightarrow M = \\frac{P \\cdot T}{V} \\) (M količina novca u optjecaju, V brzina kolanja, P indeks cijena, T broj transakcija).</li>' +
        '<li><strong>Verzija dohotka:</strong> \\( M \\cdot V = P \\cdot Y \\) — koliko su potrošači potrošili = koliko su proizvođači primili; transakcije linearne s dohotkom; potražnja za novcem opada s brzinom kolanja.</li>' +
        '<li><strong>Cambridge jednadžba (A. Marshall):</strong> \\( M = k \\cdot P \\cdot y \\), \\( k = 1/V \\) — odnos količine novca i nominalnog dohotka.</li>' +
        '<li><strong>Friedmanova verzija:</strong> M ne ovisi samo o dohotku nego o nizu varijabli: \\( M/P = f(y, W, r_m, r_b, r_e, \\tfrac{1}{P}\\tfrac{dP}{dt}, u) \\) — permanentni dohodak, realni imetak, prinosi na novac, obveznice i dionice, stopa porasta cijena, ostali faktori.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Primjer (vlastiti, za vježbu):</strong> P = 2, T = 500, V = 5 → \\( M = \\frac{2 \\cdot 500}{5} = 200 \\). Uz M = 200 i V = 4 nominalni dohodak je \\( PY = 800 \\), a Cambridge koeficijent \\( k = 1/4 = 0{,}25 \\) (\\( M = 0{,}25 \\cdot 800 = 200 \\)).</div>' +
        '<p><strong>2. Keynesijanska teorija</strong> (20. st.) — potražnja iz funkcije plaćanja <em>i</em> pričuve vrijednosti. <strong>Potražnja za novcem Md</strong> je količina monetarne imovine (gotovine i čekovnih računa) koju stanovništvo odluči držati. Tri motiva:</p>' +
        '<ol>' +
        '<li><strong>Transakcijska (poslovna)</strong> — nepodudarnost primanja (mjesečno, tjedno) i izdataka (dnevno). Što je manji jaz između primitaka i izdataka, manja je potreba za gotovinom. \\( L_1 = k(Y) \\) — <strong>rastuća funkcija dohotka</strong>. Baumol i Tobin (1950-e): \\( L_1 = f(Y, r) \\) — i <strong>opadajuća funkcija kamatnjaka</strong>, jer viši kamatnjak povećava oportunitetni trošak držanja gotovine (isplati se držati obveznice, a gotovine minimalno).</li>' +
        '<li><strong>Zbog neizvjesnosti (opreza)</strong> — nepredviđena, hitna plaćanja; također funkcija dohotka i kamatnjaka, često se pribraja poslovnoj; na nju djeluju optimizam/pesimizam, bogatstvo, očekivanja.</li>' +
        '<li><strong>Špekulativna</strong> (davanje prednosti likvidnosti) — posljedica funkcije pričuve vrijednosti; temelji se na neizvjesnosti budućih kamatnjaka (uvijek netko očekuje rast, a netko pad → uvijek postoji). \\( L_2 = f(r) \\) — <strong>opadajuća funkcija kamatnjaka</strong> (uz stabilne cijene); \\( L_2 = f(p) \\) — <strong>rastuća funkcija stope inflacije</strong> (novac se sklanja u nekretnine i trajna dobra). Kad je inflacija veća od nominalnog kamatnjaka, L2 više ovisi o inflaciji nego o kamatnjaku.</li>' +
        '</ol>' +
        '<div class="formula-box">\\[ L = L_1 + L_2 = k(Y) + l(r, p) \\qquad \\text{uz } p = 0: \\; L = f(r, Y), \\;\\; \\frac{dL}{dr} &lt; 0, \\;\\; \\frac{dL}{dY} > 0 \\]</div>' +

        '<h4>Graf potražnje za novcem (kolokvijsko pitanje „prikažite i objasnite”)</h4>' +
        '<ul>' +
        '<li><strong>Osi:</strong> okomita = kamatnjak r, vodoravna = količina novca (potražnja L, M/P).</li>' +
        '<li><strong>Oblik:</strong> krivulja je <strong>opadajuća</strong> (zbog špekulativne potražnje): viši r → manja potražnja za novcem. Za svaku razinu dohotka postoji posebna krivulja — veći dohodak (Y2 > Y1 > Y0) pomiče krivulju udesno (veća transakcijska potražnja).</li>' +
        '<li><strong>Pri visokim kamatnjacima</strong> špekulativna potražnja pada na vrlo malu veličinu ili nestaje → krivulja je gotovo <strong>okomita</strong> (neelastična).</li>' +
        '<li><strong>Pri niskim kamatnjacima</strong> potražnja je jako elastična (gotovo vodoravna) → <strong>zamka likvidnosti</strong>: imatelji gotovine indiferentni su između obveznica i gotovine, a povećanje ponude novca više ne snižava kamatnjak.</li>' +
        '<li>Krivulje za različite dohotke <strong>konvergiraju</strong> pri ekstremno visokim i ekstremno niskim kamatnjacima.</li>' +
        '</ul>' +
        '<h4>Elastičnost potražnje za novcem</h4>' +
        '<ul>' +
        '<li><strong>Dohodovna</strong> — postotna promjena Md pri rastu realnog dohotka 1 %; najčešće <strong>manja od 1</strong> (potražnja raste sporije od dohotka kako zemlje postaju bogatije).</li>' +
        '<li><strong>Kamatna</strong> — <strong>negativna</strong>: potražnja pada kad raste kamatna stopa na nemonetarnu imovinu.</li>' +
        '</ul>'
    }
  },
  "m2MonetaryPolicy": {
    "name": "Monetarna politika i središnja banka",
    "icon": "fa-building-columns",
    "color": "#eab308",
    "flashcards": [
      {
        "question": "Tri instrumenta VOĐENJA monetarne politike (varijable)?",
        "answer": "Ponuda novca (količina novca), cijena novca (kamatna stopa) i dostupnost novca (obveza držanja rezervi likvidnosti).",
        "explanation": "Na njih djeluje središnja banka svojim instrumentima."
      },
      {
        "question": "Tri osnovna instrumenta SREDIŠNJE BANKE?",
        "answer": "Politika (operacije) otvorenog tržišta, politika diskontne (eskontne) stope i politika obveznih rezervi (pričuva).",
        "explanation": "Kolokvij: „operacije na OTVORENOM tržištu”, ne zatvorenom."
      },
      {
        "question": "EKSPANZIVNA monetarna politika?",
        "answer": "Povećanje ponude novca, niže kamatne stope, niže obvezne rezerve → rast BDP-a i zaposlenosti, AD udesno, manji recesijski jaz.",
        "explanation": "Koristi se u borbi protiv nezaposlenosti."
      },
      {
        "question": "RESTRIKTIVNA monetarna politika?",
        "answer": "Smanjenje ponude novca, više kamatne stope, više obvezne rezerve → pad AD i BDP-a, manji inflacijski jaz.",
        "explanation": "Koristi se za kontrolu inflacije."
      },
      {
        "question": "Operacije na otvorenom tržištu — ekspanzivne?",
        "answer": "Središnja banka KUPUJE obveznice i plaća ih kreiranjem novca → cijena obveznica raste, kamatna stopa pada, ponuda novca raste.",
        "explanation": "Restriktivne: PRODAJE obveznice → cijena pada, kamata raste."
      },
      {
        "question": "Što je DISKONTNA (eskontna) stopa?",
        "answer": "Kamatna stopa po kojoj središnja banka reeskontira vrijednosne papire poslovnih banaka ili kreditira poslovne banke.",
        "explanation": "Pri inflaciji se podiže, pri prijetnji recesije snižava."
      },
      {
        "question": "NOVČANI (monetarni) multiplikator?",
        "answer": "\\( 1 / \\varphi \\) — recipročna vrijednost stope obvezne rezerve; koliko novca sustav stvara iz jedinice viška rezervi.",
        "explanation": "φ = 20 % → 5."
      },
      {
        "question": "KREDITNI multiplikator?",
        "answer": "\\( 1/\\varphi - 1 \\) — koliko jedinica kredita sustav najviše stvara iz jedinice viška rezervi; uvijek manji od novčanog za 1.",
        "explanation": "φ = 20 % → 4. Razlika je početni depozit koji nije kredit."
      },
      {
        "question": "Što je MONETARNA BAZA (M0)?",
        "answer": "Primarni novac koji stvara središnja banka: gotov novac + pričuve poslovnih banaka.",
        "explanation": "Njome SB utječe na likvidnost banaka i kamatnu stopu."
      },
      {
        "question": "Primarni cilj HNB-a?",
        "answer": "Stabilnost cijena; podupire gospodarsku politiku RH ne dovodeći taj cilj u pitanje.",
        "explanation": "Prije 2020. u RH: borba protiv inflacije uz žrtvovanje ostalih ciljeva."
      },
      {
        "question": "Četiri oblika NEZAVISNOSTI središnje banke?",
        "answer": "Institucionalna, funkcijska, osobna i financijska.",
        "explanation": "Funkcijska = jasan cilj i samostalan izbor instrumenata."
      },
      {
        "question": "Efekt LIKVIDNOSTI?",
        "answer": "Porast novčane ponude povećava likvidnost i SNIŽAVA kamatnjak (uz danu potražnju za novcem).",
        "explanation": "Prvi od tri efekta monetarne politike na kamatnjak."
      },
      {
        "question": "Efekt DOHOTKA I CIJENA?",
        "answer": "Više novca → niži kamatnjak → veća potrošnja i nominalni dohodak → veća potražnja za novcem → kamatnjak ponovno RASTE.",
        "explanation": "Djeluje suprotno efektu likvidnosti, s odmakom."
      },
      {
        "question": "Efekt OČEKIVANE INFLACIJE (Fisherov efekt)?",
        "answer": "Očekivan rast cijena smanjuje realni prinos obveznica → pada potražnja za njima i njihova cijena → kamatnjak raste.",
        "explanation": "Fisher: rast inflacijskih očekivanja povećava kamatnjak."
      },
      {
        "question": "Kako poslovne banke stvaraju novac?",
        "answer": "Od primljenog depozita drže obveznu rezervu, a ostatak plasiraju kao kredit, koji postaje depozit u drugoj banci — i tako redom.",
        "explanation": "1 000 kn, φ = 20 %: 800, 640, 512… ukupno 5 000 kn."
      }
    ],
    "quiz": [
      {
        "question": "Ekspanzivna monetarna politika znači (kombinacija):",
        "options": ["Manju ponudu novca, višu kamatnu stopu i pad BDP-a", "Veću ponudu novca, ali više obvezne rezerve banaka", "Veću ponudu novca, nižu kamatu i niže obvezne rezerve", "Smanjenje BDP-a i zaposlenosti uz višu diskontnu stopu"],
        "correct": 2
      },
      {
        "question": "Kod ekspanzivne monetarne politike središnja banka:",
        "options": ["Prodaje dužničke vrijednosne papire poslovnim bankama", "Kupuje dužničke vrijednosne papire od poslovnih banaka", "Povećava kamatnu i diskontnu stopu poslovnim bankama", "Smanjuje novčanu ponudu povlačenjem novca iz opticaja"],
        "correct": 1
      },
      {
        "question": "Kod restriktivne monetarne politike središnja banka:",
        "options": ["Prodaje obveznice i povećava kamatnu stopu", "Kupuje obveznice i povećava količinu novca", "Smanjuje diskontnu stopu i potiče kreditiranje", "Smanjuje stopu obveznih rezervi poslovnih banaka"],
        "correct": 0
      },
      {
        "question": "Kada u privredi vlada INFLACIJSKI jaz, potrebno je:",
        "options": ["Smanjiti diskontnu stopu", "Smanjiti stopu obveznih rezervi", "Kupovati obveznice i smanjiti kamatnu stopu", "Povećati diskontnu stopu"],
        "correct": 3
      },
      {
        "question": "Kod inflacijskog jaza središnja banka na otvorenom tržištu:",
        "options": ["Kupuje obveznice, podiže im cijenu i snižava kamatu", "Ne intervenira jer inflaciju rješava fiskalna politika", "Prodaje obveznice, snižava im cijenu i podiže kamatu", "Kupuje obveznice i time povećava kamatnu stopu"],
        "correct": 2
      },
      {
        "question": "Kupnja obveznica od strane središnje banke dovodi do:",
        "options": ["Pada cijene obveznica i rasta kamatne stope", "Rasta cijene obveznica i pada kamatne stope", "Rasta cijene obveznica i rasta kamatne stope", "Pada ponude novca"],
        "correct": 1
      },
      {
        "question": "Stopa obvezne rezerve je 20 %. Novčani multiplikator iznosi:",
        "options": ["5", "4", "20", "0,2"],
        "correct": 0
      },
      {
        "question": "Stopa obvezne rezerve je 20 %. Kreditni multiplikator iznosi:",
        "options": ["5", "6", "0,8", "4"],
        "correct": 3
      },
      {
        "question": "Stopa obvezne rezerve je 10 %. Novčani i kreditni multiplikator su:",
        "options": ["10 i 11", "9 i 10", "10 i 9", "0,1 i 0,9"],
        "correct": 2
      },
      {
        "question": "Banka primi depozit od 1 000 kn uz obveznu rezervu 20 %. Koliko novca ukupno može nastati u bankarskom sustavu?",
        "options": ["4 000 kn", "5 000 kn", "800 kn", "1 200 kn"],
        "correct": 1
      },
      {
        "question": "Banka primi depozit od 1 000 kn uz obveznu rezervu 20 %. Koliko novog novca (kredita) izdaje PRVA banka?",
        "options": ["800 kn", "200 kn", "640 kn", "1 000 kn"],
        "correct": 0
      },
      {
        "question": "Koji je multiplikator uvijek veći?",
        "options": ["Kreditni (1/φ − 1)", "Jednaki su po iznosu", "Ovisi o kamatnoj stopi", "Novčani (1/φ)"],
        "correct": 3
      },
      {
        "question": "Ako želimo ekspanziju gospodarstva, stopa obveznih rezervi se:",
        "options": ["Povećava, pa multiplikator raste", "Smanjuje, pa multiplikator pada", "Smanjuje, pa multiplikator raste", "Ne mijenja"],
        "correct": 2
      },
      {
        "question": "Efekt likvidnosti znači da porast novčane ponude:",
        "options": ["Povećava kamatnjak", "Snizuje kamatnjak", "Povećava inflacijska očekivanja", "Smanjuje dohodak"],
        "correct": 1
      },
      {
        "question": "Fisherov efekt kaže da porast inflacijskih očekivanja:",
        "options": ["Povećava kamatnjak", "Smanjuje kamatnjak", "Povećava cijenu obveznica", "Povećava potražnju za gotovinom"],
        "correct": 0
      },
      {
        "question": "Primarni cilj središnje banke (HNB) je:",
        "options": ["Maksimalna zaposlenost", "Rast izvoza", "Smanjenje vanjskog duga", "Stabilnost cijena"],
        "correct": 3
      },
      {
        "question": "Ponuda novca na grafu novčanog tržišta (r na okomitoj osi) je:",
        "options": ["Opadajuća krivulja", "Rastuća krivulja", "Okomita linija", "Vodoravna linija"],
        "correct": 2
      },
      {
        "question": "Ako središnja banka poveća ponudu novca uz nepromijenjenu potražnju, ravnotežna kamatna stopa:",
        "options": ["Raste", "Pada", "Ne mijenja se", "Pada samo ako raste dohodak"],
        "correct": 1
      },
      {
        "question": "Smanjenje eskontne stope i smanjenje stope obveznih rezervi su mjere:",
        "options": ["Ekspanzivne monetarne politike", "Restriktivne monetarne politike", "Ekspanzivne fiskalne politike", "Restriktivne fiskalne politike"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Uz stopu obvezne rezerve od 20 % novčani multiplikator iznosi _______.",
        "answer": "5",
        "hint": "1 / φ."
      },
      {
        "sentence": "Kreditni multiplikator glasi 1/φ − _______.",
        "answer": "1",
        "hint": "Uvijek manji od novčanog."
      },
      {
        "sentence": "Kod ekspanzivnih operacija na otvorenom tržištu središnja banka _______ obveznice, a kod restriktivnih ih _______.",
        "answer": "kupuje",
        "answers": ["kupuje", "prodaje"],
        "hint": "Dvije praznine."
      },
      {
        "sentence": "Kod inflacijskog jaza središnja banka diskontnu stopu _______ (upiši „povećava” ili „smanjuje”).",
        "answer": "povećava",
        "hint": "Restriktivna mjera."
      },
      {
        "sentence": "Monetarna baza (primarni novac središnje banke) označava se oznakom M_______.",
        "answer": "0",
        "hint": "Broj."
      },
      {
        "sentence": "Porast inflacijskih očekivanja povećava kamatnjak — to je _______ efekt.",
        "answer": "Fisherov",
        "hint": "Ime ekonomista."
      }
    ],
    "learn": {
      "title": "Monetarna politika, središnja banka i stvaranje novca",
      "content":
        '<h3>Ciljevi i vrste monetarne politike</h3>' +
        '<p>Monetarnu politiku provodi <strong>središnja banka</strong> (u RH HNB; od uvođenja eura 2023. dio je Eurosustava, a odluke o monetarnoj politici donosi Upravno vijeće ESB-a). Cilj (vježba 8): rast BDP-a, stabilnost cijena, borba protiv inflacije. U Hrvatskoj prije 2020. cilj s najvišim prioritetom bio je <strong>stabilnost cijena</strong> (borba protiv inflacije) — uz žrtvovanje ostalih ciljeva (zaposlenost, rast, izvoz, smanjenje vanjskog duga).</p>' +
        '<p><strong>Instrumenti vođenja monetarne politike</strong> (varijable): <strong>ponuda novca</strong> (količina kovanica i novčanica u bankama i opticaju), <strong>cijena novca</strong> (kamatna stopa), <strong>dostupnost novca</strong> (obveza držanja rezervi likvidnosti).</p>' +
        '<table>' +
        '<tr><th></th><th>Ekspanzivna</th><th>Restriktivna</th></tr>' +
        '<tr><td>Ponuda novca</td><td>povećava</td><td>smanjuje</td></tr>' +
        '<tr><td>Kamatna / diskontna stopa</td><td>snižava</td><td>povisuje</td></tr>' +
        '<tr><td>Obvezne rezerve</td><td>smanjuje (novac dostupniji)</td><td>povećava</td></tr>' +
        '<tr><td>Otvoreno tržište</td><td>SB <strong>kupuje</strong> obveznice</td><td>SB <strong>prodaje</strong> obveznice</td></tr>' +
        '<tr><td>AD i BDP</td><td>AD udesno, BDP i zaposlenost rastu</td><td>AD i BDP padaju</td></tr>' +
        '<tr><td>Kada</td><td>nezaposlenost, recesijski jaz</td><td>inflacija, inflacijski jaz</td></tr>' +
        '</table>' +

        '<h4>Središnja banka</h4>' +
        '<ul>' +
        '<li>Koordinira i kontrolira poslovne banke, uređuje novčani opticaj i uvjete kredita (kreditno-monetarna politika).</li>' +
        '<li>Temeljna funkcija: <strong>izdavanje gotovog novca</strong>. Kupuje vrijednosne papire od poslovnih banaka i države, određuje kamatnu stopu, propisuje obvezne pričuve, određuje količinu kredita i novca.</li>' +
        '<li>Stvara <strong>monetarnu bazu (primarni novac, M0)</strong> = pričuve poslovnih banaka + gotov novac; njome utječe na likvidnost bankarskog sustava i visinu kamatne stope.</li>' +
        '</ul>' +
        '<p><strong>Ciljevi i zadaci HNB-a:</strong> stabilnost cijena; podupiranje gospodarske politike RH ne dovodeći u pitanje osnovni cilj; upravljanje međunarodnim pričuvama (zlato, devize); izdavanje novčanica i kovanica; nadzor osnivanja, poslovanja i ukidanja banaka („bankar bankama”); reguliranje i nadzor platnog sustava; zakonom utvrđeni poslovi za RH.</p>' +
        '<p><strong>Nezavisnost središnje banke:</strong> <em>institucionalna</em> (odluke neovisne o drugim institucijama), <em>funkcijska</em> (jasan cilj i samostalan izbor mjera i instrumenata), <em>osobna</em> (zaštita dužnosnika od pritisaka, jasni uvjeti izbora i razrješenja guvernera i Savjeta), <em>financijska</em> (prihode i rashode određuje narav monetarne i devizne politike).</p>' +

        '<h4>Tri instrumenta središnje banke</h4>' +
        '<ol>' +
        '<li><strong>Operacije na otvorenom tržištu</strong> — SB mijenja ponudu novca kupnjom ili prodajom obveznica. Želi li više novca, <strong>kupuje</strong> obveznice i plaća ih kreiranjem novca (ekspanzivne operacije) → cijena obveznica raste, kamatna stopa pada. Želi li manje novca, <strong>prodaje</strong> obveznice i povlači novac iz opticaja (restriktivne) → cijena obveznica pada, kamatna stopa raste.</li>' +
        '<li><strong>Politika diskontne (eskontne) stope</strong> — kamatna stopa po kojoj SB reeskontira vrijednosne papire poslovnih banaka ili naplaćuje kamate na kredite bankama. Pri inflaciji se podiže, pri prijetnji recesije snižava (olakšavanje kreditnih uvjeta).</li>' +
        '<li><strong>Politika obveznih pričuva (rezervi)</strong> — SB odlukom mijenja stopu obveznih pričuva i tako određuje ponudu kredita.</li>' +
        '</ol>' +
        '<div class="tip-box"><strong>Obveznica i kamata idu u suprotnom smjeru:</strong> kad SB kupuje, potražnja za obveznicama raste → cijena raste → prinos (kamata) pada. Kad prodaje — obrnuto.</div>' +

        '<h4>Ravnoteža na novčanom tržištu i kamatna stopa (graf)</h4>' +
        '<ul>' +
        '<li>Na okomitoj osi kamatna stopa i, na vodoravnoj količina novca M.</li>' +
        '<li><strong>Ponuda novca je okomita linija</strong> — ne ovisi o kamatnoj stopi (određuje je SB).</li>' +
        '<li><strong>Potražnja za novcem</strong> \\( M^d = \\text{€}\\,Y \\cdot L(i) \\) je opadajuća. Ravnoteža (točka A): ponuda = potražnja → ravnotežna kamatna stopa.</li>' +
        '<li>Rast dohotka pomiče potražnju udesno → kamata raste. Rast ponude novca pomiče okomicu udesno → kamata pada.</li>' +
        '</ul>' +

        '<h4>Poslovne banke i stvaranje novca</h4>' +
        '<p>Poslovne banke pružaju usluge ulagačima i zajmoprimcima i posluju profitabilno: primaju gotov novac i pretvaraju ga u depozitni, kupuju vrijednosne papire, kreditiraju gospodarstvo, prodaju vrijednosne papire SB-u i od nje dobivaju kredite. Novac = gotov novac + tekući depoziti; potražnja za depozitima stvara potražnju za rezervama banaka.</p>' +
        '<div class="example-box"><strong>Primjer s predavanja:</strong> banka primi 1 000 kn, obvezna rezerva 20 %.<br>' +
        '• rezerva 200 kn, kredit <strong>800 kn</strong> (novi novac) → depozit u drugoj banci → ona drži 160 i izdaje <strong>640 kn</strong> → treća izdaje 512 kn…<br>' +
        '• Ukupno u sustavu: \\( \\frac{1\\,000}{0{,}2} = 5\\,000 \\) kn novca, od čega je \\( 5\\,000 - 1\\,000 = 4\\,000 \\) kn novih kredita.<br>' +
        '• Povećanje novca u sustavu = povećanje depozita u prvoj banci / stopa obvezne rezerve.</div>' +
        '<div class="formula-box">\\[ \\text{novčani multiplikator} = \\frac{1}{\\varphi} \\qquad \\text{kreditni multiplikator} = \\frac{1}{\\varphi} - 1 \\]</div>' +
        '<ul>' +
        '<li><strong>Novčani multiplikator</strong> — koliko se novca može stvoriti u bankarskom sustavu iz jedne jedinice viška rezervi (u primjeru 5).</li>' +
        '<li><strong>Kreditni multiplikator</strong> — koliko jedinica kredita bankarski sustav najviše stvara iz jedne jedinice viška rezervi (u primjeru 4). <strong>Uvijek je manji od novčanog</strong> — za točno 1, jer početni depozit nije kredit.</li>' +
        '<li><strong>Bitno:</strong> za ekspanziju gospodarstva stopa obveznih rezervi se <strong>smanjuje</strong> → multiplikatori rastu.</li>' +
        '</ul>' +
        '<table><tr><th>φ</th><th>5 %</th><th>8 %</th><th>10 %</th><th>20 %</th><th>25 %</th></tr>' +
        '<tr><td>novčani 1/φ</td><td>20</td><td>12,5</td><td>10</td><td>5</td><td>4</td></tr>' +
        '<tr><td>kreditni 1/φ − 1</td><td>19</td><td>11,5</td><td>9</td><td>4</td><td>3</td></tr></table>' +

        '<h4>Utjecaj monetarne politike na kamatnjak — tri efekta</h4>' +
        '<ol>' +
        '<li><strong>Efekt likvidnosti</strong> — što je kamatnjak niži, drži se više gotovine; viši kamatnjak = veći oportunitetni trošak gotovine. Porast novčane ponude povećava likvidnost i <strong>snižava kamatnjak</strong>.</li>' +
        '<li><strong>Efekt dohotka i cijena</strong> — porast novčane mase povećava potražnju za vrijednosnim papirima, njihovu cijenu, a kamatnjak pada → raste potrošnja i nominalni dohodak → raste potražnja za novcem → <strong>kamatnjak raste</strong>.</li>' +
        '<li><strong>Efekt očekivane inflacije</strong> — kad se očekuje rast cijena, drži se manje gotovine; inflacijska očekivanja smanjuju realni prinos obveznica → pada potražnja za njima i njihova cijena → <strong>kamatnjak raste</strong> (<strong>Fisherov efekt</strong>).</li>' +
        '</ol>' +
        '<div class="tip-box"><strong>Most prema IS-LM:</strong> robno tržište \\( Y = C(Y - T) + I(Y, i) + G \\) i financijsko tržište \\( \\frac{M}{P} = Y \\cdot L(i) \\) — iduća lekcija spaja ih u IS-LM model.</div>' +
        '<h4>Kolokvijski ključ (Priprema za 2. kolokvij)</h4>' +
        '<ul>' +
        '<li><strong>Ekspanzivna MP:</strong> veća ponuda novca, rast BDP-a i zaposlenosti, niža kamatna stopa, niže obvezne rezerve; SB kupuje obveznice; niža eskontna stopa.</li>' +
        '<li><strong>Restriktivna MP:</strong> SB prodaje obveznice, smanjuje novčanu ponudu, povećava kamatnu stopu — to su operacije na <strong>otvorenom</strong> tržištu.</li>' +
        '<li><strong>Inflacijski jaz:</strong> povećati diskontnu stopu, povećati stopu obveznih rezervi, SB prodaje obveznice (cijena pada, kamata raste).</li>' +
        '<li><strong>„Objasnite novčani i kreditni multiplikator — koji je veći i zašto?”:</strong> formule 1/φ i 1/φ − 1; novčani je veći jer uključuje i početni depozit, a kreditni samo novostvorene kredite.</li>' +
        '</ul>'
    }
  },
  "m2GoodsMarketIS": {
    "name": "Robno tržište: IS krivulja",
    "icon": "fa-cart-shopping",
    "color": "#10b981",
    "flashcards": [
      {
        "question": "Što je IS krivulja?",
        "answer": "Skup kombinacija domaćeg proizvoda Y i kamatnjaka r uz koje je robno tržište u ravnoteži (I = S).",
        "explanation": "Svaka točka na IS = ravnotežni domaći proizvod."
      },
      {
        "question": "Zašto je IS krivulja OPADAJUĆA?",
        "answer": "Viši kamatnjak smanjuje investicije, a manje investicije preko multiplikatora smanjuju Y.",
        "explanation": "Y je opadajuća funkcija r; koeficijent uz r je negativan."
      },
      {
        "question": "Polazne zakonitosti IS modela?",
        "answer": "Osobna potrošnja je rastuća funkcija dohotka C(Y); investicije su opadajuća funkcija kamatnjaka I(r).",
        "explanation": "\\( Y = C(Y) + I(r) \\)."
      },
      {
        "question": "Uvjet ravnoteže robnog tržišta u 2- i 3-sektorskom modelu?",
        "answer": "Dvosektorski (Y = C + I): I = S. Trosektorski (Y = C + I + G): I + G = S + T (uz transfere I + G + TR = S + T).",
        "explanation": "Vježba 9, zaključak."
      },
      {
        "question": "Kako izvesti IS krivulju?",
        "answer": "Uvrsti C i I(r) u Y = C + I, prebaci članove s Y lijevo i podijeli s (1 − β).",
        "explanation": "C = 50 + 0,8Y, I = 100 − 10r → Y = 750 − 50r."
      },
      {
        "question": "Što pomiče IS krivulju?",
        "answer": "Promjena državne potrošnje G, autonomnih investicija, granične sklonosti investiranju i granične sklonosti štednji (mjere fiskalne politike).",
        "explanation": "Promjena r = kretanje PO krivulji, ne pomak."
      },
      {
        "question": "Povećanje G ili autonomnih investicija — IS?",
        "answer": "Paralelni pomak IS UDESNO (veća AD, veći Y) — ekspanzivna politika. Smanjenje → ulijevo.",
        "explanation": "Ia sa 100 na 200: Y = 750 − 50r → Y = 1 250 − 50r."
      },
      {
        "question": "GRANIČNA SKLONOST INVESTIRANJU (u terminologiji predavanja)?",
        "answer": "Koeficijent smjera u funkciji investicija (uz r). Njezino POVEĆANJE znači SMANJENJE tog koeficijenta (npr. −10r → −5r).",
        "explanation": "Investicije su tada veće pri svakom r."
      },
      {
        "question": "Povećanje granične sklonosti investiranju — IS?",
        "answer": "IS se pomiče UDESNO i postaje okomitija (neelastičnija); isto sjecište s osi Y. Ekspanzivna mjera.",
        "explanation": "I = 100 − 5r umjesto 100 − 10r: Y = 750 − 25r."
      },
      {
        "question": "Povećanje granične sklonosti štednji — IS?",
        "answer": "Više se štedi, manje troši → IS se pomiče ULIJEVO (restriktivno); isto sjecište s osi r.",
        "explanation": "S = −40 + 0,2Y → S = −40 + 0,3Y."
      },
      {
        "question": "Točka IZVAN IS krivulje?",
        "answer": "Robno tržište nije u ravnoteži (I ≠ S); ravnoteža se vraća promjenom Y i/ili r.",
        "explanation": "Lijevo od IS: I > S → Y raste. Desno: I < S → Y pada."
      },
      {
        "question": "Kako uvođenje G i poreza mijenja IS?",
        "answer": "IS se pomiče udesno (veći dohodak) i postaje NEELASTIČNIJA — manje osjetljiva na kamatnjak, okomitija.",
        "explanation": "Manji multiplikator → manji koeficijent uz r."
      },
      {
        "question": "Koeficijent smjera IS i nagib?",
        "answer": "Manji koeficijent uz r → okomitiji (neelastičniji) pravac; veći koeficijent → vodoravniji (elastičniji).",
        "explanation": "750 − 20r okomitija je od 750 − 40r, a 750 − 80r vodoravnija."
      }
    ],
    "quiz": [
      {
        "question": "C = 50 + 0,8Y, I = 100 − 10r. IS krivulja glasi:",
        "options": ["Y = 150 − 10r", "Y = 750 + 50r", "Y = 187,5 − 12,5r", "Y = 750 − 50r"],
        "correct": 3
      },
      {
        "question": "IS: Y = 750 − 50r. Uz kamatnjak 4 % domaći proizvod iznosi:",
        "options": ["450", "750", "550", "950"],
        "correct": 2
      },
      {
        "question": "IS: Y = 750 − 50r. Ako kamatnjak poraste sa 4 % na 6 %, domaći proizvod:",
        "options": ["Raste sa 550 na 650", "Pada sa 550 na 450", "Ostaje 550", "Pada sa 550 na 300"],
        "correct": 1
      },
      {
        "question": "Autonomna potrošnja 140, granična sklonost potrošnji 0,8, I = 200 − 40r. Ravnoteža robnog tržišta glasi:",
        "options": ["Y = 1 700 − 200r", "Y = 1 400 − 50r", "Y = 1 300 − 150r", "Y = 1 000 + 20r"],
        "correct": 0
      },
      {
        "question": "IS: Y = 1 700 − 200r. Uz kamatnjak 5 % domaći proizvod iznosi:",
        "options": ["1 000", "800", "500", "700"],
        "correct": 3
      },
      {
        "question": "Autonomna potrošnja 200, granična sklonost potrošnji 0,9, I = 120 − 20r. IS krivulja glasi:",
        "options": ["Y = 320 − 20r", "Y = 3 200 − 20r", "Y = 3 200 − 200r", "Y = 1 777,8 − 111,1r"],
        "correct": 2
      },
      {
        "question": "IS: Y = 3 200 − 200r. Uz kamatnjak 4 % domaći proizvod iznosi:",
        "options": ["3 000", "2 400", "2 200", "800"],
        "correct": 1
      },
      {
        "question": "C = 50 + 0,8Y. Funkcija investicija promijeni se s I = 100 − 10r na I = 100 − 5r. IS krivulja:",
        "options": ["Postaje Y = 750 − 25r (udesno, okomitija)", "Postaje Y = 750 − 100r (ulijevo, vodoravnija)", "Paralelno se pomiče udesno na Y = 1 250 − 50r", "Ne mijenja se jer se autonomne investicije nisu promijenile"],
        "correct": 0
      },
      {
        "question": "Smanjenje granične sklonosti investiranju (npr. I = 100 − 10r → I = 100 − 20r) dovodi do:",
        "options": ["Pomaka IS udesno — IS postaje okomitija", "Paralelnog pomaka IS udesno uz isti nagib", "Pomaka LM udesno uz nepromijenjenu IS", "Pomaka IS ulijevo — IS postaje vodoravnija"],
        "correct": 3
      },
      {
        "question": "Povećanje granične sklonosti štednji (u uvjetima recesijskog jaza) dovodi do:",
        "options": ["Povećanja potrošnje i pomaka IS krivulje udesno", "Pomaka krivulje agregatne potražnje AD udesno", "Pada proizvodnje i pomaka IS krivulje ulijevo", "Pozitivnog učinka na izlazak iz recesije"],
        "correct": 2
      },
      {
        "question": "Povećanje granične sklonosti investiranju (u uvjetima recesijskog jaza) je:",
        "options": ["Negativno — IS se pomiče ulijevo", "Pozitivno — AD i IS idu udesno", "Bez ikakvog učinka na IS krivulju", "Restriktivna mjera — AD ide ulijevo"],
        "correct": 1
      },
      {
        "question": "Smanjenje državne potrošnje (u uvjetima recesijskog jaza) dovodi do:",
        "options": ["Pada proizvodnje i pomaka IS ulijevo", "Rasta proizvodnje i pomaka IS udesno", "Povećanja multiplikatora državne potrošnje", "Pozitivnog učinka na recesijski jaz"],
        "correct": 0
      },
      {
        "question": "Koje varijable utječu na veličinu i oblik IS krivulje?",
        "options": ["Ponuda novca i transakcijska potražnja za novcem", "Razina cijena i preferencija likvidnosti (L2)", "Samo kamatnjak, jer je IS funkcija od r", "Autonomne investicije, porezi, G, sklonosti S i I"],
        "correct": 3
      },
      {
        "question": "Uvođenjem javne potrošnje i poreza IS krivulja:",
        "options": ["Pomiče se ulijevo i postaje elastičnija", "Postaje vodoravna (savršeno elastična)", "Pomiče se udesno i postaje neelastičnija", "Pomiče se udesno, ali ne mijenja nagib"],
        "correct": 2
      },
      {
        "question": "Model ravnoteže robnog tržišta u trosektorskom modelu glasi:",
        "options": ["I = S", "I + G + TR = S + T", "S − I = T − G − TR", "Y = C + I + TR"],
        "correct": 1
      },
      {
        "question": "IS: Y = 750 − 50r. Gospodarstvo je u točki r = 4 %, Y = 450 (lijevo od IS). To znači:",
        "options": ["I > S — Y će rasti", "I < S — Y će padati", "Robno tržište je u ravnoteži", "Postoji višak ponude novca"],
        "correct": 0
      },
      {
        "question": "Koja je IS krivulja najokomitija (najmanje osjetljiva na kamatnjak)?",
        "options": ["Y = 750 − 40r", "Y = 750 − 80r", "Y = 750 − 50r", "Y = 750 − 20r"],
        "correct": 3
      },
      {
        "question": "Autonomne investicije porastu sa 100 na 200 (C = 50 + 0,8Y, I = Ia − 10r). Nova IS krivulja:",
        "options": ["Y = 850 − 50r", "Y = 750 − 100r", "Y = 1 250 − 50r", "Y = 1 250 − 100r"],
        "correct": 2
      }
    ],
    "fillBlanks": [
      {
        "sentence": "IS krivulja prikazuje ravnotežu na _______ tržištu.",
        "answer": "robnom",
        "hint": "Tržište roba i usluga."
      },
      {
        "sentence": "IS krivulja je uvijek _______ krivulja.",
        "answer": "opadajuća",
        "hint": "Viši r → manji Y."
      },
      {
        "sentence": "Iz C = 50 + 0,8Y i I = 100 − 10r slijedi IS: Y = 750 − _______r.",
        "answer": "50",
        "hint": "10 / 0,2."
      },
      {
        "sentence": "Povećanje državne potrošnje pomiče IS krivulju paralelno _______ (upiši „udesno” ili „ulijevo”).",
        "answer": "udesno",
        "hint": "Ekspanzivna politika."
      },
      {
        "sentence": "Povećanje granične sklonosti štednji pomiče IS krivulju _______ (upiši „udesno” ili „ulijevo”).",
        "answer": "ulijevo",
        "hint": "Više štednje, manje potrošnje."
      },
      {
        "sentence": "U dvosektorskom modelu uvjet ravnoteže robnog tržišta je I = _______.",
        "answer": "S",
        "hint": "Štednja."
      }
    ],
    "learn": {
      "title": "Ravnoteža na robnom tržištu — IS krivulja",
      "content":
        '<h3>Robno tržište i IS krivulja</h3>' +
        '<p>Osnovna zakonitost je ravnoteža AD–AS, a robno tržište je <strong>dominantno pod utjecajem mjera i instrumenata fiskalne politike</strong>. Polazni model zatvorene privrede (bez države): \\( Y = C + I \\Rightarrow I = Y - C = S \\).</p>' +
        '<ul>' +
        '<li><strong>Osobna potrošnja</strong> je rastuća funkcija dohotka: C(Y).</li>' +
        '<li><strong>Investicije</strong> su opadajuća funkcija kamatnjaka: I(r).</li>' +
        '<li>Dakle \\( Y = C(Y) + I(r) \\): rast r smanjuje I, a pad I multiplikativno smanjuje Y → <strong>Y je opadajuća funkcija r</strong>.</li>' +
        '</ul>' +
        '<p><strong>IS krivulja</strong> je odnos domaćeg proizvoda i kamatnjaka uz uvjet ravnoteže I = S. <strong>Uvijek je opadajuća</strong> (koeficijent uz r uvijek je negativan). <strong>Svaka točka na IS</strong> predstavlja ravnotežni domaći proizvod, tj. ravnotežu robnog tržišta. Osi: okomita r, vodoravna Y.</p>' +

        '<h4>Riješeni zadatak 1 (predavanje, vježba 9)</h4>' +
        '<div class="example-box">C = 50 + 0,8Y, I = 100 − 10r. <strong>A) IS funkcija:</strong><br>' +
        '• \\( Y = (50 + 0{,}8Y) + (100 - 10r) \\)<br>' +
        '• \\( Y - 0{,}8Y = 150 - 10r \\Rightarrow 0{,}2Y = 150 - 10r \\Rightarrow Y = 750 - 50r \\)<br>' +
        '• Crtanje iz 2 točke: r = 0 % → Y = 750; r = 10 % → Y = 250.<br>' +
        '<strong>B) r = 4 %:</strong> \\( Y = 750 - 50 \\cdot 4 = 550 \\). <strong>r = 6 %:</strong> Y = 450. Zaključak: povećanje kamatnjaka smanjuje BDP.</div>' +
        '<div class="tip-box"><strong>Brza formula:</strong> za \\( C = \\alpha + \\beta Y \\) i \\( I = I_a - b\\,r \\): \\( Y = \\frac{\\alpha + I_a}{1-\\beta} - \\frac{b}{1-\\beta}\\,r \\). Multiplikator \\( \\frac{1}{1-\\beta} \\) množi i autonomni dio i koeficijent uz r.</div>' +

        '<h4>Grafičko izvođenje IS (četiri grafikona)</h4>' +
        '<p>a) funkcija investicija I = f(r); b) uvjet ravnoteže I = S (pravac pod 45°); c) funkcija štednje S = f(Y); d) IS krivulja.</p>' +
        '<ul>' +
        '<li><strong>Točka A:</strong> r = 4 % → I = 60 → za ravnotežu S mora biti 60 → štednja 60 odgovara Y = 550 → točka (550; 4 %) na IS.</li>' +
        '<li><strong>Točka B:</strong> r = 6 % → I pada na 40 → S = 40 → uz istu sklonost štednji Y = 450 → točka (450; 6 %).</li>' +
        '<li><strong>Točka E</strong> (r = 4 %, Y = 450) — izvan IS: <strong>I > S</strong> → multiplikator povećava Y do točke A, ili bi se ravnoteža postigla porastom r na 6 % (I pada na 40).</li>' +
        '<li><strong>Točka F</strong> (r = 6 %, Y = 550) — <strong>I &lt; S</strong> → Y pada do B, ili bi r pao na 4 % (I rastu).</li>' +
        '</ul>' +
        '<p>Svaka točka izvan IS pokazuje neravnotežu investicija i štednje; sile uravnoteženja djeluju promjenom Y i/ili promjenom r.</p>' +

        '<h4>Trosektorski model — IS s državom</h4>' +
        '<p>\\( Y = C + I + G \\), uvjet ravnoteže \\( I + G = S + T \\) (s transferima \\( I + G + TR = S + T \\)). Rezultat je IS koja je <strong>manje osjetljiva na kamatnjak</strong> — <strong>neelastičnija, okomitija</strong>, s manjim koeficijentom smjera, jer porezi smanjuju multiplikator. Uz to se IS pomiče udesno (G dodaje potražnju).</p>' +
        '<div class="tip-box"><strong>Nagib i koeficijent:</strong> manji koeficijent uz r → pravac neelastičniji (okomitiji): IS1 = 750 − 40r → IS2 = 750 − 20r. Veći koeficijent → elastičniji (vodoravniji): 750 − 40r → 750 − 80r. (Na grafu je r okomita os, pa je nagib pravca \\( -1/\\text{koeficijent} \\).)</div>' +

        '<h4>Promjene položaja i nagiba IS krivulje</h4>' +
        '<p>Cilj ekspanzivne fiskalne politike: IS što više <strong>udesno</strong> (rast BDP-a). Do promjene IS dolazi zbog:</p>' +
        '<ol>' +
        '<li><strong>Promjene državne potrošnje G</strong> — rast G pomiče IS <strong>paralelno udesno</strong> (AD i Y rastu, ekspanzivno); pad G paralelno ulijevo (restriktivno). Primjer: G sa 100 na 200.</li>' +
        '<li><strong>Promjene autonomnih investicija Ia</strong> — rast Ia (npr. I1 = 100 − 20r → I2 = 200 − 20r) pomiče IS paralelno udesno; pad ulijevo.</li>' +
        '<li><strong>Promjene granične sklonosti investiranju</strong> — to je naziv <strong>koeficijenta smjera</strong> u funkciji I. U terminologiji predavanja <strong>povećanje granične sklonosti investiranju = smanjenje koeficijenta</strong> (investicije manje „kažnjene” kamatnjakom, veće pri svakom r). IS tada postaje <strong>okomitija</strong> i pomiče se <strong>udesno</strong> uz isto sjecište s osi Y (ekspanzivno). Smanjenje granične sklonosti investiranju = veći koeficijent → IS <strong>vodoravnija</strong>, pomak <strong>ulijevo</strong> (restriktivno).</li>' +
        '<li><strong>Promjene granične sklonosti štednji</strong> (koeficijent smjera u funkciji štednje) — <strong>povećanje</strong> (S = −40 + 0,2Y → −40 + 0,3Y): više se štedi, manje troši; krivulja štednje se pomiče ulijevo (prema gore) → IS <strong>ulijevo</strong> (restriktivno), uz isto sjecište s osi r. <strong>Smanjenje</strong> (0,2 → 0,1): manje štednje, više potrošnje → IS <strong>udesno</strong> (ekspanzivno).</li>' +
        '</ol>' +
        '<div class="warning-box"><strong>Greške u izvorima:</strong> (1) slajd o smanjenju sklonosti štednji piše da ekspanzivna politika „smanjuje agregatnu potrošnju i smanjuje BDP” — ispravno je <strong>povećava</strong> (IS udesno). (2) Vježba 9 uz povećanje granične sklonosti investiranju piše „IS postaje okomitija (osjetljivija na promjene kamatnjaka)” — okomitija IS je <strong>manje</strong> osjetljiva na kamatnjak (tako piše i sama vježba nekoliko redaka niže: „manje ovisna o promjeni kamatnjaka”).</div>' +

        '<div class="example-box"><strong>Zadatak 2 (predavanje):</strong> C = 50 + 0,8Y; I1 = 100 − 10r, I2 = 100 − 5r.<br>' +
        '• \\( 0{,}2Y = 150 - 10r \\Rightarrow Y = 750 - 50r \\)<br>' +
        '• \\( 0{,}2Y = 150 - 5r \\Rightarrow Y = 750 - 25r \\)<br>' +
        '<strong>Komentar:</strong> povećala se granična sklonost investiranju (koeficijent 10 → 5) → investicije su veće pri svakom r → IS je okomitija i pomaknuta udesno (isto sjecište Y = 750). Npr. uz r = 10 %: Y = 250 prema Y = 500.</div>' +
        '<div class="example-box"><strong>Ilustracija — promjena sklonosti štednji (vlastiti preračun):</strong> C = 50 + βY, I = 100 − 10r.<br>' +
        '• β = 0,8 (S = −50 + 0,2Y): Y = 750 − 50r<br>' +
        '• β = 0,7 (S = −50 + 0,3Y): \\( Y = \\frac{150}{0{,}3} - \\frac{10}{0{,}3}r = 500 - 33{,}33r \\) — IS ulijevo<br>' +
        '• β = 0,9 (S = −50 + 0,1Y): Y = 1 500 − 100r — IS udesno<br>' +
        'Sve tri sijeku os r u istoj točki (r = 15 %), kako kaže predavanje („isto ishodište na osi r”).</div>' +
        '<div class="example-box"><strong>Aktivnost 2 (Priprema za 2. kolokvij):</strong> autonomna potrošnja 200, β = 0,9, I = 120 − 20r.<br>' +
        '• \\( Y = 200 + 0{,}9Y + 120 - 20r \\Rightarrow 0{,}1Y = 320 - 20r \\Rightarrow Y = 3\\,200 - 200r \\)<br>' +
        '• r = 4 %: \\( Y = 3\\,200 - 800 = 2\\,400 \\).</div>' +
        '<div class="example-box"><strong>Vježba 9, zadatak 1–2:</strong> autonomna potrošnja 140, β = 0,8, I = 200 − 40r.<br>' +
        '• \\( 0{,}2Y = 340 - 40r \\Rightarrow Y = 1\\,700 - 200r \\) · r = 5 %: Y = 700.</div>' +
        '<h4>Kolokvijski ključ</h4>' +
        '<ul>' +
        '<li><strong>Varijable koje utječu na IS:</strong> autonomne investicije, uvođenje poreza, javna potrošnja, granična sklonost štednji, granična sklonost investiranju. (NE: ponuda novca, transakcijska potražnja, cijene, špekulativna potražnja — to je LM.)</li>' +
        '<li><strong>Uvođenje G i poreza:</strong> rast dohotka, IS udesno, IS neelastičnija (manje ovisna o r), ravnoteža I + G + TR = S + T.</li>' +
        '<li><strong>Povećanje granične sklonosti štednji u recesiji</strong> (3 točna): smanjenje proizvodnje, krivulja štednje ulijevo, IS ulijevo.</li>' +
        '<li><strong>Povećanje granične sklonosti investiranju u recesiji</strong> (4 točna): povećanje potrošnje, AD udesno, pozitivno u recesiji, IS udesno.</li>' +
        '<li><strong>Smanjenje G u recesiji</strong> (2 točna): smanjenje proizvodnje, IS ulijevo.</li>' +
        '</ul>'
    }
  },
  "m2MoneyMarketLM": {
    "name": "Novčano tržište: LM krivulja",
    "icon": "fa-chart-line",
    "color": "#0284c7",
    "flashcards": [
      {
        "question": "Uvjet ravnoteže na NOVČANOM tržištu?",
        "answer": "\\( M/P = k(Y) + l(r) \\) — fiksna realna ponuda novca jednaka je transakcijskoj plus špekulativnoj potražnji.",
        "explanation": "L = L1 + L2."
      },
      {
        "question": "Što je LM krivulja?",
        "answer": "Skup parova (r, Y) uz koje je novčana ponuda jednaka ukupnoj potražnji za novcem, uz danu ponudu novca i razinu cijena.",
        "explanation": "LM = ravnoteža novčanog tržišta."
      },
      {
        "question": "Zašto je LM krivulja RASTUĆA?",
        "answer": "Veći Y povećava transakcijsku potražnju; uz fiksnu ponudu novca ravnoteža traži viši r koji smanjuje špekulativnu potražnju.",
        "explanation": "Kamatna stopa je rastuća funkcija BDP-a."
      },
      {
        "question": "Kako izvesti LM krivulju?",
        "answer": "Postavi M/P = kY + (l0 − l1·r) i izrazi Y: \\( Y = \\frac{M/P - l_0}{k} + \\frac{l_1}{k}\\,r \\).",
        "explanation": "125 = 0,5Y + 100 − 25r → Y = 50 + 50r."
      },
      {
        "question": "Dva LOMA / ekstrema LM krivulje?",
        "answer": "Pri visokim r (od ~4 %) LM je OKOMITA (špekulativna potražnja nestaje). Pri niskim r je VODORAVNA — zamka likvidnosti.",
        "explanation": "Klasičari: LM okomita na razini maksimalnog proizvoda."
      },
      {
        "question": "Što pomiče LM krivulju?",
        "answer": "Promjene špekulativne potražnje (autonomne i granične sklonosti držanju gotovine), transakcijske potražnje (k), ponude novca i razine cijena.",
        "explanation": "Mjere monetarne politike."
      },
      {
        "question": "Autonomna špekulativna potražnja (konstanta u L2) se smanji — LM?",
        "answer": "LM se pomiče UDESNO — više novca ostaje za transakcije (npr. L2 = 100 − 25r → 75 − 25r). Povećanje → ulijevo.",
        "explanation": "Za rast je poželjno da je L2 što manja."
      },
      {
        "question": "GRANIČNA SKLONOST DRŽANJU GOTOVINE (preferencija likvidnosti)?",
        "answer": "Koeficijent uz r u L2 (npr. 25 u L2 = 100 − 25r). Njezino POVEĆANJE (25 → 50) smanjuje L2 pri svakom r → LM udesno.",
        "explanation": "Smanjenje (25 → 10) → L2 veća → LM ulijevo (predavanje)."
      },
      {
        "question": "Koeficijent transakcijske potražnje k?",
        "answer": "\\( k = 1/v \\) (v = brzina kolanja novca). Manji k (brži optjecaj) → LM udesno; veći k (npr. 0,5 → 0,75) → LM ulijevo.",
        "explanation": "Cilj: brzina kolanja što veća."
      },
      {
        "question": "Povećanje ponude novca M/P — LM?",
        "answer": "Paralelni pomak LM UDESNO — uz dani r veći Y (ekspanzivna monetarna politika).",
        "explanation": "M/P 125 → 150: Y = 50 + 50r → Y = 100 + 50r."
      },
      {
        "question": "Porast razine cijena — LM?",
        "answer": "Smanjuje realnu ponudu novca M/P → LM se pomiče ULIJEVO. Pad cijena → LM udesno.",
        "explanation": "Inflacija smanjuje realnu vrijednost novca."
      },
      {
        "question": "Točka desno od LM krivulje?",
        "answer": "Potražnja za novcem veća od ponude (M/P < L).",
        "explanation": "Lijevo od LM: M/P > L (višak ponude novca)."
      }
    ],
    "quiz": [
      {
        "question": "k(Y) = 0,5Y, l(r) = 100 − 25r, M/P = 125. LM krivulja glasi:",
        "options": ["Y = 250 + 50r", "Y = 50 + 50r", "Y = 50 − 50r", "Y = 25 + 25r"],
        "correct": 1
      },
      {
        "question": "LM: Y = 50 + 50r. Uz kamatnjak 4 % domaći proizvod iznosi:",
        "options": ["250", "200", "350", "450"],
        "correct": 0
      },
      {
        "question": "k(Y) = 0,4Y, l(r) = 120 − 20r, M/P = 160. Funkcija ravnoteže na novčanom tržištu glasi:",
        "options": ["Y = 200 + 10r", "Y = 133 + 67r", "Y = 300 + 20r", "Y = 100 + 50r"],
        "correct": 3
      },
      {
        "question": "LM: Y = 100 + 50r. Uz kamatnjak 3 % domaći proizvod iznosi:",
        "options": ["167", "200", "250", "150"],
        "correct": 2
      },
      {
        "question": "k(Y) = 0,1Y, l(r) = 120 − 20r, M/P = 260. LM krivulja glasi:",
        "options": ["Y = 3 800 − 200r", "Y = 1 400 + 200r", "Y = 140 + 20r", "Y = 1 400 − 200r"],
        "correct": 1
      },
      {
        "question": "LM: Y = 1 400 + 200r. Uz kamatnjak 6 % domaći proizvod iznosi:",
        "options": ["2 600", "2 200", "1 600", "1 200"],
        "correct": 0
      },
      {
        "question": "LM krivulja je:",
        "options": ["Opadajuća krivulja", "Uvijek vodoravna", "Uvijek okomita", "Rastuća krivulja"],
        "correct": 3
      },
      {
        "question": "Koje varijable utječu na veličinu i oblik LM krivulje?",
        "options": ["Autonomne investicije, porezi i javna potrošnja", "Granična sklonost štednji i investiranju", "Ponuda novca, cijene, k i sklonost L2", "Samo javna potrošnja i transferi"],
        "correct": 2
      },
      {
        "question": "Autonomna špekulativna potražnja smanji se sa 100 na 75 (k = 0,5, M/P = 125). Nova LM je:",
        "options": ["Y = 0 + 50r (ulijevo)", "Y = 100 + 50r (udesno)", "Y = 50 + 37,5r (rotacija)", "Y = 50 + 50r (bez promjene)"],
        "correct": 1
      },
      {
        "question": "Koeficijent transakcijske potražnje poraste s k = 0,5 na k = 0,75. To znači:",
        "options": ["Sporiji optjecaj novca i pomak LM ulijevo", "Brži optjecaj novca i pomak LM udesno", "Pomak IS udesno zbog rasta transakcija", "Veću realnu ponudu novca i pomak LM udesno"],
        "correct": 0
      },
      {
        "question": "Porast razine cijena u zemlji:",
        "options": ["Povećava realnu ponudu novca, LM udesno", "Pomiče IS udesno jer raste nominalni Y", "Ne utječe na LM jer je M zadan", "Smanjuje realnu ponudu novca, LM ulijevo"],
        "correct": 3
      },
      {
        "question": "Povećanje ponude novca M/P sa 125 na 150 (k = 0,5, l(r) = 100 − 25r) daje LM:",
        "options": ["Y = 50 + 100r", "Y = 300 + 50r", "Y = 100 + 50r", "Y = 75 + 50r"],
        "correct": 2
      },
      {
        "question": "Pri visokim kamatnjacima LM krivulja je okomita jer:",
        "options": ["Tada nastaje zamka likvidnosti", "Špekulativna potražnja nestaje", "Transakcijska potražnja nestaje", "Ponuda novca tada raste s r"],
        "correct": 1
      },
      {
        "question": "Zamka likvidnosti na LM krivulji javlja se:",
        "options": ["Pri niskim kamatnjacima (LM vodoravna)", "Pri visokim kamatnjacima (LM okomita)", "U točki ravnoteže IS = LM", "Kad je špekulativna potražnja jednaka nuli"],
        "correct": 0
      },
      {
        "question": "Prema predavanju, povećanje granične sklonosti držanju gotovine (koeficijent u L2 = 100 − 25r raste na 50):",
        "options": ["Povećava L2 i pomiče LM ulijevo", "Pomiče IS udesno, a LM ne mijenja", "Ne mijenja LM jer se M/P nije promijenio", "Smanjuje L2 i pomiče LM udesno"],
        "correct": 3
      },
      {
        "question": "Klasičari su pretpostavili da špekulativne potražnje nema. Njihova LM krivulja je:",
        "options": ["Vodoravna na razini minimalnog kamatnjaka", "Opadajuća, kao IS krivulja", "Okomica na razini maksimalnog proizvoda", "Rastuća s nagibom 45°"],
        "correct": 2
      }
    ],
    "fillBlanks": [
      {
        "sentence": "U uvjetu M/P = k(Y) + l(r) prvi pribrojnik je transakcijska, a drugi _______ potražnja za novcem.",
        "answer": "špekulativna",
        "hint": "Davanje prednosti likvidnosti."
      },
      {
        "sentence": "LM krivulja je _______ krivulja.",
        "answer": "rastuća",
        "hint": "Veći Y → viši r."
      },
      {
        "sentence": "Koeficijent transakcijske potražnje k jednak je 1 / _______ (brzina kolanja novca).",
        "answer": "v",
        "hint": "Jedno slovo."
      },
      {
        "sentence": "Povećanje ponude novca pomiče LM krivulju _______, a porast cijena _______ (upiši „udesno” ili „ulijevo”).",
        "answer": "udesno",
        "answers": ["udesno", "ulijevo"],
        "hint": "Dvije praznine."
      },
      {
        "sentence": "Iz 125 = 0,5Y + 100 − 25r slijedi LM: Y = 50 + _______r.",
        "answer": "50",
        "hint": "25 / 0,5."
      }
    ],
    "learn": {
      "title": "Ravnoteža na novčanom tržištu — LM krivulja",
      "content":
        '<h3>Uvjet ravnoteže na novčanom tržištu</h3>' +
        '<p>Potražnja na novčanom tržištu = transakcijska + špekulativna potražnja za novcem: \\( L = k(Y) + l(r) \\). Ponuda je realna novčana ponuda M/P. Uz fiksnu ponudu:</p>' +
        '<div class="formula-box">\\[ \\frac{M}{P} = k(Y) + l(r) \\qquad \\text{npr. } k(Y) = kY, \\;\\; l(r) = l_0 - l_1 r \\;\\Rightarrow\\; Y = \\frac{M/P - l_0}{k} + \\frac{l_1}{k}\\,r \\]</div>' +
        '<ul>' +
        '<li>L1 = k(Y) = f(Y, r) — transakcijska potražnja (funkcija dohotka i kamatnjaka).</li>' +
        '<li>L2 = l(r) = f(r, p) — špekulativna (opadajuća funkcija kamatnjaka, rastuća funkcija inflacije). U obliku L2 = 100 − 25r: <strong>100 = autonomna špekulativna potražnja</strong>, <strong>25 = granična sklonost držanju gotovine</strong> (preferencija likvidnosti).</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Zadatak 3 (predavanje, vježba 9):</strong> k(Y) = 0,5Y, l(r) = 100 − 25r, M/P = 125.<br>' +
        '• \\( 125 = 0{,}5Y + 100 - 25r \\Rightarrow 25 = 0{,}5Y - 25r \\Rightarrow -0{,}5Y = -25 - 25r \\Rightarrow Y = 50 + 50r \\) — LM krivulja (rastuća).<br>' +
        '• r = 4 %: \\( Y = 50 + 200 = 250 \\); r = 6 %: Y = 350. Zaključak: veći kamatnjak ide uz veći BDP (veća transakcijska potražnja).</div>' +
        '<div class="example-box"><strong>Vježba 9, zadatak 3–4:</strong> k(Y) = 0,4Y, l(r) = 120 − 20r, M/P = 160.<br>' +
        '• \\( 160 = 0{,}4Y + 120 - 20r \\Rightarrow -0{,}4Y = -40 - 20r \\Rightarrow Y = 100 + 50r \\)<br>' +
        '• r = 3 %: Y = 250.</div>' +
        '<div class="example-box"><strong>Aktivnost 2 (Priprema za 2. kolokvij):</strong> k(Y) = 0,1Y, l(r) = 120 − 20r, M/P = 260.<br>' +
        '• \\( 260 = 0{,}1Y + 120 - 20r \\Rightarrow -0{,}1Y = -140 - 20r \\Rightarrow Y = 1\\,400 + 200r \\)<br>' +
        '• r = 6 %: \\( Y = 1\\,400 + 1\\,200 = 2\\,600 \\).</div>' +
        '<div class="warning-box"><strong>Česta greška:</strong> zaboraviti promijeniti predznak pri dijeljenju s −k. Provjera: LM MORA imati <strong>pozitivan</strong> koeficijent uz r (rastuća krivulja), a IS negativan.</div>' +

        '<h4>LM krivulja — definicija i oblik</h4>' +
        '<p><strong>LM krivulja</strong> pokazuje razinu domaćeg proizvoda pri kojoj je za svaki kamatnjak novčana ponuda jednaka ukupnoj potražnji za novcem — ravnotežu novčanog tržišta uz danu novčanu ponudu i razinu cijena. <strong>Rastuća je</strong>: uz danu ponudu novca kamatna stopa je rastuća funkcija BDP-a (veći dohodak → veća potražnja za novcem → viša kamata).</p>' +
        '<p><strong>Dva loma i dva ekstrema:</strong></p>' +
        '<ul>' +
        '<li><strong>Visoki kamatnjaci</strong> (u primjeru s predavanja od 4 % naviše): špekulativna potražnja gotovo nestaje, sva novčana ponuda služi poslovnim transakcijama → LM je <strong>okomita</strong>, potpuno neelastična na kamatnjak (lom u točki C). <strong>Klasičari</strong> su pretpostavljali da špekulativne potražnje nema → njihova LM je okomica na razini maksimalnog domaćeg proizvoda.</li>' +
        '<li><strong>Niski kamatnjaci — zamka likvidnosti:</strong> špekulativna potražnja postaje jako velika, za transakcije ostaje malo novca → LM je <strong>vodoravna</strong>; opasnost za likvidnost sustava.</li>' +
        '</ul>' +
        '<p><strong>Grafičko izvođenje</strong> (četiri grafikona): a) špekulativna potražnja L2 (dva loma: pri visokim r savršeno neelastična, pri niskim savršeno elastična); b) ukupna ponuda novca M/P = k(Y) + l(r) raspoređena na dvije namjene; c) transakcijska potražnja; d) LM (os x = Y, os y = r).</p>' +
        '<div class="example-box"><strong>Aplikativni primjer:</strong> M/P = 125. Uz r = 3 % špekulativna potražnja je 25 → za transakcije ostaje 100 → uz danu brzinu kolanja to omogućuje Y = 200 (točka A). Uz r = 2 % špekulativna raste na 50 → za transakcije ostaje 75 → manji Y = 150 (točka B). Točka desno od LM: potražnja za novcem veća od ponude (M/P &lt; L); lijevo: M/P > L.</div>' +

        '<h4>Pomaci LM krivulje (mjere monetarne politike)</h4>' +
        '<p><strong>Bitno:</strong> za rast je pozitivno da je špekulativna potražnja <strong>što manja</strong>, a transakcijska (poslovna) <strong>što veća</strong>. Ekspanzivna MP = manja L2 i/ili veća L1; restriktivna = veća L2 i/ili manja L1.</p>' +
        '<ol>' +
        '<li><strong>Autonomna špekulativna potražnja</strong> (konstanta u L2): poveća li se, više novca ide u špekulaciju → LM <strong>ulijevo</strong> (nepovoljno); smanji li se (L2 = 100 − 25r → 75 − 25r) → LM <strong>udesno</strong>.</li>' +
        '<li><strong>Granična sklonost držanju gotovine</strong> (koeficijent uz r u L2, s negativnim predznakom): prema predavanju, <strong>smanjenje</strong> koeficijenta (25 → 10) povećava L2 → LM <strong>ulijevo</strong> i rotira prema gore; <strong>povećanje</strong> (25 → 50) smanjuje L2 pri svakom pozitivnom r → LM <strong>udesno</strong>.</li>' +
        '<li><strong>Transakcijska potražnja</strong> \\( L_1 = kY \\), \\( k = 1/v \\): cilj je što veća brzina kolanja v, tj. što manji k. <strong>Povećanje k</strong> (0,5 → 0,75) = sporiji optjecaj, neefikasniji platni sustav → LM <strong>ulijevo</strong> (okomitija): manji Y uz isti r ili viši r uz isti Y. <strong>Smanjenje k</strong> → LM <strong>udesno</strong>.</li>' +
        '<li><strong>Ponuda novca</strong>: povećanje M/P → <strong>paralelni</strong> pomak LM <strong>udesno</strong> (uz dani r veći Y).</li>' +
        '<li><strong>Razina cijena</strong>: rast cijena smanjuje realnu ponudu M/P → LM <strong>ulijevo</strong>; pad cijena → udesno.</li>' +
        '</ol>' +
        '<div class="example-box"><strong>Preračun pomaka (k = 0,5, M/P = 125, polazno Y = 50 + 50r):</strong><br>' +
        '• L2 = 75 − 25r: \\( Y = \\frac{125 - 75}{0{,}5} + 50r = 100 + 50r \\) — udesno<br>' +
        '• L2 = 100 − 50r: \\( Y = 50 + 100r \\) — udesno (uz r > 0) i položenija<br>' +
        '• L2 = 100 − 10r: \\( Y = 50 + 20r \\) — ulijevo<br>' +
        '• k = 0,75: \\( Y = \\frac{25}{0{,}75} + \\frac{25}{0{,}75}r = 33{,}33 + 33{,}33r \\) — ulijevo<br>' +
        '• M/P = 150: \\( Y = 100 + 50r \\) — paralelno udesno</div>' +
        '<div class="tip-box"><strong>Terminologija „granične sklonosti” u ovom kolegiju:</strong> kod investicija i kod držanja gotovine predavanje veže naziv za <em>koeficijent uz r</em>, pa „povećanje granične sklonosti investiranju” znači <em>manji</em> koeficijent, a „povećanje granične sklonosti držanju gotovine” <em>veći</em> koeficijent. Na kolokviju odgovaraj u toj terminologiji i uvijek dodaj brojčani primjer (npr. 25 → 50) — tada je odgovor nedvosmislen.</div>' +
        '<h4>Kolokvijski ključ</h4>' +
        '<ul>' +
        '<li><strong>Varijable koje utječu na LM:</strong> transakcijska potražnja za novcem, cijene, ponuda novca, granična sklonost špekulativnoj potražnji (preferencija likvidnosti).</li>' +
        '<li><strong>Ukupna potražnja za novcem L</strong> je opadajuća funkcija kamatnjaka; pri visokim kamatnjacima niska (niska špekulativna), pri niskim velika (velika špekulativna).</li>' +
        '</ul>'
    }
  },
  "m2IsLm": {
    "name": "IS-LM: istodobna ravnoteža i učinkovitost politika",
    "icon": "fa-scale-balanced",
    "color": "#14b8a6",
    "flashcards": [
      {
        "question": "Što je točka IS = LM?",
        "answer": "Istodobna ravnoteža robnog i novčanog tržišta (točka interne ravnoteže) — ravnotežni BDP i ravnotežni kamatnjak.",
        "explanation": "Promjena bilo koje egzogene varijable pomiče Y i r."
      },
      {
        "question": "Kako izračunati ravnotežu IS-LM?",
        "answer": "Izjednači Y iz IS i Y iz LM, izračunaj r, pa ga uvrsti natrag u jednu od krivulja za Y.",
        "explanation": "750 − 50r = 50 + 50r → r = 7 %, Y = 400."
      },
      {
        "question": "Ekspanzivna fiskalna politika u IS-LM?",
        "answer": "IS udesno → Y raste, ALI i r raste; viši r smanjuje investicije (preraspodjela Y u korist budžetske potrošnje).",
        "explanation": "Tzv. istiskivanje privatnih investicija."
      },
      {
        "question": "Ekspanzivna monetarna politika u IS-LM?",
        "answer": "LM udesno → Y raste, r pada; investicije se ne smanjuju nego rastu.",
        "explanation": "Povećanje M."
      },
      {
        "question": "Kada je FISKALNA politika najefikasnija?",
        "answer": "Pri niskom Y, niskom kamatnjaku i niskoj zaposlenosti (vodoravni dio LM) — Y raste, r se ne mijenja.",
        "explanation": "Na okomitom dijelu LM (visoka zaposlenost) raste samo r."
      },
      {
        "question": "Kada je MONETARNA politika najefikasnija?",
        "answer": "Pri visokoj zaposlenosti i visokom kamatnjaku (okomiti dio LM). Najslabija je u zamci likvidnosti.",
        "explanation": "Pri niskom r dodatni novac odlazi u špekulativnu potražnju."
      },
      {
        "question": "Tablica učinaka: povećanje poreza?",
        "answer": "IS ulijevo, LM bez promjene → proizvodnja pada, kamatna stopa pada.",
        "explanation": "Smanjenje poreza: IS udesno → Y i r rastu."
      },
      {
        "question": "Tablica učinaka: smanjenje ponude novca?",
        "answer": "IS bez promjene, LM gore (ulijevo) → proizvodnja pada, kamatna stopa raste.",
        "explanation": "Povećanje novca: LM dolje (udesno) → Y raste, r pada."
      },
      {
        "question": "Zašto se fiskalna i monetarna politika KOMBINIRAJU?",
        "answer": "Da se poveća domaći proizvod uz istodobnu kontrolu kamatnjaka.",
        "explanation": "Npr. fiskalna ekspanzija + monetarna akomodacija (COVID)."
      },
      {
        "question": "Dva cilja KRATKOROČNE ekonomske politike?",
        "answer": "Da BDP bude što bliže potencijalnom (umjerene fluktuacije) i da inflacija bude niska i stabilna.",
        "explanation": "Kratkoročna politika ne cilja dugoročnu stopu rasta."
      },
      {
        "question": "Nominalni i realni kamatnjak?",
        "answer": "Nominalni: iznos koji se plaća po jedinici posuđenih sredstava. Realni: nominalni korigiran za očekivanu inflaciju.",
        "explanation": "U dugom roku kretanje realnih kamata je neizvjesno."
      },
      {
        "question": "Krivulja ROČNE STRUKTURE kamatnjaka?",
        "answer": "Pokazuje zarade na slične investicije različitog roka dospijeća; uglavnom je rastuća (duži rok → veći rizik → veća zarada).",
        "explanation": "Kratkoročne ispod dugoročnih → očekuje se njihov rast."
      },
      {
        "question": "NOVČANI, REALNI i TRŽIŠNI kamatnjak (Babić)?",
        "answer": "Novčani: ravnoteža novčanog tržišta. Realni: izjednačuje S i I (robno tržište). Tržišni (ravnotežni, naravni): istodobna ravnoteža oba.",
        "explanation": "Blinder: neutralni realni kamatnjak."
      },
      {
        "question": "Povećanje obrtaja (brzine kolanja) novca u IS-LM?",
        "answer": "k = 1/v pada → LM udesno → Y raste, r pada (djeluje kao ekspanzivna monetarna politika).",
        "explanation": "Kolokvij, pit. 29."
      }
    ],
    "quiz": [
      {
        "question": "IS: Y = 750 − 50r, LM: Y = 50 + 50r. Ravnotežni domaći proizvod i kamatnjak su:",
        "options": ["Y = 550, r = 4 %", "Y = 400, r = 7 %", "Y = 250, r = 4 %", "Y = 800, r = 14 %"],
        "correct": 1
      },
      {
        "question": "IS: Y = 750 − 50r, LM: Y = 50 + 50r. Ako je kamatnjak 5 % umjesto ravnotežnih 7 %:",
        "options": ["Robno tržište daje Y = 500, novčano Y = 300", "Oba tržišta daju isti Y = 400", "Robno tržište daje Y = 300, novčano Y = 500", "Oba tržišta su u ravnoteži pri Y = 500"],
        "correct": 0
      },
      {
        "question": "IS: Y = 1 700 − 200r, LM: Y = 100 + 50r. Ravnoteža je:",
        "options": ["r = 5 %, Y = 700", "r = 3 %, Y = 250", "r = 8,5 %, Y = 125", "r = 6,4 %, Y = 420"],
        "correct": 3
      },
      {
        "question": "IS: Y = 3 200 − 200r, LM: Y = 1 400 + 200r. Ravnoteža je:",
        "options": ["r = 4 %, Y = 2 400", "r = 6 %, Y = 2 600", "r = 4,5 %, Y = 2 300", "r = 9,5 %, Y = 1 300"],
        "correct": 2
      },
      {
        "question": "LM: Y = 50 + 50r. IS se zbog rasta G pomakne s Y = 750 − 50r na Y = 1 250 − 50r. Nova ravnoteža:",
        "options": ["r = 7 %, Y = 650", "r = 12 %, Y = 650", "r = 12 %, Y = 400", "r = 5 %, Y = 1 000"],
        "correct": 1
      },
      {
        "question": "IS: Y = 750 − 50r. Ponuda novca poraste pa LM prijeđe s Y = 50 + 50r na Y = 100 + 50r. Nova ravnoteža:",
        "options": ["r = 6,5 %, Y = 425", "r = 7,5 %, Y = 375", "r = 7 %, Y = 425", "r = 6,5 %, Y = 400"],
        "correct": 0
      },
      {
        "question": "Ekspanzivna monetarna politika u IS-LM znači:",
        "options": ["Pomak IS udesno zbog rasta G", "Pomak LM ulijevo zbog manje ponude novca", "Povećanje javne potrošnje i transfera", "Pomak LM udesno zbog veće ponude novca"],
        "correct": 3
      },
      {
        "question": "Restriktivna monetarna politika u IS-LM znači:",
        "options": ["Pomak LM udesno zbog veće ponude novca", "Povećanje ponude novca i pad kamatnjaka", "Pomak LM ulijevo, npr. zbog rasta L2", "Pomak IS udesno zbog rasta javne potrošnje"],
        "correct": 2
      },
      {
        "question": "Povećanje javne potrošnje u IS-LM modelu dovodi do:",
        "options": ["Pomaka IS udesno, rasta Y i pada kamatnjaka", "Pomaka IS udesno, rasta Y i rasta kamatnjaka", "Pomaka LM udesno, rasta Y i pada kamatnjaka", "Pomaka IS ulijevo, pada Y i rasta kamatnjaka"],
        "correct": 1
      },
      {
        "question": "Fiskalna politika je NAJEFIKASNIJA:",
        "options": ["Pri niskom Y, niskom kamatnjaku i niskoj zaposlenosti", "Pri visokoj zaposlenosti i visokom kamatnjaku", "Na okomitom dijelu LM krivulje (klasično područje)", "Uvijek jednako, bez obzira na oblik LM krivulje"],
        "correct": 0
      },
      {
        "question": "Monetarna politika ima NAJMANJU efikasnost:",
        "options": ["Pri visokoj zaposlenosti i visokom kamatnjaku", "Pri visokom kamatnjaku i visokom dohotku", "Na okomitom dijelu LM krivulje", "Pri niskom dohotku i niskom kamatnjaku"],
        "correct": 3
      },
      {
        "question": "Ekspanzivna fiskalna politika u fazi VISOKE zaposlenosti (okomita LM) rezultira:",
        "options": ["Porastom BDP-a uz nepromijenjen kamatnjak", "Padom kamatnjaka uz istodobni rast BDP-a", "Porastom kamatnjaka uz istu razinu BDP-a", "Pomakom LM udesno i padom kamatnjaka"],
        "correct": 2
      },
      {
        "question": "Prema tablici efekata politika, povećanje poreza:",
        "options": ["IS udesno, proizvodnja raste, kamatna stopa raste", "IS ulijevo, proizvodnja pada, kamatna stopa pada", "LM ulijevo, proizvodnja pada, kamatna stopa raste", "IS ulijevo, proizvodnja pada, kamatna stopa raste"],
        "correct": 1
      },
      {
        "question": "Prema tablici efekata politika, smanjenje ponude novca:",
        "options": ["LM ulijevo, proizvodnja pada, kamatna stopa raste", "IS ulijevo, proizvodnja pada, kamatna stopa pada", "LM udesno, proizvodnja raste, kamatna stopa pada", "Nema učinka na proizvodnju, kamatna stopa raste"],
        "correct": 0
      },
      {
        "question": "Smanjenje granične sklonosti investiranju (graf IS-LM) dovodi do:",
        "options": ["IS udesno — rast Y i rast r", "LM ulijevo — pad Y i rast r", "LM udesno — rast Y i pad r", "IS ulijevo — pad Y i pad r"],
        "correct": 3
      },
      {
        "question": "Smanjenje granične sklonosti štednji (graf IS-LM) dovodi do:",
        "options": ["IS ulijevo — pad Y i pad r", "LM udesno — rast Y i pad r", "IS udesno — rast Y i rast r", "LM ulijevo — pad Y i rast r"],
        "correct": 2
      },
      {
        "question": "Povećanje obrtaja (brzine kolanja) novca u privredi:",
        "options": ["LM ulijevo — pad Y i rast r", "LM udesno — rast Y i pad r", "IS udesno — rast Y i r", "Bez učinka"],
        "correct": 1
      },
      {
        "question": "Kamatnjak pri kojem se ostvaruje istodobna ravnoteža robnog i novčanog tržišta zove se:",
        "options": ["Tržišni (ravnotežni) kamatnjak", "Novčani kamatnjak", "Nominalni kamatnjak", "Diskontna (eskontna) stopa"],
        "correct": 0
      },
      {
        "question": "Krivulja ročne strukture kamatnjaka je uglavnom:",
        "options": ["Opadajuća", "Vodoravna", "Okomita", "Rastuća"],
        "correct": 3
      },
      {
        "question": "Tijekom COVID krize kombinacija politika (graf s predavanja) bila je:",
        "options": ["Fiskalna i monetarna kontrakcija (obje ulijevo)", "Samo monetarna kontrakcija (LM ulijevo)", "Fiskalna ekspanzija uz monetarnu akomodaciju", "Fiskalna kontrakcija uz monetarnu ekspanziju"],
        "correct": 2
      }
    ],
    "fillBlanks": [
      {
        "sentence": "IS: Y = 750 − 50r, LM: Y = 50 + 50r. Ravnotežni domaći proizvod iznosi Y = _______.",
        "answer": "400",
        "hint": "Najprije r = 7 %."
      },
      {
        "sentence": "Iz IS: Y = 750 − 50r i LM: Y = 50 + 50r slijedi ravnotežni kamatnjak r = _______ %.",
        "answer": "7",
        "hint": "100r = 700."
      },
      {
        "sentence": "Povećanjem budžetske potrošnje raste Y i kamatnjak, a viši kamatnjak _______ investicije.",
        "answer": "smanjuje",
        "hint": "Istiskivanje."
      },
      {
        "sentence": "Monetarna politika je najmanje efikasna u zamci _______.",
        "answer": "likvidnosti",
        "hint": "Niski kamatnjaci."
      },
      {
        "sentence": "Fiskalna politika je efikasnija pri _______ razini zaposlenosti, a monetarna pri _______.",
        "answer": "niskoj",
        "answers": ["niskoj", "visokoj"],
        "hint": "Dvije praznine."
      },
      {
        "sentence": "IS: Y = 750 − 50r. Ako je kamatnjak 5 %, domaći proizvod na robnom tržištu iznosi _______.",
        "answer": "500",
        "hint": "750 − 250."
      }
    ],
    "learn": {
      "title": "IS-LM model — istodobna ravnoteža, politike i njihova efikasnost",
      "content":
        '<h3>Istodobna ravnoteža robnog i novčanog tržišta</h3>' +
        '<ul>' +
        '<li><strong>IS krivulja</strong> — robno tržište: pokazuje kako kamatna stopa utječe na agregatnu potražnju i proizvodnju. \\( Y = C(Y - T) + I(Y, i) + G \\). Opadajuća.</li>' +
        '<li><strong>LM krivulja</strong> — financijsko tržište: pokazuje kako proizvodnja utječe na kamatnu stopu. \\( \\frac{M}{P} = Y \\cdot L(i) \\). Rastuća.</li>' +
        '<li><strong>Sjecište IS = LM</strong> = točka <strong>interne (unutarnje) ravnoteže</strong>: ravnotežni BDP i kamatnjak.</li>' +
        '<li><strong>Korištenje grafa:</strong> krivulja se pomiče ako se promijeni varijabla koja na nju utječe; promjena varijable koja na nju ne utječe ostavlja je na mjestu.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Zadatak 4 (predavanje, vježba 9):</strong> IS: Y = 750 − 50r; LM: Y = 50 + 50r.<br>' +
        '<strong>A)</strong> \\( 750 - 50r = 50 + 50r \\Rightarrow 100r = 700 \\Rightarrow r = 7\\% \\); \\( Y = 750 - 350 = 400 \\) (provjera LM: 50 + 350 = 400). Uz Y = 400 i r = 7 % ostvaruje se istodobna ravnoteža.<br>' +
        '<strong>B) Kamatnjak 5 % umjesto 7 %:</strong> robno tržište daje \\( Y = 750 - 250 = 500 \\), novčano \\( Y = 50 + 250 = 300 \\) → višak robe u odnosu na količinu novca, točka neravnoteže. Korekcija: <strong>restriktivnom politikom na robnom tržištu</strong> (IS ulijevo) i/ili <strong>ekspanzivnom politikom na novčanom tržištu</strong> (LM udesno).</div>' +
        '<div class="example-box"><strong>Kombinirani zadaci (preračunato iz zadataka s vježbi):</strong><br>' +
        '• IS: Y = 1 700 − 200r, LM: Y = 100 + 50r → \\( 250r = 1\\,600 \\Rightarrow r = 6{,}4\\% \\), \\( Y = 1\\,700 - 1\\,280 = 420 \\)<br>' +
        '• IS: Y = 3 200 − 200r, LM: Y = 1 400 + 200r → \\( 400r = 1\\,800 \\Rightarrow r = 4{,}5\\% \\), Y = 2 300</div>' +

        '<h4>Fiskalna i monetarna politika u IS-LM</h4>' +
        '<table>' +
        '<tr><th>Mjera</th><th>Pomak IS</th><th>Pomak LM</th><th>Proizvodnja</th><th>Kamatna stopa</th></tr>' +
        '<tr><td>Povećanje poreza</td><td>lijevo</td><td>nema</td><td>pada</td><td>pada</td></tr>' +
        '<tr><td>Smanjenje poreza</td><td>desno</td><td>nema</td><td>raste</td><td>raste</td></tr>' +
        '<tr><td>Povećanje potrošnje (C, I, G, TR)</td><td>desno</td><td>nema</td><td>raste</td><td>raste</td></tr>' +
        '<tr><td>Smanjenje potrošnje (C, I, G, TR)</td><td>lijevo</td><td>nema</td><td>pada</td><td>pada</td></tr>' +
        '<tr><td>Povećanje novca</td><td>nema</td><td>dolje (desno)</td><td>raste</td><td>pada</td></tr>' +
        '<tr><td>Smanjenje novca</td><td>nema</td><td>gore (lijevo)</td><td>pada</td><td>raste</td></tr>' +
        '</table>' +
        '<ul>' +
        '<li><strong>Fiskalna ekspanzija</strong>: povećanje G (TR), smanjivanje T. <strong>Fiskalna kontrakcija</strong>: smanjivanje G (TR), povećanje T.</li>' +
        '<li><strong>Monetarna ekspanzija</strong>: povećanje M. <strong>Monetarna kontrakcija</strong>: smanjivanje M.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Preračun pomaka (polazno IS: Y = 750 − 50r, LM: Y = 50 + 50r; r = 7 %, Y = 400):</strong><br>' +
        '• <strong>Fiskalna ekspanzija</strong> (G ili Ia +100 → IS: Y = 1 250 − 50r): \\( 100r = 1\\,200 \\Rightarrow r = 12\\% \\), Y = 650 → Y i r rastu.<br>' +
        '• <strong>Monetarna ekspanzija</strong> (M/P 125 → 150 → LM: Y = 100 + 50r): \\( 100r = 650 \\Rightarrow r = 6{,}5\\% \\), Y = 425 → Y raste, r pada.<br>' +
        '• <strong>Povećanje granične sklonosti investiranju</strong> (IS: Y = 750 − 25r): \\( 75r = 700 \\Rightarrow r = 9{,}33\\% \\), Y = 516,67.</div>' +
        '<p><strong>Rezultat djelovanja fiskalne politike:</strong> povećanjem budžetske potrošnje raste domaći proizvod, a time i transakcijska potražnja za novcem, što povećava kamatnjak koji smanjuje investicije → <strong>preraspodjela domaćeg proizvoda u korist budžetske potrošnje</strong>.</p>' +
        '<p><strong>Rezultat djelovanja monetarne politike:</strong> povećanjem ponude novca raste domaći proizvod uz <strong>smanjenje kamate</strong> — investicije se ne smanjuju, nego rastu.</p>' +
        '<p>Zato se <strong>fiskalna i monetarna politika kombiniraju</strong>: povećanje domaćeg proizvoda uz istodobnu kontrolu kamatnjaka.</p>' +

        '<h4>Efikasnost politika ovisi o dijelu LM krivulje</h4>' +
        '<table>' +
        '<tr><th></th><th>Vodoravni dio LM (niski Y, niski r, niska zaposlenost)</th><th>Okomiti dio LM (visoka zaposlenost, visoki r)</th></tr>' +
        '<tr><td>Fiskalna (IS udesno)</td><td><strong>efikasna</strong> — Y raste, r ostaje isti (optimalno)</td><td>neefikasna — raste samo r, Y ostaje isti</td></tr>' +
        '<tr><td>Monetarna (LM udesno)</td><td><strong>najmanje efikasna</strong> — novac odlazi u špekulativnu potražnju (zamka likvidnosti)</td><td><strong>efikasnija</strong> — Y raste, r pada</td></tr>' +
        '</table>' +
        '<ul>' +
        '<li><strong>Model 1 — ravnoteža pri visokoj zaposlenosti, ekspanzivna fiskalna politika:</strong> pomak IS udesno rezultira povećanjem kamatnjaka uz istu razinu BDP-a — nije optimalno.</li>' +
        '<li><strong>Model 2 — ravnoteža pri niskoj zaposlenosti, ekspanzivna fiskalna politika:</strong> pomak IS udesno rezultira istim kamatnjakom uz veći BDP — optimalno.</li>' +
        '<li>Uz model IS-LM predavanje crta i AD: pomak IS (ili LM) udesno pomiče i krivulju AD udesno (P, Y rastu).</li>' +
        '</ul>' +
        '<div class="warning-box"><strong>Napomena o izvoru:</strong> na slajdu „Model 2” ispod grafa ponovljen je natpis „nova ravnoteža pri r1 i Y0” iz modela 1; tekst istog slajda (isti kamatnjak, veći BDP) je ispravan.</div>' +

        '<h4>Grafička pitanja s kolokvija (pit. 25–29) — kako odgovoriti</h4>' +
        '<p>Nacrtaj osi (r okomito, Y vodoravno), IS (opadajuća) i LM (rastuća), označi početnu ravnotežu E0 (r0, Y0), pomakni pravu krivulju u pravom smjeru, označi E1 i napiši što se dogodilo s Y i r te je li mjera ekspanzivna/restriktivna i kada je efikasna.</p>' +
        '<table>' +
        '<tr><th>Odluka</th><th>Krivulja</th><th>Y</th><th>r</th><th>Komentar</th></tr>' +
        '<tr><td>Smanjenje granične sklonosti investiranju</td><td>IS ulijevo (vodoravnija)</td><td>↓</td><td>↓</td><td>restriktivno; investicije manje pri svakom r</td></tr>' +
        '<tr><td>Povećanje ponude novca</td><td>LM udesno</td><td>↑</td><td>↓</td><td>ekspanzivno; I rastu; efikasno pri visokoj zaposlenosti</td></tr>' +
        '<tr><td>Povećanje javne potrošnje</td><td>IS udesno</td><td>↑</td><td>↑</td><td>ekspanzivno; istiskivanje I; efikasno pri niskoj zaposlenosti</td></tr>' +
        '<tr><td>Smanjenje granične sklonosti štednji</td><td>IS udesno</td><td>↑</td><td>↑</td><td>ekspanzivno; više potrošnje</td></tr>' +
        '<tr><td>Povećanje obrtaja novca</td><td>LM udesno (k = 1/v pada)</td><td>↑</td><td>↓</td><td>ekspanzivno; efikasniji platni sustav</td></tr>' +
        '</table>' +
        '<div class="tip-box"><strong>Ekspanzivna MP (pit. 22):</strong> pomak LM udesno, povećanje ponude novca, (u terminologiji predavanja) povećanje granične preferencije likvidnosti. <strong>Restriktivna MP (pit. 23):</strong> pomak LM ulijevo, povećanje autonomne špekulativne potražnje. Pomak IS, javna potrošnja, autonomne investicije i sklonost štednji NISU monetarne mjere.</div>' +

        '<h4>Kombinirane mjere (primjeri s predavanja, Blanchard)</h4>' +
        '<ul>' +
        '<li><strong>SAD 1992. (smanjenje deficita):</strong> fiskalna kontrakcija (IS ulijevo) popraćena monetarnom ekspanzijom (LM udesno) → proizvodnja ostaje ista, kamatna stopa pada (A → A′).</li>' +
        '<li><strong>COVID kriza:</strong> fiskalna ekspanzija (ΔG > 0, IS udesno) uz <strong>monetarnu akomodaciju</strong> (ΔM > 0, LM udesno) → proizvodnja raste s Y_A na Y_C, a kamatna stopa ostaje na i*.</li>' +
        '<li><strong>„Kombinirane mjere danas” (graf nakon ujedinjenja Njemačke):</strong> fiskalna ekspanzija uz monetarnu kontrakciju → kamatna stopa znatno raste, proizvodnja malo raste.</li>' +
        '</ul>' +
        '<p><strong>Cilj kratkoročne ekonomske politike</strong> nije podizanje dugoročne stope rasta, nego (1) da BDP bude što bliže potencijalnom (umjerene fluktuacije: ekspanzija = ubrzanje rasta BDP-a, recesija = usporavanje) i (2) da inflacija bude niska i stabilna (AS-AD).</p>' +

        '<h4>Vrste kamatnih stopa i ročna struktura</h4>' +
        '<ul>' +
        '<li><strong>Nominalni kamatnjak</strong> — iznos koji se plaća po jedinici posuđenih sredstava. <strong>Realni</strong> — nominalni korigiran za stopu očekivane inflacije (približno \\( r \\approx i - \\pi^e \\)).</li>' +
        '<li><strong>Krivulja ročne strukture</strong> (krivulja zarade) — zarade na slične financijske investicije različitog roka dospijeća; uglavnom <strong>rastuća</strong> (duži rok → veći rizik i neizvjesnost → veća zarada). Ako su kratkoročne stope ispod dugoročnih, očekuje se njihov rast; ako su iznad, pad.</li>' +
        '<li><strong>Novčani kamatnjak</strong> — izjednačuje potražnju i ponudu novca. <strong>Realni kamatnjak</strong> (u smislu Babića) — izjednačuje štednju i investicije (robno tržište). <strong>Tržišni (ravnotežni) kamatnjak</strong> — istodobna ravnoteža oba tržišta; zove se i <strong>naravni</strong> kamatnjak (izjednačuje planirane I i S pri punoj zaposlenosti); A. Blinder ga je nazvao <strong>neutralni realni kamatnjak</strong>.</li>' +
        '</ul>'
    }
  },
  "m2OpenEconomy": {
    "name": "Otvoreno gospodarstvo: vanjska trgovina i multiplikator",
    "icon": "fa-globe",
    "color": "#3b82f6",
    "flashcards": [
      {
        "question": "Četiri modela privrede?",
        "answer": "Y = C · Y = C + I · Y = C + I + G · Y = C + I + G + E (otvorena privreda, četvrti sektor inozemstvo).",
        "explanation": "Uz uvoz: Y = C + I + G + E − U."
      },
      {
        "question": "Što mjeri OTVORENOST privrede?",
        "answer": "Udio vanjske trgovine robom i uslugama u domaćem proizvodu: E/BDP, U/BDP, (E − U)/BDP i pokrivenost uvoza izvozom E/U.",
        "explanation": "Otvorenija privreda: veće koristi, ali i veća izloženost svjetskim poremećajima."
      },
      {
        "question": "Poželjna kretanja pokazatelja otvorenosti?",
        "answer": "E/BDP što veći; U/BDP što manji; E − U suficit; (E − U)/BDP pozitivan i rastući; E/U što veći i rastući.",
        "explanation": "Stav predavanja."
      },
      {
        "question": "Tri skupine veza otvorene privrede s inozemstvom?",
        "answer": "Međunarodna razmjena roba i usluga, međunarodna mobilnost kapitala i međunarodna razmjena nacionalnih valuta.",
        "explanation": "Tržište dobara, financijsko tržište, devizno tržište."
      },
      {
        "question": "Vanjskotrgovinska bilanca (VTB)?",
        "answer": "Razlika izvoza i uvoza robe i usluga: VTB = E − U. Pozitivna = suficit, negativna = deficit.",
        "explanation": "Izvoz je za malu zemlju egzogen (horizontalni pravac)."
      },
      {
        "question": "Funkcija uvoza?",
        "answer": "\\( U = U_0 + mY \\) — autonomni uvoz plus granična sklonost uvozu m (0 do 1) puta domaći proizvod.",
        "explanation": "Uvoz raste s domaćim proizvodom."
      },
      {
        "question": "Prosječna i granična sklonost uvozu?",
        "answer": "Prosječna = U/Y (uvoz po jedinici proizvoda); granična = m (uvoz po dodatnoj jedinici proizvoda). Poželjno je da su što manje.",
        "explanation": "U = 100 + 0,1Y, Y = 1 000: prosječna 0,2, granična 0,1."
      },
      {
        "question": "Elastičnost uvoza prema domaćem proizvodu?",
        "answer": "Omjer granične i prosječne sklonosti uvozu; % rasta uvoza pri rastu Y za 1 %. Uz U0 > 0 manja je od 1.",
        "explanation": "Poželjno što manja."
      },
      {
        "question": "Multiplikator u otvorenoj privredi?",
        "answer": "\\( \\frac{1}{1 - \\beta(1-t) + m} \\) — najmanji od svih modela; vrijedi za I, G i E.",
        "explanation": "Što je m manji, multiplikator je veći."
      },
      {
        "question": "Ima li UVOZ multiplikativne učinke?",
        "answer": "Nema — uvoz smanjuje multiplikator i amplitude cikličnih kretanja; kod nepotpune zaposlenosti znači gubitak učinaka supstitucije domaćom proizvodnjom.",
        "explanation": "Izvoz ih ima, kao i svaka komponenta autonomne potrošnje."
      },
      {
        "question": "Što je NEKONKURENTNI uvoz?",
        "answer": "Dio uvoza koji se ne može supstituirati domaćom proizvodnjom; funkcija je domaće proizvodnje.",
        "explanation": "U = U0 + mY."
      },
      {
        "question": "Odnos štednje i investicija u otvorenoj privredi?",
        "answer": "\\( S - I = (G + TR - T) + NX \\) — višak štednje financira proračunski deficit i neto izvoz.",
        "explanation": "G + TR − T > 0 = deficit, < 0 = suficit."
      },
      {
        "question": "Y − (C + I + G) = E − U znači…",
        "answer": "Razlika domaće proizvodnje i domaće potrošnje pokriva se saldom trgovine s inozemstvom. Proizvodnja > potrošnje → E > U.",
        "explanation": "Suficit = zemlja proizvodi više nego što troši."
      },
      {
        "question": "Aprecijacija / deprecijacija vs revalvacija / devalvacija?",
        "answer": "Aprecijacija/deprecijacija: tržišni rast/pad vrijednosti valute (fleksibilni tečaj). Revalvacija/devalvacija: odluka monetarne vlasti (fiksni tečaj).",
        "explanation": "Dopuna iz Blancharda (EN predmet)."
      },
      {
        "question": "„Turizam je…” (slajd otvorene ekonomije)?",
        "answer": "NEVIDLJIVI IZVOZ — potrošnja stranih turista u zemlji je izvoz usluga (priljev deviza).",
        "explanation": "Vidi kategoriju Turizam i platnu bilancu."
      }
    ],
    "quiz": [
      {
        "question": "β = 0,8, t = 10 %, granična sklonost uvozu 0,12. Multiplikator u otvorenoj privredi iznosi:",
        "options": ["3,57", "2,5", "5", "2,17"],
        "correct": 1
      },
      {
        "question": "β = 0,8, t = 10 %. Multiplikator BEZ uvoza iznosi 3,57, a s graničnom sklonosti uvozu 0,12 iznosi 2,5. Zaključak:",
        "options": ["Uvoz je smanjio multiplikativne učinke", "Uvoz je povećao multiplikativne učinke", "Uvoz ne utječe na veličinu multiplikatora", "Multiplikator raste s rastom sklonosti m"],
        "correct": 0
      },
      {
        "question": "Autonomni uvoz 100, granična sklonost uvozu 0,1, izvoz 500, proizvodnja 1 000. Vanjskotrgovinska bilanca:",
        "options": ["Deficit 300", "Suficit 400", "Deficit 100", "Suficit 300"],
        "correct": 3
      },
      {
        "question": "Autonomni uvoz 100, m = 0,1, izvoz 500, proizvodnja 1 602,6. Vanjskotrgovinska bilanca iznosi približno:",
        "options": ["Deficit 239,7", "Suficit 300", "Suficit 239,7", "Suficit 339,7"],
        "correct": 2
      },
      {
        "question": "β = 0,9, t = 10 %, m = 0,1. Recesijski jaz 500 — za koliko treba povećati investicije u otvorenoj ekonomiji?",
        "options": ["Za 95", "Za 145", "Za 105,6", "Za 50"],
        "correct": 1
      },
      {
        "question": "C = 0,8Yd + 120, T = 0,1Y, U = 0,12Y, I = G = E = 100. Ravnotežni Y iznosi:",
        "options": ["1 050", "1 500", "1 200", "840"],
        "correct": 0
      },
      {
        "question": "Koja komponenta NEMA multiplikativne učinke na domaći proizvod?",
        "options": ["Izvoz", "Investicije", "Javna potrošnja", "Uvoz"],
        "correct": 3
      },
      {
        "question": "Kod pokazatelja otvorenosti poželjno je da:",
        "options": ["U/BDP bude što veći, a E/BDP što manji", "E/U bude što manji, a uvoz što veći", "E/BDP bude što veći, a U/BDP što manji", "(E − U)/BDP bude negativan i padajući"],
        "correct": 2
      },
      {
        "question": "Što je privreda otvorenija:",
        "options": ["Manje je izložena svjetskim poremećajima", "Veće su koristi, ali i veća izloženost šokovima", "Manje su koristi od međunarodne razmjene", "Multiplikator domaće potrošnje je veći"],
        "correct": 1
      },
      {
        "question": "Uvoz je funkcija:",
        "options": ["Domaćeg proizvoda", "Svjetske potražnje", "Domaćeg kamatnjaka", "Domaćeg izvoza"],
        "correct": 0
      },
      {
        "question": "U = 100 + 0,1Y i Y = 1 000. Elastičnost uvoza prema domaćem proizvodu iznosi:",
        "options": ["0,1", "0,2", "2", "0,5"],
        "correct": 3
      },
      {
        "question": "Ako je autonomni uvoz U0 > 0, elastičnost uvoza prema Y je:",
        "options": ["Veća od 1", "Točno 1", "Manja od 1", "Negativna"],
        "correct": 2
      },
      {
        "question": "Izvoz za malu zemlju se u modelu tretira kao:",
        "options": ["Rastuća funkcija domaćeg Y", "Egzogena (zadana) varijabla", "Opadajuća funkcija kamatnjaka", "Endogena varijabla modela"],
        "correct": 1
      },
      {
        "question": "Ako je domaća proizvodnja veća od domaće potrošnje (C + I + G):",
        "options": ["VTB je pozitivna (E > U)", "VTB je negativna (E < U)", "Proračun je u deficitu", "Uvoz je veći od izvoza"],
        "correct": 0
      },
      {
        "question": "Hrvatska 2023. (SMTK): izvoz 22 895, uvoz 39 611 mil. EUR. Pokrivenost uvoza izvozom iznosi približno:",
        "options": ["173,0 %", "42,2 %", "16,7 %", "57,8 %"],
        "correct": 3
      },
      {
        "question": "Veća granična sklonost uvozu m:",
        "options": ["Povećava multiplikator", "Ne utječe na multiplikator", "Smanjuje multiplikator", "Povećava izvoz"],
        "correct": 2
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Funkcija uvoza glasi U = U0 + _______Y.",
        "answer": "m",
        "hint": "Granična sklonost uvozu."
      },
      {
        "sentence": "Vanjskotrgovinska bilanca je razlika izvoza i _______.",
        "answer": "uvoza",
        "hint": "VTB = E − U."
      },
      {
        "sentence": "Multiplikator otvorene privrede glasi 1 / (1 − β(1 − t) + _______).",
        "answer": "m",
        "hint": "Granična sklonost uvozu."
      },
      {
        "sentence": "Turizam se na predavanju naziva _______ izvozom.",
        "answer": "nevidljivim",
        "hint": "Usluge, ne roba."
      },
      {
        "sentence": "Pokrivenost uvoza izvozom računa se kao E / _______ · 100.",
        "answer": "U",
        "hint": "Uvoz."
      },
      {
        "sentence": "Uvoz _______ multiplikativne učinke na domaći proizvod, a izvoz ih _______.",
        "answer": "nema",
        "answers": ["nema", "ima"],
        "hint": "Dvije praznine — „ima” ili „nema”."
      }
    ],
    "learn": {
      "title": "Otvorena ekonomija — vanjska trgovina, uvoz i multiplikator",
      "content":
        '<h3>Otvorena privreda</h3>' +
        '<p>Modeli privrede: Y = C → Y = C + I → Y = C + I + G → <strong>Y = C + I + G + E</strong>. Uvođenje <strong>inozemstva kao četvrtog sektora</strong> omogućuje da domaći proizvod ne mora biti jednak finalnoj uporabi domaćih rezidenata (C + I + G). Zato se u otvorenoj privredi vrijednost proizvodnje mjeri <strong>domaćim (bruto) proizvodom</strong>, a ne nacionalnim dohotkom; zapošljavaju se i inozemni proizvodni faktori.</p>' +
        '<p>Otvorena privreda povezana je s inozemstvom kroz <strong>tri skupine veza</strong>: (1) međunarodnu razmjenu roba i usluga, (2) međunarodnu mobilnost kapitala, (3) međunarodnu razmjenu nacionalnih valuta.</p>' +
        '<h4>Pokazatelji otvorenosti</h4>' +
        '<table>' +
        '<tr><th>Pokazatelj</th><th>Poželjno</th></tr>' +
        '<tr><td>E/BDP (%)</td><td>što veći</td></tr>' +
        '<tr><td>U/BDP (%)</td><td>što manji</td></tr>' +
        '<tr><td>E − U (VTB)</td><td>suficit</td></tr>' +
        '<tr><td>(E − U)/BDP (%)</td><td>pozitivan i rastući</td></tr>' +
        '<tr><td>E/U (%) — pokrivenost uvoza izvozom</td><td>što veći, s tendencijom rasta</td></tr>' +
        '</table>' +
        '<p>Što je privreda otvorenija, veće su njezine koristi od međunarodne razmjene, ali i veća izloženost poremećajima u svjetskoj privredi.</p>' +
        '<div class="example-box"><strong>Hrvatska — izvoz i uvoz po SMTK (mil. EUR, slajd predavanja; zadatak za esej):</strong><br>' +
        '<table><tr><th></th><th>2021.</th><th>2022.</th><th>2023.</th></tr>' +
        '<tr><td>Izvoz</td><td>18 379</td><td>24 120</td><td>22 895</td></tr>' +
        '<tr><td>Uvoz</td><td>28 396</td><td>41 880</td><td>39 611</td></tr>' +
        '<tr><td>E − U</td><td>−10 017</td><td>−17 760</td><td>−16 716</td></tr>' +
        '<tr><td>E/U</td><td>64,7 %</td><td>57,6 %</td><td>57,8 %</td></tr></table>' +
        'Komentar: robna razmjena RH je stalno u deficitu, a pokrivenost uvoza izvozom pala je s oko 65 % na oko 58 % — nepovoljan trend (poželjno je da E/U raste). Najveće stavke uvoza 2022. su mineralna goriva (10 716) i strojevi i prijevozna sredstva (9 068). Najvažniji partneri su zemlje EU (Italija, Njemačka, Slovenija, Mađarska), a od zemalja CEFTA-e Bosna i Hercegovina.</div>' +

        '<h4>Vanjskotrgovinska bilanca i utjecaj izvoza</h4>' +
        '<ul>' +
        '<li><strong>VTB = E − U</strong> — razlika izvoza i uvoza robe i usluga.</li>' +
        '<li><strong>Izvoz</strong> je za „malu zemlju” <strong>egzogen</strong> (na njega ne može utjecati) — u modelu horizontalni pravac. Izvoz je kategorija finalne potrošnje kao C, I i G: <strong>autonomno povećanje izvoza ima multiplikativne učinke</strong> na domaću proizvodnju (AD s C + I + G na C + I + G + E, Y1 → Y2).</li>' +
        '<li><strong>Uvoz nema multiplikativne učinke</strong>; funkcija je domaćeg proizvoda \\( U = U_0 + mY \\). U situaciji nepotpune zaposlenosti uvoz znači <strong>gubitak multiplikativnih učinaka</strong> koji bi nastali supstitucijom uvoza domaćom proizvodnjom. Dio uvoza koji se ne može supstituirati (<strong>nekonkurentni uvoz</strong>) funkcija je domaće proizvodnje.</li>' +
        '<li>Na grafu (U i E na okomitoj osi, Y na vodoravnoj): u točki R je E = U; ako Y poraste iznad R, nastaje <strong>deficit VTB</strong>.</li>' +
        '</ul>' +
        '<h4>Pokazatelji uvoza</h4>' +
        '<ul>' +
        '<li><strong>Prosječna sklonost uvozu</strong> U/Y — uvoz po jedinici domaćeg proizvoda; pozitivno je da je što manja.</li>' +
        '<li><strong>Granična sklonost uvozu</strong> m — uvoz uvjetovan jediničnim rastom Y (0 do 1); pozitivno je da je što manja.</li>' +
        '<li><strong>Elastičnost uvoza prema Y</strong> = granična / prosječna sklonost — % rasta uvoza pri rastu Y 1 %. Ako je U0 > 0, granična je manja od prosječne pa je elastičnost manja od 1. Pozitivno je da je što manja.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Ilustracija (vlastiti preračun):</strong> U = 100 + 0,1Y, Y = 1 000 → U = 200; prosječna sklonost \\( 200/1\\,000 = 0{,}2 \\), granična 0,1, elastičnost \\( 0{,}1 / 0{,}2 = 0{,}5 \\) → rast Y od 1 % povećava uvoz za 0,5 %.</div>' +

        '<h4>Model s uvozom i multiplikator vanjske trgovine</h4>' +
        '<div class="formula-box">\\[ Y + U = C + I + G + E \\;\\Leftrightarrow\\; Y = C + I + G + E - U \\;\\Leftrightarrow\\; Y - (C + I + G) = E - U \\]</div>' +
        '<p>Eventualna razlika domaće proizvodnje i domaćih komponenti finalne potrošnje pokriva se saldom trgovine s inozemstvom; ako je domaća proizvodnja veća od domaće potrošnje, VTB je pozitivna (E > U).</p>' +
        '<ul>' +
        '<li><strong>Autonomni izvoz i uvoz</strong>: vanjska trgovina multiplikativno mijenja Y za \\( \\frac{E - U}{1 - \\beta(1-t)} \\).</li>' +
        '<li><strong>Uvoz kao funkcija Y</strong> (C = α + β(1 − t)Y, U = U0 + mY; I, G, E egzogene; Y, C, U endogene): multiplikator bilo koje komponente autonomne potrošnje (I, G, E) je</li>' +
        '</ul>' +
        '<div class="formula-box">\\[ \\frac{1}{1 - \\beta(1-t) + m} \\]</div>' +
        '<p>Budući da je m između 0 i 1, ovaj je multiplikator <strong>najmanji</strong> od svih modela. <strong>Uvoz smanjuje multiplikator</strong> i amplitude cikličnog kretanja domaćeg proizvoda. Što je m manji, multiplikator je veći — što je pozitivnije.</p>' +
        '<div class="example-box"><strong>Zadatak 1 (predavanje):</strong> C = 0,8Yd + 120, T = 0,1Y, U = 0,12Y, I = G = E = 100. <strong>A) Utjecaj uvoza na multiplikator:</strong><br>' +
        '• bez uvoza: \\( \\frac{1}{1 - 0{,}8(1 - 0{,}1)} = \\frac{1}{0{,}28} = 3{,}57 \\) — rast I za 1 → BDP +3,57<br>' +
        '• s uvozom: \\( \\frac{1}{1 - 0{,}72 + 0{,}12} = \\frac{1}{0{,}40} = 2{,}5 \\) — rast I za 1 → BDP +2,5<br>' +
        'Uvođenjem uvoza multiplikativni učinci investicija su se smanjili.<br>' +
        '<strong>Dodatno (vlastiti preračun):</strong> \\( Y = 120 + 0{,}72Y + 100 + 100 + 100 - 0{,}12Y \\Rightarrow 0{,}4Y = 420 \\Rightarrow Y = 1\\,050 \\); U = 126, VTB = 100 − 126 = −26 (deficit).</div>' +
        '<div class="example-box"><strong>Aktivnost 2 — vanjskotrgovinski saldo (Priprema za 2. kolokvij):</strong> U0 = 100, m = 0,1, E = 500, Y = 1 000.<br>' +
        '• \\( U = 100 + 0{,}1 \\cdot 1\\,000 = 200 \\); \\( E - U = 500 - 200 = 300 \\) → <strong>VT suficit</strong>: zemlja više izvozi nego uvozi; pozitivna VT bilanca utječe na brži rast BDP-a.<br>' +
        '<strong>Varijanta iz „Pripreme za esej i aktivnost 2” (f):</strong> isti podaci, ali uz Y = 1 602,63 iz zadatka 1: \\( U = 260{,}26 \\), \\( E - U = 239{,}74 \\) → suficit.<br>' +
        '<strong>(g) Recesijski jaz 500 u otvorenoj ekonomiji</strong> (β = 0,9, t = 0,1, m = 0,1): multiplikator \\( \\frac{1}{1 - 0{,}81 + 0{,}1} = \\frac{1}{0{,}29} = 3{,}45 \\) → \\( \\Delta I = 500 / 3{,}448 = 145 \\). Investicije treba povećati za 145 (u zatvorenom modelu dovoljno bi bilo 95, jer je multiplikator 5,26 — uvoz „curi” dio učinka).</div>' +
        '<h4>Štednja i investicije u otvorenoj privredi</h4>' +
        '<div class="formula-box">\\[ S - I = (G + TR - T) + NX \\]</div>' +
        '<p>G + TR − T je proračunski saldo države: <strong>pozitivan kad je deficit</strong>, negativan kad je suficit. Višak domaće štednje nad investicijama financira proračunski deficit i/ili se plasira u inozemstvo kroz neto izvoz.</p>' +
        '<h4>Tečaj (dopuna iz Blancharda)</h4>' +
        '<ul>' +
        '<li><strong>Aprecijacija / deprecijacija</strong> — tržišni rast / pad vrijednosti valute (fleksibilni režim); <strong>revalvacija / devalvacija</strong> — odluka monetarne vlasti (fiksni režim).</li>' +
        '<li>Realna aprecijacija čini domaća dobra relativno skupljima → izvoz pada, uvoz raste → NX pada; realna deprecijacija obratno (uz Marshall-Lernerov uvjet: zbroj cjenovnih elastičnosti izvoza i uvoza veći od 1).</li>' +
        '<li>Fiskalna ekspanzija u otvorenoj privredi povećava Y, a time i uvoz → NX pada (dio učinka „curi” u inozemstvo).</li>' +
        '</ul>'
    }
  },
  "m2BalanceOfPayments": {
    "name": "Platna bilanca, BP krivulja i vanjska ravnoteža",
    "icon": "fa-money-bill-transfer",
    "color": "#1d4ed8",
    "flashcards": [
      {
        "question": "Što je BILANCA PLAĆANJA (platna bilanca)?",
        "answer": "Sumarni (agregirani) iskaz svih monetarnih transakcija rezidenata jedne zemlje s inozemstvom tijekom jedne godine.",
        "explanation": "RH od 2014. po priručniku MMF-a BPM6."
      },
      {
        "question": "Tri bilance TEKUĆEG računa (od 2014.)?",
        "answer": "Bilanca robne razmjene, bilanca usluga i bilanca primarnih i sekundarnih dohodaka.",
        "explanation": "Tekući račun = roba + usluge + primarni + sekundarni dohodak."
      },
      {
        "question": "PRIMARNI dohodak?",
        "answer": "Dohodak od rada i ulaganja: naknade zaposlenima, dohodak od izravnih, portfeljnih i ostalih ulaganja (dividende, kamate).",
        "explanation": "Primici i izdaci."
      },
      {
        "question": "SEKUNDARNI dohodak?",
        "answer": "Transakcije bez obveze protučinidbe: transferi, porezi, mirovine, novčane pomoći, darovi.",
        "explanation": "Npr. doznake iseljenika."
      },
      {
        "question": "FINANCIJSKI račun — sastav?",
        "answer": "Izravna ulaganja, portfeljna ulaganja, ostala ulaganja i financijski derivati (imovina/obveze).",
        "explanation": "Imovina = ulaganja rezidenata u inozemstvo; obveze = ulaganja stranaca u zemlju."
      },
      {
        "question": "Identitet platne bilance?",
        "answer": "Saldo tekućeg računa + saldo financijskog računa + promjena rezervi = 0.",
        "explanation": "Kapitalnim transakcijama zemlja „bilancira” tekući saldo."
      },
      {
        "question": "Bilanca PUTOVANJA (turistička bilanca)?",
        "answer": "Prihodi od stranih turista (izvoz, priljev) minus rashodi domaćih turista u inozemstvu (uvoz, odljev).",
        "explanation": "Suficit → turistička RECEPTIVNA zemlja; deficit → EMITIVNA."
      },
      {
        "question": "Bilanca USLUGA?",
        "answer": "Zbroj svih podbilanci usluga: prometa (prijevoza), putovanja (turizma) i ostalih usluga.",
        "explanation": "Česta zamka: putovanja su DIO usluga."
      },
      {
        "question": "VTB u deficitu — kako se uravnotežuje platna bilanca?",
        "answer": "Uvozom kapitala: uvoz kapitala mora biti veći od izvoza kapitala za iznos deficita VTB.",
        "explanation": "Obrnuto, uz VTB suficit 200 izvoz kapitala mora biti za 200 veći od uvoza."
      },
      {
        "question": "Neto izvoz kapitala K?",
        "answer": "\\( K = F - D = f(r) \\), \\( dK/dr < 0 \\) — opadajuća funkcija domaćeg kamatnjaka.",
        "explanation": "Kratkoročni kapital prati razlike u kamatnjacima."
      },
      {
        "question": "Povećanje kamatnjaka u zemlji — lanac učinaka?",
        "answer": "Uvoz kapitala ↑ → potražnja za domaćom valutom ↑ → aprecijacija → izvoz ↓, uvoz ↑ → VTB se POGORŠAVA.",
        "explanation": "Smanjenje kamatnjaka indirektno poboljšava VTB."
      },
      {
        "question": "BP krivulja?",
        "answer": "Kombinacije r i Y uz koje je platna bilanca u ravnoteži (BP = 0): saldo VTB odgovara neto izvozu kapitala.",
        "explanation": "Ispod BP = deficit; iznad = suficit."
      },
      {
        "question": "Nagib BP krivulje?",
        "answer": "Veća granična sklonost uvozu → okomitija. Veća osjetljivost neto izvoza kapitala na r → vodoravnija.",
        "explanation": "Imobilnost kapitala: okomita; savršena mobilnost: vodoravna na svjetskoj kamati."
      },
      {
        "question": "Što pomiče BP krivulju ULIJEVO?",
        "answer": "Rast autonomnog uvoza, aprecijacija/revalvacija domaće valute, rast domaćih cijena.",
        "explanation": "Udesno: pad domaćih cijena, devalvacija."
      },
      {
        "question": "Koja je politika efikasnija za VANJSKU ravnotežu?",
        "answer": "Monetarna — viši kamatnjak smanjuje uvoz (efekt trgovine) i privlači kapital (efekt kapitala); oba djeluju u istom smjeru.",
        "explanation": "Kod fiskalne se efekti trgovine i kapitala poništavaju."
      }
    ],
    "quiz": [
      {
        "question": "Uvoz robe 200, izvoz robe 150, izvoz usluga 100, uvoz usluga 150 (dohodak nije zadan). Točno je:",
        "options": ["Robni suficit 50, suficit usluga 50, tekući +100", "Robni deficit 50, deficit usluga 50, tekući −100", "Robni deficit 50, suficit usluga 50, tekući 0", "Robni suficit 50, deficit usluga 50, tekući 0"],
        "correct": 1
      },
      {
        "question": "Prihod od turizma 70, potrošnja domaćih turista u inozemstvu 25. Bilanca putovanja je:",
        "options": ["U suficitu od 45", "U deficitu od 45", "U suficitu od 95", "U ravnoteži"],
        "correct": 0
      },
      {
        "question": "Izvoz robe 200, uvoz robe 150, putovanja 50 / 30, promet 70 / 30, ostale usluge −60. Bilanca usluga je:",
        "options": ["U suficitu od 20", "U deficitu od 20", "U suficitu od 60", "U ravnoteži (0)"],
        "correct": 3
      },
      {
        "question": "Izvoz robe 200, uvoz robe 150, putovanja 50 / 30, promet 70 / 30, ostale usluge −60. Tekući račun (bez dohotka) je:",
        "options": ["U deficitu od 50", "U suficitu od 110", "U suficitu od 50", "U ravnoteži"],
        "correct": 2
      },
      {
        "question": "Robni izvoz 250, robni uvoz 320, prijevoz 120 / 80, strani turisti potrošili 200, domaći u inozemstvu 100, ostale usluge suficit 50 (mlrd USD). Bilanca tekućih transakcija je:",
        "options": ["Deficit 70", "Suficit 120", "Suficit 190", "Deficit 120"],
        "correct": 1
      },
      {
        "question": "Robni izvoz 250, robni uvoz 320 mlrd USD. Pokrivenost robnog uvoza izvozom je:",
        "options": ["78,1 %", "128 %", "21,9 %", "70 %"],
        "correct": 0
      },
      {
        "question": "Robni izvoz 250 i uvoz 320; prijevoz 120 / 80; putovanja 200 / 100; ostale usluge +50. Bilanca usluga je:",
        "options": ["Suficit 140", "Suficit 100", "Deficit 70", "Suficit 190"],
        "correct": 3
      },
      {
        "question": "Povećanje kamatnjaka u zemlji izaziva:",
        "options": ["Poboljšanje VT bilance — ekspanzivna MP", "Poboljšanje VT bilance — restriktivna MP", "Pogoršanje VT bilance — restriktivna MP", "Pogoršanje VT bilance — ekspanzivna MP"],
        "correct": 2
      },
      {
        "question": "Saldo VTB je suficitaran i iznosi 200. Da bi platna bilanca bila u ravnoteži:",
        "options": ["Uvoz kapitala mora biti za 200 veći od izvoza kapitala", "Izvoz kapitala mora biti za 200 veći od uvoza kapitala", "Tokovi kapitala moraju biti jednaki nuli", "Izvoz kapitala mora biti za 400 veći od uvoza"],
        "correct": 1
      },
      {
        "question": "Turistička bilanca u suficitu znači da je zemlja:",
        "options": ["Turistički receptivna", "Turistički emitivna", "U deficitu tekućeg računa", "Neto uvoznik usluga"],
        "correct": 0
      },
      {
        "question": "Točka ispod BP krivulje predstavlja:",
        "options": ["Suficit platne bilance", "Ravnotežu platne bilance", "Unutarnju ravnotežu", "Deficit platne bilance"],
        "correct": 3
      },
      {
        "question": "Uz savršenu mobilnost kapitala BP krivulja je:",
        "options": ["Okomita (savršeno neelastična)", "Rastuća i vrlo strma", "Vodoravna na svjetskoj kamati", "Opadajuća kao IS krivulja"],
        "correct": 2
      },
      {
        "question": "BP krivulja se pomiče ULIJEVO zbog:",
        "options": ["Devalvacije domaće valute", "Rasta autonomnog uvoza", "Pada domaćih cijena", "Povećanja izvoza robe"],
        "correct": 1
      },
      {
        "question": "U otvorenoj privredi IS krivulja je u odnosu na zatvorenu:",
        "options": ["Elastičnija (vodoravnija)", "Neelastičnija (okomitija)", "Jednaka", "Rastuća"],
        "correct": 0
      },
      {
        "question": "Monetarna politika je efikasnija u postizanju vanjske ravnoteže jer:",
        "options": ["Ne utječe na kamatnjak ni na tokove kapitala", "Povećava uvoz i time smanjuje deficit", "Efekt trgovine i efekt kapitala se poništavaju", "Efekt trgovine i efekt kapitala idu u istom smjeru"],
        "correct": 3
      },
      {
        "question": "Deficit platne bilance (bez intervencije) utječe na:",
        "options": ["Rast ponude novca, LM udesno i pad kamatnjaka", "Pomak IS udesno i rast domaćeg proizvoda", "Pad ponude novca, LM ulijevo i rast kamatnjaka", "Pad kamatnjaka i priljev stranog kapitala"],
        "correct": 2
      },
      {
        "question": "Primarni dohodak u platnoj bilanci obuhvaća:",
        "options": ["Mirovine, darove i novčane pomoći", "Naknade zaposlenima i dohodak od ulaganja", "Izvoz i uvoz usluga prijevoza", "Izravna i portfeljna ulaganja"],
        "correct": 1
      },
      {
        "question": "Platna bilanca RH 2024. (mil. EUR): roba −18 116,4, usluge +15 005,5. Točno je:",
        "options": ["Suficit usluga pokriva oko 83 % robnog deficita", "Usluge su u deficitu od oko 15 mlrd EUR", "Roba je u suficitu od oko 18 mlrd EUR", "Suficit usluga je veći od robnog deficita"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Platna bilanca RH od 2014. sastavlja se po 6. izdanju MMF-ova priručnika, oznake BPM_______.",
        "answer": "6",
        "hint": "Broj."
      },
      {
        "sentence": "Bilanca putovanja u suficitu označava turistički _______ zemlju, a u deficitu _______ zemlju.",
        "answer": "receptivnu",
        "answers": ["receptivnu", "emitivnu"],
        "hint": "Dvije praznine."
      },
      {
        "sentence": "Neto izvoz kapitala je _______ funkcija domaćeg kamatnjaka.",
        "answer": "opadajuća",
        "hint": "Viši r → više uvoza kapitala."
      },
      {
        "sentence": "Mirovine, darovi i novčane pomoći iz inozemstva ulaze u _______ dohodak.",
        "answer": "sekundarni",
        "hint": "Bez protučinidbe."
      },
      {
        "sentence": "Uz perfektnu imobilnost kapitala BP krivulja je _______ (upiši „okomita” ili „vodoravna”).",
        "answer": "okomita",
        "hint": "Savršeno neelastična."
      },
      {
        "sentence": "Robni izvoz 150, robni uvoz 200 → robni _______ od 50 jedinica.",
        "answer": "deficit",
        "hint": "E < U."
      }
    ],
    "learn": {
      "title": "Platna bilanca, BP krivulja i unutarnja/vanjska ravnoteža",
      "content":
        '<h3>Bilanca plaćanja — što treba naučiti</h3>' +
        '<p><strong>Bilanca plaćanja</strong> je sumarni iskaz svih transakcija privrednih subjekata neke zemlje s inozemstvom tijekom jedne godine — agregirani popis svih monetarnih transakcija rezidenata s inozemstvom. RH ju je 1993.–2013. sastavljala po 5. izdanju MMF-ova priručnika (BPM5), a od 2014. po <strong>BPM6</strong> (serije 2000.–2013. usklađene).</p>' +
        '<table>' +
        '<tr><th>TEKUĆI RAČUN</th><th>FINANCIJSKI RAČUN</th></tr>' +
        '<tr><td>1. Transakcije roba (izvoz/uvoz)</td><td>1. Izravna ulaganja (imovina/obveze)</td></tr>' +
        '<tr><td>2. Transakcije usluga (izvoz/uvoz)</td><td>2. Portfeljna ulaganja</td></tr>' +
        '<tr><td>3. Primarni dohodak (primici/izdaci)</td><td>3. Ostala ulaganja</td></tr>' +
        '<tr><td>4. Sekundarni dohodak (primici/izdaci)</td><td>4. Financijski derivati</td></tr>' +
        '<tr><td colspan="2"><strong>Saldo TR + saldo FR + promjena rezervi = 0</strong></td></tr>' +
        '</table>' +
        '<ul>' +
        '<li><strong>Tekući račun</strong> od 2014. u tri bilance: robne razmjene, usluga, primarnih i sekundarnih dohodaka. Izvoz (imovina, +) i uvoz (obveze, −).</li>' +
        '<li><strong>Primarni dohodak</strong> — dohodak od rada i ulaganja: naknade zaposlenima, dohodak od izravnih ulaganja (dividende, kamate na kredite između rezidenata i nerezidenata), portfeljnih i ostalih ulaganja, međunarodnih pričuva.</li>' +
        '<li><strong>Sekundarni dohodak</strong> — transakcije bez obveze protučinidbe: transferi opće države i ostalih sektora, porezi i trošarine, mirovine, novčane pomoći, darovi.</li>' +
        '<li><strong>Financijski (kapitalni) račun</strong>: izravna, portfeljna i ostala ulaganja, derivati. <strong>Imovina</strong> = ulaganje rezidenata u inozemstvo; <strong>obveze</strong> = ulaganje stranaca u domaće gospodarstvo. Ako je financijski račun u suficitu, imovina je manja od obveza.</li>' +
        '<li>Kapitalnim (financijskim) transakcijama svaka zemlja <strong>bilancira saldo tekuće bilance</strong>.</li>' +
        '</ul>' +
        '<h4>Pojmovi koje treba znati komentirati</h4>' +
        '<ul>' +
        '<li><strong>Robna bilanca</strong> (bilanca robne razmjene, vanjskotrgovinska bilanca, „goods”) — prihodi (devizni priljev, izvoz), rashodi (devizni odljev, uvoz), saldo (suficit/deficit).</li>' +
        '<li><strong>Bilanca usluga</strong> („services”) — isto; <strong>suma svih podbilanci: prometa, putovanja i ostalih usluga</strong>.</li>' +
        '<li><strong>Bilanca putovanja</strong> / turistička bilanca („travel”) — prihodi od inozemnog turizma (priljev, izvoz) minus rashodi domaćih turista u inozemstvu (odljev, uvoz). <strong>Razlika je uvijek prihodi − rashodi.</strong> Pozitivna → turistički <strong>receptivna</strong> zemlja; negativna → <strong>emitivna</strong>.</li>' +
        '<li><strong>Tekuća bilanca</strong> (bilanca tekućih transakcija, „current account”) — <strong>suma bilance roba, usluga i dohotka</strong>; ako dohodak nije zadan, suma roba i usluga.</li>' +
        '<li><strong>Suficit platne bilance:</strong> izvoz + primici > uvoz + izdaci; <strong>deficit:</strong> izvoz + primici &lt; uvoz + izdaci.</li>' +
        '</ul>' +

        '<h4>Riješeni aplikativni primjeri (predavanje)</h4>' +
        '<div class="example-box"><strong>Primjer 1:</strong> uvoz robe 200, izvoz robe 150, izvoz usluga 100, uvoz usluga 150, prihod od turizma 70, potrošnja domaćih turista u inozemstvu 25.<br>' +
        '• robna bilanca: 150 − 200 = <strong>−50 (deficit)</strong><br>' +
        '• bilanca usluga: 100 − 150 = <strong>−50 (deficit)</strong><br>' +
        '• bilanca putovanja: 70 − 25 = <strong>+45 (suficit)</strong><br>' +
        '• tekuća bilanca (dohodak nije zadan) = roba + usluge = <strong>−100 (deficit)</strong> → eksterna neravnoteža.<br>' +
        '<em>Pretpostavka ključa:</em> iznosi usluga 100/150 već uključuju putovanja (putovanja su podbilanca usluga), pa se +45 ne pribraja još jednom.</div>' +
        '<div class="example-box"><strong>Primjer 2:</strong> izvoz robe 200, uvoz 150; turizam 50 / 30; promet 70 / 30; ostale usluge −60.<br>' +
        '• roba: +50 (suficit) · putovanja: +20 (suficit) · promet: +40 (suficit)<br>' +
        '• usluge = 20 + 40 − 60 = <strong>0 → u ravnoteži</strong><br>' +
        '• tekuća bilanca = 50 + 0 = <strong>+50 (suficit)</strong> — tekući račun nije uravnotežen (suficit se mora „bilancirati” izvozom kapitala) → eksterna neravnoteža.</div>' +
        '<div class="example-box"><strong>Priprema za 2. kolokvij, zadatak 5 (mlrd USD):</strong> robni izvoz 250, robni uvoz 320; prijevoz 120 / 80; domaći turisti u inozemstvu 100, strani u zemlji 200; ostale usluge suficit 50.<br>' +
        '• robna bilanca: 250 − 320 = <strong>−70</strong><br>' +
        '• bilanca putovanja: 200 − 100 = <strong>+100</strong> (receptivna zemlja)<br>' +
        '• bilanca usluga: prijevoz +40 + putovanja +100 + ostale +50 = <strong>+190</strong><br>' +
        '• tekuća bilanca: −70 + 190 = <strong>+120 (suficit)</strong><br>' +
        '• pokrivenost robnog uvoza izvozom: \\( 250 / 320 \\cdot 100 = 78{,}1\\% \\); izvoz/uvoz usluga (prijevoz + putovanja, bruto ostalih nije zadan): \\( 320 / 180 \\cdot 100 = 177{,}8\\% \\).<br>' +
        '<strong>Komentar:</strong> zemlja uvozi više robe nego što izvozi, ali snažan suficit usluga — prvenstveno turizma — više nego pokriva robni deficit; tipično za turističku zemlju poput Hrvatske.</div>' +
        '<div class="example-box"><strong>Platna bilanca RH (mil. EUR, slajd predavanja):</strong><br>' +
        '<table><tr><th></th><th>2019.</th><th>2020.</th><th>2022.</th><th>2024.</th></tr>' +
        '<tr><td>Tekuće transakcije</td><td>+1 348,4</td><td>−674,2</td><td>−2 345,2</td><td>−1 058,9</td></tr>' +
        '<tr><td>Roba</td><td>−10 493,9</td><td>−8 849,8</td><td>−18 359,0</td><td>−18 116,4</td></tr>' +
        '<tr><td>Usluge</td><td>+10 288,6</td><td>+5 305,9</td><td>+14 070,9</td><td>+15 005,5</td></tr>' +
        '<tr><td>Primarni dohodak</td><td>−177,7</td><td>+812,3</td><td>−268,6</td><td>+332,4</td></tr>' +
        '<tr><td>Sekundarni dohodak</td><td>+1 731,4</td><td>+2 057,4</td><td>+2 211,4</td><td>+1 719,7</td></tr></table>' +
        'Robni deficit je strukturan i velik; suficit usluga ga pokriva velikim dijelom (2024.: \\( 15\\,005{,}5 / 18\\,116{,}4 = 82{,}8\\% \\)). Pokrivenost robnog uvoza izvozom 2024.: \\( 20\\,248{,}5 / 38\\,364{,}9 = 52{,}8\\% \\). U pandemijskoj 2020. prihodi od usluga pali su za oko 42 % (15 375 → 8 928) i tekući račun je prešao u deficit.</div>' +

        '<h4>Ravnoteža platne bilance i kretanje kapitala</h4>' +
        '<ul>' +
        '<li>Ako je <strong>VTB u deficitu</strong>, uvoz kapitala mora pokriti deficit VTB i izvoz kapitala. Ako je <strong>VTB u suficitu</strong>, izvoz kapitala mora biti veći od uvoza kapitala.</li>' +
        '<li>Kretanje kapitala uvjetovano je razlikama u stopi dobiti u zemlji i inozemstvu; kratkoročni kapital prvenstveno razlikama u kamatnjacima. <strong>Neto izvoz kapitala</strong> \\( K = F - D = f(r) \\), \\( \\frac{dK}{dr} &lt; 0 \\).</li>' +
        '<li>\\( BP = VTB(Y) - K(r) \\) ili \\( BP = (E - U) - (K_i - K_u) \\), odnosno \\( BP = E(p_d/p_i, R) - U(Y, p_d/p_i, R) - K(r) \\): izvoz ovisi o relativnim cijenama i tečaju R, uvoz o Y, cijenama i tečaju.</li>' +
        '<li>VTB je <strong>opadajuća funkcija Y</strong> (veći Y → veći uvoz); neto izvoz kapitala je <strong>opadajuća funkcija r</strong>.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Aplikativni primjer:</strong> VTB suficit 200 → za ravnotežu BP neto izvoz kapitala (K = izvoz − uvoz kapitala) mora biti <strong>+200</strong> (izvoz kapitala veći od uvoza za 200). VTB deficit 200 → K = <strong>−200</strong> (uvoz kapitala veći za 200).</div>' +
        '<div class="warning-box"><strong>Greška u izvoru:</strong> slajd „Aplikativni primjer” predznake piše obrnuto („neto izvoz kapitala mora biti −200” uz suficit), iako u istoj rečenici ispravno kaže „u korist izvoza kapitala”. Prema definiciji K = izvoz − uvoz kapitala i uvjetu VTB = K, uz suficit K = +200.</div>' +
        '<p><strong>Povećanje kamatnjaka u zemlji</strong>: povećava uvoz i smanjuje izvoz kapitala → raste potražnja za domaćom valutom → tečaj domaće valute raste (strane pada) → robni izvoz pada, uvoz raste → <strong>VTB se pogoršava</strong>. Zaključak: rast r indirektno pogoršava VTB; pad r indirektno je poboljšava.</p>' +

        '<h4>BP krivulja</h4>' +
        '<ul>' +
        '<li>Uvjet ravnoteže na BP: <strong>saldo VTB = neto izvoz kapitala</strong> (izvodi se iz četiri grafikona: K(r), VTB = K, VTB(Y), BP).</li>' +
        '<li>Svaka točka na BP = kombinacija r i Y uz BP = 0. <strong>Ispod BP</strong> → deficit; <strong>iznad</strong> → suficit.</li>' +
        '<li><strong>Nagib:</strong> veća granična sklonost uvozu (uz danu sklonost izvozu kapitala) → BP <strong>okomitija</strong>; veća osjetljivost neto izvoza kapitala na r → BP <strong>vodoravnija</strong>. Perfektna imobilnost kapitala → BP okomita; savršena mobilnost → vodoravna na razini svjetske kamatne stope.</li>' +
        '<li><strong>BP ulijevo:</strong> rast autonomnog uvoza; aprecijacija ili revalvacija domaće valute; rast domaćih cijena (veći deficit — za isti Y treba viši r da se privuče kapital). <strong>BP udesno:</strong> pad domaćih cijena; devalvacija (veličina pomaka ovisi o elastičnosti potražnje izvoza i uvoza).</li>' +
        '<li>U otvorenoj privredi <strong>IS je elastičnija (vodoravnija)</strong> nego u zatvorenoj: rast r → aprecijacija → manji izvoz, veći uvoz → ista promjena r uzrokuje veću promjenu Y.</li>' +
        '</ul>' +

        '<h4>Međuzavisnost unutarnje i vanjske ravnoteže (IS-LM-BP)</h4>' +
        '<ul>' +
        '<li><strong>Točka A</strong> (IS = LM) je unutarnja ravnoteža (r0, Y0), ali u zoni <strong>deficita</strong> BP. Za vanjsku ravnotežu treba povećati kamatnjak r0 → r1 i smanjiti neto izvoz kapitala.</li>' +
        '<li><strong>Automatizam:</strong> deficit smanjuje međunarodne rezerve → pada novčana ponuda → LM ulijevo (LM1), kamatnjak raste → investicije i Y padaju → uvoz pada (manji deficit VTB), a viši r poboljšava kapitalne transakcije → sustav sam dolazi u točku C (istodobna ravnoteža).</li>' +
        '</ul>' +
        '<h4>Postizanje ravnoteže monetarnom i fiskalnom politikom</h4>' +
        '<p>Na grafu (r i G) krivulje UR (unutarnja ravnoteža) i VR (vanjska ravnoteža) dijele prostor na četiri polja: 1 recesija–deficit, 2 recesija–suficit, 3 inflacija–suficit, 4 inflacija–deficit. Obje ravnoteže ostvaruju se samo u točki <strong>E</strong>.</p>' +
        '<ul>' +
        '<li>Iz točke A (unutarnja ravnoteža, deficit BP) <strong>restriktivnom monetarnom politikom</strong> (rast r) dolazi se u A1 — vanjska ravnoteža, ali uz domaću inflaciju (tako u izvoru); zatim ekspanzivna fiskalna (veći proračunski deficit) do A2 na UR, pa ponovno manji rast r… u nekoliko koraka do stabilne ravnoteže E.</li>' +
        '<li>Iz A <strong>restriktivnom fiskalnom politikom</strong> dolazi se u B (zona recesije); za unutarnju ravnotežu (B1) treba sniziti kamatnjak — ali u B1 deficit BP je <strong>veći</strong> nego u A.</li>' +
        '</ul>' +
        '<div class="tip-box"><strong>Zašto je monetarna politika efikasnija za vanjsku ravnotežu:</strong> viši kamatnjak smanjuje investicije → preko multiplikatora Y → preko granične sklonosti uvozu smanjuje <strong>uvoz</strong> (efekt trgovine) <em>i</em> privlači <strong>kapital</strong> (efekt kretanja kapitala) — oba smanjuju deficit. Kod <strong>restriktivne fiskalne politike</strong> pad Y smanjuje uvoz (efekt trgovine smanjuje deficit), ali pad transakcijske potražnje za novcem snižava kamatnjak → odljev kapitala (efekt kapitala povećava deficit) — efekti ne djeluju u istom smjeru, pa je fiskalna politika manje efikasna.</div>' +
        '<div class="warning-box"><strong>Napomena o izvoru:</strong> slajd o restriktivnoj fiskalnoj politici piše „tj. budžetskim deficitom” — restriktivna fiskalna politika znači smanjenje deficita (ili proračunski suficit).</div>'
    }
  },
  "m2LaborMarket": {
    "name": "Tržište rada (Blanchard, pogl. 6)",
    "icon": "fa-people-group",
    "color": "#f97316",
    "flashcards": [
      {
        "question": "Kratki rok vs SREDNJI rok?",
        "answer": "Kratki rok: cijene se ne mijenjaju, proizvodnju određuju fiskalna i monetarna politika. Srednji rok: nadnice i cijene se prilagođavaju, Y teži prirodnoj razini.",
        "explanation": "Ključ srednjeg roka je tržište rada."
      },
      {
        "question": "Struktura stanovništva na tržištu rada?",
        "answer": "Radno sposobno = radna snaga + neaktivni; radna snaga = zaposleni + nezaposleni.",
        "explanation": "Ukupno stanovništvo = radno sposobno + nesposobno za rad."
      },
      {
        "question": "STOPA NEZAPOSLENOSTI?",
        "answer": "\\( u = \\frac{U}{L} \\) — broj nezaposlenih / radna snaga.",
        "explanation": "SAD 2018: 6,3 / 162 = 3,9 %; RH 2023: 6,9 %."
      },
      {
        "question": "STOPA ZAPOSLENOSTI?",
        "answer": "Broj zaposlenih / radno sposobno stanovništvo.",
        "explanation": "SAD: 155,7 / 257,7 = 60,4 %."
      },
      {
        "question": "STOPA PARTICIPACIJE (ekonomske aktivnosti)?",
        "answer": "Radna snaga / radno sposobno stanovništvo — udio radno sposobnih koji sudjeluju na tržištu rada.",
        "explanation": "SAD: 62,9 %; RH: 52 %."
      },
      {
        "question": "Prosječno trajanje nezaposlenosti?",
        "answer": "Recipročna vrijednost udjela nezaposlenih koji mjesečno izlaze iz nezaposlenosti: \\( 1 / \\text{stopa izlaska} \\).",
        "explanation": "3,8 / 8,9 = 42,7 % → 1 / 0,427 = 2,34 mjeseca."
      },
      {
        "question": "UVJETNA NADNICA (reservation wage)?",
        "answer": "Nadnica pri kojoj je radniku svejedno je li zaposlen ili nezaposlen.",
        "explanation": "Većina radnika plaćena je IZNAD uvjetne nadnice."
      },
      {
        "question": "O čemu ovisi nominalna nadnica W?",
        "answer": "\\( W = P^e F(u, z) \\) — o očekivanoj razini cijena, stopi nezaposlenosti (negativno) i varijabli z (pozitivno).",
        "explanation": "z = naknade za nezaposlene, minimalna plaća, zaštita zaposlenja…"
      },
      {
        "question": "Relacija ODREĐIVANJA NADNICA (WS)?",
        "answer": "\\( W/P = F(u, z) \\) — što je stopa nezaposlenosti viša, realna nadnica je niža; WS je opadajuća krivulja.",
        "explanation": "Os y: W/P; os x: u."
      },
      {
        "question": "Relacija ODREĐIVANJA CIJENA (PS)?",
        "answer": "\\( P = (1+\\mu)W \\Rightarrow W/P = \\frac{1}{1+\\mu} \\) — ne ovisi o u; vodoravni pravac.",
        "explanation": "μ = marža (višak cijene iznad troška)."
      },
      {
        "question": "PRIRODNA stopa nezaposlenosti?",
        "answer": "Ravnotežna stopa un u kojoj je realna nadnica iz WS jednaka onoj iz PS (sjecište WS i PS).",
        "explanation": "\\( F(u_n, z) = \\frac{1}{1+\\mu} \\)."
      },
      {
        "question": "Povećanje z (npr. naknada za nezaposlene) — učinak?",
        "answer": "WS se pomiče gore/udesno → PRIRODNA stopa nezaposlenosti raste.",
        "explanation": "Potrebna je viša nezaposlenost da se realna nadnica vrati na razinu koju poduzeća plaćaju."
      },
      {
        "question": "Povećanje marže μ (veća tržišna moć) — učinak?",
        "answer": "PS se pomiče dolje → realna nadnica pada, prirodna stopa nezaposlenosti raste.",
        "explanation": "Npr. blaže antimonopolsko zakonodavstvo."
      },
      {
        "question": "Prirodna razina zaposlenosti i proizvodnje?",
        "answer": "\\( N_n = L(1 - u_n) \\); uz jednog radnika po jedinici proizvoda \\( Y_n = N_n = L(1 - u_n) \\).",
        "explanation": "L = 150 mil., un = 5 % → Nn = 142,5 mil."
      }
    ],
    "quiz": [
      {
        "question": "Nezaposleni 6,3 mil., civilna radna snaga 162 mil. Stopa nezaposlenosti je:",
        "options": ["2,4 %", "6,3 %", "4,0 %", "3,9 %"],
        "correct": 3
      },
      {
        "question": "Radna snaga 162 mil., radno sposobno (neinstitucionalizirano) stanovništvo 257,7 mil. Stopa participacije je:",
        "options": ["60,4 %", "37,1 %", "62,9 %", "49,5 %"],
        "correct": 2
      },
      {
        "question": "Zaposleni 155,7 mil., radno sposobno stanovništvo 257,7 mil. Stopa zaposlenosti je:",
        "options": ["62,9 %", "60,4 %", "96,1 %", "39,6 %"],
        "correct": 1
      },
      {
        "question": "Stopa nezaposlenosti računa se kao broj nezaposlenih podijeljen s:",
        "options": ["Radnom snagom", "Radno sposobnim stanovništvom", "Ukupnim stanovništvom", "Brojem zaposlenih"],
        "correct": 0
      },
      {
        "question": "Mjesečno iz nezaposlenosti izlazi 2,1 mil. (posao) + 1,9 mil. (napuste radnu snagu), nezaposlenih je 8,4 mil. Prosječno trajanje nezaposlenosti je:",
        "options": ["4 mjeseca", "0,48 mjeseci", "4,2 mjeseca", "2,1 mjeseca"],
        "correct": 3
      },
      {
        "question": "Nezaposlenih 8,4 mil.; mjesečno 2,1 mil. prelazi u zaposlene. Udio nezaposlenih koji mjesečno nađu posao je:",
        "options": ["47,6 %", "8,4 %", "25 %", "4 %"],
        "correct": 2
      },
      {
        "question": "Mjesečni ulasci i izlasci iz skupine zaposlenih: 1,8 + 2,1 + 3,3 + 3,6 mil.; zaposlenih 132,4 mil. Udio je:",
        "options": ["7,7 %", "8,2 %", "5,4 %", "10,8 %"],
        "correct": 1
      },
      {
        "question": "Marža poduzeća μ = 5 %, funkcija nadnica W = P(1 − u). Realna nadnica prema PS i prirodna stopa nezaposlenosti su:",
        "options": ["0,952 i 4,8 %", "1,05 i 5 %", "0,95 i 5 %", "0,909 i 9,1 %"],
        "correct": 0
      },
      {
        "question": "W = P(1 − u). Ako marža poraste s 5 % na 10 %, prirodna stopa nezaposlenosti:",
        "options": ["Pada s 9,1 % na 4,8 %", "Ostaje 4,8 %", "Raste s 5 % na 10,0 %", "Raste s 4,8 % na 9,1 %"],
        "correct": 3
      },
      {
        "question": "Radna snaga 150 mil., prirodna stopa nezaposlenosti 5 %. Prirodna razina zaposlenosti je:",
        "options": ["7,5 mil.", "157,5 mil.", "142,5 mil.", "145 mil."],
        "correct": 2
      },
      {
        "question": "Povećanje naknada za nezaposlene (rast z):",
        "options": ["Smanjuje prirodnu stopu nezaposlenosti", "Povećava prirodnu stopu nezaposlenosti", "Pomiče PS gore", "Ne utječe na nezaposlenost"],
        "correct": 1
      },
      {
        "question": "Veća tržišna moć poduzeća (viša marža):",
        "options": ["Pomiče PS dolje i povećava prirodnu stopu", "Pomiče PS gore i smanjuje nezaposlenost", "Pomiče WS udesno i povećava realne nadnice", "Povećava realne nadnice i zaposlenost"],
        "correct": 0
      },
      {
        "question": "WS (relacija određivanja nadnica) na grafu s W/P na okomitoj i u na vodoravnoj osi je:",
        "options": ["Vodoravni pravac", "Rastuća krivulja", "Okomiti pravac", "Opadajuća krivulja"],
        "correct": 3
      },
      {
        "question": "PS (relacija određivanja cijena) je vodoravni pravac jer:",
        "options": ["Nadnice uopće ne ovise o cijenama", "Marža poduzeća jednaka je nuli", "Realna nadnica 1/(1 + μ) ne ovisi o u", "Nezaposlenost je uvijek konstantna"],
        "correct": 2
      },
      {
        "question": "Točno ili netočno: „Većina radnika prima uvjetnu nadnicu.”",
        "options": ["Točno — većina prima baš uvjetnu nadnicu", "Netočno — većina prima više od uvjetne", "Točno, ali samo radnici u sindikatima", "Netočno — većina prima manje od uvjetne"],
        "correct": 1
      },
      {
        "question": "Točno ili netočno: „Na prirodnu stopu nezaposlenosti ne utječu promjene ekonomske politike.”",
        "options": ["Netočno — mijenjaju je npr. z i μ", "Točno — ona je potpuno fiksna", "Točno — ovisi samo o monetarnoj politici", "Netočno — ovisi samo o kamatnjaku"],
        "correct": 0
      },
      {
        "question": "Kakav je odnos stope nezaposlenosti i nadnica prema Blanchardu?",
        "options": ["Viša nezaposlenost povećava nadnice", "Nezaposlenost ne utječe na nadnice", "Viša nezaposlenost povećava maržu", "Viša nezaposlenost smanjuje nadnice"],
        "correct": 3
      },
      {
        "question": "Stopa nezaposlenosti tijekom recesije ima tendenciju:",
        "options": ["Padati, a u ekspanziji rasti", "Ostati nepromijenjena", "Rasti, a u ekspanziji padati", "Rasti i u ekspanziji"],
        "correct": 2
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Nezaposlenih je 8,4 mil., a 2,1 mil. mjesečno nađe posao — udio nezaposlenih koji prelaze u zaposlene je _______ %.",
        "answer": "25",
        "hint": "2,1 / 8,4."
      },
      {
        "sentence": "Stopa participacije je omjer radne snage i _______ stanovništva.",
        "answer": "radno sposobnog",
        "hint": "Dvije riječi."
      },
      {
        "sentence": "Relacija određivanja cijena glasi P = (1 + μ) · _______.",
        "answer": "W",
        "hint": "Nominalna nadnica."
      },
      {
        "sentence": "Ravnotežna stopa nezaposlenosti naziva se i _______ stopom nezaposlenosti.",
        "answer": "prirodnom",
        "hint": "un."
      },
      {
        "sentence": "Nadnica pri kojoj je radniku svejedno radi li ili ne zove se _______ nadnica.",
        "answer": "uvjetna",
        "hint": "Reservation wage."
      },
      {
        "sentence": "Povećanje z pomiče krivulju _______ i povećava prirodnu stopu nezaposlenosti, a povećanje marže pomiče krivulju _______ prema dolje.",
        "answer": "WS",
        "answers": ["WS", "PS"],
        "hint": "Dvije praznine — kratice krivulja."
      }
    ],
    "learn": {
      "title": "Srednji rok: tržište rada, nadnice, cijene i prirodna stopa nezaposlenosti",
      "content":
        '<h3>Kratki i srednji rok</h3>' +
        '<p>Do sada se pretpostavljalo da se cijene ne mijenjaju i da su poduzeća spremna proizvoditi pri danoj razini cijena — pretpostavka prihvatljiva u <strong>kratkom roku</strong>. U <strong>srednjem roku</strong> pitanje je kako se nadnice i cijene prilagođavaju i kako to utječe na proizvodnju. Lanac: veća proizvodnja → više zapošljavanja → manja nezaposlenost i veće nadnice → veći troškovi → više cijene → radnici traže veće nadnice → cijene dalje rastu…</p>' +
        '<p><strong>Zaključak poglavlja:</strong> u kratkom roku kretanje proizvodnje primarno određuju fiskalna i monetarna politika; u srednjem roku proizvodnja teži povratku na svoju <strong>prirodnu razinu</strong>, a ključno je tržište rada.</p>' +

        '<h4>Struktura tržišta rada i stope</h4>' +
        '<div class="formula-box">\\[ \\text{ukupno stanovništvo} = \\text{radno sposobno} + \\text{nesposobno za rad} \\qquad \\text{radno sposobno} = \\text{radna snaga } (L) + \\text{neaktivni} \\qquad L = N + U \\]' +
        '\\[ u = \\frac{U}{L} \\qquad \\text{stopa zaposlenosti} = \\frac{N}{\\text{radno sposobno}} \\qquad \\text{stopa participacije} = \\frac{L}{\\text{radno sposobno}} \\]</div>' +
        '<div class="example-box"><strong>Primjer SAD 2018. (slajd):</strong> ukupno stanovništvo 327,2 mil.; neinstitucionalizirano civilno (radno sposobno) 257,7 mil.; zaposleni 155,7 mil.; nezaposleni 6,3 mil.; civilna radna snaga 162,0 mil.; izvan radne snage 95,7 mil.<br>' +
        '• stopa nezaposlenosti \\( 6{,}3 / 162 = 3{,}9\\% \\) (RH 2023.: 6,9 %, DZS)<br>' +
        '• stopa zaposlenosti \\( 155{,}7 / 257{,}7 = 60{,}4\\% \\)<br>' +
        '• stopa participacije \\( 162 / 257{,}7 = 62{,}9\\% \\) (RH: 52 %, DZS 2023.)</div>' +

        '<h4>Tokovi radnika (SAD 1994.–2018., prosječno mjesečno)</h4>' +
        '<ul>' +
        '<li>Zaposleni 156 mil., nezaposleni 8,9 mil., izvan radne snage 78,9 mil.</li>' +
        '<li><strong>Odljevi iz zaposlenih:</strong> 3,0 mil. izravno na drugo radno mjesto + 1,8 mil. u nezaposlene + 3,7 mil. izvan radne snage = 8,5 mil. → \\( 8{,}5 / 156 = 5{,}4\\% \\) zaposlenih svakog mjeseca napušta tu skupinu.</li>' +
        '<li><strong>Odljevi iz nezaposlenih:</strong> 3,8 mil. (2,0 mil. dobije posao, 1,8 mil. prestane tražiti i napusti radnu snagu) → \\( 3{,}8 / 8{,}9 = 42{,}7\\% \\) mjesečno → <strong>prosječno trajanje nezaposlenosti</strong> \\( 1 / 0{,}427 = 2{,}34 \\) mjeseca.</li>' +
        '<li>Svaki mjesec 5,4 mil. radnika napušta radnu snagu, a 5,5 mil. joj se pridružuje — tokovi su veliki u odnosu na stanje.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Aktivnost „Tržište rada” (riješeno, provjereno):</strong><br>' +
        '• udio zaposlenih koji mjesečno ulaze i izlaze: \\( (1{,}8 + 2{,}1 + 3{,}3 + 3{,}6) / 132{,}4 = 10{,}8 / 132{,}4 = 8{,}2\\% \\)<br>' +
        '• udio nezaposlenih koji prelaze u zaposlene: \\( 2{,}1 / 8{,}4 = 25\\% \\)<br>' +
        '• udio nezaposlenih koji izlaze iz nezaposlenosti: \\( (2{,}1 + 1{,}9) / 8{,}4 = 47{,}6\\% \\) → trajanje \\( 1 / 0{,}476 = 2{,}1 \\) mjeseca<br>' +
        '• udio tokova u ukupnoj radnoj snazi: \\( 10{,}8 / (132{,}4 + 8{,}4) = 7{,}7\\% \\)</div>' +

        '<h4>Kretanje nezaposlenosti i učinci na radnike</h4>' +
        '<p>Kad Y raste, u pada; kad Y pada, u raste. Poduzeća smanjuju broj radnika manjim zapošljavanjem i većim otpuštanjem. Kad je nezaposlenost visoka, radnici su u lošijem položaju: veća vjerojatnost gubitka posla i manja vjerojatnost pronalaska novog → slabija pregovaračka moć → niže nadnice.</p>' +

        '<h4>Određivanje nadnica (WS)</h4>' +
        '<ul>' +
        '<li>Radnici su u pravilu plaćeni <strong>iznad uvjetne nadnice</strong> (reservation wage — nadnica pri kojoj im je svejedno jesu li zaposleni). I bez kolektivnih ugovora imaju određenu pregovaračku moć; i poduzeća mogu htjeti plaćati iznad uvjetne (zadržavanje i produktivnost radnika).</li>' +
        '<li>Nominalna nadnica: \\( W = P^e F(u, z) \\) — (1) <strong>očekivana razina cijena</strong> Pe: radnike zanima realna nadnica, pa rast Pe povećava W u istoj proporciji; (2) <strong>stopa nezaposlenosti</strong> u: negativan predznak — viša u smanjuje nadnice; (3) <strong>sveobuhvatna varijabla z</strong>: sve ostalo (osiguranje za nezaposlene, minimalna nadnica…) — viši z povećava nadnice.</li>' +
        '<li>Ako nadnice ovise o stvarnoj razini cijena (P umjesto Pe): \\( W = P F(u, z) \\Rightarrow \\frac{W}{P} = F(u, z) \\) — <strong>relacija određivanja nadnica</strong>: što je u viša, realna nadnica je niža. Graf: W/P na ordinati, u na apscisi, <strong>WS opadajuća</strong>.</li>' +
        '</ul>' +
        '<div class="warning-box"><strong>Greška u izvoru:</strong> slajd „Određivanje nadnica” kaže „što je viša stopa nezaposlenosti više su nadnice” — obrnuto je: viša nezaposlenost znači <strong>niže</strong> nadnice (tako kaže i sljedeći slajd: „porast stope nezaposlenosti smanjuje nadnice”).</div>' +
        '<h4>Određivanje cijena (PS)</h4>' +
        '<ul>' +
        '<li>Uz savršenu konkurenciju cijena = granični trošak: P = W (jedan radnik proizvodi jednu jedinicu). Budući da konkurencija nije savršena, poduzeća naplaćuju <strong>maržu</strong> μ: \\( P = (1 + \\mu)W \\).</li>' +
        '<li>Dijeljenjem s W: \\( \\frac{W}{P} = \\frac{1}{1+\\mu} \\) — realna nadnica koju poduzeća plaćaju; <strong>ne ovisi o u</strong> → vodoravni pravac PS. Veća marža → više cijene, niže realne nadnice.</li>' +
        '</ul>' +
        '<h4>Ravnoteža: prirodna stopa nezaposlenosti</h4>' +
        '<div class="formula-box">\\[ F(u_n, z) = \\frac{1}{1+\\mu} \\]</div>' +
        '<p>Ravnoteža na tržištu rada traži da realna nadnica iz određivanja nadnica bude jednaka realnoj nadnici iz određivanja cijena — sjecište WS i PS (točka A). Ravnotežna stopa un zove se <strong>prirodna stopa nezaposlenosti</strong>.</p>' +
        '<ul>' +
        '<li><strong>Rast z</strong> (npr. veće naknade za nezaposlene) → WS gore/udesno → <strong>un raste</strong>: potrebna je viša nezaposlenost da se realna nadnica vrati na razinu koju su poduzeća voljna platiti.</li>' +
        '<li><strong>Rast μ</strong> (veća tržišna moć, blaže antimonopolsko zakonodavstvo) → PS dolje → niže realne nadnice → <strong>un raste</strong>: radnici prihvaćaju nižu realnu nadnicu tek uz višu nezaposlenost.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Primjer s predavanja:</strong> marža 5 %, funkcija nadnica W = P(1 − u).<br>' +
        '• PS: \\( \\frac{W}{P} = \\frac{1}{1{,}05} = 0{,}952 \\)<br>' +
        '• WS: \\( \\frac{W}{P} = 1 - u \\Rightarrow u_n = 1 - 0{,}952 = 0{,}048 = 4{,}8\\% \\)<br>' +
        '• Marža 10 %: \\( \\frac{1}{1{,}10} = 0{,}909 \\Rightarrow u_n = 9{,}1\\% \\). Povećanje marže smanjuje realne nadnice; stopa nezaposlenosti mora rasti da bi radnici prihvatili niže realne nadnice → prirodna stopa raste.</div>' +
        '<h4>Od nezaposlenosti do zaposlenosti i proizvodnje</h4>' +
        '<div class="formula-box">\\[ u = \\frac{U}{L} = \\frac{L - N}{L} = 1 - \\frac{N}{L} \\;\\Rightarrow\\; N = L(1 - u) \\qquad N_n = L(1 - u_n) \\qquad Y_n = N_n = L(1 - u_n) \\]</div>' +
        '<p>Oznake: u stopa nezaposlenosti, U nezaposlenost, N zaposlenost, L radna snaga, un prirodna stopa nezaposlenosti, Nn prirodna razina zaposlenosti, Yn prirodna razina proizvodnje (proizvodnja pri prirodnoj zaposlenosti).</p>' +
        '<div class="example-box"><strong>Primjer:</strong> radna snaga 150 mil., un = 5 % → \\( N_n = 150 \\cdot (1 - 0{,}05) = 142{,}5 \\) mil.</div>' +
        '<h4>Aktivnost — točno/netočno (ključ)</h4>' +
        '<ol>' +
        '<li>„Stopa nezaposlenosti raste u recesiji, pada u ekspanziji.” — <strong>točno</strong>.</li>' +
        '<li>„Većina radnika prima uvjetnu nadnicu.” — <strong>netočno</strong> (plaćeni su iznad nje).</li>' +
        '<li>„Radnici izvan sindikata nemaju pregovaračke moći.” — <strong>netočno</strong> (imaju određenu, ovisno o vještinama i uvjetima na tržištu rada).</li>' +
        '<li>„Moguće je da je u interesu poslodavaca isplatiti nadnice veće od uvjetnih.” — <strong>točno</strong> (manja fluktuacija, veća produktivnost).</li>' +
        '<li>„Na prirodnu stopu nezaposlenosti ne utječu promjene ekonomske politike.” — <strong>netočno</strong> (politike koje mijenjaju z ili μ je mijenjaju).</li>' +
        '</ol>'
    }
  },
  "m2EconomicCrises": {
    "name": "Ekonomske krize i gospodarska situacija u svijetu i EU",
    "icon": "fa-arrow-trend-down",
    "color": "#ef4444",
    "flashcards": [
      {
        "question": "Faze POSLOVNOG CIKLUSA?",
        "answer": "Ekspanzija (rast BDP-a) → vrh → recesija/kontrakcija (pad ili usporavanje) → dno → ponovna ekspanzija.",
        "explanation": "Kratkoročna politika želi umjerene fluktuacije oko potencijalnog BDP-a."
      },
      {
        "question": "Što je RECESIJA?",
        "answer": "Razdoblje pada (ili izrazitog usporavanja) ekonomske aktivnosti; tehnički: dva uzastopna tromjesečja pada realnog BDP-a.",
        "explanation": "Na predavanju IS-LM: recesija = usporavanje stope rasta BDP-a."
      },
      {
        "question": "Recesijski jaz i kriza?",
        "answer": "U krizi stvarni BDP pada ispod potencijalnog, nezaposlenost raste — nastaje recesijski jaz koji traži ekspanzivne mjere.",
        "explanation": "Ekonomski trošak nezaposlenosti = potencijalni − stvarni proizvod."
      },
      {
        "question": "Velika depresija 1930-ih i Keynes?",
        "answer": "Kriza je pokazala dugotrajnu nezaposlenost i BDP daleko ispod potencijalnog; Keynes (1936.): država treba aktivno upravljati agregatnom potražnjom.",
        "explanation": "„Opća teorija zaposlenosti, kamata i novca” (Predavanje 3)."
      },
      {
        "question": "Globalna financijska kriza 2007.–2009.?",
        "answer": "Počela krahom američkog tržišta hipotekarnih (subprime) kredita, prelila se na banke (Lehman Brothers, 2008.) i izazvala svjetsku recesiju.",
        "explanation": "Opće znanje — nema zasebnog materijala tečaja."
      },
      {
        "question": "Dužnička kriza eurozone (2010.–2012.)?",
        "answer": "Visoki javni dugovi i deficiti (Grčka, Portugal, Irska, Španjolska, Italija) doveli su do rasta kamata na državne obveznice i paketa pomoći uz štednju.",
        "explanation": "Veza: dug u % BDP-a (Eurostat tablica u fiskalnoj politici)."
      },
      {
        "question": "COVID-19 kriza (2020.) — kombinacija politika?",
        "answer": "Fiskalna ekspanzija (IS udesno) uz monetarnu akomodaciju (LM udesno) — proizvodnja raste, kamatna stopa ostaje niska.",
        "explanation": "Graf s predavanja IS-LM."
      },
      {
        "question": "Post-covid inflacija u Hrvatskoj?",
        "answer": "CPI (2019 = 100): 2021. 102,7 → 2022. 113,7 → 2023. 123,0 — inflacija 2022. oko 10,7 %, 2023. oko 8,2 %.",
        "explanation": "Uzroci: oporavak potražnje, poremećaji ponude, cijene energije."
      },
      {
        "question": "Što je STAGFLACIJA?",
        "answer": "Istodobna stagnacija (pad ili spor rast proizvodnje, visoka nezaposlenost) i visoka inflacija — tipično nakon šoka ponude (naftni šokovi 1970-ih).",
        "explanation": "AS se pomiče ulijevo: Y pada, P raste."
      },
      {
        "question": "Zamka likvidnosti u krizi?",
        "answer": "Kad su kamatne stope blizu nule, dodatni novac ne snižava kamatu — monetarna politika slabi, pa fiskalna postaje ključna.",
        "explanation": "Veza s LM krivuljom (vodoravni dio)."
      },
      {
        "question": "Maastrichtski fiskalni kriteriji?",
        "answer": "Proračunski deficit do 3 % BDP-a i javni dug do 60 % BDP-a.",
        "explanation": "RH 2024.: deficit 1,9 %, dug 57,4 % — unutar granica."
      }
    ],
    "quiz": [
      {
        "question": "U krizi, kad je stvarni BDP ispod potencijalnog, gospodarstvo ima:",
        "options": ["Inflacijski jaz — potrebne su restriktivne mjere", "Recesijski jaz — potrebne su ekspanzivne mjere", "Uravnoteženu proizvodnju", "Suficit platne bilance"],
        "correct": 1
      },
      {
        "question": "Iskustvo Velike depresije 1930-ih dovelo je do:",
        "options": ["Keynesijanskog aktivnog upravljanja potražnjom", "Klasičnog stava da država ne treba intervenirati", "Ponovnog uvođenja strogog zlatnog standarda", "Monetarizma M. Friedmana kao glavne doktrine"],
        "correct": 0
      },
      {
        "question": "Globalna financijska kriza 2007.–2009. započela je:",
        "options": ["Naftnim šokom i skokom cijena energije", "Pandemijom i zatvaranjem gospodarstava", "Grčkom dužničkom krizom u eurozoni", "Krahom američkih hipotekarnih kredita"],
        "correct": 3
      },
      {
        "question": "Tijekom COVID krize primijenjena je kombinacija (IS-LM):",
        "options": ["Fiskalne kontrakcije i monetarne ekspanzije", "Fiskalne i monetarne kontrakcije", "Fiskalne ekspanzije i monetarne akomodacije", "Samo restriktivne monetarne politike"],
        "correct": 2
      },
      {
        "question": "CPI Hrvatske (2019 = 100) bio je 102,7 u 2021. i 113,7 u 2022. Stopa inflacije 2022. iznosi približno:",
        "options": ["13,7 %", "10,7 %", "11,0 %", "4,6 %"],
        "correct": 1
      },
      {
        "question": "CPI Hrvatske (2019 = 100) u 2022. iznosi 113,7. Cijene su u odnosu na 2019. više za:",
        "options": ["13,7 %", "113,7 %", "10,7 %", "1,137 %"],
        "correct": 0
      },
      {
        "question": "Stagflacija je:",
        "options": ["Pad cijena uz brz rast proizvodnje", "Brzi rast proizvodnje uz nisku inflaciju", "Hiperinflacija uz punu zaposlenost", "Stagnacija proizvodnje uz visoku inflaciju"],
        "correct": 3
      },
      {
        "question": "Negativni šok ponude (npr. nagli rast cijena nafte) u AS-AD modelu:",
        "options": ["AD udesno — proizvodnja i cijene rastu", "AS udesno — proizvodnja raste, cijene padaju", "AS ulijevo — proizvodnja pada, cijene rastu", "AD ulijevo — proizvodnja i cijene padaju"],
        "correct": 2
      },
      {
        "question": "Kada su kamatne stope u krizi blizu nule, najučinkovitija je:",
        "options": ["Monetarna politika (daljnje snižavanje kamata)", "Fiskalna politika (monetarna je u zamci)", "Restriktivna fiskalna politika (štednja)", "Povećanje stope obveznih rezervi"],
        "correct": 1
      },
      {
        "question": "Prema Eurostatu, javni dug Hrvatske pao je sa 78,2 % BDP-a (2021.) na 57,4 % (2024.). Glavni razlog pada UDJELA je:",
        "options": ["Brži rast nominalnog BDP-a od rasta duga", "Apsolutno smanjenje iznosa javnog duga", "Veliki proračunski suficiti svake godine", "Smanjenje nominalnog BDP-a u razdoblju"],
        "correct": 0
      },
      {
        "question": "Maastrichtski kriterij za javni dug iznosi:",
        "options": ["3 % BDP-a", "90 % BDP-a", "100 % BDP-a", "60 % BDP-a"],
        "correct": 3
      },
      {
        "question": "U pandemijskoj 2020. prihodi RH od izvoza usluga pali su s 15 375 na 8 928 mil. EUR. Pad iznosi približno:",
        "options": ["58 %", "72 %", "42 %", "6,4 %"],
        "correct": 2
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Istodobna stagnacija proizvodnje i visoka inflacija naziva se _______.",
        "answer": "stagflacija",
        "hint": "Stagnacija + inflacija."
      },
      {
        "sentence": "U pandemijskoj 2020. prihodi RH od izvoza usluga pali su s 15 375 na 8 928 mil. EUR, tj. za oko _______ % (cijeli broj).",
        "answer": "42",
        "hint": "8 928 / 15 375 − 1."
      },
      {
        "sentence": "Tijekom COVID krize fiskalna ekspanzija bila je popraćena monetarnom _______.",
        "answer": "akomodacijom",
        "hint": "Monetary accommodation."
      },
      {
        "sentence": "Maastrichtski kriteriji: deficit do _______ % i javni dug do _______ % BDP-a.",
        "answer": "3",
        "answers": ["3", "60"],
        "hint": "Dvije praznine — brojevi."
      }
    ],
    "learn": {
      "title": "Ekonomske krize i gospodarska situacija u svijetu i EU",
      "content":
        '<div class="warning-box"><strong>Napomena o izvorima:</strong> za Predavanje 10 na Merlinu nema zasebnog materijala („literatura: predavanja”). Ova kategorija povezuje dijelove tečaja koji se tiču kriza (Keynes i kriza 30-ih, recesijski jaz, kombinirane mjere tijekom COVID-a, Eurostat podaci o deficitu i dugu, post-covid inflacija, platna bilanca RH 2020.) s općim makroekonomskim znanjem. Ne tvrdi se što je nastavnik rekao na predavanju — ako je bilo zasebnih slajdova, oni imaju prednost.</div>' +
        '<h3>Poslovni ciklus i kriza</h3>' +
        '<p>BDP se ne kreće ravnomjerno nego u <strong>ciklusima</strong>: ekspanzija (ubrzanje rasta) → vrh → <strong>recesija</strong> (usporavanje ili pad BDP-a) → dno → nova ekspanzija. Tehnički se recesija često definira kao dva uzastopna tromjesečja pada realnog BDP-a; duboka i dugotrajna recesija je <strong>depresija</strong>.</p>' +
        '<ul>' +
        '<li>U recesiji stvarni BDP pada ispod potencijalnog → <strong>recesijski BDP jaz</strong>, rast nezaposlenosti. Društvo snosi <strong>ekonomski trošak nezaposlenosti</strong> = potencijalni proizvod pune zaposlenosti − stvarni proizvod (Predavanje 3).</li>' +
        '<li>Stopa nezaposlenosti raste u recesiji i pada u ekspanziji (SAD 1960.–2014.: između 3 i 10 %; nakon krize 2008. gotovo 10 % u 2010. — Predavanje 1).</li>' +
        '<li>Cilj kratkoročne politike: BDP što bliže potencijalnom (umjerene fluktuacije) i niska, stabilna inflacija.</li>' +
        '</ul>' +
        '<h4>Vrste kriza (opće znanje)</h4>' +
        '<table>' +
        '<tr><th>Vrsta</th><th>Bit</th><th>Primjer</th></tr>' +
        '<tr><td>Kriza potražnje</td><td>nagli pad C i I → AD ulijevo</td><td>Velika depresija 1929.–1933.</td></tr>' +
        '<tr><td>Šok ponude / stagflacija</td><td>rast troškova → AS ulijevo: Y pada, P raste</td><td>naftni šokovi 1973. i 1979.</td></tr>' +
        '<tr><td>Financijska (bankarska)</td><td>slom kredita i banaka, pad imovine</td><td>2007.–2009. (subprime, Lehman Brothers)</td></tr>' +
        '<tr><td>Dužnička (javni dug)</td><td>država gubi povjerenje ulagača, kamate rastu</td><td>eurozona 2010.–2012. (Grčka)</td></tr>' +
        '<tr><td>Valutna</td><td>nagli pad vrijednosti valute, odljev kapitala</td><td>Azija 1997.</td></tr>' +
        '<tr><td>Kriza izazvana izvanjskim šokom</td><td>istodobni pad ponude i potražnje</td><td>COVID-19, 2020.</td></tr>' +
        '</table>' +
        '<h4>Velika depresija i Keynes (Predavanje 3)</h4>' +
        '<p>Kriza 30-ih pokazala je dugotrajnu nezaposlenost i BDP znatno ispod potencijalnog, protivno klasičnom stavu da se tržišta sama brzo uravnotežuju. <strong>J. M. Keynes</strong> (1936., „Opća teorija zaposlenosti, kamata i novca”): država makroekonomskom politikom treba utjecati na gospodarska kretanja; plaće i cijene nisu fleksibilne pa AS nije okomita na razini pune zaposlenosti; polazište je <strong>agregatna potražnja</strong> (potrošnja i investicije). Klasičari su, suprotno, državi davali samo ulogu stabilizacije količine novca.</p>' +
        '<h4>Globalna financijska kriza 2007.–2009. i dužnička kriza eurozone</h4>' +
        '<ul>' +
        '<li>Slom američkog tržišta hipotekarnih (subprime) kredita → gubici banaka → propast Lehman Brothersa (rujan 2008.) → zamrzavanje kreditiranja → svjetska recesija 2009.</li>' +
        '<li>Odgovor: fiskalni poticaji, spašavanje banaka, kamatne stope središnjih banaka blizu nule. Kad se kamata ne može dalje sniziti, središnje banke su se okrenule <strong>kvantitativnom popuštanju</strong> (masovna kupnja obveznica — proširene operacije na otvorenom tržištu). To je praktični oblik problema <strong>zamke likvidnosti</strong> iz IS-LM modela.</li>' +
        '<li>Posljedica: skok javnih dugova → 2010.–2012. <strong>dužnička kriza eurozone</strong> (Grčka, Irska, Portugal, Španjolska, Italija): rast kamata na državne obveznice, programi pomoći uz mjere štednje (restriktivna fiskalna politika u recesiji).</li>' +
        '<li>Hrvatska je nakon 2008. prošla dugo razdoblje recesije i stagnacije (otprilike 2009.–2014.).</li>' +
        '</ul>' +
        '<h4>COVID-19 kriza (2020.)</h4>' +
        '<ul>' +
        '<li>Istodobni šok ponude (zatvaranja) i potražnje (pad potrošnje, turizma). Na predavanju IS-LM: <strong>fiskalna ekspanzija</strong> (ΔG > 0, IS udesno) uz <strong>monetarnu akomodaciju</strong> (ΔM > 0, LM udesno) — proizvodnja raste, kamatna stopa ostaje na i*.</li>' +
        '<li>Hrvatska: prihodi od izvoza usluga (ponajviše turizam) pali su 2020. s 15 375,3 na 8 928,2 mil. EUR (−42 %), a tekući račun platne bilance prešao je iz suficita (+1 348 mil. EUR 2019.) u deficit (−674 mil. EUR). Vidi i kategoriju Turizam.</li>' +
        '</ul>' +
        '<h4>Post-covid inflacija (Predavanje 1 — vježba)</h4>' +
        '<table>' +
        '<tr><th>CPI (2019 = 100)</th><th>2020.</th><th>2021.</th><th>2022.</th><th>2023.</th><th>2024.</th></tr>' +
        '<tr><td>Hrvatska</td><td>100,1</td><td>102,7</td><td>113,7</td><td>123,0</td><td>127,9</td></tr>' +
        '<tr><td>Njemačka</td><td>100,7</td><td>103,8</td><td>111,9</td><td>119,1</td><td>121,9</td></tr>' +
        '<tr><td>Poljska</td><td>103,8</td><td>109,0</td><td>124,6</td><td>135,5</td><td>140,6</td></tr>' +
        '</table>' +
        '<div class="example-box"><strong>Račun:</strong> cijene u RH 2022. su 13,7 % više nego 2019. (113,7 − 100). Godišnja inflacija (verižno): 2022. \\( 113{,}7 / 102{,}7 = 1{,}107 \\to 10{,}7\\% \\); 2023. \\( 123 / 113{,}7 \\to 8{,}2\\% \\); 2024. \\( 127{,}9 / 123 \\to 4{,}0\\% \\). Usporedba 2022.: Njemačka 7,8 %, Poljska 14,3 %. Vježba to objašnjava inflacijom uzrokovanom post-covid krizom (oporavak potražnje, poremećaji u lancima opskrbe, cijene energije nakon 2022.).<br>' +
        '<em>Napomena:</em> vježba prosjek 2019.–2022. računa kao 13,7 / 3 = 4,6 % godišnje; geometrijski prosjek je \\( \\sqrt[3]{1{,}137} - 1 = 4{,}4\\% \\) — razlika je mala, ali geometrijski je točniji.</div>' +
        '<h4>Gospodarska situacija u EU — javne financije (Eurostat, slajd fiskalne politike)</h4>' +
        '<ul>' +
        '<li>Eurozona 2024.: deficit −3,1 % BDP-a, dug 87,1 %; EU: −3,1 % i 80,7 %. Rashodi države eurozone ≈ 49,5 % BDP-a.</li>' +
        '<li>Hrvatska: dug 78,2 % (2021.) → 57,4 % (2024.); saldo −2,6 % → +0,1 % → −0,8 % → −1,9 %. Udio duga pada jer nominalni BDP raste brže (+47 % 2021.–2024.) nego dug.</li>' +
        '<li>Maastrichtski kriteriji: deficit ≤ 3 %, dug ≤ 60 % BDP-a. 2024. dvanaest članica imalo je deficit ≥ 3 %, a dvanaest dug > 60 % (najviše Grčka 154,2 %, Italija 134,9 %).</li>' +
        '</ul>' +
        '<h4>Politike protiv krize — sažetak iz modela ovog kolegija</h4>' +
        '<table>' +
        '<tr><th>Situacija</th><th>Fiskalna</th><th>Monetarna</th></tr>' +
        '<tr><td>Recesija (recesijski jaz)</td><td>↑G, ↑TR, ↓Ta, ↓t (IS udesno)</td><td>↑M, ↓diskontna stopa, ↓obvezne rezerve, SB kupuje obveznice (LM udesno)</td></tr>' +
        '<tr><td>Inflacija (inflacijski jaz)</td><td>↓G, ↓TR, ↑Ta, ↑t</td><td>↓M, ↑kamata, ↑obvezne rezerve, SB prodaje obveznice</td></tr>' +
        '<tr><td>Zamka likvidnosti</td><td>najefikasnija</td><td>slaba (novac odlazi u špekulativnu potražnju)</td></tr>' +
        '</table>'
    }
  },
  "m2TourismMacro": {
    "name": "Turizam u makroekonomskom sustavu",
    "icon": "fa-umbrella-beach",
    "color": "#06b6d4",
    "flashcards": [
      {
        "question": "Je li turizam djelatnost u NKD-u?",
        "answer": "Nije — turizma nema ni kao djelatnosti ni kao sektora u klasifikacijama; to je složena gospodarska aktivnost prisutna u nizu djelatnosti.",
        "explanation": "Najveći dio je u djelatnosti I — smještaj te priprema i usluživanje hrane."
      },
      {
        "question": "Kojem sektoru pripada turizam?",
        "answer": "Tercijarnom (uslužnom) sektoru — uz trgovinu, promet, bankarstvo, obrazovanje, zdravstvo, javnu upravu.",
        "explanation": "Područja G–U u NKD-u."
      },
      {
        "question": "Zašto je turizam „nevidljivi izvoz”?",
        "answer": "Potrošnja stranih turista u zemlji je izvoz usluga — donosi devizni priljev, iako roba ne prelazi granicu.",
        "explanation": "Slajd otvorene ekonomije."
      },
      {
        "question": "Gdje se turizam vidi u platnoj bilanci?",
        "answer": "U bilanci putovanja (dio bilance usluga, tekući račun): prihodi od stranih turista minus potrošnja domaćih turista u inozemstvu.",
        "explanation": "Suficit → receptivna zemlja."
      },
      {
        "question": "Kako turizam djeluje na BDP kroz model?",
        "answer": "Kao autonomna komponenta izvoza E: rast turističke potrošnje multiplikativno povećava Y, \\( \\Delta Y = \\frac{\\Delta E}{1 - \\beta(1-t) + m} \\).",
        "explanation": "Visoka sklonost uvozu (uvozni inputi) smanjuje taj učinak."
      },
      {
        "question": "Uloga turizma u platnoj bilanci RH?",
        "answer": "Suficit usluga (ponajviše putovanja) pokriva velik dio strukturnog robnog deficita — 2024. oko 83 %.",
        "explanation": "Roba −18,1 mlrd EUR, usluge +15,0 mlrd EUR."
      },
      {
        "question": "Rizici ovisnosti o turizmu?",
        "answer": "Sezonalnost, osjetljivost na vanjske šokove (pandemija, krize kod emitivnih tržišta), visok uvoz inputa i pritisak na cijene.",
        "explanation": "2020.: prihodi od usluga RH −42 %."
      },
      {
        "question": "Turistička RECEPTIVNA vs EMITIVNA zemlja?",
        "answer": "Receptivna: prihodi od stranih turista veći od potrošnje domaćih u inozemstvu (suficit putovanja). Emitivna: obrnuto (deficit).",
        "explanation": "Hrvatska je izrazito receptivna."
      },
      {
        "question": "Kako izračunati udio djelatnosti I u BDP-u?",
        "answer": "Udio = bruto dodana vrijednost djelatnosti I / BDP · 100 (dio / cjelina · 100).",
        "explanation": "Vježba 2 — nacionalno računovodstvo."
      }
    ],
    "quiz": [
      {
        "question": "U Nacionalnoj klasifikaciji djelatnosti turizam je:",
        "options": ["Zasebna djelatnost T u NKD-u", "Složena aktivnost u nizu djelatnosti", "Zaseban sektor gospodarstva", "Dio primarnog sektora (poljoprivreda)"],
        "correct": 1
      },
      {
        "question": "Najveći dio turizma u NKD-u nalazi se u djelatnosti:",
        "options": ["I — smještaj te priprema i usluživanje hrane", "C — prerađivačka industrija i proizvodnja", "F — građevinarstvo i gradnja objekata", "K — financijske djelatnosti i osiguranje"],
        "correct": 0
      },
      {
        "question": "Potrošnja stranih turista u Hrvatskoj u platnoj bilanci je:",
        "options": ["Uvoz usluga (odljev deviza)", "Primarni dohodak (primici)", "Stavka financijskog računa", "Izvoz usluga (priljev deviza)"],
        "correct": 3
      },
      {
        "question": "Potrošnja hrvatskih turista u inozemstvu u platnoj bilanci je:",
        "options": ["Izvoz usluga (priljev deviza)", "Sekundarni dohodak (transferi)", "Uvoz usluga (odljev deviza)", "Izravno ulaganje u inozemstvo"],
        "correct": 2
      },
      {
        "question": "Strani turisti potrošili su 200, domaći turisti u inozemstvu 100 (mlrd). Zemlja je:",
        "options": ["Turistički emitivna, deficit putovanja 100", "Turistički receptivna, suficit putovanja 100", "Turistički receptivna, suficit putovanja 300", "Turistički emitivna, putovanja u ravnoteži"],
        "correct": 1
      },
      {
        "question": "β = 0,8, t = 10 %, m = 0,12. Za koliko raste BDP ako turistička potrošnja stranaca (izvoz) poraste za 50?",
        "options": ["125", "178,6", "50", "400"],
        "correct": 0
      },
      {
        "question": "Veća granična sklonost uvozu u turizmu (npr. uvozna hrana, oprema) znači da je multiplikativni učinak turističke potrošnje:",
        "options": ["Veći", "Isti", "Negativan", "Manji"],
        "correct": 3
      },
      {
        "question": "Platna bilanca RH 2024.: roba −18 116,4, usluge +15 005,5 mil. EUR. Što to pokazuje?",
        "options": ["Hrvatska je neto izvoznik robe", "Usluge dodatno povećavaju deficit", "Usluge pokrivaju većinu robnog deficita", "Tekući račun je u velikom suficitu"],
        "correct": 2
      },
      {
        "question": "Koji je makroekonomski rizik velike ovisnosti o turizmu?",
        "options": ["Previsoka pokrivenost uvoza izvozom", "Osjetljivost na šokove i sezonalnost", "Previše robnog izvoza u strukturi", "Prenizak udio usluga u ukupnom BDP-u"],
        "correct": 1
      },
      {
        "question": "Turizam pripada:",
        "options": ["Tercijarnom (uslužnom) sektoru", "Primarnom (poljoprivrednom) sektoru", "Sekundarnom (industrijskom) sektoru", "Isključivo kvartarnom sektoru"],
        "correct": 0
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Turizam kao zasebna djelatnost u NKD-u _______ (upiši „postoji” ili „ne postoji”).",
        "answer": "ne postoji",
        "hint": "Složena aktivnost u nizu djelatnosti."
      },
      {
        "sentence": "Turizam je najvećim dijelom prisutan u djelatnosti _______ NKD-a.",
        "answer": "I",
        "hint": "Smještaj i hrana."
      },
      {
        "sentence": "Bilanca putovanja je dio bilance _______ u tekućem računu.",
        "answer": "usluga",
        "hint": "Uz promet i ostale usluge."
      },
      {
        "sentence": "Turizam pripada _______ sektoru (upiši „primarnom”, „sekundarnom” ili „tercijarnom”).",
        "answer": "tercijarnom",
        "hint": "Uslužni sektor."
      }
    ],
    "learn": {
      "title": "Turizam u makroekonomskom sustavu — aplikativni pregled",
      "content":
        '<div class="warning-box"><strong>Napomena o izvorima:</strong> za Predavanje 11 („Turizam u makroekonomskom sustavu — aplikativni primjeri”) na Merlinu nema zasebnog materijala. Ova kategorija okuplja sve što tečaj o turizmu kaže u drugim predavanjima (nacionalno računovodstvo, otvorena ekonomija, platna bilanca RH) i primjenjuje modele iz 2. kolokvija na turizam. Opće tvrdnje su označene kao takve.</div>' +
        '<h3>Mjesto turizma u nacionalnom gospodarstvu</h3>' +
        '<ul>' +
        '<li>Je li turizam aktivnost, djelatnost, grana, industrija, sektor? U međunarodnim klasifikacijama <strong>nema turističke djelatnosti</strong> ni turističke potrošnje kao makroekonomske veličine reprodukcije. Djelatnost se definira prema proizvođaču i karakteristikama proizvoda.</li>' +
        '<li>Turizam kao djelatnost <strong>ne postoji</strong> ni u Hrvatskoj ni u svijetu: zbog svoje specifičnosti prisutan je u nizu povezanih djelatnosti — <strong>složena gospodarska aktivnost</strong>, najvećim dijelom u <strong>djelatnosti I</strong> (pružanje smještaja te priprema i usluživanje hrane) (vježba 2).</li>' +
        '<li>Pripada <strong>tercijarnom (uslužnom) sektoru</strong> (područja G–U u NKD-u), uz trgovinu, promet, bankarstvo, obrazovanje, zdravstvo i javnu upravu.</li>' +
        '<li>Udio djelatnosti u BDP-u: dio / cjelina · 100 (npr. bruto dodana vrijednost djelatnosti I / BDP) — zadatak iz nacionalnog računovodstva.</li>' +
        '</ul>' +
        '<h4>Turizam u modelu otvorene ekonomije</h4>' +
        '<p><strong>„Turizam je nevidljivi izvoz”</strong> (predavanje otvorene ekonomije): potrošnja stranih turista u zemlji je izvoz usluga — komponenta E u \\( Y = C + I + G + E - U \\). Kao i svaka autonomna komponenta potražnje, ima <strong>multiplikativne učinke</strong>:</p>' +
        '<div class="formula-box">\\[ \\Delta Y = \\frac{\\Delta E_{\\text{turizam}}}{1 - \\beta(1-t) + m} \\]</div>' +
        '<div class="example-box"><strong>Aplikativni primjer (vlastiti, brojke iz zadatka 1 otvorene ekonomije):</strong> β = 0,8, t = 10 %, m = 0,12 → multiplikator 2,5. Ako potrošnja stranih turista poraste za 50, BDP raste za \\( 50 \\cdot 2{,}5 = 125 \\). Da nema uvoza, rast bi bio \\( 50 \\cdot 3{,}57 = 178{,}6 \\) — dio turističke potrošnje „odlijeva se” na uvozne inpute (hrana, piće, oprema, energija).<br>' +
        'Uz veću sklonost uvozu, npr. β = 0,8, t = 20 %, m = 0,3: multiplikator \\( \\frac{1}{1 - 0{,}64 + 0{,}3} = 1{,}52 \\) → isti priljev od 100 donosi samo oko 152 BDP-a. <strong>Zaključak:</strong> učinak turizma na BDP to je veći što se više inputa nabavlja domaćom proizvodnjom (manji m).</div>' +
        '<h4>Turizam u platnoj bilanci</h4>' +
        '<ul>' +
        '<li><strong>Bilanca putovanja</strong> (turistička bilanca, „travel”) = prihodi od inozemnog turizma (priljev, izvoz) − rashodi domaćih turista u inozemstvu (odljev, uvoz). Suficit → <strong>receptivna</strong> zemlja; deficit → <strong>emitivna</strong>.</li>' +
        '<li>Bilanca putovanja je <strong>podbilanca usluga</strong> (uz promet i ostale usluge), a usluge su dio <strong>tekućeg računa</strong>.</li>' +
        '</ul>' +
        '<div class="example-box"><strong>Hrvatska (platna bilanca, mil. EUR, slajd predavanja):</strong><br>' +
        '<table><tr><th></th><th>2010.</th><th>2019.</th><th>2020.</th><th>2024.</th></tr>' +
        '<tr><td>Roba</td><td>−5 923,7</td><td>−10 493,9</td><td>−8 849,8</td><td>−18 116,4</td></tr>' +
        '<tr><td>Usluge</td><td>+5 188,4</td><td>+10 288,6</td><td>+5 305,9</td><td>+15 005,5</td></tr>' +
        '<tr><td>Usluge — prihodi</td><td>8 293,8</td><td>15 375,3</td><td>8 928,2</td><td>22 721,5</td></tr></table>' +
        '• 2019.: suficit usluga (10 288,6) gotovo u potpunosti pokriva robni deficit (10 493,9) — tekući račun u suficitu +1 348,4.<br>' +
        '• 2020. (pandemija): prihodi od usluga −42 % → tekući račun u deficitu −674,2.<br>' +
        '• 2024.: suficit usluga pokriva 82,8 % robnog deficita.<br>' +
        '<em>Napomena:</em> tablica prikazuje sve usluge; bilanca putovanja u njima je najveća stavka (opće znanje — pojedinačni redak putovanja nije na slajdu).</div>' +
        '<h4>Makroekonomske koristi i rizici turizma (opće znanje, povezano s modelima kolegija)</h4>' +
        '<table>' +
        '<tr><th>Koristi</th><th>Rizici</th></tr>' +
        '<tr><td>devizni priljev, pokriće robnog deficita (vanjska ravnoteža)</td><td>sezonalnost zaposlenosti i dohotka</td></tr>' +
        '<tr><td>zaposlenost (radno intenzivna djelatnost) — utjecaj na tržište rada</td><td>osjetljivost na vanjske šokove (pandemija, krize na emitivnim tržištima, tečaj)</td></tr>' +
        '<tr><td>multiplikativni učinci na povezane djelatnosti (trgovina, promet, poljoprivreda, građevinarstvo)</td><td>visoka sklonost uvozu inputa smanjuje multiplikator</td></tr>' +
        '<tr><td>porezni prihodi (PDV, boravišna pristojba, porez na dobit)</td><td>pritisak na cijene (inflacija u sezoni) i nekretnine</td></tr>' +
        '</table>' +
        '<h4>Veza s ostalim temama 2. kolokvija</h4>' +
        '<ul>' +
        '<li><strong>Fiskalna politika:</strong> porezni prihodi od turizma (PDV) i javna ulaganja u infrastrukturu (G) — multiplikator G.</li>' +
        '<li><strong>Monetarna politika / tečaj:</strong> aprecijacija domaće valute poskupljuje destinaciju za strance (manji turistički izvoz); viši kamatnjak preko aprecijacije pogoršava VTB. Hrvatska je od 2023. u eurozoni pa za goste iz eurozone tečajni rizik nestaje (opće znanje).</li>' +
        '<li><strong>Tržište rada:</strong> sezonska zaposlenost mijenja stopu nezaposlenosti tijekom godine; nedostatak radnika u sezoni gura nadnice naviše.</li>' +
        '<li><strong>Krize:</strong> 2020. je pokazala koliko je tekući račun turističke zemlje osjetljiv na pad turizma.</li>' +
        '</ul>'
    }
  },
  "m2EssayData": {
    "name": "Esej i Aktivnost 2: analiza makroekonomskih pokazatelja",
    "icon": "fa-file-pen",
    "color": "#475569",
    "flashcards": [
      {
        "question": "BDP po stanovniku?",
        "answer": "BDP / broj stanovnika — paziti na jedinice (mlrd EUR i mil. stanovnika).",
        "explanation": "850 mlrd EUR / 10,5 mil. = 80 952,38 EUR."
      },
      {
        "question": "Udio izvoza u BDP-u?",
        "answer": "\\( E / BDP \\cdot 100 \\) — poželjno da raste (pokazatelj otvorenosti).",
        "explanation": "Isto za C/BDP, I/BDP, G/BDP, U/BDP, (E − U)/BDP."
      },
      {
        "question": "VERIŽNI indeks i stopa promjene?",
        "answer": "\\( V_t = \\frac{Y_t}{Y_{t-1}} \\cdot 100 \\); stopa promjene = V − 100 (u odnosu na PRETHODNU godinu).",
        "explanation": "83 / 72 · 100 = 115,3 → izvoz +15,3 %."
      },
      {
        "question": "BAZNI indeks?",
        "answer": "\\( I_t = \\frac{Y_t}{Y_{baza}} \\cdot 100 \\) — usporedba s baznom godinom; stopa = I − 100.",
        "explanation": "Izvoz 2017. (92) prema 2015. (80): +15 %."
      },
      {
        "question": "REALNA vrijednost iz nominalne (CPI)?",
        "answer": "Realna = nominalna · CPI bazne godine / CPI te godine.",
        "explanation": "Izvoz 2018.: 99 · 100 / 105 = 94,3 mlrd EUR."
      },
      {
        "question": "Kako komentirati CPI (bazni indeks 2015 = 100)?",
        "answer": "CPI − 100 = % razlike cijena prema baznoj godini; za godišnju inflaciju računaj verižni indeks CPI.",
        "explanation": "CPI 2017. = 103: cijene 3 % više nego 2015."
      },
      {
        "question": "Apsolutni i relativni rast?",
        "answer": "Apsolutni = Y_kraj − Y_početak; relativni = (Y_kraj − Y_početak) / Y_početak · 100.",
        "explanation": "BDP 2010.–2019.: +476 mlrd EUR, +94,4 %."
      },
      {
        "question": "Prosječna godišnja stopa rasta — točno?",
        "answer": "Geometrijski: \\( \\left(\\sqrt[n]{Y_n / Y_0} - 1\\right) \\cdot 100 \\), n = broj godina razdoblja.",
        "explanation": "Dijeljenje ukupnog rasta brojem godina daje samo približnu vrijednost."
      },
      {
        "question": "Što se ocjenjuje u eseju?",
        "answer": "Razumijevanje sadržaja i ekonomsko zaključivanje — povezivanje pokazatelja i objašnjenje trenda, ne samo račun.",
        "explanation": "Esej nosi 3 %, piše se s 2. kolokvijem."
      }
    ],
    "quiz": [
      {
        "question": "Zemlja X: BDP 2015. = 850 mlrd EUR, 10,5 mil. stanovnika. BDP po stanovniku iznosi:",
        "options": ["8 095,24 EUR", "80,95 EUR", "809 523,81 EUR", "80 952,38 EUR"],
        "correct": 3
      },
      {
        "question": "Zemlja X: BDP 2015. = 850, 2019. = 980 mlrd EUR, stanovništvo stalno 10,5 mil. Rast BDP-a po stanovniku 2019./2015. iznosi:",
        "options": ["13,3 %", "115,3 %", "15,3 %", "3,8 %"],
        "correct": 2
      },
      {
        "question": "Zemlja X: izvoz 2014. = 78, BDP 2014. = 654 mlrd EUR. Udio izvoza u BDP-u je:",
        "options": ["10,9 %", "11,9 %", "8,4 %", "88,1 %"],
        "correct": 1
      },
      {
        "question": "Zemlja X: udio izvoza u BDP-u 2014. je 11,9 %, a 2018. (99 / 910) je 10,9 %. Komentar:",
        "options": ["Udio izvoza pada — trend nije optimalan", "Udio izvoza raste — trend je pozitivan", "Izvoz je apsolutno pao — trend negativan", "BDP je pao — udio izvoza je nebitan"],
        "correct": 0
      },
      {
        "question": "Zemlja X: izvoz 2011. = 72, 2012. = 83 mlrd EUR. Rast izvoza 2012./2011. je:",
        "options": ["11 %", "13,3 %", "86,7 %", "15,3 %"],
        "correct": 3
      },
      {
        "question": "Zemlja X: izvoz 2016. = 82, 2017. = 92 mlrd EUR. Rast izvoza 2017./2016. je:",
        "options": ["10,0 %", "10,9 %", "12,2 %", "15,0 %"],
        "correct": 2
      },
      {
        "question": "Zemlja X: izvoz 2017. = 92, bazna 2015. = 80. Rast izvoza prema baznoj godini je:",
        "options": ["12,2 %", "15 %", "13 %", "115 %"],
        "correct": 1
      },
      {
        "question": "Zemlja X: nominalni izvoz 2018. = 99 mlrd EUR, CPI 2018. = 105 (2015 = 100). Realni izvoz iznosi:",
        "options": ["94,3 mlrd EUR", "104,0 mlrd EUR", "99,0 mlrd EUR", "95,0 mlrd EUR"],
        "correct": 0
      },
      {
        "question": "Zemlja X: nominalni BDP 2018. = 910 mlrd EUR, CPI = 105 (2015 = 100). Realni BDP 2018. u cijenama 2015. je:",
        "options": ["955,5 mlrd EUR", "910,0 mlrd EUR", "805,0 mlrd EUR", "866,7 mlrd EUR"],
        "correct": 3
      },
      {
        "question": "Zemlja X: BDP 2010. = 504, 2019. = 980 mlrd EUR. Relativni rast BDP-a u razdoblju je:",
        "options": ["48,6 %", "194,4 %", "94,4 %", "476 %"],
        "correct": 2
      },
      {
        "question": "Zemlja X: CPI (2015 = 100) bio je 95 u 2011. i 103 u 2012. Rast cijena 2012. prema 2011. je:",
        "options": ["3 %", "8,4 %", "8 %", "7,8 %"],
        "correct": 1
      },
      {
        "question": "Esej, zemlja X (mil. kn): BDP 2015. = 339 696, 2016. = 351 169. Verižni indeks 2016. je:",
        "options": ["103,38", "96,73", "3,38", "110,38"],
        "correct": 0
      },
      {
        "question": "Esej, zemlja X (mil. kn): osobna potrošnja 2015. = 200 605, BDP = 339 696. Udio osobne potrošnje u BDP-u je:",
        "options": ["40,9 %", "169,3 %", "20,1 %", "59,1 %"],
        "correct": 3
      },
      {
        "question": "Esej, zemlja X (mil. kn): izvoz 2018. = 193 399, uvoz = 196 633. Saldo vanjske trgovine je:",
        "options": ["Suficit oko 3 235 mil. kn", "Deficit oko 746 mil. kn", "Deficit oko 3 235 mil. kn", "Ravnoteža"],
        "correct": 2
      }
    ],
    "fillBlanks": [
      {
        "sentence": "Izvoz zemlje X 2017. je 92, a u baznoj 2015. godini 80 mlrd EUR — bazni indeks izvoza 2017. iznosi _______.",
        "answer": "115",
        "hint": "92 / 80 · 100."
      },
      {
        "sentence": "Izvoz zemlje X 2016. je 82, a 2017. je 92 mlrd EUR — verižni indeks 2017. zaokružen na cijeli broj iznosi _______.",
        "answer": "112",
        "hint": "92 / 82 · 100."
      },
      {
        "sentence": "Zemlja X 2014.: izvoz 78, BDP 654 mlrd EUR — udio izvoza u BDP-u zaokružen na cijeli postotak iznosi _______ %.",
        "answer": "12",
        "hint": "78 / 654 · 100."
      },
      {
        "sentence": "Esej: osobna potrošnja 2015. je 200 605, a BDP 339 696 mil. kn — udio C u BDP-u zaokružen na cijeli postotak je _______ %.",
        "answer": "59",
        "hint": "Dio / cjelina · 100."
      }
    ],
    "learn": {
      "title": "Esej i Aktivnost 2 — kako izračunati i komentirati pokazatelje",
      "content":
        '<h3>Što se traži</h3>' +
        '<p>Uz 2. kolokvij pišu se <strong>Aktivnost 2</strong> (računski zadaci: trosektorski model, IS, LM, vanjskotrgovinski saldo — riješeni u kategorijama fiskalne politike, IS, LM i otvorene ekonomije) i <strong>esej</strong> (3 %): student treba pokazati poznavanje i sposobnost ekonomskog povezivanja i zaključivanja; ocjenjuje se <strong>razumijevanje sadržaja i ekonomsko zaključivanje</strong>. Ponoviti iz uvodnog predavanja: bazni i verižni indeksi, čitanje i komentiranje postotaka, stope rasta/pada.</p>' +
        '<div class="formula-box">\\[ \\text{verižni } V_t = \\frac{Y_t}{Y_{t-1}} \\cdot 100 \\qquad \\text{bazni } I_t = \\frac{Y_t}{Y_b} \\cdot 100 \\qquad \\text{stopa} = \\text{indeks} - 100 \\]' +
        '\\[ \\text{udio} = \\frac{\\text{dio}}{\\text{cjelina}} \\cdot 100 \\qquad \\text{realna vrijednost} = \\text{nominalna} \\cdot \\frac{CPI_{baza}}{CPI_t} \\qquad \\bar{r} = \\left(\\sqrt[n]{\\tfrac{Y_n}{Y_0}} - 1\\right) \\cdot 100 \\]</div>' +

        '<h4>Zadatak 4 — zemlja X (Priprema za 2. kolokvij), stanovništvo 10,5 mil.</h4>' +
        '<table>' +
        '<tr><th>Godina</th><th>BDP (mlrd EUR)</th><th>Izvoz (mlrd EUR)</th><th>CPI (2015 = 100)</th></tr>' +
        '<tr><td>2010.</td><td>504</td><td>56</td><td>92</td></tr>' +
        '<tr><td>2011.</td><td>620</td><td>72</td><td>95</td></tr>' +
        '<tr><td>2012.</td><td>754</td><td>83</td><td>103</td></tr>' +
        '<tr><td>2013.</td><td>745</td><td>98</td><td>101</td></tr>' +
        '<tr><td>2014.</td><td>654</td><td>78</td><td>98</td></tr>' +
        '<tr><td>2015.</td><td>850</td><td>80</td><td>100</td></tr>' +
        '<tr><td>2016.</td><td>952</td><td>82</td><td>97</td></tr>' +
        '<tr><td>2017.</td><td>889</td><td>92</td><td>103</td></tr>' +
        '<tr><td>2018.</td><td>910</td><td>99</td><td>105</td></tr>' +
        '<tr><td>2019.</td><td>980</td><td>100</td><td>105</td></tr>' +
        '</table>' +
        '<div class="example-box"><strong>a) BDP po stanovniku 2015. vs 2019.</strong><br>' +
        '• 2015.: \\( \\frac{850 \\cdot 10^9}{10{,}5 \\cdot 10^6} = \\frac{850\\,000}{10{,}5} = 80\\,952{,}38 \\) EUR<br>' +
        '• 2019.: \\( \\frac{980\\,000}{10{,}5} = 93\\,333{,}33 \\) EUR<br>' +
        '• rast: \\( \\frac{93\\,333{,}33 - 80\\,952{,}38}{80\\,952{,}38} \\cdot 100 = 15{,}3\\% \\) u 4 godine → pozitivan trend. Priprema daje prosjek \\( 15 / 4 = 3{,}75\\% \\) godišnje; točan geometrijski prosjek je \\( \\sqrt[4]{980/850} - 1 = 3{,}6\\% \\).</div>' +
        '<div class="example-box"><strong>b) Udio izvoza u BDP-u 2014. vs 2018.</strong><br>' +
        '• 2014.: \\( 78 / 654 \\cdot 100 = 11{,}9\\% \\) · 2018.: \\( 99 / 910 \\cdot 100 = 10{,}9\\% \\)<br>' +
        '• Izvoz je apsolutno porastao (78 → 99), ali sporije od BDP-a → udio pada → <strong>trend nije optimalan</strong> (poželjno je da E/BDP raste).</div>' +
        '<div class="example-box"><strong>c) Kretanje cijena 2012. i 2017.</strong><br>' +
        '• CPI 2012. = 103 → cijene 3 % više nego u baznoj 2015.; prema 2011. (95): \\( 103/95 = 1{,}084 \\to +8{,}4\\% \\) — visoka inflacija.<br>' +
        '• CPI 2017. = 103 → također 3 % iznad 2015.; prema 2016. (97): \\( 103/97 \\to +6{,}2\\% \\) — nakon deflacije 2016. (97) cijene su porasle.<br>' +
        '• Zanimljivo: 2013.–2016. CPI je ispod 103 (101, 98, 100, 97) → razdoblje pada cijena (deflacije) nakon 2012.</div>' +
        '<div class="example-box"><strong>d) Rast BDP-a 2010.–2019.:</strong> apsolutni \\( 980 - 504 = 476 \\) mlrd EUR; relativni \\( 476 / 504 \\cdot 100 = 94{,}4\\% \\) → BDP se gotovo udvostručio (nominalno!). Napomena: 2013. i 2014. BDP pada (754 → 745 → 654) — recesija, pa oporavak od 2015.</div>' +
        '<div class="example-box"><strong>e) Rast izvoza — verižno i prema baznoj godini</strong><br>' +
        '• 2012./2011.: \\( 83/72 = 1{,}153 \\to +15{,}3\\% \\) · 2017./2016.: \\( 92/82 = 1{,}122 \\to +12{,}2\\% \\)<br>' +
        '• prema baznoj 2015. (80): 2012.: \\( 83/80 \\to +3{,}75\\% \\); 2017.: \\( 92/80 \\to +15\\% \\)</div>' +
        '<div class="example-box"><strong>f) Realni BDP i realni izvoz 2018. (cijene 2015.)</strong><br>' +
        '• realni BDP: \\( 910 \\cdot \\frac{100}{105} = 866{,}7 \\) mlrd EUR → prema 2015. (850) realni rast samo 1,96 % (nominalni 7,1 %) — veći dio nominalnog rasta pojela je inflacija.<br>' +
        '• realni izvoz: \\( 99 \\cdot \\frac{100}{105} = 94{,}3 \\) mlrd EUR → prema 2015. (80) realni rast 17,9 %.</div>' +

        '<h4>Esej — tablica zemlje X 2015.–2019. (mil. kn)</h4>' +
        '<table>' +
        '<tr><th>Godina</th><th>C</th><th>G</th><th>I</th><th>E</th><th>U</th><th>BDP</th><th>Stan. (mil.)</th><th>CPI</th></tr>' +
        '<tr><td>2015.</td><td>200 605</td><td>68 310</td><td>70 035</td><td>157 550</td><td>156 804</td><td>339 696</td><td>4,238</td><td>100</td></tr>' +
        '<tr><td>2016.</td><td>204 610</td><td>68 777</td><td>73 858</td><td>167 273</td><td>163 349</td><td>351 169</td><td>4,174</td><td>99,5</td></tr>' +
        '<tr><td>2017.</td><td>212 840</td><td>71 545</td><td>79 770</td><td>183 319</td><td>181 048</td><td>366 426</td><td>4,125</td><td>98,9</td></tr>' +
        '<tr><td>2018.</td><td>222 830</td><td>74 481</td><td>88 889</td><td>193 399</td><td>196 633</td><td>382 965</td><td>4,089</td><td>101,1</td></tr>' +
        '<tr><td>2019.</td><td>232 506</td><td>78 601</td><td>91 233</td><td>204 633</td><td>206 871</td><td>400 102</td><td>4,067</td><td>101,5</td></tr>' +
        '</table>' +
        '<div class="example-box"><strong>Rješenja (list „rješenja”, preračunato):</strong><br>' +
        '<strong>1. Verižni indeksi BDP-a:</strong> 2016. 103,38 · 2017. 104,34 · 2018. 104,51 · 2019. 104,47 → BDP raste 3,4–4,5 % godišnje, pozitivan i stabilan trend.<br>' +
        '<strong>Ukupni rast 2015.–2019.:</strong> \\( (400\\,102 - 339\\,696) / 339\\,696 = 17{,}8\\% \\); prosječna godišnja stopa (geometrijski) \\( \\sqrt[4]{1{,}178} - 1 = 4{,}2\\% \\).<br>' +
        '<strong>Ukupan BDP 5 godina:</strong> 1 840 358 mil. kn; prosjek 368 071,65 mil. kn.<br>' +
        '<strong>BDP po stanovniku:</strong> 80 155 kn (2015.) → 98 378 kn (2019.) — raste brže od BDP-a jer broj stanovnika pada (4,238 → 4,067 mil.).<br>' +
        '<strong>2. Cijene (CPI 2015 = 100):</strong> 2016. −0,5 i 2017. −1,1 bod prema 2015. (blaga deflacija), 2018. +1,1 i 2019. +1,5 (blagi rast) — cijene su stabilne.<br>' +
        '<strong>3. Udio osobne potrošnje u BDP-u:</strong> 59,1 % (2015.) → 58,3 → 58,1 → 58,2 → 58,1 % (2019.) — stabilan, najveća komponenta BDP-a.<br>' +
        '<strong>4. Udio državne potrošnje:</strong> 20,1 % → 19,6 → 19,5 → 19,4 → 19,6 % — blago pada; G raste sporije od BDP-a.<br>' +
        '<strong>5. Vanjska trgovina:</strong> E − U: +746 (2015.), +3 924, +2 271, zatim −3 235 (2018.) i −2 238 (2019.) mil. kn — saldo prelazi iz pozitivnog u negativan; udio izvoza u BDP-u raste s 46,4 % na 51,1 %, ali udio uvoza brže (46,2 % → 51,7 %).<br>' +
        '<strong>Realni rast (dodatno):</strong> realni BDP 2019. \\( 400\\,102 / 1{,}015 = 394\\,189 \\) → realni rast 2015.–2019. 16,0 % — cijene su gotovo stabilne pa je realni rast blizu nominalnog.</div>' +
        '<div class="warning-box"><strong>Greške u rješenjima izvora:</strong> (1) list „rješenja” ukupni rast od 17,8 % naziva „prosječnom stopom kretanja” — to je <strong>ukupna</strong> stopa za razdoblje; prosječna godišnja je oko 4,2 %. (2) Prosjek BDP-a upisan je kao „368,087,65” — točno je <strong>368 071,65</strong> mil. kn. (3) Komentari zaokružuju 3,38 % na „3 %” i 4,34–4,51 % na „4 %” — u eseju piši jednu decimalu.</div>' +
        '<h4>Kako napisati komentar (obrazac)</h4>' +
        '<ol>' +
        '<li><strong>Brojka:</strong> „Udio izvoza u BDP-u smanjio se s 11,9 % (2014.) na 10,9 % (2018.).”</li>' +
        '<li><strong>Ocjena smjera:</strong> pozitivan / negativan trend u odnosu na cilj (E/BDP poželjno raste, U/BDP pada, CPI stabilan, BDP pc raste).</li>' +
        '<li><strong>Ekonomsko objašnjenje:</strong> zašto (izvoz raste sporije od BDP-a; inflacija „pojede” nominalni rast; pad stanovništva povećava BDP pc; robni deficit pokriva turizam…).</li>' +
        '<li><strong>Povezivanje s teorijom:</strong> multiplikator izvoza, VT bilanca i rast BDP-a, realno vs nominalno, fiskalna/monetarna politika.</li>' +
        '</ol>'
    }
  }
};

if (typeof window !== 'undefined') { window.macroeconomicsHrM2 = macroeconomicsHrM2; }
