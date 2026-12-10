// Original FinanceLab study notes aligned to Fearon's Pre-Algebra (1997), Chapters 1–13.
// Supplemental examples and financial applications are illustrative, not textbook extracts or market data.
window.LESSONS.push(...[
  {
    "id": "pa-01",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "01 · Arithmetic and number properties",
    "title": "01 · Whole numbers",
    "description": "Arithmetic, estimation, exponents and logical reasoning. Textbook pp. 2–31.",
    "minutes": 12,
    "objective": "Use arithmetic fluently, check estimates and express relationships without guessing blindly.",
    "concepts": [
      {
        "title": "Place value and estimation",
        "hook": "Check magnitude first",
        "body": "A digit's position determines its value. Round to a suitable place to estimate an answer; then compare with the exact result.",
        "example": "487 × 62 is approximately 500 × 60 = 30,000."
      },
      {
        "title": "Powers",
        "hook": "Repeated multiplication",
        "body": "For positive integer n, aⁿ is a product of n copies of a, not a multiplied by n.",
        "example": "5³ = 5 × 5 × 5 = 125."
      },
      {
        "title": "Division and remainder",
        "hook": "Complete groups plus leftovers",
        "body": "For nonnegative integer dividend and positive integer divisor, dividend = divisor × quotient + remainder; the remainder is at least 0 and smaller than the divisor.",
        "example": "17 = 5 × 3 + 2."
      },
      {
        "title": "Word problems and perimeter",
        "hook": "Model then verify",
        "body": "Identify known quantities, unknowns, relationships and all constraints. Perimeter is the sum of the side lengths.",
        "example": "A 6 m by 4 m rectangle has perimeter 2(6 + 4) = 20 m."
      },
      {
        "title": "Reversed digits",
        "hook": "A reusable algebraic insight",
        "body": "A two-digit number with tens digit a and units digit b equals 10a + b; its reverse equals 10b + a. Their difference is 9(a − b).",
        "example": "75 − 57 = 9(7 − 5) = 18."
      }
    ],
    "interactive": "prealgebra",
    "formula": "Dividend = divisor × quotient + remainder",
    "symbols": [
      [
        "Dividend",
        "Number being divided"
      ],
      [
        "Quotient",
        "Number of complete groups"
      ],
      [
        "Remainder",
        "Leftover amount"
      ]
    ],
    "application": "Use estimation to catch wrong position sizes or total costs before relying on software.",
    "mistake": "Do not confuse a combined total with one individual's amount; verify all constraints.",
    "flashcards": [
      [
        "Place value and estimation",
        "A digit's position determines its value. Round to a suitable place to estimate an answer; then compare with the exact result."
      ],
      [
        "Powers",
        "For positive integer n, aⁿ is a product of n copies of a, not a multiplied by n."
      ],
      [
        "Division and remainder",
        "For nonnegative integer dividend and positive integer divisor, dividend = divisor × quotient + remainder; the remainder is at least 0 and smaller than the divisor."
      ],
      [
        "Word problems and perimeter",
        "Identify known quantities, unknowns, relationships and all constraints. Perimeter is the sum of the side lengths."
      ],
      [
        "Reversed digits",
        "A two-digit number with tens digit a and units digit b equals 10a + b; its reverse equals 10b + a. Their difference is 9(a − b)."
      ]
    ],
    "quiz": {
      "question": "What is 4³?",
      "options": [
        "12",
        "16",
        "64",
        "81"
      ],
      "correct": 2,
      "explanation": "4 × 4 × 4 = 64."
    },
    "practice": {
      "role": "Operations analyst",
      "scenario": "₹125,000 is allocated equally to 12 strategies, using whole rupees.",
      "question": "How many rupees remain unallocated?",
      "answer": 8,
      "solution": "125000 = 12 × 10416 + 8.",
      "reflection": "Why can the remainder not be 12 or more?",
      "reasoning": "Another full rupee could then be allocated to each strategy."
    },
    "lab": {
      "kind": "division",
      "title": "Division and remainder",
      "inputs": [
        [
          "Dividend",
          125,
          0,
          10000
        ],
        [
          "Divisor",
          12,
          1,
          100
        ]
      ]
    },
    "related": []
  },
  {
    "id": "pa-02",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "01 · Arithmetic and number properties",
    "title": "02 · Expressions and mathematical properties",
    "description": "Order of operations, equality and arithmetic laws. Textbook pp. 32–57.",
    "minutes": 12,
    "objective": "Apply the order of operations and explain the properties that justify simplification.",
    "concepts": [
      {
        "title": "Order of operations",
        "hook": "A shared convention",
        "body": "Evaluate grouping symbols, then exponents, then multiplication/division left to right, then addition/subtraction left to right.",
        "example": "2 + 3(4 + 1)² = 77; 24 ÷ 4 × 2 = 12."
      },
      {
        "title": "Commutative and associative laws",
        "hook": "Order versus grouping",
        "body": "Addition and multiplication of real numbers allow reordering and regrouping: a+b=b+a, ab=ba, (a+b)+c=a+(b+c), (ab)c=a(bc). Subtraction and division generally do not.",
        "example": "(2+3)+4 = 2+(3+4)."
      },
      {
        "title": "Distributive law",
        "hook": "Expand or factor",
        "body": "a(b+c)=ab+ac; a(b−c)=ab−ac. Multiplication distributes across addition and subtraction.",
        "example": "3(5+3)=15+9=24."
      },
      {
        "title": "Identity and zero",
        "hook": "What stays unchanged",
        "body": "a+0=a; a×1=a; a×0=0; a/1=a. For a≠0, a/a=1 and 0/a=0. Division by zero is undefined.",
        "example": "7×0=0, but 7÷0 is undefined."
      },
      {
        "title": "Expressions, equations and area",
        "hook": "Value versus statement",
        "body": "An expression has a value; an equation asserts equality between expressions. Rectangle area is length × width; square area is side².",
        "example": "3+5 is an expression; 3+5=12−4 is a true equation."
      }
    ],
    "interactive": "prealgebra",
    "formula": "a(b+c) = ab+ac",
    "symbols": [
      [
        "a,b,c",
        "Real numbers"
      ]
    ],
    "application": "Use distribution to calculate total fees for several trades without duplicating factors.",
    "mistake": "Multiplication and division have equal precedence; do not always multiply first.",
    "flashcards": [
      [
        "Order of operations",
        "Evaluate grouping symbols, then exponents, then multiplication/division left to right, then addition/subtraction left to right."
      ],
      [
        "Commutative and associative laws",
        "Addition and multiplication of real numbers allow reordering and regrouping: a+b=b+a, ab=ba, (a+b)+c=a+(b+c), (ab)c=a(bc). Subtraction and division generally do not."
      ],
      [
        "Distributive law",
        "a(b+c)=ab+ac; a(b−c)=ab−ac. Multiplication distributes across addition and subtraction."
      ],
      [
        "Identity and zero",
        "a+0=a; a×1=a; a×0=0; a/1=a. For a≠0, a/a=1 and 0/a=0. Division by zero is undefined."
      ],
      [
        "Expressions, equations and area",
        "An expression has a value; an equation asserts equality between expressions. Rectangle area is length × width; square area is side²."
      ]
    ],
    "quiz": {
      "question": "Evaluate 24 ÷ 4 × 2.",
      "options": [
        "3",
        "12",
        "6",
        "48"
      ],
      "correct": 1,
      "explanation": "Work left to right: 6 × 2 = 12."
    },
    "practice": {
      "role": "Trading operations",
      "scenario": "Three orders cost ₹500 each plus ₹20 fee per order.",
      "question": "What is the total cost in rupees?",
      "answer": 1560,
      "solution": "3(500+20)=1560.",
      "reflection": "Why is multiplying only the order cost insufficient?",
      "reasoning": "The fee applies to each order too."
    },
    "lab": {
      "kind": "distribute",
      "title": "Distributive law explorer",
      "inputs": [
        [
          "Multiplier a",
          3,
          -20,
          20
        ],
        [
          "First term b",
          5,
          -20,
          20
        ],
        [
          "Second term c",
          3,
          -20,
          20
        ]
      ]
    },
    "related": [
      "pa-01"
    ]
  },
  {
    "id": "pa-03",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "02 · Introduction to algebra",
    "title": "03 · Variable expressions",
    "description": "Variables, coefficients, like terms, evaluation and volume. Textbook pp. 60–81.",
    "minutes": 12,
    "objective": "Distinguish expressions from equations, combine like terms and evaluate using substitution.",
    "concepts": [
      {
        "title": "Language of algebra",
        "hook": "Symbols carry meaning",
        "body": "A variable represents a number; a coefficient multiplies a variable; a constant is fixed. Terms are pieces joined by addition or subtraction.",
        "example": "In 5x²+3x+7 the coefficients are 5 and 3, and 7 is constant."
      },
      {
        "title": "Like terms",
        "hook": "Combine only matching variable parts",
        "body": "Like terms have the same variables with the same exponents. Add their coefficients, not their exponents.",
        "example": "5x+3x=8x; 5x²+3x²=8x²; 5x²+3x cannot be combined into one term."
      },
      {
        "title": "Substitution",
        "hook": "Replace symbols with values",
        "body": "Evaluate an expression by substituting values and applying order of operations, using parentheses for negative values.",
        "example": "For x=3, 2x+5=11; for x=−3, x²=9."
      },
      {
        "title": "Volume",
        "hook": "Count cubic units",
        "body": "Volume measures three-dimensional space. A rectangular prism has V=lwh.",
        "example": "A 2×3×4 cuboid has volume 24 cubic units."
      }
    ],
    "interactive": "prealgebra",
    "formula": "ax + bx = (a+b)x",
    "symbols": [
      [
        "a,b",
        "Coefficients"
      ],
      [
        "x",
        "Variable"
      ]
    ],
    "application": "A simple cost model C=fx+c can combine per-trade charges and a fixed charge.",
    "mistake": "Unlike terms cannot be combined merely because they contain the same letter.",
    "flashcards": [
      [
        "Language of algebra",
        "A variable represents a number; a coefficient multiplies a variable; a constant is fixed. Terms are pieces joined by addition or subtraction."
      ],
      [
        "Like terms",
        "Like terms have the same variables with the same exponents. Add their coefficients, not their exponents."
      ],
      [
        "Substitution",
        "Evaluate an expression by substituting values and applying order of operations, using parentheses for negative values."
      ],
      [
        "Volume",
        "Volume measures three-dimensional space. A rectangular prism has V=lwh."
      ]
    ],
    "quiz": {
      "question": "Simplify 7x + 2x − 3.",
      "options": [
        "9x−3",
        "9x²−3",
        "6x",
        "9x+3"
      ],
      "correct": 0,
      "explanation": "Add the coefficients of the like x terms."
    },
    "practice": {
      "role": "Cost analyst",
      "scenario": "A strategy pays a fixed ₹100 fee plus ₹12 per trade.",
      "question": "What is the cost for 25 trades?",
      "answer": 400,
      "solution": "12×25+100=400.",
      "reflection": "Which quantity is variable?",
      "reasoning": "The number of trades changes; the fixed fee does not."
    },
    "lab": {
      "kind": "expression",
      "title": "Evaluate ax + b",
      "inputs": [
        [
          "Coefficient a",
          2,
          -20,
          20
        ],
        [
          "Variable x",
          3,
          -20,
          20
        ],
        [
          "Constant b",
          5,
          -20,
          20
        ]
      ]
    },
    "related": [
      "pa-02"
    ]
  },
  {
    "id": "pa-04",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "02 · Introduction to algebra",
    "title": "04 · Variable equations",
    "description": "Equality, inverse operations, formulas and modelling. Textbook pp. 82–109.",
    "minutes": 12,
    "objective": "Isolate unknowns while preserving equivalent equations and verify the result.",
    "concepts": [
      {
        "title": "Equality",
        "hook": "A balanced scale",
        "body": "If a=b, adding or subtracting the same number preserves equality; multiplying or dividing both sides by the same nonzero number preserves equivalent equations.",
        "example": "x+5=12 ⇒ x=7."
      },
      {
        "title": "Inverse operations",
        "hook": "Undo in reverse order",
        "body": "Addition and subtraction undo each other; multiplication and division by a nonzero number undo each other. Reverse the order of operations when solving.",
        "example": "3x+7=22 ⇒ 3x=15 ⇒ x=5."
      },
      {
        "title": "Word statements",
        "hook": "Compare quantities before calculating",
        "body": "A is 5 more than B means A=B+5. A is 5 less means A=B−5. A is twice B means A=2B. A combined total includes every quantity.",
        "example": "If A=x, B=x+2 and C=x+5, their total is 3x+7."
      },
      {
        "title": "Rearranging formulas",
        "hook": "Solve for a chosen variable",
        "body": "Use equality-preserving operations to isolate the desired symbol. Substitute the result in the original equation.",
        "example": "A=lw ⇒ w=A/l when l≠0."
      },
      {
        "title": "Pattern recognition",
        "hook": "Describe a relationship",
        "body": "Observe a pattern, propose an expression and test it. A constant difference suggests a linear rule, although finite observations alone do not prove it.",
        "example": "4,6,8,10 for n=1,2,3,4 can be modelled by 2n+2."
      }
    ],
    "interactive": "prealgebra",
    "formula": "ax+b=c ⇒ x=(c−b)/a, a≠0",
    "symbols": [
      [
        "a",
        "Nonzero coefficient"
      ],
      [
        "b,c",
        "Known constants"
      ],
      [
        "x",
        "Unknown"
      ]
    ],
    "application": "Calculate an unknown initial balance or allocation from stated constraints.",
    "mistake": "Do not move symbols mechanically or treat a total as an individual amount; check every original condition.",
    "flashcards": [
      [
        "Equality",
        "If a=b, adding or subtracting the same number preserves equality; multiplying or dividing both sides by the same nonzero number preserves equivalent equations."
      ],
      [
        "Inverse operations",
        "Addition and subtraction undo each other; multiplication and division by a nonzero number undo each other. Reverse the order of operations when solving."
      ],
      [
        "Word statements",
        "A is 5 more than B means A=B+5. A is 5 less means A=B−5. A is twice B means A=2B. A combined total includes every quantity."
      ],
      [
        "Rearranging formulas",
        "Use equality-preserving operations to isolate the desired symbol. Substitute the result in the original equation."
      ],
      [
        "Pattern recognition",
        "Observe a pattern, propose an expression and test it. A constant difference suggests a linear rule, although finite observations alone do not prove it."
      ]
    ],
    "quiz": {
      "question": "Solve 4x+6=30.",
      "options": [
        "4",
        "6",
        "8",
        "9"
      ],
      "correct": 1,
      "explanation": "Subtract 6 and divide by 4."
    },
    "practice": {
      "role": "Portfolio analyst",
      "scenario": "Strategy B has twice A's capital. C has ₹20,000 more than B. Combined capital is ₹200,000.",
      "question": "What is A's capital in rupees?",
      "answer": 36000,
      "solution": "A+2A+2A+20000=200000 ⇒ A=36000.",
      "reflection": "How would you verify the other balances?",
      "reasoning": "B=72000, C=92000; verify both differences and the total."
    },
    "lab": {
      "kind": "equation",
      "title": "Equation balance explorer",
      "inputs": [
        [
          "Coefficient a",
          3,
          1,
          20
        ],
        [
          "Constant b",
          7,
          -50,
          50
        ],
        [
          "Right side c",
          22,
          -100,
          100
        ]
      ]
    },
    "related": [
      "pa-03"
    ]
  },
  {
    "id": "pa-05",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "02 · Introduction to algebra",
    "title": "05 · Decimals and scientific notation",
    "description": "Decimal arithmetic, powers of ten and frequency. Textbook pp. 110–141.",
    "minutes": 12,
    "objective": "Use place value to perform decimal operations and express large and small numbers.",
    "concepts": [
      {
        "title": "Decimal operations",
        "hook": "Preserve place value",
        "body": "Align decimal points for addition/subtraction. For multiplication, count total decimal places. In division, scale both numbers by the same power of ten to make the divisor whole.",
        "example": "1.2×0.3=0.36; 4.5÷0.3=45÷3=15."
      },
      {
        "title": "Powers of ten",
        "hook": "Shift place value",
        "body": "For positive integer n, multiplying by 10ⁿ moves the decimal point n places right; dividing moves it left.",
        "example": "3.45×100=345."
      },
      {
        "title": "Scientific notation",
        "hook": "Compact scale",
        "body": "A positive number can be written a×10ⁿ with 1≤a<10 and integer n. Negative exponents for small values are an extension beyond the introductory example.",
        "example": "450000=4.5×10⁵; 0.00045=4.5×10⁻⁴."
      },
      {
        "title": "Frequency",
        "hook": "Count occurrences",
        "body": "Frequency counts how often a value or event occurs. A frequency table groups observations by value or category.",
        "example": "12 wins, 7 losses, 3 breakeven trades total 22 observations."
      }
    ],
    "interactive": "prealgebra",
    "formula": "N = a × 10ⁿ, 1 ≤ a < 10",
    "symbols": [
      [
        "a",
        "Coefficient for positive N"
      ],
      [
        "n",
        "Integer exponent"
      ]
    ],
    "application": "Scientific notation is useful for small price increments and large simulated datasets.",
    "mistake": "When moving a divisor's decimal point, scale the dividend by the same factor.",
    "flashcards": [
      [
        "Decimal operations",
        "Align decimal points for addition/subtraction. For multiplication, count total decimal places. In division, scale both numbers by the same power of ten to make the divisor whole."
      ],
      [
        "Powers of ten",
        "For positive integer n, multiplying by 10ⁿ moves the decimal point n places right; dividing moves it left."
      ],
      [
        "Scientific notation",
        "A positive number can be written a×10ⁿ with 1≤a<10 and integer n. Negative exponents for small values are an extension beyond the introductory example."
      ],
      [
        "Frequency",
        "Frequency counts how often a value or event occurs. A frequency table groups observations by value or category."
      ]
    ],
    "quiz": {
      "question": "What is 0.08 × 0.5?",
      "options": [
        "0.4",
        "0.04",
        "0.004",
        "4"
      ],
      "correct": 1,
      "explanation": "8×5=40; three decimal places gives 0.040."
    },
    "practice": {
      "role": "Data analyst",
      "scenario": "A hypothetical price increment is ₹0.00025.",
      "question": "What is the coefficient when written as a × 10⁻⁴?",
      "answer": 2.5,
      "solution": "0.00025=2.5×10⁻⁴.",
      "reflection": "Why is 25×10⁻⁵ not normalized scientific notation?",
      "reasoning": "Its coefficient is not between 1 inclusive and 10 exclusive."
    },
    "lab": {
      "kind": "scientific",
      "title": "Scientific notation explorer",
      "inputs": [
        [
          "Number",
          450000,
          0.000001,
          1000000000,
          0.000001
        ]
      ]
    },
    "related": [
      "pa-04"
    ]
  },
  {
    "id": "pa-06",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "03 · Factors and fractions",
    "title": "06 · Factors and multiples",
    "description": "Divisibility, prime factorization, GCF/HCF and LCM. Textbook pp. 144–163.",
    "minutes": 12,
    "objective": "Distinguish factors from multiples and find GCF and LCM efficiently.",
    "concepts": [
      {
        "title": "Factors and multiples",
        "hook": "Divide versus multiply",
        "body": "A positive factor divides exactly; a multiple is a product with a whole number. A positive integer has finitely many positive factors but infinitely many multiples including zero.",
        "example": "Factors of 12: 1,2,3,4,6,12. Multiples: 0,12,24,36,…"
      },
      {
        "title": "Divisibility shortcuts",
        "hook": "Use digits instead of long division",
        "body": "2: even last digit; 3 and 9: digit sum divisible by 3 or 9; 4: last two digits; 5: ends in 0 or 5; 6: divisible by 2 and 3; 8: last three digits; 10: ends in 0; 11: alternating digit sum is divisible by 11.",
        "example": "1,024 is divisible by 8 because 024=24 is divisible by 8."
      },
      {
        "title": "Prime and composite",
        "hook": "Integer building blocks",
        "body": "Primes have exactly two positive factors. Composite positive integers have more than two. Zero and one are neither; 2 is the only even prime.",
        "example": "91=7×13 is composite."
      },
      {
        "title": "Prime factorization",
        "hook": "Break until all factors are prime",
        "body": "Every integer greater than one has a unique prime factorization up to order. Use a factor tree or successive prime division.",
        "example": "72=8×9=2³×3²."
      },
      {
        "title": "GCF and LCM",
        "hook": "Shared factors versus shared multiples",
        "body": "GCF is the largest shared positive factor; LCM is the smallest shared positive multiple. With prime factorizations take minimum exponents for GCF and maximum for LCM; a missing prime has exponent zero.",
        "example": "24=2³×3; 36=2²×3²; GCF=12, LCM=72."
      },
      {
        "title": "Patterns and bar graphs",
        "hook": "Observe, model and compare",
        "body": "Use tables or bar graphs to compare counts, then propose and verify a pattern.",
        "example": "A pattern 4,6,8,10 at n=1,2,3,4 fits f(n)=2n+2."
      }
    ],
    "interactive": "prealgebra",
    "formula": "GCF(a,b) × LCM(a,b) = ab",
    "symbols": [
      [
        "a,b",
        "Positive integers"
      ],
      [
        "GCF",
        "Greatest common factor"
      ],
      [
        "LCM",
        "Least common multiple"
      ]
    ],
    "application": "Use LCM to synchronize recurring algorithm checks and GCF to make identical groups.",
    "mistake": "Zero is a multiple, but LCM means the smallest positive common multiple. Do not stop a factor tree at composite factors.",
    "flashcards": [
      [
        "Factors and multiples",
        "A positive factor divides exactly; a multiple is a product with a whole number. A positive integer has finitely many positive factors but infinitely many multiples including zero."
      ],
      [
        "Divisibility shortcuts",
        "2: even last digit; 3 and 9: digit sum divisible by 3 or 9; 4: last two digits; 5: ends in 0 or 5; 6: divisible by 2 and 3; 8: last three digits; 10: ends in 0; 11: alternating digit sum is divisible by 11."
      ],
      [
        "Prime and composite",
        "Primes have exactly two positive factors. Composite positive integers have more than two. Zero and one are neither; 2 is the only even prime."
      ],
      [
        "Prime factorization",
        "Every integer greater than one has a unique prime factorization up to order. Use a factor tree or successive prime division."
      ],
      [
        "GCF and LCM",
        "GCF is the largest shared positive factor; LCM is the smallest shared positive multiple. With prime factorizations take minimum exponents for GCF and maximum for LCM; a missing prime has exponent zero."
      ],
      [
        "Patterns and bar graphs",
        "Use tables or bar graphs to compare counts, then propose and verify a pattern."
      ]
    ],
    "quiz": {
      "question": "What is the GCF of 24 and 36?",
      "options": [
        "6",
        "12",
        "24",
        "72"
      ],
      "correct": 1,
      "explanation": "Shared prime factors are 2²×3=12."
    },
    "practice": {
      "role": "Algorithm developer",
      "scenario": "Two algorithms run every 15 and 24 minutes, starting together.",
      "question": "After how many minutes do they next run together?",
      "answer": 120,
      "solution": "LCM(15,24)=120.",
      "reflection": "Why is the GCF inappropriate?",
      "reasoning": "The required time must be a multiple of both intervals."
    },
    "lab": {
      "kind": "gcd",
      "title": "Factors and synchronization",
      "inputs": [
        [
          "First integer",
          24,
          1,
          1000
        ],
        [
          "Second integer",
          36,
          1,
          1000
        ]
      ]
    },
    "related": [
      "pa-05"
    ]
  },
  {
    "id": "pa-07",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "03 · Factors and fractions",
    "title": "07 · Fractions and mixed numbers",
    "description": "Equivalent fractions, conversion, counting and mean. Textbook pp. 164–189.",
    "minutes": 12,
    "objective": "Represent fractions in multiple forms, simplify and compare them.",
    "concepts": [
      {
        "title": "Fraction meaning",
        "hook": "Equal pieces or division",
        "body": "a/b=a÷b with b≠0. For nonnegative fractions with positive denominators, proper fractions have a<b; improper fractions have a≥b; mixed numbers combine a whole and proper fraction.",
        "example": "3/4 is three of four equal parts; 7/4=1¾."
      },
      {
        "title": "Mixed number conversion",
        "hook": "Whole units become fractional units",
        "body": "For nonnegative mixed numbers, w a/b=(wb+a)/b. Reverse by division: quotient is the whole part, remainder is the numerator.",
        "example": "3 2/5=17/5."
      },
      {
        "title": "Equivalent fractions",
        "hook": "Scale without changing value",
        "body": "a/b=ak/bk for k≠0. Reduce integer fractions by dividing both parts by their GCF. Lowest terms have GCF of absolute numerator and denominator equal to 1.",
        "example": "24/36=2/3."
      },
      {
        "title": "Compare fractions",
        "hook": "Equal sized pieces",
        "body": "For equal positive denominators, compare numerators. Otherwise find a common positive denominator and compare numerators.",
        "example": "3/4=9/12<10/12=5/6."
      },
      {
        "title": "Decimals",
        "hook": "Division and place value",
        "body": "Divide numerator by denominator to get a decimal; express a terminating decimal over a power of ten and simplify.",
        "example": "3/8=0.375; 0.45=45/100=9/20."
      },
      {
        "title": "Counting principle",
        "hook": "Multiply choices",
        "body": "If every combination of choices is allowed, multiply the number of options at each stage.",
        "example": "5 strategies × 8 pairs × 3 timeframes = 120 configurations."
      },
      {
        "title": "Arithmetic mean",
        "hook": "Share total evenly",
        "body": "The arithmetic mean of n>0 observations is their sum divided by n.",
        "example": "(10+20+30+40)/4=25. Also see the existing FinanceLab arithmetic return lesson for investment applications."
      }
    ],
    "interactive": "prealgebra",
    "formula": "a/b = ak/bk; mean = sum/n",
    "symbols": [
      [
        "a,b",
        "Numerator and nonzero denominator"
      ],
      [
        "k",
        "Nonzero scaling factor"
      ],
      [
        "n",
        "Number of observations"
      ]
    ],
    "application": "Use fractions for portfolio weights and counting for possible backtest configurations.",
    "mistake": "For equal positive denominators compare numerators, not denominators. Do not re-copy GCF rules.",
    "flashcards": [
      [
        "Fraction meaning",
        "a/b=a÷b with b≠0. For nonnegative fractions with positive denominators, proper fractions have a<b; improper fractions have a≥b; mixed numbers combine a whole and proper fraction."
      ],
      [
        "Mixed number conversion",
        "For nonnegative mixed numbers, w a/b=(wb+a)/b. Reverse by division: quotient is the whole part, remainder is the numerator."
      ],
      [
        "Equivalent fractions",
        "a/b=ak/bk for k≠0. Reduce integer fractions by dividing both parts by their GCF. Lowest terms have GCF of absolute numerator and denominator equal to 1."
      ],
      [
        "Compare fractions",
        "For equal positive denominators, compare numerators. Otherwise find a common positive denominator and compare numerators."
      ],
      [
        "Decimals",
        "Divide numerator by denominator to get a decimal; express a terminating decimal over a power of ten and simplify."
      ],
      [
        "Counting principle",
        "If every combination of choices is allowed, multiply the number of options at each stage."
      ],
      [
        "Arithmetic mean",
        "The arithmetic mean of n>0 observations is their sum divided by n."
      ]
    ],
    "quiz": {
      "question": "Reduce 84/126.",
      "options": [
        "3/2",
        "2/3",
        "4/7",
        "7/9"
      ],
      "correct": 1,
      "explanation": "GCF=42, giving 2/3."
    },
    "practice": {
      "role": "Research analyst",
      "scenario": "Five trade profits have an arithmetic mean of ₹600. Four are ₹400, ₹800, ₹300, ₹900.",
      "question": "What is the fifth profit in rupees?",
      "answer": 600,
      "solution": "5×600−(400+800+300+900)=600.",
      "reflection": "Does an average describe every observation?",
      "reasoning": "No, a mean summarizes the data but hides variation."
    },
    "lab": {
      "kind": "fraction",
      "title": "Fraction simplification",
      "inputs": [
        [
          "Numerator",
          24,
          0,
          1000
        ],
        [
          "Denominator",
          36,
          1,
          1000
        ]
      ]
    },
    "related": [
      "pa-06"
    ]
  },
  {
    "id": "pa-08",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "04 · Fraction operations and percentages",
    "title": "08 · Adding and subtracting fractions",
    "description": "Common denominators, mixed numbers, median and mode. Textbook pp. 192–217.",
    "minutes": 12,
    "objective": "Add or subtract fractions using equivalent representations; identify median and mode.",
    "concepts": [
      {
        "title": "Like fractions",
        "hook": "Same size pieces",
        "body": "For the same nonzero denominator, add or subtract numerators and retain the denominator.",
        "example": "2/7+3/7=5/7."
      },
      {
        "title": "Unlike fractions",
        "hook": "Create a shared unit",
        "body": "Use a common denominator, preferably the least common multiple of positive denominators. a/b±c/d=(ad±bc)/(bd) for nonzero denominators.",
        "example": "2/3+1/4=8/12+3/12=11/12."
      },
      {
        "title": "Mixed numbers and algebra",
        "hook": "Use earlier rules",
        "body": "Convert mixed numbers to improper fractions or add whole and fractional parts separately with regrouping as needed. Equations with fractions use the same equality principles.",
        "example": "1½+2¾=4¼."
      },
      {
        "title": "Median",
        "hook": "Middle after sorting",
        "body": "Sort the data. For an odd count take the middle observation; for an even count average the two middle observations.",
        "example": "2,4,4,7,8 has median 4."
      },
      {
        "title": "Mode",
        "hook": "Most frequent value",
        "body": "A mode is a most frequent observation. Under the common introductory convention, equally frequent unique values give no mode; ties at a repeated maximum give multiple modes.",
        "example": "2,4,4,7,8 has mode 4 and mean 5."
      }
    ],
    "interactive": "prealgebra",
    "formula": "a/b ± c/d = (ad ± bc)/(bd)",
    "symbols": [
      [
        "a,c",
        "Numerators"
      ],
      [
        "b,d",
        "Nonzero denominators"
      ]
    ],
    "application": "Combine allocations or compare typical trade sizes using median when outliers distort the mean.",
    "mistake": "Never add denominators; sort observations before finding the median.",
    "flashcards": [
      [
        "Like fractions",
        "For the same nonzero denominator, add or subtract numerators and retain the denominator."
      ],
      [
        "Unlike fractions",
        "Use a common denominator, preferably the least common multiple of positive denominators. a/b±c/d=(ad±bc)/(bd) for nonzero denominators."
      ],
      [
        "Mixed numbers and algebra",
        "Convert mixed numbers to improper fractions or add whole and fractional parts separately with regrouping as needed. Equations with fractions use the same equality principles."
      ],
      [
        "Median",
        "Sort the data. For an odd count take the middle observation; for an even count average the two middle observations."
      ],
      [
        "Mode",
        "A mode is a most frequent observation. Under the common introductory convention, equally frequent unique values give no mode; ties at a repeated maximum give multiple modes."
      ]
    ],
    "quiz": {
      "question": "What is 2/3 + 1/4?",
      "options": [
        "3/7",
        "11/12",
        "3/12",
        "8/12"
      ],
      "correct": 1,
      "explanation": "Use twelfths: 8/12+3/12."
    },
    "practice": {
      "role": "Data analyst",
      "scenario": "Five incomes in thousands of rupees are 20, 25, 30, 35, 390.",
      "question": "What is the median in thousands of rupees?",
      "answer": 30,
      "solution": "Sorted middle=30; mean=100.",
      "reflection": "Why is the median lower than the mean?",
      "reasoning": "The unusually high 390 pulls the mean upward."
    },
    "lab": {
      "kind": "addfractions",
      "title": "Common denominator explorer",
      "inputs": [
        [
          "Numerator a",
          2,
          -30,
          30
        ],
        [
          "Denominator b",
          3,
          1,
          30
        ],
        [
          "Numerator c",
          1,
          -30,
          30
        ],
        [
          "Denominator d",
          4,
          1,
          30
        ]
      ]
    },
    "related": [
      "pa-07"
    ]
  },
  {
    "id": "pa-09",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "04 · Fraction operations and percentages",
    "title": "09 · Multiplying and dividing fractions",
    "description": "Reciprocals, cancellation and range. Textbook pp. 218–241.",
    "minutes": 12,
    "objective": "Multiply and divide fractions, simplify factors and calculate range.",
    "concepts": [
      {
        "title": "Multiplication",
        "hook": "A part of a part",
        "body": "Multiply numerators and denominators; common denominators are not required.",
        "example": "2/3×3/5=2/5."
      },
      {
        "title": "Reciprocal and division",
        "hook": "Undo multiplication",
        "body": "The reciprocal of nonzero a/b is b/a. Division by nonzero c/d means multiplication by d/c. Zero has no reciprocal.",
        "example": "3/4÷2/5=3/4×5/2=15/8."
      },
      {
        "title": "Cancellation",
        "hook": "Remove common factors",
        "body": "Divide common numerator and denominator factors by the same nonzero number before multiplying. Do not cancel terms in sums.",
        "example": "8/15×5/12=2/3×1/3=2/9."
      },
      {
        "title": "Range",
        "hook": "Distance between extremes",
        "body": "Minimum is the smallest value; maximum is the largest. Range=maximum−minimum. It measures only the distance between extremes.",
        "example": "200,800,400,1000,600: range=800."
      }
    ],
    "interactive": "prealgebra",
    "formula": "a/b × c/d = ac/bd; a/b ÷ c/d = ad/bc",
    "symbols": [
      [
        "b,d",
        "Nonzero denominators"
      ],
      [
        "c",
        "Also nonzero for division"
      ]
    ],
    "application": "Use fractions of allocations and the range to summarize observed variation.",
    "mistake": "Never divide by zero or cancel through addition/subtraction.",
    "flashcards": [
      [
        "Multiplication",
        "Multiply numerators and denominators; common denominators are not required."
      ],
      [
        "Reciprocal and division",
        "The reciprocal of nonzero a/b is b/a. Division by nonzero c/d means multiplication by d/c. Zero has no reciprocal."
      ],
      [
        "Cancellation",
        "Divide common numerator and denominator factors by the same nonzero number before multiplying. Do not cancel terms in sums."
      ],
      [
        "Range",
        "Minimum is the smallest value; maximum is the largest. Range=maximum−minimum. It measures only the distance between extremes."
      ]
    ],
    "quiz": {
      "question": "Calculate 3/4 ÷ 2/5.",
      "options": [
        "6/20",
        "8/15",
        "15/8",
        "5/6"
      ],
      "correct": 2,
      "explanation": "Multiply by 5/2."
    },
    "practice": {
      "role": "Risk analyst",
      "scenario": "The smallest observed trade result is −₹350 and the largest is ₹850.",
      "question": "What is the range in rupees?",
      "answer": 1200,
      "solution": "850−(−350)=1200.",
      "reflection": "What does the range fail to reveal?",
      "reasoning": "It does not describe the distribution or frequency of the other returns."
    },
    "lab": {
      "kind": "multfractions",
      "title": "Fraction products and quotients",
      "inputs": [
        [
          "Numerator a",
          3,
          -30,
          30
        ],
        [
          "Denominator b",
          4,
          1,
          30
        ],
        [
          "Numerator c",
          2,
          1,
          30
        ],
        [
          "Denominator d",
          5,
          1,
          30
        ]
      ]
    },
    "related": [
      "pa-08"
    ]
  },
  {
    "id": "pa-10",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "04 · Fraction operations and percentages",
    "title": "10 · Ratio, proportion and percent",
    "description": "Percentage changes, compounding and loss recovery. Textbook pp. 242–271.",
    "minutes": 12,
    "objective": "Translate between ratios, decimals and percentages and correctly identify the comparison base.",
    "concepts": [
      {
        "title": "Ratios and proportions",
        "hook": "Compare and equate",
        "body": "a:b=a/b (b≠0). A proportion is equality of ratios; a/b=c/d implies ad=bc for nonzero denominators.",
        "example": "60000:40000=3:2; x/20=3/5 ⇒ x=12."
      },
      {
        "title": "Percent",
        "hook": "Per hundred",
        "body": "p%=p/100. Decimal to percent: multiply by 100. Percent to decimal: divide by 100. Fraction to percent: divide then multiply by 100.",
        "example": "3/8=0.375=37.5%."
      },
      {
        "title": "Part, rate and whole",
        "hook": "Identify the unknown",
        "body": "Part=whole×rate; rate=part/whole; whole=part/rate. Use decimal rates and nonzero divisors.",
        "example": "15% of 200=0.15×200=30."
      },
      {
        "title": "Percentage change",
        "hook": "Always use original base",
        "body": "Change%=(new−original)/original×100, for nonzero original. For a positive starting value and fractional rate r, increase multiplies by 1+r; decrease by 1−r.",
        "example": "100000 rising 20% becomes 120000."
      },
      {
        "title": "Successive changes",
        "hook": "Multiply growth factors",
        "body": "With no external cash flows, multiply successive growth factors. Do not simply add percentage changes.",
        "example": "+20% then −20%: 1.2×0.8=0.96, a net loss of 4%. See the existing compounded returns lesson for deeper study."
      },
      {
        "title": "Drawdown recovery",
        "hook": "A smaller base requires a bigger gain",
        "body": "For a fractional loss L with 0≤L<1, recovery rate=L/(1−L). A 100% loss cannot be recovered by a finite percentage gain on zero capital.",
        "example": "20% loss needs 25% gain; 50% loss needs 100%; 80% loss needs 400%."
      }
    ],
    "interactive": "prealgebra",
    "formula": "Change% = (new−original)/original × 100; recovery = L/(1−L)",
    "symbols": [
      [
        "Original",
        "Nonzero starting value"
      ],
      [
        "L",
        "Fractional loss, less than 1"
      ]
    ],
    "application": "Measure trading returns and portfolio allocation weights; distinguish gains required for recovery from the loss percentage.",
    "mistake": "The denominator matters: a gain and loss of the same percentage generally do not cancel.",
    "flashcards": [
      [
        "Ratios and proportions",
        "a:b=a/b (b≠0). A proportion is equality of ratios; a/b=c/d implies ad=bc for nonzero denominators."
      ],
      [
        "Percent",
        "p%=p/100. Decimal to percent: multiply by 100. Percent to decimal: divide by 100. Fraction to percent: divide then multiply by 100."
      ],
      [
        "Part, rate and whole",
        "Part=whole×rate; rate=part/whole; whole=part/rate. Use decimal rates and nonzero divisors."
      ],
      [
        "Percentage change",
        "Change%=(new−original)/original×100, for nonzero original. For a positive starting value and fractional rate r, increase multiplies by 1+r; decrease by 1−r."
      ],
      [
        "Successive changes",
        "With no external cash flows, multiply successive growth factors. Do not simply add percentage changes."
      ],
      [
        "Drawdown recovery",
        "For a fractional loss L with 0≤L<1, recovery rate=L/(1−L). A 100% loss cannot be recovered by a finite percentage gain on zero capital."
      ]
    ],
    "quiz": {
      "question": "A 20% loss requires what gain to recover?",
      "options": [
        "20%",
        "25%",
        "40%",
        "80%"
      ],
      "correct": 1,
      "explanation": "0.20/0.80=0.25."
    },
    "practice": {
      "role": "Portfolio analyst",
      "scenario": "Starting capital is ₹100,000. It falls 30%, then gains 20%, with no deposits or withdrawals.",
      "question": "What is the final capital in rupees?",
      "answer": 84000,
      "solution": "100000×0.70×1.20=84000.",
      "reflection": "What is the overall return?",
      "reasoning": "−16%, measured against the original capital."
    },
    "lab": {
      "kind": "recovery",
      "title": "Drawdown recovery explorer",
      "inputs": [
        [
          "Starting capital (₹)",
          100000,
          1,
          100000000
        ],
        [
          "Loss (%)",
          20,
          0,
          99,
          1
        ]
      ]
    },
    "related": [
      "pa-09"
    ]
  },
  {
    "id": "pa-11",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "05 · Integers and coordinate geometry",
    "title": "11 · Integers",
    "description": "Signed numbers, absolute value and sign rules. Textbook pp. 274–297.",
    "minutes": 12,
    "objective": "Interpret positive and negative quantities and perform signed arithmetic.",
    "concepts": [
      {
        "title": "Integers and absolute value",
        "hook": "Direction versus distance",
        "body": "ℤ includes negative whole numbers, zero and positive whole numbers. |a| is the distance from zero and is always nonnegative.",
        "example": "|−5|=|5|=5."
      },
      {
        "title": "Addition and subtraction",
        "hook": "Move along the number line",
        "body": "Same signs: add magnitudes and keep sign. Opposite signs: subtract smaller magnitude from larger and keep sign of larger (equal magnitudes give zero). Subtract by adding the opposite.",
        "example": "−7+3=−4; 7−(−3)=10."
      },
      {
        "title": "Multiply and divide",
        "hook": "Preserve sign patterns",
        "body": "For nonzero operands, same signs give positive results and opposite signs give negative results. Division by zero is undefined.",
        "example": "(−3)(2)=−6, (−3)(1)=−3, (−3)(0)=0, (−3)(−1)=3."
      },
      {
        "title": "Negative bases and powers",
        "hook": "Grouping changes meaning",
        "body": "Parentheses determine whether the negative sign belongs to the base. Exponents have precedence over an ungrouped unary minus.",
        "example": "(−3)²=9 but −3²=−9."
      }
    ],
    "interactive": "prealgebra",
    "formula": "a−b = a+(−b); |a| ≥ 0",
    "symbols": [
      [
        "a,b",
        "Signed numbers"
      ],
      [
        "|a|",
        "Magnitude of a"
      ]
    ],
    "application": "Distinguish losses and liabilities from their absolute sizes.",
    "mistake": "A negative sign outside parentheses is not automatically part of an exponential base.",
    "flashcards": [
      [
        "Integers and absolute value",
        "ℤ includes negative whole numbers, zero and positive whole numbers. |a| is the distance from zero and is always nonnegative."
      ],
      [
        "Addition and subtraction",
        "Same signs: add magnitudes and keep sign. Opposite signs: subtract smaller magnitude from larger and keep sign of larger (equal magnitudes give zero). Subtract by adding the opposite."
      ],
      [
        "Multiply and divide",
        "For nonzero operands, same signs give positive results and opposite signs give negative results. Division by zero is undefined."
      ],
      [
        "Negative bases and powers",
        "Parentheses determine whether the negative sign belongs to the base. Exponents have precedence over an ungrouped unary minus."
      ]
    ],
    "quiz": {
      "question": "What is −3²?",
      "options": [
        "9",
        "−9",
        "6",
        "−6"
      ],
      "correct": 1,
      "explanation": "The exponent acts on 3 first."
    },
    "practice": {
      "role": "Trading analyst",
      "scenario": "Two daily results are −₹350 and +₹120.",
      "question": "What is their combined result in rupees?",
      "answer": -230,
      "solution": "−350+120=−230.",
      "reflection": "How does absolute loss differ from signed profit?",
      "reasoning": "The loss has magnitude ₹230 but signed result −₹230."
    },
    "lab": {
      "kind": "signed",
      "title": "Signed arithmetic",
      "inputs": [
        [
          "First integer",
          7,
          -100,
          100
        ],
        [
          "Second integer",
          -3,
          -100,
          100
        ]
      ]
    },
    "related": [
      "pa-10"
    ]
  },
  {
    "id": "pa-12",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "05 · Integers and coordinate geometry",
    "title": "12 · Integers, inequalities and probability",
    "description": "Signed algebra, number lines and introductory probability. Textbook pp. 298–319.",
    "minutes": 12,
    "objective": "Solve inequalities, graph their solution sets and compute equally likely probabilities.",
    "concepts": [
      {
        "title": "Signed algebra",
        "hook": "Apply earlier rules",
        "body": "Combine like terms and substitute signed values carefully; use parentheses for negative inputs. Equation solving still uses equivalent transformations.",
        "example": "If x=−2, 3x+4=−2."
      },
      {
        "title": "Inequalities",
        "hook": "Compare quantities",
        "body": "Symbols: > greater than, < less than, ≥ greater than or equal, ≤ less than or equal, ≠ not equal.",
        "example": "x≥2 includes 2 and all larger values."
      },
      {
        "title": "Solving inequalities",
        "hook": "Negation reverses order",
        "body": "Adding/subtracting equal numbers or multiplying/dividing by positive numbers preserves order. Multiplying/dividing both sides by a negative number reverses the inequality.",
        "example": "−2x>8 ⇒ x<−4, because 3<5 but −3>−5."
      },
      {
        "title": "Graphing solutions",
        "hook": "Included or excluded boundary",
        "body": "Use an open endpoint for < or > and a filled endpoint for ≤ or ≥. Shade left for smaller values, right for greater values.",
        "example": "x≤2 includes 2 and extends left on the number line."
      },
      {
        "title": "Probability",
        "hook": "Measure likelihood",
        "body": "For finite equally likely outcomes, P(A)=favourable outcomes/total outcomes; 0≤P(A)≤1. Impossible events have probability 0; certain events have probability 1. Complement: P(Aᶜ)=1−P(A).",
        "example": "Fair die: P(roll>4)=2/6=1/3."
      },
      {
        "title": "Observed frequency",
        "hook": "Estimate, not guarantee",
        "body": "Historical frequency estimates an event probability under appropriate assumptions; future probabilities may differ.",
        "example": "60 profitable trades in 100 gives an observed win rate of 60%."
      }
    ],
    "interactive": "prealgebra",
    "formula": "P(A)=favourable/total (equally likely); P(Aᶜ)=1−P(A)",
    "symbols": [
      [
        "A",
        "Event"
      ],
      [
        "Aᶜ",
        "Complement of event"
      ]
    ],
    "application": "Use inequalities to encode exposure constraints; distinguish observed win rates from true probabilities.",
    "mistake": "Reverse the inequality only when multiplying/dividing by a negative number; do not treat historical frequencies as guarantees.",
    "flashcards": [
      [
        "Signed algebra",
        "Combine like terms and substitute signed values carefully; use parentheses for negative inputs. Equation solving still uses equivalent transformations."
      ],
      [
        "Inequalities",
        "Symbols: > greater than, < less than, ≥ greater than or equal, ≤ less than or equal, ≠ not equal."
      ],
      [
        "Solving inequalities",
        "Adding/subtracting equal numbers or multiplying/dividing by positive numbers preserves order. Multiplying/dividing both sides by a negative number reverses the inequality."
      ],
      [
        "Graphing solutions",
        "Use an open endpoint for < or > and a filled endpoint for ≤ or ≥. Shade left for smaller values, right for greater values."
      ],
      [
        "Probability",
        "For finite equally likely outcomes, P(A)=favourable outcomes/total outcomes; 0≤P(A)≤1. Impossible events have probability 0; certain events have probability 1. Complement: P(Aᶜ)=1−P(A)."
      ],
      [
        "Observed frequency",
        "Historical frequency estimates an event probability under appropriate assumptions; future probabilities may differ."
      ]
    ],
    "quiz": {
      "question": "Solve −2x > 8.",
      "options": [
        "x>−4",
        "x<−4",
        "x>4",
        "x<4"
      ],
      "correct": 1,
      "explanation": "Dividing by −2 reverses > to <."
    },
    "practice": {
      "role": "Research analyst",
      "scenario": "A fair six-sided die is rolled once.",
      "question": "What is the probability of an even number, as a decimal?",
      "answer": 0.5,
      "solution": "Three equally likely even outcomes out of six gives 0.5.",
      "reflection": "Why is the equally likely assumption important?",
      "reasoning": "Counting outcomes gives probabilities only when the outcomes have equal probabilities."
    },
    "lab": {
      "kind": "inequality",
      "title": "Solve ax > b",
      "inputs": [
        [
          "Nonzero coefficient a",
          -2,
          -20,
          20
        ],
        [
          "Right side b",
          8,
          -100,
          100
        ]
      ]
    },
    "related": [
      "pa-11"
    ]
  },
  {
    "id": "pa-13",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "05 · Integers and coordinate geometry",
    "title": "13 · Coordinate plane and slope",
    "description": "Ordered pairs, line graphs, slope and linear models. Textbook pp. 320–337.",
    "minutes": 12,
    "objective": "Plot coordinates, recognize graph solutions and interpret slope as a rate of change.",
    "concepts": [
      {
        "title": "Cartesian plane",
        "hook": "Location from two coordinates",
        "body": "An ordered pair (x,y) gives horizontal then vertical position. Origin=(0,0). Quadrants I (+,+), II (−,+), III (−,−), IV (+,−); points on axes are not in quadrants.",
        "example": "(−3,2) lies in quadrant II."
      },
      {
        "title": "Graphing equations",
        "hook": "Every point is a solution",
        "body": "Substitute values of x to obtain corresponding y values; plot each ordered pair satisfying the equation.",
        "example": "y=2x+1 gives (−1,−1),(0,1),(1,3),(2,5)."
      },
      {
        "title": "Slope",
        "hook": "Rise divided by run",
        "body": "m=(y₂−y₁)/(x₂−x₁), provided x₂≠x₁. Positive slope rises to the right; negative falls; horizontal has zero slope; vertical is undefined.",
        "example": "From (1,3) to (4,9), m=6/3=2."
      },
      {
        "title": "Linear equation",
        "hook": "Rate and starting value",
        "body": "For a nonvertical straight line y=mx+b, m is the slope and b is the y-intercept, where x=0. This is a preview of college algebra.",
        "example": "y=2x+1 has slope 2 and intercept (0,1)."
      }
    ],
    "interactive": "prealgebra",
    "formula": "m=(y₂−y₁)/(x₂−x₁); y=mx+b",
    "symbols": [
      [
        "m",
        "Slope"
      ],
      [
        "b",
        "y-intercept"
      ],
      [
        "x,y",
        "Coordinates"
      ]
    ],
    "application": "Use slope in a simple linear cost model; calculus generalizes rate of change to curves.",
    "mistake": "Keep the subtraction order consistent; vertical lines have undefined, not zero, slope.",
    "flashcards": [
      [
        "Cartesian plane",
        "An ordered pair (x,y) gives horizontal then vertical position. Origin=(0,0). Quadrants I (+,+), II (−,+), III (−,−), IV (+,−); points on axes are not in quadrants."
      ],
      [
        "Graphing equations",
        "Substitute values of x to obtain corresponding y values; plot each ordered pair satisfying the equation."
      ],
      [
        "Slope",
        "m=(y₂−y₁)/(x₂−x₁), provided x₂≠x₁. Positive slope rises to the right; negative falls; horizontal has zero slope; vertical is undefined."
      ],
      [
        "Linear equation",
        "For a nonvertical straight line y=mx+b, m is the slope and b is the y-intercept, where x=0. This is a preview of college algebra."
      ]
    ],
    "quiz": {
      "question": "Find the slope between (1,3) and (4,9).",
      "options": [
        "1/2",
        "2",
        "3",
        "6"
      ],
      "correct": 1,
      "explanation": "Rise=6 and run=3."
    },
    "practice": {
      "role": "Operations analyst",
      "scenario": "A hypothetical cost model has fixed cost ₹100 and variable cost ₹12 per trade.",
      "question": "What is the slope in rupees per trade?",
      "answer": 12,
      "solution": "C=12n+100, so slope=12.",
      "reflection": "What does the intercept represent?",
      "reasoning": "The modelled cost with zero trades."
    },
    "lab": {
      "kind": "line",
      "title": "Linear equation explorer",
      "inputs": [
        [
          "Slope m",
          2,
          -10,
          10,
          0.5
        ],
        [
          "Intercept b",
          1,
          -10,
          10,
          0.5
        ],
        [
          "Input x",
          3,
          -10,
          10,
          0.5
        ]
      ]
    },
    "related": [
      "pa-12"
    ]
  }
]);
