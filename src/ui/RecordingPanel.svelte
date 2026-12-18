<!-- A recording chosen, read into the Morse box: the button that picks a file, and what came of it. -->
<script lang="ts">
    import type { RecordingModel } from "$presentation";
    import type { Words } from "./words.svelte";

    let { recording, words }: { recording: RecordingModel<File>; words: Words } = $props();

    function chosen(event: Event & { currentTarget: HTMLInputElement }): void {
        const file = event.currentTarget.files?.[0];
        // The same file chosen again is a change too.
        event.currentTarget.value = "";
        if (file !== undefined) void recording.choose(file);
    }
</script>

<div class="panel">
    <label class="button accent">
        {words.t("recordingChoose")}
        <input type="file" accept="audio/*" onchange={chosen} />
    </label>
    <p class="hint">{words.t("recordingHint")}</p>
    {#if $recording.phase === "reading"}
        <p class="status">{words.t("recordingReading")}</p>
    {:else if $recording.phase === "read" && $recording.frequency !== null && $recording.wpm !== null}
        <p class="status ok">
            {words.t("recordingRead", {
                frequency: words.number($recording.frequency),
                wpm: words.number($recording.wpm),
            })}
        </p>
    {:else if $recording.phase === "noTone"}
        <p class="status problem">{words.t("recordingNoTone")}</p>
    {:else if $recording.phase === "unreadable"}
        <p class="status problem">{words.t("recordingUnreadable")}</p>
    {/if}
</div>

<style>
    input[type="file"] {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
        pointer-events: none;
    }

    .button:focus-within {
        outline: 2px solid var(--mct-accent);
        outline-offset: 2px;
    }
</style>
