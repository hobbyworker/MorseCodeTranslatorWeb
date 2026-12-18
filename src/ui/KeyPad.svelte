<!--
    The keys, drawn as keycaps on a keyboard's body: a dot, a dash, the spaces and a backspace — and, or instead, a key
    for each character of the table the keys type in, its signal printed under it, in the rows the presentation's key
    board gives (key-board.ts); a mark on a no-break space, the space as ␣. A language with a shift has a key for it,
    turning the keys to the International letters and back: 한/영, as a Korean keyboard has; for the others, a key named
    for where it turns to.
-->
<script lang="ts">
    import {
        keyBoard,
        notate,
        NOTATIONS,
        type BoxesModel,
        type KeyPad,
        type MorseLanguageId,
        type NotationId,
        type ShiftTo,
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

    /** The shift key's name, by where it turns the keys. */
    const SHIFT_WORDS: Readonly<Record<ShiftTo, WordKey>> = {
        either: "keyShift",
        latin: "keyToLatin",
        kana: "keyToKana",
        cyrillic: "keyToCyrillic",
        arabic: "keyToArabic",
        thai: "keyToThai",
    };

    const drawn = $derived(NOTATIONS[notation]);
    const board = $derived(keyBoard(language, typing));
</script>

<div class="pads" dir="ltr">
    {#if keys !== "characters"}
        <div class="board signals" style:--keys={board.syllables ? 6 : 5}>
            <button type="button" class="cap big" aria-label={words.t("keyDot")} onclick={() => boxes.signal("dot")}>
                <span class="glyph morse">{drawn.dot}</span>
            </button>
            <button type="button" class="cap big" aria-label={words.t("keyDash")} onclick={() => boxes.signal("dash")}>
                <span class="glyph morse">{drawn.dash}</span>
            </button>
            <button type="button" class="cap" onclick={() => boxes.endLetter()}>
                <span class="word">{words.t(board.syllables ? "keyJamoSpace" : "keyLetterSpace")}</span>
            </button>
            {#if board.syllables}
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
            {#each board.rows as row, index (index)}
                <div class="row">
                    {#each row as key, at (at)}
                        {#if key === null}
                            <span class="cap blank" aria-hidden="true"></span>
                        {:else}
                            <button type="button" class="cap" onclick={() => boxes.character(key.character)}>
                                <span class="glyph">{alone(key.character).toUpperCase()}</span><span class="code morse">
                                    {notate(key.code, drawn)}
                                </span>
                            </button>
                        {/if}
                    {/each}
                </div>
            {/each}
            <div class="row">
                {#if board.shift !== null}
                    <button type="button" class="cap wide" onclick={() => boxes.shift()}>
                        <span class="word">{words.t(SHIFT_WORDS[board.shift.to])}</span><span class="code morse">
                            {board.shift.codes.map((code) => notate(code, drawn)).join(" ")}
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
