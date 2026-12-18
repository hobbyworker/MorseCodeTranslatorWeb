<!--
    The keys, drawn as keycaps on a keyboard's body: a dot, a dash, the spaces and a backspace — and, or instead, a key
    for each character of the table the keys type in, its signal printed under it, the letters where a keyboard has
    them: QWERTY, for Hangul the two-set keyboard's letters, which are the regulation's twenty-six, for Russian ЙЦУКЕН,
    and for Arabic the Arabic keyboard's, ذ, which it has above them, first on the last row; kana in the rows of the
    syllabary (gojūon) — ア カ サ … across, each column's vowels down — a gap where it has no kana; Thai consonants in the
    alphabet's order, which a Thai keyboard scatters over two layers, the vowels, tone marks and signs under them, a mark
    on a no-break space, the space as ␣. A language of Latin letters has its letters where its keyboard has them — QWERTZ
    for German, AZERTY for French, ñ for Spanish, å ö ä for Swedish, ü, ş and ö for Turkish (its Q keyboard) — and the
    rest after the last letter row; Polish its nine in a row of their own; Vietnamese, which is sent in plain letters,
    and Chinese, which is sent in figures, the International keys. A language with a shift has a key for it, turning the keys to the International letters and
    back: 한/영, as a Korean keyboard has; for the others, a key named for where it turns to.
-->
<script lang="ts">
    import {
        FIGURES,
        MARKS,
        MORSE_LANGUAGES,
        notate,
        NOTATIONS,
        type BoxesModel,
        type KeyPad,
        type MorseLanguageId,
        type NotationId,
    } from "$presentation";
    import { alone } from "./format";
    import type { WordKey, Words } from "./words.svelte";

    let {
        boxes,
        keys,
        notation,
        language,
        typing,
        words,
    }: {
        boxes: BoxesModel;
        keys: KeyPad;
        notation: NotationId;
        language: MorseLanguageId;
        typing: MorseLanguageId;
        words: Words;
    } = $props();

    /** A row of keys: the characters, and null where a key's room is left empty. */
    type Row = readonly (string | null)[];
    const kanaRow = (kana: string): Row => [...kana].map((character) => (character === "・" ? null : character));

    /** Each language's keys in the rows of a keyboard: the figures above the letters, the marks below. */
    const ROWS: Readonly<Record<MorseLanguageId, readonly Row[]>> = {
        international: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm"], [...MARKS, "é"]],
        korean: [FIGURES, [..."ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ"], [..."ㅁㄴㅇㄹㅎㅗㅓㅏㅣ"], [..."ㅋㅌㅊㅍㅠㅜㅡ"], MARKS],
        japanese: [
            FIGURES,
            kanaRow("アカサタナハマヤラワン"),
            kanaRow("イキシチニヒミ・リヰ・"),
            kanaRow("ウクスツヌフムユル・・"),
            kanaRow("エケセテネヘメ・レヱ・"),
            kanaRow("オコソトノホモヨロヲ・"),
            [..."゛゜ー、」（）", ...MARKS.filter((mark) => MORSE_LANGUAGES.japanese.keys.has(mark))],
        ],
        chineseSimplified: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm"], [...MARKS, "é"]],
        chineseTraditional: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm"], [...MARKS, "é"]],
        russian: [
            FIGURES,
            [..."ЙЦУКЕНГШЩЗХЪ"],
            [..."ФЫВАПРОЛДЖЭ"],
            [..."ЯЧСМИТЬБЮ"],
            MARKS.filter((mark) => MORSE_LANGUAGES.russian.keys.has(mark)),
        ],
        arabic: [
            FIGURES,
            [..."ضصثقفغعهخحجد"],
            [..."شسيبلاتنمكط"],
            [..."ذءروزظ"],
            MARKS.filter((mark) => MORSE_LANGUAGES.arabic.keys.has(mark)),
        ],
        thai: [
            FIGURES,
            [..."กขคงจฉชซญด"],
            [..."ตถทนบปผฝพฟ"],
            [..."มยรลวสหอฮฤ"],
            [..."ะัาำิีึืุู"],
            [..."เแโใ", "่", "้", "๊", "๋", "ั้", "็"],
            ["์", "ๆ", "ฯ", "ฯลฯ", " "],
            MARKS.filter((mark) => MORSE_LANGUAGES.thai.keys.has(mark)),
        ],
        spanish: [FIGURES, [..."qwertyuiop"], [..."asdfghjklñ"], [..."zxcvbnm", "á", "ü", "ch"], [...MARKS, "é"]],
        french: [FIGURES, [..."azertyuiop"], [..."qsdfghjklm"], [..."wxcvbn", "é", "à", "ç", "ü", "ch"], MARKS],
        portuguese: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm", "á"], [...MARKS, "é"]],
        german: [FIGURES, [..."qwertzuiopü"], [..."asdfghjklöä"], [..."yxcvbnm", "ch"], [...MARKS, "é"]],
        polish: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm", "ü", "ch"], [..."ąćęłńóśźż"], MARKS],
        dutch: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm", "ä", "ö", "ü"], [...MARKS, "é"]],
        swedish: [FIGURES, [..."qwertyuiopå"], [..."asdfghjklöä"], [..."zxcvbnm"], [...MARKS, "é"]],
        turkish: [FIGURES, [..."qwertyuiopü"], [..."asdfghjklş"], [..."zxcvbnmö"], [...MARKS, "é"]],
        vietnamese: [FIGURES, [..."qwertyuiop"], [..."asdfghjkl"], [..."zxcvbnm"], [...MARKS, "é"]],
    };

    /** The shift key's name: while the keys type the language's own letters, and while they type the International. */
    const SHIFT_WORDS: Readonly<Partial<Record<MorseLanguageId, readonly [WordKey, WordKey]>>> = {
        korean: ["keyShift", "keyShift"],
        japanese: ["keyToLatin", "keyToKana"],
        russian: ["keyToLatin", "keyToCyrillic"],
        arabic: ["keyToLatin", "keyToArabic"],
        thai: ["keyToLatin", "keyToThai"],
    };

    const drawn = $derived(NOTATIONS[notation]);
    const syllables = $derived(MORSE_LANGUAGES[language].syllables);
    const shift = $derived(MORSE_LANGUAGES[language].shift);
    /** The shift key's signals — to the International letters while the keys type the language's own, else back. */
    const shiftCodes = $derived(shift && (typing === language ? shift.toInternational : shift.toOwn));
    const shiftWord: WordKey = $derived(SHIFT_WORDS[language]?.[typing === language ? 0 : 1] ?? "keyShift");
    const codeOf = (character: string) => notate(MORSE_LANGUAGES[typing].keys.get(character) ?? "", drawn);
