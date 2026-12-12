import type { BoardMark, BoardPage, LessonCue } from "@/lib/types";
import { head, txt, box, circle, arrow, path, penHighlight, green, blue, orange, purple } from "../helpers";
import { plantPhysiologyRegions } from "./intelligence";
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

const photosynthesisImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/plant-physiology/photosynthesis_overview.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Photosynthesis Overview",
});

const respirationImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/plant-physiology/mitochondrion_respiration.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Mitochondrion Respiration",
});

const transportImg = (): BoardMark => ({
  type: "image",
  src: "/assets/biology/plant-physiology/xylem_phloem_transport.svg",
  x: 540,
  y: 18,
  w: 410,
  h: 232,
  alt: "Xylem and Phloem Transport",
});

export const plantPhysiologyInitialBoard: BoardPage = {
  id: "plant-phys-initial",
  title: "Plant Physiology",
  seconds: 22.33,
  narration: scriptData.summary,
  cues: [],
  ink: [],
  cursor: { x: 745, y: 170 },
  regions: plantPhysiologyRegions,
  marks: [
    ...head("Plant Physiology"),
    txt(36, 86, "Photosynthesis, Respiration & Vascular Transport", 18, "#64748b"),
    box(36, 102, 488, 196, "#f0fdf4", "#16a34a"),
    txt(52, 130, "Core Plant Processes:", 22, "#15803d", 700),
    txt(52, 164, "1. Photosynthesis — Light & Calvin Cycle", 19, "#334155"),
    txt(52, 196, "2. Respiration — Glycolysis, Krebs & ETS", 19, "#334155"),
    txt(52, 228, "3. Xylem — Unidirectional Water Flow", 19, "#334155"),
    txt(52, 260, "4. Phloem — Bidirectional Sugar Flow", 19, "#334155"),
    photosynthesisImg(),
    box(540, 256, 410, 52, "#eff6ff", blue),
    txt(554, 278, "Prereq Doodle: Stomata Gas Exchange", 16, blue, 700),
    txt(554, 298, "CO2 in  <->  O2 & H2O vapor out", 15, "#334155"),
  ],
};

