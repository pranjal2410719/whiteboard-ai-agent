import type { DiagramRegion } from "@/lib/types";

export const cellUnitRegions: DiagramRegion[] = [
  {
    id: "prokaryotic-cell",
    label: "Prokaryotic Cell",
    color: "#2ed573",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["nucleoid", "plasmid", "mesosome", "flagellum", "prokaryote"],
    note: "A prokaryotic bacterial cell with cell envelope, nucleoid DNA, 70S ribosomes, and plasmids."
  },
  {
    id: "fluid-mosaic",
    label: "Fluid Mosaic Membrane",
    color: "#3b82f6",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["phospholipid", "bilayer", "channel protein", "plasma membrane", "fluid mosaic"],
    note: "Singer & Nicolson's Fluid Mosaic Model showing the phospholipid bilayer and integral membrane proteins."
  },
  {
    id: "eukaryotic-organelles",
    label: "Eukaryotic Organelles",
    color: "#e74c3c",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["nucleus", "golgi", "endoplasmic reticulum", "mitochondria", "lysosome"],
    note: "Compartmentalized eukaryotic cell organelles including nucleus, ER, Golgi apparatus, and mitochondria."
  }
];
