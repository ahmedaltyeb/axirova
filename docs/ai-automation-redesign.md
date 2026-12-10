# AI Automation page redesign

Implemented locally on 7 December 2026. Not deployed.

## Audit and approach

The existing service used the shared Collection template: an introduction, three deliverables, scope/evidence and FAQs. It lacked a lifecycle, workflow demos, integration categories and industry examples. The redesign adds a dedicated component for this service while retaining the existing route, header, footer and contact flow. Other service templates retain their existing rendering.

## Completed sections

1. Bilingual hero and animated connected workflow with exploration and consultation actions.
2. Ten expandable automation areas with problems, actions, flows and benefits.
3. Eight selectable lifecycle stages and a connected responsive timeline.
4. Lead management and invoice processing simulations with manual selection, run, pause, reset and replay.
5. Integration options grouped by category, without claiming live connections or vendor partnerships.
6. Eight industry examples.
7. Traditional and automated workflow comparison.
8. AXIROVA capabilities linked to existing service routes.
9. Final quotation and consultation actions using the existing contact form with service context.

The page uses the requested navy, blue and cyan palette, native SVG icons, scoped responsive CSS, keyboard-accessible buttons and reduced-motion styles. Its canonical is https://axirova.si/services/ai-automation.

## Validation

- All 13 repository tests pass, including English/Arabic rendering and automation route isolation assertions.
- ESLint and production build pass.
- TypeScript checkJs passes for the new JSDoc-typed content module. This JavaScript repository has no project-wide TypeScript configuration; this is not a whole-app type check.
- Initial JavaScript download budget passes: 109.3 kB gzip against 110 kB. No runtime dependencies added.
- Browser checks covered English and Arabic at 1440, 768 and 390 px widths: no horizontal overflow; desktop eight-stage, tablet four-column and mobile two-column timelines.
- All ten expandable areas, eight lifecycle selections and six steps in each demo were exercised. Run, pause, reset and automatic completion/replay were checked.
- Arabic keyboard selection and service-prefilled consultation navigation were checked. The final quotation link reaches the existing contact route. No enquiry was submitted.
- Existing light and dark site themes were inspected; the service retains its intentionally dark branded surface.

## Files changed for this task

- src/components/AutomationService.jsx — new page and interactive components.
- src/content/automation.js — bilingual content and JSDoc schemas.
- src/styles/automation.css — scoped visual, responsive and reduced-motion styling.
- src/pages/Collection.jsx — route-specific component selection.
- src/components/SEO.jsx — optional canonical-origin override used by this page.
- tests/render.test.js — CSS handling and automation regression assertions.
- docs/ai-automation-redesign.md — implementation and verification record.

## Limits and existing warnings

Demonstrations are illustrative frontend simulations. Tool names are integration options for assessment, not verified production integrations. Existing source includes OpenAI, enquiry delivery, Apps Script and API/webhook patterns; this does not establish vendor partnerships or client outcomes.

The build emits existing outdated Browserslist data and third-party Zod annotation warnings, with no build failure. Reduced-motion rules are implemented; an operating-system reduced-motion preference was not separately exercised. Publication remains a separate step.
