import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { structureOfAtomRegions } from "./intelligence";
import { structureOfAtomInitialBoard, buildStructureOfAtomScenes } from "./board";

export { structureOfAtomRegions } from "./intelligence";
export { structureOfAtomInitialBoard, buildStructureOfAtomScenes } from "./board";
export { default as structureOfAtomScript } from "./script.json";

export const structureOfAtomClass: ClassDefinition = {
  metadata: {
    key: "structure-of-atom",
    title: scriptData.title,
    subject: "Chemistry",
    grade: "Class 11",
    durationMinutes: 1,
    totalSeconds: 80,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Structure of Atom?",
      "Can you explain Quantum numbers and orbitals?",
      "How does Subatomic particles and atomic models work?",
      "What is a common mistake to avoid in Structure of Atom?",
    ],
    audioPath: "/class-audio/structure-of-atom-v1.mp3",
    assetFolder: "/src/classes/structure-of-atom/assets",
  },
  script: scriptData as any,
  initialBoard: structureOfAtomInitialBoard,
  scenes: buildStructureOfAtomScenes(),
  regions: structureOfAtomRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
