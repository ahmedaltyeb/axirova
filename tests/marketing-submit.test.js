// Marketing quote submission: validation, delivery to the Apps Script store, failure handling and secret safety.
// Uses the simulated Apps Script fixture: no network, no real sheet, no real email.
import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { build } from "esbuild";
import { writeFile, unlink } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { handleMarketing } from "../api/marketing.js";
import { MARKETING_STORE_TIMEOUT_MS } from "../api/marketing-store.js";
import {
  googleMarketingFixture,
  validMarketingRequest,
} from "./helpers/marketing-fixture.js";
import { marketingCopy } from "../src/content/digitalMarketing.js";

const TOKEN = "test-marketing-secret";
const URL_OK = "https://script.google.com/macros/s/test-deployment/exec";

async function withEnv(env, fetchImpl, fn) {
  const oldEnv = { ...process.env };
  const oldFetch = globalThis.fetch;
  const oldError = console.error;
  const logs = [];
  const calls = [];
  delete process.env.GOOGLE_APPS_SCRIPT_URL;
  delete process.env.GOOGLE_APPS_SCRIPT_TOKEN;
  Object.assign(process.env, env);
  globalThis.fetch = async (url, options) => {
    calls.push({ url: String(url), options });
    return fetchImpl(url, options);
  };
  console.error = (...args) => logs.push(args.join(" "));
  try {
    return await fn({ logs, calls });
  } finally {
    process.env = oldEnv;
    globalThis.fetch = oldFetch;
    console.error = oldError;
  }
}
let ipSequence = 0;
async function call(body) {
  const response = await handleMarketing(
    new Request(
      `https://example.com/api/marketing?resource=${body ? "request" : "config"}`,
      body
        ? {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          }
        : {},
    ),
    { ip: `submit-test-${ipSequence++}` },
  );
  const text = await response.text();
  return { status: response.status, text, data: JSON.parse(text) };
}
const submit = (request) => call({ action: "submit", request });
const configured = { GOOGLE_APPS_SCRIPT_URL: URL_OK, GOOGLE_APPS_SCRIPT_TOKEN: TOKEN };
const quotes = (fixture) =>
  (fixture.sheets.get("MarketingQuotes")?.rows.length || 1) - 1;
function assertNoSecrets(...texts) {
  for (const text of texts.flat()) {
    assert.doesNotMatch(text, new RegExp(TOKEN), "token must not leak");
    assert.doesNotMatch(text, /test-deployment/, "endpoint must not leak");
  }
}

test("valid submission is saved once and acknowledged by email", async () => {
  const fixture = googleMarketingFixture();
  await withEnv(configured, fixture.fetch, async ({ logs, calls }) => {
    const config = await call();
    assert.equal(config.status, 200);
    assert.equal(config.data.acceptingRequests, true);
    const request = validMarketingRequest();
    const result = await submit(request);
    assert.equal(result.status, 200);
    assert.equal(result.data.ok, true);
    assert.match(result.data.reference, /^AXM-\d{8}-[0-9A-F]{12}$/);
    assert.equal(result.data.notificationsComplete, true);
    assert.equal(quotes(fixture), 1);
    const stored = JSON.parse(fixture.sheets.get("MarketingQuotes").rows[1][6]);
    assert.equal(stored.id, request.submissionId);
    assert.equal(stored.request.email, "customer@example.com");
    assert.equal(stored.notifications.owner, true);
    assert.equal(stored.notifications.customer, true);
    assert.deepEqual(
      fixture.sent.map((m) => m.to).sort(),
      ["customer@example.com", "owner@example.com"],
    );
    assert.equal(fixture.sheets.get("Enquiries").rows.length, 1, "enquiries untouched");
    for (const c of calls) {
      assert.equal(c.url, URL_OK);
      assert.ok(c.options.signal, "every store call has a timeout");
    }
    assertNoSecrets(config.text, result.text, logs);
  });
});