export function buildPlantPhysiologyScenes(): BoardPage[] {
  const ch1 = buildCuedScene(scriptData.chapters[0].cues, [
    [
      ...head("1. Photosynthesis Overview"),
      photosynthesisImg(),
      txt(36, 86, "6CO₂ + 6H₂O -> C₆H₁₂O₆ + 6O₂", 18, "#64748b"),
      box(36, 100, 488, 94, "#f0fdf4", green),
      txt(50, 128, "Light Reactions (Thylakoid):", 21, green, 700),
      txt(50, 156, "• Splits H₂O & releases O₂", 18, "#334155"),
      txt(50, 182, "• Produces ATP & NADPH carriers", 18, "#475569"),
      circle(645, 135, 58, 52, green, 2.5, -2),
      arrow(524, 140, 585, 138, green),
    ],
    [
      box(36, 204, 488, 98, "#eff6ff", blue),
      txt(50, 232, "Calvin Cycle (Chloroplast Stroma):", 21, blue, 700),
      txt(50, 260, "• Fixes CO₂ into glucose (ATP+NADPH)", 18, "#334155"),
      txt(50, 286, "• Catalyzed by RuBisCO enzyme", 18, "#475569"),
      circle(835, 135, 58, 52, blue, 2.5, 2),
      arrow(524, 242, 775, 165, blue),
      box(540, 256, 410, 52, "#f0fdf4", green),
      txt(554, 278, "Mini-Topic: Chlorophyll a & b", 16, green, 700),
      txt(554, 298, "Absorbs red & blue; reflects green!", 15, "#334155"),
    ],
  ]);

  const ch2 = buildCuedScene(scriptData.chapters[1].cues, [
    [
      ...head("2. Respiration in Plants"),
      respirationImg(),
      txt(36, 86, "Continuous ATP Generation (24/7)", 18, "#64748b"),
      box(36, 100, 488, 94, "#fff7ed", orange),
      txt(50, 128, "Glycolysis: Glucose -> 2 Pyruvate", 21, orange, 700),
      txt(50, 156, "• Net 2 ATP + 2 NADH (no O₂)", 18, "#334155"),
      txt(50, 182, "• Common pathway in all cells", 18, "#475569"),
      path("M 50 134 L 415 134", orange, 3),
    ],
    [
      box(36, 204, 488, 98, "#faf5ff", purple),
      txt(50, 232, "Krebs Cycle & ETS (Mitochondria):", 21, purple, 700),
      txt(50, 260, "• Complete oxidation -> up to 38 ATP", 18, "#334155"),
      txt(50, 286, "• Releases CO₂ & H₂O byproducts", 18, "#475569"),
      circle(745, 135, 80, 55, purple, 2.5, -1),
      arrow(524, 242, 662, 165, purple),
      box(540, 256, 410, 52, "#fff7ed", orange),
      txt(554, 278, "Mini-Topic: ATP = Energy Currency", 16, orange, 700),
      txt(554, 298, "ATP -> ADP + Pi releases ~30.5 kJ/mol", 15, "#334155"),
    ],
  ]);

  const ch3 = buildCuedScene(scriptData.chapters[2].cues, [
    [
      ...head("3. Xylem Water Transport"),
      transportImg(),
      txt(36, 86, "Cohesion-Tension-Transpiration Pull", 18, "#64748b"),
      box(36, 100, 488, 94, "#eff6ff", blue),
      txt(50, 128, "Unidirectional (Roots -> Leaves):", 21, blue, 700),
      txt(50, 156, "• Transpiration creates negative pull", 18, "#334155"),
      txt(50, 182, "• Water moves up against gravity", 18, "#475569"),
      arrow(645, 225, 645, 58, blue),
    ],
    [
      box(36, 204, 488, 98, "#f0fdf4", green),
      txt(50, 232, "Cohesion & Adhesion Forces:", 21, green, 700),
      txt(50, 260, "• Cohesion: H₂O sticks to H₂O", 18, "#334155"),
      txt(50, 286, "• Adhesion: H₂O clings to xylem", 18, "#475569"),
      circle(645, 140, 46, 75, green, 2.5, 0),
      box(540, 256, 410, 52, "#eff6ff", blue),
      txt(554, 278, "Prereq Doodle: Root Hair Osmosis", 16, blue, 700),
      txt(554, 298, "Soil (high water) -> Root (low water)", 15, "#334155"),
    ],
  ]);

  const ch4 = buildCuedScene(scriptData.chapters[3].cues, [
    [
      ...head("4. Phloem Sugar Translocation"),
      transportImg(),
      txt(36, 86, "Munch's Pressure Flow Hypothesis", 18, "#64748b"),
      box(36, 100, 488, 94, "#f0fdf4", green),
      txt(50, 128, "Bidirectional (Source <-> Sink):", 21, green, 700),
      txt(50, 156, "• Active sucrose loading at leaves", 18, "#334155"),
      txt(50, 182, "• Osmosis raises turgor pressure", 18, "#475569"),
      arrow(840, 65, 840, 215, green),
      arrow(860, 215, 860, 65, green),
    ],
    [
      box(36, 204, 488, 98, "#faf5ff", purple),
      txt(50, 232, "Bulk Flow Through Sieve Tubes:", 21, purple, 700),
      txt(50, 260, "• High turgor pushes sap to sinks", 18, "#334155"),
      txt(50, 286, "• Unloading at roots & fruits", 18, "#475569"),
      box(540, 256, 410, 52, "#faf5ff", purple),
      txt(554, 278, "Mini-Topic: Companion Cells", 16, purple, 700),
      txt(554, 298, "Nucleated helpers load sucrose into sieve", 15, "#334155"),
    ],
  ]);

  return [
    {
      id: "plant-phys-ch1",
      title: scriptData.chapters[0].title,
      seconds: 21.24,
      narration: scriptData.chapters[0].cues.map((c) => c.text).join(" "),
      cues: ch1.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: plantPhysiologyRegions,
      marks: ch1.marks,
    },
    {
      id: "plant-phys-ch2",
      title: scriptData.chapters[1].title,
      seconds: 19.6,
      narration: scriptData.chapters[1].cues.map((c) => c.text).join(" "),
      cues: ch2.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: plantPhysiologyRegions,
      marks: ch2.marks,
    },
    {
      id: "plant-phys-ch3",
      title: scriptData.chapters[2].title,
      seconds: 20.16,
      narration: scriptData.chapters[2].cues.map((c) => c.text).join(" "),
      cues: ch3.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: plantPhysiologyRegions,
      marks: ch3.marks,
    },
    {
      id: "plant-phys-ch4",
      title: scriptData.chapters[3].title,
      seconds: 20,
      narration: scriptData.chapters[3].cues.map((c) => c.text).join(" "),
      cues: ch4.cues,
      ink: [],
      cursor: { x: 745, y: 170 },
      regions: plantPhysiologyRegions,
      marks: ch4.marks,
    },
  ];
}
