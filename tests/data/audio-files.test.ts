import { describe, expect, it } from "vitest";
import { BrowserAudioFiles } from "../../src/data/audio-files";

describe("a sound file's kind", () => {
    const files = new BrowserAudioFiles(() => {
        throw new Error("not read here");
    });
    const file = (type: string, name: string) => Object.assign(new Blob([], { type }), { name });

    it("is told by its media type", () => {
        expect(files.formatOf(file("audio/wav", "a"))).toBe("wav");
        expect(files.formatOf(file("audio/x-wav", "a"))).toBe("wav");
        expect(files.formatOf(file("audio/vnd.wave", "a"))).toBe("wav");
        expect(files.formatOf(file("audio/mpeg", "a"))).toBe("mp3");
        expect(files.formatOf(file("audio/x-m4a", "a"))).toBe("m4a");
        expect(files.formatOf(file("audio/ogg; codecs=opus", "a"))).toBe("ogg");
        expect(files.formatOf(file("video/webm", "a"))).toBe("webm");
        expect(files.formatOf(file("audio/flac", "a"))).toBe("flac");
    });

    it("is told by the end of its name when it has no type, and is other for anything else", () => {
        expect(files.formatOf(file("", "Recording.M4A"))).toBe("m4a");
        expect(files.formatOf(file("", "cq.opus"))).toBe("ogg");
        expect(files.formatOf(file("", "notes.txt"))).toBe("other");
        expect(files.formatOf(file("text/plain", "notes"))).toBe("other");
        expect(files.formatOf(new Blob([]))).toBe("other");
    });
});
