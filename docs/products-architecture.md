# Phase B — product architecture and evidence register

Based on current catalog, supplied media and docs/pharmexa-media.md. “Captured” means visible in supplied material, not a running application test, ownership proof or release certification. No product availability is inferred from its name.

## Product evidence matrix

| Product / slug | Ownership status | Available screenshots | Evidence-supported capabilities | Publication readiness |
| --- | --- | --- | --- | --- |
| Pharmexa / `pharmexa` | AXIROVA role/rights to confirm; supplied media exists | Actual EN/AR overview/hero, POS, inventory, purchasing, reports | Captured bilingual pharmacy workflows; supplied guide describes separate Desktop/cloud editions | Strongest feature candidate after rights/current demo availability confirmation; no client outcomes |
| UDrive / `udrive` | AXIROVA role/rights to confirm | Actual storefront, booking, dashboard, vehicle management; screenshot presentation | Listings/details, booking-request form, vehicle/brand admin screens | Feature as software showcase/sample data; hosting/release/authorship unconfirmed |
| PharmaDesk / `pharmaxpsm` | Unconfirmed | Generated concept illustration | Inventory/branch/reporting are catalog descriptions, not verified workflows | Qualified secondary listing; request real captures/status |
| SolarERP / `solarerp` | Unconfirmed | Generated concept illustration | Scheduling/team/service-record catalog descriptions only | Review-required, no ERP release claim |
| Mohamina / `mohamina` | Unconfirmed; Smart Lawyer relationship unresolved | Generated concept illustration | Matter/document/team descriptions only | Review-required, no merged identity or hosted SaaS claim |
| AXIROVA Fleet / `axirova-fleet` | Unconfirmed despite name | Generated concept illustration | Location/trip/operations descriptions only | Review-required, no live-tracking/device claims |
| Axirova OS / `axirova-os` | Unconfirmed despite name | Generated concept illustration | Project/team/delivery descriptions only | Review-required, no integrated-platform claim |

Unknown ownership is a content dependency, not an accusation. Keep all seven routes. Hajn Al Khaleej, NexusERP, Flowrz and Ismet Chef are not added as products from a name/logo; obtain relationship, rights, status and workflow evidence first.

## Directory and detail model

Directory: clear product proposition → two evidence-backed feature cards → qualified secondary catalog → demo/sales assistance. Keep Services separate. Existing industry tags remain. Seven items do not require filters; if filters are added, use actual counts and no-result recovery.

Detail: breadcrumb → identity/status/audience/overview → real interface first → demonstrated workflow gallery → features linked to evidence → supported platforms/editions → questions/boundaries → demo and sales actions. Remove generic Discover/home-reframe blocks. Concept-backed pages state “Illustrative concept image; interface and availability to be confirmed”. Use “Ask about a demo” rather than immediate availability promises.

Proposed local fields: stable ID/slug, bilingual identity/overview/audience, evidence status, ownership approval reference, availability statement/review date, feature evidence references, media/captions/rights, platforms/editions, demo readiness and related service IDs. Evidence status and commercial release status are separate. Internal review notes are not public copy. These are frontend content fields, not API changes.

## Per-product specification

### Pharmexa

- **Identity/status/users:** pharmacy-management solution with captured interfaces; commercial/demo status and rights to confirm. Intended counter, stock/purchasing and management users, positioning subject to owner review.
- **Overview/features:** sales/POS, returns, inventory/expiry, purchasing and reporting in English/Arabic. Explain each captured task rather than reusing availability caveat under every feature.
- **Screenshots:** `images/products/pharmexa/overview-{en,ar}.jpg`, `hero-{en,ar}.jpg` and localized point-of-sale/inventory/purchases/reports PNGs. Default gallery POS; allow explicit full capture.
- **Platforms:** supplied guide describes separate local Desktop and cloud browser editions. OS/browser requirements, backups, offline behavior and hosting to confirm. No native mobile, automatic sync, WhatsApp/SMS or external AI claims.
- **Demonstrable workflows:** POS view → inventory → purchasing → reporting are shown; screenshots do not prove an end-to-end running transaction.
- **Actions:** localized `/request-demo?product=pharmexa` (“Request a Pharmexa demo”); `/contact?intent=lead&product=pharmexa` (“Contact sales”). Request is not instant access.

### UDrive

