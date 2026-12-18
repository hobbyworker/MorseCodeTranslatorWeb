<!--
    The explanations: the list of pages — one for each language Morse is read back in — beside the page when there is
    room, a drop-down above it when not; and the page chosen: its headings, paragraphs and lists, the charts of the
    language's signals drawn as the Morse box draws them, and the documents it rests on. A language of the Chinese
    telegraph code shows its book, once it is fetched: a thousand numbers folded away at a time, each hundred the page
    the book prints — ten rows of ten, a row's three figures and a column's one making a number. Which page is the
    tool's; the words are the explanations' own, in the language shown.
-->
<script lang="ts">
    import {
        cellNumber,
        chartGroup,
        EMPTY_CELL,
        isCodebookLanguage,
        isRightToLeft,
        MORSE_LANGUAGE_IDS,
        notate,
        NOTATIONS,
        renotate,
        type CodebookTables,
        type NotationId,
        type SectionView,
        type ToolModel,
    } from "$presentation";
    import type { Shown } from "./explanations.svelte";
    import { alone, isSignal, runsOf } from "./format";

    let {
        tool,
        view,
        notation,
        shown,
        codebooks,
    }: {
        tool: ToolModel<File>;
        view: SectionView;
        notation: NotationId;
        shown: Shown;
        codebooks: CodebookTables | null;
    } = $props();

    const table = $derived(shown.table);
    const drawn = $derived(NOTATIONS[notation]);
    const page = $derived(table.pages[view.page]);

    /** The rows of the page's book, a hundred characters each; none for a language with no book, or before it is fetched. */
    const bookRows = $derived(isCodebookLanguage(view.page) ? (codebooks?.[view.page].rows ?? []) : []);
    /** The book by thousands: each its hundreds, and a hundred its ten rows of ten. */
    const thousands = $derived(
        Array.from({ length: Math.ceil(bookRows.length / 10) }, (_, thousand) =>
            bookRows.slice(thousand * 10, thousand * 10 + 10).map((row, at) => {
                const characters = [...row];
                return {
                    hundred: thousand * 10 + at,
                    rows: Array.from({ length: 10 }, (_, ten) => characters.slice(ten * 10, ten * 10 + 10)),
                };
            }),
        ),
    );
    /** The thousands unfolded: a folded one draws none of its cells. */
    let unfolded: Record<string, boolean> = $state({});
    const COLUMNS = [...Array(10).keys()];

    function chosen(value: string): void {
        const language = MORSE_LANGUAGE_IDS.find((each) => each === value);
        if (language) tool.explain(language);
    }

    let article: HTMLElement | undefined = $state();
    // Each asking shows the page from its top — scrolled to, when its top is above the window.
    $effect(() => {
        void view.asked;
        if (!article || article.getBoundingClientRect().top >= 0) return;
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        article.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
    });
</script>

