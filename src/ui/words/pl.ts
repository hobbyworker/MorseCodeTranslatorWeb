import type { Words } from "./en";

// The words in Polish, made from the English.
export const pl: Words = {
    sectionsLabel: "Sekcje",
    sectionTranslate: "Tłumaczenie",
    sectionExplain: "Objaśnienia",

    textLabel: "Tekst",
    morseLabel: "Kod Morse'a",
    textPlaceholder: "Wpisz tekst, a zamieni się w kod Morse'a",
    morsePlaceholder: "Wpisz tu kod Morse'a, a zamieni się w tekst",
    play: "Odtwórz",
    stop: "Zatrzymaj",
    silent: "Ta przeglądarka nie może odtwarzać dźwięku.",
    download: "Pobierz WAV",
    downloadFailed: "Nie udało się pobrać. Spróbuj ponownie.",

    waysLabel: "Sposoby wprowadzania kodu Morse'a",
    wayKeys: "Klawisze",
    wayTelegraphKey: "Klucz telegraficzny",
    wayRecording: "Plik dźwiękowy",
    wayMicrophone: "Mikrofon",

    keyDot: "Kropka",
    keyDash: "Kreska",
    keyLetterSpace: "Odstęp między znakami",
    keyWordSpace: "Odstęp między słowami",
    keyBackspace: "Usuń",
    keyJamoSpace: "Odstęp między znakami",
    keySyllableSpace: "Odstęp między sylabami",
    keyShift: "Hangul/łacinka",
    keyToLatin: "Na łacinkę",
    keyToKana: "Na kanę",
    keyToCyrillic: "Na cyrylicę",
    keyToArabic: "Na pismo arabskie",
    keyToThai: "Na pismo tajskie",

    telegraphPress: "Naciśnij",
    telegraphHint:
        "Brzmi, dopóki go przytrzymujesz: krótkie naciśnięcie to kropka, długie to kreska. Gdy jest zaznaczony, działa też spacja.",
    telegraphSpeed: "Odczyt z prędkością {wpm} słów na minutę",

    recordingChoose: "Wybierz plik dźwiękowy",
    recordingHint: "Wybierz nagranie kodu Morse'a, a jego treść trafi do pola kodu Morse'a.",
    recordingReading: "Odczytywanie…",
    recordingRead: "Odczytano przy {frequency} Hz, {wpm} słów na minutę.",
    recordingNoTone: "W tym pliku nie znaleziono tonu kodu Morse'a.",
    recordingUnreadable: "Ta przeglądarka nie potrafi odczytać tego pliku jako dźwięku.",

    microphoneStart: "Zacznij słuchać",
    microphoneStop: "Przestań słuchać",
    microphoneHint: "Kod Morse'a słyszany przez mikrofon trafia do pola kodu Morse'a.",
    microphoneStarting: "Otwieranie mikrofonu…",
    microphoneListening: "Słuchanie…",
    microphoneTone: "Słuchanie tonu {frequency} Hz",
    microphoneToneSpeed: "Słuchanie tonu {frequency} Hz z prędkością {wpm} słów na minutę",
    microphoneUnsupported: "Mikrofonu nie można użyć w tej przeglądarce ani na tej stronie.",
    microphoneRefused:
        "Nie zezwolono na użycie mikrofonu. Możesz na to zezwolić w ustawieniach witryny w przeglądarce.",
    microphoneMissing: "Nie znaleziono mikrofonu.",
    microphoneBusy: "Nie udało się otworzyć mikrofonu. Sprawdź, czy nie używa go inna aplikacja.",

    layoutLabel: "Układ",
    layoutTextBesideMorse: "Tekst i kod Morse'a obok siebie",
    layoutMorseBesideText: "Kod Morse'a i tekst obok siebie",
    layoutTextOverMorse: "Tekst u góry, kod Morse'a na dole",
    layoutMorseOverText: "Kod Morse'a u góry, tekst na dole",

    keysLabel: "Zawartość klawiszy",
    keysSignals: "Kropka i kreska",
    keysCharacters: "Każdy znak osobno",
    keysBoth: "Oba",

    telegraphSpeedLabel: "Prędkość klucza telegraficznego",
    telegraphAuto: "Dopasuj do ręki",
    telegraphFixed: "Stała prędkość",
    telegraphWpm: "Prędkość (słowa na minutę)",

    listenSpeedLabel: "Prędkość słuchania",
    listenAuto: "Dopasuj do nadawcy",
    listenFixed: "Stała prędkość",
    listenWpm: "Prędkość (słowa na minutę)",

    notationLabel: "Zapis",
    playbackWpm: "Prędkość odtwarzania (słowa na minutę)",

    morseLanguageLabel: "Język kodu Morse'a",
    languageInternational: "Międzynarodowy (łacinka)",
    basisInternational: "Standard międzynarodowy ITU-R M.1677-1",
    basisKorean: "Koreańskie przepisy o eksploatacji stacji radiowych, załącznik 1",
    basisJapanese: "Japońskie zasady eksploatacji stacji radiowych, tabela załączona nr 1",
    basisChineseSimplified: "Numery czterocyfrowe — 标准电码本 (修订本), 人民邮电出版社, 1983",
    basisChineseTraditional: "Numery czterocyfrowe — 電碼新編, 1976",
    basisRussian:
        "Ministerstwo Lotnictwa Cywilnego ZSRR, wytyczne w sprawie międzynarodowej telekomunikacji lotniczej (1974), załącznik 4",
    basisArabic: "Podręcznik TM 11-459 Departamentu Wojny USA (1943), załącznik VII",
    basisThai: "Królewska Marynarka Wojenna Tajlandii, podręcznik procedur łączności marynarki (2012), 203.2",
    basisTelegraphRegulations: "Regulamin telegraficzny ITU (Genewa, 1958), nr 131",
    basisPolish: "Ministerstwo Poczt i Telegrafów, zarządzenie z 12 września 1919 r.",
    basisFrench: "Ministerstwo Spraw Wojskowych, instrukcja o alfabecie Morse'a (1928), alfabet francuski",
    basisTurkish: "Regulamin telegraficzny ITU (1958), nr 131; moduł Ministerstwa Edukacji Narodowej Türkiye (2012)",
    basisVietnamese: "Pisownia telegraficzna — dekret nr 44-CP (1961) wietnamskiej Rady Rządowej, art. 30",
    mixedNote:
        "Ten tekst miesza pisma, między którymi nie ma sygnału przełączenia (na przykład hangul i kanę), więc z powrotem odczytuje się go w jednym języku.",
};
