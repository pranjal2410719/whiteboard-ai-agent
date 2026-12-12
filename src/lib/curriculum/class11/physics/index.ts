import type { CurriculumSubject } from "../../types";

export const physicsSubject: CurriculumSubject = {
  id: "physics",
  name: "Physics",
  icon: "Atom",
  description: "Class 11 NCERT Physics: Units, Kinematics, Laws of Motion, and Work-Energy.",
  color: "blue",
  chapters: [
    {
      id: "units-and-measurements",
      title: "1. Units and Measurements",
      description: "SI units, dimensional analysis, significant figures, and error propagation.",
      topics: [
        {
          id: "units-and-measurements",
          title: "Units and Measurements",
          description: "SI units, dimensional analysis, significant figures, and error propagation.",
          assetKey: "units-and-measurements",
          learningObjectives: [
            "Identify the 7 SI base units and derive dimensional formulas.",
            "Check dimensional consistency of physical equations.",
            "Calculate absolute, relative, and percentage errors."
          ],
          mandatoryConcepts: ["SI Base Units", "Dimensional Analysis", "Significant Figures", "Error Propagation"],
          defaultLevel: "intermediate",
          keyLandmarks: ["si-units", "dimensional-analysis", "error-propagation"],
          formulas: ["[F] = [M¹ L¹ T⁻²]", "ΔZ/Z = ΔA/A + ΔB/B"],
          misconceptions: ["Dimensionally correct equations are not necessarily physically exact (constants may be missing)."],
          suggestedPrompts: ["How do I check if an equation is dimensionally consistent?"]
        }
      ]
    },
    {
      id: "motion-in-a-straight-line",
      title: "2. Motion in a Straight Line",
      description: "Position, velocity, acceleration, kinematic equations, and motion graphs.",
      topics: [
        {
          id: "motion-in-a-straight-line",
          title: "Motion in a Straight Line",
          description: "Position, velocity, acceleration, kinematic equations, and motion graphs.",
          assetKey: "motion-in-a-straight-line",
          learningObjectives: [
            "Distinguish distance vs displacement and speed vs velocity.",
            "Interpret x-t and v-t graphs (slope and area under curve).",
            "Solve problems using the three kinematic equations for uniform acceleration."
          ],
          mandatoryConcepts: ["Displacement & Velocity", "Acceleration", "Kinematic Equations", "Motion Graphs"],
          defaultLevel: "intermediate",
          keyLandmarks: ["kinematic-equations", "vt-graph", "free-fall"],
          formulas: ["v = u + at", "s = ut + ½at²", "v² = u² + 2as"],
          misconceptions: ["Zero velocity at the highest point of free fall does not mean zero acceleration (g still acts downward)."],
          suggestedPrompts: ["What does the area under a velocity-time graph represent?"]
        }
      ]
    },
    {
      id: "laws-of-motion",
      title: "3. Laws of Motion",
      description: "Newton's three laws, inertia, momentum, friction, and circular dynamics.",
      topics: [
        {
          id: "laws-of-motion",
          title: "Laws of Motion",
          description: "Newton's three laws, inertia, momentum, friction, and circular dynamics.",
          assetKey: "laws-of-motion",
          learningObjectives: [
            "State and apply Newton's three laws of motion and conservation of momentum.",
            "Draw free-body diagrams including normal force, tension, and friction."
          ],
          mandatoryConcepts: ["Newton's Laws", "Momentum & Impulse", "Friction", "Circular Motion"],
          defaultLevel: "intermediate",
          keyLandmarks: ["newtons-laws", "free-body-diagram", "friction-circular"],
          formulas: ["F = dp/dt = ma", "f_s ≤ μ_s N", "F_c = mv²/r"],
          misconceptions: ["Action and reaction forces act on two different bodies, so they never cancel each other."],
          suggestedPrompts: ["Why don't action and reaction forces cancel each other out?"]
        }
      ]
    },
    {
      id: "work-energy-and-power",
      title: "4. Work, Energy and Power",
      description: "Work-energy theorem, kinetic and potential energy, conservation, and power.",
      topics: [
        {
          id: "work-energy-and-power",
          title: "Work, Energy and Power",
          description: "Work-energy theorem, kinetic and potential energy, conservation, and power.",
          assetKey: "work-energy-and-power",
          learningObjectives: [
            "Calculate work done by constant and variable forces.",
            "Apply the work-energy theorem and conservation of mechanical energy."
          ],
          mandatoryConcepts: ["Work Done", "Kinetic & Potential Energy", "Work-Energy Theorem", "Power & Collisions"],
          defaultLevel: "intermediate",
          keyLandmarks: ["work-energy-theorem", "energy-conservation", "power-collisions"],
          formulas: ["W = F·d cos θ", "K = ½mv²", "P = W/t = F·v"],
          misconceptions: ["Centripetal force does zero work because it is always perpendicular to displacement."],
          suggestedPrompts: ["When is work done by a force zero even when the object is moving?"]
        }
      ]
    }
  ]
};
