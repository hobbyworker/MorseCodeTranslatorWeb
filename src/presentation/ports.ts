// What the translator asks of the outside, beyond the domain: sound played and the key's tone, sound files read and
// saved, the microphone, time, the page's language, the Chinese telegraph codebooks' tables. The data layer implements
// these by their shape — it cannot import this layer — and the composition root's compiler checks they fit.

import type { CodebookTables, Tone } from "$domain";
import type { RecordingFormat } from "./events";
import type { PageReading } from "./language";

/** A timeline being played. */
export interface Playing {
    stop(): void;
}

/** The sound the translator makes. Each call wakes the browser's sound, so it is made inside the press that asks. */
export interface Sound {
    /**
     * Plays `tones` (each from the start, in ms) at `frequency` Hz, the whole `length` ms long; `ended` runs when it ends
     * on its own. Null where the browser makes no sound.
     */
    play(tones: readonly Tone[], length: number, frequency: number, ended: () => void): Playing | null;
    /** Sounds the key's tone from now. */
    keyDown(frequency: number): void;
    /** Silences the key's tone from now. */
    keyUp(): void;
    /** Lets the browser's sound go. */
    close(): void;
}

/** Sound as samples, `rate` a second. */
export interface Samples {
    readonly samples: Float32Array;
    readonly rate: number;
}

/** Files saved on the device. */
export interface Downloads {
    /** Saves `samples`, `rate` a second, as a sound file. Call it inside the press. Says whether the browser took it. */
    saveSound(samples: Int16Array, rate: number): boolean;
}

/** Sound files, `F` the platform's file. */
export interface SoundFiles<F> {
    /** The samples of `file`, or null when the browser cannot read it as sound. Never rejects. */
    read(file: F): Promise<Samples | null>;
    /** The kind of sound file `file` is, by its type or the end of its name. */
    formatOf(file: F): RecordingFormat;
}

/** Why the microphone is not heard: no microphone here, refused, none found, or in use elsewhere. */
export type MicrophoneFailure = "unsupported" | "refused" | "missing" | "busy";

/** The microphone being heard. */
export interface Hearing {
    stop(): void;
}

export interface Microphone {
    /**
     * Hears the microphone, handing each block of sound to `heard` with its rate. Call it inside the press. Never
     * rejects — a refusal comes back as the reason.
     */
    listen(
        heard: (samples: Float32Array, rate: number) => void,
    ): Promise<
        { readonly ok: true; readonly hearing: Hearing } | { readonly ok: false; readonly reason: MicrophoneFailure }
    >;
}

/** The page's own time: when the silence after a key's mark ends a letter, a word. */
export interface Timers {
    /** Runs `run` after `ms` milliseconds; gives back what stops it (harmless after it ran). */
    after(ms: number, run: () => void): () => void;
    /** The time now, in milliseconds from a start of its own. */
    now(): number;
}

/** The Chinese telegraph codebooks' tables: long, so kept apart and fetched when first asked for. */
export interface CodebookSource {
    /** The tables, or null when they cannot be fetched. Never rejects. */
    load(): Promise<CodebookTables | null>;
}

/** What says the page's language, and hears it change. */
export interface LanguageSource {
    read(): PageReading;
    /** Hears the page's language change; gives back what stops it. */
    watch(run: (reading: PageReading) => void): () => void;
}
