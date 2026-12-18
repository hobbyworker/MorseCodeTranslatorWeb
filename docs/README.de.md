<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-Symbol"></p>

<h1 align="center">Morse Code Translator für das Web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/de/services/morse-code-translator/">Website</a> · <a href="https://hobbyworker.me/de/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <b>Deutsch</b> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Eine Webkomponente, die Text in Morsecode und Morsecode wieder in Text verwandelt, ihn als Ton abspielt, den Ton als
WAV-Datei speichert und Morsecode von Tasten, von einer Morsetaste, die man gedrückt hält, aus einer Audiodatei oder vom
Mikrofon liest. Neben dem internationalen Code schreibt und liest sie den Morsecode von 16 weiteren Sprachen –
Koreanisch, Japanisch, Chinesisch (zwei Codebücher), Russisch, Arabisch, Thai, Vietnamesisch und acht Sprachen mit
lateinischen Buchstaben –, jede nach einer Tabelle aus einem Standard, einer Vorschrift oder einem Handbuch, die im Tool
und [weiter unten](#morsecode-sprachen-und-ihre-quellen) genannt wird. Alles geschieht im Browser: Was getippt wird,
die gewählten Audiodateien und was das Mikrofon hört, werden nie irgendwohin gesendet.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator im Tab Translate: „KOREA 한국“ im Textfeld und sein Morsecode im Morsecode-Feld, das Anfangssignal -.-.- vor den lateinischen Buchstaben und noch einmal vor dem Hangul. Unter dem Textfeld die Morsecode-Sprache, 한국어 (Koreanisch), und ihre Quelle, Koreas Vorschrift über den Betrieb von Funkstellen, Anhang 1; unter dem Morsecode-Feld Notation, Play, WAV und die Wiedergabegeschwindigkeit. Darunter die Wege, Morsecode einzugeben – Keys, Telegraph key, Audio file, Microphone – mit den Tasten: Punkt, Strich, Buchstabenabstand, Silbenabstand, Wortabstand und Rücktaste">
  </picture>
</p>

| Eingabe       | Morsecode-Sprache          | Morsecode                                                     | Zurückgelesen  |
| ------------- | -------------------------- | ------------------------------------------------------------- | -------------- |
| SOS           | International (lateinisch) | `... --- ...`                                                 | SOS            |
| Hello, world! | International (lateinisch) | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | Koreanisch                 | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | Koreanisch                 | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | Japanisch                  | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | Japanisch                  | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | Russisch                   | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | Arabisch                   | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | Thai                       | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | Chinesisch (vereinfacht)   | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | Chinesisch (traditionell)  | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | Vietnamesisch              | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | Deutsch                    | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | Spanisch                   | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | Polnisch                   | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | Türkisch                   | `---- . -.- . .-.`                                            | ŞEKER          |

- **In beide Richtungen** – ein Textfeld und ein Morsecode-Feld; man tippt in eines, und das andere folgt sofort. Ein
  Zeichen ohne Signal erscheint im Morsecode-Feld als `#` (das `!` oben), und ein Signal, das kein Zeichen ist,
  erscheint im Textfeld als `#`. Text wird Zeichen für Zeichen zu Morsecode, jedes aus der Tabelle, in der es steht,
  sodass auch Text mit gemischten Schriften übertragen wird.
- **Ton** – **Play** spielt das Morsecode-Feld als 600-Hz-Ton mit der Wiedergabegeschwindigkeit ab (5 bis 40 Wörter
  pro Minute, anfangs 20). **WAV** (Download WAV) speichert denselben Ton als `morse-code.wav`: 16-Bit-PCM, ein Kanal,
  8.000 Hz, mit 0,2 Sekunden Stille davor und danach. Das Tool erzeugt die Samples selbst, daher ist die Datei in jedem
  Browser gleich.
- **Keys** (Tasten) – Tastenkappen unter den Feldern, die Morsecode eingeben. **What the keys hold**: **Dot and dash**
  (mit den Abständen und einer Rücktaste), **Per character** (eine Taste für jedes Zeichen der Morsecode-Sprache, mit
  seinem Signal darauf) oder **Both**. Beim Koreanischen kommt ein Silbenabstand hinzu. Bei **Per character** haben die
  Sprachen mit einem Umschaltsignal eine Taste dafür: **Hangul/Latin**, **To Latin**, **To kana**, **To Cyrillic**,
  **To Arabic**, **To Thai**.
- **Telegraph key** (Morsetaste) – eine große Taste: Sie tönt, solange man sie gedrückt hält; ein kurzer Druck ist ein
  Punkt, ein langer ein Strich. Sobald sie ausgewählt ist, funktioniert auch die Leertaste. Sie liest im Tempo der Hand
  (**Follow the hand**, beginnend bei 12 Wörtern pro Minute) oder mit **Set speed** (fester Geschwindigkeit), getrennt
  von der Wiedergabegeschwindigkeit.
- **Audio file** (Audiodatei) – eine Aufnahme von Morsecode wählen: Das Tool findet den Ton (zwischen 200 und
  3.000 Hz) und die Geschwindigkeit selbst, aus der ganzen Aufnahme, und sagt, was es gelesen hat („Read at 600 Hz, 20
  words a minute.“). Es liest jede Audiodatei, die der Browser öffnen kann; Chrome öffnete WAV, MP3, M4A (AAC), Ogg
  (Opus) und FLAC. Eine Datei, die das Tool gespeichert hat, wird so zurückgelesen, wie sie war, bei 5 bis 40 Wörtern
  pro Minute.
- **Microphone** (Mikrofon) – was das Mikrofon hört, kommt laufend ins Morsecode-Feld. Es liest mit der
  Geschwindigkeit, die es findet (**Follow the sender**), oder mit **Set speed** (anfangs 20 Wörter pro Minute): Da es
  hört, was gerade ankommt, kann es nicht wie bei einer Datei die ganze Nachricht abwarten, um die Geschwindigkeit zu
  finden, und unter 10 Wörtern pro Minute liest das Mitgehen die ersten Buchstaben falsch. Das Zuhören endet, wenn ein
  Ton abgespielt wird, und das Abspielen endet, wenn das Zuhören beginnt.
- **Morse code language** (Morsecode-Sprache) – unter dem Textfeld: die Tabelle, mit der Morsecode zurückgelesen wird,
  denn ein Signal verrät nichts über die Schrift, in der es gesendet wurde – `.-` ist A im internationalen Code, ㅗ im
  Koreanischen, イ im Japanischen, А im Russischen, ا im Arabischen und า im Thai. Anfangs ist sie die Sprache der Seite,
  wenn es für diese eine Tabelle gibt, sonst der internationale Code; schreibt man Text, den die gewählte Sprache nicht
  zurücklesen kann, wechselt sie zu der Sprache, die es kann. Die Zeile darunter nennt die Quelle der Tabelle und öffnet
  ihre Seite in den Erläuterungen.
- **Layout** und **Notation** – die beiden Felder nebeneinander oder untereinander, jedes von beiden zuerst; Punkte und
  Striche als `.` `-` oder `·` `−` geschrieben. Die Felder sind gleich hoch und halten ihr Ende sichtbar, während
  Morsecode hineinkommt.
- **Guide** (Erläuterungen) – der zweite Tab: eine Seite für jede Sprache, mit dem, woran sich ihre Tabelle hält, der
  Tabelle, gezeichnet aus genau der Tabelle, die das Tool verwendet, dem, was das Tool entschieden hat, wo kein Dokument
  etwas sagt, und den Quellen.

<p align="center"><img src="../.github/keys.png" width="720" alt="Der Tab Translate mit „NHKテレビ“ im Textfeld, der Morsecode-Sprache 日本語 (Japanisch) und What the keys hold auf Per character: Tastenkappen für die Ziffern, die Kana in der Reihenfolge der Gojūon-Tafel, die Zeichen für Stimmhaftigkeit und Halbstimmhaftigkeit und die Satzzeichen, jede mit ihrem Signal darunter, dann To Latin, Word space und die Rücktaste"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Der Tab Guide, geöffnet bei Japanisch: links die Liste der Sprachen, jede mit ihrer Quelle darunter; rechts, woran sich die Tabelle hält – Anhangstabelle 1 der japanischen Betriebsregeln für Funkstellen – und die Tafel der Kana, jedes mit seinem Signal und dem internationalen Buchstaben, der dasselbe Signal hat"></p>

Die Oberfläche des Tools und seine Erläuterungen gibt es in 22 Sprachen; sie richten sich nach der Sprache der Seite, in
der sie stehen. Bei anderen Sprachen erscheint Englisch. Seine Farben folgen der Hell- oder Dunkel-Einstellung des
Geräts – oder der Einstellung der Seite, wenn die Seite sie weitergibt.

Der Quellcode in diesem Repository steht unter der MIT-Lizenz. Die Nummern der beiden chinesischen Codebücher in
`src/data/codebook-tables.ts` sind Daten aus der Unicode Han Database (Unicode License v3) und den Zuordnungstabellen
von CNS 11643 (Open Government Data License, version 1.0) – siehe [`licenses/data.txt`](../licenses/data.txt). Das
Symbol ganz oben dient nur der Anschauung: Es fällt nicht unter die MIT-Lizenz, sondern unter CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), und Builds aus diesem Repository enthalten es nicht.

