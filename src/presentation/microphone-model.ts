// The microphone heard: Morse put in the Morse box as it comes, read at the speed chosen — the sender's, followed, or
// one set — the tone and the speed shown once heard.

import { ToneListener, type KeySpeed } from "$domain";
import type { BoxesModel } from "./boxes-model";
import type { TranslatorEvent } from "./events";
import type { Hearing, Microphone, MicrophoneFailure } from "./ports";
import { Store } from "./store";

/** Not listening; waiting for the browser (and the user, asked); listening; not let. */
export type MicrophonePhase = "off" | "starting" | "on" | "failed";

export interface MicrophoneView {
    readonly phase: MicrophonePhase;
    /** Listening, or opening to listen: the button stops it. */
    readonly listening: boolean;
    readonly reason: MicrophoneFailure | null;
    /** The tone's pitch, in Hz, once found; the speed, in words a minute, once a mark is heard. */
    readonly frequency: number | null;
    readonly wpm: number | null;
}

const OFF: MicrophoneView = { phase: "off", listening: false, reason: null, frequency: null, wpm: null };

export class MicrophoneModel {
    readonly #microphone: Microphone;
    readonly #boxes: BoxesModel;
    readonly #store = new Store<MicrophoneView>(OFF);
    /** Which start is the current one — a stop, or a start after it, leaves the earlier one behind. */
    #attempt = 0;
    #hearing: Hearing | null = null;
    #listener: ToneListener | null = null;
    #letter = "";
    #speed: KeySpeed;

    readonly #count: (event: TranslatorEvent) => void;

    constructor(
        microphone: Microphone,
        boxes: BoxesModel,
        speed: KeySpeed,
        count: (event: TranslatorEvent) => void = () => {},
    ) {
        this.#microphone = microphone;
        this.#boxes = boxes;
        this.#speed = speed;
        this.#count = count;
    }

    /** Whether it is listening, or opening to listen. */
    get listening(): boolean {
        return this.#store.view.listening;
    }

    /** Reads at `speed` from now on — what is being heard too, its letter settled as it reads now. */
    useSpeed(speed: KeySpeed): void {
        this.#speed = speed;
        if (this.#listener === null) return;
        this.#letter = "";
        this.#boxes.hear(this.#listener.useSpeed(speed));
        this.#tell(this.#listener);
    }

    subscribe(run: (view: MicrophoneView) => void): () => void {
        return this.#store.subscribe(run);
    }

    /** Starts listening. Call it inside the press. */
    start(): void {
        const phase = this.#store.view.phase;
        if (phase === "starting" || phase === "on") return;
        const attempt = ++this.#attempt;
        this.#listener = null;
        this.#letter = "";
        this.#store.set({ ...OFF, phase: "starting", listening: true });
        void this.#listen(attempt);
    }

    stop(): void {
        if (this.#store.view.phase === "on")
            this.#count({ type: "microphone", action: "stop", wpm: this.#store.view.wpm });
        this.#attempt += 1;
        this.#hearing?.stop();
        this.#hearing = null;
        if (this.#listener !== null) this.#boxes.hear(this.#listener.end());
        this.#listener = null;
        this.#boxes.rest();
        if (this.#store.view.phase !== "failed") this.#store.set(OFF);
    }

    clear(): void {
        this.stop();
        this.#store.clear();
    }

    async #listen(attempt: number): Promise<void> {
        const result = await this.#microphone.listen((samples, rate) => this.#heard(attempt, samples, rate));
        if (attempt !== this.#attempt) {
            if (result.ok) result.hearing.stop();
            return;
        }
        if (!result.ok) {
            this.#store.set({ ...OFF, phase: "failed", reason: result.reason });
            this.#count({ type: "microphone", action: "start", result: result.reason });
            return;
        }
        this.#hearing = result.hearing;
        this.#store.set({ ...this.#store.view, phase: "on", listening: true });
        this.#count({ type: "microphone", action: "start", result: "listening" });
    }

    #heard(attempt: number, samples: Float32Array, rate: number): void {
        if (attempt !== this.#attempt) return;
        const listener = (this.#listener ??= new ToneListener(rate, this.#boxes.syllables, this.#speed));
        const keyed = listener.hear(samples);
        if (keyed.settled !== "" || keyed.letter !== this.#letter) {
            this.#letter = keyed.letter;
            this.#boxes.hear(keyed);
        }
        this.#tell(listener);
    }

    /** Shows the tone and the speed `listener` hears. */
    #tell(listener: ToneListener): void {
        const view = this.#store.view;
        const frequency = listener.frequency === null ? null : Math.round(listener.frequency);
        const wpm = listener.wpm === null ? null : Math.round(listener.wpm);
        if (frequency !== view.frequency || wpm !== view.wpm) this.#store.set({ ...view, frequency, wpm });
    }
}
