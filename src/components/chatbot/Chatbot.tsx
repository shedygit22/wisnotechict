"use client";

import * as React from "react";
import { searchKnowledgeBase } from "@/lib/knowledge-base";

type Msg = { role: "user" | "bot"; text: string };
type LivePhase =
  | "starting"
  | "permission"
  | "listening"
  | "thinking"
  | "speaking"
  | "muted";

function cleanForSpeech(text: string): string {
  return text
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[*_`#>|]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 600);
}

function nowMs(): number {
  return performance.now();
}

function pickMime(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
  return candidates.find((m) => MediaRecorder.isTypeSupported(m));
}

function micErrorMessage(e: unknown): string {
  const name = e instanceof DOMException ? e.name : "";
  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    return "Microphone access was denied. Click the microphone / lock icon in your browser address bar, allow the microphone for this site, then tap Allow microphone to try again.";
  }
  if (name === "NotFoundError" || name === "OverconstrainedError") {
    return "No microphone was found on this device. Connect a microphone (or check your system sound settings), then try again.";
  }
  if (name === "NotReadableError") {
    return "Your microphone seems to be in use by another app right now. Close other apps using the mic, then try again.";
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    return "This browser doesn't support microphone access here. Please open the site in Chrome or Edge (microphone voice works on secure https pages and on localhost).";
  }
  return "The microphone couldn't be started. Please allow microphone access when your browser asks, then try again.";
}

export const Chatbot = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Msg[]>([]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [aiAvailable, setAiAvailable] = React.useState(true);
  const [speakReplies, setSpeakReplies] = React.useState(false);
  const [voiceError, setVoiceError] = React.useState<string | null>(null);
  const [panelListening, setPanelListening] = React.useState(false);

  // Live voice (full-screen) state
  const [liveOpen, setLiveOpen] = React.useState(false);
  const [livePhase, setLivePhase] = React.useState<LivePhase>("starting");
  const [muted, setMuted] = React.useState(false);
  const [captionsOn, setCaptionsOn] = React.useState(true);
  const [showHelp, setShowHelp] = React.useState(false);
  const [capUser, setCapUser] = React.useState("");
  const [capBot, setCapBot] = React.useState("");
  const [liveError, setLiveError] = React.useState<string | null>(null);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = React.useRef<string | null>(null);
  const speakTokenRef = React.useRef(0);
  const sessionTokenRef = React.useRef(0);
  const speakRef = React.useRef(false);
  const loadingRef = React.useRef(false);

  // Microphone / recording refs
  const streamRef = React.useRef<MediaStream | null>(null);
  const recorderRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<Blob[]>([]);
  const discardRef = React.useRef(false);
  const contextRef = React.useRef<"live" | "panel">("live");
  const liveRef = React.useRef(false);
  const mutedRef = React.useRef(false);
  const phaseRef = React.useRef<LivePhase>("starting");
  const audioCtxRef = React.useRef<AudioContext | null>(null);
  const micAnalyserRef = React.useRef<AnalyserNode | null>(null);
  const playAnalyserRef = React.useRef<AnalyserNode | null>(null);
  const levelSourceRef = React.useRef<"mic" | "play" | null>(null);
  const rafRef = React.useRef<number | null>(null);
  const recStartedAtRef = React.useRef(0);
  const speechSeenRef = React.useRef(false);
  const silentMsRef = React.useRef(0);
  const lastLevelTickRef = React.useRef(0);
  const orbRef = React.useRef<HTMLDivElement>(null);
  const barRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const stopAndProcessRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    setMessages([
      {
        role: "bot",
        text: "Hello! I'm the Wisnotech assistant. I can help you find information about our courses, services, pricing, and enrollment. Tap Talk or Live voice to speak to me.",
      },
    ]);
  }, []);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, isOpen]);

  const setPhase = (p: LivePhase) => {
    phaseRef.current = p;
    setLivePhase(p);
  };

  /* ---------------- level meter / silence detection ---------------- */
  const levelLoop = React.useCallback(() => {
    const tick = (now: number) => {
      const analyser =
        levelSourceRef.current === "play" ? playAnalyserRef.current : micAnalyserRef.current;
      let level = 0;
      if (analyser) {
        const data = new Uint8Array(analyser.fftSize);
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sum += v * v;
        }
        level = Math.min(1, Math.sqrt(sum / data.length) * 4);
      }
      const orb = orbRef.current;
      if (orb) orb.style.transform = `scale(${1 + level * 0.28})`;
      barRefs.current.forEach((bar, i) => {
        if (bar) bar.style.transform = `scaleY(${0.25 + level * (1.6 - i * 0.18)})`;
      });

      // Silence auto-stop while recording in live mode
      if (phaseRef.current === "listening" && contextRef.current === "live") {
        const dt = now - lastLevelTickRef.current;
        lastLevelTickRef.current = now;
        if (level > 0.06) {
          speechSeenRef.current = true;
          silentMsRef.current = 0;
        } else if (speechSeenRef.current) {
          silentMsRef.current += dt;
          if (silentMsRef.current > 750) stopAndProcessRef.current?.();
        }
        if (now - recStartedAtRef.current > 60000) stopAndProcessRef.current?.();
      } else {
        lastLevelTickRef.current = now;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  /* ---------------- microphone ---------------- */
  const ensureMic = async (): Promise<MediaStream> => {
    if (streamRef.current && streamRef.current.getAudioTracks().some((t) => t.readyState === "live")) {
      return streamRef.current;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new DOMException("getUserMedia unsupported", "NotSupportedError");
    }
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    streamRef.current = stream;
    // Analyser for the orb + silence detection
    try {
      if (!audioCtxRef.current) audioCtxRef.current = new AudioContext();
      const ctx = audioCtxRef.current;
      await ctx.resume();
      const src = ctx.createMediaStreamSource(stream);
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      src.connect(an);
      micAnalyserRef.current = an;
    } catch {
      micAnalyserRef.current = null;
    }
    if (rafRef.current == null) levelLoop();
    return stream;
  };

  const stopMicStream = () => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    micAnalyserRef.current = null;
    playAnalyserRef.current = null;
    levelSourceRef.current = null;
  };

  /* ---------------- speaking (Gemini TTS, browser fallback) ---------------- */
  const stopSpeaking = React.useCallback(() => {
    speakTokenRef.current++;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    levelSourceRef.current = null;
  }, []);

  const speak = async (rawText: string, onDone?: () => void) => {
    const text = cleanForSpeech(rawText);
    if (!text) {
      onDone?.();
      return;
    }
    stopSpeaking();
    const token = ++speakTokenRef.current;
    const finish = () => {
      if (speakTokenRef.current !== token) return;
      levelSourceRef.current = null;
      onDone?.();
    };

    try {
      const res = await fetch("/api/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (speakTokenRef.current !== token) return;
      if (!res.ok) throw new Error("TTS unavailable");
      const blob = await res.blob();
      if (!blob.size) throw new Error("Empty audio");
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;
      const audio = new Audio(url);
      audioRef.current = audio;
      // Route playback through an analyser so the orb reacts to the voice
      try {
        if (audioCtxRef.current) {
          const ctx = audioCtxRef.current;
          const src = ctx.createMediaElementSource(audio);
          const an = ctx.createAnalyser();
          an.fftSize = 512;
          src.connect(an);
          an.connect(ctx.destination);
          playAnalyserRef.current = an;
        }
      } catch {
        playAnalyserRef.current = null;
      }
      audio.onended = finish;
      audio.onerror = finish;
      levelSourceRef.current = "play";
      await audio.play();
      return;
    } catch {
      if (speakTokenRef.current !== token) return;
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-NG";
        u.onend = finish;
        u.onerror = finish;
        window.speechSynthesis.speak(u);
        return;
      }
      finish();
    }
  };

  /* ---------------- chat ---------------- */
  const sendMessage = async (userText: string, voice = false): Promise<string | null> => {
    const text = userText.trim();
    if (!text || loadingRef.current) return null;
    loadingRef.current = true;
    setLoading(true);
    setMessages((prev) => [...prev, { role: "user", text }]);

    let reply: string;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, voice }),
      });
      if (!response.ok) throw new Error("AI unavailable");
      const data = await response.json();
      reply = data.reply as string;
    } catch {
      setAiAvailable(false);
      const fallback = searchKnowledgeBase(text);
      reply =
        fallback.length > 0
          ? `Here's what I found: ${fallback[0].content.substring(0, 300)}...`
          : "I'm sorry, I'm having trouble connecting right now. Please contact us on WhatsApp for assistance.";
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
    setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    return reply;
  };

  /* ---------------- streamed voice replies ----------------
     Streams the Gemini reply and starts speaking each sentence as soon as it
     arrives, prefetching its audio while the previous sentence plays. This
     cuts the perceived delay from ~10s to ~2-3s after transcription. */
  const fetchAudioBlob = async (text: string): Promise<Blob | null> => {
    // One retry: the TTS quota occasionally rejects a burst request (429 -> 502).
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch("/api/voice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        if (res.ok) {
          const blob = await res.blob();
          if (blob.size) return blob;
        }
      } catch {
        /* retry below */
      }
      if (attempt === 0) await new Promise((r) => setTimeout(r, 700));
    }
    return null; // caller falls back to browser speech synthesis
  };

  const playItem = (blob: Blob | null, text: string, session: number): Promise<void> =>
    new Promise((resolve) => {
      if (sessionTokenRef.current !== session) {
        resolve();
        return;
      }
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        levelSourceRef.current = null;
        resolve();
      };
      const synthFallback = () => {
        if (settled) return;
        if ("speechSynthesis" in window) {
          const u = new SpeechSynthesisUtterance(text);
          u.lang = "en-NG";
          u.onend = done;
          u.onerror = done;
          window.speechSynthesis.speak(u);
        } else {
          done();
        }
      };
      if (blob) {
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audioRef.current = audio;
        try {
          if (audioCtxRef.current) {
            const ctx = audioCtxRef.current;
            const src = ctx.createMediaElementSource(audio);
            const an = ctx.createAnalyser();
            an.fftSize = 512;
            src.connect(an);
            an.connect(ctx.destination);
            playAnalyserRef.current = an;
          }
        } catch {
          playAnalyserRef.current = null;
        }
        audio.onended = () => {
          URL.revokeObjectURL(url);
          done();
        };
        audio.onerror = () => {
          URL.revokeObjectURL(url);
          synthFallback();
        };
        audio.onpause = () => {
          URL.revokeObjectURL(url);
          done();
        };
        levelSourceRef.current = "play";
        audio.play().catch(() => {
          URL.revokeObjectURL(url);
          synthFallback();
        });
        return;
      }
      synthFallback();
    });

  const speakStreamed = async (heard: string, live: boolean): Promise<string> => {
    const session = sessionTokenRef.current;
    stopSpeaking();
    const token = ++speakTokenRef.current;
    const valid = () =>
      sessionTokenRef.current === session && speakTokenRef.current === token;
    if (live) setPhase("thinking");
    else setLoading(true);
    loadingRef.current = true;
    setMessages((prev) => [...prev, { role: "user", text: heard }]);

    type Item = { text: string; audio: Promise<Blob | null> };
    const queue: Item[] = [];
    let streamDone = false;
    let notify: (() => void) | null = null;
    const wake = () => {
      if (notify) {
        const n = notify;
        notify = null;
        n();
      }
    };
    // Group sentences into ~160-char chunks: one TTS call per chunk instead of
    // one per sentence (far fewer quota-consuming requests), still early enough
    // that speech starts almost immediately.
    let chunkText = "";
    const flushChunk = () => {
      const t = cleanForSpeech(chunkText);
      chunkText = "";
      if (t.length >= 2) queue.push({ text: t, audio: fetchAudioBlob(t) });
      wake();
    };
    const pushSentence = (raw: string) => {
      const t = cleanForSpeech(raw);
      if (t.length < 2) return;
      chunkText = chunkText ? `${chunkText} ${t}` : t;
      if (chunkText.length >= 160) flushChunk();
    };

    const consumer = (async () => {
      let i = 0;
      for (;;) {
        while (i >= queue.length && !streamDone) {
          await new Promise<void>((r) => {
            notify = r;
          });
          if (!valid()) return;
        }
        if (i >= queue.length && streamDone) break;
        if (!valid()) return;
        const item = queue[i++];
        const blob = await item.audio;
        if (!valid()) return;
        if (live) setPhase("speaking");
        await playItem(blob, item.text, session);
        if (!valid()) return;
      }
    })();

    let full = "";
    let buffer = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: heard, voice: true, stream: true }),
      });
      if (!res.ok || !res.body) throw new Error("Chat unavailable");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          try {
            const j = JSON.parse(line.slice(5).trim());
            if (j.t) {
              full += j.t;
              buffer += j.t;
              if (live) setCapBot(full.trim());
              const re = /[^.!?\n]+[.!?]+["')\]]*\s*/g;
              let m: RegExpExecArray | null;
              let last = 0;
              while ((m = re.exec(buffer)) !== null) {
                pushSentence(m[0]);
                last = m.index + m[0].length;
              }
              buffer = buffer.slice(last);
            }
          } catch {
            /* partial keep-alive lines */
          }
        }
        if (!valid()) {
          try {
            await reader.cancel();
          } catch {
            /* noop */
          }
          break;
        }
      }
    } catch {
      if (!full) {
        full = "I'm having trouble connecting right now. Please try again, or contact us on WhatsApp.";
        pushSentence(full);
      }
    } finally {
      if (buffer.trim()) pushSentence(buffer);
      flushChunk();
      streamDone = true;
      wake();
    }

    if (full.trim()) {
      setMessages((prev) => [...prev, { role: "bot", text: full.trim() }]);
    }
    loadingRef.current = false;
    if (!live) setLoading(false);
    await consumer;
    return full.trim();
  };

  /* ---------------- recording turns ---------------- */
  const processAudio = async (blob: Blob) => {
    const session = sessionTokenRef.current;
    const isLive = contextRef.current === "live" && liveRef.current;
    if (isLive) setPhase("thinking");
    try {
      const res = await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": blob.type || "audio/webm" },
        body: blob,
      });
      if (sessionTokenRef.current !== session) return;
      if (res.status === 422) {
        if (isLive) {
          setCapBot("I didn't catch that — please try speaking again.");
          setTimeout(() => {
            if (liveRef.current && !mutedRef.current && sessionTokenRef.current === session) {
              startRecordingTurn();
            }
          }, 1200);
          setPhase("speaking");
        } else {
          setVoiceError("I didn't hear anything. Tap Talk and try again.");
          stopMicStream();
        }
        return;
      }
      if (!res.ok) throw new Error("Transcription failed");
      const data = await res.json();
      const heard = (data.text as string).trim();
      if (!heard) throw new Error("Empty transcription");

      if (isLive) setCapUser(heard);
      setVoiceError(null);

      if (isLive || speakRef.current) {
        // Streamed reply: speaking starts with the first sentence (~2-3s),
        // instead of waiting for the full answer + full TTS.
        await speakStreamed(heard, isLive);
        if (sessionTokenRef.current !== session) return;
        if (isLive) {
          if (liveRef.current && !mutedRef.current) startRecordingTurn();
        } else {
          stopMicStream();
        }
        return;
      }

      const reply = await sendMessage(heard, true);
      if (sessionTokenRef.current !== session) return;
      if (!reply) return;
      stopMicStream();
    } catch {
      if (sessionTokenRef.current !== session) return;
      if (isLive) {
        setCapBot("Sorry, I had trouble hearing that. Please try again.");
        setPhase("speaking");
        setTimeout(() => {
          if (liveRef.current && !mutedRef.current && sessionTokenRef.current === session) {
            startRecordingTurn();
          }
        }, 1500);
      } else {
        setVoiceError("Voice input had a problem. Please try again or type your question.");
        stopMicStream();
      }
    }
  };

  const startRecordingTurn = () => {
    const stream = streamRef.current;
    if (!stream || typeof MediaRecorder === "undefined") {
      setLiveError("Recording isn't supported in this browser. Please open the site in Chrome or Edge.");
      setPhase("permission");
      return;
    }
    stopSpeaking();
    discardRef.current = false;
    chunksRef.current = [];
    const mime = pickMime();
    let rec: MediaRecorder;
    try {
      rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    } catch {
      setLiveError("The microphone couldn't be started. Please try again.");
      setPhase("permission");
      return;
    }
    recorderRef.current = rec;
    rec.ondataavailable = (e) => {
      if (e.data.size) chunksRef.current.push(e.data);
    };
    rec.onstop = () => {
      recorderRef.current = null;
      if (discardRef.current) return;
      const blob = new Blob(chunksRef.current, { type: rec.mimeType || mime || "audio/webm" });
      chunksRef.current = [];
      if (blob.size) void processAudio(blob);
    };
    try {
      rec.start(250);
    } catch {
      setLiveError("The microphone couldn't be started. Please try again.");
      setPhase("permission");
      return;
    }
    recStartedAtRef.current = nowMs();
    speechSeenRef.current = false;
    silentMsRef.current = 0;
    lastLevelTickRef.current = nowMs();
    levelSourceRef.current = "mic";
    if (contextRef.current === "live") setPhase("listening");
    else setPanelListening(true);
  };

  const stopAndProcess = () => {
    const rec = recorderRef.current;
    if (rec && rec.state === "recording") {
      try {
        rec.stop();
      } catch {
        /* already stopped */
      }
    }
    setPanelListening(false);
  };

  React.useEffect(() => {
    stopAndProcessRef.current = stopAndProcess;
  });

  /* ---------------- live voice session ---------------- */
  const beginLive = async () => {
    const session = ++sessionTokenRef.current;
    liveRef.current = true;
    contextRef.current = "live";
    setLiveError(null);
    setPhase("starting");
    try {
      await ensureMic();
    } catch (e) {
      if (sessionTokenRef.current !== session) return;
      setLiveError(micErrorMessage(e));
      setPhase("permission");
      return;
    }
    if (sessionTokenRef.current !== session || !liveRef.current) return;
    startRecordingTurn();
  };

  const openLive = () => {
    setLiveOpen(true);
    setCapUser("");
    setCapBot("");
    mutedRef.current = false;
    setMuted(false);
    setIsOpen(false);
    void beginLive();
  };

  const endLive = React.useCallback(() => {
    sessionTokenRef.current++;
    liveRef.current = false;
    discardRef.current = true;
    try {
      recorderRef.current?.stop();
    } catch {
      /* noop */
    }
    recorderRef.current = null;
    stopSpeaking();
    stopMicStream();
    setLiveOpen(false);
    setMuted(false);
    mutedRef.current = false;
    setPhase("starting");
  }, [stopSpeaking]);

  const toggleMute = () => {
    const next = !muted;
    mutedRef.current = next;
    setMuted(next);
    if (next) {
      discardRef.current = true;
      try {
        recorderRef.current?.stop();
      } catch {
        /* noop */
      }
      recorderRef.current = null;
      stopSpeaking();
      levelSourceRef.current = null;
      setPhase("muted");
    } else {
      setCapBot("");
      startRecordingTurn();
    }
  };

  /* ---------------- panel Talk button ---------------- */
  const togglePanelTalk = async () => {
    if (panelListening) {
      stopAndProcess();
      return;
    }
    contextRef.current = "panel";
    stopSpeaking();
    try {
      await ensureMic();
    } catch (e) {
      setVoiceError(micErrorMessage(e));
      return;
    }
    setVoiceError(null);
    startRecordingTurn();
  };

  const toggleSpeak = () => {
    const next = !speakReplies;
    speakRef.current = next;
    setSpeakReplies(next);
    if (!next) stopSpeaking();
  };

  // External triggers (e.g. the AI Assistant demo on /projects) can open live voice.
  React.useEffect(() => {
    const handler = () => openLive();
    window.addEventListener("open-live-voice", handler);
    return () => window.removeEventListener("open-live-voice", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Stop voice when panel closes / on unmount
  React.useEffect(() => {
    if (!isOpen && !liveOpen) {
      if (panelListening) stopAndProcess();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, liveOpen]);

  React.useEffect(() => {
    return () => {
      sessionTokenRef.current++;
      try {
        recorderRef.current?.stop();
      } catch {
        /* noop */
      }
      stopSpeaking();
      stopMicStream();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    if (panelListening) stopAndProcess();
    const text = input;
    setInput("");
    void sendMessage(text).then((reply) => {
      if (reply && speakRef.current) void speak(reply);
    });
  };

  const phaseLabel =
    livePhase === "starting"
      ? "Connecting…"
      : livePhase === "listening"
        ? "Listening…"
        : livePhase === "thinking"
          ? "Thinking…"
          : livePhase === "speaking"
            ? "Speaking…"
            : livePhase === "muted"
              ? "You're muted"
              : "Microphone needed";

  return (
    <div className="fixed bottom-6 right-6 z-[60] font-sw">
      <button
        onClick={() => setIsOpen(true)}
        className="w-14 h-14 rounded-full bg-[#BFFF3C] text-black flex items-center justify-center shadow-lg hover:bg-[#D4FF4D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#BFFF3C]/40"
        aria-label="Open chatbot"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M12 12a5.855 5.855 0 01-5.855-5.855H14m0 0v1.5m0 0a5.855 5.855 0 011.5 1.5M12 12a5.855 5.855 0 01-5.855-5.855V8m0 0a5.855 5.855 0 015.855-5.855V8z"></path>
        </svg>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[61] flex items-end justify-end pr-4 pb-4">
          <div className="w-full md:w-96 h-[85vh] bg-[#111111] border border-[#2A2A2A] rounded-2xl shadow-2xl flex flex-col">
            <div className="bg-[#0A1930] text-white p-4 rounded-t-2xl flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[#BFFF3C] text-black flex items-center justify-center text-xs font-bold">
                  W
                </div>
                <span className="font-semibold">Wisnotech Assistant</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#94A3B8] hover:text-white"
                aria-label="Close chatbot"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] ${
                    m.role === "user" ? "ml-auto text-right" : "mr-auto"
                  }`}
                >
                  <div
                    className={`inline-block p-3 rounded-lg ${
                      m.role === "user"
                        ? "bg-[#BFFF3C] text-black font-medium"
                        : "bg-[#1C1C1C] text-[#D4D4D4] border border-[#2A2A2A]"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.role === "bot" && i > 0 && speakReplies && (
                    <button
                      onClick={() => void speak(m.text)}
                      className="mt-1 text-xs text-[#BFFF3C] hover:underline"
                    >
                      Listen
                    </button>
                  )}
                </div>
              ))}
              {panelListening && (
                <div className="mr-auto max-w-[85%]">
                  <div className="inline-block p-3 rounded-lg bg-[#1C1C1C] text-[#D4D4D4] border border-[#2A2A2A] italic animate-pulse">
                    Listening… speak now, then tap Talk again to send.
                  </div>
                </div>
              )}
              {loading && (
                <div className="mr-auto">
                  <div className="inline-block p-3 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#D4D4D4] animate-pulse">
                    Typing…
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-[#E3E8EF]">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => void togglePanelTalk()}
                  disabled={loading}
                  aria-pressed={panelListening}
                  title="Talk — ask by voice"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors disabled:opacity-50 ${
                    panelListening
                      ? "bg-red-600 text-white border-red-600 animate-pulse"
                      : "bg-[#1C1C1C] text-[#BFFF3C] border-[#BFFF3C]/30 hover:bg-[#222222]"
                  }`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                  {panelListening ? "Listening… tap to send" : "Talk"}
                </button>

                <button
                  type="button"
                  onClick={toggleSpeak}
                  aria-pressed={speakReplies}
                  title="Read assistant replies aloud"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    speakReplies
                      ? "bg-[#BFFF3C] text-black border-[#BFFF3C]"
                      : "bg-[#1C1C1C] text-[#BFFF3C] border-[#BFFF3C]/30 hover:bg-[#222222]"
                  }`}
                >
                  {speakReplies ? "Voice replies on" : "Voice replies"}
                </button>

                <button
                  type="button"
                  onClick={openLive}
                  title="Open full-screen live voice conversation"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-black bg-[#BFFF3C] hover:bg-[#D4FF4D] transition-colors shadow-sm"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                  Live voice
                </button>
              </div>

              {voiceError && (
                <div className="mb-3 p-3 rounded bg-[#2A2103] border border-[#665200] text-[#FACC15] text-xs">
                  {voiceError}
                </div>
              )}

              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  className="flex-1 px-4 py-3 border border-[#2A2A2A] bg-[#1C1C1C] rounded-md text-[#EDEDED] placeholder:text-[#737373] focus:outline-none focus:border-[#BFFF3C]"
                  placeholder={panelListening ? "Listening… speak now" : "Type your question, or tap Talk…"}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-3 bg-[#BFFF3C] text-black rounded-md text-sm font-semibold hover:bg-[#0A1930] disabled:opacity-50"
                >
                  Send
                </button>
              </form>
              {!aiAvailable && (
                <div className="mt-3 p-3 rounded bg-[#2A2103] border border-[#665200] text-[#FACC15] text-xs">
                  AI assistant is currently unavailable. Please contact us on WhatsApp for direct assistance.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============ Full-screen live voice mode (ChatGPT / Gemini style) ============ */}
      {liveOpen && (
        <div
          className="fixed inset-0 z-[80] flex flex-col text-white overflow-hidden"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 0%, #1B2A4A 0%, #0B1220 45%, #05070D 100%)",
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Live voice conversation"
        >
          {/* Top bar — modeled on ChatGPT Advanced Voice */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 pt-4">
            <div className="flex items-center gap-3">
              <button
                onClick={endLive}
                aria-label="Exit live voice"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] backdrop-blur px-3.5 py-2 text-xs font-medium text-white/90">
                <svg className="w-4 h-4 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5L6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
                </svg>
                Wisnotech Voice · AI Assistant
                <svg className="w-3.5 h-3.5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setCaptionsOn((v) => !v)}
                aria-pressed={captionsOn}
                className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                  captionsOn ? "text-white" : "text-white/45 hover:text-white/80"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 8H6a2 2 0 00-2 2v4a2 2 0 002 2h4m8-8h-4a2 2 0 00-2 2v4a2 2 0 002 2h4m-6-4h.01M9 12h6" />
                </svg>
                <span className="hidden sm:inline">Captions</span>
              </button>
              <button
                onClick={() => setShowHelp((v) => !v)}
                aria-expanded={showHelp}
                className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                  showHelp ? "text-white" : "text-white/45 hover:text-white/80"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.5 9a4.5 4.5 0 107.3 3.3c-.6.5-1.3 1-1.3 2.2M12 18h.01" />
                </svg>
                <span className="hidden sm:inline">Help</span>
              </button>
            </div>
          </div>
          {showHelp && (
            <p className="voice-fade-up mx-auto mt-3 max-w-md px-6 text-center text-xs leading-relaxed text-white/55">
              Allow microphone access, then speak. Wisnotech transcribes your
              voice, answers from our knowledge base, and replies out loud —
              hands-free until you tap End.
            </p>
          )}

          {livePhase === "permission" ? (
            /* Permission / error screen */
            <div className="flex-1 flex items-center justify-center px-6">
              <div className="voice-fade-up max-w-sm text-center">
                <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-white/10 flex items-center justify-center">
                  <svg className="w-9 h-9 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3zm-9.5 8.5l16-16" />
                  </svg>
                </div>
                <h2 className="text-white text-xl font-semibold mb-3">Microphone access needed</h2>
                <p className="text-white/70 text-sm leading-relaxed mb-8">
                  {liveError || micErrorMessage(null)}
                </p>
                <button
                  onClick={() => void beginLive()}
                  className="w-full py-3.5 rounded-full bg-[#BFFF3C] text-black font-semibold text-sm hover:bg-[#D4FF4D] transition-colors mb-3"
                >
                  Allow microphone
                </button>
                <button
                  onClick={endLive}
                  className="w-full py-3.5 rounded-full bg-white/10 text-white font-semibold text-sm hover:bg-white/15 transition-colors"
                >
                  End
                </button>
                <p className="text-white/40 text-xs mt-6 leading-relaxed">
                  Tip: voice works best in Chrome or Edge. You can also type instead in the chat.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Orb — morphing layered blob modeled on ChatGPT Advanced Voice */}
              <div className="flex-1 flex flex-col items-center justify-center px-6 min-h-0">
                <div className="relative flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-indigo-500/30 blur-3xl"
                  />
                  {livePhase === "listening" && (
                    <>
                      <div className="voice-ring absolute w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-sky-300/40" />
                      <div className="voice-ring-delay absolute w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-violet-300/30" />
                    </>
                  )}
                  <div
                    ref={orbRef}
                    className="relative h-48 w-48 will-change-transform sm:h-64 sm:w-64"
                    style={{
                      filter: livePhase === "muted" ? "grayscale(1) brightness(0.55)" : undefined,
                      opacity: livePhase === "starting" ? 0.65 : 1,
                    }}
                  >
                    <div
                      className="voice-blob-a absolute inset-0 opacity-95"
                      style={{ background: "linear-gradient(135deg,#22d3ee 0%,#3b82f6 52%,#8b5cf6 100%)" }}
                    />
                    <div
                      className="voice-blob-b absolute inset-3 opacity-75"
                      style={{ background: "radial-gradient(circle at 35% 30%, #a5f3fc 0%, #60a5fa 46%, #a78bfa 100%)" }}
                    />
                    <div
                      className="voice-blob-c absolute inset-6 opacity-70"
                      style={{ background: "radial-gradient(circle at 62% 68%, #ddd6fe 0%, #818cf8 58%, rgba(129,140,248,0) 78%)" }}
                    />
                    {livePhase === "thinking" && (
                      <div
                        className="voice-thinking-ring absolute inset-0 rounded-full"
                        style={{
                          background:
                            "conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.55) 60deg, transparent 120deg)",
                          maskImage:
                            "radial-gradient(circle, transparent 62%, black 63%)",
                          WebkitMaskImage:
                            "radial-gradient(circle, transparent 62%, black 63%)",
                        }}
                      />
                    )}
                  </div>
                </div>

                <div className="mt-9 text-lg font-semibold text-white">{phaseLabel}</div>

                {/* Waveform bars */}
                <div className="mt-3 flex items-center gap-1 h-6" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      ref={(el) => {
                        barRefs.current[i] = el;
                      }}
                      className={`w-1 h-6 rounded-full ${
                        livePhase === "speaking" || livePhase === "listening"
                          ? "voice-bar bg-sky-200/90"
                          : "bg-white/25"
                      }`}
                      style={{ animationDelay: `${i * 0.12}s` }}
                    />
                  ))}
                </div>
              </div>

              {/* Captions */}
              {captionsOn && (capUser || capBot) && (
                <div className="px-6 pb-4 max-w-2xl w-full mx-auto space-y-1.5 min-h-[3.5rem]">
                  {capUser && (
                    <p key={capUser} className="voice-fade-up text-right text-white/55 text-sm leading-snug">
                      {capUser}
                    </p>
                  )}
                  {capBot && (
                    <p key={capBot} className="voice-fade-up text-white text-base leading-snug line-clamp-3">
                      {capBot}
                    </p>
                  )}
                </div>
              )}

              {/* Controls */}
              <div className="flex items-center justify-center gap-7 pb-10 pt-2">
                <button
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute microphone" : "Mute microphone"}
                  aria-pressed={muted}
                  className={`w-14 h-14 rounded-full flex items-center justify-center backdrop-blur transition-colors ${
                    muted ? "bg-red-500 text-white" : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  {muted ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3zm-9.5 8.5l16-16" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                  )}
                </button>

                <button
                  onClick={() => setCaptionsOn((v) => !v)}
                  aria-label="Toggle captions"
                  aria-pressed={captionsOn}
                  className={`h-11 px-4 rounded-full flex items-center gap-2 text-xs font-semibold backdrop-blur transition-colors ${
                    captionsOn ? "bg-[#BFFF3C] text-black" : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 8H6a2 2 0 00-2 2v4a2 2 0 002 2h4m8-8h-4a2 2 0 00-2 2v4a2 2 0 002 2h4m-6-4h.01M9 12h6" />
                  </svg>
                  CC
                </button>

                <button
                  onClick={endLive}
                  aria-label="End live voice"
                  className="w-14 h-14 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
