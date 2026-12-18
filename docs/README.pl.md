<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikona aplikacji"></p>

<h1 align="center">Morse Code Translator dla stron internetowych</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pl/services/morse-code-translator/">Strona internetowa</a> · <a href="https://hobbyworker.me/pl/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <b>Polski</b> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponent webowy, który zamienia tekst na kod Morse'a i kod Morse'a z powrotem na tekst, odtwarza go jako dźwięk,
zapisuje ten dźwięk jako plik WAV i odczytuje kod Morse'a z klawiszy, z przytrzymywanego klucza telegraficznego, z pliku
audio albo z mikrofonu. Oprócz kodu międzynarodowego zapisuje i odczytuje kod Morse'a jeszcze 16 języków — koreańskiego,
japońskiego, chińskiego (dwie książki kodowe), rosyjskiego, arabskiego, tajskiego, wietnamskiego i ośmiu języków
pisanych literami łacińskimi — każdy według tabeli ze standardu, przepisu lub podręcznika, wskazanej w narzędziu i
[poniżej](#języki-kodu-morsea-i-ich-źródła). Wszystko odbywa się w przeglądarce: to, co zostało wpisane, wybrane pliki
audio i to, co słyszy mikrofon, nigdy nie są nigdzie wysyłane.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator na karcie Translate: „KOREA 한국” w polu Text i jego kod Morse'a w polu Morse code, z sygnałem początku -.-.- przed literami łacińskimi i ponownie przed hangulem. Pod polem Text język kodu Morse'a, 한국어 (koreański), i jego źródło, koreański przepis o eksploatacji stacji radiowych, załącznik 1; pod polem Morse code Notation, Play, WAV i prędkość odtwarzania. Niżej sposoby wprowadzania kodu Morse'a — Keys, Telegraph key, Audio file, Microphone — z klawiszami: kropka, kreska, odstęp między literami, odstęp między sylabami, odstęp między słowami i backspace">
  </picture>
</p>

| Wpisany tekst | Język kodu Morse'a        | Kod Morse'a                                                   | Odczytany z powrotem |
| ------------- | ------------------------- | ------------------------------------------------------------- | -------------------- |
| SOS           | Międzynarodowy (łaciński) | `... --- ...`                                                 | SOS                  |
| Hello, world! | Międzynarodowy (łaciński) | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#        |
| 안녕하세요    | Koreański                 | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요           |
| KOREA 한국    | Koreański                 | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국           |
| こんにちは    | Japoński                  | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ           |
| NHKテレビ     | Japoński                  | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ            |
| Привет        | Rosyjski                  | `.--. .-. .. .-- . -`                                         | ПРИВЕТ               |
| مرحبا         | Arabski                   | `-- .-. .... -... .-`                                         | مرحبا                |
| สวัสดี          | Tajski                    | `... .-- .--.- ... -.. ..`                                    | สวัสดี                 |
| 电报          | Chiński (uproszczony)     | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报                 |
| 電報          | Chiński (tradycyjny)      | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報                 |
| Tiếng Việt    | Wietnamski                | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ       |
| Größe         | Niemiecki                 | `--. .-. ---. ... ... .`                                      | GRÖSSE               |
| Ñandú         | Hiszpański                | `--.-- .- -. -.. ..-`                                         | ÑANDU                |
| Łódź          | Polski                    | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ                 |
| Şeker         | Turecki                   | `---- . -.- . .-.`                                            | ŞEKER                |

- **W obie strony** — pole tekstu i pole kodu Morse'a; wpisz coś w jednym, a drugie od razu za nim podąży. Znak, który
  nie ma sygnału, pojawia się jako `#` w polu kodu Morse'a (jak `!` powyżej), a sygnał, który nie jest żadnym znakiem,
  pojawia się jako `#` w polu tekstu. Tekst jest zamieniany na kod Morse'a znak po znaku, każdy według tabeli, w której
  się znajduje, więc zamienia się również tekst, w którym mieszają się różne pisma.
- **Dźwięk** — **Play** (odtwórz) odtwarza zawartość pola kodu Morse'a jako ton 600 Hz z prędkością odtwarzania (od 5 do
  40 słów na minutę, na początku 20). **WAV** (Download WAV, czyli pobierz WAV) zapisuje ten sam dźwięk jako
  `morse-code.wav`: 16-bitowy PCM, jeden kanał, 8000 Hz, z 0,2 sekundy ciszy przed i po. Narzędzie samo wylicza próbki,
  więc plik jest taki sam w każdej przeglądarce.
