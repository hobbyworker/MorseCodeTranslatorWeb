// The Morse box's sound as a file: the tones of its timeline drawn sample by sample as they are played — a sine at the
// tone's pitch, coming and going as the player's gain does (each change approaching its value at one time constant,
// as Web Audio's setTargetAtTime) — and put in a WAVE file: RIFF, 16-bit PCM, one channel.

import type { Timeline } from "./timing";

/** How loud the tone is, of full scale — when played and in the file. */
export const TONE_VOLUME = 0.5;
/** How fast the tone comes and goes, so it does not click: the time constant, in seconds — most of the way in 4.5 ms. */
export const TONE_EDGE = 0.0015;
/** The samples a second of the file. The tone is a sine of a few hundred hertz, well under half of this. */
export const WAVE_RATE = 8000;
/** The quiet before the first tone and after the last one ends, in seconds — so a player does not cut them short. */
export const WAVE_QUIET = 0.2;
/** The file's name and type. */
export const WAVE_NAME = "morse-code.wav";
export const WAVE_TYPE = "audio/wav";

/** The samples of `timeline` sounded at `frequency` Hz, `rate` a second, with WAVE_QUIET before and after. */
export function drawTones(timeline: Timeline, frequency: number, rate: number): Int16Array {
    const lead = Math.round(WAVE_QUIET * rate);
    // The last tone's fall is ten time constants long, as the player lets it ring before it stops.
    const length = lead + Math.ceil((timeline.length / 1000 + 10 * TONE_EDGE + WAVE_QUIET) * rate);
    const samples = new Int16Array(length);
    // Where the gain is aimed from each sample on: up at a tone's start, down at its end.
    const changes = timeline.tones.flatMap((tone) => [
        { at: lead + Math.round((tone.start / 1000) * rate), to: TONE_VOLUME },
        { at: lead + Math.round(((tone.start + tone.length) / 1000) * rate), to: 0 },
    ]);
    const keep = Math.exp(-1 / (rate * TONE_EDGE));
    const step = (2 * Math.PI * frequency) / rate;
    let gain = 0;
    let aim = 0;
    let next = 0;
    for (let at = 0; at < length; at++) {
        while (next < changes.length && changes[next]!.at <= at) aim = changes[next++]!.to;
        gain = aim + (gain - aim) * keep;
        if (gain > 1e-5) samples[at] = Math.round(gain * Math.sin(step * at) * 32767);
    }
    return samples;
}

/** `samples`, `rate` a second, as a WAVE file: the RIFF header, the format chunk (PCM, one channel, 16 bits), the data. */
export function waveFile(samples: Int16Array, rate: number): Uint8Array {
    const data = samples.length * 2;
    const bytes = new Uint8Array(44 + data);
    const view = new DataView(bytes.buffer);
    const text = (at: number, word: string) =>
        [...word].forEach((char, i) => view.setUint8(at + i, char.charCodeAt(0)));
    text(0, "RIFF");
    view.setUint32(4, 36 + data, true);
    text(8, "WAVE");
    text(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // one channel
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true); // bytes a second
    view.setUint16(32, 2, true); // bytes a sample
    view.setUint16(34, 16, true); // bits a sample
    text(36, "data");
    view.setUint32(40, data, true);
    samples.forEach((sample, i) => view.setInt16(44 + i * 2, sample, true));
    return bytes;
}
