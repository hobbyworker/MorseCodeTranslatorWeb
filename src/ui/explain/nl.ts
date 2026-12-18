import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "Nr. 131 van het Telegraafreglement van de ITU (Genève, 1958) staat toe dat deze letters en signalen worden gebruikt ‘in het verkeer tussen landen die ze aanvaarden’: ä of æ `.-.-`, á of å `.--.-`, ch `----`, ñ `--.--`, ö of ø `---.`, ü `..--`. De twee letters die met ‘of’ verbonden zijn, zijn één signaal; de ontvanger kan niet zien welke werd verzonden.",
    },
    {
        p: "In het reglement van Brussel van 1928 stonden deze letters in de tabel van morseletters. In het reglement van Genève van 1958 zijn ze voor landen die ze aanvaarden, en CCITT-aanbeveling F.1 (1980) geeft ze ‘in het verkeer waarin het gebruik van bepaalde letters met accent bij bijzondere overeenkomst tussen administraties is toegestaan’. De huidige standaard, ITU-R M.1677-1, heeft er geen van, alleen de e met accent (É). Van de ITU-documenten die de vertaler vond, is F.1 (1980) het jongste dat ze geeft.",
    },
    {
        p: "Hun signalen zijn van geen enkele internationale letter, maar de vertaler leest ze als de eigen letters van elke taal: `---.` is Ö in het Duits en Ó in het Pools, en `.--.-` is Á in het Spaans en Å in het Zweeds. Kies daarom, wanneer morsecode terug in tekst wordt omgezet, onder ‘Taal van de morsecode’ de taal waarin hij gelezen wordt.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH is de letters c en h, verzonden als één signaal. De vertaler verzendt ch in het tekstvak als c en h — zodat ch in het Engels en andere talen geen `----` wordt — en leest `----` in morsecode als CH. De toets CH staat tussen de toetsen wanneer ‘Inhoud van de toetsen’ op ‘Per teken’ of ‘Beide’ staat.",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Een letter zonder signaal in de tabel verzenden als de letter zonder diakritische tekens is een eigen keuze van de vertaler. De ITU-reglementen staan alleen de letters in de tabel toe en zeggen niet hoe andere verzonden worden. Het Poolse telegraafreglement van 1931 (§ 88) staat toe dat Latijnse letters met diakritische tekens in een telegram worden geschreven, maar zonder die tekens worden weergegeven waar het verzenden ervan moeilijk is; het Braziliaanse post- en telecommunicatiereglement van 1951 (art. 161) liet de accenten van letters weg waar het apparaat ze niet kon weergeven; en het ITU-reglement van 1958 (nr. 89) laat de e met accent op drukkende telegrafen als e verzenden, niet in morse. De vertaler doet dit voor elke letter met diakritische tekens. Een letter die in de tabel van de gekozen taal ontbreekt, wordt zonder diakritische tekens verzonden, ook als de tabel van een andere taal er een signaal voor heeft — in het Spaans gaat Ó als O, hoewel het Pools een signaal voor Ó heeft. Een letter die een eigen letter is en geen letter met een teken erop, zoals Ł, blijft behouden: wordt hij geschreven, dan verandert de ‘Taal van de morsecode’ in een taal die hem heeft.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Internationale Telecommunicatie-unie (ITU), 1959 — ITU Library & Archives",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Art. 16, nr. 131 (p. 21), letters en signalen tussen landen die ze aanvaarden; nr. 89 (p. 15), de e met accent op drukkende telegrafen",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Bureau van de Internationale Telegraafunie (Bern), 1928 — ITU Library & Archives",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Afdeling A, ‘Signaux du code Morse’ (p. 41) — ä, á of å, ch, é, ñ, ö, ü in de tabel van letters",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Internationaal Raadgevend Comité voor Telegrafie en Telefonie (CCITT), 1980 — ITU Library & Archives",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, ‘Transmission of accented letters (other than e)’ (p. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Internationale Telecommunicatie-unie (ITU), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Letters a–z en de e met accent; cijfers, leestekens en timing",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Poolse minister van Posterijen en Telegrafie, Dziennik Ustaw 1931 nr. 36 item 275 — de database van rechtshandelingen van de Sejm",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — Latijnse letters met diakritische tekens, zonder die tekens waar het verzenden ervan moeilijk is",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Decreet van de president van Brazilië, in 1979 ingetrokken — presidentschap van Brazilië (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Art. 161 — de letters van een telegram zijn A tot Z; accenten die het apparaat niet kan weergeven, worden weggelaten (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in Dutch, made from the English.
export const nl: Explanation = {
    list: "Uitleg per taal",
    pages: {
        international: {
            title: "Internationaal (Latijns)",
            summary: "Standaard ITU-R M.1677-1",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "Aanbeveling ITU-R M.1677-1, ‘International Morse code’ (oktober 2009), van de Internationale Telecommunicatie-unie (ITU): de standaard die de internationale morsecode vastlegt die vandaag wordt gebruikt. De letters, cijfers, leestekens en signalen in de tabellen hieronder komen uit paragraaf 1.1 ervan, en er is niets toegevoegd wat zij niet heeft.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Twee paren delen een signaal. Het vermenigvuldigingsteken × wordt verzonden als de letter X, zoals de aanbeveling zegt (3.2), dus `-..-` wordt teruggelezen als X. ‘Uitnodiging tot zenden’ is het signaal van K en wordt teruggelezen als K.",
                },
                {
                    p: "Een teken dat de aanbeveling niet heeft (! & $ ; % en andere), wordt niet in morse omgezet; het verschijnt als `#` in het morsecodevak. Een signaal dat geen teken is, verschijnt als `#` in het tekstvak.",
                },
                {
                    p: "Een Latijnse letter met diakritische tekens die de aanbeveling niet heeft (à, ç, ñ, ö en andere), wordt zonder die tekens verzonden en als die letter teruggelezen — ß als ss (de regel van de Duitse spelling), đ als d, œ als o en e. Dit is een eigen keuze van de vertaler. Kies je onder ‘Taal van de morsecode’ een taal die een signaal voor de letter heeft (Duits, Spaans, Pools en andere), dan wordt hij met dat signaal verzonden. Een letter die een eigen letter is en geen letter met een teken erop, zoals Ł, verandert de ‘Taal van de morsecode’ in een taal die hem heeft.",
                },
                { h: "Timing" },
                {
                    p: "Paragraaf 2 van de aanbeveling drukt elke lengte uit in punten. Een streep is drie punten; de ruimte tussen de delen van een letter is één punt, tussen letters drie, tussen woorden zeven. De vertaler speelt geluid af met deze lengtes, en bij het lezen van een audiobestand, de microfoon of de seinsleutel onderscheidt hij punten van strepen, en letters van woorden, volgens dezelfde verhoudingen.",
                },
                { h: "Snelheid" },
                {
                    p: "De aanbeveling legt geen snelheid vast. De snelheid van de vertaler in ‘woorden per minuut’ telt hoe vaak per minuut het woord PARIS zou worden verzonden. Volgens de lengtes hierboven is PARIS 50 punten lang, de ruimte erna inbegrepen, dus bij 20 woorden per minuut duurt een punt 60 milliseconden.",
                },
                { h: "Hoe morse wordt geschreven" },
                {
                    p: "De aanbeveling zegt niet hoe morse als tekst wordt opgeschreven. De vertaler schrijft een punt als `.` en een streep als `-` (‘Notatie’ zet ze om in `·` `−`), zet een spatie tussen letters en `/` tussen woorden.",
                },
                {
                    p: "Morse die in het morsecodevak wordt ingevoerd, mag ook anders geschreven zijn: punten als `.` `·` `•`, strepen als `-` `−` `–` `_`, woorden gescheiden door `/`, `|` of drie of meer spaties.",
                },
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationale Telecommunicatie-unie (ITU), oktober 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 letters, cijfers, leestekens en signalen; 2 timing; 3.2 het vermenigvuldigingsteken",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Koreaans",
            summary: "Koreaanse regeling voor radiostations, bijlage 1",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De signalen van de Hangul-letters volgen bijlage 1 van de 「무선국의 운용 등에 관한 규정」 (Regeling over het gebruik van radiostations, een bekendmaking van het Centraal Bureau voor Radiobeheer) van de Republiek Korea, ‘Morsecode voor radiotelegrafie — A. Koreaans’: 14 medeklinkers en 12 klinkers, in totaal 26 letters.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Elk van de 26 signalen is het signaal van een Latijnse letter van de internationale code: `.-` is A in de internationale code en ㅗ in het Koreaans. Het signaal alleen kan niet zeggen welke, dus om morse terug in tekst om te zetten kies je onder ‘Taal van de morsecode’ de taal waarin hij gelezen wordt.",
                },
                { h: "Dubbele medeklinkers, samengestelde klinkers, medeklinkerclusters aan het eind" },
                {
                    p: "De tabel van de regeling heeft geen signaal voor ㄲ ㄸ ㅃ ㅆ ㅉ, en ook niet voor ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. De Koreaanse spelling (한글 맞춤법), artikel 4, opmerking 1, noemt deze letters ‘die worden geschreven door twee of meer letters te combineren’. Daarom verzendt de vertaler elk ervan als de letters waaruit het bestaat, in schrijfvolgorde. Een medeklinkercluster aan het eind (ㄳ ㄺ en dergelijke) is twee samen geschreven medeklinkers en wordt op dezelfde manier verzonden.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ en ㅔ hebben signalen in de regeling, dus ㅙ wordt verzonden als ㅗ ㅐ en ㅞ als ㅜ ㅔ.",
                },
                { h: "Tussen lettergrepen" },
                {
                    p: "De regeling legt de ruimte tussen lettergrepen niet vast. De Koreaanse uitgave van ‘Ethics and Operating Procedures for the Radio Amateur’ van de International Amateur Radio Union (IARU) voegt een noot bij de vertaling toe: ‘laat bij Hangul vijf punten tussen het ene teken en het volgende’. De vertaler volgt die: drie punten tussen letters, zoals tussen letters van de internationale code; vijf tussen lettergrepen; zeven tussen woorden. Opgeschreven staan lettergrepen twee spaties uit elkaar.",
                },
                {
                    p: "Morse zonder ruimte tussen lettergrepen wordt letter voor letter tot lettergrepen samengevoegd, zoals een Koreaans toetsenbord letters samenvoegt die na elkaar worden getypt. Een woord met een dubbele medeklinker kan er dan anders uitkomen: `-.- . .-- .-- .` kan 아빠 of 압바 zijn. Morse met ruimte tussen de lettergrepen komt terug zoals hij was, zonder dat er iets te raden valt.",
                },
                { h: "Koreaans gemengd met Latijnse letters" },
                {
                    p: "De regeling heeft geen signaal om binnen een bericht van Koreaanse naar Latijnse letters over te gaan. Omdat hetzelfde signaal in elke tabel een andere letter is, kan de ontvanger bij gemengde tekst die zonder markering wordt verzonden niet zien waar de Latijnse letters beginnen.",
                },
                {
                    p: "Daarom zet de vertaler `-.-.-` waar de tekst van Hangul naar Latijnse letters overgaat of terug, en bij het lezen van morse wisselt hij van tabel waar hij dat signaal tegenkomt. In ITU-R M.1677-1 is het het startsignaal, dat ‘aan elke uitzending voorafgaat’, en in bijlage 1 van de regeling het ‘signaal om de verbinding te beginnen’. Het is in geen van beide tabellen een letter en kan dus niet voor een letter worden aangezien. De regeling legt deze markering niet vast: het is de eigen werkwijze van de vertaler.",
                },
                {
                    p: "Cijfers en leestekens hebben in beide dezelfde signalen en hebben dus geen wisseling van tabel nodig. De toets ‘Hangul/Latijns’, die tussen de toetsen staat wanneer ‘Inhoud van de toetsen’ op ‘Per teken’ of ‘Beide’ staat, voegt het signaal in en zet de toetsen om naar de andere letters.",
                },
                { h: "Cijfers en leestekens" },
                {
                    p: "Gelezen als Koreaans zijn cijfers en leestekens die van de internationale standaard (ITU-R M.1677-1). Elk is vijf of zes punten en strepen lang, dus geen ervan wordt aangezien voor een Hangul-letter, die er vier of minder heeft.",
                },
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Regeling over het gebruik van radiostations)",
                            by: "Centraal Bureau voor Radiobeheer, Republiek Korea — Korea Law Information Center",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Bijlage 1, ‘1. Morsecode voor radiotelegrafie’, A. Koreaans; het ‘signaal om de verbinding te beginnen’ onder de tekens daarin",
                        },
                        {
                            title: "한글 맞춤법 (Koreaanse spelling)",
                            by: "Bekendmaking 2017-12 van het ministerie van Cultuur, Sport en Toerisme — Nationaal Instituut voor de Koreaanse Taal",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Artikel 4, opmerking 1: letters die worden geschreven door twee of meer letters te combineren",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, Koreaanse uitgave)",
                            by: "International Amateur Radio Union (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Pagina 25, de noot bij de vertaling over de ruimte tussen Hangul-tekens",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationale Telecommunicatie-unie (ITU), oktober 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Het startsignaal; cijfers en leestekens",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Japans",
            summary: "Regels voor het gebruik van radiostations, bijlagetabel 1",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De signalen van de kana volgen de Japanse 「無線局運用規則」 (Regels voor het gebruik van radiostations, regel nr. 17 van 1950 van de Commissie voor Radioregulering). Artikel 12 ervan maakt de morsecode van bijlagetabel 1 tot de code van morseradio, en ‘1 和文’ (Japanse tekst) van de tabel geeft signalen aan 48 kana, het stemhebbend teken (゛) en het half-stemhebbend teken (゜), de cijfers en vijf tekens.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Ook de kana delen hun signalen met de internationale code: `.-` is A in de internationale code en イ in het Japans. Om morse terug in tekst om te zetten kies je daarom onder ‘Taal van de morsecode’ de taal waarin hij gelezen wordt.",
                },
                {
                    p: "De cijfers hebben de internationale signalen. De tabel schrijft ze 一 … 〇; de vertaler verzendt 一 … 〇 en 1 … 0 op dezelfde manier en leest ze terug als 1 … 0.",
                },
                { h: "Stemhebbende kana, kleine kana, hiragana" },
                {
                    p: "In de tabel zijn het stemhebbend teken (゛) en het half-stemhebbend teken (゜) tekens met een eigen signaal. Daarom verzendt de vertaler ガ als カ en ゛, パ als ハ en ゜, en bij het teruglezen van morse voegt hij een ゛ of ゜ samen met de kana ervoor. Ook Unicode ontleedt ガ in カ en het stemhebbend teken (canonieke decompositie).",
                },
                { chart: "voiced" },
                {
                    p: "De kana van de tabel zijn katakana, en kleine kana (ッ ャ ュ ョ en dergelijke) heeft ze niet. De vertaler verzendt hiragana als katakana en kleine kana als grote, dus がっこう wordt teruggelezen als ガツコウ.",
                },
                {
                    p: "Kanji, de punt `。` en het openingshaakje `「` staan niet in de tabel en verschijnen als `#`. Kanji moeten worden geschreven als de kana waarmee ze worden gelezen.",
                },
                { h: "Japans gemengd met Latijnse letters" },
                {
                    p: "Bijlagetabel 2 van de Regels geeft, onder de afkortingen alleen voor binnenlands gebruik, ホレ (‘本文’, de tekst) en ラタ (‘和文通報の終了又は訂正’, het einde van een Japans bericht, of een correctie), en zegt dat een afkorting met een streep erboven als één signaal wordt verzonden. Volgens artikel 29 eindigt een Japans bericht met ラタ.",
                },
                {
                    p: "Daarom zet de vertaler ラタ `...-.` waar de tekst van kana naar Latijnse letters overgaat, en ホレ `-..---` waar hij terugkeert, en bij het lezen van morse wisselt hij van tabel waar hij ze tegenkomt. Anders dan bij het Koreaans zijn dit signalen van de Regels; ze gebruiken om binnen een tekst van schrift te wisselen is de eigen werkwijze van de vertaler. Aan het einde van een bericht voegt hij geen ラタ toe.",
                },
                {
                    p: "De Regels zoals ze in 1950 voor het eerst werden afgekondigd, hadden een eigen afkorting om te wisselen tussen Japanse en Europese tekst, ツツ (「和欧文切替符号」). De geldende Regels hebben die niet meer, dus gebruikt de vertaler ラタ en ホレ, die ze wel hebben.",
                },
                {
                    p: "De cijfers, en de internationale leestekens waarvan de signalen van geen enkele kana zijn (, : ? ' - @), hebben geen wisseling van tabel nodig. Een leesteken dat zijn signaal deelt met een kana of een teken, wordt na ラタ verzonden: de internationale punt `.-.-.-` is 、 in het Japans.",
                },
                {
                    p: "De toetsen ‘Naar Latijns’ en ‘Naar kana’, die tussen de toetsen staan wanneer ‘Inhoud van de toetsen’ op ‘Per teken’ of ‘Beide’ staat, voegen deze signalen in. De kanatoetsen staan in de volgorde van de lettergrepentabel (gojūon).",
                },
                { h: "Timing" },
                {
                    p: "De opmerkingen bij bijlagetabel 1 leggen dezelfde lengtes vast als de internationale standaard: een streep is drie punten; de ruimte tussen de delen van een signaal is één punt, tussen signalen drie, tussen woorden zeven.",
                },
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Regels voor het gebruik van radiostations)",
                            by: "Regel nr. 17 van 1950 van de Commissie voor Radioregulering — e-Gov Law Search, Japan",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Artikel 12; bijlagetabel 1, ‘1 和文’ en de opmerkingen erbij; bijlagetabel 2, ‘2 (2) afkortingen alleen voor binnenlands gebruik’, ホレ en ラタ; artikel 29, lid 3",
                        },
                        {
                            title: "官報 号外第126号 (Staatscourant, extra nr. 126, 30 november 1950)",
                            by: "Drukkerijbureau, ministerie van Financiën — Digitale collecties van de Nationale Parlementsbibliotheek",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "De Regels zoals afgekondigd: de afkorting ツツ, 「和欧文切替符号」, in bijlagetabel 2 (p. 42). De 和文-tabel van bijlagetabel 1 (p. 32–33) is dezelfde als vandaag",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Unicode Consortium",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, ontleed als 30AB (カ) 3099 (stemhebbend teken)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Chinees (vereenvoudigd)",
            summary: "Viercijferige nummers — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "Een Chinees telegram verzendt Han-karakters als nummers. Een codeboek geeft elk karakter een nummer van vier cijfers, en de vier cijfers worden in plaats van het karakter verzonden. Nr. 142 van het Telegraafreglement van de ITU (Genève, 1958) staat toe dat de tekst van een telegram uit of naar China geheel wordt uitgedrukt in groepen van vier cijfers uit het officiële telegraafwoordenboek. De vertaler zet een Han-karakter om in de vier cijfers van zijn nummer en verzendt ze met de cijfersignalen van de internationale standaard (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "De nummers zijn die van 标准电码本 (修订本) (人民邮电出版社, 1983). Het boek heeft in elke cel een nummer van vier cijfers en één Han-karakter. De cellen bevatten vereenvoudigde vormen (电 7193, 报 1032), al bevatten sommige een vorm die niet vereenvoudigd is, zoals 並 (0017). De tabel van de vertaler heeft 7.078 karakters.",
                },
                {
                    p: "De vier cijfers van een karakter worden als een eigen woord verzonden, met een woordafstand ervoor en erna. 电报 is 7193 1032, in morse de twee woorden `--... .---- ----. ...--` en `.---- ----- ...-- ..---`.",
                },
                { h: "Waar de nummers vandaan komen" },
                {
                    p: "De nummers komen uit de eigenschap kMainlandTelegraph van de Unicode Han Database (Unihan, Unicode 18.0). Het is een voorlopige eigenschap (Provisional), geen normatief deel van de Unicode-standaard. Volgens de beschrijving van Unicode (UAX #38) komen de waarden uit een conversietabel die in 1984 werd gepubliceerd, en in 2018 werden ze aan de hand van dit boek gecorrigeerd (Unicode-document L2/18-096). De vertaler vergeleek twee pagina’s van het boek die in dat document zijn afgebeeld (0000–0099 en 3200–3299) cel voor cel met zijn tabel en vond ze gelijk. Het hele boek vergeleek hij niet.",
                },
                { h: "Het codeboek" },
                {
                    p: "Dit is de tabel die de vertaler gebruikt. Hij is per duizend nummers ingeklapt; uitgeklapt is elke tabel van honderd een pagina van het boek. De drie cijfers van een rij en het cijfer boven een cel vormen het nummer van de cel.",
                },
                { codebook: true },
                { h: "Wat de vertaler besliste" },
                {
                    list: [
                        "Teruglezen — een woord van precies vier cijfers wordt gelezen als het karakter dat het boek bij dat nummer heeft, en blijft cijfers waar het boek er geen heeft. Een getal van vier cijfers dat in de tekst is geschreven, wordt ook als karakter gelezen, waar het boek er een bij heeft: geen van de documenten die de vertaler las, heeft een signaal dat een getal onderscheidt van het nummer van een karakter.",
                        "Spaties naast een Han-karakter — teruggelezen staat een Han-karakter direct naast wat ervoor en erna komt. Een spatie die ernaast is geschreven, komt niet terug.",
                        "Latijnse letters, cijfers en leestekens — verzonden met de signalen van de internationale standaard. 。 gaat als een punt, 、 als een komma, en 「」 『』 als aanhalingstekens (de tabel hieronder), en ze worden teruggelezen als de internationale tekens.",
                        "Karakters die het boek niet heeft — een Han-karakter zonder nummer is `#`. Vereenvoudigde en traditionele vormen worden niet in elkaars plaats verzonden. Heeft de tekst karakters die dit boek mist en leest het boek van ‘繁體中文’ meer van de tekst, dan gaat de ‘Taal van de morsecode’ daarnaar over.",
                        "Tekst in het Japans of Koreaans — zolang de ‘Taal van de morsecode’ Japans of Koreaans is, en waar de tekst kana of Hangul bevat, worden Han-karakters niet met deze nummers verzonden: het zijn ook karakters van die talen.",
                        "De codes van drie letters en de verkorte cijfers — het boek geeft elke cel ook een code van drie Latijnse letters, en nrs. 125–126 van het Telegraafreglement van de ITU (1958) stonden verkorte cijfersignalen toe in een telegram dat alleen uit cijfers bestaat. De vertaler gebruikt geen van beide: een Han-karakter gaat met zijn nummer van vier cijfers, en een cijfer met de signalen in de tabel hierboven.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, nr. 142 — groepen van vier cijfers in telegrammen uit of naar China; art. 16, nrs. 124–126 — cijfers en de verkorte cijfersignalen",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — het nummer van elk karakter",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "De beschrijving van kMainlandTelegraph — een voorlopige eigenschap (Provisional), afgeleid van een conversietabel uit 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, document L2/18-096 van het Unicode Technical Committee, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "De aan de hand van het boek gecorrigeerde waarden, en afbeeldingen van de pagina’s",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — catalogusrecord van de Nationale Parlementsbibliotheek van Japan",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "Het record van het boek — wie het samenstelde, de uitgever en het jaar",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Chinees (traditioneel)",
            summary: "Viercijferige nummers — 電碼新編, 1976",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "Een Chinees telegram verzendt Han-karakters als nummers. Een codeboek geeft elk karakter een nummer van vier cijfers, en de vier cijfers worden in plaats van het karakter verzonden. Nr. 142 van het Telegraafreglement van de ITU (Genève, 1958) staat toe dat de tekst van een telegram uit of naar China geheel wordt uitgedrukt in groepen van vier cijfers uit het officiële telegraafwoordenboek. De vertaler zet een Han-karakter om in de vier cijfers van zijn nummer en verzendt ze met de cijfersignalen van de internationale standaard (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "De nummers zijn die van 電碼新編 (1976). Zo noemen de documenten van Unicode het boek; de uitgever kon de vertaler niet vaststellen. Het boek heeft in elke cel een nummer van vier cijfers en één Han-karakter. De cellen bevatten traditionele vormen (電 7193, 報 1032). De tabel van de vertaler heeft 9.026 karakters.",
                },
                {
                    p: "De vier cijfers van een karakter worden als een eigen woord verzonden, met een woordafstand ervoor en erna. 電報 is 7193 1032, in morse de twee woorden `--... .---- ----. ...--` en `.---- ----- ...-- ..---`.",
                },
                { h: "Waar de nummers vandaan komen" },
                {
                    p: "De nummers komen uit de eigenschap kTaiwanTelegraph van de Unicode Han Database (Unihan, Unicode 18.0). Het is een voorlopige eigenschap (Provisional), geen normatief deel van de Unicode-standaard. Volgens de beschrijving van Unicode (UAX #38) komen de waarden uit een conversietabel die in 1984 werd gepubliceerd, en in 2018 werden ze aan de hand van dit boek gecorrigeerd (Unicode-document L2/18-289). De vertaler vergeleek twee pagina’s van het boek die in dat document zijn afgebeeld (0000–0099 en 3900–3999) cel voor cel met zijn tabel en vond ze gelijk. Het hele boek vergeleek hij niet.",
                },
                { h: "Het codeboek" },
                {
                    p: "Dit is de tabel die de vertaler gebruikt. Hij is per duizend nummers ingeklapt; uitgeklapt is elke tabel van honderd een pagina van het boek. De drie cijfers van een rij en het cijfer boven een cel vormen het nummer van de cel.",
                },
                { codebook: true },
                { h: "Wat de vertaler besliste" },
                {
                    list: [
                        "Teruglezen — een woord van precies vier cijfers wordt gelezen als het karakter dat het boek bij dat nummer heeft, en blijft cijfers waar het boek er geen heeft. Een getal van vier cijfers dat in de tekst is geschreven, wordt ook als karakter gelezen, waar het boek er een bij heeft: geen van de documenten die de vertaler las, heeft een signaal dat een getal onderscheidt van het nummer van een karakter.",
                        "Spaties naast een Han-karakter — teruggelezen staat een Han-karakter direct naast wat ervoor en erna komt. Een spatie die ernaast is geschreven, komt niet terug.",
                        "Latijnse letters, cijfers en leestekens — verzonden met de signalen van de internationale standaard. 。 gaat als een punt, 、 als een komma, en 「」 『』 als aanhalingstekens (de tabel hieronder), en ze worden teruggelezen als de internationale tekens.",
                        "De vormen van het boek en die van vandaag — in 61 cellen is de vorm die het boek drukte niet de vorm die vandaag wordt geschreven (爲 3634, 説 6141, 戸 2073 en andere). Die cellen worden gelezen als de vorm van vandaag (為, 說, 戶), en de vorm van het boek wordt met hetzelfde nummer verzonden. De vorm van vandaag is het karakter dat de omzettingstabellen van CNS 11643 in de cel hebben. De cellen 0066 en 2210 bevatten een andere vorm van een karakter dat een eigen cel heeft (况 0400, 拼 2178): ze worden gelezen als dat karakter, dat als 0400 en 2178 wordt verzonden.",
                        "Karakters die het boek niet heeft — een Han-karakter zonder nummer is `#`. Vereenvoudigde en traditionele vormen worden niet in elkaars plaats verzonden. Heeft de tekst karakters die dit boek mist en leest het boek van ‘简体中文’ meer van de tekst, dan gaat de ‘Taal van de morsecode’ daarnaar over.",
                        "Tekst in het Japans of Koreaans — zolang de ‘Taal van de morsecode’ Japans of Koreaans is, en waar de tekst kana of Hangul bevat, worden Han-karakters niet met deze nummers verzonden: het zijn ook karakters van die talen.",
                        "De codes van drie letters en de verkorte cijfers — het boek geeft elke cel ook een code van drie Latijnse letters, en nrs. 125–126 van het Telegraafreglement van de ITU (1958) stonden verkorte cijfersignalen toe in een telegram dat alleen uit cijfers bestaat. De vertaler gebruikt geen van beide: een Han-karakter gaat met zijn nummer van vier cijfers, en een cijfer met de signalen in de tabel hierboven.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, nr. 142 — groepen van vier cijfers in telegrammen uit of naar China; art. 16, nrs. 124–126 — cijfers en de verkorte cijfersignalen",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — het nummer van elk karakter",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "De beschrijving van kTaiwanTelegraph — een voorlopige eigenschap (Provisional), afgeleid van een conversietabel uit 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, document L2/18-289 van het Unicode Technical Committee, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "De aan de hand van het boek gecorrigeerde waarden, en afbeeldingen van de pagina’s",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Ministerie van Digitale Zaken), 2026 — open data onder de Open Government Data License, versie 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "De vormen die vandaag worden geschreven in de cellen 0000–7902 — 61 cellen worden in deze vormen gelezen",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Russisch",
            summary: "Burgerluchtvaarthandleiding van de USSR (1974), bijlage 4",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De Cyrillische signalen volgen bijlage 4, ‘Signalen van de internationale morsecode’, van de handleiding voor internationale luchtvaarttelecommunicatie (Методические указания по вопросам международной авиационной электросвязи) die het ministerie van Burgerluchtvaart van de USSR in 1973 goedkeurde en in 1974 uitgaf. De tabel daarin schrijft elke Russische letter naast de Latijnse letter met hetzelfde signaal en geeft signalen aan 31 Russische letters.",
                },
                {
                    p: "De Russische signalen werden met de Latijnse in overeenstemming gebracht door een keizerlijk besluit van 21 juni 1856. Dat liet de tabel van telegraaftekens vanaf 1 september van dat jaar vervangen door een nieuwe, waarin, zo staat er, de Russische letters die gelijk zijn aan Latijnse zoveel mogelijk met dezelfde tekens worden weergegeven. De dertig letters die die tabel en die van de handleiding allebei hebben, dragen dezelfde signalen. In de tabel van 1856 hoort `..-..` bij Ѣ, en er is geen Э.",
                },
                { chart: "letters" },
                {
                    p: "In de geldende wetten van Rusland vonden we geen tabel van de Cyrillische signalen. De regels voor radiosport van het Russische ministerie van Sport (2022) definiëren morsecode als punten en strepen volgens ITU-R M.1677-1 en staan toe dat radiogrammen in Latijnse of Cyrillische letters worden geschreven, maar geven geen tabel voor het Cyrillisch. Daarom volgen de letters de tabel van de handleiding.",
                },
                {
                    p: "De signalen van de Russische letters zijn de signalen van de Latijnse letters. `.--` is W in de internationale code en В in het Russisch. Kies daarom, wanneer morsecode terug in tekst wordt omgezet, onder ‘Taal van de morsecode’ de taal waarin hij gelezen wordt.",
                },
                { h: "Letters die niet in de tabel staan — Ё en Ъ" },
                {
                    p: "De tabel van de handleiding heeft geen Ё en geen Ъ. De vertaler verzendt Ё met het signaal van Е en schrijft bij het teruglezen Е. Dit is een eigen keuze van de vertaler.",
                },
                {
                    p: "Ook de tabel van 1856 heeft geen Ъ. Een leerboek van de Sovjetmarine van de uitgeverij van de strijdkrachten, ‘Наблюдение и связь на военном корабле’ (waarneming en verbindingen op een oorlogsschip, 1949), en het handboek TM 11-459 van het Amerikaanse ministerie van Oorlog (1943) schrijven Ъ allebei als `.--.-.` in hun tabellen van Russische morse, en de vertaler volgt ze. Dat signaal is @ in de internationale code, dus in het Russisch wordt @ verzonden na een wisseling van tabel.",
                },
                { h: "Cijfers en leestekens" },
                {
                    p: "De cijfers zijn de internationale. De tabel van de handleiding schrijft de punt als `......`, de komma als `.-.-.-`, het uitroepteken als `--..--`, haakjes als `-.--.-` en de puntkomma als `-.-.-.`, en markeert deze vijf als ‘alleen in de USSR gebruikt’. Die komma is de internationale punt, en dat uitroepteken de internationale komma.",
                },
                {
                    p: "De vertaler verzendt leestekens zoals de internationale standaard (ITU-R M.1677-1) ze heeft, omdat de huidige regels voor radiosport morsecode volgens die standaard definiëren. Dus `.-.-.-` is ook in het Russisch een punt.",
                },
                { h: "Russisch gemengd met Latijnse letters" },
                {
                    p: "Geen van de documenten die we lazen, heeft een signaal om binnen één bericht te wisselen tussen Russische en Latijnse letters. De vertaler doet wat hij voor het Koreaans doet: hij zet `-.-.-` waar de tekst wisselt tussen Cyrillische en Latijnse letters, en bij het lezen van morse wisselt hij bij dat signaal van tabel. Het is het startsignaal van de internationale standaard en in geen van beide tabellen een letter. Dit is de eigen werkwijze van de vertaler. Cijfers en leestekens hebben geen wisseling van tabel nodig.",
                },
                {
                    p: "De toetsen ‘Naar Latijns’ en ‘Naar Cyrillisch’, die tussen de toetsen staan wanneer ‘Inhoud van de toetsen’ op ‘Per teken’ of ‘Beide’ staat, voegen dit signaal in. De Russische lettertoetsen staan zoals op een Russisch toetsenbord (ЙЦУКЕН).",
                },
                { h: "Timing" },
                {
                    p: "Regel 18.1.2.4 van de regels voor radiosport legt dezelfde lengtes vast als de internationale standaard: punten en strepen verhouden zich als 1 tot 3; de ruimte binnen een signaal is één punt, tussen signalen drie, tussen woorden zeven.",
                },
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Ministerie van Burgerluchtvaart van de USSR, 1974 — scan in het Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Bijlage 4, ‘Сигналы международного кода Морзе’ (p. 94) — 31 Russische letters, en de leestekens ‘alleen in de USSR gebruikt’",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Volledige verzameling van wetten van het Russische Rijk, 2e reeks, deel 31, afdeling 1)",
                            by: "Russische Rijk, 1856 — elektronische bibliotheek van de Staatsopenbare Historische Bibliotheek van Rusland",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "Nr. 30631 van 21 juni 1856, ‘О введении в Русской телеграфной азбуке единообразных знаков с иностранною’ (p. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (hetzelfde deel, afdeling 2)",
                            by: "Russische Rijk, 1856 — elektronische bibliotheek van de Staatsopenbare Historische Bibliotheek van Rusland",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "De tabel bij nr. 30631, ‘Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук’ (p. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Regels voor radiosport)",
                            by: "Besluit van het ministerie van Sport van Rusland nr. 230 van 28 maart 2022",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, definitie van morsecode; 18.1.2.4, timing; 18.2.4.29, radiogrammen in het Cyrillisch",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Amerikaanse ministerie van Oorlog, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Bijlage VII, 2 ‘Russian Morse characters’ (p. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (3e druk)",
                            by: "S. N. Archipov — Militaire uitgeverij van het ministerie van de Strijdkrachten van de USSR, 1949 — scan in het Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Bijlage II, ‘Азбука Морзе’ (p. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Arabisch",
            summary: "Handboek TM 11-459 van het Amerikaanse ministerie van Oorlog (1943)",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "In de wetten, voorschriften of normen van Arabische staten en in de documenten van de Internationale Telecommunicatie-unie (ITU) vonden we geen tabel van Arabische morse. ITU-R M.1677-1 heeft alleen Latijnse letters, ook in de Arabische uitgave. Daarom volgen de Arabische signalen bijlage VII, 3 ‘Arabic Morse characters’, van het handboek TM 11-459, ‘Instructions for Learning International Morse Characters’, dat het Amerikaanse ministerie van Oorlog in 1943 uitgaf.",
                },
                {
                    p: "Die tabel is dezelfde tekening, tot in de vormen van de met de hand getekende letters, als die in het artikel ‘The Arabic Telegraphic Alphabet’ van W. H. Worrell in QST, het tijdschrift van de American Radio Relay League (ARRL), januari 1943 — twee afdrukken van één tabel, niet twee tabellen die elkaar bevestigen. Volgens het artikel kwam de tabel in het voorjaar van 1936 van de telegrafist van een telegraafkantoor in Opper-Egypte. Het is geen tabel die aan een document van een Arabische staat is getoetst.",
                },
                {
                    p: "Los van die tabel geeft een artikel van de taalkundige A. N. Tucker in het tijdschrift Bantu Studies, maart 1936, de signalen van acht letters — ا ء ي خ ط ث ص ض — als voorbeeld van ‘het systeem om Arabisch te verzenden in Egypte en Soedan’. Alle acht zijn gelijk aan die in deze tabel. Het is een artikel in een wetenschappelijk tijdschrift, geen voorschrift of handboek.",
                },
                { chart: "letters" },
                {
                    p: "De tabel geeft signalen aan de 28 Arabische letters en de hamza ء. Alle behalve ز `---.`, ش `----` en ع `.-.-` delen hun signalen met internationale letters. `.-` is A in de internationale code en ا in het Arabisch. Kies daarom, wanneer morsecode terug in tekst wordt omgezet, onder ‘Taal van de morsecode’ de taal waarin hij gelezen wordt.",
                },
                { p: "De tabel drukt de letter voor y, ī als ى. De vertaler schrijft hem ي." },
                {
                    p: "In de cel van `...-` tekenen beide afdrukken de letter als ص, zonder punt, met ḍ in Latijnse letters ernaast. QST corrigeerde dit in maart 1943: de letter hoort een punt erboven te hebben, die ergens op weg naar de drukker verloren ging. Het handboek drukt die punt boven de d naast de letter, niet boven de Arabische letter. Daarom schrijft de vertaler deze cel als ض — zoals het artikel van Tucker doet voor `...-`.",
                },
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "De tabel heeft geen ة, geen letters met een hamza (أ إ آ ؤ ئ) en geen ى aan het eind. De vertaler verzendt elk als de letter waarop hij geschreven wordt: ة als ه, أ إ آ als ا, ؤ als و, ئ en ى als ي. Bij het teruglezen wordt die letter geschreven. Dit is een eigen keuze van de vertaler.",
                },
                { chart: "sentAs" },
                {
                    p: "Korte klinkertekens (ـَ ـُ ـِ en dergelijke) en de verlengingsstreep ـ worden niet verzonden. Het QST-artikel zegt dat de korte klinkers, hoewel nodig voor de betekenis, worden weggelaten omdat een lezer van de taal ze uit de context aanvult.",
                },
                { h: "Cijfers en leestekens" },
                {
                    p: "Geen van beide documenten behandelt cijfers of leestekens. De vertaler verzendt ze zoals de internationale standaard (ITU-R M.1677-1) ze heeft. De Arabisch-Indische cijfers (٠ … ٩) worden verzonden met de signalen van 0 … 9 en teruggelezen als 0 … 9. De Arabische komma ، en het vraagteken ؟ worden verzonden als de internationale komma en het internationale vraagteken, en teruggelezen als , en ?. ؛, dat de internationale code niet heeft, verschijnt als `#`. Dit is een eigen keuze van de vertaler.",
                },
                { chart: "figures" },
                { h: "Arabisch gemengd met Latijnse letters" },
                {
                    p: "Geen van beide documenten heeft een signaal om binnen één bericht te wisselen tussen Arabische en Latijnse letters. Het QST-artikel zegt dat telegrammen in het Arabisch in de Arabische code worden verzonden en telegrammen in Europese talen in de internationale code: één code per telegram.",
                },
                {
                    p: "De vertaler doet wat hij voor het Koreaans en het Russisch doet: hij zet `-.-.-` waar de tekst wisselt tussen Arabische en Latijnse letters, en bij het lezen van morse wisselt hij bij dat signaal van tabel. Het is het startsignaal van de internationale standaard en in geen van beide tabellen een letter. Dit is de eigen werkwijze van de vertaler. Cijfers en leestekens hebben geen wisseling van tabel nodig.",
                },
                {
                    p: "De toetsen ‘Naar Latijns’ en ‘Naar Arabisch’, die tussen de toetsen staan wanneer ‘Inhoud van de toetsen’ op ‘Per teken’ of ‘Beide’ staat, voegen dit signaal in. De Arabische lettertoetsen staan zoals op een Arabisch toetsenbord.",
                },
                { h: "Timing" },
                {
                    p: "Geen van beide documenten legt aparte lengtes voor het Arabisch vast. De vertaler gebruikt die van de internationale standaard.",
                },
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Amerikaanse ministerie van Oorlog, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Bijlage VII, 3 ‘Arabic Morse characters’ (p. 72)",
                        },
                        {
                            title: "QST, januari 1943",
                            by: "American Radio Relay League (ARRL) — scan in het Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, ‘The Arabic Telegraphic Alphabet’ (p. 34), en de notitie over de auteur op p. 16 — waar de tabel vandaan kwam, de korte klinkers, telegrammen in het Arabisch en in Europese talen",
                        },
                        {
                            title: "QST, maart 1943",
                            by: "American Radio Relay League (ARRL) — scan in het Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "‘Feed Back’ (p. 90) — de ontbrekende punt boven de letter voor ḍ in de tabel van januari",
                        },
                        {
                            title: "Bantu Studies, jg. 10, nr. 1 (maart 1936)",
                            by: "A. N. Tucker, ‘African Alphabets and the Telegraph Problem’ — een artikel in een wetenschappelijk tijdschrift, scan in het Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "p. 67–68 — acht letters van het systeem om Arabisch te verzenden in Egypte en Soedan",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationale Telecommunicatie-unie (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Alleen Latijnse letters, cijfers en leestekens, ook in de Arabische uitgave",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Thai",
            summary: "Koninklijke Thaise Marine, handboek voor communicatieprocedures van de marine (2012)",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "In de wetten van Thailand en in de documenten van de telecommunicatietoezichthouder (NBTC) vonden we geen tabel van Thaise morse. Daarom volgen de Thaise signalen 203.2, ‘สัญญาณมอร์สไทย’ (Thaise morse), van het handboek ‘หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี’ (communicatieprocedures van de marine), dat de afdeling Marinecommunicatie en Informatietechnologie van de Koninklijke Thaise Marine in 2012 uitgaf. De afdeling schrijft dat Thaise morse sinds 1 november 1912 officieel in gebruik is. De tabel die toen voor het eerst werd gepubliceerd, vonden we niet.",
                },
                {
                    p: "Dezelfde tabel staat in een leerboek van het directoraat Communicatie en Elektronica van de Koninklijke Thaise Luchtmacht, ‘ตำราวิชาปฏิบัติการสื่อสาร’ (communicatiepraktijk, 2024), en in deel 7 van ‘สารานุกรมไทยสำหรับเยาวชนฯ’, de Thaise jeugdencyclopedie die op koninklijk bevel is gemaakt. De drie komen overeen in elke medeklinker en klinker. Ze verschillen in enkele cellen van de toontekens en speciale tekens. De vertaler volgt het handboek van de marine, en in een cel waar de andere twee allebei iets anders drukken, volgt hij die twee. Elke zo’n cel staat hieronder vermeld.",
                },
                { chart: "consonants" },
                {
                    p: "De tabel zet medeklinkers met dezelfde klank, zoals ค en ฆ, in één cel met één signaal: ค ฆ zijn `-.-`, ส ศ ษ zijn `...`. Bij het teruglezen wordt de eerste letter van de cel geschreven: ฆ komt terug als ค, ศ en ษ als ส. De eerste letter schrijven is een eigen keuze van de vertaler.",
                },
                {
                    p: "Veel Thaise signalen zijn ook signalen van internationale letters. `--.` is G in de internationale code en ก in het Thai. Kies daarom, wanneer morsecode terug in tekst wordt omgezet, onder ‘Taal van de morsecode’ de taal waarin hij gelezen wordt.",
                },
                { h: "Klinkers, toontekens en speciale tekens" },
                {
                    p: "De tabel geeft ook elk klinkerteken, toonteken en ander teken een signaal. Ze zegt niet in welke volgorde de tekens van één lettergreep worden verzonden. De vertaler verzendt ze in de volgorde waarin ze geschreven worden: ที่ als ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ en ไ delen een cel en `.-..-`. Bij het teruglezen wordt ใ geschreven." },
                { chart: "tones" },
                {
                    p: "De tabel geeft ั้ (ไม้ทั้ง, de twee tekens van ทั้ง) een eigen signaal, `.---.`, dus de vertaler verzendt ั gevolgd door ้ als dat ene signaal. Het leerboek van de luchtmacht drukt deze cel als `.----`, wat zijn eigen cijfer 1 is. De tabel van de encyclopedie komt overeen met het handboek van de marine.",
                },
                {
                    p: "Het handboek van de marine geeft ็ (ไม้ไต่คู้) het signaal van แ, `.-.-`. Het leerboek van de luchtmacht geeft het `---..`, en een opmerking onder de tabel van de encyclopedie zegt dat ไม้ตรี het cijfer 7 gebruikt en ไม้ไต่คู้ het cijfer 8; `---..` is het signaal van het cijfer 8. Het handboek drukt bovendien in de internationale tabel van dezelfde paragraaf F foutief als `-.` en U als `--.-`. Daarom houdt de vertaler ook deze cel voor een drukfout en verzendt hij ็ als `---..`.",
                },
                {
                    p: "๊ heeft `--...`, het signaal van het cijfer 7, en ็ heeft `---..`, het signaal van het cijfer 8. ๊ komt alleen direct na een medeklinker of een klinkerteken boven of onder een medeklinker, en ็ alleen direct na een medeklinker. De vertaler leest `--...` daar als ๊ en `---..` daar als ็, en leest ze overal elders als 7 en 8. Een cijfer 7 of 8 op zo’n plaats wordt verzonden na een wisseling naar Latijnse letters. Ze zo onderscheiden is een eigen keuze van de vertaler.",
                },
                { chart: "signs" },
                {
                    p: "Ook ฯลฯ heeft een eigen signaal en wordt als één signaal verzonden. Het handboek van de marine geeft ๆ `-.---` en ฯลฯ `---.-`; het leerboek van de luchtmacht heeft ze andersom. De tabel van de encyclopedie geeft ๆ `---.-`, zoals het leerboek van de luchtmacht, dus de vertaler verzendt ๆ als `---.-` en ฯลฯ als `-.---`. De aanhalingstekens zijn een teken van de tabel, met hetzelfde signaal als de internationale.",
                },
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "De tabel mist ฃ en ฅ, die niet meer worden geschreven, en de ๅ van ฤๅ. De vertaler verzendt ze als de letters met dezelfde klank: ฃ als ข, ฅ als ค, ๅ als า. Dit is een eigen keuze van de vertaler.",
                },
                { chart: "sentAs" },
                {
                    p: "De tabel zet ฤ, ฤา, ฦ en ฦา in één cel met één signaal, `.-.--`. Als dat ene signaal verzonden zou ฤา worden teruggelezen als ฤ, dus de vertaler verzendt ฤา als ฤ en า. ฦ komt terug als ฤ. Tekens om Pali en Sanskriet te schrijven, zoals ฺ en ํ, en ฿ staan niet in de tabel en verschijnen als `#`.",
                },
                { h: "Cijfers en leestekens" },
                {
                    p: "Het handboek zegt dat de cijfers de internationale zijn (2.5). Thaise cijfers (๐ … ๙) worden verzonden met de signalen van 0 … 9 en teruggelezen als 0 … 9. Dit is een eigen keuze van de vertaler.",
                },
                { chart: "figures" },
                {
                    p: "De overige leestekens zijn die van de internationale standaard (ITU-R M.1677-1). / ( = +, waarvan de signalen van Thaise letters of tekens zijn, worden verzonden na een wisseling naar Latijnse letters.",
                },
                { h: "Thai gemengd met Latijnse letters" },
                {
                    p: "Paragraaf 2.7 van het handboek, ‘een bericht in gemengde talen verzenden’, laat ‘EG EG’ verzenden vóór tekst in Latijnse letters en ‘ท ท’ vóór tekst in het Thai, en geen ‘ท ท’ vóór de eerste letter van een bericht dat in het Thai begint. De vertaler gebruikt deze signalen: hij zet ze waar de tekst wisselt tussen Thaise en Latijnse letters, en bij het lezen van morse wisselt hij bij die signalen van tabel. ‘EG EG’ wordt alleen als signaal gelezen terwijl Thai wordt gelezen, en ‘ท ท’ alleen terwijl de internationale code wordt gelezen; aan de andere kant zijn het letters. Cijfers, en leestekens waarvan geen Thaise letter de signalen heeft, hebben geen wisseling van tabel nodig.",
                },
                {
                    p: "Het handboek beperkt dit tot berichtteksten, en tot de eigen verbindingen van de Koninklijke Thaise Marine. Het voor elke tekst gebruiken is een eigen keuze van de vertaler. Het handboek legt de afstand tussen de twee groepen van ‘EG EG’ of ‘ท ท’ niet vast; de vertaler verzendt ze een letterafstand uit elkaar: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "De toetsen ‘Naar Latijns’ en ‘Naar Thai’, die tussen de toetsen staan wanneer ‘Inhoud van de toetsen’ op ‘Per teken’ of ‘Beide’ staat, voegen deze signalen in. De Thaise toetsen hebben de medeklinkers in de volgorde ก … ฮ, en de klinkertekens, toontekens en speciale tekens eronder: een Thais toetsenbord verspreidt de medeklinkers over twee lagen.",
                },
                { h: "Timing en spaties" },
                {
                    p: "Het handboek zegt dat het de lengtes en tussenruimtes van Thaise morse niet vastlegt (2.8.1). De vertaler gebruikt die van de internationale standaard.",
                },
                {
                    p: "Waar woorden of zinnen gescheiden moeten worden, laat het handboek het spatieteken `.--.--` verzenden (2.8.2). De vertaler verzendt een spatie tussen Thaise woorden als dit teken, en bij het lezen van morse leest hij zowel dit teken als een woordafstand als een spatie. De toets ␣, die tussen de toetsen staat wanneer ‘Inhoud van de toetsen’ op ‘Per teken’ of ‘Beide’ staat, voegt dit teken in.",
                },
                {
                    p: "Het leerboek van de luchtmacht drukt het spatieteken als `.-..--`, één element anders dan dat van de marine. Een derde document dat beslist welke juist is, vonden we niet. De vertaler verzendt dat van de marine, en bij het lezen van morse leest hij beide als spatie.",
                },
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Koninklijke Thaise Marine, afdeling Marinecommunicatie en Informatietechnologie, 2012 — de site van het Vlootopleidingscommando van de marine",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 ‘สัญญาณมอร์สสากล และสัญญาณมอร์สไทย’ (p. 39–42): de tabel, cijfers, gemengde berichten, timing, het spatieteken",
                        },
                        {
                            title: "ยุคแรก (Het eerste tijdperk)",
                            by: "Koninklijke Thaise Marine, afdeling Marinecommunicatie en Informatietechnologie",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Thaise morse officieel in gebruik sinds 1 november 1912 (B.E. 2455)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Koninklijke Thaise Luchtmacht, directoraat Communicatie en Elektronica, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "‘ประมวลสัญญาณมอร์สไทย’ (p. 27–29): de signalen van ็, ั้, ๆ, ฯลฯ en het spatieteken",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Stichting Thaise Jeugdencyclopedie — een encyclopedie gemaakt op koninklijk bevel, geen voorschrift of handboek",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "‘โทรคมนาคม (ภาคแรก)’, p. 269: de tabel ‘รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455’ en de opmerking erbij — de signalen van ั้ en ๆ, en ไม้ไต่คู้ als het cijfer 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationale Telecommunicatie-unie (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Cijfers en leestekens",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Spaans",
            summary: "Telegraafreglement van de ITU (1958), nr. 131",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De signalen van de Spaanse letters die de internationale standaard (ITU-R M.1677-1) mist — Á, Ñ, Ü en CH — volgen nr. 131 van het Telegraafreglement van de Internationale Telecommunicatie-unie (ITU) (Genève, 1958). É en de andere letters, de cijfers, leestekens en timing zijn die van de internationale standaard. In de wetten van Spanje vonden we geen tabel van morseletters.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Daarvan neemt de vertaler de Spaanse letters Á, Ñ, Ü en CH op in de Spaanse tabel. Nr. 131 geeft á en å één signaal; gelezen in het Spaans is `.--.-` Á.",
                },
                CH,
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "Í, Ó en Ú hebben geen signaal; ze worden verzonden als I, O en U, zonder hun diakritische tekens, en als die teruggelezen.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ en ¡ worden niet verzonden: geen tabel heeft ze, en het ? of ! aan het eind van de zin zegt hetzelfde. Dit is een eigen keuze van de vertaler. Het ! zelf, dat de internationale standaard niet heeft, verschijnt als `#` in het morsecodevak.",
                },
                { h: "Bronnen" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Frans",
            summary: "Pools ministerie van Militaire Zaken, instructie over morse (1928), Frans alfabet",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De signalen van de Franse letters die de internationale standaard (ITU-R M.1677-1) mist, À en Ç, volgen § 6 van ‘Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a’ (Instructie voor de opleiding in het zenden en ontvangen van morsetekens, Łącz. 59), die het Poolse ministerie van Militaire Zaken in 1928 uitgaf. De tabel daarin zet het Poolse, Franse, Duitse en Russische alfabet naast elkaar; de kolom ‘Frans alfabet’ (Alfabet francuski) heeft à en â `.--.-`, ç `-.-..`, ch `----`, en é, è en ê `..-..`.",
                },
                {
                    p: "Een document van de Franse Staat dat À en Ç signalen geeft, vonden we niet, dus de vertaler gebruikt dat van een andere regering. Twee handboeken van de Franse militaire uitgeverij Charles-Lavauzelle geven dezelfde signalen: ‘Manuel du gradé du génie’ (1931) heeft ç `-.-..` en, op één regel, é è ê `..-..`; ‘Manuel du personnel des transmissions des corps de troupe’ van de kapiteins Robert en Dain (1935) heeft à `.--.-`, ç `-.-..` en é `..-..`. Geen van beide werd uitgegeven door het Franse ministerie van Oorlog. Leesbare signaalvoorschriften van het Franse leger vonden we niet.",
                },
                {
                    p: "Dit zijn de signalen die het Franse leger tussen de twee wereldoorlogen gebruikte, geen tabel die aan een geldende regel is getoetst. De regels voor telegrammen hebben ze niet: de lettertabellen van de internationale Telegraafreglementen (1928, 1958) hebben geen à en geen ç.",
                },
                { chart: "letters" },
                {
                    p: "De instructie zet à en â in één cel, en é, è en ê in één. De vertaler verzendt Â met het signaal van À, en È en Ê met het signaal van É, en leest ze terug als de eerste letter van de cel, À en É: TRÈS komt terug als TRÉS. De eerste letter teruglezen is een eigen keuze van de vertaler.",
                },
                {
                    p: "Ü `..--` staat niet in de Franse kolom van de instructie. Het is een van de letters die nr. 131 van het Telegraafreglement van de ITU (Genève, 1958) toestaat ‘in het verkeer tussen landen die ze aanvaarden’, en beide Franse handboeken hebben hem. Het Frans schrijft hem, dus hij staat in de tabel. De ä en ö van de handboeken zijn geen Franse letters en zijn weggelaten.",
                },
                {
                    p: "Het signaal van À, `.--.-`, is dat van de optionele Á en Å van de ITU, en het signaal van Ç, `-.-..`, is dat van de Poolse Ć. Kies daarom, wanneer morsecode terug in tekst wordt omgezet, onder ‘Taal van de morsecode’ de taal waarin hij gelezen wordt. De cijfers, leestekens en timing zijn die van de internationale standaard (ITU-R M.1677-1). Sommige leestekens van de handboeken zijn niet die van de huidige standaard — de punt is `......` — en worden niet gebruikt.",
                },
                CH,
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û en Ÿ hebben geen signaal; ze worden zonder hun diakritische tekens verzonden, en Œ als OE, en als die letters teruggelezen.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Pools ministerie van Militaire Zaken (Ministerstwo Spraw Wojskowych), Warschau, 1928 — goedgekeurd voor dienstgebruik door de tweede onderminister, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 ‘Znaki Morse'a wg. kolejności alfabetycznej’ (p. 6–7) — de kolom ‘Alfabet francuski’",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — een handboek van een Franse militaire uitgeverij, scan in het Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "‘Suppléments. I. Signaux Morse. 1° Alphabet Morse’ (p. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert en Capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — een handboek van een Franse militaire uitgeverij, scan in het Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "‘1re partie. Étude du Morse. 4° Lettres avec accent ou signe’ (p. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Portugees",
            summary: "Telegraafreglement van de ITU (1958), nr. 131",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "Het signaal van de Portugese letter die de internationale standaard (ITU-R M.1677-1) mist, Á, volgt nr. 131 van het Telegraafreglement van de ITU (Genève, 1958). Portugal publiceerde dit reglement in het Portugees bij decreet nr. 43:367 van 1960, met dezelfde tabel in nr. 131. É en de andere letters, de cijfers, leestekens en timing zijn die van de internationale standaard.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Daarvan neemt de vertaler de Portugese letter Á op in de Portugese tabel. Nr. 131 geeft á en å één signaal; gelezen in het Portugees is `.--.-` Á.",
                },
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ en Ú hebben geen signaal; ze worden zonder hun diakritische tekens verzonden en als die letters teruggelezen. In de geldende wetten van Portugal of Brazilië vonden we geen signalen voor ze.",
                },
                { chart: "sentAs" },
                {
                    p: "Het Braziliaanse telegraafreglement van 1901 (decreet nr. 4.053, art. 138) gaf onder de letters van de internationale code nog twee ‘in de binnenlandse dienst’: ç `-.-..` en ão `..-.-`. Latere reglementen hebben ze niet. Het post- en telecommunicatiereglement van 1951 (decreet nr. 29.151, art. 161; in 1979 ingetrokken) noemt als letters van een telegram A tot Z en laat de accenten van letters weg waar het apparaat ze niet kan weergeven. Het Portugese telegraafreglement van 1922 (decreet nr. 8.069, art. 195) staat alleen de signalen toe die voor de internationale dienst zijn toegelaten, en geen vervanging of wijziging ervan. Daarom laat de vertaler de signalen van 1901 weg en verzendt hij Ç als C en Ã als A.",
                },
                PLAIN,
                { h: "Bronnen" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Portugees ministerie van Communicatie, Diário do Governo, 30 november 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "Nr. 131 (p. 2628) — letters en signalen tussen landen die ze aanvaarden",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Decreet van de president van Brazilië — het wetgevingsportaal van de Federale Senaat. De tabel werd gelezen in de scan van ‘Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901’, deel II, p. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Art. 138 — de signalen van het morseapparaat; ‘No serviço interior tem mais’, ç en ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Portugees ministerie van Handel en Communicatie, Diário do Govêrno, reeks I, nr. 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Art. 195 (p. 280) — alleen de signalen die voor de internationale dienst zijn toegelaten, zonder vervanging of wijziging",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Duits",
            summary: "Telegraafreglement van de ITU (1958), nr. 131",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De signalen van de Duitse letters die de internationale standaard (ITU-R M.1677-1) mist — Ä, Ö, Ü en CH — volgen nr. 131 van het Telegraafreglement van de ITU (Genève, 1958). De andere letters, de cijfers, leestekens en timing zijn die van de internationale standaard. In de wetten van Duitsland vonden we geen tabel van morseletters.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Daarvan neemt de vertaler de Duitse letters Ä, Ö, Ü en CH op in de Duitse tabel. Æ en Ø worden verzonden met de signalen van Ä en Ö, die nr. 131 ze geeft, en teruggelezen als Ä en Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Geen van de morsedocumenten die we lazen, heeft een signaal voor ß. De officiële regels van de Duitse spelling (‘Amtliches Regelwerk der deutschen Rechtschreibung’, 2024), § 25 E2, zeggen: schrijf ss waar ß niet beschikbaar is. De vertaler volgt dit, verzendt ß als twee s en leest het terug als SS. Dat SS in hoofdletters mag worden geschreven, staat in E3 van dezelfde regels.",
                },
                { chart: "sentAs" },
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "Letters met diakritische tekens die de Duitse tabel mist, zoals Á en Ñ, worden zonder hun diakritische tekens verzonden.",
                },
                PLAIN,
                { h: "Bronnen" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Raad voor de Duitse Spelling (Rat für deutsche Rechtschreibung) — het exemplaar van het ministerie van Onderwijs van Nedersaksen",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss waar ß niet beschikbaar is; E3, SS in hoofdletters",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Pools",
            summary: "Pools ministerie van Posterijen en Telegrafie, beschikking van 1919",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De signalen van de Poolse letters Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż en Ź volgen de beschikking van het Poolse ministerie van Posterijen en Telegrafie van 12 september 1919, ‘Aanvulling op het telegraafalfabet voor morseapparaten’ (nr. 22515/265/VIII). Omdat het morsealfabet van de internationale telegraafreglementen deze negen Poolse letters miste, wat de woorden van telegrammen verminkte, liet de beschikking hun signalen gebruiken in binnenlandse telegrammen. Poolse telegrammen naar het buitenland moesten nog steeds in het internationale alfabet worden verzonden.",
                },
                { chart: "letters" },
                {
                    p: "Het telegrafiehandboek van W. Jasiński, rond 1929 uitgegeven door de Directie van Posterijen en Telegrafie in Warschau, citeert de beschikking en drukt een ‘Pools-Latijns alfabet van morsetelegraaftekens (37)’: de internationale letters, deze negen, en CH en Ü, waarbij Ą en Ä, Ę en É, Ó en Ö elk op één plaats staan. De Poolse tabel van de vertaler volgt deze 37: Ä, É en Ö worden verzonden met de signalen van Ą, Ę en Ó, en teruggelezen als Ą, Ę en Ó.",
                },
                {
                    p: "De signalen van Ą, Ń en Ó zijn die van de optionele letters Ä, Ñ en Ö van de ITU, en dat van Ę is dat van de internationale É. Ć, Ł, Ś, Ż en Ź hebben signalen die geen andere tabel heeft. Kies daarom, wanneer morsecode terug in tekst wordt omgezet, onder ‘Taal van de morsecode’ de taal waarin hij gelezen wordt. De cijfers, leestekens en timing zijn die van de internationale standaard (ITU-R M.1677-1).",
                },
                CH,
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "Elke Poolse letter heeft een signaal. Letters van andere talen met diakritische tekens die de Poolse tabel mist, zoals Á en Ñ, worden zonder hun diakritische tekens verzonden.",
                },
                PLAIN,
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Pools ministerie van Posterijen en Telegrafie, 12 september 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 nr. 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Item 4 (p. 7) — de signalen van de negen letters, voor binnenlands verkeer",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Directie van Posterijen en Telegrafie in Warschau, rond 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "p. 7, de beschikking van 1919; p. 9, ‘Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)’",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Nederlands",
            summary: "Telegraafreglement van de ITU (1958), nr. 131",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De signalen van de Nederlandse letters die de internationale standaard (ITU-R M.1677-1) mist — Ä, Ö en Ü — volgen nr. 131 van het Telegraafreglement van de ITU (Genève, 1958). Nederland publiceerde dit reglement in de Franse oorspronkelijke tekst en een Nederlandse vertaling in het Tractatenblad 1959 nr. 190, met dezelfde tabel in nr. 131. É en de andere letters, de cijfers, leestekens en timing zijn die van de internationale standaard.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Daarvan neemt de vertaler Ä, Ö en Ü op in de Nederlandse tabel. Æ en Ø worden verzonden met de signalen van Ä en Ö, die nr. 131 ze geeft, en teruggelezen als Ä en Ö.",
                },
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "Ë en Ï hebben geen signaal; ze worden verzonden als E en I, zonder hun diakritische tekens, en als die teruggelezen. Hetzelfde geldt voor andere letters met accent, zoals È en Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Bronnen" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Koninkrijk der Nederlanden, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "Nr. 131 (p. 211) — de Franse oorspronkelijke tekst en de Nederlandse vertaling",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Zweeds",
            summary: "Telegraafreglement van de ITU (1958), nr. 131",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De signalen van de Zweedse letters Å, Ä en Ö volgen nr. 131 van het Telegraafreglement van de ITU (Genève, 1958). É en de andere letters, de cijfers, leestekens en timing zijn die van de internationale standaard (ITU-R M.1677-1). In de wetten van Zweden vonden we geen tabel van morseletters.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Daarvan neemt de vertaler Å, Ä en Ö op in de Zweedse tabel. Nr. 131 geeft á en å één signaal; gelezen in het Zweeds is `.--.-` Å. Æ en Ø worden verzonden met de signalen van Ä en Ö, die nr. 131 ze geeft, en teruggelezen als Ä en Ö.",
                },
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "Elke Zweedse letter heeft een signaal. Letters met diakritische tekens die de Zweedse tabel mist, zoals Á en Ü, worden zonder hun diakritische tekens verzonden.",
                },
                PLAIN,
                { h: "Bronnen" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Turks",
            summary:
                "Telegraafreglement van de ITU (1958), nr. 131; module van het Turkse ministerie van Nationaal Onderwijs (2012)",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "De signalen van de Turkse letters Ö en Ü volgen nr. 131 van het Telegraafreglement van de ITU (Genève, 1958). Türkiye publiceerde dit reglement in zijn staatscourant (Resmî Gazete) nr. 12163 van 29 november 1965, in het Turks naast de Franse tekst, met dezelfde tabel in nr. 131. De andere letters, de cijfers, leestekens en timing zijn die van de internationale standaard (ITU-R M.1677-1).",
                },
                {
                    p: "Het signaal van Ş, `----`, volgt ‘Mors Kodlu Haberleşme’ (Communicatie in morsecode, 2012), een module voor het beroepsonderwijs van het ministerie van Nationaal Onderwijs (MEB) van Türkiye. De module zegt dat landen voor hun plaatselijke verkeer letters van hun eigen alfabet aan het morsealfabet toevoegden, en dat in Türkiye letters als Ş, Ö en Ü werden toegevoegd. De tabel in figuur 1.2 ervan heeft Ş `----`, Ö `---.` en Ü `..--`. ‘Haberleşme Teknikleri’ (Communicatietechnieken, 2015) van het ministerie heeft dezelfde figuur. De figuur zegt niet waar de tabel vandaan komt. In de wetten van Türkiye en in zijn staatscourant vonden we geen signaal voor Ş.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Daarvan neemt de vertaler Ö en Ü op in de Turkse tabel. Ø wordt verzonden met het signaal van Ö, dat nr. 131 het geeft, en teruggelezen als Ö.",
                },
                {
                    p: "`----` is in nr. 131 het signaal van CH, en de tabel in de staatscourant van Türkiye heeft het als ch. Het Turks schrijft geen ch. Gelezen in het Turks is `----` Ş.",
                },
                { h: "Letters die niet in de tabel staan" },
                {
                    p: "Ç en Ğ hebben geen signaal; ze worden verzonden als C en G, zonder hun diakritische tekens, en als die teruggelezen. Ook de tabel van het ministerie heeft geen regel voor Ç, Ğ of İ. De puntloze ı wordt verzonden met het signaal van I, `..`. In het Turks is de hoofdletter van ı I en de hoofdletter van i İ; beide worden verzonden als `..` en teruggelezen als I. Dit is een eigen keuze van de vertaler.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Bronnen" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Staatscourant van Türkiye — het besluit (Kararname) tot goedkeuring van het Telegraaf- en Telefoonreglement bij het Internationaal Telecommunicatieverdrag",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "Nr. 131 (p. 11) — letters en signalen tussen landen die ze aanvaarden, in het Turks naast de Franse tekst",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Turks ministerie van Nationaal Onderwijs (Millî Eğitim Bakanlığı), Ankara, 2012 — een module voor het beroepsonderwijs",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "p. 5, ‘ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir’; p. 6, figuur 1.2 ‘Mors alfabesi’",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Turks ministerie van Nationaal Onderwijs (Millî Eğitim Bakanlığı), Ankara, 2015 — een module voor het beroepsonderwijs",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Figuur 2.2 ‘Mors alfabesi’ — dezelfde tabel",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Vietnamees",
            summary: "Telegrafische spelling — decreet nr. 44-CP (1961) van de Regeringsraad van Vietnam, artikel 30",
            blocks: [
                { h: "Grondslag" },
                {
                    p: "We vonden geen document dat een morsetabel voor het Vietnamees vastlegt. De Vietnamese telegraafvoorschriften lieten een telegram dat zijn diakritische tekens niet schrijft, de letters met diakritische tekens en de toontekens uitschrijven met de letters A tot Z. De vertaler noemt die schrijfwijze de telegrafische spelling. Hij schrijft Vietnamese letters uit in de telegrafische spelling en verzendt ze met de signalen van de internationale standaard (ITU-R M.1677-1). De letters, cijfers, leestekens en timing zijn die van de internationale standaard.",
                },
                {
                    p: "De spelling is die van artikel 30 van het reglement over de exploitatie en het gebruik van telegraaf en telefoon, uitgevaardigd bij decreet nr. 44-CP van 24 april 1961 van de Regeringsraad van Vietnam (Hội đồng Chính phủ). Het artikel laat een in het Vietnamees geschreven telegram zijn diakritische tekens duidelijk dragen, of anders de letters hieronder gebruiken in plaats van de tekens.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Omdat đ als D wordt geschreven, wordt een d zonder teken als Z geschreven. Ư is W en ơ is OW, maar de twee samen, ươ, zijn WO. Zo gaat Việt Nam als VIEETJ NAM, Đức als DWCS, du lịch als ZU LICHJ en người als NGWOIF.",
                },
                { h: "De voorschriften vandaag" },
                {
                    p: "Dit reglement werd vervangen door dat van decreet nr. 94-CP (1973). Artikel 32 van het nieuwe zegt alleen dat een telegram in het Vietnamees diakritische tekens moet dragen of letters in plaats van de tekens moet gebruiken, en geeft de letters niet. De vertaler las beide decreten zoals een particuliere juridische database ze overneemt; een afbeelding van het staatsblad vonden we niet. Evenmin vonden we een geldende regel die deze spelling vastlegt: zo werd tekst verzonden in de tijd van de telegraaf, het is geen geldende regel.",
                },
                { h: "Wat de vertaler besliste" },
                {
                    p: "Wat het reglement niet zegt, heeft de vertaler beslist.",
                },
                {
                    list: [
                        "Waar de letter van een toonteken komt — het reglement zegt alleen dat een letter in plaats van een toonteken staat, niet waar die letter komt. De vertaler zet hem aan het eind van het woord: de letters van het woord blijven in de volgorde waarin ze geschreven worden, en de letter van de toon volgt erop (Hoàng als HOANGF). In woorden die met koppeltekens zijn verbonden, komt hij aan het eind van elk deel (Tổng-chủ-giáo als TOONGR-CHUR-GIAOS).",
                        "Tekst met woorden uit een andere taal — het reglement spreekt van een telegram dat in het Vietnamees is geschreven, en zegt niet wat er met woorden uit een andere taal gebeurt. Heeft een tekst helemaal geen Vietnamees teken, dan gaat de vertaler ervan uit dat er niets uit te schrijven is en verzendt hij hem zoals geschreven, zijn d als D (radio als RADIO). Heeft hij er ook maar één, dan neemt de vertaler de tekst als Vietnamees en verzendt hij elke d als Z, ook in een woord uit een andere taal (đài radio als DAIF RAZIO).",
                        "Alle tekst die naar morse gaat — het reglement gaat over telegrammen. De spelling ervan gebruiken voor alle tekst die naar morse gaat, is een eigen keuze van de vertaler.",
                    ],
                },
                {
                    p: "Morse wordt teruggelezen als de letters van de spelling: `...- .. . . - .---` is VIEETJ. We vonden geen document dat regels vastlegt om de spelling terug te zetten in letters met diakritische tekens. Of OO een Ô is of twee letters O, en of een S aan het eind van een woord een toon is of een letter, valt alleen te zien als je het woord kent, dus de vertaler zet het niet terug.",
                },
                {
                    p: "Letters worden in de telegrafische spelling uitgeschreven wanneer de ‘Taal van de morsecode’ Vietnamees is. Gelezen in een andere taal gaan Vietnamese letters zonder hun diakritische tekens (Việt als VIET). In het Vietnamees is É een E met de toon sắc, dus gaat hij als E en een S aan het eind van het woord, niet als de É `..-..` van de internationale standaard. Een letter met een teken dat het Vietnamees niet schrijft (Ñ, Ü), wordt zonder dat teken verzonden.",
                },
                {
                    p: "De vertaler neemt een reeks Latijnse letters als één woord. Waar woorden niet los geschreven zijn en er een twee toontekens heeft, komen beide letters op volgorde aan het eind ervan (Hànội als HANOOIFJ).",
                },
                { h: "Bronnen" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Regeringsraad (Hội đồng Chính phủ) van de Democratische Republiek Vietnam; in 1973 vervangen — zoals overgenomen door de particuliere juridische database caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artikel 30 van het reglement — de letters die in plaats van de tekens worden gebruikt",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Regeringsraad (Hội đồng Chính phủ) van de Democratische Republiek Vietnam — zoals overgenomen door de particuliere juridische database caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artikel 2 — vervangt het reglement van 1961; artikel 32 van het telegraafreglement, ‘phải đánh dấu hoặc dùng chữ cái thay dấu’",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Letters",
        figures: "Cijfers",
        marks: "Leestekens en tekens",
        signals: "Signalen",
        consonants: "Medeklinkers",
        vowels: "Klinkers",
        joined: "Letters verzonden als de letters waaruit ze bestaan",
        kana: "Kana",
        voiced: "Kana verzonden met ゛ of ゜",
        sentAs: "Letters die niet in de tabel staan, verzonden als een andere",
        tones: "Toontekens",
        signs: "Speciale tekens",
    },
    signals: {
        understood: "Begrepen",
        error: "Fout",
        invitationToTransmit: "Uitnodiging tot zenden",
        wait: "Wachten",
        endOfWork: "Einde van het werk",
        starting: "Startsignaal",
    },
    code: "Signaal",
    sameAs: "In de internationale code",
    madeOf: "Verzonden als",
};
