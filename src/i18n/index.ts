import { ar } from './ar';
import { en, type TranslationDictionary } from './en';
import type { Language } from '../types/coaching';

export function getTranslations(lang: Language): TranslationDictionary {
  return lang === 'ar' ? ar : en;
}
