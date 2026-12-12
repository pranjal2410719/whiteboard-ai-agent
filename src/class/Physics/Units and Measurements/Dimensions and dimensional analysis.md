# Dimensions and dimensional analysis

**Subject:** Physics  
**Chapter:** Units and Measurements  
**Core Concept:** Dimensions express how a physical quantity depends on the fundamental base quantities $[M]$, $[L]$, and $[T]$. Dimensional analysis checks equation consistency and derives relationships.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Dimensions and dimensional analysis" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Dimensions and dimensional analysis** from **Units and Measurements** in **Physics**.  
Before trusting any physics formula, you can test whether both sides actually measure the same kind of quantity.
By the end of this lesson, you'll have a clear mental model and a concrete worked example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept: expressing derived quantities in [M^a L^b T^c] and verifying equation homogeneity.`): Visual breakdown of dimensional formulas [M], [L], [T] and the Principle of Homogeneity for checking physical equations.]**

![Dimensions and dimensional analysis](assets/dimensions_and_dimensional_analysis.svg)

1. **Dimensional Formulae:**
   - Velocity: $[v] = [M^0 L^1 T^{-1}]$
   - Acceleration: $[a] = [M^0 L^1 T^{-2}]$
   - Force: $[F] = [M^1 L^1 T^{-2}]$
   - Energy / Work: $[E] = [M^1 L^2 T^{-2}]$
2. **Principle of Homogeneity:**
   - Only quantities with the **same dimensions** can be added, subtracted, or equated.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step animation]**

**Worked Example:** Check if $s = ut + \frac{1}{2}at^2$ is dimensionally consistent.
- **Step 1 — LHS:** $[s] = [L]$.
- **Step 2 — First term on RHS:** $[ut] = [L T^{-1}][T] = [L]$.
- **Step 3 — Second term on RHS:** $[\frac{1}{2}at^2] = [L T^{-2}][T^2] = [L]$ (the constant $\frac{1}{2}$ is dimensionless).
- **Conclusion:** Every term has dimension $[L]$, so the equation is dimensionally consistent.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the final result]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Assuming dimensional consistency guarantees a formula is 100% correct. It cannot detect missing dimensionless constants like $\frac{1}{2}$ or $\pi$.
- **Pitfall 2:** Trying to take $\sin(\theta)$ or $e^x$ where $\theta$ or $x$ has dimensions. Arguments of trig, log, and exponential functions must be dimensionless.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** Find the dimensions of the universal gravitational constant $G$ from $F = \frac{G m_1 m_2}{r^2}$.  
**Answer:** $[G] = \frac{[F][r^2]}{[m_1][m_2]} = \frac{[M L T^{-2}][L^2]}{[M^2]} = [M^{-1} L^3 T^{-2}]$.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Dimensional analysis is your built-in sanity check for every physics equation. Keep $[M]$, $[L]$, and $[T]$ handy!"
