import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { relationsAndFunctionsRegions } from "./intelligence";
import { relationsAndFunctionsInitialBoard, buildRelationsAndFunctionsScenes } from "./board";

export { relationsAndFunctionsRegions } from "./intelligence";
export { relationsAndFunctionsInitialBoard, buildRelationsAndFunctionsScenes } from "./board";
export { default as relationsAndFunctionsScript } from "./script.json";

export const relationsAndFunctionsClass: ClassDefinition = {
  metadata: {
    key: "relations-and-functions",
    title: scriptData.title,
    subject: "Mathematics",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 100,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Relations and Functions?",
      "Can you explain Domain, codomain, and range?",
      "How does Types and graphs of functions work?",
      "What is a common mistake to avoid in Relations and Functions?",
    ],
    audioPath: "/class-audio/relations-and-functions-v1.mp3",
    assetFolder: "/src/classes/relations-and-functions/assets",
  },
  script: scriptData as any,
  initialBoard: relationsAndFunctionsInitialBoard,
  scenes: buildRelationsAndFunctionsScenes(),
  regions: relationsAndFunctionsRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
