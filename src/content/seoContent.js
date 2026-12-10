// Search content for collection pages. Loaded with the collection page only, so it stays off the initial download.
// Keep every statement factual: no client results, statistics, certifications or availability promises.
const pair = (en, ar) => ({ en, ar });

// Concept-stage catalog entries: illustration only, no confirmed interface. Rendered with noindex and left out of the sitemap.
export const conceptProducts = ["solarerp", "axirova-fleet", "axirova-os"];

// Meta descriptions where the visible tagline is too short or too long for search results.
export const metaDescriptions = {
  "/industries": pair(
    "Software for pharmacies, car rental, legal, field services, logistics and retail in the UAE, built around how each team actually works.",
    "برمجيات للصيدليات وتأجير السيارات والقطاع القانوني والخدمات الميدانية واللوجستيات والتجزئة في الإمارات، مبنية حول طريقة عمل كل فريق.",
  ),
  "/contact": pair(
    "Contact AXIROVA in Dubai about custom software, AI automation or a product demo. Send an enquiry, email info@axirova.si or message us on WhatsApp.",
    "تواصل مع أكسيروفا في دبي بشأن البرمجيات المخصصة أو أتمتة الأعمال أو عرض توضيحي لمنتج. أرسل استفساراً أو راسلنا على info@axirova.si أو واتساب.",
  ),
  "/services/ai-solutions-integration": pair(
    "Add AI to an existing application or task: document extraction, assistants and classification, with human review and clear limits. Dubai, UAE.",
    "أضف الذكاء الاصطناعي إلى تطبيق أو مهمة قائمة: استخراج المستندات والمساعدات والتصنيف، مع مراجعة بشرية وحدود واضحة. دبي، الإمارات.",
  ),
  "/services/custom-software": pair(
    "Custom web and business software for UAE companies replacing spreadsheets and disconnected tools, in Arabic and English, delivered in focused releases.",
    "برمجيات أعمال وتطبيقات ويب مخصصة للشركات في الإمارات بدلاً من الجداول والأدوات المتفرقة، بالعربية والإنجليزية وعلى إصدارات مركزة.",
  ),
  "/services/saas-product-development": pair(
    "SaaS product development for founders: MVP scope, multi-tenant accounts, roles and billing boundaries, and a release plan your team can grow.",
    "تطوير منصات SaaS للمؤسسين: نطاق النسخة الأولى، والحسابات متعددة المستأجرين، والصلاحيات وحدود الفوترة، وخطة إصدارات قابلة للنمو.",
  ),
  "/services/erp-pos-systems": pair(
    "ERP, CRM and point-of-sale systems for UAE businesses: connect sales, stock, purchasing and reporting around one reliable source of records.",
    "أنظمة ERP وCRM ونقاط البيع للشركات في الإمارات: اربط المبيعات والمخزون والمشتريات والتقارير حول مصدر بيانات واحد موثوق.",
  ),
  "/services/web-design-ui-ux": pair(
    "Web and mobile application design and development with Arabic right-to-left and English interfaces, from user journeys to tested screens.",
    "تصميم وتطوير تطبيقات الويب والجوال بواجهات عربية من اليمين إلى اليسار وإنجليزية، من رحلة المستخدم إلى شاشات مختبرة.",
  ),
  "/services/api-backend-development": pair(
    "API and backend development: connect applications, payment and booking flows, and data with documented contracts, permissions and error handling.",
    "تطوير الواجهات البرمجية والأنظمة الخلفية: اربط التطبيقات ومسارات الحجز والدفع والبيانات بعقود موثقة وصلاحيات ومعالجة للأخطاء.",
  ),
  "/services/quality-assurance-testing": pair(
    "Software testing and QA before a release: critical user journeys, Arabic and English interfaces, regression checks and clear defect reports.",
    "اختبار البرمجيات وضمان الجودة قبل الإطلاق: رحلات المستخدم الأساسية، والواجهات العربية والإنجليزية، واختبارات الانحدار وتقارير أخطاء واضحة.",
  ),
  "/services/digital-transformation": pair(
    "Digital transformation for UAE SMEs: map current workflows, find the bottleneck and plan which system to change first, before buying more software.",
    "التحول الرقمي للشركات الصغيرة والمتوسطة في الإمارات: ارسم مسارات العمل الحالية وحدد العائق وخطط لأول نظام يجب تغييره قبل شراء برمجيات جديدة.",
  ),
  "/products/udrive": pair(
    "UDrive car rental system: customer car listings, vehicle details and booking requests, plus an administration workspace for vehicles and brands.",
    "يو درايف لتأجير السيارات: قائمة سيارات للعملاء وتفاصيل المركبات وطلبات الحجز، مع مساحة إدارة للمركبات والعلامات التجارية.",
  ),
  "/products/solarerp": pair(
    "SolarERP is a concept for field-service teams: job scheduling, field crews and service records. Concept stage; contact AXIROVA to discuss scope.",
    "سولار ERP فكرة لفرق الخدمات الميدانية: جدولة المهام والفرق الميدانية وسجلات الخدمة. في مرحلة الفكرة؛ تواصل مع أكسيروفا لمناقشة النطاق.",
  ),
  "/products/axirova-fleet": pair(
    "AXIROVA Fleet is a concept for GPS fleet tracking: vehicle location, trip visibility and fleet operations. Concept stage; ask about scope.",
    "أسطول أكسيروفا فكرة لتتبع الأساطيل عبر GPS: مواقع المركبات ورؤية الرحلات وعمليات الأسطول. في مرحلة الفكرة؛ استفسر عن النطاق.",
  ),
  "/products/axirova-os": pair(
    "Axirova OS is a concept for agencies: project workflows, team visibility and delivery coordination in one workspace. Concept stage; ask about scope.",
    "نظام أكسيروفا فكرة للوكالات: مسارات المشاريع ورؤية الفريق وتنسيق التسليم في مساحة واحدة. في مرحلة الفكرة؛ استفسر عن النطاق.",
  ),
  "/industries/pharmacy": pair(
    "Pharmacy software in Arabic and English: point of sale, medicine stock and expiry, purchasing and reports. See Pharmexa and PharmaDesk.",
    "برمجيات صيدليات بالعربية والإنجليزية: نقطة البيع ومخزون الأدوية وتواريخ الصلاحية والمشتريات والتقارير. تعرّف على فارمكسا وفارما ديسك.",
  ),
  "/industries/car-rental": pair(
    "Car rental software: vehicle listings, availability, booking requests, contracts and handovers, with a customer portal and admin workspace.",
    "برمجيات تأجير السيارات: قوائم المركبات والتوفر وطلبات الحجز والعقود والتسليم، مع بوابة للعملاء ومساحة عمل للإدارة.",
  ),
  "/industries/solar-field-services": pair(
    "Software for solar and field-service companies: plan jobs in the office, update work from site and keep service records in one place.",
    "برمجيات لشركات الطاقة الشمسية والخدمات الميدانية: خطط للمهام من المكتب وحدّث العمل من الموقع واحفظ سجلات الخدمة في مكان واحد.",
  ),
  "/industries/legal": pair(
    "Legal technology for UAE law firms and typing centres: case intake, document drafting and review workflows, in Arabic and English.",
    "تقنيات قانونية لمكاتب المحاماة ومراكز الطباعة في الإمارات: استقبال القضايا ومسارات صياغة المستندات ومراجعتها، بالعربية والإنجليزية.",
  ),
  "/industries/logistics-fleet": pair(
    "Software for logistics and fleet operators: vehicle location, trip records and dispatch decisions connected to the systems you already use.",
    "برمجيات لشركات اللوجستيات والأساطيل: مواقع المركبات وسجلات الرحلات وقرارات التوزيع مرتبطة بالأنظمة التي تستخدمها حالياً.",
  ),
  "/industries/retail": pair(
    "Retail software for UAE shops: point of sale, stock, purchasing and customer journeys connected, with Arabic and English interfaces.",
    "برمجيات تجزئة للمتاجر في الإمارات: نقطة البيع والمخزون والمشتريات ورحلة العميل مترابطة، بواجهات عربية وإنجليزية.",
  ),
  "/work/pharmadesk-workspace": pair(
    "PharmaDesk, a pharmacy desktop application installed locally: Arabic dashboard, point of sale, medicine catalog, stock and reports in screenshots.",
    "فارما ديسك تطبيق سطح مكتب للصيدليات يُثبّت محلياً: لوحة تحكم عربية ونقطة بيع وقائمة أدوية ومخزون وتقارير في لقطات فعلية.",
  ),
  "/work/smart-lawyer": pair(
    "Smart Lawyer, an Arabic AI legal assistant app built in Flutter with a RAG pipeline for document drafting. In development; iOS submitted for review.",
    "المحامي الذكي تطبيق مساعد قانوني عربي بالذكاء الاصطناعي مبني بـ Flutter ومسار RAG لصياغة المستندات. قيد التطوير وتم تقديم إصدار iOS للمراجعة.",
  ),
  "/work/parkme": pair(
    "ParkMe, a valet and car-services app: MVP complete and version 2 in development. AI fault diagnosis is planned for a later version.",
    "بارك مي تطبيق لصف السيارات وخدمات المركبات: اكتمل الإصدار الأول والإصدار الثاني قيد التطوير. تشخيص الأعطال بالذكاء الاصطناعي مخطط لاحقاً.",
  ),
};

