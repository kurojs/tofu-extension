import { fetch } from "../lib/api-shim";
import { TofuWord, TofuKanji, TofuSentence } from "../types";

/**
 * Base URL of the Tofu API. The extension talks to Tofu — this is the single
 * place the endpoint is defined. Word/kanji/sentence search, translation,
 * furigana and stroke-order images all read from here.
 */
export const TOFU_API_BASE = "https://api-tofu.kuuro.me/api/v1";

async function postJson(path: string, body: unknown): Promise<any> {
  const res = await fetch(`${TOFU_API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) return null;
  return res.json();
}

export async function searchWords(
  query: string,
  language: string,
): Promise<TofuWord[]> {
  const data = await postJson("/search/words", {
    query,
    language,
    no_english: false,
  });
  return (data?.words || []) as TofuWord[];
}

export async function searchKanji(
  query: string,
  language: string,
): Promise<TofuKanji[]> {
  const data = await postJson("/search/kanji", { query, language });
  return (data?.kanji || []) as TofuKanji[];
}

export async function fetchSentences(
  query: string,
  language: string,
): Promise<TofuSentence[]> {
  const data = await postJson("/search/sentences", {
    query,
    language,
    no_english: false,
  });
  return (data?.sentences || []) as TofuSentence[];
}
