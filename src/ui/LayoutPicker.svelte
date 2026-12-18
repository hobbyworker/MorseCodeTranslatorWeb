<!--
    The layout: the two boxes side by side or one above the other, and which comes first — each choice drawn as a small
    picture of the boxes, its name given to screen readers and shown on hover.
-->
<script lang="ts">
    import { LAYOUT_SHAPES, LAYOUTS, type ChoicesModel, type Layout } from "$presentation";
    import type { WordKey, Words } from "./words.svelte";

    let { choices, words }: { choices: ChoicesModel; words: Words } = $props();

    const NAME: Readonly<Record<Layout, WordKey>> = {
        textBesideMorse: "layoutTextBesideMorse",
        morseBesideText: "layoutMorseBesideText",
        textOverMorse: "layoutTextOverMorse",
        morseOverText: "layoutMorseOverText",
    };
</script>

<div class="layout" role="group" aria-label={words.t("layoutLabel")}>
    <span class="name" aria-hidden="true">{words.t("layoutLabel")}</span>
    {#each LAYOUTS as each (each)}
        <button
            type="button"
            class="shape"
            class:stacked={LAYOUT_SHAPES[each].stacked}
            class:morse-first={LAYOUT_SHAPES[each].morseFirst}
            aria-pressed={$choices.layout === each}
            aria-label={words.t(NAME[each])}
            title={words.t(NAME[each])}
            onclick={() => choices.choose("layout", each)}
        >
            <span class="cell" aria-hidden="true">Aa</span><span class="cell morse" aria-hidden="true">·−</span>
        </button>
    {/each}
</div>

<style>
    .layout {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: flex-end;
        gap: 6px;
        margin-block-end: 12px;
    }

    .name {
        margin-inline-end: 4px;
        color: var(--mct-dim);
        font-size: 13px;
        font-weight: 600;
    }

    .shape {
        display: inline-grid;
        grid-template-columns: 1fr 1fr;
        gap: 2px;
        box-sizing: border-box;
        width: 46px;
        height: 34px;
        padding: 4px;
        border: 1px solid var(--mct-line);
        border-radius: 8px;
        background: var(--mct-field);
        color: var(--mct-dim);
        cursor: pointer;
    }

    .shape.stacked {
        grid-template-columns: 1fr;
        grid-template-rows: 1fr 1fr;
    }

    .shape.morse-first .morse {
        order: -1;
    }

    .shape:hover {
        color: var(--mct-fg);
    }

    .shape[aria-pressed="true"] {
        border-color: var(--mct-accent);
        box-shadow: inset 0 0 0 1px var(--mct-accent);
        color: var(--mct-accent);
    }

    .shape:focus-visible {
        outline: 2px solid var(--mct-accent);
        outline-offset: 2px;
    }

    .cell {
        display: grid;
        place-items: center;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
        border: 1px solid currentColor;
        border-radius: 3px;
        font-size: 8px;
        font-weight: 700;
        line-height: 1;
    }

    .cell.morse {
        font-family: var(--mct-mono);
        letter-spacing: 0.05em;
    }
</style>
