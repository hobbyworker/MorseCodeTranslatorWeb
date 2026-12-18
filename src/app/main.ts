// The module a page loads: it defines <morse-code-translator>, once — a page may load it twice.

import { defineMorseCodeTranslator, MorseCodeTranslatorElement } from "./element";

defineMorseCodeTranslator();

export { MorseCodeTranslatorElement };
