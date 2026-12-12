import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { programmingFundamentalsRegions } from "./intelligence";
import { programmingFundamentalsInitialBoard, buildProgrammingFundamentalsScenes } from "./board";

export { programmingFundamentalsRegions } from "./intelligence";
export { programmingFundamentalsInitialBoard, buildProgrammingFundamentalsScenes } from "./board";
export { default as programmingFundamentalsScript } from "./script.json";

export const programmingFundamentalsClass: ClassDefinition = {
  metadata: {
    key: "programming-fundamentals",
    title: scriptData.title,
    subject: "Computer Science",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 99,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Programming Fundamentals?",
      "Can you explain Input, output, and debugging?",
      "How does Variables, data types, and expressions work?",
      "What is a common mistake to avoid in Programming Fundamentals?",
    ],
    audioPath: "/class-audio/programming-fundamentals-v1.mp3",
    assetFolder: "/src/classes/programming-fundamentals/assets",
  },
  script: scriptData as any,
  initialBoard: programmingFundamentalsInitialBoard,
  scenes: buildProgrammingFundamentalsScenes(),
  regions: programmingFundamentalsRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