test("required fields and invalid email are rejected before anything is stored", async () => {
  const fixture = googleMarketingFixture();
  await withEnv(configured, fixture.fetch, async () => {
    for (const change of [
      { company: "" },
      { contact: "" },
      { phone: "" },
      { audience: "" },
      { platforms: [] },
      { consent: false },
      { email: "" },
      { email: "not-an-email" },
      { email: "name@" },
    ]) {
      const result = await submit(validMarketingRequest(change));
      assert.equal(result.status, 400, JSON.stringify(change));
      assert.equal(result.data.error, "invalid_request");
    }
    assert.equal(quotes(fixture), 0);
    assert.equal(fixture.sent.length, 0);
  });
});

test("missing or malformed configuration closes the form without calling Google", async () => {
  for (const [env, reason] of [
    [{}, "not_configured: URL and token missing"],
    [{ GOOGLE_APPS_SCRIPT_TOKEN: TOKEN }, "not_configured: URL missing"],
    [{ GOOGLE_APPS_SCRIPT_URL: URL_OK }, "not_configured: token missing"],
    [{ ...configured, GOOGLE_APPS_SCRIPT_URL: "script.google.com/macros/s/x/exec" }, "invalid_endpoint: not a URL"],
    [{ ...configured, GOOGLE_APPS_SCRIPT_URL: "https://script.google.com/macros/s/test-deployment/dev" }, "invalid_endpoint"],
    [{ ...configured, GOOGLE_APPS_SCRIPT_URL: "https://script.google.com/a/macros/example.com/s/test-deployment/exec" }, "invalid_endpoint"],
  ]) {
    await withEnv(env, () => assert.fail("fetch must not run"), async ({ logs, calls }) => {
      const config = await call();
      assert.equal(config.status, 200);
      assert.equal(config.data.acceptingRequests, false);
      assert.ok(config.data.catalog.plans.length > 0, "plans still shown");
      const result = await submit(validMarketingRequest());
      assert.equal(result.status, 503);
      assert.equal(result.data.error, "unavailable");
      assert.equal(calls.length, 0);
      assert.ok(logs.some((l) => l.includes(reason)), `${reason} logged: ${logs}`);
      assertNoSecrets(config.text, result.text, logs);
    });
  }
});

test("Apps Script failures return 503, never a validation error or false success", async () => {
  const html = async () => ({
    ok: true,
    status: 200,
    json: async () => {
      throw new SyntaxError("Unexpected token <");
    },
  });
  for (const [name, impl, code, reason] of [
    ["HTTP 500", async () => ({ ok: false, status: 500 }), "unavailable", "upstream_http_error (HTTP 500)"],
    ["HTTP 404 (deployment removed)", async () => ({ ok: false, status: 404 }), "unavailable", "upstream_http_error (HTTP 404)"],
    ["HTML sign-in page", html, "unavailable", "invalid_response"],
    ["script exception", async () => ({ ok: true, json: async () => ({ module: "marketing-v1", ok: false, code: "unavailable" }) }), "unavailable", "apps_script_error"],
    ["old script version or wrong token", async () => ({ ok: true, json: async () => ({ ok: false, saved: false, emailSent: false }) }), "module_not_deployed", "module_not_deployed"],
  ]) {
    await withEnv(configured, impl, async ({ logs }) => {
      const config = await call();
      assert.equal(config.data.acceptingRequests, false, name);
      const result = await submit(validMarketingRequest());
      assert.equal(result.status, 503, name);
      assert.equal(result.data.error, code, name);
      assert.ok(logs.some((l) => l.includes(reason)), `${name}: ${logs}`);
      assertNoSecrets(result.text, logs);
    });
  }
});

