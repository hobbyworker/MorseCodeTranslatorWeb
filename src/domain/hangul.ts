// Hangul in Morse. The signals are Korea's: the regulation on operating radio stations (무선국의 운용 등에 관한 규정,
// a notice of the Central Radio Management Office), Annex 1, 1. 가 — fourteen consonants and twelve vowels, each the
// signal of one of the International code's letters. A syllable is sent as its letters in writing order: a doubled or
// joined letter (ㄲ, ㅘ, ㄳ) as the two letters it is made of, and ㅒ, ㅖ, which have no signal, as ㅑ ㅣ and ㅕ ㅣ.
// Syllables are five dots apart (morse.ts writes the gap as two spaces); Morse read without those gaps is joined into
// syllables as a Korean keyboard joins letters typed one after another.

import type { Code } from "./code-table";

/** The letters of the regulation and their signals. */
export const HANGUL: ReadonlyMap<string, Code> = new Map([
    // (1) Consonants
    ["ㄱ", ".-.."],
    ["ㄴ", "..-."],
    ["ㄷ", "-..."],
    ["ㄹ", "...-"],
    ["ㅁ", "--"],
    ["ㅂ", ".--"],
    ["ㅅ", "--."],
    ["ㅇ", "-.-"],
    ["ㅈ", ".--."],
    ["ㅊ", "-.-."],
    ["ㅋ", "-..-"],
    ["ㅌ", "--.."],
    ["ㅍ", "---"],
    ["ㅎ", ".---"],
    // (2) Vowels
    ["ㅏ", "."],
    ["ㅑ", ".."],
    ["ㅓ", "-"],
    ["ㅕ", "..."],
    ["ㅗ", ".-"],
    ["ㅛ", "-."],
    ["ㅜ", "...."],
    ["ㅠ", ".-."],
    ["ㅡ", "-.."],
    ["ㅣ", "..-"],
    ["ㅐ", "--.-"],
    ["ㅔ", "-.--"],
]);

/** The letters made of two of the regulation's, and the two, in writing order — how each is sent. */
export const MADE_OF: ReadonlyMap<string, string> = new Map([
    ["ㄲ", "ㄱㄱ"],
    ["ㄸ", "ㄷㄷ"],
    ["ㅃ", "ㅂㅂ"],
    ["ㅆ", "ㅅㅅ"],
    ["ㅉ", "ㅈㅈ"],
    ["ㄳ", "ㄱㅅ"],
    ["ㄵ", "ㄴㅈ"],
    ["ㄶ", "ㄴㅎ"],
    ["ㄺ", "ㄹㄱ"],
    ["ㄻ", "ㄹㅁ"],
    ["ㄼ", "ㄹㅂ"],
    ["ㄽ", "ㄹㅅ"],
    ["ㄾ", "ㄹㅌ"],
    ["ㄿ", "ㄹㅍ"],
    ["ㅀ", "ㄹㅎ"],
    ["ㅄ", "ㅂㅅ"],
    ["ㅒ", "ㅑㅣ"],
    ["ㅖ", "ㅕㅣ"],
    ["ㅘ", "ㅗㅏ"],
    ["ㅙ", "ㅗㅐ"],
    ["ㅚ", "ㅗㅣ"],
    ["ㅝ", "ㅜㅓ"],
    ["ㅞ", "ㅜㅔ"],
    ["ㅟ", "ㅜㅣ"],
    ["ㅢ", "ㅡㅣ"],
]);

/** A letter written out in the regulation's letters, and back. */
const SPELLING = (letter: string) => MADE_OF.get(letter) ?? letter;
const JOINED: ReadonlyMap<string, string> = new Map([...MADE_OF].map(([letter, parts]) => [parts, letter]));
const join = (parts: string) => JOINED.get(parts) ?? parts;

/** The letters a syllable starts, holds and ends with, in Unicode's order (Hangul Syllables, U+AC00). */
const INITIALS = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
const VOWELS = [..."ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"];
const FINALS = ["", ..."ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"];
const FIRST = 0xac00;
const LAST = 0xd7a3;

/** The same, written out in the regulation's letters, to tell a joining that makes a letter. */
const STARTS: ReadonlySet<string> = new Set(INITIALS.map(SPELLING));
const MIDDLES: ReadonlySet<string> = new Set(VOWELS.map(SPELLING));
const ENDS: ReadonlySet<string> = new Set(FINALS.map(SPELLING));
const CONSONANT: ReadonlySet<string> = new Set(INITIALS.filter((letter) => !MADE_OF.has(letter)));

/** `character` — a syllable or a letter of Hangul — as the regulation's letters it is sent as; undefined when it is none. */
export function spellHangul(character: string): readonly string[] | undefined {
    const point = character.codePointAt(0) ?? 0;
    if (character.length === 1 && point >= FIRST && point <= LAST) {
        const index = point - FIRST;
        const initial = INITIALS[Math.floor(index / (21 * 28))]!;
        const vowel = VOWELS[Math.floor(index / 28) % 21]!;
        const final = FINALS[index % 28]!;
        return [...SPELLING(initial), ...SPELLING(vowel), ...SPELLING(final)];
    }
    if (HANGUL.has(character)) return [character];
    const parts = MADE_OF.get(character);
    return parts === undefined ? undefined : [...parts];
}

/**
 * The regulation's `letters`, in the order sent, joined into syllables: a vowel after a consonant makes a syllable, the
 * consonants after it end it, and a vowel after those takes the last of them to start the next one — as a Korean keyboard
 * joins letters typed one after another. Two of the same consonant before any vowel start a syllable together (ㄱ ㄱ ㅏ is
 * 까). What makes no syllable stays a letter.
 */
export function joinHangul(letters: readonly string[]): string {
    let text = "";
    let initial = "";
    let vowel = "";
    let final = "";
    const close = () => {
        text += syllable(initial, vowel, final);
        initial = vowel = final = "";
    };
    for (const letter of letters) {
        if (CONSONANT.has(letter)) {
            if (vowel === "") {
                if (initial !== "" && STARTS.has(initial + letter)) initial += letter;
                else {
                    if (initial !== "") close();
                    initial = letter;
                }
            } else if (initial !== "" && ENDS.has(final + letter)) final += letter;
            else {
                close();
                initial = letter;
            }
        } else if (vowel === "") vowel = letter;
        else if (final === "" && MIDDLES.has(vowel + letter)) vowel += letter;
        else if (final !== "") {
            const moved = final.slice(-1);
            final = final.slice(0, -1);
            close();
            initial = moved;
            vowel = letter;
        } else {
            close();
            vowel = letter;
        }
    }
    if (initial !== "" || vowel !== "") close();
    return text;
}

/** A syllable from the letters it starts, holds and ends with; a letter alone when it has no vowel or no consonant. */
function syllable(initial: string, vowel: string, final: string): string {
    if (vowel === "") return join(initial);
    if (initial === "") return join(vowel);
    const start = INITIALS.indexOf(join(initial));
    const middle = VOWELS.indexOf(join(vowel));
    const end = FINALS.indexOf(final === "" ? "" : join(final));
    return String.fromCodePoint(FIRST + (start * 21 + middle) * 28 + end);
}