- **Identity/status/users:** car-rental software showcase; rental operators/customer booking users inferred from interfaces. Commercial deployment/country and AXIROVA role to confirm.
- **Overview/features:** listings, vehicle details, date request and administration. Booking request is not a paid/confirmed reservation or automated rental contract.
- **Screenshots:** `udrive/showcase.jpg`, `showcase-card.jpg`; storefront/booking/dashboard/vehicles originals and preview JPGs. Preserve original sample-data captions. Captured INR/contact examples are demo data, not UAE product prices.
- **Platforms:** browser interfaces shown; responsive/native app, hosting and integrations unconfirmed.
- **Demonstrable workflows:** browse cars → detail/request form; admin dashboard → vehicle/brand records. No operational completion claim from captures alone.
- **Actions:** `/request-demo?product=udrive`; `/contact?intent=lead&product=udrive`. Related work is the same software showcase, not an invented independent client engagement.

### PharmaDesk

- **Identity/status/users:** pharmacy catalog entry, concept-backed, release/ownership unconfirmed; retain displayed PharmaDesk and slug `pharmaxpsm`.
- **Overview/features:** inventory coordination, branch workflows and reporting are catalog scope to discuss, not verified functions.
- **Screenshots/platforms:** concept JPG only; no platform evidence. Do not reuse Pharmexa screenshots under this identity.
- **Demonstrable workflows:** none established; request inventory/branch/report captures and walkthrough.
- **Actions:** `/request-demo?product=pharmaxpsm` labelled “Ask about a PharmaDesk demo”, availability qualifier; `/contact?intent=lead&product=pharmaxpsm` for sales.

### SolarERP

- **Identity/status/users:** field-service ERP catalog entry for solar/field teams; release and ownership unconfirmed.
- **Overview/features:** scheduling, teams and service records are unverified descriptions.
- **Screenshots/platforms:** concept panels/tablet illustration, no application/platform evidence.
- **Demonstrable workflows:** none established; request scheduling/job/service-history captures before verified feature claims.
- **Actions:** `/request-demo?product=solarerp` (“Ask about a SolarERP demo”, qualifier); `/contact?intent=lead&product=solarerp`.

### Mohamina

- **Identity/status/users:** legal-tech entry for legal teams; commercial status, ownership and Smart Lawyer relationship unconfirmed.
- **Overview/features:** matters, document workflows and team coordination are catalog descriptions, no jurisdictional compliance claim.
- **Screenshots/platforms:** legal concept illustration only; catalog SaaS label does not prove hosting/tenancy.
- **Demonstrable workflows:** none established; request actual matter/document walkthroughs.
- **Actions:** `/request-demo?product=mohamina` (“Ask about a Mohamina demo”, qualifier); `/contact?intent=lead&product=mohamina`.

### AXIROVA Fleet

- **Identity/status/users:** fleet-tracking entry for fleet/logistics teams, release/ownership unconfirmed.
- **Overview/features:** location, trips and operations scope to discuss; no GPS accuracy, device compatibility or update-speed promise.
- **Screenshots/platforms:** generated map/vehicle illustration, no platform evidence.
- **Demonstrable workflows:** none established; request actual map/trip/device demonstrations with data display permission.
- **Actions:** `/request-demo?product=axirova-fleet` (“Ask about a fleet demo”, qualifier); `/contact?intent=lead&product=axirova-fleet`.

### Axirova OS

- **Identity/status/users:** agency operating-system catalog entry for project teams, release/ownership unconfirmed.
- **Overview/features:** projects/team/delivery coordination scope to discuss. No billing, HR, CRM or all-in-one integration claim.
- **Screenshots/platforms:** generated workspace illustration only; deployment/browser support unconfirmed.
- **Demonstrable workflows:** none established; request actual project/task/team screens and transitions.
- **Actions:** `/request-demo?product=axirova-os` (“Ask about an Axirova OS demo”, qualifier); `/contact?intent=lead&product=axirova-os`.

All action URLs prepend locale; source is allowlisted as described in UX strategy. No unknown product can be silently preselected. Keep existing backend demo contract.

## Media and mobile behavior

Contain evidence-critical captures; reserve dimensions/aspect ratios. Optimized previews serve cards/galleries, originals open only on request. UDrive storefront original (~7.71 MB) must not be a hero download. At 375 px an overview cannot make every UI cell readable: provide faithful labelled workflow previews plus full-image viewer. Never crop away data disclaimers or generate replacement product screens.

Pharmexa assets follow locale. UDrive remains the actual English interface with translated captions identifying its language; do not fabricate an Arabic application. Viewer has caption, close/Escape, focus containment/return and pan/zoom within viewer, no page overflow.

## Evidence required before stronger publication

Record owner/AXIROVA role and display rights; current release/demo availability; target audience; supported platform/edition; verified workflows; screenshot privacy/rights; integrations and approved support/commercial terms. Keep missing facts qualified. Do not change product slug to pharmadesk until separately approved with a one-hop redirect; retaining current slug is the proposed launch default.
