# Derivative as rate of change

**Subject:** Mathematics  
**Chapter:** Limits and Derivatives  
**Core Concept:** The derivative $f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$ measures the instantaneous rate of change of $f(x)$ and the slope of the tangent line at $x$.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Derivative as rate of change" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Derivative as rate of change** from **Limits and Derivatives** in **Mathematics**.  
Average rate of change is the slope between two points; the derivative zooms in until those two points merge into a single tangent!
By the end of this lesson, you'll have a clear mental model and a concrete worked example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`When connecting average rate of change to instantaneous rate of change`): Secant line PQ approaching tangent line at P as h → 0]**

![Derivative as rate of change](assets/derivative-as-rate-of-change.svg)

1. **First Principle:** $f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$.
2. **Core Differentiation Rules:**
   - Power Rule: $\frac{d}{dx}(x^n) = n x^{n-1}$.
   - Constant: $\frac{d}{dx}(c) = 0$.
   - Sum/Difference: $(f \pm g)' = f' \pm g'$.
   - Product Rule: $(fg)' = f'g + fg'$.
   - Quotient Rule: $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step animation]**

**Worked Example:** Differentiate $f(x) = 3x^4 - 5x + 7$ and find the slope of the tangent at $x = 1$.
- **Step 1 — Apply Power & Sum Rules:**
  $$f'(x) = 3(4x^3) - 5(1) + 0 = 12x^3 - 5$$
- **Step 2 — Evaluate at $x = 1$:**
  $$f'(1) = 12(1)^3 - 5 = 7$$

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the final result]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Differentiating a product as $(fg)' = f'g'$. Always use the Product Rule $f'g + fg'$.
- **Pitfall 2:** Forgetting that the derivative of a constant is $0$, not the constant itself.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** Find $\frac{dy}{dx}$ for $y = x^2 \sin x$.  
**Answer:** By Product Rule: $\frac{dy}{dx} = 2x\sin x + x^2\cos x$.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"The derivative is the instantaneous rate of change—master the Power, Product, and Quotient rules."
