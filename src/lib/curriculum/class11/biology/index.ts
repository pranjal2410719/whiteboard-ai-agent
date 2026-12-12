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
          title: "Human Cell",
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
        },
        {
          id: "cell-unit-of-life",
          title: "Cell: The Unit of Life",
          description: "Compare prokaryotic and eukaryotic cells, explore the fluid mosaic membrane model, and tour key organelles.",
          assetKey: "cell-unit-of-life",
          learningObjectives: [
            "Distinguish prokaryotic (70S) and eukaryotic (80S) cell architectures.",
            "Explain Singer & Nicolson's Fluid Mosaic Model of the plasma membrane.",
            "Contrast passive diffusion/osmosis with ATP-dependent active transport."
          ],
          mandatoryConcepts: ["Prokaryotic vs Eukaryotic", "Fluid Mosaic Model", "Active vs Passive Transport", "Endomembrane System"],
          defaultLevel: "intermediate",
          keyLandmarks: ["prokaryotic-cell", "fluid-mosaic", "eukaryotic-organelles"],
          formulas: ["Ribosomes: Prokaryote = 70S | Eukaryote = 80S"],
          misconceptions: ["Prokaryotes still have 70S ribosomes even though they lack membrane-bound organelles."],
          suggestedPrompts: ["Explain the Fluid Mosaic Model of the membrane."]
        }
      ]
    },
    {
      id: "diversity-in-living-world",
      title: "2. Diversity in the Living World",
      description: "The Living World & Biological Classification.",
      topics: [
        {
          id: "the-living-world",
          title: "The Living World",
          description: "Defining characteristics of life, biodiversity, binomial nomenclature, and taxonomic hierarchy.",
          assetKey: "the-living-world",
          learningObjectives: [
            "Identify metabolism, cellular organization, and consciousness as defining features of life.",
            "Apply Carolus Linnaeus's rules of binomial nomenclature.",
            "Order the 7-rank taxonomic hierarchy from Kingdom to Species."
          ],
          mandatoryConcepts: ["Metabolism & Consciousness", "Binomial Nomenclature", "Taxonomic Hierarchy"],
          defaultLevel: "beginner",
          keyLandmarks: ["characteristics-life", "biodiversity-taxonomy", "taxonomic-hierarchy"],
          formulas: ["K -> P -> C -> O -> F -> G -> S"],
          misconceptions: ["Growth and reproduction alone are not defining features of life."],
          suggestedPrompts: ["What is binomial nomenclature?"]
        },
        {
          id: "biological-classification",
          title: "Biological Classification",
          description: "Whittaker's Five-Kingdom classification, Monera, Protista, Fungi, and acellular entities.",
          assetKey: "biological-classification",
          learningObjectives: [
            "Classify organisms across Monera, Protista, Fungi, Plantae, and Animalia.",
            "Explain why viruses, viroids, and lichens sit outside the five kingdoms."
          ],
          mandatoryConcepts: ["Five-Kingdom Classification", "Monera & Protista", "Fungi (Chitin)", "Viruses & Viroids"],
          defaultLevel: "intermediate",
          keyLandmarks: ["five-kingdoms", "bacteriophage"],
          formulas: ["Lichen = Algae (Autotroph) + Fungi (Shelter)"],
          misconceptions: ["Viruses are acellular and not placed in any of Whittaker's five kingdoms."],
          suggestedPrompts: ["Why are viruses not in the five kingdoms?"]
        }
      ]
    },
    {
      id: "plant-physiology-unit",
      title: "3. Plant Physiology",
      description: "Photosynthesis, respiration in plants, and xylem/phloem transport.",
      topics: [
        {
          id: "plant-physiology",
          title: "Plant Physiology",
          description: "Light reactions & Calvin cycle, mitochondrial respiration, and xylem/phloem transport.",
          assetKey: "plant-physiology",
          learningObjectives: [
            "Connect light reactions (thylakoid) with the Calvin cycle (stroma).",
            "Trace glycolysis, Krebs cycle, and ETS in plant respiration.",
            "Contrast unidirectional xylem water transport with bidirectional phloem translocation."
          ],
          mandatoryConcepts: ["Photosynthesis", "Cellular Respiration", "Xylem Transpiration Pull", "Phloem Pressure Flow"],
          defaultLevel: "intermediate",
          keyLandmarks: ["photosynthesis", "respiration", "xylem-phloem"],
          formulas: ["6CO2 + 6H2O -> C6H12O6 + 6O2"],
          misconceptions: ["Plants carry out cellular respiration 24/7, both day and night."],
          suggestedPrompts: ["What drives water upward in xylem?"]
        }
      ]
    }
  ]
};
