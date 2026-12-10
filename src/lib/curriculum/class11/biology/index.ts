import type { CurriculumSubject } from "../../types";

export const biologySubject: CurriculumSubject = {
  id: "biology",
  name: "Biology",
  icon: "Microscope",
  description: "Class 11 NCERT Biology: Cell Structure and Functions.",
  color: "green",
  chapters: [
    {
      id: "cellular-biology",
      title: "1. Cell: Structure and Functions",
      description: "Eukaryotic cell architecture, organelles, and cellular respiration.",
      topics: [
        {
          id: "human-cell-organelles",
          title: "The Human Cell & Organelles",
          description: "Explore the internal architecture of human cells: membrane, nucleus, mitochondria, ER, and Golgi.",
          assetKey: "cell-diagram",
          learningObjectives: [
            "Identify the boundary role of the selectively permeable lipid bilayer cell membrane.",
            "Understand the nucleus as the genomic repository housing DNA.",
            "Explain oxidative phosphorylation producing ATP in mitochondria.",
            "Follow the protein synthesis pipeline from Rough ER to Golgi packaging."
          ],
          mandatoryConcepts: [
            "Cell Membrane (Lipid Bilayer)",
            "Nucleus & Genetic Material",
            "Mitochondria (ATP Powerhouse)",
            "Rough Endoplasmic Reticulum",
            "Golgi Body / Apparatus",
            "Cytoplasm / Cytosol"
          ],
          defaultLevel: "intermediate",
          keyLandmarks: ["cell-membrane", "nucleus", "mitochondria", "rough-er", "golgi-body", "cytoplasm"],
          formulas: ["Cellular Respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 36-38 ATP"],
          misconceptions: ["Human cells do not possess rigid cell walls."],
          suggestedPrompts: [
            "What is the function of the rough endoplasmic reticulum?",
            "How does the Golgi body package synthesized proteins?"
          ]
        }
      ]
    }
  ]
};
