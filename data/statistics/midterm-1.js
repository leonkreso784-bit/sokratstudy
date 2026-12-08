// ===== STATISTICS — 1. KOLOKVIJ (K1) =====
// Newbold/Carlson/Thorne, Statistics for Business & Economics — Tutorials T1–T6.
// K1/K2 granica iz službenih midterm-materijala (DINP 2024/25): K1 = T1–T6, K2 = T7–T9.
//   K1: describing data (graphical) · describing data (numerical) · probability ·
//       discrete random variables · continuous random variables · sampling distributions
//
// ⚠ KVANTITATIVNI PREDMET — KaTeX (ADR-009). Konvencija (docs/architecture/CONTENT_SCHEMA.md):
//   inline  \( ... \)   (u JS stringu: "\\( ... \\)")
//   display \[ ... \] / $$ ... $$
//   Jedan `$` se NE koristi (valuta). LaTeX backslash u stringu = "\\".

const statisticsM1 = {
  describingDataGraphical: {
    id: "6v7l8o",
    name: 'Describing Data — Graphical',
    icon: 'fa-chart-pie',
    color: '#0ea5e9',
    shorts: [
        {
            "id": "graph-pop-sample",
            "title": "Population vs sample in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Population and sample",
                    "subtitle": "Parameter or statistic? Know the difference",
                    "narration": "Welcome. Every statistics course rests on one distinction: the whole group versus the part we actually measure."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Too many guests to ask",
                    "tekst": "A hotel cannot ask every guest it will ever host, so it surveys a smaller group.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "registrator",
                            "natpis": "GUEST SURVEY"
                        }
                    ],
                    "narration": "A hotel cannot survey every guest it will ever host. So it studies a manageable subset and uses it to learn about everyone."
                },
                {
                    "t": "pojam",
                    "term": "Population and sample",
                    "def": "The population is the whole collection we care about, size capital N. A sample is a manageable subset of it, size small n.",
                    "narration": "The population is the entire collection of items we care about, with size capital N. A sample is a subset of it, with size small n."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Population",
                        "title": "Parameter",
                        "text": "A number describing the population, such as the true mean mu. Usually unknown and fixed."
                    },
                    "right": {
                        "label": "Sample",
                        "title": "Statistic",
                        "text": "A number computed from the sample, such as x bar. It varies from sample to sample."
                    },
                    "narration": "A parameter describes the population and is usually unknown. A statistic is computed from the sample, varies between samples, and is used to estimate the parameter."
                },
                {
                    "t": "pitanje",
                    "question": "The mean of 40 sampled guests is 3.2 nights. This number is a...",
                    "options": [
                        "Parameter",
                        "Statistic",
                        "Population",
                        "Class width"
                    ],
                    "correct": 1,
                    "explain": "A number computed from a sample is a statistic. A parameter would describe the whole population of guests.",
                    "narration": "A mean computed from a sample of forty guests. Is it a parameter or a statistic?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Population: everyone we care about, size N",
                        "Sample: the subset we observe, size n",
                        "Parameter describes the population, statistic describes the sample"
                    ],
                    "narration": "To sum up: the population has parameters, the sample has statistics, and we use statistics to estimate parameters."
                }
            ]
        },
        {
            "id": "graph-random-sample",
            "title": "Descriptive vs inferential statistics",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Two halves of statistics",
                    "subtitle": "Describing data and drawing conclusions",
                    "narration": "Today we separate two ideas that work together: describing the data we have and inferring what we cannot see."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Descriptive",
                        "title": "Summarise",
                        "text": "Summarises the data we actually have, with graphs and numbers."
                    },
                    "right": {
                        "label": "Inferential",
                        "title": "Conclude",
                        "text": "Draws conclusions about the population we do not fully see."
                    },
                    "narration": "Descriptive statistics summarise the data in hand. Inferential statistics use a sample to draw conclusions about the whole population."
                },
                {
                    "t": "pojam",
                    "term": "Simple random sampling",
                    "def": "Every member is equally likely to be picked and every possible sample is equally likely. This removes selection bias.",
                    "narration": "In simple random sampling every member is equally likely to be picked, and every possible sample is equally likely. This removes selection bias."
                },
                {
                    "t": "prizor",
                    "pozadina": "ucionica",
                    "naslov": "A fair draw",
                    "tekst": "Names are drawn at random so every student has the same chance.",
                    "likovi": [
                        {
                            "lik": "profesorica",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kutije",
                            "natpis": "NAMES"
                        }
                    ],
                    "narration": "Imagine drawing names from a box. Everyone has the same chance, so the sample is representative and the inference is trustworthy."
                },
                {
                    "t": "pitanje",
                    "question": "Why is simple random sampling the gold standard?",
                    "options": [
                        "It removes selection bias",
                        "It makes the sample larger",
                        "It gives the exact population mean",
                        "It avoids using statistics"
                    ],
                    "correct": 0,
                    "explain": "Equal chances for every member remove selection bias, so the sample is representative of the population.",
                    "narration": "Why is simple random sampling considered the gold standard?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Descriptive summarises, inferential concludes",
                        "A trustworthy inference needs a representative sample",
                        "Simple random sampling removes selection bias"
                    ],
                    "narration": "So: describe what you have, infer about what you cannot see, and sample randomly to keep it fair."
                }
            ]
        },
        {
            "id": "graph-measurement-levels",
            "title": "Four levels of measurement",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Levels of measurement",
                    "subtitle": "Nominal, ordinal, interval, ratio",
                    "narration": "The type of data decides which graphs and averages even make sense. Here are the four levels."
                },
                {
                    "t": "nabrajanje",
                    "heading": "The ladder of information",
                    "items": [
                        "Nominal: labels only, such as payment method",
                        "Ordinal: ordered, gaps unequal, such as star rating",
                        "Interval: equal gaps, arbitrary zero, such as degrees Celsius",
                        "Ratio: equal gaps and a true zero, such as income"
                    ],
                    "narration": "Nominal means labels only. Ordinal adds order. Interval adds equal gaps but an arbitrary zero. Ratio adds a true zero."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Is it twice as hot?",
                    "tekst": "Zero degrees Celsius is not no temperature, so ratios are meaningless.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "0 C"
                        }
                    ],
                    "narration": "Twenty degrees is not twice as hot as ten. Zero degrees Celsius is arbitrary, so ratios only work for ratio data like income or weight."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Discrete",
                        "title": "Counted",
                        "text": "Whole values from counting, such as the number of guests."
                    },
                    "right": {
                        "label": "Continuous",
                        "title": "Measured",
                        "text": "Values on a scale, such as a 4.7 kilogram bag."
                    },
                    "narration": "Numerical data are also discrete, counted in whole values, or continuous, measured on a scale."
                },
                {
                    "t": "pitanje",
                    "question": "Hotel star rating from 1 to 5 is which level of measurement?",
                    "options": [
                        "Nominal",
                        "Ordinal",
                        "Interval",
                        "Ratio"
                    ],
                    "correct": 1,
                    "explain": "Star ratings are ranked, so order matters, but the gaps between ratings are not equal. That is ordinal.",
                    "narration": "Hotel star rating, one to five. Which level of measurement is it?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Nominal and ordinal are categorical, interval and ratio are numerical",
                        "Only ratio data allow meaningful ratios",
                        "Mislabel the type and every later choice goes wrong"
                    ],
                    "narration": "The data type decides everything that follows: the graph, the average, and the test."
                }
            ]
        },
        {
            "id": "graph-choose-graph",
            "title": "Choosing the right graph",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Pick the right picture",
                    "subtitle": "Match the graph to the data type",
                    "narration": "A graph must fit the data. Here is how to choose in seconds."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Categorical data",
                    "items": [
                        "Frequency table",
                        "Bar chart to compare category sizes",
                        "Pie chart for shares of a whole",
                        "Pareto diagram to rank causes"
                    ],
                    "narration": "For categorical data use a frequency table, a bar chart, a pie chart, or a Pareto diagram."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Numerical data",
                    "items": [
                        "Histogram for the shape of one variable",
                        "Ogive for cumulative amounts",
                        "Stem-and-leaf keeps the actual digits",
                        "Line chart for a variable over time"
                    ],
                    "narration": "For numerical data use a histogram, an ogive, a stem-and-leaf plot, or a line chart for change over time."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Two variables",
                    "tekst": "A scatter diagram shows whether two numerical variables move together.",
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
                            "natpis": "PRICE vs DEMAND"
                        }
                    ],
                    "narration": "For two numerical variables, such as price and demand, start with a scatter diagram to see whether they move together."
                },
                {
                    "t": "pitanje",
                    "question": "Which graph shows the monthly count of guests by payment method best?",
                    "options": [
                        "Bar chart",
                        "Histogram",
                        "Ogive",
                        "Scatter diagram"
                    ],
                    "correct": 0,
                    "explain": "Payment method is categorical, so a bar chart compares category sizes. A histogram is for numerical data.",
                    "narration": "Payment method is categorical. Which graph fits best?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Categorical: bar, pie, Pareto",
                        "Numerical: histogram, ogive, stem-and-leaf, line",
                        "Two numerical variables: scatter diagram"
                    ],
                    "narration": "In short: first ask what type of data you have, then pick the graph that fits."
                }
            ]
        },
        {
            "id": "graph-frequency-pareto",
            "title": "Frequency tables and the Pareto idea",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Build a frequency distribution",
                    "subtitle": "Class width and the 80/20 rule",
                    "narration": "We group numbers into classes and count them. Let us find the class width and meet the Pareto diagram."
                },
                {
                    "t": "formula",
                    "latex": "w = \\frac{\\text{Largest} - \\text{Smallest}}{k}",
                    "label": "Class width, always round up",
                    "example": "Range 12 to 65, k = 6: 53 / 6 = 8.83, round up to 10",
                    "narration": "Class width equals the largest value minus the smallest, divided by k, the number of classes. Always round up."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Rules for classes",
                    "items": [
                        "Equal width",
                        "Inclusive of every value",
                        "Non-overlapping: each value in exactly one class"
                    ],
                    "narration": "Classes must have equal width and must not overlap, so every value belongs to exactly one class."
                },
                {
                    "t": "pitanje",
                    "question": "Data range from 12 to 65 and k equals 6. The class width rounds up to...",
                    "options": [
                        "8",
                        "9",
                        "10",
                        "11"
                    ],
                    "correct": 2,
                    "explain": "Fifty-three divided by six is 8.83, and we always round up to a clean number, so the width is 10.",
                    "narration": "Range from twelve to sixty-five, six classes. What class width do we use?"
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "The vital few",
                    "tekst": "A Pareto chart sorts complaint types from most to least frequent.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "COMPLAINTS"
                        }
                    ],
                    "narration": "A Pareto diagram sorts categories from most to least frequent. A few causes, the vital few, usually account for most of the total."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Width equals range divided by k, round up",
                        "Classes are equal-width and non-overlapping",
                        "Pareto: fix the vital few first"
                    ],
                    "narration": "To sum up: round the class width up, keep classes exclusive, and attack the vital few causes first."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "b0qoix",
        question: 'Distinguish a population from a sample, and a parameter from a statistic.',
        answer: 'A population is the collection of ALL items of interest (size \\(N\\)); a sample is an observed subset (size \\(n\\)).\nA parameter is a numerical characteristic of a POPULATION; a statistic is a numerical characteristic of a SAMPLE.',
        explanation: 'We use a sample statistic to estimate an unknown population parameter.'
      },
      {
        id: "tfegv8",
        question: 'Descriptive vs. inferential statistics — what is the difference?',
        answer: 'Descriptive statistics collect, summarize and present data (tables, graphs, averages) to turn data into information.\nInferential statistics use a sample to make estimates, forecasts and decisions about the population (estimation + hypothesis testing).'
      },
      {
        id: "3lcdrd",
        question: 'What is simple random sampling?',
        answer: 'A sampling procedure in which each member of the population is chosen strictly by chance, every member is equally likely to be selected, and every possible sample of \\(n\\) objects is equally likely.'
      },
      {
        id: "jlpv9c",
        question: 'Classify data: categorical vs. numerical, discrete vs. continuous.',
        answer: 'Categorical (qualitative) data fall into categories (eye color, marital status).\nNumerical (quantitative) data are numbers — DISCRETE (counted, e.g. number of children) or CONTINUOUS (measured, e.g. weight, time).'
      },
      {
        id: "mxx5eh",
        question: 'What are the four levels of measurement?',
        answer: 'Qualitative:\n• Nominal — categories with no order (eye color)\n• Ordinal — ordered categories/rankings (satisfaction 1–5)\nQuantitative:\n• Interval — differences meaningful, NO true zero (temperature °C)\n• Ratio — differences meaningful AND a true zero (weight, income)'
      },
      {
        id: "9si46x",
        question: 'Which graphs are used for CATEGORICAL data?',
        answer: 'Frequency distribution table, bar chart, pie chart, and the Pareto diagram (bars in descending order of frequency with a cumulative line — separates the “vital few” from the “trivial many”).'
      },
      {
        id: "ua485x",
        question: 'Which graphs are used for NUMERICAL data?',
        answer: 'Line chart (time series), frequency distribution, histogram, ogive (cumulative line graph), and the stem-and-leaf display. Scatter diagrams show the relationship between two numerical variables.'
      },
      {
        id: "yhbv0w",
        question: 'How do you choose the class width for a frequency distribution?',
        answer: 'First pick the number of classes \\(k\\) (a quick guide ties \\(k\\) to sample size). Then compute the width and round UP:\n\\( w = \\dfrac{\\text{Largest} - \\text{Smallest}}{k} \\)\nClasses must be equal width, inclusive and non-overlapping.'
      },
      {
        id: "y8dnn4",
        question: 'What does an ogive show?',
        answer: 'An ogive (cumulative line graph) connects points giving the CUMULATIVE percentage (or frequency) of observations below the upper limit of each class — it reads off “what fraction is below value x”.'
      },
      {
        id: "jk9pv8",
        question: 'What is a Pareto diagram used for?',
        answer: 'A bar chart of categorical data with bars in DESCENDING order of frequency plus a cumulative polygon. It highlights the few categories that account for most of the total (the “vital few vs. trivial many”).'
      },
      {
        id: "5oajoe",
        question: 'What is a cross (contingency) table?',
        answer: 'A table listing the number of observations for every combination of two categorical/ordinal variables. With \\(r\\) row-categories and \\(c\\) column-categories it is an \\(r\\times c\\) cross table.'
      }
    ],

    quiz: [
      {
        id: "k8fe2i",
        question: 'A numerical characteristic of a population is a:',
        options: ['Statistic', 'Parameter', 'Sample', 'Variable'],
        correct: 1
      },
      {
        id: "g3x7of",
        question: 'Estimating a population mean from a sample mean is an example of:',
        options: ['Descriptive statistics', 'Inferential statistics', 'A census', 'A parameter'],
        correct: 1
      },
      {
        id: "c54j65",
        question: 'The number of children in a family is which type of data?',
        options: ['Categorical nominal', 'Numerical discrete', 'Numerical continuous', 'Categorical ordinal'],
        correct: 1
      },
      {
        id: "fo5a1m",
        question: 'A satisfaction rating from 1 (low) to 5 (high) is measured on which scale?',
        options: ['Nominal', 'Ordinal', 'Interval', 'Ratio'],
        correct: 1
      },
      {
        id: "u7y4ti",
        question: 'Which graph is appropriate ONLY for categorical data?',
        options: ['Histogram', 'Pie chart', 'Stem-and-leaf display', 'Ogive'],
        correct: 1
      },
      {
        id: "706bp2",
        question: 'A bar chart with categories in descending order plus a cumulative line is a:',
        options: ['Histogram', 'Pareto diagram', 'Ogive', 'Scatter plot'],
        correct: 1
      },
      {
        id: "or9lsu",
        question: 'The cumulative line graph for numerical data is called a(n):',
        options: ['Ogive', 'Pie chart', 'Pareto diagram', 'Box plot'],
        correct: 0
      },
      {
        id: "gch4u7",
        question: 'Class width for a frequency distribution is approximately:',
        options: ['\\((\\text{Max}-\\text{Min})/k\\)', '\\(k/n\\)', '\\(\\text{Max}+\\text{Min}\\)', '\\(n/2\\)'],
        correct: 0
      },
      {
        id: "450k2t",
        question: 'A scatter diagram is used to display:',
        options: ['One categorical variable', 'The relationship between two numerical variables', 'Cumulative frequency', 'Time only'],
        correct: 1
      },
      {
        id: "cijjk5",
        question: 'A measurement scale with a true zero point is:',
        options: ['Nominal', 'Ordinal', 'Interval', 'Ratio'],
        correct: 3
      }
    ],

    fillBlanks: [
      {
        id: "5hvtm1",
        sentence: 'A specific numerical characteristic of a population is a _______.',
        answer: 'parameter'
      },
      {
        id: "60qgcb",
        sentence: 'A characteristic of a sample is a _______.',
        answer: 'statistic'
      },
      {
        id: "cpwxy3",
        sentence: 'Data that fall into unordered categories are nominal _______ data.',
        answer: 'categorical'
      },
      {
        id: "1enqlb",
        sentence: 'Counted numerical data (e.g. number of cars) are _______.',
        answer: 'discrete'
      },
      {
        id: "5aivoc",
        sentence: 'Measured numerical data (e.g. weight) are _______.',
        answer: 'continuous'
      },
      {
        id: "8gorqw",
        sentence: 'A bar chart with categories in descending order is a _______ diagram.',
        answer: 'Pareto'
      },
      {
        id: "6uc5b3",
        sentence: 'A graph of a numerical frequency distribution is a _______.',
        answer: 'histogram'
      },
      {
        id: "pojw16",
        sentence: 'Class width equals the range divided by the number of _______.',
        answer: 'classes'
      }
    ],

    learn: {
      id: "jpbiua",
      content:
        '<h3>Describing Data — Graphical</h3>' +
        '<p>Statistics is the science of turning <strong>data</strong> (raw numbers and labels) into <strong>information</strong> — knowledge we can actually act on. A long list of 500 customer ages tells you almost nothing at a glance; a single histogram of those ages reveals the shape, the center and the outliers instantly. That translation is the whole job of descriptive statistics, and it always begins with the right picture.</p>' +

        '<h4>The vocabulary: population, sample, parameter, statistic</h4>' +
        '<p>Everything in the course rests on one distinction. A <strong>population</strong> is the entire collection of items we care about (size \\(N\\)) — every guest a hotel will ever host, every unit a factory will ever make. We rarely measure it all (too costly, too slow, sometimes impossible), so we observe a <strong>sample</strong>: a manageable subset of size \\(n\\).</p>' +
        '<ul>' +
        '<li>A number that describes the <strong>population</strong> is a <strong>parameter</strong> (e.g. the true mean \\(\\mu\\)). It is usually unknown and fixed.</li>' +
        '<li>A number computed from the <strong>sample</strong> is a <strong>statistic</strong> (e.g. the sample mean \\(\\bar{x}\\)). It varies from sample to sample, and we use it to <em>estimate</em> the parameter.</li>' +
        '</ul>' +
        '<p>This is why <strong>descriptive</strong> statistics (summarising the data we have) and <strong>inferential</strong> statistics (drawing conclusions about the population we don’t fully see) are two halves of the same coin. To make the inference trustworthy the sample must be <strong>representative</strong> — <strong>simple random sampling</strong>, in which every member is equally likely to be picked and every possible sample is equally likely, is the gold standard because it removes selection bias.</p>' +

        '<h4>Why the data type decides everything</h4>' +
        '<p>Before you can summarise data you must know what <em>kind</em> it is, because the type dictates which graphs, averages and tests are even meaningful. The four <strong>levels of measurement</strong> form a ladder of increasing information:</p>' +
        '<ul>' +
        '<li><strong>Nominal</strong> (categorical, unordered) — labels only: eye colour, payment method. You can count them, nothing more.</li>' +
        '<li><strong>Ordinal</strong> (categorical, ordered) — ranked but gaps not equal: satisfaction 1–5, hotel star rating. Order is meaningful; differences are not.</li>' +
        '<li><strong>Interval</strong> (numerical, no true zero) — equal gaps but zero is arbitrary: temperature in °C. “0°” is not “no temperature”, so ratios (“twice as hot”) are meaningless.</li>' +
        '<li><strong>Ratio</strong> (numerical, true zero) — equal gaps and a real zero: weight, income, time. Here every operation, including ratios, is valid.</li>' +
        '</ul>' +
        '<p>Numerical data are also <strong>discrete</strong> (counted, whole values — number of guests) or <strong>continuous</strong> (measured on a scale — a 4.7 kg bag). Mislabel the type and every later choice goes wrong: you cannot average eye colour, and a pie chart of continuous weights is nonsense.</p>' +

        '<h4>Choosing the right graph</h4>' +
        '<p>Match the picture to the data type:</p>' +
        '<ul>' +
        '<li><strong>Categorical</strong> → frequency table, <strong>bar chart</strong> (compare category sizes), <strong>pie chart</strong> (shares of a whole), <strong>Pareto diagram</strong> (rank causes).</li>' +
        '<li><strong>Numerical</strong> → <strong>histogram</strong> (shape of one variable), <strong>ogive</strong> (cumulative “how much is below x”), <strong>stem-and-leaf</strong> (shape that keeps the actual digits), <strong>line chart</strong> (a variable over time).</li>' +
        '<li><strong>Two numerical variables</strong> → <strong>scatter diagram</strong>, the first look at whether they move together.</li>' +
        '</ul>' +

        '<h4>Building a frequency distribution, step by step</h4>' +
        '<p>A frequency distribution groups numerical data into equal-width <strong>classes</strong> and counts how many fall in each. The art is choosing the number of classes \\(k\\): too few hides the shape, too many leaves a jagged, empty table. Pick \\(k\\) from the sample size, then size the classes so they are equal-width, inclusive and <strong>non-overlapping</strong> (every value belongs to exactly one class):</p>' +
        '<div class="formula-box">\\[ w = \\frac{\\text{Largest} - \\text{Smallest}}{k} \\quad\\text{(always round UP)} \\]</div>' +

        '<div class="example-box">' +
        '<h4>Worked example — building a frequency distribution</h4>' +
        '<p>Data range from 12 to 65 with \\(n = 28\\) observations. The quick guide suggests \\(k = 6\\) classes, so the width is</p>' +
        '<div class="formula-box">\\[ w = \\frac{\\text{Max}-\\text{Min}}{k} = \\frac{65-12}{6} = 8.83 \\;\\rightarrow\\; 10 \\]</div>' +
        '<p>Rounding up to a clean 10 gives classes 10–20, 20–30, … 60–70. A <strong>histogram</strong> plots their frequencies as touching bars (the bars touch because the scale is continuous); an <strong>ogive</strong> plots the running cumulative percentage, so you can read off “what fraction of values is below 40?” directly.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>The Pareto idea (the 80/20 rule)</h4>' +
        '<p>A Pareto diagram is a bar chart of categories sorted from <strong>most to least frequent</strong>, with a cumulative line on top. It makes the <strong>“vital few”</strong> jump out: typically a handful of categories (defect types, complaint sources) account for the large majority of the total. Managers fix those first — that is the practical payoff of graphing categorical data well.</p>' +
        '</div>' +

        '<div class="warning-box">' +
        '<h4><i class="fas fa-exclamation-triangle"></i> Common pitfalls</h4>' +
        '<p>• Using a <strong>histogram</strong> for categories or a <strong>pie chart</strong> for continuous measurements — the graph must fit the data type.</p>' +
        '<p>• <strong>Overlapping classes</strong> (e.g. 10–20 and 20–30 both claiming 20) make counts ambiguous — keep classes mutually exclusive.</p>' +
        '<p>• A <strong>truncated vertical axis</strong> (not starting at 0) exaggerates small differences — a classic way graphs mislead.</p>' +
        '</div>' +

        '<p class="highlight">First ask “what type of data is this?” Everything — the right graph, the right average, the right test — follows from that single answer.</p>',
      image: null
    }
  },

  describingDataNumerical: {
    id: "5en6kl",
    name: 'Describing Data — Numerical',
    icon: 'fa-calculator',
    color: '#14b8a6',
    shorts: [
        {
            "id": "num-center",
            "title": "Mean, median and mode in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Measures of center",
                    "subtitle": "Mean, median and mode",
                    "narration": "Where is the center of the data? Three measures answer in different ways."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three centers",
                    "items": [
                        "Mean: the average, uses every value",
                        "Median: the middle value, resistant to outliers",
                        "Mode: the most frequent value, works for categories"
                    ],
                    "narration": "The mean uses every value. The median is the middle value. The mode is the most frequent value and works even for categories."
                },
                {
                    "t": "formula",
                    "latex": "\\bar{x} = \\frac{\\sum x_i}{n}",
                    "label": "Sample mean",
                    "example": "Values 2, 4, 6: mean equals 4",
                    "narration": "x bar equals the sum of the values divided by n."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "One luxury suite",
                    "tekst": "Five room rates: 90, 100, 110, 120 and 380 euros. The mean is 160, the median is 110.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "MEAN 160"
                        }
                    ],
                    "narration": "Take five room rates: ninety, one hundred, one hundred ten, one hundred twenty, and three hundred eighty. The sum is eight hundred, so the mean is one sixty, but the median is only one ten."
                },
                {
                    "t": "pitanje",
                    "question": "For skewed data such as incomes, which center is the honest typical value?",
                    "options": [
                        "Mean",
                        "Median",
                        "Range",
                        "Variance"
                    ],
                    "correct": 1,
                    "explain": "The median is resistant to extreme values, so it is the honest center for skewed data such as incomes.",
                    "narration": "For skewed data such as incomes, which center is the honest one?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Mean uses every value but is sensitive to outliers",
                        "Median is resistant, best for skewed data",
                        "Mode is the only center for categorical data"
                    ],
                    "narration": "In short: the mean is sensitive, the median is resistant, and the mode works for categories."
                }
            ]
        },
        {
            "id": "num-spread",
            "title": "Range and IQR: measuring spread",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Measures of spread",
                    "subtitle": "Range and interquartile range",
                    "narration": "Two hotels can share the same average occupancy and still differ in how steady they are. Spread tells us how."
                },
                {
                    "t": "pojam",
                    "term": "Range",
                    "def": "Range equals Max minus Min. Simple, but driven only by the two most extreme values.",
                    "narration": "The range is the maximum minus the minimum. It is trivial to compute but depends entirely on the two most extreme values."
                },
                {
                    "t": "formula",
                    "latex": "IQR = Q_3 - Q_1",
                    "label": "Interquartile range",
                    "example": "Data 2, 5, 7, 9, 9, 10, 14: IQR = 10 - 5 = 5",
                    "narration": "The interquartile range equals Q three minus Q one. It is the span of the middle fifty per cent."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Steady or swinging?",
                    "tekst": "Two hotels, same average occupancy, very different spread across the year.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "OCCUPANCY"
                        }
                    ],
                    "narration": "Two hotels may have the same average occupancy. One is steady, the other swings wildly. Only a measure of spread shows the difference."
                },
                {
                    "t": "pitanje",
                    "question": "Which measure of spread ignores outliers?",
                    "options": [
                        "Range",
                        "Interquartile range",
                        "Maximum",
                        "Mode"
                    ],
                    "correct": 1,
                    "explain": "The IQR covers only the middle 50 percent, so extreme values do not affect it. The range depends on the extremes.",
                    "narration": "Which measure of spread ignores outliers?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Range is Max minus Min, driven by extremes",
                        "IQR is Q3 minus Q1, the middle 50 percent",
                        "Center without spread is only half the story"
                    ],
                    "narration": "In short: range is crude, the IQR is robust, and you always need both center and spread."
                }
            ]
        },
        {
            "id": "num-variance-sd",
            "title": "Standard deviation in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Variance and standard deviation",
                    "subtitle": "The workhorses of spread",
                    "narration": "The standard deviation measures the typical distance of values from the mean. Let us compute one."
                },
                {
                    "t": "formula",
                    "latex": "s^2 = \\frac{\\sum (x_i-\\bar{x})^2}{n-1}, \\quad s = \\sqrt{s^2}",
                    "label": "Sample variance and standard deviation",
                    "example": "Values 5, 9, 10, 2, 7, 9, 14: mean 8",
                    "narration": "s squared equals the sum of squared deviations from the mean, divided by n minus one. The standard deviation s is its square root."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Worked example",
                    "tekst": "The sum of squared deviations is 88, so s squared is 88 over 6, which is 14.67.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "88 / 6 = 14.67"
                        }
                    ],
                    "narration": "The values sum to fifty-six, so the mean is eight. The squared deviations add up to eighty-eight. Divide by six to get a variance of fourteen point six seven."
                },
                {
                    "t": "formula",
                    "latex": "s = \\sqrt{14.67} = 3.83",
                    "label": "Standard deviation",
                    "example": "A typical value sits about 3.83 units from the mean of 8",
                    "narration": "The standard deviation is the square root of fourteen point six seven, which is three point eight three."
                },
                {
                    "t": "pitanje",
                    "question": "A sample has n equal to 7 and a sum of squared deviations of 88. What is s squared?",
                    "options": [
                        "88 divided by 7",
                        "88 divided by 6",
                        "88 times 6",
                        "88 divided by 8"
                    ],
                    "correct": 1,
                    "explain": "A sample divides by n minus 1, so 88 divided by 6 gives 14.67. Dividing by n would underestimate the variance.",
                    "narration": "Seven values and a sum of squared deviations of eighty-eight. Which calculation gives the sample variance?"
                },
                {
                    "t": "nabrajanje",
                    "heading": "Why n minus 1?",
                    "items": [
                        "Using x bar instead of mu costs one degree of freedom",
                        "Dividing by n minus 1 makes s squared unbiased",
                        "A population uses N and gives sigma squared"
                    ],
                    "narration": "We divide by n minus one because using the sample mean costs a degree of freedom. This makes the sample variance unbiased."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Variance averages squared deviations, divided by n minus 1",
                        "Interpret s, not s squared: it is in original units",
                        "Population uses N and sigma"
                    ],
                    "narration": "To sum up: divide by n minus one for a sample, and interpret the standard deviation, not the variance."
                }
            ]
        },
        {
            "id": "num-empirical-chebyshev",
            "title": "Empirical rule vs Chebyshev",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "How much data is near the mean?",
                    "subtitle": "Empirical rule and Chebyshev theorem",
                    "narration": "Two rules tell us what share of data lies within a few standard deviations of the mean."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Empirical rule, bell-shaped data",
                    "items": [
                        "About 68 percent within 1 sigma of mu",
                        "About 95 percent within 2 sigma",
                        "About 99.7 percent within 3 sigma"
                    ],
                    "narration": "For bell-shaped data, about sixty-eight per cent of values lie within one sigma, ninety-five within two, and ninety-nine point seven within three."
                },
                {
                    "t": "formula",
                    "latex": "1 - \\frac{1}{k^2}",
                    "label": "Chebyshev: minimum share within k SDs",
                    "example": "k = 2: 1 - 1/4 = 75 percent at least",
                    "narration": "Chebyshev says at least one minus one over k squared of the data lie within k standard deviations, for any distribution."
                },
                {
                    "t": "pitanje",
                    "question": "By Chebyshev, at least what share of any data lies within 2 standard deviations?",
                    "options": [
                        "68 percent",
                        "75 percent",
                        "89 percent",
                        "95 percent"
                    ],
                    "correct": 1,
                    "explain": "One minus one over k squared with k equal to 2 gives one minus one quarter, which is 75 percent.",
                    "narration": "By Chebyshev, at least what share of any data lies within two standard deviations?"
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Bell or unknown shape?",
                    "tekst": "Mean 8, standard deviation 3.83: with unknown shape only Chebyshev applies.",
                    "likovi": [
                        {
                            "lik": "profesor",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "75% within 2 SD"
                        }
                    ],
                    "narration": "If the shape is unknown, we can only use Chebyshev. For two standard deviations that guarantees at least seventy-five per cent, and for three it is at least eighty-nine."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Empirical rule: 68, 95, 99.7 percent, needs a bell shape",
                        "Chebyshev: at least 1 minus 1 over k squared, any shape",
                        "Chebyshev is weaker but universal"
                    ],
                    "narration": "In short: the empirical rule is sharper but needs a bell shape, while Chebyshev is weaker but always works."
                }
            ]
        },
        {
            "id": "num-cv",
            "title": "Coefficient of variation",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Comparing variability",
                    "subtitle": "The coefficient of variation",
                    "narration": "Is a price with a standard deviation of two euros riskier than one with five euros? Only the CV can say."
                },
                {
                    "t": "formula",
                    "latex": "CV = \\frac{s}{\\bar{x}} \\times 100\\%",
                    "label": "Coefficient of variation",
                    "example": "Mean 20, s = 2: CV = 10 percent. Mean 100, s = 5: CV = 5 percent",
                    "narration": "CV equals s divided by x bar, times one hundred per cent. It is spread relative to the mean and has no units."
                },
                {
                    "t": "prizor",
                    "pozadina": "trgovina",
                    "naslov": "Two products",
                    "tekst": "Product A: mean 20 euros, s 2. Product B: mean 100 euros, s 5.",
                    "likovi": [
                        {
                            "lik": "kupac",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kasa",
                            "natpis": "A: 10%  B: 5%"
                        }
                    ],
                    "narration": "Product A has a mean of twenty and s of two, so its CV is ten per cent. Product B has a mean of one hundred and s of five, so its CV is five per cent."
                },
                {
                    "t": "pitanje",
                    "question": "Product A: mean 20, s 2. Product B: mean 100, s 5. Which is relatively more variable?",
                    "options": [
                        "A, CV is 10 percent",
                        "B, CV is 5 percent",
                        "Equal",
                        "B, since its s is larger"
                    ],
                    "correct": 0,
                    "explain": "CV of A is 2 over 20, which is 10 percent. CV of B is 5 over 100, which is 5 percent. A is relatively more variable.",
                    "narration": "Which product is relatively more variable, A or B?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "CV equals s over x bar times 100 percent",
                        "It is unit-free, so scales can differ",
                        "Use CV, not s, when means are very different"
                    ],
                    "narration": "To sum up: when means or units differ, compare variability with the coefficient of variation."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "zlejb9",
        question: 'Define the three measures of central tendency.',
        answer: '• Mean — the arithmetic average: \\( \\bar{x} = \\dfrac{\\sum x_i}{n} \\)\n• Median — the middle value of ordered data (50% above, 50% below)\n• Mode — the most frequently occurring value (may be none or several)'
      },
      {
        id: "z2er1d",
        question: 'When is the median preferred over the mean?',
        answer: 'When the data contain outliers or are skewed. The mean is pulled toward extreme values, while the median is resistant to them, so it better describes a skewed distribution.'
      },
      {
        id: "sdh36h",
        question: 'How do you locate the median and the quartiles by position?',
        answer: 'In ascending order:\n• Median is at position \\( \\dfrac{n+1}{2} \\)\n• \\(Q_1\\) at \\( 0.25(n+1) \\), \\(Q_3\\) at \\( 0.75(n+1) \\)\nThe 2nd quartile equals the median.'
      },
      {
        id: "ay6qk1",
        question: 'Define range and interquartile range.',
        answer: 'Range = largest − smallest (simple but very sensitive to outliers).\nInterquartile range \\( IQR = Q_3 - Q_1 \\) — the spread of the middle 50% of the data, which ignores extreme values.'
      },
      {
        id: "8oeso4",
        question: 'Write the sample variance and sample standard deviation.',
        answer: '\\( s^2 = \\dfrac{\\sum (x_i-\\bar{x})^2}{n-1}, \\qquad s = \\sqrt{s^2} \\)\n(We divide by \\(n-1\\) for a sample; by \\(N\\) for a population variance \\(\\sigma^2\\).)'
      },
      {
        id: "hrhpv3",
        question: 'What is the coefficient of variation, and why use it?',
        answer: 'A relative measure of dispersion, in percent:\n\\( CV = \\dfrac{s}{\\bar{x}}\\times 100\\% \\)\nBecause it is unit-free, it lets you compare the variability of data sets measured in different units or with very different means.'
      },
      {
        id: "avzr77",
        question: 'State the empirical rule (for bell-shaped data).',
        answer: 'For an approximately normal distribution, the intervals around the mean contain:\n• \\( \\mu \\pm 1\\sigma \\): about 68%\n• \\( \\mu \\pm 2\\sigma \\): about 95%\n• \\( \\mu \\pm 3\\sigma \\): about 99.7%'
      },
      {
        id: "49qwc3",
        question: 'State Chebyshev’s theorem.',
        answer: 'For ANY distribution and \\(k>1\\), at least \\( \\left(1-\\dfrac{1}{k^2}\\right) \\) of the values lie within \\(k\\) standard deviations of the mean. E.g. at least 75% within \\(\\pm 2\\sigma\\), at least 89% within \\(\\pm 3\\sigma\\).',
        explanation: 'Chebyshev works for any shape; the empirical rule needs a bell shape.'
      },
      {
        id: "g5rtz4",
        question: 'What is the weighted mean and when is it used?',
        answer: 'A mean where each value carries a weight \\(w_i\\):\n\\( \\bar{x} = \\dfrac{\\sum w_i x_i}{\\sum w_i} \\)\nUsed when observations are grouped or have unequal importance (e.g. grouped data with class midpoints).'
      },
      {
        id: "mz6353",
        question: 'How do you read skewness from the mean and median?',
        answer: 'If mean ≈ median → roughly symmetric. If mean < median → skewed LEFT (negatively). If mean > median → skewed RIGHT (positively). Outliers pull the mean toward the long tail.'
      }
    ],

    quiz: [
      {
        id: "14xtnb",
        question: 'The middle value of an ordered data set is the:',
        options: ['Mean', 'Median', 'Mode', 'Range'],
        correct: 1
      },
      {
        id: "l7ah4m",
        question: 'Sample variance divides the sum of squared deviations by:',
        options: ['\\(n\\)', '\\(n-1\\)', '\\(N\\)', '\\(n+1\\)'],
        correct: 1
      },
      {
        id: "3bgohi",
        question: 'The interquartile range equals:',
        options: ['\\(Q_3 - Q_1\\)', '\\(\\text{Max}-\\text{Min}\\)', '\\(Q_2 - Q_1\\)', '\\(s^2\\)'],
        correct: 0
      },
      {
        id: "71cs52",
        question: 'The coefficient of variation is:',
        options: ['\\(s^2/\\bar{x}\\)', '\\((s/\\bar{x})\\times 100\\%\\)', '\\(\\bar{x}/s\\)', '\\(Q_3-Q_1\\)'],
        correct: 1
      },
      {
        id: "r9jdi7",
        question: 'For bell-shaped data, about 95% of values lie within:',
        options: ['\\(\\mu\\pm 1\\sigma\\)', '\\(\\mu\\pm 2\\sigma\\)', '\\(\\mu\\pm 3\\sigma\\)', '\\(\\mu\\pm 0.5\\sigma\\)'],
        correct: 1
      },
      {
        id: "am3gbs",
        question: 'Chebyshev’s theorem guarantees at least what fraction within \\(\\pm 2\\sigma\\)?',
        options: ['50%', '68%', '75%', '95%'],
        correct: 2
      },
      {
        id: "n89fni",
        question: 'Which measure is LEAST affected by outliers?',
        options: ['Mean', 'Median', 'Range', 'Standard deviation'],
        correct: 1
      },
      {
        id: "727k2a",
        question: 'If the mean is greater than the median, the distribution is skewed:',
        options: ['Left (negatively)', 'Right (positively)', 'Not at all', 'Bimodally'],
        correct: 1
      },
      {
        id: "cd69r0",
        question: 'The most frequently occurring value is the:',
        options: ['Median', 'Mode', 'Mean', 'Midrange'],
        correct: 1
      },
      {
        id: "xt1vjd",
        question: 'A unit-free measure that compares variability across data sets is the:',
        options: ['Range', 'Variance', 'Coefficient of variation', 'IQR'],
        correct: 2
      }
    ],

    fillBlanks: [
      {
        id: "64qkhq",
        sentence: 'The arithmetic average of the data is the _______.',
        answer: 'mean'
      },
      {
        id: "gkguov",
        sentence: 'The value with 50% of observations above and below it is the _______.',
        answer: 'median'
      },
      {
        id: "qeq0ky",
        sentence: 'Sample variance divides the sum of squared deviations by n minus _______.',
        answer: '1'
      },
      {
        id: "cep2ig",
        sentence: 'The square root of the variance is the standard _______.',
        answer: 'deviation'
      },
      {
        id: "ujnouh",
        sentence: 'IQR equals Q3 minus _______.',
        answer: 'Q1'
      },
      {
        id: "1uc41m",
        sentence: 'For bell-shaped data, about 68% of values lie within one _______ of the mean.',
        answer: 'standard deviation',
        hint: '\\(\\mu \\pm 1\\sigma\\).'
      },
      {
        id: "x201dw",
        sentence: 'Chebyshev’s theorem applies to data of _______ shape.',
        answer: 'any'
      },
      {
        id: "dfgj71",
        sentence: 'The coefficient of variation is always expressed as a _______.',
        answer: 'percentage'
      }
    ],

    learn: {
      id: "ris53v",
      content:
        '<h3>Describing Data — Numerical</h3>' +
        '<p>A graph shows the shape of data; numerical measures pin it down with two numbers we can compute, compare and feed into later inference. Every numerical summary answers one of two questions: <strong>where is the center</strong> of the data, and <strong>how spread out</strong> is it around that center? Center without spread is only half the story — two hotels can have the same average occupancy while one is steady and the other swings wildly.</p>' +

        '<h4>Measures of center (central tendency)</h4>' +
        '<p>Three measures locate the “typical” value, and they answer subtly different questions:</p>' +
        '<ul>' +
        '<li><strong>Mean</strong> \\( \\bar{x} \\) — the arithmetic average. It uses <em>every</em> value, which makes it efficient but also <strong>sensitive to outliers</strong>: one billionaire lifts the “average income” of a room.</li>' +
        '<li><strong>Median</strong> — the middle value of the ordered data (50% lie above, 50% below). It ignores how extreme the extremes are, so it is <strong>resistant</strong> and is the honest “typical” for incomes, house prices, anything skewed.</li>' +
        '<li><strong>Mode</strong> — the most frequent value. The only center that works for <strong>categorical</strong> data (“the most common room type”), and a data set can have one, several, or no mode.</li>' +
        '</ul>' +
        '<div class="formula-box">\\[ \\bar{x} = \\frac{\\sum x_i}{n} \\qquad \\text{median at position } \\frac{n+1}{2} \\qquad Q_1 \\text{ at } 0.25(n{+}1),\\; Q_3 \\text{ at } 0.75(n{+}1) \\]</div>' +
        '<p>The <strong>quartiles</strong> generalise the median: they cut the ordered data into four quarters, and \\(Q_2\\) is the median itself. When values have unequal importance (or come grouped with class midpoints) we use the <strong>weighted mean</strong> \\( \\bar{x}=\\frac{\\sum w_i x_i}{\\sum w_i} \\).</p>' +

        '<h4>Measures of spread (variation)</h4>' +
        '<p>Spread tells us how reliable the center is. From crudest to most useful:</p>' +
        '<ul>' +
        '<li><strong>Range</strong> = Max − Min: trivial to compute but driven entirely by the two most extreme values.</li>' +
        '<li><strong>Interquartile range</strong> \\( IQR = Q_3 - Q_1 \\): the span of the middle 50%, so it <strong>ignores outliers</strong> — the spread analogue of the median.</li>' +
        '<li><strong>Variance &amp; standard deviation</strong>: the workhorses. They measure the average squared distance from the mean. We square the deviations so positives and negatives don’t cancel; the standard deviation then takes the square root to return to the original units (kg, euros, minutes), which is why \\(s\\) — not \\(s^2\\) — is what we interpret.</li>' +
        '</ul>' +
        '<div class="formula-box">\\[ s^2 = \\frac{\\sum (x_i-\\bar{x})^2}{n-1}, \\qquad s = \\sqrt{s^2}, \\qquad CV = \\frac{s}{\\bar{x}}\\times 100\\%, \\qquad IQR = Q_3 - Q_1 \\]</div>' +
        '<p><strong>Why divide by \\(n-1\\)?</strong> For a <em>sample</em> we lose one degree of freedom by using \\(\\bar{x}\\) (itself estimated from the data) in place of the true \\(\\mu\\); dividing by \\(n-1\\) instead of \\(n\\) corrects the resulting under-estimate so \\(s^2\\) is unbiased. A whole <em>population</em> uses \\(N\\) and gives \\(\\sigma^2\\).</p>' +
        '<p>The <strong>coefficient of variation</strong> is spread <em>relative</em> to the mean, and being unit-free it is the only fair way to compare variability across different scales — e.g. is a stock with \\(s=\\,\\)2 € more volatile than one with \\(s=\\,\\)5 €? Only the CV, which divides by each price level, can say.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — variance &amp; standard deviation</h4>' +
        '<p>Sample: 5, 9, 10, 2, 7, 9, 14. The mean is \\( \\bar{x} = \\dfrac{56}{7} = 8 \\). Squaring each deviation from 8 and adding gives \\(\\sum(x_i-\\bar{x})^2 = 88\\), so</p>' +
        '<div class="formula-box">\\[ s^2 = \\frac{88}{7-1} = 14.67, \\qquad s = \\sqrt{14.67} = 3.83 \\]</div>' +
        '<p>Interpretation: a typical value sits about 3.83 units from the mean of 8.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>How much data is “near” the mean? Empirical rule vs. Chebyshev</h4>' +
        '<p>For a <strong>bell-shaped</strong> distribution the <strong>empirical rule</strong> is precise: about <strong>68% / 95% / 99.7%</strong> of values fall within \\(\\mu\\pm 1\\sigma\\) / \\(2\\sigma\\) / \\(3\\sigma\\). When the shape is unknown, <strong>Chebyshev’s theorem</strong> still guarantees a minimum for <em>any</em> distribution: at least \\(\\left(1-\\frac{1}{k^2}\\right)\\) of the data lie within \\(k\\) SDs — so ≥75% within \\(2\\sigma\\) and ≥89% within \\(3\\sigma\\). Chebyshev is weaker but universal; the empirical rule is sharper but needs the bell shape.</p>' +
        '</div>' +

        '<div class="warning-box">' +
        '<h4><i class="fas fa-exclamation-triangle"></i> Common pitfalls</h4>' +
        '<p>• Reporting the <strong>mean</strong> for clearly skewed data (incomes, prices) — the median is the honest center there.</p>' +
        '<p>• Comparing standard deviations across <strong>different units or very different means</strong> — use the CV instead.</p>' +
        '<p>• Forgetting the <strong>\\(n-1\\)</strong> on a sample, or interpreting the <strong>variance</strong> directly — its units are squared; interpret \\(s\\).</p>' +
        '</div>' +

        '<p class="highlight">Read the skew straight from center: mean &gt; median → right-skewed (long high tail); mean &lt; median → left-skewed; mean ≈ median → roughly symmetric.</p>',
      image: null
    }
  },

  probability: {
    id: "9tj0dp",
    name: 'Probability Methods',
    icon: 'fa-dice',
    color: '#8b5cf6',
    shorts: [
        {
            "id": "prob-basics",
            "title": "Probability basics in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Probability basics",
                    "subtitle": "Experiments, sample space, events",
                    "narration": "Probability looks forward. It is the language of uncertainty and the bridge to inference."
                },
                {
                    "t": "nabrajanje",
                    "heading": "The building blocks",
                    "items": [
                        "Random experiment: an uncertain process",
                        "Sample space S: all possible outcomes",
                        "Event: any subset of S we care about"
                    ],
                    "narration": "A random experiment has an uncertain outcome. The sample space is the set of all outcomes, and an event is any subset we care about."
                },
                {
                    "t": "formula",
                    "latex": "0 \\le P(A) \\le 1, \\quad P(S) = 1",
                    "label": "Two axioms",
                    "example": "Fair die: P(even) = 3 / 6 = 0.5",
                    "narration": "Probability is never negative and never above one, and the probability of the whole sample space is one."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Where do the numbers come from?",
                    "items": [
                        "Classical: equally likely outcomes, N A over N",
                        "Relative frequency: long-run proportion",
                        "Subjective: reasoned degree of belief"
                    ],
                    "narration": "Three sources: classical, with equally likely outcomes; relative frequency, the long-run proportion; and subjective, a reasoned belief."
                },
                {
                    "t": "prizor",
                    "pozadina": "ucionica",
                    "naslov": "A fair die",
                    "tekst": "Three even faces out of six equally likely outcomes: probability 0.5.",
                    "likovi": [
                        {
                            "lik": "student",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kutije",
                            "natpis": "EVEN = 3 / 6"
                        }
                    ],
                    "narration": "Rolling a fair die, there are six equally likely outcomes and three are even. So the classical probability of an even number is three over six."
                },
                {
                    "t": "pitanje",
                    "question": "Which value can NOT be a probability?",
                    "options": [
                        "0",
                        "0.35",
                        "1",
                        "1.2"
                    ],
                    "correct": 3,
                    "explain": "Probabilities lie between 0 and 1. A value of 1.2 is above 1, so it is impossible.",
                    "narration": "Which of these values cannot be a probability?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Probability is between 0 and 1",
                        "P of the sample space equals 1",
                        "Classical, relative frequency, subjective"
                    ],
                    "narration": "To sum up: probabilities live between zero and one, and they come from classical, frequency, or subjective reasoning."
                }
            ]
        },
        {
            "id": "prob-addition",
            "title": "The addition rule and the complement",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "At least one of two events",
                    "subtitle": "The addition rule",
                    "narration": "A customer asks for help, makes a purchase, or both. How likely is at least one?"
                },
                {
                    "t": "formula",
                    "latex": "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
                    "label": "Addition rule",
                    "example": "0.30 + 0.20 - 0.15 = 0.35",
                    "narration": "P of A or B equals P of A plus P of B minus P of A and B."
                },
                {
                    "t": "prizor",
                    "pozadina": "trgovina",
                    "naslov": "Help and purchase",
                    "tekst": "30 percent ask for help, 20 percent buy, 15 percent do both.",
                    "likovi": [
                        {
                            "lik": "kupac",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kasa",
                            "natpis": "0.30+0.20-0.15"
                        }
                    ],
                    "narration": "In a shop, thirty per cent of customers ask for help, twenty per cent buy, and fifteen per cent do both. At least one happens with probability point three five."
                },
                {
                    "t": "pitanje",
                    "question": "P(A) is 0.30, P(B) is 0.20 and P(A and B) is 0.15. What is P(A or B)?",
                    "options": [
                        "0.35",
                        "0.50",
                        "0.65",
                        "0.05"
                    ],
                    "correct": 0,
                    "explain": "0.30 plus 0.20 minus 0.15 equals 0.35. We subtract the overlap because it was counted twice.",
                    "narration": "What is the probability of A or B?"
                },
                {
                    "t": "formula",
                    "latex": "P(\\bar{A}) = 1 - P(A)",
                    "label": "Complement rule",
                    "example": "P(at least one) = 1 - P(none)",
                    "narration": "The probability of not A equals one minus the probability of A. The chance of at least one is one minus the chance of none."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Subtract the overlap, it is counted twice",
                        "Mutually exclusive: just add the probabilities",
                        "At least one equals 1 minus none"
                    ],
                    "narration": "In short: add, subtract the overlap, and use the complement when asked for at least one."
                }
            ]
        },
        {
            "id": "prob-conditional",
            "title": "Conditional probability and independence",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Updating a probability",
                    "subtitle": "Conditional probability and independence",
                    "narration": "Once we learn that one event happened, probabilities change. Let us see how."
                },
                {
                    "t": "formula",
                    "latex": "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}",
                    "label": "Conditional probability",
                    "example": "P(help given buy) = 0.15 / 0.20 = 0.75",
                    "narration": "P of A given B equals P of A and B, divided by P of B. It shrinks the sample space to B."
                },
                {
                    "t": "formula",
                    "latex": "P(A \\cap B) = P(A \\mid B)\\,P(B)",
                    "label": "Multiplication rule",
                    "example": "0.75 x 0.20 = 0.15",
                    "narration": "Rearranged, P of A and B equals P of A given B, times P of B. This is the multiplication rule."
                },
                {
                    "t": "pitanje",
                    "question": "Independent events A and B satisfy which equation?",
                    "options": [
                        "P(A and B) = P(A) + P(B)",
                        "P(A and B) = P(A) x P(B)",
                        "P(A and B) = 0",
                        "P(A) = 1 - P(B)"
                    ],
                    "correct": 1,
                    "explain": "Independent events carry no information about each other, so the joint probability is the product of the two.",
                    "narration": "Which equation holds for independent events?"
                },
                {
                    "t": "prizor",
                    "pozadina": "trgovina",
                    "naslov": "Are they independent?",
                    "tekst": "P(A) times P(B) is 0.06, but P(A and B) is 0.15, so not independent.",
                    "likovi": [
                        {
                            "lik": "kupac",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "0.30 x 0.20 = 0.06"
                        }
                    ],
                    "narration": "Check independence: point three times point two is point oh six, but the joint probability is point fifteen. They are not independent: asking for help goes with buying."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Conditional: P of A and B divided by P of B",
                        "Multiplication rule gives the joint probability",
                        "Independent means P of A and B equals P of A times P of B"
                    ],
                    "narration": "To sum up: condition by dividing, multiply for the joint, and test independence with the product."
                }
            ]
        },
        {
            "id": "prob-combinations",
            "title": "Combinations and a common mix-up",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Counting and a classic confusion",
                    "subtitle": "Combinations, exclusive versus independent",
                    "narration": "First, how to count when order does not matter. Then a mix-up that catches many students."
                },
                {
                    "t": "formula",
                    "latex": "\\binom{n}{k}=\\frac{n!}{k!\\,(n-k)!}",
                    "label": "Combinations",
                    "example": "Choose 3 of 10 staff: 10! / (3! 7!) = 120",
                    "narration": "n choose k equals n factorial divided by k factorial times n minus k factorial."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Choosing a team",
                    "tekst": "There are 120 ways to pick 3 staff members from 10.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "registrator",
                            "natpis": "10 CHOOSE 3 = 120"
                        }
                    ],
                    "narration": "A manager picks three of ten staff for a shift, and order does not matter. There are one hundred twenty possible teams."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Mutually exclusive",
                        "title": "Cannot both happen",
                        "text": "Knowing A happened means B did not, so they are highly dependent."
                    },
                    "right": {
                        "label": "Independent",
                        "title": "No information",
                        "text": "Both can happen. One event tells you nothing about the other."
                    },
                    "narration": "Mutually exclusive events cannot both happen, so they are strongly dependent. Independent events can both happen and tell us nothing about each other."
                },
                {
                    "t": "pitanje",
                    "question": "Two mutually exclusive events with positive probabilities are...",
                    "options": [
                        "Always independent",
                        "Never independent",
                        "Complementary",
                        "Exhaustive"
                    ],
                    "correct": 1,
                    "explain": "If A happens, B cannot, so knowing A changes the probability of B. Hence they are dependent, not independent.",
                    "narration": "Mutually exclusive events with positive probabilities. Are they independent?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "n choose k counts selections when order does not matter",
                        "Exclusive and independent are opposite ideas",
                        "And uses multiplication, or uses addition minus overlap"
                    ],
                    "narration": "In short: combinations count selections, and exclusive does not mean independent."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "l3u39f",
        question: 'Define random experiment, sample space and event.',
        answer: 'A random experiment is a process with two or more possible outcomes, unknown in advance. The sample space \\(S\\) is the set of ALL possible outcomes. An event is any subset of the sample space.'
      },
      {
        id: "ringey",
        question: 'Define the intersection, union and complement of events.',
        answer: '• Intersection \\(A\\cap B\\): outcomes in BOTH A and B.\n• Union \\(A\\cup B\\): outcomes in A OR B (or both).\n• Complement \\(\\bar{A}\\): all outcomes NOT in A, with \\( P(\\bar{A}) = 1 - P(A) \\).'
      },
      {
        id: "z9u1ih",
        question: 'What are mutually exclusive and collectively exhaustive events?',
        answer: 'Mutually exclusive: they cannot occur together, \\( A\\cap B = \\varnothing \\) so \\( P(A\\cap B)=0 \\).\nCollectively exhaustive: together they cover the whole sample space, \\( E_1\\cup E_2\\cup\\dots\\cup E_k = S \\).'
      },
      {
        id: "oqsuyw",
        question: 'What are the three approaches to assessing probability?',
        answer: '1. Classical — equally likely outcomes: \\( P(A)=\\dfrac{N_A}{N} \\).\n2. Relative frequency — long-run proportion of times A occurs.\n3. Subjective — a personal degree of belief.'
      },
      {
        id: "h1eket",
        question: 'Write the number of combinations of n things taken k at a time.',
        answer: '\\( \\binom{n}{k} = \\dfrac{n!}{k!\\,(n-k)!} \\)\nwith \\(0! = 1\\). It counts the unordered ways to choose \\(k\\) items from \\(n\\).'
      },
      {
        id: "q8al77",
        question: 'State the addition rule.',
        answer: '\\( P(A\\cup B) = P(A) + P(B) - P(A\\cap B) \\)\nIf A and B are mutually exclusive, \\( P(A\\cap B)=0 \\), so \\( P(A\\cup B)=P(A)+P(B) \\).'
      },
      {
        id: "y50v5b",
        question: 'Define conditional probability.',
        answer: 'The probability of A given that B has occurred:\n\\( P(A\\mid B) = \\dfrac{P(A\\cap B)}{P(B)} \\), provided \\( P(B) > 0 \\).'
      },
      {
        id: "fkk2yo",
        question: 'State the multiplication rule.',
        answer: '\\( P(A\\cap B) = P(A\\mid B)\\,P(B) = P(B\\mid A)\\,P(A) \\).\nIt rearranges the conditional-probability definition to get the joint probability.'
      },
      {
        id: "o1ddac",
        question: 'When are two events statistically independent?',
        answer: 'When the occurrence of one does not change the probability of the other:\n\\( P(A\\cap B) = P(A)\\,P(B) \\) — equivalently \\( P(A\\mid B) = P(A) \\).'
      },
      {
        id: "37yqnl",
        question: 'What is a marginal probability?',
        answer: 'The probability of a single event regardless of the others, found by summing its joint probabilities over a set of mutually exclusive, collectively exhaustive events:\n\\( P(A) = P(A\\cap B_1) + P(A\\cap B_2) + \\dots + P(A\\cap B_k) \\).'
      }
    ],

    quiz: [
      {
        id: "oem4ig",
        question: 'The set of all possible outcomes of a random experiment is the:',
        options: ['Event', 'Sample space', 'Complement', 'Union'],
        correct: 1
      },
      {
        id: "nlzyd7",
        question: 'Outcomes belonging to BOTH A and B form the:',
        options: ['Union', 'Intersection', 'Complement', 'Sample space'],
        correct: 1
      },
      {
        id: "aj6yhv",
        question: 'If A and B are mutually exclusive, then \\(P(A\\cap B)\\) equals:',
        options: ['1', '0', '\\(P(A)P(B)\\)', '\\(P(A)+P(B)\\)'],
        correct: 1
      },
      {
        id: "cyvpre",
        question: 'The probability of the union of two events is \\(P(A)+P(B)\\) minus:',
        options: ['\\(P(A\\mid B)\\)', '\\(P(A\\cap B)\\)', '\\(P(\\bar A)\\)', '1'],
        correct: 1
      },
      {
        id: "be0hfm",
        question: 'Conditional probability \\(P(A\\mid B)\\) equals:',
        options: ['\\(P(A\\cap B)/P(B)\\)', '\\(P(A)P(B)\\)', '\\(P(A)+P(B)\\)', '\\(P(B)/P(A)\\)'],
        correct: 0
      },
      {
        id: "ql16z8",
        question: 'Two events are independent if:',
        options: ['\\(P(A\\cap B)=0\\)', '\\(P(A\\cap B)=P(A)P(B)\\)', '\\(P(A\\cup B)=1\\)', '\\(P(A)=P(B)\\)'],
        correct: 1
      },
      {
        id: "hslxhu",
        question: 'The number of unordered ways to choose k from n is:',
        options: ['\\(n^k\\)', '\\(\\dfrac{n!}{k!(n-k)!}\\)', '\\(\\dfrac{n!}{(n-k)!}\\)', '\\(nk\\)'],
        correct: 1
      },
      {
        id: "87esep",
        question: 'Events that together cover the entire sample space are:',
        options: ['Mutually exclusive', 'Collectively exhaustive', 'Independent', 'Complementary only'],
        correct: 1
      },
      {
        id: "d2vjgb",
        question: 'The complement rule says \\(P(\\bar A)\\) equals:',
        options: ['\\(1-P(A)\\)', '\\(P(A)\\)', '\\(1+P(A)\\)', '\\(P(A)^2\\)'],
        correct: 0
      },
      {
        id: "ac7qhl",
        question: 'Assuming all outcomes equally likely is the _______ approach to probability.',
        options: ['Subjective', 'Relative frequency', 'Classical', 'Bayesian'],
        correct: 2
      }
    ],

    fillBlanks: [
      {
        id: "yy9zy7",
        sentence: 'The collection of all possible outcomes is the sample _______.',
        answer: 'space'
      },
      {
        id: "6dt6dw",
        sentence: 'Events that cannot occur together are mutually _______.',
        answer: 'exclusive'
      },
      {
        id: "abwwpu",
        sentence: 'The probability of A or B is P(A)+P(B) minus P(A and B) — the _______ rule.',
        answer: 'addition'
      },
      {
        id: "o9xtfr",
        sentence: 'The probability of A given B is the _______ probability of A.',
        answer: 'conditional'
      },
      {
        id: "nbd0se",
        sentence: 'If P(A and B) = P(A)·P(B), the events are _______.',
        answer: 'independent'
      },
      {
        id: "9304j6",
        sentence: 'P(complement of A) equals 1 minus _______.',
        answer: 'P(A)'
      },
      {
        id: "aytaoc",
        sentence: 'Choosing k items from n without order uses the formula for _______.',
        answer: 'combinations'
      },
      {
        id: "2rg91f",
        sentence: 'A probability is always between 0 and _______.',
        answer: '1'
      }
    ],

    learn: {
      id: "4rz7ir",
      content:
        '<h3>Probability Methods</h3>' +
        '<p>Descriptive statistics looked backward at data we already have. Probability looks <strong>forward</strong>: it is the language of uncertainty, and it is the bridge to all of inference. Every confidence interval and hypothesis test in K2 is ultimately a probability statement, so the rules here are the grammar for everything that follows.</p>' +

        '<h4>The building blocks</h4>' +
        '<p>A <strong>random experiment</strong> is any process whose outcome is uncertain in advance (rolling a die, surveying a customer). The <strong>sample space</strong> \\(S\\) is the set of <em>all</em> possible outcomes, and an <strong>event</strong> is any subset of \\(S\\) we care about (“an even number”, “a satisfied customer”). Two axioms anchor everything:</p>' +
        '<div class="formula-box">\\[ 0 \\le P(A) \\le 1, \\qquad P(S) = 1 \\]</div>' +
        '<p>A probability is never negative and never above 1, and <em>something</em> in the sample space must happen. Where do the numbers come from? Three approaches: <strong>classical</strong> (equally likely outcomes, \\(P(A)=N_A/N\\) — fair dice, cards); <strong>relative frequency</strong> (the long-run proportion observed over many repetitions); and <strong>subjective</strong> (a reasoned degree of belief when there is no experiment to repeat).</p>' +

        '<h4>Combining events</h4>' +
        '<p>Real questions ask about <em>combinations</em> of events — “A or B”, “not A”, “A and B”. The <strong>complement</strong> trick is often the easiest route (the chance of “at least one” is 1 minus the chance of “none”), and the <strong>addition rule</strong> finds the probability that at least one of two events occurs:</p>' +
        '<div class="formula-box">\\[ P(\\bar A) = 1 - P(A), \\qquad P(A\\cup B) = P(A) + P(B) - P(A\\cap B) \\]</div>' +
        '<p>We subtract \\(P(A\\cap B)\\) because outcomes in both A and B were counted twice — once in \\(P(A)\\), once in \\(P(B)\\). If the events are <strong>mutually exclusive</strong> they cannot occur together (\\(A\\cap B=\\varnothing\\), so \\(P(A\\cap B)=0\\)) and the rule simplifies to \\(P(A)+P(B)\\). Events are <strong>collectively exhaustive</strong> when together they cover the whole sample space.</p>' +

        '<h4>Conditioning and independence</h4>' +
        '<p><strong>Conditional probability</strong> updates a probability once we learn that another event has happened — it shrinks the sample space down to B and asks how much of A survives inside it:</p>' +
        '<div class="formula-box">\\[ P(A\\mid B) = \\frac{P(A\\cap B)}{P(B)} \\;\\Rightarrow\\; P(A\\cap B) = P(A\\mid B)\\,P(B) \\quad\\text{(multiplication rule)} \\]</div>' +
        '<p>Rearranged, this is the <strong>multiplication rule</strong> for the joint probability of A <em>and</em> B. Two events are <strong>statistically independent</strong> when learning one tells you nothing about the other — formally \\(P(A\\mid B)=P(A)\\), equivalently:</p>' +
        '<div class="formula-box">\\[ P(A\\cap B) = P(A)\\,P(B) \\]</div>' +
        '<p>A <strong>marginal probability</strong> of A is recovered by summing its joint probabilities across a set of mutually exclusive, exhaustive events: \\(P(A)=\\sum_i P(A\\cap B_i)\\) — exactly the row/column totals of a cross table.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — addition rule</h4>' +
        '<p>30% of customers ask for help (A), 20% make a purchase (B), and 15% do both (\\(A\\cap B\\)). The chance a customer does at least one is</p>' +
        '<div class="formula-box">\\[ P(A\\cup B) = 0.30 + 0.20 - 0.15 = 0.35 \\]</div>' +
        '<p>Check independence: \\(P(A)P(B)=0.30\\times0.20=0.06 \\ne 0.15\\), so help-seeking and buying are <strong>not</strong> independent — asking for help is associated with a higher chance of purchase.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Counting with combinations</h4>' +
        '<p>For equally-likely outcomes, \\(P(A)=N_A/N\\) — so the work becomes <em>counting</em> the cases. When order does not matter (which 3 of 10 staff are chosen), the count is the number of <strong>combinations</strong>:</p>' +
        '<div class="formula-box">\\[ \\binom{n}{k}=\\frac{n!}{k!\\,(n-k)!}, \\qquad 0! = 1 \\]</div>' +
        '</div>' +

        '<div class="warning-box">' +
        '<h4><i class="fas fa-exclamation-triangle"></i> Mutually exclusive ≠ independent</h4>' +
        '<p>These get confused constantly. <strong>Mutually exclusive</strong> events <em>cannot</em> both happen, so they are actually highly <strong>dependent</strong> (knowing A happened means B definitely did <em>not</em>). <strong>Independent</strong> events <em>can</em> both happen; one simply carries no information about the other. They are opposite ideas, not the same one.</p>' +
        '</div>' +

        '<p class="highlight">“And” vs. “or”: use the multiplication rule for the joint chance of A <em>and</em> B; use the addition rule (and don’t double-count the overlap) for A <em>or</em> B.</p>',
      image: null
    }
  },

  discreteRandomVariables: {
    id: "rnyyjx",
    name: 'Discrete Random Variables',
    icon: 'fa-chart-column',
    color: '#f59e0b',
    shorts: [
        {
            "id": "disc-expected",
            "title": "Expected value of a discrete variable",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Discrete random variables",
                    "subtitle": "Distribution and expected value",
                    "narration": "A random variable attaches a number to each outcome. Let us summarise one."
                },
                {
                    "t": "nabrajanje",
                    "heading": "A valid distribution",
                    "items": [
                        "Lists every value x with its probability",
                        "Each probability is at least 0",
                        "Probabilities sum to 1"
                    ],
                    "narration": "A discrete distribution lists every value with its probability. Each probability is nonnegative and together they sum to one."
                },
                {
                    "t": "formula",
                    "latex": "\\mu = E(X) = \\sum_x x\\,P(x)",
                    "label": "Expected value",
                    "example": "Days off 0 to 5 with P = 0.05, 0.30, 0.45, 0.10, 0.07, 0.03: mu = 1.93",
                    "narration": "mu equals the sum of each value times its probability. It is the long-run average."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Days off per employee",
                    "tekst": "Weighting each number of days by its probability gives an average of 1.93 days.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "E(X) = 1.93"
                        }
                    ],
                    "narration": "Zero times point oh five, plus one times point three, and so on, adds up to one point nine three days. The standard deviation is about one point oh seven."
                },
                {
                    "t": "pitanje",
                    "question": "Can the expected value be a number the variable can never take, like 1.93 days?",
                    "options": [
                        "Yes, it is a long-run average",
                        "No, it must be a possible value",
                        "Only for the Poisson",
                        "Only if P is 0.5"
                    ],
                    "correct": 0,
                    "explain": "E of X is the long-run average and need not be attainable, just as 1.93 days off cannot occur in one year for one person.",
                    "narration": "Can an expected value be one that the variable can never take?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Valid distribution: P at least 0 and sums to 1",
                        "mu equals the sum of x times P of x",
                        "E of X need not be an attainable value"
                    ],
                    "narration": "To sum up: weight each value by its probability, and the result is the long-run average."
                }
            ]
        },
        {
            "id": "disc-binomial",
            "title": "Binomial distribution in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The binomial distribution",
                    "subtitle": "Counting successes",
                    "narration": "Use it when you count successes in a fixed number of yes or no trials."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Four conditions",
                    "items": [
                        "Fixed number n of trials",
                        "Each trial is success or failure",
                        "Constant success probability P",
                        "Trials are independent"
                    ],
                    "narration": "You need a fixed number of trials, each a success or failure, with constant probability and independence."
                },
                {
                    "t": "formula",
                    "latex": "P(x) = \\binom{n}{x} P^x (1-P)^{n-x}, \\quad \\mu = nP, \\quad \\sigma^2 = nP(1-P)",
                    "label": "Binomial formulas",
                    "example": "n = 4, P = 0.5, x = 2: 6 x 0.0625 = 0.375",
                    "narration": "P of x equals n choose x, times P to the x, times one minus P to the n minus x. The mean is n P and the variance is n P times one minus P."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "No-show guests",
                    "tekst": "6 bookings, each guest no-shows with probability 0.1: mean 0.6.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "mu = 6 x 0.1 = 0.6"
                        }
                    ],
                    "narration": "Six bookings, each with a ten per cent chance of a no-show. The expected number of no-shows is six times point one, which is point six."
                },
                {
                    "t": "pitanje",
                    "question": "For n = 6 and P = 0.1, what is the variance nP(1-P)?",
                    "options": [
                        "0.6",
                        "0.54",
                        "0.06",
                        "0.9"
                    ],
                    "correct": 1,
                    "explain": "6 times 0.1 times 0.9 equals 0.54. The mean 0.6 must not be reused as the variance.",
                    "narration": "With six trials and success probability point one, what is the variance?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Binomial needs fixed n, constant P, independence",
                        "Mean is nP, variance is nP times 1 minus P",
                        "n choose x counts the orderings"
                    ],
                    "narration": "In short: check the four conditions, then use n P for the mean and n P times one minus P for the variance."
                }
            ]
        },
        {
            "id": "disc-poisson",
            "title": "Poisson distribution in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The Poisson distribution",
                    "subtitle": "Counting occurrences over an interval",
                    "narration": "Use it when events happen at an average rate over a fixed window of time or space."
                },
                {
                    "t": "formula",
                    "latex": "P(x) = \\frac{e^{-\\lambda}\\lambda^{x}}{x!}, \\quad \\mu = \\sigma^2 = \\lambda",
                    "label": "Poisson formulas",
                    "example": "lambda = 4 calls per hour: P(0) = e^(-4) = 0.0183",
                    "narration": "P of x equals e to the minus lambda, times lambda to the x, over x factorial. The mean and variance both equal lambda."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Calls to the front desk",
                    "tekst": "On average 4 calls per hour. The chance of no calls in an hour is 0.0183.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "radi",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "P(0) = 0.0183"
                        }
                    ],
                    "narration": "The front desk gets four calls per hour on average. The chance of no calls at all in an hour is e to the minus four, about one point eight per cent."
                },
                {
                    "t": "pitanje",
                    "question": "A Poisson variable has mean 4. What is its variance?",
                    "options": [
                        "2",
                        "4",
                        "8",
                        "16"
                    ],
                    "correct": 1,
                    "explain": "The Poisson signature: mean and variance are both equal to lambda, so the variance is 4.",
                    "narration": "A Poisson variable has a mean of four. What is its variance?"
                },
                {
                    "t": "nabrajanje",
                    "heading": "Poisson in short",
                    "items": [
                        "No fixed n, only a rate lambda",
                        "Events occur independently",
                        "Mean equals variance: a quick reality check"
                    ],
                    "narration": "There is no fixed n, only a rate. Events are independent, and the mean equals the variance, which is a quick sanity check."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Counts occurrences in a fixed window",
                        "Rate lambda is the mean and the variance",
                        "P of x equals e to the minus lambda times lambda to the x over x!"
                    ],
                    "narration": "To sum up: with only a rate, think Poisson, and remember that mean equals variance."
                }
            ]
        },
        {
            "id": "disc-which-model",
            "title": "Binomial or Poisson? Which model?",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Choosing the model",
                    "subtitle": "Binomial versus Poisson",
                    "narration": "Two famous patterns. Ask one question and the choice becomes clear."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Binomial",
                        "title": "Fixed number of trials",
                        "text": "Defective or not among 6 inspected items, n equals 6."
                    },
                    "right": {
                        "label": "Poisson",
                        "title": "Only a rate",
                        "text": "Calls per hour with an average rate lambda of 4."
                    },
                    "narration": "Is there a fixed number of yes or no trials? Use binomial, like six inspected items. Counting occurrences over a span with only a rate? Use Poisson."
                },
                {
                    "t": "pitanje",
                    "question": "Number of guests complaining about noise per night, average 3, no fixed n. Which model?",
                    "options": [
                        "Binomial",
                        "Poisson",
                        "Normal with n = 3",
                        "Uniform"
                    ],
                    "correct": 1,
                    "explain": "We count occurrences over an interval at an average rate with no fixed number of trials, which is the Poisson pattern.",
                    "narration": "Complaints per night, average three, no fixed number of trials. Which model fits?"
                },
                {
                    "t": "formula",
                    "latex": "P(X \\gt a) = 1 - P(X \\le a)",
                    "label": "At least or more than: use the complement",
                    "example": "Binomial n = 3, P = 0.5: P(at least 1) = 1 - 0.125 = 0.875",
                    "narration": "For more than questions, take one minus the cumulative probability."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "At least one no-show",
                    "tekst": "Three bookings, probability 0.5 each: none show up with probability 0.125.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "1 - 0.125 = 0.875"
                        }
                    ],
                    "narration": "Three bookings with a fifty per cent chance of a no-show. None is point five cubed, point one two five, so at least one is point eight seven five."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Fixed trials, yes or no: binomial",
                        "Only a rate over an interval: Poisson",
                        "For at least, use 1 minus the cumulative"
                    ],
                    "narration": "In short: fixed trials mean binomial, a rate means Poisson, and the complement handles at least."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "9ijcq6",
        question: 'What is a discrete random variable?',
        answer: 'A variable representing a numerical outcome of a random experiment that can take only a COUNTABLE number of values — e.g. the number of defective items, claims, or arrivals.'
      },
      {
        id: "hx4x45",
        question: 'What two properties must a discrete probability distribution satisfy?',
        answer: '\\( P(x) \\ge 0 \\) for every value \\(x\\), and the probabilities sum to one: \\( \\sum_x P(x) = 1 \\).'
      },
      {
        id: "lyz1rt",
        question: 'Define the expected value of a discrete random variable.',
        answer: 'The probability-weighted average (its mean):\n\\( \\mu = E(X) = \\sum_x x\\,P(x) \\).'
      },
      {
        id: "o8mazr",
        question: 'Write the variance and standard deviation of a discrete random variable.',
        answer: '\\( \\sigma^2 = E[(X-\\mu)^2] = \\sum_x (x-\\mu)^2 P(x), \\qquad \\sigma = \\sqrt{\\sigma^2} \\).'
      },
      {
        id: "zmkbab",
        question: 'What conditions define a binomial experiment?',
        answer: 'A fixed number \\(n\\) of trials; each trial has two outcomes (success/failure); the success probability \\(P\\) is constant; and the trials are independent.'
      },
      {
        id: "glbnic",
        question: 'Write the binomial probability formula.',
        answer: '\\( P(x) = \\dfrac{n!}{x!\\,(n-x)!}\\,P^{x}(1-P)^{n-x} \\)\nfor \\(x = 0,1,\\dots,n\\) successes.'
      },
      {
        id: "jetq3q",
        question: 'Give the mean and variance of the binomial distribution.',
        answer: '\\( \\mu = nP, \\qquad \\sigma^2 = nP(1-P), \\qquad \\sigma = \\sqrt{nP(1-P)} \\).'
      },
      {
        id: "guccdd",
        question: 'When is the Poisson distribution used, and what is its formula?',
        answer: 'For the number of times an event occurs in a fixed interval (arrivals, breakdowns, defects), with average rate \\(\\lambda\\):\n\\( P(x) = \\dfrac{e^{-\\lambda}\\lambda^{x}}{x!} \\).'
      },
      {
        id: "1zj1xl",
        question: 'What is special about the mean and variance of the Poisson distribution?',
        answer: 'They are EQUAL: \\( \\mu = \\sigma^2 = \\lambda \\) (so \\( \\sigma = \\sqrt{\\lambda} \\)).'
      },
      {
        id: "gs8xo9",
        question: 'What does the cumulative probability function \\(F(x_0)\\) give?',
        answer: 'The probability that X is at most \\(x_0\\): \\( F(x_0) = P(X \\le x_0) = \\sum_{x \\le x_0} P(x) \\). It is handy for “at least / at most / more than” questions.'
      }
    ],

    quiz: [
      {
        id: "3lnfnb",
        question: 'A variable taking only countable values is a _______ random variable.',
        options: ['Continuous', 'Discrete', 'Normal', 'Standardized'],
        correct: 1
      },
      {
        id: "6me3y7",
        question: 'For any discrete distribution, the probabilities must sum to:',
        options: ['0', '0.5', '1', 'n'],
        correct: 2
      },
      {
        id: "syccxm",
        question: 'The expected value of X equals:',
        options: ['\\(\\sum x P(x)\\)', '\\(\\sum P(x)\\)', '\\(nP(1-P)\\)', '\\(\\sqrt{\\lambda}\\)'],
        correct: 0
      },
      {
        id: "169rhc",
        question: 'The mean of a binomial distribution is:',
        options: ['\\(nP(1-P)\\)', '\\(nP\\)', '\\(\\lambda\\)', '\\(P/n\\)'],
        correct: 1
      },
      {
        id: "qz8r2e",
        question: 'The variance of a binomial distribution is:',
        options: ['\\(nP\\)', '\\(nP(1-P)\\)', '\\(\\lambda\\)', '\\(\\sqrt{nP}\\)'],
        correct: 1
      },
      {
        id: "wnbo6k",
        question: 'The number of arrivals per hour is best modeled by the:',
        options: ['Binomial distribution', 'Poisson distribution', 'Normal distribution', 'Uniform distribution'],
        correct: 1
      },
      {
        id: "rdhwmb",
        question: 'For the Poisson distribution, the mean and variance are:',
        options: ['Both equal to \\(\\lambda\\)', 'Equal to \\(nP\\)', 'Always 0 and 1', 'Unrelated'],
        correct: 0
      },
      {
        id: "0qg4ts",
        question: 'The binomial requires that trials be:',
        options: ['Dependent', 'Independent with constant P', 'Continuous', 'Infinite'],
        correct: 1
      },
      {
        id: "zelvj6",
        question: '\\(F(x_0)=P(X\\le x_0)\\) is called the _______ probability function.',
        options: ['Marginal', 'Cumulative', 'Conditional', 'Joint'],
        correct: 1
      },
      {
        id: "29161o",
        question: 'In the Poisson formula, e is approximately:',
        options: ['3.14', '2.72', '1.61', '0.50'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "mh783x",
        sentence: 'A random variable with a countable set of values is _______.',
        answer: 'discrete'
      },
      {
        id: "qgcnjt",
        sentence: 'The probabilities of a discrete distribution must sum to _______.',
        answer: '1'
      },
      {
        id: "9yra2h",
        sentence: 'The expected value E(X) is the probability-weighted _______.',
        answer: 'average'
      },
      {
        id: "729d79",
        sentence: 'The mean of a binomial distribution is n times _______.',
        answer: 'P',
        hint: '\\(\\mu = nP\\).'
      },
      {
        id: "cmxdiy",
        sentence: 'The binomial variance is nP(1 minus _______).',
        answer: 'P'
      },
      {
        id: "xitdic",
        sentence: 'Counts of events in a fixed interval follow the _______ distribution.',
        answer: 'Poisson'
      },
      {
        id: "vmj7is",
        sentence: 'For the Poisson distribution, the mean equals the _______.',
        answer: 'variance'
      },
      {
        id: "m86x3x",
        sentence: 'The cumulative function F(x0) gives P(X ≤ _______).',
        answer: 'x0'
      }
    ],

    learn: {
      id: "kct3n7",
      content:
        '<h3>Discrete Random Variables</h3>' +
        '<p>A <strong>random variable</strong> attaches a number to each outcome of a random experiment — it turns “heads/tails” or “satisfied/unsatisfied” into something we can average and add. A <strong>discrete</strong> random variable takes a <em>countable</em> set of values (0, 1, 2, …): the number of defective items in a batch, claims filed in a day, guests who no-show. The point of this topic is that many business situations follow one of two famous patterns — the <strong>binomial</strong> and the <strong>Poisson</strong> — so once you recognise the pattern you get all the probabilities from a formula instead of collecting data.</p>' +

        '<h4>The probability distribution and its summaries</h4>' +
        '<p>A discrete <strong>probability distribution</strong> lists every value \\(x\\) with its probability \\(P(x)\\). Two rules make it valid: each \\(P(x)\\ge 0\\), and they sum to one (\\(\\sum_x P(x)=1\\)) — the variable must take <em>some</em> value. We summarise it just like a data set, but weighting by probability instead of counting:</p>' +
        '<div class="formula-box">\\[ \\mu = E(X) = \\sum_x x\\,P(x), \\qquad \\sigma^2 = E[(X-\\mu)^2] = \\sum_x (x-\\mu)^2 P(x) \\]</div>' +
        '<p>The <strong>expected value</strong> \\(E(X)\\) is the long-run average if the experiment were repeated endlessly — it need not be an attainable value (a family can’t have 1.93 days off, yet that is the expectation). The <strong>cumulative function</strong> \\(F(x_0)=P(X\\le x_0)\\) adds up probabilities from the bottom and is the key to “at most / at least / more than” questions.</p>' +

        '<h4>Binomial distribution — counting successes</h4>' +
        '<p>Use it when four conditions hold: a <strong>fixed number</strong> \\(n\\) of trials; each trial is a <strong>success/failure</strong> (Bernoulli); the success probability \\(P\\) is <strong>constant</strong>; and the trials are <strong>independent</strong>. Then \\(X=\\) number of successes follows:</p>' +
        '<div class="formula-box">\\[ P(x) = \\frac{n!}{x!\\,(n-x)!}\\,P^{x}(1-P)^{n-x}, \\qquad \\mu = nP, \\qquad \\sigma^2 = nP(1-P) \\]</div>' +
        '<p>The combination \\(\\binom{n}{x}\\) counts the orderings (which of the \\(n\\) trials succeeded), while \\(P^{x}(1-P)^{n-x}\\) is the probability of any one such ordering. The mean \\(nP\\) is pure intuition: flip 10 coins and you expect \\(10\\times0.5=5\\) heads.</p>' +

        '<h4>Poisson distribution — counting occurrences over an interval</h4>' +
        '<p>Use it for the number of times an event happens in a fixed window of time, space or area, when events occur independently at an average rate \\(\\lambda\\): arrivals per minute, breakdowns per week, flaws per metre. There is no fixed \\(n\\) — only a rate.</p>' +
        '<div class="formula-box">\\[ P(x) = \\frac{e^{-\\lambda}\\lambda^{x}}{x!}, \\qquad \\mu = \\sigma^2 = \\lambda \\]</div>' +
        '<p>Its signature property is that the <strong>mean equals the variance</strong> (both \\(\\lambda\\)) — a quick reality check on whether Poisson is the right model.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — expected value &amp; variance</h4>' +
        '<p>Days off per employee: \\(P(0,1,2,3,4,5) = (0.05, 0.30, 0.45, 0.10, 0.07, 0.03)\\).</p>' +
        '<div class="formula-box">\\[ \\mu = \\sum x\\,P(x) = 1.93, \\qquad \\sigma^2 = \\sum (x-\\mu)^2 P(x) = 1.15, \\qquad \\sigma = 1.07 \\]</div>' +
        '<p>So a typical employee takes about 1.93 days off, give or take roughly 1.07 days.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Which model? Binomial vs. Poisson</h4>' +
        '<p>Ask: is there a fixed number of yes/no trials? Then <strong>binomial</strong> (defective or not among 6 inspected items, \\(n=6\\)). Or are you counting occurrences over a continuous span with only a rate? Then <strong>Poisson</strong> (calls per hour, \\(\\lambda=4\\)). When \\(n\\) is large and \\(P\\) tiny, the binomial is well approximated by a Poisson with \\(\\lambda=nP\\).</p>' +
        '</div>' +

        '<div class="warning-box">' +
        '<h4><i class="fas fa-exclamation-triangle"></i> Common pitfalls</h4>' +
        '<p>• The binomial variance is \\(nP(1-P)\\), <strong>not</strong> \\(nP\\) — don’t reuse the mean.</p>' +
        '<p>• Forgetting the <strong>combination</strong> factor \\(\\binom{n}{x}\\): you need all the orderings, not just one.</p>' +
        '<p>• Using the binomial when trials are <strong>dependent</strong> or \\(P\\) drifts (e.g. sampling without replacement from a small lot) — the constant-\\(P\\), independence conditions fail.</p>' +
        '</div>' +

        '<p class="highlight">“At least / more than” is easiest through the complement: \\( P(X>a)=1-P(X\\le a) \\) using the cumulative function.</p>',
      image: null
    }
  },

  continuousRandomVariables: {
    id: "klf3ok",
    name: 'Continuous Random Variables',
    icon: 'fa-chart-area',
    color: '#10b981',
    shorts: [
        {
            "id": "cont-density",
            "title": "Density curves: probability is area",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Continuous random variables",
                    "subtitle": "Probability is area under the curve",
                    "narration": "A continuous variable can take any value in an interval, so we need a new tool."
                },
                {
                    "t": "pojam",
                    "term": "Probability density function",
                    "def": "A curve f of x that is at least 0 everywhere, with total area equal to 1. Probability is area under it.",
                    "narration": "A density function f of x is never negative, and the total area under it is one. Probability is the area over a range."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "A guest weight",
                    "tekst": "A weight could be 70, 70.4, 70.41 kilograms, with endless possible values.",
                    "likovi": [
                        {
                            "lik": "turist",
                            "poza": "stoji",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "vaga",
                            "natpis": "70.4 kg"
                        }
                    ],
                    "narration": "A guest weight could be seventy, seventy point four, seventy point four one, and so on. With infinitely many values, any one exact value has probability zero."
                },
                {
                    "t": "formula",
                    "latex": "P(a \\lt X \\lt b) = F(b) - F(a)",
                    "label": "Probability over a range",
                    "example": "P(X = 70.4) = 0, so single points never count",
                    "narration": "The probability between a and b equals F of b minus F of a, where F is the cumulative function."
                },
                {
                    "t": "pitanje",
                    "question": "For a continuous variable, P(X equals exactly 70) is...",
                    "options": [
                        "0",
                        "0.5",
                        "1",
                        "Depends on f"
                    ],
                    "correct": 0,
                    "explain": "A single point has no width, so the area under the curve is zero. We only ask about ranges.",
                    "narration": "For a continuous variable, what is the probability of exactly one value?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "f of x is at least 0 and total area is 1",
                        "Probability equals area over a range",
                        "Any single exact value has probability 0"
                    ],
                    "narration": "To sum up: probability is area, and single points have zero probability."
                }
            ]
        },
        {
            "id": "cont-normal",
            "title": "The normal distribution",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The normal distribution",
                    "subtitle": "The centrepiece of statistics",
                    "narration": "The bell curve is the most important continuous model in statistics."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Key features",
                    "items": [
                        "Bell-shaped and symmetric",
                        "Mean, median and mode coincide",
                        "mu sets the location, sigma the spread"
                    ],
                    "narration": "The normal curve is bell-shaped and symmetric. Mean, median and mode coincide, mu sets where the peak sits, and sigma sets its width."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Why it matters",
                    "items": [
                        "Many natural and business quantities are close to normal",
                        "Central Limit Theorem makes sample means normal",
                        "Underpins confidence intervals and tests"
                    ],
                    "narration": "It matters because many quantities are nearly normal, the Central Limit Theorem makes sample means normal, and it underpins confidence intervals and tests."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Bell-shaped guest data",
                    "tekst": "Guest weights pile up around the mean and thin out in both tails.",
                    "likovi": [
                        {
                            "lik": "turist",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "BELL CURVE"
                        }
                    ],
                    "narration": "Think of guest weights: most cluster near the average and fewer sit far away on either side, forming a symmetric bell."
                },
                {
                    "t": "pitanje",
                    "question": "In a normal distribution, sigma controls...",
                    "options": [
                        "The location of the peak",
                        "How wide the bell is",
                        "The total area",
                        "The number of modes"
                    ],
                    "correct": 1,
                    "explain": "Mu sets the location of the peak. Sigma sets the spread, so a larger sigma gives a wider bell.",
                    "narration": "In a normal distribution, what does sigma control?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Symmetric bell, mean equals median equals mode",
                        "mu is location, sigma is spread",
                        "It underpins nearly all inference"
                    ],
                    "narration": "In short: a symmetric bell with location mu and spread sigma, and the foundation of inference."
                }
            ]
        },
        {
            "id": "cont-zscore",
            "title": "The Z-score in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Standardising with Z",
                    "subtitle": "One universal yardstick",
                    "narration": "There is a different normal curve for every mu and sigma, so we convert them to one."
                },
                {
                    "t": "formula",
                    "latex": "Z = \\frac{X-\\mu}{\\sigma} \\sim N(0,1)",
                    "label": "Z-score",
                    "example": "X = 90, mu = 80, sigma = 10: Z = 1",
                    "narration": "Z equals X minus mu, divided by sigma. It follows the standard normal with mean zero and variance one."
                },
                {
                    "t": "pojam",
                    "term": "What Z means",
                    "def": "Z is how many standard deviations a value is from the mean. Z equals 2 means two SDs above average.",
                    "narration": "The Z-score tells us how many standard deviations a value sits from the mean. A Z of two means two standard deviations above average."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "A room rate",
                    "tekst": "Mean 80, sigma 10: a rate of 90 euros is one standard deviation above the mean.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kalkulator",
                            "natpis": "Z = 10 / 10 = 1"
                        }
                    ],
                    "narration": "If rates have a mean of eighty and sigma of ten, a rate of ninety is ten above the mean, which is one standard deviation. So Z equals one."
                },
                {
                    "t": "pitanje",
                    "question": "X is normal with mean 80 and sigma 10. What is Z for X equal to 60?",
                    "options": [
                        "-2",
                        "2",
                        "-20",
                        "0.5"
                    ],
                    "correct": 0,
                    "explain": "Z equals 60 minus 80, over 10, which is minus 20 over 10, so minus 2. It is two SDs below the mean.",
                    "narration": "X has mean eighty and sigma ten. What is the Z-score for X equals sixty?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Z equals X minus mu over sigma",
                        "Z counts standard deviations from the mean",
                        "One table serves every normal distribution"
                    ],
                    "narration": "To sum up: standardise with Z, then every normal probability is a lookup on one table."
                }
            ]
        },
        {
            "id": "cont-worked-example",
            "title": "A normal probability, step by step",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Worked example",
                    "subtitle": "Find P(X greater than 60)",
                    "narration": "X is normal with mean 80 and variance 100. Let us find the probability that X exceeds 60."
                },
                {
                    "t": "pojam",
                    "term": "Step 1: use sigma",
                    "def": "Variance 100 means sigma equals the square root of 100, which is 10. Never plug 100 into Z.",
                    "narration": "The variance is one hundred, so sigma is its square root, ten. A common mistake is to use one hundred in the Z-score."
                },
                {
                    "t": "formula",
                    "latex": "Z = \\frac{60-80}{10} = -2",
                    "label": "Step 2: standardise",
                    "example": "Want P(X above 60) = P(Z above -2)",
                    "narration": "Z equals sixty minus eighty over ten, which is minus two."
                },
                {
                    "t": "formula",
                    "latex": "P(Z \\gt -2) = 1 - P(Z \\lt -2) = 1 - 0.0228 = 0.9772",
                    "label": "Step 3: tables are left-tail",
                    "example": "About 97.7 percent lies above 60",
                    "narration": "The table gives the left tail, so for greater than we take the complement: one minus point oh two two eight, which is point nine seven seven two."
                },
                {
                    "t": "pitanje",
                    "question": "The standard normal table gives P(Z less than z). How do you get P(Z greater than z)?",
                    "options": [
                        "Read it directly",
                        "Take 1 minus the table value",
                        "Double the table value",
                        "Use sigma squared"
                    ],
                    "correct": 1,
                    "explain": "Tables give the left tail. A greater than question needs the complement, one minus the table value.",
                    "narration": "The table gives left-tail probabilities. How do we get a greater than probability?"
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Check with the empirical rule",
                    "tekst": "60 is two SDs below the mean, so about 97.7 percent of values lie above it.",
                    "likovi": [
                        {
                            "lik": "profesor",
                            "poza": "pokazuje",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "97.7% above 60"
                        }
                    ],
                    "narration": "This agrees with the empirical rule: sixty is two standard deviations below the mean, so nearly everything lies above it, about ninety-seven point seven per cent."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Convert variance to sigma before standardising",
                        "Tables are left-tail: use the complement for greater than",
                        "The normal has infinite range, mass within 3 sigma"
                    ],
                    "narration": "In short: take the square root of the variance, standardise, and mind the left-tail table."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "m76omn",
        question: 'What is a continuous random variable?',
        answer: 'A variable that can take ANY value within an interval (weight, time, temperature). Because there are infinitely many possible values, the probability of any single exact value is zero.'
      },
      {
        id: "bcfl2v",
        question: 'What are the properties of a probability density function f(x)?',
        answer: '\\( f(x) \\ge 0 \\) for all \\(x\\); the total area under \\(f(x)\\) equals 1; and the probability that X lies between two values is the AREA under the curve between them.'
      },
      {
        id: "amv1fl",
        question: 'How is probability found for a continuous variable?',
        answer: 'As an area under the density curve: \\( P(a < X < b) = F(b) - F(a) \\), where \\(F\\) is the cumulative distribution function. Single-point probabilities are zero.'
      },
      {
        id: "bnu4dv",
        question: 'What are the key features of the normal distribution?',
        answer: 'It is bell-shaped and symmetric; its mean, median and mode are equal; its location is set by \\(\\mu\\) and its spread by \\(\\sigma\\); and it has an infinite theoretical range.'
      },
      {
        id: "0yhzp9",
        question: 'How do you standardize a normal variable?',
        answer: 'Convert X into a Z-score by subtracting the mean and dividing by the standard deviation:\n\\( Z = \\dfrac{X-\\mu}{\\sigma} \\).'
      },
      {
        id: "mk7f3c",
        question: 'What is the standard normal distribution?',
        answer: 'The normal distribution with mean 0 and variance 1, written \\( Z \\sim N(0,1) \\). Any normal variable can be transformed to it to use the Z-table.'
      },
      {
        id: "5m1jk1",
        question: 'How do you find \\(P(X > c)\\) using the Z-table?',
        answer: 'Standardize: \\( Z = \\dfrac{c-\\mu}{\\sigma} \\). The table gives \\(P(Z<z)\\), so use the complement: \\( P(X>c) = 1 - P(Z < z) \\).'
      },
      {
        id: "ni1n9c",
        question: 'Why is the normal distribution so widely used?',
        answer: 'It approximates many real-world variables; sample means become approximately normal for large \\(n\\) (Central Limit Theorem); its probabilities are easy to compute; and it underlies much of statistical inference.'
      },
      {
        id: "7ocguo",
        question: 'How do you compute \\(P(a < X < b)\\) for a normal variable?',
        answer: 'Standardize both ends and subtract cumulative probabilities:\n\\( P(a<X<b) = P\\!\\left(Z < \\dfrac{b-\\mu}{\\sigma}\\right) - P\\!\\left(Z < \\dfrac{a-\\mu}{\\sigma}\\right) \\).'
      },
      {
        id: "f3827l",
        question: 'What is a standardized random variable’s mean and variance?',
        answer: 'After the transformation \\( Z = (X-\\mu)/\\sigma \\), the new variable has mean 0 and variance 1 — regardless of the original units.'
      }
    ],

    quiz: [
      {
        id: "h2ebci",
        question: 'For a continuous random variable, the probability of any single exact value is:',
        options: ['1', '0.5', '0', 'Undefined'],
        correct: 2
      },
      {
        id: "dg5dn8",
        question: 'Probability for a continuous variable corresponds to:',
        options: ['A bar height', 'An area under the density curve', 'A single point', 'A frequency count'],
        correct: 1
      },
      {
        id: "wq143n",
        question: 'The total area under any probability density function equals:',
        options: ['0', '0.5', '1', 'n'],
        correct: 2
      },
      {
        id: "8xh6i6",
        question: 'In a normal distribution, the mean, median and mode are:',
        options: ['All different', 'Equal', 'Always zero', 'Skewed'],
        correct: 1
      },
      {
        id: "7pb86e",
        question: 'The standardized normal variable Z equals:',
        options: ['\\((X-\\mu)/\\sigma\\)', '\\(X\\mu\\)', '\\(\\sigma/\\mu\\)', '\\(X-\\sigma\\)'],
        correct: 0
      },
      {
        id: "vadqkt",
        question: 'The standard normal distribution has mean and variance:',
        options: ['0 and 1', '1 and 0', '\\(\\mu\\) and \\(\\sigma\\)', '0 and 0'],
        correct: 0
      },
      {
        id: "isqi8k",
        question: 'If the Z-table gives \\(P(Z<z)\\), then \\(P(Z>z)\\) equals:',
        options: ['\\(P(Z<z)\\)', '\\(1-P(Z<z)\\)', '\\(2P(Z<z)\\)', '\\(z\\)'],
        correct: 1
      },
      {
        id: "kacdv5",
        question: 'The normal distribution is:',
        options: ['Skewed right', 'Bell-shaped and symmetric', 'Discrete', 'Bounded at 0 and 1'],
        correct: 1
      },
      {
        id: "95w5lx",
        question: 'Standardizing converts X (units) into Z (units of):',
        options: ['Dollars', 'Standard deviations from the mean', 'Counts', 'Percentages'],
        correct: 1
      },
      {
        id: "5fn382",
        question: 'For \\(X \\sim N(80,100)\\), the standard deviation is:',
        options: ['100', '10', '80', '1'],
        correct: 1
      }
    ],

    fillBlanks: [
      {
        id: "jn5avd",
        sentence: 'A variable that can take any value in an interval is _______.',
        answer: 'continuous'
      },
      {
        id: "mq85ox",
        sentence: 'For a continuous variable, probability equals the _______ under the density curve.',
        answer: 'area'
      },
      {
        id: "nwq40e",
        sentence: 'The total area under a density function equals _______.',
        answer: '1'
      },
      {
        id: "x7aa9h",
        sentence: 'The normal distribution is bell-shaped and _______.',
        answer: 'symmetric'
      },
      {
        id: "suvnus",
        sentence: 'The Z-score equals (X minus mu) divided by _______.',
        answer: 'sigma',
        hint: '\\(Z=(X-\\mu)/\\sigma\\).'
      },
      {
        id: "mm6jti",
        sentence: 'The standard normal distribution has mean _______.',
        answer: '0'
      },
      {
        id: "esnj0t",
        sentence: 'The standard normal distribution has variance _______.',
        answer: '1'
      },
      {
        id: "fwxuko",
        sentence: 'Converting X to a Z-score is called _______.',
        answer: 'standardizing'
      }
    ],

    learn: {
      id: "vqi4fc",
      content:
        '<h3>Continuous Random Variables</h3>' +
        '<p>A <strong>continuous</strong> random variable can take <em>any</em> value in an interval — a guest’s weight could be 70 kg, 70.4 kg, 70.41 kg, and so on without limit. Because there are infinitely many possible values, the probability of any single exact value is <strong>zero</strong>, and we can only sensibly ask about <em>ranges</em>. This forces a different tool from the discrete world: instead of a list of probabilities we use a smooth curve.</p>' +

        '<h4>From a list to a density curve</h4>' +
        '<p>A continuous variable is described by a <strong>probability density function</strong> \\(f(x)\\). Two properties define it: \\(f(x)\\ge 0\\) everywhere, and the <strong>total area under the curve is 1</strong>. Probability is <strong>area</strong>: the chance of landing between \\(a\\) and \\(b\\) is the area under \\(f(x)\\) over that span, which the cumulative function \\(F\\) computes:</p>' +
        '<div class="formula-box">\\[ P(a < X < b) = F(b) - F(a) = \\text{area under } f(x) \\text{ from } a \\text{ to } b \\]</div>' +
        '<p>Because single points have zero probability, \\(P(X<a)\\) and \\(P(X\\le a)\\) are identical here — a sharp break from discrete variables, where the endpoint matters.</p>' +

        '<h4>The normal distribution — the centrepiece</h4>' +
        '<p>The <strong>normal</strong> (Gaussian) distribution is the most important continuous model in all of statistics. It is <strong>bell-shaped and symmetric</strong>, so its mean, median and mode coincide; \\(\\mu\\) sets its <em>location</em> (where the peak sits) and \\(\\sigma\\) its <em>spread</em> (how wide the bell is). It matters so much for three reasons: many natural and business quantities are approximately normal; the <strong>Central Limit Theorem</strong> (next topic) makes sample means normal even when the data are not; and it underpins nearly every confidence interval and test in K2.</p>' +

        '<h4>Standardising: the Z-score</h4>' +
        '<p>There is a different normal curve for every \\((\\mu,\\sigma)\\), so we can’t table them all. The trick is to convert any normal variable to one universal yardstick — the <strong>standard normal</strong> \\(N(0,1)\\), with mean 0 and variance 1 — using the <strong>Z-score</strong>:</p>' +
        '<div class="formula-box">\\[ Z = \\frac{X-\\mu}{\\sigma} \\sim N(0,1) \\]</div>' +
        '<p>A Z-score answers “<strong>how many standard deviations is this value from the mean?</strong>” \\(Z=2\\) means two SDs above average. That single idea is what lets us compare a test score to a height, or read every normal probability off one standard table.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — a normal probability</h4>' +
        '<p>\\( X \\sim N(\\mu=80,\\ \\sigma^2=100) \\), so \\( \\sigma = \\sqrt{100} = 10 \\). Find \\(P(X>60)\\):</p>' +
        '<div class="formula-box">\\[ Z = \\frac{60-80}{10} = -2 \\;\\Rightarrow\\; P(X>60) = P(Z>-2) = 1 - P(Z<-2) \\approx 0.977 \\]</div>' +
        '<p>So about 97.7% of the distribution lies above 60 — consistent with the empirical rule, since 60 is two SDs below the mean.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Reading the Z-table</h4>' +
        '<p>Standard tables give the <strong>left-tail</strong> \\(P(Z<z)\\). For a right tail use \\(1-P(Z<z)\\); for a middle band subtract two cumulative values, \\(P(a<X<b)=P(Z<z_b)-P(Z<z_a)\\). By symmetry \\(P(Z<-z)=1-P(Z<z)\\), so the negative half of the table is just a mirror of the positive half.</p>' +
        '</div>' +

        '<div class="warning-box">' +
        '<h4><i class="fas fa-exclamation-triangle"></i> Common pitfalls</h4>' +
        '<p>• Mixing up <strong>variance and standard deviation</strong>: if \\(N(80,100)\\) gives the variance, you must use \\(\\sigma=10\\) in the Z-score, not 100.</p>' +
        '<p>• Forgetting the table is <strong>left-tail</strong> — a “greater than” question needs the complement.</p>' +
        '<p>• Treating the normal as bounded: it has an <strong>infinite</strong> theoretical range, even though almost all mass sits within \\(\\pm3\\sigma\\).</p>' +
        '</div>' +

        '<p class="highlight">Standardising is the universal move: turn \\(X\\) into \\(Z=(X-\\mu)/\\sigma\\), then every normal probability becomes one lookup on the same table.</p>',
      image: null
    }
  },

  samplingDistributions: {
    id: "mu3jeq",
    name: 'Sampling Distributions',
    icon: 'fa-vials',
    color: '#ef4444',
    shorts: [
        {
            "id": "samp-standard-error",
            "title": "Standard error in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Standard error",
                    "subtitle": "How much does a sample mean wobble?",
                    "narration": "One sample gives one mean, but another sample would give a different one. How far off might we be? That is what standard error measures."
                },
                {
                    "t": "pojam",
                    "term": "Sampling distribution",
                    "def": "The distribution of a statistic, such as x bar, over every possible sample of size n. It is centred on the true mean mu.",
                    "narration": "Imagine drawing every possible sample of size n and collecting all the sample means. Those means form the sampling distribution, centred on the true mean mu."
                },
                {
                    "t": "formula",
                    "latex": "\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}}",
                    "label": "Standard error of the mean",
                    "example": "Sigma 10, n 25: error is 10 over 5, which equals 2",
                    "narration": "The standard error is sigma divided by the square root of n. With sigma ten and a sample of twenty five, the standard error is ten over five, which is two."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Four times the data",
                    "tekst": "With n 100 instead of 25, the standard error falls from 2 to 1.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "graf",
                            "natpis": "SE 2 TO 1"
                        }
                    ],
                    "narration": "Now take a hundred guests instead of twenty five. That is four times the data, and the error drops from two to one. Halving the error costs four times the sample."
                },
                {
                    "t": "pitanje",
                    "question": "What does the standard error describe?",
                    "options": [
                        "Spread of individual values",
                        "Typical sample-to-sample variability of x bar",
                        "The sample size",
                        "The population mean"
                    ],
                    "correct": 1,
                    "explain": "Standard deviation describes individuals; standard error describes how much the sample statistic varies between samples.",
                    "narration": "What does the standard error describe? Pick the best answer."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Standard error equals sigma over root n",
                        "The sample mean is unbiased: its centre is mu",
                        "Halving the error needs four times the data"
                    ],
                    "narration": "So: standard error is sigma over root n, the sample mean is centred on mu, and halving the error needs four times the data."
                }
            ]
        },
        {
            "id": "samp-central-limit",
            "title": "Central Limit Theorem in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Central Limit Theorem",
                    "subtitle": "Why averages go normal",
                    "narration": "Incomes are skewed and sales are lumpy, yet averages behave nicely. Here is why."
                },
                {
                    "t": "pojam",
                    "term": "Central Limit Theorem",
                    "def": "For a large enough sample, the sampling distribution of x bar is approximately normal, whatever the shape of the population.",
                    "narration": "The Central Limit Theorem says that for a large enough sample, the distribution of the sample mean is approximately normal, whatever shape the population has."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Rules of thumb",
                    "items": [
                        "Large sample: n greater than 25, often n of 30 or more",
                        "If the population is normal, x bar is normal for any n",
                        "It describes the mean, not the raw data"
                    ],
                    "narration": "A common rule is a sample bigger than twenty five, often thirty or more. If the population is already normal, the mean is normal for any n. And it describes the mean, never the raw data."
                },
                {
                    "t": "prizor",
                    "pozadina": "ucionica",
                    "naslov": "Skewed data, normal means",
                    "tekst": "Even lumpy daily sales give bell-shaped averages once n is large.",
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
                            "natpis": "MEANS"
                        }
                    ],
                    "narration": "Even if daily restaurant sales are lumpy and skewed, the averages of many samples form a bell shape. That is the magic of the theorem."
                },
                {
                    "t": "pitanje",
                    "question": "The CLT changes the shape of the population.",
                    "options": [
                        "True",
                        "False: it describes the distribution of the mean"
                    ],
                    "correct": 1,
                    "explain": "The population stays as it is. The CLT tells us about the distribution of sample means.",
                    "narration": "True or false: the Central Limit Theorem changes the shape of the population."
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Large n makes x bar approximately normal",
                        "Normal population: x bar normal for any n",
                        "Population itself is unchanged"
                    ],
                    "narration": "To sum up: with a large sample the mean is roughly normal, with a normal population it is normal for any n, and the population itself never changes."
                }
            ]
        },
        {
            "id": "samp-z-sample-mean",
            "title": "Z for a sample mean in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Z for a sample mean",
                    "subtitle": "Standardise with the standard error",
                    "narration": "The most common mistake is dividing by sigma instead of the standard error. Let us avoid it."
                },
                {
                    "t": "formula",
                    "latex": "Z = \\frac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}}",
                    "label": "Standardising a sample mean",
                    "example": "Raises: mu 12.2, sigma 3.6, n 9, x bar 14.4",
                    "narration": "To standardise a sample mean, subtract mu and divide by sigma over root n, not by sigma alone."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Annual raises",
                    "tekst": "Raises are normal with mean 12.2 per cent and sigma 3.6. Sample of 9: standard error is 3.6 over 3, which is 1.2.",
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
                            "natpis": "SE = 1.2"
                        }
                    ],
                    "narration": "Raises have mean twelve point two per cent and sigma three point six. For nine people the standard error is three point six over three, which is one point two."
                },
                {
                    "t": "formula",
                    "latex": "Z = \\frac{14.4-12.2}{1.2} = 1.83",
                    "label": "Probability above 14.4 per cent",
                    "example": "P(x bar greater than 14.4) = 1 - 0.9664 = 0.0336",
                    "narration": "Z is two point two divided by one point two, about one point eight three. The chance of a mean above fourteen point four is about three point four per cent."
                },
                {
                    "t": "pitanje",
                    "question": "Which denominator standardises a sample mean?",
                    "options": [
                        "Sigma",
                        "Sigma over root n",
                        "n",
                        "Sigma times root n"
                    ],
                    "correct": 1,
                    "explain": "A sample mean has spread sigma over root n, the standard error, not sigma.",
                    "narration": "Which denominator do we use when standardising a sample mean?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Z equals x bar minus mu, over sigma over root n",
                        "Use the standard error, not sigma",
                        "Here the probability was about 3.4 per cent"
                    ],
                    "narration": "Remember: divide by the standard error, not sigma. In our example the chance was about three point four per cent."
                }
            ]
        },
        {
            "id": "samp-sample-proportion",
            "title": "Sample proportions in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Sample proportions",
                    "subtitle": "The same idea for percentages",
                    "narration": "A hotel wants the share of guests who book breakfast. That share is also a sample statistic."
                },
                {
                    "t": "pojam",
                    "term": "Sample proportion",
                    "def": "p hat equals x over n, the fraction of successes in the sample. It is approximately normal when n times P times 1 minus P exceeds 5.",
                    "narration": "The sample proportion p hat is the number of successes divided by n. It is approximately normal when n times P times one minus P is greater than five."
                },
                {
                    "t": "formula",
                    "latex": "\\sigma_{\\hat{p}} = \\sqrt{\\frac{P(1-P)}{n}}",
                    "label": "Standard error of p hat",
                    "example": "P 0.4, n 100: root of 0.24 over 100 is about 0.049",
                    "narration": "The standard error is the square root of P times one minus P over n. With P point four and n one hundred, that is the root of point zero zero two four, about point zero four nine."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Breakfast bookings",
                    "tekst": "40 per cent of guests book breakfast. A sample of 100 guests has p hat near 0.4, give or take 0.049.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "registrator",
                            "natpis": "GUESTS"
                        }
                    ],
                    "narration": "Say forty per cent of hotel guests book breakfast. In a sample of one hundred, p hat will sit near point four, give or take about point zero five."
                },
                {
                    "t": "pitanje",
                    "question": "When should the finite-population correction be used?",
                    "options": [
                        "Always",
                        "When sampling without replacement and n exceeds about 5 per cent of N",
                        "Only when n is below 30",
                        "Only for proportions"
                    ],
                    "correct": 1,
                    "explain": "With n above about 5 per cent of N, multiply the standard error by the root of N minus n over N minus 1.",
                    "narration": "When do we apply the finite population correction?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "p hat is approximately normal if nP(1-P) is above 5",
                        "Standard error is root of P(1-P) over n",
                        "Correct for large n relative to N"
                    ],
                    "narration": "So p hat is roughly normal when n P one minus P exceeds five, its error is the root of P one minus P over n, and we correct when n is large relative to N."
                }
            ]
        }
    ],

    flashcards: [
      {
        id: "i4hx7b",
        question: 'What is a sampling distribution?',
        answer: 'The distribution of all possible values of a statistic (e.g. the sample mean) for a given sample size taken from a population. Different samples give different statistic values, and the sampling distribution describes that variability.'
      },
      {
        id: "t1rakg",
        question: 'Write the standard error of the mean and explain it.',
        answer: '\\( \\sigma_{\\bar{x}} = \\dfrac{\\sigma}{\\sqrt{n}} \\)\nIt measures how much the sample mean varies from sample to sample. It DECREASES as the sample size \\(n\\) grows — larger samples give more precise means.'
      },
      {
        id: "igx33e",
        question: 'If the population is normal, what is the sampling distribution of \\(\\bar{x}\\)?',
        answer: 'Also normal, with the same mean and a smaller spread:\n\\( \\mu_{\\bar{x}} = \\mu, \\qquad \\sigma_{\\bar{x}} = \\dfrac{\\sigma}{\\sqrt{n}} \\).'
      },
      {
        id: "e0neys",
        question: 'State the Central Limit Theorem.',
        answer: 'For a large enough sample size, the sampling distribution of the sample mean is approximately NORMAL even if the population is NOT normal — with mean \\(\\mu\\) and standard error \\(\\sigma/\\sqrt{n}\\).'
      },
      {
        id: "c88tti",
        question: 'How large is “large enough” for the CLT?',
        answer: 'For most distributions \\( n > 25 \\) (often stated as \\(n \\ge 30\\)) gives a nearly normal sampling distribution. If the population is already normal, \\(\\bar{x}\\) is normal for any \\(n\\).'
      },
      {
        id: "mw5xcf",
        question: 'Write the Z-value for the sampling distribution of the mean.',
        answer: '\\( Z = \\dfrac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}} \\)\n— standardize the sample mean using the standard error in the denominator.'
      },
      {
        id: "tbo1oq",
        question: 'When do you apply the finite population correction?',
        answer: 'When sampling WITHOUT replacement and the sample is large relative to the population (\\(n\\) more than about 5% of \\(N\\)). Then multiply the standard error by \\( \\sqrt{\\dfrac{N-n}{N-1}} \\).'
      },
      {
        id: "3vhz53",
        question: 'Define the sample proportion and its sampling distribution.',
        answer: '\\( \\hat{p} = \\dfrac{x}{n} \\) estimates the population proportion \\(P\\). For large \\(n\\) (when \\(nP(1-P)>5\\)) it is approximately normal with\n\\( E(\\hat{p}) = P, \\qquad \\sigma_{\\hat{p}} = \\sqrt{\\dfrac{P(1-P)}{n}} \\).'
      },
      {
        id: "ywkwh9",
        question: 'Write the Z-value for a sample proportion.',
        answer: '\\( Z = \\dfrac{\\hat{p}-P}{\\sqrt{P(1-P)/n}} \\)\n— standardize the sample proportion using its standard error.'
      },
      {
        id: "9rkyuf",
        question: 'Why does a larger sample give a more reliable estimate?',
        answer: 'Because the standard error \\( \\sigma/\\sqrt{n} \\) shrinks as \\(n\\) increases, the sampling distribution becomes narrower, so sample statistics cluster more tightly around the true parameter.'
      }
    ],

    quiz: [
      {
        id: "fsdn60",
        question: 'The distribution of all possible values of a statistic is a:',
        options: ['Population distribution', 'Sampling distribution', 'Frequency distribution', 'Density function'],
        correct: 1
      },
      {
        id: "fokl90",
        question: 'The standard error of the mean equals:',
        options: ['\\(\\sigma\\)', '\\(\\sigma/\\sqrt{n}\\)', '\\(\\sigma^2/n\\)', '\\(\\sqrt{n}\\,\\sigma\\)'],
        correct: 1
      },
      {
        id: "6px3qv",
        question: 'As the sample size increases, the standard error of the mean:',
        options: ['Increases', 'Decreases', 'Stays the same', 'Becomes 1'],
        correct: 1
      },
      {
        id: "q7bt9n",
        question: 'The Central Limit Theorem says the sampling distribution of the mean is approximately:',
        options: ['Uniform', 'Normal', 'Binomial', 'Skewed'],
        correct: 1
      },
      {
        id: "abmeom",
        question: 'The Z-value for a sample mean uses which denominator?',
        options: ['\\(\\sigma\\)', '\\(\\sigma/\\sqrt{n}\\)', '\\(n\\)', '\\(s^2\\)'],
        correct: 1
      },
      {
        id: "ghnpfk",
        question: 'The mean of the sampling distribution of \\(\\bar{x}\\) equals:',
        options: ['\\(\\mu/n\\)', '\\(\\mu\\)', '0', '\\(\\sigma\\)'],
        correct: 1
      },
      {
        id: "e1zgj4",
        question: 'The standard error of a sample proportion is:',
        options: ['\\(\\sqrt{P(1-P)/n}\\)', '\\(P(1-P)\\)', '\\(\\sigma/\\sqrt{n}\\)', '\\(P/n\\)'],
        correct: 0
      },
      {
        id: "mcgp6w",
        question: 'A common rule of thumb for the CLT to apply is:',
        options: ['\\(n>5\\)', '\\(n>25\\) (often \\(n\\ge 30\\))', '\\(n>500\\)', '\\(n=1\\)'],
        correct: 1
      },
      {
        id: "hyr6cz",
        question: 'The finite population correction is used when sampling:',
        options: ['With replacement', 'Without replacement and n > ~5% of N', 'From a normal population only', 'When n = 1'],
        correct: 1
      },
      {
        id: "1ky0kw",
        question: 'The expected value of the sample proportion \\(\\hat p\\) is:',
        options: ['\\(P\\)', '\\(0\\)', '\\(n\\)', '\\(1-P\\)'],
        correct: 0
      }
    ],

    fillBlanks: [
      {
        id: "jfdhzy",
        sentence: 'The distribution of a statistic over all possible samples is a _______ distribution.',
        answer: 'sampling'
      },
      {
        id: "cuwved",
        sentence: 'The standard error of the mean is sigma divided by the square root of _______.',
        answer: 'n',
        hint: '\\(\\sigma_{\\bar x}=\\sigma/\\sqrt{n}\\).'
      },
      {
        id: "21x77a",
        sentence: 'As n increases, the standard error _______.',
        answer: 'decreases'
      },
      {
        id: "pkvhbm",
        sentence: 'The Central Limit Theorem makes the sample mean approximately _______.',
        answer: 'normal'
      },
      {
        id: "dmym48",
        sentence: 'The mean of the sampling distribution of x-bar equals the population _______.',
        answer: 'mean'
      },
      {
        id: "eczgf7",
        sentence: 'The sample proportion p-hat equals x divided by _______.',
        answer: 'n'
      },
      {
        id: "fznpe3",
        sentence: 'The CLT applies even when the population is not _______.',
        answer: 'normal'
      },
      {
        id: "9iabrb",
        sentence: 'A larger sample gives a more _______ estimate of the parameter.',
        answer: 'precise'
      }
    ],

    learn: {
      id: "odcq1o",
      content:
        '<h3>Sampling Distributions</h3>' +
        '<p>This topic is the hinge between description and inference — the single most important idea in the course. The puzzle it solves: we take <em>one</em> sample and compute one \\(\\bar{x}\\), but a different sample would have given a different \\(\\bar{x}\\). So how far might our \\(\\bar{x}\\) be from the true \\(\\mu\\)? To answer that we imagine the statistic itself as a random variable with its own distribution.</p>' +

        '<h4>What a sampling distribution is</h4>' +
        '<p>Imagine drawing <em>every</em> possible sample of size \\(n\\), computing the mean of each, and collecting those means. Their distribution is the <strong>sampling distribution of the mean</strong>. It is centred on the true parameter, and its spread — called the <strong>standard error</strong> — measures the typical sample-to-sample variability of \\(\\bar{x}\\):</p>' +
        '<div class="formula-box">\\[ \\mu_{\\bar{x}} = \\mu, \\qquad \\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}} \\]</div>' +
        '<p>Two things to read here. First, \\(\\mu_{\\bar{x}}=\\mu\\): the sample mean is <strong>unbiased</strong> — on average it hits the target. Second, the \\(\\sqrt{n}\\) in the denominator means the standard error <strong>shrinks as \\(n\\) grows</strong>, but only with the square root, so halving the error needs four times the data. That is the precise cost of precision.</p>' +

        '<h4>The Central Limit Theorem (CLT)</h4>' +
        '<p>The result that makes inference possible: for a <strong>large enough</strong> sample, the sampling distribution of \\(\\bar{x}\\) is approximately <strong>normal</strong> — <em>regardless of the population’s shape</em>. Skewed incomes, lumpy sales, anything: average enough of them and the averages go normal. A common rule of thumb is \\(n>25\\) (often stated \\(n\\ge 30\\)); if the population is already normal, \\(\\bar{x}\\) is normal for <em>any</em> \\(n\\). Once we know \\(\\bar{x}\\) is normal we can standardise it:</p>' +
        '<div class="formula-box">\\[ Z = \\frac{\\bar{x}-\\mu}{\\sigma/\\sqrt{n}} \\]</div>' +
        '<p>Note the denominator is the standard <em>error</em> \\(\\sigma/\\sqrt{n}\\), not \\(\\sigma\\) — we are standardising a sample mean, not a single observation.</p>' +

        '<div class="example-box">' +
        '<h4>Worked example — probability for a sample mean</h4>' +
        '<p>Annual raises are \\(N(\\mu=12.2\\%,\\ \\sigma=3.6\\%)\\). For a sample of \\(n=9\\), find \\(P(\\bar{x}>14.4\\%)\\):</p>' +
        '<div class="formula-box">\\[ Z = \\frac{14.4-12.2}{3.6/\\sqrt{9}} = \\frac{2.2}{1.2} = 1.83 \\;\\Rightarrow\\; P(\\bar{x}>14.4) = 1 - P(Z<1.83) \\approx 0.0336 \\]</div>' +
        '<p>Only about a 3.4% chance the sample average exceeds 14.4% — the \\(\\sqrt{n}\\) makes the mean far less variable than a single raise would be.</p>' +
        '</div>' +

        '<div class="tip-box">' +
        '<h4>Sample proportions work the same way</h4>' +
        '<p>The sample proportion \\( \\hat{p}=x/n \\) (the fraction of “successes”) is also approximately normal when \\(nP(1-P)>5\\), with \\( E(\\hat{p})=P \\) and standard error \\( \\sigma_{\\hat{p}}=\\sqrt{\\frac{P(1-P)}{n}} \\), standardised by \\( Z=\\frac{\\hat{p}-P}{\\sigma_{\\hat{p}}} \\). When sampling <strong>without replacement</strong> and \\(n\\) exceeds about 5% of \\(N\\), multiply the standard error by the finite-population correction \\(\\sqrt{\\frac{N-n}{N-1}}\\).</p>' +
        '</div>' +

        '<div class="warning-box">' +
        '<h4><i class="fas fa-exclamation-triangle"></i> Common pitfalls</h4>' +
        '<p>• Using \\(\\sigma\\) instead of the <strong>standard error</strong> \\(\\sigma/\\sqrt{n}\\) when standardising a sample mean — the most common error in K2.</p>' +
        '<p>• Thinking the CLT changes the <strong>population</strong>: it describes the distribution of the <em>mean</em>, not the raw data.</p>' +
        '<p>• Confusing standard deviation (spread of individuals) with standard <strong>error</strong> (spread of the sample statistic).</p>' +
        '</div>' +

        '<p class="highlight">The standard error \\( \\sigma/\\sqrt{n} \\) is the engine of inference: it is why bigger samples give tighter, more trustworthy estimates — and it is exactly what confidence intervals and hypothesis tests in K2 are built on.</p>',
      image: null
    }
  }
};

// Izloži na window — IME mora odgovarati data/catalog.js -> content.resolve
if (typeof window !== 'undefined') { window.statisticsM1 = statisticsM1; }
if (typeof module !== 'undefined' && module.exports) { module.exports = statisticsM1; }
