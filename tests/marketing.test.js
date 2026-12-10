import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import {
  DEFAULT_MARKETING_CONFIG as seed,
  marketingConfigSchema,
  marketingRequestSchema,
  estimateMarketing,
  moneyToFils,
  publicMarketingConfig,
  effectiveStatus,
} from "../shared/marketing.js";
import {
  handleMarketing,
  finalizeMarketingQuote,
  exportMarketingCSV,
} from "../api/marketing.js";
import { passwordHash, readAdminSession } from "../api/marketing-auth.js";
import {
  googleMarketingFixture,
  validMarketingRequest,
} from "./helpers/marketing-fixture.js";
import { marketingCopy } from "../src/content/digitalMarketing.js";

test("department copy has English and Arabic structural parity", () => {
  const shape = (value) =>
    Array.isArray(value)
      ? value.map(shape)
      : value && typeof value === "object"
        ? Object.fromEntries(
            Object.entries(value).map(([key, item]) => [key, shape(item)]),
          )
        : typeof value;
  assert.deepEqual(shape(marketingCopy.en), shape(marketingCopy.ar));
});

test("approved launch prices, billing types, quantities, and integer pricing", () => {
  assert.equal(marketingConfigSchema.safeParse(seed).success, true);
  assert.deepEqual(
    seed.plans.map((p) => p.monthlyFils),
    [69900, 119900, 179900],
  );
  assert.deepEqual(
    seed.addons.map((a) => [a.id, a.priceFils, a.billing]),
    [
      ["seo-basic", 35000, "monthly"],
      ["seo-advanced", 65000, "monthly"],
      ["google-ads", 35000, "monthly"],
      ["meta-ads", 25000, "monthly"],
      ["branding-basic", 45000, "one-time"],
      ["branding-complete", 95000, "one-time"],
      ["content-4", 18000, "per-batch"],
      ["content-8", 32000, "per-batch"],
      ["video-basic", 10000, "per-video"],
      ["video-advanced", 18000, "per-video"],
      ["email-setup", 25000, "one-time"],
      ["email-campaign", 20000, "monthly"],
      ["landing-basic", 65000, "one-time"],
      ["landing-advanced", 120000, "one-time"],
      ["custom", null, "one-time"],
    ],
  );
  const input = validMarketingRequest({
    addons: [
      ["seo-basic", 1],
      ["meta-ads", 1],
      ["email-campaign", 1],
      ["branding-basic", 1],
      ["landing-basic", 1],
      ["email-setup", 1],
      ["content-4", 2],
      ["video-basic", 3],
      ["custom", 1],
    ].map(([id, quantity]) => ({ id, quantity })),
  });
  const estimate = estimateMarketing(input, seed);
  assert.equal(estimate.monthlyFils, 149900);
  assert.equal(estimate.oneTimeFils, 135000);
  assert.equal(estimate.usageFils, 66000);
  assert.equal(estimate.initialSubtotalFils, 350900);
  assert.deepEqual(estimate.pendingAddons, ["custom"]);
  assert.equal(estimate.adBudgetFils, 100000);
  assert.equal(estimate.vatIncluded, false);
  assert.equal(estimate.binding, false);
  assert.equal(moneyToFils("1199.99"), 119999);
  assert.equal(moneyToFils("0.01"), 1);
  for (const value of ["1.001", "-1", "Infinity", "1e4", "1000001"])
    assert.throws(() => moneyToFils(value));
  assert.throws(() =>
    estimateMarketing(
      validMarketingRequest({ platforms: ["facebook", "instagram", "tiktok"] }),
      seed,
    ),
  );
  assert.throws(() =>
    estimateMarketing(
      validMarketingRequest({
        addons: [
          { id: "seo-basic", quantity: 1 },
          { id: "seo-advanced", quantity: 1 },
        ],
      }),
      seed,
    ),
  );
  assert.throws(() =>
    estimateMarketing(
      validMarketingRequest({
        addons: [{ id: "branding-basic", quantity: 2 }],
      }),
      seed,
    ),
  );
  const disabled = structuredClone(seed);
  disabled.plans[0].active = false;
  assert.throws(() => estimateMarketing(validMarketingRequest(), disabled));
  assert.equal(
    "internalNotes" in
      publicMarketingConfig({
        ...seed,
        internalNotes: "private cost information",
      }),
    false,
  );
});

