# Phase B — UI design system specification

Status: proposed tokens/components for Phase C approval, not implemented. References: [UX strategy](ux-strategy.md), [homepage](homepage-specification.md), [implementation gates](implementation-plan.md).

## Brand asset inspection and direction

Inspected both existing horizontal PNGs in `src/assets/icons/` and `BrandLogo.jsx`. The dark-background version has a cyan/blue interwoven mark, white wordmark and “AI Solutions & Quality Assurance” lockup. The light-background version has a dark wordmark. Keep these assets and their proportions; do not redraw, stretch, recolor or generate a new logo. At small sizes, the lockup's tiny descriptor must not be the only readable explanation of the company. Keep the complete company name in accessible text and page copy.

Existing CSS uses Plus Jakarta Sans display, Inter body, monospaced accents and an Arabic family. Proposed direction uses Inter for all English headings/body and existing IBM Plex Sans Arabic for Arabic to reduce competing styles and font requests. Font-family consolidation is a later implementation change, not a new font download during Phase B. Typography must work with system fallbacks before fonts load.

Visual concept: “Engineering made visible.” Spacious flat surfaces, deliberate grid, real application windows, restrained blue/cyan accents. One faint static technical line field behind the hero; no rotating dashboard, fake AI orb, glass stack or default cursor replacement. Keep light and dark themes equally complete.

## Foundation tokens

| Semantic token | Dark | Light | Use |
| --- | --- | --- | --- |
| background | `#050816` | `#F7FAFF` | Page canvas |
| surface | `#071522` | `#FFFFFF` | Cards and section surfaces |
| surface-raised | `#102238` | `#EAF2FB` | Selected/inset regions |
| text-primary | `#FFFFFF` | `#10233F` | Headings/body |
| text-secondary | `#AAB8C8` | `#465C78` | Supporting copy |
| brand-deep | `#003566` | `#003566` | Decorative panels, never dark-on-dark body text |
| brand-electric | `#087BFF` | `#087BFF` | Brand accents/charts, not automatically a text/button token |
| action-background | `#005EC7` | `#005EC7` | Filled button with white text |
| action-hover | `#004FA8` | `#004FA8` | Hovered filled action |
| link | `#70BAFF` | `#005EC7` | Text link with underline when inline |
| accent | `#00D4FF` | `#006A83` | Dark-theme cyan, light-theme readable equivalent |
| border-subtle | `#263B51` | `#CDD8E5` | Decorative dividers |
| border-control | `#6D839B` | `#6C7F95` | Input/control boundaries; contrast to be tested |
| focus-ring | `#00D4FF` | `#005EC7` | 2 px ring, 3 px offset, two-color separator on filled actions |
| success | `#64D7A1` | `#136B43` | Icon + status text |
| warning | `#F7C66A` | `#815200` | Review/unavailable message |
| error | `#FFADB1` | `#B42336` | Icon + inline message |

Electric blue and cyan are brand starting points, not universally readable foregrounds. White normal-size button text uses the darker action token. Phase D must verify every composited pair, both themes, at least 4.5:1 normal text and 3:1 large text/nontext interactive indicators; this table is not a compliance certificate. Never encode availability/error by color alone.

### Typography

| Role | 375/390 px | >=1200 px | Line height / weight |
| --- | --- | --- | --- |
| Hero headline | 40 px | 64 px | EN 1.08, AR 1.25; 650–700 |
| Page H1 | 36 px | 52 px | EN 1.15, AR 1.3; 650 |
| Section H2 | 28 px | 40 px | EN 1.2, AR 1.35; 650 |
| H3 / card title | 22 px | 24 px | 1.35; 600 |
| Intro | 18 px | 20 px | 1.6 EN / 1.8 AR; 400 |
| Body / input | 16 px | 16–18 px | 1.65 EN / 1.85 AR; 400 |
| Caption / helper | 14 px | 14 px | 1.5 / 1.7; 400 |
| Label / button | 16 px | 16 px | 1.4; 600 |

Use fluid scaling between endpoints, no fixed-height copy containers. Max prose width 65ch; Arabic about 34rem with visual review. English hero breaks as “Build Smarter.” / “Scale Faster.”; Arabic draft “ابنِ بذكاء. / توسّع بسرعة.” requires editorial review. No letter-spacing/tracking or uppercase transformations on Arabic. Keep numerals/currency coherent and email/phone in LTR isolates (`bdi`/appropriate dir).

### Layout and surface tokens

