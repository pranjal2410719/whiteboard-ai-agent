# Number systems and data representation

**Subject:** Computer Science  
**Chapter:** Computer Systems  
**Core Concept:** Computers represent all data in binary (base 2). Numbers convert between Decimal (base 10), Binary (base 2), Octal (base 8), and Hexadecimal (base 16), while text uses ASCII/Unicode.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Number systems and data representation" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Number systems and data representation** from **Computer Systems** in **Computer Science**.  
Inside every chip, there are only two voltages—ON (`1`) and OFF (`0`)—yet they encode every number, photo, and song!
By the end of this lesson, you'll have a clear mental model and a concrete coding/trace example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept Breakdown & Worked Example (0:45 - 4:15)`): Comparison of Decimal (base 10), Binary (base 2), and Hexadecimal (base 16) with 25_10 = 11001_2 = 19_16 conversion and ASCII/Unicode summary.]**

![Number systems and data representation](assets/number_systems_representation.svg)

1. **Base Conversions:**
   - **Decimal $\to$ Binary:** Repeatedly divide by $2$ and read remainders bottom-to-top.
   - **Binary $\to$ Decimal:** Multiply each bit by $2^{\text{position}}$ and sum.
   - **Binary $\leftrightarrow$ Hex:** Group bits in fours ($2^4 = 16$), using `A=10` through `F=15`.
2. **Text Encoding:** **ASCII** (7/8-bit, English) and **Unicode/UTF-8** (all world scripts + emojis).

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step code & trace animation]**

**Worked Example:** Convert decimal $25_{10}$ to Binary and Hexadecimal.
- **Step 1 — Divide by 2:**
  - $25 \div 2 = 12$ R `1`
  - $12 \div 2 = 6$ R `0`
  - $6 \div 2 = 3$ R `0`
  - $3 \div 2 = 1$ R `1`
  - $1 \div 2 = 0$ R `1`
- **Step 2 — Read bottom-to-top:** $25_{10} = 11001_2$.
- **Step 3 — To Hex (pad to 4 bits):** `0001 1001` $\to$ `1` and `9` $\implies 19_{16}$.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the output]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Reading remainders top-to-bottom when converting Decimal $\to$ Binary. Always read **bottom-to-top** (MSB to LSB).
- **Pitfall 2:** Forgetting that Hex `A` is $10$, not $11$.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** Convert binary `101101` to Decimal.  
**Answer:** $1(32) + 0(16) + 1(8) + 1(4) + 0(2) + 1(1) = 45_{10}$.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Repeated division by 2 gives binary; powers of 2 bring it back to decimal."
