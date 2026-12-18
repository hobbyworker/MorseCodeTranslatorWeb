// The Chinese telegraph codebooks' tables: a chunk of their own, fetched the first time they are asked for — some
// thousands of characters that most pages never send.

import type { CodebookTables } from "$domain";

export class BundledCodebooks {
    #tables: Promise<CodebookTables | null> | null = null;

    /** The tables, or null when the chunk cannot be fetched — asked for again then. Never rejects. */
    load(): Promise<CodebookTables | null> {
        return (this.#tables ??= import("./codebook-tables").then(
            (tables): CodebookTables => ({
                chineseSimplified: { rows: tables.SIMPLIFIED },
                chineseTraditional: { rows: tables.TRADITIONAL, alsoSent: tables.TRADITIONAL_PRINTED },
            }),
            () => {
                this.#tables = null;
                return null;
            },
        ));
    }
}
