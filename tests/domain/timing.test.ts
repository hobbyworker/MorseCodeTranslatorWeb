import { describe, expect, it } from "vitest";
import { dotLength, encode, NOTATIONS, speedOf, timeline } from "$domain";

describe("timing — ITU-R M.1677-1, 2", () => {
    it("makes PARIS and the space after it fifty dots, so 20 words a minute is a dot of 60 ms", () => {
        expect(timeline(encode("PARIS", NOTATIONS.keyboard, "#").morse, 1).length + 7).toBe(50);
        expect(dotLength(20)).toBe(60);
        expect(speedOf(60)).toBe(20);
    });

    it("sounds a dash three dots long, one dot apart in a letter, three between letters and seven between words", () => {
        expect(timeline(".- / -", 1).tones).toEqual([
            { start: 0, length: 1 },
            { start: 2, length: 3 },
            { start: 12, length: 3 },
        ]);
        expect(timeline(". .", 1).tones[1]!.start).toBe(4);
    });

    it("sounds nothing for what is no signal, and parts lines as words", () => {
        expect(timeline("# abc", 1)).toEqual({ tones: [], length: 0 });
        expect(timeline(".\n.", 1).tones[1]!.start).toBe(8);
    });
});
