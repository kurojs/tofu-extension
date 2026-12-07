import { Lang, TofuSentence, TofuWord } from "../types";
import { translateToUser } from "./translate";

/**
 * Fill language gaps left by the backend. The Tofu API returns the user's
 * language only when its dictionary data has it; otherwise it falls back to
 * English without machine-translating. These helpers translate just those
 * English fallbacks (through the cached backend `/translate`), so the extension
 * never re-translates text that is already localised.
 */

/**
 * If a word has no sense in the user's language, translate its best English
 * sense and prepend it as a `userLang` sense. `getBestSense` then naturally
 * prefers it. Returns the word unchanged when a native sense already exists.
 */
export async function localizeWord(
  word: TofuWord,
  userLang: Lang,
): Promise<TofuWord> {
  if (userLang === "English") return word;

  const native = word.senses.find((s) => s.language === userLang);
  if (native && native.glosses.length > 0) return word;

  const english = word.senses.find((s) => s.language === "English");
  if (!english || english.glosses.length === 0) return word;

  const translated = await translateToUser(english.glosses.join("; "), userLang);
  if (!translated) return word;

  const glosses = translated
    .split(/;\s*/)
    .map((g) => g.trim())
    .filter(Boolean);
  if (glosses.length === 0) return word;

  return {
    ...word,
    senses: [
      { language: userLang, pos: english.pos, glosses },
      ...word.senses,
    ],
  };
}

/**
 * Translate example sentences the backend fell back to English. The reliable
 * signal is `translation === eng` (the backend uses the target language when a
 * Tatoeba translation exists, otherwise English). We intentionally avoid the old
 * ASCII heuristic: "Dame agua." is ASCII yet already Spanish.
 */
export async function localizeSentences(
  sentences: TofuSentence[],
  userLang: Lang,
): Promise<TofuSentence[]> {
  if (userLang === "English" || sentences.length === 0) return sentences;

  return Promise.all(
    sentences.map(async (sentence) => {
      const fellBackToEnglish =
        !sentence.translation ||
        (sentence.eng != null && sentence.translation === sentence.eng);
      if (!fellBackToEnglish) return sentence;

      const english = sentence.translation || sentence.eng || sentence.content;
      const translated = await translateToUser(english, userLang);
      return translated ? { ...sentence, translation: translated } : sentence;
    }),
  );
}
