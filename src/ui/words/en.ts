// The words in English — the keys and the placeholders every language follows. The Korean table is the draft the
// wording starts from; English is made from it, and the other languages from English.

export const en = {
    sectionsLabel: "Sections",
    sectionTranslate: "Translate",
    sectionExplain: "Guide",

    textLabel: "Text",
    morseLabel: "Morse code",
    textPlaceholder: "Type text and it turns into Morse code",
    morsePlaceholder: "Put Morse code here and it turns into text",
    play: "Play",
    stop: "Stop",
    silent: "This browser can't play sound.",
    download: "Download WAV",
    downloadFailed: "Couldn't download. Try again.",

    waysLabel: "Ways to enter Morse code",
    wayKeys: "Keys",
    wayTelegraphKey: "Telegraph key",
    wayRecording: "Audio file",
    wayMicrophone: "Microphone",

    keyDot: "Dot",
    keyDash: "Dash",
    keyLetterSpace: "Letter space",
    keyWordSpace: "Word space",
    keyBackspace: "Backspace",
    keyJamoSpace: "Letter space",
    keySyllableSpace: "Syllable space",
    keyShift: "Hangul/Latin",
    keyToLatin: "To Latin",
    keyToKana: "To kana",
    keyToCyrillic: "To Cyrillic",
    keyToArabic: "To Arabic",
    keyToThai: "To Thai",

    telegraphPress: "Press",
    telegraphHint:
        "It sounds while you hold it: a short press is a dot, a long one a dash. Once it is selected, the space bar works too.",
    telegraphSpeed: "Reading at {wpm} words a minute",

    recordingChoose: "Choose an audio file",
    recordingHint: "Choose a recording of Morse code and what it holds goes into the Morse code box.",
    recordingReading: "Reading…",
    recordingRead: "Read at {frequency} Hz, {wpm} words a minute.",
    recordingNoTone: "No Morse code tone was found in this file.",
    recordingUnreadable: "This browser can't read this file as sound.",

    microphoneStart: "Start listening",
    microphoneStop: "Stop listening",
    microphoneHint: "Morse code heard through the microphone goes into the Morse code box.",
    microphoneStarting: "Opening the microphone…",
    microphoneListening: "Listening…",
    microphoneTone: "Listening to a {frequency} Hz tone",
    microphoneToneSpeed: "Listening to a {frequency} Hz tone at {wpm} words a minute",
    microphoneUnsupported: "The microphone can't be used in this browser or on this page.",
    microphoneRefused: "The microphone wasn't allowed. You can allow it in the browser's site settings.",
    microphoneMissing: "No microphone was found.",
    microphoneBusy: "The microphone couldn't be opened. Check whether another app is using it.",

    layoutLabel: "Layout",
    layoutTextBesideMorse: "Text and Morse code side by side",
    layoutMorseBesideText: "Morse code and text side by side",
    layoutTextOverMorse: "Text above, Morse code below",
    layoutMorseOverText: "Morse code above, text below",

    keysLabel: "What the keys hold",
    keysSignals: "Dot and dash",
    keysCharacters: "Per character",
    keysBoth: "Both",

    telegraphSpeedLabel: "Telegraph key speed",
    telegraphAuto: "Follow the hand",
    telegraphFixed: "Set speed",
    telegraphWpm: "Speed (words a minute)",

    listenSpeedLabel: "Listening speed",
    listenAuto: "Follow the sender",
    listenFixed: "Set speed",
    listenWpm: "Speed (words a minute)",

    notationLabel: "Notation",
    playbackWpm: "Playback speed (words a minute)",

    morseLanguageLabel: "Morse code language",
    languageInternational: "International (Latin)",
    basisInternational: "International standard ITU-R M.1677-1",
    basisKorean: "Korea's regulation on operating radio stations, Annex 1",
    basisJapanese: "Japan's Radio Station Operation Rules, Appended Table 1",
    basisChineseSimplified: "Four-figure numbers — 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Four-figure numbers — 電碼新編, 1976",
    basisRussian:
        "USSR Ministry of Civil Aviation, guide to international aeronautical telecommunication (1974), Appendix 4",
    basisArabic: "US War Department manual TM 11-459 (1943), Appendix VII",
    basisThai: "Royal Thai Navy, handbook of naval communication procedures (2012), 203.2",
    basisTelegraphRegulations: "ITU Telegraph Regulations (Geneva, 1958), no. 131",
    basisPolish: "Polish Ministry of Posts and Telegraphs, order of 12 September 1919",
    basisFrench: "Polish Ministry of Military Affairs, instruction on Morse (1928), French alphabet",
    basisTurkish: "ITU Telegraph Regulations (1958), no. 131; Turkish Ministry of National Education module (2012)",
    basisVietnamese: "Telegraphic spelling — Decree No. 44-CP (1961) of Vietnam’s Government Council, Article 30",
    mixedNote:
        "This text mixes scripts with no signal to switch between them (Hangul and kana, say), so it reads back in one language.",
};

export type Words = Readonly<Record<keyof typeof en, string>>;
