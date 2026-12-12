import type { DiagramRegion } from "@/lib/types";

export const biologicalClassificationRegions: DiagramRegion[] = [
  {
    id: "five-kingdoms",
    label: "Five-Kingdom Tree",
    color: "#2ed573",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["whittaker", "five kingdoms", "monera", "protista", "fungi", "plantae", "animalia"],
    note: "Whittaker's 1969 classification dividing life into Monera, Protista, Fungi, Plantae, and Animalia."
  },
  {
    id: "bacteriophage",
    label: "Bacteriophage Structure",
    color: "#e74c3c",
    x: 560,
    y: 20,
    w: 360,
    h: 300,
    aliases: ["virus", "capsid", "tail fibers", "phage", "bacteriophage"],
    note: "A virus that infects bacteria, featuring an icosahedral protein head enclosing DNA, a collar, sheath, and tail fibers."
  }
];
