"use client";

import * as React from "react";

/**
 * AI Assistant live-voice demonstration panel for the Projects page.
 * Visual design modeled on ChatGPT Advanced Voice (dark-adapted to the
 * Wisnotech theme); the microphone button launches the real live voice
 * session handled by the site Chatbot.
 */
export function AiAssistantDemo() {
  const [captionsOn, setCaptionsOn] = React.useState(true);
  const [showHelp, setShowHelp] = React.useState(false);

  const startVoice = () => {
    window.dispatchEvent(new Event("open-live-voice"));
  };

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_40px_90px_-50px_rgba(0,0,0,0.9)]"
      style={{
        background:
          "radial-gradient(90% 130% at 50% 0%, #16213A 0%, #070B14 55%, #050505 100%)",
      }}
      data-reveal
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur">
          <svg className="h-4 w-4 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5L6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
          </svg>
          Wisnotech Voice · AI Assistant
          <svg className="h-3.5 w-3.5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setCaptionsOn((v) => !v)}
            aria-pressed={captionsOn}
            className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
              captionsOn ? "text-white" : "text-white/45 hover:text-white/80"
            }`}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 8H6a2 2 0 00-2 2v4a2 2 0 002 2h4m8-8h-4a2 2 0 00-2 2v4a2 2 0 002 2h4m-6-4h.01M9 12h6" />
            </svg>
            <span className="hidden sm:inline">Captions</span>
          </button>
          <button
            type="button"
            onClick={() => setShowHelp((v) => !v)}
            aria-expanded={showHelp}
            className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
              showHelp ? "text-white" : "text-white/45 hover:text-white/80"
            }`}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.5 9a4.5 4.5 0 107.3 3.3c-.6.5-1.3 1-1.3 2.2M12 18h.01" />
            </svg>
            <span className="hidden sm:inline">Help</span>
          </button>
        </div>
      </div>

      {showHelp && (
        <p className="voice-fade-up mx-auto mt-3 max-w-md px-6 text-center text-xs leading-relaxed text-white/55">
          Tap the microphone, allow access, then speak. The assistant
          transcribes your voice, answers from the Wisnotech knowledge base,
          and replies out loud — hands-free until you end the session.
        </p>
      )}

      {/* Orb */}
      <div className="flex flex-col items-center px-6 pb-4 pt-10">
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute h-52 w-52 rounded-full bg-indigo-500/30 blur-3xl"
          />
          <div className="relative h-40 w-40 sm:h-48 sm:w-48">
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
          </div>
        </div>

        <p className="mt-8 text-lg font-semibold text-white">Listening…</p>

        <div className="mt-3 flex h-6 items-center gap-1" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="voice-bar h-6 w-1 rounded-full bg-sky-200/90"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>

        {captionsOn && (
          <p className="voice-fade-up mt-5 max-w-md text-center text-sm leading-relaxed text-white/55">
            “What courses do you offer?” — hands-on training in web
            development, design, video editing, AI and more.
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 pb-3 pt-2">
        <button
          type="button"
          onClick={startVoice}
          aria-label="Start live voice conversation"
          title="Start live voice"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#BFFF3C]"
        >
          <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => setCaptionsOn((v) => !v)}
          aria-label="Toggle captions"
          aria-pressed={captionsOn}
          title="Captions"
          className={`flex h-12 w-12 items-center justify-center rounded-full backdrop-blur transition-colors ${
            captionsOn ? "bg-[#BFFF3C] text-black" : "bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 8H6a2 2 0 00-2 2v4a2 2 0 002 2h4m8-8h-4a2 2 0 00-2 2v4a2 2 0 002 2h4m-6-4h.01M9 12h6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={startVoice}
          aria-label="End live voice (opens the live session)"
          title="End"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white shadow-lg shadow-red-500/30 transition-colors hover:bg-red-600"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <p className="pb-6 text-center text-xs text-white/40">
        Wisnotech Voice · Secure connection — tap the microphone to start talking
      </p>
    </div>
  );
}

export default AiAssistantDemo;
