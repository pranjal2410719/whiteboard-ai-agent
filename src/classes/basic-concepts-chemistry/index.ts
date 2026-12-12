import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { basicConceptsChemistryRegions } from "./intelligence";
import { basicConceptsChemistryInitialBoard, buildBasicConceptsChemistryScenes } from "./board";

export { basicConceptsChemistryRegions } from "./intelligence";
export { basicConceptsChemistryInitialBoard, buildBasicConceptsChemistryScenes } from "./board";
export { default as basicConceptsChemistryScript } from "./script.json";

export const basicConceptsChemistryClass: ClassDefinition = {
  metadata: {
    key: "basic-concepts-chemistry",
    title: scriptData.title,
    subject: "Chemistry",
    grade: "Class 11",
    durationMinutes: 1,
    totalSeconds: 80,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Some Basic Concepts of Chemistry?",
      "Can you explain Stoichiometry and limiting reagent?",
      "How does The mole concept work?",
      "What is a common mistake to avoid in Some Basic Concepts of Chemistry?",
    ],
    audioPath: "/class-audio/basic-concepts-chemistry-v1.mp3",
    assetFolder: "/src/classes/basic-concepts-chemistry/assets",
  },
  script: scriptData as any,
  initialBoard: basicConceptsChemistryInitialBoard,
  scenes: buildBasicConceptsChemistryScenes(),
  regions: basicConceptsChemistryRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
