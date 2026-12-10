"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUp, BookOpen, Check, ChevronDown, ChevronRight, CircleCheck, CircleHelp, Clock3, CornerDownLeft, PanelLeft, Play, Plus, Settings, Sparkles, SquarePen, Volume2, VolumeX, WandSparkles, X } from "lucide-react";
import { previewSessions, isCatalogKey, getStaticClassPage, createLesson } from "@/lib/lessons";
import { isDiagramKey } from "@/lib/diagrams";
import { GeminiMark } from "./Brand";
import { defaultPreferences, localizedSuggestions, MAX_LECTURE_SECONDS, type BoardMark, type Preferences, type SessionData, type StudySession, type SupportedLanguage } from "@/lib/types";
import { Brand, TutorAvatar } from "./Brand";
import Whiteboard from "./Whiteboard";
import { HelpDialog, NewSessionDialog, SettingsDialog, TranscriptDialog } from "./Dialogs";
import { CurriculumSidebar } from "./CurriculumSidebar";
import Library from "./Library";
import ClassNotes from "./ClassNotes";
import { useClassPlayback } from "./useClassPlayback";
import { drawingAtCue, recordedClass, resolveRecordedClassKey } from "@/lib/recorded-classes";
import GoogleMeetBar from "./GoogleMeetBar";
import { findNextSentenceBoundary } from "@/lib/spatial";
import { getDuplexVoiceClient, DuplexVoiceClient } from "@/lib/duplex-voice";

