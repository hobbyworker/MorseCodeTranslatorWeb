<p align="center"><img src=".github/icon.png" width="128" height="128" alt="App icon"></p>

<h1 align="center">Morse Code Translator for the web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/en/services/morse-code-translator/">Website</a> · <a href="https://hobbyworker.me/en/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><b>English</b> · <a href="docs/README.ko.md">한국어</a> · <a href="docs/README.ar.md">العربية</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.es.md">Español (España)</a> · <a href="docs/README.es-419.md">Español (Latinoamérica)</a> · <a href="docs/README.fr.md">Français</a> · <a href="docs/README.hi.md">हिन्दी</a> · <a href="docs/README.id.md">Bahasa Indonesia</a> · <a href="docs/README.it.md">Italiano</a> · <a href="docs/README.ja.md">日本語</a> · <a href="docs/README.nl.md">Nederlands</a> · <a href="docs/README.pl.md">Polski</a> · <a href="docs/README.pt-BR.md">Português (Brasil)</a> · <a href="docs/README.pt-PT.md">Português (Portugal)</a> · <a href="docs/README.ru.md">Русский</a> · <a href="docs/README.sv.md">Svenska</a> · <a href="docs/README.th.md">ไทย</a> · <a href="docs/README.tr.md">Türkçe</a> · <a href="docs/README.vi.md">Tiếng Việt</a> · <a href="docs/README.zh-Hans.md">简体中文</a> · <a href="docs/README.zh-Hant.md">繁體中文</a></p>

A web component that turns text into Morse code and Morse code back into text, plays it as sound, saves the sound as
a WAV file, and reads Morse code from keys, a telegraph key you hold down, an audio file or the microphone. Besides the
International code it writes and reads the Morse code of 16 more languages — Korean, Japanese, Chinese (two
codebooks), Russian, Arabic, Thai, Vietnamese and eight languages of Latin letters — each from a table in a standard,
a regulation or a manual, named in the tool and [below](#morse-code-languages-and-their-sources). Everything happens in
the browser: what is typed, the audio files chosen and what the microphone hears are never sent anywhere.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/screenshot-dark.png">
    <img src=".github/screenshot.png" width="720" alt="Morse Code Translator on the Translate tab: “KOREA 한국” in the Text box and its Morse code in the Morse code box, the starting signal -.-.- before the Latin letters and again before the Hangul. Under the Text box, the Morse code language, 한국어 (Korean), and its source, Korea’s regulation on operating radio stations, Annex 1; under the Morse code box, Notation, Play, WAV and the playback speed. Below, the ways to enter Morse code — Keys, Telegraph key, Audio file, Microphone — with the keys: dot, dash, letter space, syllable space, word space and backspace">
  </picture>
</p>

| Typed         | Morse code language   | Morse code                                                    | Read back      |
| ------------- | --------------------- | ------------------------------------------------------------- | -------------- |
| SOS           | International (Latin) | `... --- ...`                                                 | SOS            |
| Hello, world! | International (Latin) | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | Korean                | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | Korean                | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | Japanese              | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | Japanese              | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | Russian               | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | Arabic                | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | Thai                  | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | Chinese (Simplified)  | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | Chinese (Traditional) | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | Vietnamese            | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | German                | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | Spanish               | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | Polish                | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | Turkish               | `---- . -.- . .-.`                                            | ŞEKER          |

- **Both ways** — a Text box and a Morse code box; type in either and the other follows at once. A character with no
  signal shows as `#` in the Morse code box (the `!` above), and a signal that is no character shows as `#` in the Text
  box. Text goes into Morse character by character, each from the table it is in, so text mixing scripts goes too.
- **Sound** — **Play** sounds the Morse code box as a 600 Hz tone at the playback speed (5 to 40 words a minute, 20 at
  first). **WAV** (Download WAV) saves the same sound as `morse-code.wav`: 16-bit PCM, one channel, 8,000 Hz, with 0.2
  seconds of quiet before and after. The tool draws the samples itself, so the file is the same in every browser.
- **Keys** — keycaps under the boxes that put Morse code in. **What the keys hold**: **Dot and dash** (with the spaces
  and a backspace), **Per character** (a key for every character of the Morse code language, its signal on it) or
  **Both**. Korean adds a syllable space. Per character, the languages with a switching signal have a key for it:
  **Hangul/Latin**, **To Latin**, **To kana**, **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** — one large key: it sounds while you hold it, a short press is a dot and a long one a dash. Once it is
  selected, the space bar works too. It reads at the speed of your hand (**Follow the hand**, starting from 12 words a
  minute) or at a **Set speed**, kept apart from the playback speed.
- **Audio file** — choose a recording of Morse code: the tool finds the tone (between 200 and 3,000 Hz) and the speed
  itself, from the whole recording, and says what it read ("Read at 600 Hz, 20 words a minute."). It reads whatever
  sound the browser can open; Chrome opened WAV, MP3, M4A (AAC), Ogg (Opus) and FLAC. A file the tool saved reads back
  as it was, at 5 to 40 words a minute.
- **Microphone** — what the microphone hears goes into the Morse code box as it comes. It reads at the speed it finds
  (**Follow the sender**) or at a **Set speed** (20 words a minute at first): heard as it comes, it can't wait for the
  whole message to find the speed, as a file can, and below 10 words a minute following misreads the first letters.
  Listening stops when sound is played, and playing stops when listening starts.
- **Morse code language** — under the Text box: the table Morse code is read back with, since a signal says nothing of
  the script it was sent in — `.-` is A in the International code, ㅗ in Korean, イ in Japanese, А in Russian, ا in
  Arabic and า in Thai. It starts as the page's language when there is a table for it, else the International code; when
  you write text that the language chosen can't read back, it changes to the language that can. The line under it
  names the table's source and opens its page of the guide.
- **Layout and notation** — the two boxes side by side or one above the other, either one first; dots and dashes written
  `.` `-` or `·` `−`. The boxes are as tall as each other, and keep their end in sight as Morse code goes in.
- **Guide** — the second tab: a page for each language, with what its table follows, the table drawn from the very
  table the tool uses, what the tool decided where no document says, and the sources.

<p align="center"><img src=".github/keys.png" width="720" alt="The Translate tab with “NHKテレビ” in the Text box, the Morse code language 日本語 (Japanese), and What the keys hold set to Per character: keycaps for the figures, the kana in the order of the gojūon table, the voiced and half-voiced marks and the punctuation, each with its signal under it, then To Latin, Word space and backspace"></p>

<p align="center"><img src=".github/guide.png" width="720" alt="The Guide tab open on Japanese: the list of languages on the left, each with its source under it; on the right what the table follows — Appended Table 1 of Japan’s Radio Station Operation Rules — and the chart of the kana, each with its signal and the International letter that has the same signal"></p>

The tool's interface and its guide are in 22 languages and follow the language of the page they sit in; other
languages get English. Its colours follow the device's light or dark setting, or the page's own when the page
passes it on.

The source in this repository is MIT licensed. The numbers of the two Chinese codebooks in `src/data/codebook-tables.ts`
are data taken from the Unicode Han Database (Unicode License v3) and the CNS 11643 mapping tables (Open Government
Data License, version 1.0) — see [`licenses/data.txt`](licenses/data.txt). The icon at the top is shown for reference:
it is not covered by the MIT license but by CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](licenses/CC-BY-SA-4.0.txt)),
and builds from this repository don't include it.

