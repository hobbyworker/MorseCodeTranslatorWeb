import { describe, expect, it } from "vitest";
import {
    CHARACTERS,
    decode,
    encode,
    HANGUL,
    joinHangul,
    languageFor,
    LETTERS,
    MarkReader,
    MORSE_LANGUAGES,
    NOTATIONS,
    readRecording,
    readsAllBack,
    timeline,
} from "$domain";
import { keyed, pressed } from "../support/sound";

const KOREAN = MORSE_LANGUAGES.korean;
const morseOf = (text: string) => encode(text, NOTATIONS.keyboard, "#").morse;
const readBack = (text: string) => decode(morseOf(text), KOREAN, "#").text;

describe("the Hangul table — 무선국의 운용 등에 관한 규정, Annex 1, 1. 가", () => {
    it("has fourteen consonants and twelve vowels, each a letter's signal of the International code", () => {
        expect(HANGUL.size).toBe(26);
        const letterSignals = new Set(LETTERS.map((letter) => CHARACTERS.get(letter)));
        expect(new Set(HANGUL.values())).toEqual(letterSignals);
    });

    it("gives the signals the regulation gives", () => {
        expect(HANGUL.get("ㄱ")).toBe(".-..");
        expect(HANGUL.get("ㅎ")).toBe(".---");
        expect(HANGUL.get("ㅏ")).toBe(".");
        expect(HANGUL.get("ㅓ")).toBe("-");
        expect(HANGUL.get("ㅐ")).toBe("--.-");
        expect(HANGUL.get("ㅔ")).toBe("-.--");
    });
});

describe("Hangul into Morse", () => {
    it("sends a syllable as its letters, a doubled letter twice, syllables two spaces apart", () => {
        expect(morseOf("못 했다")).toBe("-- .- --. / .--- --.- --. --.  -... .");
    });

    it("sends ㅒ and ㅖ, which have no signal, as ㅑ ㅣ and ㅕ ㅣ", () => {
        expect(morseOf("얘")).toBe(morseOf("ㅇ") + " " + morseOf("ㅑ") + " " + morseOf("ㅣ"));
        expect(morseOf("계")).toBe(".-.. ... ..-");
    });

    it("sounds syllables five dots apart — the Korean edition of the IARU's operating guide", () => {
        const { tones, length } = timeline(morseOf("못 했다"), 1);
        let drawn = "";
        for (const tone of tones) drawn = drawn.padEnd(tone.start, "_") + "-".repeat(tone.length);
        expect(drawn.padEnd(length, "_")).toBe(
            "---_---___-_---___---_---_-_______-_---_---_---___---_---_-_---___---_---_-___---_---_-_____---_-_-_-___-",
        );
    });
});

describe("Morse into Hangul", () => {
    it("reads every syllable back", () => {
        for (let point = 0xac00; point <= 0xd7a3; point += 1) {
            const syllable = String.fromCodePoint(point);
            expect(readBack(syllable)).toBe(syllable);
        }
    });

    it("reads text back, letters alone, figures and marks too", () => {
        for (const text of ["모스 부호 학교 아빠 있습니다 닭고기 의자 꽹과리", "ㅋㅋㅋ ㄲ ㅘ ㅎ", "3번, 12시?"]) {
            expect(readBack(text)).toBe(text);
        }
    });

    it("reads a letter joined of two consonants, standing alone, as the two", () => {
        expect(readBack("ㄳ")).toBe("ㄱㅅ");
    });

    it("joins letters sent without syllable gaps as a Korean keyboard does", () => {
        expect(joinHangul([..."ㅎㅏㄱㄱㅛ"])).toBe("학교");
        expect(joinHangul([..."ㄷㅏㄹㄱㄱㅗㄱㅣ"])).toBe("닭고기");
        expect(joinHangul([..."ㅇㅣㅅㅅㅅㅡㅂㄴㅣㄷㅏ"])).toBe("있습니다");
        expect(joinHangul([..."ㄱㄱㅏㅊㅣ"])).toBe("까치");
        expect(joinHangul([..."ㅇㅏㅂㅂㅏ"])).toBe("압바");
        expect(decode("-.- . .-- .-- .", KOREAN, "#").text).toBe("압바");
        expect(decode("-.- .  .-- .-- .", KOREAN, "#").text).toBe("아빠");
    });

    it("reads Latin letters as the Hangul letters of their signals", () => {
        expect(decode(morseOf("SOS"), KOREAN, "#").text).toBe("ㅕ펴");
    });
});

