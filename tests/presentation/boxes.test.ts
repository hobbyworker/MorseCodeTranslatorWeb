import { describe, expect, it } from "vitest";
import { withCodebooks } from "$domain";
import { BoxesModel, morseLanguageOf, type BoxesView } from "$presentation";
import { CODEBOOK_TABLES } from "../support/fakes";

/** What the boxes show: the two boxes and which was written in. */
const viewOf = (boxes: BoxesModel): Pick<BoxesView, "text" | "morse" | "source"> => {
    const { text, morse, source } = boxes.view;
    return { text, morse, source };
};

describe("the two boxes", () => {
    it("shows the text as Morse, and Morse as text", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.editText("sos");
        expect(viewOf(boxes)).toEqual({ text: "sos", morse: "... --- ...", source: "text" });
        boxes.editMorse(".- -...");
        expect(viewOf(boxes)).toEqual({ text: "AB", morse: ".- -...", source: "morse" });
    });

    it("redraws the Morse in the notation chosen, from the box written in", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.editText("ok");
        boxes.useNotation("symbols");
        expect(viewOf(boxes).morse).toBe("−−− −·−");
        boxes.editMorse("... _");
        boxes.useNotation("symbols");
        expect(viewOf(boxes)).toEqual({ text: "ST", morse: "··· −", source: "morse" });
    });

    it("takes keys into the Morse box", () => {
        const boxes = new BoxesModel("symbols");
        boxes.signal("dot");
        boxes.signal("dash");
        boxes.endLetter();
        boxes.character("b");
        boxes.endWord();
        boxes.character("?");
        expect(viewOf(boxes)).toEqual({ text: "AB ?", morse: "·− −··· / ··−−·· ", source: "morse" });
        boxes.remove("letter");
        boxes.remove("signal");
        expect(viewOf(boxes).morse).toBe("·− −···");
    });

    it("draws what a key is keying after the Morse there, and reads it again as it goes", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.editText("e");
        boxes.hear({ settled: "", letter: "-" });
        expect(viewOf(boxes).morse).toBe(". -");
        boxes.hear({ settled: "", letter: "." });
        expect(viewOf(boxes).morse).toBe(". .");
        boxes.hear({ settled: ".- ", letter: "" });
        boxes.hear({ settled: "/ ", letter: "" });
        boxes.hear({ settled: "", letter: "-" });
        expect(viewOf(boxes)).toEqual({ text: "EA T", morse: ". .- / -", source: "morse" });
    });

    it("says whether the Morse box holds a signal to play", () => {
        const boxes = new BoxesModel("keyboard");
        expect(boxes.view.playable).toBe(false);
        boxes.editText("!");
        expect(boxes.view.playable).toBe(false);
        boxes.editMorse("# .");
        expect(boxes.view.playable).toBe(true);
    });

    it("starts after what is written when a box is written in while a key is keying", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.hear({ settled: "... ", letter: "" });
        boxes.editMorse("... / ");
        boxes.hear({ settled: "", letter: "." });
        expect(viewOf(boxes).morse).toBe("... / .");
    });
});

