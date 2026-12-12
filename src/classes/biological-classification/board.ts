import type { BoardMark, BoardPage, LessonCue } from "@/lib/types";
import { head, txt, box, circle, arrow, path, penHighlight, green, blue, orange, purple } from "../helpers";
import { biologicalClassificationRegions } from "./intelligence";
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

const fiveKingdomImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/biological-classification/five_kingdom_classification.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Five-Kingdom Classification",
});

const moneraProtistaFungiImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/biological-classification/monera_protista_fungi.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Monera, Protista, and Fungi",
});

const bacteriophageImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/biological-classification/bacteriophage_structure.png",
  x: 560,
  y: 18,
  w: 370,
  h: 232,
  alt: "Bacteriophage Virus Structure",
});

export const biologicalClassificationInitialBoard: BoardPage = {
  id: "bio-class-initial",
  title: "Biological Classification",
  seconds: 21.66,
  narration: scriptData.summary,
  cues: [],
  ink: [],
  cursor: { x: 745, y: 170 },
  regions: biologicalClassificationRegions,
  marks: [
    ...head("Biological Classification"),
    txt(36, 86, "Whittaker's 5-Kingdom System & Acellular Entities", 18, "#64748b"),
    box(36, 102, 488, 202, "#f0fdf4", "#16a34a"),
    txt(52, 128, "5 Kingdoms (R.H. Whittaker, 1969):", 21, "#15803d", 700),
    txt(52, 160, "1. Monera — Prokaryotes (Bacteria)", 18, "#334155"),
    txt(52, 190, "2. Protista — Unicellular Eukaryotes", 18, "#334155"),
    txt(52, 220, "3. Fungi — Chitin wall, Heterotrophic", 18, "#334155"),
    txt(52, 250, "4. Plantae — Cellulose wall, Autotrophic", 18, "#334155"),
    txt(52, 280, "5. Animalia — No wall, Holozoic", 18, "#334155"),
    fiveKingdomImg(),
    box(540, 256, 410, 52, "#eff6ff", blue),
    txt(554, 278, "Prereq Doodle: 2-Kingdom (Linnaeus)", 16, blue, 700),
    txt(554, 298, "Plantae + Animalia -> evolved to 5!", 15, "#334155"),
  ],
};

