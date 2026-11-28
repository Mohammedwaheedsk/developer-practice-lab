export const PYTHON_MODULES_6_TO_10 = [
  {
    id: 'py-m6',
    number: 6,
    track: 'python',
    title: 'Module 6: Functions',
    subtitle: 'Defining Functions, Parameters, Return, Default/Keyword Args, Scope, Lambda & Recursion',
    topics: [
      'Defining functions', 'Parameters and arguments', 'Return values',
      'Default arguments', 'Keyword arguments', 'Scope', 'Lambda functions', 'Basic recursion'
    ],
    explanation: [
      {
        heading: '1. Defining Functions & Return vs Print',
        body: 'A function is a reusable block of code defined with `def`. **Parameters** are the variable names inside `def greet(name):`; **arguments** are the actual values passed when calling `greet("Meera")`. Crucial rule: `print()` only displays text on screen and returns `None`; `return` hands back a usable value to the caller and immediately exits the function.',
        code: `def add(a, b):
    return a + b

total = add(3, 7)   # total is 10`
      },
      {
        heading: '2. Default & Keyword Arguments + Scope',
        body: 'Default arguments give a parameter a fallback value when omitted (`def power(base, exp=2):`). Keyword arguments let you pass values by name (`power(exp=3, base=2)`). **Scope** means where a variable is visible: variables created inside a function are **local** and disappear when the function finishes; variables outside are **global**.',
        code: `def apply_discount(price, rate=0.10):
    final_price = price * (1 - rate)  # final_price is local
    return round(final_price, 2)

print(apply_discount(1000))           # 900.0 (uses default 0.10)
print(apply_discount(1000, rate=0.2)) # 800.0 (keyword arg)`
      },
      {
        heading: '3. Lambda Functions & Basic Recursion',
        body: 'A `lambda` is a small anonymous one-line function (`lambda x: x * 2`), often used as a `key` in `sorted()`. **Recursion** is when a function calls itself on a smaller sub-problem until it reaches a **base case** (stopping condition). Without a base case, recursion crashes with `RecursionError`.',
        code: `students = [("Aarav", 72), ("Diya", 91), ("Rohan", 84)]
by_marks = sorted(students, key=lambda item: item[1], reverse=True)

def fact(n):
    if n <= 1:          # Base case
        return 1
    return n * fact(n - 1)  # Recursive step`
      }
    ],
    syntaxExamples: [
      { title: 'Multiple Return Values', code: `def min_max(nums):\n    return min(nums), max(nums)\nlow, high = min_max([4, 9, 2])`, note: 'Python packs multiple return values into a tuple.' },
      { title: 'Avoid Mutable Default Traps', code: `def add_item(x, items=None):\n    if items is None:\n        items = []\n    items.append(x)\n    return items`, note: 'Never use items=[] as a default argument; it is shared across calls!' },
      { title: 'Lambda with sorted()', code: `words = ["pear", "fig", "banana"]\nprint(sorted(words, key=lambda w: len(w)))`, note: 'Sorts words by length: ["fig", "pear", "banana"].' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Default & Keyword Arguments',
        problem: 'Create an invoice total helper with optional tax and discount.',
        code: `def calc_bill(amount, tax_pct=18, discount=0):\n    after_discount = max(0, amount - discount)\n    return round(after_discount * (1 + tax_pct / 100), 2)\nprint(calc_bill(1000, discount=100))`,
        trace: 'amount=1000, tax_pct stays default 18, discount=100 -> 900 * 1.18 = 1062.0.',
        output: '1062.0'
      },
      {
        title: 'Worked Example 2: Recursive Sum of Digits',
        problem: 'Find the sum of digits of a positive integer like 1234 recursively.',
        code: `def sum_digits(n):\n    if n == 0:\n        return 0\n    return (n % 10) + sum_digits(n // 10)\nprint(sum_digits(1234))`,
        trace: '4 + sum_digits(123) -> 4 + 3 + sum_digits(12) -> 4 + 3 + 2 + 1 + 0 = 10.',
        output: '10'
      },
      {
        title: 'Worked Example 3: Custom Sorting with Lambda',
        problem: 'Sort a list of dicts by score descending, then name ascending.',
        code: `rows = [{"name": "Zoya", "score": 80}, {"name": "Amit", "score": 80}, {"name": "Neha", "score": 95}]\nordered = sorted(rows, key=lambda r: (-r["score"], r["name"]))\nprint([r["name"] for r in ordered])`,
        trace: 'Negating score sorts descending while keeping name ascending for ties.',
        output: "['Neha', 'Amit', 'Zoya']"
      }
    ],
    exercises: [
      {
        id: 'py-m6-ex1',
        moduleId: 'py-m6',
        track: 'python',
        language: 'python',
        title: 'Safe Power Function (Default Arg)',
        difficulty: 'Beginner',
        fnName: 'power',
        problemStatement: 'Write `power(base, exp=2)` that returns `base ** exp`. Notice `exp` defaults to `2` when only one argument is passed.',
        inputRequirements: 'Numeric `base`, optional integer `exp` (default 2).',
        expectedOutput: '`base` raised to `exp`.',
        example: { input: 'power(5)', output: '25', explanation: 'Uses default exp=2.' },
        constraints: ['Must work when called with 1 argument or 2 arguments, including exp=0.'],
        hints: [
          'Define `def power(base, exp=2):`.',
          'Return `base ** exp`.',
          'Python handles `exp = 0` automatically since anything ** 0 is 1.'
        ],
        testCases: [
          { label: 'Default square', mode: 'function', args: [5], inputDisplay: 'power(5)', expected: 25 },
          { label: 'Explicit exponent', mode: 'function', args: [2, 5], inputDisplay: 'power(2, 5)', expected: 32 },
          { label: 'Zero exponent', mode: 'function', args: [9, 0], inputDisplay: 'power(9, 0)', expected: 1 },
          { label: 'Negative base', mode: 'function', args: [-3, 3], inputDisplay: 'power(-3, 3)', expected: -27 }
        ],
        starterCode: `def power(base, exp=2):\n    pass\n`,
        solutionCode: `def power(base, exp=2):\n    return base ** exp\n`,
        solutionExplanation: 'Default parameter `exp=2` makes `exp` optional while still accepting any custom exponent.',
        relatedConcepts: ['Default arguments', 'Return values']
      },
      {
        id: 'py-m6-ex2',
        moduleId: 'py-m6',
        track: 'python',
        language: 'python',
        title: 'Sort Records Using Lambda',
        difficulty: 'Intermediate',
        fnName: 'sort_by_score',
        problemStatement: 'Given a list of dictionaries `[ {"name": str, "score": int}, ... ]`, return a new list sorted by `score` descending. If two scores tie, sort alphabetically by `name`.',
        inputRequirements: 'List of dictionaries `records`.',
        expectedOutput: 'New sorted list of dictionaries.',
        example: {
          input: '[{"name":"B","score":80},{"name":"A","score":80},{"name":"C","score":90}]',
          output: '[{"name":"C","score":90},{"name":"A","score":80},{"name":"B","score":80}]',
          explanation: 'C is highest; A precedes B on tie.'
        },
        constraints: ['Do not mutate input list; return [] for empty input.'],
        hints: [
          'Use `sorted(records, key=lambda r: ...)`.',
          'Return a tuple `(-r["score"], r["name"])` from the lambda.',
          'Negative score sorts highest scores first while keeping names A-Z.'
        ],
        testCases: [
          {
            label: 'Ties and distinct scores',
            mode: 'function',
            args: [[{ name: 'B', score: 80 }, { name: 'A', score: 80 }, { name: 'C', score: 90 }]],
            inputDisplay: '3 records',
            expected: [{ name: 'C', score: 90 }, { name: 'A', score: 80 }, { name: 'B', score: 80 }]
          },
          { label: 'Empty list', mode: 'function', args: [[]], inputDisplay: '[]', expected: [] }
        ],
        starterCode: `def sort_by_score(records):\n    pass\n`,
        solutionCode: `def sort_by_score(records):\n    return sorted(records, key=lambda r: (-r["score"], r["name"]))\n`,
        solutionExplanation: 'Tuples in Python compare element by element, making `(-score, name)` a clean multi-key sort.',
        relatedConcepts: ['Lambda functions', 'sorted() key']
      },
      {
        id: 'py-m6-ex3',
        moduleId: 'py-m6',
        track: 'python',
        language: 'python',
        title: 'Recursive Sum of Nested List',
        difficulty: 'Advanced',
        fnName: 'recursive_sum',
        problemStatement: 'Write a recursive function `recursive_sum(nums)` that returns the sum of all numbers in a flat list `nums` WITHOUT using `sum()`, `for`, or `while`. For an empty list `[]`, return `0`.',
        inputRequirements: 'List of numbers `nums`.',
        expectedOutput: 'Numeric sum.',
        example: { input: '[2, 4, 6]', output: '12', explanation: '2 + (4 + (6 + 0)) = 12.' },
        constraints: ['Must handle empty list, single item, and negative numbers.'],
        hints: [
          'Base case: `if not nums: return 0`.',
          'Recursive step: `return nums[0] + recursive_sum(nums[1:])`.'
        ],
        testCases: [
          { label: 'Normal list', mode: 'function', args: [[2, 4, 6, 8]], inputDisplay: '[2, 4, 6, 8]', expected: 20 },
          { label: 'Negatives & zero', mode: 'function', args: [[-5, 0, 5, 3]], inputDisplay: '[-5, 0, 5, 3]', expected: 3 },
          { label: 'Empty list', mode: 'function', args: [[]], inputDisplay: '[]', expected: 0 },
          { label: 'Single element', mode: 'function', args: [[42]], inputDisplay: '[42]', expected: 42, hidden: true }
        ],
        starterCode: `def recursive_sum(nums):\n    pass\n`,
        solutionCode: `def recursive_sum(nums):\n    if not nums:\n        return 0\n    return nums[0] + recursive_sum(nums[1:])\n`,
        solutionExplanation: 'Every recursive call shrinks the list by 1 element until the base case `[]` returns `0`.',
        relatedConcepts: ['Recursion', 'Base case', 'List slicing']
      }
    ],
    mcqs: [
      {
        id: 'py-m6-q1',
        question: 'What does a Python function return if it finishes without executing a `return` statement?',
        options: ['0', '""', 'None', 'False'],
        correctIndex: 2,
        explanation: 'Every Python function implicitly returns `None` if no explicit `return` value is hit.'
      },
      {
        id: 'py-m6-q2',
        question: 'What happens if a recursive function has NO base case?',
        options: ['Returns 0', 'Runs once and stops', 'Raises RecursionError', 'Converts to a for loop'],
        correctIndex: 2,
        explanation: 'Without a base case, the function calls itself endlessly until Python hits its recursion limit and raises `RecursionError`.'
      },
      {
        id: 'py-m6-q3',
        question: 'What is the output of:\n`x = 10`\n`def f(): x = 5`\n`f(); print(x)`',
        options: ['5', '10', 'None', 'Error'],
        correctIndex: 1,
        explanation: 'Assigning `x = 5` inside `f()` creates a separate local variable `x`. The global `x` outside remains `10`.'
      }
    ],
    assessment: {
      title: 'Module 6 Assessment: Functions & Recursion',
      passingPct: 70,
      codingExerciseId: 'py-m6-ex3'
    }
  },

  {
    id: 'py-m7',
    number: 7,
    track: 'python',
    title: 'Module 7: Problem Solving',
    subtitle: 'Second Largest, Primes, Fibonacci, Anagrams, Duplicates, Searching & Complexity',
    topics: [
      'Largest and smallest numbers', 'Second-largest number', 'Even and odd',
      'Prime numbers', 'Fibonacci series', 'Factorials', 'Palindrome checking',
      'Anagrams', 'Duplicate detection', 'Frequency counting',
      'Sorting and searching', 'Basic time and space complexity'
    ],
    explanation: [
      {
        heading: '1. Classic Number & Array Interview Patterns',
        body: 'Entry-level interviews test how you handle loops + edge cases without relying blindly on shortcuts:\n• **Second-largest**: Track `first` and `second` in one pass O(n) — remember duplicates like `[10, 10, 5]` should return `5`, not `10`!\n• **Prime check**: A prime is > 1 and has no divisors other than 1 and itself. You only need to check divisors from `2` up to `int(n ** 0.5)` (square root of n).\n• **Fibonacci**: Each number is the sum of the previous two (`0, 1, 1, 2, 3, 5, 8...`).',
        code: `def is_prime(n):
    if n < 2:
        return False
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            return False
    return True`
      },
      {
        heading: '2. Anagrams, Duplicates & Frequency Counting',
        body: 'Two words are **anagrams** if they contain the exact same characters in the same counts (e.g., `"listen"` and `"silent"`). You can check using frequency dictionaries in O(n) time or `sorted(a) == sorted(b)` in O(n log n) time.',
        code: `def are_anagrams(a, b):
    a_clean = a.replace(" ", "").lower()
    b_clean = b.replace(" ", "").lower()
    return sorted(a_clean) == sorted(b_clean)`
      },
      {
        heading: '3. Basic Time & Space Complexity (Big-O)',
        body: 'Big-O describes how runtime or memory grows as input size `n` grows:\n• `O(1)` Constant: accessing `arr[0]` or `dict[key]`.\n• `O(log n)` Logarithmic: Binary Search on a sorted list (halves search space each step).\n• `O(n)` Linear: single loop scanning a list.\n• `O(n log n)` Linearithmic: Python’s `sorted()`.\n• `O(n²)` Quadratic: nested loops comparing every pair.',
        code: `# Binary Search: O(log n) time, O(1) space
def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`
      }
    ],
    syntaxExamples: [
      { title: 'Fibonacci List Generator', code: `def fib(n):\n    seq = []\n    a, b = 0, 1\n    for _ in range(n):\n        seq.append(a)\n        a, b = b, a + b\n    return seq`, note: 'O(n) iterative generation avoids exponential slow recursion.' },
      { title: 'Duplicate Detection', code: `def has_duplicate(nums):\n    return len(nums) != len(set(nums))`, note: 'O(n) time and O(n) space using a set.' },
      { title: 'Linear vs Binary Search', code: `# Linear: works on unsorted lists -> O(n)\n# Binary: requires SORTED list -> O(log n)`, note: 'Always mention the sorted requirement in interviews!' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Prime Numbers Up to N',
        problem: 'Return all prime numbers <= 15.',
        code: `primes = []\nfor num in range(2, 16):\n    ok = True\n    for d in range(2, int(num ** 0.5) + 1):\n        if num % d == 0:\n            ok = False\n            break\n    if ok:\n        primes.append(num)\nprint(primes)`,
        trace: 'Checks divisors only up to sqrt(num) and breaks early when a factor is found.',
        output: '[2, 3, 5, 7, 11, 13]'
      },
      {
        title: 'Worked Example 2: Second-Largest Distinct Number',
        problem: 'Find the second-largest unique number in [10, 10, 4, 8].',
        code: `def second_largest(nums):\n    first = second = None\n    for x in nums:\n        if first is None or x > first:\n            if x != first:\n                second = first\n            first = x\n        elif x != first and (second is None or x > second):\n            second = x\n    return second\nprint(second_largest([10, 10, 4, 8]))`,
        trace: '10 -> first=10, second=None. Second 10 skipped because x == first. 4 -> second=4. 8 -> second=8.',
        output: '8'
      },
      {
        title: 'Worked Example 3: Binary Search Trace',
        problem: 'Find index of 14 in [2, 5, 8, 14, 21, 30].',
        code: `nums = [2, 5, 8, 14, 21, 30]\nlo, hi = 0, len(nums) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == 14:\n        print("Found at", mid)\n        break\n    elif nums[mid] < 14:\n        lo = mid + 1\n    else:\n        hi = mid - 1`,
        trace: 'mid=2 (8 < 14 -> lo=3). Next mid=(3+5)//2=4 (21 > 14 -> hi=3). Next mid=3 (14 == 14 -> found at 3).',
        output: 'Found at 3'
      }
    ],
    exercises: [
      {
        id: 'py-m7-ex1',
        moduleId: 'py-m7',
        track: 'python',
        language: 'python',
        title: 'Check Prime Number',
        difficulty: 'Beginner',
        fnName: 'is_prime',
        problemStatement: 'Write `is_prime(n)` that returns `True` if integer `n` is prime, and `False` otherwise. Remember: numbers <= 1 (including 0, 1, and negatives) are NOT prime.',
        inputRequirements: 'Integer `n`.',
        expectedOutput: 'Boolean `True` or `False`.',
        example: { input: 'n = 17', output: 'True', explanation: '17 has no divisors between 2 and 4.' },
        constraints: ['Must handle <= 1, 2 (smallest prime), squares like 9, and negatives.'],
        hints: [
          'If `n < 2: return False`.',
          'Loop `d` from `2` to `int(n ** 0.5) + 1`.',
          'If `n % d == 0`, return `False`; after the loop, return `True`.'
        ],
        testCases: [
          { label: 'Prime (17)', mode: 'function', args: [17], inputDisplay: '17', expected: true },
          { label: 'Smallest prime (2)', mode: 'function', args: [2], inputDisplay: '2', expected: true },
          { label: 'Composite square (9)', mode: 'function', args: [9], inputDisplay: '9', expected: false },
          { label: 'Boundary (1)', mode: 'function', args: [1], inputDisplay: '1', expected: false },
          { label: 'Zero & negative (-7)', mode: 'function', args: [-7], inputDisplay: '-7', expected: false }
        ],
        starterCode: `def is_prime(n):\n    pass\n`,
        solutionCode: `def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0:\n            return False\n    return True\n`,
        solutionExplanation: 'Checking up to `sqrt(n)` takes O(√n) time because any factor larger than √n has a paired factor smaller than √n.',
        relatedConcepts: ['Primes', 'Square-root bound', 'Edge cases']
      },
      {
        id: 'py-m7-ex2',
        moduleId: 'py-m7',
        track: 'python',
        language: 'python',
        title: 'Second Largest Distinct Element',
        difficulty: 'Intermediate',
        fnName: 'second_largest',
        problemStatement: 'Write `second_largest(nums)` returning the second-largest **distinct** number in `nums`. If fewer than 2 distinct numbers exist (e.g., `[]`, `[5]`, or `[4, 4, 4]`), return `None`.',
        inputRequirements: 'List of integers `nums` (may contain negatives, zeros, duplicates, or be empty).',
        expectedOutput: 'Integer second-largest distinct value, or `None`.',
        example: { input: '[10, 10, 4, 8]', output: '8', explanation: 'Largest is 10; next distinct largest is 8.' },
        constraints: ['Do not fail on all-negative lists like [-10, -3, -5].'],
        hints: [
          'Track `first = None` and `second = None`.',
          'When `x` beats `first`, move `first` down to `second` and set `first = x`.',
          'Watch out for duplicates (`x == first`) and check `x != first and (second is None or x > second)`.'
        ],
        testCases: [
          { label: 'Normal with duplicate max', mode: 'function', args: [[10, 10, 4, 8]], inputDisplay: '[10, 10, 4, 8]', expected: 8 },
          { label: 'All negatives', mode: 'function', args: [[-10, -3, -5, -1]], inputDisplay: '[-10, -3, -5, -1]', expected: -3 },
          { label: 'All equal', mode: 'function', args: [[7, 7, 7]], inputDisplay: '[7, 7, 7]', expected: null },
          { label: 'Empty list', mode: 'function', args: [[]], inputDisplay: '[]', expected: null }
        ],
        starterCode: `def second_largest(nums):\n    pass\n`,
        solutionCode: `def second_largest(nums):\n    first = None\n    second = None\n    for x in nums:\n        if first is None or x > first:\n            if x != first:\n                second = first\n            first = x\n        elif x != first and (second is None or x > second):\n            second = x\n    return second\n`,
        solutionExplanation: 'Using `None` instead of `-99999` ensures negative numbers like `-10` are handled accurately in O(n) time and O(1) space.',
        relatedConcepts: ['O(n) single pass', 'Duplicate handling', 'Negative edge cases']
      },
      {
        id: 'py-m7-ex3',
        moduleId: 'py-m7',
        track: 'python',
        language: 'python',
        title: 'Anagram Checker & Binary Search',
        difficulty: 'Advanced',
        fnName: 'binary_search',
        problemStatement: 'Implement `binary_search(sorted_nums, target)` that returns the index of `target` in a sorted list `sorted_nums`, or `-1` if `target` is not present. Run in O(log n) time.',
        inputRequirements: 'Sorted list `sorted_nums` (may be empty) and integer `target`.',
        expectedOutput: 'Zero-based integer index or `-1`.',
        example: { input: '([1, 3, 5, 7, 9], 7)', output: '3', explanation: 'Index 3 holds 7.' },
        constraints: ['Handle empty list, single-element list, missing elements, and negative numbers.'],
        hints: [
          'Set `low = 0` and `high = len(sorted_nums) - 1`.',
          'While `low <= high`: `mid = (low + high) // 2`.',
          'Compare `sorted_nums[mid]` with `target` and move `low = mid + 1` or `high = mid - 1`.'
        ],
        testCases: [
          { label: 'Found in middle/right', mode: 'function', args: [[1, 3, 5, 7, 9], 7], inputDisplay: '[1, 3, 5, 7, 9], 7', expected: 3 },
          { label: 'Found at index 0 (negative)', mode: 'function', args: [[-10, -2, 0, 4], -10], inputDisplay: '[-10, -2, 0, 4], -10', expected: 0 },
          { label: 'Not found', mode: 'function', args: [[1, 3, 5], 4], inputDisplay: '[1, 3, 5], 4', expected: -1 },
          { label: 'Empty list', mode: 'function', args: [[], 5], inputDisplay: '[], 5', expected: -1 }
        ],
        starterCode: `def binary_search(sorted_nums, target):\n    pass\n`,
        solutionCode: `def binary_search(sorted_nums, target):\n    low = 0\n    high = len(sorted_nums) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if sorted_nums[mid] == target:\n            return mid\n        elif sorted_nums[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n`,
        solutionExplanation: 'Halving the search window each step makes Binary Search O(log n), compared to O(n) for linear scanning.',
        relatedConcepts: ['Binary Search', 'O(log n) complexity', 'Boundary conditions']
      }
    ],
    mcqs: [
      {
        id: 'py-m7-q1',
        question: 'What is the time complexity of looking up a key in a Python dictionary `d[key]` on average?',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
        correctIndex: 2,
        explanation: 'Python dictionaries use hash tables internally, giving O(1) average lookup time regardless of size.'
      },
      {
        id: 'py-m7-q2',
        question: 'What prerequisite must hold before using Binary Search on a list?',
        options: ['List must have even length', 'List must be sorted', 'List must have no negative numbers', 'List must contain strings'],
        correctIndex: 1,
        explanation: 'Binary search decides whether to go left or right by comparing against the middle element—which only works if the list is sorted.'
      },
      {
        id: 'py-m7-q3',
        question: 'What are the first 6 numbers of the standard Fibonacci sequence starting at 0, 1?',
        options: ['1, 1, 2, 3, 5, 8', '0, 1, 1, 2, 3, 5', '0, 1, 2, 3, 5, 8', '0, 2, 4, 6, 8, 10'],
        correctIndex: 1,
        explanation: 'Starting from `0, 1`: `0+1=1`, `1+1=2`, `1+2=3`, `2+3=5`.'
      }
    ],
    assessment: {
      title: 'Module 7 Assessment: Problem Solving & Complexity',
      passingPct: 70,
      codingExerciseId: 'py-m7-ex2'
    }
  },

  {
    id: 'py-m8',
    number: 8,
    track: 'python',
    title: 'Module 8: Object-Oriented Programming',
    subtitle: 'Classes, Objects, __init__, self, Inheritance, Encapsulation, Polymorphism & Abstraction',
    topics: [
      'Classes and objects', 'Constructors (__init__)', 'self',
      'Instance variables', 'Methods', 'Inheritance',
      'Encapsulation', 'Polymorphism', 'Abstraction', 'Practical examples'
    ],
    explanation: [
      {
        heading: '1. Classes, Objects, __init__ & self',
        body: 'A **class** is a blueprint (like a Student ID template), and an **object** is a real instance created from that blueprint. `__init__` is the **constructor**—it runs automatically when you create an object to set up its **instance variables** (data unique to each object). `self` refers to the specific object calling the method.',
        code: `class Student:
    def __init__(self, name, marks):
        self.name = name      # instance variable
        self.marks = marks

    def has_passed(self):     # method
        return self.marks >= 40

s1 = Student("Diya", 82)
print(s1.has_passed())        # True`
      },
      {
        heading: '2. The Four Pillars of OOP',
        body: '• **Encapsulation**: Bundling data + methods inside a class and protecting sensitive attributes (convention `_balance` or name-mangled `__pin`, accessed via controlled methods like `deposit()` / `withdraw()`).\n• **Inheritance**: A child class reuses and extends a parent class using `class Manager(Employee):` and `super().__init__(...)`.\n• **Polymorphism**: Different classes implement the same method name (e.g., `area()`) in their own way.\n• **Abstraction**: Hiding complex internal details and exposing only essential operations (using `abc.ABC` and `@abstractmethod`).',
        code: `class Animal:
    def speak(self):
        return "..."

class Dog(Animal):            # Inheritance + Polymorphism
    def speak(self):
        return "Woof"`
      }
    ],
    syntaxExamples: [
      { title: 'super() in Inheritance', code: `class User:\n    def __init__(self, name):\n        self.name = name\n\nclass Admin(User):\n    def __init__(self, name, level):\n        super().__init__(name)\n        self.level = level`, note: 'super() runs the parent constructor cleanly.' },
      { title: 'Encapsulation via Methods', code: `class Account:\n    def __init__(self, bal=0):\n        self.__balance = bal\n    def get_balance(self):\n        return self.__balance`, note: 'Double underscore __balance restricts accidental direct access.' },
      { title: 'Abstraction with ABC', code: `from abc import ABC, abstractmethod\nclass Shape(ABC):\n    @abstractmethod\n    def area(self): pass`, note: 'Subclasses of Shape MUST implement area().' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: BankAccount with Encapsulation',
        problem: 'Model a bank account that prevents negative deposits or overdrawing.',
        code: `class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.__balance = balance\n    def deposit(self, amt):\n        if amt > 0:\n            self.__balance += amt\n    def withdraw(self, amt):\n        if 0 < amt <= self.__balance:\n            self.__balance -= amt\n            return True\n        return False\n    def balance(self):\n        return self.__balance\nacc = BankAccount("Aarav", 500)\nacc.withdraw(200)\nprint(acc.balance())`,
        trace: 'Balance starts at 500; withdrawing 200 succeeds and leaves 300.',
        output: '300'
      },
      {
        title: 'Worked Example 2: Employee & Developer Inheritance',
        problem: 'Compute total pay with bonus in a subclass.',
        code: `class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n    def annual_pay(self):\n        return self.salary * 12\n\nclass Developer(Employee):\n    def __init__(self, name, salary, bonus):\n        super().__init__(name, salary)\n        self.bonus = bonus\n    def annual_pay(self):\n        return super().annual_pay() + self.bonus\n\ndev = Developer("Meera", 50000, 40000)\nprint(dev.annual_pay())`,
        trace: 'super().annual_pay() returns 600000; Developer adds bonus 40000 = 640000.',
        output: '640000'
      },
      {
        title: 'Worked Example 3: Polymorphic Shapes',
        problem: 'Compute total area across Circle and Rectangle objects.',
        code: `class Rectangle:\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n    def area(self):\n        return self.w * self.h\n\nclass Square:\n    def __init__(self, s):\n        self.s = s\n    def area(self):\n        return self.s * self.s\n\nshapes = [Rectangle(3, 4), Square(5)]\nprint(sum(s.area() for s in shapes))`,
        trace: 'Both classes share `.area()`, so the loop works uniformly: 12 + 25 = 37.',
        output: '37'
      }
    ],
    exercises: [
      {
        id: 'py-m8-ex1',
        moduleId: 'py-m8',
        track: 'python',
        language: 'python',
        title: 'Rectangle Class (Constructor & Methods)',
        difficulty: 'Beginner',
        fnName: 'test_rectangle',
        problemStatement: 'Create a `Rectangle` class initialized with `(width, height)`, having `.area()` and `.perimeter()` methods. Then write a helper `test_rectangle(w, h)` that instantiates `Rectangle(w, h)` and returns `[r.area(), r.perimeter()]`.',
        inputRequirements: 'Two numbers `w` and `h`.',
        expectedOutput: 'List `[area, perimeter]`.',
        example: { input: 'w=4, h=5', output: '[20, 18]', explanation: 'Area = 4*5=20, Perimeter = 2*(4+5)=18.' },
        constraints: ['Store width and height as instance variables using self.'],
        hints: [
          'Define `class Rectangle:` with `def __init__(self, width, height):`.',
          'Set `self.width = width` and `self.height = height`.',
          'Implement `area(self)` and `perimeter(self)`, then return `[r.area(), r.perimeter()]` in `test_rectangle`.'
        ],
        testCases: [
          { label: 'Normal rectangle', mode: 'function', args: [4, 5], inputDisplay: '4, 5', expected: [20, 18] },
          { label: 'Square (3x3)', mode: 'function', args: [3, 3], inputDisplay: '3, 3', expected: [9, 12] },
          { label: 'Zero width', mode: 'function', args: [0, 5], inputDisplay: '0, 5', expected: [0, 10] }
        ],
        starterCode: `class Rectangle:\n    # Write __init__, area, and perimeter\n    pass\n\ndef test_rectangle(w, h):\n    r = Rectangle(w, h)\n    return [r.area(), r.perimeter()]\n`,
        solutionCode: `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height\n    def perimeter(self):\n        return 2 * (self.width + self.height)\n\ndef test_rectangle(w, h):\n    r = Rectangle(w, h)\n    return [r.area(), r.perimeter()]\n`,
        solutionExplanation: '`self` binds `width` and `height` to each specific Rectangle instance so methods can read them.',
        relatedConcepts: ['Class', '__init__', 'self', 'Instance methods']
      },
      {
        id: 'py-m8-ex2',
        moduleId: 'py-m8',
        track: 'python',
        language: 'python',
        title: 'BankAccount Encapsulation',
        difficulty: 'Intermediate',
        fnName: 'run_account_ops',
        problemStatement: 'Create a `BankAccount` class with private/protected balance initialized to `initial_balance`. Implement `deposit(amount)` (ignore if `amount <= 0`), `withdraw(amount)` (only subtract if `0 < amount <= balance`), and `get_balance()`. Implement `run_account_ops(initial_balance, ops)` where `ops` is a list like `[["deposit", 100], ["withdraw", 40]]` and return final balance.',
        inputRequirements: 'Number `initial_balance` and list of operations `ops`.',
        expectedOutput: 'Final numeric balance.',
        example: { input: '100, [["deposit", 50], ["withdraw", 200], ["withdraw", 30]]', output: '120', explanation: '100 + 50 = 150; 200 rejected; 150 - 30 = 120.' },
        constraints: ['Reject negative deposits, negative withdrawals, and overdrafts.'],
        hints: [
          'Use `self.__balance = initial_balance` inside `__init__`.',
          'Guard `deposit`: `if amount > 0: self.__balance += amount`.',
          'Guard `withdraw`: `if 0 < amount <= self.__balance: self.__balance -= amount`.'
        ],
        testCases: [
          { label: 'Valid + rejected overdraft', mode: 'function', args: [100, [['deposit', 50], ['withdraw', 200], ['withdraw', 30]]], inputDisplay: '100, 3 ops', expected: 120 },
          { label: 'Negative deposit ignored', mode: 'function', args: [50, [['deposit', -20], ['withdraw', -10]]], inputDisplay: '50, negative ops', expected: 50 },
          { label: 'Zero balance edge', mode: 'function', args: [0, [['withdraw', 10]]], inputDisplay: '0, withdraw 10', expected: 0 }
        ],
        starterCode: `class BankAccount:\n    pass\n\ndef run_account_ops(initial_balance, ops):\n    acc = BankAccount(initial_balance)\n    for kind, amt in ops:\n        if kind == "deposit":\n            acc.deposit(amt)\n        elif kind == "withdraw":\n            acc.withdraw(amt)\n    return acc.get_balance()\n`,
        solutionCode: `class BankAccount:\n    def __init__(self, initial_balance=0):\n        self.__balance = initial_balance\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n    def withdraw(self, amount):\n        if 0 < amount <= self.__balance:\n            self.__balance -= amount\n    def get_balance(self):\n        return self.__balance\n\ndef run_account_ops(initial_balance, ops):\n    acc = BankAccount(initial_balance)\n    for kind, amt in ops:\n        if kind == "deposit":\n            acc.deposit(amt)\n        elif kind == "withdraw":\n            acc.withdraw(amt)\n    return acc.get_balance()\n`,
        solutionExplanation: 'Encapsulation hides `__balance` from direct external tampering and enforces validation rules inside `deposit` and `withdraw`.',
        relatedConcepts: ['Encapsulation', 'Validation in methods']
      },
      {
        id: 'py-m8-ex3',
        moduleId: 'py-m8',
        track: 'python',
        language: 'python',
        title: 'Inheritance & Polymorphism: Payroll',
        difficulty: 'Advanced',
        fnName: 'total_payroll',
        problemStatement: 'Create a base class `Staff(name, base_pay)` with `.pay()` returning `base_pay`, and a subclass `Manager(name, base_pay, bonus)` inheriting from `Staff` whose `.pay()` returns `base_pay + bonus`. Write `total_payroll(records)` where each record is `{"role": "staff"|"manager", "name": str, "base": int, "bonus": int}` and returns the sum of `.pay()`.',
        inputRequirements: 'List of dicts `records`.',
        expectedOutput: 'Integer total pay.',
        example: { input: '[{"role":"staff","name":"A","base":30000,"bonus":0},{"role":"manager","name":"B","base":50000,"bonus":10000}]', output: '90000', explanation: '30000 + 60000 = 90000.' },
        constraints: ['Manager must use super().__init__(name, base_pay).'],
        hints: [
          'Define `class Staff:` with `__init__` and `pay(self)`.',
          'Define `class Manager(Staff):` calling `super().__init__(name, base_pay)` and storing `self.bonus = bonus`.',
          'Override `pay(self)` on `Manager` to return `super().pay() + self.bonus`.'
        ],
        testCases: [
          {
            label: 'Mixed staff & manager',
            mode: 'function',
            args: [[{ role: 'staff', name: 'A', base: 30000, bonus: 0 }, { role: 'manager', name: 'B', base: 50000, bonus: 10000 }]],
            inputDisplay: '1 staff + 1 manager',
            expected: 90000
          },
          { label: 'Empty payroll', mode: 'function', args: [[]], inputDisplay: '[]', expected: 0 }
        ],
        starterCode: `class Staff:\n    pass\n\nclass Manager(Staff):\n    pass\n\ndef total_payroll(records):\n    team = []\n    for r in records:\n        if r["role"] == "manager":\n            team.append(Manager(r["name"], r["base"], r.get("bonus", 0)))\n        else:\n            team.append(Staff(r["name"], r["base"]))\n    return sum(member.pay() for member in team)\n`,
        solutionCode: `class Staff:\n    def __init__(self, name, base_pay):\n        self.name = name\n        self.base_pay = base_pay\n    def pay(self):\n        return self.base_pay\n\nclass Manager(Staff):\n    def __init__(self, name, base_pay, bonus):\n        super().__init__(name, base_pay)\n        self.bonus = bonus\n    def pay(self):\n        return super().pay() + self.bonus\n\ndef total_payroll(records):\n    team = []\n    for r in records:\n        if r["role"] == "manager":\n            team.append(Manager(r["name"], r["base"], r.get("bonus", 0)))\n        else:\n            team.append(Staff(r["name"], r["base"]))\n    return sum(member.pay() for member in team)\n`,
        solutionExplanation: '`total_payroll` calls `.pay()` on every object without caring whether it is `Staff` or `Manager`—that is Polymorphism in action.',
        relatedConcepts: ['Inheritance', 'super()', 'Polymorphism']
      }
    ],
    mcqs: [
      {
        id: 'py-m8-q1',
        question: 'What is the purpose of `self` in a Python class method?',
        options: [
          'It is a keyword for static methods',
          'It refers to the current instance (object) calling the method',
          'It refers to the parent class only',
          'It deletes the object from memory'
        ],
        correctIndex: 1,
        explanation: 'Python automatically passes the calling object as the first argument (`self`) so methods can read and update that object’s attributes.'
      },
      {
        id: 'py-m8-q2',
        question: 'Which OOP concept is demonstrated when a `Dog` class and `Cat` class both define their own `.speak()` method?',
        options: ['Encapsulation', 'Polymorphism', 'Compilation', 'Recursion'],
        correctIndex: 1,
        explanation: 'Polymorphism ("many forms") allows different classes to expose the same interface/method name with class-specific behavior.'
      },
      {
        id: 'py-m8-q3',
        question: 'What is `__init__` in Python?',
        options: ['A destructor', 'The constructor method called automatically when creating an object', 'A loop counter', 'A module importer'],
        correctIndex: 1,
        explanation: '`__init__` initializes a newly created object’s attributes immediately after instantiation.'
      }
    ],
    assessment: {
      title: 'Module 8 Assessment: Object-Oriented Programming',
      passingPct: 70,
      codingExerciseId: 'py-m8-ex3'
    }
  },

  {
    id: 'py-m9',
    number: 9,
    track: 'python',
    title: 'Module 9: Advanced Python Fundamentals',
    subtitle: 'Exceptions (try/except/finally), File Handling, Modules, Comprehensions, Generators & Decorators',
    topics: [
      'Exception handling', 'try, except, finally', 'File handling',
      'Modules', 'Packages', 'List comprehensions', 'Iterators and generators', 'Basic decorators'
    ],
    explanation: [
      {
        heading: '1. Exception Handling (try / except / finally)',
        body: 'Runtime errors (like dividing by zero or converting `"abc"` with `int()`) are called **exceptions**. Instead of crashing, wrap risky code in `try:` and handle specific errors in `except ValueError:`. Code in `finally:` ALWAYS runs (whether an error happened or not)—ideal for closing files or database connections.',
        code: `try:
    num = int("abc")
except ValueError:
    print("Please enter a valid number")
finally:
    print("Cleanup complete")`
      },
      {
        heading: '2. File Handling & Modules / Packages',
        body: 'Always open files with `with open("notes.txt", "r") as f:` (the `with` context manager closes the file automatically even if an error occurs). Modes: `"r"` read, `"w"` write/overwrite, `"a"` append. A **module** is any `.py` file you import (`import math`); a **package** is a folder of modules.',
        code: `# Writing and reading cleanly (works in Pyodide virtual filesystem too!)
with open("/tmp/sample.txt", "w") as f:
    f.write("Line 1\\nLine 2")
with open("/tmp/sample.txt", "r") as f:
    lines = f.read().splitlines()`
      },
      {
        heading: '3. List Comprehensions, Generators & Basic Decorators',
        body: '• **List comprehension**: concise syntax to build a list: `[x * x for x in nums if x > 0]`.\n• **Generator (`yield`)**: produces items lazily one at a time without storing the whole sequence in RAM.\n• **Decorator (`@wrapper`)**: a function that wraps another function to add behavior (like logging or timing) without editing the original function.',
        code: `squares = [x * x for x in range(1, 5)]   # [1, 4, 9, 16]

def countdown(n):
    while n > 0:
        yield n
        n -= 1`
      }
    ],
    syntaxExamples: [
      { title: 'List Comprehension with Filter', code: `evens = [x for x in range(10) if x % 2 == 0]`, note: 'Equivalent to a for loop + if + append.' },
      { title: 'Generator Expression', code: `total = sum(x * x for x in range(1000))`, note: 'Parentheses create a memory-efficient generator instead of a list.' },
      { title: 'Basic Decorator', code: `def log_call(fn):\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return wrapper`, note: 'Functions are first-class objects in Python and can be passed/returned.' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Safe Integer Parser',
        problem: 'Parse a list of raw strings into integers, skipping invalid strings safely.',
        code: `def parse_ints(items):\n    out = []\n    for s in items:\n        try:\n            out.append(int(s))\n        except ValueError:\n            continue\n    return out\nprint(parse_ints(["10", "abc", "-3", "4.5"]))`,
        trace: '"10" -> 10; "abc" -> ValueError skipped; "-3" -> -3; "4.5" -> ValueError skipped.',
        output: '[10, -3]'
      },
      {
        title: 'Worked Example 2: Fibonacci Generator',
        problem: 'Yield first n Fibonacci numbers lazily.',
        code: `def fib_gen(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\nprint(list(fib_gen(6)))`,
        trace: '`yield a` pauses the function and resumes on the next `next()` call.',
        output: '[0, 1, 1, 2, 3, 5]'
      },
      {
        title: 'Worked Example 3: Uppercase Decorator',
        problem: 'Decorate a greeting function to automatically uppercase its string return.',
        code: `def make_upper(fn):\n    def wrapper(*args):\n        return str(fn(*args)).upper()\n    return wrapper\n\n@make_upper\ndef greet(name):\n    return f"hello {name}"\n\nprint(greet("bca"))`,
        trace: '@make_upper replaces greet with wrapper, which calls original greet("bca") and uppercases the result.',
        output: 'HELLO BCA'
      }
    ],
    exercises: [
      {
        id: 'py-m9-ex1',
        moduleId: 'py-m9',
        track: 'python',
        language: 'python',
        title: 'Safe Division with try/except',
        difficulty: 'Beginner',
        fnName: 'safe_divide',
        problemStatement: 'Write `safe_divide(a, b)` that converts `a` and `b` to floats and returns `round(a / b, 2)`. If `b` is zero return `"Cannot divide by zero"`. If `a` or `b` cannot be converted to a number, return `"Invalid input"`.',
        inputRequirements: 'Two values `a` and `b` (int, float, or string).',
        expectedOutput: 'Float rounded to 2 decimals, or an error string.',
        example: { input: '"10", "4"', output: '2.5', explanation: '10 / 4 = 2.5.' },
        constraints: ['Must handle ZeroDivisionError and ValueError/TypeError.'],
        hints: [
          'Convert inside `try:` with `float(a) / float(b)`.',
          'Catch `(ValueError, TypeError)` and return `"Invalid input"`.',
          'Catch `ZeroDivisionError` and return `"Cannot divide by zero"`.'
        ],
        testCases: [
          { label: 'Normal division', mode: 'function', args: [10, 4], inputDisplay: '10, 4', expected: 2.5 },
          { label: 'Numeric strings', mode: 'function', args: ['9', '3'], inputDisplay: '"9", "3"', expected: 3.0 },
          { label: 'Zero divisor', mode: 'function', args: [10, 0], inputDisplay: '10, 0', expected: 'Cannot divide by zero' },
          { label: 'Non-numeric string', mode: 'function', args: ['abc', 2], inputDisplay: '"abc", 2', expected: 'Invalid input' }
        ],
        starterCode: `def safe_divide(a, b):\n    pass\n`,
        solutionCode: `def safe_divide(a, b):\n    try:\n        return round(float(a) / float(b), 2)\n    except ZeroDivisionError:\n        return "Cannot divide by zero"\n    except (ValueError, TypeError):\n        return "Invalid input"\n`,
        solutionExplanation: 'Catching specific exceptions avoids masking unexpected bugs and gives accurate user feedback.',
        relatedConcepts: ['try / except', 'ZeroDivisionError', 'ValueError']
      },
      {
        id: 'py-m9-ex2',
        moduleId: 'py-m9',
        track: 'python',
        language: 'python',
        title: 'List Comprehension: Filter & Transform',
        difficulty: 'Intermediate',
        fnName: 'clean_positive_squares',
        problemStatement: 'Using a list comprehension, write `clean_positive_squares(nums)` that squares only strictly positive numbers (`> 0`) from `nums` and returns them in order.',
        inputRequirements: 'List of integers `nums` (may contain negatives, zeros, empty).',
        expectedOutput: 'List of squares of positive numbers.',
        example: { input: '[-3, 0, 2, 5, -1]', output: '[4, 25]', explanation: 'Only 2 and 5 are > 0.' },
        constraints: ['Handle empty list [].'],
        hints: [
          'Pattern: `[expression for x in nums if condition]`.',
          'Use `[x * x for x in nums if x > 0]`.'
        ],
        testCases: [
          { label: 'Mixed numbers', mode: 'function', args: [[-3, 0, 2, 5, -1]], inputDisplay: '[-3, 0, 2, 5, -1]', expected: [4, 25] },
          { label: 'No positives', mode: 'function', args: [[-4, 0, -1]], inputDisplay: '[-4, 0, -1]', expected: [] },
          { label: 'Empty list', mode: 'function', args: [[]], inputDisplay: '[]', expected: [] }
        ],
        starterCode: `def clean_positive_squares(nums):\n    pass\n`,
        solutionCode: `def clean_positive_squares(nums):\n    return [x * x for x in nums if x > 0]\n`,
        solutionExplanation: 'List comprehensions combine mapping (`x * x`) and filtering (`if x > 0`) in one readable expression.',
        relatedConcepts: ['List comprehensions', 'Filtering']
      },
      {
        id: 'py-m9-ex3',
        moduleId: 'py-m9',
        track: 'python',
        language: 'python',
        title: 'Generator Function: Even Range',
        difficulty: 'Advanced',
        fnName: 'collect_even_gen',
        problemStatement: 'Write a generator function `even_generator(limit)` using `yield` that yields all even integers from `0` up to `limit` (inclusive). Keep `collect_even_gen(limit)` returning `list(even_generator(limit))`.',
        inputRequirements: 'Integer `limit`.',
        expectedOutput: 'List of even numbers `0..limit` (or `[]` if `limit < 0`).',
        example: { input: 'limit = 6', output: '[0, 2, 4, 6]', explanation: 'Yields 0, 2, 4, 6 lazily.' },
        constraints: ['Must use `yield` inside `even_generator`.'],
        hints: [
          'If `limit < 0`, return without yielding anything.',
          'Loop `for n in range(0, limit + 1, 2): yield n`.'
        ],
        testCases: [
          { label: 'Even limit (6)', mode: 'function', args: [6], inputDisplay: '6', expected: [0, 2, 4, 6] },
          { label: 'Zero limit (0)', mode: 'function', args: [0], inputDisplay: '0', expected: [0] },
          { label: 'Negative limit (-3)', mode: 'function', args: [-3], inputDisplay: '-3', expected: [] }
        ],
        starterCode: `def even_generator(limit):\n    # Use yield here\n    pass\n\ndef collect_even_gen(limit):\n    return list(even_generator(limit))\n`,
        solutionCode: `def even_generator(limit):\n    if limit < 0:\n        return\n    for n in range(0, limit + 1, 2):\n        yield n\n\ndef collect_even_gen(limit):\n    return list(even_generator(limit))\n`,
        solutionExplanation: 'Using `yield` turns `even_generator` into a generator function that computes each number on demand instead of storing all values at once.',
        relatedConcepts: ['Generators', 'yield', 'Iterators']
      }
    ],
    mcqs: [
      {
        id: 'py-m9-q1',
        question: 'When does the `finally` block execute in a `try / except / finally` statement?',
        options: ['Only when an exception occurs', 'Only when no exception occurs', 'Always, whether an exception occurred or not', 'Only if return is not called'],
        correctIndex: 2,
        explanation: '`finally` is guaranteed to run for cleanup tasks regardless of whether `try` succeeded or raised an exception.'
      },
      {
        id: 'py-m9-q2',
        question: 'Why is `with open("data.txt") as f:` preferred over `f = open("data.txt")`?',
        options: ['It reads faster', 'It automatically closes the file when exiting the block', 'It encrypts the file', 'It creates a backup copy'],
        correctIndex: 1,
        explanation: 'The `with` statement uses a context manager to ensure `f.close()` is called automatically, even if an error occurs mid-read.'
      },
      {
        id: 'py-m9-q3',
        question: 'What makes a Python function a generator?',
        options: ['Using `return []`', 'Using the `yield` keyword', 'Using `@generator`', 'Using `async def`'],
        correctIndex: 1,
        explanation: 'Any function containing `yield` returns a generator iterator when called.'
      }
    ],
    assessment: {
      title: 'Module 9 Assessment: Advanced Python',
      passingPct: 70,
      codingExerciseId: 'py-m9-ex3'
    }
  },

  {
    id: 'py-m10',
    number: 10,
    track: 'python',
    title: 'Module 10: Python Interview Practice',
    subtitle: 'Output Prediction, Debugging, Code Correction, Edge Cases & Timed Challenges',
    topics: [
      'Common Python MCQs', 'Output prediction', 'Debugging',
      'Code correction', 'Coding challenges', 'Edge-case testing', 'Time-limited assessments'
    ],
    explanation: [
      {
        heading: '1. How Technical Rounds Test Python',
        body: 'Entry-level Full Stack assessments test three distinct skills:\n1) **Output Prediction**: Can you trace mutable vs immutable objects (`a = b` vs `a = b[:]` or default mutable arguments)?\n2) **Debugging & Code Correction**: Can you spot off-by-one loop bugs (`range(len(arr))` vs `range(len(arr)-1)`), missing base cases, or wrong equality checks?\n3) **Edge-Case Coding**: Does your solution survive empty inputs `[]`/`""`, `0`, negatives, and duplicates?',
        code: `# Classic output-prediction trap:
a = [1, 2, 3]
b = a          # b points to the SAME list!
b.append(4)
print(a)       # [1, 2, 3, 4]`
      },
      {
        heading: '2. Systematic Debugging Checklist',
        body: 'When a test fails, check in this exact order:\n• Did I handle empty input (`[]`, `""`, `0`)?\n• Is my loop stopping 1 element too early or too late (off-by-one)?\n• Did I accidentally overwrite a variable inside the loop?\n• Am I returning a value (`return`) instead of only printing (`print`)?'
      }
    ],
    syntaxExamples: [
      { title: 'List Aliasing vs Copying', code: `a = [1, 2]\nb = a.copy()  # independent copy\nb.append(3)\nprint(a)      # still [1, 2]`, note: 'Always copy before mutating if caller expects original preserved.' },
      { title: 'is vs ==', code: `x = [1, 2]\ny = [1, 2]\nprint(x == y)  # True (same value)\nprint(x is y)  # False (different objects in memory)`, note: 'Use == for values; use `is` only for `None` (`if x is None:`).' },
      { title: 'Edge-Case Guard Template', code: `def solve(nums):\n    if not nums:\n        return None`, note: 'Handles empty list safely before indexing nums[0].' }
    ],
    workedExamples: [
      {
        title: 'Worked Example 1: Debugging an Off-by-One Palindrome Bug',
        problem: 'Buggy code checks `for i in range(len(s)):` and compares `s[i] != s[len(s) - i]` -> IndexError!',
        code: `# Fixed version:\ndef is_pal(s):\n    n = len(s)\n    for i in range(n // 2):\n        if s[i] != s[n - 1 - i]:\n            return False\n    return True\nprint(is_pal("radar"))`,
        trace: 'Last valid index is `n - 1`, not `n`. Subtracting `i` gives `n - 1 - i`.',
        output: 'True'
      },
      {
        title: 'Worked Example 2: Tracing Mutable Default Argument',
        problem: 'Predict output of calling `append_val(1)` then `append_val(2)`.',
        code: `def append_val(v, box=[]):\n    box.append(v)\n    return box\nprint(append_val(1))\nprint(append_val(2))`,
        trace: 'The default list `box` is created ONCE at function definition, so the second call sees `[1, 2]`.',
        output: '[1]\n[1, 2]'
      },
      {
        title: 'Worked Example 3: Merging Sorted Lists',
        problem: 'Combine two sorted lists into one sorted list in O(n + m) time.',
        code: `def merge_sorted(a, b):\n    i = j = 0\n    out = []\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            out.append(a[i]); i += 1\n        else:\n            out.append(b[j]); j += 1\n    out.extend(a[i:])\n    out.extend(b[j:])\n    return out\nprint(merge_sorted([1, 4], [2, 3, 5]))`,
        trace: 'Two pointers advance through `a` and `b`, then leftover elements are appended.',
        output: '[1, 2, 3, 4, 5]'
      }
    ],
    exercises: [
      {
        id: 'py-m10-ex1',
        moduleId: 'py-m10',
        track: 'python',
        language: 'python',
        title: 'Debug & Fix: Find Missing Number (0..n)',
        difficulty: 'Beginner',
        fnName: 'find_missing',
        problemStatement: 'The starter code tries to find the missing number from `0..n` in a list of length `n`, but it has two bugs (wrong range sum and mutating/crash on empty). Fix `find_missing(nums)` so it works for all valid inputs including `[0]` and `[]`.',
        inputRequirements: 'List `nums` of `n` distinct integers chosen from `0..n`.',
        expectedOutput: 'The single missing integer.',
        example: { input: '[3, 0, 1]', output: '2', explanation: 'Numbers 0..3 sum to 6; present sum is 4; missing is 2.' },
        constraints: ['Handle empty list [] -> missing is 0.', 'Handle [0] -> missing is 1.'],
        hints: [
          'For length `n = len(nums)`, numbers go from `0` to `n` inclusive.',
          'Expected sum of `0..n` is `n * (n + 1) // 2`.',
          'Return `expected_sum - sum(nums)`.'
        ],
        testCases: [
          { label: 'Missing middle ([3, 0, 1])', mode: 'function', args: [[3, 0, 1]], inputDisplay: '[3, 0, 1]', expected: 2 },
          { label: 'Missing 0 ([1, 2])', mode: 'function', args: [[1, 2]], inputDisplay: '[1, 2]', expected: 0 },
          { label: 'Single item ([0])', mode: 'function', args: [[0]], inputDisplay: '[0]', expected: 1 },
          { label: 'Empty ([])', mode: 'function', args: [[]], inputDisplay: '[]', expected: 0 }
        ],
        starterCode: `def find_missing(nums):\n    # BUGGY CODE - fix the formula!\n    n = len(nums)\n    expected = n * (n - 1) // 2\n    return expected - sum(nums)\n`,
        solutionCode: `def find_missing(nums):\n    n = len(nums)\n    expected = n * (n + 1) // 2\n    return expected - sum(nums)\n`,
        solutionExplanation: 'Sum of `0..n` is `n * (n + 1) // 2`, not `n * (n - 1) // 2`. That works cleanly even for `n = 0` (`0 - 0 = 0`).',
        relatedConcepts: ['Debugging', 'Math formula', 'Edge cases']
      },
      {
        id: 'py-m10-ex2',
        moduleId: 'py-m10',
        track: 'python',
        language: 'python',
        title: 'First Non-Repeating Character',
        difficulty: 'Intermediate',
        fnName: 'first_unique_char',
        problemStatement: 'Write `first_unique_char(s)` that returns the index of the first character in string `s` that appears only once. If no unique character exists (or `s` is empty), return `-1`.',
        inputRequirements: 'String `s`.',
        expectedOutput: 'Zero-based integer index or `-1`.',
        example: { input: '"interview"', output: '1', explanation: '"i" appears twice, "n" appears once at index 1.' },
        constraints: ['Run in O(n) time using frequency counting.'],
        hints: [
          'First pass: count every character in a dict `freq`.',
          'Second pass: loop `for idx, ch in enumerate(s):` and return `idx` as soon as `freq[ch] == 1`.',
          'Return `-1` after the loop if none found.'
        ],
        testCases: [
          { label: 'Normal ("interview")', mode: 'function', args: ['interview'], inputDisplay: '"interview"', expected: 1 },
          { label: 'All repeated ("aabb")', mode: 'function', args: ['aabb'], inputDisplay: '"aabb"', expected: -1 },
          { label: 'Empty string', mode: 'function', args: [''], inputDisplay: '""', expected: -1 },
          { label: 'Single char ("z")', mode: 'function', args: ['z'], inputDisplay: '"z"', expected: 0, hidden: true }
        ],
        starterCode: `def first_unique_char(s):\n    pass\n`,
        solutionCode: `def first_unique_char(s):\n    freq = {}\n    for ch in s:\n        freq[ch] = freq.get(ch, 0) + 1\n    for idx, ch in enumerate(s):\n        if freq[ch] == 1:\n            return idx\n    return -1\n`,
        solutionExplanation: 'Two linear passes (count frequencies, then scan in original string order) solve this in O(n) time.',
        relatedConcepts: ['Frequency counting', 'enumerate()', 'O(n) algorithm']
      },
      {
        id: 'py-m10-ex3',
        moduleId: 'py-m10',
        track: 'python',
        language: 'python',
        title: 'Valid Parentheses Stack Challenge',
        difficulty: 'Advanced',
        fnName: 'is_valid_brackets',
        problemStatement: 'Write `is_valid_brackets(s)` returning `True` if a string containing only `()`, `{}`, `[]` is validly balanced and properly nested, and `False` otherwise. Empty string `""` is valid (`True`).',
        inputRequirements: 'String `s` of bracket characters.',
        expectedOutput: 'Boolean `True` or `False`.',
        example: { input: '"{[()]}"', output: 'True', explanation: 'Every opening bracket closes in reverse order.' },
        constraints: ['Handle odd lengths, unmatched closers like ")", and unclosed openers like "(".'],
        hints: [
          'Use a Python list as a **stack** (`.append()` to push, `.pop()` to pop).',
          'Create a map `pairs = {")": "(", "}": "{", "]": "["}`.',
          'On a closing bracket, check stack is non-empty AND `stack.pop() == pairs[ch]`. At the end, return `len(stack) == 0`.'
        ],
        testCases: [
          { label: 'Nested valid', mode: 'function', args: ['{[()]}'], inputDisplay: '"{[()]}"', expected: true },
          { label: 'Mismatched order', mode: 'function', args: ['([)]'], inputDisplay: '"([)]"', expected: false },
          { label: 'Closing only', mode: 'function', args: [']'], inputDisplay: '"]"', expected: false },
          { label: 'Unclosed opener', mode: 'function', args: ['(('], inputDisplay: '"(("', expected: false },
          { label: 'Empty string', mode: 'function', args: [''], inputDisplay: '""', expected: true, hidden: true }
        ],
        starterCode: `def is_valid_brackets(s):\n    pass\n`,
        solutionCode: `def is_valid_brackets(s):\n    stack = []\n    pairs = {")": "(", "}": "{", "]": "["}\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return len(stack) == 0\n`,
        solutionExplanation: 'A stack naturally matches the most recently opened bracket first (LIFO). Checking `len(stack) == 0` catches leftover unclosed brackets.',
        relatedConcepts: ['Stack', 'Dictionary mapping', 'Interview classic']
      }
    ],
    mcqs: [
      {
        id: 'py-m10-q1',
        question: 'What is the output of:\n`a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))`',
        options: ['3', '4', 'Error', 'None'],
        correctIndex: 1,
        explanation: '`b = a` copies the reference, not the list. Both `a` and `b` point to the same list object, so `len(a)` becomes `4`.'
      },
      {
        id: 'py-m10-q2',
        question: 'Which statement prints `True`?',
        options: ['[1, 2] is [1, 2]', '[1, 2] == [1, 2]', '1 == "1"', 'bool("False") == False'],
        correctIndex: 1,
        explanation: '`==` checks value equality (`True`). `is` checks memory identity (`False` for two separate list literals). Also note `bool("False")` is `True` because any non-empty string is truthy!'
      },
      {
        id: 'py-m10-q3',
        question: 'What does `bool("")` and `bool([])` evaluate to?',
        options: ['Both True', 'Both False', 'True and False', 'Error'],
        correctIndex: 1,
        explanation: 'Empty sequences (`""`, `[]`, `{}`, `()`) and `0` / `None` are falsy in Python.'
      }
    ],
    assessment: {
      title: 'Module 10 Final Python Interview Readiness Assessment',
      passingPct: 70,
      codingExerciseId: 'py-m10-ex3'
    }
  }
];
