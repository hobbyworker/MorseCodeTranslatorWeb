import type { Words } from "./en";

// The words in Spanish of Spain, made from the English.
export const es: Words = {
    sectionsLabel: "Secciones",
    sectionTranslate: "Traducir",
    sectionExplain: "Guía",

    textLabel: "Texto",
    morseLabel: "Código morse",
    textPlaceholder: "Escribe un texto y se convertirá en código morse",
    morsePlaceholder: "Introduce aquí código morse y se convertirá en texto",
    play: "Reproducir",
    stop: "Detener",
    silent: "Este navegador no puede reproducir sonido.",
    download: "Descargar WAV",
    downloadFailed: "No se ha podido descargar. Vuelve a intentarlo.",

    waysLabel: "Formas de introducir código morse",
    wayKeys: "Teclas",
    wayTelegraphKey: "Manipulador telegráfico",
    wayRecording: "Archivo de audio",
    wayMicrophone: "Micrófono",

    keyDot: "Punto",
    keyDash: "Raya",
    keyLetterSpace: "Espacio entre letras",
    keyWordSpace: "Espacio entre palabras",
    keyBackspace: "Borrar",
    keyJamoSpace: "Espacio entre letras",
    keySyllableSpace: "Espacio entre sílabas",
    keyShift: "Hangul/latino",
    keyToLatin: "A latino",
    keyToKana: "A kana",
    keyToCyrillic: "A cirílico",
    keyToArabic: "A árabe",
    keyToThai: "A tailandés",

    telegraphPress: "Pulsar",
    telegraphHint:
        "Suena mientras lo mantienes pulsado: una pulsación corta es un punto, y una larga, una raya. Una vez seleccionado, también funciona la barra espaciadora.",
    telegraphSpeed: "Leyendo a {wpm} palabras por minuto",

    recordingChoose: "Elegir un archivo de audio",
    recordingHint: "Elige una grabación de código morse y su contenido pasará al cuadro de código morse.",
    recordingReading: "Leyendo…",
    recordingRead: "Leído a {frequency} Hz, {wpm} palabras por minuto.",
    recordingNoTone: "No se ha encontrado ningún tono de código morse en este archivo.",
    recordingUnreadable: "Este navegador no puede leer este archivo como sonido.",

    microphoneStart: "Empezar a escuchar",
    microphoneStop: "Dejar de escuchar",
    microphoneHint: "El código morse que se oiga por el micrófono pasará al cuadro de código morse.",
    microphoneStarting: "Abriendo el micrófono…",
    microphoneListening: "Escuchando…",
    microphoneTone: "Escuchando un tono de {frequency} Hz",
    microphoneToneSpeed: "Escuchando un tono de {frequency} Hz a {wpm} palabras por minuto",
    microphoneUnsupported: "No se puede usar el micrófono en este navegador ni en esta página.",
    microphoneRefused:
        "No se ha permitido usar el micrófono. Puedes permitirlo en la configuración de sitios del navegador.",
    microphoneMissing: "No se ha encontrado ningún micrófono.",
    microphoneBusy: "No se ha podido abrir el micrófono. Comprueba si otra aplicación lo está usando.",

    layoutLabel: "Diseño",
    layoutTextBesideMorse: "Texto y código morse uno al lado del otro",
    layoutMorseBesideText: "Código morse y texto uno al lado del otro",
    layoutTextOverMorse: "Texto arriba, código morse abajo",
    layoutMorseOverText: "Código morse arriba, texto abajo",

    keysLabel: "Qué muestran las teclas",
    keysSignals: "Punto y raya",
    keysCharacters: "Por carácter",
    keysBoth: "Ambos",

    telegraphSpeedLabel: "Velocidad del manipulador",
    telegraphAuto: "Seguir tu ritmo",
    telegraphFixed: "Velocidad fija",
    telegraphWpm: "Velocidad (palabras por minuto)",

    listenSpeedLabel: "Velocidad de escucha",
    listenAuto: "Seguir el ritmo del emisor",
    listenFixed: "Velocidad fija",
    listenWpm: "Velocidad (palabras por minuto)",

    notationLabel: "Notación",
    playbackWpm: "Velocidad de reproducción (palabras por minuto)",

    morseLanguageLabel: "Idioma del código morse",
    languageInternational: "Internacional (latino)",
    basisInternational: "Norma internacional UIT-R M.1677-1",
    basisKorean: "Reglamento de Corea sobre la operación de estaciones de radio, anexo 1",
    basisJapanese: "Normas de Operación de Estaciones de Radio de Japón, tabla anexa 1",
    basisChineseSimplified: "Números de cuatro cifras — 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Números de cuatro cifras — 電碼新編, 1976",
    basisRussian:
        "Ministerio de Aviación Civil de la URSS, guía de telecomunicaciones aeronáuticas internacionales (1974), apéndice 4",
    basisArabic: "Manual TM 11-459 del Departamento de Guerra de EE. UU. (1943), apéndice VII",
    basisThai: "Armada Real Tailandesa, manual de procedimientos de comunicaciones navales (2012), 203.2",
    basisTelegraphRegulations: "Reglamento Telegráfico de la UIT (Ginebra, 1958), n.º 131",
    basisPolish: "Ministerio de Correos y Telégrafos de Polonia, orden de 12 de septiembre de 1919",
    basisFrench: "Ministerio de Asuntos Militares de Polonia, instrucción sobre el morse (1928), alfabeto francés",
    basisTurkish:
        "Reglamento Telegráfico de la UIT (1958), n.º 131; módulo del Ministerio de Educación Nacional de Türkiye (2012)",
    basisVietnamese:
        "Ortografía telegráfica — Decreto n.º 44-CP (1961) del Consejo de Gobierno de Vietnam, artículo 30",
    mixedNote:
        "Este texto mezcla escrituras sin una señal para cambiar de una a otra (hangul y kana, por ejemplo), así que al volver a texto se lee en un solo idioma.",
};
