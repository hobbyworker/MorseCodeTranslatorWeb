<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App-symbool"></p>

<h1 align="center">Morse Code Translator voor het web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/nl/services/morse-code-translator/">Website</a> · <a href="https://hobbyworker.me/nl/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <b>Nederlands</b> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Een webcomponent die tekst omzet in morsecode en morsecode weer in tekst, het afspeelt als geluid, het geluid opslaat
als WAV-bestand, en morsecode leest van toetsen, van een seinsleutel die je ingedrukt houdt, uit een audiobestand of van
de microfoon. Naast de internationale code schrijft en leest hij de morsecode van nog 16 talen – Koreaans, Japans,
Chinees (twee codeboeken), Russisch, Arabisch, Thai, Vietnamees en acht talen met Latijnse letters –, elk volgens een
tabel uit een standaard, een voorschrift of een handboek, die in de tool en [hieronder](#morsecodetalen-en-hun-bronnen)
wordt genoemd. Alles gebeurt in de browser: wat er wordt getypt, de gekozen audiobestanden en wat de microfoon hoort,
worden nooit ergens naartoe gestuurd.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator op het tabblad Translate: “KOREA 한국” in het tekstvak en de morsecode ervan in het morsecodevak, met het beginsignaal -.-.- vóór de Latijnse letters en opnieuw vóór het Hangul. Onder het tekstvak de morsecodetaal, 한국어 (Koreaans), en de bron ervan, de Koreaanse regeling over het gebruik van radiostations, bijlage 1; onder het morsecodevak Notation, Play, WAV en de afspeelsnelheid. Daaronder de manieren om morsecode in te voeren – Keys, Telegraph key, Audio file, Microphone – met de toetsen: punt, streep, letterspatie, lettergreepspatie, woordspatie en backspace">
  </picture>
</p>

| Getypt        | Morsecodetaal            | Morsecode                                                     | Teruggelezen   |
| ------------- | ------------------------ | ------------------------------------------------------------- | -------------- |
| SOS           | Internationaal (Latijns) | `... --- ...`                                                 | SOS            |
| Hello, world! | Internationaal (Latijns) | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | Koreaans                 | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | Koreaans                 | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | Japans                   | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | Japans                   | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | Russisch                 | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | Arabisch                 | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | Thai                     | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | Chinees (vereenvoudigd)  | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | Chinees (traditioneel)   | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | Vietnamees               | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | Duits                    | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | Spaans                   | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | Pools                    | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | Turks                    | `---- . -.- . .-.`                                            | ŞEKER          |

- **Beide kanten op** – een tekstvak en een morsecodevak; typ in een van beide en het andere volgt meteen. Een teken
  zonder signaal verschijnt in het morsecodevak als `#` (de `!` hierboven), en een signaal dat geen teken is, verschijnt
  in het tekstvak als `#`. Tekst gaat teken voor teken naar morse, elk teken uit de tabel waarin het staat, zodat ook
  tekst met gemengde schriften wordt omgezet.
- **Geluid** – **Play** laat het morsecodevak horen als een toon van 600 Hz op de afspeelsnelheid (5 tot 40 woorden per
  minuut, eerst 20). **WAV** (Download WAV) slaat hetzelfde geluid op als `morse-code.wav`: 16-bit PCM, één kanaal,
  8.000 Hz, met 0,2 seconde stilte ervoor en erna. De tool maakt de samples zelf, dus het bestand is in elke browser
  hetzelfde.
- **Keys** (toetsen) – toetskappen onder de vakken die morsecode invoeren. **What the keys hold**: **Dot and dash** (met
  de spaties en een backspace), **Per character** (een toets voor elk teken van de morsecodetaal, met het signaal erop)
  of **Both**. Bij Koreaans komt er een lettergreepspatie bij. Bij **Per character** hebben de talen met een
  omschakelsignaal daar een toets voor: **Hangul/Latin**, **To Latin**, **To kana**, **To Cyrillic**, **To Arabic**,
  **To Thai**.
- **Telegraph key** (seinsleutel) – één grote toets: die klinkt zolang je hem ingedrukt houdt; een korte druk is een
  punt en een lange een streep. Zodra hij is geselecteerd, werkt ook de spatiebalk. Hij leest in het tempo van je hand
  (**Follow the hand**, beginnend bij 12 woorden per minuut) of op **Set speed** (een vaste snelheid), los van de
  afspeelsnelheid.
- **Audio file** (audiobestand) – kies een opname van morsecode: de tool vindt zelf de toon (tussen 200 en 3.000 Hz) en
  de snelheid, uit de hele opname, en zegt wat hij heeft gelezen (“Read at 600 Hz, 20 words a minute.”). Hij leest elk
  geluid dat de browser kan openen; Chrome opende WAV, MP3, M4A (AAC), Ogg (Opus) en FLAC. Een bestand dat de tool heeft
  opgeslagen, wordt teruggelezen zoals het was, bij 5 tot 40 woorden per minuut.
- **Microphone** (microfoon) – wat de microfoon hoort, komt meteen in het morsecodevak. Hij leest op de snelheid die
  hij vindt (**Follow the sender**) of op **Set speed** (eerst 20 woorden per minuut): omdat hij hoort wat er
  binnenkomt, kan hij niet zoals bij een bestand op het hele bericht wachten om de snelheid te vinden, en onder 10
  woorden per minuut leest het volgen de eerste letters verkeerd. Het luisteren stopt wanneer er geluid wordt
  afgespeeld, en het afspelen stopt wanneer het luisteren begint.
- **Morse code language** (morsecodetaal) – onder het tekstvak: de tabel waarmee morsecode wordt teruggelezen, want een
  signaal zegt niets over het schrift waarin het is verzonden – `.-` is A in de internationale code, ㅗ in het Koreaans,
  イ in het Japans, А in het Russisch, ا in het Arabisch en า in het Thai. In het begin is dit de taal van de pagina als
  daar een tabel voor is, anders de internationale code; als je tekst schrijft die de gekozen taal niet kan teruglezen,
  verandert die in de taal die dat wel kan. De regel eronder noemt de bron van de tabel en opent de pagina ervan in de
  uitleg.
- **Layout** en **Notation** – de twee vakken naast elkaar of onder elkaar, welk van de twee ook eerst; punten en
  strepen geschreven als `.` `-` of `·` `−`. De vakken zijn even hoog en houden hun einde in beeld terwijl er morsecode
  in komt.
- **Guide** (uitleg) – het tweede tabblad: een pagina voor elke taal, met wat de tabel ervan volgt, de tabel getekend
  uit precies de tabel die de tool gebruikt, wat de tool heeft besloten waar geen document iets zegt, en de bronnen.

<p align="center"><img src="../.github/keys.png" width="720" alt="Het tabblad Translate met “NHKテレビ” in het tekstvak, de morsecodetaal 日本語 (Japans) en What the keys hold op Per character: toetskappen voor de cijfers, de kana in de volgorde van de gojūon-tabel, de tekens voor stemhebbend en half-stemhebbend en de leestekens, elk met het signaal eronder, daarna To Latin, Word space en backspace"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Het tabblad Guide, geopend op Japans: links de lijst met talen, elk met de bron eronder; rechts wat de tabel volgt – bijgevoegde tabel 1 van de Japanse bedrijfsregels voor radiostations – en het overzicht van de kana, elk met het signaal en de internationale letter die hetzelfde signaal heeft"></p>

De interface van de tool en de uitleg zijn beschikbaar in 22 talen en volgen de taal van de pagina waarin ze staan; voor
andere talen wordt Engels gebruikt. De kleuren volgen de instelling van het apparaat voor licht of donker, of die van de
pagina zelf wanneer de pagina die doorgeeft.

De broncode in deze repository valt onder de MIT-licentie. De nummers van de twee Chinese codeboeken in
`src/data/codebook-tables.ts` zijn gegevens uit de Unicode Han Database (Unicode License v3) en de koppeltabellen van
CNS 11643 (Open Government Data License, version 1.0) – zie [`licenses/data.txt`](../licenses/data.txt). Het pictogram
bovenaan staat er ter illustratie: het valt niet onder de MIT-licentie maar onder CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), en het zit niet in builds uit deze repository.

