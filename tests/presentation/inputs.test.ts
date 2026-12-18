import { describe, expect, it } from "vitest";
import { decode, drawTones, MORSE_LANGUAGES, timeline, WAVE_RATE, type KeySpeed } from "$domain";
import {
    BoxesModel,
    KeyModel,
    MicrophoneModel,
    PlayerModel,
    HEADSET_RETURNS,
    RecordingModel,
    TONE_FREQUENCY,
    ToolModel,
} from "$presentation";
import {
    CODEBOOK_TABLES,
    FakeCodebooks,
    FakeDownloads,
    FakeFiles,
    FakeMicrophone,
    FakeSound,
    FakeTimers,
} from "../support/fakes";
import { keyed, pressed } from "../support/sound";

const INTERNATIONAL = MORSE_LANGUAGES.international;

describe("playing", () => {
    it("plays the Morse box at the speed chosen, and stops", () => {
        const sound = new FakeSound();
        const player = new PlayerModel(sound, new FakeDownloads());
        const views: boolean[] = [];
        player.subscribe((view) => views.push(view.playing));
        expect(player.play(". -", 20)).toBe("playing");
        expect(sound.played[0]!.tones).toEqual([
            { start: 0, length: 60 },
            { start: 240, length: 180 },
        ]);
        sound.played[0]!.ended();
        expect(views).toEqual([false, true, false]);
    });

    it("plays nothing when there is no signal, and says so where the browser has no sound", () => {
        const sound = new FakeSound();
        const player = new PlayerModel(sound, new FakeDownloads());
        expect(player.play("# abc", 20)).toBe("nothing");
        sound.silent = true;
        expect(player.play(".", 20)).toBe("silent");
    });

    it("stops what plays before playing again, and an old ending changes nothing", () => {
        const sound = new FakeSound();
        const player = new PlayerModel(sound, new FakeDownloads());
        player.play(".", 20);
        player.play("-", 20);
        expect(sound.played[0]!.stopped).toBe(true);
        let playing = true;
        player.subscribe((view) => (playing = view.playing));
        sound.played[0]!.ended();
        expect(playing).toBe(true);
    });

    it("saves the sound play makes, at the speed chosen", () => {
        const downloads = new FakeDownloads();
        const player = new PlayerModel(new FakeSound(), downloads);
        expect(player.download(". -", 20)).toBe("saved");
        const { samples, rate } = downloads.saved[0]!;
        expect(rate).toBe(WAVE_RATE);
        expect(samples).toEqual(drawTones(timeline(". -", 60), TONE_FREQUENCY, WAVE_RATE));
        expect(player.download(". -", 10)).toBe("saved");
        expect(downloads.saved[1]!.samples.length).toBeGreaterThan(samples.length);
    });

    it("saves nothing when there is no signal, and says so when the browser does not take the file", () => {
        const downloads = new FakeDownloads();
        const player = new PlayerModel(new FakeSound(), downloads);
        expect(player.download("# abc", 20)).toBe("nothing");
        expect(downloads.saved).toEqual([]);
        let unsaved = false;
        player.subscribe((view) => (unsaved = view.unsaved));
        downloads.refuse = true;
        expect(player.download(".", 20)).toBe("unsaved");
        expect(unsaved).toBe(true);
        downloads.refuse = false;
        player.download(".", 20);
        expect(unsaved).toBe(false);
    });
});

