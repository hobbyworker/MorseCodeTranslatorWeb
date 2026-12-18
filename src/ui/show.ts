import { mount, unmount } from "svelte";
import type { LanguageSource, ToolModel, TranslatorEvent } from "$presentation";
import App from "./App.svelte";
import type { AppButtonRowItem, AppFooter } from "./props";
import { Words } from "./words.svelte";

/** What the interface is given to draw. */
export interface AppParts {
    readonly tool: ToolModel<File>;
    readonly page: LanguageSource;
    /** Sends what the user does out of the element, for a page that counts it. */
    readonly send: (event: TranslatorEvent) => void;
    readonly buttonRowItem: AppButtonRowItem | null;
    readonly footer: AppFooter | null;
}

/** Draws the translator in `target`, in the page's language, and gives back what takes it all away. */
export function showApp(target: ShadowRoot, parts: AppParts): () => void {
    const words = new Words();
    const stopSending = parts.tool.onEvent(parts.send);
    const stopFollowing = parts.tool.followPage(parts.page, (locale) => void words.show(locale));
    const app = mount(App, {
        target,
        props: {
            tool: parts.tool,
            choices: parts.tool.choices,
            boxes: parts.tool.boxes,
            player: parts.tool.player,
            way: parts.tool.way,
            section: parts.tool.section,
            codebooks: parts.tool.codebooks,
            words,
            buttonRowItem: parts.buttonRowItem,
            footer: parts.footer,
        },
    });
    return () => {
        stopSending();
        stopFollowing();
        void unmount(app);
        parts.tool.dispose();
    };
}
