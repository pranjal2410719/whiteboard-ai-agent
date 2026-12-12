# Loops and iteration

**Subject:** Computer Science  
**Chapter:** Python Programming  
**Core Concept:** Loops repeat code: `for` iterates over a sequence (like `range(n)`), while `while` repeats as long as a condition stays `True`. `break` exits early; `continue` skips to the next iteration.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Loops and iteration" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Loops and iteration** from **Python Programming** in **Computer Science**.  
Instead of writing `print` 100 times, a 2-line loop does it in milliseconds.
By the end of this lesson, you'll have a clear mental model and a concrete coding/trace example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept Breakdown (0:45 - 2:30)`): Comparison of for loops (range) and while loops (condition-based) plus break and continue control statements.]**

![Loops and iteration](assets/loops_iteration.svg)

1. **`for` Loop:** `for i in range(1, 6):` runs for `i = 1, 2, 3, 4, 5` (stops before `6`).
2. **`while` Loop:** Repeats while condition is `True`—must update loop variable to avoid infinite loops.
3. **Loop Control:** `break` (exit loop), `continue` (skip current iteration).

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step code & trace animation]**

**Worked Example:** Compute the sum of `1` to `4` using a `for` loop and trace it:
```python
total = 0
for i in range(1, 5):
    total += i
print(total)
```
- **Trace Table:**
  - `i = 1`: `total = 0 + 1 = 1`
  - `i = 2`: `total = 1 + 2 = 3`
  - `i = 3`: `total = 3 + 3 = 6`
  - `i = 4`: `total = 6 + 4 = 10`
- **Output:** `10`.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the output]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Off-by-one errors with `range(a, b)`—`b` is **excluded**.
- **Pitfall 2:** Forgetting to increment the counter in a `while` loop, causing an infinite loop.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** What numbers does `range(2, 10, 3)` generate?  
**Answer:** `2, 5, 8`.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Use `for` when you know the sequence/count, `while` when you loop until a condition changes."
