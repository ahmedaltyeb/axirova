# AI search implementation report

Completed locally on 8 December 2026 after explicit owner approval. **Not deployed. No DNS, hosting settings, API # AXIROVA — Pre-Deployment Validation & Acceptance Audit

Act as a Senior QA Engineer, SEO Technical Auditor, React/Vite SSR Engineer, and Production Readiness Reviewer.

The local AI Search Optimization implementation has been completed with owner approval. Your task is now to perform an independent validation of the implementation.

## Strict restrictions

- Do NOT modify source files.
- Do NOT deploy or publish anything.
- Do NOT modify DNS, Netlify, hosting, environment variables, or production configuration.
- Do NOT install new dependencies unless explicitly approved.
- Do NOT overwrite the existing backup or previous build.
- Do NOT assume that passing unit tests proves production readiness.

## 1. Build and server validation

- Run the production build.
- Start the local static preview using the existing project scripts.
- Verify that all generated public English and Arabic URLs open directly.
- Check HTTP status codes, redirects, content types, and canonical URLs.
- Verify that 404 pages return appropriate behavior.
- Verify that query strings and hash fragments are preserved where expected.

## 2. SEO and AI crawler validation

Inspect:

- robots.txt
- sitemap.xml
- llms.txt
- Canonical tags
- hreflang relationships
- JSON-LD graphs
- Page titles and descriptions
- Initial HTML body content

Check that:

- English and Arabic pages reference the correct language alternatives.
- Sitemap contains only valid indexable pages.
- Private, draft, redirect, and non-content pages are excluded appropriately.
- Structured data matches visible page content.
- No invented company facts, prices, reviews, awards, or statistics exist.
- No obsolete domain or product information remains.

## 3. Functional regression

Test:

- English navigation.
- Arabic navigation and RTL rendering.
- Language switching.
- Mobile and desktop layouts.
- Quote/contact forms.
- WhatsApp and email links.
- Existing integrations.
- Assistant language and conversation behavior.
- All service and product links.
- Theme switching.
- Browser refresh and direct URL access.

## 4. React hydration and browser console

Use browser automation if already available.

Check:

- Hydration errors.
- Console errors and warnings.
- Failed network requests.
- Missing images, fonts, or styles.
- Broken interactive components.
- JavaScript-dependent forms and integrations.

## 5. Security and indexing

Verify that:

- Private pages are not exposed as indexable content.
- No sensitive information is included in generated HTML or JSON-LD.
- Admin exclusions are correct.
- Public crawlers are not unintentionally blocked.
- No secrets or API keys are exposed in browser assets.

## 6. Compare with the original website

Use the existing checkpoint and previous build to identify:

- Lost functionality.
- Changed public URLs.
- Missing content.
- Design regressions.
- Changes to existing integrations.
- Unexpected bundle-size increases.

Do not attribute unrelated pre-existing Git changes to this implementation.

## 7. Final deliverables

Create a detailed report at:

docs/ai-search-optimization/PRE-DEPLOYMENT-VALIDATION.md

Include:

1. Overall result: PASS, PASS WITH WARNINGS, or FAIL.
2. Test coverage and exact results.
3. Broken routes and HTTP status codes.
4. English and Arabic validation results.
5. Hydration and browser console findings.
6. SEO and structured data findings.
7. Security and indexing findings.
8. Functional regression findings.
9. Remaining production risks.
10. Exact issues requiring correction before staging.

Do not fix issues during this audit. Report them and wait for approval.

The final objective is to determine whether this implementation is safe to move into a separate staging-validation phase, not to authorize production deployment.implementation or public publishing changes.** The initial audit remains in INITIAL-AUDIT.md.

## Technical decisions

