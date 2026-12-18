// The explanations, in the language shown: a chunk for each language written so far, loaded the first time they are
// shown — translating never waits for them. A language not written yet, or a chunk that cannot be loaded, shows the
// English, marked as English, so it is read left to right even on a page written right to left.

import type { Locale } from "$presentation";
import type { Explanation } from "./explain/table";

/** Each language's explanations written so far, as a chunk of its own. */
const LOADERS: Readonly<Partial<Record<Locale, () => Promise<Explanation>>>> = {
    en: () => import("./explain/en").then((module) => module.en),
    ko: () => import("./explain/ko").then((module) => module.ko),
};

const FALLBACK: Locale = "en";

/** Explanations, and the language they are written in. */
export interface Shown {
    readonly language: Locale;
    readonly table: Explanation;
}

export class Explanations {
    /** The explanations shown; null until the first are there. */
    shown: Shown | null = $state.raw(null);
    #requested: Locale | null = null;

    /** Shows the explanations in `language` — English where it is not written or cannot be loaded. */
    async show(language: Locale): Promise<void> {
        this.#requested = language;
        if (this.shown !== null && this.shown.language === (LOADERS[language] ? language : FALLBACK)) return;
        const shown = await shownIn(language);
        // A newer choice may have come while this one loaded.
        if (this.#requested !== language || shown === null) return;
        this.shown = shown;
    }
}

async function shownIn(language: Locale): Promise<Shown | null> {
    const load = LOADERS[language];
    if (load === undefined) return language === FALLBACK ? null : shownIn(FALLBACK);
    try {
        return { language, table: await load() };
    } catch {
        // The chunk did not load (the network, a page that moved the files): the English, or nothing yet.
        return language === FALLBACK ? null : shownIn(FALLBACK);
    }
}
