# Input, output, and debugging

**Subject:** Computer Science  
**Chapter:** Programming Fundamentals  
**Core Concept:** `input()` reads user input as a `str`, `print()` displays output, and debugging systematically eliminates Syntax, Runtime, and Logical errors.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Input, output, and debugging" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Input, output, and debugging** from **Programming Fundamentals** in **Computer Science**.  
Every programmer spends more time debugging than typing—learning to read tracebacks turns frustration into detective work.
By the end of this lesson, you'll have a clear mental model and a concrete coding/trace example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept Breakdown (0:45 - 2:30)`): Python input()/print() overview and comparison of Syntax, Runtime, and Logical errors.]**

![Input, output, and debugging](assets/input_output_debugging.svg)

1. **I/O in Python:**
   - `name = input("Name: ")` $\to$ always returns `str`. Convert numbers with `int(...)` or `float(...)`.
   - `print(f"Sum = {a + b}")` $\to$ clean f-string formatting.
2. **Three Error Types:**
   - **Syntax Error:** Invalid grammar (e.g., missing `:`). Caught before running.
   - **Runtime Error:** Crashes during execution (e.g., `ZeroDivisionError`, `ValueError`).
   - **Logical Error:** Runs without crashing, but gives the wrong answer.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step code & trace animation]**

**Worked Example:** Fix the bug in this code that tries to add two numbers:
```python
x = input("First: ")
y = input("Second: ")
print(x + y)   # User enters 4 and 5 -> prints "45"!
```
- **Diagnosis:** `input()` returns strings, so `+` concatenated `"4" + "5" = "45"` (Logical Error).
- **Fix:** Cast to `int`:
```python
x = int(input("First: "))
y = int(input("Second: "))
print(x + y)   # Prints 9
```

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the output]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Forgetting `int()` or `float()` around `input()` before doing arithmetic.
- **Pitfall 2:** Ignoring the line number in a Python Traceback—it points directly to where the crash happened.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** What type of error is `print(10 / 0)`?  
**Answer:** **Runtime Error** (`ZeroDivisionError`).

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Cast `input()` when reading numbers, and classify bugs as Syntax, Runtime, or Logical."