## Morsecodetalen en hun bronnen

Elke tabel die de tool gebruikt, komt uit een document – een standaard, een wet of voorschrift, of een handboek – dat in
het origineel is gelezen; geen enkel signaal is uit het hoofd opgeschreven. Waar de documenten niet zeggen hoe iets moet
(hoe je een letter verzendt die in een tabel ontbreekt, hoe je in één tekst tussen twee tabellen wisselt), beslist de
tool, en de uitleg zegt dat hij dat heeft gedaan. De uitleg in de tool heeft een pagina voor elke taal, met dezelfde
bronnen en de volledige tabellen.

| Morsecodetaal                                | Tabel                                                                                                          | Wisselen naar Latijnse letters en terug |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Internationaal (Latijns)                     | Aanbeveling ITU-R M.1677-1 (2009)                                                                              | —                                       |
| Koreaans                                     | 「무선국의 운용 등에 관한 규정」 (Republiek Korea), bijlage 1                                                  | `-.-.-` in beide richtingen             |
| Japans                                       | 「無線局運用規則」 (Japan), bijgevoegde tabel 1, 和文                                                          | ラタ `...-.` en ホレ `-..---`           |
| Chinees (vereenvoudigd)                      | Nummers van vier cijfers uit 「标准电码本（修订本）」 (1983)                                                   | — (de cijfers zijn internationaal)      |
| Chinees (traditioneel)                       | Nummers van vier cijfers uit 「電碼新編」 (1976)                                                               | — (de cijfers zijn internationaal)      |
| Russisch                                     | Ministerie van Burgerluchtvaart van de USSR, handleiding voor internationale luchtvaarttelecommunicatie (1974) | `-.-.-` in beide richtingen             |
| Arabisch                                     | Ministerie van Oorlog van de VS, TM 11-459 (1943), bijlage VII                                                 | `-.-.-` in beide richtingen             |
| Thai                                         | Koninklijke Thaise Marine, handboek voor de communicatieprocedures van de marine (2012), 203.2                 | EG EG en ท ท                            |
| Vietnamees                                   | Telegrafische spelling van decreet nr. 44-CP (1961), artikel 30, verzonden in de internationale code           | —                                       |
| Spaans, Portugees, Duits, Nederlands, Zweeds | Telegraafreglement van de ITU (Genève, 1958), nr. 131                                                          | —                                       |
| Turks                                        | Telegraafreglement van de ITU (1958), nr. 131, en de module van het Ministerie van Nationaal Onderwijs (2012)  | —                                       |
| Pools                                        | Pools Ministerie van Posterijen en Telegrafie, beschikking van 12 september 1919                               | —                                       |
| Frans                                        | Pools Ministerie van Militaire Zaken, instructie voor het verzenden en ontvangen van morse (1928), § 6         | —                                       |

### Timing, snelheid en schrijfwijze

- **Timing** – de lengtes uit sectie 2 van Aanbeveling ITU-R M.1677-1: een streep is drie punten; de ruimte tussen de
  delen van een letter is één punt, tussen letters drie, tussen woorden zeven. Geluid wordt met deze lengtes afgespeeld,
  en het audiobestand, de microfoon en de seinsleutel worden volgens dezelfde verhoudingen gelezen.
- **Snelheid** – de Aanbeveling legt er geen vast. “Woorden per minuut” telt hoe vaak per minuut het woord PARIS zou
  worden verzonden: PARIS is met de ruimte erna 50 punten lang, dus bij 20 woorden per minuut duurt een punt 60
  milliseconden.
- **Schrijfwijze** – de Aanbeveling zegt niet hoe morse wordt opgeschreven. De tool schrijft een punt als `.` en een
  streep als `-` (of `·` `−`), een spatie tussen letters en `/` tussen woorden. In het morsecodevak accepteert hij ook
  punten geschreven als `·` of `•`, strepen geschreven als `−`, `–` of `_`, en woorden gescheiden door `|` of door drie
  of meer spaties.

### Internationaal (Latijns)

- **Tabel** – de letters, cijfers, leestekens en signalen van Aanbeveling ITU-R M.1677-1, sectie 1.1, en niets wat
  daarin ontbreekt. Het vermenigvuldigingsteken × wordt als X verzonden (3.2), en “uitnodiging tot zenden” is het
  signaal van K; beide worden als de letter teruggelezen.
- **Door de tool bepaald** – een teken dat in de Aanbeveling ontbreekt (`!` `&` `$` `;` `%` en andere), wordt `#`. Een
  Latijnse letter met diakritische tekens die daarin ontbreken (à, ç, ñ, ö en andere), wordt zonder die tekens
  verzonden – ß als ss (§ 25 E2 van de officiële regels van de Duitse spelling), đ als d, œ als o en e. Een letter die
  een letter op zich is en geen letter met een teken erop, zoals Ł, verandert de morsecodetaal in een taal die hem
  heeft.
- **Bron** – [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en),
  Internationale Telecommunicatie-unie (ITU), oktober 2009: 1.1 letters, cijfers, leestekens en signalen; 2 timing;
  3.2 het vermenigvuldigingsteken.

### Koreaans

- **Tabel** – bijlage 1 van 「무선국의 운용 등에 관한 규정」 (Regeling over het gebruik van radiostations, een
  bekendmaking van het Centraal Bureau voor Radiobeheer van Korea), “1. Morsecode voor radiotelegrafie – A. Koreaans”:
  14 medeklinkers en 12 klinkers. Elk is het signaal van een Latijnse letter van de internationale code (`.-` is daar A
  en hier ㅗ). Cijfers en leestekens zijn de internationale.
