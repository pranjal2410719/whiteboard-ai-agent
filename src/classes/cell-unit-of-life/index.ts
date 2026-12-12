import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { cellUnitRegions } from "./intelligence";
import { cellUnitInitialBoard, buildCellUnitScenes } from "./board";

export { cellUnitRegions } from "./intelligence";
export { cellUnitInitialBoard, buildCellUnitScenes } from "./board";
export { default as cellUnitScript } from "./script.json";

export const cellUnitClass: ClassDefinition = {
  metadata: {
    key: "cell-unit-of-life",
    title: scriptData.title,
    subject: "Biology",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 72,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "How do prokaryotic and eukaryotic cells differ?",
      "Explain the Fluid Mosaic Model of the membrane.",
      "What is the difference between passive and active transport?",
      "Which organelles form the endomembrane system?",
    ],
    audioPath: "/class-audio/cell-unit-of-life-v1.mp3",
    assetFolder: "/src/classes/cell-unit-of-life/assets",
  },
  script: scriptData as any,
  initialBoard: cellUnitInitialBoard,
  scenes: buildCellUnitScenes(),
  regions: cellUnitRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
