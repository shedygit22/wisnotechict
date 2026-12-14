import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB (~several minutes of speech)

// Multimodal models that accept inline audio; tried in order.
const MODELS = ["gemini-transcribe-1", "gemini-3.5-flash-lite", "gemini-3.8-flash"];

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Transcription not configured" }, { status: 503 });
  }

  const rawMime = req.headers.get("content-type") || "audio/webm";
  const mimeType = rawMime.split(";")[0].trim();
  if (!mimeType.startsWith("audio/")) {
    return NextResponse.json({ error: "Audio content required" }, { status: 400 });
  }

  let buffer: Buffer;
  try {
    buffer = Buffer.from(await req.arrayBuffer());
  } catch {
    return NextResponse.json({ error: "Invalid audio" }, { status: 400 });
  }
  if (buffer.length === 0) {
    return NextResponse.json({ error: "No audio received" }, { status: 400 });
  }
  if (buffer.length > MAX_BYTES) {
    return NextResponse.json({ error: "Recording too long" }, { status: 413 });
  }

  const models = process.env.GEMINI_TRANSCRIBE_MODEL
    ? [process.env.GEMINI_TRANSCRIBE_MODEL, ...MODELS]
    : MODELS;

  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: "Transcribe the speech in this audio exactly as spoken, in the language spoken. Return ONLY the transcription text — no timestamps, no labels, no commentary. If there is no speech, return nothing.",
                  },
                  { inlineData: { mimeType, data: buffer.toString("base64") } },
                ],
              },
            ],
            generationConfig: { temperature: 0 },
          }),
          signal: AbortSignal.timeout(45000),
        }
      );
      if (!res.ok) continue;

      const data = await res.json();
      const parts = data.candidates?.[0]?.content?.parts ?? [];
      const text = parts.map((p: { text?: string }) => p.text ?? "").join("").trim();
      if (!text) {
        return NextResponse.json({ error: "no-speech" }, { status: 422 });
      }
      return NextResponse.json({ text });
    } catch {
      // try next model
    }
  }

  return NextResponse.json({ error: "Transcription unavailable" }, { status: 502 });
}
