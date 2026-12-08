// ===== MICROECONOMICS — 2. KOLOKVIJ (K2) =====
// Pindyck & Rubinfeld, Microeconomics, 9th ed. — Chapters 8, 9, 10, 12, 13, 14, 18
// (deck teaching units TU7–TU13).
// K1/K2 granica iz službenog DINP rasporeda predavanja: K1 = Ch 1–7, K2 = Ch 8,9,10,12,13,14,18.
//
// ⚠ KVANTITATIVNI PREDMET — koristi KaTeX (ADR-009). Konvencija (docs/architecture/CONTENT_SCHEMA.md):
//   inline  \( ... \)   (u JS stringu: "\\( ... \\)")
//   display \[ ... \] / $$ ... $$
//   Jedan `$` se NE koristi (valuta → "USD"). LaTeX backslash u stringu = "\\".

const microeconomicsM2 = {
  profitMaximization: {
    id: "t12q5f",
    name: 'Profit Maximization & Competitive Supply',
    icon: 'fa-bullseye',
    color: '#0ea5e9',
    shorts: [
        {
            "id": "pm-mr-mc",
            "title": "Profit maximization: MR equals MC",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Profit maximization",
                    "subtitle": "Where the last unit pays for itself",
                    "narration": "How much should a firm produce? Until the last unit just pays for itself."
                },
                {
                    "t": "formula",
                    "latex": "\\pi = TR - TC",
                    "label": "Profit",
                    "example": "Revenue minus total cost",
                    "narration": "Profit is total revenue minus total cost."
                },
                {
                    "t": "formula",
                    "latex": "MR = MC",
                    "label": "Profit-maximizing rule",
                    "example": "If MR exceeds MC, produce more; if less, produce less",
                    "narration": "Profit is highest where marginal revenue equals marginal cost."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "MR greater than MC",
                        "title": "Produce more",
                        "text": "The extra unit adds more revenue than cost."
                    },
                    "right": {
                        "label": "MR less than MC",
                        "title": "Produce less",
                        "text": "The extra unit costs more than it earns."
                    },
                    "narration": "If marginal revenue exceeds marginal cost, expand output. If it is lower, cut output."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "A restaurant decides",
                    "tekst": "Is one more table of guests worth it?",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "MR = MC"
                        }
                    ],
                    "narration": "A restaurant owner asks whether another table of guests adds more revenue than cost. Stop when the two are equal."
                },
                {
                    "t": "pitanje",
                    "question": "At the profit-maximizing output, which condition holds?",
                    "options": [
                        "TR equals TC",
                        "MR equals MC",
                        "Price equals zero",
                        "AVC equals AFC"
                    ],
                    "correct": 1,
                    "explain": "Profit is maximized where marginal revenue equals marginal cost.",
                    "narration": "At the profit maximizing output, which condition holds?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Profit is TR minus TC",
                        "Maximize where MR equals MC",
                        "MR above MC: expand"
                    ],
                    "narration": "In short: keep producing while the extra unit adds more than it costs, and stop where MR equals MC."
                }
            ]
        },
        {
            "id": "pm-price-taker",
            "title": "The competitive firm and its supply",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The price taker",
                    "subtitle": "Competitive firm choices",
                    "narration": "Under perfect competition the firm cannot move the price."
                },
                {
                    "t": "pojam",
                    "term": "Price taker",
                    "def": "One of many sellers of a homogeneous product. It faces a horizontal demand curve, so P equals AR equals MR.",
                    "narration": "A price taker sells a homogeneous product among many sellers, so it faces a horizontal demand curve and price equals marginal revenue."
                },
                {
                    "t": "formula",
                    "latex": "P = MR = MC \\Rightarrow 20 = 2Q \\Rightarrow Q = 10",
                    "label": "Choosing output",
                    "example": "Price 20, MC equals 2Q; at price 30 output is 15",
                    "narration": "With price twenty and marginal cost two Q, set twenty equal to two Q, so output is ten. At price thirty, output is fifteen."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Price covers AVC",
                        "title": "Keep producing",
                        "text": "Supply along MC above minimum AVC."
                    },
                    "right": {
                        "label": "Price below AVC",
                        "title": "Shut down",
                        "text": "Lose only the fixed cost."
                    },
                    "narration": "In the short run the firm produces only if price covers average variable cost. Otherwise it shuts down and loses just its fixed cost."
                },
                {
                    "t": "pitanje",
                    "question": "Price is 20 and MC equals 2Q. What output maximizes profit?",
                    "options": [
                        "5",
                        "10",
                        "20",
                        "40"
                    ],
                    "correct": 1,
                    "explain": "Set P equal to MC: 20 equals 2Q, so Q equals 10.",
                    "narration": "Price is twenty and marginal cost is two Q. What output maximizes profit?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Price taker: P equals MR",
                        "Produce where P equals MC",
                        "Shut down if P is below AVC"
                    ],
                    "narration": "To remember: a price taker sets price equal to marginal cost, and shuts down if price falls below average variable cost."
                }
            ]
        },
        {
            "id": "pm-long-run",
            "title": "Long-run competitive equilibrium",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The long run",
                    "subtitle": "Zero economic profit",
                    "narration": "What happens when profits attract new firms?"
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Positive profit",
                        "title": "Entry",
                        "text": "New firms enter, supply rises, price falls."
                    },
                    "right": {
                        "label": "Losses",
                        "title": "Exit",
                        "text": "Firms leave, supply falls, price rises."
                    },
                    "narration": "Positive profit attracts entry, which lowers the price. Losses drive exit, which raises it."
                },
                {
                    "t": "formula",
                    "latex": "P = MR = LMC = \\min(LAC)",
                    "label": "Long-run equilibrium",
                    "example": "Economic profit is zero",
                    "narration": "In long-run equilibrium price equals marginal revenue equals long-run marginal cost equals the minimum of long-run average cost."
                },
                {
                    "t": "pojam",
                    "term": "Economic rent",
                    "def": "Payment to an input above its opportunity cost. It arises for inputs in fixed or limited supply, such as especially productive land.",
                    "narration": "Economic rent is payment above an input's opportunity cost, which arises when supply is fixed."
                },
                {
                    "t": "prizor",
                    "pozadina": "grad",
                    "naslov": "Beach restaurants",
                    "tekst": "When the profit is high, more restaurants open along the beach.",
                    "likovi": [
                        {
                            "lik": "konobar",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "zgrada",
                            "natpis": "CAFE"
                        }
                    ],
                    "narration": "When beach cafes earn big profits, new ones open until profit is competed away."
                },
                {
                    "t": "pitanje",
                    "question": "Zero economic profit in the long run means firms earn:",
                    "options": [
                        "Nothing at all",
                        "A normal return",
                        "Negative returns",
                        "Monopoly rent"
                    ],
                    "correct": 1,
                    "explain": "Zero economic profit still includes a normal competitive return on resources.",
                    "narration": "Zero economic profit in the long run means firms earn what?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Free entry competes profit away",
                        "Each firm sits at minimum LAC",
                        "Zero economic profit means a normal return"
                    ],
                    "narration": "In short: entry and exit drive profit to zero, and firms end up at the bottom of their long-run average cost curve."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "yltex8",
        question: 'How is profit defined, and what does a firm maximize?',
        answer: 'Profit is total revenue minus total cost:\n\\( \\pi = TR - TC \\)\nThe firm chooses the output level that makes this difference as large as possible.'
      },
      {
        id: "5pxwd8",
        question: 'State the profit-maximizing rule for any firm.',
        answer: 'Produce the output where marginal revenue equals marginal cost:\n\\( MR = MC \\)\nIf \\(MR > MC\\), producing more adds to profit; if \\(MR < MC\\), cutting output raises profit.'
      },
      {
        id: "zgyl33",
        question: 'Why is a perfectly competitive firm a "price taker", and what does that imply for MR?',
        answer: 'It is one of many sellers of a homogeneous product, so it cannot influence the market price — it faces a horizontal (infinitely elastic) demand curve at the market price. Therefore price equals average and marginal revenue:\n\\( P = AR = MR \\)\nso the profit-max condition becomes \\( P = MR = MC \\).'
      },
      {
        id: "wm2q5h",
        question: 'List the four market structures.',
        answer: '1. Perfect competition — many firms, homogeneous product\n2. Monopoly — a single seller\n3. Monopolistic competition — many firms, DIFFERENTIATED products, free entry\n4. Oligopoly — a few firms, entry possible but not easy'
      },
      {
        id: "tm4sm9",
        question: 'What are the defining characteristics of perfect competition?',
        answer: '• A great number of buyers and sellers\n• A homogeneous (identical) product\n• Perfect mobility of resources\n• Perfect knowledge of present and future prices, costs and opportunities\nEach firm is a price taker.'
      },
      {
        id: "v77ypp",
        question: 'What is the short-run shut-down rule?',
        answer: 'A competitive firm keeps producing as long as price covers average variable cost (\\(P \\ge AVC\\)). If \\(P < AVC\\) it shuts down, because it would lose less by producing nothing (it still pays fixed cost either way).'
      },
      {
        id: "68xehk",
        question: 'What is the short-run supply curve of a competitive firm?',
        answer: 'The rising portion of its marginal cost curve that lies ABOVE the average variable cost curve. Below the minimum of AVC the firm supplies zero (shut-down).'
      },
      {
        id: "ijy3o6",
        question: 'Distinguish producer surplus from profit.',
        answer: 'Producer surplus is the sum, over all units, of the difference between price and marginal cost (price minus variable cost) — it is revenue minus VARIABLE cost. Profit is revenue minus TOTAL cost. They differ by fixed cost: producer surplus exceeds profit by the amount of fixed cost.'
      },
      {
        id: "7q68sw",
        question: 'What conditions hold in long-run competitive equilibrium?',
        answer: '1. Every firm maximizes profit (\\(P = MR = MC\\)).\n2. No firm has an incentive to enter or exit — economic profit is ZERO.\n3. The price clears the market (quantity supplied = quantity demanded).\nFirms produce at the lowest point of their long-run average cost curve: \\( P = MR = LMC = \\min(LAC) \\).'
      },
      {
        id: "ve6wg5",
        question: 'Why is long-run economic profit zero in perfect competition?',
        answer: 'Free entry: if firms earn positive economic profit, new firms enter, supply rises and price falls until profit is competed away to zero. Losses cause exit, raising price back to break-even. Zero ECONOMIC profit still means a normal return on resources.'
      },
      {
        id: "rt1kcz",
        question: 'What is economic rent?',
        answer: 'The amount firms are willing to pay for an input ABOVE the minimum amount needed to obtain it (its opportunity cost). It arises for inputs in fixed/limited supply (e.g. especially productive land).'
      }
    ],

    quiz: [
      {
        id: "tramni",
        question: 'Every profit-maximizing firm produces where:',
        options: ['\\(P = AVC\\)', '\\(MR = MC\\)', '\\(TR = TC\\)', '\\(AFC = 0\\)'],
        correct: 1
      },
      {
        id: "urbfip",
        question: 'For a perfectly competitive firm, marginal revenue equals:',
        options: ['Marginal cost only', 'The market price', 'Average fixed cost', 'Total revenue'],
        correct: 1
      },
      {
        id: "gr2nen",
        question: 'A competitive firm is best described as a:',
        options: ['Price maker', 'Price taker', 'Quantity taker only', 'Monopolist'],
        correct: 1
      },
      {
        id: "82fh1x",
        question: 'In the short run a competitive firm shuts down when:',
        options: ['\\(P < AVC\\)', '\\(P < ATC\\)', 'Profit is zero', '\\(MR = MC\\)'],
        correct: 0
      },
      {
        id: "pln67z",
        question: 'The short-run supply curve of a competitive firm is the MC curve above:',
        options: ['ATC', 'AVC', 'AFC', 'MR'],
        correct: 1
      },
      {
        id: "uj2q6b",
        question: 'A homogeneous product and a great many sellers are features of:',
        options: ['Monopoly', 'Perfect competition', 'Oligopoly', 'Monopsony'],
        correct: 1
      },
      {
        id: "ez57us",
        question: 'In long-run competitive equilibrium, economic profit is:',
        options: ['Maximized and large', 'Zero', 'Negative', 'Equal to fixed cost'],
        correct: 1
      },
      {
        id: "fxf2fy",
        question: 'Producer surplus exceeds profit by the amount of:',
        options: ['Variable cost', 'Fixed cost', 'Marginal cost', 'Consumer surplus'],
        correct: 1
      },
      {
        id: "nmax4k",
        question: 'In the long run a competitive firm produces at the:',
        options: ['Lowest point of its LAC curve', 'Highest point of its demand curve', 'Shut-down point', 'Point where \\(MR > MC\\)'],
        correct: 0
      },
      {
        id: "2wubw5",
        question: 'Payment to an input above the minimum needed to obtain it is called:',
        options: ['Marginal cost', 'Economic rent', 'Producer surplus', 'A sunk cost'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "dxizzu",
        sentence: 'Profit equals total revenue minus total _______.',
        answer: 'cost'
      },
      {
        id: "tlq7nf",
        sentence: 'Every firm maximizes profit where marginal revenue equals marginal _______.',
        answer: 'cost'
      },
      {
        id: "c8c8u5",
        sentence: 'For a competitive firm price equals marginal revenue, so it produces where P equals _______.',
        answer: 'MC',
        hint: '\\(P = MR = MC\\).'
      },
      {
        id: "86ujm3",
        sentence: 'A competitive firm is a price _______.',
        answer: 'taker'
      },
      {
        id: "s3y6rm",
        sentence: 'In the short run a firm shuts down if price is below average _______ cost.',
        answer: 'variable'
      },
      {
        id: "zvfxzs",
        sentence: 'In long-run competitive equilibrium economic profit is _______.',
        answer: 'zero'
      },
      {
        id: "n5s7cq",
        sentence: 'The firm’s short-run supply curve is its MC curve above the _______ curve.',
        answer: 'AVC'
      },
      {
        id: "spngfi",
        sentence: 'Payment to an input above its opportunity cost is economic _______.',
        answer: 'rent'
      }
    ],

    learn: {
      id: "twkk6o",
      content:
        '<h3>Profit Maximization &amp; Competitive Supply</h3>' +
        '<p>A firm maximizes <strong>profit</strong>, the gap between revenue and cost:</p>' +
        '<div class="formula-box">\\[ \\pi = TR - TC \\]</div>' +
        '<p>Profit is largest at the output where the last unit just pays for itself — where <strong>marginal revenue equals marginal cost</strong>:</p>' +
        '<div class="formula-box">\\[ MR = MC \\]</div>' +

        '<h4>The competitive firm is a price taker</h4>' +
        '<p>Under perfect competition there are many sellers of a homogeneous product, so a single firm cannot move the price. It faces a horizontal demand curve at the market price, which makes price, average revenue and marginal revenue all equal:</p>' +
        '<div class="formula-box">\\[ P = AR = MR \\quad\\Longrightarrow\\quad P = MR = MC \\]</div>' +

        '<div class="example-box">' +
        '<h4>Worked example — choosing output</h4>' +
        '<p>The market price is \\(P = 20\\) (USD) and the firm’s marginal cost is \\(MC = 2Q\\).</p>' +
        '<div class="formula-box">\\[ P = MC \\;\\Rightarrow\\; 20 = 2Q \\;\\Rightarrow\\; Q = 10 \\]</div>' +
        '<p>The firm supplies 10 units. If the price rose to 30, it would produce where \\(30 = 2Q\\), i.e. \\(Q = 15\\) — tracing out its supply curve along MC.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Shut-down rule &amp; the supply curve</h4>' +
        '<p>In the short run the firm produces only if price covers average variable cost (\\(P \\ge AVC\\)); otherwise it shuts down and loses just its fixed cost. Its <strong>short-run supply curve</strong> is therefore the part of MC lying above minimum AVC.</p>' +
        '</div>' +

        '<h4>The long run: zero economic profit</h4>' +
        '<p>With free entry and exit, positive profit attracts new firms (raising supply, lowering price) and losses drive firms out, until profit is competed away. In equilibrium every firm sits at the bottom of its long-run average cost curve:</p>' +
        '<div class="formula-box">\\[ P = MR = LMC = \\min(LAC), \\qquad \\pi = 0 \\]</div>' +
        '<p class="highlight">Zero economic profit still means a normal (competitive) return; inputs in fixed supply earn economic rent — payment above their opportunity cost.</p>',
      image: null
    }
  },

  competitiveMarkets: {
    id: "s1uewi",
    name: 'Analysis of Competitive Markets',
    icon: 'fa-scale-balanced',
    color: '#14b8a6',
    shorts: [
        {
            "id": "cm-surplus",
            "title": "Consumer and producer surplus",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Market well-being",
                    "subtitle": "Consumer and producer surplus",
                    "narration": "How do we measure who gains from a market?"
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Consumer surplus",
                        "title": "Willingness minus price",
                        "text": "Value to buyers above what they pay."
                    },
                    "right": {
                        "label": "Producer surplus",
                        "title": "Price minus minimum",
                        "text": "Price received above the seller's minimum."
                    },
                    "narration": "Consumer surplus is what buyers would pay minus what they pay. Producer surplus is the price received above the seller's minimum."
                },
                {
                    "t": "formula",
                    "latex": "CS = \\tfrac{1}{2} (100 - 40) \\times 60 = 1800",
                    "label": "Worked example",
                    "example": "Demand P = 100 minus Q, price 40, so Q is 60",
                    "narration": "Demand is a hundred minus Q. At price forty, quantity is sixty. The triangle is a half times sixty times sixty, which is eighteen hundred."
                },
                {
                    "t": "pitanje",
                    "question": "Demand P = 100 - Q, price 40. What is consumer surplus?",
                    "options": [
                        "1200",
                        "1800",
                        "2400",
                        "3600"
                    ],
                    "correct": 1,
                    "explain": "Half of base 60 times height 60 equals 1,800.",
                    "narration": "Demand is a hundred minus Q and price is forty. What is consumer surplus?"
                },
                {
                    "t": "pojam",
                    "term": "Efficiency",
                    "def": "A competitive equilibrium maximizes the sum of consumer and producer surplus, so it is efficient. Market failure comes mainly from externalities and missing information.",
                    "narration": "Competitive equilibrium maximizes the sum of both surpluses, so it is efficient. Markets fail mainly because of externalities and missing information."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "CS and PS measure market gains",
                        "Competitive equilibrium is efficient",
                        "Failure: externalities, missing information"
                    ],
                    "narration": "In short: competitive markets maximize total surplus."
                }
            ]
        },
        {
            "id": "cm-controls",
            "title": "Price controls and deadweight loss",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Price controls",
                    "subtitle": "Ceilings, floors and losses",
                    "narration": "What happens when government fixes a price?"
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Price ceiling",
                        "title": "Below equilibrium",
                        "text": "Binding ceiling causes a shortage."
                    },
                    "right": {
                        "label": "Price floor",
                        "title": "Above equilibrium",
                        "text": "Binding floor causes a surplus, such as a minimum wage."
                    },
                    "narration": "A binding ceiling below equilibrium causes a shortage. A binding floor above equilibrium causes a surplus."
                },
                {
                    "t": "pojam",
                    "term": "Deadweight loss",
                    "def": "The net loss of total surplus when a distortion moves output away from the competitive quantity. Mutually beneficial trades no longer happen.",
                    "narration": "Deadweight loss is the loss of total surplus when output moves away from the competitive quantity."
                },
                {
                    "t": "prizor",
                    "pozadina": "grad",
                    "naslov": "Capped room rates",
                    "tekst": "A cap on room rates leaves tourists queuing for scarce beds.",
                    "likovi": [
                        {
                            "lik": "turist",
                            "poza": "stoji",
                            "raspolozenje": "tuzan"
                        },
                        {
                            "lik": "recepcionar",
                            "poza": "mase",
                            "raspolozenje": "tuzan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "zgrada",
                            "natpis": "FULL"
                        }
                    ],
                    "narration": "If room rates are capped below the market price, more tourists want beds than hotels offer. That is a shortage."
                },
                {
                    "t": "pitanje",
                    "question": "A binding price floor above equilibrium causes:",
                    "options": [
                        "A shortage",
                        "A surplus",
                        "No change",
                        "Higher efficiency"
                    ],
                    "correct": 1,
                    "explain": "Above equilibrium, quantity supplied exceeds quantity demanded: a surplus.",
                    "narration": "A binding price floor above equilibrium causes what?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Ceiling below equilibrium: shortage",
                        "Floor above equilibrium: surplus",
                        "Both create deadweight loss"
                    ],
                    "narration": "To remember: controls move quantity away from the efficient level and create deadweight loss."
                }
            ]
        },
        {
            "id": "cm-taxes",
            "title": "Taxes, subsidies and incidence",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Taxes and subsidies",
                    "subtitle": "Who really pays?",
                    "narration": "Who bears a tax is not decided by who writes the cheque."
                },
                {
                    "t": "pojam",
                    "term": "Specific tax",
                    "def": "A fixed amount per unit sold. It raises the price buyers pay and lowers the price sellers receive.",
                    "narration": "A specific tax is a fixed amount per unit. Buyers pay more and sellers receive less."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Demand more inelastic",
                        "title": "Buyers bear more",
                        "text": "Price rises a lot for buyers."
                    },
                    "right": {
                        "label": "Supply more inelastic",
                        "title": "Sellers bear more",
                        "text": "Sellers absorb most of the tax."
                    },
                    "narration": "The more inelastic side of the market bears the larger share of the tax."
                },
                {
                    "t": "pitanje",
                    "question": "Who bears more of a tax?",
                    "options": [
                        "The side that legally pays",
                        "The more inelastic side",
                        "The more elastic side",
                        "Always the seller"
                    ],
                    "correct": 1,
                    "explain": "Incidence depends on elasticity: the more inelastic side bears the larger share.",
                    "narration": "Who bears more of a tax?"
                },
                {
                    "t": "pojam",
                    "term": "Subsidy",
                    "def": "A negative tax that pushes output above the efficient level. Quotas, tariffs, supports, taxes and subsidies all create deadweight loss.",
                    "narration": "A subsidy is a negative tax. It pushes output above the efficient level, and so creates deadweight loss."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Incidence depends on elasticity",
                        "More inelastic side pays more",
                        "Subsidies push output above efficient"
                    ],
                    "narration": "In short: elasticity, not the legal payer, decides who bears a tax."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "wbam55",
        question: 'What are consumer surplus and producer surplus?',
        answer: 'Consumer surplus is the difference between what consumers are willing to pay and what they actually pay (area under the demand curve, above the price). Producer surplus is the difference between the price received and the minimum suppliers would accept (area above the supply curve, below the price).'
      },
      {
        id: "0xg30o",
        question: 'What is deadweight loss?',
        answer: 'The net loss of total surplus (consumer + producer) caused by a market distortion — such as a price control, tax, quota or monopoly — that moves output away from the competitive equilibrium quantity. It represents mutually beneficial trades that no longer happen.'
      },
      {
        id: "y293kp",
        question: 'What does a price ceiling (below equilibrium) do?',
        answer: 'A binding price ceiling holds price BELOW the market-clearing level → quantity demanded exceeds quantity supplied (a SHORTAGE). Consumers who still buy gain, but the reduced quantity creates a deadweight loss.'
      },
      {
        id: "g0qbud",
        question: 'What does a price floor / price support (above equilibrium) do?',
        answer: 'A binding price floor holds price ABOVE the market-clearing level → quantity supplied exceeds quantity demanded (a SURPLUS). A minimum wage and agricultural price supports are examples; they also create deadweight loss (and, with supports, a government purchase cost).'
      },
      {
        id: "4au0wt",
        question: 'When is a competitive market economically efficient, and what is market failure?',
        answer: 'A competitive market maximizes the sum of consumer and producer surplus, so it is efficient. MARKET FAILURE occurs when unregulated markets are inefficient — chiefly because of externalities or a lack of information.'
      },
      {
        id: "kh6o5l",
        question: 'What is a specific tax, and who bears its burden (tax incidence)?',
        answer: 'A specific tax is a fixed amount of money per unit sold. The INCIDENCE (who actually bears it) does not depend on who legally pays it — it falls more heavily on the side of the market that is LESS elastic (more inelastic). The tax also creates a deadweight loss.'
      },
      {
        id: "cmkd41",
        question: 'How does relative elasticity determine who bears a tax?',
        answer: 'The more INELASTIC side bears the larger share. If demand is more inelastic than supply, buyers pay most of the tax (price rises a lot); if supply is more inelastic, sellers absorb most of it.'
      },
      {
        id: "5jzie9",
        question: 'What is the effect of a production quota or import quota?',
        answer: 'A quota restricts the quantity that may be produced or imported, pushing price up. Consumers lose surplus; domestic producers (or quota/license holders) gain; the restriction on quantity creates a deadweight loss.'
      },
      {
        id: "utp086",
        question: 'What is the effect of a subsidy?',
        answer: 'A subsidy is a negative tax — a payment per unit that lowers the price buyers pay and raises the price sellers receive, increasing the quantity traded ABOVE the efficient level. It too generates a deadweight loss (and a government cost) because output exceeds the efficient amount.'
      },
      {
        id: "26tcps",
        question: 'What is an import tariff?',
        answer: 'A tax on imported goods. It raises the domestic price toward (or above) the world-price-plus-tariff, reducing imports. Domestic producers and the government (tariff revenue) gain, consumers lose more, and there is a deadweight loss.'
      }
    ],

    quiz: [
      {
        id: "f8oo76",
        question: 'The area under the demand curve and above the price is:',
        options: ['Producer surplus', 'Consumer surplus', 'Deadweight loss', 'Total revenue'],
        correct: 1
      },
      {
        id: "z8l9kw",
        question: 'A binding price ceiling set below equilibrium causes a:',
        options: ['Surplus', 'Shortage', 'Higher equilibrium price', 'Tax'],
        correct: 1
      },
      {
        id: "t8ifx4",
        question: 'A minimum wage above the equilibrium wage tends to cause:',
        options: ['A labor shortage', 'A labor surplus (unemployment)', 'No effect', 'Higher demand for labor'],
        correct: 1
      },
      {
        id: "3hk2rp",
        question: 'A specific tax is levied as:',
        options: ['A percentage of price', 'A fixed amount per unit', 'A lump sum on firms only', 'A subsidy to buyers'],
        correct: 1
      },
      {
        id: "noei80",
        question: 'The burden of a tax falls mainly on the side of the market that is more:',
        options: ['Elastic', 'Inelastic', 'Profitable', 'Competitive'],
        correct: 1
      },
      {
        id: "zmepy0",
        question: 'The net loss of total surplus from a distortion is called:',
        options: ['Consumer surplus', 'Deadweight loss', 'Economic rent', 'Producer surplus'],
        correct: 1
      },
      {
        id: "3xw5z6",
        question: 'A subsidy increases the quantity traded to a level that is:',
        options: ['Below the efficient quantity', 'Above the efficient quantity', 'Exactly efficient', 'Zero'],
        correct: 1
      },
      {
        id: "ovr2g3",
        question: 'Externalities and lack of information are examples of:',
        options: ['Market efficiency', 'Market failure', 'Consumer surplus', 'Price taking'],
        correct: 1
      },
      {
        id: "5gk88h",
        question: 'A binding price support for farmers (above equilibrium) produces a:',
        options: ['Shortage', 'Surplus the government may have to buy', 'Lower market price', 'Deadweight gain'],
        correct: 1
      },
      {
        id: "tzeanx",
        question: 'An import tariff is essentially a tax on:',
        options: ['Exports', 'Imported goods', 'Domestic labor', 'Consumer surplus'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "d3ym8a",
        sentence: 'The benefit buyers get above what they pay is consumer _______.',
        answer: 'surplus'
      },
      {
        id: "3yg60b",
        sentence: 'The net welfare loss from a market distortion is the _______ loss.',
        answer: 'deadweight'
      },
      {
        id: "uddjnc",
        sentence: 'A binding price ceiling below equilibrium creates a _______.',
        answer: 'shortage'
      },
      {
        id: "zc29oz",
        sentence: 'A binding price floor above equilibrium creates a _______.',
        answer: 'surplus'
      },
      {
        id: "7aqztu",
        sentence: 'A tax burden falls mainly on the more _______ side of the market.',
        answer: 'inelastic'
      },
      {
        id: "wslym6",
        sentence: 'A fixed amount of tax per unit sold is a _______ tax.',
        answer: 'specific'
      },
      {
        id: "ivehcj",
        sentence: 'A subsidy is in effect a negative _______.',
        answer: 'tax'
      },
      {
        id: "ic2po7",
        sentence: 'A tax on imported goods is an import _______.',
        answer: 'tariff'
      }
    ],

    learn: {
      id: "7titv3",
      content:
        '<h3>The Analysis of Competitive Markets</h3>' +
        '<p>We measure the well-being of a market with <strong>consumer surplus</strong> (value to buyers above the price they pay) and <strong>producer surplus</strong> (price received above the seller’s minimum). A competitive equilibrium maximizes their sum, so it is <strong>efficient</strong>.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — consumer surplus</h4>' +
        '<p>Demand is \\(P = 100 - Q\\) and the equilibrium price is \\(P = 40\\), so quantity is \\(Q = 60\\). Consumer surplus is the triangle between the demand curve and the price:</p>' +
        '<div class="formula-box">\\[ CS = \\tfrac{1}{2}\\,(100 - 40)\\times 60 = \\tfrac{1}{2}\\times 60 \\times 60 = 1800 \\]</div>' +
        '<p>(in USD). Anything that pushes quantity below 60 sacrifices some of this surplus.</p>' +
        '</div>' +

        '<h4>Price controls</h4>' +
        '<p>A binding <strong>price ceiling</strong> (below equilibrium) causes a <strong>shortage</strong>; a binding <strong>price floor</strong> (above equilibrium, e.g. a minimum wage or farm price support) causes a <strong>surplus</strong>. Either way the quantity traded falls below the efficient level, producing a <strong>deadweight loss</strong>.</p>' +

        '<div class="tip-box">' +
        '<h4>Tax incidence depends on elasticity</h4>' +
        '<p>A specific tax (a fixed amount per unit) raises the price buyers pay and lowers the price sellers receive. Who really bears it does not depend on who writes the cheque — the <strong>more inelastic</strong> side of the market bears the larger share. A subsidy works in reverse, pushing output ABOVE the efficient level.</p>' +
        '</div>' +

        '<p class="highlight">Quotas, tariffs, supports, taxes and subsidies all move quantity away from the competitive equilibrium and so create deadweight loss — they redistribute surplus at a cost to total welfare. Markets fail on their own mainly because of externalities and missing information.</p>',
      image: null
    }
  },

  monopolyMonopsony: {
    id: "sdytnp",
    name: 'Market Power: Monopoly & Monopsony',
    icon: 'fa-chess-king',
    color: '#8b5cf6',
    shorts: [
        {
            "id": "mono-output",
            "title": "How a monopoly sets price and output",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Monopoly",
                    "subtitle": "The only seller",
                    "narration": "A monopoly faces the whole downward-sloping demand curve."
                },
                {
                    "t": "pojam",
                    "term": "Marginal revenue below price",
                    "def": "To sell one more unit a monopoly must cut the price on every unit, so MR is less than P.",
                    "narration": "To sell one more unit, a monopoly cuts the price on all units, so marginal revenue is below price."
                },
                {
                    "t": "formula",
                    "latex": "P = a - bQ \\Rightarrow MR = a - 2bQ",
                    "label": "Linear demand",
                    "example": "MR has the same intercept but is twice as steep",
                    "narration": "For linear demand, marginal revenue has the same intercept and is twice as steep."
                },
                {
                    "t": "formula",
                    "latex": "100 - 2Q = 20 \\Rightarrow Q = 40, P = 60",
                    "label": "Worked example",
                    "example": "Demand P = 100 minus Q, MC = 20",
                    "narration": "Marginal revenue is a hundred minus two Q. Set it equal to twenty, so output is forty and price is sixty."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Monopoly",
                        "title": "Q = 40, P = 60",
                        "text": "Restricts output and charges more."
                    },
                    "right": {
                        "label": "Perfect competition",
                        "title": "Q = 80, P = 20",
                        "text": "Price equals marginal cost."
                    },
                    "narration": "A competitive industry would produce eighty at price twenty. The monopoly makes half as much at three times the price."
                },
                {
                    "t": "pitanje",
                    "question": "Demand P = 100 - Q, MC = 20. What is the monopoly price?",
                    "options": [
                        "20",
                        "40",
                        "60",
                        "80"
                    ],
                    "correct": 2,
                    "explain": "MR = 100 - 2Q = 20 gives Q = 40, so P = 100 - 40 = 60.",
                    "narration": "Demand is a hundred minus Q and marginal cost is twenty. What is the monopoly price?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "MR is below price",
                        "Monopoly sets MR equal to MC",
                        "Less output, higher price, deadweight loss"
                    ],
                    "narration": "In short: a monopoly sets M R equal to M C, producing less and charging more than competition."
                }
            ]
        },
        {
            "id": "mono-power",
            "title": "Market power and the Lerner index",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Measuring power",
                    "subtitle": "Lerner index and antitrust",
                    "narration": "How do we measure market power?"
                },
                {
                    "t": "formula",
                    "latex": "L = \\frac{P - MC}{P} = -\\frac{1}{E_d}",
                    "label": "Lerner index",
                    "example": "Example: price 60, MC 20 gives L of about 0.67",
                    "narration": "The Lerner index is price minus marginal cost over price, which equals minus one over the demand elasticity."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Sources of market power",
                    "items": [
                        "Inelastic demand",
                        "Few firms and barriers to entry",
                        "Less aggressive rivalry"
                    ],
                    "narration": "Power grows with inelastic demand, with fewer firms and entry barriers, and with less aggressive rivalry."
                },
                {
                    "t": "pojam",
                    "term": "Natural monopoly",
                    "def": "Economies of scale are so large that one firm serves the whole market at lower cost. Often price-regulated instead of broken up.",
                    "narration": "A natural monopoly has such large economies of scale that one firm is cheapest. It is usually price-regulated."
                },
                {
                    "t": "pitanje",
                    "question": "A more inelastic demand gives the firm:",
                    "options": [
                        "Less market power",
                        "More market power",
                        "No market power",
                        "Zero markup"
                    ],
                    "correct": 1,
                    "explain": "The more inelastic the demand, the larger the Lerner index and market power.",
                    "narration": "A more inelastic demand gives the firm what?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Lerner index measures markup",
                        "Inelastic demand means more power",
                        "Antitrust limits price fixing and mergers"
                    ],
                    "narration": "To remember: the Lerner index measures the markup, and inelastic demand raises it."
                }
            ]
        },
        {
            "id": "mono-monopsony",
            "title": "Monopsony: power on the buying side",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Monopsony",
                    "subtitle": "A single buyer",
                    "narration": "Power can also sit on the buying side of the market."
                },
                {
                    "t": "pojam",
                    "term": "Monopsony",
                    "def": "A single buyer facing an upward-sloping supply curve. Buying more raises the price on all units, so marginal expenditure exceeds the price.",
                    "narration": "A monopsony is a single buyer. Buying more raises the price on all units, so marginal expenditure exceeds the price."
                },
                {
                    "t": "formula",
                    "latex": "MV = ME",
                    "label": "Monopsony buying rule",
                    "example": "ME is greater than price, so it buys less and pays less",
                    "narration": "The monopsonist buys up to where marginal value equals marginal expenditure."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "The only employer",
                    "tekst": "One big hotel is the only employer in a small coastal town.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        },
                        {
                            "lik": "sobarica",
                            "poza": "stoji",
                            "raspolozenje": "tuzan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "zgrada",
                            "natpis": "HOTEL"
                        }
                    ],
                    "narration": "If one hotel is the only employer in town, it hires fewer workers and pays lower wages than a competitive market would."
                },
                {
                    "t": "pitanje",
                    "question": "Compared with a competitive buyer, a monopsonist:",
                    "options": [
                        "Buys more, pays more",
                        "Buys less, pays less",
                        "Buys less, pays more",
                        "Buys more, pays less"
                    ],
                    "correct": 1,
                    "explain": "Because ME is above the price, it buys less and pays a lower price.",
                    "narration": "Compared with a competitive buyer, what does a monopsonist do?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Single buyer, upward-sloping supply",
                        "ME exceeds the price",
                        "Buys where MV equals ME"
                    ],
                    "narration": "In short: a monopsonist hires less and pays less than a competitive buyer."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "3ajvhx",
        question: 'What is a monopoly, and why is its marginal revenue below price?',
        answer: 'A monopoly is the single seller of a product with no close substitutes; it faces the entire downward-sloping market demand curve. To sell one more unit it must lower the price on ALL units, so marginal revenue is less than price:\n\\( MR < P \\).'
      },
      {
        id: "ltatgg",
        question: 'For a linear demand curve, how does the MR curve relate to the demand curve?',
        answer: 'The marginal revenue curve has the same intercept but is TWICE as steep. If demand is \\(P = a - bQ\\), then\n\\( MR = a - 2bQ \\)\n(the absolute slope of MR is double that of demand).'
      },
      {
        id: "fzszqc",
        question: 'How does a monopolist choose output and price?',
        answer: 'It sets output where \\(MR = MC\\), then charges the highest price the demand curve allows for that quantity. Because \\(MR < P\\), the monopoly produces LESS and charges MORE than a competitive industry would.'
      },
      {
        id: "sx9i4z",
        question: 'What is the Lerner index of monopoly power?',
        answer: 'A measure of markup over marginal cost:\n\\( L = \\dfrac{P - MC}{P} = -\\dfrac{1}{E_d} \\)\nIt ranges from 0 (price taker) toward 1; the more inelastic the demand the firm faces, the greater its monopoly power.'
      },
      {
        id: "6csp3s",
        question: 'What are the sources of monopoly power?',
        answer: '1. The elasticity of market demand (less elastic → more power)\n2. The number of firms in the market (fewer → more power; barriers to entry)\n3. The interaction among firms (more rivalrous → less power)'
      },
      {
        id: "ogo24e",
        question: 'What are the social costs of monopoly power?',
        answer: 'A monopoly restricts output below the efficient level, creating a DEADWEIGHT LOSS (lost consumer and producer surplus). Firms may also spend resources to gain or keep monopoly power — RENT SEEKING — which wastes resources. Price regulation can reduce the loss.'
      },
      {
        id: "2unqly",
        question: 'What is a natural monopoly, and how is it often regulated?',
        answer: 'A natural monopoly has economies of scale so large that one firm can serve the whole market at lower cost than several could (e.g. water, electricity grids). It is often regulated by setting a price (e.g. rate-of-return regulation) closer to average or marginal cost.'
      },
      {
        id: "nr9r65",
        question: 'What is monopsony (and monopsony power)?',
        answer: 'Monopsony is a market with a single BUYER (oligopsony = a few buyers). Monopsony power is a buyer’s ability to affect the price it pays. The buyer faces an upward-sloping supply curve, so its marginal expenditure exceeds the average expenditure (price).'
      },
      {
        id: "to4yx7",
        question: 'What is the monopsonist’s purchasing rule?',
        answer: 'It buys up to the point where the marginal VALUE of the input equals the marginal EXPENDITURE:\n\\( MV = ME \\)\nBecause \\(ME > \\) price, the monopsonist buys LESS and pays a LOWER price than a competitive buyer would.'
      },
      {
        id: "z4s838",
        question: 'What are the sources of monopsony power?',
        answer: '1. The elasticity of market supply (less elastic → more power)\n2. The number of buyers (fewer → more power)\n3. The interaction among buyers'
      },
      {
        id: "ib39kx",
        question: 'How do antitrust laws limit market power?',
        answer: 'They prohibit anticompetitive behavior — e.g. agreements to fix prices or restrict output (parallel conduct / collusion) and predatory pricing aimed at driving out rivals — and restrict mergers that would create excessive market power.'
      }
    ],

    quiz: [
      {
        id: "irkm26",
        question: 'For a monopoly, marginal revenue is:',
        options: ['Equal to price', 'Greater than price', 'Less than price', 'Always zero'],
        correct: 2
      },
      {
        id: "jfxivb",
        question: 'If demand is \\(P = a - bQ\\), marginal revenue is:',
        options: ['\\(a - bQ\\)', '\\(a - 2bQ\\)', '\\(2a - bQ\\)', '\\(a - \\tfrac{1}{2}bQ\\)'],
        correct: 1
      },
      {
        id: "us4dkt",
        question: 'A monopoly maximizes profit by producing where:',
        options: ['\\(P = MC\\)', '\\(MR = MC\\)', '\\(P = AVC\\)', '\\(MR = 0\\) always'],
        correct: 1
      },
      {
        id: "pmxl8z",
        question: 'Compared with perfect competition, a monopoly produces:',
        options: ['More output at a lower price', 'Less output at a higher price', 'The same output', 'Output where \\(P = MC\\)'],
        correct: 1
      },
      {
        id: "w9t05e",
        question: 'The Lerner index equals:',
        options: ['\\(P - MC\\)', '\\((P - MC)/P\\)', '\\(MC/P\\)', '\\(P\\times Q\\)'],
        correct: 1
      },
      {
        id: "ew0rbn",
        question: 'A market with a single BUYER is a:',
        options: ['Monopoly', 'Monopsony', 'Oligopoly', 'Duopoly'],
        correct: 1
      },
      {
        id: "usbku4",
        question: 'A monopsonist buys where:',
        options: ['\\(MV = ME\\)', '\\(P = MV\\)', '\\(MR = MC\\)', 'price equals marginal value'],
        correct: 0
      },
      {
        id: "3vrkx4",
        question: 'A single firm that serves the whole market at lowest cost due to economies of scale is a:',
        options: ['Cartel', 'Natural monopoly', 'Price taker', 'Monopsony'],
        correct: 1
      },
      {
        id: "cz5igh",
        question: 'Resources spent to acquire or protect monopoly power are:',
        options: ['Producer surplus', 'Rent seeking', 'Economies of scope', 'Marginal cost'],
        correct: 1
      },
      {
        id: "wgihuq",
        question: 'Monopoly power is greater when the firm’s demand is more:',
        options: ['Elastic', 'Inelastic', 'Horizontal', 'Competitive'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "gr99em",
        sentence: 'A monopolist faces the whole downward-sloping market _______ curve.',
        answer: 'demand'
      },
      {
        id: "7m4p3z",
        sentence: 'For a monopoly, marginal revenue is _______ than price.',
        answer: 'less'
      },
      {
        id: "nl306p",
        sentence: 'With linear demand, the MR curve is twice as _______ as the demand curve.',
        answer: 'steep'
      },
      {
        id: "qmyp7u",
        sentence: 'A monopoly produces where marginal revenue equals marginal _______.',
        answer: 'cost'
      },
      {
        id: "gqvnp0",
        sentence: 'The Lerner index measures the markup of price over marginal _______ relative to price.',
        answer: 'cost'
      },
      {
        id: "clsqde",
        sentence: 'A market with a single buyer is a _______.',
        answer: 'monopsony'
      },
      {
        id: "tgwjqk",
        sentence: 'A monopsonist buys until marginal value equals marginal _______.',
        answer: 'expenditure'
      },
      {
        id: "kib9x9",
        sentence: 'A single firm serving the whole market at lowest cost is a natural _______.',
        answer: 'monopoly'
      }
    ],

    learn: {
      id: "ahi3pq",
      content:
        '<h3>Market Power: Monopoly &amp; Monopsony</h3>' +
        '<p>A <strong>monopoly</strong> is the only seller, so it faces the whole downward-sloping demand curve. To sell one more unit it must cut the price on every unit, which is why <strong>marginal revenue lies below price</strong>. For a linear demand the MR curve shares the intercept but is twice as steep:</p>' +
        '<div class="formula-box">\\[ P = a - bQ \\quad\\Longrightarrow\\quad MR = a - 2bQ \\]</div>' +

        '<div class="example-box">' +
        '<h4>Worked example — monopoly output and price</h4>' +
        '<p>Demand: \\(P = 100 - Q\\); marginal cost: \\(MC = 20\\) (USD). Then \\(MR = 100 - 2Q\\). Set \\(MR = MC\\):</p>' +
        '<div class="formula-box">\\[ 100 - 2Q = 20 \\;\\Rightarrow\\; Q = 40, \\qquad P = 100 - 40 = 60 \\]</div>' +
        '<p>A competitive industry would set \\(P = MC = 20\\) and \\(Q = 80\\). The monopoly produces half as much at three times the price — the gap is deadweight loss. Its markup gives a Lerner index \\(L = (60-20)/60 \\approx 0.67\\).</p>' +
        '</div>' +

        '<h4>Measuring and sourcing market power</h4>' +
        '<p>The <strong>Lerner index</strong> ties the markup to the elasticity of demand the firm faces:</p>' +
        '<div class="formula-box">\\[ L = \\frac{P - MC}{P} = -\\frac{1}{E_d} \\]</div>' +
        '<p>Power grows with inelastic demand, few firms (barriers to entry) and less aggressive rivalry.</p>' +

        '<div class="tip-box">' +
        '<h4>Monopsony — power on the buying side</h4>' +
        '<p>A <strong>monopsony</strong> is a single buyer facing an upward-sloping supply curve, so its <strong>marginal expenditure exceeds the price</strong>. It buys where \\(MV = ME\\), purchasing less and paying less than a competitive buyer. Antitrust laws limit both monopoly and monopsony power by banning price fixing, predatory pricing and anticompetitive mergers.</p>' +
        '</div>' +

        '<p class="highlight">Because a monopoly sets \\(MR = MC\\) while the efficient rule is \\(P = MC\\), it restricts output and creates a deadweight loss; natural monopolies (huge economies of scale) are usually price-regulated instead of broken up.</p>',
      image: null
    }
  },

  monopolisticOligopoly: {
    id: "egsfpg",
    name: 'Monopolistic Competition & Oligopoly',
    icon: 'fa-people-group',
    color: '#ec4899',
    shorts: [
        {
            "id": "mo-mc",
            "title": "Monopolistic competition",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Monopolistic competition",
                    "subtitle": "Many firms, different products",
                    "narration": "Think of restaurants in a tourist town: many, but each is different."
                },
                {
                    "t": "pojam",
                    "term": "Monopolistic competition",
                    "def": "Many firms sell differentiated products with free entry. Each has a downward-sloping demand and some pricing power.",
                    "narration": "Many firms sell differentiated products and have free entry. Each has some pricing power."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Short run",
                        "title": "Profit possible",
                        "text": "Differentiation gives some pricing power."
                    },
                    "right": {
                        "label": "Long run",
                        "title": "Zero profit",
                        "text": "Free entry competes profit away."
                    },
                    "narration": "Free entry still drives long-run profit to zero."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Long-run inefficiency",
                    "items": [
                        "Price is greater than MC",
                        "Not at minimum average cost",
                        "Excess capacity, the price of variety"
                    ],
                    "narration": "In the long run price exceeds marginal cost and output is not at minimum average cost. That is excess capacity, the price of variety."
                },
                {
                    "t": "pitanje",
                    "question": "What is a long-run result of monopolistic competition?",
                    "options": [
                        "Price equals MC",
                        "Excess capacity",
                        "Positive profit",
                        "A single seller"
                    ],
                    "correct": 1,
                    "explain": "Production occurs where P exceeds MC, short of minimum average cost: excess capacity.",
                    "narration": "What is a long run result of monopolistic competition?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Differentiated products, free entry",
                        "Long-run profit is zero",
                        "Excess capacity is the price of variety"
                    ],
                    "narration": "In short: variety comes at a small efficiency cost."
                }
            ]
        },
        {
            "id": "mo-oligopoly",
            "title": "Oligopoly models",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Oligopoly",
                    "subtitle": "A few interdependent firms",
                    "narration": "Each firm's best move depends on what its rivals do."
                },
                {
                    "t": "pojam",
                    "term": "Nash equilibrium",
                    "def": "A set of strategies where no firm can do better by changing its own choice alone.",
                    "narration": "In a Nash equilibrium, no firm can do better by changing its own choice alone."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three classic models",
                    "items": [
                        "Cournot: firms choose quantities",
                        "Stackelberg: one firm moves first",
                        "Bertrand: firms choose prices"
                    ],
                    "narration": "Cournot firms pick quantities, Stackelberg has a first mover, and Bertrand firms pick prices."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Cournot",
                        "title": "Reaction curves cross",
                        "text": "Equilibrium where reaction curves intersect."
                    },
                    "right": {
                        "label": "Bertrand",
                        "title": "Price falls to MC",
                        "text": "With identical products, profits are competed away."
                    },
                    "narration": "In Cournot, equilibrium is where reaction curves cross. In Bertrand with identical products, price falls to marginal cost."
                },
                {
                    "t": "pitanje",
                    "question": "In the Bertrand model with identical products, price equals:",
                    "options": [
                        "Monopoly price",
                        "Marginal cost",
                        "Zero",
                        "Double marginal cost"
                    ],
                    "correct": 1,
                    "explain": "Price competition drives the price to marginal cost, even with two firms.",
                    "narration": "In the Bertrand model with identical products, what does price equal?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Nash: no one gains by deviating alone",
                        "Cournot quantities, Bertrand prices",
                        "Stackelberg: first-mover advantage"
                    ],
                    "narration": "To remember: Cournot is quantities, Bertrand is prices, and the leader moves first in Stackelberg."
                }
            ]
        },
        {
            "id": "mo-cartel",
            "title": "Prisoners' dilemma and cartels",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Why cartels break",
                    "subtitle": "The prisoners' dilemma",
                    "narration": "Two firms would both gain from high prices, so why do they cut?"
                },
                {
                    "t": "pojam",
                    "term": "Prisoners' dilemma",
                    "def": "Both firms earn more if both keep prices high, but each has a dominant incentive to undercut, so both cut: the worse outcome.",
                    "narration": "Both firms would earn more with high prices, but each is tempted to undercut, so both cut."
                },
                {
                    "t": "prizor",
                    "pozadina": "grad",
                    "naslov": "Two rival hotels",
                    "tekst": "Each hotel can charge a high or a low room rate.",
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
                            "natpis": "HIGH|LOW"
                        }
                    ],
                    "narration": "Two neighbouring hotels each choose a high or low rate. Each is tempted to undercut, and both end up worse off."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Cartel",
                        "title": "Explicit agreement",
                        "text": "OPEC and CIPEC act like a monopoly."
                    },
                    "right": {
                        "label": "Without collusion",
                        "title": "Price leadership",
                        "text": "Kinked demand keeps prices rigid."
                    },
                    "narration": "A cartel is an explicit agreement and is unstable because members cheat. Without collusion, price leadership or kinked demand keep prices rigid."
                },
                {
                    "t": "pitanje",
                    "question": "Why are cartels unstable?",
                    "options": [
                        "Demand is perfectly elastic",
                        "Each member is tempted to cheat",
                        "Prices are always low",
                        "Costs are zero"
                    ],
                    "correct": 1,
                    "explain": "Each member gains by producing more or undercutting, so cooperation breaks down.",
                    "narration": "Why are cartels unstable?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Both would gain from high prices",
                        "Each has an incentive to undercut",
                        "Cartels are unstable"
                    ],
                    "narration": "In short: self-interest pushes firms to cut prices, which is why cartels are unstable."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "00yjmr",
        question: 'What defines monopolistic competition?',
        answer: 'Many firms selling DIFFERENTIATED products, with free entry and exit. Each firm has a little market power over its own variety (so it faces a downward-sloping demand and sets price), but free entry drives long-run economic profit to zero.'
      },
      {
        id: "mq3fdm",
        question: 'What can a monopolistically competitive firm choose?',
        answer: 'The characteristics of its product, its selling/advertising expenses, and the price and quantity of its product — because product differentiation gives it some pricing discretion.'
      },
      {
        id: "zqqy2k",
        question: 'Why is monopolistic competition not fully efficient in the long run?',
        answer: 'In long-run equilibrium price equals average cost (zero profit), but production occurs where \\(P > MC\\) and NOT at the minimum of average cost. The firm operates with EXCESS CAPACITY, so there is a small efficiency loss — the price of product variety.'
      },
      {
        id: "0qvy6q",
        question: 'What defines an oligopoly?',
        answer: 'A few firms account for most or all production; the product may or may not be differentiated; there are barriers to entry, so firms can earn long-run profit. Each firm’s best action depends on what rivals do — they are INTERDEPENDENT.'
      },
      {
        id: "zlh9h4",
        question: 'What is a Nash equilibrium?',
        answer: 'A set of strategies (one per firm) in which each firm is doing the best it can GIVEN what its competitors are doing — so no firm wants to change its choice unilaterally.'
      },
      {
        id: "5l283r",
        question: 'What is the Cournot model?',
        answer: 'An oligopoly model where firms compete by choosing QUANTITIES simultaneously, each taking the other’s output as given. Each firm’s reaction curve shows its best output given the rival’s; the Cournot equilibrium is where the reaction curves intersect (a Nash equilibrium in quantities).'
      },
      {
        id: "jgsa83",
        question: 'What is the Stackelberg model?',
        answer: 'A quantity-setting oligopoly where one firm moves FIRST (the leader) and the other responds (the follower). The leader gains a first-mover advantage, producing more and earning more than the follower.'
      },
      {
        id: "fig94w",
        question: 'What is the Bertrand model?',
        answer: 'An oligopoly model where firms compete by setting PRICES (rather than quantities). With identical products, price competition drives price down to marginal cost — even with only two firms — so profits are competed away.'
      },
      {
        id: "inyukr",
        question: 'What is the prisoners’ dilemma, and how does it apply to oligopoly?',
        answer: 'A non-cooperative game in which each player’s dominant strategy leads to an outcome that is worse for BOTH than if they had cooperated. In oligopoly, firms would jointly profit by keeping prices high, but each has an incentive to undercut — so they often end up in a low-price (competitive-like) outcome.'
      },
      {
        id: "jf59kn",
        question: 'What are kinked demand and price leadership?',
        answer: 'The KINKED demand curve model explains price RIGIDITY: rivals match price cuts but not price rises, so demand is more elastic above the current price than below it, discouraging changes. PRICE LEADERSHIP (e.g. a dominant firm) is a way firms coordinate prices without explicit collusion.'
      },
      {
        id: "tr33wn",
        question: 'What is a cartel?',
        answer: 'A group of producers that EXPLICITLY agree to cooperate in setting prices and output (acting like a monopoly). Examples: OPEC (oil), CIPEC (copper). Cartels are unstable because each member is tempted to cheat by producing more.'
      }
    ],

    quiz: [
      {
        id: "iyyumu",
        question: 'Many firms selling differentiated products with free entry describes:',
        options: ['Perfect competition', 'Monopolistic competition', 'Monopoly', 'Monopsony'],
        correct: 1
      },
      {
        id: "jru5si",
        question: 'In long-run monopolistic competition, economic profit is:',
        options: ['Large and positive', 'Zero', 'Always negative', 'Equal to fixed cost'],
        correct: 1
      },
      {
        id: "brfdjq",
        question: 'A monopolistically competitive firm in the long run produces with:',
        options: ['Minimum average cost', 'Excess capacity', 'Zero output', '\\(P = MC\\)'],
        correct: 1
      },
      {
        id: "je0dj9",
        question: 'A market dominated by a few interdependent firms is a(n):',
        options: ['Monopoly', 'Oligopoly', 'Perfect competition', 'Monopsony'],
        correct: 1
      },
      {
        id: "333hxx",
        question: 'Each firm doing the best it can given rivals’ choices defines:',
        options: ['A cartel', 'A Nash equilibrium', 'Perfect competition', 'A price ceiling'],
        correct: 1
      },
      {
        id: "sutopi",
        question: 'In the Cournot model, firms compete by choosing:',
        options: ['Prices', 'Quantities', 'Advertising only', 'Product location only'],
        correct: 1
      },
      {
        id: "986eww",
        question: 'In the Bertrand model with identical products, price is driven down to:',
        options: ['The monopoly price', 'Marginal cost', 'Average fixed cost', 'Zero output'],
        correct: 1
      },
      {
        id: "5mffv1",
        question: 'The Stackelberg model gives an advantage to the firm that:',
        options: ['Moves second', 'Moves first', 'Advertises least', 'Has the highest cost'],
        correct: 1
      },
      {
        id: "2u8y56",
        question: 'A group of firms that explicitly agree to fix price and output is a:',
        options: ['Cartel', 'Duopoly', 'Natural monopoly', 'Price taker'],
        correct: 0
      },
      {
        id: "55uln5",
        question: 'The kinked demand curve model is used to explain price:',
        options: ['Discrimination', 'Rigidity', 'Elasticity', 'Ceilings'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "naxrfl",
        sentence: 'Monopolistic competition has many firms selling _______ products.',
        answer: 'differentiated'
      },
      {
        id: "exdv2g",
        sentence: 'In the long run monopolistically competitive firms earn _______ economic profit.',
        answer: 'zero'
      },
      {
        id: "wh2vpy",
        sentence: 'A monopolistically competitive firm operates with excess _______.',
        answer: 'capacity'
      },
      {
        id: "zh75gr",
        sentence: 'A market with only a few interdependent firms is an _______.',
        answer: 'oligopoly'
      },
      {
        id: "jlxpku",
        sentence: 'In a _______ equilibrium each firm does the best it can given its rivals.',
        answer: 'Nash'
      },
      {
        id: "ewdk20",
        sentence: 'In the Cournot model firms compete by choosing _______.',
        answer: 'quantities'
      },
      {
        id: "bigrhz",
        sentence: 'In the Bertrand model firms compete by choosing _______.',
        answer: 'prices'
      },
      {
        id: "pvpttr",
        sentence: 'Firms that explicitly agree to fix prices and output form a _______.',
        answer: 'cartel'
      }
    ],

    learn: {
      id: "hk1fvc",
      content:
        '<h3>Monopolistic Competition &amp; Oligopoly</h3>' +
        '<p><strong>Monopolistic competition</strong> mixes both worlds: many firms, but each sells a <strong>differentiated</strong> product, giving it a downward-sloping demand and some pricing power. Free entry still drives long-run profit to zero — yet the firm ends up producing where \\(P > MC\\) and not at minimum average cost, leaving <strong>excess capacity</strong>. That small inefficiency is the price we pay for product variety.</p>' +

        '<h4>Oligopoly: a few interdependent firms</h4>' +
        '<p>In an <strong>oligopoly</strong> a handful of firms supply the market, protected by barriers to entry. Because each firm’s best move depends on its rivals’, we use game theory. The key solution concept is the <strong>Nash equilibrium</strong>: a set of strategies where no firm can do better by changing its own choice alone.</p>' +

        '<div class="tip-box">' +
        '<h4>Quantity vs. price competition</h4>' +
        '<p>• <strong>Cournot</strong>: firms choose QUANTITIES simultaneously; equilibrium is where their reaction curves cross.<br>' +
        '• <strong>Stackelberg</strong>: one firm chooses quantity FIRST and gains a first-mover advantage.<br>' +
        '• <strong>Bertrand</strong>: firms choose PRICES; with identical products price is driven down to marginal cost.</p>' +
        '</div>' +

        '<div class="example-box">' +
        '<h4>The prisoners’ dilemma</h4>' +
        '<p>Two firms each choose a HIGH or LOW price. Both would earn more if both kept prices high, but each has a dominant incentive to undercut. Acting in self-interest, both cut → the <strong>(Low, Low)</strong> outcome, worse for both than cooperation. This is why cartels (OPEC, CIPEC) are unstable: every member is tempted to cheat.</p>' +
        '</div>' +

        '<p class="highlight">Without explicit collusion, firms may still coordinate through price leadership or the kinked demand curve, which keeps prices rigid because rivals match cuts but not increases.</p>',
      image: null
    }
  },

  gameTheory: {
    id: "s0umta",
    name: 'Game Theory & Competitive Strategy',
    icon: 'fa-chess',
    color: '#f59e0b',
    shorts: [
        {
            "id": "gt-solutions",
            "title": "Strategies and Nash equilibrium",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Game theory",
                    "subtitle": "Strategic decisions",
                    "narration": "A game is any situation where players anticipate one another."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Solution concepts",
                    "items": [
                        "Dominant: best whatever the rival does",
                        "Nash: each best-responds, no lone deviation",
                        "Maximin: maximize the worst case",
                        "Mixed: randomize over actions"
                    ],
                    "narration": "Dominant strategies are best whatever the rival does. Nash equilibrium means no one wants to deviate alone. Maximin is cautious. Mixed strategies randomize."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Cooperative",
                        "title": "Binding contracts",
                        "text": "Players can negotiate and plan joint strategies."
                    },
                    "right": {
                        "label": "Non-cooperative",
                        "title": "No binding deals",
                        "text": "Each player acts in its own interest."
                    },
                    "narration": "In cooperative games binding agreements are possible. In non-cooperative games each player acts in its own interest."
                },
                {
                    "t": "pojam",
                    "term": "Dominant strategy",
                    "def": "A strategy that is optimal no matter what the opponent does. Every dominant-strategy equilibrium is a Nash equilibrium, but not vice versa.",
                    "narration": "A dominant strategy is best no matter what the opponent does. Every dominant-strategy equilibrium is a Nash equilibrium, but not the other way round."
                },
                {
                    "t": "pitanje",
                    "question": "What is a maximin strategy?",
                    "options": [
                        "Maximize the best case",
                        "Maximize the worst-case payoff",
                        "Randomize actions",
                        "Always cooperate"
                    ],
                    "correct": 1,
                    "explain": "Maximin is cautious: it maximizes the minimum possible payoff.",
                    "narration": "What is a maximin strategy?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Dominant: best whatever the rival does",
                        "Nash: no one deviates alone",
                        "Maximin guards against the worst case"
                    ],
                    "narration": "In short: dominant is best regardless, Nash is mutual best response, and maximin guards against the worst case."
                }
            ]
        },
        {
            "id": "gt-pd-example",
            "title": "A dominant strategy worked example",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Pricing game",
                    "subtitle": "High or Low?",
                    "narration": "Two hotels each choose a high or a low price. Profits depend on both choices."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Payoffs (Firm 1, Firm 2)",
                    "items": [
                        "High, High: 10 and 10",
                        "High, Low: 2 and 14",
                        "Low, High: 14 and 2",
                        "Low, Low: 5 and 5"
                    ],
                    "narration": "High and high gives ten each. High and low gives two and fourteen. Low and high gives fourteen and two. Low and low gives five each."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Two rival hotels",
                    "tekst": "Each hotel picks a room rate without knowing the other's choice.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        },
                        {
                            "lik": "poduzetnik",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "racun",
                            "natpis": "HIGH|LOW"
                        }
                    ],
                    "narration": "Two rival hotels choose a rate at the same time, each hoping the other holds the price high."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Rival high",
                        "title": "Low gives 14",
                        "text": "Low beats High: 14 is greater than 10."
                    },
                    "right": {
                        "label": "Rival low",
                        "title": "Low gives 5",
                        "text": "Low beats High: 5 is greater than 2."
                    },
                    "narration": "If the rival goes high, low pays fourteen against ten. If the rival goes low, low pays five against two. Low is dominant."
                },
                {
                    "t": "pitanje",
                    "question": "What is the Nash equilibrium of this game?",
                    "options": [
                        "High, High",
                        "High, Low",
                        "Low, High",
                        "Low, Low"
                    ],
                    "correct": 3,
                    "explain": "Low is dominant for both firms, so the equilibrium is Low, Low with payoffs 5 and 5, worse than 10 and 10.",
                    "narration": "What is the Nash equilibrium of this game?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Low is a dominant strategy",
                        "Equilibrium is Low, Low with 5 and 5",
                        "Worse for both than High, High"
                    ],
                    "narration": "This is the prisoners dilemma: acting in self-interest leaves both firms worse off than cooperation."
                }
            ]
        },
        {
            "id": "gt-dynamics",
            "title": "Repetition, commitment and auctions",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Beyond one shot",
                    "subtitle": "Time, credibility and bidding",
                    "narration": "Strategy changes when games repeat or move in turns."
                },
                {
                    "t": "pojam",
                    "term": "Tit-for-tat",
                    "def": "Cooperate first, then do whatever the opponent did last period. In repeated games it can sustain cooperation that a one-shot game cannot.",
                    "narration": "Tit for tat means cooperate first, then copy the opponent. It can sustain cooperation in repeated games."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Credible",
                        "title": "Backed by commitment",
                        "text": "Reputation or an irreversible move changes rivals."
                    },
                    "right": {
                        "label": "Empty threat",
                        "title": "Not in your interest",
                        "text": "A threat you would not carry out is ignored."
                    },
                    "narration": "Only a credible threat or commitment changes a rival's behavior. An empty threat is ignored."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Entry deterrence",
                    "tekst": "An incumbent hotel commits to building extra rooms before a rival can enter.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "zgrada",
                            "natpis": "NEW WING"
                        }
                    ],
                    "narration": "An incumbent can deter entry by committing to expand capacity. The commitment must be real, or rivals will not believe it."
                },
                {
                    "t": "pojam",
                    "term": "Winner's curse",
                    "def": "In a common-value auction the winner tends to be the one who most overestimated the value, so rational bidders shade their bids.",
                    "narration": "In a common-value auction the winner is often the one who overestimated most, so smart bidders shade their bids."
                },
                {
                    "t": "pitanje",
                    "question": "Which threat changes a rival's behavior?",
                    "options": [
                        "Any loud threat",
                        "A credible one",
                        "An empty one",
                        "A mixed one"
                    ],
                    "correct": 1,
                    "explain": "Only a threat backed by reputation or an irreversible commitment is believed.",
                    "narration": "Which threat changes a rivals behavior?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Tit-for-tat can sustain cooperation",
                        "Threats must be credible",
                        "Shade bids to avoid the winner's curse"
                    ],
                    "narration": "In short: repetition, credibility and humility in auctions all change strategic outcomes."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "4vaka6",
        question: 'What is a "game" in game theory, and what are payoffs and strategies?',
        answer: 'A game is any situation in which players make strategic decisions that take account of one another’s actions. PAYOFFS are the outcomes (rewards) that result; a STRATEGY is a rule or plan of action for playing the game; an OPTIMAL strategy maximizes a player’s expected payoff.'
      },
      {
        id: "8zjwwk",
        question: 'Cooperative vs. non-cooperative games — what is the difference?',
        answer: 'In a COOPERATIVE game players can negotiate binding contracts that let them plan joint strategies. In a NON-COOPERATIVE game binding agreements are not possible, so each player acts in its own interest. Most strategic interaction in markets is non-cooperative.'
      },
      {
        id: "yq1ky9",
        question: 'What is a dominant strategy?',
        answer: 'A strategy that is optimal NO MATTER what the opponent does. When every player has a dominant strategy, the outcome is an equilibrium in dominant strategies — a particularly strong prediction.'
      },
      {
        id: "emn6um",
        question: 'What is a Nash equilibrium (in game-theory terms)?',
        answer: 'A set of strategies in which each player chooses the best response to the others’ strategies, so no player can improve by changing its own strategy alone. Every dominant-strategy equilibrium is a Nash equilibrium, but not vice versa.'
      },
      {
        id: "gcekfv",
        question: 'What is a maximin strategy?',
        answer: 'A cautious (risk-averse) strategy that maximizes the player’s MINIMUM possible payoff — it guards against the worst case rather than maximizing the expected payoff. Useful when a player is uncertain or doubts the rationality of the rival.'
      },
      {
        id: "p2qsf2",
        question: 'What is a mixed strategy?',
        answer: 'A strategy in which a player makes a random choice among two or more possible actions, according to set probabilities. Some games have no pure-strategy Nash equilibrium but do have one in mixed strategies.'
      },
      {
        id: "ylk8rq",
        question: 'What is a repeated game, and what is tit-for-tat?',
        answer: 'A repeated game is one in which actions are taken and payoffs received over and over. TIT-FOR-TAT is a strategy of cooperating first, then doing whatever the opponent did last period. In infinitely (or indefinitely) repeated games, tit-for-tat can sustain cooperation that a one-shot game cannot.'
      },
      {
        id: "ui91nu",
        question: 'What is a sequential game and the advantage of moving first?',
        answer: 'A sequential game is one in which players move in TURN, responding to each other’s actions (drawn in EXTENSIVE form, a tree). Moving first can be an advantage: a credible commitment by the first mover can shape the rival’s best response in its favor.'
      },
      {
        id: "5kwoiu",
        question: 'Why must threats and commitments be credible?',
        answer: 'An EMPTY threat — one it would not be in the player’s interest to carry out — does not influence rivals. To matter, a threat or commitment must be CREDIBLE; building a reputation, or making an irreversible commitment, makes it so.'
      },
      {
        id: "qaxfba",
        question: 'What is entry deterrence?',
        answer: 'Actions by an incumbent that convince a potential competitor that entering would be unprofitable — e.g. a credible commitment to expand capacity or fight a price war. The threat must be credible (backed by a real commitment) to deter entry.'
      },
      {
        id: "9uoors",
        question: 'What is the winner’s curse in auctions?',
        answer: 'In a common-value auction (the item is worth roughly the same to all bidders but its value is uncertain), the winner tends to be the one who most OVERESTIMATED the value — so winning often means having overpaid. Rational bidders shade their bids to avoid this.'
      }
    ],

    quiz: [
      {
        id: "eaqu4e",
        question: 'A strategy that is best no matter what the opponent does is a:',
        options: ['Mixed strategy', 'Dominant strategy', 'Maximin strategy', 'Tit-for-tat strategy'],
        correct: 1
      },
      {
        id: "rftkod",
        question: 'A set of strategies where each player best-responds to the others is a:',
        options: ['Cartel', 'Nash equilibrium', 'Cooperative game', 'Dominant outcome'],
        correct: 1
      },
      {
        id: "v6mbe5",
        question: 'Maximizing your minimum possible payoff is a:',
        options: ['Maximin strategy', 'Mixed strategy', 'Dominant strategy', 'Sequential strategy'],
        correct: 0
      },
      {
        id: "goe5an",
        question: 'Randomizing over actions with set probabilities is a:',
        options: ['Pure strategy', 'Mixed strategy', 'Dominant strategy', 'Maximin strategy'],
        correct: 1
      },
      {
        id: "hqsy3v",
        question: 'Cooperating, then copying the rival’s last move, is:',
        options: ['Predatory pricing', 'Tit-for-tat', 'A mixed strategy', 'Entry deterrence'],
        correct: 1
      },
      {
        id: "q6mhm6",
        question: 'In a sequential game, players:',
        options: ['Move simultaneously', 'Move in turn', 'Cannot observe each other', 'Always cooperate'],
        correct: 1
      },
      {
        id: "3huu3b",
        question: 'A threat a player would not actually want to carry out is:',
        options: ['Credible', 'An empty threat', 'A commitment', 'A dominant strategy'],
        correct: 1
      },
      {
        id: "gt683i",
        question: 'In a common-value auction, overpaying because you most overestimated value is the:',
        options: ['Winner’s curse', 'Nash equilibrium', 'Reservation price', 'Maximin'],
        correct: 0
      },
      {
        id: "ppf8qz",
        question: 'Cooperation is easiest to sustain in a game that is:',
        options: ['Played once', 'Repeated indefinitely', 'Sequential and short', 'Zero-sum'],
        correct: 1
      },
      {
        id: "r1x2zz",
        question: 'Convincing a rival that entry would be unprofitable is:',
        options: ['Price discrimination', 'Entry deterrence', 'A mixed strategy', 'A cartel'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "01r88n",
        sentence: 'A strategy that is best regardless of what the rival does is a _______ strategy.',
        answer: 'dominant'
      },
      {
        id: "ywbarh",
        sentence: 'At a _______ equilibrium no player can do better by changing strategy alone.',
        answer: 'Nash'
      },
      {
        id: "y7022i",
        sentence: 'A strategy that maximizes the worst-case payoff is a _______ strategy.',
        answer: 'maximin'
      },
      {
        id: "s1j063",
        sentence: 'Randomizing among actions with probabilities is a _______ strategy.',
        answer: 'mixed'
      },
      {
        id: "dynpiq",
        sentence: 'In a repeated game, copying the rival’s last move is the _______ strategy.',
        answer: 'tit-for-tat'
      },
      {
        id: "hfp6fo",
        sentence: 'In a sequential game players move in _______.',
        answer: 'turn'
      },
      {
        id: "ox8raq",
        sentence: 'A threat a player would not carry out is an _______ threat.',
        answer: 'empty'
      },
      {
        id: "01fb4i",
        sentence: 'Overpaying in a common-value auction is the winner’s _______.',
        answer: 'curse'
      }
    ],

    learn: {
      id: "nqv6oj",
      content:
        '<h3>Game Theory &amp; Competitive Strategy</h3>' +
        '<p>A <strong>game</strong> is any situation in which players make strategic decisions, anticipating one another. Each player has <strong>strategies</strong> (plans of action) leading to <strong>payoffs</strong>; an optimal strategy maximizes a player’s expected payoff. In <strong>non-cooperative</strong> games binding agreements are impossible, so each acts in self-interest.</p>' +

        '<h4>Solution concepts</h4>' +
        '<p>• A <strong>dominant strategy</strong> is best no matter what the rival does.<br>' +
        '• A <strong>Nash equilibrium</strong> is a set of strategies where each player best-responds to the others — no one wants to deviate alone.<br>' +
        '• A <strong>maximin</strong> strategy maximizes the worst-case payoff (cautious play).<br>' +
        '• A <strong>mixed</strong> strategy randomizes over actions when no pure equilibrium exists.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — dominant strategy</h4>' +
        '<p>Two firms set price High or Low. Profits (Firm 1, Firm 2):</p>' +
        '<p>(High, High) = (10, 10) &nbsp;·&nbsp; (High, Low) = (2, 14)<br>' +
        '(Low, High) = (14, 2) &nbsp;·&nbsp; (Low, Low) = (5, 5)</p>' +
        '<p>Whatever the rival does, each firm earns more by choosing <strong>Low</strong> (14 &gt; 10, 5 &gt; 2). Low is a dominant strategy, so the Nash equilibrium is <strong>(Low, Low) = (5, 5)</strong> — worse for both than (High, High). That is the prisoners’ dilemma.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Repetition, sequence and credibility</h4>' +
        '<p>In <strong>repeated</strong> games, <em>tit-for-tat</em> can sustain cooperation that a one-shot game cannot. In <strong>sequential</strong> games (extensive form) moving first can pay — but only a <strong>credible</strong> threat or commitment (backed by reputation or an irreversible move) changes a rival’s behavior; an empty threat is ignored.</p>' +
        '</div>' +

        '<p class="highlight">Applications include entry deterrence, bargaining, and auctions — where the winner’s curse warns bidders in common-value auctions to shade their bids.</p>',
      image: null
    }
  },

  factorMarkets: {
    id: "svwkct",
    name: 'Markets for Factor Inputs',
    icon: 'fa-briefcase',
    color: '#10b981',
    shorts: [
        {
            "id": "fm-hiring",
            "title": "Derived demand and the hiring rule",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Factor markets",
                    "subtitle": "Why firms hire",
                    "narration": "Firms buy labor, capital and land, and the demand for them comes from output."
                },
                {
                    "t": "pojam",
                    "term": "Derived demand",
                    "def": "Demand for an input comes from the demand for the output it helps produce.",
                    "narration": "Demand for an input is derived from demand for the output it helps produce."
                },
                {
                    "t": "formula",
                    "latex": "MRP_L = MR \\times MP_L = P \\times MP_L",
                    "label": "Marginal revenue product",
                    "example": "Competitive output market: MR equals P",
                    "narration": "Marginal revenue product is marginal revenue times marginal product, which equals price times marginal product in a competitive output market."
                },
                {
                    "t": "formula",
                    "latex": "MRP_L = 10 \\times 5 = 50",
                    "label": "Worked example",
                    "example": "Hire while MRP is at least the wage w",
                    "narration": "With price ten and marginal product five, the marginal revenue product is fifty. At a wage of fifty it is worth hiring, but at a wage of sixty it is not."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "One more waiter",
                    "tekst": "A restaurant weighs the wage against what the next waiter adds.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        },
                        {
                            "lik": "konobar",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "MRP = w"
                        }
                    ],
                    "narration": "A restaurant hires another waiter only if the revenue he adds is at least his wage."
                },
                {
                    "t": "pitanje",
                    "question": "Price is 10, MP is 5, wage is 60. Should the firm hire?",
                    "options": [
                        "Yes, MRP exceeds the wage",
                        "No, MRP is 50, below 60",
                        "Yes, MRP equals 60",
                        "Cannot tell"
                    ],
                    "correct": 1,
                    "explain": "MRP equals 10 times 5, which is 50, less than the wage of 60.",
                    "narration": "Price is ten, marginal product is five and the wage is sixty. Should the firm hire?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Input demand is derived demand",
                        "MRP equals MR times MP",
                        "Hire until MRP equals the wage"
                    ],
                    "narration": "In short: hire until the marginal revenue product falls to the wage."
                }
            ]
        },
        {
            "id": "fm-monopsony-supply",
            "title": "Monopsony, labor supply and rent",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Labor markets",
                    "subtitle": "Monopsony, supply and rent",
                    "narration": "Who sets wages when workers have few employers?"
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Competitive buyer",
                        "title": "ME equals price",
                        "text": "Pays the same price for every unit."
                    },
                    "right": {
                        "label": "Monopsonist",
                        "title": "ME exceeds price",
                        "text": "Buying more raises the price on all units."
                    },
                    "narration": "A competitive buyer's marginal expenditure equals the price. A monopsonist's exceeds it, so it hires less and pays less."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Substitution effect",
                        "title": "Work more",
                        "text": "A higher wage makes leisure dearer."
                    },
                    "right": {
                        "label": "Income effect",
                        "title": "Work less",
                        "text": "You feel richer and buy more leisure."
                    },
                    "narration": "A wage rise has two effects. Substitution says work more. Income says work less. When income wins at high wages, labor supply bends backward."
                },
                {
                    "t": "pojam",
                    "term": "Economic rent",
                    "def": "Payment to a factor above its opportunity cost. Land is fixed in supply, so all payment to land is economic rent.",
                    "narration": "Economic rent is payment above opportunity cost. Land is fixed in supply, so all payment to land is rent."
                },
                {
                    "t": "pitanje",
                    "question": "Why can the labor supply curve bend backward?",
                    "options": [
                        "Substitution effect dominates",
                        "Income effect dominates at high wages",
                        "Wages are zero",
                        "Capital is fixed"
                    ],
                    "correct": 1,
                    "explain": "At high wages workers feel richer and buy more leisure, so hours worked fall.",
                    "narration": "Why can the labor supply curve bend backward?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Monopsonist: ME exceeds the wage",
                        "Backward bend: income effect wins",
                        "Unions raise wages but cut jobs"
                    ],
                    "narration": "In short: market power on either side of the labor market trades wages against jobs."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "jak2x9",
        question: 'What does it mean that the demand for a factor of production is a "derived" demand?',
        answer: 'Demand for an input (labor, capital, land) is DERIVED from the demand for the output it helps produce. A firm hires an input not for its own sake but because it contributes to producing a good that can be sold.'
      },
      {
        id: "i0cqi9",
        question: 'What is the marginal revenue product of labor (MRP_L)?',
        answer: 'The extra revenue from hiring one more unit of labor:\n\\( MRP_L = MR \\times MP_L \\)\nIn a competitive OUTPUT market \\(MR = P\\), so\n\\( MRP_L = P \\times MP_L \\).'
      },
      {
        id: "1yby4r",
        question: 'How much labor does a firm in a competitive factor market hire?',
        answer: 'It hires up to the point where the marginal revenue product equals the wage (the price of labor):\n\\( MRP_L = w \\)\nHiring more would cost more than it adds; hiring less would forgo profitable output.'
      },
      {
        id: "22hgni",
        question: 'What are average expenditure and marginal expenditure on an input?',
        answer: 'Average expenditure is the price paid per unit of the input (the input supply curve). Marginal expenditure is the extra cost of buying one more unit. For a COMPETITIVE buyer they are equal (the input price); for a MONOPSONIST, marginal expenditure EXCEEDS average expenditure.'
      },
      {
        id: "88nltn",
        question: 'What is the backward-bending supply curve of labor?',
        answer: 'At low wages, a wage rise increases hours worked (substitution effect dominates — leisure is more expensive). At high wages, the income effect can dominate: workers feel richer and "buy" more leisure, so hours worked FALL — the supply curve bends backward.'
      },
      {
        id: "jwijce",
        question: 'Explain the substitution and income effects of a wage increase.',
        answer: 'SUBSTITUTION effect: a higher wage makes leisure more expensive, so the worker substitutes toward work (more hours). INCOME effect: the higher wage makes the worker richer, encouraging more leisure (fewer hours). The net effect determines the slope of labor supply.'
      },
      {
        id: "z0nqy3",
        question: 'What is economic rent in a factor market?',
        answer: 'The payment to a factor above the minimum needed to keep it in its current use (above its opportunity cost / supply price). LAND RENT is the classic case: land is in fixed supply, so all payment to it is economic rent.'
      },
      {
        id: "92zape",
        question: 'How does a monopsony buy a factor input, and what is the rule?',
        answer: 'A monopsonist faces an upward-sloping input supply curve, so its marginal expenditure exceeds the price. It maximizes net benefit by buying up to where marginal value equals marginal expenditure (\\(MV = ME\\)); since \\(MV = MRP\\) for a firm, the rule is \\(ME = MRP\\). It hires LESS and pays a LOWER wage than a competitive buyer.'
      },
      {
        id: "x27nn4",
        question: 'How does monopoly power in a factor market (e.g. a union) affect wages?',
        answer: 'A seller of labor with monopoly power (such as a labor union) can raise the wage above the competitive level, but at the cost of fewer jobs (lower quantity of labor employed) — a trade-off between the wage rate and the number employed.'
      },
      {
        id: "5fayky",
        question: 'What is equilibrium in a competitive factor market?',
        answer: 'It occurs where the market demand for the input (the sum of firms’ MRP curves) equals the market supply of the input. There the input price (e.g. the wage) and the quantity employed are determined, and every firm hires until \\(MRP = \\) input price.'
      }
    ],

    quiz: [
      {
        id: "c0k9tn",
        question: 'The demand for labor is described as a _______ demand.',
        options: ['Final', 'Derived', 'Fixed', 'Joint'],
        correct: 1
      },
      {
        id: "x5alz9",
        question: 'The marginal revenue product of labor equals:',
        options: ['\\(MR \\times MP_L\\)', '\\(P / MP_L\\)', '\\(w \\times Q\\)', '\\(AFC \\times L\\)'],
        correct: 0
      },
      {
        id: "elvupi",
        question: 'A firm in a competitive factor market hires labor until:',
        options: ['\\(MRP_L = w\\)', '\\(MP_L = 0\\)', '\\(P = MC\\)', '\\(w = 0\\)'],
        correct: 0
      },
      {
        id: "kpi59j",
        question: 'For a competitive buyer of an input, marginal expenditure equals:',
        options: ['Twice the price', 'The input price', 'Zero', 'Marginal revenue product'],
        correct: 1
      },
      {
        id: "8f3yn8",
        question: 'For a monopsonist, marginal expenditure is _______ the input price.',
        options: ['Equal to', 'Greater than', 'Less than', 'Unrelated to'],
        correct: 1
      },
      {
        id: "zlcp2v",
        question: 'A monopsonist buys an input up to where:',
        options: ['\\(MV = ME\\)', 'price equals marginal value', '\\(MP_L = 0\\)', '\\(MR = P\\)'],
        correct: 0
      },
      {
        id: "rn5dth",
        question: 'When the income effect outweighs the substitution effect, labor supply:',
        options: ['Is horizontal', 'Bends backward', 'Is perfectly elastic', 'Shifts right'],
        correct: 1
      },
      {
        id: "djym4m",
        question: 'Payment to a factor above its opportunity cost is economic:',
        options: ['Profit', 'Rent', 'Surplus tax', 'Depreciation'],
        correct: 1
      },
      {
        id: "ci8kzz",
        question: 'A labor union with monopoly power can raise wages but typically reduces:',
        options: ['The price of output', 'The number of jobs', 'Marginal product', 'Fixed cost'],
        correct: 1
      },
      {
        id: "qzprbj",
        question: 'In a competitive output market, MRP_L simplifies to:',
        options: ['\\(P \\times MP_L\\)', '\\(MR / P\\)', '\\(w / MP_L\\)', '\\(MC \\times Q\\)'],
        correct: 0
      }
    ],

    fillBlanks: [
      {
        id: "myqoo7",
        sentence: 'Demand for an input is _______ from the demand for the output it makes.',
        answer: 'derived'
      },
      {
        id: "kpm25o",
        sentence: 'Marginal revenue product equals marginal revenue times marginal _______.',
        answer: 'product'
      },
      {
        id: "vod35s",
        sentence: 'A competitive firm hires labor until MRP equals the _______.',
        answer: 'wage'
      },
      {
        id: "z927f3",
        sentence: 'For a monopsonist, marginal expenditure exceeds the input _______.',
        answer: 'price'
      },
      {
        id: "9zoh5u",
        sentence: 'A monopsonist buys until marginal value equals marginal _______.',
        answer: 'expenditure'
      },
      {
        id: "n15zkt",
        sentence: 'When the income effect dominates, the labor supply curve bends _______.',
        answer: 'backward'
      },
      {
        id: "1n0c6c",
        sentence: 'Payment to land, which is in fixed supply, is entirely economic _______.',
        answer: 'rent'
      },
      {
        id: "liyeo6",
        sentence: 'A union can raise wages but usually lowers the number of _______.',
        answer: 'jobs'
      }
    ],

    learn: {
      id: "jaxhed",
      content:
        '<h3>Markets for Factor Inputs</h3>' +
        '<p>Firms buy inputs — labor, capital, land — so the demand for a factor is a <strong>derived demand</strong>: it comes from the demand for the output the factor helps produce. The value of one more worker is the <strong>marginal revenue product</strong>:</p>' +
        '<div class="formula-box">\\[ MRP_L = MR \\times MP_L \\quad\\xrightarrow{\\text{competitive output}}\\quad MRP_L = P \\times MP_L \\]</div>' +

        '<div class="example-box">' +
        '<h4>Worked example — the hiring rule</h4>' +
        '<p>Output sells at \\(P = 10\\) (USD) and the next worker’s marginal product is \\(MP_L = 5\\) units. Then</p>' +
        '<div class="formula-box">\\[ MRP_L = 10 \\times 5 = 50 \\]</div>' +
        '<p>A competitive firm hires until \\(MRP_L = w\\). If the wage is \\(w = 50\\) it is worth hiring this worker; if the wage were 60 it would not.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Average vs. marginal expenditure</h4>' +
        '<p>A <strong>competitive</strong> buyer pays the same price for every unit, so marginal expenditure equals the price. A <strong>monopsonist</strong> faces an upward-sloping supply curve — buying more raises the price on all units — so its marginal expenditure EXCEEDS the price. It buys where \\(MV = ME\\) (i.e. \\(ME = MRP\\)), hiring less and paying less than a competitive buyer.</p>' +
        '</div>' +

        '<h4>Labor supply and rent</h4>' +
        '<p>A wage rise has two effects: the <strong>substitution effect</strong> (work more, leisure is dearer) and the <strong>income effect</strong> (work less, you feel richer). When income wins at high wages the labor supply curve <strong>bends backward</strong>.</p>' +
        '<p class="highlight">Payment to a factor above its opportunity cost is economic rent — and because land is fixed in supply, all payment to land is rent. Unions (monopoly power in selling labor) can raise wages, but usually at the cost of fewer jobs.</p>',
      image: null
    }
  },

  externalitiesPublicGoods: {
    id: "42ng9g",
    name: 'Externalities & Public Goods',
    icon: 'fa-smog',
    color: '#f97316',
    shorts: [
        {
            "id": "ext-externalities",
            "title": "Externalities and efficiency",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Externalities",
                    "subtitle": "Costs that spill over",
                    "narration": "Some costs and benefits fall on people who are not part of the deal."
                },
                {
                    "t": "pojam",
                    "term": "Externality",
                    "def": "A cost or benefit that spills onto a third party and is not in the price. It can be negative, such as pollution, or positive.",
                    "narration": "An externality is a cost or benefit that spills onto a third party and is not in the price."
                },
                {
                    "t": "formula",
                    "latex": "MSC = MC + MEC",
                    "label": "Marginal social cost",
                    "example": "Efficient output where MSC equals MSB",
                    "narration": "Marginal social cost equals private marginal cost plus marginal external cost. Efficiency needs M S C equal to M S B."
                },
                {
                    "t": "formula",
                    "latex": "MSC = 10 + 4 = 14",
                    "label": "Worked example",
                    "example": "A fee of 4 per unit makes the firm face the full cost of 14",
                    "narration": "Private marginal cost is ten and each unit imposes four of external cost, so marginal social cost is fourteen. A fee of four makes the firm pay it."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Negative externality",
                        "title": "Market overproduces",
                        "text": "Private cost understates social cost."
                    },
                    "right": {
                        "label": "Positive externality",
                        "title": "Market underproduces",
                        "text": "Social benefit exceeds private benefit; subsidize."
                    },
                    "narration": "With a negative externality the market produces too much. With a positive one it produces too little, so a subsidy helps."
                },
                {
                    "t": "pitanje",
                    "question": "MC is 10 and MEC is 4. What is MSC?",
                    "options": [
                        "6",
                        "10",
                        "14",
                        "40"
                    ],
                    "correct": 2,
                    "explain": "MSC equals MC plus MEC, which is 10 plus 4, equal to 14.",
                    "narration": "Private marginal cost is ten and marginal external cost is four. What is marginal social cost?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Externalities are not in the price",
                        "MSC equals MC plus MEC",
                        "Negative: overproduction"
                    ],
                    "narration": "In short: when private cost ignores external harm, markets produce too much, and a fee equal to the external cost fixes it."
                }
            ]
        },
        {
            "id": "ext-policy",
            "title": "Fixing externalities",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Policy tools",
                    "subtitle": "Standards, fees and permits",
                    "narration": "How can government deal with pollution from a hotel or a factory?"
                },
                {
                    "t": "nabrajanje",
                    "heading": "Government tools",
                    "items": [
                        "Emissions standard: a quantity limit",
                        "Emissions fee: a price per unit",
                        "Tradeable permits: cap and trade"
                    ],
                    "narration": "Government can set a standard, charge a fee, or issue tradeable permits."
                },
                {
                    "t": "pojam",
                    "term": "Cap and trade",
                    "def": "The government issues a fixed number of permits that firms can buy and sell. Low-cost abaters sell permits, so the cut costs least overall.",
                    "narration": "In cap and trade, firms that can cut emissions cheaply sell permits to those who cannot, so the total reduction costs least."
                },
                {
                    "t": "pojam",
                    "term": "Coase theorem",
                    "def": "With clear property rights and costless bargaining, private parties can fix an externality themselves. High transaction costs usually get in the way.",
                    "narration": "With clear property rights and costless bargaining, private parties can fix an externality. High transaction costs usually prevent it."
                },
                {
                    "t": "pitanje",
                    "question": "Why do fees and permits reach a target at lowest cost?",
                    "options": [
                        "Everyone cuts equally",
                        "Low-cost abaters cut the most",
                        "Nobody cuts",
                        "Government pays"
                    ],
                    "correct": 1,
                    "explain": "Firms that can abate cheaply cut the most, so the total reduction costs less.",
                    "narration": "Why do fees and permits reach a target at lowest cost?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Standard, fee or permits",
                        "Fees and permits cut cost",
                        "Coase: property rights plus bargaining"
                    ],
                    "narration": "To remember: fees and permits let the cheapest abaters cut the most."
                }
            ]
        },
        {
            "id": "ext-public-goods",
            "title": "Public goods and common resources",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Public goods",
                    "subtitle": "Free riders and the commons",
                    "narration": "Why can the market not provide everything?"
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Public good",
                        "title": "Nonrival, nonexclusive",
                        "text": "Defense and clean air: free-rider problem."
                    },
                    "right": {
                        "label": "Common resource",
                        "title": "Open access",
                        "text": "Fisheries and grazing land are overused."
                    },
                    "narration": "A public good is nonrival and nonexclusive. A common resource is open access and is overused, the tragedy of the commons."
                },
                {
                    "t": "pojam",
                    "term": "Free-rider problem",
                    "def": "Because non-payers cannot be excluded, each person has an incentive to enjoy the good without paying, so private markets under-provide it.",
                    "narration": "Because non-payers cannot be excluded, each person is tempted to free ride, and private markets under-provide the good."
                },
                {
                    "t": "prizor",
                    "pozadina": "grad",
                    "naslov": "A beach lighthouse",
                    "tekst": "A harbour light helps every boat, whether the owner pays or not.",
                    "likovi": [
                        {
                            "lik": "kapetan",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        },
                        {
                            "lik": "mornar",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "zgrada",
                            "natpis": "LIGHT"
                        }
                    ],
                    "narration": "A lighthouse helps every boat. Since no one can be excluded, few will pay voluntarily, so government usually provides it."
                },
                {
                    "t": "pitanje",
                    "question": "A good is nonrival and nonexclusive. What is it?",
                    "options": [
                        "A private good",
                        "A public good",
                        "A common resource",
                        "A club good"
                    ],
                    "correct": 1,
                    "explain": "Nonrival and nonexclusive goods such as national defense are public goods.",
                    "narration": "A good is nonrival and nonexclusive. What is it?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Public good: nonrival, nonexclusive",
                        "Free riders cause under-provision",
                        "Open access means overuse"
                    ],
                    "narration": "In short: free riding undermines private provision, so government often finances public goods."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "eameg9",
        question: 'What is an externality?',
        answer: 'A cost or benefit of an activity that falls on a THIRD party not involved in the transaction, and is not reflected in the market price. It can be NEGATIVE (e.g. pollution) or POSITIVE (e.g. a neighbor’s nice garden, or education).'
      },
      {
        id: "anxzxu",
        question: 'Why do negative externalities cause inefficiency?',
        answer: 'The producer ignores the external cost, so the private marginal cost is below the marginal SOCIAL cost. The market therefore produces TOO MUCH of the good (output beyond the efficient level), creating a deadweight loss.'
      },
      {
        id: "5n8pyb",
        question: 'Define marginal external cost and marginal social cost.',
        answer: 'Marginal external cost (MEC) is the cost imposed on third parties by one more unit. Marginal social cost is the private marginal cost plus that external cost:\n\\( MSC = MC + MEC \\)\nThe efficient output is where \\(MSC = MSB\\) (marginal social benefit).'
      },
      {
        id: "llkelg",
        question: 'Why do positive externalities also cause inefficiency?',
        answer: 'When an activity confers external BENEFITS, the marginal social benefit exceeds the private benefit, so the market produces TOO LITTLE of the good (output below the efficient level). A subsidy can correct it.'
      },
      {
        id: "vmh1xt",
        question: 'What is an emissions fee (a Pigouvian tax)?',
        answer: 'A charge per unit of pollution emitted, set equal to the marginal external cost at the efficient level. It makes firms internalize the external cost (private cost rises to social cost), so they cut output/emissions to the efficient amount.'
      },
      {
        id: "cgphfw",
        question: 'Compare an emissions standard with an emissions fee.',
        answer: 'A STANDARD sets a legal limit on emissions (a quantity); a FEE charges per unit emitted (a price). With uncertainty about firms’ abatement costs, the two are NOT equivalent — fees are usually cheaper when abatement costs vary across firms because they let low-cost abaters cut the most.'
      },
      {
        id: "vfqrn6",
        question: 'What are tradeable emissions permits?',
        answer: 'A system in which the government issues a fixed number of permits (a cap) that firms can BUY and SELL. Firms that can cut emissions cheaply sell permits to those for whom cutting is costly, so the total reduction is achieved at the LOWEST overall cost (cap-and-trade).'
      },
      {
        id: "kodldg",
        question: 'What is the Coase theorem?',
        answer: 'If property rights are clearly defined and bargaining is costless, private parties can negotiate an EFFICIENT outcome to an externality on their own, regardless of who holds the rights. In practice high transaction costs (and many parties) often prevent this.'
      },
      {
        id: "u4lg5d",
        question: 'What is the common property resource problem?',
        answer: 'A common property resource is one to which everyone has FREE access (e.g. ocean fisheries, common grazing land). Because no one owns it, each user ignores the cost imposed on others, so it is OVERUSED and depleted — the "tragedy of the commons".'
      },
      {
        id: "5tguhp",
        question: 'What defines a public good?',
        answer: 'A good that is NONRIVAL (one person’s use does not reduce the amount available to others) and NONEXCLUSIVE (you cannot prevent non-payers from consuming it), e.g. national defense or clean air. These features lead to the FREE-RIDER problem.'
      },
      {
        id: "pp7nmx",
        question: 'What is the free-rider problem?',
        answer: 'Because a public good is nonexclusive, people can enjoy it without paying — so each has an incentive to "free ride" on others. As a result the private market under-provides public goods, which is why government often supplies them.'
      }
    ],

    quiz: [
      {
        id: "8vfq7k",
        question: 'A cost imposed on third parties not reflected in price is a:',
        options: ['Sunk cost', 'Negative externality', 'Fixed cost', 'Producer surplus'],
        correct: 1
      },
      {
        id: "bbtnae",
        question: 'A market with a negative externality produces:',
        options: ['Too little output', 'Too much output', 'The efficient output', 'Zero output'],
        correct: 1
      },
      {
        id: "dlqdvd",
        question: 'Marginal social cost equals private marginal cost plus marginal external:',
        options: ['Benefit', 'Cost', 'Revenue', 'Product'],
        correct: 1
      },
      {
        id: "vib0v6",
        question: 'A market with a positive externality produces:',
        options: ['Too much output', 'Too little output', 'The efficient output', 'Only public goods'],
        correct: 1
      },
      {
        id: "e82hba",
        question: 'A per-unit charge on pollution equal to the external cost is a(n):',
        options: ['Emissions standard', 'Emissions fee (Pigouvian tax)', 'Quota', 'Subsidy'],
        correct: 1
      },
      {
        id: "8nw3t7",
        question: 'A cap with permits firms can buy and sell is:',
        options: ['An emissions standard', 'Tradeable emissions permits', 'A price ceiling', 'A tariff'],
        correct: 1
      },
      {
        id: "28y6qy",
        question: 'Clear property rights + costless bargaining → efficient outcome describes the:',
        options: ['Lerner index', 'Coase theorem', 'Nash equilibrium', 'Laffer curve'],
        correct: 1
      },
      {
        id: "e1q1s0",
        question: 'A resource everyone can access freely tends to be:',
        options: ['Underused', 'Overused (depleted)', 'Efficiently used', 'A public good'],
        correct: 1
      },
      {
        id: "bo0bvi",
        question: 'A good that is nonrival and nonexclusive is a:',
        options: ['Private good', 'Public good', 'Inferior good', 'Giffen good'],
        correct: 1
      },
      {
        id: "pe1xsi",
        question: 'Enjoying a public good without paying for it is the _______ problem.',
        options: ['Free-rider', 'Winner’s curse', 'Principal-agent', 'Adverse selection'],
        correct: 0
      }
    ],

    fillBlanks: [
      {
        id: "1uvxku",
        sentence: 'A cost or benefit falling on a third party is an _______.',
        answer: 'externality'
      },
      {
        id: "fndocm",
        sentence: 'A market with a negative externality produces too _______ output.',
        answer: 'much'
      },
      {
        id: "xdzt0x",
        sentence: 'Marginal social cost equals private marginal cost plus marginal external _______.',
        answer: 'cost'
      },
      {
        id: "ekqdkx",
        sentence: 'A per-unit charge on pollution is an emissions _______.',
        answer: 'fee'
      },
      {
        id: "a56s5s",
        sentence: 'A cap with permits firms can trade is known as cap-and-_______.',
        answer: 'trade'
      },
      {
        id: "7srsos",
        sentence: 'With clear property rights and costless bargaining, the _______ theorem predicts an efficient outcome.',
        answer: 'Coase'
      },
      {
        id: "vwcs03",
        sentence: 'A good that is nonrival and nonexclusive is a _______ good.',
        answer: 'public'
      },
      {
        id: "b2pxq8",
        sentence: 'Enjoying a public good without paying is the _______ problem.',
        answer: 'free-rider'
      }
    ],

    learn: {
      id: "bj56l9",
      content:
        '<h3>Externalities &amp; Public Goods</h3>' +
        '<p>An <strong>externality</strong> is a cost or benefit that spills onto a third party and is not in the price. With a <strong>negative</strong> externality (pollution) the firm ignores the harm, so private cost understates the true social cost and the market <strong>overproduces</strong>. The efficient rule compares full social cost and benefit:</p>' +
        '<div class="formula-box">\\[ MSC = MC + MEC, \\qquad \\text{efficient where } MSC = MSB \\]</div>' +

        '<div class="example-box">' +
        '<h4>Worked example — pricing the externality</h4>' +
        '<p>A factory’s private marginal cost is \\(MC = 10\\) and each unit imposes a marginal external cost \\(MEC = 4\\) (USD). Then</p>' +
        '<div class="formula-box">\\[ MSC = 10 + 4 = 14 \\]</div>' +
        '<p>A <strong>Pigouvian fee</strong> of 4 per unit makes the firm face the full cost of 14, so it cuts output back to the efficient level where \\(MSC = MSB\\). A positive externality is corrected the opposite way — with a subsidy, because the market otherwise <strong>underproduces</strong>.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Standards, fees and permits</h4>' +
        '<p>Government can set an <strong>emissions standard</strong> (a quantity limit), an <strong>emissions fee</strong> (a price per unit), or issue <strong>tradeable permits</strong> (cap-and-trade). Permits and fees reach a target at lowest cost because low-cost abaters cut the most. By the <strong>Coase theorem</strong>, clear property rights plus costless bargaining can fix an externality privately — but high transaction costs usually get in the way.</p>' +
        '</div>' +

        '<h4>Common resources and public goods</h4>' +
        '<p><strong>Common property resources</strong> (open-access fisheries, grazing land) are overused — the tragedy of the commons. <strong>Public goods</strong> are <em>nonrival</em> and <em>nonexclusive</em> (national defense, clean air); their nonexcludability creates the <strong>free-rider</strong> problem.</p>' +
        '<p class="highlight">Because free riders will not pay, private markets under-provide public goods — a key reason government finances them.</p>',
      image: null
    }
  }
};

// Izloži na window — IME mora odgovarati data/catalog.js -> content.resolve
if (typeof window !== 'undefined') { window.microeconomicsM2 = microeconomicsM2; }
if (typeof module !== 'undefined' && module.exports) { module.exports = microeconomicsM2; }
