import { serviceDetails } from "./serviceDetails.js";
const pair = (en, ar) => ({ en, ar });
const legacyServices = [
  [
    "custom-software",
    "Custom software",
    "البرمجيات المخصصة",
    "Build",
    "Replace disconnected tools with software shaped around your operations.",
    "استبدل الأدوات المتفرقة ببرمجيات مصممة حول عملياتك.",
    ["Web & mobile applications", "API integrations", "Operational dashboards"],
    ["تطبيقات الويب والجوال", "تكامل واجهات البرمجة", "لوحات العمليات"],
  ],
  [
    "web-design-ui-ux",
    "Web design & UI/UX",
    "تصميم الويب وتجربة المستخدم",
    "Build",
    "Make your first impression clear, useful, and easy to act on.",
    "اجعل انطباعك الأول واضحاً ومفيداً وسهل التفاعل.",
    ["Bilingual websites", "Design systems", "Conversion journeys"],
    ["مواقع ثنائية اللغة", "أنظمة التصميم", "مسارات التحويل"],
  ],
  [
    "saas-product-development",
    "SaaS product development",
    "تطوير منتجات SaaS",
    "Build",
    "Turn a focused idea into a product your customers can use and your team can grow.",
    "حوّل فكرتك إلى منتج يستخدمه عملاؤك ويطوره فريقك.",
    ["Product discovery", "Multi-tenant architecture", "Release planning"],
    ["اكتشاف المنتج", "بنية متعددة المستأجرين", "تخطيط الإصدارات"],
  ],
  [
    "erp-pos-systems",
    "ERP & POS systems",
    "أنظمة ERP ونقاط البيع",
    "Build",
    "Bring inventory, sales, and everyday operations into one connected workflow.",
    "اجمع المخزون والمبيعات والعمليات اليومية في مسار مترابط.",
    ["Inventory workflows", "Sales & billing", "Management reporting"],
    ["سير عمل المخزون", "المبيعات والفوترة", "تقارير الإدارة"],
  ],
  [
    "ai-automation",
    "AI & automation",
    "الذكاء الاصطناعي والأتمتة",
    "Automate",
    "Give repetitive work a reliable workflow, with people in control.",
    "امنح المهام المتكررة مساراً موثوقاً مع بقاء القرار بيد الأشخاص.",
    ["n8n workflows", "WhatsApp agents", "Human review & handoff"],
    ["مسارات n8n", "وكلاء واتساب", "مراجعة بشرية وتسليم المهام"],
  ],
  [
    "digital-marketing-seo",
    "Digital marketing & SEO",
    "التسويق الرقمي وتحسين البحث",
    "Grow",
    "Connect discovery, useful content, and a measurable path to enquiry.",
    "اربط الظهور والمحتوى المفيد بمسار قابل للقياس نحو الاستفسار.",
    ["Technical SEO", "Campaign strategy", "Measurement planning"],
    ["تحسين البحث التقني", "استراتيجية الحملات", "تخطيط القياس"],
  ],
  [
    "business-consulting",
    "Business consulting",
    "استشارات الأعمال",
    "Grow",
    "Find the operational bottleneck before investing in the next system.",
    "حدد عائق العمليات قبل الاستثمار في النظام التالي.",
    ["Process mapping", "Technology roadmap", "Implementation priorities"],
    ["رسم العمليات", "خارطة التقنية", "أولويات التنفيذ"],
  ],
].map(([slug, en, ar, group, de, da, fe, fa]) => ({
  slug,
  title: pair(en, ar),
  desc: pair(de, da),
  group,
  features: pair(fe, fa),
}));
export const services = [...serviceDetails.map(detail => ({
  slug: detail.slug, title: detail.title, desc: detail.tagline,
  group: detail.slug.startsWith('ai-') ? 'Automate' : detail.slug === 'digital-transformation' ? 'Grow' : 'Build',
  features: {en: detail.deliverables.map(d => d.title.en), ar: detail.deliverables.map(d => d.title.ar)},
  detail,
})), legacyServices.find(s => s.slug === 'digital-marketing-seo')];
const productArtwork = {
  pharmexa: pair(
    "Concept illustration of a pharmacy checkout terminal with medicine cartons.",
    "تصور توضيحي لجهاز نقاط بيع صيدلية مع عبوات أدوية.",
  ),
  pharmaxpsm: pair(
    "Concept illustration of a pharmacy inventory workspace and organized medicine stock.",
    "تصور توضيحي لمساحة إدارة مخزون صيدلية وعبوات أدوية منظمة.",
  ),
  udrive: pair(
    "Concept illustration of a rental car, booking phone, and vehicle key.",
    "تصور توضيحي لسيارة تأجير وهاتف للحجز ومفتاح مركبة.",
  ),
  solarerp: pair(
    "Concept illustration of solar panels and a field-service planning tablet.",
    "تصور توضيحي لألواح شمسية وجهاز لوحي لتخطيط الخدمات الميدانية.",
  ),
  mohamina: pair(
    "Concept illustration of legal scales, documents, and a digital workspace.",
    "تصور توضيحي لميزان العدالة ومستندات ومساحة عمل رقمية.",
  ),
  "axirova-fleet": pair(
    "Concept illustration of fleet vehicles with location pins on a route map.",
    "تصور توضيحي لمركبات أسطول وعلامات مواقع على خريطة مسارات.",
  ),
  "axirova-os": pair(
    "Concept illustration of an agency workspace with connected project boards.",
    "تصور توضيحي لمساحة عمل وكالة مع لوحات مشاريع مترابطة.",
  ),
};
const pharmexaImage = {
  actual: true,
  src: pair(
    "images/products/pharmexa/overview-en.jpg",
    "images/products/pharmexa/overview-ar.jpg",
  ),
  alt: pair(
    "Pharmexa pharmacy management dashboard with illustrative demo data.",
    "لوحة إدارة صيدلية Pharmexa ببيانات تجريبية للعرض.",
  ),
  width: 1200,
  height: 900,
  caption: pair(
    "Actual application interface · illustrative demo data",
    "واجهة فعلية من النظام · بيانات تجريبية للعرض",
  ),
  detail: {
    src: pair(
      "images/products/pharmexa/hero-en.jpg",
      "images/products/pharmexa/hero-ar.jpg",
    ),
    alt: pair(
      "Pharmexa sales, inventory, and reporting workspace, available in local Desktop or cloud browser editions.",
      "مساحة Pharmexa للمبيعات والمخزون والتقارير بإصدار مكتبي محلي أو سحابي عبر المتصفح.",
    ),
    width: 1920,
    height: 1080,
  },
};
const pharmexaGallery = [
  ["point-of-sale", "Point of sale", "نقطة البيع"],
  ["inventory", "Inventory & expiry", "المخزون والصلاحية"],
  ["purchases", "Purchasing", "المشتريات"],
  ["reports", "Reporting", "التقارير"],
].map(([screen, en, ar]) => ({
  title: pair(en, ar),
  src: pair(
    `images/products/pharmexa/${screen}-en.png`,
    `images/products/pharmexa/${screen}-ar.png`,
  ),
  alt: pair(
    `Pharmexa ${en.toLowerCase()} screen with illustrative demo data.`,
    `واجهة ${ar} في Pharmexa ببيانات تجريبية للعرض.`,
  ),
  width: 2400,
  height: 1500,
}));
const udriveImage = {
  presentation: true,
  src: "images/products/udrive/showcase-card.jpg",
  alt: pair(
    "UDrive car rental system presentation showing the customer portal, vehicle booking, dashboard, and vehicle administration.",
    "عرض نظام يو درايف لتأجير السيارات يضم بوابة العملاء والحجز ولوحة التحكم وإدارة المركبات.",
  ),
  width: 768,
  height: 512,
  caption: pair(
    "Screenshot-based product presentation",
    "عرض تقديمي مبني على لقطات النظام",
  ),
  detail: {
    src: "images/products/udrive/showcase.jpg",
    alt: pair(
      "UDrive customer and administration interface showcase.",
      "عرض واجهات العملاء والإدارة في يو درايف.",
    ),
    width: 1536,
    height: 1024,
  },
};
const udriveGalleryCaption = pair(
  "Original application screenshots · sample data. Open a preview to see the full capture.",
  "لقطات أصلية من النظام · بيانات للعرض. افتح المعاينة لعرض اللقطة كاملة.",
);
const udriveGallery = [
  [
    "storefront",
    "Customer portal & car listings",
    "بوابة العملاء وقائمة السيارات",
    5760,
    750,
  ],
  [
    "booking",
    "Vehicle details & booking request",
    "تفاصيل المركبة وطلب الحجز",
    3829,
    750,
  ],
  ["dashboard", "Administration dashboard", "لوحة تحكم الإدارة", 1038, 649],
  ["vehicles", "Vehicle management", "إدارة المركبات", 1143, 714],
].map(([screen, en, ar, height, previewHeight]) => ({
  title: pair(en, ar),
  src: pair(
    `images/products/udrive/${screen}.png`,
    `images/products/udrive/${screen}.png`,
  ),
  preview: pair(
    `images/products/udrive/${screen}-preview.jpg`,
    `images/products/udrive/${screen}-preview.jpg`,
  ),
  alt: pair(
    `UDrive ${en.toLowerCase()} application screenshot.`,
    `لقطة من نظام يو درايف: ${ar}.`,
  ),
  width: 1920,
  height,
  previewWidth: 1200,
  previewHeight,
}));

