// The charts the explanations show: each language's signals, made from the tables the translator uses, so that a chart
// is what the translator does. Letters are shown as they read back, in capitals; a Hangul, Cyrillic letter or a kana
// beside the International character that has its signal; a letter that has no signal of its own beside the letters it
// is sent as. Kana are in the order of the syllabary (gojūon), which the reader looks them up by; Thai consonants in the
// alphabet's, each sharing a signal beside the letter it is read back as. A language of Latin letters shows the letters
// it has beyond the International code's, and the letters of its alphabet it has no signal for; Vietnamese, the plain
// letters its telegraph spelling writes each letter with marks and each tone mark as; Chinese, the figures a number is
// sent in and the Chinese marks beside the International ones they go as — its books are drawn from their own tables.

import {
    ARABIC,
    ARABIC_FIGURES,
    ARABIC_SENT_AS,
    CHARACTERS,
    CHINESE_MARKS,
    CYRILLIC,
    FIGURES,
    HALF_VOICED,
    HANGUL,
    KANA,
    KANA_MARKS,
    KANJI_FIGURES,
    LATIN,
    LETTERS,
    MADE_OF,
    MARKS,
    plain,
    READINGS,
    SENT_AS,
    SIGNALS,
    spellKana,
    THAI,
    THAI_FIGURES,
    THAI_SENT_AS,
    THAI_SHARED,
    THAI_SPACE,
    VIETNAMESE_LETTERS,
    VIETNAMESE_TONES,
    VOICED,
    type Code,
    type LatinLanguageId,
    type MorseLanguageId,
} from "$domain";

/** A character of a chart. */
export interface ChartEntry {
    readonly character: string;
    /** Its signals, a letter's each. */
    readonly codes: readonly Code[];
    /** The International character read from the same signal, where it is another character. */
    readonly sameAs?: string;
    /** The letters it is sent as, for a letter with no signal of its own. */
    readonly madeOf?: string;
}

/** An operating signal of the Recommendation, which stands for no written character. */
export type SignalId = keyof typeof SIGNALS;

export interface SignalEntry {
    readonly signal: SignalId;
    readonly code: Code;
    /** The International character read from the same signal. */
    readonly sameAs?: string;
}

export type CharacterGroupId =
    | "letters"
    | "figures"
    | "marks"
    | "consonants"
    | "vowels"
    | "joined"
    | "kana"
    | "voiced"
    | "sentAs"
    | "tones"
    | "signs";

export type ChartGroup =
    | { readonly id: CharacterGroupId; readonly entries: readonly ChartEntry[] }
    | { readonly id: "signals"; readonly entries: readonly SignalEntry[] };

export type ChartGroupId = ChartGroup["id"];

/** The International character read from `code`, as it reads back. */
const readingOf = (code: Code) => READINGS.get(code)?.toUpperCase();

function entryOf(character: string): ChartEntry {
    const code = CHARACTERS.get(character)!;
    const shown = character.toUpperCase();
    const reading = readingOf(code);
    return reading === undefined || reading === shown
        ? { character: shown, codes: [code] }
        : { character: shown, codes: [code], sameAs: reading };
}

const INTERNATIONAL: readonly ChartGroup[] = [
    { id: "letters", entries: [...LETTERS, "é"].map(entryOf) },
    { id: "figures", entries: FIGURES.map(entryOf) },
    { id: "marks", entries: [...MARKS, "×"].map(entryOf) },
    {
        id: "signals",
        entries: (Object.entries(SIGNALS) as [SignalId, Code][]).map(([signal, code]) => {
            const reading = readingOf(code);
            return reading === undefined ? { signal, code } : { signal, code, sameAs: reading };
        }),
    },
];

/** A Hangul letter of the regulation, beside the International letter with its signal. */
const hangulEntry = (letter: string) => ownEntry(letter, HANGUL.get(letter)!);

const isVowel = (letter: string) => letter >= "ㅏ" && letter <= "ㅣ";
const HANGUL_LETTERS = [...HANGUL.keys()];

const KOREAN: readonly ChartGroup[] = [
    { id: "consonants", entries: HANGUL_LETTERS.filter((letter) => !isVowel(letter)).map(hangulEntry) },
    { id: "vowels", entries: HANGUL_LETTERS.filter(isVowel).map(hangulEntry) },
    {
        id: "joined",
        entries: [...MADE_OF].map(([letter, parts]) => ({
            character: letter,
            codes: [...parts].map((part) => HANGUL.get(part)!),
            madeOf: parts,
        })),
    },
];

