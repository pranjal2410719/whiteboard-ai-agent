import type { DiagramRegion } from "@/lib/types";

export const theLivingWorldRegions: DiagramRegion[] = [
  {
    id: "characteristics-life",
    label: "Characteristics of Life",
    color: "#2ed573",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["metabolism", "consciousness", "cellular organization", "growth", "reproduction"],
    note: "Defining features of living organisms: metabolism, cellular organization, and consciousness."
  },
  {
    id: "biodiversity-taxonomy",
    label: "Biodiversity & Taxonomy",
    color: "#3b82f6",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["taxonomy", "systematics", "binomial nomenclature", "linnaeus"],
    note: "Taxonomy encompasses characterization, identification, classification, and binomial nomenclature."
  },
  {
    id: "taxonomic-hierarchy",
    label: "Taxonomic Hierarchy",
    color: "#8a6a9e",
    x: 540,
    y: 20,
    w: 400,
    h: 300,
    aliases: ["kingdom", "phylum", "class", "order", "family", "genus", "species"],
    note: "The 7-rank taxonomic hierarchy from Kingdom down to Species."
  }
];
