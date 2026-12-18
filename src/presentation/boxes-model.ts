// The two boxes: text and Morse, either written in, the other showing what it reads as. Morse comes in by hand too — the
// keys, the telegraph key, a recording, the microphone — always into the Morse box, the text box following. What a key
// or the microphone is still keying is drawn at the end of the Morse box and read again as it goes.
//
// Text goes into Morse whatever its script; Morse is read back in one language. It starts as the page's. Text written in
// moves it to the one that reads the text back best — the most characters, then the fewest shifts — so Morse added after
// the text reads on in the text's language; a language chosen reads the Morse box again. A language with a shift sends
// mixed text with the shift where it turns between scripts; the keys type in the table the Morse box ends in. The
// Chinese telegraph codebooks come later than the rest — `useLanguages` — and what the boxes hold is read again then.
//
// What goes in at the end of a box — the keys and the microphone always add there — has both boxes show their ends, so
// what is written and what it reads as stay in sight.

import {
    addLetter,
    addShift,
    addSignal,
    decode,
    encode,
    endLetter,
    endSyllable,
    endWord,
    languageFor,
    MORSE_LANGUAGES,
    readsAllBack,
    NOTATIONS,
    removeLast,
    renotate,
    tableAtEnd,
    timeline,
    type Keyed,
    type Languages,
    type MorseLanguageId,
    type Notation,
    type NotationId,
    type Removal,
    type Signal,
} from "$domain";
import { Store } from "./store";

/** What stands for a character or a group with no counterpart on the other side. */
export const UNKNOWN_MARK = "#";

export interface BoxesView {
    readonly text: string;
    readonly morse: string;
    /** The box written in last; the other shows what it reads as. */
    readonly source: "text" | "morse";
    /** Whether the Morse box holds a signal to play. */
    readonly playable: boolean;
    /** The language Morse is read back in. */
    readonly language: MorseLanguageId;
    /** Whether the text written holds characters the language does not read back — of another script. */
    readonly mixed: boolean;
    /** The table the keys type in: the language's own, or the International after a shift. */
    readonly typing: MorseLanguageId;
    /** Whether what was written went in at the end of its box: the boxes then show their ends. */
    readonly atEnd: boolean;
}

export class BoxesModel {
    readonly #store: Store<BoxesView>;
    #notation: Notation;
    /** The languages' tables: the Chinese ones' books are in them once they are at hand. */
    #languages: Languages = MORSE_LANGUAGES;
    /** While a key or the microphone is keying: the Morse before it began, and what it has settled since. */
    #live: { readonly base: string; settled: string } | null = null;

