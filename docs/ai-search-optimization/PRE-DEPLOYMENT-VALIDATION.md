# AXIROVA pre-deployment validation

Audit date: 8 December 2026. Local only. Nothing was deployed, committed or changed in application source or hosting configuration.

## 1. Overall result: FAIL (not yet ready for staging)

The pre-rendered pages, SEO files, forms and assistant behave well locally. Two issues need correction first:

1. **Unknown URLs would return HTTP 200 with the English home page.**
2. **The implementation is not in Git.** A Git-based staging build would not contain it.

Both are narrow fixes. This result does not authorise production deployment.

## 2. Test coverage and exact results

Tests ran on an isolated copy in `.local/pre-deployment-audit-20261208-02/` (Node 25.9.0; `netlify.toml` specifies Node 20).

| Check | Result |
|---|---|
| Production build | Pass, 104 pre-rendered routes |
| Unit tests | 16 passed, 0 failed |
| ESLint (src, scripts, api, netlify, tests, shared) | Pass |
| Project static verifier | Pass: 104 JSON-LD graphs, 82 sitemap URLs, 4,762 internal links |
| JavaScript budget | Pass: 109,575 of 110,000 bytes gzip (425 bytes spare) |
| Independent HTTP crawl | 104 of 104 routes returned 200 `text/html`, correct canonical |
| Referenced assets | 39 checked, 0 missing |
| Browser sweep, 375 px | 104 of 104 routes: 0 console errors or warnings, 0 overflow, 0 broken images, one H1/title/description/canonical/JSON-LD each, correct `dir` |
| Browser sample, 1366 px | 14 routes: 0 overflow, 0 console errors |
| Rebuild compared with `.local/ai-search-build` | Identical |

Two local servers were used:

- The project's `scripts/preview-static.js`, for the HTTP crawl.
- An audit harness (`harness.mjs`) imitating the `netlify.toml` rules and running the three real function adapters, for browser tests. It removed all delivery and AI credentials, sent enquiries to a local stub, and injected a console collector into `<head>`. It is **not** Netlify.

## 3. Routes and HTTP status codes

| Request | Static preview | Under `netlify.toml` rules (harness) |
|---|---|---|
| All 104 generated routes | 200 | 200 |
| `/does-not-exist`, `/ar/does-not-exist`, `/services/nope` | 404 | **200, English home HTML, canonical `https://axirova.si/`** |
| `/llms-full.txt`, missing asset | 404 | Falls to the same catch-all (read from the rule) |
| `/services/digital-marketing-seo` | 200 meta refresh | 301 |
| `/ar/services/digital-marketing-seo`, `/blog`, `/case-studies`, `/services/business-consulting` and Arabic forms | 200 meta refresh | 200 meta refresh |

Query strings and hashes were preserved through the tested redirects and the language switch.

The static preview returns a real 404, so it hides the production behaviour. The cause is the `/* -> /index.html 200` rule. After JavaScript runs, the browser shows the correct Not Found page with `noindex`, but the initial response a crawler reads is the indexable home page.

**Not verified:** whether Netlify redirects `/about` to `/about/`. Canonicals and the sitemap use no trailing slash. Check this on staging.

## 4. English and Arabic

- All routes render with correct `lang` and `dir`. hreflang pairs (`en`, `ar`, `x-default`) are reciprocal on indexable pages.
- No duplicate titles or descriptions among indexable pages.
- Header navigation, browser Back, theme persistence across languages, and an Arabic FAQ disclosure work.
- Contact form: empty submit shows localised errors; a valid submit succeeds in English and Arabic against the stub. Request-demo also succeeds.
- Assistant: guided replies in English and Arabic; its language button moves to the other language.
- `mailto:info@axirova.si`, `tel:+971501356639` and `https://wa.me/971501356639` links are present. They were not opened.

## 5. Hydration and browser console

No hydration errors, console errors, warnings or uncaught exceptions were captured in the 104-route sweep. With the static preview (no functions), `/api/marketing?resource=config` returns 404 on the pricing and marketing pages; this is expected there and returned 200 in the harness.

