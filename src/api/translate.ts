import { fetch } from "../lib/api-shim";
import { LANGUAGE_CODE_MAP } from "../types";
import { TOFU_API_BASE } from "./tofu";

// All translation goes through the self-hosted Tofu API. The backend owns the
// provider (Google) and its API key, caches results by (text, source, target),
// and keeps the key out of the client.
//
// What still needs the client's help: the backend returns the user's language
// only when the dictionary data has it (JMdict/Tatoeba), otherwise it falls back
// to English without machine-translating. So the extension translates two things:
//   - the search query itself (for the "Translation" card), and
//   - English fallbacks for word glosses and example sentences (gap-fill).
// Kanji meanings are already localised by KANJIDIC on the backend, so they are
// never re-translated here.
async function translate(
  text: string,
  source: string,
  target: string,
): Promise<string | null> {
  try {
    const res = await fetch(`${TOFU_API_BASE}/translate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, source, target }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { translation?: string };
    return typeof data?.translation === "string" && data.translation.length > 0
      ? data.translation
      : null;
  } catch {
    return null;
  }
}

export async function translateViaGoogle(
  query: string,
  language: string,
): Promise<string | null> {
  const targetLang = LANGUAGE_CODE_MAP[language] || "en";
  return translate(query, "ja", targetLang);
}

/**
 * Translate an English fallback (a word gloss or example sentence the dictionary
 * only had in English) into the user's language. Returns null when the target is
 * English (nothing to do) or the request fails, so callers keep the original.
 */
export async function translateToUser(
  text: string,
  language: string,
): Promise<string | null> {
  const targetLang = LANGUAGE_CODE_MAP[language] || "en";
  if (targetLang === "en" || !text.trim()) return null;
  return translate(text, "en", targetLang);
}
