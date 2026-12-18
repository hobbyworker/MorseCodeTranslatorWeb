// Arabic in Morse. No Arab state's or the ITU's table was found; the signals are the US War Department's TM 11-459
// (1943, Appendix VII, 3 "Arabic Morse characters"), the same, signal for signal, as the table QST printed that year from
// an Egyptian telegraph office (1936): the twenty-eight letters and the hamza ء. The table prints y, ī as ى; it is
// written ي. A letter the table lacks is sent as the letter it is written on — ة as ه, a hamza's seat (أ إ آ ؤ ئ) as the
// seat, ى as ي — short vowels and the tatweel are not sent, and Arabic-Indic figures and the Arabic comma and question
// mark are sent as the International ones.

import type { Code } from "./code-table";

/** The letters of the table and their signals, in its order. */
export const ARABIC: ReadonlyMap<string, Code> = new Map([
    ["ا", ".-"],
    ["ء", "."],
    ["ب", "-..."],
    ["ت", "-"],
    ["ث", "-.-."],
    ["ج", ".---"],
    ["ح", "...."],
    ["خ", "---"],
    ["د", "-.."],
    ["ذ", "--.."],
    ["ر", ".-."],
    ["ز", "---."],
    ["س", "..."],
    ["ش", "----"],
    ["ص", "-..-"],
    ["ض", "...-"],
    ["ط", "..-"],
    ["ظ", "-.--"],
    ["ع", ".-.-"],
    ["غ", "--."],
    ["ف", "..-."],
    ["ق", "--.-"],
    ["ك", "-.-"],
    ["ل", ".-.."],
    ["م", "--"],
    ["ن", "-."],
    ["ه", "..-.."],
    ["و", ".--"],
    ["ي", ".."],
]);

/** The letters the table lacks, and the letter each is sent as. */
export const ARABIC_SENT_AS: ReadonlyMap<string, string> = new Map([
    ["أ", "ا"],
    ["إ", "ا"],
    ["آ", "ا"],
    ["ٱ", "ا"],
    ["ؤ", "و"],
    ["ئ", "ي"],
    ["ى", "ي"],
    ["ة", "ه"],
]);

/** The Arabic-Indic figures ٠ … ٩ and the Eastern ۰ … ۹, by the figure each is. */
export const ARABIC_FIGURES: readonly string[] = [..."٠١٢٣٤٥٦٧٨٩"];
const EASTERN_FIGURES: readonly string[] = [..."۰۱۲۳۴۵۶۷۸۹"];

/** The Arabic comma and question mark, and the International marks they are sent as. */
export const ARABIC_MARKS: ReadonlyMap<string, string> = new Map([
    ["،", ","],
    ["؟", "?"],
]);

/** The figure (0 … 9) an Arabic-Indic figure is; undefined for any other character. */
export function arabicFigure(character: string): string | undefined {
    const index = Math.max(ARABIC_FIGURES.indexOf(character), EASTERN_FIGURES.indexOf(character));
    return index < 0 ? undefined : String(index);
}

/** Short vowels, tanwīn, shadda, sukūn, the dagger alif, and the tatweel: written, not sent. */
const isUnsent = (character: string) => /^[ً-ْٰـ]$/u.test(character);

/** A presentation form — a letter as one of its shapes, or a ligature (ﻻ) — as the letters it is. */
const isPresentationForm = (character: string) => /^[ﭐ-﷿ﹰ-﻿]$/u.test(character);

/**
 * `character` as letters of the table: none for a mark that is not sent; undefined when it is no Arabic letter the
 * table can send.
 */
export function spellArabic(character: string): readonly string[] | undefined {
    if (isUnsent(character)) return [];
    const letters = isPresentationForm(character) ? [...character.normalize("NFKC")] : [character];
    const spelled: string[] = [];
    for (const letter of letters) {
        if (isUnsent(letter)) continue;
        const sent = ARABIC_SENT_AS.get(letter) ?? letter;
        if (!ARABIC.has(sent)) return undefined;
        spelled.push(sent);
    }
    return spelled;
}
