// What every model hands out: its view, to whoever draws it — the store contract (`subscribe(run)` gives back what stops
// it), which a Svelte screen reads as `$model`.

export class Store<V> {
    #view: V;
    readonly #listeners = new Set<(view: V) => void>();

    constructor(view: V) {
        this.#view = view;
    }

    get view(): V {
        return this.#view;
    }

    set(view: V): void {
        this.#view = view;
        for (const listener of this.#listeners) listener(view);
    }

    /** `run` now with the view, and with each view after, until the returned function is called. */
    subscribe(run: (view: V) => void): () => void {
        this.#listeners.add(run);
        run(this.#view);
        return () => {
            this.#listeners.delete(run);
        };
    }

    clear(): void {
        this.#listeners.clear();
    }
}
