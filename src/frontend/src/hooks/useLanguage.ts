import { useCallback } from "react";
import { create } from "zustand";
import { type TranslationKey, translations } from "../lib/i18n";

export type Language = "en" | "ha";

const STORAGE_KEY = "farmwise_language";

function getStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "ha") return stored;
  } catch {
    // ignore
  }
  return "en";
}

interface LanguageStore {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const useLanguageStore = create<LanguageStore>((set) => ({
  language: getStoredLanguage(),
  setLanguage: (lang: Language) => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    set({ language: lang });
  },
}));

export function useLanguage() {
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);

  const t = useCallback(
    (key: TranslationKey): string => {
      const dict = translations[language];
      return dict[key] ?? translations.en[key] ?? key;
    },
    [language],
  );

  return { language, setLanguage, t };
}

export type { TranslationKey };
