<!--
    The Morse code translator, in two sections. Translating: the layout of the boxes; the text box and the Morse box,
    either written in — beneath the text box the language Morse is read back in and what its table rests on, which opens
    that language's explanations; beneath the Morse box how it is drawn and playing it; and the ways Morse comes in
    besides writing it — keys, the telegraph key, an audio file, the microphone — one shown at a time, its options above
    it. The explanations: why each language's Morse is as it is (Explain.svelte). It draws what the models hold and tells
    them what the user did; its words are the language's (words.svelte.ts). A build of its own adds a part at the end of
    the row of sections (`buttonRowItem`) and at the bottom (`footer`), drawn in the same colours.
-->
<script lang="ts">
    import {
        INPUT_WAYS,
        KEY_PADS,
        KEY_SPEEDS,
        setsSpeed,
        LAYOUT_SHAPES,
        MORSE_LANGUAGE_IDS,
        notate,
        NOTATION_IDS,
        NOTATIONS,
        SECTIONS,
        type BoxesModel,
        type ChoicesModel,
        type InputWay,
        type KeyPad as KeyPadChoice,
        type KeySpeedChoice,
        type MorseLanguageId,
        type PlayerModel,
        type Section,
        type ToolModel,
    } from "$presentation";
    import Explain from "./Explain.svelte";
    import { Explanations } from "./explanations.svelte";
    import { lastApart } from "./format";
    import KeyPad from "./KeyPad.svelte";
    import LayoutPicker from "./LayoutPicker.svelte";
    import MicrophonePanel from "./MicrophonePanel.svelte";
    import Options from "./Options.svelte";
    import Speed from "./Speed.svelte";
    import type { AppButtonRowItem, AppFooter } from "./props";
    import RecordingPanel from "./RecordingPanel.svelte";
    import TelegraphKey from "./TelegraphKey.svelte";
    import type { WordKey, Words } from "./words.svelte";

    let {
        tool,
        choices,
        boxes,
        player,
        way,
        section,
        codebooks,
        words,
        buttonRowItem: ButtonRowItem = null,
        footer: Footer = null,
    }: {
        tool: ToolModel<File>;
        choices: ChoicesModel;
        boxes: BoxesModel;
        player: PlayerModel;
        way: ToolModel<File>["way"];
        section: ToolModel<File>["section"];
        codebooks: ToolModel<File>["codebooks"];
        words: Words;
        buttonRowItem?: AppButtonRowItem | null;
        footer?: AppFooter | null;
    } = $props();

    const t = (key: WordKey) => words.t(key);
    const SECTION_WORD: Readonly<Record<Section, WordKey>> = {
        translate: "sectionTranslate",
        explain: "sectionExplain",
    };
    const WAY_WORD: Readonly<Record<InputWay, WordKey>> = {
        keys: "wayKeys",
        telegraphKey: "wayTelegraphKey",
        recording: "wayRecording",
        microphone: "wayMicrophone",
    };
    const KEYS_WORD: Readonly<Record<KeyPadChoice, WordKey>> = {
        signals: "keysSignals",
        characters: "keysCharacters",
        both: "keysBoth",
    };
    const SPEED_WORD: Readonly<Record<KeySpeedChoice, WordKey>> = { auto: "telegraphAuto", fixed: "telegraphFixed" };
    const LISTEN_SPEED_WORD: Readonly<Record<KeySpeedChoice, WordKey>> = { auto: "listenAuto", fixed: "listenFixed" };
    /** A language by its own name, as a list of languages writes it; the International code by the page's words. */
    const OWN_NAME: Readonly<Partial<Record<MorseLanguageId, string>>> = {
        korean: "한국어",
        japanese: "日本語",
        chineseSimplified: "简体中文",
        chineseTraditional: "繁體中文",
        russian: "Русский",
        arabic: "العربية",
        thai: "ไทย",
        spanish: "Español",
        french: "Français",
        portuguese: "Português",
        german: "Deutsch",
        polish: "Polski",
        dutch: "Nederlands",
        swedish: "Svenska",
        turkish: "Türkçe",
        vietnamese: "Tiếng Việt",
    };
    const languageName = (id: MorseLanguageId) => OWN_NAME[id] ?? t("languageInternational");
    const BASIS_WORD: Readonly<Record<MorseLanguageId, WordKey>> = {
        international: "basisInternational",
        korean: "basisKorean",
        japanese: "basisJapanese",
        chineseSimplified: "basisChineseSimplified",
        chineseTraditional: "basisChineseTraditional",
        russian: "basisRussian",
        arabic: "basisArabic",
        thai: "basisThai",
        spanish: "basisTelegraphRegulations",
        french: "basisFrench",
        portuguese: "basisTelegraphRegulations",
        german: "basisTelegraphRegulations",
        polish: "basisPolish",
        dutch: "basisTelegraphRegulations",
        swedish: "basisTelegraphRegulations",
        turkish: "basisTurkish",
        vietnamese: "basisVietnamese",
    };
    const shape = $derived(LAYOUT_SHAPES[$choices.layout]);
    const basis = $derived(lastApart(t(BASIS_WORD[$boxes.language]), words.language));
    let sectionList: HTMLElement | undefined = $state();
    let wayList: HTMLElement | undefined = $state();
    // Null while the boxes are not shown — in the explanations.
    let textBox: HTMLTextAreaElement | null = $state(null);
    let morseBox: HTMLTextAreaElement | null = $state(null);

    // What went in at the end of a box — by the keys, the microphone, or written at the end — has both boxes show
    // their ends: what is being written and what it reads as stay in sight.
    $effect(() => {
        const { text, morse, atEnd } = $boxes;
        if (!atEnd || text + morse === "") return;
        for (const box of [textBox, morseBox]) if (box !== null) box.scrollTop = box.scrollHeight;
    });

    /** Whether the caret is at the end of `box`: where the keys write too. */
    const caretAtEnd = (box: HTMLTextAreaElement) => box.selectionEnd === box.value.length;

    const explanations = new Explanations();
    // The explanations are loaded the first time they are shown, and again in each language the page turns to then.
    $effect(() => {
        if ($section.section === "explain") void explanations.show(words.language);
    });

    /**
     * Arrow keys (the other way round right to left), Home and End move between `tabs` — the WAI-ARIA tabs: `choose`
     * shows the tab reached, and the tab in `list` whose id is `prefix` and its name takes the focus.
     */
    function moveTab<T extends string>(
        event: KeyboardEvent,
        tabs: readonly T[],
        index: number,
        choose: (tab: T) => void,
        list: HTMLElement | undefined,
        prefix: string,
    ): void {
        const last = tabs.length - 1;
        const forward = words.rightToLeft ? "ArrowLeft" : "ArrowRight";
        const back = words.rightToLeft ? "ArrowRight" : "ArrowLeft";
        const to =
            event.key === forward
                ? (index + 1) % tabs.length
                : event.key === back
                  ? (index + last) % tabs.length
                  : event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? last
                      : -1;
        if (to < 0) return;
        event.preventDefault();
        const chosen = tabs[to]!;
        choose(chosen);
        list?.querySelector<HTMLButtonElement>(`#${prefix}${chosen}`)?.focus();
    }
