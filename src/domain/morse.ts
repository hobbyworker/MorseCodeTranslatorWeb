// Text into Morse and back, and Morse written out. A letter's signal is its dots and dashes run together; letters are a
// space apart, syllables of Hangul two spaces apart, words " / " apart, and a line break stays a line break. How a dot
// and a dash are drawn is the notation's. Morse read back may be written any of the ways people write it: dots as . · •,
// dashes as - − – — _, words apart by / or | or three spaces or more. Where mixed text turns between a language's own
// characters and the International ones, the language's shift goes in as letters of their own, and turns the reading.
// A language that sends a space as a signal (Thai) sends it in place of a word's gap where it is read in its own table.
// A Han character's number, in a language of the Chinese telegraph code, is a word of its own; a word of four figures
// is read back as the book's character, which stands next to what is beside it.

import { FIGURES, READINGS, type Code } from "./code-table";
import type { Codebook } from "./codebook";
import { asSent, MORSE_LANGUAGES, readingOf, Sending, turned, unitsOf, type MorseLanguage } from "./languages";

/** How a dot and a dash are drawn. */
export interface Notation {
    readonly dot: string;
    readonly dash: string;
}

/** The ways of drawing a dot and a dash the page offers: the keyboard's . and -, or the middle dot and the minus sign. */
export const NOTATIONS = {
    keyboard: { dot: ".", dash: "-" },
    symbols: { dot: "·", dash: "−" },
} as const satisfies Readonly<Record<string, Notation>>;

export type NotationId = keyof typeof NOTATIONS;

/** What is read as a dot, and as a dash. */
const DOTS = ".·•∙⋅";
const DASHES = "-−–—_‒";
/** What parts words: / or |, or three spaces or more; and syllables: two spaces. */
const WORD_GAP = /\s*[/|]\s*|[ \t\u00A0]{3,}/;
const SYLLABLE_GAP = /[ \t\u00A0]{2}/;

const isDot = (character: string) => character.length === 1 && DOTS.includes(character);
const isDash = (character: string) => character.length === 1 && DASHES.includes(character);
const isSignal = (character: string) => isDot(character) || isDash(character);

/** A group of a line: a letter's signal, or something written there that is no signal. */
export type Group = { readonly code: Code } | { readonly other: string };

/** A word of Morse: its syllables, each its groups. Morse with no syllables written has one syllable a word. */
export type MorseWord = readonly (readonly Group[])[];

/** A line of Morse: its words. */
export type MorseLine = readonly MorseWord[];

/** `code` drawn in `notation`. */
export function notate(code: Code, notation: Notation): string {
    let drawn = "";
    for (const signal of code) drawn += signal === "." ? notation.dot : notation.dash;
    return drawn;
}

/** `morse` with every dot and dash drawn in `notation`, the rest as it is. */
export function renotate(morse: string, notation: Notation): string {
    let drawn = "";
    for (const character of morse)
        drawn += isDot(character) ? notation.dot : isDash(character) ? notation.dash : character;
    return drawn;
}

/** The lines of `morse`, however it is written. */
export function parseMorse(morse: string): readonly MorseLine[] {
    return morse.split(/\r?\n/).map((line) => {
        let spelled = "";
        for (const character of line) spelled += isDot(character) ? "." : isDash(character) ? "-" : character;
        return spelled
            .split(WORD_GAP)
            .map((word) =>
                word
                    .trim()
                    .split(SYLLABLE_GAP)
                    .map((syllable) =>
                        syllable
                            .split(/\s+/)
                            .filter((group) => group !== "")
                            .map((group): Group => (/^[.-]+$/.test(group) ? { code: group } : { other: group })),
                    )
                    .filter((syllable) => syllable.length > 0),
            )
            .filter((word) => word.length > 0);
    });
}

/** Text turned into Morse, and how many of its characters have no signal. */
export interface Encoded {
    readonly morse: string;
    readonly unknown: number;
}

/**
 * `text` in Morse drawn in `notation`, each character by the table that has it — a syllable of Hangul as its letters, set
 * apart by a syllable's gap — and `language`'s shift where the text turns between its characters and the International
 * ones; written out first as `language` spells it to be sent, where it does (Vietnamese). A character no table has a signal for is written as `unknownMark`. Spaces part words, however many — by the
 * language's space where its own table is being sent and it has one; a line break stays.
 */
