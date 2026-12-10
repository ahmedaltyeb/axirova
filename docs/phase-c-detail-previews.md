# Phase C — service and product detail previews

Local-only iteration. No application source, API contract, environment variable, quotation availability setting, Google Sheet or live deployment changed.

## Deliverables

- Nine service detail previews, each in English and Arabic: AI integration; agents/automation; custom software; SaaS; ERP/CRM/POS; web/mobile; APIs/backend; QA/testing; digital transformation.
- Pharmexa and UDrive product detail previews, each in English and Arabic.
- Total: 22 additional detail files, isolated in ignored `.local/phase-c/`.
- Collection cards now link to actual local detail pages; language switching preserves detail identity. Review board includes all details, language selection and 1440/375 comparison frames.

Review examples:

- `http://127.0.0.1:4176/review.html?page=product-pharmexa&lang=ar`
- `http://127.0.0.1:4176/review.html?page=product-udrive&lang=en`
- `http://127.0.0.1:4176/review.html?page=service-custom-software&lang=en`
- `http://127.0.0.1:4176/review.html?page=service-quality-assurance-testing&lang=ar`

## Composition

Services: breadcrumb, specific proposition/audience, proposed-scope panel, tailored deliverables, review process, scope boundaries, truthful evidence, scope FAQs and contextual design-only enquiry. Each detail has specific content; no invented client result, capability certification, fixed price or release promise.

Pharmexa: identity and audience, availability qualification, interactive POS/inventory/purchasing/reporting selector, actual localized screenshots with enlargement modal, workflow descriptions, separate Desktop/cloud options and boundaries, FAQs, custom-development alternative and demo/sales preview actions. No automatic sync, native mobile, messaging or external AI claim.

UDrive: identity and evidence status, customer portal/booking request/admin/vehicle management selector using original captures, sample-data and interface-language captions, customer/admin scope, explicit reservation/payment limitations, FAQs and demo/sales preview actions. Screenshots remain English even on the Arabic site; they are never mirrored or represented as an Arabic app. The product is not presented as a verified client-outcome case study.

Native buttons show selected gallery state with `aria-pressed`; selected asset, alt, caption and enlargement source change together. Existing native dialog close/Escape/focus-return pattern is reused. Quote/demo/sales actions explain their future existing-form handoff and send no data.

## Responsive design

At wide desktop, proposition/scope and narrative/evidence use paired columns. At <=1000 px hero stacks. At <=600 px all detail, edition and FAQ blocks stack; actions stretch to width, screenshot selector becomes a two-column button grid with >=48 px controls and gallery uses a bounded contain preview. Full capture remains available through modal. CSS uses logical alignment for RTL and retains LTR originals/contact isolation. No floating contact launchers or opening loader.

## Verification and limits

- JavaScript syntax checks passed for detail generator, locale/navigation script, shared interactions, detail gallery interaction script and review board script.
- All 22 generated detail files were checked for referenced local links/assets; no missing references found.
- Local HTTP checks returned 200 for Arabic Pharmexa, English UDrive, English Custom Software, Arabic QA and an Arabic reporting screenshot.
- The browser inspection tool failed to initialize with a missing-assets-path error, including after reset/retry. Therefore the new detail iteration has **not received fresh visual mobile/desktop verification**. Earlier Phase C Home/collection checks are not substituted for this verification.
- Still required: visually inspect EN/AR detail pages at 375/390/768/1024/1440, gallery selection/enlargement, keyboard focus, language-equivalent links, menu and both themes. Do not treat these previews as production-tested pages.

## Review and regeneration

Shared styling/interactions remain under `.local/phase-c/`. `build-pages.mjs` regenerates Home/collections; `build-details.mjs` regenerates all details and adds their review options. Run these in that order if both are needed. Re-run `build-details.mjs` after the older review-board generator if its option list is overwritten.

Owner review is requested on detail hierarchy, scope clarity, screenshot legibility, mobile density and product qualification. Remaining Phase C page types and integration/form preview states can follow. No deployment authorization is implied.
