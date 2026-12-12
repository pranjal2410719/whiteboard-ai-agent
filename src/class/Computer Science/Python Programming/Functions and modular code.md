# Functions and modular code

**Subject:** Computer Science  
**Chapter:** Python Programming  
**Core Concept:** Functions (`def`) bundle reusable logic with parameters and `return` values, keeping code modular, readable, and DRY (Don't Repeat Yourself).

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Functions and modular code" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Functions and modular code** from **Python Programming** in **Computer Science**.  
If you copy-paste the same 10 lines three times, put them in a function once and call it whenever you need!
By the end of this lesson, you'll have a clear mental model and a concrete coding/trace example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept Breakdown (0:45 - 2:30)`): Function definition vs. call anatomy (parameter vs. argument) and return vs. print() comparison.]**

![Functions and modular code](assets/functions_modular_code.svg)

1. **Defining & Calling:**
   ```python
   def area_circle(r):
       return 3.14 * r * r
   ```
2. **Parameters vs. Arguments:** `r` is the parameter in `def`; `5` in `area_circle(5)` is the argument.
3. **`return` vs. `print`:** `return` sends a value back to the caller; `print` only displays on screen (and returns `None`).

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step code & trace animation]**

**Worked Example:** Write and trace a function that returns the factorial of `n`:
```python
def factorial(n):
    res = 1
    for i in range(2, n + 1):
        res *= i
    return res

ans = factorial(4)
print(ans)
```
- **Trace:** `res` goes `1 -> 2 -> 6 -> 24`, returns `24` to `ans`.
- **Output:** `24`.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the output]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Using `print()` inside a function when you meant `return`—then `x = my_func()` stores `None`!
- **Pitfall 2:** Modifying a global variable inside a function without `global` (or better, passing/returning values).

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** What is printed by:
```python
def f(x, y=2):
    return x * y
print(f(5))
```
**Answer:** `10` (uses default argument `y=2`).

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Functions take inputs (parameters), do one job cleanly, and `return` the result."
