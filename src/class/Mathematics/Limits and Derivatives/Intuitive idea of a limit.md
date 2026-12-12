# Intuitive idea of a limit

**Subject:** Mathematics  
**Chapter:** Limits and Derivatives  
**Core Concept:** The limit $\lim_{x \to a} f(x) = L$ describes the value $f(x)$ approaches as $x$ gets arbitrarily close to $a$ from both sides, regardless of $f(a)$ itself.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Intuitive idea of a limit" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Intuitive idea of a limit** from **Limits and Derivatives** in **Mathematics**.  
A limit doesn't ask what happens *at* $x = a$—it asks what happens *right next to* $x = a$ from the left and right!
By the end of this lesson, you'll have a clear mental model and a concrete worked example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`When explaining that limit depends on nearby values, not f(a)`): Graph with removable discontinuity (hole) showing LHL = RHL = L]**

![Intuitive idea of a limit](assets/intuitive-idea-of-limit.svg)

1. **Left-Hand Limit (LHL):** $\lim_{x \to a^-} f(x)$ (approaching from $x < a$).
2. **Right-Hand Limit (RHL):** $\lim_{x \to a^+} f(x)$ (approaching from $x > a$).
3. **Existence Criterion:** $\lim_{x \to a} f(x) = L$ exists **if and only if** $\text{LHL} = \text{RHL} = L$.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step animation]**

**Worked Example:** Does $\lim_{x \to 0} \frac{|x|}{x}$ exist?
- **Step 1 — LHL ($x < 0$):** $|x| = -x$, so $\frac{|x|}{x} = \frac{-x}{x} = -1 \implies \text{LHL} = -1$.
- **Step 2 — RHL ($x > 0$):** $|x| = x$, so $\frac{|x|}{x} = \frac{x}{x} = +1 \implies \text{RHL} = +1$.
- **Step 3 — Compare:** Since $\text{LHL} \neq \text{RHL}$ ($-1 \neq 1$), the limit **does not exist**.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the final result]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Assuming $\lim_{x \to a} f(x)$ doesn't exist just because $f(a)$ is undefined ($0/0$). A hole in a graph still has a limit!
- **Pitfall 2:** Checking only one side of $a$.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** Find $\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$.  
**Answer:** Factor: $\frac{(x-2)(x+2)}{x-2} = x + 2$ for $x \neq 2$, so the limit is $2 + 2 = 4$.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Always check LHL $=$ RHL; if both sides approach the same finite number, the limit exists."
