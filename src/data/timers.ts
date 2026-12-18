// The page's own time — the shape of the presentation's Timers port.

/** Counts time with the browser's timers. */
export class BrowserTimers {
    /** Runs `run` after `ms` milliseconds; gives back what stops it. */
    after(ms: number, run: () => void): () => void {
        const timer = setTimeout(run, ms);
        return () => clearTimeout(timer);
    }

    /** The time now, in milliseconds from the page's start. */
    now(): number {
        return performance.now();
    }
}