describe("the language Morse is read back in", () => {
    it("starts as the page's while nothing is written, and stays once something is", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.usePageLanguage("korean");
        expect(boxes.view.language).toBe("korean");
        boxes.editMorse(".");
        boxes.usePageLanguage("international");
        expect(boxes.view.language).toBe("korean");
    });

    it("follows the text written, so Morse keyed after it reads on in its language", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.editText("모스");
        expect(boxes.view).toMatchObject({ language: "korean", mixed: false, source: "text" });
        boxes.endWord();
        boxes.character("ㅂ");
        boxes.character("ㅜ");
        expect(viewOf(boxes).text).toBe("모스 부");
    });

    it("sends Hangul and Latin letters together in Korean, and Latin alone in the International", () => {
        const boxes = new BoxesModel("keyboard", "korean");
        boxes.editText("모스 부호 SOS");
        expect(boxes.view).toMatchObject({ language: "korean", mixed: false, typing: "international" });
        expect(boxes.view.morse).toBe("-- .-  --. -.. / .-- ....  .--- .- / -.-.- ... --- ...");
        boxes.editText("SOS");
        expect(boxes.view).toMatchObject({ language: "international", mixed: false, typing: "international" });
        expect(boxes.view.morse).toBe("... --- ...");
    });

    it("turns the keys to the other table by the shift, and back", () => {
        const boxes = new BoxesModel("keyboard", "korean");
        for (const letter of "ㅁㅗ") boxes.character(letter);
        boxes.shift();
        expect(boxes.view.typing).toBe("international");
        for (const letter of "sos") boxes.character(letter);
        boxes.character("ㅁ");
        boxes.shift();
        expect(boxes.view.typing).toBe("korean");
        for (const letter of "ㅅㅡ") boxes.character(letter);
        expect(viewOf(boxes)).toEqual({
            text: "모SOS스",
            morse: "-- .-  -.-.- ... --- ... -.-.-  --. -.. ",
            source: "morse",
        });
        boxes.useLanguage("international");
        expect(boxes.view.typing).toBe("international");
    });

    it("reads Morse in the page's language where it has a table, else in the International code", () => {
        expect(morseLanguageOf("ko")).toBe("korean");
        expect(morseLanguageOf("ja")).toBe("japanese");
        expect(morseLanguageOf("ru")).toBe("russian");
        expect(morseLanguageOf("ar")).toBe("arabic");
        expect(morseLanguageOf("th")).toBe("thai");
        expect(morseLanguageOf("es")).toBe("spanish");
        expect(morseLanguageOf("es-419")).toBe("spanish");
        expect(morseLanguageOf("pt-br")).toBe("portuguese");
        expect(morseLanguageOf("de")).toBe("german");
        expect(morseLanguageOf("pl")).toBe("polish");
        expect(morseLanguageOf("nl")).toBe("dutch");
        expect(morseLanguageOf("sv")).toBe("swedish");
        expect(morseLanguageOf("tr")).toBe("turkish");
        expect(morseLanguageOf("fr")).toBe("french");
        expect(morseLanguageOf("vi")).toBe("vietnamese");
        expect(morseLanguageOf("it")).toBe("international");
        expect(morseLanguageOf("zh-hans")).toBe("chineseSimplified");
        expect(morseLanguageOf("zh-hant")).toBe("chineseTraditional");
    });

    it("reads what the boxes hold again when the Chinese codebooks come", () => {
        const written = new BoxesModel("keyboard", "international");
        written.editText("电报");
        expect(written.view.morse).toBe("# #");
        written.useLanguages(withCodebooks(CODEBOOK_TABLES));
        expect(written.view.language).toBe("chineseSimplified");
        expect(written.view.morse).toBe("--... .---- ----. ...-- / .---- ----- ...-- ..---");
        const keyed = new BoxesModel("keyboard", "chineseTraditional");
        for (const figure of "7193") keyed.character(figure);
        expect(keyed.view.text).toBe("7193");
        keyed.useLanguages(withCodebooks(CODEBOOK_TABLES));
        expect(keyed.view.text).toBe("電");
        keyed.endWord();
        for (const figure of "1032") keyed.character(figure);
        expect(keyed.view.text).toBe("電報");
        expect(keyed.view.typing).toBe("chineseTraditional");
    });

    it("sends Vietnamese in its telegraph spelling while the language is Vietnamese, and reads the letters back", () => {
        const boxes = new BoxesModel("keyboard", "vietnamese");
        boxes.editText("Việt Nam");
        expect(boxes.view.language).toBe("vietnamese");
        expect(boxes.view.morse).toBe("...- .. . . - .--- / -. .- --");
        boxes.editMorse("...- .. . . - .---");
        expect(boxes.view.text).toBe("VIEETJ");
        boxes.editText("Hello world");
        expect(boxes.view.language).toBe("vietnamese");
        expect(boxes.view.morse).toBe(".... . .-.. .-.. --- / .-- --- .-. .-.. -..");
    });

    it("turns the Japanese keys to Latin letters by ラタ, and back by ホレ", () => {
        const boxes = new BoxesModel("keyboard", "japanese");
        for (const letter of "カ゛") boxes.character(letter);
        boxes.shift();
        expect(boxes.view.typing).toBe("international");
        for (const letter of "sos") boxes.character(letter);
        boxes.shift();
        expect(boxes.view.typing).toBe("japanese");
        boxes.character("ス");
        expect(viewOf(boxes)).toEqual({
            text: "ガSOSス",
            morse: ".-.. .. ...-. ... --- ... -..--- ---.- ",
            source: "morse",
        });
    });

    it("turns the Russian keys to Latin letters and back by the one shift", () => {
        const boxes = new BoxesModel("keyboard", "russian");
        boxes.character("П");
        boxes.shift();
        expect(boxes.view.typing).toBe("international");
        for (const letter of "sos") boxes.character(letter);
        boxes.shift();
        expect(boxes.view.typing).toBe("russian");
        boxes.character("Я");
        expect(viewOf(boxes)).toEqual({
            text: "ПSOSЯ",
            morse: ".--. -.-.- ... --- ... -.-.- .-.- ",
            source: "morse",
        });
    });

    it("turns the Thai keys to Latin letters by EG EG and back by ท ท, and keys Thai's space", () => {
        const boxes = new BoxesModel("keyboard", "thai");
        boxes.character("ก");
        boxes.character("๊");
        boxes.character(" ");
        boxes.shift();
        expect(boxes.view.typing).toBe("international");
        for (const letter of "sos") boxes.character(letter);
        boxes.shift();
        expect(boxes.view.typing).toBe("thai");
        boxes.character("ข");
        expect(viewOf(boxes)).toEqual({
            text: "ก๊ SOSข",
            morse: "--. --... .--.-- . --. . --. ... --- ... -..-- -..-- -.-. ",
            source: "morse",
        });
    });

    it("keys a language's own letters, CH too, with no shift", () => {
        const boxes = new BoxesModel("keyboard", "german");
        for (const letter of ["m", "ü", "ch"]) boxes.character(letter);
        expect(boxes.view.typing).toBe("german");
        expect(viewOf(boxes)).toEqual({ text: "MÜCH", morse: "-- ..-- ---- ", source: "morse" });
    });

    it("reads the Morse box again in a language chosen", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.editMorse(".- -...");
        boxes.useLanguage("korean");
        expect(viewOf(boxes)).toEqual({ text: "ㅗㄷ", morse: ".- -...", source: "morse" });
    });

    it("keys the language's letters, and ends a syllable with two spaces", () => {
        const boxes = new BoxesModel("keyboard", "korean");
        for (const letter of "ㅇㅏ") boxes.character(letter);
        boxes.endSyllable();
        for (const letter of "ㅂㅂㅏ") boxes.character(letter);
        expect(viewOf(boxes)).toEqual({ text: "아빠", morse: "-.- .  .-- .-- . ", source: "morse" });
        boxes.character("a");
        expect(viewOf(boxes).morse).toBe("-.- .  .-- .-- . ");
    });
});

