# AXIROVA — PR #3 SEO content remediation

Date: 10 December 2026. Branch `feat/multipage-conversion`, starting from `1d4eba7`. **Local only: not committed, not pushed, not merged, not deployed.** No DNS, Netlify settings or environment variables were changed. The legal draft notice is unchanged.

Baseline: `POST-DEPLOYMENT-SEO-VERIFICATION.md` (release candidate score 72/100).

## 1. Audit findings

### 104 generated pages versus 82 (now 74) sitemap URLs

Every route is rendered in English and Arabic, so 104 pages = 52 routes × 2. The sitemap lists only indexable routes.

| Group | Before (routes) | After (routes) | In sitemap | Why |
|---|---|---|---|---|
| Indexable | 41 | 37 | yes | Public pages with real content |
| Excluded, rendered with `noindex` | 6 | 7 | no | Quote form, marketing admin, calculator, demo request, privacy and terms (legal drafts), and now `/insights` |
| Drafts, rendered with `noindex` | 4 | 7 | no | `/work/field-service` and three insight drafts; now also the concept products SolarERP, AXIROVA Fleet, Axirova OS |
| 404 page | 1 | 1 | no | Served with HTTP 404 |
| **Rendered** | **52 × 2 = 104** | **52 × 2 = 104** | | |
| **Sitemap URLs** | **82** | **74** | | 37 × 2 |

Redirect pages are extra files outside the 104: before 4 × 2 = 8, now 5 × 2 = 10 (the new one is `/products/pharmaxpsm` → `/products/pharmadesk`). All exclusions are intentional; none of the excluded routes were in the sitemap before or after.

### Placeholder and weak content found

| Page(s) | Issue | Indexed before | Action |
|---|---|---|---|
| 6 mobile project pages (`/work/smart-lawyer`, `hajn-al-khaleej`, `baytak`, `parkme`, `souqview`, `hush-uae`) | "Project overview. Screenshots will be added as approved assets become available." | yes | Sentence removed (EN and AR) |
| 3 software showcases (`/work/pharmadesk-workspace`, `pharmacy-operations`, `rental-workspace`) | Section "What remains to confirm" listing internal evidence gaps | yes | Replaced by "About this showcase": states it is a showcase with demo data, not a client case study |
| `/products/solarerp`, `/axirova-fleet`, `/axirova-os` | "Product capabilities and availability will be confirmed in your demo" repeated three times; internal note "require confirmation"; 109–112 words | yes | Repeated text removed; status reworded for visitors; pages set to `noindex` and removed from sitemap and llms.txt until an interface is confirmed |
| `/insights` | "Editorial placeholders awaiting review"; every article is a draft | yes | Intro reworded; page set to `noindex` and removed from sitemap |
| `/work` | Collapsed "drafts" box with "TODO: add approved client context…" | yes | Draft box no longer shown on `/work` |
| `/calculator` | "Placeholder logic based on scope and integrations…" | no (linked publicly) | Reworded: "A guide based on scope and integrations, not a quote or delivery timeline." |
| `/request-demo` | "Booking calendar placeholder — scheduling link pending." | no (linked publicly) | Reworded: "We will reply to arrange a demo time." |
| 6 industry pages | 61–111 words; a tagline and product cards only | yes | Added context paragraph, three needs, related services and work |
| 8 service pages | 270–320 words; little on what a project starts from; few onward links | yes | Added "Common starting points", a pricing link and related industries/products/work |
| 44 pages | Meta description outside 70–165 characters | yes | Rewritten (section 4) |

No duplicate sections were found. Remaining placeholder text, all on `noindex` pages that are not in the sitemap: the three insight drafts ("Editorial draft · placeholder content") and `/work/field-service` ("TODO…"); both are honest draft labels and are not linked from indexed pages except `/insights` (itself `noindex`).

### Service, product, industry and case-study review

