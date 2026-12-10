# Phase B — phased implementation and approval plan

Status: documentation only, 28 November 2026. Phase B stops here. No production code, environment variables, APIs, admin configuration, Google Sheets, legacy files or deployment have been changed in this phase.

## Document set and source of truth

Mandatory baseline: website-audit.md, current-architecture.md, testing-report.md. Phase B specifications:

1. [Proposed sitemap](proposed-sitemap.md) — route map, nav and migration.
2. [UX strategy](ux-strategy.md) — conversion, mobile and analytics contracts.
3. [User journeys](user-journeys.md) — six tasks, recovery and acceptance.
4. [UI design system](ui-design-system.md) — tokens, components, states and nine preview briefs.
5. [Homepage](homepage-specification.md) — all twelve sections and conditional launch content.
6. [Services](services-architecture.md) — nine specific service scopes plus preserved marketing department.
7. [Products](products-architecture.md) — seven-entry evidence matrix and detail specifications.
8. [Portfolio](portfolio-strategy.md) — content types, readiness and ten-part case template.
9. [SEO](seo-strategy.md) — locale/indexing/export/404 proposal.
10. This plan — sequencing, preservation and approvals.

If documents conflict, explicit preservation/security/backend constraints prevail; resolve design inconsistency before coding. Stable slugs/IDs come from sitemap/services/products documents, tokens from design-system, context mapping from UX strategy. Unknown business facts remain unknown.

## Phase C — design preview, only after approval to proceed

Produce the nine visual specimens specified in ui-design-system.md: Home 1440, Home 375, Services overview, Custom Software detail (QA content annotation), Products overview, Pharmexa detail, Portfolio overview, case-study composition and Contact/Quote variants. Include Arabic mobile, light-theme representative frames, navigation open/focus state, screenshot viewer, form error and marketing-unavailable variants. Also annotate 390/768/1024 adaptations.

Use real supplied logos, portraits and application captures. Do not generate fake client logos, screenshots or completed projects. UDrive showcase is the truthful work specimen; the completed-case template has explicit evidence-pending design slots. Home has a launch-content version with no draft articles/unapproved logos. Do not create production-ready false filler just to complete a frame.

Approval must cover: visual hierarchy, typography, content density, card anatomy, hero interface composition, services/product separation, footer, mobile control placement, Arabic equivalence and light mode. Phase C is design review, not automatic authorization for Phase D deployment.

## Phase D — incremental implementation after design approval

| Order | Work package / likely existing files | Required acceptance before next package |
| --- | --- | --- |
| D0 | Record dirty-tree baseline and release provenance; isolate new work without overwriting prior edits | Record current branch/commit, changed-file hashes, baseline tests/build, production configuration names only; unrelated CV untouched |
| D1 | Content/evidence manifest and consolidated brand fields in content/catalog/siteData; no deletion of legacy components | Owner-approved service scope, product rights/status, locale parity, preserved 7 product/6 industry/3 work IDs and department features |
| D2 | Semantic tokens and shared components in site.css, SiteLayout, Marketing, SiteFooter, BrandLogo usage | Both themes; keyboard/focus; no clipped labels at 375/390/768/1024/1440; no opening loader; contact tools accessible without overlap |
| D3 | Home/About/services/products/work composition, incrementally specialize Collection by content type | Real interfaces lead; no generic process text under feature headings; truthful launch content; founders/contact retained |
| D4 | Existing QuoteForm/ContactPage/calculator contextual handoff and assistant entry placement | Existing schema/type enum untouched; selected solution and editable message summary; retries/consent/error/success preserved; no PII URLs/events |
| D5 | Locale route manifest, export feasibility spike, metadata/sitemap and Netlify rules; adapt App/LanguageContext/SEO/generator deliberately | No-JS and hydrated route parity, no hydration/input reset; one-hop legacy mapping, genuine 404, API/admin/nested marketing precedence; owner-approved locale migration |
| D6 | Consent-aware measurement on active components; asset/font optimization | Events fire only with consent and exact success acknowledgement; no free text/query leaks; JS budget preserved; image readability checked |

D5 is a gated technical spike: if deterministic public export cannot work safely with current providers/window-based code, present a narrow alternative before framework/infrastructure change. Do not start an unsolicited rebuild. Components may be refactored incrementally, but deleting legacy code requires separate impact evidence/review, not this proposal.

No global redesign change may enable `acceptingRequests`, change prices, admin credentials, token properties or API payloads. Backend rate-limit durability from A15 is a separate operational work item, not a hidden scope expansion.

## Separate operational dependency — A01 quotation

