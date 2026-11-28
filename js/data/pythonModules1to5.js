export const PYTHON_MODULES_1_TO_5 = [
  {
    id: 'py-m1',
    number: 1,
    track: 'python',
    title: 'Module 1: Python Fundamentals',
    subtitle: 'Variables, Data Types, Input/Output, Type Conversion, Operators & Precedence',
    topics: [
      'Variables', 'Data types (int, float, str, bool)', 'Input and output',
      'Type conversion', 'Arithmetic operators', 'Comparison operators',
      'Logical operators', 'Operator precedence', 'Comments'
    ],
    explanation: [
      {
        heading: '1. What is a Variable and a Data Type?',
        body: 'Think of a variable as a labelled box in memory that holds a value. In Python, you do not have to declare the type beforehand—Python figures it out from the value you assign using `=`. The four core beginner data types are `int` (whole numbers like `10`, `-5`), `float` (decimal numbers like `3.14`), `str` (text inside quotes like `"BCA"`), and `bool` (`True` or `False`).',
        code: `name = "Aarav"      # str (text)
semester = 4        # int (whole number)
cgpa = 8.45         # float (decimal)
is_ready = True     # bool (True or False)
print(type(cgpa))   # <class 'float'>`
      },
      {
        heading: '2. Input, Output, and Type Conversion',
        body: '`print()` displays values on screen. `input()` pauses to read a line of text from the user. Important rule: `input()` ALWAYS returns a `str` (string), even if the user types `25`. To do math with it, wrap it in `int()` or `float()`. This is called type conversion (or type casting).',
        code: `age_text = input("Enter age: ")  # e.g., "20" (str)
age = int(age_text)              # converted to 20 (int)
print("Next year:", age + 1)`
      },
      {
        heading: '3. Operators & Operator Precedence (PEMDAS)',
        body: 'Python has Arithmetic (`+`, `-`, `*`, `/` always gives float, `//` floor division, `%` remainder, `**` power), Comparison (`==`, `!=`, `>`, `<`, `>=`, `<=` — always return `bool`), and Logical (`and`, `or`, `not`). Precedence order: `()` parentheses → `**` → `* / // %` → `+ -` → comparisons → `not` → `and` → `or`. Use `#` for single-line comments to explain why your code does something.',
        code: `# Precedence example: * runs before +
result = 2 + 3 * 4      # 14 (not 20)
grouped = (2 + 3) * 4   # 20
print(17 // 5, 17 % 5)  # 3 (quotient) and 2 (remainder)`
      }
    ],
    syntaxExamples: [
      { title: 'Type Conversion', code: `x = int("42")\ny = float("3.5")\ns = str(100)\nflag = bool(1)  # True (0 and "" are False)`, note: 'int("3.5") raises ValueError; convert float strings with int(float("3.5")).' },
      { title: 'Arithmetic & Modulo', code: `total_mins = 135\nhours = total_mins // 60   # 2\nmins = total_mins % 60     # 15`, note: '// gives integer quotient; % gives remainder.' },
      { title: 'Comparison & Logical', code: `marks = 78\npassed = marks >= 40 and marks <= 100  # True`, note: 'Comparison operators return True or False.' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Swapping Two Variables',
        problem: 'Given two numbers a = 5 and b = 12, swap their values.',
        code: `a = 5\nb = 12\na, b = b, a\nprint(a, b)`,
        trace: 'Python evaluates the right side (12, 5) as a tuple first, then unpacks 12 into `a` and 5 into `b`.',
        output: '12 5'
      },
      {
        title: 'Worked Example 2: Simple Interest Calculator',
        problem: 'Compute simple interest (P * R * T) / 100 and total amount.',
        code: `p = 10000\nr = 7.5\nt = 2\nsi = (p * r * t) / 100\nprint("SI:", si, "Total:", p + si)`,
        trace: 'Parentheses force multiplication before dividing by 100. Since `r` is a float, `si` is a float (1500.0).',
        output: 'SI: 1500.0 Total: 11500.0'
      },
      {
        title: 'Worked Example 3: Eligibility Check with Precedence',
        problem: 'A student passes if attendance >= 75 and (internal >= 20 or bonus == True).',
        code: `attendance = 80\ninternal = 18\nbonus = True\neligible = attendance >= 75 and (internal >= 20 or bonus)\nprint(eligible)`,
        trace: 'Inside parentheses: `18 >= 20` is False, `False or True` is True. Then `80 >= 75` (True) `and` True → True.',
        output: 'True'
      }
    ],
    exercises: [
      {
        id: 'py-m1-ex1',
        moduleId: 'py-m1',
        track: 'python',
        language: 'python',
        title: 'Convert Minutes to Hours & Minutes',
        difficulty: 'Beginner',
        fnName: 'format_duration',
        problemStatement: 'Write a function `format_duration(total_minutes)` that converts a non-negative integer of minutes into the string `"X hours Y minutes"`.',
        inputRequirements: 'One integer `total_minutes` (>= 0).',
        expectedOutput: 'A formatted string `"<hours> hours <minutes> minutes"`.',
        example: {
          input: 'total_minutes = 135',
          output: '"2 hours 15 minutes"',
          explanation: '135 // 60 = 2 hours, and 135 % 60 = 15 remaining minutes.'
        },
        constraints: ['0 <= total_minutes <= 100000', 'Return a string, do not use print() as the return value.'],
        hints: [
          'Use floor division `// 60` to find full hours.',
          'Use the modulo operator `% 60` to find leftover minutes.',
          'Return an f-string: `f"{hours} hours {mins} minutes"`.'
        ],
        testCases: [
          { label: 'Normal input (135)', mode: 'function', args: [135], inputDisplay: '135', expected: '2 hours 15 minutes' },
          { label: 'Exact hour (120)', mode: 'function', args: [120], inputDisplay: '120', expected: '2 hours 0 minutes' },
          { label: 'Zero boundary (0)', mode: 'function', args: [0], inputDisplay: '0', expected: '0 hours 0 minutes' },
          { label: 'Under an hour (45)', mode: 'function', args: [45], inputDisplay: '45', expected: '0 hours 45 minutes', hidden: true }
        ],
        starterCode: `def format_duration(total_minutes):\n    # Calculate hours and remaining minutes\n    pass\n`,
        solutionCode: `def format_duration(total_minutes):\n    hours = total_minutes // 60\n    minutes = total_minutes % 60\n    return f"{hours} hours {minutes} minutes"\n`,
        solutionExplanation: 'Floor division `//` discards the fractional part so `135 // 60` gives `2`. Modulo `%` returns the remainder `15`.',
        relatedConcepts: ['Arithmetic operators', 'Floor division //', 'Modulo %', 'f-strings']
      },
      {
        id: 'py-m1-ex2',
        moduleId: 'py-m1',
        track: 'python',
        language: 'python',
        title: 'Celsius to Fahrenheit Converter (Input/Output)',
        difficulty: 'Intermediate',
        fnName: null,
        problemStatement: 'Read a temperature in Celsius using `input()`, convert it to float, calculate Fahrenheit using `F = (C * 9 / 5) + 32`, and print the result rounded to 1 decimal place.',
        inputRequirements: 'One numeric string from `input()` (can be integer, float, zero, or negative).',
        expectedOutput: 'Single line printed number rounded to 1 decimal place (e.g., `98.6` or `-40.0`).',
        example: {
          input: '37',
          output: '98.6',
          explanation: '(37 * 9 / 5) + 32 = 66.6 + 32 = 98.6'
        },
        constraints: ['Must read using input() and convert via float().'],
        hints: [
          'Remember `input()` returns text, so convert it with `c = float(input())`.',
          'Apply `(c * 9 / 5) + 32` respecting operator precedence.',
          'Use `print(round(f, 1))` so results like `98.60000000000001` display cleanly.'
        ],
        testCases: [
          { label: 'Body temp (37)', mode: 'stdio', stdin: ['37'], inputDisplay: '37', expected: '98.6' },
          { label: 'Freezing point (0)', mode: 'stdio', stdin: ['0'], inputDisplay: '0', expected: '32.0' },
          { label: 'Negative parity (-40)', mode: 'stdio', stdin: ['-40'], inputDisplay: '-40', expected: '-40.0' },
          { label: 'Boiling point (100)', mode: 'stdio', stdin: ['100'], inputDisplay: '100', expected: '212.0', hidden: true }
        ],
        starterCode: `# Read Celsius from input(), convert to float, and print Fahrenheit\nc = float(input())\n`,
        solutionCode: `c = float(input())\nf = (c * 9 / 5) + 32\nprint(round(f, 1))\n`,
        solutionExplanation: 'Converting `input()` with `float()` handles both whole numbers and decimals. `round(f, 1)` avoids floating-point noise.',
        relatedConcepts: ['input()', 'float() conversion', 'Operator precedence']
      },
      {
        id: 'py-m1-ex3',
        moduleId: 'py-m1',
        track: 'python',
        language: 'python',
        title: 'Loan Pre-Screening Expression',
        difficulty: 'Advanced',
        fnName: 'is_eligible',
        problemStatement: 'Write `is_eligible(age, salary, has_default)` returning `True` if `age` is between `21` and `60` (inclusive), `salary >= 25000`, AND the applicant does NOT have a loan default (`has_default` is `False`). Otherwise return `False`.',
        inputRequirements: 'Three arguments: `age` (int), `salary` (int/float), `has_default` (bool).',
        expectedOutput: 'Boolean `True` or `False`.',
        example: {
          input: 'age=25, salary=30000, has_default=False',
          output: 'True',
          explanation: 'All three conditions hold.'
        },
        constraints: ['Check boundary ages 21 and 60 carefully.'],
        hints: [
          'Combine range check: `21 <= age <= 60` (or `age >= 21 and age <= 60`).',
          'Negate `has_default` using `not has_default`.',
          'Join all conditions with `and`.'
        ],
        testCases: [
          { label: 'Eligible applicant', mode: 'function', args: [25, 30000, false], inputDisplay: '25, 30000, False', expected: true },
          { label: 'Exact boundary age 21 & salary 25000', mode: 'function', args: [21, 25000, false], inputDisplay: '21, 25000, False', expected: true },
          { label: 'Boundary age 60', mode: 'function', args: [60, 40000, false], inputDisplay: '60, 40000, False', expected: true },
          { label: 'Has default', mode: 'function', args: [30, 50000, true], inputDisplay: '30, 50000, True', expected: false },
          { label: 'Zero salary / under age', mode: 'function', args: [20, 0, false], inputDisplay: '20, 0, False', expected: false, hidden: true }
        ],
        starterCode: `def is_eligible(age, salary, has_default):\n    pass\n`,
        solutionCode: `def is_eligible(age, salary, has_default):\n    return (21 <= age <= 60) and (salary >= 25000) and (not has_default)\n`,
        solutionExplanation: 'Python supports chained comparisons like `21 <= age <= 60`, and `not has_default` ensures applicants with defaults are rejected.',
        relatedConcepts: ['Comparison operators', 'Logical operators (and, not)', 'Boolean return']
      }
    ],
    mcqs: [
      {
        id: 'py-m1-q1',
        question: 'What is the output of `print(type(10 / 2))` in Python 3?',
        options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", 'Error'],
        correctIndex: 1,
        explanation: 'In Python 3, single slash `/` ALWAYS performs true division and returns a `float` (`5.0`), even when `10` divides evenly by `2`. Use `//` for integer division.'
      },
      {
        id: 'py-m1-q2',
        question: 'What happens if a user types `10` for `x = input("Num: ")` and you run `print(x + 5)`?',
        options: ['Prints 15', 'Prints 105', 'Raises TypeError', 'Raises ValueError'],
        correctIndex: 2,
        explanation: '`input()` returns a string `"10"`. Adding a string and an integer (`"10" + 5`) raises `TypeError: can only concatenate str (not "int") to str`.'
      },
      {
        id: 'py-m1-q3',
        question: 'What does `2 + 3 * 2 ** 2` evaluate to in Python?',
        options: ['20', '14', '38', '100'],
        correctIndex: 1,
        explanation: 'Precedence: exponent `2 ** 2` runs first (`4`), then multiplication `3 * 4` (`12`), then addition `2 + 12` (`14`).'
      },
      {
        id: 'py-m1-q4',
        question: 'Which expression checks whether `x` is NOT equal to 0?',
        options: ['x <> 0', 'x != 0', 'x =! 0', 'not x = 0'],
        correctIndex: 1,
        explanation: '`!=` is Python’s "not equal to" comparison operator.'
      }
    ],
    assessment: {
      title: 'Module 1 Assessment: Python Fundamentals',
      passingPct: 70,
      codingExerciseId: 'py-m1-ex3'
    }
  },

  {
    id: 'py-m2',
    number: 2,
    track: 'python',
    title: 'Module 2: Conditional Statements',
    subtitle: 'if, elif, else, Nested Conditions, Logical Combinations & Real-World Decisions',
    topics: ['if', 'elif', 'else', 'Nested conditions', 'and, or, not', 'Real-world conditional problems'],
    explanation: [
      {
        heading: '1. Making Decisions with if / elif / else',
        body: 'Programs make decisions by testing conditions that evaluate to `True` or `False`. Python checks conditions from top to bottom and runs ONLY the first block whose condition is `True`. `elif` stands for "else if", and `else` is the final fallback when none of the above conditions matched.',
        code: `marks = 76
if marks >= 90:
    grade = "A+"
elif marks >= 75:
    grade = "A"
elif marks >= 50:
    grade = "B"
else:
    grade = "Needs Improvement"`
      },
      {
        heading: '2. Combining Conditions & Nested if',
        body: 'Sometimes one condition is not enough. You can combine checks using `and` (both must be True), `or` (at least one True), and `not` (flips True/False). A nested `if` means an `if` inside another `if`—useful when the second check only makes sense if the first check passed.',
        code: `has_id = True
age = 19
if has_id:
    if age >= 18:
        print("Entry allowed")
    else:
        print("Underage")
else:
    print("ID required")`
      },
      {
        heading: '3. Common Beginner Pitfall: Order of elif Branches',
        body: 'Always order range checks from most restrictive (highest) to least restrictive (lowest), or use explicit upper/lower bounds. If you write `if marks >= 50:` before `if marks >= 90:`, a score of `95` will match `>= 50` first and never reach `>= 90`!'
      }
    ],
    syntaxExamples: [
      { title: 'Ternary (Inline if/else)', code: `status = "Pass" if score >= 40 else "Fail"`, note: 'Handy for simple two-way assignments.' },
      { title: 'Range Check', code: `if 1 <= month <= 12:\n    print("Valid month")`, note: 'Chained comparisons work naturally in Python.' },
      { title: 'Guard Clause', code: `if amount <= 0:\n    return "Invalid amount"`, note: 'Handle invalid/edge cases first to keep nesting shallow.' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Largest of Three Numbers',
        problem: 'Return the largest among three numbers a, b, c without using max().',
        code: `def largest_of_three(a, b, c):\n    if a >= b and a >= c:\n        return a\n    elif b >= a and b >= c:\n        return b\n    else:\n        return c`,
        trace: 'Using `>=` instead of `>` ensures ties (e.g., 10, 10, 5) still return the correct largest value `10`.',
        output: 'largest_of_three(10, 10, 5) -> 10'
      },
      {
        title: 'Worked Example 2: Leap Year Checker',
        problem: 'A year is leap if divisible by 400, OR (divisible by 4 AND not divisible by 100).',
        code: `def is_leap(year):\n    if year % 400 == 0:\n        return True\n    elif year % 100 == 0:\n        return False\n    elif year % 4 == 0:\n        return True\n    else:\n        return False`,
        trace: '1900 hits `year % 100 == 0` -> False. 2000 hits `year % 400 == 0` -> True. 2024 hits `year % 4 == 0` -> True.',
        output: 'is_leap(1900) -> False, is_leap(2024) -> True'
      },
      {
        title: 'Worked Example 3: Electricity Bill Slab',
        problem: 'First 100 units free, next 100 units ₹5/unit, above 200 units ₹10/unit.',
        code: `units = 250\nif units <= 100:\n    bill = 0\nelif units <= 200:\n    bill = (units - 100) * 5\nelse:\n    bill = (100 * 5) + (units - 200) * 10\nprint(bill)`,
        trace: 'For 250 units: 100 free + 100*5 (500) + 50*10 (500) = 1000.',
        output: '1000'
      }
    ],
    exercises: [
      {
        id: 'py-m2-ex1',
        moduleId: 'py-m2',
        track: 'python',
        language: 'python',
        title: 'Grading System with Validation',
        difficulty: 'Beginner',
        fnName: 'get_grade',
        problemStatement: 'Write `get_grade(marks)` that returns `"Invalid"` if marks < 0 or marks > 100; otherwise returns `"A"` (90–100), `"B"` (75–89), `"C"` (60–74), `"D"` (40–59), or `"F"` (0–39).',
        inputRequirements: 'Integer `marks`.',
        expectedOutput: 'Grade string `"A"`, `"B"`, `"C"`, `"D"`, `"F"`, or `"Invalid"`.',
        example: { input: 'marks = 75', output: '"B"', explanation: '75 falls in 75–89.' },
        constraints: ['Check invalid range (< 0 or > 100) first.', 'Boundary values 0, 40, 60, 75, 90, 100 must map accurately.'],
        hints: [
          'Start with `if marks < 0 or marks > 100: return "Invalid"`.',
          'Check from highest threshold down: `>= 90`, `>= 75`, `>= 60`, `>= 40`.',
          'Use `else: return "F"` at the end.'
        ],
        testCases: [
          { label: 'Grade A (90)', mode: 'function', args: [90], inputDisplay: '90', expected: 'A' },
          { label: 'Grade B (75)', mode: 'function', args: [75], inputDisplay: '75', expected: 'B' },
          { label: 'Passing boundary (40)', mode: 'function', args: [40], inputDisplay: '40', expected: 'D' },
          { label: 'Zero marks (0)', mode: 'function', args: [0], inputDisplay: '0', expected: 'F' },
          { label: 'Negative invalid (-5)', mode: 'function', args: [-5], inputDisplay: '-5', expected: 'Invalid' },
          { label: 'Above 100 invalid (105)', mode: 'function', args: [105], inputDisplay: '105', expected: 'Invalid', hidden: true }
        ],
        starterCode: `def get_grade(marks):\n    pass\n`,
        solutionCode: `def get_grade(marks):\n    if marks < 0 or marks > 100:\n        return "Invalid"\n    elif marks >= 90:\n        return "A"\n    elif marks >= 75:\n        return "B"\n    elif marks >= 60:\n        return "C"\n    elif marks >= 40:\n        return "D"\n    else:\n        return "F"\n`,
        solutionExplanation: 'Checking out-of-bounds values first prevents negative numbers from hitting `else` and getting `"F"`, or `105` from getting `"A"`.',
        relatedConcepts: ['if / elif / else', 'Boundary testing', 'Input validation']
      },
      {
        id: 'py-m2-ex2',
        moduleId: 'py-m2',
        track: 'python',
        language: 'python',
        title: 'Largest of Three Numbers (Tie-Safe)',
        difficulty: 'Intermediate',
        fnName: 'max_of_three',
        problemStatement: 'Write `max_of_three(a, b, c)` that returns the largest of the three numbers using conditional statements (do not call Python’s built-in `max()`). Handle negative numbers and equal values.',
        inputRequirements: 'Three integers or floats `a, b, c`.',
        expectedOutput: 'The maximum number.',
        example: { input: '-5, -2, -10', output: '-2', explanation: '-2 is greater than -5 and -10.' },
        constraints: ['Must work for negative numbers, zeros, and ties.'],
        hints: [
          'Use `>=` when comparing so equal largest numbers work.',
          'Check `if a >= b and a >= c: return a`.',
          'Then `elif b >= a and b >= c: return b`, else `return c`.'
        ],
        testCases: [
          { label: 'Distinct positives', mode: 'function', args: [3, 9, 5], inputDisplay: '3, 9, 5', expected: 9 },
          { label: 'All negative', mode: 'function', args: [-5, -2, -10], inputDisplay: '-5, -2, -10', expected: -2 },
          { label: 'Tied maximum', mode: 'function', args: [7, 7, 2], inputDisplay: '7, 7, 2', expected: 7 },
          { label: 'All zeros', mode: 'function', args: [0, 0, 0], inputDisplay: '0, 0, 0', expected: 0, hidden: true }
        ],
        starterCode: `def max_of_three(a, b, c):\n    pass\n`,
        solutionCode: `def max_of_three(a, b, c):\n    if a >= b and a >= c:\n        return a\n    elif b >= a and b >= c:\n        return b\n    else:\n        return c\n`,
        solutionExplanation: 'Logical `and` verifies that the candidate beats or ties both other numbers.',
        relatedConcepts: ['and operator', 'Edge cases with ties and negatives']
      },
      {
        id: 'py-m2-ex3',
        moduleId: 'py-m2',
        track: 'python',
        language: 'python',
        title: 'Triangle Type Classifier',
        difficulty: 'Advanced',
        fnName: 'classify_triangle',
        problemStatement: 'Given three side lengths `a, b, c`, return `"Not a triangle"` if any side is <= 0 OR the sum of any two sides is <= the third side. Otherwise return `"Equilateral"`, `"Isosceles"`, or `"Scalene"`.',
        inputRequirements: 'Three numbers `a, b, c`.',
        expectedOutput: 'One of `"Not a triangle"`, `"Equilateral"`, `"Isosceles"`, `"Scalene"`.',
        example: { input: '3, 4, 5', output: '"Scalene"', explanation: 'All sides valid and all different.' },
        constraints: ['Triangle inequality: a + b > c and a + c > b and b + c > a.'],
        hints: [
          'First validate: `if a <= 0 or b <= 0 or c <= 0:` return `"Not a triangle"`.',
          'Next check triangle inequality: `if a + b <= c or a + c <= b or b + c <= a:` return `"Not a triangle"`.',
          'Finally: `a == b == c` is Equilateral, `a == b or b == c or a == c` is Isosceles, else Scalene.'
        ],
        testCases: [
          { label: 'Equilateral', mode: 'function', args: [5, 5, 5], inputDisplay: '5, 5, 5', expected: 'Equilateral' },
          { label: 'Isosceles', mode: 'function', args: [5, 5, 8], inputDisplay: '5, 5, 8', expected: 'Isosceles' },
          { label: 'Scalene', mode: 'function', args: [3, 4, 5], inputDisplay: '3, 4, 5', expected: 'Scalene' },
          { label: 'Degenerate / invalid (1, 2, 3)', mode: 'function', args: [1, 2, 3], inputDisplay: '1, 2, 3', expected: 'Not a triangle' },
          { label: 'Zero or negative side', mode: 'function', args: [0, 4, 5], inputDisplay: '0, 4, 5', expected: 'Not a triangle', hidden: true }
        ],
        starterCode: `def classify_triangle(a, b, c):\n    pass\n`,
        solutionCode: `def classify_triangle(a, b, c):\n    if a <= 0 or b <= 0 or c <= 0:\n        return "Not a triangle"\n    if a + b <= c or a + c <= b or b + c <= a:\n        return "Not a triangle"\n    if a == b == c:\n        return "Equilateral"\n    elif a == b or b == c or a == c:\n        return "Isosceles"\n    else:\n        return "Scalene"\n`,
        solutionExplanation: 'Checking validity before classification ensures invalid inputs like `(5, 5, 12)` are not mislabelled as Isosceles.',
        relatedConcepts: ['Guard clauses', 'Nested & chained logic']
      }
    ],
    mcqs: [
      {
        id: 'py-m2-q1',
        question: 'In an `if-elif-else` chain, how many branches can execute during a single run?',
        options: ['All branches whose condition is True', 'At most one branch', 'Always at least two', 'Only the else branch'],
        correctIndex: 1,
        explanation: 'Python executes ONLY the first branch whose condition is `True` and skips all remaining `elif` and `else` blocks.'
      },
      {
        id: 'py-m2-q2',
        question: 'What is printed when `x = 15`?\n`if x > 10: print("A")`\n`if x > 5: print("B")`',
        options: ['Only A', 'Only B', 'Both A and B', 'Nothing'],
        correctIndex: 2,
        explanation: 'These are two separate `if` statements (not `if / elif`). Both conditions are True, so both `"A"` and `"B"` print.'
      },
      {
        id: 'py-m2-q3',
        question: 'Which condition checks if `n` is OUTSIDE the range 10 to 20 (inclusive)?',
        options: ['n < 10 and n > 20', 'n < 10 or n > 20', '10 <= n <= 20', 'not n == 10'],
        correctIndex: 1,
        explanation: 'A number cannot be both `< 10` and `> 20` at the same time! Use `or` for outside-a-range checks.'
      }
    ],
    assessment: {
      title: 'Module 2 Assessment: Conditional Logic',
      passingPct: 70,
      codingExerciseId: 'py-m2-ex3'
    }
  },

  {
    id: 'py-m3',
    number: 3,
    track: 'python',
    title: 'Module 3: Loops (Start Here)',
    subtitle: 'for loops, range(), while loops, break, continue, Nested Loops, Patterns & Factorials',
    topics: [
      'for loops', 'while loops', 'range()', 'break', 'continue',
      'Nested loops', 'Counting problems', 'Multiplication tables',
      'Number patterns', 'Sum of numbers', 'Factorials'
    ],
    explanation: [
      {
        heading: '1. Python for Loops and range()',
        body: 'A `for` loop repeats a block of code a known number of times or once for every item in a sequence. The built-in `range()` function generates a sequence of integers cleanly without creating a huge list in memory:\n• `range(5)` → `0, 1, 2, 3, 4` (starts at 0, stops BEFORE 5)\n• `range(1, 6)` → `1, 2, 3, 4, 5` (start inclusive, stop exclusive)\n• `range(2, 11, 2)` → `2, 4, 6, 8, 10` (step of 2)\n• `range(5, 0, -1)` → `5, 4, 3, 2, 1` (counting backwards)',
        code: `# Print numbers 1 to 5
for i in range(1, 6):
    print(i)`
      },
      {
        heading: '2. while Loops, break, and continue',
        body: 'Use a `while` loop when you do NOT know ahead of time how many repetitions are needed—it keeps running as long as its condition is `True`. Always update the loop variable inside `while`, otherwise it becomes an infinite loop! Use `break` to exit a loop immediately, and `continue` to skip the rest of the current iteration and jump to the next step.',
        code: `n = 1
while n <= 6:
    if n == 4:
        n += 1
        continue   # skip 4
    if n == 6:
        break      # stop at 6
    print(n)
    n += 1         # prints 1, 2, 3, 5`
      },
      {
        heading: '3. Accumulators, Counting & Nested Loops',
        body: 'Many interview problems follow the **Accumulator Pattern**: start with `total = 0` (for sums), `count = 0` (for counting), or `fact = 1` (for products/factorials), then update inside the loop. A **nested loop** puts one loop inside another—for every 1 step of the outer loop, the inner loop finishes all its steps (great for multiplication tables and patterns).',
        code: `# Sum of 1 to 5
total = 0
for i in range(1, 6):
    total += i   # 0 -> 1 -> 3 -> 6 -> 10 -> 15`
      }
    ],
    syntaxExamples: [
      { title: 'Multiplication Table', code: `n = 5\nfor i in range(1, 11):\n    print(f"{n} x {i} = {n * i}")`, note: 'range(1, 11) produces 1 through 10.' },
      { title: 'Countdown with Step -1', code: `for i in range(5, 0, -1):\n    print(i)`, note: 'Stop value 0 is excluded, so it prints 5, 4, 3, 2, 1.' },
      { title: 'Nested Pattern Loop', code: `for row in range(1, 4):\n    for col in range(1, row + 1):\n        print(col, end=" ")\n    print()`, note: 'Inner print() moves to a new line after each row.' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Sum of Even Numbers from 1 to N',
        problem: 'Find the sum of all even numbers between 1 and n (inclusive).',
        code: `def sum_evens(n):\n    total = 0\n    for i in range(2, n + 1, 2):\n        total += i\n    return total\nprint(sum_evens(10))`,
        trace: 'range(2, 11, 2) yields 2, 4, 6, 8, 10. Total becomes 2+4+6+8+10 = 30.',
        output: '30'
      },
      {
        title: 'Worked Example 2: Factorial Using a Loop',
        problem: 'Compute n! = 1 * 2 * ... * n (with 0! = 1).',
        code: `def factorial(n):\n    ans = 1\n    for i in range(1, n + 1):\n        ans *= i\n    return ans\nprint(factorial(5))`,
        trace: 'Start ans=1 (important: never 0 for multiplication!). Loop multiplies 1*1*2*3*4*5 = 120. If n=0, range(1,1) is empty and ans stays 1.',
        output: '120'
      },
      {
        title: 'Worked Example 3: Counting Digits with while',
        problem: 'Count how many digits are in a positive integer like 4096.',
        code: `n = 4096\ncount = 0\nwhile n > 0:\n    n //= 10\n    count += 1\nprint(count)`,
        trace: '4096 -> 409 (1) -> 40 (2) -> 4 (3) -> 0 (4). Loop stops when n == 0.',
        output: '4'
      }
    ],
    exercises: [
      {
        id: 'py-m3-ex1',
        moduleId: 'py-m3',
        track: 'python',
        language: 'python',
        title: 'Sum of Multiples Using for & range()',
        difficulty: 'Beginner',
        fnName: 'sum_1_to_n',
        problemStatement: 'Write a function `sum_1_to_n(n)` that uses a `for` loop and `range()` to return the sum of all integers from `1` to `n` (inclusive). If `n <= 0`, return `0`.',
        inputRequirements: 'Integer `n`.',
        expectedOutput: 'Integer sum `1 + 2 + ... + n`, or `0` if `n <= 0`.',
        example: { input: 'n = 5', output: '15', explanation: '1 + 2 + 3 + 4 + 5 = 15.' },
        constraints: ['Use a for loop with range(1, n + 1).', 'Handle n = 0 and negative n by returning 0.'],
        hints: [
          'If `n <= 0`, return `0` immediately.',
          'Create `total = 0` before the loop.',
          'Loop `for i in range(1, n + 1): total += i` and return `total`.'
        ],
        testCases: [
          { label: 'Normal (n = 5)', mode: 'function', args: [5], inputDisplay: '5', expected: 15 },
          { label: 'Single item (n = 1)', mode: 'function', args: [1], inputDisplay: '1', expected: 1 },
          { label: 'Zero boundary (n = 0)', mode: 'function', args: [0], inputDisplay: '0', expected: 0 },
          { label: 'Negative input (n = -4)', mode: 'function', args: [-4], inputDisplay: '-4', expected: 0 },
          { label: 'Larger input (n = 100)', mode: 'function', args: [100], inputDisplay: '100', expected: 5050, hidden: true }
        ],
        starterCode: `def sum_1_to_n(n):\n    # Write your for loop using range()\n    pass\n`,
        solutionCode: `def sum_1_to_n(n):\n    if n <= 0:\n        return 0\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n`,
        solutionExplanation: '`range(1, n + 1)` includes `n` because the stop value of `range()` is always exclusive.',
        relatedConcepts: ['for loop', 'range(start, stop)', 'Accumulator pattern']
      },
      {
        id: 'py-m3-ex2',
        moduleId: 'py-m3',
        track: 'python',
        language: 'python',
        title: 'Factorial & Negative Guard',
        difficulty: 'Intermediate',
        fnName: 'factorial',
        problemStatement: 'Write `factorial(n)` that returns `n!` (product of `1` through `n`). By definition `0! = 1`. If `n < 0`, return `None`.',
        inputRequirements: 'Integer `n`.',
        expectedOutput: 'Integer `n!`, or `None` for negative numbers.',
        example: { input: 'n = 4', output: '24', explanation: '1 * 2 * 3 * 4 = 24.' },
        constraints: ['Do not use math.factorial; practice loop multiplication.'],
        hints: [
          'If `n < 0: return None`.',
          'Initialize `result = 1` (never 0, because anything times 0 is 0).',
          'Multiply `result *= i` for `i` in `range(1, n + 1)`.'
        ],
        testCases: [
          { label: 'Normal (5!)', mode: 'function', args: [5], inputDisplay: '5', expected: 120 },
          { label: 'Zero factorial (0!)', mode: 'function', args: [0], inputDisplay: '0', expected: 1 },
          { label: 'One factorial (1!)', mode: 'function', args: [1], inputDisplay: '1', expected: 1 },
          { label: 'Negative (-3)', mode: 'function', args: [-3], inputDisplay: '-3', expected: null }
        ],
        starterCode: `def factorial(n):\n    pass\n`,
        solutionCode: `def factorial(n):\n    if n < 0:\n        return None\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n`,
        solutionExplanation: 'Starting `result = 1` automatically handles `n = 0` because `range(1, 1)` executes zero times and returns `1`.',
        relatedConcepts: ['Factorial', 'Loop accumulator', 'None for invalid input']
      },
      {
        id: 'py-m3-ex3',
        moduleId: 'py-m3',
        track: 'python',
        language: 'python',
        title: 'Number Triangle Pattern (Nested Loops)',
        difficulty: 'Advanced',
        fnName: 'number_triangle',
        problemStatement: 'Write `number_triangle(rows)` that returns a list of strings forming a triangle of numbers. For `rows = 4`, return `["1", "1 2", "1 2 3", "1 2 3 4"]`. If `rows <= 0`, return `[]`.',
        inputRequirements: 'Integer `rows`.',
        expectedOutput: 'List of strings, each row separated by single spaces with no trailing space.',
        example: { input: 'rows = 3', output: '["1", "1 2", "1 2 3"]', explanation: 'Row 1 has 1; Row 2 has 1 2; Row 3 has 1 2 3.' },
        constraints: ['Use nested loops.', 'Handle rows <= 0 by returning [].'],
        hints: [
          'Outer loop: `for r in range(1, rows + 1):`.',
          'Inner loop builds numbers `1` to `r` as strings in a temporary list `parts = []`.',
          'Join each row using `" ".join(parts)` and append to `result`.'
        ],
        testCases: [
          { label: 'Normal (rows = 4)', mode: 'function', args: [4], inputDisplay: '4', expected: ['1', '1 2', '1 2 3', '1 2 3 4'] },
          { label: 'Single row (rows = 1)', mode: 'function', args: [1], inputDisplay: '1', expected: ['1'] },
          { label: 'Zero rows (rows = 0)', mode: 'function', args: [0], inputDisplay: '0', expected: [] },
          { label: 'Negative rows (rows = -2)', mode: 'function', args: [-2], inputDisplay: '-2', expected: [], hidden: true }
        ],
        starterCode: `def number_triangle(rows):\n    pass\n`,
        solutionCode: `def number_triangle(rows):\n    if rows <= 0:\n        return []\n    result = []\n    for r in range(1, rows + 1):\n        row_parts = []\n        for c in range(1, r + 1):\n            row_parts.append(str(c))\n        result.append(" ".join(row_parts))\n    return result\n`,
        solutionExplanation: 'The outer loop controls how many rows are built, and the inner loop builds columns `1..r`. Using `" ".join(...)` avoids accidental trailing spaces.',
        relatedConcepts: ['Nested loops', 'range()', 'Pattern printing']
      }
    ],
    mcqs: [
      {
        id: 'py-m3-q1',
        question: 'What values does `list(range(2, 9, 3))` produce?',
        options: ['[2, 5, 8]', '[2, 5, 8, 11]', '[2, 4, 6, 8]', '[3, 6, 9]'],
        correctIndex: 0,
        explanation: 'Starts at `2`, adds step `3` → `5`, adds `3` → `8`. Next would be `11`, which is >= `9`, so it stops.'
      },
      {
        id: 'py-m3-q2',
        question: 'What is the difference between `break` and `continue`?',
        options: [
          '`break` skips one iteration; `continue` exits the loop',
          '`break` exits the loop completely; `continue` skips to the next iteration',
          'Both exit the entire program',
          'They only work in while loops'
        ],
        correctIndex: 1,
        explanation: '`break` terminates the enclosing loop immediately. `continue` skips the remaining lines of the current iteration and moves to the next iteration.'
      },
      {
        id: 'py-m3-q3',
        question: 'How many times does the inner `print("*")` run?\n`for i in range(3):\n    for j in range(4):\n        print("*")`',
        options: ['7', '12', '3', '4'],
        correctIndex: 1,
        explanation: 'Outer loop runs 3 times; for each outer iteration, the inner loop runs 4 times. Total = `3 * 4 = 12`.'
      }
    ],
    assessment: {
      title: 'Module 3 Assessment: Loops & Patterns',
      passingPct: 70,
      codingExerciseId: 'py-m3-ex3'
    }
  },

  {
    id: 'py-m4',
    number: 4,
    track: 'python',
    title: 'Module 4: Strings',
    subtitle: 'Indexing, Slicing, String Methods, Formatting, Reversing, Palindromes & Vowel Counting',
    topics: [
      'String indexing', 'Slicing', 'String methods', 'String formatting',
      'Reversing strings', 'Palindromes', 'Character counting', 'Vowel counting'
    ],
    explanation: [
      {
        heading: '1. Indexing & Slicing',
        body: 'A string is a sequence of characters. Every character has a forward index starting at `0` and a negative index starting from `-1` at the end. Slicing extracts a substring using `s[start:stop:step]`, where `start` is inclusive and `stop` is exclusive. Strings are **immutable**—you cannot change one character in place like `s[0] = "X"`; instead you build a new string.',
        code: `word = "Python"
print(word[0], word[-1])   # P n
print(word[0:3])           # Pyt
print(word[::-1])          # nohtyP (reversed!)`
      },
      {
        heading: '2. Essential String Methods & Formatting',
        body: 'Built-in string methods make text cleaning easy: `.lower()`, `.upper()`, `.strip()` (removes outer spaces), `.split()` (breaks into a list of words), `.replace(old, new)`, `.count(sub)`, `.isalpha()`, `.isdigit()`. Use f-strings `f"Hello {name}"` for clean formatting.',
        code: `raw = "  Full Stack  "
clean = raw.strip().lower()   # "full stack"
words = clean.split(" ")      # ["full", "stack"]`
      },
      {
        heading: '3. Palindromes & Character/Vowel Counting',
        body: 'A palindrome reads the same forwards and backwards (like `"madam"` or `"Racecar"` ignoring case). You can check it with slicing `clean == clean[::-1]` or a two-pointer loop comparing characters from left and right.',
        code: `s = "Madam".lower()
print(s == s[::-1])   # True`
      }
    ],
    syntaxExamples: [
      { title: 'Safe Empty String Check', code: `if not s:\n    return ""`, note: 'Always check empty strings before accessing s[0]!' },
      { title: 'Counting Vowels', code: `vowels = "aeiouAEIOU"\ncount = sum(1 for ch in text if ch in vowels)`, note: 'Or loop with `for ch in text:` and `if ch in vowels:`.' },
      { title: 'String Formatting', code: `score = 87.456\nprint(f"Score: {score:.2f}%")  # Score: 87.46%`, note: ':.2f formats a float to 2 decimal places.' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Reverse a String Manually',
        problem: 'Reverse a string using a loop (without [::-1]) so you understand how it works in interviews.',
        code: `def reverse_manual(s):\n    rev = ""\n    for ch in s:\n        rev = ch + rev\n    return rev\nprint(reverse_manual("bca"))`,
        trace: 'Step 1: "b" + "" -> "b". Step 2: "c" + "b" -> "cb". Step 3: "a" + "cb" -> "acb".',
        output: 'acb'
      },
      {
        title: 'Worked Example 2: Count Vowels and Consonants',
        problem: 'Count vowels in a sentence ignoring case and spaces.',
        code: `text = "Python Interview"\nvowel_count = 0\nfor ch in text.lower():\n    if ch in "aeiou":\n        vowel_count += 1\nprint(vowel_count)`,
        trace: 'Vowels found: o, i, e, i, e -> 5 vowels.',
        output: '5'
      },
      {
        title: 'Worked Example 3: Case-Insensitive Palindrome',
        problem: 'Check if "Level" is a palindrome ignoring case.',
        code: `s = "Level".lower()\nprint(s == s[::-1])`,
        trace: '"level" reversed is "level", so True.',
        output: 'True'
      }
    ],
    exercises: [
      {
        id: 'py-m4-ex1',
        moduleId: 'py-m4',
        track: 'python',
        language: 'python',
        title: 'Count Vowels in a String',
        difficulty: 'Beginner',
        fnName: 'count_vowels',
        problemStatement: 'Write `count_vowels(text)` that returns the total number of vowels (`a, e, i, o, u`, both uppercase and lowercase) in `text`.',
        inputRequirements: 'One string `text` (may be empty or contain numbers/symbols).',
        expectedOutput: 'Integer count of vowels.',
        example: { input: '"Hello World"', output: '3', explanation: 'e, o, o are 3 vowels.' },
        constraints: ['Handle uppercase, lowercase, empty strings, and strings with no vowels.'],
        hints: [
          'Initialize `count = 0`.',
          'Loop `for ch in text.lower():`.',
          'Check `if ch in "aeiou": count += 1`.'
        ],
        testCases: [
          { label: 'Mixed case', mode: 'function', args: ['Hello World'], inputDisplay: '"Hello World"', expected: 3 },
          { label: 'All uppercase', mode: 'function', args: ['AEIOU'], inputDisplay: '"AEIOU"', expected: 5 },
          { label: 'No vowels', mode: 'function', args: ['rhythm 123'], inputDisplay: '"rhythm 123"', expected: 0 },
          { label: 'Empty string', mode: 'function', args: [''], inputDisplay: '""', expected: 0 }
        ],
        starterCode: `def count_vowels(text):\n    pass\n`,
        solutionCode: `def count_vowels(text):\n    count = 0\n    for ch in text.lower():\n        if ch in "aeiou":\n            count += 1\n    return count\n`,
        solutionExplanation: 'Converting each character via `.lower()` handles uppercase and lowercase uniformly.',
        relatedConcepts: ['String iteration', '.lower()', 'Membership operator in']
      },
      {
        id: 'py-m4-ex2',
        moduleId: 'py-m4',
        track: 'python',
        language: 'python',
        title: 'Palindrome Check (Ignore Case & Spaces)',
        difficulty: 'Intermediate',
        fnName: 'is_palindrome',
        problemStatement: 'Write `is_palindrome(text)` that returns `True` if `text` reads the same forwards and backwards when ignoring spaces and letter case, otherwise `False`.',
        inputRequirements: 'String `text`.',
        expectedOutput: 'Boolean `True` or `False`.',
        example: { input: '"Nurses Run"', output: 'True', explanation: 'Without spaces and lowercased, both directions are "nursesrun".' },
        constraints: ['Treat empty string "" as True.'],
        hints: [
          'Remove spaces with `text.replace(" ", "")` and convert to `.lower()`.',
          'Compare the cleaned string `clean` with `clean[::-1]`.',
          'Return `clean == clean[::-1]`.'
        ],
        testCases: [
          { label: 'Single word palindrome', mode: 'function', args: ['Madam'], inputDisplay: '"Madam"', expected: true },
          { label: 'Phrase with spaces', mode: 'function', args: ['Nurses Run'], inputDisplay: '"Nurses Run"', expected: true },
          { label: 'Not a palindrome', mode: 'function', args: ['Python'], inputDisplay: '"Python"', expected: false },
          { label: 'Empty string', mode: 'function', args: [''], inputDisplay: '""', expected: true, hidden: true }
        ],
        starterCode: `def is_palindrome(text):\n    pass\n`,
        solutionCode: `def is_palindrome(text):\n    clean = text.replace(" ", "").lower()\n    return clean == clean[::-1]\n`,
        solutionExplanation: 'Cleaning spaces and normalizing case ensures `"Nurses Run"` matches `"nursesrun"` both forwards and backwards.',
        relatedConcepts: ['Slicing [::-1]', 'String methods', 'Normalization']
      },
      {
        id: 'py-m4-ex3',
        moduleId: 'py-m4',
        track: 'python',
        language: 'python',
        title: 'Character Frequency Dictionary',
        difficulty: 'Advanced',
        fnName: 'char_frequency',
        problemStatement: 'Write `char_frequency(text)` that counts how many times each character (ignoring spaces) appears in `text` (case-sensitive) and returns a dictionary.',
        inputRequirements: 'String `text`.',
        expectedOutput: 'Dictionary mapping each non-space character to its integer count.',
        example: { input: '"aab c"', output: '{"a": 2, "b": 1, "c": 1}', explanation: 'Spaces are ignored.' },
        constraints: ['Return {} for an empty string or spaces-only string.'],
        hints: [
          'Create an empty dict `counts = {}`.',
          'Loop `for ch in text:`: if `ch == " "`: `continue`.',
          'Update with `counts[ch] = counts.get(ch, 0) + 1`.'
        ],
        testCases: [
          { label: 'Normal string', mode: 'function', args: ['aab c'], inputDisplay: '"aab c"', expected: { a: 2, b: 1, c: 1 } },
          { label: 'Repeated single char', mode: 'function', args: ['zzz'], inputDisplay: '"zzz"', expected: { z: 3 } },
          { label: 'Empty string', mode: 'function', args: [''], inputDisplay: '""', expected: {} },
          { label: 'Spaces only', mode: 'function', args: ['   '], inputDisplay: '"   "', expected: {}, hidden: true }
        ],
        starterCode: `def char_frequency(text):\n    pass\n`,
        solutionCode: `def char_frequency(text):\n    counts = {}\n    for ch in text:\n        if ch == " ":\n            continue\n        counts[ch] = counts.get(ch, 0) + 1\n    return counts\n`,
        solutionExplanation: '`counts.get(ch, 0)` safely returns `0` the first time a character is seen instead of raising a `KeyError`.',
        relatedConcepts: ['Character counting', 'Dictionary .get()', 'continue']
      }
    ],
    mcqs: [
      {
        id: 'py-m4-q1',
        question: 'What does `"Developer"[2:6]` return?',
        options: ['"velo"', '"velop"', '"evel"', '"vel"'],
        correctIndex: 0,
        explanation: 'Index 2 is `v`, 3 is `e`, 4 is `l`, 5 is `o`. Index 6 (`p`) is excluded.'
      },
      {
        id: 'py-m4-q2',
        question: 'What happens when you run `s = "cat"; s[0] = "b"`?',
        options: ['s becomes "bat"', 'Raises TypeError because strings are immutable', 'Raises IndexError', 's becomes "bcat"'],
        correctIndex: 1,
        explanation: 'Strings in Python are immutable—you cannot modify characters in place. Instead write `s = "b" + s[1:]`.'
      },
      {
        id: 'py-m4-q3',
        question: 'Which method splits `"apple,banana,mango"` into `["apple", "banana", "mango"]`?',
        options: ['.slice(",")', '.split(",")', '.join(",")', '.strip(",")'],
        correctIndex: 1,
        explanation: '`.split(",")` breaks a string into a list wherever the comma separator appears.'
      }
    ],
    assessment: {
      title: 'Module 4 Assessment: String Manipulation',
      passingPct: 70,
      codingExerciseId: 'py-m4-ex3'
    }
  },

  {
    id: 'py-m5',
    number: 5,
    track: 'python',
    title: 'Module 5: Data Structures',
    subtitle: 'Lists, Tuples, Sets, Dictionaries, Sorting, Searching & Common Interview Problems',
    topics: [
      'Lists', 'Tuples', 'Sets', 'Dictionaries', 'Indexing and slicing',
      'Adding and removing elements', 'Sorting', 'Searching',
      'Iterating through collections', 'Common interview problems'
    ],
    explanation: [
      {
        heading: '1. Comparing List, Tuple, Set, and Dictionary',
        body: 'Choosing the right collection is a top interview skill:\n• **List `[1, 2, 3]`**: Ordered, changeable (mutable), allows duplicates.\n• **Tuple `(1, 2, 3)`**: Ordered, unchangeable (immutable), faster for fixed data.\n• **Set `{1, 2, 3}`**: Unordered, NO duplicates, super fast `in` membership lookup.\n• **Dictionary `{"name": "Diya", "age": 21}`**: Key-value pairs, fast lookup by key.',
        code: `nums = [10, 20, 20]          # List
point = (4, 5)               # Tuple
unique = {10, 20}            # Set (duplicates removed)
user = {"role": "Intern"}    # Dict`
      },
      {
        heading: '2. Adding, Removing, Sorting & Searching',
        body: 'Lists: `.append(x)`, `.insert(idx, x)`, `.pop()`, `.remove(x)`, `.sort()` (modifies list) vs `sorted(lst)` (returns new list). Dictionaries: `d[key] = val`, `d.get(key, default)`, `d.pop(key, None)`. Sets: `.add(x)`, `.discard(x)`.',
        code: `scores = [45, 90, 62]
scores.append(88)
top_first = sorted(scores, reverse=True)  # [90, 88, 62, 45]`
      },
      {
        heading: '3. Iterating & Interview Patterns',
        body: 'Loop over lists with `for item in items:` or `for idx, item in enumerate(items):`. Loop over dictionaries with `for k, v in d.items():`. Sets are great for removing duplicates or finding common elements between two lists.',
        code: `student = {"name": "Rohan", "marks": 85}
for k, v in student.items():
    print(f"{k}: {v}")`
      }
    ],
    syntaxExamples: [
      { title: 'List Slicing & Copying', code: `a = [1, 2, 3, 4]\nb = a[:]       # shallow copy\nlast_two = a[-2:]  # [3, 4]`, note: 'Using b = a shares the same list; slice a[:] creates a copy.' },
      { title: 'Dictionary Iteration', code: `prices = {"pen": 10, "book": 50}\ntotal = sum(prices.values())  # 60`, note: 'Use .keys(), .values(), or .items().' },
      { title: 'Set Operations', code: `a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b)   # {2, 3} intersection`, note: 'Intersection (&) finds common items in O(min(len(a), len(b))).' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Remove Duplicates Preserving Order',
        problem: 'Remove duplicates from [3, 1, 3, 2, 1] while keeping original first-seen order.',
        code: `def unique_ordered(nums):\n    seen = set()\n    out = []\n    for x in nums:\n        if x not in seen:\n            seen.add(x)\n            out.append(x)\n    return out\nprint(unique_ordered([3, 1, 3, 2, 1]))`,
        trace: 'Converting directly with list(set(nums)) can scramble order; using a `seen` set keeps order AND fast lookup.',
        output: '[3, 1, 2]'
      },
      {
        title: 'Worked Example 2: Merge Two Dictionaries by Summing Values',
        problem: 'Combine sales from two branches.',
        code: `b1 = {"pen": 5, "book": 2}\nb2 = {"book": 3, "bag": 1}\nmerged = dict(b1)\nfor k, v in b2.items():\n    merged[k] = merged.get(k, 0) + v\nprint(merged)`,
        trace: '"book" gets 2 + 3 = 5, "bag" gets 0 + 1 = 1.',
        output: "{'pen': 5, 'book': 5, 'bag': 1}"
      },
      {
        title: 'Worked Example 3: Common Elements of Two Lists',
        problem: 'Return sorted unique common elements between two lists.',
        code: `def common(a, b):\n    return sorted(set(a) & set(b))\nprint(common([4, 2, 2, 1], [2, 4, 6]))`,
        trace: 'set(a) & set(b) gives {2, 4}, sorted() returns [2, 4].',
        output: '[2, 4]'
      }
    ],
    exercises: [
      {
        id: 'py-m5-ex1',
        moduleId: 'py-m5',
        track: 'python',
        language: 'python',
        title: 'Remove Duplicates Preserving Order',
        difficulty: 'Beginner',
        fnName: 'deduplicate',
        problemStatement: 'Write `deduplicate(items)` that takes a list and returns a new list with duplicate elements removed while preserving the order of first appearance.',
        inputRequirements: 'A list `items` (may be empty or contain repeated numbers/strings).',
        expectedOutput: 'List with unique items in original order.',
        example: { input: '[4, 2, 4, 1, 2]', output: '[4, 2, 1]', explanation: 'Second 4 and second 2 are skipped.' },
        constraints: ['Do not mutate the input list.', 'Handle empty list [].'],
        hints: [
          'Keep a `seen = set()` and `result = []`.',
          'Loop through `items`: if `x not in seen`, add to `seen` and append to `result`.',
          'Return `result`.'
        ],
        testCases: [
          { label: 'Repeated numbers', mode: 'function', args: [[4, 2, 4, 1, 2]], inputDisplay: '[4, 2, 4, 1, 2]', expected: [4, 2, 1] },
          { label: 'Already unique', mode: 'function', args: [[10, 20, 30]], inputDisplay: '[10, 20, 30]', expected: [10, 20, 30] },
          { label: 'Empty list', mode: 'function', args: [[]], inputDisplay: '[]', expected: [] },
          { label: 'All identical', mode: 'function', args: [[5, 5, 5, 5]], inputDisplay: '[5, 5, 5, 5]', expected: [5], hidden: true }
        ],
        starterCode: `def deduplicate(items):\n    pass\n`,
        solutionCode: `def deduplicate(items):\n    seen = set()\n    result = []\n    for item in items:\n        if item not in seen:\n            seen.add(item)\n            result.append(item)\n    return result\n`,
        solutionExplanation: 'Checking `item not in seen` on a set takes O(1) average time, while `result` keeps the exact insertion order.',
        relatedConcepts: ['Lists', 'Sets', 'Preserving order']
      },
      {
        id: 'py-m5-ex2',
        moduleId: 'py-m5',
        track: 'python',
        language: 'python',
        title: 'Invert a Dictionary (Group Keys by Value)',
        difficulty: 'Intermediate',
        fnName: 'group_by_role',
        problemStatement: 'Given a dictionary mapping `person_name -> role`, write `group_by_role(mapping)` that returns a dictionary mapping `role -> sorted list of names`.',
        inputRequirements: 'Dictionary `mapping` (may be empty).',
        expectedOutput: 'Dictionary `{role: [sorted names]}`.',
        example: {
          input: '{"Aarav": "Backend", "Diya": "Frontend", "Rohan": "Backend"}',
          output: '{"Backend": ["Aarav", "Rohan"], "Frontend": ["Diya"]}',
          explanation: 'Both Aarav and Rohan share Backend, sorted alphabetically.'
        },
        constraints: ['Sort each list of names alphabetically.'],
        hints: [
          'Create `grouped = {}` and loop `for name, role in mapping.items():`.',
          'If `role` is not in `grouped`, set `grouped[role] = []`, then append `name`.',
          'Sort each list using `grouped[role].sort()` before returning.'
        ],
        testCases: [
          {
            label: 'Multiple roles',
            mode: 'function',
            args: [{ Aarav: 'Backend', Diya: 'Frontend', Rohan: 'Backend' }],
            inputDisplay: '{"Aarav": "Backend", "Diya": "Frontend", "Rohan": "Backend"}',
            expected: { Backend: ['Aarav', 'Rohan'], Frontend: ['Diya'] }
          },
          { label: 'Empty dict', mode: 'function', args: [{}], inputDisplay: '{}', expected: {} }
        ],
        starterCode: `def group_by_role(mapping):\n    pass\n`,
        solutionCode: `def group_by_role(mapping):\n    grouped = {}\n    for name, role in mapping.items():\n        if role not in grouped:\n            grouped[role] = []\n        grouped[role].append(name)\n    for role in grouped:\n        grouped[role].sort()\n    return grouped\n`,
        solutionExplanation: 'Iterating `.items()` lets us invert key/value pairs cleanly, and grouping into lists avoids overwriting when multiple people share the same role.',
        relatedConcepts: ['Dictionaries', '.items()', 'Sorting lists']
      },
      {
        id: 'py-m5-ex3',
        moduleId: 'py-m5',
        track: 'python',
        language: 'python',
        title: 'Two Sum (Return Indices)',
        difficulty: 'Advanced',
        fnName: 'two_sum',
        problemStatement: 'Classic interview question: Given a list of integers `nums` and an integer `target`, return a list `[i, j]` (`i < j`) of the two indices whose numbers add up to `target`. Assume at most one valid pair exists; return `[]` if no pair exists.',
        inputRequirements: 'List `nums` of integers, integer `target`.',
        expectedOutput: 'List `[i, j]` or `[]`.',
        example: { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', explanation: 'nums[0] + nums[1] = 2 + 7 = 9.' },
        constraints: ['Cannot use the same index twice.', 'Must handle negative numbers and zero.'],
        hints: [
          'Use a dictionary `seen = {}` storing `{number: index}` as you walk through `nums`.',
          'For each `idx, num in enumerate(nums)`: compute `needed = target - num`.',
          'If `needed in seen`: return `[seen[needed], idx]`; otherwise store `seen[num] = idx`.'
        ],
        testCases: [
          { label: 'Normal case', mode: 'function', args: [[2, 7, 11, 15], 9], inputDisplay: '[2, 7, 11, 15], 9', expected: [0, 1] },
          { label: 'Repeated values (3 + 3 = 6)', mode: 'function', args: [[3, 3], 6], inputDisplay: '[3, 3], 6', expected: [0, 1] },
          { label: 'Negative & zero', mode: 'function', args: [[-3, 4, 3, 0], 0], inputDisplay: '[-3, 4, 3, 0], 0', expected: [0, 2] },
          { label: 'No solution / empty', mode: 'function', args: [[1, 2], 10], inputDisplay: '[1, 2], 10', expected: [], hidden: true }
        ],
        starterCode: `def two_sum(nums, target):\n    pass\n`,
        solutionCode: `def two_sum(nums, target):\n    seen = {}\n    for idx, num in enumerate(nums):\n        needed = target - num\n        if needed in seen:\n            return [seen[needed], idx]\n        seen[num] = idx\n    return []\n`,
        solutionExplanation: 'Using a dictionary gives an O(n) single-pass solution instead of O(n²) nested loops, and checking `needed in seen` before adding `num` prevents reusing the same index.',
        relatedConcepts: ['Dictionary lookup', 'enumerate()', 'Two Sum interview pattern']
      }
    ],
    mcqs: [
      {
        id: 'py-m5-q1',
        question: 'Which Python data structure is immutable (cannot be modified after creation)?',
        options: ['list', 'dict', 'set', 'tuple'],
        correctIndex: 3,
        explanation: 'A `tuple` is immutable, whereas lists, sets, and dictionaries can all have elements added or removed.'
      },
      {
        id: 'py-m5-q2',
        question: 'What does `len({1, 2, 2, 3, 3, 3})` return?',
        options: ['6', '3', '1', 'Error'],
        correctIndex: 1,
        explanation: 'Sets automatically discard duplicate values, leaving `{1, 2, 3}` with length `3`.'
      },
      {
        id: 'py-m5-q3',
        question: 'What is the safest way to read key `"city"` from dict `d` without crashing if missing?',
        options: ['d["city"]', 'd.get("city")', 'd.find("city")', 'd.city'],
        correctIndex: 1,
        explanation: '`d.get("city")` returns `None` (or a custom default) if `"city"` is missing, while `d["city"]` raises `KeyError`.'
      }
    ],
    assessment: {
      title: 'Module 5 Assessment: Data Structures',
      passingPct: 70,
      codingExerciseId: 'py-m5-ex3'
    }
  }
];