## Morse code languages and their sources

Every table the tool uses is taken from a document — a standard, a law or regulation, or a manual — read in the
original; no signal is written from memory. Where the documents don't say how to do something (how to send a letter a
table lacks, how to switch between two tables in one text), the tool decides, and its guide says that it did. The guide
in the tool has a page for each language with the same sources and the full tables.

| Morse code language                         | Table                                                                                             | Switching to Latin letters and back |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------- |
| International (Latin)                       | Recommendation ITU-R M.1677-1 (2009)                                                              | —                                   |
| Korean                                      | 「무선국의 운용 등에 관한 규정」 (Republic of Korea), Annex 1                                     | `-.-.-` both ways                   |
| Japanese                                    | 「無線局運用規則」 (Japan), Appended Table 1, 和文                                                | ラタ `...-.` and ホレ `-..---`      |
| Chinese (Simplified)                        | Four-figure numbers of 「标准电码本（修订本）」 (1983)                                            | — (the figures are International)   |
| Chinese (Traditional)                       | Four-figure numbers of 「電碼新編」 (1976)                                                        | — (the figures are International)   |
| Russian                                     | USSR Ministry of Civil Aviation, guide to international aeronautical telecommunication (1974)     | `-.-.-` both ways                   |
| Arabic                                      | US War Department, TM 11-459 (1943), Appendix VII                                                 | `-.-.-` both ways                   |
| Thai                                        | Royal Thai Navy, handbook of naval communication procedures (2012), 203.2                         | EG EG and ท ท                       |
| Vietnamese                                  | Telegraphic spelling of Decree No. 44-CP (1961), Article 30, sent in the International code       | —                                   |
| Spanish, Portuguese, German, Dutch, Swedish | ITU Telegraph Regulations (Geneva, 1958), no. 131                                                 | —                                   |
| Turkish                                     | ITU Telegraph Regulations (1958), no. 131, and the Ministry of National Education's module (2012) | —                                   |
| Polish                                      | Polish Ministry of Posts and Telegraphs, order of 12 September 1919                               | —                                   |
| French                                      | Polish Ministry of Military Affairs, instruction on sending and receiving Morse (1928), § 6       | —                                   |

### Timing, speed and writing

- **Timing** — the lengths of Recommendation ITU-R M.1677-1, section 2: a dash is three dots; the space between the parts
  of a letter is one dot, between letters three, between words seven. Sound is played with these lengths, and the audio
  file, the microphone and the telegraph key are read by the same proportions.
- **Speed** — the Recommendation sets none. "Words a minute" counts how many times a minute the word PARIS would be sent:
  PARIS is 50 dots long with the space after it, so at 20 words a minute a dot lasts 60 milliseconds.
- **Writing** — the Recommendation doesn't say how Morse is written down. The tool writes a dot as `.` and a dash as `-`
  (or `·` `−`), a space between letters and `/` between words. In the Morse code box it also takes dots written `·` or
  `•`, dashes written `−`, `–` or `_`, and words parted by `|` or three spaces or more.

### International (Latin)

- **Table** — the letters, figures, punctuation marks and signals of Recommendation ITU-R M.1677-1, section 1.1, and
  nothing it lacks. The multiplication sign × is sent as X (3.2), and "invitation to transmit" is the signal of K; both
  read back as the letter.