- Space scale: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120 px. Use 8 as standard rhythm and 4 for small alignment.
- Shell: max 1280 px; gutters 20 px at 375/390, 32 at 768, 40 at 1024, 80 at 1440. Twelve-column desktop grid, 24 px gap; six-column tablet, 20 px gap; four-column mobile, 16 px gap. Cards may span full grid groups.
- Content breakpoints: 640 (wide mobile), 768 (tablet), 1024 (laptop), 1200 (full nav), 1440 (wide desktop). Test exact requested widths separately; breakpoints are not device assumptions.
- Section spacing: 56 px mobile, 80 tablet, 96 desktop. H2-to-intro 16; intro-to-content 32/40. Avoid both a section bottom gap and next section top gap doubling rhythm.
- Radius: 8 control, 12 button/image, 16 card, 24 feature panel, pill only for badges/chips. No every-element pill treatment.
- Borders: 1 px normal; selected/focused controls use ring not layout-shifting thicker border.
- Shadow: dark panel `0 12px 32px #00000033`; light panel `0 12px 32px #10233F14`. Default cards use borders rather than a persistent glow.
- Motion: 120 ms press, 180 ms hover/disclosure, up to 240 ms panel transition. Opacity/transform only, no layout-shifting entrances. Reduced motion disables entrance/scroll/parallax motion. Never hide critical content pending intersection animation. No autoplay video or opening loader.
- Icons: one consistent 24 × 24 outline SVG vocabulary, 1.75–2 px stroke. Code, nodes, workflow, window, database, layers and check/report motifs. Decorative SVGs hidden from AT; icon-only controls labelled. Only directional arrows mirror in RTL, not logos, screenshots, phone or playback icons.

## Interaction state contract

| State | Visual / behavioral treatment |
| --- | --- |
| Default | Readable text, stable size, clear boundary and action label |
| Hover | Border/link emphasis or action-hover background; optional card translation <=2 px, never sole affordance |
| Focus-visible | Visible ring and offset; never removed in favor of hover; focus not clipped by rounded containers |
| Active / selected | Press feedback; selected route/tab has underline/icon/label plus `aria-current` or appropriate selected state |
| Disabled | Native disabled only for unavailable actions; muted but legible text, explanation adjacent, no misleading hover |
| Loading | Reserve final dimensions; spinner plus text/status, prevent duplicate submission; do not blank the page |
| Error | Icon + specific readable text, preserve data and focus repair path; no raw exception text |
| Success | Icon + localized acknowledgement/status; no automatic dismissal or invented outcome |

Not every state applies to static components. A card has hover/focus/active only when interactive, an image has loading/error, a form has all relevant submission states; do not invent “disabled” section headings. Table below specifies actual applicability and recovery.

## Component specifications

| Component | Anatomy and interaction | Responsive / Arabic rules | State coverage |
| --- | --- | --- | --- |
| Header/navigation | BrandLogo; seven routes; separate Services link/disclosure; quote button; locale/theme | 80 px desktop, 64 compact. Collapse before overflow at 1200; Arabic order follows logical start | default/hover/focus/current; menu expanded state; no page-load skeleton |
| Hero | Eyebrow, H1, concise lead, two actions, one real interface figure | Text first in DOM, side-by-side desktop, stacked mobile; actual translated capture, no mirroring | CTA states; image loading/error with caption |
| Buttons | Primary filled, secondary outlined, tertiary text; min 48 px high, 44 px minimum target | Wrap label, no fixed width clipping; stack mobile when pair does not fit | all eight states as applicable; loading label retains width |
| Service card | Outline icon, specific name, one outcome sentence, <=3 deliverables, “View service” link | Three/two/one columns; equal row height without truncated text | default/hover/focus/current destination; no nested interactive element inside full-card link |
| Product card | 4:3 contain preview, name, industry, evidence/status label, concise workflow, detail link | Two wide cards then qualified secondary grid; one mobile, preserve screenshot aspect | default/hover/focus; preview load/error; unavailable demo explained on detail |
| Project card | Actual cover, type badge, title, scope summary, detail link | Never imply client outcome for showcase; one mobile | default/hover/focus; image error; drafts excluded from promoted list |
| Case-study section | Heading, constrained narrative, architecture/figures/captions, evidence attribution | Text/image alternate only visually; logical reading order; no horizontal page overflow | static; media load/error; figure-open focus/active |
| Section heading | Optional small label, H2, short intro, optional overview link | Heading stays before content; mobile link on next line | link default/hover/focus; no decorative numbering read as heading |
| Pricing card | Plan, billing unit, exclusions, features, estimate action | Preserve marketing catalog values; stack mobile; no recommended badge without rationale | CTA states; config loading/error/unavailable state; no false price on failed fetch |
| CTA section | Single invitation, one main action and quiet contact alternative | No second adjacent giant footer CTA; 24 radius maximum | normal action states only |
| Form | Existing fields, visible context, labels, helpers/errors, consent and submit | One column mobile, pairs only when readable, no placeholder-only labels | all submission states; error summary; retained values; status announcement |
| FAQ | Semantic disclosure with question button, panel and chevron | 48 px question target, wrapping question, Arabic alignment | default/hover/focus/expanded; no essential content inaccessible without JS |
| Footer | Brand summary, Company/Solutions links, real email/phone, verified social links, legal, back top | Two link columns then contact mobile; one invitation shared with final CTA, not duplicated | links hover/focus/active; language control if present is real control, not decorative label |
| Mobile drawer | Accessible modal, close, locale/theme, nav groups, quote action | Safe-area padding, internal scroll, body inert while open | open/closed, focused/expanded/current; Escape and focus return |
| Contact controls | In-flow assistant, WhatsApp, call and email; optional gutter assistant on wide screens | No fixed launcher at <=1024. No fixed WhatsApp. Exclude launcher on form pages and during overlays | open/closed, focus/hover; assistant pending/error/guided mode; preserve support/handoff |