## Morsecode-Sprachen und ihre Quellen

Jede Tabelle, die das Tool verwendet, stammt aus einem Dokument – einem Standard, einem Gesetz oder einer Vorschrift
oder einem Handbuch –, das im Original gelesen wurde; kein Signal ist aus dem Gedächtnis geschrieben. Wo die Dokumente
nicht sagen, wie etwas zu tun ist (wie ein Buchstabe gesendet wird, der in einer Tabelle fehlt, wie man in einem Text
zwischen zwei Tabellen wechselt), entscheidet das Tool, und seine Erläuterungen sagen, dass es das getan hat. Die
Erläuterungen im Tool haben eine Seite für jede Sprache, mit denselben Quellen und den vollständigen Tabellen.

| Morsecode-Sprache                                            | Tabelle                                                                                                     | Wechsel zu lateinischen Buchstaben und zurück |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| International (lateinisch)                                   | Empfehlung ITU-R M.1677-1 (2009)                                                                            | —                                             |
| Koreanisch                                                   | 「무선국의 운용 등에 관한 규정」 (Republik Korea), Anhang 1                                                 | `-.-.-` in beide Richtungen                   |
| Japanisch                                                    | 「無線局運用規則」 (Japan), Anhangstabelle 1, 和文                                                          | ラタ `...-.` und ホレ `-..---`                |
| Chinesisch (vereinfacht)                                     | Vierstellige Nummern aus 「标准电码本（修订本）」 (1983)                                                    | — (die Ziffern sind international)            |
| Chinesisch (traditionell)                                    | Vierstellige Nummern aus 「電碼新編」 (1976)                                                                | — (die Ziffern sind international)            |
| Russisch                                                     | Ministerium für Zivilluftfahrt der UdSSR, Leitfaden zur internationalen Luftfahrt-Telekommunikation (1974)  | `-.-.-` in beide Richtungen                   |
| Arabisch                                                     | Kriegsministerium der USA, TM 11-459 (1943), Anhang VII                                                     | `-.-.-` in beide Richtungen                   |
| Thai                                                         | Königlich Thailändische Marine, Handbuch der Kommunikationsverfahren der Marine (2012), 203.2               | EG EG und ท ท                                 |
| Vietnamesisch                                                | Telegrafische Schreibweise des Dekrets Nr. 44-CP (1961), Artikel 30, gesendet im internationalen Code       | —                                             |
| Spanisch, Portugiesisch, Deutsch, Niederländisch, Schwedisch | Telegrafenvorschriften der ITU (Genf, 1958), Nr. 131                                                        | —                                             |
| Türkisch                                                     | Telegrafenvorschriften der ITU (1958), Nr. 131, und das Modul des Ministeriums für Nationale Bildung (2012) | —                                             |
| Polnisch                                                     | Polnisches Ministerium für Post und Telegrafen, Anordnung vom 12. September 1919                            | —                                             |
| Französisch                                                  | Polnisches Ministerium für Militärangelegenheiten, Anleitung zum Senden und Empfangen von Morse (1928), § 6 | —                                             |

### Zeitmaß, Geschwindigkeit und Schreibweise

- **Zeitmaß** – die Längen aus Abschnitt 2 der Empfehlung ITU-R M.1677-1: Ein Strich ist drei Punkte lang; der Abstand
  zwischen den Teilen eines Buchstabens ist ein Punkt, zwischen Buchstaben drei, zwischen Wörtern sieben. Der Ton wird
  mit diesen Längen abgespielt, und die Audiodatei, das Mikrofon und die Morsetaste werden nach denselben Verhältnissen
  gelesen.
- **Geschwindigkeit** – die Empfehlung legt keine fest. „Wörter pro Minute“ zählt, wie oft in einer Minute das Wort
  PARIS gesendet würde: PARIS ist mit dem Abstand danach 50 Punkte lang, also dauert ein Punkt bei 20 Wörtern pro Minute
  60 Millisekunden.
- **Schreibweise** – die Empfehlung sagt nicht, wie Morsecode aufgeschrieben wird. Das Tool schreibt einen Punkt als `.`
  und einen Strich als `-` (oder `·` `−`), ein Leerzeichen zwischen Buchstaben und `/` zwischen Wörtern. Im
  Morsecode-Feld nimmt es auch Punkte an, die als `·` oder `•` geschrieben sind, Striche als `−`, `–` oder `_`, und
  Wörter, die durch `|` oder durch drei oder mehr Leerzeichen getrennt sind.

### International (lateinisch)

- **Tabelle** – die Buchstaben, Ziffern, Satzzeichen und Signale aus Abschnitt 1.1 der Empfehlung ITU-R M.1677-1 und
  nichts, was dort fehlt. Das Multiplikationszeichen × wird als X gesendet (3.2), und „Aufforderung zum Senden“ ist das
  Signal von K; beide werden als der Buchstabe zurückgelesen.
- **Vom Tool entschieden** – ein Zeichen, das in der Empfehlung fehlt (`!` `&` `$` `;` `%` und andere), wird zu `#`.
  Ein lateinischer Buchstabe mit diakritischen Zeichen, die dort fehlen (à, ç, ñ, ö und andere), wird ohne seine
  diakritischen Zeichen gesendet – ß als ss (§ 25 E2 des amtlichen Regelwerks der deutschen Rechtschreibung), đ als d,
  œ als o und e. Ein Buchstabe, der ein eigener Buchstabe ist und nicht ein Buchstabe mit einem diakritischen Zeichen
  darauf, wie Ł, wechselt die Morsecode-Sprache zu einer, die ihn hat.
- **Quelle** – [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en),
  Internationale Fernmeldeunion (ITU), Oktober 2009: 1.1 Buchstaben, Ziffern, Satzzeichen und Signale; 2 Zeitmaß;
  3.2 das Multiplikationszeichen.

### Koreanisch