describe("the telegraph key", () => {
    function keyIn(
        runs: readonly { on: boolean; length: number }[],
        speed: { kind: "auto" } | { kind: "fixed"; wpm: number },
    ) {
        const sound = new FakeSound();
        const timers = new FakeTimers();
        const boxes = new BoxesModel("keyboard");
        const key = new KeyModel(sound, timers, boxes, speed);
        for (const run of runs) {
            if (run.on) key.down(timers.now());
            timers.pass(run.length);
            if (run.on) key.up(timers.now());
        }
        timers.pass(5000);
        return { boxes, sound, key };
    }

    it("sounds while down, and reads marks and the silences between them", () => {
        const { boxes, sound } = keyIn(pressed(". -.- / -", 15, 0, 1), { kind: "fixed", wpm: 15 });
        expect(sound.key).toEqual(["down", "up", "down", "up", "down", "up", "down", "up", "down", "up"]);
        expect(boxes.view.morse).toBe(". -.- / - / ");
    });

    it("follows a hand slower than it starts from", () => {
        const text = "SOS SOS HELLO WORLD";
        const morse = new BoxesModel("keyboard");
        morse.editText(text);
        const { boxes } = keyIn(pressed(morse.view.morse, 8, 0.2, 7), { kind: "auto" });
        expect(boxes.view.text.trim()).toBe(text);
    });

    it("takes a second press while down as the same press", () => {
        const sound = new FakeSound();
        const key = new KeyModel(sound, new FakeTimers(), new BoxesModel("keyboard"), { kind: "auto" });
        key.down(0);
        key.down(10);
        key.up(50);
        key.up(60);
        expect(sound.key).toEqual(["down", "up"]);
    });
});

describe("a recording", () => {
    const rate = 16_000;
    const sound = keyed("... --- ...", { wpm: 18, frequency: 700, rate, noise: 0.05, seed: 9 });
    const files = new FakeFiles(
        new Map([
            ["sos.wav", { samples: sound, rate }],
            ["noise.wav", { samples: new Float32Array(rate), rate }],
            ["text.txt", null],
        ]),
    );

    it("puts the Morse it holds in the box, with its tone and speed", async () => {
        const boxes = new BoxesModel("symbols");
        const recording = new RecordingModel(files, boxes);
        await recording.choose("sos.wav");
        expect(boxes.view).toMatchObject({ text: "SOS", morse: "··· −−− ···", source: "morse", playable: true });
        let view = null as unknown;
        recording.subscribe((now) => (view = now));
        expect(view).toEqual({ phase: "read", frequency: 700, wpm: 18 });
    });

    it("says when there is no tone, or no sound", async () => {
        const recording = new RecordingModel(files, new BoxesModel("keyboard"));
        const phases: string[] = [];
        recording.subscribe((view) => phases.push(view.phase));
        await recording.choose("noise.wav");
        await recording.choose("text.txt");
        expect(phases).toEqual(["idle", "reading", "noTone", "reading", "unreadable"]);
    });
});

