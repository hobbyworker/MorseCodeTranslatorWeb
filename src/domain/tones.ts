// Morse heard in sound — a recording read whole, or the microphone heard as it goes. The tone is the frequency that
// stands out most over the stretch between 200 and 3000 Hz; its loudness is followed every 4 ms over 8 ms of sound; it
// is on when it rises well over the noise heard while it was off, and a change that lasts under 12 ms is taken for noise.
// Where the noise and the tone lie is first taken from the sound the tone was found in. No sound at all — a microphone
// gives zeros as it opens — says nothing of the noise, but in a recording whose only sound is the tone — a made file —
// it is the noise. The marks and spaces that leaves are read as keying.ts reads a key.

import { fitDot, MarkReader, type Keyed, type KeySpeed } from "./keying";
import { decibels, powerAt, powerSpectrum } from "./spectrum";
import { dotLength, speedOf } from "./timing";

/** Where a Morse tone is looked for, in Hz. */
export const TONE_BAND = { low: 200, high: 3000 } as const;

/** How far the tone must stand over the middle of the band, as a ratio of power: 10 dB. */
const STANDS_OUT = 10;
/** How far over the noise a level must rise to be a tone, in dB — at least; more when the tone is louder. */
const LEAST_RISE = 10;
/** How far a level must cross the line to change between on and off, in dB. */
const HYSTERESIS = 1.5;
/** How fast the noise level, and the tone's, follow what is heard: the time to come most of the way, in ms. */
const NOISE_FOLLOWS = 300;
const TONE_FOLLOWS = 60;
/** How fast the noise level creeps toward what is heard while the tone is on — so noise that rose is not a tone for ever. */
const NOISE_CREEPS = 5000;
/** The level of no sound at all, in dB. */
const NO_SOUND = decibels(0);
/** How long a change must last to be one, in ms. */
const SHORTEST_CHANGE = 12;
/** How often the level is taken, and over how much sound, in ms. */
const STEP = 4;
const SPAN = 8;
/** The speed a reading starts from before it hears the sender's. */
export const START_WPM = 20;
/** How much sound the microphone keeps while it looks for the tone, and how much new sound it waits for between looks. */
const LOOKS_OVER = 3000;
const LOOKS_EVERY = 500;

/** How many samples, a power of two, make about 64 ms at `rate` — a spectrum's resolution of about 16 Hz. */
function spectrumSize(rate: number): number {
    return 2 ** Math.round(Math.log2(rate * 0.064));
}

/** The frequency of the tone that stands out in `samples` (at `rate` a second) within the band, in Hz, or null. */
export function findTone(samples: ArrayLike<number>, rate: number): number | null {
    const size = spectrumSize(rate);
    if (samples.length < size) return null;
    const total = new Float64Array(size / 2);
    for (let from = 0; from + size <= samples.length; from += size) {
        const power = powerSpectrum(samples, from, size);
        for (let bin = 0; bin < total.length; bin += 1) total[bin] = total[bin]! + power[bin]!;
    }
    const low = Math.ceil((TONE_BAND.low * size) / rate);
    const high = Math.min(Math.floor((TONE_BAND.high * size) / rate), total.length - 2);
    let peak = low;
    for (let bin = low; bin <= high; bin += 1) if (total[bin]! > total[peak]!) peak = bin;
    const band = [...total.subarray(low, high + 1)].sort((a, b) => a - b);
    const middle = band[Math.floor(band.length / 2)] ?? 0;
    if (!(total[peak]! > 0) || total[peak]! < STANDS_OUT * middle) return null;
    // Between the bins, where the peak's neighbours put it.
    const [before, at, after] = [peak - 1, peak, peak + 1].map((bin) => Math.log(total[bin]! + 1e-30)) as [
        number,
        number,
        number,
    ];
    const curve = before - 2 * at + after;
    const shift = curve < 0 ? (0.5 * (before - after)) / curve : 0;
    return ((peak + shift) * rate) / size;
}

/** A run of the tone being on, or off, and how long it lasted, in ms. */
export interface Run {
    readonly on: boolean;
    readonly length: number;
}

/** The levels of one frequency, in dB, taken every STEP ms over SPAN ms of sound as it comes. */
class Levels {
    readonly #frequency: number;
    readonly #rate: number;
    readonly #step: number;
    readonly #span: number;
    #rest: Float32Array = new Float32Array(0);

    constructor(frequency: number, rate: number) {
        this.#frequency = frequency;
        this.#rate = rate;
        this.#step = Math.max(1, Math.round((STEP * rate) / 1000));
        this.#span = Math.max(2, Math.round((SPAN * rate) / 1000));
    }

