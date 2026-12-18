import type { Words } from "./en";

// The words in German, made from the English.
export const de: Words = {
    sectionsLabel: "Bereiche",
    sectionTranslate: "Übersetzen",
    sectionExplain: "Erklärungen",

    textLabel: "Text",
    morseLabel: "Morsecode",
    textPlaceholder: "Text eingeben – er wird zu Morsecode",
    morsePlaceholder: "Morsecode hier eingeben – er wird zu Text",
    play: "Abspielen",
    stop: "Stopp",
    silent: "Dieser Browser kann keinen Ton abspielen.",
    download: "WAV herunterladen",
    downloadFailed: "Herunterladen fehlgeschlagen. Bitte erneut versuchen.",

    waysLabel: "Wege, Morsecode einzugeben",
    wayKeys: "Tasten",
    wayTelegraphKey: "Morsetaste",
    wayRecording: "Audiodatei",
    wayMicrophone: "Mikrofon",

    keyDot: "Punkt",
    keyDash: "Strich",
    keyLetterSpace: "Zeichenabstand",
    keyWordSpace: "Wortabstand",
    keyBackspace: "Rücktaste",
    keyJamoSpace: "Zeichenabstand",
    keySyllableSpace: "Silbenabstand",
    keyShift: "Hangul/Lateinisch",
    keyToLatin: "Zu Lateinisch",
    keyToKana: "Zu Kana",
    keyToCyrillic: "Zu Kyrillisch",
    keyToArabic: "Zu Arabisch",
    keyToThai: "Zu Thai",

    telegraphPress: "Drücken",
    telegraphHint:
        "Solange die Taste gedrückt ist, ertönt sie: Kurz drücken ergibt einen Punkt, lang drücken einen Strich. Ist sie ausgewählt, funktioniert auch die Leertaste.",
    telegraphSpeed: "Wird mit {wpm} Wörtern pro Minute gelesen",

    recordingChoose: "Audiodatei auswählen",
    recordingHint: "Eine Aufnahme von Morsecode auswählen – ihr Inhalt kommt in das Morsecode-Feld.",
    recordingReading: "Wird gelesen…",
    recordingRead: "Gelesen mit {frequency} Hz, {wpm} Wörter pro Minute.",
    recordingNoTone: "In dieser Datei wurde kein Morseton gefunden.",
    recordingUnreadable: "Dieser Browser kann diese Datei nicht als Ton lesen.",

    microphoneStart: "Zuhören starten",
    microphoneStop: "Zuhören beenden",
    microphoneHint: "Über das Mikrofon gehörter Morsecode kommt in das Morsecode-Feld.",
    microphoneStarting: "Mikrofon wird geöffnet…",
    microphoneListening: "Hört zu…",
    microphoneTone: "Hört einen Ton von {frequency} Hz",
    microphoneToneSpeed: "Hört einen Ton von {frequency} Hz mit {wpm} Wörtern pro Minute",
    microphoneUnsupported: "Das Mikrofon kann in diesem Browser oder auf dieser Seite nicht verwendet werden.",
    microphoneRefused:
        "Das Mikrofon wurde nicht erlaubt. Es lässt sich in den Website-Einstellungen des Browsers erlauben.",
    microphoneMissing: "Es wurde kein Mikrofon gefunden.",
    microphoneBusy: "Das Mikrofon konnte nicht geöffnet werden. Bitte prüfen, ob eine andere App es verwendet.",

    layoutLabel: "Layout",
    layoutTextBesideMorse: "Text und Morsecode nebeneinander",
    layoutMorseBesideText: "Morsecode und Text nebeneinander",
    layoutTextOverMorse: "Text oben, Morsecode unten",
    layoutMorseOverText: "Morsecode oben, Text unten",

    keysLabel: "Tastenbelegung",
    keysSignals: "Punkt und Strich",
    keysCharacters: "Pro Zeichen",
    keysBoth: "Beides",

    telegraphSpeedLabel: "Tempo der Morsetaste",
    telegraphAuto: "Der Hand folgen",
    telegraphFixed: "Festes Tempo",
    telegraphWpm: "Tempo (Wörter pro Minute)",

    listenSpeedLabel: "Hörtempo",
    listenAuto: "Dem Sender folgen",
    listenFixed: "Festes Tempo",
    listenWpm: "Tempo (Wörter pro Minute)",

    notationLabel: "Schreibweise",
    playbackWpm: "Wiedergabetempo (Wörter pro Minute)",

    morseLanguageLabel: "Morsecode-Sprache",
    languageInternational: "International (lateinisch)",
    basisInternational: "Internationaler Standard ITU-R M.1677-1",
    basisKorean: "Koreanische Vorschrift über den Betrieb von Funkstellen, Anlage 1",
    basisJapanese: "Japanische Regeln für den Betrieb von Funkstellen, Anhangtabelle 1",
    basisChineseSimplified: "Vierstellige Nummern – 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Vierstellige Nummern – 電碼新編, 1976",
    basisRussian:
        "Ministerium für Zivilluftfahrt der UdSSR, Leitfaden für den internationalen Flugfernmeldedienst (1974), Anhang 4",
    basisArabic: "Handbuch TM 11-459 des US-Kriegsministeriums (1943), Anhang VII",
    basisThai: "Königlich Thailändische Marine, Handbuch der Fernmeldeverfahren der Marine (2012), 203.2",
    basisTelegraphRegulations: "Telegrafenreglement der ITU (Genf, 1958), Nr. 131",
    basisPolish: "Polnisches Ministerium für Post und Telegrafie, Erlass vom 12. September 1919",
    basisFrench: "Polnisches Ministerium für Militärangelegenheiten, Morse-Anleitung (1928), französisches Alphabet",
    basisTurkish:
        "Telegrafenreglement der ITU (1958), Nr. 131; Lernmodul des türkischen Ministeriums für Nationale Bildung (2012)",
    basisVietnamese: "Telegrafische Schreibweise – Dekret Nr. 44-CP (1961) des Regierungsrats Vietnams, Artikel 30",
    mixedNote:
        "Dieser Text mischt Schriften ohne Signal für den Wechsel zwischen ihnen (etwa Hangul und Kana) und wird daher in einer Sprache zurückgelesen.",
};