- **Keys** (klawisze) — klawisze pod polami, którymi wprowadza się kod Morse'a. **What the keys hold** (co jest na
  klawiszach): **Dot and dash** (kropka i kreska, razem z odstępami i klawiszem cofania), **Per character** (dla każdego
  znaku: klawisz dla każdego znaku języka kodu Morse'a, z jego sygnałem) albo **Both** (oba). W koreańskim dochodzi
  odstęp między sylabami. W trybie Per character języki, które mają sygnał przełączania, mają też dla niego klawisz:
  **Hangul/Latin**, **To Latin**, **To kana**, **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** (klucz telegraficzny) — jeden duży klawisz: brzmi, dopóki go przytrzymujesz; krótkie naciśnięcie to
  kropka, a długie — kreska. Gdy jest wybrany, działa też spacja. Odczytuje z prędkością twojej ręki (**Follow the
  hand**, czyli „za ręką”, na początku 12 słów na minutę) albo z ustaloną prędkością (**Set speed**), niezależną od
  prędkości odtwarzania.
- **Audio file** (plik audio) — wybierz nagranie kodu Morse'a: narzędzie samo znajduje ton (od 200 do 3000 Hz) i
  prędkość na podstawie całego nagrania i mówi, co odczytało („Read at 600 Hz, 20 words a minute.”, czyli „Odczytano
  przy 600 Hz, 20 słów na minutę.”). Odczytuje każdy dźwięk, który potrafi otworzyć przeglądarka; Chrome otworzył WAV,
  MP3, M4A (AAC), Ogg (Opus) i FLAC. Plik zapisany przez narzędzie odczytuje się z powrotem dokładnie tak, jak był, przy
  prędkościach od 5 do 40 słów na minutę.
- **Microphone** (mikrofon) — to, co słyszy mikrofon, trafia do pola kodu Morse'a na bieżąco. Odczytuje z prędkością,
  którą sam znajduje (**Follow the sender**, czyli „za nadawcą”), albo z ustaloną prędkością (**Set speed**, na początku
  20 słów na minutę): słuchając na bieżąco, nie może tak jak przy pliku poczekać na całą wiadomość, żeby znaleźć
  prędkość, a poniżej 10 słów na minutę podążanie za nadawcą źle odczytuje pierwsze litery. Słuchanie zatrzymuje się,
  gdy odtwarzany jest dźwięk, a odtwarzanie zatrzymuje się, gdy zaczyna się słuchanie.
- **Morse code language** (język kodu Morse'a) — pod polem tekstu: tabela, według której kod Morse'a jest odczytywany z
  powrotem, bo sygnał nic nie mówi o piśmie, w którym go nadano — `.-` to A w kodzie międzynarodowym, ㅗ w koreańskim, イ
  w japońskim, А w rosyjskim, ا w arabskim i า w tajskim. Na początku jest to język strony, jeśli istnieje dla niego
  tabela, a w przeciwnym razie kod międzynarodowy; gdy napiszesz tekst, którego wybrany język nie potrafi odczytać z
  powrotem, zmienia się na język, który to potrafi. Wiersz pod nim podaje źródło tabeli i otwiera jej stronę w
  przewodniku.
- **Layout** i **Notation** (układ i zapis) — dwa pola obok siebie albo jedno nad drugim, w dowolnej kolejności; kropki
  i kreski zapisywane jako `.` `-` albo `·` `−`. Pola mają tę samą wysokość, a gdy wpływa do nich kod Morse'a, ich
  koniec pozostaje widoczny.
- **Guide** (przewodnik) — druga karta: strona dla każdego języka z tym, czego trzyma się jego tabela, z tabelą
  narysowaną na podstawie tej samej tabeli, której używa narzędzie, z tym, co narzędzie ustaliło tam, gdzie żaden
  dokument nic nie mówi, oraz ze źródłami.

<p align="center"><img src="../.github/keys.png" width="720" alt="Karta Translate z „NHKテレビ” w polu Text, językiem kodu Morse'a 日本語 (japoński) i opcją What the keys hold ustawioną na Per character: klawisze cyfr, kana w kolejności tabeli gojūon, znaki dźwięczności i półdźwięczności oraz znaki interpunkcyjne, każdy z sygnałem pod spodem, a dalej To Latin, Word space i backspace"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Karta Guide otwarta na języku japońskim: po lewej lista języków, każdy ze źródłem pod spodem; po prawej to, czego trzyma się tabela — tabela załącznikowa nr 1 do japońskich Zasad eksploatacji stacji radiowych — i tablica kana, każdy znak z sygnałem i literą kodu międzynarodowego, która ma ten sam sygnał"></p>

Interfejs narzędzia i jego przewodnik są dostępne w 22 językach i używają języka strony, na której się znajdują; w
pozostałych językach wyświetlają się po angielsku. Kolory odpowiadają jasnemu lub ciemnemu ustawieniu urządzenia albo
ustawieniu samej strony, jeśli strona je przekaże.

Kod źródłowy w tym repozytorium jest objęty licencją MIT. Numery dwóch chińskich książek kodowych w
`src/data/codebook-tables.ts` to dane pochodzące z Unicode Han Database (Unicode License v3) i z tabel odwzorowań CNS
11643 (Open Government Data License, wersja 1.0) — zobacz [`licenses/data.txt`](../licenses/data.txt). Ikona na górze
jest pokazana wyłącznie poglądowo: nie obejmuje jej licencja MIT, lecz CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), i nie ma jej w kompilacjach zbudowanych z tego
repozytorium.

## Języki kodu Morse'a i ich źródła

Każda tabela, której używa narzędzie, pochodzi z dokumentu — standardu, ustawy lub przepisu albo podręcznika —
przeczytanego w oryginale; żaden sygnał nie jest zapisany z pamięci. Tam, gdzie dokumenty nie mówią, jak coś zrobić (jak
nadać literę, której brakuje w tabeli, jak przełączać się między dwiema tabelami w jednym tekście), decyduje narzędzie,
a jego przewodnik mówi, że tak się stało. Przewodnik w narzędziu ma dla każdego języka stronę z tymi samymi źródłami i
pełnymi tabelami.

| Język kodu Morse'a                                         | Tabela                                                                                                     | Przełączanie na litery łacińskie i z powrotem |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Międzynarodowy (łaciński)                                  | Zalecenie ITU-R M.1677-1 (2009)                                                                            | —                                             |
| Koreański                                                  | 「무선국의 운용 등에 관한 규정」 (Republika Korei), załącznik 1                                            | `-.-.-` w obie strony                         |
| Japoński                                                   | 「無線局運用規則」 (Japonia), tabela załącznikowa nr 1, 和文                                               | ラタ `...-.` i ホレ `-..---`                  |
| Chiński (uproszczony)                                      | Czterocyfrowe numery z 「标准电码本（修订本）」 (1983)                                                     | — (cyfry są międzynarodowe)                   |
| Chiński (tradycyjny)                                       | Czterocyfrowe numery z 「電碼新編」 (1976)                                                                 | — (cyfry są międzynarodowe)                   |
| Rosyjski                                                   | Ministerstwo Lotnictwa Cywilnego ZSRR, wytyczne dotyczące międzynarodowej telekomunikacji lotniczej (1974) | `-.-.-` w obie strony                         |
| Arabski                                                    | Departament Wojny USA, TM 11-459 (1943), dodatek VII                                                       | `-.-.-` w obie strony                         |
| Tajski                                                     | Królewska Marynarka Wojenna Tajlandii, podręcznik procedur łączności marynarki wojennej (2012), 203.2      | EG EG i ท ท                                   |
| Wietnamski                                                 | Pisownia telegraficzna z dekretu nr 44-CP (1961), artykuł 30, nadawana kodem międzynarodowym               | —                                             |
| Hiszpański, portugalski, niemiecki, niderlandzki, szwedzki | Regulamin telegraficzny ITU (Genewa, 1958), nr 131                                                         | —                                             |
| Turecki                                                    | Regulamin telegraficzny ITU (1958), nr 131, oraz moduł Ministerstwa Edukacji Narodowej (2012)              | —                                             |
| Polski                                                     | Polskie Ministerstwo Poczt i Telegrafów, zarządzenie z 12 września 1919 r.                                 | —                                             |
| Francuski                                                  | Polskie Ministerstwo Spraw Wojskowych, instrukcja nadawania i odbioru znaków Morse'a (1928), § 6           | —                                             |

### Czas trwania, prędkość i zapis

- **Czas trwania** — długości z zalecenia ITU-R M.1677-1, sekcja 2: kreska trwa tyle co trzy kropki; odstęp między
  elementami litery to jedna kropka, między literami trzy, między słowami siedem. Dźwięk jest odtwarzany z tymi
  długościami, a plik audio, mikrofon i klucz telegraficzny są odczytywane według tych samych proporcji.
- **Prędkość** — zalecenie jej nie określa. „Słowa na minutę” to liczba, ile razy na minutę zostałoby nadane słowo
  PARIS: PARIS razem z odstępem po nim ma długość 50 kropek, więc przy 20 słowach na minutę kropka trwa 60 milisekund.
- **Zapis** — zalecenie nie mówi, jak zapisywać kod Morse'a. Narzędzie zapisuje kropkę jako `.`, a kreskę jako `-` (albo
  `·` `−`), ze spacją między literami i `/` między słowami. W polu kodu Morse'a przyjmuje też kropki zapisane jako `·`
  lub `•`, kreski zapisane jako `−`, `–` lub `_` oraz słowa rozdzielone znakiem `|` albo trzema lub więcej spacjami.

### Międzynarodowy (łaciński)

- **Tabela** — litery, cyfry, znaki interpunkcyjne i sygnały z zalecenia ITU-R M.1677-1, sekcja 1.1, i nic, czego w nim
  nie ma. Znak mnożenia × jest nadawany jako X (3.2), a „zaproszenie do nadawania” to sygnał litery K; oba są
  odczytywane z powrotem jako litera.
- **Ustalone przez narzędzie** — znak, którego nie ma w zaleceniu (`!` `&` `$` `;` `%` i inne), staje się `#`. Litera
  łacińska ze znakami diakrytycznymi, których brak w zaleceniu (à, ç, ñ, ö i inne), jest nadawana bez nich — ß jako ss
  (§ 25 E2 oficjalnych zasad pisowni niemieckiej), đ jako d, œ jako o i e. Litera, która jest odrębną literą, a nie
  literą ze znakiem diakrytycznym, jak Ł, zmienia język kodu Morse'a na taki, który ją ma.
