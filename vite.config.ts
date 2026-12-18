import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig, type Plugin } from "vitest/config";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const read = (path: string) => readFileSync(path, "utf8");
const { version } = JSON.parse(read(at("./package.json"))) as { version: string };

const banner = `/*! MorseCodeTranslatorWeb v${version} | MIT License | (c) 2026 hobbyworker | https://github.com/hobbyworker/MorseCodeTranslatorWeb
 *  Includes Svelte (MIT) and data of the Unicode Han Database (Unicode License v3). Third-party licenses: THIRD_PARTY_LICENSES.txt */`;

/** The package a bundled module came from, by its path under node_modules. */
const packageOf = (id: string) => /[\\/]node_modules[\\/]((?:@[^\\/]+[\\/])?[^\\/]+)[\\/]/.exec(id)?.[1];

/** The packages that end up in the bundle, by name, each with the folder it was read from. */
const bundled = new Map<string, string>();

function collect(name: string): Plugin {
    return {
        name,
        apply: "build",
        generateBundle(_options, bundle) {
            for (const output of Object.values(bundle)) {
                if (output.type !== "chunk") continue;
                for (const id of output.moduleIds) {
                    const found = packageOf(id);
                    if (found && !bundled.has(found)) bundled.set(found, id.slice(0, id.indexOf(found) + found.length));
                }
            }
        },
    };
}

/** The licences of what the bundle carries — the packages, and the data of the codebooks — written beside it. */
function thirdPartyLicenses(): Plugin {
    return {
        name: "morse-code-translator-third-party-licenses",
        apply: "build",
        generateBundle() {
            const licence = (name: string) => {
                const root = bundled.get(name)!;
                const file = ["LICENSE", "LICENSE.md", "LICENSE.txt", "license", "license.md"]
                    .map((each) => `${root}/${each}`)
                    .find((each) => existsSync(each));
                if (!file) this.error(`No licence file in ${name}`);
                const { version: its } = JSON.parse(read(`${root}/package.json`)) as { version: string };
                return `== ${name} ${its} ==\n\n${read(file)}`;
            };
            this.emitFile({
                type: "asset",
                fileName: "THIRD_PARTY_LICENSES.txt",
                source: [
                    "MorseCodeTranslatorWeb bundles the following.",
                    ...[...bundled.keys()].sort().map(licence),
                    read(at("./licenses/data.txt")),
                ].join("\n\n"),
            });
        },
    };
}

/** A chunk is found beside the module by a relative address, so it must import nothing — the page may rename the module. */
function chunksImportNothing(): Plugin {
    return {
        name: "morse-code-translator-chunks-import-nothing",
        apply: "build",
        generateBundle(_options, bundle) {
            for (const output of Object.values(bundle)) {
                if (output.type === "chunk" && !output.isEntry && output.imports.length > 0)
                    this.error(`${output.fileName} imports ${output.imports.join(", ")}`);
            }
        },
    };
}

export default defineConfig({
    plugins: [svelte(), collect("morse-code-translator-packages"), thirdPartyLicenses(), chunksImportNothing()],
    // A port of its own; taken, it fails instead of moving.
    server: { port: 5198, strictPort: true },
    // The chunks are found beside the module (relative to import.meta.url), wherever the page serves it.
    base: "./",
    resolve: {
        alias: {
            $domain: at("./src/domain/index.ts"),
            $data: at("./src/data/index.ts"),
            $presentation: at("./src/presentation/index.ts"),
            $ui: at("./src/ui/index.ts"),
        },
    },
    build: {
        // One module that defines <morse-code-translator>, its styles inside — a page loads it and places the element.
        lib: { entry: at("./src/app/main.ts"), formats: ["es"], fileName: () => "morse-code-translator.js" },
        target: "es2022",
        cssCodeSplit: false,
        // Lib mode leaves an ES bundle unminified; the banner goes on after, or minifying would drop it.
        rolldownOptions: {
            output: { minify: true, chunkFileNames: "morse-code-translator-[name]-[hash].js", postBanner: banner },
        },
    },
    test: {
        include: ["tests/**/*.test.ts"],
        environment: "node",
    },
});
