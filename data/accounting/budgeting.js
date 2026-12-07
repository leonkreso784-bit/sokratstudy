// ===== ACCOUNTING: BUDGETING & COST ANALYSIS =====
// Category 2 of Accounting Theory

const budgetingData = {
    id: "cug1xw",
    name: "Budgeting & Costs",
    icon: "fa-calculator",
    color: "#7c3aed",
    shorts: [
        {
            "id": "bud-forecast",
            "title": "Sales forecasting for rooms and food",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Sales forecasting",
                    "subtitle": "The foundation of every budget",
                    "narration": "A budget starts with a sales forecast. Here are the two formulas."
                },
                {
                    "t": "pojam",
                    "term": "Budget",
                    "def": "A formal written financial plan for expected revenues, expenses and profits in a future period.",
                    "narration": "A budget is a formal written plan for expected revenues, expenses and profits in a future period."
                },
                {
                    "t": "formula",
                    "latex": "\\text{Room sales} = \\text{Rooms} \\times \\text{Occupancy} \\times \\text{ADR}",
                    "narration": "Room sales equal available rooms times occupancy times A D R. Two hundred rooms, seventy five per cent, one hundred fifty dollars gives twenty two thousand five hundred a day.",
                    "label": "Room sales",
                    "example": "200 x 0.75 x 150 = 22,500 per day"
                },
                {
                    "t": "formula",
                    "latex": "\\text{Food sales} = \\text{Seats} \\times \\text{Turnover} \\times \\text{Average check}",
                    "narration": "Food sales equal seats times turnover times average check. One hundred seats, two and a half turns, thirty five dollars gives eight thousand seven hundred fifty.",
                    "label": "Food sales",
                    "example": "100 x 2.5 x 35 = 8,750"
                },
                {
                    "t": "prizor",
                    "pozadina": "trgovina",
                    "naslov": "Restaurant forecast",
                    "tekst": "100 seats, 2.5 turns, 35 dollar average check.",
                    "likovi": [
                        {
                            "lik": "konobar",
                            "poza": "stoji",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kasa",
                            "natpis": "8,750"
                        }
                    ],
                    "narration": "A waiter and a full dining room. The forecast per meal period is eight thousand seven hundred fifty dollars."
                },
                {
                    "t": "pitanje",
                    "question": "Room sales equal rooms times occupancy times:",
                    "options": [
                        "Average check",
                        "ADR",
                        "Turnover",
                        "Contribution margin"
                    ],
                    "correct": 1,
                    "explain": "Room Sales = Available Rooms x Occupancy % x ADR.",
                    "narration": "Room sales equal rooms times occupancy times what?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Budget is a written financial plan",
                        "Room sales = rooms x occupancy x ADR",
                        "Food sales = seats x turnover x check"
                    ],
                    "narration": "A budget is a plan, and two formulas drive the forecast."
                }
            ]
        },
        {
            "id": "bud-cost-behavior",
            "title": "Fixed, variable and semi-variable costs",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Cost behavior",
                    "subtitle": "How costs react to sales",
                    "narration": "Understanding cost behavior is essential for budgeting."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Three cost types",
                    "items": [
                        "Variable: changes with sales",
                        "Fixed: constant regardless of sales",
                        "Semi-variable: both components"
                    ],
                    "narration": "Variable costs change with sales, fixed costs stay constant, and semi variable costs have both parts."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Variable",
                        "title": "Food cost, commissions",
                        "text": "Changes proportionally with sales."
                    },
                    "right": {
                        "label": "Fixed",
                        "title": "Rent, insurance, management salaries",
                        "text": "Stays constant regardless of sales."
                    },
                    "narration": "Food cost and commissions are variable. Rent, insurance and management salaries are fixed."
                },
                {
                    "t": "formula",
                    "latex": "TC = FC + (VC \\text{ per unit} \\times \\text{Volume})",
                    "narration": "Total cost equals fixed costs plus variable cost per unit times volume.",
                    "label": "Total cost",
                    "example": "Total cost = fixed + variable"
                },
                {
                    "t": "prizor",
                    "pozadina": "trgovina",
                    "naslov": "Busy night, same rent",
                    "tekst": "Food cost rises with sales, rent stays put.",
                    "likovi": [
                        {
                            "lik": "kuhar",
                            "poza": "radi",
                            "raspolozenje": "sretan"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "kutije",
                            "natpis": "FOOD"
                        },
                        {
                            "p": "zgrada",
                            "natpis": "RENT"
                        }
                    ],
                    "narration": "On a busy night food cost rises with sales, but the rent stays the same."
                },
                {
                    "t": "pitanje",
                    "question": "Utilities and telephone are usually:",
                    "options": [
                        "Fixed",
                        "Variable",
                        "Semi-variable",
                        "Revenue"
                    ],
                    "correct": 2,
                    "explain": "Utilities and telephone have both fixed and variable parts.",
                    "narration": "Utilities and telephone are usually which type of cost?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Variable changes with sales",
                        "Fixed stays constant",
                        "Semi-variable has both"
                    ],
                    "narration": "Variable, fixed and semi variable. Total cost is fixed plus variable."
                }
            ]
        },
        {
            "id": "bud-contribution-breakeven",
            "title": "Contribution margin and break-even",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Break-even in 60 seconds",
                    "subtitle": "Contribution margin and the break-even point",
                    "narration": "How much must a hotel sell just to cover its costs?"
                },
                {
                    "t": "formula",
                    "latex": "\\text{CM ratio} = \\frac{\\text{Sales} - \\text{Variable costs}}{\\text{Sales}}",
                    "narration": "Contribution margin is sales minus variable costs. A two hundred dollar room with forty dollars variable cost has an eighty per cent ratio.",
                    "label": "Contribution margin ratio",
                    "example": "Room 200, variable cost 40 gives CM ratio 80%"
                },
                {
                    "t": "formula",
                    "latex": "\\text{Break-even sales} = \\frac{\\text{Fixed costs}}{\\text{CM ratio}}",
                    "narration": "Break even in sales dollars is fixed costs divided by the C M ratio. Five hundred thousand divided by point eight is six hundred twenty five thousand.",
                    "label": "Break-even in sales dollars",
                    "example": "500,000 divided by 0.80 = 625,000"
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Zero profit, zero loss",
                    "tekst": "Revenue equals total costs at 625,000 dollars.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "pokazuje",
                            "raspolozenje": "razmislja"
                        },
                        {
                            "lik": "racunovodja",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "vaga",
                            "natpis": "REVENUE|COSTS"
                        }
                    ],
                    "narration": "At break even, total revenue equals total costs. There is no profit and no loss."
                },
                {
                    "t": "pitanje",
                    "question": "Break-even in units equals fixed costs divided by:",
                    "options": [
                        "CM ratio",
                        "CM per unit",
                        "Selling price",
                        "Variable cost"
                    ],
                    "correct": 1,
                    "explain": "Units: Fixed Costs / CM per Unit. Dollars: Fixed Costs / CM Ratio.",
                    "narration": "Break even in units equals fixed costs divided by what?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "CM = sales minus variable costs",
                        "BE sales = fixed costs / CM ratio",
                        "BE units = fixed costs / CM per unit"
                    ],
                    "narration": "Contribution margin, then break even in dollars or units."
                }
            ]
        },
        {
            "id": "bud-mos-leverage",
            "title": "Margin of safety, leverage, high-low",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Margin of safety",
                    "subtitle": "How far can sales drop? Plus leverage and high-low",
                    "narration": "Three more CVP tools that appear in exams."
                },
                {
                    "t": "formula",
                    "latex": "\\text{MOS \\%} = \\frac{\\text{Actual sales} - \\text{Break-even}}{\\text{Actual sales}}",
                    "narration": "Margin of safety per cent is actual sales minus break even, divided by actual sales. Here sales can drop twenty one point nine per cent.",
                    "label": "Margin of safety",
                    "example": "175,000 divided by 800,000 = 21.9%"
                },
                {
                    "t": "formula",
                    "latex": "\\text{DOL} = \\frac{\\text{Contribution margin}}{\\text{Operating income}}",
                    "narration": "Degree of operating leverage is contribution margin divided by operating income. High fixed costs mean greater risk but greater reward.",
                    "label": "Degree of operating leverage",
                    "example": "High fixed costs = more risk, more reward"
                },
                {
                    "t": "pojam",
                    "term": "High-low method",
                    "def": "Splits mixed costs: variable cost per unit equals highest minus lowest cost, divided by highest minus lowest activity.",
                    "narration": "The high low method splits mixed costs. Variable cost per unit is the change in cost divided by the change in activity."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "How safe are we?",
                    "tekst": "Sales can fall before the hotel loses money.",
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
                            "natpis": "MOS 21.9%"
                        }
                    ],
                    "narration": "The owner checks how far sales can fall before the hotel starts losing money."
                },
                {
                    "t": "pitanje",
                    "question": "High operating leverage means:",
                    "options": [
                        "Mostly variable costs",
                        "High fixed costs",
                        "No risk",
                        "Low contribution margin"
                    ],
                    "correct": 1,
                    "explain": "High operating leverage = high fixed costs = greater risk but greater reward potential.",
                    "narration": "High operating leverage means what?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "MOS shows how far sales can fall",
                        "DOL = CM / operating income",
                        "High-low splits mixed costs"
                    ],
                    "narration": "Margin of safety, operating leverage, and the high low method."
                }
            ]
        }
    ],
    
    flashcards: [
        {
            id: "n1euvy",
            question: "What is a budget?",
            answer: "A budget is a formal written financial plan that expresses management's expectations for revenues, expenses, and profits for a future period.",
            explanation: "Budgets guide business operations and planning."
        },
        {
            id: "bog4by",
            question: "What are the advantages of budgeting?",
            answer: "Budgeting advantages:\n• Provides a plan for future operations\n• Improves coordination and communication\n• Helps control costs and expenses\n• Serves as a standard for performance evaluation\n• Encourages management discipline",
            explanation: "Budgeting is essential for business success."
        },
        {
            id: "npgne8",
            question: "Why can predicting sales be difficult?",
            answer: "Sales prediction is difficult due to uncertain factors:\n• Economic conditions\n• Competition\n• Consumer behavior\n• Seasonality\n• Pricing changes\n• Unexpected events",
            explanation: "Many external factors affect sales."
        },
        {
            id: "fyndl6",
            question: "What is sales forecasting?",
            answer: "Sales forecasting is the process of estimating future sales revenue for a given period. It forms the foundation for budgeting, staffing, purchasing, pricing, and profit planning.",
            explanation: "Everything starts with sales forecasting."
        },
        {
            id: "oxxug5",
            question: "What factors should be considered in forecasting sales for a new business?",
            answer: "Factors include:\n• Market size and demand\n• Location\n• Target customers\n• Competition\n• Pricing strategy\n• Management experience\n• Economic conditions\n• Marketing plans",
            explanation: "New businesses face more uncertainty."
        },
        {
            id: "q52swy",
            question: "What is the formula for forecasting room sales?",
            answer: "Room Sales = Number of Available Rooms × Occupancy Percentage × Average Room Rate (ADR)",
            explanation: "Key formula for hotel revenue forecasting."
        },
        {
            id: "bf0q3r",
            question: "What is the formula for forecasting food sales?",
            answer: "Food Sales = Number of Seats × Turnover × Average Check",
            explanation: "Key formula for restaurant revenue forecasting."
        },
        {
            id: "e64hks",
            question: "What three kinds of expenses are closely related to sales?",
            answer: "1. Food cost\n2. Labor cost\n3. Other variable operating expenses",
            explanation: "These expenses change with sales volume."
        },
        {
            id: "pa4tah",
            question: "What is the total cost equation?",
            answer: "Total Cost = Fixed Costs + Variable Costs",
            explanation: "Fundamental cost accounting equation."
        },
        {
            id: "ssghy1",
            question: "What is a variable expense?",
            answer: "A variable expense changes directly in proportion to sales volume. Examples: food cost, beverage cost, commissions.",
            explanation: "More sales = more variable costs."
        },
        {
            id: "uilonz",
            question: "What is a fixed expense?",
            answer: "A fixed expense remains constant regardless of sales volume within a relevant range. Examples: rent, insurance, management salaries.",
            explanation: "Fixed costs don't change with sales."
        },
        {
            id: "cjflju",
            question: "What is a semi-variable expense?",
            answer: "A semi-variable expense contains both fixed and variable components. Example: utilities (base charge + usage).",
            explanation: "Part fixed, part variable."
        },
        {
            id: "1x30wt",
            question: "What is the difference between breakeven and breakeven point?",
            answer: "Breakeven is the condition where total revenues equal total costs (zero profit/loss).\n\nBreakeven point is the specific level of sales or volume at which breakeven occurs.",
            explanation: "Condition vs. specific level."
        },
        {
            id: "eth8tv",
            question: "What is the breakeven point formula?",
            answer: "Breakeven Point (in sales) = Fixed Costs ÷ Contribution Margin Ratio\n\nOR\n\nBreakeven Point (in units) = Fixed Costs ÷ Contribution Margin per Unit",
            explanation: "Two ways to calculate breakeven."
        },
        {
            id: "35uhye",
            question: "What is Contribution Margin?",
            answer: "Contribution Margin = Sales Revenue − Variable Costs\n\nIt's the amount that 'contributes' to covering fixed costs and generating profit.\n\nCM Ratio = Contribution Margin ÷ Sales Revenue",
            explanation: "Key concept for CVP analysis."
        },
        {
            id: "4l1jxh",
            question: "What is Margin of Safety?",
            answer: "Margin of Safety = Actual Sales − Breakeven Sales\n\nIt measures how much sales can drop before the company reaches breakeven (starts losing money).\n\nMargin of Safety % = (Actual Sales − Breakeven) ÷ Actual Sales",
            explanation: "Higher margin of safety = lower risk."
        },
        {
            id: "jx8owg",
            question: "What is Operating Leverage?",
            answer: "Operating Leverage measures how sensitive operating income is to changes in sales.\n\nDegree of Operating Leverage = Contribution Margin ÷ Operating Income\n\nHigh operating leverage = high fixed costs = greater risk but greater reward",
            explanation: "High leverage amplifies both profits and losses."
        },
        {
            id: "819s4t",
            question: "What is CVP Analysis?",
            answer: "CVP (Cost-Volume-Profit) Analysis examines the relationship between:\n• Costs (fixed and variable)\n• Volume (sales quantity)\n• Profit\n\nUsed for pricing, product mix, and break-even decisions.",
            explanation: "Essential management accounting tool."
        },
        {
            id: "i262gu",
            question: "What is a Flexible Budget?",
            answer: "A flexible budget adjusts for changes in activity level, showing expected costs at various volumes.\n\nUnlike a static budget, it recognizes that costs change with sales volume.\n\nUseful for performance evaluation - compare actual results to budgeted amounts at actual activity level.",
            explanation: "More realistic than static budgets."
        },
        {
            id: "ta9veh",
            question: "What is the High-Low Method?",
            answer: "The High-Low Method separates fixed and variable costs using the highest and lowest activity levels:\n\nVariable Cost per Unit = (High Cost − Low Cost) ÷ (High Activity − Low Activity)\n\nFixed Costs = Total Cost − (Variable Cost × Activity Level)",
            explanation: "Simple method to analyze mixed costs."
        }
    ],
    
    quiz: [
        {
            id: "z7r28m",
            question: "A budget is:",
            options: ["Past financial records", "A formal financial plan for the future", "Tax returns", "Bank statements"],
            correct: 1
        },
        {
            id: "2kn2a3",
            question: "The formula for Room Sales is:",
            options: ["Rooms × Rate", "Available Rooms × Occupancy % × ADR", "Guests × Rate", "Revenue ÷ Rooms"],
            correct: 1
        },
        {
            id: "9cohwa",
            question: "The formula for Food Sales is:",
            options: ["Food Cost × Markup", "Seats × Turnover × Average Check", "Menu Items × Price", "Customers ÷ Days"],
            correct: 1
        },
        {
            id: "6hnu38",
            question: "Total Cost equals:",
            options: ["Fixed Costs only", "Variable Costs only", "Fixed Costs + Variable Costs", "Revenue - Profit"],
            correct: 2
        },
        {
            id: "35apru",
            question: "A variable expense:",
            options: ["Stays constant", "Changes with sales volume", "Is always the same", "Never changes"],
            correct: 1
        },
        {
            id: "ue5kyt",
            question: "A fixed expense:",
            options: ["Changes with sales", "Remains constant regardless of sales", "Is always variable", "Depends on weather"],
            correct: 1
        },
        {
            id: "kkfz5h",
            question: "Breakeven Point (in sales) equals:",
            options: ["Revenue ÷ Costs", "Fixed Costs ÷ Contribution Margin Ratio", "Variable Costs × Sales", "Profit + Loss"],
            correct: 1
        },
        {
            id: "a2q133",
            question: "Which is NOT closely related to sales?",
            options: ["Food cost", "Labor cost", "Rent expense", "Variable operating expenses"],
            correct: 2
        },
        {
            id: "wxxmk4",
            question: "A semi-variable expense contains:",
            options: ["Only fixed components", "Only variable components", "Both fixed and variable components", "No cost components"],
            correct: 2
        },
        {
            id: "g37qqz",
            question: "Sales forecasting is difficult because of:",
            options: ["Certain market conditions", "Predictable consumer behavior", "Uncertain external factors", "Stable competition"],
            correct: 2
        },
        {
            id: "ywxoxz",
            question: "Contribution Margin equals:",
            options: ["Fixed Costs + Variable Costs", "Sales Revenue − Variable Costs", "Net Income + Taxes", "Total Revenue"],
            correct: 1
        },
        {
            id: "yhh48w",
            question: "Margin of Safety measures:",
            options: ["Total profit", "How much sales can drop before breakeven", "Fixed costs only", "Variable costs only"],
            correct: 1
        },
        {
            id: "8tud4k",
            question: "High Operating Leverage means:",
            options: ["Low risk, low reward", "High fixed costs, greater profit sensitivity", "No fixed costs", "Only variable costs"],
            correct: 1
        },
        {
            id: "39n6sy",
            question: "CVP Analysis examines the relationship between:",
            options: ["Only costs", "Costs, Volume, and Profit", "Only revenue", "Only expenses"],
            correct: 1
        },
        {
            id: "xmicyh",
            question: "The High-Low Method is used to:",
            options: ["Calculate revenue", "Separate fixed and variable costs", "Determine selling price", "Calculate taxes"],
            correct: 1
        }
    ],
    
    fillBlanks: [
        {
            id: "fz8wr5",
            sentence: "Total Cost = Fixed Costs + _______ Costs",
            answer: "Variable",
            hint: "Costs that change..."
        },
        {
            id: "h7x94l",
            sentence: "Room Sales = Available Rooms × Occupancy % × _______",
            answer: "ADR",
            hint: "Average Daily..."
        },
        {
            id: "wd1chv",
            sentence: "Food Sales = Seats × Turnover × Average _______",
            answer: "Check",
            hint: "What customers pay..."
        },
        {
            id: "edjy8e",
            sentence: "Breakeven Point = Fixed Costs ÷ Contribution Margin _______",
            answer: "Ratio",
            hint: "Percentage..."
        },
        {
            id: "k36fae",
            sentence: "A _______ expense contains both fixed and variable components.",
            answer: "semi-variable",
            hint: "Part fixed, part..."
        },
        {
            id: "md74us",
            sentence: "Contribution Margin = Sales Revenue − _______ Costs",
            answer: "Variable",
            hint: "Costs that change with volume..."
        },
        {
            id: "tkia0e",
            sentence: "Margin of _______ measures how much sales can drop before breakeven.",
            answer: "Safety",
            hint: "Protection, security..."
        },
        {
            id: "eq5wen",
            sentence: "_______ Leverage measures sensitivity of income to sales changes.",
            answer: "Operating",
            hint: "Related to operations..."
        },
        {
            id: "re6rnm",
            sentence: "CVP stands for Cost-_______-Profit analysis.",
            answer: "Volume",
            hint: "Quantity, amount..."
        },
        {
            id: "2mlzlf",
            sentence: "The High-_______ Method separates fixed and variable costs.",
            answer: "Low",
            hint: "Opposite of high..."
        }
    ],
    
    learn: {
        id: "39bn9a",
        title: "Budgeting, Forecasting & Cost Analysis",
        content: `
            <h3>📚 Chapter Overview: Budgeting & Cost Analysis</h3>
            
            <div class="tip-box" style="text-align: center; background: linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(124, 58, 237, 0.2)); border-left-color: #7c3aed;">
                <h4 style="color: #7c3aed; font-size: 1.2rem;">📊 CVP Analysis = Cost-Volume-Profit</h4>
                <p style="margin: 0;">Understanding the relationship between costs, sales volume, and profit</p>
            </div>
            
            <p>This chapter covers budgeting fundamentals, sales forecasting, cost behavior, and Cost-Volume-Profit (CVP) analysis - essential tools for hospitality management.</p>
            
            <hr>
            
            <h4>📋 What is a Budget?</h4>
            <p>A <strong>budget</strong> is a formal written financial plan that expresses management's expectations for revenues, expenses, and profits for a future period.</p>
            
            <h5>Advantages of Budgeting:</h5>
            <ul>
                <li>Provides a plan and direction for operations</li>
                <li>Improves coordination between departments</li>
                <li>Helps control costs and evaluate performance</li>
                <li>Encourages efficient use of resources</li>
                <li>Assists in decision-making</li>
            </ul>
            
            <div class="warning-box">
                <h4>⚠️ Why Budgeting is Difficult:</h4>
                <p>Sales prediction is affected by uncertain factors: economic conditions, competition, consumer behavior, seasonality, pricing changes, and unexpected events.</p>
            </div>
            
            <hr>
            
            <h4>🔮 Sales Forecasting</h4>
            <p><strong>Sales forecasting</strong> is the process of estimating future sales revenue. It forms the foundation for all other budgeting activities.</p>
            
            <div class="formula-box">
                <strong>Key Forecasting Formulas:</strong><br><br>
                
                <strong>ROOM SALES:</strong><br>
                Room Sales = Available Rooms × Occupancy % × ADR<br><br>
                
                <strong>FOOD SALES:</strong><br>
                Food Sales = Seats × Turnover × Average Check
            </div>
            
            <div class="example-box">
                <h4>📝 Example: Hotel Room Sales Forecast</h4>
                <p>A hotel has 200 rooms, expects 75% occupancy, ADR of $150:</p>
                <p>Daily Room Sales = 200 × 0.75 × $150 = <strong>$22,500</strong></p>
                <p>Monthly (30 days) = $22,500 × 30 = <strong>$675,000</strong></p>
            </div>
            
            <div class="example-box">
                <h4>📝 Example: Restaurant Sales Forecast</h4>
                <p>Restaurant has 100 seats, 2.5 turns per meal, $35 average check:</p>
                <p>Sales per Meal Period = 100 × 2.5 × $35 = <strong>$8,750</strong></p>
            </div>
            
            <hr>
            
            <h4>💰 Cost Behavior</h4>
            <p>Understanding how costs behave is essential for budgeting and decision-making.</p>
            
            <div class="formula-box">
                <strong>Total Cost Equation:</strong><br>
                Total Cost = Fixed Costs + Variable Costs<br><br>
                
                Or: TC = FC + (VC per unit × Volume)
            </div>
            
            <h5>Types of Costs:</h5>
            <table style="width:100%; border-collapse: collapse; margin: 15px 0;">
                <tr style="background: rgba(99,102,241,0.2);">
                    <th style="padding: 10px; border: 1px solid #ccc;">Type</th>
                    <th style="padding: 10px; border: 1px solid #ccc;">Behavior</th>
                    <th style="padding: 10px; border: 1px solid #ccc;">Examples</th>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;"><strong>Variable</strong></td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Changes proportionally with sales</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Food cost, beverage cost, commissions</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;"><strong>Fixed</strong></td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Stays constant regardless of sales</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Rent, insurance, management salaries</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;"><strong>Semi-variable</strong></td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Has both fixed and variable components</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Utilities, telephone, maintenance</td>
                </tr>
            </table>
            
            <h5>Three Expenses Closely Related to Sales:</h5>
            <ol>
                <li><strong>Food Cost</strong> - varies directly with food sales</li>
                <li><strong>Labor Cost</strong> - varies with business volume</li>
                <li><strong>Other Variable Operating Expenses</strong></li>
            </ol>
            
            <hr>
            
            <h4>📊 CVP Analysis (Cost-Volume-Profit)</h4>
            <p>CVP analysis examines the relationship between costs, sales volume, and profit. It's used for pricing decisions, product mix, and break-even analysis.</p>
            
            <div class="formula-box">
                <strong>Key CVP Formulas:</strong><br><br>
                
                <strong>Contribution Margin (CM):</strong><br>
                CM = Sales Revenue − Variable Costs<br><br>
                
                <strong>CM per Unit:</strong><br>
                CM per Unit = Selling Price − Variable Cost per Unit<br><br>
                
                <strong>CM Ratio:</strong><br>
                CM Ratio = CM ÷ Sales Revenue
            </div>
            
            <div class="example-box">
                <h4>📝 Example: Contribution Margin</h4>
                <p>Hotel room sells for $200, variable cost per room is $40:</p>
                <p>CM per Unit = $200 − $40 = <strong>$160</strong></p>
                <p>CM Ratio = $160 ÷ $200 = <strong>80%</strong></p>
                <p>This means 80 cents of every dollar contributes to covering fixed costs and profit!</p>
            </div>
            
            <hr>
            
            <h4>⚖️ Breakeven Analysis</h4>
            
            <div class="example-box" style="text-align: center;">
                <h4 style="margin-top: 0;">📈 Break-Even Point</h4>
                <p style="font-size: 1.1rem; margin: 0;"><strong>Total Revenue = Total Costs</strong></p>
                <p style="margin: 5px 0 0 0; color: #666;">No profit, no loss - the starting point for profitability!</p>
            </div>
            
            <p><strong>Breakeven</strong> is the condition where Total Revenue = Total Costs (zero profit/loss).</p>
            <p><strong>Breakeven Point</strong> is the specific sales level where breakeven occurs.</p>
            
            <div class="formula-box">
                <strong>Breakeven Formulas:</strong><br><br>
                
                <strong>In Sales Dollars:</strong><br>
                BE Point = Fixed Costs ÷ CM Ratio<br><br>
                
                <strong>In Units:</strong><br>
                BE Point = Fixed Costs ÷ CM per Unit
            </div>
            
            <div class="example-box">
                <h4>📝 Example: Breakeven Calculation</h4>
                <p>Hotel has Fixed Costs of $500,000, CM Ratio of 80%:</p>
                <p>Breakeven = $500,000 ÷ 0.80 = <strong>$625,000 in sales</strong></p>
                <p>The hotel needs $625,000 in revenue just to cover all costs!</p>
            </div>
            
            <hr>
            
            <h4>🛡️ Margin of Safety</h4>
            <p>Measures how much sales can drop before reaching breakeven.</p>
            
            <div class="formula-box">
                <strong>Margin of Safety:</strong><br>
                MOS = Actual Sales − Breakeven Sales<br><br>
                MOS % = (Actual Sales − Breakeven) ÷ Actual Sales
            </div>
            
            <div class="example-box">
                <h4>📝 Example: Margin of Safety</h4>
                <p>Actual Sales = $800,000, Breakeven = $625,000:</p>
                <p>MOS = $800,000 − $625,000 = <strong>$175,000</strong></p>
                <p>MOS % = $175,000 ÷ $800,000 = <strong>21.9%</strong></p>
                <p>Sales can drop 21.9% before the hotel starts losing money!</p>
            </div>
            
            <hr>
            
            <h4>⚡ Operating Leverage</h4>
            <p>Measures how sensitive operating income is to changes in sales.</p>
            
            <div class="formula-box">
                <strong>Degree of Operating Leverage:</strong><br>
                DOL = Contribution Margin ÷ Operating Income
            </div>
            
            <p><strong>High Operating Leverage</strong> = High fixed costs = Greater risk BUT greater reward potential</p>
            <p><strong>Low Operating Leverage</strong> = High variable costs = Lower risk BUT lower profit potential</p>
            
            <hr>
            
            <h4>📈 The High-Low Method</h4>
            <p>A simple technique to separate mixed costs into fixed and variable components.</p>
            
            <div class="formula-box">
                <strong>High-Low Method Steps:</strong><br><br>
                
                <strong>Step 1:</strong> Variable Cost per Unit =<br>
                (Highest Cost − Lowest Cost) ÷ (Highest Activity − Lowest Activity)<br><br>
                
                <strong>Step 2:</strong> Fixed Costs =<br>
                Total Cost − (Variable Cost × Activity Level)
            </div>
            
            <div class="tip-box">
                <h4><i class="fas fa-lightbulb"></i> Key Takeaways</h4>
                <ul>
                    <li>Room Sales = Rooms × Occupancy × ADR</li>
                    <li>Food Sales = Seats × Turnover × Avg Check</li>
                    <li>Total Cost = Fixed + Variable</li>
                    <li>Contribution Margin = Sales − Variable Costs</li>
                    <li>Breakeven = Fixed Costs ÷ CM Ratio</li>
                    <li>Margin of Safety = Actual − Breakeven</li>
                    <li>Higher leverage = higher risk AND higher potential reward</li>
                </ul>
            </div>
        `
    }
};

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = budgetingData;
}
