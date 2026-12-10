import type { BoardMark, BoardPage, ChatMessage, DiagramRegion, LessonCue, SessionData, SupportedLanguage, TutorTurn } from "../types";
import { CanvasAssetRegistry } from "../canvas-intelligence/registry";
import { transformGeometry } from "../canvas-intelligence/geometry";
import type { AssetCanvasMap } from "../canvas-intelligence/types";
import { diagrams, isDiagramKey } from "../diagrams";
import { CurriculumTaxonomy } from "./taxonomy";
import type { ClassroomContext, PreparationRequest, PreparationResult, StudentLevel } from "./types";

const ink = "#293b32", green = "#3b805c", blue = "#507aaf", orange = "#bc7948", purple = "#8a6a9e";

export class PreparationEngine {
  /**
   * Prepares the full classroom context, pre-rendered diagram assets, learning objectives,
   * and structured session data for a live topic class.
   */
  static prepareClassroom(req: PreparationRequest): PreparationResult {
    const rawTopic = (req.topic || req.topicId || "").trim();
    const studentLevel: StudentLevel = req.studentLevel || "intermediate";

    // 1. Resolve topic from curriculum taxonomy
    let matched = req.topicId ? CurriculumTaxonomy.findTopic(req.topicId) : undefined;
    if (!matched && req.chapterId) {
      const subject = req.subjectId ? CurriculumTaxonomy.getSubject(req.subjectId) : undefined;
      const chapter = subject?.chapters.find(c => c.id === req.chapterId);
      if (chapter && chapter.topics.length > 0) {
        matched = { subject: subject!, chapter, topic: chapter.topics[0] };
      }
    }
    if (!matched && rawTopic) {
      matched = CurriculumTaxonomy.findTopic(rawTopic);
    }
    if (!matched && rawTopic) {
      const searchHits = CurriculumTaxonomy.search(rawTopic);
      if (searchHits.length > 0) {
        matched = searchHits[0];
      }
    }

    // 2. Extract or synthesize curriculum details
    const subjectName = matched?.subject.name || (req.subjectId ? req.subjectId.toUpperCase() : "General Science");
    const subjectId = matched?.subject.id || req.subjectId || "general";
    const chapterName = matched?.chapter.title || (req.chapterId ? req.chapterId.replace(/-/g, " ") : "Fundamentals");
    const chapterId = matched?.chapter.id || req.chapterId || "fundamentals";
    const topicTitle = matched?.topic.title || rawTopic || "Live Classroom Session";
    const topicId = matched?.topic.id || rawTopic.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "custom-topic";
    const assetKey = matched?.topic.assetKey || (isDiagramKey(rawTopic) ? rawTopic : null);

    const learningObjectives = matched?.topic.learningObjectives || [
      `Understand foundational principles of ${topicTitle}.`,
      `Identify core components, structures, and their interactions.`,
      `Apply conceptual reasoning to solve real-world problems.`
    ];

    const mandatoryConcepts = matched?.topic.mandatoryConcepts || [
      topicTitle,
      "Core Mechanism",
      "Key Interactions"
    ];

    const keyLandmarks = matched?.topic.keyLandmarks || [];
    const formulas = matched?.topic.formulas || [];
    const misconceptions = matched?.topic.misconceptions || [];
    const suggestedPrompts = matched?.topic.suggestedPrompts || [
      "Explain the fundamental concept",
      "Show me a visual demonstration",
      "Quiz me on this topic"
    ];

    // 3. Resolve Asset and CIE Map
    let assetMap: AssetCanvasMap | undefined;
    if (assetKey) {
      assetMap = CanvasAssetRegistry.getAsset(assetKey);
    }

    // 4. Construct ClassroomContext
    const classroomContext: ClassroomContext = {
      subject: subjectName,
      subjectId,
      chapter: chapterName,
      chapterId,
      topic: topicTitle,
      topicId,
      studentLevel,
      learningObjectives,
      mandatoryConcepts,
      assetKey,
      assetTitle: assetMap?.title || topicTitle,
      keyLandmarks,
      formulas,
      misconceptions,
      suggestedPrompts,
      preparedAt: new Date().toISOString()
    };

    // 5. Pre-render initial whiteboard board page
    const initialPage = this.buildInitialBoardPage(classroomContext, assetMap);

    // 6. Build initial welcoming tutor turn
    const welcomeMessage: ChatMessage = {
      role: "assistant",
      content: this.generateTutorGreeting(classroomContext)
    };

    const sessionData: SessionData = {
      title: topicTitle,
      subject: subjectName,
      lessonKey: assetKey || topicId,
      pages: [initialPage],
      pageIndex: 0,
      messages: [welcomeMessage],
      suggestions: suggestedPrompts.slice(0, 3),
      saved: false,
      mode: assetKey ? "guided" : "llm",
      quiz: null,
      classroomContext
    };

    return { sessionData, classroomContext, assetMap };
  }