test("network timeout and connection errors return 503 within the platform limit", async () => {
  assert.ok(MARKETING_STORE_TIMEOUT_MS < 10000, "below Netlify's 10 s function limit");
  for (const [error, reason] of [
    [new DOMException("The operation was aborted due to timeout", "TimeoutError"), "timeout"],
    [new TypeError("fetch failed"), "network_error"],
  ]) {
    await withEnv(configured, async () => { throw error; }, async ({ logs }) => {
      const result = await submit(validMarketingRequest());
      assert.equal(result.status, 503);
      assert.equal(result.data.error, "unavailable");
      assert.ok(logs.some((l) => l.includes(reason)), logs.join());
    });
  }
});

test("duplicate submissions with the same ID store one request and send one set of emails", async () => {
  const fixture = googleMarketingFixture();
  await withEnv(configured, fixture.fetch, async () => {
    const request = validMarketingRequest();
    const first = await submit(request);
    const retry = await submit(request);
    assert.equal(first.status, 200);
    assert.equal(retry.status, 200);
    assert.equal(retry.data.reference, first.data.reference);
    assert.equal(quotes(fixture), 1);
    assert.equal(fixture.sent.length, 2, "no repeated emails");
    const reused = await submit({ ...request, company: "Different Company" });
    assert.equal(reused.status, 409);
    assert.equal(reused.data.error, "id_conflict");
    assert.equal(quotes(fixture), 1);
    const honeypot = await submit(validMarketingRequest({ website: "spam" }));
    assert.equal(honeypot.status, 400);
    assert.equal(quotes(fixture), 1);
  });
});

test("browser client shows the right message for each outcome", async () => {
  const out = path.resolve(`tests/.marketing-client-${randomUUID()}.mjs`);
  const result = await build({
    entryPoints: ["src/components/digital-marketing/MarketingComponents.jsx"],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    packages: "external",
    jsx: "automatic",
    loader: { ".js": "jsx" },
    logLevel: "silent",
  });
  await writeFile(out, result.outputFiles[0].text);
  const oldFetch = globalThis.fetch;
  try {
    const { marketingAPI, marketingError } = await import(pathToFileURL(out).href);
    for (const lang of ["en", "ar"]) {
      const m = marketingCopy[lang];
      const error = (status, message) => Object.assign(new Error(message), { status });
      assert.equal(marketingError(error(429, "rate_limited"), m), m.rate);
      assert.equal(marketingError(error(409, "id_conflict"), m), m.conflict);
      assert.equal(marketingError(error(400, "invalid_request"), m), m.invalid);
      assert.equal(marketingError(error(503, "unavailable"), m), m.error);
      assert.equal(marketingError(error(502, "unavailable"), m), m.error);
      assert.ok(m.success && m.unavailable && m.error);
    }
    globalThis.fetch = async () => new Response("<html>Function timed out</html>", { status: 502, headers: { "Content-Type": "text/html" } });
    await assert.rejects(marketingAPI("request", { action: "submit" }), (e) => e.status === 502 && e.message === "unavailable");
    globalThis.fetch = async () => new Response(JSON.stringify({ error: "rate_limited" }), { status: 429 });
    await assert.rejects(marketingAPI("request", { action: "submit" }), (e) => e.status === 429);
    globalThis.fetch = async () => new Response(JSON.stringify({ ok: true, reference: "AXM-1" }), { status: 200 });
    assert.equal((await marketingAPI("request", { action: "submit" })).reference, "AXM-1");
  } finally {
    globalThis.fetch = oldFetch;
    await unlink(out);
  }
});

test("no Apps Script secret reaches browser code", async () => {
  const { readFile, readdir } = await import("node:fs/promises");
  const files = [];
  async function walk(dir) {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (/\.(jsx?|mjs)$/.test(e.name)) files.push(p);
    }
  }
  await walk("src");
  for (const f of files) {
    const text = await readFile(f, "utf8");
    assert.doesNotMatch(text, /GOOGLE_APPS_SCRIPT|MARKETING_ADMIN|MARKETING_SESSION|WEBHOOK_TOKEN/, f);
  }
});
