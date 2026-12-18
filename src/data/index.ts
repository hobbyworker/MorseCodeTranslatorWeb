// The data layer: the domain's and the presentation's ports in the browser — sound played, sound files read and saved,
// the microphone, timers, the page's language — and the Chinese telegraph codebooks' tables, fetched apart.

export { BrowserAudioFiles, type OfflineContextMaker, type SoundSamples } from "./audio-files";
export { BundledCodebooks } from "./codebooks";
export { BrowserDownloads, KEEP_DOWNLOAD_FOR, type DownloadPage, type LaterTimers, type ObjectUrls } from "./downloads";
export { WAVE_NAME, WAVE_TYPE, waveFile } from "./wave-file";
export {
    BrowserMicrophone,
    type Hearing,
    type HearingResult,
    type MicrophoneFailure,
    type MicrophonePage,
} from "./microphone";
export { observeLanguage, PageLanguage, type LanguagePage, type LanguageReading } from "./page-language";
export { BrowserSound, type PlayingSound } from "./sound";
export { BrowserTimers } from "./timers";