  private static buildInitialBoardPage(context: ClassroomContext, assetMap?: AssetCanvasMap): BoardPage {
    const marks: BoardMark[] = [];
    const regions: DiagramRegion[] = [];

    // Header: Subject & Chapter badge
    marks.push({
      type: "text",
      x: 53,
      y: 42,
      text: `${context.subject.toUpperCase()} · ${context.chapter}`,
      size: 15,
      color: green,
      weight: 650
    });

    // Lesson Title
    marks.push({
      type: "text",
      x: 53,
      y: 74,
      text: context.topic,
      size: 34,
      color: ink,
      weight: 700
    });

    // Underline
    marks.push({
      type: "path",
      d: "M55 86 Q250 83 450 85",
      color: "#84b998",
      strokeWidth: 3.2,
      fill: "none"
    });

    // Left Column: Learning Objectives
    marks.push({
      type: "text",
      x: 55,
      y: 118,
      text: "LEARNING OBJECTIVES:",
      size: 16,
      color: purple,
      weight: 650
    });

    context.learningObjectives.slice(0, 3).forEach((obj, idx) => {
      marks.push({
        type: "text",
        x: 68,
        y: 142 + idx * 26,
        text: `• ${obj.length > 48 ? obj.slice(0, 46) + "..." : obj}`,
        size: 16,
        color: ink,
        weight: 500
      });
    });

    // If formulas exist, display primary formula
    if (context.formulas.length > 0) {
      const topFormula = context.formulas[0];
      marks.push({
        type: "rect",
        x: 55,
        y: 228,
        w: 380,
        h: 46,
        fill: "#ebf4e8",
        color: "#85b69a",
        strokeWidth: 1.8
      });
      marks.push({
        type: "text",
        x: 70,
        y: 258,
        text: topFormula.length > 40 ? topFormula.slice(0, 38) + "..." : topFormula,
        size: 17,
        color: "#2d5940",
        weight: 600
      });
    } else {
      // Mandatory Concepts display
      marks.push({
        type: "text",
        x: 55,
        y: 232,
        text: "KEY CONCEPTS:",
        size: 15,
        color: blue,
        weight: 650
      });
      marks.push({
        type: "text",
        x: 55,
        y: 258,
        text: context.mandatoryConcepts.slice(0, 4).join("  •  "),
        size: 15,
        color: ink,
        weight: 500
      });
    }

    // Call to action note
    marks.push({
      type: "text",
      x: 55,
      y: 300,
      text: "🎙️ Tap the mic to ask anything, or click any prompt below.",
      size: 15,
      color: orange,
      weight: 500
    });

    // Right Side: Asset Placement & Landmarks
    if (context.assetKey && (assetMap || diagrams[context.assetKey])) {
      const imgX = 490;
      const imgY = 32;
      const imgW = 450;
      const imgH = 280;

      const src = assetMap ? assetMap.source : diagrams[context.assetKey]?.src || "/assets/heart.svg";
      const alt = assetMap ? assetMap.title : diagrams[context.assetKey]?.alt || "Lesson diagram";

      // Place asset mark on layer: "assets"
      marks.push({
        type: "image",
        x: imgX,
        y: imgY,
        w: imgW,
        h: imgH,
        src,
        alt,
        color: "#a8c2ae",
        strokeWidth: 1.2,
        layer: "assets"
      });

      // Extract and map regions
      if (assetMap && assetMap.elements.length > 0) {
        const scaleX = imgW / assetMap.naturalWidth;
        const scaleY = imgH / assetMap.naturalHeight;
        const displayAsset = {
          assetId: assetMap.assetId,
          source: assetMap.source,
          x: imgX,
          y: imgY,
          w: imgW,
          h: imgH,
          scaleX,
          scaleY
        };

        assetMap.elements.forEach(elem => {
          const transformed = transformGeometry(elem.geometry, displayAsset);
          const { x: rx, y: ry, w: rw, h: rh } = transformed.bounds;

          regions.push({
            id: elem.id,
            label: elem.name,
            x: Math.round(rx),
            y: Math.round(ry),
            w: Math.round(rw),
            h: Math.round(rh),
            aliases: elem.aliases,
            note: `${elem.name} (${elem.category})`
          });
        });
      } else if (diagrams[context.assetKey]) {
        const def = diagrams[context.assetKey];
        def.regions.forEach(r => {
          regions.push({
            ...r,
            x: r.x + imgX - def.image.x + (def.image.w - imgW) / 2,
            y: r.y + imgY - def.image.y + (def.image.h - imgH) / 2
          });
        });
      }
    }

    return {
      id: `page-${context.topicId}`,
      title: context.topic,
      marks,
      ink: [],
      cursor: { x: 890, y: 260 },
      regions
    };
  }

