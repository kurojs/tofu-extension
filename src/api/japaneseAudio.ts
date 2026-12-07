import { fetch } from "../lib/api-shim";
import { TOFU_API_BASE } from "./tofu";
import { playAudioBuffer } from "../utils/play-audio";

const MIN_AUDIO_BYTES = 64;

// Real dictionary word clips are ~1-3 KB. The backend already filters generic
// "not found" clips, so this is only a light sanity guard.
const MAX_AUDIO_BYTES = 16 * 1024;

export interface JapaneseAudioLookup {
  kanji?: string;
  kana: string;
}

export async function fetchJapanesePodAudio({
  kanji,
  kana,
}: JapaneseAudioLookup): Promise<Buffer | null> {
  if (!kana && !kanji) return null;

  const params = new URLSearchParams();
  params.set("kanji", kanji ?? "");
  params.set("kana", kana ?? "");

  const res = await fetch(`${TOFU_API_BASE}/audio/word?${params.toString()}`);
  if (!res.ok) return null;

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("audio")) return null;

  const audio = Buffer.from(await res.arrayBuffer());
  if (audio.length < MIN_AUDIO_BYTES || audio.length > MAX_AUDIO_BYTES) {
    return null;
  }

  return audio;
}

export async function playJapanesePodAudio(
  lookup: JapaneseAudioLookup,
): Promise<void> {
  const audio = await fetchJapanesePodAudio(lookup);
  if (!audio) {
    throw new Error("No dictionary audio found for this word");
  }
  await playAudioBuffer(audio);
}
