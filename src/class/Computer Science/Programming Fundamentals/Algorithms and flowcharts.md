# Algorithms and flowcharts

**Subject:** Computer Science  
**Chapter:** Programming Fundamentals  
**Core Concept:** An algorithm is a finite, unambiguous step-by-step procedure to solve a problem. A flowchart visualizes that logic using standard symbols (oval, parallelogram, rectangle, diamond).

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Algorithms and flowcharts" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Algorithms and flowcharts** from **Programming Fundamentals** in **Computer Science**.  
Writing code without an algorithm is like building a house without a blueprint—you'll get lost in syntax before solving the problem.
By the end of this lesson, you'll have a clear mental model and a concrete coding/trace example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept Breakdown (0:45 - 2:30)`): Standard flowchart symbols (Oval for Start/Stop, Parallelogram for Input/Output, Rectangle for Process, Diamond for Decision) and good algorithm properties.]**

![Algorithms and flowcharts](assets/algorithms_flowcharts.svg)

1. **Properties of a Good Algorithm:** Input, Output, Definiteness (clear steps), Finiteness (must terminate), Effectiveness.
2. **Flowchart Symbols:**
   - **Oval:** Start / Stop.
   - **Parallelogram:** Input / Output.
   - **Rectangle:** Process / Calculation.
   - **Diamond:** Decision (`Yes`/`No` branches).

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step code & trace animation]**

**Worked Example:** Write an algorithm to find the **largest of three numbers** `a`, `b`, `c`:
```text
1. Start
2. Input a, b, c
3. If a >= b and a >= c:
       max = a
   Else if b >= c:
       max = b
   Else:
       max = c
4. Print max
5. Stop
```

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the output]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Writing an algorithm with an infinite loop (violates **finiteness**).
- **Pitfall 2:** Using a rectangle instead of a diamond for `if` conditions in a flowchart.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** Which flowchart symbol is used for `input("Enter age: ")`?  
**Answer:** **Parallelogram** (Input/Output).

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Design the algorithm first, verify it terminates, then translate it into code."
