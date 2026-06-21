import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language, Translation } from '../i18n/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translation;
  isOverseas: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('zh');
  const [isOverseas, setIsOverseas] = useState(false);

  useEffect(() => {
    const detectLanguage = () => {
      const browserLang = navigator.language.toLowerCase();
      const isEnglishRegion = !browserLang.startsWith('zh');
      setIsOverseas(isEnglishRegion);
      
      const savedLang = localStorage.getItem('language') as Language;
      if (savedLang) {
        setLanguageState(savedLang);
      } else if (isEnglishRegion) {
        setLanguageState('en');
      }
    };

    detectLanguage();
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isOverseas }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