- Preserve React 18 / Vite 5 and the current design. scripts/build-site.js builds the existing client, then a separate Vite server bundle under ignored .local/ai-search-ssr. The server entry renders the same AppRoutes and page components to HTML. Server-only dependencies do not enter the browser bundle.
- Generate 104 pages, including English, /ar/ equivalents, private/draft noindex pages and 404 output. Static body text, titles, descriptions and JSON-LD are present before JavaScript.
- Hydrate generated pages after loading the initial route component. Query-dependent forms and unmatched paths use client mounting to avoid applying a canonical snapshot to different request state. Forms and live integrations still require JavaScript; this is not a backend replacement.
- Use Router basename for Arabic so existing Link/NavLink targets retain /ar/. Existing English paths remain. Language links point to equivalent real URLs and preserve query/hash; saved browser language cannot override the URL. The assistant language action retains its start-a-new-conversation behavior.
- Preserve existing redirect routes and add static fallback pages for both languages. Existing Netlify redirects are untouched. Query/hash preservation was checked on the Arabic business-consulting alias.
- Use one company configuration: AXIROVA AI Solutions & Quality Assurance, alternate name Axirova Technology, confirmed Dubai locality, email/phone, tagline and social profiles. Correct the stale CEO constant to Altayeb and CTO to Ahmed. No legal registration, street address, awards or client metrics invented.
- Emit one JSON-LD graph per page with Organization, WebSite, WebPage, visible BreadcrumbList and appropriate Service / confirmed SoftwareApplication / matching FAQPage. Do not manufacture Article, Person, reviews or pricing markup.
- Generate bilingual sitemap entries with reciprocal en/ar/x-default alternatives. Exclude redirects, private routes, draft insights and non-content flow pages. Preserve current public crawler access; add the equivalent Arabic admin exclusion.
- Generate accurate llms.txt from current catalogue/company data. Distinguish Pharmexa and local desktop PharmaDesk. No speculative llms-full.txt was added.
- Add service-specific bilingual process, technology-scope, FAQs and related evidence links in existing layouts. AI agents and ERP/CRM/POS are covered within existing service pages rather than duplicate URLs.
- Keep OpenAEO 1.6.4 in tools/ai-search with its own lockfile. No new production dependency. Defer unchanged form and legal copy to their page bundles to retain the existing initial JS budget.

## Backup and preservation

Before edits, saved .local/ai-search-checkpoint-20261208/source-before.zip (18.3 MB), tracked-before.patch and status-before.txt. Existing dirty changes were not reverted, staged or committed. Byte comparisons against the backup confirm netlify.toml, index.html, vite.config.js and the root package-lock.json are unchanged. A full local build was kept in .local/ai-search-build, preserving the previous dist artifact.

## Files changed by this implementation

Modified existing files (relative to the checkpoint, not Git HEAD):

- .env.example — correct public default domain.
- package.json — static build, preview and audit commands; dependency versions unchanged.
- scripts/generate-seo.js — sitemap, robots and LLM index generation.
- src/App.jsx and src/main.jsx — shared route renderer, Arabic basename and hydration bootstrap.
- src/context/LanguageContext.jsx — URL-authoritative language with storage guards.
- src/components/SiteLayout.jsx — real language links and hydration-safe theme initialization.
- src/components/SEO.jsx — canonical, alternatives, metadata, graph and breadcrumbs.
- src/components/AutomationService.jsx — visible bilingual FAQ and matching schema.
- src/components/QuoteForm.jsx — unchanged form copy imported from its deferred module.
- src/content/en.js and ar.js — precise company description and deferred form/legal text.
- src/pages/Collection.jsx — service answers and appropriate software markup.
- src/pages/Legal.jsx — existing draft text remains, explicitly noindex, deferred copy.
- src/styles/site.css — small breadcrumb styling only.
- src/utils/siteData.js — company constants and corrected leadership roles.
- public/robots.txt, sitemap.xml and llms.txt — generated search files.

Added files:

- src/entry-server.jsx — shared-component static renderer.
- src/utils/company.js — confirmed facts and language URL helpers.
- src/content/serviceAnswers.js, formCopy.js and legalCopy.js.
- scripts/build-site.js, search-routes.js, preview-static.js, verify-static.js and audit-ai-search.js.
- tests/search.test.js.
- tools/ai-search/package.json, package-lock.json, tsconfig.json and README.md.
- Updated documentation/evidence in docs/ai-search-optimization.

The older Git working tree contains unrelated modifications listed in evidence/EXISTING-WORKTREE.txt. Do not attribute the complete git diff to this implementation. evidence/CHANGED-FROM-CHECKPOINT.json records changed backed-up files; additions are listed above.

## Results and limitations

See TEST-RESULTS.md for the initial/final table and tests. OpenAEO: live baseline 25/100 versus local-artifact 83/100 using the same reviewed package with an explicitly labelled fetch adapter. Adapter bot statuses are synthetic file-access outcomes, not new live crawler evidence. No added numbers or fake freshness dates were used to increase the score.

Production risk: the local source already differed from the live release before this work. A future release needs scope review and staging validation, especially clean static URLs, existing redirects, host status codes, private routes and backend integrations. No production approval is assumed.
