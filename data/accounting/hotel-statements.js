// ===== ACCOUNTING: HOTEL INCOME STATEMENTS =====
// Category 5 of Accounting Theory

const hotelStatementsData = {
    id: "4nbwng",
    name: "Hotel Income Statements",
    icon: "fa-hotel",
    color: "#ea580c",
    shorts: [
        {
            "id": "hotel-usali",
            "title": "USALI and hotel departments",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "USALI",
                    "subtitle": "The industry standard for hotel accounting since 1926",
                    "narration": "U S A L I is the standard accounting framework for hotels. Let us see how it organizes a hotel."
                },
                {
                    "t": "pojam",
                    "term": "USALI",
                    "def": "Uniform System of Accounts for the Lodging Industry. Standard since 1926, now in its 11th edition.",
                    "narration": "U S A L I stands for Uniform System of Accounts for the Lodging Industry. It has been the standard since nineteen twenty six."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Benefits of USALI",
                    "items": [
                        "Standardized financial reporting format",
                        "Benchmarking across properties",
                        "Comparison with competitors",
                        "Consistent departmental structure"
                    ],
                    "narration": "It gives a standard format, lets hotels benchmark across properties, compare with competitors, and use one departmental structure."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Operated departments",
                        "title": "Generate revenue",
                        "text": "Rooms, Food and Beverage, Other Operated Departments, Rentals and Other Income."
                    },
                    "right": {
                        "label": "Undistributed expenses",
                        "title": "Support functions",
                        "text": "Administrative and General, Sales and Marketing, Property Operations and Maintenance, Utilities."
                    },
                    "narration": "Operated departments earn revenue. Undistributed operating expenses are support functions that serve the whole hotel."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Who is who?",
                    "tekst": "Rooms and restaurant earn money. Back office supports them.",
                    "likovi": [
                        {
                            "lik": "recepcionar",
                            "poza": "stoji",
                            "raspolozenje": "sretan"
                        },
                        {
                            "lik": "racunovodja",
                            "poza": "radi",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "zgrada",
                            "natpis": "HOTEL"
                        }
                    ],
                    "narration": "The front desk and restaurant are operated departments. The accountant sits in Administrative and General."
                },
                {
                    "t": "pitanje",
                    "question": "Which is an undistributed operating expense?",
                    "options": [
                        "Rooms",
                        "Food and Beverage",
                        "Utilities",
                        "Spa"
                    ],
                    "correct": 2,
                    "explain": "Utilities is a support function. Rooms, Food and Beverage and the spa are operated departments.",
                    "narration": "Which one is an undistributed operating expense?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "USALI is the hotel accounting standard",
                        "Operated departments generate revenue",
                        "Undistributed expenses are support functions"
                    ],
                    "narration": "U S A L I, operated departments that earn, and undistributed expenses that support."
                }
            ]
        },
        {
            "id": "hotel-revpar",
            "title": "RevPAR, ADR and occupancy",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Hotel KPIs",
                    "subtitle": "Occupancy, ADR and RevPAR in 60 seconds",
                    "narration": "Three numbers tell you how a hotel rooms division is doing."
                },
                {
                    "t": "formula",
                    "latex": "\\text{Occupancy} = \\frac{\\text{Rooms sold}}{\\text{Rooms available}}",
                    "narration": "Occupancy is rooms sold divided by rooms available. It shows how full the hotel is.",
                    "label": "Occupancy %",
                    "example": "150 sold of 200 available = 75%"
                },
                {
                    "t": "formula",
                    "latex": "\\text{ADR} = \\frac{\\text{Room revenue}}{\\text{Rooms sold}}",
                    "narration": "A D R is room revenue divided by rooms sold. It is the average price per occupied room.",
                    "label": "ADR, average daily rate",
                    "example": "22,500 divided by 150 = 150"
                },
                {
                    "t": "formula",
                    "latex": "\\text{RevPAR} = \\text{ADR} \\times \\text{Occupancy}",
                    "narration": "RevPAR equals A D R times occupancy. It is also room revenue divided by available rooms.",
                    "label": "RevPAR",
                    "example": "150 times 75% = 112.50"
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "200 rooms, 150 sold",
                    "tekst": "Room revenue is 22,500 dollars.",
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
                            "natpis": "75%"
                        },
                        {
                            "p": "kalkulator",
                            "natpis": "112.50"
                        }
                    ],
                    "narration": "A hotel with two hundred rooms sells one hundred fifty and earns twenty two thousand five hundred dollars."
                },
                {
                    "t": "pitanje",
                    "question": "ADR is room revenue divided by:",
                    "options": [
                        "Rooms available",
                        "Rooms sold",
                        "Total revenue",
                        "Number of guests"
                    ],
                    "correct": 1,
                    "explain": "ADR uses rooms SOLD. RevPAR uses rooms available.",
                    "narration": "A D R is room revenue divided by what?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Occupancy = rooms sold / rooms available",
                        "ADR = room revenue / rooms sold",
                        "RevPAR = ADR x Occupancy"
                    ],
                    "narration": "Occupancy, A D R, and RevPAR equals A D R times occupancy."
                }
            ]
        },
        {
            "id": "hotel-gop",
            "title": "GOP and the two income statements",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "GOP and statements",
                    "subtitle": "Gross Operating Profit and who reads what",
                    "narration": "Hotels prepare two kinds of income statements. Let us see the difference."
                },
                {
                    "t": "formula",
                    "latex": "\\text{GOP} = \\text{Revenue} - \\text{Dept. expenses} - \\text{Undistributed expenses}",
                    "narration": "Gross Operating Profit equals total revenue minus department expenses minus undistributed expenses.",
                    "label": "Gross Operating Profit"
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "External",
                        "title": "Income Statement",
                        "text": "For shareholders. Summarized, includes all expenses."
                    },
                    "right": {
                        "label": "Internal",
                        "title": "Statement of Income and Expense",
                        "text": "For managers. Detailed by department."
                    },
                    "narration": "The external statement is summarized for shareholders. The internal one is detailed by department for managers."
                },
                {
                    "t": "nabrajanje",
                    "heading": "Excluded from the internal statement",
                    "items": [
                        "Depreciation",
                        "Interest expense",
                        "Income taxes",
                        "Rent or lease expense, or replacement reserves"
                    ],
                    "narration": "The internal statement leaves out four items: depreciation, interest, income taxes, and rent or replacement reserves."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Two readers, two reports",
                    "tekst": "Shareholders get a summary. Managers get department detail.",
                    "likovi": [
                        {
                            "lik": "poduzetnik",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        },
                        {
                            "lik": "racunovodja",
                            "poza": "pokazuje",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "registrator",
                            "natpis": "GOP"
                        }
                    ],
                    "narration": "Shareholders read a summary, while managers read detail by department."
                },
                {
                    "t": "pitanje",
                    "question": "GOP is profit before which items?",
                    "options": [
                        "Wages and utilities",
                        "Depreciation, interest and taxes",
                        "Food cost",
                        "Marketing costs"
                    ],
                    "correct": 1,
                    "explain": "GOP is profit before depreciation, interest, taxes and rent. Wages, utilities and marketing are deducted.",
                    "narration": "G O P is profit before which items?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "GOP = revenue minus dept and undistributed expenses",
                        "Internal statement is detailed by department",
                        "Excludes depreciation, interest, taxes, rent"
                    ],
                    "narration": "G O P comes before depreciation, interest, taxes and rent, which the internal statement excludes."
                }
            ]
        },
        {
            "id": "hotel-costs-other",
            "title": "Direct vs indirect costs and reserves",
            "scenes": [
                {
                    "t": "naslov",
                    "title": "Hotel cost terms",
                    "subtitle": "Direct, indirect, replacement reserves and gaming",
                    "narration": "A few more terms that show up on hotel exams."
                },
                {
                    "t": "usporedba",
                    "left": {
                        "label": "Direct",
                        "title": "Traced to one department",
                        "text": "For example, furniture repair charged to Rooms."
                    },
                    "right": {
                        "label": "Indirect",
                        "title": "Shared across departments",
                        "text": "For example, utilities and insurance."
                    },
                    "narration": "Direct expenses trace to one department. Indirect expenses are shared across departments."
                },
                {
                    "t": "pojam",
                    "term": "Replacement reserves",
                    "def": "Funds set aside for future replacement of furniture, fixtures and equipment. Typically 3 to 5 per cent of revenue.",
                    "narration": "Replacement reserves are funds set aside to replace furniture, fixtures and equipment, typically three to five per cent of revenue."
                },
                {
                    "t": "prizor",
                    "pozadina": "ured",
                    "naslov": "Casino accounting",
                    "tekst": "Gaming revenue is wagers minus winnings paid out.",
                    "likovi": [
                        {
                            "lik": "kuhar",
                            "poza": "stoji",
                            "raspolozenje": "smiren"
                        }
                    ],
                    "predmeti": [
                        {
                            "p": "novac",
                            "natpis": "WAGERS"
                        },
                        {
                            "p": "kovanice",
                            "natpis": "PAID OUT"
                        }
                    ],
                    "narration": "In a casino, gaming revenue equals total wagers minus winnings paid to players. Comps reduce gaming revenue."
                },
                {
                    "t": "pitanje",
                    "question": "Gaming revenue equals:",
                    "options": [
                        "Wagers plus winnings",
                        "Wagers minus winnings paid",
                        "Winnings paid only",
                        "Comps only"
                    ],
                    "correct": 1,
                    "explain": "Gaming revenue = total wagers minus winnings paid to players.",
                    "narration": "How is gaming revenue calculated?"
                },
                {
                    "t": "sazetak",
                    "heading": "Remember",
                    "items": [
                        "Direct: traced to a department",
                        "Indirect: shared, like utilities",
                        "Gaming revenue = wagers minus winnings"
                    ],
                    "narration": "Direct versus indirect, reserves for replacing equipment, and gaming revenue as wagers minus winnings."
                }
            ]
        }
    ],
    
    flashcards: [
        {
            id: "adpjp2",
            question: "What are the components of labor cost in the hotel industry?",
            answer: "Labor cost includes:\n• Wages and salaries\n• Employee benefits\n• Payroll taxes\n• Service charge distributions\n• Employee meals and uniforms",
            explanation: "Total cost of employing workers."
        },
        {
            id: "e791xz",
            question: "What is the external statement showing revenues and expenses given to shareholders?",
            answer: "The Income Statement (also called Profit and Loss Statement or P&L).",
            explanation: "External financial reporting."
        },
        {
            id: "pqsauz",
            question: "What revenue sources might be in Other Operated Departments?",
            answer: "Revenue sources include:\n• Spa operations\n• Golf courses\n• Parking\n• Laundry/dry cleaning\n• Health clubs\n• Retail shops\n• Recreational facilities",
            explanation: "Ancillary hotel services."
        },
        {
            id: "cs0dyi",
            question: "What revenue sources might be in Rentals and Other Income?",
            answer: "This includes:\n• Space rentals\n• Commission income\n• Vending machine income\n• Lease income\n• Miscellaneous non-operating revenues",
            explanation: "Non-room, non-F&B revenues."
        },
        {
            id: "x0v26y",
            question: "What types of personnel might be in the A&G department?",
            answer: "Administrative and General (A&G) includes:\n• General management\n• Accounting staff\n• Human resources\n• Information systems\n• Clerical personnel",
            explanation: "Back-office support functions."
        },
        {
            id: "mvhjmv",
            question: "What is a direct expense?",
            answer: "A direct expense is an expense that can be specifically identified with and charged to a particular department.",
            explanation: "Traceable to a specific department."
        },
        {
            id: "52iyoj",
            question: "What types of personnel might be in Sales and Marketing?",
            answer: "Personnel include:\n• Sales managers\n• Marketing managers\n• Advertising staff\n• Public relations staff\n• Reservation sales personnel",
            explanation: "Revenue-generating support staff."
        },
        {
            id: "3rxwno",
            question: "Which department gets charged for repairs to Rooms department furniture?",
            answer: "The Rooms department will be charged for repairs to its furniture.",
            explanation: "Direct expense principle."
        },
        {
            id: "1yig2u",
            question: "What is the internal income statement given to managers called?",
            answer: "The Statement of Income and Expense (also called Departmental Income Statement).",
            explanation: "More detailed than external statement."
        },
        {
            id: "2cpxsj",
            question: "What four expenses are excluded from the internal income statement?",
            answer: "Four excluded expenses:\n1. Depreciation\n2. Interest\n3. Income taxes\n4. Rent or lease expense (or replacement reserve)",
            explanation: "These are handled at corporate level."
        },
        {
            id: "ggnfeh",
            question: "Which departments are Undistributed Operating Expenses?",
            answer: "Undistributed Operating Expenses include:\n• Administrative and General\n• Sales and Marketing\n• Property Operations and Maintenance\n• Utilities",
            explanation: "Expenses not directly tied to revenue departments."
        },
        {
            id: "fm2cet",
            question: "What is Replacement Reserves on the internal statement?",
            answer: "Replacement Reserves represent funds set aside for future replacement of furniture, fixtures, and equipment (FF&E).",
            explanation: "Planning for future capital needs."
        },
        {
            id: "0y27sn",
            question: "What ratio measures actual room sales against potential room sales?",
            answer: "The Occupancy Percentage.",
            explanation: "Key hotel performance metric."
        },
        {
            id: "vilzfu",
            question: "What is gaming revenue in a casino operation?",
            answer: "Gaming revenue is the net amount retained by the casino, calculated as total wagers minus winnings paid to players.",
            explanation: "What the casino keeps."
        },
        {
            id: "slsfvf",
            question: "When is Complimentary Allowances used in a casino?",
            answer: "It is used when complimentary goods or services (rooms, food, entertainment) are provided to players and must be recorded as a reduction of gaming revenue.",
            explanation: "Comps reduce reported gaming revenue."
        },
        {
            id: "oi8bms",
            question: "What is USALI?",
            answer: "USALI = Uniform System of Accounts for the Lodging Industry\n\nA standardized accounting system for hotels that:\n• Provides consistent format for financial reporting\n• Allows benchmarking across properties\n• Separates operated departments from undistributed expenses\n• Industry standard since 1926",
            explanation: "The gold standard for hotel accounting."
        },
        {
            id: "2nxmi6",
            question: "What is RevPAR and how is it calculated?",
            answer: "RevPAR = Revenue Per Available Room\n\nTwo calculation methods:\n1. RevPAR = Total Room Revenue ÷ Available Rooms\n2. RevPAR = ADR × Occupancy %\n\nMeasures how well a hotel fills rooms at an optimal rate.",
            explanation: "Key performance indicator for rooms department."
        },
        {
            id: "g76fzp",
            question: "What is GOPPAR?",
            answer: "GOPPAR = Gross Operating Profit Per Available Room\n\nGOPPAR = GOP ÷ Available Rooms\n\nMeasures overall hotel profitability on a per-room basis. Better than RevPAR because it accounts for all revenues AND expenses.",
            explanation: "More comprehensive than RevPAR."
        },
        {
            id: "yol9p0",
            question: "What is ADR (Average Daily Rate)?",
            answer: "ADR = Total Room Revenue ÷ Rooms Sold\n\nMeasures the average price guests pay per room. Used with occupancy to calculate RevPAR.\n\nHigher ADR = higher room rates",
            explanation: "Average price per occupied room."
        },
        {
            id: "oyr19b",
            question: "What is the difference between Operated and Undistributed Departments?",
            answer: "OPERATED DEPARTMENTS:\n• Generate revenue directly\n• Rooms, F&B, Spa, Golf, etc.\n• Have their own P&L statement\n\nUNDISTRIBUTED DEPARTMENTS:\n• Support operations but don't generate direct revenue\n• A&G, Sales & Marketing, Maintenance, Utilities\n• Costs allocated across property",
            explanation: "Revenue-generating vs support functions."
        },
        {
            id: "fgkdtj",
            question: "What is GOP (Gross Operating Profit)?",
            answer: "GOP = Total Revenue − Department Expenses − Undistributed Expenses\n\nGOP represents profit from operations BEFORE:\n• Management fees\n• Fixed charges (rent, insurance, property tax)\n• Interest and depreciation\n\nKey measure of operational performance.",
            explanation: "Profit from day-to-day operations."
        }
    ],
    
    quiz: [
        {
            id: "q18hxu",
            question: "Labor cost does NOT include:",
            options: ["Wages", "Benefits", "Food cost", "Payroll taxes"],
            correct: 2
        },
        {
            id: "l4kpxm",
            question: "The external income statement is given to:",
            options: ["Employees only", "Shareholders", "Competitors", "Suppliers"],
            correct: 1
        },
        {
            id: "gval9n",
            question: "A direct expense can be:",
            options: ["Allocated to all departments", "Specifically charged to a department", "Ignored", "Deferred"],
            correct: 1
        },
        {
            id: "hqutkx",
            question: "Which is an Undistributed Operating Expense?",
            options: ["Room revenue", "Food sales", "Administrative and General", "Gaming revenue"],
            correct: 2
        },
        {
            id: "trykze",
            question: "Replacement Reserves are for:",
            options: ["Employee salaries", "Food purchases", "Future FF&E replacement", "Tax payments"],
            correct: 2
        },
        {
            id: "y7696f",
            question: "Occupancy Percentage measures:",
            options: ["Food sales vs cost", "Actual vs potential room sales", "Labor efficiency", "Marketing success"],
            correct: 1
        },
        {
            id: "xmfnis",
            question: "Gaming revenue equals:",
            options: ["Total wagers", "Total wagers minus winnings paid", "Player deposits", "Casino expenses"],
            correct: 1
        },
        {
            id: "988sfa",
            question: "Which is excluded from the internal income statement?",
            options: ["Labor cost", "Food cost", "Depreciation", "Room revenue"],
            correct: 2
        },
        {
            id: "pm35uy",
            question: "A&G department includes:",
            options: ["Housekeeping", "Kitchen staff", "Accounting staff", "Servers"],
            correct: 2
        },
        {
            id: "cfmba5",
            question: "Complimentary Allowances reduce:",
            options: ["Labor cost", "Gaming revenue", "Room rates", "Food prices"],
            correct: 1
        },
        {
            id: "4hhnme",
            question: "USALI stands for:",
            options: ["United States Accounting Law Institute", "Uniform System of Accounts for the Lodging Industry", "Universal Standards for Auditing Lodging", "US Accounting for Lodging Income"],
            correct: 1
        },
        {
            id: "qwrjbx",
            question: "RevPAR is calculated as:",
            options: ["Room Revenue × Occupancy", "ADR × Occupancy %", "Rooms Sold ÷ ADR", "Total Revenue ÷ Rooms Sold"],
            correct: 1
        },
        {
            id: "y7s250",
            question: "GOP stands for:",
            options: ["General Operating Plan", "Gross Operating Profit", "Growth of Profit", "Guaranteed Operating Performance"],
            correct: 1
        },
        {
            id: "kewluk",
            question: "Which is an Operated Department?",
            options: ["Utilities", "A&G", "Rooms", "Property Maintenance"],
            correct: 2
        },
        {
            id: "y4lxcr",
            question: "ADR is calculated as:",
            options: ["Room Revenue ÷ Available Rooms", "Room Revenue ÷ Rooms Sold", "Rooms Sold × Rate", "Total Revenue ÷ Guests"],
            correct: 1
        }
    ],
    
    fillBlanks: [
        {
            id: "93ufw6",
            sentence: "_______ Percentage measures actual room sales against potential.",
            answer: "Occupancy",
            hint: "How full is the hotel..."
        },
        {
            id: "16mtb4",
            sentence: "Gaming revenue = Total wagers minus _______ paid to players.",
            answer: "winnings",
            hint: "What players win..."
        },
        {
            id: "ok5ewl",
            sentence: "A _______ expense can be specifically charged to a department.",
            answer: "direct",
            hint: "Traceable, not indirect..."
        },
        {
            id: "egvp9j",
            sentence: "Replacement _______ are funds set aside for future FF&E.",
            answer: "Reserves",
            hint: "Money saved for later..."
        },
        {
            id: "a56asd",
            sentence: "A&G stands for Administrative and _______.",
            answer: "General",
            hint: "Admin and..."
        },
        {
            id: "um0gja",
            sentence: "USALI stands for Uniform System of Accounts for the _______ Industry.",
            answer: "Lodging",
            hint: "Hotels, resorts..."
        },
        {
            id: "0ty3iw",
            sentence: "RevPAR = ADR × _______ %",
            answer: "Occupancy",
            hint: "How full..."
        },
        {
            id: "rsvd8t",
            sentence: "GOP stands for Gross _______ Profit.",
            answer: "Operating",
            hint: "From operations..."
        },
        {
            id: "yotepy",
            sentence: "ADR = Room Revenue ÷ Rooms _______.",
            answer: "Sold",
            hint: "Occupied rooms..."
        },
        {
            id: "owvrkm",
            sentence: "_______ departments generate revenue directly (Rooms, F&B).",
            answer: "Operated",
            hint: "They operate and make money..."
        }
    ],
    
    learn: {
        id: "7c6oem",
        title: "Hotel Income Statements & Departments",
        content: `
            <h3>📚 Chapter Overview: Hotel Income Statements</h3>
            
            <div class="tip-box" style="text-align: center; background: linear-gradient(135deg, rgba(234, 88, 12, 0.1), rgba(234, 88, 12, 0.2)); border-left-color: #ea580c;">
                <h4 style="color: #ea580c; font-size: 1.2rem;">🏨 USALI - Uniform System of Accounts for Lodging</h4>
                <p style="margin: 0;">Industry standard since 1926 • Currently 11th Edition</p>
            </div>
            
            <p>This chapter covers the unique aspects of hotel financial reporting, including USALI, departmental accounting, and key performance indicators.</p>
            
            <hr>
            
            <h4>📋 USALI - Uniform System of Accounts for the Lodging Industry</h4>
            <p>The industry-standard accounting framework for hotels since 1926. Currently in its 11th edition.</p>
            
            <h5>Benefits of USALI:</h5>
            <ul>
                <li>Standardized format for financial reporting</li>
                <li>Enables benchmarking across properties</li>
                <li>Facilitates comparison with competitors</li>
                <li>Provides consistent departmental structure</li>
            </ul>
            
            <hr>
            
            <h4>🏨 Hotel Department Structure</h4>
            
            <div class="formula-box">
                <strong>OPERATED DEPARTMENTS</strong> (Generate Revenue):<br>
                • Rooms<br>
                • Food & Beverage<br>
                • Other Operated Departments (Spa, Golf, Parking, etc.)<br>
                • Rentals and Other Income<br><br>
                
                <strong>UNDISTRIBUTED OPERATING EXPENSES</strong> (Support Functions):<br>
                • Administrative & General (A&G)<br>
                • Sales & Marketing<br>
                • Property Operations & Maintenance (POM)<br>
                • Utilities
            </div>
            
            <hr>
            
            <h4>📊 Two Types of Income Statements</h4>
            
            <table style="width:100%; border-collapse: collapse; margin: 15px 0;">
                <tr style="background: rgba(234,88,12,0.2);">
                    <th style="padding: 10px; border: 1px solid #ccc;">External (Shareholders)</th>
                    <th style="padding: 10px; border: 1px solid #ccc;">Internal (Managers)</th>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;">Income Statement</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Statement of Income and Expense</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;">Summarized</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Detailed by department</td>
                </tr>
                <tr>
                    <td style="padding: 10px; border: 1px solid #ccc;">Includes all expenses</td>
                    <td style="padding: 10px; border: 1px solid #ccc;">Excludes: Depreciation, Interest, Taxes, Rent</td>
                </tr>
            </table>
            
            <h5>Four Expenses EXCLUDED from Internal Statement:</h5>
            <ol>
                <li>Depreciation</li>
                <li>Interest expense</li>
                <li>Income taxes</li>
                <li>Rent/lease expense (or Replacement Reserves)</li>
            </ol>
            
            <hr>
            
            <h4>📈 Key Performance Indicators (KPIs)</h4>
            
            <div class="example-box" style="text-align: center;">
                <h4 style="margin-top: 0;">📊 Hotel KPI Formula to Remember!</h4>
                <p style="font-size: 1.3rem; margin: 10px 0;"><strong>RevPAR = ADR × Occupancy %</strong></p>
                <p style="margin: 0; color: #666;">Revenue Per Available Room = Average Daily Rate × Occupancy</p>
            </div>
            
            <div class="formula-box">
                <strong>ROOMS KPIs:</strong><br><br>
                
                <strong>Occupancy %</strong> = Rooms Sold ÷ Rooms Available<br>
                <em>How full is the hotel?</em><br><br>
                
                <strong>ADR</strong> (Average Daily Rate) = Room Revenue ÷ Rooms Sold<br>
                <em>Average price per occupied room</em><br><br>
                
                <strong>RevPAR</strong> = Room Revenue ÷ Available Rooms<br>
                OR RevPAR = ADR × Occupancy %<br>
                <em>Revenue per available room (combines rate and occupancy)</em>
            </div>
            
            <div class="example-box">
                <h4>📝 Example: KPI Calculations</h4>
                <p>Hotel has 200 rooms, sold 150 rooms, room revenue $22,500:</p>
                <p><strong>Occupancy:</strong> 150 ÷ 200 = <strong>75%</strong></p>
                <p><strong>ADR:</strong> $22,500 ÷ 150 = <strong>$150</strong></p>
                <p><strong>RevPAR:</strong> $22,500 ÷ 200 = <strong>$112.50</strong></p>
                <p>Or: $150 × 75% = <strong>$112.50</strong> ✓</p>
            </div>
            
            <div class="formula-box">
                <strong>PROFITABILITY KPIs:</strong><br><br>
                
                <strong>GOP</strong> (Gross Operating Profit) =<br>
                Total Revenue − Department Expenses − Undistributed Expenses<br><br>
                
                <strong>GOPPAR</strong> = GOP ÷ Available Rooms<br>
                <em>Overall profitability per room</em>
            </div>
            
            <hr>
            
            <h4>👥 Labor Cost Components</h4>
            <ul>
                <li>Wages and salaries</li>
                <li>Employee benefits (health insurance, retirement)</li>
                <li>Payroll taxes (FICA, unemployment)</li>
                <li>Service charge distributions</li>
                <li>Employee meals and uniforms</li>
            </ul>
            
            <hr>
            
            <h4>🏢 Department Details</h4>
            
            <h5>Administrative & General (A&G):</h5>
            <ul>
                <li>General management</li>
                <li>Accounting staff</li>
                <li>Human resources</li>
                <li>Information systems</li>
                <li>Clerical personnel</li>
            </ul>
            
            <h5>Sales & Marketing:</h5>
            <ul>
                <li>Sales managers</li>
                <li>Marketing managers</li>
                <li>Advertising staff</li>
                <li>Public relations</li>
                <li>Reservations sales</li>
            </ul>
            
            <h5>Direct vs Indirect Expenses:</h5>
            <p><strong>Direct:</strong> Can be traced to specific department (furniture repair → Rooms)</p>
            <p><strong>Indirect:</strong> Shared across departments (utilities, insurance)</p>
            
            <hr>
            
            <h4>🎰 Gaming Operations (Casinos)</h4>
            
            <div class="formula-box">
                <strong>Gaming Revenue</strong> = Total Wagers − Winnings Paid to Players<br><br>
                <strong>Complimentary Allowances:</strong><br>
                Comps (free rooms, meals, entertainment) given to players<br>
                Recorded as reduction of gaming revenue
            </div>
            
            <hr>
            
            <h4>🔧 Other Key Terms</h4>
            
            <h5>Replacement Reserves:</h5>
            <p>Funds set aside for future replacement of Furniture, Fixtures & Equipment (FF&E). Typically 3-5% of revenue.</p>
            
            <h5>Other Operated Departments:</h5>
            <ul>
                <li>Spa operations</li>
                <li>Golf courses</li>
                <li>Parking</li>
                <li>Laundry/dry cleaning</li>
                <li>Health clubs</li>
                <li>Retail shops</li>
            </ul>
            
            <h5>Rentals and Other Income:</h5>
            <ul>
                <li>Space rentals</li>
                <li>Commission income</li>
                <li>Vending machine income</li>
                <li>Lease income</li>
            </ul>
            
            <div class="tip-box">
                <h4><i class="fas fa-lightbulb"></i> Key Takeaways</h4>
                <ul>
                    <li>USALI = Industry standard for hotel accounting</li>
                    <li>RevPAR = ADR × Occupancy (memorize!)</li>
                    <li>ADR = Room Revenue ÷ Rooms SOLD</li>
                    <li>Occupancy = Rooms SOLD ÷ Rooms AVAILABLE</li>
                    <li>GOP = Profit BEFORE depreciation, interest, taxes</li>
                    <li>Internal statement excludes: Depreciation, Interest, Taxes, Rent</li>
                    <li>Gaming Revenue = Wagers − Winnings Paid</li>
                </ul>
            </div>
        `
    }
};

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = hotelStatementsData;
}
