// ===== MATHEMATICS — 1st MIDTERM (K1) =====
// Source: lecture decks 1–5 (course lecturers; FMTU Opatija, 1st year HM).
// Textbook: FMTU course script "Mathematics" (2017);
//           Klaričić Bakula & Braić, "Introduction to Mathematics" (Split, 2011/12).
// K1/K2 boundary AUTHORITATIVE from the syllabus: K1 = topics 1–5 (up to extrema).
//   1. Field of Real Numbers ℝ        2. Basic Equations on ℝ
//   3. Functions                       4. Differentiation
//   5. Increase, Decrease & Extrema
//
// ⚠ QUANTITATIVE SUBJECT — uses KaTeX (ADR-009). Convention (docs/architecture/CONTENT_SCHEMA.md §Math):
//   inline  \( ... \)   (in a JS string: "\\( ... \\)")
//   display \[ ... \] / $$ ... $$
//   A single `$` is NEVER used (currency-safe). A LaTeX backslash in a string = "\\".
// ⚠ CACHE: when editing data/*, bump CONTENT_VERSION in js/content-loader.js.

const mathM1 = {

  // ========================================================================
  // CATEGORY 1: FIELD OF REAL NUMBERS ℝ
  // ========================================================================
  realNumbers: {
    id: "amkpc8",
    name: "Field of Real Numbers ℝ",
    icon: "fa-infinity",
    color: "#8b5cf6",
    shorts: [
        {
            "id": "rn-number-sets",
            "title": "The five number sets in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The number sets",
                    "subtitle": "Each new set answers a question the old one could not",
                    "narration": "Welcome. Real numbers are built step by step. Each new set gives an answer to a calculation that the previous set could not solve."
                },
                {
                    "t": "nabrajanje",
                    "heading": "One missing inverse at a time",
                    "items": [
                        "Natural numbers: 1, 2, 3 and so on",
                        "Integers: add zero and negatives, so subtraction works",
                        "Rationals: fractions, so division works",
                        "Irrationals: such as root 2 and pi"
                    ],
                    "narration": "Naturals are the counting numbers. Integers add zero and negatives, so subtraction always works. Rationals add fractions, so division works. Irrationals fill the gaps, like root two and pi."
                },
                {
                    "t": "formula",
                    "latex": "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R},\\quad \\mathbb{R}=\\mathbb{Q}\\cup\\mathbb{I}",
                    "label": "The chain of sets",
                    "example": "Reals are rationals together with irrationals",
                    "narration": "The sets sit inside each other: naturals inside integers, inside rationals, inside reals. And the reals are exactly the rationals together with the irrationals."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Counting in a hotel",
                    "tekst": "Counting rooms uses naturals. A balance of minus 5 is an integer. A third of a room rate is a fraction.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kutije",
                            "natpis": "ROOMS 1, 2, 3"
                        }
                    ],
                    "narration": "In a hotel, counting rooms uses natural numbers. A balance below zero needs an integer, and a third of a rate needs a fraction."
                },
                {
                    "t": "pitanje",
                    "question": "In which set does 3 minus 5 first have an answer?",
                    "options": [
                        "The natural numbers",
                        "The integers",
                        "The irrational numbers"
                    ],
                    "correct": 1,
                    "explain": "In the natural numbers 3 minus 5 has no answer. Adding negatives gives the integers, where the answer is minus 2.",
                    "narration": "In which set does three minus five first have an answer?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Each extension supplies one missing inverse",
                        "Subtraction gives integers, division gives rationals",
                        "Reals are rationals plus irrationals"
                    ],
                    "narration": "Remember: each extension supplies one missing inverse. Subtraction leads to integers, division to rationals, and the reals are rationals plus irrationals."
                }
            ]
        },
        {
            "id": "rn-decimal-test",
            "title": "Rational or irrational: the decimal test",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The decimal test",
                    "subtitle": "Read the decimal expansion to classify a number",
                    "narration": "How do you tell a rational number from an irrational one? You simply read its decimal expansion."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Rational",
                        "title": "Finite or repeating",
                        "text": "Three quarters is 0.75, which stops. Fifteen sevenths repeats the block 142857."
                    },
                    "right": {
                        "label": "Irrational",
                        "title": "Never ends, never repeats",
                        "text": "Root 2 is 1.41421356 and so on, with no repeating pattern."
                    },
                    "narration": "A number is rational exactly when its decimal expansion is finite or eventually repeats. It is irrational when it runs on forever without repeating."
                },
                {
                    "t": "formula",
                    "latex": "\\tfrac34=0.75,\\qquad \\tfrac{15}{7}=2.\\dot14285\\dot7,\\qquad \\sqrt2=1.41421356\\ldots",
                    "label": "Three examples",
                    "example": "Finite, repeating, and non-repeating",
                    "narration": "Three quarters is zero point seven five, so rational. Fifteen sevenths repeats a block, so rational. Root two never repeats, so it is irrational."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Calculator check",
                    "tekst": "A calculator shows a decimal that settles into a repeating pattern, so the number is rational.",
                    "likovi": [
                        {
                            "lik": "studentica",
                            "poza": "drzi",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "15 / 7"
                        }
                    ],
                    "narration": "A handy check: if a calculator shows a decimal that settles into a repeating pattern, the number is rational."
                },
                {
                    "t": "pitanje",
                    "question": "Which of these numbers is irrational?",
                    "options": [
                        "Root 4",
                        "Three quarters",
                        "Root 2"
                    ],
                    "correct": 2,
                    "explain": "Root 4 equals 2 and three quarters is 0.75, both rational. Root 2 is not a perfect square root, so it is irrational.",
                    "narration": "Which of these numbers is irrational: root four, three quarters, or root two?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Finite or repeating decimal means rational",
                        "Endless non-repeating decimal means irrational",
                        "Root a is irrational unless a is a perfect square"
                    ],
                    "narration": "Finite or repeating means rational. Endless without a pattern means irrational. And root a is irrational unless a is a perfect square."
                }
            ]
        },
        {
            "id": "rn-field-properties",
            "title": "Why the real numbers are a field",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The real numbers are a field",
                    "subtitle": "The rules that make algebra safe",
                    "narration": "Why can we add, cancel and rearrange equations without making false steps? Because the real numbers follow a set of field rules."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Rules for addition and multiplication",
                    "items": [
                        "Closedness: the result stays in the set",
                        "Commutativity and associativity",
                        "Neutral element: a plus 0, a times 1",
                        "Inverse element and distributivity"
                    ],
                    "narration": "For all real numbers, addition and multiplication stay in the set, can be swapped and regrouped, have neutral elements and inverses, and obey distributivity."
                },
                {
                    "t": "formula",
                    "latex": "a+(-a)=0,\\qquad a\\cdot a^{-1}=1\\ (a\\neq 0)",
                    "label": "Inverse elements",
                    "example": "5 plus minus 5 is 0; 4 times one quarter is 1",
                    "narration": "Every number has an additive inverse. Every number except zero has a multiplicative inverse."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Integers",
                        "title": "No multiplicative inverse",
                        "text": "Dividing can throw you out: 2 divided by 4 is one half, which is not an integer."
                    },
                    "right": {
                        "label": "Rationals and reals",
                        "title": "All the rules hold",
                        "text": "You can do ordinary algebra without ever leaving the set."
                    },
                    "narration": "The integers fail one rule: dividing can leave the set, as two divided by four shows. Rationals and reals satisfy every rule."
                },
                {
                    "t": "pitanje",
                    "question": "Why is division by zero undefined?",
                    "options": [
                        "Zero has no reciprocal",
                        "Zero is not a real number",
                        "Zero is irrational"
                    ],
                    "correct": 0,
                    "explain": "Zero is a real number, but no number times 0 gives 1, so 0 has no reciprocal. Every other real number does have one.",
                    "narration": "Why is division by zero undefined?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Reals obey all the field properties",
                        "Missing properties in smaller sets mean a missing inverse",
                        "Zero is the only real without a reciprocal"
                    ],
                    "narration": "Remember: the reals obey every field property. Smaller sets fail where an inverse is missing, and zero is the only real number without a reciprocal."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "ctaiy4",
        question: "What are the five number sets, and how are they nested?",
        answer: "• \\(\\mathbb{N}\\) — natural numbers (counting): \\(\\{1,2,3,\\dots\\}\\)\n• \\(\\mathbb{Z}\\) — integers: \\(\\{\\dots,-2,-1,0,1,2,\\dots\\}\\)\n• \\(\\mathbb{Q}\\) — rational numbers: \\(\\frac{m}{n},\\ m,n\\in\\mathbb{Z},\\ n\\neq 0\\)\n• \\(\\mathbb{I}\\) — irrational numbers (infinite non-periodic decimals)\n• \\(\\mathbb{R}\\) — real numbers\n\nThe chain of subsets: \\(\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\), and \\(\\mathbb{R}=\\mathbb{Q}\\cup\\mathbb{I}\\).",
        explanation: "Each set is an extension of the previous one, introduced to make a new operation always possible. ℚ and 𝕀 are disjoint (ℚ ⊄ 𝕀)."
      },
      {
        id: "yw609p",
        question: "Why is the set of integers \\(\\mathbb{Z}\\) introduced as an extension of \\(\\mathbb{N}\\)?",
        answer: "In \\(\\mathbb{N}\\) you cannot always subtract: when the minuend is smaller than the subtrahend (e.g. \\(3-5\\)), there is no natural-number result. So \\(\\mathbb{N}\\) has no inverse element for addition.\n\n\\(\\mathbb{Z}\\) adds \\(0\\) (the neutral element for addition) and the negatives \\(-a\\) (the opposite/inverse), so subtraction \\(a-b=a+(-b)\\) is always defined.",
        explanation: "ℕ₀ = ℕ ∪ {0}. Each extension is built to supply a missing inverse: ℤ for subtraction, ℚ for division."
      },
      {
        id: "7d49n3",
        question: "What is a rational number, and what three decimal forms can it take?",
        answer: "A rational number is any number of the form \\(\\frac{m}{n}\\) with \\(m,n\\in\\mathbb{Z},\\ n\\neq 0\\). It is introduced so that division is always possible (the reciprocal \\(a^{-1}=\\tfrac1a\\) exists for \\(a\\neq 0\\)).\n\nDecimal forms:\n1. Finite: \\(\\frac34=0.75\\)\n2. Periodic, one repeating digit: \\(34.5555\\dots=34.\\dot5\\)\n3. Periodic, a repeating group: \\(\\frac{15}{7}=2.\\dot14285\\dot7\\)",
        explanation: "Every rational number has either a finite or an eventually-periodic decimal expansion — that is exactly what distinguishes it from an irrational number."
      },
      {
        id: "u8bgl4",
        question: "What is an irrational number? Give examples.",
        answer: "An irrational number is written as an INFINITE, NON-periodic decimal — it cannot be written as a fraction \\(\\frac{m}{n}\\).\n\nExamples: \\(\\sqrt2=1.41421356\\dots\\), \\(\\sqrt{13}=3.605551\\dots\\), \\(\\pi\\approx 3.14159\\dots\\), and \\(0.1234565\\dots\\)\n\nThey appear naturally: \\(x^2=2\\) has solutions \\(x=\\pm\\sqrt2\\), which are NOT rational.",
        explanation: "The set of irrationals 𝕀 is a SEPARATE set, not an extension of ℚ — together they fill the real line: ℝ = ℚ ∪ 𝕀."
      },
      {
        id: "go7e5o",
        question: "List the properties of addition and multiplication that hold in \\(\\mathbb{R}\\).",
        answer: "For all \\(a,b,c\\in\\mathbb{R}\\):\n• CLOSEDNESS: \\(a+b\\in\\mathbb{R}\\), \\(a\\cdot b\\in\\mathbb{R}\\)\n• COMMUTATIVITY: \\(a+b=b+a\\), \\(a\\cdot b=b\\cdot a\\)\n• ASSOCIATIVITY: \\((a+b)+c=a+(b+c)\\)\n• NEUTRAL element: \\(a+0=a\\); \\(a\\cdot 1=a\\)\n• INVERSE element: \\(a+(-a)=0\\); \\(a\\cdot a^{-1}=1\\) (for \\(a\\neq 0\\))\n• DISTRIBUTIVITY: \\((a+b)\\cdot c=a\\cdot c+b\\cdot c\\)",
        explanation: "ℝ has ALL of these for both operations. ℕ lacks an additive neutral & inverse; ℤ lacks a multiplicative inverse; ℚ and ℝ have them all."
      },
      {
        id: "xqmx49",
        question: "Which properties are MISSING in \\(\\mathbb{N}\\) and in \\(\\mathbb{Z}\\)?",
        answer: "• \\(\\mathbb{N}\\): no neutral element for addition (0 ∉ ℕ) and no inverse for addition → subtraction not always possible.\n• \\(\\mathbb{Z}\\): has a neutral & inverse for addition, but NO inverse for multiplication → division \\(a:b\\) is not always an integer (e.g. \\(2:4=\\tfrac12\\notin\\mathbb{Z}\\)).\n\nThis is exactly why ℚ (and then ℝ) is introduced.",
        explanation: "Distributivity holds in all four sets ℕ, ℤ, ℚ, ℝ."
      },
      {
        id: "lx2lzw",
        question: "What is a FIELD, and why is \\((\\mathbb{R},+,\\cdot)\\) called the field of real numbers?",
        answer: "A FIELD is any set with at least two distinct elements and two operations (addition & multiplication) satisfying nine properties: associativity, neutral & inverse of addition, commutativity of addition, associativity, neutral & inverse of multiplication, commutativity of multiplication, and distributivity of multiplication over addition.\n\nThe set \\(\\mathbb{R}\\) with the usual \\(+\\) and \\(\\cdot\\) satisfies all nine, so \\((\\mathbb{R},+,\\cdot)\\) is the FIELD of real numbers.",
        explanation: "The field structure is what lets us solve equations and do algebra reliably on ℝ."
      },
      {
        id: "buks3q",
        question: "Define exponentiation and the n-th root on \\(\\mathbb{R}\\).",
        answer: "EXPONENTIATION is repeated multiplication of the same number:\n\\[x^n=\\underbrace{x\\cdot x\\cdots x}_{n\\text{ times}}\\]\n(just as multiplication \\(nx=x+x+\\dots+x\\) is repeated addition).\n\nThe SECOND ROOT: if \\(a=b^2\\) then \\(b=\\sqrt a\\). E.g. \\(x^2=4\\) has two solutions \\(x_1=2,\\ x_2=-2\\).",
        explanation: "x²=2 has solutions ±√2 — the existence of such non-rational roots forces the introduction of irrational numbers."
      },
      {
        id: "9otw8r",
        question: "What is the reciprocal (multiplicative inverse) of a number \\(a\\)?",
        answer: "For every \\(a\\in\\mathbb{Q}\\) (or \\(\\mathbb{R}\\)) with \\(a\\neq 0\\) there is a unique INVERSE \\(\\frac1a=a^{-1}\\) such that\n\\[a\\cdot a^{-1}=a^{-1}\\cdot a=1.\\]\nDividing by \\(b\\neq 0\\) means multiplying by its reciprocal: \\(a:b=a\\cdot\\frac1b\\).",
        explanation: "0 has no reciprocal — that is why division by zero is undefined."
      }
    ],

    quiz: [
      {
        id: "2m88f7",
        question: "Which chain of subsets is correct?",
        options: ["\\(\\mathbb{R}\\subset\\mathbb{Q}\\subset\\mathbb{Z}\\subset\\mathbb{N}\\)", "\\(\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\)", "\\(\\mathbb{Z}\\subset\\mathbb{N}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\)", "\\(\\mathbb{Q}\\subset\\mathbb{I}\\subset\\mathbb{R}\\)"],
        correct: 1
      },
      {
        id: "2hnciv",
        question: "Which number is irrational?",
        options: ["\\(\\frac{15}{7}\\)", "\\(0.75\\)", "\\(\\sqrt2\\)", "\\(-3\\)"],
        correct: 2
      },
      {
        id: "z21ol3",
        question: "Why is the set of integers \\(\\mathbb{Z}\\) introduced?",
        options: ["To make division always possible", "To make subtraction always possible (additive inverse)", "To introduce irrational numbers", "To define exponentiation"],
        correct: 1
      },
      {
        id: "smup04",
        question: "Which property does \\(\\mathbb{Z}\\) LACK (but \\(\\mathbb{Q}\\) has)?",
        options: ["Inverse for addition", "Neutral element for addition", "Inverse for multiplication", "Distributivity"],
        correct: 2
      },
      {
        id: "v4pkl1",
        question: "\\(\\mathbb{R}=\\) ?",
        options: ["\\(\\mathbb{Q}\\cap\\mathbb{I}\\)", "\\(\\mathbb{Q}\\cup\\mathbb{I}\\)", "\\(\\mathbb{Z}\\cup\\mathbb{N}\\)", "\\(\\mathbb{Q}\\setminus\\mathbb{I}\\)"],
        correct: 1
      },
      {
        id: "3d6oiy",
        question: "A finite or eventually-periodic decimal expansion always represents a number that is:",
        options: ["Irrational", "Rational", "Natural", "Negative"],
        correct: 1
      },
      {
        id: "t2z7iq",
        question: "The multiplicative inverse (reciprocal) of \\(a\\neq 0\\) satisfies:",
        options: ["\\(a+(-a)=0\\)", "\\(a\\cdot a^{-1}=1\\)", "\\(a\\cdot 0=0\\)", "\\(a^{-1}=-a\\)"],
        correct: 1
      },
      {
        id: "qe54sh",
        question: "How many properties must hold for a set with two operations to be a FIELD?",
        options: ["4", "6", "9", "12"],
        correct: 2
      },
      {
        id: "g3afhm",
        question: "The equation \\(x^2=2\\) shows the need for which set of numbers?",
        options: ["Integers \\(\\mathbb{Z}\\)", "Rational numbers \\(\\mathbb{Q}\\)", "Irrational numbers \\(\\mathbb{I}\\)", "Natural numbers \\(\\mathbb{N}\\)"],
        correct: 2
      }
    ],

    fillBlanks: [
      { id: "o3zone", sentence: "The set of counting numbers {1, 2, 3, …} is the set of _______ numbers.", answer: "natural", hint: "Symbol ℕ" },
      { id: "calwde", sentence: "A number that can be written as m/n with integers m, n (n ≠ 0) is called a _______ number.", answer: "rational", hint: "Symbol ℚ" },
      { id: "kxysz7", sentence: "An infinite, non-periodic decimal represents an _______ number.", answer: "irrational", hint: "Symbol 𝕀; e.g. √2, π" },
      { id: "ntcebt", sentence: "The set of real numbers is the union ℝ = ℚ ∪ _______.", answer: "I", hint: "Rationals together with irrationals" },
      { id: "50r918", sentence: "The neutral element for addition is the number _______.", answer: "0", hint: "a + 0 = a" },
      { id: "t6dwom", sentence: "The neutral element for multiplication is the number _______.", answer: "1", hint: "a · 1 = a" },
      { id: "6lc380", sentence: "Dividing by b ≠ 0 means multiplying by its _______.", answer: "reciprocal", hint: "1/b = b⁻¹; also called the multiplicative inverse" }
    ],

    learn: {
      id: "lc233e",
      content:
        '<h3>The field of real numbers ℝ</h3>' +
        '<p>All of the mathematics in this course lives on the <strong>real line</strong>. Before we can solve equations or differentiate, we have to be clear about <em>which</em> numbers we may use and <em>what rules</em> they obey. The real numbers are built up <strong>step by step</strong>: we begin with the numbers we count with and, every time some operation has no answer, we <span class="highlight">extend</span> the set just enough to give it one. Each extension supplies exactly one missing <em>inverse</em> — that single idea organises the whole picture.</p>' +

        '<h4>The five number sets</h4>' +
        '<ul>' +
        '<li><strong>Natural numbers</strong> \\(\\mathbb{N}=\\{1,2,3,\\dots\\}\\) — the counting numbers.</li>' +
        '<li><strong>Integers</strong> \\(\\mathbb{Z}=\\{\\dots,-2,-1,0,1,2,\\dots\\}\\) — we add \\(0\\) and the negatives so that <em>subtraction</em> always has an answer.</li>' +
        '<li><strong>Rational numbers</strong> \\(\\mathbb{Q}=\\left\\{\\frac{m}{n}: m,n\\in\\mathbb{Z},\\ n\\neq 0\\right\\}\\) — fractions, so that <em>division</em> always has an answer.</li>' +
        '<li><strong>Irrational numbers</strong> \\(\\mathbb{I}\\) — infinite, non-repeating decimals such as \\(\\sqrt2,\\ \\sqrt{13},\\ \\pi\\).</li>' +
        '<li><strong>Real numbers</strong> \\(\\mathbb{R}=\\mathbb{Q}\\cup\\mathbb{I}\\) — every point on the number line.</li>' +
        '</ul>' +
        '<div class="formula-box">\\[\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R},\\qquad \\mathbb{R}=\\mathbb{Q}\\cup\\mathbb{I}.\\]</div>' +

        '<div class="tip-box">' +
        '<h4>Why each extension is forced</h4>' +
        '<p>In \\(\\mathbb{N}\\) the calculation \\(3-5\\) has no answer → introduce \\(\\mathbb{Z}\\) (the additive inverse \\(-a\\)). In \\(\\mathbb{Z}\\) the calculation \\(2:4\\) is not a whole number → introduce \\(\\mathbb{Q}\\) (the multiplicative inverse \\(\\tfrac1a\\)). And \\(x^2=2\\) has no fractional answer → introduce \\(\\mathbb{I}\\). Every new set is the answer to a question the previous one could not solve — that is the single thread running through this unit.</p>' +
        '</div>' +

        '<h4>Rational vs. irrational — the decimal test</h4>' +
        '<p>How do you tell a rational number from an irrational one? Read its decimal expansion. A number is <strong>rational</strong> exactly when that expansion is <em>finite</em> or <em>eventually periodic</em>:</p>' +
        '<div class="formula-box">\\[\\tfrac34=0.75\\ (\\text{finite}),\\qquad \\tfrac{15}{7}=2.\\dot14285\\dot7\\ (\\text{a repeating block}).\\]</div>' +
        '<p>A number is <strong>irrational</strong> when the expansion runs on forever <em>without ever</em> repeating, e.g. \\(\\sqrt2=1.41421356\\dots\\). The two families never overlap (\\(\\mathbb{Q}\\cap\\mathbb{I}=\\varnothing\\)); together they leave no gaps on the line — that is the content of \\(\\mathbb{R}=\\mathbb{Q}\\cup\\mathbb{I}\\). A handy consequence: if a calculator shows a decimal that settles into a repeating pattern, the number is rational; \\(\\sqrt{a}\\) is irrational unless \\(a\\) is a perfect square.</p>' +

        '<h4>The properties of \\(+\\) and \\(\\cdot\\)</h4>' +
        '<p>For all \\(a,b,c\\in\\mathbb{R}\\), addition and multiplication satisfy:</p>' +
        '<ul>' +
        '<li><strong>Closedness</strong> — the result stays in the set;</li>' +
        '<li><strong>Commutativity</strong> \\(a+b=b+a\\), \\(ab=ba\\);</li>' +
        '<li><strong>Associativity</strong> \\((a+b)+c=a+(b+c)\\);</li>' +
        '<li><strong>Neutral element</strong> \\(a+0=a\\), \\(a\\cdot 1=a\\);</li>' +
        '<li><strong>Inverse element</strong> \\(a+(-a)=0\\), \\(a\\cdot a^{-1}=1\\ (a\\neq 0)\\);</li>' +
        '<li><strong>Distributivity</strong> \\((a+b)c=ac+bc\\).</li>' +
        '</ul>' +
        '<p>The smaller sets fail some of these, and the failure is exactly the inverse that is missing: \\(\\mathbb{N}\\) has no additive neutral or inverse (subtracting can throw you out of \\(\\mathbb{N}\\)); \\(\\mathbb{Z}\\) has no multiplicative inverse (dividing can throw you out of \\(\\mathbb{Z}\\), e.g. \\(2:4=\\tfrac12\\notin\\mathbb{Z}\\)). \\(\\mathbb{Q}\\) and \\(\\mathbb{R}\\) have <em>all</em> of them, which is why we can do ordinary algebra in them without ever leaving the set.</p>' +

        '<h4>ℝ is a field</h4>' +
        '<p>A set with two operations obeying the <strong>nine</strong> properties above is called a <span class="highlight">field</span>. Because \\(\\mathbb{R}\\) obeys every one, \\((\\mathbb{R},+,\\cdot)\\) is the <strong>field of real numbers</strong>. This is not abstract decoration: the field axioms are precisely the rules that let us add, cancel, factor and rearrange equations without ever producing a false step — the business of the next unit.</p>' +

        '<div class="tip-box">' +
        '<h4>Common pitfalls</h4>' +
        '<ul>' +
        '<li><strong>\\(0\\) has no reciprocal</strong> — that is why <em>division by zero is undefined</em>. Every other real number does have one.</li>' +
        '<li>\\(\\mathbb{Q}\\) and \\(\\mathbb{I}\\) are <em>disjoint</em>: an irrational number is never a fraction, no matter how you write it.</li>' +
        '<li>\\(\\sqrt2\\) is irrational, but \\(\\sqrt4=2\\) is a natural number — taking a root does not automatically give an irrational.</li>' +
        '</ul>' +
        '</div>'
    }
  },

  // ========================================================================
  // CATEGORY 2: BASIC EQUATIONS ON ℝ
  // ========================================================================
  basicEquations: {
    id: "e4cfil",
    name: "Basic Equations on ℝ",
    icon: "fa-equals",
    color: "#8b5cf6",
    shorts: [
        {
            "id": "be-linear",
            "title": "Solving a linear equation in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Linear equations",
                    "subtitle": "One unknown, one solution",
                    "narration": "A linear equation has the form a x plus b equals zero. Being first degree, it always has exactly one solution."
                },
                {
                    "t": "formula",
                    "latex": "ax+b=0\\ \\Rightarrow\\ x=-\\frac{b}{a}",
                    "label": "Linear equation, a not zero",
                    "example": "3x - 12 = 0 gives x = 12 / 3 = 4",
                    "narration": "Move b across and divide by a. So x equals minus b over a."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Method for 3x minus 12 equals 0",
                    "items": [
                        "Move the free term: 3x = 12",
                        "Divide by the coefficient: x = 4",
                        "Check: 3 times 4 minus 12 equals 0"
                    ],
                    "narration": "Move twelve to the other side, giving three x equals twelve. Divide by three, so x equals four. Check: three times four minus twelve is zero."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Splitting a bill",
                    "tekst": "A group splits a bill so that 5 times each share, minus 20, is zero. The share is 4.",
                    "likovi": [
                        {
                            "lik": "konobar",
                            "poza": "drzi",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "racun",
                            "natpis": "5x - 20 = 0"
                        }
                    ],
                    "narration": "Say a bill gives five x minus twenty equals zero. Twenty divided by five gives a share of four."
                },
                {
                    "t": "pitanje",
                    "question": "Solve 5x minus 20 equals 0.",
                    "options": [
                        "x equals 4",
                        "x equals minus 4",
                        "x equals 15"
                    ],
                    "correct": 0,
                    "explain": "Move 20 across: 5x equals 20. Divide by 5 to get x equals 4. Check: 5 times 4 is 20.",
                    "narration": "Solve five x minus twenty equals zero."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Form ax plus b equals 0 with a not zero",
                        "Solution is x equals minus b over a",
                        "If a is zero the equation is not linear"
                    ],
                    "narration": "Remember: a must not be zero, the solution is minus b over a, and if a is zero the equation is no longer linear."
                }
            ]
        },
        {
            "id": "be-quadratic-formula",
            "title": "The quadratic formula and discriminant",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Quadratic equations",
                    "subtitle": "Use the discriminant before you finish",
                    "narration": "A quadratic equation has two solutions, and the discriminant tells you their nature before you calculate them."
                },
                {
                    "t": "formula",
                    "latex": "x_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
                    "label": "Quadratic formula, a not zero",
                    "example": "x^2 - 5x + 6 = 0 has D = 25 - 24 = 1",
                    "narration": "Minus b plus or minus the square root of b squared minus four a c, all over two a."
                },
                {
                    "t": "nabrajanje",
                    "heading": "The discriminant D = b squared minus 4ac",
                    "items": [
                        "D greater than 0: two distinct real solutions",
                        "D equal to 0: one repeated real solution",
                        "D less than 0: no real solution"
                    ],
                    "narration": "If D is positive there are two real solutions. If D is zero there is one repeated solution. If D is negative there is no real solution."
                },
                {
                    "t": "formula",
                    "latex": "x_{1,2}=\\frac{5\\pm1}{2}\\ \\Rightarrow\\ x_1=3,\\ x_2=2",
                    "label": "Worked example: x^2 - 5x + 6 = 0",
                    "example": "D = 25 - 24 = 1, so two real roots",
                    "narration": "Here D is one, so x equals five plus or minus one over two. That gives three and two."
                },
                {
                    "t": "pitanje",
                    "question": "What is D for x squared plus 8x plus 25 equals 0?",
                    "options": [
                        "Minus 36",
                        "36",
                        "164"
                    ],
                    "correct": 0,
                    "explain": "D equals 64 minus 100, which is minus 36. Negative D means no real solution.",
                    "narration": "What is the discriminant for x squared plus eight x plus twenty five?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Compute D equals b squared minus 4ac first",
                        "Its sign gives two, one or no real roots",
                        "Quadratic formula gives both roots at once"
                    ],
                    "narration": "Compute the discriminant first. Its sign tells you two, one or no real roots, and the formula then gives both roots at once."
                }
            ]
        },
        {
            "id": "be-incomplete-biquadratic",
            "title": "Quick quadratics and the biquadratic trick",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Shortcuts for quadratics",
                    "subtitle": "Missing terms and the substitution t = x squared",
                    "narration": "When a coefficient is missing you can skip the formula. And some quartics reduce to a quadratic."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "No linear term",
                        "title": "a x squared plus c equals 0",
                        "text": "x squared minus 9 equals 0 gives x equal to plus or minus 3."
                    },
                    "right": {
                        "label": "No constant",
                        "title": "a x squared plus b x equals 0",
                        "text": "x squared minus 4x equals 0 factors as x times x minus 4, so x is 0 or 4."
                    },
                    "narration": "Without a linear term, take a square root. Without a constant, factor out x, and x equals zero is always one root."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Biquadratic: a x to the 4 plus b x squared plus c",
                    "items": [
                        "Substitute t = x squared",
                        "Solve a t squared + b t + c = 0",
                        "Undo it: solve x squared = t1 and x squared = t2"
                    ],
                    "narration": "Substitute t for x squared, solve the quadratic in t, then undo the substitution. This gives up to four solutions."
                },
                {
                    "t": "formula",
                    "latex": "36t^2-25t+4=0\\ \\Rightarrow\\ t=\\tfrac49,\\ \\tfrac14",
                    "label": "Example: 36x^4 - 25x^2 + 4 = 0",
                    "example": "Then x = plus or minus 2/3, plus or minus 1/2",
                    "narration": "Here D is six hundred twenty five minus five hundred seventy six, which is forty nine. So t is four ninths or one quarter, and x is plus or minus two thirds, or plus or minus one half."
                },
                {
                    "t": "pitanje",
                    "question": "Solve x squared minus 7x equals 0.",
                    "options": [
                        "x equals 0 or 7",
                        "x equals 7 only",
                        "x equals plus or minus 7"
                    ],
                    "correct": 0,
                    "explain": "Factor: x times x minus 7 equals 0. So x is 0 or 7. The root 0 always appears when there is no constant.",
                    "narration": "Solve x squared minus seven x equals zero."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Missing b: take a root; missing c: factor out x",
                        "Without a constant, x equals 0 is always a root",
                        "Biquadratic: substitute t equals x squared"
                    ],
                    "narration": "No linear term, take a root. No constant, factor out x. And for a biquadratic, substitute t equals x squared."
                }
            ]
        },
        {
            "id": "be-irrational-check",
            "title": "Irrational equations: always check",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Equations with a root",
                    "subtitle": "Squaring can create false solutions",
                    "narration": "When the unknown is under a root, you isolate the root and square. But squaring can introduce false roots."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Method",
                    "items": [
                        "Isolate the root on one side",
                        "Square both sides, then solve",
                        "Substitute every answer into the original equation",
                        "Keep only the roots that check"
                    ],
                    "narration": "Isolate the root, square both sides and solve. Then put every answer back in the original equation, and keep only those that check."
                },
                {
                    "t": "formula",
                    "latex": "\\sqrt{x+2}=x\\ \\Rightarrow\\ x+2=x^2\\ \\Rightarrow\\ x^2-x-2=0",
                    "label": "Example: root of x + 2 equals x",
                    "example": "Candidates: x = 2 and x = -1",
                    "narration": "Squaring gives x plus two equals x squared. That is x squared minus x minus two equals zero, with candidates two and minus one."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Check both candidates",
                    "items": [
                        "x = 2: root of 4 is 2, true",
                        "x = -1: root of 1 is 1, not minus 1",
                        "So x = -1 is a false root",
                        "The only solution is x = 2"
                    ],
                    "narration": "For x equals two, root four equals two, true. For x equals minus one, root one is one, not minus one. So minus one is a false root."
                },
                {
                    "t": "pitanje",
                    "question": "Why must we check answers after squaring?",
                    "options": [
                        "Squaring is a one-way step",
                        "Squaring makes numbers larger",
                        "Roots are always negative"
                    ],
                    "correct": 0,
                    "explain": "Squaring cannot be undone: it can introduce false roots. Substituting back into the original equation removes them.",
                    "narration": "Why must we check answers after squaring both sides?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Isolate the root, then square",
                        "Squaring is one-way and can add false roots",
                        "Always check against the original equation"
                    ],
                    "narration": "Isolate, square, solve, and always check against the original equation, because squaring can add false roots."
                }
            ]
        },
        {
            "id": "be-modeling",
            "title": "From word problem to equation",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Modeling",
                    "subtitle": "Turn a word problem into an equation",
                    "narration": "Many professional problems reduce to an equation of degree one or two. Work in fixed steps."
                },
                {
                    "t": "nabrajanje",
                    "heading": "The modeling steps",
                    "items": [
                        "Read carefully, name known and unknown",
                        "Write the relation between them",
                        "Solve the model",
                        "Interpret and check the answer"
                    ],
                    "narration": "Read carefully, name what is known and unknown, write the relation, solve it, and finally interpret and check the answer in the problem."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "A discounted room",
                    "tekst": "A room sold at a 65 per cent discount costs 192.5. The guest pays 35 per cent of the original price p.",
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
                            "natpis": "0.35 p = 192.5"
                        }
                    ],
                    "narration": "A room sold with a sixty five per cent discount costs one hundred ninety two point five. So the guest pays thirty five per cent of the original price."
                },
                {
                    "t": "formula",
                    "latex": "0.35\\,p=192.5\\ \\Rightarrow\\ p=\\frac{192.5}{0.35}=550",
                    "label": "Solve the model",
                    "example": "Check: 0.35 times 550 equals 192.5",
                    "narration": "Divide one hundred ninety two point five by zero point three five. The original price is five hundred fifty."
                },
                {
                    "t": "pitanje",
                    "question": "A model gives a root of minus 3 people. What do you do?",
                    "options": [
                        "Reject it, a count cannot be negative",
                        "Keep it as the answer",
                        "Round it to 3"
                    ],
                    "correct": 0,
                    "explain": "Interpretation is part of the method. A negative length or a fractional number of people signals that the root must be rejected.",
                    "narration": "A model gives a root of minus three people. What do you do?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Name unknowns, write the relation, solve",
                        "Always interpret and check the answer",
                        "Reject roots that make no sense in the problem"
                    ],
                    "narration": "Name the unknowns, write the relation and solve. Then interpret and check, and reject any root that makes no sense in the problem."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "kjfkum",
        question: "What determines how many solutions an algebraic (polynomial) equation has?",
        answer: "The DEGREE of the equation — the highest power of the unknown — determines the number of solutions.\n\nE.g. \\(5x^3-3x^2+x^4=x+5\\) is of degree 4 → it has four solutions.\n\nSolutions may be repeated, but they are still counted as separate solutions.",
        explanation: "An equation in one unknown need not have only one solution. We focus on equations of degree 1 (linear) and 2 (quadratic), plus equations that reduce to them."
      },
      {
        id: "cv53ln",
        question: "What is a linear equation and how do you solve it?",
        answer: "A linear equation has the form\n\\[ax+b=0,\\quad a\\neq 0,\\ a,b\\in\\mathbb{R}.\\]\nTo solve means to find the number that, put in place of the unknown, gives a true equality. The solution is\n\\[x=-\\frac{b}{a}.\\]",
        explanation: "It is a 1st-degree equation, so it has exactly one solution."
      },
      {
        id: "51ibgs",
        question: "Give the quadratic equation and the general solution formula.",
        answer: "A complete quadratic equation:\n\\[ax^2+bx+c=0,\\quad a\\neq 0.\\]\n\\(a\\) = leading (quadratic) coefficient, \\(b\\) = linear coefficient, \\(c\\) = free (constant) coefficient. The two solutions:\n\\[x_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}.\\]",
        explanation: "A 2nd-degree equation has two solutions x₁, x₂ (possibly equal, possibly non-real)."
      },
      {
        id: "5umwkq",
        question: "What are the two INCOMPLETE forms of the quadratic equation and their solutions?",
        answer: "1. \\(ax^2+c=0\\) (no linear term): \\(x_{1,2}=\\pm\\sqrt{-\\frac{c}{a}}\\)\n\n2. \\(ax^2+bx=0\\) (no constant term): factor \\(x(ax+b)=0\\) →\n\\(x_1=0,\\quad x_2=-\\frac{b}{a}\\)",
        explanation: "Form 2 always has x = 0 as one solution. These are quicker to solve than using the full formula."
      },
      {
        id: "rzdlgj",
        question: "What does the DISCRIMINANT \\(D=b^2-4ac\\) tell you?",
        answer: "It is the expression under the root in the quadratic formula, and it decides the NATURE of the solutions:\n• \\(D>0\\) → two distinct real solutions\n• \\(D=0\\) → one (repeated) real solution\n• \\(D<0\\) → no real solution (the solutions are complex)",
        explanation: "E.g. x² + 8x + 25 = 0 has D = 64 − 100 = −36 < 0 → no real solution."
      },
      {
        id: "tcd5iz",
        question: "How do you solve a BIQUADRATIC equation \\(ax^4+bx^2+c=0\\)?",
        answer: "Introduce the substitution \\(t=x^2\\). The equation becomes a quadratic in \\(t\\):\n\\[at^2+bt+c=0,\\quad t_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}.\\]\nThen undo the substitution: solve \\(t_1=x^2\\) and \\(t_2=x^2\\). Each gives up to two values of \\(x\\) → up to four solutions \\(x_1,x_2,x_3,x_4\\).",
        explanation: "Example: 36x⁴ − 25x² + 4 = 0 → x = ±2/3, ±1/2."
      },
      {
        id: "zq7qw0",
        question: "How do you solve an IRRATIONAL equation (unknown under a root), and what must you always do?",
        answer: "Isolate the root and SQUARE both sides to remove it, then solve the resulting (often quadratic) equation.\n\n⚠ You MUST substitute each obtained solution back into the ORIGINAL equation and check it — squaring can introduce false (extraneous) solutions that do not satisfy the original.",
        explanation: "Example: √(2x+1) = x − 1. Squaring is a non-reversible step, so checking is mandatory."
      },
      {
        id: "nk17x5",
        question: "How do you solve a system of one quadratic and one linear equation?",
        answer: "By SUBSTITUTION:\n1. From the LINEAR equation, express one unknown.\n2. Substitute that expression into the QUADRATIC equation and solve for the second unknown.\n3. Put each value back into the expression for the first unknown to get its matching value.",
        explanation: "Each solution is an ordered pair (x, y). A quadratic-linear system typically yields two pairs."
      },
      {
        id: "gd2xrl",
        question: "What are the steps of the second-stage problem-solving process (word problems / modeling)?",
        answer: "1. Read the problem carefully several times.\n2. Identify what is known and what must be found.\n3. Name the known and unknown variables.\n4. If helpful, draw a picture/table.\n5. Establish mathematical relations between known and unknown quantities.\n6. Write the equation(s)/system.\n7. Solve the mathematical model.\n8. Interpret the solution.\n9. Check its accuracy and meaningfulness.",
        explanation: "\"Second-degree problems\" are everyday/professional problems that reduce to quadratic equations or to linear–quadratic systems."
      }
    ],

    quiz: [
      {
        id: "vs9vyz",
        question: "The solution of the linear equation \\(ax+b=0\\) (\\(a\\neq 0\\)) is:",
        options: ["\\(x=\\frac{b}{a}\\)", "\\(x=-\\frac{b}{a}\\)", "\\(x=\\frac{a}{b}\\)", "\\(x=ab\\)"],
        correct: 1
      },
      {
        id: "26sp6i",
        question: "The solutions of \\(ax^2+bx+c=0\\) are given by:",
        options: ["\\(x=-\\frac{b}{a}\\)", "\\(x_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)", "\\(x_{1,2}=\\frac{b\\pm\\sqrt{b^2+4ac}}{2a}\\)", "\\(x=\\frac{c}{a}\\)"],
        correct: 1
      },
      {
        id: "x4708g",
        question: "The degree of \\(x^4+5x^3-3x^2=x+5\\) — and hence the number of its solutions — is:",
        options: ["2", "3", "4", "5"],
        correct: 2
      },
      {
        id: "p545rn",
        question: "If the discriminant \\(D=b^2-4ac<0\\), the quadratic equation has:",
        options: ["Two distinct real solutions", "One repeated real solution", "No real solution", "Infinitely many solutions"],
        correct: 2
      },
      {
        id: "rckl45",
        question: "The incomplete quadratic \\(ax^2+bx=0\\) always has which solution?",
        options: ["\\(x=1\\)", "\\(x=0\\)", "\\(x=-1\\)", "\\(x=\\frac{c}{a}\\)"],
        correct: 1
      },
      {
        id: "y6gkm7",
        question: "To solve a biquadratic \\(ax^4+bx^2+c=0\\), the right substitution is:",
        options: ["\\(t=x\\)", "\\(t=x^2\\)", "\\(t=\\sqrt{x}\\)", "\\(t=\\frac1x\\)"],
        correct: 1
      },
      {
        id: "dyjx4j",
        question: "After squaring both sides of an irrational equation, you MUST:",
        options: ["Square again", "Check each solution in the original equation", "Differentiate", "Divide by the unknown"],
        correct: 1
      },
      {
        id: "bkmfhz",
        question: "A system of a quadratic and a linear equation is best solved by:",
        options: ["Squaring", "The substitution method", "Adding the equations", "Drawing a parabola"],
        correct: 1
      }
    ],

    fillBlanks: [
      { id: "3zk738", sentence: "An equation of the form ax + b = 0 (a ≠ 0) is called a _______ equation.", answer: "linear", hint: "1st degree" },
      { id: "wgvsn8", sentence: "An equation of the form ax² + bx + c = 0 (a ≠ 0) is called a _______ equation.", answer: "quadratic", hint: "2nd degree" },
      { id: "w6rvz2", sentence: "The _______ of a polynomial equation determines the number of its solutions.", answer: "degree", hint: "Highest power of the unknown" },
      { id: "i5vo05", sentence: "The expression b² − 4ac under the root is called the _______.", answer: "discriminant", hint: "Its sign decides the nature of the solutions" },
      { id: "sndljz", sentence: "A biquadratic equation is solved with the substitution t = _______.", answer: "x^2", hint: "Turns ax⁴+bx²+c into a quadratic in t" },
      { id: "ilkife", sentence: "After squaring an irrational equation you must _______ each solution in the original.", answer: "check", hint: "Squaring can introduce false solutions" }
    ],

    learn: {
      id: "ouv44n",
      content:
        '<h3>Basic equations on ℝ</h3>' +
        '<p>An <strong>equation</strong> in one unknown is a statement that two expressions are equal — true only for certain value(s) of the unknown. To <em>solve</em> it is to find every number that, put in place of the unknown, makes the equality literally true. The first thing to read off is the <span class="highlight">degree</span>, the highest power of the unknown: a polynomial equation of degree \\(n\\) has exactly \\(n\\) solutions (counting repeats and complex ones). So \\(x^4+5x^3-3x^2=x+5\\) is degree 4 and has four solutions. In this unit we master the two everyday cases — degree 1 and degree 2 — and the tricks that reduce other equations to them.</p>' +

        '<h4>1. Linear equations</h4>' +
        '<p>Form \\(ax+b=0,\\ a\\neq 0\\). Being first degree, it has exactly <strong>one</strong> solution, found by moving \\(b\\) across and dividing by \\(a\\):</p>' +
        '<div class="formula-box">\\[x=-\\frac{b}{a}.\\]</div>' +
        '<p><strong>Worked example.</strong> \\(3x-12=0\\Rightarrow x=\\tfrac{12}{3}=4\\). The condition \\(a\\neq0\\) matters: if \\(a=0\\) the equation is no longer linear (it is either always true or impossible).</p>' +

        '<h4>2. Quadratic equations</h4>' +
        '<p>Complete form \\(ax^2+bx+c=0,\\ a\\neq 0\\), with leading coefficient \\(a\\), linear coefficient \\(b\\) and free term \\(c\\). The two solutions come from the quadratic formula:</p>' +
        '<div class="formula-box">\\[x_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}.\\]</div>' +
        '<p>The expression under the root, the <strong>discriminant</strong> \\(D=b^2-4ac\\), decides the <em>nature</em> of the solutions <strong>before</strong> you finish the calculation: \\(D>0\\) gives two distinct real solutions, \\(D=0\\) one repeated real solution, and \\(D<0\\) no real solution at all (the roots are complex). <strong>Worked example.</strong> \\(x^2-5x+6=0\\) has \\(D=25-24=1>0\\), so \\(x_{1,2}=\\frac{5\\pm1}{2}\\), giving \\(x_1=3,\\ x_2=2\\). By contrast \\(x^2+8x+25=0\\) has \\(D=64-100=-36<0\\) — no real solution.</p>' +
        '<p>When a coefficient is missing, the two <strong>incomplete</strong> forms are far quicker than the formula:</p>' +
        '<ul>' +
        '<li>\\(ax^2+c=0\\) (no linear term) \\(\\Rightarrow x_{1,2}=\\pm\\sqrt{-\\tfrac{c}{a}}\\);</li>' +
        '<li>\\(ax^2+bx=0\\) (no constant) \\(\\Rightarrow x(ax+b)=0\\Rightarrow x_1=0,\\ x_2=-\\tfrac{b}{a}\\) — note \\(x=0\\) is <em>always</em> one root here.</li>' +
        '</ul>' +

        '<h4>3. Equations that reduce to a quadratic</h4>' +
        '<p>Many harder-looking equations become quadratics after one clever move:</p>' +
        '<ul>' +
        '<li><strong>Biquadratic</strong> \\(ax^4+bx^2+c=0\\): substitute \\(t=x^2\\), solve \\(at^2+bt+c=0\\) for \\(t\\), then undo the substitution by solving \\(x^2=t_1\\) and \\(x^2=t_2\\) — up to four solutions. E.g. \\(36x^4-25x^2+4=0\\Rightarrow x=\\pm\\tfrac23,\\ \\pm\\tfrac12\\).</li>' +
        '<li><strong>Irrational</strong> (unknown under a root): isolate the root and square both sides to remove it, then solve. Squaring is a one-way step, so it can introduce <em>false</em> roots — <strong>always substitute every answer back into the original equation</strong> and keep only those that check.</li>' +
        '<li><strong>Linear–quadratic systems</strong>: from the linear equation express one unknown, substitute into the quadratic, solve, then back-substitute. Each solution is an ordered pair \\((x,y)\\), and there are usually two.</li>' +
        '</ul>' +

        '<div class="tip-box">' +
        '<h4>Modeling — turning a word problem into an equation</h4>' +
        '<p>Many real and professional problems ("second-degree problems") reduce to a quadratic. Work in fixed steps: read carefully → name the known and unknown quantities → write the relation between them → solve the model → <strong>interpret and check</strong> the answer against the problem. A 65% discount leaving 192.5 monetary units, two ages whose product is 28, water flowing through pipes of different diameter — each becomes an equation of degree 1 or 2. The final check is part of the method, not an afterthought: a negative length or a fractional number of people is a signal you must reject that root.</p>' +
        '</div>'
    }
  },

  // ========================================================================
  // CATEGORY 3: FUNCTIONS
  // ========================================================================
  functions: {
    id: "dds84m",
    name: "Functions",
    icon: "fa-chart-line",
    color: "#8b5cf6",
    shorts: [
        {
            "id": "fn-definition-domain",
            "title": "Functions and natural domain",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "What is a function?",
                    "subtitle": "One input, exactly one output",
                    "narration": "A function is a rule that turns each input into one output. The key word is unique."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three sets and a graph",
                    "items": [
                        "Domain: the allowed inputs",
                        "Codomain: where outputs may live",
                        "Image: the outputs actually reached",
                        "Graph: all pairs x, f of x in the plane"
                    ],
                    "narration": "The domain holds the allowed inputs, the codomain is where outputs may live, and the image is what is actually reached. The graph plots every pair."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Natural domain: three restrictions",
                    "items": [
                        "Denominator must be non-zero",
                        "Even root needs a non-negative argument",
                        "Logarithm needs a strictly positive argument"
                    ],
                    "narration": "With no domain given, take the largest set where the formula makes sense. Denominators cannot be zero, even roots need non-negative arguments, and logarithms need positive ones."
                },
                {
                    "t": "formula",
                    "latex": "f(x)=\\frac{1}{\\sqrt{x-2}}\\ \\Rightarrow\\ x-2\\gt 0",
                    "label": "Worked example",
                    "example": "D_f = (2, infinity): root needs at least 0, denominator needs not 0",
                    "narration": "The root needs x minus two at least zero, and the denominator needs it not zero. So x must be greater than two."
                },
                {
                    "t": "pitanje",
                    "question": "What is the natural domain of the square root of x minus 3?",
                    "options": [
                        "x at least 3",
                        "x greater than 3",
                        "All real numbers"
                    ],
                    "correct": 0,
                    "explain": "An even root needs a non-negative argument, so x minus 3 must be at least 0. That gives x at least 3, and 3 itself is allowed.",
                    "narration": "What is the natural domain of the square root of x minus three?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Each input has a unique output",
                        "Find the domain first when analysing a function",
                        "Watch denominators, even roots and logarithms"
                    ],
                    "narration": "Each input has a unique output. Always find the domain first, and watch denominators, even roots and logarithms."
                }
            ]
        },
        {
            "id": "fn-linear-slope",
            "title": "Slope of a line in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Linear functions",
                    "subtitle": "Slope is the rate of change",
                    "narration": "The slope of a line tells you how much y moves for each unit of x. This idea is the seed of the derivative."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Low-degree polynomials",
                    "items": [
                        "Degree 0: constant, a horizontal line",
                        "Degree 1: line with slope a and intercept b",
                        "Degree 2: parabola, up if a positive, down if negative"
                    ],
                    "narration": "A constant is a horizontal line. A linear function is a straight line with slope a and intercept b. A quadratic is a parabola that opens up if a is positive."
                },
                {
                    "t": "formula",
                    "latex": "a=\\frac{\\Delta y}{\\Delta x}=\\frac{f(x_2)-f(x_1)}{x_2-x_1}",
                    "label": "Slope as a difference quotient",
                    "example": "Points (1, 80) and (3, 240): a = 160 / 2 = 80",
                    "narration": "Slope equals the change in y divided by the change in x."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Price per night",
                    "tekst": "One night costs 80 and three nights cost 240. The slope is 160 divided by 2, so 80 per night.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "80 PER NIGHT"
                        }
                    ],
                    "narration": "One night costs eighty and three nights cost two hundred forty. The slope is one hundred sixty over two, so eighty per night."
                },
                {
                    "t": "pitanje",
                    "question": "A line passes through 2, 10 and 4, 18. What is its slope?",
                    "options": [
                        "4",
                        "8",
                        "2"
                    ],
                    "correct": 0,
                    "explain": "Slope equals 18 minus 10 over 4 minus 2, which is 8 over 2, so 4.",
                    "narration": "A line passes through the points two, ten and four, eighteen. What is its slope?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Slope equals change in y over change in x",
                        "It is the rate of change per unit of x",
                        "The derivative will generalise this idea"
                    ],
                    "narration": "Slope is change in y over change in x. It is a rate of change, and the derivative will generalise it."
                }
            ]
        },
        {
            "id": "fn-exp-log",
            "title": "Exponential and logarithm rules",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Exponential and logarithm",
                    "subtitle": "Growth, and how to undo it",
                    "narration": "The exponential models growth and compound interest. Its inverse is the natural logarithm."
                },
                {
                    "t": "nabrajanje",
                    "heading": "The exponential e to the x",
                    "items": [
                        "Base e is about 2.72",
                        "Always positive and strictly increasing",
                        "e to a times e to b equals e to a plus b"
                    ],
                    "narration": "The base e is about two point seven two. The exponential is always positive, strictly increasing, and turns multiplication into adding exponents."
                },
                {
                    "t": "formula",
                    "latex": "\\ln(ab)=\\ln a+\\ln b,\\quad \\ln\\tfrac{a}{b}=\\ln a-\\ln b,\\quad \\ln a^n=n\\ln a",
                    "label": "Logarithm rules, defined for x greater than 0",
                    "example": "ln 8 = ln of 2 cubed = 3 ln 2",
                    "narration": "Logarithms turn products into sums, quotients into differences, and powers into multipliers."
                },
                {
                    "t": "formula",
                    "latex": "\\ln 6=\\ln(2\\cdot3)=\\ln2+\\ln3",
                    "label": "Splitting a product",
                    "example": "The argument of ln must be positive",
                    "narration": "For example, the log of six equals the log of two plus the log of three."
                },
                {
                    "t": "pitanje",
                    "question": "Which is equal to ln of a times b, for positive a and b?",
                    "options": [
                        "ln a plus ln b",
                        "ln a times ln b",
                        "ln a minus ln b"
                    ],
                    "correct": 0,
                    "explain": "The logarithm turns a product into a sum, so ln of a b is ln a plus ln b.",
                    "narration": "Which is equal to the natural log of a times b?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "e to the x is positive and increasing",
                        "ln x is defined only for x greater than 0",
                        "Sine and cosine describe seasonal patterns"
                    ],
                    "narration": "The exponential is positive and increasing. The log needs positive input. And sine and cosine capture seasonal patterns, like tourism demand."
                }
            ]
        },
        {
            "id": "fn-economic-functions",
            "title": "Cost, revenue, profit and break-even",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Economic functions",
                    "subtitle": "How a firm is described by functions",
                    "narration": "A firm can be described by polynomials: cost, revenue and profit, all as functions of quantity Q."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Four key functions",
                    "items": [
                        "Total cost T of Q; fixed cost is T of 0",
                        "Revenue P of Q equals price times quantity",
                        "Profit D of Q equals P of Q minus T of Q",
                        "Average cost is T of Q divided by Q"
                    ],
                    "narration": "Total cost has a fixed part at quantity zero. Revenue is price times quantity. Profit is revenue minus cost. Average cost is total cost divided by quantity."
                },
                {
                    "t": "formula",
                    "latex": "D(Q)=P(Q)-T(Q)=0\\ \\Rightarrow\\ \\text{break-even}",
                    "label": "Break-even condition",
                    "example": "T = 50 + 10Q, price 20: D = 10Q - 50 = 0, Q = 5",
                    "narration": "Break-even is where profit is zero, which means revenue equals cost."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Break-even in a cafe",
                    "tekst": "Fixed cost is 50, each coffee costs 10 to make and sells for 20. At 5 coffees revenue and cost are both 100.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "drzi",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kasa",
                            "natpis": "Q = 5"
                        }
                    ],
                    "narration": "Fixed cost is fifty, each coffee costs ten and sells for twenty. At five coffees, revenue and cost are both one hundred."
                },
                {
                    "t": "pitanje",
                    "question": "With T equal to 50 plus 10Q and price 20, what is the break-even Q?",
                    "options": [
                        "5",
                        "2.5",
                        "10"
                    ],
                    "correct": 0,
                    "explain": "Profit is 20Q minus 50 minus 10Q, which is 10Q minus 50. Setting it to zero gives Q equals 5.",
                    "narration": "With cost fifty plus ten Q and price twenty, what is the break-even quantity?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Fixed cost is the free term, T of 0",
                        "Break-even solves revenue equals cost",
                        "Average cost is undefined at Q equals 0"
                    ],
                    "narration": "Fixed cost is the free term. Break-even solves revenue equals cost. And average cost is undefined at zero quantity."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "efnt09",
        question: "What is a polynomial of degree \\(n\\)?",
        answer: "A polynomial of the n-th degree is a mapping \\(x\\mapsto P_n(x)\\):\n\\[P_n(x)=a_nx^n+a_{n-1}x^{n-1}+\\dots+a_2x^2+a_1x+a_0,\\quad a_i\\in\\mathbb{R},\\ a_n\\neq 0.\\]\nThe degree = the highest power. A value \\(x\\) with \\(P_n(x)=0\\) is a ZERO of the polynomial.",
        explanation: "Degree 0 = constant function; degree 1 = linear; degree 2 = quadratic."
      },
      {
        id: "ktxud5",
        question: "Define a function and its domain, codomain and image.",
        answer: "Given non-empty sets \\(A,B\\), a FUNCTION \\(f\\) is a rule that assigns to each \\(x\\in A\\) a UNIQUE \\(y\\in B\\), written \\(y=f(x)\\).\n• DOMAIN \\(D_f\\) = set \\(A\\) of all values \\(x\\) can take.\n• CODOMAIN = set \\(B\\) of possible values.\n• IMAGE \\(\\operatorname{Im}f=\\{f(x)\\mid x\\in D_f\\}\\) = the values actually attained.",
        explanation: "The defining feature: each input maps to exactly ONE output."
      },
      {
        id: "bwi8wr",
        question: "What is the NATURAL DOMAIN of a function? Give the three common restrictions.",
        answer: "The natural domain is the LARGEST set on which the formula is defined (used when no domain is stated). Common restrictions:\n• Denominator ≠ 0: \\(f(x)=\\frac1x\\Rightarrow D_f=\\mathbb{R}\\setminus\\{0\\}\\)\n• Even root: argument \\(\\ge 0\\): \\(\\sqrt{g(x)}\\Rightarrow g(x)\\ge 0\\)\n• Logarithm: argument \\(>0\\): \\(\\ln g(x)\\Rightarrow g(x)>0\\)",
        explanation: "A linear function f(x)=ax+b is defined on all of ℝ; f(x)=1/x is not."
      },
      {
        id: "l1k4nr",
        question: "What is the graph of a function, and what do the constant, identity and linear graphs look like?",
        answer: "The GRAPH is the set of points \\((x,y)\\) with \\(y=f(x)\\):\n\\[G(f)=\\{(x,y)\\in\\mathbb{R}^2\\mid x\\in D_f,\\ y=f(x)\\}.\\]\n• Constant \\(f(x)=c\\): horizontal line.\n• Identity \\(f(x)=x\\): the 45° line through the origin.\n• Linear \\(f(x)=ax+b\\): a straight line.",
        explanation: "Constant is the 0-degree polynomial; identity is a special linear function mapping every x to itself."
      },
      {
        id: "ybyvoe",
        question: "For a linear function \\(f(x)=ax+b\\), what do \\(a\\) and \\(b\\) mean?",
        answer: "• \\(a\\) = SLOPE / rate of change / difference quotient — the tangent of the angle the line makes with the x-axis:\n\\[a=\\frac{\\Delta y}{\\Delta x}=\\frac{f(x_2)-f(x_1)}{x_2-x_1}.\\]\nIf \\(a>0\\) the function increases (steeper as \\(a\\) grows); if \\(a<0\\) it decreases.\n• \\(b\\) = the y-intercept (segment cut on the y-axis).",
        explanation: "The 'difference quotient' a is the key idea that leads to the derivative."
      },
      {
        id: "a1imj8",
        question: "What is the graph of the quadratic function, and of the basic rational function \\(f(x)=\\tfrac1x\\)?",
        answer: "• Quadratic \\(f(x)=ax^2+bx+c\\): a PARABOLA. (Opens up if \\(a>0\\), down if \\(a<0\\).)\n• Rational \\(f(x)=\\frac1x\\): a hyperbola with \\(D_f=\\mathbb{R}\\setminus\\{0\\}\\); the y-axis is a VERTICAL asymptote and the x-axis a HORIZONTAL asymptote.",
        explanation: "An asymptote is a line the graph approaches but never meets."
      },
      {
        id: "lueuuj",
        question: "Describe the exponential function and its base \\(e\\).",
        answer: "Exponential: \\(f(x)=a^x,\\ a>0,\\ a\\neq 1\\). In this course we use the natural base \\(e\\approx 2.71828\\approx 2.72\\):\n\\[f(x)=e^x.\\]\nIt takes only POSITIVE values, has domain \\(\\langle-\\infty,+\\infty\\rangle\\), codomain \\(\\langle 0,+\\infty\\rangle\\), and is strictly increasing. Rules:\n\\[e^a\\cdot e^b=e^{a+b},\\quad e^a\\div e^b=e^{a-b},\\quad (e^a)^b=e^{ab}.\\]",
        explanation: "e is Euler's number, the base of the natural logarithm; central to growth and financial mathematics."
      },
      {
        id: "4bftes",
        question: "Define the logarithm and the natural logarithm, and give the log rules.",
        answer: "The logarithm of \\(b\\) to base \\(a\\) is the exponent \\(x\\) with \\(a^x=b\\):\n\\[\\log_a b=x\\iff a^x=b.\\]\nThe NATURAL logarithm has base \\(e\\): \\(f(x)=\\log_e x=\\ln x\\), defined for \\(x>0\\). Rules:\n\\[\\ln 1=0,\\quad \\ln(ab)=\\ln a+\\ln b,\\quad \\ln\\tfrac{a}{b}=\\ln a-\\ln b,\\quad \\ln a^n=n\\ln a.\\]",
        explanation: "ln is the inverse of eˣ: it maps ⟨0,+∞⟩ onto ⟨−∞,+∞⟩."
      },
      {
        id: "eugf2w",
        question: "How are the trigonometric functions sine and cosine defined on the unit circle?",
        answer: "On the unit circle (\\(r=1\\)) centred at the origin, for the angle \\(\\theta\\):\n\\[\\sin\\theta=\\frac{y}{r}=y,\\qquad \\cos\\theta=\\frac{x}{r}=x.\\]\n(From a right triangle: \\(\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}\\), \\(\\cos\\theta=\\frac{\\text{adjacent}}{\\text{hypotenuse}}\\).)",
        explanation: "Because they are periodic, sine and cosine model seasonal (periodic) phenomena — e.g. tourism seasonality / time series."
      },
      {
        id: "av20en",
        question: "Define the cost, revenue and profit functions used in economics.",
        answer: "• TOTAL COST \\(T(Q)\\) — a polynomial in the quantity \\(Q\\); the FIXED cost is \\(T(0)\\) (the free term).\n• REVENUE (income) \\(P(Q)=pQ\\), where \\(p\\) is the unit price.\n• PROFIT \\(D(Q)=P(Q)-T(Q)\\).\n• BREAK-EVEN (coverage) points: \\(P(Q)=T(Q)\\), i.e. \\(D(Q)=0\\).",
        explanation: "Between the break-even points the profit is positive; outside them the firm loses money. E.g. T(Q)=4Q³−120Q²+6Q+124 has fixed cost 124."
      },
      {
        id: "63s7nr",
        question: "What is the average cost function?",
        answer: "The average cost is the total cost divided by the quantity produced:\n\\[\\overline{T(Q)}=\\frac{T(Q)}{Q}.\\]\nExample: \\(T(Q)=2Q+3\\Rightarrow \\overline{T(Q)}=\\frac{2Q+3}{Q}\\). Total cost makes economic sense for \\(Q\\ge 0\\); average cost for \\(Q>0\\).",
        explanation: "Average cost is a rational function — undefined at Q = 0, where you would divide by zero."
      },
      {
        id: "c7mg31",
        question: "When is a function increasing or decreasing on an interval \\((a,b)\\)?",
        answer: "\\(f\\) is (strictly) INCREASING on \\((a,b)\\) if for all \\(x_1<x_2\\) in the interval \\(f(x_1)<f(x_2)\\).\n\\(f\\) is (strictly) DECREASING if \\(x_1<x_2\\Rightarrow f(x_1)>f(x_2)\\).",
        explanation: "Non-strict versions use ≤ and ≥. This 'value' definition is later linked to the sign of the derivative."
      }
    ],

    quiz: [
      {
        id: "f8oqdm",
        question: "A function assigns to each element of the domain:",
        options: ["At least one value", "Exactly one value of the codomain", "Any number of values", "Only positive values"],
        correct: 1
      },
      {
        id: "us7rax",
        question: "The natural domain of \\(f(x)=\\frac1x\\) is:",
        options: ["\\(\\mathbb{R}\\)", "\\(\\mathbb{R}\\setminus\\{0\\}\\)", "\\(\\langle 0,+\\infty\\rangle\\)", "\\(\\mathbb{R}\\setminus\\{1\\}\\)"],
        correct: 1
      },
      {
        id: "ju8z2d",
        question: "For \\(f(x)=ax+b\\), the coefficient \\(a\\) represents the:",
        options: ["y-intercept", "Slope / rate of change", "Zero of the function", "Curvature"],
        correct: 1
      },
      {
        id: "dey2c4",
        question: "The graph of a quadratic function is a:",
        options: ["Straight line", "Hyperbola", "Parabola", "Circle"],
        correct: 2
      },
      {
        id: "1ms4hi",
        question: "The natural domain of \\(f(x)=\\ln(g(x))\\) requires:",
        options: ["\\(g(x)\\ge 0\\)", "\\(g(x)>0\\)", "\\(g(x)\\neq 0\\)", "\\(g(x)<0\\)"],
        correct: 1
      },
      {
        id: "cm7hor",
        question: "\\(\\log_a b=x\\) is equivalent to:",
        options: ["\\(b^x=a\\)", "\\(a^x=b\\)", "\\(x^a=b\\)", "\\(a\\cdot x=b\\)"],
        correct: 1
      },
      {
        id: "uwrr0l",
        question: "Which rule is correct for the natural logarithm?",
        options: ["\\(\\ln(ab)=\\ln a\\cdot\\ln b\\)", "\\(\\ln(ab)=\\ln a+\\ln b\\)", "\\(\\ln(a+b)=\\ln a+\\ln b\\)", "\\(\\ln a^n=a\\ln n\\)"],
        correct: 1
      },
      {
        id: "2loekj",
        question: "The profit function is defined as:",
        options: ["\\(D(Q)=P(Q)+T(Q)\\)", "\\(D(Q)=P(Q)-T(Q)\\)", "\\(D(Q)=\\frac{T(Q)}{Q}\\)", "\\(D(Q)=pQ\\)"],
        correct: 1
      },
      {
        id: "k16s7w",
        question: "The fixed cost of a total-cost function \\(T(Q)\\) equals:",
        options: ["\\(T(1)\\)", "\\(T(0)\\)", "The leading coefficient", "\\(P(Q)\\)"],
        correct: 1
      },
      {
        id: "c0gvyy",
        question: "The base \\(e\\) of the natural logarithm is approximately:",
        options: ["2.72", "3.14", "1.62", "1.41"],
        correct: 0
      }
    ],

    fillBlanks: [
      { id: "9voafb", sentence: "The set of all values x can take is the _______ of the function.", answer: "domain", hint: "Symbol D_f" },
      { id: "d1n2tq", sentence: "A value x for which Pₙ(x) = 0 is a _______ of the polynomial.", answer: "zero", hint: "Where the graph crosses the x-axis" },
      { id: "afwyzu", sentence: "The graph of a quadratic function is a _______.", answer: "parabola", hint: "f(x)=x² shape" },
      { id: "6pdozd", sentence: "A line the graph approaches but never intersects is an _______.", answer: "asymptote", hint: "e.g. axes for f(x)=1/x" },
      { id: "411kg2", sentence: "The inverse of the exponential function eˣ is the natural _______.", answer: "logarithm", hint: "ln x, defined for x > 0" },
      { id: "jozvgy", sentence: "Revenue is P(Q) = p·Q, where p is the unit _______.", answer: "price", hint: "Price × quantity" },
      { id: "i4msn2", sentence: "Total cost ÷ quantity gives the _______ cost function.", answer: "average", hint: "T(Q)/Q" }
    ],

    learn: {
      id: "8slorw",
      content:
        '<h3>Functions</h3>' +
        '<p>A <strong>function</strong> is the central object of the whole course: a rule that turns each input into one output. Formally, a function \\(f\\) from a set \\(A\\) to a set \\(B\\) assigns to <em>each</em> \\(x\\in A\\) a <span class="highlight">unique</span> \\(y=f(x)\\in B\\). That word "unique" is the whole definition — one input may never lead to two different outputs. We name three sets: the <strong>domain</strong> \\(D_f\\) (the allowed inputs), the <strong>codomain</strong> \\(B\\) (where outputs may live), and the <strong>image</strong> \\(\\operatorname{Im}f\\) (the outputs actually reached). Drawing every pair \\((x,f(x))\\) in the plane gives the <strong>graph</strong>, the visual fingerprint of the function.</p>' +

        '<h4>Natural domain — where is the formula allowed?</h4>' +
        '<p>When a problem gives a formula but no domain, we take the <em>largest</em> set on which the formula makes sense. Three restrictions cover almost every case:</p>' +
        '<ul>' +
        '<li>a denominator must be non-zero — \\(\\frac1x\\Rightarrow D_f=\\mathbb{R}\\setminus\\{0\\}\\);</li>' +
        '<li>an even root needs a non-negative argument — \\(\\sqrt{g(x)}\\Rightarrow g(x)\\ge 0\\);</li>' +
        '<li>a logarithm needs a strictly positive argument — \\(\\ln g(x)\\Rightarrow g(x)>0\\).</li>' +
        '</ul>' +
        '<p><strong>Worked example.</strong> For \\(f(x)=\\frac{1}{\\sqrt{x-2}}\\) the root needs \\(x-2\\ge0\\) <em>and</em> the denominator needs \\(x-2\\neq0\\), so \\(D_f=\\langle2,+\\infty\\rangle\\). Finding the domain is always the first step when analysing a function.</p>' +

        '<h4>Polynomials and their graphs</h4>' +
        '<p>A polynomial \\(P_n(x)=a_nx^n+\\dots+a_0\\) has degree equal to its highest power, and a value with \\(P_n(x)=0\\) is a <strong>zero</strong> (where the graph crosses the \\(x\\)-axis). The low degrees are the workhorses: degree 0 is the <strong>constant</strong> \\(f(x)=c\\) (a horizontal line); degree 1 the <strong>linear</strong> \\(f(x)=ax+b\\) (a straight line with slope \\(a\\) and \\(y\\)-intercept \\(b\\)); degree 2 the <strong>quadratic</strong> (a parabola, opening up if \\(a>0\\), down if \\(a<0\\)). For a line the slope is the <strong>difference quotient</strong></p>' +
        '<div class="formula-box">\\[a=\\frac{\\Delta y}{\\Delta x}=\\frac{f(x_2)-f(x_1)}{x_2-x_1}.\\]</div>' +
        '<p>This is the rate of change — how much \\(y\\) moves per unit of \\(x\\) — and it is the <em>seed of the derivative</em> in the next unit. Dividing two polynomials gives a <strong>rational function</strong> such as \\(\\frac1x\\), defined off the zeros of the denominator; near such a zero the graph shoots off along a vertical <em>asymptote</em>, a line the curve approaches but never touches.</p>' +

        '<h4>Exponential, logarithm, trigonometric</h4>' +
        '<p>Beyond polynomials sit three families used constantly in economics. The <strong>exponential</strong> \\(f(x)=e^x\\) (base \\(e\\approx 2.72\\)) is always positive and strictly increasing, and obeys \\(e^a e^b=e^{a+b}\\); it models growth and compound interest. Its inverse is the <strong>natural logarithm</strong> \\(\\ln x\\) (defined only for \\(x>0\\)), which undoes exponentials and turns products into sums:</p>' +
        '<div class="formula-box">\\[\\ln(ab)=\\ln a+\\ln b,\\quad \\ln\\tfrac{a}{b}=\\ln a-\\ln b,\\quad \\ln a^n=n\\ln a.\\]</div>' +
        '<p>Finally the <strong>periodic</strong> \\(\\sin\\theta\\) and \\(\\cos\\theta\\) (read off the unit circle, where \\(\\sin\\theta=y\\) and \\(\\cos\\theta=x\\)) repeat forever and are the natural language for <em>seasonal</em> phenomena — exactly the shape of a tourism demand time series across the year.</p>' +

        '<div class="tip-box">' +
        '<h4>Economic functions — why we care</h4>' +
        '<p>The functions above are not abstract: a firm\'s behaviour is described by them. <strong>Total cost</strong> \\(T(Q)\\) is a polynomial in the quantity \\(Q\\), with the <strong>fixed cost</strong> equal to \\(T(0)\\) (the free term). <strong>Revenue</strong> is \\(P(Q)=pQ\\) (price × quantity) and <strong>profit</strong> is \\(D(Q)=P(Q)-T(Q)\\). The <strong>break-even</strong> points solve \\(P(Q)=T(Q)\\), i.e. \\(D(Q)=0\\); between them the firm is profitable, outside them it loses money. The <strong>average cost</strong> \\(\\overline{T(Q)}=\\frac{T(Q)}{Q}\\) is a rational function, undefined at \\(Q=0\\). In the last unit we will <em>optimise</em> exactly these functions with the derivative.</p>' +
        '</div>'
    }
  },

  // ========================================================================
  // CATEGORY 4: DIFFERENTIATION
  // ========================================================================
  differentiation: {
    id: "dc4e60",
    name: "Differentiation",
    icon: "fa-superscript",
    color: "#8b5cf6",
    shorts: [
        {
            "id": "df-meaning",
            "title": "What a derivative really is",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The derivative",
                    "subtitle": "The local rate of change",
                    "narration": "A line has one slope. A curve bends, so its slope changes. The derivative captures the slope at a single point."
                },
                {
                    "t": "nabrajanje",
                    "heading": "The idea",
                    "items": [
                        "Take the average slope between two nearby points",
                        "Let the second point slide towards x0",
                        "The quotient settles on one number"
                    ],
                    "narration": "Look at the average slope between two nearby points, then slide the second point towards the first. The quotient settles on a number."
                },
                {
                    "t": "formula",
                    "latex": "f'(x_0)=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}",
                    "label": "Definition of the derivative",
                    "example": "f = x^2 at x0 = 3: (x^2 - 9)/(x - 3) = x + 3, so 6",
                    "narration": "The derivative is the limit of the difference quotient. For x squared at three, the quotient simplifies to x plus three, which tends to six."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Tangent slope",
                    "tekst": "The derivative at a point is the slope of the tangent line, the best straight-line fit to the curve there.",
                    "likovi": [
                        {
                            "lik": "profesor",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "TANGENT"
                        }
                    ],
                    "narration": "Geometrically, the derivative is the slope of the tangent line, the best straight line approximation of the curve at that point."
                },
                {
                    "t": "pitanje",
                    "question": "What does the derivative at x0 give geometrically?",
                    "options": [
                        "The slope of the tangent at x0",
                        "The area under the curve",
                        "The value of f at x0"
                    ],
                    "correct": 0,
                    "explain": "The derivative f prime of x0 is the slope of the tangent line at x0.",
                    "narration": "What does the derivative at x zero give geometrically?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "The derivative is a limit of difference quotients",
                        "It equals the tangent slope at a point",
                        "Doing it everywhere gives a new function f prime"
                    ],
                    "narration": "The derivative is a limit of difference quotients. It is the tangent slope, and doing it at every point gives a new function, f prime."
                }
            ]
        },
        {
            "id": "df-power-table",
            "title": "The derivative table and power rule",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Derivative building blocks",
                    "subtitle": "Memorise the table, skip the limit",
                    "narration": "In practice you never compute the limit. You memorise a short table and combine it with rules."
                },
                {
                    "t": "formula",
                    "latex": "(x^n)'=n\\,x^{n-1}",
                    "label": "Power rule",
                    "example": "(x^3)' = 3x^2 and (x^5)' = 5x^4",
                    "narration": "Bring the power down in front, and lower it by one."
                },
                {
                    "t": "nabrajanje",
                    "heading": "More blocks",
                    "items": [
                        "Derivative of a constant is 0, of x is 1",
                        "e to the x is its own derivative",
                        "ln x gives 1 over x",
                        "sin x gives cos x"
                    ],
                    "narration": "A constant has derivative zero, and x has derivative one. The exponential is its own derivative, the log gives one over x, and sine gives cosine."
                },
                {
                    "t": "formula",
                    "latex": "\\left(\\tfrac1x\\right)'=-\\tfrac{1}{x^2},\\qquad (\\cos x)'=-\\sin x",
                    "label": "Two minus signs students forget",
                    "example": "(sqrt x)' = 1 / (2 sqrt x)",
                    "narration": "Do not forget the minus signs. The derivative of one over x is minus one over x squared, and cosine gives minus sine."
                },
                {
                    "t": "pitanje",
                    "question": "What is the derivative of cos x?",
                    "options": [
                        "Minus sin x",
                        "Sin x",
                        "Minus cos x"
                    ],
                    "correct": 0,
                    "explain": "The derivative of cosine is minus sine. The minus sign is the part students forget.",
                    "narration": "What is the derivative of cosine x?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Power rule: bring the power down, lower by one",
                        "Constants vanish; e to the x stays itself",
                        "Minus signs: cos x and one over x"
                    ],
                    "narration": "Power rule: bring the power down and lower it by one. Constants vanish, the exponential stays itself, and watch the minus signs."
                }
            ]
        },
        {
            "id": "df-rules",
            "title": "Linearity, product and quotient rules",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Rules of differentiation",
                    "subtitle": "Combine the building blocks",
                    "narration": "Four rules let you differentiate anything built from the table. Here are three of them."
                },
                {
                    "t": "formula",
                    "latex": "f=4x^5-3x^4+2x-7\\ \\Rightarrow\\ f'=20x^4-12x^3+2",
                    "label": "Linearity: term by term",
                    "example": "The constant -7 vanishes",
                    "narration": "Differentiate a polynomial term by term. Four times five is twenty, three times four is twelve, and the constant disappears."
                },
                {
                    "t": "formula",
                    "latex": "(uv)'=u'v+uv'",
                    "label": "Product rule",
                    "example": "(x e^x)' = e^x + x e^x = (1 + x) e^x",
                    "narration": "The derivative of a product is u prime v plus u v prime. You cannot just multiply the two derivatives."
                },
                {
                    "t": "formula",
                    "latex": "\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}",
                    "label": "Quotient rule",
                    "example": "(x / (x+1))' = ((x+1) - x) / (x+1)^2 = 1 / (x+1)^2",
                    "narration": "Order matters in the numerator: u prime v minus u v prime. Swapping them flips the sign."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Check your work",
                    "tekst": "A student multiplies the two derivatives for a product. The correct rule has two terms.",
                    "likovi": [
                        {
                            "lik": "studentica",
                            "poza": "sjedi",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "laptop",
                            "natpis": "u'v + uv'"
                        }
                    ],
                    "narration": "A common mistake is multiplying the two derivatives. The correct product rule has two terms."
                },
                {
                    "t": "pitanje",
                    "question": "What is the derivative of u times v?",
                    "options": [
                        "u prime v plus u v prime",
                        "u prime times v prime",
                        "u prime v minus u v prime"
                    ],
                    "correct": 0,
                    "explain": "The product rule is u prime v plus u v prime. The minus version belongs to the quotient rule.",
                    "narration": "What is the derivative of u times v?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Differentiate polynomials term by term",
                        "Product: u prime v plus u v prime",
                        "Quotient: u prime v minus u v prime, over v squared"
                    ],
                    "narration": "Differentiate polynomials term by term. Product: u prime v plus u v prime. Quotient: u prime v minus u v prime, over v squared."
                }
            ]
        },
        {
            "id": "df-chain-higher",
            "title": "Chain rule and second derivative",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Chain rule",
                    "subtitle": "A function inside a function",
                    "narration": "Composite functions are a function inside a function. The chain rule handles them."
                },
                {
                    "t": "formula",
                    "latex": "[f(g(x))]'=f'(g(x))\\cdot g'(x)",
                    "label": "Chain rule",
                    "example": "Differentiate the outer, then multiply by the inner derivative",
                    "narration": "Differentiate the outer function, leaving the inner one untouched. Then multiply by the derivative of the inner function."
                },
                {
                    "t": "formula",
                    "latex": "(\\ln(3x^2+5))'=\\frac{1}{3x^2+5}\\cdot 6x=\\frac{6x}{3x^2+5}",
                    "label": "Worked example",
                    "example": "Outer: ln, inner: 3x^2 + 5, inner derivative 6x",
                    "narration": "The outer log gives one over the inside, and the inside differentiates to six x. Multiply them."
                },
                {
                    "t": "pitanje",
                    "question": "What is the derivative of ln of 3x squared plus 5?",
                    "options": [
                        "6x over 3x squared plus 5",
                        "1 over 3x squared plus 5",
                        "6x"
                    ],
                    "correct": 0,
                    "explain": "The outer log gives 1 over the inside. Forgetting to multiply by the inner derivative 6x is the most common mistake.",
                    "narration": "What is the derivative of the log of three x squared plus five?"
                },
                {
                    "t": "formula",
                    "latex": "f''=(f')',\\qquad f=4x^5-3x^4+2x-7\\ \\Rightarrow\\ f''=80x^3-36x^2",
                    "label": "Second derivative",
                    "example": "Differentiate f' = 20x^4 - 12x^3 + 2 again",
                    "narration": "The second derivative is the derivative of the derivative. From twenty x to the fourth minus twelve x cubed plus two, we get eighty x cubed minus thirty six x squared."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Chain rule: outer derivative times inner derivative",
                        "Forgetting the inner factor is the top mistake",
                        "Second derivative shows how the curve bends"
                    ],
                    "narration": "Chain rule: outer derivative times inner derivative. Do not forget the inner factor. And the second derivative shows how the curve bends."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "aqwabp",
        question: "What is the derivative of a function at a point \\(x_0\\)?",
        answer: "The derivative is the limit of the difference quotient as \\(x\\) tends to \\(x_0\\):\n\\[f'(x_0)=\\frac{dy}{dx}(x_0)=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}.\\]\nIt measures the INSTANTANEOUS rate of change of \\(f\\) at \\(x_0\\) — generalising the constant rate (slope \\(a\\)) of a linear function to curves.",
        explanation: "We let the difference x − x₀ become arbitrarily small but never zero (possible thanks to the continuity of ℝ)."
      },
      {
        id: "r0hfvi",
        question: "What is the GEOMETRIC meaning of the derivative \\(f'(x_0)\\)?",
        answer: "\\(f'(x_0)\\) is the SLOPE (direction coefficient) of the TANGENT line to the graph of \\(f\\) at the point \\(x_0\\). The tangent is the best linear approximation of the function's growth rate near \\(x_0\\).",
        explanation: "For a line f(x)=ax+b the tangent is the line itself, so f'(x)=a everywhere."
      },
      {
        id: "axgfoo",
        question: "What are the derivatives of a constant and of a linear function?",
        answer: "• Constant \\(f(x)=c\\): the difference quotient is always 0, so\n\\[(c)'=0.\\]\n• Linear \\(f(x)=ax+b\\): the difference quotient is \\(a\\), so\n\\[(ax+b)'=a,\\qquad\\text{in particular } (x)'=1.\\]",
        explanation: "The derivative of a constant is zero because a constant does not change with x."
      },
      {
        id: "ii88p5",
        question: "State the POWER rule for differentiation.",
        answer: "For \\(f(x)=x^n\\):\n\\[(x^n)'=n\\,x^{n-1}.\\]\nThe derived function has a power one less than the original. E.g. \\((x^3)'=3x^2\\), \\((x^7)'=7x^6\\).",
        explanation: "This is the single most-used rule; it also covers √x = x^{1/2} and 1/xⁿ = x^{−n}."
      },
      {
        id: "flfse3",
        question: "Give the derivatives of the elementary functions \\(\\frac1x\\), \\(\\sqrt x\\), \\(e^x\\), \\(\\ln x\\), \\(\\sin x\\), \\(\\cos x\\).",
        answer: "\\[\\left(\\frac1x\\right)'=-\\frac{1}{x^2},\\qquad (\\sqrt x)'=\\frac{1}{2\\sqrt x},\\]\n\\[(e^x)'=e^x,\\qquad (\\ln x)'=\\frac1x,\\]\n\\[(\\sin x)'=\\cos x,\\qquad (\\cos x)'=-\\sin x.\\]",
        explanation: "eˣ is its own derivative. Note the minus sign for (cos x)' and for (1/x)'."
      },
      {
        id: "t1dbxg",
        question: "State the sum, difference and constant-multiple rules.",
        answer: "\\[(u\\pm v)'=u'\\pm v',\\]\n\\[(C\\,u)'=C\\,u'\\quad(C=\\text{const}),\\]\n\\[(a\\,u+b\\,v)'=a\\,u'+b\\,v'.\\]\nDifferentiation is LINEAR: you differentiate term by term and pull out constants.",
        explanation: "So a polynomial is differentiated term by term using the power rule."
      },
      {
        id: "9i3z3p",
        question: "State the PRODUCT rule and the QUOTIENT rule.",
        answer: "PRODUCT:\n\\[(u\\cdot v)'=u'v+u\\,v'.\\]\nQUOTIENT:\n\\[\\left(\\frac{u}{v}\\right)'=\\frac{u'v-u\\,v'}{v^2}.\\]",
        explanation: "Order matters in the quotient rule's numerator: u′v − uv′ (not uv′ − u′v)."
      },
      {
        id: "28h1iv",
        question: "State the CHAIN rule for a composite function.",
        answer: "A composite ('function within a function') \\(f(g(x))\\) has outer function \\(f\\) and inner function \\(g\\). Its derivative:\n\\[[f(g(x))]'=f'(g(x))\\cdot g'(x).\\]\nDifferentiate the outer function (leaving the inner unchanged) and MULTIPLY by the derivative of the inner.",
        explanation: "E.g. (ln(3x²+5))' = 1/(3x²+5) · 6x. Used for trig/exp/log of expressions."
      },
      {
        id: "iha7tk",
        question: "What is a higher-order derivative?",
        answer: "Differentiating repeatedly. The n-th derivative is the derivative of the (n−1)-th:\n\\[f^{(n)}(x)=\\left[f^{(n-1)}(x)\\right]'.\\]\nThe SECOND derivative \\(f''\\) is the derivative of \\(f'\\); the third \\(f'''\\) the derivative of \\(f''\\), etc.",
        explanation: "E.g. f(x)=4x⁵−3x⁴+… → f′, then f″=80x³−36x²+12x−10, then f‴=240x²−72x+12."
      }
    ],

    quiz: [
      {
        id: "x1xicw",
        question: "Geometrically, \\(f'(x_0)\\) is the:",
        options: ["Area under the curve", "Slope of the tangent at \\(x_0\\)", "y-intercept", "Value \\(f(x_0)\\)"],
        correct: 1
      },
      {
        id: "s1ox9z",
        question: "\\((x^n)' = \\) ?",
        options: ["\\(n x^{n+1}\\)", "\\(n x^{n-1}\\)", "\\(x^{n-1}\\)", "\\((n-1)x^n\\)"],
        correct: 1
      },
      {
        id: "kxxn2y",
        question: "The derivative of a constant \\(c\\) is:",
        options: ["\\(c\\)", "\\(1\\)", "\\(0\\)", "\\(cx\\)"],
        correct: 2
      },
      {
        id: "l519la",
        question: "\\((e^x)' = \\) ?",
        options: ["\\(x e^{x-1}\\)", "\\(e^x\\)", "\\(\\frac1x\\)", "\\(e^{x-1}\\)"],
        correct: 1
      },
      {
        id: "28hvm8",
        question: "\\((\\ln x)' = \\) ?",
        options: ["\\(\\ln x\\)", "\\(\\frac1x\\)", "\\(-\\frac{1}{x^2}\\)", "\\(x\\)"],
        correct: 1
      },
      {
        id: "74j0en",
        question: "The product rule \\((uv)'\\) equals:",
        options: ["\\(u'v'\\)", "\\(u'v+uv'\\)", "\\(u'v-uv'\\)", "\\(\\frac{u'}{v'}\\)"],
        correct: 1
      },
      {
        id: "sqb777",
        question: "The quotient rule \\(\\left(\\frac{u}{v}\\right)'\\) equals:",
        options: ["\\(\\frac{u'v-uv'}{v^2}\\)", "\\(\\frac{uv'-u'v}{v^2}\\)", "\\(\\frac{u'}{v'}\\)", "\\(\\frac{u'v+uv'}{v^2}\\)"],
        correct: 0
      },
      {
        id: "ckqyso",
        question: "The chain rule \\([f(g(x))]'\\) equals:",
        options: ["\\(f'(g(x))\\)", "\\(f'(x)\\cdot g'(x)\\)", "\\(f'(g(x))\\cdot g'(x)\\)", "\\(f(g'(x))\\)"],
        correct: 2
      },
      {
        id: "0a28u8",
        question: "\\((\\cos x)' = \\) ?",
        options: ["\\(\\sin x\\)", "\\(-\\sin x\\)", "\\(\\cos x\\)", "\\(-\\cos x\\)"],
        correct: 1
      }
    ],

    fillBlanks: [
      { id: "1dfmel", sentence: "The derivative is the limit of the _______ quotient (f(x)−f(x₀))/(x−x₀).", answer: "difference", hint: "Δy/Δx as x→x₀" },
      { id: "zgmqt0", sentence: "Geometrically, f′(x₀) is the slope of the _______ to the graph at x₀.", answer: "tangent", hint: "Best linear approximation" },
      { id: "j9onw0", sentence: "By the power rule, (xⁿ)′ = n·x^( _______ ).", answer: "n-1", hint: "One less than the original power" },
      { id: "xavjax", sentence: "The derivative of a constant function is _______.", answer: "0", hint: "A constant does not change" },
      { id: "qw03z7", sentence: "The function eˣ is its own _______.", answer: "derivative", hint: "(eˣ)′ = eˣ" },
      { id: "jjzlq7", sentence: "Differentiating a composite f(g(x)) uses the _______ rule.", answer: "chain", hint: "f′(g(x))·g′(x)" },
      { id: "pym6s4", sentence: "The derivative of f′ is the _______ derivative, written f″.", answer: "second", hint: "Higher-order derivative" }
    ],

    learn: {
      id: "wnoa7y",
      content:
        '<h3>Differentiation</h3>' +
        '<p>For a straight line the rate of change is a single number — the slope \\(a\\). But most functions bend, so their rate of change is different at every point. The <strong>derivative</strong> is the tool that captures this <em>local</em> rate of change. The idea: zoom in on a point \\(x_0\\), look at the difference quotient \\(\\frac{f(x)-f(x_0)}{x-x_0}\\) (the average slope between two nearby points), and let the second point slide towards \\(x_0\\). Because ℝ is <em>continuous</em> the gap can shrink without ever becoming zero, and the quotient settles on a number:</p>' +
        '<div class="formula-box">\\[f\'(x_0)=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}.\\]</div>' +
        '<p>That number is the derivative at \\(x_0\\). <strong>Geometrically</strong> it is the slope of the <span class="highlight">tangent</span> line — the best straight-line approximation of the curve right at \\(x_0\\). Doing this at every point turns the function \\(f\\) into a brand-new function \\(f\'\\), its derivative.</p>' +

        '<h4>Table of derivatives</h4>' +
        '<p>You never compute that limit by hand in practice — you memorise a short table of building blocks and combine them with rules. The blocks:</p>' +
        '<div class="formula-box">\\[(c)\'=0,\\quad (x)\'=1,\\quad (x^n)\'=n x^{n-1},\\]\\[\\left(\\tfrac1x\\right)\'=-\\tfrac{1}{x^2},\\quad (\\sqrt x)\'=\\tfrac{1}{2\\sqrt x},\\]\\[(e^x)\'=e^x,\\quad (\\ln x)\'=\\tfrac1x,\\quad (\\sin x)\'=\\cos x,\\quad (\\cos x)\'=-\\sin x.\\]</div>' +
        '<p>The <strong>power rule</strong> \\((x^n)\'=nx^{n-1}\\) is the one you use most — bring the power down in front and drop it by one. Note the two minus signs that students forget: \\((\\cos x)\'=-\\sin x\\) and \\(\\left(\\tfrac1x\\right)\'=-\\tfrac1{x^2}\\). And \\(e^x\\) is the rare function that is its <em>own</em> derivative.</p>' +

        '<h4>Rules of differentiation</h4>' +
        '<p>To differentiate anything built from the blocks, four rules suffice:</p>' +
        '<ul>' +
        '<li><strong>Linearity</strong>: \\((u\\pm v)\'=u\'\\pm v\'\\), \\((Cu)\'=Cu\'\\) — so a polynomial is differentiated <em>term by term</em>, pulling constants out front.</li>' +
        '<li><strong>Product</strong>: \\((uv)\'=u\'v+uv\'\\) — note you cannot just multiply the two derivatives.</li>' +
        '<li><strong>Quotient</strong>: \\(\\left(\\frac{u}{v}\\right)\'=\\dfrac{u\'v-uv\'}{v^2}\\) — the numerator order \\(u\'v-uv\'\\) matters; swapping it flips the sign.</li>' +
        '<li><strong>Chain</strong> (composite): \\([f(g(x))]\'=f\'(g(x))\\cdot g\'(x)\\).</li>' +
        '</ul>' +
        '<p><strong>Worked example.</strong> Differentiate \\(f(x)=4x^5-3x^4+2x-7\\) term by term: \\(f\'(x)=20x^4-12x^3+2\\). The constant \\(-7\\) vanishes, as every constant does.</p>' +

        '<div class="tip-box">' +
        '<h4>Chain rule in practice</h4>' +
        '<p>A composite is a "function inside a function". Differentiate the <em>outer</em> function (leaving the inner one untouched), then <strong>multiply</strong> by the derivative of the inner: \\((\\ln(3x^2+5))\'=\\frac{1}{3x^2+5}\\cdot 6x=\\frac{6x}{3x^2+5}\\). Forgetting the second factor \\(g\'(x)\\) is the single most common differentiation mistake. The chain rule is what lets us differentiate the exponential, logarithmic and trigonometric expressions that appear throughout economics.</p>' +
        '</div>' +

        '<h4>Higher-order derivatives</h4>' +
        '<p>Nothing stops you differentiating the result again. The derivative of \\(f\'\\) is the <strong>second derivative</strong> \\(f\'\'=\\left(f\'\\right)\'\\), and in general \\(f^{(n)}=\\left[f^{(n-1)}\\right]\'\\). For the example above, \\(f\'\'(x)=80x^3-36x^2\\). The first derivative tells us whether a function rises or falls; the second tells us how it <em>curves</em> — and together, in the next unit, they pin down maxima and minima.</p>'
    }
  },

  // ========================================================================
  // CATEGORY 5: INCREASE, DECREASE & EXTREMA
  // ========================================================================
  extrema: {
    id: "qtvemf",
    name: "Increase, Decrease & Extrema",
    icon: "fa-arrow-trend-up",
    color: "#8b5cf6",
    shorts: [
        {
            "id": "ex-sign-stationary",
            "title": "Increase, decrease and stationary points",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Reading the derivative",
                    "subtitle": "The sign tells you the direction",
                    "narration": "The derivative turns a curve rising, falling or turning into something you can compute."
                },
                {
                    "t": "formula",
                    "latex": "f'(x)\\gt 0\\Rightarrow f\\text{ increases},\\qquad f'(x)\\lt 0\\Rightarrow f\\text{ decreases}",
                    "label": "Sign of the derivative",
                    "example": "Positive slope: uphill. Negative slope: downhill",
                    "narration": "Where the derivative is positive, the function rises. Where it is negative, the function falls."
                },
                {
                    "t": "pojam",
                    "term": "Stationary point",
                    "def": "A point x0 where f prime of x0 equals 0: the tangent is horizontal. It is only a candidate.",
                    "narration": "A stationary point is where the derivative is zero and the tangent is horizontal. It is only a candidate for an extremum."
                },
                {
                    "t": "nabrajanje",
                    "heading": "First-derivative test",
                    "items": [
                        "Sign changes from minus to plus: minimum",
                        "Sign changes from plus to minus: maximum",
                        "No sign change: inflection point"
                    ],
                    "narration": "Look at how the derivative changes sign. Minus to plus is a minimum, plus to minus is a maximum, and no change is an inflection point."
                },
                {
                    "t": "pitanje",
                    "question": "f prime changes from negative to positive at x0. What is x0?",
                    "options": [
                        "A minimum",
                        "A maximum",
                        "An inflection point"
                    ],
                    "correct": 0,
                    "explain": "Falling then rising means the function bottoms out, so x0 is a minimum.",
                    "narration": "The derivative changes from negative to positive at x zero. What is x zero?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Positive derivative means increasing",
                        "Stationary point: derivative equals 0",
                        "Sign change from minus to plus means minimum"
                    ],
                    "narration": "Positive derivative means rising. Stationary means derivative zero. And a sign change from minus to plus marks a minimum."
                }
            ]
        },
        {
            "id": "ex-second-derivative",
            "title": "The second-derivative test",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Second-derivative test",
                    "subtitle": "One sign decides",
                    "narration": "Instead of checking signs on both sides, you can evaluate the second derivative at the stationary point."
                },
                {
                    "t": "nabrajanje",
                    "heading": "The test at a stationary point",
                    "items": [
                        "f double prime greater than 0: cup, minimum",
                        "f double prime less than 0: cap, maximum",
                        "f double prime equal to 0: inconclusive"
                    ],
                    "narration": "If the second derivative is positive the curve is a cup, so a minimum. If negative it is a cap, so a maximum. If zero, the test is inconclusive."
                },
                {
                    "t": "formula",
                    "latex": "f=x^2-6x+5,\\ f'=2x-6=0\\Rightarrow x_0=3",
                    "label": "Worked example, step 1",
                    "example": "f double prime = 2, positive",
                    "narration": "Set the derivative two x minus six to zero, giving x equals three. The second derivative is two, which is positive."
                },
                {
                    "t": "formula",
                    "latex": "f(3)=9-18+5=-4",
                    "label": "Worked example, step 2: a minimum",
                    "example": "Minimum value of f is -4 at x = 3",
                    "narration": "So x equals three is a minimum, and its value is nine minus eighteen plus five, which is minus four."
                },
                {
                    "t": "pitanje",
                    "question": "For f equal to minus x squared plus 4x, what is x equal to 2?",
                    "options": [
                        "A maximum",
                        "A minimum",
                        "Not a stationary point"
                    ],
                    "correct": 0,
                    "explain": "The derivative is minus 2x plus 4, zero at x equals 2. The second derivative is minus 2, negative, so it is a maximum with value 4.",
                    "narration": "For f equal to minus x squared plus four x, what is x equal to two?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Solve f prime equals 0 for candidates",
                        "Second derivative positive: minimum",
                        "Second derivative negative: maximum"
                    ],
                    "narration": "Solve the derivative equals zero for candidates. Positive second derivative means a minimum, negative means a maximum."
                }
            ]
        },
        {
            "id": "ex-flow-table",
            "title": "The function-flow table",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Analyse a function",
                    "subtitle": "The six-step exam procedure",
                    "narration": "The reliable recipe for analyse the function is a six-step table. Follow the order and you never miss a turning point."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Six steps",
                    "items": [
                        "Find the domain, then compute f prime",
                        "Solve f prime = 0: stationary points",
                        "Split the domain into intervals at those points",
                        "Test the sign of f prime in each interval",
                        "Read off increase, decrease, max and min"
                    ],
                    "narration": "Find the domain and the derivative. Solve for stationary points, split into intervals, test the sign in each one, and read off the behaviour."
                },
                {
                    "t": "formula",
                    "latex": "f=x^3-3x\\Rightarrow f'=3x^2-3=0\\Rightarrow x=\\pm1",
                    "label": "Example, steps 1 to 3",
                    "example": "Domain is all real numbers",
                    "narration": "Here the derivative is three x squared minus three. Setting it to zero gives x equals plus or minus one."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Steps 4 to 6 for f = x cubed minus 3x",
                    "items": [
                        "x less than -1: f prime is positive, f increases",
                        "Between -1 and 1: f prime is negative, f decreases",
                        "x greater than 1: f prime is positive, f increases",
                        "Maximum 2 at x = -1; minimum -2 at x = 1"
                    ],
                    "narration": "Test a point in each interval. Positive, negative, positive. So minus one is a maximum with value two, and one is a minimum with value minus two."
                },
                {
                    "t": "pitanje",
                    "question": "Where do you read off a maximum in the flow table?",
                    "options": [
                        "Where f prime goes from plus to minus",
                        "Where f prime goes from minus to plus",
                        "Where f prime has no sign change"
                    ],
                    "correct": 0,
                    "explain": "Rising then falling means a maximum. Minus to plus is a minimum, and no change means an inflection point.",
                    "narration": "Where do you read off a maximum in the flow table?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Domain first, then f prime",
                        "Solve f prime = 0 and split into intervals",
                        "Sign in each interval gives the answer"
                    ],
                    "narration": "Domain first, then the derivative. Solve for stationary points, split into intervals, and the signs give the answer."
                }
            ]
        },
        {
            "id": "ex-optimisation",
            "title": "Optimising profit and average cost",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Optimisation in economics",
                    "subtitle": "The derivative finds the best operating point",
                    "narration": "The same machinery finds the best quantity for a firm: maximum profit or minimum average cost."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three tools",
                    "items": [
                        "Marginal cost M of Q equals T prime of Q",
                        "Maximise profit: D prime = 0 and D double prime less than 0",
                        "Minimise average cost: derivative 0, second derivative greater than 0"
                    ],
                    "narration": "Marginal cost is the derivative of total cost, roughly the cost of one more unit. Maximise profit with the derivative zero and a negative second derivative."
                },
                {
                    "t": "formula",
                    "latex": "D=-Q^2+10Q-16,\\ D'=-2Q+10=0\\Rightarrow Q=5",
                    "label": "Profit example",
                    "example": "D double prime = -2 is negative, so maximum; D(5) = 9",
                    "narration": "The derivative is minus two Q plus ten, zero at Q equals five. The second derivative is minus two, so it is a maximum, with profit nine."
                },
                {
                    "t": "formula",
                    "latex": "\\overline{T}=5Q^2-90Q+540,\\ \\overline{T}'=10Q-90=0\\Rightarrow Q=9",
                    "label": "Average cost, from T = 5Q^3 - 90Q^2 + 540Q",
                    "example": "Minimum average cost: 405 - 810 + 540 = 135",
                    "narration": "Average cost has derivative ten Q minus ninety, so Q equals nine. Its value is four hundred five minus eight hundred ten plus five hundred forty, which is one hundred thirty five."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "A better quantity",
                    "tekst": "The owner asks which quantity makes average cost lowest. The derivative answers: Q equals 9.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "pokazuje",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "MIN COST 135"
                        }
                    ],
                    "narration": "The owner asks which quantity gives the lowest average cost. One short derivative calculation answers: nine units."
                },
                {
                    "t": "pitanje",
                    "question": "Average cost is 5Q squared minus 90Q plus 540. What is the minimum value?",
                    "options": [
                        "135",
                        "9",
                        "540"
                    ],
                    "correct": 0,
                    "explain": "The minimum is at Q equals 9. Value: 5 times 81 minus 810 plus 540, which equals 135. The number 9 is where it occurs.",
                    "narration": "Average cost is five Q squared minus ninety Q plus five hundred forty. What is the minimum value?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Marginal cost is the derivative of total cost",
                        "Max profit: D prime 0 and D double prime negative",
                        "Min average cost: derivative 0 and second derivative positive"
                    ],
                    "narration": "Marginal cost is the derivative of cost. Maximise profit with a negative second derivative, and minimise average cost with a positive one."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "he810v",
        question: "How does the SIGN of the first derivative tell you where a function increases or decreases?",
        answer: "On an interval \\((a,b)\\):\n\\[f'(x)>0\\ \\text{for all }x\\ \\Rightarrow\\ f\\text{ increases},\\]\n\\[f'(x)<0\\ \\text{for all }x\\ \\Rightarrow\\ f\\text{ decreases}.\\]\nRecall \\(f'(x_0)\\) is the slope of the tangent at \\(x_0\\): positive slope rises, negative slope falls.",
        explanation: "This links the 'value' definition of increasing/decreasing to the derivative."
      },
      {
        id: "e2s14o",
        question: "What is a STATIONARY point?",
        answer: "A stationary point is any \\(x_0\\) where the first derivative is zero:\n\\[f'(x_0)=0.\\]\nGeometrically the tangent is horizontal there. At a stationary point the function may have an extremum (min or max) OR an inflection point.",
        explanation: "Equating f′(x)=0 and solving gives the candidate points for extrema."
      },
      {
        id: "k2rnfz",
        question: "State the FIRST-derivative test for a minimum and a maximum.",
        answer: "\\(x_0\\) is a MINIMUM if \\(f'(x_0)=0\\) and \\(f'\\) changes from negative to positive:\n• \\(f'(x)<0\\) for \\(x<x_0\\) (falls), \\(f'(x)>0\\) for \\(x>x_0\\) (rises).\n\n\\(x_0\\) is a MAXIMUM if \\(f'(x_0)=0\\) and \\(f'\\) changes from positive to negative:\n• \\(f'(x)>0\\) for \\(x<x_0\\) (rises), \\(f'(x)<0\\) for \\(x>x_0\\) (falls).",
        explanation: "The extremum is where the function changes from rising to falling (max) or falling to rising (min)."
      },
      {
        id: "9oewp9",
        question: "State the SECOND-derivative test for classifying a stationary point.",
        answer: "At a stationary point \\(x_0\\) (where \\(f'(x_0)=0\\)):\n\\[f''(x_0)>0\\ \\Rightarrow\\ x_0\\text{ is a MINIMUM},\\]\n\\[f''(x_0)<0\\ \\Rightarrow\\ x_0\\text{ is a MAXIMUM}.\\]\nIf \\(f''(x_0)=0\\), \\(x_0\\) is (typically) an INFLECTION point.",
        explanation: "f″ measures curvature: positive = curve opens upward (cup → minimum); negative = opens downward (cap → maximum)."
      },
      {
        id: "4mztaj",
        question: "What is an INFLECTION point, and how is it detected at a stationary point?",
        answer: "An inflection point is where the function changes its CURVATURE. At a stationary point \\(x_0\\), if the first derivative does NOT change sign (or equivalently \\(f''(x_0)=0\\)), then \\(x_0\\) is an inflection point rather than an extremum.",
        explanation: "So f′(x₀)=0 alone is not enough to guarantee an extremum — you must test the sign change or f″."
      },
      {
        id: "et8ump",
        question: "List the steps of the FUNCTION-FLOW table (to find increase/decrease and extrema).",
        answer: "1. Determine the domain of the function.\n2. Find the first derivative \\(f'\\).\n3. Find stationary points by solving \\(f'(x)=0\\).\n4. Split the domain into intervals at the stationary points.\n5. Pick a test point in each interval and find the SIGN of \\(f'\\) there.\n6. Read off intervals of increase/decrease and the extrema.",
        explanation: "This systematic table is the standard exam procedure for analysing a function's flow."
      },
      {
        id: "3bn6tm",
        question: "In economics, what is the marginal cost function?",
        answer: "Marginal cost is the DERIVATIVE of the total-cost function:\n\\[M(Q)=T'(Q).\\]\nIt is the (approximate) cost of producing one more unit. Likewise: income \\(P(Q)=pQ\\), profit \\(D(Q)=P(Q)-T(Q)\\), average cost \\(\\overline{T(Q)}=\\frac{T(Q)}{Q}\\).",
        explanation: "Marginal = derivative of total. Many K1 optimisation problems compare marginal and average cost."
      },
      {
        id: "6fzaz0",
        question: "How do you find the MAXIMUM PROFIT of a firm?",
        answer: "Maximise the profit function \\(D(Q)=P(Q)-T(Q)\\):\n1. Solve \\(D'(Q)=0\\) for the stationary quantity \\(Q_0\\).\n2. Confirm it is a maximum (\\(D''(Q_0)<0\\), or first-derivative sign change).\n3. The maximum profit is \\(D(Q_0)\\).",
        explanation: "If D(Q) is a downward parabola, its maximum lies at the midpoint of the break-even interval (by symmetry)."
      },
      {
        id: "46emp1",
        question: "How do you find the MINIMUM AVERAGE COST?",
        answer: "Form the average cost \\(\\overline{T(Q)}=\\frac{T(Q)}{Q}\\), then minimise it:\n1. Solve \\(\\overline{T}'(Q)=0\\) for the stationary \\(Q_0\\).\n2. Confirm a minimum (\\(\\overline{T}''(Q_0)>0\\)).\n3. The minimum average cost is \\(\\overline{T}(Q_0)\\).",
        explanation: "E.g. T(Q)=5Q³−90Q²+540Q → average 5Q²−90Q+540, minimised at Q=9, value 135."
      }
    ],

    quiz: [
      {
        id: "qt931u",
        question: "If \\(f'(x)>0\\) on an interval, the function is:",
        options: ["Decreasing", "Increasing", "Constant", "At a maximum"],
        correct: 1
      },
      {
        id: "azs1g8",
        question: "A stationary point is a point where:",
        options: ["\\(f(x_0)=0\\)", "\\(f'(x_0)=0\\)", "\\(f''(x_0)=0\\)", "\\(f(x_0)=x_0\\)"],
        correct: 1
      },
      {
        id: "zt1u32",
        question: "By the second-derivative test, if \\(f'(x_0)=0\\) and \\(f''(x_0)>0\\), then \\(x_0\\) is a:",
        options: ["Maximum", "Minimum", "Inflection point", "Zero"],
        correct: 1
      },
      {
        id: "a6ln3c",
        question: "By the second-derivative test, if \\(f'(x_0)=0\\) and \\(f''(x_0)<0\\), then \\(x_0\\) is a:",
        options: ["Maximum", "Minimum", "Inflection point", "Asymptote"],
        correct: 0
      },
      {
        id: "vb4k9f",
        question: "At a stationary point, if the first derivative does NOT change sign, the point is:",
        options: ["A maximum", "A minimum", "An inflection point", "A break-even point"],
        correct: 2
      },
      {
        id: "kya4ik",
        question: "Marginal cost is defined as:",
        options: ["\\(\\frac{T(Q)}{Q}\\)", "\\(T'(Q)\\)", "\\(P(Q)-T(Q)\\)", "\\(pQ\\)"],
        correct: 1
      },
      {
        id: "huysvu",
        question: "To maximise profit \\(D(Q)\\), you first solve:",
        options: ["\\(D(Q)=0\\)", "\\(D'(Q)=0\\)", "\\(T(Q)=0\\)", "\\(P(Q)=0\\)"],
        correct: 1
      },
      {
        id: "o57zyc",
        question: "The FIRST step of the function-flow table is to determine the function's:",
        options: ["Second derivative", "Domain", "Asymptotes", "Maximum"],
        correct: 1
      }
    ],

    fillBlanks: [
      { id: "htqmh5", sentence: "If f′(x) > 0 on an interval, the function is _______ there.", answer: "increasing", hint: "Positive slope rises" },
      { id: "s9cmux", sentence: "A point where f′(x₀) = 0 is called a _______ point.", answer: "stationary", hint: "Horizontal tangent" },
      { id: "ccf90t", sentence: "If f′(x₀)=0 and f″(x₀) > 0, then x₀ is a _______.", answer: "minimum", hint: "Curve opens upward" },
      { id: "sru7vc", sentence: "If f′(x₀)=0 and f″(x₀) < 0, then x₀ is a _______.", answer: "maximum", hint: "Curve opens downward" },
      { id: "4h6ak0", sentence: "A point where the function changes its curvature is an _______ point.", answer: "inflection", hint: "f″ = 0, no sign change in f′" },
      { id: "6frd4f", sentence: "Marginal cost is the _______ of the total-cost function, M(Q) = T′(Q).", answer: "derivative", hint: "Cost of one more unit" },
      { id: "jcofwf", sentence: "To maximise profit you solve D′(Q) = _______.", answer: "0", hint: "Stationary point of profit" }
    ],

    learn: {
      id: "15epji",
      content:
        '<h3>Increase, decrease &amp; extrema</h3>' +
        '<p>This unit is where the derivative pays off: it turns the vague idea of a curve "rising", "falling" or "turning around" into something you can <em>compute</em>. The key link is the geometric meaning from the last unit — \\(f\'(x_0)\\) is the slope of the tangent — so the <span class="highlight">sign</span> of the derivative reads off the direction of travel:</p>' +
        '<div class="formula-box">\\[f\'(x)>0\\Rightarrow f\\text{ increases},\\qquad f\'(x)<0\\Rightarrow f\\text{ decreases}.\\]</div>' +
        '<p>A positive slope means the tangent points uphill, so the function is rising; a negative slope points downhill. The interesting places are where it switches from one to the other.</p>' +

        '<h4>Stationary points and the two tests</h4>' +
        '<p>A <strong>stationary point</strong> is any \\(x_0\\) with \\(f\'(x_0)=0\\): the tangent is horizontal there. It is only a <em>candidate</em> — the function may have a minimum, a maximum, or merely flatten out at an inflection point. Two tests decide which:</p>' +
        '<ul>' +
        '<li><strong>First-derivative test</strong> — look at how \\(f\'\\) changes sign across \\(x_0\\): a switch \\(-\\to+\\) (falling then rising) is a <em>minimum</em>; \\(+\\to-\\) (rising then falling) is a <em>maximum</em>; <em>no</em> sign change is an inflection point.</li>' +
        '<li><strong>Second-derivative test</strong> — evaluate \\(f\'\'(x_0)\\): the value \\(f\'\'(x_0)>0\\) means the curve opens upward (a cup → <em>minimum</em>), \\(f\'\'(x_0)<0\\) means it opens downward (a cap → <em>maximum</em>), and \\(f\'\'(x_0)=0\\) is inconclusive (typically an inflection).</li>' +
        '</ul>' +
        '<p><strong>Worked example.</strong> For \\(f(x)=x^2-6x+5\\): \\(f\'(x)=2x-6=0\\Rightarrow x_0=3\\). Since \\(f\'\'(x)=2>0\\), the point \\(x_0=3\\) is a minimum, with value \\(f(3)=-4\\). A single sign decided the whole question.</p>' +

        '<div class="tip-box">' +
        '<h4>Function-flow table (the exam procedure)</h4>' +
        '<p>The reliable recipe for "analyse the function" is a six-step table: (1) find the <strong>domain</strong> → (2) compute \\(f\'\\) → (3) solve \\(f\'(x)=0\\) for the <strong>stationary points</strong> → (4) split the domain into intervals at those points → (5) test the <strong>sign</strong> of \\(f\'\\) in each interval (pick any convenient test point) → (6) read off where the function increases/decreases and which stationary points are maxima or minima. Doing the steps in order means you never miss a turning point.</p>' +
        '</div>' +

        '<h4>Optimisation in economics</h4>' +
        '<p>The same machinery finds a firm\'s best operating point — the quantitative pay-off of the whole midterm. <strong>Marginal cost</strong> is the derivative of total cost, \\(M(Q)=T\'(Q)\\) — roughly the cost of one more unit. To <strong>maximise profit</strong> \\(D(Q)=P(Q)-T(Q)\\), solve \\(D\'(Q)=0\\) for the stationary quantity and confirm \\(D\'\'<0\\); to <strong>minimise average cost</strong> \\(\\overline{T(Q)}=\\frac{T(Q)}{Q}\\), solve \\(\\overline{T}\'(Q)=0\\) and confirm \\(\\overline{T}\'\'>0\\). <strong>Worked example.</strong> With \\(T(Q)=5Q^3-90Q^2+540Q\\), the average cost \\(\\overline{T}(Q)=5Q^2-90Q+540\\) has \\(\\overline{T}\'(Q)=10Q-90=0\\Rightarrow Q=9\\), giving a minimum average cost of \\(135\\). The derivative has turned a business question into one short calculation.</p>'
    }
  }

};

// Expose on window (catalog looks it up by name); also CommonJS for node tests.
if (typeof window !== "undefined") { window.mathM1 = mathM1; }
if (typeof module !== "undefined" && module.exports) { module.exports = mathM1; }
