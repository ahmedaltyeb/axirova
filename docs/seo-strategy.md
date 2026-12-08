# Phase B — SEO, bilingual URLs and content delivery

Design proposal, not implemented. Uses audit A07–A09/A14/A16. Existing React 18/Vite/React Router/Netlify architecture is retained; no framework rebuild is proposed.

## Canonical domain and locale decision

Use `https://axirova.si` as the single public origin. Propose `/en/` and `/ar/` for every public route; keep current ASCII content slugs in both languages to simplify equivalent mapping and existing IDs. Do not introduce Arabic slugs in the same migration.

| Option considered | Benefit / problem | Decision |
| --- | --- | --- |
| Browser language only, same URL | Current minimal routing, but cannot share/index Arabic independently | Reject for target architecture |
| English unprefixed, Arabic `/ar` | Fewer English redirects, asymmetric route handling | Viable alternative if owner rejects migration; not default specification |
| `/en` and `/ar` | Explicit route pairs, predictable canonical/hreflang and switch behavior; requires migration | Recommended |

Root and known unprefixed routes permanently redirect to English equivalents. Do not auto-redirect by IP/browser language or overwrite explicit route language using localStorage. User switch persists preference for UI choices and equivalent future navigation. An explicit Arabic deep link always opens Arabic. Root may offer a language switch after arrival; no forced language chooser blocking content.

`/en/products/pharmexa` ↔ `/ar/products/pharmexa` is an exact pair. Language switch preserves path identity and allowed context (product/service/intent/source), not personal field values in URLs. If a form is dirty, preserve values in memory or warn before discarding. Missing translations should not silently serve English as indexable Arabic; withhold alternate/index entry until approved translation is available, while providing explicit navigation to available content.

## Metadata and structured data

Each indexable locale route has a self canonical, localized title/description/H1, correct HTML lang/dir, Open Graph title/description/url/locale, and actual approved preview asset. Examples:

- English Pharmexa canonical `https://axirova.si/en/products/pharmexa`.
- Arabic Pharmexa canonical `https://axirova.si/ar/products/pharmexa` (not canonical to English).
- Both pages include reciprocal alternate links for `en` and `ar`, plus `x-default` to the English equivalent as default. Only emit alternates for actual published equivalents.
- Home normalizes trailing slash to `/en/` and `/ar/`; non-home canonical paths have no trailing slash. Avoid duplicate slash/case variants through tested redirects.

Consolidate brand suffix to “AXIROVA” with approved full organization identity, using supplied brief wording without claiming legal registration/certification. Organization schema uses real contact/site/logo only. BreadcrumbList follows visible navigation; Service uses approved offered scope; Article only for complete approved editorial pages with real dates/author. Product/SoftwareApplication data only where type/platform facts are confirmed. No fabricated offers/prices, reviews, ratings, client results or availability. FAQ schema must match visible questions and does not guarantee a search feature.

## Indexable delivery decision

Recommend a small build-time prerender/export for an allowlisted public route manifest, preserving React/Vite and client hydration. This addresses client-only metadata without migrating the entire app. Phase D begins with a feasibility spike, not an assumed plugin adoption:

1. Separate public route/content manifest by stable ID, locale and publication status.
2. Render deterministic public HTML with correct content/head/lang/dir for each approved path, without accessing real customer/admin data.
3. Ensure SSR/export-safe handling of `window`, localStorage, route providers, IDs and deferred forms. Initial theme may use a small approved preference bootstrap; content language comes from URL, not storage. Hydration must not reset user input or render duplicate controls.
4. Keep marketing configuration live-fetched; do not embed internal config, stale selling-price snapshots, customer records or simulated success in exported HTML. Quote/admin pages remain application views with appropriate noindex.
5. Check direct HTML, hydrated navigation and both locale pairs. If export cannot be made reliable, document a narrowly scoped Netlify rendering alternative for owner review; do not silently switch frameworks or ship duplicate pages.

A prerender experiment must not invoke authenticated POSTs, submit forms, scrape admin or create paid AI responses. No new renderer/dependency is selected in Phase B. Validate supported package/hosting behavior against official documentation during implementation.

## Netlify routing and status strategy

