import React, { createContext, useContext, useState } from "react";
import { Language } from "@/lib/i18n";

interface LanguageContextType {
  language: Language | null;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: null,
  setLanguage: () => {},
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language | null>(
    () => (sessionStorage.getItem("lang") as Language) || null
  );

  const handleSetLanguage = (lang: Language) => {
    sessionStorage.setItem("lang", lang);
    setLanguage(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
