import { describe, expect, it } from "vitest";
import {
    CHARACTERS,
    CYRILLIC,
    decode,
    encode,
    languageFor,
    MORSE_LANGUAGES,
    NOTATIONS,
    readsAllBack,
    SHIFT,
    spellCyrillic,
} from "$domain";

const RUSSIAN = MORSE_LANGUAGES.russian;
const morseOf = (text: string) => encode(text, NOTATIONS.keyboard, "#", RUSSIAN).morse;
const readBack = (text: string) => decode(morseOf(text), RUSSIAN, "#").text;

/** Each Russian letter of the 1974 table and the Latin letter it writes beside it, where the standard has that letter. */
const BESIDE: readonly (readonly [string, string])[] = [
    ["А", "a"],
    ["Б", "b"],
    ["В", "w"],
    ["Г", "g"],
    ["Д", "d"],
    ["Е", "e"],
    ["Ж", "v"],
    ["З", "z"],
    ["И", "i"],
    ["Й", "j"],
    ["К", "k"],
    ["Л", "l"],
    ["М", "m"],
    ["Н", "n"],
    ["О", "o"],
    ["П", "p"],
    ["Р", "r"],
    ["С", "s"],
    ["Т", "t"],
    ["У", "u"],
    ["Ф", "f"],
    ["Х", "h"],
    ["Ц", "c"],
    ["Щ", "q"],
    ["Ь", "x"],
    ["Ы", "y"],
    ["Э", "é"],
];

describe("the Russian table — USSR Ministry of Civil Aviation, 1974, Appendix 4", () => {
    it("has the table's thirty-one letters and Ъ, none sharing a signal", () => {
        expect(CYRILLIC.size).toBe(32);
        expect(new Set(CYRILLIC.values()).size).toBe(32);
    });

    it("gives each letter the signal of the Latin letter the table writes beside it", () => {
        for (const [russian, latin] of BESIDE) expect(CYRILLIC.get(russian)).toBe(CHARACTERS.get(latin));
    });

    it("gives the letters beside Ö, CH, Ü and Ä their signals, and Ъ TM 11-459's", () => {
        expect(CYRILLIC.get("Ч")).toBe("---.");
        expect(CYRILLIC.get("Ш")).toBe("----");
        expect(CYRILLIC.get("Ю")).toBe("..--");
        expect(CYRILLIC.get("Я")).toBe(".-.-");
        expect(CYRILLIC.get("Ъ")).toBe(".--.-.");
    });

    it("reads the shift as no letter", () => {
        expect(RUSSIAN.readings.get(SHIFT)).toBeUndefined();
    });
});

describe("Russian text into Morse", () => {
    it("spells small letters as capitals, and Ё as Е", () => {
        expect(spellCyrillic("п")).toBe("П");
        expect(spellCyrillic("Ё")).toBe("Е");
        expect(spellCyrillic("ё")).toBe("Е");
        expect(spellCyrillic("P")).toBeUndefined();
        expect(spellCyrillic("Є")).toBeUndefined();
    });

    it("sends and reads back a word", () => {
        expect(morseOf("Привет")).toBe(".--. .-. .. .-- . -");
        expect(readBack("Привет")).toBe("ПРИВЕТ");
        expect(readBack("объявление")).toBe("ОБЪЯВЛЕНИЕ");
        expect(readBack("ёлка")).toBe("ЕЛКА");
    });

    it("sends figures and the standard's punctuation with no shift", () => {
        expect(morseOf("Да, 1.")).toBe("-.. .- --..-- / .---- .-.-.-");
        expect(readBack("Да, 1.")).toBe("ДА, 1.");
    });

    it("sends @, whose signal is Ъ's, after the shift", () => {
        expect(morseOf("Ъ@")).toBe(`.--.-. ${SHIFT} .--.-.`);
        expect(readBack("Ъ@")).toBe("Ъ@");
    });

    it("shifts between Cyrillic and Latin letters, and reads back as written", () => {
        expect(morseOf("SOS Привет")).toBe(`${SHIFT} ... --- ... / ${SHIFT} .--. .-. .. .-- . -`);
        expect(readBack("SOS Привет")).toBe("SOS ПРИВЕТ");
    });
});

describe("the language Russian text reads back in", () => {
    it("is Russian for Cyrillic, and the International for Latin letters alone", () => {
        expect(languageFor("Привет", "international")).toBe("russian");
        expect(languageFor("SOS Привет", "international")).toBe("russian");
        expect(languageFor("hello", "russian")).toBe("international");
        expect(readsAllBack("Привет", "korean")).toBe(false);
    });
});
