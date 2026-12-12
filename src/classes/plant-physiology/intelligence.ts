import type { DiagramRegion } from "@/lib/types";

export const plantPhysiologyRegions: DiagramRegion[] = [
  {
    id: "photosynthesis",
    label: "Photosynthesis (Chloroplast)",
    color: "#2ed573",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["chloroplast", "thylakoid", "stroma", "calvin cycle", "light reaction"],
    note: "Light reactions in thylakoids generate ATP and NADPH; the Calvin cycle in the stroma fixes CO2 into glucose."
  },
  {
    id: "respiration",
    label: "Mitochondrial Respiration",
    color: "#e74c3c",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["mitochondria", "krebs cycle", "glycolysis", "atp", "electron transport"],
    note: "Aerobic respiration oxidizes pyruvate via the Krebs cycle and ETS in mitochondria to produce ATP."
  },
  {
    id: "xylem-phloem",
    label: "Xylem & Phloem Transport",
    color: "#3b82f6",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["xylem", "phloem", "transpiration", "translocation", "sieve tube"],
    note: "Xylem conducts water upward via transpiration pull; phloem translocates sucrose bidirectionally via pressure flow."
  }
];