- **Services:** factual and careful; now include starting points and links. The "Scope boundaries" and "Evidence & context" blocks still read like internal caveats (e.g. "They do not establish an enterprise CRM deployment"); consider owner rewrite.
- **Products:** Pharmexa, PharmaDesk, UDrive and Mohamina are clearly labelled as real interface captures with demo data. Concept entries are now hidden from search.
- **Industries:** now describe the operational problem and link to services and showcases. They describe needs, not delivered features.
- **Case studies (`/work`):** mobile project pages remain thin (92–129 words) because no approved detail exists. They need owner-supplied problem, role, scope and screenshots.

## 2. Changes

| Area | Change |
|---|---|
| Meta descriptions | 44 rewritten in a new `metaDescriptions` map; visible taglines unchanged |
| Industry pages | Intro, "What the software needs to handle", related services and work (EN/AR) |
| Service pages | "Common starting points" (3 per service, EN/AR), link to pricing, related links |
| Internal links | "Explore related pages" block on every service, product, industry and work page |
| PharmaDesk URL | Slug `pharmaxpsm` → `pharmadesk`; 301 for `/products/pharmaxpsm` and `/ar/products/pharmaxpsm` in `netlify.toml`, plus redirect pages in the build; assistant alias kept |
| Indexing | Concept products and `/insights` set to `noindex`, removed from sitemap; concept products removed from llms.txt |
| Placeholders | Removed or reworded as listed above |
| Sitemap `lastmod` | **Not added.** Pages are generated from shared files (`catalog.js`, `serviceDetails.js`), so there is no truthful per-page modification date; using the build date would signal false freshness |

### Modified files (uncommitted)

Modified: `src/pages/Collection.jsx`, `src/pages/ContactPage.jsx`, `src/pages/RedesignedHome.jsx`, `src/content/catalog.js`, `src/content/en.js`, `src/content/ar.js`, `src/styles/site.css`, `scripts/search-routes.js`, `scripts/generate-seo.js`, `api/assistant-knowledge.js`, `netlify.toml`, `public/sitemap.xml`, `public/llms.txt` (both regenerated), `tests/render.test.js`.

New: `src/content/seoContent.js`, `docs/ai-search-optimization/SEO-CONTENT-REMEDIATION.md`.

Untouched and excluded: the accountant CV, `DEPLOYMENT-INVESTIGATION.md`, `POST-DEPLOYMENT-SEO-VERIFICATION.md` (untracked, from the previous task), Google Apps Script integration, legal pages.

## 3. Pages requiring owner confirmation

| Page | What to confirm |
|---|---|
| `/work/smart-lawyer` | Client relationship, AXIROVA's role, "Claude API" and "iOS submitted for review" still current, permission to publish |
| `/work/hajn-al-khaleej` | Client relationship and the "CTO leadership" role statement; permission to publish |
| `/work/baytak`, `/work/parkme`, `/work/souqview`, `/work/hush-uae` | Client or own project, current stage, technology, permission to publish; approved screenshots would turn these into useful pages |
| `/products/mohamina` | Relationship between Mohamina, Smart Lawyer and mohamina.ae |
| `/products/pharmexa` | Desktop and cloud editions both available |
| `/products/solarerp`, `/axirova-fleet`, `/axirova-os` | Real status; whether to keep, publish with real screenshots, or remove. Axirova OS is mapped to the Retail industry in existing data, which looks wrong |
| 6 industry pages | New "needs" lists describe what software in that sector must handle (e.g. car-rental contracts and deposits, field photos and sign-off). Confirm the wording does not suggest features AXIROVA has not built |
| 8 service pages | New "Common starting points" (e.g. payment integration, app store submission testing). Confirm AXIROVA offers each |
| `/insights` | Approve and publish at least one article before making the page indexable again |
| All pages (Organization data) | Registered legal name, licence and street address |

## 4. Before/after meta descriptions

All 44 now fall within 112–151 characters.

