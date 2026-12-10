# Phase B — services architecture

Proposal, not a statement that expanded capabilities are already offered. Baseline: seven entries in `src/content/catalog.js`, specialized Digital Marketing module and generic Collection template. Preserve backend contracts and URLs through [sitemap migration](proposed-sitemap.md).

## Taxonomy and migration

| Proposed service | Stable slug / form selection ID | Existing scope mapping |
| --- | --- | --- |
| AI Solutions & Integration | `ai-solutions-integration` | New separate page; integration aspects currently within AI/automation and custom software |
| AI Agents & Automation | `ai-automation` | Existing slug retained |
| Custom Software Development | `custom-software` | Existing slug retained |
| SaaS Development | `saas-product-development` | Existing slug retained |
| ERP / CRM / POS Systems | `erp-pos-systems` | Existing slug retained; CRM scope requires confirmation |
| Web & Mobile Applications | `web-design-ui-ux` | Existing slug and UI/UX/bilingual website scope retained; mobile offering requires confirmation |
| API & Backend Development | `api-backend-development` | New focused category for backend/integration scope |
| Quality Assurance & Software Testing | `quality-assurance-testing` | New category; offered testing types require approval |
| Digital Transformation | `digital-transformation` | Retain consulting/process/roadmap content; business-consulting alias redirects only after equivalent content exists |

Digital Marketing & SEO remains an additional department at `services/digital-marketing`, separately linked from the nine engineering cards. Preserve all plans, 14 add-ons and billing types, estimate wizard, admin, PDFs, exclusions and current unavailable state. No service is removed to make the list total nine.

## Service detail content model

Breadcrumb → H1/outcome + action → audience/problem → concrete deliverables → capabilities/boundaries → tailored process and validation → evidence if available → service-specific FAQs → contextual enquiry. Replace `home.stepText[i]` as feature descriptions with actual service copy. Suggested local fields: ID, title, outcome, audience, problems, deliverables, capabilities, exclusions, steps, evidence references, FAQs, CTA, publication approval. This extends frontend content, not backend schemas.

Every CTA below prepends locale to `/contact?intent=project&service=<id>&source=service-detail`. Selection must be visible/editable and allowlisted. Header Get a Quote uses `quotation` intent independently. Following specifications are proposed offered scope for owner confirmation; evidence limitations must remain explicit.

## 1. AI Solutions & Integration

- **Audience/problem:** teams adding AI to existing workflows without clear data, evaluation or review boundaries.
- **Solution:** assess a bounded use case, integrate an approved provider and define human fallback. No guaranteed model accuracy or autonomous decisions.
- **Deliverables:** task/data-access map, integration contract, scoped prototype, evaluation cases, failure taxonomy and handover plan.
- **Features:** validated structured outputs, controlled application access and explicit fallback; provider/data costs separate. No model training or regulated decision automation implied.
- **Process:** map task/data → define acceptance/access → integrate prototype → evaluate normal/failure cases → release bounded scope.
- **Relevant evidence:** website assistant code illustrates provider/guided fallback architecture; Phase A observed guided mode, so it is not proof of a live client AI deployment.
- **FAQs:** What data reaches providers? Define per use case before implementation. What if AI cannot answer? Agreed fallback/handoff. Are model fees included? State third-party costs separately.
- **CTA / form ID:** Discuss an AI integration / `ai-solutions-integration`.

## 2. AI Agents & Automation

- **Audience/problem:** operations teams repeating data entry and handovers across tools.
- **Solution:** mapped trigger/action workflow with named owners and human review at uncertain steps.
- **Deliverables:** workflow map, integration inventory, approval rules, scoped configured workflow, retry/error handling and operating guide.
- **Features:** n8n and human handoff are existing catalog scope. WhatsApp agents require platform/access confirmation; do not imply every product sends messages.
- **Process:** observe work → define permissions/triggers → configure → test duplicates/timeouts/handoff → release with owner review.
- **Relevant evidence:** no approved client automation case supplied; do not relabel UDrive as an automation outcome.
- **FAQs:** Can all steps run unattended? Depends on review rules. Can current tools connect? Inspect APIs/access. What if a tool fails? Agree retries/manual recovery.
- **CTA / form ID:** Discuss an automation workflow / `ai-automation`.

## 3. Custom Software Development

- **Audience/problem:** businesses whose core process cannot be represented reliably in disconnected tools.
- **Solution:** focused application releases based on users, records and operational constraints.
- **Deliverables:** agreed workflow/scope, data model, UI prototype, application increment, agreed integrations, test evidence and handover documentation.
- **Features:** operational dashboards, application workflows and scoped integrations. No blanket list of stacks as proven capability.
- **Process:** discover work → define acceptance → prototype → build increments → validate with users → handover/improve.
- **Relevant evidence:** UDrive customer/admin and Pharmexa operational captures show interface workflows. Confirm ownership/AXIROVA role before authorship or client-result claims.
- **FAQs:** Start with one workflow? Define the first useful release. Replace a spreadsheet? Map records and migration first. How is cost agreed? After scope, not decorative tier cards.
- **CTA / form ID:** Discuss your software project / `custom-software`.

## 4. SaaS Development

