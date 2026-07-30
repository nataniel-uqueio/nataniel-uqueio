import { useState, type ReactNode } from 'react';
import translations from '../data/translations.json';
import type { Translations, TranslationValue } from '../types/translations';
import {
  LanguageContext,
  type Language,
  type LanguageContextType,
} from './LanguageContext';

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language | null;
    return saved || 'pt';
  });

  const toggleLanguage = () => {
    const newLang = language === 'pt' ? 'en' : 'pt';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: TranslationValue | string = (translations as Translations)[
      language
    ];

    for (const k of keys) {
      if (
        typeof value === 'object' &&
        value !== null &&
        !Array.isArray(value) &&
        k in value
      ) {
        const obj = value as { [key: string]: TranslationValue };
        value = obj[k];
      } else {
        return key;
      }
    }

    return typeof value === 'string' ? value : key;
  };

  const contextValue: LanguageContextType = { language, toggleLanguage, t };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};