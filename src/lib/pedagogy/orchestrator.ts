import type { BoardMark, BoardPage, SessionData, SupportedLanguage, TutorTurn } from "../types";
import type { ClassroomContext } from "../curriculum/types";
import { PersonaManager } from "./personas";
import { PedagogyStateMachine } from "./state-machine";
import { ActionDispatcher } from "./action-dispatcher";
import type { PedagogyStage, PedagogyState, TeachingAction, TeachingPersona } from "./types";
import { isConnected, modelTurn, type TabKeys } from "../tutor";
import { LearnerAdaptiveModel } from "../lam/adaptive-model";

export class TeachingOrchestrator {
  /**
   * Orchestrates a pedagogical teaching turn, adapting persona, advancing the state machine,
   * resolving semantic CIE actions, and generating the whiteboard response.
   */
  static async orchestrateTurn(
    message: string,
    sessionData: SessionData,
    keys: TabKeys = {},
    options: { language?: SupportedLanguage; requestedPersona?: TeachingPersona; workspaceId?: string } = {}
  ): Promise<TutorTurn> {
    const context = sessionData.classroomContext;
    const currentPage = sessionData.pages[sessionData.pageIndex] || sessionData.pages[0];

    // 1. Initialize or retrieve pedagogy state
    const currentState: PedagogyState = (currentPage as any).pedagogyState ||
      PedagogyStateMachine.initialState(context, options.requestedPersona);

    // Check if the student explicitly asked to switch personas
    const explicitPersona = PersonaManager.resolveDefaultPersona(context?.studentLevel, message);
    if (explicitPersona !== currentState.persona && /professor|socratic|mentor|peer|switch to/i.test(message)) {
      currentState.persona = explicitPersona;
    }

    // 2. Evaluate student input using State Machine
    const evaluation = PedagogyStateMachine.evaluateStep(message, currentState, context);

    // 2b. Fetch student's prior mastery profiles and generate adaptive cognitive directives
    let adaptiveDirective = "";
    if (options.workspaceId && context) {
      try {
        const profiles = await LearnerAdaptiveModel.getProfiles(options.workspaceId, context.subject, context.topic);
        adaptiveDirective = LearnerAdaptiveModel.generateAdaptiveDirectives(profiles);
      } catch {
        // Graceful fallback if database unavailable
      }
    }

    let explanation = "";
    let llmMarks: BoardMark[] = [];
    let actionsToDispatch: TeachingAction[] = [...evaluation.recommendedActions];
    let suggestions: string[] = [];

    // 3. If live LLM connection is available, query model with injected pedagogical directives
    if (isConnected(keys)) {
      try {
        const personaDirective = PersonaManager.getPromptDirective(currentState.persona);
        const stageDirective = `[PEDAGOGY STAGE: ${evaluation.recommendedNextStage}]\n` +
          `Context: Subject=${context?.subject}, Chapter=${context?.chapter}, Topic=${context?.topic}.\n` +
          `Key Landmarks available: ${context?.keyLandmarks.join(", ") || "none"}.\n` +
          `Rules: When resolving a student question or doubt: 1. Clearly acknowledge and state what the student's question is. 2. Provide a simple, clear, and minimalistic explanation directly answering the question without rambling. 3. Keep whiteboard marks minimalistic. 4. Emit semantic actions in text where appropriate: [ACTION:highlight element="..."] or [ACTION:circle element="..."] or [ACTION:arrow from="..." to="..."] or [ACTION:label element="..." text="..."]. Keep speech natural.`;

        const promptAugmentation = `\n${personaDirective}\n${adaptiveDirective ? adaptiveDirective + "\n" : ""}${stageDirective}\nStudent says: "${message}"`;
        const turn = await modelTurn(promptAugmentation, sessionData, keys, { language: options.language });

        if (turn) {
          const parsed = ActionDispatcher.parseActionsFromText(turn.explanation);
          explanation = parsed.narrationText;
          if (parsed.actions.length > 0) {
            actionsToDispatch.push(...parsed.actions);
          }
          if (turn.page?.marks?.length) {
            llmMarks = turn.page.marks;
          }
          suggestions = turn.suggestions || [];
        }
      } catch (err) {
        // Fallback to deterministic pedagogy engine below
      }
    }

    // 4. Deterministic pedagogical response generator if LLM was offline or as fallback
    if (!explanation) {
      const generated = this.generateDeterministicTurn(
        message,
        currentState,
        evaluation.recommendedNextStage,
        context,
        options.language || "en"
      );
      explanation = generated.explanation;
      if (generated.actions.length > 0) {
        actionsToDispatch.push(...generated.actions);
      }
      suggestions = generated.suggestions;
    }

    // 5. Dispatch actions to CIE and create verified BoardMarks
    const { marks: newMarks, executedActions } = ActionDispatcher.dispatchActions(
      actionsToDispatch,
      currentPage,
      context?.assetKey
    );

    // 6. Transition state machine
    const demonstratedElements = executedActions
      .map(a => a.elementId)
      .filter((id): id is string => Boolean(id));

    const nextState = PedagogyStateMachine.transition(currentState, evaluation, demonstratedElements);

    // 6b. Record Learner Adaptive Model assessment
    if (options.workspaceId && context) {
      try {
        if (evaluation.misconceptionDetected) {
          await LearnerAdaptiveModel.recordAssessment({
            workspaceId: options.workspaceId,
            subjectId: context.subject,
            topicId: context.topic,
            conceptId: context.keyLandmarks[0] || "core_concept",
            isCorrect: false,
            misconception: evaluation.misconceptionDetected,
          });
        } else if (evaluation.recommendedNextStage === "SYNTHESIS" || nextState.studentUnderstandingScore >= 0.75) {
          await LearnerAdaptiveModel.recordAssessment({
            workspaceId: options.workspaceId,
            subjectId: context.subject,
            topicId: context.topic,
            conceptId: context.keyLandmarks[0] || "core_concept",
            isCorrect: true,
          });
        }
      } catch {
        // Non-blocking assessment persistence
      }
    }

    // 7. Update current BoardPage with LLM/CIE marks and attach updated pedagogy state
    const updatedPage: BoardPage = llmMarks.length > 0 && !context?.assetKey
      ? { ...currentPage, marks: [...llmMarks, ...newMarks] }
      : { ...currentPage, marks: [...currentPage.marks, ...newMarks] };
    (updatedPage as any).pedagogyState = nextState;

    return {
      explanation,
      page: updatedPage,
      suggestions: suggestions.length > 0 ? suggestions : context?.suggestedPrompts?.slice(0, 3) || ["Show next step", "Quiz me", "Explain simply"],
      quiz: null,
      mode: "guided",
      title: context?.topic || sessionData.title,
      subject: context?.subject || sessionData.subject
    };
  }

