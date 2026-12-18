// The translator as a whole: the user's choices, the two boxes, playing, and the ways Morse comes in — keys, the
// telegraph key, a recording, the microphone — one shown at a time; and its two sections, translating and the
// explanations, which show a page for each language Morse is read back in. What the user does is counted here, for a
// page that wants to know (events.ts) — what is typed, keyed or slid once it rests.

import {
    isCodebookLanguage,
    wantsCodebooks,
    withCodebooks,
    type CodebookTables,
    type KeySpeed,
    type MorseLanguageId,
} from "$domain";
import { BoxesModel } from "./boxes-model";
import { ChoicesModel, setsSpeed, type Choices } from "./choices";
import {
    COUNT_AFTER,
    Counter,
    LANGUAGE_TAGS,
    snakeCase,
    type LanguageTag,
    type SettingName,
    type SpeedName,
    type TabId,
    type TranslatorEvent,
} from "./events";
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

/** The choices counted as they change, and the speeds counted once they rest — by the names they are counted under. */
const SETTINGS: readonly (readonly [keyof Choices, SettingName])[] = [
    ["layout", "layout"],
    ["keys", "keys"],
    ["notation", "notation"],
    ["keySpeed", "key_speed"],
    ["listenSpeed", "listen_speed"],
];
const SPEEDS: readonly (readonly ["wpm" | "keyWpm" | "listenWpm", SpeedName])[] = [
    ["wpm", "play_wpm"],
    ["keyWpm", "key_wpm"],
    ["listenWpm", "listen_wpm"],
];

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
    readonly #counter = new Counter();
    readonly #count = (event: TranslatorEvent): void => this.#counter.send(event);
    /** What is waiting to be counted once it rests, by what it is: each new edit starts its wait again. */
    readonly #resting = new Map<string, () => void>();
    /** The last writing counted — its box, language and content, kept here only — so the same is not counted twice. */
    #translated = "";

    constructor(ports: ToolPorts<F>) {
        const choices = this.choices.view;
        this.#sound = ports.sound;
        this.#timers = ports.timers;
        this.#codebookSource = ports.codebooks;
        this.boxes = new BoxesModel(choices.notation);
        this.player = new PlayerModel(ports.sound, ports.downloads);
        this.key = new KeyModel(ports.sound, ports.timers, this.boxes, keySpeedOf(choices));
        this.recording = new RecordingModel(ports.files, this.boxes, this.#count);
        this.microphone = new MicrophoneModel(ports.microphone, this.boxes, listenSpeedOf(choices), this.#count);
        let before = choices;
        this.#stopChoosing = this.choices.subscribe((now) => {
            if (now.notation !== before.notation) this.boxes.useNotation(now.notation);
            if (now.keySpeed !== before.keySpeed || (setsSpeed(now.keySpeed) && now.keyWpm !== before.keyWpm)) {
                this.key.useSpeed(keySpeedOf(now));
            }
            if (
                now.listenSpeed !== before.listenSpeed ||
                (setsSpeed(now.listenSpeed) && now.listenWpm !== before.listenWpm)
            ) {
                this.microphone.useSpeed(listenSpeedOf(now));
            }
            for (const [key, setting] of SETTINGS) {
                if (now[key] !== before[key])
                    this.#count({ type: "setting", setting, value: snakeCase(String(now[key])) });
            }
            for (const [key, setting] of SPEEDS) {
                if (now[key] !== before[key])
                    this.#afterRest(setting, () =>
                        this.#count({ type: "setting", setting, wpm: this.choices.view[key] }),
                    );
            }
            before = now;
        });
        this.boxes.onEdit((edit) => {
            if (edit.kind === "language")
                this.#count({ type: "language", language: this.#languageTag(), how: edit.how });
            else if (edit.kind === "keys")
                this.#afterRest("keys", () =>
                    this.#count({ type: "input", way: "keys", language: this.#languageTag() }),
                );
            else {
                const writing = this.#writing();
                this.#afterRest("translate", () => this.#countWriting(writing));
            }
        });
        // A mark keyed on the telegraph key: counted with the speed it read, once the key rests.
        let down = false;
        let keyWpm = 0;
        this.key.subscribe((view) => {
            keyWpm = Math.round(view.wpm);
            if (down && !view.down) {
                this.#afterRest("telegraph_key", () =>
                    this.#count({ type: "input", way: "telegraph_key", language: this.#languageTag(), wpm: keyWpm }),
                );
            }
            down = view.down;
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
        this.#count({ type: "tab", tab: snakeCase(way) as TabId });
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
        if (section === "explain") this.#open(this.boxes.view.language);
        else this.#section.set({ ...now, section });
        this.#count({ type: "tab", tab: section });
    }

    /** Shows the explanations' page on `language`, chosen from their list or from the basis line by the language. */
    explain(language: MorseLanguageId, from: "list" | "basis" = "list"): void {
        this.#open(language);
        this.#count({ type: "explain", language: LANGUAGE_TAGS[language], from });
    }

    #open(language: MorseLanguageId): void {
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
        const { wpm } = this.choices.view;
        const result = this.player.play(this.boxes.view.morse, wpm, Math.max(0, HEADSET_RETURNS - since));
        if (result !== "nothing") this.#count({ type: "play", wpm, result });
        return result;
    }

    /** Starts the microphone, after stopping what plays — which it would hear. Call it inside the press. */
    listen(): void {
        this.player.stop();
        this.microphone.start();
    }

    /** Saves the Morse box as a sound file, at the playing speed chosen. Call it inside the press. */
    download(): DownloadResult {
        const { wpm } = this.choices.view;
        const result = this.player.download(this.boxes.view.morse, wpm);
        if (result !== "nothing")
            this.#count({ type: "download", wpm, result: result === "saved" ? "saved" : "failed", format: "wav" });
        return result;
    }

    /** `run` with each thing the user does, as counted (events.ts), until the returned function is called. */
    onEvent(run: (event: TranslatorEvent) => void): () => void {
        return this.#counter.onEvent(run);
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

    /** Runs `run` once what `what` names has rested — each call starts the wait again. */
    #afterRest(what: string, run: () => void): void {
        this.#resting.get(what)?.();
        this.#resting.set(
            what,
            this.#timers.after(COUNT_AFTER, () => {
                this.#resting.delete(what);
                run();
            }),
        );
    }

    #languageTag(): LanguageTag {
        return LANGUAGE_TAGS[this.boxes.view.language];
    }

    /**
     * What a box written in by hand holds now, to count once it rests — as it was then, whatever comes after: null for
     * an empty box. `seen` is kept here only, so the same is not counted twice.
     */
    #writing(): { readonly seen: string; readonly event: TranslatorEvent } | null {
        const view = this.boxes.view;
        const written = view.source === "text" ? view.text : view.morse;
        if (written.trim() === "") return null;
        return {
            seen: `${view.source}\n${view.language}\n${written}`,
            event: {
                type: "translate",
                direction: view.source === "text" ? "encode" : "decode",
                language: this.#languageTag(),
                result: this.boxes.unknown > 0 ? "unknown" : "ok",
            },
        };
    }

    #countWriting(writing: { readonly seen: string; readonly event: TranslatorEvent } | null): void {
        if (writing === null || writing.seen === this.#translated) return;
        this.#translated = writing.seen;
        this.#count(writing.event);
    }

    dispose(): void {
        this.#disposed = true;
        this.#counter.clear();
        for (const stop of this.#resting.values()) stop();
        this.#resting.clear();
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
    return setsSpeed(choices.keySpeed) ? { kind: "fixed", wpm: choices.keyWpm } : { kind: "auto" };
}

/** The speed the microphone reads at, as chosen. */
function listenSpeedOf(choices: Choices): KeySpeed {
    return setsSpeed(choices.listenSpeed) ? { kind: "fixed", wpm: choices.listenWpm } : { kind: "auto" };
}
