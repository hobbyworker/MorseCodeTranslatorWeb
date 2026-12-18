// The words one translator shows: its language, and the table for it. English is in the module; Korean is a chunk
// beside it, loaded when it is chosen — and nothing is drawn until the first table is there, so English does not flash
// before the page's language. The other languages are not written yet: they show English until they are.

import { intlLocale, isRightToLeft, type Locale } from "$presentation";
import { fill } from "./format";
import { en, type Words as Table } from "./words/en";

/** Each language written so far but English, as a chunk of its own. */
const LOADERS: Readonly<Partial<Record<Exclude<Locale, "en">, () => Promise<Table>>>> = {
    ko: () => import("./words/ko").then((module) => module.ko),
};

export type WordKey = keyof Table;

export class Words {
    language: Locale = $state("en");
    /** The first table is there: the translator can be drawn. */
    ready = $state(false);
    #table: Table = $state.raw(en);
    #requested: Locale | null = null;

    /** The language's code for Intl, with digits 0–9. */
    readonly locale = $derived(intlLocale(this.language));
    readonly rightToLeft = $derived(isRightToLeft(this.language));

    /** Shows the words in `language` — English where its table is not written or cannot be loaded. */
    async show(language: Locale): Promise<void> {
        this.#requested = language;
        if (this.ready && language === this.language) return;
        const table = await tableOf(language);
        // A newer choice may have come while this one loaded.
        if (this.#requested !== language) return;
        this.#table = table;
        this.language = language;
        this.ready = true;
    }

    /** `value` written with the language's digits grouping. */
    number(value: number): string {
        return new Intl.NumberFormat(this.locale).format(value);
    }

    /** The words of `key`, its placeholders filled. */
    t(key: WordKey, values?: Readonly<Record<string, string | number>>): string {
        return fill(this.#table[key], values);
    }
}

async function tableOf(language: Locale): Promise<Table> {
    const load = language === "en" ? undefined : LOADERS[language];
    if (load === undefined) return en;
    try {
        return await load();
    } catch {
        // The chunk did not load (the network, a page that moved the files): English rather than nothing.
        return en;
    }
}
