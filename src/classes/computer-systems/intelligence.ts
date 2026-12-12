import type { DiagramRegion } from "@/lib/types";

export const computerSystemsRegions: DiagramRegion[] = [
  {
    "id": "computer-systems-region-1",
    "label": "cpu memory storage",
    "color": "#2ed573",
    "x": 540,
    "y": 20,
    "w": 400,
    "h": 240,
    "aliases": [
      "cpu memory storage",
      "computer systems"
    ],
    "note": "Diagram of CPU components (CU, ALU, Registers), Fetch-Decode-Execute cycle, Memory Hierarchy (Registers/Cache, RAM, SSD/HDD), and ROM."
  },
  {
    "id": "computer-systems-region-2",
    "label": "hardware software layers",
    "color": "#1e90ff",
    "x": 540,
    "y": 20,
    "w": 400,
    "h": 240,
    "aliases": [
      "hardware software layers",
      "computer systems"
    ],
    "note": "Three-layer stack showing Application Software, System Software (OS, Drivers, Compilers), and Hardware (CPU, RAM, I/O, Storage)."
  },
  {
    "id": "computer-systems-region-3",
    "label": "number systems representation",
    "color": "#e74c3c",
    "x": 540,
    "y": 20,
    "w": 400,
    "h": 240,
    "aliases": [
      "number systems representation",
      "computer systems"
    ],
    "note": "Comparison of Decimal (base 10), Binary (base 2), and Hexadecimal (base 16) with 25_10 = 11001_2 = 19_16 conversion and ASCII/Unicode summary."
  }
];
