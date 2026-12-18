import { describe, expect, it } from "vitest";
import { BundledCodebooks } from "$data";

describe("the codebooks' tables", () => {
    it("are fetched once, both books, the traditional one with the forms its book printed", async () => {
        const codebooks = new BundledCodebooks();
        const first = codebooks.load();
        expect(codebooks.load()).toBe(first);
        const tables = await first;
        expect(tables?.chineseSimplified.rows).toHaveLength(97);
        expect(tables?.chineseTraditional.rows).toHaveLength(98);
        expect(tables?.chineseTraditional.alsoSent).toHaveLength(61);
        expect(tables?.chineseSimplified.alsoSent).toBeUndefined();
    });
});
