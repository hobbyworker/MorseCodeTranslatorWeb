import { describe, expect, it } from "vitest";
import {
    decode,
    dotLength,
    drawTones,
    encode,
    findTone,
    MORSE_LANGUAGES,
    NOTATIONS,
    readRecording,
    timeline,
    ToneListener,
    WAVE_RATE,
} from "$domain";
import { keyed } from "../support/sound";

const INTERNATIONAL = MORSE_LANGUAGES.international;

const TEXT = "CQ CQ DE HL1ABC = THE QUICK BROWN FOX 73";
const morse = encode(TEXT, NOTATIONS.keyboard, "#").morse;

describe("finding the tone", () => {
    it("finds the frequency of the tone within a spectrum's step", () => {
        const sound = keyed(morse, { wpm: 20, frequency: 700, rate: 16_000, noise: 0.05, seed: 1 });
        expect(findTone(sound, 16_000)).toBeCloseTo(700, -1);
    });

    it("finds none in noise alone", () => {
        const sound = keyed("", { wpm: 20, frequency: 700, rate: 16_000, noise: 0.3, seed: 2, lead: 1500 });
        expect(findTone(sound, 16_000)).toBeNull();
    });
});

describe("reading a recording", () => {
    it.each([
        { wpm: 8, frequency: 500, noise: 0.05 },
        { wpm: 20, frequency: 650, noise: 0.15 },
        { wpm: 30, frequency: 800, noise: 0.1 },
        { wpm: 40, frequency: 1000, noise: 0.05 },
    ])("reads $wpm words a minute at $frequency Hz in noise of $noise", ({ wpm, frequency, noise }) => {
        const rate = 16_000;
        const reading = readRecording(keyed(morse, { wpm, frequency, rate, noise, seed: wpm }), rate);
        expect(reading.found).toBe(true);
        if (!reading.found) return;
        expect(decode(reading.morse, INTERNATIONAL, "#").text).toBe(TEXT);
        expect(reading.frequency).toBeCloseTo(frequency, -1);
        expect(reading.wpm).toBeGreaterThan(wpm * 0.9);
        expect(reading.wpm).toBeLessThan(wpm * 1.1);
    });

    /** The file the translator saves for `morse` at `wpm`, as samples — at its own rate, or twice it as a browser reads it. */
    const saved = (morse: string, wpm: number, twice: boolean) => {
        const file = drawTones(timeline(morse, dotLength(wpm)), 600, WAVE_RATE);
        const samples = Float32Array.from(file, (sample) => sample / 32768);
        if (!twice) return { samples, rate: WAVE_RATE };
        const doubled = Float32Array.from({ length: samples.length * 2 }, (_, at) =>
            at % 2 === 0 ? samples[at / 2]! : (samples[(at - 1) / 2]! + (samples[(at + 1) / 2] ?? 0)) / 2,
        );
        return { samples: doubled, rate: WAVE_RATE * 2 };
    };

    it.each([5, 10, 15, 20, 25, 30, 35, 40])(
        "reads back the file the translator saves at %i words a minute — its gaps silent, no noise to go by",
        (wpm) => {
            for (const twice of [false, true]) {
                const { samples, rate } = saved(morse, wpm, twice);
                const reading = readRecording(samples, rate);
                expect(reading.found).toBe(true);
                if (!reading.found) return;
                expect(decode(reading.morse, INTERNATIONAL, "#").text).toBe(TEXT);
                expect(reading.wpm).toBeGreaterThan(wpm * 0.9);
                expect(reading.wpm).toBeLessThan(wpm * 1.1);
            }
        },
    );

    it("reads back a saved file of Hangul, its syllables apart", () => {
        const korean = MORSE_LANGUAGES.korean;
        const sent = encode("안녕하세요 모스 부호", NOTATIONS.keyboard, "#", korean).morse;
        const { samples, rate } = saved(sent, 20, true);
        const reading = readRecording(samples, rate, true);
        expect(reading.found).toBe(true);
        if (!reading.found) return;
        expect(decode(reading.morse, korean, "#").text).toBe("안녕하세요 모스 부호");
    });

    it("finds nothing in a recording without a tone", () => {
        const sound = keyed("", { wpm: 20, frequency: 700, rate: 16_000, noise: 0.2, seed: 3, lead: 2000 });
        expect(readRecording(sound, 16_000)).toEqual({ found: false });
    });
});

describe("hearing the microphone", () => {
    it("reads sound as it comes, in the blocks an audio worklet gives", () => {
        const rate = 48_000;
        const sound = keyed(morse, { wpm: 18, frequency: 600, rate, noise: 0.1, seed: 4, lead: 1500 });
        const listener = new ToneListener(rate);
        let heard = "";
        for (let from = 0; from < sound.length; from += 128)
            heard += listener.hear(sound.subarray(from, from + 128)).settled;
        heard += listener.end().settled;
        expect(decode(heard, INTERNATIONAL, "#").text).toBe(TEXT);
        expect(listener.frequency).toBeCloseTo(600, -1);
        expect(listener.wpm).toBeGreaterThan(18 * 0.9);
    });

    it("reads sound that starts with silence — a microphone opening — and a key stuck down for a while", () => {
        const rate = 48_000;
        const keying = { wpm: 18, frequency: 600, rate, noise: 0.03, seed: 6 };
        const stuck = keyed("-", { ...keying, wpm: 0.4, lead: 0 });
        const sound = [new Float32Array(rate), keyed(morse, { ...keying, lead: 1500 }), stuck, keyed(morse, keying)];
        const listener = new ToneListener(rate);
        let heard = "";
        for (const part of sound) {
            for (let from = 0; from < part.length; from += 2048)
                heard += listener.hear(part.subarray(from, from + 2048)).settled;
        }
        heard += listener.end().settled;
        const words = decode(heard, INTERNATIONAL, "#").text.split(" ");
        const count = TEXT.split(" ").length;
        expect(words.slice(0, count).join(" ")).toBe(TEXT);
        expect(words.slice(-count).join(" ")).toBe(TEXT);
    });
});
