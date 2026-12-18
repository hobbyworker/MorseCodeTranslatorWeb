import { describe, expect, it } from "vitest";
import {
    decode,
    encode,
    languageFor,
    MORSE_LANGUAGES,
    NOTATIONS,
    readsAllBack,
    spellVietnamese,
    VIETNAMESE_LETTERS,
    VIETNAMESE_TONES,
} from "$domain";

const spelled = (text: string) => spellVietnamese(text.normalize("NFC")).toLowerCase();
const morse = (text: string, language: keyof typeof MORSE_LANGUAGES) =>
    encode(text, NOTATIONS.keyboard, "#", MORSE_LANGUAGES[language]).morse;

describe("Vietnamese's telegraph spelling — article 30 of the regulations of 1961", () => {
    it("has the article's nine letters and five tone marks", () => {
        expect([...VIETNAMESE_LETTERS]).toEqual([
            ["ă", "aw"],
            ["â", "aa"],
            ["d", "z"],
            ["đ", "d"],
            ["ê", "ee"],
            ["ô", "oo"],
            ["ơ", "ow"],
            ["ư", "w"],
            ["ươ", "wo"],
        ]);
        expect([...VIETNAMESE_TONES.values()].join("")).toBe("sfrxj");
    });

    it("writes the letters with marks as the article's letters", () => {
        expect(spelled("Lâm")).toBe("laam");
        expect(spelled("Lê")).toBe("lee");
        expect(spelled("Tăng-ni")).toBe("tawng-ni");
        expect(spelled("Ông")).toBe("oong");
        expect(spelled("tơ")).toBe("tow");
        expect(spelled("Thưa")).toBe("thwa");
    });

    it("writes ư and ơ together as wo, whichever of them the tone mark is on", () => {
        expect(spelled("Lương")).toBe("lwong");
        expect(spelled("Tường")).toBe("twongf");
        expect(spelled("được")).toBe("dwocj");
        expect(spelled("người")).toBe("ngwoif");
        expect(spelled("thuở")).toBe("thuowr");
        expect(spelled("Hữu")).toBe("hwux");
    });

    it("writes đ as d, and the plain d as z", () => {
        expect(spelled("Đinh")).toBe("dinh");
        expect(spelled("Đức Dũng")).toBe("dwcs zungx");
        expect(spelled("đi du lịch")).toBe("di zu lichj");
        expect(spelled("Đà Nẵng")).toBe("daf nawngx");
    });

    it("leaves a text with no Vietnamese mark in it as written, its d as d", () => {
        expect(spellVietnamese("radio Dung")).toBe("radio Dung");
        expect(spellVietnamese("Good night, David")).toBe("Good night, David");
        expect(spellVietnamese("señor über Gdańsk")).toBe("señor über Gdańsk");
        expect(spellVietnamese("한글 1 + 2")).toBe("한글 1 + 2");
    });

    it("writes every d of a text with a Vietnamese mark as z, a word of another language's too", () => {
        expect(spelled("đài radio")).toBe("daif razio");
        expect(spelled("Dung ơi")).toBe("zung owi");
        expect(spelled("Gdańsk và Đà Lạt")).toBe("gzańsk vaf daf latj");
    });

    it("puts a tone's letter at the end of its word", () => {
        expect(spelled("Hoàng thị Ba")).toBe("hoangf thij ba");
        expect(spelled("Lý")).toBe("lys");
        expect(spelled("Phạm")).toBe("phamj");
        expect(spelled("Hộ Pháp")).toBe("hooj phaps");
        expect(spelled("Nguyễn văn Trần")).toBe("nguyeenx vawn traanf");
    });

    it("ends each part of a word joined by hyphens with its tone's letter", () => {
        expect(spelled("Tổng-chủ-giáo")).toBe("toongr-chur-giaos");
        expect(spelled("Biên-tập-viên")).toBe("bieen-taapj-vieen");
        expect(spelled("Đốc-tơ")).toBe("doocs-tow");
    });

    it("reads a mark on a vowel as Vietnamese's: é is e with sắc", () => {
        expect(spelled("café")).toBe("cafes");
        expect(spelled("très")).toBe("tresf");
    });

    it("leaves a letter that is not Vietnamese's as written: a mark on a consonant, a tone mark on đ", () => {
        expect(spelled("ǵ ố")).toBe("ǵ oos");
        expect(spelled("đ́ ố")).toBe("đ́ oos");
        expect(spelled("ḍ ố")).toBe("ḍ oos");
    });

    it("takes letters written with combining marks as the composed letters", () => {
        expect(spellVietnamese("Việt".normalize("NFD")).toLowerCase()).toBe("vieetj");
    });

    it("puts each tone's letter at the end, in order, where a word has two", () => {
        expect(spelled("Hànội")).toBe("hanooifj");
    });
});

describe("Vietnamese in Morse", () => {
    it("sends the telegraph spelling in the International code", () => {
        expect(morse("Việt Nam", "vietnamese")).toBe("...- .. . . - .--- / -. .- --");
        expect(morse("Đức", "vietnamese")).toBe("-.. .-- -.-. ...");
        expect(morse("du lịch", "vietnamese")).toBe("--.. ..- / .-.. .. -.-. .... .---");
    });

    it("sends a text with no Vietnamese mark as it is written", () => {
        expect(morse("Good day", "vietnamese")).toBe(morse("Good day", "international"));
    });

    it("sends Vietnamese letters without their marks in another language", () => {
        expect(morse("Việt Nam", "international")).toBe("...- .. . - / -. .- --");
        expect(morse("Đức", "french")).toBe("-.. ..- -.-.");
    });

    it("reads Morse back as the letters of the spelling", () => {
        const language = MORSE_LANGUAGES.vietnamese;
        expect(decode("...- .. . . - .--- / -. .- --", language, "#").text).toBe("VIEETJ NAM");
        expect(decode("..-..", language, "#").text).toBe("É");
    });

    it("keeps the language a Vietnamese text is written in, and does not turn others to it", () => {
        expect(languageFor("Tiếng Việt", "vietnamese")).toBe("vietnamese");
        expect(readsAllBack("Tiếng Việt", "vietnamese")).toBe(true);
        expect(languageFor("Tiếng Việt", "international")).toBe("international");
        expect(languageFor("Tiếng Việt", "spanish")).toBe("spanish");
        expect(languageFor("Tiếng 한글", "vietnamese")).toBe("korean");
    });
});
