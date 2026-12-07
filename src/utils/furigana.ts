import { fetch } from "../lib/api-shim";
import { TOFU_API_BASE } from "../api/tofu";

/**
 * Furigana is produced server-side by the Tofu API (`POST /furigana`, kuromoji on
 * the backend) — the extension no longer ships a kuromoji dictionary or spawns a
 * worker process. Returns text annotated like `私(わたし)は学生(がくせい)です`, or
 * `null` when the input has no kanji / cannot be annotated.
 */
export async function convertFurigana(text: string): Promise<string | null> {
  const trimmed = text.trim();
  if (!trimmed) return null;

  try {
    const res = await fetch(`${TOFU_API_BASE}/furigana`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: trimmed }),
    });
    if (!res.ok) return null;

    const data = (await res.json()) as { furigana?: string | null };
    return data?.furigana || null;
  } catch {
    return null;
  }
}
