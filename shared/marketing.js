import { z } from "zod";

export const PLAN_IDS = ["launch", "growth", "scale"];
export const ADDON_IDS = [
  "seo-basic",
  "seo-advanced",
  "google-ads",
  "meta-ads",
  "branding-basic",
  "branding-complete",
  "content-4",
  "content-8",
  "video-basic",
  "video-advanced",
  "email-setup",
  "email-campaign",
  "landing-basic",
  "landing-advanced",
  "custom",
];
export const BILLING_TYPES = ["monthly", "one-time", "per-batch", "per-video"];
export const PLATFORMS = [
  "facebook",
  "instagram",
  "tiktok",
  "linkedin",
  "google",
];
export const OBJECTIVES = [
  "awareness",
  "leads",
  "sales",
  "visits",
  "retention",
];
export const EMIRATES = [
  "abu-dhabi",
  "dubai",
  "sharjah",
  "ajman",
  "umm-al-quwain",
  "ras-al-khaimah",
  "fujairah",
];
export const STATUSES = [
  "new",
  "under-review",
  "quotation-sent",
  "negotiation",
  "approved",
  "rejected",
  "expired",
];
const pair = (en, ar) => ({ en, ar });
const common = [
  pair("Social media account setup", "إعداد حسابات التواصل الاجتماعي"),
  pair("Captions and hashtags", "كتابة النصوص والوسوم"),
  pair("Monthly content calendar", "تقويم محتوى شهري"),
  pair("Content scheduling", "جدولة المحتوى"),
  pair("Monthly performance report", "تقرير أداء شهري"),
];
const growth = [
  pair("Arabic and English content", "محتوى بالعربية والإنجليزية"),
  pair(
    "Google Business Profile optimization",
    "تحسين الملف التجاري على Google",
  ),
  pair(
    "One Meta advertising campaign managed",
    "إدارة حملة إعلانية واحدة على Meta",
  ),
  pair("Lead generation setup", "إعداد استقبال العملاء المحتملين"),
  pair("Basic local SEO", "تحسين محلي أساسي لمحركات البحث"),
];
export const DEFAULT_MARKETING_CONFIG = {
  schemaVersion: 1,
  revision: 1,
  plans: [
    {
      id: "launch",
      name: pair("LAUNCH", "انطلاقة"),
      monthlyFils: 69900,
      platformLimit: 2,
      posts: 8,
      reels: 2,
      recommended: false,
      active: true,
      features: [
        pair("Facebook and Instagram presence", "حضور على Facebook وInstagram"),
        ...common,
      ],
    },
    {
      id: "growth",
      name: pair("GROWTH", "نمو"),
      monthlyFils: 119900,
      platformLimit: 3,
      posts: 12,
      reels: 4,
      recommended: true,
      active: true,
      features: [...common, ...growth],
    },
    {
      id: "scale",
      name: pair("SCALE", "توسع"),
      monthlyFils: 179900,
      platformLimit: 4,
      posts: 16,
      reels: 6,
      recommended: false,
      active: true,
      features: [
        ...common,
        ...growth,
        pair(
          "One Google Search Ads campaign",
          "حملة واحدة لإعلانات البحث على Google",
        ),
        pair(
          "Simple template-based landing page setup",
          "إعداد صفحة هبوط بسيطة بقالب جاهز",
        ),
        pair("Lead capture forms", "نماذج استقبال العملاء المحتملين"),
        pair("Retargeting where applicable", "إعادة الاستهداف حيثما ينطبق"),
        pair("Advanced monthly reporting", "تقارير شهرية متقدمة"),
      ],
    },
  ],
  addons: [
    [
      "seo-basic",
      "Basic SEO",
      "تحسين أساسي لمحركات البحث",
      35000,
      "monthly",
      "seo",
    ],
    [
      "seo-advanced",
      "Advanced SEO",
      "تحسين متقدم لمحركات البحث",
      65000,
      "monthly",
      "seo",
    ],
    [
      "google-ads",
      "Google Ads Management",
      "إدارة إعلانات Google",
      35000,
      "monthly",
      "google-ads",
    ],
    [
      "meta-ads",
      "Meta Ads Management",
      "إدارة إعلانات Meta",
      25000,
      "monthly",
      "meta-ads",
    ],
    [
      "branding-basic",
      "Basic Branding",
      "هوية بصرية أساسية",
      45000,
      "one-time",
      "branding",
    ],
    [
      "branding-complete",
      "Complete Brand Identity",
      "هوية بصرية متكاملة",
      95000,
      "one-time",
      "branding",
    ],
    [
      "content-4",
      "Content Creation (4 posts)",
      "إنشاء محتوى (4 منشورات)",
      18000,
      "per-batch",
      "content",
    ],
    [
      "content-8",
      "Content Creation (8 posts)",
      "إنشاء محتوى (8 منشورات)",
      32000,
      "per-batch",
      "content",
    ],
    [
      "video-basic",
      "Basic Video Editing (Reel)",
      "تحرير أساسي للفيديو (ريل)",
      10000,
      "per-video",
      "video",
    ],
    [
      "video-advanced",
      "Advanced Video Editing (Reel)",
      "تحرير متقدم للفيديو (ريل)",
      18000,
      "per-video",
      "video",
    ],
    [
      "email-setup",
      "Email Marketing Setup",
      "إعداد التسويق بالبريد الإلكتروني",
      25000,
      "one-time",
      "email-setup",
    ],
    [
      "email-campaign",
      "Email Campaign Management",
      "إدارة حملات البريد الإلكتروني",
      20000,
      "monthly",
      "email-campaign",
    ],
    [
      "landing-basic",
      "Basic Landing Page",
      "صفحة هبوط أساسية",
      65000,
      "one-time",
      "landing-page",
    ],
    [
      "landing-advanced",
      "Advanced Landing Page",
      "صفحة هبوط متقدمة",
      120000,
      "one-time",
      "landing-page",
    ],
    ["custom", "Custom services", "خدمات مخصصة", null, "one-time", "custom"],
  ].map(([id, en, ar, priceFils, billing, group]) => ({
    id,
    title: pair(en, ar),
    priceFils,
    billing,
    group,
    active: true,
    scope: pair(
      "Additional to the selected plan. Scope and deliverables agreed after review.",
      "إضافة إلى الخطة المختارة. يتم الاتفاق على النطاق والمخرجات بعد المراجعة.",
    ),
  })),
  terms: pair(
    "Fees exclude advertising spend, third-party subscriptions and tools, VAT where applicable, photography, professional video production, website development, and custom software. Work starts after scope, access, approvals, and payment terms are agreed. Content quantities are monthly limits, not cumulative on top of lower plans. Additional campaigns, revisions, production, and out-of-scope work require written agreement. Results are measured, not guaranteed. Estimates are nonbinding until an official quotation is approved.",
    "تستثني الرسوم الإنفاق الإعلاني واشتراكات وأدوات الجهات الخارجية وضريبة القيمة المضافة حيثما تنطبق والتصوير وإنتاج الفيديو الاحترافي وتطوير المواقع والبرمجيات المخصصة. يبدأ العمل بعد الاتفاق على النطاق والصلاحيات والموافقات وشروط الدفع. أعداد المحتوى حدود شهرية وليست إضافة تراكمية فوق الخطط الأدنى. تتطلب الحملات والمراجعات والإنتاج والأعمال الإضافية اتفاقاً مكتوباً. يتم قياس النتائج دون ضمانها. التقديرات غير ملزمة حتى اعتماد عرض سعر رسمي.",
  ),
  validityDays: 14,
  internalNotes: "",
};
const bilingual = z.object({
  en: z.string().trim().min(1).max(1800),
  ar: z.string().trim().min(1).max(1800),
});
const fils = z.number().int().min(0).max(100000000);
const shortBilingual = z.object({
  en: z.string().trim().min(1).max(240),
  ar: z.string().trim().min(1).max(240),
});
export const marketingConfigSchema = z
  .object({
    schemaVersion: z.literal(1),
    revision: z.number().int().positive(),
    plans: z
      .array(
        z.object({
          id: z.enum(PLAN_IDS),
          name: shortBilingual,
          monthlyFils: fils,
          platformLimit: z.number().int().min(1).max(4),
          posts: z.number().int().min(0).max(100),
          reels: z.number().int().min(0).max(100),
          recommended: z.boolean(),
          active: z.boolean(),
          features: z.array(shortBilingual).min(1).max(25),
        }),
      )
      .length(3),
    addons: z
      .array(
        z.object({
          id: z.enum(ADDON_IDS),
          title: shortBilingual,
          priceFils: fils.nullable(),
          billing: z.enum(BILLING_TYPES),
          group: z.string().min(1).max(40),
          active: z.boolean(),
          scope: bilingual,
        }),
      )
      .length(ADDON_IDS.length),
    terms: bilingual,
    validityDays: z.number().int().min(1).max(90),
    internalNotes: z.string().max(3000).default(""),
  })
  .refine(
    (c) =>
      new Set(c.plans.map((p) => p.id)).size === 3 &&
      new Set(c.addons.map((a) => a.id)).size === ADDON_IDS.length &&
      c.plans.some((p) => p.active),
    "Invalid or duplicate catalog entries",
  );