  private static generateTutorGreeting(context: ClassroomContext): string {
    const levelDescriptor = context.studentLevel === "beginner"
      ? "from fundamental first principles"
      : context.studentLevel === "advanced"
      ? "with deep structural and mathematical rigor"
      : "step by step";

    if (context.assetKey) {
      return `Welcome! Today we will explore **${context.topic}** ${levelDescriptor}.\n\nI have prepared the interactive diagram on the whiteboard. We'll examine each key structure, understand how it works, and see how everything connects. What part would you like to investigate first?`;
    }

    return `Welcome to your interactive session on **${context.topic}**!\n\nWe'll cover our key learning objectives ${levelDescriptor}. Feel free to ask questions or have me demonstrate any concept on the board. Where would you like to begin?`;
  }

  /**
   * Builds a complete, timed 3-chapter (120s) whiteboard lecture for any curriculum or custom topic.
   * Used both when offline/unconfigured and as a reliable structured fallback if external LLM lecture generation fails.
   */
  static buildStructuredLecture(data: SessionData, language: SupportedLanguage = "en"): TutorTurn {
    const ctx = data.classroomContext || this.prepareClassroom({ topic: data.title, subjectId: data.subject?.toLowerCase() }).classroomContext;
    const assetMap = ctx.assetKey ? CanvasAssetRegistry.getAsset(ctx.assetKey) : undefined;
    const existingImg = data.pages?.[0]?.marks?.find(m => m.type === "image");
    const existingRegions = data.pages?.[0]?.regions;
    const diagramDef = ctx.assetKey && diagrams[ctx.assetKey] ? diagrams[ctx.assetKey] : undefined;
    const imgSrc = assetMap?.source || diagramDef?.src || existingImg?.src;
    const imgAlt = assetMap?.title || diagramDef?.alt || existingImg?.alt || ctx.topic;

    const clip = (s: string, max = 50) => (s.length > max ? s.slice(0, max - 3) + "..." : s);
    const isHi = language === "hi";
    const isHinglish = language === "hinglish";

    const obj0 = ctx.learningObjectives[0] || `Understand core principles of ${ctx.topic}.`;
    const obj1 = ctx.learningObjectives[1] || `Analyze how key components interact in ${ctx.topic}.`;
    const conceptList = ctx.mandatoryConcepts.slice(0, 4);
    const primaryFormula = ctx.formulas[0] || `${ctx.topic}: Core Principle`;
    const secondaryFormula = ctx.formulas[1] || "";
    const misconception = ctx.misconceptions[0] || "";
    const promptQ = ctx.suggestedPrompts[0] || `What is the central principle behind ${ctx.topic}?`;

    const buildScene = (
      id: string,
      title: string,
      cueSpecs: { seconds: number; text: string; marks: BoardMark[]; hold?: boolean }[]
    ): BoardPage => {
      const marks: BoardMark[] = [];
      let elapsed = 0;
      const cues: LessonCue[] = cueSpecs.map(spec => {
        const from = elapsed;
        const firstMark = marks.length;
        marks.push(...spec.marks);
        elapsed += spec.seconds;
        return {
          from,
          to: elapsed,
          firstMark,
          endMark: marks.length,
          text: spec.text,
          ...(spec.hold ? { hold: true } : {}),
        };
      });
      return {
        id,
        title,
        seconds: elapsed,
        marks,
        cues,
        narration: cueSpecs.map(c => c.text).join(" "),
        ink: [],
        cursor: { x: 860, y: 260 },
        ...(existingRegions?.length ? { regions: existingRegions } : {}),
      };
    };

    const rightDiagramMarks: BoardMark[] = imgSrc
      ? [
          {
            type: "image",
            x: 520,
            y: 26,
            w: 420,
            h: 274,
            src: imgSrc,
            alt: imgAlt,
            color: "#a8c2ae",
            strokeWidth: 1.2,
            layer: "assets",
          },
        ]
      : [
          { type: "rect", x: 540, y: 80, w: 390, h: 66, fill: "#eaf4e9", color: green, strokeWidth: 2.2 },
          { type: "text", x: 560, y: 120, text: clip(conceptList[0] || ctx.topic, 34), size: 22, color: green, weight: 650 },
          { type: "path", d: "M735 146 L735 174 M728 164 L735 174 L742 164", color: blue, strokeWidth: 2.4, fill: "none" },
          { type: "rect", x: 540, y: 176, w: 390, h: 66, fill: "#ebf2fa", color: blue, strokeWidth: 2.2 },
          { type: "text", x: 560, y: 216, text: clip(conceptList[1] || primaryFormula, 34), size: 21, color: blue, weight: 600 },
        ];

    // Scene 1: Foundations & Core Concepts (40s)
    const s1Title = isHi ? "मूल अवधारणाएँ" : isHinglish ? "Core Concepts & Basics" : "Core Concepts & Foundations";
    const scene1 = buildScene(`lecture-${ctx.topicId}-1`, s1Title, [
      {
        seconds: 14,
        text: isHi
          ? `${ctx.topic} की इस कक्षा में आपका स्वागत है। सबसे पहले हम इसके मूल उद्देश्य और संरचना को समझते हैं: ${obj0}`
          : isHinglish
          ? `${ctx.topic} ki class me aapka swagat hai! Sabse pehle foundational principle samajhte hain: ${obj0}`
          : `Welcome to our lesson on ${ctx.topic}. Let's start from first principles: ${obj0}`,
        marks: [
          { type: "text", x: 53, y: 55, text: clip(ctx.topic, 34), size: 36, color: ink, weight: 700 },
          { type: "path", d: "M55 68 Q250 64 460 67", color: "#84b998", strokeWidth: 3.4, fill: "none" },
          { type: "text", x: 55, y: 108, text: `${ctx.subject} · ${clip(ctx.chapter, 30)}`, size: 17, color: green, weight: 650 },
          ...rightDiagramMarks,
        ],
      },
      {
        seconds: 13,
        text: isHi
          ? `मुख्य बिंदु जिन पर हमें ध्यान देना है: ${conceptList.join(", ")}।`
          : isHinglish
          ? `Is topic ke key pillars hain: ${conceptList.join(", ")}.`
          : `The essential building blocks we will master today are: ${conceptList.join(", ")}.`,
        marks: conceptList.slice(0, 3).map((c, idx) => ({
          type: "text" as const,
          x: 55,
          y: 146 + idx * 32,
          text: `${idx + 1}. ${clip(c, 36)}`,
          size: 22,
          color: [purple, blue, orange][idx % 3],
          weight: 600,
        })),
      },
      {
        seconds: 13,
        text: isHi
          ? `अगले चरण में हम देखेंगे: ${obj1}`
          : isHinglish
          ? `Aage dekhte hain ki yeh concepts ek saath kaise kaam karte hain: ${obj1}`
          : `Notice how these components connect together: ${obj1}`,
        marks: [
          { type: "rect", x: 55, y: 245, w: 425, h: 48, fill: "#ebf4e8", color: "#85b69a", strokeWidth: 2 },
          { type: "text", x: 70, y: 276, text: clip(obj0, 40), size: 18, color: "#2d5940", weight: 600 },
        ],
      },
    ]);

    // Scene 2: Formulas, Mechanism & Worked Analysis (40s)
    const s2Title = isHi ? "सूत्र एवं विश्लेषण" : isHinglish ? "Formulas & Mechanism" : "Formulas & Worked Analysis";
    const scene2 = buildScene(`lecture-${ctx.topicId}-2`, s2Title, [
      {
        seconds: 14,
        text: isHi
          ? `अब मुख्य सूत्र और नियम पर ध्यान दें: ${primaryFormula}।`
          : isHinglish
          ? `Ab sabse important formula aur rule dekhte hain: ${primaryFormula}.`
          : `Now let's examine the central mathematical relationship and mechanism: ${primaryFormula}.`,
        marks: [
          { type: "text", x: 53, y: 55, text: clip(s2Title, 34), size: 36, color: ink, weight: 700 },
          { type: "path", d: "M55 68 Q250 64 460 67", color: "#84b998", strokeWidth: 3.4, fill: "none" },
          { type: "rect", x: 55, y: 92, w: 430, h: 64, fill: "#ebf4e8", color: green, strokeWidth: 2.2 },
          { type: "text", x: 72, y: 132, text: clip(primaryFormula, 38), size: 22, color: "#2d5940", weight: 700 },
          ...rightDiagramMarks,
        ],
      },
      {
        seconds: 13,
        text: secondaryFormula
          ? `We also apply ${secondaryFormula} when analyzing how variables scale across conditions.`
          : `Carefully trace each variable in ${primaryFormula} to verify units, direction, and physical meaning.`,
        marks: [
          { type: "text", x: 55, y: 188, text: secondaryFormula ? clip(secondaryFormula, 42) : `Verify: ${clip(obj1, 36)}`, size: 21, color: blue, weight: 600 },
          { type: "text", x: 55, y: 224, text: `Step 1: Identify given quantities & constraints`, size: 20, color: ink, weight: 500 },
        ],
      },
      {
        seconds: 13,
        text: misconception
          ? `Common pitfall to avoid: ${misconception}`
          : `Step by step, substitute known values into the relationship and double-check the final units and reasoning.`,
        marks: [
          { type: "rect", x: 55, y: 244, w: 430, h: 48, fill: "#fef3e7", color: orange, strokeWidth: 1.8 },
          { type: "text", x: 70, y: 274, text: clip(misconception || "Step 2: Apply formula & verify units", 42), size: 17, color: orange, weight: 600 },
        ],
      },
    ]);

    // Scene 3: Checkpoint & Summary (40s)
    const s3Title = isHi ? "अभ्यास प्रश्न और सारांश" : isHinglish ? "Practice Check & Summary" : "Practice Check & Takeaway";
    const scene3 = buildScene(`lecture-${ctx.topicId}-3`, s3Title, [
      {
        seconds: 12,
        text: `Now your turn! Pause for a moment and think through this question: ${promptQ}`,
        marks: [
          { type: "text", x: 53, y: 55, text: "Practice Check!", size: 38, color: ink, weight: 700 },
          { type: "path", d: "M55 68 Q220 64 380 67", color: "#84b998", strokeWidth: 3.4, fill: "none" },
          { type: "text", x: 55, y: 114, text: clip(promptQ, 44), size: 22, color: blue, weight: 650 },
          ...rightDiagramMarks,
        ],
      },
      {
        seconds: 10,
        text: "Take a few seconds to trace the concept on the board and formulate your answer.",
        hold: true,
        marks: [],
      },
      {
        seconds: 18,
        text: `Key takeaway: ${obj0} Remember ${primaryFormula}. You can tap the mic anytime to ask a follow-up question or test another example!`,
        marks: [
          { type: "rect", x: 55, y: 162, w: 430, h: 56, fill: "#eaf4e9", color: green, strokeWidth: 2.2 },
          { type: "text", x: 70, y: 196, text: clip(`Takeaway: ${primaryFormula}`, 40), size: 20, color: "#2d5940", weight: 700 },
          { type: "text", x: 55, y: 254, text: clip(conceptList.join(" · "), 44), size: 18, color: purple, weight: 600 },
          { type: "text", x: 55, y: 290, text: "Tap mic to ask doubts or explore examples!", size: 18, color: orange, weight: 500 },
        ],
      },
    ]);

    const pages = [scene1, scene2, scene3];
    const totalSeconds = pages.reduce((sum, p) => sum + (p.seconds || 40), 0);

    return {
      title: ctx.topic,
      subject: ctx.subject,
      explanation: isHi
        ? `"${ctx.topic}" की 3-अध्याय कक्षा तैयार है। प्ले दबाएं और बोर्ड के साथ सीखें।`
        : isHinglish
        ? `"${ctx.topic}" ki 3-chapter whiteboard class ready hai. Play dabakar concepts aur formulas step-by-step dekhein!`
        : `“${ctx.topic}” is ready as a 3-chapter whiteboard class covering core concepts, key formulas, and a practice check.`,
      page: null,
      pages,
      lecture: {
        title: ctx.topic,
        totalSeconds,
        startIndex: 0,
        sceneCount: pages.length,
      },
      suggestions: ctx.suggestedPrompts.slice(0, 3),
      mode: "guided",
      quiz: null,
    };
  }
}