Gallery viewer: explicit Open full capture action, modal title/caption, close/Escape, focus containment/return; contain full image with optional zoom/pan inside viewer. Captures of Desktop apps remain Desktop captures even in Arabic/mobile pages. Do not redesign screenshot data to suggest unsupported product features.

## Phase C preview board specification

These are instructions for later visual previews, not the previews themselves. Produce English dark desktop/mobile first, plus Arabic mobile and light-mode representative frames. Use the supplied assets, not generated UI. Each frame includes hover/focus, one form error and one unavailable state annotation.

| Preview | Layout, hierarchy and visual composition | Type/colors/components | Interactions and responsive notes |
| --- | --- | --- | --- |
| 1. Home 1440 | 1280 shell, 80 header, 6/6 hero, real Pharmexa interface on surface-raised panel; twelve-section hierarchy in homepage-specification | 64 H1, 40 H2, dark canvas, action blue, cyan sparingly; two featured products, three-column services | Hero actions navigate; image viewer explicit. Show reserved gutter launcher or omit if it cannot fit. No form in hero |
| 2. Home 375 | 335 shell, 64 header, 40 H1, stacked CTAs, single uncropped product preview; vertical proof/cards | 28 H2, 16 body, same palette, no fixed controls; product card captions 14 | Drawer/open state companion; screenshot open action; footer contact in flow; no carousel |
| 3. Services overview | Page intro, nine service cards grouped visually in three areas; separate marketing department panel; process and CTA | 52 H1 desktop /36 mobile; consistent service icons; no artificial ranking numbers | Three/two/one columns; filters unnecessary for nine entries; direct detail links |
| 4. Service detail | Custom Software specimen: breadcrumb, 7/5 title/scope panel; deliverables, workflow, relevant verified example, FAQs, contextual CTA. QA specimen annotation for new scope | Real interface figure only with explicit relationship; 40 section headings; readable body | In-page anchors optional, never mandatory sticky sidebar. Mobile title→scope→deliverables; form selection on CTA |
| 5. Products overview | Intro; Pharmexa/UDrive two wide cards; qualified secondary catalog below; industry tags and availability explanation | 4:3 actual previews, status badges with text; avoid identical fake “live” flags | One column mobile; no hover-reveal required. Five review-required entries remain accessible |
| 6. Pharmexa detail | Breadcrumb, name/edition summary, hero capture, POS/inventory/purchase/report selector, features, separate edition cards, FAQ, demo/sales | Supplied hero-en/ar and gallery PNGs, neutral contain frames; no simulated mobile app | Default selected workflow is POS; tabs/segmented buttons must be keyboard operable; full-image modal; mobile scrollable labels only within selector if essential |
| 7. Portfolio overview | Intro explicitly differentiates showcases/projects/case studies; UDrive card; no empty filter controls | Type badge “Software showcase”; original screenshot cover, title/short scope | No placeholder case cards in promoted grid. Show honest empty completed-case state only if user selects that category later |
| 8. Case-study detail | Ten-part template from portfolio-strategy; Phase C uses labelled evidence-pending slots, no fake client or result | 52 H1, 65ch narrative, wide figures, muted pending labels, related service cards | Real UDrive showcase frame uses only known sections. Case-study layout has visible design-only pending labels; mobile natural reading order |
| 9. Contact / Quote | 7/5 desktop form/contact column, task-specific title and editable solution summary, privacy, status; two intent variants share component | 52/36 H1, 48 inputs/button, error/success tokens; no heavy hero | One column mobile, contact alternatives below form, keyboard visibility and error focus. Show unavailable marketing notice separately, not generic-form success |

Phase C approval evaluates hierarchy, evidence truthfulness, mobile readability, Arabic/English wrapping, both themes, and intent clarity. It does not authorize deployment or changing quotation availability.
