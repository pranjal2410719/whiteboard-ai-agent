import type { BoardMark, BoardPage, DiagramRegion, LessonCue } from "@/lib/types";

export type ClassKey =
  | "human-cell"
  | "trigonometry"
  | "biological-classification"
  | "cell-unit-of-life"
  | "plant-physiology"
  | "the-living-world"
  | "chemical-bonding"
  | "periodic-classification"
  | "basic-concepts-chemistry"
  | "structure-of-atom"
  | "computer-systems"
  | "programming-fundamentals"
  | "python-programming"
  | "limits-and-derivatives"
  | "relations-and-functions"
  | "sets"
  | "trigonometric-functions"
  | "laws-of-motion"
  | "motion-in-a-straight-line"
  | "units-and-measurements"
  | "work-energy-and-power";

export type ClassMetadata = {
  key: ClassKey;
  title: string;
  subject: string;
  grade: string;
  durationMinutes: number;
  totalSeconds: number;
  summary: string;
  focus: string;
  prompts: string[];
  audioPath: string;
  assetFolder: string;
};

export type ClassNotes = {
  notes: { title: string; text: string; equation: string }[];
  mistake: string;
  practice: { question: string; answer: string };
};

export type ClassChapter = {
  title: string;
  start?: number;
  end?: number;
  cues: { seconds: number; text: string; hold?: boolean }[];
};

export type ClassScript = {
  title: string;
  summary: string;
  focus: string;
  chapters: ClassChapter[];
  notes: { title: string; text: string; equation: string }[];
  mistake: string;
  practice: { question: string; answer: string };
};

export type ClassDefinition = {
  metadata: ClassMetadata;
  script: ClassScript;
  initialBoard: BoardPage;
  scenes: BoardPage[];
  regions?: DiagramRegion[];
  notes: ClassNotes;
};
