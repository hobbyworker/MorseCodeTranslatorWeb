// Which characters Morse is read back as. Text goes into Morse whatever its script, each character by the table it is in;
// Morse comes back as one language's characters, since a signal says nothing of the script it was sent in — ".-" is A
// in the International code, ㅗ in Korea's, イ in Japan's, А in Russian, ا in Arabic and า in Thai, and "---." is Ö in
// German and Ó in Polish. Each language reads its own table, and the International figures and marks whose signals are
// none of its own. A language whose letters share the International letters' signals has a shift: signals sent where
// the text turns to the International code's characters, and where it turns back, so mixed text reads back as written —
// one signal both ways for Korean, Russian and Arabic, one each way for Japanese, and for Thai two groups each way, EG EG
// and ท ท. A shift is read where it turns the reading, and in the other table only where that table reads it as no
// character. Thai reads ๊ and ็ from the figures 7's and 8's signals right after a letter they are written over, and
// sends a space between words as a signal. A language of Latin letters is the International code and its own letters; a
// letter with marks it has no signal for goes as its plain letter (Spanish ó as o, though Polish has a signal for ó).
// Vietnamese writes its letters with marks and its tones out in plain letters first — its telegraph spelling — and is
// read back as the letters sent. Chinese sends a Han character as the four figures of its number in a codebook, a word
// of their own, and reads a word of four figures back as the book's character; the rest is the International code.
// There are two books, a language each, and neither is here until it is handed in — `withCodebooks`.

import { ARABIC, ARABIC_MARKS, arabicFigure, spellArabic } from "./arabic";
import { CHARACTERS, FIGURES, MARKS, READINGS, SAME_CHARACTERS, type Code } from "./code-table";
import { CHINESE_MARKS, codebookOf, figureCodes, type Codebook, type CodebookTable } from "./codebook";
import { CYRILLIC, spellCyrillic } from "./cyrillic";
import { HANGUL, joinHangul, spellHangul } from "./hangul";
import { isKanaLetter, joinKana, KANA, KANA_MARKS, KANJI_FIGURES, spellKana } from "./kana";
import { isLatinLanguage, LATIN, LATIN_LANGUAGE_IDS, plain, spellLatinIn, type LatinLanguageId } from "./latin";
import { spellThai, THAI, THAI_MARKS_OVER, THAI_SEQUENCES, THAI_SPACE, THAI_SPACE_ALSO, thaiFigure } from "./thai";
import { spellVietnamese } from "./vietnamese";

/** The languages of the Chinese telegraph code, by the forms their books hold: simplified, traditional. */
export type CodebookLanguageId = "chineseSimplified" | "chineseTraditional";
export const CODEBOOK_LANGUAGE_IDS: readonly CodebookLanguageId[] = ["chineseSimplified", "chineseTraditional"];
export const isCodebookLanguage = (id: MorseLanguageId): id is CodebookLanguageId =>
    (CODEBOOK_LANGUAGE_IDS as readonly MorseLanguageId[]).includes(id);

export type MorseLanguageId =
    "international" | "korean" | "japanese" | CodebookLanguageId | "russian" | "arabic" | "thai" | LatinLanguageId;

/** The signals that turn the reading to the International code and back to the language's own, each letters of their own. */
export interface Shift {
    readonly toInternational: readonly Code[];
    readonly toOwn: readonly Code[];
}

/** A mark written over a letter, read from its signal right after one of the letters; elsewhere the signal is its own reading. */
export interface MarkOver {
    readonly mark: string;
    readonly letters: ReadonlySet<string>;
}

/** How letters read one after another are joined into the characters they make: Hangul syllables, voiced kana. */
export interface Joining {
    /** Whether a letter read is gathered to be joined. */
    readonly gathers: (letter: string) => boolean;
    readonly join: (letters: readonly string[]) => string;
}

export interface MorseLanguage {
    readonly id: MorseLanguageId;
    /** The character each signal is read as. */
    readonly readings: ReadonlyMap<Code, string>;
    /** The characters of the language's keys and their signals. */
    readonly keys: ReadonlyMap<string, Code>;
    /** Whether letters gather into syllables — five dots apart when sounded, two spaces apart when written. */
    readonly syllables: boolean;
    readonly joining?: Joining;
    /** The signals that turn to the International code and back; none when the language is the International. */
    readonly shift?: Shift;
    /** The signal a space between words is sent as in the language's own table, where it has one, for a word's gap. */
    readonly space?: Code;
    /** The marks read from another character's signal right after a letter they are written over, by that signal. */
    readonly marksOver?: ReadonlyMap<Code, MarkOver>;
    /** Whether a Latin letter with marks the table has no signal for is sent as its plain letter: a table of Latin letters. */
    readonly plain?: boolean;
    /** A text as the language writes it out to be sent, where it spells its marks in plain letters: Vietnamese's telegraph spelling. */
    readonly respell?: (text: string) => string;
    /** The book a Han character's number is of, in a language of the Chinese telegraph code, once it is at hand. */
    readonly codebook?: Codebook;
}

