import type { Words } from "./en";

// The words in Brazilian Portuguese, made from the English.
export const ptBr: Words = {
    sectionsLabel: "Seções",
    sectionTranslate: "Traduzir",
    sectionExplain: "Guia",

    textLabel: "Texto",
    morseLabel: "Código Morse",
    textPlaceholder: "Digite um texto e ele vira código Morse",
    morsePlaceholder: "Insira código Morse aqui e ele vira texto",
    play: "Reproduzir",
    stop: "Parar",
    silent: "Este navegador não consegue reproduzir som.",
    download: "Baixar WAV",
    downloadFailed: "Não foi possível baixar. Tente de novo.",

    waysLabel: "Formas de inserir código Morse",
    wayKeys: "Teclas",
    wayTelegraphKey: "Chave telegráfica",
    wayRecording: "Arquivo de áudio",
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

    telegraphPress: "Pressionar",
    telegraphHint:
        "Soa enquanto você a mantém pressionada: um toque curto é um ponto, um longo é um traço. Depois de selecioná-la, a barra de espaço também funciona.",
    telegraphSpeed: "Lendo a {wpm} palavras por minuto",

    recordingChoose: "Escolher um arquivo de áudio",
    recordingHint: "Escolha uma gravação de código Morse e o conteúdo dela vai para a caixa do código Morse.",
    recordingReading: "Lendo…",
    recordingRead: "Lido em {frequency} Hz, a {wpm} palavras por minuto.",
    recordingNoTone: "Nenhum tom de código Morse foi encontrado neste arquivo.",
    recordingUnreadable: "Este navegador não consegue ler este arquivo como som.",

    microphoneStart: "Começar a ouvir",
    microphoneStop: "Parar de ouvir",
    microphoneHint: "O código Morse captado pelo microfone vai para a caixa do código Morse.",
    microphoneStarting: "Abrindo o microfone…",
    microphoneListening: "Ouvindo…",
    microphoneTone: "Ouvindo um tom de {frequency} Hz",
    microphoneToneSpeed: "Ouvindo um tom de {frequency} Hz a {wpm} palavras por minuto",
    microphoneUnsupported: "Não é possível usar o microfone neste navegador ou nesta página.",
    microphoneRefused:
        "O uso do microfone não foi permitido. Você pode permiti-lo nas configurações do site no navegador.",
    microphoneMissing: "Nenhum microfone foi encontrado.",
    microphoneBusy: "Não foi possível abrir o microfone. Verifique se outro aplicativo está usando o microfone.",

    layoutLabel: "Layout",
    layoutTextBesideMorse: "Texto e código Morse lado a lado",
    layoutMorseBesideText: "Código Morse e texto lado a lado",
    layoutTextOverMorse: "Texto em cima, código Morse embaixo",
    layoutMorseOverText: "Código Morse em cima, texto embaixo",

    keysLabel: "Conteúdo das teclas",
    keysSignals: "Ponto e traço",
    keysCharacters: "Por caractere",
    keysBoth: "Ambos",

    telegraphSpeedLabel: "Velocidade da chave telegráfica",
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
    basisTelegraphRegulations: "Regulamento Telegráfico da UIT (Genebra, 1958), nº 131",
    basisPolish: "Ministério dos Correios e Telégrafos da Polônia, ordem de 12 de setembro de 1919",
    basisFrench: "Ministério dos Assuntos Militares da Polônia, instrução sobre o Morse (1928), alfabeto francês",
    basisTurkish:
        "Regulamento Telegráfico da UIT (1958), nº 131; módulo do Ministério da Educação Nacional da Türkiye (2012)",
    basisVietnamese: "Grafia telegráfica — Decreto nº 44-CP (1961) do Conselho de Governo do Vietnã, artigo 30",
    mixedNote:
        "Este texto mistura sistemas de escrita sem um sinal para alternar entre eles (como hangul e kana), por isso volta a ser lido em um só idioma.",
};
