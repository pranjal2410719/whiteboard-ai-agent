import type { CurriculumSubject } from "../../types";

export const mathematicsSubject: CurriculumSubject = {
  id: "mathematics",
  name: "Mathematics",
  icon: "Cpu",
  description: "Class 11 NCERT Mathematics: Trigonometric Functions.",
  color: "blue",
  chapters: [
    {
      id: "trigonometric-functions",
      title: "1. Trigonometric Functions",
      description: "Radian measure, trigonometric identities, right-angled triangle geometry, and general solutions.",
      topics: [
        {
          id: "trigonometric-ratios",
          title: "Trigonometry & Right Triangles",
          description: "Master sine, cosine, tangent ratios (SOH-CAH-TOA), reference angle θ, and the Pythagorean identity.",
          assetKey: "trigonometry-diagram",
          learningObjectives: [
            "Identify hypotenuse, opposite, and adjacent sides relative to reference angle θ.",
            "Compute sin(θ), cos(θ), and tan(θ) using SOH-CAH-TOA.",
            "Derive and apply the Pythagorean identity sin²θ + cos²θ = 1."
          ],
          mandatoryConcepts: ["Hypotenuse", "Opposite & Adjacent", "SOH-CAH-TOA", "sin²θ + cos²θ = 1"],
          defaultLevel: "intermediate",
          keyLandmarks: ["hypotenuse", "opposite", "adjacent", "angle-theta", "right-angle"],
          formulas: ["sin(θ) = Opp / Hyp", "cos(θ) = Adj / Hyp", "sin²θ + cos²θ = 1"],
          suggestedPrompts: [
            "Explain SOH-CAH-TOA with a 3-4-5 triangle",
            "How do you find sin(θ) and cos(θ) from a right triangle?"
          ]
        }
      ]
    },
    {
      id: "sets",
      title: "1. Sets",
      description: "Set representations, subsets, Venn diagrams, and set operations.",
      topics: [
        {
          id: "sets",
          title: "Sets",
          description: "Set representations, subsets, Venn diagrams, and set operations.",
          assetKey: "sets",
          learningObjectives: [
            "Represent sets in roster and set-builder forms.",
            "Perform union, intersection, difference, and complement operations using Venn diagrams."
          ],
          mandatoryConcepts: ["Roster & Set-Builder", "Subsets & Power Set", "Venn Diagrams", "Set Operations"],
          defaultLevel: "intermediate",
          keyLandmarks: ["set-representations", "venn-diagrams", "set-operations"],
          formulas: ["n(A ∪ B) = n(A) + n(B) - n(A ∩ B)"],
          misconceptions: ["The empty set ∅ is a subset of every set."],
          suggestedPrompts: ["How do De Morgan's laws work for sets?"]
        }
      ]
    },
    {
      id: "relations-and-functions",
      title: "2. Relations and Functions",
      description: "Ordered pairs, Cartesian products, domain, range, and types of functions.",
      topics: [
        {
          id: "relations-and-functions",
          title: "Relations and Functions",
          description: "Ordered pairs, Cartesian products, domain, range, and types of functions.",
          assetKey: "relations-and-functions",
          learningObjectives: [
            "Compute Cartesian products A × B and identify relations.",
            "Distinguish functions from general relations and determine domain and range."
          ],
          mandatoryConcepts: ["Cartesian Product", "Relations", "Domain & Range", "Types of Functions"],
          defaultLevel: "intermediate",
          keyLandmarks: ["cartesian-product", "domain-range", "function-graphs"],
          formulas: ["n(A × B) = n(A) × n(B)"],
          misconceptions: ["Every function is a relation, but not every relation is a function."],
          suggestedPrompts: ["How do I find the domain and range of a function?"]
        }
      ]
    },
    {
      id: "limits-and-derivatives",
      title: "13. Limits and Derivatives",
      description: "Intuitive limits, standard limit formulas, first principles, and differentiation rules.",
      topics: [
        {
          id: "limits-and-derivatives",
          title: "Limits and Derivatives",
          description: "Intuitive limits, standard limit formulas, first principles, and differentiation rules.",
          assetKey: "limits-and-derivatives",
          learningObjectives: [
            "Evaluate limits using algebraic factorization and standard trigonometric limits.",
            "Compute derivatives from first principles and apply product, quotient, and chain rules."
          ],
          mandatoryConcepts: ["Left & Right Limits", "Standard Limits", "First Principles", "Differentiation Rules"],
          defaultLevel: "intermediate",
          keyLandmarks: ["limit-definition", "first-principles", "derivative-rules"],
          formulas: ["lim(x→0) sin(x)/x = 1", "d/dx(x^n) = n·x^(n-1)"],
          misconceptions: ["A limit can exist at a point even if the function is undefined at that point."],
          suggestedPrompts: ["How do I evaluate limits of 0/0 indeterminate forms?"]
        }
      ]
    }
  ]
};
