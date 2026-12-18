import { describe, expect, it } from "vitest";
import {
    addShift,
    CHARACTERS,
    decode,
    EG_EG,
    encode,
    languageFor,
    MORSE_LANGUAGES,
    NOTATIONS,
    readsAllBack,
    spellThai,
    tableAtEnd,
    THAI,
    THAI_SHARED,
    THAI_SPACE,
    THAI_SPACE_ALSO,
    THO_THO,
    unitsOf,
} from "$domain";

const THAI_LANGUAGE = MORSE_LANGUAGES.thai;
const morseOf = (text: string) => encode(text, NOTATIONS.keyboard, "#", THAI_LANGUAGE).morse;
const readBack = (text: string) => decode(morseOf(text), THAI_LANGUAGE, "#").text;

describe("the Thai table — the Royal Thai Navy's handbook (2012), 203.2", () => {
    it("gives the signals the handbook gives, with three dashes in ั้'s", () => {
        expect(THAI.get("ก")).toBe("--.");
        expect(THAI.get("ง")).toBe("-.--.");
        expect(THAI.get("ท")).toBe("-..--");
        expect(THAI.get("อ")).toBe("-...-");
        expect(THAI.get("ฮ")).toBe("--.--");
        expect(THAI.get("ฤ")).toBe(".-.--");
        expect(THAI.get("ะ")).toBe(".-...");
        expect(THAI.get("ู")).toBe("---.");
        expect(THAI.get("ั")).toBe(".--.-");
        expect(THAI.get("๊")).toBe("--...");
        expect(THAI.get("ั้")).toBe(".---.");
        expect(THAI.get("์")).toBe("--..-");
        expect(THAI.get("ฯ")).toBe("--.-.");
        expect(THAI_SPACE).toBe(".--.--");
    });

    it("gives ็, ๆ and ฯลฯ the signals the Air Force's textbook and the encyclopedia's table give, not the handbook's", () => {
        expect(THAI.get("็")).toBe("---..");
        expect(THAI.get("ๆ")).toBe("---.-");
        expect(THAI.get("ฯลฯ")).toBe("-.---");
        expect(THAI_SHARED.has("็")).toBe(false);
    });

    it("gives each signal one letter or sign, ๊ and ็ the figures 7's and 8's", () => {
        expect(THAI.size).toBe(54);
        expect(new Set(THAI.values()).size).toBe(54);
        expect(THAI.get("๊")).toBe(CHARACTERS.get("7"));
        expect(THAI.get("็")).toBe(CHARACTERS.get("8"));
    });

    it("sends a letter of a shared cell as the first, and reads it back so", () => {
        expect(spellThai("ฆ")).toEqual(["ค"]);
        expect(spellThai("ษ")).toEqual(["ส"]);
        expect(spellThai("ธ")).toEqual(["ท"]);
        expect(spellThai("ไ")).toEqual(["ใ"]);
        expect(readBack("ฆ ศษ ธ ไป")).toBe("ค สส ท ใป");
    });

    it("sends ็ as the figure 8's signal and reads it back over its consonant", () => {
        expect(morseOf("เป็น")).toBe(". .--. ---.. -.");
        expect(readBack("เป็น")).toBe("เป็น");
        expect(readBack("ก็ เด็ก แข็ง")).toBe("ก็ เด็ก แข็ง");
    });

    it("sends what it lacks as the letter of its sound, and ฤา as ฤ and า", () => {
        expect(readBack("ฃฅ")).toBe("ขค");
        expect(morseOf("ฤา")).toBe(".-.-- .-");
        expect(readBack("ฤๅ ฦ")).toBe("ฤา ฤ");
        expect(morseOf("฿")).toBe("#");
    });

    it("sends ั้ and ฯลฯ as one signal each, and ำ written as its parts as ำ", () => {
        expect(unitsOf("ทั้ง ฯลฯ")).toEqual(["ท", "ั้", "ง", " ", "ฯลฯ"]);
        expect(morseOf("ทั้ง")).toBe("-..-- .---. -.--.");
        expect(readBack("ทั้ง ฯลฯ")).toBe("ทั้ง ฯลฯ");
        expect(morseOf("ๆ ฯลฯ")).toBe("---.- .--.-- -.---");
        expect(morseOf("นํา")).toBe(morseOf("น้ำ".replace("้", "")));
    });

    it("sends signs in the order written", () => {
        expect(morseOf("ที่")).toBe("-..-- .. ..-");
        expect(readBack("ที่ ปู่ น้ำ")).toBe("ที่ ปู่ น้ำ");
    });
});

