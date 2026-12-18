// Makes src/data/codebook-tables.ts: the Han characters of two telegraph codebooks by their numbers — 标准电码本
// (修订本, 1983), which prints simplified characters, and 電碼新編 (1976), which prints traditional ones.
//
//   node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>
//
// <Unihan folder> holds Unihan_OtherMappings.txt, from https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip — the
// Unicode Han Database. Its property kMainlandTelegraph is the number of a character in 标准电码本, its property
// kTaiwanTelegraph the number in 電碼新編. Both are Provisional properties.
//
// <CNS folder> holds CNS2DCI.txt and Unicode/CNS2UNICODE_Unicode *.txt, from
// https://data.cns11643.gov.tw/opendata/MapingTables.zip — the CNS 11643 mapping tables (中文碼對照表) of the Ministry of
// Digital Affairs (數位發展部). CNS2DCI.txt gives each CNS character its two bytes in the telecommunication code; the
// first 7,903 of them, in the order of their bytes, are the cells 0000 to 7902 of the 1976 book. Unihan gives a cell
// the form the book printed (爲, 説); where this table has another form there, one of Big5 that Unihan gives no number,
// the cell is read as that form — today's (為, 說) — and the printed form goes by the same number.
//
// The output is data, not written by hand: change this script and run it again.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [unihan, cns] = process.argv.slice(2);
if (!unihan || !cns) {
    console.error("usage: node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>");
    process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const EMPTY = "〓";
/** The cells of the 1976 book the CNS table has, by the order of its bytes. */
const CNS_CELLS = 7903;

const lines = (path) => readFileSync(path, "utf8").replace(/^﻿/, "").split(/\r?\n/);
const characterOf = (point) => String.fromCodePoint(Number.parseInt(point.replace(/^U\+/, ""), 16));

// Unihan: the two books, and which characters Big5 has.
const simplified = new Map();
const traditional = new Map();
const traditionalNumbered = new Set();
const bigFive = new Set();
let version = "";
for (const line of lines(join(unihan, "Unihan_OtherMappings.txt"))) {
    if (line.startsWith("#")) {
        version ||= /Unicode Version (\S+)/.exec(line)?.[1] ?? "";
        continue;
    }
    const [point, property, value] = line.split("\t");
    if (!value) continue;
    const character = characterOf(point);
    if (property === "kBigFive") bigFive.add(character);
    if (property === "kMainlandTelegraph") for (const number of value.split(" ")) put(simplified, number, character);
    if (property === "kTaiwanTelegraph") {
        traditionalNumbered.add(character);
        for (const number of value.split(" ")) put(traditional, number, character);
    }
}

function put(book, number, character) {
    if (!/^\d{4}$/.test(number)) throw new Error(`${character}: ${number} is not four figures`);
    if (book.has(number)) throw new Error(`${number} is both ${book.get(number)} and ${character}`);
    book.set(number, character);
}

// CNS 11643: each character's place in the telecommunication code, and its Unicode character.
const unicodeOf = new Map();
for (const file of readdirSync(join(cns, "Unicode")).filter((name) => /^CNS2UNICODE_.*\.txt$/.test(name)))
    for (const line of lines(join(cns, "Unicode", file))) {
        const [code, point] = line.split(/\s+/);
        if (point) unicodeOf.set(code, characterOf(point));
    }
const cnsAt = new Map();
for (const line of lines(join(cns, "CNS2DCI.txt"))) {
    const [code, bytes] = line.split(/\s+/);
    if (!bytes) continue;
    const high = Number.parseInt(bytes.slice(0, 2), 16);
    const low = Number.parseInt(bytes.slice(2), 16);
    if (high < 0xa1 || high > 0xfe || low < 0xa1 || low > 0xfe) continue;
    const cell = (high - 0xa1) * 94 + (low - 0xa1);
    if (cell < CNS_CELLS) cnsAt.set(cell, [...(cnsAt.get(cell) ?? []), code]);
}

const isPrivate = (character) => {
    const point = character.codePointAt(0);
    return (point >= 0xe000 && point <= 0xf8ff) || point >= 0xf0000;
};

// The cells of the 1976 book read as today's form: the printed form, then the form read.
const forms = [];
let same = 0;
for (let cell = 0; cell < CNS_CELLS; cell += 1) {
    const number = String(cell).padStart(4, "0");
    const printed = traditional.get(number);
    const codes = cnsAt.get(cell) ?? [];
    const todays = codes.length === 1 ? unicodeOf.get(codes[0]) : undefined;
    if (printed === undefined || todays === undefined) continue;
    if (todays === printed) same += 1;
    else if (!isPrivate(todays) && bigFive.has(todays) && !traditionalNumbered.has(todays))
        forms.push([number, printed, todays]);
}
for (const [number, , todays] of forms) traditional.set(number, todays);

/** A book as its hundreds: a row for each, a hundred characters, up to the last hundred with one. */
function rows(book) {
    const last = Math.max(...[...book.keys()].map(Number));
    const hundreds = [];
    for (let hundred = 0; hundred * 100 <= last; hundred += 1) {
        let row = "";
        for (let cell = 0; cell < 100; cell += 1)
            row += book.get(String(hundred * 100 + cell).padStart(4, "0")) ?? EMPTY;
        hundreds.push(row);
    }
    return hundreds;
}

const list = (name, about, strings) =>
    `/** ${about} */\nexport const ${name}: readonly string[] = [\n${strings.map((row) => `    "${row}",\n`).join("")}];\n`;

const output = `// The Han characters of two telegraph codebooks by their numbers. Made by scripts/make-codebooks.mjs — not written by
// hand. A row is a hundred of a book, the page it prints: the characters of 0000 to 0099, then of 0100 to 0199, and so
// on, ${EMPTY} where the book has none.
//
// The numbers are the Unicode Han Database's (Unihan_OtherMappings.txt, Unicode ${version}): its property
// kMainlandTelegraph, of 标准电码本 (修订本, 1983), and its property kTaiwanTelegraph, of 電碼新編 (1976). © 2026
// Unicode, Inc., under the Unicode License v3 — licenses/data.txt.
//
// ${forms.length} cells of 電碼新編 are read as the form the CNS 11643 mapping tables have there, today's, where the book printed
// another: Ministry of Digital Affairs (數位發展部), 2026, CNS 11643 中文標準交換碼全字庫 — 中文碼對照表. The Open Data is made
// available to the public under the Open Government Data License, User can make use of it when complying to the
// condition and obligation of its terms. Open Government Data License: https://data.gov.tw/license

${list("SIMPLIFIED", "标准电码本 (修订本), 1983: its cells hold simplified forms.", rows(simplified))}
${list("TRADITIONAL", "電碼新編, 1976: its cells hold traditional forms.", rows(traditional))}
${list(
    "TRADITIONAL_PRINTED",
    "The forms 電碼新編 printed where a cell is read as today's: the printed form, then the one read.",
    forms.map(([, printed, todays]) => printed + todays),
)}`;

writeFileSync(join(root, "src", "data", "codebook-tables.ts"), output);
console.log(`Unicode ${version}`);
console.log(`标准电码本: ${simplified.size} numbers`);
console.log(
    `電碼新編: ${traditional.size} numbers, ${same} cells the same in CNS 11643, ${forms.length} read as its form`,
);
console.log(forms.map(([number, printed, todays]) => `${number} ${printed}→${todays}`).join("  "));
