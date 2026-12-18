import { describe, expect, it } from "vitest";
import { HANGUL, LETTERS, MORSE_LANGUAGE_IDS, READINGS } from "$domain";
import { chartGroup, chartOf, ToolModel, type ChartEntry, type SectionView, type SignalEntry } from "$presentation";
import { FakeCodebooks, FakeDownloads, FakeFiles, FakeMicrophone, FakeSound, FakeTimers } from "../support/fakes";

const characters = (
    language: "international" | "korean",
    id: "letters" | "marks" | "consonants" | "vowels" | "joined",
) => chartGroup(language, id)!.entries as readonly ChartEntry[];

describe("the charts", () => {
    it("show the International code's letters, figures, marks and signals as the translator reads them", () => {
        const letters = characters("international", "letters");
        expect(letters.map((entry) => entry.character).join("")).toBe("ABCDEFGHIJKLMNOPQRSTUVWXYZÉ");
        expect(chartGroup("international", "figures")!.entries).toHaveLength(10);
        expect(characters("international", "marks").find((entry) => entry.character === "×")).toEqual({
            character: "×",
            codes: ["-..-"],
            sameAs: "X",
        });
        const signals = chartGroup("international", "signals")!.entries as readonly SignalEntry[];
        expect(signals.find((entry) => entry.signal === "invitationToTransmit")).toEqual({
            signal: "invitationToTransmit",
            code: "-.-",
            sameAs: "K",
        });
        expect(signals.find((entry) => entry.signal === "starting")).toEqual({ signal: "starting", code: "-.-.-" });
    });

    it("show each of the regulation's 26 letters beside the International letter with its signal, none twice", () => {
        const letters = [...characters("korean", "consonants"), ...characters("korean", "vowels")];
        expect(characters("korean", "consonants")).toHaveLength(14);
        expect(characters("korean", "vowels")).toHaveLength(12);
        for (const entry of letters) {
            expect(entry.codes).toEqual([HANGUL.get(entry.character)]);
            expect(entry.sameAs).toBe(READINGS.get(entry.codes[0]!)!.toUpperCase());
            expect(LETTERS).toContain(entry.sameAs!.toLowerCase());
        }
        expect(new Set(letters.map((entry) => entry.sameAs)).size).toBe(26);
    });

    it("show the letters with no signal of their own as the letters they are sent as", () => {
        const joined = characters("korean", "joined");
        expect(joined.find((entry) => entry.character === "ㄲ")).toEqual({
            character: "ㄲ",
            codes: [".-..", ".-.."],
            madeOf: "ㄱㄱ",
        });
        expect(joined.find((entry) => entry.character === "ㅙ")!.madeOf).toBe("ㅗㅐ");
        for (const entry of joined) expect(entry.codes).toEqual([...entry.madeOf!].map((letter) => HANGUL.get(letter)));
    });

    it("show the kana in the syllabary's order beside the International character with the same signal", () => {
        const kana = chartGroup("japanese", "kana")!.entries as readonly ChartEntry[];
        expect(kana).toHaveLength(48);
        expect(
            kana
                .slice(0, 5)
                .map((entry) => entry.character)
                .join(""),
        ).toBe("アイウエオ");
        expect(kana.find((entry) => entry.character === "イ")).toEqual({ character: "イ", codes: [".-"], sameAs: "A" });
        expect(kana.find((entry) => entry.character === "サ")).toEqual({ character: "サ", codes: ["-.-.-"] });
        const figures = chartGroup("japanese", "figures")!.entries as readonly ChartEntry[];
        expect(figures[0]).toEqual({ character: "一", codes: [".----"], sameAs: "1" });
        const voiced = chartGroup("japanese", "voiced")!.entries as readonly ChartEntry[];
        expect(voiced.find((entry) => entry.character === "パ")).toEqual({
            character: "パ",
            codes: ["-...", "..--."],
            madeOf: "ハ゜",
        });
    });

    it("show the Russian letters in alphabetical order, Ё beside the letter it is sent as", () => {
        const letters = chartGroup("russian", "letters")!.entries as readonly ChartEntry[];
        expect(letters).toHaveLength(33);
        expect(letters.map((entry) => entry.character).join("")).toBe("АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ");
        expect(letters.find((entry) => entry.character === "В")).toEqual({
            character: "В",
            codes: [".--"],
            sameAs: "W",
        });
        expect(letters.find((entry) => entry.character === "Ё")).toEqual({ character: "Ё", codes: ["."], madeOf: "Е" });
        expect(letters.find((entry) => entry.character === "Ч")).toEqual({ character: "Ч", codes: ["---."] });
        expect(letters.find((entry) => entry.character === "Ъ")).toEqual({
            character: "Ъ",
            codes: [".--.-."],
            sameAs: "@",
        });
    });

    it("show the Arabic letters in the table's order, the letters it lacks beside the letter each is sent as", () => {
        const letters = chartGroup("arabic", "letters")!.entries as readonly ChartEntry[];
        expect(letters).toHaveLength(29);
        expect(letters[0]).toEqual({ character: "ا", codes: [".-"], sameAs: "A" });
        expect(letters.find((entry) => entry.character === "ع")).toEqual({ character: "ع", codes: [".-.-"] });
        const sentAs = chartGroup("arabic", "sentAs")!.entries as readonly ChartEntry[];
        expect(sentAs.find((entry) => entry.character === "ة")).toEqual({
            character: "ة",
            codes: ["..-.."],
            madeOf: "ه",
        });
        const figures = chartGroup("arabic", "figures")!.entries as readonly ChartEntry[];
        expect(figures[0]).toEqual({ character: "٠", codes: ["-----"], sameAs: "0" });
        expect(figures[9]).toEqual({ character: "٩", codes: ["----."], sameAs: "9" });
    });

    it("show the Thai consonants in the alphabet's order, each sharing a signal beside the letter it is read back as", () => {
        const consonants = chartGroup("thai", "consonants")!.entries as readonly ChartEntry[];
        expect(consonants).toHaveLength(44);
        expect(consonants[0]).toEqual({ character: "ก", codes: ["--."], sameAs: "G" });
        expect(consonants.find((entry) => entry.character === "ฆ")).toEqual({
            character: "ฆ",
            codes: ["-.-"],
            madeOf: "ค",
        });
        expect(consonants.some((entry) => entry.character === "ฃ")).toBe(false);
        const tones = chartGroup("thai", "tones")!.entries as readonly ChartEntry[];
        expect(tones.find((entry) => entry.character === "๊")).toEqual({
            character: "๊",
            codes: ["--..."],
            sameAs: "7",
        });
        expect(tones.find((entry) => entry.character === "็")).toEqual({
            character: "็",
            codes: ["---.."],
            sameAs: "8",
        });
        const signs = chartGroup("thai", "signs")!.entries as readonly ChartEntry[];
        expect(signs.find((entry) => entry.character === "␣")).toEqual({ character: "␣", codes: [".--.--"] });
        const sentAs = chartGroup("thai", "sentAs")!.entries as readonly ChartEntry[];
        expect(sentAs.map((entry) => entry.character)).toEqual(["ฃ", "ฅ", "ๅ"]);
    });

    it("show a language's Latin letters, those sent by one of them, and its letters with no signal", () => {
        const german = chartGroup("german", "letters")!.entries as readonly ChartEntry[];
        expect(german).toEqual([
            { character: "Ä", codes: [".-.-"] },
            { character: "Ö", codes: ["---."] },
            { character: "Ü", codes: ["..--"] },
            { character: "CH", codes: ["----"] },
            { character: "Æ", codes: [".-.-"], madeOf: "Ä" },
            { character: "Ø", codes: ["---."], madeOf: "Ö" },
        ]);
        expect(chartGroup("german", "sentAs")!.entries).toEqual([
            { character: "ß", codes: ["...", "..."], madeOf: "SS" },
        ]);
        const polish = chartGroup("polish", "letters")!.entries as readonly ChartEntry[];
        expect(polish.find((entry) => entry.character === "Ę")).toEqual({
            character: "Ę",
            codes: ["..-.."],
            sameAs: "É",
        });
        expect(polish.find((entry) => entry.character === "É")).toEqual({
            character: "É",
            codes: ["..-.."],
            madeOf: "Ę",
        });
        expect(chartGroup("polish", "sentAs")).toBeUndefined();
        const turkish = chartGroup("turkish", "sentAs")!.entries as readonly ChartEntry[];
        expect(turkish.map((entry) => [entry.character, entry.madeOf])).toEqual([
            ["Ç", "C"],
            ["Ğ", "G"],
            ["ı", "I"],
        ]);
        expect(chartGroup("turkish", "letters")!.entries).toContainEqual({ character: "Ş", codes: ["----"] });
        expect(chartGroup("french", "letters")!.entries).toEqual([
            { character: "À", codes: [".--.-"] },
            { character: "Ç", codes: ["-.-.."] },
            { character: "É", codes: ["..-.."] },
            { character: "Ü", codes: ["..--"] },
            { character: "CH", codes: ["----"] },
            { character: "Â", codes: [".--.-"], madeOf: "À" },
            { character: "È", codes: ["..-.."], madeOf: "É" },
            { character: "Ê", codes: ["..-.."], madeOf: "É" },
        ]);
        const french = chartGroup("french", "sentAs")!.entries as readonly ChartEntry[];
        expect(french.map((entry) => [entry.character, entry.madeOf])).toEqual([
            ["Ë", "E"],
            ["Î", "I"],
            ["Ï", "I"],
            ["Ô", "O"],
            ["Œ", "OE"],
            ["Ù", "U"],
            ["Û", "U"],
            ["Ÿ", "Y"],
        ]);
    });

    it("show Vietnamese's letters and tone marks beside the plain letters the telegraph spelling writes them as", () => {
        const letters = chartGroup("vietnamese", "sentAs")!.entries as readonly ChartEntry[];
        expect(letters.map((entry) => [entry.character, entry.madeOf])).toEqual([
            ["Ă", "AW"],
            ["Â", "AA"],
            ["D", "Z"],
            ["Đ", "D"],
            ["Ê", "EE"],
            ["Ô", "OO"],
            ["Ơ", "OW"],
            ["Ư", "W"],
            ["ƯƠ", "WO"],
        ]);
        expect(letters[8]!.codes).toEqual([".--", "---"]);
        const tones = chartGroup("vietnamese", "tones")!.entries as readonly ChartEntry[];
        expect(tones.map((entry) => entry.madeOf).join("")).toBe("SFRXJ");
        expect(tones[0]).toEqual({ character: "\u0301", codes: ["..."], madeOf: "S" });
        expect(chartGroup("vietnamese", "letters")).toBeUndefined();
    });

    it("has a chart for every language", () => {
        for (const language of MORSE_LANGUAGE_IDS) expect(chartOf(language).length).toBeGreaterThan(0);
    });
});

