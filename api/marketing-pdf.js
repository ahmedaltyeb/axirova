import PDFDocument from "pdfkit";
import path from "node:path";
import { analyze } from "bidi-shaper";
import { moneyAED } from "../shared/marketing.js";

export async function generateMarketingPDF(record) {
  if (!record.official) throw new Error("Quotation not finalized");
  const q = record.official,
    r = record.request,
    ar = r.lang === "ar",
    lang = ar ? "ar" : "en";
  const font = path.join(
    process.cwd(),
    "integrations/marketing/fonts/Cairo.ttf",
  );
  const doc = new PDFDocument({
    size: "A4",
    margin: 46,
    font,
    bufferPages: true,
    info: {
      Title: `AXIROVA ${q.number}`,
      Author: "AXIROVA Digital Marketing",
      Subject: "Official digital marketing quotation",
    },
  });
  const chunks = [];
  const done = new Promise((resolve, reject) => {
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });
  const color = {
    navy: "#050816",
    cyan: "#00D4FF",
    text: "#172b4d",
    muted: "#52647c",
    line: "#dce5ef",
  };
  const pick = (value) =>
    typeof value === "object" ? value[lang] || value.en : value;
  // Keep Cairo's OpenType shaping. Reorder directional runs, never pre-shaped glyphs.
  // PDFKit does not expose fontkit's run-direction argument; confine this adapter to this document.
  const embedded = doc._font?.font;
  if (typeof embedded?.layout !== "function")
    throw new Error("Unsupported PDF font layout adapter");
  const fontLayout = embedded.layout.bind(embedded);
  let runDirection = "ltr";
  embedded.layout = (value, features, script, language) =>
    fontLayout(value, features, script, language, runDirection);
  const features = { rtlm: false };
  function runsFor(value, size) {
    doc.font(font).fontSize(size);
    const text = String(value),
      chars = Array.from(text);
    const bidi = analyze(text, {
      shape: false,
      direction: /[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff]/.test(text)
        ? "rtl"
        : "ltr",
    });
    const visualChars = Array.from(bidi.text),
      runs = [];
    for (let i = 0; i < chars.length; i++) {
      const level = bidi.levels[i] || 0;
      if (!runs.length || runs[runs.length - 1].level !== level)
        runs.push({ level, text: "", position: Infinity });
      const run = runs[runs.length - 1],
        position = bidi.logicalToVisual[i];
      run.text += visualChars[position] ?? chars[i];
      run.position = Math.min(run.position, position ?? i);
    }
    for (const run of runs) {
      runDirection = run.level % 2 ? "rtl" : "ltr";
      run.width = doc.widthOfString(run.text, { features });
    }
    return runs.sort((a, b) => a.position - b.position);
  }
  const widthOf = (value, size) =>
    runsFor(value, size).reduce((sum, run) => sum + run.width, 0);
  // Break logical paragraphs before BiDi conversion, so wrapped Arabic keeps reading order.
  function linesFor(value, width, size) {
    doc.font(font).fontSize(size);
    const result = [];
    // Strip nonprinting controls while retaining paragraph separators.
    const clean = Array.from(String(value ?? ""))
      .filter(
        (char) =>
          char.charCodeAt(0) >= 32 ||
          char === "\n" ||
          char === "\r" ||
          char === "\t",
      )
      .join("");
    for (const paragraph of clean.split(/\r?\n/)) {
      let line = "";
      for (const word of paragraph.split(/\s+/).filter(Boolean)) {
        const candidate = line ? line + " " + word : word;
        if (line && widthOf(candidate, size) > width) {
          result.push(line);
          line = word;
        } else line = candidate;
      }
      result.push(line);
    }
    return result;
  }
  const lineHeight = (size) => {
    doc.font(font).fontSize(size);
    return doc.currentLineHeight(true) + 1;
  };
  const ensure = (height) => {
    if (doc.y + height > doc.page.height - 65) {
      doc.addPage();
      doc.y = 46;
    }
  };
  function draw(
    value,
    x,
    y,
    {
      size = 10,
      width = 503,
      align = ar ? "right" : "left",
      ink = color.text,
      flow = true,
    } = {},
  ) {
    const lines = linesFor(value, width, size),
      height = lineHeight(size);
    for (const line of lines) {
      doc.y = y;
      if (flow) ensure(height);
      y = doc.y;
      const runs = runsFor(line, size),
        total = runs.reduce((sum, run) => sum + run.width, 0);
      let cursor =
        x +
        (align === "right"
          ? width - total
          : align === "center"
            ? (width - total) / 2
            : 0);
      for (const run of runs) {
        runDirection = run.level % 2 ? "rtl" : "ltr";
        doc
          .font(font)
          .fontSize(size)
          .fillColor(ink)
          .text(run.text, cursor, y, {
            width: run.width + 0.1,
            align: "left",
            lineBreak: false,
            features,
          });
        cursor += run.width;
      }
      y += height;
    }
    doc.x = 46;
    doc.y = y;
    return y;
  }
  const text = (value, size = 10, options = {}) =>
    draw(value, 46, doc.y, { size, ...options });
  const heading = (value) => {
    ensure(65);
    doc.y += 10;
    text(value, 14);
    doc.y += 7;
  };
  function row(label, value, { bold = false } = {}) {
    const size = bold ? 11 : 9.5;
    const height =
      Math.max(
        linesFor(label, 330, size).length,
        linesFor(value, 150, size).length,
      ) *
        lineHeight(size) +
      15;
    ensure(height);
    const top = doc.y;
    doc
      .moveTo(46, top)
      .lineTo(549, top)
      .lineWidth(0.5)
      .strokeColor(color.line)
      .stroke();
    draw(label, 46, top + 7, { size, width: 330, flow: false });
    draw(value, 390, top + 7, {
      size,
      width: 159,
      align: "right",
      flow: false,
    });
    doc.y = top + height;
  }
  doc.rect(0, 0, 595.28, 130).fill(color.navy);
  doc.image(
    path.join(process.cwd(), "src/assets/icons/axirova-logo-horizontal.png"),
    46,
    28,
    { fit: [180, 42] },
  );
  draw("DIGITAL MARKETING", 46, 82, {
    size: 10,
    width: 230,
    align: "left",
    ink: color.cyan,
    flow: false,
  });
  draw(ar ? "عرض سعر رسمي" : "OFFICIAL QUOTATION", 310, 37, {
    size: 17,
    width: 239,
    align: "right",
    ink: "#ffffff",
    flow: false,
  });
  draw(q.number, 265, 81, {
    size: 8.5,
    width: 284,
    align: "right",
    ink: "#dce5ef",
    flow: false,
  });
  doc.y = 150;
  if (record.sample) {
    text("TEST DOCUMENT - NOT A COMMERCIAL OFFER", 9);
    doc.y += 10;
  }
  if (record.effectiveStatus === "expired") {
    text(ar ? "انتهت صلاحية هذا العرض" : "THIS QUOTATION HAS EXPIRED", 12, {
      ink: "#b42318",
    });
    doc.y += 10;
  }
  text(ar ? "إلى" : "PREPARED FOR", 8);
  doc.y += 4;
  text(r.company, 17);
  text(r.contact, 10);
  text(`${r.email} | ${r.phone}`, 8.5, { align: "left" });
  doc.y += 10;
  text(
    `${ar ? "تاريخ الإصدار" : "Issued"}: ${new Date(q.issuedAt).toLocaleDateString("en-GB", { timeZone: "Asia/Dubai" })} | ${ar ? "صالح حتى" : "Valid until"}: ${new Date(q.expiresAt).toLocaleDateString("en-GB", { timeZone: "Asia/Dubai" })}`,
    9,
  );
  heading(ar ? "نطاق الاشتراك" : "Subscription scope");
  text(
    `${pick(q.planName)} | ${q.limits.posts} ${ar ? "منشور / شهر" : "posts/month"} | ${q.limits.reels} ${ar ? "ريلز / شهر" : "Reels/month"} | ${q.limits.platforms} ${ar ? "منصات" : "platforms"}`,
    10,
  );
  doc.y += 6;
  for (const feature of q.planFeatures) {
    ensure(28);
    text("• " + pick(feature), 8.5);
    doc.y += 1;
  }
  ensure(110);
  heading(ar ? "الأسعار (درهم إماراتي)" : "Selling prices (AED)");
  row(
    ar ? "الاشتراك الشهري الأساسي" : "Base monthly subscription",
    moneyAED(q.baseMonthlyFils, "en"),
  );
  const billing = ar
    ? {
        monthly: "شهري",
        "one-time": "لمرة واحدة",
        "per-batch": "لكل دفعة",
        "per-video": "لكل فيديو",
      }
    : {
        monthly: "Monthly",
        "one-time": "One-time",
        "per-batch": "Per batch",
        "per-video": "Per video",
      };
  for (const line of q.lines)
    row(
      `${pick(line.title)} × ${line.quantity} (${billing[line.billing]})`,
      moneyAED(line.amountFils, "en"),
    );
  row(
    ar ? "إجمالي الخدمات الشهري" : "Monthly service total",
    moneyAED(q.monthlyFils, "en"),
    { bold: true },
  );
  row(
    ar ? "رسوم لمرة واحدة" : "One-time charges",
    moneyAED(q.oneTimeFils, "en"),
  );
  row(
    ar ? "رسوم الدفعات / الفيديو" : "Batch / video charges",
    moneyAED(q.usageFils, "en"),
  );
  row(
    ar ? "المجموع الأولي للخدمات" : "Initial service subtotal",
    moneyAED(q.subtotalFils, "en"),
  );
  row(
    `${ar ? "ضريبة الخدمات" : "Service VAT"} (${q.vatRateBps / 100}%)`,
    moneyAED(q.vatFils, "en"),
  );
  row(
    ar
      ? "إجمالي الخدمات الأولي شامل الضريبة المطبقة"
      : "Initial service total including applicable VAT",
    moneyAED(q.totalFils, "en"),
    { bold: true },
  );
  heading(ar ? "مبالغ منفصلة واستثناءات" : "Separate budget and exclusions");
  text(
    `${ar ? "الميزانية الإعلانية الشهرية (غير مشمولة في إجمالي الخدمات)" : "Monthly advertising budget (excluded from service totals)"}: ${moneyAED(q.adBudgetFils, "en")}`,
    9,
  );
  text(
    ar
      ? "اشتراكات وأدوات الجهات الخارجية والتصوير وإنتاج الفيديو الاحترافي وتطوير المواقع والبرمجيات المخصصة مستثناة ما لم يتفق عليها كتابة. رسوم الدفعات والفيديو تخص الكميات المذكورة وليست اشتراكاً شهرياً."
      : "Third-party subscriptions/tools, photography, professional video production, website development, and custom software are excluded unless agreed in writing. Batch/video charges cover the listed quantities and are not monthly subscriptions.",
    8.5,
  );
  const termsHeight =
    linesFor(pick(q.terms), 503, 8.5).length * lineHeight(8.5) + 100;
  ensure(Math.min(termsHeight, 650));
  heading(ar ? "الشروط والقبول" : "Terms and acceptance");
  text(pick(q.terms), 8.5);
  doc.y += 15;
  ensure(40);
  text(
    ar
      ? "اعتماد العميل: ____________________    التاريخ: ____________________"
      : "Client acceptance: ____________________    Date: ____________________",
    8.5,
  );
  const range = doc.bufferedPageRange();
  for (let page = range.start; page < range.start + range.count; page++) {
    doc.switchToPage(page);
    doc.page.margins.bottom = 0;
    const y = doc.page.height - 40;
    doc
      .moveTo(46, y - 10)
      .lineTo(549, y - 10)
      .strokeColor(color.line)
      .stroke();
    draw("AXIROVA | info@axirova.si | +971 50 135 6639", 46, y, {
      size: 7.5,
      width: 420,
      align: "left",
      ink: color.muted,
      flow: false,
    });
    draw(`${page + 1} / ${range.count}`, 500, y, {
      size: 7.5,
      width: 49,
      align: "right",
      ink: color.muted,
      flow: false,
    });
  }
  doc.end();
  return done;
}
