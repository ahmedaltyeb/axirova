# AXIROVA website audit — Phase A

Audit date: 28 November 2026 (Asia/Dubai). Target: https://axirova.si/.

## Scope and evidence

This is the inspection phase requested in the redesign brief. No production code, credentials, DNS, Google Sheets, or deployments were changed. Findings combine the current working tree, live browser inspection, public HTTP responses, and local checks. The working tree already contains substantial uncommitted website work; it is the local baseline, not a clean release commit.

Inspected implementation: routing, shared layout, homepage, collection templates, About, contact/demo, calculator, legal pages, marketing quotation/admin modules, enquiry/assistant handlers, shared validation, Apps Script integration, SEO generation, asset metadata, build configuration, and tests. Live samples: Home, Services, Products, About, Pharmexa, Custom software, UDrive work detail, Contact, an Insights draft, and Digital Marketing quotation. Responsive samples: Home at 1440 and 375 px, Arabic Home at 375 px, Services at 768 px, About at 1024 px, Products at 375 px. These are representative samples, not every route at every breakpoint.

Browser observations establish current presentation; source findings establish implementation behavior. Scores are qualitative expert assessments, not Lighthouse scores, user-research results, WCAG certification, or measured conversion rates. See testing-report.md for exact checks and limitations.

## Executive assessment

The website has a useful foundation: real product screenshots, bilingual copy, responsive cards, recognisable founders, functioning navigation, reusable components, and carefully designed backend contracts. Its largest weakness is that the content and journeys do not yet demonstrate the breadth of expertise promised by the new brief. More visual effects alone would not solve this.

The live Digital Marketing quotation journey is currently unavailable for submission. Public configuration returns `acceptingRequests: false`, and the wizard displays an explicit unavailability message. The assistant currently reports `mode: guided`; AI-provider availability must not be assumed. Neither observation proves the general enquiry integration is broken.

| Dimension | Score / 10 | Evidence and meaning |
| --- | --- | --- |
| UI | 7 | Cohesive dark blue identity, newer cards and About hero; long generic sections, repeated CTAs and floating controls still compete with content. |
| UX | 5 | Clear top-level navigation and product demo links; service content repeats generic text, project evidence is thin, quotation submission unavailable. |
| Technical foundation | 7 | Tests/lint/build pass; deferred routes and forms, shared validation and delivery acknowledgement; legacy duplication, client-only SEO and release reproducibility need work. |
| Conversion readiness | 4 | Contact methods and enquiry form exist, but quotation is gated, service context is lost, most proof content is incomplete, and active conversion measurement is absent. |

## Strengths to preserve

- Separate Services and Products routes already exist. Product demo links preserve the product slug.
- Pharmexa has actual bilingual application captures. UDrive has actual customer/admin captures and a screenshot-based presentation. Captions distinguish these from concept illustrations.
- Public contact details consistently use `info@axirova.si` and `+971 50 135 6639` in the inspected layout/contact pages.
- Founders Ahmed Eltyeb Khalifa and Altayeb Khalifa have supplied portraits and a shared message.
- Shared enquiry validation, honeypot, server-side origin/payload checks, retry identifiers, and explicit acknowledgement of both sheet save and email are valuable existing features.
- Marketing calculations preserve billing types and integer money arithmetic. Admin authorization, revision handling and quotation exports have tests.
- Skip link, semantic headings, labelled inputs, error/status wiring, route focus handling, reduced-motion support and mobile menu controls are present.
- The local initial JavaScript graph is 97,648 bytes gzip, below its 110,000-byte budget. Optional form and animation libraries are deferred.
- HTTPS requests succeeded for both apex and www; www resolved to the apex. Production canonical and sitemap sampled use `.si`.

## Prioritized findings

Priority describes user/business impact; it does not authorize changes during this phase.

