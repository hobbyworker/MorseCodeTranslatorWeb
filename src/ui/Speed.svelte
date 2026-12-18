<!--
    A speed in words a minute, set by sliding, drawn by what it changes.
-->
<script lang="ts">
    import { WPM_RANGE } from "$presentation";

    let {
        label,
        value,
        shown,
        choose,
    }: {
        label: string;
        value: number;
        /** The value as the page's language writes it. */
        shown: string;
        choose: (wpm: number) => void;
    } = $props();
</script>

<label class="speed">
    <span class="name">{label}</span>
    <input
        type="range"
        aria-label={label}
        min={WPM_RANGE.least}
        max={WPM_RANGE.most}
        {value}
        oninput={(event) => choose(event.currentTarget.valueAsNumber)}
    />
    <span class="value">{shown}</span>
</label>

<style>
    .speed {
        display: inline-flex;
        max-width: 100%;
        align-items: center;
        gap: 8px;
        font-size: 13px;
    }

    .name {
        color: var(--mct-dim);
        font-weight: 600;
        white-space: nowrap;
    }

    /* Narrower when the row is narrow, so the label stays on one line. */
    input[type="range"] {
        flex: 0 1 140px;
        min-width: 60px;
        accent-color: var(--mct-accent);
    }

    .value {
        min-width: 2ch;
        font-variant-numeric: tabular-nums;
        font-weight: 600;
    }
</style>
