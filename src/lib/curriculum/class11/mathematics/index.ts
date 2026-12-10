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
        },
        {
          id: "pythagorean-theorem",
          title: "Pythagorean Theorem & Trigonometric Ratios",
          description: "Geometric proof of a² + b² = c² and its bridge to sin²θ + cos²θ = 1.",
          assetKey: "pythagoras-diagram",
          learningObjectives: [
            "Identify legs (a, b) and hypotenuse (c) of a right triangle.",
            "Derive sin²θ + cos²θ = 1 from the Pythagorean theorem."
          ],
          mandatoryConcepts: ["Right Triangle", "Hypotenuse", "a² + b² = c²", "sin²θ + cos²θ = 1"],
          defaultLevel: "beginner",
          keyLandmarks: ["opposite", "adjacent", "hypotenuse", "right-angle"],
          formulas: ["a² + b² = c²", "sin²θ + cos²θ = 1"],
          suggestedPrompts: [
            "Which side is always the longest in a right-angled triangle?",
            "How does the Pythagorean theorem connect to sin²θ + cos²θ = 1?"
          ]
        }
      ]
    }
  ]
};
