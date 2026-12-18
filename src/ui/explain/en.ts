import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "No. 131 of the ITU Telegraph Regulations (Geneva, 1958) lets these letters and signals be used “in relations between countries which accept them”: ä or æ `.-.-`, á or å `.--.-`, ch `----`, ñ `--.--`, ö or ø `---.`, ü `..--`. The two letters joined by “or” are one signal; the receiver cannot tell which was sent.",
    },
    {
        p: "In the Brussels regulations of 1928 these letters were in the table of Morse letters. In the Geneva regulations of 1958 they are for countries which accept them, and CCITT Recommendation F.1 (1980) has them “in relations in which the use of certain accented letters has been authorized by special agreement between Administrations”. Today’s standard, ITU-R M.1677-1, has none of them, only the accented e (É). Of the ITU documents the translator found, F.1 (1980) is the latest that gives them.",
    },
    {
        p: "Their signals are no International letter’s, but the translator reads them as each language’s own letters: `---.` is Ö in German and Ó in Polish, and `.--.-` is Á in Spanish and Å in Swedish. So when Morse is turned back into text, choose the language to read it in under “Morse code language”.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH is the letters c and h sent as one signal. The translator sends ch in the text box as c and h — so that ch in English and other languages does not turn into `----` — and reads `----` in Morse as CH. The CH key is among the keys when “What the keys hold” is “Per character” or “Both”.",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Sending a letter with no signal in the table as the letter without its marks is the translator’s own choice. The ITU regulations allow only the letters in the table and do not say how to send others. Poland’s telegraph rules of 1931 (§ 88) let Latin letters with marks be written in a telegram, but reproduced without the marks where sending them is difficult; Brazil’s postal and telecommunication regulations of 1951 (Art. 161) had the accents of letters left out where the apparatus could not reproduce them; and the ITU regulations of 1958 (no. 89) have the accented e sent as e on printing telegraphs, not in Morse. The translator does this for every letter with marks. A letter the chosen language’s table lacks is sent without its marks even where another language’s table has a signal for it — in Spanish, Ó goes as O, though Polish has a signal for Ó. A letter that is one letter rather than a letter with a mark on it, such as Ł, keeps it: writing one changes the “Morse code language” to a language that has it.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "International Telecommunication Union (ITU), 1959 — ITU Library & Archives",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Art. 16, no. 131 (p. 21), letters and signals between countries which accept them; no. 89 (p. 15), the accented e on printing telegraphs",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Bureau of the International Telegraph Union (Berne), 1928 — ITU Library & Archives",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Section A, “Signaux du code Morse” (p. 41) — ä, á or å, ch, é, ñ, ö, ü in the table of letters",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "International Telegraph and Telephone Consultative Committee (CCITT), 1980 — ITU Library & Archives",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, “Transmission of accented letters (other than e)” (p. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "International Telecommunication Union (ITU), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Letters a–z and the accented e; figures, punctuation and timing",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Polish Minister of Posts and Telegraphs, Dziennik Ustaw 1931 No. 36 item 275 — the Sejm’s database of acts",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — Latin letters with marks, without them where sending them is difficult",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Decree of the President of Brazil, revoked in 1979 — Presidency of Brazil (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Art. 161 — the letters of a telegram are A to Z; accents the apparatus cannot reproduce are left out (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in English, made from the Korean draft; the languages not written yet show these.
export const en: Explanation = {
    list: "Explanations by language",
    pages: {
        international: {
            title: "International (Latin)",
            summary: "Standard ITU-R M.1677-1",
            blocks: [
                { h: "What it follows" },
                {
                    p: "Recommendation ITU-R M.1677-1, “International Morse code” (October 2009), of the International Telecommunication Union (ITU): the standard that defines the International Morse code in use today. The letters, figures, punctuation marks and signals in the charts below are taken from its section 1.1, and nothing it does not have is added.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Two pairs share a signal. The multiplication sign × is sent as the letter X, as the Recommendation says (3.2), so `-..-` reads back as X. “Invitation to transmit” is the signal of K and reads back as K.",
                },
                {
                    p: "A character the Recommendation does not have (! & $ ; % and others) is not turned into Morse; it shows as `#` in the Morse box. A signal that is no character shows as `#` in the text box.",
                },
                {
                    p: "A Latin letter with marks that the Recommendation does not have (à, ç, ñ, ö and others) is sent without its marks, and read back as that letter — ß as ss (the rule of German spelling), đ as d, œ as o and e. This is the translator’s own choice. Choosing a language that has a signal for the letter (German, Spanish, Polish and others) under “Morse code language” sends it with that signal. A letter that is one letter rather than a letter with a mark on it, such as Ł, changes the “Morse code language” to a language that has it.",
                },
                { h: "Timing" },
                {
                    p: "Section 2 of the Recommendation sets every length in dots. A dash is three dots; the space between the parts of a letter is one dot, between letters three, between words seven. The translator plays sound with these lengths, and reading an audio file, the microphone or the telegraph key it tells dots from dashes, and letters from words, by the same proportions.",
                },
                { h: "Speed" },
                {
                    p: "The Recommendation sets no speed. The translator’s speed in “words a minute” counts how many times a minute the word PARIS would be sent. By the lengths above PARIS is 50 dots long, the space after it included, so at 20 words a minute a dot lasts 60 milliseconds.",
                },
                { h: "How it is written" },
                {
                    p: "The Recommendation does not say how Morse is written down in text. The translator writes a dot as `.` and a dash as `-` (“Notation” switches them to `·` `−`), puts a space between letters and `/` between words.",
                },
                {
                    p: "Morse put in the Morse box may be written other ways too: dots as `.` `·` `•`, dashes as `-` `−` `–` `_`, words apart by `/`, `|` or three spaces or more.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "International Telecommunication Union (ITU), October 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 letters, figures, punctuation marks and signals; 2 timing; 3.2 the multiplication sign",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Korean",
            summary: "Korea’s radio station regulation, Annex 1",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signals of the Hangul letters follow Annex 1 of the Republic of Korea’s 「무선국의 운용 등에 관한 규정」 (Regulation on the Operation of Radio Stations, a notice of the Central Radio Management Office), “Morse code for radiotelegraphy — A. Korean”: 14 consonants and 12 vowels, 26 letters in all.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Each of the 26 signals is the signal of a Latin letter of the International code: `.-` is A in the International code and ㅗ in Korean. The signal alone cannot tell which, so to turn Morse back into text you choose the language to read it in, under “Morse code language”.",
                },
                { h: "Double consonants, compound vowels, final clusters" },
                {
                    p: "The regulation’s chart has no signal for ㄲ ㄸ ㅃ ㅆ ㅉ, nor for ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. Korean Orthography (한글 맞춤법), article 4, note 1, lists these as letters “written by combining two or more letters”. So the translator sends each as the letters it is made of, in writing order. A final cluster (ㄳ ㄺ and the like) is two consonants written together, and is sent the same way.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ and ㅔ have signals in the regulation, so ㅙ is sent as ㅗ ㅐ and ㅞ as ㅜ ㅔ.",
                },
                { h: "Between syllables" },
                {
                    p: "The regulation does not set the space between syllables. The Korean edition of the International Amateur Radio Union’s (IARU) “Ethics and Operating Procedures for the Radio Amateur” adds a translator’s note: “for Hangul, leave five dots between one character and the next”. The translator follows it: three dots between letters, as between letters of the International code; five between syllables; seven between words. Written down, syllables are two spaces apart.",
                },
                {
                    p: "Morse with no space between syllables is gathered into syllables letter by letter, as a Korean keyboard joins letters typed one after another. A word with a double consonant can then come out another way: `-.- . .-- .-- .` can be 아빠 or 압바. Morse with its syllables spaced comes back as it was, with nothing to guess.",
                },
                { h: "Korean mixed with Latin letters" },
                {
                    p: "The regulation has no signal for turning from Korean to Latin letters within a message. Since the same signal is a different letter in each chart, mixed text sent with no mark leaves the receiver unable to tell where the Latin letters begin.",
                },
                {
                    p: "So the translator puts `-.-.-` where the text turns from Hangul to Latin letters or back, and reading Morse it changes charts where it meets that signal. In ITU-R M.1677-1 it is the starting signal, sent “to precede every transmission”, and in Annex 1 of the regulation the “signal to start communication”. It is no letter of either chart, so it cannot be taken for one. The regulation does not set this mark: it is the translator’s own way.",
                },
                {
                    p: "Figures and punctuation marks have the same signals in both, so they need no change of chart. The “Hangul/Latin” key, among the keys when “What the keys hold” is “Per character” or “Both”, puts the signal in and turns the keys to the other letters.",
                },
                { h: "Figures and punctuation marks" },
                {
                    p: "Read as Korean, figures and punctuation marks are the International standard’s (ITU-R M.1677-1). Each is five or six signals long, so none is taken for a Hangul letter, which is four or fewer.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Regulation on the Operation of Radio Stations)",
                            by: "Central Radio Management Office, Republic of Korea — Korea Law Information Center",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Annex 1, “1. Morse code for radiotelegraphy”, A. Korean; the “signal to start communication” among its signs",
                        },
                        {
                            title: "한글 맞춤법 (Korean Orthography)",
                            by: "Ministry of Culture, Sports and Tourism notice 2017-12 — National Institute of Korean Language",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Article 4, note 1: letters written by combining two or more letters",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, Korean edition)",
                            by: "International Amateur Radio Union (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Page 25, the translator’s note on the space between Hangul characters",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "International Telecommunication Union (ITU), October 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "The starting signal; figures and punctuation marks",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Japanese",
            summary: "Radio Station Operation Rules, Appended Table 1",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signals of the kana follow Japan’s 「無線局運用規則」 (Radio Station Operation Rules, Radio Regulatory Commission Rule No. 17 of 1950). Its Article 12 makes the Morse code of its Appended Table 1 the code of Morse radio, and the table’s “1 和文” (Japanese text) gives signals to 48 kana, the voiced mark (゛) and the half-voiced mark (゜), the figures, and five marks.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "The kana share their signals with the International code too: `.-` is A in the International code and イ in Japanese. So to turn Morse back into text you choose the language to read it in, under “Morse code language”.",
                },
                {
                    p: "The figures have the International signals. The table writes them 一 … 〇; the translator sends 一 … 〇 and 1 … 0 alike, and reads them back as 1 … 0.",
                },
                { h: "Voiced kana, small kana, hiragana" },
                {
                    p: "In the table the voiced mark (゛) and the half-voiced mark (゜) are characters with signals of their own. So the translator sends ガ as カ and ゛, パ as ハ and ゜, and reading Morse back it joins a ゛ or ゜ to the kana before it. Unicode, too, decomposes ガ into カ and the voiced mark (canonical decomposition).",
                },
                { chart: "voiced" },
                {
                    p: "The table’s kana are katakana, and it has no small kana (ッ ャ ュ ョ and the like). The translator sends hiragana as katakana and small kana as full-size ones, so がっこう reads back as ガツコウ.",
                },
                {
                    p: "Kanji, the full stop `。` and the opening bracket `「` are not in the table and show as `#`. Kanji have to be written as the kana they are read as.",
                },
                { h: "Japanese mixed with Latin letters" },
                {
                    p: "Appended Table 2 of the Rules gives, among the abbreviations for inland use only, ホレ (“本文”, the text) and ラタ (“和文通報の終了又は訂正”, the end of a Japanese message, or a correction), and says an abbreviation with a line over it is sent as one signal. Article 29 has a Japanese message end with ラタ.",
                },
                {
                    p: "So the translator puts ラタ `...-.` where the text turns from kana to Latin letters, and ホレ `-..---` where it turns back, and reading Morse it changes charts where it meets them. Unlike Korean’s, these are signals of the Rules; using them to change scripts within a text is the translator’s own way. It does not add ラタ at the end of a message.",
                },
                {
                    p: "The Rules as first promulgated in 1950 had an abbreviation of their own for changing between Japanese and European text, ツツ (「和欧文切替符号」). The Rules in force no longer have it, so the translator uses ラタ and ホレ, which they do have.",
                },
                {
                    p: "The figures, and the International punctuation marks whose signals are no kana’s (, : ? ' - @), need no change of chart. A punctuation mark that shares its signal with a kana or a mark is sent after ラタ: the International full stop `.-.-.-` is 、 in Japanese.",
                },
                {
                    p: "The “To Latin” and “To kana” keys, among the keys when “What the keys hold” is “Per character” or “Both”, put these signals in. The kana keys are laid out in the order of the syllabary (gojūon).",
                },
                { h: "Timing" },
                {
                    p: "The notes to Appended Table 1 set the same lengths as the International standard: a dash is three dots; the space between the parts of a signal is one dot, between signals three, between words seven.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Radio Station Operation Rules)",
                            by: "Radio Regulatory Commission Rule No. 17 of 1950 — e-Gov Law Search, Japan",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Article 12; Appended Table 1, “1 和文” and its notes; Appended Table 2, “2 (2) abbreviations for inland use only”, ホレ and ラタ; Article 29, paragraph 3",
                        },
                        {
                            title: "官報 号外第126号 (Official Gazette, extra no. 126, 30 November 1950)",
                            by: "Printing Bureau, Ministry of Finance — National Diet Library Digital Collections",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "The Rules as promulgated: the abbreviation ツツ, 「和欧文切替符号」, in Appended Table 2 (p. 42). The 和文 table of Appended Table 1 (pp. 32–33) is the same as today’s",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Unicode Consortium",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, decomposed as 30AB (カ) 3099 (voiced mark)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Chinese (Simplified)",
            summary: "Four-figure numbers — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "What it follows" },
                {
                    p: "A Chinese telegram sends Han characters as numbers. A codebook gives each character a number of four figures, and the four figures are sent in place of the character. No. 142 of the ITU Telegraph Regulations (Geneva, 1958) lets the text of a telegram originating in or destined for China be expressed wholly by groups of four figures taken from the official telegraph dictionary. The translator turns a Han character into the four figures of its number and sends them with the figure signals of the International standard (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "The numbers are those of 标准电码本 (修订本) (人民邮电出版社, 1983). The book has a number of four figures and one Han character in each cell. The cells hold simplified forms (电 7193, 报 1032), though some hold a form that is not simplified, such as 並 (0017). The translator’s table has 7,078 characters.",
                },
                {
                    p: "The four figures of a character are sent as a word of their own, a word’s gap before and after. 电报 is 7193 1032, which in Morse is the two words `--... .---- ----. ...--` and `.---- ----- ...-- ..---`.",
                },
                { h: "Where the numbers come from" },
                {
                    p: "The numbers are taken from the property kMainlandTelegraph of the Unicode Han Database (Unihan, Unicode 18.0). It is a Provisional property, not a normative part of the Unicode Standard. By Unicode’s description (UAX #38) its values come from a conversion table published in 1984, and in 2018 they were corrected against this book (Unicode document L2/18-096). The translator compared two pages of the book reproduced in that document (0000–0099 and 3200–3299) with its table, cell by cell, and found them the same. It did not compare the whole book.",
                },
                { h: "The codebook" },
                {
                    p: "This is the table the translator uses. It is folded a thousand numbers at a time; unfolded, each table of a hundred is a page of the book. A row’s three figures and the figure above a cell make the cell’s number.",
                },
                { codebook: true },
                { h: "What the translator decided" },
                {
                    list: [
                        "Reading back — a word of four figures and nothing more is read as the character the book has at that number, and stays figures where the book has none. A number of four figures written in the text is read as a character too, where the book has one at it: none of the documents the translator read has a signal that tells a number from a character’s number.",
                        "Spaces beside a Han character — read back, a Han character stands next to what is before and after it. A space written beside one does not come back.",
                        "Latin letters, figures and punctuation — sent in the International standard’s signals. 。 goes as a full stop, 、 as a comma, and 「」 『』 as quotation marks (the table below), and they are read back as the International marks.",
                        "Characters the book does not have — a Han character with no number is `#`. Simplified and traditional forms are not sent in place of one another. Where the text has characters this book lacks and the book of “繁體中文” reads more of the text, the “Morse code language” turns to it.",
                        "Text in Japanese or Korean — while the “Morse code language” is Japanese or Korean, and where the text has kana or Hangul, Han characters are not sent by these numbers: they are those languages’ characters as well.",
                        "The three-letter codes and the abbreviated figures — the book also gives each cell a code of three Latin letters, and nos. 125–126 of the ITU Telegraph Regulations (1958) allowed abbreviated figure signals in a telegram consisting solely of figures. The translator uses neither: a Han character goes by its number of four figures, and a figure by the signals in the table above.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Sources" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, no. 142 — groups of four figures in telegrams originating in or destined for China; Art. 16, nos. 124–126 — figures and the abbreviated figure signals",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — each character’s number",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "The description of kMainlandTelegraph — a Provisional property, derived from a conversion table of 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, Unicode Technical Committee document L2/18-096, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "The values corrected against the book, and images of its pages",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — catalogue record of the National Diet Library, Japan",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "The book’s record — who compiled it, its publisher and year",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Chinese (Traditional)",
            summary: "Four-figure numbers — 電碼新編, 1976",
            blocks: [
                { h: "What it follows" },
                {
                    p: "A Chinese telegram sends Han characters as numbers. A codebook gives each character a number of four figures, and the four figures are sent in place of the character. No. 142 of the ITU Telegraph Regulations (Geneva, 1958) lets the text of a telegram originating in or destined for China be expressed wholly by groups of four figures taken from the official telegraph dictionary. The translator turns a Han character into the four figures of its number and sends them with the figure signals of the International standard (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "The numbers are those of 電碼新編 (1976). That is how Unicode’s documents name the book; the translator could not establish its publisher. The book has a number of four figures and one Han character in each cell. The cells hold traditional forms (電 7193, 報 1032). The translator’s table has 9,026 characters.",
                },
                {
                    p: "The four figures of a character are sent as a word of their own, a word’s gap before and after. 電報 is 7193 1032, which in Morse is the two words `--... .---- ----. ...--` and `.---- ----- ...-- ..---`.",
                },
                { h: "Where the numbers come from" },
                {
                    p: "The numbers are taken from the property kTaiwanTelegraph of the Unicode Han Database (Unihan, Unicode 18.0). It is a Provisional property, not a normative part of the Unicode Standard. By Unicode’s description (UAX #38) its values come from a conversion table published in 1984, and in 2018 they were corrected against this book (Unicode document L2/18-289). The translator compared two pages of the book reproduced in that document (0000–0099 and 3900–3999) with its table, cell by cell, and found them the same. It did not compare the whole book.",
                },
                { h: "The codebook" },
                {
                    p: "This is the table the translator uses. It is folded a thousand numbers at a time; unfolded, each table of a hundred is a page of the book. A row’s three figures and the figure above a cell make the cell’s number.",
                },
                { codebook: true },
                { h: "What the translator decided" },
                {
                    list: [
                        "Reading back — a word of four figures and nothing more is read as the character the book has at that number, and stays figures where the book has none. A number of four figures written in the text is read as a character too, where the book has one at it: none of the documents the translator read has a signal that tells a number from a character’s number.",
                        "Spaces beside a Han character — read back, a Han character stands next to what is before and after it. A space written beside one does not come back.",
                        "Latin letters, figures and punctuation — sent in the International standard’s signals. 。 goes as a full stop, 、 as a comma, and 「」 『』 as quotation marks (the table below), and they are read back as the International marks.",
                        "The book’s forms and today’s — in 61 cells the form the book printed is not the one written today (爲 3634, 説 6141, 戸 2073 and others). Those cells are read as today’s form (為, 說, 戶), and the book’s form is sent by the same number. Today’s form is the character the CNS 11643 mapping tables have at the cell. The cells 0066 and 2210 hold another form of a character that has a cell of its own (况 0400, 拼 2178): they are read as that character, which is sent as 0400 and 2178.",
                        "Characters the book does not have — a Han character with no number is `#`. Simplified and traditional forms are not sent in place of one another. Where the text has characters this book lacks and the book of “简体中文” reads more of the text, the “Morse code language” turns to it.",
                        "Text in Japanese or Korean — while the “Morse code language” is Japanese or Korean, and where the text has kana or Hangul, Han characters are not sent by these numbers: they are those languages’ characters as well.",
                        "The three-letter codes and the abbreviated figures — the book also gives each cell a code of three Latin letters, and nos. 125–126 of the ITU Telegraph Regulations (1958) allowed abbreviated figure signals in a telegram consisting solely of figures. The translator uses neither: a Han character goes by its number of four figures, and a figure by the signals in the table above.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Sources" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, no. 142 — groups of four figures in telegrams originating in or destined for China; Art. 16, nos. 124–126 — figures and the abbreviated figure signals",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — each character’s number",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "The description of kTaiwanTelegraph — a Provisional property, derived from a conversion table of 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, Unicode Technical Committee document L2/18-289, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "The values corrected against the book, and images of its pages",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Ministry of Digital Affairs), 2026 — open data under the Open Government Data License, version 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "The forms written today at the cells 0000–7902 — 61 cells are read as these forms",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Russian",
            summary: "USSR civil aviation guide (1974), Appendix 4",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The Cyrillic signals follow Appendix 4, “Signals of the International Morse code”, of the guide to international aeronautical telecommunication (Методические указания по вопросам международной авиационной электросвязи) that the USSR Ministry of Civil Aviation approved in 1973 and published in 1974. Its table writes each Russian letter beside the Latin letter with the same signal, and gives signals to 31 Russian letters.",
                },
                {
                    p: "The Russian signals were brought into line with the Latin ones by an imperial order of 21 June 1856. It had the table of telegraph signs replaced from 1 September of that year by a new one, in which, it says, the Russian letters that are the same as Latin ones are shown by the same signs as far as possible. The thirty letters that table and the guide’s both have carry the same signals. In the table of 1856 `..-..` belongs to Ѣ, and there is no Э.",
                },
                { chart: "letters" },
                {
                    p: "We found no table of the Cyrillic signals in Russia’s laws in force. The rules of radiosport of Russia’s Ministry of Sport (2022) define Morse code as dots and dashes following ITU-R M.1677-1, and let radiograms be written in Latin or Cyrillic letters, but give no table for Cyrillic. So the letters follow the guide’s table.",
                },
                {
                    p: "The Russian letters’ signals are the Latin letters’ signals. `.--` is W in the International code and В in Russian. So when Morse is turned back into text, choose the language to read it in under “Morse code language”.",
                },
                { h: "Letters not in the table — Ё and Ъ" },
                {
                    p: "The guide’s table has no Ё and no Ъ. The translator sends Ё with the signal of Е, and reading it back writes Е. This is the translator’s own choice.",
                },
                {
                    p: "The table of 1856 has no Ъ either. A Soviet Navy textbook from the armed forces’ publishing house, “Наблюдение и связь на военном корабле” (observation and communication on a warship, 1949), and the US War Department’s manual TM 11-459 (1943) both write Ъ as `.--.-.` in their tables of Russian Morse, and the translator follows them. That signal is @ in the International code, so in Russian @ is sent after a change of chart.",
                },
                { h: "Figures and punctuation" },
                {
                    p: "The figures are the International ones. The guide’s table writes the full stop as `......`, the comma as `.-.-.-`, the exclamation mark as `--..--`, brackets as `-.--.-` and the semicolon as `-.-.-.`, and marks these five “used only in the USSR”. That comma is the International full stop, and that exclamation mark the International comma.",
                },
                {
                    p: "The translator sends punctuation as the International standard (ITU-R M.1677-1) has it, because today’s rules of radiosport define Morse code by that standard. So `.-.-.-` is a full stop in Russian too.",
                },
                { h: "Russian mixed with Latin letters" },
                {
                    p: "None of the documents we read has a signal for changing between Russian and Latin letters within one message. The translator does as it does for Korean: it puts `-.-.-` where the text turns between Cyrillic and Latin letters, and reading Morse it changes charts at that signal. It is the starting signal of the International standard and no letter of either chart. This is the translator’s own way. Figures and punctuation need no change of chart.",
                },
                {
                    p: "The “To Latin” and “To Cyrillic” keys, among the keys when “What the keys hold” is “Per character” or “Both”, put this signal in. The Russian letter keys are laid out as on a Russian keyboard (ЙЦУКЕН).",
                },
                { h: "Timing" },
                {
                    p: "Rule 18.1.2.4 of the rules of radiosport sets the same lengths as the International standard: dots and dashes are 1 to 3; the space within a signal is one dot, between signals three, between words seven.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "USSR Ministry of Civil Aviation, 1974 — scan on the Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Appendix 4, “Сигналы международного кода Морзе” (p. 94) — 31 Russian letters, and the punctuation “used only in the USSR”",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Complete Collection of Laws of the Russian Empire, 2nd series, vol. 31, part 1)",
                            by: "Russian Empire, 1856 — electronic library of the State Public Historical Library of Russia",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "No. 30631 of 21 June 1856, “О введении в Русской телеграфной азбуке единообразных знаков с иностранною” (p. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (the same volume, part 2)",
                            by: "Russian Empire, 1856 — electronic library of the State Public Historical Library of Russia",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "The table to No. 30631, “Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук” (p. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Rules of radiosport)",
                            by: "Order of the Ministry of Sport of Russia No. 230 of 28 March 2022",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, Morse code defined; 18.1.2.4, timing; 18.2.4.29, radiograms in Cyrillic",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "US War Department, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Appendix VII, 2 “Russian Morse characters” (p. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (3rd ed.)",
                            by: "S. N. Arkhipov — Military Publishing House of the USSR Ministry of the Armed Forces, 1949 — scan on the Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Appendix II, “Азбука Морзе” (p. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Arabic",
            summary: "US War Department manual TM 11-459 (1943)",
            blocks: [
                { h: "What it follows" },
                {
                    p: "We found no table of Arabic Morse in the laws, regulations or standards of Arab states, or in the documents of the International Telecommunication Union (ITU). ITU-R M.1677-1 has Latin letters only, in its Arabic edition too. So the Arabic signals follow Appendix VII, 3 “Arabic Morse characters”, of the manual TM 11-459, “Instructions for Learning International Morse Characters”, which the US War Department published in 1943.",
                },
                {
                    p: "That table is the same drawing, down to the shapes of its hand-drawn letters, as the one in W. H. Worrell’s article “The Arabic Telegraphic Alphabet” in QST, the journal of the American Radio Relay League (ARRL), January 1943 — two prints of one table, not two tables that confirm each other. The article says the table came from the telegrapher of a telegraph office in Upper Egypt in the spring of 1936. It is not a table checked against a document of an Arab state.",
                },
                {
                    p: "Apart from that table, an article by the linguist A. N. Tucker in the journal Bantu Studies, March 1936, gives the signals of eight letters — ا ء ي خ ط ث ص ض — as an example of “the system for transmitting Arabic in Egypt and the Sudan”. All eight are the same as in this table. It is an article in a scholarly journal, not a regulation or a manual.",
                },
                { chart: "letters" },
                {
                    p: "The table gives signals to the 28 Arabic letters and the hamza ء. All but ز `---.`, ش `----` and ع `.-.-` share their signals with International letters. `.-` is A in the International code and ا in Arabic. So when Morse is turned back into text, choose the language to read it in under “Morse code language”.",
                },
                { p: "The table prints the letter for y, ī as ى. The translator writes it ي." },
                {
                    p: "In the cell of `...-` both prints draw the letter as ص, without a dot, with ḍ in Latin letters beside it. QST corrected this in March 1943: the letter should have a dot over it, lost somewhere on the way to the press. The manual prints that dot over the d beside the letter, not over the Arabic letter. So the translator writes this cell ض — as Tucker’s article does for `...-`.",
                },
                { h: "Letters not in the table" },
                {
                    p: "The table has no ة, no letters carrying a hamza (أ إ آ ؤ ئ), and no final ى. The translator sends each as the letter it is written on: ة as ه, أ إ آ as ا, ؤ as و, ئ and ى as ي. Reading back writes that letter. This is the translator’s own choice.",
                },
                { chart: "sentAs" },
                {
                    p: "Short vowel marks (ـَ ـُ ـِ and the like) and the stretching ـ are not sent. The QST article says the short vowels, though needed for the sense, are left out because a reader of the language supplies them from the context.",
                },
                { h: "Figures and punctuation" },
                {
                    p: "Neither document covers figures or punctuation. The translator sends them as the International standard (ITU-R M.1677-1) has them. The Arabic-Indic figures (٠ … ٩) are sent with the signals of 0 … 9 and read back as 0 … 9. The Arabic comma ، and question mark ؟ are sent as the International comma and question mark, and read back as , and ?. ؛, which the International code lacks, shows as `#`. This is the translator’s own choice.",
                },
                { chart: "figures" },
                { h: "Arabic mixed with Latin letters" },
                {
                    p: "Neither document has a signal for changing between Arabic and Latin letters within one message. The QST article says telegrams in Arabic are sent in the Arabic code and telegrams in European languages in the International code: one code per telegram.",
                },
                {
                    p: "The translator does as it does for Korean and Russian: it puts `-.-.-` where the text turns between Arabic and Latin letters, and reading Morse it changes charts at that signal. It is the starting signal of the International standard and no letter of either chart. This is the translator’s own way. Figures and punctuation need no change of chart.",
                },
                {
                    p: "The “To Latin” and “To Arabic” keys, among the keys when “What the keys hold” is “Per character” or “Both”, put this signal in. The Arabic letter keys are laid out as on an Arabic keyboard.",
                },
                { h: "Timing" },
                {
                    p: "Neither document sets separate lengths for Arabic. The translator uses the International standard’s.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "US War Department, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Appendix VII, 3 “Arabic Morse characters” (p. 72)",
                        },
                        {
                            title: "QST, January 1943",
                            by: "American Radio Relay League (ARRL) — scan on the Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, “The Arabic Telegraphic Alphabet” (p. 34), and the note on the author on p. 16 — where the table came from, the short vowels, telegrams in Arabic and in European languages",
                        },
                        {
                            title: "QST, March 1943",
                            by: "American Radio Relay League (ARRL) — scan on the Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "“Feed Back” (p. 90) — the dot missing over the letter for ḍ in January’s chart",
                        },
                        {
                            title: "Bantu Studies, vol. 10, no. 1 (March 1936)",
                            by: "A. N. Tucker, “African Alphabets and the Telegraph Problem” — an article in a scholarly journal, scan on the Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "pp. 67–68 — eight letters of the system for transmitting Arabic in Egypt and the Sudan",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "International Telecommunication Union (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Latin letters, figures and punctuation only, its Arabic edition included",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Thai",
            summary: "Royal Thai Navy, handbook of naval communication procedures (2012)",
            blocks: [
                { h: "What it follows" },
                {
                    p: "We found no table of Thai Morse in Thailand’s laws or in the documents of its telecommunications regulator (NBTC). So the Thai signals follow 203.2, “สัญญาณมอร์สไทย” (Thai Morse), of the handbook “หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี” (naval communication procedures), which the Royal Thai Navy’s Naval Communications and Information Technology Department published in 2012. The department writes that Thai Morse has been in official use since 1 November 1912. We did not find the table first published then.",
                },
                {
                    p: "The same table is printed in a textbook of the Royal Thai Air Force’s Directorate of Communications and Electronics, “ตำราวิชาปฏิบัติการสื่อสาร” (communication practice, 2024), and in volume 7 of “สารานุกรมไทยสำหรับเยาวชนฯ”, the Thai Junior Encyclopedia made by royal command. The three agree on every consonant and vowel. They differ in a few cells of the tone marks and signs. The translator follows the Navy’s handbook, and in a cell where the other two both print something else it follows those two. Each such cell is noted below.",
                },
                { chart: "consonants" },
                {
                    p: "The table puts consonants of one sound, such as ค and ฆ, in one cell with one signal: ค ฆ are `-.-`, ส ศ ษ are `...`. Reading back writes the first letter of the cell: ฆ comes back as ค, ศ and ษ as ส. Writing the first letter is the translator’s own choice.",
                },
                {
                    p: "Many Thai signals are International letters’ signals too. `--.` is G in the International code and ก in Thai. So when Morse is turned back into text, choose the language to read it in under “Morse code language”.",
                },
                { h: "Vowels, tone marks and signs" },
                {
                    p: "The table gives a signal to each vowel sign, tone mark and other sign too. It does not say in which order the signs of one syllable are sent. The translator sends them in the order they are written: ที่ as ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ and ไ share a cell and `.-..-`. Reading back writes ใ." },
                { chart: "tones" },
                {
                    p: "The table gives ั้ (ไม้ทั้ง, the two marks of ทั้ง) a signal of its own, `.---.`, so the translator sends ั followed by ้ as that one signal. The Air Force’s textbook prints this cell as `.----`, which is its own figure 1. The encyclopedia’s table agrees with the Navy’s handbook.",
                },
                {
                    p: "The Navy’s handbook gives ็ (ไม้ไต่คู้) the signal of แ, `.-.-`. The Air Force’s textbook gives it `---..`, and a note under the encyclopedia’s table says that ไม้ตรี uses the figure 7 and ไม้ไต่คู้ the figure 8; `---..` is the signal of the figure 8. The handbook also misprints F as `-.` and U as `--.-` in the International table of the same section. So the translator takes this cell for a misprint as well and sends ็ as `---..`.",
                },
                {
                    p: "๊ has `--...`, the signal of the figure 7, and ็ has `---..`, the signal of the figure 8. ๊ comes only right after a consonant or a vowel sign above or below one, and ็ only right after a consonant. The translator reads `--...` there as ๊ and `---..` there as ็, and reads them anywhere else as 7 and 8. A figure 7 or 8 in such a place is sent after a change to Latin letters. Telling them apart this way is the translator’s own choice.",
                },
                { chart: "signs" },
                {
                    p: "ฯลฯ also has a signal of its own and is sent as one. The Navy’s handbook gives ๆ `-.---` and ฯลฯ `---.-`; the Air Force’s textbook has them the other way round. The encyclopedia’s table gives ๆ `---.-`, as the Air Force’s textbook does, so the translator sends ๆ as `---.-` and ฯลฯ as `-.---`. The inverted commas are a sign of the table, with the same signal as the International ones.",
                },
                { h: "Letters not in the table" },
                {
                    p: "The table lacks ฃ and ฅ, which are no longer written, and the ๅ of ฤๅ. The translator sends them as the letters of the same sound: ฃ as ข, ฅ as ค, ๅ as า. This is the translator’s own choice.",
                },
                { chart: "sentAs" },
                {
                    p: "The table puts ฤ, ฤา, ฦ and ฦา in one cell with one signal, `.-.--`. Sent as that one signal, ฤา would read back as ฤ, so the translator sends ฤา as ฤ and า. ฦ comes back as ฤ. Signs for writing Pali and Sanskrit, such as ฺ and ํ, and ฿ are not in the table and show as `#`.",
                },
                { h: "Figures and punctuation" },
                {
                    p: "The handbook says figures are the International ones (2.5). Thai figures (๐ … ๙) are sent with the signals of 0 … 9 and read back as 0 … 9. This is the translator’s own choice.",
                },
                { chart: "figures" },
                {
                    p: "Other punctuation is the International standard’s (ITU-R M.1677-1). / ( = +, whose signals are Thai letters’ or signs’, are sent after a change to Latin letters.",
                },
                { h: "Thai mixed with Latin letters" },
                {
                    p: "Section 2.7 of the handbook, “sending a message of mixed languages”, has “EG EG” sent before text in Latin letters and “ท ท” before text in Thai, and no “ท ท” before the first letter of a message that begins in Thai. The translator uses these signals: it puts them where the text turns between Thai and Latin letters, and reading Morse it changes charts at them. “EG EG” is read as a signal only while Thai is read, and “ท ท” only while the International code is read; on the other side they are letters. Figures, and punctuation whose signals no Thai letter has, need no change of chart.",
                },
                {
                    p: "The handbook keeps this to message texts, and to the Royal Thai Navy’s own communications. Using it for any text is the translator’s own choice. The handbook does not set the gap between the two groups of “EG EG” or “ท ท”; the translator sends them a letter’s gap apart: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "The “To Latin” and “To Thai” keys, among the keys when “What the keys hold” is “Per character” or “Both”, put these signals in. The Thai keys have the consonants in the order ก … ฮ, and the vowel signs, tone marks and signs under them: a Thai keyboard scatters the consonants over two layers.",
                },
                { h: "Timing and spaces" },
                {
                    p: "The handbook says it does not set the lengths and gaps of Thai Morse (2.8.1). The translator uses the International standard’s.",
                },
                {
                    p: "Where words or sentences must be set apart, the handbook has the space sign `.--.--` sent (2.8.2). The translator sends a space between Thai words as this sign, and reading Morse it reads both this sign and a word gap as a space. The ␣ key, among the keys when “What the keys hold” is “Per character” or “Both”, puts this sign in.",
                },
                {
                    p: "The Air Force’s textbook prints the space sign as `.-..--`, one element apart from the Navy’s. We found no third document to settle which is right. The translator sends the Navy’s, and reading Morse it reads both as a space.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Royal Thai Navy, Naval Communications and Information Technology Department, 2012 — the Navy’s Fleet Training Command site",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (pp. 39–42): the table, figures, mixed messages, timing, the space sign",
                        },
                        {
                            title: "ยุคแรก (The first era)",
                            by: "Royal Thai Navy, Naval Communications and Information Technology Department",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Thai Morse in official use since 1 November 1912 (B.E. 2455)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Royal Thai Air Force, Directorate of Communications and Electronics, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "“ประมวลสัญญาณมอร์สไทย” (pp. 27–29): the signals of ็, ั้, ๆ, ฯลฯ and the space sign",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Thai Junior Encyclopedia Foundation — an encyclopedia made by royal command, not a regulation or a manual",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "“โทรคมนาคม (ภาคแรก)”, p. 269: the table “รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455” and its note — the signals of ั้ and ๆ, and ไม้ไต่คู้ as the figure 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "International Telecommunication Union (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Figures and punctuation",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Spanish",
            summary: "ITU Telegraph Regulations (1958), no. 131",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signals of the Spanish letters that the International standard (ITU-R M.1677-1) lacks — Á, Ñ, Ü and CH — follow no. 131 of the Telegraph Regulations of the International Telecommunication Union (ITU) (Geneva, 1958). É and the other letters, the figures, punctuation and timing are the International standard’s. We found no table of Morse letters in Spain’s laws.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Of these, the translator puts the Spanish letters Á, Ñ, Ü and CH in the Spanish table. No. 131 gives á and å one signal; read in Spanish, `.--.-` is Á.",
                },
                CH,
                { h: "Letters not in the table" },
                {
                    p: "Í, Ó and Ú have no signal; they are sent as I, O and U, without their marks, and read back as those.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ and ¡ are not sent: no table has them, and the ? or ! at the end of the sentence says the same. This is the translator’s own choice. The ! itself, which the International standard does not have, shows as `#` in the Morse box.",
                },
                { h: "Sources" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "French",
            summary: "Polish Ministry of Military Affairs, instruction on Morse (1928), French alphabet",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signals of the French letters that the International standard (ITU-R M.1677-1) lacks, À and Ç, follow § 6 of “Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a” (Instruction for training in sending and receiving Morse signs, Łącz. 59), which the Polish Ministry of Military Affairs published in 1928. Its table sets the Polish, French, German and Russian alphabets side by side; the column “French alphabet” (Alfabet francuski) has à and â `.--.-`, ç `-.-..`, ch `----`, and é, è and ê `..-..`.",
                },
                {
                    p: "We found no document of the French State that gives À and Ç signals, so the translator uses another government’s. Two manuals from the French military publisher Charles-Lavauzelle give the same signals: “Manuel du gradé du génie” (1931) has ç `-.-..` and, on one line, é è ê `..-..`; “Manuel du personnel des transmissions des corps de troupe” by Captains Robert and Dain (1935) has à `.--.-`, ç `-.-..` and é `..-..`. Neither was issued by the French Ministry of War. We found no signal regulations of the French Army that can be read.",
                },
                {
                    p: "These are the signals the French Army used between the two world wars, not a table checked against a rule in force. The rules for telegrams do not have them: the tables of letters of the international Telegraph Regulations (1928, 1958) have no à and no ç.",
                },
                { chart: "letters" },
                {
                    p: "The instruction puts à and â in one cell, and é, è and ê in one. The translator sends Â with the signal of À, and È and Ê with the signal of É, and reads them back as the first letter of the cell, À and É: TRÈS comes back as TRÉS. Reading back the first letter is the translator’s own choice.",
                },
                {
                    p: "Ü `..--` is not in the instruction’s French column. It is one of the letters that no. 131 of the ITU Telegraph Regulations (Geneva, 1958) lets be used “in relations between countries which accept them”, and both French manuals have it. French writes it, so it is in the table. The manuals’ ä and ö are not French letters, and are left out.",
                },
                {
                    p: "The signal of À, `.--.-`, is that of the ITU’s optional Á and Å, and the signal of Ç, `-.-..`, is that of Polish Ć. So when Morse is turned back into text, choose the language to read it in under “Morse code language”. The figures, punctuation and timing are the International standard’s (ITU-R M.1677-1). Some of the manuals’ punctuation is not today’s standard — the full stop is `......` — and is not used.",
                },
                CH,
                { h: "Letters not in the table" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û and Ÿ have no signal; they are sent without their marks, and Œ as OE, and read back as those letters.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Polish Ministry of Military Affairs (Ministerstwo Spraw Wojskowych), Warsaw, 1928 — approved for official use by the Second Deputy Minister, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 “Znaki Morse'a wg. kolejności alfabetycznej” (pp. 6–7) — the column “Alfabet francuski”",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — a manual from a French military publisher, scan on the Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "“Suppléments. I. Signaux Morse. 1° Alphabet Morse” (p. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert and Capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — a manual from a French military publisher, scan on the Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "“1re partie. Étude du Morse. 4° Lettres avec accent ou signe” (p. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Portuguese",
            summary: "ITU Telegraph Regulations (1958), no. 131",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signal of the Portuguese letter that the International standard (ITU-R M.1677-1) lacks, Á, follows no. 131 of the ITU Telegraph Regulations (Geneva, 1958). Portugal published these regulations in Portuguese by Decree No. 43:367 of 1960, with the same table in its no. 131. É and the other letters, the figures, punctuation and timing are the International standard’s.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Of these, the translator puts the Portuguese letter Á in the Portuguese table. No. 131 gives á and å one signal; read in Portuguese, `.--.-` is Á.",
                },
                { h: "Letters not in the table" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ and Ú have no signal; they are sent without their marks, and read back as those letters. We found no signals for them in the laws in force in Portugal or Brazil.",
                },
                { chart: "sentAs" },
                {
                    p: "Brazil’s telegraph regulations of 1901 (Decree No. 4,053, Art. 138) gave, under the letters of the International code, two more “in the inland service”: ç `-.-..` and ão `..-.-`. Later regulations do not have them. The postal and telecommunication regulations of 1951 (Decree No. 29,151, Art. 161; revoked in 1979) list the letters of a telegram as A to Z, and have the accents of letters left out where the apparatus cannot reproduce them. Portugal’s telegraph regulations of 1922 (Decree No. 8,069, Art. 195) allow only the signals authorised for the international service, and no substitution or change of them. So the translator leaves the signals of 1901 out, and sends Ç as C and Ã as A.",
                },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Portuguese Ministry of Communications, Diário do Governo, 30 November 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "No. 131 (p. 2628) — letters and signals between countries which accept them",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Decree of the President of Brazil — the Federal Senate’s legislation portal. The table was read on the scan of “Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901”, part II, p. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Art. 138 — the signals of the Morse apparatus; “No serviço interior tem mais”, ç and ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Portuguese Ministry of Commerce and Communications, Diário do Govêrno, series I, No. 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Art. 195 (p. 280) — only the signals authorised for the international service, with no substitution or change",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "German",
            summary: "ITU Telegraph Regulations (1958), no. 131",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signals of the German letters that the International standard (ITU-R M.1677-1) lacks — Ä, Ö, Ü and CH — follow no. 131 of the ITU Telegraph Regulations (Geneva, 1958). The other letters, the figures, punctuation and timing are the International standard’s. We found no table of Morse letters in Germany’s laws.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Of these, the translator puts the German letters Ä, Ö, Ü and CH in the German table. Æ and Ø are sent with the signals of Ä and Ö, which no. 131 gives them, and read back as Ä and Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "None of the Morse documents we read has a signal for ß. The official rules of German spelling (“Amtliches Regelwerk der deutschen Rechtschreibung”, 2024), § 25 E2, say: where ß is not available, write ss. The translator follows this, sending ß as two s and reading it back as SS. That SS may be written in capitals is in E3 of the same rules.",
                },
                { chart: "sentAs" },
                { h: "Letters not in the table" },
                { p: "Letters with marks that the German table lacks, such as Á and Ñ, are sent without their marks." },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Council for German Orthography (Rat für deutsche Rechtschreibung) — the copy of Lower Saxony’s Ministry of Education",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss where ß is not available; E3, SS in capitals",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Polish",
            summary: "Polish Ministry of Posts and Telegraphs, order of 1919",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signals of the Polish letters Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż and Ź follow the order of the Polish Ministry of Posts and Telegraphs of 12 September 1919, “Supplement to the telegraph alphabet for Morse instruments” (No. 22515/265/VIII). Finding that the Morse alphabet of the international telegraph regulations lacked these nine Polish letters, which garbled the words of telegrams, the order had their signals used in inland telegrams. Polish telegrams abroad were still to be sent in the international alphabet.",
                },
                { chart: "letters" },
                {
                    p: "W. Jasiński’s telegraphy handbook, published by the Directorate of Posts and Telegraphs in Warsaw around 1929, cites the order and prints a “Polish-Latin alphabet of Morse telegraph signs (37)”: the International letters, these nine, and CH and Ü, with Ą and Ä, Ę and É, Ó and Ö each written in one place. The translator’s Polish table follows these 37: Ä, É and Ö are sent with the signals of Ą, Ę and Ó, and read back as Ą, Ę and Ó.",
                },
                {
                    p: "The signals of Ą, Ń and Ó are those of the ITU’s optional letters Ä, Ñ and Ö, and that of Ę is the International É’s. Ć, Ł, Ś, Ż and Ź have signals no other table has. So when Morse is turned back into text, choose the language to read it in under “Morse code language”. The figures, punctuation and timing are the International standard’s (ITU-R M.1677-1).",
                },
                CH,
                { h: "Letters not in the table" },
                {
                    p: "Every Polish letter has a signal. Letters of other languages with marks that the Polish table lacks, such as Á and Ñ, are sent without their marks.",
                },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Polish Ministry of Posts and Telegraphs, 12 September 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 No. 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Item 4 (p. 7) — the nine letters’ signals, for inland traffic",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Directorate of Posts and Telegraphs in Warsaw, around 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "p. 7, the order of 1919; p. 9, “Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)”",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Dutch",
            summary: "ITU Telegraph Regulations (1958), no. 131",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signals of the Dutch letters that the International standard (ITU-R M.1677-1) lacks — Ä, Ö and Ü — follow no. 131 of the ITU Telegraph Regulations (Geneva, 1958). The Netherlands published these regulations in the French original and a Dutch translation in its Treaty Series (Tractatenblad) 1959 No. 190, with the same table in no. 131. É and the other letters, the figures, punctuation and timing are the International standard’s.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Of these, the translator puts Ä, Ö and Ü in the Dutch table. Æ and Ø are sent with the signals of Ä and Ö, which no. 131 gives them, and read back as Ä and Ö.",
                },
                { h: "Letters not in the table" },
                {
                    p: "Ë and Ï have no signal; they are sent as E and I, without their marks, and read back as those. So are other accented letters, such as È and Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Kingdom of the Netherlands, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "No. 131 (p. 211) — the French original and the Dutch translation",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Swedish",
            summary: "ITU Telegraph Regulations (1958), no. 131",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signals of the Swedish letters Å, Ä and Ö follow no. 131 of the ITU Telegraph Regulations (Geneva, 1958). É and the other letters, the figures, punctuation and timing are the International standard’s (ITU-R M.1677-1). We found no table of Morse letters in Sweden’s laws.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Of these, the translator puts Å, Ä and Ö in the Swedish table. No. 131 gives á and å one signal; read in Swedish, `.--.-` is Å. Æ and Ø are sent with the signals of Ä and Ö, which no. 131 gives them, and read back as Ä and Ö.",
                },
                { h: "Letters not in the table" },
                {
                    p: "Every Swedish letter has a signal. Letters with marks that the Swedish table lacks, such as Á and Ü, are sent without their marks.",
                },
                PLAIN,
                { h: "Sources" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Turkish",
            summary: "ITU Telegraph Regulations (1958), no. 131; Turkish Ministry of National Education module (2012)",
            blocks: [
                { h: "What it follows" },
                {
                    p: "The signals of the Turkish letters Ö and Ü follow no. 131 of the ITU Telegraph Regulations (Geneva, 1958). Türkiye published these regulations in its official gazette (Resmî Gazete) No. 12163 of 29 November 1965, in Turkish beside the French text, with the same table in its no. 131. The other letters, the figures, punctuation and timing are the International standard’s (ITU-R M.1677-1).",
                },
                {
                    p: "The signal of Ş, `----`, follows “Mors Kodlu Haberleşme” (Communication in Morse code, 2012), a module for vocational schools from Türkiye’s Ministry of National Education (MEB). The module says countries added letters of their own alphabets to the Morse alphabet for their local traffic, and that in Türkiye letters such as Ş, Ö and Ü were added. The table in its figure 1.2 has Ş `----`, Ö `---.` and Ü `..--`. The Ministry’s “Haberleşme Teknikleri” (Communication techniques, 2015) has the same figure. The figure does not say where its table is from. We found no signal for Ş in Türkiye’s laws or its official gazette.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Of these, the translator puts Ö and Ü in the Turkish table. Ø is sent with the signal of Ö, which no. 131 gives it, and read back as Ö.",
                },
                {
                    p: "`----` is the signal of CH in no. 131, and the table in Türkiye’s gazette has it as ch. Turkish does not write ch. Read in Turkish, `----` is Ş.",
                },
                { h: "Letters not in the table" },
                {
                    p: "Ç and Ğ have no signal; they are sent as C and G, without their marks, and read back as those. The Ministry’s table has no line for Ç, Ğ or İ either. The dotless ı is sent with the signal of I, `..`. In Turkish the capital of ı is I and the capital of i is İ; both are sent as `..` and read back as I. This is the translator’s own choice.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Official gazette of Türkiye — the decree (Kararname) approving the Telegraph and Telephone Regulations annexed to the International Telecommunication Convention",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "No. 131 (p. 11) — letters and signals between countries which accept them, in Turkish beside the French text",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Turkish Ministry of National Education (Millî Eğitim Bakanlığı), Ankara, 2012 — a module for vocational schools",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "p. 5, “ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; p. 6, figure 1.2 “Mors alfabesi”",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Turkish Ministry of National Education (Millî Eğitim Bakanlığı), Ankara, 2015 — a module for vocational schools",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Figure 2.2 “Mors alfabesi” — the same table",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Vietnamese",
            summary: "Telegraphic spelling — Decree No. 44-CP (1961) of Vietnam’s Government Council, Article 30",
            blocks: [
                { h: "What it follows" },
                {
                    p: "We found no document that sets a Morse table for Vietnamese. Vietnam’s telegraph regulations had a telegram that does not write its marks spell the letters with marks and the tone marks out in the letters A to Z. The translator calls that way of writing the telegraphic spelling. It writes Vietnamese letters out in the telegraphic spelling and sends them with the signals of the International standard (ITU-R M.1677-1). The letters, figures, punctuation and timing are the International standard’s.",
                },
                {
                    p: "The spelling is that of Article 30 of the regulations on operating and using the telegraph and the telephone, issued by Decree No. 44-CP of 24 April 1961 of Vietnam’s Government Council (Hội đồng Chính phủ). The article has a telegram written in Vietnamese carry its marks clearly, or else use the letters below in place of the marks.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Since đ is written D, a d with no mark is written Z. Ư is W and ơ is OW, but the two together, ươ, are WO. So Việt Nam goes as VIEETJ NAM, Đức as DWCS, du lịch as ZU LICHJ and người as NGWOIF.",
                },
                { h: "The regulations today" },
                {
                    p: "These regulations were replaced by those of Decree No. 94-CP (1973). Article 32 of the new ones says only that a telegram in Vietnamese must be marked or use letters in place of the marks, and does not give the letters. The translator read both decrees as a private legal database transcribes them; we did not find an image of the gazette. Nor did we find a rule in force that sets this spelling: it is how text was sent in the days of the telegraph, not a rule in force.",
                },
                { h: "What the translator decided" },
                {
                    p: "What the regulations do not say, the translator decided.",
                },
                {
                    list: [
                        "Where a tone mark’s letter goes — the regulations say only that a letter stands in place of a tone mark, not where the letter is put. The translator puts it at the end of the word: the word’s letters stay in the order they are written, and the tone’s letter comes after them (Hoàng as HOANGF). In words joined by hyphens it goes at the end of each part (Tổng-chủ-giáo as TOONGR-CHUR-GIAOS).",
                        "Text with words of another language — the regulations speak of a telegram written in Vietnamese, and do not say what is done with words of another language. Where a text has no Vietnamese mark at all, the translator takes it that there is nothing to write out and sends it as written, its d as D (radio as RADIO). Where it has even one, the translator takes the text as Vietnamese and sends every d as Z, in a word of another language too (đài radio as DAIF RAZIO).",
                        "All text that goes into Morse — the regulations are about telegrams. Using their spelling for all text that goes into Morse is the translator’s own choice.",
                    ],
                },
                {
                    p: "Morse is read back as the letters of the spelling: `...- .. . . - .---` is VIEETJ. We found no document that sets rules for turning the spelling back into letters with marks. Whether OO is Ô or two letters O, and whether an S at the end of a word is a tone or a letter, can be told only by knowing the word, so the translator does not turn it back.",
                },
                {
                    p: "Letters are written out in the telegraphic spelling when the “Morse code language” is Vietnamese. Read in another language, Vietnamese letters go without their marks (Việt as VIET). In Vietnamese, É is E with the tone sắc, so it goes as E and an S at the end of the word, not as the International standard’s É `..-..`. A letter with a mark that Vietnamese does not write (Ñ, Ü) is sent without the mark.",
                },
                {
                    p: "The translator takes a run of Latin letters as one word. Where words are not written apart and one has two tone marks, both letters go at its end, in order (Hànội as HANOOIFJ).",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Government Council (Hội đồng Chính phủ) of the Democratic Republic of Vietnam; replaced in 1973 — as transcribed by the private legal database caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Article 30 of the regulations — the letters used in place of the marks",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Government Council (Hội đồng Chính phủ) of the Democratic Republic of Vietnam — as transcribed by the private legal database caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Article 2 — replaces the regulations of 1961; Article 32 of the telegraph regulations, “phải đánh dấu hoặc dùng chữ cái thay dấu”",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Letters",
        figures: "Figures",
        marks: "Punctuation marks and signs",
        signals: "Signals",
        consonants: "Consonants",
        vowels: "Vowels",
        joined: "Letters sent as the letters they combine",
        kana: "Kana",
        voiced: "Kana sent with ゛ or ゜",
        sentAs: "Letters not in the table, sent as another",
        tones: "Tone marks",
        signs: "Signs",
    },
    signals: {
        understood: "Understood",
        error: "Error",
        invitationToTransmit: "Invitation to transmit",
        wait: "Wait",
        endOfWork: "End of work",
        starting: "Starting signal",
    },
    code: "Signal",
    sameAs: "In the International code",
    madeOf: "Sent as",
};
