// What the explanations in one language hold: a page for each language Morse is read back in — what its table rests
// on, and why the translator sends and reads it as it does — with the charts of its signals and the sources, and the
// words the charts are drawn with. The Korean is the draft; English is made from it. A source is a published standard,
// a law, or a document an organisation put out: never a wiki anyone can edit.

import type { ChartGroupId, MorseLanguageId, SignalId } from "$presentation";

/**
 * A part of a page: a heading, a paragraph, a list, a group of the language's chart, the language's codebook, or the
 * sources. In a heading, a paragraph or a list, text between backticks is code; a code of two or more dots and dashes
 * is a signal, drawn as the Morse box draws it.
 */
export type Block =
    | { readonly h: string }
    | { readonly p: string }
    | { readonly list: readonly string[] }
    | { readonly chart: ChartGroupId }
    | { readonly codebook: true }
    | { readonly sources: readonly Source[] };

/** A document a page rests on. */
export interface Source {
    readonly title: string;
    /** Who put it out, and when. */
    readonly by: string;
    readonly url: string;
    /** What in it the page rests on. */
    readonly note: string;
}

export interface Page {
    readonly title: string;
    /** Under the title in the list of pages. */
    readonly summary: string;
    readonly blocks: readonly Block[];
}

export interface Explanation {
    /** The list of pages, for a screen reader. */
    readonly list: string;
    readonly pages: Readonly<Record<MorseLanguageId, Page>>;
    /** The name of each group of a chart. */
    readonly groups: Readonly<Record<ChartGroupId, string>>;
    /** The name of each operating signal. */
    readonly signals: Readonly<Record<SignalId, string>>;
    /** Read out before a character's signal, the International character with the same signal, and the letters sent. */
    readonly code: string;
    readonly sameAs: string;
    readonly madeOf: string;
}