/**
 * Korea's shift, and Russian's and Arabic's: the starting signal, "to precede every transmission" in the standard (ITU-R M.1677-1)
 * and "통신개시의 신호" in Korea's regulation — read as no character in any of the tables, and sent both ways.
 */
export const SHIFT: Code = "-.-.-";

/**
 * Japan's shifts, the Rules' abbreviations for inland use (Appended Table 2), each sent as one signal: ラタ, "the end of
 * a Japanese message", to the International code; ホレ, "the text", back to Japanese.
 */
export const RATA: Code = "...-.";
export const HORE: Code = "-..---";

/**
 * Thailand's shifts, the Navy's for a message of mixed languages (2.7.1): EG EG before International letters, ท ท before
 * Thai — each two groups, sent here a letter's gap apart, as the handbook sets no gap.
 */
export const EG_EG: readonly Code[] = [".", "--.", ".", "--."];
export const THO_THO: readonly Code[] = ["-..--", "-..--"];

/** `own` and the International figures and marks whose signals are none of `own`'s. */
function withShared(own: ReadonlyMap<string, Code>): ReadonlyMap<string, Code> {
    const taken = new Set(own.values());
    const shared = [...FIGURES, ...MARKS]
        .map((character) => [character, CHARACTERS.get(character)!] as const)
        .filter(([, code]) => !taken.has(code));
    return new Map([...own, ...shared]);
}

const readingsOf = (keys: ReadonlyMap<string, Code>) =>
    new Map([...keys].map(([character, code]) => [code, character]));

/** Korean: the regulation's letters, and the International figures and marks — five and six signals long, none a letter's. */
const KOREAN_KEYS = withShared(HANGUL);

/**
 * Japanese: the Rules' kana, ゛ ゜ and marks, the figures — which the Rules give the International signals — and the
 * International marks that are no kana's.
 */
const JAPANESE_KEYS = withShared(new Map([...KANA, ...KANA_MARKS]));

/**
 * Russian: the table's letters, and the International figures and marks but @, whose signal is Ъ's. The table's own
 * marks, "used only in the USSR" — the full stop as six dots, the comma as the International full stop — are left out:
 * Russia's rules of radiosport (2022) define Morse as the standard's.
 */
const RUSSIAN_KEYS = withShared(CYRILLIC);

/** Arabic: the table's letters, and the International figures and marks — none's signal is a letter's. */
const ARABIC_KEYS = withShared(ARABIC);

/**
 * Thai: the table's letters and signs, its space, and the International figures and marks whose signals are none of
 * them — / ( = + are — the figures 7 and 8 too, though ๊ and ็ have their signals: each is read from it right after
 * a letter it is written over.
 */
const THAI_OVER: ReadonlyMap<string, Code> = new Map(
    [...THAI_MARKS_OVER.keys()].map((mark) => [mark, THAI.get(mark)!]),
);
const THAI_READ = withShared(
    new Map([...[...THAI].filter(([letter]) => !THAI_MARKS_OVER.has(letter)), [" ", THAI_SPACE]]),
);
const THAI_KEYS: ReadonlyMap<string, Code> = new Map([...THAI_READ, ...THAI_OVER]);

/**
 * A language of Latin letters: the International code, but a character whose signal is one of the language's letters'
 * (Polish ę takes é's), and its letters.
 */
function latinLanguage(id: LatinLanguageId): MorseLanguage {
    const letters = LATIN[id].letters;
    const taken = new Set(letters.values());
    return {
        id,
        readings: new Map([...READINGS, ...readingsOf(letters)]),
        keys: new Map([...[...CHARACTERS].filter(([, code]) => !taken.has(code)), ...letters]),
        syllables: false,
        plain: true,
    };
}

/** A language of the Chinese telegraph code: the International code, and — once at hand — its book. */
const codebookLanguage = (id: CodebookLanguageId): MorseLanguage => ({
    id,
    readings: READINGS,
    keys: CHARACTERS,
    syllables: false,
    plain: true,
});

