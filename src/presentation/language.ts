// Which language the translator speaks: one of the blog's — the language the page around it says it is in, and only
// when no element says one, the browser's; else English. Codes come in three systems — the blog's paths (`zh-hans`,
// `pt-br`, `es-419`), pages' `lang` (`pt-BR`, `zh-Hant-TW`), and Intl's (`zh-Hans`) — and each turn between them is one
// function here. Which language Morse is read back in starts from it — `morseLanguageOf`.

import type { MorseLanguageId } from "$domain";

/** The languages the translator speaks, as the blog's paths write them. */
export const LOCALES = [
    "en",
    "ko",
    "ja",
    "zh-hans",
    "zh-hant",
    "id",
    "es",
    "es-419",
    "fr",
    "pt",
    "pt-br",
    "vi",
    "de",
    "it",
    "pl",
    "ru",
    "th",
    "ar",
    "nl",
    "sv",
    "tr",
    "hi",
] as const;

export type Locale = (typeof LOCALES)[number];

/** What the page says of its language. */
export interface PageReading {
    /** The `lang` of the element or its nearest ancestor with one, as written; "" says it is unknown. Null: none. */
    readonly declared: string | null;
    /** The browser's languages, most wanted first. */
    readonly browser: readonly string[];
}

/** The regions CLDR puts under Latin American Spanish (es-419). */
const LATIN_AMERICA: ReadonlySet<string> = new Set([
    "419",
    "ar",
    "bo",
    "br",
    "bz",
    "cl",
    "co",
    "cr",
    "cu",
    "do",
    "ec",
    "gt",
    "hn",
    "mx",
    "ni",
    "pa",
    "pe",
    "pr",
    "py",
    "sv",
    "us",
    "uy",
    "ve",
]);

/** The locale to speak on a page that reads so. */
export function pickLocale(reading: PageReading): Locale {
    if (reading.declared !== null) return localeOf(reading.declared) ?? "en";
    for (const code of reading.browser) {
        const locale = localeOf(code);
        if (locale) return locale;
    }
    return "en";
}

/** One of the locales for a code as pages and browsers write it — `ko`, `ko-KR`, `zh-Hant-TW`, `pt_BR` — or null. */
export function localeOf(code: string): Locale | null {
    const [base = "", ...rest] = code.trim().toLowerCase().replace(/_/g, "-").split("-");
    const script = rest.find((subtag) => subtag.length === 4);
    const region = rest.find((subtag) => subtag.length === 2 || /^\d{3}$/.test(subtag));
    switch (base) {
        case "zh":
            if (script) return script === "hant" ? "zh-hant" : "zh-hans";
            return region === "tw" || region === "hk" || region === "mo" ? "zh-hant" : "zh-hans";
        case "es":
            return region && LATIN_AMERICA.has(region) ? "es-419" : "es";
        case "pt":
            return region === "br" ? "pt-br" : "pt";
        case "in":
            return "id";
        default:
            return LOCALES.find((locale) => locale === base) ?? null;
    }
}

/** Whether `locale` is written right to left. */
export function isRightToLeft(locale: Locale): boolean {
    return locale === "ar";
}

/** `locale` as Intl and the glossary write it, its digits 0–9 in every language. */
export function intlLocale(locale: Locale): string {
    const tag =
        locale === "zh-hans"
            ? "zh-Hans"
            : locale === "zh-hant"
              ? "zh-Hant"
              : locale === "pt-br"
                ? "pt-BR"
                : locale === "pt"
                  ? "pt-PT"
                  : locale;
    return `${tag}-u-nu-latn`;
}

/** The language Morse is read back in on a page in `locale`: its own, when there is a code for it; else the International. */
export function morseLanguageOf(locale: Locale): MorseLanguageId {
    if (locale === "ko") return "korean";
    if (locale === "ja") return "japanese";
    if (locale === "zh-hans") return "chineseSimplified";
    if (locale === "zh-hant") return "chineseTraditional";
    if (locale === "ru") return "russian";
    if (locale === "ar") return "arabic";
    if (locale === "th") return "thai";
    if (locale === "es" || locale === "es-419") return "spanish";
    if (locale === "fr") return "french";
    if (locale === "pt" || locale === "pt-br") return "portuguese";
    if (locale === "de") return "german";
    if (locale === "pl") return "polish";
    if (locale === "nl") return "dutch";
    if (locale === "sv") return "swedish";
    if (locale === "tr") return "turkish";
    if (locale === "vi") return "vietnamese";
    return "international";
}
