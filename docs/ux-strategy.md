# Phase B — UX and conversion strategy

Proposal, 28 November 2026. Read with [audit](website-audit.md), [journeys](user-journeys.md) and [sitemap](proposed-sitemap.md). This evolves React/Vite and existing integrations. No production changes are authorized by this document.

## Experience principles and decisions

1. Explain the work before asking for a lead: a short hero, actual interfaces and clear Services/Products choices replace the long hero form (A03).
2. Separate buying tasks: a service is work AXIROVA undertakes; a product is a named solution with a qualified status; Our Work describes demonstrable delivery, with project type explicitly stated (A04–A06).
3. Let evidence determine prominence. Pharmexa/UDrive screenshots support the first product stories. Concept illustrations never substitute for interfaces. Client logos need permission before appearing under a trust claim (A05/A11).
4. Use specific explanations instead of repeated “practical way forward” blocks. Every section answers a different decision: what, fit, evidence, how, next (A12).
5. Keep every working conversion path and backend safeguard. UI work must not toggle Digital Marketing availability (A01).
6. Shareable Arabic has equal status to English; layout, copy and URLs are designed together (A07).

Approved brief brand direction: AXIROVA AI Solutions & Quality Assurance; “Build Smarter. Scale Faster.” Update consolidated brand data later, not scattered strings. This wording is direction from the brief, not evidence of certification or a legal company name.

## Audience priorities

| Audience | Needs before action | Evidence / destination |
| --- | --- | --- |
| Business owner / operations manager | Can you solve this workflow? What is the scope? | Specific service, relevant actual showcase, enquiry with context |
| Pharmacy manager | Does it support my counter, inventory and language? Which edition? | Pharmexa screenshots and separate Desktop/cloud descriptions |
| Technology lead | What will be delivered and how will quality be checked? | Service deliverables, QA approach, architecture when verified |
| Procurement / partner | Who is accountable, where do I contact you, what have you shown? | About, founders, approved work, company contacts |
| Existing user needing help | How do I reach a person without restarting sales? | Assistant support intent and visible contact alternatives |

Primary success is a qualified, successfully delivered enquiry, not more CTA clicks. No conversion uplift percentage is claimed without baseline measurement.

## Conversion routing and contract preservation

| Visitor intention | Destination (prepend locale) | Existing backend representation | Context |
| --- | --- | --- | --- |
| Request a Quote | `/contact?intent=quotation` | `type=quotation` | selected approved service if known |
| Service Inquiry | `/contact?intent=project&service=<id>` | `type=project` | exact service allowlist ID |
| Contact Sales | `/contact?intent=lead&product=<slug>` | `type=lead` | visible product selection |
| Request Product Demo | `/request-demo?product=<slug>` | `type=demo` | existing product preselection |
| General Contact | `/contact` | `type=project`, service choice `general-enquiry` | no guessed service |
| Support | existing assistant support flow / contact handoff | `type=support`, existing urgency | preserve lead form and guided mode |
| Digital Marketing estimate | `/services/digital-marketing/quote` | existing marketing endpoint and schema | existing plan/add-on snapshot, no generic-form substitution |

Only existing type enum values are used. New query parameters are proposed frontend state, not new API fields. Today QuoteForm only reads the demo product query; Phase D must add allowlisted preselection and intent mapping in that component, retaining React Hook Form/Zod, submission IDs and response handling. The current `service` field accepts a bounded string; keep one selected taxonomy ID there. For product sales use product slug there and show “Product: Pharmexa” visibly. Show intent and selected solution in an editable summary, not hidden tracking.

Additional context (source section, calculator answers, secondary solution) must fit inside the existing `message` field as a visible, editable summary with remaining-character count. Reserve room within its 4,000-character limit; do not silently truncate or append hidden content after validation. Do not add unsupported API properties. General enquiry service ID is an additive frontend option supported by the existing string contract, requiring UI tests. Invalid context shows a neutral selector, not an error page or untrusted reflected text.

Do not carry PII in URLs or analytics. Source values are small allowlists (`hero`, `service-detail`, `product-detail`, `work-detail`, `footer`, `calculator`, `assistant`). Calculator answers can remain in transient app memory for handoff, editable on arrival; refresh resets them rather than exposing them in query strings. Address the unused fourth calculator answer through a separately reviewed decision table, not arbitrary new price logic.

## Form experience

