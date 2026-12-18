<!-- The microphone: the button that starts and stops listening, and what is heard or why nothing is. Starting goes
     through `start`, which stops what plays first. -->
<script lang="ts">
    import type { MicrophoneFailure, MicrophoneModel } from "$presentation";
    import type { WordKey, Words } from "./words.svelte";

    let { microphone, start, words }: { microphone: MicrophoneModel; start: () => void; words: Words } = $props();

    const REASON_WORD: Readonly<Record<MicrophoneFailure, WordKey>> = {
        unsupported: "microphoneUnsupported",
        refused: "microphoneRefused",
        missing: "microphoneMissing",
        busy: "microphoneBusy",
    };
    const listening = $derived($microphone.phase === "starting" || $microphone.phase === "on");
</script>

<div class="panel">
    {#if listening}
        <button type="button" class="button" onclick={() => microphone.stop()}>■ {words.t("microphoneStop")}</button>
    {:else}
        <button type="button" class="button accent" onclick={start}>
            ● {words.t("microphoneStart")}
        </button>
    {/if}
    <p class="hint">{words.t("microphoneHint")}</p>
    {#if $microphone.phase === "starting"}
        <p class="status">{words.t("microphoneStarting")}</p>
    {:else if $microphone.phase === "on"}
        <p class="status ok" aria-live="polite">
            {#if $microphone.frequency !== null && $microphone.wpm !== null}
                {words.t("microphoneToneSpeed", {
                    frequency: words.number($microphone.frequency),
                    wpm: words.number($microphone.wpm),
                })}
            {:else if $microphone.frequency !== null}
                {words.t("microphoneTone", { frequency: words.number($microphone.frequency) })}
            {:else}
                {words.t("microphoneListening")}
            {/if}
        </p>
    {:else if $microphone.phase === "failed" && $microphone.reason !== null}
        <p class="status problem">{words.t(REASON_WORD[$microphone.reason])}</p>
    {/if}
</div>