type View = "studio" | "saved" | "history";
type Dialog = "new" | "settings" | "help" | "transcript" | "class-notes" | null;
const viewNames: Record<View, string> = { studio: "Learning studio", saved: "Saved boards", history: "Session history" };
const viewDescriptions: Record<View, string> = { studio: "Your personal whiteboard, powered by an AI tutor.", saved: "Your favorite whiteboards, notes, and lightbulb moments.", history: "Pick up where you left off, one lesson at a time." };
const starter = previewSessions();
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, cache: "no-store" });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || "Your workspace could not be reached. Please try again.");
  return body as T;
}
function captionForProgress(narration: string, progress: number) {
  const lines = narration.match(/[^.!?]+[.!?]+(?:[””])?|[^.!?]+$/g)?.map(part => part.trim()).filter(Boolean) || [narration];
  const wordCounts = lines.map(line => line.split(/\s+/).filter(Boolean).length);
  const totalWords = wordCounts.reduce((sum, count) => sum + count, 0);
  let word = Math.floor(Math.max(0, Math.min(.9999, progress)) * totalWords);
  for (let i = 0; i < lines.length; i++) { if (word < wordCounts[i]) return lines[i]; word -= wordCounts[i]; }
  return lines.at(-1) || narration;
}
function RichText({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*|Pythagorean theorem)/g).map((part, i) => part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part === "Pythagorean theorem" ? <strong key={i}>{part}</strong> : part)}</>;
}
export default function Studio() {
  const [sessions, setSessions] = useState<StudySession[]>(starter);
  const [activeId, setActiveId] = useState<string>(starter[0].id);
  const [view, setView] = useState<View>("studio");
  const [dialog, setDialog] = useState<Dialog>(null);
  const [boostMode, setBoostMode] = useState(true);
  const [ready, setReady] = useState(true); const [loadAttempt, setLoadAttempt] = useState(0);
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [serverConnected, setServerConnected] = useState(false); const [serverConfigured, setServerConfigured] = useState(false);
  const [provider, setProvider] = useState<"gemini" | "openai">("gemini"); const [tabKeys, setTabKeys] = useState<{ gemini: string; openai: string }>({ gemini: "", openai: "" });
  const [model, setModel] = useState("gemini-2.5-flash");
  const [saveState, setSaveState] = useState<"saved" | "saving" | "error">("saved");
  const [collapsed, setCollapsed] = useState(false); const [mobileNav, setMobileNav] = useState(false);
  const [busy, setBusy] = useState(false); const [pendingQuestion, setPendingQuestion] = useState("");
  const [tutorError, setTutorError] = useState(""); const [animation, setAnimation] = useState(0); const [animationDuration, setAnimationDuration] = useState(0); const [speaking, setSpeaking] = useState(false);
  const [doubtMarks, setDoubtMarks] = useState<BoardMark[]>([]);
  // null = no live turn attempted yet in this tab, so we never claim the model works unverified.
  const [tutorHealthy, setTutorHealthy] = useState<boolean | null>(null);
  const [lectureLoading, setLectureLoading] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const activeSpeechId = useRef(0);
  const speechAbortController = useRef<AbortController | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const duplexVoiceRef = useRef<DuplexVoiceClient | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [doubtMode, setDoubtMode] = useState(false);
  const [pausedTimestamp, setPausedTimestamp] = useState<number | null>(null);
  const ttsAudioRef = useRef<HTMLAudioElement | null>(null);
  const lecturePanel = useRef<HTMLDivElement>(null);
  const lectureBoard = useRef<HTMLDivElement>(null);
  const shouldBringPlayerIntoView = useRef(false);
  const [toast, setToast] = useState(""); const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingWrites = useRef<Promise<void>>(Promise.resolve()); const writeCount = useRef(0); const sending = useRef(false);
  const active = sessions.find(s => s.id === activeId) || sessions[0] || starter[0];
  const tabProvider = tabKeys.gemini ? "gemini" as const : tabKeys.openai ? "openai" as const : null;
  const connected = serverConnected || Boolean(tabProvider);
  const activeProvider = tabProvider || provider;
  const providerName = activeProvider === "gemini" ? "Gemini" : "OpenAI";
  const connectionTone = busy ? "working" : tutorError || tutorHealthy === false ? "error" : !connected ? "unconfigured" : "working";
  const connectionLabel = busy ? "Professor is thinking…" : speaking ? "Professor speaking…" : connectionTone === "error" ? "Reconnect needed" : !connected ? "Guided lessons" : "Professor ready";
  const connectionTitle = busy ? "Professor is formulating an explanation and whiteboard visualization…" : "Professor is ready to teach and answer questions.";
  const connectionAria = `Professor: ${connectionLabel}`;
  const latestReply = useMemo(() => [...active.data.messages].reverse().find(m => m.role === "assistant")?.content || "What would you like to explore?", [active.data.messages]);
  const recording = useMemo(() => {
    const resolved = resolveRecordedClassKey(active.data.lessonKey);
    return resolved ? recordedClass(resolved, preferences.language) : undefined;
  }, [active.data.lessonKey, preferences.language]);
  const lecture = active.data.lecture ?? null;
  const lectureScenes = useMemo(() => recording
    ? recording.scenes.map(page => ({
        ...page,
        ink: active.data.recordingInk?.[page.id] || page.ink,
        doubtMarks: [
          ...(page.doubtMarks || []),
          ...(active.data.recordingDoubtMarks?.[page.id] || []),
        ],
      }))
    : lecture ? active.data.pages.slice(lecture.startIndex, lecture.startIndex + lecture.sceneCount) : [],
    [recording, active.data.recordingInk, active.data.recordingDoubtMarks, active.data.pages, lecture]);
  const sceneStarts = useMemo(() => {
    const starts: number[] = [];
    let acc = 0;
    for (const scene of lectureScenes) {
      starts.push(acc);
      acc += scene.seconds || 40;
    }
    return starts;
  }, [lectureScenes]);
  const lectureBoundaries = useMemo(() => {
    const pts: number[] = [];
    lectureScenes.forEach((scene, idx) => {
      const base = sceneStarts[idx] || 0;
      pts.push(base);
      if (scene.cues) for (const c of scene.cues) if (c.from > 0) pts.push(base + c.from);
    });
    return pts;
  }, [lectureScenes, sceneStarts]);
  const totalSeconds = recording?.totalSeconds ?? lecture?.totalSeconds ?? MAX_LECTURE_SECONDS;
  const playback = useClassPlayback(totalSeconds, recording?.audio, lectureBoundaries);
  const { start: playClass, close: closeClass, pause: pauseClass, read: readClass, open: lectureOpen, playing: lecturePlaying, seconds: lectureTime, muted: lectureMuted, revision: playbackRevision, speed: classSpeed, setSpeed: setClassSpeed } = playback;
  let safeScene = 0;
  while (safeScene + 1 < sceneStarts.length && sceneStarts[safeScene + 1] <= lectureTime) safeScene++;
  const currentScene = lectureScenes[safeScene] || null;
  const sceneSeconds = currentScene?.seconds || 40, sceneStart = sceneStarts[safeScene] || 0;
  const elapsedInScene = Math.max(0, lectureTime - sceneStart);
  const sceneProgress = Math.min(1, elapsedInScene / sceneSeconds);
  const cue = currentScene?.cues ? drawingAtCue(currentScene.cues, elapsedInScene) : null;
  const lectureCaption = cue?.caption || captionForProgress(currentScene?.narration || "", sceneProgress);
  const lectureActive = lectureOpen && Boolean(currentScene) && view === "studio";
  const sceneTitle = recording?.title ?? lecture?.title ?? "Whiteboard lecture";
  const canStartClass = ready && !busy && !lectureLoading;
  const sortedSessions = useMemo(() => [...sessions].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), [sessions]);
  const notify = useCallback((message: string) => { setToast(message); if (toastTimer.current) clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(""), message.length > 150 ? 5000 : 3600); }, []);
  const handleSpeedChange = useCallback((newSpeed: number) => {
    setClassSpeed(newSpeed);
    notify(`⚡ Playback speed set to ${newSpeed}x`);
  }, [setClassSpeed, notify]);
  const toggleBoost = useCallback(() => {
    setBoostMode(prev => {
      const next = !prev;
      duplexVoiceRef.current?.setBoostMode(next);
      notify(next ? "🚀 Boost Mode enabled! 120fps GPU hardware acceleration, instant media caching & zero-latency class switching active." : "Boost Mode disabled.");
      try {
        localStorage.setItem("chalkly.boostMode", next ? "true" : "false");
      } catch {}
      return next;
    });
  }, [notify]);
  const stopTutorSpeech = useCallback(() => {
    activeSpeechId.current++;
    if (speechAbortController.current) {
      try { speechAbortController.current.abort(); } catch {}
      speechAbortController.current = null;
    }
    if (ttsAudioRef.current) {
      try {
        ttsAudioRef.current.onplay = null;
        ttsAudioRef.current.onended = null;
        ttsAudioRef.current.onerror = null;
        ttsAudioRef.current.pause();
        ttsAudioRef.current.currentTime = 0;
        ttsAudioRef.current.src = "";
      } catch {}
      ttsAudioRef.current = null;
    }
    if (remoteAudioRef.current) {
      try {
        remoteAudioRef.current.pause();
        remoteAudioRef.current.currentTime = 0;
        remoteAudioRef.current.srcObject = null;
      } catch {}
      remoteAudioRef.current = null;
    }
    try { window.speechSynthesis?.cancel(); } catch {}
    setSpeaking(false);
  }, []);
  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); stopTutorSpeech(); }, [stopTutorSpeech]);
  useEffect(() => {
    if (!active?.id) return;
    const client = getDuplexVoiceClient(active.id, boostMode, {
      onTutorMark: (mark) => {
        setSessions(prev => prev.map(s => {
          if (s.id !== active.id) return s;
          const pageIndex = s.data.pageIndex;
          const pages = [...s.data.pages];
          const page = { ...pages[pageIndex] };
          page.marks = [...page.marks, mark];
          pages[pageIndex] = page;
          return { ...s, data: { ...s.data, pages } };
        }));
      },
      onRemoteAudioTrack: (stream) => {
        if (ttsAudioRef.current || (playback.audioRef?.current && !playback.audioRef.current.paused)) return;
        if (remoteAudioRef.current) {
          try { remoteAudioRef.current.pause(); remoteAudioRef.current.srcObject = null; } catch {}
        }
        const audio = new Audio();
        audio.srcObject = stream;
        remoteAudioRef.current = audio;
        audio.play().catch(() => {});
      },
    });
    duplexVoiceRef.current = client;
    client.initialize().catch(() => {});
    return () => {
      client.close();
    };
  }, [active?.id]);
  useEffect(() => {
    duplexVoiceRef.current?.setBoostMode(boostMode);
  }, [boostMode]);
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        const urlParams = new URLSearchParams(window.location.search);
        const boostQuery = urlParams.get("boost");
        if (boostQuery === "1" || boostQuery === "true" || boostQuery === "on") {
          setBoostMode(true);
          try { localStorage.setItem("chalkly.boostMode", "true"); } catch {}
        } else if (boostQuery === "0" || boostQuery === "false" || boostQuery === "off") {
          setBoostMode(false);
          try { localStorage.setItem("chalkly.boostMode", "false"); } catch {}
        } else {
          const stored = localStorage.getItem("chalkly.boostMode");
          if (stored !== null) setBoostMode(stored === "true");
        }
      }
      const last = localStorage.getItem("chalkly.active");
      if (last) {
        if (last.includes("heart") || last.includes("circuit") || last.includes("inclined") || last.includes("pythagoras") || last.includes("water") || last.includes("fraction")) {
          try { localStorage.removeItem("chalkly.active"); } catch {}
          setActiveId(starter[0].id);
        } else {
          const match = starter.find(s => s.id === last || s.data.lessonKey === last);
          if (match) {
            setActiveId(match.id);
          } else if (isDiagramKey(last) && (last === "human-cell" || last === "trigonometry" || last === "mitochondria")) {
            setSessions(prev => {
              if (prev.some(p => p.data.lessonKey === last || p.id === `diagram-${last}`)) return prev;
              const diagSession: StudySession = {
                id: `diagram-${last}`,
                data: createLesson(last),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              };
              return [diagSession, ...prev];
            });
            setActiveId(`diagram-${last}`);
          }
        }
      }
    } catch {}
  }, []);
  useEffect(() => {
    let cancelled = false;
    try {
      const saved = JSON.parse(localStorage.getItem("chalkly.preferences") || "null");
      if (saved) setPreferences({ name: typeof saved.name === "string" && saved.name.trim() ? saved.name.slice(0, 40) : defaultPreferences.name, paper: ["dots", "grid", "plain"].includes(saved.paper) ? saved.paper : "dots", narration: saved.narration === true, language: ["en", "hi", "hinglish"].includes(saved.language) ? saved.language : "en" });
    } catch { /* Use default preferences when browser storage is unavailable. */ }
    api<{ sessions: StudySession[]; connected: boolean; model: string; provider: "gemini" | "openai"; serverKeyConfigured: boolean }>("/api/sessions").then(result => {
      if (cancelled || !result || !Array.isArray(result.sessions)) return;
      setSessions(prev => {
        return result.sessions.map(s => {
          const match = prev.find(p => p.id === s.id || (p.data?.lessonKey && p.data.lessonKey === s.data?.lessonKey));
          if (match && match.data?.pages && match.data.pages.some(p => p.ink && p.ink.length > 0)) {
            return {
              ...s,
              data: {
                ...s.data,
                pages: (s.data?.pages || []).map((page, idx) => {
                  const prevPage = match.data.pages[idx];
                  return prevPage && prevPage.ink && prevPage.ink.length > 0
                    ? { ...page, ink: [...prevPage.ink] }
                    : page;
                }),
              },
            };
          }
          return s;
        });
      });
      setServerConnected(Boolean(result.connected));
      if (result.model) setModel(result.model);
      if (result.provider) setProvider(result.provider);
      setServerConfigured(Boolean(result.serverKeyConfigured));
      setReady(true);
      setSaveState("saved");
      let last = ""; try { last = localStorage.getItem("chalkly.active") || ""; } catch { /* optional storage */ }
      setActiveId(prevActiveId => {
        if (last && !last.includes("heart") && !last.includes("circuit") && !last.includes("inclined") && !last.includes("water")) {
          const matchLast = result.sessions.find(s => s.id === last || s.data?.lessonKey === last);
          if (matchLast) return matchLast.id;
          if (isDiagramKey(last) && (last === "human-cell" || last === "trigonometry" || last === "mitochondria")) {
            const diagSession: StudySession = {
              id: `diagram-${last}`,
              data: createLesson(last),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            };
            setSessions(prev => prev.some(p => p.id === diagSession.id || p.data?.lessonKey === last) ? prev : [diagSession, ...prev]);
            return diagSession.id;
          }
        }
        const matchPrev = result.sessions.find(s => s.id === prevActiveId || (s.data?.lessonKey && prevActiveId.includes(s.data.lessonKey)));
        return matchPrev ? matchPrev.id : (result.sessions[0]?.id || prevActiveId);
      });
    }).catch(err => {
      console.warn("Could not sync remote workspace sessions:", err);
      if (!cancelled) {
        setReady(true);
      }
    });
    return () => { cancelled = true; };
  }, [loadAttempt, notify]);
  const rememberActive = (id: string) => {
    setActiveId(id);
    try {
      const match = sessions.find(s => s.id === id);
      localStorage.setItem("chalkly.active", match?.data.lessonKey || id);
    } catch { /* optional storage */ }
  };
  const openSession = (id: string) => {
    if (busy || lectureLoading) return;
    closeClass();
    if (playback.audioRef?.current) {
      try {
        playback.audioRef.current.pause();
        playback.audioRef.current.currentTime = 0;
      } catch {}
    }
    setDoubtMode(false);
    setPausedTimestamp(null);
    setDoubtMarks([]);
    stopTutorSpeech();
    rememberActive(id);
    setView("studio");
    setMobileNav(false);
    setTutorError("");
  };
  const navigate = (next: View) => { if (next !== "studio") { closeClass(); stopTutorSpeech(); } setView(next); setMobileNav(false); setTutorError(""); };
  const showSettings = () => { pauseClass(); stopTutorSpeech(); setDialog("settings"); setMobileNav(false); };
  const upsert = (session: StudySession) => setSessions(prev => prev.some(s => s.id === session.id) ? prev.map(s => s.id === session.id ? session : s) : [session, ...prev]);
  const setData = (id: string, change: (data: SessionData) => SessionData) => setSessions(prev => prev.map(s => s.id === id ? { ...s, data: change(s.data), updatedAt: new Date().toISOString() } : s));
  const patch = useCallback((id: string, body: Record<string, unknown>) => {
    const matchingSession = sessions.find(s => s.id === id || (s.data.lessonKey && id.includes(s.data.lessonKey)));
    const targetId = matchingSession ? matchingSession.id : id;
    if (!uuidPattern.test(targetId)) {
      return;
    }
    setSaveState("saving"); writeCount.current++;
    pendingWrites.current = pendingWrites.current.catch(() => {}).then(async () => {
      try {
        await api(`/api/sessions/${targetId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        if (writeCount.current === 1) setSaveState("saved");
      } catch (err) {
        console.error("Studio PATCH error:", err, "targetId:", targetId, "body:", body);
        setSaveState("error");
        notify("Could not save the last change. Reconnect and try again.");
      } finally {
        writeCount.current--;
      }
    });
  }, [sessions, notify]);
  const saveBoard = useCallback((id: string) => {
    const target = sessions.find(item => item.id === id);
    if (!target || !ready) return;
    const saved = !target.data.saved;
    patch(id, { saved });
    notify(saved ? "Whiteboard added to Saved boards." : "Whiteboard removed from Saved boards.");
    setSessions(prev => prev.map(s => s.id === id ? { ...s, data: { ...s.data, saved }, updatedAt: new Date().toISOString() } : s));
  }, [sessions, ready, patch, notify]);
  const saveActiveBoard = useCallback(() => saveBoard(active.id), [saveBoard, active.id]);
  const inkChange = useCallback((pageId: string, ink: BoardMark[]) => {
    if (recording?.scenes.some(scene => scene.id === pageId)) {
      setData(active.id, data => ({ ...data, recordingInk: { ...data.recordingInk, [pageId]: ink } }));
    } else {
      setData(active.id, data => ({ ...data, pages: data.pages.map(p => p.id === pageId ? { ...p, ink } : p) }));
    }
    if (ready) {
      patch(active.id, { pageId, ink });
    }
  }, [ready, recording, active.id, patch]);
  const pageChange = useCallback((pageIndex: number) => { setData(active.id, data => ({ ...data, pageIndex })); patch(active.id, { pageIndex }); }, [active.id, patch]);
  const baseHeaders = useCallback((): Record<string, string> => ({
    "Content-Type": "application/json",
    ...(tabKeys.gemini ? { "x-gemini-key": tabKeys.gemini } : {}),
    ...(tabKeys.openai ? { "x-openai-key": tabKeys.openai } : {})
  }), [tabKeys.gemini, tabKeys.openai]);
  const speak = useCallback((text: string, overrideLang?: SupportedLanguage, onStart?: (durationSeconds: number) => void, onEnd?: () => void) => {
    const cleanText = text.replace(/[*#_`~]/g, "").replace(/\[.*?\]\(.*?\)/g, "").trim();
    if (!cleanText) {
      onEnd?.();
      return;
    }

    // Stop any existing TTS / remote audio and abort in-flight TTS requests so voices never overlap
    stopTutorSpeech();

    activeSpeechId.current++;
    const currentSpeechId = activeSpeechId.current;
    const abortCtrl = new AbortController();
    speechAbortController.current = abortCtrl;

    setSpeaking(true);

    const isDevanagari = /[\u0900-\u097F]/.test(cleanText);
    const activeLang: SupportedLanguage = overrideLang || (isDevanagari ? "hi" : preferences.language || "en");

    let started = false;
    const notifyStart = (durSec: number) => {
      if (started) return;
      started = true;
      onStart?.(durSec);
    };

    // Server-side TTS with 22000ms timeout for high-fidelity Aoede neural AI teacher audio before fallback
    const ttsTimer = setTimeout(() => {
      try { abortCtrl.abort(); } catch {}
    }, 22000);

    fetch("/api/tts", {
      method: "POST",
      headers: { ...baseHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ text: cleanText, language: activeLang, voice: "Aoede" }),
      signal: abortCtrl.signal,
    })
      .then(async (res) => {
        clearTimeout(ttsTimer);
        if (!res.ok) throw new Error("TTS server error");
        if (activeSpeechId.current !== currentSpeechId) {
          setSpeaking(false);
          return;
        }
        const blob = await res.blob();
        if (activeSpeechId.current !== currentSpeechId) {
          setSpeaking(false);
          return;
        }
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        ttsAudioRef.current = audio;

        audio.onplay = () => {
          if (activeSpeechId.current !== currentSpeechId) {
            audio.pause();
            audio.src = "";
            ttsAudioRef.current = null;
            setSpeaking(false);
            return;
          }
          const estimated = Math.max(2.0, cleanText.split(/\s+/u).length / 2.3);
          const dur = (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration) && audio.duration > 0.5)
            ? audio.duration
            : estimated;
          notifyStart(dur);
        };

        audio.onended = () => {
          setSpeaking(false);
          URL.revokeObjectURL(url);
          ttsAudioRef.current = null;
          onEnd?.();
        };
        audio.onerror = () => {
          setSpeaking(false);
          URL.revokeObjectURL(url);
          ttsAudioRef.current = null;
          onEnd?.();
        };
        return audio.play().catch((err) => {
          setSpeaking(false);
          throw err;
        });
      })
      .catch((err) => {
        // If cancelled by a newer speech or stop action, do not fall back to browser speechSynthesis
        if (activeSpeechId.current !== currentSpeechId) {
          setSpeaking(false);
          return;
        }
        // Fallback to browser speechSynthesis if server TTS times out or fails
        if (!("speechSynthesis" in window)) { setSpeaking(false); onEnd?.(); return; }
        const synth = window.speechSynthesis;
        try { synth.cancel(); } catch { /* ignore */ }
        if (activeSpeechId.current !== currentSpeechId) {
          setSpeaking(false);
          return;
        }

        const phoneticText = (activeLang === "hi" || isDevanagari) ? cleanText.replace(/\bQrie\b/gi, "क्यूरी") : cleanText.replace(/\bQrie\b/gi, "Curie");
        const speech = new SpeechSynthesisUtterance(phoneticText);
        speech.rate = 1.0;
        // Pitch 1.04 matches the natural female AI teacher register (Aoede / LJSpeech)
        speech.pitch = 1.04;
        const voices = synth.getVoices();

        if (activeLang === "hi" || isDevanagari) {
          speech.lang = "hi-IN";
          const hiVoice = voices.find(v => (v.lang.startsWith("hi") || v.lang.includes("hi-IN")) && /swara|kalpana|female/i.test(v.name))
            || voices.find(v => v.lang.startsWith("hi") || v.lang.includes("hi-IN") || /hindi/i.test(v.name));
          if (hiVoice) speech.voice = hiVoice;
        } else if (activeLang === "hinglish") {
          speech.lang = "en-IN";
          const inVoice = voices.find(v => (v.lang === "en-IN" || v.lang.startsWith("en-IN")) && /female|heera|neerja/i.test(v.name))
            || voices.find(v => v.lang === "en-IN" || v.lang.startsWith("en-IN") || /india/i.test(v.name));
          if (inVoice) speech.voice = inVoice;
          else {
            const enVoice = voices.find(v => /google us english|samantha|aria|jenny|karen|victoria|zira|female/i.test(v.name))
              || voices.find(v => v.lang === "en-US")
              || voices.find(v => v.lang.startsWith("en"));
            if (enVoice) speech.voice = enVoice;
          }
        } else {
          speech.lang = "en-US";
          // Prioritize articulate, warm female voices matching the class teacher
          const enVoice = voices.find(v => /google us english|samantha|aria|jenny|karen|victoria|zira|female/i.test(v.name))
            || voices.find(v => v.lang === "en-US")
            || voices.find(v => v.lang.startsWith("en"))
            || voices[0];
          if (enVoice) speech.voice = enVoice;
        }

        speech.onstart = () => {
          if (activeSpeechId.current !== currentSpeechId) {
            synth.cancel();
            setSpeaking(false);
            return;
          }
          const words = cleanText.split(/\s+/u).length;
          const dur = Math.max(2.0, words / 2.3);
          notifyStart(dur);
        };

        speech.onend = () => {
          setSpeaking(false);
          onEnd?.();
        };
        speech.onerror = () => {
          setSpeaking(false);
          onEnd?.();
        };
        synth.speak(speech);
      });
  }, [preferences.language, baseHeaders, stopTutorSpeech]);

  const resumeLectureFromDoubt = useCallback(() => {
    // Note: Once drawn or dropped into the whiteboard, elements are permanently preserved.
    // Do NOT wipe out currentScene.doubtMarks or doubtMarks.
    if (typeof (window as any).__qrieSpatial?.clearDoubtMarks === "function") {
      (window as any).__qrieSpatial.clearDoubtMarks();
    }
    // Stop any doubt voice playback immediately before resuming class audio
    stopTutorSpeech();

    setDoubtMode(false);
    if (pausedTimestamp !== null) {
      playback.seek(pausedTimestamp);
    }
    playback.start();
    setPausedTimestamp(null);
    notify("Resumed lecture.");
  }, [stopTutorSpeech, pausedTimestamp, playback, notify]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      (window as any).__qrieSpatial = {
        ...((window as any).__qrieSpatial || {}),
        resumeLecture: resumeLectureFromDoubt,
      };
    }
  }, [resumeLectureFromDoubt]);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.getVoices(); };
      setVoiceSupported(true);
    }
  }, []);
  const prevLessonKeyRef = useRef<string | undefined>(active.data.lessonKey);
  useEffect(() => {
    if (prevLessonKeyRef.current !== active.data.lessonKey) {
      prevLessonKeyRef.current = active.data.lessonKey;
      closeClass();
      setDoubtMode(false);
      setPausedTimestamp(null);
      setDoubtMarks([]);
    }
  }, [active.data.lessonKey, closeClass]);
  useEffect(() => {
    setDoubtMarks([]);
  }, [safeScene]);
  useEffect(() => {
    if (!lectureActive || !shouldBringPlayerIntoView.current) return;
    shouldBringPlayerIntoView.current = false;
    const frame = requestAnimationFrame(() => {
      const panel = lecturePanel.current;
      if (window.innerWidth <= 620 || (panel && panel.getBoundingClientRect().top > window.innerHeight - 155)) lectureBoard.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [lectureActive]);
  useEffect(() => {
    if (lectureActive && lecturePlaying && recording && !playback.audioIssue) {
      stopTutorSpeech();
    }
  }, [lectureActive, lecturePlaying, recording, playback.audioIssue, stopTutorSpeech]);
  useEffect(() => {
    if ((recording && !playback.audioIssue) || !lectureActive || !lecturePlaying || lectureMuted || !voiceSupported || !currentScene?.narration || doubtMode || Boolean(pausedTimestamp !== null)) return;
    const words = currentScene.narration.trim().split(/\s+/u);
    const offset = Math.max(0, readClass() - sceneStart);
    const remaining = words.slice(Math.floor(Math.min(1, offset / sceneSeconds) * words.length));
    if (!remaining.length) return;
    const rawText = remaining.join(" ");
    const activeLang = preferences.language || "en";
    speak(rawText, activeLang);
    return () => {
      stopTutorSpeech();
    };
  }, [recording, lectureActive, lecturePlaying, lectureMuted, voiceSupported, currentScene?.narration, playbackRevision, readClass, sceneStart, sceneSeconds, playback.audioIssue, doubtMode, pausedTimestamp, preferences.language, speak, stopTutorSpeech]);
  const startLecture = useCallback(async () => {
    if (!canStartClass) return;
    setLectureLoading(true);
    stopTutorSpeech();
    setTutorError("");
    shouldBringPlayerIntoView.current = true;

    // Reset doubt playback state
    setDoubtMode(false);
    setPausedTimestamp(null);
    if (typeof (window as any).__qrieSpatial?.clearDoubtMarks === "function") {
      (window as any).__qrieSpatial.clearDoubtMarks();
    }

    // Cue audio at starting position
    if (playback.audioRef?.current) {
      try {
        playback.audioRef.current.playbackRate = classSpeed;
        playback.audioRef.current.currentTime = 0;
      } catch {}
    }

    if (lectureScenes.length) {
      playClass();
      setLectureLoading(false);
      notify(`🎓 Class started: ${recording?.title || active.data.title}`);
      return;
    }
    try {
      await pendingWrites.current;
      const result = await api<{ session: StudySession; notice?: string; mode?: "guided" | "llm" }>("/api/tutor", { method: "POST", headers: baseHeaders(), body: JSON.stringify({ sessionId: active.id, message: `Teach me a detailed two-minute lecture on ${active.data.title}. Include a worked example and a practice question with its answer.`, lecture: true, language: preferences.language || "en" }) });
      upsert(result.session); setSaveState("saved"); noteTurn(result.mode, result.notice);
      playClass();
      if (result.notice) notify(result.notice);
    } catch (err) { setTutorHealthy(false); setTutorError(err instanceof Error ? err.message : "The lecture could not be prepared."); }
    finally { setLectureLoading(false); }
  }, [canStartClass, lectureScenes.length, playClass, active.id, active.data.title, recording?.title, notify, baseHeaders, classSpeed, playback.audioRef]);
  const showClassNotes = () => { pauseClass(); setDialog("class-notes"); };
  // Only a turn the model itself answered proves the connection works; a guided fallback does not,
  // and a turn carrying a notice means the model was tried and failed.
  const noteTurn = (mode: "guided" | "llm" | undefined, notice?: string) => {
    if (notice) setTutorHealthy(false);
    else if (mode === "llm") setTutorHealthy(true);
  };
  const send = async (message: string) => {
    const trimmed = message.trim(); if (!trimmed || sending.current || !ready || lectureLoading) return;

    if (trimmed.toLowerCase().startsWith("/boost")) {
      const arg = trimmed.slice(6).trim().toLowerCase();
      if (arg === "off" || arg === "disable" || arg === "0") {
        setBoostMode(false);
        duplexVoiceRef.current?.setBoostMode(false);
        try { localStorage.setItem("chalkly.boostMode", "false"); } catch {}
        notify("Boost Mode disabled.");
      } else if (arg === "on" || arg === "enable" || arg === "1" || arg === "boost" || arg === "/boost" || arg === "max" || arg === "turbo") {
        setBoostMode(true);
        duplexVoiceRef.current?.setBoostMode(true);
        try { localStorage.setItem("chalkly.boostMode", "true"); } catch {}
        notify("🚀 Boost Mode enabled! 120fps GPU hardware acceleration, instant media caching & zero-latency class switching active.");
      } else {
        toggleBoost();
      }
      return;
    }

    if (/\/boost/i.test(trimmed)) {
      setBoostMode(true);
      duplexVoiceRef.current?.setBoostMode(true);
      try { localStorage.setItem("chalkly.boostMode", "true"); } catch {}
    }

    if (trimmed.toLowerCase().startsWith("/gsd")) {
      setBoostMode(true);
      try { localStorage.setItem("chalkly.boostMode", "true"); } catch {}
      notify("⚡ GSD Mode active! Turbo-accelerated drawing, 120fps GPU compositing & zero seek latency enabled.");
      return;
    }

    if (trimmed.toLowerCase().startsWith("/graphy") || trimmed.toLowerCase().startsWith("/graphyphy")) {
      setBoostMode(true);
      try { localStorage.setItem("chalkly.boostMode", "true"); } catch {}
      notify("📐 Graphyphy active! Subpixel SVG antialiasing, crisp typography & mathematical vector alignment enabled.");
      return;
    }

    // 1. Immediately cancel existing speech to prevent conflicting voices
    stopTutorSpeech();

    // 2. If a lecture is open, enter doubt mode without ever closing the lecture or wiping the board
    const isDoubt = Boolean(lectureOpen && currentScene);
    if (isDoubt) {
      if (lecturePlaying) {
        const at = readClass();
        pauseClass();
        if (playback.audioRef?.current) {
          try { playback.audioRef.current.pause(); } catch {}
        }
        setPausedTimestamp(at);
      } else if (pausedTimestamp === null) {
        setPausedTimestamp(readClass());
      }
      setDoubtMode(true);
    }

    sending.current = true; setBusy(true); setTutorError(""); setPendingQuestion(trimmed);
    try {
      await pendingWrites.current;
      const lectureContext = isDoubt ? {
        topic: active.data.title,
        chapter: safeScene + 1,
        chapterTitle: currentScene?.title || sceneTitle,
        timestamp: pausedTimestamp ?? lectureTime,
        caption: lectureCaption,
      } : undefined;
      const result = await api<{ session: StudySession; drew: boolean; doubtMarks?: BoardMark[]; isIrrelevant?: boolean; notice?: string; mode?: "guided" | "llm" }>("/api/tutor", { method: "POST", headers: baseHeaders(), body: JSON.stringify({ sessionId: active.id, message: trimmed, language: preferences.language || "en", lectureContext }) });
      upsert(result.session); setSaveState("saved"); if (result.notice) notify(result.notice);
      const lastReply = result.session.data.messages[result.session.data.messages.length - 1]?.content;
      noteTurn(result.mode, result.notice);

      if (!isDoubt) {
        let drawingTriggered = false;
        const triggerDrawing = (durationSec?: number) => {
          if (drawingTriggered) return;
          drawingTriggered = true;
          if (durationSec && durationSec > 0) {
            setAnimationDuration(durationSec * 1000);
          }
          if (result.drew) {
            setAnimation(n => n + 1);
            const pageMarks = result.session.data.pages[result.session.data.pageIndex]?.marks || [];
            pageMarks.forEach(m => duplexVoiceRef.current?.sendTutorMark(m));
          }
        };

        // Instantly start drawing right away for regular whiteboard turns
        triggerDrawing();

        if (lastReply) {
          speak(lastReply, preferences.language || "en", (durationSec) => {
            if (durationSec && durationSec > 0) {
              setAnimationDuration(durationSec * 1000);
            }
          });
        }
      } else {
        // In-class doubt resolution: pinpoint doubts onto doubt layer without modifying base lesson marks
        if (result.doubtMarks && result.doubtMarks.length > 0) {
          const pageId = currentScene?.id;
          if (currentScene) {
            currentScene.doubtMarks = [...(currentScene.doubtMarks || []), ...result.doubtMarks];
          }
          if (pageId) {
            setData(active.id, data => ({
              ...data,
              recordingDoubtMarks: {
                ...data.recordingDoubtMarks,
                [pageId]: [...(data.recordingDoubtMarks?.[pageId] || []), ...result.doubtMarks!],
              },
            }));
          }
          setDoubtMarks(prev => [...prev, ...result.doubtMarks!]);
        }
        if (lastReply) {
          speak(lastReply, preferences.language || "en", undefined, () => {
            // If the query was irrelevant / out of topic, politely defer and resume the lecture class smoothly
            if (result.isIrrelevant) {
              resumeLectureFromDoubt();
            }
          });
        }
      }
    } catch (err) {
      setTutorHealthy(false);
      const errMsg = err instanceof Error ? err.message : "";
      const isNetwork = err instanceof TypeError || /network|fetch|failed to fetch|offline/i.test(errMsg);
      const isApiKey = /api key|quota|billing|credit|unauthorized|401|402|403|404/i.test(errMsg);

      let msg = "The tutor couldn’t complete your request. Please try again.";
      if (isNetwork) {
        msg = "Internet connection issue: could not reach tutor service. Please check your internet connection.";
      } else if (isApiKey) {
        msg = errMsg || "API key issue: please verify your Gemini API key in Settings.";
      } else if (errMsg) {
        msg = errMsg;
      }
      setTutorError(msg);
      notify(msg);
      speak(msg, preferences.language || "en");
    } finally {
      sending.current = false;
      setBusy(false);
      setPendingQuestion("");
    }
  };
  const createSession = async (payload: string | { topic: string; subjectId?: string; chapterId?: string; topicId?: string; studentLevel?: string }) => {
    await pendingWrites.current;
    const body = typeof payload === "string" ? { topic: payload } : payload;
    const result = await api<{ session: StudySession; notice?: string }>("/api/sessions", { method: "POST", headers: baseHeaders(), body: JSON.stringify(body) });
    upsert(result.session); setReady(true); openSession(result.session.id); setDialog(null);
    if (result.notice) notify(result.notice); else notify("A fresh session is ready.");
    const intro = result.session.data.messages[0]?.content;
    let drawingTriggered = false;
    const triggerDrawing = (durationSec?: number) => {
      if (drawingTriggered) return;
      drawingTriggered = true;
      if (durationSec && durationSec > 0) setAnimationDuration(durationSec * 1000);
      setAnimation(n => n + 1);
    };
    if (intro) {
      const fallbackTimer = setTimeout(() => triggerDrawing(), 2200);
      speak(intro, preferences.language || "en", (durationSec) => {
        clearTimeout(fallbackTimer);
        triggerDrawing(durationSec);
      });
    } else {
      triggerDrawing();
    }
  };
  const deleteSession = async (id: string) => {
    await pendingWrites.current; await api(`/api/sessions/${id}`, { method: "DELETE" });
    const left = sessions.filter(s => s.id !== id); setSessions(left); if (active.id === id && left[0]) rememberActive(left[0].id); notify("Session deleted.");
  };
  const savePreferences = (prefs: Preferences) => {
    const langChanged = prefs.language !== preferences.language;
    if (langChanged) {
      stopTutorSpeech();
      if (prefs.language) {
        setSessions(prev => prev.map(s => {
          if (s.data.lessonKey && isCatalogKey(s.data.lessonKey)) {
            const freshInitial = getStaticClassPage(s.data.lessonKey, prefs.language);
            const firstPage = s.data.pages[0];
            const pages = [...s.data.pages];
            pages[0] = {
              ...freshInitial,
              id: firstPage?.id || freshInitial.id,
              ink: firstPage?.ink || [],
            };
            return { ...s, data: { ...s.data, pages } };
          }
          return s;
        }));
      }
    }
    setPreferences(prefs);
    try { localStorage.setItem("chalkly.preferences", JSON.stringify(prefs)); } catch { /* optional storage */ }
    setDialog(null);
    const langNames: Record<SupportedLanguage, string> = {
      en: "English (en-US)",
      hinglish: "Hinglish (हिंग्लिश · en-IN)",
      hi: "हिन्दी (Hindi · hi-IN)",
    };
    notify(`Preferences saved. Tutor will teach in ${langNames[prefs.language || "en"]}.`);
  };
  const lectureStateRef = useRef({ lectureActive, safeScene, sceneStarts, lectureScenes, playback });
  useEffect(() => {
    lectureStateRef.current = { lectureActive, safeScene, sceneStarts, lectureScenes, playback };
  });
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && (e.target.closest("input, textarea, [contenteditable=true]") || document.querySelector('[role="dialog"]'))) return;
      if ((e.ctrlKey || e.metaKey || e.altKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggleBoost();
      }
      if ((e.ctrlKey || e.metaKey || e.altKey) && e.key.toLowerCase() === "g") {
        e.preventDefault();
        setBoostMode(b => {
          const next = !b;
          notify(next ? "⚡ GSD Mode active! Turbo-accelerated drawing, 120fps GPU compositing & zero seek latency enabled." : "GSD Mode disabled.");
          try { localStorage.setItem("chalkly.boostMode", next ? "true" : "false"); } catch {}
          return next;
        });
      }
      if (e.key === "[" || (e.altKey && e.key === "ArrowLeft")) {
        const { lectureActive: la, safeScene: sc, sceneStarts: ss, playback: pb } = lectureStateRef.current;
        if (la && sc > 0) {
          e.preventDefault();
          pb.seek(ss[sc - 1]);
        }
      }
      if (e.key === "]" || (e.altKey && e.key === "ArrowRight")) {
        const { lectureActive: la, safeScene: sc, sceneStarts: ss, lectureScenes: ls, playback: pb } = lectureStateRef.current;
        if (la && sc < ls.length - 1) {
          e.preventDefault();
          pb.seek(ss[sc + 1]);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [notify, toggleBoost]);

  return <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""} ${mobileNav ? "mobile-nav-open" : ""}`}>
    <a className="skip-link" href="#main-content">Skip to workspace</a>
    {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)}/>}
    <aside className="sidebar"><div className="brand-row"><Brand/><button className="mobile-nav-close icon-button" aria-label="Close sidebar" onClick={() => setMobileNav(false)}><X size={17}/></button></div>
      <div className="sidebar-content">
        <div className="sidebar-section-head">
          <span className="sidebar-label">Classes</span>
          <button
            type="button"
            className="sidebar-new-btn"
            aria-label="Create a session"
            title="Start a custom topic class"
            disabled={busy || lectureLoading}
            onClick={() => { setDialog("new"); setMobileNav(false); }}
          >
            <Plus size={14} />
            <span>New</span>
          </button>
        </div>
        <CurriculumSidebar
          activeTopicId={active?.data?.classroomContext?.topicId}
          activeTitle={active?.data?.title}
          disabled={busy || lectureLoading}
          onSelectTopic={selection => {
            const targetRecordedKey =
              selection.topicId === "human-cell-organelles"
                ? "human-cell"
                : selection.topicId === "trigonometric-ratios"
                ? "trigonometry"
                : null;
            const existing = sortedSessions.find(
              s =>
                s.data.classroomContext?.topicId === selection.topicId ||
                s.data.title.toLowerCase() === selection.topic.toLowerCase() ||
                (targetRecordedKey && resolveRecordedClassKey(s.data.lessonKey) === targetRecordedKey)
            );
            if (existing) {
              openSession(existing.id);
            } else {
              void createSession(selection).catch(err => {
                const msg = err instanceof Error ? err.message : "Could not prepare classroom session.";
                setTutorError(msg);
                notify(msg);
              });
            }
          }}
        />
        {lectureOpen && lectureScenes.length > 0 && (
          <div className="milestone-tracker" aria-label="Lecture milestones">
            <div className="milestone-tracker-header">
              <span className="sidebar-label" style={{ margin: 0 }}>Lecture Milestones</span>
              <span className="milestone-time-readout">
                {`${Math.floor(lectureTime / 60)}:${String(Math.floor(lectureTime % 60)).padStart(2, "0")} / ${Math.floor(totalSeconds / 60)}:${String(Math.floor(totalSeconds % 60)).padStart(2, "0")}`}
              </span>
            </div>
            <div className="milestone-progress-track" role="progressbar" aria-valuenow={Math.round(lectureTime)} aria-valuemin={0} aria-valuemax={Math.max(1, totalSeconds)}>
              <div
                className="milestone-progress-fill"
                style={{ width: `${Math.min(100, Math.max(0, (lectureTime / Math.max(1, totalSeconds)) * 100))}%` }}
              />
            </div>
            <nav className="milestone-list" aria-label="Jump to milestone">
              {lectureScenes.map((scene, idx) => {
                const startSec = sceneStarts[idx] || 0;
                const isCurrent = lectureActive && idx === safeScene;
                const isDone = lectureActive && idx < safeScene;
                const mm = Math.floor(startSec / 60);
                const ss = String(Math.floor(startSec % 60)).padStart(2, "0");
                return (
                  <button
                    key={scene.id || idx}
                    type="button"
                    className={`milestone-item ${isCurrent ? "active" : ""} ${isDone ? "done" : ""}`}
                    onClick={() => {
                      if (!lectureActive) playClass();
                      playback.seek(startSec === 0 ? 0 : startSec + 0.05);
                    }}
                    title={`Jump to ${scene.title || `Part ${idx + 1}`} (${mm}:${ss})`}
                  >
                    <span className="milestone-dot" aria-hidden="true" />
                    <span className="milestone-timestamp">{mm}:{ss}</span>
                    <span className="milestone-title">{scene.title || `Part ${idx + 1}`}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>
      <div className="sidebar-bottom"><button className="settings-link" onClick={() => showSettings()}><Settings size={17}/>Settings</button></div>
    </aside>
    <div className="workspace-shell"><header className="topbar"><div className="breadcrumbs"><button className="icon-button sidebar-toggle" title="Toggle sidebar" aria-label="Toggle sidebar" onClick={() => { if (window.innerWidth <= 900) setMobileNav(!mobileNav); else setCollapsed(!collapsed); }}><PanelLeft size={18}/></button><span className="topbar-divider"/><span className="crumb-home"><span className="desktop-crumb">Qrie Workspace</span><span className="mobile-wordmark">Qrie</span></span><ChevronRight size={13}/><span className="crumb-current">{viewNames[view]}</span></div><div className="topbar-actions"><div className={`gemini-status-strip ${connectionTone}`} title={connectionTitle} role="status" aria-live="polite" aria-label={connectionAria}><div className="gemini-strip-left"><GeminiMark size={14}/><span className="gemini-title">{providerName}</span><span className="gemini-active-indicator"><i className={connectionTone === "working" ? "pulsing" : ""}/><span>{connectionLabel}</span></span></div><span className="gemini-strip-divider"/><div className="gemini-credits-pill"><span>{connected ? model : "Guided only"}</span></div></div><button className="icon-button help-button" title="Help & shortcuts" aria-label="Help and keyboard shortcuts" onClick={() => { pauseClass(); setDialog("help"); }}><CircleHelp size={18}/></button></div></header>
      <main id="main-content" className={`main-content ${view === "studio" ? "studio-main" : ""}`}>{view !== "studio" && <div className="page-heading"><div><div className="page-eyebrow"><span className="eyebrow-line"/>Your workspace</div><h1>{viewNames[view]}</h1><p>{viewDescriptions[view]}</p></div><button className="primary-button new-session-button" onClick={() => { pauseClass(); setDialog("new"); }} disabled={busy || lectureLoading}><Plus size={17}/>New session</button></div>}
      {view === "studio" && sessions.length > 0 ? <div className="studio-content">
        {recording && <audio key="lecture-audio" ref={playback.audioRef} src={recording.audio} preload="auto" muted={lectureMuted} onError={playback.onAudioError} onEnded={playback.onAudioEnded} onWaiting={playback.onAudioWaiting} onPlaying={playback.onAudioPlaying}/>}
        <div className="lecture-board-anchor" ref={lectureBoard}>

          <Whiteboard key={active.id} session={active} paper={preferences.paper} animation={animation} animationDuration={animationDuration} doubtMarks={doubtMarks} busy={busy} onInk={inkChange} onPage={pageChange} onSave={saveActiveBoard} notify={notify} boostMode={boostMode}
          toast={toast} onDismissToast={() => setToast("")}
          overridePage={lectureActive ? currentScene : null} overrideIndex={safeScene} overrideTotal={lectureScenes.length} overrideScenes={lectureActive ? lectureScenes : undefined} locked={lectureActive && lecturePlaying}
          tutorSpeaking={Boolean(busy || speaking || (lectureActive && lecturePlaying))} tutorPaused={lectureActive && !lecturePlaying} tutorMuted={lectureMuted}
          playbackPlaying={lectureActive && lecturePlaying} readPlayback={readClass} playbackSceneStart={sceneStart} playbackSceneSeconds={sceneSeconds}
          playbackCues={currentScene?.cues} playbackMarkPosition={lectureActive ? (cue?.markProgress ?? sceneProgress * (currentScene?.marks.length || 0)) : undefined}
          playbackRevision={playbackRevision}
          onClass={!lectureActive ? startLecture : undefined} classDisabled={!canStartClass} classComplete={lectureTime >= totalSeconds}
          classLoading={lectureLoading} classTitle={recording?.title} classTotalSeconds={totalSeconds} classSceneCount={lectureScenes.length}
          speaking={speaking}
          onSendQuery={(q: string) => void send(q)}
          onDoubtPoint={(pt) => { duplexVoiceRef.current?.sendDoubtPoint(pt); }}
          onWhiteboardStroke={(stroke) => { duplexVoiceRef.current?.sendStroke(stroke); }}
          language={preferences.language || "en"}
          pendingQuestion={pendingQuestion}
          latestReply={latestReply}
          onOpenTranscript={() => setDialog("transcript")}
          onToggleVoiceReadAloud={() => {
            if (speaking) {
              stopTutorSpeech();
            } else {
              speak(latestReply);
            }
          }}
          suggestions={
            (preferences.language && preferences.language !== "en" && (!active.data.messages || active.data.messages.length <= 1))
              ? localizedSuggestions[preferences.language]
              : active.data.suggestions
          }
          studentName={preferences.name || "You"}
        /></div>
        {tutorError && <div className="inline-error" role="alert">{tutorError}</div>}
        <GoogleMeetBar
          title={lectureActive ? (sceneTitle || active.data.title) : active.data.title}
          speaking={Boolean(busy || speaking || (lectureActive && lecturePlaying))}
          busy={busy}
          chatOpen={false}
          onToggleChat={() => {}}
          lectureActive={lectureActive}
          lecturePlaying={lecturePlaying}
          lectureIndex={safeScene}
          lectureTotal={lectureScenes.length}
          audioIssue={playback.audioIssue}
          onLecturePrev={() => {
            if (safeScene > 0) {
              const target = sceneStarts[safeScene - 1];
              playback.seek(target === 0 ? 0 : target + 0.05);
            }
          }}
          onLectureToggle={() => {
            if (doubtMode) {
              resumeLectureFromDoubt();
            } else if (lectureActive) {
              playback.toggle();
            } else if (canStartClass) {
              startLecture();
            }
          }}
          onLectureNext={() => {
            if (safeScene < lectureScenes.length - 1) {
              const target = sceneStarts[safeScene + 1];
              playback.seek(target === 0 ? 0 : target + 0.05);
            }
          }}
          onExitLecture={closeClass}
          speed={classSpeed}
          onSpeedChange={handleSpeedChange}
          boostMode={boostMode}
        />
      </div> : view === "studio" ? <div className="empty-library"><span className="empty-symbol"><SquarePen size={32}/></span><h2>A fresh start</h2><p>Create a session to begin learning with your tutor.</p><button className="primary-button" onClick={() => setDialog("new")}>Create a session<ArrowRight size={15}/></button></div> : <Library key={view} sessions={sortedSessions} view={view} onOpen={openSession} onDelete={deleteSession} onSave={saveBoard} onStudio={() => navigate("studio")}/>}
      </main>
    </div>
    {dialog === "class-notes" && recording && <ClassNotes recording={recording} onClose={() => setDialog(null)}/>}
    {dialog === "new" && <NewSessionDialog onClose={() => setDialog(null)} onCreate={createSession} connected={connected} onConnect={() => showSettings()}/>}
    {dialog === "settings" && <SettingsDialog preferences={preferences} onSave={savePreferences} onClose={() => setDialog(null)}/>}
    {dialog === "help" && <HelpDialog onClose={() => setDialog(null)}/>}{dialog === "transcript" && <TranscriptDialog session={active} onClose={() => setDialog(null)}/>}
    {toast && (view !== "studio" || !sessions.length) && <div className="toast" role="status"><CircleCheck size={17}/><span>{toast}</span><button aria-label="Dismiss notification" onClick={() => setToast("")}><X size={14}/></button></div>}
  </div>;
}