## 6. SEO and structured data

Pass:

- `robots.txt`, `sitemap.xml` (82 unique, all indexable, none missing) and `llms.txt` (no broken internal links) have correct content types.
- 22 routes are `noindex`: quote, admin, calculator, request-demo, privacy, terms, draft work and insights, and 404, in both languages.
- No review or rating markup. No `axirova.ae` in built pages.

Warnings:

- `Service` description on `/services/ai-automation` and its Arabic page does not appear in the visible text.
- 29 indexable pages have meta descriptions under 50 characters; 4 exceed 170.
- The header links to `/services/digital-marketing-seo`, a redirect, instead of `/services/digital-marketing`.
- PharmaDesk is served at `/products/pharmaxpsm`, an old name. Do not rename without a redirect.
- Company facts and project status statements in `llms.txt` (for example the Smart Lawyer iOS review status) need owner confirmation; this audit cannot verify them.

## 7. Security and indexing

Pass:

- Pattern scan of the build found no API keys, private keys, Apps Script URLs, server variable names or source maps. Emails found: `info@axirova.si` and two placeholder examples.
- Admin page is `noindex`, excluded from the sitemap, disallowed in robots, and its static HTML shows only the sign-in view.
- Code review: admin session is HMAC-signed with an HttpOnly, Secure, SameSite=Strict cookie and CSRF token; passwords use scrypt; POST endpoints check origin and size and are rate limited.
- Public crawlers are not blocked.

Warnings:

- `netlify.toml` sets no Content-Security-Policy, frame protection or Referrer-Policy headers.
- `/.vite/manifest.json` and `/prerender-manifest.json` are published; the latter lists all routes including admin.

Not run: dependency vulnerability audit, penetration testing, live admin sign-in.

## 8. Functional regression

Compared with `.local/ai-search-checkpoint-20261208/source-before.zip`:

- `netlify.toml`, `index.html`, `vite.config.js` and `package-lock.json` are unchanged. The checkpoint does not contain `api`, `netlify`, `shared` or `integrations`, so changes there cannot be compared with it.
- English URLs are preserved. Six URLs left the sitemap: `/calculator`, `/privacy`, `/terms`, `/request-demo`, `/services/digital-marketing/quote` (now `noindex`) and `/services/digital-marketing-seo` (redirect). All still open.
- Visible design change: breadcrumbs on inner pages.
- Initial JavaScript grew 268 bytes against the recorded 109,307-byte baseline.
- No lost functionality was found in what was tested.

Visual issues, not caused by this implementation (the stylesheet is not among the changed files):

- Home hero: the Pharmexa card covers part of "From the way you work to a system that fits." on desktop, and the text has low contrast on desktop and mobile.
- Arabic AI automation page at 1366 x 768: floating assistant button covers part of the hero's lower labels.

## 9. Remaining production risks

- Live releases were published as separate patched deploys (records in `.local/*-release/`), so local source may not match production. The live site was not compared in this audit.
- Privacy and terms pages display "Draft notice — owner review required before launch" while the forms ask for consent to that notice.
- Not tested: real email or Sheets delivery, marketing quote submission (no store locally), AI (OpenAI) assistant mode, Netlify routing and functions, Node 20 build, real devices, other browser engines, Core Web Vitals, external rich-results validators.
- The cookie consent component is not mounted, so Google Analytics does not load from it. Confirm that is intended.
- JavaScript budget headroom is very small.

Record keeping:

- `IMPLEMENTATION-REPORT.md` is corrupted: this audit's brief is pasted into its first paragraph.
- An earlier health check on 8 December, before this audit brief was given, ran `npm run build` in the project folder. That **overwrote the previous `dist/`**, which the implementation report says had been preserved. `.local/ai-search-build` was not affected.

## 10. Corrections required before staging

Required:

