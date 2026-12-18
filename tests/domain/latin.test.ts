import { describe, expect, it } from "vitest";
import {
    CHARACTERS,
    decode,
    encode,
    FRENCH,
    ITU_LETTERS,
    LATIN,
    LATIN_LANGUAGE_IDS,
    languageFor,
    MORSE_LANGUAGES,
    NOTATIONS,
    plain,
    POLISH,
    readsAllBack,
    SHIFT,
    type MorseLanguageId,
} from "$domain";

const morseOf = (text: string, language: MorseLanguageId) =>
    encode(text, NOTATIONS.keyboard, "#", MORSE_LANGUAGES[language]).morse;
const read = (morse: string, language: MorseLanguageId) => decode(morse, MORSE_LANGUAGES[language], "#").text;
const readBack = (text: string, language: MorseLanguageId) => read(morseOf(text, language), language);

describe("the ITU's optional letters — Telegraph Regulations (1958) no. 131", () => {
    it("are seven signals, three of them two letters' each", () => {
        expect(new Set(ITU_LETTERS.values()).size).toBe(6);
        expect(ITU_LETTERS.get("ä")).toBe(".-.-");
        expect(ITU_LETTERS.get("æ")).toBe(".-.-");
        expect(ITU_LETTERS.get("á")).toBe(".--.-");
        expect(ITU_LETTERS.get("å")).toBe(".--.-");
        expect(ITU_LETTERS.get("ch")).toBe("----");
        expect(ITU_LETTERS.get("ñ")).toBe("--.--");
        expect(ITU_LETTERS.get("ö")).toBe("---.");
        expect(ITU_LETTERS.get("ø")).toBe("---.");
        expect(ITU_LETTERS.get("ü")).toBe("..--");
    });

    it("are none of the International code's signals", () => {
        const international = new Set(CHARACTERS.values());
        expect([...ITU_LETTERS.values()].filter((code) => international.has(code))).toEqual([]);
    });
});

describe("the Polish letters — the order of 12 September 1919", () => {
    it("gives the signals the order gives", () => {
        expect([...POLISH]).toEqual([
            ["ą", ".-.-"],
            ["ć", "-.-.."],
            ["ę", "..-.."],
            ["ł", ".-..-"],
            ["ń", "--.--"],
            ["ó", "---."],
            ["ś", "...-..."],
            ["ż", "--..-"],
            ["ź", "--..-."],
        ]);
    });

    it("reads é's signal as ę, the rest of the International code as it is", () => {
        expect(MORSE_LANGUAGES.polish.readings.get("..-..")).toBe("ę");
        expect(MORSE_LANGUAGES.polish.keys.has("é")).toBe(false);
        expect(MORSE_LANGUAGES.polish.readings.get(".-")).toBe("a");
        expect(MORSE_LANGUAGES.polish.readings.get(".--.-.")).toBe("@");
    });

    it("is the post office's alphabet of 37 (1929): ch and ü too, and ä é ö sent as ą ę ó", () => {
        expect(MORSE_LANGUAGES.polish.keys.get("ü")).toBe("..--");
        expect(MORSE_LANGUAGES.polish.keys.get("ch")).toBe("----");
        expect(morseOf("Müller", "polish")).toBe("-- ..-- .-.. .-.. . .-.");
        expect(readBack("café Bär Göthe", "polish")).toBe("CAFĘ BĄR GÓTHE");
        expect(readsAllBack("café Bär Göthe", "polish")).toBe(true);
    });

    it("goes into Morse and back", () => {
        expect(morseOf("Zażółć gęślą jaźń", "polish")).toBe(
            "--.. .- --..- ---. .-..- -.-.. / --. ..-.. ...-... .-.. .-.- / .--- .- --..-. --.--",
        );
        expect(readBack("Zażółć gęślą jaźń", "polish")).toBe("ZAŻÓŁĆ GĘŚLĄ JAŹŃ");
    });
});

