// The telegraph key: held down for a mark, let go for a space, its tone sounding while it is down. A mark is read as it
// ends; the silence after it ends the letter, then the word, when it has lasted long enough — the page's time counts it.
// The times of the presses are the events' own, handed in by the screen.

import { dotLength, MarkReader, speedOf, type KeySpeed } from "$domain";
import type { BoxesModel } from "./boxes-model";
import { TONE_FREQUENCY } from "./player-model";
import type { Sound, Timers } from "./ports";
import { Store } from "./store";

/** The speed a key that follows the sender starts from, in words a minute — a hand new to a key is slow. */
export const KEY_START_WPM = 12;

export interface KeyView {
    readonly down: boolean;
    /** The speed the key reads at now, in words a minute. */
    readonly wpm: number;
}

export class KeyModel {
    readonly #sound: Sound;
    readonly #timers: Timers;
    readonly #boxes: BoxesModel;
    #reader: MarkReader;
    #speed: KeySpeed;
    /** Whether the reader reads syllables — as the language the boxes read in did when it was made. */
    #syllables: boolean;
    readonly #store: Store<KeyView>;
    #downAt: number | null = null;
    #upAt: number | null = null;
    #stopWaiting: (() => void) | null = null;

    constructor(sound: Sound, timers: Timers, boxes: BoxesModel, speed: KeySpeed) {
        this.#sound = sound;
        this.#timers = timers;
        this.#boxes = boxes;
        this.#speed = speed;
        this.#syllables = boxes.syllables;
        this.#reader = readerFor(speed, this.#syllables);
        this.#store = new Store<KeyView>({ down: false, wpm: speedOf(this.#reader.dot) });
    }

    subscribe(run: (view: KeyView) => void): () => void {
        return this.#store.subscribe(run);
    }

    /** Reads at `speed` from the next mark. */
    useSpeed(speed: KeySpeed): void {
        this.#wait(null);
        this.#speed = speed;
        this.#syllables = this.#boxes.syllables;
        this.#reader = readerFor(speed, this.#syllables);
        this.#upAt = null;
        this.#tell();
    }

    /** The key went down at `at` ms. Call it inside the press. */
    down(at: number): void {
        if (this.#downAt !== null) return;
        if (this.#syllables !== this.#boxes.syllables) this.useSpeed(this.#speed);
        this.#wait(null);
        this.#sound.keyDown(TONE_FREQUENCY);
        if (this.#upAt !== null) this.#boxes.hear(this.#reader.space(at - this.#upAt));
        this.#downAt = at;
        this.#tell();
    }

    /** The key came up at `at` ms. */
    up(at: number): void {
        if (this.#downAt === null) return;
        this.#sound.keyUp();
        this.#boxes.hear(this.#reader.mark(Math.max(1, at - this.#downAt)));
        this.#downAt = null;
        this.#upAt = at;
        this.#wait(0);
        this.#tell();
    }

    clear(): void {
        this.#wait(null);
        this.#store.clear();
    }

    /** Waits for the silence, `since` ms old, to end something; null stops waiting. */
    #wait(since: number | null): void {
        this.#stopWaiting?.();
        this.#stopWaiting = null;
        const next = this.#reader.next();
        if (since === null || next === null) return;
        this.#stopWaiting = this.#timers.after(next - since, () => {
            this.#boxes.hear(this.#reader.silence(next));
            this.#wait(next);
        });
    }

    #tell(): void {
        this.#store.set({ down: this.#downAt !== null, wpm: speedOf(this.#reader.dot) });
    }
}

function readerFor(speed: KeySpeed, syllables: boolean): MarkReader {
    return new MarkReader(speed, dotLength(KEY_START_WPM), syllables);
}
