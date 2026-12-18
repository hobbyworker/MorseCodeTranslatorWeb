// Thai in Morse: the Royal Thai Navy's handbook of naval communication procedures (2012), 203.2 "สัญญาณมอร์สไทย" — the
// Thai Morse in official use since 1 November 1912. The table gives a signal to each consonant, vowel sign, tone mark and
// sign; letters in one of its cells share a signal and are read back as the first of them. Three of its cells are another
// signal in both other prints of the table — the Royal Thai Air Force's textbook of communication practice (2024) and
// the table in the Thai Junior Encyclopedia (volume 7) — and are theirs here: ็ is the figure 8's signal, where the
// handbook gives it แ's, and ๆ and ฯลฯ are the other way round. ั้ and ฯลฯ have signals of their own and are sent as one.
// Where Thai words are apart, the table's space is sent; figures are the International ones. A letter the table lacks —
// ฃ ฅ, no longer written, and the ๅ of ฤๅ — is sent as the letter of its sound, and ฤา as ฤ and า, so that it reads back.

import type { Code } from "./code-table";

/** The table's letters and signs and their signals, in its order: consonants, vowels, tone marks, signs. */
export const THAI: ReadonlyMap<string, Code> = new Map([
    // 2.1 ตัวอักษร
    ["ก", "--."],
    ["ข", "-.-."],
    ["ค", "-.-"],
    ["ง", "-.--."],
    ["จ", "-..-."],
    ["ฉ", "----"],
    ["ช", "-..-"],
    ["ซ", "--.."],
    ["ญ", ".---"],
    ["ด", "-.."],
    ["ต", "-"],
    ["ถ", "-.-.."],
    ["ท", "-..--"],
    ["น", "-."],
    ["บ", "-..."],
    ["ป", ".--."],
    ["ผ", "--.-"],
    ["ฝ", "-.-.-"],
    ["พ", ".--.."],
    ["ฟ", "..-."],
    ["ม", "--"],
    ["ย", "-.--"],
    ["ร", ".-."],
    ["ล", ".-.."],
    ["ว", ".--"],
    ["ส", "..."],
    ["ห", "...."],
    ["อ", "-...-"],
    ["ฮ", "--.--"],
    ["ฤ", ".-.--"],
    // 2.2 สระ
    ["ะ", ".-..."],
    ["า", ".-"],
    ["ิ", "..-.."],
    ["ี", ".."],
    ["ึ", "..--."],
    ["ื", "..--"],
    ["ุ", "..-.-"],
    ["ู", "---."],
    ["เ", "."],
    ["แ", ".-.-"],
    ["ใ", ".-..-"],
    ["โ", "---"],
    ["ำ", "...-."],
    ["ั", ".--.-"],
    // 2.3 วรรณยุกต์
    ["่", "..-"],
    ["้", "...-"],
    ["๊", "--..."],
    ["๋", ".-.-."],
    ["ั้", ".---."],
    ["็", "---.."],
    // 2.4 เครื่องหมายต่าง ๆ
    ["์", "--..-"],
    ["ๆ", "---.-"],
    ["ฯ", "--.-."],
    ["ฯลฯ", "-.---"],
]);

/** The table's เว้นวรรค: sent where Thai words are apart (2.8.2). */
export const THAI_SPACE: Code = ".--.--";

/** The space as the Air Force's textbook prints it, one signal apart from the handbook's: read as a space too, not sent. */
export const THAI_SPACE_ALSO: Code = ".-..--";

/** The letters the table gives the signal of the first letter in their cell, and that letter. */
export const THAI_SHARED: ReadonlyMap<string, string> = new Map([
    ["ฆ", "ค"],
    ["ฌ", "ช"],
    ["ฎ", "ด"],
    ["ฏ", "ต"],
    ["ฐ", "ถ"],
    ["ฑ", "ท"],
    ["ฒ", "ท"],
    ["ธ", "ท"],
    ["ณ", "น"],
    ["ภ", "พ"],
    ["ฬ", "ล"],
    ["ศ", "ส"],
    ["ษ", "ส"],
    ["ฦ", "ฤ"],
    ["ไ", "ใ"],
]);

/** The letters the table lacks, and the letter of their sound each is sent as. */
export const THAI_SENT_AS: ReadonlyMap<string, string> = new Map([
    ["ฃ", "ข"],
    ["ฅ", "ค"],
    ["ๅ", "า"],
]);

/** The Thai figures ๐ … ๙, by the figure each is. */
export const THAI_FIGURES: readonly string[] = [..."๐๑๒๓๔๕๖๗๘๙"];

/** The figure (0 … 9) a Thai figure is; undefined for any other character. */
export function thaiFigure(character: string): string | undefined {
    const index = THAI_FIGURES.indexOf(character);
    return index < 0 ? undefined : String(index);
}

/** What is written as more than one character and sent as one signal — ำ written as its two parts is ำ. */
export const THAI_SEQUENCES: readonly string[] = ["ฯลฯ", "ั้", "ํา"];

/** The consonants, as they read back. */
const CONSONANTS: readonly string[] = [...THAI.keys()].slice(0, [...THAI.keys()].indexOf("ฮ") + 1);

/**
 * The marks whose signals are figures' — ๊ the 7's, ็ the 8's — and the letters each is written over, as they read
 * back: ๊ a consonant or a vowel above or below one, ็ a consonant.
 */
export const THAI_MARKS_OVER: ReadonlyMap<string, ReadonlySet<string>> = new Map([
    ["๊", new Set([...CONSONANTS, ..."ัิีึืุู"])],
    ["็", new Set(CONSONANTS)],
]);

/** `unit` — a character, or one of the sequences — as the table's letters; undefined when it is no Thai the table sends. */
export function spellThai(unit: string): readonly string[] | undefined {
    if (unit === "ํา") return ["ำ"];
    const letter = THAI_SHARED.get(unit) ?? THAI_SENT_AS.get(unit) ?? unit;
    return THAI.has(letter) ? [letter] : undefined;
}
