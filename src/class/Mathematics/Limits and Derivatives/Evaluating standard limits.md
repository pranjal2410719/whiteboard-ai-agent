# Evaluating standard limits

**Subject:** Mathematics  
**Chapter:** Limits and Derivatives  
**Core Concept:** Indeterminate forms like $\frac{0}{0}$ are resolved using algebraic factoring, rationalization, or standard limits: $\lim_{x \to 0} \frac{\sin x}{x} = 1$ and $\lim_{x \to a} \frac{x^n - a^n}{x - a} = na^{n-1}$.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Evaluating standard limits" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Evaluating standard limits** from **Limits and Derivatives** in **Mathematics**.  
When direct substitution gives $\frac{0}{0}$, don't panic—that's just a signal to simplify or use a standard limit!
By the end of this lesson, you'll have a clear mental model and a concrete worked example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`When illustrating the standard trigonometric limit lim(x→0) sin(x)/x = 1`): Graph of sin(x)/x approaching 1 as x → 0]**

![Evaluating standard limits](assets/evaluating-standard-limits.svg)

1. **Standard Algebraic Limit:**
   $$\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n-1}$$
2. **Standard Trigonometric Limits ($x$ in radians):**
   $$\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to 0} \frac{\tan x}{x} = 1$$

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step animation]**

**Worked Example:** Evaluate $\lim_{x \to 0} \frac{\sin 5x}{3x}$.
- **Step 1 — Check form:** Direct substitution gives $\frac{0}{0}$.
- **Step 2 — Match $\frac{\sin u}{u}$:** Multiply and divide by $5$:
  $$\lim_{x \to 0} \frac{\sin 5x}{3x} = \frac{5}{3} \lim_{x \to 0} \frac{\sin 5x}{5x}$$
- **Step 3 — Apply standard limit:** As $x \to 0$, $5x \to 0$, so $\lim \frac{\sin 5x}{5x} = 1$.  
  Result $= \frac{5}{3}(1) = \frac{5}{3}$.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the final result]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Applying $\lim_{x \to 0} \frac{\sin x}{x} = 1$ when $x$ is in degrees. It holds **only** in radians.
- **Pitfall 2:** Canceling $\sin$ like a variable (e.g., $\frac{\sin 5x}{5x} \neq \sin$).

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** Evaluate $\lim_{x \to 2} \frac{x^5 - 32}{x - 2}$.  
**Answer:** Using $\lim_{x \to a} \frac{x^n - a^n}{x - a} = na^{n-1}$ with $a=2, n=5$: $5(2)^4 = 5 \times 16 = 80$.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Spot $\frac{0}{0}$, then factor, rationalize, or reshape into $\frac{\sin u}{u}$ or $\frac{x^n - a^n}{x - a}$."