- **Decided by the tool** — a character the Recommendation lacks (`!` `&` `$` `;` `%` and others) becomes `#`. A Latin
  letter with marks it lacks (à, ç, ñ, ö and others) is sent without its marks — ß as ss (§ 25 E2 of the official rules
  of German spelling), đ as d, œ as o and e. A letter that is one letter rather than a letter with a mark on it, such as
  Ł, changes the Morse code language to one that has it.
- **Source** — [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en),
  International Telecommunication Union (ITU), October 2009: 1.1 letters, figures, punctuation marks and signals; 2
  timing; 3.2 the multiplication sign.

### Korean

- **Table** — Annex 1 of 「무선국의 운용 등에 관한 규정」 (Regulation on the Operation of Radio Stations, a notice of
  Korea's Central Radio Management Office), "1. Morse code for radiotelegraphy — A. Korean": 14 consonants and 12 vowels.
  Each is the signal of a Latin letter of the International code (`.-` is A there and ㅗ here). Figures and punctuation
  marks are the International ones.
- **Decided by the tool**
  - The chart has no signal for the double consonants ㄲ ㄸ ㅃ ㅆ ㅉ or the vowels ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ; Korean
    Orthography, article 4, note 1, lists them as letters "written by combining two or more letters". Each is sent as
    the letters it is made of, in writing order (ㅙ as ㅗ ㅐ), and so is a final cluster (ㄳ ㄺ …).
  - The regulation doesn't set the space between syllables. The Korean edition of the IARU's "Ethics and Operating
    Procedures for the Radio Amateur" notes five dots between Hangul characters; the tool leaves three dots between
    letters, five between syllables and seven between words, and writes syllables two spaces apart. Morse without
    syllable spaces is put together into syllables as a Korean keyboard does, so a double consonant can come out
    another way (`-.- . .-- .-- .` is 아빠 or 압바).
  - Where text turns between Hangul and Latin letters, the starting signal `-.-.-` is sent — the starting signal of the
    International code and the regulation's "signal to start communication" (통신개시의 신호), no character in either
    table — and reading turns at it. This is the tool's own way, not a signal the regulation sets for it.
- **Sources**
  - [무선국의 운용 등에 관한 규정 (Regulation on the Operation of Radio Stations)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정),
    Central Radio Management Office, Republic of Korea — Korea Law Information Center: Annex 1, "1. Morse code for
    radiotelegraphy", A. Korean; the "signal to start communication" among its signs.
  - [한글 맞춤법 (Korean Orthography)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    Ministry of Culture, Sports and Tourism notice 2017-12 — National Institute of Korean Language: article 4, note 1.
  - [아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, Korean edition)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    International Amateur Radio Union (IARU): page 25, the translator's note on the space between Hangul characters.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: the starting signal;
    figures and punctuation marks.

### Japanese

- **Table** — Appended Table 1 of 「無線局運用規則」 (Radio Station Operation Rules), "1 和文", and its notes. Figures and
  the punctuation the table lacks are International.
- **Decided by the tool**
  - Voiced and semi-voiced kana go as the kana and ゛ or ゜, and are put together when read back (ガ is カ and ゛). Hiragana
    goes as katakana, small kana as large ones, half-width as full-width: がっこう reads back as ガツコウ. The kanji
    figures 一 to 〇 go as 1 to 0 and read back as 1 to 0. Kanji, 。 and 「 are not in the table and become `#`.
  - Text turning from kana to Latin letters sends ラタ `...-.`, and turning back ホレ `-..---` — abbreviations for inland
    use only in the same Rules' Appended Table 2. Using them inside a text to switch tables is the tool's own way, and
    it doesn't add ラタ at the end of a message. The 「和欧文切替符号」 ツツ of the Rules as first promulgated (1950) is no
    longer in them and is not used.
  - The kana keys are laid out in the order of the gojūon table, though the Rules list them in iroha order.
- **Sources**
  - [無線局運用規則 (Radio Station Operation Rules)](https://laws.e-gov.go.jp/law/325M50080000017), Radio Regulatory
    Commission Rule No. 17 of 1950 — e-Gov Law Search: article 12; Appended Table 1, "1 和文" and its notes; Appended
    Table 2, "2 (2) abbreviations for inland use only", ホレ and ラタ; article 29, paragraph 3.
  - [官報 号外第126号 (Official Gazette, extra no. 126, 30 November 1950)](https://dl.ndl.go.jp/pid/2963714/1/33),
    Printing Bureau, Ministry of Finance — National Diet Library Digital Collections: the Rules as promulgated, with
    「和欧文切替符号」 ツツ in Appended Table 2 (p. 42); the 和文 table (pp. 32–33) is the same as today's.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Unicode Consortium: 30AC KATAKANA LETTER GA, decomposed as 30AB (カ) and 3099 (the voiced mark).

### Chinese (Simplified and Traditional)

- **Table** — a Han character is sent as the four figures of its number in a telegraph codebook, as a word of its own:
  telegrams to and from China could be written in groups of four figures (ITU Telegraph Regulations, 1958, no. 142).
  There are two books, and so two languages: **Chinese (Simplified)** reads 「标准电码本（修订本）」 (人民邮电出版社,
  1983; 7,078 characters), and **Chinese (Traditional)** 「電碼新編」 (1976; 9,026 characters). A page in `zh-hans` starts with the first, a page in `zh-hant`
  with the second.
- **Where the numbers come from** — the Unicode Han Database's properties kMainlandTelegraph and kTaiwanTelegraph:
  Provisional properties, derived from a conversion table of 1984, and corrected against the two books in 2018. 61 cells
  of 電碼新編 are read as the form the CNS 11643 mapping tables have there today (爲 as 為); the printed form goes by the
  same number. The table is made by `scripts/make-codebooks.mjs` and not written by hand.
- **Decided by the tool**
  - Latin letters, figures and punctuation are International. 。 goes as the full stop, 、 as the comma, 「」『』 as
    quotation marks. The books' three-letter signals, their numbers for characters other than Han, and the ITU's
    abbreviated figures are not used.
  - A character not in the book becomes `#`; simplified and traditional forms are not swapped for each other — writing
    text the other book reads better changes the language to it.
  - Read back, a word of four figures only is the book's character for that number, and Han characters are written
    together. A four-figure number in the text reads back as a character too.
  - Han characters are also Japanese and Korean letters: when the Morse code language is Japanese or Korean, or the text
    has kana or Hangul, Han characters are not numbered (`#`). In another language, writing Han characters changes it to
    Chinese.
  - The two books are a separate file of about 60 kB, loaded the first time a Chinese language is chosen, Han characters
    are written, or a Chinese page of the guide is opened; until then a Han character shows as `#`.
- **Sources**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU Library & Archives: article 19, no. 142, groups of four figures in telegrams originating in or
    destined for China; article 16, nos. 124–126, figures and the abbreviated figure signals.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Unicode Consortium, 2026: kMainlandTelegraph and kTaiwanTelegraph, each character's number.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Unicode
    Consortium, 2026: the description of both properties — Provisional, derived from a conversion table of 1984
    (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    Unicode Technical Committee document L2/18-096, 2018, and
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    the values corrected against the books, with images of their pages.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社,
    1983 — the catalogue record of the National Diet Library, Japan.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (Ministry of
    Digital Affairs), 2026 — open data under the Open Government Data License, version 1.0: the forms written today at
    cells 0000–7902.

### Russian

- **Table** — the 31 Russian letters of the USSR Ministry of Civil Aviation's 「Методические указания по вопросам
  международной авиационной электросвязи」 (1974), Appendix 4. No table of Cyrillic Morse was found in Russia's laws in
  force: the Ministry of Sport's rules of radiosport (2022) define Morse code as ITU-R M.1677-1 and give no table for
  Cyrillic. Figures and punctuation are the International ones; the punctuation the aviation guide marks "used only in
  the USSR" (the full stop `......`, the comma `.-.-.-` and others) is not used, since the rules of today define Morse
  as the International code.
- **Decided by the tool**
  - Ъ is not in the aviation guide: it is `.--.-.`, as the Soviet naval textbook of S. N. Arkhipov (1949) and the US War
    Department's TM 11-459 (1943) both give it — the International @, which Russian therefore sends switched to Latin.
  - Ё goes as Е.
  - Where text turns between Cyrillic and Latin letters, the starting signal `-.-.-` is sent, as in Korean — the
    documents give no switching signal.
  - The keys follow the ЙЦУКЕН keyboard.
  - The tool's guide page gives the table's history from the decree of 1856 (Complete Collection of Laws, No. 30631)
    and its table.
- **Sources**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    USSR Ministry of Civil Aviation, 1974 — scan on the Internet Archive: Appendix 4, "Сигналы международного кода Морзе"
    (p. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)
    and [отд. 2](https://elib.shpl.ru/ru/nodes/350), Russian Empire, 1856 — electronic library of the State Public
    Historical Library of Russia: No. 30631 of 21 June 1856 (p. 366) and its table (p. 204).
  - [Правила вида спорта «радиоспорт» (Rules of radiosport)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    order of the Ministry of Sport of Russia No. 230 of 28 March 2022: 1.24, Morse code defined; 18.1.2.4, timing;
    18.2.4.29, radiograms in Cyrillic.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    US War Department, 1943 — govinfo.gov: Appendix VII, 2 "Russian Morse characters" (p. 71), Ъ.
  - [Наблюдение и связь на военном корабле (3rd ed.)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Arkhipov — Military Publishing House of the USSR Ministry of the Armed Forces, 1949 — scan on the Internet
    Archive: Appendix II, "Азбука Морзе" (p. 89), Ъ.

### Arabic

- **Table** — no table published by an Arab country or the ITU was found, so the tool reads the table of the US War
  Department's TM 11-459 (1943), Appendix VII 3: 28 letters and ء. The same drawing was printed the same year in QST,
  the journal of the American Radio Relay League, in an article saying the table came from the telegrapher of a
  telegraph office in Upper Egypt in 1936 — two printings of one table, not two tables that confirm each other. Eight of
  its letters agree with an article of 1936 on the system used in Egypt and the Sudan. Both printings drew the cell
  `...-` without the dot of ض; QST corrected it in March 1943, and the tool writes ض.
- **Decided by the tool**
  - A letter not in the table goes as the letter it is written on: ة as ه, أ إ آ ٱ as ا, ؤ as و, ئ ى as ي (the table's ى is
    written ي). Short vowels and the tatweel ـ are not sent, as QST says.
  - Arabic-Indic and Eastern Arabic-Indic figures go as 0–9, and ، ؟ as the International comma and question mark; ؛
    is `#`.
  - Where text turns between Arabic and Latin letters, `-.-.-` is sent, as in Korean.
  - The keys follow the Arabic keyboard. The Text box takes the direction of the first letter written.
- **Sources**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    US War Department, 1943 — govinfo.gov: Appendix VII, 3 "Arabic Morse characters" (p. 72).
  - [QST, January 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League — scan on the
    Internet Archive: W. H. Worrell, "The Arabic Telegraphic Alphabet" (p. 34), and the note on the author (p. 16).
  - [QST, March 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: "Feed Back" (p. 90), the dot missing over
    the letter for ḍ.
  - [Bantu Studies, vol. 10, no. 1 (March 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N. Tucker,
    "African Alphabets and the Telegraph Problem" — an article in a scholarly journal: pp. 67–68, eight letters of the
    system for sending Arabic in Egypt and the Sudan.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: Latin letters, figures
    and punctuation only, its Arabic edition included.

### Thai

- **Table** — no table published by a Thai law or by the NBTC was found, so the tool reads the table of the Royal Thai
  Navy's 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012), 203.2. Where the Royal Thai Air Force's
  「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) and the Thai Junior Encyclopedia (vol. 7) agree against it, the tool follows them: ็
  is `---..` (the navy gives `.-.-`, the signal of แ), ๆ is `---.-` and ฯลฯ is `-.---` (the navy has these two the other
  way round).
- **Decided by the tool**
  - Letters in one cell share its signal and read back as the cell's first letter (ฆ as ค, ไ as ใ). ั้ and ฯลฯ are one
    signal each. ฃ ฅ ๅ, not in the table, go as ข ค า, which sound the same, and ฤา as ฤ and า. Thai digits go as 0–9.
    Characters are sent in the order they are written.
  - ๊ has the signal of the figure 7 and ็ that of 8: ๊ reads as itself only right after a consonant or a vowel written
    above or below, and ็ only right after a consonant; a 7 or 8 in those places is sent switched to Latin.
  - A space between words of Thai goes as the table's space sign `.--.--` (2.8.2); `.-..--`, which the air force gives, is
    also read as a space.
  - Where text turns to Latin letters, EG EG is sent, and ท ท where it turns back (the handbook's 2.7, for the navy's
    own message texts), a letter's gap apart: `. --. . --.`, `-..-- -..--`. EG EG is read as the signal only while Thai
    is read, and ท ท only while the International code is read. Using them in any text is the tool's own choice.
  - The consonant keys go in the order ก to ฮ.
- **Sources**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Royal Thai Navy, Naval
    Communications and Information Technology Department, 2012: 203 "สัญญาณมอร์สสากล และสัญญาณมอร์สไทย" (pp. 39–42) — the
    table, figures, mixed messages, timing, the space sign.
  - [ยุคแรก (The first era)](https://www.ncit.navy.mi.th/The-first-era), Royal Thai Navy, Naval Communications and
    Information Technology Department: Thai Morse in official use since 1 November 1912 (B.E. 2455).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Royal Thai Air Force, Directorate of Communications and Electronics, 2024: "ประมวลสัญญาณมอร์สไทย" (pp. 27–29) — the
    signals of ็, ั้, ๆ, ฯลฯ and the space sign.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Thai Junior Encyclopedia
    Foundation — an encyclopedia made by royal command, not a regulation or a manual: "โทรคมนาคม (ภาคแรก)", p. 269, the
    table of Thai telegraph Morse first used on 1 November 1912 and its note.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: figures and
    punctuation.

### Vietnamese

- **Table** — there is no Morse table of Vietnamese letters. The letters with marks and the tones are spelled out in the
  letters A–Z — the telegraphic spelling of article 30 of the regulations issued by Decree No. 44-CP (1961) of the
  Government Council — and sent in the International code: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W, ƯƠ WO; the tones
  sắc S, huyền F, hỏi R, ngã X, nặng J. The decree was read only as transcribed by a private legal database, and the
  guide says so.
- **Decided by the tool** (the article doesn't say)
  - The tone's letter goes at the end of the word — a run of Latin letters (Hoàng as HOANGF); each part of a hyphenated
    word on its own; two tone marks in one word one after the other (Hànội as HANOOIFJ). Việt Nam goes as VIEETJ NAM,
    Đức as DWCS, người as NGWOIF.
  - A text with no Vietnamese marks goes as written (d as D). A text with even one goes with every d as Z — a word of
    another language mixed in too.
  - Only when the Morse code language is Vietnamese; then a mark on a vowel is read as Vietnamese (É is E and S). In
    another language, Vietnamese letters go as their plain letters, and Vietnamese text doesn't change the language.
  - Read back, the spelling stays as it is (VIEETJ): no document gives a rule to put the marks back. The keys are the
    International ones.
- **Sources**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Government Council (Hội đồng Chính phủ), replaced in 1973 — as transcribed by the private legal database caselaw.vn:
    article 30 of the regulations, the letters used in place of the marks.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Government Council — as transcribed by caselaw.vn: article 2, which replaces the regulations of 1961; article 32 of
    the telegraph regulations, "phải đánh dấu hoặc dùng chữ cái thay dấu".
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: letters, figures,
    punctuation and timing.

### Languages of Latin letters

Spanish, Portuguese, German, Dutch, Swedish, Polish, French and Turkish read the International code and the letters of
their own that a document gives signals for. Their pages share these:

- **The optional letters** — no. 131 of the ITU Telegraph Regulations (Geneva, 1958) lets these be used "in relations
  between countries which accept them": ä or æ `.-.-`, á or å `.--.-`, ch `----`, ñ `--.--`, ö or ø `---.`, ü `..--`. In
  the Brussels regulations of 1928 they were in the table of letters; CCITT Recommendation F.1 (1980) is the latest ITU
  document found that gives them; ITU-R M.1677-1 has none of them, only É. Their signals are no International letter's,
  so they read back in the language chosen: `---.` is Ö in German and Ó in Polish.
- **CH** — c and h sent as one signal. ch in the Text box goes as c and h (so English "ch" stays two letters), and `----`
  reads back as CH.
- **Letters a table lacks** go without their marks and count as read back — Ó written in Spanish goes as O though Polish
  has a signal for it, and doesn't change the language to Polish. Only a letter that is a letter of its own, not a
  letter with a mark (Ł, Æ, Ø), changes the language. This is the tool's own choice; the nearest grounds are Poland's
  telegraph rules of 1931 (§ 88), Brazil's postal and telecommunication regulations of 1951 (article 161) and the ITU
  regulations of 1958 (no. 89).
- **Keys** — a language's own letters sit where its keyboard has them (the Ü Ö Ä of the German QWERTZ, AZERTY for
  French, the Spanish Ñ, the Swedish Å Ö Ä, the Ü Ş Ö of the Turkish Q keyboard); letters its keyboard lacks follow the
  last row of letters, and Polish has its nine letters in one row.
- **Shared sources**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU Library & Archives: article 16, no. 131 (p. 21); no. 89 (p. 15), the accented e on printing
    telegraphs.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Bureau of the International Telegraph Union (Berne), 1928: section A, "Signaux du code Morse" (p. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, "Transmission of accented letters (other than e)" (p. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: letters a–z and the
    accented e; figures, punctuation and timing.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 No. 36 item 275 — the Sejm's database of acts: § 88, Latin letters with marks, without them where
    sending them is difficult.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    regulations of the postal and telecommunication services of Brazil, revoked in 1979 — Presidency of Brazil: article
    161, the letters of a telegram are A to Z; accents the apparatus cannot reproduce are left out (§ 1).

#### Spanish

Á Ñ Ü CH, from no. 131. Í Ó Ú go as I O U. ¿ and ¡ are not sent: no table has them, and the ? or ! at the end of the
sentence says the same (the ! itself, which the International code lacks, is `#`).

#### Portuguese

Á, from no. 131. Ç Ã Õ are not added: Brazil's decree No. 4.053 of 1901 gave inland signals for ç and ão, but its
regulations of 1951 had accents left out, and Portugal's of 1922 allowed only the signals of the international service.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  Portuguese Ministry of Communications, Diário do Governo, 30 November 1960: no. 131 (p. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), decree of
  the President of Brazil — the Federal Senate's legislation portal (the table read on the scan of the 1901 collection of
  laws, part II, p. 677): article 138, "No serviço interior tem mais", ç and ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), Portuguese Ministry of
  Commerce and Communications, Diário do Govêrno: article 195 (p. 280), only the signals authorised for the
  international service.

#### German

Ä Ö Ü CH, from no. 131; Æ Ø go with the signals of Ä Ö and read back as Ä Ö. ß goes as ss — § 25 E2 of the official
rules of German spelling, for where ß is not available.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Council for German Orthography — the copy of Lower Saxony's Ministry of Education: § 25 E2 and E3.

#### Dutch

Ä Ö Ü, from no. 131; Æ Ø go with the signals of Ä Ö and read back as Ä Ö. Ë Ï go as E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Kingdom of the Netherlands, 1959: no. 131 (p. 211), the French original and the Dutch translation.

#### Swedish

Å Ä Ö, from no. 131; Æ Ø go with the signals of Ä Ö and read back as Ä Ö.

#### Turkish

Ö Ü from no. 131, and Ş `----` from the Ministry of National Education's modules for vocational schools (2012, 2015) — the
signal of CH in no. 131, which Turkish doesn't use. Ø goes with the signal of Ö. Ç and Ğ, whose signals weren't found,
go without their marks; ı and İ go as I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), official gazette of Türkiye:
  no. 131 (p. 11), in Turkish beside the French text.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Ministry of National Education, Ankara, 2012: p. 5, "ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir"; p. 6,
  figure 1.2 "Mors alfabesi".
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf), Ministry
  of National Education, Ankara, 2015: figure 2.2 "Mors alfabesi", the same table.

#### Polish

The nine letters of the Ministry of Posts and Telegraphs' order of 1919 (Ą Ć Ę Ł Ń Ó Ś Ź Ż), with CH and Ü as in the
37 signals of the Directorate of Posts and Telegraphs' handbook (around 1929); Ä É Ö share the cells of Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  Polish Ministry of Posts and Telegraphs, 12 September 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919
  No. 14, Polona: item 4 (p. 7), the nine letters' signals, for inland traffic.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Directorate of Posts and Telegraphs in Warsaw, around 1929 — Polona: p. 7, the order of 1919; p. 9, the
  Polish-Latin alphabet of 37 signals.

#### French

No document published in France giving signals for à and ç was found, so the tool reads the "Alfabet francuski" of the
Polish Ministry of Military Affairs' instruction on sending and receiving Morse (1928), § 6: À Ç É — the same as two
manuals of a French military publisher — and Ü CH from no. 131. Â, which the instruction puts in the cell of À, goes
with its signal, and È Ê with that of É; read back, a cell is its first letter (TRÈS reads back TRÉS). Ë Î Ï Ô Ù Û Ÿ go
without their marks, and Œ as OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  Polish Ministry of Military Affairs, Warsaw, 1928 — Polona: § 6 "Znaki Morse'a wg. kolejności alfabetycznej" (pp. 6–7),
  the column "Alfabet francuski".
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — scan on the Internet Archive: "Suppléments. I. Signaux Morse"
  (p. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert and Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — scan on the Internet Archive: "4° Lettres avec
  accent ou signe" (p. 5), ä, à, ç, é, ö, ü.

### Read as the International code

- **Italian and Indonesian** — no document giving signals for their letters with marks was found; they read the
  International code, and their letters go without marks.
- **Hindi** — India's telegraph service brought in Hindi Morse working from 1949, but no table it published was found;
  the one table found is in a linguist's article (A. R. Kelkar, 1969), with no rule for reading it back. Hindi reads the
  International code.

## Try it

Morse Code Translator runs on [hobbyworker.me](https://hobbyworker.me/en/services/morse-code-translator/).

## Requirements

- A current browser: Chrome or Edge 123 or later, Safari 17.5 or later, Firefox 125 or later — the first versions with
  everything the tool uses (CSS `light-dark()`, `Intl.Segmenter`), by MDN's compatibility data. It has been tried in
  Chrome on macOS.
- Sound is made with the Web Audio API and starts only from a press, as browsers require.
- The microphone needs a secure page (HTTPS, or `localhost`) and the visitor's permission; inside an `<iframe>` the
  frame has to allow it (`allow="microphone"`). It reads the sound with an `AudioWorklet` loaded from a `blob:` address.
- Nothing is contacted: the tool makes no requests besides loading its own files — the module and its chunks, from the
  folder the module is in. A Content Security Policy has to allow those files and the microphone's worklet
  (`script-src 'self' blob:`) and the styles the element puts in its own shadow root (`style-src 'unsafe-inline'`).

## Building

```sh
npm install
npm run dev     # the demo page on port 5198, with language, theme and width switches
npm test        # unit tests (Vitest)
npm run check   # formatting, types, and the check that every import points inward
npm run build   # dist/morse-code-translator.js, its chunks and THIRD_PARTY_LICENSES.txt
```

Building and testing have been checked with Node.js 24.

`dist/morse-code-translator.js` is an ES module that includes Svelte and registers `<morse-code-translator>` when it
loads. Beside it are the files it loads when needed: the words and guide of each language
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) and the two Chinese codebooks
(`morse-code-translator-codebook-tables-….js`). Keep them in one folder, and ship `THIRD_PARTY_LICENSES.txt` with them.

The codebooks in `src/data/codebook-tables.ts` are made, not written:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` writes them again from `Unihan_OtherMappings.txt` (in
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) and the CNS 11643 mapping tables
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Using it

1. **Translate**, the first tab: type in the **Text** box and the Morse code appears in the **Morse code** box, or put
   Morse code in its box and the text appears.
2. Under the Text box, **Morse code language** says which table Morse code is read back with. Choose another to read
   the Morse code box again in it; the line under it names the table's source, and pressing it opens that language's
   page of the guide.
3. Under the Morse code box, choose the **Notation** and the **Playback speed**, press **Play** to hear it and **WAV** to
   save it.
4. Below the boxes, choose a way to put Morse code in: **Keys**, **Telegraph key**, **Audio file** or **Microphone**.
   Each puts what it reads at the end of the Morse code box. The options of each are above it: **What the keys hold**,
   **Telegraph key speed**, and the **Listening speed** of the microphone.
5. **Layout**, at the top, puts the boxes side by side or one above the other.
6. **Guide**, the second tab, lists the languages and shows the page of the one chosen — the language being read when
   the tab is opened. Leaving the Translate tab stops the sound and the microphone.

## Using it in a page

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

The element takes no attributes of its own.

- The language is the element's `lang` or the nearest ancestor's — usually `<html lang>` — and changes with it. Only
  when no element declares one is the browser's language used. The languages are `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Spain) `es-419` (Latin America) `fr` `pt` (Portugal) `pt-br` (Brazil) `vi` `de` `it` `pl` `ru` `th` `ar`
  `nl` `sv` `tr` `hi`; tags such as `zh-TW` or `pt-BR` are mapped. The interface and the guide are in each of them, and
  the page's language also chooses the Morse code language at first. In Arabic the tool is laid out right to left,
  with Morse code kept left to right.
- Light or dark comes from CSS `color-scheme`, the device's setting by default. To follow the page's dark mode, give the
  element one: `morse-code-translator { color-scheme: inherit; }` takes the page's, or
  `morse-code-translator { color-scheme: dark; }` while the page is dark.
- The element fills the width its container gives it and rearranges itself when that is narrow.
- Nothing is kept: no `localStorage`, no cookies, nothing in the page's address. What is typed, the audio files chosen
  and what the microphone hears stay in the page until it is closed, and the options go back to their first values.
- What the visitor does goes out as a bubbling, composed `morse-code-translator` event. Its `detail` holds kinds,
  languages, speeds and results, never the text or the Morse code written, a sound, a file's name or what is in it, or
  what the microphone hears. Typing, keying and the speed sliders are sent once they rest for 1.5 seconds:

  | `detail.type` | Sent                                                                                                                                   | Other fields                                                                                                                                                                                               |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | The text box or the Morse code box was written in by hand. An empty box, and the same writing in the same language again, are not sent | `direction` (`encode`, `decode`), `language`, `result` (`ok`, or `unknown` when something had no counterpart)                                                                                              |
  | `language`    | The Morse code language changed                                                                                                        | `language`, `how` (`manual`, or `automatic` when it followed the text)                                                                                                                                     |
  | `play`        | Play was pressed with something to play                                                                                                | `wpm`, `result` (`playing`, or `silent` when the browser has no sound)                                                                                                                                     |
  | `download`    | The WAV file was downloaded                                                                                                            | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                      |
  | `input`       | Morse code was entered on the keys or the telegraph key                                                                                | `way` (`keys`, `telegraph_key`), `language`, and for the telegraph key `wpm` as it was read                                                                                                                |
  | `recording`   | An audio file was read                                                                                                                 | `result` (`read`, `no_tone`, `unreadable`), `wpm` when read, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                                |
  | `microphone`  | The microphone started or stopped                                                                                                      | `action` (`start`, `stop`); on start `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`), on stop `wpm` (`null` when nothing was heard)                                                    |
  | `setting`     | An option was chosen, or a speed set                                                                                                   | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) with `value`, the choice's id in snake case such as `text_over_morse`; or `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) with `wpm` |
  | `tab`         | A tab was chosen                                                                                                                       | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                         |
  | `explain`     | A language's page of the guide was chosen                                                                                              | `language`, `from` (`list`, or `basis` for the line under the Morse code language)                                                                                                                         |

  `language` is `international` or the language's code: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de`
  `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` and the `Locale`, `LanguageTag` and `TranslatorEvent` types are exported.

A build of its own can add two parts to the tool. `buttonRowItem()` gives a Svelte component drawn at the end of the
row of ways to put Morse code in, and `footer()` one drawn at the bottom; each is given the language being shown
(`{ language }`, the `PartProps` type) and sits inside the tool's shadow root, in its colours (the `--mct-*` custom
properties):

```ts
import { defineMorseCodeTranslator, MorseCodeTranslatorElement } from "./src/app/index.ts";
import Footer from "./Footer.svelte";

class MyMorseCodeTranslator extends MorseCodeTranslatorElement {
  protected footer() {
    return Footer;
  }
}
defineMorseCodeTranslator("morse-code-translator", MyMorseCodeTranslator);
```

`src/app/index.ts` registers nothing, so the subclass can take the `morse-code-translator` name. The source is written
with the path aliases set in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`), and loads its chunks with
`import()` beside the module; a build that compiles it needs the same aliases.

## Structure

```
src/
├── domain/         the tables and rules of each language, turning text into Morse code and back, timing, finding tones and speed in sound, drawing the WAV file (no input or output)
├── data/           sound, the microphone, audio files and downloads, timers, the page's language, the codebooks
├── presentation/   what the interface draws: the boxes, the choices, the keys, the telegraph key, the audio file, the microphone, playing, the guide
├── ui/             the interface (Svelte), its words (words/) and the guide's pages (explain/)
└── app/            the <morse-code-translator> element — index.ts is the public API and registers nothing, main.ts is the bundle's entry point
tests/              Vitest — each language's tables and rules, timing, tones and speed read from sound (files the tool saves read back), the WAV file, the boxes, the keys and inputs, the guide
scripts/            make-codebooks.mjs, which makes the codebooks, and the check that every import points inward: ui → presentation → domain ← data
licenses/           the notices of the codebooks' data (Unicode, CNS 11643), and CC BY-SA 4.0
docs/               these READMEs
index.html          the demo page
```

Only `ui` and `app` import Svelte; `npm run check` makes sure of it. Every language's words have the same keys as
English; the type checker makes sure of it.

## Limitations

- Some messages sound exactly the same at different speeds, so no reading of sound can tell them apart: TTT at 40 words
  a minute is S at 13⅓, and TTTTT at 15 is the figure 5 at 5. A file of signals all of one length is read at the speed
  nearer 20 words a minute — correct the box if it guessed wrong.
- The microphone hears one tone at a time, and noise, other tones and an unsteady hand make it misread. It has been tried
  with a real microphone, and in Chrome and Safari with recordings fed in as the microphone; not yet with a radio.
- Read back, Morse code comes out in capitals, in one language. Two scripts with no switching signal between them
  (Hangul and kana, say) read back in one, and the tool says so.
- Vietnamese reads back as its telegraphic spelling (VIEETJ), not with its marks. A cell of letters reads back as its
  first letter (Thai ไ as ใ, French È as É).
- Characters no table has become `#`, among them punctuation outside the standard that some operators send (`!`, `&`).
- The tone's pitch and volume are fixed (600 Hz).

## License

MIT — see [LICENSE](LICENSE). The numbers of the two Chinese codebooks in `src/data/codebook-tables.ts`: the Unicode
License v3 and the Open Government Data License, version 1.0 — see [licenses/data.txt](licenses/data.txt). The licenses
of Svelte and of the codebooks' data are in `THIRD_PARTY_LICENSES.txt`, written by the build. The icon at the top: CC
BY-SA 4.0 — see [licenses/CC-BY-SA-4.0.txt](licenses/CC-BY-SA-4.0.txt).