describe("the microphone", () => {
    it("puts what it hears in the box as it comes, and ends the letter when stopped", async () => {
        const microphone = new FakeMicrophone();
        const boxes = new BoxesModel("keyboard");
        const model = new MicrophoneModel(microphone, boxes, { kind: "auto" });
        model.start();
        await Promise.resolve();
        const rate = 48_000;
        const sound = keyed("-.-. --.-", { wpm: 20, frequency: 650, rate, noise: 0.05, seed: 5, lead: 1200 });
        for (let from = 0; from < sound.length - rate * 0.3; from += 2048)
            microphone.heard!(sound.subarray(from, from + 2048), rate);
        model.stop();
        expect(decode(boxes.view.morse, INTERNATIONAL, "#").text).toBe("CQ");
        expect(microphone.stopped).toBe(1);
    });

    it("reads the start of slow sending at a speed set, which following takes a few letters to find", async () => {
        const rate = 48_000;
        const sound = keyed("... --- ...", { wpm: 5, frequency: 650, rate, noise: 0.05, seed: 7, lead: 1200 });
        const heard = (speed: KeySpeed) => {
            const microphone = new FakeMicrophone();
            const boxes = new BoxesModel("keyboard");
            const model = new MicrophoneModel(microphone, boxes, speed);
            model.start();
            return Promise.resolve().then(() => {
                for (let from = 0; from < sound.length; from += 2048)
                    microphone.heard!(sound.subarray(from, from + 2048), rate);
                model.stop();
                return boxes.view.text;
            });
        };
        expect(await heard({ kind: "auto" })).not.toBe("SOS");
        expect(await heard({ kind: "fixed", wpm: 5 })).toBe("SOS");
    });

    it("reads at the speed set from the moment it is set", async () => {
        const microphone = new FakeMicrophone();
        const boxes = new BoxesModel("keyboard");
        const model = new MicrophoneModel(microphone, boxes, { kind: "auto" });
        model.start();
        await Promise.resolve();
        model.useSpeed({ kind: "fixed", wpm: 5 });
        const rate = 48_000;
        const sound = keyed("... --- ...", { wpm: 5, frequency: 650, rate, noise: 0.05, seed: 7, lead: 1200 });
        for (let from = 0; from < sound.length; from += 2048)
            microphone.heard!(sound.subarray(from, from + 2048), rate);
        model.stop();
        expect(boxes.view.text).toBe("SOS");
    });

    it("says why it is not heard", async () => {
        const microphone = new FakeMicrophone();
        microphone.refuse = "refused";
        const model = new MicrophoneModel(microphone, new BoxesModel("keyboard"), { kind: "auto" });
        const views: unknown[] = [];
        model.subscribe((now) => views.push(now));
        model.start();
        expect(views.at(-1)).toEqual({ phase: "starting", listening: true, reason: null, frequency: null, wpm: null });
        await Promise.resolve();
        await Promise.resolve();
        expect(views.at(-1)).toEqual({
            phase: "failed",
            listening: false,
            reason: "refused",
            frequency: null,
            wpm: null,
        });
    });
});