describe("the sections", () => {
    function tool() {
        const sound = new FakeSound();
        const model = new ToolModel({
            sound,
            files: new FakeFiles(new Map()),
            downloads: new FakeDownloads(),
            microphone: new FakeMicrophone(),
            timers: new FakeTimers(),
            codebooks: new FakeCodebooks(),
        });
        let view: SectionView | undefined;
        model.section.subscribe((now) => (view = now));
        return { model, sound, view: () => view! };
    }

    it("opens the explanations on the language Morse is read back in, and goes back to translating", () => {
        const { model, view } = tool();
        expect(view().section).toBe("translate");
        model.boxes.editText("모스");
        model.chooseSection("explain");
        expect(view()).toMatchObject({ section: "explain", page: "korean" });
        model.explain("international");
        expect(view().page).toBe("international");
        model.chooseSection("translate");
        expect(view().section).toBe("translate");
    });

    it("counts each asking for a page, the one shown too", () => {
        const { model, view } = tool();
        model.explain("korean");
        const first = view().asked;
        model.explain("korean");
        expect(view().asked).toBe(first + 1);
    });

    it("stops playing when translating is left", () => {
        const { model, sound } = tool();
        model.boxes.editText("e");
        expect(model.play()).toBe("playing");
        model.chooseSection("explain");
        expect(sound.played[0]!.stopped).toBe(true);
    });
});
