import React, { createContext, useContext, useEffect } from 'react';
import { languagePath } from '../utils/company';
import { translations } from '../utils/translations';
const LanguageContext = createContext(null);

export function LanguageProvider({ children, initialLang }) {
  // URL is authoritative. Storage must not replace the language of an indexed URL.
  // The storage fallback exists only for standalone render/test consumers.
  const lang = initialLang || (typeof localStorage !== 'undefined' && localStorage.getItem('axirova-lang') === 'ar' ? 'ar' : 'en');
  const setLang = (next) => {
    if (next !== 'en' && next !== 'ar') return;
    const hashRouter = import.meta.env?.VITE_GH_PAGES === 'true';
    if (hashRouter) { const u = new URL(location.hash.slice(1) || '/', location.origin); location.hash = languagePath(u.pathname, next) + u.search + u.hash; location.reload(); }
    else location.assign(languagePath(location.pathname, next) + location.search + location.hash);
  };
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  useEffect(() => {
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('axirova-lang', lang); } catch { /* Storage may be unavailable. */ }
  }, [lang, dir]);
  const t = (path) => {
    const keys = path.split('.');
    return keys.reduce((o, k) => o?.[k], translations[lang]) ?? keys.reduce((o, k) => o?.[k], translations.en) ?? path;
  };
  const pick = (field) => {
    if (field == null) return '';
    return typeof field === 'object' && ('en' in field || 'ar' in field) ? field[lang] ?? field.en ?? '' : field;
  };
  return <LanguageContext.Provider value={{ lang, setLang, dir, t, pick }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
