import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "Nr 131 Regulaminu telegraficznego ITU (Genewa, 1958) pozwala używać następujących liter i sygnałów „w stosunkach między krajami, które je przyjmują”: ä lub æ `.-.-`, á lub å `.--.-`, ch `----`, ñ `--.--`, ö lub ø `---.`, ü `..--`. Dwie litery połączone słowem „lub” to jeden sygnał; odbiorca nie może rozpoznać, którą z nich nadano.",
    },
    {
        p: "W regulaminie brukselskim z 1928 r. litery te znajdowały się w tabeli liter alfabetu Morse'a. W regulaminie genewskim z 1958 r. są przeznaczone dla krajów, które je przyjmują, a zalecenie CCITT F.1 (1980) dopuszcza je „w stosunkach, w których użycie niektórych liter z akcentem zostało dozwolone specjalnym porozumieniem między zarządami”. Dzisiejszy standard, ITU-R M.1677-1, nie ma żadnej z nich, tylko e z akcentem (É). Spośród dokumentów ITU, które znalazło narzędzie, F.1 (1980) jest najpóźniejszym, który je podaje.",
    },
    {
        p: "Ich sygnały nie należą do żadnej litery międzynarodowej, ale narzędzie odczytuje je jako własne litery danego języka: `---.` to Ö po niemiecku i Ó po polsku, a `.--.-` to Á po hiszpańsku i Å po szwedzku. Dlatego przy zamianie kodu Morse'a z powrotem na tekst wybierz język odczytu w polu „Język kodu Morse'a”.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH to litery c i h nadawane jako jeden sygnał. Narzędzie nadaje ch z pola tekstu jako c i h — żeby ch w angielskim i innych językach nie zamieniało się w `----` — a `----` w kodzie Morse'a odczytuje jako CH. Klawisz CH pojawia się wśród klawiszy, gdy w polu „Zawartość klawiszy” wybrano „Każdy znak osobno” lub „Oba”.",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Nadawanie litery, dla której tabela nie ma sygnału, jako litery bez znaków diakrytycznych to własny wybór narzędzia. Regulaminy ITU dopuszczają tylko litery z tabeli i nie mówią, jak nadawać inne. Polska ordynacja telegraficzna z 1931 r. (§ 88) pozwalała pisać w telegramie litery łacińskie ze znakami diakrytycznymi, ale odtwarzać je bez tych znaków tam, gdzie ich nadanie jest utrudnione; brazylijski regulamin usług pocztowych i telekomunikacyjnych z 1951 r. (art. 161) kazał pomijać akcenty liter tam, gdzie aparat nie mógł ich odtworzyć; a regulamin ITU z 1958 r. (nr 89) każe nadawać e z akcentem jako e w telegrafach drukujących, a nie w kodzie Morse'a. Narzędzie robi tak z każdą literą ze znakami diakrytycznymi. Litera, której brakuje w tabeli wybranego języka, jest nadawana bez znaków diakrytycznych nawet wtedy, gdy tabela innego języka ma dla niej sygnał — po hiszpańsku Ó idzie jako O, choć polski ma sygnał dla Ó. Litera, która jest osobną literą, a nie literą ze znakiem, jak Ł, go zachowuje: wpisanie takiej litery zmienia „Język kodu Morse'a” na język, który ją ma.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Międzynarodowy Związek Telekomunikacyjny (ITU), 1959 — Biblioteka i Archiwum ITU",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Art. 16, nr 131 (s. 21), litery i sygnały między krajami, które je przyjmują; nr 89 (s. 15), e z akcentem w telegrafach drukujących",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Biuro Międzynarodowego Związku Telegraficznego (Berno), 1928 — Biblioteka i Archiwum ITU",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Sekcja A, „Signaux du code Morse” (s. 41) — ä, á lub å, ch, é, ñ, ö, ü w tabeli liter",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Międzynarodowy Komitet Doradczy Telegrafii i Telefonii (CCITT), 1980 — Biblioteka i Archiwum ITU",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, „Transmission of accented letters (other than e)” (s. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Międzynarodowy Związek Telekomunikacyjny (ITU), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Litery a–z i e z akcentem; cyfry, znaki interpunkcyjne i czasy trwania",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Minister Poczt i Telegrafów, Dziennik Ustaw 1931 nr 36 poz. 275 — baza aktów prawnych Sejmu",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — litery łacińskie ze znakami diakrytycznymi, bez nich tam, gdzie ich nadanie jest utrudnione",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Dekret prezydenta Brazylii, uchylony w 1979 r. — Kancelaria Prezydenta Brazylii (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Art. 161 — litery telegramu to A do Z; akcenty, których aparat nie może odtworzyć, pomija się (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in Polish, made from the English.
export const pl: Explanation = {
    list: "Objaśnienia według języków",
    pages: {
        international: {
            title: "Międzynarodowy (łacinka)",
            summary: "Standard ITU-R M.1677-1",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Zalecenie ITU-R M.1677-1, „International Morse code” (październik 2009), Międzynarodowego Związku Telekomunikacyjnego (ITU): standard, który definiuje używany dziś międzynarodowy kod Morse'a. Litery, cyfry, znaki interpunkcyjne i sygnały w tabelach poniżej pochodzą z jego punktu 1.1 i nie dodano niczego, czego on nie ma.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Dwie pary dzielą sygnał. Znak mnożenia × nadaje się jako literę X, jak mówi zalecenie (3.2), więc `-..-` odczytuje się z powrotem jako X. „Zaproszenie do nadawania” to sygnał litery K i odczytuje się je jako K.",
                },
                {
                    p: "Znak, którego zalecenie nie ma (! & $ ; % i inne), nie jest zamieniany na kod Morse'a; w polu kodu Morse'a pojawia się jako `#`. Sygnał, który nie jest żadnym znakiem, pojawia się jako `#` w polu tekstu.",
                },
                {
                    p: "Litera łacińska ze znakami diakrytycznymi, której zalecenie nie ma (à, ç, ñ, ö i inne), jest nadawana bez tych znaków i odczytywana jako ta litera — ß jako ss (zasada pisowni niemieckiej), đ jako d, œ jako o i e. To własny wybór narzędzia. Gdy w polu „Język kodu Morse'a” wybierzesz język, który ma sygnał dla tej litery (niemiecki, hiszpański, polski i inne), zostanie ona nadana tym sygnałem. Litera, która jest osobną literą, a nie literą ze znakiem, jak Ł, zmienia „Język kodu Morse'a” na język, który ją ma.",
                },
                { h: "Czasy trwania" },
                {
                    p: "Punkt 2 zalecenia określa każdą długość w kropkach. Kreska to trzy kropki; odstęp między elementami litery to jedna kropka, między literami trzy, między słowami siedem. Narzędzie odtwarza dźwięk z tymi długościami, a odczytując plik dźwiękowy, mikrofon lub klucz telegraficzny, odróżnia kropki od kresek oraz litery od słów według tych samych proporcji.",
                },
                { h: "Prędkość" },
                {
                    p: "Zalecenie nie określa prędkości. Prędkość narzędzia w „słowach na minutę” to liczba nadań słowa PARIS w ciągu minuty. Według powyższych długości PARIS ma 50 kropek długości, łącznie z odstępem po nim, więc przy 20 słowach na minutę kropka trwa 60 milisekund.",
                },
                { h: "Jak się go zapisuje" },
                {
                    p: "Zalecenie nie mówi, jak zapisywać kod Morse'a w tekście. Narzędzie zapisuje kropkę jako `.`, a kreskę jako `-` („Zapis” zamienia je na `·` `−`), stawia spację między literami i `/` między słowami.",
                },
                {
                    p: "Kod Morse'a wpisany w pole kodu Morse'a może być zapisany także inaczej: kropki jako `.` `·` `•`, kreski jako `-` `−` `–` `_`, słowa oddzielone `/`, `|` albo co najmniej trzema spacjami.",
                },
                { h: "Źródła" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Międzynarodowy Związek Telekomunikacyjny (ITU), październik 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 litery, cyfry, znaki interpunkcyjne i sygnały; 2 czasy trwania; 3.2 znak mnożenia",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Koreański",
            summary: "Koreańskie przepisy o stacjach radiowych, załącznik 1",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały liter hangul opierają się na załączniku 1 do 「무선국의 운용 등에 관한 규정」 Republiki Korei (przepisy o eksploatacji stacji radiowych, obwieszczenie Centralnego Urzędu Zarządzania Radiem), „Kod Morse'a dla radiotelegrafii — A. Koreański”: 14 spółgłosek i 12 samogłosek, razem 26 liter.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Każdy z 26 sygnałów jest sygnałem litery łacińskiej kodu międzynarodowego: `.-` to A w kodzie międzynarodowym i ㅗ po koreańsku. Sam sygnał nie mówi, która to litera, więc aby zamienić kod Morse'a z powrotem na tekst, wybierz język odczytu w polu „Język kodu Morse'a”.",
                },
                { h: "Spółgłoski podwójne, samogłoski złożone, zbitki końcowe" },
                {
                    p: "Tabela przepisów nie ma sygnału dla ㄲ ㄸ ㅃ ㅆ ㅉ ani dla ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. Ortografia koreańska (한글 맞춤법), art. 4, uwaga 1, wymienia je jako litery „pisane przez połączenie dwóch lub więcej liter”. Dlatego narzędzie nadaje każdą z nich jako litery, z których się składa, w kolejności pisania. Zbitka końcowa (ㄳ ㄺ i podobne) to dwie spółgłoski zapisane razem i nadaje się ją tak samo.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ i ㅔ mają sygnały w przepisach, więc ㅙ nadaje się jako ㅗ ㅐ, a ㅞ jako ㅜ ㅔ.",
                },
                { h: "Między sylabami" },
                {
                    p: "Przepisy nie określają odstępu między sylabami. Koreańskie wydanie „Ethics and Operating Procedures for the Radio Amateur” Międzynarodowej Unii Radioamatorskiej (IARU) zawiera przypis tłumacza: „w hangul zostaw pięć kropek między jednym znakiem a następnym”. Narzędzie się go trzyma: trzy kropki między literami, jak między literami kodu międzynarodowego; pięć między sylabami; siedem między słowami. W zapisie sylaby dzielą dwie spacje.",
                },
                {
                    p: "Kod Morse'a bez odstępów między sylabami jest składany w sylaby litera po literze, tak jak koreańska klawiatura łączy litery wpisywane jedna po drugiej. Słowo ze spółgłoską podwójną może wtedy wyjść inaczej: `-.- . .-- .-- .` może być 아빠 albo 압바. Kod Morse'a z rozdzielonymi sylabami wraca taki, jaki był, bez zgadywania.",
                },
                { h: "Koreański z literami łacińskimi" },
                {
                    p: "Przepisy nie mają sygnału przejścia z liter koreańskich na łacińskie w obrębie jednej wiadomości. Ponieważ ten sam sygnał jest w każdej tabeli inną literą, tekst mieszany nadany bez oznaczenia nie pozwala odbiorcy rozpoznać, gdzie zaczynają się litery łacińskie.",
                },
                {
                    p: "Dlatego narzędzie wstawia `-.-.-` tam, gdzie tekst przechodzi z hangul na litery łacińskie lub z powrotem, a odczytując kod Morse'a, zmienia tabelę tam, gdzie napotka ten sygnał. W ITU-R M.1677-1 jest to sygnał początkowy, nadawany „przed każdą transmisją”, a w załączniku 1 do przepisów „sygnał rozpoczęcia łączności”. Nie jest literą żadnej z tabel, więc nie można go z nią pomylić. Przepisy nie ustanawiają tego oznaczenia: to własny sposób narzędzia.",
                },
                {
                    p: "Cyfry i znaki interpunkcyjne mają w obu tabelach te same sygnały, więc nie wymagają zmiany tabeli. Klawisz „Hangul/łacinka”, dostępny wśród klawiszy, gdy w polu „Zawartość klawiszy” wybrano „Każdy znak osobno” lub „Oba”, wstawia ten sygnał i przełącza klawisze na drugie litery.",
                },
                { h: "Cyfry i znaki interpunkcyjne" },
                {
                    p: "Przy odczycie po koreańsku cyfry i znaki interpunkcyjne są takie jak w standardzie międzynarodowym (ITU-R M.1677-1). Każdy z nich ma pięć lub sześć kropek i kresek, więc żadnego nie można pomylić z literą hangul, która ma ich cztery lub mniej.",
                },
                { h: "Źródła" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Przepisy o eksploatacji stacji radiowych)",
                            by: "Centralny Urząd Zarządzania Radiem, Republika Korei — Korea Law Information Center",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Załącznik 1, „1. Kod Morse'a dla radiotelegrafii”, A. Koreański; „sygnał rozpoczęcia łączności” wśród jego znaków",
                        },
                        {
                            title: "한글 맞춤법 (Ortografia koreańska)",
                            by: "Obwieszczenie Ministerstwa Kultury, Sportu i Turystyki 2017-12 — Narodowy Instytut Języka Koreańskiego",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Art. 4, uwaga 1: litery pisane przez połączenie dwóch lub więcej liter",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, wydanie koreańskie)",
                            by: "International Amateur Radio Union (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Strona 25, przypis tłumacza o odstępie między znakami hangul",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Międzynarodowy Związek Telekomunikacyjny (ITU), październik 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Sygnał początkowy; cyfry i znaki interpunkcyjne",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Japoński",
            summary: "Zasady eksploatacji stacji radiowych, tabela załączona nr 1",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały kany opierają się na japońskich 「無線局運用規則」 (Zasadach eksploatacji stacji radiowych, rozporządzenie Komisji Regulacji Radiowych nr 17 z 1950 r.). Ich art. 12 ustanawia kod Morse'a z tabeli załączonej nr 1 kodem radiotelegrafii Morse'a, a część „1 和文” (tekst japoński) tej tabeli podaje sygnały 48 znaków kany, znaku udźwięcznienia (゛) i znaku półudźwięcznienia (゜), cyfr i pięciu znaków.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Kana także dzieli sygnały z kodem międzynarodowym: `.-` to A w kodzie międzynarodowym i イ po japońsku. Dlatego aby zamienić kod Morse'a z powrotem na tekst, wybierz język odczytu w polu „Język kodu Morse'a”.",
                },
                {
                    p: "Cyfry mają sygnały międzynarodowe. Tabela zapisuje je 一 … 〇; narzędzie nadaje 一 … 〇 i 1 … 0 jednakowo, a odczytuje je jako 1 … 0.",
                },
                { h: "Kana udźwięczniona, mała kana, hiragana" },
                {
                    p: "W tabeli znak udźwięcznienia (゛) i znak półudźwięcznienia (゜) są znakami z własnymi sygnałami. Dlatego narzędzie nadaje ガ jako カ i ゛, パ jako ハ i ゜, a przy odczycie łączy ゛ lub ゜ z poprzedzającym znakiem kany. Również Unicode rozkłada ガ na カ i znak udźwięcznienia (rozkład kanoniczny).",
                },
                { chart: "voiced" },
                {
                    p: "Kana w tabeli to katakana i nie ma w niej małej kany (ッ ャ ュ ョ i podobnych). Narzędzie nadaje hiraganę jako katakanę, a małą kanę jako pełnowymiarową, więc がっこう odczytuje się jako ガツコウ.",
                },
                {
                    p: "Kanji, kropka `。` i nawias otwierający `「` nie występują w tabeli i pojawiają się jako `#`. Kanji trzeba zapisywać kaną, którą się je czyta.",
                },
                { h: "Japoński z literami łacińskimi" },
                {
                    p: "Tabela załączona nr 2 do Zasad podaje wśród skrótów wyłącznie do użytku krajowego ホレ („本文”, tekst) i ラタ („和文通報の終了又は訂正”, koniec wiadomości japońskiej lub poprawka) i mówi, że skrót z kreską nad nim nadaje się jako jeden sygnał. Według art. 29 wiadomość japońska kończy się ラタ.",
                },
                {
                    p: "Dlatego narzędzie wstawia ラタ `...-.` tam, gdzie tekst przechodzi z kany na litery łacińskie, a ホレ `-..---` tam, gdzie wraca, i odczytując kod Morse'a, zmienia tabelę tam, gdzie je napotka. W odróżnieniu od koreańskiego są to sygnały Zasad; używanie ich do zmiany pisma w obrębie tekstu to własny sposób narzędzia. Narzędzie nie dodaje ラタ na końcu wiadomości.",
                },
                {
                    p: "Zasady w pierwotnym brzmieniu z 1950 r. miały własny skrót do przechodzenia między tekstem japońskim a europejskim, ツツ (「和欧文切替符号」). Obowiązujące Zasady już go nie mają, więc narzędzie używa ラタ i ホレ, które w nich są.",
                },
                {
                    p: "Cyfry oraz międzynarodowe znaki interpunkcyjne, których sygnały nie należą do żadnej kany (, : ? ' - @), nie wymagają zmiany tabeli. Znak interpunkcyjny, który dzieli sygnał z kaną lub znakiem, nadaje się po ラタ: międzynarodowa kropka `.-.-.-` to po japońsku 、.",
                },
                {
                    p: "Klawisze „Na łacinkę” i „Na kanę”, dostępne wśród klawiszy, gdy w polu „Zawartość klawiszy” wybrano „Każdy znak osobno” lub „Oba”, wstawiają te sygnały. Klawisze kany ułożone są w kolejności sylabariusza (gojūon).",
                },
                { h: "Czasy trwania" },
                {
                    p: "Uwagi do tabeli załączonej nr 1 ustalają te same długości co standard międzynarodowy: kreska to trzy kropki; odstęp między elementami sygnału to jedna kropka, między sygnałami trzy, między słowami siedem.",
                },
                { h: "Źródła" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Zasady eksploatacji stacji radiowych)",
                            by: "Rozporządzenie Komisji Regulacji Radiowych nr 17 z 1950 r. — e-Gov Law Search, Japonia",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Art. 12; tabela załączona nr 1, „1 和文” i uwagi do niej; tabela załączona nr 2, „2 (2) skróty wyłącznie do użytku krajowego”, ホレ i ラタ; art. 29 ust. 3",
                        },
                        {
                            title: "官報 号外第126号 (Dziennik urzędowy, wydanie nadzwyczajne nr 126, 30 listopada 1950)",
                            by: "Biuro Drukarskie Ministerstwa Finansów — National Diet Library Digital Collections",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "Zasady w ogłoszonym brzmieniu: skrót ツツ, 「和欧文切替符号」, w tabeli załączonej nr 2 (s. 42). Tabela 和文 w tabeli załączonej nr 1 (s. 32–33) jest taka sama jak dzisiejsza",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Unicode Consortium",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, rozłożona na 30AB (カ) 3099 (znak udźwięcznienia)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Chiński (uproszczony)",
            summary: "Numery czterocyfrowe — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Telegram chiński nadaje znaki han jako liczby. Książka kodowa przypisuje każdemu znakowi numer z czterech cyfr, a te cztery cyfry nadaje się zamiast znaku. Nr 142 Regulaminu telegraficznego ITU (Genewa, 1958) pozwala wyrazić tekst telegramu nadawanego z Chin lub do Chin w całości grupami czterech cyfr wziętymi z oficjalnego słownika telegraficznego. Narzędzie zamienia znak han na cztery cyfry jego numeru i nadaje je sygnałami cyfr standardu międzynarodowego (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Numery pochodzą z 标准电码本 (修订本) (人民邮电出版社, 1983). Książka ma w każdej komórce czterocyfrowy numer i jeden znak han. Komórki zawierają formy uproszczone (电 7193, 报 1032), choć niektóre zawierają formę nieuproszczoną, jak 並 (0017). Tabela narzędzia ma 7078 znaków.",
                },
                {
                    p: "Cztery cyfry znaku nadaje się jako osobne słowo, z odstępem międzywyrazowym przed nim i po nim. 电报 to 7193 1032, co w kodzie Morse'a daje dwa słowa `--... .---- ----. ...--` i `.---- ----- ...-- ..---`.",
                },
                { h: "Skąd pochodzą numery" },
                {
                    p: "Numery pochodzą z właściwości kMainlandTelegraph bazy znaków han Unicode (Unihan, Unicode 18.0). Jest to właściwość tymczasowa (Provisional), a nie normatywna część standardu Unicode. Według opisu Unicode (UAX #38) jej wartości pochodzą z tabeli konwersji opublikowanej w 1984 r., a w 2018 r. poprawiono je według tej książki (dokument Unicode L2/18-096). Narzędzie porównało z własną tabelą, komórka po komórce, dwie strony książki odtworzone w tym dokumencie (0000–0099 i 3200–3299) i stwierdziło, że są takie same. Nie porównywało całej książki.",
                },
                { h: "Książka kodowa" },
                {
                    p: "To tabela, której używa narzędzie. Jest zwinięta po tysiąc numerów; po rozwinięciu każda tabela stu numerów to strona książki. Trzy cyfry wiersza i cyfra nad komórką tworzą numer komórki.",
                },
                { codebook: true },
                { h: "Co ustaliło narzędzie" },
                {
                    list: [
                        "Odczyt — słowo złożone z czterech cyfr i niczego więcej jest odczytywane jako znak, który książka ma pod tym numerem, a tam, gdzie książka go nie ma, pozostaje cyframi. Czterocyfrowa liczba wpisana w tekście również jest odczytywana jako znak, jeśli książka ma znak pod tym numerem: żaden z dokumentów, które przeczytało narzędzie, nie ma sygnału odróżniającego liczbę od numeru znaku.",
                        "Spacje obok znaku han — przy odczycie znak han stoi tuż obok tego, co jest przed nim i po nim. Spacja wpisana obok niego nie wraca.",
                        "Litery łacińskie, cyfry i interpunkcja — nadawane sygnałami standardu międzynarodowego. 。 idzie jako kropka, 、 jako przecinek, a 「」 『』 jako cudzysłów (tabela poniżej), i odczytuje się je jako znaki międzynarodowe.",
                        "Znaki, których książka nie ma — znak han bez numeru to `#`. Form uproszczonych i tradycyjnych nie nadaje się jedna zamiast drugiej. Jeśli tekst ma znaki, których ta książka nie ma, a książka języka „繁體中文” odczytuje więcej tekstu, „Język kodu Morse'a” przełącza się na nią.",
                        "Tekst po japońsku lub koreańsku — gdy „Język kodu Morse'a” to japoński lub koreański oraz gdy tekst zawiera kanę lub hangul, znaków han nie nadaje się tymi numerami: są one także znakami tych języków.",
                        "Kody trzyliterowe i skrócone cyfry — książka podaje też dla każdej komórki kod z trzech liter łacińskich, a nr 125–126 Regulaminu telegraficznego ITU (1958) dopuszczały skrócone sygnały cyfr w telegramie złożonym wyłącznie z cyfr. Narzędzie nie używa żadnego z nich: znak han idzie swoim czterocyfrowym numerem, a cyfra sygnałami z tabeli powyżej.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Źródła" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, nr 142 — grupy czterech cyfr w telegramach nadawanych z Chin lub do Chin; art. 16, nr 124–126 — cyfry i skrócone sygnały cyfr",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — numer każdego znaku",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Opis kMainlandTelegraph — właściwość tymczasowa, wywiedziona z tabeli konwersji z 1984 r. (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, dokument Unicode Technical Committee L2/18-096, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "Wartości poprawione według książki oraz obrazy jej stron",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — rekord katalogowy National Diet Library, Japonia",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "Rekord książki — kto ją opracował, wydawca i rok",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Chiński (tradycyjny)",
            summary: "Numery czterocyfrowe — 電碼新編, 1976",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Telegram chiński nadaje znaki han jako liczby. Książka kodowa przypisuje każdemu znakowi numer z czterech cyfr, a te cztery cyfry nadaje się zamiast znaku. Nr 142 Regulaminu telegraficznego ITU (Genewa, 1958) pozwala wyrazić tekst telegramu nadawanego z Chin lub do Chin w całości grupami czterech cyfr wziętymi z oficjalnego słownika telegraficznego. Narzędzie zamienia znak han na cztery cyfry jego numeru i nadaje je sygnałami cyfr standardu międzynarodowego (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Numery pochodzą z 電碼新編 (1976). Tak nazywają tę książkę dokumenty Unicode; narzędziu nie udało się ustalić jej wydawcy. Książka ma w każdej komórce czterocyfrowy numer i jeden znak han. Komórki zawierają formy tradycyjne (電 7193, 報 1032). Tabela narzędzia ma 9026 znaków.",
                },
                {
                    p: "Cztery cyfry znaku nadaje się jako osobne słowo, z odstępem międzywyrazowym przed nim i po nim. 電報 to 7193 1032, co w kodzie Morse'a daje dwa słowa `--... .---- ----. ...--` i `.---- ----- ...-- ..---`.",
                },
                { h: "Skąd pochodzą numery" },
                {
                    p: "Numery pochodzą z właściwości kTaiwanTelegraph bazy znaków han Unicode (Unihan, Unicode 18.0). Jest to właściwość tymczasowa (Provisional), a nie normatywna część standardu Unicode. Według opisu Unicode (UAX #38) jej wartości pochodzą z tabeli konwersji opublikowanej w 1984 r., a w 2018 r. poprawiono je według tej książki (dokument Unicode L2/18-289). Narzędzie porównało z własną tabelą, komórka po komórce, dwie strony książki odtworzone w tym dokumencie (0000–0099 i 3900–3999) i stwierdziło, że są takie same. Nie porównywało całej książki.",
                },
                { h: "Książka kodowa" },
                {
                    p: "To tabela, której używa narzędzie. Jest zwinięta po tysiąc numerów; po rozwinięciu każda tabela stu numerów to strona książki. Trzy cyfry wiersza i cyfra nad komórką tworzą numer komórki.",
                },
                { codebook: true },
                { h: "Co ustaliło narzędzie" },
                {
                    list: [
                        "Odczyt — słowo złożone z czterech cyfr i niczego więcej jest odczytywane jako znak, który książka ma pod tym numerem, a tam, gdzie książka go nie ma, pozostaje cyframi. Czterocyfrowa liczba wpisana w tekście również jest odczytywana jako znak, jeśli książka ma znak pod tym numerem: żaden z dokumentów, które przeczytało narzędzie, nie ma sygnału odróżniającego liczbę od numeru znaku.",
                        "Spacje obok znaku han — przy odczycie znak han stoi tuż obok tego, co jest przed nim i po nim. Spacja wpisana obok niego nie wraca.",
                        "Litery łacińskie, cyfry i interpunkcja — nadawane sygnałami standardu międzynarodowego. 。 idzie jako kropka, 、 jako przecinek, a 「」 『』 jako cudzysłów (tabela poniżej), i odczytuje się je jako znaki międzynarodowe.",
                        "Formy z książki i dzisiejsze — w 61 komórkach forma wydrukowana w książce nie jest tą, którą pisze się dziś (爲 3634, 説 6141, 戸 2073 i inne). Te komórki odczytuje się jako formę dzisiejszą (為, 說, 戶), a formę z książki nadaje się tym samym numerem. Forma dzisiejsza to znak, który tabele konwersji CNS 11643 mają w tej komórce. Komórki 0066 i 2210 zawierają inną formę znaku, który ma własną komórkę (况 0400, 拼 2178): odczytuje się je jako ten znak, który nadaje się jako 0400 i 2178.",
                        "Znaki, których książka nie ma — znak han bez numeru to `#`. Form uproszczonych i tradycyjnych nie nadaje się jedna zamiast drugiej. Jeśli tekst ma znaki, których ta książka nie ma, a książka języka „简体中文” odczytuje więcej tekstu, „Język kodu Morse'a” przełącza się na nią.",
                        "Tekst po japońsku lub koreańsku — gdy „Język kodu Morse'a” to japoński lub koreański oraz gdy tekst zawiera kanę lub hangul, znaków han nie nadaje się tymi numerami: są one także znakami tych języków.",
                        "Kody trzyliterowe i skrócone cyfry — książka podaje też dla każdej komórki kod z trzech liter łacińskich, a nr 125–126 Regulaminu telegraficznego ITU (1958) dopuszczały skrócone sygnały cyfr w telegramie złożonym wyłącznie z cyfr. Narzędzie nie używa żadnego z nich: znak han idzie swoim czterocyfrowym numerem, a cyfra sygnałami z tabeli powyżej.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Źródła" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, nr 142 — grupy czterech cyfr w telegramach nadawanych z Chin lub do Chin; art. 16, nr 124–126 — cyfry i skrócone sygnały cyfr",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — numer każdego znaku",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Opis kTaiwanTelegraph — właściwość tymczasowa, wywiedziona z tabeli konwersji z 1984 r. (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, dokument Unicode Technical Committee L2/18-289, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "Wartości poprawione według książki oraz obrazy jej stron",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Ministerstwo Spraw Cyfrowych), 2026 — otwarte dane na licencji Open Government Data License, wersja 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "Formy pisane dziś w komórkach 0000–7902 — 61 komórek odczytuje się jako te formy",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Rosyjski",
            summary: "Wytyczne lotnictwa cywilnego ZSRR (1974), załącznik 4",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały cyrylicy opierają się na załączniku 4, „Sygnały międzynarodowego kodu Morse'a”, do wytycznych w sprawie międzynarodowej telekomunikacji lotniczej (Методические указания по вопросам международной авиационной электросвязи), które Ministerstwo Lotnictwa Cywilnego ZSRR zatwierdziło w 1973 r. i wydało w 1974 r. Ich tabela zapisuje każdą literę rosyjską obok litery łacińskiej o tym samym sygnale i podaje sygnały 31 liter rosyjskich.",
                },
                {
                    p: "Sygnały rosyjskie zostały zrównane z łacińskimi ukazem cesarskim z 21 czerwca 1856 r. Ukaz zastępował od 1 września tego roku tabelę znaków telegraficznych nową, w której — jak mówi — litery rosyjskie takie same jak łacińskie oznaczono w miarę możności tymi samymi znakami. Trzydzieści liter, które mają zarówno tamta tabela, jak i wytyczne, ma te same sygnały. W tabeli z 1856 r. `..-..` należy do Ѣ i nie ma Э.",
                },
                { chart: "letters" },
                {
                    p: "W obowiązującym prawie Rosji nie znaleźliśmy tabeli sygnałów cyrylicy. Zasady radiosportu rosyjskiego Ministerstwa Sportu (2022) definiują kod Morse'a jako kropki i kreski zgodnie z ITU-R M.1677-1 i pozwalają pisać radiogramy literami łacińskimi lub cyrylicą, ale nie podają tabeli dla cyrylicy. Dlatego litery opierają się na tabeli wytycznych.",
                },
                {
                    p: "Sygnały liter rosyjskich są sygnałami liter łacińskich. `.--` to W w kodzie międzynarodowym i В po rosyjsku. Dlatego przy zamianie kodu Morse'a z powrotem na tekst wybierz język odczytu w polu „Język kodu Morse'a”.",
                },
                { h: "Litery spoza tabeli — Ё i Ъ" },
                {
                    p: "Tabela wytycznych nie ma Ё ani Ъ. Narzędzie nadaje Ё sygnałem Е, a przy odczycie zapisuje Е. To własny wybór narzędzia.",
                },
                {
                    p: "Tabela z 1856 r. również nie ma Ъ. Podręcznik radzieckiej marynarki wojennej z wydawnictwa sił zbrojnych, „Наблюдение и связь на военном корабле” (obserwacja i łączność na okręcie wojennym, 1949), oraz podręcznik TM 11-459 Departamentu Wojny USA (1943) zapisują Ъ jako `.--.-.` w swoich tabelach rosyjskiego kodu Morse'a, a narzędzie idzie za nimi. Ten sygnał to w kodzie międzynarodowym @, więc po rosyjsku @ nadaje się po zmianie tabeli.",
                },
                { h: "Cyfry i interpunkcja" },
                {
                    p: "Cyfry są międzynarodowe. Tabela wytycznych zapisuje kropkę jako `......`, przecinek jako `.-.-.-`, wykrzyknik jako `--..--`, nawiasy jako `-.--.-`, a średnik jako `-.-.-.` i oznacza te pięć jako „używane tylko w ZSRR”. Ten przecinek to międzynarodowa kropka, a ten wykrzyknik — międzynarodowy przecinek.",
                },
                {
                    p: "Narzędzie nadaje interpunkcję tak, jak ma ją standard międzynarodowy (ITU-R M.1677-1), bo dzisiejsze zasady radiosportu definiują kod Morse'a przez ten standard. Dlatego `.-.-.-` także po rosyjsku jest kropką.",
                },
                { h: "Rosyjski z literami łacińskimi" },
                {
                    p: "Żaden z dokumentów, które przeczytaliśmy, nie ma sygnału przejścia między literami rosyjskimi a łacińskimi w obrębie jednej wiadomości. Narzędzie postępuje jak w przypadku koreańskiego: wstawia `-.-.-` tam, gdzie tekst przechodzi między cyrylicą a literami łacińskimi, a odczytując kod Morse'a, zmienia tabelę przy tym sygnale. Jest to sygnał początkowy standardu międzynarodowego i nie jest literą żadnej z tabel. To własny sposób narzędzia. Cyfry i interpunkcja nie wymagają zmiany tabeli.",
                },
                {
                    p: "Klawisze „Na łacinkę” i „Na cyrylicę”, dostępne wśród klawiszy, gdy w polu „Zawartość klawiszy” wybrano „Każdy znak osobno” lub „Oba”, wstawiają ten sygnał. Klawisze liter rosyjskich ułożone są jak na rosyjskiej klawiaturze (ЙЦУКЕН).",
                },
                { h: "Czasy trwania" },
                {
                    p: "Przepis 18.1.2.4 zasad radiosportu ustala te same długości co standard międzynarodowy: kropki i kreski mają się do siebie jak 1 do 3; odstęp wewnątrz sygnału to jedna kropka, między sygnałami trzy, między słowami siedem.",
                },
                { h: "Źródła" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Ministerstwo Lotnictwa Cywilnego ZSRR, 1974 — skan w Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Załącznik 4, „Сигналы международного кода Морзе” (s. 94) — 31 liter rosyjskich i interpunkcja „używana tylko w ZSRR”",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Pełny zbiór praw Imperium Rosyjskiego, seria druga, t. 31, cz. 1)",
                            by: "Imperium Rosyjskie, 1856 — biblioteka elektroniczna Państwowej Publicznej Biblioteki Historycznej Rosji",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "Nr 30631 z 21 czerwca 1856 r., „О введении в Русской телеграфной азбуке единообразных знаков с иностранною” (s. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (ten sam tom, cz. 2)",
                            by: "Imperium Rosyjskie, 1856 — biblioteka elektroniczna Państwowej Publicznej Biblioteki Historycznej Rosji",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "Tabela do nr 30631, „Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук” (s. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Zasady radiosportu)",
                            by: "Rozporządzenie Ministerstwa Sportu Rosji nr 230 z 28 marca 2022 r.",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, definicja kodu Morse'a; 18.1.2.4, czasy trwania; 18.2.4.29, radiogramy cyrylicą",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Departament Wojny USA, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Załącznik VII, 2 „Russian Morse characters” (s. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (wyd. 3)",
                            by: "S. N. Archipow — Wydawnictwo Wojskowe Ministerstwa Sił Zbrojnych ZSRR, 1949 — skan w Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Załącznik II, „Азбука Морзе” (s. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Arabski",
            summary: "Podręcznik TM 11-459 Departamentu Wojny USA (1943)",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "W prawie, przepisach i standardach państw arabskich ani w dokumentach Międzynarodowego Związku Telekomunikacyjnego (ITU) nie znaleźliśmy tabeli arabskiego kodu Morse'a. ITU-R M.1677-1 ma tylko litery łacińskie, także w wydaniu arabskim. Dlatego sygnały arabskie opierają się na załączniku VII, 3 „Arabic Morse characters”, podręcznika TM 11-459, „Instructions for Learning International Morse Characters”, wydanego przez Departament Wojny USA w 1943 r.",
                },
                {
                    p: "Ta tabela to ten sam rysunek, aż po kształty ręcznie rysowanych liter, co tabela w artykule W. H. Worrella „The Arabic Telegraphic Alphabet” w QST, czasopiśmie American Radio Relay League (ARRL), ze stycznia 1943 r. — dwa wydruki jednej tabeli, a nie dwie tabele potwierdzające się nawzajem. Artykuł mówi, że tabela pochodzi od telegrafisty urzędu telegraficznego w Górnym Egipcie, wiosną 1936 r. Nie jest to tabela sprawdzona z dokumentem państwa arabskiego.",
                },
                {
                    p: "Poza tą tabelą artykuł językoznawcy A. N. Tuckera w czasopiśmie Bantu Studies z marca 1936 r. podaje sygnały ośmiu liter — ا ء ي خ ط ث ص ض — jako przykład „systemu nadawania po arabsku w Egipcie i Sudanie”. Wszystkie osiem są takie same jak w tej tabeli. To artykuł w czasopiśmie naukowym, a nie przepis ani podręcznik.",
                },
                { chart: "letters" },
                {
                    p: "Tabela podaje sygnały 28 liter arabskich i hamzy ء. Wszystkie poza ز `---.`, ش `----` i ع `.-.-` dzielą sygnały z literami międzynarodowymi. `.-` to A w kodzie międzynarodowym i ا po arabsku. Dlatego przy zamianie kodu Morse'a z powrotem na tekst wybierz język odczytu w polu „Język kodu Morse'a”.",
                },
                { p: "Tabela drukuje literę dla y, ī jako ى. Narzędzie zapisuje ją jako ي." },
                {
                    p: "W komórce `...-` oba wydruki rysują literę jako ص, bez kropki, z ḍ literami łacińskimi obok. QST poprawiło to w marcu 1943 r.: litera powinna mieć nad sobą kropkę, zgubioną gdzieś w drodze do drukarni. Podręcznik drukuje tę kropkę nad d obok litery, a nie nad literą arabską. Dlatego narzędzie zapisuje tę komórkę jako ض — tak jak artykuł Tuckera dla `...-`.",
                },
                { h: "Litery spoza tabeli" },
                {
                    p: "Tabela nie ma ة, liter z hamzą (أ إ آ ؤ ئ) ani końcowego ى. Narzędzie nadaje każdą z nich jako literę, na której jest zapisana: ة jako ه, أ إ آ jako ا, ؤ jako و, ئ i ى jako ي. Przy odczycie zapisuje się tę literę. To własny wybór narzędzia.",
                },
                { chart: "sentAs" },
                {
                    p: "Krótkich znaków samogłoskowych (ـَ ـُ ـِ i podobnych) ani znaku przedłużenia ـ się nie nadaje. Artykuł w QST mówi, że krótkie samogłoski, choć potrzebne do sensu, są pomijane, bo czytelnik znający język uzupełnia je z kontekstu.",
                },
                { h: "Cyfry i interpunkcja" },
                {
                    p: "Żaden z dokumentów nie obejmuje cyfr ani interpunkcji. Narzędzie nadaje je tak, jak ma je standard międzynarodowy (ITU-R M.1677-1). Cyfry arabsko-indyjskie (٠ … ٩) nadaje się sygnałami 0 … 9 i odczytuje jako 0 … 9. Arabski przecinek ، i znak zapytania ؟ nadaje się jako międzynarodowy przecinek i znak zapytania, a odczytuje jako , i ?. ؛, którego kod międzynarodowy nie ma, pojawia się jako `#`. To własny wybór narzędzia.",
                },
                { chart: "figures" },
                { h: "Arabski z literami łacińskimi" },
                {
                    p: "Żaden z dokumentów nie ma sygnału przejścia między literami arabskimi a łacińskimi w obrębie jednej wiadomości. Artykuł w QST mówi, że telegramy po arabsku nadaje się kodem arabskim, a telegramy w językach europejskich kodem międzynarodowym: jeden kod na telegram.",
                },
                {
                    p: "Narzędzie postępuje jak w przypadku koreańskiego i rosyjskiego: wstawia `-.-.-` tam, gdzie tekst przechodzi między literami arabskimi a łacińskimi, a odczytując kod Morse'a, zmienia tabelę przy tym sygnale. Jest to sygnał początkowy standardu międzynarodowego i nie jest literą żadnej z tabel. To własny sposób narzędzia. Cyfry i interpunkcja nie wymagają zmiany tabeli.",
                },
                {
                    p: "Klawisze „Na łacinkę” i „Na pismo arabskie”, dostępne wśród klawiszy, gdy w polu „Zawartość klawiszy” wybrano „Każdy znak osobno” lub „Oba”, wstawiają ten sygnał. Klawisze liter arabskich ułożone są jak na arabskiej klawiaturze.",
                },
                { h: "Czasy trwania" },
                {
                    p: "Żaden z dokumentów nie ustala osobnych długości dla arabskiego. Narzędzie używa długości ze standardu międzynarodowego.",
                },
                { h: "Źródła" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Departament Wojny USA, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Załącznik VII, 3 „Arabic Morse characters” (s. 72)",
                        },
                        {
                            title: "QST, styczeń 1943",
                            by: "American Radio Relay League (ARRL) — skan w Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, „The Arabic Telegraphic Alphabet” (s. 34), oraz notka o autorze na s. 16 — skąd pochodzi tabela, krótkie samogłoski, telegramy po arabsku i w językach europejskich",
                        },
                        {
                            title: "QST, marzec 1943",
                            by: "American Radio Relay League (ARRL) — skan w Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "„Feed Back” (s. 90) — brakująca kropka nad literą dla ḍ w tabeli ze stycznia",
                        },
                        {
                            title: "Bantu Studies, t. 10, nr 1 (marzec 1936)",
                            by: "A. N. Tucker, „African Alphabets and the Telegraph Problem” — artykuł w czasopiśmie naukowym, skan w Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "s. 67–68 — osiem liter systemu nadawania po arabsku w Egipcie i Sudanie",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Międzynarodowy Związek Telekomunikacyjny (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Tylko litery łacińskie, cyfry i interpunkcja, także w wydaniu arabskim",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Tajski",
            summary: "Królewska Marynarka Wojenna Tajlandii, podręcznik procedur łączności marynarki (2012)",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "W prawie Tajlandii ani w dokumentach jej regulatora telekomunikacji (NBTC) nie znaleźliśmy tabeli tajskiego kodu Morse'a. Dlatego sygnały tajskie opierają się na punkcie 203.2, „สัญญาณมอร์สไทย” (tajski kod Morse'a), podręcznika „หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี” (procedury łączności marynarki), wydanego w 2012 r. przez Departament Łączności i Technologii Informacyjnej Królewskiej Marynarki Wojennej Tajlandii. Departament pisze, że tajski kod Morse'a jest w oficjalnym użyciu od 1 listopada 1912 r. Nie znaleźliśmy tabeli opublikowanej wtedy po raz pierwszy.",
                },
                {
                    p: "Ta sama tabela jest wydrukowana w podręczniku Dyrekcji Łączności i Elektroniki Królewskich Sił Powietrznych Tajlandii, „ตำราวิชาปฏิบัติการสื่อสาร” (praktyka łączności, 2024), oraz w tomie 7 „สารานุกรมไทยสำหรับเยาวชนฯ”, tajskiej encyklopedii dla młodzieży sporządzonej z królewskiego polecenia. Wszystkie trzy zgadzają się co do każdej spółgłoski i samogłoski. Różnią się w kilku komórkach znaków tonów i znaków. Narzędzie trzyma się podręcznika marynarki, a w komórce, w której dwa pozostałe drukują zgodnie coś innego, idzie za nimi. Każdą taką komórkę opisano poniżej.",
                },
                { chart: "consonants" },
                {
                    p: "Tabela umieszcza spółgłoski o tym samym brzmieniu, jak ค i ฆ, w jednej komórce z jednym sygnałem: ค ฆ to `-.-`, ส ศ ษ to `...`. Przy odczycie zapisuje się pierwszą literę komórki: ฆ wraca jako ค, ศ i ษ jako ส. Zapisywanie pierwszej litery to własny wybór narzędzia.",
                },
                {
                    p: "Wiele sygnałów tajskich to także sygnały liter międzynarodowych. `--.` to G w kodzie międzynarodowym i ก po tajsku. Dlatego przy zamianie kodu Morse'a z powrotem na tekst wybierz język odczytu w polu „Język kodu Morse'a”.",
                },
                { h: "Samogłoski, znaki tonów i znaki" },
                {
                    p: "Tabela podaje też sygnał dla każdego znaku samogłoski, znaku tonu i innego znaku. Nie mówi, w jakiej kolejności nadaje się znaki jednej sylaby. Narzędzie nadaje je w kolejności pisania: ที่ jako ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ i ไ dzielą komórkę i `.-..-`. Przy odczycie zapisuje się ใ." },
                { chart: "tones" },
                {
                    p: "Tabela daje ั้ (ไม้ทั้ง, dwa znaki z ทั้ง) własny sygnał, `.---.`, więc narzędzie nadaje ั, po którym następuje ้, jako ten jeden sygnał. Podręcznik sił powietrznych drukuje tę komórkę jako `.----`, co jest jego własną cyfrą 1. Tabela encyklopedii zgadza się z podręcznikiem marynarki.",
                },
                {
                    p: "Podręcznik marynarki daje ็ (ไม้ไต่คู้) sygnał แ, `.-.-`. Podręcznik sił powietrznych daje mu `---..`, a uwaga pod tabelą encyklopedii mówi, że ไม้ตรี używa cyfry 7, a ไม้ไต่คู้ cyfry 8; `---..` to sygnał cyfry 8. Podręcznik marynarki ma też w tabeli międzynarodowej tego samego punktu błędnie wydrukowane F jako `-.` i U jako `--.-`. Dlatego narzędzie także tę komórkę uznaje za błąd druku i nadaje ็ jako `---..`.",
                },
                {
                    p: "๊ ma `--...`, sygnał cyfry 7, a ็ ma `---..`, sygnał cyfry 8. ๊ występuje tylko bezpośrednio po spółgłosce lub po znaku samogłoski nad nią lub pod nią, a ็ tylko bezpośrednio po spółgłosce. Narzędzie odczytuje w takim miejscu `--...` jako ๊, a `---..` jako ็, a w każdym innym miejscu jako 7 i 8. Cyfrę 7 lub 8 w takim miejscu nadaje się po przejściu na litery łacińskie. Takie ich rozróżnianie to własny wybór narzędzia.",
                },
                { chart: "signs" },
                {
                    p: "ฯลฯ również ma własny sygnał i nadaje się go jako jeden. Podręcznik marynarki daje ๆ `-.---`, a ฯลฯ `---.-`; podręcznik sił powietrznych ma je odwrotnie. Tabela encyklopedii daje ๆ `---.-`, tak jak podręcznik sił powietrznych, więc narzędzie nadaje ๆ jako `---.-`, a ฯลฯ jako `-.---`. Cudzysłów jest znakiem tabeli, z tym samym sygnałem co międzynarodowy.",
                },
                { h: "Litery spoza tabeli" },
                {
                    p: "Tabeli brakuje ฃ i ฅ, których już się nie pisze, oraz ๅ z ฤๅ. Narzędzie nadaje je jako litery o tym samym brzmieniu: ฃ jako ข, ฅ jako ค, ๅ jako า. To własny wybór narzędzia.",
                },
                { chart: "sentAs" },
                {
                    p: "Tabela umieszcza ฤ, ฤา, ฦ i ฦา w jednej komórce z jednym sygnałem, `.-.--`. Nadane jako ten jeden sygnał, ฤา wróciłoby jako ฤ, więc narzędzie nadaje ฤา jako ฤ i า. ฦ wraca jako ฤ. Znaki do zapisu pali i sanskrytu, jak ฺ i ํ, oraz ฿ nie występują w tabeli i pojawiają się jako `#`.",
                },
                { h: "Cyfry i interpunkcja" },
                {
                    p: "Podręcznik mówi, że cyfry są międzynarodowe (2.5). Cyfry tajskie (๐ … ๙) nadaje się sygnałami 0 … 9 i odczytuje jako 0 … 9. To własny wybór narzędzia.",
                },
                { chart: "figures" },
                {
                    p: "Pozostała interpunkcja jest taka jak w standardzie międzynarodowym (ITU-R M.1677-1). / ( = +, których sygnały należą do liter lub znaków tajskich, nadaje się po przejściu na litery łacińskie.",
                },
                { h: "Tajski z literami łacińskimi" },
                {
                    p: "Punkt 2.7 podręcznika, „nadawanie wiadomości w językach mieszanych”, każe nadawać „EG EG” przed tekstem literami łacińskimi i „ท ท” przed tekstem po tajsku, a przed pierwszą literą wiadomości zaczynającej się po tajsku nie nadawać „ท ท”. Narzędzie używa tych sygnałów: wstawia je tam, gdzie tekst przechodzi między literami tajskimi a łacińskimi, a odczytując kod Morse'a, zmienia przy nich tabelę. „EG EG” odczytuje się jako sygnał tylko podczas odczytu po tajsku, a „ท ท” tylko podczas odczytu kodem międzynarodowym; po drugiej stronie są to litery. Cyfry oraz interpunkcja, której sygnałów nie ma żadna litera tajska, nie wymagają zmiany tabeli.",
                },
                {
                    p: "Podręcznik ogranicza to do tekstów wiadomości i do łączności samej Królewskiej Marynarki Wojennej Tajlandii. Używanie tego do każdego tekstu to własny wybór narzędzia. Podręcznik nie ustala odstępu między dwiema grupami „EG EG” czy „ท ท”; narzędzie nadaje je w odstępie międzyliterowym: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "Klawisze „Na łacinkę” i „Na pismo tajskie”, dostępne wśród klawiszy, gdy w polu „Zawartość klawiszy” wybrano „Każdy znak osobno” lub „Oba”, wstawiają te sygnały. Klawisze tajskie mają spółgłoski w kolejności ก … ฮ, a pod nimi znaki samogłosek, znaki tonów i znaki: tajska klawiatura rozrzuca spółgłoski na dwie warstwy.",
                },
                { h: "Czasy trwania i odstępy" },
                {
                    p: "Podręcznik mówi, że nie ustala długości i odstępów tajskiego kodu Morse'a (2.8.1). Narzędzie używa tych ze standardu międzynarodowego.",
                },
                {
                    p: "Tam, gdzie trzeba oddzielić słowa lub zdania, podręcznik każe nadawać znak odstępu `.--.--` (2.8.2). Narzędzie nadaje spację między słowami tajskimi jako ten znak, a odczytując kod Morse'a, odczytuje jako spację zarówno ten znak, jak i odstęp międzywyrazowy. Klawisz ␣, dostępny wśród klawiszy, gdy w polu „Zawartość klawiszy” wybrano „Każdy znak osobno” lub „Oba”, wstawia ten znak.",
                },
                {
                    p: "Podręcznik sił powietrznych drukuje znak odstępu jako `.-..--`, o jeden element różny od znaku marynarki. Nie znaleźliśmy trzeciego dokumentu, który rozstrzygnąłby, który jest poprawny. Narzędzie nadaje znak marynarki, a odczytując kod Morse'a, oba odczytuje jako spację.",
                },
                { h: "Źródła" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Królewska Marynarka Wojenna Tajlandii, Departament Łączności i Technologii Informacyjnej Marynarki, 2012 — strona Fleet Training Command marynarki",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 „สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (s. 39–42): tabela, cyfry, wiadomości mieszane, czasy trwania, znak odstępu",
                        },
                        {
                            title: "ยุคแรก (Pierwsza epoka)",
                            by: "Królewska Marynarka Wojenna Tajlandii, Departament Łączności i Technologii Informacyjnej Marynarki",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Tajski kod Morse'a w oficjalnym użyciu od 1 listopada 1912 r. (B.E. 2455)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Królewskie Siły Powietrzne Tajlandii, Dyrekcja Łączności i Elektroniki, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "„ประมวลสัญญาณมอร์สไทย” (s. 27–29): sygnały ็, ั้, ๆ, ฯลฯ i znaku odstępu",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Fundacja Tajskiej Encyklopedii dla Młodzieży — encyklopedia sporządzona z królewskiego polecenia, a nie przepis ani podręcznik",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "„โทรคมนาคม (ภาคแรก)”, s. 269: tabela „รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455” i uwaga do niej — sygnały ั้ i ๆ oraz ไม้ไต่คู้ jako cyfra 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Międzynarodowy Związek Telekomunikacyjny (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Cyfry i interpunkcja",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Hiszpański",
            summary: "Regulamin telegraficzny ITU (1958), nr 131",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały liter hiszpańskich, których brakuje w standardzie międzynarodowym (ITU-R M.1677-1) — Á, Ñ, Ü i CH — opierają się na nr 131 Regulaminu telegraficznego Międzynarodowego Związku Telekomunikacyjnego (ITU) (Genewa, 1958). É i pozostałe litery, cyfry, interpunkcja i czasy trwania są takie jak w standardzie międzynarodowym. W prawie Hiszpanii nie znaleźliśmy tabeli liter alfabetu Morse'a.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Spośród nich narzędzie umieszcza w tabeli hiszpańskiej litery hiszpańskie Á, Ñ, Ü i CH. Nr 131 daje á i å jeden sygnał; odczytany po hiszpańsku `.--.-` to Á.",
                },
                CH,
                { h: "Litery spoza tabeli" },
                {
                    p: "Í, Ó i Ú nie mają sygnału; nadaje się je jako I, O i U, bez znaków diakrytycznych, i tak się je odczytuje.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ i ¡ nie są nadawane: nie ma ich żadna tabela, a ? lub ! na końcu zdania mówi to samo. To własny wybór narzędzia. Sam znak !, którego standard międzynarodowy nie ma, pojawia się jako `#` w polu kodu Morse'a.",
                },
                { h: "Źródła" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Francuski",
            summary: "Ministerstwo Spraw Wojskowych, instrukcja o alfabecie Morse'a (1928), alfabet francuski",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały liter francuskich, których brakuje w standardzie międzynarodowym (ITU-R M.1677-1), À i Ç, opierają się na § 6 instrukcji „Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a” (Łącz. 59), wydanej w 1928 r. przez polskie Ministerstwo Spraw Wojskowych. Jej tabela zestawia obok siebie alfabety polski, francuski, niemiecki i rosyjski; kolumna „Alfabet francuski” ma à i â `.--.-`, ç `-.-..`, ch `----` oraz é, è i ê `..-..`.",
                },
                {
                    p: "Nie znaleźliśmy dokumentu państwa francuskiego, który podawałby sygnały À i Ç, więc narzędzie korzysta z dokumentu innego rządu. Dwa podręczniki francuskiego wydawnictwa wojskowego Charles-Lavauzelle podają te same sygnały: „Manuel du gradé du génie” (1931) ma ç `-.-..` oraz, w jednym wierszu, é è ê `..-..`; „Manuel du personnel des transmissions des corps de troupe” kapitanów Roberta i Daina (1935) ma à `.--.-`, ç `-.-..` i é `..-..`. Żaden z nich nie został wydany przez francuskie Ministerstwo Wojny. Nie znaleźliśmy regulaminów sygnałowych armii francuskiej, które dałoby się przeczytać.",
                },
                {
                    p: "Są to sygnały, których armia francuska używała między dwiema wojnami światowymi, a nie tabela sprawdzona z obowiązującym przepisem. Przepisy dotyczące telegramów ich nie mają: tabele liter międzynarodowych regulaminów telegraficznych (1928, 1958) nie mają à ani ç.",
                },
                { chart: "letters" },
                {
                    p: "Instrukcja umieszcza à i â w jednej komórce, a é, è i ê w jednej. Narzędzie nadaje Â sygnałem À, a È i Ê sygnałem É, i odczytuje je jako pierwszą literę komórki, À i É: TRÈS wraca jako TRÉS. Odczytywanie pierwszej litery to własny wybór narzędzia.",
                },
                {
                    p: "Ü `..--` nie występuje we francuskiej kolumnie instrukcji. Jest to jedna z liter, których nr 131 Regulaminu telegraficznego ITU (Genewa, 1958) pozwala używać „w stosunkach między krajami, które je przyjmują”, i mają ją oba podręczniki francuskie. Francuski ją zapisuje, więc jest w tabeli. ä i ö z podręczników nie są literami francuskimi i zostały pominięte.",
                },
                {
                    p: "Sygnał À, `.--.-`, to sygnał opcjonalnych liter ITU Á i Å, a sygnał Ç, `-.-..`, to sygnał polskiego Ć. Dlatego przy zamianie kodu Morse'a z powrotem na tekst wybierz język odczytu w polu „Język kodu Morse'a”. Cyfry, interpunkcja i czasy trwania są takie jak w standardzie międzynarodowym (ITU-R M.1677-1). Część interpunkcji z podręczników nie jest dzisiejszym standardem — kropka to `......` — i nie jest używana.",
                },
                CH,
                { h: "Litery spoza tabeli" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û i Ÿ nie mają sygnału; nadaje się je bez znaków diakrytycznych, a Œ jako OE, i tak się je odczytuje.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Źródła" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Ministerstwo Spraw Wojskowych, Warszawa, 1928 — zatwierdzona do użytku służbowego przez II wiceministra, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 „Znaki Morse'a wg. kolejności alfabetycznej” (s. 6–7) — kolumna „Alfabet francuski”",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — podręcznik francuskiego wydawnictwa wojskowego, skan w Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "„Suppléments. I. Signaux Morse. 1° Alphabet Morse” (s. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert i Capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — podręcznik francuskiego wydawnictwa wojskowego, skan w Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "„1re partie. Étude du Morse. 4° Lettres avec accent ou signe” (s. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Portugalski",
            summary: "Regulamin telegraficzny ITU (1958), nr 131",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnał litery portugalskiej, której brakuje w standardzie międzynarodowym (ITU-R M.1677-1), Á, opiera się na nr 131 Regulaminu telegraficznego ITU (Genewa, 1958). Portugalia opublikowała ten regulamin po portugalsku dekretem nr 43:367 z 1960 r., z tą samą tabelą w jego nr 131. É i pozostałe litery, cyfry, interpunkcja i czasy trwania są takie jak w standardzie międzynarodowym.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Spośród nich narzędzie umieszcza w tabeli portugalskiej literę portugalską Á. Nr 131 daje á i å jeden sygnał; odczytany po portugalsku `.--.-` to Á.",
                },
                { h: "Litery spoza tabeli" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ i Ú nie mają sygnału; nadaje się je bez znaków diakrytycznych i tak się je odczytuje. W prawie obowiązującym w Portugalii ani w Brazylii nie znaleźliśmy dla nich sygnałów.",
                },
                { chart: "sentAs" },
                {
                    p: "Brazylijski regulamin telegraficzny z 1901 r. (dekret nr 4.053, art. 138) podawał pod literami kodu międzynarodowego jeszcze dwie „w służbie krajowej”: ç `-.-..` i ão `..-.-`. Późniejsze regulaminy ich nie mają. Regulamin usług pocztowych i telekomunikacyjnych z 1951 r. (dekret nr 29.151, art. 161; uchylony w 1979 r.) wymienia litery telegramu jako A do Z i każe pomijać akcenty liter tam, gdzie aparat nie może ich odtworzyć. Portugalski regulamin telegraficzny z 1922 r. (dekret nr 8:069, art. 195) dopuszcza tylko sygnały zatwierdzone dla służby międzynarodowej, bez ich zastępowania czy zmieniania. Dlatego narzędzie pomija sygnały z 1901 r. i nadaje Ç jako C, a Ã jako A.",
                },
                PLAIN,
                { h: "Źródła" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Portugalskie Ministerstwo Komunikacji, Diário do Governo, 30 listopada 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "Nr 131 (s. 2628) — litery i sygnały między krajami, które je przyjmują",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Dekret prezydenta Brazylii — portal legislacyjny Senatu Federalnego. Tabelę odczytano ze skanu „Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901”, cz. II, s. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Art. 138 — sygnały aparatu Morse'a; „No serviço interior tem mais”, ç i ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Portugalskie Ministerstwo Handlu i Komunikacji, Diário do Govêrno, seria I, nr 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Art. 195 (s. 280) — tylko sygnały zatwierdzone dla służby międzynarodowej, bez zastępowania czy zmieniania",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Niemiecki",
            summary: "Regulamin telegraficzny ITU (1958), nr 131",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały liter niemieckich, których brakuje w standardzie międzynarodowym (ITU-R M.1677-1) — Ä, Ö, Ü i CH — opierają się na nr 131 Regulaminu telegraficznego ITU (Genewa, 1958). Pozostałe litery, cyfry, interpunkcja i czasy trwania są takie jak w standardzie międzynarodowym. W prawie Niemiec nie znaleźliśmy tabeli liter alfabetu Morse'a.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Spośród nich narzędzie umieszcza w tabeli niemieckiej litery niemieckie Ä, Ö, Ü i CH. Æ i Ø nadaje się sygnałami Ä i Ö, które daje im nr 131, i odczytuje jako Ä i Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Żaden z przeczytanych przez nas dokumentów o kodzie Morse'a nie ma sygnału dla ß. Urzędowe zasady pisowni niemieckiej („Amtliches Regelwerk der deutschen Rechtschreibung”, 2024), § 25 E2, mówią: gdy ß nie jest dostępne, pisze się ss. Narzędzie się tego trzyma: nadaje ß jako dwa s i odczytuje jako SS. To, że SS można pisać wielkimi literami, mówi E3 tych samych zasad.",
                },
                { chart: "sentAs" },
                { h: "Litery spoza tabeli" },
                {
                    p: "Litery ze znakami diakrytycznymi, których brakuje w tabeli niemieckiej, jak Á i Ñ, nadaje się bez znaków diakrytycznych.",
                },
                PLAIN,
                { h: "Źródła" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Rada Pisowni Niemieckiej (Rat für deutsche Rechtschreibung) — egzemplarz Ministerstwa Edukacji Dolnej Saksonii",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss, gdy ß nie jest dostępne; E3, SS wielkimi literami",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Polski",
            summary: "Ministerstwo Poczt i Telegrafów, zarządzenie z 1919 r.",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały polskich liter Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż i Ź opierają się na zarządzeniu Ministerstwa Poczt i Telegrafów z 12 września 1919 r. „Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a” (L. 22515/265/VIII). Stwierdzając, że w alfabecie Morse'a międzynarodowych przepisów telegraficznych brakuje tych dziewięciu polskich liter, co przekręcało słowa telegramów, zarządzenie kazało używać ich sygnałów w telegramach krajowych. Polskie telegramy za granicę nadal miały być nadawane alfabetem międzynarodowym.",
                },
                { chart: "letters" },
                {
                    p: "Podręcznik telegrafii W. Jasińskiego, wydany przez Dyrekcję Poczt i Telegrafów w Warszawie około 1929 r., przytacza zarządzenie i drukuje „Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)”: litery międzynarodowe, te dziewięć oraz CH i Ü, przy czym Ą i Ä, Ę i É, Ó i Ö zapisano w jednym miejscu. Polska tabela narzędzia trzyma się tych 37: Ä, É i Ö nadaje się sygnałami Ą, Ę i Ó i odczytuje jako Ą, Ę i Ó.",
                },
                {
                    p: "Sygnały Ą, Ń i Ó to sygnały opcjonalnych liter ITU Ä, Ñ i Ö, a sygnał Ę to sygnał międzynarodowego É. Ć, Ł, Ś, Ż i Ź mają sygnały, których nie ma żadna inna tabela. Dlatego przy zamianie kodu Morse'a z powrotem na tekst wybierz język odczytu w polu „Język kodu Morse'a”. Cyfry, interpunkcja i czasy trwania są takie jak w standardzie międzynarodowym (ITU-R M.1677-1).",
                },
                CH,
                { h: "Litery spoza tabeli" },
                {
                    p: "Każda polska litera ma sygnał. Litery innych języków ze znakami diakrytycznymi, których brakuje w tabeli polskiej, jak Á i Ñ, nadaje się bez znaków diakrytycznych.",
                },
                PLAIN,
                { h: "Źródła" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Ministerstwo Poczt i Telegrafów, 12 września 1919 r. — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 nr 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Poz. 4 (s. 7) — sygnały dziewięciu liter, dla ruchu krajowego",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Dyrekcja Poczt i Telegrafów w Warszawie, ok. 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "s. 7, zarządzenie z 1919 r.; s. 9, „Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)”",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Niderlandzki",
            summary: "Regulamin telegraficzny ITU (1958), nr 131",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały liter niderlandzkich, których brakuje w standardzie międzynarodowym (ITU-R M.1677-1) — Ä, Ö i Ü — opierają się na nr 131 Regulaminu telegraficznego ITU (Genewa, 1958). Niderlandy opublikowały ten regulamin w oryginale francuskim i w przekładzie niderlandzkim w swoim zbiorze traktatów (Tractatenblad) 1959 nr 190, z tą samą tabelą w nr 131. É i pozostałe litery, cyfry, interpunkcja i czasy trwania są takie jak w standardzie międzynarodowym.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Spośród nich narzędzie umieszcza w tabeli niderlandzkiej Ä, Ö i Ü. Æ i Ø nadaje się sygnałami Ä i Ö, które daje im nr 131, i odczytuje jako Ä i Ö.",
                },
                { h: "Litery spoza tabeli" },
                {
                    p: "Ë i Ï nie mają sygnału; nadaje się je jako E i I, bez znaków diakrytycznych, i tak się je odczytuje. Tak samo inne litery z akcentem, jak È i Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Źródła" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Królestwo Niderlandów, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "Nr 131 (s. 211) — oryginał francuski i przekład niderlandzki",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Szwedzki",
            summary: "Regulamin telegraficzny ITU (1958), nr 131",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały szwedzkich liter Å, Ä i Ö opierają się na nr 131 Regulaminu telegraficznego ITU (Genewa, 1958). É i pozostałe litery, cyfry, interpunkcja i czasy trwania są takie jak w standardzie międzynarodowym (ITU-R M.1677-1). W prawie Szwecji nie znaleźliśmy tabeli liter alfabetu Morse'a.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Spośród nich narzędzie umieszcza w tabeli szwedzkiej Å, Ä i Ö. Nr 131 daje á i å jeden sygnał; odczytany po szwedzku `.--.-` to Å. Æ i Ø nadaje się sygnałami Ä i Ö, które daje im nr 131, i odczytuje jako Ä i Ö.",
                },
                { h: "Litery spoza tabeli" },
                {
                    p: "Każda szwedzka litera ma sygnał. Litery ze znakami diakrytycznymi, których brakuje w tabeli szwedzkiej, jak Á i Ü, nadaje się bez znaków diakrytycznych.",
                },
                PLAIN,
                { h: "Źródła" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Turecki",
            summary: "Regulamin telegraficzny ITU (1958), nr 131; moduł Ministerstwa Edukacji Narodowej Türkiye (2012)",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Sygnały tureckich liter Ö i Ü opierają się na nr 131 Regulaminu telegraficznego ITU (Genewa, 1958). Türkiye opublikowała ten regulamin w swoim dzienniku urzędowym (Resmî Gazete) nr 12163 z 29 listopada 1965 r., po turecku obok tekstu francuskiego, z tą samą tabelą w jego nr 131. Pozostałe litery, cyfry, interpunkcja i czasy trwania są takie jak w standardzie międzynarodowym (ITU-R M.1677-1).",
                },
                {
                    p: "Sygnał Ş, `----`, opiera się na „Mors Kodlu Haberleşme” (łączność kodem Morse'a, 2012), module dla szkół zawodowych Ministerstwa Edukacji Narodowej Türkiye (MEB). Moduł mówi, że kraje dodawały do alfabetu Morse'a litery własnych alfabetów na potrzeby ruchu lokalnego i że w Türkiye dodano litery takie jak Ş, Ö i Ü. Tabela na jego rysunku 1.2 ma Ş `----`, Ö `---.` i Ü `..--`. „Haberleşme Teknikleri” (techniki łączności, 2015) tego ministerstwa ma ten sam rysunek. Rysunek nie mówi, skąd pochodzi tabela. W prawie Türkiye ani w jej dzienniku urzędowym nie znaleźliśmy sygnału dla Ş.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Spośród nich narzędzie umieszcza w tabeli tureckiej Ö i Ü. Ø nadaje się sygnałem Ö, który daje mu nr 131, i odczytuje jako Ö.",
                },
                {
                    p: "`----` to sygnał CH w nr 131, a tabela w dzienniku urzędowym Türkiye ma go jako ch. Turecki nie zapisuje ch. Odczytany po turecku `----` to Ş.",
                },
                { h: "Litery spoza tabeli" },
                {
                    p: "Ç i Ğ nie mają sygnału; nadaje się je jako C i G, bez znaków diakrytycznych, i tak się je odczytuje. Tabela ministerstwa także nie ma wiersza dla Ç, Ğ ani İ. ı bez kropki nadaje się sygnałem I, `..`. Po turecku wielką literą ı jest I, a wielką literą i jest İ; obie nadaje się jako `..` i odczytuje jako I. To własny wybór narzędzia.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Źródła" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Dziennik urzędowy Türkiye — dekret (Kararname) zatwierdzający regulaminy telegraficzny i telefoniczny załączone do Międzynarodowej Konwencji Telekomunikacyjnej",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "Nr 131 (s. 11) — litery i sygnały między krajami, które je przyjmują, po turecku obok tekstu francuskiego",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Ministerstwo Edukacji Narodowej Türkiye (Millî Eğitim Bakanlığı), Ankara, 2012 — moduł dla szkół zawodowych",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "s. 5, „ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; s. 6, rysunek 1.2 „Mors alfabesi”",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Ministerstwo Edukacji Narodowej Türkiye (Millî Eğitim Bakanlığı), Ankara, 2015 — moduł dla szkół zawodowych",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Rysunek 2.2 „Mors alfabesi” — ta sama tabela",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Wietnamski",
            summary: "Pisownia telegraficzna — dekret nr 44-CP (1961) wietnamskiej Rady Rządowej, art. 30",
            blocks: [
                { h: "Na czym się opiera" },
                {
                    p: "Nie znaleźliśmy dokumentu, który ustalałby tabelę kodu Morse'a dla wietnamskiego. Wietnamskie regulaminy telegraficzne kazały, by telegram, który nie zapisuje swoich znaków diakrytycznych, rozpisywał litery ze znakami diakrytycznymi i znaki tonów literami od A do Z. Narzędzie nazywa ten sposób zapisu pisownią telegraficzną. Rozpisuje litery wietnamskie pisownią telegraficzną i nadaje je sygnałami standardu międzynarodowego (ITU-R M.1677-1). Litery, cyfry, interpunkcja i czasy trwania są takie jak w standardzie międzynarodowym.",
                },
                {
                    p: "Pisownia pochodzi z art. 30 regulaminu eksploatacji i użytkowania telegrafu i telefonu, wydanego dekretem nr 44-CP wietnamskiej Rady Rządowej (Hội đồng Chính phủ) z 24 kwietnia 1961 r. Artykuł każe, by telegram napisany po wietnamsku wyraźnie zawierał swoje znaki diakrytyczne albo używał zamiast nich poniższych liter.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Ponieważ đ zapisuje się jako D, d bez znaku zapisuje się jako Z. Ư to W, a ơ to OW, ale obie razem, ươ, to WO. Tak więc Việt Nam idzie jako VIEETJ NAM, Đức jako DWCS, du lịch jako ZU LICHJ, a người jako NGWOIF.",
                },
                { h: "Regulamin dziś" },
                {
                    p: "Ten regulamin został zastąpiony regulaminem z dekretu nr 94-CP (1973). Art. 32 nowego mówi tylko, że telegram po wietnamsku musi mieć znaki diakrytyczne lub używać liter zamiast nich, i nie podaje tych liter. Narzędzie przeczytało oba dekrety w postaci, w jakiej przepisuje je prywatna baza prawnicza; nie znaleźliśmy obrazu dziennika urzędowego. Nie znaleźliśmy też obowiązującego przepisu, który ustalałby tę pisownię: tak nadawano tekst w czasach telegrafu, a nie jest to obowiązujący przepis.",
                },
                { h: "Co ustaliło narzędzie" },
                {
                    p: "To, czego regulamin nie mówi, ustaliło narzędzie.",
                },
                {
                    list: [
                        "Gdzie trafia litera tonu — regulamin mówi tylko, że litera zastępuje znak tonu, a nie, gdzie się ją stawia. Narzędzie stawia ją na końcu słowa: litery słowa zostają w kolejności pisania, a litera tonu następuje po nich (Hoàng jako HOANGF). W słowach łączonych łącznikiem trafia na koniec każdej części (Tổng-chủ-giáo jako TOONGR-CHUR-GIAOS).",
                        "Tekst ze słowami w innym języku — regulamin mówi o telegramie napisanym po wietnamsku i nie mówi, co robić ze słowami w innym języku. Gdy tekst nie ma ani jednego wietnamskiego znaku diakrytycznego, narzędzie uznaje, że nie ma czego rozpisywać, i nadaje go tak, jak jest napisany, jego d jako D (radio jako RADIO). Gdy ma choć jeden, narzędzie uznaje tekst za wietnamski i nadaje każde d jako Z, także w słowie w innym języku (đài radio jako DAIF RAZIO).",
                        "Każdy tekst zamieniany na kod Morse'a — regulamin dotyczy telegramów. Używanie jego pisowni dla każdego tekstu zamienianego na kod Morse'a to własny wybór narzędzia.",
                    ],
                },
                {
                    p: "Kod Morse'a odczytuje się jako litery tej pisowni: `...- .. . . - .---` to VIEETJ. Nie znaleźliśmy dokumentu, który ustalałby zasady zamiany tej pisowni z powrotem na litery ze znakami diakrytycznymi. Czy OO to Ô, czy dwa O, i czy S na końcu słowa to ton, czy litera, można rozstrzygnąć tylko, znając słowo, więc narzędzie tego nie zamienia.",
                },
                {
                    p: "Litery są rozpisywane pisownią telegraficzną, gdy „Język kodu Morse'a” to wietnamski. Gdy wybrany jest inny język, litery wietnamskie idą bez znaków diakrytycznych (Việt jako VIET). Po wietnamsku É to E z tonem sắc, więc idzie jako E i S na końcu słowa, a nie jako É `..-..` standardu międzynarodowego. Litera ze znakiem, którego wietnamski nie zapisuje (Ñ, Ü), jest nadawana bez tego znaku.",
                },
                {
                    p: "Narzędzie traktuje ciąg liter łacińskich jako jedno słowo. Gdy słowa nie są zapisane osobno, a jedno ma dwa znaki tonów, obie litery trafiają na jego koniec, w kolejności (Hànội jako HANOOIFJ).",
                },
                { h: "Źródła" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Rada Rządowa (Hội đồng Chính phủ) Wietnamskiej Republiki Demokratycznej; zastąpiony w 1973 r. — w postaci przepisanej przez prywatną bazę prawniczą caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Art. 30 regulaminu — litery używane zamiast znaków",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Rada Rządowa (Hội đồng Chính phủ) Wietnamskiej Republiki Demokratycznej — w postaci przepisanej przez prywatną bazę prawniczą caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Art. 2 — zastępuje regulamin z 1961 r.; art. 32 regulaminu telegraficznego, „phải đánh dấu hoặc dùng chữ cái thay dấu”",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Litery",
        figures: "Cyfry",
        marks: "Znaki interpunkcyjne i inne znaki",
        signals: "Sygnały",
        consonants: "Spółgłoski",
        vowels: "Samogłoski",
        joined: "Litery nadawane jako litery, z których się składają",
        kana: "Kana",
        voiced: "Kana nadawana z ゛ lub ゜",
        sentAs: "Litery spoza tabeli, nadawane jako inne",
        tones: "Znaki tonów",
        signs: "Znaki",
    },
    signals: {
        understood: "Zrozumiano",
        error: "Błąd",
        invitationToTransmit: "Zaproszenie do nadawania",
        wait: "Czekaj",
        endOfWork: "Koniec pracy",
        starting: "Sygnał początkowy",
    },
    code: "Sygnał",
    sameAs: "W kodzie międzynarodowym",
    madeOf: "Nadawane jako",
};
