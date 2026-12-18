import { describe, expect, it } from "vitest";
import { BrowserDownloads, KEEP_DOWNLOAD_FOR, waveFile } from "$data";

describe("downloads", () => {
    const setup = () => {
        const clicked: { href: string; download: string }[] = [];
        const revoked: string[] = [];
        const later: (() => void)[] = [];
        const delays: number[] = [];
        const blobs: Blob[] = [];
        const downloads = new BrowserDownloads(
            {
                createElement: () =>
                    ({
                        href: "",
                        download: "",
                        rel: "",
                        click(this: { href: string; download: string }) {
                            clicked.push({ href: this.href, download: this.download });
                        },
                        remove() {},
                    }) as unknown as HTMLAnchorElement,
                body: { append() {} } as unknown as HTMLElement,
            },
            {
                createObjectURL: (blob) => {
                    blobs.push(blob);
                    return "blob:1";
                },
                revokeObjectURL: (url) => void revoked.push(url),
            },
            {
                after: (ms, run) => {
                    delays.push(ms);
                    later.push(run);
                    return () => {};
                },
            },
        );
        return { downloads, clicked, revoked, later, delays, blobs };
    };

    it("are saved under the name and type given, and the address let go later", async () => {
        const { downloads, clicked, revoked, later, delays, blobs } = setup();
        expect(downloads.save(Uint8Array.of(1, 2), "morse-code.wav", "audio/wav")).toBe(true);
        expect(clicked).toEqual([{ href: "blob:1", download: "morse-code.wav" }]);
        expect(blobs[0]!.type).toBe("audio/wav");
        expect(new Uint8Array(await blobs[0]!.arrayBuffer())).toEqual(Uint8Array.of(1, 2));
        expect(revoked).toEqual([]);
        expect(delays).toEqual([KEEP_DOWNLOAD_FOR]);
        later[0]!();
        expect(revoked).toEqual(["blob:1"]);
    });

    it("save the sound as a WAVE file named for it", async () => {
        const { downloads, clicked, blobs } = setup();
        const samples = Int16Array.of(0, 1, -1);
        expect(downloads.saveSound(samples, 8000)).toBe(true);
        expect(clicked).toEqual([{ href: "blob:1", download: "morse-code.wav" }]);
        expect(blobs[0]!.type).toBe("audio/wav");
        expect(new Uint8Array(await blobs[0]!.arrayBuffer())).toEqual(waveFile(samples, 8000));
    });

    it("say so when the browser will not save", () => {
        const downloads = new BrowserDownloads(
            {
                createElement: () => {
                    throw new Error("no");
                },
                body: null as unknown as HTMLElement,
            },
            { createObjectURL: () => "blob:1", revokeObjectURL: () => {} },
            { after: () => () => {} },
        );
        expect(downloads.save(Uint8Array.of(1), "morse-code.wav", "audio/wav")).toBe(false);
    });
});
