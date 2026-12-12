import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { theLivingWorldRegions } from "./intelligence";
import { theLivingWorldInitialBoard, buildTheLivingWorldScenes } from "./board";

export { theLivingWorldRegions } from "./intelligence";
export { theLivingWorldInitialBoard, buildTheLivingWorldScenes } from "./board";
export { default as theLivingWorldScript } from "./script.json";

export const theLivingWorldClass: ClassDefinition = {
  metadata: {
    key: "the-living-world",
    title: scriptData.title,
    subject: "Biology",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 72,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What are the defining features of living organisms?",
      "What is binomial nomenclature?",
      "List the 7 ranks of taxonomic hierarchy.",
      "How does taxonomy differ from systematics?",
    ],
    audioPath: "/class-audio/the-living-world-v1.mp3",
    assetFolder: "/src/classes/the-living-world/assets",
  },
  script: scriptData as any,
  initialBoard: theLivingWorldInitialBoard,
  scenes: buildTheLivingWorldScenes(),
  regions: theLivingWorldRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