    /** How long a step lasts, in ms. */
    get step(): number {
        return (this.#step * 1000) / this.#rate;
    }

    /** The levels of the steps `samples` complete. */
    take(samples: ArrayLike<number>): number[] {
        const sound = new Float32Array(this.#rest.length + samples.length);
        sound.set(this.#rest);
        sound.set(samples as ArrayLike<number>, this.#rest.length);
        const levels: number[] = [];
        let from = 0;
        for (; from + this.#span <= sound.length; from += this.#step) {
            levels.push(decibels(powerAt(sound, from, this.#span, this.#frequency, this.#rate)));
        }
        this.#rest = sound.slice(from);
        return levels;
    }
}

/** Where the noise and the tone are heard to lie, in dB. */
export interface Loudness {
    readonly noise: number;
    readonly tone: number;
}

/** Turns levels into runs of on and off: the line between follows the noise and the tone as they are heard. */
class Gate {
    readonly #step: number;
    readonly #shortest: number;
    #noise: number;
    #tone: number;
    #on = false;
    /** Steps in the state it is in, and steps that have heard the other state since. */
    #run = 0;
    #other = 0;

    constructor(step: number, loudness: Loudness) {
        this.#step = step;
        this.#shortest = Math.max(1, Math.round(SHORTEST_CHANGE / step));
        this.#noise = loudness.noise;
        this.#tone = loudness.tone;
    }

    /** The run that one more level ended, if it ended one. */
    take(level: number): Run | null {
        const noise = this.#noise;
        const line = noise + Math.max(LEAST_RISE, (this.#tone - noise) / 2);
        const heard = level > NO_SOUND && (this.#on ? level > line - HYSTERESIS : level > line + HYSTERESIS);
        if (heard) {
            this.#tone = follow(this.#tone, level, this.#step, TONE_FOLLOWS);
            this.#noise = follow(noise, level, this.#step, NOISE_CREEPS);
        } else if (level > NO_SOUND) {
            this.#noise = follow(noise, level, this.#step, NOISE_FOLLOWS);
        }
        if (heard === this.#on) {
            this.#run += this.#other + 1;
            this.#other = 0;
            return null;
        }
        this.#other += 1;
        if (this.#other < this.#shortest) return null;
        const ended: Run = { on: this.#on, length: this.#run * this.#step };
        this.#on = heard;
        this.#run = this.#other;
        this.#other = 0;
        return ended;
    }

    /** Whether the tone is on, and for how long it has been in the state it is in, in ms. */
    get state(): Run {
        return { on: this.#on, length: (this.#run + this.#other) * this.#step };
    }
}

function follow(value: number, toward: number, step: number, time: number): number {
    return value + (toward - value) * Math.min(1, step / time);
}

/**
 * Where `levels` put the noise and the tone — leaving out no sound at all — or null when they lie too near together. In
 * a recording read whole (`whole`), when all the sound there is is the tone, no sound at all between its marks is the
 * noise: a made file's gaps are silent. A microphone's is not, as it gives zeros only as it opens — a key held down then
 * would make the noise after it a tone.
 */
function loudnessOf(levels: readonly number[], whole = false): Loudness | null {
    const sorted = levels.filter((level) => level > NO_SOUND).sort((a, b) => a - b);
    const noise = sorted[Math.floor(sorted.length * 0.2)];
    const tone = sorted[Math.floor(sorted.length * 0.97)];
    if (tone === undefined) return null;
    if (noise !== undefined && tone - noise >= LEAST_RISE) return { noise, tone };
    const silent = levels.length - sorted.length;
    if (whole && silent >= levels.length * 0.2 && tone - NO_SOUND >= LEAST_RISE) return { noise: NO_SOUND, tone };
    return null;
}

/** Morse read from a recording: what was read, at what frequency and speed. */
export type RecordingReading =
    | { readonly found: true; readonly morse: string; readonly frequency: number; readonly wpm: number }
    | { readonly found: false };

/**
 * The Morse in `samples`, a recording at `rate` samples a second — read for syllables when `syllables`: the tone found,
 * its speed fitted to the whole. Marks all of one length cannot be told apart — TTT at 40 words a minute sounds as S at
 * 13 does — and are read at the speed nearest 20 words a minute that fits.
 */
export function readRecording(samples: ArrayLike<number>, rate: number, syllables = false): RecordingReading {
    const frequency = findTone(samples, rate);
    if (frequency === null) return { found: false };
    const levels = new Levels(frequency, rate);
    const heard = levels.take(samples);
    const loudness = loudnessOf(heard, true);
    if (loudness === null) return { found: false };
    const gate = new Gate(levels.step, loudness);
    const runs = heard.flatMap((level) => gate.take(level) ?? []);
    runs.push(gate.state);
    const firstMark = runs.findIndex((run) => run.on);
    if (firstMark < 0) return { found: false };
    const marked = runs.slice(firstMark);
    const marks = marked.filter((run) => run.on).map((run) => run.length);
    const spaces = marked.filter((run) => !run.on).map((run) => run.length);
    const reader = new MarkReader(
        { kind: "auto" },
        fitDot(marks, spaces, dotLength(START_WPM), syllables ? 4 : 5),
        syllables,
    );
    let morse = "";
    for (const run of marked) {
        morse += run.on ? reader.mark(run.length).settled : reader.space(run.length).settled;
    }
    morse += reader.end().settled;
    return { found: true, morse: morse.trim().replace(/\s*\/$/, ""), frequency, wpm: speedOf(reader.dot) };
}

/**
 * Morse heard as sound comes — the microphone. The tone is looked for in the sound kept until one stands out, and keys:
 * a tone that never stops gives no noise to set it against.
 */
export class ToneListener {
    readonly #rate: number;
    #waiting: Float32Array = new Float32Array(0);
    #sinceLook = 0;
    #levels: Levels | null = null;
    #gate: Gate | null = null;
    #frequency: number | null = null;
    readonly #syllables: boolean;
    #reader: MarkReader;
    #heardMark = false;

    /** Hears sound at `rate` samples a second, read for syllables when `syllables`, at `speed`. */
    constructor(rate: number, syllables = false, speed: KeySpeed = { kind: "auto" }) {
        this.#rate = rate;
        this.#syllables = syllables;
        this.#reader = new MarkReader(speed, dotLength(START_WPM), syllables);
    }

    /** Reads at `speed` from now on; the letter being keyed is settled as it reads now. */
    useSpeed(speed: KeySpeed): Keyed {
        const ended = this.#reader.end();
        this.#reader = new MarkReader(speed, this.#reader.dot, this.#syllables);
        return ended;
    }

    /** The tone's frequency, in Hz, once found. */
    get frequency(): number | null {
        return this.#frequency;
    }

    /** The sender's speed, in words a minute, once a mark is heard. */
    get wpm(): number | null {
        return this.#heardMark ? speedOf(this.#reader.dot) : null;
    }

    /** What `samples`, the sound that came next, settle and leave being keyed. */
    hear(samples: Float32Array): Keyed {
        if (this.#levels !== null) return this.#read(this.#levels.take(samples));
        const heard = this.#keepWaiting(samples);
        return heard === null ? { settled: "", letter: "" } : this.#read(heard);
    }

    /** Ends the letter being heard. */
    end(): Keyed {
        return this.#reader.end();
    }

    /** Keeps `samples` with the sound waited through; once the tone is found, the levels of all of it. */
    #keepWaiting(samples: Float32Array): number[] | null {
        const most = Math.round((LOOKS_OVER * this.#rate) / 1000);
        const kept = new Float32Array(Math.min(most, this.#waiting.length + samples.length));
        const joined = new Float32Array(this.#waiting.length + samples.length);
        joined.set(this.#waiting);
        joined.set(samples, this.#waiting.length);
        kept.set(joined.subarray(joined.length - kept.length));
        this.#waiting = kept;
        this.#sinceLook += samples.length;
        if (this.#sinceLook < (LOOKS_EVERY * this.#rate) / 1000) return null;
        this.#sinceLook = 0;
        const frequency = findTone(kept, this.#rate);
        if (frequency === null) return null;
        const levels = new Levels(frequency, this.#rate);
        const heard = levels.take(kept);
        const loudness = loudnessOf(heard);
        if (loudness === null) return null;
        this.#frequency = frequency;
        this.#levels = levels;
        this.#gate = new Gate(levels.step, loudness);
        this.#waiting = new Float32Array(0);
        return heard;
    }

    #read(heard: readonly number[]): Keyed {
        const gate = this.#gate;
        if (gate === null) return { settled: "", letter: "" };
        let settled = "";
        for (const level of heard) {
            const run = gate.take(level);
            if (run !== null && run.on) {
                this.#heardMark = true;
                this.#reader.mark(run.length);
            } else if (run !== null && this.#heardMark) {
                settled += this.#reader.space(run.length).settled;
            }
            const now = gate.state;
            const next = this.#reader.next();
            if (!now.on && this.#heardMark && next !== null && now.length >= next) {
                settled += this.#reader.silence(now.length).settled;
            }
        }
        return { settled, letter: this.#reader.letter };
    }
}