export function encode(
    text: string,
    notation: Notation,
    unknownMark: string,
    language: MorseLanguage = MORSE_LANGUAGES.international,
): Encoded {
    let unknown = 0;
    const sending = new Sending(language);
    const notated = (codes: readonly Code[]) => codes.map((code) => notate(code, notation)).join(" ");
    const morse = asSent(text, language)
        .split(/\r?\n/)
        .map((line) => {
            let writtenLine = "";
            for (const word of line.split(/\s+/).filter((part) => part !== "")) {
                const space = sending.gap();
                let written = "";
                let lastSyllable = false;
                let lastApart = false;
                for (const unit of unitsOf(word)) {
                    const step = sending.next(unit);
                    if (step.spelling?.codes.length === 0) continue;
                    if (step.spelling === undefined) unknown += 1;
                    if (step.shift !== undefined) {
                        if (written !== "") written += lastSyllable ? "  " : " ";
                        written += notated(step.shift);
                        lastSyllable = false;
                    }
                    const syllable = step.spelling?.syllable ?? false;
                    const apart = step.spelling?.apart ?? false;
                    if (written !== "") written += apart || lastApart ? " / " : syllable || lastSyllable ? "  " : " ";
                    written += step.spelling === undefined ? unknownMark : notated(step.spelling.codes);
                    lastSyllable = syllable;
                    lastApart = apart;
                }
                if (written === "") continue;
                if (writtenLine !== "") writtenLine += space === undefined ? " / " : ` ${notate(space, notation)} `;
                writtenLine += written;
            }
            return writtenLine;
        })
        .join("\n");
    return { morse, unknown };
}

/** Morse read back into text, and how many of its groups are no signal of the code. */
export interface Decoded {
    readonly text: string;
    readonly unknown: number;
}

/**
 * `morse`, however it is written, read as `language`'s text, letters in capitals; a group that is no signal of a character
 * is `unknownMark`. Letters the table joins are joined — a syllable's into it, a kana and the ゛ after it. The language's
 * shifts turn the reading to the International code and back; a signal is read by what was read before it in its word
 * where the table reads it so (Thai's ๊). A word of four figures is the character the language's codebook has at that
 * number, where it has a book and the book a character there.
 */
export function decode(morse: string, language: MorseLanguage, unknownMark: string): Decoded {
    let unknown = 0;
    let table = language;
    const readSyllable = (syllable: readonly Group[]): string => {
        let read = "";
        let letters: string[] = [];
        let joining = table.joining;
        const joinLetters = () => {
            if (joining !== undefined && letters.length > 0) read += joining.join(letters);
            letters = [];
        };
        const codes = syllable.map((group) => ("code" in group ? group.code : undefined));
        for (let at = 0; at < syllable.length;) {
            const turn = turned(language, table, codes, at);
            if (turn !== undefined) {
                joinLetters();
                table = turn.table;
                joining = table.joining;
                at += turn.length;
                continue;
            }
            const group = syllable[at]!;
            at += 1;
            const character = "code" in group ? readingOf(table, group.code, read.at(-1)) : undefined;
            if (character === undefined) unknown += 1;
            if (joining !== undefined && character !== undefined && joining.gathers(character)) {
                letters.push(character);
                continue;
            }
            joinLetters();
            read += character?.toUpperCase() ?? unknownMark;
        }
        joinLetters();
        return read;
    };
    const text = parseMorse(morse)
        .map((line) => {
            let read = "";
            let afterCharacter = false;
            line.forEach((word, index) => {
                const character = numbered(word, language.codebook);
                // A Han character stands next to what is beside it, as Chinese is written.
                if (index > 0 && character === undefined && !afterCharacter) read += " ";
                read += character ?? word.map(readSyllable).join("");
                afterCharacter = character !== undefined;
            });
            return read;
        })
        .join("\n");
    return { text, unknown };
}

/** The character `book` has at the number `word` is, when the word is four figures and nothing more. */
function numbered(word: MorseWord, book: Codebook | undefined): string | undefined {
    const groups = word.flat();
    if (book === undefined || groups.length !== 4) return undefined;
    let number = "";
    for (const group of groups) {
        const figure = "code" in group ? READINGS.get(group.code) : undefined;
        if (figure === undefined || !FIGURES.includes(figure)) return undefined;
        number += figure;
    }
    return book.characters.get(number);
}