/** A character of a language's own table, beside the International character with its signal — when it is another. */
function ownEntry(character: string, code: Code): ChartEntry {
    const reading = readingOf(code);
    return reading === undefined || reading === character
        ? { character, codes: [code] }
        : { character, codes: [code], sameAs: reading };
}

const GOJUON = [..."アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヰヱヲン"];
const VOICED_KANA = [..."ガギグゲゴザジズゼゾダヂヅデドバビブベボヴパピプペポ"];

const JAPANESE: readonly ChartGroup[] = [
    { id: "kana", entries: GOJUON.map((kana) => ownEntry(kana, KANA.get(kana)!)) },
    {
        id: "marks",
        entries: [
            ownEntry(VOICED, KANA.get(VOICED)!),
            ownEntry(HALF_VOICED, KANA.get(HALF_VOICED)!),
            ...[...KANA_MARKS].map(([mark, code]) => ownEntry(mark, code)),
        ],
    },
    {
        id: "figures",
        entries: KANJI_FIGURES.map((figure, index) => ({
            character: figure,
            codes: [CHARACTERS.get(FIGURES[index]!)!],
            sameAs: FIGURES[index]!,
        })),
    },
    {
        id: "voiced",
        entries: VOICED_KANA.map((kana) => {
            const letters = spellKana(kana)!;
            return { character: kana, codes: letters.map((letter) => KANA.get(letter)!), madeOf: letters.join("") };
        }),
    },
];

/** The Russian letters in alphabetical order: Ё, sent as Е, after it. */
const RUSSIAN_LETTERS = [...CYRILLIC.keys()].flatMap((letter) => [
    letter,
    ...[...SENT_AS].filter(([, as]) => as === letter).map(([sent]) => sent),
]);

const RUSSIAN: readonly ChartGroup[] = [
    {
        id: "letters",
        entries: RUSSIAN_LETTERS.map((letter) => {
            const as = SENT_AS.get(letter);
            return as === undefined
                ? ownEntry(letter, CYRILLIC.get(letter)!)
                : { character: letter, codes: [CYRILLIC.get(as)!], madeOf: as };
        }),
    },
];

const ARABIC_CHART: readonly ChartGroup[] = [
    { id: "letters", entries: [...ARABIC].map(([letter, code]) => ownEntry(letter, code)) },
    {
        id: "sentAs",
        entries: [...ARABIC_SENT_AS].map(([letter, as]) => ({
            character: letter,
            codes: [ARABIC.get(as)!],
            madeOf: as,
        })),
    },
    {
        id: "figures",
        // ٠ … ٩: the figure each is is its place.
        entries: ARABIC_FIGURES.map((figure, index) => ({
            character: figure,
            codes: [CHARACTERS.get(String(index))!],
            sameAs: String(index),
        })),
    },
];

/** A Thai letter or sign of the table beside the International character with its signal; one sharing a signal, beside the letter it is read back as. */
function thaiEntry(character: string): ChartEntry {
    const as = THAI_SHARED.get(character);
    return as === undefined
        ? ownEntry(character, THAI.get(character)!)
        : { character, codes: [THAI.get(as)!], madeOf: as };
}

/** The consonants — ก … ฮ, and ฤ ฦ where the alphabet has them — but ฃ ฅ, which the table lacks. */
const THAI_CONSONANTS = Array.from({ length: 0x2e }, (_, index) => String.fromCodePoint(0xe01 + index)).filter(
    (letter) => !THAI_SENT_AS.has(letter),
);

const THAI_CHART: readonly ChartGroup[] = [
    { id: "consonants", entries: THAI_CONSONANTS.map(thaiEntry) },
    { id: "vowels", entries: [..."ะัาำิีึืุูเแโใไ"].map(thaiEntry) },
    { id: "tones", entries: ["่", "้", "๊", "๋", "ั้", "็"].map(thaiEntry) },
    {
        id: "signs",
        entries: [
            ...["์", "ๆ", "ฯ", "ฯลฯ"].map(thaiEntry),
            // The space, shown by the sign for one; and the inverted commas, the International ones.
            { character: "␣", codes: [THAI_SPACE] },
            { character: "“ ”", codes: [CHARACTERS.get('"')!] },
        ],
    },
    {
        id: "figures",
        entries: THAI_FIGURES.map((figure, index) => ({
            character: figure,
            codes: [CHARACTERS.get(String(index))!],
            sameAs: String(index),
        })),
    },
    {
        id: "sentAs",
        entries: [...THAI_SENT_AS].map(([letter, as]) => ({ character: letter, codes: [THAI.get(as)!], madeOf: as })),
    },
];

