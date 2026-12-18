import { describe, expect, it } from "vitest";
import { COUNT_AFTER, LANGUAGE_TAGS, MORSE_LANGUAGE_IDS, ToolModel, type TranslatorEvent } from "$presentation";
import { FakeCodebooks, FakeDownloads, FakeFiles, FakeMicrophone, FakeSound, FakeTimers } from "../support/fakes";
import { keyed } from "../support/sound";

const rate = 16_000;
const sos = keyed("... --- ...", { wpm: 18, frequency: 700, rate, noise: 0.05, seed: 9 });

/** The translator with stand-ins, and the events it sent. */
function counted() {
    const parts = {
        sound: new FakeSound(),
        files: new FakeFiles(
            new Map([
                ["sos.wav", { samples: sos, rate }],
                ["noise.mp3", { samples: new Float32Array(rate), rate }],
                ["notes.txt", null],
            ]),
        ),
        downloads: new FakeDownloads(),
        microphone: new FakeMicrophone(),
        timers: new FakeTimers(),
        codebooks: new FakeCodebooks(),
    };
    const tool = new ToolModel(parts);
    const events: TranslatorEvent[] = [];
    tool.onEvent((event) => events.push(event));
    return { tool, events, ...parts };
}

describe("what is counted", () => {
    it("counts writing by hand once it rests — not each key, not an empty box, not the same twice", () => {
        const { tool, events, timers } = counted();
        tool.boxes.editText("S");
        tool.boxes.editText("SO");
        tool.boxes.editText("SOS");
        timers.pass(COUNT_AFTER - 1);
        expect(events).toEqual([]);
        timers.pass(1);
        expect(events).toEqual([{ type: "translate", direction: "encode", language: "international", result: "ok" }]);
        tool.boxes.editText("SOS!");
        tool.boxes.editText("SOS");
        timers.pass(COUNT_AFTER);
        tool.boxes.editText("");
        timers.pass(COUNT_AFTER);
        expect(events).toHaveLength(1);
        tool.boxes.editMorse("... --- ... ........");
        timers.pass(COUNT_AFTER);
        expect(events[1]).toEqual({
            type: "translate",
            direction: "decode",
            language: "international",
            result: "unknown",
        });
    });

    it("counts the language as it follows the text, and as it is chosen", () => {
        const { tool, events, timers } = counted();
        tool.boxes.editText("안녕");
        tool.boxes.useLanguage("japanese");
        expect(events).toEqual([
            { type: "language", language: "ko", how: "automatic" },
            { type: "language", language: "ja", how: "manual" },
        ]);
        timers.pass(COUNT_AFTER);
        expect(events[2]).toEqual({ type: "translate", direction: "encode", language: "ko", result: "ok" });
    });

    it("counts the keys and the telegraph key once they rest, the telegraph key with the speed it read", () => {
        const { tool, events, timers } = counted();
        tool.boxes.signal("dot");
        tool.boxes.endLetter();
        timers.pass(COUNT_AFTER);
        expect(events).toEqual([{ type: "input", way: "keys", language: "international" }]);
        tool.key.down(0);
        tool.key.up(100);
        timers.pass(COUNT_AFTER + 2000);
        expect(events[1]).toEqual({ type: "input", way: "telegraph_key", language: "international", wpm: 12 });
        expect(events).toHaveLength(2);
    });

    it("counts playing and saving with the speed, not when there is nothing to play", () => {
        const { tool, events, sound, downloads } = counted();
        tool.play();
        tool.download();
        expect(events).toEqual([]);
        tool.boxes.editText("E");
        tool.choices.chooseWpm("wpm", 25);
        events.length = 0;
        tool.play();
        sound.silent = true;
        tool.play();
        tool.download();
        downloads.refuse = true;
        tool.download();
        expect(events).toEqual([
            { type: "play", wpm: 25, result: "playing" },
            { type: "play", wpm: 25, result: "silent" },
            { type: "download", wpm: 25, result: "saved", format: "wav" },
            { type: "download", wpm: 25, result: "failed", format: "wav" },
        ]);
    });

    it("counts each sound file read, with its kind", async () => {
        const { tool, events } = counted();
        await tool.recording.choose("sos.wav");
        await tool.recording.choose("noise.mp3");
        await tool.recording.choose("notes.txt");
        expect(events).toEqual([
            { type: "recording", result: "read", wpm: 18, format: "wav" },
            { type: "recording", result: "no_tone", format: "mp3" },
            { type: "recording", result: "unreadable", format: "other" },
        ]);
    });

    it("counts the microphone opening, or why it did not, and its stopping", async () => {
        const { tool, events, microphone } = counted();
        tool.listen();
        await Promise.resolve();
        tool.microphone.stop();
        microphone.refuse = "refused";
        tool.listen();
        await Promise.resolve();
        expect(events).toEqual([
            { type: "microphone", action: "start", result: "listening" },
            { type: "microphone", action: "stop", wpm: null },
            { type: "microphone", action: "start", result: "refused" },
        ]);
    });

    it("counts options as chosen, and speeds once the slider rests", () => {
        const { tool, events, timers } = counted();
        tool.choices.choose("layout", "textOverMorse");
        tool.choices.choose("notation", "symbols");
        tool.choices.choose("keySpeed", "fixed");
        tool.choices.chooseWpm("keyWpm", 14);
        tool.choices.chooseWpm("keyWpm", 16);
        expect(events).toEqual([
            { type: "setting", setting: "layout", value: "text_over_morse" },
            { type: "setting", setting: "notation", value: "symbols" },
            { type: "setting", setting: "key_speed", value: "fixed" },
        ]);
        timers.pass(COUNT_AFTER);
        expect(events[3]).toEqual({ type: "setting", setting: "key_wpm", wpm: 16 });
        expect(events).toHaveLength(4);
    });

    it("counts tabs, and the explanations' pages chosen — not the page a tab opens on", () => {
        const { tool, events } = counted();
        tool.chooseWay("telegraphKey");
        tool.chooseSection("explain");
        tool.explain("thai");
        tool.chooseSection("translate");
        tool.explain("korean", "basis");
        expect(events).toEqual([
            { type: "tab", tab: "telegraph_key" },
            { type: "tab", tab: "explain" },
            { type: "explain", language: "th", from: "list" },
            { type: "tab", tab: "translate" },
            { type: "explain", language: "ko", from: "basis" },
        ]);
    });

    it("names every language by a tag of its own", () => {
        const tags = MORSE_LANGUAGE_IDS.map((id) => LANGUAGE_TAGS[id]);
        expect(new Set(tags).size).toBe(MORSE_LANGUAGE_IDS.length);
        expect(tags[0]).toBe("international");
    });

    it("never sends what was written, keyed or heard", async () => {
        const { tool, events, timers } = counted();
        tool.boxes.editText("HELLO WORLD");
        timers.pass(COUNT_AFTER);
        tool.boxes.editMorse(".... .. / - .... . .-. .");
        timers.pass(COUNT_AFTER);
        tool.play();
        await tool.recording.choose("sos.wav");
        const sent = JSON.stringify(events);
        for (const written of ["HELLO", "WORLD", "....", "THERE", "SOS", "sos.wav", "... ---"])
            expect(sent).not.toContain(written);
        expect(events.length).toBeGreaterThan(3);
    });

    it("sends nothing once taken apart", () => {
        const { tool, events, timers } = counted();
        tool.boxes.editText("SOS");
        tool.dispose();
        timers.pass(COUNT_AFTER);
        expect(events).toEqual([]);
    });
});
