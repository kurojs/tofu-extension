import { fetch } from "../lib/api-shim";
import { Section, SECTION_DECKS } from "../types";
import { fetchJapanesePodAudio, JapaneseAudioLookup } from "./japaneseAudio";

/**
 * Thin wrapper over the AnkiConnect HTTP API. Every call targets 127.0.0.1
 * (never "localhost", which can resolve to IPv6 ::1 while AnkiConnect only
 * listens on IPv4 on some systems) on the configured port.
 */
export async function ankiInvoke(
  action: string,
  params: any = {},
  version = 6,
  port = "8765",
): Promise<any> {
  const res = await fetch(`http://127.0.0.1:${port}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, params, version }),
  });
  const data: any = await res.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

export async function checkAnkiConnect(port: string): Promise<boolean> {
  try {
    await ankiInvoke("deckNames", {}, 6, port);
    return true;
  } catch {
    return false;
  }
}

async function ensureDeckExists(deckName: string, port: string): Promise<void> {
  try {
    const decks: string[] = await ankiInvoke("deckNames", {}, 6, port);
    if (!decks.includes(deckName)) {
      await ankiInvoke("createDeck", { deck: deckName }, 6, port);
    }
  } catch (error) {
    console.error("Error ensuring deck exists:", error);
  }
}

async function ensureModelExists(modelName: string, port: string): Promise<void> {
  const modelNames: string[] = await ankiInvoke(
    "modelNames",
    {},
    6,
    port,
  ).catch(() => []);
  if (modelNames.includes(modelName)) return;

  await ankiInvoke(
    "createModel",
    {
      modelName,
      inOrderFields: ["Front", "Back"],
      css: ".card { font-family: arial; font-size: 20px; text-align: center; color: black; background-color: white; }",
      cardTemplates: [
        {
          Name: "Card 1",
          Front: "{{Front}}",
          Back: '{{FrontSide}}<hr id="answer">{{Back}}',
        },
      ],
    },
    6,
    port,
  );
}

export async function addToAnki(
  section: Section,
  front: string,
  back: string,
  port: string = "8765",
): Promise<number> {
  const deckName = SECTION_DECKS[section];
  await ensureDeckExists(deckName, port);
  await ensureModelExists("Basic", port);

  const fieldNames: string[] = await ankiInvoke(
    "modelFieldNames",
    { modelName: "Basic" },
    6,
    port,
  );
  const frontKey = fieldNames[0] || "Front";
  const backKey = fieldNames[1] || "Back";

  return await ankiInvoke(
    "addNote",
    {
      note: {
        deckName,
        modelName: "Basic",
        fields: { [frontKey]: front, [backKey]: back },
        options: {
          allowDuplicate: false,
          duplicateScope: "deck",
          duplicateScopeOptions: { deckName },
        },
        tags: ["tofu", "japanese"],
      },
    },
    6,
    port,
  );
}

async function storeMediaFile(
  filename: string,
  data: string,
  port: string,
): Promise<void> {
  await ankiInvoke("storeMediaFile", { filename, data }, 6, port);
}

export async function generateSoundTags(
  audioLookups: JapaneseAudioLookup[],
  port: string,
  enabled: boolean = true,
): Promise<string[]> {
  if (!enabled || audioLookups.length === 0) return [];

  const timestamp = Date.now();
  const tags: string[] = [];

  for (let i = 0; i < audioLookups.length; i++) {
    try {
      const audio = await fetchJapanesePodAudio(audioLookups[i]);
      if (!audio) continue;
      const base64Data = audio.toString("base64");
      const filename = `tofu_card_${timestamp}_${i}.mp3`;
      await storeMediaFile(filename, base64Data, port);
      tags.push(`[sound:${filename}]`);
    } catch (e) {
      console.error("Failed to add audio:", e);
    }
  }

  return tags;
}
