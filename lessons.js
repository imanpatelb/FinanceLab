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
];