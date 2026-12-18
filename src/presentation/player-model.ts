// Playing the Morse box as sound, and stopping it; and saving the same sound as a file.

import { dotLength, drawTones, timeline, WAVE_NAME, WAVE_RATE, WAVE_TYPE, waveFile } from "$domain";
import type { Downloads, Playing, Sound } from "./ports";
import { Store } from "./store";

/** The tone's pitch, in Hz. */
export const TONE_FREQUENCY = 600;

export interface PlayerView {
    readonly playing: boolean;
    /** The last press found no sound in the browser. */
    readonly silent: boolean;
    /** The last download was not taken by the browser. */
    readonly unsaved: boolean;
}

/** What pressing play did: played, found nothing to play, or found no sound in the browser. */
export type PlayResult = "playing" | "nothing" | "silent";

/** What pressing download did: saved the file, found nothing to save, or the browser did not take it. */
export type DownloadResult = "saved" | "nothing" | "unsaved";

export class PlayerModel {
    readonly #sound: Sound;
    readonly #downloads: Downloads;
    readonly #store = new Store<PlayerView>({ playing: false, silent: false, unsaved: false });
    #playing: Playing | null = null;

    constructor(sound: Sound, downloads: Downloads) {
        this.#sound = sound;
        this.#downloads = downloads;
    }

    subscribe(run: (view: PlayerView) => void): () => void {
        return this.#store.subscribe(run);
    }

    /**
     * Plays `morse` at `wpm` words a minute, `after` ms of quiet first, after stopping what is playing. Call it inside
     * the press: the quiet is part of what plays, not a wait before it.
     */
    play(morse: string, wpm: number, after = 0): PlayResult {
        this.stop();
        const line = timeline(morse, dotLength(wpm));
        if (line.tones.length === 0) return "nothing";
        const tones = line.tones.map((tone) => ({ ...tone, start: tone.start + after }));
        const length = line.length + after;
        const playing = this.#sound.play(tones, length, TONE_FREQUENCY, () => {
            if (this.#playing !== playing) return;
            this.#playing = null;
            this.#store.set({ playing: false, silent: false, unsaved: false });
        });
        if (playing === null) {
            this.#store.set({ playing: false, silent: true, unsaved: false });
            return "silent";
        }
        this.#playing = playing;
        this.#store.set({ playing: true, silent: false, unsaved: false });
        return "playing";
    }

    /** Saves `morse` at `wpm` words a minute as a WAVE file — the sound play makes. Call it inside the press. */
    download(morse: string, wpm: number): DownloadResult {
        const line = timeline(morse, dotLength(wpm));
        if (line.tones.length === 0) return "nothing";
        const saved = this.#downloads.save(
            waveFile(drawTones(line, TONE_FREQUENCY, WAVE_RATE), WAVE_RATE),
            WAVE_NAME,
            WAVE_TYPE,
        );
        this.#store.set({ ...this.#store.view, silent: false, unsaved: !saved });
        return saved ? "saved" : "unsaved";
    }

    stop(): void {
        this.#playing?.stop();
        this.#playing = null;
        if (this.#store.view.playing) this.#store.set({ playing: false, silent: false, unsaved: false });
    }

    clear(): void {
        this.stop();
        this.#store.clear();
    }
}
