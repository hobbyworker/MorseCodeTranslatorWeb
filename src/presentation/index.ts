// What the interface and the composition root use of the presentation: the models, the ports the data layer fills, the
// locales — and the domain's values the interface names.

export { keyBoard, type CharacterKey, type KeyBoard, type KeyRow, type ShiftKey, type ShiftTo } from "./key-board";
export { BOOK_COLUMNS, bookThousands, type BookHundred, type BookRow, type BookThousand } from "./codebook-pages";
export { BoxesModel, UNKNOWN_MARK, type BoxesEdit, type BoxesView } from "./boxes-model";
export {
    chartGroup,
    chartOf,
    type CharacterGroupId,
    type ChartEntry,
    type ChartGroup,
    type ChartGroupId,
    type SignalEntry,
    type SignalId,
} from "./charts";
export {
    ChoicesModel,
    DEFAULT_CHOICES,
    KEY_PADS,
    KEY_SPEEDS,
    setsSpeed,
    LAYOUT_SHAPES,
    LAYOUTS,
    NOTATION_IDS,
    WPM_RANGE,
    type Choices,
    type KeyPad,
    type KeySpeedChoice,
    type Layout,
} from "./choices";
export {
    COUNT_AFTER,
    LANGUAGE_TAGS,
    type LanguageTag,
    type RecordingFormat,
    type SettingName,
    type SpeedName,
    type TabId,
    type TranslatorEvent,
} from "./events";
export { KEY_START_WPM, KeyModel, type KeyView } from "./key-model";
export {
    intlLocale,
    isRightToLeft,
    localeOf,
    LOCALES,
    morseLanguageOf,
    pickLocale,
    type Locale,
    type PageReading,
} from "./language";
export { MicrophoneModel, type MicrophonePhase, type MicrophoneView } from "./microphone-model";
export { PlayerModel, TONE_FREQUENCY, type DownloadResult, type PlayerView, type PlayResult } from "./player-model";
export type {
    CodebookSource,
    Downloads,
    Hearing,
    LanguageSource,
    Microphone,
    MicrophoneFailure,
    Playing,
    Samples,
    Sound,
    SoundFiles,
    Timers,
} from "./ports";
export { RecordingModel, type RecordingPhase, type RecordingView } from "./recording-model";
export { Store } from "./store";
export {
    HEADSET_RETURNS,
    INPUT_WAYS,
    SECTIONS,
    ToolModel,
    type InputWay,
    type Section,
    type SectionView,
    type ToolPorts,
} from "./tool-model";
export {
    isCodebookLanguage,
    MORSE_LANGUAGE_IDS,
    notate,
    NOTATIONS,
    renotate,
    type CodebookLanguageId,
    type CodebookTables,
    type MorseLanguageId,
    type NotationId,
    type Removal,
    type Signal,
} from "$domain";