| Page | Before (chars) | Before | After (chars) | After |
|---|---|---|---|---|
| `/industries` | 63 | Technology that understands the context behind your operations. | 135 | Software for pharmacies, car rental, legal, field services, logistics and retail in the UAE, built around how each team actually works. |
| `/ar/industries` | 31 | تقنية تفهم السياق وراء عملياتك. | 132 | برمجيات للصيدليات وتأجير السيارات والقطاع القانوني والخدمات الميدانية واللوجستيات والتجزئة في الإمارات، مبنية حول طريقة عمل كل فريق. |
| `/contact` | 68 | Bring the operational challenge. We’ll help you shape the next step. | 146 | Contact AXIROVA in Dubai about custom software, AI automation or a product demo. Send an enquiry, email info@axirova.si or message us on WhatsApp. |
| `/ar/contact` | 52 | أحضر تحدي العمليات وسنساعدك في تحديد الخطوة التالية. | 141 | تواصل مع أكسيروفا في دبي بشأن البرمجيات المخصصة أو أتمتة الأعمال أو عرض توضيحي لمنتج. أرسل استفساراً أو راسلنا على info@axirova.si أو واتساب. |
| `/services/ai-solutions-integration` | 52 | Put intelligence to work. Keep the boundaries clear. | 142 | Add AI to an existing application or task: document extraction, assistants and classification, with human review and clear limits. Dubai, UAE. |
| `/ar/services/ai-solutions-integration` | 37 | وظّف الذكاء الاصطناعي، مع حدود واضحة. | 128 | أضف الذكاء الاصطناعي إلى تطبيق أو مهمة قائمة: استخراج المستندات والمساعدات والتصنيف، مع مراجعة بشرية وحدود واضحة. دبي، الإمارات. |
| `/services/custom-software` | 40 | Your workflow. A system built around it. | 151 | Custom web and business software for UAE companies replacing spreadsheets and disconnected tools, in Arabic and English, delivered in focused releases. |
| `/ar/services/custom-software` | 29 | طريقة عملك. ونظام ينطلق منها. | 129 | برمجيات أعمال وتطبيقات ويب مخصصة للشركات في الإمارات بدلاً من الجداول والأدوات المتفرقة، بالعربية والإنجليزية وعلى إصدارات مركزة. |
| `/services/saas-product-development` | 38 | A focused idea. A considered platform. | 141 | SaaS product development for founders: MVP scope, multi-tenant accounts, roles and billing boundaries, and a release plan your team can grow. |
| `/ar/services/saas-product-development` | 25 | فكرة محددة. ومنصة مدروسة. | 127 | تطوير منصات SaaS للمؤسسين: نطاق النسخة الأولى، والحسابات متعددة المستأجرين، والصلاحيات وحدود الفوترة، وخطة إصدارات قابلة للنمو. |
| `/services/erp-pos-systems` | 33 | Bring daily operations into view. | 140 | ERP, CRM and point-of-sale systems for UAE businesses: connect sales, stock, purchasing and reporting around one reliable source of records. |
| `/ar/services/erp-pos-systems` | 27 | رؤية أوضح للعمليات اليومية. | 119 | أنظمة ERP وCRM ونقاط البيع للشركات في الإمارات: اربط المبيعات والمخزون والمشتريات والتقارير حول مصدر بيانات واحد موثوق. |
| `/services/web-design-ui-ux` | 36 | Useful journeys. In both directions. | 137 | Web and mobile application design and development with Arabic right-to-left and English interfaces, from user journeys to tested screens. |
| `/ar/services/web-design-ui-ux` | 30 | رحلات استخدام مفيدة، باللغتين. | 115 | تصميم وتطوير تطبيقات الويب والجوال بواجهات عربية من اليمين إلى اليسار وإنجليزية، من رحلة المستخدم إلى شاشات مختبرة. |
| `/services/api-backend-development` | 37 | Connect systems with clear contracts. | 145 | API and backend development: connect applications, payment and booking flows, and data with documented contracts, permissions and error handling. |
| `/ar/services/api-backend-development` | 31 | اربط الأنظمة بعقود تقنية واضحة. | 125 | تطوير الواجهات البرمجية والأنظمة الخلفية: اربط التطبيقات ومسارات الحجز والدفع والبيانات بعقود موثقة وصلاحيات ومعالجة للأخطاء. |
| `/services/quality-assurance-testing` | 42 | Know what works. See what needs attention. | 140 | Software testing and QA before a release: critical user journeys, Arabic and English interfaces, regression checks and clear defect reports. |
| `/ar/services/quality-assurance-testing` | 35 | اعرف ما يعمل، وما يحتاج إلى مراجعة. | 138 | اختبار البرمجيات وضمان الجودة قبل الإطلاق: رحلات المستخدم الأساسية، والواجهات العربية والإنجليزية، واختبارات الانحدار وتقارير أخطاء واضحة. |
| `/services/digital-transformation` | 39 | Find the bottleneck. Map the next step. | 147 | Digital transformation for UAE SMEs: map current workflows, find the bottleneck and plan which system to change first, before buying more software. |
| `/ar/services/digital-transformation` | 33 | حدد العائق. وارسم الخطوة التالية. | 140 | التحول الرقمي للشركات الصغيرة والمتوسطة في الإمارات: ارسم مسارات العمل الحالية وحدد العائق وخطط لأول نظام يجب تغييره قبل شراء برمجيات جديدة. |
| `/ar/products/udrive` | 64 | قائمة السيارات وتفاصيل المركبات وطلبات الحجز ومساحة عمل للإدارة. | 121 | يو درايف لتأجير السيارات: قائمة سيارات للعملاء وتفاصيل المركبات وطلبات الحجز، مع مساحة إدارة للمركبات والعلامات التجارية. |
| `/products/solarerp` | 17 | Field-service ERP | 144 (page now noindex) | SolarERP is a concept for field-service teams: job scheduling, field crews and service records. Concept stage; contact AXIROVA to discuss scope. |
| `/ar/products/solarerp` | 29 | تخطيط موارد الخدمات الميدانية | 134 (page now noindex) | سولار ERP فكرة لفرق الخدمات الميدانية: جدولة المهام والفرق الميدانية وسجلات الخدمة. في مرحلة الفكرة؛ تواصل مع أكسيروفا لمناقشة النطاق. |
| `/products/axirova-fleet` | 18 | GPS fleet tracking | 138 (page now noindex) | AXIROVA Fleet is a concept for GPS fleet tracking: vehicle location, trip visibility and fleet operations. Concept stage; ask about scope. |
| `/ar/products/axirova-fleet` | 20 | تتبع الأسطول عبر GPS | 124 (page now noindex) | أسطول أكسيروفا فكرة لتتبع الأساطيل عبر GPS: مواقع المركبات ورؤية الرحلات وعمليات الأسطول. في مرحلة الفكرة؛ استفسر عن النطاق. |
| `/products/axirova-os` | 23 | Agency operating system | 148 (page now noindex) | Axirova OS is a concept for agencies: project workflows, team visibility and delivery coordination in one workspace. Concept stage; ask about scope. |
| `/ar/products/axirova-os` | 19 | نظام تشغيل الوكالات | 123 (page now noindex) | نظام أكسيروفا فكرة للوكالات: مسارات المشاريع ورؤية الفريق وتنسيق التسليم في مساحة واحدة. في مرحلة الفكرة؛ استفسر عن النطاق. |
| `/industries/pharmacy` | 53 | Connect the counter, stock room, and management team. | 135 | Pharmacy software in Arabic and English: point of sale, medicine stock and expiry, purchasing and reports. See Pharmexa and PharmaDesk. |
| `/ar/industries/pharmacy` | 39 | اربط نقطة البيع والمخزون وفريق الإدارة. | 133 | برمجيات صيدليات بالعربية والإنجليزية: نقطة البيع ومخزون الأدوية وتواريخ الصلاحية والمشتريات والتقارير. تعرّف على فارمكسا وفارما ديسك. |
| `/industries/car-rental` | 54 | Manage availability, contracts, and vehicle handovers. | 139 | Car rental software: vehicle listings, availability, booking requests, contracts and handovers, with a customer portal and admin workspace. |
| `/ar/industries/car-rental` | 35 | نظم التوفر والعقود وتسليم المركبات. | 114 | برمجيات تأجير السيارات: قوائم المركبات والتوفر وطلبات الحجز والعقود والتسليم، مع بوابة للعملاء ومساحة عمل للإدارة. |
| `/industries/solar-field-services` | 47 | Connect office planning with work in the field. | 133 | Software for solar and field-service companies: plan jobs in the office, update work from site and keep service records in one place. |
| `/ar/industries/solar-field-services` | 34 | اربط تخطيط المكتب بالعمل الميداني. | 125 | برمجيات لشركات الطاقة الشمسية والخدمات الميدانية: خطط للمهام من المكتب وحدّث العمل من الموقع واحفظ سجلات الخدمة في مكان واحد. |
| `/industries/legal` | 55 | Organize matters, documents, and team responsibilities. | 130 | Legal technology for UAE law firms and typing centres: case intake, document drafting and review workflows, in Arabic and English. |
| `/ar/industries/legal` | 40 | نظم الملفات والمستندات ومسؤوليات الفريق. | 131 | تقنيات قانونية لمكاتب المحاماة ومراكز الطباعة في الإمارات: استقبال القضايا ومسارات صياغة المستندات ومراجعتها، بالعربية والإنجليزية. |
| `/industries/logistics-fleet` | 59 | Bring vehicle movements and operational decisions together. | 139 | Software for logistics and fleet operators: vehicle location, trip records and dispatch decisions connected to the systems you already use. |
| `/ar/industries/logistics-fleet` | 35 | اجمع حركة المركبات وقرارات التشغيل. | 120 | برمجيات لشركات اللوجستيات والأساطيل: مواقع المركبات وسجلات الرحلات وقرارات التوزيع مرتبطة بالأنظمة التي تستخدمها حالياً. |
| `/industries/retail` | 51 | Keep sales, stock, and customer journeys connected. | 132 | Retail software for UAE shops: point of sale, stock, purchasing and customer journeys connected, with Arabic and English interfaces. |
| `/ar/industries/retail` | 36 | اربط المبيعات والمخزون ورحلة العميل. | 112 | برمجيات تجزئة للمتاجر في الإمارات: نقطة البيع والمخزون والمشتريات ورحلة العميل مترابطة، بواجهات عربية وإنجليزية. |
| `/work/pharmadesk-workspace` | 189 | A locally installed desktop application running on localhost. Explore its Arabic dashboard, point of sale, medicine catalog, inventory and reports through actual screenshots with demo data. | 146 | PharmaDesk, a pharmacy desktop application installed locally: Arabic dashboard, point of sale, medicine catalog, stock and reports in screenshots. |
| `/work/smart-lawyer` | 236 | An Arabic AI legal assistant built in Flutter, using a custom RAG pipeline and Claude API for legal document drafting. The current work includes a UI redesign and Sira, a guided case assistant. The iOS app has been submitted for review. | 148 | Smart Lawyer, an Arabic AI legal assistant app built in Flutter with a RAG pipeline for document drafting. In development; iOS submitted for review. |
| `/ar/work/smart-lawyer` | 211 | مساعد قانوني عربي بالذكاء الاصطناعي، مبني بـ Flutter مع مسار RAG مخصص وواجهة Claude لصياغة المستندات القانونية. يشمل العمل الحالي تحديث الواجهة وإضافة سِيرا لتوجيه المستخدم في قضيته. تم تقديم إصدار iOS للمراجعة. | 141 | المحامي الذكي تطبيق مساعد قانوني عربي بالذكاء الاصطناعي مبني بـ Flutter ومسار RAG لصياغة المستندات. قيد التطوير وتم تقديم إصدار iOS للمراجعة. |
| `/work/parkme` | 171 | A valet and car-services app with a completed MVP and V2 in development. AI-assisted mechanical fault diagnosis is planned for V3, rather than part of the current release. | 131 | ParkMe, a valet and car-services app: MVP complete and version 2 in development. AI fault diagnosis is planned for a later version. |
| `/ar/work/parkme` | 167 | تطبيق لخدمات صف السيارات وخدمات المركبات، مع اكتمال MVP وتطوير الإصدار الثاني. تشخيص الأعطال الميكانيكية بالذكاء الاصطناعي مخطط للإصدار الثالث وليس ضمن الإصدار الحالي. | 137 | بارك مي تطبيق لصف السيارات وخدمات المركبات: اكتمل الإصدار الأول والإصدار الثاني قيد التطوير. تشخيص الأعطال بالذكاء الاصطناعي مخطط لاحقاً. |

