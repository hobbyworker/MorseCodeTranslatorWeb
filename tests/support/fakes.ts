// Stand-ins for the browser's side, behaving as the real ones were seen to: a sound that records what it was asked to
// play, downloads kept in a list, timers run by hand, files and a microphone that answer as told, and the codebooks'
// tables fetched when asked.

import type { CodebookTables, Tone } from "$domain";
import type {
    CodebookSource,
    Downloads,
    Microphone,
    MicrophoneFailure,
    RecordingFormat,
    Samples,
    Sound,
    SoundFiles,
    Timers,
} from "$presentation";
import { SIMPLIFIED, TRADITIONAL, TRADITIONAL_PRINTED } from "../../src/data/codebook-tables";

/** The codebooks' tables as the data layer hands them over. */
export const CODEBOOK_TABLES: CodebookTables = {
    chineseSimplified: { rows: SIMPLIFIED },
    chineseTraditional: { rows: TRADITIONAL, alsoSent: TRADITIONAL_PRINTED },
};

/** The codebooks: fetched when asked, or failing while `failing`; `asked` counts the askings. */
export class FakeCodebooks implements CodebookSource {
    asked = 0;
    failing = false;

    load(): Promise<CodebookTables | null> {
        this.asked += 1;
        return Promise.resolve(this.failing ? null : CODEBOOK_TABLES);
    }
}

export class FakeSound implements Sound {
    played: { tones: readonly Tone[]; length: number; frequency: number; ended: () => void; stopped: boolean }[] = [];
    key: ("down" | "up")[] = [];
    silent = false;

    play(tones: readonly Tone[], length: number, frequency: number, ended: () => void) {
        if (this.silent) return null;
        const playing = { tones, length, frequency, ended, stopped: false };
        this.played.push(playing);
        return { stop: () => (playing.stopped = true) };
    }

    keyDown(): void {
        this.key.push("down");
    }

    keyUp(): void {
        this.key.push("up");
    }

    closed = false;

    close(): void {
        this.closed = true;
    }
}

/** Downloads kept in a list; `refuse` makes the browser not take them. */
export class FakeDownloads implements Downloads {
    saved: { samples: Int16Array; rate: number }[] = [];
    refuse = false;

    saveSound(samples: Int16Array, rate: number): boolean {
        if (this.refuse) return false;
        this.saved.push({ samples, rate });
        return true;
    }
}

/** Timers run by hand: `pass(ms)` moves time on and runs what is due, in order. */
export class FakeTimers implements Timers {
    #now = 0;
    #waiting: { at: number; run: () => void; done: boolean }[] = [];

    after(ms: number, run: () => void): () => void {
        const timer = { at: this.#now + ms, run, done: false };
        this.#waiting.push(timer);
        return () => (timer.done = true);
    }

    pass(ms: number): void {
        const until = this.#now + ms;
        for (;;) {
            const due = this.#waiting
                .filter((timer) => !timer.done && timer.at <= until)
                .sort((a, b) => a.at - b.at)[0];
            if (due === undefined) break;
            this.#now = due.at;
            due.done = true;
            due.run();
        }
        this.#now = until;
    }

    now(): number {
        return this.#now;
    }
}

export class FakeFiles implements SoundFiles<string> {
    readonly #files: ReadonlyMap<string, Samples | null>;

    constructor(files: ReadonlyMap<string, Samples | null>) {
        this.#files = files;
    }

    read(file: string): Promise<Samples | null> {
        return Promise.resolve(this.#files.get(file) ?? null);
    }

    /** By the end of the name, as the browser's does when the file has no type. */
    formatOf(file: string): RecordingFormat {
        return file.endsWith(".wav") ? "wav" : file.endsWith(".mp3") ? "mp3" : "other";
    }
}

export class FakeMicrophone implements Microphone {
    heard: ((samples: Float32Array, rate: number) => void) | null = null;
    stopped = 0;
    refuse: MicrophoneFailure | null = null;

    listen(heard: (samples: Float32Array, rate: number) => void) {
        if (this.refuse !== null) return Promise.resolve({ ok: false as const, reason: this.refuse });
        this.heard = heard;
        return Promise.resolve({ ok: true as const, hearing: { stop: () => (this.stopped += 1) } });
    }
}