- **Tabelle** – Anhang 1 von 「무선국의 운용 등에 관한 규정」 (Vorschrift über den Betrieb von Funkstellen, eine
  Bekanntmachung des Zentralen Funkverwaltungsamts Koreas), „1. Morsecode für die Funktelegrafie – A. Koreanisch“:
  14 Konsonanten und 12 Vokale. Jeder ist das Signal eines lateinischen Buchstabens des internationalen Codes (`.-` ist
  dort A und hier ㅗ). Ziffern und Satzzeichen sind die internationalen.
- **Vom Tool entschieden**
  - Die Tafel hat kein Signal für die Doppelkonsonanten ㄲ ㄸ ㅃ ㅆ ㅉ oder die Vokale ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ; die
    koreanische Rechtschreibung führt sie in Artikel 4, Anmerkung 1, als Buchstaben auf, die „durch Kombination von zwei
    oder mehr Buchstaben geschrieben“ werden. Jeder wird als die Buchstaben gesendet, aus denen er besteht, in der
    Schreibreihenfolge (ㅙ als ㅗ ㅐ), und ebenso eine Konsonantengruppe im Silbenauslaut (ㄳ ㄺ …).
  - Die Vorschrift legt den Abstand zwischen Silben nicht fest. Die koreanische Ausgabe von „Ethics and Operating
    Procedures for the Radio Amateur“ der IARU vermerkt fünf Punkte zwischen Hangul-Zeichen; das Tool lässt drei Punkte
    zwischen Buchstaben, fünf zwischen Silben und sieben zwischen Wörtern und schreibt Silben mit zwei Leerzeichen
    Abstand. Morsecode ohne Silbenabstände wird so zu Silben zusammengesetzt, wie es eine koreanische Tastatur tut,
    sodass ein Doppelkonsonant anders herauskommen kann (`-.- . .-- .-- .` ist 아빠 oder 압바).
  - Wo der Text zwischen Hangul und lateinischen Buchstaben wechselt, wird das Anfangssignal `-.-.-` gesendet – das
    Anfangssignal des internationalen Codes und das „Signal zum Beginn der Kommunikation“ (통신개시의 신호) der
    Vorschrift, in keiner der beiden Tabellen ein Zeichen –, und beim Lesen wird an ihm gewechselt. Das ist das eigene
    Vorgehen des Tools, kein Signal, das die Vorschrift dafür festlegt.