</script>

<div class="pads" dir="ltr">
    {#if keys !== "characters"}
        <div class="board signals" style:--keys={syllables ? 6 : 5}>
            <button type="button" class="cap big" aria-label={words.t("keyDot")} onclick={() => boxes.signal("dot")}>
                <span class="glyph morse">{drawn.dot}</span>
            </button>
            <button type="button" class="cap big" aria-label={words.t("keyDash")} onclick={() => boxes.signal("dash")}>
                <span class="glyph morse">{drawn.dash}</span>
            </button>
            <button type="button" class="cap" onclick={() => boxes.endLetter()}>
                <span class="word">{words.t(syllables ? "keyJamoSpace" : "keyLetterSpace")}</span>
            </button>
            {#if syllables}
                <button type="button" class="cap" onclick={() => boxes.endSyllable()}>
                    <span class="word">{words.t("keySyllableSpace")}</span>
                </button>
            {/if}
            <button type="button" class="cap" onclick={() => boxes.endWord()}>
                <span class="word">{words.t("keyWordSpace")}</span><span class="code">/</span>
            </button>
            <button
                type="button"
                class="cap"
                aria-label={words.t("keyBackspace")}
                onclick={() => boxes.remove("signal")}
            >
                <span class="glyph">⌫</span>
            </button>
        </div>
    {/if}
    {#if keys !== "signals"}
        <div class="board characters">
            {#each ROWS[typing] as row, index (index)}
                <div class="row">
                    {#each row as character, at (at)}
                        {#if character === null}
                            <span class="cap blank" aria-hidden="true"></span>
                        {:else}
                            <button type="button" class="cap" onclick={() => boxes.character(character)}>
                                <span class="glyph">{alone(character).toUpperCase()}</span><span class="code morse">
                                    {codeOf(character)}
                                </span>
                            </button>
                        {/if}
                    {/each}
                </div>
            {/each}
            <div class="row">
                {#if shiftCodes !== undefined}
                    <button type="button" class="cap wide" onclick={() => boxes.shift()}>
                        <span class="word">{words.t(shiftWord)}</span><span class="code morse">
                            {shiftCodes.map((code) => notate(code, drawn)).join(" ")}
                        </span>
                    </button>
                {/if}
                <button type="button" class="cap space" onclick={() => boxes.endWord()}>
                    <span class="word">{words.t("keyWordSpace")}</span><span class="code">/</span>
                </button>
                <button
                    type="button"
                    class="cap"
                    aria-label={words.t("keyBackspace")}
                    onclick={() => boxes.remove("letter")}
                >
                    <span class="glyph">⌫</span>
                </button>
            </div>
        </div>
    {/if}
</div>

<style>
    .pads {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .board {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 12px;
        border-radius: 16px;
        background: linear-gradient(#474747, #303030);
        box-shadow: 0 3px 8px rgb(0 0 0 / 0.3);
    }

    /* The keys alike — one width, one height — in one row, narrower on a narrow page. */
    .board.signals {
        display: grid;
        grid-template-columns: repeat(var(--keys), minmax(0, 100px));
        justify-content: center;
    }

    .signals .cap {
        height: 72px;
    }

    .row {
        display: flex;
        justify-content: center;
        gap: 6px;
    }

    .cap {
        display: flex;
        flex: 0 1 52px;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-width: 0;
        height: 52px;
        padding: 2px;
        border: 1px solid rgb(255 255 255 / 0.15);
        border-radius: 9px;
        background: linear-gradient(#757575, #616161);
        box-shadow: 0 3px 0 #1f1f1f;
        color: white;
        font: inherit;
        line-height: 1.1;
        cursor: pointer;
        touch-action: manipulation;
        user-select: none;
        -webkit-user-select: none;
    }

    .cap:hover {
        background: linear-gradient(#808080, #6b6b6b);
    }

    .cap:active {
        box-shadow: 0 1px 0 #1f1f1f;
        transform: translateY(2px);
    }

    .cap:focus-visible {
        outline: 2px solid var(--mct-accent);
        outline-offset: 2px;
    }

    .cap.blank {
        visibility: hidden;
    }

    .cap.space {
        flex: 0 1 260px;
    }

    .cap.wide {
        flex: 0 1 84px;
    }

    .glyph {
        font-size: 18px;
        font-weight: 600;
        text-shadow: 0 0 2px rgb(0 0 0 / 0.7);
    }

    .big .glyph {
        font-size: 34px;
        line-height: 1;
    }

    .word {
        font-size: 13px;
        font-weight: 500;
    }

    .code {
        overflow: hidden;
        max-width: 100%;
        color: #66db66;
        font-size: 11px;
        font-weight: 700;
        white-space: nowrap;
    }

    .morse {
        font-family: var(--mct-mono);
        letter-spacing: 0.05em;
    }
</style>
