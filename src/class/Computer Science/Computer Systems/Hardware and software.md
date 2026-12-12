# Hardware and software

**Subject:** Computer Science  
**Chapter:** Computer Systems  
**Core Concept:** Hardware comprises the physical components of a computer (CPU, RAM, I/O devices), while software is the set of instructions (system software & application software) that tells hardware what to do.

---

## AI Tutor Teaching Script

### 1. Hook & Introduction (0:00 – 0:45)
> **[VISUAL: Title card — "Hardware and software" with subtle motion-graphics background]**  
> **[TONE: Warm, curious, encouraging]**

"Welcome! Today we're diving into **Hardware and software** from **Computer Systems** in **Computer Science**.  
A smartphone without an OS is just an expensive paperweight—hardware and software need each other to do useful work.
By the end of this lesson, you'll have a clear mental model and a concrete coding/trace example you can apply right away."

> **[PAUSE: 2 seconds — let the big idea settle]**

---

### 2. Core Concept Breakdown (0:45 – 2:30)
> **[VISUAL: Clean diagram / whiteboard animation introducing key terms]**  
> **[ASSET (`Core Concept Breakdown (0:45 - 2:30)`): Three-layer stack showing Application Software, System Software (OS, Drivers, Compilers), and Hardware (CPU, RAM, I/O, Storage).]**

![Hardware and software](assets/hardware_software_layers.svg)

1. **Hardware:** Physical, tangible parts—Input (keyboard, mouse), Processing (CPU), Output (monitor, printer), Storage (SSD, HDD).
2. **System Software:** Manages hardware and provides a platform—Operating Systems (Linux, Windows), device drivers, compilers/interpreters.
3. **Application Software:** Solves user-specific tasks—browsers, word processors, Python IDEs.

> **[VISUAL: Highlight key terms on screen one by one as they are explained]**

---

### 3. Step-by-Step Walkthrough & Example (2:30 – 4:15)
> **[VISUAL: Worked example / step-by-step code & trace animation]**

**Worked Example:** Trace what happens when you run a Python script `hello.py`:
- **Step 1 (Application $\to$ OS):** You type `python3 hello.py` in the terminal (application). The **OS** (system software) loads the Python interpreter into **RAM**.
- **Step 2 (Interpreter $\to$ CPU):** The Python interpreter translates your code into machine instructions executed by the **CPU** (hardware).
- **Step 3 (CPU $\to$ Output):** The CPU sends characters to the **display driver**, which renders text on your **monitor** (hardware).

> **[PAUSE: 3 seconds — prompt the learner to think through each step before revealing the output]**

---

### 4. Common Misconceptions to Avoid (4:15 – 5:00)
> **[VISUAL: Split screen — "Common Mistake" vs. "Correct Approach"]**

- **Pitfall 1:** Calling the Operating System "application software." The OS is **system software** that manages resources for applications.
- **Pitfall 2:** Confusing a compiler (translates entire program at once) with an interpreter (translates and executes line by line, like Python).

---

### 5. Quick Check & Practice (5:00 – 5:45)
> **[VISUAL: On-screen prompt card]**

**Practice Problem:** Classify each as Hardware, System Software, or Application Software: (a) Linux Kernel, (b) SSD, (c) LibreOffice Calc.  
**Answer:** (a) System Software, (b) Hardware, (c) Application Software.

> **[PAUSE: 5 seconds — interactive reflection]**

---

### 6. Summary & Next Steps (5:45 – 6:15)
> **[VISUAL: Clean summary bullet points + next-topic preview]**

"Hardware is the physical machine; system software runs the machine; application software serves the user."
