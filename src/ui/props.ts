// What the translator element gives the interface besides the models and the words: the parts a build of its own adds.

import type { Component } from "svelte";
import type { Locale } from "$presentation";

/** What a build's part is given: the language the translator is showing. */
export interface PartProps {
    language: Locale;
}

/** A component drawn at the end of the translator's top row: a round button, say, and what it opens. */
export type AppButtonRowItem = Component<PartProps>;

/** A component drawn at the bottom of the translator, in its colours (the `--mct-*` properties). */
export type AppFooter = Component<PartProps>;