- **Źródło** —
  [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en),
  Międzynarodowy Związek Telekomunikacyjny (ITU), październik 2009: 1.1 litery, cyfry, znaki interpunkcyjne i sygnały; 2
  czas trwania; 3.2 znak mnożenia.

### Koreański

- **Tabela** — załącznik 1 do 「무선국의 운용 등에 관한 규정」 (Przepisy o eksploatacji stacji radiowych, obwieszczenie koreańskiego
  Centralnego Urzędu Zarządzania Radiokomunikacją), „1. Kod Morse'a dla radiotelegrafii — A. Koreański”: 14 spółgłosek i
  12 samogłosek. Każda z nich ma sygnał litery łacińskiej z kodu międzynarodowego (`.-` to tam A, a tutaj ㅗ). Cyfry i
  znaki interpunkcyjne są międzynarodowe.
- **Ustalone przez narzędzie**
  - Tabela nie ma sygnału dla spółgłosek podwójnych ㄲ ㄸ ㅃ ㅆ ㅉ ani dla samogłosek ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ; zasady pisowni
    koreańskiej, artykuł 4, uwaga 1, wymieniają je jako litery „zapisywane przez połączenie dwóch lub więcej liter”.
    Każda z nich jest nadawana jako litery, z których się składa, w kolejności pisania (ㅙ jako ㅗ ㅐ), podobnie jak zbitka
    spółgłosek na końcu sylaby (ㄳ ㄺ …).
  - Przepisy nie określają odstępu między sylabami. Koreańskie wydanie „Ethics and Operating Procedures for the Radio
    Amateur” IARU podaje pięć kropek między znakami hangul; narzędzie zostawia trzy kropki między literami, pięć między
    sylabami i siedem między słowami, a sylaby zapisuje w odstępie dwóch spacji. Kod Morse'a bez odstępów między
    sylabami jest składany w sylaby tak, jak robi to koreańska klawiatura, więc spółgłoska podwójna może wyjść inaczej
    (`-.- . .-- .-- .` to 아빠 albo 압바).
  - Tam, gdzie tekst przechodzi między hangulem a literami łacińskimi, nadawany jest sygnał początku `-.-.-` — sygnał
    początku z kodu międzynarodowego i „sygnał rozpoczęcia łączności” (통신개시의 신호) z przepisów, który nie jest znakiem w
    żadnej z tabel — i w tym miejscu przełącza się odczyt. To własny sposób narzędzia, a nie sygnał, który przepisy do
    tego wyznaczają.
