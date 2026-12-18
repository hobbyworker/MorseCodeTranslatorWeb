// The composition root — the one file that knows every layer. It only wires: the browser's side (data) — sound, and the
// microphone on an audio context of its own, sound files read and saved, timers, the page's language, the codebooks —
// handed to the presentation's models, which the interface draws; what the user does goes out of the element as an event.

import {
    BrowserAudioFiles,
    BrowserDownloads,
    BrowserMicrophone,
    BrowserSound,
    BrowserTimers,
    BundledCodebooks,
    observeLanguage,
    PageLanguage,
} from "$data";
import { ToolModel } from "$presentation";
import { showApp, type AppButtonRowItem, type AppFooter } from "$ui";
import { EVENT } from "./names";

/** The parts a build of its own adds. */
export interface Slots {
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Puts the translator together in `root` for the element `host`, and gives back what takes it apart. */
export const compose = (root: ShadowRoot, host: HTMLElement, slots: Slots): (() => void) =>
    showApp(root, {
        tool: new ToolModel<File>({
            sound: new BrowserSound(() => new AudioContext()),
            microphone: new BrowserMicrophone(() => new AudioContext(), {
                devices: navigator.mediaDevices,
                urls: URL,
            }),
            files: new BrowserAudioFiles((channels, length, rate) => new OfflineAudioContext(channels, length, rate)),
            downloads: new BrowserDownloads(document, URL, new BrowserTimers()),
            timers: new BrowserTimers(),
            codebooks: new BundledCodebooks(),
        }),
        page: new PageLanguage({
            host,
            root: document.documentElement,
            languages: navigator.languages,
            observe: observeLanguage,
        }),
        send: (detail) => host.dispatchEvent(new CustomEvent(EVENT, { detail, bubbles: true, composed: true })),
        ...slots,
    });
