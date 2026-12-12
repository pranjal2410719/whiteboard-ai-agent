# Variables, data types, and expressions

**Subject:** Computer Science  
**Chapter:** Programming Fundamentals  
**Core Concept:** Variables are named references to values in memory. Python supports core types (`int`, `float`, `str`, `bool`) and evaluates expressions using operator precedence (PEMDAS).

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Variables, data types, and expressions" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Variables, data types, and expressions** from **Programming Fundamentals** in **Computer Science**.  
In Python, `5 / 2` is `2.5`, but `5 // 2` is `2`—knowing your types and operators prevents subtle bugs!
By the end of this lesson, you'll have a clear mental model and a concrete coding/trace example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept Breakdown (0:45 - 2:30)`): Core Python data types (int, float, str, bool) and arithmetic operator precedence (PEMDAS: (), **, *, /, //, %, +, -).]**

![Variables, data types, and expressions](assets/variables_datatypes_expressions.svg)

1. **Core Data Types:** `int` (`42`), `float` (`3.14`), `str` (`"hello"`), `bool` (`True`/`False`).
2. **Arithmetic Operators:** `+`, `-`, `*`, `/` (float division), `//` (floor division), `%` (modulo/remainder), `**` (exponent).
3. **Precedence:** `()` $\to$ `**` $\to$ `*, /, //, %` $\to$ `+, -`.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step code & trace animation]**

**Worked Example:** Trace the output of this Python snippet:
```python
a = 10
b = 3
c = a // b + a % b * 2
print(type(c), c)
```
- **Step 1:** `a // b` = `10 // 3` = `3`.
- **Step 2:** `a % b` = `10 % 3` = `1`.
- **Step 3:** Multiplication before addition: `1 * 2` = `2`, then `3 + 2` = `5`.
- **Output:** `<class 'int'> 5`.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the output]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Confusing `=` (assignment) with `==` (equality comparison).
- **Pitfall 2:** Assuming `10 / 2` returns an `int`. In Python 3, `/` **always** returns a `float` (`5.0`).

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** What is the value of `2 ** 3 ** 2` in Python?  
**Answer:** `**` is right-associative, so `2 ** (3 ** 2) = 2 ** 9 = 512`.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Watch `/` vs `//`, `=` vs `==`, and operator precedence when tracing expressions."