| ID | Priority | Finding and evidence | Next action / acceptance criterion |
| --- | --- | --- | --- |
| A01 | Critical | Marketing quotation cannot submit: live public config is false and the wizard shows unavailability. This blocks a specific advertised conversion journey. | Diagnose Google marketing deployment/configuration and restore it independently of the visual redesign. Verify one authorized test saves once and sends notification to the intended mailbox, including retry behavior. Never enable the flag without delivery verification. |
| A02 | High | New brief identity differs from `SITE.name`, SEO suffix and footer: these still use “Axirova Technology”; tagline differs from “Build Smarter. Scale Faster.” | Agree one brand source and migrate visible copy, metadata and organization identity together. Preserve existing contact destinations. |
| A03 | High | Hero contains the long enquiry form and decorative arcs rather than actual product/capability proof. At 375 px the form continues below the initial value proposition; floating launchers occupy the lower content area. | In the design phase show a concise proposition, two distinct next steps and real interface evidence. Move the full enquiry to an intentional conversion section/page, retaining its integration. |
| A04 | High | Service details reuse generic “challenge/way forward/Discover” text. Custom software feature descriptions are process steps rather than explanations of those features. QA/testing is not one of the seven service categories. | Design service-specific deliverables, audience, examples, process, FAQs and contextual enquiry. Map the nine requested service areas without creating unsupported capabilities. |
| A05 | High | Seven products exist, but five use concept artwork and sparse capability copy. Pharmexa screenshots appear after repeated generic blocks. Product capability descriptions repeat availability caveats. | Create a product evidence/status inventory. Prioritize actual interface, audience, workflows, supported editions and demo. Keep honest availability labels; do not imply concept art is a working interface. |
| A06 | High | Two of three work entries are placeholders. UDrive is a useful software showcase but lacks a documented client brief, delivery scope, stack and approved outcomes. All three Insights entries are editorial drafts. | Obtain approved case material; publish only substantiated results. Keep drafts out of primary discovery until ready, with redirects for any changed routes. No invented clients, testimonials, numbers or awards. |
| A07 | High | English/Arabic share the same URL; language is browser state. There are no locale-specific routes or hreflang links. | Propose language URLs, equivalent-page mapping, canonical rules and redirects in Phase B. Verify Arabic deep links open Arabic independently of previous browser state. |
| A08 | High | SEO is injected client-side. Unknown live paths return HTTP 200 through the SPA fallback. `.env.example` and SEO fallback still use `.ae`, despite current live `.si` metadata. | Decide prerender/SSR or another indexable delivery strategy. Correct environment defaults, return genuine missing-page status where hosting permits, and validate rendered/static metadata per route. Preserve legitimate legacy redirects. |
| A09 | High | Privacy/Terms implementation is explicitly draft content. Enquiry consent relies on this notice while submissions involve external processors. | Obtain reviewed notices describing actual data collection, purposes, recipients, retention, contact and rights as applicable. This audit does not make a legal compliance determination. |
| A10 | Medium | Generic service CTAs go to `/contact` without service context. Calculator recommendation does not transfer answers; its fourth answer does not affect recommendation. | Carry service/product/plan/source and relevant answers into a transparent editable enquiry summary. Make calculator logic match its questions. |
| A11 | Medium | Client logos appear under a strong trust claim but have no approval/status metadata; some names are generic. Social destinations need ownership validation. | Record permission, relationship, display name and approved link for every trust item. Asset presence alone does not establish a commercial relationship. |
| A12 | Medium | Home repeats problem/reframe/process/CTA material and has no finished Insights preview. About has adjacent page CTA and large footer CTA. Live About renders “Vision & & Mission.” | Shorten the sequence around proof and audience tasks, fix content defects during implementation, and give each section a distinct decision-making purpose. |
| A13 | Medium | Two content/translation generations and numerous unreachable legacy components remain. `site.css` has accumulated overrides; old global stylesheet is not imported. | Consolidate gradually after route/feature inventory and regression checks. Do not delete legacy code solely because of this audit's static import scan. |
| A14 | Medium | Analytics helper, cookie component and tracked legacy buttons are outside the active entry graph; active enquiry has no conversion event wiring. | Define consent-aware events for service/product discovery, demo intent, enquiry success and quotation success, with PII excluded. Test one event per completed action. |
| A15 | Medium | Enquiry and assistant rate-limit maps are process memory, so limits are not shared across serverless instances. | Assess expected traffic and deploy shared abuse controls if needed. Retain existing validation, honeypot and token checks. This is an operational limitation, not evidence of a breach. |
| A16 | Medium | Local changes are uncommitted; GitHub Pages and Netlify configurations coexist. Static Pages cannot provide the Netlify APIs. No unique release commit was established for the live site. | Identify production source/deployment path and record release commit/configuration. Require tests/build/delivery smoke checks for releases. |
| A17 | Low | Large original UDrive captures remain available (storefront about 7.71 MB); preview images are used in galleries. | Retain originals as deliberate full-capture links; optimize previews and use responsive sources where helpful. Do not count all public assets as initial-page downloads. |
| A18 | Low | Zod dependency comments produce two nonfatal Rollup annotation warnings. | Track with dependency maintenance; no blocker or application failure observed. |

