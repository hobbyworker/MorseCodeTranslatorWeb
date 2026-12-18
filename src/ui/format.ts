// How values go into the words, an explanation's text into its runs — code, right-to-left words, and the rest — and a
// character shown by itself. Pure, so the tests read it.

/** `text` with each `{name}` replaced by `values[name]`; a placeholder without a value stays as written. */
export function fill(text: string, values: Readonly<Record<string, string | number>> = {}): string {
    return text.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
        const value = values[name];
        return value === undefined ? placeholder : String(value);
    });
}

/**
 * `character` as it is shown by itself, on a key or in a chart: a mark written over or under a letter (Thai ั ่) on a
 * no-break space, as Unicode shows a mark without its letter — a font may draw its dotted circle there; a space as ␣.
 */
export function alone(character: string): string {
    if (character === " ") return "␣";
    return /^\p{M}/u.test(character) ? `\u00a0${character}` : character;
}

/**
 * A run of explaining text: code — written between backticks — or a word of a right-to-left script, to be set apart
 * (isolated) so that the marks and code around it stay where they are written; or plain.
 */
export interface Run {
    readonly text: string;
    readonly code: boolean;
    readonly isolated: boolean;
}

/** A word of Hebrew or Arabic script — letters, their marks and figures, and the presentation forms. */
const RIGHT_TO_LEFT_WORD = /([\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]+)/u;

/** `text` in runs: the code between backticks, and each right-to-left word, apart from the rest. */
export function runsOf(text: string): readonly Run[] {
    return text
        .split("`")
        .flatMap((part, index) =>
            index % 2 === 1
                ? [{ text: part, code: true, isolated: false }]
                : part
                      .split(RIGHT_TO_LEFT_WORD)
                      .map((piece, at) => ({ text: piece, code: false, isolated: at % 2 === 1 })),
        )
        .filter((run) => run.text !== "");
}

/** Whether `code` is a signal: dots and dashes, two or more, letters a space apart. */
export function isSignal(code: string): boolean {
    return /^[.\- ]+$/.test(code) && code.replace(/ /g, "").length >= 2;
}

/**
 * `text`, in `language`, and its last character (a grapheme, so a mark stays on its letter), apart — what goes before
 * an icon, and what is kept on one line with it.
 */
export function lastApart(text: string, language: string): readonly [string, string] {
    const graphemes = [...new Intl.Segmenter(language, { granularity: "grapheme" }).segment(text)];
    const last = graphemes.at(-1)?.segment ?? "";
    return [text.slice(0, text.length - last.length), last];
}