/** The letters of a language's alphabet that its table has no signal for, in the alphabet's order. */
const UNSIGNALLED: Readonly<Record<LatinLanguageId, string>> = {
    spanish: "íóú",
    french: "ëîïôœùûÿ",
    portuguese: "àâãçêíóôõú",
    german: "ß",
    polish: "",
    dutch: "ëï",
    swedish: "",
    turkish: "çğı",
    vietnamese: "",
};

/** Letters shown as written, not in capitals: theirs, SS and I, are other letters'. */
const AS_WRITTEN: ReadonlySet<string> = new Set(["ß", "ı"]);

const spelled = (letters: string): readonly Code[] => [...letters].map((letter) => CHARACTERS.get(letter)!);

/**
 * A language of Latin letters: its letters, beside the International character with the signal, and those sent by one
 * of them; then the letters of its alphabet it has no signal for, beside the letters they are sent as.
 */
function latinChart(id: LatinLanguageId): readonly ChartGroup[] {
    const { letters, shared, sentAs } = LATIN[id];
    const own: ChartEntry[] = [
        ...[...letters].map(([letter, code]) => ownEntry(letter.toUpperCase(), code)),
        ...[...shared].map(([letter, as]) => ({
            character: letter.toUpperCase(),
            codes: [letters.get(as)!],
            madeOf: as.toUpperCase(),
        })),
    ];
    const unsignalled = [...UNSIGNALLED[id]].map((letter): ChartEntry => {
        const as = sentAs.get(letter) ?? plain(letter)!;
        return {
            character: AS_WRITTEN.has(letter) ? letter : letter.toUpperCase(),
            codes: spelled(as),
            madeOf: as.toUpperCase(),
        };
    });
    return unsignalled.length === 0
        ? [{ id: "letters", entries: own }]
        : [
              { id: "letters", entries: own },
              { id: "sentAs", entries: unsignalled },
          ];
}

/** A letter or a tone mark of Vietnamese beside the plain letters the telegraph spelling writes it as. */
const writtenAs = ([character, as]: readonly [string, string]): ChartEntry => ({
    character: character.toUpperCase(),
    codes: spelled(as),
    madeOf: as.toUpperCase(),
});

/** Vietnamese: no signals of its own — its letters with marks, and its tone marks, each beside what it is written as. */
const VIETNAMESE: readonly ChartGroup[] = [
    { id: "sentAs", entries: [...VIETNAMESE_LETTERS].map(writtenAs) },
    { id: "tones", entries: [...VIETNAMESE_TONES].map(writtenAs) },
];

/** Chinese: the figures a Han character's number is sent in, and its marks, each beside the International mark it goes as. */
const CHINESE: readonly ChartGroup[] = [
    { id: "figures", entries: FIGURES.map(entryOf) },
    {
        id: "sentAs",
        entries: [...CHINESE_MARKS].map(([mark, as]) => ({ character: mark, codes: spelled(as), madeOf: as })),
    },
];

const CHARTS: Readonly<Record<MorseLanguageId, readonly ChartGroup[]>> = {
    international: INTERNATIONAL,
    korean: KOREAN,
    japanese: JAPANESE,
    chineseSimplified: CHINESE,
    chineseTraditional: CHINESE,
    russian: RUSSIAN,
    arabic: ARABIC_CHART,
    thai: THAI_CHART,
    spanish: latinChart("spanish"),
    french: latinChart("french"),
    portuguese: latinChart("portuguese"),
    german: latinChart("german"),
    polish: latinChart("polish"),
    dutch: latinChart("dutch"),
    swedish: latinChart("swedish"),
    turkish: latinChart("turkish"),
    vietnamese: VIETNAMESE,
};

/** The chart of `language`'s signals, by group. */
export function chartOf(language: MorseLanguageId): readonly ChartGroup[] {
    return CHARTS[language];
}

/** The group `id` of `language`'s chart, if it has one. */
export function chartGroup(language: MorseLanguageId, id: ChartGroupId): ChartGroup | undefined {
    return CHARTS[language].find((group) => group.id === id);
}
