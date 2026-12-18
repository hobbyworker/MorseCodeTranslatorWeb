// The International Morse code of Recommendation ITU-R M.1677-1 (10/2009), Annex 1, Part I, 1.1: the written characters
// and their signals — and nothing the Recommendation does not have. A signal is written with "." for a dot and "-" for a
// dash, the code's own spelling; how a page shows it is the notation's (morse.ts).

/** A signal of the code: dots "." and dashes "-". */
export type Code = string;

/** The written characters of 1.1 and their signals, the letters in lower case as the Recommendation writes them. */
export const CHARACTERS: ReadonlyMap<string, Code> = new Map([
    // 1.1.1 Letters
    ["a", ".-"],
    ["b", "-..."],
    ["c", "-.-."],
    ["d", "-.."],
    ["e", "."],
    ["é", "..-.."],
    ["f", "..-."],
    ["g", "--."],
    ["h", "...."],
    ["i", ".."],
    ["j", ".---"],
    ["k", "-.-"],
    ["l", ".-.."],
    ["m", "--"],
    ["n", "-."],
    ["o", "---"],
    ["p", ".--."],
    ["q", "--.-"],
    ["r", ".-."],
    ["s", "..."],
    ["t", "-"],
    ["u", "..-"],
    ["v", "...-"],
    ["w", ".--"],
    ["x", "-..-"],
    ["y", "-.--"],
    ["z", "--.."],
    // 1.1.2 Figures
    ["1", ".----"],
    ["2", "..---"],
    ["3", "...--"],
    ["4", "....-"],
    ["5", "....."],
    ["6", "-...."],
    ["7", "--..."],
    ["8", "---.."],
    ["9", "----."],
    ["0", "-----"],
    // 1.1.3 Punctuation marks and miscellaneous signs
    [".", ".-.-.-"],
    [",", "--..--"],
    [":", "---..."],
    ["?", "..--.."],
    ["'", ".----."],
    ["-", "-....-"],
    ["/", "-..-."],
    ["(", "-.--."],
    [")", "-.--.-"],
    ['"', ".-..-."],
    ["=", "-...-"],
    ["+", ".-.-."],
    ["×", "-..-"],
    ["@", ".--.-."],
]);

/**
 * The same characters as the Recommendation prints them, or as its names call them: the apostrophe ’, the inverted
 * commas “ ”, and the hyphen it prints as – and names "hyphen or dash or subtraction sign".
 */
export const SAME_CHARACTERS: ReadonlyMap<string, string> = new Map([
    ["’", "'"],
    ["“", '"'],
    ["”", '"'],
    ["–", "-"],
    ["—", "-"],
    ["−", "-"],
]);

/** The signals of 1.1.3 that stand for no written character — the operating signals. */
export const SIGNALS = {
    understood: "...-.",
    error: "........",
    invitationToTransmit: "-.-",
    wait: ".-...",
    endOfWork: "...-.-",
    starting: "-.-.-",
} as const satisfies Readonly<Record<string, Code>>;

/**
 * The character each signal is read as. Two characters share a signal — × is sent as x (3.2.1) — and the letter is the one
 * read; the signal for an invitation to transmit is k's.
 */
export const READINGS: ReadonlyMap<Code, string> = new Map(
    [...CHARACTERS].filter(([character]) => character !== "×").map(([character, code]) => [code, character]),
);

/** The keys of a letter keyboard, by the Recommendation's groups. */
export const LETTERS: readonly string[] = [..."abcdefghijklmnopqrstuvwxyz"];
export const FIGURES: readonly string[] = [..."1234567890"];
export const MARKS: readonly string[] = [".", ",", ":", "?", "'", "-", "/", "(", ")", '"', "=", "+", "@"];
