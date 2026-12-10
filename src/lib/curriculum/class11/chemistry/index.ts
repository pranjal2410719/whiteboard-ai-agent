import type { CurriculumSubject } from "../../types";

export const chemistrySubject: CurriculumSubject = {
  id: "chemistry",
  name: "Chemistry",
  icon: "Atom",
  description: "Class 11 NCERT Chemistry: Mole Concept, Atomic Structure, Chemical Bonding, Thermodynamics, Equilibrium & Organic Chemistry.",
  color: "green",
  chapters: [
    {
      id: "basic-concepts-chemistry",
      title: "1. Some Basic Concepts of Chemistry",
      description: "Mole concept, molar mass, stoichiometry, and limiting reagents.",
      topics: [
        {
          id: "mole-concept-stoichiometry",
          title: "Mole Concept & Stoichiometry",
          description: "Avogadro's number, empirical vs molecular formula, molarity, and limiting reagent.",
          assetKey: null,
          learningObjectives: ["Calculate moles, molarity, and identify limiting reagents in reactions."],
          mandatoryConcepts: ["Avogadro's Number", "Molar Mass", "Limiting Reagent", "Molarity vs Molality"],
          defaultLevel: "beginner",
          keyLandmarks: [],
          formulas: ["n = m / M", "Molarity (M) = n / V(L)"],
          suggestedPrompts: ["How do you identify the limiting reagent in a chemical reaction?"]
        }
      ]
    },
    {
      id: "structure-of-atom",
      title: "2. Structure of Atom",
      description: "Bohr's model, quantum mechanical model, quantum numbers, and electronic configuration.",
      topics: [
        {
          id: "quantum-numbers-orbitals",
          title: "Quantum Numbers & Atomic Orbitals",
          description: "n, l, m, s quantum numbers, Aufbau principle, Pauli exclusion, and Hund's rule.",
          assetKey: null,
          learningObjectives: ["Write electronic configurations using Aufbau, Pauli, and Hund's rules."],
          mandatoryConcepts: ["Bohr's Model", "Quantum Numbers", "s, p, d Orbitals", "Hund's Rule"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          formulas: ["E_n = -13.6 Z² / n² eV", "λ = h / mv"],
          suggestedPrompts: ["Why does Chromium (Z=24) have an anomalous electronic configuration?"]
        }
      ]
    },
    {
      id: "chemical-bonding",
      title: "3. Chemical Bonding & Molecular Structure",
      description: "Ionic/covalent bonds, VSEPR theory, hybridization, and Molecular Orbital Theory.",
      topics: [
        {
          id: "vsepr-and-hybridization",
          title: "VSEPR Theory & Hybridization",
          description: "Predicting molecular geometry (sp, sp², sp³), bond angles, and dipole moment.",
          assetKey: null,
          learningObjectives: ["Predict molecular shapes using VSEPR and hybridization."],
          mandatoryConcepts: ["VSEPR Theory", "sp, sp², sp³ Hybridization", "Sigma & Pi Bonds", "Hydrogen Bonding"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          suggestedPrompts: ["Why is the bond angle in H₂O (104.5°) smaller than in CH₄ (109.5°)?"]
        }
      ]
    },
    {
      id: "thermodynamics-chemistry",
      title: "4. Chemical Thermodynamics",
      description: "Enthalpy, Hess's law, entropy, and Gibbs free energy spontaneity.",
      topics: [
        {
          id: "enthalpy-entropy-gibbs",
          title: "Enthalpy, Entropy & Gibbs Free Energy",
          description: "ΔH, ΔS, and ΔG = ΔH - TΔS for predicting reaction spontaneity.",
          assetKey: null,
          learningObjectives: ["Determine spontaneity of reactions using ΔG."],
          mandatoryConcepts: ["Enthalpy (ΔH)", "Hess's Law", "Entropy (ΔS)", "Gibbs Free Energy (ΔG)"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          formulas: ["ΔG = ΔH - TΔS"],
          suggestedPrompts: ["When is a reaction spontaneous at all temperatures?"]
        }
      ]
    },
    {
      id: "equilibrium",
      title: "5. Equilibrium",
      description: "Chemical equilibrium (Kc, Kp), Le Chatelier's principle, and ionic equilibrium (pH, buffers).",
      topics: [
        {
          id: "le-chatelier-and-ph",
          title: "Le Chatelier's Principle & Ionic Equilibrium",
          description: "Shifts in equilibrium, pH scale, Ostwald's dilution law, and buffer solutions.",
          assetKey: null,
          learningObjectives: ["Predict equilibrium shifts and calculate pH of weak acids/buffers."],
          mandatoryConcepts: ["Kc & Kp", "Le Chatelier's Principle", "pH & pOH", "Buffer Solution"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          formulas: ["pH = -log[H⁺]", "Kp = Kc(RT)^Δn"],
          suggestedPrompts: ["How does increasing pressure affect the Haber process equilibrium?"]
        }
      ]
    },
    {
      id: "redox-reactions",
      title: "6. Redox Reactions",
      description: "Oxidation number, balancing redox equations, and standard electrode potential.",
      topics: [
        {
          id: "oxidation-number-balancing",
          title: "Oxidation Numbers & Balancing Redox",
          description: "Half-reaction method and oxidation number method in acidic/basic media.",
          assetKey: null,
          learningObjectives: ["Balance redox reactions in acidic and basic solutions."],
          mandatoryConcepts: ["Oxidation & Reduction", "Oxidation State", "Oxidizing Agent"],
          defaultLevel: "beginner",
          keyLandmarks: [],
          suggestedPrompts: ["How do you balance a redox reaction using the half-reaction method?"]
        }
      ]
    },
    {
      id: "organic-chemistry-basics",
      title: "7. Organic Chemistry: Basic Principles",
      description: "IUPAC nomenclature, isomerism, inductive/resonance effects, and reaction intermediates.",
      topics: [
        {
          id: "iupac-isomerism-effects",
          title: "IUPAC Naming, Isomerism & Electronic Effects",
          description: "Carbocations, carbanions, inductive (+I/-I), resonance, and hyperconjugation.",
          assetKey: null,
          learningObjectives: ["Name organic compounds using IUPAC rules and compare carbocation stability."],
          mandatoryConcepts: ["IUPAC Nomenclature", "Structural & Stereoisomerism", "Inductive Effect", "Resonance"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          suggestedPrompts: ["Why is a tertiary carbocation more stable than a primary carbocation?"]
        }
      ]
    },
    {
      id: "hydrocarbons",
      title: "8. Hydrocarbons",
      description: "Alkanes, alkenes, alkynes, and aromatic hydrocarbons (benzene).",
      topics: [
        {
          id: "alkanes-alkenes-aromatic",
          title: "Alkanes, Alkenes, Alkynes & Benzene",
          description: "Markovnikov's rule, ozonolysis, and electrophilic aromatic substitution.",
          assetKey: null,
          learningObjectives: ["Apply Markovnikov's rule and explain aromaticity (Hückel's rule)."],
          mandatoryConcepts: ["Markovnikov's Rule", "Ozonolysis", "Hückel's Rule (4n+2 π)", "Electrophilic Substitution"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          suggestedPrompts: ["Explain Markovnikov's rule with an example of propene + HBr."]
        }
      ]
    }
  ]
};
