import type { BoardMark, BoardPage, LessonCue } from "@/lib/types";
import { head, txt, box, circle, arrow, path, penHighlight, green, blue, orange, purple } from "../helpers";
import { theLivingWorldRegions } from "./intelligence";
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

const characteristicsImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/the-living-world/characteristics_of_life.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Characteristics of Living Organisms",
});

const biodiversityImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/the-living-world/biodiversity_taxonomy.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Biodiversity and Taxonomy",
});

const hierarchyImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/the-living-world/taxonomic_hierarchy.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Taxonomic Hierarchy",
});

export const theLivingWorldInitialBoard: BoardPage = {
  id: "living-world-initial",
  title: "The Living World",
  seconds: 19.3,
  narration: scriptData.summary,
  cues: [],
  ink: [],
  cursor: { x: 745, y: 170 },
  regions: theLivingWorldRegions,
  marks: [
    ...head("The Living World"),
    txt(36, 86, "Characteristics of Life, Nomenclature & Hierarchy", 18, "#64748b"),
    box(36, 102, 488, 196, "#f0fdf4", "#16a34a"),
    txt(52, 130, "Core Topics:", 22, "#15803d", 700),
    txt(52, 164, "1. Defining Features of Living Organisms", 19, "#334155"),
    txt(52, 196, "2. Biodiversity & Systematics", 19, "#334155"),
    txt(52, 228, "3. Binomial Nomenclature (Linnaeus)", 19, "#334155"),
    txt(52, 260, "4. 7-Rank Taxonomic Hierarchy", 19, "#334155"),
    characteristicsImg(),
    box(540, 256, 410, 52, "#fefce8", "#ca8a04"),
    txt(556, 278, "Prereq Doodle: Cell = Basic Unit", 16, "#854d0e", 700),
    circle(855, 282, 18, 14, "#ca8a04", 2, 0),
    circle(855, 282, 5, 5, "#854d0e", 2, 0),
    txt(882, 287, "Nucleus", 15, "#854d0e"),
  ],
};

