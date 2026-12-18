import type { Words } from "./en";

// The words in Italian, made from the English.
export const it: Words = {
    sectionsLabel: "Sezioni",
    sectionTranslate: "Traduci",
    sectionExplain: "Guida",

    textLabel: "Testo",
    morseLabel: "Codice Morse",
    textPlaceholder: "Scrivi un testo: si trasforma in codice Morse",
    morsePlaceholder: "Inserisci qui il codice Morse: si trasforma in testo",
    play: "Riproduci",
    stop: "Ferma",
    silent: "Questo browser non può riprodurre suoni.",
    download: "Scarica WAV",
    downloadFailed: "Impossibile scaricare. Riprova.",

    waysLabel: "Modi per inserire il codice Morse",
    wayKeys: "Tasti",
    wayTelegraphKey: "Tasto telegrafico",
    wayRecording: "File audio",
    wayMicrophone: "Microfono",

    keyDot: "Punto",
    keyDash: "Linea",
    keyLetterSpace: "Spazio tra lettere",
    keyWordSpace: "Spazio tra parole",
    keyBackspace: "Cancella",
    keyJamoSpace: "Spazio tra lettere",
    keySyllableSpace: "Spazio tra sillabe",
    keyShift: "Hangul/latino",
    keyToLatin: "Passa al latino",
    keyToKana: "Passa ai kana",
    keyToCyrillic: "Passa al cirillico",
    keyToArabic: "Passa all’arabo",
    keyToThai: "Passa al thailandese",

    telegraphPress: "Premi",
    telegraphHint:
        "Suona finché lo tieni premuto: una pressione breve è un punto, una lunga una linea. Una volta selezionato il tasto, funziona anche la barra spaziatrice.",
    telegraphSpeed: "Lettura a {wpm} parole al minuto",

    recordingChoose: "Scegli un file audio",
    recordingHint: "Scegli una registrazione di codice Morse: il suo contenuto va nel riquadro del codice Morse.",
    recordingReading: "Lettura in corso…",
    recordingRead: "Letto a {frequency} Hz, {wpm} parole al minuto.",
    recordingNoTone: "In questo file non è stato trovato alcun tono di codice Morse.",
    recordingUnreadable: "Questo browser non riesce a leggere questo file come audio.",

    microphoneStart: "Inizia ad ascoltare",
    microphoneStop: "Smetti di ascoltare",
    microphoneHint: "Il codice Morse captato dal microfono va nel riquadro del codice Morse.",
    microphoneStarting: "Apertura del microfono…",
    microphoneListening: "In ascolto…",
    microphoneTone: "In ascolto di un tono a {frequency} Hz",
    microphoneToneSpeed: "In ascolto di un tono a {frequency} Hz a {wpm} parole al minuto",
    microphoneUnsupported: "Il microfono non si può usare in questo browser o su questa pagina.",
    microphoneRefused:
        "L’uso del microfono non è stato consentito. Puoi consentirlo nelle impostazioni del sito del browser.",
    microphoneMissing: "Nessun microfono trovato.",
    microphoneBusy: "Impossibile aprire il microfono. Controlla se un’altra app lo sta usando.",

    layoutLabel: "Disposizione",
    layoutTextBesideMorse: "Testo e codice Morse affiancati",
    layoutMorseBesideText: "Codice Morse e testo affiancati",
    layoutTextOverMorse: "Testo sopra, codice Morse sotto",
    layoutMorseOverText: "Codice Morse sopra, testo sotto",

    keysLabel: "Contenuto dei tasti",
    keysSignals: "Punto e linea",
    keysCharacters: "Per carattere",
    keysBoth: "Entrambi",

    telegraphSpeedLabel: "Velocità del tasto telegrafico",
    telegraphAuto: "Segui la mano",
    telegraphFixed: "Velocità fissa",
    telegraphWpm: "Velocità (parole al minuto)",

    listenSpeedLabel: "Velocità di ascolto",
    listenAuto: "Segui chi trasmette",
    listenFixed: "Velocità fissa",
    listenWpm: "Velocità (parole al minuto)",

    notationLabel: "Notazione",
    playbackWpm: "Velocità di riproduzione (parole al minuto)",

    morseLanguageLabel: "Lingua del codice Morse",
    languageInternational: "Internazionale (latino)",
    basisInternational: "Norma internazionale UIT-R M.1677-1",
    basisKorean: "Regolamento coreano sull’esercizio delle stazioni radio, allegato 1",
    basisJapanese: "Regole giapponesi di esercizio delle stazioni radio, tabella allegata 1",
    basisChineseSimplified: "Numeri di quattro cifre — 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Numeri di quattro cifre — 電碼新編, 1976",
    basisRussian:
        "Ministero dell’Aviazione civile dell’URSS, guida alle telecomunicazioni aeronautiche internazionali (1974), appendice 4",
    basisArabic: "Manuale TM 11-459 del Dipartimento della Guerra degli Stati Uniti (1943), appendice VII",
    basisThai: "Marina reale thailandese, manuale delle procedure di comunicazione navale (2012), 203.2",
    basisTelegraphRegulations: "Regolamento telegrafico dell’UIT (Ginevra, 1958), n. 131",
    basisPolish: "Ministero polacco delle Poste e dei Telegrafi, ordinanza del 12 settembre 1919",
    basisFrench: "Ministero polacco degli Affari militari, istruzione sul Morse (1928), alfabeto francese",
    basisTurkish:
        "Regolamento telegrafico dell’UIT (1958), n. 131; modulo del Ministero turco dell’Istruzione nazionale (2012)",
    basisVietnamese:
        "Ortografia telegrafica — decreto n. 44-CP (1961) del Consiglio di governo del Vietnam, articolo 30",
    mixedNote:
        "Questo testo mescola scritture senza un segnale per passare dall’una all’altra (per esempio hangul e kana), quindi si rilegge in una sola lingua.",
};
