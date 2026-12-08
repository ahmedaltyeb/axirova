import React, { lazy } from "react";
import {
  BrowserRouter,
  HashRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LanguageProvider } from "./context/LanguageContext";
import SiteLayout from "./components/SiteLayout";
import Home from "./pages/Home";
const pageLoaders = {
  Collection: () => import("./pages/Collection"),
  Pricing: () => import("./pages/Pricing"),
  Contact: () => import("./pages/ContactPage"),
  About: () => import("./pages/AboutPage"),
  Calculator: () => import("./pages/Calculator"),
  Legal: () => import("./pages/Legal"),
  NotFound: () => import("./pages/NotFound"),
  DigitalMarketing: () => import("./pages/DigitalMarketing"),
  MarketingQuote: () => import("./pages/MarketingQuote"),
  MarketingAdmin: () => import("./pages/MarketingAdmin"),
};
const Collection = lazy(pageLoaders.Collection);
const Pricing = lazy(pageLoaders.Pricing);
const Contact = lazy(pageLoaders.Contact);
const About = lazy(pageLoaders.About);
const Calculator = lazy(pageLoaders.Calculator);
const Legal = lazy(pageLoaders.Legal);
const NotFound = lazy(pageLoaders.NotFound);
const DigitalMarketing = lazy(pageLoaders.DigitalMarketing);
const MarketingQuote = lazy(pageLoaders.MarketingQuote);
const MarketingAdmin = lazy(pageLoaders.MarketingAdmin);
const Router =
  import.meta.env.VITE_GH_PAGES === "true" ? HashRouter : BrowserRouter;
function LegacyRedirect({ to }) {
 const { search, hash } = useLocation();
 return <Navigate replace to={to + search + hash} />;
}
export function AppRoutes({ pages = {} }) {
  const { Home: HomePage = Home, Collection: CollectionPage = Collection, Pricing: PricingPage = Pricing, ContactPage = Contact, AboutPage = About, Calculator: CalculatorPage = Calculator, Legal: LegalPage = Legal, NotFound: NotFoundPage = NotFound, DigitalMarketing: DigitalMarketingPage = DigitalMarketing, MarketingQuote: MarketingQuotePage = MarketingQuote, MarketingAdmin: MarketingAdminPage = MarketingAdmin } = pages;
  return (
    <>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route
            path="services/digital-marketing"
            element={<DigitalMarketingPage />}
          />
          <Route
            path="services/digital-marketing/quote"
            element={<MarketingQuotePage />}
          />
          <Route
            path="services/digital-marketing-seo"
            element={<LegacyRedirect to="/services/digital-marketing" />}
          />
          <Route path="admin/digital-marketing" element={<MarketingAdminPage />} />
          {["services", "products", "industries", "work", "insights"].map(
            (type) => (
              <React.Fragment key={type}>
                <Route path={type} element={<CollectionPage type={type} />} />
                <Route
                  path={`${type}/:slug`}
                  element={<CollectionPage type={type} />}
                />
              </React.Fragment>
            ),
          )}
          <Route path="pricing" element={<PricingPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="request-demo" element={<ContactPage demo />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services/business-consulting" element={<LegacyRedirect to="/services/digital-transformation" />} />
          <Route path="calculator" element={<CalculatorPage />} />
          {["privacy", "terms"].map((type) => (
            <Route key={type} path={type} element={<LegalPage type={type} />} />
          ))}
          <Route path="blog" element={<LegacyRedirect to="/insights" />} />
          <Route
            path="case-studies"
            element={<LegacyRedirect to="/work" />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
export default function App({ initialLang = "en", pages }) {
  return (
    <HelmetProvider>
      <LanguageProvider initialLang={initialLang}>
        <Router basename={initialLang === "ar" ? "/ar" : undefined}>
          <AppRoutes pages={pages} />
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export async function loadInitialPage(path) {
  const p = path.replace(/^\/ar(?=\/|$)/, '') || '/';
  if (p === '/') return {};
  let name = p === '/services/digital-marketing' ? 'DigitalMarketing' : p === '/services/digital-marketing/quote' ? 'MarketingQuote' : p.startsWith('/admin/') ? 'MarketingAdmin' : /^\/(services|products|industries|work|insights)(\/|$)/.test(p) ? 'Collection' : ({'/pricing':'Pricing','/contact':'Contact','/request-demo':'Contact','/about':'About','/calculator':'Calculator','/privacy':'Legal','/terms':'Legal'})[p] || 'NotFound';
  return { [name === 'Contact' ? 'ContactPage' : name === 'About' ? 'AboutPage' : name]: (await pageLoaders[name]()).default };
}
