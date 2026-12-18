// The sound saved as a file: a WAVE file — RIFF, 16-bit PCM, one channel — named for what it holds.

/** The file's name and type. */
export const WAVE_NAME = "morse-code.wav";
export const WAVE_TYPE = "audio/wav";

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
