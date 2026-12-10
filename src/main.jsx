import React from "react";
import ReactDOM from "react-dom/client";
import App, { loadInitialPage } from "./App.jsx";
import { pathLanguage } from "./utils/company";
import "./styles/site.css";
import "./styles/redesign.css";
import "./styles/home-reference.css";

async function start() {
  const path = import.meta.env.VITE_GH_PAGES === 'true' ? (location.hash.slice(1).split('?')[0] || '/') : location.pathname;
  const initialLang = pathLanguage(path);
  const pages = await loadInitialPage(path);
  const root = document.getElementById('root');
  const app = <React.StrictMode><App initialLang={initialLang} pages={pages} /></React.StrictMode>;
  // Query-dependent forms have different first-render state from the canonical snapshot.
  if (root.dataset.prerendered === 'true' && root.dataset.route === path.replace(/\/$/, '') && !location.search && import.meta.env.VITE_GH_PAGES !== 'true') ReactDOM.hydrateRoot(root, app);
  else ReactDOM.createRoot(root).render(app);
}
start();
import "./styles/pricing.css";
import "./styles/about-company.css";

import "./styles/enquiry.css";
