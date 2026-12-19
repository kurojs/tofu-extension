<div align="center">

<h1> Tofu Extension </h1>

<img src="assets/icon.png" alt="Tofu Extension icon" width="128" />
<p><b>A Vicinae &amp; Raycast extension for Tofu — Japanese dictionary, translation, TTS, and Anki</b></p>

  <p>
    <img src="https://img.shields.io/badge/license-MIT-c4b5fd.svg" alt="MIT License" />
    <img src="https://img.shields.io/badge/Vicinae-Linux%20%2F%20Windows-1b5e20.svg" alt="Vicinae" />
    <img src="https://img.shields.io/badge/Raycast-macOS%20%2F%20Windows-1b5e20.svg" alt="Raycast" />
  </p>
</div>

Search words, kanji, and sentences with **Tofu**. Translate on the fly. Add cards to Anki in one keystroke. Built for [Vicinae](https://github.com/vicinaehq/vicinae) (Linux / Windows) and [Raycast](https://raycast.com) (macOS / Windows).

## Features

- **Word & sentence search** — definitions, readings, pitch accent, part of speech, and example sentences
- **Kanji analysis** — stroke order, JLPT level, grade, frequency, and radical decomposition
- **Translation** — instant Japanese → your language
- **Furigana** — readings above translations
- **AI explanations** — Gemini-powered breakdowns of words, kanji, and phrases in your language
- **Anki export** — one click (`⌘⇧A`), with per-deck duplicate detection
- **Native word audio** — pronunciations for words (`⌘⇧P`); ElevenLabs reads AI explanations aloud
- **Clipboard-aware** — auto-loads selected text on launch

## Screenshots

| | |
| :---: | :---: |
| ![Words & Example Sentences](https://i.imgur.com/EvkInIF.png) | ![Kanji](https://i.imgur.com/iY5VbtW.png) |
| **Words & Example Sentences** — readings, definitions, and usage examples | **Kanji** — stroke order, JLPT level, and radical breakdown |
| ![Translate](https://i.imgur.com/LLR3SA2.png) | ![AI Explanation](https://i.imgur.com/PiXpSnh.png) |
| **Translate** — instant Japanese translation with contextual furigana | **AI Explanation** — Gemini-powered word and grammar breakdowns |

<p align="center">
  <img src="https://i.imgur.com/zL0ShIk.png" alt="Anki Card" width="380" /><br />
  <sub><b>Anki Card</b> — flashcard automatically generated from the extension</sub>
</p>

## How it works

Search, translation, furigana and stroke-order images are handled by the **Tofu API**. The extension calls it directly — no API key needed for those. AI explanations (Gemini) and text-to-speech (ElevenLabs) run client-side with your own keys, configured in the extension preferences.

## Installation

**Vicinae** (Linux / Windows)

On Linux:

```bash
yay -S tofu-extension
```

On Windows, install [Vicinae](https://github.com/vicinaehq/vicinae/releases) (v0.29.0+), then build the extension locally:

```bash
git clone https://github.com/kurojs/tofu-extension.git
cd tofu-extension
npm install
npm run build
```

The build installs the extension to `%LOCALAPPDATA%\vicinae\data\extensions\tofu`. Restart Vicinae to load it.

<sup>or build from source on Linux too — see [Development](#development)</sup>

**Raycast** (macOS / Windows)

```bash
git clone https://github.com/kurojs/tofu-extension.git
cd tofu-extension
npm install
npm run build:raycast
npx ray develop
```

The extension registers itself on first run — `Ctrl+C` once it loads, it stays available in Raycast.

## Configuration

| Setting | Default | Description |
|---|---|---|
| Definition Language | English | Definition language (9 supported) |
| AnkiConnect Port | `8765` | Local port for the AnkiConnect API |
| Audio on Anki Cards | `false` | Add word audio to cards when available |
| ElevenLabs API Key | — | Reads AI explanations aloud |
| Gemini API Key | — | Required for AI explanations |
| AI Model | `gemini-flash-latest` | 19 models available (see below) |
| AI Response Language | English | Language for AI explanations (21 supported) |
| Auto-load Selected Text | `false` | Load clipboard selection on launch |
| Show Furigana | `false` | Furigana above translations |

### Supported AI models

The model dropdown supports the full Gemini lineup:

| Model | Identifier |
|---|---|
| Flash (Latest) | `gemini-flash-latest` |
| Flash-Lite (Latest) | `gemini-flash-lite-latest` |
| Pro (Latest) | `gemini-pro-latest` |
| Gemini 4 Argon | `gemini-4-argon` |
| Gemini 4 Carbon | `gemini-4-carbon` |
| Gemini 4 Hydrogen | `gemini-4-hydrogen` |
| Gemini 3.8 Flash | `gemini-3.8-flash` |
| Gemini 3.6 Flash | `gemini-3.6-flash` |
| Gemini Omni 1.2 Flash | `gemini-omni-1.2-flash` |
| Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` |
| Gemini 3.1 Pro Preview | `gemini-3.1-pro-preview` |
| Gemini 3.1 Flash-Lite | `gemini-3.1-flash-lite` |
| Gemini 3.1 Pro Custom Tools | `gemini-3.1-pro-preview-customtools` |
| Gemini 3 Flash Preview | `gemini-3-flash-preview` |
| Gemini 2.5 Flash-Lite | `gemini-2.5-flash-lite` |
| Gemma 4 31B | `gemma-4-31b-it` |
| Gemma 4 26B A4B | `gemma-4-26b-a4b-it` |
| Deep Research Preview (Apr 2026) | `deep-research-preview-04-2026` |
| Deep Research Max Preview (Apr 2026) | `deep-research-max-preview-04-2026` |

Any other Gemini model identifier also works through the Tofu API, which validates the format and forwards it to Google unchanged.

## Usage

| Shortcut | Action |
|---|---|
| `⌘⇧A` | Add to Anki |
| `⌘⇧P` | Play audio |
| `Tab` | AI explanation |
| `⌘C` | Copy word / kanji |
| `⌘⇧C` | Copy definition |

Search a word, kanji, or phrase — results are grouped as Translation → Words → Kanji. Select a result for full details.

## Requirements

| | Required for | Notes |
|---|---|---|
| Node.js ≥ 18 | Building from source | |
| [Anki](https://apps.ankiweb.net) + [AnkiConnect](https://foosoft.net/projects/anki-connect/) | Anki export | Plugin code `2055492159` |
| [ElevenLabs](https://elevenlabs.io) API key | AI explanation audio | Free tier available |
| [Gemini](https://aistudio.google.com/) API key | AI explanations | Free tier available |
| `ffplay` (ffmpeg) or `mpv` | Audio playback on Linux | Not needed on Windows (uses built-in playback) |

## Development

```bash
git clone https://github.com/kurojs/tofu-extension.git
cd tofu-extension
npm install
npm run build          # Vicinae → ~/.local/share/vicinae/extensions/tofu/ (Linux) or %LOCALAPPDATA%\vicinae\data\extensions\tofu\ (Windows)
npm run build:raycast  # Raycast → npx ray develop
npm run dev            # Vicinae dev session
```

## Troubleshooting

| Problem | Fix |
|---|---|
| Anki: "Not connected" | Ensure Anki is running with AnkiConnect installed |
| No audio (Linux) | `sudo pacman -S ffmpeg` or `mpv` |
| Extension missing (Vicinae) | Run `vicinae server` |
| Extension missing (Vicinae on Windows) | Run `npm run build`, then restart Vicinae |

## License

[MIT](./LICENSE)
