import { describe, expect, it } from "vitest";
import { decode, dotLength, encode, MarkReader, MORSE_LANGUAGES, NOTATIONS, type KeySpeed } from "$domain";
import { pressed } from "../support/sound";

const INTERNATIONAL = MORSE_LANGUAGES.international;

/** What `reader` reads of `runs`, the silence after the last one let run out. */
function read(reader: MarkReader, runs: readonly { on: boolean; length: number }[]): string {
    let morse = "";
    for (const run of runs) morse += run.on ? reader.mark(run.length).settled : reader.space(run.length).settled;
    return (morse + reader.end().settled).trim();
}

const morseOf = (text: string) => encode(text, NOTATIONS.keyboard, "#").morse;
const TEXT = "THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG";

describe("reading marks at a speed set", () => {
    const fixed: KeySpeed = { kind: "fixed", wpm: 15 };

    it("reads marks keyed at that speed", () => {
        const reader = new MarkReader(fixed, 0);
        expect(decode(read(reader, pressed(morseOf(TEXT), 15, 0.2, 1)), INTERNATIONAL, "#").text).toBe(TEXT);
    });

    it("does not move from it", () => {
        const reader = new MarkReader(fixed, 0);
        read(reader, pressed(morseOf("PARIS"), 8, 0, 1));
        expect(reader.dot).toBe(dotLength(15));
    });
});

describe("reading marks at the sender's speed", () => {
    it.each([6, 12, 20, 35])("follows a hand keying at %i words a minute, starting from 20", (wpm) => {
        const reader = new MarkReader({ kind: "auto" }, dotLength(20));
        const text = decode(read(reader, pressed(morseOf(`PARIS ${TEXT}`), wpm, 0.15, wpm)), INTERNATIONAL, "#").text;
        // The first word may go before the speed is heard; the rest is read.
        expect(text.endsWith(TEXT)).toBe(true);
        expect(1200 / reader.dot).toBeGreaterThan(wpm * 0.8);
        expect(1200 / reader.dot).toBeLessThan(wpm * 1.25);
    });

    it("takes a first mark as the length nearer the speed it starts from", () => {
        expect(new MarkReader({ kind: "auto" }, dotLength(20)).mark(150).letter).toBe("-");
        expect(new MarkReader({ kind: "auto" }, dotLength(12)).mark(150).letter).toBe(".");
    });

    it("ends the letter, then the word, as the silence grows", () => {
        const reader = new MarkReader({ kind: "fixed", wpm: 20 }, 0);
        reader.mark(60);
        expect(reader.next()).toBe(120);
        expect(reader.silence(100)).toEqual({ settled: "", letter: "." });
        expect(reader.silence(130)).toEqual({ settled: ". ", letter: "" });
        expect(reader.next()).toBe(300);
        expect(reader.silence(310)).toEqual({ settled: "/ ", letter: "" });
        expect(reader.next()).toBeNull();
        expect(reader.space(400).settled).toBe("");
    });
});
