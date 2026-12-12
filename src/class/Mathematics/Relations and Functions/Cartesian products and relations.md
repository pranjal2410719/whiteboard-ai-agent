# Cartesian products and relations

**Subject:** Mathematics  
**Chapter:** Relations and Functions  
**Core Concept:** The Cartesian product $A \times B$ is the set of all ordered pairs $(a, b)$ with $a \in A, b \in B$. A relation $R$ from $A$ to $B$ is any subset of $A \times B$.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Cartesian products and relations" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Cartesian products and relations** from **Relations and Functions** in **Mathematics**.  
Ordered pairs matter: $(2, 5)$ and $(5, 2)$ are two completely different points on a graph!
By the end of this lesson, you'll have a clear mental model and a concrete worked example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`When introducing ordered pairs and relations as subsets of A × B`): A × B coordinate grid with highlighted relation R ⊆ A × B]**

![Cartesian products and relations](assets/cartesian-products-relations.svg)

1. **Cartesian Product:** $A \times B = \{(a, b) : a \in A,\; b \in B\}$.
   - If $n(A) = p$ and $n(B) = q$, then $n(A \times B) = pq$.
2. **Relation ($R$):** Any subset $R \subseteq A \times B$.
   - Total number of relations from $A$ to $B$ is $2^{pq}$.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step animation]**

**Worked Example:** Let $A = \{1, 2\}$ and $B = \{3, 4, 5\}$. Find $A \times B$ and list the relation $R = \{(a, b) \in A \times B : a + b \text{ is even}\}$.
- **Step 1 — $A \times B$:**
  $$\{(1,3), (1,4), (1,5), (2,3), (2,4), (2,5)\}$$
- **Step 2 — Filter for $a + b$ even:**
  - $1+3=4$ (even), $1+5=6$ (even), $2+4=6$ (even).
  - $R = \{(1, 3), (1, 5), (2, 4)\}$.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the final result]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Assuming $A \times B = B \times A$. They are equal only if $A = B$ (or one is empty).
- **Pitfall 2:** Writing $(a, b) = (b, a)$ when $a \neq b$.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** If $n(A) = 3$ and $n(B) = 2$, how many relations can be defined from $A$ to $B$?  
**Answer:** $n(A \times B) = 3 \times 2 = 6$, so total relations $= 2^6 = 64$.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"A relation is simply a subset of ordered pairs from $A \times B$."
