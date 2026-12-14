import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Gemini TTS models, tried in order until one responds. Quotas are per-model,
// so a throttled (429) model falls through to the next one.
const TTS_MODELS = [
  "gemini-3.8-flash-tts",
  "gemini-3.8-flash-lite-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-2.5-pro-preview-tts",
  "gemini-2.5-flash-preview-tts",
];

const MAX_CHARS = 1200;

/** Wrap raw 24 kHz mono 16-bit PCM in a WAV container. */
function pcmToWav(pcm: Buffer, sampleRate = 24000): Buffer {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Voice service not configured" }, { status: 503 });
  }

  let text: unknown;
  try {
    ({ text } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (typeof text !== "string" || !text.trim()) {
    return NextResponse.json({ error: "Text is required" }, { status: 400 });
  }

  const transcript = text.trim().slice(0, MAX_CHARS);
  const voice = process.env.GEMINI_VOICE || "Kore";
  const models = process.env.GEMINI_TTS_MODEL
    ? [process.env.GEMINI_TTS_MODEL, ...TTS_MODELS]
    : TTS_MODELS;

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
                    text: transcript,
                    speech_metadata: { style: "warm, friendly and clear" },
                  },
                ],
              },
            ],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { voice } },
            },
          }),
          signal: AbortSignal.timeout(12000),
        }
      );
      if (!res.ok) continue;

      const data = await res.json();
      const part = data.candidates?.[0]?.content?.parts?.[0];
      const inline = part?.inlineData ?? part?.inline_data;
      if (!inline?.data) continue;

      const mime: string = inline.mimeType ?? inline.mime_type ?? "audio/wav";
      const mimeLower = mime.toLowerCase();
      const audio: Buffer = Buffer.from(inline.data, "base64");
      const isWav = mimeLower.includes("wav");
      // Older models return headerless PCM ("audio/l16; rate=24000; ...").
      const isPcm =
        mimeLower.includes("l16") || mimeLower.includes("pcm") || mimeLower.includes("basic");
      const rate = Number(mime.match(/rate=(\d+)/i)?.[1] ?? 24000) || 24000;
      const body = isWav ? audio : isPcm ? pcmToWav(audio, rate) : audio;

      return new NextResponse(new Uint8Array(body), {
        headers: {
          "Content-Type": isWav || isPcm ? "audio/wav" : mime.split(";")[0],
          "Cache-Control": "no-store",
          "X-Voice-Model": model,
        },
      });
    } catch {
      // try the next TTS model
    }
  }

  return NextResponse.json({ error: "Text-to-speech unavailable" }, { status: 502 });
}