/** The languages, each with its table. */
export type Languages = Readonly<Record<MorseLanguageId, MorseLanguage>>;

export const MORSE_LANGUAGES: Languages = {
    international: { id: "international", readings: READINGS, keys: CHARACTERS, syllables: false, plain: true },
    korean: {
        id: "korean",
        readings: readingsOf(KOREAN_KEYS),
        keys: KOREAN_KEYS,
        syllables: true,
        joining: { gathers: (letter) => HANGUL.has(letter), join: joinHangul },
        shift: { toInternational: [SHIFT], toOwn: [SHIFT] },
    },
    japanese: {
        id: "japanese",
        readings: readingsOf(JAPANESE_KEYS),
        keys: JAPANESE_KEYS,
        syllables: false,
        joining: { gathers: isKanaLetter, join: joinKana },
        shift: { toInternational: [RATA], toOwn: [HORE] },
    },
    chineseSimplified: codebookLanguage("chineseSimplified"),
    chineseTraditional: codebookLanguage("chineseTraditional"),
    russian: {
        id: "russian",
        readings: readingsOf(RUSSIAN_KEYS),
        keys: RUSSIAN_KEYS,
        syllables: false,
        shift: { toInternational: [SHIFT], toOwn: [SHIFT] },
    },
    arabic: {
        id: "arabic",
        readings: readingsOf(ARABIC_KEYS),
        keys: ARABIC_KEYS,
        syllables: false,
        shift: { toInternational: [SHIFT], toOwn: [SHIFT] },
    },
    thai: {
        id: "thai",
        readings: new Map([...readingsOf(THAI_READ), [THAI_SPACE_ALSO, " "]]),
        keys: THAI_KEYS,
        syllables: false,
        shift: { toInternational: EG_EG, toOwn: THO_THO },
        space: THAI_SPACE,
        marksOver: new Map([...THAI_MARKS_OVER].map(([mark, letters]) => [THAI_OVER.get(mark)!, { mark, letters }])),
    },
    spanish: latinLanguage("spanish"),
    french: latinLanguage("french"),
    portuguese: latinLanguage("portuguese"),
    german: latinLanguage("german"),
    polish: latinLanguage("polish"),
    dutch: latinLanguage("dutch"),
    swedish: latinLanguage("swedish"),
    turkish: latinLanguage("turkish"),
    vietnamese: { ...latinLanguage("vietnamese"), respell: spellVietnamese },
};

/** The books' tables, as they are kept. */
export type CodebookTables = Readonly<Record<CodebookLanguageId, CodebookTable>>;

/** The languages with the Chinese ones' books at hand. */
export function withCodebooks(tables: CodebookTables): Languages {
    const withBook = (id: CodebookLanguageId): MorseLanguage => ({
        ...MORSE_LANGUAGES[id],
        codebook: codebookOf(tables[id]),
    });
    return {
        ...MORSE_LANGUAGES,
        chineseSimplified: withBook("chineseSimplified"),
        chineseTraditional: withBook("chineseTraditional"),
    };
}

export const MORSE_LANGUAGE_IDS: readonly MorseLanguageId[] = [
    "international",
    "korean",
    "japanese",
    ...CODEBOOK_LANGUAGE_IDS,
    "russian",
    "arabic",
    "thai",
    ...LATIN_LANGUAGE_IDS,
];

/** How a character goes into Morse: its signals — none for a mark not sent — the table they are of, and whether they make a syllable. */
export interface Spelling {
    readonly codes: readonly Code[];
    readonly from: MorseLanguageId;
    readonly syllable: boolean;
    /** Whether its signals are a word of their own: the figures of a Han character's number. */
    readonly apart?: boolean;
}

/** A full-width Latin letter, figure or mark (Ａ, １, ？) as the one it is written as (A, 1, ?). */
function narrow(character: string): string {
    const point = character.codePointAt(0) ?? 0;
    return point >= 0xff01 && point <= 0xff5e ? String.fromCodePoint(point - 0xfee0) : character;
}

function spellInternational(character: string): Spelling | undefined {
    const code = CHARACTERS.get((SAME_CHARACTERS.get(character) ?? character).toLowerCase());
    return code === undefined ? undefined : { codes: [code], from: "international", syllable: false };
}

/**
 * The units of `text` that go into Morse one by one: its characters, but what is written as more than one character and
 * sent as one signal (ฯลฯ, ั้) is one.
 */
