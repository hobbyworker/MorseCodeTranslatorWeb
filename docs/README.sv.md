<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Appsymbol"></p>

<h1 align="center">Morse Code Translator för webben</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/sv/services/morse-code-translator/">Webbplats</a> · <a href="https://hobbyworker.me/sv/projects/morse-code-translator/">Blogg</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <b>Svenska</b> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

En webbkomponent som gör om text till morsekod och morsekod tillbaka till text, spelar upp den som ljud, sparar ljudet
som en WAV-fil och läser morsekod från tangenter, från en telegrafnyckel som man håller ned, från en ljudfil eller från
mikrofonen. Utöver den internationella koden skriver och läser den morsekoden för 16 språk till – koreanska, japanska,
kinesiska (två kodböcker), ryska, arabiska, thai, vietnamesiska och åtta språk med latinska bokstäver –, vart och ett
efter en tabell i en standard, en föreskrift eller en handbok, som anges i verktyget och
[nedan](#morsekodspråk-och-deras-källor). Allt sker i webbläsaren: det som skrivs, ljudfilerna som väljs och det som
mikrofonen hör skickas aldrig någonstans.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator på fliken Translate: ”KOREA 한국” i textrutan och dess morsekod i morsekodsrutan, startsignalen -.-.- före de latinska bokstäverna och igen före hangul. Under textrutan morsekodspråket, 한국어 (koreanska), och dess källa, Koreas föreskrift om drift av radiostationer, bilaga 1; under morsekodsrutan Notation, Play, WAV och uppspelningshastigheten. Nedanför sätten att mata in morsekod – Keys, Telegraph key, Audio file, Microphone – med tangenterna: punkt, streck, bokstavsmellanrum, stavelsemellanrum, ordmellanrum och backsteg">
  </picture>
</p>

| Inskrivet     | Morsekodspråk            | Morsekod                                                      | Tillbakaläst   |
| ------------- | ------------------------ | ------------------------------------------------------------- | -------------- |
| SOS           | Internationell (latinsk) | `... --- ...`                                                 | SOS            |
| Hello, world! | Internationell (latinsk) | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | Koreanska                | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | Koreanska                | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | Japanska                 | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | Japanska                 | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | Ryska                    | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | Arabiska                 | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | Thai                     | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | Kinesiska (förenklad)    | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | Kinesiska (traditionell) | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | Vietnamesiska            | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | Tyska                    | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | Spanska                  | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | Polska                   | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | Turkiska                 | `---- . -.- . .-.`                                            | ŞEKER          |

- **Åt båda hållen** – en textruta och en morsekodsruta; skriv i den ena så följer den andra direkt. Ett tecken utan
  signal visas som `#` i morsekodsrutan (`!` ovan), och en signal som inte är något tecken visas som `#` i textrutan.
  Text blir morsekod tecken för tecken, vart och ett från den tabell det finns i, så även text som blandar skriftsystem
  går över.
- **Ljud** – **Play** spelar upp morsekodsrutan som en ton på 600 Hz i uppspelningshastigheten (5 till 40 ord per
  minut, 20 från början). **WAV** (Download WAV) sparar samma ljud som `morse-code.wav`: 16-bitars PCM, en kanal,
  8 000 Hz, med 0,2 sekunders tystnad före och efter. Verktyget ritar samplen själv, så filen är densamma i alla
  webbläsare.
- **Keys** (tangenter) – tangenter under rutorna som matar in morsekod. **What the keys hold**: **Dot and dash** (med
  mellanrummen och ett backsteg), **Per character** (en tangent för varje tecken i morsekodspråket, med dess signal på)
  eller **Both**. Koreanska lägger till ett stavelsemellanrum. Med **Per character** har språken med en växlingssignal
  en tangent för den: **Hangul/Latin**, **To Latin**, **To kana**, **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** (telegrafnyckel) – en stor tangent: den låter så länge du håller den nedtryckt, ett kort tryck är en
  punkt och ett långt ett streck. När den är vald fungerar även mellanslagstangenten. Den läser i handens takt
  (**Follow the hand**, med start på 12 ord per minut) eller i en **Set speed** (fast hastighet), skild från
  uppspelningshastigheten.
- **Audio file** (ljudfil) – välj en inspelning av morsekod: verktyget hittar själv tonen (mellan 200 och 3 000 Hz) och
  hastigheten, utifrån hela inspelningen, och säger vad det läste (”Read at 600 Hz, 20 words a minute.”). Det läser
  alla ljud som webbläsaren kan öppna; Chrome öppnade WAV, MP3, M4A (AAC), Ogg (Opus) och FLAC. En fil som verktyget har
  sparat läses tillbaka som den var, vid 5 till 40 ord per minut.
- **Microphone** (mikrofon) – det som mikrofonen hör hamnar i morsekodsrutan allteftersom det kommer. Den läser i den
  hastighet den hittar (**Follow the sender**) eller i en **Set speed** (20 ord per minut från början): eftersom den hör
  det som kommer i stunden kan den inte, som en fil kan, vänta på hela meddelandet för att hitta hastigheten, och under
  10 ord per minut läser följandet de första bokstäverna fel. Lyssnandet slutar när ljud spelas upp, och uppspelningen
  slutar när lyssnandet börjar.
- **Morse code language** (morsekodspråk) – under textrutan: tabellen som morsekod läses tillbaka med, eftersom en
  signal inte säger något om skriften den skickades i – `.-` är A i den internationella koden, ㅗ på koreanska, イ på
  japanska, А på ryska, ا på arabiska och า på thai. Från början är det sidans språk när det finns en tabell för det,
  annars den internationella koden; när du skriver text som det valda språket inte kan läsa tillbaka byts det till det
  språk som kan. Raden under anger tabellens källa och öppnar dess sida i guiden.
- **Layout** och **Notation** – de två rutorna sida vid sida eller den ena ovanför den andra, vilken som helst först;
  punkter och streck skrivna `.` `-` eller `·` `−`. Rutorna är lika höga och håller sitt slut synligt medan morsekod
  matas in.
- **Guide** – den andra fliken: en sida för varje språk, med vad dess tabell följer, tabellen ritad från just den tabell
  som verktyget använder, vad verktyget har bestämt där inget dokument säger något, och källorna.

<p align="center"><img src="../.github/keys.png" width="720" alt="Fliken Translate med ”NHKテレビ” i textrutan, morsekodspråket 日本語 (japanska) och What the keys hold satt till Per character: tangenter för siffrorna, kana i gojūon-tabellens ordning, tecknen för tonande och halvtonande och skiljetecknen, var och en med sin signal under, sedan To Latin, Word space och backsteg"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Fliken Guide öppen på japanska: listan över språk till vänster, vart och ett med sin källa under; till höger vad tabellen följer – bifogad tabell 1 i Japans driftregler för radiostationer – och tabellen över kana, var och en med sin signal och den internationella bokstav som har samma signal"></p>

Verktygets gränssnitt och dess guide finns på 22 språk och följer språket på den sida där de ligger; för andra språk
visas engelska. Färgerna följer enhetens ljusa eller mörka inställning, eller sidans egen när sidan skickar den vidare.

Källkoden i det här arkivet är MIT-licensierad. Numren i de två kinesiska kodböckerna i `src/data/codebook-tables.ts`
är data hämtade från Unicode Han Database (Unicode License v3) och mappningstabellerna för CNS 11643 (Open Government
Data License, version 1.0) – se [`licenses/data.txt`](../licenses/data.txt). Ikonen högst upp visas som referens: den
omfattas inte av MIT-licensen utan av CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), och
byggen från det här arkivet innehåller den inte.