Digital Marketing submission remains disabled. A separate explicitly authorized fix should diagnose Apps Script module deployment/capabilities and notification routing, preserve existing sheet/token/admin controls, then verify one request and a retry save once and reach intended mailboxes before enabling. Generic enquiry success cannot stand in for marketing quotation success. Do not change the gate merely to make a design preview look active.

Public contact remains `info@axirova.si` and `+971 50 135 6639`. Historical notifications target `axirova26@gmail.com`; runtime routing still needs verification. No Phase B email or sheet test was performed.

## Preserved behavior checklist

- React/Vite/React Router application, Netlify function/API adapters and existing endpoint contracts.
- Nine proposed service areas retain original design/consulting scope; Digital Marketing stays separately available.
- All seven product routes, six industry routes, existing work/draft routes and legacy aliases are retained/migrated explicitly.
- EN/AR, theme preference, reduced motion, skip link, route focus, mobile nav and accessible status/error feedback.
- Founders' supplied names/photos, authentic message, real Pharmexa/UDrive media, sample/concept labels and screenshot access.
- Enquiry schema, honeypot, origin/payload checks, stable retry IDs, token-authenticated delivery and acknowledgement rules.
- Marketing plans/add-ons/billing types/exclusions, admin auth/CSRF, snapshots/revisions, official-vs-estimate distinction, exports and disabled availability behavior.
- Assistant guided/provider fallback, support priority, sales/quotation/lead capture and human handoff; never assume AI active.
- Contact links, demo product selection, engagement pricing/calculator, privacy/terms and optional booking integration.

## Phase E — verification plan

| Area | Checks / expected evidence |
| --- | --- |
| Regression | Existing 13-test baseline plus meaningful context/locale/export/redirect tests; lint/build/budget. Do not add tests that merely mirror CSS declarations |
| Routes | Exact all-route manifest crawl, legacy aliases, locale pairs, nested marketing and unknown 404; API/admin not caught by public redirects |
| UI/device | 375, 390, 768, 1024, 1440; EN/AR; light/dark; open drawer/gallery/assistant, sticky behavior, long copy, form errors and keyboard visible |
| Accessibility | Keyboard-only/focus order/return, labels/announcements, contrast, 200–400% zoom, reduced motion, mixed-direction phone/email and representative screen-reader tasks |
| Conversion | Six journeys; visible selected solution; schema-compatible payloads; no hidden context/truncation; unavailable marketing remains honest |
| Delivery | Mocked regression plus separately authorized real Sheets/email test; record actual row/notification/retry outcome without exposing PII |
| SEO | Raw HTML vs hydrated metadata/content, canonical/hreflang reciprocity, sitemap publication status, robots, OG, no `.ae` origin and true 404 |
| Performance | Initial JS <=110 KB gzip; mobile lab traces/media/fonts, CLS/LCP/INP diagnostics; field claims only with real data |
| Privacy/security | No secrets/PII in bundles, previews, analytics, URLs or public records; unchanged admin authorization/delivery contracts |

Record actual results and limits in testing-report.md during Phase E; Phase A results are historical baseline, not new implementation results. Do not claim full device testing from a few screenshots.

## Phase F — release and review, after authorization

Publish a deploy preview first; obtain review of agreed design and verified behavior. Resolve production source/commit and environment differences before release. Production deploy must identify tested artifact/commit, locale redirects and rollback artifact/config. No DNS/HTTPS changes are part of visual redesign unless evidence requires a separate task. Keep rollback for source and redirect configuration; no data migrations are proposed here. Compare before/after by task completion/content clarity and actual measurements, not invented conversion uplift.

## Owner decisions / evidence still required

1. Approve `/en/` and `/ar/`, English as stable legacy default, and route migration policy.
2. Approve nine service labels/actual scope and separate Digital Marketing department; confirm new QA/CRM/mobile deliverables.
3. Confirm product ownership/AXIROVA role, display rights, release/demo status and platforms; clarify Mohamina/Smart Lawyer and any proposed new names.
4. Supply approved client/logo relationship and portfolio scope/results; no unverified trust claims.
5. Approve early evidence strip plus conditional brand logos before FAQ, addressing the earlier placement preference.
6. Approve Inter + IBM Plex Sans Arabic, restrained blue/cyan palette and mobile in-flow contact pattern in Phase C previews.
7. Review legal text, response-time promises if desired, social ownership and notification routing separately.

Phase B is complete when all ten actionable specifications are delivered and checked for consistency. Stop and wait for owner approval before creating Phase C visual previews or Phase D production changes.
