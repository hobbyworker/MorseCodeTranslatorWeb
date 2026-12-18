import type { Words } from "./en";

// The words in Swedish, made from the English.
export const sv: Words = {
    sectionsLabel: "Avsnitt",
    sectionTranslate: "Översätt",
    sectionExplain: "Förklaring",

    textLabel: "Text",
    morseLabel: "Morsekod",
    textPlaceholder: "Skriv text så blir den morsekod",
    morsePlaceholder: "Skriv in morsekod här så blir den text",
    play: "Spela upp",
    stop: "Stoppa",
    silent: "Den här webbläsaren kan inte spela upp ljud.",
    download: "Ladda ner WAV",
    downloadFailed: "Det gick inte att ladda ner. Försök igen.",

    waysLabel: "Sätt att mata in morsekod",
    wayKeys: "Tangenter",
    wayTelegraphKey: "Telegrafnyckel",
    wayRecording: "Ljudfil",
    wayMicrophone: "Mikrofon",

    keyDot: "Punkt",
    keyDash: "Streck",
    keyLetterSpace: "Teckenmellanrum",
    keyWordSpace: "Ordmellanrum",
    keyBackspace: "Backsteg",
    keyJamoSpace: "Teckenmellanrum",
    keySyllableSpace: "Stavelsemellanrum",
    keyShift: "Hangul/latin",
    keyToLatin: "Till latinska",
    keyToKana: "Till kana",
    keyToCyrillic: "Till kyrilliska",
    keyToArabic: "Till arabiska",
    keyToThai: "Till thailändska",

    telegraphPress: "Tryck",
    telegraphHint:
        "Den låter medan du håller ner den: ett kort tryck är en punkt, ett långt ett streck. När den är vald fungerar även mellanslagstangenten.",
    telegraphSpeed: "Läser i {wpm} ord per minut",

    recordingChoose: "Välj en ljudfil",
    recordingHint: "Välj en inspelning av morsekod, så hamnar innehållet i morsekodsrutan.",
    recordingReading: "Läser…",
    recordingRead: "Läst vid {frequency} Hz, {wpm} ord per minut.",
    recordingNoTone: "Ingen morseton hittades i den här filen.",
    recordingUnreadable: "Den här webbläsaren kan inte läsa filen som ljud.",

    microphoneStart: "Börja lyssna",
    microphoneStop: "Sluta lyssna",
    microphoneHint: "Morsekod som hörs i mikrofonen hamnar i morsekodsrutan.",
    microphoneStarting: "Öppnar mikrofonen…",
    microphoneListening: "Lyssnar…",
    microphoneTone: "Lyssnar på en ton på {frequency} Hz",
    microphoneToneSpeed: "Lyssnar på en ton på {frequency} Hz i {wpm} ord per minut",
    microphoneUnsupported: "Mikrofonen kan inte användas i den här webbläsaren eller på den här sidan.",
    microphoneRefused: "Mikrofonen tilläts inte. Du kan tillåta den i webbläsarens webbplatsinställningar.",
    microphoneMissing: "Ingen mikrofon hittades.",
    microphoneBusy: "Mikrofonen kunde inte öppnas. Kontrollera om en annan app använder den.",

    layoutLabel: "Layout",
    layoutTextBesideMorse: "Text och morsekod sida vid sida",
    layoutMorseBesideText: "Morsekod och text sida vid sida",
    layoutTextOverMorse: "Text överst, morsekod under",
    layoutMorseOverText: "Morsekod överst, text under",

    keysLabel: "Tangenternas innehåll",
    keysSignals: "Punkt och streck",
    keysCharacters: "Per tecken",
    keysBoth: "Båda",

    telegraphSpeedLabel: "Telegrafnyckelns hastighet",
    telegraphAuto: "Följ handen",
    telegraphFixed: "Fast hastighet",
    telegraphWpm: "Hastighet (ord per minut)",

    listenSpeedLabel: "Lyssningshastighet",
    listenAuto: "Följ avsändaren",
    listenFixed: "Fast hastighet",
    listenWpm: "Hastighet (ord per minut)",

    notationLabel: "Skrivsätt",
    playbackWpm: "Uppspelningshastighet (ord per minut)",

    morseLanguageLabel: "Morsekodsspråk",
    languageInternational: "Internationell (latinsk)",
    basisInternational: "Internationell standard ITU-R M.1677-1",
    basisKorean: "Koreas föreskrift om drift av radiostationer, bilaga 1",
    basisJapanese: "Japans regler för drift av radiostationer, bilagd tabell 1",
    basisChineseSimplified: "Fyrsiffriga nummer — 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Fyrsiffriga nummer — 電碼新編, 1976",
    basisRussian:
        "Sovjetunionens civilflygministerium, vägledning för internationell flygtelekommunikation (1974), bilaga 4",
    basisArabic: "USA:s krigsdepartements handbok TM 11-459 (1943), bilaga VII",
    basisThai: "Thailands kungliga flotta, handbok i marinens sambandsförfaranden (2012), 203.2",
    basisTelegraphRegulations: "ITU:s telegrafreglemente (Genève, 1958), nr 131",
    basisPolish: "Polens post- och telegrafministerium, förordning av den 12 september 1919",
    basisFrench: "Polens ministerium för militära angelägenheter, instruktion om morse (1928), franska alfabetet",
    basisTurkish:
        "ITU:s telegrafreglemente (1958), nr 131; modul från Türkiyes nationella utbildningsministerium (2012)",
    basisVietnamese: "Telegrafstavning — dekret nr 44-CP (1961) från Vietnams regeringsråd, artikel 30",
    mixedNote:
        "Texten blandar skriftsystem utan någon signal för att växla mellan dem (till exempel hangul och kana), så den läses tillbaka på ett språk.",
};
