# Phase B — homepage specification

Proposal for Phase C. Goal: show what AXIROVA does, demonstrate it through actual software, then provide an appropriate next step. Brand headline and supporting statement below are specified by the brief. [Design tokens/previews](ui-design-system.md) and [conversion contracts](ux-strategy.md) apply throughout.

## Composition

Desktop 1440: 1280 px centered shell, 80 px header; hero text six grid columns and interface six, gap 24. Hero content padding 72–96 px; content-driven height, not fixed 100vh. Left copy ends in Services/Products actions. Right actual Pharmexa figure may include a small UDrive thumbnail only when both remain legible. Label this as two separate software interfaces, never a single integrated product. Background is flat dark canvas with one faint static technical-line field; no heavy video, cursor follower or global loader.

Mobile 375/390: 20 px gutters, 64 header; hero 32–40 px top padding, 40 px H1, 18 lead, stacked 48 px actions and one 4:3 interface panel. The first screen must explain AI/software and show at least the main action; do not force the whole screenshot above the fold by shrinking text. No long form, floating WhatsApp or assistant covering copy. At 768 hero stays stacked; at 1024 two columns only if the localized copy fits; at 1440 full split. Preserve reading order in RTL.

## Section-by-section specification

### 1. Header and navigation

- Business objective: route qualified visitors quickly; user objective: identify the company and reach a relevant solution.
- Content: existing logo, Home/Services/Products/Our Work/About/Insights/Contact, locale/theme, Get a Quote. Preserve Industries in footer and relevant sections.
- Layout: 80 px desktop, compact 64 px below 1200; no competing second nav row.
- Main CTA: Get a Quote → localized Contact quotation intent. Secondary: Services directory/disclosure.
- Desktop: accessible Services panel; current section state. Mobile: modal drawer with full-width quote action and locale/theme row.
- Accessibility: skip link, named nav landmarks, keyboard disclosure, focus return, minimum target sizes. See sitemap for complete behavior.

### 2. Hero — main value proposition

- Business objective: communicate engineering/AI positioning before asking for contact details. User objective: understand offering and choose Services or Products.
- Content: H1 “Build Smarter. Scale Faster.” Lead: “Intelligent digital solutions, custom software engineering, and AI-powered systems designed to move businesses forward.” Small eyebrow “AI · Software Engineering · Quality Assurance” (QA scope publication subject to confirmation).
- Visual: real Pharmexa application composition using supplied bilingual images, caption “Actual interface · demonstration data”; optional UDrive inset on desktop. No fake live charts or invented use statistics.
- Main CTA: Explore Our Services → localized `/services`. Secondary: Discover Our Products → `/products`.
- Desktop: 6/6 split. Mobile: copy/actions before single figure; no overlap, no rotating carousel. At 768 stack, at 1024 evaluate copy fit.
- Accessibility: one H1; meaningful concise alt, caption, explicit Open interface preview; reserve image aspect ratio; no essential text embedded only in image.

### 3. Trust and credibility

- Business objective: establish evidence; user objective: evaluate whether claims are substantiated.
- Content: use “Built around real workflows” with two evidence links (Pharmexa interface/UDrive showcase), bilingual delivery approach and supplied founder accountability. No delivered-project numbers or certifications without verification.
- Visual: compact flat evidence row, three text items; approved logos only after permission/relationship register exists.
- Main CTA: View our work → `/work`. Secondary: Meet the founders → `/about`.
- Desktop: three columns; mobile: three concise rows, no logo marquee. Do not call a technology vendor a client.
- Accessibility: descriptive links, readable labels, proper logo alt. Decorative icons hidden.
- Placement decision: brief recommends early trust, while an earlier request placed “The Brands That Trust Us” before FAQ. Propose early evidence-only strip; retain a conditional approved-logo module before FAQ within Why AXIROVA. No duplicated logo strip. Owner approves this distinction in Phase C.

### 4. Services overview

- Business objective: surface nine service areas; user objective: find the right work scope without decoding jargon.
- Content: nine names with specific one-sentence outcomes and <=3 deliverable labels; three visual groups: AI/automation, engineering/systems, QA/transformation. Digital Marketing appears in a separate small department row.
- Visual: three-column icon/card grid, restrained borders; preserve UI/UX under Web & Mobile and consulting under Digital Transformation.
- Main CTA: Explore all services. Secondary: individual View service link; marketing link separately labelled.
- Desktop: 3 × 3 grid; 768/1024 two columns without forced empty filler; mobile one column, text never truncated or hover-dependent.
- Accessibility: service name in link accessible name, single main card link, consistent heading levels.

### 5. Featured products

- Business objective: make product expertise tangible; user objective: see actual interfaces and assess fit.
- Content: Pharmexa and UDrive, industry, captured workflows and truthful evidence/availability caption. Link other catalog entries from overview; no unsupported release badges.
- Visual: two wide 4:3 interface cards, concise name/benefit and View product action. Keep captured UI readable through full-preview option.
- Main CTA: Explore products. Secondary: specific View Pharmexa / View UDrive. Demo belongs to detail page unless context is already clear.
- Desktop: two columns; mobile stacked with contain imagery and aspect ratio, no edge-to-edge cropping of important UI.
- Accessibility: descriptive alt and captions, full-image viewer keyboard controls, avoid image-only links.

