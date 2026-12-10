import type { CurriculumSubject } from "../../types";

export const physicsSubject: CurriculumSubject = {
  id: "physics",
  name: "Physics",
  icon: "Zap",
  description: "Class 11 NCERT Physics: Kinematics, Laws of Motion, Work & Energy, Gravitation, Thermodynamics & Waves.",
  color: "orange",
  chapters: [
    {
      id: "units-and-measurement",
      title: "1. Units and Measurement",
      description: "SI units, dimensional analysis, significant figures, and error propagation.",
      topics: [
        {
          id: "dimensional-analysis",
          title: "Units & Dimensional Analysis",
          description: "Fundamental and derived SI units, dimensional formulas, and checking equation consistency.",
          assetKey: null,
          learningObjectives: ["Derive dimensional formulas for physical quantities.", "Check dimensional homogeneity of equations."],
          mandatoryConcepts: ["SI Base Units", "Dimensional Formula", "Principle of Homogeneity"],
          defaultLevel: "beginner",
          keyLandmarks: [],
          suggestedPrompts: ["How do we check if an equation is dimensionally correct?"]
        }
      ]
    },
    {
      id: "kinematics",
      title: "2. Kinematics",
      description: "Motion in a straight line and motion in a plane (vectors & projectile motion).",
      topics: [
        {
          id: "motion-straight-line",
          title: "Motion in a Straight Line",
          description: "Position-time graphs, velocity, acceleration, and kinematic equations.",
          assetKey: null,
          learningObjectives: ["Derive and apply the three equations of uniformly accelerated motion."],
          mandatoryConcepts: ["Displacement vs Distance", "Instantaneous Velocity", "v-t Graph"],
          defaultLevel: "beginner",
          keyLandmarks: [],
          formulas: ["v = u + at", "s = ut + ½at²", "v² = u² + 2as"],
          suggestedPrompts: ["What does the area under a velocity-time graph represent?"]
        },
        {
          id: "projectile-motion",
          title: "Motion in a Plane & Projectiles",
          description: "Vector addition, relative velocity, and parabolic trajectory of a projectile.",
          assetKey: null,
          learningObjectives: ["Resolve projectile velocity into horizontal and vertical components."],
          mandatoryConcepts: ["Vector Resolution", "Time of Flight", "Maximum Height", "Horizontal Range"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          formulas: ["R = u² sin(2θ) / g", "H = u² sin²(θ) / (2g)"],
          suggestedPrompts: ["At what angle is the horizontal range of a projectile maximum?"]
        }
      ]
    },
    {
      id: "laws-of-motion",
      title: "3. Laws of Motion",
      description: "Newton's laws, free-body diagrams, friction, and circular motion dynamics.",
      topics: [
        {
          id: "inclined-plane-forces",
          title: "Inclined Plane & Force Resolution",
          description: "Decomposing gravity into normal and parallel components, friction, and acceleration on ramps.",
          assetKey: "inclined-diagram",
          learningObjectives: [
            "Draw accurate Free Body Diagrams (FBD) on an inclined plane.",
            "Resolve weight into mg sin(θ) and mg cos(θ).",
            "Calculate normal force, friction, and net acceleration."
          ],
          mandatoryConcepts: ["Normal Force (N)", "mg sin(θ)", "mg cos(θ)", "Static & Kinetic Friction"],
          defaultLevel: "intermediate",
          keyLandmarks: ["wedge-ramp", "block", "gravity", "normal-force", "friction", "incline-angle"],
          formulas: ["F_parallel = mg sin(θ)", "N = mg cos(θ)", "f_max = μ_s N"],
          suggestedPrompts: [
            "Why does normal force equal mg cos(θ) on a ramp?",
            "How do we find the angle at which a block begins to slide?"
          ]
        },
        {
          id: "newtons-laws-circular-motion",
          title: "Newton's Laws & Circular Motion",
          description: "Impulse, conservation of linear momentum, and banking of roads.",
          assetKey: null,
          learningObjectives: ["Apply conservation of momentum and centripetal force in banked curves."],
          mandatoryConcepts: ["Inertia", "Linear Momentum", "Centripetal Force", "Banking of Roads"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          formulas: ["F = ma", "F_c = mv² / r"],
          suggestedPrompts: ["Why are highway curves banked?"]
        }
      ]
    },
    {
      id: "work-energy-power",
      title: "4. Work, Energy and Power",
      description: "Work-energy theorem, conservative forces, potential energy, and collisions.",
      topics: [
        {
          id: "work-energy-theorem",
          title: "Work-Energy Theorem & Collisions",
          description: "Dot product work, kinetic/potential energy conservation, elastic and inelastic collisions.",
          assetKey: null,
          learningObjectives: ["Apply conservation of mechanical energy and momentum in collisions."],
          mandatoryConcepts: ["Work-Energy Theorem", "Conservative Forces", "Elastic Collision"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          formulas: ["W = F·d cos(θ)", "ΔK = W_net"],
          suggestedPrompts: ["What is the difference between elastic and inelastic collisions?"]
        }
      ]
    },
    {
      id: "rotational-motion",
      title: "5. System of Particles & Rotational Motion",
      description: "Center of mass, torque, angular momentum, and moment of inertia.",
      topics: [
        {
          id: "torque-moment-of-inertia",
          title: "Torque, Angular Momentum & Inertia",
          description: "Rotational analogues of force and mass, parallel & perpendicular axis theorems.",
          assetKey: null,
          learningObjectives: ["Calculate moment of inertia and apply conservation of angular momentum."],
          mandatoryConcepts: ["Center of Mass", "Torque (τ = r × F)", "Moment of Inertia (I)", "Angular Momentum (L)"],
          defaultLevel: "advanced",
          keyLandmarks: [],
          formulas: ["τ = Iα", "L = Iω"],
          suggestedPrompts: ["Why does an ice skater spin faster when pulling their arms in?"]
        }
      ]
    },
    {
      id: "gravitation",
      title: "6. Gravitation",
      description: "Kepler's laws, universal gravitation, escape velocity, and orbital motion.",
      topics: [
        {
          id: "kepler-and-escape-velocity",
          title: "Universal Gravitation & Escape Velocity",
          description: "Variation of g with altitude/depth, gravitational potential energy, and satellites.",
          assetKey: null,
          learningObjectives: ["Derive escape velocity and orbital velocity of a satellite."],
          mandatoryConcepts: ["Newton's Law of Gravitation", "Kepler's Laws", "Escape Velocity", "Geostationary Satellite"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          formulas: ["F = GMm / r²", "v_e = √(2GM / R)"],
          suggestedPrompts: ["Why is escape velocity independent of the mass of the launched object?"]
        }
      ]
    },
    {
      id: "thermodynamics-physics",
      title: "7. Thermal Properties & Thermodynamics",
      description: "Heat, first and second laws of thermodynamics, Carnot engine, and kinetic theory.",
      topics: [
        {
          id: "laws-of-thermodynamics",
          title: "Laws of Thermodynamics & Carnot Engine",
          description: "Isothermal, adiabatic, isobaric processes, Cp - Cv = R, and heat engine efficiency.",
          assetKey: null,
          learningObjectives: ["Apply First Law ΔQ = ΔU + ΔW to thermodynamic processes."],
          mandatoryConcepts: ["First Law of Thermodynamics", "Isothermal vs Adiabatic", "Carnot Efficiency"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          formulas: ["ΔQ = ΔU + PΔV", "η = 1 - T₂/T₁"],
          suggestedPrompts: ["Why is an adiabatic curve steeper than an isothermal curve on a P-V diagram?"]
        }
      ]
    },
    {
      id: "oscillations-and-waves",
      title: "8. Oscillations and Waves",
      description: "Simple Harmonic Motion (SHM), pendulums, transverse/longitudinal waves, and Doppler effect.",
      topics: [
        {
          id: "simple-harmonic-motion",
          title: "Simple Harmonic Motion (SHM) & Waves",
          description: "Phase, energy in SHM, standing waves on strings, and beats.",
          assetKey: null,
          learningObjectives: ["Derive displacement, velocity, and acceleration in SHM."],
          mandatoryConcepts: ["Restoring Force", "Time Period", "Standing Waves", "Resonance"],
          defaultLevel: "intermediate",
          keyLandmarks: [],
          formulas: ["a = -ω²x", "T = 2π√(l/g)"],
          suggestedPrompts: ["Where is velocity maximum and acceleration zero in SHM?"]
        }
      ]
    }
  ]
};