// Industry pages: what the work involves, and where to go next on the site.
export const industryContent = {
  pharmacy: {
    intro: pair(
      "A pharmacy runs on accurate stock. Sales at the counter, expiry dates, supplier orders and returns all change the same records, often across more than one branch. Software helps when it keeps those records consistent and gives the manager reports they can trust.",
      "تعتمد الصيدلية على دقة المخزون. فالمبيعات وتواريخ الصلاحية وطلبات الموردين والمرتجعات تغيّر السجلات نفسها، وغالباً في أكثر من فرع. وتفيد البرمجيات عندما تحافظ على اتساق هذه السجلات وتمنح المدير تقارير يمكن الاعتماد عليها.",
    ),
    needs: [
      pair("Counter sales and returns that update stock immediately.", "مبيعات ومرتجعات عند نقطة البيع تحدّث المخزون فوراً."),
      pair("Medicine records with batch and expiry tracking.", "سجلات أدوية مع متابعة الدفعات وتواريخ الصلاحية."),
      pair("Purchasing, supplier records and management reports in Arabic and English.", "المشتريات وسجلات الموردين وتقارير الإدارة بالعربية والإنجليزية."),
    ],
    services: ["erp-pos-systems", "custom-software", "digital-transformation"],
    work: ["pharmacy-operations", "pharmadesk-workspace"],
  },
  "car-rental": {
    intro: pair(
      "Rental companies juggle availability, customer requests, contracts and vehicle condition at handover. When bookings arrive by phone and messaging apps, double bookings and missing details follow. A clear booking flow and an admin view of every vehicle reduce that.",
      "تتعامل شركات التأجير مع توفر المركبات وطلبات العملاء والعقود وحالة السيارة عند التسليم. وعندما تصل الحجوزات عبر الهاتف وتطبيقات المراسلة تتكرر الحجوزات وتضيع التفاصيل. ويقلل مسار حجز واضح ولوحة إدارة لكل مركبة من ذلك.",
    ),
    needs: [
      pair("A customer portal with car listings and booking requests.", "بوابة للعملاء بقائمة السيارات وطلبات الحجز."),
      pair("Vehicle, brand and availability management for staff.", "إدارة المركبات والعلامات والتوفر لفريق العمل."),
      pair("Contracts, deposits and handover records your team can check.", "عقود وتأمينات وسجلات تسليم يمكن لفريقك مراجعتها."),
    ],
    services: ["custom-software", "web-design-ui-ux", "api-backend-development"],
    work: ["rental-workspace", "parkme"],
  },
  "solar-field-services": {
    intro: pair(
      "Field-service teams split their day between the office and customer sites. Jobs are planned in one place, updated by phone from another, and service history ends up in spreadsheets. Connecting planning, field updates and records gives everyone the same picture.",
      "يتوزع يوم فرق الخدمات الميدانية بين المكتب ومواقع العملاء. تُخطط المهام في مكان وتُحدّث بالهاتف من مكان آخر، وينتهي سجل الخدمة في جداول متفرقة. وربط التخطيط والتحديثات الميدانية والسجلات يمنح الجميع الصورة نفسها.",
    ),
    needs: [
      pair("Job scheduling and crew assignment from the office.", "جدولة المهام وتوزيع الفرق من المكتب."),
      pair("Mobile-friendly job updates, photos and sign-off from site.", "تحديث المهام والصور والاعتماد من الموقع عبر الجوال."),
      pair("Service records and maintenance history per customer.", "سجلات الخدمة وتاريخ الصيانة لكل عميل."),
    ],
    services: ["custom-software", "digital-transformation", "ai-automation"],
    work: [],
  },
  legal: {
    intro: pair(
      "Law firms and typing centres handle a steady flow of client facts, documents and deadlines, mostly in Arabic. Guided intake, document templates and a clear review step save time without removing the lawyer's judgement.",
      "تتعامل مكاتب المحاماة ومراكز الطباعة مع تدفق مستمر من وقائع العملاء والمستندات والمواعيد، ومعظمها بالعربية. ويوفر استقبال البيانات الموجّه وقوالب المستندات وخطوة مراجعة واضحة الوقت دون الاستغناء عن تقدير المحامي.",
    ),
    needs: [
      pair("Guided case intake that collects facts and supporting documents.", "استقبال موجّه للقضايا يجمع الوقائع والمستندات المساندة."),
      pair("Document drafting and review workflows with human approval.", "مسارات لصياغة المستندات ومراجعتها بموافقة بشرية."),
      pair("Separate workspaces for individuals, typing centres, companies and firms.", "مساحات عمل منفصلة للأفراد ومراكز الطباعة والشركات ومكاتب المحاماة."),
    ],
    services: ["ai-solutions-integration", "saas-product-development", "web-design-ui-ux"],
    work: ["smart-lawyer"],
  },
  "logistics-fleet": {
    intro: pair(
      "Logistics and fleet teams make decisions from vehicle locations, trip records and driver updates that often live in separate tools. Bringing that information together, through integrations rather than another standalone system, makes dispatch and reporting easier.",
      "تتخذ فرق اللوجستيات والأساطيل قراراتها من مواقع المركبات وسجلات الرحلات وتحديثات السائقين الموزعة غالباً على أدوات منفصلة. وجمع هذه المعلومات عبر التكامل بدلاً من نظام مستقل جديد يسهّل التوزيع والتقارير.",
    ),
    needs: [
      pair("Vehicle location and trip records in one view.", "مواقع المركبات وسجلات الرحلات في واجهة واحدة."),
      pair("Integrations with tracking devices and existing systems.", "تكامل مع أجهزة التتبع والأنظمة القائمة."),
      pair("Automated alerts and reports with a person responsible for exceptions.", "تنبيهات وتقارير آلية مع مسؤول محدد عن الحالات الاستثنائية."),
    ],
    services: ["api-backend-development", "custom-software", "ai-automation"],
    work: [],
  },
  retail: {
    intro: pair(
      "Retailers need the till, the stock room and online channels to agree. When sales, purchasing and stock counts are recorded in different places, reorders and reports go wrong. A connected point-of-sale and inventory workflow keeps them aligned.",
      "يحتاج تجار التجزئة إلى توافق نقطة البيع والمخزن والقنوات الإلكترونية. وعندما تُسجل المبيعات والمشتريات والجرد في أماكن مختلفة تختل إعادة الطلب والتقارير. ويحافظ مسار مترابط لنقطة البيع والمخزون على هذا التوافق.",
    ),
    needs: [
      pair("Point of sale connected to live stock levels.", "نقطة بيع مرتبطة بمستويات المخزون الفعلية."),
      pair("Purchasing and supplier records with reorder visibility.", "المشتريات وسجلات الموردين مع رؤية لإعادة الطلب."),
      pair("Customer-facing websites and apps in Arabic and English.", "مواقع وتطبيقات للعملاء بالعربية والإنجليزية."),
    ],
    services: ["erp-pos-systems", "web-design-ui-ux", "ai-automation"],
    work: [],
  },
};