### 6. Selected work / case studies

- Business objective: demonstrate delivery honestly; user objective: see what was actually built.
- Content: one current UDrive entry tagged “Software showcase”; a client outcome case study only after approval. Do not fill three columns with draft work.
- Visual: one editorial feature row with actual capture and scope bullets; no inflated performance statistics.
- Main CTA: Explore our work. Secondary: View UDrive showcase.
- Desktop: 7/5 media/text, mobile title/type then preview then scope and link. Cards adapt to actual item count.
- Accessibility: badge text states project type; captions distinguish sample data from results.

### 7. Why AXIROVA

- Business objective: explain selection criteria; user objective: understand how the company will work with them.
- Content: accountable founders; bilingual product thinking; workflow-led delivery; explicit review/quality checkpoints (process commitments to be confirmed, not certifications). Optional approved-logo module before FAQ. Four concise FAQs about bilingual delivery, starting scope, integration discovery and estimating.
- Visual: 2 × 2 proof-linked principles, no six identical generic icon tiles; compact FAQ beneath, not a second full hero.
- Main CTA: About AXIROVA. Secondary: Discuss your requirements → Contact.
- Desktop: two columns with FAQ full width; mobile one column. No unapproved trust strip or empty testimonials.
- Accessibility: real disclosure buttons; no “24/7 at any scale” claims absent evidence; text links rather than only symbols.

### 8. Industries we serve

- Business objective: help visitors recognize relevant context; user objective: connect their operational problem to services/products.
- Content: existing six industry names; pharmacy/car rental point to demonstrated interfaces, other sectors described as areas to discuss rather than proven deployment claims.
- Visual: compact industry link grid/list, not six full product-sized cards.
- Main CTA: Explore industries. Secondary: specific industry detail link.
- Desktop: three columns or six concise tiles; mobile two columns only if names fit, otherwise one. At 375 long Arabic labels wrap.
- Accessibility: full industry names, no icon-only selection, no empty related-products grid without explanatory fallback.

### 9. Our development process

- Business objective: make delivery predictable; user objective: understand engagement and review points.
- Content: proposed six stages Discover → Define → Design → Build → Validate → Launch & Improve. Existing five-stage content remains baseline; added explicit validation reflects QA positioning and requires owner confirmation as working practice.
- Visual: numbered ordered list, each stage 1–2 lines with concrete output (workflow map, agreed scope, prototype, increment, test evidence, release/handover).
- Main CTA: Discuss your project. Secondary: Shape your project → existing calculator.
- Desktop: three columns × two rows, not six tiny columns. Mobile vertical ordered list, no horizontal timeline.
- Accessibility: ordered semantics and visible text; no animation needed to reveal steps.

### 10. Insights — conditional publication

- Business objective: demonstrate expertise; user objective: learn useful implementation considerations.
- Content: up to three complete, approved articles with title, summary, author/date and relevant service. All current entries are drafts, so production launch omits this Home section until one is approved. Keep Insights route with a truthful empty state and contact alternative.
- Visual: compact editorial cards; no fake dates, read-time or stock dashboards as evidence.
- Main CTA: View insights. Secondary: Read article.
- Desktop: match actual count, up to three columns; mobile one. Do not render placeholder cards just to preserve the twelve-section count.
- Accessibility: semantic article headings, understandable link names, dates in machine-readable elements when real.

### 11. Final project CTA

- Business objective: convert intent after evidence; user objective: take the next step without a long repeated pitch.
- Content: “Let’s build your next advantage.” and one short request to describe the challenge; no guaranteed deadline or price.
- Visual: single surface-raised panel, 24 radius, content and action side-by-side desktop; no huge second invitation in footer.
- Main CTA: Get a Quote → localized quotation-intent Contact. Secondary: Contact sales → Contact lead intent, plus in-flow Ask AXIROVA/WhatsApp utilities with lower emphasis.
- Desktop: copy/action row. Mobile: stacked full-width main action and text alternatives with space around controls.
- Accessibility: direct labels and focus rings, assistant opens only on click, no fixed overlays hiding CTA.

### 12. Footer

- Business objective: provide dependable secondary navigation; user objective: verify contacts and reach legal/settings.
- Content: supplied logo/brand descriptor, Company/Solutions link groups including preserved pricing/calculator/industries/marketing, email `info@axirova.si`, phone `+971 50 135 6639`, UAE text, verified social destinations, legal, functional locale/theme controls if repeated.
- Visual: quiet 4-column directory under divider; no duplicate giant CTA. Keep social icons with names/accessible labels.
- Main CTA: Email / Call. Secondary: WhatsApp, legal and back-to-top.
- Desktop: columns; mobile brand, two nav columns, contact block then legal/settings. Footer content remains in normal flow.
- Accessibility: headings, named links, LTR isolation for phone/email, keyboard back-to-top; social links only after destination verification, no fake trust badges.

## Content gates and review

The architecture has twelve planned sections, but actual publication may omit unapproved logos, unfinished Insights and unverified client case studies. Do not publish filler. Phase C must show a truthful launch-content frame plus annotated future-content variants so owner approval is based on available evidence. Review mobile 375/390, tablet 768, laptop 1024 and desktop 1440 in both languages/themes before implementation approval.
