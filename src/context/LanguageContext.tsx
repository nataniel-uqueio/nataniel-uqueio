import { createContext } from 'react';
// import type { Translations, TranslationValue } from '../types/translations';

export type Language = 'pt' | 'en';

export interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);