// Sound made for the tests: Morse keyed as a sine tone with soft edges, in noise from a seeded generator, so a test hears
// the same sound every time.

import { timeline } from "$domain";

/** A generator of numbers in [0, 1) from `seed` — the same seed, the same numbers. */
export function seeded(seed: number): () => number {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
        mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
        return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
    };
}

export interface Keying {
    readonly wpm: number;
    readonly frequency: number;
    readonly rate: number;
    /** The noise's amplitude, against a tone of 0.5. */
    readonly noise: number;
    readonly seed: number;
    /** Silence before and after, in ms. */
    readonly lead?: number;
}

/** `morse` sounded as `keying` says. */
export function keyed(morse: string, keying: Keying): Float32Array {
    const dot = 1200 / keying.wpm;
    const { tones, length } = timeline(morse, dot);
    const lead = keying.lead ?? 400;
    const toSample = (ms: number) => Math.round((ms * keying.rate) / 1000);
    const sound = new Float32Array(toSample(lead + length + lead));
    const random = seeded(keying.seed);
    for (let index = 0; index < sound.length; index += 1) sound[index] = (random() * 2 - 1) * keying.noise;
    const edge = toSample(5);
    for (const tone of tones) {
        const from = toSample(lead + tone.start);
        const count = toSample(tone.length);
        for (let index = 0; index < count; index += 1) {
            const soft = Math.min(1, index / edge, (count - index) / edge);
            const phase = (2 * Math.PI * keying.frequency * (from + index)) / keying.rate;
            sound[from + index] = sound[from + index]! + 0.5 * soft * Math.sin(phase);
        }
    }
    return sound;
}

/** Marks and spaces of `morse` at `wpm`, each stretched or shrunk by up to `jitter` (0.2: ±20%) — a hand on a key. */
export function pressed(morse: string, wpm: number, jitter: number, seed: number): { on: boolean; length: number }[] {
    const dot = 1200 / wpm;
    const { tones } = timeline(morse, dot);
    const random = seeded(seed);
    const vary = (length: number) => length * (1 + (random() * 2 - 1) * jitter);
    const runs: { on: boolean; length: number }[] = [];
    tones.forEach((tone, index) => {
        if (index > 0) {
            const previous = tones[index - 1]!;
            runs.push({ on: false, length: vary(tone.start - previous.start - previous.length) });
        }
        runs.push({ on: true, length: vary(tone.length) });
    });
    return runs;
}
