// The microphone heard as it goes: the browser asks the user (getUserMedia, which only a secure page has), the sound runs
// through an audio worklet that hands it over in blocks of about 40 ms, and the browser's own echo cancelling, noise
// suppression and gain control are asked to stay off — they take a steady tone for something to remove. The worklet is
// a few lines of its own, given to the browser as a blob, so the module needs no file beside it.
//
// The microphone has an audio context of its own, made as it starts and closed as it stops — not the one sound is
// played on. A headset's microphone turns the headset to its call mode, which sound played through it then has too; a
// context the microphone was never in keeps nothing of it once the microphone is let go.

/** Why the microphone is not heard. */
export type MicrophoneFailure = "unsupported" | "refused" | "missing" | "busy";

/** The microphone being heard. */
export interface Hearing {
    stop(): void;
}

export type HearingResult =
    { readonly ok: true; readonly hearing: Hearing } | { readonly ok: false; readonly reason: MicrophoneFailure };

/** The name the worklet's processor is registered by. */
const PROCESSOR = "morse-code-translator-tap";
/** How many samples the worklet gathers before it hands them over. */
const BLOCK = 2048;
const WORKLET = `class Tap extends AudioWorkletProcessor {
    constructor() { super(); this.block = new Float32Array(${BLOCK}); this.filled = 0; }
    process(inputs) {
        const channel = inputs[0] && inputs[0][0];
        if (channel) {
            for (let index = 0; index < channel.length; index += 1) {
                this.block[this.filled] = channel[index];
                this.filled += 1;
                if (this.filled === this.block.length) {
                    this.port.postMessage(this.block, [this.block.buffer]);
                    this.block = new Float32Array(${BLOCK});
                    this.filled = 0;
                }
            }
        }
        return true;
    }
}
registerProcessor("${PROCESSOR}", Tap);
`;

/** What the microphone needs of the page. */
export interface MicrophonePage {
    /** `navigator.mediaDevices` — missing on a page that is not secure. */
    readonly devices: MediaDevices | undefined;
    readonly urls: Pick<typeof URL, "createObjectURL" | "revokeObjectURL">;
}

export class BrowserMicrophone {
    readonly #make: () => AudioContext;
    readonly #page: MicrophonePage;

    /** `make` makes the microphone's audio context — `() => new AudioContext()` in a browser. */
    constructor(make: () => AudioContext, page: MicrophonePage) {
        this.#make = make;
        this.#page = page;
    }

    /**
     * Hears the microphone, handing each block of sound to `heard` with its rate. Call it inside the press: it makes and
     * wakes the audio context there. Never rejects — a refusal comes back as the reason.
     */
    listen(heard: (samples: Float32Array, rate: number) => void): Promise<HearingResult> {
        const devices = this.#page.devices;
        const context = devices === undefined ? null : this.#context();
        if (context === null || devices === undefined) return Promise.resolve({ ok: false, reason: "unsupported" });
        if (context.audioWorklet === undefined) {
            close(context);
            return Promise.resolve({ ok: false, reason: "unsupported" });
        }
        if (context.state === "suspended")
            context.resume().then(
                () => {},
                () => {},
            );
        return this.#open(context, devices, heard);
    }

    #context(): AudioContext | null {
        try {
            return this.#make();
        } catch {
            return null;
        }
    }

    async #open(
        context: AudioContext,
        devices: MediaDevices,
        heard: (samples: Float32Array, rate: number) => void,
    ): Promise<HearingResult> {
        let stream: MediaStream;
        try {
            stream = await devices.getUserMedia({
                audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
            });
        } catch (error) {
            close(context);
            return { ok: false, reason: reasonOf(error) };
        }
        const stopStream = () => {
            stream.getTracks().forEach((track) => track.stop());
            close(context);
        };
        try {
            await this.#addWorklet(context);
            const source = context.createMediaStreamSource(stream);
            const tap = new AudioWorkletNode(context, PROCESSOR, { numberOfInputs: 1, numberOfOutputs: 1 });
            const silent = context.createGain();
            silent.gain.value = 0;
            tap.port.onmessage = (event: MessageEvent<Float32Array>) => heard(event.data, context.sampleRate);
            source.connect(tap).connect(silent).connect(context.destination);
            return {
                ok: true,
                hearing: {
                    stop: () => {
                        tap.port.onmessage = null;
                        source.disconnect();
                        tap.disconnect();
                        silent.disconnect();
                        stopStream();
                    },
                },
            };
        } catch {
            stopStream();
            return { ok: false, reason: "unsupported" };
        }
    }

    async #addWorklet(context: AudioContext): Promise<void> {
        const url = this.#page.urls.createObjectURL(new Blob([WORKLET], { type: "text/javascript" }));
        try {
            await context.audioWorklet.addModule(url);
        } finally {
            this.#page.urls.revokeObjectURL(url);
        }
    }
}

/** Lets an audio context go. */
function close(context: AudioContext): void {
    context.close().then(
        () => {},
        () => {},
    );
}

/** The reason a refusal of getUserMedia gives. */
function reasonOf(error: unknown): MicrophoneFailure {
    const name = error instanceof Error ? error.name : "";
    if (name === "NotAllowedError" || name === "SecurityError") return "refused";
    if (name === "NotFoundError" || name === "OverconstrainedError") return "missing";
    if (name === "NotReadableError" || name === "AbortError") return "busy";
    return "unsupported";
}
