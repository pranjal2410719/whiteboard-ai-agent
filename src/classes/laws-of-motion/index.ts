import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { lawsOfMotionRegions } from "./intelligence";
import { lawsOfMotionInitialBoard, buildLawsOfMotionScenes } from "./board";

export { lawsOfMotionRegions } from "./intelligence";
export { lawsOfMotionInitialBoard, buildLawsOfMotionScenes } from "./board";
export { default as lawsOfMotionScript } from "./script.json";

export const lawsOfMotionClass: ClassDefinition = {
  metadata: {
    key: "laws-of-motion",
    title: scriptData.title,
    subject: "Physics",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 97,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Laws of Motion?",
      "Can you explain Friction and circular motion?",
      "How does Newton’s laws of motion work?",
      "What is a common mistake to avoid in Laws of Motion?",
    ],
    audioPath: "/class-audio/laws-of-motion-v1.mp3",
    assetFolder: "/src/classes/laws-of-motion/assets",
  },
  script: scriptData as any,
  initialBoard: lawsOfMotionInitialBoard,
  scenes: buildLawsOfMotionScenes(),
  regions: lawsOfMotionRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