1. Make unknown URLs return 404. Suggested: remove the `/* -> /index.html` rule in `netlify.toml` so the generated `404.html` is served, then confirm on staging. Needs approval, as it changes hosting configuration.
2. Commit the implementation and its dependencies. At audit time there were 40 modified and 111 untracked files, including `scripts/build-site.js`, `scripts/search-routes.js`, `src/entry-server.jsx`, `src/utils/company.js` and the marketing function. Review the scope first and keep `Ahmed_Eltyeb_Khalifa_Accountant_CV_DRAFT.docx` out of the commit.

Check on staging: trailing-slash behaviour, Node 20 build, functions and real form delivery.

Before production: finalise privacy and terms, reconcile source with the live release, and decide on security headers.

Recommended, not blocking: the SEO warnings in section 6, the hero overlap, and repairing `IMPLEMENTATION-REPORT.md`.

No fixes were made during this audit.

## 11. Fixes approved and applied after the audit (8 December 2026)

Sections 1 to 10 describe the state before these changes. Nothing was deployed or committed.

- **Unknown URLs (required item 1):** removed the `/*` rewrite from `netlify.toml`. In the audit harness, updated to match, unknown English and Arabic URLs and missing files return 404, the browser shows the Not Found page in the right language with `noindex`, and tested real routes return 200. Confirm on Netlify staging.
- **Home hero text:** in `src/styles/home-reference.css`, moved the note to the side the card does not cover and restored its light colour. Nothing covered it at 10 widths from 360 to 1920 px in English and Arabic.
- After both changes, in the isolated copy: build, 16 of 16 tests, ESLint, static SEO check and JavaScript budget passed.

**Result:** still not ready for a Git-based staging build, because required item 2 (commit the implementation) is open.

## 12. Trailing-slash fix (8 December 2026)

Item 2 was later committed (`ba6a348`) and pushed. The Netlify deploy preview confirmed real 404s, but also redirected `/about` to `/about/`, away from the canonical and sitemap URLs.

- Pages are now written as `about.html` instead of `about/index.html`; the English and Arabic home pages stay `index.html`.
- The Arabic home link in generated pages now points to `/ar/`. In-app navigation still shows `/ar`.
- `vercel.json` gained `cleanUrls` so Vercel can serve the new files.
- The local preview, static verifier and OpenAEO adapter follow the new layout.
- Local result: build, 16 tests, ESLint, static check and size budget pass; all 82 sitemap URLs return 200 without redirect in the local preview.

**Confirmed** on the Netlify preview for commit 292c233: every sitemap URL returns 200 without a redirect, unknown URLs return 404. Vercel build passed.

## 13. Legal drafts and cookie consent (10 December 2026, local only)

Status: **not committed, not pushed, not deployed.** The legal draft notice stays visible. The Google Apps Script integration is unchanged.

### What was built

- Privacy notice and terms of use drafted in English and Arabic (`src/content/legalCopy.js`, full text in `LEGAL-DRAFT-REVIEW.md`), with the owner's four decisions applied. Not legally reviewed.
- Google Tag Manager (`GTM-KK2DM78T`, container version 2: one Google Analytics 4 property `G-20XF9ELE4J`, no advertising tags, no consent settings) no longer loads on every visit. An inline script in `index.html` sets Consent Mode defaults to denied and loads Tag Manager only after analytics is allowed. The `<noscript>` Tag Manager iframe was removed.
- Consent banner (`src/components/ConsentBanner.jsx`, 1.7 kB gzip, loaded on demand) with Necessary only, Choose categories and Accept all, in English and Arabic. Categories: Necessary (always on), Analytics, Marketing. Footer "Cookie settings" link reopens it.
- Google Fonts replaced by 18 self-hosted WOFF2 files (Latin, Latin Extended, Arabic subsets; about 500 kB) in `public/fonts`, served by `public/fonts/fonts.css`. The earlier "17 files" count was wrong; one file failed to download first time and was fetched again.

### Checks run on a fresh copy (`.local/pre-deployment-audit-20261210-06`)