describe("the language Morse is read back in", () => {
    it("is the one that reads the text back best — then with the fewest shifts — and stays when none does better", () => {
        expect(languageFor("hello 123", "international")).toBe("international");
        expect(languageFor("안녕 123", "international")).toBe("korean");
        expect(languageFor("hello", "korean")).toBe("international");
        expect(languageFor("123 ?", "korean")).toBe("korean");
        expect(languageFor("123 ?", "international")).toBe("international");
        expect(languageFor("안녕하세요 hi", "international")).toBe("korean");
        expect(languageFor("hi 안녕하세요", "international")).toBe("korean");
    });

    it("reads Hangul and Latin letters back together in Korean, by the shift; the International reads no Hangul", () => {
        expect(readsAllBack("안녕 123", "korean")).toBe(true);
        expect(readsAllBack("안녕 hi", "korean")).toBe(true);
        expect(readsAllBack("안녕 hi", "international")).toBe(false);
        expect(readsAllBack("hi ×", "international")).toBe(true);
    });
});

describe("the shift — the starting signal, where mixed text turns between Hangul and the International letters", () => {
    const inKorean = (text: string) => encode(text, NOTATIONS.keyboard, "#", KOREAN).morse;

    it("goes in before the letters of the other table, a letter of its own, and nowhere else", () => {
        expect(inKorean("모스 SOS")).toBe("-- .-  --. -.. / -.-.- ... --- ...");
        expect(inKorean("SOS 모스")).toBe("-.-.- ... --- ... / -.-.-  -- .-  --. -..");
        expect(inKorean("모스SOS")).toBe("-- .-  --. -..  -.-.- ... --- ...");
        expect(inKorean("모스 123 부호")).toBe("-- .-  --. -.. / .---- ..--- ...-- / .-- ....  .--- .-");
        expect(inKorean("SOS 123 SOS")).toBe("-.-.- ... --- ... / .---- ..--- ...-- / ... --- ...");
    });

    it("turns the reading, and is read as nothing", () => {
        for (const text of ["모스 SOS", "SOS 모스", "모스SOS", "한글 ABC 한글\nCQ 안녕", "é 모스 é"]) {
            expect(decode(inKorean(text), KOREAN, "#")).toEqual({ text: text.toUpperCase(), unknown: 0 });
        }
    });

    it("is no character of the International code read alone", () => {
        expect(decode("... --- ... -.-.- -- .-", MORSE_LANGUAGES.international, "#").text).toBe("SOS#MA");
        expect(encode("SOS 모스", NOTATIONS.keyboard, "#").morse).not.toContain("-.-.-");
    });
});

describe("Hangul keyed and heard", () => {
    const TEXT = "모스 부호 아빠 있습니다";

    it("reads syllables keyed by hand, five dots apart, and words seven", () => {
        const reader = new MarkReader({ kind: "fixed", wpm: 15 }, 80, true);
        let morse = "";
        for (const run of pressed(morseOf(TEXT), 15, 0.1, 3)) {
            morse += run.on ? reader.mark(run.length).settled : reader.space(run.length).settled;
        }
        morse += reader.end().settled;
        expect(decode(morse, KOREAN, "#").text).toBe(TEXT);
    });

    it("reads syllables from a recording", () => {
        const sound = keyed(morseOf(TEXT), { wpm: 18, frequency: 700, rate: 8000, noise: 0.05, seed: 5 });
        const reading = readRecording(sound, 8000, true);
        expect(reading.found && decode(reading.morse, KOREAN, "#").text).toBe(TEXT);
    });
});
