import type { BoardMark, BoardPage, LessonCue } from "@/lib/types";
import { head, txt, box, circle, arrow, path, penHighlight, green, blue, orange, purple } from "../helpers";
import { cellUnitRegions } from "./intelligence";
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

const prokaryoticImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/cell-unit-of-life/prokaryotic_cell.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Prokaryotic Cell Structure",
});

const fluidMosaicImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/cell-unit-of-life/fluid_mosaic_model.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Fluid Mosaic Model of Plasma Membrane",
});

const eukaryoticImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/cell-unit-of-life/eukaryotic_cell_organelles.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Eukaryotic Cell Organelles",
});

export const cellUnitInitialBoard: BoardPage = {
  id: "cell-unit-initial",
  title: "Cell: The Unit of Life",
  seconds: 26.25,
  narration: scriptData.summary,
  cues: [],
  ink: [],
  cursor: { x: 745, y: 170 },
  regions: cellUnitRegions,
  marks: [
    ...head("Cell: The Unit of Life"),
    txt(36, 86, "Prokaryotes, Fluid Mosaic Membrane & Organelles", 18, "#64748b"),
    box(36, 102, 488, 196, "#eff6ff", "#2563eb"),
    txt(52, 130, "Key Concepts:", 22, "#1d4ed8", 700),
    txt(52, 164, "1. Prokaryotic vs Eukaryotic Cells", 19, "#334155"),
    txt(52, 196, "2. Fluid Mosaic Model (Singer-Nicolson)", 19, "#334155"),
    txt(52, 228, "3. Passive vs Active Transport", 19, "#334155"),
    txt(52, 260, "4. Endomembrane & Mitochondria", 19, "#334155"),
    eukaryoticImg(),
    box(540, 256, 410, 52, "#f0fdf4", green),
    txt(554, 278, "Prereq Doodle: Cell Theory (1838-55)", 16, green, 700),
    txt(554, 298, "All cells arise from pre-existing cells", 15, "#334155"),
  ],
};

