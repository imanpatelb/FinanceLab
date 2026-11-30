// FinanceLab lesson library. Add future original lessons under the appropriate subject and module.
// Practice cases are illustrative and not live market data.
window.LESSONS = [
  {
    "id": "qm-001",
    "subject": "Quantitative Methods",
    "title": "Three ways to interpret interest rates",
    "description": "Understand required returns, discount rates and opportunity costs.",
    "minutes": 6,
    "objective": "Recognize three perspectives on an interest rate and know when each is useful.",
    "concepts": [
      {
        "title": "Required rate of return",
        "hook": "What I need to earn",
        "body": "The minimum expected return an investor requires to accept an investment, given its risk.",
        "example": "If you require 8% a year, an otherwise comparable investment expected to earn 5% falls short of your requirement."
      },
      {
        "title": "Discount rate",
        "hook": "What future money is worth today",
        "body": "A rate used to convert future cash flows to present value, accounting for the time value of money and relevant risk.",
        "example": "₹11,000 received in one year has a present value of ₹10,000 at a 10% discount rate."
      },
      {
        "title": "Opportunity cost",
        "hook": "What I give up",
        "body": "The value of the best alternative you forgo when making a decision.",
        "example": "If a 7% fixed deposit is your best alternative, keeping ₹10,000 idle sacrifices ₹700 in annual interest."
      }
    ],
    "interactive": "discount",
    "formula": "PV = FV ÷ (1 + r)ⁿ",
    "symbols": [
      [
        "PV",
        "Present value"
      ],
      [
        "FV",
        "Future value"
      ],
      [
        "r",
        "Rate per period as a decimal"
      ],
      [
        "n",
        "Number of periods"
      ]
    ],
    "application": "A portfolio manager discounts future cash flows to evaluate an asset's price and compares the expected return with an appropriate required return.",
    "mistake": "These are three interpretations, not necessarily three separate rates. Compare alternatives with similar risk and timing.",
    "flashcards": [
      [
        "Required rate of return",
        "Minimum return needed to accept an investment."
      ],
      [
        "Discount rate",
        "Rate used to convert future cash flows to present value."
      ],
      [
        "Opportunity cost",
        "Value of the best alternative forgone."
      ]
    ],
    "quiz": {
      "question": "At an 8% annual discount rate, what is ₹10,800 due in one year worth today?",
      "options": [
        "₹9,936",
        "₹10,000",
        "₹10,800",
        "₹11,664"
      ],
      "correct": 1,
      "explanation": "PV = 10,800 ÷ 1.08 = ₹10,000."
    },
    "practice": {
      "role": "Treasury analyst",
      "scenario": "A supplier offers to settle a ₹108,000 invoice in one year. Your comparable annual opportunity cost is 8%. No credit or fee differences.",
      "question": "What is the equivalent cash price today?",
      "answer": 100000,
      "solution": "108000 / 1.08 = ₹100,000.",
      "reflection": "What else could change your decision?",
      "reasoning": "Credit risk, liquidity needs and the timing of cash payments."
    },
    "module": "Rates and Returns",
    "unit": "01 · Interest rates"
  },
  {
    "id": "qm-002",
    "subject": "Quantitative Methods",
    "title": "Components of an interest rate",
    "description": "Build an interest rate from its real rate and risk premiums.",
    "minutes": 8,
    "objective": "Explain the five components of the additive interest-rate model.",
    "concepts": [
      {
        "title": "Real risk-free rate",
        "hook": "Pure time value of money",
        "body": "The single-period rate on a completely risk-free security when no inflation is expected.",
        "example": "A hypothetical 2% real risk-free rate compensates for postponing consumption."
      },
      {
        "title": "Inflation premium",
        "hook": "Purchasing power",
        "body": "Compensation for expected inflation.",
        "example": "If a basket costs ₹100 today and ₹105 next year, 5% nominal interest maintains purchasing power if inflation matches expectations."
      },
      {
        "title": "Default risk premium",
        "hook": "Repayment",
        "body": "Compensation for the possibility that the borrower fails to pay as promised.",
        "example": "A financially weak borrower generally needs to offer a higher yield, other things equal."
      },
      {
        "title": "Liquidity premium",
        "hook": "Ease of selling",
        "body": "Compensation for difficulty selling an asset quickly at a fair price.",
        "example": "An infrequently traded bond may need to offer a higher yield."
      },
      {
        "title": "Maturity premium",
        "hook": "Longer-term risk",
        "body": "Compensation associated with longer maturity, including exposure to interest-rate changes.",
        "example": "Long-duration fixed-rate bonds are typically more sensitive to rate changes than comparable short-duration bonds."
      }
    ],
    "interactive": "premiums",
    "formula": "r ≈ rᵣ + IP + DRP + LP + MP",
    "symbols": [
      [
        "rᵣ",
        "Real risk-free rate"
      ],
      [
        "IP",
        "Inflation premium"
      ],
      [
        "DRP",
        "Default risk premium"
      ],
      [
        "LP",
        "Liquidity premium"
      ],
      [
        "MP",
        "Maturity premium"
      ]
    ],
    "application": "Compare yields on bonds of similar maturity and currency to understand why investors demand different returns. Yield differences can reflect several risks, not just default.",
    "mistake": "The additive model is an approximation. See the nominal risk-free rate lesson for the exact Fisher relationship.",
    "flashcards": [
      [
        "Real risk-free rate",
        "Pure time value of money with zero expected inflation and no risk."
      ],
      [
        "Inflation premium",
        "Compensation for expected inflation."
      ],
      [
        "Default risk premium",
        "Compensation for possible nonpayment."
      ],
      [
        "Liquidity premium",
        "Compensation for difficulty selling at a fair price."
      ],
      [
        "Maturity premium",
        "Compensation associated with longer maturity."
      ]
    ],
    "quiz": {
      "question": "Real risk-free 2%, inflation 4%, default 1%, liquidity 0.5%, maturity 1.5%. What is the approximate total?",
      "options": [
        "6%",
        "7.5%",
        "9%",
        "10.5%"
      ],
      "correct": 2,
      "explanation": "2 + 4 + 1 + 0.5 + 1.5 = 9%."
    },
    "practice": {
      "role": "Credit research",
      "scenario": "Two comparable-maturity bonds yield 6% and 9%. The second is less liquid and has weaker credit.",
      "question": "What is the yield spread, in percentage points?",
      "answer": 3,
      "solution": "9 − 6 = 3 percentage points.",
      "reflection": "Can you identify the exact default premium from that spread alone?",
      "reasoning": "No. Liquidity, credit and other differences can contribute; compare matched securities."
    },
    "module": "Rates and Returns",
    "unit": "01 · Interest rates"
  },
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
    },
    "practice": {
      "role": "Savings analyst",
      "scenario": "A savings goal requires 3% real growth while expected inflation is 7%.",
      "question": "What nominal rate is required (%)?",
      "answer": 10.21,
      "solution": "1.03 × 1.07 − 1 = 10.21%.",
      "reflection": "What if realized inflation is 10%?",
      "reasoning": "Realized purchasing-power return becomes 1.1021/1.10−1 ≈ 0.19%."
    },
    "module": "Rates and Returns",
    "unit": "01 · Interest rates",
    "related": [
      "qm-002",
      "qm-018"
    ]
  },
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
    },
    "practice": {
      "role": "Equity analyst",
      "scenario": "Buy 100 shares at ₹80, sell at ₹76, receive ₹6 per share in cash dividends. No costs.",
      "question": "What is total HPR (%)?",
      "answer": 2.5,
      "solution": "(76−80+6)/80 = 2.5%.",
      "reflection": "Would a price-only report be misleading?",
      "reasoning": "Yes, it would report −5% and miss the 7.5% income return."
    },
    "module": "Rates and Returns",
    "unit": "02 · Measuring investment returns"
  },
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
    },
    "practice": {
      "role": "Trading journal",
      "scenario": "A strategy earns +8%, −12%, then +6% in consecutive months, no external flows.",
      "question": "What is cumulative return (%)?",
      "answer": 0.7424000000000097,
      "solution": "1.08 × 0.88 × 1.06 − 1 = 0.7424%.",
      "reflection": "What is the deliverable?",
      "reasoning": "A monthly equity curve with each month's starting equity, ending equity and return, not summed percentage returns."
    },
    "module": "Rates and Returns",
    "unit": "02 · Measuring investment returns"
  },
  {
    "id": "qm-006",
    "subject": "Quantitative Methods",
    "title": "Applied case: dividend and trade reconciliation",
    "description": "Apply HPR to a broker statement, reconcile repeated dividends and fees.",
    "minutes": 6,
    "objective": "Reconcile dividend income and price changes using per-share and total cash records.",
    "concepts": [
      {
        "title": "Total cash dividends",
        "hook": "Shares × payments × dividend per share",
        "body": "Repeated dividend payments are counted across every share held. Assume dividends are received as cash, not reinvested.",
        "example": "Eight payments of $1 per share generate 200 × 8 × $1 = $1,600."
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
    },
    "practice": {
      "role": "Dividend reconciliation",
      "scenario": "You buy 120 shares at $25. The final price is $28; four cash dividends of $0.40 each are received. A $12 round-trip trading cost is charged.",
      "question": "What is the net HPR (%)?",
      "answer": 18,
      "solution": "(120×3 + 120×1.6 −12)/3000 = 18%.",
      "reflection": "How do you avoid double-counting?",
      "reasoning": "Reconcile the broker's cash dividends and whether the price series is already total-return adjusted."
    },
    "module": "Rates and Returns",
    "unit": "02 · Measuring investment returns",
    "related": [
      "qm-004",
      "qm-005"
    ]
  },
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
    },
    "practice": {
      "role": "Backtest research",
      "scenario": "Four equal-length monthly returns are +3%, −5%, +7%, +1%.",
      "question": "What is the arithmetic average (%)?",
      "answer": 1.5,
      "solution": "(3−5+7+1)/4 = 1.5%.",
      "reflection": "Is this sufficient to forecast next month?",
      "reasoning": "No. Inspect sample size, regime stability, volatility, out-of-sample evidence and costs."
    },
    "module": "Rates and Returns",
    "unit": "02 · Measuring investment returns",
    "related": [
      "qm-005",
      "qm-008"
    ]
  },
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
    },
    "practice": {
      "role": "Compare managers",
      "scenario": "Manager A gains 30% then loses 10%. Manager B earns 10% twice. Same starting wealth.",
      "question": "What is A's geometric annual return (%)?",
      "answer": 8.166538,
      "solution": "√(1.30×0.90)−1 = 8.17%.",
      "reflection": "Who grew wealth faster?",
      "reasoning": "B: 21% cumulative versus A's 17%; both have 10% arithmetic mean."
    },
    "module": "Rates and Returns",
    "unit": "02 · Measuring investment returns",
    "related": [
      "qm-005",
      "qm-016"
    ]
  },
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
    },
    "practice": {
      "role": "Systematic investing",
      "scenario": "You spend ₹3,000 each at prices ₹50 and ₹75. Fractional shares allowed.",
      "question": "What is your average cost per share (₹)?",
      "answer": 60,
      "solution": "6000/(60+40) = ₹60.",
      "reflection": "What if equal share quantities were purchased?",
      "reasoning": "Then the arithmetic average price would be ₹62.50."
    },
    "module": "Rates and Returns",
    "unit": "02 · Measuring investment returns"
  },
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
    },
    "practice": {
      "role": "Portfolio valuation",
      "scenario": "A portfolio invests $12,000 in a stock at 12× P/E and $8,000 at 20× P/E. Both have positive earnings.",
      "question": "What is aggregate P/E (×)?",
      "answer": 14.285714,
      "solution": "20,000/(12,000/12 + 8,000/20) = 14.29×.",
      "reflection": "Why not average the multiples by market weight?",
      "reasoning": "Aggregate earnings are summed; the inverse of weighted earnings yields gives aggregate P/E."
    },
    "module": "Rates and Returns",
    "unit": "02 · Measuring investment returns",
    "related": [
      "qm-009"
    ]
  },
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
    },
    "practice": {
      "role": "Execution research",
      "scenario": "Observed spreads in basis points: 1, 2, 2, 3, 4, 60. Remove one from each tail.",
      "question": "What is trimmed mean (bp)?",
      "answer": 2.75,
      "solution": "(2+2+3+4)/4 = 2.75 bp.",
      "reflection": "Should the 60 bp trade disappear from cost risk analysis?",
      "reasoning": "No. Investigate illiquidity or data error and keep genuine observations for stress analysis."
    },
    "module": "Rates and Returns",
    "unit": "02 · Measuring investment returns"
  },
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
    },
    "practice": {
      "role": "Factor research",
      "scenario": "A sample of positive P/E ratios is 5, 8, 12, 18, 90. Cap one value at each tail.",
      "question": "What is the winsorized mean (×)?",
      "answer": 12.8,
      "solution": "(8+8+12+18+18)/5 = 12.8.",
      "reflection": "When should you estimate the caps in a predictive model?",
      "reasoning": "Fit the rule on training data only and apply it prospectively to avoid look-ahead bias."
    },
    "module": "Rates and Returns",
    "unit": "02 · Measuring investment returns",
    "related": [
      "qm-011"
    ]
  },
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
    },
    "practice": {
      "role": "Investor report",
      "scenario": "Invest ₹10,000 today and ₹10,000 after a year. The final liquidation after two years is ₹23,100.",
      "question": "What is annual IRR (%)?",
      "answer": 10,
      "solution": "10,000×1.1²+10,000×1.1 = 23,100.",
      "reflection": "Which records should be collected?",
      "reasoning": "All dated external flows and ending portfolio value; use XIRR for irregular dates."
    },
    "module": "Rates and Returns",
    "unit": "03 · Portfolio performance",
    "related": [
      "qm-014",
      "qm-015"
    ]
  },
  {
    "id": "qm-014",
    "subject": "Quantitative Methods",
    "title": "Applied case: multi-year cash-flow audit",
    "description": "Build a four-year investor cash-flow timeline and solve IRR using net present value.",
    "minutes": 8,
    "objective": "Assign cash flows to correct period boundaries, calculate annual IRR with contributions and withdrawals, and distinguish cash profit from a money-weighted rate.",
    "concepts": [
      {
        "title": "Check by growing cash flows",
        "hook": "Each amount compounds for a different duration",
        "body": "Multiplying the equation by (1+r)⁴ lets us check the final value by compounding each contribution and subtracting the accumulated value of the earlier withdrawal.",
        "example": "At 10%: 100(1.10)⁴ + 200(1.10)³ + 100(1.10)² − 200(1.10) = $313.61."
      },
      {
        "title": "Cash profit is not annual IRR",
        "hook": "Timing changes the rate",
        "body": "Total cash receipts minus contributions gives the net dollar gain. Dividing that gain by contributions ignores timing and is not an annualized money-weighted rate.",
        "example": "The investor receives $513.61 and contributes $400. Net cash gain is $113.61; gain relative to contributions is 28.4025%, while annual IRR is 10%."
      },
      {
        "title": "Calculate with a spreadsheet",
        "hook": "Enter cash flows in chronological order",
        "body": "For equally spaced annual flows, use IRR on the complete signed cash-flow series, including zero entries for periods with no cash flow. Use XIRR for irregular dates. Intermediate fund returns are not needed if investor cash flows and ending value are known.",
        "example": "Enter −100, −200, −100, 200, 313.61 in A1:A5; =IRR(A1:A5) gives 10%."
      }
    ],
    "interactive": "multiCashIRR",
    "formula": "Σ CFₜ/(1+r)ᵗ = 0, t = 0 to T",
    "symbols": [
      [
        "CFₜ",
        "Signed investor cash flow at time t"
      ],
      [
        "r",
        "Money-weighted return per period (IRR)"
      ],
      [
        "t",
        "Elapsed number of periods"
      ],
      [
        "T",
        "Final period"
      ],
      [
        "NPV",
        "Net present value at the trial rate"
      ]
    ],
    "application": "Track dated contributions, withdrawals and final portfolio valuation to measure investor experience. Individual period returns can reconstruct portfolio balances but are not required for IRR given the complete investor cash-flow series.",
    "mistake": "Do not enter beginning-of-year cash flows one period too late, count internal gains as withdrawals, or divide net cash profit by years to estimate IRR. General cash-flow patterns with multiple sign changes can have multiple or no IRRs.",
    "flashcards": [
      [
        "Beginning of year three",
        "t=2"
      ],
      [
        "Sign of a withdrawal",
        "Positive from investor perspective"
      ],
      [
        "IRR condition",
        "NPV of signed cash flows equals zero"
      ],
      [
        "Do we need individual fund returns for IRR?",
        "No, if all external cash flows and final value are known."
      ],
      [
        "Irregular dates",
        "Use date-aware XIRR."
      ]
    ],
    "quiz": {
      "question": "An investor contributes $100 at t=0 and $100 at t=1, withdraws $50 at t=2 and receives $199.10 at t=3. What is annual IRR?",
      "options": [
        "5%",
        "10%",
        "15%",
        "27.85%"
      ],
      "correct": 1,
      "explanation": "At 10%, 100(1.1)^3 + 100(1.1)^2 − 50(1.1) = $199.10."
    },
    "practice": {
      "role": "Cash-flow audit",
      "scenario": "Invest $1,000 now, add $500 in year one, withdraw $300 in year two, and receive $1,606 at year three.",
      "question": "What annual IRR (%) matches these flows?",
      "answer": 10,
      "solution": "1000×1.1³+500×1.1²−300×1.1 = $1,606.",
      "reflection": "How should a reviewer verify the answer?",
      "reasoning": "Discount the signed cash flows to time zero at 10%; their present values should sum to zero."
    },
    "module": "Rates and Returns",
    "unit": "03 · Portfolio performance",
    "related": [
      "qm-013",
      "qm-015"
    ]
  },
  {
    "id": "qm-015",
    "subject": "Quantitative Methods",
    "title": "Time-weighted rate of return (TWRR)",
    "description": "Separate strategy performance from investor cash-flow timing, link subperiod returns and annualize correctly.",
    "minutes": 12,
    "objective": "Calculate cumulative and annualized time-weighted returns, account for dividends and external flows, and compare TWRR with MWRR for portfolio evaluation.",
    "concepts": [
      {
        "title": "Measure the strategy, not the cash flows",
        "hook": "Follow the growth of one invested dollar",
        "body": "Time-weighted return links investment returns across subperiods. External deposits and withdrawals are excluded from gains and losses, allowing comparison of managers whose clients control cash flows.",
        "example": "A $10,000 portfolio earns 15%, receives a $5,000 deposit, then loses 20%. Ending wealth is $13,200, but cumulative TWRR is 1.15 × 0.80 − 1 = −8%."
      },
      {
        "title": "Split the portfolio at external flows",
        "hook": "Value immediately before and after the cash flow",
        "body": "For an exact TWRR, value the portfolio at external cash-flow boundaries. Each subperiod begins after the preceding flow and ends before the next flow. Calculate the total return within each interval, including investment income without double-counting.",
        "example": "Year one starts at $10,000 and ends at $11,500. The deposit raises the starting value for year two to $16,500. The ending value is $13,200, so the subperiod returns are +15% and −20%."
      },
      {
        "title": "Link and annualize",
        "hook": "Multiply growth factors, then take the appropriate root",
        "body": "Cumulative TWRR equals the product of all subperiod growth factors minus one. Annualized TWRR equals the linked growth factor raised to 1/Y minus one, where Y is elapsed years, not the number of arbitrary subperiods.",
        "example": "Two annual returns of +15% and −20% give cumulative TWRR −8% and annualized TWRR √0.92 − 1 ≈ −4.08%. Twelve monthly returns covering a year are linked without taking a twelfth root to obtain the annual return."
      },
      {
        "title": "Share purchases and dividends",
        "hook": "Calculate total return per share within each period",
        "body": "If holdings are constant within each period, use per-share prices and dividends to calculate holding period returns. Additional purchases at a period boundary do not change that period's return. This simplified approach assumes the dividend is included in period-end total return; exact portfolio TWR may need valuation at an earlier external distribution.",
        "example": "Buy shares at $40, receive $2 per share in dividends during year one, and end year one at $42. Add shares at $42 and sell at $50 after year two with no further dividend. Year one return = 10%; year two = 8/42 ≈ 19.05%. Cumulative linked return = 30.95%; annualized ≈ 14.43%."
      },
      {
        "title": "Money-weighted versus time-weighted",
        "hook": "Investor timing versus investment performance",
        "body": "MWRR solves the IRR equation for signed investor cash flows. TWRR links subperiod total returns. MWRR is useful for personal investment experience; TWRR is often preferable for comparing managers when investors control external flows. If the manager controls capital allocation timing, MWRR may also be informative.",
        "example": "Changing a deposit before a losing year alters personal IRR but does not change the linked strategy returns, provided the strategy's subperiod returns themselves are unchanged. With no external flows, annual MWRR and annualized TWRR coincide under ordinary positive-wealth assumptions."
      }
    ],
    "interactive": "timeWeighted",
    "formula": "Cumulative TWRR = Π(1 + Rᵢ) − 1; annualized TWRR = [Π(1 + Rᵢ)]^(1/Y) − 1",
    "symbols": [
      [
        "Rᵢ",
        "Total holding period return of subperiod i, expressed as a decimal"
      ],
      [
        "Π",
        "Product: multiply each subperiod growth factor"
      ],
      [
        "Y",
        "Total elapsed time in years"
      ],
      [
        "TWRR",
        "Time-weighted rate of return"
      ],
      [
        "MWRR",
        "Money-weighted rate of return (IRR)"
      ]
    ],
    "application": "A portfolio manager can publish flow-neutral linked returns and compare them with a benchmark over the same dates, currency and fee basis. Investors can separately use MWRR to assess their own experience. For exact TWRR, capture valuations at external cash flows; daily or approximate methods require appropriate flow-timing assumptions.",
    "mistake": "Do not count deposits as performance, count withdrawals as losses, omit dividends or double-count income, add subperiod returns, or annualize using the number of unequal-length subperiods. Report cumulative and annualized figures distinctly.",
    "flashcards": [
      [
        "What does TWRR measure?",
        "Linked investment performance, removing the direct impact of external cash-flow timing."
      ],
      [
        "How is cumulative TWRR calculated?",
        "Multiply subperiod growth factors, then subtract one."
      ],
      [
        "How do you annualize cumulative TWRR?",
        "Raise its growth factor to 1 divided by elapsed years, then subtract one."
      ],
      [
        "Where should a subperiod end?",
        "Immediately before an external contribution or withdrawal; the next begins after the flow."
      ],
      [
        "TWRR versus MWRR",
        "TWRR evaluates linked strategy performance; MWRR reflects investor cash-flow timing."
      ]
    ],
    "quiz": {
      "question": "A portfolio starts at $5,000, rises to $5,500, receives $2,500 and ends at $7,200. What is cumulative TWRR?",
      "options": [
        "44%",
        "−1%",
        "10%",
        "−10%"
      ],
      "correct": 1,
      "explanation": "(5500/5000)×(7200/8000)−1 = −1%."
    },
    "practice": {
      "role": "Fund reporting",
      "scenario": "Portfolio starts at $100,000, rises to $110,000, then receives $40,000. It ends at $135,000.",
      "question": "What is cumulative TWRR (%)?",
      "answer": -1,
      "solution": "1.10×(135000/150000)−1 = −1%.",
      "reflection": "Why does the account balance rise while performance falls?",
      "reasoning": "The contribution is not investment profit; value at the cash-flow boundary separates it."
    },
    "module": "Rates and Returns",
    "unit": "03 · Portfolio performance",
    "related": [
      "qm-013",
      "qm-014"
    ]
  },
  {
    "subject": "Quantitative Methods",
    "id": "qm-016",
    "title": "Annualized returns and compounding frequency",
    "description": "Compare returns on an equivalent annual basis.",
    "minutes": 10,
    "objective": "Annualize holding-period returns and distinguish nominal and effective rates.",
    "concepts": [
      {
        "title": "Annualized return",
        "hook": "One common time basis",
        "body": "Raise the holding-period growth factor to one divided by the elapsed years, then subtract one. This equivalent compound rate is not a forecast.",
        "example": "A 0.8% monthly gain annualizes to (1.008)^12 − 1 = 10.03%."
      },
      {
        "title": "Choose the exponent",
        "hook": "One year divided by the holding period",
        "body": "Use 12/m for m months, 365/d for d calendar days under a 365-day convention, or 1/Y for Y years. A 252-trading-day convention is common for trading days.",
        "example": "A 25% gain over two years gives √1.25 − 1 ≈ 11.80% annually."
      },
      {
        "title": "Compare investments",
        "hook": "Keep time units consistent",
        "body": "Annualization does not adjust for risk. State day-count assumptions and use comparable measurement periods where possible.",
        "example": "A 3% return over 150 calendar days annualizes to 7.46%; a 5% gain over nine months to 6.72%."
      },
      {
        "title": "Quoted versus effective rates",
        "hook": "Compounding frequency matters",
        "body": "For quoted nominal annual rate Rs and m periods per year, periodic rate is Rs/m and effective annual rate is (1+Rs/m)^m−1.",
        "example": "A quoted 12% compounded monthly gives (1.01)^12 − 1 ≈ 12.68%."
      },
      {
        "title": "Present and future values",
        "hook": "Grow forward, discount backward",
        "body": "FV = PV(1+Rs/m)^(mN); PV = FV(1+Rs/m)^(−mN).",
        "example": "$1,000 for two years at a quoted annual 6% compounded semiannually grows to $1,125.51."
      }
    ],
    "interactive": "annualized",
    "formula": "Rannual = (1 + Rperiod)^(1/Y) − 1; EAR = (1 + Rs/m)^m − 1",
    "symbols": [
      [
        "Rperiod",
        "Holding-period return as a decimal"
      ],
      [
        "Y",
        "Elapsed years"
      ],
      [
        "Rs",
        "Quoted nominal annual rate"
      ],
      [
        "m",
        "Compounding periods per year"
      ],
      [
        "N",
        "Number of years"
      ]
    ],
    "application": "Compare flow-adjusted strategy returns on a consistent fee, currency and risk basis. Short-period annualized returns can be misleading and are not forecasts.",
    "mistake": "Do not simply multiply a periodic rate when a compound annual equivalent is requested. Do not mix day-count conventions or nominal and effective rates.",
    "flashcards": [
      [
        "Annualization formula",
        "(1 + R)^(1/Y) − 1."
      ],
      [
        "Exponent for 15 months",
        "12/15."
      ],
      [
        "Exponent for three years",
        "1/3."
      ],
      [
        "Effective annual rate",
        "(1 + Rs/m)^m − 1."
      ],
      [
        "Is annualization a forecast?",
        "No."
      ]
    ],
    "quiz": {
      "question": "An investment gains 21% over two years. What is its annualized compound return?",
      "options": [
        "10%",
        "10.5%",
        "21%",
        "46.41%"
      ],
      "correct": 0,
      "explanation": "√1.21 − 1 = 10%."
    },
    "practice": {
      "role": "Treasury comparison",
      "scenario": "A cash product returns 4% in six months; another returns 9% over a year. Assume no fees.",
      "question": "What is the first product's annual equivalent (%)?",
      "answer": 8.16,
      "solution": "1.04²−1 = 8.16%.",
      "reflection": "Can you conclude which is safer?",
      "reasoning": "No. Annualization standardizes time only; compare credit, liquidity and reinvestment risk."
    },
    "module": "Rates and Returns",
    "unit": "04 · Annualization and log returns",
    "related": [
      "qm-008",
      "qm-017"
    ]
  },
  {
    "subject": "Quantitative Methods",
    "id": "qm-017",
    "title": "Continuously compounded returns (log returns)",
    "description": "Convert simple returns into log returns and add them across time.",
    "minutes": 11,
    "objective": "Calculate log returns, interpret ln and e, and recover equivalent wealth.",
    "concepts": [
      {
        "title": "Two representations of growth",
        "hook": "Same wealth, different notation",
        "body": "Log return r = ln(1+R). With positive prices and no distributions, r = ln(Pend/Pstart). Use linked total-return factors for income-paying investments.",
        "example": "A 2% simple return equals ln(1.02) ≈ 1.9803% log return."
      },
      {
        "title": "Natural logarithm and exponential",
        "hook": "Inverse operations",
        "body": "ln(x) asks what power of e gives x, where e ≈ 2.71828. The inverse is exp(r) = e^r. Simple return = exp(r) − 1.",
        "example": "ln(1.20) ≈ 0.182322; exp(0.182322) ≈ 1.20."
      },
      {
        "title": "Recover wealth",
        "hook": "Initial wealth times exponential of cumulative log return",
        "body": "Ending wealth = beginning wealth × exp(r). For an annual continuous rate q over Y years, use exp(qY).",
        "example": "$100 at a cumulative log return of ln(1.20) becomes $120."
      },
      {
        "title": "Additivity across time",
        "hook": "Simple growth factors multiply, log returns add",
        "body": "ln(ab)=ln(a)+ln(b). Sum consecutive log returns to find cumulative log return, then exponentiate and subtract one to get cumulative simple return.",
        "example": "A 20% gain and 20% loss give ln(1.2)+ln(0.8)=ln(0.96)≈−0.040822; cumulative simple return is −4%."
      },
      {
        "title": "Continuous compounding and annualization",
        "hook": "Scale log rates by elapsed time",
        "body": "An annualized log rate is cumulative log return divided by elapsed years. A constant nominal continuous annual rate q has effective annual return exp(q)−1; discrete compounding (1+q/m)^m approaches exp(q) as m increases.",
        "example": "A continuous annual rate of 10% gives an effective annual return of exp(0.10)−1≈10.52%."
      }
    ],
    "interactive": "logReturn",
    "formula": "r = ln(1+R); R = exp(r) − 1; rtotal = Σrᵢ; FV = PV × exp(qY)",
    "symbols": [
      [
        "r",
        "Log return over a period"
      ],
      [
        "R",
        "Simple return in decimal form"
      ],
      [
        "ln",
        "Natural logarithm"
      ],
      [
        "e",
        "Euler's number, approximately 2.71828"
      ],
      [
        "q",
        "Continuous annual rate"
      ],
      [
        "Y",
        "Elapsed years"
      ]
    ],
    "application": "Log returns simplify time-series aggregation and many quantitative models. Calculate using adjusted prices or flow-neutral total-return factors; do not assume log returns can be averaged across assets to obtain portfolio return.",
    "mistake": "Do not add simple returns across time, use log base 10, confuse a cumulative log return with an annual rate, or apply ln to zero or negative growth factors. A −100% simple return has no finite log return.",
    "flashcards": [
      [
        "Simple to log return",
        "ln(1+R)."
      ],
      [
        "Log to simple return",
        "exp(r)−1."
      ],
      [
        "Why use log returns?",
        "They add across consecutive time periods."
      ],
      [
        "Ending wealth",
        "Beginning wealth × exp(cumulative log return)."
      ],
      [
        "What if simple return is −100%?",
        "No finite log return."
      ]
    ],
    "quiz": {
      "question": "A price rises from 100 to 120, then falls to 108. What is cumulative log return?",
      "options": [
        "8%",
        "7.70%",
        "10%",
        "0%"
      ],
      "correct": 1,
      "explanation": "ln(108/100) = 0.076961, or 7.70%."
    },
    "practice": {
      "role": "Quant data pipeline",
      "scenario": "A price series moves from 100 to 110 to 99, without income or splits.",
      "question": "What is cumulative log return (%)?",
      "answer": -1.0050336,
      "solution": "100×ln(99/100) ≈ −1.0050%.",
      "reflection": "What would you do before applying this to real equities?",
      "reasoning": "Check splits, dividends, missing dates and adjusted prices; verify the log sum against the total growth factor."
    },
    "module": "Rates and Returns",
    "unit": "04 · Annualization and log returns",
    "related": [
      "qm-005",
      "qm-016"
    ]
  },
  {
    "subject": "Quantitative Methods",
    "id": "qm-018",
    "title": "Real return and purchasing power",
    "description": "Adjust nominal returns for inflation and taxes.",
    "minutes": 8,
    "objective": "Calculate exact and approximate real returns and distinguish nominal wealth from purchasing power.",
    "concepts": [
      {
        "title": "Purchasing power",
        "hook": "Money growth is not necessarily real wealth growth",
        "body": "Nominal return measures money growth; real return measures growth in purchasing power over the same period.",
        "example": "A $10,000 investment gaining 10% with 6% inflation has ending purchasing power of $11,000/1.06 = $10,377.36."
      },
      {
        "title": "Exact real return",
        "hook": "Divide growth factors",
        "body": "Real return = (1 + nominal return)/(1 + inflation) − 1. Nominal return minus inflation is only an approximation.",
        "example": "A nominal gain of 12% with 5% inflation gives 1.12/1.05 − 1 = 6.67%, not 7%."
      },
      {
        "title": "Negative real return",
        "hook": "Inflation exceeds nominal growth",
        "body": "Positive nominal returns can coexist with negative real returns.",
        "example": "A 2% return with 4% inflation gives 1.02/1.04 − 1 ≈ −1.92%."
      },
      {
        "title": "After-tax real return",
        "hook": "Deduct taxes before adjusting for inflation",
        "body": "Calculate after-tax nominal return, then divide its growth factor by the inflation factor. Tax is not simply another inflation rate.",
        "example": "A 10% nominal return taxed at 20% on gains leaves 8%; with 4% inflation, real return is 1.08/1.04 − 1 ≈ 3.85%."
      },
      {
        "title": "International comparison",
        "hook": "Match currency and inflation basis",
        "body": "Local real returns use local inflation. Home-currency returns must incorporate currency movements and the relevant inflation measure.",
        "example": "A foreign asset can gain purchasing power locally while performing differently for a home-currency investor."
      }
    ],
    "interactive": "realReturn",
    "formula": "Real return = (1 + nominal return)/(1 + inflation) − 1",
    "symbols": [
      [
        "Rnominal",
        "Nominal total return"
      ],
      [
        "π",
        "Inflation over the same period"
      ],
      [
        "Rreal",
        "Purchasing-power return"
      ]
    ],
    "application": "Compare historical investment growth after inflation. For foreign investments match currency, inflation, time horizon and fee basis.",
    "mistake": "Do not subtract inflation twice or confuse real risk-free return with the nominal total return in the numerator. Subtraction is approximate.",
    "flashcards": [
      [
        "Real return",
        "Purchasing-power growth."
      ],
      [
        "Exact formula",
        "(1 + nominal)/(1 + inflation) − 1."
      ],
      [
        "Approximation",
        "Nominal minus inflation."
      ],
      [
        "When is real return negative?",
        "When nominal return is below inflation."
      ],
      [
        "After-tax real return",
        "Inflation-adjusted after-tax nominal return."
      ]
    ],
    "quiz": {
      "question": "Nominal return is 3% and inflation is 5%. What is exact real return?",
      "options": [
        "−2%",
        "−1.90%",
        "2%",
        "8%"
      ],
      "correct": 1,
      "explanation": "1.03/1.05 − 1 = −1.9048%."
    },
    "practice": {
      "role": "Purchasing-power planning",
      "scenario": "An investment earns 8% nominal while inflation is 5% in the same year.",
      "question": "What is exact real return (%)?",
      "answer": 2.8571429,
      "solution": "1.08/1.05−1 ≈ 2.86%.",
      "reflection": "What changes for a foreign asset?",
      "reasoning": "Convert using exchange-rate movements and adjust for the relevant home-currency inflation."
    },
    "module": "Rates and Returns",
    "unit": "05 · Adjusted returns",
    "related": [
      "qm-003",
      "qm-019"
    ]
  },
  {
    "subject": "Quantitative Methods",
    "id": "qm-019",
    "title": "Gross, net and after-tax returns",
    "description": "Understand fees, taxation and the return ultimately retained.",
    "minutes": 8,
    "objective": "Calculate gross-to-net and pre-tax-to-after-tax returns using the specified fee and tax bases.",
    "concepts": [
      {
        "title": "Gross versus net",
        "hook": "Identify what has been deducted",
        "body": "Gross return is measured before specified fees; net return is after those fees. Check reporting methodology, as trading costs may already be deducted.",
        "example": "A $40,000 profit subject to a 10% performance fee leaves $36,000."
      },
      {
        "title": "Management fees",
        "hook": "Fees on assets differ from fees on profit",
        "body": "A fee on opening capital reduces the return by that fee rate in a simple one-period model. A performance fee instead applies to eligible profits under the contract.",
        "example": "On $100,000, a 12% gross gain and a 2% opening-capital fee leave $10,000 profit, or 10%."
      },
      {
        "title": "Pre-tax and after-tax",
        "hook": "Tax the applicable income",
        "body": "If the entire positive return is taxable at a flat rate t, after-tax return = pre-tax return × (1−t). In practice, dividends, interest and gains may be taxed differently.",
        "example": "A 16% taxable return at 25% tax gives 12% after tax."
      },
      {
        "title": "Combine fees, tax and inflation",
        "hook": "Follow the calculation order",
        "body": "Under the illustrative model, deduct fees, deduct tax on positive net gain, then adjust the ending growth factor for inflation.",
        "example": "A 12% gross return less a 2% capital fee leaves 10%; tax of 20% leaves 8%; 4% inflation yields about 3.85% real return."
      }
    ],
    "interactive": "feeReturn",
    "formula": "Rnet = Rgross − fees/opening capital; Rafter-tax = Rpre-tax × (1−t) under flat-tax assumptions",
    "symbols": [
      [
        "Rgross",
        "Return before specified fees"
      ],
      [
        "Rnet",
        "Return after specified fees"
      ],
      [
        "t",
        "Applicable flat tax rate in the simplified model"
      ]
    ],
    "application": "Compare fund returns using consistent fees, taxation, currency and inflation assumptions. Read the fee agreement before calculating.",
    "mistake": "Do not apply an asset-based fee to profits or treat a performance fee as a percentage of assets. Actual tax rules and fee timing differ.",
    "flashcards": [
      [
        "Gross return",
        "Before specified fees."
      ],
      [
        "Net return",
        "After specified fees."
      ],
      [
        "Performance fee base",
        "Eligible profits according to the fee agreement."
      ],
      [
        "Flat-tax formula",
        "Rpre-tax × (1−t), when all gains are taxable at t."
      ],
      [
        "After-tax real return",
        "Adjust after-tax nominal growth for inflation."
      ]
    ],
    "quiz": {
      "question": "A $50,000 portfolio earns 8% before a 10% fee on gross profits only. What is net return?",
      "options": [
        "−2%",
        "7.2%",
        "8%",
        "7%"
      ],
      "correct": 1,
      "explanation": "$4,000 profit less $400 fee = $3,600 / $50,000 = 7.2%."
    },
    "practice": {
      "role": "Fund expense analysis",
      "scenario": "A $100,000 fund earns 12% gross. Fee is 2% of opening capital and 10% of gross positive profit. Tax is 25% of net positive gain.",
      "question": "What is net after-tax nominal return (%)?",
      "answer": 6.6,
      "solution": "(12−2−1.2)×0.75 = 6.6%.",
      "reflection": "What must be checked in actual statements?",
      "reasoning": "Fee basis, high-water mark, tax realization timing, commissions and whether reported return already deducts them."
    },
    "module": "Rates and Returns",
    "unit": "05 · Adjusted returns",
    "related": [
      "qm-018"
    ]
  },
  {
    "subject": "Quantitative Methods",
    "id": "qm-020",
    "title": "Leveraged return",
    "description": "Measure the return on equity when investments are financed by borrowing.",
    "minutes": 10,
    "objective": "Calculate leveraged equity returns and distinguish debt-to-assets, debt-to-equity and assets-to-equity ratios.",
    "concepts": [
      {
        "title": "Leverage",
        "hook": "Invest more than your own capital",
        "body": "Borrowing increases asset exposure relative to initial equity. Financing costs reduce the profit available to equity investors; leverage magnifies both gains and losses.",
        "example": "$8,000 equity plus $4,000 debt finances $12,000 of assets."
      },
      {
        "title": "Return on equity",
        "hook": "Asset profit less interest, divided by equity",
        "body": "RL = [RP(E+B)−B rD]/E = RP + (B/E)(RP−rD). Rates refer to the same period.",
        "example": "With $8,000 equity, $4,000 debt, 10% asset return and 4% borrowing cost, equity profit = $1,200−$160 = $1,040, or 13%."
      },
      {
        "title": "Debt percentage versus leverage",
        "hook": "Check the denominator",
        "body": "Debt/assets = B/(E+B), debt/equity = B/E, and asset leverage = (E+B)/E.",
        "example": "Debt finances 40% of assets. Equity finances 60%; debt/equity = 40/60 = 0.6667; assets/equity = 1.6667×."
      },
      {
        "title": "When does leverage help?",
        "hook": "Compare asset return to borrowing cost",
        "body": "For positive debt, leverage increases equity return relative to unleveraged asset return only when asset return exceeds borrowing cost. The break-even equity return of zero is a separate threshold.",
        "example": "If asset return equals borrowing cost at 5%, equity return also equals 5%, regardless of debt ratio in this model."
      },
      {
        "title": "Downside and liquidation",
        "hook": "Losses can exceed equity",
        "body": "A static loan-funded model can produce losses greater than initial equity. Real trading may face margin calls, forced liquidation, changing financing costs, nonlinear derivatives exposures and other risks.",
        "example": "At 5× asset/equity leverage and 0% borrowing cost, a 20% asset loss exhausts opening equity."
      }
    ],
    "interactive": "leveragedReturn",
    "formula": "RL = RP + (B/E)(RP − rD) = [RP(E+B) − B rD]/E",
    "symbols": [
      [
        "RL",
        "Return on initial equity"
      ],
      [
        "RP",
        "Return on total invested assets before borrowing costs"
      ],
      [
        "B",
        "Initial debt"
      ],
      [
        "E",
        "Initial equity"
      ],
      [
        "rD",
        "Borrowing cost per period"
      ]
    ],
    "application": "Analyze borrowing costs, equity exposure and stress scenarios before evaluating leveraged results. Derivative financing and margin arrangements may require different models.",
    "mistake": "Do not substitute debt/assets for debt/equity. Do not ignore interest or treat leverage as guaranteed extra profit.",
    "flashcards": [
      [
        "Leveraged return",
        "Asset profit less financing costs, divided by initial equity."
      ],
      [
        "Debt/equity",
        "Debt divided by equity."
      ],
      [
        "Assets/equity",
        "1 + debt/equity."
      ],
      [
        "When does leverage improve return?",
        "When asset return exceeds borrowing cost, in the static model."
      ],
      [
        "Can equity losses exceed 100%?",
        "Yes, in the loan model; margin rules may liquidate positions earlier."
      ]
    ],
    "quiz": {
      "question": "A portfolio has $60,000 equity and $30,000 debt. Assets return 8% and debt costs 4%. What is leveraged equity return?",
      "options": [
        "8%",
        "10%",
        "12%",
        "6%"
      ],
      "correct": 1,
      "explanation": "8% + (30,000/60,000)(8%−4%) = 10%."
    },
    "practice": {
      "role": "Risk desk",
      "scenario": "An account holds $100,000 assets financed by $60,000 equity and $40,000 debt. Assets fall 10%; debt costs 5%.",
      "question": "What is equity return (%)?",
      "answer": -20,
      "solution": "(−10,000−2,000)/60,000 = −20%.",
      "reflection": "What additional stress checks matter?",
      "reasoning": "Margin requirements, liquidation thresholds, funding changes, gaps and liquidity; do not assume static borrowing survives a drawdown."
    },
    "module": "Rates and Returns",
    "unit": "05 · Adjusted returns"
  },
  {
    "subject": "Quantitative Methods",
    "id": "qm-021",
    "title": "Rates and Returns — module review",
    "description": "Review all five learning outcomes, choose the right return measure, and test your knowledge.",
    "minutes": 15,
    "objective": "Consolidate interest rates, return measurement over time, money- and time-weighted returns, annualization and log returns, and fee-, inflation- and leverage-adjusted measures.",
    "concepts": [
      {
        "title": "LOS 1 — Interpret interest rates",
        "hook": "Required return, discount rate, opportunity cost",
        "body": "An interest rate can represent an investment hurdle, a present-value discount rate, or the return forgone on an alternative. The additive decomposition approximates a real risk-free rate plus inflation, default, liquidity and maturity premiums.",
        "example": "A nominal risk-free growth factor can be modeled as (1+real risk-free rate)(1+expected inflation)."
      },
      {
        "title": "LOS 2 — Measure return over time",
        "hook": "Choose the mean for the question",
        "body": "HPR measures total gain including income. Arithmetic means describe average observations; geometric means describe compounded growth; harmonic means handle suitable positive ratios. Trimmed means delete tails; winsorized means cap tails.",
        "example": "A gain of 25% followed by a loss of 20% gives zero cumulative return despite a 2.5% arithmetic average."
      },
      {
        "title": "LOS 3 — Evaluate portfolio returns",
        "hook": "Investor experience versus manager performance",
        "body": "MWRR is investor cash-flow IRR; TWRR links subperiod returns across external flow boundaries. Annualize both consistently for comparison.",
        "example": "A deposit changes the money-weighted return but not the direct time-weighted measurement when the underlying subperiod returns stay fixed."
      },
      {
        "title": "LOS 4 — Annualization and log returns",
        "hook": "Use exponents and logarithms",
        "body": "Annualize a holding-period return with exponent 1/Y. Convert simple returns to ln(1+R); consecutive log returns add and exp(sum)−1 recovers cumulative simple return.",
        "example": "21% over two years annualizes to 10%; consecutive log returns of 0.03 and −0.01 sum to 0.02."
      },
      {
        "title": "LOS 5 — Major return measures",
        "hook": "Account for fees, taxes, inflation and borrowing",
        "body": "Net returns deduct specified fees. After-tax returns deduct applicable tax. Real returns divide nominal growth by inflation growth. Leveraged equity returns deduct debt financing costs before dividing by equity.",
        "example": "10% nominal with 5% inflation gives 4.76% real; 8% asset return with debt/equity 0.5 and 4% borrowing cost gives 10% equity return."
      }
    ],
    "interactive": "ratesReview",
    "formula": "HPR = (P1−P0+income)/P0; TWRR = Π(1+Rᵢ)−1; IRR: Σ CFₜ/(1+r)ᵗ=0; annual = (1+R)^(1/Y)−1; log = ln(1+R)",
    "symbols": [
      [
        "HPR",
        "Holding-period return"
      ],
      [
        "IRR",
        "Internal rate of return"
      ],
      [
        "TWRR",
        "Time-weighted return"
      ],
      [
        "Y",
        "Elapsed years"
      ],
      [
        "CFₜ",
        "Investor cash flow at time t"
      ]
    ],
    "application": "Choose the return measure based on the question, not whichever metric looks most favorable. Keep assumptions, timing, currency and fees consistent.",
    "mistake": "Do not confuse cumulative and annualized returns, ignore external flows, combine inconsistent fee or inflation bases, or treat leverage as risk-free.",
    "flashcards": [
      [
        "LOS 1",
        "Interpret rates and risk premiums."
      ],
      [
        "LOS 2",
        "Select and calculate the appropriate mean or holding-period return."
      ],
      [
        "LOS 3",
        "MWRR for investor experience; TWRR for flow-neutral strategy performance."
      ],
      [
        "LOS 4",
        "Annualize using elapsed time; add log returns across time."
      ],
      [
        "LOS 5",
        "Account for fees, tax, inflation and leverage."
      ]
    ],
    "quiz": {
      "question": "A 9% nominal return is reduced to 7% by fees. Inflation is 4%. What is the net real return?",
      "options": [
        "5%",
        "3%",
        "2.88%",
        "11%"
      ],
      "correct": 2,
      "explanation": "1.07/1.04−1 = 2.8846%."
    },
    "practice": {
      "role": "Investment committee capstone",
      "scenario": "A $100,000 portfolio rises 10%, receives $50,000, then loses 5%. The two subperiods are each one year.",
      "question": "What is annualized TWRR (%)?",
      "answer": 2.2252415013043647,
      "solution": "√(1.10×0.95)−1 ≈ 2.225%.",
      "reflection": "Prepare a two-metric report.",
      "reasoning": "Show cumulative TWRR 4.5%, annualized 2.23%, dated-flow IRR, net profit, and a fee/risk disclosure; reconcile each to cash records."
    },
    "module": "Rates and Returns",
    "unit": "06 · Module assessment",
    "related": [
      "qm-001",
      "qm-004",
      "qm-013",
      "qm-015",
      "qm-016",
      "qm-020"
    ]
  },
  {
    "id": "mit-18642-w1-01",
    "collection": "MIT",
    "courseId": "mit-18642",
    "course": "18.642 — Topics in Mathematics with Applications in Finance",
    "subject": "MIT 18.642 · Week 1",
    "title": "Introduction to mathematical finance",
    "description": "Connect mathematical modeling with practical finance and risk.",
    "minutes": 10,
    "objective": "Connect mathematical modeling with practical finance and risk.",
    "interactive": "mitIntro",
    "sources": [
      [
        "Part I transcript",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/1VC7-xQiN1AbxqnNnrWE8F4dSO44Baiyd_transcript.pdf"
      ],
      [
        "Part II transcript",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/1dSSgPfNjnJiYpzrZbWv3cAB43Ro6KLLl_transcript.pdf"
      ],
      [
        "Lecture 1 slides",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/mit18_642_f24_lec01_1.pdf"
      ]
    ],
    "sourceScope": "Lecture 1 Parts I–II; slides 1–5. Position-sizing exercise and workflow are supplemental.",
    "concepts": [
      {
        "title": "What is a quant?",
        "hook": "Turn a question into a model",
        "body": "Mathematics and data support financial decisions.",
        "example": "A trader models the loss from a 10% asset decline instead of relying on intuition."
      },
      {
        "title": "Three modeling tasks",
        "hook": "Price, risk, strategy",
        "body": "The lecture connects valuation, risk analysis and systematic decision-making.",
        "example": "A model can estimate an option value, quantify a portfolio shock, or define a repeatable trading signal."
      },
      {
        "title": "A model is not reality",
        "hook": "Test assumptions",
        "body": "Supplement: write assumptions, calculate a prediction, test on unseen data and document failures.",
        "example": "A $10,000 account with 30% in an asset that falls 10% loses $300 if cash is unchanged."
      }
    ],
    "formula": "Portfolio return = allocation × asset return (cash return assumed zero)",
    "symbols": [
      [
        "allocation",
        "Fraction invested in risky asset"
      ],
      [
        "asset return",
        "Price return as a decimal"
      ]
    ],
    "application": "Build a reproducible study journal with a model, test and limitations.",
    "mistake": "Do not treat a fitted model as a guarantee of future returns.",
    "flashcards": [
      [
        "What is a quant?",
        "Turn a question into a model: Mathematics and data support financial decisions."
      ],
      [
        "Three modeling tasks",
        "Price, risk, strategy: The lecture connects valuation, risk analysis and systematic decision-making."
      ],
      [
        "A model is not reality",
        "Test assumptions: Supplement: write assumptions, calculate a prediction, test on unseen data and document failures."
      ]
    ],
    "quiz": {
      "question": "A portfolio invests 40% in a stock that falls 15%, with the remainder in unchanged cash. What is the portfolio return?",
      "options": [
        "−15%",
        "−6%",
        "−9%",
        "0%"
      ],
      "correct": 1,
      "explanation": "0.4 × −15% = −6%."
    },
    "practice": {
      "role": "Risk model review",
      "scenario": "A $50,000 portfolio has 40% exposure to an asset falling 12%; cash is unchanged.",
      "question": "What is portfolio loss (%)?",
      "answer": -4.8,
      "solution": "0.40×−12% = −4.8%.",
      "reflection": "What assumption might fail?",
      "reasoning": "Exposure changes, correlation with other positions, liquidity, leverage and nonlinear payoffs."
    }
  },
  {
    "id": "mit-18642-w1-02",
    "collection": "MIT",
    "courseId": "mit-18642",
    "course": "18.642 — Topics in Mathematics with Applications in Finance",
    "subject": "MIT 18.642 · Week 1",
    "title": "Financial markets, instruments and participants",
    "description": "Distinguish trading venues, securities and participant objectives.",
    "minutes": 10,
    "objective": "Distinguish trading venues, securities and participant objectives.",
    "interactive": "mitMarkets",
    "sources": [
      [
        "Part II transcript",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/1dSSgPfNjnJiYpzrZbWv3cAB43Ro6KLLl_transcript.pdf"
      ],
      [
        "Lecture 1 slides",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/mit18_642_f24_lec01_1.pdf"
      ]
    ],
    "sourceScope": "Lecture 1 Part II; slides 6–10. Quote example is original.",
    "concepts": [
      {
        "title": "Venues",
        "hook": "Where trades meet",
        "body": "Exchange trading, OTC contracts and electronic networks are different ways of matching transactions.",
        "example": "A listed share trades on an exchange; a bespoke currency forward may be negotiated OTC."
      },
      {
        "title": "Instruments",
        "hook": "Ownership, lending and contracts",
        "body": "Equity gives ownership; bonds represent debt; derivatives depend on underlying variables. Primary issuance differs from subsequent investor-to-investor trading.",
        "example": "Buying a new bond finances its issuer; buying an existing bond transfers the claim."
      },
      {
        "title": "Participants",
        "hook": "Different objectives",
        "body": "Banks, funds, households, central banks and firms participate for different reasons. Hedgers reduce exposures, market makers quote prices, and proprietary traders seek returns.",
        "example": "An exporter hedges currency exposure; a dealer quotes $99 bid and $101 ask."
      },
      {
        "title": "Market-making risk",
        "hook": "Spread is not guaranteed profit",
        "body": "Supplement: execution costs and inventory losses can exceed the quoted spread.",
        "example": "If both sides execute for 100 shares at $99 and $101, gross spread revenue is $200."
      }
    ],
    "formula": "Spread = ask − bid",
    "symbols": [
      [
        "bid",
        "Price at which dealer buys"
      ],
      [
        "ask",
        "Price at which dealer sells"
      ]
    ],
    "application": "Map a trade to the instrument, venue, counterparty and risk before designing a model.",
    "mistake": "Do not equate a bond with a riskless investment or a market maker with risk-free profit.",
    "flashcards": [
      [
        "Venues",
        "Where trades meet: Exchange trading, OTC contracts and electronic networks are different ways of matching transactions."
      ],
      [
        "Instruments",
        "Ownership, lending and contracts: Equity gives ownership; bonds represent debt; derivatives depend on underlying variables. Primary issuance differs from subsequent investor-to-investor trading."
      ],
      [
        "Participants",
        "Different objectives: Banks, funds, households, central banks and firms participate for different reasons. Hedgers reduce exposures, market makers quote prices, and proprietary traders seek returns."
      ],
      [
        "Market-making risk",
        "Spread is not guaranteed profit: Supplement: execution costs and inventory losses can exceed the quoted spread."
      ]
    ],
    "quiz": {
      "question": "Which participant primarily reduces an existing exposure?",
      "options": [
        "Hedger",
        "Market maker",
        "Speculator",
        "Exchange"
      ],
      "correct": 0,
      "explanation": "A hedger offsets an existing exposure."
    },
    "practice": {
      "role": "Execution desk",
      "scenario": "A dealer buys 300 shares at $49.90 and sells them at $50.10. Ignore other costs.",
      "question": "What is gross spread revenue ($)?",
      "answer": 0.25,
      "solution": "300×0.20 = $60.",
      "reflection": "Why is market making risky?",
      "reasoning": "The inventory may not be sold at the quoted ask; adverse selection and costs can erase revenue."
    }
  },
  {
    "id": "mit-18642-w1-03",
    "collection": "MIT",
    "courseId": "mit-18642",
    "course": "18.642 — Topics in Mathematics with Applications in Finance",
    "subject": "MIT 18.642 · Week 1",
    "title": "Investment strategies and the investment game",
    "description": "Compare strategy design choices and compute a gain-loss score.",
    "minutes": 10,
    "objective": "Compare strategy design choices and compute a gain-loss score.",
    "interactive": "mitStrategy",
    "sources": [
      [
        "Part II transcript",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/1dSSgPfNjnJiYpzrZbWv3cAB43Ro6KLLl_transcript.pdf"
      ],
      [
        "Lecture 1 slides",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/mit18_642_f24_lec01_1.pdf"
      ],
      [
        "Official investment game",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/pages/investment-game/"
      ]
    ],
    "sourceScope": "Lecture 1 Part II; slides 11–17 and official game. Four-day example is original; no real-money trading required.",
    "concepts": [
      {
        "title": "Strategy dimensions",
        "hook": "Choose the rules of the game",
        "body": "The lecture contrasts direct and external investing, public and private markets, active and passive management, discretionary and systematic methods, trend and reversal approaches.",
        "example": "A systematic trend rule buys on an upward signal; a reversal rule tests for a rebound after a decline."
      },
      {
        "title": "Evidence and objectives",
        "hook": "Define a testable edge",
        "body": "Market efficiency and behavioral finance motivate different explanations for patterns. A strategy must fit its constraints.",
        "example": "Supplement: specify a holding horizon and test a rule on previously unseen observations."
      },
      {
        "title": "Investment game",
        "hook": "Track daily P&L",
        "body": "The MIT exercise uses hypothetical capital and records daily gains and losses, then computes a normalized gain-loss score.",
        "example": "Original daily P&L: +300, −150, +200, −100. G=500; L=250; net=250; score=1/3."
      }
    ],
    "formula": "Score = (G − L)/(G + L)",
    "symbols": [
      [
        "G",
        "Sum of positive daily P&L"
      ],
      [
        "L",
        "Absolute sum of negative daily P&L"
      ]
    ],
    "application": "Keep a paper-trading spreadsheet with date, price, position, daily dollar and percentage P&L and final score. Use historical data for a self-study run; original course dates were in 2024.",
    "mistake": "A gain-loss score ignores sequence and is undefined when G+L=0. It does not replace drawdown analysis.",
    "flashcards": [
      [
        "Strategy dimensions",
        "Choose the rules of the game: The lecture contrasts direct and external investing, public and private markets, active and passive management, discretionary and systematic methods, trend and reversal approaches."
      ],
      [
        "Evidence and objectives",
        "Define a testable edge: Market efficiency and behavioral finance motivate different explanations for patterns. A strategy must fit its constraints."
      ],
      [
        "Investment game",
        "Track daily P&L: The MIT exercise uses hypothetical capital and records daily gains and losses, then computes a normalized gain-loss score."
      ]
    ],
    "quiz": {
      "question": "Gross gains are $900 and gross losses are $300. What is the score?",
      "options": [
        "0.25",
        "0.50",
        "0.75",
        "2"
      ],
      "correct": 1,
      "explanation": "(900−300)/(900+300)=0.5."
    },
    "practice": {
      "role": "Strategy validation",
      "scenario": "A paper strategy records +$400, −$250, +$100 and −$50.",
      "question": "What is normalized gain-loss score?",
      "answer": 0.25,
      "solution": "(500−300)/(500+300) = 0.25.",
      "reflection": "What extra report should accompany the score?",
      "reasoning": "Maximum drawdown, turnover, fees, trade sequence, benchmark and out-of-sample test."
    }
  },
  {
    "id": "mit-18642-w1-04",
    "collection": "MIT",
    "courseId": "mit-18642",
    "course": "18.642 — Topics in Mathematics with Applications in Finance",
    "subject": "MIT 18.642 · Week 1",
    "title": "Compounding and discounting",
    "description": "Understand growth factors, continuous compounding and present value.",
    "minutes": 10,
    "objective": "Understand growth factors, continuous compounding and present value.",
    "interactive": "mitCompound",
    "sources": [
      [
        "Part III transcript",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/1GIxB75tCxThFu_KysMDemDijwFPdEN14_transcript.pdf"
      ],
      [
        "Lecture 1 slides",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/mit18_642_f24_lec01_1.pdf"
      ]
    ],
    "sourceScope": "Lecture 1 Part III; slide 19. Numerical examples and notation bridge are original.",
    "concepts": [
      {
        "title": "Discrete compounding",
        "hook": "Interest earns interest",
        "body": "With nominal annual rate r and m compounding periods each year, use the per-period rate r/m.",
        "example": "$1,000 at 8% compounded twice annually for one year becomes 1000×1.04²=$1,081.60."
      },
      {
        "title": "Continuous compounding",
        "hook": "The limit as frequency grows",
        "body": "As m increases without bound, the growth factor approaches exp(rt). The constant e is about 2.71828.",
        "example": "At 8% over one year, 1000×exp(0.08)≈$1,083.29."
      },
      {
        "title": "Discounting",
        "hook": "Reverse the growth",
        "body": "Discounting converts a future certain cash payment into its present value; the lecture motivates it using no-arbitrage reasoning.",
        "example": "A certain $1,080 due in one year has present value $1,000 at an effective annual rate of 8%."
      }
    ],
    "formula": "FV = PV(1+r/m)^(mt); continuous FV = PV exp(rt); annual PV = FV/(1+r)^t",
    "symbols": [
      [
        "r",
        "Nominal annual rate (decimal)"
      ],
      [
        "m",
        "Compounding periods per year"
      ],
      [
        "t",
        "Years"
      ],
      [
        "e",
        "Base of natural exponential"
      ]
    ],
    "application": "Compare growth conventions before comparing quoted interest rates.",
    "mistake": "Do not use 8 instead of 0.08, or compare continuous and effective annual rates as if identical.",
    "flashcards": [
      [
        "Discrete compounding",
        "Interest earns interest: With nominal annual rate r and m compounding periods each year, use the per-period rate r/m."
      ],
      [
        "Continuous compounding",
        "The limit as frequency grows: As m increases without bound, the growth factor approaches exp(rt). The constant e is about 2.71828."
      ],
      [
        "Discounting",
        "Reverse the growth: Discounting converts a future certain cash payment into its present value; the lecture motivates it using no-arbitrage reasoning."
      ]
    ],
    "quiz": {
      "question": "What is $1,210 due in two years worth at a 10% effective annual discount rate?",
      "options": [
        "$1,100",
        "$1,000",
        "$1,210",
        "$990"
      ],
      "correct": 1,
      "explanation": "1210/1.10²=1000."
    },
    "practice": {
      "role": "Funding comparison",
      "scenario": "A nominal 6% annual rate compounds monthly for two years. Initial balance $1,000.",
      "question": "What is ending balance ($)?",
      "answer": 1127.1597762053889,
      "solution": "1000×1.005^24 ≈ $1,127.16.",
      "reflection": "Why compare effective rates?",
      "reasoning": "Different compounding conventions produce different final wealth at the same quoted rate."
    }
  },
  {
    "id": "mit-18642-w1-05",
    "collection": "MIT",
    "courseId": "mit-18642",
    "course": "18.642 — Topics in Mathematics with Applications in Finance",
    "subject": "MIT 18.642 · Week 1",
    "title": "Bond pricing and yield",
    "description": "Value fixed cash flows and understand the inverse price-yield relationship.",
    "minutes": 10,
    "objective": "Value fixed cash flows and understand the inverse price-yield relationship.",
    "interactive": "mitBond",
    "sources": [
      [
        "Part III transcript",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/1GIxB75tCxThFu_KysMDemDijwFPdEN14_transcript.pdf"
      ],
      [
        "Lecture 1 slides",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/mit18_642_f24_lec01_1.pdf"
      ]
    ],
    "sourceScope": "Lecture 1 Part III; slides 20–22. Annual fixed-coupon examples are original.",
    "concepts": [
      {
        "title": "Zero-coupon bond",
        "hook": "One future payment",
        "body": "Discount the maturity payment using the yield for its term.",
        "example": "$1,000 due in two years discounted at 5% is worth $907.03."
      },
      {
        "title": "Coupon bond",
        "hook": "Several future payments",
        "body": "Add the present value of each coupon and the principal repayment.",
        "example": "A two-year $1,000 bond with $50 annual coupons at 5% yield has price 50/1.05+1050/1.05²=$1,000."
      },
      {
        "title": "Yield to maturity",
        "hook": "Solve price for the discount rate",
        "body": "Yield is the single rate that matches the discounted promised cash flows to market price; coupon bond yields usually require a numerical solver.",
        "example": "For fixed positive cash flows, increasing the yield from 5% to 6% makes the same two-year bond worth about $981.67."
      }
    ],
    "formula": "P = Σ C/(1+y)^t + N/(1+y)^T",
    "symbols": [
      [
        "P",
        "Bond price"
      ],
      [
        "C",
        "Annual coupon cash payment"
      ],
      [
        "N",
        "Face value"
      ],
      [
        "y",
        "Annual effective yield"
      ],
      [
        "T",
        "Years to maturity"
      ]
    ],
    "application": "Separate coupon rate, market price and yield when comparing fixed-income securities.",
    "mistake": "Yield to maturity is not a guaranteed realized return if default, sale before maturity or different reinvestment rates occur.",
    "flashcards": [
      [
        "Zero-coupon bond",
        "One future payment: Discount the maturity payment using the yield for its term."
      ],
      [
        "Coupon bond",
        "Several future payments: Add the present value of each coupon and the principal repayment."
      ],
      [
        "Yield to maturity",
        "Solve price for the discount rate: Yield is the single rate that matches the discounted promised cash flows to market price; coupon bond yields usually require a numerical solver."
      ]
    ],
    "quiz": {
      "question": "An option-free fixed-coupon bond is at par. Its yield rises above its coupon rate. What happens to the price?",
      "options": [
        "Above par",
        "Below par",
        "Unchanged",
        "Impossible to determine"
      ],
      "correct": 1,
      "explanation": "The higher discount rate reduces the present value of fixed cash flows."
    },
    "practice": {
      "role": "Fixed-income analyst",
      "scenario": "A two-year zero-coupon bond pays $1,000. Effective annual yield is 4%.",
      "question": "What is its price ($)?",
      "answer": 924.5562,
      "solution": "1000/1.04² ≈ $924.56.",
      "reflection": "What if the issuer's credit quality deteriorates?",
      "reasoning": "Required yield may rise, reducing present value; promised cash flow is not guaranteed."
    }
  },
  {
    "id": "mit-18642-w1-06",
    "collection": "MIT",
    "courseId": "mit-18642",
    "course": "18.642 — Topics in Mathematics with Applications in Finance",
    "subject": "MIT 18.642 · Week 1",
    "title": "Yield curves and forward rates",
    "description": "Read maturity-dependent rates and derive an implied future-period rate.",
    "minutes": 10,
    "objective": "Read maturity-dependent rates and derive an implied future-period rate.",
    "interactive": "mitCurve",
    "sources": [
      [
        "Part III transcript",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/1GIxB75tCxThFu_KysMDemDijwFPdEN14_transcript.pdf"
      ],
      [
        "Lecture 1 slides",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/mit18_642_f24_lec01_1.pdf"
      ]
    ],
    "sourceScope": "Lecture 1 Part III; slides 23 and 25. Numerical spot-rate example is supplemental.",
    "concepts": [
      {
        "title": "Term structure",
        "hook": "Rates vary by maturity",
        "body": "A yield curve describes yields across maturities. Inversion is a possible economic signal, not certainty.",
        "example": "An illustrative 1-year rate of 5% and 10-year rate of 3% gives a downward-sloping comparison."
      },
      {
        "title": "Discount factors",
        "hook": "Price today of a future unit",
        "body": "For annual spot yield s(t), D(t)=(1+s(t))^(−t).",
        "example": "With one-year spot 4% and two-year spot 5%, D(1)=1/1.04 and D(2)=1/1.05²."
      },
      {
        "title": "Forward rate",
        "hook": "A rate implied today for a future period",
        "body": "The slide's forward-period growth factor equals the ratio of discount factors. For a one-year forward period this is also the annual effective forward rate.",
        "example": "Starting one year from now: f=1.05²/1.04−1≈6.01%."
      }
    ],
    "formula": "F(t,T) = D(t)/D(T) − 1 (effective return over the interval)",
    "symbols": [
      [
        "D(t)",
        "Discount factor to start date"
      ],
      [
        "D(T)",
        "Discount factor to end date"
      ],
      [
        "F(t,T)",
        "Implied effective forward-period rate"
      ]
    ],
    "application": "Use spot discount factors to price cash flows at their respective maturities. Bootstrapping is introduced in the source and developed later.",
    "mistake": "Do not assume every quoted bond yield is a spot rate, or that a forward rate predicts the realized rate.",
    "flashcards": [
      [
        "Term structure",
        "Rates vary by maturity: A yield curve describes yields across maturities. Inversion is a possible economic signal, not certainty."
      ],
      [
        "Discount factors",
        "Price today of a future unit: For annual spot yield s(t), D(t)=(1+s(t))^(−t)."
      ],
      [
        "Forward rate",
        "A rate implied today for a future period: The slide's forward-period growth factor equals the ratio of discount factors. For a one-year forward period this is also the annual effective forward rate."
      ]
    ],
    "quiz": {
      "question": "The one-year spot rate is 4% and two-year spot rate is also 4%. What is the implied one-year forward rate?",
      "options": [
        "0%",
        "2%",
        "4%",
        "8%"
      ],
      "correct": 2,
      "explanation": "1.04²/1.04−1=4%."
    },
    "practice": {
      "role": "Rates desk",
      "scenario": "One-year spot yield is 3%, two-year spot yield is 4%, both annual effective.",
      "question": "What is implied one-year forward rate (%)?",
      "answer": 5.0097087378640826,
      "solution": "1.04²/1.03−1 ≈ 5.01%.",
      "reflection": "Is the forward rate a guaranteed future spot rate?",
      "reasoning": "No. It is an implied rate consistent with current discount factors under the assumptions."
    }
  },
  {
    "id": "mit-18642-w1-07",
    "collection": "MIT",
    "courseId": "mit-18642",
    "course": "18.642 — Topics in Mathematics with Applications in Finance",
    "subject": "MIT 18.642 · Week 1",
    "title": "Duration and convexity",
    "description": "Quantify first- and second-order bond sensitivity to yield changes.",
    "minutes": 10,
    "objective": "Quantify first- and second-order bond sensitivity to yield changes.",
    "interactive": "mitDuration",
    "sources": [
      [
        "Part III transcript",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/1GIxB75tCxThFu_KysMDemDijwFPdEN14_transcript.pdf"
      ],
      [
        "Lecture 1 slides",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/mit18_642_f24_lec01_1.pdf"
      ]
    ],
    "sourceScope": "Lecture 1 Part III; slide 24. The slide prints a minus sign for convexity; the lab explicitly uses conventional positive normalized second derivative. This is a supplementary clarification.",
    "concepts": [
      {
        "title": "Derivatives",
        "hook": "Measure change in price",
        "body": "Supplement: a first derivative is a slope, and a second derivative describes how the slope changes.",
        "example": "For a zero-coupon bond P=N(1+y)^(-T), dP/dy=−TN(1+y)^(-T−1)."
      },
      {
        "title": "Modified duration",
        "hook": "Relative price sensitivity",
        "body": "D=−(1/P)dP/dy. For a small yield move, approximate ΔP/P≈−DΔy.",
        "example": "A bond with duration 4 loses approximately 2% if yield rises 0.50 percentage points."
      },
      {
        "title": "Convexity",
        "hook": "Correct for curvature",
        "body": "Using conventional positive convexity C=(1/P)d²P/dy², include the second-order term 0.5C(Δy)². The source slide's sign differs; the transcript identifies convexity as second-derivative sensitivity.",
        "example": "For D=4, C=20 and a 1 percentage point yield increase, the approximation is −4%+0.1%=−3.9%."
      }
    ],
    "formula": "ΔP/P ≈ −DΔy + ½C(Δy)^2",
    "symbols": [
      [
        "D",
        "Modified duration"
      ],
      [
        "C",
        "Conventional normalized convexity"
      ],
      [
        "Δy",
        "Yield change in decimal form"
      ],
      [
        "P",
        "Starting price"
      ]
    ],
    "application": "Stress-test a fixed-income position under yield shifts and compare approximate versus exact repricing.",
    "mistake": "Do not use a yield change of 1 for 1 percentage point. Duration is local; approximation error grows for large shifts.",
    "flashcards": [
      [
        "Derivatives",
        "Measure change in price: Supplement: a first derivative is a slope, and a second derivative describes how the slope changes."
      ],
      [
        "Modified duration",
        "Relative price sensitivity: D=−(1/P)dP/dy. For a small yield move, approximate ΔP/P≈−DΔy."
      ],
      [
        "Convexity",
        "Correct for curvature: Using conventional positive convexity C=(1/P)d²P/dy², include the second-order term 0.5C(Δy)². The source slide's sign differs; the transcript identifies convexity as second-derivative sensitivity."
      ]
    ],
    "quiz": {
      "question": "Modified duration is 5. Ignoring convexity, a 0.2 percentage point rise in yield implies approximately what price change?",
      "options": [
        "−10%",
        "−1%",
        "+1%",
        "−0.1%"
      ],
      "correct": 1,
      "explanation": "−5×0.002=−0.01."
    },
    "practice": {
      "role": "Bond stress test",
      "scenario": "A bond has modified duration 6 and convexity 45. Yield increases by 0.5 percentage points.",
      "question": "What is approximate price change (%)?",
      "answer": -2.94375,
      "solution": "−6×.005 + .5×45×.005² = −2.94375%.",
      "reflection": "What should the analyst do after a large rate shock?",
      "reasoning": "Reprice cash flows exactly and compare approximation error."
    }
  },
  {
    "id": "mit-18642-w1-08",
    "collection": "MIT",
    "courseId": "mit-18642",
    "course": "18.642 — Topics in Mathematics with Applications in Finance",
    "subject": "MIT 18.642 · Week 1",
    "title": "Financial time series with R",
    "description": "Understand the data-to-analysis workflow and practice calculating returns.",
    "minutes": 10,
    "objective": "Understand the data-to-analysis workflow and practice calculating returns.",
    "interactive": "mitData",
    "sources": [
      [
        "Part I transcript",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/1VC7-xQiN1AbxqnNnrWE8F4dSO44Baiyd_transcript.pdf"
      ],
      [
        "R/RStudio slides",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/mit18_642_f24_lec01_2.pdf"
      ],
      [
        "Week 1 materials and R files",
        "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/pages/week-1/"
      ]
    ],
    "sourceScope": "Part I and the separate R/RStudio PDF; original base-R exercise. Official ZIP and current package installation were not executed or verified.",
    "concepts": [
      {
        "title": "Data sources",
        "hook": "Collect timestamped observations",
        "body": "MIT introduces financial and macroeconomic data sources, including Yahoo Finance and FRED, accessed with R packages such as tidyquant.",
        "example": "For practice, use hypothetical closing prices 100, 105 and 102."
      },
      {
        "title": "Time series return",
        "hook": "Compare consecutive observations",
        "body": "Supplement: a simple price return is current close divided by previous close, minus one.",
        "example": "105/100−1=5%; 102/105−1≈−2.857%. Linked price return is 2%."
      },
      {
        "title": "Reproducible notebook",
        "hook": "Data, code, output together",
        "body": "The source introduces R Markdown in RStudio as a way to collect and display data reproducibly.",
        "example": "Run the original exercise in the lab, then save the code and chart with your observations."
      },
      {
        "title": "Data quality",
        "hook": "Check assumptions before modeling",
        "body": "Supplement: verify ordering, missing dates and whether prices include corporate-action adjustments. Financial observations can violate model assumptions.",
        "example": "A stock split can create a misleading apparent loss if unadjusted price data are used."
      }
    ],
    "formula": "r(t) = P(t)/P(t−1) − 1",
    "symbols": [
      [
        "P(t)",
        "Price at current date"
      ],
      [
        "P(t−1)",
        "Previous price"
      ],
      [
        "r(t)",
        "Simple price return"
      ]
    ],
    "application": "Recreate the exercise in R, then consult the official notebook and use adjusted data where appropriate. Keep data acquisition and cleaning steps documented.",
    "mistake": "Do not treat a sequence of prices as returns or claim a model is validated from an illustrative three-point sample.",
    "flashcards": [
      [
        "Data sources",
        "Collect timestamped observations: MIT introduces financial and macroeconomic data sources, including Yahoo Finance and FRED, accessed with R packages such as tidyquant."
      ],
      [
        "Time series return",
        "Compare consecutive observations: Supplement: a simple price return is current close divided by previous close, minus one."
      ],
      [
        "Reproducible notebook",
        "Data, code, output together: The source introduces R Markdown in RStudio as a way to collect and display data reproducibly."
      ],
      [
        "Data quality",
        "Check assumptions before modeling: Supplement: verify ordering, missing dates and whether prices include corporate-action adjustments. Financial observations can violate model assumptions."
      ]
    ],
    "quiz": {
      "question": "A price moves from 80 to 88. What is its simple price return?",
      "options": [
        "8%",
        "9.09%",
        "10%",
        "110%"
      ],
      "correct": 2,
      "explanation": "88/80−1=10%."
    },
    "practice": {
      "role": "Data engineer",
      "scenario": "A raw price falls from 100 to 50 on a 2-for-1 stock split, with no other change.",
      "question": "What is the economic price return (%)?",
      "answer": 0,
      "solution": "The share count doubles; total value is unchanged.",
      "reflection": "How would you test your data pipeline?",
      "reasoning": "Use split-adjusted prices, validate events and dates, and reconcile against a known total-return series."
    }
  }
];