describe("whether the boxes show their ends", () => {
    it("shows them after what went in at the end of a box", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.editText("so", true);
        expect(boxes.view.atEnd).toBe(true);
        boxes.editMorse("... --- ...", true);
        expect(boxes.view.atEnd).toBe(true);
    });

    it("shows them after every key and what the microphone hears — they write at the end", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.editText("sos");
        boxes.signal("dot");
        expect(boxes.view.atEnd).toBe(true);
        boxes.editText("sos");
        boxes.endWord();
        expect(boxes.view.atEnd).toBe(true);
        boxes.editText("sos");
        boxes.remove("letter");
        expect(boxes.view.atEnd).toBe(true);
        boxes.editText("sos");
        boxes.hear({ settled: "", letter: "-" });
        expect(boxes.view.atEnd).toBe(true);
    });

    it("leaves them where they are otherwise", () => {
        const boxes = new BoxesModel("keyboard");
        boxes.editText("sos", true);
        boxes.editText("s s");
        expect(boxes.view.atEnd).toBe(false);
        boxes.editMorse(".-", true);
        boxes.useLanguage("korean");
        expect(boxes.view.atEnd).toBe(false);
        boxes.editMorse(".-", true);
        boxes.useNotation("symbols");
        expect(boxes.view.atEnd).toBe(false);
        boxes.editMorse(".-", true);
        boxes.putMorse("... ---");
        expect(boxes.view.atEnd).toBe(false);
    });
});