- **Źródła**
  - [무선국의 운용 등에 관한 규정 (Przepisy o eksploatacji stacji radiowych)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정), Centralny
    Urząd Zarządzania Radiokomunikacją, Republika Korei — Korea Law Information Center: załącznik 1, „1. Kod Morse'a dla
    radiotelegrafii”, A. Koreański; „sygnał rozpoczęcia łączności” wśród zawartych w nich znaków.
  - [한글 맞춤법 (Zasady pisowni koreańskiej)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    obwieszczenie Ministerstwa Kultury, Sportu i Turystyki 2017-12 — Narodowy Instytut Języka Koreańskiego: artykuł 4,
    uwaga 1.
  - [아마추어무선 운용윤리와 운용절차 (Etyka i procedury operatorskie krótkofalowca, wydanie koreańskie)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    Międzynarodowa Unia Radioamatorska (IARU): strona 25, przypis tłumacza o odstępie między znakami hangul.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: sygnał początku;
    cyfry i znaki interpunkcyjne.

### Japoński

- **Tabela** — tabela załącznikowa nr 1 do 「無線局運用規則」 (Zasady eksploatacji stacji radiowych), „1 和文”, wraz z uwagami.
  Cyfry oraz znaki interpunkcyjne, których brakuje w tabeli, są międzynarodowe.
- **Ustalone przez narzędzie**
  - Kana dźwięczne i półdźwięczne są nadawane jako kana oraz ゛ lub ゜, a przy odczycie z powrotem łączone (ガ to カ i ゛).
    Hiragana jest nadawana jako katakana, małe kana jako duże, a znaki o połówkowej szerokości jako znaki o pełnej
    szerokości: がっこう odczytuje się z powrotem jako ガツコウ. Cyfry kanji od 一 do 〇 są nadawane jako od 1 do 0 i odczytywane
    z powrotem jako od 1 do 0. Kanji, 。 i 「 nie występują w tabeli i stają się `#`.
  - Gdy tekst przechodzi od kana do liter łacińskich, nadawane jest ラタ `...-.`, a gdy wraca — ホレ `-..---`; są to skróty
    wyłącznie do użytku krajowego z tabeli załącznikowej nr 2 tych samych Zasad. Używanie ich wewnątrz tekstu do
    przełączania tabel to własny sposób narzędzia, które nie dodaje ラタ na końcu wiadomości. 「和欧文切替符号」 ツツ z pierwotnie
    ogłoszonej wersji Zasad (1950) już w nich nie ma i nie jest używany.
  - Klawisze kana są ułożone w kolejności tabeli gojūon, choć Zasady wymieniają je w kolejności iroha.
- **Źródła**
  - [無線局運用規則 (Zasady eksploatacji stacji radiowych)](https://laws.e-gov.go.jp/law/325M50080000017), rozporządzenie
    Komisji Regulacji Radiowej nr 17 z 1950 r. — e-Gov Law Search: artykuł 12; tabela załącznikowa nr 1, „1 和文” wraz z
    uwagami; tabela załącznikowa nr 2, „2 (2) skróty wyłącznie do użytku krajowego”, ホレ i ラタ; artykuł 29, ustęp 3.
  - [官報 号外第126号 (Dziennik Urzędowy, wydanie nadzwyczajne nr 126, 30 listopada 1950 r.)](https://dl.ndl.go.jp/pid/2963714/1/33),
    Biuro Drukowania Ministerstwa Finansów — National Diet Library Digital Collections: Zasady w ogłoszonej wersji, z
    「和欧文切替符号」 ツツ w tabeli załącznikowej nr 2 (s. 42); tabela 和文 (s. 32–33) jest taka sama jak dzisiejsza.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Konsorcjum Unicode: 30AC KATAKANA LETTER GA, rozkładany na 30AB (カ) i 3099 (znak dźwięczności).

### Chiński (uproszczony i tradycyjny)

- **Tabela** — znak han jest nadawany jako cztery cyfry jego numeru w telegraficznej książce kodowej, jako osobne słowo:
  telegramy do Chin i z Chin mogły być pisane w grupach po cztery cyfry (Regulamin telegraficzny ITU, 1958, nr 142).
  Książki są dwie, a więc i języki są dwa: **Chinese (Simplified)** (chiński uproszczony) odczytuje według 「标准电码本（修订本）」
  (人民邮电出版社, 1983; 7078 znaków), a **Chinese (Traditional)** (chiński tradycyjny) według 「電碼新編」 (1976; 9026 znaków).
  Strona w `zh-hans` zaczyna od pierwszej, a strona w `zh-hant` od drugiej.
- **Skąd pochodzą numery** — z właściwości kMainlandTelegraph i kTaiwanTelegraph bazy Unicode Han Database: właściwości
  tymczasowych (Provisional), wyprowadzonych z tabeli konwersji z 1984 r. i poprawionych w 2018 r. na podstawie obu
  książek. 61 pozycji 電碼新編 jest odczytywanych w postaci, jaką mają dziś w tym miejscu tabele odwzorowań CNS 11643 (爲
  jako 為); postać wydrukowana w książce jest nadawana pod tym samym numerem. Tabelę generuje
  `scripts/make-codebooks.mjs`; nie jest pisana ręcznie.
- **Ustalone przez narzędzie**
  - Litery łacińskie, cyfry i znaki interpunkcyjne są międzynarodowe. 。 jest nadawane jako kropka, 、 jako przecinek,
    「」『』 jako cudzysłów. Trzyliterowe sygnały książek, ich numery znaków innych niż han i skrócone cyfry ITU nie są
    używane.
  - Znak, którego nie ma w książce, staje się `#`; postaci uproszczone i tradycyjne nie są zamieniane jedne na drugie —
    napisanie tekstu, który druga książka odczytuje lepiej, zmienia język na nią.
  - Przy odczycie z powrotem słowo złożone wyłącznie z czterech cyfr jest znakiem, który ma ten numer w książce, a znaki
    han są zapisywane łącznie. Czterocyfrowa liczba w tekście także jest odczytywana z powrotem jako znak.
  - Znaki han są również literami japońskimi i koreańskimi: gdy językiem kodu Morse'a jest japoński lub koreański albo
    gdy tekst zawiera kana lub hangul, znaki han nie są zamieniane na numery (`#`). W innym języku napisanie znaków han
    zmienia go na chiński.
  - Obie książki to osobny plik o rozmiarze około 60 kB, wczytywany za pierwszym razem, gdy zostanie wybrany język
    chiński, zostaną napisane znaki han albo zostanie otwarta chińska strona przewodnika; do tego czasu znak han pojawia
    się jako `#`.
- **Źródła**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU Library & Archives: artykuł 19, nr 142, grupy po cztery cyfry w telegramach pochodzących z Chin lub
    przeznaczonych do Chin; artykuł 16, nr 124–126, cyfry i skrócone sygnały cyfr.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Konsorcjum Unicode, 2026: kMainlandTelegraph i kTaiwanTelegraph, numer każdego znaku.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Konsorcjum
    Unicode, 2026: opis obu właściwości — tymczasowe (Provisional), wyprowadzone z tabeli konwersji z 1984 r.
    (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    dokument Komitetu Technicznego Unicode L2/18-096, 2018, oraz
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    wartości poprawione na podstawie książek, ze zdjęciami ich stron.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社, 1983 — rekord
    katalogowy Narodowej Biblioteki Parlamentu Japonii.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (Ministerstwo Spraw
    Cyfrowych), 2026 — otwarte dane na licencji Open Government Data License, wersja 1.0: postaci zapisywane dziś w
    pozycjach 0000–7902.

### Rosyjski

- **Tabela** — 31 rosyjskich liter z 「Методические указания по вопросам международной авиационной электросвязи」 (1974)
  Ministerstwa Lotnictwa Cywilnego ZSRR, dodatek 4. W obowiązujących przepisach prawa Rosji nie znaleziono tabeli
  cyrylicznego kodu Morse'a: przepisy radiosportu Ministerstwa Sportu (2022) definiują kod Morse'a jako ITU-R M.1677-1 i
  nie podają tabeli dla cyrylicy. Cyfry i znaki interpunkcyjne są międzynarodowe; znaki interpunkcyjne, które wytyczne
  oznaczają jako „używane tylko w ZSRR” (kropka `......`, przecinek `.-.-.-` i inne), nie są używane, ponieważ
  dzisiejsze przepisy definiują kod Morse'a jako kod międzynarodowy.
- **Ustalone przez narzędzie**
  - Ъ nie ma w wytycznych: jest to `.--.-.`, tak jak podają zarówno radziecki podręcznik marynarki wojennej S. N.
    Archipowa (1949), jak i TM 11-459 (1943) Departamentu Wojny USA — międzynarodowe @, które w rosyjskim jest więc
    nadawane po przełączeniu na litery łacińskie.
  - Ё jest nadawane jako Е.
  - Tam, gdzie tekst przechodzi między cyrylicą a literami łacińskimi, nadawany jest sygnał początku `-.-.-`, tak jak w
    koreańskim — dokumenty nie podają sygnału przełączania.
  - Klawisze są ułożone według klawiatury ЙЦУКЕН.
  - Strona przewodnika przedstawia historię tabeli od dekretu z 1856 r. (Pełny zbiór praw, nr 30631) i jego tabeli.
- **Źródła**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    Ministerstwo Lotnictwa Cywilnego ZSRR, 1974 — skan w Internet Archive: dodatek 4, „Сигналы международного кода
    Морзе” (s. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349) i
    [отд. 2](https://elib.shpl.ru/ru/nodes/350), Cesarstwo Rosyjskie, 1856 — biblioteka elektroniczna Państwowej
    Publicznej Biblioteki Historycznej Rosji: nr 30631 z 21 czerwca 1856 r. (s. 366) i jego tabela (s. 204).
  - [Правила вида спорта «радиоспорт» (Przepisy dyscypliny sportowej „radiosport”)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    zarządzenie Ministerstwa Sportu Rosji nr 230 z 28 marca 2022 r.: 1.24, definicja kodu Morse'a; 18.1.2.4, czas
    trwania; 18.2.4.29, radiogramy cyrylicą.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Departament Wojny USA, 1943 — govinfo.gov: dodatek VII, 2 „Russian Morse characters” (s. 71), Ъ.
  - [Наблюдение и связь на военном корабле (wyd. 3)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Archipow — Wydawnictwo Wojskowe Ministerstwa Sił Zbrojnych ZSRR, 1949 — skan w Internet Archive: dodatek II,
    „Азбука Морзе” (s. 89), Ъ.

### Arabski

- **Tabela** — nie znaleziono tabeli opublikowanej przez państwo arabskie ani przez ITU, więc narzędzie odczytuje według
  tabeli z TM 11-459 (1943) Departamentu Wojny USA, dodatek VII 3: 28 liter i ء. Ten sam rysunek wydrukowano w tym samym
  roku w QST, czasopiśmie American Radio Relay League, w artykule, według którego tabela pochodziła od telegrafisty z
  urzędu telegraficznego w Górnym Egipcie w 1936 r. — to dwa wydruki jednej tabeli, a nie dwie tabele, które się
  wzajemnie potwierdzają. Osiem jej liter zgadza się z artykułem z 1936 r. o systemie używanym w Egipcie i Sudanie. Oba
  wydruki przedstawiły pole `...-` bez kropki litery ض; QST poprawiło to w marcu 1943 r., a narzędzie zapisuje ض.
- **Ustalone przez narzędzie**
  - Litera, której nie ma w tabeli, jest nadawana jako litera, na której jest zapisana: ة jako ه, أ إ آ ٱ jako ا, ؤ jako
    و, ئ ى jako ي (ى z tabeli jest zapisywane jako ي). Krótkie samogłoski i tatwil ـ nie są nadawane, jak mówi QST.
  - Cyfry arabsko-indyjskie i wschodnioarabsko-indyjskie są nadawane jako 0–9, a ، ؟ jako międzynarodowy przecinek i
    znak zapytania; ؛ to `#`.
  - Tam, gdzie tekst przechodzi między literami arabskimi a łacińskimi, nadawany jest `-.-.-`, tak jak w koreańskim.
  - Klawisze są ułożone według klawiatury arabskiej. Pole tekstu przyjmuje kierunek pierwszej napisanej litery.
- **Źródła**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Departament Wojny USA, 1943 — govinfo.gov: dodatek VII, 3 „Arabic Morse characters” (s. 72).
  - [QST, styczeń 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League — skan w Internet
    Archive: W. H. Worrell, „The Arabic Telegraphic Alphabet” (s. 34), oraz nota o autorze (s. 16).
  - [QST, marzec 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: „Feed Back” (s. 90), brakująca kropka
    nad literą oznaczającą ḍ.
  - [Bantu Studies, t. 10, nr 1 (marzec 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N. Tucker,
    „African Alphabets and the Telegraph Problem” — artykuł w czasopiśmie naukowym: s. 67–68, osiem liter systemu
    nadawania tekstu arabskiego w Egipcie i Sudanie.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: tylko litery
    łacińskie, cyfry i znaki interpunkcyjne, również w jego wydaniu arabskim.

### Tajski

- **Tabela** — nie znaleziono tabeli opublikowanej w tajskim akcie prawnym ani przez NBTC, więc narzędzie odczytuje
  według tabeli z 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012) Królewskiej Marynarki Wojennej Tajlandii,
  203.2. Tam, gdzie 「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) Królewskich Sił Powietrznych Tajlandii i Tajska encyklopedia dla
  młodzieży (t. 7) zgodnie się z nią nie zgadzają, narzędzie idzie za nimi: ็ to `---..` (marynarka podaje `.-.-`,
  sygnał แ), ๆ to `---.-`, a ฯลฯ to `-.---` (marynarka ma te dwa na odwrót).
- **Ustalone przez narzędzie**
  - Litery w jednym polu tabeli dzielą jego sygnał i są odczytywane z powrotem jako pierwsza litera pola (ฆ jako ค, ไ
    jako ใ). ั้ i ฯลฯ to po jednym sygnale. ฃ ฅ ๅ, których nie ma w tabeli, są nadawane jako brzmiące tak samo ข ค า, a
    ฤา jako ฤ i า. Cyfry tajskie są nadawane jako 0–9. Znaki są nadawane w kolejności, w jakiej się je pisze.
  - ๊ ma sygnał cyfry 7, a ็ sygnał cyfry 8: ๊ jest odczytywane jako ono samo tylko tuż po spółgłosce albo po samogłosce
    zapisywanej nad lub pod literą, a ็ tylko tuż po spółgłosce; 7 lub 8 w tych miejscach jest nadawane po przełączeniu
    na litery łacińskie.
  - Odstęp między słowami tajskimi jest nadawany jako znak odstępu z tabeli `.--.--` (2.8.2); `.-..--`, które podają
    siły powietrzne, też jest odczytywane jako odstęp.
  - Tam, gdzie tekst przechodzi na litery łacińskie, nadawane jest EG EG, a tam, gdzie wraca — ท ท (punkt 2.7
    podręcznika, dla tekstów wiadomości samej marynarki), z odstępem międzyliterowym pomiędzy: `. --. . --.`,
    `-..-- -..--`. EG EG jest odczytywane jako sygnał tylko podczas odczytu tajskiego, a ท ท tylko podczas odczytu kodu
    międzynarodowego. Używanie ich w każdym tekście to własny wybór narzędzia.
  - Klawisze spółgłosek są w kolejności od ก do ฮ.
- **Źródła**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Królewska Marynarka Wojenna
    Tajlandii, Departament Łączności i Technologii Informacyjnej Marynarki Wojennej, 2012: 203 „สัญญาณมอร์สสากล
    และสัญญาณมอร์สไทย” (s. 39–42) — tabela, cyfry, wiadomości mieszane, czas trwania, znak odstępu.
  - [ยุคแรก (Pierwsza epoka)](https://www.ncit.navy.mi.th/The-first-era), Królewska Marynarka Wojenna Tajlandii,
    Departament Łączności i Technologii Informacyjnej Marynarki Wojennej: tajski kod Morse'a w oficjalnym użyciu od 1
    listopada 1912 r. (2455 r. ery buddyjskiej).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Królewskie Siły Powietrzne Tajlandii, Dyrekcja Łączności i Elektroniki, 2024: „ประมวลสัญญาณมอร์สไทย” (s. 27–29) —
    sygnały ็, ั้, ๆ, ฯลฯ i znak odstępu.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Fundacja Tajskiej Encyklopedii
    dla Młodzieży — encyklopedia tworzona z polecenia królewskiego, a nie przepis ani podręcznik: „โทรคมนาคม (ภาคแรก)”,
    s. 269, tabela tajskiego telegraficznego kodu Morse'a użytego po raz pierwszy 1 listopada 1912 r. i uwaga do niej.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: cyfry i znaki
    interpunkcyjne.

### Wietnamski

- **Tabela** — nie ma tabeli kodu Morse'a dla liter wietnamskich. Litery ze znakami diakrytycznymi i tony są rozpisywane
  literami A–Z — pisownią telegraficzną z artykułu 30 regulaminu wydanego dekretem nr 44-CP (1961) Rady Rządowej — i
  nadawane kodem międzynarodowym: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W, ƯƠ WO; tony sắc S, huyền F, hỏi R, ngã X,
  nặng J. Dekret przeczytano wyłącznie w wersji przepisanej przez prywatną bazę danych prawnych, o czym mówi przewodnik.
- **Ustalone przez narzędzie** (artykuł tego nie określa)
  - Litera tonu trafia na koniec słowa, czyli ciągu liter łacińskich (Hoàng jako HOANGF); każda część słowa z łącznikiem
    osobno; dwa znaki tonu w jednym słowie jeden po drugim (Hànội jako HANOOIFJ). Việt Nam jest nadawane jako VIEETJ
    NAM, Đức jako DWCS, người jako NGWOIF.
  - Tekst bez wietnamskich znaków diakrytycznych jest nadawany tak, jak go napisano (d jako D). Tekst, który ma choćby
    jeden, jest nadawany z każdym d jako Z — także w słowie z innego języka wmieszanym w ten tekst.
  - Dzieje się tak tylko wtedy, gdy językiem kodu Morse'a jest wietnamski; wtedy znak diakrytyczny na samogłosce jest
    odczytywany jako wietnamski (É to E i S). W innym języku litery wietnamskie są nadawane jako litery bez znaków, a
    tekst wietnamski nie zmienia języka.
  - Przy odczycie z powrotem pisownia pozostaje taka, jaka jest (VIEETJ): żaden dokument nie podaje zasady przywracania
    znaków diakrytycznych. Klawisze są międzynarodowe.
- **Źródła**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Rada Rządowa (Hội đồng Chính phủ), zastąpiony w 1973 r. — w wersji przepisanej przez prywatną bazę danych prawnych
    caselaw.vn: artykuł 30 regulaminu, litery używane zamiast znaków diakrytycznych.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Rada Rządowa — w wersji przepisanej przez caselaw.vn: artykuł 2, który zastępuje regulamin z 1961 r.; artykuł 32
    regulaminu telegraficznego, „phải đánh dấu hoặc dùng chữ cái thay dấu”.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: litery, cyfry, znaki
    interpunkcyjne i czas trwania.

### Języki pisane literami łacińskimi

Hiszpański, portugalski, niemiecki, niderlandzki, szwedzki, polski, francuski i turecki odczytują kod międzynarodowy
oraz te własne litery, dla których jakiś dokument podaje sygnały. Ich strony mają wspólne następujące elementy:

- **Litery opcjonalne** — nr 131 Regulaminu telegraficznego ITU (Genewa, 1958) pozwala ich używać „w stosunkach między
  krajami, które je przyjmują”: ä lub æ `.-.-`, á lub å `.--.-`, ch `----`, ñ `--.--`, ö lub ø `---.`, ü `..--`. W
  regulaminie brukselskim z 1928 r. znajdowały się w tabeli liter; zalecenie CCITT F.1 (1980) to najnowszy znaleziony
  dokument ITU, który je podaje; ITU-R M.1677-1 nie ma żadnej z nich, tylko É. Ich sygnały nie należą do żadnej litery
  międzynarodowej, więc są odczytywane z powrotem w wybranym języku: `---.` to Ö w niemieckim i Ó w polskim.
- **CH** — c i h nadawane jako jeden sygnał. ch w polu tekstu jest nadawane jako c i h (więc angielskie „ch” pozostaje
  dwiema literami), a `----` jest odczytywane z powrotem jako CH.
- **Litery, których brakuje w tabeli**, są nadawane bez znaków diakrytycznych i liczą się jako odczytane z powrotem — Ó
  napisane po hiszpańsku jest nadawane jako O, choć polski ma dla niego sygnał, i nie zmienia języka na polski. Język
  zmienia tylko litera, która jest odrębną literą, a nie literą ze znakiem diakrytycznym (Ł, Æ, Ø). To własny wybór
  narzędzia; najbliższym uzasadnieniem są polska ordynacja telegraficzna z 1931 r. (§ 88), brazylijski regulamin usług
  pocztowych i telekomunikacyjnych z 1951 r. (artykuł 161) i regulamin ITU z 1958 r. (nr 89).
- **Klawisze** — własne litery języka są tam, gdzie ma je jego klawiatura (Ü Ö Ä niemieckiej klawiatury QWERTZ, AZERTY
  dla francuskiego, hiszpańskie Ñ, szwedzkie Å Ö Ä, Ü Ş Ö tureckiej klawiatury Q); litery, których jego klawiatura nie
  ma, następują po ostatnim rzędzie liter, a polski ma swoje dziewięć liter w jednym rzędzie.
- **Wspólne źródła**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU Library & Archives: artykuł 16, nr 131 (s. 21); nr 89 (s. 15), e z akcentem w telegrafach
    drukujących.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Biuro Międzynarodowego Związku Telegraficznego (Berno), 1928: sekcja A, „Signaux du code Morse” (s. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, „Transmission of accented letters (other than e)” (s. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: litery a–z i e z
    akcentem; cyfry, znaki interpunkcyjne i czas trwania.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 nr 36 poz. 275 — baza aktów prawnych Sejmu: § 88, litery łacińskie ze znakami diakrytycznymi,
    bez nich tam, gdzie ich nadawanie jest utrudnione.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    regulamin usług pocztowych i telekomunikacyjnych Brazylii, uchylony w 1979 r. — Urząd Prezydenta Brazylii: artykuł
    161, litery telegramu to A–Z; akcenty, których aparat nie może odtworzyć, są pomijane (§ 1).

#### Hiszpański

Á Ñ Ü CH, z nr 131. Í Ó Ú są nadawane jako I O U. ¿ i ¡ nie są nadawane: nie ma ich w żadnej tabeli, a ? lub ! na końcu
zdania mówi to samo (sam !, którego brakuje w kodzie międzynarodowym, to `#`).

#### Portugalski

Á, z nr 131. Ç Ã Õ nie są dodawane: brazylijski dekret nr 4.053 z 1901 r. podawał krajowe sygnały dla ç i ão, ale
brazylijski regulamin z 1951 r. kazał pomijać akcenty, a portugalski z 1922 r. dopuszczał tylko sygnały usługi
międzynarodowej.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  portugalskie Ministerstwo Łączności, Diário do Governo, 30 listopada 1960 r.: nr 131 (s. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), dekret
  Prezydenta Brazylii — portal legislacyjny Senatu Federalnego (tabela odczytana ze skanu zbioru praw z 1901 r., część
  II, s. 677): artykuł 138, „No serviço interior tem mais”, ç i ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), portugalskie Ministerstwo
  Handlu i Łączności, Diário do Govêrno: artykuł 195 (s. 280), tylko sygnały dopuszczone w usłudze międzynarodowej.

#### Niemiecki

Ä Ö Ü CH, z nr 131; Æ Ø są nadawane sygnałami Ä Ö i odczytywane z powrotem jako Ä Ö. ß jest nadawane jako ss — § 25 E2
oficjalnych zasad pisowni niemieckiej, na wypadek gdy ß jest niedostępne.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Rada ds. Pisowni Niemieckiej — kopia Ministerstwa Edukacji Dolnej Saksonii: § 25 E2 i E3.

#### Niderlandzki

Ä Ö Ü, z nr 131; Æ Ø są nadawane sygnałami Ä Ö i odczytywane z powrotem jako Ä Ö. Ë Ï są nadawane jako E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Królestwo Niderlandów, 1959: nr 131 (s. 211), oryginał francuski i przekład niderlandzki.

#### Szwedzki

Å Ä Ö, z nr 131; Æ Ø są nadawane sygnałami Ä Ö i odczytywane z powrotem jako Ä Ö.

#### Turecki

Ö Ü z nr 131 oraz Ş `----` z modułów Ministerstwa Edukacji Narodowej dla szkół zawodowych (2012, 2015) — sygnał CH z nr
131, którego turecki nie używa. Ø jest nadawane sygnałem Ö. Ç i Ğ, których sygnałów nie znaleziono, są nadawane bez
znaków diakrytycznych; ı i İ są nadawane jako I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), dziennik urzędowy Türkiye:
  nr 131 (s. 11), po turecku obok tekstu francuskiego.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Ministerstwo Edukacji Narodowej, Ankara, 2012: s. 5, „ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; s. 6,
  rycina 1.2 „Mors alfabesi”.
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  Ministerstwo Edukacji Narodowej, Ankara, 2015: rycina 2.2 „Mors alfabesi”, ta sama tabela.

#### Polski

Dziewięć liter z zarządzenia Ministerstwa Poczt i Telegrafów z 1919 r. (Ą Ć Ę Ł Ń Ó Ś Ź Ż), z CH i Ü tak jak w 37
sygnałach podręcznika Dyrekcji Poczt i Telegrafów (ok. 1929 r.); Ä É Ö dzielą pola z Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  polskie Ministerstwo Poczt i Telegrafów, 12 września 1919 r. — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919
  nr 14, Polona: poz. 4 (s. 7), sygnały dziewięciu liter, do ruchu krajowego.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Dyrekcja Poczt i Telegrafów w Warszawie, ok. 1929 r. — Polona: s. 7, zarządzenie z 1919 r.; s. 9, alfabet
  polsko-łaciński z 37 sygnałów.

#### Francuski

Nie znaleziono dokumentu opublikowanego we Francji, który podawałby sygnały dla à i ç, więc narzędzie odczytuje według
„Alfabetu francuskiego” z instrukcji polskiego Ministerstwa Spraw Wojskowych o nadawaniu i odbiorze znaków Morse'a
(1928), § 6: À Ç É — tak samo jak w dwóch podręcznikach francuskiego wydawcy wojskowego — oraz Ü CH z nr 131. Â, które
instrukcja umieszcza w polu À, jest nadawane jego sygnałem, a È Ê sygnałem É; przy odczycie z powrotem pole jest swoją
pierwszą literą (TRÈS odczytuje się z powrotem jako TRÉS). Ë Î Ï Ô Ù Û Ÿ są nadawane bez znaków diakrytycznych, a Œ jako
OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  polskie Ministerstwo Spraw Wojskowych, Warszawa, 1928 — Polona: § 6 „Znaki Morse'a wg. kolejności alfabetycznej” (s.
  6–7), kolumna „Alfabet francuski”.
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — skan w Internet Archive: „Suppléments. I. Signaux Morse” (s.
  1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert i Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — skan w Internet Archive: „4° Lettres avec accent
  ou signe” (s. 5), ä, à, ç, é, ö, ü.

### Odczytywane jako kod międzynarodowy

- **Włoski i indonezyjski** — nie znaleziono dokumentu podającego sygnały dla ich liter ze znakami diakrytycznymi;
  odczytują kod międzynarodowy, a ich litery są nadawane bez znaków diakrytycznych.
- **Hindi** — indyjska służba telegraficzna wprowadziła pracę kodem Morse'a w hindi od 1949 r., ale nie znaleziono
  żadnej opublikowanej przez nią tabeli; jedyna znaleziona tabela jest w artykule językoznawcy (A. R. Kelkar, 1969) i
  nie ma zasady jej odczytu z powrotem. Hindi odczytuje kod międzynarodowy.

## Wypróbuj

Morse Code Translator działa na [hobbyworker.me](https://hobbyworker.me/pl/services/morse-code-translator/).

## Wymagania

- Aktualna przeglądarka: Chrome lub Edge 123 albo nowsze, Safari 17.5 albo nowsze, Firefox 125 albo nowszy — pierwsze
  wersje, które mają wszystko, czego używa narzędzie (CSS `light-dark()`, `Intl.Segmenter`), według danych o zgodności z
  MDN. Narzędzie wypróbowano w Chrome na macOS.
- Dźwięk jest tworzony za pomocą Web Audio API i rozpoczyna się dopiero po naciśnięciu, tak jak wymagają tego
  przeglądarki.
- Mikrofon wymaga bezpiecznej strony (HTTPS lub `localhost`) i zgody odwiedzającego; wewnątrz `<iframe>` ramka musi na
  to zezwalać (`allow="microphone"`). Dźwięk jest odczytywany przez `AudioWorklet` wczytywany z adresu `blob:`.
- Narzędzie z niczym się nie łączy: poza wczytaniem własnych plików — modułu i jego chunków, z folderu, w którym leży
  moduł — nie wysyła żadnych żądań. Content Security Policy musi zezwalać na te pliki i na worklet mikrofonu
  (`script-src 'self' blob:`) oraz na style, które element umieszcza we własnym shadow root
  (`style-src 'unsafe-inline'`).

## Budowanie

```sh
npm install
npm run dev     # strona demonstracyjna na porcie 5198, z przełącznikami języka, motywu i szerokości
npm test        # testy jednostkowe (Vitest)
npm run check   # formatowanie, typy i sprawdzenie, czy każdy import wskazuje do wewnątrz
npm run build   # dist/morse-code-translator.js, jego chunki i THIRD_PARTY_LICENSES.txt
```

Budowanie i testy sprawdzono z Node.js 24.

`dist/morse-code-translator.js` to moduł ES, który zawiera Svelte i po wczytaniu rejestruje `<morse-code-translator>`.
Obok niego leżą pliki, które wczytuje w razie potrzeby: teksty i przewodnik każdego języka
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) oraz dwie chińskie książki kodowe
(`morse-code-translator-codebook-tables-….js`). Trzymaj je w jednym folderze i dołączaj do nich
`THIRD_PARTY_LICENSES.txt`.

Książki kodowe w `src/data/codebook-tables.ts` są generowane, a nie pisane:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` zapisuje je ponownie z `Unihan_OtherMappings.txt` (w
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) i z tabel odwzorowań CNS 11643
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Sposób użycia

1. **Translate** (tłumaczenie), pierwsza karta: wpisz tekst w polu **Text**, a kod Morse'a pojawi się w polu **Morse
   code**, albo wprowadź kod Morse'a w jego polu, a pojawi się tekst.
2. Pod polem tekstu **Morse code language** mówi, według której tabeli kod Morse'a jest odczytywany z powrotem. Wybierz
   inny język, aby ponownie odczytać w nim pole kodu Morse'a; wiersz pod nim podaje źródło tabeli, a naciśnięcie go
   otwiera stronę tego języka w przewodniku.
3. Pod polem kodu Morse'a wybierz **Notation** (zapis) i **Playback speed** (prędkość odtwarzania), naciśnij **Play**,
   aby go usłyszeć, i **WAV**, aby go zapisać.
4. Pod polami wybierz sposób wprowadzania kodu Morse'a: **Keys**, **Telegraph key**, **Audio file** lub **Microphone**.
   Każdy z nich dopisuje to, co odczyta, na końcu pola kodu Morse'a. Opcje każdego z nich są nad nim: **What the keys
   hold**, **Telegraph key speed** (prędkość klucza telegraficznego) i **Listening speed** (prędkość słuchania)
   mikrofonu.
5. **Layout** (układ), na górze, ustawia pola obok siebie albo jedno nad drugim.
6. **Guide**, druga karta, wymienia języki i pokazuje stronę wybranego — tego, który jest odczytywany w chwili otwarcia
   karty. Opuszczenie karty Translate zatrzymuje dźwięk i mikrofon.

## Użycie na stronie

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

Element nie ma własnych atrybutów.

- Język to `lang` elementu albo najbliższego przodka — zwykle `<html lang>` — i zmienia się razem z nim. Języka
  przeglądarki używa się tylko wtedy, gdy żaden element go nie deklaruje. Języki to `en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es` (Hiszpania) `es-419` (Ameryka Łacińska) `fr` `pt` (Portugalia) `pt-br` (Brazylia) `vi` `de` `it` `pl` `ru`
  `th` `ar` `nl` `sv` `tr` `hi`; znaczniki takie jak `zh-TW` czy `pt-BR` są odwzorowywane na odpowiedni język. Interfejs
  i przewodnik są dostępne w każdym z nich, a język strony wybiera też na początku język kodu Morse'a. W języku arabskim
  narzędzie ma układ od prawej do lewej, a kod Morse'a pozostaje zapisany od lewej do prawej.
- Tryb jasny lub ciemny wynika z właściwości CSS `color-scheme`, domyślnie z ustawienia urządzenia. Aby element podążał
  za trybem ciemnym strony, nadaj mu własną wartość: `morse-code-translator { color-scheme: inherit; }` przejmuje
  ustawienie strony, albo `morse-code-translator { color-scheme: dark; }` na czas, gdy strona jest ciemna.
- Element wypełnia szerokość, którą daje mu kontener, i zmienia swój układ, gdy jest ona mała.
- Nic nie jest przechowywane: ani w `localStorage`, ani w plikach cookie, ani w adresie strony. To, co wpisano, wybrane
  pliki audio i to, co słyszy mikrofon, pozostają na stronie do jej zamknięcia, a opcje wracają do wartości
  początkowych.
- To, co robi odwiedzający, wychodzi jako zdarzenie `morse-code-translator`, które propaguje się w górę (bubbling) i
  jest composed. Jego `detail` zawiera rodzaje, języki, prędkości i wyniki — nigdy wpisanego tekstu ani kodu Morse'a,
  dźwięku, nazwy ani zawartości pliku, ani tego, co słyszy mikrofon. Pisanie, wprowadzanie klawiszami i kluczem oraz
  suwaki prędkości są wysyłane, gdy pozostaną nieruchome przez 1,5 sekundy:

  | `detail.type` | Wysyłane, gdy                                                                                                                  | Inne pola                                                                                                                                                                                                       |
  | ------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | W polu tekstu lub w polu kodu Morse'a wpisano coś ręcznie. Puste pole oraz to samo ponownie w tym samym języku nie są wysyłane | `direction` (`encode`, `decode`), `language`, `result` (`ok` albo `unknown`, gdy coś nie miało odpowiednika)                                                                                                    |
  | `language`    | Zmienił się język kodu Morse'a                                                                                                 | `language`, `how` (`manual` albo `automatic`, gdy podążył za tekstem)                                                                                                                                           |
  | `play`        | Naciśnięto Play, gdy było co odtworzyć                                                                                         | `wpm`, `result` (`playing` albo `silent`, gdy przeglądarka nie ma dźwięku)                                                                                                                                      |
  | `download`    | Pobrano plik WAV                                                                                                               | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                           |
  | `input`       | Wprowadzono kod Morse'a klawiszami lub kluczem telegraficznym                                                                  | `way` (`keys`, `telegraph_key`), `language`, a dla klucza telegraficznego odczytana `wpm`                                                                                                                       |
  | `recording`   | Odczytano plik audio                                                                                                           | `result` (`read`, `no_tone`, `unreadable`), `wpm` po odczytaniu, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                                 |
  | `microphone`  | Mikrofon został włączony lub wyłączony                                                                                         | `action` (`start`, `stop`); przy włączeniu `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`), przy wyłączeniu `wpm` (`null`, gdy nic nie usłyszano)                                           |
  | `setting`     | Wybrano opcję lub ustawiono prędkość                                                                                           | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) z `value`, czyli identyfikatorem wyboru w snake case, np. `text_over_morse`; albo `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) z `wpm` |
  | `tab`         | Wybrano kartę                                                                                                                  | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                              |
  | `explain`     | Wybrano stronę języka w przewodniku                                                                                            | `language`, `from` (`list` albo `basis` dla wiersza pod językiem kodu Morse'a)                                                                                                                                  |

  `language` to `international` albo kod języka: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de` `pl`
  `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` oraz typy `Locale`, `LanguageTag` i `TranslatorEvent` są eksportowane.

Własny build może dodać do narzędzia dwie części. `buttonRowItem()` zwraca komponent Svelte rysowany na końcu rzędu
sposobów wprowadzania kodu Morse'a, a `footer()` — rysowany na samym dole; każdy otrzymuje aktualnie wyświetlany język
(`{ language }`, typ `PartProps`) i znajduje się wewnątrz shadow root narzędzia, w jego kolorach (właściwości
niestandardowe `--mct-*`):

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

`src/app/index.ts` niczego nie rejestruje, więc podklasa może przyjąć nazwę `morse-code-translator`. Kod źródłowy
korzysta z aliasów ścieżek ustawionych w `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) i wczytuje swoje
chunki za pomocą `import()` z miejsca obok modułu; build, który go kompiluje, potrzebuje takich samych aliasów.

## Struktura

```
src/
├── domain/         tabele i zasady każdego języka, zamiana tekstu na kod Morse'a i z powrotem, czas trwania, znajdowanie tonu i prędkości w dźwięku, wyliczanie pliku WAV (bez operacji wejścia-wyjścia)
├── data/           dźwięk, mikrofon, pliki audio i pobieranie, timery, język strony, książki kodowe
├── presentation/   to, co rysuje interfejs: pola, wybory, klawisze, klucz telegraficzny, plik audio, mikrofon, odtwarzanie, przewodnik
├── ui/             interfejs (Svelte), jego teksty (words/) i strony przewodnika (explain/)
└── app/            element <morse-code-translator> — index.ts to publiczne API i niczego nie rejestruje, main.ts to punkt wejścia bundla
tests/              Vitest — tabele i zasady każdego języka, czas trwania, ton i prędkość odczytywane z dźwięku (pliki zapisane przez narzędzie odczytywane z powrotem), plik WAV, pola, klawisze i sposoby wprowadzania, przewodnik
scripts/            make-codebooks.mjs, który generuje książki kodowe, oraz sprawdzenie, czy każdy import wskazuje do wewnątrz: ui → presentation → domain ← data
licenses/           informacje o danych książek kodowych (Unicode, CNS 11643) oraz CC BY-SA 4.0
docs/               te pliki README
index.html          strona demonstracyjna
```

Tylko `ui` i `app` importują Svelte; pilnuje tego `npm run check`. Teksty każdego języka mają te same klucze co
angielskie; pilnuje tego kontrola typów.

## Ograniczenia

- Niektóre wiadomości brzmią dokładnie tak samo przy różnych prędkościach, więc żaden odczyt dźwięku nie potrafi ich
  rozróżnić: TTT przy 40 słowach na minutę to S przy 13⅓, a TTTTT przy 15 to cyfra 5 przy 5. Plik z sygnałami o jednej
  długości jest odczytywany z prędkością bliższą 20 słowom na minutę — popraw pole, jeśli narzędzie źle zgadło.
- Mikrofon słyszy jeden ton naraz, a szum, inne tony i niepewna ręka powodują błędne odczyty. Wypróbowano go z
  prawdziwym mikrofonem, a w Chrome i Safari z nagraniami podawanymi jako mikrofon; jeszcze nie z radiem.
- Przy odczycie z powrotem kod Morse'a wychodzi wielkimi literami, w jednym języku. Dwa pisma bez sygnału przełączania
  między nimi (na przykład hangul i kana) są odczytywane z powrotem w jednym, o czym narzędzie informuje.
- Wietnamski jest odczytywany z powrotem w pisowni telegraficznej (VIEETJ), a nie ze znakami diakrytycznymi. Pole tabeli
  z kilkoma literami jest odczytywane z powrotem jako jego pierwsza litera (tajskie ไ jako ใ, francuskie È jako É).
- Znaki, których nie ma w żadnej tabeli, stają się `#`, wśród nich znaki interpunkcyjne spoza standardu, które nadają
  niektórzy operatorzy (`!`, `&`).
- Wysokość i głośność tonu są stałe (600 Hz).

## Licencja

MIT — zobacz [LICENSE](../LICENSE). Numery dwóch chińskich książek kodowych w `src/data/codebook-tables.ts`: Unicode
License v3 i Open Government Data License, wersja 1.0 — zobacz [licenses/data.txt](../licenses/data.txt). Licencje
Svelte i danych książek kodowych znajdują się w pliku `THIRD_PARTY_LICENSES.txt`, tworzonym podczas budowania. Ikona na
górze: CC BY-SA 4.0 — zobacz [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
