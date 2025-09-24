import React, { createContext, useContext, useState, ReactNode } from "react";
import { translations } from "@/data/translations";

interface I18nContextType {
  currentLanguage: string;
  changeLanguage: (language: string) => void;
  t: (key: string, params?: Record<string, string>) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

interface I18nProviderProps {
  children: ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    // Try to get language from localStorage, fallback to English
    if (typeof window !== "undefined") {
      return localStorage.getItem("preferred-language") || "en";
    }
    return "en";
  });

  const changeLanguage = (language: string) => {
    setCurrentLanguage(language);
    if (typeof window !== "undefined") {
      localStorage.setItem("preferred-language", language);
    }
  };

  const t = (key: string, params?: Record<string, string>): string => {
    let translation = translations[key]?.[currentLanguage] || translations[key]?.["en"] || key;
    
    // Simple parameter substitution
    if (params) {
      Object.entries(params).forEach(([param, value]) => {
        translation = translation.replace(`{{${param}}}`, value);
      });
    }
    
    return translation;
  };

  const value: I18nContextType = {
    currentLanguage,
    changeLanguage,
    t
  };

  return React.createElement(I18nContext.Provider, { value }, children);
}

export function useI18n(): I18nContextType {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