## Morsekodspråk och deras källor

Varje tabell som verktyget använder är hämtad ur ett dokument – en standard, en lag eller föreskrift, eller en handbok –
som lästs i original; ingen signal är skriven ur minnet. Där dokumenten inte säger hur något ska göras (hur en bokstav
som saknas i en tabell ska skickas, hur man växlar mellan två tabeller i en text) bestämmer verktyget, och dess guide
säger att det gjorde det. Guiden i verktyget har en sida för varje språk med samma källor och de fullständiga
tabellerna.

| Morsekodspråk                                       | Tabell                                                                                                      | Växling till latinska bokstäver och tillbaka |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Internationell (latinsk)                            | Rekommendation ITU-R M.1677-1 (2009)                                                                        | —                                            |
| Koreanska                                           | 「무선국의 운용 등에 관한 규정」 (Republiken Korea), bilaga 1                                               | `-.-.-` åt båda hållen                       |
| Japanska                                            | 「無線局運用規則」 (Japan), bifogad tabell 1, 和文                                                          | ラタ `...-.` och ホレ `-..---`               |
| Kinesiska (förenklad)                               | Fyrsiffriga nummer i 「标准电码本（修订本）」 (1983)                                                        | — (siffrorna är internationella)             |
| Kinesiska (traditionell)                            | Fyrsiffriga nummer i 「電碼新編」 (1976)                                                                    | — (siffrorna är internationella)             |
| Ryska                                               | Sovjetunionens ministerium för civil luftfart, vägledning om internationell flygtelekommunikation (1974)    | `-.-.-` åt båda hållen                       |
| Arabiska                                            | USA:s krigsdepartement, TM 11-459 (1943), bilaga VII                                                        | `-.-.-` åt båda hållen                       |
| Thai                                                | Kungliga thailändska flottan, handbok i flottans kommunikationsrutiner (2012), 203.2                        | EG EG och ท ท                                |
| Vietnamesiska                                       | Telegrafisk stavning enligt dekret nr 44-CP (1961), artikel 30, skickad i den internationella koden         | —                                            |
| Spanska, portugisiska, tyska, nederländska, svenska | ITU:s telegrafreglemente (Genève, 1958), nr 131                                                             | —                                            |
| Turkiska                                            | ITU:s telegrafreglemente (1958), nr 131, och modulen från ministeriet för nationell utbildning (2012)       | —                                            |
| Polska                                              | Polens post- och telegrafministerium, förordning av den 12 september 1919                                   | —                                            |
| Franska                                             | Polens ministerium för militära angelägenheter, instruktion om sändning och mottagning av morse (1928), § 6 | —                                            |

### Tidsförhållanden, hastighet och skrivsätt

- **Tidsförhållanden** – längderna i avsnitt 2 i rekommendation ITU-R M.1677-1: ett streck är tre punkter; mellanrummet
  mellan delarna i en bokstav är en punkt, mellan bokstäver tre, mellan ord sju. Ljud spelas upp med dessa längder, och
  ljudfilen, mikrofonen och telegrafnyckeln läses enligt samma proportioner.
- **Hastighet** – rekommendationen anger ingen. ”Ord per minut” räknar hur många gånger per minut ordet PARIS skulle
  skickas: PARIS är 50 punkter långt med mellanrummet efter, så vid 20 ord per minut varar en punkt 60 millisekunder.
- **Skrivsätt** – rekommendationen säger inte hur morse skrivs ned. Verktyget skriver en punkt som `.` och ett streck
  som `-` (eller `·` `−`), ett mellanslag mellan bokstäver och `/` mellan ord. I morsekodsrutan tar det också emot
  punkter skrivna `·` eller `•`, streck skrivna `−`, `–` eller `_`, och ord åtskilda av `|` eller av tre eller fler
  mellanslag.

### Internationell (latinsk)

- **Tabell** – bokstäverna, siffrorna, skiljetecknen och signalerna i avsnitt 1.1 i rekommendation ITU-R M.1677-1, och
  inget som saknas där. Multiplikationstecknet × skickas som X (3.2), och ”uppmaning att sända” är signalen för K; båda
  läses tillbaka som bokstaven.
- **Bestämt av verktyget** – ett tecken som saknas i rekommendationen (`!` `&` `$` `;` `%` med flera) blir `#`. En
  latinsk bokstav med diakritiska tecken som saknas där (à, ç, ñ, ö med flera) skickas utan sina diakritiska tecken – ß
  som ss (§ 25 E2 i de officiella reglerna för tysk stavning), đ som d, œ som o och e. En bokstav som är en egen
  bokstav snarare än en bokstav med ett tecken på, som Ł, byter morsekodspråket till ett som har den.
- **Källa** – [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en),
  Internationella teleunionen (ITU), oktober 2009: 1.1 bokstäver, siffror, skiljetecken och signaler;
  2 tidsförhållanden; 3.2 multiplikationstecknet.

### Koreanska