Reuse the same form and server validation. Keep name/company, email OR WhatsApp, selected solution, existing budget choices, message and explicit consent. Do not remove required fields merely to shorten the design. Place one task-oriented heading above form, help text before entry, contact alternative beside it, and privacy link adjacent to consent. On mobile all fields are one column, label above input, 16 px minimum input text and 48 px controls. Use correct email/tel keyboards and autocomplete.

On submit preserve values, disable only duplicate submit, announce progress and errors, focus first invalid field, then announce success only after current server acknowledgement. Do not promise a response time without owner approval. General enquiry acknowledgement and marketing quotation saved/email states remain separate contracts. Keep submission ID during retries. Do not use visual redesign as a reason to collect more data or add account registration.

## Evidence and content governance

Proposed local content metadata (not a backend migration): stable ID, locale copy, route, `publicationStatus`, evidence references, approved claims, product/work type, media rights/approval and last review date. Separate `draft`, `review-required`, `approved` from software release availability. No product should acquire a “Live” badge just because a screenshot exists.

Home Insights is conditional: show complete approved articles only; omit the block when none exist. Preserve its position in the design specification for future content. Work features one truthful UDrive software showcase rather than two draft case studies. Products catalog retains access to the other five entries with conspicuous evidence/availability qualification, pending owner decisions; do not delete them. Legal notices remain review-pending.

## Mobile-first layout contract

| Width | Content / layout | Navigation and overlays |
| --- | --- | --- |
| 375 | 20 px inline gutters; 335 px content; hero text then one full-width interface; cards one column; stacked buttons | Compact drawer; no fixed contact launchers; in-flow “Ask AXIROVA” and WhatsApp near final CTA/footer |
| 390 | 20 px gutters; 350 px content; same ordering; allow Arabic wrapping without truncation | Same behavior; no special tiny-screen shrink font |
| 768 | 32 px gutters; 704 px content; services/products two columns, hero stacked; forms remain one column until enough width | Compact drawer; screenshot previews readable, full capture on demand |
| 1024 | 40 px gutters; 944 px content; hero 6/6 grid if copy fits, service grid two columns; products two columns | Compact drawer; no floating launcher over content |
| 1440 | max 1280 px shell; 80 px outer gutters; hero 6/6, services three columns, products two wide feature cards | Full nav; optional single assistant launcher only in reserved outer gutter at >=1440, not on form pages |

Preferred solution to overlap: no persistent floating WhatsApp button at any width; retain accessible WhatsApp actions in footer/contact and assistant handoff. Single assistant launcher may float only where its bounding box fits the reserved gutter, with <=48 px width; otherwise in-flow. Header/menu/dialog/gallery have exclusive overlay ownership. Suppress launcher while another overlay is open. Assistant itself uses an accessible modal panel on mobile with safe-area padding, independently scrolling history and keyboard-visible composer. Preserve support/sales/leads features; changing launcher placement is not feature removal.

## Analytics proposal — no activation in Phase B

| Event | Trigger | Allowed properties |
| --- | --- | --- |
| `navigation_select` | Internal menu destination activated | locale, target_id, placement |
| `service_view`, `product_view`, `work_view` | Resolved approved detail route | locale, stable content_id |
| `solution_cta_click` | Quote/demo/sales action | locale, content_id, intent, placement |
| `enquiry_start` | First actual field interaction, once per form view | locale, intent, solution_id |
| `enquiry_success` | Server-acknowledged successful delivery, once per submission in memory | locale, intent, solution_id |
| `enquiry_error` | Failed validation/delivery | locale, intent, coarse error_category only |
| `marketing_step_complete` | Validated step change | locale, step_number, plan_id |
| `marketing_quote_success` | Existing marketing success contract | locale, plan_id; not official quotation/reference |
| `assistant_open`, `assistant_handoff` | Explicit interaction | locale, mode, handoff_type |

No names, company, email, phone, free text, chat transcripts, UUIDs, quotation references, full URLs/query strings or raw server errors. Disable automatic field capture and unrestricted page-location query capture in the analytics implementation. Respect consent before loading tracking or emitting events; do not turn the dormant legacy helper into an implicit consent bypass. Record no success event for unavailable marketing submissions. Use an approved QA analytics environment before production. Measure discovery → intent → start → acknowledged success; report separately by journey and language.

## Phase B decisions pending owner review

Approve composition and density, locale migration, launch product qualification, trust permissions, expanded service scope, and CTA naming. Operational quotation restoration, reviewed legal text and confirmed notification routing remain separate dependencies. No promise that these are fixed by design.
