// Every interface language's words: written for each, none empty, and with the English placeholders — a translation
// that dropped or renamed one would show "{wpm}" or lose a value.

import { describe, expect, it } from "vitest";
import { LOCALES, type Locale } from "$presentation";
import { en, type Words } from "../../src/ui/words/en";
import { ko } from "../../src/ui/words/ko";
import { ja } from "../../src/ui/words/ja";
import { zhHans } from "../../src/ui/words/zh-hans";
import { zhHant } from "../../src/ui/words/zh-hant";
import { id } from "../../src/ui/words/id";
import { es } from "../../src/ui/words/es";
import { es419 } from "../../src/ui/words/es-419";
import { fr } from "../../src/ui/words/fr";
import { pt } from "../../src/ui/words/pt";
import { ptBr } from "../../src/ui/words/pt-br";
import { vi } from "../../src/ui/words/vi";
import { de } from "../../src/ui/words/de";
import { it as italian } from "../../src/ui/words/it";
import { pl } from "../../src/ui/words/pl";
import { ru } from "../../src/ui/words/ru";
import { th } from "../../src/ui/words/th";
import { ar } from "../../src/ui/words/ar";
import { nl } from "../../src/ui/words/nl";
import { sv } from "../../src/ui/words/sv";
import { tr } from "../../src/ui/words/tr";
import { hi } from "../../src/ui/words/hi";

const TABLES: Readonly<Record<Locale, Words>> = {
    en,
    ko,
    ja,
    "zh-hans": zhHans,
    "zh-hant": zhHant,
    id,
    es,
    "es-419": es419,
    fr,
    pt,
    "pt-br": ptBr,
    vi,
    de,
    it: italian,
    pl,
    ru,
    th,
    ar,
    nl,
    sv,
    tr,
    hi,
};

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[0]).sort();

describe("the words", () => {
    it("are written in every interface language", () => {
        expect(Object.keys(TABLES).sort()).toEqual([...LOCALES].sort());
    });

    it("are never empty, and hold the English placeholders", () => {
        for (const [language, table] of Object.entries(TABLES))
            for (const key of Object.keys(en) as (keyof typeof en)[]) {
                expect(table[key].trim(), `${language} ${key}`).not.toBe("");
                expect(placeholders(table[key]), `${language} ${key}`).toEqual(placeholders(en[key]));
            }
    });
});
