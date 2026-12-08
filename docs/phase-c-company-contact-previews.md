# Phase C — About and enquiry page previews

Local design iteration only. No production source, endpoint, Google Sheet, notification routing, environment variable, marketing availability setting or live deployment changed. Existing user changes are preserved.

## Added previews

Six files in ignored `.local/phase-c/`: `about.html`, `about-ar.html`, `contact.html`, `contact-ar.html`, `quote.html`, `quote-ar.html`. All are selectable in the shared review board's Company & enquiries group. The board compares a 1440 px desktop frame and a 375 px mobile frame and switches English/Arabic.

- `http://127.0.0.1:4176/review.html?page=about&lang=ar`
- `http://127.0.0.1:4176/review.html?page=contact&lang=en`
- `http://127.0.0.1:4176/review.html?page=quote&lang=ar`

## About composition

Company proposition and purpose diagram → existing founder message and supplied portraits → proposed vision/mission → working principles → real-product detail links → one final contact invitation → shared footer. No invented statistics, clients, certifications, awards or founder biographies. Ahmed Eltyeb Khalifa and Altayeb Khalifa retain Co-founder attribution. Founder-message paragraphs are copied from existing English/Arabic content. Vision/mission wording is explicitly proposed for design review.

Desktop founder message and two portraits sit in paired areas. At tablet the message stacks above portraits; at mobile the two portrait cards stack individually with readable names. Original image files are unchanged; CSS applies standard presentation cropping. The page uses the same theme, grid and Arabic typography as earlier previews.

## Contact / Request a Quote

Separate pages share the same preview form design. Contact defaults to a general/service enquiry; Quote defaults to quotation intent. Visitors can edit intent and selected solution. Existing schema-compatible fields remain: name/company, at least one email or WhatsApp number, service/product, current budget choices, message and explicit consent. Added intent selection only demonstrates existing type values (project/quotation/demo/lead); no backend schema or handler is rewritten.

The general scope option, nine proposed services, retained Digital Marketing and seven product IDs appear in clear groups. Query preselection accepts allowlisted solution IDs and intent values. Selected context is visible and editable. Language switch preserves only allowed query context and warns before discarding typed local values. No names, email, phone or free text are added to navigation URLs.

Real public contact alternatives use `info@axirova.si`, `+971 50 135 6639` and its WhatsApp link. These open the user's selected channel; the prototype never sends a message. No response-time promise or office address is invented. Digital Marketing quotation availability remains a separate operational issue, explicitly explained.

## Preview-only interactions

- The form blocks normal HTML submission and has no fetch/XHR/beacon or storage calls.
- Local validation checks existing length bounds, optional email/phone validity, required solution/budget/message/consent and the email-or-phone requirement.
- Inline errors and a focusable error summary link to inputs; selected intent/solution and character count update visibly.
- The completion state explicitly says that nothing was sent or saved. It must never read like a real delivery acknowledgement.
- Review controls demonstrate validation, a delivery-error example with retained values, and reset. No real delivery attempt occurs.
- Privacy note remains review-pending; no legal-compliance assertion is added.
- Header quote/contact/about links and detail-page enquiry actions now navigate to these local previews with appropriate allowlisted solution context. Production routes remain unchanged.

## Mobile specification

At <=1100 px, form fields become one column; at <=850 px, form and contact aside stack. At <=600 px, hero text is 39 px, input text >=16 px, controls >=48 px, all form copy wraps and actions stretch to available width. Portraits stack and no fixed contact overlay covers fields. Arabic layout is RTL; original portraits stay unmirrored and email/phone use LTR isolation. The side-by-side review board provides the 375 px specimen.

## Verification / limitations

Passed: JavaScript syntax checks; six-page asset/link existence checks; duplicate-ID, label-target and aria-describedby reference checks; absence of form network/storage calls; SHA-256 equality of copied portraits; HTTP 200 for all six pages plus their CSS/form script.

The browser tool still fails to initialize with a missing-assets-path error, including after reset/retry. Therefore fresh visual checks at mobile/desktop sizes and browser interaction execution are **not claimed** for this iteration. Static checks are not a replacement for rendered-layout or screen-reader testing. Required next checks: EN/AR at 375/390/768/1024/1440, portrait crops, form wrapping, keyboard and error-summary focus, dirty language-switch warning, preselection, reset, theme and dialog behavior.

## Regeneration and review

Run `node .local/phase-c/build-company-contact.mjs` to regenerate these files and add board options. Shared `company-contact.css`, `contact-preview.js` and local navigation logic provide the presentation/interactions. Preview server remains `node .local/phase-c/server.mjs`.

Review founder presentation, About narrative density, contact/form balance, field labels and distinction between a general enquiry and quotation request. The prototype is not connected to existing production enquiry delivery. Phase D implementation and any deployment still require approval after Phase C review.