- **Tabell** – bilaga 1 till 「무선국의 운용 등에 관한 규정」 (Föreskrift om drift av radiostationer, ett
  tillkännagivande från Koreas centrala radioförvaltningskontor), ”1. Morsekod för radiotelegrafi – A. Koreanska”:
  14 konsonanter och 12 vokaler. Var och en är signalen för en latinsk bokstav i den internationella koden (`.-` är A
  där och ㅗ här). Siffror och skiljetecken är de internationella.
- **Bestämt av verktyget**
  - Tabellen har ingen signal för dubbelkonsonanterna ㄲ ㄸ ㅃ ㅆ ㅉ eller vokalerna ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ; den
    koreanska rättstavningen räknar i artikel 4, anmärkning 1, upp dem som bokstäver ”som skrivs genom att två eller
    fler bokstäver kombineras”. Var och en skickas som de bokstäver den består av, i skrivordning (ㅙ som ㅗ ㅐ), och
    likaså en konsonantgrupp i slutet av en stavelse (ㄳ ㄺ …).
  - Föreskriften anger inte mellanrummet mellan stavelser. Den koreanska utgåvan av IARU:s ”Ethics and Operating
    Procedures for the Radio Amateur” anger fem punkter mellan hangul-tecken; verktyget lämnar tre punkter mellan
    bokstäver, fem mellan stavelser och sju mellan ord, och skriver stavelser med två mellanslag emellan. Morse utan
    stavelsemellanrum sätts ihop till stavelser så som ett koreanskt tangentbord gör, så en dubbelkonsonant kan bli
    något annat (`-.- . .-- .-- .` är 아빠 eller 압바).
  - Där texten växlar mellan hangul och latinska bokstäver skickas startsignalen `-.-.-` – den internationella kodens
    startsignal och föreskriftens ”signal för att inleda kommunikation” (통신개시의 신호), inget tecken i någon av
    tabellerna – och läsningen växlar vid den. Detta är verktygets eget sätt, inte en signal som föreskriften anger för
    detta.