## Page and journey assessment

**Home:** existing sections cover positioning, service groups, products, work, engagement models, trust and FAQ. The next design should reduce repetition and reveal expertise sooner. Grouped service counts are uneven (Build four, Automate one, Grow two); simply forcing identical grids will not resolve information hierarchy. Keep the trust section's current requested position before FAQ unless the next approved design changes it.

**Services:** directory is understandable and tablet cards align in two columns. Detail pages need specific scope, deliverables and proof. Digital Marketing is a separate richer implementation; its calculator, pricing, add-ons and quotation must survive the redesign.

**Products:** Pharmexa and UDrive provide the strongest material for the new direction. PharmaDesk retains legacy slug `pharmaxpsm`; any rename needs a redirect plan. The remaining concept-backed pages need status and real evidence. New brief names such as Hajn Al Khaleej, NexusERP, Flowrz and Ismet Chef require ownership/classification confirmation; do not create product listings from names or logos alone. Clarify Mohamina/Smart Lawyer relationship before combining them.

**Work and Insights:** distinguish a software demonstration from a client outcome case study. Draft content is labelled and noindexed in source, which is better than fabricated proof, but listing it still creates weak browsing paths. Publish complete material with authorship/dates where appropriate.

**About and footer:** retain supplied founder photos, authentic message, practical company description and direct contact links. Improve narrative density and remove repeated invitations. Verify broad reliability/security claims against actual delivery practices. Footer already includes social icons; the gap is verification and prioritization, not absence of icons.

**Contact/demo:** labels and contact methods are clear. Product selection is carried to demo. The booking embed is optional; its fallback copy needs publication review. A delivery test must inspect both the sheet row and mailbox, not just a success message.

## Responsive and accessibility observations

Observed document widths did not exceed viewport widths in the sampled Home 1440/375, Services 768 and About 1024 states. Mobile Products showed a single-column layout. Arabic Home switched `lang=ar`, `dir=rtl` and alignment successfully. These findings do not certify every component, wizard step, open menu, zoom level or device.

The assistant/WhatsApp launchers overlap the content area in mobile screenshots and can obscure portions of cards/form edges. Include reserved space or revised placement in the next layout. Deferred form placeholders visibly occupy a substantial hero area during loading; this is not a separate opening loading page. Lazy product images loaded on the subsequent settled observation; the early unloaded state was not recorded as a broken image.

Before release, test keyboard-only navigation, visible focus, menu Escape/focus return, error announcements, 200–400% zoom, both themes, real Arabic mixed-direction phone/email fields and reduced motion. Measure contrast and touch targets; no numeric contrast audit or screen-reader session was performed here.

## Performance, SEO and operational limits

Build budget is encouraging, but no mobile network trace, Lighthouse run, field Core Web Vitals or real-user analytics was collected. Google Fonts and optional visual effects deserve measurement rather than assumed removal. Local build succeeded, but the SEO generation wrapper was deliberately not executed because it writes tracked public files; its source was inspected and the live sitemap was read.

HTTPS was validated with ordinary verified requests, not by bypassing warnings. This does not change or diagnose the user's regular Chrome security settings. General enquiry delivery, Apps Script properties, mailbox routing, admin access and provider secrets were not verified end to end during this audit. Public assistant configuration reported guided mode; no paid AI request was made.

## Phase gate and next deliverables

Phase A is complete with this audit, current-architecture.md and testing-report.md. Production remains unchanged. Phase B should produce proposed-sitemap.md, ux-strategy.md, ui-design-system.md, homepage-specification.md, services-architecture.md, products-architecture.md, seo-strategy.md and implementation-plan.md using the findings above. Phase C must show homepage and key page design previews for review. Only after design-direction approval should Phase D implement incrementally, followed by Phase E testing and Phase F before/after review.

Required owner evidence for the next phase: approved brand wording, client/logo permissions, product ownership/status, available screenshots, demonstrable project scope/outcomes, and reviewed legal copy. These are content dependencies, not reasons to invent material or disable working features.