export function buildBiologicalClassificationScenes(): BoardPage[] {
  const ch1 = buildCuedScene(scriptData.chapters[0].cues, [
    [
      ...head("1. Five-Kingdom Classification"),
      fiveKingdomImg(),
      txt(36, 86, "R.H. Whittaker (1969) — 5 Kingdoms", 18, "#64748b"),
      box(36, 100, 488, 52, "#f0fdf4", green),
      txt(50, 132, "Monera | Protista | Fungi | Plantae | Animalia", 18, green, 700),
      circle(745, 58, 118, 26, green, 2.5, -1),
    ],
    [
      box(36, 166, 488, 132, "#eff6ff", blue),
      txt(50, 196, "5 Classification Criteria:", 21, blue, 700),
      txt(50, 226, "• Cell structure (Prokaryote vs Eukaryote)", 18, "#334155"),
      txt(50, 254, "• Body organization & Mode of nutrition", 18, "#334155"),
      txt(50, 282, "• Reproduction & Phylogeny", 18, "#334155"),
      arrow(524, 215, 555, 215, blue),
      box(540, 256, 410, 52, "#f0fdf4", green),
      txt(554, 278, "Mini-Topic: Carl Woese 3 Domains", 16, green, 700),
      txt(554, 298, "Archaea + Bacteria + Eukarya (rRNA)", 15, "#334155"),
    ],
  ]);

  const ch2 = buildCuedScene(scriptData.chapters[1].cues, [
    [
      ...head("2. Monera & Protista"),
      moneraProtistaFungiImg(),
      txt(36, 86, "Prokaryotes vs Unicellular Eukaryotes", 18, "#64748b"),
      box(36, 100, 488, 94, "#f0fdf4", green),
      txt(50, 128, "Kingdom Monera (Prokaryotes)", 21, green, 700),
      txt(50, 156, "• Bacteria, Cyanobacteria & Mycoplasma", 18, "#334155"),
      txt(50, 182, "• No true nucleus; 70S ribosomes", 18, "#475569"),
      circle(615, 135, 54, 58, green, 2.5, -2),
    ],
    [
      box(36, 204, 488, 98, "#eff6ff", blue),
      txt(50, 232, "Kingdom Protista (Eukaryotes)", 21, blue, 700),
      txt(50, 260, "• Amoeba, Euglena & Diatoms", 18, "#334155"),
      txt(50, 286, "• True nucleus; 80S ribosomes", 18, "#475569"),
      circle(745, 135, 54, 58, blue, 2.5, 2),
      arrow(524, 240, 685, 180, blue),
      box(540, 256, 410, 52, "#f0fdf4", green),
      txt(554, 278, "Prereq Doodle: Bacteria Shapes", 16, green, 700),
      circle(830, 284, 7, 7, green, 2, 0),
      path("M 852 284 L 876 284 M 892 288 Q 904 274 916 288", green, 2.5),
    ],
  ]);

  const ch3 = buildCuedScene(scriptData.chapters[2].cues, [
    [
      ...head("3. Kingdom Fungi"),
      moneraProtistaFungiImg(),
      txt(36, 86, "Heterotrophic Eukaryotes (Chitin Walls)", 18, "#64748b"),
      box(36, 100, 488, 94, "#fff7ed", orange),
      txt(50, 128, "Nutrition & Cell Wall:", 21, orange, 700),
      txt(50, 156, "• Chitinous cell wall (no cellulose)", 18, "#334155"),
      txt(50, 182, "• Saprophytes, parasites & lichens", 18, "#475569"),
      circle(875, 135, 54, 58, orange, 2.5, -2),
    ],
    [
      box(36, 204, 488, 98, "#faf5ff", purple),
      txt(50, 232, "Body & 4 Major Classes:", 21, purple, 700),
      txt(50, 260, "• Hyphae -> Mycelium; spore dispersal", 18, "#334155"),
      txt(50, 286, "• Phyco-, Asco-, Basidio-, Deuteromycetes", 18, "#475569"),
      arrow(524, 240, 815, 180, purple),
      box(540, 256, 410, 52, "#fff7ed", orange),
      txt(554, 278, "Mini-Topic: Mycorrhiza Symbiosis", 16, orange, 700),
      txt(554, 298, "Fungi (water/P) <-> Plant roots (sugar)", 15, "#334155"),
    ],
  ]);

  const ch4 = buildCuedScene(scriptData.chapters[3].cues, [
    [
      ...head("4. Viruses, Viroids & Lichens"),
      bacteriophageImg(),
      txt(36, 86, "Acellular Entities Outside 5 Kingdoms", 18, "#64748b"),
      box(36, 100, 488, 94, "#fef2f2", "#e74c3c"),
      txt(50, 128, "Viruses: Acellular Obligate Parasites", 21, "#b91c1c", 700),
      txt(50, 156, "• Protein capsid enclosing DNA or RNA", 18, "#334155"),
      txt(50, 182, "• Inert outside host; hijack host cell", 18, "#475569"),
      circle(745, 82, 55, 44, "#e74c3c", 2.5, 0),
      arrow(524, 130, 686, 86, "#e74c3c"),
    ],
    [
      box(36, 204, 488, 98, "#f0fdf4", green),
      txt(50, 232, "Viroids & Lichens:", 21, green, 700),
      txt(50, 260, "• Viroids: Free infectious RNA (no capsid)", 18, "#334155"),
      txt(50, 286, "• Lichens: Algae (food) + Fungi (shelter)", 18, "#334155"),
      box(540, 256, 410, 52, "#fef2f2", "#e74c3c"),
      txt(554, 278, "Mini-Topic: Prions (Misfolded Protein)", 16, "#b91c1c", 700),
      txt(554, 298, "No DNA/RNA — causes mad cow disease", 15, "#334155"),
    ],
  ]);

  return [
    {
      id: "bio-class-ch1",
      title: scriptData.chapters[0].title,
      seconds: 18.38,
      narration: scriptData.chapters[0].cues.map((c) => c.text).join(" "),
      cues: ch1.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: biologicalClassificationRegions,
      marks: ch1.marks,
    },
    {
      id: "bio-class-ch2",
      title: scriptData.chapters[1].title,
      seconds: 24.28,
      narration: scriptData.chapters[1].cues.map((c) => c.text).join(" "),
      cues: ch2.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: biologicalClassificationRegions,
      marks: ch2.marks,
    },
    {
      id: "bio-class-ch3",
      title: scriptData.chapters[2].title,
      seconds: 24.29,
      narration: scriptData.chapters[2].cues.map((c) => c.text).join(" "),
      cues: ch3.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: biologicalClassificationRegions,
      marks: ch3.marks,
    },
    {
      id: "bio-class-ch4",
      title: scriptData.chapters[3].title,
      seconds: 20,
      narration: scriptData.chapters[3].cues.map((c) => c.text).join(" "),
      cues: ch4.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: biologicalClassificationRegions,
      marks: ch4.marks,
    },
  ];
}
