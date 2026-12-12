# Conditional statements

**Subject:** Computer Science  
**Chapter:** Python Programming  
**Core Concept:** Conditional statements (`if`, `elif`, `else`) execute different code blocks based on boolean expressions (`True`/`False`).

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Conditional statements" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Conditional statements** from **Python Programming** in **Computer Science**.  
Conditionals give your program a brain—letting it choose different paths based on the data.
By the end of this lesson, you'll have a clear mental model and a concrete coding/trace example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept Breakdown (0:45 - 2:30)`): Control flow diagram for Python if / elif / else branching with True/False paths and 4-space indentation rule.]**

![Conditional statements](assets/conditional_statements.svg)

1. **Syntax:**
   ```python
   if condition1:
       # block 1
   elif condition2:
       # block 2
   else:
       # fallback
   ```
2. **Indentation:** Python uses 4 spaces to define blocks—consistent indentation is mandatory.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step code & trace animation]**

**Worked Example:** Grade a student's score `marks`:
```python
marks = 78
if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
elif marks >= 50:
    grade = "C"
else:
    grade = "F"
print(grade)
```
- **Trace:** `78 >= 90` is `False` $\to$ `78 >= 75` is `True` $\to$ `grade = "B"`, skips remaining `elif`/`else`.
- **Output:** `B`.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the output]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Using multiple `if` statements instead of `elif` when conditions overlap—that can trigger multiple branches.
- **Pitfall 2:** Forgetting the colon `:` at the end of `if`/`elif`/`else`.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** What does `if x % 2 == 0:` check?  
**Answer:** Whether `x` is an **even** integer.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Use `if / elif / else` for mutually exclusive branches, and mind your indentation."