export function buildTheLivingWorldScenes(): BoardPage[] {
  const ch1 = buildCuedScene(scriptData.chapters[0].cues, [
    [
      ...head("1. Characteristics of Life"),
      characteristicsImg(),
      txt(36, 86, "Defining vs Non-Defining Features", 18, "#64748b"),
      box(36, 100, 488, 94, "#f0fdf4", green),
      txt(50, 128, "Defining Features (No Exceptions):", 21, green, 700),
      txt(50, 156, "• Metabolism & Cellular Organization", 18, "#334155"),
      txt(50, 182, "• Consciousness (sensing environment)", 18, "#475569"),
      circle(645, 115, 55, 42, green, 2.5, -2),
      arrow(524, 140, 588, 120, green),
    ],
    [
      box(36, 204, 488, 98, "#fff7ed", orange),
      txt(50, 232, "Non-Defining Features (Exceptions):", 21, orange, 700),
      txt(50, 260, "• Growth (crystals also grow)", 18, "#334155"),
      txt(50, 286, "• Reproduction (mules are sterile)", 18, "#475569"),
      circle(840, 185, 55, 42, orange, 2.5, 2),
      arrow(524, 242, 782, 195, orange),
      box(540, 256, 410, 52, "#f0fdf4", green),
      txt(554, 278, "Mini-Topic: Anabolism + Catabolism", 16, green, 700),
      txt(554, 298, "Build up (ATP used)  <->  Break down", 15, "#334155"),
    ],
  ]);

  const ch2 = buildCuedScene(scriptData.chapters[1].cues, [
    [
      ...head("2. Biodiversity & Taxonomy"),
      biodiversityImg(),
      txt(36, 86, "1.7 – 1.8 Million Known Species", 18, "#64748b"),
      box(36, 100, 488, 94, "#eff6ff", blue),
      txt(50, 128, "Taxonomy (4 Core Pillars):", 21, blue, 700),
      txt(50, 156, "• Characterization & Identification", 18, "#334155"),
      txt(50, 182, "• Classification & Nomenclature", 18, "#475569"),
      circle(665, 135, 62, 50, blue, 2.5, 0),
    ],
    [
      box(36, 204, 488, 98, "#faf5ff", purple),
      txt(50, 232, "Systematics (Taxonomy + Phylogeny):", 21, purple, 700),
      txt(50, 260, "• Diversity & evolutionary relations", 18, "#334155"),
      txt(50, 286, "• Connects via common ancestry", 18, "#475569"),
      arrow(524, 242, 735, 165, purple),
      box(540, 256, 410, 52, "#faf5ff", purple),
      txt(554, 278, "Prereq Doodle: Phylogeny Tree", 16, purple, 700),
      path("M 830 298 L 870 282 L 910 270 M 870 282 L 910 296", purple, 2.5),
    ],
  ]);

  const ch3 = buildCuedScene(scriptData.chapters[2].cues, [
    [
      ...head("3. Binomial Nomenclature"),
      biodiversityImg(),
      txt(36, 86, "Two-Part Naming (Carolus Linnaeus)", 18, "#64748b"),
      box(36, 100, 488, 94, "#eff6ff", blue),
      txt(50, 128, "Example: Mangifera indica (Mango)", 21, blue, 700),
      txt(50, 156, "• Genus (Mangifera) — Capitalized", 18, "#334155"),
      txt(50, 182, "• Species (indica) — Lowercase, italic", 18, "#475569"),
      path("M 142 134 L 315 134", blue, 3),
    ],
    [
      box(36, 204, 488, 98, "#f0fdf4", green),
      txt(50, 232, "International Naming Codes:", 21, green, 700),
      txt(50, 260, "• ICBN: Botanical (Plants)", 18, "#334155"),
      txt(50, 286, "• ICZN: Zoological (Animals)", 18, "#475569"),
      box(540, 256, 410, 52, "#eff6ff", blue),
      txt(554, 278, "Mini-Topic: Latin Origin & Italics", 16, blue, 700),
      txt(554, 298, "Handwritten -> underline separately!", 15, "#334155"),
    ],
  ]);

  const ch4 = buildCuedScene(scriptData.chapters[3].cues, [
    [
      ...head("4. Taxonomic Hierarchy"),
      hierarchyImg(),
      txt(36, 86, "Broadest (Kingdom) to Specific (Species)", 18, "#64748b"),
      box(36, 100, 488, 94, "#faf5ff", purple),
      txt(50, 128, "7 Obligate Taxonomic Ranks:", 21, purple, 700),
      txt(50, 156, "• Kingdom -> Phylum/Div -> Class", 18, "#334155"),
      txt(50, 182, "• -> Order -> Family -> Genus -> Species", 18, "#475569"),
      arrow(905, 55, 905, 225, purple),
    ],
    [
      box(36, 204, 488, 98, "#eff6ff", blue),
      txt(50, 232, "Shared Traits Increase Downward:", 21, blue, 700),
      txt(50, 260, "• Species: Interbreeding group", 18, "#334155"),
      txt(50, 286, "• Kingdom: Fewest shared traits", 18, "#475569"),
      circle(745, 215, 75, 24, blue, 2.5, 0),
      arrow(524, 255, 665, 218, blue),
      box(540, 256, 410, 52, "#faf5ff", purple),
      txt(554, 278, "Mnemonic: King Philip Came Over", 16, purple, 700),
      txt(554, 298, "For Good Soup (K-P-C-O-F-G-S)", 15, "#334155"),
    ],
  ]);

  return [
    {
      id: "living-world-ch1",
      title: scriptData.chapters[0].title,
      seconds: 19.29,
      narration: scriptData.chapters[0].cues.map((c) => c.text).join(" "),
      cues: ch1.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: theLivingWorldRegions,
      marks: ch1.marks,
    },
    {
      id: "living-world-ch2",
      title: scriptData.chapters[1].title,
      seconds: 21,
      narration: scriptData.chapters[1].cues.map((c) => c.text).join(" "),
      cues: ch2.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: theLivingWorldRegions,
      marks: ch2.marks,
    },
    {
      id: "living-world-ch3",
      title: scriptData.chapters[2].title,
      seconds: 19.86,
      narration: scriptData.chapters[2].cues.map((c) => c.text).join(" "),
      cues: ch3.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: theLivingWorldRegions,
      marks: ch3.marks,
    },
    {
      id: "living-world-ch4",
      title: scriptData.chapters[3].title,
      seconds: 20,
      narration: scriptData.chapters[3].cues.map((c) => c.text).join(" "),
      cues: ch4.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: theLivingWorldRegions,
      marks: ch4.marks,
    },
  ];
}
