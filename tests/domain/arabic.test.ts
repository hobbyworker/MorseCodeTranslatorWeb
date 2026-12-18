import { describe, expect, it } from "vitest";
import {
    ARABIC,
    CHARACTERS,
    decode,
    encode,
    languageFor,
    MORSE_LANGUAGES,
    NOTATIONS,
    SHIFT,
    spellArabic,
} from "$domain";

const ARABIC_LANGUAGE = MORSE_LANGUAGES.arabic;
const morseOf = (text: string) => encode(text, NOTATIONS.keyboard, "#", ARABIC_LANGUAGE).morse;
const readBack = (text: string) => decode(morseOf(text), ARABIC_LANGUAGE, "#").text;

describe("the Arabic table — TM 11-459, Appendix VII, 3", () => {
    it("has the twenty-eight letters and ء, none sharing a signal", () => {
        expect(ARABIC.size).toBe(29);
        expect(new Set(ARABIC.values()).size).toBe(29);
    });

    it("gives the signals the manual gives", () => {
        expect(ARABIC.get("ا")).toBe(".-");
        expect(ARABIC.get("ء")).toBe(".");
        expect(ARABIC.get("ث")).toBe("-.-.");
        expect(ARABIC.get("خ")).toBe("---");
        expect(ARABIC.get("ز")).toBe("---.");
        expect(ARABIC.get("ش")).toBe("----");
        expect(ARABIC.get("ع")).toBe(".-.-");
        expect(ARABIC.get("ه")).toBe("..-..");
        expect(ARABIC.get("ي")).toBe("..");
    });

    it("has three signals the International code does not", () => {
        const international = new Set(CHARACTERS.values());
        const own = [...ARABIC].filter(([, code]) => !international.has(code)).map(([letter]) => letter);
        expect(own.sort()).toEqual(["ز", "ش", "ع"].sort());
    });
});

describe("Arabic text into Morse", () => {
    it("sends a letter the table lacks as the letter it is written on", () => {
        expect(spellArabic("ة")).toEqual(["ه"]);
        expect(spellArabic("أ")).toEqual(["ا"]);
        expect(spellArabic("إ")).toEqual(["ا"]);
        expect(spellArabic("ؤ")).toEqual(["و"]);
        expect(spellArabic("ئ")).toEqual(["ي"]);
        expect(spellArabic("ى")).toEqual(["ي"]);
    });

    it("sends no short vowel or tatweel, and a ligature as its letters", () => {
        expect(spellArabic("َ")).toEqual([]);
        expect(spellArabic("ـ")).toEqual([]);
        expect(spellArabic("ﻻ")).toEqual(["ل", "ا"]);
        expect(spellArabic("پ")).toBeUndefined();
    });

    it("sends and reads back a word", () => {
        expect(morseOf("سلام")).toBe("... .-.. .- --");
        expect(readBack("سلام")).toBe("سلام");
        expect(readBack("مدرسة")).toBe("مدرسه");
        expect(readBack("أحمد")).toBe("احمد");
    });

    it("leaves out the short vowels", () => {
        expect(morseOf("سَلَام")).toBe(morseOf("سلام"));
        expect(morseOf("ـ سلام")).toBe(morseOf("سلام"));
    });

    it("sends Arabic-Indic figures and the Arabic comma and question mark as the International ones", () => {
        expect(morseOf("١٢٣")).toBe(".---- ..--- ...--");
        expect(readBack("٠٩ ، ؟")).toBe("09 , ?");
    });

    it("shifts between Arabic and Latin letters, and reads back as written", () => {
        expect(morseOf("SOS سلام")).toBe(`${SHIFT} ... --- ... / ${SHIFT} ... .-.. .- --`);
        expect(readBack("SOS سلام")).toBe("SOS سلام");
    });

    it("reads Arabic text back in Arabic", () => {
        expect(languageFor("سلام", "international")).toBe("arabic");
        expect(languageFor("hello", "arabic")).toBe("international");
    });
});
