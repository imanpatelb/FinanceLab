// FinanceLab Visual Mathematics Studio — original instructional models and illustrative real-world scenarios.
// Template: feel → see → why → formal rule → worked examples → memory cue → practice.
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
        "remember": "Place tells value; estimate before trusting a result."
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
        "remember": "Group → powers → ×/÷ → +/−."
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
        "remember": "Substitute with parentheses, then evaluate."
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
        "remember": "Denominator = piece size; numerator = count."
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
          "An electricity bill rises from ₹1,200 to ₹1,380",
          "Increase ₹180; 180/1200=15%."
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
          "kind": "numberline",
          "data": {
            "a": -3,
            "b": 7,
            "from": 2,
            "to": 6,
            "label": "x > 2: values to the right, excluding 2"
          }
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
      ]
    ]
  }
};
