# Phase C — portfolio, showcase and case-study previews

Local-only review iteration. No production code, API contract, environment, Google Sheet, contact delivery or live deployment changed.

## Deliverables

Six additional files in ignored `.local/phase-c/`:

- `work.html` and `work-ar.html`: portfolio overview.
- `work-udrive.html` and `work-udrive-ar.html`: real-interface UDrive software showcase.
- `case-study.html` and `case-study-ar.html`: explicitly evidence-pending case-study design template.

Review links:

- `http://127.0.0.1:4176/review.html?page=work&lang=ar`
- `http://127.0.0.1:4176/review.html?page=work-udrive&lang=en`
- `http://127.0.0.1:4176/review.html?page=case-study&lang=ar`

All appear in the shared review board's Work & case studies group, with English/Arabic selection and desktop/mobile comparison frames. Header/footer Our Work links now reach the portfolio preview; homepage UDrive feature links to the showcase. Existing production routes remain untouched.

## Portfolio design

Positioning → one real UDrive showcase feature → explanation of showcase/project/case-study distinctions → Products link → clearly labelled design-review link to the case-study template → contextual project invitation. No invented clients, portfolio item counts or placeholder case cards. Existing pharmacy/field-service work drafts are not promoted as finished engagements. Pharmexa remains under Products rather than being attached to an unverified pharmacy client project.

## UDrive showcase

Breadcrumb/type/status → task-focused introduction → four-view interface gallery → customer/discovery/request/admin task descriptions → available-evidence vs unverified-facts panels → product and custom-software links → project conversation.

Gallery reuses actual supplied storefront, booking, dashboard and vehicle-management preview captures. Selector buttons update selected state, image, caption and enlargement source. Originals remain English on Arabic pages; captions identify language and sample data. No screenshot mirroring, fabricated dashboard, fake architecture diagram or client-result metric. The request form is not represented as payment or a confirmed booking. Technology stack, deployment, ownership/display rights and AXIROVA's precise delivery role remain unverified.

## Case-study template

This is visibly design review material, not a completed case study. Every pending section is marked “Evidence pending — design placeholder”. Ten sections follow Phase B:

1. Project introduction.
2. Client and industry approval.
3. Actual challenge and baseline.
4. Delivered scope and role.
5. Approved architecture.
6. Project-specific screenshots and permissions.
7. Verified technologies.
8. Measured/approved results.
9. Evidence-supported related services.
10. Project conversation.

No client names, logos, scope, stack, metrics or diagrams are invented. Existing UDrive images are not inserted as proof for an unnamed client. The results panel uses an evidence checklist rather than a fabricated before/after chart. General services and contact remain accessible without passing made-up project context to the form. The template must not be published as real work before evidence review.

## Responsive design

At desktop the portfolio feature is a media/text pair, the showcase hero has a context panel and the template has a side contents list. At <=1000 px the pairs stack, portfolio title/copy precede media, and contents become a compact two-column in-flow index. At <=600 px classification, tasks, evidence and related links stack; headings reduce to 39/28–33 px; actions stretch to width. Shared gallery controls retain >=48 px targets and a bounded contain image with explicit enlargement. RTL uses logical alignment; original captures stay unmirrored. No floating contact overlay.

## Verification and remaining checks

Passed: generator/shared-script syntax checks; six-page local link/asset and internal-anchor checks; duplicate-ID check; ten case sections in each language; HTTP 200 for all six pages and portfolio stylesheet. The existing local gallery/dialog scripts are reused.

Browser inspection still fails to initialize with the previously observed missing-assets-path error. This iteration has **not** received fresh rendered mobile/desktop or keyboard verification. Earlier Home/collection checks do not establish these new pages' visual correctness. Remaining: inspect EN/AR at 375/390/768/1024/1440, image/label wrapping, gallery selection/modal focus, template contents anchors, both themes and route-equivalent language switching.

Regenerate with `node .local/phase-c/build-portfolio.mjs`; it adds the three review options. The detail generator also preserves the portfolio options on regeneration. Keep the same local server command. Review hierarchy, evidence distinctions and mobile density before any production implementation.