Preserve API/function mappings first; preserve assets/admin and marketing-specific nested route precedence. Generate exact legacy-to-canonical redirect rules from the manifest, collapsing old aliases directly to final locale destination. Use a consistent permanent status (301) for public GET navigation. Preserve allowlisted intent query context but strip personal data from analytics regardless of URL.

Serve known prerendered public files before a fallback. Direct unknown route or unknown catalog slug must return a real HTTP 404 with helpful localized navigation, not the current global `/* /index.html 200`. Generate/localize 404 document(s); verify host rules and file shadowing in deploy preview before production. API unknown paths must remain API errors, not HTML. Client navigation must render the same NotFound semantics, even when no new document status can be changed by the SPA.

Do not route `/api/*`, `/admin/*`, media or bundles through locale redirects. Keep admin noindex and secured; robots is not authentication. No PII or request history in prerender manifests. Static GitHub Pages is a preview only and cannot demonstrate Netlify API delivery.

## Publication and crawl policy

| Content | Index/sitemap policy |
| --- | --- |
| Approved Home/Services/About/industries | Index localized substantive pages with exact canonicals |
| Products | Evidence/ownership review controls readiness; no unsupported live/product offer schema. Qualified pages need sufficient factual value before index inclusion |
| UDrive software showcase | Index only after role/media approval; metadata says showcase, not client success |
| Two work placeholders / three editorial drafts | Noindex, omit sitemap and promoted cards; retain route until disposition approved |
| Insights directory without approved articles | Truthful empty state, noindex until substantive publication; nav remains usable |
| Contact/demo | Self canonical; exclude intent/source query variants. Contact may index; demo application view may noindex |
| Marketing wizard/calculator/admin | Noindex utility/private views; exclude sitemap, preserve access/features |
| Privacy/Terms drafts | Retain working links and explicit review status; noindex until reviewed text; no legal-compliance claim |
| Unknown route | HTTP 404, noindex |

For query-selected Contact/demo pages use the base route canonical without query, retaining form context in UI. Do not let source/intent combinations multiply indexed pages. Draft pages can be crawled to see noindex; avoid blocking them in robots while relying on noindex removal.

## Sitemap, robots and environment defaults

Generate only canonical, approved indexable routes and reciprocal locale equivalents. Include lastmod only from actual approved content revision dates, not every build time. Do not include aliases, wizard/admin, drafts or HTTP200 missing pages. Update `.ae` example/default fallback to `.si` in a later reviewed change, then add an automated check rejecting incorrect production origins in HTML/sitemap/robots/schema/OG. Do not edit existing environment variables during Phase B.

robots declares the `.si` sitemap and excludes private/API utility paths as appropriate. Keep existing protections; do not assume robots prevents exposure. Deployment builds should fail rather than generate the wrong public origin when production configuration is missing or inconsistent.

## Performance and measurement requirements

Preserve initial JS budget <=110,000 bytes gzip (Phase A 97,648). Optimize real hero preview to a proposed <=180 KB target at desktop and <=100 KB mobile where legibility permits; record actual tradeoff, do not degrade evidence to hit a number. Never load 7.71 MB original UDrive storefront initially. Reserve media dimensions and use responsive images; defer below-fold media/effects. Fonts: Inter + IBM Plex Sans Arabic, limited weights/subsets, fallback-safe layout; no opening loader.

Phase D/E targets: field 75th percentile LCP <=2.5 s, INP <=200 ms, CLS <=0.1 when adequate field data exists. Lab runs are diagnostic and must not be labelled field results. Audit has no measured CWV baseline. Use consent-aware sanitized analytics described in ux-strategy.md; no PII, full queries or chat content. Obtain reviewed legal/privacy copy before claiming launch readiness for data collection.

## Migration acceptance

Generate a route matrix covering old/new/EN/AR, aliases, product query, service query, nested marketing, draft, unknown, API and admin paths. Verify status chain, final locale, self canonical, reciprocal hreflang, raw HTML content, hydrated behavior, sitemap inclusion and noindex policy. Crawl internal links in deploy preview, compare expected routes and inspect no-JS output. No production redirect deployment until owner approves locale strategy and preview checks pass.