describe("each language of Latin letters", () => {
    it("is the International code and its own letters, with no shift", () => {
        for (const id of LATIN_LANGUAGE_IDS) {
            const language = MORSE_LANGUAGES[id];
            expect(language.shift).toBeUndefined();
            expect(language.plain).toBe(true);
            for (const [letter, code] of LATIN[id].letters) {
                expect(language.keys.get(letter)).toBe(code);
                expect(language.readings.get(code)).toBe(letter);
            }
            for (const figure of "0123456789") expect(language.keys.get(figure)).toBe(CHARACTERS.get(figure));
        }
    });

    it("reads a signal as its own letter", () => {
        expect(read(".-.- ---. ..--", "german")).toBe("ÄÖÜ");
        expect(read(".-.- ---. ..--", "polish")).toBe("ĄÓÜ");
        expect(read(".--.- --.--", "spanish")).toBe("ÁÑ");
        expect(read(".--.- --.--", "swedish")).toBe("Å#");
        expect(read(".--.- --.--", "polish")).toBe("#Ń");
        expect(read("---- .-.-", "german")).toBe("CHÄ");
        expect(read("..--", "international")).toBe("#");
    });

    it("sends ch as c and h, and reads ---- as CH where it has it", () => {
        expect(morseOf("ch", "german")).toBe("-.-. ....");
        expect(read("----", "german")).toBe("CH");
        expect(read("----", "spanish")).toBe("CH");
        expect(read("----", "swedish")).toBe("#");
    });
});

describe("letters a table has no signal for", () => {
    it("are their plain letters: without their marks, đ as d, œ as oe", () => {
        expect(plain("à")).toBe("a");
        expect(plain("Ç")).toBe("c");
        expect(plain("ő")).toBe("o");
        expect(plain("ẵ")).toBe("a");
        expect(plain("İ")).toBe("i");
        expect(plain("Đ")).toBe("d");
        expect(plain("œ")).toBe("oe");
        expect(plain("a")).toBeUndefined();
        expect(plain("ł")).toBeUndefined();
        expect(plain("ø")).toBeUndefined();
        expect(plain("й")).toBeUndefined();
    });

    it("go as their plain letters in the language read", () => {
        expect(morseOf("Müller", "international")).toBe("-- ..- .-.. .-.. . .-.");
        expect(morseOf("Müller", "german")).toBe("-- ..-- .-.. .-.. . .-.");
        expect(morseOf("canción", "spanish")).toBe("-.-. .- -. -.-. .. --- -.");
        expect(morseOf("Kraków", "polish")).toBe("-.- .-. .- -.- ---. .--");
        expect(morseOf("Kraków", "international")).toBe("-.- .-. .- -.- --- .--");
        expect(morseOf("Åsa", "spanish")).toBe(".- ... .-");
        expect(readBack("cœur Noël à Đà Nẵng", "international")).toBe("COEUR NOEL A DA NANG");
    });

    it("read back, as the language sends them, so it stays", () => {
        expect(readsAllBack("Müller", "international")).toBe(true);
        expect(languageFor("Müller", "international")).toBe("international");
        expect(languageFor("Müller", "german")).toBe("german");
        expect(languageFor("canción", "spanish")).toBe("spanish");
        expect(languageFor("Kraków", "international")).toBe("international");
    });

    it("that are no letter with marks turn the language to one that has them", () => {
        expect(languageFor("Łódź", "international")).toBe("polish");
        expect(languageFor("Łódź", "german")).toBe("polish");
        expect(readsAllBack("Łódź", "german")).toBe(false);
        expect(languageFor("Ærø", "international")).toBe("german");
        expect(languageFor("Ærø", "swedish")).toBe("swedish");
    });

    it("go after the shift in a language that has one", () => {
        expect(morseOf("안녕 Müller", "korean").endsWith(` / ${SHIFT} -- ..- .-.. .-.. . .-.`)).toBe(true);
    });
});