export function unitsOf(text: string): readonly string[] {
    const units: string[] = [];
    for (let at = 0; at < text.length;) {
        const unit =
            THAI_SEQUENCES.find((sequence) => text.startsWith(sequence, at)) ??
            String.fromCodePoint(text.codePointAt(at)!);
        units.push(unit);
        at += unit.length;
    }
    return units;
}

/**
 * A Latin letter as the first language with it sends it: a letter of its own — so for every language with it, as the
 * signals are the same — else one it shares a signal with, or what it is sent as.
 */
function spellLatin(character: string): Spelling | undefined {
    const letter = character.toLowerCase();
    const from =
        LATIN_LANGUAGE_IDS.find((id) => LATIN[id].letters.has(letter)) ??
        LATIN_LANGUAGE_IDS.find((id) => spellLatinIn(id, letter) !== undefined);
    return from === undefined ? undefined : { codes: spellLatinIn(from, letter)!, from, syllable: false };
}

/** `character` — a unit of a text — as it goes into Morse, in whichever table has it; undefined when none does. */
export function spell(character: string): Spelling | undefined {
    const international = spellInternational(character);
    if (international !== undefined) return international;
    const hangul = spellHangul(character);
    if (hangul !== undefined)
        return { codes: hangul.map((letter) => HANGUL.get(letter)!), from: "korean", syllable: true };
    const cyrillic = spellCyrillic(character);
    if (cyrillic !== undefined) return { codes: [CYRILLIC.get(cyrillic)!], from: "russian", syllable: false };
    const arabic = spellArabic(character);
    if (arabic !== undefined)
        return { codes: arabic.map((letter) => ARABIC.get(letter)!), from: "arabic", syllable: false };
    const arabicMark = ARABIC_MARKS.get(character) ?? arabicFigure(character);
    if (arabicMark !== undefined) return { codes: [CHARACTERS.get(arabicMark)!], from: "arabic", syllable: false };
    const thai = spellThai(character);
    if (thai !== undefined) return { codes: thai.map((letter) => THAI.get(letter)!), from: "thai", syllable: false };
    // As the figure it is: read as Thai reads that figure — ๗ after a consonant would be ๊.
    const thaiFigured = thaiFigure(character);
    if (thaiFigured !== undefined) return spellInternational(thaiFigured);
    const mark = KANA_MARKS.get(character);
    if (mark !== undefined) return { codes: [mark], from: "japanese", syllable: false };
    const figure = KANJI_FIGURES.indexOf(character);
    if (figure >= 0) return { codes: [CHARACTERS.get(FIGURES[figure]!)!], from: "japanese", syllable: false };
    const kana = spellKana(character);
    if (kana !== undefined)
        return { codes: kana.map((letter) => KANA.get(letter)!), from: "japanese", syllable: false };
    const latin = spellLatin(character);
    if (latin !== undefined) return latin;
    const narrowed = narrow(character);
    return narrowed === character ? undefined : spellInternational(narrowed);
}

/** The character `code` is read as in `table`, right after `previous` — what was read before it in its word, if anything. */
export function readingOf(table: MorseLanguage, code: Code, previous: string | undefined): string | undefined {
    const over = previous === undefined ? undefined : table.marksOver?.get(code);
    return over?.letters.has(previous!) === true ? over.mark : table.readings.get(code);
}

/**
 * `codes`, the signals of one character, read in `table` after `previous`: its letters, joined where the table joins
 * them, in capitals; undefined when the table reads one of them as nothing.
 */
export function readLetters(table: MorseLanguage, codes: readonly Code[], previous?: string): string | undefined {
    const letters: string[] = [];
    for (const code of codes) {
        const letter = readingOf(table, code, letters.at(-1) ?? previous);
        if (letter === undefined) return undefined;
        letters.push(letter);
    }
    const joining = table.joining;
    if (joining !== undefined && letters.every(joining.gathers)) return joining.join(letters);
    return letters.join("").toUpperCase();
}

/** Whether `table` reads a character spelled `spelling`, after `previous`, back as the table it was spelled in does. */
function readsBack(table: MorseLanguage, spelling: Spelling, previous: string | undefined): boolean {
    if (table.id === spelling.from) return true;
    return (
        readLetters(table, spelling.codes, previous) ===
        readLetters(MORSE_LANGUAGES[spelling.from], spelling.codes, previous)
    );
}

/** A shift read: the table read after it, and how many signals it is. */
export interface Turn {
    readonly table: MorseLanguage;
    readonly length: number;
}

