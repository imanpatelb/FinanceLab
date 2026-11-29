// FinanceLab lesson library. Add future lessons as entries in this array.
// Use original explanations and examples; do not commit copyrighted course pages or personal information.
window.LESSONS = [
 {
 id:"qm-001", subject:"Quantitative Methods", title:"Three ways to interpret interest rates",
 description:"Understand required returns, discount rates and opportunity costs.", minutes:6,
 objective:"Recognize three perspectives on an interest rate and know when each is useful.",
 concepts:[
 {title:"Required rate of return", hook:"What I need to earn", body:"The minimum expected return an investor requires to accept an investment, given its risk.", example:"If you require 8% a year, an otherwise comparable investment expected to earn 5% falls short of your requirement."},
 {title:"Discount rate", hook:"What future money is worth today", body:"A rate used to convert future cash flows to present value, accounting for the time value of money and relevant risk.", example:"₹11,000 received in one year has a present value of ₹10,000 at a 10% discount rate."},
 {title:"Opportunity cost", hook:"What I give up", body:"The value of the best alternative you forgo when making a decision.", example:"If a 7% fixed deposit is your best alternative, keeping ₹10,000 idle sacrifices ₹700 in annual interest."}
 ],
 interactive:"discount", formula:"PV = FV ÷ (1 + r)ⁿ", symbols:[["PV","Present value"],["FV","Future value"],["r","Rate per period as a decimal"],["n","Number of periods"]],
 application:"A portfolio manager discounts future cash flows to evaluate an asset's price and compares the expected return with an appropriate required return.",
 mistake:"These are three interpretations, not necessarily three separate rates. Compare alternatives with similar risk and timing.",
 flashcards:[["Required rate of return","Minimum return needed to accept an investment."],["Discount rate","Rate used to convert future cash flows to present value."],["Opportunity cost","Value of the best alternative forgone."]],
 quiz:{question:"At an 8% annual discount rate, what is ₹10,800 due in one year worth today?",options:["₹9,936","₹10,000","₹10,800","₹11,664"],correct:1,explanation:"PV = 10,800 ÷ 1.08 = ₹10,000."}
 },
 {
 id:"qm-002", subject:"Quantitative Methods", title:"Components of an interest rate",
 description:"Build an interest rate from its real rate and risk premiums.",minutes:8,
 objective:"Explain the five components of the additive interest-rate model.",
 concepts:[
 {title:"Real risk-free rate",hook:"Pure time value of money",body:"The single-period rate on a completely risk-free security when no inflation is expected.",example:"A hypothetical 2% real risk-free rate compensates for postponing consumption."},
 {title:"Inflation premium",hook:"Purchasing power",body:"Compensation for expected inflation.",example:"If a basket costs ₹100 today and ₹105 next year, 5% nominal interest maintains purchasing power if inflation matches expectations."},
 {title:"Default risk premium",hook:"Repayment",body:"Compensation for the possibility that the borrower fails to pay as promised.",example:"A financially weak borrower generally needs to offer a higher yield, other things equal."},
 {title:"Liquidity premium",hook:"Ease of selling",body:"Compensation for difficulty selling an asset quickly at a fair price.",example:"An infrequently traded bond may need to offer a higher yield."},
 {title:"Maturity premium",hook:"Longer-term risk",body:"Compensation associated with longer maturity, including exposure to interest-rate changes.",example:"Long-duration fixed-rate bonds are typically more sensitive to rate changes than comparable short-duration bonds."}
 ],
 interactive:"premiums",formula:"r ≈ rᵣ + IP + DRP + LP + MP",symbols:[["rᵣ","Real risk-free rate"],["IP","Inflation premium"],["DRP","Default risk premium"],["LP","Liquidity premium"],["MP","Maturity premium"]],
 application:"Compare yields on bonds of similar maturity and currency to understand why investors demand different returns. Yield differences can reflect several risks, not just default.",
 mistake:"Nominal rates include inflation compensation. Real rates describe purchasing-power growth. Real risk-free rate plus expected inflation is an approximation: 2% real and 5% inflation correspond to 7.10% nominal under the exact Fisher relationship.",
 flashcards:[["Real risk-free rate","Pure time value of money with zero expected inflation and no risk."],["Inflation premium","Compensation for expected inflation."],["Default risk premium","Compensation for possible nonpayment."],["Liquidity premium","Compensation for difficulty selling at a fair price."],["Maturity premium","Compensation associated with longer maturity."]],
 quiz:{question:"Real risk-free 2%, inflation 4%, default 1%, liquidity 0.5%, maturity 1.5%. What is the approximate total?",options:["6%","7.5%","9%","10.5%"],correct:2,explanation:"2 + 4 + 1 + 0.5 + 1.5 = 9%."}
 }
,
 {
  "id": "qm-003",
  "subject": "Quantitative Methods",
  "title": "Nominal risk-free interest rate",
  "description": "Understand the Fisher relationship, inflation and purchasing power.",
  "minutes": 8,
  "objective": "Distinguish nominal and real risk-free rates; calculate the nominal rate using both the exact and approximate relationships.",
  "concepts": [
    {
      "title": "Nominal versus real",
      "hook": "Money growth versus purchasing-power growth",
      "body": "The nominal risk-free rate combines the real risk-free return and compensation for expected inflation. The real rate measures the growth of purchasing power.",
      "example": "If prices rise 5% and you want purchasing power to rise 2%, the exact nominal rate is 7.10%."
    },
    {
      "title": "Approximate relationship",
      "hook": "Add the two rates",
      "body": "For modest rates, the nominal risk-free rate is approximately the real risk-free rate plus expected inflation.",
      "example": "2% + 5% = 7%."
    },
    {
      "title": "Exact Fisher relationship",
      "hook": "Multiply growth factors, then subtract one",
      "body": "Both purchasing power and prices change multiplicatively. Use decimal rates: (1 + nominal) = (1 + real)(1 + inflation).",
      "example": "Step 1: 2% = 0.02 and 5% = 0.05. Step 2: 1.02 × 1.05 = 1.071. Step 3: 1.071 − 1 = 0.071, or 7.10%."
    },
    {
      "title": "Why the answers differ",
      "hook": "The interaction term",
      "body": "Expanding the exact equation gives nominal = real + inflation + real × inflation (all as decimals). The last term is omitted by the approximation.",
      "example": "0.02 × 0.05 = 0.001, equivalent to 0.10 percentage points. At 10% real and 20% inflation, the approximate rate is 30%, versus 32% exactly."
    }
  ],
  "interactive": "fisher",
  "formula": "Rₙ = (1 + Rᵣ)(1 + i) − 1 ≈ Rᵣ + i",
  "symbols": [
    [
      "Rₙ",
      "Nominal risk-free rate"
    ],
    [
      "Rᵣ",
      "Real risk-free rate"
    ],
    [
      "i",
      "Expected inflation / inflation premium in the simplified model"
    ]
  ],
  "application": "Short-term government debt, such as Treasury bills issued in their own currency by highly creditworthy governments, is commonly used as a proxy for the nominal risk-free rate. It is not a guarantee of zero risk in every country or circumstance.",
  "mistake": "Do not add the percentages when the question asks for the exact rate. Expected inflation is not necessarily realized inflation. Convert percentages to decimals before multiplying; 0.10 percentage points is not a 10% rate.",
  "flashcards": [
    [
      "Nominal risk-free rate",
      "Real risk-free return plus compensation for expected inflation, combined multiplicatively in the exact model."
    ],
    [
      "Approximate Fisher relationship",
      "Nominal ≈ real + expected inflation."
    ],
    [
      "Exact Fisher relationship",
      "Nominal = (1 + real)(1 + inflation) − 1."
    ],
    [
      "Why is the approximate answer lower for positive rates?",
      "It omits the real rate × inflation interaction term."
    ],
    [
      "Common nominal risk-free proxy",
      "Short-term government debt from a highly creditworthy issuer in the relevant currency."
    ]
  ],
  "quiz": {
    "question": "The real risk-free rate is 4% and expected inflation is 6%. What is the exact nominal risk-free rate?",
    "options": [
      "9.76%",
      "10.00%",
      "10.24%",
      "10.60%"
    ],
    "correct": 2,
    "explanation": "(1.04 × 1.06) − 1 = 0.1024 = 10.24%. The approximation is 10%."
  }
}
,
 {
  "id": "qm-004",
  "subject": "Quantitative Methods",
  "title": "Holding period return (HPR)",
  "description": "Measure the total return of an investment, including price changes and income.",
  "minutes": 8,
  "objective": "Calculate and interpret a holding period return for any specified investment period, including income received.",
  "concepts": [
    {
      "title": "Holding period return",
      "hook": "How much did I gain or lose?",
      "body": "HPR measures the total gain or loss over the time an investment is held, as a proportion of its beginning value. The period may be a day, a month or several years.",
      "example": "Buy for ₹1,000 and sell for ₹1,150 after receiving ₹50 in dividends. Total profit is ₹200, or 20% of the original investment."
    },
    {
      "title": "Price return",
      "hook": "Change in the asset’s price",
      "body": "Subtract the beginning asset value from its ending value. Divide that difference by the beginning value to express it as a return.",
      "example": "(₹1,150 − ₹1,000) ÷ ₹1,000 = 15%."
    },
    {
      "title": "Income return",
      "hook": "Cash earned while holding",
      "body": "Divide dividends, interest or other investment income received during the period by the beginning value.",
      "example": "₹50 ÷ ₹1,000 = 5%. Adding this to the 15% price return produces a 20% HPR."
    },
    {
      "title": "Negative return",
      "hook": "Income can soften a loss",
      "body": "A decline in asset value reduces the total return. Income may offset some or all of the price loss.",
      "example": "Buy at ₹1,000, sell at ₹900 and receive ₹50. HPR = (−₹100 + ₹50) ÷ ₹1,000 = −5%."
    },
    {
      "title": "Holding period versus annual return",
      "hook": "The period matters",
      "body": "HPR is the cumulative return over the specified holding period, not an annualized return. Returns measured over different lengths of time should not be compared as if they were annual rates.",
      "example": "A 20% HPR over two years is a 20% cumulative gain, not 20% per year."
    }
  ],
  "interactive": "hpr",
  "formula": "R = [(P₁ − P₀) + I₁] ÷ P₀",
  "symbols": [
    [
      "R",
      "Holding period return as a decimal; multiply by 100 for percent"
    ],
    [
      "P₀",
      "Beginning asset value"
    ],
    [
      "P₁",
      "Ending asset value, excluding separately counted income"
    ],
    [
      "I₁",
      "Investment income received during the holding period"
    ]
  ],
  "application": "A portfolio manager uses total return rather than price change alone when assessing dividend-paying stocks or interest-paying bonds. For portfolios with external deposits or withdrawals, a simple beginning-to-ending calculation may misstate performance; other return measures are needed.",
  "mistake": "Do not omit dividends or interest, double-count reinvested income, divide by the ending value, or assume HPR is an annual return. The worked examples assume no external contributions or withdrawals, fees or taxes.",
  "flashcards": [
    [
      "Holding period return",
      "Total gain or loss over a specified period divided by the beginning value."
    ],
    [
      "HPR formula",
      "[(Ending value − beginning value) + income] ÷ beginning value."
    ],
    [
      "Price return",
      "(Ending price − beginning price) ÷ beginning price."
    ],
    [
      "Income return",
      "Income received ÷ beginning value."
    ],
    [
      "Is HPR annualized?",
      "No. It measures the entire specified holding period."
    ]
  ],
  "quiz": {
    "question": "You buy an investment for ₹2,000, sell for ₹1,900 and receive ₹160 in income. What is your holding period return?",
    "options": [
      "−5%",
      "3%",
      "8%",
      "13%"
    ],
    "correct": 1,
    "explanation": "(1,900 − 2,000 + 160) ÷ 2,000 = 60 ÷ 2,000 = 3%."
  }
}
,
 {
  "id": "qm-005",
  "subject": "Quantitative Methods",
  "title": "Holding period return across multiple periods",
  "description": "Compound successive returns to measure cumulative investment performance.",
  "minutes": 8,
  "objective": "Calculate the cumulative holding period return from successive annual or other non-overlapping periodic returns.",
  "concepts": [
    {
      "title": "Compound, do not add",
      "hook": "Each return acts on the latest value",
      "body": "When you know returns for consecutive periods, multiply their growth factors and subtract one to obtain the cumulative return. This assumes gains and income are reinvested, or that each return is a properly calculated total return.",
      "example": "₹10,000 earning 10% annually for five years grows to ₹16,105.10. HPR = 1.10⁵ − 1 = 61.051%, not 50%."
    },
    {
      "title": "Convert returns to growth factors",
      "hook": "1 represents the original 100%",
      "body": "Express each return as a decimal and add one. Positive returns produce factors above one; negative returns produce factors below one.",
      "example": "20% → 1.20; −20% → 0.80; 0% → 1.00."
    },
    {
      "title": "Losses and gains",
      "hook": "Equal opposite returns do not cancel",
      "body": "A gain increases the base on which the next loss is calculated. Multiplying growth factors captures this effect.",
      "example": "₹10,000 → ₹12,000 (+20%) → ₹9,600 (−20%). HPR = 1.20 × 0.80 − 1 = −4%, not zero."
    },
    {
      "title": "Different annual returns",
      "hook": "Multiply every growth factor",
      "body": "A five-year HPR can include a mixture of positive, negative and zero returns.",
      "example": "For +10%, −5%, +20%, −10%, +15%, the factors are 1.10 × 0.95 × 1.20 × 0.90 × 1.15 = 1.29789. Cumulative HPR = 29.789% (approximately 29.79%)."
    },
    {
      "title": "Cumulative versus annualized return",
      "hook": "Total over the whole period",
      "body": "The compounded HPR is a total return, not a per-year average. Annualization is a different calculation.",
      "example": "A five-year HPR of 61.051% is the total over five years; its equivalent constant annual compound return is 10%."
    }
  ],
  "interactive": "compound",
  "formula": "R = (1 + R₁)(1 + R₂) … (1 + Rₙ) − 1",
  "symbols": [
    [
      "R",
      "Cumulative holding period return"
    ],
    [
      "R₁, R₂, …, Rₙ",
      "Returns of successive non-overlapping periods, in decimals"
    ],
    [
      "n",
      "Number of periods"
    ],
    [
      "1 + Rₜ",
      "Growth factor in period t"
    ]
  ],
  "application": "Link successive monthly returns to measure a strategy's cumulative performance. For example, +10% followed by −10% produces −1% overall. Where there are contributions or withdrawals, use properly calculated subperiod returns rather than treating deposits as investment gains.",
  "mistake": "Do not add periodic returns, multiply percentages directly, omit the final subtraction of one, or call cumulative return annualized return. Avoid double-counting income already incorporated in total returns.",
  "flashcards": [
    [
      "How do you combine consecutive returns?",
      "Multiply all growth factors (1 + return), then subtract one."
    ],
    [
      "Growth factor of a 15% gain",
      "1.15"
    ],
    [
      "Growth factor of a 15% loss",
      "0.85"
    ],
    [
      "+20% followed by −20%",
      "−4% compounded HPR."
    ],
    [
      "Is multi-period HPR annualized?",
      "No. It is the cumulative return over the entire period."
    ]
  ],
  "quiz": {
    "question": "A portfolio earns 25% in year one and loses 20% in year two. What is its two-year HPR?",
    "options": [
      "−5%",
      "0%",
      "5%",
      "10%"
    ],
    "correct": 1,
    "explanation": "1.25 × 0.80 − 1 = 0%. The gain and loss operate on different starting values."
  }
}
,
 {
  "id": "qm-006",
  "subject": "Quantitative Methods",
  "title": "Holding period return with dividends — worked example",
  "description": "Translate share-level information into total investment cash flows.",
  "minutes": 6,
  "objective": "Calculate a stock investment's cumulative holding period return from share count, purchase price, price appreciation and repeated dividend payments.",
  "concepts": [
    {
      "title": "Beginning investment",
      "hook": "Shares × purchase price",
      "body": "First calculate the original capital invested.",
      "example": "An investor buys 200 shares for $40 each. Beginning value = 200 × $40 = $8,000."
    },
    {
      "title": "Ending investment value",
      "hook": "Apply the percentage price change",
      "body": "Multiply the purchase price by one plus the price return, expressed as a decimal. Then multiply by the share count.",
      "example": "The share price rises 25% to $50. Ending share value = 200 × $50 = $10,000."
    },
    {
      "title": "Total cash dividends",
      "hook": "Shares × payments × dividend per share",
      "body": "Repeated dividend payments are counted across every share held. Assume dividends are received as cash, not reinvested.",
      "example": "Eight payments of $1 per share generate 200 × 8 × $1 = $1,600."
    },
    {
      "title": "Calculate total return",
      "hook": "Price gains plus income",
      "body": "Subtract beginning value from ending value, add cash income, and divide by beginning value.",
      "example": "($10,000 − $8,000 + $1,600) ÷ $8,000 = 45%. Price return is 25% and dividend return is 20%."
    },
    {
      "title": "Shortcut using per-share amounts",
      "hook": "The share count cancels",
      "body": "If the number of shares stays constant, the same return can be computed using per-share figures.",
      "example": "($50 − $40 + $8) ÷ $40 = 45%."
    }
  ],
  "interactive": "dividend",
  "formula": "R = [(P₁ − P₀) + I₁] ÷ P₀",
  "symbols": [
    [
      "P₀",
      "Beginning investment value (or purchase price per share)"
    ],
    [
      "P₁",
      "Ending investment value (or ending price per share)"
    ],
    [
      "I₁",
      "Cash income, measured on the same basis as the prices"
    ],
    [
      "R",
      "Cumulative holding period return"
    ]
  ],
  "application": "Evaluate the total return of income-paying equities. A price chart alone can understate the investor's return. Use consistent share-level or portfolio-level inputs. For compounded or annualized performance with reinvestment, dividend timing and reinvestment assumptions matter.",
  "mistake": "Do not use the current share price as the denominator, count only one dividend payment, or mix per-share income with total portfolio prices. This example excludes taxes, fees and dividend reinvestment.",
  "flashcards": [
    [
      "Beginning stock investment value",
      "Shares × purchase price."
    ],
    [
      "Ending share price after a 25% gain",
      "Purchase price × 1.25."
    ],
    [
      "Total repeated dividends",
      "Shares × number of payments × dividend per share."
    ],
    [
      "When can you calculate HPR per share?",
      "When share count stays constant and all inputs use the per-share basis."
    ],
    [
      "Is the HPR a yearly rate?",
      "No, it is cumulative over the entire holding period."
    ]
  ],
  "quiz": {
    "question": "Buy 100 shares at $50 each. The shares rise 20% and pay six dividends of $0.50 per share. What is total HPR?",
    "options": [
      "20%",
      "23%",
      "26%",
      "30%"
    ],
    "correct": 2,
    "explanation": "The price rises to $60, and cash dividends total $3 per share. ($60 − $50 + $3) ÷ $50 = 26%."
  }
}
,
 {
  "id": "qm-007",
  "subject": "Quantitative Methods",
  "title": "Arithmetic mean return",
  "description": "Find the simple average of periodic returns and understand summation notation.",
  "minutes": 8,
  "objective": "Calculate and interpret the arithmetic mean of holding period returns for equal-length periods, and distinguish it from cumulative compounded performance.",
  "concepts": [
    {
      "title": "Arithmetic mean",
      "hook": "Add, then divide",
      "body": "The arithmetic mean gives each observed period equal weight. Add the returns and divide by their count.",
      "example": "Returns of 20%, −10%, 30%, 5% and 15% add to 60%. Divide by five to obtain a 12% arithmetic mean."
    },
    {
      "title": "Understand sigma notation",
      "hook": "Σ means add the terms",
      "body": "In (1/T) Σ Rᵢₜ, the summation index t runs from 1 through T. Rᵢₜ is the return of asset i in period t. Multiplying the sum by 1/T is equivalent to dividing by T.",
      "example": "For T = 3, the summation is Rᵢ₁ + Rᵢ₂ + Rᵢ₃. Divide that sum by three."
    },
    {
      "title": "Arithmetic mean versus cumulative return",
      "hook": "Average observation versus linked growth",
      "body": "The arithmetic mean is not the rate at which wealth grew each period. Cumulative return multiplies the growth factors instead.",
      "example": "A 20% gain followed by a 20% loss has an arithmetic mean of 0%, but a cumulative return of 1.20 × 0.80 − 1 = −4%."
    },
    {
      "title": "When it is useful",
      "hook": "A single-period return estimate",
      "body": "The sample arithmetic mean describes the average observed return for a single period and can estimate an expected one-period return if historical observations are representative. It is not a prediction guarantee.",
      "example": "The arithmetic average of monthly returns describes the typical return per month in the sample. Use compounded measures to describe realized wealth growth."
    }
  ],
  "interactive": "arithmetic",
  "formula": "R̄ᵢ = (Rᵢ₁ + Rᵢ₂ + … + RᵢT) ÷ T = (1/T) Σ Rᵢₜ (t = 1 to T)",
  "symbols": [
    [
      "R̄ᵢ",
      "Arithmetic mean return of asset i"
    ],
    [
      "Rᵢₜ",
      "Return of asset i in period t"
    ],
    [
      "i",
      "Index identifying the asset"
    ],
    [
      "t",
      "Time-period index, from 1 through T"
    ],
    [
      "T",
      "Number of observations"
    ],
    [
      "Σ",
      "Summation: add the indicated terms"
    ]
  ],
  "application": "In strategy research, the mean of historical daily returns estimates a one-day expected return under suitable assumptions. To assess cumulative portfolio performance, link returns multiplicatively. Use equal-length observations and consistent return definitions.",
  "mistake": "Do not confuse the mean with a cumulative or annualized compounded return, ignore negative observations, divide by the wrong count, or compare averages across different time intervals without adjustment.",
  "flashcards": [
    [
      "Arithmetic mean formula",
      "Sum the observed returns and divide by the number of observations."
    ],
    [
      "What does Σ mean?",
      "Sum all indicated terms over the index range."
    ],
    [
      "What does T represent?",
      "The number of periods or observations."
    ],
    [
      "When is arithmetic mean useful?",
      "Describing an average single-period return or estimating expected one-period return from representative observations."
    ],
    [
      "Does arithmetic mean capture compounding?",
      "No. Multiply growth factors for cumulative HPR."
    ]
  ],
  "quiz": {
    "question": "A strategy returns 18%, −12%, 6% and 4% over four equal-length periods. What is its arithmetic mean return?",
    "options": [
      "2%",
      "4%",
      "8%",
      "16%"
    ],
    "correct": 1,
    "explanation": "(18 − 12 + 6 + 4) ÷ 4 = 16 ÷ 4 = 4%."
  }
}
,
 {
  "id": "qm-008",
  "subject": "Quantitative Methods",
  "title": "Geometric mean return",
  "description": "Calculate the equivalent constant compounded return per period.",
  "minutes": 9,
  "objective": "Calculate and interpret geometric mean return over equal-length periods, understand product and root notation, and distinguish geometric mean from arithmetic mean and cumulative HPR.",
  "concepts": [
    {
      "title": "Equivalent constant growth",
      "hook": "Same starting and ending wealth",
      "body": "The geometric mean is the constant compounded rate per period that reproduces the final wealth of a sequence of periodic total returns.",
      "example": "₹10,000 grows to ₹15,000 after a 50% gain, then falls to ₹12,000 after a 20% loss. A constant return of √1.20 − 1 ≈ 9.54% per year produces the same final value."
    },
    {
      "title": "Calculate the geometric mean",
      "hook": "Multiply, take the root, subtract one",
      "body": "Convert each return to a decimal, add one to get its growth factor, multiply the factors, take the root corresponding to the number of periods, and subtract one.",
      "example": "For +50% and −20%, the growth factors are 1.50 and 0.80. Their product is 1.20. Taking the square root gives 1.095445; subtracting one gives 9.5445%."
    },
    {
      "title": "Product and root notation",
      "hook": "Π means multiply",
      "body": "The product symbol Π links growth factors across the indicated index range. The T-th root is equivalent to raising the product to the power 1/T.",
      "example": "For three periods, multiply (1 + R₁)(1 + R₂)(1 + R₃), then raise the result to the power 1/3 and subtract one."
    },
    {
      "title": "Geometric versus arithmetic mean",
      "hook": "Compound growth versus simple average",
      "body": "For equal-length observations with nonnegative growth factors, the geometric mean cannot exceed the arithmetic mean; they are equal when all returns are identical. Greater dispersion at a fixed arithmetic mean can reduce compounded growth.",
      "example": "The arithmetic mean of +50% and −20% is 15%, but the geometric mean is 9.54%. A constant 15% for two years would produce ₹13,225 rather than ₹12,000."
    },
    {
      "title": "Connect geometric mean to HPR",
      "hook": "Cumulative return converted to a per-period rate",
      "body": "If cumulative HPR is known, geometric mean = (1 + HPR)^(1/T) − 1. With annual periods, this is the equivalent annual compound rate, or CAGR. With monthly periods, it is a monthly compound rate.",
      "example": "A total return of 20% over two years gives an annual compound rate of (1.20)^(1/2) − 1 ≈ 9.54%."
    }
  ],
  "interactive": "geometric",
  "formula": "R̄G = [(1 + R₁)(1 + R₂)…(1 + RT)]^(1/T) − 1 = (1 + HPR)^(1/T) − 1",
  "symbols": [
    [
      "R̄G",
      "Geometric mean return per period"
    ],
    [
      "Rt",
      "Return in period t, in decimal form"
    ],
    [
      "T",
      "Number of equal-length periods"
    ],
    [
      "Π",
      "Product: multiply the indicated growth factors"
    ],
    [
      "1/T",
      "Exponent equivalent to taking the T-th root"
    ],
    [
      "HPR",
      "Cumulative holding period return in decimal form"
    ]
  ],
  "application": "Use geometric mean or CAGR to describe realized compound growth in a portfolio with properly linked total returns. Arithmetic mean is useful for estimating expected single-period returns under suitable assumptions. Account for external cash flows before linking portfolio returns.",
  "mistake": "Do not take the geometric mean of raw percentage returns; take the root of the product of 1 + each decimal return. Subtract one after taking the root. A −100% return gives a zero growth factor and a −100% geometric mean; returns below −100% are outside the standard nonnegative wealth-factor framework.",
  "flashcards": [
    [
      "What does geometric mean measure?",
      "The constant compounded return per period producing the same final wealth."
    ],
    [
      "Geometric mean calculation steps",
      "Add one to each decimal return, multiply, take the T-th root, subtract one."
    ],
    [
      "What does Π mean?",
      "Multiply the indicated terms."
    ],
    [
      "When do arithmetic and geometric mean coincide?",
      "When all periodic returns are equal (for nonnegative growth factors)."
    ],
    [
      "How do you convert cumulative HPR to geometric mean?",
      "(1 + HPR)^(1/T) − 1."
    ]
  ],
  "quiz": {
    "question": "A portfolio gains 44% in year one and loses 19% in year two. What is its geometric mean annual return?",
    "options": [
      "8.00%",
      "12.50%",
      "16.64%",
      "25.00%"
    ],
    "correct": 0,
    "explanation": "√(1.44 × 0.81) − 1 = √1.1664 − 1 = 1.08 − 1 = 8%. The arithmetic mean is 12.5%."
  }
}
,
 {
  "id": "qm-009",
  "subject": "Quantitative Methods",
  "title": "Harmonic mean",
  "description": "Understand reciprocal averages and when to use them for positive rates, prices and ratios.",
  "minutes": 8,
  "objective": "Calculate the harmonic mean of strictly positive observations and identify appropriate ratio and equal-investment applications.",
  "concepts": [
    {
      "title": "Harmonic mean",
      "hook": "Average the reciprocals, then invert",
      "body": "For positive observations, the harmonic mean is the reciprocal of their arithmetic mean of reciprocals. Smaller values contribute larger reciprocals.",
      "example": "For 100 and 50, H = 2 ÷ (1/100 + 1/50) = 2 ÷ 0.03 = 66.67."
    },
    {
      "title": "Equal cash purchases",
      "hook": "Total cash divided by total shares",
      "body": "When the same amount of money is spent on each purchase, the average cost per share equals the harmonic mean of the purchase prices, assuming fractional shares and no fees.",
      "example": "Spend ₹1,000 at ₹100 per share, buying 10 shares, and ₹1,000 at ₹50, buying 20 shares. Average cost = ₹2,000 ÷ 30 = ₹66.67, not ₹75."
    },
    {
      "title": "Reciprocal notation",
      "hook": "1 divided by the observation",
      "body": "Convert each positive observation Xᵢ to 1/Xᵢ, add the reciprocals, and divide the count by their sum.",
      "example": "1/100 = 0.01 and 1/50 = 0.02. Their sum is 0.03; the observation count is two."
    },
    {
      "title": "Portfolio P/E ratio",
      "hook": "Average earnings yields, then invert",
      "body": "For a portfolio with positive earnings and equal market-value weights, aggregate P/E is the harmonic mean of constituent P/Es. With unequal market-value weights, use the weighted harmonic mean 1 / Σ(wᵢ / PEᵢ).",
      "example": "Equal investments of ₹1,000 in stocks with P/Es of 10 and 20 imply earnings of ₹100 and ₹50 respectively. Combined P/E = ₹2,000 ÷ ₹150 = 13.33."
    },
    {
      "title": "Compare the three means",
      "hook": "Harmonic ≤ geometric ≤ arithmetic",
      "body": "For the same strictly positive observations, the harmonic mean cannot exceed the geometric mean, which cannot exceed the arithmetic mean. All three coincide if every observation is equal. This ordering does not imply that one is always the appropriate measure.",
      "example": "For positive observations 50 and 100, harmonic ≈ 66.67, geometric ≈ 70.71 and arithmetic = 75."
    }
  ],
  "interactive": "harmonic",
  "formula": "H = n ÷ Σ(1/Xᵢ),  i = 1 to n; Xᵢ > 0",
  "symbols": [
    [
      "H",
      "Harmonic mean"
    ],
    [
      "n",
      "Number of observations"
    ],
    [
      "Xᵢ",
      "Positive observation at index i"
    ],
    [
      "1/Xᵢ",
      "Reciprocal of observation i"
    ],
    [
      "Σ",
      "Sum the reciprocals"
    ]
  ],
  "application": "Use the harmonic mean to calculate the average cost per share for equal cash investments, or the aggregate P/E of an equal-market-value portfolio with positive earnings. Use a weighted harmonic mean for unequal cash amounts or portfolio weights. It is not a general replacement for arithmetic or geometric averages of investment returns.",
  "mistake": "Do not use the standard positive-observation formula on zero or negative numbers. Do not apply it to every ratio without examining the weighting. Equal share purchases, rather than equal cash purchases, have an arithmetic average price.",
  "flashcards": [
    [
      "Harmonic mean formula",
      "n divided by the sum of reciprocals of n positive observations."
    ],
    [
      "What is a reciprocal?",
      "1 divided by a nonzero number."
    ],
    [
      "Why do low prices influence harmonic mean more?",
      "Their reciprocals are larger; equal cash purchases buy more shares at lower prices."
    ],
    [
      "When does the harmonic mean equal the arithmetic mean?",
      "When all the positive observations are identical."
    ],
    [
      "When is harmonic mean appropriate for average cost per share?",
      "When equal cash amounts are spent at different positive prices."
    ]
  ],
  "quiz": {
    "question": "An investor spends ₹600 at ₹30 per share and another ₹600 at ₹60 per share. What is the average cost per share?",
    "options": [
      "₹30",
      "₹40",
      "₹45",
      "₹50"
    ],
    "correct": 1,
    "explanation": "The investor purchases 20 shares and 10 shares. Total cost ₹1,200 ÷ 30 = ₹40. Equivalently, 2 ÷ (1/30 + 1/60) = 40."
  }
}
,
 {
  "id": "qm-010",
  "subject": "Quantitative Methods",
  "title": "Weighted harmonic mean — unequal investments",
  "description": "Calculate the true average purchase price when different cash amounts are invested.",
  "minutes": 8,
  "objective": "Recognize when the ordinary harmonic mean is inappropriate; calculate a cash-weighted harmonic mean using total expenditure and shares acquired.",
  "concepts": [
    {
      "title": "Unequal cash purchases",
      "hook": "Total cash ÷ total shares",
      "body": "When different amounts are spent at different prices, the actual average purchase price is the total cash spent divided by the total shares acquired. The unweighted harmonic mean generally does not give the correct cost.",
      "example": "Spend $1,000 at $10, $2,400 at $12, and $3,000 at $15. This buys 100, 200 and 200 shares. Total cash $6,400 divided by 500 shares gives $12.80."
    },
    {
      "title": "Calculate cash weights",
      "hook": "Each expenditure as a fraction of total cash",
      "body": "For purchase i, its cash weight is wᵢ = Cᵢ/ΣCᵢ. The weights sum to one. Divide each weight by its corresponding price.",
      "example": "The three cash weights are 1000/6400 = 15.625%, 2400/6400 = 37.5%, and 3000/6400 = 46.875%."
    },
    {
      "title": "Weighted harmonic mean",
      "hook": "Invert the sum of weighted reciprocals",
      "body": "With positive prices and nonnegative cash weights summing to one, H = 1/Σ(wᵢ/Pᵢ). This equals total expenditure divided by Σ(Cᵢ/Pᵢ).",
      "example": "1 ÷ [(0.15625/10) + (0.375/12) + (0.46875/15)] = $12.80."
    },
    {
      "title": "Why the ordinary harmonic mean fails",
      "hook": "Equal cash weights are a special case",
      "body": "The ordinary harmonic mean gives every price equal cash weight. It is correct for equal cash expenditures, but unequal expenditures generally require explicit weights.",
      "example": "For prices $10, $12 and $15, the ordinary harmonic mean is 3 ÷ (1/10 + 1/12 + 1/15) = $12. It does not match the $12.80 cost from the unequal expenditures above."
    },
    {
      "title": "Alternative using share weights",
      "hook": "Weight prices by shares acquired",
      "body": "The same true average cost is a weighted arithmetic mean of purchase prices when the weights are each purchase's share quantity divided by total shares. Do not confuse cash weights and share weights.",
      "example": "The share weights are 100/500, 200/500 and 200/500. Average cost = 0.2 × $10 + 0.4 × $12 + 0.4 × $15 = $12.80."
    }
  ],
  "interactive": "weightedHarmonic",
  "formula": "H = 1/Σ(wᵢ/Pᵢ) = ΣCᵢ / Σ(Cᵢ/Pᵢ)",
  "symbols": [
    [
      "H",
      "Weighted harmonic mean purchase price"
    ],
    [
      "Cᵢ",
      "Cash spent on purchase i"
    ],
    [
      "Pᵢ",
      "Positive share price at purchase i"
    ],
    [
      "wᵢ",
      "Cash weight Cᵢ/ΣCᵢ, with weights summing to one"
    ],
    [
      "Σ",
      "Sum over purchases"
    ]
  ],
  "application": "For irregular stock purchases, calculate actual average cost from the cash spent and shares acquired, rather than averaging quoted prices. For portfolios with positive constituent P/E ratios, the weighted harmonic mean uses market-value weights to obtain aggregate P/E.",
  "mistake": "Never ignore unequal investment amounts merely because there are an equal number of time periods. An ordinary harmonic mean assumes equal cash expenditure. Distinguish cash weights from quantity weights, and use actual acquired quantities if fees or whole-share restrictions apply.",
  "flashcards": [
    [
      "When is a weighted harmonic mean needed?",
      "When positive prices or ratios have unequal appropriate cash/value weights."
    ],
    [
      "Weighted harmonic formula",
      "1 ÷ Σ(wᵢ/Xᵢ), where the weights sum to one."
    ],
    [
      "How to obtain cash weights?",
      "Individual cash expenditure divided by total expenditure."
    ],
    [
      "Average purchase cost shortcut",
      "Total cash spent divided by total shares acquired."
    ],
    [
      "When does ordinary harmonic mean apply to purchases?",
      "Equal cash amounts, positive prices, fractional shares and no fees."
    ]
  ],
  "quiz": {
    "question": "You spend $600 at $30 per share and $1,200 at $60 per share. What is the average price actually paid?",
    "options": [
      "$40",
      "$45",
      "$50",
      "$60"
    ],
    "correct": 1,
    "explanation": "You buy 20 shares each time, for 40 shares in total. $1,800 ÷ 40 = $45. The ordinary harmonic mean of $30 and $60 would be $40, which assumes equal cash expenditures."
  }
}
,
 {
  "id": "qm-011",
  "subject": "Quantitative Methods",
  "title": "Trimmed mean",
  "description": "Reduce the influence of extreme observations by averaging the central portion of a sorted sample.",
  "minutes": 7,
  "objective": "Calculate a symmetric trimmed mean, interpret the trimming percentage and explain when the measure is useful.",
  "concepts": [
    {
      "title": "Trimmed mean",
      "hook": "Remove both tails, then average",
      "body": "Sort observations, remove an equal number of the lowest and highest values, then compute the arithmetic mean of what remains. This reduces the influence of extreme observations.",
      "example": "For −8, 2, 4, 5, 6, 7, 8, 9, 11 and 60, remove −8 and 60. The remaining eight sum to 52, so the trimmed mean is 6.5. The ordinary mean is 10.4."
    },
    {
      "title": "Trimming percentage",
      "hook": "Distinguish per-tail and total removal",
      "body": "With ten observations and one removed at each end, trimming is 10% per tail, or 20% in total. Always check how a question defines its percentage.",
      "example": "With 40 observations, trimming 2.5% from each tail removes one from each end and leaves 38 observations."
    },
    {
      "title": "Number of observations retained",
      "hook": "n minus 2k",
      "body": "If k observations are removed from each end of n sorted observations, the retained sample has n−2k elements. Divide by the retained count, not the original count.",
      "example": "Ten observations minus two removed leaves eight. A retained sum of 52 gives 52/8 = 6.5."
    },
    {
      "title": "Why trimming helps",
      "hook": "Less sensitivity to unusually large or small values",
      "body": "Changing a removed extreme observation can leave the trimmed mean unchanged, even when the ordinary mean changes considerably. Trimming can help summarize central behavior in a dataset.",
      "example": "Replace the largest observation 60 with 250 in the example. The ordinary mean rises from 10.4 to 29.4, while the trimmed mean remains 6.5."
    },
    {
      "title": "Limitations",
      "hook": "Extreme returns can be economically important",
      "body": "Trimming discards observations, including potentially genuine gains or losses. A trimmed mean is a descriptive statistic, not the return actually earned by a portfolio. Choose a trimming rule before examining results, and disclose it.",
      "example": "A rare market crash should still be considered in risk analysis even if excluded from a robust estimate of typical returns."
    }
  ],
  "interactive": "trimmed",
  "formula": "Trimmed mean = Σ retained observations / (n − 2k)",
  "symbols": [
    [
      "n",
      "Original number of observations"
    ],
    [
      "k",
      "Number removed from each tail"
    ],
    [
      "X_(i)",
      "i-th observation in ascending sorted order"
    ],
    [
      "n − 2k",
      "Number of retained observations"
    ],
    [
      "Σ",
      "Sum over retained observations"
    ]
  ],
  "application": "Use a trimmed mean as a robust descriptive measure when studying typical periodic returns or valuation ratios that contain extreme observations. Report the trimming rule, compare with the ordinary mean, and retain the full sample for cumulative performance and risk analysis.",
  "mistake": "Do not remove only the largest value in a symmetric trimmed mean; sort first, remove the specified count at both ends, and divide by the retained count. The simulator uses floor(n × percentage per tail) for whole observations; other conventions may differ. Do not confuse trimming (deletion) with winsorization (replacement).",
  "flashcards": [
    [
      "What is a trimmed mean?",
      "The arithmetic mean of observations remaining after removing a specified number from both sorted tails."
    ],
    [
      "Why use a trimmed mean?",
      "To reduce sensitivity to extreme observations."
    ],
    [
      "If one observation is removed from each end of a ten-point dataset, what is the per-tail trim?",
      "10% per tail, 20% total."
    ],
    [
      "How many values remain after removing k from each end of n?",
      "n − 2k."
    ],
    [
      "Does trimming measure actual portfolio performance?",
      "No. It is a descriptive statistic that excludes observations."
    ]
  ],
  "quiz": {
    "question": "For observations 1, 3, 5, 7, 9 and 35, remove the smallest and largest observation. What is the trimmed mean?",
    "options": [
      "6",
      "10",
      "12",
      "15"
    ],
    "correct": 0,
    "explanation": "The retained values are 3, 5, 7 and 9. Their sum is 24; divide by four to get 6."
  }
}
,
 {
  "id": "qm-012",
  "subject": "Quantitative Methods",
  "title": "Winsorized mean",
  "description": "Cap extreme observations while preserving the sample size, and compare with trimming.",
  "minutes": 8,
  "objective": "Calculate a winsorized mean, distinguish replacement from deletion, and interpret its limitations when analyzing financial data.",
  "concepts": [
    {
      "title": "Winsorized mean",
      "hook": "Cap both tails, then average",
      "body": "Replace unusually low and high observations with specified lower and upper boundary values. Calculate the arithmetic mean of the modified observations. Unlike trimming, winsorization retains the original sample size.",
      "example": "For −10, 3, 4, 5, 6, 8, 9, 12, 15 and 80, replace −10 with 3 and 80 with 15. The modified sample sums to 80, giving a winsorized mean of 8."
    },
    {
      "title": "Determine the boundaries",
      "hook": "Sort and choose the tail rule",
      "body": "Under a common whole-observation convention, set k = floor(n × p), where p is the fraction capped at each end. The lower boundary is the (k+1)-th sorted observation and the upper boundary is the (n−k)-th. Replace observations beyond those boundaries. Percentile interpolation may use different cutoffs.",
      "example": "For ten observations and 10% per tail, k = 1. Use the second-smallest and second-largest observations as boundaries."
    },
    {
      "title": "Compare ordinary, trimmed and winsorized means",
      "hook": "All observations, delete tails, or cap tails",
      "body": "The arithmetic mean uses every original observation. The trimmed mean deletes the specified tail observations. The winsorized mean replaces them and retains the original denominator.",
      "example": "In the ten-observation example, the arithmetic mean is 13.2, the trimmed mean is 62/8 = 7.75, and the winsorized mean is 80/10 = 8."
    },
    {
      "title": "Outlier sensitivity",
      "hook": "Extreme magnitudes have limited influence after capping",
      "body": "An increasingly extreme observation beyond a fixed cap does not increase the winsorized mean. However, changing the sample or tail rule can change the boundaries.",
      "example": "Replace 80 with 250 in the example. The arithmetic mean becomes 30.2, while the winsorized mean remains 8."
    },
    {
      "title": "Financial interpretation",
      "hook": "Robust estimate, not realized performance",
      "body": "Winsorization can reduce the influence of extreme financial ratios or noisy data on statistical models. It does not erase actual investment losses or gains. State the convention and keep the original data for risk analysis.",
      "example": "An unusually large return can be capped for a robust descriptive statistic, but it must still appear in calculations of actual compound performance."
    }
  ],
  "interactive": "winsorized",
  "formula": "W = (1/n) Σ min(U, max(L, Xᵢ))",
  "symbols": [
    [
      "W",
      "Winsorized mean"
    ],
    [
      "n",
      "Original number of observations"
    ],
    [
      "Xᵢ",
      "Original observation"
    ],
    [
      "L, U",
      "Lower and upper capping boundaries"
    ],
    [
      "k",
      "Number of observations assigned to each tail under the whole-observation rule"
    ],
    [
      "Σ",
      "Sum all modified observations"
    ]
  ],
  "application": "Use a documented winsorization rule for robust summaries or financial research models, especially when extreme observations distort estimates. Compare with original data and avoid choosing cutoffs simply to improve apparent performance.",
  "mistake": "Do not delete observations when winsorizing, divide by the trimmed sample size, or use inconsistent caps. Percentile interpolation and whole-observation conventions can differ; follow the specified method and verify the arithmetic.",
  "flashcards": [
    [
      "What is winsorization?",
      "Replace observations beyond specified bounds with the boundary values."
    ],
    [
      "Winsorized versus trimmed mean",
      "Winsorized mean caps tails and retains n observations; trimmed mean deletes tails."
    ],
    [
      "What is the winsorized mean denominator?",
      "The original number of observations, n."
    ],
    [
      "How do you calculate whole-observation tail count?",
      "k = floor(n × per-tail fraction)."
    ],
    [
      "Should winsorized returns replace actual performance?",
      "No. Keep uncapped returns for actual performance and risk analysis."
    ]
  ],
  "quiz": {
    "question": "For 2, 4, 6, 8, 30, replace the smallest and largest observations with the nearest retained values. What is the winsorized mean?",
    "options": [
      "6",
      "7.2",
      "10",
      "12"
    ],
    "correct": 0,
    "explanation": "The modified observations are 4, 4, 6, 8 and 8. Their sum is 30; divide by the original five observations to get 6."
  }
}
,
 {
  "id": "qm-013",
  "subject": "Quantitative Methods",
  "title": "Money-weighted rate of return (MWRR)",
  "description": "Measure the investor's return while accounting for the size and timing of cash flows.",
  "minutes": 10,
  "objective": "Interpret money-weighted return as IRR, assign cash-flow signs and understand how the timing of contributions affects portfolio performance.",
  "concepts": [
    {
      "title": "Money-weighted return",
      "hook": "Your money, your timing",
      "body": "MWRR is the internal rate of return of the investor's cash flows. It reflects both the underlying investment returns and the amount and timing of contributions and withdrawals.",
      "example": "A $10,000 portfolio earns 20% in year one and loses 10% in year two. Without extra deposits it ends at $10,800, giving an annual MWRR of approximately 3.92%. Adding $20,000 after year one instead produces $28,800 at the end and an annual MWRR of approximately −3.02%."
    },
    {
      "title": "Cash-flow signs and timeline",
      "hook": "Money out is negative; money in is positive",
      "body": "From the investor's perspective, contributions are negative cash flows, withdrawals and distributed income are positive, and the final portfolio value is treated as a positive liquidation cash flow. Income retained in the portfolio is already reflected in its value.",
      "example": "For the additional-deposit example, CF₀ = −$10,000, CF₁ = −$20,000, and CF₂ = +$28,800."
    },
    {
      "title": "Internal rate of return",
      "hook": "Find the discount rate that makes NPV zero",
      "body": "Discount each cash flow to time zero using a common rate per period. The IRR is a rate at which their net present value equals zero. In general, use numerical methods or a financial calculator.",
      "example": "−10,000 − 20,000/(1+r) + 28,800/(1+r)² = 0. Solving gives r ≈ −3.02284% per year."
    },
    {
      "title": "Money-weighted versus time-weighted return",
      "hook": "Investor experience versus strategy performance",
      "body": "Time-weighted return links subperiod total returns separated at external cash flows, removing the direct effect of contribution and withdrawal timing. Money-weighted return reflects the investor's cash-flow timing. Compare annualized measures over the same horizon.",
      "example": "The strategy's cumulative TWR is 1.20 × 0.90 − 1 = 8%; annualized TWR is √1.08 − 1 ≈ 3.92% for either investor."
    },
    {
      "title": "Interpretation and limitations",
      "hook": "A useful rate, not a universal solution",
      "body": "The standard IRR equation uses equally spaced periods. Irregular dates require a date-aware calculation such as XIRR. Cash flows that change sign repeatedly can produce multiple IRRs or no meaningful IRR.",
      "example": "A deposit-heavy two-year cash-flow sequence with one positive final value has a unique IRR above −100% when the ending value is positive."
    }
  ],
  "interactive": "moneyWeighted",
  "formula": "Σ [CFₜ / (1 + IRR)ᵗ] = 0, t = 0 to T",
  "symbols": [
    [
      "CFₜ",
      "Investor cash flow at time t"
    ],
    [
      "t",
      "Period index; t = 0 is today"
    ],
    [
      "T",
      "Total number of periods"
    ],
    [
      "IRR",
      "Internal rate of return per period"
    ],
    [
      "Σ",
      "Sum all discounted cash flows"
    ]
  ],
  "application": "MWRR helps an investor assess their personal investment experience, including allocation decisions. TWR is often preferable for assessing a manager whose clients control external contributions and withdrawals. Use the same time horizon, currency and fee treatment when comparing returns.",
  "mistake": "Do not treat deposits as investment gains, omit the ending portfolio value, double-count retained income, or compare a cumulative return with an annual rate. Do not assume every cash-flow pattern has a unique IRR.",
  "flashcards": [
    [
      "What does MWRR account for?",
      "The size and timing of investor cash flows and investment performance."
    ],
    [
      "What is the IRR equation solving for?",
      "A discount rate that makes the net present value of investor cash flows zero."
    ],
    [
      "What sign does a contribution have?",
      "Negative from the investor's perspective."
    ],
    [
      "What sign does the ending portfolio value have?",
      "Positive, treated as a final liquidation cash flow."
    ],
    [
      "Which return removes the direct effect of external cash-flow timing?",
      "Time-weighted return, calculated by linking subperiod returns."
    ]
  ],
  "quiz": {
    "question": "You invest $1,000 today, contribute another $1,000 after one year, and receive $2,310 at the end of year two. What is the annual MWRR?",
    "options": [
      "5%",
      "10%",
      "15.5%",
      "31%"
    ],
    "correct": 1,
    "explanation": "At 10%, $1,000 × 1.10² + $1,000 × 1.10 = $2,310. Equivalently, −1,000 − 1,000/1.10 + 2,310/1.10² = 0."
  }
}
];
