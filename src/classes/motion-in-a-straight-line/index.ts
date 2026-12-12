import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { motionInAStraightLineRegions } from "./intelligence";
import { motionInAStraightLineInitialBoard, buildMotionInAStraightLineScenes } from "./board";

export { motionInAStraightLineRegions } from "./intelligence";
export { motionInAStraightLineInitialBoard, buildMotionInAStraightLineScenes } from "./board";
export { default as motionInAStraightLineScript } from "./script.json";

export const motionInAStraightLineClass: ClassDefinition = {
  metadata: {
    key: "motion-in-a-straight-line",
    title: scriptData.title,
    subject: "Physics",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 100,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Motion in a Straight Line?",
      "Can you explain Position, displacement, and distance?",
      "How does Speed and velocity work?",
      "What is a common mistake to avoid in Motion in a Straight Line?",
    ],
    audioPath: "/class-audio/motion-in-a-straight-line-v1.mp3",
    assetFolder: "/src/classes/motion-in-a-straight-line/assets",
  },
  script: scriptData as any,
  initialBoard: motionInAStraightLineInitialBoard,
  scenes: buildMotionInAStraightLineScenes(),
  regions: motionInAStraightLineRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
