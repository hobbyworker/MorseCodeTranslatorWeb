import { describe, expect, it } from "vitest";
import {
    addShift,
    CHARACTERS,
    decode,
    encode,
    FIGURES,
    HORE,
    KANA,
    KANA_MARKS,
    languageFor,
    MORSE_LANGUAGES,
    NOTATIONS,
    RATA,
    readsAllBack,
    spellKana,
    tableAtEnd,
} from "$domain";

const JAPANESE = MORSE_LANGUAGES.japanese;
const morseOf = (text: string) => encode(text, NOTATIONS.keyboard, "#", JAPANESE).morse;
const readBack = (text: string) => decode(morseOf(text), JAPANESE, "#").text;

describe("the kana table — 無線局運用規則, Appended Table 1, 1 和文", () => {
    it("has forty-eight kana, ゛ and ゜, and five marks, none sharing a signal", () => {
        expect(KANA.size).toBe(50);
        expect(KANA_MARKS.size).toBe(5);
        const codes = [...KANA.values(), ...KANA_MARKS.values(), ...FIGURES.map((figure) => CHARACTERS.get(figure)!)];
        expect(new Set(codes).size).toBe(codes.length);
    });

    it("gives the signals the Rules give", () => {
        expect(KANA.get("イ")).toBe(".-");
        expect(KANA.get("サ")).toBe("-.-.-");
        expect(KANA.get("ン")).toBe(".-.-.");
        expect(KANA.get("゛")).toBe("..");
        expect(KANA.get("゜")).toBe("..--.");
        expect(KANA_MARKS.get("ー")).toBe(".--.-");
        expect(KANA_MARKS.get("、")).toBe(".-.-.-");
    });

    it("spells voiced kana with ゛ and ゜, hiragana as katakana, small kana full size", () => {
        expect(spellKana("ガ")).toEqual(["カ", "゛"]);
        expect(spellKana("ぱ")).toEqual(["ハ", "゜"]);
        expect(spellKana("ヴ")).toEqual(["ウ", "゛"]);
        expect(spellKana("ゃ")).toEqual(["ヤ"]);
        expect(spellKana("ｶ")).toEqual(["カ"]);
        expect(spellKana("漢")).toBeUndefined();
        expect(spellKana("ㄱ")).toBeUndefined();
    });
});

describe("Japanese text in Morse", () => {
    it("sends kana one after another, a letter's space apart", () => {
        expect(morseOf("モールス")).toBe("-..-. .--.- -.--. ---.-");
        expect(morseOf("がっこう")).toBe(".-.. .. .--. ---- ..-");
    });

    it("reads kana back as katakana, ゛ and ゜ joined to the kana before them", () => {
        expect(readBack("がっこう")).toBe("ガツコウ");
        expect(readBack("パン")).toBe("パン");
        expect(readBack("ヴ")).toBe("ヴ");
        expect(decode(".. --.--", JAPANESE, "#").text).toBe("゛ア");
        expect(decode("--.-- ..", JAPANESE, "#").text).toBe("ア゛");
    });

    it("sends the Rules' figures as the International ones, and reads them as figures", () => {
        expect(morseOf("一〇")).toBe(".---- -----");
        expect(readBack("一〇 10")).toBe("10 10");
    });

    it("turns to the International code by ラタ and back by ホレ", () => {
        expect(RATA).toBe("...-.");
        expect(HORE).toBe("-..---");
        expect(morseOf("SOS モールス")).toBe("...-. ... --- ... / -..--- -..-. .--.- -.--. ---.-");
        expect(morseOf("モールスSOS")).toBe("-..-. .--.- -.--. ---.- ...-. ... --- ...");
        for (const text of ["SOS モールス", "モールスSOS", "がっこうへ GO!", "テスト 123 ?"])
            expect(readBack(text)).toBe(text.replace("がっこうへ", "ガツコウヘ").replace("!", "#"));
    });

    it("needs no shift for the figures and the International marks that are no kana's, and one for those that are", () => {
        expect(morseOf("1 ?")).toBe(".---- / ..--..");
        expect(morseOf("、")).toBe(".-.-.-");
        expect(morseOf(".")).toBe("...-. .-.-.-");
        expect(readBack("ア.")).toBe("ア.");
    });

    it("reads ホレ and ラタ as no character, whichever table is read", () => {
        expect(decode("-..--- --.--", JAPANESE, "#").text).toBe("ア");
        expect(decode("...-. ...-. .-", JAPANESE, "#").text).toBe("A");
    });

    it("has no signal for kanji or 。", () => {
        expect(morseOf("漢字。")).toBe("# # #");
    });

    it("turns the keys by the shift: ラタ from kana, ホレ back", () => {
        expect(addShift("", JAPANESE, NOTATIONS.keyboard)).toBe("...-. ");
        expect(tableAtEnd("...-. ", JAPANESE).id).toBe("international");
        expect(addShift("...-. ... ", JAPANESE, NOTATIONS.keyboard)).toBe("...-. ... -..--- ");
        expect(tableAtEnd("...-. ... -..--- ", JAPANESE).id).toBe("japanese");
    });
});

describe("the language Japanese text is read back in", () => {
    it("is Japanese for kana, with or without Latin letters", () => {
        expect(languageFor("こんにちは", "international")).toBe("japanese");
        expect(languageFor("モールス", "korean")).toBe("japanese");
        expect(languageFor("モールス SOS", "international")).toBe("japanese");
        expect(readsAllBack("モールス SOS", "japanese")).toBe(true);
    });

    it("is none for Hangul and kana together", () => {
        for (const language of ["international", "korean", "japanese"] as const)
            expect(readsAllBack("안녕 こんにちは", language)).toBe(false);
    });

    it("takes full-width Latin letters and figures as the International ones", () => {
        expect(encode("ＳＯＳ１", NOTATIONS.keyboard, "#").morse).toBe("... --- ... .----");
    });
});
