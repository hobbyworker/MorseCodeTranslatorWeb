// The codebook as the explanations draw it: a thousand numbers to a fold, a hundred to a page of ten rows of ten, each
// row named by its numbers' first three figures, each cell what the number is read back as.

import { describe, expect, it } from "vitest";
import { codebookOf, EMPTY_CELL } from "$domain";
import { BOOK_COLUMNS, bookThousands } from "$presentation";
import { CODEBOOK_TABLES } from "../support/fakes";

describe("bookThousands", () => {
    // 2,500 numbers: the first cell of each hundred empty, then characters whose code points count up.
    const rows = Array.from({ length: 25 }, (_, hundred) =>
        [...Array(100).keys()]
            .map((at) => (at === 0 ? EMPTY_CELL : String.fromCodePoint(0x4e00 + hundred * 100 + at)))
            .join(""),
    );
    const thousands = bookThousands({ rows });

    it("folds a thousand numbers at a time, the last fold holding what is left", () => {
        expect(thousands.map((thousand) => [thousand.first, thousand.last, thousand.hundreds.length])).toEqual([
            ["0000", "0999", 10],
            ["1000", "1999", 10],
            ["2000", "2499", 5],
        ]);
    });

    it("draws each hundred as ten rows of ten, named by the first three figures, empty cells as nothing", () => {
        const hundred = thousands[1]!.hundreds[2]!;
        expect(hundred.hundred).toBe(12);
        expect(hundred.rows.map((row) => row.figures)).toEqual([
            "120",
            "121",
            "122",
            "123",
            "124",
            "125",
            "126",
            "127",
            "128",
            "129",
        ]);
        expect(hundred.rows.every((row) => row.cells.length === BOOK_COLUMNS.length)).toBe(true);
        expect(hundred.rows[0]!.cells[0]).toBeNull();
        expect(hundred.rows[3]!.cells[7]).toBe(String.fromCodePoint(0x4e00 + 1237));
    });

    it("shows in each cell the character its number reads back as, in both books", () => {
        for (const table of Object.values(CODEBOOK_TABLES)) {
            const book = codebookOf(table);
            for (const thousand of bookThousands(table))
                for (const hundred of thousand.hundreds)
                    hundred.rows.forEach((row) =>
                        row.cells.forEach((cell, column) =>
                            expect(cell ?? undefined).toBe(book.characters.get(`${row.figures}${column}`)),
                        ),
                    );
        }
    });
});
