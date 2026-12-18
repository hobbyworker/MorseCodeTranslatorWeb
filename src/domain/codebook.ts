// The Chinese telegraph code: a Han character goes as the four figures of its number in a codebook — 0000 to 9999 —
// the figures in the International code, the four of them a word of their own. Two books are read here: 标准电码本
// (修订本, 1983), whose cells hold simplified forms, and 電碼新編 (1976), whose cells hold traditional ones. A book is
// some thousands of characters long, so it is no part of what the translator starts with: it is handed in once it is
// at hand, as the rows it prints, a hundred characters each.

import { CHARACTERS, type Code } from "./code-table";

/** A codebook: its characters by their numbers. */
export interface Codebook {
    /** The four figures each character is sent as. */
    readonly numbers: ReadonlyMap<string, string>;
    /** The character each number is read as. */
    readonly characters: ReadonlyMap<string, string>;
}

/** A book as it is kept. */
export interface CodebookTable {
    /** A row a hundred: the characters of 0000 to 0099, then of 0100 to 0199, and so on — `EMPTY_CELL` where there is none. */
    readonly rows: readonly string[];
    /** The forms that go by another's number, and are read back as that one: each written before the form read. */
    readonly alsoSent?: readonly string[];
}

/** What stands in a row for a number the book has no character at. */
export const EMPTY_CELL = "〓";

/**
 * The character a cell is read as — a compatibility ideograph as the character it is a form of, composed as text is
 * before it is sent — or null for an empty cell.
 */
export function cellCharacter(cell: string): string | null {
    return cell === EMPTY_CELL ? null : cell.normalize("NFC");
}

/** The number of the cell `at` in the row of `hundred`: four figures. */
export function cellNumber(hundred: number, at: number): string {
    return String(hundred * 100 + at).padStart(4, "0");
}

/**
 * The book `table` holds. A cell with a compatibility ideograph — a form the book prints apart from the character it
 * is a form of, which has a cell too (况 at 0066 and at 0400) — is read as that character, composed as text is before
 * it is sent; the character goes by the number of its own cell.
 */
export function codebookOf(table: CodebookTable): Codebook {
    const numbers = new Map<string, string>();
    const characters = new Map<string, string>();
    table.rows.forEach((row, hundred) => {
        [...row].forEach((character, at) => {
            const read = cellCharacter(character);
            if (read === null) return;
            characters.set(cellNumber(hundred, at), read);
            if (read === character || !numbers.has(read)) numbers.set(read, cellNumber(hundred, at));
        });
    });
    for (const pair of table.alsoSent ?? []) {
        const [written, read] = [...pair];
        const number = read === undefined ? undefined : numbers.get(read);
        if (written !== undefined && number !== undefined && !numbers.has(written)) numbers.set(written, number);
    }
    return { numbers, characters };
}

/** The signals of `number`: its figures'. */
export function figureCodes(number: string): readonly Code[] {
    return [...number].map((figure) => CHARACTERS.get(figure)!);
}

/**
 * The marks Chinese is written with that the International code has a mark for, by that mark: the full stop, the
 * enumeration comma as a comma, and the corner brackets as quotation marks. The full-width marks (，：？（）) are the
 * marks they are written as.
 */
export const CHINESE_MARKS: ReadonlyMap<string, string> = new Map([
    ["。", "."],
    ["、", ","],
    ["「", '"'],
    ["」", '"'],
    ["『", '"'],
    ["』", '"'],
]);
