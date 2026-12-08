// ===== ACCOUNTING: ACCOUNTING CYCLE & ADJUSTMENTS =====
// Category 4 of Accounting Theory

const accountingCycleData = {
    id: "31q4l7",
    name: "Accounting Cycle",
    icon: "fa-rotate",
    color: "#0891b2",
    shorts: [
        {
            "id": "cycle-cash-accrual",
            "title": "Cash vs accrual in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Cash vs accrual",
                    "subtitle": "Two ways to decide when to record revenue and expenses",
                    "narration": "Two accounting methods decide when a hotel records its money. Let us compare them."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Cash basis",
                        "title": "When cash moves",
                        "text": "Revenue when cash is received, expense when cash is paid. Simple, but not GAAP compliant."
                    },
                    "right": {
                        "label": "Accrual basis",
                        "title": "When earned or incurred",
                        "text": "Revenue when earned, expense when incurred. Required by GAAP and used by most businesses."
                    },
                    "narration": "Cash basis records when money moves. Accrual basis records when revenue is earned and when expenses are incurred. G A A P requires accrual."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Room service on Dec 31",
                    "tekst": "The guest pays on Jan 5. Which month holds the revenue?",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        },
                        {
                            "lik": "racunovodja",
                            "poza": "sjedi",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "racun",
                            "natpis": "ROOM SERVICE"
                        }
                    ],
                    "narration": "A hotel provides room service on December thirty first, and the guest pays on January fifth. When do we record the revenue?"
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Cash basis",
                        "title": "January",
                        "text": "Revenue is recorded when the cash is paid."
                    },
                    "right": {
                        "label": "Accrual basis",
                        "title": "December",
                        "text": "Revenue is recorded when it is earned."
                    },
                    "narration": "Under cash basis the revenue lands in January. Under accrual basis it belongs to December, when the service was delivered."
                },
                {
                    "t": "pitanje",
                    "question": "Which method does GAAP require?",
                    "options": [
                        "Cash basis",
                        "Accrual basis",
                        "Either one",
                        "Neither"
                    ],
                    "correct": 1,
                    "explain": "GAAP requires accrual basis accounting. Cash basis is used by small businesses and individuals but is not GAAP compliant.",
                    "narration": "Quick check. Which method does G A A P require?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Cash basis: record when cash moves",
                        "Accrual: record when earned or incurred",
                        "GAAP requires accrual basis"
                    ],
                    "narration": "Cash basis follows the cash. Accrual follows the earning. G A A P requires accrual."
                }
            ]
        },
        {
            "id": "cycle-ten-steps",
            "title": "The 10 steps of the accounting cycle",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "The accounting cycle",
                    "subtitle": "From transactions to financial statements to closing",
                    "narration": "The accounting cycle is the full sequence of steps used to record, process and report transactions in one period."
                },
                {
                    "t": "nabrajanje",
                    "heading": "First five steps",
                    "items": [
                        "1 Analyze business transactions",
                        "2 Journalize transactions",
                        "3 Post to the general ledger",
                        "4 Prepare working trial balance",
                        "5 Journalize adjusting entries"
                    ],
                    "narration": "First, analyze transactions, journalize them, post to the ledger, prepare a working trial balance, and journalize adjusting entries."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Last five steps",
                    "items": [
                        "6 Post adjusting entries",
                        "7 Prepare adjusted trial balance",
                        "8 Prepare financial statements",
                        "9 Journalize and post closing entries",
                        "10 Prepare post-closing trial balance"
                    ],
                    "narration": "Then post the adjusting entries, prepare the adjusted trial balance, prepare financial statements, close the books, and finish with a post-closing trial balance."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Month-end at the hotel",
                    "tekst": "The accountant works through the cycle one step at a time.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "radi",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "laptop",
                            "natpis": "STEP 1"
                        },
                        {
                            "p": "registrator",
                            "natpis": "LEDGER"
                        }
                    ],
                    "narration": "Think of an accountant at a hotel working through these steps in order, every period."
                },
                {
                    "t": "pitanje",
                    "question": "Which step comes right after preparing the adjusted trial balance?",
                    "options": [
                        "Post adjusting entries",
                        "Prepare financial statements",
                        "Post-closing trial balance",
                        "Analyze transactions"
                    ],
                    "correct": 1,
                    "explain": "Step 7 is the adjusted trial balance and step 8 is preparing the financial statements.",
                    "narration": "Which step comes right after the adjusted trial balance?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "10 steps from transactions to closing",
                        "Statements come at step 8",
                        "The cycle ends with a post-closing trial balance"
                    ],
                    "narration": "Ten steps, statements at step eight, and the cycle ends with the post-closing trial balance."
                }
            ]
        },
        {
            "id": "cycle-adjusting-entries",
            "title": "Adjusting entries in 60 seconds",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Adjusting entries",
                    "subtitle": "Put revenues and expenses in the correct period",
                    "narration": "Adjusting entries make sure revenues and expenses are recognized in the correct period under accrual accounting."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Deferrals",
                        "title": "Cash now, recognize later",
                        "text": "Prepaid expenses and unearned revenue, such as insurance or advance deposits."
                    },
                    "right": {
                        "label": "Accruals",
                        "title": "Recognize now, cash later",
                        "text": "Accrued expenses and accrued revenue, such as wages payable or interest receivable."
                    },
                    "narration": "There are four types. Deferrals mean cash first, recognition later. Accruals mean recognition first, cash later."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Four types",
                    "items": [
                        "Prepaid expenses: paid now, expense later",
                        "Unearned revenue: received now, earned later",
                        "Accrued expenses: incurred, not yet paid",
                        "Accrued revenue: earned, not yet received"
                    ],
                    "narration": "The four types are prepaid expenses, unearned revenue, accrued expenses, and accrued revenue."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Prepaid insurance",
                    "tekst": "The hotel paid 12,000 dollars on January 1 for 12 months of insurance.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "racun",
                            "natpis": "12,000"
                        },
                        {
                            "p": "kalkulator",
                            "natpis": "1,000"
                        }
                    ],
                    "narration": "The hotel paid twelve thousand dollars for twelve months of insurance. Each month, one thousand dollars becomes expense."
                },
                {
                    "t": "pitanje",
                    "question": "A guest pays an advance deposit. This is an example of:",
                    "options": [
                        "Accrued expense",
                        "Unearned revenue",
                        "Prepaid expense",
                        "Accrued revenue"
                    ],
                    "correct": 1,
                    "explain": "Cash is received now but earned later, so it is unearned revenue, a deferral.",
                    "narration": "A guest pays an advance deposit. What type of adjusting entry is this?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Deferrals: cash now, recognize later",
                        "Accruals: recognize now, cash later",
                        "Monthly insurance: debit expense, credit prepaid"
                    ],
                    "narration": "Deferrals, cash now and recognize later. Accruals, recognize now and cash later."
                }
            ]
        },
        {
            "id": "cycle-closing",
            "title": "Closing the books: temporary vs permanent",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Closing entries",
                    "subtitle": "Reset temporary accounts to zero at year end",
                    "narration": "At year end, some accounts are reset to zero and others carry forward. Which ones?"
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Temporary",
                        "title": "Nominal accounts",
                        "text": "Revenue, expenses and dividends. Closed at year end."
                    },
                    "right": {
                        "label": "Permanent",
                        "title": "Real accounts",
                        "text": "Assets, liabilities and equity. Not closed, they carry forward."
                    },
                    "narration": "Temporary accounts, which are revenue, expenses and dividends, are closed. Permanent accounts carry forward to the next period."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Closing entries in order",
                    "items": [
                        "Close revenue to Income Summary",
                        "Close expenses to Income Summary",
                        "Close Income Summary to Retained Earnings",
                        "Close Dividends to Retained Earnings"
                    ],
                    "narration": "Close revenue and expenses to Income Summary, then Income Summary to Retained Earnings, and finally dividends to Retained Earnings."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "New year, clean slate",
                    "tekst": "Revenue and expense accounts start at zero.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "stoji",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "registrator",
                            "natpis": "CLOSED"
                        }
                    ],
                    "narration": "After closing, revenue and expense accounts start the new year at zero."
                },
                {
                    "t": "pitanje",
                    "question": "Which account is NOT closed at year end?",
                    "options": [
                        "Room revenue",
                        "Wages expense",
                        "Dividends",
                        "Accounts payable"
                    ],
                    "correct": 3,
                    "explain": "Accounts payable is a liability, a permanent account. Revenue, expenses and dividends are temporary.",
                    "narration": "Which account is not closed at year end?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Temporary: revenue, expenses, dividends",
                        "Permanent: assets, liabilities, equity",
                        "Post-closing trial balance has permanent accounts only"
                    ],
                    "narration": "Temporary accounts are closed. Permanent accounts carry forward, and the post-closing trial balance lists only those."
                }
            ]
        },
        {
            "id": "cycle-principles-balances",
            "title": "Matching principle and trial balances",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Two principles, three balances",
                    "subtitle": "Revenue recognition, matching and trial balances",
                    "narration": "Two key principles and three trial balances. Let us go through them."
                },
                {
                    "t": "pojam",
                    "term": "Revenue recognition principle",
                    "def": "Recognize revenue when it is earned and realizable, not when cash is received.",
                    "narration": "The revenue recognition principle says recognize revenue when it is earned and realizable, not when cash arrives."
                },
                {
                    "t": "pojam",
                    "term": "Matching principle",
                    "def": "Recognize expenses in the same period as the revenues they helped generate.",
                    "narration": "The matching principle says expenses belong in the same period as the revenues they helped produce."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three trial balances",
                    "items": [
                        "Working: before adjustments",
                        "Adjusted: after adjusting entries",
                        "Post-closing: permanent accounts only"
                    ],
                    "narration": "The working trial balance is before adjustments, the adjusted one is after, and the post-closing one lists only permanent accounts."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Matching in action",
                    "tekst": "Room revenue and its wages belong to the same period.",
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
                            "natpis": "MATCH"
                        }
                    ],
                    "narration": "The accountant matches the wages and food costs to the revenue they helped earn."
                },
                {
                    "t": "pitanje",
                    "question": "What does a post-closing trial balance confirm?",
                    "options": [
                        "Revenue is earned",
                        "The ledger is ready for the new period",
                        "Expenses are matched",
                        "Cash equals bank"
                    ],
                    "correct": 1,
                    "explain": "It lists only permanent accounts after closing and confirms the ledger is ready for the new period.",
                    "narration": "What does the post-closing trial balance confirm?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Revenue when earned, expenses matched",
                        "Working: before adjustments",
                        "Post-closing: ready for new period"
                    ],
                    "narration": "Revenue when earned, expenses matched to it, and three trial balances at different stages."
                }
            ]
        }
    ],
    
    flashcards: [
        {
            id: "22m0ta",
            question: "What is an accounting cycle?",
            answer: "The accounting cycle is the sequence of accounting procedures used to record, process, and report financial transactions during an accounting period, from initial transaction to preparation of financial statements and closing entries.",
            explanation: "The complete process of accounting."
        },
        {
            id: "8iw0uv",
            question: "What is cash basis accounting?",
            answer: "Cash basis accounting records revenues and expenses when cash is received or paid, regardless of when the transaction actually occurred.",
            explanation: "Simple method based on cash flow."
        },
        {
            id: "8mor9p",
            question: "What is accrual basis accounting?",
            answer: "Accrual basis accounting records revenues when earned and expenses when incurred, regardless of when cash is received or paid.",
            explanation: "GAAP requires accrual basis for most businesses."
        },
        {
            id: "6z53eb",
            question: "What is the posting procedure for special journals?",
            answer: "In special journals, individual transactions are not posted separately. Instead, column totals are posted periodically to the general ledger, reducing the number of postings required.",
            explanation: "Efficiency in recording transactions."
        },
        {
            id: "qvkpxc",
            question: "What is a working trial balance?",
            answer: "A working trial balance is an internal document that lists all account balances before adjustments.\n\nPurpose:\n• Verify debits equal credits\n• Provide basis for adjusting entries\n• Help prepare financial statements",
            explanation: "First step before adjustments."
        },
        {
            id: "e6bbnm",
            question: "What is the purpose of adjusting entries?",
            answer: "Adjusting entries ensure that revenues and expenses are recognized in the correct accounting period under accrual accounting.",
            explanation: "Match revenues with expenses."
        },
        {
            id: "je08au",
            question: "What is the purpose of correcting entries?",
            answer: "Correcting entries are used to fix errors made in previously recorded transactions.",
            explanation: "Fix mistakes in the records."
        },
        {
            id: "ynvvcr",
            question: "What are typical adjustment areas for hospitality businesses at month end?",
            answer: "Typical adjustments include:\n• Accrued payroll\n• Inventory adjustments\n• Prepaid expenses\n• Depreciation\n• Unearned revenues\n• Accrued expenses",
            explanation: "Common end-of-period adjustments."
        },
        {
            id: "sguwqf",
            question: "Why adjust Cost of Food Sales after storeroom issues are recorded?",
            answer: "Because storeroom issues represent actual usage, adjustments ensure that Cost of Food Sales reflects the true cost of food consumed, not just purchased.",
            explanation: "Match actual consumption to the period."
        },
        {
            id: "i5p3bu",
            question: "Why does a business have unpaid payroll on payday?",
            answer: "Because employees earn wages up to the end of the pay period, but payment may occur later, creating accrued payroll expense that has not yet been paid.",
            explanation: "Timing difference between earning and paying."
        },
        {
            id: "i5b77b",
            question: "What does the computerized year-end process accomplish?",
            answer: "The year-end process:\n• Automatically posts closing entries\n• Resets temporary accounts to zero\n• Transfers net income/loss to retained earnings",
            explanation: "Prepares accounts for the new year."
        },
        {
            id: "qebk6z",
            question: "What does the post-closing trial balance signify?",
            answer: "Post-closing trial balance confirms:\n• Only permanent accounts remain open\n• Debits equal credits\n• The ledger is ready for the next accounting period",
            explanation: "Final verification before new period."
        },
        {
            id: "mr9g8r",
            question: "What are the 10 steps of the Accounting Cycle?",
            answer: "1. Analyze transactions\n2. Journalize in general/special journals\n3. Post to ledger\n4. Prepare working trial balance\n5. Journalize adjusting entries\n6. Post adjusting entries\n7. Prepare adjusted trial balance\n8. Prepare financial statements\n9. Journalize & post closing entries\n10. Prepare post-closing trial balance",
            explanation: "Complete cycle from transaction to closing."
        },
        {
            id: "28cewz",
            question: "What are the four types of Adjusting Entries?",
            answer: "1. Prepaid Expenses (Deferrals) - paid now, expense later\n2. Unearned Revenue (Deferrals) - received now, earn later\n3. Accrued Expenses - incurred but not yet paid\n4. Accrued Revenue - earned but not yet received\n\n+ Depreciation adjustments",
            explanation: "Deferrals and accruals are key categories."
        },
        {
            id: "mt063b",
            question: "What is the difference between Temporary and Permanent accounts?",
            answer: "TEMPORARY (Nominal):\n• Revenue, Expenses, Dividends\n• Closed to zero at year end\n• Start fresh each period\n\nPERMANENT (Real):\n• Assets, Liabilities, Equity\n• NOT closed\n• Balances carry forward",
            explanation: "Temporary accounts reset; permanent accounts continue."
        },
        {
            id: "c27y3s",
            question: "What are the four types of Special Journals?",
            answer: "1. Sales Journal - credit sales only\n2. Purchases Journal - credit purchases only\n3. Cash Receipts Journal - all cash coming in\n4. Cash Disbursements Journal - all cash going out\n\nGeneral Journal - for everything else",
            explanation: "Special journals improve efficiency."
        },
        {
            id: "252sil",
            question: "What is the Matching Principle?",
            answer: "The Matching Principle requires that expenses be recognized in the same period as the revenues they helped generate.\n\nExample: If you sell products in January, the cost of those products should be expensed in January, not when purchased or paid.",
            explanation: "Match expenses with related revenues."
        },
        {
            id: "mcg7b8",
            question: "What is the Revenue Recognition Principle?",
            answer: "Revenue should be recognized when:\n1. It is earned (goods delivered or services performed)\n2. It is realizable (payment is expected)\n\nNOT when cash is received (that's cash basis, not GAAP).",
            explanation: "Recognize revenue when earned, not when paid."
        }
    ],
    
    quiz: [
        {
            id: "1wj9xn",
            question: "Cash basis accounting records revenue when:",
            options: ["Earned", "Cash is received", "Invoiced", "Ordered"],
            correct: 1
        },
        {
            id: "ac8ro0",
            question: "Accrual basis accounting records revenue when:",
            options: ["Cash is received", "Earned", "Cash is paid", "Deposited"],
            correct: 1
        },
        {
            id: "bsf7ru",
            question: "A working trial balance is prepared:",
            options: ["After closing entries", "Before adjustments", "After financial statements", "At year end only"],
            correct: 1
        },
        {
            id: "slhqp6",
            question: "Adjusting entries ensure:",
            options: ["Cash is correct", "Revenues and expenses are in the correct period", "Bank reconciliation", "Tax compliance"],
            correct: 1
        },
        {
            id: "3jk2oh",
            question: "Correcting entries are used to:",
            options: ["Adjust for timing", "Fix errors in recorded transactions", "Close accounts", "Post totals"],
            correct: 1
        },
        {
            id: "7gbxbi",
            question: "Which is a typical month-end adjustment?",
            options: ["Cash deposits", "Accrued payroll", "Sales transactions", "Customer orders"],
            correct: 1
        },
        {
            id: "4v3gpm",
            question: "The year-end process resets which accounts to zero?",
            options: ["Permanent accounts", "Temporary accounts", "All accounts", "Asset accounts"],
            correct: 1
        },
        {
            id: "5mno60",
            question: "The post-closing trial balance includes:",
            options: ["All accounts", "Only temporary accounts", "Only permanent accounts", "Only revenue accounts"],
            correct: 2
        },
        {
            id: "7uerrh",
            question: "GAAP requires which accounting method?",
            options: ["Cash basis", "Accrual basis", "Either method", "Tax basis"],
            correct: 1
        },
        {
            id: "4yv3mj",
            question: "Special journals reduce posting by:",
            options: ["Eliminating all posts", "Posting column totals periodically", "Using only cash", "Avoiding journals"],
            correct: 1
        },
        {
            id: "wulxut",
            question: "How many steps are in the accounting cycle?",
            options: ["5", "8", "10", "12"],
            correct: 2
        },
        {
            id: "po4wrf",
            question: "Prepaid expenses are an example of:",
            options: ["Accrued expense", "Deferral", "Closing entry", "Correcting entry"],
            correct: 1
        },
        {
            id: "f0qz60",
            question: "Which accounts are closed at year end?",
            options: ["Assets", "Liabilities", "Temporary (Revenue, Expenses)", "All accounts"],
            correct: 2
        },
        {
            id: "goncs5",
            question: "The Matching Principle requires:",
            options: ["Cash payments match receipts", "Expenses match the revenues they generate", "Assets match liabilities", "Debits match credits"],
            correct: 1
        },
        {
            id: "wcbs78",
            question: "Accrued expenses are:",
            options: ["Paid in advance", "Incurred but not yet paid", "Never recorded", "Cash only"],
            correct: 1
        }
    ],
    
    fillBlanks: [
        {
            id: "2dv8jm",
            sentence: "_______ basis accounting records revenue when cash is received.",
            answer: "Cash",
            hint: "Money in hand..."
        },
        {
            id: "ssp7c2",
            sentence: "_______ basis accounting records revenue when earned.",
            answer: "Accrual",
            hint: "When it happens, not when paid..."
        },
        {
            id: "a42cpt",
            sentence: "_______ entries fix errors in previously recorded transactions.",
            answer: "Correcting",
            hint: "To fix mistakes..."
        },
        {
            id: "f12c18",
            sentence: "The year-end process resets _______ accounts to zero.",
            answer: "temporary",
            hint: "Revenue and expense accounts..."
        },
        {
            id: "agjfcp",
            sentence: "The post-closing trial balance shows only _______ accounts.",
            answer: "permanent",
            hint: "Assets, liabilities, equity..."
        },
        {
            id: "ds508w",
            sentence: "The accounting cycle has _______ steps.",
            answer: "ten",
            hint: "10..."
        },
        {
            id: "n8fs6w",
            sentence: "_______ expenses are paid in advance but expensed later.",
            answer: "Prepaid",
            hint: "Paid before used..."
        },
        {
            id: "xx410y",
            sentence: "The _______ Principle requires expenses to match related revenues.",
            answer: "Matching",
            hint: "Pairing up..."
        },
        {
            id: "us8rns",
            sentence: "_______ revenue is cash received before it is earned.",
            answer: "Unearned",
            hint: "Not yet earned..."
        },
        {
            id: "jrlhzi",
            sentence: "Revenue, expenses, and dividends are _______ accounts.",
            answer: "temporary",
            hint: "Closed each period..."
        }
    ],
    
    learn: {
        id: "lblup3",
        title: "Accounting Cycle and Adjustments",
        content: `
            <h3>📚 Chapter Overview: The Accounting Cycle</h3>
            
            <div class="tip-box" style="text-align: center; background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(16, 185, 129, 0.2));">
                <h4 style="font-size: 1.2rem;">🔄 The Accounting Cycle = 10 Steps</h4>
                <p style="margin: 0;">From transactions → to financial statements → to closing</p>
            </div>
            
            <p>The accounting cycle is the complete sequence of procedures used to record, process, and report financial transactions during an accounting period.</p>
            
            <hr>
            
            <h4>📊 Two Accounting Methods</h4>
            
            <div class="formula-box">
                <strong>Cash Basis Accounting:</strong><br>
                • Record revenue when CASH IS RECEIVED<br>
                • Record expense when CASH IS PAID<br>
                • Simple but not GAAP compliant<br>
                • Used by small businesses, individuals<br><br>
                
                <strong>Accrual Basis Accounting:</strong><br>
                • Record revenue when EARNED<br>
                • Record expense when INCURRED<br>
                • Required by GAAP<br>
                • Used by most businesses
            </div>
            
            <div class="example-box">
                <h4>📝 Example: Cash vs Accrual</h4>
                <p>Hotel provides room service on Dec 31, guest pays on Jan 5:</p>
                <p><strong>Cash Basis:</strong> Record revenue in January (when paid)</p>
                <p><strong>Accrual Basis:</strong> Record revenue in December (when earned)</p>
            </div>
            
            <hr>
            
            <h4>🔄 The 10 Steps of the Accounting Cycle</h4>
            
            <div class="formula-box">
                <strong>Step 1:</strong> Analyze business transactions<br><br>
                <strong>Step 2:</strong> Journalize transactions in journals<br><br>
                <strong>Step 3:</strong> Post to the general ledger<br><br>
                <strong>Step 4:</strong> Prepare working trial balance<br><br>
                <strong>Step 5:</strong> Journalize adjusting entries<br><br>
                <strong>Step 6:</strong> Post adjusting entries to ledger<br><br>
                <strong>Step 7:</strong> Prepare adjusted trial balance<br><br>
                <strong>Step 8:</strong> Prepare financial statements<br><br>
                <strong>Step 9:</strong> Journalize and post closing entries<br><br>
                <strong>Step 10:</strong> Prepare post-closing trial balance
            </div>
            
            <hr>
            
            <h4>📒 Types of Journals</h4>
            
            <h5>Special Journals (for efficiency):</h5>
            <ul>
                <li><strong>Sales Journal:</strong> Credit sales only</li>
                <li><strong>Purchases Journal:</strong> Credit purchases only</li>
                <li><strong>Cash Receipts Journal:</strong> All cash received</li>
                <li><strong>Cash Disbursements Journal:</strong> All cash paid out</li>
            </ul>
            
            <h5>General Journal:</h5>
            <p>For all transactions that don't fit in special journals (adjusting entries, correcting entries, unusual transactions).</p>
            
            <p><strong>Advantage of Special Journals:</strong> Column totals are posted periodically instead of posting each transaction separately - saves time!</p>
            
            <hr>
            
            <h4>📝 Types of Entries</h4>
            
            <h5>1. Adjusting Entries</h5>
            <p>Ensure revenues and expenses are recognized in the correct period (accrual basis).</p>
            
            <div class="formula-box">
                <strong>4 Types of Adjusting Entries:</strong><br><br>
                
                <strong>DEFERRALS (paid/received now, recognize later):</strong><br>
                • Prepaid Expenses - paid now, expense later<br>
                &nbsp;&nbsp;Example: Prepaid insurance, prepaid rent<br><br>
                • Unearned Revenue - received now, earn later<br>
                &nbsp;&nbsp;Example: Advance deposits, gift cards<br><br>
                
                <strong>ACCRUALS (recognize now, pay/receive later):</strong><br>
                • Accrued Expenses - incurred but not yet paid<br>
                &nbsp;&nbsp;Example: Wages payable, utilities payable<br><br>
                • Accrued Revenue - earned but not yet received<br>
                &nbsp;&nbsp;Example: Interest receivable
            </div>
            
            <div class="example-box">
                <h4>📝 Adjusting Entry Example: Prepaid Insurance</h4>
                <p>Hotel paid $12,000 for 12 months insurance on Jan 1:</p>
                <p>Monthly adjustment (expense $1,000):</p>
                <p style="font-family: monospace;">
                Dr. Insurance Expense &nbsp;&nbsp;&nbsp; $1,000<br>
                &nbsp;&nbsp;&nbsp;Cr. Prepaid Insurance &nbsp;&nbsp;&nbsp; $1,000
                </p>
            </div>
            
            <h5>2. Correcting Entries</h5>
            <p>Fix errors in previously recorded transactions.</p>
            
            <h5>3. Closing Entries</h5>
            <p>Reset temporary accounts to zero at year end.</p>
            
            <hr>
            
            <h4>📊 Temporary vs Permanent Accounts</h4>
            
            <table style="width:100%; border-collapse: collapse; margin: 15px 0;">
                <tr style="background: rgba(8,145,178,0.2);">
                    <th style="padding: 10px; border: 1px solid #ccc;">Temporary (Nominal)</th>
                    <th style="padding: 10px; border: 1px solid #ccc;">Permanent (Real)</th>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;">Revenue accounts</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Asset accounts</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;">Expense accounts</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Liability accounts</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;">Dividends</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Equity accounts</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;"><strong>CLOSED</strong> at year end</td>
                    <td style="padding: 10px; border: 1px solid #ccc;"><strong>NOT CLOSED</strong> - carry forward</td>
                </tr>
            </table>
            
            <hr>
            
            <h4>🔒 The Closing Process</h4>
            
            <div class="formula-box">
                <strong>Closing Entries (in order):</strong><br><br>
                <strong>1.</strong> Close Revenue accounts to Income Summary<br>
                Dr. Revenue &nbsp;&nbsp;&nbsp; Cr. Income Summary<br><br>
                
                <strong>2.</strong> Close Expense accounts to Income Summary<br>
                Dr. Income Summary &nbsp;&nbsp;&nbsp; Cr. Expenses<br><br>
                
                <strong>3.</strong> Close Income Summary to Retained Earnings<br>
                (Net income or loss transferred)<br><br>
                
                <strong>4.</strong> Close Dividends to Retained Earnings<br>
                Dr. Retained Earnings &nbsp;&nbsp;&nbsp; Cr. Dividends
            </div>
            
            <hr>
            
            <h4>⚖️ Key Accounting Principles</h4>
            
            <h5>Revenue Recognition Principle:</h5>
            <p>Recognize revenue when earned AND realizable (not when cash received).</p>
            
            <h5>Matching Principle:</h5>
            <p>Recognize expenses in the same period as the revenues they helped generate.</p>
            
            <hr>
            
            <h4>🏨 Hospitality-Specific Adjustments</h4>
            <ul>
                <li><strong>Accrued Payroll:</strong> Employees earn wages but payday is later</li>
                <li><strong>Food Inventory:</strong> Adjust Cost of Food Sales for actual usage</li>
                <li><strong>Depreciation:</strong> Allocate cost of FF&E over useful life</li>
                <li><strong>Prepaid Expenses:</strong> Insurance, licenses, contracts</li>
                <li><strong>Unearned Revenue:</strong> Advance deposits, gift cards</li>
            </ul>
            
            <hr>
            
            <h4>✅ Trial Balances</h4>
            
            <h5>Working Trial Balance:</h5>
            <p>Lists all account balances BEFORE adjustments. Verifies debits = credits.</p>
            
            <h5>Adjusted Trial Balance:</h5>
            <p>Lists all account balances AFTER adjusting entries.</p>
            
            <h5>Post-Closing Trial Balance:</h5>
            <p>Lists only PERMANENT accounts after closing. Confirms ledger is ready for new period.</p>
            
            <div class="tip-box">
                <h4><i class="fas fa-lightbulb"></i> Key Takeaways</h4>
                <ul>
                    <li>Cash basis = record when cash moves; Accrual = record when earned/incurred</li>
                    <li>GAAP requires accrual basis accounting</li>
                    <li>10 steps in the accounting cycle</li>
                    <li>Deferrals = paid/received now, recognize later</li>
                    <li>Accruals = recognize now, pay/receive later</li>
                    <li>Temporary accounts (Revenue, Expenses, Dividends) are CLOSED</li>
                    <li>Permanent accounts (Assets, Liabilities, Equity) carry forward</li>
                </ul>
            </div>
        `
    }
};

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = accountingCycleData;
}
