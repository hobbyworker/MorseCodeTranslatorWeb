import { describe, expect, it } from "vitest";
import {
    codebookOf,
    decode,
    EMPTY_CELL,
    encode,
    languageFor,
    MORSE_LANGUAGE_IDS,
    MORSE_LANGUAGES,
    NOTATIONS,
    readsAllBack,
    wantsCodebooks,
    withCodebooks,
    type MorseLanguageId,
} from "$domain";
import { CODEBOOK_TABLES } from "../support/fakes";

const LANGUAGES = withCodebooks(CODEBOOK_TABLES);
const morse = (text: string, language: MorseLanguageId, languages = LANGUAGES) =>
    encode(text, NOTATIONS.keyboard, "#", languages[language]).morse;
const text = (written: string, language: MorseLanguageId, languages = LANGUAGES) =>
    decode(written, languages[language], "#").text;

describe("the codebooks' tables", () => {
    it("are rows of a hundred characters, with the numbers the generator counted", () => {
        for (const [id, count] of [
            ["chineseSimplified", 7078],
            ["chineseTraditional", 9026],
        ] as const) {
            const rows = CODEBOOK_TABLES[id].rows;
            expect(rows.every((row) => [...row].length === 100)).toBe(true);
            expect(rows.flatMap((row) => [...row]).filter((character) => character !== EMPTY_CELL)).toHaveLength(count);
            expect(codebookOf(CODEBOOK_TABLES[id]).characters.size).toBe(count);
        }
    });

    it("have the cells seen on the books' pages", () => {
        const simplified = codebookOf(CODEBOOK_TABLES.chineseSimplified);
        const traditional = codebookOf(CODEBOOK_TABLES.chineseTraditional);
        expect(simplified.characters.get("0000")).toBeUndefined();
        expect(
            ["0001", "0017", "0022", "0052", "0068", "7193", "5280"].map((n) => simplified.characters.get(n)),
        ).toEqual([..."一並中乱亚电与"]);
        expect(
            ["0001", "0016", "0052", "0066", "0068", "3974", "7193"].map((n) => traditional.characters.get(n)),
        ).toEqual([..."一丟亂况亞畬電"]);
        expect(traditional.characters.get("0018")).toBeUndefined();
    });

    it("read a cell with a form of another cell's character as that character, which goes by its own cell", () => {
        const traditional = codebookOf(CODEBOOK_TABLES.chineseTraditional);
        const rows = CODEBOOK_TABLES.chineseTraditional.rows;
        expect([...rows[0]!][66]).toBe("\u{2F81B}");
        expect([...rows[22]!][10]).toBe("\u{2F8BA}");
        expect([traditional.characters.get("0066"), traditional.characters.get("0400")]).toEqual(["况", "况"]);
        expect([traditional.characters.get("2210"), traditional.characters.get("2178")]).toEqual(["拼", "拼"]);
        expect([traditional.numbers.get("况"), traditional.numbers.get("拼")]).toEqual(["0400", "2178"]);
        for (const id of ["chineseSimplified", "chineseTraditional"] as const)
            for (const character of codebookOf(CODEBOOK_TABLES[id]).numbers.keys())
                expect(character.normalize("NFC")).toBe(character);
    });

    it("send a form the book printed by the number of the form read there today", () => {
        const traditional = codebookOf(CODEBOOK_TABLES.chineseTraditional);
        expect(traditional.numbers.get("為")).toBe("3634");
        expect(traditional.numbers.get("爲")).toBe("3634");
        expect(traditional.characters.get("3634")).toBe("為");
        expect(CODEBOOK_TABLES.chineseTraditional.alsoSent).toHaveLength(61);
    });

    it("are made from rows, a number for each cell with a character", () => {
        const book = codebookOf({ rows: [`${EMPTY_CELL}一丁`, "", "他"], alsoSent: ["弌一", "仗丈"] });
        expect([...book.numbers]).toEqual([
            ["一", "0001"],
            ["丁", "0002"],
            ["他", "0200"],
            ["弌", "0001"],
        ]);
        expect(book.characters.get("0001")).toBe("一");
    });
});