test("all wizard input groups validate on the server", () => {
  const valid = validMarketingRequest();
  assert.equal(marketingRequestSchema.safeParse(valid).success, true);
  for (const change of [
    { company: "" },
    { email: "not-email" },
    { phone: "password" },
    { emirate: "outside" },
    { industry: "" },
    { presence: { ...valid.presence, website: "javascript:alert(1)" } },
    { objectives: [] },
    { languages: [] },
    { platforms: [] },
    { audience: "x" },
    { adBudgetFils: -1 },
    { addons: [{ id: "invented", quantity: 1 }] },
    { consent: false },
  ])
    assert.equal(
      marketingRequestSchema.safeParse({ ...valid, ...change }).success,
      false,
      JSON.stringify(change),
    );
  assert.equal(
    marketingRequestSchema.safeParse({
      ...valid,
      lang: "ar",
      company: "شركة تجريبية",
      contact: "مسؤول التواصل",
      audience: "متسوقون في دبي والشارقة",
    }).success,
    true,
  );
});

test("marketing persistence, notifications, admin authorization, revisions, finalization, and exports", async () => {
  const fixture = googleMarketingFixture();
  const originalFetch = globalThis.fetch;
  const old = { ...process.env };
  let sequence = 0;
  process.env.GOOGLE_APPS_SCRIPT_URL =
    "https://script.google.com/macros/s/test/exec";
  process.env.GOOGLE_APPS_SCRIPT_TOKEN = "test-marketing-secret";
  process.env.MARKETING_ADMIN_EMAIL = "owner@example.com";
  process.env.MARKETING_ADMIN_PASSWORD_HASH = passwordHash(
    "test-password-keep-private",
  );
  process.env.MARKETING_SESSION_SECRET =
    "test-session-secret-that-is-long-enough";
  globalThis.fetch = fixture.fetch;
  async function call({
    resource = "config",
    body,
    params = {},
    cookie,
    csrf,
    ip,
    headers = {},
    method,
  } = {}) {
    const query = new URLSearchParams({ resource, ...params });
    const response = await handleMarketing(
      new Request(`https://example.com/api/marketing?${query}`, {
        method: method || (body ? "POST" : "GET"),
        headers: {
          ...(body ? { "Content-Type": "application/json" } : {}),
          ...(cookie ? { Cookie: cookie } : {}),
          ...(csrf ? { "X-CSRF-Token": csrf } : {}),
          ...headers,
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
      }),
      { ip: ip || `test-${sequence++}` },
    );
    const data = response.headers
      .get("content-type")
      ?.includes("application/json")
      ? await response.json()
      : await response.text();
    return { response, data, status: response.status };
  }
  try {
    const catalog = await call();
    assert.equal(catalog.data.acceptingRequests, true);
    assert.equal(catalog.data.catalog.addons.length, 15);
    assert.equal("internalNotes" in catalog.data.catalog, false);
    assert.equal(fixture.sheets.get("Enquiries").rows.length, 1);
    assert.equal((await call({ resource: "requests" })).status, 401);
    assert.equal((await call({ resource: "admin-config" })).status, 401);
    assert.equal(
      (await call({ resource: "pdf", params: { id: randomUUID() } })).status,
      401,
    );
    assert.equal(
      (
        await call({
          body: {
            action: "login",
            email: "owner@example.com",
            password: "wrong",
          },
        })
      ).status,
      401,
    );
    const login = await call({
      body: {
        action: "login",
        email: "owner@example.com",
        password: "test-password-keep-private",
      },
    });
    assert.equal(login.status, 200);
    const rawCookie = login.response.headers.get("set-cookie");
    assert.match(rawCookie, /HttpOnly; Secure; SameSite=Strict/);
    const cookie = rawCookie.split(";")[0];
    const csrf = login.data.csrf;
    assert.ok(
      readAdminSession(
        new Request("https://example.com", { headers: { cookie } }),
      ),
    );
    assert.equal(
      (await call({ resource: "requests", cookie: cookie + "x" })).status,
      401,
    );
    const request = validMarketingRequest();
    fixture.failRecipient("owner@example.com");
    const submitted = await call({ body: { action: "submit", request } });
    assert.equal(submitted.status, 200);
    assert.equal(submitted.data.notificationsComplete, false);
    assert.ok(submitted.data.reference.startsWith("AXM-"));
    assert.equal("record" in submitted.data, false);
    assert.equal(fixture.sent.length, 1);
    assert.equal(
      (await call({ body: { action: "submit", request } })).data.reference,
      submitted.data.reference,
    );
    assert.equal(fixture.sent.length, 1);
    assert.equal(fixture.sheets.get("MarketingQuotes").rows.length, 2);
    assert.equal(
      (
        await call({
          body: {
            action: "submit",
            request: { ...request, company: "Changed" },
          },
        })
      ).status,
      409,
    );
    let record = (
      await call({
        resource: "request",
        params: { id: request.submissionId },
        cookie,
      })
    ).data.record;
    assert.equal(record.notifications.customer, true);
    assert.equal(record.notifications.owner, false);
    fixture.failRecipient("");
    const retried = await call({
      body: { action: "retry-notifications", id: record.id },
      cookie,
      csrf,
    });
    assert.equal(retried.data.record.notifications.owner, true);
    assert.equal(fixture.sent.length, 2);
    assert.equal(
      (
        await call({
          body: {
            action: "update-request",
            id: record.id,
            expectedVersion: 1,
            update: {
              status: "under-review",
              internalNotes: "PRIVATE INTERNAL NOTE",
            },
          },
          cookie,
          csrf: "wrong",
        })
      ).status,
      403,
    );
    const updated = await call({
      body: {
        action: "update-request",
        id: record.id,
        expectedVersion: 1,
        update: {
          status: "under-review",
          internalNotes: "PRIVATE INTERNAL NOTE",
        },
      },
      cookie,
      csrf,
    });
    assert.equal(updated.status, 200);
    record = updated.data.record;
    assert.equal(record.version, 2);
    assert.equal(
      (
        await call({
          body: {
            action: "update-request",
            id: record.id,
            expectedVersion: 1,
            update: { status: "rejected", internalNotes: "" },
          },
          cookie,
          csrf,
        })
      ).status,
      409,
    );
    assert.equal(
      (await call({ resource: "pdf", params: { id: record.id }, cookie }))
        .status,
      409,
    );
    const officialInput = {
      baseMonthlyFils: 69900,
      lines: [],
      vatApplicable: false,
      vatRateBps: 0,
      expiresAt: new Date(Date.now() + 14 * 86400000).toISOString(),
      terms: seed.terms,
    };
    const issued = await call({
      body: {
        action: "finalize",
        id: record.id,
        expectedVersion: record.version,
        quotation: officialInput,
      },
      cookie,
      csrf,
    });
    assert.equal(issued.status, 200);
    record = issued.data.record;
    assert.equal(record.official.totalFils, 69900);
    assert.equal(record.official.documentType, "official-quotation");
    assert.equal(
      record.status,
      "under-review",
      "Generating a PDF does not claim it was sent",
    );
    const filtered = await call({
      resource: "requests",
      params: { status: "under-review", plan: "launch" },
      cookie,
    });
    assert.equal(filtered.data.total, 1);
    assert.equal(filtered.data.records[0].company, request.company);
    const csv = await call({ resource: "export", cookie });
    assert.equal(csv.status, 200);
    assert.ok(csv.data.includes(request.company));
    assert.equal(csv.data.includes("PRIVATE INTERNAL NOTE"), false);
    const config = (await call({ resource: "admin-config", cookie })).data
      .config;
    config.plans[0].monthlyFils = 79900;
    config.internalNotes = "SECRET PRICING NOTE";
    assert.equal(
      (await call({ body: { action: "save-config", config }, cookie, csrf }))
        .data.config.revision,
      2,
    );
    assert.equal(
      (await call({ body: { action: "save-config", config }, cookie, csrf }))
        .status,
      409,
    );
    const publicConfig = await call();
    assert.equal(publicConfig.data.catalog.plans[0].monthlyFils, 79900);
    assert.equal(
      JSON.stringify(publicConfig.data).includes("SECRET PRICING NOTE"),
      false,
    );
    assert.equal(
      (
        await call({
          body: { action: "submit", request: validMarketingRequest() },
        })
      ).status,
      409,
      "Stale price revision must be reviewed",
    );
    assert.equal(
      (await call({ body: { action: "submit", request } })).data.estimate
        .monthlyFils,
      69900,
      "Idempotent retry preserves original prices",
    );
    assert.equal(
      (
        await call({
          body: {
            action: "submit",
            request: validMarketingRequest({ configRevision: 2 }),
          },
          headers: { origin: "https://evil.example" },
        })
      ).status,
      403,
    );
    assert.equal(
      (
        await call({
          body: {
            action: "submit",
            request: validMarketingRequest({ configRevision: 2 }),
          },
          headers: { origin: "malformed" },
        })
      ).status,
      403,
    );
    assert.equal(
      (
        await call({
          body: {
            action: "submit",
            request: validMarketingRequest({
              configRevision: 2,
              consent: false,
            }),
          },
        })
      ).status,
      400,
    );
    for (let i = 0; i < 8; i++)
      assert.equal(
        (
          await call({
            body: {
              action: "login",
              email: "owner@example.com",
              password: "wrong",
            },
            ip: "login-limit",
          })
        ).status,
        401,
      );
    assert.equal(
      (
        await call({
          body: {
            action: "login",
            email: "owner@example.com",
            password: "wrong",
          },
          ip: "login-limit",
        })
      ).status,
      429,
    );
    assert.equal(fixture.sheets.get("Enquiries").rows.length, 1);
  } finally {
    globalThis.fetch = originalFetch;
    for (const key of Object.keys(process.env))
      if (!(key in old)) delete process.env[key];
    Object.assign(process.env, old);
  }
});

test("official totals, expiry, and CSV formula protection", () => {
  const input = validMarketingRequest({
    addons: [
      { id: "content-8", quantity: 2 },
      { id: "seo-basic", quantity: 1 },
    ],
  });
  const record = {
    reference: "AXM-TEST",
    request: input,
    estimate: estimateMarketing(input, seed),
    status: "quotation-sent",
    documentCount: 0,
  };
  const settings = {
    baseMonthlyFils: 69900,
    lines: [
      { id: "content-8", unitFils: 32000 },
      { id: "seo-basic", unitFils: 35000 },
    ],
    vatApplicable: true,
    vatRateBps: 500,
    expiresAt: new Date(Date.now() + 86400000).toISOString(),
    terms: seed.terms,
  };
  const official = finalizeMarketingQuote(record, settings);
  assert.equal(official.monthlyFils, 104900);
  assert.equal(official.usageFils, 64000);
  assert.equal(official.subtotalFils, 168900);
  assert.equal(official.vatFils, 8445);
  assert.equal(official.totalFils, 177345);
  assert.throws(() =>
    finalizeMarketingQuote(record, { ...settings, lines: [] }),
  );
  assert.throws(() =>
    finalizeMarketingQuote(record, {
      ...settings,
      expiresAt: "2020-01-01T00:00:00.000Z",
    }),
  );
  assert.equal(
    effectiveStatus({
      ...record,
      official: { expiresAt: "2020-01-01T00:00:00Z" },
    }),
    "expired",
  );
  assert.equal(
    effectiveStatus({
      ...record,
      status: "approved",
      official: { expiresAt: "2020-01-01T00:00:00Z" },
    }),
    "approved",
  );
  const csv = exportMarketingCSV([
    {
      company: ' =HYPERLINK("x")',
      reference: "AXM-TEST",
      contact: "+cmd",
      email: "test@example.com",
      phone: "0000",
      monthlyFils: 0,
      oneTimeFils: 0,
      usageFils: 0,
      adBudgetFils: 0,
    },
  ]);
  assert.ok(csv.includes("\"' =HYPERLINK"));
  assert.ok(csv.includes('"\'+cmd"'));
});
