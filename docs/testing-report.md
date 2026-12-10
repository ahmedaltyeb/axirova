# Phase A verification report

Date: 28 November 2026. These are baseline audit checks, not redesigned-site acceptance results.

| Check | Result | Scope / limitation |
| --- | --- | --- |
| `npm test` | PASS, 13 tests, 0 failures | Includes bilingual render/parity, catalog, enquiry, Netlify adapter, assistant contracts, Apps Script retries, marketing pricing/validation/auth/persistence/exports. Mocks do not prove live provider delivery. |
| `npm run lint` | PASS | Existing ESLint configuration; not a full accessibility or security audit. |
| `VITE_SITE_URL=https://axirova.si npx vite build --outDir .local/audit-build` | PASS, 543 transformed modules | Isolated output preserves normal `dist` and tracked public files. Two nonfatal Zod/Rollup comment annotation warnings. |
| Initial static JS dependency graph, gzip | 97,648 bytes; below 110,000 | Calculated from isolated manifest using the budget check's traversal. Not a Lighthouse/CWV measurement. |
| Catalog image paths | PASS, zero missing local paths | Recursively checked catalog image references against public files, including bilingual variants; not all external links. |
| `https://axirova.si/` | HTTP 200 | Normal TLS verification succeeded. |
| `https://www.axirova.si/` | Final HTTP 200 at apex | Fetch followed redirect; both HTTPS hostnames reached the site. |
| Public marketing config | HTTP 200; `acceptingRequests: false` | Live wizard also explicitly shows submissions unavailable. |
| Public assistant availability | HTTP 200; `mode: guided` | No AI request/cost incurred; provider key was not inspected. |
| Live sitemap | HTTP 200; sampled URLs use `.si` | Generator source inspected; build wrapper not run because it writes tracked files. |
| Unknown `/audit-missing-page` | HTTP 200 SPA HTML | Confirms status-level soft-404 issue; client NotFound exists in source. |
| Home rendered canonical | `https://axirova.si/` | Live DOM after application loaded. |

## Browser samples

| View / viewport | Observation |
| --- | --- |
| Home, English, 1440 × 900 | Two-column hero; long/deferred form; decorative arcs; no opening full-screen loader. Document width 1425 vs viewport 1440. |
| Home, English, 375 × 812 | Single-column headline/actions/form; persistent floating launchers encroach on content. Document width 360 vs viewport 375. |
| Home, Arabic, 375 × 812 | `lang=ar`, `dir=rtl`, mirrored alignment and translated proposition. Document width 360. |
| Products, English, 375 × 812 | Single-column product cards. Deferred images loaded on subsequent observation; early loading state not treated as broken media. |
| Services, English, 768 × 1024 | Two-column cards; document width 753 vs viewport 768. |
| About, English, 1024 × 900 | Full-width company hero, founders section below; document width 1009 vs viewport 1024. Live foundation heading contains duplicate ampersand. |
| Pharmexa detail | Actual bilingual media metadata and screenshot gallery; generic challenge/process blocks precede main proof. |
| Custom software detail | Generic process text reused under feature headings; contact CTA loses selected service. |
| UDrive work detail | Actual screenshots and product/demo links; no complete client-outcome case-study structure. |
| Contact | Labelled fields, explicit consent link and live status region; no submission made. |
| Insights / before-you-build | Explicit editorial placeholder with repeated short summary. |
| Marketing quotation | Five steps, accessible business fields and price summary; unavailable-submission notice visible. |

Viewport override was reset and language restored to English after sampling. Navigation initially returned transient lazy-route/skeleton states on some reads; settled observations were used for content findings.

## Not performed / remaining verification

- No production edits or deployment. No private environment values or account settings read/changed.
- No live lead/quotation, Google Sheet row, email, admin login, AI response, PDF download, or payment test. Their current end-to-end status remains unverified except public quotation unavailability.
- No full-device/browser matrix, exhaustive all-route link crawl, all wizard steps, screen reader, numeric contrast audit, keyboard-only walkthrough, zoom testing or touch-target measurement.
- No Lighthouse, mobile network throttling, real-user Core Web Vitals, conversion analytics, dependency vulnerability database audit or penetration test.
- No client/logo permission or product ownership verification. Public social links were inspected as destinations, not authenticated for ownership.
- Local source tests and live template samples agree on the major route/content structure; exact production asset/commit equivalence was not established.

## Changes made by Phase A

Only audit documentation was added: website-audit.md, current-architecture.md and this testing-report.md. Build output is isolated under ignored `.local/audit-build`. Pre-existing user changes and unrelated files were preserved. Later design/architecture documents belong to Phase B, and implementation requires the Phase C design review specified in the brief.
