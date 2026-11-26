import { createContext, useContext } from "react";
import { SupportedLanguage, TRANSLATIONS, TranslationCatalog } from "../i18n/translations";

export interface LanguageContextValue {
  lang: SupportedLanguage;
  setLang: (lang: SupportedLanguage) => void;
  toggleLang: () => void;
  t: TranslationCatalog;
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: TRANSLATIONS.en,
});

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