## 5. Validation (fresh copy `.local/seo-remediation-20261210`)

| Check | Result |
|---|---|
| `npm test` | 16 tests, 16 pass, 0 fail |
| `eslint .` | 0 problems |
| `npm run build` | exit 0; 104 routes pre-rendered (114 HTML files incl. 10 redirect pages) |
| `npm run test:seo` | exit 0; 104 JSON-LD graphs valid; 5,108 internal links resolve; FAQ questions and answers visible on page; no ratings/reviews in markup; robots and llms.txt checks pass |
| Sitemap | 74 URLs (37 EN, 37 AR), 222 hreflang annotations; repository `public/sitemap.xml` identical to the build |
| All 74 sitemap pages over HTTP (local server) | 200, self-canonical on `https://axirova.si`, `index, follow`, one H1, correct lang, x-default hreflang, no duplicate titles or descriptions, 0 problems |
| Meta descriptions | 0 of 74 outside 70–165 characters (was 44 of 82) |
| Placeholder scan of all 104 rendered pages | 0 on indexed pages |
| 404 / noindex | Unknown URL 404 + `noindex`; concept products, `/insights`, drafts, legal drafts, quote and admin `noindex` |
| `/products/pharmaxpsm` | Redirect page to `/products/pharmadesk` locally; Netlify 301 rule added (verify on the preview after push) |
| JavaScript budget | 109,771 bytes gzip of 110,000 (was 109,809) |
| Arabic rendering | `/ar/industries/pharmacy` checked in the browser: right to left, new sections and links correct |

