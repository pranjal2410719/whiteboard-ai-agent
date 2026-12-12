import type { BoardMark, BoardPage, LessonCue } from "@/lib/types";
import { head, txt, box, penHighlight, green, blue, orange, purple } from "../helpers";
import { programmingFundamentalsRegions } from "./intelligence";
import scriptData from "./script.json";

function buildCuedScene(
  cues: { seconds: number; text: string }[],
  cueMarks: BoardMark[][]
): { cues: LessonCue[]; marks: BoardMark[] } {
  const marks: BoardMark[] = [];
  const builtCues: LessonCue[] = [];
  let t = 0;
  for (let i = 0; i < cues.length; i++) {
    const firstMark = marks.length;
    const chunk = cueMarks[i] ?? [];
    marks.push(...chunk);
    const endMark = marks.length;
    const from = t;
    t += cues[i].seconds;
    builtCues.push({ from, to: t, firstMark, endMark, text: cues[i].text });
  }
  return { cues: builtCues, marks };
}

const img0 = (): BoardMark => ({
  type: "image",
  src: "/assets/computer-science/programming-fundamentals/algorithms_flowcharts.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Programming Fundamentals Diagram 1",
});

const img1 = (): BoardMark => ({
  type: "image",
  src: "/assets/computer-science/programming-fundamentals/input_output_debugging.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Programming Fundamentals Diagram 2",
});

const img2 = (): BoardMark => ({
  type: "image",
  src: "/assets/computer-science/programming-fundamentals/variables_datatypes_expressions.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Programming Fundamentals Diagram 3",
});

export const programmingFundamentalsInitialBoard: BoardPage = {
  id: "programming-fundamentals-initial",
  title: "Programming Fundamentals",
  seconds: 27.71,
  narration: scriptData.summary,
  cues: [],
  ink: [],
  cursor: { x: 854, y: 245 },
  marks: [
    ...head("Programming Fundamentals", 460),
    box(36, 118, 480, 140, "#f4f8f5", green),
    txt(56, 152, "Focus Areas:", 22, green, 700),
    txt(56, 186, "Algorithms and flowcharts", 18),
    txt(56, 214, "Input, output, and debugging", 18),
    txt(56, 242, "Variables, data types, and expressions", 18),
    img0(),
  ],
  regions: programmingFundamentalsRegions,
};

export function buildProgrammingFundamentalsScenes(): BoardPage[] {
  const chs = scriptData.chapters;
  const s0 = buildCuedScene(chs[0].cues, [
    [...head(chs[0].title, 460), ...penHighlight(36, 118, 460, "Algorithms and flowcharts", 24), img0()],
    [box(36, 178, 480, 120, "#f8fafc", blue), txt(56, 212, "Key Concept", 20, blue, 700), txt(56, 244, chs[0].cues[1].text.slice(0, 62) + "...", 16)],
  ]);
  const s1 = buildCuedScene(chs[1].cues, [
    [...head(chs[1].title, 460), ...penHighlight(36, 118, 460, "Input, output, and debugging", 24), img1()],
    [box(36, 178, 480, 120, "#f8fafc", purple), txt(56, 212, "Core Mechanism", 20, purple, 700), txt(56, 244, chs[1].cues[1].text.slice(0, 62) + "...", 16)],
  ]);
  const s2 = buildCuedScene(chs[2].cues, [
    [...head(chs[2].title, 460), ...penHighlight(36, 118, 460, "Variables, data types, and expressions", 24), img2()],
    [box(36, 178, 480, 120, "#fffaf5", orange), txt(56, 212, "Application", 20, orange, 700), txt(56, 244, chs[2].cues[1].text.slice(0, 62) + "...", 16)],
  ]);
  const s3 = buildCuedScene(chs[3].cues, [
    [...head(chs[3].title, 460), box(36, 120, 480, 100, "#f4f8f5", green), txt(56, 154, "Summary", 20, green, 700), txt(56, 184, "Review all 3 subtopics & diagrams", 16)],
    [box(36, 236, 480, 100, "#fff5f5", orange), txt(56, 270, "Common Mistake", 20, orange, 700), txt(56, 300, scriptData.mistake.slice(0, 62) + "...", 16)],
  ]);

  return [
    { id: "programming-fundamentals-ch1", title: chs[0].title, seconds: Math.round(chs[0].cues.reduce((a, c) => a + c.seconds, 0) * 100) / 100, narration: chs[0].cues.map(c => c.text).join(" "), cues: s0.cues, marks: s0.marks, ink: [], cursor: { x: 854, y: 245 }, regions: programmingFundamentalsRegions },
    { id: "programming-fundamentals-ch2", title: chs[1].title, seconds: Math.round(chs[1].cues.reduce((a, c) => a + c.seconds, 0) * 100) / 100, narration: chs[1].cues.map(c => c.text).join(" "), cues: s1.cues, marks: s1.marks, ink: [], cursor: { x: 854, y: 245 }, regions: programmingFundamentalsRegions },
    { id: "programming-fundamentals-ch3", title: chs[2].title, seconds: Math.round(chs[2].cues.reduce((a, c) => a + c.seconds, 0) * 100) / 100, narration: chs[2].cues.map(c => c.text).join(" "), cues: s2.cues, marks: s2.marks, ink: [], cursor: { x: 854, y: 245 }, regions: programmingFundamentalsRegions },
    { id: "programming-fundamentals-ch4", title: chs[3].title, seconds: Math.round(chs[3].cues.reduce((a, c) => a + c.seconds, 0) * 100) / 100, narration: chs[3].cues.map(c => c.text).join(" "), cues: s3.cues, marks: s3.marks, ink: [], cursor: { x: 854, y: 245 }, regions: programmingFundamentalsRegions },
  ];
}