describe("the translator", () => {
    function tool(codebooks = new FakeCodebooks()) {
        return new ToolModel({
            sound: new FakeSound(),
            files: new FakeFiles(new Map()),
            downloads: new FakeDownloads(),
            microphone: new FakeMicrophone(),
            timers: new FakeTimers(),
            codebooks,
        });
    }

    it("plays after the microphone once a headset is back from its call mode — the quiet first, as part of what plays", async () => {
        const sound = new FakeSound();
        const timers = new FakeTimers();
        const translator = new ToolModel({
            sound,
            files: new FakeFiles(new Map()),
            downloads: new FakeDownloads(),
            microphone: new FakeMicrophone(),
            timers,
            codebooks: new FakeCodebooks(),
        });
        translator.boxes.editText("E");
        translator.play();
        expect(sound.played[0]!.tones[0]!.start).toBe(0);
        translator.listen();
        await Promise.resolve();
        timers.pass(5000);
        translator.play();
        expect(sound.played[1]!.tones[0]!.start).toBe(HEADSET_RETURNS);
        expect(sound.played[1]!.length).toBe(HEADSET_RETURNS + 60);
        timers.pass(500);
        translator.play();
        expect(sound.played[2]!.tones[0]!.start).toBe(HEADSET_RETURNS - 500);
        timers.pass(HEADSET_RETURNS);
        translator.play();
        expect(sound.played[3]!.tones[0]!.start).toBe(0);
    });

    it("stops the microphone before playing — it would write what plays in the box — and what plays before listening", async () => {
        const sound = new FakeSound();
        const microphone = new FakeMicrophone();
        const translator = new ToolModel({
            sound,
            files: new FakeFiles(new Map()),
            downloads: new FakeDownloads(),
            microphone,
            timers: new FakeTimers(),
            codebooks: new FakeCodebooks(),
        });
        translator.boxes.editText("SOS");
        translator.listen();
        await Promise.resolve();
        expect(translator.microphone.listening).toBe(true);
        expect(translator.play()).toBe("playing");
        expect(microphone.stopped).toBe(1);
        expect(translator.microphone.listening).toBe(false);
        translator.listen();
        expect(sound.played[0]!.stopped).toBe(true);
    });

    it("fetches the codebooks the first time a Han character is written, and reads the boxes with them", async () => {
        const codebooks = new FakeCodebooks();
        const translator = tool(codebooks);
        translator.boxes.editText("hello");
        expect(codebooks.asked).toBe(0);
        translator.boxes.editText("电报");
        expect(codebooks.asked).toBe(1);
        expect(translator.boxes.view.morse).toBe("# #");
        await Promise.resolve();
        expect(translator.boxes.view.language).toBe("chineseSimplified");
        expect(translator.boxes.view.morse).toBe("--... .---- ----. ...-- / .---- ----- ...-- ..---");
        translator.boxes.editText("電報");
        expect(translator.boxes.view.language).toBe("chineseTraditional");
        expect(codebooks.asked).toBe(1);
    });

    it("fetches the codebooks for a page read in Chinese, and for the explanations of a Chinese book", async () => {
        const forPage = new FakeCodebooks();
        tool(forPage).boxes.usePageLanguage("chineseTraditional");
        expect(forPage.asked).toBe(1);
        const forBook = new FakeCodebooks();
        const translator = tool(forBook);
        let tables: unknown = null;
        translator.codebooks.subscribe((now) => (tables = now));
        translator.explain("korean");
        expect(forBook.asked).toBe(0);
        translator.explain("chineseSimplified");
        expect(forBook.asked).toBe(1);
        expect(tables).toBeNull();
        await Promise.resolve();
        expect(tables).toBe(CODEBOOK_TABLES);
    });

    it("asks for the codebooks again after a fetch that failed, and not for Japanese or Korean", async () => {
        const codebooks = new FakeCodebooks();
        codebooks.failing = true;
        const translator = tool(codebooks);
        translator.boxes.editText("中");
        await Promise.resolve();
        expect(translator.boxes.view.morse).toBe("#");
        codebooks.failing = false;
        translator.boxes.editText("中文");
        expect(codebooks.asked).toBe(2);
        await Promise.resolve();
        expect(translator.boxes.view.morse).toBe("----- ----- ..--- ..--- / ..--- ....- ..--- ----.");
        const japanese = new FakeCodebooks();
        const other = tool(japanese);
        other.boxes.usePageLanguage("japanese");
        other.boxes.editText("日本");
        other.boxes.editText("日本のことば");
        expect(japanese.asked).toBe(0);
    });

    it("redraws the Morse when the notation is chosen", () => {
        const translator = tool();
        translator.boxes.editText("a");
        translator.choices.choose("notation", "symbols");
        expect(translator.boxes.view.morse).toBe("·−");
    });

    it("stops the microphone when another way is chosen", async () => {
        const translator = tool();
        translator.chooseWay("microphone");
        translator.microphone.start();
        await Promise.resolve();
        translator.chooseWay("keys");
        let phase = "";
        translator.microphone.subscribe((view) => (phase = view.phase));
        expect(phase).toBe("off");
    });

    it("reads the telegraph key at its own speed, not the speed sound is played at", () => {
        const translator = tool();
        let wpm = 0;
        translator.key.subscribe((view) => (wpm = view.wpm));
        translator.choices.choose("keySpeed", "fixed");
        translator.choices.chooseWpm("keyWpm", 25);
        expect(wpm).toBeCloseTo(25);
        translator.choices.chooseWpm("wpm", 10);
        expect(wpm).toBeCloseTo(25);
    });

    it("keeps the speed within what is offered", () => {
        const translator = tool();
        translator.choices.chooseWpm("wpm", 100);
        expect(translator.choices.view.wpm).toBe(40);
        translator.choices.chooseWpm("wpm", Number.NaN);
        expect(translator.choices.view.wpm).toBe(40);
        translator.choices.chooseWpm("keyWpm", 1);
        expect(translator.choices.view.keyWpm).toBe(5);
    });
});
