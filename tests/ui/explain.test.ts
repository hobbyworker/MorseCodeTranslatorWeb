import { describe, expect, it } from "vitest";
import { MORSE_LANGUAGE_IDS, chartGroup, isCodebookLanguage } from "$presentation";
import { en } from "../../src/ui/explain/en";
import { ko } from "../../src/ui/explain/ko";
import type { Block, Explanation } from "../../src/ui/explain/table";
import { alone, isSignal, lastApart, runsOf } from "../../src/ui/format";

const CHUNKS: Readonly<Record<string, Explanation>> = { ko, en };

/** What a block is, its words aside: the same in every language. */
function shapeOf(block: Block): string {
    if ("h" in block) return "h";
    if ("p" in block) return "p";
    if ("list" in block) return `list ${block.list.length}`;
    if ("chart" in block) return `chart ${block.chart}`;
    if ("codebook" in block) return "codebook";
    return `sources ${block.sources.map((source) => source.url).join(" ")}`;
}

describe("the explanations", () => {
    it("have a page for every language, and every chart they draw is in that language's chart", () => {
        for (const chunk of Object.values(CHUNKS)) {
            for (const language of MORSE_LANGUAGE_IDS) {
                const page = chunk.pages[language];
                expect(page.blocks.length).toBeGreaterThan(0);
                for (const block of page.blocks)
                    if ("chart" in block) expect(chartGroup(language, block.chart)).toBeDefined();
            }
        }
    });

    it("draw a codebook on the pages of the Chinese books and on no other", () => {
        for (const chunk of Object.values(CHUNKS))
            for (const language of MORSE_LANGUAGE_IDS)
                expect(chunk.pages[language].blocks.some((block) => "codebook" in block)).toBe(
                    isCodebookLanguage(language),
                );
    });

    it("are the same pages in English as in the Korean draft, block for block", () => {
        for (const language of MORSE_LANGUAGE_IDS) {
            expect(en.pages[language].blocks.map(shapeOf)).toEqual(ko.pages[language].blocks.map(shapeOf));
        }
    });

    it("rest on documents put out by those who set them, never on a wiki anyone can edit", () => {
        for (const chunk of Object.values(CHUNKS)) {
            for (const language of MORSE_LANGUAGE_IDS) {
                const sources = chunk.pages[language].blocks.flatMap((block: Block) =>
                    "sources" in block ? block.sources : [],
                );
                expect(sources.length).toBeGreaterThan(0);
                for (const source of sources) {
                    expect(source.url).toMatch(/^https:\/\//);
                    expect(source.url).not.toMatch(/wiki/i);
                }
            }
        }
    });

    it("write code between backticks, and draw a code of two or more signals as Morse", () => {
        expect(runsOf("put `-.-.-` in, or `/`")).toEqual([
            { text: "put ", code: false, isolated: false },
            { text: "-.-.-", code: true, isolated: false },
            { text: " in, or ", code: false, isolated: false },
            { text: "/", code: true, isolated: false },
        ]);
        expect(runsOf("ز `---.`, أ إ as ا")).toEqual([
            { text: "ز", code: false, isolated: true },
            { text: " ", code: false, isolated: false },
            { text: "---.", code: true, isolated: false },
            { text: ", ", code: false, isolated: false },
            { text: "أ", code: false, isolated: true },
            { text: " ", code: false, isolated: false },
            { text: "إ", code: false, isolated: true },
            { text: " as ", code: false, isolated: false },
            { text: "ا", code: false, isolated: true },
        ]);
        expect(isSignal("-.-.-")).toBe(true);
        expect(isSignal("-.- . .-- .-- .")).toBe(true);
        expect(isSignal(".")).toBe(false);
        expect(isSignal("#")).toBe(false);
    });
});

describe("a character shown by itself", () => {
    it("puts a mark written over or under a letter on a no-break space", () => {
        expect(alone("ั")).toBe("\u00a0ั");
        expect(alone("ั้")).toBe("\u00a0ั้");
        expect(alone("ุ")).toBe("\u00a0ุ");
    });

    it("shows a space as ␣, and any other character as it is", () => {
        expect(alone(" ")).toBe("␣");
        expect(alone("ก")).toBe("ก");
        expect(alone("ำ")).toBe("ำ");
        expect(alone("a")).toBe("a");
    });
});

describe("the last character apart", () => {
    it("parts a text before its last character", () => {
        expect(lastApart("별표 1", "ko")).toEqual(["별표 ", "1"]);
        expect(lastApart("Table", "en")).toEqual(["Tabl", "e"]);
    });

    it("keeps a mark on its letter", () => {
        expect(lastApart("ガ", "ja")).toEqual(["", "ガ"]);
        expect(lastApart("ガ", "ja")).toEqual(["", "ガ"]);
        expect(lastApart("ขอบคุณที่", "th")).toEqual(["ขอบคุณ", "ที่"]);
    });

    it("gives two empty strings for nothing", () => {
        expect(lastApart("", "en")).toEqual(["", ""]);
    });
});