/**
 * The turn of `language`'s shift that `codes` (undefined where a group is no signal) begin with at `at`, read in
 * `table`; undefined when they begin with none. The shift away from `table` turns the reading; the one back to it is
 * read too where `table` reads it as no character, and leaves the reading where it is.
 */
export function turned(
    language: MorseLanguage,
    table: MorseLanguage,
    codes: readonly (Code | undefined)[],
    at: number,
): Turn | undefined {
    const shift = language.shift;
    if (shift === undefined) return undefined;
    const own = table === language;
    const away = own ? shift.toInternational : shift.toOwn;
    const back = own ? shift.toOwn : shift.toInternational;
    const begins = (signals: readonly Code[]) => signals.every((code, index) => codes[at + index] === code);
    if (begins(away)) return { table: own ? MORSE_LANGUAGES.international : language, length: away.length };
    if (begins(back) && back.every((code) => table.readings.get(code) === undefined))
        return { table, length: back.length };
    return undefined;
}

/**
 * `unit`, spelled `spelling` by the table that has it, as `table` sends it after `previous`: as a language of Latin letters
 * sends a letter it has; else so, where `table` reads it back as that table does; else, in a table of Latin letters, as
 * its plain letters; undefined where it does none of them.
 */
function spelledIn(
    table: MorseLanguage,
    unit: string,
    spelling: Spelling | undefined,
    previous: string | undefined,
): Spelling | undefined {
    const own = isLatinLanguage(table.id) ? spellLatinIn(table.id, unit) : undefined;
    if (own !== undefined) return { codes: own, from: table.id, syllable: false };
    const letters = table.plain === true ? plain(unit) : undefined;
    // What another language of Latin letters sends a letter with marks as is not this table's: French è goes by é's
    // signal, which every table here reads — and here as e.
    const anothers = letters !== undefined && spelling !== undefined && isLatinLanguage(spelling.from);
    if (spelling !== undefined && !anothers && readsBack(table, spelling, previous)) return spelling;
    if (letters === undefined) return undefined;
    return { codes: [...letters].map((letter) => table.keys.get(letter)!), from: table.id, syllable: false };
}

/**
 * `unit` as `language`'s own book and marks send it, in a language of the Chinese telegraph code: a Han character as
 * the figures of its number, a Chinese mark as the International mark it is; undefined for any other.
 */
function spelledByBook(language: MorseLanguage, unit: string): Spelling | undefined {
    if (!isCodebookLanguage(language.id)) return undefined;
    const number = language.codebook?.numbers.get(unit);
    if (number !== undefined) return { codes: figureCodes(number), from: language.id, syllable: false, apart: true };
    const mark = CHINESE_MARKS.get(unit);
    return mark === undefined ? undefined : { codes: [CHARACTERS.get(mark)!], from: language.id, syllable: false };
}

/** A unit of a text as it goes into Morse. */
export interface Step {
    /** Its signals; undefined when no table has it. */
    readonly spelling: Spelling | undefined;
    /** The shift that goes before it, if one does. */
    readonly shift: readonly Code[] | undefined;
    /** Whether the language reads it back as itself. */
    readonly readsBack: boolean;
}

/**
 * A text going into Morse for `language`, a character at a time: in the language's own table first, turning to the
 * International by its shift when a character is read back only there, and back again.
 */
export class Sending {
    readonly #language: MorseLanguage;
    #own = true;
    /** The last character the units sent in this word read back as. */
    #previous: string | undefined;

    constructor(language: MorseLanguage) {
        this.#language = language;
    }

    /** Words apart here: the signal the space is sent as, in the table being sent; undefined for a word's gap. */
    gap(): Code | undefined {
        this.#previous = undefined;
        return this.#own ? this.#language.space : undefined;
    }