- **Audience/problem:** founders/product teams turning a repeated service into software for multiple organizations.
- **Solution:** scope an MVP with explicit tenancy, roles and lifecycle before platform expansion.
- **Deliverables:** discovery, tenant/role model, architecture proposal, prototype/scoped application, release plan and acceptance evidence.
- **Features:** multi-tenant architecture/release planning are catalog scope. Payments, SSO and marketplace integrations are optional scope, not verified shipped features.
- **Process:** validate task → bound MVP → design tenancy/access → implement → test isolation/recovery → launch/review.
- **Relevant evidence:** no approved SaaS client case or tenancy demonstration. Mohamina listing does not prove hosted availability.
- **FAQs:** Need all features for launch? Prioritize validated tasks. Payments included? Only by scope. How are organizations separated? Document and test architecture.
- **CTA / form ID:** Scope a SaaS product / `saas-product-development`.

## 5. ERP / CRM / POS Systems

- **Audience/problem:** teams with inconsistent sales, stock and management records.
- **Solution:** align records/workflow ownership with a scoped system or suitable product edition.
- **Deliverables:** process/data map, module scope, roles, migration/integration plan, implemented workflows and user acceptance checks.
- **Features:** sales/billing, inventory/reporting are existing scope; CRM pipelines/accounting integrations require confirmation. No tax certification or synchronization claim.
- **Process:** map records → define system of record → prototype daily tasks → configure/build → reconcile and validate → train/handover.
- **Relevant evidence:** Pharmexa POS/inventory/purchasing/reporting captures, not enterprise CRM implementation results.
- **FAQs:** Move existing records? Assess quality/mapping. Share branch data? Confirm edition/architecture. Meet local requirements? Scope and review; no blanket compliance promise.
- **CTA / form ID:** Discuss your business system / `erp-pos-systems`.

## 6. Web & Mobile Applications

- **Audience/problem:** businesses needing clearer customer/staff digital journeys.
- **Solution:** bilingual UI/UX, responsive web applications and separately scoped mobile applications where offered.
- **Deliverables:** task map, information architecture, EN/AR design system, responsive prototype, implementation and usability/acceptance review.
- **Features:** retain web design, UI/UX and conversion journeys. Distinguish responsive web from native iOS/Android; mobile technologies/store submission require confirmed scope.
- **Process:** task research → navigation/content → prototype both directions → build → test devices/accessibility → release.
- **Relevant evidence:** UDrive browser captures, not a native app; current bilingual website as an interface example without awards/outcome claims.
- **FAQs:** Arabic support? Design RTL/content together. Is an app necessary? Assess user task/deployment. Branding/content included? Define separately while preserving UI/UX offering.
- **CTA / form ID:** Plan your web or mobile application / `web-design-ui-ux`.

## 7. API & Backend Development

- **Audience/problem:** technology teams needing reliable application logic/data exchange.
- **Solution:** specified endpoints/integrations with validation, access boundaries and documented errors.
- **Deliverables:** API contract, data mapping, access design, endpoints/integration, contract checks and operational guide.
- **Features:** validation, retries/idempotency where required, webhooks and role-aware access by scope; no unverified scale/SLA.
- **Process:** inventory consumers/data → define contract/access → build → test invalid/retry/failure cases → deploy/handover.
- **Relevant evidence:** repository enquiry/marketing adapters show patterns; private records and admin data never become public proof assets.
- **FAQs:** Tool without API? Discovery determines options. Existing consumers? Plan versions/migration. Who owns credentials? Agree access/handover, never publish secrets.
- **CTA / form ID:** Discuss an API or integration / `api-backend-development`.

## 8. Quality Assurance & Software Testing

- **Audience/problem:** teams preparing release without consistent evidence for critical journeys.
- **Solution:** risk-based testing around agreed scope, environments and acceptance criteria.
- **Deliverables:** test plan, traceable scenarios, reproducible defect reports, retest summary and release-risk report; automation where useful/agreed.
- **Features:** proposed functional/regression, bilingual/responsive and API checks. Performance, security and accessibility audits require explicit scope; no penetration-testing/certification implication.
- **Process:** agree risks → map scenarios/data → execute/reproduce → report → retest → summarize residual risk.
- **Relevant evidence:** Phase A's 13 repository tests demonstrate internal checking, not an independent client QA engagement or comprehensive security assessment.
- **FAQs:** Test an existing system? Needs scoped access/environment. Does passing mean bug-free? Report coverage/remaining risk. Automate everything? Select stable valuable scenarios.
- **CTA / form ID:** Discuss testing scope / `quality-assurance-testing`.

## 9. Digital Transformation

- **Audience/problem:** owners prioritizing improvements before buying another system.
- **Solution:** retain consulting/process mapping and identify a practical roadmap/first workflow.
- **Deliverables:** current-state map, bottleneck analysis, prioritized roadmap, system boundaries and delivery milestones.
- **Features:** technology roadmap/implementation priorities are existing consulting scope; governance/change enablement require confirmation. No guaranteed savings.
- **Process:** interview/inventory → assess friction/data → compare options → prioritize → define first release/measurement → review.
- **Relevant evidence:** no approved transformation outcome case supplied. Methodology examples must be labelled, not presented as completed field-service projects.
- **FAQs:** Replace everything? Assess reuse. Implement roadmap? Separate agreed delivery scope. Measure improvement? Agree baseline/metric without invented percentages.
- **CTA / form ID:** Plan your next digital step / `digital-transformation`.

## Publication acceptance

Owner confirms actual offered scope, exclusions, terminology and evidence before publication. Phase C preview copy is annotated as proposed. Phase D must test every card route, preselection, bilingual completeness, legacy alias and marketing-specific route priority. No feature description should reuse unrelated Home process steps.