export function buildCellUnitScenes(): BoardPage[] {
  const ch1 = buildCuedScene(scriptData.chapters[0].cues, [
    [
      ...head("1. Prokaryotic vs Eukaryotic"),
      prokaryoticImg(),
      txt(36, 86, "Comparing Cellular Complexity", 18, "#64748b"),
      box(36, 100, 488, 94, "#f0fdf4", green),
      txt(50, 128, "Prokaryotes: Nucleoid (No Membrane)", 21, green, 700),
      txt(50, 156, "• 70S ribosomes, plasmids & mesosomes", 18, "#334155"),
      txt(50, 182, "• Bacteria, cyanobacteria & mycoplasma", 18, "#475569"),
      circle(745, 135, 65, 45, green, 2.5, -2),
      arrow(524, 140, 675, 138, green),
    ],
    [
      box(36, 204, 488, 98, "#eff6ff", blue),
      txt(50, 232, "Eukaryotes: True Membrane Nucleus", 21, blue, 700),
      txt(50, 260, "• 80S ribosomes & organelles", 18, "#334155"),
      txt(50, 286, "• Plant, animal, fungal & protist cells", 18, "#475569"),
      path("M 50 238 L 395 238", blue, 3),
      box(540, 256, 410, 52, "#f0fdf4", green),
      txt(554, 278, "Mini-Topic: 70S vs 80S Ribosomes", 16, green, 700),
      txt(554, 298, "S = Svedberg unit (sedimentation rate)", 15, "#334155"),
    ],
  ]);

  const ch2 = buildCuedScene(scriptData.chapters[1].cues, [
    [
      ...head("2. Fluid Mosaic Model"),
      fluidMosaicImg(),
      txt(36, 86, "Singer & Nicolson (1972)", 18, "#64748b"),
      box(36, 100, 488, 94, "#eff6ff", blue),
      txt(50, 128, "Phospholipid Bilayer: Quasi-Fluid", 21, blue, 700),
      txt(50, 156, "• Hydrophilic heads face outward", 18, "#334155"),
      txt(50, 182, "• Hydrophobic tails face inward", 18, "#475569"),
      circle(695, 125, 70, 45, blue, 2.5, 0),
      arrow(524, 138, 622, 128, blue),
    ],
    [
      box(36, 204, 488, 98, "#faf5ff", purple),
      txt(50, 232, "Proteins: Integral & Peripheral", 21, purple, 700),
      txt(50, 260, "• Lateral movement -> permeability", 18, "#334155"),
      txt(50, 286, "• Channels, carriers & receptors", 18, "#475569"),
      circle(805, 145, 48, 65, purple, 2.5, 2),
      arrow(524, 242, 755, 175, purple),
      box(540, 256, 410, 52, "#eff6ff", blue),
      txt(554, 278, "Prereq Doodle: Amphipathic Lipid", 16, blue, 700),
      circle(855, 280, 9, 9, blue, 2, 0),
      path("M 851 289 L 851 304 M 859 289 L 859 304", blue, 2),
      txt(875, 294, "Head+Tail", 15, "#334155"),
    ],
  ]);

  const ch3 = buildCuedScene(scriptData.chapters[2].cues, [
    [
      ...head("3. Membrane Transport"),
      fluidMosaicImg(),
      txt(36, 86, "How Molecules Cross the Bilayer", 18, "#64748b"),
      box(36, 100, 488, 94, "#f0fdf4", green),
      txt(50, 128, "Passive Transport (No ATP)", 21, green, 700),
      txt(50, 156, "• Diffusion & Osmosis (High -> Low)", 18, "#334155"),
      txt(50, 182, "• Down the concentration gradient", 18, "#475569"),
      arrow(745, 58, 745, 215, green),
    ],
    [
      box(36, 204, 488, 98, "#fff7ed", orange),
      txt(50, 232, "Active Transport (Requires ATP)", 21, orange, 700),
      txt(50, 260, "• Na+/K+ pump against gradient", 18, "#334155"),
      txt(50, 286, "• Low -> High using ATP energy", 18, "#475569"),
      circle(810, 145, 44, 62, orange, 2.5, -2),
      arrow(524, 244, 764, 175, orange),
      box(540, 256, 410, 52, "#fff7ed", orange),
      txt(554, 278, "Mini-Topic: Na+/K+ Pump Ratio", 16, orange, 700),
      txt(554, 298, "3 Na+ out  :  2 K+ in  per 1 ATP", 15, "#334155"),
    ],
  ]);

  const ch4 = buildCuedScene(scriptData.chapters[3].cues, [
    [
      ...head("4. Eukaryotic Organelles"),
      eukaryoticImg(),
      txt(36, 86, "Endomembrane System & Energy", 18, "#64748b"),
      box(36, 100, 488, 94, "#faf5ff", purple),
      txt(50, 128, "Endomembrane System:", 21, purple, 700),
      txt(50, 156, "• ER -> Golgi -> Lysosomes -> Vacuoles", 18, "#334155"),
      txt(50, 182, "• Protein & lipid synthesis", 18, "#475569"),
      circle(745, 135, 78, 55, purple, 2.5, 0),
    ],
    [
      box(36, 204, 488, 98, "#f0fdf4", green),
      txt(50, 232, "Energy Organelles (Semi-Auto):", 21, green, 700),
      txt(50, 260, "• Mitochondria: Aerobic resp -> ATP", 18, "#334155"),
      txt(50, 286, "• Plastids: Chloroplasts (plants)", 18, "#475569"),
      box(540, 256, 410, 52, "#faf5ff", purple),
      txt(554, 278, "Mini-Topic: Endosymbiont Theory", 16, purple, 700),
      txt(554, 298, "Mitochondria & plastids have own DNA!", 15, "#334155"),
    ],
  ]);

  return [
    {
      id: "cell-unit-ch1",
      title: scriptData.chapters[0].title,
      seconds: 21.25,
      narration: scriptData.chapters[0].cues.map((c) => c.text).join(" "),
      cues: ch1.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: cellUnitRegions,
      marks: ch1.marks,
    },
    {
      id: "cell-unit-ch2",
      title: scriptData.chapters[1].title,
      seconds: 18.12,
      narration: scriptData.chapters[1].cues.map((c) => c.text).join(" "),
      cues: ch2.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: cellUnitRegions,
      marks: ch2.marks,
    },
    {
      id: "cell-unit-ch3",
      title: scriptData.chapters[2].title,
      seconds: 18.11,
      narration: scriptData.chapters[2].cues.map((c) => c.text).join(" "),
      cues: ch3.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: cellUnitRegions,
      marks: ch3.marks,
    },
    {
      id: "cell-unit-ch4",
      title: scriptData.chapters[3].title,
      seconds: 20,
      narration: scriptData.chapters[3].cues.map((c) => c.text).join(" "),
      cues: ch4.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: cellUnitRegions,
      marks: ch4.marks,
    },
  ];
}