- **Door de tool bepaald**
  - Het overzicht heeft geen signaal voor de dubbele medeklinkers ㄲ ㄸ ㅃ ㅆ ㅉ of de klinkers ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ
    ㅢ; de Koreaanse spelling noemt ze in artikel 4, opmerking 1, letters die “geschreven worden door twee of meer
    letters te combineren”. Elk wordt verzonden als de letters waaruit het bestaat, in schrijfvolgorde (ㅙ als ㅗ ㅐ),
    en dat geldt ook voor een medeklinkercluster aan het eind van een lettergreep (ㄳ ㄺ …).
  - De regeling legt de ruimte tussen lettergrepen niet vast. De Koreaanse uitgave van “Ethics and Operating Procedures
    for the Radio Amateur” van de IARU vermeldt vijf punten tussen Hangul-tekens; de tool laat drie punten tussen
    letters, vijf tussen lettergrepen en zeven tussen woorden, en schrijft lettergrepen met twee spaties ertussen. Morse
    zonder lettergreepspaties wordt tot lettergrepen samengevoegd zoals een Koreaans toetsenbord dat doet, zodat een
    dubbele medeklinker anders kan uitkomen (`-.- . .-- .-- .` is 아빠 of 압바).
  - Waar de tekst wisselt tussen Hangul en Latijnse letters, wordt het beginsignaal `-.-.-` verzonden – het
    beginsignaal van de internationale code en het “signaal voor het begin van de communicatie” (통신개시의 신호) van de
    regeling, in geen van beide tabellen een teken – en bij het lezen wordt daar gewisseld. Dit is de eigen werkwijze
    van de tool, geen signaal dat de regeling daarvoor vastlegt.