| Check | Result |
|---|---|
| `npm test` | 16 tests, 16 pass, 0 fail |
| `eslint .` | 0 problems |
| `npm run build` | exit 0, 104 routes pre-rendered (112 HTML files incl. 8 redirect stubs) |
| `npm run test:seo` | exit 0, renderedRoutes 104 |
| `npm run test:performance` | 109,809 bytes gzip initial JavaScript, budget 110,000 |
| External font or GTM noscript references in built HTML/CSS | 0 |

### Browser checks (local preview, Chromium)

| Check | Result |
|---|---|
| Requests to any other host before a choice | 0 (no Tag Manager, Analytics or Google Fonts) |
| Font files | all 18 return 200 `font/woff2`; all 26 font faces report loaded |
| Necessary only | stored `analytics:false, marketing:false`; consent update all denied; Tag Manager not requested |
| Analytics only (via keyboard) | analytics_storage granted; ad_storage, ad_user_data, ad_personalization denied; Tag Manager requested |
| Marketing | off by default; granted only when ticked or with Accept all |
| Accept all | all four signals granted; Tag Manager requested |
| Withdrawal | consent update all denied; cookies `_ga`, `_ga_20XF9ELE4J`, `_gid`, `_gat`, `_gat_gtag_…` deleted; an unrelated cookie kept |
| Persistence | choice kept after refresh and after in-app navigation; banner not shown again; saved choice applied before Tag Manager could load |
| Reopen | footer link shows the saved choice |
| English and Arabic, desktop (1024 px) and mobile (375 px) | layout correct, Arabic right to left, no horizontal scroll, buttons 44 px high, no console errors |
| Keyboard | banner is the second tab stop after the skip link; Space ticks boxes; Enter saves; visible 2 px focus outline; focus returns to "Cookie settings" after saving |
| Screen-reader labels | each checkbox is named by its category and described by its explanation (`aria-labelledby`, `aria-describedby`); dialog named by its heading |

Tag Manager requests during the consent tests were intercepted in the page, so no test traffic reached Google Analytics.

### Fixed during this check

- Focus was lost to the page body after saving; now returns to the control that opened the banner.
- The banner was last in the tab order for first-time visitors; now placed right after the skip link.

### Remaining issues

1. **Legal review:** both documents are drafts pending a UAE-qualified legal professional; open items are listed in `LEGAL-DRAFT-REVIEW.md` (legal entity, privacy contact, processor terms, transfer basis, retention periods, applicable law).
2. **Marketing-only choice does not load Tag Manager.** Harmless today because the container has no advertising tags. If advertising tags are added, Tag Manager must load when either category is allowed.
3. **Not verified locally:** deletion of cookies set on the parent domain (`.axirova.si`) — the code clears host and parent-domain variants, but this can only be checked on the preview; reloading with analytics already granted was not run, to avoid sending test hits; no test with a real screen reader (labels checked in the DOM only).
4. **Download budget:** 109.8 of 110 kB used.
5. **Marketing quotes:** live service still reports it is not accepting requests; cause not yet confirmed (see the deployment investigation).
6. **Unused legacy files:** `src/components/CookieConsent.jsx` and `src/utils/analytics.js` remain but are not used by the site.

### Changed files (uncommitted)

Modified: `index.html`, `src/components/SiteFooter.jsx`, `src/components/SiteLayout.jsx`, `src/content/legalCopy.js`, `src/pages/Legal.jsx`, `src/styles/site.css`, `docs/ai-search-optimization/PRE-DEPLOYMENT-VALIDATION.md`.

New: `src/components/ConsentBanner.jsx`, `public/fonts/fonts.css`, 18 files `public/fonts/*.woff2`, `docs/ai-search-optimization/LEGAL-DRAFT-REVIEW.md`.

Not part of this work: `docs/ai-search-optimization/DEPLOYMENT-INVESTIGATION.md` (untracked, from earlier work) and `Ahmed_Eltyeb_Khalifa_Accountant_CV_DRAFT.docx` (must never be committed).
