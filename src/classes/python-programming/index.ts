import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { pythonProgrammingRegions } from "./intelligence";
import { pythonProgrammingInitialBoard, buildPythonProgrammingScenes } from "./board";

export { pythonProgrammingRegions } from "./intelligence";
export { pythonProgrammingInitialBoard, buildPythonProgrammingScenes } from "./board";
export { default as pythonProgrammingScript } from "./script.json";

export const pythonProgrammingClass: ClassDefinition = {
  metadata: {
    key: "python-programming",
    title: scriptData.title,
    subject: "Computer Science",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 92,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Python Programming?",
      "Can you explain Functions and modular code?",
      "How does Loops and iteration work?",
      "What is a common mistake to avoid in Python Programming?",
    ],
    audioPath: "/class-audio/python-programming-v1.mp3",
    assetFolder: "/src/classes/python-programming/assets",
  },
  script: scriptData as any,
  initialBoard: pythonProgrammingInitialBoard,
  scenes: buildPythonProgrammingScenes(),
  regions: pythonProgrammingRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
