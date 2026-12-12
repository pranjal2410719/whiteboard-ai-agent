import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { computerSystemsRegions } from "./intelligence";
import { computerSystemsInitialBoard, buildComputerSystemsScenes } from "./board";

export { computerSystemsRegions } from "./intelligence";
export { computerSystemsInitialBoard, buildComputerSystemsScenes } from "./board";
export { default as computerSystemsScript } from "./script.json";

export const computerSystemsClass: ClassDefinition = {
  metadata: {
    key: "computer-systems",
    title: scriptData.title,
    subject: "Computer Science",
    grade: "Class 11",
    durationMinutes: 1,
    totalSeconds: 80,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Computer Systems?",
      "Can you explain Hardware and software?",
      "How does Number systems and data representation work?",
      "What is a common mistake to avoid in Computer Systems?",
    ],
    audioPath: "/class-audio/computer-systems-v1.mp3",
    assetFolder: "/src/classes/computer-systems/assets",
  },
  script: scriptData as any,
  initialBoard: computerSystemsInitialBoard,
  scenes: buildComputerSystemsScenes(),
  regions: computerSystemsRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