- **Källor**
  - [무선국의 운용 등에 관한 규정 (Föreskrift om drift av radiostationer)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정),
    centrala radioförvaltningskontoret, Republiken Korea – Korea Law Information Center: bilaga 1, ”1. Morsekod för
    radiotelegrafi”, A. Koreanska; ”signalen för att inleda kommunikation” bland dess tecken.
  - [한글 맞춤법 (Koreansk rättstavning)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    tillkännagivande 2017-12 från ministeriet för kultur, idrott och turism – Nationella institutet för koreanska
    språket: artikel 4, anmärkning 1.
  - [아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, koreansk utgåva)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    International Amateur Radio Union (IARU): sidan 25, översättarens anmärkning om mellanrummet mellan hangul-tecken.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: startsignalen;
    siffror och skiljetecken.

### Japanska

- **Tabell** – bifogad tabell 1 i 「無線局運用規則」 (Driftregler för radiostationer), ”1 和文”, och dess anmärkningar.
  Siffror och de skiljetecken som saknas i tabellen är internationella.
- **Bestämt av verktyget**
  - Tonande och halvtonande kana skickas som kanat och ゛ eller ゜, och sätts ihop när de läses tillbaka (ガ är カ och
    ゛). Hiragana skickas som katakana, små kana som stora, halvbredd som helbredd: がっこう läses tillbaka som ガツコウ.
    Kanji-siffrorna 一 till 〇 skickas som 1 till 0 och läses tillbaka som 1 till 0. Kanji, 。 och 「 finns inte i
    tabellen och blir `#`.
  - När texten växlar från kana till latinska bokstäver skickas ラタ `...-.`, och när den växlar tillbaka ホレ `-..---`
    – förkortningar endast för inrikes bruk i bifogad tabell 2 i samma regler. Att använda dem inuti en text för att
    växla tabell är verktygets eget sätt, och det lägger inte till ラタ i slutet av ett meddelande. 「和欧文切替符号」
    ツツ i reglerna så som de först utfärdades (1950) finns inte längre i dem och används inte.
  - Kanatangenterna ligger i gojūon-tabellens ordning, fast reglerna räknar upp dem i iroha-ordning.
- **Källor**
  - [無線局運用規則 (Driftregler för radiostationer)](https://laws.e-gov.go.jp/law/325M50080000017),
    radiotillsynskommissionens regel nr 17 från 1950 – e-Gov Law Search: artikel 12; bifogad tabell 1, ”1 和文” och
    dess anmärkningar; bifogad tabell 2, ”2 (2) förkortningar endast för inrikes bruk”, ホレ och ラタ; artikel 29,
    stycke 3.
  - [官報 号外第126号 (Officiell tidning, extranummer 126, 30 november 1950)](https://dl.ndl.go.jp/pid/2963714/1/33),
    finansministeriets tryckeribyrå – National Diet Library Digital Collections: reglerna så som de utfärdades, med
    「和欧文切替符号」 ツツ i bifogad tabell 2 (s. 42); 和文-tabellen (s. 32–33) är densamma som i dag.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Unicode Consortium: 30AC KATAKANA LETTER GA, uppdelad i 30AB (カ) och 3099 (tecknet för tonande).

### Kinesiska (förenklad och traditionell)

- **Tabell** – ett han-tecken skickas som de fyra siffrorna i dess nummer i en telegrafkodbok, som ett eget ord:
  telegram till och från Kina kunde skrivas i grupper om fyra siffror (ITU:s telegrafreglemente, 1958, nr 142). Det
  finns två böcker och därför två språk: **Kinesiska (förenklad)** läser 「标准电码本（修订本）」 (人民邮电出版社,
  1983; 7 078 tecken), och **Kinesiska (traditionell)** 「電碼新編」 (1976; 9 026 tecken). En sida på `zh-hans` börjar
  med den första, en sida på `zh-hant` med den andra.
- **Var numren kommer ifrån** – egenskaperna kMainlandTelegraph och kTaiwanTelegraph i Unicode Han Database:
  provisoriska egenskaper (Provisional), härledda ur en konverteringstabell från 1984, och 2018 rättade mot de två
  böckerna. 61 celler i 電碼新編 läses som den form som mappningstabellerna för CNS 11643 har där i dag (爲 som 為); den
  tryckta formen skickas med samma nummer. Tabellen görs av `scripts/make-codebooks.mjs` och skrivs inte för hand.
- **Bestämt av verktyget**
  - Latinska bokstäver, siffror och skiljetecken är internationella. 。 skickas som punkt, 、 som kommatecken, 「」『』
    som citattecken. Böckernas signaler på tre bokstäver, deras nummer för tecken som inte är han-tecken och ITU:s
    förkortade siffror används inte.
  - Ett tecken som inte finns i boken blir `#`; förenklade och traditionella former byts inte mot varandra – när man
    skriver text som den andra boken läser bättre byts språket till den.
  - Vid tillbakaläsning är ett ord med bara fyra siffror bokens tecken för det numret, och han-tecken skrivs ihop. Ett
    fyrsiffrigt tal i texten läses också tillbaka som ett tecken.
  - Han-tecken är också japanska och koreanska skrivtecken: när morsekodspråket är japanska eller koreanska, eller
    texten har kana eller hangul, numreras inte han-tecken (`#`). På ett annat språk byts språket till kinesiska när man
    skriver han-tecken.
  - De två böckerna är en separat fil på omkring 60 kB, som läses in första gången ett kinesiskt språk väljs, han-tecken
    skrivs eller en kinesisk sida i guiden öppnas; tills dess visas ett han-tecken som `#`.
- **Källor**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 – ITU Library & Archives: artikel 19, nr 142, grupper om fyra siffror i telegram som har sitt ursprung i
    eller är bestämda för Kina; artikel 16, nr 124–126, siffror och signalerna för förkortade siffror.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Unicode Consortium, 2026: kMainlandTelegraph och kTaiwanTelegraph, varje teckens nummer.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Unicode
    Consortium, 2026: beskrivningen av båda egenskaperna – Provisional, härledda ur en konverteringstabell från 1984
    (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    dokument L2/18-096 från Unicode Technical Committee, 2018, och
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    värdena rättade mot böckerna, med bilder av deras sidor.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社,
    1983 – katalogposten hos National Diet Library, Japan.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (ministeriet
    för digitala frågor), 2026 – öppna data under Open Government Data License, version 1.0: de former som skrivs i dag
    i cellerna 0000–7902.

### Ryska

- **Tabell** – de 31 ryska bokstäverna i bilaga 4 till 「Методические указания по вопросам международной авиационной
  электросвязи」 (1974) från Sovjetunionens ministerium för civil luftfart. Ingen tabell för kyrillisk morse hittades i
  Rysslands gällande lagar: idrottsministeriets regler för radiosport (2022) definierar morsekod som ITU-R M.1677-1 och
  ger ingen tabell för kyrilliska. Siffror och skiljetecken är de internationella; de skiljetecken som vägledningen
  märker ”används endast i Sovjetunionen” (punkten `......`, kommatecknet `.-.-.-` med flera) används inte, eftersom
  dagens regler definierar morse som den internationella koden.
- **Bestämt av verktyget**
  - Ъ finns inte i vägledningen: den är `.--.-.`, så som både S. N. Archipovs sovjetiska lärobok för flottan (1949) och
    USA:s krigsdepartements TM 11-459 (1943) anger den – det internationella @, som ryska därför skickar växlat till
    latinska bokstäver.
  - Ё skickas som Е.
  - Där texten växlar mellan kyrilliska och latinska bokstäver skickas startsignalen `-.-.-`, som på koreanska –
    dokumenten anger ingen växlingssignal.
  - Tangenterna följer ЙЦУКЕН-tangentbordet.
  - Guidens sida återger tabellens historia från dekretet 1856 (Fullständig lagsamling, nr 30631) och dess tabell.
- **Källor**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    Sovjetunionens ministerium för civil luftfart, 1974 – skanning på Internet Archive: bilaga 4, ”Сигналы
    международного кода Морзе” (s. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)
    och [отд. 2](https://elib.shpl.ru/ru/nodes/350), Ryska imperiet, 1856 – Rysslands statliga offentliga historiska
    biblioteks elektroniska bibliotek: nr 30631 av den 21 juni 1856 (s. 366) och dess tabell (s. 204).
  - [Правила вида спорта «радиоспорт» (Regler för radiosport)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    order nr 230 från Rysslands idrottsministerium av den 28 mars 2022: 1.24, definition av morsekod; 18.1.2.4,
    tidsförhållanden; 18.2.4.29, radiogram på kyrilliska.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    USA:s krigsdepartement, 1943 – govinfo.gov: bilaga VII, 2 ”Russian Morse characters” (s. 71), Ъ.
  - [Наблюдение и связь на военном корабле (3:e uppl.)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Archipov – Militärförlaget vid Sovjetunionens ministerium för de väpnade styrkorna, 1949 – skanning på
    Internet Archive: bilaga II, ”Азбука Морзе” (s. 89), Ъ.

### Arabiska

- **Tabell** – ingen tabell utgiven av ett arabiskt land eller av ITU hittades, så verktyget läser tabellen i bilaga
  VII 3 i USA:s krigsdepartements TM 11-459 (1943): 28 bokstäver och ء. Samma teckning trycktes samma år i QST,
  American Radio Relay Leagues tidskrift, i en artikel som säger att tabellen kom från telegrafisten på en
  telegrafstation i Övre Egypten 1936 – två tryck av en tabell, inte två tabeller som bekräftar varandra. Åtta av dess
  bokstäver stämmer med en artikel från 1936 om systemet som användes i Egypten och Sudan. Båda trycken ritade cellen
  `...-` utan punkten i ض; QST rättade det i mars 1943, och verktyget skriver ض.
- **Bestämt av verktyget**
  - En bokstav som inte finns i tabellen skickas som den bokstav den skrivs på: ة som ه, أ إ آ ٱ som ا, ؤ som و, ئ ى som
    ي (tabellens ى skrivs ي). Korta vokaler och tatweel ـ skickas inte, som QST säger.
  - Arabisk-indiska och östarabisk-indiska siffror skickas som 0–9, och ، ؟ som det internationella kommatecknet och
    frågetecknet; ؛ är `#`.
  - Där texten växlar mellan arabiska och latinska bokstäver skickas `-.-.-`, som på koreanska.
  - Tangenterna följer det arabiska tangentbordet. Textrutan tar riktningen från den första bokstaven som skrivs.
- **Källor**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    USA:s krigsdepartement, 1943 – govinfo.gov: bilaga VII, 3 ”Arabic Morse characters” (s. 72).
  - [QST, januari 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League – skanning på
    Internet Archive: W. H. Worrell, ”The Arabic Telegraphic Alphabet” (s. 34), och notisen om författaren (s. 16).
  - [QST, mars 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: ”Feed Back” (s. 90), den saknade punkten
    över bokstaven för ḍ.
  - [Bantu Studies, vol. 10, nr 1 (mars 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N. Tucker,
    ”African Alphabets and the Telegraph Problem” – en artikel i en vetenskaplig tidskrift: s. 67–68, åtta bokstäver i
    systemet för att skicka arabiska i Egypten och Sudan.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: endast latinska
    bokstäver, siffror och skiljetecken, även i dess arabiska utgåva.

### Thai

- **Tabell** – ingen tabell utgiven genom en thailändsk lag eller av NBTC hittades, så verktyget läser tabellen i 203.2
  i Kungliga thailändska flottans 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012). Där Kungliga thailändska
  flygvapnets 「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) och Thai Junior Encyclopedia (vol. 7) är överens mot den följer
  verktyget dem: ็ är `---..` (flottan anger `.-.-`, signalen för แ), ๆ är `---.-` och ฯลฯ är `-.---` (flottan har
  dessa två omvänt).
- **Bestämt av verktyget**
  - Bokstäver i samma cell delar dess signal och läses tillbaka som cellens första bokstav (ฆ som ค, ไ som ใ). ั้ och
    ฯลฯ är en signal var. ฃ ฅ ๅ, som inte finns i tabellen, skickas som ข ค า, som låter likadant, och ฤา som ฤ och า.
    Thailändska siffror skickas som 0–9. Tecknen skickas i den ordning de skrivs.
  - ๊ har signalen för siffran 7 och ็ den för 8: ๊ läses som sig själv bara direkt efter en konsonant eller en vokal
    som skrivs ovanför eller under, och ็ bara direkt efter en konsonant; en 7 eller 8 på de ställena skickas växlad
    till latinska bokstäver.
  - Ett mellanslag mellan thailändska ord skickas som tabellens mellanslagstecken `.--.--` (2.8.2); `.-..--`, som
    flygvapnet anger, läses också som mellanslag.
  - Där texten växlar till latinska bokstäver skickas EG EG, och ท ท där den växlar tillbaka (handbokens 2.7, för
    flottans egna meddelandetexter), med ett bokstavsmellanrum emellan: `. --. . --.`, `-..-- -..--`. EG EG läses som
    signalen bara medan thai läses, och ท ท bara medan den internationella koden läses. Att använda dem i all text är
    verktygets eget val.
  - Konsonanttangenterna ligger i ordningen ก till ฮ.
- **Källor**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Kungliga thailändska
    flottan, avdelningen för marinkommunikation och informationsteknik, 2012: 203 ”สัญญาณมอร์สสากล และสัญญาณมอร์สไทย”
    (s. 39–42) – tabellen, siffror, blandade meddelanden, tidsförhållanden, mellanslagstecknet.
  - [ยุคแรก (Den första eran)](https://www.ncit.navy.mi.th/The-first-era), Kungliga thailändska flottan, avdelningen för
    marinkommunikation och informationsteknik: thailändsk morse i officiellt bruk sedan den 1 november 1912 (B.E. 2455).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Kungliga thailändska flygvapnet, direktoratet för kommunikation och elektronik, 2024: ”ประมวลสัญญาณมอร์สไทย”
    (s. 27–29) – signalerna för ็, ั้, ๆ, ฯลฯ och mellanslagstecknet.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Thai Junior Encyclopedia
    Foundation – ett uppslagsverk gjort på kunglig befallning, inte en föreskrift eller en handbok: ”โทรคมนาคม
    (ภาคแรก)”, s. 269, tabellen över thailändsk telegrafmorse som först användes den 1 november 1912, och dess
    anmärkning.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: siffror och
    skiljetecken.

### Vietnamesiska

- **Tabell** – det finns ingen morsetabell för vietnamesiska bokstäver. Bokstäverna med diakritiska tecken och tonerna
  stavas ut med bokstäverna A–Z – den telegrafiska stavningen i artikel 30 i det reglemente som utfärdades genom
  regeringsrådets dekret nr 44-CP (1961) – och skickas i den internationella koden: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO,
  Ơ OW, Ư W, ƯƠ WO; tonerna sắc S, huyền F, hỏi R, ngã X, nặng J. Dekretet har bara lästs så som en privat juridisk
  databas har återgett det, och guiden säger det.
- **Bestämt av verktyget** (artikeln säger det inte)
  - Tonens bokstav placeras i slutet av ordet – en följd av latinska bokstäver (Hoàng som HOANGF); varje del av ett ord
    med bindestreck för sig; två tontecken i ett ord efter varandra (Hànội som HANOOIFJ). Việt Nam skickas som VIEETJ
    NAM, Đức som DWCS, người som NGWOIF.
  - En text utan vietnamesiska diakritiska tecken skickas som den är skriven (d som D). En text med om så bara ett
    sådant tecken skickas med varje d som Z – även ett ord på ett annat språk som finns med.
  - Bara när morsekodspråket är vietnamesiska; då läses ett diakritiskt tecken på en vokal som vietnamesiskt (É är E
    och S). På ett annat språk skickas vietnamesiska bokstäver som sina enkla bokstäver, och vietnamesisk text byter
    inte språket.
  - Vid tillbakaläsning blir stavningen kvar som den är (VIEETJ): inget dokument anger någon regel för att sätta
    tillbaka de diakritiska tecknen. Tangenterna är de internationella.
- **Källor**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    regeringsrådet (Hội đồng Chính phủ), ersatt 1973 – så som den privata juridiska databasen caselaw.vn återger det:
    artikel 30 i reglementet, bokstäverna som används i stället för de diakritiska tecknen.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    regeringsrådet – så som caselaw.vn återger det: artikel 2, som ersätter 1961 års reglemente; artikel 32 i
    telegrafreglementet, ”phải đánh dấu hoặc dùng chữ cái thay dấu”.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: bokstäver, siffror,
    skiljetecken och tidsförhållanden.

### Språk med latinska bokstäver

Spanska, portugisiska, tyska, nederländska, svenska, polska, franska och turkiska läser den internationella koden och
de egna bokstäver som ett dokument anger signaler för. Deras sidor har detta gemensamt:

- **De valfria bokstäverna** – nr 131 i ITU:s telegrafreglemente (Genève, 1958) tillåter att dessa används ”i
  förbindelser mellan länder som godtar dem”: ä eller æ `.-.-`, á eller å `.--.-`, ch `----`, ñ `--.--`, ö eller ø
  `---.`, ü `..--`. I Brysselreglementet från 1928 fanns de i bokstavstabellen; CCITT-rekommendation F.1 (1980) är det
  senaste ITU-dokument som hittats som anger dem; ITU-R M.1677-1 har ingen av dem, bara É. Deras signaler hör inte till
  någon internationell bokstav, så de läses tillbaka på det valda språket: `---.` är Ö på tyska och Ó på polska.
- **CH** – c och h skickade som en signal. ch i textrutan skickas som c och h (så engelskans ”ch” förblir två
  bokstäver), och `----` läses tillbaka som CH.
- **Bokstäver som en tabell saknar** skickas utan sina diakritiska tecken och räknas som tillbakalästa – Ó skrivet på
  spanska skickas som O fast polska har en signal för det, och byter inte språket till polska. Bara en bokstav som är
  en egen bokstav, inte en bokstav med ett tecken (Ł, Æ, Ø), byter språk. Detta är verktygets eget val; de närmaste
  grunderna är Polens telegrafregler från 1931 (§ 88), Brasiliens post- och telekommunikationsreglemente från 1951
  (artikel 161) och ITU:s reglemente från 1958 (nr 89).
- **Tangenter** – ett språks egna bokstäver ligger där dess tangentbord har dem (Ü Ö Ä på det tyska QWERTZ, AZERTY för
  franska, det spanska Ñ, det svenska Å Ö Ä, Ü Ş Ö på det turkiska Q-tangentbordet); bokstäver som tangentbordet
  saknar kommer efter den sista raden bokstäver, och polska har sina nio bokstäver på en rad.
- **Gemensamma källor**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 – ITU Library & Archives: artikel 16, nr 131 (s. 21); nr 89 (s. 15), det accentuerade e:t på
    trycktelegrafer.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Internationella telegrafunionens byrå (Bern), 1928: avsnitt A, ”Signaux du code Morse” (s. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, ”Transmission of accented letters (other than e)” (s. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: bokstäverna a–z
    och det accentuerade e:t; siffror, skiljetecken och tidsförhållanden.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 nr 36, pos. 275 – Sejmens databas över rättsakter: § 88, latinska bokstäver med diakritiska
    tecken, utan dem där det är svårt att skicka dem.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    reglemente för Brasiliens post- och telekommunikationstjänster, upphävt 1979 – Brasiliens presidentkansli: artikel
    161, bokstäverna i ett telegram är A till Z; accenter som apparaten inte kan återge utelämnas (§ 1).

#### Spanska

Á Ñ Ü CH, från nr 131. Í Ó Ú skickas som I O U. ¿ och ¡ skickas inte: ingen tabell har dem, och ? eller ! i slutet av
meningen säger samma sak (själva !, som den internationella koden saknar, är `#`).

#### Portugisiska

Á, från nr 131. Ç Ã Õ har inte lagts till: Brasiliens dekret nr 4.053 från 1901 gav inrikes signaler för ç och ão, men
Brasiliens reglemente från 1951 lät accenter utelämnas, och Portugals från 1922 tillät bara signalerna för den
internationella tjänsten.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  Portugals kommunikationsministerium, Diário do Governo, 30 november 1960: nr 131 (s. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), dekret av
  Brasiliens president – förbundssenatens lagstiftningsportal (tabellen läst i skanningen av 1901 års lagsamling, del
  II, s. 677): artikel 138, ”No serviço interior tem mais”, ç och ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), Portugals ministerium för
  handel och kommunikationer, Diário do Govêrno: artikel 195 (s. 280), endast de signaler som är godkända för den
  internationella tjänsten.

#### Tyska

Ä Ö Ü CH, från nr 131; Æ Ø skickas med signalerna för Ä Ö och läses tillbaka som Ä Ö. ß skickas som ss – § 25 E2 i de
officiella reglerna för tysk stavning, för när ß inte finns att tillgå.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Rådet för tysk rättstavning – Niedersachsens utbildningsministeriums exemplar: § 25 E2 och E3.

#### Nederländska

Ä Ö Ü, från nr 131; Æ Ø skickas med signalerna för Ä Ö och läses tillbaka som Ä Ö. Ë Ï skickas som E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Konungariket Nederländerna, 1959: nr 131 (s. 211), det franska originalet och den nederländska översättningen.

#### Svenska

Å Ä Ö, från nr 131; Æ Ø skickas med signalerna för Ä Ö och läses tillbaka som Ä Ö.

#### Turkiska

Ö Ü från nr 131, och Ş `----` från modulerna för yrkesskolor från ministeriet för nationell utbildning (2012, 2015) –
signalen för CH i nr 131, som turkiska inte använder. Ø skickas med signalen för Ö. Ç och Ğ, vars signaler inte
hittades, skickas utan sina diakritiska tecken; ı och İ skickas som I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), Türkiyes officiella
  tidning: nr 131 (s. 11), på turkiska bredvid den franska texten.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  ministeriet för nationell utbildning, Ankara, 2012: s. 5, ”ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”;
  s. 6, figur 1.2 ”Mors alfabesi”.
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  ministeriet för nationell utbildning, Ankara, 2015: figur 2.2 ”Mors alfabesi”, samma tabell.

#### Polska

De nio bokstäverna i post- och telegrafministeriets förordning från 1919 (Ą Ć Ę Ł Ń Ó Ś Ź Ż), med CH och Ü som i de 37
signalerna i post- och telegrafdirektionens handbok (omkring 1929); Ä É Ö delar cellerna med Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  Polens post- och telegrafministerium, 12 september 1919 – Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919
  nr 14, Polona: punkt 4 (s. 7), de nio bokstävernas signaler, för inrikes trafik.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, post- och telegrafdirektionen i Warszawa, omkring 1929 – Polona: s. 7, förordningen från 1919; s. 9,
  det polsk-latinska alfabetet med 37 signaler.

#### Franska

Inget dokument utgivet i Frankrike som anger signaler för à och ç hittades, så verktyget läser ”Alfabet francuski” i
§ 6 i instruktionen om sändning och mottagning av morse (1928) från Polens ministerium för militära angelägenheter:
À Ç É – samma som i två handböcker från ett franskt militärförlag – och Ü CH från nr 131. Â, som instruktionen placerar
i cellen för À, skickas med dess signal, och È Ê med signalen för É; vid tillbakaläsning är en cell sin första bokstav
(TRÈS läses tillbaka som TRÉS). Ë Î Ï Ô Ù Û Ÿ skickas utan sina diakritiska tecken, och Œ som OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  Polens ministerium för militära angelägenheter, Warszawa, 1928 – Polona: § 6 ”Znaki Morse'a wg. kolejności
  alfabetycznej” (s. 6–7), kolumnen ”Alfabet francuski”.
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 – skanning på Internet Archive: ”Suppléments. I. Signaux Morse”
  (s. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert och Capitaine Dain, Charles-Lavauzelle et Cie, 1935 – skanning på Internet Archive: ”4° Lettres
  avec accent ou signe” (s. 5), ä, à, ç, é, ö, ü.

### Läses som den internationella koden

- **Italienska och indonesiska** – inget dokument som anger signaler för deras bokstäver med diakritiska tecken
  hittades; de läser den internationella koden, och deras bokstäver skickas utan diakritiska tecken.
- **Hindi** – Indiens telegraftjänst införde morsetrafik på hindi från 1949, men ingen tabell som den gav ut hittades;
  den enda tabell som hittats finns i en artikel av en lingvist (A. R. Kelkar, 1969), utan någon regel för att läsa
  tillbaka. Hindi läser den internationella koden.

## Prova

Morse Code Translator finns på [hobbyworker.me](https://hobbyworker.me/sv/services/morse-code-translator/).

## Krav

- En aktuell webbläsare: Chrome eller Edge 123 eller senare, Safari 17.5 eller senare, Firefox 125 eller senare –
  enligt MDN:s kompatibilitetsdata de första versionerna med allt som verktyget använder (CSS `light-dark()`,
  `Intl.Segmenter`). Det har provats i Chrome på macOS.
- Ljud skapas med Web Audio API och startar bara efter ett tryck, som webbläsare kräver.
- Mikrofonen kräver en säker sida (HTTPS eller `localhost`) och besökarens tillstånd; inuti en `<iframe>` måste ramen
  tillåta den (`allow="microphone"`). Den läser ljudet med en `AudioWorklet` som läses in från en `blob:`-adress.
- Verktyget kontaktar ingenting: det gör inga anrop utöver att läsa in sina egna filer – modulen och dess chunkar, från
  mappen där modulen ligger. En Content Security Policy måste tillåta de filerna och mikrofonens worklet
  (`script-src 'self' blob:`) och de stilar som elementet lägger i sin egen shadow root (`style-src 'unsafe-inline'`).

## Bygga

```sh
npm install
npm run dev     # demosidan på port 5198, med växlare för språk, tema och bredd
npm test        # enhetstester (Vitest)
npm run check   # formatering, typer och kontrollen av att varje import pekar inåt
npm run build   # dist/morse-code-translator.js, dess chunkar och THIRD_PARTY_LICENSES.txt
```

Bygge och tester har kontrollerats med Node.js 24.

`dist/morse-code-translator.js` är en ES-modul som innehåller Svelte och registrerar `<morse-code-translator>` när den
läses in. Bredvid den ligger filerna som den läser in vid behov: varje språks texter och guide
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) och de två kinesiska kodböckerna
(`morse-code-translator-codebook-tables-….js`). Håll dem i en och samma mapp, och skicka med
`THIRD_PARTY_LICENSES.txt`.

Kodböckerna i `src/data/codebook-tables.ts` genereras, de skrivs inte för hand:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` skriver dem på nytt från `Unihan_OtherMappings.txt` (i
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) och mappningstabellerna för CNS 11643
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Användning

1. **Translate**, den första fliken: skriv i rutan **Text** så visas morsekoden i rutan **Morse code**, eller lägg in
   morsekod i dess ruta så visas texten.
2. Under textrutan anger **Morse code language** vilken tabell morsekod läses tillbaka med. Välj ett annat för att läsa
   morsekodsrutan igen med det; raden under anger tabellens källa, och ett tryck på den öppnar det språkets sida i
   guiden.
3. Under morsekodsrutan väljer du **Notation** och **Playback speed**, och trycker på **Play** för att höra den och på
   **WAV** för att spara den.
4. Under rutorna väljer du ett sätt att mata in morsekod: **Keys**, **Telegraph key**, **Audio file** eller
   **Microphone**. Vart och ett lägger det som det läser i slutet av morsekodsrutan. Alternativen för vart och ett
   finns ovanför det: **What the keys hold**, **Telegraph key speed** och mikrofonens **Listening speed**.
5. **Layout**, högst upp, placerar rutorna sida vid sida eller den ena ovanför den andra.
6. **Guide**, den andra fliken, listar språken och visar sidan för det valda – det språk som läses när fliken öppnas.
   När man lämnar fliken Translate stoppas ljudet och mikrofonen.

## Användning på en sida

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

Elementet har inga egna attribut.

- Språket är elementets `lang` eller den närmaste förfaderns – oftast `<html lang>` – och följer med när det ändras.
  Bara när inget element anger något språk används webbläsarens språk. Språken är `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Spanien) `es-419` (Latinamerika) `fr` `pt` (Portugal) `pt-br` (Brasilien) `vi` `de` `it` `pl` `ru` `th`
  `ar` `nl` `sv` `tr` `hi`; taggar som `zh-TW` eller `pt-BR` mappas till rätt språk. Gränssnittet och guiden finns på
  vart och ett av dem, och sidans språk väljer också morsekodspråket från början. På arabiska är verktyget upplagt från
  höger till vänster, medan morsekoden står kvar från vänster till höger.
- Ljust eller mörkt kommer från CSS-egenskapen `color-scheme`, som standard enhetens inställning. Om elementet ska följa
  sidans mörka läge ger du det ett eget värde: `morse-code-translator { color-scheme: inherit; }` tar över sidans, eller
  `morse-code-translator { color-scheme: dark; }` medan sidan är mörk.
- Elementet fyller den bredd som dess behållare ger det och ordnar om sig när den är smal.
- Ingenting sparas: ingen `localStorage`, inga cookies, ingenting i sidans adress. Det som skrivs, ljudfilerna som
  väljs och det som mikrofonen hör stannar på sidan tills den stängs, och alternativen går tillbaka till sina
  startvärden.
- Det besökaren gör skickas som en `morse-code-translator`-händelse som bubblar och är composed. Dess `detail`
  innehåller typer, språk, hastigheter och resultat, aldrig den skrivna texten eller morsekoden, ett ljud, en fils namn
  eller innehåll, eller det mikrofonen hör. Skrivande, inmatning med tangenter och hastighetsreglagen skickas när de har
  vilat i 1,5 sekunder:

  | `detail.type` | Skickas när                                                                                                              | Övriga fält                                                                                                                                                                                                |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | Text- eller morsekodsrutan har skrivits i för hand. En tom ruta, och samma sak skriven igen på samma språk, skickas inte | `direction` (`encode`, `decode`), `language`, `result` (`ok`, eller `unknown` när något saknade motsvarighet)                                                                                              |
  | `language`    | Morsekodspråket har ändrats                                                                                              | `language`, `how` (`manual`, eller `automatic` när det följde texten)                                                                                                                                      |
  | `play`        | Play har tryckts med något att spela                                                                                     | `wpm`, `result` (`playing`, eller `silent` när webbläsaren saknar ljud)                                                                                                                                    |
  | `download`    | WAV-filen har laddats ned                                                                                                | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                      |
  | `input`       | Morsekod har matats in med tangenterna eller telegrafnyckeln                                                             | `way` (`keys`, `telegraph_key`), `language` och för telegrafnyckeln `wpm` så som den lästes                                                                                                                |
  | `recording`   | En ljudfil har lästs                                                                                                     | `result` (`read`, `no_tone`, `unreadable`), `wpm` när den lästs, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                            |
  | `microphone`  | Mikrofonen har startat eller stoppat                                                                                     | `action` (`start`, `stop`); vid start `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`), vid stopp `wpm` (`null` när inget hördes)                                                       |
  | `setting`     | Ett alternativ har valts eller en hastighet ställts in                                                                   | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) med `value`, valets id i snake case, till exempel `text_over_morse`; eller `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) med `wpm` |
  | `tab`         | En flik har valts                                                                                                        | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                         |
  | `explain`     | Ett språks sida i guiden har valts                                                                                       | `language`, `from` (`list`, eller `basis` för raden under morsekodspråket)                                                                                                                                 |

  `language` är `international` eller språkets kod: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de`
  `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` och typerna `Locale`, `LanguageTag` och `TranslatorEvent` exporteras.

Ett eget bygge kan lägga till två delar i verktyget. `buttonRowItem()` ger en Svelte-komponent som ritas i slutet av
raden med sätt att mata in morsekod, och `footer()` en som ritas längst ned; var och en får det språk som visas
(`{ language }`, typen `PartProps`) och ligger inuti verktygets shadow root, i dess färger (de anpassade egenskaperna
`--mct-*`):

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

`src/app/index.ts` registrerar ingenting, så underklassen kan ta namnet `morse-code-translator`. Källkoden är skriven
med de sökvägsalias som ställs in i `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) och läser in sina
chunkar bredvid modulen med `import()`; ett bygge som kompilerar den behöver samma alias.

## Struktur

```
src/
├── domain/         varje språks tabeller och regler, att göra om text till morsekod och tillbaka, tidsförhållanden, att hitta toner och hastighet i ljud, att rita WAV-filen (ingen in- eller utmatning)
├── data/           ljud, mikrofonen, ljudfiler och nedladdningar, timers, sidans språk, kodböckerna
├── presentation/   det som gränssnittet ritar: rutorna, valen, tangenterna, telegrafnyckeln, ljudfilen, mikrofonen, uppspelningen, guiden
├── ui/             gränssnittet (Svelte), dess texter (words/) och guidens sidor (explain/)
└── app/            elementet <morse-code-translator> – index.ts är det publika API:et och registrerar ingenting, main.ts är bundelns ingångspunkt
tests/              Vitest – varje språks tabeller och regler, tidsförhållanden, toner och hastighet lästa ur ljud (filer som verktyget sparar läses tillbaka), WAV-filen, rutorna, tangenterna och inmatningarna, guiden
scripts/            make-codebooks.mjs, som gör kodböckerna, och kontrollen av att varje import pekar inåt: ui → presentation → domain ← data
licenses/           upplysningarna om kodböckernas data (Unicode, CNS 11643), och CC BY-SA 4.0
docs/               dessa README-filer
index.html          demosidan
```

Bara `ui` och `app` importerar Svelte; det kontrolleras av `npm run check`. Varje språks texter har samma nycklar som de
engelska; det kontrolleras av typkontrollen.

## Begränsningar

- Vissa meddelanden låter exakt likadant i olika hastigheter, så ingen läsning av ljud kan skilja dem åt: TTT vid 40 ord
  per minut är S vid 13⅓, och TTTTT vid 15 är siffran 5 vid 5. En fil med signaler som alla har samma längd läses i den
  hastighet som ligger närmast 20 ord per minut – rätta rutan om den gissade fel.
- Mikrofonen hör en ton i taget, och brus, andra toner och en ostadig hand får den att läsa fel. Den har provats med en
  riktig mikrofon, och i Chrome och Safari med inspelningar som matats in som mikrofon; ännu inte med en radio.
- Vid tillbakaläsning kommer morsekod ut i versaler, på ett språk. Två skriftsystem utan växlingssignal mellan sig (till
  exempel hangul och kana) läses tillbaka på ett av dem, och verktyget säger det.
- Vietnamesiska läses tillbaka i sin telegrafiska stavning (VIEETJ), inte med sina diakritiska tecken. En cell med
  flera bokstäver läses tillbaka som sin första bokstav (thailändskt ไ som ใ, franskt È som É).
- Tecken som ingen tabell har blir `#`, bland dem skiljetecken utanför standarden som vissa operatörer skickar (`!`,
  `&`).
- Tonens tonhöjd och volym är fasta (600 Hz).

## Licens

MIT – se [LICENSE](../LICENSE). Numren i de två kinesiska kodböckerna i `src/data/codebook-tables.ts`: Unicode License
v3 och Open Government Data License, version 1.0 – se [licenses/data.txt](../licenses/data.txt). Licenserna för Svelte
och för kodböckernas data finns i `THIRD_PARTY_LICENSES.txt`, som bygget skriver. Ikonen högst upp: CC BY-SA 4.0 – se
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
