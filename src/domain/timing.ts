// How long the signals last — Recommendation ITU-R M.1677-1, Annex 1, Part I, 2: a dash is three dots; the signals of a
// letter are one dot apart, letters three, words seven. Syllables of Hangul are five apart — the Korean edition of the
// IARU's "Ethics and Operating Procedures for the Radio Amateur", the translator's note on the code. A speed in words a
// minute counts the word PARIS, fifty dots long with the space after it, so one dot lasts 1200 ÷ the speed, in ms.

import { parseMorse } from "./morse";

/** How many dots long the word PARIS is, with the space after it. */
export const PARIS = 50;

/** How long one dot lasts at `wpm` words a minute, in milliseconds. */
export function dotLength(wpm: number): number {
    return 60_000 / (PARIS * wpm);
}

/** The speed, in words a minute, at which one dot lasts `dot` milliseconds. */
export function speedOf(dot: number): number {
    return 60_000 / (PARIS * dot);
}

/** A tone of the timeline: when it starts and how long it lasts, in milliseconds from the start. */
export interface Tone {
    readonly start: number;
    readonly length: number;
}

/** The tones of a text in Morse, and how long it lasts from the first tone's start to the last one's end. */
export interface Timeline {
    readonly tones: readonly Tone[];
    readonly length: number;
}

/**
 * The tones `morse` sounds, however it is written, one dot lasting `dot` milliseconds. A line break parts words as a space
 * does; what is no signal (an unknown group) sounds nothing and keeps no time.
 */
export function timeline(morse: string, dot: number): Timeline {
    const tones: Tone[] = [];
    let at = 0;
    let firstWord = true;
    for (const line of parseMorse(morse)) {
        for (const word of line) {
            const syllables = word
                .map((syllable) => syllable.flatMap((group) => ("code" in group ? [group.code] : [])))
                .filter((codes) => codes.length > 0);
            if (syllables.length === 0) continue;
            if (!firstWord) at += 7 * dot;
            firstWord = false;
            syllables.forEach((codes, place) => {
                if (place > 0) at += 5 * dot;
                codes.forEach((code, letter) => {
                    if (letter > 0) at += 3 * dot;
                    [...code].forEach((signal, index) => {
                        if (index > 0) at += dot;
                        const length = signal === "." ? dot : 3 * dot;
                        tones.push({ start: at, length });
                        at += length;
                    });
                });
            });
        }
    }
    return { tones, length: at };
}
