import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import LOCALES from '../locales';
import { getNestedValue } from '../services/localizationHelper';

const LanguageContext = createContext(null);

export const SUPPORTED_LANGUAGES = ['en', 'hi', 'ur', 'ks'];

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem('orchardsathi_lang');
    return SUPPORTED_LANGUAGES.includes(saved) ? saved : 'en';
  });

  const activeLocale = useMemo(() => LOCALES[lang] || LOCALES.en, [lang]);
  const dir = activeLocale.dir || 'ltr';
  const fontClass = activeLocale.fontClass || 'font-sans';

  // Synchronize document-level HTML attributes
  useEffect(() => {
    localStorage.setItem('orchardsathi_lang', lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = dir;
      // Set title tagline if available
      const appName = activeLocale.translations?.common?.appName || 'OrchardSathi AI';
      const tagline = activeLocale.translations?.common?.tagline || 'Smarter Orchards, Healthier Harvests.';
      document.title = `${appName} — ${tagline}`;
    }
  }, [lang, dir, activeLocale]);

  const setLang = useCallback((newLang) => {
    if (SUPPORTED_LANGUAGES.includes(newLang)) {
      setLangState(newLang);
    }
  }, []);

  /**
   * Translates a dot-notated key with optional variable interpolation.
   * Example: t('farmer.welcomeFarmer', { name: 'Ghulam' })
   */
  const t = useCallback((key, vars = null) => {
    if (!key) return '';

    // 1. Try active language dictionary
    let text = getNestedValue(activeLocale.translations, key);

    // 2. Fall back to English dictionary if not found in active language
    if (text === undefined && lang !== 'en') {
      text = getNestedValue(LOCALES.en.translations, key);
    }

    // 3. Fall back to the key itself if not found anywhere (avoid returning undefined)
    if (text === undefined) {
      if (process.env.NODE_ENV === 'development') {
        console.warn(`[i18n] Missing key: "${key}" for language: "${lang}"`);
      }
      return key.split('.').pop() || key;
    }

    // 4. Handle variable interpolation (e.g. {name}, {count}, {district})
    if (typeof text === 'string' && vars && typeof vars === 'object') {
      return text.replace(/\{(\w+)\}/g, (match, p1) => {
        return vars[p1] !== undefined ? vars[p1] : match;
      });
    }

    return text;
  }, [lang, activeLocale]);

  const value = useMemo(() => ({
    lang,
    setLang,
    t,
    dir,
    fontClass,
    supportedLanguages: SUPPORTED_LANGUAGES,
    localeInfo: activeLocale,
  }), [lang, setLang, t, dir, fontClass, activeLocale]);

  return (
    <LanguageContext.Provider value={value}>
      <div 
        dir={dir} 
        lang={lang}
        className={`${fontClass} transition-colors duration-200 min-h-screen`}
      >
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};

export default LanguageContext;
