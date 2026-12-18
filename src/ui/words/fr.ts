import type { Words } from "./en";

// The words in French, made from the English.
export const fr: Words = {
    sectionsLabel: "Sections",
    sectionTranslate: "Traduire",
    sectionExplain: "Guide",

    textLabel: "Texte",
    morseLabel: "Code Morse",
    textPlaceholder: "Saisissez du texte : il devient du code Morse",
    morsePlaceholder: "Saisissez ici du code Morse : il devient du texte",
    play: "Écouter",
    stop: "Arrêter",
    silent: "Ce navigateur ne peut pas émettre de son.",
    download: "Télécharger le WAV",
    downloadFailed: "Le téléchargement a échoué. Réessayez.",

    waysLabel: "Modes de saisie du code Morse",
    wayKeys: "Touches",
    wayTelegraphKey: "Manipulateur",
    wayRecording: "Fichier audio",
    wayMicrophone: "Microphone",

    keyDot: "Point",
    keyDash: "Trait",
    keyLetterSpace: "Espace entre lettres",
    keyWordSpace: "Espace entre mots",
    keyBackspace: "Effacer",
    keyJamoSpace: "Espace entre lettres",
    keySyllableSpace: "Espace entre syllabes",
    keyShift: "Hangul/latin",
    keyToLatin: "Passer au latin",
    keyToKana: "Passer aux kana",
    keyToCyrillic: "Passer au cyrillique",
    keyToArabic: "Passer à l’arabe",
    keyToThai: "Passer au thaï",

    telegraphPress: "Appuyer",
    telegraphHint:
        "Il sonne tant que vous le maintenez enfoncé : un appui bref donne un point, un appui long un trait. Une fois le manipulateur sélectionné, la barre d’espace fonctionne aussi.",
    telegraphSpeed: "Lecture à {wpm} mots par minute",

    recordingChoose: "Choisir un fichier audio",
    recordingHint: "Choisissez un enregistrement de code Morse : son contenu va dans la zone du code Morse.",
    recordingReading: "Lecture en cours…",
    recordingRead: "Lu à {frequency} Hz, {wpm} mots par minute.",
    recordingNoTone: "Aucune tonalité de code Morse n’a été trouvée dans ce fichier.",
    recordingUnreadable: "Ce navigateur ne peut pas lire ce fichier comme du son.",

    microphoneStart: "Commencer l’écoute",
    microphoneStop: "Arrêter l’écoute",
    microphoneHint: "Le code Morse entendu par le microphone va dans la zone du code Morse.",
    microphoneStarting: "Ouverture du microphone…",
    microphoneListening: "À l’écoute…",
    microphoneTone: "À l’écoute d’une tonalité de {frequency} Hz",
    microphoneToneSpeed: "À l’écoute d’une tonalité de {frequency} Hz à {wpm} mots par minute",
    microphoneUnsupported: "Le microphone ne peut pas être utilisé dans ce navigateur ou sur cette page.",
    microphoneRefused:
        "L’accès au microphone n’a pas été autorisé. Vous pouvez l’autoriser dans les paramètres du site du navigateur.",
    microphoneMissing: "Aucun microphone n’a été trouvé.",
    microphoneBusy: "Impossible d’ouvrir le microphone. Vérifiez si une autre app l’utilise.",

    layoutLabel: "Disposition",
    layoutTextBesideMorse: "Texte et code Morse côte à côte",
    layoutMorseBesideText: "Code Morse et texte côte à côte",
    layoutTextOverMorse: "Texte en haut, code Morse en bas",
    layoutMorseOverText: "Code Morse en haut, texte en bas",

    keysLabel: "Contenu des touches",
    keysSignals: "Point et trait",
    keysCharacters: "Par caractère",
    keysBoth: "Les deux",

    telegraphSpeedLabel: "Vitesse du manipulateur",
    telegraphAuto: "Suivre la main",
    telegraphFixed: "Vitesse fixe",
    telegraphWpm: "Vitesse (mots par minute)",

    listenSpeedLabel: "Vitesse d’écoute",
    listenAuto: "Suivre l’émetteur",
    listenFixed: "Vitesse fixe",
    listenWpm: "Vitesse (mots par minute)",

    notationLabel: "Notation",
    playbackWpm: "Vitesse de lecture (mots par minute)",

    morseLanguageLabel: "Langue du code Morse",
    languageInternational: "International (latin)",
    basisInternational: "Norme internationale UIT-R M.1677-1",
    basisKorean: "Règlement coréen sur l’exploitation des stations radioélectriques, annexe 1",
    basisJapanese: "Règles japonaises d’exploitation des stations radioélectriques, tableau annexe 1",
    basisChineseSimplified: "Nombres à quatre chiffres — 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Nombres à quatre chiffres — 電碼新編, 1976",
    basisRussian:
        "Ministère de l’Aviation civile de l’URSS, guide des télécommunications aéronautiques internationales (1974), annexe 4",
    basisArabic: "Manuel TM 11-459 du département de la Guerre des États-Unis (1943), annexe VII",
    basisThai: "Marine royale thaïlandaise, manuel des procédures de communication navale (2012), 203.2",
    basisTelegraphRegulations: "Règlement télégraphique de l’UIT (Genève, 1958), n° 131",
    basisPolish: "Ministère polonais des Postes et Télégraphes, ordonnance du 12 septembre 1919",
    basisFrench: "Ministère polonais des Affaires militaires, instruction sur le Morse (1928), alphabet français",
    basisTurkish:
        "Règlement télégraphique de l’UIT (1958), n° 131 ; module du ministère turc de l’Éducation nationale (2012)",
    basisVietnamese:
        "Orthographe télégraphique — décret n° 44-CP (1961) du Conseil de gouvernement du Vietnam, article 30",
    mixedNote:
        "Ce texte mêle des écritures sans signal pour passer de l’une à l’autre (le hangul et les kana, par exemple) : il se relit donc dans une seule langue.",
};
