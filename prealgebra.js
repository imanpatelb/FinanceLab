// Original FinanceLab study notes; integrated cross-text coverage, original explanations and examples.
window.LESSONS.push(...[
  {
    "id": "pa-01",
    "subject": "Quantitative Methods",
    "module": "Mathematics Foundations · Pre-Algebra",
    "unit": "01 · Arithmetic and number properties",
    "title": "01 · Whole numbers",
    "description": "Arithmetic, estimation, exponents and logical reasoning. Textbook pp. 2–31.",
    "minutes": 24,
    "objective": "Use arithmetic fluently, check estimates and express relationships without guessing blindly.",
    "concepts": [
      {
        "title": "Place value and estimation",
        "hook": "Check magnitude first",
        "body": "A digit's position determines its value. Round to a suitable place to estimate an answer; then compare with the exact result. For ordinary school rounding, look at the first discarded digit: 0–4 retain the last kept digit, 5–9 increase it for a nonnegative magnitude. For negatives, specify the tie convention; rounding is distinct from truncation.",
        "example": "487 × 62 is approximately 500 × 60 = 30,000.",
        "source": "Goldman §1.6; Blitzer P.1"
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
      },
      {
        "title": "Sets and mathematical membership",
        "hook": "Describe a collection precisely",
        "body": "A set contains distinct elements. Use roster {2,4,6}, set-builder {x∈ℤ : 0<x<7 and x is even}, ∈ for membership, ∉ for nonmembership, ∅ for the empty set, and ⊆ for subset. Equal sets contain exactly the same elements; order and repeats do not matter. ∅ and A are subsets of A. A proper subset is a subset not equal to the original set. The empty set is not the same as {0} or {∅}. Distinguish listing elements from specifying a condition; ellipses require a recognizable pattern.",
        "example": "2∈{2,4}; {2}⊆{2,4}; {2,4}={4,2}.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1",
        "priority": "Core prerequisite"
      },
      {
        "title": "Set union and intersection",
        "hook": "Combine or overlap",
        "body": "A∪B contains elements in either set (including both); A∩B contains elements in both. Disjoint sets have empty intersection. The number of elements in a finite union is |A|+|B|−|A∩B|.",
        "example": "A={1,2,3}, B={3,4}; A∪B={1,2,3,4}; A∩B={3}.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1 (union/intersection explicit in Blitzer P.1).",
        "priority": "Core prerequisite"
      },
      {
        "title": "The real number system",
        "hook": "Know which number family you are using",
        "body": "Natural numbers (here 1,2,…), whole numbers (0,1,2,…), integers ℤ, rational numbers ℚ={p/q : p,q∈ℤ,q≠0}, irrational numbers (not rational), and real numbers ℝ (rational or irrational). ℕ⊆whole⊆ℤ⊆ℚ⊆ℝ. Some authors include 0 in ℕ; follow the stated convention. Nonnegative integers include zero; positive integers do not. Nonpositive integers include zero; negative integers do not. Classify the value, not the appearance of an expression.",
        "example": "−4 is integer, rational and real; √2 and π are irrational and real; 0.25 is rational.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1; Goldman §5.1",
        "priority": "Core prerequisite"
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
        "A digit's position determines its value. Round to a suitable place to estimate an answer; then compare with the exact result. For ordinary school rounding, look at the first discarded digit: 0–4 retain the last kept digit, 5–9 increase it for a nonnegative magnitude. For negatives, specify the tie convention; rounding is distinct from truncation."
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
      ],
      [
        "Sets and mathematical membership",
        "A set contains distinct elements. Use roster {2,4,6}, set-builder {x∈ℤ : 0<x<7 and x is even}, ∈ for membership, ∉ for nonmembership, ∅ for the empty set, and ⊆ for subset. Equal sets contain exactly the same elements; order and repeats do not matter. ∅ and A are subsets of A. A proper subset is a subset not equal to the original set. The empty set is not the same as {0} or {∅}. Distinguish listing elements from specifying a condition; ellipses require a recognizable pattern."
      ],
      [
        "Set union and intersection",
        "A∪B contains elements in either set (including both); A∩B contains elements in both. Disjoint sets have empty intersection. The number of elements in a finite union is |A|+|B|−|A∩B|."
      ],
      [
        "The real number system",
        "Natural numbers (here 1,2,…), whole numbers (0,1,2,…), integers ℤ, rational numbers ℚ={p/q : p,q∈ℤ,q≠0}, irrational numbers (not rational), and real numbers ℝ (rational or irrational). ℕ⊆whole⊆ℤ⊆ℚ⊆ℝ. Some authors include 0 in ℕ; follow the stated convention. Nonnegative integers include zero; positive integers do not. Nonpositive integers include zero; negative integers do not. Classify the value, not the appearance of an expression."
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
    "minutes": 21,
    "objective": "Apply the order of operations and explain the properties that justify simplification.",
    "concepts": [
      {
        "title": "Order of operations",
        "hook": "A shared convention",
        "body": "Evaluate grouping symbols, then exponents, then multiplication/division left to right, then addition/subtraction left to right. A fraction bar groups the entire numerator and denominator; radical bars and absolute-value bars also group their contents. Start with innermost grouping. Standard mathematical notation treats −a² as −(a²).",
        "example": "2 + 3(4 + 1)² = 77; 24 ÷ 4 × 2 = 12.",
        "source": "Blitzer P.1 printed p. 3; Goldman §1.7"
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
        "body": "a+0=a; a×1=a; a×0=0; a/1=a. For a≠0, a/a=1 and 0/a=0. Division by zero is undefined. Zero has no reciprocal; 0/0 is undefined.",
        "example": "7×0=0, but 7÷0 is undefined."
      },
      {
        "title": "Expressions, equations and area",
        "hook": "Value versus statement",
        "body": "An expression has a value; an equation asserts equality between expressions. Rectangle area is length × width; square area is side².",
        "example": "3+5 is an expression; 3+5=12−4 is a true equation."
      },
      {
        "title": "Closure, inverses and equality laws",
        "hook": "Know what makes an algebra step legal",
        "body": "Real numbers are closed under +, −, ×, and division by a nonzero real number. The additive inverse of a is −a, the multiplicative inverse is 1/a for a≠0. Equality is reflexive (a=a), symmetric (a=b⇒b=a), and transitive (a=b,b=c⇒a=c). Subtraction is addition of the opposite; division is multiplication by the reciprocal. Multiplication by −1 yields the additive opposite: (−1)a=−a. If ab=0 then at least one factor is zero over ℝ; the converse holds too. In real arithmetic zero is the unique additive identity and one is the unique multiplicative identity.",
        "example": "3+(-3)=0; 3×(1/3)=1; integers are not closed under division because 1÷2=1/2.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1",
        "priority": "Core prerequisite"
      },
      {
        "title": "Integer exponent laws",
        "hook": "Powers combine by counting factors",
        "body": "For nonzero bases where needed: a^m a^n=a^(m+n); a^m/a^n=a^(m−n); (a^m)^n=a^(mn); (ab)^n=a^n b^n; (a/b)^n=a^n/b^n (b≠0); a^0=1 and a^(−n)=1/a^n for a≠0. Do not use a^0 rule at a=0. A negative exponent means reciprocal, not negative value. When several variables occur, simplify coefficients and powers of each base separately. A zero base with positive integer exponent equals zero; 0⁰ is left undefined in this elementary algebra setting. Parentheses determine the base.",
        "example": "(2x³y⁻²)²=4x⁶/y⁴ for x,y≠0.",
        "source": "Kaufmann–Schwitters §0.2; Kaufmann §1.2; Blitzer §P.2",
        "priority": "Core prerequisite"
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
        "Evaluate grouping symbols, then exponents, then multiplication/division left to right, then addition/subtraction left to right. A fraction bar groups the entire numerator and denominator; radical bars and absolute-value bars also group their contents. Start with innermost grouping. Standard mathematical notation treats −a² as −(a²)."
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
        "a+0=a; a×1=a; a×0=0; a/1=a. For a≠0, a/a=1 and 0/a=0. Division by zero is undefined. Zero has no reciprocal; 0/0 is undefined."
      ],
      [
        "Expressions, equations and area",
        "An expression has a value; an equation asserts equality between expressions. Rectangle area is length × width; square area is side²."
      ],
      [
        "Closure, inverses and equality laws",
        "Real numbers are closed under +, −, ×, and division by a nonzero real number. The additive inverse of a is −a, the multiplicative inverse is 1/a for a≠0. Equality is reflexive (a=a), symmetric (a=b⇒b=a), and transitive (a=b,b=c⇒a=c). Subtraction is addition of the opposite; division is multiplication by the reciprocal. Multiplication by −1 yields the additive opposite: (−1)a=−a. If ab=0 then at least one factor is zero over ℝ; the converse holds too. In real arithmetic zero is the unique additive identity and one is the unique multiplicative identity."
      ],
      [
        "Integer exponent laws",
        "For nonzero bases where needed: a^m a^n=a^(m+n); a^m/a^n=a^(m−n); (a^m)^n=a^(mn); (ab)^n=a^n b^n; (a/b)^n=a^n/b^n (b≠0); a^0=1 and a^(−n)=1/a^n for a≠0. Do not use a^0 rule at a=0. A negative exponent means reciprocal, not negative value. When several variables occur, simplify coefficients and powers of each base separately. A zero base with positive integer exponent equals zero; 0⁰ is left undefined in this elementary algebra setting. Parentheses determine the base."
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
    "minutes": 36,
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
        "body": "Evaluate an expression by substituting values and applying order of operations, using parentheses for negative values. An expression has a domain: substitute only inputs for which every operation is defined. Use exact fractions before rounding and check the units of a model output.",
        "example": "For x=3, 2x+5=11; for x=−3, x²=9.",
        "source": "Blitzer P.1; Kaufmann–Schwitters §0.1"
      },
      {
        "title": "Volume",
        "hook": "Count cubic units",
        "body": "Volume measures three-dimensional space. A rectangular prism has V=lwh.",
        "example": "A 2×3×4 cuboid has volume 24 cubic units."
      },
      {
        "title": "Monomials, polynomials and degree",
        "hook": "Build algebra from terms",
        "body": "A polynomial in x is a finite sum of terms a_k x^k with real coefficients and nonnegative integer powers k. A monomial is one term, binomial two, trinomial three. Degree is highest exponent with nonzero coefficient; the zero polynomial has no ordinary degree. Standard form is descending powers. In multiple variables, a term's total degree is the sum of exponents.",
        "example": "−2x³+4x−8 has degree 3 and leading coefficient −2; x⁻¹+1 and √x are not polynomials.",
        "source": "Kaufmann–Schwitters §0.3; Kaufmann §1.3; Blitzer §P.4; Goldman §§6.1–6.5",
        "priority": "Core prerequisite"
      },
      {
        "title": "Polynomial arithmetic and division by monomials",
        "hook": "Every term participates",
        "body": "Add/subtract by combining like terms, distribute a minus to the entire subtracted polynomial. Multiply each term of one polynomial by each term of the other. Divide each numerator term by a nonzero monomial; simplify using exponent rules and keep restrictions. Missing powers have coefficient zero. For subtraction, align like powers and distribute the negative to every term of the subtrahend. For products of more than two factors, expand one pair at a time.",
        "example": "(2x+3)(x−4)=2x²−5x−12; (6x³−9x²)/(3x)=2x²−3x, x≠0.",
        "source": "Kaufmann–Schwitters §0.3; Kaufmann §1.3; Blitzer §P.4; Goldman §§6.1–6.5",
        "priority": "Core prerequisite"
      },
      {
        "title": "Special products and Pascal's triangle",
        "hook": "Recognize expansion patterns",
        "body": "(a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b². Cubes: (a±b)³=a³±3a²b+3ab²±b³. For (a+b)^n with whole n≥0, coefficients follow Pascal rows; each interior entry is the sum of the two above. The nth row starting at row 0 has n+1 entries. The powers of the first term decrease from n to 0 while those of the second increase from 0 to n. For a difference use the signed second term.",
        "example": "(x+4)²=x²+8x+16; (x+2)³=x³+6x²+12x+8.",
        "source": "Kaufmann–Schwitters §0.3; Kaufmann §1.3; Blitzer §P.4; Goldman §§6.1–6.5; binomial expansion emphasized in Kaufmann.",
        "priority": "Core prerequisite"
      },
      {
        "title": "Geometry reference: area, volume and surface area",
        "hook": "Measure different dimensions",
        "body": "Triangle A=bh/2; parallelogram A=bh; trapezoid A=h(b₁+b₂)/2; circle A=πr², circumference 2πr; prism V=Bh, cylinder V=πr²h; pyramid/cone V=Bh/3; closed cylinder S=2πr²+2πrh; cone S=πr²+πrs with slant height s; sphere V=4πr³/3 and S=4πr². Area uses squared units, volume cubed; surface area sums external faces. For right prisms S=2B+perimeter×h; regular right pyramids S=B+perimeter×slant height/2.",
        "example": "Cylinder with r=2,h=5: V=20π; closed surface area=28π.",
        "source": "Goldman §§8.1–8.8; college-book geometry reference pages.",
        "priority": "Useful geometry foundation"
      },
      {
        "title": "Polynomial long division and fractional-power factoring",
        "hook": "Preview extended algebra techniques",
        "body": "Polynomial long division: divide leading terms, multiply divisor by quotient term, subtract, repeat until remainder degree < divisor degree. P=DQ+R, D nonzero. Blitzer P.5 also factors expressions with rational exponents: extract the smallest exponent of a common positive base, e.g. x^(−1/2) from x^(1/2)+x^(−1/2) when x>0.",
        "example": "(x²+3x+2)÷(x+1)=x+2, remainder 0; x^(1/2)+x^(−1/2)=x^(−1/2)(x+1).",
        "source": "Goldman §6.5; Blitzer §P.5 fractional powers; college main polynomial division chapters.",
        "priority": "Mixed: fractional-power factoring is core in Blitzer P.5; long division is a preview"
      },
      {
        "title": "Polygons, polyhedra and angle sums",
        "hook": "Count the structure, not just the shape.",
        "body": "A simple polygon is a closed plane figure with straight sides. A convex polygon has no inward vertex; a regular polygon has equal sides and angles. An n-gon has n(n−3)/2 diagonals and interior angle sum (n−2)180°. A convex regular n-gon has each exterior turn 360°/n. Polyhedra have polygonal faces, edges and vertices; for convex polyhedra V−E+F=2. Prisms and pyramids with polygonal bases are polyhedra.",
        "example": "A hexagon has 9 diagonals, angle sum 720°, and regular interior angle 120°. A cube has 8−12+6=2.",
        "source": "Goldman §§8.1–8.2 printed pp. 205–213",
        "priority": "Geometry enrichment"
      },
      {
        "title": "Triangles, quadrilaterals and angle measurement",
        "hook": "Classify by properties, not appearance.",
        "body": "Triangle interior angles sum to 180°. Acute angles satisfy 0°<θ<90°, right=90°, obtuse 90°<θ<180°; 180° is straight, 360° a full turn. Triangles are classified by angles (acute, right, obtuse) and sides (equilateral, isosceles, scalene). A square is both a rectangle and rhombus; both are parallelograms. A trapezoid has a pair of parallel sides; inclusive/exclusive conventions vary. 1°=60 arcminutes=3600 arcseconds.",
        "example": "A triangle with angles 45°,45°,90° is right and isosceles.",
        "source": "Goldman §8.2 printed pp. 210–213",
        "priority": "Geometry enrichment"
      },
      {
        "title": "Compare mathematical models against observations",
        "hook": "Define, evaluate, compare, qualify.",
        "body": "A mathematical model is a formula plus a definition of variables, units and assumptions. Evaluate at the correct input, compare with observed data, and interpret the residual (observed−predicted). Residual notation is supplemental. An approximate fit does not imply validity outside the observed range.",
        "example": "Observed demand 110 at t=2; model D=80+12t predicts 104; observed−predicted=6.",
        "source": "Blitzer P.1 printed pp. 3–4 and Chapter P review",
        "priority": "Core modelling practice"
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
        "Evaluate an expression by substituting values and applying order of operations, using parentheses for negative values. An expression has a domain: substitute only inputs for which every operation is defined. Use exact fractions before rounding and check the units of a model output."
      ],
      [
        "Volume",
        "Volume measures three-dimensional space. A rectangular prism has V=lwh."
      ],
      [
        "Monomials, polynomials and degree",
        "A polynomial in x is a finite sum of terms a_k x^k with real coefficients and nonnegative integer powers k. A monomial is one term, binomial two, trinomial three. Degree is highest exponent with nonzero coefficient; the zero polynomial has no ordinary degree. Standard form is descending powers. In multiple variables, a term's total degree is the sum of exponents."
      ],
      [
        "Polynomial arithmetic and division by monomials",
        "Add/subtract by combining like terms, distribute a minus to the entire subtracted polynomial. Multiply each term of one polynomial by each term of the other. Divide each numerator term by a nonzero monomial; simplify using exponent rules and keep restrictions. Missing powers have coefficient zero. For subtraction, align like powers and distribute the negative to every term of the subtrahend. For products of more than two factors, expand one pair at a time."
      ],
      [
        "Special products and Pascal's triangle",
        "(a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b². Cubes: (a±b)³=a³±3a²b+3ab²±b³. For (a+b)^n with whole n≥0, coefficients follow Pascal rows; each interior entry is the sum of the two above. The nth row starting at row 0 has n+1 entries. The powers of the first term decrease from n to 0 while those of the second increase from 0 to n. For a difference use the signed second term."
      ],
      [
        "Geometry reference: area, volume and surface area",
        "Triangle A=bh/2; parallelogram A=bh; trapezoid A=h(b₁+b₂)/2; circle A=πr², circumference 2πr; prism V=Bh, cylinder V=πr²h; pyramid/cone V=Bh/3; closed cylinder S=2πr²+2πrh; cone S=πr²+πrs with slant height s; sphere V=4πr³/3 and S=4πr². Area uses squared units, volume cubed; surface area sums external faces. For right prisms S=2B+perimeter×h; regular right pyramids S=B+perimeter×slant height/2."
      ],
      [
        "Polynomial long division and fractional-power factoring",
        "Polynomial long division: divide leading terms, multiply divisor by quotient term, subtract, repeat until remainder degree < divisor degree. P=DQ+R, D nonzero. Blitzer P.5 also factors expressions with rational exponents: extract the smallest exponent of a common positive base, e.g. x^(−1/2) from x^(1/2)+x^(−1/2) when x>0."
      ],
      [
        "Polygons, polyhedra and angle sums",
        "A simple polygon is a closed plane figure with straight sides. A convex polygon has no inward vertex; a regular polygon has equal sides and angles. An n-gon has n(n−3)/2 diagonals and interior angle sum (n−2)180°. A convex regular n-gon has each exterior turn 360°/n. Polyhedra have polygonal faces, edges and vertices; for convex polyhedra V−E+F=2. Prisms and pyramids with polygonal bases are polyhedra."
      ],
      [
        "Triangles, quadrilaterals and angle measurement",
        "Triangle interior angles sum to 180°. Acute angles satisfy 0°<θ<90°, right=90°, obtuse 90°<θ<180°; 180° is straight, 360° a full turn. Triangles are classified by angles (acute, right, obtuse) and sides (equilateral, isosceles, scalene). A square is both a rectangle and rhombus; both are parallelograms. A trapezoid has a pair of parallel sides; inclusive/exclusive conventions vary. 1°=60 arcminutes=3600 arcseconds."
      ],
      [
        "Compare mathematical models against observations",
        "A mathematical model is a formula plus a definition of variables, units and assumptions. Evaluate at the correct input, compare with observed data, and interpret the residual (observed−predicted). Residual notation is supplemental. An approximate fit does not imply validity outside the observed range."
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
    "minutes": 27,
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
      },
      {
        "title": "Multi-step equations and rational equations",
        "hook": "Preserve the set of solutions",
        "body": "Expand, collect variable terms on one side, constants on the other. An identity holds for all allowed inputs; a contradiction has no solution. In rational equations, first exclude zeros of denominators, multiply by LCD on both sides, solve, and substitute into the original to reject invalid roots. Fractional coefficients can be cleared by multiplying the entire equation by the numerical LCD. When variables occur on both sides, collect them before dividing. If the variables cancel, distinguish an identity from a contradiction over the original domain.",
        "example": "3(x+4)=2x+19 ⇒ x=7; x/(x−1)=2 ⇒ x=2, with x≠1.",
        "source": "Goldman §§3.2, 5.3–5.7; rational expressions in all college reviews; Blitzer §1.2.",
        "priority": "Essential bridge practice"
      },
      {
        "title": "Zero-product rule and quadratic preview",
        "hook": "Products expose roots",
        "body": "If real factors u,v have uv=0, then u=0 or v=0. Move everything to one side before factoring a quadratic. Square-root method x²=k gives x=±√k when k>0, x=0 when k=0, no real solution when k<0. Completing the square transforms ax²+bx+c=0 (a≠0) into a square; quadratic formula x=(−b±√(b²−4ac))/(2a). Discriminant gives 2, 1, or 0 real roots for positive, zero, or negative values. Completing the square: divide by a, move c/a to the other side, then add (b/(2a))² to both sides. Derivation: multiply ax²+bx+c=0 by 4a and rearrange to (2ax+b)²=b²−4ac; take both roots and divide by 2a. For D<0, the complex roots use i√(−D).",
        "example": "x²−7x+12=0 ⇒ (x−3)(x−4)=0 ⇒ x=3 or 4.",
        "source": "Goldman §§6.7, 11.1–11.5; college texts' main equation chapters.",
        "priority": "Preview — formal mastery in College Algebra"
      },
      {
        "title": "Physical models: balance, motion and parallel rates",
        "hook": "Translate a real situation into an equation",
        "body": "For a negligible-weight lever in static equilibrium with perpendicular forces, F₁d₁=F₂d₂ about the pivot. Constant speed uses d=vt; momentum p=mv in one dimension with sign. Positive resistances in series add; parallel resistances obey 1/R=Σ1/Rᵢ. These are models with specific assumptions.",
        "example": "For a 4 m ideal lever, 60 N at x balances 20 N at 4−x: 60x=20(4−x) ⇒ x=1 m.",
        "source": "Goldman §§3.3–3.4, 5.8 (electronics optional).",
        "priority": "Useful modelling enrichment"
      },
      {
        "title": "Radical equations and extraneous solutions",
        "hook": "Check after squaring",
        "body": "For real radical equations, require nonnegative even-root radicands and nonnegative isolated even-root side. Isolate a radical, raise both sides to its index, solve and verify every candidate in original equation. Squaring may introduce extra solutions.",
        "example": "√(x+5)=x−1 ⇒ x≥1; x+5=(x−1)² ⇒ x²−3x−4=0 ⇒ x=4 or −1; only 4 works.",
        "source": "Goldman §10.6; later college miscellaneous equations.",
        "priority": "Preview — full study in College Algebra"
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
      ],
      [
        "Multi-step equations and rational equations",
        "Expand, collect variable terms on one side, constants on the other. An identity holds for all allowed inputs; a contradiction has no solution. In rational equations, first exclude zeros of denominators, multiply by LCD on both sides, solve, and substitute into the original to reject invalid roots. Fractional coefficients can be cleared by multiplying the entire equation by the numerical LCD. When variables occur on both sides, collect them before dividing. If the variables cancel, distinguish an identity from a contradiction over the original domain."
      ],
      [
        "Zero-product rule and quadratic preview",
        "If real factors u,v have uv=0, then u=0 or v=0. Move everything to one side before factoring a quadratic. Square-root method x²=k gives x=±√k when k>0, x=0 when k=0, no real solution when k<0. Completing the square transforms ax²+bx+c=0 (a≠0) into a square; quadratic formula x=(−b±√(b²−4ac))/(2a). Discriminant gives 2, 1, or 0 real roots for positive, zero, or negative values. Completing the square: divide by a, move c/a to the other side, then add (b/(2a))² to both sides. Derivation: multiply ax²+bx+c=0 by 4a and rearrange to (2ax+b)²=b²−4ac; take both roots and divide by 2a. For D<0, the complex roots use i√(−D)."
      ],
      [
        "Physical models: balance, motion and parallel rates",
        "For a negligible-weight lever in static equilibrium with perpendicular forces, F₁d₁=F₂d₂ about the pivot. Constant speed uses d=vt; momentum p=mv in one dimension with sign. Positive resistances in series add; parallel resistances obey 1/R=Σ1/Rᵢ. These are models with specific assumptions."
      ],
      [
        "Radical equations and extraneous solutions",
        "For real radical equations, require nonnegative even-root radicands and nonnegative isolated even-root side. Isolate a radical, raise both sides to its index, solve and verify every candidate in original equation. Squaring may introduce extra solutions."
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
    "minutes": 15,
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
      },
      {
        "title": "Scientific notation calculations and significant scale",
        "hook": "Compute with coefficients and powers separately",
        "body": "For nonzero signed numbers, write a×10^n with 1≤|a|<10. Multiply/divide coefficients and add/subtract exponents, then renormalize. For addition/subtraction, first express terms using a common power of ten. Zero is ordinarily written 0.",
        "example": "(3×10⁵)(4×10⁻²)=12×10³=1.2×10⁴.",
        "source": "Kaufmann–Schwitters §0.2; Kaufmann §1.2; Blitzer §P.2",
        "priority": "Core prerequisite"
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
      ],
      [
        "Scientific notation calculations and significant scale",
        "For nonzero signed numbers, write a×10^n with 1≤|a|<10. Multiply/divide coefficients and add/subtract exponents, then renormalize. For addition/subtraction, first express terms using a common power of ten. Zero is ordinarily written 0."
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
    "minutes": 24,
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
      },
      {
        "title": "Factoring: common factors and grouping",
        "hook": "Reverse distribution",
        "body": "Factor out the GCF of coefficients and the lowest shared variable powers. Group terms when groups reveal the same binomial factor. Always multiply factors back to verify and factor completely over the intended number system. A common factor may be a whole binomial, and opposite binomials can be made equal by factoring out −1. Extract a negative GCF if it makes the leading coefficient of the bracket positive.",
        "example": "6x²+9x=3x(2x+3); xy+2x+3y+6=(x+3)(y+2).",
        "source": "Kaufmann–Schwitters §0.4; Kaufmann §1.4; Blitzer §P.5; Goldman §6.6",
        "priority": "Core prerequisite"
      },
      {
        "title": "Factoring quadratics and special patterns",
        "hook": "Find the hidden product",
        "body": "x²+bx+c=(x+r)(x+s) if r+s=b and rs=c. For ax²+bx+c, find integer factors of ac summing to b, split the middle term and group if possible. a²−b²=(a−b)(a+b); a³±b³=(a±b)(a²∓ab+b²). Perfect-square trinomials reverse special products. Not every polynomial factors over integers. For monic trinomials: if c>0 the two integer factors have the same sign; if c<0 their signs differ. For nonmonic trinomials either use trial factor pairs of a and c and verify the cross term, or the ac method. Repeat factoring until no further factorization is possible over the specified number system. A difference of squares may need multiple passes.",
        "example": "6x²+11x+3=6x²+9x+2x+3=(3x+1)(2x+3).",
        "source": "Kaufmann–Schwitters §0.4; Kaufmann §1.4; Blitzer §P.5; Goldman §6.6",
        "priority": "Core prerequisite"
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
      ],
      [
        "Factoring: common factors and grouping",
        "Factor out the GCF of coefficients and the lowest shared variable powers. Group terms when groups reveal the same binomial factor. Always multiply factors back to verify and factor completely over the intended number system. A common factor may be a whole binomial, and opposite binomials can be made equal by factoring out −1. Extract a negative GCF if it makes the leading coefficient of the bracket positive."
      ],
      [
        "Factoring quadratics and special patterns",
        "x²+bx+c=(x+r)(x+s) if r+s=b and rs=c. For ax²+bx+c, find integer factors of ac summing to b, split the middle term and group if possible. a²−b²=(a−b)(a+b); a³±b³=(a±b)(a²∓ab+b²). Perfect-square trinomials reverse special products. Not every polynomial factors over integers. For monic trinomials: if c>0 the two integer factors have the same sign; if c<0 their signs differ. For nonmonic trinomials either use trial factor pairs of a and c and verify the cross term, or the ac method. Repeat factoring until no further factorization is possible over the specified number system. A difference of squares may need multiple passes."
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
    "minutes": 27,
    "objective": "Represent fractions in multiple forms, simplify and compare them.",
    "concepts": [
      {
        "title": "Fraction meaning",
        "hook": "Equal pieces or division",
        "body": "a/b=a÷b with b≠0. For nonnegative fractions with positive denominators, proper fractions have a<b; improper fractions have a≥b; mixed numbers combine a whole and proper fraction. Denominator gives the number of equal parts in a whole and hence the size 1/b of one part.",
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
      },
      {
        "title": "Repeating decimals and exact rational values",
        "hook": "Separate exact from approximate",
        "body": "A terminating decimal or eventually repeating decimal is rational. To convert a repeat, let x be the decimal, multiply by a suitable power of ten, subtract aligned repeating tails, then solve. A reduced fraction terminates in base 10 exactly when its positive denominator has no prime factors other than 2 and 5.",
        "example": "x=0.272727…; 100x=27.272727…; 99x=27 ⇒ x=3/11.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1; Goldman §§5.1–5.2",
        "priority": "Core prerequisite"
      },
      {
        "title": "Rational expressions and domain restrictions",
        "hook": "A variable denominator is a condition",
        "body": "A rational expression P(x)/Q(x) is a quotient of polynomials with Q(x)≠0. Factor first, then cancel common nonzero factors. Retain every restriction from the original expression even after cancellation. A zero numerator is allowed if the denominator is nonzero. If numerator and denominator have opposite factors, a−b=−(b−a). Simplest form has no shared nonconstant polynomial factors; a factor canceled to 1 is not canceled to 0. State the domain before reducing.",
        "example": "(x²−9)/(x−3)=x+3, but x≠3; the original is undefined at 3.",
        "source": "Kaufmann–Schwitters §0.5; Kaufmann §1.5; Blitzer §P.6",
        "priority": "Core prerequisite"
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
        "a/b=a÷b with b≠0. For nonnegative fractions with positive denominators, proper fractions have a<b; improper fractions have a≥b; mixed numbers combine a whole and proper fraction. Denominator gives the number of equal parts in a whole and hence the size 1/b of one part."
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
      ],
      [
        "Repeating decimals and exact rational values",
        "A terminating decimal or eventually repeating decimal is rational. To convert a repeat, let x be the decimal, multiply by a suitable power of ten, subtract aligned repeating tails, then solve. A reduced fraction terminates in base 10 exactly when its positive denominator has no prime factors other than 2 and 5."
      ],
      [
        "Rational expressions and domain restrictions",
        "A rational expression P(x)/Q(x) is a quotient of polynomials with Q(x)≠0. Factor first, then cancel common nonzero factors. Retain every restriction from the original expression even after cancellation. A zero numerator is allowed if the denominator is nonzero. If numerator and denominator have opposite factors, a−b=−(b−a). Simplest form has no shared nonconstant polynomial factors; a factor canceled to 1 is not canceled to 0. State the domain before reducing."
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
    "minutes": 18,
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
      },
      {
        "title": "LCD for algebraic fractions",
        "hook": "Find the shared denominator in factors",
        "body": "Factor each denominator. Form the LCD with every distinct factor to its highest required exponent. Convert each fraction to that LCD, combine numerator terms, simplify, and keep all original excluded values. When denominators contain opposite binomials, normalize signs first. When subtracting a fraction, enclose its complete numerator in parentheses. A shared denominator does not need to be multiplied again.",
        "example": "1/x+1/(x+2)=(2x+2)/(x(x+2)), x≠0,−2.",
        "source": "Kaufmann–Schwitters §0.5; Kaufmann §1.5; Blitzer §P.6",
        "priority": "Core prerequisite"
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
      ],
      [
        "LCD for algebraic fractions",
        "Factor each denominator. Form the LCD with every distinct factor to its highest required exponent. Convert each fraction to that LCD, combine numerator terms, simplify, and keep all original excluded values. When denominators contain opposite binomials, normalize signs first. When subtracting a fraction, enclose its complete numerator in parentheses. A shared denominator does not need to be multiplied again."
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
    "minutes": 15,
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
      },
      {
        "title": "Products, quotients and complex fractions",
        "hook": "Fractions can contain fractions",
        "body": "For rational expressions, factor and multiply numerators and denominators; for division multiply by the reciprocal of the nonzero divisor. For a complex fraction, either simplify top/bottom separately then divide, or multiply the entire numerator and denominator by the LCD of all small denominators. Keep original exclusions including zeros of the divisor. For division A/B ÷ C/D, require B,D,C nonzero in the original expression. Factoring before multiplying reduces coefficient growth. The LCD method for complex fractions must multiply every term in both the top and bottom.",
        "example": "(1/x+1/2)/(1/x)=(x+2)/2, x≠0.",
        "source": "Kaufmann–Schwitters §0.5; Kaufmann §1.5; Blitzer §P.6",
        "priority": "Core prerequisite"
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
      ],
      [
        "Products, quotients and complex fractions",
        "For rational expressions, factor and multiply numerators and denominators; for division multiply by the reciprocal of the nonzero divisor. For a complex fraction, either simplify top/bottom separately then divide, or multiply the entire numerator and denominator by the LCD of all small denominators. Keep original exclusions including zeros of the divisor. For division A/B ÷ C/D, require B,D,C nonzero in the original expression. Factoring before multiplying reduces coefficient growth. The LCD method for complex fractions must multiply every term in both the top and bottom."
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
    "minutes": 24,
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
        "body": "Change%=(new−original)/original×100, for nonzero original. For a positive starting value and fractional rate r, increase multiplies by 1+r; decrease by 1−r. For a negative original, ordinary relative return can be misleading. Goldman §12.4 uses |original| as the denominator for signed change relative to magnitude; explicitly name that convention. At zero, percentage change is undefined. Percentage comparisons on Celsius temperatures are not physically meaningful ratios because the zero point is arbitrary.",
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
      },
      {
        "title": "Capture–recapture and model assumptions",
        "hook": "Estimate an unseen population",
        "body": "If M items are marked in a population of unknown size N, a well-mixed second sample of C contains R marked items, the simple proportion R/C≈M/N gives N≈MC/R for R>0. This is an approximate estimator, not an exact count. Assumes a closed population, retained marks, representative mixing and comparable capture probability. The distinct observed count is M+C−R. Estimated coverage is (M+C−R)/N̂ ×100%; neither is a substitute for validating the sampling design.",
        "example": "Mark 40 fish; later sample 50, with 10 marked ⇒ estimate 200 fish.",
        "source": "Goldman §1.2.",
        "priority": "Useful modelling enrichment"
      },
      {
        "title": "Rates, units and dimensional analysis",
        "hook": "Units behave like factors",
        "body": "A rate compares different units. Multiply by conversion factors equal to one so unwanted units cancel. Area scales by the square of a length conversion, volume by the cube. Speed d/t, distance=rate×time for constant rate; mass=density×volume. Weighted average rates require the appropriate base.",
        "example": "72 km/h × (1000 m/km) × (1 h/3600 s)=20 m/s. 1 m²=10,000 cm².",
        "source": "Goldman §§3.3, 8.9–8.10.",
        "priority": "Useful modelling enrichment"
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
        "Change%=(new−original)/original×100, for nonzero original. For a positive starting value and fractional rate r, increase multiplies by 1+r; decrease by 1−r. For a negative original, ordinary relative return can be misleading. Goldman §12.4 uses |original| as the denominator for signed change relative to magnitude; explicitly name that convention. At zero, percentage change is undefined. Percentage comparisons on Celsius temperatures are not physically meaningful ratios because the zero point is arbitrary."
      ],
      [
        "Successive changes",
        "With no external cash flows, multiply successive growth factors. Do not simply add percentage changes."
      ],
      [
        "Drawdown recovery",
        "For a fractional loss L with 0≤L<1, recovery rate=L/(1−L). A 100% loss cannot be recovered by a finite percentage gain on zero capital."
      ],
      [
        "Capture–recapture and model assumptions",
        "If M items are marked in a population of unknown size N, a well-mixed second sample of C contains R marked items, the simple proportion R/C≈M/N gives N≈MC/R for R>0. This is an approximate estimator, not an exact count. Assumes a closed population, retained marks, representative mixing and comparable capture probability. The distinct observed count is M+C−R. Estimated coverage is (M+C−R)/N̂ ×100%; neither is a substitute for validating the sampling design."
      ],
      [
        "Rates, units and dimensional analysis",
        "A rate compares different units. Multiply by conversion factors equal to one so unwanted units cancel. Area scales by the square of a length conversion, volume by the cube. Speed d/t, distance=rate×time for constant rate; mass=density×volume. Weighted average rates require the appropriate base."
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
    "minutes": 30,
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
      },
      {
        "title": "Absolute value with variables and distances",
        "hook": "Opposite is not always negative",
        "body": "For real x, |x|=x if x≥0 and −x if x<0. |a−b|=|b−a| is distance between two points; |ab|=|a||b|; |a/b|=|a|/|b| (b≠0); |a+b|≤|a|+|b| (triangle inequality). −x can be positive, zero or negative.",
        "example": "If x=−5, then −x=5; distance between −3 and 4 is |−3−4|=7.",
        "source": "Kaufmann–Schwitters 8e §0.1; Kaufmann 3e §1.1; Blitzer 2e §P.1; triangle inequality explicit in Blitzer P.1",
        "priority": "Core prerequisite"
      },
      {
        "title": "Principal roots and simplifying radicals",
        "hook": "Undo powers carefully",
        "body": "√a is the nonnegative square root of a≥0. For even n, the principal nth root of nonnegative a is nonnegative; negative a has no real even root. Odd roots admit negative radicands. √(x²)=|x|; for odd n, nth root of x^n is x. Simplify by extracting perfect powers; radical product/quotient rules require real expressions and nonzero denominators. A radical has an index and a radicand; an omitted index means 2. For an even index, extract even powers as absolute values where necessary; for an odd index no absolute value is needed. A radical is in simplest form when there is no extractable perfect power, no fractional radicand and no radical in the denominator under the textbook convention.",
        "example": "√72=√(36×2)=6√2; ∛(−27)=−3; √((-5)²)=5.",
        "source": "Kaufmann–Schwitters §§0.6–0.7; Kaufmann §§1.6–1.7; Blitzer §P.3; Goldman Ch. 10",
        "priority": "Core prerequisite"
      },
      {
        "title": "Radical operations and rationalizing",
        "hook": "Combine like radicals; remove root denominators",
        "body": "Simplify radicals first and combine only matching indices and radicands. For a,b≥0, √a√b=√(ab); division requires b>0. Rationalize a one-term denominator by multiplying by a matching radical; for a two-term square-root denominator use its conjugate (a+b)(a−b)=a²−b². The same conjugate idea can rationalize a numerator when useful. Keep original domain conditions. For a positive nth-root denominator, multiply by a root that completes a perfect nth power: 1/∛2 = ∛4/2. For even roots, verify all sign/domain assumptions. When root indices differ, use rational exponents or a common index for positive radicands. For binomial radical denominators, multiply by the conjugate of the full denominator; for higher-index monomial denominators complete the perfect power.",
        "example": "2√12+√27=7√3; 1/(3+√2)=(3−√2)/7.",
        "source": "Kaufmann–Schwitters §§0.6–0.7; Kaufmann §§1.6–1.7; Blitzer §P.3; Goldman Ch. 10",
        "priority": "Core prerequisite"
      },
      {
        "title": "Rational exponents",
        "hook": "Roots are fractional powers",
        "body": "For a>0, a^(m/n)=(nth root of a)^m=nth root of a^m for integers m and positive n. For negative bases, real roots with odd reduced denominator may exist; even denominators do not give real roots. Zero cannot have zero or negative powers under these rules. Apply exponent laws only when expressions are defined. Reduce m/n before interpreting a negative real base; even-denominator powers of negative bases are not real. For positive expressions the common lowest exponent can be extracted even if negative, and the remaining exponents are obtained by subtraction.",
        "example": "27^(2/3)=3²=9; 16^(−3/4)=1/8.",
        "source": "Kaufmann–Schwitters §§0.6–0.7; Kaufmann §§1.6–1.7; Blitzer §P.3; Goldman Ch. 10",
        "priority": "Core prerequisite"
      },
      {
        "title": "Complex numbers and conjugates",
        "hook": "Extend beyond real roots",
        "body": "Define i by i²=−1. Complex numbers are a+bi with real a,b; equality requires equal real and imaginary parts. Add/subtract componentwise; multiply using distributivity and i²=−1. For division by nonzero c+di, multiply by c−di to make denominator c²+d². Powers of i cycle i,−1,−i,1. For real t>0, principal √(−t)=i√t. All real numbers are complex numbers with imaginary coefficient zero; pure imaginary numbers have real part zero and nonzero imaginary coefficient. Rewrite negative real radicands using i before multiplication; √(−a)√(−b)=−√(ab) for a,b>0, not +√(ab).",
        "example": "(2+3i)(1−i)=5+i; (1+i)/(2−i)=(1+3i)/5.",
        "source": "Kaufmann–Schwitters §0.8; Kaufmann §1.8 (Blitzer §1.4)",
        "priority": "Core for Kaufmann review; before Blitzer §1.4"
      },
      {
        "title": "Estimating and extracting square roots",
        "hook": "Build digits by fitting the largest valid next square.",
        "body": "Bracket √n between consecutive integer squares. For digit-by-digit extraction, group decimal digits in pairs outward from the decimal point. Choose the first digit whose square fits. If p is the current root digits and R the remainder after bringing down the next pair, choose largest digit d with (20p+d)d≤R; subtract that product and append d. Repeat, placing the decimal after integer pairs. This follows (10p+d)²−(10p)²=(20p+d)d.",
        "example": "√1521: pairs 15|21; first digit 3, remainder 6; bring 21 →621; (60+9)9=621 ⇒ 39.",
        "source": "Goldman §§9.5–9.6 printed pp. 268–274",
        "priority": "Optional manual technique"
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
      ],
      [
        "Absolute value with variables and distances",
        "For real x, |x|=x if x≥0 and −x if x<0. |a−b|=|b−a| is distance between two points; |ab|=|a||b|; |a/b|=|a|/|b| (b≠0); |a+b|≤|a|+|b| (triangle inequality). −x can be positive, zero or negative."
      ],
      [
        "Principal roots and simplifying radicals",
        "√a is the nonnegative square root of a≥0. For even n, the principal nth root of nonnegative a is nonnegative; negative a has no real even root. Odd roots admit negative radicands. √(x²)=|x|; for odd n, nth root of x^n is x. Simplify by extracting perfect powers; radical product/quotient rules require real expressions and nonzero denominators. A radical has an index and a radicand; an omitted index means 2. For an even index, extract even powers as absolute values where necessary; for an odd index no absolute value is needed. A radical is in simplest form when there is no extractable perfect power, no fractional radicand and no radical in the denominator under the textbook convention."
      ],
      [
        "Radical operations and rationalizing",
        "Simplify radicals first and combine only matching indices and radicands. For a,b≥0, √a√b=√(ab); division requires b>0. Rationalize a one-term denominator by multiplying by a matching radical; for a two-term square-root denominator use its conjugate (a+b)(a−b)=a²−b². The same conjugate idea can rationalize a numerator when useful. Keep original domain conditions. For a positive nth-root denominator, multiply by a root that completes a perfect nth power: 1/∛2 = ∛4/2. For even roots, verify all sign/domain assumptions. When root indices differ, use rational exponents or a common index for positive radicands. For binomial radical denominators, multiply by the conjugate of the full denominator; for higher-index monomial denominators complete the perfect power."
      ],
      [
        "Rational exponents",
        "For a>0, a^(m/n)=(nth root of a)^m=nth root of a^m for integers m and positive n. For negative bases, real roots with odd reduced denominator may exist; even denominators do not give real roots. Zero cannot have zero or negative powers under these rules. Apply exponent laws only when expressions are defined. Reduce m/n before interpreting a negative real base; even-denominator powers of negative bases are not real. For positive expressions the common lowest exponent can be extracted even if negative, and the remaining exponents are obtained by subtraction."
      ],
      [
        "Complex numbers and conjugates",
        "Define i by i²=−1. Complex numbers are a+bi with real a,b; equality requires equal real and imaginary parts. Add/subtract componentwise; multiply using distributivity and i²=−1. For division by nonzero c+di, multiply by c−di to make denominator c²+d². Powers of i cycle i,−1,−i,1. For real t>0, principal √(−t)=i√t. All real numbers are complex numbers with imaginary coefficient zero; pure imaginary numbers have real part zero and nonzero imaginary coefficient. Rewrite negative real radicands using i before multiplication; √(−a)√(−b)=−√(ab) for a,b>0, not +√(ab)."
      ],
      [
        "Estimating and extracting square roots",
        "Bracket √n between consecutive integer squares. For digit-by-digit extraction, group decimal digits in pairs outward from the decimal point. Choose the first digit whose square fits. If p is the current root digits and R the remainder after bringing down the next pair, choose largest digit d with (20p+d)d≤R; subtract that product and append d. Repeat, placing the decimal after integer pairs. This follows (10p+d)²−(10p)²=(20p+d)d."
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
    "minutes": 33,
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
      },
      {
        "title": "Compound inequalities and interval notation",
        "hook": "Describe entire solution regions",
        "body": "Use (a,b) for a<x<b; [a,b] includes both ends; mixed brackets include only the closed endpoint. Infinity always uses parentheses. A compound AND means intersection; OR means union. For a>0, |x|<a means −a<x<a; |x|>a means x<−a or x>a. Handle ≤ and ≥ similarly. For |u|=k with k>0, solve u=k or u=−k; for k=0 solve u=0; for k<0 no solutions. For |u|≤0 only u=0 qualifies; |u|≥0 always holds on its domain. Keep domain restrictions for all inequalities.",
        "example": "x≥−1 and x<3 ⇒ [−1,3); |x−2|≤3 ⇒ [−1,5].",
        "source": "Kaufmann 3e interval reference and later §2.7; Blitzer P.1 sets and §1.7; Goldman §7.7.",
        "priority": "Essential bridge practice"
      },
      {
        "title": "Counting arrangements: permutations and combinations",
        "hook": "Order changes the count",
        "body": "n! = n(n−1)…1, with 0!=1. Ordered selections without replacement: P(n,r)=n!/(n−r)!; unordered selections: C(n,r)=n!/(r!(n−r)!) for 0≤r≤n. Ordered r choices with n options at each stage and repetition allowed: n^r. Use the relevant assumptions.",
        "example": "Choose 2 from 4: P(4,2)=12 ordered; C(4,2)=6 unordered.",
        "source": "Goldman §§12.1–12.2; later probability/counting in college algebra.",
        "priority": "Preview — probability foundation"
      },
      {
        "title": "Sampling, selection bias and misleading graphs",
        "hook": "Question what the data represents",
        "body": "A sample may fail to represent its target population through selection, nonresponse, survivorship or measurement bias. A probability sample requires a defined random selection process; convenience sampling is not automatically random. Correlation alone does not establish causation. Compare subgroup sizes, use appropriate weighted rates and examine graph scales. A confounder is a third variable associated with the variables under study that can distort a comparison. Rates must use comparable exposure denominators. A chart may be mathematically accurate but misleading through scale, missing categories, unequal time intervals or selection.",
        "example": "If 10 of 20 surviving systems win, 50% among survivors does not imply 50% across all originally tested systems.",
        "source": "Goldman §§12.5–12.7; general statistical cautions (original examples).",
        "priority": "Useful for quantitative finance"
      },
      {
        "title": "Independent and dependent events",
        "hook": "Follow the probability along each branch",
        "body": "For events A and B with P(A)>0, P(A∩B)=P(A)P(B|A). If independent, P(B|A)=P(B), so multiply marginal probabilities. Without replacement, update the remaining counts. P(A∪B)=P(A)+P(B)−P(A∩B). For n independent trials with constant event probability p, P(at least one)=1−(1−p)^n.",
        "example": "Two red draws from 3 red and 2 blue without replacement: 3/5×2/4=3/10. With replacement and independent draws: 9/25.",
        "source": "Goldman §12.3; conditional notation and general union formula are supplementary.",
        "priority": "Useful probability foundation"
      },
      {
        "title": "Graph types and reading visual data",
        "hook": "Read units and total before interpreting the picture.",
        "body": "Frequency tables count categories; bar graphs compare categories; line graphs show changes across ordered values, often time; circle graphs show mutually exclusive parts of a whole. Pie slice angle is 360°×fraction, and amounts require the total. Read title, axes, units, scale and source before interpreting.",
        "example": "A ₹20,000 budget with 25% for transport has ₹5,000 transport and a 90° pie slice.",
        "source": "Goldman §12.6 printed pp. 351–354",
        "priority": "Useful statistical foundation"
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
      ],
      [
        "Compound inequalities and interval notation",
        "Use (a,b) for a<x<b; [a,b] includes both ends; mixed brackets include only the closed endpoint. Infinity always uses parentheses. A compound AND means intersection; OR means union. For a>0, |x|<a means −a<x<a; |x|>a means x<−a or x>a. Handle ≤ and ≥ similarly. For |u|=k with k>0, solve u=k or u=−k; for k=0 solve u=0; for k<0 no solutions. For |u|≤0 only u=0 qualifies; |u|≥0 always holds on its domain. Keep domain restrictions for all inequalities."
      ],
      [
        "Counting arrangements: permutations and combinations",
        "n! = n(n−1)…1, with 0!=1. Ordered selections without replacement: P(n,r)=n!/(n−r)!; unordered selections: C(n,r)=n!/(r!(n−r)!) for 0≤r≤n. Ordered r choices with n options at each stage and repetition allowed: n^r. Use the relevant assumptions."
      ],
      [
        "Sampling, selection bias and misleading graphs",
        "A sample may fail to represent its target population through selection, nonresponse, survivorship or measurement bias. A probability sample requires a defined random selection process; convenience sampling is not automatically random. Correlation alone does not establish causation. Compare subgroup sizes, use appropriate weighted rates and examine graph scales. A confounder is a third variable associated with the variables under study that can distort a comparison. Rates must use comparable exposure denominators. A chart may be mathematically accurate but misleading through scale, missing categories, unequal time intervals or selection."
      ],
      [
        "Independent and dependent events",
        "For events A and B with P(A)>0, P(A∩B)=P(A)P(B|A). If independent, P(B|A)=P(B), so multiply marginal probabilities. Without replacement, update the remaining counts. P(A∪B)=P(A)+P(B)−P(A∩B). For n independent trials with constant event probability p, P(at least one)=1−(1−p)^n."
      ],
      [
        "Graph types and reading visual data",
        "Frequency tables count categories; bar graphs compare categories; line graphs show changes across ordered values, often time; circle graphs show mutually exclusive parts of a whole. Pie slice angle is 360°×fraction, and amounts require the total. Read title, axes, units, scale and source before interpreting."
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
    "minutes": 27,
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
      },
      {
        "title": "Similarity, Pythagoras and distance",
        "hook": "Connect geometry and algebra",
        "body": "Similar figures have matching angles and proportional corresponding lengths. In a right triangle a²+b²=c², where c is hypotenuse. Coordinate distance d=√((x₂−x₁)²+(y₂−y₁)²); midpoint=((x₁+x₂)/2,(y₁+y₂)/2).",
        "example": "Between (1,2) and (4,6), d=5 and midpoint=(2.5,4).",
        "source": "Goldman §§9.1–9.2, 9.7–9.8; Blitzer §2.8 (midpoint is later).",
        "priority": "Useful geometry foundation"
      },
      {
        "title": "Right-triangle trigonometry and transformations",
        "hook": "Preview geometry for later functions",
        "body": "For an acute angle θ of a right triangle: sin θ=opposite/hypotenuse, cos θ=adjacent/hypotenuse, tan θ=opposite/adjacent. A translation moves (x,y) to (x+a,y+b); reflection in x-axis gives (x,−y), y-axis (−x,y); 90° counterclockwise rotation about origin gives (−y,x). These rigid transformations preserve distances.",
        "example": "For a 3-4-5 triangle with opposite side 3, sin θ=3/5, cos θ=4/5, tan θ=3/4.",
        "source": "Goldman §§9.1–9.4, 9.9–9.10.",
        "priority": "Preview — study fully with trigonometry"
      },
      {
        "title": "Systems of two linear equations",
        "hook": "Find where constraints meet",
        "body": "A solution satisfies both equations. Graphing finds line intersections; substitution replaces one variable with an equivalent expression; elimination adds scaled equations to cancel a variable. Parallel distinct lines have no solution; coincident lines have infinitely many. For two equations ax+by=e, cx+dy=f with ad−bc≠0, Cramer's rule gives x=(ed−bf)/(ad−bc), y=(af−ec)/(ad−bc) (optional preview). For elimination, choose multipliers that make one variable's coefficients opposites, then add. For substitution, solve one equation for a variable and substitute into the other. Cramer's rule uses a nonzero determinant; when D=0 classify consistency using elimination rather than dividing.",
        "example": "x+y=10, x−y=4 ⇒ 2x=14 ⇒ x=7,y=3.",
        "source": "Goldman §§7.3, 7.5–7.6, 7.8 optional; college algebra systems chapters.",
        "priority": "Preview — full study in College Algebra"
      },
      {
        "title": "Quadratic graphs and the vertex",
        "hook": "The vertex is the turning point; the roots are zero crossings.",
        "body": "For y=ax²+bx+c, a≠0, the parabola opens upward if a>0 and downward if a<0. Axis of symmetry x=−b/(2a); vertex (h,f(h)), h=−b/(2a). The y-intercept is (0,c), and real x-intercepts solve ax²+bx+c=0. In vertex form a(x−h)²+k the vertex is (h,k).",
        "example": "y=x²−4x+3=(x−2)²−1 has vertex (2,−1), roots 1 and 3.",
        "source": "Goldman §11.5 printed pp. 324–328",
        "priority": "Preview — college algebra"
      },
      {
        "title": "Linear equation forms and intercepts",
        "hook": "Choose the form that reveals what you need.",
        "body": "Slope-intercept form y=mx+b; standard form Ax+By=C, with A,B not both zero; for B≠0 slope=−A/B. The x-intercept is found by setting y=0 and the y-intercept by setting x=0, if they exist. Point-slope form y−y₁=m(x−x₁) follows the slope definition. Vertical x=c has undefined slope; horizontal y=c has zero slope.",
        "example": "3x+2y=12 ⇒ y=−3x/2+6; intercepts (4,0),(0,6).",
        "source": "Goldman §§7.2–7.4; supplementary point-slope notation",
        "priority": "Bridge practice"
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
      ],
      [
        "Similarity, Pythagoras and distance",
        "Similar figures have matching angles and proportional corresponding lengths. In a right triangle a²+b²=c², where c is hypotenuse. Coordinate distance d=√((x₂−x₁)²+(y₂−y₁)²); midpoint=((x₁+x₂)/2,(y₁+y₂)/2)."
      ],
      [
        "Right-triangle trigonometry and transformations",
        "For an acute angle θ of a right triangle: sin θ=opposite/hypotenuse, cos θ=adjacent/hypotenuse, tan θ=opposite/adjacent. A translation moves (x,y) to (x+a,y+b); reflection in x-axis gives (x,−y), y-axis (−x,y); 90° counterclockwise rotation about origin gives (−y,x). These rigid transformations preserve distances."
      ],
      [
        "Systems of two linear equations",
        "A solution satisfies both equations. Graphing finds line intersections; substitution replaces one variable with an equivalent expression; elimination adds scaled equations to cancel a variable. Parallel distinct lines have no solution; coincident lines have infinitely many. For two equations ax+by=e, cx+dy=f with ad−bc≠0, Cramer's rule gives x=(ed−bf)/(ad−bc), y=(af−ec)/(ad−bc) (optional preview). For elimination, choose multipliers that make one variable's coefficients opposites, then add. For substitution, solve one equation for a variable and substitute into the other. Cramer's rule uses a nonzero determinant; when D=0 classify consistency using elimination rather than dividing."
      ],
      [
        "Quadratic graphs and the vertex",
        "For y=ax²+bx+c, a≠0, the parabola opens upward if a>0 and downward if a<0. Axis of symmetry x=−b/(2a); vertex (h,f(h)), h=−b/(2a). The y-intercept is (0,c), and real x-intercepts solve ax²+bx+c=0. In vertex form a(x−h)²+k the vertex is (h,k)."
      ],
      [
        "Linear equation forms and intercepts",
        "Slope-intercept form y=mx+b; standard form Ax+By=C, with A,B not both zero; for B≠0 slope=−A/B. The x-intercept is found by setting y=0 and the y-intercept by setting x=0, if they exist. Point-slope form y−y₁=m(x−x₁) follows the slope definition. Vertical x=c has undefined slope; horizontal y=c has zero slope."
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