- **Quellen**
  - [무선국의 운용 등에 관한 규정 (Vorschrift über den Betrieb von Funkstellen)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정),
    Zentrales Funkverwaltungsamt, Republik Korea – Korea Law Information Center: Anhang 1, „1. Morsecode für die
    Funktelegrafie“, A. Koreanisch; das „Signal zum Beginn der Kommunikation“ unter ihren Zeichen.
  - [한글 맞춤법 (Koreanische Rechtschreibung)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    Bekanntmachung 2017-12 des Ministeriums für Kultur, Sport und Tourismus – Nationales Institut für koreanische
    Sprache: Artikel 4, Anmerkung 1.
  - [아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, koreanische Ausgabe)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    International Amateur Radio Union (IARU): Seite 25, die Anmerkung des Übersetzers zum Abstand zwischen
    Hangul-Zeichen.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: das Anfangssignal;
    Ziffern und Satzzeichen.

### Japanisch

- **Tabelle** – Anhangstabelle 1 von 「無線局運用規則」 (Betriebsregeln für Funkstellen), „1 和文“, und ihre
  Anmerkungen. Ziffern und die Satzzeichen, die in der Tabelle fehlen, sind international.
- **Vom Tool entschieden**
  - Stimmhafte und halbstimmhafte Kana werden als das Kana und ゛ bzw. ゜ gesendet und beim Zurücklesen
    zusammengesetzt (ガ ist カ und ゛). Hiragana wird als Katakana gesendet, kleine Kana als große, Halbbreite als
    Vollbreite: がっこう wird als ガツコウ zurückgelesen. Die Kanji-Ziffern 一 bis 〇 werden als 1 bis 0 gesendet und
    als 1 bis 0 zurückgelesen. Kanji, 。 und 「 stehen nicht in der Tabelle und werden zu `#`.
  - Wechselt der Text von Kana zu lateinischen Buchstaben, wird ラタ `...-.` gesendet, beim Zurückwechseln ホレ
    `-..---` – Abkürzungen nur für den Inlandsverkehr in Anhangstabelle 2 derselben Regeln. Sie innerhalb eines Textes
    zum Wechseln der Tabellen zu verwenden, ist das eigene Vorgehen des Tools, und es setzt kein ラタ ans Ende einer
    Nachricht. Das 「和欧文切替符号」 ツツ der Regeln in ihrer ursprünglich verkündeten Fassung (1950) steht nicht mehr
    darin und wird nicht verwendet.
  - Die Kana-Tasten sind in der Reihenfolge der Gojūon-Tafel angeordnet, obwohl die Regeln sie in der
    Iroha-Reihenfolge aufführen.
- **Quellen**
  - [無線局運用規則 (Betriebsregeln für Funkstellen)](https://laws.e-gov.go.jp/law/325M50080000017), Regel Nr. 17
    der Funkregulierungskommission von 1950 – e-Gov Law Search: Artikel 12; Anhangstabelle 1, „1 和文“ und ihre
    Anmerkungen; Anhangstabelle 2, „2 (2) Abkürzungen nur für den Inlandsverkehr“, ホレ und ラタ; Artikel 29,
    Absatz 3.
  - [官報 号外第126号 (Amtsblatt, Sonderausgabe Nr. 126, 30. November 1950)](https://dl.ndl.go.jp/pid/2963714/1/33),
    Druckamt des Finanzministeriums – National Diet Library Digital Collections: die Regeln in der verkündeten
    Fassung, mit 「和欧文切替符号」 ツツ in Anhangstabelle 2 (S. 42); die 和文-Tabelle (S. 32–33) ist dieselbe wie heute.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Unicode Consortium: 30AC KATAKANA LETTER GA, zerlegt in 30AB (カ) und 3099 (das Zeichen für Stimmhaftigkeit).

### Chinesisch (vereinfacht und traditionell)

- **Tabelle** – ein Han-Schriftzeichen wird als die vier Ziffern seiner Nummer in einem Telegrafencodebuch gesendet,
  als eigenes Wort: Telegramme aus und nach China konnten in Gruppen von vier Ziffern geschrieben werden
  (Telegrafenvorschriften der ITU, 1958, Nr. 142). Es gibt zwei Bücher und daher zwei Sprachen:
  **Chinesisch (vereinfacht)** liest 「标准电码本（修订本）」 (人民邮电出版社, 1983; 7.078 Zeichen) und
  **Chinesisch (traditionell)** 「電碼新編」 (1976; 9.026 Zeichen). Eine Seite in `zh-hans` beginnt mit dem ersten,
  eine Seite in `zh-hant` mit dem zweiten.
- **Woher die Nummern stammen** – die Eigenschaften kMainlandTelegraph und kTaiwanTelegraph der Unicode Han Database:
  vorläufige Eigenschaften („Provisional“), abgeleitet aus einer Umwandlungstabelle von 1984, und 2018 anhand der
  beiden Bücher korrigiert. 61 Zellen von 電碼新編 werden in der Form gelesen, die die Zuordnungstabellen von CNS 11643 dort
  heute haben (爲 als 為); die gedruckte Form wird unter derselben Nummer gesendet. Die Tabelle wird von
  `scripts/make-codebooks.mjs` erzeugt und nicht von Hand geschrieben.
- **Vom Tool entschieden**
  - Lateinische Buchstaben, Ziffern und Satzzeichen sind international. 。 wird als Punkt gesendet, 、 als Komma,
    「」『』 als Anführungszeichen. Die Signale aus drei Buchstaben in den Büchern, ihre Nummern für Zeichen, die keine
    Han-Schriftzeichen sind, und die abgekürzten Ziffern der ITU werden nicht verwendet.
  - Ein Zeichen, das nicht im Buch steht, wird zu `#`; vereinfachte und traditionelle Formen werden nicht gegeneinander
    ausgetauscht – schreibt man Text, den das andere Buch besser liest, wechselt die Sprache zu diesem.
  - Beim Zurücklesen ist ein Wort aus nur vier Ziffern das Zeichen des Buches für diese Nummer, und Han-Schriftzeichen
    werden zusammengeschrieben. Eine vierstellige Zahl im Text wird ebenfalls als Zeichen zurückgelesen.
  - Han-Schriftzeichen sind auch Schriftzeichen des Japanischen und Koreanischen: Ist die Morsecode-Sprache Japanisch
    oder Koreanisch oder enthält der Text Kana oder Hangul, werden Han-Schriftzeichen nicht nummeriert (`#`). In einer
    anderen Sprache wechselt das Schreiben von Han-Schriftzeichen die Sprache zu Chinesisch.
  - Die beiden Bücher sind eine eigene Datei von etwa 60 kB, die geladen wird, wenn zum ersten Mal eine chinesische
    Sprache gewählt wird, Han-Schriftzeichen geschrieben werden oder eine chinesische Seite der Erläuterungen geöffnet
    wird; bis dahin erscheint ein Han-Schriftzeichen als `#`.
- **Quellen**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 – ITU Library & Archives: Artikel 19, Nr. 142, Gruppen von vier Ziffern in Telegrammen, die aus China
    stammen oder für China bestimmt sind; Artikel 16, Nr. 124–126, Ziffern und die Signale der abgekürzten Ziffern.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Unicode Consortium, 2026: kMainlandTelegraph und kTaiwanTelegraph, die Nummer jedes Zeichens.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Unicode
    Consortium, 2026: die Beschreibung beider Eigenschaften – Provisional, abgeleitet aus einer Umwandlungstabelle von
    1984 (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    Dokument L2/18-096 des Unicode Technical Committee, 2018, und
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    die anhand der Bücher korrigierten Werte, mit Abbildungen ihrer Seiten.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社,
    1983 – der Katalogeintrag der National Diet Library, Japan.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (Ministerium
    für digitale Angelegenheiten), 2026 – offene Daten unter der Open Government Data License, version 1.0: die heute
    geschriebenen Formen in den Zellen 0000–7902.

### Russisch

- **Tabelle** – die 31 russischen Buchstaben aus Anhang 4 von 「Методические указания по вопросам международной
  авиационной электросвязи」 (1974) des Ministeriums für Zivilluftfahrt der UdSSR. In den geltenden Gesetzen Russlands
  wurde keine Tabelle für kyrillisches Morse gefunden: Die Regeln des Radiosports des Sportministeriums (2022)
  definieren Morsecode als ITU-R M.1677-1 und geben keine Tabelle für Kyrillisch an. Ziffern und Satzzeichen sind die
  internationalen; die Satzzeichen, die der Leitfaden als „nur in der UdSSR verwendet“ kennzeichnet (der Punkt
  `......`, das Komma `.-.-.-` und andere), werden nicht verwendet, da die heutigen Regeln Morsecode als den
  internationalen Code definieren.
- **Vom Tool entschieden**
  - Ъ steht nicht im Leitfaden: Es ist `.--.-.`, wie es sowohl das sowjetische Marinelehrbuch von S. N. Archipow (1949)
    als auch TM 11-459 (1943) des Kriegsministeriums der USA angeben – das internationale @, das Russisch daher auf
    Lateinisch umgeschaltet sendet.
  - Ё wird als Е gesendet.
  - Wo der Text zwischen kyrillischen und lateinischen Buchstaben wechselt, wird wie im Koreanischen das Anfangssignal
    `-.-.-` gesendet – die Dokumente nennen kein Umschaltsignal.
  - Die Tasten folgen der ЙЦУКЕН-Tastatur.
  - Die Seite in den Erläuterungen gibt die Geschichte der Tabelle ab dem Erlass von 1856 (Vollständige
    Gesetzessammlung, Nr. 30631) wieder, mit dessen Tabelle.
- **Quellen**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    Ministerium für Zivilluftfahrt der UdSSR, 1974 – Scan im Internet Archive: Anhang 4, „Сигналы международного кода
    Морзе“ (S. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)
    und [отд. 2](https://elib.shpl.ru/ru/nodes/350), Russisches Reich, 1856 – elektronische Bibliothek der Staatlichen
    Öffentlichen Historischen Bibliothek Russlands: Nr. 30631 vom 21. Juni 1856 (S. 366) und seine Tabelle (S. 204).
  - [Правила вида спорта «радиоспорт» (Regeln des Radiosports)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    Anordnung Nr. 230 des Sportministeriums Russlands vom 28. März 2022: 1.24, Definition des Morsecodes; 18.1.2.4,
    Zeitmaß; 18.2.4.29, Radiogramme in Kyrillisch.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Kriegsministerium der USA, 1943 – govinfo.gov: Anhang VII, 2 „Russian Morse characters“ (S. 71), Ъ.
  - [Наблюдение и связь на военном корабле (3. Aufl.)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Archipow – Militärverlag des Ministeriums der Streitkräfte der UdSSR, 1949 – Scan im Internet Archive:
    Anhang II, „Азбука Морзе“ (S. 89), Ъ.

### Arabisch

- **Tabelle** – Es wurde keine Tabelle gefunden, die ein arabisches Land oder die ITU veröffentlicht hat, daher liest
  das Tool die Tabelle aus Anhang VII 3 von TM 11-459 (1943) des Kriegsministeriums der USA: 28 Buchstaben und ء.
  Dieselbe Zeichnung wurde im selben Jahr in QST gedruckt, der Zeitschrift der American Radio Relay League, in einem
  Artikel, nach dem die Tabelle 1936 vom Telegrafisten eines Telegrafenamts in Oberägypten stammte – zwei Drucke einer
  Tabelle, nicht zwei Tabellen, die einander bestätigen. Acht ihrer Buchstaben stimmen mit einem Artikel von 1936 über
  das in Ägypten und im Sudan verwendete System überein. Beide Drucke zeichneten die Zelle `...-` ohne den Punkt von ض;
  QST korrigierte das im März 1943, und das Tool schreibt ض.
- **Vom Tool entschieden**
  - Ein Buchstabe, der nicht in der Tabelle steht, wird als der Buchstabe gesendet, auf dem er geschrieben wird: ة als
    ه, أ إ آ ٱ als ا, ؤ als و, ئ ى als ي (das ى der Tabelle wird ي geschrieben). Kurzvokale und das Tatweel ـ werden
    nicht gesendet, wie QST sagt.
  - Arabisch-indische und ostarabisch-indische Ziffern werden als 0–9 gesendet, und ، ؟ als das internationale Komma
    und Fragezeichen; ؛ ist `#`.
  - Wo der Text zwischen arabischen und lateinischen Buchstaben wechselt, wird wie im Koreanischen `-.-.-` gesendet.
  - Die Tasten folgen der arabischen Tastatur. Das Textfeld übernimmt die Richtung des ersten geschriebenen Buchstabens.
- **Quellen**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Kriegsministerium der USA, 1943 – govinfo.gov: Anhang VII, 3 „Arabic Morse characters“ (S. 72).
  - [QST, Januar 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League – Scan im
    Internet Archive: W. H. Worrell, „The Arabic Telegraphic Alphabet“ (S. 34), und die Notiz über den Autor (S. 16).
  - [QST, März 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: „Feed Back“ (S. 90), der fehlende Punkt
    über dem Buchstaben für ḍ.
  - [Bantu Studies, Bd. 10, Nr. 1 (März 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N. Tucker,
    „African Alphabets and the Telegraph Problem“ – ein Artikel in einer wissenschaftlichen Zeitschrift: S. 67–68, acht
    Buchstaben des Systems zum Senden von Arabisch in Ägypten und im Sudan.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: nur lateinische
    Buchstaben, Ziffern und Satzzeichen, auch in ihrer arabischen Ausgabe.

### Thai

- **Tabelle** – Es wurde keine Tabelle gefunden, die ein thailändisches Gesetz oder die NBTC veröffentlicht hat, daher
  liest das Tool die Tabelle aus 203.2 von 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012) der Königlich
  Thailändischen Marine. Wo 「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) der Königlich Thailändischen Luftwaffe und die Thai
  Junior Encyclopedia (Bd. 7) übereinstimmend von ihr abweichen, folgt das Tool ihnen: ็ ist `---..` (die Marine gibt
  `.-.-` an, das Signal von แ), ๆ ist `---.-` und ฯลฯ ist `-.---` (die Marine hat diese beiden umgekehrt).
- **Vom Tool entschieden**
  - Buchstaben in einer Zelle teilen sich deren Signal und werden als der erste Buchstabe der Zelle zurückgelesen (ฆ als
    ค, ไ als ใ). ั้ und ฯลฯ sind jeweils ein Signal. ฃ ฅ ๅ, die nicht in der Tabelle stehen, werden als ข ค า gesendet,
    die gleich klingen, und ฤา als ฤ und า. Thailändische Ziffern werden als 0–9 gesendet. Zeichen werden in der
    Reihenfolge gesendet, in der sie geschrieben werden.
  - ๊ hat das Signal der Ziffer 7 und ็ das der 8: ๊ wird nur direkt nach einem Konsonanten oder einem darüber oder
    darunter geschriebenen Vokal als es selbst gelesen, und ็ nur direkt nach einem Konsonanten; eine 7 oder 8 an
    diesen Stellen wird auf Lateinisch umgeschaltet gesendet.
  - Ein Leerzeichen zwischen thailändischen Wörtern wird als das Leerzeichensignal der Tabelle `.--.--` gesendet
    (2.8.2); `.-..--`, das die Luftwaffe angibt, wird ebenfalls als Leerzeichen gelesen.
  - Wo der Text zu lateinischen Buchstaben wechselt, wird EG EG gesendet, und ท ท, wo er zurückwechselt (2.7 des
    Handbuchs, für die eigenen Nachrichtentexte der Marine), jeweils durch einen Buchstabenabstand getrennt:
    `. --. . --.`, `-..-- -..--`. EG EG wird nur als das Signal gelesen, solange Thai gelesen wird, und ท ท nur,
    solange der internationale Code gelesen wird. Sie in jedem Text zu verwenden, ist die eigene Wahl des Tools.
  - Die Konsonantentasten folgen der Reihenfolge ก bis ฮ.
- **Quellen**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Königlich Thailändische
    Marine, Abteilung für Marinekommunikation und Informationstechnik, 2012: 203 „สัญญาณมอร์สสากล และสัญญาณมอร์สไทย“
    (S. 39–42) – die Tabelle, Ziffern, gemischte Nachrichten, Zeitmaß, das Leerzeichensignal.
  - [ยุคแรก (Die erste Ära)](https://www.ncit.navy.mi.th/The-first-era), Königlich Thailändische Marine, Abteilung für
    Marinekommunikation und Informationstechnik: thailändisches Morse im amtlichen Gebrauch seit dem 1. November 1912
    (B.E. 2455).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Königlich Thailändische Luftwaffe, Direktion für Kommunikation und Elektronik, 2024: „ประมวลสัญญาณมอร์สไทย“
    (S. 27–29) – die Signale von ็, ั้, ๆ, ฯลฯ und das Leerzeichensignal.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Thai Junior Encyclopedia
    Foundation – eine auf königlichen Befehl erstellte Enzyklopädie, weder eine Vorschrift noch ein Handbuch:
    „โทรคมนาคม (ภาคแรก)“, S. 269, die Tabelle des thailändischen Telegrafen-Morse, erstmals verwendet am 1. November
    1912, und ihre Anmerkung.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: Ziffern und
    Satzzeichen.

### Vietnamesisch

- **Tabelle** – Es gibt keine Morsetabelle vietnamesischer Buchstaben. Die Buchstaben mit diakritischen Zeichen und
  die Töne werden mit den Buchstaben A–Z ausgeschrieben – die telegrafische Schreibweise aus Artikel 30 der Ordnung,
  die mit Dekret Nr. 44-CP (1961) des Regierungsrats erlassen wurde – und im internationalen Code gesendet: Ă AW, Â AA,
  Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W, ƯƠ WO; die Töne sắc S, huyền F, hỏi R, ngã X, nặng J. Das Dekret wurde nur in der
  Abschrift einer privaten Rechtsdatenbank gelesen, und die Erläuterungen sagen das.
- **Vom Tool entschieden** (der Artikel sagt es nicht)
  - Der Buchstabe des Tons kommt ans Ende des Wortes – einer Folge lateinischer Buchstaben (Hoàng als HOANGF); jeder
    Teil eines Wortes mit Bindestrich für sich; zwei Tonzeichen in einem Wort nacheinander (Hànội als HANOOIFJ). Việt
    Nam wird als VIEETJ NAM gesendet, Đức als DWCS, người als NGWOIF.
  - Ein Text ohne vietnamesische diakritische Zeichen wird so gesendet, wie er geschrieben ist (d als D). Ein Text mit
    auch nur einem wird mit jedem d als Z gesendet – auch ein eingestreutes Wort einer anderen Sprache.
  - Nur wenn die Morsecode-Sprache Vietnamesisch ist; dann wird ein diakritisches Zeichen auf einem Vokal als
    vietnamesisch gelesen (É ist E und S). In einer anderen Sprache werden vietnamesische Buchstaben als ihre einfachen
    Buchstaben gesendet, und vietnamesischer Text wechselt die Sprache nicht.
  - Beim Zurücklesen bleibt die Schreibweise, wie sie ist (VIEETJ): Kein Dokument gibt eine Regel an, um die
    diakritischen Zeichen wiederherzustellen. Die Tasten sind die internationalen.
- **Quellen**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Regierungsrat (Hội đồng Chính phủ), 1973 ersetzt – in der Abschrift der privaten Rechtsdatenbank caselaw.vn:
    Artikel 30 der Ordnung, die Buchstaben, die anstelle der diakritischen Zeichen verwendet werden.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Regierungsrat – in der Abschrift von caselaw.vn: Artikel 2, der die Ordnung von 1961 ersetzt; Artikel 32 der
    Telegrafenordnung, „phải đánh dấu hoặc dùng chữ cái thay dấu“.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: Buchstaben,
    Ziffern, Satzzeichen und Zeitmaß.

### Sprachen mit lateinischen Buchstaben

Spanisch, Portugiesisch, Deutsch, Niederländisch, Schwedisch, Polnisch, Französisch und Türkisch lesen den
internationalen Code und die eigenen Buchstaben, für die ein Dokument Signale angibt. Ihre Seiten haben Folgendes
gemeinsam:

- **Die wahlweisen Buchstaben** – Nr. 131 der Telegrafenvorschriften der ITU (Genf, 1958) erlaubt ihre Verwendung „im
  Verkehr zwischen Ländern, die sie zulassen“: ä oder æ `.-.-`, á oder å `.--.-`, ch `----`, ñ `--.--`, ö oder ø
  `---.`, ü `..--`. In der Brüsseler Ordnung von 1928 standen sie in der Buchstabentabelle; die CCITT-Empfehlung F.1
  (1980) ist das jüngste gefundene ITU-Dokument, das sie angibt; ITU-R M.1677-1 hat keinen von ihnen, nur É. Ihre
  Signale sind die keines internationalen Buchstabens, daher werden sie in der gewählten Sprache zurückgelesen: `---.`
  ist Ö im Deutschen und Ó im Polnischen.
- **CH** – c und h, als ein Signal gesendet. ch im Textfeld wird als c und h gesendet (sodass englisches „ch“ zwei
  Buchstaben bleibt), und `----` wird als CH zurückgelesen.
- **Buchstaben, die einer Tabelle fehlen,** werden ohne ihre diakritischen Zeichen gesendet und gelten als
  zurückgelesen – auf Spanisch geschriebenes Ó wird als O gesendet, obwohl Polnisch ein Signal dafür hat, und wechselt
  die Sprache nicht zu Polnisch. Nur ein Buchstabe, der ein eigener Buchstabe ist und kein Buchstabe mit diakritischem
  Zeichen (Ł, Æ, Ø), wechselt die Sprache. Das ist die eigene Wahl des Tools; die nächstliegenden Grundlagen sind die
  Telegrafenordnung Polens von 1931 (§ 88), die Post- und Fernmeldeordnung Brasiliens von 1951 (Artikel 161) und die
  ITU-Vorschriften von 1958 (Nr. 89).
- **Tasten** – die eigenen Buchstaben einer Sprache liegen dort, wo ihre Tastatur sie hat (das Ü Ö Ä der deutschen
  QWERTZ-Tastatur, AZERTY für Französisch, das spanische Ñ, das schwedische Å Ö Ä, das Ü Ş Ö der türkischen
  Q-Tastatur); Buchstaben, die ihrer Tastatur fehlen, folgen auf die letzte Buchstabenreihe, und Polnisch hat seine neun
  Buchstaben in einer Reihe.
- **Gemeinsame Quellen**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 – ITU Library & Archives: Artikel 16, Nr. 131 (S. 21); Nr. 89 (S. 15), das e mit Akzent auf
    Drucktelegrafen.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Büro der Internationalen Telegrafenunion (Bern), 1928: Abschnitt A, „Signaux du code Morse“ (S. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, „Transmission of accented letters (other than e)“ (S. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: die Buchstaben a–z
    und das e mit Akzent; Ziffern, Satzzeichen und Zeitmaß.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 Nr. 36 Pos. 275 – die Rechtsaktdatenbank des Sejm: § 88, lateinische Buchstaben mit
    diakritischen Zeichen, ohne diese, wo ihr Senden schwierig ist.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    Ordnung der Post- und Fernmeldedienste Brasiliens, 1979 aufgehoben – Präsidentschaft Brasiliens: Artikel 161, die
    Buchstaben eines Telegramms sind A bis Z; Akzente, die die Apparate nicht wiedergeben können, werden weggelassen
    (§ 1).

#### Spanisch

Á Ñ Ü CH, aus Nr. 131. Í Ó Ú werden als I O U gesendet. ¿ und ¡ werden nicht gesendet: Keine Tabelle hat sie, und das
? oder ! am Satzende sagt dasselbe (das ! selbst, das im internationalen Code fehlt, ist `#`).

#### Portugiesisch

Á, aus Nr. 131. Ç Ã Õ werden nicht hinzugefügt: Brasiliens Dekret Nr. 4.053 von 1901 gab Inlandssignale für ç und ão
an, aber seine Ordnung von 1951 ließ Akzente weglassen, und die Portugals von 1922 erlaubte nur die Signale des
internationalen Dienstes.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  portugiesisches Ministerium für Kommunikationswesen, Diário do Governo, 30. November 1960: Nr. 131 (S. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), Dekret des
  Präsidenten Brasiliens – das Gesetzgebungsportal des Bundessenats (die Tabelle auf dem Scan der Gesetzessammlung von
  1901 gelesen, Teil II, S. 677): Artikel 138, „No serviço interior tem mais“, ç und ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), portugiesisches Ministerium
  für Handel und Kommunikationswesen, Diário do Govêrno: Artikel 195 (S. 280), nur die für den internationalen Dienst
  zugelassenen Signale.

#### Deutsch

Ä Ö Ü CH, aus Nr. 131; Æ Ø werden mit den Signalen von Ä Ö gesendet und als Ä Ö zurückgelesen. ß wird als ss
gesendet – § 25 E2 des amtlichen Regelwerks der deutschen Rechtschreibung, für Fälle, in denen ß nicht verfügbar ist.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Rat für deutsche Rechtschreibung – das Exemplar des Niedersächsischen Kultusministeriums: § 25 E2 und E3.

#### Niederländisch

Ä Ö Ü, aus Nr. 131; Æ Ø werden mit den Signalen von Ä Ö gesendet und als Ä Ö zurückgelesen. Ë Ï werden als E I
gesendet.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Königreich der Niederlande, 1959: Nr. 131 (S. 211), das französische Original und die niederländische Übersetzung.

#### Schwedisch

Å Ä Ö, aus Nr. 131; Æ Ø werden mit den Signalen von Ä Ö gesendet und als Ä Ö zurückgelesen.

#### Türkisch

Ö Ü aus Nr. 131 und Ş `----` aus den Modulen des Ministeriums für Nationale Bildung für Berufsschulen (2012, 2015) –
das Signal von CH in Nr. 131, das Türkisch nicht verwendet. Ø wird mit dem Signal von Ö gesendet. Ç und Ğ, deren
Signale nicht gefunden wurden, werden ohne ihre diakritischen Zeichen gesendet; ı und İ werden als I gesendet.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), Amtsblatt von Türkiye:
  Nr. 131 (S. 11), auf Türkisch neben dem französischen Text.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Ministerium für Nationale Bildung, Ankara, 2012: S. 5, „ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir“;
  S. 6, Abbildung 1.2 „Mors alfabesi“.
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  Ministerium für Nationale Bildung, Ankara, 2015: Abbildung 2.2 „Mors alfabesi“, dieselbe Tabelle.

#### Polnisch

Die neun Buchstaben der Anordnung des Ministeriums für Post und Telegrafen von 1919 (Ą Ć Ę Ł Ń Ó Ś Ź Ż), mit CH und Ü
wie in den 37 Signalen des Handbuchs der Direktion für Post und Telegrafen (um 1929); Ä É Ö teilen sich die Zellen von
Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  polnisches Ministerium für Post und Telegrafen, 12. September 1919 – Dziennik Urzędowy Ministerstwa Poczt i
  Telegrafów 1919 Nr. 14, Polona: Punkt 4 (S. 7), die Signale der neun Buchstaben, für den Inlandsverkehr.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Direktion für Post und Telegrafen in Warschau, um 1929 – Polona: S. 7, die Anordnung von 1919; S. 9,
  das polnisch-lateinische Alphabet aus 37 Signalen.

#### Französisch

Es wurde kein in Frankreich veröffentlichtes Dokument gefunden, das Signale für à und ç angibt, daher liest das Tool
das „Alfabet francuski“ aus § 6 der Anleitung zum Senden und Empfangen von Morse (1928) des polnischen Ministeriums
für Militärangelegenheiten: À Ç É – dieselben wie in zwei Handbüchern eines französischen Militärverlags – und Ü CH
aus Nr. 131. Â, das die Anleitung in die Zelle von À setzt, wird mit deren Signal gesendet, und È Ê mit dem von É;
beim Zurücklesen ist eine Zelle ihr erster Buchstabe (TRÈS wird als TRÉS zurückgelesen). Ë Î Ï Ô Ù Û Ÿ werden ohne
ihre diakritischen Zeichen gesendet und Œ als OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  polnisches Ministerium für Militärangelegenheiten, Warschau, 1928 – Polona: § 6 „Znaki Morse'a wg. kolejności
  alfabetycznej“ (S. 6–7), die Spalte „Alfabet francuski“.
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 – Scan im Internet Archive: „Suppléments. I. Signaux Morse“
  (S. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert und Capitaine Dain, Charles-Lavauzelle et Cie, 1935 – Scan im Internet Archive: „4° Lettres avec
  accent ou signe“ (S. 5), ä, à, ç, é, ö, ü.

### Als internationaler Code gelesen

- **Italienisch und Indonesisch** – Es wurde kein Dokument gefunden, das Signale für ihre Buchstaben mit diakritischen
  Zeichen angibt; sie lesen den internationalen Code, und ihre Buchstaben werden ohne diakritische Zeichen gesendet.
- **Hindi** – Der Telegrafendienst Indiens führte ab 1949 den Morsebetrieb in Hindi ein, aber es wurde keine von ihm
  veröffentlichte Tabelle gefunden; die einzige gefundene Tabelle steht in einem Artikel eines Linguisten (A. R.
  Kelkar, 1969), ohne Regel zum Zurücklesen. Hindi liest den internationalen Code.

## Ausprobieren

Morse Code Translator läuft auf [hobbyworker.me](https://hobbyworker.me/de/services/morse-code-translator/).

## Voraussetzungen

- Ein aktueller Browser: Chrome oder Edge ab Version 123, Safari ab 17.5, Firefox ab 125 – laut den
  Kompatibilitätsdaten von MDN die ersten Versionen mit allem, was das Tool verwendet (CSS `light-dark()`,
  `Intl.Segmenter`). Es wurde in Chrome unter macOS ausprobiert.
- Der Ton wird mit der Web Audio API erzeugt und startet nur, wenn etwas gedrückt wird, wie es Browser verlangen.
- Das Mikrofon braucht eine sichere Seite (HTTPS oder `localhost`) und die Erlaubnis der Person, die die Seite
  besucht; in einem `<iframe>` muss der Frame es erlauben (`allow="microphone"`). Es liest den Ton mit einem
  `AudioWorklet`, das von einer `blob:`-Adresse geladen wird.
- Es gibt keine Verbindungen nach außen: Das Tool stellt keine Anfragen, außer um seine eigenen Dateien zu laden – das
  Modul und seine Chunks, aus dem Ordner, in dem das Modul liegt. Eine Content Security Policy muss diese Dateien und
  das Worklet des Mikrofons erlauben (`script-src 'self' blob:`), außerdem die Styles, die das Element in seinen
  eigenen Shadow Root legt (`style-src 'unsafe-inline'`).

## Bauen

```sh
npm install
npm run dev     # die Demoseite auf Port 5198, mit Umschaltern für Sprache, Theme und Breite
npm test        # Unit-Tests (Vitest)
npm run check   # Formatierung, Typen und die Prüfung, dass jeder Import nach innen zeigt
npm run build   # dist/morse-code-translator.js, seine Chunks und THIRD_PARTY_LICENSES.txt
```

Bauen und Testen wurden mit Node.js 24 geprüft.

`dist/morse-code-translator.js` ist ein ES-Modul, das Svelte enthält und beim Laden `<morse-code-translator>`
registriert. Daneben liegen die Dateien, die es bei Bedarf lädt: die Texte und die Erläuterungen jeder Sprache
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) und die beiden chinesischen Codebücher
(`morse-code-translator-codebook-tables-….js`). Alle gehören in denselben Ordner, und `THIRD_PARTY_LICENSES.txt` wird
mit ihnen ausgeliefert.

Die Codebücher in `src/data/codebook-tables.ts` werden erzeugt, nicht geschrieben:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` schreibt sie neu aus `Unihan_OtherMappings.txt` (in
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) und den Zuordnungstabellen von CNS 11643
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Verwendung

1. **Translate**, der erste Tab: in das Feld **Text** tippen, und der Morsecode erscheint im Feld **Morse code** – oder
   Morsecode in dessen Feld eingeben, und der Text erscheint.
2. Unter dem Textfeld sagt **Morse code language**, mit welcher Tabelle Morsecode zurückgelesen wird. Eine andere
   wählen, um das Morsecode-Feld in ihr neu zu lesen; die Zeile darunter nennt die Quelle der Tabelle, und ein Druck
   darauf öffnet die Seite dieser Sprache in den Erläuterungen.
3. Unter dem Morsecode-Feld **Notation** und **Playback speed** wählen, **Play** drücken, um es zu hören, und **WAV**,
   um es zu speichern.
4. Unter den Feldern einen Weg wählen, Morsecode einzugeben: **Keys**, **Telegraph key**, **Audio file** oder
   **Microphone**. Jeder setzt, was er liest, ans Ende des Morsecode-Felds. Die Optionen jedes Wegs stehen darüber:
   **What the keys hold**, **Telegraph key speed** und die **Listening speed** des Mikrofons.
5. **Layout**, ganz oben, ordnet die Felder nebeneinander oder untereinander an.
6. **Guide**, der zweite Tab, listet die Sprachen auf und zeigt die Seite der gewählten – der Sprache, die gelesen
   wird, wenn der Tab geöffnet wird. Das Verlassen des Tabs Translate stoppt den Ton und das Mikrofon.

## Einbinden in eine Seite

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

Das Element hat keine eigenen Attribute.

- Die Sprache ist das `lang` des Elements oder des nächsten Vorfahren – meist `<html lang>` – und ändert sich mit ihm.
  Nur wenn kein Element eine Sprache angibt, wird die Sprache des Browsers verwendet. Die Sprachen sind `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Spanien) `es-419` (Lateinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi` `de`
  `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; Tags wie `zh-TW` oder `pt-BR` werden zugeordnet. Oberfläche und
  Erläuterungen gibt es in jeder dieser Sprachen, und die Sprache der Seite bestimmt auch die anfängliche
  Morsecode-Sprache. Im Arabischen ist das Tool von rechts nach links angeordnet, wobei Morsecode von links nach rechts
  bleibt.
- Hell oder dunkel ergibt sich aus der CSS-Eigenschaft `color-scheme`, standardmäßig aus der Einstellung des Geräts.
  Soll das Element dem Dunkelmodus der Seite folgen, braucht es einen eigenen Wert:
  `morse-code-translator { color-scheme: inherit; }` übernimmt den der Seite, oder
  `morse-code-translator { color-scheme: dark; }`, solange die Seite dunkel ist.
- Das Element füllt die Breite, die sein Container ihm gibt, und ordnet sich neu an, wenn sie schmal ist.
- Nichts wird gespeichert: kein `localStorage`, keine Cookies, nichts in der Adresse der Seite. Was getippt wird, die
  gewählten Audiodateien und was das Mikrofon hört, bleiben in der Seite, bis sie geschlossen wird, und die Optionen
  kehren zu ihren Anfangswerten zurück.
- Was Besucher tun, wird als Event `morse-code-translator` gesendet, das aufsteigt (bubbling) und composed ist. Sein
  `detail` enthält Arten, Sprachen, Geschwindigkeiten und Ergebnisse, nie den geschriebenen Text oder Morsecode, einen
  Ton, den Namen oder Inhalt einer Datei oder das, was das Mikrofon hört. Tippen, Morsen und die Geschwindigkeitsregler
  werden gesendet, sobald sie 1,5 Sekunden ruhen:

  | `detail.type` | Gesendet                                                                                                                                                     | Weitere Felder                                                                                                                                                                                         |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `translate`   | Das Textfeld oder das Morsecode-Feld wurde von Hand beschrieben. Ein leeres Feld und dieselbe Eingabe noch einmal in derselben Sprache werden nicht gesendet | `direction` (`encode`, `decode`), `language`, `result` (`ok` oder `unknown`, wenn etwas keine Entsprechung hatte)                                                                                      |
  | `language`    | Die Morsecode-Sprache hat sich geändert                                                                                                                      | `language`, `how` (`manual` oder `automatic`, wenn sie dem Text gefolgt ist)                                                                                                                           |
  | `play`        | Play wurde gedrückt, und es gab etwas abzuspielen                                                                                                            | `wpm`, `result` (`playing` oder `silent`, wenn der Browser keinen Ton hat)                                                                                                                             |
  | `download`    | Die WAV-Datei wurde heruntergeladen                                                                                                                          | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                  |
  | `input`       | Morsecode wurde über die Tasten oder die Morsetaste eingegeben                                                                                               | `way` (`keys`, `telegraph_key`), `language` und bei der Morsetaste `wpm`, wie gelesen                                                                                                                  |
  | `recording`   | Eine Audiodatei wurde gelesen                                                                                                                                | `result` (`read`, `no_tone`, `unreadable`), `wpm`, wenn gelesen, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                        |
  | `microphone`  | Das Mikrofon wurde gestartet oder gestoppt                                                                                                                   | `action` (`start`, `stop`); beim Start `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`), beim Stopp `wpm` (`null`, wenn nichts gehört wurde)                                        |
  | `setting`     | Eine Option wurde gewählt oder eine Geschwindigkeit eingestellt                                                                                              | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) mit `value`, der ID der Wahl in Snake Case wie `text_over_morse`; oder `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) mit `wpm` |
  | `tab`         | Ein Tab wurde gewählt                                                                                                                                        | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                     |
  | `explain`     | Die Seite einer Sprache in den Erläuterungen wurde gewählt                                                                                                   | `language`, `from` (`list` oder `basis` für die Zeile unter der Morsecode-Sprache)                                                                                                                     |

  `language` ist `international` oder der Code der Sprache: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt`
  `de` `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` und die Typen `Locale`, `LanguageTag` und `TranslatorEvent` werden
exportiert.

Ein eigener Build kann dem Tool zwei Teile hinzufügen. `buttonRowItem()` liefert eine Svelte-Komponente, die am Ende
der Reihe der Wege zur Eingabe von Morsecode gezeichnet wird, und `footer()` eine, die ganz unten gezeichnet wird;
beide bekommen die gerade angezeigte Sprache (`{ language }`, der Typ `PartProps`) und liegen im Shadow Root des Tools,
in dessen Farben (den Custom Properties `--mct-*`):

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

`src/app/index.ts` registriert nichts, sodass die Unterklasse den Namen `morse-code-translator` übernehmen kann. Der
Quelltext verwendet die Pfad-Aliase, die in `vite.config.ts` gesetzt sind (`$domain`, `$data`, `$presentation`,
`$ui`), und lädt seine Chunks, die neben dem Modul liegen, mit `import()`; ein Build, der ihn kompiliert, braucht
dieselben Aliase.

## Aufbau

```
src/
├── domain/         die Tabellen und Regeln jeder Sprache, Text in Morsecode verwandeln und zurück, Zeitmaß, Töne und Geschwindigkeit in Audio finden, die WAV-Datei erzeugen (keine Ein- oder Ausgabe)
├── data/           Ton, das Mikrofon, Audiodateien und Downloads, Timer, die Sprache der Seite, die Codebücher
├── presentation/   was die Oberfläche zeichnet: die Felder, die Auswahlen, die Tasten, die Morsetaste, die Audiodatei, das Mikrofon, das Abspielen, die Erläuterungen
├── ui/             die Oberfläche (Svelte), ihre Texte (words/) und die Seiten der Erläuterungen (explain/)
└── app/            das Element <morse-code-translator> – index.ts ist die öffentliche API und registriert nichts, main.ts ist der Einstiegspunkt des Bundles
tests/              Vitest – die Tabellen und Regeln jeder Sprache, Zeitmaß, aus Audio gelesene Töne und Geschwindigkeit (vom Tool gespeicherte Dateien werden zurückgelesen), die WAV-Datei, die Felder, die Tasten und Eingaben, die Erläuterungen
scripts/            make-codebooks.mjs, das die Codebücher erzeugt, und die Prüfung, dass jeder Import nach innen zeigt: ui → presentation → domain ← data
licenses/           die Hinweise zu den Daten der Codebücher (Unicode, CNS 11643) und CC BY-SA 4.0
docs/               diese READMEs
index.html          die Demoseite
```

Nur `ui` und `app` importieren Svelte; `npm run check` stellt das sicher. Die Texte jeder Sprache haben dieselben
Schlüssel wie die englischen; das stellt die Typprüfung sicher.

## Einschränkungen

- Manche Nachrichten klingen bei verschiedenen Geschwindigkeiten genau gleich, sodass keine Auswertung des Tons sie
  unterscheiden kann: TTT bei 40 Wörtern pro Minute ist S bei 13⅓, und TTTTT bei 15 ist die Ziffer 5 bei 5. Eine
  Datei, deren Signale alle gleich lang sind, wird mit der Geschwindigkeit gelesen, die näher an 20 Wörtern pro Minute
  liegt – das Feld korrigieren, wenn falsch geraten wurde.
- Das Mikrofon hört jeweils einen Ton, und Rauschen, andere Töne und eine unruhige Hand führen zu Fehllesungen. Es wurde
  mit einem echten Mikrofon ausprobiert, und in Chrome und Safari mit Aufnahmen, die als Mikrofon eingespeist wurden;
  noch nicht mit einem Funkgerät.
- Beim Zurücklesen kommt Morsecode in Großbuchstaben heraus, in einer Sprache. Zwei Schriften ohne Umschaltsignal
  dazwischen (etwa Hangul und Kana) werden in einer zurückgelesen, und das Tool sagt das.
- Vietnamesisch wird in seiner telegrafischen Schreibweise zurückgelesen (VIEETJ), nicht mit seinen diakritischen
  Zeichen. Eine Zelle mit mehreren Buchstaben wird als ihr erster Buchstabe zurückgelesen (Thai ไ als ใ, französisches
  È als É).
- Zeichen, die keine Tabelle hat, werden zu `#`, darunter Satzzeichen außerhalb des Standards, die manche Funker senden
  (`!`, `&`).
- Tonhöhe und Lautstärke sind fest (600 Hz).

## Lizenz

MIT – siehe [LICENSE](../LICENSE). Die Nummern der beiden chinesischen Codebücher in `src/data/codebook-tables.ts`:
die Unicode License v3 und die Open Government Data License, version 1.0 – siehe
[licenses/data.txt](../licenses/data.txt). Die Lizenzen von Svelte und der Daten der Codebücher stehen in
`THIRD_PARTY_LICENSES.txt`, das der Build schreibt. Das Symbol ganz oben: CC BY-SA 4.0 – siehe
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
