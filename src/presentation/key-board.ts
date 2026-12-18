// The keys of the character board: a key for each character of the table the keys type in, its signal under it, the
// letters where a keyboard has them — QWERTY, for Hangul the two-set keyboard's letters, which are the regulation's
// twenty-six, for Russian ЙЦУКЕН, and for Arabic the Arabic keyboard's, ذ, which it has above them, first on the last
// row; kana in the rows of the syllabary (gojūon) — ア カ サ … across, each column's vowels down — a gap where it has
// no kana; Thai consonants in the alphabet's order, which a Thai keyboard scatters over two layers, the vowels, tone
// marks and signs under them. A language of Latin letters has its letters where its keyboard has them — QWERTZ for
// German, AZERTY for French, ñ for Spanish, å ö ä for Swedish, ü, ş and ö for Turkish (its Q keyboard) — and the rest
// after the last letter row; Polish its nine in a row of their own; Vietnamese, which is sent in plain letters, and
// Chinese, which is sent in figures, the International keys. The figures are above the letters, the marks below.
// A language with a shift has a key for it, turning the keys to the International letters and back.

import { FIGURES, MARKS, MORSE_LANGUAGES, shiftSignals, type Code, type MorseLanguageId } from "$domain";

/** A key of the board: the character it types, and its signal. */
export interface CharacterKey {
    readonly character: string;
    readonly code: Code;
}

/** A row of keys: a key, or null where a key's room is left empty. */
export type KeyRow = readonly (CharacterKey | null)[];

/**
 * Where the shift key turns the keys: to the language's own letters or to the International (Latin) ones — or either
 * way by one signal, which Korean names as its keyboard's 한/영 key does.
 */
export type ShiftTo = "either" | "latin" | "kana" | "cyrillic" | "arabic" | "thai";

/** The shift key: where it turns, and its signals. */
export interface ShiftKey {
    readonly to: ShiftTo;
    readonly codes: readonly Code[];
}

/** The keys for a language, while they type in `typing`'s table. */
export interface KeyBoard {
    /** The character keys, row by row. */
    readonly rows: readonly KeyRow[];
    /** The shift key, or null for a language with no shift. */
    readonly shift: ShiftKey | null;
    /** Whether the signal keys have a syllable space: the language gathers letters into syllables. */
    readonly syllables: boolean;
}

/** The characters of a row of the syllabary, a gap at each ・. */
const kanaRow = (kana: string): readonly (string | null)[] =>
    [...kana].map((character) => (character === "・" ? null : character));

/** The marks the language's table has keys for. */
const marksOf = (language: MorseLanguageId): readonly string[] =>
    MARKS.filter((mark) => MORSE_LANGUAGES[language].keys.has(mark));

const LATIN: readonly (readonly (string | null)[])[] = [
    FIGURES,
    [..."qwertyuiop"],
    [..."asdfghjkl"],
    [..."zxcvbnm"],
    [...MARKS, "é"],
];

/** Each table's characters in the rows of a keyboard. */
const ROWS: Readonly<Record<MorseLanguageId, readonly (readonly (string | null)[])[]>> = {
    international: LATIN,
    korean: [FIGURES, [..."ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ"], [..."ㅁㄴㅇㄹㅎㅗㅓㅏㅣ"], [..."ㅋㅌㅊㅍㅠㅜㅡ"], MARKS],
    japanese: [
        FIGURES,
        kanaRow("アカサタナハマヤラワン"),
        kanaRow("イキシチニヒミ・リヰ・"),
        kanaRow("ウクスツヌフムユル・・"),
        kanaRow("エケセテネヘメ・レヱ・"),
        kanaRow("オコソトノホモヨロヲ・"),
        [..."゛゜ー、」（）", ...marksOf("japanese")],
    ],
    chineseSimplified: LATIN,
    chineseTraditional: LATIN,
    russian: [FIGURES, [..."ЙЦУКЕНГШЩЗХЪ"], [..."ФЫВАПРОЛДЖЭ"], [..."ЯЧСМИТЬБЮ"], marksOf("russian")],
    arabic: [FIGURES, [..."ضصثقفغعهخحجد"], [..."شسيبلاتنمكط"], [..."ذءروزظ"], marksOf("arabic")],
    thai: [
        FIGURES,
        [..."กขคงจฉชซญด"],
        [..."ตถทนบปผฝพฟ"],
        [..."มยรลวสหอฮฤ"],
        [..."ะัาำิีึืุู"],
        [..."เแโใ", "่", "้", "๊", "๋", "ั้", "็"],
        ["์", "ๆ", "ฯ", "ฯลฯ", " "],
        marksOf("thai"),
    ],
    spanish: [FIGURES, [..."qwertyuiop"], [..."asdfghjklñ"], [..."zxcvbnm", "á", "ü", "ch"], [...MARKS, "é"]],
    french: [FIGURES, [..."azertyuiop"], [..."qsdfghjklm"], [..."wxcvbn", "é", "à", "ç", "ü", "ch"], MARKS],
    portuguese: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm", "á"], [...MARKS, "é"]],
    german: [FIGURES, [..."qwertzuiopü"], [..."asdfghjklöä"], [..."yxcvbnm", "ch"], [...MARKS, "é"]],
    polish: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm", "ü", "ch"], [..."ąćęłńóśźż"], MARKS],
    dutch: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm", "ä", "ö", "ü"], [...MARKS, "é"]],
    swedish: [FIGURES, [..."qwertyuiopå"], [..."asdfghjklöä"], [..."zxcvbnm"], [...MARKS, "é"]],
    turkish: [FIGURES, [..."qwertyuiopü"], [..."asdfghjklş"], [..."zxcvbnmö"], [...MARKS, "é"]],
    vietnamese: LATIN,
};

/** Where each language's shift turns the keys: while they type its own letters, and while they type the International. */
const SHIFTS: Readonly<Partial<Record<MorseLanguageId, readonly [ShiftTo, ShiftTo]>>> = {
    korean: ["either", "either"],
    japanese: ["latin", "kana"],
    russian: ["latin", "cyrillic"],
    arabic: ["latin", "arabic"],
    thai: ["latin", "thai"],
};

/** The keys for Morse read in `language`, while they type in `typing`'s table — its own or the International. */
export function keyBoard(language: MorseLanguageId, typing: MorseLanguageId): KeyBoard {
    const table = MORSE_LANGUAGES[typing];
    const rows = ROWS[typing].map((row) =>
        row.map((character) => (character === null ? null : { character, code: table.keys.get(character) ?? "" })),
    );
    const codes = shiftSignals(MORSE_LANGUAGES[language], table);
    const to = SHIFTS[language]?.[typing === language ? 0 : 1];
    return {
        rows,
        shift: codes === undefined || to === undefined ? null : { to, codes },
        syllables: MORSE_LANGUAGES[language].syllables,
    };
}
