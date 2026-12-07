export const LANGUAGES = [
  "English", "Spanish", "German", "French",
  "Russian", "Swedish", "Dutch", "Hungarian", "Slovenian",
] as const;

export type Lang = (typeof LANGUAGES)[number];

export interface Preferences {
  ankiPort: string;
  elevenlabsApiKey: string;
  userLanguage: string;
  autoLoadText: boolean;
  geminiApiKey: string;
  geminiModel: string;
  geminiCustomPrompt: string;
  geminiAiLanguage: string;
  elevenlabsAiVoiceId: string;
  showFurigana: boolean;
  addAudioNote: boolean;
}

export interface TofuReading {
  kana: string;
  kanji?: string;
}

export interface TofuSense {
  language: string;
  pos?: string;
  glosses: string[];
}

export interface PitchItem {
  part: string;
  high: boolean;
}

export interface TofuWord {
  reading: TofuReading;
  common: boolean;
  pitch?: PitchItem[];
  senses: TofuSense[];
  url: string;
}

export interface TofuKanji {
  literal: string;
  meanings: string[];
  onyomi?: string[];
  kunyomi?: string[];
  jlpt: number;
  grade: number;
  stroke_count: number;
  frequency?: number;
  radical?: string;
}

export interface TofuSentence {
  content: string;
  translation: string;
  eng?: string;
}

export interface SearchResults {
  words: TofuWord[];
  kanji: TofuKanji[];
  translation: string | null;
  wordSentences?: TofuSentence[][];
}

export type Section = "word" | "kanji" | "translation";

export const SECTION_DECKS: Record<Section, string> = {
  word: "Tofu Words",
  kanji: "Tofu Kanji",
  translation: "Tofu Translation",
};

export const LANGUAGE_CODE_MAP: Record<string, string> = {
  English: "en",
  Spanish: "es",
  German: "de",
  French: "fr",
  Russian: "ru",
  Dutch: "nl",
  Swedish: "sv",
  Hungarian: "hu",
  Slovenian: "sl",
};

export interface FormatAnkiOptions {
  wordTitle: string;
  reading: string;
  definitions: string;
  pitch?: string;
  sentences: { content: string; translation: string }[];
  pos?: string;
  lang: Lang;
  kanjiMeanings?: string;
  kanjiOnyomi?: string;
  kanjiKunyomi?: string;
  kanjiMeta?: string;
  kanjiImage?: string;
}
