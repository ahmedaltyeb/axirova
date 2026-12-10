# Phase C — teal-and-lime direction applied across previews

29 November 2026. Local-only design work. The live website, production source, APIs, Google Sheets, notification routes and environment variables remain unchanged.

## Scope

Applied the reference-inspired homepage direction to Services, Products, About Us, Contact, Request a Quote and Our Work in English and Arabic. Linked service/product details, UDrive showcase and case-study template also have matching variants so navigation remains visually consistent. Created 38 `r2-*.html` variants; direction 01 files remain available unchanged.

Main review links:

- `http://127.0.0.1:4176/review.html?page=r2-services&lang=en`
- `http://127.0.0.1:4176/review.html?page=r2-products&lang=ar`
- `http://127.0.0.1:4176/review.html?page=r2-about&lang=ar`
- `http://127.0.0.1:4176/review.html?page=r2-contact&lang=en`
- `http://127.0.0.1:4176/review.html?page=r2-quote&lang=ar`
- `http://127.0.0.1:4176/review.html?page=r2-work&lang=ar`

The reference homepage now links to the new variants. Review board has a Direction 02 — teal & lime group and existing language/device controls.

## Shared design

Dark teal header and hero; lime emphasis; rounded navigation and primary actions; light content sections; teal service cards/contact panel; restrained pale-green labels and evidence panels; rounded real-product media and founder cards; single lime project invitation; dark full-width footer. Default is light content beneath dark hero, matching the approved reference. Theme toggle remains functional through semantic tokens, with a dark-content alternative.

The styling evolves the existing approved page compositions rather than removing content or interactions. Icons, real screenshots, founder images and captions are retained. No reference finance statistics, ratings or clients are imported. Existing qualification of proposed scope, product availability and pending case evidence remains.

## Behavior preservation

Navigation stays within the new direction, including equivalent locale routes and product/service context into the local enquiry form. Gallery controls/dialogs, FAQs, mobile menu, form validation/error/completion examples, reset and dirty-language-switch warning reuse their existing preview scripts. All forms remain local design-only and send/store no data. Digital Marketing submission remains disabled operationally; this iteration does not alter its backend.

## Mobile rules

Existing responsive grid behavior at 375/390/768/1024/1440 is retained. Updated gutters, header/menu spacing, card padding, button radii and typography account for the new surfaces. At <=600 px form inputs remain >=16 px, controls >=48 px, action buttons stretch where appropriate, founder/card/evidence sections stack and footer contact content wraps. Screenshots remain contained and can be enlarged; no floating contact overlay obscures cards/forms. RTL layouts and LTR-isolated contact values remain, with original screenshots unmirrored.

## Checks and limits

Passed static checks across all 38 variants: referenced local assets/links, duplicate IDs, form-label targets, theme/navigation script presence and review-option EN/AR resolution. New generator/navigation script syntax checks passed. HTTP 200 confirmed for all six principal page types in both languages (12 routes).

The browser tool still fails at initialization with the previously observed missing-assets-path issue. No fresh rendered desktop/mobile, contrast or interaction verification is claimed. Static responsive rules and earlier direction-01 visual checks cannot certify the new theme. Remaining: inspect all main pages in both languages/themes at requested widths, focus/menu/dialog/form states, image legibility and hero/footer contrast.

## Local source and regeneration

- `.local/phase-c/direction02.css`: shared visual treatment.
- `.local/phase-c/locales-r2.js`: locale/navigation variant generated from the original preview script.
- `.local/phase-c/build-direction02-pages.mjs`: clones source previews, applies new theme, rewrites local links and updates review options.

Regenerate base previews first if their content changes, then run `node .local/phase-c/build-direction02-pages.mjs`. Re-run it after generators that overwrite review options. Previous direction remains the comparison baseline. Production implementation/deployment requires a separate approved step after design review.
