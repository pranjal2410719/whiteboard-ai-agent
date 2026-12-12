import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { chemicalBondingRegions } from "./intelligence";
import { chemicalBondingInitialBoard, buildChemicalBondingScenes } from "./board";

export { chemicalBondingRegions } from "./intelligence";
export { chemicalBondingInitialBoard, buildChemicalBondingScenes } from "./board";
export { default as chemicalBondingScript } from "./script.json";

export const chemicalBondingClass: ClassDefinition = {
  metadata: {
    key: "chemical-bonding",
    title: scriptData.title,
    subject: "Chemistry",
    grade: "Class 11",
    durationMinutes: 1,
    totalSeconds: 80,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Chemical Bonding and Molecular Structure?",
      "Can you explain Lewis structures and formal charge?",
      "How does Molecular shapes and hybridisation work?",
      "What is a common mistake to avoid in Chemical Bonding and Molecular Structure?",
    ],
    audioPath: "/class-audio/chemical-bonding-v1.mp3",
    assetFolder: "/src/classes/chemical-bonding/assets",
  },
  script: scriptData as any,
  initialBoard: chemicalBondingInitialBoard,
  scenes: buildChemicalBondingScenes(),
  regions: chemicalBondingRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
