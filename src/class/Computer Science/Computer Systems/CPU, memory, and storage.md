# CPU, memory, and storage

**Subject:** Computer Science  
**Chapter:** Computer Systems  
**Core Concept:** The CPU (ALU + CU + Registers) executes instructions via Fetch-Decode-Execute. Primary memory (RAM/ROM) is fast and volatile/non-volatile, while secondary storage (SSD/HDD) holds data persistently.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "CPU, memory, and storage" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **CPU, memory, and storage** from **Computer Systems** in **Computer Science**.  
Why does your computer need both RAM and an SSD? RAM is your fast desk space; the SSD is your giant filing cabinet!
By the end of this lesson, you'll have a clear mental model and a concrete coding/trace example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept Breakdown (0:45 - 2:30)`): Diagram of CPU components (CU, ALU, Registers), Fetch-Decode-Execute cycle, Memory Hierarchy (Registers/Cache, RAM, SSD/HDD), and ROM.]**

![CPU, memory, and storage](assets/cpu_memory_storage.svg)

1. **CPU Components:**
   - **ALU (Arithmetic Logic Unit):** Performs math (`+`, `-`) and logic (`<`, `==`).
   - **CU (Control Unit):** Directs instruction flow.
   - **Registers:** Ultra-fast tiny storage inside the CPU.
2. **Memory Hierarchy (fastest $\to$ slowest):**
   Registers $\to$ Cache $\to$ **RAM** (volatile, primary) $\to$ **SSD/HDD** (non-volatile, secondary).
   - **ROM:** Non-volatile primary memory storing boot firmware (BIOS/UEFI).

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step code & trace animation]**

**Worked Example:** Trace the **Fetch-Decode-Execute** cycle for `x = 5 + 3`:
- **Step 1 — Fetch:** CU fetches the instruction from RAM into the Instruction Register.
- **Step 2 — Decode:** CU decodes it as "ADD 5 and 3, store in `x`".
- **Step 3 — Execute:** ALU computes $5 + 3 = 8$ and writes `8` to the memory address of `x` in RAM.

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the output]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Thinking RAM and Storage (SSD/HDD) are the same. Turning off power **erases RAM** (volatile), while SSDs keep data.
- **Pitfall 2:** Assuming $1\text{ KB} = 1000\text{ bytes}$ in memory sizing—in binary memory, $1\text{ KiB} = 2^{10} = 1024\text{ bytes}$.

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** Which memory is faster: L1 Cache or RAM? Which is non-volatile: RAM or ROM?  
**Answer:** **L1 Cache** is faster; **ROM** is non-volatile.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"CPU = ALU + CU + Registers; RAM = fast volatile workspace; SSD/HDD = persistent storage."
