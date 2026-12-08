// ===== STATISTICS — 2. KOLOKVIJ (K2) =====
// Newbold/Carlson/Thorne, Statistics for Business & Economics — Tutorials T7–T9.
// K1/K2 granica iz službenih midterm-materijala (DINP 2024/25): K1 = T1–T6, K2 = T7–T9.
//   K2: confidence interval estimation (one population) · hypothesis testing (single population) ·
//       regression analysis
//
// ⚠ KVANTITATIVNI PREDMET — KaTeX (ADR-009). Inline "\\( ... \\)", display "\\[ ... \\]";
//   jedan `$` se NE koristi (valuta). LaTeX backslash u stringu = "\\".

const statisticsM2 = {
  confidenceIntervals: {
    id: "b9sflx",
    name: 'Confidence Interval Estimation',
    icon: 'fa-ruler-horizontal',
    color: '#0ea5e9',
    shorts: [
        {
            "id": "ci-structure",
            "title": "Confidence interval structure in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Confidence intervals",
                    "subtitle": "A range instead of a single guess",
                    "narration": "A point estimate is almost surely a little off. A confidence interval admits that honestly."
                },
                {
                    "t": "pojam",
                    "term": "Point estimate",
                    "def": "A single best guess for a parameter, such as x bar for mu. It says nothing about how far off it might be.",
                    "narration": "A point estimate such as x bar is one best guess for mu. It is simple, but it says nothing about how wrong it might be."
                },
                {
                    "t": "formula",
                    "latex": "\\text{estimate} \\pm (z \\text{ or } t) \\times SE",
                    "label": "Shape of every interval",
                    "example": "Margin of error is the half-width of the interval",
                    "narration": "Every interval has the same shape: the point estimate, plus or minus a reliability factor times the standard error. That product is the margin of error."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Honest reporting",
                    "tekst": "An analyst reports an average with a margin, not just one number.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "MEAN +/- ME"
                        }
                    ],
                    "narration": "Instead of saying the mean is seventy five, the analyst reports seventy five plus or minus a margin. That tells readers how much to trust the number."
                },
                {
                    "t": "pitanje",
                    "question": "What is the margin of error?",
                    "options": [
                        "The full width of the interval",
                        "The half-width: reliability factor times standard error",
                        "The sample size",
                        "The point estimate"
                    ],
                    "correct": 1,
                    "explain": "Width is twice the margin of error; the margin itself is the half-width.",
                    "narration": "What is the margin of error?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Interval equals estimate plus or minus margin",
                        "Margin equals reliability factor times standard error",
                        "Reliability factor is z or t"
                    ],
                    "narration": "In short: estimate plus or minus margin, where the margin is a z or t value times the standard error."
                }
            ]
        },
        {
            "id": "ci-mean-z-t",
            "title": "Interval for the mean in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Interval for the mean",
                    "subtitle": "z when sigma is known, t when it is not",
                    "narration": "Which reliability factor should you pick?"
                },
                {
                    "t": "formula",
                    "latex": "\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}",
                    "label": "Sigma known: use z",
                    "example": "z values: 90 per cent 1.645, 95 per cent 1.96, 99 per cent 2.58",
                    "narration": "When sigma is known, use z. The common values are one point six four five for ninety per cent, one point nine six for ninety five, and two point five eight for ninety nine."
                },
                {
                    "t": "formula",
                    "latex": "\\bar{x} \\pm t_{n-1,\\alpha/2}\\frac{s}{\\sqrt{n}}",
                    "label": "Sigma unknown: use t",
                    "example": "Degrees of freedom: n minus 1",
                    "narration": "In practice sigma is unknown, so we use s and the t distribution with n minus one degrees of freedom. Its heavier tails give a correctly wider interval."
                },
                {
                    "t": "prizor",
                    "pozadina": "trgovina",
                    "naslov": "Shopping time",
                    "tekst": "Mean 75 minutes, sigma 20, n 64. Standard error is 20 over 8, which is 2.5.",
                    "likovi": [
                        {
                            "lik": "kupac",
                            "poza": "hoda",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kasa",
                            "natpis": "75 MIN"
                        }
                    ],
                    "narration": "Customers spend seventy five minutes on average, sigma twenty, sample of sixty four. The standard error is twenty over eight, which is two point five."
                },
                {
                    "t": "formula",
                    "latex": "1.96 \\times 2.5 = 4.9 \\Rightarrow (70.1,\\ 79.9)",
                    "label": "95 per cent interval",
                    "example": "75 minus 4.9 is 70.1; 75 plus 4.9 is 79.9",
                    "narration": "The margin is one point nine six times two point five, which is four point nine. So the interval runs from seventy point one to seventy nine point nine minutes."
                },
                {
                    "t": "pitanje",
                    "question": "Sigma is unknown and n is small. Which factor do you use?",
                    "options": [
                        "z",
                        "t with n minus 1 degrees of freedom",
                        "The sample mean",
                        "Chi-square"
                    ],
                    "correct": 1,
                    "explain": "Estimating sigma with s adds uncertainty, so we use the t distribution.",
                    "narration": "Sigma is unknown. Which reliability factor do you use?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Sigma known: z; unknown: t with n minus 1",
                        "t has heavier tails and converges to z",
                        "Example: 75 plus or minus 4.9"
                    ],
                    "narration": "So use z when sigma is known and t when it is not. As n grows, t approaches z. Our example gave seventy five plus or minus four point nine."
                }
            ]
        },
        {
            "id": "ci-width-tradeoff",
            "title": "Precision versus confidence in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Precision versus confidence",
                    "subtitle": "You cannot have both for free",
                    "narration": "Want to be more sure? You pay with a wider interval."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three things widen an interval",
                    "items": [
                        "Higher confidence level: bigger z or t",
                        "More variability: bigger sigma or s",
                        "Smaller sample: root n in the denominator"
                    ],
                    "narration": "Three forces widen an interval: a higher confidence level, more variability in the data, and a smaller sample."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "From 95 to 99 per cent",
                    "tekst": "Same data, standard error 2.5: the margin grows from 4.9 to 6.45.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "2.58 x 2.5"
                        }
                    ],
                    "narration": "Take the same data with standard error two point five. At ninety nine per cent the margin is two point five eight times two point five, which is six point four five, instead of four point nine."
                },
                {
                    "t": "formula",
                    "latex": "w = 2 \\times ME",
                    "label": "Interval width",
                    "example": "At 99 per cent: 75 plus or minus 6.45 gives (68.55, 81.45)",
                    "narration": "The width is twice the margin of error. At ninety nine per cent, our interval runs from sixty eight point five five to eighty one point four five."
                },
                {
                    "t": "pitanje",
                    "question": "How can you be both more confident and more precise?",
                    "options": [
                        "Lower the confidence level",
                        "Collect more data",
                        "Increase sigma",
                        "It is impossible"
                    ],
                    "correct": 1,
                    "explain": "A larger sample shrinks the standard error, narrowing the interval without lowering confidence.",
                    "narration": "How can you get a narrower interval without lowering confidence?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Higher confidence means a wider interval",
                        "Width is twice the margin of error",
                        "More data is the only free fix"
                    ],
                    "narration": "Remember: more confidence means a wider interval, and the only free fix is more data."
                }
            ]
        },
        {
            "id": "ci-proportion-meaning",
            "title": "Proportion intervals and meaning in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Interval for a proportion",
                    "subtitle": "And what 95 per cent really means",
                    "narration": "Two ideas that exams love to test."
                },
                {
                    "t": "formula",
                    "latex": "\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}",
                    "label": "Interval for a proportion",
                    "example": "120 of 200 guests satisfied: p hat 0.6, SE 0.0346",
                    "narration": "For a proportion, the standard error uses p hat itself. It needs a reasonably large sample for the normal approximation."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Guest satisfaction",
                    "tekst": "120 of 200 guests are satisfied. Margin is 1.96 times 0.0346, about 0.068.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "drzi",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "registrator",
                            "natpis": "120 OF 200"
                        }
                    ],
                    "narration": "In a survey, one hundred twenty of two hundred guests are satisfied, so p hat is point six. The margin is one point nine six times point zero three four six, about point zero six eight."
                },
                {
                    "t": "formula",
                    "latex": "0.60 \\pm 0.068 \\Rightarrow (0.532,\\ 0.668)",
                    "label": "95 per cent interval",
                    "example": "Between 53.2 and 66.8 per cent satisfied",
                    "narration": "So we are ninety five per cent confident that between fifty three point two and sixty six point eight per cent of all guests are satisfied."
                },
                {
                    "t": "pitanje",
                    "question": "What does 95 per cent confidence mean?",
                    "options": [
                        "This interval has a 95 per cent chance of containing mu",
                        "About 95 per cent of intervals built this way capture the true parameter",
                        "The mean is 95 per cent of x bar",
                        "95 per cent of data lie in the interval"
                    ],
                    "correct": 1,
                    "explain": "The randomness is in the sampling. Over many samples, about 95 per cent of intervals capture the parameter.",
                    "narration": "What does ninety five per cent confidence really mean?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "p hat plus or minus z times root of p hat times 1 minus p hat over n",
                        "Confidence describes the method over many samples",
                        "100 per cent needs the whole population"
                    ],
                    "narration": "In short: the proportion interval uses p hat in its error, and ninety five per cent describes the method over many samples, never one fixed interval."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "chjkfo",
        question: 'Distinguish an estimator from an estimate, and a point estimate from an interval estimate.',
        answer: 'An estimator is a random variable (a rule) based on sample data; a specific computed value of it is an estimate.\nA point estimate is a single number (e.g. \\(\\bar{x}\\)); an interval estimate (confidence interval) gives a RANGE that reflects sampling variability.'
      },
      {
        id: "nkcz6m",
        question: 'What is the general structure of every confidence interval?',
        answer: '\\[ \\text{Point estimate} \\pm (\\text{Reliability factor})\\times(\\text{Standard error}) \\]\nThe reliability factor (a \\(z\\) or \\(t\\) value) depends on the chosen confidence level.'
      },
      {
        id: "4d7zq3",
        question: 'How is a 95% confidence level interpreted?',
        answer: 'In repeated sampling, about 95% of all the intervals constructed this way would contain the true parameter. A single specific interval either does or does not contain it — there is no probability attached to one realized interval. You can never be 100% confident.'
      },
      {
        id: "t8ro4l",
        question: 'Write the confidence interval for μ when σ is KNOWN.',
        answer: '\\[ \\bar{x} \\pm z_{\\alpha/2}\\,\\frac{\\sigma}{\\sqrt{n}} \\]\nValid when the population is normal (or \\(n\\) is large). The margin of error is \\( ME = z_{\\alpha/2}\\dfrac{\\sigma}{\\sqrt{n}} \\).'
      },
      {
        id: "wrns7g",
        question: 'Give the z reliability factors for 90%, 95% and 99% confidence.',
        answer: '• 90% → \\( z_{\\alpha/2} = 1.645 \\)\n• 95% → \\( z_{\\alpha/2} = 1.96 \\)\n• 99% → \\( z_{\\alpha/2} = 2.58 \\)'
      },
      {
        id: "rkyhs4",
        question: 'Write the confidence interval for μ when σ is UNKNOWN.',
        answer: '\\[ \\bar{x} \\pm t_{n-1,\\,\\alpha/2}\\,\\frac{s}{\\sqrt{n}} \\]\nWe replace \\(\\sigma\\) with the sample SD \\(s\\) and use the Student’s \\(t\\) distribution.'
      },
      {
        id: "e8u5pe",
        question: 'What is the Student’s t distribution and its degrees of freedom?',
        answer: 'A family of bell-shaped distributions, slightly wider than the normal, used when \\(\\sigma\\) is unknown. It has \\( df = n-1 \\) degrees of freedom; as \\(n\\) grows, \\(t\\) approaches the standard normal.'
      },
      {
        id: "lk2sxf",
        question: 'Why use the t distribution instead of z when σ is unknown?',
        answer: 'Replacing \\(\\sigma\\) with the sample \\(s\\) adds extra uncertainty (because \\(s\\) varies from sample to sample). The \\(t\\) distribution has heavier tails to account for it, giving a correctly wider interval.'
      },
      {
        id: "2orx6z",
        question: 'Write the confidence interval for a population proportion.',
        answer: '\\[ \\hat{p} \\pm z_{\\alpha/2}\\,\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}} \\]\nwhere \\( \\hat{p}=x/n \\). It uses the normal approximation, valid for large \\(n\\).'
      },
      {
        id: "ow3qlj",
        question: 'What is the margin of error, and how does it relate to interval width?',
        answer: 'The margin of error is the half-width: \\( ME = (\\text{reliability factor})\\times(\\text{standard error}) \\). The full interval width is \\( w = 2\\,ME \\).'
      },
      {
        id: "dqmdvw",
        question: 'What happens to the width of a confidence interval as n increases or confidence rises?',
        answer: 'Larger \\(n\\) → smaller standard error → NARROWER interval (more precise). Higher confidence level → larger reliability factor → WIDER interval. There is a trade-off between precision and confidence.'
      },
      {
        id: "3mkg21",
        question: 'What three things widen a confidence interval?',
        answer: '1. A higher confidence level (bigger \\(z\\) or \\(t\\)).\n2. A larger standard deviation / variability.\n3. A smaller sample size \\(n\\).'
      }
    ],

    quiz: [
      {
        id: "vm4aoe",
        question: 'A single-number estimate of a parameter is a:',
        options: ['Interval estimate', 'Point estimate', 'Confidence level', 'Reliability factor'],
        correct: 1
      },
      {
        id: "3kjlfu",
        question: 'Every confidence interval equals the point estimate plus or minus:',
        options: ['The variance', '(Reliability factor)(Standard error)', 'The sample size', 'The mean'],
        correct: 1
      },
      {
        id: "0pjkx5",
        question: 'For a 95% confidence interval (σ known), the z value is:',
        options: ['1.645', '1.96', '2.33', '2.58'],
        correct: 1
      },
      {
        id: "0jvu1c",
        question: 'When σ is unknown, the confidence interval for μ uses the:',
        options: ['z distribution', 'Student’s t distribution', 'Binomial distribution', 'Poisson distribution'],
        correct: 1
      },
      {
        id: "1aefqi",
        question: 'The degrees of freedom for a one-sample t interval are:',
        options: ['\\(n\\)', '\\(n-1\\)', '\\(n-2\\)', '\\(2n\\)'],
        correct: 1
      },
      {
        id: "ooujfa",
        question: 'The margin of error is the _______ of the confidence interval.',
        options: ['Full width', 'Half-width', 'Center', 'Standard deviation'],
        correct: 1
      },
      {
        id: "rgh3v8",
        question: 'As the sample size increases, a confidence interval becomes:',
        options: ['Wider', 'Narrower', 'Unchanged', 'Skewed'],
        correct: 1
      },
      {
        id: "15t107",
        question: 'Raising the confidence level from 90% to 99% makes the interval:',
        options: ['Narrower', 'Wider', 'Unchanged', 'Negative'],
        correct: 1
      },
      {
        id: "j3far8",
        question: 'The confidence interval for a proportion uses the standard error:',
        options: ['\\(\\sqrt{\\hat{p}(1-\\hat{p})/n}\\)', '\\(\\sigma/\\sqrt{n}\\)', '\\(s/\\sqrt{n}\\)', '\\(\\hat{p}/n\\)'],
        correct: 0
      },
      {
        id: "g2r96y",
        question: 'The width of a confidence interval equals:',
        options: ['\\(ME\\)', '\\(2\\,ME\\)', '\\(ME/2\\)', '\\(ME^2\\)'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "qk713d",
        sentence: 'A single number estimating a parameter is a _______ estimate.',
        answer: 'point'
      },
      {
        id: "micpht",
        sentence: 'A confidence interval = point estimate ± reliability factor × standard _______.',
        answer: 'error'
      },
      {
        id: "i8h2m1",
        sentence: 'For 95% confidence with σ known, the z value is _______.',
        answer: '1.96'
      },
      {
        id: "0x5hxc",
        sentence: 'When the population σ is unknown, we use the Student’s _______ distribution.',
        answer: 't'
      },
      {
        id: "wo3zl9",
        sentence: 'The t distribution has n minus _______ degrees of freedom.',
        answer: '1'
      },
      {
        id: "jykhq4",
        sentence: 'The half-width of a confidence interval is the margin of _______.',
        answer: 'error'
      },
      {
        id: "fhtixm",
        sentence: 'Increasing the sample size makes the interval _______.',
        answer: 'narrower'
      },
      {
        id: "6wkd1u",
        sentence: 'A higher confidence level makes the interval _______.',
        answer: 'wider'
      }
    ],

    learn: {
      id: "gz8pfq",
      content:
        '<h3>Confidence Interval Estimation</h3>' +
        '<p>K1 ended with the sampling distribution — the realisation that one sample’s \\(\\bar{x}\\) is just one draw from a distribution centred on \\(\\mu\\). Confidence intervals turn that insight into a practical tool: instead of reporting a single guess, we report a <strong>range</strong> that honestly admits sampling uncertainty. This is <strong>estimation</strong>, the first half of inference.</p>' +

        '<h4>Point vs. interval estimate</h4>' +
        '<p>A <strong>point estimate</strong> like \\(\\bar{x}\\) is a single best guess for \\(\\mu\\) — simple, but it is almost certainly a little off, and it says nothing about <em>how</em> off it might be. A <strong>confidence interval</strong> surrounds the point estimate with a margin, and every interval ever built has the same three-part shape:</p>' +
        '<div class="formula-box">\\[ \\text{Point estimate} \\pm \\underbrace{(\\text{reliability factor})}_{z \\text{ or } t}\\times\\underbrace{(\\text{standard error})}_{\\text{sampling variability}} \\]</div>' +
        '<p>The <strong>reliability factor</strong> (a \\(z\\) or \\(t\\) value) is set by how confident you want to be; the <strong>standard error</strong> is the sampling variability from K1. Together they form the <strong>margin of error</strong> — the half-width of the interval.</p>' +

        '<h4>Interval for the mean: z when σ known, t when unknown</h4>' +
        '<div class="formula-box">\\[ \\sigma \\text{ known:}\\quad \\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}, \\qquad \\sigma \\text{ unknown:}\\quad \\bar{x} \\pm t_{n-1,\\alpha/2}\\frac{s}{\\sqrt{n}} \\]</div>' +
        '<p>In practice we almost never know the population \\(\\sigma\\), so we estimate it with the sample \\(s\\) — and that substitution adds extra uncertainty, because \\(s\\) itself wobbles from sample to sample. The <strong>Student’s t</strong> distribution (\\(df=n-1\\)) absorbs that with slightly <strong>heavier tails</strong>, giving a correctly wider interval; as \\(n\\) grows, \\(t\\) converges to \\(z\\). Common z factors: 90% → 1.645, 95% → 1.96, 99% → 2.58.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — 95% interval for μ (σ known)</h4>' +
        '<p>\\( \\bar{x}=75 \\) minutes, \\( \\sigma=20 \\), \\( n=64 \\). The standard error is \\( 20/\\sqrt{64}=2.5 \\):</p>' +
        '<div class="formula-box">\\[ ME = 1.96\\times 2.5 = 4.9 \\;\\Rightarrow\\; 75 \\pm 4.9 = (70.1,\\ 79.9) \\]</div>' +
        '<p>With 95% confidence, the true mean shopping time lies between 70.1 and 79.9 minutes.</p>' +
        '</div>' +

        '<h4>Precision vs. confidence — the central trade-off</h4>' +
        '<p>The interval <strong>width</strong> is \\( w = 2\\,ME \\), and three forces widen it: a <strong>higher confidence level</strong> (bigger \\(z\\)/\\(t\\)), <strong>more variability</strong> (bigger \\(\\sigma\\)/\\(s\\)), and a <strong>smaller sample</strong> (\\(\\sqrt{n}\\) in the denominator). You cannot have it all: demanding 99% confidence buys certainty at the cost of a vaguer (wider) interval. The only way to be both more confident <em>and</em> more precise is to collect more data.</p>' +

        '<div class="tip-box">' +
        '<h4>Interval for a proportion</h4>' +
        '<p>For a population proportion, the point estimate is \\( \\hat{p}=x/n \\) and the standard error uses \\(\\hat{p}\\) itself:</p>' +
        '<div class="formula-box">\\[ \\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}} \\]</div>' +
        '<p>It relies on the normal approximation, so it needs a reasonably large \\(n\\).</p>' +
        '</div>' +

        '<div class="warning-box">' +
        '<h4><i class="fas fa-exclamation-triangle"></i> What 95% confidence does and doesn’t mean</h4>' +
        '<p>It means that <strong>over many repeated samples, about 95% of the intervals</strong> built this way would capture the true parameter. It does <strong>not</strong> mean a single realised interval has a 95% probability of containing \\(\\mu\\) — that interval either does or doesn’t; the randomness was in the sampling, not in the fixed parameter. And you can never be 100% confident without measuring the whole population.</p>' +
        '</div>' +

        '<p class="highlight">Confidence interval = best guess ± (how sure you want to be) × (how noisy the data are). Narrow it by collecting more data, not by lowering your confidence.</p>',
      image: null
    }
  },

  hypothesisTesting: {
    id: "gys9a3",
    name: 'Hypothesis Testing (Single Population)',
    icon: 'fa-scale-balanced',
    color: '#8b5cf6',
    shorts: [
        {
            "id": "ht-hypotheses",
            "title": "Null and alternative hypotheses in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Hypothesis testing",
                    "subtitle": "Putting a claim on trial",
                    "narration": "Confidence intervals estimate. Hypothesis tests decide."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Null H0",
                        "title": "Status quo",
                        "text": "No effect. Always contains an equality: equals, at most, or at least."
                    },
                    "right": {
                        "label": "Alternative H1",
                        "title": "The opposite",
                        "text": "Not equal, greater, or less. Usually what the researcher hopes to show."
                    },
                    "narration": "The null hypothesis is the status quo claim and always contains an equality. The alternative is its opposite, usually what the researcher hopes to show."
                },
                {
                    "t": "prizor",
                    "pozadina": "ucionica",
                    "naslov": "Courtroom logic",
                    "tekst": "We assume H0 is true, like innocent until proven guilty, and ask if the data are too unlikely.",
                    "likovi": [
                        {
                            "lik": "sudac",
                            "poza": "sjedi",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "ugovor",
                            "natpis": "H0 ON TRIAL"
                        }
                    ],
                    "narration": "The logic is a courtroom. We assume the null is true, like innocent until proven guilty, and ask whether the data are too unlikely to believe it."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Only two verdicts",
                    "items": [
                        "Reject H0: strong evidence for H1",
                        "Fail to reject H0: insufficient evidence",
                        "We never accept or prove H0"
                    ],
                    "narration": "So there are only two verdicts: reject the null, or fail to reject it. Not guilty is not the same as proven innocent."
                },
                {
                    "t": "pitanje",
                    "question": "The data are weak. What do you conclude?",
                    "options": [
                        "H0 is true",
                        "Fail to reject H0",
                        "Accept H0",
                        "H1 is false"
                    ],
                    "correct": 1,
                    "explain": "Failing to reject means the evidence was insufficient, not that H0 is true.",
                    "narration": "The evidence is weak. What is the correct conclusion?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "H0 is the status quo with an equality",
                        "H1 is the opposite claim",
                        "Reject or fail to reject, never accept"
                    ],
                    "narration": "To sum up: H zero is the status quo, H one is the opposite, and we only reject or fail to reject."
                }
            ]
        },
        {
            "id": "ht-errors",
            "title": "Type I and Type II errors in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Two ways to be wrong",
                    "subtitle": "Type I and Type II errors",
                    "narration": "Every test can make two kinds of mistakes."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Type I",
                        "title": "False alarm",
                        "text": "Rejecting a true H0. Probability is alpha, chosen in advance."
                    },
                    "right": {
                        "label": "Type II",
                        "title": "Missed detection",
                        "text": "Failing to reject a false H0. Probability is beta; power is 1 minus beta."
                    },
                    "narration": "A Type one error rejects a true null, a false alarm, with probability alpha. A Type two error misses a false null, with probability beta. Power is one minus beta."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Smoke alarm",
                    "tekst": "A smoke alarm that rings with no fire is Type I; silence during a fire is Type II.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "mase",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "zgrada",
                            "natpis": "HOTEL ALARM"
                        }
                    ],
                    "narration": "Think of a hotel smoke alarm. Ringing with no fire is a Type one error. Staying silent during a real fire is a Type two error."
                },
                {
                    "t": "nabrajanje",
                    "heading": "The trade-off",
                    "items": [
                        "Smaller alpha means larger beta, for fixed n",
                        "Typical alpha values: 0.01, 0.05, 0.10",
                        "Lower both only with a larger sample"
                    ],
                    "narration": "The two trade off. For a fixed sample, shrinking alpha raises beta. The only way to lower both at once is a larger sample."
                },
                {
                    "t": "pitanje",
                    "question": "What is the probability of a Type I error?",
                    "options": [
                        "Beta",
                        "Alpha, the significance level",
                        "1 minus alpha",
                        "The p-value"
                    ],
                    "correct": 1,
                    "explain": "Alpha is the chosen probability of rejecting a true null hypothesis.",
                    "narration": "What is the probability of a Type one error?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Type I: reject a true H0, probability alpha",
                        "Type II: miss a false H0, probability beta",
                        "Power equals 1 minus beta"
                    ],
                    "narration": "Remember: Type one is alpha, Type two is beta, and power is one minus beta."
                }
            ]
        },
        {
            "id": "ht-test-statistic",
            "title": "Test statistic and decision in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Test statistic",
                    "subtitle": "How many standard errors from H0?",
                    "narration": "A test statistic is a z-score built around the null."
                },
                {
                    "t": "formula",
                    "latex": "z = \\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}",
                    "label": "z test: sigma known",
                    "example": "With sigma unknown use t with n minus 1 degrees of freedom",
                    "narration": "The test statistic measures how far x bar sits from the hypothesised mean, in standard errors. If sigma is unknown, use t with n minus one degrees of freedom."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Choose the tail first",
                    "items": [
                        "Different: two-tailed, alpha split on both sides",
                        "Greater or increased: right tail",
                        "Less or decreased: left tail"
                    ],
                    "narration": "The tail follows the question. Different means two tails, greater means right tail, less means left tail. Decide this before seeing the data."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Right-tailed example",
                    "tekst": "H0: mu at most 25. x bar 26.4, sigma 6, n 40, alpha 0.01.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "radi",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "z = 1.48"
                        }
                    ],
                    "narration": "Test mu at most twenty five against greater. We have x bar twenty six point four, sigma six, n forty. The standard error is about point nine four nine, so z is one point four over that, which is one point four eight."
                },
                {
                    "t": "formula",
                    "latex": "1.48 \\lt 2.33 \\Rightarrow \\text{fail to reject } H_0",
                    "label": "Decision at alpha 0.01",
                    "example": "Critical value z 0.01 is 2.33",
                    "narration": "The critical value at one per cent is two point three three. Since one point four eight is smaller, we fail to reject. Not enough evidence that mu exceeds twenty five."
                },
                {
                    "t": "pitanje",
                    "question": "z is 1.48 and the right-tail critical value is 2.33. Decision?",
                    "options": [
                        "Reject H0",
                        "Fail to reject H0",
                        "Accept H1",
                        "Increase alpha"
                    ],
                    "correct": 1,
                    "explain": "The statistic does not reach the critical value, so the evidence is insufficient.",
                    "narration": "The statistic is one point four eight and the critical value is two point three three. What is the decision?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Test statistic counts standard errors from mu 0",
                        "Tail follows the wording of H1",
                        "Reject only if beyond the critical value"
                    ],
                    "narration": "So: count standard errors from the hypothesised mean, pick the tail from the wording, and reject only beyond the critical value."
                }
            ]
        },
        {
            "id": "ht-p-value",
            "title": "The p-value in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The p-value",
                    "subtitle": "Two rules, one verdict",
                    "narration": "Critical value or p-value: they always agree."
                },
                {
                    "t": "pojam",
                    "term": "p-value",
                    "def": "The probability of a result at least as extreme as observed, assuming H0 is true.",
                    "narration": "The p-value is the probability of a result at least as extreme as the one observed, assuming the null hypothesis is true."
                },
                {
                    "t": "formula",
                    "latex": "p \\lt \\alpha \\Rightarrow \\text{reject } H_0",
                    "label": "p-value rule",
                    "example": "p 0.03 with alpha 0.05: reject; p 0.08: fail to reject",
                    "narration": "If p is less than alpha, reject the null. A p of point oh three with alpha point oh five rejects. A p of point oh eight does not."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Proportion test",
                    "tekst": "For a proportion, the standard error uses the hypothesised P0, not p hat.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "P0"
                        }
                    ],
                    "narration": "For a proportion test, z is p hat minus P zero, divided by the root of P zero times one minus P zero over n. The error uses the hypothesised value."
                },
                {
                    "t": "pitanje",
                    "question": "A small p-value means which of these?",
                    "options": [
                        "H0 has a small probability of being true",
                        "The data would be surprising if H0 were true",
                        "H1 is proven",
                        "The sample is too small"
                    ],
                    "correct": 1,
                    "explain": "It is evidence against H0, not the probability that H0 is true.",
                    "narration": "What does a small p-value tell you?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Small p means data surprising under H0",
                        "Reject when p is below alpha",
                        "p-value is not the probability H0 is true"
                    ],
                    "narration": "In short: a small p means surprising data under the null, we reject when p is below alpha, and p is not the probability that the null is true."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "4a54o8",
        question: 'What is a statistical hypothesis, and what are H0 and H1?',
        answer: 'A hypothesis is a claim about a population parameter. The NULL hypothesis \\(H_0\\) is the status quo (always contains \\(=,\\ \\le,\\ \\ge\\)); the ALTERNATIVE \\(H_1\\) is its opposite (\\(\\ne,\\ <,\\ >\\)) and is what the researcher tries to support.'
      },
      {
        id: "gfhm94",
        question: 'How do we treat the null hypothesis (the logic of testing)?',
        answer: 'We assume \\(H_0\\) is true and look for evidence against it — “innocent until proven guilty”. We either REJECT \\(H_0\\) (strong evidence for \\(H_1\\)) or FAIL TO REJECT it (insufficient evidence); we never “prove” \\(H_0\\).'
      },
      {
        id: "hbaw7b",
        question: 'Define the level of significance α.',
        answer: 'The probability of rejecting a true null hypothesis — the size of the rejection region. It is chosen in advance (typically 0.01, 0.05 or 0.10) and supplies the critical value(s).'
      },
      {
        id: "kblbg9",
        question: 'Define Type I and Type II errors.',
        answer: '• Type I error: rejecting a TRUE \\(H_0\\); its probability is \\(\\alpha\\) (considered serious).\n• Type II error: failing to reject a FALSE \\(H_0\\); its probability is \\(\\beta\\).\nThe power of a test is \\(1-\\beta\\).'
      },
      {
        id: "d6ls92",
        question: 'Write the test statistic for a mean when σ is known.',
        answer: '\\[ z = \\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}} \\]\nReject \\(H_0\\) if \\(z\\) falls in the rejection region defined by the critical value(s).'
      },
      {
        id: "najvre",
        question: 'Write the test statistic for a mean when σ is unknown.',
        answer: '\\[ t = \\frac{\\bar{x}-\\mu_0}{s/\\sqrt{n}} \\quad (df=n-1) \\]\nUse the Student’s t distribution with the sample standard deviation \\(s\\).'
      },
      {
        id: "dx575c",
        question: 'How do one-tailed and two-tailed tests differ?',
        answer: 'A two-tailed test (\\(H_1:\\mu\\ne\\mu_0\\)) splits \\(\\alpha\\) into both tails. A one-tailed test puts all of \\(\\alpha\\) in one tail: right tail for \\(H_1:\\mu>\\mu_0\\), left tail for \\(H_1:\\mu<\\mu_0\\).'
      },
      {
        id: "11vrtm",
        question: 'What is the p-value, and the decision rule based on it?',
        answer: 'The p-value is the probability of a test statistic at least as extreme as the observed one, ASSUMING \\(H_0\\) is true (the smallest \\(\\alpha\\) at which \\(H_0\\) is rejected). Rule: if \\( p < \\alpha \\) reject \\(H_0\\); if \\( p \\ge \\alpha \\) do not reject.'
      },
      {
        id: "ziw9eb",
        question: 'Write the test statistic for a population proportion.',
        answer: '\\[ z = \\frac{\\hat{p}-P_0}{\\sqrt{P_0(1-P_0)/n}} \\]\nwhere \\( \\hat{p}=x/n \\). Valid for large samples (normal approximation).'
      },
      {
        id: "b33t04",
        question: 'What are the two equivalent decision rules in hypothesis testing?',
        answer: '1. Critical-value rule: reject \\(H_0\\) if the test statistic falls beyond the critical value.\n2. p-value rule: reject \\(H_0\\) if \\( p < \\alpha \\).\nBoth always lead to the same conclusion.'
      },
      {
        id: "kvndoo",
        question: 'Which error does decreasing α reduce, and at what cost?',
        answer: 'A smaller \\(\\alpha\\) reduces the chance of a Type I error (rejecting a true \\(H_0\\)), but — holding \\(n\\) fixed — it raises \\(\\beta\\), the chance of a Type II error, lowering the power \\(1-\\beta\\).'
      }
    ],

    quiz: [
      {
        id: "5jbb6t",
        question: 'The null hypothesis H0 always contains:',
        options: ['Only \\(\\ne\\)', 'An equality (\\(=,\\le,\\ge\\))', 'Only \\(<\\)', 'No parameter'],
        correct: 1
      },
      {
        id: "v255g7",
        question: 'Rejecting a TRUE null hypothesis is a:',
        options: ['Type II error', 'Type I error', 'Correct decision', 'p-value'],
        correct: 1
      },
      {
        id: "gops8u",
        question: 'The probability of a Type I error equals:',
        options: ['\\(\\beta\\)', '\\(\\alpha\\)', '\\(1-\\beta\\)', 'the p-value'],
        correct: 1
      },
      {
        id: "xnueav",
        question: 'Failing to reject a FALSE null hypothesis is a:',
        options: ['Type I error', 'Type II error', 'Correct decision', 'Critical value'],
        correct: 1
      },
      {
        id: "h5n0db",
        question: 'The power of a test equals:',
        options: ['\\(\\alpha\\)', '\\(\\beta\\)', '\\(1-\\beta\\)', '\\(1-\\alpha\\)'],
        correct: 2
      },
      {
        id: "ikgmbb",
        question: 'When σ is unknown, the test statistic for a mean follows the:',
        options: ['z distribution', 't distribution', 'binomial distribution', 'F distribution'],
        correct: 1
      },
      {
        id: "xy7jh9",
        question: 'Using the p-value, we reject H0 when:',
        options: ['\\(p \\ge \\alpha\\)', '\\(p < \\alpha\\)', '\\(p = 1\\)', '\\(p > 0.5\\)'],
        correct: 1
      },
      {
        id: "x8kny1",
        question: 'A test of \\(H_1:\\mu \\ne \\mu_0\\) is:',
        options: ['Right-tailed', 'Left-tailed', 'Two-tailed', 'Not a valid test'],
        correct: 2
      },
      {
        id: "901pp4",
        question: 'The test statistic \\(z=(\\bar{x}-\\mu_0)/(\\sigma/\\sqrt{n})\\) is used when σ is:',
        options: ['Unknown', 'Known', 'Zero', 'Negative'],
        correct: 1
      },
      {
        id: "ws1ejz",
        question: 'The significance level α is chosen:',
        options: ['After seeing the data', 'In advance by the researcher', 'Always 0.5', 'By the sample size'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "blx2ez",
        sentence: 'The status-quo claim being tested is the _______ hypothesis.',
        answer: 'null'
      },
      {
        id: "mlrzqw",
        sentence: 'The probability of a Type I error is denoted by _______.',
        answer: 'alpha',
        hint: 'The Greek letter \\(\\alpha\\).'
      },
      {
        id: "xjotrp",
        sentence: 'Rejecting a true null hypothesis is a Type _______ error.',
        answer: 'I'
      },
      {
        id: "m8bl3d",
        sentence: 'Failing to reject a false null hypothesis is a Type _______ error.',
        answer: 'II'
      },
      {
        id: "txu7bl",
        sentence: 'The power of a test equals 1 minus _______.',
        answer: 'beta',
        hint: 'The Greek letter \\(\\beta\\).'
      },
      {
        id: "gv7k57",
        sentence: 'When σ is unknown, the test of a mean uses the _______ distribution.',
        answer: 't'
      },
      {
        id: "cu81no",
        sentence: 'Using the p-value, reject H0 when p is less than _______.',
        answer: 'alpha'
      },
      {
        id: "ojmki3",
        sentence: 'A test with H1 using “≠” is a _______-tailed test.',
        answer: 'two'
      }
    ],

    learn: {
      id: "njykia",
      content:
        '<h3>Hypothesis Testing (Single Population)</h3>' +
        '<p>Confidence intervals <em>estimate</em> a parameter; hypothesis tests <strong>decide</strong> between two competing claims about it. This is the second half of inference, and the engine is identical — the same standard error from K1 — but now the question is yes/no: is there enough evidence to overturn the status quo?</p>' +

        '<h4>The two hypotheses</h4>' +
        '<p>Every test pits two statements against each other:</p>' +
        '<ul>' +
        '<li>The <strong>null hypothesis</strong> \\(H_0\\) is the status quo / “no effect” claim. It always contains an equality (\\(=,\\le,\\ge\\)) and is the statement we put on trial.</li>' +
        '<li>The <strong>alternative</strong> \\(H_1\\) is its opposite (\\(\\ne,<,>\\)) — usually what the researcher actually hopes to show.</li>' +
        '</ul>' +
        '<p>The logic is a courtroom: <strong>“innocent until proven guilty.”</strong> We <em>assume</em> \\(H_0\\) is true and ask whether the data are too unlikely under that assumption to believe. So we only ever <strong>reject \\(H_0\\)</strong> (strong evidence for \\(H_1\\)) or <strong>fail to reject</strong> it (insufficient evidence) — we never “accept” or “prove” \\(H_0\\), just as a verdict of “not guilty” is not “proven innocent.”</p>' +

        '<h4>Two ways to be wrong</h4>' +
        '<ul>' +
        '<li><strong>Type I error</strong> — rejecting a <em>true</em> \\(H_0\\) (a false alarm). Its probability is the <strong>significance level \\(\\alpha\\)</strong>, chosen in advance (typically 0.01, 0.05, 0.10).</li>' +
        '<li><strong>Type II error</strong> — failing to reject a <em>false</em> \\(H_0\\) (a missed detection). Its probability is \\(\\beta\\); the test’s <strong>power</strong> is \\(1-\\beta\\).</li>' +
        '</ul>' +
        '<p>The two trade off: shrinking \\(\\alpha\\) (fewer false alarms) raises \\(\\beta\\) (more misses) for a fixed \\(n\\). The only way to lower both at once is a larger sample.</p>' +

        '<h4>Test statistic — how many standard errors from H₀?</h4>' +
        '<p>The test statistic measures how far the observed \\(\\bar{x}\\) sits from the hypothesised \\(\\mu_0\\), in standard-error units (exactly a Z-score built around the null):</p>' +
        '<div class="formula-box">\\[ \\sigma \\text{ known:}\\quad z=\\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}, \\qquad \\sigma \\text{ unknown:}\\quad t=\\frac{\\bar{x}-\\mu_0}{s/\\sqrt{n}}\\ (df=n-1) \\]</div>' +
        '<p>The <strong>tail</strong> follows the question: “different” → two-tailed (split \\(\\alpha\\) both sides); “greater/increased” → right tail; “less/decreased” → left tail.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — right-tailed z test</h4>' +
        '<p>\\(H_0:\\mu\\le 25\\) vs. \\(H_1:\\mu>25\\); \\(\\bar{x}=26.4\\), \\(\\sigma=6\\), \\(n=40\\), \\(\\alpha=0.01\\).</p>' +
        '<div class="formula-box">\\[ z=\\frac{26.4-25}{6/\\sqrt{40}}=\\frac{1.4}{0.949}=1.48 \\]</div>' +
        '<p>The critical value is \\(z_{0.01}=2.33\\). Since \\(1.48<2.33\\) (and \\(p=0.069>0.01\\)), we <strong>fail to reject</strong> \\(H_0\\): not enough evidence that \\(\\mu>25\\).</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Two equivalent decision rules</h4>' +
        '<p><strong>Critical-value rule:</strong> reject \\(H_0\\) if the test statistic falls beyond the critical value. <strong>p-value rule:</strong> reject if \\( p<\\alpha \\), where the <strong>p-value</strong> is the probability of a result at least as extreme as observed <em>assuming \\(H_0\\) is true</em>. They always agree. For a proportion the statistic is \\( z=\\dfrac{\\hat{p}-P_0}{\\sqrt{P_0(1-P_0)/n}} \\) (note the standard error uses the <em>hypothesised</em> \\(P_0\\)).</p>' +
        '</div>' +

        '<div class="warning-box">' +
        '<h4><i class="fas fa-exclamation-triangle"></i> Common pitfalls</h4>' +
        '<p>• “Fail to reject \\(H_0\\)” is <strong>not</strong> “\\(H_0\\) is true” — only that evidence was insufficient.</p>' +
        '<p>• A small <strong>p-value</strong> is evidence against \\(H_0\\); it is <strong>not</strong> the probability that \\(H_0\\) is true.</p>' +
        '<p>• Decide the <strong>tail and \\(\\alpha\\) before</strong> seeing the data — choosing them afterwards to get significance invalidates the test.</p>' +
        '</div>' +

        '<p class="highlight">A hypothesis test asks one question: are the data too surprising to keep believing \\(H_0\\)? If \\(p<\\alpha\\) (or the statistic beats the critical value), yes — reject.</p>',
      image: null
    }
  },

  regression: {
    id: "8gbplh",
    name: 'Regression Analysis',
    icon: 'fa-chart-line',
    color: '#10b981',
    shorts: [
        {
            "id": "reg-model-least-squares",
            "title": "Least squares in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Regression",
                    "subtitle": "Fitting the best line",
                    "narration": "Does advertising drive sales? Regression fits a line to find out and to predict."
                },
                {
                    "t": "nabrajanje",
                    "heading": "The model",
                    "items": [
                        "Y is the dependent variable we explain",
                        "X is the independent, explanatory variable",
                        "Error term epsilon: no data sit exactly on a line"
                    ],
                    "narration": "The dependent variable Y is what we explain. The independent variable X is the driver. The error term admits that real data never sit exactly on a line."
                },
                {
                    "t": "formula",
                    "latex": "\\hat{y} = b_0 + b_1 x",
                    "label": "Estimated regression line",
                    "example": "b 1 is the slope; b 0 is the intercept",
                    "narration": "From a sample we estimate the line y hat equals b zero plus b one x."
                },
                {
                    "t": "pojam",
                    "term": "Least squares",
                    "def": "Picks the line that minimises the sum of squared residuals, the vertical gaps between y and y hat.",
                    "narration": "Least squares picks the line that minimises the sum of squared residuals, the vertical gaps between actual and fitted values. Squaring stops positives and negatives cancelling."
                },
                {
                    "t": "pitanje",
                    "question": "Why are residuals squared?",
                    "options": [
                        "To make them smaller",
                        "So positives and negatives do not cancel and big misses count more",
                        "To remove the intercept",
                        "It is only a convention"
                    ],
                    "correct": 1,
                    "explain": "Squaring prevents cancelling and penalises large misses more.",
                    "narration": "Why does least squares square the residuals?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Y is explained by X",
                        "Least squares minimises squared residuals",
                        "The line is y hat equals b0 plus b1 x"
                    ],
                    "narration": "To sum up: Y is explained by X, and least squares picks the line with the smallest sum of squared residuals."
                }
            ]
        },
        {
            "id": "reg-slope-intercept",
            "title": "Slope and intercept in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Slope and intercept",
                    "subtitle": "Reading the fitted line",
                    "narration": "Interpretation is everything."
                },
                {
                    "t": "formula",
                    "latex": "b_1 = \\frac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sum (x_i-\\bar{x})^2}",
                    "label": "Slope",
                    "example": "b 0 equals y bar minus b 1 times x bar",
                    "narration": "The slope is the sum of cross-deviations divided by the sum of squared x deviations. The intercept is y bar minus the slope times x bar."
                },
                {
                    "t": "formula",
                    "latex": "b_1 = \\frac{-720}{1800} = -0.4",
                    "label": "Worked slope",
                    "example": "b 0 = 12 - (-0.4)(40) = 28",
                    "narration": "With a cross-product sum of minus seven twenty and eighteen hundred for x, the slope is minus point four. The intercept is twelve plus sixteen, which is twenty eight."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Predicting",
                    "tekst": "The line is y hat equals 28 minus 0.4 x. At x of 30, prediction is 16.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "pokazuje",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "28 - 0.4x"
                        }
                    ],
                    "narration": "The fitted line is y hat equals twenty eight minus point four x. At x equals thirty, the prediction is twenty eight minus twelve, which is sixteen."
                },
                {
                    "t": "pitanje",
                    "question": "In y hat = 28 - 0.4x, what does the slope mean?",
                    "options": [
                        "Y is 28 when x is 1",
                        "Each one-unit rise in X lowers predicted Y by 0.4",
                        "X falls 0.4 per unit of Y",
                        "Y always equals 0.4"
                    ],
                    "correct": 1,
                    "explain": "The slope is the change in average Y per one-unit rise in X.",
                    "narration": "What does the slope minus point four tell us?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Slope: change in average Y per unit of X",
                        "Intercept: average Y when X is 0",
                        "The line passes through x bar and y bar"
                    ],
                    "narration": "Remember: the slope is the change in Y per unit of X, the intercept matters only if X zero is realistic, and the line passes through the means."
                }
            ]
        },
        {
            "id": "reg-r-squared",
            "title": "R squared in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "R squared",
                    "subtitle": "How good is the line?",
                    "narration": "One number says how much of Y the line explains."
                },
                {
                    "t": "formula",
                    "latex": "SST = SSR + SSE",
                    "label": "Splitting the variation",
                    "example": "Total equals explained plus unexplained",
                    "narration": "Total variation splits into the part the line explains, and the part it leaves as error."
                },
                {
                    "t": "formula",
                    "latex": "R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}",
                    "label": "Coefficient of determination",
                    "example": "SSR = 0.16 x 1800 = 288; R squared = 288 / 500 = 0.576",
                    "narration": "R squared is explained over total. With an SSR of two eighty eight and a total of five hundred, R squared is point five seven six."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Reading R squared",
                    "tekst": "57.6 per cent of the variation in Y is explained by X.",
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
                            "natpis": "R2 = 0.576"
                        }
                    ],
                    "narration": "So fifty seven point six per cent of the variation in Y is explained by X. The rest is left as error."
                },
                {
                    "t": "pitanje",
                    "question": "SST is 500 and SSR is 288. What is SSE?",
                    "options": [
                        "212",
                        "788",
                        "288",
                        "0.576"
                    ],
                    "correct": 0,
                    "explain": "SSE equals SST minus SSR, which is 500 minus 288, or 212.",
                    "narration": "S S T is five hundred and S S R is two eighty eight. What is S S E?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "SST equals SSR plus SSE",
                        "R squared is the explained share, 0 to 1",
                        "Divide SSE by n minus 2 for error variance"
                    ],
                    "narration": "So: S S T is S S R plus S S E, R squared is the explained share, and error variance divides S S E by n minus two."
                }
            ]
        },
        {
            "id": "reg-significance-pitfalls",
            "title": "Significance and pitfalls in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Is it significant?",
                    "subtitle": "And what regression cannot tell you",
                    "narration": "A slope can be nonzero by pure chance."
                },
                {
                    "t": "formula",
                    "latex": "t = \\frac{b_1-\\beta_1}{s_{b_1}}",
                    "label": "t test for the slope",
                    "example": "H0: beta 1 equals 0; df equals n minus 2; F equals t squared",
                    "narration": "Test that beta one is zero, meaning no linear relationship, with a t statistic and n minus two degrees of freedom. The F test gives the same verdict, since F equals t squared."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Advertising and sales",
                    "tekst": "A high R squared shows a strong linear fit, not that advertising causes sales.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "ADS VS SALES"
                        }
                    ],
                    "narration": "A hotel finds that advertising and sales move together. A high R squared shows a strong linear fit, but never proves that advertising causes sales."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Common pitfalls",
                    "items": [
                        "Correlation is not causation",
                        "Do not extrapolate far outside observed X",
                        "R squared measures linear fit only"
                    ],
                    "narration": "Watch out for three pitfalls. Correlation is not causation. Do not extrapolate far beyond the observed X values. And R squared measures only linear fit."
                },
                {
                    "t": "pitanje",
                    "question": "In simple regression, how are F and t related?",
                    "options": [
                        "F equals t squared",
                        "F equals t",
                        "F equals 1 over t",
                        "They are unrelated"
                    ],
                    "correct": 0,
                    "explain": "The F test and t test for the slope always reach the same verdict because F equals t squared.",
                    "narration": "In simple regression, how are F and t related?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Test H0: beta 1 equals 0 with t, df n minus 2",
                        "F equals t squared",
                        "Fit never proves causation"
                    ],
                    "narration": "To sum up: test the slope with t on n minus two degrees of freedom, F is t squared, and a good fit never proves causation."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "niewgh",
        question: 'What is the purpose of regression analysis?',
        answer: 'To model the relationship between variables — to PREDICT a dependent variable \\(Y\\) from one or more independent variables \\(X\\), and to EXPLAIN how changes in \\(X\\) affect \\(Y\\).'
      },
      {
        id: "ibdn8q",
        question: 'Write the population and estimated simple linear regression models.',
        answer: 'Population: \\( Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i \\) (with random error \\(\\varepsilon\\)).\nEstimated: \\( \\hat{y}_i = b_0 + b_1 x_i \\), where \\(b_0,b_1\\) estimate \\(\\beta_0,\\beta_1\\).'
      },
      {
        id: "utkow4",
        question: 'Which variable is dependent and which is independent?',
        answer: 'The DEPENDENT variable \\(Y\\) is the one we explain/predict (endogenous). The INDEPENDENT variable \\(X\\) is the explanatory one (exogenous). Changes in \\(Y\\) are assumed to be caused by changes in \\(X\\).'
      },
      {
        id: "ka2fvy",
        question: 'What does the method of least squares do?',
        answer: 'It chooses \\(b_0\\) and \\(b_1\\) to MINIMIZE the sum of squared residuals (errors):\n\\[ \\min \\sum (y_i-\\hat{y}_i)^2 = \\min \\;SSE \\]'
      },
      {
        id: "zujpzf",
        question: 'Write the least-squares slope and intercept.',
        answer: '\\[ b_1 = \\frac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sum (x_i-\\bar{x})^2}, \\qquad b_0 = \\bar{y} - b_1\\bar{x} \\]\nThe line always passes through the point \\((\\bar{x},\\bar{y})\\).'
      },
      {
        id: "5o1p4n",
        question: 'How do you interpret the slope b1 and intercept b0?',
        answer: '\\(b_1\\): the estimated change in the average value of \\(Y\\) for a one-unit increase in \\(X\\).\n\\(b_0\\): the estimated average value of \\(Y\\) when \\(X=0\\) (meaningful only if \\(X=0\\) is within the data range).'
      },
      {
        id: "wlnvkj",
        question: 'Decompose total variation: write SST, SSR and SSE.',
        answer: '\\[ SST = SSR + SSE \\]\n\\( SST=\\sum(y_i-\\bar{y})^2 \\) (total), \\( SSR=\\sum(\\hat{y}_i-\\bar{y})^2 \\) (explained), \\( SSE=\\sum(y_i-\\hat{y}_i)^2 \\) (unexplained / error).'
      },
      {
        id: "kfzg3v",
        question: 'Define the coefficient of determination R².',
        answer: '\\[ R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}, \\qquad 0 \\le R^2 \\le 1 \\]\nIt is the proportion of the variation in \\(Y\\) explained by \\(X\\) (and equals \\(r^2\\) in simple regression).'
      },
      {
        id: "8b208h",
        question: 'How do you estimate the model error variance?',
        answer: '\\[ s_e^2 = \\frac{SSE}{n-2} \\]\nWe divide by \\(n-2\\) because two parameters (\\(b_0\\) and \\(b_1\\)) were estimated. \\(s_e\\) is the standard error of the estimate.'
      },
      {
        id: "4jeypi",
        question: 'How do you test whether a linear relationship exists (slope test)?',
        answer: 'Test \\(H_0:\\beta_1=0\\) (no linear relationship) vs. \\(H_1:\\beta_1\\ne 0\\) using\n\\[ t=\\frac{b_1-\\beta_1}{s_{b_1}} \\quad (df=n-2) \\]\nReject \\(H_0\\) if \\(|t|\\) exceeds the critical value — then the relationship is significant.'
      },
      {
        id: "pll57j",
        question: 'What is the relationship between the t and F statistics in simple regression?',
        answer: 'For simple (one-predictor) regression the F statistic equals the square of the slope t statistic: \\( F = t^2 \\). Both test the same hypothesis \\( \\beta_1=0 \\) and give the same conclusion.'
      },
      {
        id: "xma2bw",
        question: 'What are the key assumptions of the linear regression model?',
        answer: 'Linearity (Y is linear in X plus error); errors independent of X; errors have mean 0 and constant variance \\(\\sigma^2\\) (homoscedasticity); and errors are uncorrelated with each other.'
      }
    ],

    quiz: [
      {
        id: "sm2d9q",
        question: 'In regression, the variable we predict is the:',
        options: ['Independent variable', 'Dependent variable', 'Residual', 'Slope'],
        correct: 1
      },
      {
        id: "xe1dhx",
        question: 'The least-squares method minimizes:',
        options: ['\\(SSR\\)', '\\(\\sum (y_i-\\hat{y}_i)^2\\) (SSE)', '\\(R^2\\)', 'the slope'],
        correct: 1
      },
      {
        id: "rum4p8",
        question: 'The slope b1 measures the change in average Y for a one-unit change in:',
        options: ['Y', 'X', 'the residual', 'SST'],
        correct: 1
      },
      {
        id: "wwxeao",
        question: 'The regression line always passes through:',
        options: ['The origin', '\\((\\bar{x},\\bar{y})\\)', '\\((0,1)\\)', 'the largest point'],
        correct: 1
      },
      {
        id: "tfovc6",
        question: 'Total variation decomposes as:',
        options: ['\\(SST=SSR-SSE\\)', '\\(SST=SSR+SSE\\)', '\\(SSE=SSR+SST\\)', '\\(SSR=SST\\times SSE\\)'],
        correct: 1
      },
      {
        id: "fp9nfy",
        question: 'The coefficient of determination R² equals:',
        options: ['\\(SSE/SST\\)', '\\(SSR/SST\\)', '\\(SST/SSR\\)', '\\(1+SSE/SST\\)'],
        correct: 1
      },
      {
        id: "u870or",
        question: 'R² of 0.77 means that 77% of the variation in Y is:',
        options: ['Unexplained', 'Explained by X', 'Due to error', 'Random'],
        correct: 1
      },
      {
        id: "tacak6",
        question: 'The model error variance is estimated by dividing SSE by:',
        options: ['\\(n\\)', '\\(n-1\\)', '\\(n-2\\)', '\\(n+2\\)'],
        correct: 2
      },
      {
        id: "0aq8ou",
        question: 'The slope t test has null hypothesis:',
        options: ['\\(\\beta_1=0\\)', '\\(\\beta_1>0\\)', '\\(b_1=1\\)', '\\(R^2=0.5\\)'],
        correct: 0
      },
      {
        id: "sdl3i6",
        question: 'In simple regression, the F statistic equals:',
        options: ['\\(t\\)', '\\(t^2\\)', '\\(\\sqrt{t}\\)', '\\(R^2\\)'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "ksptjs",
        sentence: 'The variable we try to explain is the _______ variable.',
        answer: 'dependent'
      },
      {
        id: "l6aa2n",
        sentence: 'Least squares minimizes the sum of squared _______.',
        answer: 'residuals'
      },
      {
        id: "nxlhgi",
        sentence: 'The slope b1 is the change in average Y per one-unit change in _______.',
        answer: 'X'
      },
      {
        id: "r2ovq2",
        sentence: 'The regression line passes through the point (x-bar, _______).',
        answer: 'y-bar'
      },
      {
        id: "a4ls9x",
        sentence: 'Total sum of squares equals SSR plus _______.',
        answer: 'SSE'
      },
      {
        id: "7mpiaj",
        sentence: 'The coefficient of determination equals SSR divided by _______.',
        answer: 'SST'
      },
      {
        id: "enfkv0",
        sentence: 'The model error variance divides SSE by n minus _______.',
        answer: '2'
      },
      {
        id: "w5t3ad",
        sentence: 'The slope test has null hypothesis beta-1 equals _______.',
        answer: '0'
      }
    ],

    learn: {
      id: "f28627",
      content:
        '<h3>Regression Analysis</h3>' +
        '<p>Everything so far described <em>one</em> variable. Regression studies how <strong>two</strong> variables move together — and, crucially, lets us <strong>predict</strong> one from the other. Does advertising spend drive sales? How does room price affect occupancy? Regression fits a line that both summarises the relationship and produces forecasts.</p>' +

        '<h4>The model: dependent vs. independent</h4>' +
        '<p>The <strong>dependent</strong> variable \\(Y\\) is what we explain or predict; the <strong>independent</strong> variable \\(X\\) is the explanatory driver. The true population relationship includes a random error \\(\\varepsilon\\) (no real data sit exactly on a line); from a sample we estimate the line that strips the error away:</p>' +
        '<div class="formula-box">\\[ Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i \\quad\\xrightarrow{\\text{estimate}}\\quad \\hat{y}_i = b_0 + b_1 x_i \\]</div>' +

        '<h4>Least squares — fitting the best line</h4>' +
        '<p>Of all possible lines, <strong>least squares</strong> picks the one that minimises the sum of squared <strong>residuals</strong> (vertical gaps between actual \\(y_i\\) and fitted \\(\\hat{y}_i\\)). We square the residuals so positives and negatives don’t cancel and large misses are penalised more. The solution:</p>' +
        '<div class="formula-box">\\[ b_1 = \\frac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sum (x_i-\\bar{x})^2}, \\qquad b_0 = \\bar{y}-b_1\\bar{x} \\]</div>' +
        '<p><strong>Interpretation is everything:</strong> \\(b_1\\) (the slope) is the estimated change in <em>average</em> \\(Y\\) for a one-unit rise in \\(X\\) — the headline number. \\(b_0\\) (the intercept) is the average \\(Y\\) when \\(X=0\\), meaningful only if \\(X=0\\) is realistic. The fitted line always passes through \\((\\bar{x},\\bar{y})\\).</p>' +

        '<h4>Goodness of fit: how good is the line?</h4>' +
        '<p>Total variation in \\(Y\\) splits into the part the line <strong>explains</strong> and the part it leaves as <strong>error</strong>:</p>' +
        '<div class="formula-box">\\[ \\underbrace{SST}_{\\text{total}} = \\underbrace{SSR}_{\\text{explained}} + \\underbrace{SSE}_{\\text{unexplained}}, \\qquad R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST}, \\qquad s_e^2 = \\frac{SSE}{n-2} \\]</div>' +
        '<p>The <strong>coefficient of determination</strong> \\(R^2\\) (between 0 and 1) is the share of \\(Y\\)’s variation explained by \\(X\\) — the single most quoted fit measure. We divide \\(SSE\\) by \\(n-2\\) for the error variance because <em>two</em> parameters (\\(b_0,b_1\\)) were estimated.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — slope, intercept and R²</h4>' +
        '<p>From \\(n=10\\): \\(\\bar{x}=40,\\ \\bar{y}=12\\), \\(\\sum(x-\\bar{x})(y-\\bar{y})=-720\\), \\(\\sum(x-\\bar{x})^2=1800\\), \\(SST=500\\).</p>' +
        '<div class="formula-box">\\[ b_1=\\frac{-720}{1800}=-0.4, \\qquad b_0=12-(-0.4)(40)=28 \\]</div>' +
        '<div class="formula-box">\\[ SSR=b_1^2\\sum(x-\\bar{x})^2=(0.4)^2(1800)=288, \\qquad R^2=\\frac{288}{500}=0.576 \\]</div>' +
        '<p>So \\( \\hat{y}=28-0.4x \\): each one-unit rise in \\(X\\) lowers predicted \\(Y\\) by 0.4, and 57.6% of the variation in \\(Y\\) is explained by \\(X\\).</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Is the relationship significant?</h4>' +
        '<p>A slope estimated from a sample could be non-zero by chance. Test \\(H_0:\\beta_1=0\\) (no linear relationship) with \\( t=\\dfrac{b_1-\\beta_1}{s_{b_1}} \\) (\\(df=n-2\\)); reject if \\(|t|\\) beats the critical value. In simple regression the equivalent F test satisfies \\( F=t^2 \\) — both reach the same verdict.</p>' +
        '</div>' +

        '<div class="warning-box">' +
        '<h4><i class="fas fa-exclamation-triangle"></i> Common pitfalls</h4>' +
        '<p>• <strong>Correlation is not causation:</strong> a high \\(R^2\\) shows a strong linear fit, never that \\(X\\) <em>causes</em> \\(Y\\).</p>' +
        '<p>• <strong>Don’t extrapolate</strong> far outside the observed \\(X\\) range — the linear pattern may not hold there, and \\(b_0\\) is often meaningless.</p>' +
        '<p>• \\(R^2\\) measures <em>linear</em> fit only; a curved relationship can have low \\(R^2\\) yet be strong.</p>' +
        '</div>' +

        '<p class="highlight">Slope \\(b_1\\) = how much \\(Y\\) moves per unit of \\(X\\); \\(R^2\\) = how much of \\(Y\\) the line explains. Both describe the fit — neither proves causation.</p>',
      image: null
    }
  }
};

// Izloži na window — IME mora odgovarati data/catalog.js -> content.resolve
if (typeof window !== 'undefined') { window.statisticsM2 = statisticsM2; }
if (typeof module !== 'undefined' && module.exports) { module.exports = statisticsM2; }
