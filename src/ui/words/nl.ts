import type { Words } from "./en";

// The words in Dutch, made from the English.
export const nl: Words = {
    sectionsLabel: "Onderdelen",
    sectionTranslate: "Vertalen",
    sectionExplain: "Uitleg",

    textLabel: "Tekst",
    morseLabel: "Morsecode",
    textPlaceholder: "Typ tekst en die wordt morsecode",
    morsePlaceholder: "Voer hier morsecode in en die wordt tekst",
    play: "Afspelen",
    stop: "Stoppen",
    silent: "Deze browser kan geen geluid afspelen.",
    download: "WAV downloaden",
    downloadFailed: "Downloaden is niet gelukt. Probeer het opnieuw.",

    waysLabel: "Manieren om morsecode in te voeren",
    wayKeys: "Toetsen",
    wayTelegraphKey: "Seinsleutel",
    wayRecording: "Audiobestand",
    wayMicrophone: "Microfoon",

    keyDot: "Punt",
    keyDash: "Streep",
    keyLetterSpace: "Letterspatie",
    keyWordSpace: "Woordspatie",
    keyBackspace: "Backspace",
    keyJamoSpace: "Letterspatie",
    keySyllableSpace: "Lettergreepspatie",
    keyShift: "Hangul/Latijns",
    keyToLatin: "Naar Latijns",
    keyToKana: "Naar kana",
    keyToCyrillic: "Naar Cyrillisch",
    keyToArabic: "Naar Arabisch",
    keyToThai: "Naar Thai",

    telegraphPress: "Indrukken",
    telegraphHint:
        "Hij klinkt zolang je hem ingedrukt houdt: kort indrukken is een punt, lang een streep. Is hij geselecteerd, dan werkt de spatiebalk ook.",
    telegraphSpeed: "Leest op {wpm} woorden per minuut",

    recordingChoose: "Kies een audiobestand",
    recordingHint: "Kies een opname van morsecode; wat erin zit, komt in het morsecodevak.",
    recordingReading: "Bezig met lezen…",
    recordingRead: "Gelezen op {frequency} Hz, {wpm} woorden per minuut.",
    recordingNoTone: "In dit bestand is geen morsetoon gevonden.",
    recordingUnreadable: "Deze browser kan dit bestand niet als geluid lezen.",

    microphoneStart: "Begin met luisteren",
    microphoneStop: "Stop met luisteren",
    microphoneHint: "Morsecode die de microfoon hoort, komt in het morsecodevak.",
    microphoneStarting: "Microfoon openen…",
    microphoneListening: "Luisteren…",
    microphoneTone: "Luistert naar een toon van {frequency} Hz",
    microphoneToneSpeed: "Luistert naar een toon van {frequency} Hz op {wpm} woorden per minuut",
    microphoneUnsupported: "De microfoon kan in deze browser of op deze pagina niet worden gebruikt.",
    microphoneRefused:
        "De microfoon is niet toegestaan. Je kunt hem toestaan in de website-instellingen van de browser.",
    microphoneMissing: "Er is geen microfoon gevonden.",
    microphoneBusy: "De microfoon kon niet worden geopend. Kijk of een andere app hem gebruikt.",

    layoutLabel: "Indeling",
    layoutTextBesideMorse: "Tekst en morsecode naast elkaar",
    layoutMorseBesideText: "Morsecode en tekst naast elkaar",
    layoutTextOverMorse: "Tekst boven, morsecode onder",
    layoutMorseOverText: "Morsecode boven, tekst onder",

    keysLabel: "Inhoud van de toetsen",
    keysSignals: "Punt en streep",
    keysCharacters: "Per teken",
    keysBoth: "Beide",

    telegraphSpeedLabel: "Snelheid van de seinsleutel",
    telegraphAuto: "De hand volgen",
    telegraphFixed: "Vaste snelheid",
    telegraphWpm: "Snelheid (woorden per minuut)",

    listenSpeedLabel: "Luistersnelheid",
    listenAuto: "De zender volgen",
    listenFixed: "Vaste snelheid",
    listenWpm: "Snelheid (woorden per minuut)",

    notationLabel: "Notatie",
    playbackWpm: "Afspeelsnelheid (woorden per minuut)",

    morseLanguageLabel: "Taal van de morsecode",
    languageInternational: "Internationaal (Latijns)",
    basisInternational: "Internationale standaard ITU-R M.1677-1",
    basisKorean: "Koreaanse regeling over het gebruik van radiostations, bijlage 1",
    basisJapanese: "Japanse regels voor het gebruik van radiostations, bijlagetabel 1",
    basisChineseSimplified: "Viercijferige nummers — 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Viercijferige nummers — 電碼新編, 1976",
    basisRussian:
        "Ministerie van Burgerluchtvaart van de USSR, handleiding voor internationale luchtvaarttelecommunicatie (1974), bijlage 4",
    basisArabic: "Handboek TM 11-459 van het Amerikaanse ministerie van Oorlog (1943), bijlage VII",
    basisThai: "Koninklijke Thaise Marine, handboek voor communicatieprocedures van de marine (2012), 203.2",
    basisTelegraphRegulations: "Telegraafreglement van de ITU (Genève, 1958), nr. 131",
    basisPolish: "Pools ministerie van Posterijen en Telegrafie, beschikking van 12 september 1919",
    basisFrench: "Pools ministerie van Militaire Zaken, instructie over morse (1928), Frans alfabet",
    basisTurkish:
        "Telegraafreglement van de ITU (1958), nr. 131; module van het Turkse ministerie van Nationaal Onderwijs (2012)",
    basisVietnamese: "Telegrafische spelling — decreet nr. 44-CP (1961) van de Regeringsraad van Vietnam, artikel 30",
    mixedNote:
        "Deze tekst mengt schriften zonder signaal om ertussen te wisselen (zoals Hangul en kana), dus hij wordt in één taal teruggelezen.",
};
