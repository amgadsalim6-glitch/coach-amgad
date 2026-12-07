import { useEffect, useState } from 'react';
import type { Language } from '../types/coaching';

const LANGUAGE_STORAGE_KEY = 'coach_amgad_language';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'en';
}

export function useLanguage() {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return {
    lang,
    isRtl: lang === 'ar',
    setLang,
    toggleLang,
  };
}
