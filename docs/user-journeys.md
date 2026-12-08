# Phase B — user journeys

Proposal for review. URL examples use `/en`; switch to `/ar` for equivalent Arabic journeys. Definitions and contract details are in [UX strategy](ux-strategy.md). Every journey must have an obvious back/overview link, preserve locale/theme, and work without the assistant.

| Journey | Starting point and path | Information required | Main CTA → expected outcome |
| --- | --- | --- | --- |
| A. Custom software buyer | Home → Services → Custom Software Development → relevant approved showcase → contextual Contact | Problem fit, deliverables, discovery inputs, integration boundaries, release/QA process, evidence of actual work; no guessed fixed cost | “Discuss your software project” → `/en/contact?intent=project&service=custom-software&source=service-detail`; editable solution summary, delivered enquiry |
| B. Pharmacy manager | Search/Products → Pharmexa → screenshot workflows → edition comparison → Demo | POS/returns, inventory/purchasing, reporting, English/Arabic; Desktop and cloud as separate options; availability and deployment confirmation | “Request a Pharmexa demo” → `/en/request-demo?product=pharmexa&source=product-detail`; product selected, existing demo delivery |
| C. AI automation buyer | Home → Services → AI Agents & Automation → workflow/human review examples → Contact | Trigger/action flow, supported integration discovery, approval/handoff, limitations, deployment and monitoring responsibilities | “Discuss an automation workflow” → `/en/contact?intent=project&service=ai-automation&source=service-detail`; enquiry on a specific task, no autonomous-results promise |
| D. QA buyer | Services directory / direct search → Quality Assurance & Software Testing → sample deliverable specification → Contact | Testing scope, environments, manual/automation split, defect evidence, reporting/retest, exclusions; confirm team capability before publishing claims | “Discuss testing scope” → `/en/contact?intent=project&service=quality-assurance-testing&source=service-detail`; scoped enquiry, no invented certification |
| E. Potential partner | Home/About direct → founders and company approach → Our Work with type labels → Contact | Company focus, public location/contact, accountable founders, clear relationship/project classification; no fabricated scale metrics | “Discuss a partnership” → `/en/contact?intent=lead&source=about`; intent summary “Partnership discussion”, no new backend enum |
| F. Quotation seeker | Header Get a Quote → Contact quote intent → solution and budget choices → submit | What must be supplied, nonbinding scoping basis, contact channel, privacy, status feedback | `/en/contact?intent=quotation&source=header` → `type=quotation`; acknowledgement only after successful delivery |

## Detailed task flows and recovery

### A — Custom software

Service directory card states the outcome and deliverables, not just “Explore”. Detail page has specific scope and acceptance examples. Link to UDrive only as a software-interface example, not proof that it matches every stack or integration. Form selection survives back navigation where supported. If no suitable service is known, offer “Help me define the scope”, retain existing budget “To be discussed” and do not require invented technical requirements.

### B — Pharmacy

Place actual interface beside concise overview before generic process information. Mobile user chooses Point of sale, Inventory, Purchasing or Reporting through visible buttons and can open full capture. Translate screenshot selection to Arabic assets on Arabic routes. “Contact sales” is secondary and changes the intent to lead; keep product context. No live-demo link, subscription price, synchronization or hosting SLA appears without evidence. Failure to load an image shows caption and retry/open-original alternative, not fake replacement artwork.

### C — Automation

Distinguish AI Integration from Agents & Automation using examples of work scope, not duplicated headings. Explain when human approval is necessary. Assistant is optional and truthfully labelled “guided” when provider unavailable. Never send an entire support transcript to analytics or prefill a lead message without showing the user the text first.

### D — Quality assurance

This category is new compared with the existing seven-entry catalog. Phase C can preview it with explicitly proposed copy. Publication waits for owner confirmation of offered testing types and evidence. If scope is not confirmed, use a clear consultation offer rather than an unavailable purchase path. No security audit, penetration test or compliance certification is implied by general QA.

### E — Partner

Founders' approved photos/names are retained. About presents vision/mission once, fixes duplicate ampersand, and links to delivery approach instead of repeating Home. Partnership intent is visible and editable in the existing message summary. Use public `info@axirova.si` and phone as alternatives; do not display notification mailbox as public contact unless instructed.

### F — Quote

Generic quotation and Digital Marketing estimate are distinct. If a visitor selects Digital Marketing on Contact, show an optional link to its dedicated pricing/wizard plus its current availability status; do not silently redirect or lose typed fields. While the wizard is unavailable, retain estimate exploration and explicit Contact alternative. Do not activate submission in Phase B or treat a generic enquiry as a saved marketing quotation.

## Accessibility, mobile and failure acceptance

- Keyboard user can enter each journey through nav, inspect the relevant page, activate CTA and reach the first field with understandable heading/labels.
- At 375/390 px no launcher covers the card or submit action; no horizontal scroll is needed to read form labels. Full screenshot inspection may pan inside a clearly scoped viewer, never the whole page.
- Switching language preserves equivalent page and solution ID. A dirty form requires a discard warning or retained in-memory values; no hidden submission.
- Loading communicates only the requested section/form status. No global opening animation or intentional delay.
- Invalid field: show local message and error summary/focus, keep input. Network/delivery failure: keep input and retry identifier. Success: show localized acknowledgement and next action without promises of response time.
- Unknown product/service query: neutral selector; unavailable product: truthful status plus general enquiry, never fabricated demo availability.

## Phase D verification scenarios

Test A–F in EN/AR at 375 and 1440, then representative cards/forms at 390/768/1024 and both themes. Validate destination, selected solution, visible context, existing payload type and acknowledgement. Use controlled mocks for regressions and a separately authorized real delivery check for Sheets/email. A click or mocked success is not proof of operational delivery.
