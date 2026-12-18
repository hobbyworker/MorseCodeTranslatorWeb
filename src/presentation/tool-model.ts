// The translator as a whole: the user's choices, the two boxes, playing, and the ways Morse comes in — keys, the
// telegraph key, a recording, the microphone — one shown at a time; and its two sections, translating and the
// explanations, which show a page for each language Morse is read back in.

import {
    isCodebookLanguage,
    wantsCodebooks,
    withCodebooks,
    type CodebookTables,
    type KeySpeed,
    type MorseLanguageId,
} from "$domain";
import { BoxesModel } from "./boxes-model";
import { ChoicesModel, type Choices } from "./choices";
import { KeyModel } from "./key-model";
import { morseLanguageOf, pickLocale, type Locale } from "./language";
import { MicrophoneModel } from "./microphone-model";
import { PlayerModel, type DownloadResult, type PlayResult } from "./player-model";
import type { CodebookSource, Downloads, LanguageSource, Microphone, Sound, SoundFiles, Timers } from "./ports";
import { RecordingModel } from "./recording-model";
import { Store } from "./store";

/** The ways Morse comes in besides writing it. */
export type InputWay = "keys" | "telegraphKey" | "recording" | "microphone";
export const INPUT_WAYS: readonly InputWay[] = ["keys", "telegraphKey", "recording", "microphone"];

/** The translator's sections: translating, and the explanations. */
export type Section = "translate" | "explain";
export const SECTIONS: readonly Section[] = ["translate", "explain"];

/**
 * How long after the microphone closes sound waits to play, in ms: a headset whose microphone was open is in its call
 * mode, and comes back from it a moment after — sound played meanwhile grows faint and loud again as it changes.
 */
export const HEADSET_RETURNS = 1500;

export interface SectionView {
    readonly section: Section;
    /** The language whose page the explanations show. */
    readonly page: MorseLanguageId;
    /** Counts each asking for a page, so that asking for the page shown again brings it into view again. */
    readonly asked: number;
}

export interface ToolPorts<F> {
    readonly sound: Sound;
    readonly files: SoundFiles<F>;
    readonly downloads: Downloads;
    readonly microphone: Microphone;
    readonly timers: Timers;
    readonly codebooks: CodebookSource;
}

export class ToolModel<F> {
    readonly choices = new ChoicesModel();
    readonly boxes: BoxesModel;
    readonly player: PlayerModel;
    readonly key: KeyModel;
    readonly recording: RecordingModel<F>;
    readonly microphone: MicrophoneModel;
    readonly #way = new Store<InputWay>("keys");
    readonly #section = new Store<SectionView>({ section: "translate", page: "international", asked: 0 });
    readonly #codebooks = new Store<CodebookTables | null>(null);
    readonly #codebookSource: CodebookSource;
    #fetching = false;
    #disposed = false;
    readonly #sound: Sound;
    readonly #timers: Timers;
    /** When the microphone last closed, in the timers' ms; null when it has not been open. */
    #microphoneClosed: number | null = null;
    readonly #stopChoosing: () => void;

