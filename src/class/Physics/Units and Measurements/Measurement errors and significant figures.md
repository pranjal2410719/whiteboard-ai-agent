# Measurement errors and significant figures

**Subject:** Physics  
**Chapter:** Units and Measurements  
**Core Concept:** Every measurement has uncertainty. Significant figures communicate precision, and error propagation rules tell us how uncertainties combine in calculations.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Measurement errors and significant figures" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Measurement errors and significant figures** from **Units and Measurements** in **Physics**.  
No ruler or stopwatch is infinitely precise—knowing how to report and combine uncertainty is what separates real science from guesswork.
By the end of this lesson, you'll have a clear mental model and a concrete worked example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept: distinguishing accuracy from precision and summarizing uncertainty.`): Target bullseye diagram illustrating accuracy vs. precision, alongside error propagation rules for addition and multiplication.]**

![Measurement errors and significant figures](assets/measurement_errors_and_sig_figs.svg)

1. **Significant Figures (SF):**
   - All non-zero digits are significant.
   - Zeros between non-zero digits are significant ($2005 \to 4$ SF).
   - Trailing zeros after a decimal point are significant ($2.50 \to 3$ SF); leading zeros are not ($0.0042 \to 2$ SF).
2. **Error Propagation:**
   - **Addition/Subtraction ($Z = A \pm B$):** Absolute errors add: $\Delta Z = \Delta A + \Delta B$.
   - **Multiplication/Division ($Z = A \times B$ or $A/B$):** Relative errors add: $\frac{\Delta Z}{Z} = \frac{\Delta A}{A} + \frac{\Delta B}{B}$.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step animation]**

**Worked Example:** A rectangle has length $l = (10.0 \pm 0.2)\text{ cm}$ and breadth $b = (5.0 \pm 0.1)\text{ cm}$. Find its area $A$ with error.
- **Step 1 — Nominal area:** $A = l \times b = 10.0 \times 5.0 = 50.0\text{ cm}^2$.
- **Step 2 — Relative error:**
  $$\frac{\Delta A}{A} = \frac{\Delta l}{l} + \frac{\Delta b}{b} = \frac{0.2}{10.0} + \frac{0.1}{5.0} = 0.02 + 0.02 = 0.04$$
- **Step 3 — Absolute error:** $\Delta A = 0.04 \times 50.0 = 2.0\text{ cm}^2$.
- **Result:** $A = (50 \pm 2)\text{ cm}^2$.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the final result]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Subtracting errors when subtracting quantities ($Z = A - B$). Errors **always add**—uncertainty never cancels out!
- **Pitfall 2:** Keeping too many digits from a calculator. Round multiplication/division results to the fewest significant figures of the inputs.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** If $x = a^2 b^3 / c$ and percentage errors in $a, b, c$ are $1\%, 2\%, 3\%$ respectively, find the maximum percentage error in $x$.  
**Answer:** $\%\Delta x = 2(1\%) + 3(2\%) + 1(3\%) = 2\% + 6\% + 3\% = 11\%$.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Remember: errors always add, and significant figures tell the honest story of your instrument's precision."
