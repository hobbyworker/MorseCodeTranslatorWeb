import { describe, expect, it } from "vitest";
import { drawTones, timeline, TONE_EDGE, TONE_VOLUME, WAVE_QUIET, WAVE_RATE, waveFile } from "$domain";

const RATE = WAVE_RATE;
const LEAD = WAVE_QUIET * RATE;
/** The samples between two times, in ms from the first tone's start. */
const between = (samples: Int16Array, from: number, to: number) =>
    samples.slice(LEAD + (from / 1000) * RATE, LEAD + (to / 1000) * RATE);
const loudest = (samples: Int16Array) => samples.reduce((most, sample) => Math.max(most, Math.abs(sample)), 0);

describe("the sound as samples", () => {
    // A dot then a dash at 20 words a minute: 60 ms on, 60 off, 180 on.
    const samples = drawTones(timeline(".-", 60), 600, RATE);

    it("is quiet before the first tone and after the last, and as long as the tones and the quiet", () => {
        expect(samples.length).toBe(LEAD + Math.ceil((0.3 + 10 * TONE_EDGE + WAVE_QUIET) * RATE));
        expect(loudest(samples.slice(0, LEAD))).toBe(0);
        expect(loudest(between(samples, 300 + 20, 300 + WAVE_QUIET * 1000))).toBe(0);
    });

    it("sounds the tones at the player's volume, and is all but silent in the gaps", () => {
        const full = Math.round(TONE_VOLUME * 32767);
        expect(loudest(between(samples, 10, 55))).toBeGreaterThan(full * 0.99);
        expect(loudest(between(samples, 10, 55))).toBeLessThanOrEqual(full);
        expect(loudest(between(samples, 80, 115))).toBe(0);
        expect(loudest(between(samples, 130, 290))).toBeGreaterThan(full * 0.99);
    });

    it("comes and goes as the player's gain does — most of the way in 4.5 ms, not at once", () => {
        const rise = between(samples, 0, 4.5);
        expect(loudest(rise.slice(0, 4))).toBeLessThan(TONE_VOLUME * 32767 * 0.6);
        expect(loudest(between(samples, 4.5, 10))).toBeGreaterThan(TONE_VOLUME * 32767 * 0.9);
    });

    it("is a sine at the pitch given", () => {
        const dash = between(samples, 130, 290);
        let crossings = 0;
        for (let at = 1; at < dash.length; at++) if (dash[at - 1]! < 0 !== dash[at]! < 0) crossings++;
        // 600 Hz for 160 ms crosses zero twice a cycle: 192 times.
        expect(crossings).toBeGreaterThanOrEqual(190);
        expect(crossings).toBeLessThanOrEqual(194);
    });
});

describe("the WAVE file", () => {
    const samples = Int16Array.of(0, 1, -1, 32767, -32768);
    const bytes = waveFile(samples, 8000);
    const view = new DataView(bytes.buffer);
    const text = (at: number) => String.fromCharCode(...bytes.slice(at, at + 4));

    it("is a RIFF WAVE file of 16-bit PCM, one channel, at the rate given", () => {
        expect(bytes.length).toBe(44 + 10);
        expect([text(0), text(8), text(12), text(36)]).toEqual(["RIFF", "WAVE", "fmt ", "data"]);
        expect(view.getUint32(4, true)).toBe(36 + 10);
        expect(view.getUint32(16, true)).toBe(16);
        expect(view.getUint16(20, true)).toBe(1);
        expect(view.getUint16(22, true)).toBe(1);
        expect(view.getUint32(24, true)).toBe(8000);
        expect(view.getUint32(28, true)).toBe(16000);
        expect(view.getUint16(32, true)).toBe(2);
        expect(view.getUint16(34, true)).toBe(16);
        expect(view.getUint32(40, true)).toBe(10);
    });

    it("holds the samples little-endian after the header", () => {
        expect([0, 1, 2, 3, 4].map((i) => view.getInt16(44 + i * 2, true))).toEqual([0, 1, -1, 32767, -32768]);
        expect([...bytes.slice(44 + 6, 44 + 8)]).toEqual([0xff, 0x7f]);
    });
});
