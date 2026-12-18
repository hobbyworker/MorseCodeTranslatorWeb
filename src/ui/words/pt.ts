import type { Words } from "./en";

// The words in European Portuguese, made from the English.
export const pt: Words = {
    sectionsLabel: "Secções",
    sectionTranslate: "Traduzir",
    sectionExplain: "Guia",

    textLabel: "Texto",
    morseLabel: "Código Morse",
    textPlaceholder: "Escreva texto e ele é convertido em código Morse",
    morsePlaceholder: "Introduza aqui código Morse e ele é convertido em texto",
    play: "Reproduzir",
    stop: "Parar",
    silent: "Este navegador não consegue reproduzir som.",
    download: "Transferir WAV",
    downloadFailed: "Não foi possível transferir. Tente novamente.",

    waysLabel: "Formas de introduzir código Morse",
    wayKeys: "Teclas",
    wayTelegraphKey: "Manipulador telegráfico",
    wayRecording: "Ficheiro de áudio",
    wayMicrophone: "Microfone",

    keyDot: "Ponto",
    keyDash: "Traço",
    keyLetterSpace: "Espaço entre letras",
    keyWordSpace: "Espaço entre palavras",
    keyBackspace: "Apagar",
    keyJamoSpace: "Espaço entre letras",
    keySyllableSpace: "Espaço entre sílabas",
    keyShift: "Hangul/latino",
    keyToLatin: "Para latino",
    keyToKana: "Para kana",
    keyToCyrillic: "Para cirílico",
    keyToArabic: "Para árabe",
    keyToThai: "Para tailandês",

    telegraphPress: "Premir",
    telegraphHint:
        "Soa enquanto o mantiver premido: um toque curto é um ponto, um longo é um traço. Depois de o selecionar, também pode usar a barra de espaço.",
    telegraphSpeed: "A ler a {wpm} palavras por minuto",

    recordingChoose: "Escolher um ficheiro de áudio",
    recordingHint: "Escolha uma gravação de código Morse e o seu conteúdo vai para a caixa do código Morse.",
    recordingReading: "A ler…",
    recordingRead: "Lido a {frequency} Hz, {wpm} palavras por minuto.",
    recordingNoTone: "Não foi encontrado nenhum tom de código Morse neste ficheiro.",
    recordingUnreadable: "Este navegador não consegue ler este ficheiro como som.",

    microphoneStart: "Começar a ouvir",
    microphoneStop: "Parar de ouvir",
    microphoneHint: "O código Morse ouvido pelo microfone vai para a caixa do código Morse.",
    microphoneStarting: "A abrir o microfone…",
    microphoneListening: "A ouvir…",
    microphoneTone: "A ouvir um tom de {frequency} Hz",
    microphoneToneSpeed: "A ouvir um tom de {frequency} Hz a {wpm} palavras por minuto",
    microphoneUnsupported: "Não é possível usar o microfone neste navegador ou nesta página.",
    microphoneRefused: "O microfone não foi autorizado. Pode autorizá-lo nas definições do site no navegador.",
    microphoneMissing: "Não foi encontrado nenhum microfone.",
    microphoneBusy: "Não foi possível abrir o microfone. Verifique se outra aplicação o está a usar.",

    layoutLabel: "Disposição",
    layoutTextBesideMorse: "Texto e código Morse lado a lado",
    layoutMorseBesideText: "Código Morse e texto lado a lado",
    layoutTextOverMorse: "Texto em cima, código Morse em baixo",
    layoutMorseOverText: "Código Morse em cima, texto em baixo",

    keysLabel: "Conteúdo das teclas",
    keysSignals: "Ponto e traço",
    keysCharacters: "Por carácter",
    keysBoth: "Ambos",

    telegraphSpeedLabel: "Velocidade do manipulador",
    telegraphAuto: "Seguir o operador",
    telegraphFixed: "Velocidade fixa",
    telegraphWpm: "Velocidade (palavras por minuto)",

    listenSpeedLabel: "Velocidade de escuta",
    listenAuto: "Seguir quem transmite",
    listenFixed: "Velocidade fixa",
    listenWpm: "Velocidade (palavras por minuto)",

    notationLabel: "Notação",
    playbackWpm: "Velocidade de reprodução (palavras por minuto)",

    morseLanguageLabel: "Idioma do código Morse",
    languageInternational: "Internacional (latino)",
    basisInternational: "Norma internacional ITU-R M.1677-1",
    basisKorean: "Regulamento da Coreia sobre a operação de estações de rádio, anexo 1",
    basisJapanese: "Regras de Operação de Estações de Rádio do Japão, tabela anexa 1",
    basisChineseSimplified: "Números de quatro algarismos — 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Números de quatro algarismos — 電碼新編, 1976",
    basisRussian:
        "Ministério da Aviação Civil da URSS, guia de telecomunicações aeronáuticas internacionais (1974), apêndice 4",
    basisArabic: "Manual TM 11-459 (1943) do Departamento de Guerra dos EUA, apêndice VII",
    basisThai: "Marinha Real Tailandesa, manual de procedimentos de comunicações navais (2012), 203.2",
    basisTelegraphRegulations: "Regulamento Telegráfico da UIT (Genebra, 1958), n.º 131",
    basisPolish: "Ministério dos Correios e Telégrafos da Polónia, ordem de 12 de setembro de 1919",
    basisFrench: "Ministério dos Assuntos Militares da Polónia, instrução sobre o Morse (1928), alfabeto francês",
    basisTurkish:
        "Regulamento Telegráfico da UIT (1958), n.º 131; módulo do Ministério da Educação Nacional da Türkiye (2012)",
    basisVietnamese: "Grafia telegráfica — Decreto n.º 44-CP (1961) do Conselho de Governo do Vietname, artigo 30.º",
    mixedNote:
        "Este texto mistura escritas sem um sinal para alternar entre elas (hangul e kana, por exemplo), por isso é lido de volta num só idioma.",
};
