// Morse read from marks and spaces — a key held down and let go, or a tone heard and gone. A mark shorter than two dots is
// a dot, longer a dash; a space of two dots or more ends the letter, of five or more the word: the halfway points between
// one and three dots, and three and seven (timing.ts). Read for syllables — Hangul — a space of four ends the syllable and
// of six the word, halfway to five. At a speed of its own the reader follows the sender: the dot is the length the recent
// marks fit best as one or three dots and the spaces as one or three, nearest the dot it had.

import { dotLength } from "./timing";

/** The speed a reader takes: the sender's, followed as it goes, or one set. */
export type KeySpeed = { readonly kind: "auto" } | { readonly kind: "fixed"; readonly wpm: number };

/**
 * What reading gives as it goes: the Morse settled since the last time — signals as "." and "-", a space after a letter,
 * another after a syllable, "/ " after a word — and the letter being keyed as it reads now, which the next mark may read
 * again.
 */
export interface Keyed {
    readonly settled: string;
    readonly letter: string;
}

/** The dot lengths a reader takes, in milliseconds: from 60 words a minute to 3. */
const SHORTEST_DOT = dotLength(60);
const LONGEST_DOT = dotLength(3);
/** How many dot lengths between the two are tried, each a step of the same ratio. */
const TRIED = 160;
/** How much staying near the dot it had weighs, against one mark that fits no length. */
const STAY = 0.5;
/** How many recent marks, and spaces, the dot is fitted to. */
const RECENT = 24;

/**
 * The dot length, in milliseconds, that `marks` fit best as one or three dots and `spaces` as one or three — a space of
 * `longer` dots or more ends a syllable or a word, however long — weighed with how near it stays to `near`. Lengths fit
 * by their ratio.
 */
export function fitDot(marks: readonly number[], spaces: readonly number[], near: number, longer = 5): number {
    let best = near;
    let bestCost = Infinity;
    for (let step = 0; step <= TRIED; step += 1) {
        const dot = SHORTEST_DOT * (LONGEST_DOT / SHORTEST_DOT) ** (step / TRIED);
        let cost = STAY * Math.log(dot / near) ** 2;
        for (const mark of marks) cost += Math.min(Math.log(mark / dot) ** 2, Math.log(mark / (3 * dot)) ** 2);
        for (const space of spaces) {
            if (space < longer * dot) cost += Math.min(Math.log(space / dot) ** 2, Math.log(space / (3 * dot)) ** 2);
        }
        if (cost < bestCost) {
            bestCost = cost;
            best = dot;
        }
    }
    return best;
}

/** Reads marks and spaces as Morse, one after another, as they end. */
export class MarkReader {
    readonly #fixed: number | null;
    #dot: number;
    /** The marks of the letter being keyed. */
    #letter: number[] = [];
    readonly #marks: number[] = [];
    readonly #spaces: number[] = [];
    /** What the silence since the last mark has ended so far; at the start, nothing is there to end. */
    #ended: "nothing" | "letter" | "syllable" | "word" = "word";
    /** How many dots of silence end a syllable — null when letters make none — and a word. */
    readonly #syllableGap: number | null;
    readonly #wordGap: number;

    /** Reads at `speed`, for syllables when `syllables`; following the sender, it starts from a dot of `startDot` ms. */
    constructor(speed: KeySpeed, startDot: number, syllables = false) {
        this.#fixed = speed.kind === "fixed" ? dotLength(speed.wpm) : null;
        this.#dot = this.#fixed ?? startDot;
        this.#syllableGap = syllables ? 4 : null;
        this.#wordGap = syllables ? 6 : 5;
    }

    /** The length of a dot as the reader takes it now, in milliseconds. */
    get dot(): number {
        return this.#dot;
    }

    /** The letter being keyed, as it reads now. */
    get letter(): string {
        return this.#reading();
    }

    /** A mark of `length` milliseconds ended. */
    mark(length: number): Keyed {
        this.#letter.push(length);
        this.#ended = "nothing";
        keep(this.#marks, length);
        this.#refit();
        return { settled: "", letter: this.#reading() };
    }

    /** The silence after the last mark has lasted `length` milliseconds so far. */
    silence(length: number): Keyed {
        let settled = "";
        if (this.#ended === "nothing" && length >= 2 * this.#dot) {
            settled += `${this.#reading()} `;
            this.#letter = [];
            this.#ended = "letter";
        }
        if (this.#ended === "letter" && this.#syllableGap !== null && length >= this.#syllableGap * this.#dot) {
            settled += " ";
            this.#ended = "syllable";
        }
        if ((this.#ended === "letter" || this.#ended === "syllable") && length >= this.#wordGap * this.#dot) {
            settled += "/ ";
            this.#ended = "word";
        }
        return { settled, letter: this.#reading() };
    }

    /** The silence after the last mark ended after `length` milliseconds: another mark begins. */
    space(length: number): Keyed {
        const keyed = this.silence(length);
        if (this.#marks.length > 0) {
            keep(this.#spaces, length);
            this.#refit();
        }
        return keyed;
    }

    /** How long after the last mark the silence next ends something, in milliseconds; null when it ends nothing more. */
    next(): number | null {
        if (this.#ended === "nothing") return 2 * this.#dot;
        if (this.#ended === "letter") return (this.#syllableGap ?? this.#wordGap) * this.#dot;
        return this.#ended === "syllable" ? this.#wordGap * this.#dot : null;
    }

    /** Ends the letter being keyed, if there is one. */
    end(): Keyed {
        if (this.#ended !== "nothing") return { settled: "", letter: "" };
        const settled = `${this.#reading()} `;
        this.#letter = [];
        this.#ended = "letter";
        return { settled, letter: "" };
    }

    #reading(): string {
        return this.#letter.map((mark) => (mark < 2 * this.#dot ? "." : "-")).join("");
    }

    #refit(): void {
        if (this.#fixed === null)
            this.#dot = fitDot(this.#marks, this.#spaces, this.#dot, this.#syllableGap ?? this.#wordGap);
    }
}

function keep(recent: number[], length: number): void {
    recent.push(length);
    if (recent.length > RECENT) recent.shift();
}
