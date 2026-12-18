// The domain: the International Morse code, Korea's, Japan's, Russian, Arabic and Thai, the letters of the languages
// written in Latin letters beyond the International code's, Vietnamese's telegraph spelling, and the Chinese telegraph
// code's numbers; text into Morse and back in a language, how long the signals last, the sound as a file, and Morse
// read from marks — a key — and from sound.

export { ARABIC, ARABIC_FIGURES, ARABIC_SENT_AS, spellArabic } from "./arabic";
export { CHARACTERS, FIGURES, LETTERS, MARKS, READINGS, SAME_CHARACTERS, SIGNALS, type Code } from "./code-table";
export {
    cellCharacter,
    cellNumber,
    CHINESE_MARKS,
    codebookOf,
    EMPTY_CELL,
    figureCodes,
    type Codebook,
    type CodebookTable,
} from "./codebook";
export { CYRILLIC, SENT_AS, spellCyrillic } from "./cyrillic";
export { HANGUL, joinHangul, MADE_OF, spellHangul } from "./hangul";
export { HALF_VOICED, joinKana, KANA, KANA_MARKS, KANJI_FIGURES, spellKana, VOICED } from "./kana";
export { fitDot, MarkReader, type Keyed, type KeySpeed } from "./keying";
export {
    FRENCH,
    ITU_LETTERS,
    LATIN,
    LATIN_LANGUAGE_IDS,
    plain,
    POLISH,
    type LatinLanguageId,
    type LatinTable,
} from "./latin";
export {
    asSent,
    CODEBOOK_LANGUAGE_IDS,
    EG_EG,
    HORE,
    isCodebookLanguage,
    languageFor,
    MORSE_LANGUAGE_IDS,
    MORSE_LANGUAGES,
    RATA,
    readingOf,
    readLetters,
    readsAllBack,
    SHIFT,
    spell,
    THO_THO,
    unitsOf,
    wantsCodebooks,
    withCodebooks,
    type CodebookLanguageId,
    type CodebookTables,
    type Languages,
    type MarkOver,
    type MorseLanguage,
    type MorseLanguageId,
    type Shift,
    type Spelling,
    type Turn,
} from "./languages";
export {
    addLetter,
    addShift,
    addSignal,
    decode,
    encode,
    endLetter,
    endSyllable,
    endWord,
    notate,
    NOTATIONS,
    parseMorse,
    removeLast,
    renotate,
    shiftSignals,
    tableAtEnd,
    type Decoded,
    type Encoded,
    type Group,
    type MorseLine,
    type MorseWord,
    type Notation,
    type NotationId,
    type Removal,
    type Signal,
} from "./morse";
export { decibels, powerAt, powerSpectrum } from "./spectrum";
export {
    spellThai,
    THAI,
    THAI_FIGURES,
    THAI_SENT_AS,
    THAI_SHARED,
    THAI_SPACE,
    THAI_SPACE_ALSO,
    THAI_MARKS_OVER,
    thaiFigure,
} from "./thai";
export { dotLength, PARIS, speedOf, timeline, type Timeline, type Tone } from "./timing";
export { spellVietnamese, VIETNAMESE_LETTERS, VIETNAMESE_TONES } from "./vietnamese";
export { drawTones, TONE_EDGE, TONE_VOLUME, WAVE_QUIET, WAVE_RATE } from "./wave";
export {
    findTone,
    readRecording,
    START_WPM,
    TONE_BAND,
    ToneListener,
    type Loudness,
    type RecordingReading,
    type Run,
} from "./tones";