</script>

{#if words.ready}
    <section class="mct" lang={words.language} dir={words.rightToLeft ? "rtl" : "ltr"}>
        <div class="bar">
            <div class="tabs sections" role="tablist" aria-label={t("sectionsLabel")} bind:this={sectionList}>
                {#each SECTIONS as each, index (each)}
                    <button
                        type="button"
                        role="tab"
                        id="mct-section-{each}"
                        aria-selected={$section.section === each}
                        aria-controls="mct-section-panel"
                        tabindex={$section.section === each ? 0 : -1}
                        data-label={t(SECTION_WORD[each])}
                        onclick={() => tool.chooseSection(each)}
                        onkeydown={(event) =>
                            moveTab(
                                event,
                                SECTIONS,
                                index,
                                (to) => tool.chooseSection(to),
                                sectionList,
                                "mct-section-",
                            )}
                    >
                        {t(SECTION_WORD[each])}
                    </button>
                {/each}
            </div>
            {#if ButtonRowItem}<span class="bar-item"><ButtonRowItem language={words.language} /></span>{/if}
        </div>
        <div
            class="section-panel"
            id="mct-section-panel"
            role="tabpanel"
            aria-labelledby="mct-section-{$section.section}"
        >
            {#if $section.section === "explain"}
                {#if explanations.shown}
                    <Explain
                        {tool}
                        view={$section}
                        notation={$choices.notation}
                        shown={explanations.shown}
                        codebooks={$codebooks}
                    />
                {/if}
            {:else}
                <LayoutPicker {choices} {words} />
                <div class="boxes" class:stacked={shape.stacked} class:morse-first={shape.morseFirst}>
                    <div class="box text-box">
                        <label class="label" for="mct-text">{t("textLabel")}</label>
                        <textarea
                            id="mct-text"
                            dir="auto"
                            bind:this={textBox}
                            value={$boxes.text}
                            placeholder={t("textPlaceholder")}
                            spellcheck="false"
                            oninput={(event) =>
                                boxes.editText(event.currentTarget.value, caretAtEnd(event.currentTarget))}></textarea>
                        <div class="text-tools">
                            <label class="language">
                                <span class="name">{t("morseLanguageLabel")}</span>
                                <select
                                    value={$boxes.language}
                                    onchange={(event) =>
                                        boxes.useLanguage(event.currentTarget.value as MorseLanguageId)}
                                >
                                    {#each MORSE_LANGUAGE_IDS as id (id)}
                                        <option value={id}>{languageName(id)}</option>
                                    {/each}
                                </select>
                            </label>
                            <button type="button" class="basis" onclick={() => tool.explain($boxes.language, "basis")}>
                                <!-- The last character and the arrow are kept on one line. -->
                                {basis[0]}<span class="keep">
                                    {basis[1]}<svg class="go" viewBox="0 0 16 16" aria-hidden="true">
                                        <path d="M3 8h9.5M8.5 4l4 4-4 4" />
                                    </svg>
                                </span>
                            </button>
                        </div>
                        {#if $boxes.mixed}<p class="status note">{t("mixedNote")}</p>{/if}
                    </div>
                    <div class="box morse-box">
                        <label class="label" for="mct-morse">{t("morseLabel")}</label>
                        <textarea
                            id="mct-morse"
                            bind:this={morseBox}
                            class="morse"
                            dir="ltr"
                            value={$boxes.morse}
                            placeholder={t("morsePlaceholder")}
                            spellcheck="false"
                            autocomplete="off"
                            oninput={(event) =>
                                boxes.editMorse(event.currentTarget.value, caretAtEnd(event.currentTarget))}></textarea>
                        <div class="morse-tools">
                            <div class="notation">
                                <Options
                                    label={t("notationLabel")}
                                    named
                                    mono
                                    options={NOTATION_IDS.map((id) => ({ id, text: notate(".-", NOTATIONS[id]) }))}
                                    chosen={$choices.notation}
                                    choose={(id) => choices.choose("notation", id)}
                                />
                            </div>
                            <div class="speed">
                                <Speed
                                    label={t("playbackWpm")}
                                    value={$choices.wpm}
                                    shown={words.number($choices.wpm)}
                                    choose={(wpm) => choices.chooseWpm("wpm", wpm)}
                                />
                            </div>
                            <div class="play">
                                {#if $player.playing}
                                    <button type="button" class="button" onclick={() => player.stop()}>
                                        ■ {t("stop")}
                                    </button>
                                {:else}
                                    <button
                                        type="button"
                                        class="button accent"
                                        disabled={!$boxes.playable}
                                        onclick={() => tool.play()}
                                    >
                                        ▶ {t("play")}
                                    </button>
                                {/if}
                                <button
                                    type="button"
                                    class="button download"
                                    disabled={!$boxes.playable}
                                    aria-label={t("download")}
                                    title={t("download")}
                                    onclick={() => tool.download()}
                                >
                                    <svg viewBox="0 0 16 16" aria-hidden="true">
                                        <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
                                    </svg>WAV
                                </button>
                            </div>
                        </div>
                        {#if $player.silent}<p class="status problem">{t("silent")}</p>{/if}
                        {#if $player.unsaved}<p class="status problem">{t("downloadFailed")}</p>{/if}
                    </div>
                </div>
                <div class="ways">
                    <div class="bar">
                        <div class="tabs" role="tablist" aria-label={t("waysLabel")} bind:this={wayList}>
                            {#each INPUT_WAYS as each, index (each)}
                                <button
                                    type="button"
                                    role="tab"
                                    id="mct-way-{each}"
                                    aria-selected={$way === each}
                                    aria-controls="mct-way-panel"
                                    tabindex={$way === each ? 0 : -1}
                                    onclick={() => tool.chooseWay(each)}
                                    onkeydown={(event) =>
                                        moveTab(
                                            event,
                                            INPUT_WAYS,
                                            index,
                                            (to) => tool.chooseWay(to),
                                            wayList,
                                            "mct-way-",
                                        )}
                                >
                                    {t(WAY_WORD[each])}
                                </button>
                            {/each}
                        </div>
                    </div>
                    <div class="way-panel" id="mct-way-panel" role="tabpanel" aria-labelledby="mct-way-{$way}">
                        {#if $way === "keys"}
                            <div class="above">
                                <Options
                                    label={t("keysLabel")}
                                    options={KEY_PADS.map((id) => ({ id, text: t(KEYS_WORD[id]) }))}
                                    chosen={$choices.keys}
                                    choose={(id) => choices.choose("keys", id)}
                                />
                            </div>
                            <KeyPad
                                {boxes}
                                keys={$choices.keys}
                                notation={$choices.notation}
                                language={$boxes.language}
                                typing={$boxes.typing}
                                {words}
                            />
                        {:else if $way === "telegraphKey"}
                            <div class="above">
                                <Options
                                    label={t("telegraphSpeedLabel")}
                                    options={KEY_SPEEDS.map((id) => ({ id, text: t(SPEED_WORD[id]) }))}
                                    chosen={$choices.keySpeed}
                                    choose={(id) => choices.choose("keySpeed", id)}
                                />
                                {#if setsSpeed($choices.keySpeed)}
                                    <Speed
                                        label={t("telegraphWpm")}
                                        value={$choices.keyWpm}
                                        shown={words.number($choices.keyWpm)}
                                        choose={(wpm) => choices.chooseWpm("keyWpm", wpm)}
                                    />
                                {/if}
                            </div>
                            <TelegraphKey key={tool.key} {words} />
                        {:else if $way === "recording"}
                            <RecordingPanel recording={tool.recording} {words} />
                        {:else}
                            <div class="above">
                                <Options
                                    label={t("listenSpeedLabel")}
                                    options={KEY_SPEEDS.map((id) => ({ id, text: t(LISTEN_SPEED_WORD[id]) }))}
                                    chosen={$choices.listenSpeed}
                                    choose={(id) => choices.choose("listenSpeed", id)}
                                />
                                {#if setsSpeed($choices.listenSpeed)}
                                    <Speed
                                        label={t("listenWpm")}
                                        value={$choices.listenWpm}
                                        shown={words.number($choices.listenWpm)}
                                        choose={(wpm) => choices.chooseWpm("listenWpm", wpm)}
                                    />
                                {/if}
                            </div>
                            <MicrophonePanel microphone={tool.microphone} start={() => tool.listen()} {words} />
                        {/if}
                    </div>
                </div>
            {/if}
        </div>
        {#if Footer}<div class="foot"><Footer language={words.language} /></div>{/if}
    </section>
{/if}

<style>
    /* Light or dark is the CSS colour scheme the page gives the element — `morse-code-translator { color-scheme:
       inherit; }` passes the page's on — and else the device's setting. */
    :global(:host) {
        display: block;
        color-scheme: light dark;
    }

    /* The colours, for the translator and the parts a build adds (they read the same properties). The font is the
       page's; what else the page would pass in — its alignment — the translator sets for itself. */
    .mct {
        --mct-fg: light-dark(#1d1d1f, #f5f5f7);
        --mct-dim: light-dark(#6e6e73, #a1a1a6);
        --mct-line: light-dark(#d2d2d7, #424245);
        --mct-tint: light-dark(#f5f5f7, #1c1c1e);
        --mct-field: light-dark(#ffffff, #1c1c1e);
        --mct-accent: light-dark(#0071e3, #2997ff);
        --mct-on-accent: light-dark(#ffffff, #0b0b0c);
        --mct-ok: light-dark(#1a7f37, #3fb950);
        --mct-problem: light-dark(#c42b1c, #ff6b5b);
        /* What stands over the page — a build's popup. */
        --mct-raised: light-dark(#ffffff, #2c2c2e);
        --mct-shadow-raised: 0 8px 28px light-dark(rgb(0 0 0 / 0.14), rgb(0 0 0 / 0.5));
        --mct-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;

        display: block;
        color: var(--mct-fg);
        font: inherit;
        line-height: 1.5;
        text-align: start;
        container-type: inline-size;
    }

    /* A browser without light-dark(): the light colours. */
    @supports not (color: light-dark(#000, #fff)) {
        .mct {
            --mct-fg: #1d1d1f;
            --mct-dim: #6e6e73;
            --mct-line: #d2d2d7;
            --mct-tint: #f5f5f7;
            --mct-field: #ffffff;
            --mct-accent: #0071e3;
            --mct-on-accent: #ffffff;
            --mct-ok: #1a7f37;
            --mct-problem: #c42b1c;
            --mct-raised: #ffffff;
            --mct-shadow-raised: 0 8px 28px rgb(0 0 0 / 0.14);
        }
    }

    /* Side by side, each box takes five rows of the boxes' grid — its name, its field, two rows of tools and a note — so
       the two fields end level and the rows beneath them line up. The space between rows is the items' own margin, so a
       row with nothing in it takes none. One over the other, each box is a grid of its own. */
    .boxes {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0 14px;
    }

    /* The box's one column is as wide as the box: what is in it folds rather than widen it. */
    .box {
        display: grid;
        grid-row: span 5;
        grid-template-rows: subgrid;
        grid-template-columns: minmax(0, 1fr);
        row-gap: 0;
        min-width: 0;
    }

    .boxes.stacked {
        grid-template-columns: 1fr;
        row-gap: 14px;
    }

    .boxes.stacked .box {
        grid-row: auto;
        grid-template-rows: none;
    }

    @container (width < 560px) {
        .boxes {
            grid-template-columns: 1fr;
            row-gap: 14px;
        }

        .boxes .box {
            grid-row: auto;
            grid-template-rows: none;
        }
    }

    .boxes.morse-first .morse-box {
        order: -1;
    }

    .box > :not(.label) {
        margin-block-start: 6px;
    }

    .label {
        display: flex;
        align-items: center;
        min-height: 32px;
        font-weight: 600;
    }

    textarea {
        box-sizing: border-box;
        width: 100%;
        min-height: 150px;
        padding: 10px 12px;
        border: 1px solid var(--mct-line);
        border-radius: 10px;
        background: var(--mct-field);
        color: var(--mct-fg);
        font: inherit;
        font-size: 16px;
        resize: vertical;
    }

    textarea:focus {
        border-color: var(--mct-accent);
        outline: 2px solid color-mix(in srgb, var(--mct-accent) 30%, transparent);
    }

    textarea.morse {
        font-family: var(--mct-mono);
        letter-spacing: 0.06em;
    }

    /* The two rows of tools beneath each field. */
    .text-tools,
    .morse-tools {
        display: grid;
        grid-row: span 2;
        grid-template-rows: subgrid;
        align-items: center;
        column-gap: 16px;
    }

    /* Beneath the text box: the language Morse is read back in, and under it what its code rests on. */
    .text-tools {
        grid-template-columns: minmax(0, 1fr);
        justify-items: start;
        font-size: 13px;
    }

    /* Too narrow for the name and the list on one line, the list goes under the name. */
    .language {
        display: inline-flex;
        flex-wrap: wrap;
        max-width: 100%;
        align-items: center;
        gap: 8px;
    }

    /* What the language's table rests on — a link to its explanations. */
    .text-tools .basis {
        margin-block-start: 10px;
        padding: 0;
        border: 0;
        background: none;
        color: var(--mct-dim);
        font: inherit;
        text-align: start;
        text-decoration: underline dotted;
        text-underline-offset: 3px;
        cursor: pointer;
    }

    .text-tools .basis:hover {
        color: var(--mct-accent);
        text-decoration-style: solid;
    }

    .basis .keep {
        white-space: nowrap;
    }

    /* An arrow after it: it turns to the explanations, not out of the page. */
    .basis .go {
        width: 1.1em;
        height: 1.1em;
        margin-inline-start: 4px;
        vertical-align: -0.2em;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.6;
        stroke-linecap: round;
        stroke-linejoin: round;
        transition: transform 0.15s;
    }

    .basis:hover .go {
        transform: translateX(2px);
    }

    .mct[dir="rtl"] .basis .go {
        transform: scaleX(-1);
    }

    .mct[dir="rtl"] .basis:hover .go {
        transform: scaleX(-1) translateX(2px);
    }

    .text-tools .basis:focus-visible {
        outline: 2px solid var(--mct-accent);
        outline-offset: 2px;
    }

    .language .name {
        color: var(--mct-dim);
        font-weight: 600;
    }

    .language select {
        max-width: 100%;
        padding: 5px 10px;
        border: 1px solid var(--mct-line);
        border-radius: 18px;
        background: var(--mct-tint);
        color: var(--mct-fg);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
    }

    .language select:focus-visible {
        outline: 2px solid var(--mct-accent);
        outline-offset: 2px;
    }

    .note {
        color: var(--mct-dim);
        font-size: 13px;
    }

    /* Beneath the Morse box: how it is drawn, and playing it at a speed — the button where the first row has room. All
       three go on one row once the Morse box is 640px wide: the whole tool that wide when the boxes stand one over the
       other, twice that and the gap between them when they stand side by side. (The Morse box is not a container of its
       own: a container cannot take its rows from the boxes'.) */
    .morse-tools {
        grid-template-columns: 1fr auto;
    }

    .notation {
        grid-area: 1 / 1;
    }

    /* Where the row is too narrow for both buttons beside the notation, Download goes under Play. */
    .play {
        grid-area: 1 / 2;
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 8px;
    }

    /* Saving the sound: the format's name beside an arrow down to a tray, the words in its name and its tip. */
    .download svg {
        width: 1.1em;
        height: 1.1em;
        margin-inline-end: 4px;
        vertical-align: -0.2em;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.6;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .speed {
        grid-area: 2 / 1 / 3 / 3;
        margin-block-start: 10px;
    }

    @container (width >= 640px) {
        .stacked .morse-tools {
            grid-template-columns: auto 1fr auto;
        }

        .stacked .speed {
            grid-area: 1 / 2;
            justify-self: center;
            margin-block-start: 0;
        }

        .stacked .play {
            grid-area: 1 / 3;
        }
    }

    @container (width >= 1294px) {
        .morse-tools {
            grid-template-columns: auto 1fr auto;
        }

        .speed {
            grid-area: 1 / 2;
            justify-self: center;
            margin-block-start: 0;
        }

        .play {
            grid-area: 1 / 3;
        }
    }

    /* A way's options, centred above it. */
    .above {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        margin-block-end: 14px;
    }

    .ways {
        margin-top: 18px;
    }

    .bar {
        display: flex;
        align-items: center;
        gap: 8px;
        border-block-end: 1px solid var(--mct-line);
    }

    .bar-item {
        display: inline-flex;
        margin-inline-start: auto;
    }

    .tabs {
        display: flex;
        flex: 1;
        flex-wrap: wrap;
    }

    /* The sections, as the other tools of the blog draw their tabs: the one shown in bold, each as wide as its name in
       bold, so choosing one does not move the other. */
    .tabs.sections {
        gap: 4px;
        min-width: 0;
    }

    .tabs.sections button {
        display: inline-grid;
        justify-items: center;
        padding: 8px 16px;
        font-weight: normal;
    }

    .tabs.sections button::after {
        content: attr(data-label);
        height: 0;
        overflow: hidden;
        font-weight: 700;
        visibility: hidden;
    }

    .tabs.sections button[aria-selected="true"] {
        font-weight: 700;
    }

    .section-panel {
        padding-top: 16px;
    }

    .tabs button {
        margin-block-end: -1px;
        padding: 8px 14px;
        border: 0;
        border-block-end: 2px solid transparent;
        background: none;
        color: var(--mct-dim);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
    }

    .tabs button:hover {
        color: var(--mct-fg);
    }

    .tabs button:focus-visible {
        outline: 2px solid var(--mct-accent);
        outline-offset: -2px;
    }

    .tabs button[aria-selected="true"] {
        border-block-end-color: var(--mct-accent);
        color: var(--mct-fg);
    }

    .way-panel {
        padding-top: 16px;
    }

    .foot {
        margin-block-start: 24px;
    }

    /* A round button — the trigger a build's part draws at the end of the row of ways with this class. */
    .mct :global(.icon-button) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 1px solid var(--mct-line);
        border-radius: 50%;
        background: var(--mct-field);
        color: var(--mct-fg);
        cursor: pointer;
    }

    .mct :global(.icon-button svg) {
        width: 16px;
        height: 16px;
    }

    .mct :global(.icon-button:focus-visible) {
        outline: 2px solid var(--mct-accent);
        outline-offset: 2px;
    }

    .mct :global(.panel) {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 8px 0;
        text-align: center;
    }

    .mct :global(.button) {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 14px;
        border: 1px solid var(--mct-line);
        border-radius: 8px;
        background: var(--mct-field);
        color: var(--mct-fg);
        font: inherit;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
    }

    .mct :global(.button.accent) {
        border-color: var(--mct-accent);
        background: var(--mct-accent);
        color: var(--mct-on-accent);
    }

    .mct :global(.button:disabled) {
        opacity: 0.45;
        cursor: default;
    }

    .mct :global(.button:focus-visible) {
        outline: 2px solid var(--mct-accent);
        outline-offset: 2px;
    }

    .mct :global(.hint) {
        margin: 0;
        max-width: 52ch;
        color: var(--mct-dim);
        font-size: 13px;
    }

    .mct :global(.status) {
        margin: 0;
        font-size: 14px;
    }

    .mct :global(.status.ok) {
        color: var(--mct-ok);
    }

    .mct :global(.status.problem) {
        color: var(--mct-problem);
    }
</style>