/** The table the end of `morse` is read in: `language`'s own, or the International after its shifts turn to it. */
export function tableAtEnd(morse: string, language: MorseLanguage): MorseLanguage {
    let table = language;
    for (const line of parseMorse(morse))
        for (const word of line)
            for (const syllable of word) {
                const codes = syllable.map((group) => ("code" in group ? group.code : undefined));
                for (let at = 0; at < codes.length;) {
                    const turn = turned(language, table, codes, at);
                    table = turn?.table ?? table;
                    at += turn?.length ?? 1;
                }
            }
    return table;
}

/** The signals of `language`'s shift from `from`, its own table or the International: to the other one. */
export function shiftSignals(language: MorseLanguage, from: MorseLanguage): readonly Code[] | undefined {
    const shift = language.shift;
    if (shift === undefined) return undefined;
    return from === language ? shift.toInternational : shift.toOwn;
}

/**
 * `morse` with `language`'s shift to the other table added after it, ready for the characters of that table: a syllable
 * ended before it, and a syllable's gap after it when the table turned to gathers syllables.
 */
export function addShift(morse: string, language: MorseLanguage, notation: Notation): string {
    const from = tableAtEnd(morse, language);
    const signals = shiftSignals(language, from);
    if (signals === undefined) return morse;
    const shifted = signals.reduce(
        (added, code) => addLetter(added, code, notation),
        from.syllables ? endSyllable(morse) : morse,
    );
    return turned(language, from, signals, 0)?.table.syllables ? `${shifted} ` : shifted;
}

/** The signals of a key: a dot or a dash. */
export type Signal = "dot" | "dash";

/** `morse` with `signal` keyed after it, in the letter it ends with. */
export function addSignal(morse: string, signal: Signal, notation: Notation): string {
    return gapBefore(morse, true) + (signal === "dot" ? notation.dot : notation.dash);
}

/** `morse` with the letter it ends with ended — a space after it; as it is when it ends with no letter. */
export function endLetter(morse: string): string {
    return isSignal(morse.at(-1) ?? "") ? `${morse} ` : morse;
}

/**
 * `morse` with the syllable it ends with ended — two spaces after its last letter; as it is when it ends with no
 * letter, or a syllable or a word already ended.
 */
export function endSyllable(morse: string): string {
    if (isSignal(morse.at(-1) ?? "")) return `${morse}  `;
    return /[^\s/|] $/.test(morse) ? `${morse} ` : morse;
}

/** `morse` with the word it ends with ended — " / " after it; as it is when it ends with no word. */
export function endWord(morse: string): string {
    const trimmed = morse.replace(/[ \t]+$/, "");
    if (trimmed === "" || /[/|\n]$/.test(trimmed)) return morse;
    return `${trimmed} / `;
}

/** `morse` with the letter `code` added after it, a letter of its own, and the space that ends it. */
export function addLetter(morse: string, code: Code, notation: Notation): string {
    return `${gapBefore(morse, false)}${notate(code, notation)} `;
}

/** What a removal takes away: the last dot or dash, or the last letter. */
export type Removal = "signal" | "letter";

/**
 * `morse` with its end taken back. A gap at the end goes first: by signal, back to the letter before it; by letter, back
 * to the space after that letter. Then a signal takes one dot or dash, and a letter all of the last letter.
 */
export function removeLast(morse: string, by: Removal): string {
    const trimmed = morse.replace(/[ \t]+$/, "");
    if (trimmed.endsWith("\n")) return trimmed.slice(0, -1);
    if (/[/|]$/.test(trimmed)) {
        const before = trimmed.slice(0, -1).replace(/[ \t]+$/, "");
        return by === "letter" && before !== "" ? `${before} ` : before;
    }
    if (trimmed !== morse && by === "signal") return trimmed;
    if (by === "signal") return trimmed.slice(0, -1);
    return trimmed.replace(/[^\s/|]+$/, "");
}

/**
 * `morse` ready for what comes next: a space after something that is not a signal (a mark, an unknown group), and, for a
 * letter of its own (`inLetter` false), after a signal too.
 */
function gapBefore(morse: string, inLetter: boolean): string {
    const last = morse.at(-1);
    if (last === undefined || /\s/.test(last)) return morse;
    if (inLetter && isSignal(last)) return morse;
    return `${morse} `;
}
