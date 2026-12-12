import type { ClassDefinition } from "../types";
import scriptData from "./script.json";
import { workEnergyAndPowerRegions } from "./intelligence";
import { workEnergyAndPowerInitialBoard, buildWorkEnergyAndPowerScenes } from "./board";

export { workEnergyAndPowerRegions } from "./intelligence";
export { workEnergyAndPowerInitialBoard, buildWorkEnergyAndPowerScenes } from "./board";
export { default as workEnergyAndPowerScript } from "./script.json";

export const workEnergyAndPowerClass: ClassDefinition = {
  metadata: {
    key: "work-energy-and-power",
    title: scriptData.title,
    subject: "Physics",
    grade: "Class 11",
    durationMinutes: 2,
    totalSeconds: 120,
    summary: scriptData.summary,
    focus: scriptData.focus,
    prompts: [
      "What is the main concept in Work, Energy and Power?",
      "Can you explain Kinetic and potential energy?",
      "How does Work done by a force work?",
      "What is a common mistake to avoid in Work, Energy and Power?",
    ],
    audioPath: "/class-audio/work-energy-and-power-v1.mp3",
    assetFolder: "/src/classes/work-energy-and-power/assets",
  },
  script: scriptData as any,
  initialBoard: workEnergyAndPowerInitialBoard,
  scenes: buildWorkEnergyAndPowerScenes(),
  regions: workEnergyAndPowerRegions,
  notes: {
    notes: scriptData.notes,
    mistake: scriptData.mistake,
    practice: scriptData.practice,
  },
};