    constructor(notation: NotationId, language: MorseLanguageId = "international") {
        this.#notation = NOTATIONS[notation];
        this.#store = new Store<BoxesView>({
            text: "",
            morse: "",
            source: "text",
            playable: false,
            language,
            mixed: false,
            typing: language,
            atEnd: false,
        });
    }

    /** Whether the language Morse is read in gathers letters into syllables. */
    get syllables(): boolean {
        return this.#languages[this.#store.view.language].syllables;
    }

    get view(): BoxesView {
        return this.#store.view;
    }

    subscribe(run: (view: BoxesView) => void): () => void {
        return this.#store.subscribe(run);
    }

    /** The text box was written in — at its end when `atEnd`. */
    editText(text: string, atEnd = false): void {
        this.#live = null;
        const language = languageFor(text, this.#store.view.language, this.#languages);
        const { morse } = encode(text, this.#notation, UNKNOWN_MARK, this.#languages[language]);
        const mixed = !readsAllBack(text, language, this.#languages);
        const typing = typingIn(morse, language);
        this.#store.set({ text, morse, source: "text", playable: playable(morse), language, mixed, typing, atEnd });
    }

    /** Reads Morse back in `language` from now on, and reads the Morse box again. */
    useLanguage(language: MorseLanguageId): void {
        const view = this.#store.view;
        if (language === view.language) return;
        this.#live = null;
        this.#store.set({ ...view, language, typing: typingIn(view.morse, language), atEnd: false });
        if (view.morse !== "") this.#show(view.morse, false);
    }

    /** Reads with `languages` from now on — the Chinese codebooks have come — and reads what the boxes hold again. */
    useLanguages(languages: Languages): void {
        this.#languages = languages;
        const view = this.#store.view;
        if (view.source === "text") {
            if (view.text !== "") this.editText(view.text, false);
        } else if (view.morse !== "") this.#show(view.morse, false);
    }

    /** The page's language, read in while nothing is written. */
    usePageLanguage(language: MorseLanguageId): void {
        const view = this.#store.view;
        if (view.text === "" && view.morse === "")
            this.#store.set({ ...view, language, typing: language, atEnd: false });
    }

    /** The Morse box was written in — at its end when `atEnd`. */
    editMorse(morse: string, atEnd = false): void {
        this.#live = null;
        this.#show(morse, atEnd);
    }

    /** Morse read from somewhere else — a recording — in place of what the box held. */
    putMorse(morse: string): void {
        this.editMorse(renotate(morse, this.#notation));
    }

    /** Draws dots and dashes in `notation` from now on, and redraws the Morse box. */
    useNotation(notation: NotationId): void {
        this.#notation = NOTATIONS[notation];
        const view = this.#store.view;
        if (view.source === "text") this.editText(view.text, false);
        else this.editMorse(renotate(view.morse, this.#notation), false);
    }

    /** A key: a dot or a dash, added to the letter the Morse ends with. */
    signal(signal: Signal): void {
        this.#key(addSignal(this.#store.view.morse, signal, this.#notation));
    }

    /** A key: `character`'s signal in the table the keys type in, a letter of its own. */
    character(character: string): void {
        const code = this.#languages[this.#store.view.typing].keys.get(character);
        if (code !== undefined) this.#key(addLetter(this.#store.view.morse, code, this.#notation));
    }

    /** A key: the language's shift, turning the keys to the other table. */
    shift(): void {
        const { morse, language } = this.#store.view;
        this.#key(addShift(morse, this.#languages[language], this.#notation));
    }

    /** A key: the letter ended. */
    endLetter(): void {
        this.#key(endLetter(this.#store.view.morse));
    }

    /** A key: the syllable ended. */
    endSyllable(): void {
        this.#key(endSyllable(this.#store.view.morse));
    }

    /** A key: the word ended. */
    endWord(): void {
        this.#key(endWord(this.#store.view.morse));
    }

    /** A key: the end taken back, a signal's worth or a letter's. */
    remove(by: Removal): void {
        this.#key(removeLast(this.#store.view.morse, by));
    }

    /** What a key or the microphone keyed: settled Morse added, and the letter still being keyed drawn after it. */
    hear(keyed: Keyed): void {
        const live = (this.#live ??= { base: endLetter(this.#store.view.morse), settled: "" });
        live.settled += renotate(keyed.settled, this.#notation);
        const morse = live.base + live.settled + renotate(keyed.letter, this.#notation);
        if (morse !== this.#store.view.morse) this.#show(morse, true);
    }

    /** The key or the microphone has stopped keying: what comes next starts after what the box holds. */
    rest(): void {
        this.#live = null;
    }

    clear(): void {
        this.#store.clear();
    }

    /** Morse a key wrote — always at the end. */
    #key(morse: string): void {
        this.editMorse(morse, true);
    }

    #show(morse: string, atEnd: boolean): void {
        const { language } = this.#store.view;
        const { text } = decode(morse, this.#languages[language], UNKNOWN_MARK);
        const typing = typingIn(morse, language);
        const view: BoxesView = {
            text,
            morse,
            source: "morse",
            playable: playable(morse),
            language,
            mixed: false,
            typing,
            atEnd,
        };
        this.#store.set(view);
    }
}

function typingIn(morse: string, language: MorseLanguageId): MorseLanguageId {
    return tableAtEnd(morse, MORSE_LANGUAGES[language]).id;
}

function playable(morse: string): boolean {
    return timeline(morse, 1).tones.length > 0;
}
