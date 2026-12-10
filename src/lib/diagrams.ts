import type { BoardMark, BoardPage, DiagramRegion } from "./types";
import { cellBoardRegions, mitochondriaDetailedRegions, trigBoardRegions, TRIG_IMAGE_LAYOUT } from "@/classes";

/**
 * Diagram-backed lesson boards.
 *
 * Each definition pairs a bundled image with named regions declared in image-local
 * coordinates. At board time the image is placed at a fixed spot and every region is
 * shifted into board coordinates, so the tutor can address a component by name and the
 * router can draw an accurate circle, highlight, box, underline or arrow around it.
 */

export type DiagramDefinition = {
  key: string;
  title: string;
  subject: string;
  src: string;
  alt: string;
  intro: string;
  prompts: string[];
  image: { x: number; y: number; w: number; h: number };
  /** Regions in image-local coordinates (0,0 = image top-left) or board coordinates. */
  regions: DiagramRegion[];
};

const ink = "#293b32", green = "#3b805c", blue = "#507aaf", orange = "#bc7948", purple = "#8a6a9e";

export const mitochondriaRegions: DiagramRegion[] = mitochondriaDetailedRegions;

export const diagrams: Record<string, DiagramDefinition> = {
  "human-cell": {
    key: "human-cell",
    title: "Human Cell",
    subject: "Biology",
    src: "/assets/human_cell_diagram.png",
    alt: "Human Cell Anatomy and Organelles",
    intro: "Tour the organelles inside a living human cell.",
    prompts: ["“Circle the nucleus”", "“Highlight the mitochondria”", "“Underline the cell membrane”", "“Locate rough ER & ribosomes”"],
    image: { x: 610, y: 14, w: 232, h: 310 },
    regions: cellBoardRegions,
  },
  "cell-diagram": {
    key: "cell-diagram",
    title: "Human Cell",
    subject: "Biology",
    src: "/assets/human_cell_diagram.png",
    alt: "Human Cell Anatomy and Organelles",
    intro: "Tour the organelles inside a living human cell.",
    prompts: ["“Circle the nucleus”", "“Highlight the mitochondria”", "“Underline the cell membrane”", "“Locate rough ER & ribosomes”"],
    image: { x: 610, y: 14, w: 232, h: 310 },
    regions: cellBoardRegions,
  },
  "mitochondria": {
    key: "mitochondria",
    title: "Mitochondria (The Cell's Powerhouse)",
    subject: "Biology",
    src: "/assets/Mitochondria.png",
    alt: "Mitochondria Anatomy & ATP Synthesis",
    intro: "Explore double membrane structure, folded cristae, and ATP cellular respiration.",
    prompts: ["“Highlight the cristae”", "“Circle the outer membrane”", "“Where is the matrix?”", "“Underline the Cristae label”"],
    image: { x: 550, y: 12, w: 390, h: 310 },
    regions: mitochondriaRegions,
  },
  "mitochondria-diagram": {
    key: "mitochondria-diagram",
    title: "Mitochondria (The Cell's Powerhouse)",
    subject: "Biology",
    src: "/assets/Mitochondria.png",
    alt: "Mitochondria Anatomy & ATP Synthesis",
    intro: "Explore double membrane structure, folded cristae, and ATP cellular respiration.",
    prompts: ["“Highlight the cristae”", "“Circle the outer membrane”", "“Where is the matrix?”", "“Underline the Cristae label”"],
    image: { x: 550, y: 12, w: 390, h: 310 },
    regions: mitochondriaRegions,
  },
  "trigonometry": {
    key: "trigonometry",
    title: "Trigonometry & Right Triangles",
    subject: "Mathematics",
    src: "/assets/trigonometry-triangle.svg",
    alt: "Right-Angled Triangle Trigonometry & SOH-CAH-TOA",
    intro: "Master sine, cosine, tangent (SOH-CAH-TOA) and Pythagorean identities.",
    prompts: ["“Highlight the hypotenuse”", "“Circle angle theta”", "“Explain SOH-CAH-TOA”", "“Where is the opposite side?”"],
    image: TRIG_IMAGE_LAYOUT,
    regions: trigBoardRegions,
  },
  "trigonometry-diagram": {
    key: "trigonometry-diagram",
    title: "Trigonometry & Right Triangles",
    subject: "Mathematics",
    src: "/assets/trigonometry-triangle.svg",
    alt: "Right-Angled Triangle Trigonometry & SOH-CAH-TOA",
    intro: "Master sine, cosine, tangent (SOH-CAH-TOA) and Pythagorean identities.",
    prompts: ["“Highlight the hypotenuse”", "“Circle angle theta”", "“Explain SOH-CAH-TOA”", "“Where is the opposite side?”"],
    image: TRIG_IMAGE_LAYOUT,
    regions: trigBoardRegions,
  },
  "pythagoras": {
    key: "pythagoras",
    title: "The Pythagorean Theorem",
    subject: "Mathematics",
    src: "/assets/pythagoras-triangle.svg",
    alt: "Right-angled triangle showing a=6, b=8, c=10",
    intro: "Explore the relationship a² + b² = c² between legs and hypotenuse.",
    prompts: ["“Highlight the hypotenuse”", "“Circle the right angle”", "“Where is side a?”"],
    image: { x: 540, y: 20, w: 400, h: 280 },
    regions: [
      { id: "opposite", label: "Side a (a = 6)", x: 18, y: 50, w: 58, h: 190, aliases: ["side a", "leg a", "a", "height", "vertical"], note: "Vertical leg a = 6 units." },
      { id: "adjacent", label: "Side b (b = 8)", x: 50, y: 230, w: 285, h: 48, aliases: ["side b", "leg b", "b", "base", "horizontal"], note: "Horizontal base b = 8 units." },
      { id: "hypotenuse", label: "Hypotenuse (c = 10)", x: 165, y: 90, w: 185, h: 110, aliases: ["side c", "c", "longest side", "hypotenuse"], note: "Hypotenuse c = √(6² + 8²) = 10 units." },
      { id: "right-angle", label: "90° Right Angle", x: 48, y: 208, w: 32, h: 32, aliases: ["90", "90 degree", "right angle", "corner"], note: "The 90° right angle between legs a and b." },
    ],
  },
  "pythagoras-diagram": {
    key: "pythagoras-diagram",
    title: "The Pythagorean Theorem",
    subject: "Mathematics",
    src: "/assets/pythagoras-triangle.svg",
    alt: "Right-angled triangle showing a=6, b=8, c=10",
    intro: "Explore the relationship a² + b² = c² between legs and hypotenuse.",
    prompts: ["“Highlight the hypotenuse”", "“Circle the right angle”", "“Where is side a?”"],
    image: { x: 540, y: 20, w: 400, h: 280 },
    regions: [
      { id: "opposite", label: "Side a (a = 6)", x: 18, y: 50, w: 58, h: 190, aliases: ["side a", "leg a", "a", "height", "vertical"], note: "Vertical leg a = 6 units." },
      { id: "adjacent", label: "Side b (b = 8)", x: 50, y: 230, w: 285, h: 48, aliases: ["side b", "leg b", "b", "base", "horizontal"], note: "Horizontal base b = 8 units." },
      { id: "hypotenuse", label: "Hypotenuse (c = 10)", x: 165, y: 90, w: 185, h: 110, aliases: ["side c", "c", "longest side", "hypotenuse"], note: "Hypotenuse c = √(6² + 8²) = 10 units." },
      { id: "right-angle", label: "90° Right Angle", x: 48, y: 208, w: 32, h: 32, aliases: ["90", "90 degree", "right angle", "corner"], note: "The 90° right angle between legs a and b." },
    ],
  },
  "inclined-diagram": {
    key: "inclined-diagram",
    title: "Inclined Plane Mechanics",
    subject: "Physics",
    src: "/assets/inclined-plane.svg",
    alt: "Inclined Plane Mechanics & Free Body Diagram",
    intro: "Resolve gravity, normal reaction, and friction vectors on a ramp.",
    prompts: ["“Highlight the normal force”", "“Circle the mass block”", "“Show gravity vector”"],
    image: { x: 515, y: 30, w: 430, h: 270 },
    regions: [
      { id: "wedge-ramp", label: "Ramp Wedge", x: 70, y: 85, w: 260, h: 130, aliases: ["ramp", "wedge", "incline", "slope"], note: "Rigid inclined surface at angle θ." },
      { id: "block", label: "Mass Block (m)", x: 160, y: 115, w: 70, h: 55, aliases: ["mass", "box", "object", "block"], note: "Mass m resting on the inclined plane." },
      { id: "normal-force", label: "Normal Force (F_N)", x: 160, y: 65, w: 55, h: 55, aliases: ["normal", "fn", "reaction"], note: "Perpendicular contact force F_N = mg cos(θ)." },
      { id: "gravity", label: "Weight (mg)", x: 175, y: 165, w: 50, h: 75, aliases: ["weight", "mg", "gravity"], note: "Downward gravitational force mg." },
      { id: "friction", label: "Friction (f)", x: 220, y: 105, w: 55, h: 45, aliases: ["friction", "fk", "fs"], note: "Friction opposing relative sliding." },
    ],
  },
};

