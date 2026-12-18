// A recording chosen: its sound read, the Morse in it found and put in the Morse box, with the tone and speed it was at.
// The speed is fitted to the whole recording — nothing need be set.

import { readRecording } from "$domain";
import type { BoxesModel } from "./boxes-model";
import type { Samples, SoundFiles } from "./ports";
import { Store } from "./store";

/** Nothing chosen yet; reading; read; read, but no Morse tone in it; not sound the browser can read. */
export type RecordingPhase = "idle" | "reading" | "read" | "noTone" | "unreadable";

export interface RecordingView {
    readonly phase: RecordingPhase;
    /** The tone's pitch, in Hz, and the speed, in words a minute — once read. */
    readonly frequency: number | null;
    readonly wpm: number | null;
}

const IDLE: RecordingView = { phase: "idle", frequency: null, wpm: null };

export class RecordingModel<F> {
    readonly #files: SoundFiles<F>;
    readonly #boxes: BoxesModel;
    readonly #store = new Store<RecordingView>(IDLE);
    /** The last file chosen — one chosen while another is read wins. */
    #chosen = 0;

    constructor(files: SoundFiles<F>, boxes: BoxesModel) {
        this.#files = files;
        this.#boxes = boxes;
    }

    subscribe(run: (view: RecordingView) => void): () => void {
        return this.#store.subscribe(run);
    }

    async choose(file: F): Promise<void> {
        const chosen = ++this.#chosen;
        this.#store.set({ ...IDLE, phase: "reading" });
        const sound = await this.#files.read(file);
        if (chosen !== this.#chosen) return;
        if (sound === null) {
            this.#store.set({ ...IDLE, phase: "unreadable" });
            return;
        }
        this.#read(sound);
    }

    #read(sound: Samples): void {
        const reading = readRecording(sound.samples, sound.rate, this.#boxes.syllables);
        if (!reading.found) {
            this.#store.set({ ...IDLE, phase: "noTone" });
            return;
        }
        this.#boxes.putMorse(reading.morse);
        this.#store.set({ phase: "read", frequency: Math.round(reading.frequency), wpm: Math.round(reading.wpm) });
    }

    clear(): void {
        this.#chosen += 1;
        this.#store.clear();
    }
}