  private static generateDeterministicTurn(
    message: string,
    state: PedagogyState,
    nextStage: PedagogyState["stage"],
    context?: ClassroomContext,
    lang: SupportedLanguage = "en"
  ): { explanation: string; actions: TeachingAction[]; suggestions: string[] } {
    const persona = PersonaManager.getPersona(state.persona);
    const actions: TeachingAction[] = [];
    let explanation = "";
    let suggestions: string[] = [];

    const isHi = lang === "hi";
    const topic = context?.topic || "this concept";
    const isHeartTopic = Boolean(context?.topicId?.includes("heart") || /heart|cardiac/i.test(topic));
    const formulaHint = context?.formulas?.[0] ? ` Key relation: ${context.formulas[0]}.` : "";
    const conceptHint = context?.mandatoryConcepts?.[0] || topic;

    if (nextStage === "VISUAL_DEMO") {
      const targetLandmark = state.uncoveredLandmarks[0] || context?.keyLandmarks[0] || "";
      if (targetLandmark) {
        actions.push({ type: "highlight", elementId: targetLandmark });
      }
      const focusLabel = targetLandmark ? targetLandmark.replace(/-/g, " ") : conceptHint;

      if (state.persona === "socratic") {
        explanation = `Look closely at **${focusLabel}** in our study of **${topic}**.${formulaHint}\n\nHow do you think this component or relationship governs what happens next?`;
        suggestions = context?.suggestedPrompts?.slice(0, 3) || ["Show next step", "Explain the formula", "Quiz me"];
      } else if (state.persona === "professor") {
        explanation = `Let's examine **${focusLabel}** in **${topic}**.${formulaHint}\n\n${context?.learningObjectives?.[0] || `Notice how ${focusLabel} establishes the core behavior of the system.`}`;
        suggestions = context?.suggestedPrompts?.slice(0, 3) || ["Work through an example", "Show key formula", "Test my understanding"];
      } else {
        explanation = `Here is **${focusLabel}** for **${topic}**!${formulaHint}\n\n${context?.learningObjectives?.[0] || `Let's break down how ${focusLabel} works step by step.`}`;
        suggestions = context?.suggestedPrompts?.slice(0, 3) || ["Show me an example", "Explain simply", "Quiz me"];
      }
    } else if (nextStage === "CHECKPOINT") {
      const landmark = state.coveredLandmarks[state.coveredLandmarks.length - 1] || conceptHint;
      const checkpointQ = context?.suggestedPrompts?.[0] || (isHeartTopic
        ? "Why is it essential that this chamber maintains a separate, one-way directional gate?"
        : `How would you apply **${landmark.replace(/-/g, " ")}** in **${topic}**?`);
      explanation = `Quick checkpoint on **${landmark.replace(/-/g, " ")}**!\n\n${checkpointQ}`;
      suggestions = ["Give me a hint", "Show an example", "Explain the formula"];
    } else if (nextStage === "EVALUATE_AND_REMEDIATE") {
      const remediateLandmark = state.lastRemediatedElement || context?.keyLandmarks?.[0] || "";
      if (remediateLandmark) {
        actions.push({ type: "circle", elementId: remediateLandmark });
      }
      const misc = context?.misconceptions?.[0] || `${topic} relies on checking the governing principle step by step.${formulaHint}`;
      explanation = `Good thinking! Let's double-check that detail on **${topic}**.\n\n${misc}`;
      suggestions = ["I see it now", "Show worked example", "Ask another question"];
    } else if (nextStage === "SYNTHESIS") {
      explanation = `Excellent work! You've covered the core concepts of **${topic}**.${formulaHint}\n\nWould you like to review the formulas, watch the full class walkthrough, or tackle a practice problem?`;
      suggestions = ["Review key formulas", "Start practice challenge", "Explain simply"];
    } else {
      explanation = `Welcome! Today we are studying **${topic}**.${formulaHint}\n\nI've prepared the board with our learning objectives and key concepts. Where would you like to start?`;
      suggestions = context?.suggestedPrompts?.slice(0, 3) || ["Start at the beginning", "Show key formula", "Explain simply"];
    }

    const cleanMsg = message.trim();
    const isQuestion = /\?$/.test(cleanMsg) || /^(where|what|how|why|which|can|is|tell me|explain)/i.test(cleanMsg);
    if (isQuestion && !explanation.startsWith("Great question!") && !explanation.startsWith("Notice") && !explanation.startsWith("बहुत बढ़िया सवाल!")) {
      const ack = isHi
        ? "बहुत बढ़िया सवाल! "
        : "Great question! ";
      explanation = `${ack}${explanation}`;
    }

    return { explanation, actions, suggestions };
  }
}
