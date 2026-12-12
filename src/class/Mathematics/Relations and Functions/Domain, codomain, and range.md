# Domain, codomain, and range

**Subject:** Mathematics  
**Chapter:** Relations and Functions  
**Core Concept:** A function $f: A \to B$ assigns every element of $A$ (domain) to a unique element of $B$ (codomain). The range is the set of actual outputs $f(A) \subseteq B$.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Domain, codomain, and range" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Domain, codomain, and range** from **Relations and Functions** in **Mathematics**.  
Think of a function as a vending machine: every valid button (domain) must give exactly one snack (unique output).
By the end of this lesson, you'll have a clear mental model and a concrete worked example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`When distinguishing codomain from range`): Arrow mapping diagram showing Domain A, Codomain B, and Range f(A) ⊆ B]**

![Domain, codomain, and range](assets/domain-codomain-range.svg)

1. **Function Condition:** Every $x \in A$ has **one and only one** image $y \in B$.
2. **Three Key Sets:**
   - **Domain:** All valid inputs ($A$). Avoid division by zero and even roots of negative numbers.
   - **Codomain:** The target set ($B$).
   - **Range:** Actual outputs $\{f(x) : x \in A\} \subseteq B$.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step animation]**

**Worked Example:** Find the domain and range of $f(x) = \sqrt{9 - x^2}$.
- **Step 1 — Domain:** Expression under square root must be $\ge 0$:
  $$9 - x^2 \ge 0 \implies x^2 \le 9 \implies -3 \le x \le 3$$
  Domain $= [-3, 3]$.
- **Step 2 — Range:** Since $0 \le 9 - x^2 \le 9$ on $[-3, 3]$, taking the principal square root gives:
  $$0 \le \sqrt{9 - x^2} \le 3$$
  Range $= [0, 3]$.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the final result]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Confusing codomain with range. Range is always a **subset** of codomain, not necessarily all of it.
- **Pitfall 2:** Allowing $\sqrt{x^2} = x$ for negative $x$. Always remember $\sqrt{x^2} = |x| \ge 0$.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** Find the domain of $g(x) = \frac{1}{x - 4}$.  
**Answer:** Denominator $\neq 0 \implies x \neq 4$, so Domain $= \mathbb{R} - \{4\}$.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"For domain, ask 'what $x$ is allowed?'; for range, ask 'what $y$ can actually come out?'"