// Typical starting points per service: the kinds of requests a project begins from. Not client results.
export const serviceStarts = {
  "ai-solutions-integration": [
    pair("Extract fields from invoices, forms or contracts for a person to check.", "استخراج الحقول من الفواتير أو النماذج أو العقود ليراجعها شخص مختص."),
    pair("Add an assistant that answers from your own documents, with limits on what it can do.", "إضافة مساعد يجيب من مستنداتك الخاصة مع حدود لما يمكنه فعله."),
    pair("Classify incoming requests and route them to the right team.", "تصنيف الطلبات الواردة وتوجيهها إلى الفريق المناسب."),
  ],
  "custom-software": [
    pair("Replace a set of shared spreadsheets with one application.", "استبدال مجموعة جداول مشتركة بتطبيق واحد."),
    pair("Build an internal tool for approvals, bookings or job tracking.", "بناء أداة داخلية للموافقات أو الحجوزات أو متابعة المهام."),
    pair("Add an Arabic interface to a workflow your team already runs in English.", "إضافة واجهة عربية لمسار عمل يديره فريقك بالإنجليزية."),
  ],
  "saas-product-development": [
    pair("Turn a validated idea into a first release for paying customers.", "تحويل فكرة مُختبرة إلى إصدار أول لعملاء يدفعون."),
    pair("Rebuild a single-client system so it can serve many organizations.", "إعادة بناء نظام لعميل واحد ليخدم عدة مؤسسات."),
    pair("Plan roles, subscriptions and account boundaries before scaling.", "تخطيط الصلاحيات والاشتراكات وحدود الحسابات قبل التوسع."),
  ],
  "erp-pos-systems": [
    pair("Connect point-of-sale sales to stock and purchasing.", "ربط مبيعات نقطة البيع بالمخزون والمشتريات."),
    pair("Move from spreadsheets to one record of stock across branches.", "الانتقال من الجداول إلى سجل مخزون واحد لجميع الفروع."),
    pair("Build management reports from data the team already enters.", "إعداد تقارير إدارية من البيانات التي يدخلها الفريق حالياً."),
  ],
  "web-design-ui-ux": [
    pair("Design a bilingual customer app with right-to-left Arabic screens.", "تصميم تطبيق للعملاء باللغتين مع شاشات عربية من اليمين إلى اليسار."),
    pair("Improve a booking or enquiry journey that loses users.", "تحسين مسار حجز أو استفسار يفقد المستخدمين."),
    pair("Turn an approved design into a working web or mobile release.", "تحويل تصميم معتمد إلى إصدار ويب أو جوال يعمل."),
  ],
  "api-backend-development": [
    pair("Connect a website or app to booking, payment or messaging services.", "ربط موقع أو تطبيق بخدمات الحجز أو الدفع أو المراسلة."),
    pair("Build an API so a mobile app and admin dashboard share the same data.", "بناء واجهة برمجية ليشارك تطبيق الجوال ولوحة الإدارة البيانات نفسها."),
    pair("Document and secure an existing backend before adding features.", "توثيق نظام خلفي قائم وتأمينه قبل إضافة الميزات."),
  ],
  "quality-assurance-testing": [
    pair("Test the critical journeys before a launch or app store submission.", "اختبار الرحلات الأساسية قبل الإطلاق أو التقديم لمتجر التطبيقات."),
    pair("Check Arabic and English screens for layout and translation problems.", "فحص الشاشات العربية والإنجليزية بحثاً عن مشكلات التخطيط والترجمة."),
    pair("Set up regression checks for a system that changes often.", "إعداد اختبارات انحدار لنظام يتغير باستمرار."),
  ],
  "digital-transformation": [
    pair("Map how an order, request or job moves through the business today.", "رسم مسار الطلب أو المهمة داخل الشركة حالياً."),
    pair("Decide which tool to replace or connect first.", "تحديد الأداة التي يجب استبدالها أو ربطها أولاً."),
    pair("Plan a staged roadmap with a budget for each step.", "وضع خارطة مرحلية بميزانية لكل خطوة."),
  ],
};

