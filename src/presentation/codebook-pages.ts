// A Chinese telegraph codebook as the explanations draw it: folded away a thousand numbers at a time; each hundred the
// page the book prints — ten rows of ten, a row named by the first three figures of its numbers and a column by the
// last one; each cell the character it is read as, or nothing where the book has none.

import { cellCharacter, cellNumber, type CodebookTable } from "$domain";

/** A row of a hundred: the first three figures of its numbers, and its ten cells — null where the book has none. */
export interface BookRow {
    readonly figures: string;
    readonly cells: readonly (string | null)[];
}

/** A hundred numbers, as the book prints them on a page. */
export interface BookHundred {
    readonly hundred: number;
    readonly rows: readonly BookRow[];
}

/** A thousand numbers, folded away under the first and last of them. */
export interface BookThousand {
    readonly first: string;
    readonly last: string;
    readonly hundreds: readonly BookHundred[];
}

/** The last figure of the numbers in each column. */
export const BOOK_COLUMNS: readonly number[] = [...Array(10).keys()];

/** `table` by thousands, hundreds and rows of ten. */
export function bookThousands(table: CodebookTable): BookThousand[] {
    const rows = table.rows;
    return Array.from({ length: Math.ceil(rows.length / 10) }, (_, thousand) => {
        const hundreds = rows.slice(thousand * 10, thousand * 10 + 10).map((row, at): BookHundred => {
            const hundred = thousand * 10 + at;
            const cells = [...row];
            return {
                hundred,
                rows: Array.from({ length: 10 }, (_, ten) => ({
                    figures: cellNumber(hundred, ten * 10).slice(0, 3),
                    cells: cells.slice(ten * 10, ten * 10 + 10).map(cellCharacter),
                })),
            };
        });
        const first = hundreds[0]!.hundred;
        const last = hundreds.at(-1)!.hundred;
        return { first: cellNumber(first, 0), last: cellNumber(last, 99), hundreds };
    });
}