    constructor(ports: ToolPorts<F>) {
        const choices = this.choices.view;
        this.#sound = ports.sound;
        this.#timers = ports.timers;
        this.#codebookSource = ports.codebooks;
        this.boxes = new BoxesModel(choices.notation);
        this.player = new PlayerModel(ports.sound, ports.downloads);
        this.key = new KeyModel(ports.sound, ports.timers, this.boxes, keySpeedOf(choices));
        this.recording = new RecordingModel(ports.files, this.boxes);
        this.microphone = new MicrophoneModel(ports.microphone, this.boxes, listenSpeedOf(choices));
        let before = choices;
        this.#stopChoosing = this.choices.subscribe((now) => {
            if (now.notation !== before.notation) this.boxes.useNotation(now.notation);
            if (now.keySpeed !== before.keySpeed || (now.keySpeed === "fixed" && now.keyWpm !== before.keyWpm)) {
                this.key.useSpeed(keySpeedOf(now));
            }
            if (
                now.listenSpeed !== before.listenSpeed ||
                (now.listenSpeed === "fixed" && now.listenWpm !== before.listenWpm)
            ) {
                this.microphone.useSpeed(listenSpeedOf(now));
            }
            before = now;
        });
        // When the microphone closes, after it was open.
        let open = false;
        this.microphone.subscribe((view) => {
            if (open && view.phase !== "on") this.#microphoneClosed = this.#timers.now();
            open = view.phase === "on";
        });
        // The codebooks are fetched the first time what the boxes hold may be read with one.
        this.boxes.subscribe((view) => {
            if (wantsCodebooks(view.text, view.language)) this.#fetchCodebooks();
        });
    }

    /** The Chinese telegraph codebooks' tables, null until they are fetched — the explanations draw the books from them. */
    readonly codebooks = {
        subscribe: (run: (tables: CodebookTables | null) => void): (() => void) => this.#codebooks.subscribe(run),
    };

    /** Fetches the codebooks once, and reads the boxes with them; a fetch that fails is tried again when next asked. */
    #fetchCodebooks(): void {
        if (this.#fetching) return;
        this.#fetching = true;
        void this.#codebookSource.load().then((tables) => {
            if (this.#disposed) return;
            if (tables === null) {
                this.#fetching = false;
                return;
            }
            this.#codebooks.set(tables);
            this.boxes.useLanguages(withCodebooks(tables));
        });
    }

    /** The way Morse comes in that is shown. */
    readonly way = {
        subscribe: (run: (way: InputWay) => void): (() => void) => this.#way.subscribe(run),
    };

    /** Shows `way`; leaving the microphone stops it. */
    chooseWay(way: InputWay): void {
        if (way === this.#way.view) return;
        if (this.#way.view === "microphone") this.microphone.stop();
        this.#way.set(way);
    }

    /** The section shown, and the explanations' page. */
    readonly section = {
        subscribe: (run: (view: SectionView) => void): (() => void) => this.#section.subscribe(run),
    };

    /**
     * Shows `section`. The explanations open on the page of the language Morse is read back in; leaving translating
     * stops what plays and the microphone, which would go on out of sight.
     */
    chooseSection(section: Section): void {
        const now = this.#section.view;
        if (section === now.section) return;
        if (section === "explain") this.explain(this.boxes.view.language);
        else this.#section.set({ ...now, section });
    }

    /** Shows the explanations' page on `language`. */
    explain(language: MorseLanguageId): void {
        const now = this.#section.view;
        if (now.section === "translate") {
            this.player.stop();
            this.microphone.stop();
        }
        this.#section.set({ section: "explain", page: language, asked: now.asked + 1 });
        if (isCodebookLanguage(language)) this.#fetchCodebooks();
    }

    /**
     * Plays the Morse box at the speed chosen, after stopping the microphone — which would hear the sound and write it in
     * the box it plays — and once a headset is back from the call mode its microphone put it in. Call it inside the press.
     */
    play(): PlayResult {
        if (this.microphone.listening) this.microphone.stop();
        const since = this.#microphoneClosed === null ? Infinity : this.#timers.now() - this.#microphoneClosed;
        return this.player.play(this.boxes.view.morse, this.choices.view.wpm, Math.max(0, HEADSET_RETURNS - since));
    }

    /** Starts the microphone, after stopping what plays — which it would hear. Call it inside the press. */
    listen(): void {
        this.player.stop();
        this.microphone.start();
    }

    /** Saves the Morse box as a sound file, at the playing speed chosen. Call it inside the press. */
    download(): DownloadResult {
        return this.player.download(this.boxes.view.morse, this.choices.view.wpm);
    }

    /**
     * Hands `show` the locale to speak, now and each time the page's language changes, and reads Morse in the page's
     * language while nothing is written; gives back what stops it.
     */
    followPage(source: LanguageSource, show: (locale: Locale) => void): () => void {
        const take = (locale: Locale) => {
            this.boxes.usePageLanguage(morseLanguageOf(locale));
            show(locale);
        };
        take(pickLocale(source.read()));
        return source.watch((reading) => take(pickLocale(reading)));
    }

    dispose(): void {
        this.#disposed = true;
        this.#stopChoosing();
        this.player.clear();
        this.key.clear();
        this.recording.clear();
        this.microphone.clear();
        this.boxes.clear();
        this.choices.clear();
        this.#way.clear();
        this.#section.clear();
        this.#codebooks.clear();
        this.#sound.close();
    }
}

function keySpeedOf(choices: Choices): KeySpeed {
    return choices.keySpeed === "auto" ? { kind: "auto" } : { kind: "fixed", wpm: choices.keyWpm };
}

/** The speed the microphone reads at, as chosen. */
function listenSpeedOf(choices: Choices): KeySpeed {
    return choices.listenSpeed === "auto" ? { kind: "auto" } : { kind: "fixed", wpm: choices.listenWpm };
}
