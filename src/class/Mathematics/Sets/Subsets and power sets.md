# Subsets and power sets

**Subject:** Mathematics  
**Chapter:** Sets  
**Core Concept:** Set $A$ is a subset of $B$ ($A \subseteq B$) if every element of $A$ is in $B$. The power set $\mathcal{P}(A)$ is the set of all subsets of $A$, and has $2^n$ elements when $|A| = n$.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Subsets and power sets" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Subsets and power sets** from **Sets** in **Mathematics**.  
If you have 3 toppings for a pizza, how many different combinations—including plain—can you order? Exactly $2^3 = 8$, the size of the power set!
By the end of this lesson, you'll have a clear mental model and a concrete worked example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`When explaining subsets and counting elements in P(A)`): Nested Venn diagram for A ⊆ B and Power Set lattice for 2^n subsets]**

![Subsets and power sets](assets/subsets-and-power-sets.svg)

1. **Subset ($A \subseteq B$):** $\forall x \in A, x \in B$.
   - The empty set $\emptyset$ is a subset of every set.
   - Every set is a subset of itself ($A \subseteq A$).
2. **Proper Subset ($A \subset B$):** $A \subseteq B$ and $A \neq B$.
3. **Power Set $\mathcal{P}(A)$:** Set of all subsets of $A$. If $n(A) = m$, then $n(\mathcal{P}(A)) = 2^m$.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step animation]**

**Worked Example:** Find the power set $\mathcal{P}(A)$ for $A = \{1, 2, 3\}$ and verify its cardinality.
- **Step 1 — List subsets by size:**
  - Size 0: $\emptyset$
  - Size 1: $\{1\}, \{2\}, \{3\}$
  - Size 2: $\{1, 2\}, \{1, 3\}, \{2, 3\}$
  - Size 3: $\{1, 2, 3\}$
- **Step 2 — Form $\mathcal{P}(A)$:**
  $$\mathcal{P}(A) = \{\emptyset, \{1\}, \{2\}, \{3\}, \{1,2\}, \{1,3\}, \{2,3\}, \{1,2,3\}\}$$
- **Step 3 — Check count:** $2^3 = 8$ subsets.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the final result]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Confusing $\in$ (element of) with $\subseteq$ (subset of). For $A = \{1, 2\}$, $1 \in A$ is true, while $\{1\} \subseteq A$ is true.
- **Pitfall 2:** Forgetting $\emptyset$ when listing subsets of a set.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** How many proper subsets does a set with $4$ elements have?  
**Answer:** Total subsets $= 2^4 = 16$; excluding the set itself gives $16 - 1 = 15$ proper subsets.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Every set of size $n$ has $2^n$ subsets—don't forget $\emptyset$ and the set itself!"
