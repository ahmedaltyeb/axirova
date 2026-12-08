import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import { AppRoutes } from './App';
import { pathLanguage } from './utils/company';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Pricing from './pages/Pricing';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import Calculator from './pages/Calculator';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';
import DigitalMarketing from './pages/DigitalMarketing';
import MarketingQuote from './pages/MarketingQuote';
import MarketingAdmin from './pages/MarketingAdmin';
const pages = { Home, Collection, Pricing, ContactPage, AboutPage, Calculator, Legal, NotFound, DigitalMarketing, MarketingQuote, MarketingAdmin };
export function render(url) {
  const lang = pathLanguage(url);
  const context = {};
  const html = renderToString(<HelmetProvider context={context}><LanguageProvider initialLang={lang}><MemoryRouter basename={lang === 'ar' ? '/ar' : undefined} initialEntries={[url]}><AppRoutes pages={pages} /></MemoryRouter></LanguageProvider></HelmetProvider>);
  const head = Object.values(context.helmet).filter(v => typeof v?.toString === 'function').map(v => v.toString()).join('');
  return { html, head, lang, dir: lang === 'ar' ? 'rtl' : 'ltr' };
}