describe("Chinese in Morse", () => {
    it("sends a Han character as the four figures of its number, a word of their own", () => {
        expect(morse("电报", "chineseSimplified")).toBe("--... .---- ----. ...-- / .---- ----- ...-- ..---");
        expect(morse("電報", "chineseTraditional")).toBe("--... .---- ----. ...-- / .---- ----- ...-- ..---");
        expect(morse("中文", "chineseSimplified")).toBe("----- ----- ..--- ..--- / ..--- ....- ..--- ----.");
        expect(morse("一", "chineseSimplified")).toBe("----- ----- ----- .----");
    });

    it("sets a number apart from the letters and figures beside it, and from the next word", () => {
        expect(morse("a中b", "chineseSimplified")).toBe(".- / ----- ----- ..--- ..--- / -...");
        expect(morse("中 b", "chineseSimplified")).toBe("----- ----- ..--- ..--- / -...");
        expect(morse("5中", "chineseSimplified")).toBe("..... / ----- ----- ..--- ..---");
    });

    it("sends the rest in the International code, and Chinese marks as the International ones", () => {
        expect(morse("Morse", "chineseTraditional")).toBe(morse("Morse", "international"));
        expect(morse("。、「」", "chineseSimplified")).toBe(".-.-.- --..-- .-..-. .-..-.");
        expect(morse("，？", "chineseSimplified")).toBe("--..-- ..--..");
    });

    it("writes a character the book does not have as unknown", () => {
        expect(morse("電", "chineseSimplified")).toBe("#");
        expect(morse("电", "chineseTraditional")).toBe("#");
    });

    it("reads a word of four figures back as the book's character, next to what is beside it", () => {
        expect(text("--... .---- ----. ...-- / .---- ----- ...-- ..---", "chineseSimplified")).toBe("电报");
        expect(text("--... .---- ----. ...-- / .---- ----- ...-- ..---", "chineseTraditional")).toBe("電報");
        expect(text(".- / ----- ----- ..--- ..--- / -...", "chineseSimplified")).toBe("A中B");
        expect(text(".- / -...", "chineseSimplified")).toBe("A B");
    });

    it("leaves figures that are no character's number as figures", () => {
        expect(text("----- ----- ----- -----", "chineseSimplified")).toBe("0000");
        expect(text("----- ----- ..--- ..--- ..---", "chineseSimplified")).toBe("00222");
        expect(text("----- ----- ..--- ..---", "international")).toBe("0022");
        expect(text("----- -----  ..--- ..---", "chineseSimplified")).toBe("中");
    });

    it("has no book until it is handed in: a Han character is unknown, and figures stay figures", () => {
        expect(morse("中文", "chineseSimplified", MORSE_LANGUAGES)).toBe("# #");
        expect(text("----- ----- ..--- ..---", "chineseSimplified", MORSE_LANGUAGES)).toBe("0022");
        expect(morse("中文", "international")).toBe("# #");
        expect(morse("日本", "japanese")).toBe("# #");
    });
});

describe("the language a text with Han characters is read in", () => {
    it("is the book that reads the most of it, once the books are at hand", () => {
        expect(languageFor("你好", "international", LANGUAGES)).toBe("chineseSimplified");
        expect(languageFor("电报", "international", LANGUAGES)).toBe("chineseSimplified");
        expect(languageFor("電報", "international", LANGUAGES)).toBe("chineseTraditional");
        expect(languageFor("電報", "chineseSimplified", LANGUAGES)).toBe("chineseTraditional");
        expect(languageFor("你好", "chineseTraditional", LANGUAGES)).toBe("chineseTraditional");
        expect(languageFor("Hello 你好", "german", LANGUAGES)).toBe("chineseSimplified");
        expect(languageFor("你好", "international")).toBe("international");
    });

    it("is not Chinese for what is read in Japanese or Korean, or written with kana or Hangul", () => {
        expect(languageFor("日本", "japanese", LANGUAGES)).toBe("japanese");
        expect(languageFor("大韓民國", "korean", LANGUAGES)).toBe("korean");
        expect(languageFor("日本のことば", "international", LANGUAGES)).toBe("japanese");
        expect(languageFor("日本のことば", "chineseTraditional", LANGUAGES)).toBe("japanese");
        expect(languageFor("大韓 한글", "chineseSimplified", LANGUAGES)).toBe("korean");
    });

    it("reads all of a Chinese text back but a number of four figures that is a character's", () => {
        expect(readsAllBack("电报 Morse 123", "chineseSimplified", LANGUAGES)).toBe(true);
        expect(readsAllBack("電報", "chineseSimplified", LANGUAGES)).toBe(false);
        expect(readsAllBack("电报 0022", "chineseSimplified", LANGUAGES)).toBe(false);
        expect(readsAllBack("电报 0000", "chineseSimplified", LANGUAGES)).toBe(true);
        expect(readsAllBack("电报 00222", "chineseSimplified", LANGUAGES)).toBe(true);
        expect(readsAllBack("爲", "chineseTraditional", LANGUAGES)).toBe(true);
    });

    it("takes a codebook when it is read in Chinese, or has Han characters and is not Japanese or Korean", () => {
        expect(wantsCodebooks("", "chineseSimplified")).toBe(true);
        expect(wantsCodebooks("你好", "international")).toBe(true);
        expect(wantsCodebooks("hello", "international")).toBe(false);
        expect(wantsCodebooks("日本", "japanese")).toBe(false);
        expect(wantsCodebooks("大韓", "korean")).toBe(false);
        expect(wantsCodebooks("日本のことば", "international")).toBe(false);
    });

    it("comes after Japanese in the list of languages", () => {
        expect(MORSE_LANGUAGE_IDS.slice(2, 5)).toEqual(["japanese", "chineseSimplified", "chineseTraditional"]);
    });
});
