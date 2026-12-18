// What happened, for a page that counts it — the events the translator sends out. Kinds, languages, speeds and
// results; never the text or the Morse code written, a sound, a file's name or what is in it, or what the microphone
// heard. What is typed by hand or keyed is counted once it rests a moment, not at each key.

import type { MorseLanguageId } from "$domain";
import type { MicrophoneFailure } from "./ports";

/** How long what is typed, keyed or slid rests before it is counted, in ms. */
export const COUNT_AFTER = 1500;

/** A language Morse is read in, as counted: the International code, or the language's code. */
export type LanguageTag =
    | "international"
    | "ko"
    | "ja"
    | "zh-hans"
    | "zh-hant"
    | "ru"
    | "ar"
    | "th"
    | "es"
    | "fr"
    | "pt"
    | "de"
    | "pl"
    | "nl"
    | "sv"
    | "tr"
    | "vi";

export const LANGUAGE_TAGS: Readonly<Record<MorseLanguageId, LanguageTag>> = {
    international: "international",
    korean: "ko",
    japanese: "ja",
    chineseSimplified: "zh-hans",
    chineseTraditional: "zh-hant",
    russian: "ru",
    arabic: "ar",
    thai: "th",
    spanish: "es",
    french: "fr",
    portuguese: "pt",
    german: "de",
    polish: "pl",
    dutch: "nl",
    swedish: "sv",
    turkish: "tr",
    vietnamese: "vi",
};

/** A sound file's kind, by its type or the end of its name — the name itself is never counted. */
export type RecordingFormat = "wav" | "mp3" | "m4a" | "ogg" | "webm" | "flac" | "other";

/** The tabs: the two sections, and the ways Morse comes in. */
export type TabId = "translate" | "explain" | "keys" | "telegraph_key" | "recording" | "microphone";

/** The options chosen from a few, and the speeds set on a slider. */
export type SettingName = "layout" | "keys" | "notation" | "key_speed" | "listen_speed";
export type SpeedName = "play_wpm" | "key_wpm" | "listen_wpm";

export type TranslatorEvent =
    /**
     * The text box (`encode`) or the Morse box (`decode`) was written in by hand, and rested: the language Morse is read
     * in, and whether anything had no counterpart (`unknown`). An empty box, and the same box written the same in the
     * same language again, are not counted.
     */
    | {
          readonly type: "translate";
          readonly direction: "encode" | "decode";
          readonly language: LanguageTag;
          readonly result: "ok" | "unknown";
      }
    /** The language Morse is read in changed: chosen, or followed the text written. */
    | { readonly type: "language"; readonly language: LanguageTag; readonly how: "manual" | "automatic" }
    /** Play was pressed with something to play, at `wpm` words a minute. */
    | { readonly type: "play"; readonly wpm: number; readonly result: "playing" | "silent" }
    /** The sound was saved as a file, at `wpm` words a minute. */
    | { readonly type: "download"; readonly wpm: number; readonly result: "saved" | "failed"; readonly format: "wav" }
    /** Morse was keyed and rested: on the keys, or on the telegraph key at the speed it read. */
    | { readonly type: "input"; readonly way: "keys"; readonly language: LanguageTag }
    | { readonly type: "input"; readonly way: "telegraph_key"; readonly language: LanguageTag; readonly wpm: number }
    /** A sound file was read: Morse found in it at `wpm` words a minute, no Morse tone, or not sound at all. */
    | { readonly type: "recording"; readonly result: "read"; readonly wpm: number; readonly format: RecordingFormat }
    | { readonly type: "recording"; readonly result: "no_tone" | "unreadable"; readonly format: RecordingFormat }
    /** The microphone opened, or why it did not; and stopped, at the speed it heard (null for none heard). */
    | { readonly type: "microphone"; readonly action: "start"; readonly result: "listening" | MicrophoneFailure }
    | { readonly type: "microphone"; readonly action: "stop"; readonly wpm: number | null }
    /** An option was chosen, or a speed set and rested. */
    | { readonly type: "setting"; readonly setting: SettingName; readonly value: string }
    | { readonly type: "setting"; readonly setting: SpeedName; readonly wpm: number }
    /** A tab was chosen. */
    | { readonly type: "tab"; readonly tab: TabId }
    /** A language's page of the explanations was chosen: from their list, or from the basis line by the language. */
    | { readonly type: "explain"; readonly language: LanguageTag; readonly from: "list" | "basis" };

/** Hands the events out to whoever counts them. */
export class Counter {
    readonly #counters = new Set<(event: TranslatorEvent) => void>();

    onEvent(run: (event: TranslatorEvent) => void): () => void {
        this.#counters.add(run);
        return () => {
            this.#counters.delete(run);
        };
    }

    send(event: TranslatorEvent): void {
        for (const counter of this.#counters) counter(event);
    }

    clear(): void {
        this.#counters.clear();
    }
}

/** `id` as counted: `textOverMorse` → `text_over_morse`. */
export function snakeCase(id: string): string {
    return id.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}
