import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "Nr 131 i ITU:s telegrafreglemente (Genève, 1958) tillåter att följande bokstäver och signaler används ”i förbindelser mellan länder som godtar dem”: ä eller æ `.-.-`, á eller å `.--.-`, ch `----`, ñ `--.--`, ö eller ø `---.`, ü `..--`. De två bokstäver som förenas av ”eller” är en och samma signal; mottagaren kan inte avgöra vilken som sändes.",
    },
    {
        p: "I Brysselreglementet från 1928 fanns dessa bokstäver i tabellen över morsebokstäver. I Genèvereglementet från 1958 är de till för länder som godtar dem, och CCITT:s rekommendation F.1 (1980) har dem ”i förbindelser där användningen av vissa bokstäver med accent har godkänts genom särskild överenskommelse mellan förvaltningarna”. Dagens standard, ITU-R M.1677-1, har ingen av dem, bara e med accent (É). Av de ITU-dokument verktyget hittade är F.1 (1980) det senaste som tar upp dem.",
    },
    {
        p: "Deras signaler tillhör ingen internationell bokstav, men verktyget läser dem som varje språks egna bokstäver: `---.` är Ö på tyska och Ó på polska, och `.--.-` är Á på spanska och Å på svenska. När morsekod görs om till text väljer du därför språket den ska läsas på under ”Morsekodsspråk”.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH är bokstäverna c och h sända som en signal. Verktyget sänder ch i textrutan som c och h — så att ch på engelska och andra språk inte blir `----` — och läser `----` i morsekod som CH. CH-tangenten finns bland tangenterna när ”Tangenternas innehåll” är ”Per tecken” eller ”Båda”.",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Att sända en bokstav som tabellen saknar signal för som bokstaven utan diakritiska tecken är verktygets eget val. ITU:s reglementen tillåter bara bokstäverna i tabellen och säger inte hur andra ska sändas. Polens telegrafbestämmelser från 1931 (§ 88) lät latinska bokstäver med diakritiska tecken skrivas i ett telegram, men återges utan tecknen där det är svårt att sända dem; Brasiliens post- och telekommunikationsreglemente från 1951 (art. 161) lät bokstävernas accenter utelämnas där apparaten inte kunde återge dem; och ITU:s reglemente från 1958 (nr 89) låter e med accent sändas som e på skrivande telegrafapparater, inte i morsekod. Verktyget gör så med varje bokstav med diakritiska tecken. En bokstav som det valda språkets tabell saknar sänds utan sina diakritiska tecken även där ett annat språks tabell har en signal för den — på spanska sänds Ó som O, fast polskan har en signal för Ó. En bokstav som är en egen bokstav snarare än en bokstav med ett tecken på, till exempel Ł, behåller det: att skriva en sådan byter ”Morsekodsspråk” till ett språk som har den.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Internationella teleunionen (ITU), 1959 — ITU:s bibliotek och arkiv",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Art. 16, nr 131 (s. 21), bokstäver och signaler mellan länder som godtar dem; nr 89 (s. 15), e med accent på skrivande telegrafapparater",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Internationella telegrafunionens byrå (Bern), 1928 — ITU:s bibliotek och arkiv",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Avsnitt A, ”Signaux du code Morse” (s. 41) — ä, á eller å, ch, é, ñ, ö, ü i tabellen över bokstäver",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Internationella rådgivande kommittén för telegrafi och telefoni (CCITT), 1980 — ITU:s bibliotek och arkiv",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, ”Transmission of accented letters (other than e)” (s. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Internationella teleunionen (ITU), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Bokstäverna a–z och e med accent; siffror, skiljetecken och tidslängder",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Polens minister för post och telegraf, Dziennik Ustaw 1931 nr 36 pos. 275 — sejmens databas över rättsakter",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — latinska bokstäver med diakritiska tecken, utan dem där det är svårt att sända dem",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Dekret av Brasiliens president, upphävt 1979 — Brasiliens presidentkansli (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Art. 161 — ett telegrams bokstäver är A till Z; accenter som apparaten inte kan återge utelämnas (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in Swedish, made from the English.
export const sv: Explanation = {
    list: "Förklaringar per språk",
    pages: {
        international: {
            title: "Internationell (latinsk)",
            summary: "Standarden ITU-R M.1677-1",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Rekommendation ITU-R M.1677-1, ”International Morse code” (oktober 2009), från Internationella teleunionen (ITU): den standard som definierar den internationella morsekod som används i dag. Bokstäverna, siffrorna, skiljetecknen och signalerna i tabellerna nedan är hämtade ur dess avsnitt 1.1, och inget som den saknar har lagts till.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Två par delar signal. Multiplikationstecknet × sänds som bokstaven X, som rekommendationen säger (3.2), så `-..-` läses tillbaka som X. ”Uppmaning att sända” är signalen för K och läses tillbaka som K.",
                },
                {
                    p: "Ett tecken som rekommendationen inte har (! & $ ; % med flera) görs inte om till morsekod; det visas som `#` i morsekodsrutan. En signal som inte är något tecken visas som `#` i textrutan.",
                },
                {
                    p: "En latinsk bokstav med diakritiska tecken som rekommendationen inte har (à, ç, ñ, ö med flera) sänds utan sina tecken och läses tillbaka som den bokstaven — ß som ss (den tyska rättstavningens regel), đ som d, œ som o och e. Det här är verktygets eget val. Väljer man under ”Morsekodsspråk” ett språk som har en signal för bokstaven (tyska, spanska, polska med flera) sänds den med den signalen. En bokstav som är en egen bokstav snarare än en bokstav med ett tecken på, till exempel Ł, byter ”Morsekodsspråk” till ett språk som har den.",
                },
                { h: "Tidslängder" },
                {
                    p: "Avsnitt 2 i rekommendationen anger varje längd i punkter. Ett streck är tre punkter; mellanrummet mellan delarna i en bokstav är en punkt, mellan bokstäver tre, mellan ord sju. Verktyget spelar upp ljud med dessa längder, och när det läser en ljudfil, mikrofonen eller telegrafnyckeln skiljer det punkter från streck, och bokstäver från ord, efter samma proportioner.",
                },
                { h: "Hastighet" },
                {
                    p: "Rekommendationen anger ingen hastighet. Verktygets hastighet i ”ord per minut” räknar hur många gånger i minuten ordet PARIS skulle sändas. Med längderna ovan är PARIS 50 punkter långt, mellanrummet efter inräknat, så vid 20 ord per minut varar en punkt 60 millisekunder.",
                },
                { h: "Hur den skrivs" },
                {
                    p: "Rekommendationen säger inte hur morsekod skrivs ned i text. Verktyget skriver en punkt som `.` och ett streck som `-` (”Skrivsätt” byter till `·` `−`), sätter ett mellanslag mellan bokstäver och `/` mellan ord.",
                },
                {
                    p: "Morsekod som skrivs in i morsekodsrutan får också skrivas på andra sätt: punkter som `.` `·` `•`, streck som `-` `−` `–` `_`, ord åtskilda av `/`, `|` eller tre mellanslag eller fler.",
                },
                { h: "Källor" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationella teleunionen (ITU), oktober 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 bokstäver, siffror, skiljetecken och signaler; 2 tidslängder; 3.2 multiplikationstecknet",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Koreanska",
            summary: "Koreas föreskrift om radiostationer, bilaga 1",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Hangulbokstävernas signaler följer bilaga 1 till Republiken Koreas 「무선국의 운용 등에 관한 규정」 (föreskrift om drift av radiostationer, ett tillkännagivande från Centrala radioförvaltningskontoret), ”Morsekod för radiotelegrafi — A. Koreanska”: 14 konsonanter och 12 vokaler, 26 bokstäver i allt.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Var och en av de 26 signalerna är signalen för en latinsk bokstav i den internationella koden: `.-` är A i den internationella koden och ㅗ på koreanska. Signalen ensam kan inte avgöra vilken, så för att göra om morsekod till text väljer du språket den ska läsas på under ”Morsekodsspråk”.",
                },
                { h: "Dubbla konsonanter, sammansatta vokaler, slutkluster" },
                {
                    p: "Föreskriftens tabell har ingen signal för ㄲ ㄸ ㅃ ㅆ ㅉ, och inte heller för ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. Den koreanska rättstavningen (한글 맞춤법), artikel 4, anmärkning 1, räknar upp dessa som bokstäver ”som skrivs genom att två eller flera bokstäver kombineras”. Därför sänder verktyget var och en som de bokstäver den består av, i skrivordning. Ett slutkluster (ㄳ ㄺ och liknande) är två konsonanter skrivna tillsammans och sänds på samma sätt.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ och ㅔ har signaler i föreskriften, så ㅙ sänds som ㅗ ㅐ och ㅞ som ㅜ ㅔ.",
                },
                { h: "Mellan stavelser" },
                {
                    p: "Föreskriften anger inte mellanrummet mellan stavelser. Den koreanska utgåvan av International Amateur Radio Unions (IARU) ”Ethics and Operating Procedures for the Radio Amateur” har en översättarnot: ”för hangul, lämna fem punkter mellan ett tecken och nästa”. Verktyget följer den: tre punkter mellan bokstäver, som mellan bokstäver i den internationella koden; fem mellan stavelser; sju mellan ord. Nedskrivna står stavelser två mellanslag isär.",
                },
                {
                    p: "Morsekod utan mellanrum mellan stavelser samlas ihop till stavelser bokstav för bokstav, så som ett koreanskt tangentbord sätter ihop bokstäver som skrivs efter varandra. Ett ord med dubbel konsonant kan då bli något annat: `-.- . .-- .-- .` kan vara 아빠 eller 압바. Morsekod med mellanrum mellan stavelserna kommer tillbaka som den var, utan något att gissa.",
                },
                { h: "Koreanska blandat med latinska bokstäver" },
                {
                    p: "Föreskriften har ingen signal för att växla från koreanska till latinska bokstäver inom ett meddelande. Eftersom samma signal är en annan bokstav i varje tabell kan mottagaren av en blandad text som sänts utan markering inte avgöra var de latinska bokstäverna börjar.",
                },
                {
                    p: "Därför sätter verktyget `-.-.-` där texten växlar från hangul till latinska bokstäver eller tillbaka, och när det läser morsekod byter det tabell där det möter den signalen. I ITU-R M.1677-1 är det startsignalen, som sänds ”före varje sändning”, och i föreskriftens bilaga 1 ”signalen för att inleda förbindelse”. Den är ingen bokstav i någon av tabellerna och kan därför inte tas för en. Föreskriften anger inte den här markeringen: det är verktygets eget sätt.",
                },
                {
                    p: "Siffror och skiljetecken har samma signaler i båda, så de kräver inget byte av tabell. Tangenten ”Hangul/latin”, som finns bland tangenterna när ”Tangenternas innehåll” är ”Per tecken” eller ”Båda”, sätter in signalen och byter tangenterna till de andra bokstäverna.",
                },
                { h: "Siffror och skiljetecken" },
                {
                    p: "Läst som koreanska är siffror och skiljetecken den internationella standardens (ITU-R M.1677-1). Var och en är fem eller sex punkter och streck lång, så ingen tas för en hangulbokstav, som har fyra eller färre.",
                },
                { h: "Källor" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Föreskrift om drift av radiostationer)",
                            by: "Centrala radioförvaltningskontoret, Republiken Korea — Korea Law Information Center",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Bilaga 1, ”1. Morsekod för radiotelegrafi”, A. Koreanska; ”signalen för att inleda förbindelse” bland dess tecken",
                        },
                        {
                            title: "한글 맞춤법 (Koreansk rättstavning)",
                            by: "Kultur-, idrotts- och turistministeriets tillkännagivande 2017-12 — National Institute of Korean Language",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Artikel 4, anmärkning 1: bokstäver som skrivs genom att två eller flera bokstäver kombineras",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, koreansk utgåva)",
                            by: "International Amateur Radio Union (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Sidan 25, översättarens not om mellanrummet mellan hangultecken",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationella teleunionen (ITU), oktober 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Startsignalen; siffror och skiljetecken",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Japanska",
            summary: "Regler för drift av radiostationer, bilagd tabell 1",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Kanans signaler följer Japans 「無線局運用規則」 (regler för drift av radiostationer, Radioregleringskommissionens regel nr 17 från 1950). Dess artikel 12 gör morsekoden i bilagd tabell 1 till koden för morseradio, och tabellens ”1 和文” (japansk text) ger signaler till 48 kana, tonandemärket (゛) och halvtonandemärket (゜), siffrorna och fem tecken.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Kanan delar också sina signaler med den internationella koden: `.-` är A i den internationella koden och イ på japanska. För att göra om morsekod till text väljer du därför språket den ska läsas på under ”Morsekodsspråk”.",
                },
                {
                    p: "Siffrorna har de internationella signalerna. Tabellen skriver dem 一 … 〇; verktyget sänder 一 … 〇 och 1 … 0 likadant och läser tillbaka dem som 1 … 0.",
                },
                { h: "Tonande kana, små kana, hiragana" },
                {
                    p: "I tabellen är tonandemärket (゛) och halvtonandemärket (゜) tecken med egna signaler. Därför sänder verktyget ガ som カ och ゛, パ som ハ och ゜, och när morsekod läses tillbaka fogar det ett ゛ eller ゜ till kanan före. Även Unicode delar upp ガ i カ och tonandemärket (kanonisk dekomposition).",
                },
                { chart: "voiced" },
                {
                    p: "Tabellens kana är katakana, och den har inga små kana (ッ ャ ュ ョ och liknande). Verktyget sänder hiragana som katakana och små kana som fullstora, så がっこう läses tillbaka som ガツコウ.",
                },
                {
                    p: "Kanji, punkten `。` och den öppnande klammern `「` finns inte i tabellen och visas som `#`. Kanji måste skrivas som de kana de läses som.",
                },
                { h: "Japanska blandat med latinska bokstäver" },
                {
                    p: "Reglernas bilagda tabell 2 ger, bland förkortningarna som bara används inrikes, ホレ (”本文”, texten) och ラタ (”和文通報の終了又は訂正”, slutet på ett japanskt meddelande, eller en rättelse), och säger att en förkortning med ett streck över sänds som en signal. Enligt artikel 29 slutar ett japanskt meddelande med ラタ.",
                },
                {
                    p: "Därför sätter verktyget ラタ `...-.` där texten växlar från kana till latinska bokstäver, och ホレ `-..---` där den växlar tillbaka, och när det läser morsekod byter det tabell där det möter dem. Till skillnad från koreanskans är detta signaler i reglerna; att använda dem för att byta skrift inom en text är verktygets eget sätt. Det lägger inte till ラタ i slutet av ett meddelande.",
                },
                {
                    p: "Reglerna som de först utfärdades 1950 hade en egen förkortning för att växla mellan japansk och europeisk text, ツツ (「和欧文切替符号」). De gällande reglerna har den inte längre, så verktyget använder ラタ och ホレ, som de har.",
                },
                {
                    p: "Siffrorna, och de internationella skiljetecken vars signaler inte är någon kanas (, : ? ' - @), kräver inget byte av tabell. Ett skiljetecken som delar signal med en kana eller ett tecken sänds efter ラタ: den internationella punkten `.-.-.-` är 、 på japanska.",
                },
                {
                    p: "Tangenterna ”Till latinska” och ”Till kana”, som finns bland tangenterna när ”Tangenternas innehåll” är ”Per tecken” eller ”Båda”, sätter in dessa signaler. Kanatangenterna är ordnade i stavelseschemats ordning (gojūon).",
                },
                { h: "Tidslängder" },
                {
                    p: "Anmärkningarna till bilagd tabell 1 anger samma längder som den internationella standarden: ett streck är tre punkter; mellanrummet mellan delarna i en signal är en punkt, mellan signaler tre, mellan ord sju.",
                },
                { h: "Källor" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Regler för drift av radiostationer)",
                            by: "Radioregleringskommissionens regel nr 17 från 1950 — e-Gov Law Search, Japan",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Artikel 12; bilagd tabell 1, ”1 和文” och dess anmärkningar; bilagd tabell 2, ”2 (2) förkortningar endast för inrikes bruk”, ホレ och ラタ; artikel 29, stycke 3",
                        },
                        {
                            title: "官報 号外第126号 (Officiell kungörelsetidning, extranummer 126, 30 november 1950)",
                            by: "Finansministeriets tryckeribyrå — National Diet Library Digital Collections",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "Reglerna som de utfärdades: förkortningen ツツ, 「和欧文切替符号」, i bilagd tabell 2 (s. 42). Tabellen 和文 i bilagd tabell 1 (s. 32–33) är densamma som i dag",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Unicode Consortium",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, uppdelad som 30AB (カ) 3099 (tonandemärke)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Kinesiska (förenklad)",
            summary: "Fyrsiffriga nummer — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Ett kinesiskt telegram sänder hantecken som nummer. En kodbok ger varje tecken ett fyrsiffrigt nummer, och de fyra siffrorna sänds i stället för tecknet. Nr 142 i ITU:s telegrafreglemente (Genève, 1958) tillåter att texten i ett telegram som kommer från eller ska till Kina uttrycks helt med grupper om fyra siffror hämtade ur den officiella telegrafordboken. Verktyget gör om ett hantecken till de fyra siffrorna i dess nummer och sänder dem med den internationella standardens siffersignaler (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Numren är de i 标准电码本 (修订本) (人民邮电出版社, 1983). Boken har ett fyrsiffrigt nummer och ett hantecken i varje ruta. Rutorna innehåller förenklade former (电 7193, 报 1032), men några innehåller en form som inte är förenklad, till exempel 並 (0017). Verktygets tabell har 7 078 tecken.",
                },
                {
                    p: "De fyra siffrorna för ett tecken sänds som ett eget ord, med ett ordmellanrum före och efter. 电报 är 7193 1032, vilket i morsekod är de två orden `--... .---- ----. ...--` och `.---- ----- ...-- ..---`.",
                },
                { h: "Var numren kommer ifrån" },
                {
                    p: "Numren är hämtade ur egenskapen kMainlandTelegraph i Unicodes handatabas (Unihan, Unicode 18.0). Det är en provisorisk egenskap (Provisional), inte en normativ del av Unicodestandarden. Enligt Unicodes beskrivning (UAX #38) kommer dess värden från en konverteringstabell som gavs ut 1984, och 2018 rättades de mot den här boken (Unicodedokument L2/18-096). Verktyget jämförde två sidor ur boken som återges i det dokumentet (0000–0099 och 3200–3299) med sin tabell, ruta för ruta, och fann dem lika. Det jämförde inte hela boken.",
                },
                { h: "Kodboken" },
                {
                    p: "Det här är tabellen verktyget använder. Den är hopfälld tusen nummer åt gången; utfälld är varje tabell om hundra en sida i boken. En rads tre siffror och siffran ovanför en ruta bildar rutans nummer.",
                },
                { codebook: true },
                { h: "Vad verktyget har bestämt" },
                {
                    list: [
                        "Tillbakaläsning — ett ord av fyra siffror och inget annat läses som det tecken boken har vid det numret, och förblir siffror där boken inte har något. Ett fyrsiffrigt tal som skrivs i texten läses också som ett tecken där boken har ett vid det numret: inget av de dokument verktyget har läst har en signal som skiljer ett tal från ett teckens nummer.",
                        "Mellanslag intill ett hantecken — vid tillbakaläsning står ett hantecken direkt intill det som står före och efter. Ett mellanslag som skrivits intill ett sådant kommer inte tillbaka.",
                        "Latinska bokstäver, siffror och skiljetecken — sänds med den internationella standardens signaler. 。 sänds som punkt, 、 som komma och 「」 『』 som citattecken (tabellen nedan), och de läses tillbaka som de internationella tecknen.",
                        "Tecken som boken saknar — ett hantecken utan nummer blir `#`. Förenklade och traditionella former sänds inte i stället för varandra. Där texten har tecken som den här boken saknar och boken för ”繁體中文” läser mer av texten byter ”Morsekodsspråk” till den.",
                        "Text på japanska eller koreanska — medan ”Morsekodsspråk” är japanska eller koreanska, och där texten har kana eller hangul, sänds hantecken inte med dessa nummer: de är också de språkens tecken.",
                        "Koderna på tre bokstäver och de förkortade siffrorna — boken ger också varje ruta en kod av tre latinska bokstäver, och nr 125–126 i ITU:s telegrafreglemente (1958) tillät förkortade siffersignaler i ett telegram som bara består av siffror. Verktyget använder ingetdera: ett hantecken sänds med sitt fyrsiffriga nummer och en siffra med signalerna i tabellen ovan.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Källor" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, nr 142 — grupper om fyra siffror i telegram som kommer från eller ska till Kina; art. 16, nr 124–126 — siffror och de förkortade siffersignalerna",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — varje teckens nummer",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Beskrivningen av kMainlandTelegraph — en provisorisk egenskap, härledd ur en konverteringstabell från 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, dokument L2/18-096 från Unicode Technical Committee, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "Värdena rättade mot boken, och bilder av dess sidor",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — katalogpost hos National Diet Library, Japan",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "Bokens katalogpost — vem som sammanställde den, förlag och år",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Kinesiska (traditionell)",
            summary: "Fyrsiffriga nummer — 電碼新編, 1976",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Ett kinesiskt telegram sänder hantecken som nummer. En kodbok ger varje tecken ett fyrsiffrigt nummer, och de fyra siffrorna sänds i stället för tecknet. Nr 142 i ITU:s telegrafreglemente (Genève, 1958) tillåter att texten i ett telegram som kommer från eller ska till Kina uttrycks helt med grupper om fyra siffror hämtade ur den officiella telegrafordboken. Verktyget gör om ett hantecken till de fyra siffrorna i dess nummer och sänder dem med den internationella standardens siffersignaler (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Numren är de i 電碼新編 (1976). Så benämner Unicodes dokument boken; verktyget kunde inte fastställa dess förlag. Boken har ett fyrsiffrigt nummer och ett hantecken i varje ruta. Rutorna innehåller traditionella former (電 7193, 報 1032). Verktygets tabell har 9 026 tecken.",
                },
                {
                    p: "De fyra siffrorna för ett tecken sänds som ett eget ord, med ett ordmellanrum före och efter. 電報 är 7193 1032, vilket i morsekod är de två orden `--... .---- ----. ...--` och `.---- ----- ...-- ..---`.",
                },
                { h: "Var numren kommer ifrån" },
                {
                    p: "Numren är hämtade ur egenskapen kTaiwanTelegraph i Unicodes handatabas (Unihan, Unicode 18.0). Det är en provisorisk egenskap (Provisional), inte en normativ del av Unicodestandarden. Enligt Unicodes beskrivning (UAX #38) kommer dess värden från en konverteringstabell som gavs ut 1984, och 2018 rättades de mot den här boken (Unicodedokument L2/18-289). Verktyget jämförde två sidor ur boken som återges i det dokumentet (0000–0099 och 3900–3999) med sin tabell, ruta för ruta, och fann dem lika. Det jämförde inte hela boken.",
                },
                { h: "Kodboken" },
                {
                    p: "Det här är tabellen verktyget använder. Den är hopfälld tusen nummer åt gången; utfälld är varje tabell om hundra en sida i boken. En rads tre siffror och siffran ovanför en ruta bildar rutans nummer.",
                },
                { codebook: true },
                { h: "Vad verktyget har bestämt" },
                {
                    list: [
                        "Tillbakaläsning — ett ord av fyra siffror och inget annat läses som det tecken boken har vid det numret, och förblir siffror där boken inte har något. Ett fyrsiffrigt tal som skrivs i texten läses också som ett tecken där boken har ett vid det numret: inget av de dokument verktyget har läst har en signal som skiljer ett tal från ett teckens nummer.",
                        "Mellanslag intill ett hantecken — vid tillbakaläsning står ett hantecken direkt intill det som står före och efter. Ett mellanslag som skrivits intill ett sådant kommer inte tillbaka.",
                        "Latinska bokstäver, siffror och skiljetecken — sänds med den internationella standardens signaler. 。 sänds som punkt, 、 som komma och 「」 『』 som citattecken (tabellen nedan), och de läses tillbaka som de internationella tecknen.",
                        "Bokens former och dagens — i 61 rutor är den form boken tryckte inte den som skrivs i dag (爲 3634, 説 6141, 戸 2073 med flera). De rutorna läses som dagens form (為, 說, 戶), och bokens form sänds med samma nummer. Dagens form är det tecken som konverteringstabellerna för CNS 11643 har vid rutan. Rutorna 0066 och 2210 innehåller en annan form av ett tecken som har en egen ruta (况 0400, 拼 2178): de läses som det tecknet, som sänds som 0400 och 2178.",
                        "Tecken som boken saknar — ett hantecken utan nummer blir `#`. Förenklade och traditionella former sänds inte i stället för varandra. Där texten har tecken som den här boken saknar och boken för ”简体中文” läser mer av texten byter ”Morsekodsspråk” till den.",
                        "Text på japanska eller koreanska — medan ”Morsekodsspråk” är japanska eller koreanska, och där texten har kana eller hangul, sänds hantecken inte med dessa nummer: de är också de språkens tecken.",
                        "Koderna på tre bokstäver och de förkortade siffrorna — boken ger också varje ruta en kod av tre latinska bokstäver, och nr 125–126 i ITU:s telegrafreglemente (1958) tillät förkortade siffersignaler i ett telegram som bara består av siffror. Verktyget använder ingetdera: ett hantecken sänds med sitt fyrsiffriga nummer och en siffra med signalerna i tabellen ovan.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Källor" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, nr 142 — grupper om fyra siffror i telegram som kommer från eller ska till Kina; art. 16, nr 124–126 — siffror och de förkortade siffersignalerna",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — varje teckens nummer",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Beskrivningen av kTaiwanTelegraph — en provisorisk egenskap, härledd ur en konverteringstabell från 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, dokument L2/18-289 från Unicode Technical Committee, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "Värdena rättade mot boken, och bilder av dess sidor",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Ministeriet för digitala frågor), 2026 — öppna data under Open Government Data License, version 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "De former som skrivs i dag vid rutorna 0000–7902 — 61 rutor läses som dessa former",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Ryska",
            summary: "Sovjetunionens vägledning för civilflyget (1974), bilaga 4",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "De kyrilliska signalerna följer bilaga 4, ”Signaler i den internationella morsekoden”, i vägledningen för internationell flygtelekommunikation (Методические указания по вопросам международной авиационной электросвязи) som Sovjetunionens civilflygministerium godkände 1973 och gav ut 1974. Dess tabell skriver varje rysk bokstav bredvid den latinska bokstav som har samma signal och ger signaler till 31 ryska bokstäver.",
                },
                {
                    p: "De ryska signalerna anpassades till de latinska genom en kejserlig förordning av den 21 juni 1856. Den lät tabellen över telegraftecken ersättas från den 1 september samma år av en ny, i vilken, står det, de ryska bokstäver som är desamma som latinska så långt möjligt visas med samma tecken. De trettio bokstäver som både den tabellen och vägledningen har bär samma signaler. I tabellen från 1856 tillhör `..-..` Ѣ, och det finns inget Э.",
                },
                { chart: "letters" },
                {
                    p: "Vi hittade ingen tabell över de kyrilliska signalerna i Rysslands gällande lagar. Det ryska idrottsministeriets regler för radiosport (2022) definierar morsekod som punkter och streck enligt ITU-R M.1677-1 och låter radiogram skrivas med latinska eller kyrilliska bokstäver, men ger ingen tabell för kyrilliska. Därför följer bokstäverna vägledningens tabell.",
                },
                {
                    p: "De ryska bokstävernas signaler är de latinska bokstävernas signaler. `.--` är W i den internationella koden och В på ryska. När morsekod görs om till text väljer du därför språket den ska läsas på under ”Morsekodsspråk”.",
                },
                { h: "Bokstäver som saknas i tabellen — Ё och Ъ" },
                {
                    p: "Vägledningens tabell har inget Ё och inget Ъ. Verktyget sänder Ё med signalen för Е och skriver Е vid tillbakaläsning. Det här är verktygets eget val.",
                },
                {
                    p: "Inte heller tabellen från 1856 har Ъ. En lärobok för den sovjetiska flottan från försvarsmaktens förlag, ”Наблюдение и связь на военном корабле” (observation och samband på ett örlogsfartyg, 1949), och USA:s krigsdepartements handbok TM 11-459 (1943) skriver båda Ъ som `.--.-.` i sina tabeller över rysk morsekod, och verktyget följer dem. Den signalen är @ i den internationella koden, så på ryska sänds @ efter ett byte av tabell.",
                },
                { h: "Siffror och skiljetecken" },
                {
                    p: "Siffrorna är de internationella. Vägledningens tabell skriver punkten som `......`, kommat som `.-.-.-`, utropstecknet som `--..--`, parenteser som `-.--.-` och semikolonet som `-.-.-.`, och märker dessa fem ”används endast i Sovjetunionen”. Det kommat är den internationella punkten, och det utropstecknet det internationella kommat.",
                },
                {
                    p: "Verktyget sänder skiljetecken så som den internationella standarden (ITU-R M.1677-1) har dem, eftersom dagens regler för radiosport definierar morsekod genom den standarden. Så `.-.-.-` är en punkt även på ryska.",
                },
                { h: "Ryska blandat med latinska bokstäver" },
                {
                    p: "Inget av de dokument vi läste har en signal för att växla mellan ryska och latinska bokstäver inom ett meddelande. Verktyget gör som för koreanska: det sätter `-.-.-` där texten växlar mellan kyrilliska och latinska bokstäver, och när det läser morsekod byter det tabell vid den signalen. Det är den internationella standardens startsignal och ingen bokstav i någon av tabellerna. Det här är verktygets eget sätt. Siffror och skiljetecken kräver inget byte av tabell.",
                },
                {
                    p: "Tangenterna ”Till latinska” och ”Till kyrilliska”, som finns bland tangenterna när ”Tangenternas innehåll” är ”Per tecken” eller ”Båda”, sätter in den här signalen. De ryska bokstavstangenterna är ordnade som på ett ryskt tangentbord (ЙЦУКЕН).",
                },
                { h: "Tidslängder" },
                {
                    p: "Regel 18.1.2.4 i reglerna för radiosport anger samma längder som den internationella standarden: punkter och streck förhåller sig som 1 till 3; mellanrummet inom en signal är en punkt, mellan signaler tre, mellan ord sju.",
                },
                { h: "Källor" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Sovjetunionens civilflygministerium, 1974 — skanning på Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Bilaga 4, ”Сигналы международного кода Морзе” (s. 94) — 31 ryska bokstäver, och skiljetecknen som ”används endast i Sovjetunionen”",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Ryska imperiets fullständiga lagsamling, andra serien, band 31, del 1)",
                            by: "Ryska imperiet, 1856 — elektroniska biblioteket vid Rysslands statliga offentliga historiska bibliotek",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "Nr 30631 av den 21 juni 1856, ”О введении в Русской телеграфной азбуке единообразных знаков с иностранною” (s. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (samma band, del 2)",
                            by: "Ryska imperiet, 1856 — elektroniska biblioteket vid Rysslands statliga offentliga historiska bibliotek",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "Tabellen till nr 30631, ”Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук” (s. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Regler för radiosport)",
                            by: "Order nr 230 av den 28 mars 2022 från Rysslands idrottsministerium",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, definition av morsekod; 18.1.2.4, tidslängder; 18.2.4.29, radiogram med kyrilliska bokstäver",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "USA:s krigsdepartement, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Bilaga VII, 2 ”Russian Morse characters” (s. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (3:e upplagan)",
                            by: "S. N. Archipov — Militärförlaget vid Sovjetunionens försvarsministerium, 1949 — skanning på Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Bilaga II, ”Азбука Морзе” (s. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Arabiska",
            summary: "USA:s krigsdepartements handbok TM 11-459 (1943)",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Vi hittade ingen tabell över arabisk morsekod i arabstaternas lagar, föreskrifter eller standarder, eller i Internationella teleunionens (ITU) dokument. ITU-R M.1677-1 har bara latinska bokstäver, även i sin arabiska utgåva. Därför följer de arabiska signalerna bilaga VII, 3 ”Arabic Morse characters”, i handboken TM 11-459, ”Instructions for Learning International Morse Characters”, som USA:s krigsdepartement gav ut 1943.",
                },
                {
                    p: "Den tabellen är samma teckning, ända ner till formerna på de handritade bokstäverna, som den i W. H. Worrells artikel ”The Arabic Telegraphic Alphabet” i QST, tidskriften för American Radio Relay League (ARRL), januari 1943 — två tryck av en tabell, inte två tabeller som bekräftar varandra. Artikeln säger att tabellen kom från telegrafisten vid en telegrafstation i Övre Egypten våren 1936. Det är inte en tabell som kontrollerats mot ett dokument från en arabstat.",
                },
                {
                    p: "Utöver den tabellen ger en artikel av lingvisten A. N. Tucker i tidskriften Bantu Studies, mars 1936, signalerna för åtta bokstäver — ا ء ي خ ط ث ص ض — som exempel på ”systemet för att sända arabiska i Egypten och Sudan”. Alla åtta är desamma som i den här tabellen. Det är en artikel i en vetenskaplig tidskrift, inte en föreskrift eller en handbok.",
                },
                { chart: "letters" },
                {
                    p: "Tabellen ger signaler till de 28 arabiska bokstäverna och hamza ء. Alla utom ز `---.`, ش `----` och ع `.-.-` delar sina signaler med internationella bokstäver. `.-` är A i den internationella koden och ا på arabiska. När morsekod görs om till text väljer du därför språket den ska läsas på under ”Morsekodsspråk”.",
                },
                { p: "Tabellen trycker bokstaven för y, ī som ى. Verktyget skriver den ي." },
                {
                    p: "I rutan för `...-` ritar båda trycken bokstaven som ص, utan punkt, med ḍ i latinska bokstäver bredvid. QST rättade detta i mars 1943: bokstaven ska ha en punkt över sig, som gått förlorad någonstans på vägen till tryckeriet. Handboken trycker den punkten över d:et bredvid bokstaven, inte över den arabiska bokstaven. Därför skriver verktyget den här rutan som ض — som Tuckers artikel gör för `...-`.",
                },
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "Tabellen har inget ة, inga bokstäver som bär hamza (أ إ آ ؤ ئ) och inget ى i slutställning. Verktyget sänder var och en som den bokstav den skrivs på: ة som ه, أ إ آ som ا, ؤ som و, ئ och ى som ي. Vid tillbakaläsning skrivs den bokstaven. Det här är verktygets eget val.",
                },
                { chart: "sentAs" },
                {
                    p: "Korta vokaltecken (ـَ ـُ ـِ och liknande) och utdragningstecknet ـ sänds inte. QST-artikeln säger att de korta vokalerna, fast de behövs för betydelsen, utelämnas eftersom den som läser språket fyller i dem utifrån sammanhanget.",
                },
                { h: "Siffror och skiljetecken" },
                {
                    p: "Inget av dokumenten tar upp siffror eller skiljetecken. Verktyget sänder dem så som den internationella standarden (ITU-R M.1677-1) har dem. De arabisk-indiska siffrorna (٠ … ٩) sänds med signalerna för 0 … 9 och läses tillbaka som 0 … 9. Det arabiska kommat ، och frågetecknet ؟ sänds som det internationella kommat och frågetecknet och läses tillbaka som , och ?. ؛, som den internationella koden saknar, visas som `#`. Det här är verktygets eget val.",
                },
                { chart: "figures" },
                { h: "Arabiska blandat med latinska bokstäver" },
                {
                    p: "Inget av dokumenten har en signal för att växla mellan arabiska och latinska bokstäver inom ett meddelande. QST-artikeln säger att telegram på arabiska sänds med den arabiska koden och telegram på europeiska språk med den internationella koden: en kod per telegram.",
                },
                {
                    p: "Verktyget gör som för koreanska och ryska: det sätter `-.-.-` där texten växlar mellan arabiska och latinska bokstäver, och när det läser morsekod byter det tabell vid den signalen. Det är den internationella standardens startsignal och ingen bokstav i någon av tabellerna. Det här är verktygets eget sätt. Siffror och skiljetecken kräver inget byte av tabell.",
                },
                {
                    p: "Tangenterna ”Till latinska” och ”Till arabiska”, som finns bland tangenterna när ”Tangenternas innehåll” är ”Per tecken” eller ”Båda”, sätter in den här signalen. De arabiska bokstavstangenterna är ordnade som på ett arabiskt tangentbord.",
                },
                { h: "Tidslängder" },
                {
                    p: "Inget av dokumenten anger särskilda längder för arabiska. Verktyget använder den internationella standardens.",
                },
                { h: "Källor" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "USA:s krigsdepartement, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Bilaga VII, 3 ”Arabic Morse characters” (s. 72)",
                        },
                        {
                            title: "QST, januari 1943",
                            by: "American Radio Relay League (ARRL) — skanning på Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, ”The Arabic Telegraphic Alphabet” (s. 34), och notisen om författaren på s. 16 — var tabellen kom ifrån, de korta vokalerna, telegram på arabiska och på europeiska språk",
                        },
                        {
                            title: "QST, mars 1943",
                            by: "American Radio Relay League (ARRL) — skanning på Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "”Feed Back” (s. 90) — punkten som saknades över bokstaven för ḍ i januarinumrets tabell",
                        },
                        {
                            title: "Bantu Studies, vol. 10, nr 1 (mars 1936)",
                            by: "A. N. Tucker, ”African Alphabets and the Telegraph Problem” — en artikel i en vetenskaplig tidskrift, skanning på Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "s. 67–68 — åtta bokstäver i systemet för att sända arabiska i Egypten och Sudan",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationella teleunionen (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Endast latinska bokstäver, siffror och skiljetecken, även i den arabiska utgåvan",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Thailändska",
            summary: "Thailands kungliga flotta, handbok i marinens sambandsförfaranden (2012)",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Vi hittade ingen tabell över thailändsk morsekod i Thailands lagar eller i dokument från landets telekommunikationsmyndighet (NBTC). Därför följer de thailändska signalerna 203.2, ”สัญญาณมอร์สไทย” (thailändsk morsekod), i handboken ”หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี” (marinens sambandsförfaranden), som Thailands kungliga flottas avdelning för marinens samband och informationsteknik gav ut 2012. Avdelningen skriver att thailändsk morsekod har varit i officiellt bruk sedan den 1 november 1912. Vi hittade inte den tabell som först gavs ut då.",
                },
                {
                    p: "Samma tabell är tryckt i en lärobok från Thailands kungliga flygvapens direktorat för samband och elektronik, ”ตำราวิชาปฏิบัติการสื่อสาร” (sambandspraktik, 2024), och i band 7 av ”สารานุกรมไทยสำหรับเยาวชนฯ”, det thailändska ungdomsuppslagsverket som gjorts på kunglig befallning. De tre stämmer överens om varje konsonant och vokal. De skiljer sig i några rutor för tonmärkena och tecknen. Verktyget följer flottans handbok, och i en ruta där de andra två båda trycker något annat följer det de två. Varje sådan ruta anges nedan.",
                },
                { chart: "consonants" },
                {
                    p: "Tabellen sätter konsonanter med samma ljud, som ค och ฆ, i en ruta med en signal: ค ฆ är `-.-`, ส ศ ษ är `...`. Vid tillbakaläsning skrivs rutans första bokstav: ฆ kommer tillbaka som ค, ศ och ษ som ส. Att skriva den första bokstaven är verktygets eget val.",
                },
                {
                    p: "Många thailändska signaler är också internationella bokstävers signaler. `--.` är G i den internationella koden och ก på thailändska. När morsekod görs om till text väljer du därför språket den ska läsas på under ”Morsekodsspråk”.",
                },
                { h: "Vokaler, tonmärken och tecken" },
                {
                    p: "Tabellen ger också en signal till varje vokaltecken, tonmärke och annat tecken. Den säger inte i vilken ordning tecknen i en stavelse sänds. Verktyget sänder dem i den ordning de skrivs: ที่ som ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ och ไ delar ruta och `.-..-`. Vid tillbakaläsning skrivs ใ." },
                { chart: "tones" },
                {
                    p: "Tabellen ger ั้ (ไม้ทั้ง, de två tecknen i ทั้ง) en egen signal, `.---.`, så verktyget sänder ั följt av ้ som den enda signalen. Flygvapnets lärobok trycker den här rutan som `.----`, vilket är dess egen siffra 1. Uppslagsverkets tabell stämmer med flottans handbok.",
                },
                {
                    p: "Flottans handbok ger ็ (ไม้ไต่คู้) signalen för แ, `.-.-`. Flygvapnets lärobok ger den `---..`, och en anmärkning under uppslagsverkets tabell säger att ไม้ตรี använder siffran 7 och ไม้ไต่คู้ siffran 8; `---..` är signalen för siffran 8. Handboken trycker också F fel som `-.` och U som `--.-` i den internationella tabellen i samma avsnitt. Därför tar verktyget även den här rutan för ett tryckfel och sänder ็ som `---..`.",
                },
                {
                    p: "๊ har `--...`, signalen för siffran 7, och ็ har `---..`, signalen för siffran 8. ๊ kommer bara direkt efter en konsonant eller ett vokaltecken ovanför eller under en, och ็ bara direkt efter en konsonant. Verktyget läser `--...` där som ๊ och `---..` där som ็, och läser dem på alla andra ställen som 7 och 8. En siffra 7 eller 8 på ett sådant ställe sänds efter ett byte till latinska bokstäver. Att skilja dem åt på det här sättet är verktygets eget val.",
                },
                { chart: "signs" },
                {
                    p: "Även ฯลฯ har en egen signal och sänds som en. Flottans handbok ger ๆ `-.---` och ฯลฯ `---.-`; flygvapnets lärobok har dem tvärtom. Uppslagsverkets tabell ger ๆ `---.-`, som flygvapnets lärobok, så verktyget sänder ๆ som `---.-` och ฯลฯ som `-.---`. Citattecknen är ett tecken i tabellen, med samma signal som de internationella.",
                },
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "Tabellen saknar ฃ och ฅ, som inte längre skrivs, och ๅ i ฤๅ. Verktyget sänder dem som bokstäverna med samma ljud: ฃ som ข, ฅ som ค, ๅ som า. Det här är verktygets eget val.",
                },
                { chart: "sentAs" },
                {
                    p: "Tabellen sätter ฤ, ฤา, ฦ och ฦา i en ruta med en signal, `.-.--`. Sänt som den enda signalen skulle ฤา läsas tillbaka som ฤ, så verktyget sänder ฤา som ฤ och า. ฦ kommer tillbaka som ฤ. Tecken för att skriva pali och sanskrit, som ฺ och ํ, och ฿ finns inte i tabellen och visas som `#`.",
                },
                { h: "Siffror och skiljetecken" },
                {
                    p: "Handboken säger att siffrorna är de internationella (2.5). Thailändska siffror (๐ … ๙) sänds med signalerna för 0 … 9 och läses tillbaka som 0 … 9. Det här är verktygets eget val.",
                },
                { chart: "figures" },
                {
                    p: "Övriga skiljetecken är den internationella standardens (ITU-R M.1677-1). / ( = +, vars signaler är thailändska bokstävers eller teckens, sänds efter ett byte till latinska bokstäver.",
                },
                { h: "Thailändska blandat med latinska bokstäver" },
                {
                    p: "Avsnitt 2.7 i handboken, ”att sända ett meddelande på blandade språk”, låter ”EG EG” sändas före text med latinska bokstäver och ”ท ท” före text på thailändska, och inget ”ท ท” före den första bokstaven i ett meddelande som börjar på thailändska. Verktyget använder dessa signaler: det sätter dem där texten växlar mellan thailändska och latinska bokstäver, och när det läser morsekod byter det tabell vid dem. ”EG EG” läses som en signal bara medan thailändska läses, och ”ท ท” bara medan den internationella koden läses; på andra sidan är de bokstäver. Siffror, och skiljetecken vars signaler ingen thailändsk bokstav har, kräver inget byte av tabell.",
                },
                {
                    p: "Handboken begränsar detta till meddelandetexter och till Thailands kungliga flottas egna förbindelser. Att använda det för vilken text som helst är verktygets eget val. Handboken anger inte mellanrummet mellan de två grupperna i ”EG EG” eller ”ท ท”; verktyget sänder dem med ett bokstavsmellanrum emellan: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "Tangenterna ”Till latinska” och ”Till thailändska”, som finns bland tangenterna när ”Tangenternas innehåll” är ”Per tecken” eller ”Båda”, sätter in dessa signaler. De thailändska tangenterna har konsonanterna i ordningen ก … ฮ, och vokaltecknen, tonmärkena och tecknen under dem: ett thailändskt tangentbord sprider ut konsonanterna över två lager.",
                },
                { h: "Tidslängder och mellanrum" },
                {
                    p: "Handboken säger att den inte anger längder och mellanrum för thailändsk morsekod (2.8.1). Verktyget använder den internationella standardens.",
                },
                {
                    p: "Där ord eller meningar måste hållas isär låter handboken mellanrumstecknet `.--.--` sändas (2.8.2). Verktyget sänder ett mellanslag mellan thailändska ord som det här tecknet, och när det läser morsekod läser det både tecknet och ett ordmellanrum som ett mellanslag. Tangenten ␣, som finns bland tangenterna när ”Tangenternas innehåll” är ”Per tecken” eller ”Båda”, sätter in det här tecknet.",
                },
                {
                    p: "Flygvapnets lärobok trycker mellanrumstecknet som `.-..--`, ett element ifrån flottans. Vi hittade inget tredje dokument som avgör vilket som är rätt. Verktyget sänder flottans, och när det läser morsekod läser det båda som ett mellanslag.",
                },
                { h: "Källor" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Thailands kungliga flotta, avdelningen för marinens samband och informationsteknik, 2012 — webbplatsen för flottans Fleet Training Command",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 ”สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (s. 39–42): tabellen, siffror, blandade meddelanden, tidslängder, mellanrumstecknet",
                        },
                        {
                            title: "ยุคแรก (Den första eran)",
                            by: "Thailands kungliga flotta, avdelningen för marinens samband och informationsteknik",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Thailändsk morsekod i officiellt bruk sedan den 1 november 1912 (B.E. 2455)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Thailands kungliga flygvapen, direktoratet för samband och elektronik, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "”ประมวลสัญญาณมอร์สไทย” (s. 27–29): signalerna för ็, ั้, ๆ, ฯลฯ och mellanrumstecknet",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Stiftelsen för det thailändska ungdomsuppslagsverket — ett uppslagsverk gjort på kunglig befallning, inte en föreskrift eller en handbok",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "”โทรคมนาคม (ภาคแรก)”, s. 269: tabellen ”รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455” och dess anmärkning — signalerna för ั้ och ๆ, och ไม้ไต่คู้ som siffran 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Internationella teleunionen (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Siffror och skiljetecken",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Spanska",
            summary: "ITU:s telegrafreglemente (1958), nr 131",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Signalerna för de spanska bokstäver som den internationella standarden (ITU-R M.1677-1) saknar — Á, Ñ, Ü och CH — följer nr 131 i Internationella teleunionens (ITU) telegrafreglemente (Genève, 1958). É och de övriga bokstäverna, siffrorna, skiljetecknen och tidslängderna är den internationella standardens. Vi hittade ingen tabell över morsebokstäver i Spaniens lagar.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Av dessa lägger verktyget de spanska bokstäverna Á, Ñ, Ü och CH i den spanska tabellen. Nr 131 ger á och å en signal; läst på spanska är `.--.-` Á.",
                },
                CH,
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "Í, Ó och Ú har ingen signal; de sänds som I, O och U, utan sina diakritiska tecken, och läses tillbaka som dessa.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ och ¡ sänds inte: ingen tabell har dem, och ? eller ! i slutet av meningen säger detsamma. Det här är verktygets eget val. Själva !, som den internationella standarden inte har, visas som `#` i morsekodsrutan.",
                },
                { h: "Källor" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Franska",
            summary: "Polens ministerium för militära angelägenheter, instruktion om morse (1928), franska alfabetet",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Signalerna för de franska bokstäver som den internationella standarden (ITU-R M.1677-1) saknar, À och Ç, följer § 6 i ”Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a” (instruktion för utbildning i att sända och ta emot morsetecken, Łącz. 59), som Polens ministerium för militära angelägenheter gav ut 1928. Dess tabell ställer det polska, franska, tyska och ryska alfabetet sida vid sida; kolumnen ”Franska alfabetet” (Alfabet francuski) har à och â `.--.-`, ç `-.-..`, ch `----`, och é, è och ê `..-..`.",
                },
                {
                    p: "Vi hittade inget dokument från den franska staten som ger À och Ç signaler, så verktyget använder en annan regerings. Två handböcker från det franska militärförlaget Charles-Lavauzelle ger samma signaler: ”Manuel du gradé du génie” (1931) har ç `-.-..` och, på en rad, é è ê `..-..`; ”Manuel du personnel des transmissions des corps de troupe” av kaptenerna Robert och Dain (1935) har à `.--.-`, ç `-.-..` och é `..-..`. Ingen av dem gavs ut av det franska krigsministeriet. Vi hittade inga signalreglementen från den franska armén som går att läsa.",
                },
                {
                    p: "Det här är de signaler den franska armén använde mellan de två världskrigen, inte en tabell som kontrollerats mot en gällande regel. Reglerna för telegram har dem inte: bokstavstabellerna i de internationella telegrafreglementena (1928, 1958) har inget à och inget ç.",
                },
                { chart: "letters" },
                {
                    p: "Instruktionen sätter à och â i en ruta, och é, è och ê i en. Verktyget sänder Â med signalen för À, och È och Ê med signalen för É, och läser tillbaka dem som rutans första bokstav, À och É: TRÈS kommer tillbaka som TRÉS. Att läsa tillbaka den första bokstaven är verktygets eget val.",
                },
                {
                    p: "Ü `..--` finns inte i instruktionens franska kolumn. Det är en av de bokstäver som nr 131 i ITU:s telegrafreglemente (Genève, 1958) tillåter ”i förbindelser mellan länder som godtar dem”, och båda de franska handböckerna har den. Franskan skriver den, så den finns i tabellen. Handböckernas ä och ö är inte franska bokstäver och har utelämnats.",
                },
                {
                    p: "Signalen för À, `.--.-`, är den för ITU:s valfria Á och Å, och signalen för Ç, `-.-..`, är den för polskans Ć. När morsekod görs om till text väljer du därför språket den ska läsas på under ”Morsekodsspråk”. Siffrorna, skiljetecknen och tidslängderna är den internationella standardens (ITU-R M.1677-1). En del av handböckernas skiljetecken är inte dagens standard — punkten är `......` — och används inte.",
                },
                CH,
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û och Ÿ har ingen signal; de sänds utan sina diakritiska tecken, och Œ som OE, och läses tillbaka som dessa bokstäver.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Källor" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Polens ministerium för militära angelägenheter (Ministerstwo Spraw Wojskowych), Warszawa, 1928 — godkänd för tjänstebruk av den andre vice ministern, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 ”Znaki Morse'a wg. kolejności alfabetycznej” (s. 6–7) — kolumnen ”Alfabet francuski”",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — en handbok från ett franskt militärförlag, skanning på Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "”Suppléments. I. Signaux Morse. 1° Alphabet Morse” (s. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert och Capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — en handbok från ett franskt militärförlag, skanning på Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "”1re partie. Étude du Morse. 4° Lettres avec accent ou signe” (s. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Portugisiska",
            summary: "ITU:s telegrafreglemente (1958), nr 131",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Signalen för den portugisiska bokstav som den internationella standarden (ITU-R M.1677-1) saknar, Á, följer nr 131 i ITU:s telegrafreglemente (Genève, 1958). Portugal gav ut detta reglemente på portugisiska genom dekret nr 43:367 från 1960, med samma tabell i dess nr 131. É och de övriga bokstäverna, siffrorna, skiljetecknen och tidslängderna är den internationella standardens.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Av dessa lägger verktyget den portugisiska bokstaven Á i den portugisiska tabellen. Nr 131 ger á och å en signal; läst på portugisiska är `.--.-` Á.",
                },
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ och Ú har ingen signal; de sänds utan sina diakritiska tecken och läses tillbaka som dessa bokstäver. Vi hittade inga signaler för dem i de lagar som gäller i Portugal eller Brasilien.",
                },
                { chart: "sentAs" },
                {
                    p: "Brasiliens telegrafreglemente från 1901 (dekret nr 4.053, art. 138) gav, under den internationella kodens bokstäver, två till ”i inrikestjänsten”: ç `-.-..` och ão `..-.-`. Senare reglementen har dem inte. Post- och telekommunikationsreglementet från 1951 (dekret nr 29.151, art. 161; upphävt 1979) räknar upp ett telegrams bokstäver som A till Z och låter bokstävernas accenter utelämnas där apparaten inte kan återge dem. Portugals telegrafreglemente från 1922 (dekret nr 8:069, art. 195) tillåter bara de signaler som godkänts för den internationella tjänsten, och inget utbyte eller ändring av dem. Därför utelämnar verktyget signalerna från 1901 och sänder Ç som C och Ã som A.",
                },
                PLAIN,
                { h: "Källor" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Portugals kommunikationsministerium, Diário do Governo, 30 november 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "Nr 131 (s. 2628) — bokstäver och signaler mellan länder som godtar dem",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Dekret av Brasiliens president — förbundssenatens lagstiftningsportal. Tabellen lästes i skanningen av ”Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901”, del II, s. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Art. 138 — morseapparatens signaler; ”No serviço interior tem mais”, ç och ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Portugals ministerium för handel och kommunikationer, Diário do Govêrno, serie I, nr 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Art. 195 (s. 280) — endast de signaler som godkänts för den internationella tjänsten, utan utbyte eller ändring",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Tyska",
            summary: "ITU:s telegrafreglemente (1958), nr 131",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Signalerna för de tyska bokstäver som den internationella standarden (ITU-R M.1677-1) saknar — Ä, Ö, Ü och CH — följer nr 131 i ITU:s telegrafreglemente (Genève, 1958). Övriga bokstäver, siffrorna, skiljetecknen och tidslängderna är den internationella standardens. Vi hittade ingen tabell över morsebokstäver i Tysklands lagar.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Av dessa lägger verktyget de tyska bokstäverna Ä, Ö, Ü och CH i den tyska tabellen. Æ och Ø sänds med signalerna för Ä och Ö, som nr 131 ger dem, och läses tillbaka som Ä och Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Inget av de morsedokument vi läste har en signal för ß. De officiella reglerna för tysk rättstavning (”Amtliches Regelwerk der deutschen Rechtschreibung”, 2024), § 25 E2, säger: där ß inte finns tillgängligt skriver man ss. Verktyget följer detta, sänder ß som två s och läser tillbaka det som SS. Att SS får skrivas med versaler står i E3 i samma regler.",
                },
                { chart: "sentAs" },
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "Bokstäver med diakritiska tecken som den tyska tabellen saknar, till exempel Á och Ñ, sänds utan sina diakritiska tecken.",
                },
                PLAIN,
                { h: "Källor" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Rådet för tysk rättstavning (Rat für deutsche Rechtschreibung) — Niedersachsens utbildningsministeriums exemplar",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss där ß inte finns tillgängligt; E3, SS med versaler",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Polska",
            summary: "Polens post- och telegrafministerium, förordning från 1919",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Signalerna för de polska bokstäverna Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż och Ź följer det polska post- och telegrafministeriets förordning av den 12 september 1919, ”Tillägg till telegrafalfabetet för morseapparater” (nr 22515/265/VIII). Förordningen konstaterade att morsealfabetet i de internationella telegrafreglementena saknade dessa nio polska bokstäver, vilket förvanskade orden i telegram, och lät deras signaler användas i inrikes telegram. Polska telegram till utlandet skulle fortfarande sändas med det internationella alfabetet.",
                },
                { chart: "letters" },
                {
                    p: "W. Jasińskis handbok i telegrafi, utgiven av post- och telegrafdirektionen i Warszawa omkring 1929, hänvisar till förordningen och trycker ett ”polsk-latinskt alfabet av morsetelegraftecken (37)”: de internationella bokstäverna, dessa nio, samt CH och Ü, med Ą och Ä, Ę och É, Ó och Ö skrivna på samma plats. Verktygets polska tabell följer dessa 37: Ä, É och Ö sänds med signalerna för Ą, Ę och Ó och läses tillbaka som Ą, Ę och Ó.",
                },
                {
                    p: "Signalerna för Ą, Ń och Ó är de för ITU:s valfria bokstäver Ä, Ñ och Ö, och signalen för Ę är det internationella É:s. Ć, Ł, Ś, Ż och Ź har signaler som ingen annan tabell har. När morsekod görs om till text väljer du därför språket den ska läsas på under ”Morsekodsspråk”. Siffrorna, skiljetecknen och tidslängderna är den internationella standardens (ITU-R M.1677-1).",
                },
                CH,
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "Varje polsk bokstav har en signal. Bokstäver med diakritiska tecken från andra språk som den polska tabellen saknar, till exempel Á och Ñ, sänds utan sina diakritiska tecken.",
                },
                PLAIN,
                { h: "Källor" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Polens post- och telegrafministerium, 12 september 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 nr 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Punkt 4 (s. 7) — de nio bokstävernas signaler, för inrikes trafik",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, post- och telegrafdirektionen i Warszawa, omkring 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "s. 7, förordningen från 1919; s. 9, ”Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)”",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Nederländska",
            summary: "ITU:s telegrafreglemente (1958), nr 131",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Signalerna för de nederländska bokstäver som den internationella standarden (ITU-R M.1677-1) saknar — Ä, Ö och Ü — följer nr 131 i ITU:s telegrafreglemente (Genève, 1958). Nederländerna gav ut detta reglemente i det franska originalet och en nederländsk översättning i sin fördragsserie (Tractatenblad) 1959 nr 190, med samma tabell i nr 131. É och de övriga bokstäverna, siffrorna, skiljetecknen och tidslängderna är den internationella standardens.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Av dessa lägger verktyget Ä, Ö och Ü i den nederländska tabellen. Æ och Ø sänds med signalerna för Ä och Ö, som nr 131 ger dem, och läses tillbaka som Ä och Ö.",
                },
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "Ë och Ï har ingen signal; de sänds som E och I, utan sina diakritiska tecken, och läses tillbaka som dessa. Detsamma gäller andra bokstäver med accent, till exempel È och Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Källor" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Konungariket Nederländerna, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "Nr 131 (s. 211) — det franska originalet och den nederländska översättningen",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Svenska",
            summary: "ITU:s telegrafreglemente (1958), nr 131",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Signalerna för de svenska bokstäverna Å, Ä och Ö följer nr 131 i ITU:s telegrafreglemente (Genève, 1958). É och de övriga bokstäverna, siffrorna, skiljetecknen och tidslängderna är den internationella standardens (ITU-R M.1677-1). Vi hittade ingen tabell över morsebokstäver i Sveriges lagar.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Av dessa lägger verktyget Å, Ä och Ö i den svenska tabellen. Nr 131 ger á och å en signal; läst på svenska är `.--.-` Å. Æ och Ø sänds med signalerna för Ä och Ö, som nr 131 ger dem, och läses tillbaka som Ä och Ö.",
                },
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "Varje svensk bokstav har en signal. Bokstäver med diakritiska tecken som den svenska tabellen saknar, till exempel Á och Ü, sänds utan sina diakritiska tecken.",
                },
                PLAIN,
                { h: "Källor" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Turkiska",
            summary:
                "ITU:s telegrafreglemente (1958), nr 131; modul från Türkiyes nationella utbildningsministerium (2012)",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Signalerna för de turkiska bokstäverna Ö och Ü följer nr 131 i ITU:s telegrafreglemente (Genève, 1958). Türkiye gav ut detta reglemente i sin officiella tidning (Resmî Gazete) nr 12163 av den 29 november 1965, på turkiska bredvid den franska texten, med samma tabell i dess nr 131. Övriga bokstäver, siffrorna, skiljetecknen och tidslängderna är den internationella standardens (ITU-R M.1677-1).",
                },
                {
                    p: "Signalen för Ş, `----`, följer ”Mors Kodlu Haberleşme” (kommunikation med morsekod, 2012), en modul för yrkesskolor från Türkiyes nationella utbildningsministerium (MEB). Modulen säger att länder lade till bokstäver från sina egna alfabet i morsealfabetet för sin lokala trafik, och att bokstäver som Ş, Ö och Ü lades till i Türkiye. Tabellen i dess figur 1.2 har Ş `----`, Ö `---.` och Ü `..--`. Ministeriets ”Haberleşme Teknikleri” (kommunikationstekniker, 2015) har samma figur. Figuren säger inte varifrån tabellen kommer. Vi hittade ingen signal för Ş i Türkiyes lagar eller i dess officiella tidning.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Av dessa lägger verktyget Ö och Ü i den turkiska tabellen. Ø sänds med signalen för Ö, som nr 131 ger den, och läses tillbaka som Ö.",
                },
                {
                    p: "`----` är signalen för CH i nr 131, och tabellen i Türkiyes officiella tidning har den som ch. Turkiskan skriver inte ch. Läst på turkiska är `----` Ş.",
                },
                { h: "Bokstäver som saknas i tabellen" },
                {
                    p: "Ç och Ğ har ingen signal; de sänds som C och G, utan sina diakritiska tecken, och läses tillbaka som dessa. Ministeriets tabell har inte heller någon rad för Ç, Ğ eller İ. Det punktlösa ı sänds med signalen för I, `..`. På turkiska är versalen av ı I och versalen av i İ; båda sänds som `..` och läses tillbaka som I. Det här är verktygets eget val.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Källor" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Türkiyes officiella tidning — dekretet (Kararname) som godkänner telegraf- och telefonreglementena som bilagts den internationella telekommunikationskonventionen",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "Nr 131 (s. 11) — bokstäver och signaler mellan länder som godtar dem, på turkiska bredvid den franska texten",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Türkiyes nationella utbildningsministerium (Millî Eğitim Bakanlığı), Ankara, 2012 — en modul för yrkesskolor",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "s. 5, ”ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; s. 6, figur 1.2 ”Mors alfabesi”",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Türkiyes nationella utbildningsministerium (Millî Eğitim Bakanlığı), Ankara, 2015 — en modul för yrkesskolor",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Figur 2.2 ”Mors alfabesi” — samma tabell",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Vietnamesiska",
            summary: "Telegrafstavning — dekret nr 44-CP (1961) från Vietnams regeringsråd, artikel 30",
            blocks: [
                { h: "Vad den följer" },
                {
                    p: "Vi hittade inget dokument som fastställer en morsetabell för vietnamesiska. Vietnams telegrafreglementen lät ett telegram som inte skriver ut sina diakritiska tecken stava ut bokstäverna med diakritiska tecken och tonmärkena med bokstäverna A till Z. Verktyget kallar det skrivsättet telegrafstavning. Det skriver ut vietnamesiska bokstäver med telegrafstavning och sänder dem med den internationella standardens signaler (ITU-R M.1677-1). Bokstäverna, siffrorna, skiljetecknen och tidslängderna är den internationella standardens.",
                },
                {
                    p: "Stavningen är den i artikel 30 i föreskrifterna om drift och användning av telegraf och telefon, utfärdade genom dekret nr 44-CP av den 24 april 1961 från Vietnams regeringsråd (Hội đồng Chính phủ). Artikeln låter ett telegram skrivet på vietnamesiska bära sina diakritiska tecken tydligt, eller annars använda bokstäverna nedan i stället för tecknen.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Eftersom đ skrivs D skrivs ett d utan tecken Z. Ư är W och ơ är OW, men de två tillsammans, ươ, är WO. Så Việt Nam sänds som VIEETJ NAM, Đức som DWCS, du lịch som ZU LICHJ och người som NGWOIF.",
                },
                { h: "Föreskrifterna i dag" },
                {
                    p: "Dessa föreskrifter ersattes av föreskrifterna i dekret nr 94-CP (1973). Artikel 32 i de nya säger bara att ett telegram på vietnamesiska måste ha sina diakritiska tecken eller använda bokstäver i stället för tecknen, och ger inte bokstäverna. Verktyget läste båda dekreten så som en privat rättsdatabas återger dem; vi hittade ingen bild av den officiella tidningen. Inte heller hittade vi en gällande regel som fastställer denna stavning: det är så text sändes på telegrafens tid, inte en gällande regel.",
                },
                { h: "Vad verktyget har bestämt" },
                {
                    p: "Det som föreskrifterna inte säger har verktyget bestämt.",
                },
                {
                    list: [
                        "Var tonmärkets bokstav hamnar — föreskrifterna säger bara att en bokstav står i stället för ett tonmärke, inte var bokstaven sätts. Verktyget sätter den i slutet av ordet: ordets bokstäver står kvar i den ordning de skrivs, och tonens bokstav kommer efter dem (Hoàng som HOANGF). I ord som förenas med bindestreck hamnar den i slutet av varje del (Tổng-chủ-giáo som TOONGR-CHUR-GIAOS).",
                        "Text med ord på ett annat språk — föreskrifterna talar om ett telegram skrivet på vietnamesiska och säger inte vad som görs med ord på ett annat språk. Där en text inte har något vietnamesiskt diakritiskt tecken alls tar verktyget det som att det inte finns något att skriva ut och sänder den som den är skriven, dess d som D (radio som RADIO). Där den har ett enda tar verktyget texten för vietnamesiska och sänder varje d som Z, även i ett ord på ett annat språk (đài radio som DAIF RAZIO).",
                        "All text som blir morsekod — föreskrifterna gäller telegram. Att använda deras stavning för all text som blir morsekod är verktygets eget val.",
                    ],
                },
                {
                    p: "Morsekod läses tillbaka som stavningens bokstäver: `...- .. . . - .---` är VIEETJ. Vi hittade inget dokument som anger regler för att göra om stavningen till bokstäver med diakritiska tecken. Om OO är Ô eller två O, och om ett S i slutet av ett ord är en ton eller en bokstav, kan bara avgöras om man känner ordet, så verktyget gör inte om det.",
                },
                {
                    p: "Bokstäver skrivs ut med telegrafstavning när ”Morsekodsspråk” är vietnamesiska. Läst på ett annat språk sänds vietnamesiska bokstäver utan sina diakritiska tecken (Việt som VIET). På vietnamesiska är É ett E med tonen sắc, så det sänds som E och ett S i slutet av ordet, inte som den internationella standardens É `..-..`. En bokstav med ett tecken som vietnamesiskan inte skriver (Ñ, Ü) sänds utan tecknet.",
                },
                {
                    p: "Verktyget tar en följd av latinska bokstäver som ett ord. Där ord inte skrivs isär och ett ord har två tonmärken hamnar båda bokstäverna i slutet, i ordning (Hànội som HANOOIFJ).",
                },
                { h: "Källor" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Regeringsrådet (Hội đồng Chính phủ) i Demokratiska republiken Vietnam; ersatt 1973 — så som den privata rättsdatabasen caselaw.vn återger det",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artikel 30 i föreskrifterna — bokstäverna som används i stället för tecknen",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Regeringsrådet (Hội đồng Chính phủ) i Demokratiska republiken Vietnam — så som den privata rättsdatabasen caselaw.vn återger det",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artikel 2 — ersätter föreskrifterna från 1961; artikel 32 i telegrafföreskrifterna, ”phải đánh dấu hoặc dùng chữ cái thay dấu”",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Bokstäver",
        figures: "Siffror",
        marks: "Skiljetecken och tecken",
        signals: "Signaler",
        consonants: "Konsonanter",
        vowels: "Vokaler",
        joined: "Bokstäver som sänds som de bokstäver de består av",
        kana: "Kana",
        voiced: "Kana som sänds med ゛ eller ゜",
        sentAs: "Bokstäver som saknas i tabellen och sänds som en annan",
        tones: "Tonmärken",
        signs: "Tecken",
    },
    signals: {
        understood: "Uppfattat",
        error: "Fel",
        invitationToTransmit: "Uppmaning att sända",
        wait: "Vänta",
        endOfWork: "Slut på arbetet",
        starting: "Startsignal",
    },
    code: "Signal",
    sameAs: "I den internationella koden",
    madeOf: "Sänds som",
};
