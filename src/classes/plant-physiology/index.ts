import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { plantPhysiologyRegions } from "./intelligence";
import { plantPhysiologyInitialBoard, buildPlantPhysiologyScenes } from "./board";

export { plantPhysiologyRegions } from "./intelligence";
export { plantPhysiologyInitialBoard, buildPlantPhysiologyScenes } from "./board";
export { default as plantPhysiologyScript } from "./script.json";

export const plantPhysiologyClass: ClassDefinition = {
  metadata: {
    key: "plant-physiology",
    title: scriptData.title,
    subject: "Biology",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 72,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "Where do the light reaction and Calvin cycle occur?",
      "How many ATP are produced in aerobic respiration?",
      "What drives water upward in xylem?",
      "How does phloem transport sucrose?",
    ],
    audioPath: "/class-audio/plant-physiology-v1.mp3",
    assetFolder: "/src/classes/plant-physiology/assets",
  },
  script: scriptData as any,
  initialBoard: plantPhysiologyInitialBoard,
  scenes: buildPlantPhysiologyScenes(),
  regions: plantPhysiologyRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
