// ===== ACCOUNTING: FINANCIAL ANALYSIS & RATIOS =====
// Category 6 of Accounting Theory

const financialAnalysisData = {
    id: "4zvuz7",
    name: "Financial Analysis",
    icon: "fa-chart-line",
    color: "#7c3aed",
    shorts: [
        {
            "id": "fa-horizontal-vertical",
            "title": "Horizontal vs vertical analysis",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Two ways to analyze",
                    "subtitle": "Across time or within one period",
                    "narration": "Financial analysis can look across time or inside a single period."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Horizontal",
                        "title": "Trend analysis",
                        "text": "Compares the same item across different time periods, such as revenue 2023 versus 2024."
                    },
                    "right": {
                        "label": "Vertical",
                        "title": "Common-size analysis",
                        "text": "Compares each item to a base within the same period, shown as percentages."
                    },
                    "narration": "Horizontal analysis compares the same item across time. Vertical analysis compares each item to a base within one period."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Bases for vertical analysis",
                    "items": [
                        "Balance sheet base: total assets",
                        "Income statement base: total revenue",
                        "Result: percentage composition"
                    ],
                    "narration": "On the balance sheet the base is total assets. On the income statement the base is total revenue."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Revenue 2023 vs 2024",
                    "tekst": "The accountant compares two years side by side.",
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
                            "natpis": "TREND"
                        }
                    ],
                    "narration": "Comparing revenue for twenty twenty three and twenty twenty four is a horizontal analysis."
                },
                {
                    "t": "pitanje",
                    "question": "Common-size analysis is another name for:",
                    "options": [
                        "Horizontal analysis",
                        "Vertical analysis",
                        "Ratio analysis",
                        "Audit"
                    ],
                    "correct": 1,
                    "explain": "Vertical analysis is also called common-size analysis. Horizontal is trend analysis.",
                    "narration": "Common-size analysis is another name for which type?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Horizontal = across time",
                        "Vertical = within same period",
                        "Base: total assets or total revenue"
                    ],
                    "narration": "Horizontal across time, vertical within one period."
                }
            ]
        },
        {
            "id": "fa-liquidity-solvency",
            "title": "Liquidity and solvency ratios",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Can the hotel pay its debts?",
                    "subtitle": "Liquidity is short-term, solvency is long-term",
                    "narration": "Two families of ratios answer whether a business can pay what it owes."
                },
                {
                    "t": "formula",
                    "latex": "\\text{Current ratio} = \\frac{\\text{Current assets}}{\\text{Current liabilities}}",
                    "narration": "The current ratio is current assets divided by current liabilities. It measures short-term ability to pay.",
                    "label": "Liquidity: current ratio",
                    "example": "General short-term debt coverage"
                },
                {
                    "t": "formula",
                    "latex": "\\text{Hospitality current ratio} = \\frac{\\text{Cash} + \\text{Receivables} + \\text{Securities}}{\\text{Current liabilities}}",
                    "narration": "Hotels use a modified version that excludes inventory, because inventory is minimal. It equals the quick ratio.",
                    "label": "Hospitality version",
                    "example": "Same as the quick ratio, excludes inventory"
                },
                {
                    "t": "nabrajanje",
                    "heading": "Solvency ratios",
                    "items": [
                        "Debt-to-equity: liabilities / equity",
                        "Debt ratio: liabilities / assets",
                        "Times interest earned: EBIT / interest"
                    ],
                    "narration": "Solvency ratios look at long-term ability to pay: debt to equity, the debt ratio, and times interest earned."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Can we pay the bills?",
                    "tekst": "Cash and receivables against current liabilities.",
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
                            "natpis": "RATIO"
                        }
                    ],
                    "narration": "The accountant compares cash and receivables with short term bills."
                },
                {
                    "t": "pitanje",
                    "question": "The hospitality current ratio excludes:",
                    "options": [
                        "Cash",
                        "Receivables",
                        "Inventory and prepaid expenses",
                        "Marketable securities"
                    ],
                    "correct": 2,
                    "explain": "It equals the quick ratio and excludes inventory and prepaid expenses.",
                    "narration": "What does the hospitality current ratio exclude?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Liquidity = short-term",
                        "Solvency = long-term",
                        "Hospitality current ratio = quick ratio"
                    ],
                    "narration": "Liquidity is short-term, solvency is long-term, and the hospitality current ratio excludes inventory."
                }
            ]
        },
        {
            "id": "fa-profit-activity",
            "title": "Profitability and activity ratios",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Profit and efficiency",
                    "subtitle": "Profitability and activity ratios",
                    "narration": "How profitable is the business, and how efficiently does it use assets?"
                },
                {
                    "t": "formula",
                    "latex": "\\text{ROE} = \\frac{\\text{Net income}}{\\text{Shareholders' equity}}",
                    "narration": "Return on equity is net income divided by shareholders equity. It shows the return to owners.",
                    "label": "Return on Equity",
                    "example": "Return to owners"
                },
                {
                    "t": "nabrajanje",
                    "heading": "Profitability ratios",
                    "items": [
                        "Profit margin: net income / revenue",
                        "ROA: net income / total assets",
                        "ROE: net income / equity",
                        "EPS: earnings per common share"
                    ],
                    "narration": "Profitability ratios include profit margin, return on assets, return on equity, and earnings per share."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Activity ratios",
                    "items": [
                        "Inventory turnover: COGS / avg inventory",
                        "Receivables turnover: revenue / avg receivables",
                        "Asset turnover: revenue / total assets"
                    ],
                    "narration": "Activity ratios measure efficiency: how fast inventory sells, how fast customers pay, and revenue per dollar of assets."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "How well do assets work?",
                    "tekst": "Profit and efficiency, side by side.",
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
                            "natpis": "ROE"
                        }
                    ],
                    "narration": "The owner looks at profit and at how efficiently assets are used."
                },
                {
                    "t": "pitanje",
                    "question": "Which ratio shows how fast customers pay?",
                    "options": [
                        "Inventory turnover",
                        "Receivables turnover",
                        "Asset turnover",
                        "Profit margin"
                    ],
                    "correct": 1,
                    "explain": "Receivables turnover is revenue divided by average receivables.",
                    "narration": "Which ratio shows how fast customers pay?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Profitability: margin, ROA, ROE, EPS",
                        "Activity: inventory, receivables, assets",
                        "ROE = net income / equity"
                    ],
                    "narration": "Profitability ratios measure profit, activity ratios measure efficiency."
                }
            ]
        },
        {
            "id": "fa-cpa-opinions",
            "title": "CPA services and audit opinions",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "CPA services",
                    "subtitle": "Three levels of assurance and five audit opinions",
                    "narration": "CPAs offer three services with different levels of assurance."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three levels of assurance",
                    "items": [
                        "Compilation: none, formats statements",
                        "Review: limited, inquiries and analysis",
                        "Audit: reasonable, full examination"
                    ],
                    "narration": "Compilation gives no assurance, review gives limited assurance, and an audit gives reasonable assurance. Only CPAs can perform audits."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Five audit opinions",
                    "items": [
                        "Unqualified: clean, the best",
                        "Unqualified with explanatory paragraph",
                        "Qualified: except for",
                        "Adverse: the worst",
                        "Disclaimer: no opinion"
                    ],
                    "narration": "There are five audit opinions, from unqualified, the best, to adverse, the worst."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "The auditor visits",
                    "tekst": "The auditor tests records before issuing an opinion.",
                    "likovi": [
                        {
                            "lik": "racunovodja",
                            "poza": "radi",
                            "raspolozenje": "razmislja"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "registrator",
                            "natpis": "AUDIT"
                        }
                    ],
                    "narration": "During an audit the CPA examines and tests the records before issuing an opinion."
                },
                {
                    "t": "pitanje",
                    "question": "Which opinion means the statements are NOT fairly presented?",
                    "options": [
                        "Qualified",
                        "Disclaimer",
                        "Adverse",
                        "Unqualified"
                    ],
                    "correct": 2,
                    "explain": "Adverse means major GAAP violations. A disclaimer means the auditor cannot express an opinion.",
                    "narration": "Which opinion means the statements are not fairly presented?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Compilation none, review limited, audit reasonable",
                        "Only CPAs perform audits",
                        "Unqualified best, adverse worst"
                    ],
                    "narration": "Three assurance levels, five opinions, only CPAs audit."
                }
            ]
        }
    ],
    
    flashcards: [
        {
            id: "m1mz5n",
            question: "When can accounts receivable be posted to the general ledger less frequently?",
            answer: "When the customer account number is recorded on the source document, enabling posting to subsidiary ledgers at any time while updating the general ledger less frequently.",
            explanation: "Efficiency in posting procedures."
        },
        {
            id: "i47kpl",
            question: "What is the Hospitality Current Ratio?",
            answer: "The Hospitality Current Ratio compares current assets to current liabilities, but excludes inventory and prepaid expenses from current assets.\n\nFormula: (Cash + Receivables + Marketable Securities) ÷ Current Liabilities",
            explanation: "More conservative than standard current ratio."
        },
        {
            id: "ljhj0y",
            question: "What would a person compare in horizontal analysis?",
            answer: "In horizontal analysis, a person compares the same item across different time periods to identify trends and changes.",
            explanation: "Year-over-year comparison."
        },
        {
            id: "2bci7d",
            question: "What would a person compare in vertical analysis?",
            answer: "In vertical analysis, a person compares each item to a base amount within the same period, typically as a percentage of total revenue or total assets.",
            explanation: "Percentage of the whole."
        },
        {
            id: "x71k1t",
            question: "What groups are typically interested in financial ratios?",
            answer: "Groups interested include:\n• Owners/investors\n• Creditors/lenders\n• Management\n• Potential investors\n• Financial analysts",
            explanation: "Various stakeholders use ratios."
        },
        {
            id: "grrd59",
            question: "What does a solvency ratio indicate?",
            answer: "Solvency ratios indicate a company's ability to meet its long-term debt obligations.",
            explanation: "Long-term financial health."
        },
        {
            id: "3ufew4",
            question: "What does a liquidity ratio indicate?",
            answer: "Liquidity ratios indicate a company's ability to meet its short-term obligations.",
            explanation: "Short-term financial health."
        },
        {
            id: "qh07c1",
            question: "What does an activity ratio indicate?",
            answer: "Activity ratios (turnover ratios) indicate how efficiently a company uses its assets to generate revenue.",
            explanation: "Asset efficiency measurement."
        },
        {
            id: "xtto7v",
            question: "What is the most common reference item in a common-size balance sheet?",
            answer: "Total Assets is the most common reference item (base) in a common-size balance sheet.",
            explanation: "Each item as % of total assets."
        },
        {
            id: "homjn2",
            question: "What is the most common reference item in a common-size income statement?",
            answer: "Total Revenue (or Net Sales) is the most common reference item (base) in a common-size income statement.",
            explanation: "Each item as % of revenue."
        },
        {
            id: "58eyj6",
            question: "What is the earnings per share formula for a corporation?",
            answer: "EPS = (Net Income − Preferred Dividends) ÷ Weighted Average Common Shares Outstanding",
            explanation: "Earnings available to common shareholders."
        },
        {
            id: "vkbeqr",
            question: "Which service can only be performed by CPAs?",
            answer: "Only CPAs can perform audits (opinion engagements).",
            explanation: "CPAs have exclusive audit authority."
        },
        {
            id: "k0iuod",
            question: "What are the three CPA services?",
            answer: "The three levels of CPA financial services are:\n\n1. Compilation - lowest level, no assurance\n2. Review - limited assurance\n3. Audit - highest level, reasonable assurance",
            explanation: "Different levels of assurance."
        },
        {
            id: "h3y2ai",
            question: "What are the five types of Audit Opinions?",
            answer: "1. Unqualified (Clean) - Best, no issues\n2. Qualified - Minor issues/limitations\n3. Adverse - Major GAAP violations\n4. Disclaimer - Insufficient evidence\n5. Unqualified with Explanatory - Clean with added paragraph",
            explanation: "From best to most concerning."
        },
        {
            id: "d3lyki",
            question: "What are the main categories of Financial Ratios?",
            answer: "Five main categories:\n\n1. Liquidity Ratios - Short-term debt ability\n2. Solvency Ratios - Long-term debt ability\n3. Activity Ratios - Asset efficiency\n4. Profitability Ratios - Profit generation\n5. Operating Ratios - Operational efficiency",
            explanation: "Different aspects of financial health."
        },
        {
            id: "2565tr",
            question: "What are key Liquidity Ratios?",
            answer: "KEY LIQUIDITY RATIOS:\n\n• Current Ratio = Current Assets ÷ Current Liabilities\n\n• Quick Ratio = (Cash + Receivables + Securities) ÷ Current Liabilities\n\n• Hospitality Current Ratio = Same as Quick Ratio (excludes inventory)",
            explanation: "Ability to pay short-term debts."
        },
        {
            id: "am078v",
            question: "What are key Solvency Ratios?",
            answer: "KEY SOLVENCY RATIOS:\n\n• Debt-to-Equity = Total Liabilities ÷ Total Equity\n\n• Debt Ratio = Total Liabilities ÷ Total Assets\n\n• Times Interest Earned = EBIT ÷ Interest Expense",
            explanation: "Ability to pay long-term debts."
        },
        {
            id: "fbb8kr",
            question: "What are key Profitability Ratios?",
            answer: "KEY PROFITABILITY RATIOS:\n\n• Profit Margin = Net Income ÷ Revenue\n\n• ROA = Net Income ÷ Total Assets\n\n• ROE = Net Income ÷ Shareholders' Equity\n\n• EPS = (Net Income − Preferred Div) ÷ Common Shares",
            explanation: "How well the company generates profit."
        },
        {
            id: "s6w33l",
            question: "What are key Activity Ratios?",
            answer: "KEY ACTIVITY RATIOS:\n\n• Inventory Turnover = COGS ÷ Average Inventory\n\n• Receivables Turnover = Revenue ÷ Average Receivables\n\n• Asset Turnover = Revenue ÷ Total Assets",
            explanation: "How efficiently assets are used."
        }
    ],
    
    quiz: [
        {
            id: "2gc0d5",
            question: "Horizontal analysis compares:",
            options: ["Items to a base", "Same item across time periods", "Revenue to expenses", "Assets to liabilities"],
            correct: 1
        },
        {
            id: "c76r28",
            question: "Vertical analysis compares each item to:",
            options: ["Prior year", "Industry average", "A base amount in the same period", "Competitor data"],
            correct: 2
        },
        {
            id: "2zjwyw",
            question: "Solvency ratios measure ability to meet:",
            options: ["Short-term obligations", "Long-term obligations", "Daily operations", "Inventory needs"],
            correct: 1
        },
        {
            id: "zrvmgc",
            question: "Liquidity ratios measure ability to meet:",
            options: ["Long-term obligations", "Short-term obligations", "Capital needs", "Growth targets"],
            correct: 1
        },
        {
            id: "7ltunc",
            question: "Activity ratios measure:",
            options: ["Debt levels", "Asset efficiency", "Stock price", "Interest rates"],
            correct: 1
        },
        {
            id: "q5x2ef",
            question: "Common-size balance sheets use what base?",
            options: ["Total Revenue", "Net Income", "Total Assets", "Stockholders Equity"],
            correct: 2
        },
        {
            id: "mwg6ki",
            question: "Common-size income statements use what base?",
            options: ["Total Assets", "Total Revenue", "Net Income", "Gross Profit"],
            correct: 1
        },
        {
            id: "l59sgc",
            question: "EPS formula includes:",
            options: ["Total revenue", "Preferred dividends subtracted from net income", "Total assets", "Operating expenses"],
            correct: 1
        },
        {
            id: "5po92y",
            question: "Only CPAs can perform:",
            options: ["Compilations", "Reviews", "Audits", "Tax returns"],
            correct: 2
        },
        {
            id: "ad7ep3",
            question: "The Hospitality Current Ratio excludes:",
            options: ["Cash", "Receivables", "Inventory and prepaid expenses", "Marketable securities"],
            correct: 2
        },
        {
            id: "xdnwkn",
            question: "An unqualified audit opinion means:",
            options: ["Major problems found", "Clean, no issues", "Auditor could not finish", "Minor issues present"],
            correct: 1
        },
        {
            id: "a8q543",
            question: "Which CPA service provides the HIGHEST level of assurance?",
            options: ["Compilation", "Review", "Audit", "All provide equal assurance"],
            correct: 2
        },
        {
            id: "jdmdxy",
            question: "Current Ratio equals:",
            options: ["Current Assets ÷ Total Assets", "Current Assets ÷ Current Liabilities", "Cash ÷ Current Liabilities", "Revenue ÷ Current Assets"],
            correct: 1
        },
        {
            id: "zlsp56",
            question: "ROE (Return on Equity) equals:",
            options: ["Net Income ÷ Total Assets", "Net Income ÷ Revenue", "Net Income ÷ Shareholders' Equity", "Revenue ÷ Equity"],
            correct: 2
        },
        {
            id: "3o1vcu",
            question: "An adverse audit opinion indicates:",
            options: ["Minor issues", "No problems", "Major GAAP violations", "Insufficient evidence"],
            correct: 2
        }
    ],
    
    fillBlanks: [
        {
            id: "qisfi1",
            sentence: "_______ analysis compares the same item across time periods.",
            answer: "Horizontal",
            hint: "Across time (horizontal timeline)..."
        },
        {
            id: "r1x7qc",
            sentence: "_______ analysis compares items to a base in the same period.",
            answer: "Vertical",
            hint: "Up and down within one period..."
        },
        {
            id: "1pffpx",
            sentence: "_______ ratios measure ability to meet short-term obligations.",
            answer: "Liquidity",
            hint: "How easily converted to cash..."
        },
        {
            id: "mlvx88",
            sentence: "_______ ratios measure ability to meet long-term obligations.",
            answer: "Solvency",
            hint: "Able to stay in business long-term..."
        },
        {
            id: "9a161c",
            sentence: "Common-size balance sheets use Total _______ as the base.",
            answer: "Assets",
            hint: "Everything the company owns..."
        },
        {
            id: "pyq5g6",
            sentence: "Only _______ can perform audits.",
            answer: "CPAs",
            hint: "Certified Public..."
        },
        {
            id: "j87wih",
            sentence: "The highest CPA assurance service is the _______.",
            answer: "audit",
            hint: "Full examination..."
        },
        {
            id: "u0smxo",
            sentence: "An _______ audit opinion indicates major GAAP violations.",
            answer: "adverse",
            hint: "The worst type of opinion..."
        },
        {
            id: "qt354i",
            sentence: "ROE stands for Return on _______.",
            answer: "Equity",
            hint: "Owners' investment..."
        },
        {
            id: "flsc1z",
            sentence: "Inventory _______ = COGS ÷ Average Inventory.",
            answer: "Turnover",
            hint: "How fast it moves..."
        }
    ],
    
    learn: {
        id: "ba7f0r",
        title: "Financial Analysis & Ratios",
        content: `
            <h3>📚 Chapter Overview: Financial Analysis</h3>
            
            <div class="tip-box" style="text-align: center; background: linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(124, 58, 237, 0.2)); border-left-color: #7c3aed;">
                <h4 style="color: #7c3aed; font-size: 1.2rem;">📊 Financial Analysis = Understanding the Numbers</h4>
                <p style="margin: 0;">Ratios • Trends • Comparisons • CPA Services</p>
            </div>
            
            <p>This chapter covers financial statement analysis techniques, key ratios, and the services CPAs provide.</p>
            
            <hr>
            
            <h4>📈 Types of Financial Analysis</h4>
            
            <div class="formula-box">
                <strong>HORIZONTAL ANALYSIS:</strong><br>
                • Compares same item across different TIME PERIODS<br>
                • Identifies trends and changes<br>
                • Example: Revenue 2023 vs Revenue 2024<br>
                • Also called "Trend Analysis"<br><br>
                
                <strong>VERTICAL ANALYSIS:</strong><br>
                • Compares each item to a BASE within SAME PERIOD<br>
                • Shows percentage composition<br>
                • Balance Sheet base = Total Assets<br>
                • Income Statement base = Total Revenue<br>
                • Also called "Common-Size Analysis"
            </div>
            
            <hr>
            
            <h4>📊 Categories of Financial Ratios</h4>
            
            <h5>1. Liquidity Ratios (Short-term ability to pay)</h5>
            <div class="formula-box">
                <strong>Current Ratio</strong> = Current Assets ÷ Current Liabilities<br>
                <em>General short-term debt coverage</em><br><br>
                
                <strong>Quick Ratio</strong> = (Cash + Receivables + Securities) ÷ Current Liabilities<br>
                <em>Excludes inventory (more conservative)</em><br><br>
                
                <strong>Hospitality Current Ratio</strong> = Same as Quick Ratio<br>
                <em>Hotels use this because inventory isn't significant</em>
            </div>
            
            <h5>2. Solvency Ratios (Long-term ability to pay)</h5>
            <div class="formula-box">
                <strong>Debt-to-Equity Ratio</strong> = Total Liabilities ÷ Total Equity<br>
                <em>How much debt vs owner investment</em><br><br>
                
                <strong>Debt Ratio</strong> = Total Liabilities ÷ Total Assets<br>
                <em>What portion of assets is financed by debt</em><br><br>
                
                <strong>Times Interest Earned</strong> = EBIT ÷ Interest Expense<br>
                <em>How easily can the company pay interest</em>
            </div>
            
            <h5>3. Profitability Ratios</h5>
            <div class="formula-box">
                <strong>Profit Margin</strong> = Net Income ÷ Revenue<br>
                <em>Profit per dollar of sales</em><br><br>
                
                <strong>Return on Assets (ROA)</strong> = Net Income ÷ Total Assets<br>
                <em>How well assets generate profit</em><br><br>
                
                <strong>Return on Equity (ROE)</strong> = Net Income ÷ Shareholders' Equity<br>
                <em>Return to owners</em><br><br>
                
                <strong>Earnings Per Share (EPS)</strong> = (Net Income − Preferred Dividends) ÷ Weighted Avg Common Shares<br>
                <em>Earnings per share of common stock</em>
            </div>
            
            <h5>4. Activity Ratios (Asset Efficiency)</h5>
            <div class="formula-box">
                <strong>Inventory Turnover</strong> = Cost of Goods Sold ÷ Average Inventory<br>
                <em>How fast inventory sells</em><br><br>
                
                <strong>Receivables Turnover</strong> = Revenue ÷ Average Receivables<br>
                <em>How fast customers pay</em><br><br>
                
                <strong>Asset Turnover</strong> = Revenue ÷ Total Assets<br>
                <em>Revenue generated per dollar of assets</em>
            </div>
            
            <hr>
            
            <h4>👔 CPA Services (Three Levels of Assurance)</h4>
            
            <table style="width:100%; border-collapse: collapse; margin: 15px 0;">
                <tr style="background: rgba(124,58,237,0.2);">
                    <th style="padding: 10px; border: 1px solid #ccc;">Service</th>
                    <th style="padding: 10px; border: 1px solid #ccc;">Assurance Level</th>
                    <th style="padding: 10px; border: 1px solid #ccc;">Description</th>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;"><strong>Compilation</strong></td>
                    <td style="padding: 10px; border: 1px solid #ccc;">None</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Just formats statements, no testing</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;"><strong>Review</strong></td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Limited</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Inquiries and analytical procedures</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;"><strong>Audit</strong></td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Reasonable</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Full examination, testing, opinion issued</td>
                </tr>
            </table>
            
            <div class="tip-box" style="border-left-color: #dc2626;">
                <h4><i class="fas fa-exclamation-triangle"></i> Important!</h4>
                <p>Only CPAs can perform <strong>AUDITS</strong>! This is a licensed, exclusive service.</p>
            </div>
            
            <hr>
            
            <h4>📋 Five Types of Audit Opinions</h4>
            
            <div class="formula-box">
                <strong>1. Unqualified (Clean)</strong> ✅<br>
                • BEST opinion - no problems found<br>
                • Statements fairly presented per GAAP<br><br>
                
                <strong>2. Unqualified with Explanatory Paragraph</strong><br>
                • Clean opinion with added explanation<br>
                • Going concern issues, consistency changes<br><br>
                
                <strong>3. Qualified</strong><br>
                • Minor issues or scope limitations<br>
                • "Except for..." language<br><br>
                
                <strong>4. Adverse</strong> ❌<br>
                • WORST opinion - major GAAP violations<br>
                • Statements NOT fairly presented<br><br>
                
                <strong>5. Disclaimer</strong><br>
                • Auditor cannot express opinion<br>
                • Insufficient evidence or severe scope limitations
            </div>
            
            <hr>
            
            <h4>🏨 Hospitality-Specific Ratio</h4>
            
            <div class="example-box">
                <h4>📝 Hospitality Current Ratio</h4>
                <p>Hotels use this modified current ratio because inventory is minimal:</p>
                <p style="text-align: center; font-size: 1.1rem;">
                    <strong>(Cash + Receivables + Marketable Securities) ÷ Current Liabilities</strong>
                </p>
                <p>Same as Quick Ratio - excludes inventory and prepaid expenses.</p>
            </div>
            
            <hr>
            
            <h4>👥 Who Uses Financial Ratios?</h4>
            <ul>
                <li><strong>Owners/Investors:</strong> Evaluate investment performance</li>
                <li><strong>Creditors/Lenders:</strong> Assess ability to repay loans</li>
                <li><strong>Management:</strong> Monitor operations, make decisions</li>
                <li><strong>Potential Investors:</strong> Decide whether to invest</li>
                <li><strong>Financial Analysts:</strong> Provide recommendations</li>
            </ul>
            
            <div class="tip-box">
                <h4><i class="fas fa-lightbulb"></i> Key Takeaways</h4>
                <ul>
                    <li>Horizontal = Across time; Vertical = Within same period</li>
                    <li>Liquidity = Short-term; Solvency = Long-term</li>
                    <li>Hospitality Current Ratio excludes inventory (same as Quick Ratio)</li>
                    <li>Only CPAs can perform audits</li>
                    <li>Unqualified = Clean opinion (best)</li>
                    <li>Adverse = Major GAAP violations (worst)</li>
                    <li>ROE = Net Income ÷ Equity (return to owners)</li>
                </ul>
            </div>
        `
    }
};

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = financialAnalysisData;
}
