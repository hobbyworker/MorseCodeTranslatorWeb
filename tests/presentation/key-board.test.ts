// The character board: every key of the table the keys type in, once, with its own signal, in the rows of the
// language's keyboard; and the shift key, named for where it turns the keys.

import { describe, expect, it } from "vitest";
import { MORSE_LANGUAGE_IDS, MORSE_LANGUAGES, type MorseLanguageId } from "$domain";
import { keyBoard, type KeyBoard } from "$presentation";

const characters = (board: KeyBoard): string[] =>
    board.rows.flatMap((row) => row.flatMap((key) => (key === null ? [] : [key.character])));
const row = (board: KeyBoard, at: number): string => characters({ ...board, rows: [board.rows[at]!] }).join("");

describe("keyBoard", () => {
    it("has every key of the table the keys type in, once, with its signal — × aside, which is X's", () => {
        for (const language of MORSE_LANGUAGE_IDS) {
            for (const typing of new Set<MorseLanguageId>([language, "international"])) {
                const board = keyBoard(language, typing);
                const table = MORSE_LANGUAGES[typing].keys;
                const on = characters(board);
                expect(new Set(on).size, `${language} ${typing}`).toBe(on.length);
                for (const key of board.rows.flat()) if (key) expect(key.code).toBe(table.get(key.character));
                expect(
                    [...table.keys()].filter((character) => !on.includes(character)),
                    `${language} ${typing}`,
                ).toEqual(table.has("×") ? ["×"] : []);
            }
        }
    });

    it("lays the letters out as the language's keyboard does, the figures first", () => {
        const own = (language: MorseLanguageId) => keyBoard(language, language);
        for (const language of MORSE_LANGUAGE_IDS) expect(row(own(language), 0)).toBe("1234567890");
        expect(row(own("international"), 1)).toBe("qwertyuiop");
        expect(row(own("korean"), 1)).toBe("ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ");
        expect(row(own("russian"), 1)).toBe("ЙЦУКЕНГШЩЗХЪ");
        expect(row(own("arabic"), 1)).toBe("ضصثقفغعهخحجد");
        expect(row(own("arabic"), 3)).toBe("ذءروزظ");
        expect(row(own("german"), 1)).toBe("qwertzuiopü");
        expect(row(own("french"), 1)).toBe("azertyuiop");
        expect(row(own("spanish"), 2)).toBe("asdfghjklñ");
        expect(row(own("swedish"), 2)).toBe("asdfghjklöä");
        expect(row(own("turkish"), 2)).toBe("asdfghjklş");
        expect(row(own("polish"), 4)).toBe("ąćęłńóśźż");
        expect(row(own("thai"), 1)).toBe("กขคงจฉชซญด");
        for (const language of ["chineseSimplified", "chineseTraditional", "vietnamese"] as const)
            expect(own(language).rows).toEqual(own("international").rows);
    });

    it("puts the kana in the rows of the syllabary, a gap where a column has none", () => {
        const kana = keyBoard("japanese", "japanese").rows.slice(1, 6);
        const drawn = kana.map((keys) => keys.map((key) => key?.character ?? "・").join(""));
        expect(drawn).toEqual([
            "アカサタナハマヤラワン",
            "イキシチニヒミ・リヰ・",
            "ウクスツヌフムユル・・",
            "エケセテネヘメ・レヱ・",
            "オコソトノホモヨロヲ・",
        ]);
    });

    it("has a shift key for a language with a shift, named for where it turns the keys, with its signals", () => {
        expect(keyBoard("korean", "korean").shift).toEqual({ to: "either", codes: ["-.-.-"] });
        expect(keyBoard("korean", "international").shift).toEqual({ to: "either", codes: ["-.-.-"] });
        expect(keyBoard("japanese", "japanese").shift).toEqual({ to: "latin", codes: ["...-."] });
        expect(keyBoard("japanese", "international").shift).toEqual({ to: "kana", codes: ["-..---"] });
        expect(keyBoard("russian", "international").shift?.to).toBe("cyrillic");
        expect(keyBoard("arabic", "international").shift?.to).toBe("arabic");
        expect(keyBoard("thai", "thai").shift).toEqual({ to: "latin", codes: [".", "--.", ".", "--."] });
        expect(keyBoard("thai", "international").shift?.to).toBe("thai");
        for (const language of MORSE_LANGUAGE_IDS)
            expect(keyBoard(language, language).shift === null).toBe(MORSE_LANGUAGES[language].shift === undefined);
    });

    it("gives the signal keys a syllable space where letters gather into syllables", () => {
        expect(MORSE_LANGUAGE_IDS.filter((language) => keyBoard(language, language).syllables)).toEqual(["korean"]);
    });
});