## 6. Updated score

Same five categories, weights and method as the original report; release candidate only (production is still the old upload).

| Category | Weight | Before | After | Reason |
|---|---|---|---|---|
| Crawlability and indexation | 30 | 27 | 28 | Thin concept pages and empty insights out of the index; PharmaDesk URL fixed with 301. Still open: `axirova.netlify.app` duplicate host, two-step `www` redirect (hosting settings) |
| On-page metadata | 15 | 11 | 14 | All descriptions in range and page-specific; correct product URL |
| Structured data and entity | 15 | 13 | 13 | Unchanged; Service and WebPage descriptions now use the improved text. Legal identity still incomplete |
| Content quality and intent | 25 | 11 | 15 | No placeholder text on indexed pages; industry pages roughly doubled; service starting points; related links. Mobile case studies still thin; no published articles; no verified client evidence |
| AEO/GEO readiness | 15 | 10 | 11 | llms.txt lists only real products; more answerable, specific text. No published Q&A content beyond FAQs |
| **Total** | **100** | **72** | **81** | |

## 7. Remaining release blockers

1. **Owner approval** of this content and the confirmations in section 3.
2. **Legal approval and UAE legal review** of the privacy notice and terms (draft notice still shown).
3. **Commit and push** of these changes (awaiting approval), then check the PharmaDesk 301 and the new pages on the Netlify preview.
4. **Marketing quotes service** still reports it is not accepting requests on the live site.
5. **After merge:** confirm production is built from Git, and redirect `axirova.netlify.app` to `axirova.si` (Netlify setting; needs approval).
6. **JavaScript headroom:** 229 bytes left in the 110 kB budget.
