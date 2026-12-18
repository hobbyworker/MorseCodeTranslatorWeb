<!--
    A row of choices, one of them pressed: the options a part of the translator offers, drawn by what they change. Its
    label is read out, and shown too when `named`; a Morse sample (`mono`) is drawn left to right in any language.
-->
<script lang="ts" generics="T extends string">
    let {
        label,
        named = false,
        mono = false,
        options,
        chosen,
        choose,
    }: {
        label: string;
        named?: boolean;
        mono?: boolean;
        options: readonly { readonly id: T; readonly text: string }[];
        chosen: T;
        choose: (id: T) => void;
    } = $props();

    const id = $props.id();
</script>

<span class="options">
    {#if named}<span class="name" id="{id}-name">{label}</span>{/if}
    <span
        class="segments"
        role="group"
        aria-label={named ? undefined : label}
        aria-labelledby={named ? `${id}-name` : undefined}
    >
        {#each options as option (option.id)}
            <button
                type="button"
                class:mono
                dir={mono ? "ltr" : undefined}
                aria-pressed={chosen === option.id}
                onclick={() => choose(option.id)}
            >
                {option.text}
            </button>
        {/each}
    </span>
</span>

<style>
    /* Too narrow for the name and the choices on one line, the choices go under the name. */
    .options {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        font-size: 13px;
    }

    .name {
        color: var(--mct-dim);
        font-weight: 600;
    }

    .segments {
        display: inline-flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 2px;
        padding: 3px;
        border: 1px solid var(--mct-line);
        border-radius: 18px;
        background: var(--mct-tint);
    }

    button {
        padding: 5px 14px;
        border: 0;
        border-radius: 999px;
        background: none;
        color: var(--mct-dim);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
    }

    button.mono {
        font-family: var(--mct-mono);
        font-weight: 700;
        letter-spacing: 0.1em;
    }

    button:hover {
        color: var(--mct-fg);
    }

    button[aria-pressed="true"] {
        background: var(--mct-accent);
        color: var(--mct-on-accent);
    }

    button:focus-visible {
        outline: 2px solid var(--mct-accent);
        outline-offset: 2px;
    }
</style>
