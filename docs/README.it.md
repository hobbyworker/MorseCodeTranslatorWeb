<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icona dell'app"></p>

<h1 align="center">Morse Code Translator per il web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/it/services/morse-code-translator/">Sito web</a> · <a href="https://hobbyworker.me/it/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contatti</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <b>Italiano</b> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un componente web che converte il testo in codice Morse e il codice Morse di nuovo in testo, lo riproduce come suono,
salva il suono in un file WAV e legge il codice Morse da tasti, da un tasto telegrafico da tenere premuto, da un file
audio o dal microfono. Oltre al codice internazionale, scrive e legge il codice Morse di altre 16 lingue — coreano,
giapponese, cinese (due libri di codici), russo, arabo, thailandese, vietnamita e otto lingue in alfabeto latino —,
ciascuna in base alla tabella di uno standard, di un regolamento o di un manuale, citata nello strumento e
[più sotto](#lingue-del-codice-morse-e-loro-fonti). Tutto avviene nel browser: ciò che viene scritto, i file audio
scelti e ciò che sente il microfono non vengono mai inviati da nessuna parte.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator nella scheda Translate: «KOREA 한국» nella casella del testo e il suo codice Morse nella casella del codice Morse, con il segnale di inizio -.-.- prima delle lettere latine e di nuovo prima dell'hangul. Sotto la casella del testo, la lingua del codice Morse (Morse code language), 한국어 (coreano), e la sua fonte, l'allegato 1 del regolamento della Corea sull'esercizio delle stazioni radio; sotto la casella del codice Morse, Notation, Play, WAV e la velocità di riproduzione. Più in basso, i modi per inserire il codice Morse — Keys, Telegraph key, Audio file, Microphone — con i tasti: punto, linea, spazio tra lettere, spazio tra sillabe, spazio tra parole e backspace">
  </picture>
</p>

| Scritto       | Lingua del codice Morse          | Codice Morse                                                  | Riletto        |
| ------------- | -------------------------------- | ------------------------------------------------------------- | -------------- |
| SOS           | internazionale (alfabeto latino) | `... --- ...`                                                 | SOS            |
| Hello, world! | internazionale (alfabeto latino) | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | coreano                          | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | coreano                          | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | giapponese                       | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | giapponese                       | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | russo                            | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | arabo                            | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | thailandese                      | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | cinese (semplificato)            | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | cinese (tradizionale)            | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | vietnamita                       | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | tedesco                          | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | spagnolo                         | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | polacco                          | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | turco                            | `---- . -.- . .-.`                                            | ŞEKER          |

- **In entrambe le direzioni**: una casella per il testo e una per il codice Morse; scrivi in una delle due e l'altra la
  segue subito. Un carattere senza segnale appare come `#` nella casella del codice Morse (il `!` qui sopra), e un
  segnale che non è nessun carattere appare come `#` nella casella del testo. Il testo passa in Morse carattere per
  carattere, ciascuno dalla tabella in cui si trova, quindi passa anche un testo che mescola più scritture.
- **Suono**: **Play** (riproduci) fa suonare la casella del codice Morse come un tono a 600 Hz alla velocità di
  riproduzione (da 5 a 40 parole al minuto, 20 all'inizio). **WAV** (Download WAV) salva lo stesso suono come
  `morse-code.wav`: PCM a 16 bit, un canale, 8000 Hz, con 0,2 secondi di silenzio prima e dopo. Lo strumento calcola da
  sé i campioni, quindi il file è lo stesso in ogni browser.
- **Keys** (tasti): tasti sotto le caselle che inseriscono il codice Morse. **What the keys hold** (cosa contengono i
  tasti): **Dot and dash** (punto e linea, con gli spazi e un backspace), **Per character** (per carattere: un tasto per
  ogni carattere della lingua del codice Morse, con sopra il suo segnale) o **Both** (entrambi). Il coreano aggiunge uno
  spazio tra sillabe. Con Per character, le lingue che hanno un segnale di cambio hanno un tasto apposito:
  **Hangul/Latin**, **To Latin**, **To kana**, **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** (tasto telegrafico): un unico tasto grande che suona finché lo tieni premuto; una pressione breve è
  un punto e una lunga una linea. Una volta selezionato, funziona anche la barra spaziatrice. Legge alla velocità della
  tua mano (**Follow the hand**, partendo da 12 parole al minuto) o a una velocità fissa (**Set speed**), separata dalla
  velocità di riproduzione.
- **Audio file** (file audio): scegli una registrazione in codice Morse; lo strumento trova da sé il tono (tra 200 e
  3000 Hz) e la velocità, sull'intera registrazione, e dice cosa ha letto («Read at 600 Hz, 20 words a minute.»). Legge
  qualsiasi suono che il browser riesca ad aprire; Chrome ha aperto WAV, MP3, M4A (AAC), Ogg (Opus) e FLAC. Un file
  salvato dallo strumento viene riletto così com'era, da 5 a 40 parole al minuto.
- **Microphone** (microfono): ciò che sente il microfono entra nella casella del codice Morse man mano che arriva. Legge
  alla velocità che trova (**Follow the sender**) o a una velocità fissa (**Set speed**, 20 parole al minuto
  all'inizio): ascoltando man mano, non può aspettare l'intero messaggio per trovare la velocità, come può fare un file,
  e sotto le 10 parole al minuto, seguendo la velocità, legge male le prime lettere. L'ascolto si ferma quando viene
  riprodotto un suono, e la riproduzione si ferma quando inizia l'ascolto.
- **Morse code language** (lingua del codice Morse): sotto la casella del testo; la tabella con cui il codice Morse
  viene riletto, perché un segnale non dice nulla della scrittura in cui è stato inviato: `.-` è A nel codice
  internazionale, ㅗ in coreano, イ in giapponese, А in russo, ا in arabo e า in thailandese. All'inizio è la lingua
  della pagina, se esiste una tabella per essa, altrimenti il codice internazionale; quando scrivi un testo che la
  lingua scelta non può rileggere, passa alla lingua che può farlo. La riga sotto indica la fonte della tabella e apre
  la sua pagina della guida.
- **Disposizione e notazione** (**Layout**, **Notation**): le due caselle affiancate o una sopra l'altra, con l'una o
  l'altra per prima; punti e linee scritti `.` `-` oppure `·` `−`. Le caselle hanno la stessa altezza e tengono in vista
  la propria fine mentre entra il codice Morse.
- **Guide** (guida): la seconda scheda; una pagina per ogni lingua, con ciò che segue la sua tabella, la tabella
  disegnata a partire dalla stessa tabella che usa lo strumento, ciò che lo strumento ha deciso dove nessun documento si
  pronuncia, e le fonti.

<p align="center"><img src="../.github/keys.png" width="720" alt="La scheda Translate con «NHKテレビ» nella casella del testo, la lingua del codice Morse 日本語 (giapponese) e What the keys hold impostato su Per character: tasti per le cifre, i kana nell'ordine della tabella gojūon, i segni di sonorizzazione e semisonorizzazione e la punteggiatura, ciascuno con il suo segnale sotto, poi To Latin, Word space e backspace"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="La scheda Guide aperta sul giapponese: a sinistra l'elenco delle lingue, ciascuna con la sua fonte sotto; a destra ciò che segue la tabella — la tabella allegata 1 delle Norme sull'esercizio delle stazioni radio del Giappone — e lo schema dei kana, ciascuno con il suo segnale e la lettera internazionale che ha lo stesso segnale"></p>

L'interfaccia dello strumento e la sua guida sono disponibili in 22 lingue e seguono la lingua della pagina in cui si
trovano; per le altre lingue usano l'inglese. I suoi colori seguono l'impostazione chiara o scura del dispositivo,
oppure quella della pagina quando la pagina gliela passa.

Il codice sorgente di questo repository è distribuito con licenza MIT. I numeri dei due libri di codici cinesi in
`src/data/codebook-tables.ts` sono dati tratti dalla Unicode Han Database (Unicode License v3) e dalle tabelle di
corrispondenza CNS 11643 (Open Government Data License, versione 1.0) — vedi
[`licenses/data.txt`](../licenses/data.txt). L'icona in alto è mostrata solo a titolo illustrativo: non è coperta dalla
licenza MIT ma dalla licenza CC BY-SA 4.0 ([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e non è inclusa
nelle build ottenute da questo repository.

## Lingue del codice Morse e loro fonti

Ogni tabella usata dallo strumento è tratta da un documento — uno standard, una legge o un regolamento, oppure un
manuale — letto nell'originale; nessun segnale è scritto a memoria. Dove i documenti non dicono come fare qualcosa (come
inviare una lettera che manca in una tabella, come passare da una tabella all'altra in uno stesso testo), decide lo
strumento, e la sua guida lo dichiara. La guida dello strumento ha una pagina per ogni lingua con le stesse fonti e le
tabelle complete.

| Lingua del codice Morse                          | Tabella                                                                                                          | Passaggio alle lettere latine e ritorno |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| internazionale (alfabeto latino)                 | Raccomandazione ITU-R M.1677-1 (2009)                                                                            | —                                       |
| coreano                                          | 「무선국의 운용 등에 관한 규정」 (Repubblica di Corea), allegato 1                                               | `-.-.-` in entrambe le direzioni        |
| giapponese                                       | 「無線局運用規則」 (Giappone), tabella allegata 1, 和文                                                          | ラタ `...-.` e ホレ `-..---`            |
| cinese (semplificato)                            | numeri a quattro cifre di 「标准电码本（修订本）」 (1983)                                                        | — (le cifre sono internazionali)        |
| cinese (tradizionale)                            | numeri a quattro cifre di 「電碼新編」 (1976)                                                                    | — (le cifre sono internazionali)        |
| russo                                            | Ministero dell'Aviazione civile dell'URSS, istruzioni sulle telecomunicazioni aeronautiche internazionali (1974) | `-.-.-` in entrambe le direzioni        |
| arabo                                            | Dipartimento della Guerra degli Stati Uniti, TM 11-459 (1943), appendice VII                                     | `-.-.-` in entrambe le direzioni        |
| thailandese                                      | Marina reale thailandese, manuale delle procedure di comunicazione navale (2012), 203.2                          | EG EG e ท ท                             |
| vietnamita                                       | grafia telegrafica del decreto n. 44-CP (1961), articolo 30, inviata nel codice internazionale                   | —                                       |
| spagnolo, portoghese, tedesco, olandese, svedese | Regolamento telegrafico dell'ITU (Ginevra, 1958), n. 131                                                         | —                                       |
| turco                                            | Regolamento telegrafico dell'ITU (1958), n. 131, e il modulo del Ministero dell'Istruzione nazionale (2012)      | —                                       |
| polacco                                          | Ministero delle Poste e dei Telegrafi polacco, ordinanza del 12 settembre 1919                                   | —                                       |
| francese                                         | Ministero degli Affari militari polacco, istruzione sulla trasmissione e ricezione del Morse (1928), § 6         | —                                       |

### Tempi, velocità e scrittura

- **Tempi**: le durate della Raccomandazione ITU-R M.1677-1, sezione 2: una linea dura tre punti; lo spazio tra gli
  elementi di una lettera è di un punto, tra lettere di tre, tra parole di sette. Il suono viene riprodotto con queste
  durate, e il file audio, il microfono e il tasto telegrafico vengono letti con le stesse proporzioni.
- **Velocità**: la Raccomandazione non ne fissa nessuna. «Parole al minuto» conta quante volte al minuto verrebbe
  inviata la parola PARIS: PARIS dura 50 punti compreso lo spazio che la segue, quindi a 20 parole al minuto un punto
  dura 60 millisecondi.
- **Scrittura**: la Raccomandazione non dice come si scrive il Morse. Lo strumento scrive un punto come `.` e una linea
  come `-` (oppure `·` `−`), uno spazio tra lettere e `/` tra parole. Nella casella del codice Morse accetta anche punti
  scritti `·` o `•`, linee scritte `−`, `–` o `_`, e parole separate da `|` o da tre o più spazi.

### Internazionale (alfabeto latino)

- **Tabella**: le lettere, le cifre, i segni di punteggiatura e i segnali della Raccomandazione ITU-R M.1677-1, sezione
  1.1, e niente che non vi sia. Il segno di moltiplicazione × viene inviato come X (3.2), e l'«invito a trasmettere» è
  il segnale di K; entrambi vengono riletti come la lettera.
- **Deciso dallo strumento**: un carattere che la Raccomandazione non ha (`!` `&` `$` `;` `%` e altri) diventa `#`. Una
  lettera latina con segni che la Raccomandazione non ha (à, ç, ñ, ö e altre) viene inviata senza i segni: ß come ss
  (§ 25 E2 delle regole ufficiali dell'ortografia tedesca), đ come d, œ come o ed e. Una lettera che è una lettera a sé
  e non una lettera con un segno sopra, come Ł, cambia la lingua del codice Morse in una che la contiene.
- **Fonte**:
  [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), Unione
  internazionale delle telecomunicazioni (ITU), ottobre 2009: 1.1, lettere, cifre, segni di punteggiatura e segnali; 2,
  tempi; 3.2, il segno di moltiplicazione.

### Coreano

- **Tabella**: l'allegato 1 di 「무선국의 운용 등에 관한 규정」 (Regolamento sull'esercizio delle stazioni radio, un
  avviso dell'Ufficio centrale di gestione radio della Corea), «1. Codice Morse per la radiotelegrafia — A. Coreano»:
  14 consonanti e 12 vocali. Ciascuna è il segnale di una lettera latina del codice internazionale (`.-` lì è A e qui
  ㅗ). Le cifre e i segni di punteggiatura sono quelli internazionali.
- **Deciso dallo strumento**
  - La tabella non ha segnali per le consonanti doppie ㄲ ㄸ ㅃ ㅆ ㅉ né per le vocali ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ;
    l'Ortografia coreana, articolo 4, nota 1, le elenca come lettere «scritte combinando due o più lettere». Ciascuna
    viene inviata come le lettere che la compongono, nell'ordine di scrittura (ㅙ come ㅗ ㅐ), e così anche un gruppo
    consonantico finale (ㄳ ㄺ …).
  - Il regolamento non fissa lo spazio tra sillabe. L'edizione coreana di «Ethics and Operating Procedures for the Radio
    Amateur» della IARU indica cinque punti tra i caratteri hangul; lo strumento lascia tre punti tra lettere, cinque
    tra sillabe e sette tra parole, e scrive le sillabe separate da due spazi. Il Morse senza spazi tra sillabe viene
    composto in sillabe come fa una tastiera coreana, quindi una consonante doppia può uscire in un altro modo
    (`-.- . .-- .-- .` è 아빠 o 압바).
  - Dove il testo passa dall'hangul alle lettere latine o viceversa, viene inviato il segnale di inizio `-.-.-` — il
    segnale di inizio del codice internazionale e il «segnale di inizio della comunicazione» (통신개시의 신호) del
    regolamento, che non è un carattere di nessuna delle due tabelle —, e lì la lettura cambia tabella. È un metodo
    proprio dello strumento, non un segnale che il regolamento stabilisca a questo scopo.
- **Fonti**
  - [무선국의 운용 등에 관한 규정 (Regolamento sull'esercizio delle stazioni radio)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정),
    Ufficio centrale di gestione radio, Repubblica di Corea — Centro d'informazione legislativa della Corea: allegato 1,
    «1. Codice Morse per la radiotelegrafia», A. Coreano; il «segnale di inizio della comunicazione» tra i suoi segnali.
  - [한글 맞춤법 (Ortografia coreana)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    avviso 2017-12 del Ministero della Cultura, dello Sport e del Turismo — Istituto nazionale della lingua coreana:
    articolo 4, nota 1.
  - [아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, edizione coreana)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    International Amateur Radio Union (IARU): pagina 25, la nota del traduttore sullo spazio tra i caratteri hangul.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: il segnale di
    inizio; cifre e segni di punteggiatura.

### Giapponese

- **Tabella**: la tabella allegata 1 di 「無線局運用規則」 (Norme sull'esercizio delle stazioni radio), «1 和文», con le
  sue note. Le cifre e la punteggiatura che mancano nella tabella sono quelle internazionali.
- **Deciso dallo strumento**
  - I kana sonori e semisonori vengono inviati come il kana più ゛ o ゜, e vengono riuniti alla rilettura (ガ è カ e
    ゛). Gli hiragana vengono inviati come katakana, i kana piccoli come quelli grandi, quelli a mezza larghezza come
    quelli a larghezza piena: がっこう viene riletto come ガツコウ. Le cifre kanji da 一 a 〇 vengono inviate come da
    1 a 0 e rilette come da 1 a 0. I kanji, 。 e 「 non sono nella tabella e diventano `#`.
  - Un testo che passa dai kana alle lettere latine invia ラタ `...-.`, e al ritorno ホレ `-..---`: abbreviazioni per il
    solo uso interno della tabella allegata 2 delle stesse Norme. Usarle all'interno di un testo per cambiare tabella è
    un metodo proprio dello strumento, che non aggiunge ラタ alla fine di un messaggio. Il 「和欧文切替符号」 ツツ delle
    Norme come promulgate in origine (1950) non vi figura più e non viene usato.
  - I tasti dei kana seguono l'ordine della tabella gojūon, anche se le Norme li elencano nell'ordine iroha.
- **Fonti**
  - [無線局運用規則 (Norme sull'esercizio delle stazioni radio)](https://laws.e-gov.go.jp/law/325M50080000017), regola
    n. 17 del 1950 della Commissione di regolamentazione radio — e-Gov Law Search: articolo 12; tabella allegata 1,
    «1 和文» e le sue note; tabella allegata 2, «2 (2) abbreviazioni per il solo uso interno», ホレ e ラタ; articolo 29,
    comma 3.
  - [官報 号外第126号 (Gazzetta ufficiale, numero straordinario 126, 30 novembre 1950)](https://dl.ndl.go.jp/pid/2963714/1/33),
    Ufficio tipografico del Ministero delle Finanze — Collezioni digitali della Biblioteca nazionale della Dieta: le
    Norme come promulgate, con il 「和欧文切替符号」 ツツ nella tabella allegata 2 (p. 42); la tabella 和文 (pp. 32–33)
    è la stessa di oggi.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Consorzio Unicode: 30AC KATAKANA LETTER GA, scomposto in 30AB (カ) e 3099 (il segno di sonorizzazione).

### Cinese (semplificato e tradizionale)

- **Tabella**: un sinogramma viene inviato come le quattro cifre del suo numero in un libro di codici telegrafici, come
  una parola a sé: i telegrammi originati in Cina o destinati alla Cina potevano essere scritti in gruppi di quattro
  cifre (Regolamento telegrafico dell'ITU, 1958, n. 142). I libri sono due, e quindi due le lingue:
  **Cinese (semplificato)** legge 「标准电码本（修订本）」 (人民邮电出版社, 1983; 7078 caratteri), e
  **Cinese (tradizionale)** 「電碼新編」 (1976; 9026 caratteri). Una pagina in `zh-hans` parte dal primo, una pagina in
  `zh-hant` dal secondo.
- **Da dove vengono i numeri**: le proprietà kMainlandTelegraph e kTaiwanTelegraph della Unicode Han Database: proprietà
  provvisorie (Provisional), derivate da una tabella di conversione del 1984 e corrette sui due libri nel 2018. 61 celle
  di 電碼新編 vengono lette nella forma che le tabelle di corrispondenza CNS 11643 riportano oggi in quella posizione
  (爲 come 為); la forma stampata viene inviata con lo stesso numero. La tabella è generata da
  `scripts/make-codebooks.mjs` e non è scritta a mano.
- **Deciso dallo strumento**
  - Le lettere latine, le cifre e la punteggiatura sono quelle internazionali. 。 viene inviato come punto, 、 come
    virgola, 「」『』 come virgolette. Non si usano i segnali di tre lettere dei libri, i loro numeri per i caratteri
    che non sono sinogrammi, né le cifre abbreviate dell'ITU.
  - Un carattere che non è nel libro diventa `#`; le forme semplificate e quelle tradizionali non vengono scambiate tra
    loro: scrivere un testo che l'altro libro legge meglio cambia la lingua in quella dell'altro libro.
  - Alla rilettura, una parola fatta solo di quattro cifre è il carattere del libro per quel numero, e i sinogrammi
    vengono scritti attaccati. Anche un numero di quattro cifre nel testo viene riletto come un carattere.
  - I sinogrammi sono anche lettere del giapponese e del coreano: quando la lingua del codice Morse è il giapponese o il
    coreano, o il testo contiene kana o hangul, i sinogrammi non vengono numerati (`#`). In un'altra lingua, scrivere
    sinogrammi cambia la lingua in cinese.
  - I due libri sono un file a parte di circa 60 kB, caricato la prima volta che si sceglie una lingua cinese, si
    scrivono sinogrammi o si apre una pagina cinese della guida; fino ad allora un sinogramma appare come `#`.
- **Fonti**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — Biblioteca e Archivi dell'ITU: articolo 19, n. 142, gruppi di quattro cifre nei telegrammi originati in
    Cina o destinati alla Cina; articolo 16, nn. 124–126, le cifre e i segnali delle cifre abbreviate.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Consorzio Unicode, 2026: kMainlandTelegraph e kTaiwanTelegraph, il numero di ogni carattere.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Consorzio
    Unicode, 2026: la descrizione di entrambe le proprietà — Provisional, derivate da una tabella di conversione del
    1984 (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    documento L2/18-096 dello Unicode Technical Committee, 2018, e
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018: i
    valori corretti sui libri, con le immagini delle loro pagine.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编,
    人民邮电出版社, 1983 — la scheda di catalogo della Biblioteca nazionale della Dieta del Giappone.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部
    (Ministero degli Affari digitali), 2026 — open data con la Open Government Data License, versione 1.0: le forme
    scritte oggi nelle celle 0000–7902.

### Russo

- **Tabella**: le 31 lettere russe di 「Методические указания по вопросам международной авиационной электросвязи」
  (1974) del Ministero dell'Aviazione civile dell'URSS, appendice 4. Nelle leggi in vigore in Russia non è stata trovata
  nessuna tabella del Morse cirillico: le regole del radiosport del Ministero dello Sport (2022) definiscono il codice
  Morse come ITU-R M.1677-1 e non danno nessuna tabella per il cirillico. Le cifre e la punteggiatura sono quelle
  internazionali; la punteggiatura che le istruzioni indicano come «usata solo in URSS» (il punto `......`, la virgola
  `.-.-.-` e altri) non viene usata, perché le regole di oggi definiscono il Morse come il codice internazionale.
- **Deciso dallo strumento**
  - Ъ non è nelle istruzioni: è `.--.-.`, come lo danno sia il manuale navale sovietico di S. N. Arkhipov (1949) sia il
    TM 11-459 (1943) del Dipartimento della Guerra degli Stati Uniti — la @ internazionale, che perciò il russo invia
    passando alle lettere latine.
  - Ё viene inviata come Е.
  - Dove il testo passa dalle lettere cirilliche a quelle latine o viceversa, viene inviato il segnale di inizio
    `-.-.-`, come in coreano: i documenti non danno nessun segnale di cambio.
  - I tasti seguono la tastiera ЙЦУКЕН.
  - La pagina della guida ripercorre la storia della tabella dal decreto del 1856 (Raccolta completa delle leggi,
    n. 30631) e ne riporta la tabella.
- **Fonti**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    Ministero dell'Aviazione civile dell'URSS, 1974 — scansione su Internet Archive: appendice 4, «Сигналы
    международного кода Морзе» (p. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349) e
    [отд. 2](https://elib.shpl.ru/ru/nodes/350), Impero russo, 1856 — biblioteca elettronica della Biblioteca storica
    pubblica statale di Russia: n. 30631 del 21 giugno 1856 (p. 366) e la sua tabella (p. 204).
  - [Правила вида спорта «радиоспорт» (Regole del radiosport)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    ordinanza del Ministero dello Sport della Russia n. 230 del 28 marzo 2022: 1.24, definizione del codice Morse;
    18.1.2.4, tempi; 18.2.4.29, radiogrammi in cirillico.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Dipartimento della Guerra degli Stati Uniti, 1943 — govinfo.gov: appendice VII, 2 «Russian Morse characters»
    (p. 71), Ъ.
  - [Наблюдение и связь на военном корабле (3ª ed.)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Arkhipov — Casa editrice militare del Ministero delle Forze armate dell'URSS, 1949 — scansione su Internet
    Archive: appendice II, «Азбука Морзе» (p. 89), Ъ.

### Arabo

- **Tabella**: non è stata trovata nessuna tabella pubblicata da un paese arabo o dall'ITU, quindi lo strumento legge la
  tabella del TM 11-459 (1943) del Dipartimento della Guerra degli Stati Uniti, appendice VII 3: 28 lettere e ء. Lo
  stesso disegno fu stampato lo stesso anno su QST, la rivista della American Radio Relay League, in un articolo secondo
  cui la tabella veniva dal telegrafista di un ufficio telegrafico dell'Alto Egitto nel 1936: due stampe di una sola
  tabella, non due tabelle che si confermano a vicenda. Otto delle sue lettere concordano con un articolo del 1936 sul
  sistema usato in Egitto e in Sudan. Entrambe le stampe disegnavano la cella `...-` senza il punto di ض; QST lo
  corresse nel marzo 1943, e lo strumento scrive ض.
- **Deciso dallo strumento**
  - Una lettera che non è nella tabella viene inviata come la lettera su cui è scritta: ة come ه, أ إ آ ٱ come ا, ؤ come
    و, ئ ى come ي (la ى della tabella è scritta ي). Le vocali brevi e il tatweel ـ non vengono inviati, come dice QST.
  - Le cifre arabo-indiche e arabo-indiche orientali vengono inviate come 0–9, e ، ؟ come la virgola e il punto
    interrogativo internazionali; ؛ è `#`.
  - Dove il testo passa dalle lettere arabe a quelle latine o viceversa, viene inviato `-.-.-`, come in coreano.
  - I tasti seguono la tastiera araba. La casella del testo prende la direzione della prima lettera scritta.
- **Fonti**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Dipartimento della Guerra degli Stati Uniti, 1943 — govinfo.gov: appendice VII, 3 «Arabic Morse characters» (p. 72).
  - [QST, gennaio 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League — scansione su
    Internet Archive: W. H. Worrell, «The Arabic Telegraphic Alphabet» (p. 34), e la nota sull'autore (p. 16).
  - [QST, marzo 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: «Feed Back» (p. 90), il punto mancante
    sopra la lettera di ḍ.
  - [Bantu Studies, vol. 10, n. 1 (marzo 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N. Tucker,
    «African Alphabets and the Telegraph Problem» — un articolo di una rivista scientifica: pp. 67–68, otto lettere del
    sistema per inviare l'arabo in Egitto e in Sudan.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: solo lettere latine,
    cifre e punteggiatura, compresa la sua edizione araba.

### Thailandese

- **Tabella**: non è stata trovata nessuna tabella pubblicata da una legge thailandese o dalla NBTC, quindi lo strumento
  legge la tabella di 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012) della Marina reale thailandese, 203.2. Dove
  「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) dell'Aeronautica reale thailandese e l'Enciclopedia thailandese per ragazzi (vol. 7)
  concordano contro di essa, lo strumento segue questi due testi: ็ è `---..` (la marina dà `.-.-`, il segnale di แ), ๆ è
  `---.-` e ฯลฯ è `-.---` (la marina ha questi due invertiti).
- **Deciso dallo strumento**
  - Le lettere di una stessa cella condividono il suo segnale e vengono rilette come la prima lettera della cella (ฆ
    come ค, ไ come ใ). ั้ e ฯลฯ sono un solo segnale ciascuno. ฃ ฅ ๅ, che non sono nella tabella, vengono inviati come ข ค
    า, che suonano uguali, e ฤา come ฤ e า. Le cifre thailandesi vengono inviate come 0–9. I caratteri vengono inviati
    nell'ordine in cui sono scritti.
  - ๊ ha il segnale della cifra 7 e ็ quello dell'8: ๊ viene letto come tale solo subito dopo una consonante o una vocale
    scritta sopra o sotto, e ็ solo subito dopo una consonante; un 7 o un 8 in quelle posizioni viene inviato passando
    alle lettere latine.
  - Uno spazio tra parole thailandesi viene inviato come il segno di spazio della tabella, `.--.--` (2.8.2); anche
    `.-..--`, che dà l'aeronautica, viene letto come spazio.
  - Dove il testo passa alle lettere latine viene inviato EG EG, e ท ท dove torna indietro (il 2.7 del manuale, per i
    testi dei messaggi della marina stessa), separati dallo spazio tra lettere: `. --. . --.`, `-..-- -..--`. EG EG
    viene letto come segnale solo mentre si legge il thailandese, e ท ท solo mentre si legge il codice internazionale.
    Usarli in qualsiasi testo è una scelta propria dello strumento.
  - I tasti delle consonanti seguono l'ordine da ก a ฮ.
- **Fonti**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Marina reale thailandese, Dipartimento
    delle comunicazioni e della tecnologia dell'informazione navale, 2012: 203 «สัญญาณมอร์สสากล และสัญญาณมอร์สไทย»
    (pp. 39–42) — la tabella, le cifre, i messaggi misti, i tempi, il segno di spazio.
  - [ยุคแรก (La prima epoca)](https://www.ncit.navy.mi.th/The-first-era), Marina reale thailandese, Dipartimento delle
    comunicazioni e della tecnologia dell'informazione navale: il Morse thailandese in uso ufficiale dal 1º novembre
    1912 (B.E. 2455).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Aeronautica reale thailandese, Direzione delle comunicazioni e dell'elettronica, 2024: «ประมวลสัญญาณมอร์สไทย»
    (pp. 27–29) — i segnali di ็, ั้, ๆ, ฯลฯ e il segno di spazio.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Fondazione dell'Enciclopedia
    thailandese per ragazzi — un'enciclopedia realizzata per incarico reale, non un regolamento né un manuale:
    «โทรคมนาคม (ภาคแรก)», p. 269, la tabella del Morse telegrafico thailandese usato per la prima volta il 1º novembre
    1912 e la sua nota.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: cifre e
    punteggiatura.

### Vietnamita

- **Tabella**: non esiste una tabella Morse delle lettere vietnamite. Le lettere con segni e i toni vengono scritti per
  esteso con le lettere A–Z — la grafia telegrafica dell'articolo 30 del regolamento emanato con il decreto n. 44-CP
  (1961) del Consiglio di governo — e inviati nel codice internazionale: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W, ƯƠ
  WO; i toni sắc S, huyền F, hỏi R, ngã X, nặng J. Il decreto è stato letto solo nella trascrizione di una banca dati
  giuridica privata, e la guida lo dice.
- **Deciso dallo strumento** (l'articolo non lo dice)
  - La lettera del tono va alla fine della parola, intesa come una sequenza di lettere latine (Hoàng come HOANGF); ogni
    parte di una parola con il trattino a sé; due segni di tono in una parola uno dopo l'altro (Hànội come HANOOIFJ).
    Việt Nam viene inviato come VIEETJ NAM, Đức come DWCS, người come NGWOIF.
  - Un testo senza segni vietnamiti viene inviato così com'è scritto (d come D). Un testo che ne ha anche uno solo viene
    inviato con ogni d come Z, anche in una parola di un'altra lingua mescolata al testo.
  - Solo quando la lingua del codice Morse è il vietnamita; allora un segno su una vocale viene letto come vietnamita (É
    è E e S). In un'altra lingua, le lettere vietnamite vengono inviate come le loro lettere semplici, e un testo
    vietnamita non cambia la lingua.
  - Alla rilettura, la grafia resta com'è (VIEETJ): nessun documento dà una regola per rimettere i segni. I tasti sono
    quelli internazionali.
- **Fonti**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Consiglio di governo (Hội đồng Chính phủ), sostituito nel 1973 — nella trascrizione della banca dati giuridica
    privata caselaw.vn: articolo 30 del regolamento, le lettere usate al posto dei segni.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Consiglio di governo — nella trascrizione di caselaw.vn: articolo 2, che sostituisce il regolamento del 1961;
    articolo 32 del regolamento telegrafico, «phải đánh dấu hoặc dùng chữ cái thay dấu».
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: lettere, cifre,
    punteggiatura e tempi.

### Lingue in alfabeto latino

Spagnolo, portoghese, tedesco, olandese, svedese, polacco, francese e turco leggono il codice internazionale e le
proprie lettere per cui un documento fornisce i segnali. Le loro pagine hanno in comune quanto segue:

- **Le lettere facoltative**: il n. 131 del Regolamento telegrafico dell'ITU (Ginevra, 1958) ne consente l'uso «nelle
  relazioni tra i paesi che le accettano»: ä o æ `.-.-`, á o å `.--.-`, ch `----`, ñ `--.--`, ö o ø `---.`, ü `..--`.
  Nel regolamento di Bruxelles del 1928 erano nella tabella delle lettere; la Raccomandazione F.1 del CCITT (1980) è il
  documento ITU più recente trovato che le riporta; ITU-R M.1677-1 non ne ha nessuna, solo É. I loro segnali non sono
  quelli di nessuna lettera internazionale, quindi vengono riletti nella lingua scelta: `---.` è Ö in tedesco e Ó in
  polacco.
- **CH**: c e h inviate come un solo segnale. Il ch nella casella del testo viene inviato come c e h (così il «ch»
  inglese resta di due lettere), e `----` viene riletto come CH.
- **Le lettere che mancano in una tabella** vengono inviate senza i loro segni e contano come rilette: una Ó scritta in
  spagnolo viene inviata come O anche se il polacco ha un segnale per essa, e non cambia la lingua in polacco. Solo una
  lettera che è una lettera a sé, non una lettera con un segno (Ł, Æ, Ø), cambia la lingua. È una scelta propria dello
  strumento; le basi più vicine sono le norme telegrafiche della Polonia del 1931 (§ 88), il regolamento dei servizi
  postali e delle telecomunicazioni del Brasile del 1951 (articolo 161) e il regolamento dell'ITU del 1958 (n. 89).
- **Tasti**: le lettere proprie di una lingua stanno dove le ha la sua tastiera (le Ü Ö Ä della QWERTZ tedesca, l'AZERTY
  per il francese, la Ñ spagnola, le Å Ö Ä svedesi, le Ü Ş Ö della tastiera Q turca); le lettere che la sua tastiera non
  ha seguono l'ultima fila di lettere, e il polacco ha le sue nove lettere in una sola fila.
- **Fonti comuni**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — Biblioteca e Archivi dell'ITU: articolo 16, n. 131 (p. 21); n. 89 (p. 15), la e accentata sui telegrafi
    stampanti.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Ufficio dell'Unione telegrafica internazionale (Berna), 1928: sezione A, «Signaux du code Morse» (p. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, «Transmission of accented letters (other than e)» (p. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: le lettere a–z e la
    e accentata; cifre, punteggiatura e tempi.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 n. 36, posizione 275 — la banca dati degli atti del Sejm: § 88, lettere latine con segni, senza
    i segni dove inviarli è difficile.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    regolamento dei servizi postali e delle telecomunicazioni del Brasile, abrogato nel 1979 — Presidenza del Brasile:
    articolo 161, le lettere di un telegramma vanno dalla A alla Z; gli accenti che l'apparecchio non può riprodurre
    vengono omessi (§ 1).

#### Spagnolo

Á Ñ Ü CH, dal n. 131. Í Ó Ú vengono inviate come I O U. ¿ e ¡ non vengono inviati: nessuna tabella li ha, e il ? o il !
alla fine della frase dice la stessa cosa (il ! stesso, che il codice internazionale non ha, è `#`).

#### Portoghese

Á, dal n. 131. Ç Ã Õ non vengono aggiunte: il decreto n. 4.053 del 1901 del Brasile dava segnali per uso interno per ç e
ão, ma il suo regolamento del 1951 faceva omettere gli accenti, e quello del Portogallo del 1922 ammetteva solo i
segnali del servizio internazionale.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  Ministero delle Comunicazioni portoghese, Diário do Governo, 30 novembre 1960: n. 131 (p. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), decreto del
  Presidente del Brasile — il portale della legislazione del Senato federale (la tabella è stata letta sulla scansione
  della raccolta delle leggi del 1901, parte II, p. 677): articolo 138, «No serviço interior tem mais», ç e ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), Ministero del Commercio e
  delle Comunicazioni portoghese, Diário do Govêrno: articolo 195 (p. 280), solo i segnali autorizzati per il servizio
  internazionale.

#### Tedesco

Ä Ö Ü CH, dal n. 131; Æ Ø vengono inviate con i segnali di Ä Ö e rilette come Ä Ö. ß viene inviata come ss — § 25 E2
delle regole ufficiali dell'ortografia tedesca, per i casi in cui ß non è disponibile.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Consiglio per l'ortografia tedesca — la copia del Ministero dell'Istruzione della Bassa Sassonia: § 25 E2 ed E3.

#### Olandese

Ä Ö Ü, dal n. 131; Æ Ø vengono inviate con i segnali di Ä Ö e rilette come Ä Ö. Ë Ï vengono inviate come E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Regno dei Paesi Bassi, 1959: n. 131 (p. 211), l'originale francese e la traduzione olandese.

#### Svedese

Å Ä Ö, dal n. 131; Æ Ø vengono inviate con i segnali di Ä Ö e rilette come Ä Ö.

#### Turco

Ö Ü dal n. 131, e Ş `----` dai moduli del Ministero dell'Istruzione nazionale per le scuole professionali (2012, 2015) —
il segnale di CH nel n. 131, che il turco non usa. Ø viene inviata con il segnale di Ö. Ç e Ğ, i cui segnali non sono
stati trovati, vengono inviate senza i loro segni; ı e İ vengono inviate come I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), gazzetta ufficiale della
  Türkiye: n. 131 (p. 11), in turco accanto al testo francese.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Ministero dell'Istruzione nazionale, Ankara, 2012: p. 5, «ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir»;
  p. 6, figura 1.2 «Mors alfabesi».
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  Ministero dell'Istruzione nazionale, Ankara, 2015: figura 2.2 «Mors alfabesi», la stessa tabella.

#### Polacco

Le nove lettere dell'ordinanza del 1919 del Ministero delle Poste e dei Telegrafi (Ą Ć Ę Ł Ń Ó Ś Ź Ż), con CH e Ü come
nei 37 segnali del manuale della Direzione delle Poste e dei Telegrafi (1929 circa); Ä É Ö condividono le celle di Ą Ę
Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  Ministero delle Poste e dei Telegrafi polacco, 12 settembre 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów
  1919 n. 14, Polona: posizione 4 (p. 7), i segnali delle nove lettere, per il traffico interno.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Direzione delle Poste e dei Telegrafi di Varsavia, 1929 circa — Polona: p. 7, l'ordinanza del 1919; p. 9,
  l'alfabeto polacco-latino di 37 segnali.

#### Francese

Non è stato trovato nessun documento pubblicato in Francia che dia i segnali per à e ç, quindi lo strumento legge
l'«Alfabet francuski» dell'istruzione sulla trasmissione e ricezione del Morse (1928) del Ministero degli Affari
militari polacco, § 6: À Ç É — gli stessi di due manuali di un editore militare francese — e Ü CH dal n. 131. Â, che
l'istruzione mette nella cella di À, viene inviata con il suo segnale, ed È Ê con quello di É; alla rilettura, una cella
è la sua prima lettera (TRÈS viene riletto TRÉS). Ë Î Ï Ô Ù Û Ÿ vengono inviate senza i loro segni, e Œ come OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  Ministero degli Affari militari polacco, Varsavia, 1928 — Polona: § 6 «Znaki Morse'a wg. kolejności alfabetycznej»
  (pp. 6–7), la colonna «Alfabet francuski».
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — scansione su Internet Archive: «Suppléments. I. Signaux Morse»
  (p. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert e Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — scansione su Internet Archive: «4° Lettres avec
  accent ou signe» (p. 5), ä, à, ç, é, ö, ü.

### Lingue lette con il codice internazionale

- **Italiano e indonesiano**: non è stato trovato nessun documento che dia i segnali per le loro lettere con segni;
  leggono il codice internazionale, e le loro lettere vengono inviate senza segni.
- **Hindi**: il servizio telegrafico dell'India introdusse il Morse in hindi a partire dal 1949, ma non è stata trovata
  nessuna tabella da esso pubblicata; l'unica tabella trovata è in un articolo di un linguista (A. R. Kelkar, 1969),
  senza alcuna regola per rileggerla. L'hindi legge il codice internazionale.

## Provalo

Morse Code Translator è online su [hobbyworker.me](https://hobbyworker.me/it/services/morse-code-translator/).

## Requisiti

- Un browser aggiornato: Chrome o Edge 123 o successivi, Safari 17.5 o successivi, Firefox 125 o successivi — le prime
  versioni con tutto ciò che lo strumento usa (`light-dark()` di CSS, `Intl.Segmenter`), secondo i dati di compatibilità
  di MDN. È stato provato in Chrome su macOS.
- Il suono viene prodotto con la Web Audio API e parte solo dopo una pressione, come richiedono i browser.
- Il microfono richiede una pagina sicura (HTTPS, o `localhost`) e il permesso del visitatore; dentro un `<iframe>` il
  frame deve consentirlo (`allow="microphone"`). Legge il suono con un `AudioWorklet` caricato da un indirizzo `blob:`.
- Nessun server viene contattato: lo strumento non fa richieste oltre al caricamento dei propri file — il modulo e i
  suoi chunk, dalla cartella in cui si trova il modulo. Una Content Security Policy deve consentire quei file e il
  worklet del microfono (`script-src 'self' blob:`) e gli stili che l'elemento inserisce nel proprio shadow root
  (`style-src 'unsafe-inline'`).

## Compilazione

```sh
npm install
npm run dev     # la pagina demo sulla porta 5198, con i selettori di lingua, tema e larghezza
npm test        # test unitari (Vitest)
npm run check   # formattazione, tipi e il controllo che ogni import punti verso l'interno
npm run build   # dist/morse-code-translator.js, i suoi chunk e THIRD_PARTY_LICENSES.txt
```

La compilazione e i test sono stati verificati con Node.js 24.

`dist/morse-code-translator.js` è un modulo ES che include Svelte e registra `<morse-code-translator>` al caricamento.
Accanto ci sono i file che carica quando servono: i testi e la guida di ogni lingua (`morse-code-translator-en-….js`,
`morse-code-translator-ko-….js`) e i due libri di codici cinesi (`morse-code-translator-codebook-tables-….js`). Tienili
nella stessa cartella e distribuisci insieme a loro `THIRD_PARTY_LICENSES.txt`.

I libri di codici in `src/data/codebook-tables.ts` sono generati, non scritti:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` li riscrive a partire da `Unihan_OtherMappings.txt` (in
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) e dalle tabelle di corrispondenza
CNS 11643 ([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Uso

1. **Translate**, la prima scheda: scrivi nella casella **Text** e il codice Morse compare nella casella **Morse code**,
   oppure inserisci il codice Morse nella sua casella e compare il testo.
2. Sotto la casella del testo, **Morse code language** indica con quale tabella viene riletto il codice Morse. Scegline
   un'altra per rileggere con quella la casella del codice Morse; la riga sotto indica la fonte della tabella, e
   premendola si apre la pagina di quella lingua nella guida.
3. Sotto la casella del codice Morse, scegli la notazione (**Notation**) e la velocità di riproduzione
   (**Playback speed**), premi **Play** per ascoltarlo e **WAV** per salvarlo.
4. Sotto le caselle, scegli un modo per inserire il codice Morse: **Keys**, **Telegraph key**, **Audio file** o
   **Microphone**. Ciascuno mette ciò che legge alla fine della casella del codice Morse. Le opzioni di ciascuno sono
   sopra di esso: **What the keys hold**, **Telegraph key speed** e la **Listening speed** del microfono.
5. **Layout**, in alto, dispone le caselle affiancate o una sopra l'altra.
6. **Guide**, la seconda scheda, elenca le lingue e mostra la pagina di quella scelta — la lingua in cui si sta leggendo
   quando si apre la scheda. Lasciando la scheda Translate si fermano il suono e il microfono.

## Uso in una pagina

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

L'elemento non ha attributi propri.

- La lingua è quella dell'attributo `lang` dell'elemento o dell'antenato più vicino — di solito `<html lang>` — e cambia
  insieme a esso. La lingua del browser viene usata solo quando nessun elemento ne dichiara una. Le lingue sono `en`
  `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spagna) `es-419` (America Latina) `fr` `pt` (Portogallo) `pt-br` (Brasile)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag come `zh-TW` o `pt-BR` vengono ricondotti a una di queste.
  L'interfaccia e la guida sono disponibili in ciascuna di esse, e la lingua della pagina sceglie anche la lingua del
  codice Morse iniziale. In arabo lo strumento è disposto da destra a sinistra, mentre il codice Morse resta da sinistra
  a destra.
- La modalità chiara o scura dipende dalla proprietà CSS `color-scheme`, che per impostazione predefinita segue il
  dispositivo. Per seguire la modalità scura della pagina, impostala sull'elemento:
  `morse-code-translator { color-scheme: inherit; }` prende quella della pagina, oppure
  `morse-code-translator { color-scheme: dark; }` finché la pagina è scura.
- L'elemento occupa la larghezza che gli dà il contenitore e si ridispone quando è stretta.
- Non viene conservato nulla: niente `localStorage`, niente cookie, niente nell'indirizzo della pagina. Ciò che viene
  scritto, i file audio scelti e ciò che sente il microfono restano nella pagina finché non viene chiusa, e le opzioni
  tornano ai loro valori iniziali.
- Ciò che fa il visitatore esce come evento `morse-code-translator`, che risale (bubbling) ed è composed. Il suo
  `detail` contiene tipi, lingue, velocità e risultati, mai il testo o il codice Morse scritti, un suono, il nome o il
  contenuto di un file, né ciò che sente il microfono. Ciò che si scrive, ciò che si batte sui tasti e i cursori della
  velocità vengono inviati dopo 1,5 secondi di pausa:

  | `detail.type` | Inviato quando                                                                                                                                                       | Altri campi                                                                                                                                                                                                 |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | Si è scritto a mano nella casella del testo o in quella del codice Morse. Una casella vuota, e la stessa scrittura di nuovo nella stessa lingua, non vengono inviate | `direction` (`encode`, `decode`), `language`, `result` (`ok`, o `unknown` quando qualcosa non aveva corrispondenza)                                                                                         |
  | `language`    | La lingua del codice Morse è cambiata                                                                                                                                | `language`, `how` (`manual`, o `automatic` quando ha seguito il testo)                                                                                                                                      |
  | `play`        | È stato premuto Play con qualcosa da riprodurre                                                                                                                      | `wpm`, `result` (`playing`, o `silent` quando il browser non ha audio)                                                                                                                                      |
  | `download`    | Il file WAV è stato scaricato                                                                                                                                        | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                       |
  | `input`       | Il codice Morse è stato inserito con i tasti o con il tasto telegrafico                                                                                              | `way` (`keys`, `telegraph_key`), `language` e, per il tasto telegrafico, `wpm` come è stato letto                                                                                                           |
  | `recording`   | È stato letto un file audio                                                                                                                                          | `result` (`read`, `no_tone`, `unreadable`), `wpm` se letto, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                                  |
  | `microphone`  | Il microfono è stato avviato o fermato                                                                                                                               | `action` (`start`, `stop`); all'avvio `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`), all'arresto `wpm` (`null` quando non si è sentito nulla)                                         |
  | `setting`     | È stata scelta un'opzione o impostata una velocità                                                                                                                   | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) con `value`, l'id della scelta in snake case come `text_over_morse`; oppure `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) con `wpm` |
  | `tab`         | È stata scelta una scheda                                                                                                                                            | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                          |
  | `explain`     | È stata scelta la pagina di una lingua nella guida                                                                                                                   | `language`, `from` (`list`, o `basis` per la riga sotto la lingua del codice Morse)                                                                                                                         |

  `language` è `international` o il codice della lingua: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt`
  `de` `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` e i tipi `Locale`, `LanguageTag` e `TranslatorEvent` vengono esportati.

Chi compila una propria variante può aggiungere due parti allo strumento. `buttonRowItem()` restituisce un componente
Svelte disegnato alla fine della riga dei modi per inserire il codice Morse, e `footer()` uno disegnato in fondo;
ciascuno riceve la lingua mostrata (`{ language }`, il tipo `PartProps`) e si trova dentro lo shadow root dello
strumento, con i suoi colori (le proprietà personalizzate `--mct-*`):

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

`src/app/index.ts` non registra nulla, quindi la sottoclasse può prendere il nome `morse-code-translator`. Il codice
sorgente usa gli alias di percorso definiti in `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) e carica i
suoi chunk con `import()` accanto al modulo; chi lo compila ha bisogno degli stessi alias.

## Struttura

```
src/
├── domain/         le tabelle e le regole di ogni lingua, la conversione dal testo al codice Morse e ritorno, i tempi, la ricerca di toni e velocità nel suono, la generazione del file WAV (nessun input/output)
├── data/           il suono, il microfono, i file audio e i download, i timer, la lingua della pagina, i libri di codici
├── presentation/   ciò che l'interfaccia disegna: le caselle, le scelte, i tasti, il tasto telegrafico, il file audio, il microfono, la riproduzione, la guida
├── ui/             l'interfaccia (Svelte), i suoi testi (words/) e le pagine della guida (explain/)
└── app/            l'elemento <morse-code-translator> — index.ts è l'API pubblica e non registra nulla, main.ts è il punto di ingresso del bundle
tests/              Vitest — le tabelle e le regole di ogni lingua, i tempi, i toni e la velocità letti dal suono (i file salvati dallo strumento vengono riletti), il file WAV, le caselle, i tasti e gli input, la guida
scripts/            make-codebooks.mjs, che genera i libri di codici, e il controllo che ogni import punti verso l'interno: ui → presentation → domain ← data
licenses/           le note sui dati dei libri di codici (Unicode, CNS 11643) e CC BY-SA 4.0
docs/               questi README
index.html          la pagina demo
```

Solo `ui` e `app` importano Svelte; `npm run check` lo verifica. I testi di ogni lingua hanno le stesse chiavi
dell'inglese; lo verifica il controllo dei tipi.

## Limiti

- Alcuni messaggi suonano esattamente uguali a velocità diverse, quindi nessuna lettura del suono può distinguerli: TTT
  a 40 parole al minuto è S a 13⅓, e TTTTT a 15 è la cifra 5 a 5. Un file di segnali tutti della stessa durata viene
  letto alla velocità più vicina a 20 parole al minuto — correggi la casella se la stima è sbagliata.
- Il microfono sente un tono alla volta, e il rumore, altri toni e una mano incerta lo fanno leggere male. È stato
  provato con un microfono vero, e in Chrome e Safari con registrazioni immesse come microfono; non ancora con una
  radio.
- Alla rilettura, il codice Morse esce in maiuscolo, in una sola lingua. Due scritture senza un segnale di cambio tra
  loro (per esempio hangul e kana) vengono rilette in una sola, e lo strumento lo segnala.
- Il vietnamita viene riletto nella sua grafia telegrafica (VIEETJ), non con i suoi segni. Una cella di lettere viene
  riletta come la sua prima lettera (ไ thailandese come ใ, È francese come É).
- I caratteri che nessuna tabella ha diventano `#`, tra cui la punteggiatura fuori standard che alcuni operatori inviano
  (`!`, `&`).
- L'altezza e il volume del tono sono fissi (600 Hz).

## Licenza

MIT — vedi [LICENSE](../LICENSE). I numeri dei due libri di codici cinesi in `src/data/codebook-tables.ts`: la Unicode
License v3 e la Open Government Data License, versione 1.0 — vedi [licenses/data.txt](../licenses/data.txt). Le licenze
di Svelte e dei dati dei libri di codici si trovano in `THIRD_PARTY_LICENSES.txt`, scritto durante la compilazione.
L'icona in alto: CC BY-SA 4.0 — vedi [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
