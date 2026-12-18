import { describe, expect, it } from "vitest";
import { waveFile } from "$data";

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
