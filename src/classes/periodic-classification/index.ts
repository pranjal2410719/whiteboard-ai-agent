import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { periodicClassificationRegions } from "./intelligence";
import { periodicClassificationInitialBoard, buildPeriodicClassificationScenes } from "./board";

export { periodicClassificationRegions } from "./intelligence";
export { periodicClassificationInitialBoard, buildPeriodicClassificationScenes } from "./board";
export { default as periodicClassificationScript } from "./script.json";

export const periodicClassificationClass: ClassDefinition = {
  metadata: {
    key: "periodic-classification",
    title: scriptData.title,
    subject: "Chemistry",
    grade: "Class 11",
    durationMinutes: 1,
    totalSeconds: 80,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Classification of Elements and Periodicity?",
      "Can you explain Modern periodic table?",
      "How does Periodic trends in properties work?",
      "What is a common mistake to avoid in Classification of Elements and Periodicity?",
    ],
    audioPath: "/class-audio/periodic-classification-v1.mp3",
    assetFolder: "/src/classes/periodic-classification/assets",
  },
  script: scriptData as any,
  initialBoard: periodicClassificationInitialBoard,
  scenes: buildPeriodicClassificationScenes(),
  regions: periodicClassificationRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
