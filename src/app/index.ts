// For a build that extends the translator. Importing this module defines nothing; main.ts is the module that does.

export { defineMorseCodeTranslator, MorseCodeTranslatorElement } from "./element";
export { EVENT, TAG } from "./names";
export type { AppButtonRowItem, AppFooter, PartProps } from "$ui";
export { isRightToLeft, LOCALES } from "$presentation";
export type { LanguageTag, Locale, TranslatorEvent } from "$presentation";
