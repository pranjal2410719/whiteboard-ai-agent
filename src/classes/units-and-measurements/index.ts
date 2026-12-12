import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { unitsAndMeasurementsRegions } from "./intelligence";
import { unitsAndMeasurementsInitialBoard, buildUnitsAndMeasurementsScenes } from "./board";

export { unitsAndMeasurementsRegions } from "./intelligence";
export { unitsAndMeasurementsInitialBoard, buildUnitsAndMeasurementsScenes } from "./board";
export { default as unitsAndMeasurementsScript } from "./script.json";

export const unitsAndMeasurementsClass: ClassDefinition = {
  metadata: {
    key: "units-and-measurements",
    title: scriptData.title,
    subject: "Physics",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 93,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Units and Measurements?",
      "Can you explain Measurement errors and significant figures?",
      "How does Physical quantities and units work?",
      "What is a common mistake to avoid in Units and Measurements?",
    ],
    audioPath: "/class-audio/units-and-measurements-v1.mp3",
    assetFolder: "/src/classes/units-and-measurements/assets",
  },
  script: scriptData as any,
  initialBoard: unitsAndMeasurementsInitialBoard,
  scenes: buildUnitsAndMeasurementsScenes(),
  regions: unitsAndMeasurementsRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
