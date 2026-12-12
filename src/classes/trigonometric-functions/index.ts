import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { trigonometricFunctionsRegions } from "./intelligence";
import { trigonometricFunctionsInitialBoard, buildTrigonometricFunctionsScenes } from "./board";

export { trigonometricFunctionsRegions } from "./intelligence";
export { trigonometricFunctionsInitialBoard, buildTrigonometricFunctionsScenes } from "./board";
export { default as trigonometricFunctionsScript } from "./script.json";

export const trigonometricFunctionsClass: ClassDefinition = {
  metadata: {
    key: "trigonometric-functions",
    title: scriptData.title,
    subject: "Mathematics",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 112,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Trigonometric Functions?",
      "Can you explain Graphs and transformations?",
      "How does Trigonometric identities work?",
      "What is a common mistake to avoid in Trigonometric Functions?",
    ],
    audioPath: "/class-audio/trigonometric-functions-v1.mp3",
    assetFolder: "/src/classes/trigonometric-functions/assets",
  },
  script: scriptData as any,
  initialBoard: trigonometricFunctionsInitialBoard,
  scenes: buildTrigonometricFunctionsScenes(),
  regions: trigonometricFunctionsRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
