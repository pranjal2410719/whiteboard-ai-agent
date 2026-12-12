import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { limitsAndDerivativesRegions } from "./intelligence";
import { limitsAndDerivativesInitialBoard, buildLimitsAndDerivativesScenes } from "./board";

export { limitsAndDerivativesRegions } from "./intelligence";
export { limitsAndDerivativesInitialBoard, buildLimitsAndDerivativesScenes } from "./board";
export { default as limitsAndDerivativesScript } from "./script.json";

export const limitsAndDerivativesClass: ClassDefinition = {
  metadata: {
    key: "limits-and-derivatives",
    title: scriptData.title,
    subject: "Mathematics",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 102,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Limits and Derivatives?",
      "Can you explain Evaluating standard limits?",
      "How does Intuitive idea of a limit work?",
      "What is a common mistake to avoid in Limits and Derivatives?",
    ],
    audioPath: "/class-audio/limits-and-derivatives-v1.mp3",
    assetFolder: "/src/classes/limits-and-derivatives/assets",
  },
  script: scriptData as any,
  initialBoard: limitsAndDerivativesInitialBoard,
  scenes: buildLimitsAndDerivativesScenes(),
  regions: limitsAndDerivativesRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
