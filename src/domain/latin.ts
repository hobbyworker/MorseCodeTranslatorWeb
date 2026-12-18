// The Latin letters beyond the International code's, by the documents that give them signals: the optional letters of
// the ITU's Telegraph Regulations — in the table of letters in 1928, from 1932 for "countries which accept them", last in
// CCITT Recommendation F.1 (1980), gone from the standard since — and the Polish letters of Poland's Ministry of Posts and
// Telegraphs (1919), for traffic within Poland, which its post office's alphabet of 37 (1929) sets beside ch and ü and
// pairs with ä, é and ö; the French letters of the "French alphabet" in the Polish Ministry of Military Affairs'
// instruction on Morse (1928), which French army manuals of 1931 and 1935 print too; and Turkish ş, from the module on
// Morse of Türkiye's Ministry of National Education (2012). Each language that writes Latin letters reads the ones it
// has; one with marks that a table has no signal for goes as its plain letter, the letter without them. Vietnamese has
// none: its marks are written out in plain letters, the telegraph spelling.

import { CHARACTERS, type Code } from "./code-table";

/**
 * The ITU's optional letters, Telegraph Regulations (Geneva, 1958) no. 131 — "ä or æ", "á or å", "ö or ø" each one
 * signal; ch, ñ, ü.
 */
export const ITU_LETTERS: ReadonlyMap<string, Code> = new Map([
    ["ä", ".-.-"],
    ["æ", ".-.-"],
    ["á", ".--.-"],
    ["å", ".--.-"],
    ["ch", "----"],
    ["ñ", "--.--"],
    ["ö", "---."],
    ["ø", "---."],
    ["ü", "..--"],
]);

/** Poland's letters: the Ministry of Posts and Telegraphs' order No. 22515/265/VIII of 12 September 1919. */
export const POLISH: ReadonlyMap<string, Code> = new Map([
    ["ą", ".-.-"],
    ["ć", "-.-.."],
    ["ę", "..-.."],
    ["ł", ".-..-"],
    ["ń", "--.--"],
    ["ó", "---."],
    ["ś", "...-..."],
    ["ż", "--..-"],
    ["ź", "--..-."],
]);

/**
 * France's letters, as the Polish Ministry of Military Affairs' instruction Łącz. 59 (1928), § 6, gives its "French
 * alphabet": "à, â" one signal, ç, and "é, è, ê" by é's.
 */
export const FRENCH: ReadonlyMap<string, Code> = new Map([
    ["à", ".--.-"],
    ["ç", "-.-.."],
    ["é", "..-.."],
]);

export type LatinLanguageId =
    "spanish" | "french" | "portuguese" | "german" | "polish" | "dutch" | "swedish" | "turkish" | "vietnamese";

/** A language's letters beyond the International code's. */
export interface LatinTable {
    /** Its letters with signals of their own. */
    readonly letters: ReadonlyMap<string, Code>;
    /** Letters sent by one of them, a signal the source gives both ("ä or æ"), and read back as it. */
    readonly shared: ReadonlyMap<string, string>;
    /** Letters sent as other letters (ß as ss) — or not at all (¿ ¡), as "". */
    readonly sentAs: ReadonlyMap<string, string>;
}

const itu = (letters: readonly string[]): ReadonlyMap<string, Code> =>
    new Map(letters.map((letter) => [letter, ITU_LETTERS.get(letter)!]));

const NONE: ReadonlyMap<string, string> = new Map();
/** æ and ø, which no language here writes, by the letter the regulations give their signal with. */
const WITH_Ä_Ö: ReadonlyMap<string, string> = new Map([
    ["æ", "ä"],
    ["ø", "ö"],
]);

