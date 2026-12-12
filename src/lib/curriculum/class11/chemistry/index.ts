import type { CurriculumSubject } from "../../types";

export const chemistrySubject: CurriculumSubject = {
  id: "chemistry",
  name: "Chemistry",
  icon: "FlaskConical",
  description: "Class 11 NCERT Chemistry: Atomic Structure, Periodicity, Chemical Bonding, and Stoichiometry.",
  color: "purple",
  chapters: [
    {
      id: "some-basic-concepts-of-chemistry",
      title: "1. Some Basic Concepts of Chemistry",
      description: "Mole concept, stoichiometry, limiting reagents, and laws of chemical combination.",
      topics: [
        {
          id: "basic-concepts-chemistry",
          title: "Some Basic Concepts of Chemistry",
          description: "Mole concept, stoichiometry, limiting reagents, and laws of chemical combination.",
          assetKey: "basic-concepts-chemistry",
          learningObjectives: [
            "Apply Avogadro's number and molar mass to convert between mass, moles, and particles.",
            "Balance chemical equations and identify limiting reagents in reactions.",
            "Calculate empirical and molecular formulas from percentage composition."
          ],
          mandatoryConcepts: ["Mole Concept", "Stoichiometry", "Limiting Reagent", "Empirical Formula"],
          defaultLevel: "intermediate",
          keyLandmarks: ["mole-concept", "stoichiometry", "limiting-reagent"],
          formulas: ["n = m / M", "N = n × N_A (6.022 × 10²³)"],
          misconceptions: ["Molarity depends on temperature because volume changes, whereas molality does not."],
          suggestedPrompts: ["How do I identify the limiting reagent in a reaction?"]
        }
      ]
    },
    {
      id: "structure-of-atom",
      title: "2. Structure of Atom",
      description: "Bohr's model, quantum numbers, electronic configuration, and atomic orbitals.",
      topics: [
        {
          id: "structure-of-atom",
          title: "Structure of Atom",
          description: "Bohr's model, quantum numbers, electronic configuration, and atomic orbitals.",
          assetKey: "structure-of-atom",
          learningObjectives: [
            "Describe Bohr's postulates and hydrogen emission spectrum.",
            "Assign all four quantum numbers (n, l, m_l, m_s) to electrons in orbitals.",
            "Write electronic configurations using Aufbau principle, Pauli exclusion, and Hund's rule."
          ],
          mandatoryConcepts: ["Bohr Model", "Quantum Numbers", "Orbital Shapes", "Aufbau Principle"],
          defaultLevel: "intermediate",
          keyLandmarks: ["bohr-model", "quantum-numbers", "orbital-shapes"],
          formulas: ["E_n = -13.6 / n² eV", "λ = h / (mv)"],
          misconceptions: ["Orbitals are probability density regions, not fixed circular paths."],
          suggestedPrompts: ["Explain the four quantum numbers with an example."]
        }
      ]
    },
    {
      id: "classification-of-elements",
      title: "3. Classification of Elements and Periodicity",
      description: "Modern periodic law, s/p/d/f blocks, atomic radius, ionization enthalpy, and electronegativity.",
      topics: [
        {
          id: "periodic-classification",
          title: "Classification of Elements and Periodicity",
          description: "Modern periodic law, s/p/d/f blocks, atomic radius, ionization enthalpy, and electronegativity.",
          assetKey: "periodic-classification",
          learningObjectives: [
            "Relate electronic configuration to period, group, and block in the periodic table.",
            "Explain periodic trends in atomic radius, ionization enthalpy, and electronegativity."
          ],
          mandatoryConcepts: ["Modern Periodic Law", "s/p/d/f Blocks", "Ionization Enthalpy", "Electronegativity"],
          defaultLevel: "intermediate",
          keyLandmarks: ["periodic-table-blocks", "atomic-radius-trend", "ionization-enthalpy"],
          formulas: ["Z_eff = Z - σ"],
          misconceptions: ["Noble gases have positive electron gain enthalpy, not negative."],
          suggestedPrompts: ["Why does ionization enthalpy generally increase across a period?"]
        }
      ]
    },
    {
      id: "chemical-bonding",
      title: "4. Chemical Bonding and Molecular Structure",
      description: "Ionic and covalent bonds, VSEPR theory, hybridization, and molecular orbital theory.",
      topics: [
        {
          id: "chemical-bonding",
          title: "Chemical Bonding and Molecular Structure",
          description: "Ionic and covalent bonds, VSEPR theory, hybridization, and molecular orbital theory.",
          assetKey: "chemical-bonding",
          learningObjectives: [
            "Predict molecular geometry using VSEPR theory and lone-pair repulsion.",
            "Determine hybridization (sp, sp², sp³) and bond order using MOT."
          ],
          mandatoryConcepts: ["Ionic vs Covalent", "VSEPR Theory", "Hybridization", "Molecular Orbital Theory"],
          defaultLevel: "intermediate",
          keyLandmarks: ["vsepr-shapes", "hybridization", "molecular-orbitals"],
          formulas: ["Bond Order = (N_b - N_a) / 2"],
          misconceptions: ["Lone pair-lone pair repulsion is stronger than bond pair-bond pair repulsion."],
          suggestedPrompts: ["How does VSEPR theory predict the bent shape of H₂O?"]
        }
      ]
    }
  ]
};
