import { z } from "zod";
import {
  DEFAULT_MARKETING_CONFIG,
  marketingConfigSchema,
  marketingRequestSchema,
  publicMarketingConfig,
  estimateMarketing,
  effectiveStatus,
  STATUSES,
  PLAN_IDS,
} from "../shared/marketing.js";
import { marketingStore, MarketingStoreError } from "./marketing-store.js";
import {
  authConfigured,
  passwordMatches,
  createAdminSession,
  readAdminSession,
  csrfValid,
  logoutCookie,
  ipKey,
  fingerprint,
} from "./marketing-auth.js";

const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};
const json = (value, status = 200, extra = {}) =>
  new Response(JSON.stringify(value), {
    status,
    headers: { ...headers, "Content-Type": "application/json", ...extra },
  });
const idSchema = z.string().uuid();
const localLimits = new Map();
function localAllowed(ip, limit) {
  const now = Date.now();
  for (const [key, value] of localLimits)
    if (value.until < now) localLimits.delete(key);
  const entry = localLimits.get(ip) || { count: 0, until: now + 600000 };
  if (
    entry.count >= limit ||
    (!localLimits.has(ip) && localLimits.size >= 10000)
  )
    return false;
  entry.count++;
  localLimits.set(ip, entry);
  return true;
}
async function rateLimit(ip, kind) {
  if (!localAllowed(`${kind}:${ip}`, kind === "login" ? 8 : 6)) return false;
  return (
    await marketingStore("rate", {
      key: ipKey(ip, kind),
      limit: kind === "login" ? 8 : 6,
      windowMs: 600000,
    })
  ).allowed;
}
async function getConfig() {
  const result = await marketingStore("config.get", {
    seed: DEFAULT_MARKETING_CONFIG,
  });
  return marketingConfigSchema.parse(result.config);
}
function safeRecord(record) {
  return { ...record, effectiveStatus: effectiveStatus(record) };
}
const csvCell = (value) => {
  const text = String(value ?? "");
  const safe = /^\s*[=+\-@]|^[\t\r]/.test(text) ? "'" + text : text;
  return `"${safe.replaceAll('"', '""')}"`;
};
export function exportMarketingCSV(records) {
  const rows = [
    [
      "Reference",
      "Company",
      "Contact",
      "Email",
      "Phone",
      "Emirate",
      "Industry",
      "Plan",
      "Status",
      "Created",
      "Monthly AED",
      "One-time AED",
      "Batch/video AED",
      "Ad budget AED",
      "Expiry",
      "Notification status",
    ],
  ];
  for (const r of records)
    rows.push([
      r.reference,
      r.company,
      r.contact,
      r.email,
      r.phone,
      r.emirate,
      r.industry,
      r.planId,
      r.effectiveStatus || r.status,
      r.createdAt,
      r.monthlyFils / 100,
      r.oneTimeFils / 100,
      r.usageFils / 100,
      r.adBudgetFils / 100,
      r.expiresAt || "",
      r.notificationsComplete ? "Complete" : "Pending",
    ]);
  return "\ufeff" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
}
const officialSchema = z.object({
  baseMonthlyFils: z.number().int().min(0).max(100000000),
  lines: z
    .array(
      z.object({
        id: z.string().max(60),
        unitFils: z.number().int().min(0).max(100000000),
      }),
    )
    .max(20),
  vatApplicable: z.boolean(),
  vatRateBps: z.number().int().min(0).max(10000),
  expiresAt: z.string().datetime(),
  terms: z.object({
    en: z.string().trim().min(10).max(3000),
    ar: z.string().trim().min(10).max(3000),
  }),
});
export function finalizeMarketingQuote(record, settings, now = Date.now()) {
  const input = officialSchema.parse(settings);
  if (
    Date.parse(input.expiresAt) <= now ||
    Date.parse(input.expiresAt) > now + 90 * 86400000
  )
    throw new Error("Invalid expiry");
  if (
    input.lines.length !== record.estimate.lines.length ||
    new Set(input.lines.map((l) => l.id)).size !== input.lines.length
  )
    throw new Error("Invalid line items");
  const lines = record.estimate.lines.map((line) => {
    const price = input.lines.find((l) => l.id === line.id);
    if (!price) throw new Error("Missing final price");
    return {
      ...line,
      unitFils: price.unitFils,
      amountFils: price.unitFils * line.quantity,
    };
  });
  const monthlyFils =
    input.baseMonthlyFils +
    lines.reduce(
      (sum, l) => sum + (l.billing === "monthly" ? l.amountFils : 0),
      0,
    );
  const oneTimeFils = lines.reduce(
    (sum, l) => sum + (l.billing === "one-time" ? l.amountFils : 0),
    0,
  );
  const usageFils = lines.reduce(
    (sum, l) =>
      sum + (["per-batch", "per-video"].includes(l.billing) ? l.amountFils : 0),
    0,
  );
  const subtotalFils = monthlyFils + oneTimeFils + usageFils;
  const vatRateBps = input.vatApplicable ? input.vatRateBps : 0;
  const vatFils = Math.round((subtotalFils * vatRateBps) / 10000);
  return {
    ...record.estimate,
    ...input,
    lines,
    monthlyFils,
    oneTimeFils,
    usageFils,
    subtotalFils,
    vatRateBps,
    vatFils,
    totalFils: subtotalFils + vatFils,
    pendingAddons: [],
    documentType: "official-quotation",
    number: `${record.reference}-Q${(record.documentCount || 0) + 1}`,
    issuedAt: new Date(now).toISOString(),
    issuedBy: process.env.MARKETING_ADMIN_EMAIL,
  };
}
export async function handleMarketing(
  request,
  { ip = "unknown", store = marketingStore } = {},
) {
  const url = new URL(request.url);
  const resource = url.searchParams.get("resource") || "config";
  const session = readAdminSession(request);
  try {
    if (request.method === "GET") {
      if (resource === "config") {
        try {
          return json({
            catalog: publicMarketingConfig(await getConfig()),
            acceptingRequests: true,
          });
        } catch {
          return json({
            catalog: publicMarketingConfig(DEFAULT_MARKETING_CONFIG),
            acceptingRequests: false,
          });
        }
      }
      if (resource === "session")
        return json({
          authenticated: !!session,
          ...(session ? { csrf: session.csrf, email: session.email } : {}),
        });
      if (!session) return json({ error: "unauthorized" }, 401);
      if (resource === "admin-config")
        return json({ config: await getConfig() });
      if (["requests", "export"].includes(resource)) {
        const status = url.searchParams.get("status") || "";
        const plan = url.searchParams.get("plan") || "";
        if (
          (status && !STATUSES.includes(status)) ||
          (plan && !PLAN_IDS.includes(plan))
        )
          return json({ error: "invalid_filter" }, 400);
        const page = Math.max(
          1,
          Math.min(10000, Number(url.searchParams.get("page")) || 1),
        );
        const result = await store("list", {
          status,
          plan,
          page,
          export: resource === "export",
        });
        if (resource === "export")
          return new Response(exportMarketingCSV(result.records), {
            headers: {
              ...headers,
              "Content-Type": "text/csv; charset=utf-8",
              "Content-Disposition":
                'attachment; filename="axirova-marketing-quotes.csv"',
            },
          });
        return json(result);
      }
      if (["request", "pdf"].includes(resource)) {
        const id = idSchema.parse(url.searchParams.get("id"));
        const { record } = await store("get", { id });
        if (resource === "pdf") {
          if (!record.official)
            return json({ error: "quotation_not_finalized" }, 409);
          const { generateMarketingPDF } = await import("./marketing-pdf.js");
          const bytes = await generateMarketingPDF(safeRecord(record));
          return new Response(new Uint8Array(bytes), {
            headers: {
              ...headers,
              "Content-Type": "application/pdf",
              "Content-Disposition": `attachment; filename="${record.official.number}.pdf"`,
            },
          });
        }
        return json({ record: safeRecord(record) });
      }
      return json({ error: "not_found" }, 404);
    }
    if (request.method !== "POST")
      return json({ error: "method_not_allowed" }, 405, { Allow: "GET, POST" });
    const origin = request.headers.get("origin");
    if (origin) {
      try {
        if (new URL(origin).host !== url.host)
          return json({ error: "origin_rejected" }, 403);
      } catch {
        return json({ error: "origin_rejected" }, 403);
      }
    }
    if (
      !String(request.headers.get("content-type")).startsWith(
        "application/json",
      )
    )
      return json({ error: "json_required" }, 415);
    if (Number(request.headers.get("content-length")) > 60000)
      return json({ error: "payload_too_large" }, 413);
    const text = await request.text();
    if (Buffer.byteLength(text) > 60000)
      return json({ error: "payload_too_large" }, 413);
    const body = JSON.parse(text);
    if (body.action === "login") {
      if (!authConfigured())
        return json({ error: "admin_not_configured" }, 503);
      if (!(await rateLimit(ip, "login")))
        return json({ error: "rate_limited" }, 429, { "Retry-After": "600" });
      const credentials = z
        .object({
          email: z.string().email().max(254),
          password: z.string().min(1).max(200),
        })
        .parse(body);
      if (
        credentials.email.toLowerCase() !==
          process.env.MARKETING_ADMIN_EMAIL.toLowerCase() ||
        !passwordMatches(
          credentials.password,
          process.env.MARKETING_ADMIN_PASSWORD_HASH,
        )
      )
        return json({ error: "invalid_credentials" }, 401);
      const auth = createAdminSession();
      return json(
        {
          authenticated: true,
          csrf: auth.csrf,
          email: process.env.MARKETING_ADMIN_EMAIL,
        },
        200,
        { "Set-Cookie": auth.cookie },
      );
    }
    if (body.action === "logout") {
      if (session && !csrfValid(request, session))
        return json({ error: "csrf_rejected" }, 403);
      return json({ ok: true }, 200, { "Set-Cookie": logoutCookie });
    }
    if (body.action === "submit") {
      if (body.request?.website) return json({ error: "invalid_request" }, 400);
      if (!(await rateLimit(ip, "submit")))
        return json({ error: "rate_limited" }, 429, { "Retry-After": "600" });
      const input = marketingRequestSchema.parse(body.request);
      const config = await getConfig();
      const estimate = estimateMarketing(input, config);
      const now = new Date();
      const record = {
        schemaVersion: 1,
        id: input.submissionId,
        reference: `AXM-${now.toISOString().slice(0, 10).replaceAll("-", "")}-${input.submissionId.replaceAll("-", "").slice(0, 12).toUpperCase()}`,
        version: 1,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
        status: "new",
        request: input,
        estimate,
        internalNotes: "",
        documentCount: 0,
        history: [],
        notifications: { owner: false, customer: false },
      };
      const result = await store("create", {
        record,
        fingerprint: fingerprint(input),
        expectedConfigRevision: input.configRevision,
      });
      return json({
        ok: true,
        reference: result.record.reference,
        estimate: result.record.estimate,
        notificationsComplete: !!(
          result.record.notifications.owner &&
          result.record.notifications.customer
        ),
      });
    }
    if (!session) return json({ error: "unauthorized" }, 401);
    if (!csrfValid(request, session))
      return json({ error: "csrf_rejected" }, 403);
    if (body.action === "save-config") {
      const config = marketingConfigSchema.parse(body.config);
      if (Buffer.byteLength(JSON.stringify(config)) > 40000)
        return json({ error: "catalog_too_large" }, 400);
      return json(
        await store("config.save", {
          config,
          expectedRevision: config.revision,
          actor: session.email,
        }),
      );
    }
    const id = idSchema.parse(body.id);
    if (body.action === "retry-notifications")
      return json(await store("notify", { id }));
    const expectedVersion = z
      .number()
      .int()
      .positive()
      .parse(body.expectedVersion);
    if (body.action === "update-request") {
      const update = z
        .object({
          status: z.enum(STATUSES),
          internalNotes: z.string().max(3000),
        })
        .parse(body.update);
      return json(
        await store("update", {
          id,
          expectedVersion,
          update,
          actor: session.email,
        }),
      );
    }
    if (body.action === "finalize") {
      const { record } = await store("get", { id });
      const official = finalizeMarketingQuote(record, body.quotation);
      return json(
        await store("update", {
          id,
          expectedVersion,
          update: { official },
          actor: session.email,
        }),
      );
    }
    return json({ error: "not_found" }, 404);
  } catch (error) {
    if (
      error instanceof z.ZodError ||
      error instanceof SyntaxError ||
      [
        "Plan unavailable",
        "Platform limit exceeded",
        "Add-on unavailable",
        "Invalid quantity",
        "Select only one variant per service",
        "Invalid expiry",
        "Invalid line items",
        "Missing final price",
      ].includes(error.message)
    )
      return json({ error: "invalid_request" }, 400);
    if (error instanceof MarketingStoreError) {
      const status = ["conflict", "config_changed", "id_conflict"].includes(
        error.code,
      )
        ? 409
        : error.code === "not_found"
          ? 404
          : error.code === "rate_limited"
            ? 429
            : 503;
      return json({ error: error.code }, status);
    }
    console.error(`[marketing] unexpected ${error?.name || "error"}`);
    return json({ error: "temporarily_unavailable" }, 503);
  }
}
// Vercel adapter; Netlify calls the same Web Request handler directly.
export default async function marketing(req, res) {
  const host = req.headers.host || "localhost";
  const request = new Request(`https://${host}${req.url}`, {
    method: req.method,
    headers: req.headers,
    ...(["GET", "HEAD"].includes(req.method)
      ? {}
      : {
          body:
            typeof req.body === "string"
              ? req.body
              : JSON.stringify(req.body || {}),
        }),
  });
  const response = await handleMarketing(request, {
    ip:
      req.headers["x-vercel-forwarded-for"] ||
      req.socket?.remoteAddress ||
      "unknown",
  });
  for (const [name, value] of response.headers) res.setHeader(name, value);
  res.status(response.status).send(Buffer.from(await response.arrayBuffer()));
}
