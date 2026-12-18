// Which language the translator speaks: the page's declared language before the browser's, the codes pages and browsers
// write turned into the blog's, the direction and digits of each, and the translator following the page as it changes.

import { describe, expect, it } from "vitest";
import {
    intlLocale,
    isRightToLeft,
    localeOf,
    LOCALES,
    morseLanguageOf,
    pickLocale,
    ToolModel,
    type LanguageSource,
    type Locale,
    type PageReading,
} from "$presentation";
import { FakeCodebooks, FakeDownloads, FakeFiles, FakeMicrophone, FakeSound, FakeTimers } from "../support/fakes";

describe("localeOf", () => {
    it("takes each of the blog's codes as it is", () => {
        for (const locale of LOCALES) expect(localeOf(locale)).toBe(locale);
    });

    it("maps the codes pages and browsers write", () => {
        expect(localeOf("ko-KR")).toBe("ko");
        expect(localeOf("zh-TW")).toBe("zh-hant");
        expect(localeOf("zh-HK")).toBe("zh-hant");
        expect(localeOf("zh-Hant-TW")).toBe("zh-hant");
        expect(localeOf("zh-Hans")).toBe("zh-hans");
        expect(localeOf("zh-CN")).toBe("zh-hans");
        expect(localeOf("zh")).toBe("zh-hans");
        expect(localeOf("pt-BR")).toBe("pt-br");
        expect(localeOf("pt_BR")).toBe("pt-br");
        expect(localeOf("pt-PT")).toBe("pt");
        expect(localeOf("es-MX")).toBe("es-419");
        expect(localeOf("es-419")).toBe("es-419");
        expect(localeOf("es-ES")).toBe("es");
        expect(localeOf("in")).toBe("id");
        expect(localeOf(" EN-us ")).toBe("en");
    });

    it("knows no other language", () => {
        expect(localeOf("he")).toBeNull();
        expect(localeOf("")).toBeNull();
    });
});

describe("pickLocale", () => {
    const reading = (declared: string | null, browser: string[] = []): PageReading => ({ declared, browser });

    it("speaks the language the page declares, and does not look at the browser's then", () => {
        expect(pickLocale(reading("ja", ["ko"]))).toBe("ja");
        expect(pickLocale(reading("he", ["ko"]))).toBe("en");
        expect(pickLocale(reading("", ["ko"]))).toBe("en");
    });

    it("takes the first of the browser's languages it speaks when nothing is declared, else English", () => {
        expect(pickLocale(reading(null, ["he", "pt-BR", "ko"]))).toBe("pt-br");
        expect(pickLocale(reading(null, ["he"]))).toBe("en");
        expect(pickLocale(reading(null))).toBe("en");
    });
});

describe("each language", () => {
    it("is written right to left in Arabic alone", () => {
        expect(LOCALES.filter(isRightToLeft)).toEqual(["ar"]);
    });

    it("is given to Intl with its script or region, and the digits 0–9", () => {
        expect(intlLocale("zh-hans")).toBe("zh-Hans-u-nu-latn");
        expect(intlLocale("zh-hant")).toBe("zh-Hant-u-nu-latn");
        expect(intlLocale("pt-br")).toBe("pt-BR-u-nu-latn");
        expect(intlLocale("pt")).toBe("pt-PT-u-nu-latn");
        expect(intlLocale("ko")).toBe("ko-u-nu-latn");
        for (const locale of LOCALES)
            expect(new Intl.NumberFormat(intlLocale(locale)).format(7078)).toMatch(/^7\D?078$/);
    });
});

describe("followPage", () => {
    class Page implements LanguageSource {
        reading: PageReading = { declared: "ko", browser: [] };
        #heard: ((reading: PageReading) => void) | null = null;
        stopped = false;
        read(): PageReading {
            return this.reading;
        }
        watch(run: (reading: PageReading) => void): () => void {
            this.#heard = run;
            return () => (this.stopped = true);
        }
        change(declared: string): void {
            this.reading = { declared, browser: [] };
            this.#heard?.(this.reading);
        }
    }

    const tool = () =>
        new ToolModel({
            sound: new FakeSound(),
            files: new FakeFiles(new Map()),
            downloads: new FakeDownloads(),
            microphone: new FakeMicrophone(),
            timers: new FakeTimers(),
            codebooks: new FakeCodebooks(),
        });

    it("speaks the page's language at first and as it changes, and reads Morse in it while nothing is written", () => {
        const translator = tool();
        const page = new Page();
        const shown: Locale[] = [];
        const stop = translator.followPage(page, (locale) => shown.push(locale));
        expect(shown).toEqual(["ko"]);
        expect(translator.boxes.view.language).toBe(morseLanguageOf("ko"));
        page.change("ja-JP");
        expect(shown).toEqual(["ko", "ja"]);
        expect(translator.boxes.view.language).toBe("japanese");
        stop();
        expect(page.stopped).toBe(true);
    });

    it("keeps the Morse code language once something is written", () => {
        const translator = tool();
        const page = new Page();
        const shown: Locale[] = [];
        translator.followPage(page, (locale) => shown.push(locale));
        translator.boxes.editText("안녕");
        page.change("ru");
        expect(shown.at(-1)).toBe("ru");
        expect(translator.boxes.view.language).toBe("korean");
    });
});