export const LATIN: Readonly<Record<LatinLanguageId, LatinTable>> = {
    // ¿ ¡ go unsent: no table has them, and the ? or ! the sentence ends with says what they say.
    spanish: {
        letters: itu(["á", "ñ", "ü", "ch"]),
        shared: NONE,
        sentAs: new Map([
            ["¿", ""],
            ["¡", ""],
        ]),
    },
    // The instruction's column has ch too; ü is the ITU's, and in both French manuals.
    french: {
        letters: new Map([...FRENCH, ["ü", ITU_LETTERS.get("ü")!], ["ch", ITU_LETTERS.get("ch")!]]),
        shared: new Map([
            ["â", "à"],
            ["è", "é"],
            ["ê", "é"],
        ]),
        sentAs: NONE,
    },
    portuguese: { letters: itu(["á"]), shared: NONE, sentAs: NONE },
    // ß as ss: Germany's spelling rules (2024), § 25 E2, "Steht der Buchstabe ß nicht zur Verfügung, so schreibt man ss."
    german: { letters: itu(["ä", "ö", "ü", "ch"]), shared: WITH_Ä_Ö, sentAs: new Map([["ß", "ss"]]) },
    // The 37 of W. Jasiński's handbook for the Directorate of Posts and Telegraphs in Warsaw (1929): ch and ü too, and
    // "ą ä", "ę é", "ó ö" each one signal.
    polish: {
        letters: new Map([...POLISH, ["ü", ITU_LETTERS.get("ü")!], ["ch", ITU_LETTERS.get("ch")!]]),
        shared: new Map([
            ["ä", "ą"],
            ["é", "ę"],
            ["ö", "ó"],
        ]),
        sentAs: NONE,
    },
    dutch: { letters: itu(["ä", "ö", "ü"]), shared: WITH_Ä_Ö, sentAs: NONE },
    swedish: { letters: itu(["å", "ä", "ö"]), shared: WITH_Ä_Ö, sentAs: NONE },
    // ş by ch's signal — Turkish writes no ch: the Ministry of National Education's module on Morse (2012), figure
    // 1.2, "Ş, Ö, Ü … added to this alphabet". ı, the dotless i, has no signal of its own: as i, which its capital I
    // is written as.
    turkish: {
        letters: new Map([...itu(["ö", "ü"]), ["ş", "----"]]),
        shared: new Map([["ø", "ö"]]),
        sentAs: new Map([["ı", "i"]]),
    },
    // No letters of its own: Vietnamese writes its marks out in plain letters before a word is sent — `spellVietnamese`.
    vietnamese: { letters: new Map(), shared: NONE, sentAs: NONE },
};

/** `character` as `id`'s table sends it — a letter of its own, one it shares a signal with, or what it is sent as. */
export function spellLatinIn(id: LatinLanguageId, character: string): readonly Code[] | undefined {
    const { letters, shared, sentAs } = LATIN[id];
    const letter = character.toLowerCase();
    const code = letters.get(letter) ?? letters.get(shared.get(letter) ?? "");
    if (code !== undefined) return [code];
    const sent = sentAs.get(letter);
    return sent === undefined ? undefined : [...sent].map((each) => CHARACTERS.get(each)!);
}

export const LATIN_LANGUAGE_IDS: readonly LatinLanguageId[] = [
    "spanish",
    "french",
    "portuguese",
    "german",
    "polish",
    "dutch",
    "swedish",
    "turkish",
    "vietnamese",
];

export function isLatinLanguage(id: string): id is LatinLanguageId {
    return (LATIN_LANGUAGE_IDS as readonly string[]).includes(id);
}

/** The Latin letters with no marks to take away but sent as plain letters: đ as d, œ as o and e. */
const PLAIN_AS: ReadonlyMap<string, string> = new Map([
    ["đ", "d"],
    ["œ", "oe"],
]);

/**
 * The plain letters a Latin letter is sent as where a table has no signal for it — the letter without its marks (à → a,
 * ç → c, ő → o, ǹ → n), đ as d, œ as oe — in lower case; undefined for any other character, a plain letter too.
 */
export function plain(character: string): string | undefined {
    const lower = character.toLowerCase();
    const as = PLAIN_AS.get(lower);
    if (as !== undefined) return as;
    const bare = lower.normalize("NFD").replace(/[̀-ͯ]/g, "");
    return bare !== lower && /^[a-z]$/.test(bare) ? bare : undefined;
}
