// What the user switches between, each shown by what it changes: how the boxes are laid out, how Morse is drawn and the
// speed sound is played at, what the keys hold, how the telegraph key reads and at what speed, and how the microphone
// reads what it hears and at what speed.

import { NOTATIONS, START_WPM, type NotationId } from "$domain";
import { KEY_START_WPM } from "./key-model";
import { Store } from "./store";

/** The boxes side by side or one above the other, and which comes first: at the start of the line, or on top. */
export type Layout = "textBesideMorse" | "morseBesideText" | "textOverMorse" | "morseOverText";
/** What the keys hold: a dot, a dash and the gaps; a key for each character; or both. */
export type KeyPad = "signals" | "characters" | "both";
/** How the telegraph key, or the microphone, reads: at the sender's speed, followed, or at the speed set. */
export type KeySpeedChoice = "auto" | "fixed";

export interface Choices {
    readonly layout: Layout;
    readonly keys: KeyPad;
    readonly notation: NotationId;
    readonly keySpeed: KeySpeedChoice;
    /** Words a minute that sound is played at. */
    readonly wpm: number;
    /** Words a minute the telegraph key reads at when it does not follow the sender. */
    readonly keyWpm: number;
    /** How the microphone reads what it hears, and the words a minute when it does not follow the sender. */
    readonly listenSpeed: KeySpeedChoice;
    readonly listenWpm: number;
}

export const LAYOUTS: readonly Layout[] = ["textBesideMorse", "morseBesideText", "textOverMorse", "morseOverText"];
/** How each layout puts the boxes. */
export const LAYOUT_SHAPES: Readonly<Record<Layout, { readonly stacked: boolean; readonly morseFirst: boolean }>> = {
    textBesideMorse: { stacked: false, morseFirst: false },
    morseBesideText: { stacked: false, morseFirst: true },
    textOverMorse: { stacked: true, morseFirst: false },
    morseOverText: { stacked: true, morseFirst: true },
};
export const KEY_PADS: readonly KeyPad[] = ["signals", "characters", "both"];
export const NOTATION_IDS: readonly NotationId[] = Object.keys(NOTATIONS) as NotationId[];
export const KEY_SPEEDS: readonly KeySpeedChoice[] = ["auto", "fixed"];
/** Whether reading this way takes a speed set by hand — and so shows its slider. */
export const setsSpeed = (choice: KeySpeedChoice): boolean => choice === "fixed";
/** The speeds offered, in words a minute. */
export const WPM_RANGE = { least: 5, most: 40 } as const;

export const DEFAULT_CHOICES: Choices = {
    layout: "textBesideMorse",
    keys: "signals",
    notation: "keyboard",
    keySpeed: "auto",
    wpm: 20,
    keyWpm: KEY_START_WPM,
    listenSpeed: "auto",
    listenWpm: START_WPM,
};

export class ChoicesModel {
    readonly #store = new Store<Choices>(DEFAULT_CHOICES);

    get view(): Choices {
        return this.#store.view;
    }

    subscribe(run: (choices: Choices) => void): () => void {
        return this.#store.subscribe(run);
    }

    choose<K extends keyof Choices>(key: K, value: Choices[K]): void {
        if (this.#store.view[key] === value) return;
        this.#store.set({ ...this.#store.view, [key]: value });
    }

    /** Sets a speed — sound's, the telegraph key's or the microphone's — kept within the range offered. */
    chooseWpm(key: "wpm" | "keyWpm" | "listenWpm", wpm: number): void {
        if (!Number.isFinite(wpm)) return;
        this.choose(key, Math.min(WPM_RANGE.most, Math.max(WPM_RANGE.least, Math.round(wpm))));
    }

    clear(): void {
        this.#store.clear();
    }
}