const optionalUrl = z.union([
  z.literal(""),
  z
    .string()
    .trim()
    .url()
    .max(500)
    .refine((s) => /^https?:\/\//i.test(s)),
]);
const unique = (values) => new Set(values).size === values.length;
export const marketingRequestSchema = z.object({
  submissionId: z.string().uuid(),
  lang: z.enum(["en", "ar"]),
  configRevision: z.number().int().positive(),
  company: z.string().trim().min(2).max(150),
  contact: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,30}$/),
  emirate: z.enum(EMIRATES),
  industry: z.string().trim().min(2).max(120),
  presence: z.object({
    website: optionalUrl,
    instagram: optionalUrl,
    facebook: optionalUrl,
    tiktok: optionalUrl,
    adAccounts: z.enum(["none", "meta", "google", "both"]),
  }),
  planId: z.enum(PLAN_IDS),
  platforms: z.array(z.enum(PLATFORMS)).min(1).max(4).refine(unique),
  objectives: z.array(z.enum(OBJECTIVES)).min(1).max(5).refine(unique),
  audience: z.string().trim().min(5).max(1500),
  languages: z
    .array(z.enum(["en", "ar"]))
    .min(1)
    .max(2)
    .refine(unique),
  adBudgetFils: fils,
  addons: z
    .array(
      z.object({
        id: z.enum(ADDON_IDS),
        quantity: z.number().int().min(1).max(100),
      }),
    )
    .max(ADDON_IDS.length)
    .refine((values) => unique(values.map((a) => a.id))),
  consent: z.literal(true),
  website: z.string().max(200).default(""),
});
export function publicMarketingConfig(config) {
  return {
    schemaVersion: config.schemaVersion,
    revision: config.revision,
    plans: config.plans.map(
      ({
        id,
        name,
        monthlyFils,
        platformLimit,
        posts,
        reels,
        recommended,
        active,
        features,
      }) => ({
        id,
        name,
        monthlyFils,
        platformLimit,
        posts,
        reels,
        recommended,
        active,
        features,
      }),
    ),
    addons: config.addons.map(
      ({ id, title, priceFils, billing, group, active, scope }) => ({
        id,
        title,
        priceFils,
        billing,
        group,
        active,
        scope,
      }),
    ),
    terms: config.terms,
    validityDays: config.validityDays,
  };
}
export function estimateMarketing(input, config) {
  const plan = config.plans.find((p) => p.id === input.planId && p.active);
  if (!plan) throw new Error("Plan unavailable");
  if (input.platforms.length > plan.platformLimit)
    throw new Error("Platform limit exceeded");
  const groups = new Set();
  const lines = input.addons.map(({ id, quantity }) => {
    const addon = config.addons.find((a) => a.id === id && a.active);
    if (!addon) throw new Error("Add-on unavailable");
    if (groups.has(addon.group))
      throw new Error("Select only one variant per service");
    groups.add(addon.group);
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 100 ||
      (["monthly", "one-time"].includes(addon.billing) && quantity !== 1)
    )
      throw new Error("Invalid quantity");
    return {
      id: addon.id,
      title: addon.title,
      unitFils: addon.priceFils,
      quantity,
      amountFils: addon.priceFils === null ? null : addon.priceFils * quantity,
      billing: addon.billing,
      scope: addon.scope,
    };
  });
  const monthlyFils =
    plan.monthlyFils +
    lines.reduce(
      (sum, a) => sum + (a.billing === "monthly" ? a.amountFils || 0 : 0),
      0,
    );
  const oneTimeFils = lines.reduce(
    (sum, a) => sum + (a.billing === "one-time" ? a.amountFils || 0 : 0),
    0,
  );
  const usageFils = lines.reduce(
    (sum, a) =>
      sum +
      (["per-batch", "per-video"].includes(a.billing) ? a.amountFils || 0 : 0),
    0,
  );
  return {
    currency: "AED",
    configRevision: config.revision,
    planId: plan.id,
    planName: plan.name,
    baseMonthlyFils: plan.monthlyFils,
    validityDays: config.validityDays,
    lines,
    monthlyFils,
    oneTimeFils,
    usageFils,
    initialSubtotalFils: monthlyFils + oneTimeFils + usageFils,
    pendingAddons: lines.filter((a) => a.amountFils === null).map((a) => a.id),
    adBudgetFils: input.adBudgetFils,
    vatIncluded: false,
    terms: config.terms,
    planFeatures: plan.features,
    limits: {
      platforms: plan.platformLimit,
      posts: plan.posts,
      reels: plan.reels,
    },
    binding: false,
  };
}
export function moneyAED(value, lang = "en") {
  return new Intl.NumberFormat(lang === "ar" ? "ar-AE" : "en-AE", {
    style: "currency",
    currency: "AED",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value / 100);
}
export function moneyToFils(value) {
  const text = String(value).trim();
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(text))
    throw new Error("Enter an amount with up to two decimal places");
  const [whole, decimal = ""] = text.split(".");
  const amount = Number(whole) * 100 + Number(decimal.padEnd(2, "0"));
  if (!Number.isSafeInteger(amount) || amount > 100000000)
    throw new Error("Amount exceeds limit");
  return amount;
}
export function effectiveStatus(record, now = Date.now()) {
  return record.official?.expiresAt &&
    Date.parse(record.official.expiresAt) < now &&
    !["approved", "rejected"].includes(record.status)
    ? "expired"
    : record.status;
}
