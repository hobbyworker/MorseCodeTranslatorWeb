// Vietnamese's telegraph spelling: the letters with marks and the tone marks written out in plain letters, which then
// go in the International code. Vietnam's regulations on the telegraph and the telephone of 1961 (Decree 44-CP of the
// Government Council, art. 30) lay it down for a telegram in Vietnamese that does not write its marks: nine letters
// and five tone marks, each by the letters that stand for it. đ is written d, so the plain d is written z.
//
// The regulations do not say where a tone's letter goes: here it is the end of its word, so the word's own letters
// stay in the order they are written. Nor do they say what a text with words of another language does: here a text
// with no Vietnamese mark in it has nothing to write out and goes as it is written — its d as d — and a text with one
// is taken as Vietnamese, every d in it written z.

/** The letters the regulations name, by the plain letters each is written as. ươ is one of them: wo, not w and ow. */
export const VIETNAMESE_LETTERS: ReadonlyMap<string, string> = new Map([
    ["ă", "aw"],
    ["â", "aa"],
    ["d", "z"],
    ["đ", "d"],
    ["ê", "ee"],
    ["ô", "oo"],
    ["ơ", "ow"],
    ["ư", "w"],
    ["ươ", "wo"],
]);

/** The tone marks — sắc, huyền, hỏi, ngã, nặng — by the letter each is written as. */
export const VIETNAMESE_TONES: ReadonlyMap<string, string> = new Map([
    ["́", "s"],
    ["̀", "f"],
    ["̉", "r"],
    ["̃", "x"],
    ["̣", "j"],
]);

/** The letters a tone mark is written over, without their marks. */
const VOWELS: ReadonlySet<string> = new Set("aeiouy");
/** What ơ adds after ư, the two being written wo. */
const AFTER_U_HORN = VIETNAMESE_LETTERS.get("ươ")!.slice(VIETNAMESE_LETTERS.get("ư")!.length);
/** A word: Latin letters and the marks on them, one after another. */
const WORD = /\p{Script=Latin}[\p{Script=Latin}̀-ͯ]*/gu;
/** A letter, and the marks on it. */
const LETTER = /([^̀-ͯ])([̀-ͯ]*)/gu;

/**
 * `word` in the telegraph spelling: each Vietnamese letter with marks as its plain letters, and the letters of its
 * tones after them; the plain d as z where `swapped`. A letter that is not Vietnamese's — a mark on a consonant, a
 * mark Vietnamese does not write — stays as written.
 */
function spellWord(word: string, swapped: boolean): string {
    let letters = "";
    let tones = "";
    let before = "";
    for (const [written, base = "", marks = ""] of word.normalize("NFD").matchAll(LETTER)) {
        const tone = [...marks].filter((mark) => VIETNAMESE_TONES.has(mark));
        const shape = [...marks].filter((mark) => !VIETNAMESE_TONES.has(mark)).join("");
        const letter = (base.toLowerCase() + shape).normalize("NFC");
        const vowel = VOWELS.has(base.toLowerCase());
        const as = vowel ? (shape === "" ? letter : VIETNAMESE_LETTERS.get(letter)) : VIETNAMESE_LETTERS.get(letter);
        if (as === undefined || tone.length > 1 || (!vowel && marks !== "") || (letter === "d" && !swapped)) {
            letters += written.normalize("NFC");
            before = "";
            continue;
        }
        if (letter === "ơ" && before === "ư") letters += AFTER_U_HORN;
        else letters += marks === "" && as === letter ? written : as;
        tones += tone.map((mark) => VIETNAMESE_TONES.get(mark)!).join("");
        before = letter;
    }
    return letters + tones;
}

/**
 * `text` with its words in the telegraph spelling, where it has a Vietnamese mark; as it is, where it has none. What
 * is not a word of Latin letters stays as it is.
 */
export function spellVietnamese(text: string): string {
    const marked = [...text.matchAll(WORD)].some(([word]) => spellWord(word, false) !== word.normalize("NFC"));
    return marked ? text.replace(WORD, (word) => spellWord(word, true)) : text;
}
