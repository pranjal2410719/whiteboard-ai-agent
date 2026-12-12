import type { CurriculumSubject } from "../../types";

export const computerScienceSubject: CurriculumSubject = {
  id: "computer-science",
  name: "Computer Science",
  icon: "Cpu",
  description: "Class 11 NCERT Computer Science: Computer Systems, Problem Solving, and Python Programming.",
  color: "blue",
  chapters: [
    {
      id: "computer-systems-and-organisation",
      title: "1. Computer Systems and Organisation",
      description: "CPU architecture, memory hierarchy, input/output devices, and number systems.",
      topics: [
        {
          id: "computer-systems",
          title: "Computer Systems",
          description: "CPU architecture, memory hierarchy, input/output devices, and number systems.",
          assetKey: "computer-systems",
          learningObjectives: [
            "Explain the Von Neumann architecture: ALU, Control Unit, and Registers.",
            "Compare primary memory (RAM/ROM/Cache) with secondary storage.",
            "Convert between binary, decimal, octal, and hexadecimal number systems."
          ],
          mandatoryConcepts: ["CPU & ALU", "Memory Hierarchy", "Number Systems", "Boolean Logic"],
          defaultLevel: "intermediate",
          keyLandmarks: ["cpu-architecture", "memory-hierarchy", "number-systems"],
          formulas: ["1 KB = 1024 Bytes", "2^n states for n bits"],
          misconceptions: ["RAM is volatile memory whereas ROM is non-volatile."],
          suggestedPrompts: ["How do I convert a decimal number to binary and hexadecimal?"]
        }
      ]
    },
    {
      id: "computational-thinking-and-programming",
      title: "2. Computational Thinking and Programming",
      description: "Algorithms, flowcharts, pseudocode, and Python programming.",
      topics: [
        {
          id: "programming-fundamentals",
          title: "Programming Fundamentals",
          description: "Algorithms, flowcharts, pseudocode, and problem-solving decomposition.",
          assetKey: "programming-fundamentals",
          learningObjectives: [
            "Design step-by-step algorithms using flowcharts and pseudocode.",
            "Apply sequence, selection (if-else), and iteration (loops) constructs."
          ],
          mandatoryConcepts: ["Algorithms", "Flowcharts", "Pseudocode", "Control Structures"],
          defaultLevel: "beginner",
          keyLandmarks: ["flowchart-symbols", "control-flow", "problem-decomposition"],
          formulas: [],
          misconceptions: ["An algorithm must always terminate in a finite number of steps."],
          suggestedPrompts: ["What is the difference between a flowchart and pseudocode?"]
        },
        {
          id: "python-programming",
          title: "Python Programming",
          description: "Python syntax, data types, control flow, functions, and data structures.",
          assetKey: "python-programming",
          learningObjectives: [
            "Use Python variables, data types, lists, tuples, and dictionaries.",
            "Write conditional statements, loops, and reusable functions in Python."
          ],
          mandatoryConcepts: ["Data Types", "Control Flow", "Functions", "Lists & Dictionaries"],
          defaultLevel: "beginner",
          keyLandmarks: ["python-types", "loops-functions", "data-structures"],
          formulas: [],
          misconceptions: ["Python lists are mutable whereas tuples and strings are immutable."],
          suggestedPrompts: ["When should I use a tuple instead of a list in Python?"]
        }
      ]
    }
  ]
};