// Related pages for internal links. Only published pages are linked.
export const related = {
  services: {
    "ai-solutions-integration": { industries: ["legal"], products: ["mohamina"], work: ["smart-lawyer", "baytak"] },
    "custom-software": { industries: ["pharmacy", "car-rental", "solar-field-services", "logistics-fleet"], products: ["pharmexa", "udrive"], work: ["pharmacy-operations", "rental-workspace"] },
    "saas-product-development": { industries: ["legal"], products: ["mohamina", "pharmexa"], work: ["smart-lawyer"] },
    "erp-pos-systems": { industries: ["pharmacy", "retail"], products: ["pharmexa", "pharmadesk"], work: ["pharmacy-operations", "pharmadesk-workspace"] },
    "web-design-ui-ux": { industries: ["car-rental", "legal", "retail"], products: ["udrive", "mohamina"], work: ["rental-workspace", "smart-lawyer", "hush-uae"] },
    "api-backend-development": { industries: ["car-rental", "logistics-fleet"], products: ["udrive"], work: ["rental-workspace", "hajn-al-khaleej"] },
    "quality-assurance-testing": { industries: ["pharmacy", "legal"], products: ["pharmexa"], work: ["pharmacy-operations"] },
    "digital-transformation": { industries: ["pharmacy", "solar-field-services", "retail"], products: ["pharmexa"], work: ["pharmacy-operations"] },
  },
  products: {
    pharmexa: { industries: ["pharmacy"], services: ["erp-pos-systems", "custom-software"], work: ["pharmacy-operations"] },
    pharmadesk: { industries: ["pharmacy"], services: ["erp-pos-systems", "custom-software"], work: ["pharmadesk-workspace"] },
    udrive: { industries: ["car-rental"], services: ["custom-software", "api-backend-development", "web-design-ui-ux"], work: ["rental-workspace"] },
    mohamina: { industries: ["legal"], services: ["saas-product-development", "ai-solutions-integration"], work: ["smart-lawyer"] },
    solarerp: { industries: ["solar-field-services"], services: ["custom-software", "digital-transformation"], work: [] },
    "axirova-fleet": { industries: ["logistics-fleet"], services: ["api-backend-development", "custom-software"], work: [] },
    "axirova-os": { industries: [], services: ["custom-software", "saas-product-development"], work: [] },
  },
  work: {
    "pharmadesk-workspace": { industries: ["pharmacy"], services: ["erp-pos-systems", "custom-software"] },
    "pharmacy-operations": { industries: ["pharmacy"], services: ["erp-pos-systems", "custom-software"] },
    "rental-workspace": { industries: ["car-rental"], services: ["custom-software", "api-backend-development"] },
    "smart-lawyer": { industries: ["legal"], services: ["ai-solutions-integration", "web-design-ui-ux"] },
    "hajn-al-khaleej": { industries: [], services: ["web-design-ui-ux", "api-backend-development"] },
    baytak: { industries: [], services: ["ai-solutions-integration", "web-design-ui-ux"] },
    parkme: { industries: ["car-rental"], services: ["web-design-ui-ux", "api-backend-development"] },
    souqview: { industries: [], services: ["ai-solutions-integration", "web-design-ui-ux"] },
    "hush-uae": { industries: [], services: ["web-design-ui-ux"] },
  },
};

export const relatedLabels = {
  industries: pair("Industries", "القطاعات"),
  services: pair("Related services", "خدمات ذات صلة"),
  products: pair("Related products", "منتجات ذات صلة"),
  work: pair("Related work", "أعمال ذات صلة"),
  explore: pair("Explore related pages", "صفحات ذات صلة"),
  needs: pair("What the software needs to handle", "ما يجب أن تتعامل معه البرمجيات"),
  starts: pair("Common starting points", "نقاط بداية شائعة"),
  startsSub: pair("Typical requests this service begins from. Scope is agreed after discovery.", "طلبات نموذجية تبدأ منها هذه الخدمة. يُتفق على النطاق بعد مرحلة الاكتشاف."),
  pricing: pair("How pricing works", "كيف يُحدد السعر"),
};
