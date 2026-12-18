<!--
    The telegraph key: a big keycap held down with the mouse, a finger or — once it is selected — the space bar or
    Enter. The times are the events' own; the model reads them.
-->
<script lang="ts">
    import type { KeyModel } from "$presentation";
    import type { Words } from "./words.svelte";

    let { key, words }: { key: KeyModel; words: Words } = $props();

    const isKey = (event: KeyboardEvent) => event.key === " " || event.key === "Enter";

    function pointerDown(event: PointerEvent & { currentTarget: HTMLButtonElement }): void {
        if (event.button !== 0) return;
        // No scrolling, selecting or long-press menu from a held finger; the key takes the focus itself, so the space
        // bar works after a click, and keeps the pointer, so letting go anywhere lets the key up.
        event.preventDefault();
        event.currentTarget.focus();
        event.currentTarget.setPointerCapture(event.pointerId);
        key.down(event.timeStamp);
    }

    function keyDown(event: KeyboardEvent): void {
        if (!isKey(event)) return;
        event.preventDefault();
        if (!event.repeat) key.down(event.timeStamp);
    }

    function keyUp(event: KeyboardEvent): void {
        if (!isKey(event)) return;
        event.preventDefault();
        key.up(event.timeStamp);
    }
</script>

<div class="telegraph">
    <div class="board">
        <button
            type="button"
            class="cap"
            class:down={$key.down}
            onpointerdown={pointerDown}
            onpointerup={(event) => key.up(event.timeStamp)}
            onpointercancel={(event) => key.up(event.timeStamp)}
            onlostpointercapture={(event) => key.up(event.timeStamp)}
            onkeydown={keyDown}
            onkeyup={keyUp}
            onblur={(event) => key.up(event.timeStamp)}
            oncontextmenu={(event) => event.preventDefault()}
        >
            {words.t("telegraphPress")}
        </button>
    </div>
    <p class="hint">{words.t("telegraphHint")}</p>
    <p class="status">{words.t("telegraphSpeed", { wpm: words.number(Math.round($key.wpm)) })}</p>
</div>

<style>
    .telegraph {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
    }

    .board {
        display: flex;
        justify-content: center;
        width: min(100%, 360px);
        padding: 16px;
        border-radius: 18px;
        background: linear-gradient(#474747, #303030);
        box-shadow: 0 3px 8px rgb(0 0 0 / 0.3);
        box-sizing: border-box;
    }

    .cap {
        width: 100%;
        height: 120px;
        border: 1px solid rgb(255 255 255 / 0.15);
        border-radius: 14px;
        background: linear-gradient(#757575, #616161);
        box-shadow: 0 5px 0 #1f1f1f;
        color: white;
        font: inherit;
        font-size: 18px;
        font-weight: 600;
        cursor: pointer;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
    }

    .cap:focus-visible {
        outline: 2px solid var(--mct-accent);
        outline-offset: 3px;
    }

    .cap.down {
        background: linear-gradient(#5f6b5f, #4c574c);
        box-shadow:
            0 1px 0 #1f1f1f,
            0 0 18px rgb(102 219 102 / 0.55);
        color: #9dffa0;
        transform: translateY(4px);
    }

    .hint,
    .status {
        margin: 0;
        max-width: 46ch;
        text-align: center;
    }

    .hint {
        color: var(--mct-dim);
        font-size: 13px;
    }

    .status {
        font-size: 14px;
        font-variant-numeric: tabular-nums;
    }
</style>
