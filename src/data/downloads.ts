// A file saved with the browser's download: an address made for its bytes, a link to it pressed, the address let go once
// the download has started. The sound is saved as a WAVE file (wave-file.ts).

import { WAVE_NAME, WAVE_TYPE, waveFile } from "./wave-file";

/** The parts of the page a download uses. */
export interface DownloadPage {
    createElement(tag: "a"): HTMLAnchorElement;
    readonly body: HTMLElement;
}

/** The parts of URL a download uses. */
export interface ObjectUrls {
    createObjectURL(blob: Blob): string;
    revokeObjectURL(url: string): void;
}

/** What runs something later — BrowserTimers in a browser. */
export interface LaterTimers {
    after(ms: number, run: () => void): () => void;
}

/** How long a downloaded file's address is kept after the download has started, before it is let go. */
export const KEEP_DOWNLOAD_FOR = 30_000;

/** Saves files with the browser's download — the shape of the presentation's Downloads port. */
export class BrowserDownloads {
    readonly #page: DownloadPage;
    readonly #urls: ObjectUrls;
    readonly #timers: LaterTimers;

    /** `timers` let a file's address go once the download has started (KEEP_DOWNLOAD_FOR later). */
    constructor(page: DownloadPage, urls: ObjectUrls, timers: LaterTimers) {
        this.#page = page;
        this.#urls = urls;
        this.#timers = timers;
    }

    /** Saves `samples`, `rate` a second, as a WAVE file. Call it inside the press. Says whether the browser took it. */
    saveSound(samples: Int16Array, rate: number): boolean {
        return this.save(waveFile(samples, rate), WAVE_NAME, WAVE_TYPE);
    }

    /** Saves `bytes` as a file named `name` of `type`. Call it inside the press. Says whether the browser took it. */
    save(bytes: Uint8Array, name: string, type: string): boolean {
        try {
            const url = this.#urls.createObjectURL(new Blob([bytes as BlobPart], { type }));
            const link = this.#page.createElement("a");
            link.href = url;
            link.download = name;
            link.rel = "noopener";
            this.#page.body.append(link);
            link.click();
            link.remove();
            this.#timers.after(KEEP_DOWNLOAD_FOR, () => this.#urls.revokeObjectURL(url));
            return true;
        } catch {
            return false;
        }
    }
}
