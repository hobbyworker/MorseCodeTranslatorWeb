// A sound file read into samples: the browser decodes it (decodeAudioData — which formats it can is the browser's), at a
// rate low enough to read fast and high enough for a Morse tone, its channels mixed into one.

/** Sound as samples, `rate` a second. */
export interface SoundSamples {
    readonly samples: Float32Array;
    readonly rate: number;
}

/** The rates tried, the first that the browser's offline context takes: 16 kHz holds tones up to 8 kHz. */
const RATES = [16_000, 44_100] as const;

/** Makes an offline audio context: `(channels, length, rate) => new OfflineAudioContext(channels, length, rate)`. */
export type OfflineContextMaker = (channels: number, length: number, rate: number) => BaseAudioContext;

export class BrowserAudioFiles {
    readonly #make: OfflineContextMaker;

    constructor(make: OfflineContextMaker) {
        this.#make = make;
    }

    /** The samples of `file`, or null when the browser cannot read it as sound. Never rejects. */
    async read(file: Blob): Promise<SoundSamples | null> {
        const context = this.#context();
        if (context === null) return null;
        try {
            const buffer = await context.decodeAudioData(await file.arrayBuffer());
            return { samples: mixed(buffer), rate: buffer.sampleRate };
        } catch {
            return null;
        }
    }

    #context(): BaseAudioContext | null {
        for (const rate of RATES) {
            try {
                return this.#make(1, 1, rate);
            } catch {
                // This rate is not taken here; the next one may be.
            }
        }
        return null;
    }
}

/** The channels of `buffer` mixed into one. */
function mixed(buffer: AudioBuffer): Float32Array {
    if (buffer.numberOfChannels === 1) return buffer.getChannelData(0);
    const samples = new Float32Array(buffer.length);
    for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
        const data = buffer.getChannelData(channel);
        for (let index = 0; index < data.length; index += 1) {
            samples[index] = samples[index]! + data[index]! / buffer.numberOfChannels;
        }
    }
    return samples;
}
