import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { biologicalClassificationRegions } from "./intelligence";
import { biologicalClassificationInitialBoard, buildBiologicalClassificationScenes } from "./board";

export { biologicalClassificationRegions } from "./intelligence";
export { biologicalClassificationInitialBoard, buildBiologicalClassificationScenes } from "./board";
export { default as biologicalClassificationScript } from "./script.json";

export const biologicalClassificationClass: ClassDefinition = {
  metadata: {
    key: "biological-classification",
    title: scriptData.title,
    subject: "Biology",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 72,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What are the 5 kingdoms in Whittaker's classification?",
      "How do Monera and Protista differ?",
      "Why are viruses not in the five kingdoms?",
      "What is the cell wall of Fungi made of?",
    ],
    audioPath: "/class-audio/biological-classification-v1.mp3",
    assetFolder: "/src/classes/biological-classification/assets",
  },
  script: scriptData as any,
  initialBoard: biologicalClassificationInitialBoard,
  scenes: buildBiologicalClassificationScenes(),
  regions: biologicalClassificationRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