- **Bronnen**
  - [무선국의 운용 등에 관한 규정 (Regeling over het gebruik van radiostations)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정),
    Centraal Bureau voor Radiobeheer, Republiek Korea – Korea Law Information Center: bijlage 1, “1. Morsecode voor
    radiotelegrafie”, A. Koreaans; het “signaal voor het begin van de communicatie” onder de tekens ervan.
  - [한글 맞춤법 (Koreaanse spelling)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    bekendmaking 2017-12 van het Ministerie van Cultuur, Sport en Toerisme – Nationaal Instituut voor de Koreaanse Taal:
    artikel 4, opmerking 1.
  - [아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, Koreaanse uitgave)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    International Amateur Radio Union (IARU): pagina 25, de noot van de vertaler over de ruimte tussen Hangul-tekens.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: het beginsignaal;
    cijfers en leestekens.

### Japans

- **Tabel** – bijgevoegde tabel 1 van 「無線局運用規則」 (Bedrijfsregels voor radiostations), “1 和文”, en de
  opmerkingen erbij. Cijfers en de leestekens die in de tabel ontbreken, zijn internationaal.
- **Door de tool bepaald**
  - Stemhebbende en half-stemhebbende kana gaan als de kana en ゛ of ゜, en worden bij het teruglezen samengevoegd (ガ
    is カ en ゛). Hiragana gaat als katakana, kleine kana als grote, halve breedte als volle breedte: がっこう wordt
    teruggelezen als ガツコウ. De kanji-cijfers 一 tot 〇 gaan als 1 tot 0 en worden teruggelezen als 1 tot 0. Kanji, 。
    en 「 staan niet in de tabel en worden `#`.
  - Tekst die van kana naar Latijnse letters wisselt, verzendt ラタ `...-.`, en bij het terugwisselen ホレ `-..---` –
    afkortingen alleen voor binnenlands gebruik in bijgevoegde tabel 2 van dezelfde regels. Ze binnen een tekst
    gebruiken om van tabel te wisselen, is de eigen werkwijze van de tool, en hij zet geen ラタ aan het eind van een
    bericht. Het 「和欧文切替符号」 ツツ uit de regels zoals ze voor het eerst werden afgekondigd (1950), staat er niet
    meer in en wordt niet gebruikt.
  - De kanatoetsen staan in de volgorde van de gojūon-tabel, hoewel de regels ze in iroha-volgorde opsommen.
- **Bronnen**
  - [無線局運用規則 (Bedrijfsregels voor radiostations)](https://laws.e-gov.go.jp/law/325M50080000017), regel nr. 17
    van 1950 van de Commissie voor Radioregulering – e-Gov Law Search: artikel 12; bijgevoegde tabel 1, “1 和文” en de
    opmerkingen erbij; bijgevoegde tabel 2, “2 (2) afkortingen alleen voor binnenlands gebruik”, ホレ en ラタ; artikel
    29, lid 3.
  - [官報 号外第126号 (Officieel Publicatieblad, extra nummer 126, 30 november 1950)](https://dl.ndl.go.jp/pid/2963714/1/33),
    Drukkerijbureau van het ministerie van Financiën – National Diet Library Digital Collections: de regels zoals ze
    werden afgekondigd, met 「和欧文切替符号」 ツツ in bijgevoegde tabel 2 (p. 42); de 和文-tabel (p. 32–33) is dezelfde
    als nu.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Unicode Consortium: 30AC KATAKANA LETTER GA, ontleed als 30AB (カ) en 3099 (het teken voor stemhebbend).

### Chinees (vereenvoudigd en traditioneel)

- **Tabel** – een Han-karakter wordt verzonden als de vier cijfers van zijn nummer in een telegraafcodeboek, als een
  woord op zich: telegrammen van en naar China konden worden geschreven in groepen van vier cijfers (Telegraafreglement
  van de ITU, 1958, nr. 142). Er zijn twee boeken, en dus twee talen: **Chinees (vereenvoudigd)** leest
  「标准电码本（修订本）」 (人民邮电出版社, 1983; 7.078 karakters), en **Chinees (traditioneel)** 「電碼新編」 (1976;
  9.026 karakters). Een pagina in `zh-hans` begint met het eerste, een pagina in `zh-hant` met het tweede.
- **Waar de nummers vandaan komen** – de eigenschappen kMainlandTelegraph en kTaiwanTelegraph van de Unicode Han
  Database: voorlopige eigenschappen (Provisional), afgeleid uit een conversietabel van 1984, en in 2018 gecorrigeerd
  aan de hand van de twee boeken. 61 cellen van 電碼新編 worden gelezen als de vorm die de koppeltabellen van CNS 11643
  daar nu hebben (爲 als 為); de gedrukte vorm gaat met hetzelfde nummer. De tabel wordt gemaakt door
  `scripts/make-codebooks.mjs` en niet met de hand geschreven.
- **Door de tool bepaald**
  - Latijnse letters, cijfers en leestekens zijn internationaal. 。 gaat als punt, 、 als komma, 「」『』 als
    aanhalingstekens. De signalen van drie letters uit de boeken, hun nummers voor tekens die geen Han-karakters zijn,
    en de afgekorte cijfers van de ITU worden niet gebruikt.
  - Een karakter dat niet in het boek staat, wordt `#`; vereenvoudigde en traditionele vormen worden niet tegen elkaar
    uitgewisseld – als je tekst schrijft die het andere boek beter leest, verandert de taal daarin.
  - Bij het teruglezen is een woord van alleen vier cijfers het karakter van het boek voor dat nummer, en Han-karakters
    worden aan elkaar geschreven. Een getal van vier cijfers in de tekst wordt ook als karakter teruggelezen.
  - Han-karakters zijn ook Japanse en Koreaanse letters: als de morsecodetaal Japans of Koreaans is, of als de tekst
    kana of Hangul bevat, krijgen Han-karakters geen nummer (`#`). In een andere taal verandert het schrijven van
    Han-karakters de taal in Chinees.
  - De twee boeken zijn een apart bestand van ongeveer 60 kB, dat wordt geladen wanneer voor het eerst een Chinese taal
    wordt gekozen, Han-karakters worden geschreven of een Chinese pagina van de uitleg wordt geopend; tot dan verschijnt
    een Han-karakter als `#`.
- **Bronnen**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 – ITU Library & Archives: artikel 19, nr. 142, groepen van vier cijfers in telegrammen afkomstig uit of
    bestemd voor China; artikel 16, nrs. 124–126, cijfers en de signalen voor afgekorte cijfers.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Unicode Consortium, 2026: kMainlandTelegraph en kTaiwanTelegraph, het nummer van elk karakter.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Unicode
    Consortium, 2026: de beschrijving van beide eigenschappen – Provisional, afgeleid uit een conversietabel van 1984
    (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    document L2/18-096 van het Unicode Technical Committee, 2018, en
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    de waarden gecorrigeerd aan de hand van de boeken, met afbeeldingen van de pagina's.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社,
    1983 – de catalogusvermelding van de National Diet Library, Japan.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (Ministerie
    van Digitale Zaken), 2026 – open data onder de Open Government Data License, version 1.0: de vormen die nu worden
    geschreven in de cellen 0000–7902.

### Russisch

- **Tabel** – de 31 Russische letters uit bijlage 4 van 「Методические указания по вопросам международной авиационной
  электросвязи」 (1974) van het Ministerie van Burgerluchtvaart van de USSR. In de geldende wetten van Rusland werd geen
  tabel van cyrillische morse gevonden: de regels voor radiosport van het Ministerie van Sport (2022) definiëren
  morsecode als ITU-R M.1677-1 en geven geen tabel voor het cyrillisch. Cijfers en leestekens zijn de internationale;
  de leestekens die de handleiding markeert als “alleen in de USSR gebruikt” (de punt `......`, de komma `.-.-.-` en
  andere), worden niet gebruikt, omdat de huidige regels morse definiëren als de internationale code.
- **Door de tool bepaald**
  - Ъ staat niet in de handleiding: het is `.--.-.`, zoals zowel het Sovjet-marineleerboek van S. N. Archipov (1949)
    als TM 11-459 (1943) van het ministerie van Oorlog van de VS het geven – de internationale @, die het Russisch
    daarom omgeschakeld naar Latijn verzendt.
  - Ё gaat als Е.
  - Waar de tekst wisselt tussen cyrillische en Latijnse letters, wordt net als in het Koreaans het beginsignaal
    `-.-.-` verzonden – de documenten geven geen omschakelsignaal.
  - De toetsen volgen het ЙЦУКЕН-toetsenbord.
  - De pagina in de uitleg geeft de geschiedenis van de tabel vanaf het decreet van 1856 (Volledige Wettenverzameling,
    nr. 30631) en de tabel daarvan.
- **Bronnen**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    Ministerie van Burgerluchtvaart van de USSR, 1974 – scan in het Internet Archive: bijlage 4, “Сигналы
    международного кода Морзе” (p. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)
    en [отд. 2](https://elib.shpl.ru/ru/nodes/350), Russische Rijk, 1856 – elektronische bibliotheek van de Openbare
    Historische Staatsbibliotheek van Rusland: nr. 30631 van 21 juni 1856 (p. 366) en de tabel daarbij (p. 204).
  - [Правила вида спорта «радиоспорт» (Regels voor radiosport)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    besluit nr. 230 van het Ministerie van Sport van Rusland van 28 maart 2022: 1.24, definitie van morsecode;
    18.1.2.4, timing; 18.2.4.29, radiogrammen in het cyrillisch.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    ministerie van Oorlog van de VS, 1943 – govinfo.gov: bijlage VII, 2 “Russian Morse characters” (p. 71), Ъ.
  - [Наблюдение и связь на военном корабле (3e druk)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Archipov – Militaire Uitgeverij van het Ministerie van de Strijdkrachten van de USSR, 1949 – scan in het
    Internet Archive: bijlage II, “Азбука Морзе” (p. 89), Ъ.

### Arabisch

- **Tabel** – er werd geen tabel gevonden die door een Arabisch land of door de ITU is gepubliceerd, dus leest de tool
  de tabel uit bijlage VII 3 van TM 11-459 (1943) van het ministerie van Oorlog van de VS: 28 letters en ء. Dezelfde
  tekening werd hetzelfde jaar gedrukt in QST, het tijdschrift van de American Radio Relay League, in een artikel dat
  zegt dat de tabel in 1936 afkomstig was van de telegrafist van een telegraafkantoor in Opper-Egypte – twee drukken van
  één tabel, niet twee tabellen die elkaar bevestigen. Acht van de letters komen overeen met een artikel uit 1936 over
  het systeem dat in Egypte en Soedan werd gebruikt. Beide drukken tekenden de cel `...-` zonder de punt van ض; QST
  corrigeerde dat in maart 1943, en de tool schrijft ض.
- **Door de tool bepaald**
  - Een letter die niet in de tabel staat, gaat als de letter waarop hij wordt geschreven: ة als ه, أ إ آ ٱ als ا, ؤ
    als و, ئ ى als ي (de ى van de tabel wordt ي geschreven). Korte klinkers en de tatweel ـ worden niet verzonden, zoals
    QST zegt.
  - Arabisch-Indische en Oost-Arabisch-Indische cijfers gaan als 0–9, en ، ؟ als de internationale komma en het
    vraagteken; ؛ is `#`.
  - Waar de tekst wisselt tussen Arabische en Latijnse letters, wordt net als in het Koreaans `-.-.-` verzonden.
  - De toetsen volgen het Arabische toetsenbord. Het tekstvak neemt de richting over van de eerste geschreven letter.
- **Bronnen**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    ministerie van Oorlog van de VS, 1943 – govinfo.gov: bijlage VII, 3 “Arabic Morse characters” (p. 72).
  - [QST, januari 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League – scan in het
    Internet Archive: W. H. Worrell, “The Arabic Telegraphic Alphabet” (p. 34), en de notitie over de auteur (p. 16).
  - [QST, maart 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: “Feed Back” (p. 90), de ontbrekende punt
    boven de letter voor ḍ.
  - [Bantu Studies, deel 10, nr. 1 (maart 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N.
    Tucker, “African Alphabets and the Telegraph Problem” – een artikel in een wetenschappelijk tijdschrift: p. 67–68,
    acht letters van het systeem om Arabisch te verzenden in Egypte en Soedan.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: alleen Latijnse
    letters, cijfers en leestekens, ook in de Arabische uitgave.

### Thai

- **Tabel** – er werd geen tabel gevonden die door een Thaise wet of door de NBTC is gepubliceerd, dus leest de tool de
  tabel uit 203.2 van 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012) van de Koninklijke Thaise Marine. Waar
  「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) van de Koninklijke Thaise Luchtmacht en de Thai Junior Encyclopedia (deel 7) het
  samen anders hebben, volgt de tool die twee: ็ is `---..` (de marine geeft `.-.-`, het signaal van แ), ๆ is `---.-`
  en ฯลฯ is `-.---` (de marine heeft deze twee andersom).
- **Door de tool bepaald**
  - Letters in één cel delen het signaal ervan en worden teruggelezen als de eerste letter van de cel (ฆ als ค, ไ als
    ใ). ั้ en ฯลฯ zijn elk één signaal. ฃ ฅ ๅ, die niet in de tabel staan, gaan als ข ค า, die hetzelfde klinken, en ฤา
    als ฤ en า. Thaise cijfers gaan als 0–9. Tekens worden verzonden in de volgorde waarin ze worden geschreven.
  - ๊ heeft het signaal van het cijfer 7 en ็ dat van 8: ๊ wordt alleen als zichzelf gelezen direct na een medeklinker
    of een klinker die erboven of eronder wordt geschreven, en ็ alleen direct na een medeklinker; een 7 of 8 op die
    plaatsen wordt omgeschakeld naar Latijn verzonden.
  - Een spatie tussen Thaise woorden gaat als het spatieteken van de tabel `.--.--` (2.8.2); `.-..--`, dat de
    luchtmacht geeft, wordt ook als spatie gelezen.
  - Waar de tekst naar Latijnse letters wisselt, wordt EG EG verzonden, en ท ท waar hij terugwisselt (2.7 van het
    handboek, voor de eigen berichtteksten van de marine), met een letterruimte ertussen: `. --. . --.`,
    `-..-- -..--`. EG EG wordt alleen als het signaal gelezen terwijl Thai wordt gelezen, en ท ท alleen terwijl de
    internationale code wordt gelezen. Ze in elke tekst gebruiken is de eigen keuze van de tool.
  - De medeklinkertoetsen staan in de volgorde ก tot ฮ.
- **Bronnen**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Koninklijke Thaise Marine,
    Afdeling Marinecommunicatie en Informatietechnologie, 2012: 203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (p. 39–42) –
    de tabel, cijfers, gemengde berichten, timing, het spatieteken.
  - [ยุคแรก (Het eerste tijdperk)](https://www.ncit.navy.mi.th/The-first-era), Koninklijke Thaise Marine, Afdeling
    Marinecommunicatie en Informatietechnologie: Thaise morse in officieel gebruik sinds 1 november 1912 (B.E. 2455).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Koninklijke Thaise Luchtmacht, Directoraat Communicatie en Elektronica, 2024: “ประมวลสัญญาณมอร์สไทย” (p. 27–29) –
    de signalen van ็, ั้, ๆ, ฯลฯ en het spatieteken.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Thai Junior Encyclopedia
    Foundation – een encyclopedie die op koninklijk bevel is gemaakt, geen voorschrift of handboek: “โทรคมนาคม
    (ภาคแรก)”, p. 269, de tabel van Thaise telegraafmorse die voor het eerst werd gebruikt op 1 november 1912, en de
    opmerking erbij.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: cijfers en
    leestekens.

### Vietnamees

- **Tabel** – er is geen morsetabel van Vietnamese letters. De letters met diakritische tekens en de tonen worden
  uitgespeld in de letters A–Z – de telegrafische spelling van artikel 30 van het reglement dat werd uitgevaardigd bij
  decreet nr. 44-CP (1961) van de Regeringsraad – en verzonden in de internationale code: Ă AW, Â AA, Đ D, D Z, Ê EE,
  Ô OO, Ơ OW, Ư W, ƯƠ WO; de tonen sắc S, huyền F, hỏi R, ngã X, nặng J. Het decreet is alleen gelezen zoals het is
  overgenomen door een particuliere juridische databank, en de uitleg zegt dat.
- **Door de tool bepaald** (het artikel zegt het niet)
  - De letter van de toon komt aan het eind van het woord – een reeks Latijnse letters (Hoàng als HOANGF); elk deel van
    een woord met een koppelteken apart; twee toontekens in één woord na elkaar (Hànội als HANOOIFJ). Việt Nam gaat als
    VIEETJ NAM, Đức als DWCS, người als NGWOIF.
  - Een tekst zonder Vietnamese diakritische tekens gaat zoals hij geschreven is (d als D). Een tekst met zelfs maar één
    zo'n teken gaat met elke d als Z – ook een woord uit een andere taal dat erin staat.
  - Alleen als de morsecodetaal Vietnamees is; dan wordt een diakritisch teken op een klinker als Vietnamees gelezen (É
    is E en S). In een andere taal gaan Vietnamese letters als hun gewone letters, en Vietnamese tekst verandert de taal
    niet.
  - Bij het teruglezen blijft de spelling zoals ze is (VIEETJ): geen enkel document geeft een regel om de diakritische
    tekens terug te zetten. De toetsen zijn de internationale.
- **Bronnen**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Regeringsraad (Hội đồng Chính phủ), vervangen in 1973 – zoals overgenomen door de particuliere juridische databank
    caselaw.vn: artikel 30 van het reglement, de letters die in plaats van de diakritische tekens worden gebruikt.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Regeringsraad – zoals overgenomen door caselaw.vn: artikel 2, dat het reglement van 1961 vervangt; artikel 32 van
    het telegraafreglement, “phải đánh dấu hoặc dùng chữ cái thay dấu”.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: letters, cijfers,
    leestekens en timing.

### Talen met Latijnse letters

Spaans, Portugees, Duits, Nederlands, Zweeds, Pools, Frans en Turks lezen de internationale code en de eigen letters
waarvoor een document signalen geeft. Hun pagina's delen het volgende:

- **De facultatieve letters** – nr. 131 van het Telegraafreglement van de ITU (Genève, 1958) staat het gebruik ervan
  toe “in de betrekkingen tussen landen die ze aanvaarden”: ä of æ `.-.-`, á of å `.--.-`, ch `----`, ñ `--.--`, ö of
  ø `---.`, ü `..--`. In het reglement van Brussel van 1928 stonden ze in de tabel van letters; CCITT-aanbeveling F.1
  (1980) is het laatste gevonden ITU-document dat ze geeft; ITU-R M.1677-1 heeft er geen van, alleen É. Hun signalen
  zijn die van geen enkele internationale letter, dus ze worden teruggelezen in de gekozen taal: `---.` is Ö in het
  Duits en Ó in het Pools.
- **CH** – c en h verzonden als één signaal. ch in het tekstvak gaat als c en h (zodat Engelse “ch” twee letters
  blijft), en `----` wordt teruggelezen als CH.
- **Letters die een tabel mist** gaan zonder hun diakritische tekens en tellen als teruggelezen – Ó geschreven in het
  Spaans gaat als O, hoewel het Pools er een signaal voor heeft, en verandert de taal niet in Pools. Alleen een letter
  die een letter op zich is, geen letter met een teken (Ł, Æ, Ø), verandert de taal. Dit is de eigen keuze van de tool;
  de dichtstbijzijnde gronden zijn het telegraafreglement van Polen van 1931 (§ 88), het post- en
  telecommunicatiereglement van Brazilië van 1951 (artikel 161) en het reglement van de ITU van 1958 (nr. 89).
- **Toetsen** – de eigen letters van een taal staan waar het toetsenbord ervan ze heeft (de Ü Ö Ä van het Duitse
  QWERTZ, AZERTY voor Frans, de Spaanse Ñ, de Zweedse Å Ö Ä, de Ü Ş Ö van het Turkse Q-toetsenbord); letters die het
  toetsenbord mist, volgen na de laatste rij letters, en het Pools heeft zijn negen letters op één rij.
- **Gedeelde bronnen**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 – ITU Library & Archives: artikel 16, nr. 131 (p. 21); nr. 89 (p. 15), de e met accent op drukkende
    telegrafen.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Bureau van de Internationale Telegraafunie (Bern), 1928: sectie A, “Signaux du code Morse” (p. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, “Transmission of accented letters (other than e)” (p. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: de letters a–z en
    de e met accent; cijfers, leestekens en timing.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 nr. 36, pos. 275 – de databank van rechtshandelingen van de Sejm: § 88, Latijnse letters met
    diakritische tekens, zonder die tekens waar het verzenden ervan moeilijk is.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    reglement van de post- en telecommunicatiediensten van Brazilië, ingetrokken in 1979 – Presidentschap van Brazilië:
    artikel 161, de letters van een telegram zijn A tot Z; accenten die het apparaat niet kan weergeven, worden
    weggelaten (§ 1).

#### Spaans

Á Ñ Ü CH, uit nr. 131. Í Ó Ú gaan als I O U. ¿ en ¡ worden niet verzonden: geen tabel heeft ze, en de ? of ! aan het
eind van de zin zegt hetzelfde (de ! zelf, die de internationale code mist, is `#`).

#### Portugees

Á, uit nr. 131. Ç Ã Õ zijn niet toegevoegd: het Braziliaanse decreet nr. 4.053 van 1901 gaf binnenlandse signalen voor
ç en ão, maar het Braziliaanse reglement van 1951 liet accenten weglaten, en het Portugese van 1922 stond alleen de
signalen van de internationale dienst toe.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  Portugees Ministerie van Communicatie, Diário do Governo, 30 november 1960: nr. 131 (p. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), decreet van
  de president van Brazilië – het wetgevingsportaal van de Federale Senaat (de tabel gelezen op de scan van de
  wettenverzameling van 1901, deel II, p. 677): artikel 138, “No serviço interior tem mais”, ç en ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), Portugees Ministerie van
  Handel en Communicatie, Diário do Govêrno: artikel 195 (p. 280), alleen de signalen die voor de internationale dienst
  zijn toegestaan.

#### Duits

Ä Ö Ü CH, uit nr. 131; Æ Ø gaan met de signalen van Ä Ö en worden teruggelezen als Ä Ö. ß gaat als ss – § 25 E2 van de
officiële regels van de Duitse spelling, voor als ß niet beschikbaar is.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Raad voor de Duitse Spelling – het exemplaar van het ministerie van Onderwijs van Nedersaksen: § 25 E2 en E3.

#### Nederlands

Ä Ö Ü, uit nr. 131; Æ Ø gaan met de signalen van Ä Ö en worden teruggelezen als Ä Ö. Ë Ï gaan als E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Koninkrijk der Nederlanden, 1959: nr. 131 (p. 211), het Franse origineel en de Nederlandse vertaling.

#### Zweeds

Å Ä Ö, uit nr. 131; Æ Ø gaan met de signalen van Ä Ö en worden teruggelezen als Ä Ö.

#### Turks

Ö Ü uit nr. 131, en Ş `----` uit de modules van het Ministerie van Nationaal Onderwijs voor beroepsscholen
(2012, 2015) – het signaal van CH in nr. 131, dat het Turks niet gebruikt. Ø gaat met het signaal van Ö. Ç en Ğ,
waarvan de signalen niet zijn gevonden, gaan zonder hun diakritische tekens; ı en İ gaan als I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), staatsblad van Türkiye:
  nr. 131 (p. 11), in het Turks naast de Franse tekst.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Ministerie van Nationaal Onderwijs, Ankara, 2012: p. 5, “ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”;
  p. 6, figuur 1.2 “Mors alfabesi”.
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  Ministerie van Nationaal Onderwijs, Ankara, 2015: figuur 2.2 “Mors alfabesi”, dezelfde tabel.

#### Pools

De negen letters van de beschikking van het Ministerie van Posterijen en Telegrafie van 1919 (Ą Ć Ę Ł Ń Ó Ś Ź Ż), met
CH en Ü zoals in de 37 signalen van het handboek van de Directie van Posterijen en Telegrafie (rond 1929); Ä É Ö delen
de cellen van Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  Pools Ministerie van Posterijen en Telegrafie, 12 september 1919 – Dziennik Urzędowy Ministerstwa Poczt i Telegrafów
  1919 nr. 14, Polona: punt 4 (p. 7), de signalen van de negen letters, voor binnenlands verkeer.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Directie van Posterijen en Telegrafie in Warschau, rond 1929 – Polona: p. 7, de beschikking van 1919;
  p. 9, het Pools-Latijnse alfabet van 37 signalen.

#### Frans

Er werd geen in Frankrijk gepubliceerd document gevonden dat signalen geeft voor à en ç, dus leest de tool het
“Alfabet francuski” uit § 6 van de instructie voor het verzenden en ontvangen van morse (1928) van het Poolse
Ministerie van Militaire Zaken: À Ç É – dezelfde als in twee handboeken van een Franse militaire uitgever – en Ü CH uit
nr. 131. Â, die de instructie in de cel van À zet, gaat met het signaal daarvan, en È Ê met dat van É; bij het
teruglezen is een cel de eerste letter ervan (TRÈS wordt teruggelezen als TRÉS). Ë Î Ï Ô Ù Û Ÿ gaan zonder hun
diakritische tekens, en Œ als OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  Pools Ministerie van Militaire Zaken, Warschau, 1928 – Polona: § 6 “Znaki Morse'a wg. kolejności alfabetycznej”
  (p. 6–7), de kolom “Alfabet francuski”.
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 – scan in het Internet Archive: “Suppléments. I. Signaux Morse”
  (p. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert en Capitaine Dain, Charles-Lavauzelle et Cie, 1935 – scan in het Internet Archive: “4° Lettres avec
  accent ou signe” (p. 5), ä, à, ç, é, ö, ü.

### Gelezen als de internationale code

- **Italiaans en Indonesisch** – er werd geen document gevonden dat signalen geeft voor hun letters met diakritische
  tekens; ze lezen de internationale code, en hun letters gaan zonder diakritische tekens.
- **Hindi** – de telegraafdienst van India voerde vanaf 1949 morseverkeer in het Hindi in, maar er werd geen tabel
  gevonden die hij publiceerde; de enige gevonden tabel staat in een artikel van een taalkundige (A. R. Kelkar, 1969),
  zonder regel om terug te lezen. Hindi leest de internationale code.

## Uitproberen

Morse Code Translator draait op [hobbyworker.me](https://hobbyworker.me/nl/services/morse-code-translator/).

## Vereisten

- Een recente browser: Chrome of Edge 123 of nieuwer, Safari 17.5 of nieuwer, Firefox 125 of nieuwer – volgens de
  compatibiliteitsgegevens van MDN de eerste versies met alles wat de tool gebruikt (CSS `light-dark()`,
  `Intl.Segmenter`). Hij is uitgeprobeerd in Chrome op macOS.
- Geluid wordt gemaakt met de Web Audio API en start alleen nadat er iets is ingedrukt, zoals browsers vereisen.
- De microfoon heeft een beveiligde pagina nodig (HTTPS, of `localhost`) en de toestemming van de bezoeker; binnen een
  `<iframe>` moet het frame dat toestaan (`allow="microphone"`). Hij leest het geluid met een `AudioWorklet` die wordt
  geladen van een `blob:`-adres.
- Er wordt nergens verbinding mee gemaakt: de tool doet geen verzoeken, behalve om de eigen bestanden te laden – de
  module en de bijbehorende chunks, uit de map waarin de module staat. Een Content Security Policy moet die bestanden en
  de worklet van de microfoon toestaan (`script-src 'self' blob:`), en ook de stijlen die het element in zijn eigen
  shadow root zet (`style-src 'unsafe-inline'`).

## Bouwen

```sh
npm install
npm run dev     # de demopagina op poort 5198, met schakelaars voor taal, thema en breedte
npm test        # unittests (Vitest)
npm run check   # opmaak, typen en de controle dat elke import naar binnen wijst
npm run build   # dist/morse-code-translator.js, de bijbehorende chunks en THIRD_PARTY_LICENSES.txt
```

Bouwen en testen zijn gecontroleerd met Node.js 24.

`dist/morse-code-translator.js` is een ES-module die Svelte bevat en bij het laden `<morse-code-translator>`
registreert. Ernaast staan de bestanden die worden geladen wanneer ze nodig zijn: de teksten en de uitleg van elke taal
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) en de twee Chinese codeboeken
(`morse-code-translator-codebook-tables-….js`). Houd ze bij elkaar in één map en lever `THIRD_PARTY_LICENSES.txt` mee.

De codeboeken in `src/data/codebook-tables.ts` worden gemaakt, niet geschreven:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` schrijft ze opnieuw uit `Unihan_OtherMappings.txt` (in
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) en de koppeltabellen van CNS 11643
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Gebruik

1. **Translate**, het eerste tabblad: typ in het vak **Text** en de morsecode verschijnt in het vak **Morse code**, of
   zet morsecode in dat vak en de tekst verschijnt.
2. Onder het tekstvak zegt **Morse code language** met welke tabel morsecode wordt teruggelezen. Kies een andere om het
   morsecodevak daarin opnieuw te lezen; de regel eronder noemt de bron van de tabel, en als je erop drukt, opent de
   pagina van die taal in de uitleg.
3. Kies onder het morsecodevak de **Notation** en de **Playback speed**, en druk op **Play** om het te horen en op
   **WAV** om het op te slaan.
4. Kies onder de vakken een manier om morsecode in te voeren: **Keys**, **Telegraph key**, **Audio file** of
   **Microphone**. Elke manier zet wat hij leest aan het eind van het morsecodevak. De opties van elke manier staan
   erboven: **What the keys hold**, **Telegraph key speed** en de **Listening speed** van de microfoon.
5. **Layout**, bovenaan, zet de vakken naast elkaar of onder elkaar.
6. **Guide**, het tweede tabblad, toont de lijst met talen en de pagina van de gekozen taal – de taal die wordt gelezen
   wanneer het tabblad wordt geopend. Het tabblad Translate verlaten stopt het geluid en de microfoon.

## Gebruik in een pagina

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

Het element heeft geen eigen attributen.

- De taal is de `lang` van het element of van de dichtstbijzijnde voorouder – meestal `<html lang>` – en verandert mee.
  Alleen als geen enkel element een taal opgeeft, wordt de taal van de browser gebruikt. De talen zijn `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Spanje) `es-419` (Latijns-Amerika) `fr` `pt` (Portugal) `pt-br` (Brazilië) `vi` `de`
  `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tags zoals `zh-TW` of `pt-BR` worden omgezet. De interface en de uitleg
  zijn beschikbaar in elk van deze talen, en de taal van de pagina bepaalt ook met welke morsecodetaal wordt begonnen.
  In het Arabisch is de tool van rechts naar links opgemaakt, terwijl morsecode van links naar rechts blijft.
- Licht of donker komt van de CSS-eigenschap `color-scheme`, standaard de instelling van het apparaat. Om de donkere
  modus van de pagina te volgen, geef je het element een eigen waarde: `morse-code-translator { color-scheme: inherit; }`
  neemt die van de pagina over, of `morse-code-translator { color-scheme: dark; }` zolang de pagina donker is.
- Het element vult de breedte die zijn container biedt en herschikt zichzelf wanneer die smal is.
- Er wordt niets bewaard: geen `localStorage`, geen cookies, niets in het adres van de pagina. Wat er wordt getypt, de
  gekozen audiobestanden en wat de microfoon hoort, blijven in de pagina tot die wordt gesloten, en de opties gaan terug
  naar hun beginwaarden.
- Wat de bezoeker doet, wordt verstuurd als een `morse-code-translator`-event dat opborrelt (bubbling) en composed is.
  De `detail` ervan bevat soorten, talen, snelheden en resultaten, nooit de geschreven tekst of morsecode, een geluid,
  de naam of inhoud van een bestand, of wat de microfoon hoort. Typen, seinen en de snelheidsschuifregelaars worden
  verstuurd zodra ze 1,5 seconde stilstaan:

  | `detail.type` | Verstuurd wanneer                                                                                                                             | Andere velden                                                                                                                                                                                              |
  | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | Er is met de hand in het tekstvak of het morsecodevak geschreven. Een leeg vak, en hetzelfde nog eens in dezelfde taal, worden niet verstuurd | `direction` (`encode`, `decode`), `language`, `result` (`ok`, of `unknown` als iets geen tegenhanger had)                                                                                                  |
  | `language`    | De morsecodetaal is veranderd                                                                                                                 | `language`, `how` (`manual`, of `automatic` als die de tekst volgde)                                                                                                                                       |
  | `play`        | Er is op Play gedrukt terwijl er iets af te spelen was                                                                                        | `wpm`, `result` (`playing`, of `silent` als de browser geen geluid heeft)                                                                                                                                  |
  | `download`    | Het WAV-bestand is gedownload                                                                                                                 | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                      |
  | `input`       | Er is morsecode ingevoerd met de toetsen of de seinsleutel                                                                                    | `way` (`keys`, `telegraph_key`), `language`, en bij de seinsleutel `wpm` zoals gelezen                                                                                                                     |
  | `recording`   | Er is een audiobestand gelezen                                                                                                                | `result` (`read`, `no_tone`, `unreadable`), `wpm` als het gelezen is, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                       |
  | `microphone`  | De microfoon is gestart of gestopt                                                                                                            | `action` (`start`, `stop`); bij het starten `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`), bij het stoppen `wpm` (`null` als er niets gehoord is)                                    |
  | `setting`     | Er is een optie gekozen of een snelheid ingesteld                                                                                             | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) met `value`, de id van de keuze in snake case, zoals `text_over_morse`; of `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) met `wpm` |
  | `tab`         | Er is een tabblad gekozen                                                                                                                     | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                         |
  | `explain`     | De pagina van een taal in de uitleg is gekozen                                                                                                | `language`, `from` (`list`, of `basis` voor de regel onder de morsecodetaal)                                                                                                                               |

  `language` is `international` of de code van de taal: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de`
  `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` en de typen `Locale`, `LanguageTag` en `TranslatorEvent` worden geëxporteerd.

Een eigen build kan twee onderdelen aan de tool toevoegen. `buttonRowItem()` geeft een Svelte-component die aan het eind
van de rij met manieren om morsecode in te voeren wordt getekend, en `footer()` een component die helemaal onderaan
wordt getekend; elk krijgt de getoonde taal mee (`{ language }`, het type `PartProps`) en staat binnen de shadow root
van de tool, in de kleuren ervan (de custom properties `--mct-*`):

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

`src/app/index.ts` registreert niets, zodat de subklasse de naam `morse-code-translator` kan aannemen. De broncode is
geschreven met de padaliassen die in `vite.config.ts` zijn ingesteld (`$domain`, `$data`, `$presentation`, `$ui`), en
laadt de chunks die naast de module staan met `import()`; een build die de broncode compileert, heeft dezelfde aliassen
nodig.

## Structuur

```
src/
├── domain/         de tabellen en regels van elke taal, tekst omzetten in morsecode en terug, timing, tonen en snelheid in geluid vinden, het WAV-bestand maken (geen invoer of uitvoer)
├── data/           geluid, de microfoon, audiobestanden en downloads, timers, de taal van de pagina, de codeboeken
├── presentation/   wat de interface tekent: de vakken, de keuzes, de toetsen, de seinsleutel, het audiobestand, de microfoon, het afspelen, de uitleg
├── ui/             de interface (Svelte), de teksten ervan (words/) en de pagina's van de uitleg (explain/)
└── app/            het element <morse-code-translator> – index.ts is de publieke API en registreert niets, main.ts is het startpunt van de bundel
tests/              Vitest – de tabellen en regels van elke taal, timing, tonen en snelheid gelezen uit geluid (bestanden die de tool opslaat, worden teruggelezen), het WAV-bestand, de vakken, de toetsen en invoer, de uitleg
scripts/            make-codebooks.mjs, dat de codeboeken maakt, en de controle dat elke import naar binnen wijst: ui → presentation → domain ← data
licenses/           de vermeldingen bij de gegevens van de codeboeken (Unicode, CNS 11643), en CC BY-SA 4.0
docs/               deze README's
index.html          de demopagina
```

Alleen `ui` en `app` importeren Svelte; `npm run check` controleert dat. De teksten van elke taal hebben dezelfde
sleutels als het Engels; de typechecker controleert dat.

## Beperkingen

- Sommige berichten klinken bij verschillende snelheden precies hetzelfde, dus geen enkele analyse van geluid kan ze
  uit elkaar houden: TTT bij 40 woorden per minuut is S bij 13⅓, en TTTTT bij 15 is het cijfer 5 bij 5. Een bestand
  met signalen die allemaal even lang zijn, wordt gelezen op de snelheid die dichter bij 20 woorden per minuut ligt –
  corrigeer het vak als dat verkeerd is geraden.
- De microfoon hoort één toon tegelijk, en ruis, andere tonen en een onvaste hand zorgen ervoor dat hij verkeerd leest.
  Hij is uitgeprobeerd met een echte microfoon, en in Chrome en Safari met opnamen die als microfoon werden ingevoerd;
  nog niet met een radio.
- Bij het teruglezen komt morsecode eruit in hoofdletters, in één taal. Twee schriften zonder omschakelsignaal ertussen
  (bijvoorbeeld Hangul en kana) worden in één ervan teruggelezen, en de tool zegt dat.
- Vietnamees wordt teruggelezen in de telegrafische spelling (VIEETJ), niet met de diakritische tekens. Een cel met
  letters wordt teruggelezen als de eerste letter ervan (Thaise ไ als ใ, Franse È als É).
- Tekens die in geen enkele tabel staan, worden `#`, waaronder leestekens buiten de standaard die sommige operators
  verzenden (`!`, `&`).
- De hoogte en het volume van de toon liggen vast (600 Hz).

## Licentie

MIT – zie [LICENSE](../LICENSE). De nummers van de twee Chinese codeboeken in `src/data/codebook-tables.ts`: de Unicode
License v3 en de Open Government Data License, version 1.0 – zie [licenses/data.txt](../licenses/data.txt). De
licenties van Svelte en van de gegevens van de codeboeken staan in `THIRD_PARTY_LICENSES.txt`, dat door de build wordt
geschreven. Het pictogram bovenaan: CC BY-SA 4.0 – zie [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
