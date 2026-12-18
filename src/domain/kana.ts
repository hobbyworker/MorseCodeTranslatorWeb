// Kana in Morse — Japan's Wabun code. The signals are the Radio Station Operation Rules' (無線局運用規則, 1950, a rule
// its Article 12 makes the code of Morse radio): Appended Table 1, 1 和文 — forty-eight kana, the voiced mark ゛ and the
// half-voiced mark ゜, the figures, and five marks. The kana are katakana and all full size, and ゛ ゜ are signals of
// their own: a voiced kana is sent as the kana and ゛, as Unicode decomposes it (ガ = カ + ゛), hiragana as katakana, and
// a small kana as the full one. Read back, a ゛ or ゜ after a kana is joined to it.

import type { Code } from "./code-table";

/** The voiced and half-voiced marks, as the table has them. */
export const VOICED = "゛";
export const HALF_VOICED = "゜";

/** The kana of the table and their signals, in the table's order (iroha), then ゛ and ゜. */
export const KANA: ReadonlyMap<string, Code> = new Map([
    ["イ", ".-"],
    ["ロ", ".-.-"],
    ["ハ", "-..."],
    ["ニ", "-.-."],
    ["ホ", "-.."],
    ["ヘ", "."],
    ["ト", "..-.."],
    ["チ", "..-."],
    ["リ", "--."],
    ["ヌ", "...."],
    ["ル", "-.--."],
    ["ヲ", ".---"],
    ["ワ", "-.-"],
    ["カ", ".-.."],
    ["ヨ", "--"],
    ["タ", "-."],
    ["レ", "---"],
    ["ソ", "---."],
    ["ツ", ".--."],
    ["ネ", "--.-"],
    ["ナ", ".-."],
    ["ラ", "..."],
    ["ム", "-"],
    ["ウ", "..-"],
    ["ヰ", ".-..-"],
    ["ノ", "..--"],
    ["オ", ".-..."],
    ["ク", "...-"],
    ["ヤ", ".--"],
    ["マ", "-..-"],
    ["ケ", "-.--"],
    ["フ", "--.."],
    ["コ", "----"],
    ["エ", "-.---"],
    ["テ", ".-.--"],
    ["ア", "--.--"],
    ["サ", "-.-.-"],
    ["キ", "-.-.."],
    ["ユ", "-..--"],
    ["メ", "-...-"],
    ["ミ", "..-.-"],
    ["シ", "--.-."],
    ["ヱ", ".--.."],
    ["ヒ", "--..-"],
    ["モ", "-..-."],
    ["セ", ".---."],
    ["ス", "---.-"],
    ["ン", ".-.-."],
    [VOICED, ".."],
    [HALF_VOICED, "..--."],
]);

/** The table's marks: the long vowel, the comma (区切点), the paragraph (段落) and the brackets. */
export const KANA_MARKS: ReadonlyMap<string, Code> = new Map([
    ["ー", ".--.-"],
    ["、", ".-.-.-"],
    ["」", ".-.-.."],
    ["（", "-.--.-"],
    ["）", ".-..-."],
]);

/** The table's figures, written as it writes them: the signals of 1 … 9 and 0. */
export const KANJI_FIGURES: readonly string[] = [..."一二三四五六七八九〇"];

/** The small kana, and the full ones they are sent as. */
const FULL_SIZE: ReadonlyMap<string, string> = new Map(
    [..."ァアィイゥウェエォオッツャヤュユョヨヮワヵカヶケ"].flatMap((character, index, all) =>
        index % 2 === 0 ? [[character, all[index + 1]!] as const] : [],
    ),
);

const COMBINING_VOICED = "゙";
const COMBINING_HALF_VOICED = "゚";

/** `character` as katakana: hiragana moved to katakana, half-width katakana to full width. */
function katakanaOf(character: string): string {
    const point = character.codePointAt(0) ?? 0;
    if (point >= 0x3041 && point <= 0x3096) return String.fromCodePoint(point + 0x60);
    if (point >= 0xff66 && point <= 0xff9f) return character.normalize("NFKC");
    return character;
}

/**
 * `character` — a kana, hiragana or katakana, or ゛ ゜ — as the letters of the table it is sent as; undefined when it is
 * none. A voiced or half-voiced kana is its kana and the mark, a small kana the full one.
 */
export function spellKana(character: string): readonly string[] | undefined {
    if (character === "゛" || character === "ﾞ" || character === COMBINING_VOICED) return [VOICED];
    if (character === "゜" || character === "ﾟ" || character === COMBINING_HALF_VOICED) return [HALF_VOICED];
    const parts = [...katakanaOf(character).normalize("NFD")];
    const base = FULL_SIZE.get(parts[0] ?? "") ?? parts[0] ?? "";
    if (base === VOICED || base === HALF_VOICED || !KANA.has(base) || parts.length > 2) return undefined;
    if (parts.length === 1) return [base];
    if (parts[1] === COMBINING_VOICED) return [base, VOICED];
    if (parts[1] === COMBINING_HALF_VOICED) return [base, HALF_VOICED];
    return undefined;
}

/** The table's `letters`, in the order read, with each ゛ or ゜ joined to the kana before it where they make a kana. */
export function joinKana(letters: readonly string[]): string {
    let text = "";
    for (const letter of letters) {
        const mark = letter === VOICED ? COMBINING_VOICED : letter === HALF_VOICED ? COMBINING_HALF_VOICED : null;
        const last = [...text].at(-1);
        if (mark !== null && last !== undefined && KANA.has(last)) {
            const joined = (last + mark).normalize("NFC");
            if ([...joined].length === 1) {
                text = text.slice(0, -last.length) + joined;
                continue;
            }
        }
        text += letter;
    }
    return text;
}

/** Whether `character` is gathered to be joined: a kana of the table, or ゛ ゜. */
export function isKanaLetter(character: string): boolean {
    return KANA.has(character);
}
