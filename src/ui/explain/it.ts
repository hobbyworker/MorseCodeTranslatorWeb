import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "Il n. 131 del Regolamento telegrafico dell’UIT (Ginevra, 1958) consente di usare queste lettere e questi segnali «nelle relazioni tra i paesi che li accettano»: ä o æ `.-.-`, á o å `.--.-`, ch `----`, ñ `--.--`, ö o ø `---.`, ü `..--`. Le due lettere unite da «o» hanno un solo segnale; chi riceve non può sapere quale delle due sia stata inviata.",
    },
    {
        p: "Nel regolamento di Bruxelles del 1928 queste lettere erano nella tabella delle lettere Morse. Nel regolamento di Ginevra del 1958 sono riservate ai paesi che le accettano, e la raccomandazione F.1 del CCITT (1980) le prevede «nelle relazioni in cui l’uso di certe lettere accentate è stato autorizzato da un accordo speciale tra Amministrazioni». La norma odierna, UIT-R M.1677-1, non ne ha nessuna, solo la e accentata (É). Tra i documenti dell’UIT trovati dal traduttore, F.1 (1980) è il più recente che le riporta.",
    },
    {
        p: "I loro segnali non sono quelli di nessuna lettera del codice internazionale, ma il traduttore li legge come le lettere proprie di ciascuna lingua: `---.` è Ö in tedesco e Ó in polacco, e `.--.-` è Á in spagnolo e Å in svedese. Per riconvertire il Morse in testo, scegli quindi la lingua in cui leggerlo in «Lingua del codice Morse».",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH sono le lettere c e h inviate come un unico segnale. Il traduttore invia il ch del riquadro del testo come c e h — perché il ch dell’inglese e di altre lingue non diventi `----` — e legge `----` nel Morse come CH. Il tasto CH compare tra i tasti quando «Contenuto dei tasti» è impostato su «Per carattere» o «Entrambi».",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Inviare una lettera che non ha un segnale nella tabella come la stessa lettera senza diacritici è una scelta propria del traduttore. I regolamenti dell’UIT ammettono solo le lettere della tabella e non dicono come inviare le altre. Il regolamento telegrafico polacco del 1931 (§ 88) consente di scrivere in un telegramma lettere latine con diacritici, ma di riprodurle senza diacritici dove trasmetterli è difficile; il regolamento brasiliano dei servizi postali e delle telecomunicazioni del 1951 (art. 161) faceva omettere gli accenti delle lettere che l’apparecchio non poteva riprodurre; e il regolamento dell’UIT del 1958 (n. 89) fa inviare la e accentata come e sui telegrafi stampanti, non in Morse. Il traduttore fa così per ogni lettera con diacritici. Una lettera che manca nella tabella della lingua scelta si invia senza diacritici anche se la tabella di un’altra lingua ha un segnale per essa — in spagnolo Ó parte come O, benché il polacco abbia un segnale per Ó. Una lettera che è una lettera a sé, e non una lettera con un segno sopra, come Ł, resta com’è: scriverne una porta la «Lingua del codice Morse» a una lingua che la possiede.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Unione internazionale delle telecomunicazioni (UIT), 1959 — Biblioteca e archivi dell’UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Art. 16, n. 131 (p. 21), lettere e segnali tra i paesi che li accettano; n. 89 (p. 15), la e accentata sui telegrafi stampanti",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Ufficio dell’Unione telegrafica internazionale (Berna), 1928 — Biblioteca e archivi dell’UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Sezione A, «Signaux du code Morse» (p. 41) — ä, á o å, ch, é, ñ, ö, ü nella tabella delle lettere",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Comitato consultivo internazionale telegrafico e telefonico (CCITT), 1980 — Biblioteca e archivi dell’UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, «Transmission of accented letters (other than e)» (p. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Unione internazionale delle telecomunicazioni (UIT), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Lettere a–z e la e accentata; cifre, punteggiatura e durate",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Ministro polacco delle Poste e dei Telegrafi, Dziennik Ustaw 1931 n. 36, voce 275 — banca dati degli atti del Sejm",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — lettere latine con diacritici, senza diacritici dove trasmetterli è difficile",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Decreto del Presidente del Brasile, abrogato nel 1979 — Presidenza della Repubblica del Brasile (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Art. 161 — le lettere di un telegramma vanno dalla A alla Z; gli accenti che l’apparecchio non può riprodurre si omettono (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in Italian, made from the English.
export const it: Explanation = {
    list: "Spiegazioni per lingua",
    pages: {
        international: {
            title: "Internazionale (latino)",
            summary: "Norma UIT-R M.1677-1",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "La raccomandazione UIT-R M.1677-1, «Codice Morse internazionale» (ottobre 2009), dell’Unione internazionale delle telecomunicazioni (UIT): la norma che definisce il codice Morse internazionale in uso oggi. Le lettere, le cifre, i segni di punteggiatura e i segnali delle tabelle qui sotto sono presi dalla sua sezione 1.1, e non vi è aggiunto nulla che essa non contenga.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Due coppie condividono un segnale. Il segno di moltiplicazione × si invia come la lettera X, come dice la raccomandazione (3.2), quindi `-..-` si rilegge come X. «Invito a trasmettere» è il segnale di K e si rilegge come K.",
                },
                {
                    p: "Un carattere che la raccomandazione non ha (! & $ ; % e altri) non viene convertito in Morse; compare come `#` nel riquadro del codice Morse. Un segnale che non corrisponde a nessun carattere compare come `#` nel riquadro del testo.",
                },
                {
                    p: "Una lettera latina con diacritici che la raccomandazione non ha (à, ç, ñ, ö e altre) si invia senza diacritici e si rilegge così — ß come ss (la regola dell’ortografia tedesca), đ come d, œ come o ed e. È una scelta propria del traduttore. Se in «Lingua del codice Morse» si sceglie una lingua che ha un segnale per la lettera (tedesco, spagnolo, polacco e altre), la lettera si invia con quel segnale. Una lettera che è una lettera a sé, e non una lettera con un segno sopra, come Ł, porta la «Lingua del codice Morse» a una lingua che la possiede.",
                },
                { h: "Durate" },
                {
                    p: "La sezione 2 della raccomandazione fissa ogni durata in punti. Una linea vale tre punti; lo spazio tra gli elementi di una lettera vale un punto, tra le lettere tre, tra le parole sette. Il traduttore riproduce il suono con queste durate, e quando legge un file audio, il microfono o il tasto telegrafico distingue i punti dalle linee, e le lettere dalle parole, secondo le stesse proporzioni.",
                },
                { h: "Velocità" },
                {
                    p: "La raccomandazione non fissa alcuna velocità. La velocità del traduttore in «parole al minuto» conta quante volte al minuto verrebbe inviata la parola PARIS. Con le durate indicate sopra, PARIS dura 50 punti, compreso lo spazio che la segue, quindi a 20 parole al minuto un punto dura 60 millisecondi.",
                },
                { h: "Come si scrive" },
                {
                    p: "La raccomandazione non dice come si scrive il Morse in un testo. Il traduttore scrive un punto come `.` e una linea come `-` («Notazione» li cambia in `·` `−`), mette uno spazio tra le lettere e `/` tra le parole.",
                },
                {
                    p: "Il Morse inserito nel riquadro del codice Morse si può scrivere anche in altri modi: punti come `.` `·` `•`, linee come `-` `−` `–` `_`, parole separate da `/`, `|` o da tre o più spazi.",
                },
                { h: "Fonti" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Unione internazionale delle telecomunicazioni (UIT), ottobre 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 lettere, cifre, segni di punteggiatura e segnali; 2 durate; 3.2 il segno di moltiplicazione",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Coreano",
            summary: "Regolamento coreano sulle stazioni radio, allegato 1",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali delle lettere dello hangul seguono l’allegato 1 del 「무선국의 운용 등에 관한 규정」 (Regolamento sull’esercizio delle stazioni radio, avviso dell’Ufficio centrale di gestione delle radiocomunicazioni) della Repubblica di Corea, «Codice Morse per la radiotelegrafia — A. Coreano»: 14 consonanti e 12 vocali, 26 lettere in tutto.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Ciascuno dei 26 segnali è il segnale di una lettera latina del codice internazionale: `.-` è A nel codice internazionale e ㅗ in coreano. Il segnale da solo non dice quale delle due sia; per riconvertire il Morse in testo si sceglie quindi la lingua in cui leggerlo in «Lingua del codice Morse».",
                },
                { h: "Consonanti doppie, vocali composte, gruppi consonantici finali" },
                {
                    p: "La tabella del regolamento non ha segnali per ㄲ ㄸ ㅃ ㅆ ㅉ, né per ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. L’ortografia coreana (한글 맞춤법), articolo 4, nota 1, le elenca tra le lettere «scritte combinando due o più lettere». Il traduttore invia quindi ciascuna come le lettere che la compongono, nell’ordine di scrittura. Un gruppo consonantico finale (ㄳ ㄺ e simili) è formato da due consonanti scritte insieme e si invia allo stesso modo.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ e ㅔ hanno segnali nel regolamento, quindi ㅙ si invia come ㅗ ㅐ e ㅞ come ㅜ ㅔ.",
                },
                { h: "Tra le sillabe" },
                {
                    p: "Il regolamento non fissa lo spazio tra le sillabe. L’edizione coreana di «Etica e procedure operative per il radioamatore» dell’Unione internazionale dei radioamatori (IARU) aggiunge una nota di traduzione: «per lo hangul, lasciare cinque punti tra un carattere e il successivo». Il traduttore segue questa nota: tre punti tra le lettere, come tra le lettere del codice internazionale; cinque tra le sillabe; sette tra le parole. Per iscritto, le sillabe sono separate da due spazi.",
                },
                {
                    p: "Il Morse senza spazi tra le sillabe viene raccolto in sillabe lettera per lettera, come una tastiera coreana unisce le lettere digitate una dopo l’altra. Una parola con una consonante doppia può allora risultare diversa: `-.- . .-- .-- .` può essere 아빠 o 압바. Il Morse con le sillabe separate torna com’era, senza nulla da indovinare.",
                },
                { h: "Coreano misto a lettere latine" },
                {
                    p: "Il regolamento non ha un segnale per passare dal coreano alle lettere latine all’interno di un messaggio. Poiché lo stesso segnale è una lettera diversa in ciascuna tabella, un testo misto inviato senza alcun segno non permette a chi riceve di capire dove iniziano le lettere latine.",
                },
                {
                    p: "Il traduttore mette quindi `-.-.-` dove il testo passa dallo hangul alle lettere latine o viceversa, e leggendo il Morse cambia tabella quando incontra quel segnale. Nella UIT-R M.1677-1 è il segnale di inizio, inviato «all’inizio di ogni trasmissione», e nell’allegato 1 del regolamento il «segnale di inizio della comunicazione». Non è una lettera di nessuna delle due tabelle, quindi non può essere scambiato per una lettera. Il regolamento non prevede questo segno: è un metodo proprio del traduttore.",
                },
                {
                    p: "Le cifre e i segni di punteggiatura hanno gli stessi segnali in entrambe le tabelle, quindi non richiedono un cambio di tabella. Il tasto «Hangul/latino», presente quando «Contenuto dei tasti» è impostato su «Per carattere» o «Entrambi», inserisce il segnale e passa i tasti alle altre lettere.",
                },
                { h: "Cifre e segni di punteggiatura" },
                {
                    p: "Letti come coreano, le cifre e i segni di punteggiatura sono quelli della norma internazionale (UIT-R M.1677-1). Ognuno è lungo cinque o sei elementi, quindi nessuno viene scambiato per una lettera dello hangul, che ne ha quattro o meno.",
                },
                { h: "Fonti" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Regolamento sull’esercizio delle stazioni radio)",
                            by: "Ufficio centrale di gestione delle radiocomunicazioni, Repubblica di Corea — Centro di informazione giuridica della Corea",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Allegato 1, «1. Codice Morse per la radiotelegrafia», A. Coreano; il «segnale di inizio della comunicazione» tra i suoi segni",
                        },
                        {
                            title: "한글 맞춤법 (Ortografia coreana)",
                            by: "Avviso 2017-12 del Ministero della Cultura, dello Sport e del Turismo — Istituto nazionale della lingua coreana",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Articolo 4, nota 1: lettere scritte combinando due o più lettere",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Etica e procedure operative per il radioamatore, edizione coreana)",
                            by: "Unione internazionale dei radioamatori (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Pagina 25, la nota di traduzione sullo spazio tra i caratteri hangul",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Unione internazionale delle telecomunicazioni (UIT), ottobre 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Il segnale di inizio; cifre e segni di punteggiatura",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Giapponese",
            summary: "Regole di esercizio delle stazioni radio, tabella allegata 1",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali dei kana seguono le 「無線局運用規則」 (Regole di esercizio delle stazioni radio, regola n. 17 del 1950 della Commissione di regolamentazione delle radiocomunicazioni) del Giappone. Il loro articolo 12 fa del codice Morse della tabella allegata 1 il codice della radiotelegrafia Morse, e la parte «1 和文» (testo giapponese) della tabella dà segnali a 48 kana, al segno di sonorizzazione (゛) e al segno di semisonorizzazione (゜), alle cifre e a cinque segni.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Anche i kana condividono i loro segnali con il codice internazionale: `.-` è A nel codice internazionale e イ in giapponese. Per riconvertire il Morse in testo si sceglie quindi la lingua in cui leggerlo in «Lingua del codice Morse».",
                },
                {
                    p: "Le cifre hanno i segnali internazionali. La tabella le scrive 一 … 〇; il traduttore invia allo stesso modo 一 … 〇 e 1 … 0, e le rilegge come 1 … 0.",
                },
                { h: "Kana sonori, kana piccoli, hiragana" },
                {
                    p: "Nella tabella il segno di sonorizzazione (゛) e il segno di semisonorizzazione (゜) sono caratteri con un segnale proprio. Il traduttore invia quindi ガ come カ e ゛, パ come ハ e ゜, e rileggendo il Morse unisce un ゛ o un ゜ al kana che lo precede. Anche Unicode scompone ガ in カ e il segno di sonorizzazione (scomposizione canonica).",
                },
                { chart: "voiced" },
                {
                    p: "I kana della tabella sono katakana, e la tabella non ha kana piccoli (ッ ャ ュ ョ e simili). Il traduttore invia gli hiragana come katakana e i kana piccoli come kana di dimensione normale, quindi がっこう si rilegge come ガツコウ.",
                },
                {
                    p: "I kanji, il punto `。` e la parentesi di apertura `「` non sono nella tabella e compaiono come `#`. I kanji vanno scritti con i kana della loro lettura.",
                },
                { h: "Giapponese misto a lettere latine" },
                {
                    p: "La tabella allegata 2 delle Regole riporta, tra le abbreviazioni riservate al servizio interno, ホレ («本文», il testo) e ラタ («和文通報の終了又は訂正», la fine di un messaggio in giapponese, o una correzione), e dice che un’abbreviazione con una linea sopra si invia come un unico segnale. L’articolo 29 fa terminare un messaggio in giapponese con ラタ.",
                },
                {
                    p: "Il traduttore mette quindi ラタ `...-.` dove il testo passa dai kana alle lettere latine, e ホレ `-..---` dove torna ai kana, e leggendo il Morse cambia tabella quando li incontra. A differenza di quello del coreano, sono segnali delle Regole; usarli per cambiare scrittura all’interno di un testo è un metodo proprio del traduttore. Non aggiunge ラタ alla fine di un messaggio.",
                },
                {
                    p: "Le Regole, come promulgate nel 1950, avevano una propria abbreviazione per passare dal testo giapponese a quello europeo e viceversa, ツツ (「和欧文切替符号」). Le Regole in vigore non l’hanno più, quindi il traduttore usa ラタ e ホレ, che esse hanno.",
                },
                {
                    p: "Le cifre, e i segni di punteggiatura internazionali i cui segnali non sono quelli di nessun kana (, : ? ' - @), non richiedono un cambio di tabella. Un segno di punteggiatura che condivide il suo segnale con un kana o un segno si invia dopo ラタ: il punto internazionale `.-.-.-` è 、 in giapponese.",
                },
                {
                    p: "I tasti «Passa al latino» e «Passa ai kana», presenti quando «Contenuto dei tasti» è impostato su «Per carattere» o «Entrambi», inseriscono questi segnali. I tasti dei kana sono disposti nell’ordine del sillabario (gojūon).",
                },
                { h: "Durate" },
                {
                    p: "Le note della tabella allegata 1 fissano le stesse durate della norma internazionale: una linea vale tre punti; lo spazio tra gli elementi di un segnale vale un punto, tra i segnali tre, tra le parole sette.",
                },
                { h: "Fonti" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Regole di esercizio delle stazioni radio)",
                            by: "Regola n. 17 del 1950 della Commissione di regolamentazione delle radiocomunicazioni — e-Gov, ricerca di leggi, Giappone",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Articolo 12; tabella allegata 1, «1 和文» e le sue note; tabella allegata 2, «2 (2) abbreviazioni riservate al servizio interno», ホレ e ラタ; articolo 29, comma 3",
                        },
                        {
                            title: "官報 号外第126号 (Gazzetta ufficiale, numero straordinario 126, 30 novembre 1950)",
                            by: "Ufficio tipografico, Ministero delle Finanze — Collezioni digitali della Biblioteca nazionale della Dieta",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "Le Regole come promulgate: l’abbreviazione ツツ, 「和欧文切替符号」, nella tabella allegata 2 (p. 42). La tabella 和文 della tabella allegata 1 (pp. 32–33) è la stessa di oggi",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Consorzio Unicode",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, scomposto in 30AB (カ) 3099 (segno di sonorizzazione)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Cinese (semplificato)",
            summary: "Numeri di quattro cifre — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "Un telegramma cinese invia i caratteri han come numeri. Un libro dei codici assegna a ogni carattere un numero di quattro cifre, e le quattro cifre si inviano al posto del carattere. Il n. 142 del Regolamento telegrafico dell’UIT (Ginevra, 1958) consente di esprimere interamente il testo di un telegramma in partenza dalla Cina o a essa diretto con gruppi di quattro cifre presi dal dizionario telegrafico ufficiale. Il traduttore converte un carattere han nelle quattro cifre del suo numero e le invia con i segnali delle cifre della norma internazionale (UIT-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "I numeri sono quelli del 标准电码本 (修订本) (人民邮电出版社, 1983). Ogni casella del libro contiene un numero di quattro cifre e un carattere han. Le caselle contengono forme semplificate (电 7193, 报 1032), anche se alcune contengono una forma non semplificata, come 並 (0017). La tabella del traduttore ha 7.078 caratteri.",
                },
                {
                    p: "Le quattro cifre di un carattere si inviano come una parola a sé, con uno spazio tra parole prima e dopo. 电报 è 7193 1032, che in Morse sono le due parole `--... .---- ----. ...--` e `.---- ----- ...-- ..---`.",
                },
                { h: "Da dove vengono i numeri" },
                {
                    p: "I numeri sono presi dalla proprietà kMainlandTelegraph del database dei caratteri han di Unicode (Unihan, Unicode 18.0). È una proprietà provvisoria (Provisional), non una parte normativa dello standard Unicode. Secondo la descrizione di Unicode (UAX #38), i suoi valori provengono da una tabella di conversione pubblicata nel 1984, e nel 2018 sono stati corretti in base a questo libro (documento Unicode L2/18-096). Il traduttore ha confrontato casella per casella due pagine del libro riprodotte in quel documento (0000–0099 e 3200–3299) con la propria tabella, e le ha trovate uguali. Non ha confrontato l’intero libro.",
                },
                { h: "Il libro dei codici" },
                {
                    p: "Questa è la tabella usata dal traduttore. È ripiegata a mille numeri alla volta; aperta, ogni tabella di cento numeri è una pagina del libro. Le tre cifre di una riga e la cifra sopra una casella formano il numero della casella.",
                },
                { codebook: true },
                { h: "Che cosa ha deciso il traduttore" },
                {
                    list: [
                        "Rilettura — una parola di quattro cifre e nient’altro si rilegge come il carattere che il libro ha a quel numero, e resta in cifre se il libro non ne ha. Anche un numero di quattro cifre scritto nel testo si rilegge come carattere, se il libro ne ha uno a quel numero: nessuno dei documenti letti dal traduttore ha un segnale che distingua un numero dal numero di un carattere.",
                        "Spazi accanto a un carattere han — nella rilettura un carattere han si attacca a ciò che lo precede e a ciò che lo segue. Uno spazio scritto accanto a esso non torna.",
                        "Lettere latine, cifre e punteggiatura — si inviano con i segnali della norma internazionale. 。 parte come punto, 、 come virgola, e 「」 『』 come virgolette (tabella qui sotto); si rileggono come i segni internazionali.",
                        "Caratteri che il libro non ha — un carattere han senza numero è `#`. Le forme semplificate e tradizionali non si inviano l’una al posto dell’altra. Se il testo contiene caratteri che questo libro non ha e il libro di «繁體中文» legge una parte maggiore del testo, la «Lingua del codice Morse» passa a quest’ultimo.",
                        "Testo in giapponese o in coreano — finché la «Lingua del codice Morse» è il giapponese o il coreano, e se il testo contiene kana o hangul, i caratteri han non si inviano con questi numeri: sono anche caratteri di quelle lingue.",
                        "I codici di tre lettere e le cifre abbreviate — il libro dà anche a ogni casella un codice di tre lettere latine, e i nn. 125–126 del Regolamento telegrafico dell’UIT (1958) consentivano segnali abbreviati delle cifre in un telegramma composto solo di cifre. Il traduttore non usa né gli uni né gli altri: un carattere han parte con il suo numero di quattro cifre, e una cifra con i segnali della tabella qui sopra.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Fonti" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, n. 142 — gruppi di quattro cifre nei telegrammi in partenza dalla Cina o a essa diretti; art. 16, nn. 124–126 — cifre e segnali abbreviati delle cifre",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Consorzio Unicode (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — il numero di ogni carattere",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Consorzio Unicode, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "La descrizione di kMainlandTelegraph — una proprietà provvisoria (Provisional), derivata da una tabella di conversione del 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, documento L2/18-096 del Comitato tecnico di Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "I valori corretti in base al libro, e immagini delle sue pagine",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — scheda del catalogo della Biblioteca nazionale della Dieta, Giappone",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "La scheda del libro — chi l’ha compilato, l’editore e l’anno",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Cinese (tradizionale)",
            summary: "Numeri di quattro cifre — 電碼新編, 1976",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "Un telegramma cinese invia i caratteri han come numeri. Un libro dei codici assegna a ogni carattere un numero di quattro cifre, e le quattro cifre si inviano al posto del carattere. Il n. 142 del Regolamento telegrafico dell’UIT (Ginevra, 1958) consente di esprimere interamente il testo di un telegramma in partenza dalla Cina o a essa diretto con gruppi di quattro cifre presi dal dizionario telegrafico ufficiale. Il traduttore converte un carattere han nelle quattro cifre del suo numero e le invia con i segnali delle cifre della norma internazionale (UIT-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "I numeri sono quelli del 電碼新編 (1976). È così che i documenti di Unicode chiamano il libro; il traduttore non è riuscito a stabilirne l’editore. Ogni casella del libro contiene un numero di quattro cifre e un carattere han. Le caselle contengono forme tradizionali (電 7193, 報 1032). La tabella del traduttore ha 9.026 caratteri.",
                },
                {
                    p: "Le quattro cifre di un carattere si inviano come una parola a sé, con uno spazio tra parole prima e dopo. 電報 è 7193 1032, che in Morse sono le due parole `--... .---- ----. ...--` e `.---- ----- ...-- ..---`.",
                },
                { h: "Da dove vengono i numeri" },
                {
                    p: "I numeri sono presi dalla proprietà kTaiwanTelegraph del database dei caratteri han di Unicode (Unihan, Unicode 18.0). È una proprietà provvisoria (Provisional), non una parte normativa dello standard Unicode. Secondo la descrizione di Unicode (UAX #38), i suoi valori provengono da una tabella di conversione pubblicata nel 1984, e nel 2018 sono stati corretti in base a questo libro (documento Unicode L2/18-289). Il traduttore ha confrontato casella per casella due pagine del libro riprodotte in quel documento (0000–0099 e 3900–3999) con la propria tabella, e le ha trovate uguali. Non ha confrontato l’intero libro.",
                },
                { h: "Il libro dei codici" },
                {
                    p: "Questa è la tabella usata dal traduttore. È ripiegata a mille numeri alla volta; aperta, ogni tabella di cento numeri è una pagina del libro. Le tre cifre di una riga e la cifra sopra una casella formano il numero della casella.",
                },
                { codebook: true },
                { h: "Che cosa ha deciso il traduttore" },
                {
                    list: [
                        "Rilettura — una parola di quattro cifre e nient’altro si rilegge come il carattere che il libro ha a quel numero, e resta in cifre se il libro non ne ha. Anche un numero di quattro cifre scritto nel testo si rilegge come carattere, se il libro ne ha uno a quel numero: nessuno dei documenti letti dal traduttore ha un segnale che distingua un numero dal numero di un carattere.",
                        "Spazi accanto a un carattere han — nella rilettura un carattere han si attacca a ciò che lo precede e a ciò che lo segue. Uno spazio scritto accanto a esso non torna.",
                        "Lettere latine, cifre e punteggiatura — si inviano con i segnali della norma internazionale. 。 parte come punto, 、 come virgola, e 「」 『』 come virgolette (tabella qui sotto); si rileggono come i segni internazionali.",
                        "Le forme del libro e quelle di oggi — in 61 caselle la forma stampata dal libro non è quella che si scrive oggi (爲 3634, 説 6141, 戸 2073 e altre). Quelle caselle si rileggono nella forma di oggi (為, 說, 戶), e la forma del libro si invia con lo stesso numero. La forma di oggi è il carattere che le tabelle di corrispondenza CNS 11643 hanno in quella casella. Le caselle 0066 e 2210 contengono un’altra forma di un carattere che ha una casella propria (况 0400, 拼 2178): si rileggono come quel carattere, che si invia come 0400 e 2178.",
                        "Caratteri che il libro non ha — un carattere han senza numero è `#`. Le forme semplificate e tradizionali non si inviano l’una al posto dell’altra. Se il testo contiene caratteri che questo libro non ha e il libro di «简体中文» legge una parte maggiore del testo, la «Lingua del codice Morse» passa a quest’ultimo.",
                        "Testo in giapponese o in coreano — finché la «Lingua del codice Morse» è il giapponese o il coreano, e se il testo contiene kana o hangul, i caratteri han non si inviano con questi numeri: sono anche caratteri di quelle lingue.",
                        "I codici di tre lettere e le cifre abbreviate — il libro dà anche a ogni casella un codice di tre lettere latine, e i nn. 125–126 del Regolamento telegrafico dell’UIT (1958) consentivano segnali abbreviati delle cifre in un telegramma composto solo di cifre. Il traduttore non usa né gli uni né gli altri: un carattere han parte con il suo numero di quattro cifre, e una cifra con i segnali della tabella qui sopra.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Fonti" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, n. 142 — gruppi di quattro cifre nei telegrammi in partenza dalla Cina o a essa diretti; art. 16, nn. 124–126 — cifre e segnali abbreviati delle cifre",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Consorzio Unicode (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — il numero di ogni carattere",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Consorzio Unicode, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "La descrizione di kTaiwanTelegraph — una proprietà provvisoria (Provisional), derivata da una tabella di conversione del 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, documento L2/18-289 del Comitato tecnico di Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "I valori corretti in base al libro, e immagini delle sue pagine",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Ministero degli Affari digitali), 2026 — dati aperti con licenza Open Government Data License, versione 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "Le forme che si scrivono oggi nelle caselle 0000–7902 — 61 caselle si rileggono in queste forme",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Russo",
            summary: "Guida dell’aviazione civile dell’URSS (1974), appendice 4",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali cirillici seguono l’appendice 4, «Segnali del codice Morse internazionale», della guida alle telecomunicazioni aeronautiche internazionali (Методические указания по вопросам международной авиационной электросвязи) che il Ministero dell’Aviazione civile dell’URSS approvò nel 1973 e pubblicò nel 1974. La sua tabella scrive ogni lettera russa accanto alla lettera latina con lo stesso segnale, e dà segnali a 31 lettere russe.",
                },
                {
                    p: "I segnali russi furono allineati a quelli latini da un’ordinanza imperiale del 21 giugno 1856. Essa faceva sostituire dal 1° settembre di quell’anno la tabella dei segni telegrafici con una nuova, nella quale, dice, le lettere russe uguali a quelle latine sono rappresentate per quanto possibile con gli stessi segni. Le trenta lettere presenti sia in quella tabella sia in quella della guida hanno gli stessi segnali. Nella tabella del 1856 `..-..` appartiene a Ѣ, e non c’è Э.",
                },
                { chart: "letters" },
                {
                    p: "Non abbiamo trovato alcuna tabella dei segnali cirillici nelle leggi in vigore in Russia. Le regole del radiosport del Ministero dello Sport russo (2022) definiscono il codice Morse come punti e linee secondo la UIT-R M.1677-1, e consentono di scrivere i radiogrammi in lettere latine o cirilliche, ma non danno una tabella per il cirillico. Le lettere seguono quindi la tabella della guida.",
                },
                {
                    p: "I segnali delle lettere russe sono quelli delle lettere latine. `.--` è W nel codice internazionale e В in russo. Per riconvertire il Morse in testo, scegli quindi la lingua in cui leggerlo in «Lingua del codice Morse».",
                },
                { h: "Lettere assenti dalla tabella — Ё e Ъ" },
                {
                    p: "La tabella della guida non ha né Ё né Ъ. Il traduttore invia Ё con il segnale di Е, e nella rilettura scrive Е. È una scelta propria del traduttore.",
                },
                {
                    p: "Nemmeno la tabella del 1856 ha Ъ. Un manuale della Marina sovietica della casa editrice delle forze armate, «Наблюдение и связь на военном корабле» (osservazione e comunicazioni su una nave da guerra, 1949), e il manuale TM 11-459 del Dipartimento della Guerra degli Stati Uniti (1943) scrivono entrambi Ъ come `.--.-.` nelle loro tabelle del Morse russo, e il traduttore li segue. Quel segnale è @ nel codice internazionale, quindi in russo @ si invia dopo un cambio di tabella.",
                },
                { h: "Cifre e punteggiatura" },
                {
                    p: "Le cifre sono quelle internazionali. La tabella della guida scrive il punto come `......`, la virgola come `.-.-.-`, il punto esclamativo come `--..--`, le parentesi come `-.--.-` e il punto e virgola come `-.-.-.`, e indica che questi cinque sono «usati solo nell’URSS». Quella virgola è il punto internazionale, e quel punto esclamativo la virgola internazionale.",
                },
                {
                    p: "Il traduttore invia la punteggiatura come la dà la norma internazionale (UIT-R M.1677-1), perché le regole odierne del radiosport definiscono il codice Morse con quella norma. Quindi `.-.-.-` è un punto anche in russo.",
                },
                { h: "Russo misto a lettere latine" },
                {
                    p: "Nessuno dei documenti che abbiamo letto ha un segnale per passare dalle lettere russe a quelle latine all’interno di un messaggio. Il traduttore fa come per il coreano: mette `-.-.-` dove il testo passa dal cirillico alle lettere latine o viceversa, e leggendo il Morse cambia tabella a quel segnale. È il segnale di inizio della norma internazionale e non è una lettera di nessuna delle due tabelle. È un metodo proprio del traduttore. Le cifre e la punteggiatura non richiedono un cambio di tabella.",
                },
                {
                    p: "I tasti «Passa al latino» e «Passa al cirillico», presenti quando «Contenuto dei tasti» è impostato su «Per carattere» o «Entrambi», inseriscono questo segnale. I tasti delle lettere russe sono disposti come su una tastiera russa (ЙЦУКЕН).",
                },
                { h: "Durate" },
                {
                    p: "La regola 18.1.2.4 delle regole del radiosport fissa le stesse durate della norma internazionale: punti e linee stanno nel rapporto da 1 a 3; lo spazio all’interno di un segnale vale un punto, tra i segnali tre, tra le parole sette.",
                },
                { h: "Fonti" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Ministero dell’Aviazione civile dell’URSS, 1974 — scansione su Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Appendice 4, «Сигналы международного кода Морзе» (p. 94) — 31 lettere russe, e la punteggiatura «usata solo nell’URSS»",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Raccolta completa delle leggi dell’Impero russo, 2ª serie, vol. 31, parte 1)",
                            by: "Impero russo, 1856 — biblioteca elettronica della Biblioteca storica pubblica statale di Russia",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "N. 30631 del 21 giugno 1856, «О введении в Русской телеграфной азбуке единообразных знаков с иностранною» (p. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (stesso volume, parte 2)",
                            by: "Impero russo, 1856 — biblioteca elettronica della Biblioteca storica pubblica statale di Russia",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "La tabella del n. 30631, «Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук» (p. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Regole del radiosport)",
                            by: "Ordinanza del Ministero dello Sport russo n. 230 del 28 marzo 2022",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, definizione del codice Morse; 18.1.2.4, durate; 18.2.4.29, radiogrammi in cirillico",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Dipartimento della Guerra degli Stati Uniti, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Appendice VII, 2 «Russian Morse characters» (p. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (3ª ed.)",
                            by: "S. N. Arkhipov — Casa editrice militare del Ministero delle Forze armate dell’URSS, 1949 — scansione su Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Appendice II, «Азбука Морзе» (p. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Arabo",
            summary: "Manuale TM 11-459 del Dipartimento della Guerra degli Stati Uniti (1943)",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "Non abbiamo trovato alcuna tabella del Morse arabo nelle leggi, nei regolamenti o nelle norme degli Stati arabi, né nei documenti dell’Unione internazionale delle telecomunicazioni (UIT). La UIT-R M.1677-1 ha solo lettere latine, anche nella sua edizione araba. I segnali arabi seguono quindi l’appendice VII, 3 «Arabic Morse characters», del manuale TM 11-459, «Instructions for Learning International Morse Characters», pubblicato nel 1943 dal Dipartimento della Guerra degli Stati Uniti.",
                },
                {
                    p: "Quella tabella è lo stesso disegno, fino alla forma delle lettere tracciate a mano, di quella dell’articolo di W. H. Worrell «The Arabic Telegraphic Alphabet» uscito su QST, la rivista dell’American Radio Relay League (ARRL), nel gennaio 1943 — due stampe di un’unica tabella, non due tabelle che si confermano a vicenda. L’articolo dice che la tabella venne dal telegrafista di un ufficio telegrafico dell’Alto Egitto nella primavera del 1936. Non è una tabella verificata su un documento di uno Stato arabo.",
                },
                {
                    p: "Oltre a quella tabella, un articolo del linguista A. N. Tucker sulla rivista Bantu Studies, marzo 1936, dà i segnali di otto lettere — ا ء ي خ ط ث ص ض — come esempio del «sistema per trasmettere l’arabo in Egitto e in Sudan». Tutte e otto sono uguali a quelle di questa tabella. È un articolo di una rivista scientifica, non un regolamento né un manuale.",
                },
                { chart: "letters" },
                {
                    p: "La tabella dà segnali alle 28 lettere arabe e alla hamza ء. Tutte tranne ز `---.`, ش `----` e ع `.-.-` condividono i loro segnali con lettere internazionali. `.-` è A nel codice internazionale e ا in arabo. Per riconvertire il Morse in testo, scegli quindi la lingua in cui leggerlo in «Lingua del codice Morse».",
                },
                { p: "La tabella stampa la lettera per y, ī come ى. Il traduttore la scrive ي." },
                {
                    p: "Nella casella di `...-` entrambe le stampe disegnano la lettera come ص, senza punto, con accanto ḍ in lettere latine. QST lo corresse nel marzo 1943: la lettera doveva avere un punto sopra, andato perso da qualche parte prima della stampa. Il manuale stampa quel punto sopra la d accanto alla lettera, non sopra la lettera araba. Il traduttore scrive quindi questa casella ض — come fa l’articolo di Tucker per `...-`.",
                },
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "La tabella non ha ة, né lettere che portano una hamza (أ إ آ ؤ ئ), né ى finale. Il traduttore invia ciascuna come la lettera su cui è scritta: ة come ه, أ إ آ come ا, ؤ come و, ئ e ى come ي. Nella rilettura si scrive quella lettera. È una scelta propria del traduttore.",
                },
                { chart: "sentAs" },
                {
                    p: "I segni delle vocali brevi (ـَ ـُ ـِ e simili) e il tratto di allungamento ـ non si inviano. L’articolo di QST dice che le vocali brevi, pur necessarie al senso, si omettono perché chi legge la lingua le ricava dal contesto.",
                },
                { h: "Cifre e punteggiatura" },
                {
                    p: "Nessuno dei due documenti tratta le cifre o la punteggiatura. Il traduttore le invia come le dà la norma internazionale (UIT-R M.1677-1). Le cifre arabo-indiche (٠ … ٩) si inviano con i segnali di 0 … 9 e si rileggono come 0 … 9. La virgola araba ، e il punto interrogativo arabo ؟ si inviano come la virgola e il punto interrogativo internazionali, e si rileggono come , e ?. ؛, che il codice internazionale non ha, compare come `#`. È una scelta propria del traduttore.",
                },
                { chart: "figures" },
                { h: "Arabo misto a lettere latine" },
                {
                    p: "Nessuno dei due documenti ha un segnale per passare dalle lettere arabe a quelle latine all’interno di un messaggio. L’articolo di QST dice che i telegrammi in arabo si inviano nel codice arabo e quelli nelle lingue europee nel codice internazionale: un solo codice per telegramma.",
                },
                {
                    p: "Il traduttore fa come per il coreano e il russo: mette `-.-.-` dove il testo passa dalle lettere arabe a quelle latine o viceversa, e leggendo il Morse cambia tabella a quel segnale. È il segnale di inizio della norma internazionale e non è una lettera di nessuna delle due tabelle. È un metodo proprio del traduttore. Le cifre e la punteggiatura non richiedono un cambio di tabella.",
                },
                {
                    p: "I tasti «Passa al latino» e «Passa all’arabo», presenti quando «Contenuto dei tasti» è impostato su «Per carattere» o «Entrambi», inseriscono questo segnale. I tasti delle lettere arabe sono disposti come su una tastiera araba.",
                },
                { h: "Durate" },
                {
                    p: "Nessuno dei due documenti fissa durate proprie per l’arabo. Il traduttore usa quelle della norma internazionale.",
                },
                { h: "Fonti" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Dipartimento della Guerra degli Stati Uniti, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Appendice VII, 3 «Arabic Morse characters» (p. 72)",
                        },
                        {
                            title: "QST, gennaio 1943",
                            by: "American Radio Relay League (ARRL) — scansione su Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, «The Arabic Telegraphic Alphabet» (p. 34), e la nota sull’autore a p. 16 — da dove viene la tabella, le vocali brevi, i telegrammi in arabo e nelle lingue europee",
                        },
                        {
                            title: "QST, marzo 1943",
                            by: "American Radio Relay League (ARRL) — scansione su Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "«Feed Back» (p. 90) — il punto mancante sopra la lettera per ḍ nella tabella di gennaio",
                        },
                        {
                            title: "Bantu Studies, vol. 10, n. 1 (marzo 1936)",
                            by: "A. N. Tucker, «African Alphabets and the Telegraph Problem» — un articolo di una rivista scientifica, scansione su Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "pp. 67–68 — otto lettere del sistema per trasmettere l’arabo in Egitto e in Sudan",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Unione internazionale delle telecomunicazioni (UIT), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Solo lettere latine, cifre e punteggiatura, compresa la sua edizione araba",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Thailandese",
            summary: "Marina reale thailandese, manuale delle procedure di comunicazione navale (2012)",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "Non abbiamo trovato alcuna tabella del Morse thailandese nelle leggi della Thailandia né nei documenti della sua autorità di regolamentazione delle telecomunicazioni (NBTC). I segnali thailandesi seguono quindi il punto 203.2, «สัญญาณมอร์สไทย» (Morse thailandese), del manuale «หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี» (procedure di comunicazione navale), pubblicato nel 2012 dal Dipartimento delle comunicazioni navali e delle tecnologie dell’informazione della Marina reale thailandese. Il dipartimento scrive che il Morse thailandese è in uso ufficiale dal 1° novembre 1912. Non abbiamo trovato la tabella pubblicata allora per la prima volta.",
                },
                {
                    p: "La stessa tabella è stampata in un manuale della Direzione delle comunicazioni e dell’elettronica dell’Aeronautica reale thailandese, «ตำราวิชาปฏิบัติการสื่อสาร» (pratica delle comunicazioni, 2024), e nel volume 7 della «สารานุกรมไทยสำหรับเยาวชนฯ», l’enciclopedia thailandese per ragazzi realizzata per volere reale. I tre concordano su ogni consonante e vocale. Differiscono in alcune caselle dei segni di tono e dei segni. Il traduttore segue il manuale della Marina, e in una casella dove gli altri due stampano entrambi qualcos’altro segue quei due. Ogni casella di questo tipo è indicata qui sotto.",
                },
                { chart: "consonants" },
                {
                    p: "La tabella mette consonanti dello stesso suono, come ค e ฆ, in un’unica casella con un unico segnale: ค ฆ sono `-.-`, ส ศ ษ sono `...`. Nella rilettura si scrive la prima lettera della casella: ฆ torna come ค, ศ e ษ come ส. Scrivere la prima lettera è una scelta propria del traduttore.",
                },
                {
                    p: "Molti segnali thailandesi sono anche segnali di lettere internazionali. `--.` è G nel codice internazionale e ก in thailandese. Per riconvertire il Morse in testo, scegli quindi la lingua in cui leggerlo in «Lingua del codice Morse».",
                },
                { h: "Vocali, segni di tono e segni" },
                {
                    p: "La tabella dà un segnale anche a ogni segno vocalico, segno di tono e altro segno. Non dice in quale ordine si inviano i segni di una sillaba. Il traduttore li invia nell’ordine in cui si scrivono: ที่ come ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ e ไ condividono una casella e `.-..-`. Nella rilettura si scrive ใ." },
                { chart: "tones" },
                {
                    p: "La tabella dà a ั้ (ไม้ทั้ง, i due segni di ทั้ง) un segnale proprio, `.---.`, quindi il traduttore invia ั seguito da ้ come quell’unico segnale. Il manuale dell’Aeronautica stampa questa casella come `.----`, che è la sua stessa cifra 1. La tabella dell’enciclopedia concorda con il manuale della Marina.",
                },
                {
                    p: "Il manuale della Marina dà a ็ (ไม้ไต่คู้) il segnale di แ, `.-.-`. Il manuale dell’Aeronautica gli dà `---..`, e una nota sotto la tabella dell’enciclopedia dice che ไม้ตรี usa la cifra 7 e ไม้ไต่คู้ la cifra 8; `---..` è il segnale della cifra 8. Il manuale della Marina stampa inoltre per errore F come `-.` e U come `--.-` nella tabella internazionale della stessa sezione. Il traduttore considera quindi un refuso anche questa casella e invia ็ come `---..`.",
                },
                {
                    p: "๊ ha `--...`, il segnale della cifra 7, e ็ ha `---..`, il segnale della cifra 8. ๊ viene solo subito dopo una consonante o un segno vocalico posto sopra o sotto di essa, e ็ solo subito dopo una consonante. Il traduttore legge `--...` in quella posizione come ๊ e `---..` come ็, e altrove li legge come 7 e 8. Una cifra 7 o 8 in una tale posizione si invia dopo un passaggio alle lettere latine. Distinguerli in questo modo è una scelta propria del traduttore.",
                },
                { chart: "signs" },
                {
                    p: "Anche ฯลฯ ha un segnale proprio e si invia come uno solo. Il manuale della Marina dà a ๆ `-.---` e a ฯลฯ `---.-`; il manuale dell’Aeronautica li ha al contrario. La tabella dell’enciclopedia dà a ๆ `---.-`, come il manuale dell’Aeronautica, quindi il traduttore invia ๆ come `---.-` e ฯลฯ come `-.---`. Le virgolette sono un segno della tabella, con lo stesso segnale di quelle internazionali.",
                },
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "La tabella non ha ฃ e ฅ, che non si scrivono più, né la ๅ di ฤๅ. Il traduttore le invia come le lettere dello stesso suono: ฃ come ข, ฅ come ค, ๅ come า. È una scelta propria del traduttore.",
                },
                { chart: "sentAs" },
                {
                    p: "La tabella mette ฤ, ฤา, ฦ e ฦา in un’unica casella con un unico segnale, `.-.--`. Inviata come quell’unico segnale, ฤา si rileggerebbe come ฤ, quindi il traduttore invia ฤา come ฤ e า. ฦ torna come ฤ. I segni per scrivere il pali e il sanscrito, come ฺ e ํ, e ฿ non sono nella tabella e compaiono come `#`.",
                },
                { h: "Cifre e punteggiatura" },
                {
                    p: "Il manuale dice che le cifre sono quelle internazionali (2.5). Le cifre thailandesi (๐ … ๙) si inviano con i segnali di 0 … 9 e si rileggono come 0 … 9. È una scelta propria del traduttore.",
                },
                { chart: "figures" },
                {
                    p: "La restante punteggiatura è quella della norma internazionale (UIT-R M.1677-1). / ( = +, i cui segnali sono quelli di lettere o segni thailandesi, si inviano dopo un passaggio alle lettere latine.",
                },
                { h: "Thailandese misto a lettere latine" },
                {
                    p: "La sezione 2.7 del manuale, «invio di un messaggio in lingue miste», fa inviare «EG EG» prima di un testo in lettere latine e «ท ท» prima di un testo in thailandese, e nessun «ท ท» prima della prima lettera di un messaggio che inizia in thailandese. Il traduttore usa questi segnali: li mette dove il testo passa dal thailandese alle lettere latine o viceversa, e leggendo il Morse cambia tabella quando li incontra. «EG EG» si legge come segnale solo mentre si legge il thailandese, e «ท ท» solo mentre si legge il codice internazionale; dall’altra parte sono lettere. Le cifre, e la punteggiatura il cui segnale non è quello di nessuna lettera thailandese, non richiedono un cambio di tabella.",
                },
                {
                    p: "Il manuale limita questo uso ai testi dei messaggi, e alle comunicazioni proprie della Marina reale thailandese. Usarlo per qualsiasi testo è una scelta propria del traduttore. Il manuale non fissa lo spazio tra i due gruppi di «EG EG» o di «ท ท»; il traduttore li separa con uno spazio tra lettere: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "I tasti «Passa al latino» e «Passa al thailandese», presenti quando «Contenuto dei tasti» è impostato su «Per carattere» o «Entrambi», inseriscono questi segnali. I tasti thailandesi hanno le consonanti nell’ordine ก … ฮ, e sotto di esse i segni vocalici, i segni di tono e i segni: una tastiera thailandese distribuisce le consonanti su due livelli.",
                },
                { h: "Durate e spazi" },
                {
                    p: "Il manuale dice di non fissare le durate e gli spazi del Morse thailandese (2.8.1). Il traduttore usa quelli della norma internazionale.",
                },
                {
                    p: "Dove parole o frasi vanno separate, il manuale fa inviare il segno di spazio `.--.--` (2.8.2). Il traduttore invia uno spazio tra parole thailandesi come questo segno, e leggendo il Morse legge come spazio sia questo segno sia uno spazio tra parole. Il tasto ␣, presente quando «Contenuto dei tasti» è impostato su «Per carattere» o «Entrambi», inserisce questo segno.",
                },
                {
                    p: "Il manuale dell’Aeronautica stampa il segno di spazio come `.-..--`, a un elemento di distanza da quello della Marina. Non abbiamo trovato un terzo documento che stabilisca quale sia giusto. Il traduttore invia quello della Marina, e leggendo il Morse legge entrambi come spazio.",
                },
                { h: "Fonti" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Marina reale thailandese, Dipartimento delle comunicazioni navali e delle tecnologie dell’informazione, 2012 — sito del Comando addestramento della flotta della Marina",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 «สัญญาณมอร์สสากล และสัญญาณมอร์สไทย» (pp. 39–42): la tabella, le cifre, i messaggi misti, le durate, il segno di spazio",
                        },
                        {
                            title: "ยุคแรก (La prima epoca)",
                            by: "Marina reale thailandese, Dipartimento delle comunicazioni navali e delle tecnologie dell’informazione",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Morse thailandese in uso ufficiale dal 1° novembre 1912 (era buddista 2455)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Aeronautica reale thailandese, Direzione delle comunicazioni e dell’elettronica, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "«ประมวลสัญญาณมอร์สไทย» (pp. 27–29): i segnali di ็, ั้, ๆ, ฯลฯ e il segno di spazio",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Fondazione dell’enciclopedia thailandese per ragazzi — un’enciclopedia realizzata per volere reale, non un regolamento né un manuale",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "«โทรคมนาคม (ภาคแรก)», p. 269: la tabella «รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455» e la sua nota — i segnali di ั้ e ๆ, e ไม้ไต่คู้ come la cifra 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Unione internazionale delle telecomunicazioni (UIT), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Cifre e punteggiatura",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Spagnolo",
            summary: "Regolamento telegrafico dell’UIT (1958), n. 131",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali delle lettere spagnole che la norma internazionale (UIT-R M.1677-1) non ha — Á, Ñ, Ü e CH — seguono il n. 131 del Regolamento telegrafico dell’Unione internazionale delle telecomunicazioni (UIT) (Ginevra, 1958). La É e le altre lettere, le cifre, la punteggiatura e le durate sono quelle della norma internazionale. Non abbiamo trovato alcuna tabella di lettere Morse nelle leggi della Spagna.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Di queste, il traduttore mette nella tabella spagnola le lettere spagnole Á, Ñ, Ü e CH. Il n. 131 dà ad á e å un unico segnale; letto in spagnolo, `.--.-` è Á.",
                },
                CH,
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "Í, Ó e Ú non hanno un segnale; si inviano come I, O e U, senza diacritici, e si rileggono così.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ e ¡ non si inviano: nessuna tabella li ha, e il ? o il ! alla fine della frase dice la stessa cosa. È una scelta propria del traduttore. Il ! stesso, che la norma internazionale non ha, compare come `#` nel riquadro del codice Morse.",
                },
                { h: "Fonti" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Francese",
            summary: "Ministero polacco degli Affari militari, istruzione sul Morse (1928), alfabeto francese",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali delle lettere francesi che la norma internazionale (UIT-R M.1677-1) non ha, À e Ç, seguono il § 6 di «Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a» (Istruzione per l’addestramento alla trasmissione e alla ricezione dei segni Morse, Łącz. 59), pubblicata nel 1928 dal Ministero polacco degli Affari militari. La sua tabella affianca gli alfabeti polacco, francese, tedesco e russo; la colonna «alfabeto francese» (Alfabet francuski) ha à e â `.--.-`, ç `-.-..`, ch `----`, ed é, è ed ê `..-..`.",
                },
                {
                    p: "Non abbiamo trovato alcun documento dello Stato francese che dia segnali ad À e Ç, quindi il traduttore usa quello di un altro governo. Due manuali dell’editore militare francese Charles-Lavauzelle danno gli stessi segnali: il «Manuel du gradé du génie» (1931) ha ç `-.-..` e, su una stessa riga, é è ê `..-..`; il «Manuel du personnel des transmissions des corps de troupe» dei capitani Robert e Dain (1935) ha à `.--.-`, ç `-.-..` ed é `..-..`. Nessuno dei due fu emanato dal Ministero della Guerra francese. Non abbiamo trovato regolamenti sui segnali dell’Esercito francese che si possano consultare.",
                },
                {
                    p: "Sono i segnali che l’Esercito francese usava tra le due guerre mondiali, non una tabella verificata su una norma in vigore. Le regole dei telegrammi non li hanno: le tabelle delle lettere del Regolamento telegrafico internazionale (1928, 1958) non hanno né à né ç.",
                },
                { chart: "letters" },
                {
                    p: "L’istruzione mette à e â in un’unica casella, ed é, è ed ê in un’altra. Il traduttore invia Â con il segnale di À, ed È ed Ê con il segnale di É, e le rilegge come la prima lettera della casella, À ed É: TRÈS torna come TRÉS. Rileggere la prima lettera è una scelta propria del traduttore.",
                },
                {
                    p: "Ü `..--` non è nella colonna francese dell’istruzione. È una delle lettere che il n. 131 del Regolamento telegrafico dell’UIT (Ginevra, 1958) consente di usare «nelle relazioni tra i paesi che li accettano», ed entrambi i manuali francesi la hanno. Il francese la scrive, quindi è nella tabella. Le ä e ö dei manuali non sono lettere francesi e sono escluse.",
                },
                {
                    p: "Il segnale di À, `.--.-`, è quello delle lettere facoltative Á e Å dell’UIT, e il segnale di Ç, `-.-..`, è quello della Ć polacca. Per riconvertire il Morse in testo, scegli quindi la lingua in cui leggerlo in «Lingua del codice Morse». Le cifre, la punteggiatura e le durate sono quelle della norma internazionale (UIT-R M.1677-1). Parte della punteggiatura dei manuali non è quella della norma odierna — il punto è `......` — e non viene usata.",
                },
                CH,
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û e Ÿ non hanno un segnale; si inviano senza diacritici, e Œ come OE, e si rileggono così.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Fonti" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Ministero polacco degli Affari militari (Ministerstwo Spraw Wojskowych), Varsavia, 1928 — approvata per l’uso ufficiale dal secondo viceministro, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 «Znaki Morse'a wg. kolejności alfabetycznej» (pp. 6–7) — la colonna «Alfabet francuski»",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — un manuale di un editore militare francese, scansione su Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "«Suppléments. I. Signaux Morse. 1° Alphabet Morse» (p. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert e Capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — un manuale di un editore militare francese, scansione su Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "«1re partie. Étude du Morse. 4° Lettres avec accent ou signe» (p. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Portoghese",
            summary: "Regolamento telegrafico dell’UIT (1958), n. 131",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "Il segnale della lettera portoghese che la norma internazionale (UIT-R M.1677-1) non ha, Á, segue il n. 131 del Regolamento telegrafico dell’UIT (Ginevra, 1958). Il Portogallo pubblicò questo regolamento in portoghese con il decreto n. 43:367 del 1960, con la stessa tabella al suo n. 131. La É e le altre lettere, le cifre, la punteggiatura e le durate sono quelle della norma internazionale.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Di queste, il traduttore mette nella tabella portoghese la lettera portoghese Á. Il n. 131 dà ad á e å un unico segnale; letto in portoghese, `.--.-` è Á.",
                },
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ e Ú non hanno un segnale; si inviano senza diacritici, e si rileggono così. Non abbiamo trovato segnali per esse nelle leggi in vigore in Portogallo o in Brasile.",
                },
                { chart: "sentAs" },
                {
                    p: "Il regolamento telegrafico brasiliano del 1901 (decreto n. 4.053, art. 138) dava, sotto le lettere del codice internazionale, altre due lettere «nel servizio interno»: ç `-.-..` e ão `..-.-`. I regolamenti successivi non le hanno. Il regolamento dei servizi postali e delle telecomunicazioni del 1951 (decreto n. 29.151, art. 161; abrogato nel 1979) elenca le lettere di un telegramma dalla A alla Z, e fa omettere gli accenti delle lettere che l’apparecchio non può riprodurre. Il regolamento telegrafico portoghese del 1922 (decreto n. 8:069, art. 195) ammette solo i segnali autorizzati per il servizio internazionale, senza sostituzioni né modifiche. Il traduttore lascia quindi fuori i segnali del 1901, e invia Ç come C e Ã come A.",
                },
                PLAIN,
                { h: "Fonti" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Ministero portoghese delle Comunicazioni, Diário do Governo, 30 novembre 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "N. 131 (p. 2628) — lettere e segnali tra i paesi che li accettano",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Decreto del Presidente del Brasile — portale legislativo del Senato federale. La tabella è stata letta sulla scansione della «Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901», parte II, p. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Art. 138 — i segnali dell’apparecchio Morse; «No serviço interior tem mais», ç e ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Ministero portoghese del Commercio e delle Comunicazioni, Diário do Govêrno, serie I, n. 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Art. 195 (p. 280) — solo i segnali autorizzati per il servizio internazionale, senza sostituzioni né modifiche",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Tedesco",
            summary: "Regolamento telegrafico dell’UIT (1958), n. 131",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali delle lettere tedesche che la norma internazionale (UIT-R M.1677-1) non ha — Ä, Ö, Ü e CH — seguono il n. 131 del Regolamento telegrafico dell’UIT (Ginevra, 1958). Le altre lettere, le cifre, la punteggiatura e le durate sono quelle della norma internazionale. Non abbiamo trovato alcuna tabella di lettere Morse nelle leggi della Germania.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Di queste, il traduttore mette nella tabella tedesca le lettere tedesche Ä, Ö, Ü e CH. Æ e Ø si inviano con i segnali di Ä e Ö, che il n. 131 dà loro, e si rileggono come Ä e Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Nessuno dei documenti sul Morse che abbiamo letto ha un segnale per ß. Le regole ufficiali dell’ortografia tedesca («Amtliches Regelwerk der deutschen Rechtschreibung», 2024), § 25 E2, dicono: dove ß non è disponibile, si scrive ss. Il traduttore segue questa regola: invia ß come due s e la rilegge come SS. Che SS si possa scrivere in maiuscolo è in E3 delle stesse regole.",
                },
                { chart: "sentAs" },
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "Le lettere con diacritici che la tabella tedesca non ha, come Á e Ñ, si inviano senza diacritici.",
                },
                PLAIN,
                { h: "Fonti" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Consiglio per l’ortografia tedesca (Rat für deutsche Rechtschreibung) — la copia del Ministero dell’Istruzione della Bassa Sassonia",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss dove ß non è disponibile; E3, SS in maiuscolo",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Polacco",
            summary: "Ministero polacco delle Poste e dei Telegrafi, ordinanza del 1919",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali delle lettere polacche Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż e Ź seguono l’ordinanza del Ministero polacco delle Poste e dei Telegrafi del 12 settembre 1919, «Supplemento all’alfabeto telegrafico per gli apparecchi Morse» (n. 22515/265/VIII). Constatando che all’alfabeto Morse del regolamento telegrafico internazionale mancavano queste nove lettere polacche, cosa che storpiava le parole dei telegrammi, l’ordinanza faceva usare i loro segnali nei telegrammi interni. I telegrammi polacchi per l’estero dovevano continuare a essere inviati nell’alfabeto internazionale.",
                },
                { chart: "letters" },
                {
                    p: "Il manuale di telegrafia di W. Jasiński, pubblicato dalla Direzione delle Poste e dei Telegrafi di Varsavia intorno al 1929, cita l’ordinanza e stampa un «alfabeto polacco-latino dei segni telegrafici Morse (37)»: le lettere internazionali, queste nove, e CH e Ü, con Ą e Ä, Ę e É, Ó e Ö scritte ciascuna coppia in un unico posto. La tabella polacca del traduttore segue questi 37: Ä, É e Ö si inviano con i segnali di Ą, Ę e Ó, e si rileggono come Ą, Ę e Ó.",
                },
                {
                    p: "I segnali di Ą, Ń e Ó sono quelli delle lettere facoltative Ä, Ñ e Ö dell’UIT, e quello di Ę è quello della É internazionale. Ć, Ł, Ś, Ż e Ź hanno segnali che nessun’altra tabella ha. Per riconvertire il Morse in testo, scegli quindi la lingua in cui leggerlo in «Lingua del codice Morse». Le cifre, la punteggiatura e le durate sono quelle della norma internazionale (UIT-R M.1677-1).",
                },
                CH,
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "Ogni lettera polacca ha un segnale. Le lettere con diacritici di altre lingue che la tabella polacca non ha, come Á e Ñ, si inviano senza diacritici.",
                },
                PLAIN,
                { h: "Fonti" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Ministero polacco delle Poste e dei Telegrafi, 12 settembre 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 n. 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Punto 4 (p. 7) — i segnali delle nove lettere, per il traffico interno",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Direzione delle Poste e dei Telegrafi di Varsavia, intorno al 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "p. 7, l’ordinanza del 1919; p. 9, «Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)»",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Olandese",
            summary: "Regolamento telegrafico dell’UIT (1958), n. 131",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali delle lettere olandesi che la norma internazionale (UIT-R M.1677-1) non ha — Ä, Ö e Ü — seguono il n. 131 del Regolamento telegrafico dell’UIT (Ginevra, 1958). I Paesi Bassi pubblicarono questo regolamento nell’originale francese e in una traduzione olandese nella loro raccolta dei trattati (Tractatenblad) 1959 n. 190, con la stessa tabella al n. 131. La É e le altre lettere, le cifre, la punteggiatura e le durate sono quelle della norma internazionale.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Di queste, il traduttore mette Ä, Ö e Ü nella tabella olandese. Æ e Ø si inviano con i segnali di Ä e Ö, che il n. 131 dà loro, e si rileggono come Ä e Ö.",
                },
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "Ë e Ï non hanno un segnale; si inviano come E e I, senza diacritici, e si rileggono così. Lo stesso vale per altre lettere accentate, come È ed Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Fonti" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Regno dei Paesi Bassi, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "N. 131 (p. 211) — l’originale francese e la traduzione olandese",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Svedese",
            summary: "Regolamento telegrafico dell’UIT (1958), n. 131",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali delle lettere svedesi Å, Ä e Ö seguono il n. 131 del Regolamento telegrafico dell’UIT (Ginevra, 1958). La É e le altre lettere, le cifre, la punteggiatura e le durate sono quelle della norma internazionale (UIT-R M.1677-1). Non abbiamo trovato alcuna tabella di lettere Morse nelle leggi della Svezia.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Di queste, il traduttore mette Å, Ä e Ö nella tabella svedese. Il n. 131 dà ad á e å un unico segnale; letto in svedese, `.--.-` è Å. Æ e Ø si inviano con i segnali di Ä e Ö, che il n. 131 dà loro, e si rileggono come Ä e Ö.",
                },
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "Ogni lettera svedese ha un segnale. Le lettere con diacritici che la tabella svedese non ha, come Á e Ü, si inviano senza diacritici.",
                },
                PLAIN,
                { h: "Fonti" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Turco",
            summary:
                "Regolamento telegrafico dell’UIT (1958), n. 131; modulo del Ministero turco dell’Istruzione nazionale (2012)",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "I segnali delle lettere turche Ö e Ü seguono il n. 131 del Regolamento telegrafico dell’UIT (Ginevra, 1958). La Türkiye pubblicò questo regolamento nella sua gazzetta ufficiale (Resmî Gazete) n. 12163 del 29 novembre 1965, in turco accanto al testo francese, con la stessa tabella al n. 131. Le altre lettere, le cifre, la punteggiatura e le durate sono quelle della norma internazionale (UIT-R M.1677-1).",
                },
                {
                    p: "Il segnale di Ş, `----`, segue «Mors Kodlu Haberleşme» (Comunicazione in codice Morse, 2012), un modulo per gli istituti professionali del Ministero dell’Istruzione nazionale della Türkiye (MEB). Il modulo dice che i paesi hanno aggiunto all’alfabeto Morse lettere dei propri alfabeti per il loro traffico locale, e che in Türkiye sono state aggiunte lettere come Ş, Ö e Ü. La tabella della sua figura 1.2 ha Ş `----`, Ö `---.` e Ü `..--`. «Haberleşme Teknikleri» (Tecniche di comunicazione, 2015), dello stesso Ministero, ha la stessa figura. La figura non dice da dove venga la sua tabella. Non abbiamo trovato alcun segnale per Ş nelle leggi della Türkiye né nella sua gazzetta ufficiale.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Di queste, il traduttore mette Ö e Ü nella tabella turca. Ø si invia con il segnale di Ö, che il n. 131 le dà, e si rilegge come Ö.",
                },
                {
                    p: "`----` è il segnale di CH nel n. 131, e la tabella della gazzetta della Türkiye lo riporta come ch. Il turco non scrive ch. Letto in turco, `----` è Ş.",
                },
                { h: "Lettere assenti dalla tabella" },
                {
                    p: "Ç e Ğ non hanno un segnale; si inviano come C e G, senza diacritici, e si rileggono così. Neppure la tabella del Ministero ha una riga per Ç, Ğ o İ. La ı senza punto si invia con il segnale di I, `..`. In turco la maiuscola di ı è I e la maiuscola di i è İ; entrambe si inviano come `..` e si rileggono come I. È una scelta propria del traduttore.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Fonti" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Gazzetta ufficiale della Türkiye — il decreto (Kararname) che approva i regolamenti telegrafico e telefonico allegati alla Convenzione internazionale delle telecomunicazioni",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "N. 131 (p. 11) — lettere e segnali tra i paesi che li accettano, in turco accanto al testo francese",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Ministero turco dell’Istruzione nazionale (Millî Eğitim Bakanlığı), Ankara, 2012 — un modulo per gli istituti professionali",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "p. 5, «ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir»; p. 6, figura 1.2 «Mors alfabesi»",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Ministero turco dell’Istruzione nazionale (Millî Eğitim Bakanlığı), Ankara, 2015 — un modulo per gli istituti professionali",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Figura 2.2 «Mors alfabesi» — la stessa tabella",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Vietnamita",
            summary:
                "Ortografia telegrafica — decreto n. 44-CP (1961) del Consiglio di governo del Vietnam, articolo 30",
            blocks: [
                { h: "Riferimento" },
                {
                    p: "Non abbiamo trovato alcun documento che fissi una tabella Morse per il vietnamita. I regolamenti telegrafici del Vietnam facevano scrivere, in un telegramma che non riporta i segni diacritici, le lettere con diacritici e i segni di tono per esteso con le lettere dalla A alla Z. Il traduttore chiama questo modo di scrivere ortografia telegrafica. Trascrive le lettere vietnamite nell’ortografia telegrafica e le invia con i segnali della norma internazionale (UIT-R M.1677-1). Le lettere, le cifre, la punteggiatura e le durate sono quelle della norma internazionale.",
                },
                {
                    p: "L’ortografia è quella dell’articolo 30 del regolamento sull’esercizio e sull’uso del telegrafo e del telefono, emanato con il decreto n. 44-CP del 24 aprile 1961 del Consiglio di governo (Hội đồng Chính phủ) del Vietnam. L’articolo chiede che un telegramma scritto in vietnamita riporti chiaramente i suoi segni, oppure usi le lettere qui sotto al posto dei segni.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Poiché đ si scrive D, una d senza segno si scrive Z. Ư è W e ơ è OW, ma le due insieme, ươ, sono WO. Così Việt Nam parte come VIEETJ NAM, Đức come DWCS, du lịch come ZU LICHJ e người come NGWOIF.",
                },
                { h: "Il regolamento oggi" },
                {
                    p: "Questo regolamento fu sostituito da quello del decreto n. 94-CP (1973). L’articolo 32 del nuovo regolamento dice soltanto che un telegramma in vietnamita deve riportare i segni o usare lettere al loro posto, e non indica le lettere. Il traduttore ha letto entrambi i decreti nella trascrizione di una banca dati giuridica privata; non abbiamo trovato un’immagine della gazzetta. Non abbiamo trovato neppure una norma in vigore che fissi questa ortografia: è il modo in cui si inviavano i testi ai tempi del telegrafo, non una norma in vigore.",
                },
                { h: "Che cosa ha deciso il traduttore" },
                {
                    p: "Ciò che il regolamento non dice, l’ha deciso il traduttore.",
                },
                {
                    list: [
                        "Dove va la lettera di un segno di tono — il regolamento dice solo che una lettera sostituisce un segno di tono, non dove va messa. Il traduttore la mette alla fine della parola: le lettere della parola restano nell’ordine in cui si scrivono, e la lettera del tono viene dopo di esse (Hoàng come HOANGF). Nelle parole unite da trattini va alla fine di ogni parte (Tổng-chủ-giáo come TOONGR-CHUR-GIAOS).",
                        "Testo con parole di un’altra lingua — il regolamento parla di un telegramma scritto in vietnamita, e non dice che cosa si fa con le parole di un’altra lingua. Se un testo non ha alcun segno vietnamita, il traduttore considera che non ci sia nulla da trascrivere e lo invia così com’è scritto, con le d come D (radio come RADIO). Se ne ha anche uno solo, il traduttore considera il testo vietnamita e invia ogni d come Z, anche in una parola di un’altra lingua (đài radio come DAIF RAZIO).",
                        "Tutto il testo che va in Morse — il regolamento riguarda i telegrammi. Usare la sua ortografia per tutto il testo che va in Morse è una scelta propria del traduttore.",
                    ],
                },
                {
                    p: "Il Morse si rilegge con le lettere dell’ortografia: `...- .. . . - .---` è VIEETJ. Non abbiamo trovato alcun documento che fissi regole per riconvertire l’ortografia in lettere con diacritici. Se OO sia Ô o due lettere O, e se una S alla fine di una parola sia un tono o una lettera, si può capire solo conoscendo la parola, quindi il traduttore non la riconverte.",
                },
                {
                    p: "Le lettere si trascrivono nell’ortografia telegrafica quando la «Lingua del codice Morse» è il vietnamita. Lette in un’altra lingua, le lettere vietnamite partono senza diacritici (Việt come VIET). In vietnamita É è E con il tono sắc, quindi parte come E e una S alla fine della parola, non come la É `..-..` della norma internazionale. Una lettera con un diacritico che il vietnamita non usa (Ñ, Ü) si invia senza il diacritico.",
                },
                {
                    p: "Il traduttore considera una sequenza di lettere latine come una sola parola. Se le parole non sono separate e una ha due segni di tono, entrambe le lettere vanno alla sua fine, in ordine (Hànội come HANOOIFJ).",
                },
                { h: "Fonti" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Consiglio di governo (Hội đồng Chính phủ) della Repubblica Democratica del Vietnam; sostituito nel 1973 — nella trascrizione della banca dati giuridica privata caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Articolo 30 del regolamento — le lettere usate al posto dei segni",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Consiglio di governo (Hội đồng Chính phủ) della Repubblica Democratica del Vietnam — nella trascrizione della banca dati giuridica privata caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Articolo 2 — sostituisce il regolamento del 1961; articolo 32 del regolamento telegrafico, «phải đánh dấu hoặc dùng chữ cái thay dấu»",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Lettere",
        figures: "Cifre",
        marks: "Segni di punteggiatura e altri segni",
        signals: "Segnali",
        consonants: "Consonanti",
        vowels: "Vocali",
        joined: "Lettere inviate come le lettere che le compongono",
        kana: "Kana",
        voiced: "Kana inviati con ゛ o ゜",
        sentAs: "Lettere assenti dalla tabella, inviate come un’altra",
        tones: "Segni di tono",
        signs: "Segni",
    },
    signals: {
        understood: "Compreso",
        error: "Errore",
        invitationToTransmit: "Invito a trasmettere",
        wait: "Attesa",
        endOfWork: "Fine del lavoro",
        starting: "Segnale di inizio",
    },
    code: "Segnale",
    sameAs: "Nel codice internazionale",
    madeOf: "Inviato come",
};