describe("the French letters — the Polish instruction's French alphabet (1928)", () => {
    it("gives à, ç and é the signals the instruction gives", () => {
        expect([...FRENCH]).toEqual([
            ["à", ".--.-"],
            ["ç", "-.-.."],
            ["é", "..-.."],
        ]);
        expect(FRENCH.get("é")).toBe(CHARACTERS.get("é"));
    });

    it("sends à and ç by their signals, ü and ch by the ITU's, and reads them back", () => {
        expect(morseOf("ça", "french")).toBe("-.-.. .-");
        expect(morseOf("déjà", "french")).toBe("-.. ..-.. .--- .--.-");
        expect(morseOf("aigüe", "french")).toBe(".- .. --. ..-- .");
        expect(readBack("Ça va, déjà ?", "french")).toBe("ÇA VA, DÉJÀ ?");
        expect(read("---- .- -", "french")).toBe("CHAT");
        expect(morseOf("chat", "french")).toBe("-.-. .... .- -");
    });

    it("sends â by à's signal, and è and ê by é's — a cell of the table each — read back as its first letter", () => {
        expect(morseOf("pâte", "french")).toBe(".--. .--.- - .");
        expect(readBack("pâte", "french")).toBe("PÀTE");
        expect(morseOf("très", "french")).toBe("- .-. ..-.. ...");
        expect(readBack("être élève", "french")).toBe("ÉTRE ÉLÉVE");
        expect(readsAllBack("être élève", "french")).toBe(true);
    });

    it("sends the letters it has no signal for as their plain letters", () => {
        expect(readBack("Noël où cœur naïf", "french")).toBe("NOEL OU COEUR NAIF");
        expect(languageFor("Noël où cœur naïf", "french")).toBe("french");
    });

    it("leaves è and ê plain where another language is read, though é's signal is read there too", () => {
        expect(morseOf("très", "international")).toBe("- .-. . ...");
        expect(morseOf("café crème", "international")).toBe("-.-. .- ..-. ..-.. / -.-. .-. . -- .");
        expect(morseOf("très", "spanish")).toBe("- .-. . ...");
        expect(morseOf("ça à", "international")).toBe("-.-. .- / .-");
        expect(morseOf("à", "spanish")).toBe(".-");
        expect(morseOf("ça", "polish")).toBe("-.-. .-");
        expect(languageFor("très bien, ça", "international")).toBe("international");
    });
});

describe("Turkish ş — the Ministry of National Education's module (2012)", () => {
    it("has ch's signal, which Turkish reads as Ş", () => {
        expect(LATIN.turkish.letters.get("ş")).toBe(ITU_LETTERS.get("ch"));
        expect(morseOf("ışık", "turkish")).toBe(".. ---- .. -.-");
        expect(readBack("Şişe", "turkish")).toBe("ŞIŞE");
        expect(read("----", "turkish")).toBe("Ş");
        expect(read("----", "german")).toBe("CH");
    });

    it("goes as s where another language is read", () => {
        expect(morseOf("şiş", "international")).toBe("... .. ...");
        expect(morseOf("şiş", "german")).toBe("... .. ...");
        expect(languageFor("şiş", "international")).toBe("international");
    });
});

describe("what a language sends as other letters", () => {
    it("sends ß as ss, in German and wherever it is read the same", () => {
        expect(morseOf("Straße", "german")).toBe("... - .-. .- ... ... .");
        expect(readBack("Straße", "german")).toBe("STRASSE");
        expect(morseOf("Straße", "international")).toBe("... - .-. .- ... ... .");
        expect(languageFor("Straße", "international")).toBe("international");
    });

    it("sends æ and ø by ä's and ö's signals, read back as them", () => {
        expect(morseOf("Ærø", "swedish")).toBe(".-.- .-. ---.");
        expect(readBack("Ærø", "swedish")).toBe("ÄRÖ");
        expect(readsAllBack("Ærø", "swedish")).toBe(true);
    });

    it("sends Turkish ı as i, and ç ğ without their marks", () => {
        expect(morseOf("ılık", "turkish")).toBe(".. .-.. .. -.-");
        expect(morseOf("Gözlüğü", "turkish")).toBe("--. ---. --.. .-.. ..-- --. ..--");
        expect(readBack("çiçek", "turkish")).toBe("CICEK");
    });

    it("does not send Spanish ¿ ¡", () => {
        expect(morseOf("¿Qué año?", "spanish")).toBe("--.- ..- ..-.. / .- --.-- --- ..--..");
        expect(readBack("¡Hola!", "spanish")).toBe("HOLA#");
    });
});