const mohaminaImage = {
  actual: true,
  src: pair("images/products/mohamina/homepage-en.webp", "images/products/mohamina/homepage-ar.webp"),
  alt: pair("Smart Lawyer public website at mohamina.ae, English homepage.", "الصفحة الرئيسية العربية لموقع المحامي الذكي mohamina.ae."),
  caption: pair("Original public website capture · Smart Lawyer / Mohamina", "لقطة أصلية من الموقع العام · المحامي الذكي / محامينا"),
  width: 1440, height: 810,
};
const mohaminaGallery = ["ar", "en"].map(language => ({
  title: pair(language === "ar" ? "Arabic website" : "English website", language === "ar" ? "الموقع بالعربية" : "الموقع بالإنجليزية"),
  src: `images/products/mohamina/full-page-${language}.webp`,
  preview: `images/products/mohamina/homepage-${language}.webp`,
  alt: pair(`Smart Lawyer ${language === "ar" ? "Arabic" : "English"} public website capture.`, `لقطة الموقع العام للمحامي الذكي ${language === "ar" ? "بالعربية" : "بالإنجليزية"}.`),
  width: 960, height: language === "ar" ? 7546 : 7659,
  previewWidth: 1440, previewHeight: 810,
}));
const pharmadeskImage = {
  actual: true,
  src: "images/products/pharmadesk/dashboard.webp",
  alt: pair("PharmaDesk Arabic dashboard with illustrative demo data.", "لوحة تحكم فارما ديسك بالعربية ببيانات تجريبية للعرض."),
  width: 1440,
  height: 900,
  caption: pair("Actual Arabic application interface · illustrative demo data", "واجهة فعلية بالعربية · بيانات تجريبية للعرض"),
};
const pharmadeskGallery = [
  ["dashboard", "Dashboard", "لوحة التحكم"],
  ["pos", "Point of sale", "نقطة البيع"],
  ["medicines", "Medicine catalog", "قائمة الأدوية"],
  ["inventory", "Inventory & expiry", "المخزون والصلاحية"],
  ["reports", "Reports", "التقارير"],
].map(([screen, en, ar]) => ({
  title: pair(en, ar),
  src: `images/products/pharmadesk/${screen}.png`,
  preview: `images/products/pharmadesk/${screen}.webp`,
  alt: pair(`PharmaDesk ${en.toLowerCase()} screenshot in Arabic with demo data.`, `لقطة من فارما ديسك: ${ar}، بالعربية وبيانات تجريبية.`),
  width: 1440, height: 900, previewWidth: 1440, previewHeight: 900,
}));
export const products = [
  [
    "pharmexa",
    "Pharmexa",
    "فارمكسا",
    "Pharmacy sales, inventory, purchasing, and reporting in one bilingual workspace. Local Desktop or cloud browser editions.",
    "المبيعات والمخزون والمشتريات والتقارير في مساحة عمل واحدة بالعربية والإنجليزية. إصدار مكتبي محلي أو سحابي عبر المتصفح.",
    "pharmacy",
    [
      "Point of sale & returns",
      "Inventory & purchasing",
      "Reporting in Arabic & English",
    ],
    [
      "نقطة البيع والمرتجعات",
      "المخزون والمشتريات",
      "التقارير بالعربية والإنجليزية",
    ],
  ],
  [
    "pharmaxpsm",
    "PharmaDesk",
    "فارما ديسك",
    "A locally installed desktop application for pharmacies, running on localhost, with an Arabic dashboard, point of sale, medicine catalog, inventory and reports.",
    "تطبيق سطح مكتب للصيدليات يُثبّت محلياً ويعمل على localhost، مع لوحة متابعة ونقطة بيع وقائمة أدوية ومخزون وتقارير بالعربية.",
    "pharmacy",
    ["Point of sale & shifts", "Medicines, stock & expiry", "Dashboard & reporting"],
    ["نقطة البيع والورديات", "الأدوية والمخزون والصلاحية", "لوحة المتابعة والتقارير"],
  ],
  [
    "udrive",
    "UDrive",
    "يو درايف",
    "Car listings, vehicle details, booking requests, and an admin workspace.",
    "قائمة السيارات وتفاصيل المركبات وطلبات الحجز ومساحة عمل للإدارة.",
    "car-rental",
    [
      "Car listings & booking requests",
      "Vehicle & brand management",
      "Administration dashboard",
    ],
    [
      "قائمة السيارات وطلبات الحجز",
      "إدارة المركبات والعلامات",
      "لوحة تحكم الإدارة",
    ],
  ],
  [
    "solarerp",
    "SolarERP",
    "سولار ERP",
    "Field-service ERP",
    "تخطيط موارد الخدمات الميدانية",
    "solar-field-services",
    ["Job scheduling", "Field teams", "Service records"],
    ["جدولة المهام", "الفرق الميدانية", "سجلات الخدمة"],
  ],
  [
    "mohamina",
    "Mohamina",
    "محامينا",
    "A web SaaS for law firms, including a typing-center module, built with Django and Next.js. Part of the Smart Lawyer legal technology ecosystem.",
    "منصة SaaS عبر الويب لمكاتب المحاماة، تشمل وحدة لمراكز الطباعة، مبنية بـ Django وNext.js ضمن منظومة المحامي الذكي التقنية القانونية.",
    "legal",
    ["Sira AI-assisted intake", "Legal document workflows & review", "Four connected workspaces"],
    ["استقبال البيانات بمساعدة سِيرا", "مسارات المستندات القانونية والمراجعة", "أربع مساحات عمل مترابطة"],
  ],
  [
    "axirova-fleet",
    "AXIROVA Fleet",
    "أسطول أكسيروفا",
    "GPS fleet tracking",
    "تتبع الأسطول عبر GPS",
    "logistics-fleet",
    ["Vehicle location", "Trip visibility", "Fleet operations"],
    ["مواقع المركبات", "رؤية الرحلات", "عمليات الأسطول"],
  ],
  [
    "axirova-os",
    "Axirova OS",
    "نظام أكسيروفا",
    "Agency operating system",
    "نظام تشغيل الوكالات",
    "retail",
    ["Project workflows", "Team visibility", "Delivery coordination"],
    ["مسارات المشاريع", "رؤية الفريق", "تنسيق التسليم"],
  ],
].map(([slug, en, ar, de, da, industry, fe, fa]) => ({
  slug,
  title: pair(en, ar),
  desc: pair(de, da),
  industry,
  features: pair(fe, fa),
  image:
    slug === "mohamina" ? mohaminaImage : slug === "pharmexa"
      ? pharmexaImage
      : slug === "udrive"
        ? udriveImage
        : slug === "pharmaxpsm"
          ? pharmadeskImage
          : { src: `images/products/${slug}.jpg`, alt: productArtwork[slug] },
  ...(slug === "mohamina" ? { gallery: mohaminaGallery, galleryCaption: mohaminaImage.caption, website: pair("https://mohamina.ae/en/", "https://mohamina.ae/") } : {}),
  ...(slug === "pharmexa" ? { gallery: pharmexaGallery } : {}),
  ...(slug === "pharmaxpsm" ? { gallery: pharmadeskGallery, galleryCaption: pair("Original Arabic screenshots · demo data. Open a preview for the full capture.", "لقطات أصلية بالعربية · بيانات تجريبية. افتح المعاينة لعرض اللقطة كاملة.") } : {}),
  ...(slug === "udrive"
    ? { gallery: udriveGallery, galleryCaption: udriveGalleryCaption }
    : {}),
}));
export const industries = [
  [
    "pharmacy",
    "Pharmacy",
    "الصيدليات",
    "Connect the counter, stock room, and management team.",
    "اربط نقطة البيع والمخزون وفريق الإدارة.",
  ],
  [
    "car-rental",
    "Car rental",
    "تأجير السيارات",
    "Manage availability, contracts, and vehicle handovers.",
    "نظم التوفر والعقود وتسليم المركبات.",
  ],
  [
    "solar-field-services",
    "Solar & field services",
    "الطاقة الشمسية والخدمات الميدانية",
    "Connect office planning with work in the field.",
    "اربط تخطيط المكتب بالعمل الميداني.",
  ],
  [
    "legal",
    "Legal",
    "القطاع القانوني",
    "Organize matters, documents, and team responsibilities.",
    "نظم الملفات والمستندات ومسؤوليات الفريق.",
  ],
  [
    "logistics-fleet",
    "Logistics & fleet",
    "الخدمات اللوجستية والأساطيل",
    "Bring vehicle movements and operational decisions together.",
    "اجمع حركة المركبات وقرارات التشغيل.",
  ],
  [
    "retail",
    "Retail",
    "التجزئة",
    "Keep sales, stock, and customer journeys connected.",
    "اربط المبيعات والمخزون ورحلة العميل.",
  ],
].map(([slug, en, ar, de, da]) => ({
  slug,
  title: pair(en, ar),
  desc: pair(de, da),
}));
export const work = [
  [
    "pharmadesk-workspace",
    "PharmaDesk · Pharmacy desktop application",
    "فارما ديسك · تطبيق سطح مكتب للصيدليات",
    "A locally installed desktop application running on localhost. Explore its Arabic dashboard, point of sale, medicine catalog, inventory and reports through actual screenshots with demo data.",
    "تطبيق سطح مكتب يُثبّت محلياً ويعمل على localhost. استكشف لوحة التحكم ونقطة البيع وقائمة الأدوية والمخزون والتقارير بالعربية من خلال لقطات فعلية ببيانات تجريبية.",
  ],
  [
    "pharmacy-operations",
    "Pharmexa · Pharmacy management system",
    "فارمكسا · نظام إدارة الصيدليات",
    "A ready product showcase covering pharmacy sales, inventory, purchasing and reports, with Arabic and English interfaces.",
    "عرض لمنتج جاهز يشمل مبيعات الصيدلية والمخزون والمشتريات والتقارير، بواجهات عربية وإنجليزية.",
  ],
  [
    "rental-workspace",
    "UDrive · Car rental system",
    "يو درايف · نظام تأجير السيارات",
    "A customer booking portal and an administration workspace for vehicles, brands, and rental requests.",
    "بوابة لحجوزات العملاء ومساحة إدارة للمركبات والعلامات التجارية وطلبات التأجير.",
  ],
  [
    "field-service",
    "Field teams, connected",
    "فرق ميدانية مترابطة",
    "From manual job updates to a coordinated service workflow.",
    "من تحديثات يدوية إلى مسار خدمة منسق.",
  ],
].map(([slug, en, ar, de, da]) => ({
  slug,
  title: pair(en, ar),
  desc: pair(de, da),
  placeholder: !["rental-workspace", "pharmacy-operations", "pharmadesk-workspace"].includes(slug),
  ...(slug === "pharmadesk-workspace" ? {
    showcase: true,
    image: pharmadeskImage,
    gallery: pharmadeskGallery,
    galleryCaption: products.find(p => p.slug === "pharmaxpsm").galleryCaption,
    productSlug: "pharmaxpsm",
  } : {}),
  ...(slug === "pharmacy-operations" ? {
    showcase: true,
    image: products.find(p => p.slug === "pharmexa").image,
    gallery: products.find(p => p.slug === "pharmexa").gallery,
    galleryCaption: products.find(p => p.slug === "pharmexa").galleryCaption,
    productSlug: "pharmexa",
  } : {}),
  ...(slug === "rental-workspace"
    ? {
        showcase: true,
        image: udriveImage,
        gallery: udriveGallery,
        galleryCaption: udriveGalleryCaption,
        productSlug: "udrive",
      }
    : {}),
}));
const mobileProjects = [
  ["smart-lawyer", "Smart Lawyer", "المحامي الذكي", "SL", "Mobile app · ongoing development", "تطبيق جوال · قيد التطوير", "An Arabic AI legal assistant built in Flutter, using a custom RAG pipeline and Claude API for legal document drafting. The current work includes a UI redesign and Sira, a guided case assistant. The iOS app has been submitted for review.", "مساعد قانوني عربي بالذكاء الاصطناعي، مبني بـ Flutter مع مسار RAG مخصص وواجهة Claude لصياغة المستندات القانونية. يشمل العمل الحالي تحديث الواجهة وإضافة سِيرا لتوجيه المستخدم في قضيته. تم تقديم إصدار iOS للمراجعة.", "Flutter · RAG · Claude API"],
  ["hajn-al-khaleej", "Hajn Al Khaleej", "هجن الخليج", "HK", "Marketplace · ongoing development", "سوق إلكتروني · تطوير مستمر", "A camel marketplace for the GCC, built with Flutter and Laravel. The project includes CTO leadership and development of a Camel Tourism & Experiences section.", "سوق للإبل في دول الخليج، مبني بـ Flutter وLaravel. يشمل دور المشروع القيادة التقنية وتطوير قسم سياحة الإبل والتجارب.", "Flutter · Laravel"],
  ["baytak", "Baytak", "بيتك", "B", "Prototype", "نموذج أولي", "A home-services app prototype exploring AI-assisted appliance fault diagnosis from live video.", "نموذج أولي لتطبيق خدمات منزلية يستكشف تشخيص أعطال الأجهزة بمساعدة الذكاء الاصطناعي من الفيديو المباشر.", "Flutter · Django REST · PostgreSQL · Redis · Celery · OpenAI Vision"],
  ["parkme", "ParkMe", "بارك مي", "PM", "MVP complete · V2 in development", "اكتمل MVP · الإصدار الثاني قيد التطوير", "A valet and car-services app with a completed MVP and V2 in development. AI-assisted mechanical fault diagnosis is planned for V3, rather than part of the current release.", "تطبيق لخدمات صف السيارات وخدمات المركبات، مع اكتمال MVP وتطوير الإصدار الثاني. تشخيص الأعطال الميكانيكية بالذكاء الاصطناعي مخطط للإصدار الثالث وليس ضمن الإصدار الحالي.", "Mobile application"],
  ["souqview", "SouqView", "سوق فيو", "SV", "Project overview", "نبذة عن المشروع", "A stock-trading simulator combining AI and game features. A simulation experience, rather than a live brokerage service.", "محاكي لتداول الأسهم يجمع الذكاء الاصطناعي وعناصر الألعاب. تجربة محاكاة وليست خدمة وساطة للتداول الفعلي.", "AI · Simulation · Gamification"],
  ["hush-uae", "HUSH UAE", "هَش الإمارات", "H", "App concept · booking website built", "التطبيق فكرة · موقع الحجز منفذ", "A gaming and escape-room app concept for Al Ain, with a proposed loyalty system. The booking website has been built; the mobile app remains a concept.", "تصور لتطبيق ألعاب وغرف هروب في العين، مع نظام ولاء مقترح. تم تنفيذ موقع الحجز، بينما يظل تطبيق الجوال في مرحلة الفكرة.", "Booking website · Mobile app concept"],
];
work.push(...mobileProjects.map(([slug, en, ar, monogram, statusEn, statusAr, descEn, descAr, technology]) => ({
  slug, title: pair(en, ar), desc: pair(descEn, descAr),
  mobileApp: true, placeholder: false, monogram,
  status: pair(statusEn, statusAr), technology,
})));
export const insights = [
  [
    "before-you-build",
    "What to map before you build software",
    "ما الذي ترسمه قبل بناء البرمجيات؟",
    "Start with a single workflow. Document who owns each step, what information they need, and where work waits. Use that map to agree on a focused first release.",
    "ابدأ بمسار واحد. وثّق مسؤولية كل خطوة والمعلومات المطلوبة ومواطن الانتظار. استخدم الخريطة لتحديد إصدار أول واضح.",
  ],
  [
    "automation-with-oversight",
    "Automation needs a human handoff",
    "الأتمتة تحتاج إلى تسليم بشري",
    "Define the cases an agent can handle, then design a clear path for uncertainty. Logs, approvals, and a named owner make automation easier to operate.",
    "حدد الحالات التي يعالجها الوكيل وصمم مساراً واضحاً عند عدم اليقين. السجلات والموافقات والمسؤول المحدد تسهّل التشغيل.",
  ],
  [
    "arabic-first",
    "Why Arabic-first design starts early",
    "لماذا يبدأ التصميم العربي مبكراً؟",
    "Navigation, forms, dates, and mixed-language content all affect an Arabic interface. Test real tasks in both directions before the layout becomes expensive to change.",
    "التنقل والنماذج والتواريخ والمحتوى المختلط تؤثر على الواجهة العربية. اختبر المهام الفعلية في الاتجاهين قبل أن يصبح التعديل مكلفاً.",
  ],
].map(([slug, en, ar, de, da]) => ({
  slug,
  title: pair(en, ar),
  desc: pair(de, da),
  placeholder: true,
}));