{#snippet text(value: string)}
    {#each runsOf(value) as run, index (index)}
        {#if run.isolated}<bdi>{run.text}</bdi>{:else if !run.code}{run.text}{:else if isSignal(run.text)}<code
                class="signal"
                dir="ltr"
            >
                {renotate(run.text, drawn)}
            </code>{:else}<code dir="ltr">{run.text}</code>{/if}
    {/each}
{/snippet}

<div class="explain" lang={shown.language} dir={isRightToLeft(shown.language) ? "rtl" : "ltr"}>
    <nav class="list" aria-label={table.list}>
        <ul>
            {#each MORSE_LANGUAGE_IDS as each (each)}
                <li>
                    <button
                        type="button"
                        class="entry"
                        aria-current={view.page === each ? "page" : undefined}
                        onclick={() => tool.explain(each)}
                    >
                        <span class="name">{table.pages[each].title}</span>
                        <span class="what">{table.pages[each].summary}</span>
                    </button>
                </li>
            {/each}
        </ul>
    </nav>
    <select
        class="narrow"
        aria-label={table.list}
        value={view.page}
        onchange={(event) => chosen(event.currentTarget.value)}
    >
        {#each MORSE_LANGUAGE_IDS as each (each)}
            <option value={each}>{table.pages[each].title}</option>
        {/each}
    </select>
    <article class="page" bind:this={article}>
        <h2>{page.title}</h2>
        {#each page.blocks as block, index (index)}
            {#if "h" in block}
                <h3>{@render text(block.h)}</h3>
            {:else if "p" in block}
                <p>{@render text(block.p)}</p>
            {:else if "list" in block}
                <ul class="points">
                    {#each block.list as item, at (at)}<li>{@render text(item)}</li>{/each}
                </ul>
            {:else if "chart" in block}
                {@const group = chartGroup(view.page, block.chart)}
                {#if group}
                    <section class="chart" aria-label={table.groups[group.id]}>
                        <h4>{table.groups[group.id]}</h4>
                        {#if group.id === "signals"}
                            <ul class="cells wide">
                                {#each group.entries as entry (entry.signal)}
                                    <li class="cell">
                                        <span class="name">{table.signals[entry.signal]}</span>
                                        {#if entry.sameAs}
                                            <span class="same">
                                                <span class="hidden">{table.sameAs}:</span>
                                                <span aria-hidden="true">=</span>
                                                {entry.sameAs}
                                            </span>
                                        {/if}
                                        <code class="code" dir="ltr">
                                            <span class="hidden">{table.code}:</span>
                                            {notate(entry.code, drawn)}
                                        </code>
                                    </li>
                                {/each}
                            </ul>
                        {:else}
                            <ul class="cells" class:wide={group.id === "joined" || group.id === "voiced"}>
                                {#each group.entries as entry (entry.character)}
                                    <li class="cell">
                                        <span class="character">{alone(entry.character)}</span>
                                        {#if entry.sameAs}
                                            <span class="same" dir="ltr">
                                                <span class="hidden">{table.sameAs}:</span>
                                                <span aria-hidden="true">=</span>
                                                {entry.sameAs}
                                            </span>
                                        {:else if entry.madeOf}
                                            <span class="same">
                                                <span class="hidden">{table.madeOf}:</span>
                                                {[...entry.madeOf].join(" + ")}
                                            </span>
                                        {/if}
                                        <code class="code" dir="ltr">
                                            <span class="hidden">{table.code}:</span>
                                            {entry.codes.map((code) => notate(code, drawn)).join(" ")}
                                        </code>
                                    </li>
                                {/each}
                            </ul>
                        {/if}
                    </section>
                {/if}
            {:else if "codebook" in block}
                <div class="book" lang={view.page === "chineseSimplified" ? "zh-Hans" : "zh-Hant"}>
                    {#each thousands as hundreds (hundreds[0]?.hundred)}
                        {@const first = hundreds[0]?.hundred ?? 0}
                        {@const last = hundreds.at(-1)?.hundred ?? first}
                        {@const name = `${view.page}-${first}`}
                        <details ontoggle={(event) => (unfolded[name] = event.currentTarget.open)}>
                            <summary><span dir="ltr">{cellNumber(first, 0)}–{cellNumber(last, 99)}</span></summary>
                            {#if unfolded[name]}
                                <div class="hundreds">
                                    {#each hundreds as hundred (hundred.hundred)}
                                        <table dir="ltr">
                                            <thead>
                                                <tr>
                                                    <td></td>
                                                    {#each COLUMNS as column (column)}<th scope="col">
                                                            {column}
                                                        </th>{/each}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {#each hundred.rows as row, ten (ten)}
                                                    <tr>
                                                        <th scope="row">
                                                            {cellNumber(hundred.hundred, ten * 10).slice(0, 3)}
                                                        </th>
                                                        {#each row as character, at (at)}
                                                            <td>
                                                                {character === EMPTY_CELL
                                                                    ? ""
                                                                    : character.normalize("NFC")}
                                                            </td>
                                                        {/each}
                                                    </tr>
                                                {/each}
                                            </tbody>
                                        </table>
                                    {/each}
                                </div>
                            {/if}
                        </details>
                    {/each}
                </div>
            {:else}
                <ol class="sources">
                    {#each block.sources as source (source.url)}
                        <li>
                            <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a>
                            <span class="by">{source.by}</span>
                            <span class="note">{source.note}</span>
                        </li>
                    {/each}
                </ol>
            {/if}
        {/each}
    </article>
</div>

<style>
    .explain {
        display: grid;
        grid-template-columns: minmax(10em, 15em) minmax(0, 1fr);
        align-items: start;
        gap: 24px;
    }

    .list {
        position: sticky;
        inset-block-start: 8px;
    }

    .list ul {
        display: grid;
        gap: 2px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    /* Each rule on a button or the drop-down starts at .explain, to be stronger than the tool's rule for every button. */
    .explain .entry {
        display: grid;
        box-sizing: border-box;
        width: 100%;
        padding: 6px 10px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: start;
        cursor: pointer;
    }

    .explain .entry:hover {
        background: var(--mct-tint);
    }

    .explain .entry[aria-current="page"] {
        background: color-mix(in srgb, var(--mct-accent) 14%, transparent);
        color: var(--mct-accent);
        font-weight: 600;
    }

    .explain .entry:focus-visible {
        outline: 2px solid var(--mct-accent);
        outline-offset: 2px;
    }

    .entry .what {
        min-width: 0;
        overflow: hidden;
        color: var(--mct-dim);
        font-size: 0.86em;
        font-weight: normal;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .explain .narrow {
        display: none;
        box-sizing: border-box;
        width: 100%;
        padding: 7px 10px;
        border: 1px solid var(--mct-line);
        border-radius: 8px;
        background: var(--mct-field);
        color: var(--mct-fg);
        font: inherit;
        font-weight: 600;
    }

    /* A word with no place to break breaks anywhere rather than widen the page. */
    .page {
        display: grid;
        gap: 12px;
        min-width: 0;
        overflow-wrap: anywhere;
        scroll-margin-block-start: 12px;
    }

    h2,
    h3,
    h4,
    p {
        margin: 0;
    }

    h2 {
        font-size: 1.35em;
        line-height: 1.3;
    }

    h3 {
        margin-block-start: 10px;
        font-size: 1.08em;
    }

    h4 {
        margin-block-end: 6px;
        color: var(--mct-dim);
        font-size: 0.9em;
    }

    code {
        font-family: var(--mct-mono);
        font-size: 0.94em;
    }

    /* Code in a sentence, on a tint of its own, so that a lone dot or dash is seen. */
    p code,
    li code,
    h3 code {
        padding: 1px 5px;
        border-radius: 4px;
        background: var(--mct-tint);
        color: var(--mct-fg);
        font-weight: 600;
    }

    code.signal {
        letter-spacing: 0.06em;
        white-space: nowrap;
    }

    .points {
        display: grid;
        gap: 6px;
        margin: 0;
        padding-inline-start: 1.3em;
    }

    /* A chart: a cell for each character — the character, the International one with its signal or the letters it is
       sent as at the corner, and its signal under them. */
    .cells {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(6.2em, 1fr));
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .cells.wide {
        grid-template-columns: repeat(auto-fill, minmax(10.5em, 1fr));
    }

    .cell {
        position: relative;
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: baseline;
        gap: 2px 6px;
        padding: 6px 9px;
        border: 1px solid var(--mct-line);
        border-radius: 8px;
        background: var(--mct-field);
    }

    .character {
        font-size: 1.15em;
        font-weight: 700;
    }

    .cell .name {
        font-size: 0.9em;
        font-weight: 600;
    }

    .same {
        color: var(--mct-dim);
        font-size: 0.8em;
        white-space: nowrap;
    }

    .code {
        grid-column: 1 / -1;
        color: var(--mct-accent);
        font-weight: 700;
        letter-spacing: 0.08em;
        white-space: nowrap;
    }

    /* A codebook: a thousand numbers to a fold, each hundred a table of ten rows of ten. */
    .book {
        display: grid;
        gap: 6px;
        margin: 12px 0;
    }

    .book details {
        border: 1px solid var(--mct-line);
        border-radius: 8px;
        background: var(--mct-field);
    }

    .book summary {
        padding: 8px 12px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
    }

    .hundreds {
        display: flex;
        flex-wrap: wrap;
        gap: 14px 20px;
        padding: 4px 12px 12px;
    }

    .book table {
        border-collapse: collapse;
        font-variant-numeric: tabular-nums;
    }

    .book th {
        color: var(--mct-dim);
        font-size: 0.8em;
        font-weight: 600;
    }

    .book th[scope="row"] {
        padding-inline-end: 6px;
        text-align: end;
        white-space: nowrap;
    }

    .book td {
        width: 1.75em;
        height: 1.75em;
        padding: 0;
        border: 1px solid var(--mct-line);
        text-align: center;
    }

    .book thead td {
        border: 0;
    }

    .sources {
        display: grid;
        gap: 10px;
        margin: 0;
        padding-inline-start: 1.3em;
    }

    .sources li {
        display: grid;
        gap: 1px;
    }

    .sources a {
        color: var(--mct-accent);
        font-weight: 600;
    }

    .by,
    .note {
        color: var(--mct-dim);
        font-size: 0.9em;
    }

    /* Read out, not shown. */
    .hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }

    /* Narrow: the drop-down above the page in place of the list beside it. */
    @container (width < 640px) {
        .explain {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
        }

        .list {
            display: none;
        }

        .explain .narrow {
            display: block;
        }
    }
</style>
