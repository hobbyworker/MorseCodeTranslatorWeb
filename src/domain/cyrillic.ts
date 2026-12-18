// Cyrillic in Morse — the Russian letters. The signals are the table of the USSR Ministry of Civil Aviation's guide to
// international aeronautical telecommunication (Методические указания по вопросам международной авиационной
// электросвязи, 1974, Appendix 4), which writes each Russian letter beside the Latin letter with its signal: thirty-one
// letters. Ъ, which it lacks, has the signal the US War Department's TM 11-459 (1943) gives it; Ё, which neither has,
// is sent as Е. Letters are kept in capitals, as the table writes them.

import type { Code } from "./code-table";

/** The Russian letters of the table and their signals, in alphabetical order, with Ъ. */
export const CYRILLIC: ReadonlyMap<string, Code> = new Map([
    ["А", ".-"],
    ["Б", "-..."],
    ["В", ".--"],
    ["Г", "--."],
    ["Д", "-.."],
    ["Е", "."],
    ["Ж", "...-"],
    ["З", "--.."],
    ["И", ".."],
    ["Й", ".---"],
    ["К", "-.-"],
    ["Л", ".-.."],
    ["М", "--"],
    ["Н", "-."],
    ["О", "---"],
    ["П", ".--."],
    ["Р", ".-."],
    ["С", "..."],
    ["Т", "-"],
    ["У", "..-"],
    ["Ф", "..-."],
    ["Х", "...."],
    ["Ц", "-.-."],
    ["Ч", "---."],
    ["Ш", "----"],
    ["Щ", "--.-"],
    ["Ъ", ".--.-."],
    ["Ы", "-.--"],
    ["Ь", "-..-"],
    ["Э", "..-.."],
    ["Ю", "..--"],
    ["Я", ".-.-"],
]);

/** A letter with no signal of its own, and the letter it is sent as. */
export const SENT_AS: ReadonlyMap<string, string> = new Map([["Ё", "Е"]]);

/** `character` as a letter of the table — in capitals, Ё as Е; undefined when the table has no such letter. */
export function spellCyrillic(character: string): string | undefined {
    const capital = character.toUpperCase();
    const letter = SENT_AS.get(capital) ?? capital;
    return CYRILLIC.has(letter) ? letter : undefined;
}
