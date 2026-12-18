// The sound the translator makes, with the Web Audio API: a timeline of tones played, and the key's tone while it is
// held — at the volume and edges the domain gives, which a downloaded file has too. One audio context serves the
// element's sound — made, or woken, inside the press that asks for sound, as browsers let a page sound only after the
// user has pressed something. The microphone has a context of its own (microphone.ts).

import { TONE_EDGE as EDGE, TONE_VOLUME as VOLUME, type Tone } from "$domain";

/** How far ahead the first tone is put, in seconds, so it is not cut short while the context wakes. */
const AHEAD = 0.06;

/** A timeline being played. */
export interface PlayingSound {
    stop(): void;
}

export class BrowserSound {
    readonly #make: () => AudioContext;
    #context: AudioContext | null = null;
    #key: { readonly oscillator: OscillatorNode; readonly gain: GainNode } | null = null;

    /** `make` makes the audio context — `() => new AudioContext()` in a browser. */
    constructor(make: () => AudioContext) {
        this.#make = make;
    }

    /** The audio context, made or woken now; null where the browser has none. Call it inside the press. */
    awake(): AudioContext | null {
        if (this.#context === null) {
            try {
                this.#context = this.#make();
            } catch {
                return null;
            }
        }
        if (this.#context.state === "suspended") {
            this.#context.resume().then(
                () => {},
                () => {},
            );
        }
        return this.#context;
    }

    /**
     * Plays `tones` (each from the start, in ms) at `frequency` Hz, the whole `length` ms long; `ended` runs when it ends
     * on its own. Null where the browser makes no sound. Call it inside the press.
     */
    play(tones: readonly Tone[], length: number, frequency: number, ended: () => void): PlayingSound | null {
        const context = this.awake();
        if (context === null) return null;
        const start = context.currentTime + AHEAD;
        const oscillator = context.createOscillator();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        const gain = context.createGain();
        gain.gain.setValueAtTime(0, 0);
        for (const tone of tones) {
            gain.gain.setTargetAtTime(VOLUME, start + tone.start / 1000, EDGE);
            gain.gain.setTargetAtTime(0, start + (tone.start + tone.length) / 1000, EDGE);
        }
        oscillator.connect(gain).connect(context.destination);
        let stopped = false;
        oscillator.onended = () => {
            oscillator.disconnect();
            gain.disconnect();
            if (!stopped) ended();
        };
        oscillator.start(start);
        oscillator.stop(start + length / 1000 + 10 * EDGE);
        return {
            stop: () => {
                stopped = true;
                const now = context.currentTime;
                gain.gain.cancelScheduledValues(now);
                gain.gain.setTargetAtTime(0, now, EDGE);
                oscillator.stop(now + 10 * EDGE);
            },
        };
    }

    /** Sounds the key's tone at `frequency` Hz from now. Call it inside the press. */
    keyDown(frequency: number): void {
        const context = this.awake();
        if (context === null) return;
        if (this.#key === null) {
            const oscillator = context.createOscillator();
            oscillator.type = "sine";
            const gain = context.createGain();
            gain.gain.value = 0;
            oscillator.connect(gain).connect(context.destination);
            oscillator.start();
            this.#key = { oscillator, gain };
        }
        this.#key.oscillator.frequency.value = frequency;
        this.#key.gain.gain.setTargetAtTime(VOLUME, context.currentTime, EDGE);
    }

    /** Silences the key's tone from now. */
    keyUp(): void {
        const context = this.awake();
        if (context === null || this.#key === null) return;
        this.#key.gain.gain.setTargetAtTime(0, context.currentTime, EDGE);
    }

    /** Lets the audio context go. */
    close(): void {
        this.#key?.oscillator.stop();
        this.#key = null;
        this.#context?.close().then(
            () => {},
            () => {},
        );
        this.#context = null;
    }
}
