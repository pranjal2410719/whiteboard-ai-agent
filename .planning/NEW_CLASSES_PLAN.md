# New Classes Integration & Production Plan (`src/class/` -> `src/classes/`)

## 1. Current Inventory (`src/class/`)
`src/class/` already contains **5 subjects**, **19 topics**, **57 `.md` subtopic files**, **56 `.svg` + 1 `.png` assets**, **19 `METADATA.json`**, and **19 `SOURCES.txt`**:

- **Biology** (4 topics):
  - `Biological Classification`
  - `Cell: The Unit of Life`
  - `Plant Physiology`
  - `The Living World`
- **Chemistry** (4 topics):
  - `Chemical Bonding and Molecular Structure`
  - `Classification of Elements and Periodicity`
  - `Some Basic Concepts of Chemistry`
  - `Structure of Atom`
- **Computer Science** (3 topics):
  - `Computer Systems`
  - `Programming Fundamentals`
  - `Python Programming`
- **Mathematics** (4 topics):
  - `Limits and Derivatives`
  - `Relations and Functions`
  - `Sets`
  - `Trigonometric Functions`
- **Physics** (4 topics):
  - `Laws of Motion`
  - `Motion in a Straight Line`
  - `Units and Measurements`
  - `Work, Energy and Power`

Active classes in `src/classes/` are currently `human-cell` and `trigonometry` (registered in `src/classes/index.ts` and typed in `src/classes/types.ts`).

---

## 2. Target Architecture per Class (`src/classes/<topic-slug>/`)
Each topic in `src/class/<Subject>/<Topic>/` maps to a self-contained module in `src/classes/<topic-slug>/` matching `ClassDefinition` (`src/classes/types.ts`):

1. `index.ts` — Exports `ClassDefinition` (`metadata`, `script`, `initialBoard`, `scenes`, `regions`, `notes`).
2. `script.json` — Structured 4-chapter lecture script with `start`/`end` timestamps, `cues` (`seconds`, `text`, `hold`), `notes`, `mistake`, and `practice` (`question`, `answer`) derived from the 3 `.md` subtopic files.
3. `board.ts` — `initialBoard` cover + 4 `BoardPage` scenes synchronized to chapter cues, referencing local `assets/*.svg|png`.
4. `intelligence.ts` — `DiagramRegion[]` semantic regions (bounding boxes, labels, descriptions) for interactive doubt resolution & board awareness.
5. `assets/` — Copied/normalized from `src/class/<Subject>/<Topic>/assets/` (with `METADATA.json` & `SOURCES.txt` preserved for attribution).
6. `audio/<topic-slug>-v1.mp3` — Pre-generated lecture audio using the unified `Aoede` voice.
7. Registry update — Add `<topic-slug>` to `ClassKey` in `src/classes/types.ts` and register in `src/classes/index.ts`.

---

## 3. Script & Voice (`Aoede`) Pipeline
- **Runtime constraints**: `/api/tts` (Vertex AI neural `Aoede`) is **live**. `generativelanguage.googleapis.com` is currently returning **HTTP 403**, and PostgreSQL on port 5433 is offline (in-memory fallback active).
- **Script generation**:
  - Synthesize each topic's 3 `.md` files into a 2–3 minute, 4-chapter `script.json` (Intro/Core Concept, Mechanism/Structure, Worked Example/Application, Summary & Common Mistake).
  - Keep narration concise, conversational, and aligned with `Professor` persona + `Aoede` timbre.
- **Audio generation**:
  - Generate `audio/<topic-slug>-v1.mp3` by calling the working `/api/tts` endpoint (chunked per chapter/cue and concatenated with `ffmpeg` or served per-chapter) so playback works offline/deterministically without hitting `generativelanguage.googleapis.com`.
  - Dynamic student doubts during playback continue to use `/api/tts` with `4500ms` timeout + `window.speechSynthesis` fallback and `curriculum-answers.ts` fallback.

---

## 4. Vision VLM Pipeline (Asset Context & `DiagramRegion` Extraction)
For each of the 57 assets (`56 .svg`, `1 .png`) in `src/class/`:
1. **Render SVG -> PNG** (e.g., via `rsvg-convert` / `sharp` / headless Chromium) so the Vision VLM receives crisp rasterized diagrams with readable labels.
2. **Extract structured context** via Vision VLM:
   - Normalized bounding boxes `[x, y, width, height]` (0–1000 or 0–100% coordinate space matching `DiagramRegion`) for every labeled part/organelle/formula/axis.
   - Plain-English explanation of what each region represents and how it connects to the lecture cues.
   - Color/layout cues (e.g., "blue arrow", "top-right quadrant") so the Query Resolver can answer visual doubts ("what is the red part?").
3. **Output**: Write directly into `src/classes/<topic-slug>/intelligence.ts` and cross-link `lesson_moment` from `METADATA.json`.

---

## 5. Research & Asset Gap-Filling (SearXNG Global CLI)
- **Global SearXNG**: Installed via Docker/Podman (`searxng` on `http://localhost:8080`, JSON enabled in `/home/dev/.config/searxng/settings.yml`).
- **Global CLI & Skill**: `/home/dev/.local/bin/searxng-search` and `/home/dev/.agents/skills/searxng/SKILL.md`.
- **Usage**: Whenever a topic in `src/class/` lacks a clear diagram for a key subtopic or needs a higher-clarity labeled SVG, run:
  ```bash
  searxng-search "<topic> labeled diagram svg wikimedia" -c images -n 10
  ```
  Verify license (CC BY / Public Domain), save to `assets/`, and update `METADATA.json` + `SOURCES.txt`.

---

## 6. Execution Order (Recommended Waves)
1. **Wave 1 (Pilot — 1st Topic)**: `Mathematics/Trigonometric Functions` or `Biology/Cell: The Unit of Life` (already have closest parity with `trigonometry` / `human-cell`) to validate the `script.json` -> `/api/tts` -> `board.ts` -> `intelligence.ts` pipeline end-to-end.
2. **Wave 2 (Batch Automation)**: Scripted converter for the remaining 18 topics (`.md` -> `script.json`, SVG->PNG->VLM -> `intelligence.ts`, `/api/tts` -> `audio/*.mp3`).
3. **Wave 3 (Registry & Verification)**: Register all 19 classes in `src/classes/index.ts`, run `next build` / typecheck, and verify playback + doubt resolution in `Studio.tsx`.
