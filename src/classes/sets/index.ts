import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { setsRegions } from "./intelligence";
import { setsInitialBoard, buildSetsScenes } from "./board";

export { setsRegions } from "./intelligence";
export { setsInitialBoard, buildSetsScenes } from "./board";
export { default as setsScript } from "./script.json";

export const setsClass: ClassDefinition = {
  metadata: {
    key: "sets",
    title: scriptData.title,
    subject: "Mathematics",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 100,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Sets?",
      "Can you explain Set operations and Venn diagrams?",
      "How does Subsets and power sets work?",
      "What is a common mistake to avoid in Sets?",
    ],
    audioPath: "/class-audio/sets-v1.mp3",
    assetFolder: "/src/classes/sets/assets",
  },
  script: scriptData as any,
  initialBoard: setsInitialBoard,
  scenes: buildSetsScenes(),
  regions: setsRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