export const isDiagramKey = (key: string): key is keyof typeof diagrams => Object.hasOwn(diagrams, key);

const hand = (x: number, y: number, text: string, size = 25, color = ink): BoardMark =>
  ({ type: "text", x, y, text, size, color, weight: 500 });

export function diagramPage(key: string): BoardPage {
  const def = diagrams[key] || diagrams["human-cell"];
  const { x, y, w, h } = def.image;
  const isAlreadyBoardCoords = def.regions === cellBoardRegions || def.regions === trigBoardRegions;
  const regions: DiagramRegion[] = def.regions.map(r => ({
    ...r,
    x: isAlreadyBoardCoords ? r.x : r.x + x,
    y: isAlreadyBoardCoords ? r.y : r.y + y,
  }));
  const marks: BoardMark[] = [
    { type: "text", x: 53, y: 57, text: def.title, size: 42, color: ink, weight: 650 },
    { type: "path", d: "M55 69 Q255 65 470 68", color: "#84b998", strokeWidth: 3.6, fill: "none" },
    hand(55, 112, def.intro, 26),
    hand(55, 164, "Tap the mic and ask:", 21, purple),
    ...def.prompts.map((prompt, i) => hand(55, 197 + i * 29, prompt, 23, [green, blue, orange][i % 3])),
    { type: "image", x, y, w, h, src: def.src, alt: def.alt, color: "#a8c2ae", strokeWidth: 1.2 },
    hand(55, 300, "The tutor marks the exact part you name.", 19),
  ];
  return { id: def.key, title: def.title, marks, ink: [], cursor: { x: 905, y: 272 }, regions };
}
