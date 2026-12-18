import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "Nr. 131 des Telegrafenreglements der ITU (Genf, 1958) lässt diese Buchstaben und Signale „im Verkehr zwischen den Ländern, die sie zulassen“ zu: ä oder æ `.-.-`, á oder å `.--.-`, ch `----`, ñ `--.--`, ö oder ø `---.`, ü `..--`. Die zwei mit „oder“ verbundenen Buchstaben sind ein Signal; der Empfänger kann nicht erkennen, welcher gesendet wurde.",
    },
    {
        p: "Im Brüsseler Reglement von 1928 standen diese Buchstaben in der Tabelle der Morsebuchstaben. Im Genfer Reglement von 1958 gelten sie für Länder, die sie zulassen, und die CCITT-Empfehlung F.1 (1980) führt sie „im Verkehr, in dem die Verwendung bestimmter Buchstaben mit Akzent durch besondere Vereinbarung zwischen Verwaltungen zugelassen ist“. Der heutige Standard, ITU-R M.1677-1, hat keinen davon, nur das e mit Akzent (É). Von den ITU-Dokumenten, die der Übersetzer gefunden hat, ist F.1 (1980) das jüngste, das sie enthält.",
    },
    {
        p: "Ihre Signale gehören zu keinem internationalen Buchstaben, doch der Übersetzer liest sie als die eigenen Buchstaben der jeweiligen Sprache: `---.` ist im Deutschen Ö und im Polnischen Ó, und `.--.-` ist im Spanischen Á und im Schwedischen Å. Wenn Morsecode zurück in Text übersetzt wird, daher unter „Morsecode-Sprache“ die Sprache wählen, in der er gelesen wird.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH sind die Buchstaben c und h, als ein Signal gesendet. Der Übersetzer sendet ch im Textfeld als c und h – damit ch im Englischen und in anderen Sprachen nicht zu `----` wird – und liest `----` im Morsecode als CH. Die Taste CH gibt es unter den Tasten, wenn „Tastenbelegung“ auf „Pro Zeichen“ oder „Beides“ steht.",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Einen Buchstaben, für den die Tabelle kein Signal hat, ohne seine diakritischen Zeichen zu senden, ist eine eigene Entscheidung des Übersetzers. Die ITU-Reglements erlauben nur die Buchstaben der Tabelle und sagen nicht, wie andere zu senden sind. Die polnische Telegrafenordnung von 1931 (§ 88) lässt lateinische Buchstaben mit diakritischen Zeichen in einem Telegramm zu, die aber ohne diese Zeichen wiedergegeben werden, wo ihre Übermittlung schwierig ist; die brasilianische Post- und Fernmeldeordnung von 1951 (Art. 161) ließ die Akzente von Buchstaben weg, wo der Apparat sie nicht wiedergeben konnte; und das ITU-Reglement von 1958 (Nr. 89) lässt das e mit Akzent auf Drucktelegrafen als e senden, nicht im Morsecode. Der Übersetzer macht das bei jedem Buchstaben mit diakritischen Zeichen. Ein Buchstabe, der in der Tabelle der gewählten Sprache fehlt, wird ohne seine diakritischen Zeichen gesendet, auch wenn die Tabelle einer anderen Sprache ein Signal dafür hat – im Spanischen geht Ó als O, obwohl das Polnische ein Signal für Ó hat. Ein Buchstabe wie Ł, der ein eigener Buchstabe ist und kein Buchstabe mit aufgesetztem Zeichen, bleibt erhalten: Wird er geschrieben, wechselt die „Morsecode-Sprache“ zu einer Sprache, die ihn hat.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Internationale Fernmeldeunion (ITU), 1959 – ITU Library & Archives",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Art. 16, Nr. 131 (S. 21), Buchstaben und Signale zwischen Ländern, die sie zulassen; Nr. 89 (S. 15), das e mit Akzent auf Drucktelegrafen",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Büro des Internationalen Telegraphenvereins (Bern), 1928 – ITU Library & Archives",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Abschnitt A, „Signaux du code Morse“ (S. 41) – ä, á oder å, ch, é, ñ, ö, ü in der Tabelle der Buchstaben",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Internationaler Beratender Ausschuss für Telegrafie und Telefonie (CCITT), 1980 – ITU Library & Archives",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, „Transmission of accented letters (other than e)“ (S. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Internationale Fernmeldeunion (ITU), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Buchstaben a–z und das e mit Akzent; Ziffern, Satzzeichen und Zeitverhältnisse",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Polnischer Minister für Post und Telegrafie, Dziennik Ustaw 1931 Nr. 36 Pos. 275 – Rechtsaktdatenbank des Sejm",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 – lateinische Buchstaben mit diakritischen Zeichen, ohne diese, wo ihre Übermittlung schwierig ist",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Dekret des Präsidenten Brasiliens, 1979 aufgehoben – Präsidialamt Brasiliens (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Art. 161 – die Buchstaben eines Telegramms sind A bis Z; Akzente, die der Apparat nicht wiedergeben kann, entfallen (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in German, made from the English.
export const de: Explanation = {
    list: "Erklärungen nach Sprache",
    pages: {
        international: {
            title: "International (lateinisch)",
            summary: "Standard ITU-R M.1677-1",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Empfehlung ITU-R M.1677-1, „International Morse code“ (Oktober 2009), der Internationalen Fernmeldeunion (ITU): der Standard, der den heute verwendeten internationalen Morsecode festlegt. Die Buchstaben, Ziffern, Satzzeichen und Signale in den Tabellen unten stammen aus ihrem Abschnitt 1.1; nichts, was sie nicht enthält, ist hinzugefügt.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Zwei Paare teilen sich ein Signal. Das Malzeichen × wird, wie die Empfehlung sagt (3.2), als Buchstabe X gesendet, daher wird `-..-` als X zurückgelesen. „Aufforderung zum Senden“ ist das Signal von K und wird als K zurückgelesen.",
                },
                {
                    p: "Ein Zeichen, das die Empfehlung nicht enthält (! & $ ; % und andere), wird nicht in Morsecode übersetzt; es erscheint im Morsecode-Feld als `#`. Ein Signal, das kein Zeichen ist, erscheint im Textfeld als `#`.",
                },
                {
                    p: "Ein lateinischer Buchstabe mit diakritischen Zeichen, den die Empfehlung nicht enthält (à, ç, ñ, ö und andere), wird ohne diese Zeichen gesendet und als dieser Buchstabe zurückgelesen – ß als ss (die Regel der deutschen Rechtschreibung), đ als d, œ als o und e. Das ist eine eigene Entscheidung des Übersetzers. Wird unter „Morsecode-Sprache“ eine Sprache gewählt, die ein Signal für den Buchstaben hat (Deutsch, Spanisch, Polnisch und andere), wird er mit diesem Signal gesendet. Ein Buchstabe wie Ł, der ein eigener Buchstabe ist und kein Buchstabe mit aufgesetztem Zeichen, stellt die „Morsecode-Sprache“ auf eine Sprache um, die ihn hat.",
                },
                { h: "Zeitverhältnisse" },
                {
                    p: "Abschnitt 2 der Empfehlung gibt jede Länge in Punkten an. Ein Strich dauert drei Punkte; der Abstand zwischen den Teilen eines Buchstabens beträgt einen Punkt, zwischen Buchstaben drei, zwischen Wörtern sieben. Der Übersetzer spielt Töne mit diesen Längen ab, und beim Lesen einer Audiodatei, des Mikrofons oder der Morsetaste unterscheidet er Punkte von Strichen und Buchstaben von Wörtern nach denselben Verhältnissen.",
                },
                { h: "Tempo" },
                {
                    p: "Die Empfehlung legt kein Tempo fest. Das Tempo des Übersetzers in „Wörtern pro Minute“ zählt, wie oft das Wort PARIS in einer Minute gesendet würde. Nach den obigen Längen ist PARIS einschließlich des Abstands danach 50 Punkte lang, bei 20 Wörtern pro Minute dauert ein Punkt also 60 Millisekunden.",
                },
                { h: "Wie Morsecode geschrieben wird" },
                {
                    p: "Die Empfehlung sagt nicht, wie Morsecode als Text geschrieben wird. Der Übersetzer schreibt einen Punkt als `.` und einen Strich als `-` („Schreibweise“ stellt sie auf `·` `−` um), setzt ein Leerzeichen zwischen Buchstaben und `/` zwischen Wörter.",
                },
                {
                    p: "Im Morsecode-Feld eingegebener Morsecode darf auch anders geschrieben sein: Punkte als `.` `·` `•`, Striche als `-` `−` `–` `_`, Wörter getrennt durch `/`, `|` oder drei oder mehr Leerzeichen.",
                },
                { h: "Quellen" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationale Fernmeldeunion (ITU), Oktober 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 Buchstaben, Ziffern, Satzzeichen und Signale; 2 Zeitverhältnisse; 3.2 das Malzeichen",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Koreanisch",
            summary: "Koreanische Funkstellenvorschrift, Anlage 1",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Signale der Hangul-Buchstaben folgen Anlage 1 der 「무선국의 운용 등에 관한 규정」 (Vorschrift über den Betrieb von Funkstellen, eine Bekanntmachung des Zentralen Funkverwaltungsamts) der Republik Korea, „Morsecode für die Funktelegrafie – A. Koreanisch“: 14 Konsonanten und 12 Vokale, zusammen 26 Buchstaben.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Jedes der 26 Signale ist das Signal eines lateinischen Buchstabens des internationalen Codes: `.-` ist im internationalen Code A und im Koreanischen ㅗ. Das Signal allein verrät nicht, welcher gemeint ist; um Morsecode zurück in Text zu übersetzen, wählt man daher unter „Morsecode-Sprache“ die Sprache, in der er gelesen wird.",
                },
                { h: "Doppelkonsonanten, zusammengesetzte Vokale, Konsonantenverbindungen im Auslaut" },
                {
                    p: "Die Tabelle der Vorschrift hat kein Signal für ㄲ ㄸ ㅃ ㅆ ㅉ und keines für ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. Die koreanische Rechtschreibung (한글 맞춤법), Artikel 4, Anmerkung 1, führt sie als Buchstaben auf, die „durch Zusammensetzen von zwei oder mehr Buchstaben geschrieben werden“. Daher sendet der Übersetzer jeden als die Buchstaben, aus denen er besteht, in Schreibreihenfolge. Eine Konsonantenverbindung im Auslaut (ㄳ ㄺ und ähnliche) besteht aus zwei zusammen geschriebenen Konsonanten und wird ebenso gesendet.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ und ㅔ haben in der Vorschrift Signale, daher wird ㅙ als ㅗ ㅐ und ㅞ als ㅜ ㅔ gesendet.",
                },
                { h: "Zwischen Silben" },
                {
                    p: "Die Vorschrift legt den Abstand zwischen Silben nicht fest. Die koreanische Ausgabe von „Ethics and Operating Procedures for the Radio Amateur“ der International Amateur Radio Union (IARU) fügt eine Anmerkung der Übersetzung hinzu: „bei Hangul zwischen einem Zeichen und dem nächsten fünf Punkte lassen“. Der Übersetzer folgt ihr: drei Punkte zwischen Buchstaben, wie zwischen Buchstaben des internationalen Codes; fünf zwischen Silben; sieben zwischen Wörtern. Geschrieben stehen Silben zwei Leerzeichen auseinander.",
                },
                {
                    p: "Morsecode ohne Abstand zwischen Silben wird Buchstabe für Buchstabe zu Silben zusammengefügt, so wie eine koreanische Tastatur nacheinander getippte Buchstaben verbindet. Ein Wort mit Doppelkonsonant kann dann anders herauskommen: `-.- . .-- .-- .` kann 아빠 oder 압바 sein. Morsecode mit Abständen zwischen den Silben kommt so zurück, wie er war, ohne dass etwas zu erraten ist.",
                },
                { h: "Koreanisch gemischt mit lateinischen Buchstaben" },
                {
                    p: "Die Vorschrift hat kein Signal für den Wechsel von koreanischen zu lateinischen Buchstaben innerhalb einer Nachricht. Da dasselbe Signal in jeder Tabelle ein anderer Buchstabe ist, kann der Empfänger bei gemischtem Text, der ohne Kennzeichen gesendet wird, nicht erkennen, wo die lateinischen Buchstaben beginnen.",
                },
                {
                    p: "Daher setzt der Übersetzer `-.-.-` dort, wo der Text von Hangul zu lateinischen Buchstaben wechselt oder zurück, und beim Lesen von Morsecode wechselt er die Tabelle, wo er auf dieses Signal trifft. In ITU-R M.1677-1 ist es das Startsignal, das „jeder Übermittlung vorangeht“, und in Anlage 1 der Vorschrift das „Signal zum Beginn der Verbindung“. Es ist in keiner der beiden Tabellen ein Buchstabe und kann daher nicht für einen gehalten werden. Die Vorschrift legt dieses Kennzeichen nicht fest: Es ist das eigene Verfahren des Übersetzers.",
                },
                {
                    p: "Ziffern und Satzzeichen haben in beiden dieselben Signale und brauchen daher keinen Tabellenwechsel. Die Taste „Hangul/Lateinisch“, die es unter den Tasten gibt, wenn „Tastenbelegung“ auf „Pro Zeichen“ oder „Beides“ steht, fügt das Signal ein und stellt die Tasten auf die anderen Buchstaben um.",
                },
                { h: "Ziffern und Satzzeichen" },
                {
                    p: "Als Koreanisch gelesen, sind Ziffern und Satzzeichen die des internationalen Standards (ITU-R M.1677-1). Jedes ist fünf oder sechs Punkte und Striche lang, daher wird keines für einen Hangul-Buchstaben gehalten, der vier oder weniger hat.",
                },
                { h: "Quellen" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Vorschrift über den Betrieb von Funkstellen)",
                            by: "Zentrales Funkverwaltungsamt, Republik Korea – Korea Law Information Center",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Anlage 1, „1. Morsecode für die Funktelegrafie“, A. Koreanisch; das „Signal zum Beginn der Verbindung“ unter den dortigen Zeichen",
                        },
                        {
                            title: "한글 맞춤법 (Koreanische Rechtschreibung)",
                            by: "Bekanntmachung 2017-12 des Ministeriums für Kultur, Sport und Tourismus – Nationalinstitut für koreanische Sprache",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Artikel 4, Anmerkung 1: Buchstaben, die durch Zusammensetzen von zwei oder mehr Buchstaben geschrieben werden",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, koreanische Ausgabe)",
                            by: "International Amateur Radio Union (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Seite 25, die Anmerkung der Übersetzung zum Abstand zwischen Hangul-Zeichen",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationale Fernmeldeunion (ITU), Oktober 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Das Startsignal; Ziffern und Satzzeichen",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Japanisch",
            summary: "Regeln für den Betrieb von Funkstellen, Anhangtabelle 1",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Signale der Kana folgen Japans 「無線局運用規則」 (Regeln für den Betrieb von Funkstellen, Verordnung Nr. 17 der Funkaufsichtskommission von 1950). Ihr Artikel 12 bestimmt den Morsecode ihrer Anhangtabelle 1 zum Code des Morsefunks, und „1 和文“ (japanischer Text) der Tabelle gibt Signale für 48 Kana, das Stimmhaftzeichen (゛) und das Halbstimmhaftzeichen (゜), die Ziffern und fünf Zeichen.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Auch die Kana teilen ihre Signale mit dem internationalen Code: `.-` ist im internationalen Code A und im Japanischen イ. Um Morsecode zurück in Text zu übersetzen, wählt man daher unter „Morsecode-Sprache“ die Sprache, in der er gelesen wird.",
                },
                {
                    p: "Die Ziffern haben die internationalen Signale. Die Tabelle schreibt sie 一 … 〇; der Übersetzer sendet 一 … 〇 und 1 … 0 gleich und liest sie als 1 … 0 zurück.",
                },
                { h: "Stimmhafte Kana, kleine Kana, Hiragana" },
                {
                    p: "In der Tabelle sind das Stimmhaftzeichen (゛) und das Halbstimmhaftzeichen (゜) Zeichen mit eigenen Signalen. Daher sendet der Übersetzer ガ als カ und ゛, パ als ハ und ゜, und beim Zurücklesen von Morsecode verbindet er ein ゛ oder ゜ mit dem Kana davor. Auch Unicode zerlegt ガ in カ und das Stimmhaftzeichen (kanonische Zerlegung).",
                },
                { chart: "voiced" },
                {
                    p: "Die Kana der Tabelle sind Katakana, und kleine Kana (ッ ャ ュ ョ und ähnliche) hat sie nicht. Der Übersetzer sendet Hiragana als Katakana und kleine Kana als große, daher wird がっこう als ガツコウ zurückgelesen.",
                },
                {
                    p: "Kanji, der Punkt `。` und die öffnende Klammer `「` stehen nicht in der Tabelle und erscheinen als `#`. Kanji müssen als die Kana geschrieben werden, als die sie gelesen werden.",
                },
                { h: "Japanisch gemischt mit lateinischen Buchstaben" },
                {
                    p: "Anhangtabelle 2 der Regeln nennt unter den Abkürzungen nur für den Inlandsverkehr ホレ („本文“, der Text) und ラタ („和文通報の終了又は訂正“, das Ende einer japanischen Nachricht oder eine Berichtigung) und sagt, dass eine Abkürzung mit einem Strich darüber als ein Signal gesendet wird. Nach Artikel 29 endet eine japanische Nachricht mit ラタ.",
                },
                {
                    p: "Daher setzt der Übersetzer ラタ `...-.` dort, wo der Text von Kana zu lateinischen Buchstaben wechselt, und ホレ `-..---`, wo er zurückwechselt, und beim Lesen von Morsecode wechselt er die Tabelle, wo er auf sie trifft. Anders als beim Koreanischen sind dies Signale der Regeln; sie zum Wechsel der Schrift innerhalb eines Textes zu verwenden, ist das eigene Verfahren des Übersetzers. Am Ende einer Nachricht fügt er kein ラタ an.",
                },
                {
                    p: "Die 1950 erstmals verkündeten Regeln hatten eine eigene Abkürzung für den Wechsel zwischen japanischem und europäischem Text, ツツ (「和欧文切替符号」). Die geltenden Regeln haben sie nicht mehr, daher verwendet der Übersetzer ラタ und ホレ, die sie haben.",
                },
                {
                    p: "Die Ziffern und die internationalen Satzzeichen, deren Signale keinem Kana gehören (, : ? ' - @), brauchen keinen Tabellenwechsel. Ein Satzzeichen, das sein Signal mit einem Kana oder einem Zeichen teilt, wird nach ラタ gesendet: Der internationale Punkt `.-.-.-` ist im Japanischen 、.",
                },
                {
                    p: "Die Tasten „Zu Lateinisch“ und „Zu Kana“, die es unter den Tasten gibt, wenn „Tastenbelegung“ auf „Pro Zeichen“ oder „Beides“ steht, fügen diese Signale ein. Die Kana-Tasten sind in der Reihenfolge der Silbentafel (Gojūon) angeordnet.",
                },
                { h: "Zeitverhältnisse" },
                {
                    p: "Die Anmerkungen zu Anhangtabelle 1 legen dieselben Längen fest wie der internationale Standard: Ein Strich dauert drei Punkte; der Abstand zwischen den Teilen eines Signals beträgt einen Punkt, zwischen Signalen drei, zwischen Wörtern sieben.",
                },
                { h: "Quellen" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Regeln für den Betrieb von Funkstellen)",
                            by: "Verordnung Nr. 17 der Funkaufsichtskommission von 1950 – e-Gov-Gesetzessuche, Japan",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Artikel 12; Anhangtabelle 1, „1 和文“ und ihre Anmerkungen; Anhangtabelle 2, „2 (2) Abkürzungen nur für den Inlandsverkehr“, ホレ und ラタ; Artikel 29, Absatz 3",
                        },
                        {
                            title: "官報 号外第126号 (Amtsblatt, Sonderausgabe Nr. 126, 30. November 1950)",
                            by: "Druckereiamt des Finanzministeriums – Digitale Sammlungen der Nationalen Parlamentsbibliothek",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "Die Regeln wie verkündet: die Abkürzung ツツ, 「和欧文切替符号」, in Anhangtabelle 2 (S. 42). Die 和文-Tabelle der Anhangtabelle 1 (S. 32–33) ist dieselbe wie heute",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Unicode Consortium",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, zerlegt in 30AB (カ) 3099 (Stimmhaftzeichen)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Chinesisch (vereinfacht)",
            summary: "Vierstellige Nummern – 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Ein chinesisches Telegramm sendet Han-Schriftzeichen als Nummern. Ein Codebuch gibt jedem Schriftzeichen eine vierstellige Nummer, und die vier Ziffern werden anstelle des Schriftzeichens gesendet. Nr. 142 des Telegrafenreglements der ITU (Genf, 1958) erlaubt, den Text eines Telegramms aus oder nach China ganz in Gruppen von vier Ziffern aus dem amtlichen Telegrafenwörterbuch auszudrücken. Der Übersetzer macht aus einem Han-Schriftzeichen die vier Ziffern seiner Nummer und sendet sie mit den Ziffernsignalen des internationalen Standards (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Die Nummern sind die von 标准电码本 (修订本) (人民邮电出版社, 1983). Das Buch hat in jedem Feld eine vierstellige Nummer und ein Han-Schriftzeichen. Die Felder enthalten vereinfachte Formen (电 7193, 报 1032), einige jedoch eine nicht vereinfachte Form wie 並 (0017). Die Tabelle des Übersetzers hat 7.078 Schriftzeichen.",
                },
                {
                    p: "Die vier Ziffern eines Schriftzeichens werden als eigenes Wort gesendet, mit einem Wortabstand davor und danach. 电报 ist 7193 1032, im Morsecode die zwei Wörter `--... .---- ----. ...--` und `.---- ----- ...-- ..---`.",
                },
                { h: "Woher die Nummern stammen" },
                {
                    p: "Die Nummern stammen aus der Eigenschaft kMainlandTelegraph der Unicode Han Database (Unihan, Unicode 18.0). Sie ist eine vorläufige Eigenschaft (Provisional), kein normativer Teil des Unicode-Standards. Nach der Beschreibung von Unicode (UAX #38) stammen ihre Werte aus einer 1984 veröffentlichten Umsetzungstabelle und wurden 2018 an diesem Buch berichtigt (Unicode-Dokument L2/18-096). Der Übersetzer hat zwei in diesem Dokument abgebildete Seiten des Buchs (0000–0099 und 3200–3299) Feld für Feld mit seiner Tabelle verglichen und sie gleich gefunden. Das ganze Buch hat er nicht verglichen.",
                },
                { h: "Das Codebuch" },
                {
                    p: "Dies ist die Tabelle, die der Übersetzer verwendet. Sie ist in Tausenderschritten zusammengeklappt; aufgeklappt ist jede Tabelle mit hundert Nummern eine Seite des Buchs. Die drei Ziffern einer Zeile und die Ziffer über einem Feld ergeben die Nummer des Feldes.",
                },
                { codebook: true },
                { h: "Was der Übersetzer festgelegt hat" },
                {
                    list: [
                        "Zurücklesen – ein Wort aus genau vier Ziffern wird als das Schriftzeichen gelesen, das das Buch unter dieser Nummer hat, und bleibt Ziffern, wo das Buch keines hat. Auch eine im Text geschriebene vierstellige Zahl wird als Schriftzeichen gelesen, wo das Buch eines unter ihr hat: Keines der Dokumente, die der Übersetzer gelesen hat, hat ein Signal, das eine Zahl von der Nummer eines Schriftzeichens unterscheidet.",
                        "Leerzeichen neben einem Han-Schriftzeichen – zurückgelesen steht ein Han-Schriftzeichen direkt neben dem, was davor und danach kommt. Ein daneben geschriebenes Leerzeichen kommt nicht zurück.",
                        "Lateinische Buchstaben, Ziffern und Satzzeichen – gesendet mit den Signalen des internationalen Standards. 。 geht als Punkt, 、 als Komma und 「」 『』 als Anführungszeichen (die Tabelle unten), und sie werden als die internationalen Zeichen zurückgelesen.",
                        "Schriftzeichen, die das Buch nicht hat – ein Han-Schriftzeichen ohne Nummer ist `#`. Vereinfachte und traditionelle Formen werden nicht füreinander gesendet. Hat der Text Schriftzeichen, die diesem Buch fehlen, und liest das Buch von „繁體中文“ mehr vom Text, wechselt die „Morsecode-Sprache“ zu ihm.",
                        "Text auf Japanisch oder Koreanisch – solange die „Morsecode-Sprache“ Japanisch oder Koreanisch ist und wo der Text Kana oder Hangul enthält, werden Han-Schriftzeichen nicht mit diesen Nummern gesendet: Sie sind auch Schriftzeichen dieser Sprachen.",
                        "Die Codes aus drei Buchstaben und die abgekürzten Ziffern – das Buch gibt jedem Feld außerdem einen Code aus drei lateinischen Buchstaben, und Nr. 125–126 des Telegrafenreglements der ITU (1958) erlaubten abgekürzte Ziffernsignale in einem Telegramm, das nur aus Ziffern besteht. Der Übersetzer verwendet keines von beiden: Ein Han-Schriftzeichen geht mit seiner vierstelligen Nummer, eine Ziffer mit den Signalen in der Tabelle oben.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Quellen" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, Nr. 142 – Gruppen von vier Ziffern in Telegrammen aus oder nach China; Art. 16, Nr. 124–126 – Ziffern und die abgekürzten Ziffernsignale",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph – die Nummer jedes Schriftzeichens",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Die Beschreibung von kMainlandTelegraph – eine vorläufige Eigenschaft (Provisional), abgeleitet aus einer Umsetzungstabelle von 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, Dokument L2/18-096 des Unicode Technical Committee, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "Die am Buch berichtigten Werte und Abbildungen seiner Seiten",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 – Katalogeintrag der Nationalen Parlamentsbibliothek Japans",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "Der Eintrag des Buchs – wer es zusammengestellt hat, Verlag und Jahr",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Chinesisch (traditionell)",
            summary: "Vierstellige Nummern – 電碼新編, 1976",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Ein chinesisches Telegramm sendet Han-Schriftzeichen als Nummern. Ein Codebuch gibt jedem Schriftzeichen eine vierstellige Nummer, und die vier Ziffern werden anstelle des Schriftzeichens gesendet. Nr. 142 des Telegrafenreglements der ITU (Genf, 1958) erlaubt, den Text eines Telegramms aus oder nach China ganz in Gruppen von vier Ziffern aus dem amtlichen Telegrafenwörterbuch auszudrücken. Der Übersetzer macht aus einem Han-Schriftzeichen die vier Ziffern seiner Nummer und sendet sie mit den Ziffernsignalen des internationalen Standards (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Die Nummern sind die von 電碼新編 (1976). So nennen die Dokumente von Unicode das Buch; den Verlag konnte der Übersetzer nicht ermitteln. Das Buch hat in jedem Feld eine vierstellige Nummer und ein Han-Schriftzeichen. Die Felder enthalten traditionelle Formen (電 7193, 報 1032). Die Tabelle des Übersetzers hat 9.026 Schriftzeichen.",
                },
                {
                    p: "Die vier Ziffern eines Schriftzeichens werden als eigenes Wort gesendet, mit einem Wortabstand davor und danach. 電報 ist 7193 1032, im Morsecode die zwei Wörter `--... .---- ----. ...--` und `.---- ----- ...-- ..---`.",
                },
                { h: "Woher die Nummern stammen" },
                {
                    p: "Die Nummern stammen aus der Eigenschaft kTaiwanTelegraph der Unicode Han Database (Unihan, Unicode 18.0). Sie ist eine vorläufige Eigenschaft (Provisional), kein normativer Teil des Unicode-Standards. Nach der Beschreibung von Unicode (UAX #38) stammen ihre Werte aus einer 1984 veröffentlichten Umsetzungstabelle und wurden 2018 an diesem Buch berichtigt (Unicode-Dokument L2/18-289). Der Übersetzer hat zwei in diesem Dokument abgebildete Seiten des Buchs (0000–0099 und 3900–3999) Feld für Feld mit seiner Tabelle verglichen und sie gleich gefunden. Das ganze Buch hat er nicht verglichen.",
                },
                { h: "Das Codebuch" },
                {
                    p: "Dies ist die Tabelle, die der Übersetzer verwendet. Sie ist in Tausenderschritten zusammengeklappt; aufgeklappt ist jede Tabelle mit hundert Nummern eine Seite des Buchs. Die drei Ziffern einer Zeile und die Ziffer über einem Feld ergeben die Nummer des Feldes.",
                },
                { codebook: true },
                { h: "Was der Übersetzer festgelegt hat" },
                {
                    list: [
                        "Zurücklesen – ein Wort aus genau vier Ziffern wird als das Schriftzeichen gelesen, das das Buch unter dieser Nummer hat, und bleibt Ziffern, wo das Buch keines hat. Auch eine im Text geschriebene vierstellige Zahl wird als Schriftzeichen gelesen, wo das Buch eines unter ihr hat: Keines der Dokumente, die der Übersetzer gelesen hat, hat ein Signal, das eine Zahl von der Nummer eines Schriftzeichens unterscheidet.",
                        "Leerzeichen neben einem Han-Schriftzeichen – zurückgelesen steht ein Han-Schriftzeichen direkt neben dem, was davor und danach kommt. Ein daneben geschriebenes Leerzeichen kommt nicht zurück.",
                        "Lateinische Buchstaben, Ziffern und Satzzeichen – gesendet mit den Signalen des internationalen Standards. 。 geht als Punkt, 、 als Komma und 「」 『』 als Anführungszeichen (die Tabelle unten), und sie werden als die internationalen Zeichen zurückgelesen.",
                        "Die Formen des Buchs und die heutigen – in 61 Feldern ist die vom Buch gedruckte Form nicht die heute geschriebene (爲 3634, 説 6141, 戸 2073 und andere). Diese Felder werden als die heutige Form gelesen (為, 說, 戶), und die Form des Buchs wird mit derselben Nummer gesendet. Die heutige Form ist das Schriftzeichen, das die Zuordnungstabellen von CNS 11643 in dem Feld haben. Die Felder 0066 und 2210 enthalten eine andere Form eines Schriftzeichens, das ein eigenes Feld hat (况 0400, 拼 2178): Sie werden als dieses Schriftzeichen gelesen, das als 0400 und 2178 gesendet wird.",
                        "Schriftzeichen, die das Buch nicht hat – ein Han-Schriftzeichen ohne Nummer ist `#`. Vereinfachte und traditionelle Formen werden nicht füreinander gesendet. Hat der Text Schriftzeichen, die diesem Buch fehlen, und liest das Buch von „简体中文“ mehr vom Text, wechselt die „Morsecode-Sprache“ zu ihm.",
                        "Text auf Japanisch oder Koreanisch – solange die „Morsecode-Sprache“ Japanisch oder Koreanisch ist und wo der Text Kana oder Hangul enthält, werden Han-Schriftzeichen nicht mit diesen Nummern gesendet: Sie sind auch Schriftzeichen dieser Sprachen.",
                        "Die Codes aus drei Buchstaben und die abgekürzten Ziffern – das Buch gibt jedem Feld außerdem einen Code aus drei lateinischen Buchstaben, und Nr. 125–126 des Telegrafenreglements der ITU (1958) erlaubten abgekürzte Ziffernsignale in einem Telegramm, das nur aus Ziffern besteht. Der Übersetzer verwendet keines von beiden: Ein Han-Schriftzeichen geht mit seiner vierstelligen Nummer, eine Ziffer mit den Signalen in der Tabelle oben.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Quellen" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, Nr. 142 – Gruppen von vier Ziffern in Telegrammen aus oder nach China; Art. 16, Nr. 124–126 – Ziffern und die abgekürzten Ziffernsignale",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph – die Nummer jedes Schriftzeichens",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Die Beschreibung von kTaiwanTelegraph – eine vorläufige Eigenschaft (Provisional), abgeleitet aus einer Umsetzungstabelle von 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, Dokument L2/18-289 des Unicode Technical Committee, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "Die am Buch berichtigten Werte und Abbildungen seiner Seiten",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Ministerium für Digitale Angelegenheiten), 2026 – offene Daten unter der Open Government Data License, Version 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "Die heute geschriebenen Formen in den Feldern 0000–7902 – 61 Felder werden in diesen Formen gelesen",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Russisch",
            summary: "Leitfaden der Zivilluftfahrt der UdSSR (1974), Anhang 4",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die kyrillischen Signale folgen Anhang 4, „Signale des internationalen Morsecodes“, des Leitfadens für den internationalen Flugfernmeldedienst (Методические указания по вопросам международной авиационной электросвязи), den das Ministerium für Zivilluftfahrt der UdSSR 1973 genehmigte und 1974 herausgab. Seine Tabelle schreibt jeden russischen Buchstaben neben den lateinischen Buchstaben mit demselben Signal und gibt Signale für 31 russische Buchstaben.",
                },
                {
                    p: "Die russischen Signale wurden durch einen kaiserlichen Erlass vom 21. Juni 1856 mit den lateinischen in Einklang gebracht. Er ließ die Tabelle der Telegrafenzeichen ab dem 1. September jenes Jahres durch eine neue ersetzen, in der, wie er sagt, die russischen Buchstaben, die lateinischen gleichen, so weit wie möglich durch dieselben Zeichen dargestellt werden. Die dreißig Buchstaben, die jene Tabelle und die des Leitfadens beide haben, tragen dieselben Signale. In der Tabelle von 1856 gehört `..-..` zu Ѣ, und es gibt kein Э.",
                },
                { chart: "letters" },
                {
                    p: "In den geltenden Gesetzen Russlands haben wir keine Tabelle der kyrillischen Signale gefunden. Die Regeln des Radiosports des russischen Sportministeriums (2022) bestimmen den Morsecode als Punkte und Striche nach ITU-R M.1677-1 und lassen Radiogramme in lateinischen oder kyrillischen Buchstaben zu, geben aber keine Tabelle für Kyrillisch. Daher folgen die Buchstaben der Tabelle des Leitfadens.",
                },
                {
                    p: "Die Signale der russischen Buchstaben sind die Signale der lateinischen. `.--` ist im internationalen Code W und im Russischen В. Wenn Morsecode zurück in Text übersetzt wird, daher unter „Morsecode-Sprache“ die Sprache wählen, in der er gelesen wird.",
                },
                { h: "Buchstaben, die nicht in der Tabelle stehen – Ё und Ъ" },
                {
                    p: "Die Tabelle des Leitfadens hat weder Ё noch Ъ. Der Übersetzer sendet Ё mit dem Signal von Е und schreibt beim Zurücklesen Е. Das ist eine eigene Entscheidung des Übersetzers.",
                },
                {
                    p: "Auch die Tabelle von 1856 hat kein Ъ. Ein Lehrbuch der sowjetischen Marine aus dem Verlag der Streitkräfte, „Наблюдение и связь на военном корабле“ (Beobachtung und Fernmeldeverbindung auf einem Kriegsschiff, 1949), und das Handbuch TM 11-459 des US-Kriegsministeriums (1943) schreiben Ъ in ihren Tabellen des russischen Morsecodes beide als `.--.-.`, und der Übersetzer folgt ihnen. Dieses Signal ist im internationalen Code @, daher wird @ im Russischen nach einem Tabellenwechsel gesendet.",
                },
                { h: "Ziffern und Satzzeichen" },
                {
                    p: "Die Ziffern sind die internationalen. Die Tabelle des Leitfadens schreibt den Punkt als `......`, das Komma als `.-.-.-`, das Ausrufezeichen als `--..--`, Klammern als `-.--.-` und das Semikolon als `-.-.-.` und kennzeichnet diese fünf als „nur in der UdSSR verwendet“. Jenes Komma ist der internationale Punkt und jenes Ausrufezeichen das internationale Komma.",
                },
                {
                    p: "Der Übersetzer sendet Satzzeichen so, wie der internationale Standard (ITU-R M.1677-1) sie hat, weil die heutigen Regeln des Radiosports den Morsecode nach diesem Standard bestimmen. Daher ist `.-.-.-` auch im Russischen ein Punkt.",
                },
                { h: "Russisch gemischt mit lateinischen Buchstaben" },
                {
                    p: "Keines der Dokumente, die wir gelesen haben, hat ein Signal für den Wechsel zwischen russischen und lateinischen Buchstaben innerhalb einer Nachricht. Der Übersetzer verfährt wie beim Koreanischen: Er setzt `-.-.-` dort, wo der Text zwischen kyrillischen und lateinischen Buchstaben wechselt, und beim Lesen von Morsecode wechselt er bei diesem Signal die Tabelle. Es ist das Startsignal des internationalen Standards und in keiner der beiden Tabellen ein Buchstabe. Das ist das eigene Verfahren des Übersetzers. Ziffern und Satzzeichen brauchen keinen Tabellenwechsel.",
                },
                {
                    p: "Die Tasten „Zu Lateinisch“ und „Zu Kyrillisch“, die es unter den Tasten gibt, wenn „Tastenbelegung“ auf „Pro Zeichen“ oder „Beides“ steht, fügen dieses Signal ein. Die russischen Buchstabentasten sind wie auf einer russischen Tastatur (ЙЦУКЕН) angeordnet.",
                },
                { h: "Zeitverhältnisse" },
                {
                    p: "Regel 18.1.2.4 der Regeln des Radiosports legt dieselben Längen fest wie der internationale Standard: Punkte und Striche stehen im Verhältnis 1 zu 3; der Abstand innerhalb eines Signals beträgt einen Punkt, zwischen Signalen drei, zwischen Wörtern sieben.",
                },
                { h: "Quellen" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Ministerium für Zivilluftfahrt der UdSSR, 1974 – Scan im Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Anhang 4, „Сигналы международного кода Морзе“ (S. 94) – 31 russische Buchstaben und die Satzzeichen „nur in der UdSSR verwendet“",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Vollständige Sammlung der Gesetze des Russischen Reiches, 2. Folge, Bd. 31, Teil 1)",
                            by: "Russisches Reich, 1856 – elektronische Bibliothek der Staatlichen Öffentlichen Historischen Bibliothek Russlands",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "Nr. 30631 vom 21. Juni 1856, „О введении в Русской телеграфной азбуке единообразных знаков с иностранною“ (S. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (derselbe Band, Teil 2)",
                            by: "Russisches Reich, 1856 – elektronische Bibliothek der Staatlichen Öffentlichen Historischen Bibliothek Russlands",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "Die Tabelle zu Nr. 30631, „Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук“ (S. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Regeln des Radiosports)",
                            by: "Verordnung des Sportministeriums Russlands Nr. 230 vom 28. März 2022",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, Bestimmung des Morsecodes; 18.1.2.4, Zeitverhältnisse; 18.2.4.29, Radiogramme in Kyrillisch",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "US-Kriegsministerium, 1943 – govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Anhang VII, 2 „Russian Morse characters“ (S. 71) – Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (3. Aufl.)",
                            by: "S. N. Archipow – Militärverlag des Ministeriums der Streitkräfte der UdSSR, 1949 – Scan im Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Anhang II, „Азбука Морзе“ (S. 89) – Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Arabisch",
            summary: "Handbuch TM 11-459 des US-Kriegsministeriums (1943)",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "In den Gesetzen, Vorschriften oder Normen arabischer Staaten und in den Dokumenten der Internationalen Fernmeldeunion (ITU) haben wir keine Tabelle des arabischen Morsecodes gefunden. ITU-R M.1677-1 hat nur lateinische Buchstaben, auch in seiner arabischen Ausgabe. Daher folgen die arabischen Signale Anhang VII, 3 „Arabic Morse characters“, des Handbuchs TM 11-459, „Instructions for Learning International Morse Characters“, das das US-Kriegsministerium 1943 herausgab.",
                },
                {
                    p: "Diese Tabelle ist bis in die Formen ihrer handgezeichneten Buchstaben dieselbe Zeichnung wie die in W. H. Worrells Artikel „The Arabic Telegraphic Alphabet“ in QST, der Zeitschrift der American Radio Relay League (ARRL), Januar 1943 – zwei Drucke einer Tabelle, nicht zwei Tabellen, die einander bestätigen. Der Artikel sagt, die Tabelle stamme vom Telegrafisten eines Telegrafenamts in Oberägypten im Frühjahr 1936. Sie ist keine an einem Dokument eines arabischen Staates geprüfte Tabelle.",
                },
                {
                    p: "Abgesehen von dieser Tabelle gibt ein Artikel des Linguisten A. N. Tucker in der Zeitschrift Bantu Studies, März 1936, die Signale von acht Buchstaben – ا ء ي خ ط ث ص ض – als Beispiel für „das System zur Übermittlung von Arabisch in Ägypten und im Sudan“. Alle acht sind dieselben wie in dieser Tabelle. Es ist ein Artikel in einer wissenschaftlichen Zeitschrift, keine Vorschrift und kein Handbuch.",
                },
                { chart: "letters" },
                {
                    p: "Die Tabelle gibt Signale für die 28 arabischen Buchstaben und das Hamza ء. Alle außer ز `---.`, ش `----` und ع `.-.-` teilen ihre Signale mit internationalen Buchstaben. `.-` ist im internationalen Code A und im Arabischen ا. Wenn Morsecode zurück in Text übersetzt wird, daher unter „Morsecode-Sprache“ die Sprache wählen, in der er gelesen wird.",
                },
                { p: "Die Tabelle druckt den Buchstaben für y, ī als ى. Der Übersetzer schreibt ihn ي." },
                {
                    p: "Im Feld von `...-` zeichnen beide Drucke den Buchstaben als ص, ohne Punkt, mit ḍ in lateinischen Buchstaben daneben. QST berichtigte dies im März 1943: Der Buchstabe müsse einen Punkt darüber haben, der irgendwo auf dem Weg zur Druckerei verloren ging. Das Handbuch druckt diesen Punkt über das d neben dem Buchstaben, nicht über den arabischen Buchstaben. Daher schreibt der Übersetzer dieses Feld als ض – so wie Tuckers Artikel für `...-`.",
                },
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "Die Tabelle hat kein ة, keine Buchstaben mit Hamza (أ إ آ ؤ ئ) und kein ى am Wortende. Der Übersetzer sendet jeden als den Buchstaben, auf dem er geschrieben wird: ة als ه, أ إ آ als ا, ؤ als و, ئ und ى als ي. Beim Zurücklesen wird dieser Buchstabe geschrieben. Das ist eine eigene Entscheidung des Übersetzers.",
                },
                { chart: "sentAs" },
                {
                    p: "Zeichen für kurze Vokale (ـَ ـُ ـِ und ähnliche) und das Dehnungszeichen ـ werden nicht gesendet. Der QST-Artikel sagt, die kurzen Vokale würden, obwohl für den Sinn nötig, weggelassen, weil ein Leser der Sprache sie aus dem Zusammenhang ergänzt.",
                },
                { h: "Ziffern und Satzzeichen" },
                {
                    p: "Keines der beiden Dokumente behandelt Ziffern oder Satzzeichen. Der Übersetzer sendet sie so, wie der internationale Standard (ITU-R M.1677-1) sie hat. Die arabisch-indischen Ziffern (٠ … ٩) werden mit den Signalen von 0 … 9 gesendet und als 0 … 9 zurückgelesen. Das arabische Komma ، und das Fragezeichen ؟ werden als internationales Komma und Fragezeichen gesendet und als , und ? zurückgelesen. ؛, das der internationale Code nicht hat, erscheint als `#`. Das ist eine eigene Entscheidung des Übersetzers.",
                },
                { chart: "figures" },
                { h: "Arabisch gemischt mit lateinischen Buchstaben" },
                {
                    p: "Keines der beiden Dokumente hat ein Signal für den Wechsel zwischen arabischen und lateinischen Buchstaben innerhalb einer Nachricht. Der QST-Artikel sagt, Telegramme auf Arabisch würden im arabischen Code gesendet und Telegramme in europäischen Sprachen im internationalen Code: ein Code pro Telegramm.",
                },
                {
                    p: "Der Übersetzer verfährt wie beim Koreanischen und Russischen: Er setzt `-.-.-` dort, wo der Text zwischen arabischen und lateinischen Buchstaben wechselt, und beim Lesen von Morsecode wechselt er bei diesem Signal die Tabelle. Es ist das Startsignal des internationalen Standards und in keiner der beiden Tabellen ein Buchstabe. Das ist das eigene Verfahren des Übersetzers. Ziffern und Satzzeichen brauchen keinen Tabellenwechsel.",
                },
                {
                    p: "Die Tasten „Zu Lateinisch“ und „Zu Arabisch“, die es unter den Tasten gibt, wenn „Tastenbelegung“ auf „Pro Zeichen“ oder „Beides“ steht, fügen dieses Signal ein. Die arabischen Buchstabentasten sind wie auf einer arabischen Tastatur angeordnet.",
                },
                { h: "Zeitverhältnisse" },
                {
                    p: "Keines der beiden Dokumente legt eigene Längen für Arabisch fest. Der Übersetzer verwendet die des internationalen Standards.",
                },
                { h: "Quellen" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "US-Kriegsministerium, 1943 – govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Anhang VII, 3 „Arabic Morse characters“ (S. 72)",
                        },
                        {
                            title: "QST, Januar 1943",
                            by: "American Radio Relay League (ARRL) – Scan im Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, „The Arabic Telegraphic Alphabet“ (S. 34), und die Notiz über den Autor auf S. 16 – woher die Tabelle stammt, die kurzen Vokale, Telegramme auf Arabisch und in europäischen Sprachen",
                        },
                        {
                            title: "QST, März 1943",
                            by: "American Radio Relay League (ARRL) – Scan im Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "„Feed Back“ (S. 90) – der fehlende Punkt über dem Buchstaben für ḍ in der Tabelle vom Januar",
                        },
                        {
                            title: "Bantu Studies, Bd. 10, Nr. 1 (März 1936)",
                            by: "A. N. Tucker, „African Alphabets and the Telegraph Problem“ – ein Artikel in einer wissenschaftlichen Zeitschrift, Scan im Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "S. 67–68 – acht Buchstaben des Systems zur Übermittlung von Arabisch in Ägypten und im Sudan",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationale Fernmeldeunion (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Nur lateinische Buchstaben, Ziffern und Satzzeichen, auch in der arabischen Ausgabe",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Thailändisch",
            summary: "Königlich Thailändische Marine, Handbuch der Fernmeldeverfahren der Marine (2012)",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "In den Gesetzen Thailands und in den Dokumenten seiner Telekommunikationsaufsicht (NBTC) haben wir keine Tabelle des thailändischen Morsecodes gefunden. Daher folgen die thailändischen Signale 203.2, „สัญญาณมอร์สไทย“ (thailändischer Morsecode), des Handbuchs „หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี“ (Fernmeldeverfahren der Marine), das die Abteilung für Marinefernmeldewesen und Informationstechnik der Königlich Thailändischen Marine 2012 herausgab. Die Abteilung schreibt, dass der thailändische Morsecode seit dem 1. November 1912 amtlich verwendet wird. Die damals zuerst veröffentlichte Tabelle haben wir nicht gefunden.",
                },
                {
                    p: "Dieselbe Tabelle ist in einem Lehrbuch der Direktion für Fernmeldewesen und Elektronik der Königlich Thailändischen Luftwaffe, „ตำราวิชาปฏิบัติการสื่อสาร“ (Fernmeldepraxis, 2024), und in Band 7 der „สารานุกรมไทยสำหรับเยาวชนฯ“ abgedruckt, der auf königlichen Befehl erstellten thailändischen Jugendenzyklopädie. Die drei stimmen bei jedem Konsonanten und Vokal überein. In einigen Feldern der Tonzeichen und Sonderzeichen weichen sie ab. Der Übersetzer folgt dem Handbuch der Marine, und in einem Feld, in dem die beiden anderen übereinstimmend etwas anderes drucken, folgt er diesen beiden. Jedes solche Feld ist unten vermerkt.",
                },
                { chart: "consonants" },
                {
                    p: "Die Tabelle stellt gleich lautende Konsonanten wie ค und ฆ in ein Feld mit einem Signal: ค ฆ sind `-.-`, ส ศ ษ sind `...`. Beim Zurücklesen wird der erste Buchstabe des Feldes geschrieben: ฆ kommt als ค zurück, ศ und ษ als ส. Den ersten Buchstaben zu schreiben, ist eine eigene Entscheidung des Übersetzers.",
                },
                {
                    p: "Viele thailändische Signale sind auch Signale internationaler Buchstaben. `--.` ist im internationalen Code G und im Thailändischen ก. Wenn Morsecode zurück in Text übersetzt wird, daher unter „Morsecode-Sprache“ die Sprache wählen, in der er gelesen wird.",
                },
                { h: "Vokale, Tonzeichen und Sonderzeichen" },
                {
                    p: "Die Tabelle gibt auch jedem Vokalzeichen, Tonzeichen und sonstigen Zeichen ein Signal. Sie sagt nicht, in welcher Reihenfolge die Zeichen einer Silbe gesendet werden. Der Übersetzer sendet sie in der Reihenfolge, in der sie geschrieben werden: ที่ als ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ und ไ teilen sich ein Feld und `.-..-`. Beim Zurücklesen wird ใ geschrieben." },
                { chart: "tones" },
                {
                    p: "Die Tabelle gibt ั้ (ไม้ทั้ง, die zwei Zeichen von ทั้ง) ein eigenes Signal, `.---.`, daher sendet der Übersetzer ั gefolgt von ้ als dieses eine Signal. Das Lehrbuch der Luftwaffe druckt dieses Feld als `.----`, was seine eigene Ziffer 1 ist. Die Tabelle der Enzyklopädie stimmt mit dem Handbuch der Marine überein.",
                },
                {
                    p: "Das Handbuch der Marine gibt ็ (ไม้ไต่คู้) das Signal von แ, `.-.-`. Das Lehrbuch der Luftwaffe gibt ihm `---..`, und eine Anmerkung unter der Tabelle der Enzyklopädie sagt, dass ไม้ตรี die Ziffer 7 und ไม้ไต่คู้ die Ziffer 8 verwendet; `---..` ist das Signal der Ziffer 8. Das Handbuch druckt außerdem in der internationalen Tabelle desselben Abschnitts F fälschlich als `-.` und U als `--.-`. Daher hält der Übersetzer auch dieses Feld für einen Druckfehler und sendet ็ als `---..`.",
                },
                {
                    p: "๊ hat `--...`, das Signal der Ziffer 7, und ็ hat `---..`, das Signal der Ziffer 8. ๊ steht nur direkt nach einem Konsonanten oder einem Vokalzeichen über oder unter einem Konsonanten, ็ nur direkt nach einem Konsonanten. Der Übersetzer liest `--...` dort als ๊ und `---..` dort als ็ und liest sie überall sonst als 7 und 8. Eine Ziffer 7 oder 8 an einer solchen Stelle wird nach einem Wechsel zu lateinischen Buchstaben gesendet. Sie so zu unterscheiden, ist eine eigene Entscheidung des Übersetzers.",
                },
                { chart: "signs" },
                {
                    p: "Auch ฯลฯ hat ein eigenes Signal und wird als eines gesendet. Das Handbuch der Marine gibt ๆ `-.---` und ฯลฯ `---.-`; das Lehrbuch der Luftwaffe hat sie umgekehrt. Die Tabelle der Enzyklopädie gibt ๆ `---.-`, wie das Lehrbuch der Luftwaffe, daher sendet der Übersetzer ๆ als `---.-` und ฯลฯ als `-.---`. Die Anführungszeichen sind ein Zeichen der Tabelle, mit demselben Signal wie die internationalen.",
                },
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "Der Tabelle fehlen ฃ und ฅ, die nicht mehr geschrieben werden, und das ๅ von ฤๅ. Der Übersetzer sendet sie als die gleich lautenden Buchstaben: ฃ als ข, ฅ als ค, ๅ als า. Das ist eine eigene Entscheidung des Übersetzers.",
                },
                { chart: "sentAs" },
                {
                    p: "Die Tabelle stellt ฤ, ฤา, ฦ und ฦา in ein Feld mit einem Signal, `.-.--`. Als dieses eine Signal gesendet, würde ฤา als ฤ zurückgelesen, daher sendet der Übersetzer ฤา als ฤ und า. ฦ kommt als ฤ zurück. Zeichen zum Schreiben von Pali und Sanskrit wie ฺ und ํ sowie ฿ stehen nicht in der Tabelle und erscheinen als `#`.",
                },
                { h: "Ziffern und Satzzeichen" },
                {
                    p: "Das Handbuch sagt, die Ziffern seien die internationalen (2.5). Thailändische Ziffern (๐ … ๙) werden mit den Signalen von 0 … 9 gesendet und als 0 … 9 zurückgelesen. Das ist eine eigene Entscheidung des Übersetzers.",
                },
                { chart: "figures" },
                {
                    p: "Die übrigen Satzzeichen sind die des internationalen Standards (ITU-R M.1677-1). / ( = +, deren Signale thailändischen Buchstaben oder Zeichen gehören, werden nach einem Wechsel zu lateinischen Buchstaben gesendet.",
                },
                { h: "Thailändisch gemischt mit lateinischen Buchstaben" },
                {
                    p: "Abschnitt 2.7 des Handbuchs, „Senden einer Nachricht in gemischten Sprachen“, lässt vor Text in lateinischen Buchstaben „EG EG“ und vor Text auf Thailändisch „ท ท“ senden, und vor dem ersten Buchstaben einer Nachricht, die auf Thailändisch beginnt, kein „ท ท“. Der Übersetzer verwendet diese Signale: Er setzt sie dort, wo der Text zwischen thailändischen und lateinischen Buchstaben wechselt, und beim Lesen von Morsecode wechselt er bei ihnen die Tabelle. „EG EG“ wird nur als Signal gelesen, während Thailändisch gelesen wird, und „ท ท“ nur, während der internationale Code gelesen wird; auf der anderen Seite sind sie Buchstaben. Ziffern und Satzzeichen, deren Signale kein thailändischer Buchstabe hat, brauchen keinen Tabellenwechsel.",
                },
                {
                    p: "Das Handbuch beschränkt dies auf Nachrichtentexte und auf den eigenen Fernmeldeverkehr der Königlich Thailändischen Marine. Es für jeden Text zu verwenden, ist eine eigene Entscheidung des Übersetzers. Das Handbuch legt den Abstand zwischen den beiden Gruppen von „EG EG“ oder „ท ท“ nicht fest; der Übersetzer sendet sie mit einem Buchstabenabstand: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "Die Tasten „Zu Lateinisch“ und „Zu Thai“, die es unter den Tasten gibt, wenn „Tastenbelegung“ auf „Pro Zeichen“ oder „Beides“ steht, fügen diese Signale ein. Die thailändischen Tasten haben die Konsonanten in der Reihenfolge ก … ฮ und darunter die Vokalzeichen, Tonzeichen und Sonderzeichen: Eine thailändische Tastatur verteilt die Konsonanten auf zwei Ebenen.",
                },
                { h: "Zeitverhältnisse und Leerzeichen" },
                {
                    p: "Das Handbuch sagt, dass es die Längen und Abstände des thailändischen Morsecodes nicht festlegt (2.8.1). Der Übersetzer verwendet die des internationalen Standards.",
                },
                {
                    p: "Wo Wörter oder Sätze getrennt werden müssen, lässt das Handbuch das Leerzeichensignal `.--.--` senden (2.8.2). Der Übersetzer sendet ein Leerzeichen zwischen thailändischen Wörtern als dieses Signal und liest beim Lesen von Morsecode sowohl dieses Signal als auch einen Wortabstand als Leerzeichen. Die Taste ␣, die es unter den Tasten gibt, wenn „Tastenbelegung“ auf „Pro Zeichen“ oder „Beides“ steht, fügt dieses Signal ein.",
                },
                {
                    p: "Das Lehrbuch der Luftwaffe druckt das Leerzeichensignal als `.-..--`, ein Element anders als das der Marine. Ein drittes Dokument, das klärt, welches richtig ist, haben wir nicht gefunden. Der Übersetzer sendet das der Marine und liest beim Lesen von Morsecode beide als Leerzeichen.",
                },
                { h: "Quellen" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Königlich Thailändische Marine, Abteilung für Marinefernmeldewesen und Informationstechnik, 2012 – Website des Flottenausbildungskommandos der Marine",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 „สัญญาณมอร์สสากล และสัญญาณมอร์สไทย“ (S. 39–42): die Tabelle, Ziffern, gemischte Nachrichten, Zeitverhältnisse, das Leerzeichensignal",
                        },
                        {
                            title: "ยุคแรก (Die erste Epoche)",
                            by: "Königlich Thailändische Marine, Abteilung für Marinefernmeldewesen und Informationstechnik",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Thailändischer Morsecode seit dem 1. November 1912 (B.E. 2455) amtlich in Gebrauch",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Königlich Thailändische Luftwaffe, Direktion für Fernmeldewesen und Elektronik, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "„ประมวลสัญญาณมอร์สไทย“ (S. 27–29): die Signale von ็, ั้, ๆ, ฯลฯ und das Leerzeichensignal",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Stiftung der thailändischen Jugendenzyklopädie – eine auf königlichen Befehl erstellte Enzyklopädie, keine Vorschrift und kein Handbuch",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "„โทรคมนาคม (ภาคแรก)“, S. 269: die Tabelle „รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455“ und ihre Anmerkung – die Signale von ั้ und ๆ, und ไม้ไต่คู้ als Ziffer 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationale Fernmeldeunion (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Ziffern und Satzzeichen",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Spanisch",
            summary: "Telegrafenreglement der ITU (1958), Nr. 131",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Signale der spanischen Buchstaben, die dem internationalen Standard (ITU-R M.1677-1) fehlen – Á, Ñ, Ü und CH –, folgen Nr. 131 des Telegrafenreglements der Internationalen Fernmeldeunion (ITU) (Genf, 1958). É und die übrigen Buchstaben, die Ziffern, Satzzeichen und Zeitverhältnisse sind die des internationalen Standards. In den Gesetzen Spaniens haben wir keine Tabelle der Morsebuchstaben gefunden.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Davon nimmt der Übersetzer die spanischen Buchstaben Á, Ñ, Ü und CH in die spanische Tabelle auf. Nr. 131 gibt á und å ein Signal; auf Spanisch gelesen ist `.--.-` Á.",
                },
                CH,
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "Í, Ó und Ú haben kein Signal; sie werden als I, O und U, ohne ihre diakritischen Zeichen, gesendet und als diese zurückgelesen.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ und ¡ werden nicht gesendet: Keine Tabelle hat sie, und das ? oder ! am Satzende sagt dasselbe. Das ist eine eigene Entscheidung des Übersetzers. Das ! selbst, das der internationale Standard nicht hat, erscheint im Morsecode-Feld als `#`.",
                },
                { h: "Quellen" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Französisch",
            summary:
                "Polnisches Ministerium für Militärangelegenheiten, Morse-Anleitung (1928), französisches Alphabet",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Signale der französischen Buchstaben, die dem internationalen Standard (ITU-R M.1677-1) fehlen, À und Ç, folgen § 6 der „Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a“ (Anleitung zur Ausbildung im Senden und Empfangen von Morsezeichen, Łącz. 59), die das polnische Ministerium für Militärangelegenheiten 1928 herausgab. Ihre Tabelle stellt das polnische, französische, deutsche und russische Alphabet nebeneinander; die Spalte „Französisches Alphabet“ (Alfabet francuski) hat à und â `.--.-`, ç `-.-..`, ch `----` sowie é, è und ê `..-..`.",
                },
                {
                    p: "Ein Dokument des französischen Staates, das À und Ç Signale gibt, haben wir nicht gefunden, daher verwendet der Übersetzer das einer anderen Regierung. Zwei Handbücher des französischen Militärverlags Charles-Lavauzelle geben dieselben Signale: „Manuel du gradé du génie“ (1931) hat ç `-.-..` und, in einer Zeile, é è ê `..-..`; „Manuel du personnel des transmissions des corps de troupe“ der Hauptleute Robert und Dain (1935) hat à `.--.-`, ç `-.-..` und é `..-..`. Keines wurde vom französischen Kriegsministerium herausgegeben. Lesbare Signalvorschriften der französischen Armee haben wir nicht gefunden.",
                },
                {
                    p: "Dies sind die Signale, die die französische Armee zwischen den beiden Weltkriegen verwendete, keine an einer geltenden Regel geprüfte Tabelle. Die Regeln für Telegramme haben sie nicht: Die Buchstabentabellen der internationalen Telegrafenreglements (1928, 1958) haben weder à noch ç.",
                },
                { chart: "letters" },
                {
                    p: "Die Anleitung stellt à und â in ein Feld und é, è und ê in eines. Der Übersetzer sendet Â mit dem Signal von À sowie È und Ê mit dem Signal von É und liest sie als den ersten Buchstaben des Feldes zurück, À und É: TRÈS kommt als TRÉS zurück. Den ersten Buchstaben zurückzulesen, ist eine eigene Entscheidung des Übersetzers.",
                },
                {
                    p: "Ü `..--` steht nicht in der französischen Spalte der Anleitung. Es ist einer der Buchstaben, die Nr. 131 des Telegrafenreglements der ITU (Genf, 1958) „im Verkehr zwischen den Ländern, die sie zulassen“ erlaubt, und beide französischen Handbücher haben es. Das Französische schreibt es, daher steht es in der Tabelle. Das ä und ö der Handbücher sind keine französischen Buchstaben und werden weggelassen.",
                },
                {
                    p: "Das Signal von À, `.--.-`, ist das der optionalen Á und Å der ITU, und das Signal von Ç, `-.-..`, ist das des polnischen Ć. Wenn Morsecode zurück in Text übersetzt wird, daher unter „Morsecode-Sprache“ die Sprache wählen, in der er gelesen wird. Die Ziffern, Satzzeichen und Zeitverhältnisse sind die des internationalen Standards (ITU-R M.1677-1). Einige Satzzeichen der Handbücher entsprechen nicht dem heutigen Standard – der Punkt ist `......` – und werden nicht verwendet.",
                },
                CH,
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û und Ÿ haben kein Signal; sie werden ohne ihre diakritischen Zeichen gesendet, Œ als OE, und als diese Buchstaben zurückgelesen.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Quellen" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Polnisches Ministerium für Militärangelegenheiten (Ministerstwo Spraw Wojskowych), Warschau, 1928 – vom Zweiten Vizeminister für den Dienstgebrauch genehmigt, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 „Znaki Morse'a wg. kolejności alfabetycznej“ (S. 6–7) – die Spalte „Alfabet francuski“",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 – ein Handbuch eines französischen Militärverlags, Scan im Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "„Suppléments. I. Signaux Morse. 1° Alphabet Morse“ (S. 1071) – ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert und Capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 – ein Handbuch eines französischen Militärverlags, Scan im Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "„1re partie. Étude du Morse. 4° Lettres avec accent ou signe“ (S. 5) – ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Portugiesisch",
            summary: "Telegrafenreglement der ITU (1958), Nr. 131",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Das Signal des portugiesischen Buchstabens, der dem internationalen Standard (ITU-R M.1677-1) fehlt, Á, folgt Nr. 131 des Telegrafenreglements der ITU (Genf, 1958). Portugal veröffentlichte dieses Reglement auf Portugiesisch mit dem Dekret Nr. 43:367 von 1960, mit derselben Tabelle in seiner Nr. 131. É und die übrigen Buchstaben, die Ziffern, Satzzeichen und Zeitverhältnisse sind die des internationalen Standards.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Davon nimmt der Übersetzer den portugiesischen Buchstaben Á in die portugiesische Tabelle auf. Nr. 131 gibt á und å ein Signal; auf Portugiesisch gelesen ist `.--.-` Á.",
                },
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ und Ú haben kein Signal; sie werden ohne ihre diakritischen Zeichen gesendet und als diese Buchstaben zurückgelesen. In den geltenden Gesetzen Portugals oder Brasiliens haben wir keine Signale für sie gefunden.",
                },
                { chart: "sentAs" },
                {
                    p: "Die brasilianische Telegrafenordnung von 1901 (Dekret Nr. 4.053, Art. 138) gab unter den Buchstaben des internationalen Codes zwei weitere „im Inlandsdienst“ an: ç `-.-..` und ão `..-.-`. Spätere Ordnungen haben sie nicht. Die Post- und Fernmeldeordnung von 1951 (Dekret Nr. 29.151, Art. 161; 1979 aufgehoben) nennt als Buchstaben eines Telegramms A bis Z und lässt die Akzente von Buchstaben weg, wo der Apparat sie nicht wiedergeben kann. Die portugiesische Telegrafenordnung von 1922 (Dekret Nr. 8.069, Art. 195) erlaubt nur die für den internationalen Dienst zugelassenen Signale und keinen Ersatz und keine Änderung davon. Daher lässt der Übersetzer die Signale von 1901 weg und sendet Ç als C und Ã als A.",
                },
                PLAIN,
                { h: "Quellen" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Portugiesisches Kommunikationsministerium, Diário do Governo, 30. November 1960 – Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "Nr. 131 (S. 2628) – Buchstaben und Signale zwischen Ländern, die sie zulassen",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Dekret des Präsidenten Brasiliens – Gesetzgebungsportal des Bundessenats. Die Tabelle wurde im Scan der „Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901“, Teil II, S. 677 gelesen",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Art. 138 – die Signale des Morseapparats; „No serviço interior tem mais“, ç und ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Portugiesisches Ministerium für Handel und Kommunikation, Diário do Govêrno, Serie I, Nr. 54 – Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Art. 195 (S. 280) – nur die für den internationalen Dienst zugelassenen Signale, ohne Ersatz oder Änderung",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Deutsch",
            summary: "Telegrafenreglement der ITU (1958), Nr. 131",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Signale der deutschen Buchstaben, die dem internationalen Standard (ITU-R M.1677-1) fehlen – Ä, Ö, Ü und CH –, folgen Nr. 131 des Telegrafenreglements der ITU (Genf, 1958). Die übrigen Buchstaben, die Ziffern, Satzzeichen und Zeitverhältnisse sind die des internationalen Standards. In den Gesetzen Deutschlands haben wir keine Tabelle der Morsebuchstaben gefunden.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Davon nimmt der Übersetzer die deutschen Buchstaben Ä, Ö, Ü und CH in die deutsche Tabelle auf. Æ und Ø werden mit den Signalen von Ä und Ö gesendet, die Nr. 131 ihnen gibt, und als Ä und Ö zurückgelesen.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Keines der Morse-Dokumente, die wir gelesen haben, hat ein Signal für ß. Das „Amtliche Regelwerk der deutschen Rechtschreibung“ (2024) sagt in § 25 E2: Steht kein ß zur Verfügung, schreibt man ss. Der Übersetzer folgt dem, sendet ß als zwei s und liest es als SS zurück. Dass SS in Großbuchstaben geschrieben werden darf, steht in E3 desselben Regelwerks.",
                },
                { chart: "sentAs" },
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "Buchstaben mit diakritischen Zeichen, die der deutschen Tabelle fehlen, wie Á und Ñ, werden ohne diese Zeichen gesendet.",
                },
                PLAIN,
                { h: "Quellen" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Rat für deutsche Rechtschreibung – Abdruck des Niedersächsischen Kultusministeriums",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss, wenn kein ß zur Verfügung steht; E3, SS in Großbuchstaben",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Polnisch",
            summary: "Polnisches Ministerium für Post und Telegrafie, Erlass von 1919",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Signale der polnischen Buchstaben Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż und Ź folgen dem Erlass des polnischen Ministeriums für Post und Telegrafie vom 12. September 1919, „Ergänzung des Telegrafenalphabets für Morseapparate“ (Nr. 22515/265/VIII). Da dem Morsealphabet der internationalen Telegrafenreglements diese neun polnischen Buchstaben fehlten, was die Wörter von Telegrammen entstellte, ließ der Erlass ihre Signale in Inlandstelegrammen verwenden. Polnische Telegramme ins Ausland waren weiterhin im internationalen Alphabet zu senden.",
                },
                { chart: "letters" },
                {
                    p: "W. Jasińskis Lehrbuch der Telegrafie, um 1929 von der Direktion für Post und Telegrafie in Warschau herausgegeben, zitiert den Erlass und druckt ein „polnisch-lateinisches Alphabet der Morse-Telegrafenzeichen (37)“: die internationalen Buchstaben, diese neun sowie CH und Ü, wobei Ą und Ä, Ę und É, Ó und Ö jeweils an einer Stelle stehen. Die polnische Tabelle des Übersetzers folgt diesen 37: Ä, É und Ö werden mit den Signalen von Ą, Ę und Ó gesendet und als Ą, Ę und Ó zurückgelesen.",
                },
                {
                    p: "Die Signale von Ą, Ń und Ó sind die der optionalen Buchstaben Ä, Ñ und Ö der ITU, und das von Ę ist das des internationalen É. Ć, Ł, Ś, Ż und Ź haben Signale, die keine andere Tabelle hat. Wenn Morsecode zurück in Text übersetzt wird, daher unter „Morsecode-Sprache“ die Sprache wählen, in der er gelesen wird. Die Ziffern, Satzzeichen und Zeitverhältnisse sind die des internationalen Standards (ITU-R M.1677-1).",
                },
                CH,
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "Jeder polnische Buchstabe hat ein Signal. Buchstaben anderer Sprachen mit diakritischen Zeichen, die der polnischen Tabelle fehlen, wie Á und Ñ, werden ohne diese Zeichen gesendet.",
                },
                PLAIN,
                { h: "Quellen" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Polnisches Ministerium für Post und Telegrafie, 12. September 1919 – Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 Nr. 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Pos. 4 (S. 7) – die Signale der neun Buchstaben, für den Inlandsverkehr",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Direktion für Post und Telegrafie in Warschau, um 1929 – Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "S. 7, der Erlass von 1919; S. 9, „Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)“",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Niederländisch",
            summary: "Telegrafenreglement der ITU (1958), Nr. 131",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Signale der niederländischen Buchstaben, die dem internationalen Standard (ITU-R M.1677-1) fehlen – Ä, Ö und Ü –, folgen Nr. 131 des Telegrafenreglements der ITU (Genf, 1958). Die Niederlande veröffentlichten dieses Reglement im französischen Original und in niederländischer Übersetzung in ihrer Vertragssammlung (Tractatenblad) 1959 Nr. 190, mit derselben Tabelle in Nr. 131. É und die übrigen Buchstaben, die Ziffern, Satzzeichen und Zeitverhältnisse sind die des internationalen Standards.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Davon nimmt der Übersetzer Ä, Ö und Ü in die niederländische Tabelle auf. Æ und Ø werden mit den Signalen von Ä und Ö gesendet, die Nr. 131 ihnen gibt, und als Ä und Ö zurückgelesen.",
                },
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "Ë und Ï haben kein Signal; sie werden als E und I, ohne ihre diakritischen Zeichen, gesendet und als diese zurückgelesen. Ebenso andere Buchstaben mit Akzent wie È und Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Quellen" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Königreich der Niederlande, 1959 – officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "Nr. 131 (S. 211) – das französische Original und die niederländische Übersetzung",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Schwedisch",
            summary: "Telegrafenreglement der ITU (1958), Nr. 131",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Signale der schwedischen Buchstaben Å, Ä und Ö folgen Nr. 131 des Telegrafenreglements der ITU (Genf, 1958). É und die übrigen Buchstaben, die Ziffern, Satzzeichen und Zeitverhältnisse sind die des internationalen Standards (ITU-R M.1677-1). In den Gesetzen Schwedens haben wir keine Tabelle der Morsebuchstaben gefunden.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Davon nimmt der Übersetzer Å, Ä und Ö in die schwedische Tabelle auf. Nr. 131 gibt á und å ein Signal; auf Schwedisch gelesen ist `.--.-` Å. Æ und Ø werden mit den Signalen von Ä und Ö gesendet, die Nr. 131 ihnen gibt, und als Ä und Ö zurückgelesen.",
                },
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "Jeder schwedische Buchstabe hat ein Signal. Buchstaben mit diakritischen Zeichen, die der schwedischen Tabelle fehlen, wie Á und Ü, werden ohne diese Zeichen gesendet.",
                },
                PLAIN,
                { h: "Quellen" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Türkisch",
            summary:
                "Telegrafenreglement der ITU (1958), Nr. 131; Lernmodul des türkischen Ministeriums für Nationale Bildung (2012)",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Die Signale der türkischen Buchstaben Ö und Ü folgen Nr. 131 des Telegrafenreglements der ITU (Genf, 1958). Türkiye veröffentlichte dieses Reglement in seinem Amtsblatt (Resmî Gazete) Nr. 12163 vom 29. November 1965, auf Türkisch neben dem französischen Text, mit derselben Tabelle in seiner Nr. 131. Die übrigen Buchstaben, die Ziffern, Satzzeichen und Zeitverhältnisse sind die des internationalen Standards (ITU-R M.1677-1).",
                },
                {
                    p: "Das Signal von Ş, `----`, folgt „Mors Kodlu Haberleşme“ (Kommunikation mit Morsecode, 2012), einem Modul für Berufsschulen des Ministeriums für Nationale Bildung (MEB) in Türkiye. Das Modul sagt, Länder hätten dem Morsealphabet für ihren örtlichen Verkehr Buchstaben ihrer eigenen Alphabete hinzugefügt, und in Türkiye seien Buchstaben wie Ş, Ö und Ü hinzugefügt worden. Die Tabelle in seiner Abbildung 1.2 hat Ş `----`, Ö `---.` und Ü `..--`. „Haberleşme Teknikleri“ (Kommunikationstechniken, 2015) des Ministeriums hat dieselbe Abbildung. Die Abbildung sagt nicht, woher ihre Tabelle stammt. In den Gesetzen von Türkiye und in seinem Amtsblatt haben wir kein Signal für Ş gefunden.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Davon nimmt der Übersetzer Ö und Ü in die türkische Tabelle auf. Ø wird mit dem Signal von Ö gesendet, das Nr. 131 ihm gibt, und als Ö zurückgelesen.",
                },
                {
                    p: "`----` ist in Nr. 131 das Signal von CH, und die Tabelle im Amtsblatt von Türkiye hat es als ch. Das Türkische schreibt kein ch. Auf Türkisch gelesen ist `----` Ş.",
                },
                { h: "Buchstaben, die nicht in der Tabelle stehen" },
                {
                    p: "Ç und Ğ haben kein Signal; sie werden als C und G, ohne ihre diakritischen Zeichen, gesendet und als diese zurückgelesen. Auch die Tabelle des Ministeriums hat keine Zeile für Ç, Ğ oder İ. Das punktlose ı wird mit dem Signal von I, `..`, gesendet. Im Türkischen ist der Großbuchstabe von ı I und der von i İ; beide werden als `..` gesendet und als I zurückgelesen. Das ist eine eigene Entscheidung des Übersetzers.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Quellen" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Amtsblatt von Türkiye – der Beschluss (Kararname) zur Genehmigung der dem Internationalen Fernmeldevertrag beigefügten Telegrafen- und Telefonreglements",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "Nr. 131 (S. 11) – Buchstaben und Signale zwischen Ländern, die sie zulassen, auf Türkisch neben dem französischen Text",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Türkisches Ministerium für Nationale Bildung (Millî Eğitim Bakanlığı), Ankara, 2012 – ein Modul für Berufsschulen",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "S. 5, „ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir“; S. 6, Abbildung 1.2 „Mors alfabesi“",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Türkisches Ministerium für Nationale Bildung (Millî Eğitim Bakanlığı), Ankara, 2015 – ein Modul für Berufsschulen",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Abbildung 2.2 „Mors alfabesi“ – dieselbe Tabelle",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Vietnamesisch",
            summary: "Telegrafische Schreibweise – Dekret Nr. 44-CP (1961) des Regierungsrats Vietnams, Artikel 30",
            blocks: [
                { h: "Grundlage" },
                {
                    p: "Wir haben kein Dokument gefunden, das eine Morsetabelle für Vietnamesisch festlegt. Die vietnamesischen Telegrafenvorschriften ließen ein Telegramm, das seine diakritischen Zeichen nicht schreibt, die Buchstaben mit diakritischen Zeichen und die Tonzeichen mit den Buchstaben A bis Z ausschreiben. Der Übersetzer nennt diese Schreibung die telegrafische Schreibweise. Er schreibt vietnamesische Buchstaben in der telegrafischen Schreibweise aus und sendet sie mit den Signalen des internationalen Standards (ITU-R M.1677-1). Die Buchstaben, Ziffern, Satzzeichen und Zeitverhältnisse sind die des internationalen Standards.",
                },
                {
                    p: "Die Schreibweise ist die von Artikel 30 der Ordnung über Betrieb und Nutzung von Telegraf und Telefon, erlassen mit Dekret Nr. 44-CP vom 24. April 1961 des Regierungsrats Vietnams (Hội đồng Chính phủ). Der Artikel verlangt, dass ein auf Vietnamesisch geschriebenes Telegramm seine diakritischen Zeichen deutlich trägt oder andernfalls anstelle der Zeichen die Buchstaben unten verwendet.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Da đ als D geschrieben wird, wird ein d ohne Zeichen als Z geschrieben. Ư ist W und ơ ist OW, die beiden zusammen, ươ, aber WO. So geht Việt Nam als VIEETJ NAM, Đức als DWCS, du lịch als ZU LICHJ und người als NGWOIF.",
                },
                { h: "Die Vorschriften heute" },
                {
                    p: "Diese Vorschriften wurden durch die des Dekrets Nr. 94-CP (1973) ersetzt. Deren Artikel 32 sagt nur, dass ein Telegramm auf Vietnamesisch diakritische Zeichen tragen oder Buchstaben anstelle der Zeichen verwenden muss, und nennt die Buchstaben nicht. Der Übersetzer hat beide Dekrete so gelesen, wie eine private Rechtsdatenbank sie abschreibt; ein Bild des Amtsblatts haben wir nicht gefunden. Ebenso wenig haben wir eine geltende Regel gefunden, die diese Schreibweise festlegt: So wurde Text zur Zeit des Telegrafen gesendet; es ist keine geltende Regel.",
                },
                { h: "Was der Übersetzer festgelegt hat" },
                {
                    p: "Was die Vorschriften nicht sagen, hat der Übersetzer festgelegt.",
                },
                {
                    list: [
                        "Wohin der Buchstabe eines Tonzeichens kommt – die Vorschriften sagen nur, dass ein Buchstabe anstelle eines Tonzeichens steht, nicht, wo der Buchstabe hingesetzt wird. Der Übersetzer setzt ihn ans Wortende: Die Buchstaben des Wortes bleiben in der Reihenfolge, in der sie geschrieben werden, und der Buchstabe des Tons folgt ihnen (Hoàng als HOANGF). In Wörtern, die mit Bindestrichen verbunden sind, kommt er ans Ende jedes Teils (Tổng-chủ-giáo als TOONGR-CHUR-GIAOS).",
                        "Text mit Wörtern einer anderen Sprache – die Vorschriften sprechen von einem auf Vietnamesisch geschriebenen Telegramm und sagen nicht, was mit Wörtern einer anderen Sprache geschieht. Hat ein Text überhaupt kein vietnamesisches Zeichen, geht der Übersetzer davon aus, dass nichts auszuschreiben ist, und sendet ihn wie geschrieben, sein d als D (radio als RADIO). Hat er auch nur eines, nimmt der Übersetzer den Text als Vietnamesisch und sendet jedes d als Z, auch in einem Wort einer anderen Sprache (đài radio als DAIF RAZIO).",
                        "Jeder Text, der in Morsecode übersetzt wird – die Vorschriften betreffen Telegramme. Ihre Schreibweise für jeden Text zu verwenden, der in Morsecode übersetzt wird, ist eine eigene Entscheidung des Übersetzers.",
                    ],
                },
                {
                    p: "Morsecode wird als die Buchstaben der Schreibweise zurückgelesen: `...- .. . . - .---` ist VIEETJ. Wir haben kein Dokument gefunden, das Regeln für die Rückverwandlung der Schreibweise in Buchstaben mit diakritischen Zeichen festlegt. Ob OO ein Ô oder zwei Buchstaben O ist und ob ein S am Wortende ein Ton oder ein Buchstabe ist, lässt sich nur erkennen, wenn man das Wort kennt, daher verwandelt der Übersetzer sie nicht zurück.",
                },
                {
                    p: "Buchstaben werden in der telegrafischen Schreibweise ausgeschrieben, wenn die „Morsecode-Sprache“ Vietnamesisch ist. In einer anderen Sprache gelesen, gehen vietnamesische Buchstaben ohne ihre diakritischen Zeichen (Việt als VIET). Im Vietnamesischen ist É ein E mit dem Ton sắc, daher geht es als E und ein S am Wortende, nicht als das É `..-..` des internationalen Standards. Ein Buchstabe mit einem Zeichen, das das Vietnamesische nicht schreibt (Ñ, Ü), wird ohne das Zeichen gesendet.",
                },
                {
                    p: "Der Übersetzer nimmt eine Folge lateinischer Buchstaben als ein Wort. Wo Wörter nicht getrennt geschrieben sind und eines zwei Tonzeichen hat, kommen beide Buchstaben der Reihe nach an sein Ende (Hànội als HANOOIFJ).",
                },
                { h: "Quellen" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Regierungsrat (Hội đồng Chính phủ) der Demokratischen Republik Vietnam; 1973 ersetzt – abgeschrieben von der privaten Rechtsdatenbank caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artikel 30 der Ordnung – die anstelle der Zeichen verwendeten Buchstaben",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Regierungsrat (Hội đồng Chính phủ) der Demokratischen Republik Vietnam – abgeschrieben von der privaten Rechtsdatenbank caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artikel 2 – ersetzt die Ordnung von 1961; Artikel 32 der Telegrafenordnung, „phải đánh dấu hoặc dùng chữ cái thay dấu“",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Buchstaben",
        figures: "Ziffern",
        marks: "Satz- und Sonderzeichen",
        signals: "Signale",
        consonants: "Konsonanten",
        vowels: "Vokale",
        joined: "Buchstaben, die als ihre Bestandteile gesendet werden",
        kana: "Kana",
        voiced: "Kana, die mit ゛ oder ゜ gesendet werden",
        sentAs: "Buchstaben, die nicht in der Tabelle stehen und als andere gesendet werden",
        tones: "Tonzeichen",
        signs: "Sonderzeichen",
    },
    signals: {
        understood: "Verstanden",
        error: "Fehler",
        invitationToTransmit: "Aufforderung zum Senden",
        wait: "Warten",
        endOfWork: "Schluss der Arbeit",
        starting: "Startsignal",
    },
    code: "Signal",
    sameAs: "Im internationalen Code",
    madeOf: "Gesendet als",
};
