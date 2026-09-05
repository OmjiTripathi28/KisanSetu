import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';
import enTranslations from './locales/en.json';
import hiTranslations from './locales/hi.json';
import mrTranslations from './locales/mr.json';

const translationsRecord: Record<Language, any> = {
  en: enTranslations,
  hi: hiTranslations,
  mr: mrTranslations,
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (keyPath: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('kisansetu_lang');
    if (saved === 'en' || saved === 'hi' || saved === 'mr') {
      return saved as Language;
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('kisansetu_lang', lang);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (keyPath: string, fallback?: string): string => {
    const dict = translationsRecord[language] || translationsRecord.en;
    const fallbackDict = translationsRecord.en;

    const resolve = (obj: any, path: string) => {
      const keys = path.split('.');
      let current = obj;
      for (const k of keys) {
        if (current && typeof current === 'object' && k in current) {
          current = current[k];
        } else {
          return undefined;
        }
      }
      return typeof current === 'string' ? current : undefined;
    };

    const val = resolve(dict, keyPath);
    if (val !== undefined) return val;

    const fallbackVal = resolve(fallbackDict, keyPath);
    if (fallbackVal !== undefined) return fallbackVal;

    return fallback !== undefined ? fallback : keyPath;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