    next(unit: string): Step {
        const byBook = spelledByBook(this.#language, unit);
        if (byBook !== undefined) return this.#sent(byBook, this.#language, undefined);
        const spelling = spell(unit);
        if (spelling?.codes.length === 0) return { spelling, shift: undefined, readsBack: true };
        const here = this.#own ? this.#language : MORSE_LANGUAGES.international;
        const inHere = spelledIn(here, unit, spelling, this.#previous);
        if (inHere !== undefined) return this.#sent(inHere, here, undefined);
        const shift = this.#language.shift;
        if (shift !== undefined) {
            const there = this.#own ? MORSE_LANGUAGES.international : this.#language;
            const inThere = spelledIn(there, unit, spelling, this.#previous);
            if (inThere !== undefined) {
                this.#own = !this.#own;
                return this.#sent(inThere, there, this.#own ? shift.toOwn : shift.toInternational);
            }
        }
        this.#previous = undefined;
        return { spelling, shift: undefined, readsBack: false };
    }

    #sent(spelling: Spelling, table: MorseLanguage, shift: readonly Code[] | undefined): Step {
        this.#previous = readLetters(table, spelling.codes, this.#previous)?.at(-1);
        return { spelling, shift, readsBack: true };
    }
}

/** `text` as it goes to `language`'s tables: its characters composed, and written out as the language spells them to be sent. */
export function asSent(text: string, language: MorseLanguage): string {
    const composed = text.normalize("NFC");
    return language.respell?.(composed) ?? composed;
}

/** The scripts that write Han characters among their own: text with one of them is not Chinese. */
const KANA_OR_HANGUL = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
const HAN = /\p{Script=Han}/u;
/** The languages Han characters are written in besides Chinese: what is read in one is not turned to Chinese by them. */
const WRITES_HAN: ReadonlySet<MorseLanguageId> = new Set(["japanese", "korean"]);

/**
 * Whether reading `text` in `language` may take a codebook: the language is one of the Chinese telegraph code, or the
 * text has Han characters and is none of Japanese or Korean — by the language it is read in, or its other characters.
 */
export function wantsCodebooks(text: string, language: MorseLanguageId): boolean {
    if (isCodebookLanguage(language)) return true;
    return !WRITES_HAN.has(language) && HAN.test(text) && !KANA_OR_HANGUL.test(text);
}

/**
 * The words of `text` that are four figures and nothing more, and that `book` has a character at: read back, each is
 * that character.
 */
function figuresReadAsCharacters(text: string, book: Codebook): number {
    let count = 0;
    let word = "";
    const end = () => {
        if (/^\d{4}$/.test(word) && book.characters.has(word)) count += 1;
        word = "";
    };
    for (const unit of text) {
        if (/^\s$/u.test(unit) || book.numbers.has(unit)) end();
        else word += narrow(unit);
    }
    end();
    return count;
}

/**
 * How well `language` carries `text`: the characters it does not read back, and the shifts it takes. A Han character
 * the language has no signals for is not read back where a book at hand has it; a language of the Chinese telegraph
 * code carries no text with kana or Hangul in it.
 */
function cost(text: string, language: MorseLanguageId, languages: Languages): readonly [number, number] {
    const table = languages[language];
    const sent = asSent(text, table);
    if (isCodebookLanguage(language) && KANA_OR_HANGUL.test(sent)) return [Infinity, 0];
    const inABook = (unit: string) => CODEBOOK_LANGUAGE_IDS.some((id) => languages[id].codebook?.numbers.has(unit));
    const sending = new Sending(table);
    let lost = table.codebook === undefined ? 0 : figuresReadAsCharacters(sent, table.codebook);
    let shifts = 0;
    for (const unit of unitsOf(sent)) {
        if (/^\s$/u.test(unit)) {
            sending.gap();
            continue;
        }
        const step = sending.next(unit);
        if (step.spelling === undefined ? inABook(unit) : !step.readsBack) lost += 1;
        if (step.shift !== undefined) shifts += 1;
    }
    return [lost, shifts];
}

/** Whether `language` reads every character of `text` that goes into Morse back as itself. */
export function readsAllBack(text: string, language: MorseLanguageId, languages: Languages = MORSE_LANGUAGES): boolean {
    return cost(text, language, languages)[0] === 0;
}

/**
 * The language to read `text`, gone into Morse, back in: the one that reads back the most of its characters, with the
 * fewest shifts — `current` when none does better. What is read in Japanese or Korean is not turned to Chinese: its
 * Han characters are that language's.
 */
export function languageFor(
    text: string,
    current: MorseLanguageId,
    languages: Languages = MORSE_LANGUAGES,
): MorseLanguageId {
    let best = current;
    let bestCost = cost(text, current, languages);
    for (const id of MORSE_LANGUAGE_IDS) {
        if (isCodebookLanguage(id) && WRITES_HAN.has(current)) continue;
        const [lost, shifts] = cost(text, id, languages);
        if (lost < bestCost[0] || (lost === bestCost[0] && shifts < bestCost[1])) {
            best = id;
            bestCost = [lost, shifts];
        }
    }
    return best;
}
