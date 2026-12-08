# Current architecture — Phase A baseline

Inspected 28 November 2026. Describes existing implementation, not a proposed rebuild.

## Frontend and delivery

React 18, Vite (installed build 5.4.21), React Router 7, custom CSS with Tailwind configuration, Framer Motion, React Helmet Async, React Hook Form and Zod. Node server handlers support Netlify adapters; Vercel configuration also remains. PDF generation uses PDFKit and Arabic shaping support. Production is https://axirova.si/ on Netlify; www redirects to apex in the checked request.

`src/main.jsx` imports `src/styles/site.css` and renders `App`. `App.jsx` wraps shared layout/routes with language and Helmet providers. Home is eager; other page templates are lazy. BrowserRouter is normal production routing; the GitHub Pages flag uses HashRouter. Vite separates React and Framer Motion chunks. Form, assistant and desktop effects have deferred loading paths.

## Route inventory

| Routes | Owner / behavior |
| --- | --- |
| `/` | Home.jsx; positioning, form, process, services, products, proof, trust, FAQ and CTA |
| `/services`, `/services/:slug` | Collection.jsx; seven catalog service entries |
| `/services/digital-marketing` | DigitalMarketing.jsx; specialized department/pricing |
| `/services/digital-marketing/quote` | MarketingQuote.jsx; five-step wizard and estimate |
| `/services/digital-marketing-seo` | Legacy redirect to marketing department |
| `/products`, `/products/:slug` | Collection.jsx; seven products, two real screenshot galleries |
| `/industries`, `/industries/:slug` | Collection.jsx; six industries and related products |
| `/work`, `/work/:slug` | Collection.jsx; three entries, two placeholders, one UDrive showcase |
| `/insights`, `/insights/:slug` | Collection.jsx; three editorial drafts |
| `/about` | AboutPage.jsx plus founders, Vision and Values |
| `/contact`, `/request-demo` | ContactPage.jsx, shared enquiry and optional booking embed |
| `/pricing` | Pricing.jsx; engagement models |
| `/calculator` | Calculator.jsx; scope recommendation |
| `/privacy`, `/terms` | Legal.jsx; draft notices |
| `/admin/digital-marketing` | MarketingAdmin.jsx; protected backend operations, separate noindex page |
| `/blog`, `/case-studies` | Legacy collection redirects |
| unmatched / unknown slug | NotFound template; Netlify SPA fallback still returns HTTP 200 |

There are no locale-specific route prefixes and no generic `/request-quote` route. Redirect ordering matters: the marketing-specific routes must precede the generic service detail match.

## Shared UI and content

- `SiteLayout.jsx`: header/navigation, theme/language controls, route focus/scroll, footer, floating contact and deferred assistant.
- `Marketing.jsx`: Section, Cards, PricingCards, FAQs and shared CTA; service/product card variants.
- `src/content/catalog.js`: bilingual services/products/industries/work/insights and media metadata. Counts: 7 / 7 / 6 / 3 / 3 respectively.
- `src/content/en.js`, `ar.js`: current page copy; `LanguageContext` persists preference and updates HTML direction.
- `src/utils/siteData.js`: contact/founder/social data plus older content arrays. `src/utils/translations.js` supports older components still used on About.
- `src/pages/Collection.jsx` combines multiple content types in one template; generic text reuse is a content-model limitation.
- `src/styles/site.css`: active tokens, layouts, responsive rules and accumulated overrides. `globals.css` is outside the active entry graph.

Static import scan from `main.jsx` identifies legacy Hero/Navbar/Footer/Contact/Products/Services, earlier content-detail/index pages, Blog/CaseStudy pages, CookieConsent and analytics helpers outside the active graph. This is a refactoring lead, not automatic deletion authorization. Dynamic/runtime references should be confirmed before removal.

## Enquiry data flow

1. QuoteForm validates bilingual fields with shared Zod schema and creates a retry-stable submission identifier.
2. Browser posts to `/api/enquiry`; Netlify function adapter invokes the shared handler.
3. Handler checks origin, size, honeypot and process-memory rate limit; validates again server-side.
4. Preferred Google Apps Script path authenticates with a server token, saves to Enquiries and sends notification. Success requires acknowledgement of both saved and emailed state. Optional generic webhook / Resend paths also exist.
5. Apps Script uses locking, deduplication and notification status to support retries and formula-safe cells.

Public business email is `info@axirova.si`. Historical notification destination is `axirova26@gmail.com`; deployment properties were not inspected, so runtime mailbox configuration is not asserted. No successful live submission was made in this audit.

## Digital Marketing module

`shared/marketing.js` contains validation, pricing and billing rules. `api/marketing.js`, `marketing-store.js`, `marketing-auth.js`, `marketing-pdf.js` and `netlify/functions/marketing.mjs` provide public configuration, persistent quotation/admin operations, secure session/CSRF handling, revisions and exports. `integrations/marketing/` and the Google Apps Script integration contain persistence/deployment material.

Preserve all 14 supplied add-on defaults and their monthly/one-time/batch/video billing types; ad spend, applicable VAT and third-party charges remain separate. Official quotations are distinct from nonbinding estimates. Current live public config returns `acceptingRequests: false`, matching the wizard warning.

## Assistant

`/api/assistant` exposes availability and accepts validated conversations. Server supports OpenAI Responses with grounded catalog/allowed-route output and a guided fallback. Live availability currently returns `guided`. Chat UI supports sales, quotation/support routing and lead capture in both languages. Preserve fallback/handoff and server-only credentials; do not represent guided mode as verified AI availability.

## SEO, release and environment

Helmet sets route metadata, canonical and selected structured data in the client. `scripts/generate-seo.js` writes public sitemap/robots during `npm run build`. `.si` is live, while `.ae` remains the example/default origin. Netlify supplies API rewrites, SPA fallback and caching headers. GitHub quality workflow runs test/lint/build/budget; separate Pages workflow produces a static preview that cannot host the APIs. Release provenance needs reconciliation with the dirty local branch.

Environment names documented in `.env.example` (values intentionally excluded):

`VITE_SITE_URL`, `VITE_BOOKING_URL`, `VITE_GH_PAGES`, `OPENAI_API_KEY`, `OPENAI_ASSISTANT_MODEL`, `MARKETING_ADMIN_EMAIL`, `MARKETING_ADMIN_PASSWORD_HASH`, `MARKETING_SESSION_SECRET`, `GOOGLE_APPS_SCRIPT_URL`, `GOOGLE_APPS_SCRIPT_TOKEN`, `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_TOKEN`, `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL`.

An analytics helper references `VITE_GA_MEASUREMENT_ID`, but is outside the active application graph. Never move secrets into `VITE_` variables because those are browser-visible.

## Preservation checklist for later phases

Retain existing routes/redirects or supply explicit migrations; public contact details; bilingual content and RTL; theme and reduced-motion behavior; founders and supplied media; truthful screenshot/concept labels; demo preselection; enquiry validation/delivery/deduplication; marketing prices, wizard, admin and exports; guided/AI fallback and lead handoff; legal links; mobile navigation and accessible feedback. Do not rewrite backend contracts as a side effect of redesigning cards.
