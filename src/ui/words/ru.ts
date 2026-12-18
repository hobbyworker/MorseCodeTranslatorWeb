import type { Words } from "./en";

// The words in Russian, made from the English.
export const ru: Words = {
    sectionsLabel: "Разделы",
    sectionTranslate: "Перевод",
    sectionExplain: "Пояснения",

    textLabel: "Текст",
    morseLabel: "Код Морзе",
    textPlaceholder: "Введите текст, и он превратится в код Морзе",
    morsePlaceholder: "Введите код Морзе, и он превратится в текст",
    play: "Прослушать",
    stop: "Остановить",
    silent: "Этот браузер не может воспроизводить звук.",
    download: "Скачать WAV",
    downloadFailed: "Не удалось скачать. Попробуйте ещё раз.",

    waysLabel: "Способы ввода кода Морзе",
    wayKeys: "Клавиши",
    wayTelegraphKey: "Телеграфный ключ",
    wayRecording: "Аудиофайл",
    wayMicrophone: "Микрофон",

    keyDot: "Точка",
    keyDash: "Тире",
    keyLetterSpace: "Пробел между буквами",
    keyWordSpace: "Пробел между словами",
    keyBackspace: "Стереть",
    keyJamoSpace: "Пробел между буквами",
    keySyllableSpace: "Пробел между слогами",
    keyShift: "Хангыль/латиница",
    keyToLatin: "На латиницу",
    keyToKana: "На кану",
    keyToCyrillic: "На кириллицу",
    keyToArabic: "На арабицу",
    keyToThai: "На тайское письмо",

    telegraphPress: "Нажать",
    telegraphHint:
        "Звук идёт, пока ключ нажат: короткое нажатие — точка, длинное — тире. Когда ключ выбран, можно нажимать и клавишу пробела.",
    telegraphSpeed: "Чтение на скорости {wpm} сл./мин",

    recordingChoose: "Выбрать аудиофайл",
    recordingHint: "Выберите запись кода Морзе, и её содержимое попадёт в поле кода Морзе.",
    recordingReading: "Чтение…",
    recordingRead: "Прочитано: {frequency} Гц, {wpm} сл./мин.",
    recordingNoTone: "В этом файле не найден тон кода Морзе.",
    recordingUnreadable: "Этот браузер не может прочитать этот файл как звук.",

    microphoneStart: "Начать слушать",
    microphoneStop: "Перестать слушать",
    microphoneHint: "Код Морзе, услышанный через микрофон, попадает в поле кода Морзе.",
    microphoneStarting: "Микрофон открывается…",
    microphoneListening: "Прослушивание…",
    microphoneTone: "Прослушивание тона {frequency} Гц",
    microphoneToneSpeed: "Прослушивание тона {frequency} Гц на скорости {wpm} сл./мин",
    microphoneUnsupported: "В этом браузере или на этой странице микрофон недоступен.",
    microphoneRefused: "Доступ к микрофону не разрешён. Его можно разрешить в настройках сайта в браузере.",
    microphoneMissing: "Микрофон не найден.",
    microphoneBusy: "Не удалось открыть микрофон. Проверьте, не использует ли его другое приложение.",

    layoutLabel: "Расположение",
    layoutTextBesideMorse: "Текст и код Морзе рядом",
    layoutMorseBesideText: "Код Морзе и текст рядом",
    layoutTextOverMorse: "Текст сверху, код Морзе снизу",
    layoutMorseOverText: "Код Морзе сверху, текст снизу",

    keysLabel: "Что на клавишах",
    keysSignals: "Точка и тире",
    keysCharacters: "Символы",
    keysBoth: "И то и другое",

    telegraphSpeedLabel: "Скорость телеграфного ключа",
    telegraphAuto: "Подстраиваться под руку",
    telegraphFixed: "Заданная скорость",
    telegraphWpm: "Скорость (слов в минуту)",

    listenSpeedLabel: "Скорость приёма",
    listenAuto: "Подстраиваться под передающего",
    listenFixed: "Заданная скорость",
    listenWpm: "Скорость (слов в минуту)",

    notationLabel: "Запись",
    playbackWpm: "Скорость воспроизведения (слов в минуту)",

    morseLanguageLabel: "Язык азбуки Морзе",
    languageInternational: "Международный (латиница)",
    basisInternational: "Международный стандарт ITU-R M.1677-1",
    basisKorean: "Положение Кореи об эксплуатации радиостанций, приложение 1",
    basisJapanese: "Правила эксплуатации радиостанций Японии, таблица-приложение 1",
    basisChineseSimplified: "Четырёхзначные номера — 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Четырёхзначные номера — 電碼新編, 1976",
    basisRussian:
        "Министерство гражданской авиации СССР, методические указания по международной авиационной электросвязи (1974), приложение 4",
    basisArabic: "Наставление Военного министерства США TM 11-459 (1943), приложение VII",
    basisThai: "Королевские ВМС Таиланда, наставление по порядку связи флота (2012), 203.2",
    basisTelegraphRegulations: "Телеграфный регламент МСЭ (Женева, 1958), п. 131",
    basisPolish: "Министерство почт и телеграфов Польши, распоряжение от 12 сентября 1919 года",
    basisFrench: "Министерство военных дел Польши, инструкция по азбуке Морзе (1928), французский алфавит",
    basisTurkish:
        "Телеграфный регламент МСЭ (1958), п. 131; учебный модуль Министерства национального образования Турции (2012)",
    basisVietnamese:
        "Телеграфная орфография — постановление № 44-CP (1961) Правительственного совета Вьетнама, статья 30",
    mixedNote:
        "В тексте смешаны письменности, между которыми нет сигнала переключения (например, хангыль и кана), поэтому обратно он читается на одном языке.",
};
