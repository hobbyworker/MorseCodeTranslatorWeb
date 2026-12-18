// A sound file read into samples: the browser decodes it (decodeAudioData — which formats it can is the browser's), at a
// rate low enough to read fast and high enough for a Morse tone, its channels mixed into one. Its kind is told by its
// type, or by the end of its name when the browser gives no type — the name itself goes nowhere.

/** Sound as samples, `rate` a second. */
export interface SoundSamples {
    readonly samples: Float32Array;
    readonly rate: number;
}

/** A sound file's kinds, as counted. */
export type AudioFormat = "wav" | "mp3" | "m4a" | "ogg" | "webm" | "flac" | "other";

/** The kinds by the end of a file's name, and by the subtype of its media type. */
const ENDINGS: Readonly<Record<string, AudioFormat>> = {
    wav: "wav",
    wave: "wav",
    mp3: "mp3",
    m4a: "m4a",
    mp4: "m4a",
    aac: "m4a",
    ogg: "ogg",
    oga: "ogg",
    opus: "ogg",
    webm: "webm",
    flac: "flac",
};
const SUBTYPES: Readonly<Record<string, AudioFormat>> = {
    wav: "wav",
    wave: "wav",
    "x-wav": "wav",
    vnd: "wav",
    mpeg: "mp3",
    mp3: "mp3",
    mp4: "m4a",
    "x-m4a": "m4a",
    aac: "m4a",
    ogg: "ogg",
    opus: "ogg",
    webm: "webm",
    flac: "flac",
    "x-flac": "flac",
};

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

    /** The kind of sound file `file` is: by its media type, else by the end of its name. */
    formatOf(file: Blob & { readonly name?: string }): AudioFormat {
        const [kind, subtype = ""] = file.type.toLowerCase().split(";")[0]!.trim().split("/");
        if (kind === "audio" || kind === "video") {
            const found = SUBTYPES[subtype] ?? SUBTYPES[subtype.split(".")[0]!];
            if (found !== undefined) return found;
        }
        const ending = /\.([a-z0-9]+)$/i.exec(file.name ?? "")?.[1]?.toLowerCase();
        return (ending !== undefined ? ENDINGS[ending] : undefined) ?? "other";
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
