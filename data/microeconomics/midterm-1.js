// ===== MICROECONOMICS — 1. KOLOKVIJ (K1) =====
// Pindyck & Rubinfeld, Microeconomics, 9th ed. — Chapters 1–7 (lectures L1–L6).
// K1/K2 granica iz službenog DINP rasporeda predavanja (L7 = 1. kolokvij).
//
// ⚠ PRVI KVANTITATIVNI PREDMET — koristi KaTeX (ADR-009). Konvencija (docs/architecture/CONTENT_SCHEMA.md):
//   inline  \( ... \)   (u JS stringu: "\\( ... \\)")
//   display \[ ... \] / $$ ... $$
//   Jedan `$` se NE koristi (valuta). LaTeX backslash u stringu = "\\".
//
// PILOT (2026-06-14): zasad samo kategorija `supplyAndDemand` (Ch 2) kao dokaz da KaTeX
// render radi u svim modovima. Ostatak K1 (preliminaries, consumerBehavior, demand,
// uncertainty, production, costOfProduction) dodaje se nakon pregleda pilota.

const microeconomicsM1 = {
  preliminaries: {
    id: "j2qpxe",
    name: 'Preliminaries',
    icon: 'fa-compass',
    color: '#38bdf8',
    shorts: [
        {
            "id": "prelim-scarcity",
            "title": "Scarcity and the economic way of thinking",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "What is economics?",
                    "subtitle": "Scarcity and efficiency",
                    "narration": "Economics is about choices. Let us see why every hotel, country and student has to make them."
                },
                {
                    "t": "pojam",
                    "term": "Economics",
                    "def": "The study of how societies use scarce resources to produce valuable goods and services and distribute them among people.",
                    "narration": "Economics studies how societies use scarce resources to produce goods and services and share them out."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Two key elements",
                    "items": [
                        "Scarcity: resources are limited",
                        "Efficiency: getting the most from them"
                    ],
                    "narration": "The two pillars are scarcity, because resources are limited, and efficiency, which means getting the most out of them."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three questions every economy answers",
                    "items": [
                        "What to produce",
                        "How to produce it",
                        "For whom to produce it"
                    ],
                    "narration": "Every economy must answer three questions: what to produce, how to produce it, and for whom."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "A hotel owner chooses",
                    "tekst": "One building, many uses: rooms, a restaurant or a conference hall.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "zgrada",
                            "natpis": "HOTEL"
                        }
                    ],
                    "narration": "A hotel owner has limited space and money. Rooms, restaurant or conference hall? Scarcity forces a choice."
                },
                {
                    "t": "pitanje",
                    "question": "Which two ideas are the pillars of economics?",
                    "options": [
                        "Inflation and profit",
                        "Scarcity and efficiency",
                        "Supply and tax",
                        "Rent and wages"
                    ],
                    "correct": 1,
                    "explain": "Resources are limited, scarcity, and we want the most from them, efficiency.",
                    "narration": "Which two ideas are the pillars of economics?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Scarcity means limited resources",
                        "Efficiency means getting the most",
                        "Three questions: what, how, for whom"
                    ],
                    "narration": "In short: scarcity forces choices, efficiency guides them, and every economy asks what, how and for whom."
                }
            ]
        },
        {
            "id": "prelim-ppf",
            "title": "The production-possibility frontier",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The PPF",
                    "subtitle": "What an economy can produce",
                    "narration": "The production possibility frontier shows the limits of what an economy can produce."
                },
                {
                    "t": "pojam",
                    "term": "Production-possibility frontier",
                    "def": "Shows the maximum output of two goods an economy can produce with its given technology and inputs of land, labor and capital.",
                    "narration": "The PPF shows the maximum output of two goods that an economy can make with its technology and inputs."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Where is the point?",
                    "items": [
                        "On the frontier: productively efficient",
                        "Inside: inefficient, idle resources",
                        "Outside: currently unattainable"
                    ],
                    "narration": "A point on the frontier is productively efficient. Inside means idle resources. Outside is not reachable today."
                },
                {
                    "t": "pojam",
                    "term": "Opportunity cost",
                    "def": "The other good given up. Because resources are not equally good at everything, it rises as you specialize, so the frontier bows outward.",
                    "narration": "Opportunity cost is the other good you give up. It rises as you specialize, which is why the frontier bows outward."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Growth",
                    "tekst": "More inputs or better technology shift the whole PPF outward.",
                    "likovi": [
                        {
                            "lik": "profesorica",
                            "poza": "pokazuje",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "PPF"
                        }
                    ],
                    "narration": "More inputs or better technology shift the whole frontier outward, so the economy can produce more of both goods."
                },
                {
                    "t": "pitanje",
                    "question": "What shifts the whole PPF outward?",
                    "options": [
                        "A move along the frontier",
                        "Idle resources",
                        "More inputs or better technology",
                        "A higher nominal price"
                    ],
                    "correct": 2,
                    "explain": "Growth from more inputs or better technology shifts the entire frontier outward.",
                    "narration": "What shifts the whole PPF outward?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "On the frontier means efficient",
                        "Opportunity cost rises as you specialize",
                        "Growth shifts the PPF outward"
                    ],
                    "narration": "To remember: points on the frontier are efficient, opportunity cost rises with specialization, and growth shifts the frontier outward."
                }
            ]
        },
        {
            "id": "prelim-prices",
            "title": "Positive, normative and real prices",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Thinking like an economist",
                    "subtitle": "Facts, opinions and prices",
                    "narration": "Economists separate facts from opinions and compare prices carefully across years."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Positive",
                        "title": "What is",
                        "text": "Describes facts that can be tested."
                    },
                    "right": {
                        "label": "Normative",
                        "title": "What ought to be",
                        "text": "Expresses value judgments."
                    },
                    "narration": "Positive economics describes what is and can be tested. Normative economics says what ought to be and is a value judgment."
                },
                {
                    "t": "pitanje",
                    "question": "Which statement is normative?",
                    "options": [
                        "A carbon tax cuts emissions",
                        "We should tax carbon",
                        "Emissions fell last year",
                        "Taxes raise revenue"
                    ],
                    "correct": 1,
                    "explain": "The word should expresses a value judgment, so it is normative. The others are testable facts.",
                    "narration": "Which statement is normative?"
                },
                {
                    "t": "pojam",
                    "term": "Real vs. nominal price",
                    "def": "A nominal price is measured in current money. A real price is adjusted for inflation so prices can be compared across years.",
                    "narration": "A nominal price is in current money. A real price is adjusted for inflation so you can compare across years."
                },
                {
                    "t": "formula",
                    "latex": "\\text{Real price} = \\text{Nominal price} \\times \\frac{\\text{CPI}_{base}}{\\text{CPI}_{current}}",
                    "label": "Adjusting for inflation",
                    "example": "Use the price index of the base year over the current year",
                    "narration": "Real price equals the nominal price times the base year C P I divided by the current C P I."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Room rates over time",
                    "tekst": "A room rate of 100 today is not the same as 100 ten years ago.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "racun",
                            "natpis": "RATE"
                        },
                        {
                            "p": "graf",
                            "natpis": "CPI"
                        }
                    ],
                    "narration": "A hotel room rate in nominal terms can rise while the real price falls. Inflation adjustment tells the true story."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Positive describes, normative judges",
                        "Real price is adjusted for inflation",
                        "Compare years with the price index"
                    ],
                    "narration": "In short: positive describes, normative judges, and real prices let us compare across years."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "qzfsgi",
        question: 'What is economics, and what are its two key elements?',
        answer: 'Economics is the study of how societies use scarce resources to produce valuable goods and services and distribute them among different people.\nThe two key elements are:\n• Scarcity — resources are limited\n• Efficiency — using those resources to get the most value'
      },
      {
        id: "5kqpqx",
        question: 'What are the three problems of economic organization?',
        answer: '1. WHAT goods are produced (and in what quantities)\n2. HOW goods are produced (with which resources/technology)\n3. FOR WHOM goods are produced (who gets them)'
      },
      {
        id: "45h9xe",
        question: 'Positive vs. normative economics — what is the difference?',
        answer: 'Positive economics describes the FACTS of the economy ("a higher minimum wage raises unemployment among the young").\nNormative economics involves VALUE JUDGMENTS — what ought to be ("taxes should be progressive").',
        explanation: 'Positive = is; normative = ought.'
      },
      {
        id: "4xfyyr",
        question: 'How do microeconomics and macroeconomics differ?',
        answer: 'Microeconomics studies the behavior of individual economic units — consumers, firms, workers, investors — and how prices allocate scarce resources.\nMacroeconomics studies the economy as a whole (growth, inflation, unemployment, business cycles).',
        explanation: 'Adam Smith → micro (the "invisible hand"); Keynes → macro.'
      },
      {
        id: "wmqmmt",
        question: 'What are inputs, outputs, and the factors of production?',
        answer: 'Inputs are commodities/services used to produce things; outputs are the goods/services that result.\nThe three factors of production are:\n• Land (natural resources)\n• Labor\n• Capital'
      },
      {
        id: "2pmj3u",
        question: 'What is the production-possibility frontier (PPF)?',
        answer: 'The PPF shows the maximum quantity of goods an economy can efficiently produce given its technology and available inputs.\n• On the frontier → efficient\n• Inside → inefficient (idle resources)\n• Outside → currently unattainable'
      },
      {
        id: "1neroq",
        question: 'How does the PPF illustrate opportunity cost?',
        answer: 'Along the frontier, producing more of one good means giving up some of the other. The opportunity cost is the amount of the OTHER good sacrificed — shown by the (magnitude of the) slope of the PPF.',
        explanation: 'The PPF bows outward → rising opportunity cost.'
      },
      {
        id: "ctg07n",
        question: 'What causes the PPF to shift outward?',
        answer: 'Economic growth: more inputs (labor, capital, resources) or better technology. Investing in capital goods today (sacrificing current consumption) shifts the future PPF outward.'
      },
      {
        id: "od7att",
        question: 'What is productive efficiency?',
        answer: 'An economy is productively efficient when it cannot produce more of one good without producing less of another — i.e. it operates ON its production-possibility frontier.'
      },
      {
        id: "bcq3cd",
        question: 'Real vs. nominal prices — what is the difference?',
        answer: 'The nominal price is a good’s absolute price in current dollars. The real price is the price relative to an aggregate measure of prices (corrected for inflation), so values from different years can be compared:\n\\( \\text{Real price} = \\text{Nominal price}\\times\\dfrac{\\text{CPI}_{\\text{base}}}{\\text{CPI}_{\\text{current}}} \\)'
      },
      {
        id: "8ogz3s",
        question: 'What is a market, and what is arbitrage?',
        answer: 'A market is a collection of buyers and sellers that, through their interaction, determine the price of a good. The EXTENT of a market is its boundaries (geographic and by product range).\nArbitrage is buying at a low price in one place and selling at a higher price in another.'
      },
      {
        id: "h3isik",
        question: 'What is the difference between a theory and a model in economics?',
        answer: 'A theory explains observed phenomena using a set of basic rules and assumptions. A model is a mathematical representation (of a firm, market, etc.) based on that theory. No theory is perfectly correct — it is judged by its predictions.'
      }
    ],

    quiz: [
      {
        id: "sitq4d",
        question: 'The two key elements of economics are scarcity and:',
        options: ['Inflation', 'Efficiency', 'Equality', 'Profit'],
        correct: 1
      },
      {
        id: "3crfoe",
        question: '"Taxes should be progressive" is an example of:',
        options: ['Positive economics', 'Normative economics', 'A production function', 'Arbitrage'],
        correct: 1
      },
      {
        id: "ippf2c",
        question: 'A point INSIDE the production-possibility frontier indicates:',
        options: ['Maximum efficiency', 'Inefficiency (idle resources)', 'An unattainable output', 'Constant returns to scale'],
        correct: 1
      },
      {
        id: "s29azx",
        question: 'Moving along the PPF, producing more of one good requires:',
        options: ['Producing more of the other good too', 'Giving up some of the other good (opportunity cost)', 'A fall in technology', 'No trade-off at all'],
        correct: 1
      },
      {
        id: "u0e9m2",
        question: 'Microeconomics primarily studies:',
        options: ['National unemployment and inflation', 'The behavior of individual consumers and firms', 'The overall business cycle', 'Government budget deficits'],
        correct: 1
      },
      {
        id: "dkb8qa",
        question: 'The PPF shifts OUTWARD when:',
        options: ['Tastes change', 'Technology improves or inputs increase', 'Prices rise', 'The good becomes inferior'],
        correct: 1
      },
      {
        id: "k1fx0a",
        question: 'Land, labor, and capital are known as:',
        options: ['Outputs', 'Factors of production', 'Normative goods', 'Sunk costs'],
        correct: 1
      },
      {
        id: "dpkbk8",
        question: 'The "invisible hand" of the market is a concept associated with:',
        options: ['John Maynard Keynes', 'Adam Smith', 'David Ricardo', 'Karl Marx'],
        correct: 1
      },
      {
        id: "x7z1li",
        question: 'A real price is a nominal price adjusted for:',
        options: ['Taxes', 'Inflation', 'Quantity', 'Opportunity cost'],
        correct: 1
      },
      {
        id: "g2wk4s",
        question: 'The three problems of economic organization are what, how, and:',
        options: ['When', 'For whom', 'Why', 'How much'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "86z69l",
        sentence: 'Economics is the study of how societies use _______ resources to produce and distribute goods.',
        answer: 'scarce'
      },
      {
        id: "yt2ybg",
        sentence: 'A value judgment such as "inflation is worse than unemployment" is _______ economics.',
        answer: 'normative',
        hint: 'The opposite of positive.'
      },
      {
        id: "b5ja3v",
        sentence: 'A point inside the production-possibility frontier is _______.',
        answer: 'inefficient',
        hint: 'Some resources are idle.'
      },
      {
        id: "7bvomm",
        sentence: 'On the PPF, the opportunity cost of more of one good is the amount of the _______ good given up.',
        answer: 'other'
      },
      {
        id: "95u7de",
        sentence: '_______ deals with the behavior of individual consumers and firms.',
        answer: 'microeconomics'
      },
      {
        id: "qhufr8",
        sentence: 'The three factors of production are land, labor and _______.',
        answer: 'capital'
      },
      {
        id: "kuyy2t",
        sentence: 'A price corrected for inflation is called a _______ price.',
        answer: 'real'
      },
      {
        id: "s8fpie",
        sentence: 'Buying cheaply in one market and reselling at a higher price in another is _______.',
        answer: 'arbitrage'
      }
    ],

    learn: {
      id: "va6kej",
      content:
        '<h3>Preliminaries — the economic way of thinking</h3>' +
        '<p><strong>Economics</strong> studies how societies use <span class="highlight">scarce</span> resources to produce valuable goods and services and distribute them among people. Its two pillars are <strong>scarcity</strong> (resources are limited) and <strong>efficiency</strong> (getting the most from them). Every economy must answer three questions: <strong>what</strong> to produce, <strong>how</strong>, and <strong>for whom</strong>.</p>' +

        '<div class="tip-box">' +
        '<h4>Positive vs. normative</h4>' +
        '<p><strong>Positive</strong> economics describes what <em>is</em> (testable facts). <strong>Normative</strong> economics expresses what <em>ought</em> to be (value judgments). "A carbon tax cuts emissions" is positive; "we should tax carbon" is normative.</p>' +
        '</div>' +

        '<h4>Production-possibility frontier (PPF)</h4>' +
        '<p>The PPF shows the maximum output of two goods an economy can produce with its given technology and inputs (land, labor, capital).</p>' +
        '<ul>' +
        '<li><strong>On</strong> the frontier → productively efficient</li>' +
        '<li><strong>Inside</strong> → inefficient (idle resources)</li>' +
        '<li><strong>Outside</strong> → currently unattainable</li>' +
        '</ul>' +
        '<p>Because resources are not equally good at everything, the frontier bows outward, so the <strong>opportunity cost</strong> — the other good given up — rises as you specialize. Growth (more inputs or better technology) shifts the whole PPF outward.</p>' +

        '<h4>Markets and prices</h4>' +
        '<p>A <strong>market</strong> is the buyers and sellers whose interaction sets a good’s price. <strong>Arbitrage</strong> (buy low here, sell high there) tends to equalize prices within a market. To compare prices across years we adjust for inflation:</p>' +
        '<div class="formula-box">\\[ \\text{Real price} = \\text{Nominal price}\\times\\frac{\\text{CPI}_{\\text{base}}}{\\text{CPI}_{\\text{current}}} \\]</div>' +
        '<p class="highlight">Microeconomics is about individual units (consumers, firms, workers) and how prices allocate scarce resources — much of it is about limits, and making the most of them.</p>',
      image: null
    }
  },

  supplyAndDemand: {
    id: "otrrwh",
    name: 'The Basics of Supply & Demand',
    icon: 'fa-scale-balanced',
    color: '#0ea5e9',
    shorts: [
        {
            "id": "sd-curves",
            "title": "Demand, supply and equilibrium",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Supply and demand",
                    "subtitle": "Where the market settles",
                    "narration": "Let us see how a market finds its price, using a hotel in the high season."
                },
                {
                    "t": "pojam",
                    "term": "Demand",
                    "def": "How much of a good buyers will purchase at each price, other things equal. Quantity demanded rises as price falls.",
                    "narration": "Demand says how much buyers purchase at each price. When price falls, quantity demanded rises."
                },
                {
                    "t": "pojam",
                    "term": "Equilibrium",
                    "def": "The market-clearing price where quantity demanded equals quantity supplied. Above it there is a surplus, below it a shortage.",
                    "narration": "Equilibrium is the price where quantity demanded equals quantity supplied. Above it you get a surplus, below it a shortage."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Season price",
                    "tekst": "Too many empty rooms means the price is too high; a full house means it is too low.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "DEMAND"
                        }
                    ],
                    "narration": "If a hotel has empty rooms, its price is above equilibrium. If it is always full and turns people away, the price is too low."
                },
                {
                    "t": "pitanje",
                    "question": "If demand rises and supply stays the same, what happens?",
                    "options": [
                        "Price falls",
                        "Price and quantity both rise",
                        "Price rises, quantity falls",
                        "Nothing changes"
                    ],
                    "correct": 1,
                    "explain": "A rightward shift of demand raises both the equilibrium price and the quantity.",
                    "narration": "If demand rises and supply stays the same, what happens?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Equilibrium means Qd equals Qs",
                        "Above it: surplus, below it: shortage",
                        "Demand up raises price and quantity"
                    ],
                    "narration": "To sum up: equilibrium clears the market, a surplus pushes price down, a shortage pushes it up."
                }
            ]
        },
        {
            "id": "sd-shift",
            "title": "Movement along vs. shift of a curve",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The number one exam trap",
                    "subtitle": "Movement or shift?",
                    "narration": "The most common exam mistake: mixing up a movement along a curve with a shift of the curve."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Movement",
                        "title": "Own price changes",
                        "text": "The good's own price changes, so we move along the same curve."
                    },
                    "right": {
                        "label": "Shift",
                        "title": "Anything else changes",
                        "text": "Income, related prices, tastes, technology or taxes move the whole curve."
                    },
                    "narration": "Only the good's own price causes a movement. Any other factor shifts the whole curve."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Shifters of demand and supply",
                    "items": [
                        "Income and prices of related goods",
                        "Tastes and expectations",
                        "Technology and input costs",
                        "Taxes and subsidies"
                    ],
                    "narration": "Income, related prices, tastes, technology and taxes all shift curves."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "A tourist boom",
                    "tekst": "More tourists arrive; the demand for hotel rooms moves.",
                    "likovi": [
                        {
                            "lik": "turistkinja",
                            "poza": "mase",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kutije",
                            "natpis": "ROOMS"
                        }
                    ],
                    "narration": "When more tourists arrive, demand for hotel rooms shifts to the right. The price did not cause it, so it is a shift."
                },
                {
                    "t": "pitanje",
                    "question": "A rise in consumers' income does what to the demand curve of a normal good?",
                    "options": [
                        "Moves along it",
                        "Shifts it",
                        "Nothing",
                        "Flattens supply"
                    ],
                    "correct": 1,
                    "explain": "Income is a factor other than the good's own price, so the whole curve shifts.",
                    "narration": "A rise in consumers income does what to the demand curve of a normal good?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Own price change is a movement",
                        "Any other factor is a shift",
                        "Do not mix them up"
                    ],
                    "narration": "In short: own price means movement, anything else means shift."
                }
            ]
        },
        {
            "id": "sd-elasticity",
            "title": "Price elasticity of demand",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Elasticity",
                    "subtitle": "How sensitive is demand to price?",
                    "narration": "Elasticity tells us how strongly buyers react when the price changes."
                },
                {
                    "t": "formula",
                    "latex": "E_p = \\frac{\\%\\Delta Q}{\\%\\Delta P}",
                    "label": "Price elasticity of demand",
                    "example": "Usually negative, so we quote the absolute value",
                    "narration": "The price elasticity of demand is the percentage change in quantity divided by the percentage change in price."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Reading the absolute value",
                    "items": [
                        "Greater than 1: elastic",
                        "Less than 1: inelastic",
                        "Equal to 1: unit elastic"
                    ],
                    "narration": "If the absolute value is above one, demand is elastic. Below one is inelastic. Exactly one is unit elastic."
                },
                {
                    "t": "formula",
                    "latex": "E_p = \\frac{-40\\%}{20\\%} = -2",
                    "label": "Midpoint example",
                    "example": "Price 90 to 110, quantity 240 to 160",
                    "narration": "Price rises from ninety to one hundred ten and quantity falls from two hundred forty to one hundred sixty. The midpoint changes are twenty per cent and minus forty per cent, so elasticity is minus two."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Elastic",
                        "title": "Cut price, revenue up",
                        "text": "Buyers react strongly to price changes."
                    },
                    "right": {
                        "label": "Inelastic",
                        "title": "Cut price, revenue down",
                        "text": "Buyers hardly react to price changes."
                    },
                    "narration": "If demand is elastic, a price cut raises revenue. If it is inelastic, a price cut lowers revenue."
                },
                {
                    "t": "pitanje",
                    "question": "Absolute elasticity is 2. What does a 1% price rise do to quantity?",
                    "options": [
                        "Cuts it by about 0.5%",
                        "Cuts it by about 2%",
                        "Raises it by 2%",
                        "No change"
                    ],
                    "correct": 1,
                    "explain": "An elasticity of 2 in absolute value means quantity falls about 2% for each 1% price rise.",
                    "narration": "Absolute elasticity is 2. What does a one per cent price rise do to quantity?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Elasticity equals percent change in Q over percent change in P",
                        "Midpoint method gives the same answer both ways",
                        "Elastic: price cut raises revenue"
                    ],
                    "narration": "In short: compute the percentages from midpoints, then compare the absolute value with one."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "al8xpd",
        question: 'What is a demand schedule, and why does the demand curve slope downward?',
        answer: 'A demand schedule is the relationship between a good’s market price and the quantity buyers demand, holding other things constant; its graph is the demand curve.\nIt slopes downward (the law of downward-sloping demand) for two reasons:\n• the substitution effect\n• the income effect',
        explanation: 'Market demand is found by adding the quantities demanded by all individuals at each price.'
      },
      {
        id: "kckma3",
        question: 'Movement ALONG the demand curve vs. a SHIFT of the demand curve — what triggers each?',
        answer: 'A change in the good’s OWN price → a movement along the curve (a change in quantity demanded).\nA change in ANY OTHER factor (income, prices of related goods, tastes…) → a shift of the whole curve (a change in demand).',
        explanation: 'Mixing up the two is the most common exam mistake.'
      },
      {
        id: "w2mfub",
        question: 'Which factors SHIFT the demand curve (besides the good’s own price)?',
        answer: '• Average income\n• Size of the market (number of buyers)\n• Prices & availability of related goods (substitutes / complements)\n• Tastes and preferences\n• Special / expectational influences'
      },
      {
        id: "yqp16v",
        question: 'Which forces SHIFT the supply curve (besides the good’s own price)?',
        answer: '• Cost of production\n• Prices of inputs (labor, energy, machinery)\n• Technology (lowers inputs needed per unit)\n• Prices of related (substitute) outputs\n• Government policy (taxes, regulation)\n• Special influences (e.g. weather)'
      },
      {
        id: "3gtpng",
        question: 'What is market equilibrium?',
        answer: 'The price and quantity at which the forces of supply and demand are in balance. At the equilibrium (market-clearing) price, quantity demanded equals quantity supplied: \\(Q_d = Q_s\\).',
        explanation: 'Above equilibrium → surplus (excess supply); below it → shortage (excess demand).'
      },
      {
        id: "0oud83",
        question: 'If DEMAND rises (curve shifts right), what happens to equilibrium price and quantity?',
        answer: 'Both rise: equilibrium price ↑ and equilibrium quantity ↑.',
        explanation: 'Demand falls → both ↓. Supply rises → price ↓, quantity ↑. Supply falls → price ↑, quantity ↓.'
      },
      {
        id: "ysfzvk",
        question: 'Define the price elasticity of demand and give its formula.',
        answer: 'The percentage change in quantity demanded resulting from a 1% change in price:\n\\(E_p = \\dfrac{\\%\\Delta Q}{\\%\\Delta P} = \\dfrac{P}{Q}\\cdot\\dfrac{\\Delta Q}{\\Delta P}\\).\nIt is normally negative; we usually report its absolute value.'
      },
      {
        id: "t3n66q",
        question: 'How do you classify demand as elastic, inelastic, or unit elastic from \\(E_p\\)?',
        answer: '• \\(|E_p| > 1\\) → elastic (quantity very responsive)\n• \\(|E_p| < 1\\) → inelastic (quantity barely responds)\n• \\(|E_p| = 1\\) → unit elastic'
      },
      {
        id: "urz8p4",
        question: 'What is the arc (midpoint) elasticity formula, and why use it?',
        answer: '\\(E_p = \\dfrac{\\Delta Q \\,/\\, \\tfrac{Q_1+Q_2}{2}}{\\Delta P \\,/\\, \\tfrac{P_1+P_2}{2}}\\).\nIt uses the AVERAGE of the two prices and quantities as the base, so you get the same elasticity whether price rises or falls between the two points.'
      },
      {
        id: "gruckq",
        question: 'Is the slope of a demand curve the same as its elasticity?',
        answer: 'No. Slope \\(=\\Delta P/\\Delta Q\\) is constant on a straight line, but elasticity \\(=\\dfrac{P}{Q}\\cdot\\dfrac{\\Delta Q}{\\Delta P}\\) varies along it: demand is elastic near the top (high \\(P\\), low \\(Q\\)) and inelastic near the bottom.',
        explanation: '"Slope ≠ elasticity" is a classic trap.'
      },
      {
        id: "486za3",
        question: 'Define income elasticity of demand.',
        answer: 'The percentage change in quantity demanded resulting from a 1% increase in income:\n\\(E_I = \\dfrac{\\%\\Delta Q}{\\%\\Delta I}\\).\n\\(E_I > 0\\) → normal good; \\(E_I < 0\\) → inferior good.'
      },
      {
        id: "8vi19z",
        question: 'Define cross-price elasticity of demand.',
        answer: 'The percentage change in quantity demanded of good A from a 1% increase in the price of good B:\n\\(E_{Q_A P_B} = \\dfrac{\\%\\Delta Q_A}{\\%\\Delta P_B}\\).\nPositive → substitutes; negative → complements.'
      },
      {
        id: "tjsdwv",
        question: 'How does price elasticity relate to total revenue?',
        answer: 'Revenue is \\(R = P \\times Q\\). If demand is elastic (\\(|E_p|>1\\)), a price cut RAISES revenue; if inelastic (\\(|E_p|<1\\)), a price cut LOWERS revenue; if unit elastic, revenue is unchanged.'
      },
      {
        id: "xwabi5",
        question: 'What are completely inelastic and infinitely elastic demand?',
        answer: 'Completely (perfectly) inelastic: \\(E_p = 0\\) → a vertical demand curve (quantity fixed regardless of price).\nInfinitely (perfectly) elastic: \\(E_p = \\infty\\) → a horizontal demand curve (any quantity at a single price).'
      }
    ],

    quiz: [
      {
        id: "5389qk",
        question: 'A change in the price of the good itself causes:',
        options: ['A shift of the demand curve', 'A movement along the demand curve', 'A change in tastes', 'A shift of the supply curve'],
        correct: 1
      },
      {
        id: "70fihk",
        question: 'Which of the following SHIFTS the demand curve rather than causing a movement along it?',
        options: ['The good’s own price', 'Consumers’ average income', 'The quantity demanded', 'The equilibrium price'],
        correct: 1
      },
      {
        id: "1lewqk",
        question: 'At a price ABOVE the equilibrium price, the market has:',
        options: ['A shortage', 'A surplus', 'Exact equilibrium', 'Infinitely elastic demand'],
        correct: 1
      },
      {
        id: "aye74t",
        question: 'Price rises from 90 to 110 while quantity falls from 240 to 160. Using the midpoint method, \\(|E_p|\\) equals:',
        options: ['0.5', '1', '2', '4'],
        correct: 2
      },
      {
        id: "p1gmav",
        question: 'If \\(|E_p| = 0.4\\), demand is:',
        options: ['Elastic', 'Inelastic', 'Unit elastic', 'Perfectly elastic'],
        correct: 1
      },
      {
        id: "ngi781",
        question: 'For a good with elastic demand, a price INCREASE will:',
        options: ['Increase total revenue', 'Decrease total revenue', 'Leave total revenue unchanged', 'Always increase quantity sold'],
        correct: 1
      },
      {
        id: "kaeziv",
        question: 'A POSITIVE cross-price elasticity between goods A and B means they are:',
        options: ['Complements', 'Substitutes', 'Both inferior goods', 'Unrelated'],
        correct: 1
      },
      {
        id: "croo8s",
        question: 'A good whose quantity demanded FALLS when income rises has:',
        options: ['Positive income elasticity (normal good)', 'Negative income elasticity (inferior good)', 'Zero cross-price elasticity', 'Unit price elasticity'],
        correct: 1
      },
      {
        id: "ed4yx7",
        question: 'A perfectly inelastic demand curve is:',
        options: ['Horizontal', 'Vertical', 'Upward sloping', 'Unit elastic everywhere'],
        correct: 1
      },
      {
        id: "5ti0nd",
        question: 'Along a straight-line (linear) demand curve, elasticity:',
        options: ['Is constant and equals the slope', 'Varies — elastic at the top, inelastic at the bottom', 'Is always exactly 1', 'Is always infinite'],
        correct: 1
      },
      {
        id: "alq6b0",
        question: 'A technological advance in producing a good will:',
        options: ['Shift the supply curve left', 'Shift the supply curve right', 'Cause a movement along the supply curve', 'Shift the demand curve right'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "05zee9",
        sentence: 'At the market-clearing price, quantity demanded equals quantity _______ (\\(Q_d = Q_s\\)).',
        answer: 'supplied',
        hint: 'The two forces are in balance.'
      },
      {
        id: "wpj13l",
        sentence: 'A change in a good’s OWN price causes a _______ along the demand curve.',
        answer: 'movement',
        hint: 'Not a shift.'
      },
      {
        id: "wo5afo",
        sentence: 'If \\(|E_p| > 1\\), demand is said to be _______.',
        answer: 'elastic',
        hint: 'Quantity is very responsive to price.'
      },
      {
        id: "vmkc74",
        sentence: 'If \\(|E_p| < 1\\), demand is _______.',
        answer: 'inelastic',
        hint: 'Quantity barely responds.'
      },
      {
        id: "xqeb9c",
        sentence: 'Two goods with a POSITIVE cross-price elasticity are _______.',
        answer: 'substitutes',
        hint: 'e.g. tea and coffee.'
      },
      {
        id: "p12pul",
        sentence: 'A good whose demand falls as income rises has negative income elasticity and is called an _______ good.',
        answer: 'inferior'
      },
      {
        id: "n7xehg",
        sentence: 'When demand is inelastic, a price increase will _______ total revenue.',
        answer: 'increase',
        hint: '\\(R = P \\times Q\\).'
      },
      {
        id: "w8nz6k",
        sentence: 'A vertical demand curve represents perfectly _______ demand.',
        answer: 'inelastic'
      },
      {
        id: "7mfegi",
        sentence: 'Above the equilibrium price the market has an excess of supply, i.e. a _______.',
        answer: 'surplus'
      }
    ],

    learn: {
      id: "cry1zh",
      content:
        '<h3>The Basics of Supply &amp; Demand</h3>' +
        '<p><strong>Demand</strong> describes how much of a good buyers will purchase at each price, other things equal. The <em>law of downward-sloping demand</em> says quantity demanded rises as price falls, driven by the <span class="highlight">substitution effect</span> and the <span class="highlight">income effect</span>. <strong>Supply</strong> describes how much producers are willing to sell at each price. Either schedule can <em>shift</em> when something other than the good’s own price changes.</p>' +

        '<div class="tip-box">' +
        '<h4>Movement vs. shift — the #1 exam trap</h4>' +
        '<p>A change in the good’s <strong>own price</strong> → a <strong>movement along</strong> the curve. A change in <strong>any other factor</strong> (income, prices of related goods, tastes, technology, taxes…) → a <strong>shift</strong> of the whole curve.</p>' +
        '</div>' +

        '<h4>Market equilibrium</h4>' +
        '<p>Equilibrium is the price and quantity where supply and demand balance — the <strong>market-clearing price</strong>, where</p>' +
        '<div class="formula-box">\\[ Q_d = Q_s \\]</div>' +
        '<p>Above the equilibrium price there is a <strong>surplus</strong> (excess supply); below it, a <strong>shortage</strong> (excess demand). If demand rises, both equilibrium price and quantity rise; if supply rises, price falls but quantity rises.</p>' +

        '<h4>Price elasticity of demand</h4>' +
        '<p>Elasticity is the percentage change in one variable caused by a 1% change in another. The <strong>price elasticity of demand</strong> is</p>' +
        '<div class="formula-box">\\[ E_p = \\frac{\\%\\Delta Q}{\\%\\Delta P} = \\frac{\\Delta Q / Q}{\\Delta P / P} = \\frac{P}{Q}\\cdot\\frac{\\Delta Q}{\\Delta P} \\]</div>' +
        '<p>It is normally negative (price up, quantity down); we usually quote its absolute value \\(|E_p|\\):</p>' +
        '<ul>' +
        '<li>\\(|E_p| > 1\\) → <strong>elastic</strong> (quantity very responsive)</li>' +
        '<li>\\(|E_p| < 1\\) → <strong>inelastic</strong></li>' +
        '<li>\\(|E_p| = 1\\) → <strong>unit elastic</strong></li>' +
        '</ul>' +
        '<p>To get the same answer whether price rises or falls between two points, use the <strong>arc (midpoint)</strong> formula, which takes the averages as the base:</p>' +
        '<div class="formula-box">\\[ E_p = \\frac{\\Delta Q \\,/\\, \\tfrac{Q_1 + Q_2}{2}}{\\Delta P \\,/\\, \\tfrac{P_1 + P_2}{2}} \\]</div>' +

        '<div class="example-box">' +
        '<h4>Worked example — midpoint method</h4>' +
        '<p>Price rises from \\(P_1 = 90\\) to \\(P_2 = 110\\); quantity falls from \\(Q_1 = 240\\) to \\(Q_2 = 160\\).</p>' +
        '<p><strong>Step 1 — changes:</strong> \\(\\Delta P = 110 - 90 = 20\\), \\(\\Delta Q = 160 - 240 = -80\\).</p>' +
        '<p><strong>Step 2 — percentages off the midpoints</strong> (\\(\\bar P = 100\\), \\(\\bar Q = 200\\)):</p>' +
        '<div class="formula-box">\\[ \\%\\Delta P = \\frac{20}{100} = 20\\%, \\qquad \\%\\Delta Q = \\frac{-80}{200} = -40\\% \\]</div>' +
        '<p><strong>Step 3 — divide:</strong></p>' +
        '<div class="formula-box">\\[ E_p = \\frac{-40\\%}{20\\%} = -2 \\quad\\Rightarrow\\quad |E_p| = 2 \\]</div>' +
        '<p>Demand here is <strong>elastic</strong>: a 1% price rise cuts quantity by about 2%.</p>' +
        '</div>' +

        '<h4>Income and cross-price elasticities</h4>' +
        '<p><strong>Income elasticity</strong> measures responsiveness to income:</p>' +
        '<div class="formula-box">\\[ E_I = \\frac{\\%\\Delta Q}{\\%\\Delta I} \\]</div>' +
        '<p>\\(E_I > 0\\) → normal good; \\(E_I < 0\\) → inferior good. <strong>Cross-price elasticity</strong> measures the response of good A to the price of good B:</p>' +
        '<div class="formula-box">\\[ E_{Q_A P_B} = \\frac{\\%\\Delta Q_A}{\\%\\Delta P_B} \\]</div>' +
        '<p>Positive → <strong>substitutes</strong>; negative → <strong>complements</strong>.</p>' +

        '<div class="tip-box">' +
        '<h4>Elasticity and revenue</h4>' +
        '<p>Since revenue \\(R = P \\times Q\\): if demand is <strong>elastic</strong>, a price cut <em>raises</em> revenue; if <strong>inelastic</strong>, a price cut <em>lowers</em> revenue; if <strong>unit elastic</strong>, revenue is unchanged.</p>' +
        '</div>' +

        '<p class="highlight">Remember: slope ≠ elasticity. Along a straight-line demand curve the slope is constant, but demand is elastic near the top (high price, low quantity) and inelastic near the bottom.</p>',
      image: null
    }
  },

  consumerBehavior: {
    id: "iqsxag",
    name: 'Consumer Behavior',
    icon: 'fa-user',
    color: '#6366f1',
    shorts: [
        {
            "id": "cb-preferences",
            "title": "Preferences and indifference curves",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Consumer theory",
                    "subtitle": "Preferences and indifference curves",
                    "narration": "How does a guest decide what to buy? It starts with preferences."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three assumptions about preferences",
                    "items": [
                        "Complete: any two baskets can be ranked",
                        "Transitive: consistent rankings",
                        "More is better"
                    ],
                    "narration": "We assume preferences are complete, transitive, and that more is better."
                },
                {
                    "t": "pojam",
                    "term": "Indifference curve",
                    "def": "Joins all baskets that give equal satisfaction. Higher curves are preferred and curves never cross.",
                    "narration": "An indifference curve joins baskets that give the same satisfaction. Higher curves are better, and curves never cross."
                },
                {
                    "t": "formula",
                    "latex": "MRS = -\\frac{\\Delta C}{\\Delta F} = \\frac{MU_F}{MU_C}",
                    "label": "Marginal rate of substitution",
                    "example": "Slope of the indifference curve, in absolute value",
                    "narration": "The marginal rate of substitution is minus delta C over delta F, which equals the marginal utility of F over the marginal utility of C."
                },
                {
                    "t": "pitanje",
                    "question": "Why are indifference curves convex?",
                    "options": [
                        "MRS diminishes",
                        "Income is falling",
                        "Prices are rising",
                        "More is not better"
                    ],
                    "correct": 0,
                    "explain": "The more of a good you have, the less of the other good you will give up for one more unit: the MRS diminishes.",
                    "narration": "Why are indifference curves convex?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Complete, transitive, more is better",
                        "Curves never cross",
                        "Slope is the MRS, which diminishes"
                    ],
                    "narration": "In short: indifference curves are ranked, never cross, and bow inward because the MRS diminishes."
                }
            ]
        },
        {
            "id": "cb-optimum",
            "title": "Budget line and the consumer optimum",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Choosing the best basket",
                    "subtitle": "Budget line and tangency",
                    "narration": "Now we combine what guests want with what they can afford."
                },
                {
                    "t": "formula",
                    "latex": "P_F F + P_C C = I",
                    "label": "Budget line",
                    "example": "Slope equals minus P_F over P_C",
                    "narration": "The budget line says price of F times F plus price of C times C equals income. Its slope is minus the price ratio."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Income change",
                        "title": "Parallel shift",
                        "text": "More income moves the budget line outward in parallel."
                    },
                    "right": {
                        "label": "Price change",
                        "title": "Pivot",
                        "text": "A change in one price rotates the line around the other axis."
                    },
                    "narration": "A change in income shifts the line in parallel. A change in one price pivots it."
                },
                {
                    "t": "formula",
                    "latex": "MRS = \\frac{P_F}{P_C}",
                    "label": "Consumer optimum",
                    "example": "Equivalent to MU_F / P_F = MU_C / P_C",
                    "narration": "The optimum is where the budget line is tangent to an indifference curve: the M R S equals the price ratio."
                },
                {
                    "t": "prizor",
                    "pozadina": "trgovina",
                    "naslov": "Choosing a menu",
                    "tekst": "A diner splits a fixed budget between food and drinks.",
                    "likovi": [
                        {
                            "lik": "kupac",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "novac",
                            "natpis": "BUDGET"
                        },
                        {
                            "p": "kasa",
                            "natpis": "MENU"
                        }
                    ],
                    "narration": "A diner with a fixed budget splits it between food and drinks, until the last dollar gives the same extra satisfaction in each."
                },
                {
                    "t": "pitanje",
                    "question": "What holds at the consumer's optimum?",
                    "options": [
                        "MRS equals the price ratio",
                        "Income is zero",
                        "MU of each good is equal",
                        "The budget line crosses the curve"
                    ],
                    "correct": 0,
                    "explain": "At the tangency the MRS equals the price ratio, so marginal utility per dollar is equal across goods.",
                    "narration": "What holds at the consumers optimum?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Budget line has slope minus price ratio",
                        "Optimum: MRS equals price ratio",
                        "Equal marginal utility per dollar"
                    ],
                    "narration": "To remember: pick the basket where the budget line touches the highest indifference curve, so MRS equals the price ratio."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "7kwaq6",
        question: 'What three steps make up the theory of consumer behavior?',
        answer: '1. Consumer preferences — what the consumer likes (indifference curves)\n2. Budget constraints — what the consumer can afford\n3. Consumer choices — combining the two to maximize satisfaction'
      },
      {
        id: "v5h95t",
        question: 'What three basic assumptions do we make about preferences?',
        answer: '• Completeness — the consumer can rank any two baskets\n• Transitivity — if A ⪰ B and B ⪰ C, then A ⪰ C\n• More is better than less (goods are desirable)'
      },
      {
        id: "qj8kl3",
        question: 'What is an indifference curve?',
        answer: 'A curve showing all combinations of market baskets that give the consumer the SAME level of satisfaction. A whole set of them is an indifference map; higher curves = more satisfaction.',
        explanation: 'Indifference curves can never intersect (it would violate transitivity).'
      },
      {
        id: "vtj5rq",
        question: 'What is the marginal rate of substitution (MRS)?',
        answer: 'The maximum amount of one good a consumer will give up to get one more unit of another, holding satisfaction constant. It equals the magnitude of the slope of the indifference curve:\n\\( MRS = -\\dfrac{\\Delta C}{\\Delta F} = \\dfrac{MU_F}{MU_C} \\)'
      },
      {
        id: "k698zn",
        question: 'Why are indifference curves typically convex (bowed inward)?',
        answer: 'Because of a DIMINISHING marginal rate of substitution: the more of good F you already have, the less of good C you are willing to give up for another unit of F.'
      },
      {
        id: "yqqds9",
        question: 'What is utility, and what is the difference between ordinal and cardinal utility?',
        answer: 'Utility is a numerical score for the satisfaction from a basket; a utility function assigns it.\n• Ordinal utility only RANKS baskets (most→least preferred)\n• Cardinal utility says by HOW MUCH one basket is preferred to another'
      },
      {
        id: "om0kn6",
        question: 'Write the budget line and state its slope.',
        answer: 'With income \\(I\\) and prices \\(P_F, P_C\\):\n\\( P_F F + P_C C = I \\).\nIts slope is \\(-\\dfrac{P_F}{P_C}\\) — the rate at which the market lets you trade C for F.'
      },
      {
        id: "2k314k",
        question: 'How does the budget line move when (a) income changes, (b) one price changes?',
        answer: '(a) A change in income (prices fixed) shifts the budget line PARALLEL — outward if income rises, inward if it falls.\n(b) A change in one good’s price PIVOTS the line, changing its slope (the intercept on that good’s axis moves).'
      },
      {
        id: "5f1hsc",
        question: 'What two conditions define the consumer’s optimal (utility-maximizing) basket?',
        answer: '1. It lies ON the budget line (all income spent)\n2. It is on the highest attainable indifference curve\nThis happens where the indifference curve is tangent to the budget line:\n\\( MRS = \\dfrac{P_F}{P_C} \\)'
      },
      {
        id: "eitxta",
        question: 'What is marginal utility, and what is diminishing marginal utility?',
        answer: 'Marginal utility (MU) is the extra satisfaction from consuming one more unit of a good. Diminishing marginal utility: as you consume more of a good, each additional unit adds less utility.'
      },
      {
        id: "qnvk67",
        question: 'State the equal-marginal principle.',
        answer: 'Utility is maximized when the marginal utility per dollar is equal across all goods:\n\\( \\dfrac{MU_F}{P_F} = \\dfrac{MU_C}{P_C} \\).\nThis is equivalent to \\(MRS = P_F/P_C\\).'
      },
      {
        id: "17wo1t",
        question: 'What is a corner solution?',
        answer: 'An optimum where the consumer buys NONE of one good (the best basket is at an end of the budget line). There the tangency condition need not hold — \\(MRS \\ne P_F/P_C\\).'
      }
    ],

    quiz: [
      {
        id: "vuhygn",
        question: 'The marginal rate of substitution equals the magnitude of the slope of the:',
        options: ['Budget line', 'Indifference curve', 'Demand curve', 'Engel curve'],
        correct: 1
      },
      {
        id: "v2g3x9",
        question: 'Indifference curves are convex (bowed inward) because of:',
        options: ['Increasing marginal utility', 'A diminishing marginal rate of substitution', 'Constant prices', 'A higher income'],
        correct: 1
      },
      {
        id: "fmhpl2",
        question: 'The slope of the budget line equals:',
        options: ['\\(MU_F/MU_C\\)', '\\(-P_F/P_C\\)', '\\(I/P_F\\)', '\\(P_C/P_F\\)'],
        correct: 1
      },
      {
        id: "5zlna8",
        question: 'A rise in income with prices unchanged shifts the budget line:',
        options: ['Inward and steeper', 'Outward and parallel', 'It pivots around one axis', 'It does not move'],
        correct: 1
      },
      {
        id: "a564cc",
        question: 'At the consumer’s interior optimum:',
        options: ['\\(MRS > P_F/P_C\\)', '\\(MRS = P_F/P_C\\)', '\\(MRS = 0\\)', 'MRS equals income'],
        correct: 1
      },
      {
        id: "qdr7zz",
        question: 'The equal-marginal principle says utility is maximized when:',
        options: ['Total utility equals income', 'Marginal utility per dollar is equal across goods', 'MRS is zero', 'All goods cost the same'],
        correct: 1
      },
      {
        id: "p86l04",
        question: 'Two indifference curves can never:',
        options: ['Be downward sloping', 'Intersect', 'Be convex', 'Touch the budget line'],
        correct: 1
      },
      {
        id: "u4wmzx",
        question: 'A utility function that only ranks baskets (without saying by how much) is:',
        options: ['Cardinal', 'Ordinal', 'Marginal', 'Nominal'],
        correct: 1
      },
      {
        id: "ksf5ht",
        question: 'When a consumer buys none of one good, the optimum is a:',
        options: ['Tangency solution', 'Corner solution', 'Sunk solution', 'Network solution'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "o0vr27",
        sentence: 'A curve showing baskets that give equal satisfaction is an _______ curve.',
        answer: 'indifference'
      },
      {
        id: "s9z7vb",
        sentence: 'The marginal rate of substitution equals the magnitude of the slope of the _______ curve.',
        answer: 'indifference'
      },
      {
        id: "5rl9ob",
        sentence: 'The slope of the budget line is the negative ratio of the two _______.',
        answer: 'prices',
        hint: '\\(-P_F/P_C\\).'
      },
      {
        id: "qjis1s",
        sentence: 'At the optimum, the MRS equals the ratio of the _______.',
        answer: 'prices'
      },
      {
        id: "0ihptl",
        sentence: 'As more of a good is consumed, its marginal _______ diminishes.',
        answer: 'utility'
      },
      {
        id: "9ot8ju",
        sentence: 'The budget line shows all baskets that cost exactly the consumer’s _______.',
        answer: 'income'
      },
      {
        id: "ctk0bs",
        sentence: 'An optimum at which the consumer buys none of one good is a _______ solution.',
        answer: 'corner'
      }
    ],

    learn: {
      id: "ygx5iz",
      content:
        '<h3>Consumer Behavior</h3>' +
        '<p>Consumer theory explains how people split limited income among goods to maximize satisfaction. It has three building blocks: <strong>preferences</strong>, <strong>budget constraints</strong>, and the resulting <strong>choice</strong>.</p>' +

        '<h4>Preferences and indifference curves</h4>' +
        '<p>We assume preferences are <strong>complete</strong> (any two baskets can be ranked), <strong>transitive</strong>, and that <strong>more is better</strong>. An <strong>indifference curve</strong> joins all baskets giving equal satisfaction; higher curves are preferred, and curves never cross. Their slope is the <strong>marginal rate of substitution</strong>:</p>' +
        '<div class="formula-box">\\[ MRS = -\\frac{\\Delta C}{\\Delta F} = \\frac{MU_F}{MU_C} \\]</div>' +
        '<p>Curves are convex because the MRS <em>diminishes</em>: the more F you have, the less C you will trade for one more F.</p>' +

        '<h4>The budget constraint</h4>' +
        '<p>With income \\(I\\) and prices \\(P_F\\) and \\(P_C\\), affordable baskets satisfy the <strong>budget line</strong>:</p>' +
        '<div class="formula-box">\\[ P_F F + P_C C = I, \\qquad \\text{slope} = -\\frac{P_F}{P_C} \\]</div>' +
        '<p>A change in income shifts the line in parallel; a change in one price pivots it.</p>' +

        '<div class="tip-box">' +
        '<h4>The consumer’s optimum</h4>' +
        '<p>Satisfaction is highest where the budget line is <strong>tangent</strong> to an indifference curve — the marginal benefit of a good (its MRS) equals its marginal cost (the price ratio):</p>' +
        '<div class="formula-box">\\[ MRS = \\frac{P_F}{P_C} \\quad\\Longleftrightarrow\\quad \\frac{MU_F}{P_F} = \\frac{MU_C}{P_C} \\]</div>' +
        '<p>This is the <strong>equal-marginal principle</strong>: at the optimum the marginal utility per dollar is the same for every good.</p>' +
        '</div>' +

        '<p class="highlight">If \\(MRS \\ne P_F/P_C\\), the consumer can do better by reallocating spending — unless the optimum is a corner solution (zero of one good).</p>',
      image: null
    }
  },

  individualMarketDemand: {
    id: "595w29",
    name: 'Individual & Market Demand',
    icon: 'fa-people-group',
    color: '#8b5cf6',
    shorts: [
        {
            "id": "imd-derivation",
            "title": "From consumer choice to demand",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Individual demand",
                    "subtitle": "Built from utility maximization",
                    "narration": "Where does a demand curve come from? From a consumer maximizing satisfaction."
                },
                {
                    "t": "pojam",
                    "term": "Individual demand curve",
                    "def": "When a good's price drops, the budget line pivots outward and the optimal basket moves to a larger quantity. Every point is a utility-maximizing choice.",
                    "narration": "When a price drops, the budget line pivots outward and the best basket has more of the good. Each point on demand is an optimal choice."
                },
                {
                    "t": "pojam",
                    "term": "Engel curve",
                    "def": "Traces the optimal quantity as INCOME changes. It rises for normal goods and falls for inferior goods.",
                    "narration": "The Engel curve traces quantity as income changes. It rises for normal goods and falls for inferior goods."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Normal good",
                        "title": "Income up, buy more",
                        "text": "The Engel curve slopes upward."
                    },
                    "right": {
                        "label": "Inferior good",
                        "title": "Income up, buy less",
                        "text": "The Engel curve slopes downward."
                    },
                    "narration": "A normal good is bought more when income rises. An inferior good is bought less."
                },
                {
                    "t": "pitanje",
                    "question": "An Engel curve shows quantity bought as which variable changes?",
                    "options": [
                        "The good's own price",
                        "Income",
                        "Tastes",
                        "Rival prices"
                    ],
                    "correct": 1,
                    "explain": "The Engel curve traces the optimum as income changes, holding prices fixed.",
                    "narration": "An Engel curve shows quantity bought as which variable changes?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Demand comes from utility maximization",
                        "Engel curve: quantity versus income",
                        "Normal rises, inferior falls"
                    ],
                    "narration": "In short: demand is built from optimal choices, and the Engel curve links quantity to income."
                }
            ]
        },
        {
            "id": "imd-effects",
            "title": "Substitution and income effects",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Why demand slopes down",
                    "subtitle": "Two effects of a price change",
                    "narration": "A price change works through two channels at once."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Substitution",
                        "title": "Relatively cheaper",
                        "text": "Always buy more of the good whose price fell."
                    },
                    "right": {
                        "label": "Income",
                        "title": "Purchasing power",
                        "text": "Real purchasing power changes with the price."
                    },
                    "narration": "The substitution effect makes the cheaper good more attractive. The income effect changes real purchasing power."
                },
                {
                    "t": "pojam",
                    "term": "Inferior good",
                    "def": "For an inferior good the income effect opposes the substitution effect. For a normal good both push the same way.",
                    "narration": "For a normal good both effects push the same way. For an inferior good the income effect works against the substitution effect."
                },
                {
                    "t": "prizor",
                    "pozadina": "trgovina",
                    "naslov": "Cheaper bread",
                    "tekst": "A fall in the price of bread leaves a shopper richer in real terms.",
                    "likovi": [
                        {
                            "lik": "kupac",
                            "poza": "drzi",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kutije",
                            "natpis": "BREAD"
                        }
                    ],
                    "narration": "When the price of a good falls, the shopper is better off in real terms. That is the income effect on top of the substitution effect."
                },
                {
                    "t": "pitanje",
                    "question": "Which effect always moves quantity opposite to the price change?",
                    "options": [
                        "Income effect",
                        "Substitution effect",
                        "Network effect",
                        "Engel effect"
                    ],
                    "correct": 1,
                    "explain": "The substitution effect always raises quantity when price falls, regardless of the type of good.",
                    "narration": "Which effect always moves quantity opposite to the price change?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Substitution effect: always opposite to price",
                        "Income effect: depends on the good",
                        "Inferior: effects oppose each other"
                    ],
                    "narration": "To remember: substitution always works against the price change, while the income effect depends on the type of good."
                }
            ]
        },
        {
            "id": "imd-market",
            "title": "Market demand, surplus and networks",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Market demand",
                    "subtitle": "Adding up the buyers",
                    "narration": "How do individual demands become the market?"
                },
                {
                    "t": "pojam",
                    "term": "Market demand",
                    "def": "The horizontal sum of all individual demand curves: at each price, add up everyone's quantity. More buyers make it flatter, more elastic.",
                    "narration": "Market demand is the horizontal sum of individual demands. At each price you add everyone's quantity."
                },
                {
                    "t": "pojam",
                    "term": "Consumer surplus",
                    "def": "The area below the demand curve and above the price: the extra value buyers get beyond what they pay.",
                    "narration": "Consumer surplus is the area under demand and above the price, the extra value buyers get beyond what they pay."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Bandwagon",
                        "title": "Others have it",
                        "text": "You want it because others have it."
                    },
                    "right": {
                        "label": "Snob",
                        "title": "Few have it",
                        "text": "You want it because few people do."
                    },
                    "narration": "Network externalities make demand depend on others. The bandwagon effect raises it, the snob effect lowers it."
                },
                {
                    "t": "pitanje",
                    "question": "How is the market demand curve obtained?",
                    "options": [
                        "Adding quantities at each price",
                        "Adding prices at each quantity",
                        "Averaging incomes",
                        "Subtracting supply"
                    ],
                    "correct": 0,
                    "explain": "It is the horizontal sum: at every price, add up the quantities that everyone demands.",
                    "narration": "How is the market demand curve obtained?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Market demand is the horizontal sum",
                        "Consumer surplus is area under demand above price",
                        "Bandwagon and snob effects"
                    ],
                    "narration": "In short: add quantities horizontally, measure surplus under demand, and remember network effects."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "cpcj6e",
        question: 'How is an individual demand curve derived from consumer theory?',
        answer: 'By tracing the optimal quantity of a good as its price changes (the price-consumption path). At every point on the demand curve the consumer is maximizing utility, but the level of utility changes as you move along it.'
      },
      {
        id: "ete3k6",
        question: 'What is an Engel curve?',
        answer: 'A curve relating the quantity of a good consumed to the consumer’s INCOME (holding prices fixed). It slopes upward for normal goods and downward (eventually) for inferior goods.'
      },
      {
        id: "uck1rc",
        question: 'Normal vs. inferior goods — define each.',
        answer: '• Normal good: quantity demanded RISES when income rises (positive income elasticity).\n• Inferior good: quantity demanded FALLS when income rises (negative income elasticity).'
      },
      {
        id: "gncy9m",
        question: 'Decompose the effect of a price fall into its two parts.',
        answer: 'Total effect = substitution effect + income effect.\n• Substitution effect: the good is now relatively cheaper → buy more of it (always opposite to the price change).\n• Income effect: real purchasing power rises → buy more (normal good) or less (inferior good).'
      },
      {
        id: "yfe0ru",
        question: 'Why can the income effect work "backwards" for an inferior good?',
        answer: 'For an inferior good, a rise in real income (from a price fall) reduces quantity demanded. The income effect then opposes the substitution effect. If it ever outweighs it, you get a Giffen good (upward-sloping demand) — very rare.'
      },
      {
        id: "cua9i9",
        question: 'How is the market demand curve obtained from individual demands?',
        answer: 'By adding the quantities demanded by all individuals at each price — i.e. the HORIZONTAL sum of the individual demand curves. The market curve is flatter (more elastic) and reflects more buyers.'
      },
      {
        id: "ew2g8s",
        question: 'What is consumer surplus?',
        answer: 'The difference between the maximum a consumer is willing to pay and what they actually pay. Graphically it is the area BELOW the demand curve and ABOVE the market price.'
      },
      {
        id: "0v0ffe",
        question: 'What are network externalities (bandwagon vs. snob effect)?',
        answer: 'A network externality occurs when one person’s demand depends on others’ purchases.\n• Bandwagon effect (positive): you want it because others have it → demand more elastic.\n• Snob effect (negative): you want it because few others have it → demand less elastic.'
      },
      {
        id: "jqa1bh",
        question: 'How does the demand curve relate to utility maximization?',
        answer: 'Each point on an individual demand curve is a utility-maximizing choice for that price. As price falls, the budget line pivots out and the optimum moves to a larger quantity — generating the downward-sloping demand curve.'
      },
      {
        id: "gaeem1",
        question: 'Why is market demand usually more elastic than individual demand?',
        answer: 'A lower price keeps existing buyers buying more AND brings new buyers into the market. Summing many individuals’ responses makes total quantity more responsive to price.'
      }
    ],

    quiz: [
      {
        id: "5cmwhi",
        question: 'The market demand curve is the ____ sum of individual demand curves.',
        options: ['Vertical', 'Horizontal', 'Diagonal', 'Weighted'],
        correct: 1
      },
      {
        id: "80bj27",
        question: 'A good whose quantity demanded rises when income rises is:',
        options: ['Inferior', 'Normal', 'Giffen', 'Complementary'],
        correct: 1
      },
      {
        id: "neunzh",
        question: 'The Engel curve relates quantity demanded to:',
        options: ['Price', 'Income', 'The price of a substitute', 'Utility'],
        correct: 1
      },
      {
        id: "fk1eg3",
        question: 'The substitution effect of a price FALL:',
        options: ['Always reduces quantity of the good', 'Always increases quantity of the now-cheaper good', 'Is zero for normal goods', 'Only applies to inferior goods'],
        correct: 1
      },
      {
        id: "3pz8s8",
        question: 'Consumer surplus is the area:',
        options: ['Above demand and below price', 'Below the demand curve and above the price', 'Under the supply curve', 'Between two indifference curves'],
        correct: 1
      },
      {
        id: "ceny1h",
        question: 'Wanting a product because many others own it is a:',
        options: ['Snob effect (negative)', 'Bandwagon effect (positive)', 'Income effect', 'Sunk effect'],
        correct: 1
      },
      {
        id: "v6w3pf",
        question: 'For an inferior good, the income effect of a price fall:',
        options: ['Reinforces the substitution effect', 'Works opposite to the substitution effect', 'Is always zero', 'Makes demand vertical'],
        correct: 1
      },
      {
        id: "59iv54",
        question: 'The total effect of a price change equals the substitution effect plus the ____ effect.',
        options: ['Network', 'Income', 'Snob', 'Surplus'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "smiimh",
        sentence: 'Adding individual demand curves horizontally gives the _______ demand curve.',
        answer: 'market'
      },
      {
        id: "apfkjk",
        sentence: 'A good whose demand falls as income rises is _______.',
        answer: 'inferior'
      },
      {
        id: "zvnaum",
        sentence: 'The _______ curve plots quantity demanded against income.',
        answer: 'engel'
      },
      {
        id: "zdzjlo",
        sentence: 'The area below the demand curve and above the price is consumer _______.',
        answer: 'surplus'
      },
      {
        id: "ycrje7",
        sentence: 'A price change splits into a substitution effect and an _______ effect.',
        answer: 'income'
      },
      {
        id: "4m5wd6",
        sentence: 'Wanting a good because many others buy it is the _______ effect.',
        answer: 'bandwagon'
      },
      {
        id: "t35xss",
        sentence: 'The substitution effect always moves quantity in the _______ direction to the price change.',
        answer: 'opposite'
      }
    ],

    learn: {
      id: "fldxnk",
      content:
        '<h3>Individual &amp; Market Demand</h3>' +
        '<p>The <strong>individual demand curve</strong> falls out of consumer theory: as a good’s price drops, the budget line pivots outward and the optimal basket moves to a larger quantity. Every point on the curve is a utility-maximizing choice.</p>' +

        '<h4>Income changes and Engel curves</h4>' +
        '<p>Tracing the optimum as INCOME changes gives the <strong>Engel curve</strong> (quantity vs. income). It rises for <strong>normal</strong> goods and falls for <strong>inferior</strong> goods.</p>' +

        '<div class="tip-box">' +
        '<h4>Substitution &amp; income effects</h4>' +
        '<p>A price change has two parts: the <strong>substitution effect</strong> (the good is now relatively cheaper → buy more, always opposite the price change) and the <strong>income effect</strong> (real purchasing power changes). For a normal good both push the same way; for an inferior good the income effect opposes the substitution effect.</p>' +
        '</div>' +

        '<h4>From individual to market demand</h4>' +
        '<p>The <strong>market demand curve</strong> is the <em>horizontal</em> sum of all individuals’ demand curves — at each price, add up everyone’s quantity. More buyers and larger individual responses make it flatter (more elastic).</p>' +

        '<h4>Consumer surplus &amp; network effects</h4>' +
        '<p><strong>Consumer surplus</strong> is the area below the demand curve and above the price — the extra value buyers get beyond what they pay. <strong>Network externalities</strong> make one person’s demand depend on others’: the <strong>bandwagon</strong> effect (want it because others have it) and the <strong>snob</strong> effect (want it because few do).</p>' +
        '<p class="highlight">Demand summarizes willingness to pay; supply will summarize willingness to sell — together they set the market price.</p>',
      image: null
    }
  },

  uncertainty: {
    id: "cgv09g",
    name: 'Uncertainty & Consumer Behavior',
    icon: 'fa-dice',
    color: '#f59e0b',
    shorts: [
        {
            "id": "unc-expected",
            "title": "Expected value and variance",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Uncertainty",
                    "subtitle": "Expected value and risk",
                    "narration": "When outcomes are uncertain, we describe them with probabilities and payoffs."
                },
                {
                    "t": "formula",
                    "latex": "E(X) = \\sum_i p_i x_i",
                    "label": "Expected value",
                    "example": "Probability-weighted average of the payoffs",
                    "narration": "Expected value is the sum of each probability times its payoff."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "A sales job",
                    "tekst": "Pay is 1,500 with probability 0.5 and 500 with probability 0.5.",
                    "likovi": [
                        {
                            "lik": "studentica",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "novac",
                            "natpis": "1500 or 500"
                        }
                    ],
                    "narration": "A sales job pays fifteen hundred half the time and five hundred the other half. What is the expected income?"
                },
                {
                    "t": "formula",
                    "latex": "E(X) = 0.5 \\times 1500 + 0.5 \\times 500 = 1000",
                    "label": "Worked example",
                    "example": "Neither outcome equals 1000, yet that is the average",
                    "narration": "Half of fifteen hundred plus half of five hundred is one thousand, even though neither outcome equals one thousand."
                },
                {
                    "t": "formula",
                    "latex": "\\sigma^2 = \\sum_i p_i (x_i - E(X))^2",
                    "label": "Variance",
                    "example": "Measures how much outcomes differ",
                    "narration": "Variance measures variability: the probability-weighted squared distance from the expected value."
                },
                {
                    "t": "pitanje",
                    "question": "A job pays 400 with probability 0.5 and 200 with probability 0.5. Expected value?",
                    "options": [
                        "200",
                        "300",
                        "400",
                        "600"
                    ],
                    "correct": 1,
                    "explain": "0.5 times 400 plus 0.5 times 200 equals 200 plus 100, which is 300.",
                    "narration": "A job pays four hundred with probability one half and two hundred with probability one half. What is the expected value?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Expected value is probability-weighted payoff",
                        "Variance measures variability",
                        "Equal expected values can hide different risk"
                    ],
                    "narration": "In short: expected value is the average payoff, and variance tells you how risky it is."
                }
            ]
        },
        {
            "id": "unc-attitudes",
            "title": "Attitudes to risk and reducing risk",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Risk attitudes",
                    "subtitle": "Averse, neutral or loving",
                    "narration": "People differ in how they face risk, and utility shows how."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Marginal utility of income",
                    "items": [
                        "Risk averse: diminishing MU, prefers a sure thing",
                        "Risk neutral: constant MU, cares only about E(X)",
                        "Risk loving: increasing MU, prefers the gamble"
                    ],
                    "narration": "Risk averse people have diminishing marginal utility and prefer the sure thing. Risk neutral people care only about the expected value. Risk lovers prefer the gamble."
                },
                {
                    "t": "pojam",
                    "term": "Risk premium",
                    "def": "The maximum amount a risk-averse person would pay to avoid a risk.",
                    "narration": "The risk premium is the most a risk-averse person will pay to avoid a risk."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three ways to reduce risk",
                    "items": [
                        "Diversification across uncorrelated choices",
                        "Insurance: small certain premium",
                        "Gathering more information"
                    ],
                    "narration": "Risk can be reduced by diversification, by insurance and by gathering more information."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Season risk",
                    "tekst": "A hotel owner buys insurance against a rainy summer.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        },
                        {
                            "lik": "racunovodja",
                            "poza": "sjedi",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "ugovor",
                            "natpis": "POLICY"
                        }
                    ],
                    "narration": "A seaside hotel owner pays a small certain premium to avoid a large uncertain loss from a rainy summer."
                },
                {
                    "t": "pitanje",
                    "question": "What defines a risk-averse person?",
                    "options": [
                        "Increasing marginal utility",
                        "Constant marginal utility",
                        "Diminishing marginal utility of income",
                        "Zero variance"
                    ],
                    "correct": 2,
                    "explain": "Diminishing marginal utility of income means they prefer a sure thing to a fair gamble.",
                    "narration": "What defines a risk averse person?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Averse: diminishing MU of income",
                        "Reduce risk: diversify, insure, inform",
                        "Higher return comes with higher risk"
                    ],
                    "narration": "To remember: risk aversion comes from diminishing marginal utility, and risk is reduced by diversification, insurance and information."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "pz4ghb",
        question: 'Define probability, payoff, and expected value.',
        answer: '• Probability — the likelihood a given outcome occurs.\n• Payoff — the value associated with a possible outcome.\n• Expected value — a probability-weighted average of the payoffs:\n\\( E(X) = \\sum_i p_i x_i \\)'
      },
      {
        id: "rbbk5h",
        question: 'A job pays $1,500 with probability 0.5 and $500 with probability 0.5. What is the expected value?',
        answer: '\\( E(X) = 0.5\\times 1500 + 0.5\\times 500 = 1000 \\). (Reported in USD.)',
        explanation: 'Expected value weights each payoff by its probability.'
      },
      {
        id: "vxikv3",
        question: 'What is variability, and how is it measured?',
        answer: 'Variability is the extent to which possible outcomes differ. It is measured by the variance (and its square root, the standard deviation):\n\\( \\sigma^2 = \\sum_i p_i\\,(x_i - E(X))^2 \\)'
      },
      {
        id: "dq9v4d",
        question: 'What is expected utility?',
        answer: 'The sum of the utilities of all possible outcomes, weighted by their probabilities:\n\\( E(U) = \\sum_i p_i\\,u(x_i) \\).\nPeople maximize expected UTILITY, not expected value.'
      },
      {
        id: "2zmz97",
        question: 'Distinguish risk-averse, risk-neutral, and risk-loving.',
        answer: 'Defined by the marginal utility of income:\n• Risk averse — diminishing MU of income; prefers a sure thing to a fair gamble.\n• Risk neutral — constant MU; judges a gamble only by its expected value.\n• Risk loving — increasing MU; prefers the gamble.'
      },
      {
        id: "bp55d4",
        question: 'What is the risk premium?',
        answer: 'The maximum amount of money a risk-averse person would pay (give up in expected value) to AVOID a risk — i.e. to make a risky prospect equivalent to a certain one.'
      },
      {
        id: "xpzoz9",
        question: 'What are the three common ways to reduce risk?',
        answer: '1. Diversification — spread across many (uncorrelated) choices\n2. Insurance — pay a small certain premium to avoid a large uncertain loss\n3. Obtaining more information about choices and payoffs'
      },
      {
        id: "mu60r3",
        question: 'Why are risk-averse people willing to buy insurance?',
        answer: 'Because of diminishing marginal utility of income: the utility lost from paying a small certain premium is less than the expected utility lost from a possible large loss. A fairly priced policy raises their expected utility.'
      },
      {
        id: "h7ynbj",
        question: 'What is the trade-off between risk and return on assets?',
        answer: 'A riskless asset gives a certain return; a risky asset offers a higher EXPECTED return to compensate for its variability. Investors choose a mix according to how risk-averse they are.'
      }
    ],

    quiz: [
      {
        id: "4nvqu2",
        question: 'Expected value is a ____ average of the payoffs.',
        options: ['Simple (unweighted)', 'Probability-weighted', 'Geometric', 'Maximum'],
        correct: 1
      },
      {
        id: "acdnhw",
        question: 'A person with diminishing marginal utility of income is:',
        options: ['Risk loving', 'Risk averse', 'Risk neutral', 'Indifferent to income'],
        correct: 1
      },
      {
        id: "bwdd97",
        question: 'You win $200 with probability 0.25 and $0 otherwise. The expected value is:',
        options: ['$200', '$100', '$50', '$25'],
        correct: 2
      },
      {
        id: "r72pg1",
        question: 'The risk premium is the amount a risk-averse person will give up to:',
        options: ['Increase risk', 'Avoid risk', 'Raise expected value', 'Buy a lottery ticket'],
        correct: 1
      },
      {
        id: "570fjg",
        question: 'Buying insurance is rational for someone who is risk:',
        options: ['Neutral', 'Averse', 'Loving', 'Free'],
        correct: 1
      },
      {
        id: "w3ztde",
        question: 'Spreading investments across uncorrelated assets is called:',
        options: ['Insurance', 'Diversification', 'Arbitrage', 'Speculation'],
        correct: 1
      },
      {
        id: "u6pmjq",
        question: 'A risk-NEUTRAL person evaluates a gamble using only its:',
        options: ['Variance', 'Expected value', 'Worst outcome', 'Risk premium'],
        correct: 1
      },
      {
        id: "fzaxds",
        question: 'Greater expected return on an asset normally comes with greater:',
        options: ['Certainty', 'Risk (variability)', 'Liquidity', 'Insurance'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "i8n69i",
        sentence: 'A probability-weighted average of the payoffs is the _______ value.',
        answer: 'expected'
      },
      {
        id: "544w61",
        sentence: 'Someone who prefers a sure thing to a fair gamble is risk _______.',
        answer: 'averse'
      },
      {
        id: "78yrs8",
        sentence: 'The spread of possible outcomes is measured by the _______.',
        answer: 'variance',
        hint: 'Its square root is the standard deviation.'
      },
      {
        id: "x3djtk",
        sentence: 'Reducing risk by spreading across many uncorrelated choices is _______.',
        answer: 'diversification'
      },
      {
        id: "19rm89",
        sentence: 'The most a risk-averse person will pay to avoid risk is the risk _______.',
        answer: 'premium'
      },
      {
        id: "dxbhsl",
        sentence: 'A risk-_______ person judges a gamble only by its expected value.',
        answer: 'neutral'
      },
      {
        id: "f5x505",
        sentence: 'People buy _______ to swap a possible large loss for a small certain payment.',
        answer: 'insurance'
      }
    ],

    learn: {
      id: "dcczlq",
      content:
        '<h3>Uncertainty &amp; Consumer Behavior</h3>' +
        '<p>When outcomes are uncertain we describe them with <strong>probabilities</strong> and <strong>payoffs</strong>. The single best summary of a risky prospect is its <strong>expected value</strong> — the probability-weighted average of payoffs:</p>' +
        '<div class="formula-box">\\[ E(X) = \\sum_i p_i\\,x_i \\]</div>' +

        '<div class="example-box">' +
        '<h4>Worked example — expected value</h4>' +
        '<p>A sales job pays \\(1{,}500\\) with probability \\(0.5\\) and \\(500\\) with probability \\(0.5\\) (in USD).</p>' +
        '<div class="formula-box">\\[ E(X) = 0.5\\times 1500 + 0.5\\times 500 = 1000 \\]</div>' +
        '<p>So the expected income is 1,000 — even though neither outcome equals 1,000.</p>' +
        '</div>' +

        '<h4>Risk, variability and utility</h4>' +
        '<p>Two prospects can share an expected value but differ in <strong>variability</strong>, measured by the variance:</p>' +
        '<div class="formula-box">\\[ \\sigma^2 = \\sum_i p_i\\,(x_i - E(X))^2 \\]</div>' +
        '<p>People actually maximize <strong>expected utility</strong>, \\(E(U)=\\sum_i p_i\\,u(x_i)\\). The shape of the utility-of-income function defines attitudes to risk:</p>' +
        '<ul>' +
        '<li><strong>Risk averse</strong> — diminishing marginal utility; prefers the sure thing</li>' +
        '<li><strong>Risk neutral</strong> — constant MU; cares only about \\(E(X)\\)</li>' +
        '<li><strong>Risk loving</strong> — increasing MU; prefers the gamble</li>' +
        '</ul>' +

        '<div class="tip-box">' +
        '<h4>Reducing risk</h4>' +
        '<p>Risk-averse people lower risk by <strong>diversification</strong> (spreading across uncorrelated choices), <strong>insurance</strong> (a small certain premium instead of a large uncertain loss), and gathering <strong>more information</strong>. The most they will pay to avoid a risk is the <strong>risk premium</strong>.</p>' +
        '</div>' +
        '<p class="highlight">Higher expected return on an asset typically comes only with higher risk — the risk-return trade-off.</p>',
      image: null
    }
  },

  production: {
    id: "cnsjov",
    name: 'Production',
    icon: 'fa-industry',
    color: '#10b981',
    shorts: [
        {
            "id": "prod-one-input",
            "title": "Marginal and average product",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Production",
                    "subtitle": "One variable input",
                    "narration": "How does output respond when a restaurant adds staff to the same kitchen?"
                },
                {
                    "t": "formula",
                    "latex": "Q = F(K, L)",
                    "label": "Production function",
                    "example": "Maximum output from each combination of capital K and labor L",
                    "narration": "The production function gives the maximum output from each combination of capital and labor."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Short run",
                        "title": "At least one fixed",
                        "text": "Often capital is fixed."
                    },
                    "right": {
                        "label": "Long run",
                        "title": "All inputs vary",
                        "text": "Defined by flexibility, not by a calendar length."
                    },
                    "narration": "In the short run at least one input is fixed. In the long run all inputs can vary."
                },
                {
                    "t": "formula",
                    "latex": "AP_L = \\frac{Q}{L}, \\quad MP_L = \\frac{\\Delta Q}{\\Delta L}",
                    "label": "Average and marginal product",
                    "example": "MP cuts AP at the maximum of AP",
                    "narration": "Average product is output divided by labor. Marginal product is the extra output from one more worker."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Crowded kitchen",
                    "tekst": "The tenth cook adds less than the fifth: the kitchen is only so big.",
                    "likovi": [
                        {
                            "lik": "kuhar",
                            "poza": "radi",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "stroj",
                            "natpis": "KITCHEN"
                        }
                    ],
                    "narration": "In a fixed kitchen, each extra cook adds less than the one before. That is diminishing marginal returns."
                },
                {
                    "t": "pitanje",
                    "question": "When MP is above AP, what happens to AP?",
                    "options": [
                        "It rises",
                        "It falls",
                        "It stays flat",
                        "It becomes zero"
                    ],
                    "correct": 0,
                    "explain": "When the marginal product exceeds the average, the average is pulled up.",
                    "narration": "When M P is above A P, what happens to A P?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Short run: one input fixed",
                        "Diminishing marginal returns: MP eventually falls",
                        "MP cuts AP at its maximum"
                    ],
                    "narration": "In short: with a fixed input, marginal product eventually falls, and it crosses average product at the maximum of the average."
                }
            ]
        },
        {
            "id": "prod-two-inputs",
            "title": "Isoquants and returns to scale",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Two variable inputs",
                    "subtitle": "Isoquants and scale",
                    "narration": "What if a firm can vary both labor and capital?"
                },
                {
                    "t": "pojam",
                    "term": "Isoquant",
                    "def": "A curve showing all combinations of two inputs that give the same output.",
                    "narration": "An isoquant shows all combinations of capital and labor that give the same output."
                },
                {
                    "t": "formula",
                    "latex": "MRTS = -\\frac{\\Delta K}{\\Delta L} = \\frac{MP_L}{MP_K}",
                    "label": "Marginal rate of technical substitution",
                    "example": "Slope of the isoquant, in absolute value",
                    "narration": "The M R T S is how much capital you can give up for one more unit of labor, and equals M P of L over M P of K."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Perfect substitutes",
                        "title": "Straight isoquants",
                        "text": "Inputs replace each other at a constant rate."
                    },
                    "right": {
                        "label": "Fixed proportions",
                        "title": "L-shaped isoquants",
                        "text": "Inputs must be used in a fixed ratio."
                    },
                    "narration": "Special cases: perfect substitutes have straight isoquants, fixed proportions, called Leontief, have L-shaped ones."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Returns to scale: scale ALL inputs",
                    "items": [
                        "Increasing: output more than doubles",
                        "Constant: output exactly doubles",
                        "Decreasing: output less than doubles"
                    ],
                    "narration": "Returns to scale ask what happens to output when all inputs double. More than double is increasing, exactly double is constant, less is decreasing."
                },
                {
                    "t": "pitanje",
                    "question": "All inputs double and output less than doubles. This is:",
                    "options": [
                        "Increasing returns",
                        "Constant returns",
                        "Decreasing returns",
                        "Diminishing marginal returns"
                    ],
                    "correct": 2,
                    "explain": "Output rising by less than the scaling of all inputs is decreasing returns to scale.",
                    "narration": "All inputs double and output less than doubles. What is this?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Isoquant: same output, different inputs",
                        "MRTS is the isoquant slope",
                        "Returns to scale differ from diminishing returns"
                    ],
                    "narration": "To remember: isoquants show input trade-offs, and returns to scale scale all inputs together."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "hkrvcf",
        question: 'What three decisions make up the theory of the firm’s production?',
        answer: '1. Production technology — how inputs turn into output\n2. Cost constraints — the prices of labor, capital and other inputs\n3. Input choices — how much of each input to use'
      },
      {
        id: "wrlgz1",
        question: 'What is a production function?',
        answer: 'The relationship giving the MAXIMUM output obtainable from each combination of inputs, given the technology:\n\\( Q = F(K, L) \\) (K = capital, L = labor).'
      },
      {
        id: "ajajwl",
        question: 'Short run vs. long run in production — what defines them?',
        answer: 'The short run is a period in which at least one input is FIXED (often capital). In the long run ALL inputs are variable. They are defined by flexibility, not a fixed calendar length.'
      },
      {
        id: "sdiakh",
        question: 'Define average product and marginal product of labor.',
        answer: '• Average product: output per worker, \\(AP_L = \\dfrac{Q}{L}\\)\n• Marginal product: extra output from one more worker, \\(MP_L = \\dfrac{\\Delta Q}{\\Delta L}\\)'
      },
      {
        id: "gmsmoj",
        question: 'State the law of diminishing marginal returns.',
        answer: 'As more of a variable input (e.g. labor) is added to fixed inputs, beyond some point the marginal product of that input declines. It is about the short run, not about bad workers.'
      },
      {
        id: "35sbnh",
        question: 'What is the relationship between MP and AP curves?',
        answer: 'When \\(MP_L > AP_L\\), average product is RISING; when \\(MP_L < AP_L\\), average product is FALLING. So \\(MP_L\\) crosses \\(AP_L\\) at the maximum of \\(AP_L\\).'
      },
      {
        id: "g369ze",
        question: 'What is an isoquant?',
        answer: 'A curve showing all combinations of two inputs (e.g. capital and labor) that yield the SAME output. An isoquant map shows several output levels.'
      },
      {
        id: "jmhoso",
        question: 'What is the marginal rate of technical substitution (MRTS)?',
        answer: 'The rate at which a firm can swap one input for another holding output constant — the magnitude of the isoquant’s slope:\n\\( MRTS = -\\dfrac{\\Delta K}{\\Delta L} = \\dfrac{MP_L}{MP_K} \\).\nIt diminishes along an isoquant.'
      },
      {
        id: "iredo8",
        question: 'Name the two special-case production functions.',
        answer: '• Perfect substitutes — inputs replace each other at a constant rate (straight-line isoquants).\n• Fixed proportions (Leontief) — inputs must be used in a fixed ratio (L-shaped isoquants).'
      },
      {
        id: "lr6itl",
        question: 'What are returns to scale?',
        answer: 'How output responds when ALL inputs are scaled up together:\n• Increasing — output more than doubles when inputs double\n• Constant — output exactly doubles\n• Decreasing — output less than doubles'
      }
    ],

    quiz: [
      {
        id: "qaf6uc",
        question: 'The production function \\(Q = F(K,L)\\) gives the:',
        options: ['Total cost of inputs', 'Maximum output from the inputs', 'Profit of the firm', 'Price of output'],
        correct: 1
      },
      {
        id: "pci2rw",
        question: 'Average product of labor is:',
        options: ['\\(\\Delta Q/\\Delta L\\)', '\\(Q/L\\)', '\\(L/Q\\)', '\\(Q\\times L\\)'],
        correct: 1
      },
      {
        id: "ssao4s",
        question: 'Marginal product of labor is:',
        options: ['\\(Q/L\\)', '\\(\\Delta Q/\\Delta L\\)', '\\(TC/Q\\)', '\\(\\Delta L/\\Delta Q\\)'],
        correct: 1
      },
      {
        id: "fem6t5",
        question: 'The law of diminishing marginal returns says that, beyond a point, marginal product:',
        options: ['Rises forever', 'Falls as more of the variable input is added', 'Stays constant', 'Becomes negative immediately'],
        correct: 1
      },
      {
        id: "ax6cdr",
        question: 'An isoquant shows input combinations that yield the same:',
        options: ['Cost', 'Output', 'Price', 'Profit'],
        correct: 1
      },
      {
        id: "d9fe2e",
        question: 'The MRTS equals the ratio:',
        options: ['\\(P_L/P_K\\)', '\\(MP_L/MP_K\\)', '\\(Q/L\\)', '\\(w/r\\)'],
        correct: 1
      },
      {
        id: "y4t3af",
        question: 'When \\(MP_L\\) is above \\(AP_L\\), average product is:',
        options: ['Falling', 'Rising', 'At its maximum', 'Zero'],
        correct: 1
      },
      {
        id: "px0rt7",
        question: 'A Leontief (fixed-proportions) technology uses inputs in:',
        options: ['Any ratio', 'A fixed ratio', 'Perfect substitution', 'Decreasing returns'],
        correct: 1
      },
      {
        id: "yq74kw",
        question: 'If doubling all inputs MORE than doubles output, the firm has:',
        options: ['Decreasing returns to scale', 'Increasing returns to scale', 'Constant returns to scale', 'Diminishing marginal returns'],
        correct: 1
      },
      {
        id: "9la19z",
        question: 'In the short run, at least one input is:',
        options: ['Variable', 'Fixed', 'Free', 'Doubled'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "wbx3ia",
        sentence: 'The relationship \\(Q = F(K, L)\\) is the _______ function.',
        answer: 'production'
      },
      {
        id: "w3t7bc",
        sentence: 'Output per worker, \\(Q/L\\), is the average _______ of labor.',
        answer: 'product'
      },
      {
        id: "c9pyhr",
        sentence: 'The extra output from one more worker is the _______ product of labor.',
        answer: 'marginal'
      },
      {
        id: "6siv8m",
        sentence: 'Adding more of a variable input to fixed inputs eventually makes marginal product _______.',
        answer: 'diminish',
        hint: 'The law of diminishing returns.'
      },
      {
        id: "502ssv",
        sentence: 'A curve of input combinations giving the same output is an _______.',
        answer: 'isoquant'
      },
      {
        id: "egfjwi",
        sentence: 'The slope of an isoquant is the marginal rate of technical _______.',
        answer: 'substitution'
      },
      {
        id: "49uv4f",
        sentence: 'When doubling inputs exactly doubles output, there are _______ returns to scale.',
        answer: 'constant'
      },
      {
        id: "bxp920",
        sentence: 'In the _______ run, all inputs are variable.',
        answer: 'long'
      }
    ],

    learn: {
      id: "0850kd",
      content:
        '<h3>Production</h3>' +
        '<p>The <strong>theory of the firm</strong> describes how firms turn inputs into output. Production decisions involve the <strong>technology</strong>, the <strong>cost</strong> of inputs, and the <strong>input mix</strong>. The <strong>production function</strong> gives the maximum output from each input combination:</p>' +
        '<div class="formula-box">\\[ Q = F(K, L) \\]</div>' +
        '<p>In the <strong>short run</strong> at least one input is fixed; in the <strong>long run</strong> all inputs vary.</p>' +

        '<h4>One variable input</h4>' +
        '<p>With labor variable and capital fixed:</p>' +
        '<div class="formula-box">\\[ AP_L = \\frac{Q}{L}, \\qquad MP_L = \\frac{\\Delta Q}{\\Delta L} \\]</div>' +
        '<p>The <strong>law of diminishing marginal returns</strong> says \\(MP_L\\) eventually falls as more workers crowd a fixed capital stock. Note the link: when \\(MP_L>AP_L\\), \\(AP_L\\) rises; when \\(MP_L<AP_L\\), \\(AP_L\\) falls — so MP cuts AP at its peak.</p>' +

        '<div class="tip-box">' +
        '<h4>Two variable inputs</h4>' +
        '<p>An <strong>isoquant</strong> shows the input combinations giving the same output. Its slope is the <strong>marginal rate of technical substitution</strong>:</p>' +
        '<div class="formula-box">\\[ MRTS = -\\frac{\\Delta K}{\\Delta L} = \\frac{MP_L}{MP_K} \\]</div>' +
        '<p>Special cases: <strong>perfect substitutes</strong> (straight isoquants) and <strong>fixed proportions / Leontief</strong> (L-shaped).</p>' +
        '</div>' +

        '<p class="highlight">Returns to scale describe scaling ALL inputs together: increasing, constant, or decreasing — distinct from diminishing returns to a single input in the short run.</p>',
      image: null
    }
  },

  costOfProduction: {
    id: "bvnrok",
    name: 'The Cost of Production',
    icon: 'fa-coins',
    color: '#ef4444',
    shorts: [
        {
            "id": "cost-measures",
            "title": "Short-run cost measures",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Costs",
                    "subtitle": "Fixed, variable, average and marginal",
                    "narration": "Let us build the cost curves of a restaurant."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Accounting",
                        "title": "Explicit costs",
                        "text": "Out-of-pocket expenses and depreciation."
                    },
                    "right": {
                        "label": "Economic",
                        "title": "Adds opportunity cost",
                        "text": "Also counts the owner's forgone salary."
                    },
                    "narration": "Economic cost adds the opportunity cost of all resources, such as the owner's forgone salary, to the accounting cost."
                },
                {
                    "t": "formula",
                    "latex": "TC = FC + VC, \\quad MC = \\frac{\\Delta TC}{\\Delta Q}",
                    "label": "Total and marginal cost",
                    "example": "Sunk costs are ignored in decisions",
                    "narration": "Total cost is fixed cost plus variable cost. Marginal cost is the extra cost of one more unit."
                },
                {
                    "t": "formula",
                    "latex": "ATC = \\frac{300}{10} = 30",
                    "label": "Worked example: Q = 10",
                    "example": "FC 100, VC 200: AFC 10, AVC 20, ATC 30",
                    "narration": "At ten units, fixed cost is one hundred and variable cost two hundred, so total cost is three hundred and average total cost is thirty."
                },
                {
                    "t": "pitanje",
                    "question": "At Q = 10, FC = 100 and VC = 200. What is AVC?",
                    "options": [
                        "10",
                        "20",
                        "30",
                        "300"
                    ],
                    "correct": 1,
                    "explain": "AVC equals variable cost divided by quantity: 200 divided by 10 equals 20.",
                    "narration": "At ten units, fixed cost is one hundred and variable cost is two hundred. What is average variable cost?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "TC equals FC plus VC",
                        "ATC equals AFC plus AVC",
                        "Ignore sunk costs"
                    ],
                    "narration": "In short: total cost is fixed plus variable, average total cost is average fixed plus average variable, and sunk costs are ignored."
                }
            ]
        },
        {
            "id": "cost-curves",
            "title": "Marginal cost and the average curves",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Cost curves",
                    "subtitle": "The U-shape and MC",
                    "narration": "Why do average cost curves look like a U?"
                },
                {
                    "t": "nabrajanje",
                    "heading": "Marginal and average costs",
                    "items": [
                        "ATC and AVC are U-shaped",
                        "MC cuts both at their minimum",
                        "AFC falls continuously"
                    ],
                    "narration": "ATC and AVC are U-shaped, and the marginal cost curve cuts both at their minimum. Average fixed cost always falls."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "MC below AVC",
                        "title": "Average falls",
                        "text": "While marginal cost is less than average, the average goes down."
                    },
                    "right": {
                        "label": "MC above AVC",
                        "title": "Average rises",
                        "text": "Once marginal cost exceeds the average, the average goes up."
                    },
                    "narration": "While M C is below the average, the average falls. Once M C is above it, the average rises."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Banquet hall",
                    "tekst": "Each extra guest costs less than the average until the hall fills up.",
                    "likovi": [
                        {
                            "lik": "konobar",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "COST"
                        }
                    ],
                    "narration": "Think of a banquet hall. As long as an extra guest costs less than the current average, the average cost per guest falls."
                },
                {
                    "t": "pitanje",
                    "question": "Where does MC cross the AVC curve?",
                    "options": [
                        "At its minimum",
                        "At its maximum",
                        "At zero output",
                        "Never"
                    ],
                    "correct": 0,
                    "explain": "MC cuts both AVC and ATC at their minimum points.",
                    "narration": "Where does M C cross the A V C curve?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "MC cuts ATC and AVC at their minimum",
                        "AFC keeps falling",
                        "ATC and AVC converge as output grows"
                    ],
                    "narration": "To remember: marginal cost crosses the averages at their lowest point."
                }
            ]
        },
        {
            "id": "cost-long-run",
            "title": "Long-run costs and economies of scale",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The long run",
                    "subtitle": "Cheapest input mix and scale",
                    "narration": "In the long run all inputs can change."
                },
                {
                    "t": "formula",
                    "latex": "MRTS = \\frac{w}{r}",
                    "label": "Cost-minimizing rule",
                    "example": "Same as MP_L / w = MP_K / r",
                    "narration": "The firm minimizes cost where the isoquant is tangent to the isocost line: the M R T S equals the wage over the rental rate of capital."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Economies of scale",
                        "title": "LAC falls",
                        "text": "Doubling output costs less than double."
                    },
                    "right": {
                        "label": "Diseconomies",
                        "title": "LAC rises",
                        "text": "Doubling output costs more than double."
                    },
                    "narration": "Economies of scale mean long-run average cost falls as output rises. Diseconomies mean it rises."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Scope",
                        "title": "Products together",
                        "text": "Cheaper to make several products together."
                    },
                    "right": {
                        "label": "Learning curve",
                        "title": "Cumulative experience",
                        "text": "Average cost falls as experience grows."
                    },
                    "narration": "Economies of scope make joint production cheaper. The learning curve lowers cost with experience, which is different from scale."
                },
                {
                    "t": "pitanje",
                    "question": "Long-run average cost rises as output grows. This is:",
                    "options": [
                        "Economies of scale",
                        "Diseconomies of scale",
                        "Economies of scope",
                        "The learning curve"
                    ],
                    "correct": 1,
                    "explain": "Rising long-run average cost is the definition of diseconomies of scale.",
                    "narration": "Long-run average cost rises as output grows. What is this called?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "MRTS equals w over r at the optimum",
                        "Scale: falling, constant, then rising LAC",
                        "Scope and learning lower costs further"
                    ],
                    "narration": "In short: minimize cost at the tangency, and watch economies and diseconomies of scale."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "x82xf9",
        question: 'Economic cost vs. accounting cost — what is the difference?',
        answer: 'Accounting cost counts explicit out-of-pocket expenses (and depreciation). Economic cost also includes the OPPORTUNITY cost of all resources — e.g. the salary the owner gives up, or the return on capital used in the business.'
      },
      {
        id: "rz85du",
        question: 'What is opportunity cost, and what is a sunk cost?',
        answer: 'Opportunity cost is the value of the best alternative forgone when a resource is used. A sunk cost is an expenditure already made and unrecoverable — it should be IGNORED in current decisions.'
      },
      {
        id: "rijgs4",
        question: 'Distinguish fixed cost (FC) and variable cost (VC), and write total cost.',
        answer: 'Fixed cost does not change with output (paid even at \\(Q=0\\)); variable cost rises with output. Total cost is their sum:\n\\( TC = FC + VC \\)'
      },
      {
        id: "qzy6qz",
        question: 'Define marginal cost.',
        answer: 'The extra cost of producing one more unit:\n\\( MC = \\dfrac{\\Delta TC}{\\Delta Q} = \\dfrac{\\Delta VC}{\\Delta Q} \\) (since FC does not change).'
      },
      {
        id: "mb4zib",
        question: 'Write the three average cost measures.',
        answer: '\\( ATC = \\dfrac{TC}{Q}, \\quad AFC = \\dfrac{FC}{Q}, \\quad AVC = \\dfrac{VC}{Q} \\)\nand they satisfy \\( ATC = AFC + AVC \\).'
      },
      {
        id: "jqp7kl",
        question: 'How does the marginal cost curve relate to AVC and ATC?',
        answer: 'MC cuts both AVC and ATC at their MINIMUM points. While \\(MC<AVC\\) average cost falls; while \\(MC>AVC\\) it rises. ATC and AVC are U-shaped.'
      },
      {
        id: "1vu2ip",
        question: 'What happens to average fixed cost (AFC) as output rises?',
        answer: 'AFC = FC/Q falls continuously as output rises (fixed cost is spread over more units) — the gap between ATC and AVC narrows.'
      },
      {
        id: "3q5ioq",
        question: 'What is the cost-minimizing input rule in the long run?',
        answer: 'Choose inputs where the isoquant is tangent to the isocost line:\n\\( MRTS = \\dfrac{w}{r} \\quad\\Longleftrightarrow\\quad \\dfrac{MP_L}{w} = \\dfrac{MP_K}{r} \\)\n(the marginal product per dollar is equal across inputs).'
      },
      {
        id: "ul1lbf",
        question: 'Economies vs. diseconomies of scale — define them.',
        answer: '• Economies of scale: long-run average cost FALLS as output rises (doubling output costs less than double).\n• Diseconomies of scale: long-run average cost RISES with output (doubling output costs more than double).'
      },
      {
        id: "lz00ox",
        question: 'What are economies of scope and the learning curve?',
        answer: '• Economies of scope: it is cheaper to produce several products together than separately.\n• Learning curve: average cost falls as cumulative experience (output) grows — distinct from economies of scale.'
      }
    ],

    quiz: [
      {
        id: "pi697o",
        question: 'Total cost equals fixed cost plus:',
        options: ['Marginal cost', 'Variable cost', 'Average cost', 'Sunk cost'],
        correct: 1
      },
      {
        id: "b3ylzl",
        question: 'Marginal cost is:',
        options: ['\\(TC/Q\\)', '\\(\\Delta TC/\\Delta Q\\)', '\\(FC/Q\\)', '\\(VC\\times Q\\)'],
        correct: 1
      },
      {
        id: "gwzw2t",
        question: 'Average total cost equals:',
        options: ['\\(\\Delta TC/\\Delta Q\\)', '\\(TC/Q\\)', '\\(FC+VC\\)', '\\(AVC-AFC\\)'],
        correct: 1
      },
      {
        id: "4ernwv",
        question: 'ATC equals AVC plus:',
        options: ['MC', 'AFC', 'TC', 'FC'],
        correct: 1
      },
      {
        id: "igzfge",
        question: 'The marginal cost curve crosses AVC and ATC at their:',
        options: ['Maximum points', 'Minimum points', 'Vertical intercepts', 'Midpoints'],
        correct: 1
      },
      {
        id: "yspv3h",
        question: 'A cost already incurred that cannot be recovered is a:',
        options: ['Variable cost', 'Sunk cost', 'Marginal cost', 'Fixed-but-recoverable cost'],
        correct: 1
      },
      {
        id: "3q5m9a",
        question: 'Economic cost differs from accounting cost by also including:',
        options: ['Sales tax', 'Opportunity cost', 'Depreciation only', 'Marginal revenue'],
        correct: 1
      },
      {
        id: "wc9yip",
        question: 'As output rises, average fixed cost (AFC):',
        options: ['Rises', 'Always falls', 'Stays constant', 'Is U-shaped'],
        correct: 1
      },
      {
        id: "m1rg2b",
        question: 'If doubling output LESS than doubles total cost, the firm has economies of:',
        options: ['Scope', 'Scale', 'Density', 'Learning'],
        correct: 1
      },
      {
        id: "94h5l2",
        question: 'Long-run cost is minimized where the MRTS equals:',
        options: ['\\(MP_L/MP_K\\) only', 'The input-price ratio \\(w/r\\)', 'Total cost', 'Marginal revenue'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "yy3yqy",
        sentence: 'Total cost is fixed cost plus _______ cost.',
        answer: 'variable'
      },
      {
        id: "p9mkrq",
        sentence: 'The change in total cost from one more unit is _______ cost.',
        answer: 'marginal'
      },
      {
        id: "vltet7",
        sentence: 'Average total cost equals total cost divided by _______.',
        answer: 'quantity',
        hint: '\\(ATC = TC/Q\\).'
      },
      {
        id: "97shgi",
        sentence: 'ATC is the sum of AVC and average _______ cost.',
        answer: 'fixed'
      },
      {
        id: "3uoqt0",
        sentence: 'A cost already incurred and unrecoverable is a _______ cost.',
        answer: 'sunk'
      },
      {
        id: "93uqcy",
        sentence: 'Economic cost includes accounting cost plus _______ cost.',
        answer: 'opportunity'
      },
      {
        id: "uk81ye",
        sentence: 'When long-run average cost falls as output rises, there are economies of _______.',
        answer: 'scale'
      },
      {
        id: "ocjybs",
        sentence: 'Average fixed cost _______ as output increases.',
        answer: 'falls'
      }
    ],

    learn: {
      id: "yu2hwm",
      content:
        '<h3>The Cost of Production</h3>' +
        '<p>Firms care about <strong>economic cost</strong>, which adds the <strong>opportunity cost</strong> of all resources (e.g. the owner’s forgone salary) to accounting cost. <strong>Sunk costs</strong> — already spent and unrecoverable — are irrelevant to decisions.</p>' +

        '<h4>Short-run costs</h4>' +
        '<p>Split total cost into fixed and variable parts, then derive the averages and the margin:</p>' +
        '<div class="formula-box">\\[ TC = FC + VC, \\qquad MC = \\frac{\\Delta TC}{\\Delta Q} = \\frac{\\Delta VC}{\\Delta Q} \\]</div>' +
        '<div class="formula-box">\\[ ATC = \\frac{TC}{Q}, \\quad AFC = \\frac{FC}{Q}, \\quad AVC = \\frac{VC}{Q}, \\quad ATC = AFC + AVC \\]</div>' +

        '<div class="example-box">' +
        '<h4>Worked example — cost measures</h4>' +
        '<p>At \\(Q = 10\\): fixed cost \\(FC = 100\\), variable cost \\(VC = 200\\) (USD).</p>' +
        '<div class="formula-box">\\[ TC = 100 + 200 = 300, \\quad ATC = \\frac{300}{10} = 30 \\]</div>' +
        '<div class="formula-box">\\[ AFC = \\frac{100}{10} = 10, \\qquad AVC = \\frac{200}{10} = 20 \\]</div>' +
        '<p>Check: \\(AFC + AVC = 10 + 20 = 30 = ATC\\). ✓</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>The marginal–average relationship</h4>' +
        '<p>ATC and AVC are U-shaped, and <strong>MC cuts each at its minimum</strong>. While \\(MC < AVC\\) the average falls; once \\(MC > AVC\\) it rises. <strong>AFC</strong> falls continuously, so ATC and AVC converge as output grows.</p>' +
        '</div>' +

        '<h4>Long-run costs</h4>' +
        '<p>In the long run the firm picks the cheapest input mix where an isoquant is tangent to an isocost line:</p>' +
        '<div class="formula-box">\\[ MRTS = \\frac{w}{r} \\quad\\Longleftrightarrow\\quad \\frac{MP_L}{w} = \\frac{MP_K}{r} \\]</div>' +
        '<p class="highlight">Long-run average cost shows economies of scale (falling), then constant, then diseconomies (rising); economies of scope and the learning curve lower costs further.</p>',
      image: null
    }
  }
};

// Izloži na window — IME mora odgovarati data/catalog.js -> content.resolve
if (typeof window !== 'undefined') { window.microeconomicsM1 = microeconomicsM1; }
if (typeof module !== 'undefined' && module.exports) { module.exports = microeconomicsM1; }
