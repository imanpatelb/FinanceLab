// Original visual learning notes and worked methods.
window.MATH_VISUAL_DATA = {
  "pa-01": {
    "concepts": {
      "Place value and estimation": {
        "feel": "A digit is like a token in a slot: moving left makes its value ten times larger.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Thousands",
              "Hundreds",
              "Tens",
              "Ones"
            ],
            [
              "4",
              "8",
              "6",
              "7"
            ],
            [
              "4,000",
              "800",
              "60",
              "7"
            ]
          ]
        },
        "why": "Each slot is a power of ten; rounding replaces a number with a nearby, easier number.",
        "traditional": [
          "Round 6,748 to nearest hundred",
          "6,748 lies between 6,700 and 6,800 → 6,700."
        ],
        "real": [
          "Budget check: 19 notebooks at ₹48 each",
          "20 × ₹50 ≈ ₹1,000; exact ₹912. The estimate is a sanity check, not an invoice."
        ],
        "remember": "Place tells value; estimate before trusting a result.",
        "source": "Goldman §1.6; Blitzer P.1",
        "steps": [
          "Round 27.486 to hundredths.",
          "Keep 27.48; first discarded digit 6.",
          "Result 27.49."
        ],
        "trap": "Do not round intermediate results repeatedly unless a required convention demands it.",
        "extra": [
          "Estimate an invoice",
          "39×₹102≈40×₹100=₹4,000; exact amount ₹3,978."
        ]
      },
      "Powers": {
        "feel": "An exponent counts repeated factors, like growth branching at each step.",
        "visual": {
          "kind": "grid",
          "data": [
            3,
            3,
            9,
            "3 × 3 = 3² = 9"
          ]
        },
        "why": "3² is two factors of 3; adding one to the exponent adds one more factor.",
        "traditional": [
          "Find 2⁴",
          "2 × 2 × 2 × 2 = 16."
        ],
        "real": [
          "Storage: a complete binary decision tree has 2 choices per level",
          "At depth 6, 2⁶ = 64 possible paths, assuming both choices remain available."
        ],
        "remember": "Exponent = number of factors, not a multiplier."
      },
      "Division and remainder": {
        "feel": "Division is packing equal-sized groups; leftovers are what do not fit.",
        "visual": {
          "kind": "grid",
          "data": [
            4,
            4,
            14,
            "14 items → 3 complete groups of 4, 2 left"
          ]
        },
        "why": "Every extra complete group increases the quotient; a remainder as large as the divisor would make another group.",
        "traditional": [
          "53 ÷ 8",
          "8 × 6 = 48; 53 − 48 = 5, so quotient 6, remainder 5."
        ],
        "real": [
          "A warehouse has 97 items; boxes hold 12",
          "8 full boxes hold 96 items; 1 remains. A ninth box is needed if every item must ship."
        ],
        "remember": "Complete groups + leftover = original total."
      },
      "Word problems and perimeter": {
        "feel": "Turn a sentence into a picture before choosing an operation.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "February",
              14,
              40
            ],
            [
              "March",
              28,
              40
            ],
            [
              "January",
              38,
              40
            ]
          ]
        },
        "why": "The larger bar identifies the quantity that must be larger; totals and differences are distinct constraints.",
        "traditional": [
          "A rectangle is 9 cm by 5 cm",
          "Perimeter = 9+5+9+5 = 28 cm."
        ],
        "real": [
          "A 12 m by 8 m garden needs a fence with a 2 m opening",
          "2(12+8)−2 = 38 m of fencing."
        ],
        "remember": "Draw the relationship, then check every condition."
      },
      "Reversed digits": {
        "feel": "Reversing digits swaps tens and ones, not just their written positions.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Number",
              "Tens",
              "Ones"
            ],
            [
              "83",
              "80",
              "3"
            ],
            [
              "38",
              "30",
              "8"
            ],
            [
              "Difference",
              "50",
              "−5"
            ]
          ]
        },
        "why": "Swapping a and b replaces 10a+b by 10b+a, so the difference is 9(a−b).",
        "traditional": [
          "Find 92−29",
          "9(9−2)=63."
        ],
        "real": [
          "A ledger entry 64 is typed as 46",
          "The discrepancy is 18, divisible by 9. That is a useful clue, not proof of a transposition error."
        ],
        "remember": "A two-digit reversal changes value by a multiple of nine."
      },
      "Sets and mathematical membership": {
        "feel": "A set is like a collection of unique items. Membership asks whether one item belongs; a subset asks whether a whole collection fits inside another.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Notation",
              "Meaning",
              "Example"
            ],
            [
              "∈",
              "is an element",
              "3∈{1,3,5}"
            ],
            [
              "⊆",
              "is a subset",
              "{1,3}⊆{1,3,5}"
            ],
            [
              "∅",
              "empty set",
              "no elements"
            ]
          ]
        },
        "why": "Set notation specifies exactly which values we are discussing, rather than relying on ambiguous everyday language.",
        "traditional": [
          "Write {1,3,5,7} in set-builder notation",
          "{x∈ℤ : 1≤x≤7 and x is odd}."
        ],
        "real": [
          "Database of trade symbols",
          "If A={EURUSD,USDJPY}, EURUSD∈A; {EURUSD}⊆A. A duplicate symbol is not a new set member."
        ],
        "remember": "Membership is about an item; subset is about a collection.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1",
        "priority": "Core prerequisite",
        "steps": [
          "A={0,2,4}.",
          "0∈A, but {0}⊆A.",
          "∅⊆A and A⊆A; A is not a proper subset of itself."
        ],
        "trap": "The braces turn an element into a set; ∅ has no elements, whereas {∅} has one.",
        "extra": [
          "Set-builder translation",
          "{x∈ℤ: −2≤x<2}={−2,−1,0,1}."
        ]
      },
      "Set union and intersection": {
        "feel": "Imagine two filters on a list: OR keeps either match; AND keeps only shared matches.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Only A",
              "Both A and B",
              "Only B"
            ],
            [
              "1, 2",
              "3",
              "4"
            ],
            [
              "← union",
              "union",
              "union →"
            ]
          ]
        },
        "why": "The shared elements would be counted twice if we simply added the sizes; subtract the overlap once.",
        "traditional": [
          "A={2,4,6}, B={4,6,8}; union and intersection?",
          "Union={2,4,6,8}; intersection={4,6}."
        ],
        "real": [
          "Research screen",
          "40 stocks pass a liquidity filter, 25 pass a valuation filter, and 10 pass both. 55 pass at least one; 10 pass both."
        ],
        "remember": "Union is OR; intersection is AND.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1 (union/intersection explicit in Blitzer P.1).",
        "priority": "Core prerequisite"
      },
      "The real number system": {
        "feel": "Numbers live in nested families, like folders. Irrational numbers live alongside rational numbers within the real-number folder.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Family",
              "Examples"
            ],
            [
              "Natural",
              "1, 2, 3"
            ],
            [
              "Whole",
              "0, 1, 2"
            ],
            [
              "Integer",
              "−3, 0, 7"
            ],
            [
              "Rational",
              "−2/3, 0.125"
            ],
            [
              "Irrational",
              "√2, π"
            ],
            [
              "Real",
              "all rational and irrational"
            ]
          ]
        },
        "why": "Every integer can be written n/1. Rational decimals terminate or eventually repeat; irrational decimals never terminate or eventually repeat.",
        "traditional": [
          "Classify −7, 3/8, √9, √5",
          "−7 integer; 3/8 rational noninteger; √9=3 natural; √5 irrational. All real."
        ],
        "real": [
          "Programming",
          "An integer counter and a real-valued model are mathematically different. Floating-point software represents only approximations to many real numbers."
        ],
        "remember": "Every integer is rational; not every real number is rational.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1; Goldman §5.1",
        "priority": "Core prerequisite",
        "steps": [
          "√16=4 → natural, whole, integer, rational, real.",
          "−12/4=−3 → integer, rational, real.",
          "√12=2√3 → irrational, real."
        ],
        "trap": "A radical is not automatically irrational; a fraction is not automatically noninteger.",
        "extra": [
          "Classify 0.121212…",
          "Repeating decimal: rational, not integer."
        ]
      }
    },
    "exercises": [
      [
        "Easy",
        "Find 7³.",
        "Multiply three copies of 7.",
        "343"
      ],
      [
        "Applied",
        "A 91-item shipment uses cartons of 8. How many full cartons and leftovers?",
        "Divide and check the remainder.",
        "11 full cartons, 3 left."
      ],
      [
        "Challenge",
        "Two digits differ by 4. How much larger is the bigger two-digit arrangement?",
        "Compare tens and ones place values.",
        "36."
      ],
      [
        "Bridge",
        "Classify 0, −5, 7/9, √7; write {2,4,6} in set-builder form.",
        "A rational is p/q; distinguish elements and subsets.",
        "0 whole/integer/rational/real; −5 integer/rational/real; 7/9 rational/real; √7 irrational/real. {x∈ℤ: 2≤x≤6 and x even}."
      ],
      [
        "Extended practice",
        "Classify √49, −8/4, 0.1010010001… (with progressively longer zero blocks).",
        "Simplify and check whether the decimal eventually repeats.",
        "7 natural/whole/integer/rational/real; −2 integer/rational/real; last irrational/real."
      ]
    ]
  },
  "pa-02": {
    "concepts": {
      "Order of operations": {
        "feel": "Operations form a hierarchy: handle the inside of a box before what happens outside.",
        "visual": {
          "kind": "flow",
          "data": [
            "2 + 3(4+2)",
            "2 + 3×6",
            "2 + 18",
            "20"
          ]
        },
        "why": "Grouping specifies what is treated as one quantity; equal-precedence operations proceed left to right.",
        "traditional": [
          "18−6÷3×2",
          "18−2×2 = 14."
        ],
        "real": [
          "Three deliveries each have ₹80 goods and ₹15 fee, plus one ₹20 charge",
          "3(80+15)+20 = ₹305; adding the fee only once gives the wrong bill."
        ],
        "remember": "Group → powers → ×/÷ → +/−.",
        "source": "Blitzer P.1 printed p. 3; Goldman §1.7",
        "steps": [
          "(18−2³)/(2+3)",
          "=(18−8)/(5)",
          "=10/5=2."
        ],
        "trap": "Do not apply the denominator only to the last term of the numerator.",
        "extra": [
          "Evaluate 20−12÷3×2",
          "20−4×2=12; equal-priority operations go left to right."
        ]
      },
      "Commutative and associative laws": {
        "feel": "Rearranging identical pieces leaves the total unchanged.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Reorder",
              "Regroup"
            ],
            [
              "2+5=5+2",
              "(2+5)+4=2+(5+4)"
            ],
            [
              "3×4=4×3",
              "(2×3)×4=2×(3×4)"
            ]
          ]
        },
        "why": "Addition and multiplication allow these rearrangements; subtraction and division generally do not.",
        "traditional": [
          "Calculate 17+36+3 mentally",
          "(17+3)+36=56."
        ],
        "real": [
          "Count 4 shelves, 5 boxes per shelf, 6 items per box",
          "4×(5×6)=(4×5)×6=120 items."
        ],
        "remember": "Commutative = order; associative = grouping."
      },
      "Distributive law": {
        "feel": "A big rectangle can be split into smaller rectangles without changing its area.",
        "visual": {
          "kind": "grid",
          "data": [
            3,
            8,
            24,
            "3 rows × (5 blue + 3 green) = 15 + 9",
            5
          ]
        },
        "why": "Each of the three rows contains both parts, so both parts are multiplied.",
        "traditional": [
          "7(10−2)",
          "70−14=56."
        ],
        "real": [
          "Buy 6 packs at ₹120 with a ₹15 coupon on each pack",
          "6(120−15)=720−90=₹630."
        ],
        "remember": "Distribute to every term inside the bracket."
      },
      "Identity and zero": {
        "feel": "Zero adds nothing; one multiplies without resizing.",
        "visual": {
          "kind": "flow",
          "data": [
            "8 + 0 → 8",
            "8 × 1 → 8",
            "8 × 0 → 0"
          ]
        },
        "why": "Identity elements leave a value unchanged. Multiplication by zero collapses it; dividing by zero cannot undo multiplication uniquely.",
        "traditional": [
          "Simplify (9+0)×1",
          "9."
        ],
        "real": [
          "A strategy places no orders at a ₹25 per-order fee",
          "0×25=₹0 in variable fees; a fixed subscription could still remain."
        ],
        "remember": "Adding zero is not the same as multiplying by zero."
      },
      "Expressions, equations and area": {
        "feel": "An expression is a quantity; an equation compares two quantities.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Expression",
              "Equation"
            ],
            [
              "4+7",
              "4+7=11"
            ],
            [
              "Has a value",
              "Can be true or false"
            ]
          ]
        },
        "why": "Area counts equal square units: rows × columns. Equality asserts the two counts match.",
        "traditional": [
          "Find area of a 7×6 rectangle",
          "42 square units."
        ],
        "real": [
          "Flooring a 5 m × 4 m room with 0.5 m square tiles",
          "Area 20 m²; tile area 0.25 m²; 80 tiles before waste or cuts."
        ],
        "remember": "Expression = value; equation = equality."
      },
      "Closure, inverses and equality laws": {
        "feel": "Closure means the operation stays inside the same number family; inverses undo an operation.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Operation",
              "Undo",
              "Identity"
            ],
            [
              "Add a",
              "Add −a",
              "0"
            ],
            [
              "Multiply by a≠0",
              "Multiply by 1/a",
              "1"
            ],
            [
              "Equality",
              "Swap sides",
              "same solution"
            ]
          ]
        },
        "why": "These properties justify rearrangement and solving, rather than moving terms by an unexplained rule.",
        "traditional": [
          "Is ℕ closed under subtraction?",
          "No: 2−5=−3, which is not natural."
        ],
        "real": [
          "Data pipeline",
          "An integer-only storage type cannot represent every quotient. Dividing a count of 3 by 2 produces 1.5 mathematically."
        ],
        "remember": "An operation must be legal in the chosen number system.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1",
        "priority": "Core prerequisite",
        "steps": [
          "0=(1−1)a",
          "=a+(−1)a",
          "Thus (−1)a=−a."
        ],
        "trap": "A negative sign in front of a variable does not tell you the sign of its value.",
        "extra": [
          "If a=−8, find −a",
          "8."
        ]
      },
      "Integer exponent laws": {
        "feel": "Powers are counts of repeated multiplication; cancelling repeated factors subtracts their counts.",
        "visual": {
          "kind": "flow",
          "data": [
            "a³ × a²",
            "(a×a×a) × (a×a)",
            "a⁵"
          ]
        },
        "why": "When dividing matching powers, paired factors cancel. The zero and negative exponent rules extend this pattern consistently.",
        "traditional": [
          "Simplify (3x⁻² y³)² / (9y²)",
          "x⁻⁴ y⁴=y⁴/x⁴, x,y≠0."
        ],
        "real": [
          "Compute scaling",
          "A process doubles per round. Moving three rounds backward from a reference amount scales it by 2⁻³=1/8."
        ],
        "remember": "Same base: multiply → add exponents; divide → subtract; power of power → multiply.",
        "source": "Kaufmann–Schwitters §0.2; Kaufmann §1.2; Blitzer §P.2",
        "priority": "Core prerequisite",
        "steps": [
          "(6x²y⁻³)/(3x⁻¹y²)",
          "=(6/3)x^(2−(−1))y^(−3−2)",
          "=2x³/y⁵, x,y≠0."
        ],
        "trap": "Never add exponents when adding terms; x²+x³ is not x⁵.",
        "extra": [
          "Simplify (−2a²b⁻¹)³",
          "−8a⁶/b³, b≠0."
        ]
      }
    },
    "exercises": [
      [
        "Easy",
        "Evaluate 12−8÷2.",
        "Division before subtraction.",
        "8"
      ],
      [
        "Applied",
        "Four repair visits cost ₹150 plus ₹20 travel each, plus a single ₹30 fee. Total?",
        "Separate repeated and one-time costs.",
        "₹710."
      ],
      [
        "Challenge",
        "Explain why 10−(3−2) differs from (10−3)−2.",
        "Evaluate the brackets.",
        "9 versus 5; subtraction is not associative."
      ],
      [
        "Bridge",
        "Simplify (2a⁻³ b²)²/(4a⁻¹ b), a,b≠0.",
        "Use product, quotient and power laws.",
        "b³/a⁵."
      ],
      [
        "Extended practice",
        "Evaluate (25−3²)/(2+2) and simplify (a⁻²b³)⁻² for a,b≠0.",
        "Treat the fraction bar as grouping; power of a power.",
        "4; a⁴/b⁶."
      ]
    ]
  },
  "pa-03": {
    "concepts": {
      "Language of algebra": {
        "feel": "A variable is a slot that can hold different numbers; a coefficient says how many copies.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Term",
              "Coefficient",
              "Variable part"
            ],
            [
              "4x²",
              "4",
              "x²"
            ],
            [
              "−2x",
              "−2",
              "x"
            ],
            [
              "9",
              "9",
              "constant"
            ]
          ]
        },
        "why": "Changing x changes the value of a term; the coefficient remains its multiplier.",
        "traditional": [
          "Identify coefficient of −6y",
          "−6."
        ],
        "real": [
          "Taxi model: fare = 40+15d",
          "₹40 fixed; ₹15 per km; d is distance. For 8 km, ₹160 (simplified fare model)."
        ],
        "remember": "Variable changes; coefficient scales."
      },
      "Like terms": {
        "feel": "You can count apples with apples, but apples and oranges are different categories.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "3x",
              3,
              8
            ],
            [
              "5x",
              5,
              8
            ],
            [
              "8x",
              8,
              8
            ],
            [
              "2y",
              2,
              8
            ]
          ]
        },
        "why": "Distributivity lets 3x+5x=(3+5)x; x and y cannot be combined unless a relationship is known.",
        "traditional": [
          "6a²−2a²+3a",
          "4a²+3a."
        ],
        "real": [
          "Two suppliers deliver 8 identical monitors and 5 more, plus 3 keyboards",
          "13 monitors and 3 keyboards; not 16 monitors."
        ],
        "remember": "Match variable and exponent before combining."
      },
      "Substitution": {
        "feel": "Substitution is filling a named slot, then following the recipe.",
        "visual": {
          "kind": "flow",
          "data": [
            "2x² + 1",
            "x = −4",
            "2(−4)² + 1",
            "33"
          ]
        },
        "why": "Parentheses preserve the entire substituted value including its sign.",
        "traditional": [
          "Evaluate 3a−2b for a=4, b=−3",
          "12−(−6)=18."
        ],
        "real": [
          "A function fee(n)=25+2n models an API bill in rupees",
          "For 150 requests, fee(150)=₹325 under this hypothetical pricing."
        ],
        "remember": "Substitute with parentheses, then evaluate.",
        "source": "Blitzer P.1; Kaufmann–Schwitters §0.1",
        "steps": [
          "For a=−2, b=3, evaluate (a−b)²/(b+2).",
          "=(-2−3)²/(3+2)",
          "=25/5=5."
        ],
        "trap": "Substitute the entire signed value inside parentheses.",
        "extra": [
          "Undefined input",
          "f(t)=10/(t−4) cannot be evaluated at t=4."
        ]
      },
      "Volume": {
        "feel": "Volume is stacking layers of area, like layers of cubes in a box.",
        "visual": {
          "kind": "grid",
          "data": [
            3,
            4,
            12,
            "One layer: 3 × 4 = 12 cubes; 5 layers = 60 cubes"
          ]
        },
        "why": "Each layer contains length×width unit cubes, repeated height times.",
        "traditional": [
          "A box 5×3×2 cm",
          "30 cm³."
        ],
        "real": [
          "A tank is 0.8 m × 0.5 m × 0.4 m internally",
          "0.16 m³ = 160 litres when full; actual usable capacity may be lower."
        ],
        "remember": "Volume = area of a layer × number of layers."
      },
      "Monomials, polynomials and degree": {
        "feel": "A polynomial is a recipe made of constant, linear, square, cube and higher whole-power pieces.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Expression",
              "Type",
              "Degree"
            ],
            [
              "7x²",
              "Monomial",
              "2"
            ],
            [
              "x²−3",
              "Binomial",
              "2"
            ],
            [
              "2x³+x−4",
              "Trinomial",
              "3"
            ],
            [
              "1/x + 1",
              "Not polynomial",
              "—"
            ]
          ]
        },
        "why": "Nonnegative whole exponents make polynomial operations finite and predictable.",
        "traditional": [
          "Classify 3x²y³−2xy+7",
          "Three terms; total degree 5."
        ],
        "real": [
          "Modelling",
          "A hypothetical cost model C(q)=100+4q+0.1q² includes fixed, linear and increasing marginal cost terms."
        ],
        "remember": "Polynomial powers are nonnegative whole numbers.",
        "source": "Kaufmann–Schwitters §0.3; Kaufmann §1.3; Blitzer §P.4; Goldman §§6.1–6.5",
        "priority": "Core prerequisite"
      },
      "Polynomial arithmetic and division by monomials": {
        "feel": "Polynomial multiplication is a grid: every row term must meet every column term.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "×",
              "x",
              "−4"
            ],
            [
              "2x",
              "2x²",
              "−8x"
            ],
            [
              "3",
              "3x",
              "−12"
            ]
          ]
        },
        "why": "Distributivity generates every product; collecting like terms finishes the computation.",
        "traditional": [
          "Expand (x+2)(x²−3x+4)",
          "x³−x²−2x+8."
        ],
        "real": [
          "Revenue model",
          "If quantity is q and price per unit is 100−2q, revenue q(100−2q)=100q−2q², for feasible nonnegative q and price."
        ],
        "remember": "Every term times every term; then collect.",
        "source": "Kaufmann–Schwitters §0.3; Kaufmann §1.3; Blitzer §P.4; Goldman §§6.1–6.5",
        "priority": "Core prerequisite",
        "steps": [
          "(3x²−2x+1)−(x²+5x−4)",
          "=3x²−2x+1−x²−5x+4",
          "=2x²−7x+5."
        ],
        "trap": "FOIL works only for two binomials; general distribution works for every polynomial.",
        "extra": [
          "Divide (12x⁴−8x²+4x)/(4x)",
          "3x³−2x+1, x≠0."
        ]
      },
      "Special products and Pascal's triangle": {
        "feel": "Squaring a sum creates two squares and two cross-rectangles. The cross terms are real pieces, not optional extras.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "×",
              "a",
              "b"
            ],
            [
              "a",
              "a²",
              "ab"
            ],
            [
              "b",
              "ab",
              "b²"
            ]
          ]
        },
        "why": "The grid explains the two ab terms. Repeated distribution gives binomial coefficients, e.g. row n=4: 1,4,6,4,1.",
        "traditional": [
          "Expand (2x−3)²",
          "4x²−12x+9."
        ],
        "real": [
          "Area planning",
          "Increasing both sides of a square from 10 m to 12 m adds 2×10×2+2²=44 m², not 4 m²."
        ],
        "remember": "A square of a sum has cross terms.",
        "source": "Kaufmann–Schwitters §0.3; Kaufmann §1.3; Blitzer §P.4; Goldman §§6.1–6.5; binomial expansion emphasized in Kaufmann.",
        "priority": "Core prerequisite",
        "steps": [
          "(x−2)³",
          "=x³+3x²(−2)+3x(−2)²+(−2)³",
          "=x³−6x²+12x−8."
        ],
        "trap": "A cube of a difference alternates signs; (a−b)³≠a³−b³.",
        "extra": [
          "Expand (x+1)⁴",
          "x⁴+4x³+6x²+4x+1."
        ]
      },
      "Geometry reference: area, volume and surface area": {
        "feel": "Area counts flat coverage, volume counts stacked layers, and surface area counts the wrapping material.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Measure",
              "Example",
              "Units"
            ],
            [
              "Area",
              "Circle: πr²",
              "m²"
            ],
            [
              "Volume",
              "Cylinder: πr²h",
              "m³"
            ],
            [
              "Surface area",
              "Closed cylinder: 2πr²+2πrh",
              "m²"
            ]
          ]
        },
        "why": "Pyramids and cones occupy one-third of a prism/cylinder with equal base area and height; volume and surface area solve different questions.",
        "traditional": [
          "Triangle b=10,h=6; cone r=3,h=4",
          "Triangle area 30; cone volume 12π."
        ],
        "real": [
          "Manufacturing",
          "A closed cylinder r=0.5 m,h=2 m holds 0.5π m³ and needs 2.5π m² of material before seam/waste allowances."
        ],
        "remember": "Square units cover; cubic units fill.",
        "source": "Goldman §§8.1–8.8; college-book geometry reference pages.",
        "priority": "Useful geometry foundation"
      },
      "Polynomial long division and fractional-power factoring": {
        "feel": "Long division removes the biggest remaining term each time; exponent factoring removes the shared repeated power.",
        "visual": {
          "kind": "flow",
          "data": [
            "x²+3x+2",
            "subtract x(x+1) → 2x+2",
            "subtract 2(x+1) → 0",
            "quotient x+2"
          ]
        },
        "why": "Each step preserves P=DQ+R while decreasing remainder degree; factoring powers reverses distributivity.",
        "traditional": [
          "Divide x²+4x+5 by x+2",
          "Quotient x+2, remainder 1."
        ],
        "real": [
          "Model simplification",
          "(q²+5q+6)/(q+2) simplifies to q+3 where q≠−2; useful for reducing symbolic models."
        ],
        "remember": "Leading term first; verify quotient times divisor plus remainder.",
        "source": "Goldman §6.5; Blitzer §P.5 fractional powers; college main polynomial division chapters.",
        "priority": "Mixed: fractional-power factoring is core in Blitzer P.5; long division is a preview"
      },
      "Polygons, polyhedra and angle sums": {
        "feel": "A polygon is a boundary; a polyhedron is a solid made of flat boundaries.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Shape",
              "Vertices",
              "Edges",
              "Faces"
            ],
            [
              "Tetrahedron",
              "4",
              "6",
              "4"
            ],
            [
              "Cube",
              "8",
              "12",
              "6"
            ],
            [
              "Octahedron",
              "6",
              "12",
              "8"
            ]
          ]
        },
        "why": "Each diagonal connects two nonadjacent vertices, so count n(n−3) ordered pairs and divide by two. Splitting a convex n-gon into n−2 triangles yields the angle sum.",
        "traditional": [
          "Find diagonals of an octagon",
          "8×5/2=20."
        ],
        "real": [
          "Computer graphics",
          "A cube mesh has 8 vertices, 12 edges and 6 quadrilateral faces; Euler's relation checks the basic topology."
        ],
        "remember": "Count the structure, not just the shape.",
        "source": "Goldman §§8.1–8.2 printed pp. 205–213",
        "priority": "Geometry enrichment",
        "steps": [
          "n=8",
          "Interior sum=(8−2)180=1080°.",
          "Regular interior angle=135°; exterior turn=45°."
        ],
        "trap": "Euler's relation here applies to convex polyhedra, not arbitrary meshes with holes."
      },
      "Triangles, quadrilaterals and angle measurement": {
        "feel": "Shapes can belong to more than one family, just like number sets.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Shape",
              "Key condition"
            ],
            [
              "Parallelogram",
              "Two pairs parallel sides"
            ],
            [
              "Rectangle",
              "Four right angles"
            ],
            [
              "Rhombus",
              "Four equal sides"
            ],
            [
              "Square",
              "Four right angles and equal sides"
            ]
          ]
        },
        "why": "Angle and side constraints define the family; satisfying multiple constraints creates overlapping categories.",
        "traditional": [
          "Convert 12°30′36″ to decimal degrees",
          "12+30/60+36/3600=12.51°."
        ],
        "real": [
          "CAD drawing",
          "A rectangular panel with equal side lengths is a square; software can preserve both parallelism and right-angle constraints."
        ],
        "remember": "Classify by properties, not appearance.",
        "source": "Goldman §8.2 printed pp. 210–213",
        "priority": "Geometry enrichment",
        "steps": [
          "Triangle angles 35° and 65°.",
          "Third=180−35−65=80°.",
          "All acute; angle measures all distinct, so scalene."
        ],
        "trap": "A straight angle is not obtuse; a full turn is not an obtuse angle."
      },
      "Compare mathematical models against observations": {
        "feel": "A model is a map of a relationship, not the world itself.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Period",
              "Observed",
              "Model 80+12t",
              "Difference"
            ],
            [
              "1",
              "90",
              "92",
              "−2"
            ],
            [
              "2",
              "110",
              "104",
              "6"
            ],
            [
              "3",
              "115",
              "116",
              "−1"
            ]
          ]
        },
        "why": "Comparing predictions with observations reveals where a formula works or misses; a model may be useful even when imperfect.",
        "traditional": [
          "Compare models 10+3t and 9+4t at t=4 when observed=24",
          "Predictions 22 and 25; second is closer at that observation."
        ],
        "real": [
          "Trading research",
          "A cost model predicts ₹104 and realized execution cost is ₹110; the ₹6 residual may reflect omitted slippage."
        ],
        "remember": "Define, evaluate, compare, qualify.",
        "source": "Blitzer P.1 printed pp. 3–4 and Chapter P review",
        "priority": "Core modelling practice",
        "steps": [
          "Identify t and its time origin.",
          "Substitute the correct t.",
          "Compute observed minus predicted; interpret in original units."
        ],
        "trap": "One accurate prediction does not establish that the model is reliable."
      }
    },
    "exercises": [
      [
        "Easy",
        "Simplify 9x−4x+2.",
        "Combine coefficients only.",
        "5x+2."
      ],
      [
        "Applied",
        "A subscription charges ₹200 plus ₹4 per use. Cost for 35 uses?",
        "Substitute 35 into C=200+4n.",
        "₹340."
      ],
      [
        "Challenge",
        "Evaluate 2a²−3b if a=−3,b=−2.",
        "Use parentheses for both inputs.",
        "24."
      ],
      [
        "Bridge",
        "Expand (2x−5)² and (x−3)(x²+3x+9).",
        "Use cross terms and difference of cubes.",
        "4x²−20x+25; x³−27."
      ],
      [
        "Extended practice",
        "Subtract (2x²−3x+7) from (5x²+x−1). Expand (2x+1)³.",
        "Distribute the subtraction sign and use cube cross terms.",
        "3x²+4x−8; 8x³+12x²+6x+1."
      ],
      [
        "Extended practice",
        "A regular decagon: find the interior-angle sum, each exterior turn and number of diagonals.",
        "Use n=10 in the three formulas.",
        "1440°, 36°, 35 diagonals."
      ]
    ]
  },
  "pa-04": {
    "concepts": {
      "Equality": {
        "feel": "An equation is a balanced scale: change both sides the same way to keep balance.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "x + 4",
              12,
              12
            ],
            [
              "12",
              12,
              12
            ],
            [
              "x after −4",
              8,
              12
            ],
            [
              "12 after −4",
              8,
              12
            ]
          ]
        },
        "why": "Subtracting equal quantities preserves equality. Multiplying or dividing by nonzero quantities preserves the solution set.",
        "traditional": [
          "x−9=13",
          "Add 9 to both sides → x=22."
        ],
        "real": [
          "A prepaid balance plus ₹250 top-up equals ₹900",
          "Original balance ₹650; subtract the top-up from both sides."
        ],
        "remember": "Same valid operation, both sides."
      },
      "Inverse operations": {
        "feel": "Solving reverses the journey from input to output.",
        "visual": {
          "kind": "flow",
          "data": [
            "x",
            "× 4",
            "+ 7",
            "31"
          ]
        },
        "why": "Reverse the last operation first: −7 then ÷4. This undoes the entire composition.",
        "traditional": [
          "5x−6=29",
          "Add 6 → 35; divide by 5 → 7."
        ],
        "real": [
          "A bill has 3 identical service units and a ₹90 fixed charge; total ₹690",
          "(690−90)/3=₹200 per unit."
        ],
        "remember": "Undo the last action first."
      },
      "Word statements": {
        "feel": "A comparison sentence tells you which bar is longer; a total connects all bars.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "A",
              20,
              30
            ],
            [
              "B = A + 3",
              23,
              30
            ],
            [
              "C = B + 4",
              27,
              30
            ]
          ]
        },
        "why": "Represent the smallest unknown as x and express every other quantity relative to it. Sum the expressions, then verify.",
        "traditional": [
          "A+B=42 and B=A+6",
          "2A+6=42 → A=18, B=24."
        ],
        "real": [
          "₹90,000 split between two accounts, B receives ₹10,000 more than A",
          "2A+10000=90000 → A=₹40,000, B=₹50,000."
        ],
        "remember": "More than tells the direction, not which arithmetic step to use."
      },
      "Rearranging formulas": {
        "feel": "A formula is a relationship you can view from different directions.",
        "visual": {
          "kind": "flow",
          "data": [
            "C = p × q",
            "C ÷ q = p",
            "C ÷ p = q"
          ]
        },
        "why": "Isolate a symbol using inverse operations, and keep track of nonzero divisors and units.",
        "traditional": [
          "Rearrange V=lwh for h",
          "h=V/(lw), if lw≠0."
        ],
        "real": [
          "₹1,800 buys 12 identical units, ignoring fees",
          "p=C/q=₹150 per unit."
        ],
        "remember": "Rearrange relationships, don't memorize duplicate formulas."
      },
      "Pattern recognition": {
        "feel": "Patterns are clues to a rule; a rule predicts new cases.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "n",
              "1",
              "2",
              "3",
              "4",
              "5"
            ],
            [
              "value",
              "5",
              "8",
              "11",
              "14",
              "17"
            ],
            [
              "change",
              "—",
              "+3",
              "+3",
              "+3",
              "+3"
            ]
          ]
        },
        "why": "Constant first differences suggest a linear rule. The observed pattern alone cannot prove all future terms.",
        "traditional": [
          "Extend 7,11,15,19 with constant difference",
          "Next is 23; model 4n+3 starting at n=1."
        ],
        "real": [
          "A service has ₹100 setup plus ₹20 for each job",
          "C(n)=100+20n; 10 jobs cost ₹300."
        ],
        "remember": "Observe → propose → test."
      },
      "Multi-step equations and rational equations": {
        "feel": "An equation is a balance; clearing denominators is scaling both pans by the same allowed factor.",
        "visual": {
          "kind": "flow",
          "data": [
            "2/x + 1/3 = 1",
            "x≠0; multiply by 3x",
            "6+x=3x",
            "x=3; check"
          ]
        },
        "why": "Multiplying by a denominator that might be zero is safe only after excluding its zeros. Equal terms may cancel completely, producing a true or false statement.",
        "traditional": [
          "Solve (x²−4)/(x−2)=4",
          "x≠2; simplifies to x+2=4 ⇒ x=2, excluded; no solution."
        ],
        "real": [
          "Rate planning",
          "Two independent machines finish jobs at rates 1/6 and 1/3 job/hour. Together 1/t=1/6+1/3, so t=2 hours at constant rates."
        ],
        "remember": "Check the original equation, especially after clearing denominators.",
        "source": "Goldman §§3.2, 5.3–5.7; rational expressions in all college reviews; Blitzer §1.2.",
        "priority": "Essential bridge practice",
        "steps": [
          "(2x−1)/3 + x/2 = 4",
          "Multiply every term by 6: 2(2x−1)+3x=24.",
          "7x−2=24 ⇒ x=26/7."
        ],
        "trap": "An equation can have no solutions or all allowed inputs as solutions, not just a single number.",
        "extra": [
          "Classify 3(x+2)=3x+6 and 3(x+2)=3x+7",
          "Identity for all real x; contradiction, no solution."
        ]
      },
      "Zero-product rule and quadratic preview": {
        "feel": "A product can be zero only when at least one factor is zero. A quadratic may cross zero twice, touch once, or never cross.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "x",
              "2",
              "3",
              "3.5",
              "4",
              "5"
            ],
            [
              "(x−3)(x−4)",
              "2",
              "0",
              "−0.25",
              "0",
              "2"
            ]
          ]
        },
        "why": "Completing the square and taking square roots gives the quadratic formula. Factor when easy; use the formula for general quadratics.",
        "traditional": [
          "Solve x²+6x+5=0",
          "(x+1)(x+5)=0 ⇒ x=−1,−5."
        ],
        "real": [
          "Break-even model",
          "Hypothetical profit P(q)=−q²+10q−16 has zeros at q=2 and q=8. The full graph and optimization are later college-algebra topics."
        ],
        "remember": "Set equal to zero before using the zero-product rule.",
        "source": "Goldman §§6.7, 11.1–11.5; college texts' main equation chapters.",
        "priority": "Preview — formal mastery in College Algebra",
        "steps": [
          "Solve x²+8x−9=0.",
          "x²+8x=9; add 16 to both sides.",
          "(x+4)²=25 ⇒ x+4=±5.",
          "x=1 or −9; verify both."
        ],
        "trap": "Taking a square root when solving requires both signs, unlike evaluating a principal radical.",
        "extra": [
          "Use formula for 2x²−3x−2=0",
          "D=25; x=(3±5)/4, so 2 or −1/2."
        ]
      },
      "Physical models: balance, motion and parallel rates": {
        "feel": "A physical balance compares turning effects, not just weights; parallel paths combine rates rather than raw times or resistances.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Left side",
              "Pivot",
              "Right side"
            ],
            [
              "60 N × 1 m",
              "balanced",
              "20 N × 3 m"
            ]
          ]
        },
        "why": "Equal torques balance; parallel reciprocals add because conductances add. Keep units and assumptions explicit.",
        "traditional": [
          "Two ideal resistors of 6 Ω and 3 Ω in parallel",
          "1/R=1/6+1/3=1/2 ⇒ R=2 Ω."
        ],
        "real": [
          "Motion model",
          "Two vehicles travel toward each other from 150 km apart at constant speeds 60 and 40 km/h; meet after 150/(60+40)=1.5 h."
        ],
        "remember": "Model the relationship first; check units and limiting cases.",
        "source": "Goldman §§3.3–3.4, 5.8 (electronics optional).",
        "priority": "Useful modelling enrichment"
      },
      "Radical equations and extraneous solutions": {
        "feel": "Squaring loses sign information; two different numbers can have the same square.",
        "visual": {
          "kind": "flow",
          "data": [
            "√(x+5)=x−1",
            "Square → x²−3x−4=0",
            "Candidates 4, −1",
            "Check original → 4 only"
          ]
        },
        "why": "Equality implies equality of squares, but equal squares can come from opposites. Checking recovers the original conditions.",
        "traditional": [
          "Solve √(2x+3)=x",
          "x≥0; x²−2x−3=0 ⇒ x=3 or −1; only 3."
        ],
        "real": [
          "Measurement",
          "If an inferred physical length is a square root, any negative candidate obtained after squaring must be rejected."
        ],
        "remember": "Squaring creates candidates, not guaranteed solutions.",
        "source": "Goldman §10.6; later college miscellaneous equations.",
        "priority": "Preview — full study in College Algebra"
      }
    },
    "exercises": [
      [
        "Easy",
        "Solve 7x−5=30.",
        "Undo subtraction first.",
        "x=5."
      ],
      [
        "Applied",
        "Two bins contain 54 items total. B has 8 more than A. Find both.",
        "A=x, B=x+8.",
        "A=23, B=31."
      ],
      [
        "Challenge",
        "A bill doubles after a ₹50 addition, then ₹20 is removed; final ₹280. Original?",
        "Undo actions backward.",
        "₹100."
      ],
      [
        "Bridge",
        "Solve 3/(x−1)=2/(x+1). Verify.",
        "Exclude ±1 and clear denominators.",
        "x=−5; substitution gives −1/2 on both sides."
      ],
      [
        "Extended practice",
        "Solve (x−1)/4+(x+2)/6=3. Then solve x²−10x+9=0 by completing the square.",
        "LCD 12; add 25 to complete the square in the second.",
        "x=7; (x−5)²=16 ⇒ x=1,9."
      ]
    ]
  },
  "pa-05": {
    "concepts": {
      "Decimal operations": {
        "feel": "A decimal is a place-value system continued to the right of the ones place.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Ones",
              ".",
              "Tenths",
              "Hundredths",
              "Thousandths"
            ],
            [
              "2",
              ".",
              "0",
              "7",
              "5"
            ],
            [
              "2",
              "",
              "0",
              "0.07",
              "0.005"
            ]
          ]
        },
        "why": "Align equal units when adding; multiplying combines place values; division can scale both operands equally.",
        "traditional": [
          "3.7+0.085",
          "3.700+0.085=3.785."
        ],
        "real": [
          "A 2.4 kg bag costs ₹52.50 per kg",
          "2.4×52.50=₹126."
        ],
        "remember": "Align places, not just the rightmost digits."
      },
      "Powers of ten": {
        "feel": "Moving one place changes a digit's value by a factor of ten.",
        "visual": {
          "kind": "flow",
          "data": [
            "0.347",
            "×10 → 3.47",
            "×10 → 34.7",
            "×10 → 347"
          ]
        },
        "why": "Multiplying by ten makes every digit ten times more valuable; the decimal point is a convenient notation.",
        "traditional": [
          "0.056×1000",
          "56."
        ],
        "real": [
          "A lab records 0.006 m",
          "Multiply by 1000 mm/m → 6 mm."
        ],
        "remember": "Digits change place; the value scales by ten."
      },
      "Scientific notation": {
        "feel": "Scientific notation separates significant scale from size.",
        "visual": {
          "kind": "flow",
          "data": [
            "0.000072",
            "7.2 × 0.00001",
            "7.2 × 10⁻⁵"
          ]
        },
        "why": "The coefficient records the leading scale; the exponent indicates the power of ten needed to reconstruct the number.",
        "traditional": [
          "Write 8,300,000 in scientific notation",
          "8.3×10⁶."
        ],
        "real": [
          "A simulation stores 3.2 million rows",
          "3.2×10⁶ rows; at 16 bytes each, roughly 5.12×10⁷ bytes before overhead."
        ],
        "remember": "Coefficient × power of ten."
      },
      "Frequency": {
        "feel": "Frequency is a tally of how often a result occurs.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "0 calls",
              3,
              8
            ],
            [
              "1 call",
              5,
              8
            ],
            [
              "2 calls",
              8,
              8
            ],
            [
              "3 calls",
              4,
              8
            ]
          ]
        },
        "why": "Each observation contributes once to its category; the sum of counts should equal the sample size.",
        "traditional": [
          "Counts 4,6,9",
          "Total frequency = 19."
        ],
        "real": [
          "20 monitored days: 3 with no alerts, 5 with one, 8 with two, 4 with three",
          "Total days=20; total alerts=0×3+1×5+2×8+3×4=33."
        ],
        "remember": "Frequency counts observations, not their values."
      },
      "Scientific notation calculations and significant scale": {
        "feel": "Scientific notation separates the size of the number from its leading digits, like a measuring scale.",
        "visual": {
          "kind": "flow",
          "data": [
            "3×10⁵ × 4×10⁻²",
            "12×10³",
            "1.2×10⁴"
          ]
        },
        "why": "Integer exponent rules manage the powers of ten; aligning powers for sums makes the units comparable.",
        "traditional": [
          "Calculate (6×10⁻⁴)/(3×10²)",
          "2×10⁻⁶."
        ],
        "real": [
          "Backtest storage",
          "2.5×10⁶ observations at 32 bytes each require 8×10⁷ bytes (80 MB in decimal units), before metadata and overhead."
        ],
        "remember": "Normalize at the end; align exponents before adding.",
        "source": "Kaufmann–Schwitters §0.2; Kaufmann §1.2; Blitzer §P.2",
        "priority": "Core prerequisite"
      }
    },
    "exercises": [
      [
        "Easy",
        "Calculate 0.24×0.3.",
        "Count decimal places.",
        "0.072."
      ],
      [
        "Applied",
        "A 1.75 kg purchase at ₹84/kg costs how much?",
        "Multiply units by price per unit.",
        "₹147."
      ],
      [
        "Challenge",
        "Write 0.0000036 in normalized scientific notation.",
        "Move the coefficient to the interval [1,10).",
        "3.6×10⁻⁶."
      ],
      [
        "Bridge",
        "Compute (4×10⁻⁵)(8×10⁷) and normalize.",
        "Multiply coefficients and add exponents.",
        "3.2×10³."
      ],
      [
        "Extended practice",
        "Compute (7.2×10⁶)+(4.5×10⁵) and normalize.",
        "Align powers of ten first.",
        "7.65×10⁶."
      ]
    ]
  },
  "pa-06": {
    "concepts": {
      "Factors and multiples": {
        "feel": "Factors fit inside a number exactly; multiples are repeated copies.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Factors of 18",
              "Multiples of 18"
            ],
            [
              "1, 2, 3, 6, 9, 18",
              "0, 18, 36, 54, …"
            ]
          ]
        },
        "why": "a divides b exactly if b=a×k for an integer k. The same equation says b is a multiple of a.",
        "traditional": [
          "List factor pairs of 28",
          "1×28, 2×14, 4×7."
        ],
        "real": [
          "A workshop has 36 screws to pack in identical packs without leftovers",
          "Pack sizes 6 or 9 work; size 8 does not."
        ],
        "remember": "Factors fit; multiples grow."
      },
      "Divisibility shortcuts": {
        "feel": "Divisibility rules spot patterns in decimal places instead of using long division.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Number",
              "Check",
              "Result"
            ],
            [
              "234",
              "2+3+4=9",
              "Divisible by 3 and 9"
            ],
            [
              "316",
              "16 ÷ 4",
              "Divisible by 4"
            ],
            [
              "126",
              "Even; digit sum 9",
              "Divisible by 6"
            ]
          ]
        },
        "why": "For 3 and 9, each power of ten has remainder 1 when divided by the divisor, so the digit sum has the same remainder.",
        "traditional": [
          "Is 735 divisible by 3,5,9?",
          "Digit sum 15 → yes for 3, no for 9; ends in 5 → yes for 5."
        ],
        "real": [
          "A batch of 1,248 records is split into groups of 8",
          "Last three digits 248 divide by 8 → all records fit; 156 groups."
        ],
        "remember": "Test divisibility before dividing."
      },
      "Prime and composite": {
        "feel": "A prime has no smaller positive building blocks except one and itself.",
        "visual": {
          "kind": "grid",
          "data": [
            3,
            5,
            15,
            "15 can form 3 × 5; 13 cannot form a nontrivial rectangle"
          ]
        },
        "why": "A composite has a nontrivial factor pair. To test primality, only test prime divisors up to its square root.",
        "traditional": [
          "Is 77 prime?",
          "No: 7×11."
        ],
        "real": [
          "A developer checks whether a 37-item batch can split into equal smaller nontrivial groups",
          "37 is prime; only group sizes 1 and 37 fit exactly."
        ],
        "remember": "Prime = exactly two positive factors."
      },
      "Prime factorization": {
        "feel": "Break a composite into prime building blocks until no branch can be split further.",
        "visual": {
          "kind": "tree",
          "data": [
            "84",
            "7",
            "12",
            "3",
            "4",
            "2",
            "2"
          ]
        },
        "why": "Different factor trees give the same prime factors up to their order; multiplying the leaves reconstructs the original.",
        "traditional": [
          "Factor 90",
          "9×10=3²×2×5."
        ],
        "real": [
          "A system repeats a task every 60 seconds",
          "60=2²×3×5; the prime structure helps compare it with other intervals."
        ],
        "remember": "Stop only at prime leaves."
      },
      "GCF and LCM": {
        "feel": "GCF keeps what both numbers share; LCM collects enough prime factors for both.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Prime",
              "18",
              "24",
              "GCF",
              "LCM"
            ],
            [
              "2",
              "2¹",
              "2³",
              "2¹",
              "2³"
            ],
            [
              "3",
              "3²",
              "3¹",
              "3¹",
              "3²"
            ],
            [
              "Result",
              "18",
              "24",
              "6",
              "72"
            ]
          ]
        },
        "why": "A shared divisor cannot exceed either exponent; a common multiple needs at least each number's exponent.",
        "traditional": [
          "Find GCF and LCM of 30 and 42",
          "GCF=6; LCM=210."
        ],
        "real": [
          "Two data feeds refresh every 8 and 12 seconds from the same start",
          "Next simultaneous refresh after LCM(8,12)=24 seconds."
        ],
        "remember": "GCF = overlap; LCM = meet again."
      },
      "Patterns and bar graphs": {
        "feel": "A bar makes a quantity visible; a pattern turns a sequence into a prediction.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Week 1",
              6,
              15
            ],
            [
              "Week 2",
              9,
              15
            ],
            [
              "Week 3",
              12,
              15
            ],
            [
              "Week 4",
              15,
              15
            ]
          ]
        },
        "why": "Equal increments support a linear model; a bar graph compares categories from a common zero baseline.",
        "traditional": [
          "Sequence 5,9,13,17",
          "With constant difference 4, f(n)=4n+1."
        ],
        "real": [
          "A team clears 6, 9, 12, 15 tickets in four weeks",
          "If the increase of 3 continues, week five would be 18; this is a projection, not a certainty."
        ],
        "remember": "Bars compare; patterns predict conditionally."
      },
      "Factoring: common factors and grouping": {
        "feel": "Factoring is unpacking a sum into the repeated pieces that built it.",
        "visual": {
          "kind": "flow",
          "data": [
            "xy+2x+3y+6",
            "x(y+2)+3(y+2)",
            "(x+3)(y+2)"
          ]
        },
        "why": "Each factored term is a reverse use of distributivity.",
        "traditional": [
          "Factor 12a³b−8a²b²",
          "4a²b(3a−2b)."
        ],
        "real": [
          "Inventory",
          "A company buys x cartons of 12 units and y cartons of 12 units. Total 12x+12y=12(x+y); shared capacity is explicit."
        ],
        "remember": "Expand to check; factor to expose structure.",
        "source": "Kaufmann–Schwitters §0.4; Kaufmann §1.4; Blitzer §P.5; Goldman §6.6",
        "priority": "Core prerequisite",
        "steps": [
          "3x(x−2)+5(2−x)",
          "=3x(x−2)−5(x−2)",
          "=(x−2)(3x−5)."
        ],
        "trap": "After grouping, the brackets must match exactly, including signs.",
        "extra": [
          "Factor −8x³+12x²",
          "−4x²(2x−3)."
        ]
      },
      "Factoring quadratics and special patterns": {
        "feel": "Factoring a quadratic means reconstructing the two sides of its multiplication rectangle.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "×",
              "2x",
              "3"
            ],
            [
              "3x",
              "6x²",
              "9x"
            ],
            [
              "1",
              "2x",
              "3"
            ]
          ]
        },
        "why": "Middle terms are the sum of cross-products; the product and sum conditions are consequences of multiplication.",
        "traditional": [
          "Factor x²−5x+6 and 8x³−27",
          "(x−2)(x−3); (2x−3)(4x²+6x+9)."
        ],
        "real": [
          "Geometry",
          "An area A=x²+7x+12 can be modelled by side lengths x+3 and x+4 where both are positive."
        ],
        "remember": "Check GCF first, then pattern, then trinomial or grouping.",
        "source": "Kaufmann–Schwitters §0.4; Kaufmann §1.4; Blitzer §P.5; Goldman §6.6",
        "priority": "Core prerequisite",
        "steps": [
          "Factor 18x⁴−32.",
          "=2(9x⁴−16)",
          "=2(3x²−4)(3x²+4), complete over integers."
        ],
        "trap": "A sum of squares is not a difference of squares. Factor completely, not merely once.",
        "extra": [
          "Nonmonic trial method",
          "8x²+10x+3=(4x+3)(2x+1); cross terms 4x+6x."
        ]
      }
    },
    "exercises": [
      [
        "Easy",
        "Prime-factorize 126.",
        "Break into prime factors.",
        "2×3²×7."
      ],
      [
        "Applied",
        "Two timers repeat at 9 and 15 minutes. When next together?",
        "Find the least common multiple.",
        "45 minutes."
      ],
      [
        "Challenge",
        "GCF=4 and LCM=60. One integer is 12. Find the other, then verify.",
        "Use GCF×LCM=ab.",
        "20; GCF(12,20)=4, LCM=60."
      ],
      [
        "Bridge",
        "Factor 12x²−27 and 6x²−x−2 completely over integers.",
        "Take GCF then difference of squares; split middle term using ac.",
        "3(2x−3)(2x+3); (3x−2)(2x+1)."
      ],
      [
        "Extended practice",
        "Factor 4x⁴−81 completely over integers and factor 12x²+7x−10.",
        "Difference of squares; ac method.",
        "(2x²−9)(2x²+9); (3x−2)(4x+5)."
      ]
    ]
  },
  "pa-07": {
    "concepts": {
      "Fraction meaning": {
        "feel": "A fraction tells you how many equal-sized pieces you have, or how much a division produces.",
        "visual": {
          "kind": "grid",
          "data": [
            2,
            5,
            7,
            "7 tenths of a whole (equal pieces)"
          ]
        },
        "why": "The denominator defines the unit size; the numerator counts those units.",
        "traditional": [
          "Classify 9/7",
          "Improper fraction: 9≥7."
        ],
        "real": [
          "A 20-person team has 7 engineers",
          "Engineers are 7/20 of the team, or 35%."
        ],
        "remember": "Denominator = how many equal pieces make one whole; numerator = how many pieces are counted."
      },
      "Mixed number conversion": {
        "feel": "A mixed number is full wholes plus a partial whole.",
        "visual": {
          "kind": "grid",
          "data": [
            3,
            4,
            11,
            "11 quarters = 2 wholes + 3 quarters"
          ]
        },
        "why": "Each whole contains b pieces of size 1/b; w wholes contain wb pieces.",
        "traditional": [
          "Convert 4 1/3",
          "(4×3+1)/3=13/3."
        ],
        "real": [
          "A recipe uses 2¾ cups of flour",
          "11 quarter-cup scoops give the same amount."
        ],
        "remember": "Whole units become fractional units."
      },
      "Equivalent fractions": {
        "feel": "Changing the number of cuts does not change how much you have.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "1/2",
              1,
              2
            ],
            [
              "2/4",
              2,
              4
            ],
            [
              "4/8",
              4,
              8
            ]
          ]
        },
        "why": "Multiplying numerator and denominator by the same nonzero factor multiplies the fraction by 1.",
        "traditional": [
          "Simplify 45/60",
          "GCF=15 → 3/4."
        ],
        "real": [
          "A fund allocates ₹18,000 of ₹48,000 to one sector",
          "18/48=3/8=37.5%."
        ],
        "remember": "More pieces can mean the same amount."
      },
      "Compare fractions": {
        "feel": "To compare portions, give both the same unit size.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "5/8",
              15,
              24
            ],
            [
              "2/3",
              16,
              24
            ]
          ]
        },
        "why": "Common denominators allow direct comparison of counts of equal-sized pieces.",
        "traditional": [
          "Compare 7/10 and 2/3",
          "21/30>20/30, so 7/10>2/3."
        ],
        "real": [
          "Two machines pass 17/20 and 41/50 of inspections",
          "85/100 versus 82/100; first observed pass rate is higher."
        ],
        "remember": "Equal denominators make fair comparisons."
      },
      "Decimals": {
        "feel": "Decimals and fractions are different names for the same amount.",
        "visual": {
          "kind": "flow",
          "data": [
            "0.625",
            "625/1000",
            "5/8"
          ]
        },
        "why": "Place value gives a power-of-ten denominator, and reducing preserves the value.",
        "traditional": [
          "Convert 7/20 to decimal",
          "7÷20=0.35."
        ],
        "real": [
          "A price moves ₹0.125",
          "That is 1/8 of a rupee; decimal precision matters in the pricing system."
        ],
        "remember": "Divide to decimal; place value back to fraction."
      },
      "Counting principle": {
        "feel": "Imagine a branching menu: each first choice has every second choice available.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Strategy",
              "5 min",
              "15 min",
              "1 hour"
            ],
            [
              "A",
              "A/5",
              "A/15",
              "A/60"
            ],
            [
              "B",
              "B/5",
              "B/15",
              "B/60"
            ]
          ]
        },
        "why": "If each stage allows the same number of options for every preceding choice, multiply the option counts.",
        "traditional": [
          "3 shirts and 4 trousers",
          "12 outfits if every pairing is allowed."
        ],
        "real": [
          "4 algorithms × 6 assets × 5 parameter settings",
          "120 configurations; at 2 minutes each, 240 minutes sequentially, excluding overhead."
        ],
        "remember": "Multiply compatible choice counts."
      },
      "Arithmetic mean": {
        "feel": "The mean is what each observation would receive if the total were shared equally.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Trade 1",
              2,
              8
            ],
            [
              "Trade 2",
              8,
              8
            ],
            [
              "Trade 3",
              5,
              8
            ],
            [
              "Equal mean",
              5,
              8
            ]
          ]
        },
        "why": "Redistributing the total without changing it makes n identical values, each total/n.",
        "traditional": [
          "Mean of 3,6,12",
          "21÷3=7."
        ],
        "real": [
          "A café sells 48, 60 and 72 cups over three days",
          "Mean=60 cups/day; actual demand varies."
        ],
        "remember": "Mean = fair share of total."
      },
      "Repeating decimals and exact rational values": {
        "feel": "The same infinite tail can be aligned and removed, leaving an exact integer equation.",
        "visual": {
          "kind": "flow",
          "data": [
            "x = 0.272727…",
            "100x = 27.272727…",
            "99x = 27",
            "x = 3/11"
          ]
        },
        "why": "Subtracting the identical tails preserves equality. For terminating decimals, the denominator must divide some power of 10.",
        "traditional": [
          "Convert 0.16666… to a fraction",
          "10x=1.666… and 100x=16.666…; 90x=15 ⇒ 1/6."
        ],
        "real": [
          "Data precision",
          "A system displaying 0.3333 rounds the exact ratio 1/3. Repeated use of rounded numbers can introduce accumulated error."
        ],
        "remember": "Repeating is exact; rounded is approximate.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1; Goldman §§5.1–5.2",
        "priority": "Core prerequisite"
      },
      "Rational expressions and domain restrictions": {
        "feel": "A simplified rule may look identical to a line except for a missing input; the original denominator tells you which input is forbidden.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Input",
              "Original (x²−9)/(x−3)",
              "Simplified x+3"
            ],
            [
              "2",
              "5",
              "5"
            ],
            [
              "3",
              "undefined",
              "6 (excluded)"
            ],
            [
              "4",
              "7",
              "7"
            ]
          ]
        },
        "why": "Cancellation divides numerator and denominator by a common factor, which is legal only when that factor is nonzero.",
        "traditional": [
          "Simplify (x²−4)/(x²+3x+2)",
          "(x−2)/(x+1), with x≠−1,−2."
        ],
        "real": [
          "Programming",
          "An average cost C(q)/q is undefined at q=0 even if algebra simplifies the expression. Validate the input before evaluating."
        ],
        "remember": "Simplify the expression, not its original domain.",
        "source": "Kaufmann–Schwitters §0.5; Kaufmann §1.5; Blitzer §P.6",
        "priority": "Core prerequisite",
        "steps": [
          "(x²−4)/(2−x)",
          "=(x−2)(x+2)/[−(x−2)]",
          "=−(x+2), x≠2."
        ],
        "trap": "Cancellation applies to factors, not addends.",
        "extra": [
          "Can (x+4)/x reduce to 4?",
          "No. It equals 1+4/x, x≠0."
        ]
      }
    },
    "exercises": [
      [
        "Easy",
        "Convert 5⅔ to an improper fraction.",
        "Each whole contains 3 thirds.",
        "17/3."
      ],
      [
        "Applied",
        "18 of 72 inspected items need maintenance. Express as a simplified fraction.",
        "Divide by the GCF.",
        "1/4."
      ],
      [
        "Challenge",
        "4 strategies, 3 timeframes and 2 markets; one strategy cannot run in one market, on any timeframe. Count valid configurations.",
        "Subtract invalid combinations from 4×3×2.",
        "21 configurations."
      ],
      [
        "Bridge",
        "Simplify (x²−1)/(x²+x), retaining domain exclusions.",
        "Factor both numerator and denominator.",
        "(x−1)/x, x≠0,−1."
      ],
      [
        "Extended practice",
        "Simplify (x²−16)/(4−x), preserving the original domain.",
        "Factor and reverse the sign of the denominator.",
        "−x−4, x≠4."
      ]
    ]
  },
  "pa-08": {
    "concepts": {
      "Like fractions": {
        "feel": "Adding fractions with matching denominators is counting the same kind of piece.",
        "visual": {
          "kind": "grid",
          "data": [
            1,
            8,
            5,
            "2 eighths + 3 eighths = 5 eighths",
            2
          ]
        },
        "why": "The unit 1/8 does not change; only the number of units changes.",
        "traditional": [
          "7/9−2/9",
          "5/9."
        ],
        "real": [
          "A tank is filled by 2/10 of capacity, then 5/10 more",
          "7/10 full, assuming it began empty."
        ],
        "remember": "Same pieces → add their counts."
      },
      "Unlike fractions": {
        "feel": "Different denominators mean different piece sizes; recut both into a common size.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "1/2 = 3/6",
              3,
              6
            ],
            [
              "1/3 = 2/6",
              2,
              6
            ],
            [
              "Sum = 5/6",
              5,
              6
            ]
          ]
        },
        "why": "Equivalent fractions convert both quantities to the same unit without changing either amount.",
        "traditional": [
          "3/5+1/4",
          "12/20+5/20=17/20."
        ],
        "real": [
          "A contractor uses 3/8 of a roll on one room and 1/4 on another",
          "3/8+2/8=5/8 of the roll used."
        ],
        "remember": "Make units equal before adding."
      },
      "Mixed numbers and algebra": {
        "feel": "Mixed numbers can be regrouped into equal pieces before doing arithmetic.",
        "visual": {
          "kind": "flow",
          "data": [
            "2¼ − ¾",
            "9/4 − 3/4",
            "6/4 = 1½"
          ]
        },
        "why": "Changing to improper fractions avoids borrowing errors because every part is expressed in the same unit.",
        "traditional": [
          "4⅓−1⅚",
          "26/6−11/6=15/6=2½."
        ],
        "real": [
          "A 5½ m cable loses 1¾ m to a cut",
          "22/4−7/4=15/4=3¾ m remains."
        ],
        "remember": "Convert first if regrouping feels confusing."
      },
      "Median": {
        "feel": "The median is the person standing in the middle of a sorted queue.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Sorted values",
              "10",
              "20",
              "30",
              "40",
              "500"
            ],
            [
              "Position",
              "1",
              "2",
              "MIDDLE",
              "4",
              "5"
            ]
          ]
        },
        "why": "Sorting fixes the middle rank. Extreme values do not move that rank unless the ordering or count changes.",
        "traditional": [
          "Median of 8,2,4,10",
          "Sort 2,4,8,10; median=(4+8)/2=6."
        ],
        "real": [
          "Daily delivery durations: 20,22,24,26,120 minutes",
          "Median=24; mean=42.4. A delayed delivery pulls the mean upward."
        ],
        "remember": "Median = middle rank, not average of extremes."
      },
      "Mode": {
        "feel": "Mode is the result with the tallest frequency bar.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Size S",
              3,
              9
            ],
            [
              "Size M",
              9,
              9
            ],
            [
              "Size L",
              5,
              9
            ],
            [
              "Size XL",
              2,
              9
            ]
          ]
        },
        "why": "Count occurrences of each category. The category with highest count is a mode.",
        "traditional": [
          "Mode of 1,3,3,4,4,9",
          "3 and 4 (two modes)."
        ],
        "real": [
          "A shop sells 3 small, 9 medium, 5 large and 2 XL shirts",
          "Medium is the modal size, useful for stock planning alongside other information."
        ],
        "remember": "Mode = most frequent."
      },
      "LCD for algebraic fractions": {
        "feel": "Just as quarters and thirds need equal pieces, algebraic fractions need matching denominator factors.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Fraction",
              "Missing factor",
              "Equivalent"
            ],
            [
              "1/x",
              "x+2",
              "(x+2)/(x(x+2))"
            ],
            [
              "1/(x+2)",
              "x",
              "x/(x(x+2))"
            ]
          ]
        },
        "why": "Multiplying numerator and denominator by the same nonzero missing factor changes the representation, not the value.",
        "traditional": [
          "Simplify 2/(x−1)−1/(x+1)",
          "(x+3)/((x−1)(x+1)), x≠±1."
        ],
        "real": [
          "Engineering",
          "Two independent positive flow rates are 1/a and 1/b jobs/min. Combined rate is (a+b)/(ab); a,b>0."
        ],
        "remember": "Factor denominators; use the LCD; preserve exclusions.",
        "source": "Kaufmann–Schwitters §0.5; Kaufmann §1.5; Blitzer §P.6",
        "priority": "Core prerequisite",
        "steps": [
          "(x+2)/(x−1)−(2x−3)/(x−1)",
          "=[x+2−(2x−3)]/(x−1)",
          "=(5−x)/(x−1), x≠1."
        ],
        "trap": "Subtract every term of the second numerator.",
        "extra": [
          "Find LCD of (x−2)² and (x−2)(x+1)",
          "(x−2)²(x+1)."
        ]
      }
    },
    "exercises": [
      [
        "Easy",
        "Add 2/5+1/10.",
        "Use tenths.",
        "1/2."
      ],
      [
        "Applied",
        "You use 5/8 kg flour and then 1/4 kg. Total?",
        "Use eighths.",
        "7/8 kg."
      ],
      [
        "Challenge",
        "Data: 2,4,4,8,12,30. Find median and mode.",
        "Even count: average middle pair.",
        "Median 6; mode 4."
      ],
      [
        "Bridge",
        "Simplify 3/(x−2)+2/(x+2).",
        "Use LCD (x−2)(x+2).",
        "(5x+2)/(x²−4), x≠±2."
      ],
      [
        "Extended practice",
        "Subtract (3x+2)/(x+1)−(x−4)/(x+1).",
        "Subtract both terms of second numerator.",
        "(2x+6)/(x+1), x≠−1."
      ]
    ]
  },
  "pa-09": {
    "concepts": {
      "Multiplication": {
        "feel": "Multiplying fractions means taking a part of a part.",
        "visual": {
          "kind": "grid",
          "data": [
            4,
            5,
            6,
            "3/5 of 2/4 = 6 of 20 equal squares"
          ]
        },
        "why": "Dividing a whole into b×d equal pieces creates ac selected pieces when taking a/b of c/d.",
        "traditional": [
          "4/7 × 3/8",
          "12/56=3/14."
        ],
        "real": [
          "A project spends 2/3 of its budget on equipment; 3/5 of that is computers",
          "Computers use 2/5 of the total budget."
        ],
        "remember": "A fraction of a fraction multiplies."
      },
      "Reciprocal and division": {
        "feel": "Division asks how many groups of a given size fit into a quantity.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "1 whole",
              4,
              4
            ],
            [
              "Group = 1/4",
              1,
              4
            ],
            [
              "Four groups",
              4,
              4
            ]
          ]
        },
        "why": "A reciprocal is the factor that produces 1 when multiplied by the original nonzero number.",
        "traditional": [
          "2/3 ÷ 4/5",
          "2/3×5/4=5/6."
        ],
        "real": [
          "A 3-litre bottle fills 0.25-litre glasses",
          "3÷1/4=12 glasses."
        ],
        "remember": "Divide by a fraction = multiply by its reciprocal."
      },
      "Cancellation": {
        "feel": "Cancellation removes matching factors from numerator and denominator.",
        "visual": {
          "kind": "flow",
          "data": [
            "(6×5)/(10×9)",
            "(3×1)/(1×9)",
            "3/9 = 1/3"
          ]
        },
        "why": "Dividing top and bottom by the same nonzero factor preserves value. Terms joined by + or − are not separate cancellable factors.",
        "traditional": [
          "Simplify (14×3)/(21×8)",
          "(2×1)/(1×8)=1/4."
        ],
        "real": [
          "A product uses 12 identical 150 g components; a kit has 18 of the same",
          "The ratio of total component weights is 12/18=2/3 without multiplying by 150."
        ],
        "remember": "Cancel factors, not terms."
      },
      "Range": {
        "feel": "Range measures how far the two extreme values are apart.",
        "visual": {
          "kind": "numberline",
          "data": {
            "a": -5,
            "b": 10,
            "from": -3,
            "to": 8,
            "label": "Range = 8 − (−3) = 11"
          }
        },
        "why": "Subtracting the smallest from the largest gives a nonnegative distance; it ignores interior observations.",
        "traditional": [
          "Range of −4,0,9,12",
          "12−(−4)=16."
        ],
        "real": [
          "A week of daily temperature highs ranges from 24°C to 33°C",
          "Range=9°C; it doesn't tell us how many hot days occurred."
        ],
        "remember": "Range = max minus min."
      },
      "Products, quotients and complex fractions": {
        "feel": "A large fraction is a division operation even when its parts are fractions themselves.",
        "visual": {
          "kind": "flow",
          "data": [
            "(1/x + 1/2) ÷ (1/x)",
            "Multiply top and bottom by 2x",
            "(2+x)/2"
          ]
        },
        "why": "Scaling the full numerator and denominator by a nonzero common denominator removes nested divisions without changing the value.",
        "traditional": [
          "Simplify (1/x−1/y)/(1/x+1/y)",
          "(y−x)/(y+x), x,y≠0 and x+y≠0."
        ],
        "real": [
          "Two equal-volume fills",
          "For travel segments of equal distance at speeds a,b>0, average speed is 2/(1/a+1/b)=2ab/(a+b), not (a+b)/2."
        ],
        "remember": "Clear small denominators together; never cancel terms inside a sum.",
        "source": "Kaufmann–Schwitters §0.5; Kaufmann §1.5; Blitzer §P.6",
        "priority": "Core prerequisite",
        "steps": [
          "(x²−4)/(x+3) ÷ (x−2)/(x−1)",
          "Original exclusions: x≠−3,1,2.",
          "=(x−2)(x+2)(x−1)/[(x+3)(x−2)]",
          "=(x+2)(x−1)/(x+3), same exclusions."
        ],
        "trap": "The divisor must be nonzero before inversion.",
        "extra": [
          "Simplify (1+2/x)/(3−1/x)",
          "(x+2)/(3x−1), x≠0,1/3."
        ]
      }
    },
    "exercises": [
      [
        "Easy",
        "Calculate 5/6×9/10.",
        "Cancel common factors first.",
        "3/4."
      ],
      [
        "Applied",
        "A 4.5 litre jug fills 3/8 litre cups. How many full cups?",
        "Divide by the cup size.",
        "12 cups."
      ],
      [
        "Challenge",
        "Range is 19 and minimum is −7. Find maximum.",
        "Range=max−min.",
        "12."
      ],
      [
        "Bridge",
        "Simplify (1/x+1/3)/(1/x−1/3).",
        "Multiply numerator and denominator by 3x; exclude x=0,3.",
        "(3+x)/(3−x), x≠0,3."
      ],
      [
        "Extended practice",
        "Simplify (x²−9)/(x+2) ÷ (x−3)/(x−1).",
        "Exclude all original denominator zeros and the divisor zero.",
        "(x+3)(x−1)/(x+2), x≠−2,1,3."
      ]
    ]
  },
  "pa-10": {
    "concepts": {
      "Ratios and proportions": {
        "feel": "A ratio compares amounts; a proportion says that two comparisons have the same scale.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Mix A",
              2,
              5
            ],
            [
              "Mix B",
              3,
              5
            ],
            [
              "Double A",
              4,
              10
            ],
            [
              "Double B",
              6,
              10
            ]
          ]
        },
        "why": "Scaling both sides of a ratio equally preserves the relationship. Cross-products match when two fractions are equal.",
        "traditional": [
          "Solve 4/7=x/21",
          "x=12."
        ],
        "real": [
          "A recipe uses 2 parts concentrate to 3 parts water; total drink 1 litre",
          "400 mL concentrate and 600 mL water."
        ],
        "remember": "Keep the relationship while scaling."
      },
      "Percent": {
        "feel": "Percent is a fraction whose reference whole is 100.",
        "visual": {
          "kind": "grid",
          "data": [
            10,
            10,
            37,
            "37 shaded cells out of 100 = 37%"
          ]
        },
        "why": "A rate p% means p/100; converting to decimal or fraction keeps the same value.",
        "traditional": [
          "Convert 0.085 to percent",
          "8.5%."
        ],
        "real": [
          "A device battery drops from full to 62%",
          "38% of full capacity was used, assuming the display is an accurate capacity estimate."
        ],
        "remember": "Percent = per hundred."
      },
      "Part, rate and whole": {
        "feel": "The part is a slice of a known whole, sized by the rate.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Whole",
              100,
              100
            ],
            [
              "Part = 25%",
              25,
              100
            ]
          ]
        },
        "why": "Part=whole×decimal rate. Solve the same equation for whichever quantity is unknown.",
        "traditional": [
          "18 is 30% of what?",
          "18÷0.30=60."
        ],
        "real": [
          "A restaurant bill is ₹850 plus a hypothetical 5% charge",
          "Charge ₹42.50; total ₹892.50."
        ],
        "remember": "Part = rate × whole."
      },
      "Percentage change": {
        "feel": "Percentage change measures movement relative to where you started.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Original price",
              80,
              100
            ],
            [
              "New price",
              100,
              100
            ],
            [
              "Increase",
              20,
              100
            ]
          ]
        },
        "why": "The original amount is the denominator because it defines the comparison base.",
        "traditional": [
          "80 rises to 100",
          "(100−80)/80=25%."
        ],
        "real": [
          "Signed profit change",
          "P&L improves from −₹100 to +₹50: absolute improvement ₹150; relative to |−100| it is +150%. Report the amounts too; this is not an ordinary investment return."
        ],
        "remember": "Change divided by original, not new."
      },
      "Successive changes": {
        "feel": "Every percentage acts on the latest amount, so the base keeps changing.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Start",
              100,
              120
            ],
            [
              "+20%",
              120,
              120
            ],
            [
              "−20%",
              96,
              120
            ]
          ]
        },
        "why": "Sequential growth factors multiply. The loss after a gain is measured from a different starting base.",
        "traditional": [
          "+10%, then +10%",
          "1.1²=1.21 → 21% gain."
        ],
        "real": [
          "A ₹2,000 item is discounted 25%, then the discounted price rises 10%",
          "2000×0.75×1.10=₹1,650; still 17.5% below original."
        ],
        "remember": "Multiply growth factors, don't add rates."
      },
      "Drawdown recovery": {
        "feel": "Recovery gets harder because the amount left to grow is smaller.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Start",
              100,
              100
            ],
            [
              "After 40% loss",
              60,
              100
            ],
            [
              "Gap to recover",
              40,
              100
            ]
          ]
        },
        "why": "To recover, the missing fraction L must be earned on remaining fraction 1−L, so required gain=L/(1−L).",
        "traditional": [
          "Find recovery after a 25% loss",
          "0.25/0.75=33⅓%."
        ],
        "real": [
          "Hypothetical portfolio falls from ₹2,00,000 to ₹1,20,000",
          "₹80,000/₹1,20,000=66.67% gain required, ignoring deposits and withdrawals."
        ],
        "remember": "Recovery uses remaining capital as its base."
      },
      "Capture–recapture and model assumptions": {
        "feel": "The fraction of marked items in a new sample can approximate the marked fraction in the whole population.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Population",
              "Second sample"
            ],
            [
              "M marked out of N",
              "R marked out of C"
            ],
            [
              "M/N",
              "R/C"
            ],
            [
              "≈",
              "≈"
            ]
          ]
        },
        "why": "If both fractions are comparable, cross-multiplication estimates N. Small overlaps and unequal sampling probabilities can make the estimate unreliable.",
        "traditional": [
          "M=60,C=45,R=15",
          "N≈180."
        ],
        "real": [
          "Software QA",
          "Two independent bug discovery efforts find 30 and 20 defects with overlap 5; a rough estimate is 120 total under strong model assumptions, which may not hold."
        ],
        "remember": "A proportion estimates only when its sampling assumptions make sense.",
        "source": "Goldman §1.2.",
        "priority": "Useful modelling enrichment"
      },
      "Rates, units and dimensional analysis": {
        "feel": "Units are a second language alongside numbers; they tell you whether a computation makes physical sense.",
        "visual": {
          "kind": "flow",
          "data": [
            "72 km/h",
            "× 1000 m/km",
            "× 1 h/3600 s",
            "20 m/s"
          ]
        },
        "why": "Conversion factors preserve the same physical quantity. Squared and cubed dimensions must scale in all directions.",
        "traditional": [
          "Convert 2.5 m³ to litres",
          "2500 L (1 m³=1000 L)."
        ],
        "real": [
          "Warehouse",
          "A liquid of density 0.8 kg/L fills 25 L; mass=20 kg, excluding container weight."
        ],
        "remember": "Cancel units before trusting the number.",
        "source": "Goldman §§3.3, 8.9–8.10.",
        "priority": "Useful modelling enrichment"
      }
    },
    "exercises": [
      [
        "Easy",
        "Find 12% of 450.",
        "Convert the percentage to a decimal.",
        "54."
      ],
      [
        "Applied",
        "A ₹2,400 item is marked down 15%, then charged 5% tax on discounted price. Total?",
        "Multiply successive factors.",
        "₹2,142."
      ],
      [
        "Challenge",
        "A portfolio loses 35%. What percentage gain is needed to recover?",
        "Divide the loss by remaining capital.",
        "53.85% approximately."
      ],
      [
        "Applied",
        "A 6 L container holds liquid of density 1.2 kg/L. Find mass.",
        "Multiply density and volume; cancel litres.",
        "7.2 kg."
      ],
      [
        "Extended practice",
        "A map is 1:25,000. A route measures 8 cm on the map. How far in km?",
        "Scale length, convert centimetres to kilometres.",
        "2 km."
      ]
    ]
  },
  "pa-11": {
    "concepts": {
      "Integers and absolute value": {
        "feel": "A sign gives direction; absolute value ignores direction and keeps distance.",
        "visual": {
          "kind": "numberline",
          "data": {
            "a": -7,
            "b": 7,
            "from": 0,
            "to": -5,
            "label": "Five steps left: |−5| = 5"
          }
        },
        "why": "Both −a and a have the same distance from zero; zero itself has distance zero.",
        "traditional": [
          "Find |−13|−|5|",
          "13−5=8."
        ],
        "real": [
          "A lift moves from ground floor to basement level −3",
          "Position −3; distance from ground is 3 floors."
        ],
        "remember": "Sign = direction; absolute value = distance."
      },
      "Addition and subtraction": {
        "feel": "Adding is movement; subtracting reverses the movement being removed.",
        "visual": {
          "kind": "numberline",
          "data": {
            "a": -6,
            "b": 12,
            "from": 7,
            "to": 10,
            "label": "7 − (−3) = 7 + 3 = 10"
          }
        },
        "why": "a−b is defined as a+(−b), so subtracting a negative adds a positive.",
        "traditional": [
          "−8−(−11)",
          "−8+11=3."
        ],
        "real": [
          "A cash ledger has ₹500, then a ₹120 expense is reversed",
          "If the expense had already reduced the balance to ₹380, reversal adds ₹120, restoring ₹500."
        ],
        "remember": "Subtract = add the opposite."
      },
      "Multiply and divide": {
        "feel": "Sign multiplication is consistent with distributivity and the number pattern.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Multiplier",
              "3",
              "2",
              "1",
              "0",
              "−1",
              "−2"
            ],
            [
              "−4 × multiplier",
              "−12",
              "−8",
              "−4",
              "0",
              "4",
              "8"
            ]
          ]
        },
        "why": "Products change by 4 as the multiplier drops by 1. This requires a negative times a negative to be positive.",
        "traditional": [
          "−42 ÷ −7",
          "6."
        ],
        "real": [
          "A simulation reverses a −₹250 cash adjustment twice",
          "Negating once gives +250; negating again gives −250."
        ],
        "remember": "Same nonzero signs → positive; opposite → negative."
      },
      "Negative bases and powers": {
        "feel": "Parentheses decide which quantity is being raised to a power.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Expression",
              "Meaning",
              "Value"
            ],
            [
              "(−4)²",
              "(−4)(−4)",
              "16"
            ],
            [
              "−4²",
              "−(4×4)",
              "−16"
            ],
            [
              "(−4)³",
              "(−4)(−4)(−4)",
              "−64"
            ]
          ]
        },
        "why": "Exponentiation applies to its base; a minus outside grouping is applied afterward.",
        "traditional": [
          "Compare (−2)⁴ and −2⁴",
          "16 versus −16."
        ],
        "real": [
          "In code, a squared price error should be (actual−forecast)²",
          "A −3 error contributes 9 to squared error; it must not contribute −9."
        ],
        "remember": "Group negative bases before powering."
      },
      "Absolute value with variables and distances": {
        "feel": "Absolute value ignores which direction you travel; only the length matters.",
        "visual": {
          "kind": "numberline",
          "data": {
            "a": -5,
            "b": 6,
            "from": -3,
            "to": 4,
            "label": "Distance = 7 units, independent of direction."
          }
        },
        "why": "The magnitude of combined moves cannot exceed the sum of individual travel lengths; opposite moves can cancel.",
        "traditional": [
          "Evaluate |a−b| if a=−6,b=2",
          "8."
        ],
        "real": [
          "Forecasting",
          "Prediction ₹104 and actual ₹97 give signed error +₹7 and absolute error ₹7. Signed and absolute errors serve different purposes."
        ],
        "remember": "Absolute value is magnitude; minus means opposite, not necessarily negative.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1; triangle inequality explicit in Blitzer P.1",
        "priority": "Core prerequisite"
      },
      "Principal roots and simplifying radicals": {
        "feel": "A square root finds the nonnegative side length of a square of given area.",
        "visual": {
          "kind": "grid",
          "data": [
            6,
            6,
            36,
            "Area 36 square units → side 6 units"
          ]
        },
        "why": "Squaring erases a real number's sign, so principal square root returns its magnitude. Odd powers preserve the sign.",
        "traditional": [
          "Simplify √(50x²) for real x",
          "5|x|√2."
        ],
        "real": [
          "Geometry",
          "A square tile covering 0.36 m² has side √0.36=0.6 m, not −0.6 m."
        ],
        "remember": "A principal square root is nonnegative; solving x²=a may give two roots.",
        "source": "Kaufmann–Schwitters §§0.6–0.7; Kaufmann §§1.6–1.7; Blitzer §P.3; Goldman Ch. 10",
        "priority": "Core prerequisite",
        "steps": [
          "√(72x⁶)",
          "=√(36·2·(x³)²)",
          "=6|x³|√2."
        ],
        "trap": "√(a+b) generally does not equal √a+√b.",
        "extra": [
          "Simplify ∛(54x⁶)",
          "3x²∛2."
        ]
      },
      "Radical operations and rationalizing": {
        "feel": "Like radicals act like matching variable terms. Conjugates cancel the mixed terms in a product.",
        "visual": {
          "kind": "flow",
          "data": [
            "1/(3+√2)",
            "× (3−√2)/(3−√2)",
            "(3−√2)/(9−2)",
            "(3−√2)/7"
          ]
        },
        "why": "Radical multiplication extracts perfect squares; the conjugate turns a difference of two square roots into a rational expression when the terms allow it.",
        "traditional": [
          "Simplify 3√8−√18 and 4/√5",
          "3√2; 4√5/5."
        ],
        "real": [
          "Measurement",
          "An exact diagonal 5√2 m is more precise than a rounded 7.07 m when used in subsequent symbolic calculations."
        ],
        "remember": "Match radicands before adding; conjugate removes cross terms.",
        "source": "Kaufmann–Schwitters §§0.6–0.7; Kaufmann §§1.6–1.7; Blitzer §P.3; Goldman Ch. 10",
        "priority": "Core prerequisite",
        "steps": [
          "√2 × ∛2",
          "=2^(1/2)×2^(1/3)",
          "=2^(5/6)=sixth root of 32."
        ],
        "trap": "Only add radicals with identical indices and radicands after simplification.",
        "extra": [
          "Rationalize 3/(√5−√2)",
          "3(√5+√2)/(5−2)=√5+√2."
        ]
      },
      "Rational exponents": {
        "feel": "A fractional exponent describes taking a root and then a power; a negative exponent takes a reciprocal.",
        "visual": {
          "kind": "flow",
          "data": [
            "27^(2/3)",
            "cube root of 27 = 3",
            "square 3",
            "9"
          ]
        },
        "why": "The law (a^(1/n))^n=a links roots with powers for positive a; negative exponents invert the result.",
        "traditional": [
          "Evaluate 81^(3/4) and 32^(−2/5)",
          "27 and 1/4."
        ],
        "real": [
          "Finance model",
          "If a positive wealth factor over four equal periods is 1.4641, constant per-period factor is 1.4641^(1/4)=1.1 (10% per period)."
        ],
        "remember": "Denominator is root index; numerator is power.",
        "source": "Kaufmann–Schwitters §§0.6–0.7; Kaufmann §§1.6–1.7; Blitzer §P.3; Goldman Ch. 10",
        "priority": "Core prerequisite",
        "steps": [
          "(x+1)^(3/2)−2(x+1)^(1/2), x>−1",
          "=(x+1)^(1/2)[(x+1)−2]",
          "=(x+1)^(1/2)(x−1)."
        ],
        "trap": "Do not apply power rules mechanically outside the real domain.",
        "extra": [
          "Evaluate (−32)^(3/5)",
          "(−2)³=−8."
        ]
      },
      "Complex numbers and conjugates": {
        "feel": "A complex number has two components, like a point with horizontal real and vertical imaginary coordinates.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Power",
              "Value"
            ],
            [
              "i⁰",
              "1"
            ],
            [
              "i¹",
              "i"
            ],
            [
              "i²",
              "−1"
            ],
            [
              "i³",
              "−i"
            ],
            [
              "i⁴",
              "1"
            ]
          ]
        },
        "why": "Adding i permits roots of negative reals. Conjugate products are real: (a+bi)(a−bi)=a²+b². Ordinary order inequalities do not extend to complex numbers in the same way.",
        "traditional": [
          "Simplify i¹⁷ and (3−2i)+(1+4i)",
          "i; 4+2i."
        ],
        "real": [
          "Signal processing",
          "A complex representation 3+4i stores two components of a signal; its magnitude is 5. Detailed signal analysis is beyond this course."
        ],
        "remember": "Treat i² as −1; conjugates help divide.",
        "source": "Kaufmann–Schwitters §0.8; Kaufmann §1.8 (Blitzer §1.4)",
        "priority": "Core for Kaufmann review; before Blitzer §1.4",
        "steps": [
          "√(−8)√(−2)",
          "=(2i√2)(i√2)",
          "=4i²=−4."
        ],
        "trap": "Do not use the real square-root product rule on two negative radicands.",
        "extra": [
          "Divide 4/(1−2i)",
          "4(1+2i)/5=4/5+8i/5."
        ]
      },
      "Estimating and extracting square roots": {
        "feel": "Root extraction builds the side of a square one digit at a time.",
        "visual": {
          "kind": "flow",
          "data": [
            "15 | 21",
            "3²=9; remainder 6",
            "Bring down 21 → 621",
            "69×9=621",
            "√1521=39"
          ]
        },
        "why": "The new digit adds a strip of area to the existing square; the binomial-square identity gives its exact size.",
        "traditional": [
          "Estimate √50 to one decimal place",
          "7.0²=49; 7.1²=50.41; √50≈7.1."
        ],
        "real": [
          "Numerical programming",
          "Bracketing a root between two squares is a useful sanity check for a numerical square-root routine; modern algorithms need not use this hand method."
        ],
        "remember": "Build digits by fitting the largest valid next square.",
        "source": "Goldman §§9.5–9.6 printed pp. 268–274",
        "priority": "Optional manual technique",
        "steps": [
          "√2025: 20|25.",
          "4²=16; remainder 4; bring 25 →425.",
          "(80+5)5=425 ⇒ 45."
        ],
        "trap": "Do not confuse an approximation with an exact equality."
      }
    },
    "exercises": [
      [
        "Easy",
        "Evaluate −9+14−6.",
        "Follow signs left to right.",
        "−1."
      ],
      [
        "Applied",
        "A shop has ₹300 credit, then debits ₹450 and receives ₹90. Net balance?",
        "Add signed transactions.",
        "−₹60."
      ],
      [
        "Challenge",
        "Evaluate −(−3)²+(−2)³.",
        "Apply powers before outer minus.",
        "−17."
      ],
      [
        "Bridge",
        "Simplify √(98x²), 64^(−2/3), 2/(1+√3), and (2+i)(3−i).",
        "Extract squares; root then reciprocal; conjugate; i²=−1.",
        "7|x|√2; 1/16; √3−1; 7+i."
      ],
      [
        "Extended practice",
        "Simplify √(48x⁴), √(−12)√(−3), and 2/(3+√5).",
        "Extract squares, use i for negatives, rationalize by conjugate.",
        "4x²√3; −6; (3−√5)/2."
      ],
      [
        "Extended practice",
        "Find √2304 using digit pairs, then verify.",
        "23|04; start with 4, bring down next pair.",
        "48, since 48²=2304."
      ]
    ]
  },
  "pa-12": {
    "concepts": {
      "Signed algebra": {
        "feel": "Signed variables can be substituted into familiar algebra without changing the rules.",
        "visual": {
          "kind": "flow",
          "data": [
            "4x − 3",
            "x = −2",
            "4(−2) − 3",
            "−11"
          ]
        },
        "why": "The sign travels with the substituted value. Combining like terms still operates on coefficients.",
        "traditional": [
          "Simplify −3x+7x",
          "4x."
        ],
        "real": [
          "Profit model P=80q−500; q=4",
          "P=−₹180, a loss at this sales count."
        ],
        "remember": "Same algebra, careful signs."
      },
      "Inequalities": {
        "feel": "An inequality describes a region of possibilities rather than one exact balance.",
        "visual": {
          "kind": "inequalities",
          "data": 0
        },
        "why": "The relation describes the order of real numbers; equality may or may not be included.",
        "traditional": [
          "Is −2≥−5?",
          "Yes; −2 lies to the right of −5."
        ],
        "real": [
          "An account requires at least ₹10,000 available cash",
          "C≥10000, so exactly ₹10,000 meets the threshold."
        ],
        "remember": "Read the symbol from left to right."
      },
      "Solving inequalities": {
        "feel": "Multiplying by a negative reflects the number line and reverses order.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Before",
              "After × (−1)"
            ],
            [
              "2 < 5",
              "−2 > −5"
            ],
            [
              "−3 < 1",
              "3 > −1"
            ]
          ]
        },
        "why": "Reflection swaps left and right; dividing by a negative reverses the relation for the same reason.",
        "traditional": [
          "Solve −5x≤20",
          "x≥−4."
        ],
        "real": [
          "A signed cost change −2x must exceed −10",
          "−2x>−10 ⇒ x<5, assuming x is a real model input."
        ],
        "remember": "Negative scale flips the inequality."
      },
      "Graphing solutions": {
        "feel": "The endpoint dot answers whether the boundary itself is allowed.",
        "visual": {
          "kind": "inequalities",
          "data": 0
        },
        "why": "An open endpoint excludes equality; a closed one includes it. The ray shows all other allowed values.",
        "traditional": [
          "Graph x≤−1",
          "Filled dot at −1 and ray left."
        ],
        "real": [
          "A machine safely operates at temperatures below 80°C",
          "T<80 excludes exactly 80°C; the practical lower bound may be another constraint."
        ],
        "remember": "Open excludes; closed includes."
      },
      "Probability": {
        "feel": "Probability is a measure of uncertainty; counting works when outcomes have equal chances.",
        "visual": {
          "kind": "grid",
          "data": [
            2,
            3,
            2,
            "Fair die: 2 favourable faces out of 6"
          ]
        },
        "why": "Equal likelihood lets each outcome contribute 1/n. Probabilities across a complete disjoint outcome set sum to 1.",
        "traditional": [
          "P(roll odd on fair die)",
          "3/6=1/2."
        ],
        "real": [
          "Randomly selecting one of 20 equally likely inspected items, 3 flagged",
          "P(flagged)=3/20=15% for this batch."
        ],
        "remember": "Count only equally likely outcomes."
      },
      "Observed frequency": {
        "feel": "Observed frequency is what happened; probability is a model of what may happen.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Wins",
              58,
              100
            ],
            [
              "Non-wins",
              42,
              100
            ]
          ]
        },
        "why": "Sample proportions estimate underlying rates under assumptions, and may change across samples or market conditions.",
        "traditional": [
          "7 successes in 20 trials",
          "Observed rate 35%."
        ],
        "real": [
          "A strategy had 58 wins in 100 historical trades",
          "Observed win rate 58%; profitability also depends on gain/loss sizes, costs and future conditions."
        ],
        "remember": "Historical rate is evidence, not a promise."
      },
      "Compound inequalities and interval notation": {
        "feel": "A solution set is a region on a number line rather than one answer. Absolute value describes a distance from a center.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Inequality",
              "Interval",
              "Endpoint"
            ],
            [
              "−1≤x<3",
              "[−1,3)",
              "include −1, exclude 3"
            ],
            [
              "x>2",
              "(2,∞)",
              "exclude 2"
            ],
            [
              "x≤0",
              "(−∞,0]",
              "include 0"
            ]
          ]
        },
        "why": "Intersection preserves simultaneous constraints; union preserves alternatives. Distance below a radius means inside the interval; above means outside.",
        "traditional": [
          "Solve |x+1|>2",
          "x<−3 or x>1, (−∞,−3)∪(1,∞)."
        ],
        "real": [
          "Risk constraint",
          "A model requires deviation from target 100 to be at most 5 units: |x−100|≤5 gives 95≤x≤105."
        ],
        "remember": "AND means overlap; OR means union; infinity is never an endpoint you reach.",
        "source": "Kaufmann 3e interval reference and later §2.7; Blitzer P.1 sets and §1.7; Goldman §7.7.",
        "priority": "Essential bridge practice",
        "steps": [
          "Solve |2x−3|=7.",
          "2x−3=7 or 2x−3=−7.",
          "x=5 or x=−2."
        ],
        "trap": "An absolute value cannot equal a negative number.",
        "extra": [
          "Solve |x−4|<0",
          "Empty solution set."
        ]
      },
      "Counting arrangements: permutations and combinations": {
        "feel": "Selecting two team members is different from naming a first and second place. The same pair can have two orders.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Ordered",
              "Unordered"
            ],
            [
              "AB, BA",
              "{A,B}"
            ],
            [
              "AC, CA",
              "{A,C}"
            ],
            [
              "BC, CB",
              "{B,C}"
            ]
          ]
        },
        "why": "Each unordered r-element selection has r! orders, so dividing the ordered count by r! removes duplicates.",
        "traditional": [
          "How many 3-person teams from 5?",
          "C(5,3)=10."
        ],
        "real": [
          "Research design",
          "Choose 3 distinct strategies from 8 to form an unordered portfolio: C(8,3)=56, before considering weights or correlations."
        ],
        "remember": "Ask: does order matter? Can items repeat?",
        "source": "Goldman §§12.1–12.2; later probability/counting in college algebra.",
        "priority": "Preview — probability foundation"
      },
      "Sampling, selection bias and misleading graphs": {
        "feel": "A statistic is a view through a window; the window may exclude the very observations you need.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Universe",
              "Included",
              "Excluded"
            ],
            [
              "All 100 backtests",
              "20 survivors",
              "80 failed/retired"
            ],
            [
              "10 winning survivors",
              "50% of survivors",
              "not 50% of all"
            ]
          ]
        },
        "why": "Averages can conceal differences between groups; truncating an axis exaggerates visual changes. A combined mean is valid mathematically but may not describe either subgroup well.",
        "traditional": [
          "A survey receives 30 voluntary replies out of 200 invitations. Is it a random sample?",
          "Not necessarily; nonresponse and self-selection may bias it."
        ],
        "real": [
          "Quant research",
          "Keep failed strategies and delisted assets in the study universe where appropriate; otherwise estimated historical performance can be distorted."
        ],
        "remember": "Ask who is missing, what denominator is used, and whether the graph is honest.",
        "source": "Goldman §§12.5–12.7; general statistical cautions (original examples).",
        "priority": "Useful for quantitative finance",
        "steps": [
          "Group A: 12 incidents in 600 hours; group B: 8 in 200 hours.",
          "A: 2 per 100 hours; B: 4 per 100 hours.",
          "Raw counts and exposure-adjusted rates rank the groups differently."
        ],
        "trap": "A larger raw count is not necessarily a larger risk per unit of exposure.",
        "extra": [
          "Backtest comparison",
          "Strategy A has 10 losing trades in 100; B has 8 in 40. Loss rates 10% vs 20%; compare magnitude and costs too."
        ]
      },
      "Independent and dependent events": {
        "feel": "Probability travels down branches of a tree: each new observation can change what remains possible.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Draw",
              "Without replacement",
              "With replacement"
            ],
            [
              "First red",
              "3/5",
              "3/5"
            ],
            [
              "Second red given first red",
              "2/4",
              "3/5"
            ],
            [
              "Both red",
              "3/10",
              "9/25"
            ]
          ]
        },
        "why": "Multiplication counts the fraction reaching each successive branch. The complement is often easier for at least one success.",
        "traditional": [
          "Three independent fair coin tosses: at least one head?",
          "1−(1/2)³=7/8."
        ],
        "real": [
          "Quality control",
          "If independent units each have a 2% defect probability, ten units have at least one defect with probability 1−0.98¹⁰≈18.29%. Independence is a model assumption."
        ],
        "remember": "AND follows a branch; OR combines branches; at least one is 1 minus none.",
        "priority": "Useful probability foundation",
        "source": "Goldman §12.3; conditional notation and general union formula are supplementary."
      },
      "Graph types and reading visual data": {
        "feel": "Different visual representations answer different questions.",
        "visual": {
          "kind": "bars",
          "data": [
            [
              "Food",
              40,
              100
            ],
            [
              "Housing",
              35,
              100
            ],
            [
              "Transport",
              15,
              100
            ],
            [
              "Other",
              10,
              100
            ]
          ]
        },
        "why": "Bars compare sizes against a baseline; lines emphasize temporal ordering; circle sectors relate shares to a total.",
        "traditional": [
          "A pie slice covers 72°. What share?",
          "72/360=20%."
        ],
        "real": [
          "Portfolio reporting",
          "A weight chart shows sector shares but not rupee exposure without the portfolio value; a time-series chart reveals changes over time."
        ],
        "remember": "Read units and total before interpreting the picture.",
        "source": "Goldman §12.6 printed pp. 351–354",
        "priority": "Useful statistical foundation",
        "steps": [
          "Identify category versus time.",
          "Read values against the stated scale.",
          "Check whether the question needs total, share, difference or rate."
        ],
        "trap": "A pie chart's largest slice need not be a majority."
      }
    },
    "exercises": [
      [
        "Easy",
        "Solve −3x≥12.",
        "Divide by a negative; reverse sign.",
        "x≤−4."
      ],
      [
        "Applied",
        "A hypothetical budget B must be strictly below ₹20,000. Is B=20,000 allowed?",
        "Strict inequality excludes equality.",
        "No."
      ],
      [
        "Challenge",
        "A fair die is rolled once. P(not rolling 1 or 2)?",
        "Find the complement.",
        "4/6=2/3."
      ],
      [
        "Bridge",
        "Write solution of −3≤2x+1<7 in interval notation.",
        "Subtract 1 then divide by positive 2.",
        "[−2,3)."
      ],
      [
        "Applied",
        "A bag contains 4 green and 6 blue objects. Two are drawn uniformly without replacement. Find P(both green).",
        "After a green draw, 3 green remain out of 9 objects.",
        "4/10 × 3/9 = 2/15."
      ],
      [
        "Extended practice",
        "Group A has 20 faults over 1,000 tests, B has 12 over 300. Which has higher fault rate?",
        "Compare counts per test.",
        "A=2%, B=4%; B higher."
      ]
    ]
  },
  "pa-13": {
    "concepts": {
      "Cartesian plane": {
        "feel": "Coordinates are two directions: across first, then up or down.",
        "visual": {
          "kind": "plot",
          "data": [
            "points",
            [
              [
                -3,
                2
              ],
              [
                3,
                2
              ],
              [
                -3,
                -2
              ],
              [
                3,
                -2
              ]
            ],
            "Four quadrants"
          ]
        },
        "why": "The x coordinate selects horizontal location; y selects vertical location. Axes divide the plane into four quadrants.",
        "traditional": [
          "Locate (−4,−1)",
          "Quadrant III."
        ],
        "real": [
          "A warehouse map uses coordinates (aisle offset, shelf offset)",
          "(3,−2) means 3 units right and 2 down from the reference point, under that convention."
        ],
        "remember": "Across, then vertical."
      },
      "Graphing equations": {
        "feel": "A graph is a map of all input-output pairs that obey a rule.",
        "visual": {
          "kind": "plot",
          "data": [
            "line",
            [
              [
                -2,
                -3
              ],
              [
                -1,
                -1
              ],
              [
                0,
                1
              ],
              [
                1,
                3
              ],
              [
                2,
                5
              ]
            ],
            "y = 2x + 1"
          ]
        },
        "why": "For each x, substitute into the equation to compute y; all valid pairs belong to the graph.",
        "traditional": [
          "For y=3x−2, find y at x=4",
          "10, giving (4,10)."
        ],
        "real": [
          "A plan costs ₹50 fixed plus ₹8 per GB",
          "At 10 GB cost ₹130; the straight-line model applies only within the stated pricing regime."
        ],
        "remember": "A point is a solution pair."
      },
      "Slope": {
        "feel": "Slope is steepness measured as vertical change per horizontal change.",
        "visual": {
          "kind": "plot",
          "data": [
            "slope",
            [
              [
                1,
                3
              ],
              [
                4,
                9
              ]
            ],
            "Rise 6; run 3; slope 2"
          ]
        },
        "why": "Ratios of rise to run stay constant on a straight nonvertical line. Reversing both points changes both signs, leaving the ratio unchanged.",
        "traditional": [
          "Slope from (2,7) to (5,1)",
          "(1−7)/(5−2)=−2."
        ],
        "real": [
          "A delivery bill rises from ₹120 at 5 km to ₹180 at 10 km",
          "Slope ₹60/5=₹12 per km for this linear model."
        ],
        "remember": "Rise ÷ run; use consistent point order."
      },
      "Linear equation": {
        "feel": "A line has a starting height and a constant rate of change.",
        "visual": {
          "kind": "plot",
          "data": [
            "line",
            [
              [
                0,
                2
              ],
              [
                1,
                3
              ],
              [
                2,
                4
              ],
              [
                3,
                5
              ]
            ],
            "y = x + 2: intercept 2"
          ]
        },
        "why": "The intercept is the value when x=0, and each additional unit of x changes y by m.",
        "traditional": [
          "Identify m and b in y=−3x+8",
          "m=−3, b=8."
        ],
        "real": [
          "A hypothetical data plan costs ₹199 fixed plus ₹10 per extra GB",
          "C=199+10g; at 6 extra GB, ₹259. Real plans may have tiers."
        ],
        "remember": "Intercept = start; slope = change per unit."
      },
      "Similarity, Pythagoras and distance": {
        "feel": "Horizontal and vertical differences are the legs of an invisible right triangle joining two points.",
        "visual": {
          "kind": "plot",
          "data": [
            "slope",
            [
              [
                1,
                2
              ],
              [
                4,
                6
              ]
            ],
            "Horizontal distance 3, vertical distance 4; diagonal distance 5."
          ]
        },
        "why": "The coordinate grid turns geometry into algebra: the Pythagorean theorem gives the diagonal, while averaging each coordinate gives the midpoint.",
        "traditional": [
          "Find distance from (−2,1) to (4,9)",
          "√(6²+8²)=10."
        ],
        "real": [
          "Robotics",
          "Moving 6 m east and 8 m north has straight-line displacement 10 m, but travelled path length 14 m."
        ],
        "remember": "Distance uses squares; slope uses signed differences.",
        "source": "Goldman §§9.1–9.2, 9.7–9.8; Blitzer §2.8 (midpoint is later).",
        "priority": "Useful geometry foundation"
      },
      "Right-triangle trigonometry and transformations": {
        "feel": "Angles control proportions of sides, and transformations move or flip points without stretching them.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Transformation",
              "Point (2,3) becomes"
            ],
            [
              "Translate (+4,−1)",
              "(6,2)"
            ],
            [
              "Reflect in x-axis",
              "(2,−3)"
            ],
            [
              "Rotate 90° CCW",
              "(−3,2)"
            ]
          ]
        },
        "why": "Similar right triangles share side ratios. Rigid transformations preserve lengths, unlike a scaling operation.",
        "traditional": [
          "For opposite=5 and adjacent=12, find sin and tan",
          "Hypotenuse=13; sin=5/13, tan=5/12."
        ],
        "real": [
          "Graphics programming",
          "A point in a 2D game is translated by a movement vector. Rotations/reflections change its coordinates while preserving its distance from the rotation center where applicable."
        ],
        "remember": "Trig ratios depend on angle; transformations act on coordinates.",
        "source": "Goldman §§9.1–9.4, 9.9–9.10.",
        "priority": "Preview — study fully with trigonometry"
      },
      "Systems of two linear equations": {
        "feel": "Each equation is a line of possible pairs. Only the crossing satisfies both constraints.",
        "visual": {
          "kind": "table",
          "data": [
            [
              "Equation",
              "Eliminate y"
            ],
            [
              "x+y=10",
              "x+y=10"
            ],
            [
              "x−y=4",
              "x−y=4"
            ],
            [
              "Add",
              "2x=14"
            ],
            [
              "Check",
              "(7,3) satisfies both"
            ]
          ]
        },
        "why": "Adding equivalent equations removes one variable while retaining necessary conditions; substitute back to verify both.",
        "traditional": [
          "Solve 2x+y=11 and x−y=1",
          "x=4,y=3."
        ],
        "real": [
          "Business",
          "20 tickets sold, adult ₹100 and student ₹60, revenue ₹1,600. a+s=20 and 100a+60s=1600 ⇒ a=10,s=10."
        ],
        "remember": "One pair must satisfy every equation.",
        "source": "Goldman §§7.3, 7.5–7.6, 7.8 optional; college algebra systems chapters.",
        "priority": "Preview — full study in College Algebra",
        "steps": [
          "2x+3y=13; 3x−2y=0.",
          "Multiply first by 2 and second by 3.",
          "4x+6y=26; 9x−6y=0.",
          "13x=26 ⇒ x=2; y=3."
        ],
        "trap": "Verify both equations; a zero determinant does not automatically mean no solution.",
        "extra": [
          "Solve y=2x−1 and x+y=8",
          "x=3, y=5."
        ]
      },
      "Quadratic graphs and the vertex": {
        "feel": "A parabola bends symmetrically around a turning point.",
        "visual": {
          "kind": "plot",
          "data": [
            "line",
            [
              [
                0,
                3
              ],
              [
                1,
                0
              ],
              [
                2,
                -1
              ],
              [
                3,
                0
              ],
              [
                4,
                3
              ]
            ],
            "Sampled points of y=(x−2)²−1; actual curve is smooth."
          ]
        },
        "why": "Completing the square exposes the center because the squared term is smallest at x=h. Equal offsets from h give equal heights.",
        "traditional": [
          "Find vertex and intercepts of y=x²+2x−3",
          "Vertex (−1,−4); x-intercepts −3,1; y-intercept −3."
        ],
        "real": [
          "Hypothetical production",
          "P(q)=−q²+12q−20 has maximum modelled profit at q=6, provided this quantity is feasible."
        ],
        "remember": "The vertex is the turning point; the roots are zero crossings.",
        "source": "Goldman §11.5 printed pp. 324–328",
        "priority": "Preview — college algebra",
        "steps": [
          "Find h=−b/(2a).",
          "Evaluate k=f(h).",
          "Find intercepts and plot symmetric points."
        ],
        "trap": "A vertex is not always an x-intercept."
      },
      "Linear equation forms and intercepts": {
        "feel": "A line can be described by a starting point and slope or by constraints on both coordinates.",
        "visual": {
          "kind": "plot",
          "data": [
            "line",
            [
              [
                0,
                6
              ],
              [
                2,
                3
              ],
              [
                4,
                0
              ]
            ],
            "3x+2y=12; intercepts (0,6) and (4,0)"
          ]
        },
        "why": "All equivalent forms represent the same ordered pairs; each form makes a different feature easy to read.",
        "traditional": [
          "Line through (2,5) with slope 3",
          "y−5=3(x−2) ⇒ y=3x−1."
        ],
        "real": [
          "Budget constraint",
          "Input A costs ₹30 per unit and input B ₹20 per unit; spending exactly ₹1,200 gives 30x+20y=1200. Only nonnegative feasible quantities are relevant."
        ],
        "remember": "Choose the form that reveals what you need.",
        "source": "Goldman §§7.2–7.4; supplementary point-slope notation",
        "priority": "Bridge practice",
        "steps": [
          "Set y=0 in 3x+2y=12 → x=4.",
          "Set x=0 → y=6.",
          "Slope=(0−6)/(4−0)=−3/2."
        ],
        "trap": "Vertical lines cannot be written as y=mx+b."
      }
    },
    "exercises": [
      [
        "Easy",
        "Which quadrant contains (−2,4)?",
        "x negative, y positive.",
        "II."
      ],
      [
        "Applied",
        "A linear cost rises from ₹250 at 5 units to ₹400 at 10 units. Find slope.",
        "Change in cost divided by change in units.",
        "₹30 per unit."
      ],
      [
        "Challenge",
        "Find the line through (0,−2) and (3,7).",
        "Use slope and the y-intercept.",
        "y=3x−2."
      ],
      [
        "Preview",
        "Two lines y=2x+1 and y=−x+7 intersect where?",
        "Equate the two expressions.",
        "(2,5)."
      ],
      [
        "Extended practice",
        "Find vertex, real roots and y-intercept of y=x²−6x+8.",
        "Complete square or factor.",
        "Vertex (3,−1); roots 2,4; y-intercept (0,8)."
      ],
      [
        "Extended practice",
        "Solve 3x+2y=16 and x−y=2 by elimination.",
        "Multiply the second by 2 and add.",
        "x=4,y=2."
      ]
    ]
  }
};