describe("Thai's space, figures, ๊ and ็", () => {
    it("sends a space between Thai words as the table's space, and reads it and a word's gap as a space", () => {
        expect(morseOf("สวัสดี ครับ")).toBe("... .-- .--.- ... -.. .. .--.-- -.- .-. .--.- -...");
        expect(readBack("สวัสดี ครับ")).toBe("สวัสดี ครับ");
        expect(decode("--. / -.-.", THAI_LANGUAGE, "#").text).toBe("ก ข");
    });

    it("reads the space as the Air Force's textbook prints it as a space too, and sends the handbook's", () => {
        expect(THAI_SPACE_ALSO).toBe(".-..--");
        expect(decode("--. .-..-- -.-.", THAI_LANGUAGE, "#").text).toBe("ก ข");
        expect(morseOf("ก ข")).toBe("--. .--.-- -.-.");
    });

    it("sends Thai figures as the International ones and reads them as those", () => {
        expect(morseOf("๑๒๓")).toBe(".---- ..--- ...--");
        expect(readBack("ราคา ๗๕ บาท")).toBe("ราคา 75 บาท");
    });

    it("reads ๊ right after a letter it is written over, and 7 anywhere else", () => {
        expect(decode("--. --...", THAI_LANGUAGE, "#").text).toBe("ก๊");
        expect(decode("-..-- .. --...", THAI_LANGUAGE, "#").text).toBe("ที๊");
        expect(decode("--...", THAI_LANGUAGE, "#").text).toBe("7");
        expect(decode("--. .--.-- --...", THAI_LANGUAGE, "#").text).toBe("ก 7");
        expect(readBack("ก๊ 7")).toBe("ก๊ 7");
    });

    it("sends a 7 right after a consonant after a change to Latin letters", () => {
        expect(morseOf("ก7")).toBe("--. . --. . --. --...");
        expect(readBack("ก7")).toBe("ก7");
    });

    it("reads ็ right after a consonant, and 8 anywhere else — after a vowel too", () => {
        expect(decode("--. ---..", THAI_LANGUAGE, "#").text).toBe("ก็");
        expect(decode("-..-- .. ---..", THAI_LANGUAGE, "#").text).toBe("ที8");
        expect(decode("---..", THAI_LANGUAGE, "#").text).toBe("8");
        expect(morseOf("ก8")).toBe("--. . --. . --. ---..");
        expect(readBack("ก8 ปี 2568 ห้อง ๘")).toBe("ก8 ปี 2568 ห้อง 8");
    });
});

describe("Thai mixed with Latin letters — EG EG and ท ท (2.7.1)", () => {
    it("are the handbook's signals", () => {
        expect(EG_EG).toEqual([".", "--.", ".", "--."]);
        expect(THO_THO).toEqual(["-..--", "-..--"]);
    });

    it("puts EG EG before Latin letters and ท ท before Thai, none before Thai that begins the text", () => {
        expect(morseOf("สวัสดี SOS ครับ")).toBe(
            "... .-- .--.- ... -.. .. .--.-- . --. . --. ... --- ... / -..-- -..-- -.- .-. .--.- -...",
        );
        expect(morseOf("SOS ครับ")).toBe(". --. . --. ... --- ... / -..-- -..-- -.- .-. .--.- -...");
        for (const text of ["สวัสดี SOS ครับ", "SOS ครับ", "ไทย THAI 2026"])
            expect(readBack(text)).toBe(text.replace("ไ", "ใ"));
    });

    it("reads EG EG as a signal only while Thai is read, and ท ท only while the International code is", () => {
        expect(decode(". --. . --. . --. . --.", THAI_LANGUAGE, "#").text).toBe("EGEG");
        expect(decode("-..-- -..--", THAI_LANGUAGE, "#").text).toBe("ทท");
    });

    it("needs a change for the International marks whose signals are Thai, none for the others", () => {
        expect(morseOf("ก/")).toBe("--. . --. . --. -..-.");
        expect(morseOf("ก'")).toBe("--. .----.");
        const taken = [...MORSE_LANGUAGES.thai.keys.keys()];
        expect([..."/(=+'"].map((mark) => taken.includes(mark))).toEqual([false, false, false, false, true]);
        expect(morseOf("“ก”, ก?")).toBe(".-..-. --. .-..-. --..-- .--.-- --. ..--..");
        expect(readBack("(ก)")).toBe("(ก)");
    });

    it("turns the keys by the shift: EG EG from Thai, ท ท back", () => {
        expect(addShift("", THAI_LANGUAGE, NOTATIONS.keyboard)).toBe(". --. . --. ");
        expect(tableAtEnd(". --. . --. ", THAI_LANGUAGE).id).toBe("international");
        expect(addShift(". --. . --. ... ", THAI_LANGUAGE, NOTATIONS.keyboard)).toBe(". --. . --. ... -..-- -..-- ");
        expect(tableAtEnd(". --. . --. ... -..-- -..-- ", THAI_LANGUAGE).id).toBe("thai");
    });
});

describe("the language Thai text is read back in", () => {
    it("is Thai for Thai letters, with or without Latin letters", () => {
        expect(languageFor("สวัสดี", "international")).toBe("thai");
        expect(languageFor("สวัสดี SOS", "korean")).toBe("thai");
        expect(readsAllBack("สวัสดี SOS", "thai")).toBe(true);
        expect(readsAllBack("สวัสดี", "korean")).toBe(false);
    });
});
