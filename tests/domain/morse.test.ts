import { describe, expect, it } from "vitest";
import {
    addLetter,
    addSignal,
    CHARACTERS,
    decode,
    encode,
    endLetter,
    endWord,
    MORSE_LANGUAGES,
    NOTATIONS,
    removeLast,
    renotate,
} from "$domain";

const INTERNATIONAL = MORSE_LANGUAGES.international;

const { keyboard, symbols } = NOTATIONS;

describe("the code table — ITU-R M.1677-1, 1.1", () => {
    it("has the 27 letters, the 10 figures and the 14 marks of the Recommendation, and nothing more", () => {
        expect(CHARACTERS.size).toBe(27 + 10 + 14);
    });

    it("gives the signals the Recommendation gives", () => {
        expect(CHARACTERS.get("é")).toBe("..-..");
        expect(CHARACTERS.get("q")).toBe("--.-");
        expect(CHARACTERS.get("0")).toBe("-----");
        expect(CHARACTERS.get("@")).toBe(".--.-.");
        expect(CHARACTERS.get("×")).toBe(CHARACTERS.get("x"));
    });
});

describe("text into Morse", () => {
    it("writes letters a space apart and words a slash apart", () => {
        expect(encode("SOS help", keyboard, "#")).toEqual({ morse: "... --- ... / .... . .-.. .--.", unknown: 0 });
    });

    it("draws dots and dashes in the notation asked", () => {
        expect(encode("ok", symbols, "#").morse).toBe("−−− −·−");
    });

    it("marks a character the code has no signal for, and counts it", () => {
        expect(encode("a!b", keyboard, "#")).toEqual({ morse: ".- # -...", unknown: 1 });
    });

    it("keeps line breaks, and takes any run of spaces as one", () => {
        expect(encode("a  b\nc", keyboard, "#").morse).toBe(".- / -...\n-.-.");
    });

    it("takes the marks as the Recommendation prints them", () => {
        expect(encode("’“”–", keyboard, "#").morse).toBe(".----. .-..-. .-..-. -....-");
    });

    it("takes é written as e and a combining accent", () => {
        expect(encode("é", keyboard, "#").morse).toBe("..-..");
    });
});

describe("Morse into text", () => {
    it("reads every character of the table back, × as x", () => {
        for (const [character, code] of CHARACTERS) {
            expect(decode(code, INTERNATIONAL, "#").text).toBe(character === "×" ? "X" : character.toUpperCase());
        }
    });

    it("reads Morse however it is written", () => {
        const sos = { text: "SOS HELP", unknown: 0 };
        expect(decode("... --- ... / .... . .-.. .--.", INTERNATIONAL, "#")).toEqual(sos);
        expect(decode("··· −−− ··· | ···· · ·−·· ·−−·", INTERNATIONAL, "#")).toEqual(sos);
        expect(decode("... ___ ...   .... . .-.. .--.", INTERNATIONAL, "#")).toEqual(sos);
        expect(decode("•••/––– •••", INTERNATIONAL, "#").text).toBe("S OS");
    });

    it("marks a group that is no character's signal, and counts it", () => {
        expect(decode("... ........ ...", INTERNATIONAL, "#")).toEqual({ text: "S#S", unknown: 1 });
        expect(decode(".- abc", INTERNATIONAL, "#")).toEqual({ text: "A#", unknown: 1 });
    });

    it("keeps line breaks", () => {
        expect(decode(".-\n-...", INTERNATIONAL, "#").text).toBe("A\nB");
    });
});

describe("Morse drawn again", () => {
    it("redraws dots and dashes and leaves the rest", () => {
        expect(renotate("... --- / #", symbols)).toBe("··· −−− / #");
        expect(renotate("··· −−−", keyboard)).toBe("... ---");
    });
});

describe("Morse keyed by buttons", () => {
    it("adds dots and dashes to the letter, and ends letters and words", () => {
        let morse = "";
        morse = addSignal(morse, "dot", keyboard);
        morse = addSignal(morse, "dash", keyboard);
        morse = endLetter(morse);
        morse = addSignal(morse, "dash", keyboard);
        morse = endWord(morse);
        morse = endWord(morse);
        morse = addSignal(morse, "dot", keyboard);
        expect(morse).toBe(".- - / .");
    });

    it("adds a whole letter, a letter of its own", () => {
        expect(addLetter("", ".-", keyboard)).toBe(".- ");
        expect(addLetter("..", ".-", symbols)).toBe(".. ·− ");
        expect(addLetter(".- / ", "-...", keyboard)).toBe(".- / -... ");
    });

    it("ends nothing when nothing is there to end", () => {
        expect(endLetter("")).toBe("");
        expect(endWord("")).toBe("");
        expect(endWord(".- / ")).toBe(".- / ");
    });

    it("takes back a signal, or a gap", () => {
        expect(removeLast(".-", "signal")).toBe(".");
        expect(removeLast(".- ", "signal")).toBe(".-");
        expect(removeLast(".- / ", "signal")).toBe(".-");
        expect(removeLast(".-\n", "signal")).toBe(".-");
        expect(removeLast("", "signal")).toBe("");
    });

    it("takes back a letter, or a word's gap", () => {
        expect(removeLast(".- -... ", "letter")).toBe(".- ");
        expect(removeLast(".- -...", "letter")).toBe(".- ");
        expect(removeLast(".- / ", "letter")).toBe(".- ");
        expect(removeLast(".- ", "letter")).toBe("");
    });
});
