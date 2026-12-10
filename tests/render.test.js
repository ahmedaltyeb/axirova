import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { writeFile, unlink } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";
import {
  services,
  products,
  industries,
  work,
  insights,
} from "../src/content/catalog.js";

test("every page template renders in English and Arabic", async () => {
  const output = path.resolve(".render-check.mjs");
  const originalStorage = globalThis.localStorage;
  const originalError = console.error;
  // The app is client rendered. Ignore React's expected SSR layout-effect notice
  // in this render-only smoke test while preserving unexpected warnings.
  console.error = (...args) => {
    if (
      !String(args[0]).startsWith(
        "Warning: useLayoutEffect does nothing on the server",
      )
    )
      originalError(...args);
  };
  try {
    const bundle = await build({
      entryPoints: ["tests/renderHarness.jsx"],
      bundle: true,
      write: false,
      platform: "node",
      format: "esm",
      external: ["react", "react/*", "react-dom", "react-dom/*"],
      loader: { ".png": "dataurl", ".svg": "dataurl", ".css": "empty" },
      define: { "import.meta.env": "{}" },
    });
    await writeFile(output, bundle.outputFiles[0].text);
    const { renderPage } = await import(pathToFileURL(output).href);
    const examples = [
      ["/", "Home", {}],
      ["/services/digital-marketing", "DigitalMarketing", {}],
      ["/services/digital-marketing/quote?plan=growth", "MarketingQuote", {}],
      ["/admin/digital-marketing", "MarketingAdmin", {}],
      ["/pricing", "Pricing", {}],
      ["/about", "AboutPage", {}],
      ["/contact", "ContactPage", {}],
      ["/contact?intent=quotation&service=custom-software", "ContactPage", {}],
      ["/request-demo?product=udrive", "ContactPage", { demo: true }],
      ["/request-demo", "ContactPage", { demo: true }],
      ["/calculator", "Calculator", {}],
      ["/privacy", "Legal", { type: "privacy" }],
      ["/terms", "Legal", { type: "terms" }],
      ["/missing", "NotFound", {}],
    ];
    for (const [type, items] of Object.entries({
      services,
      products,
      industries,
      work,
      insights,
    })) {
      examples.push([`/${type}`, "Collection", { type }]);
      for (const item of items)
        examples.push([`/${type}/${item.slug}`, "Collection", { type }]);
      examples.push([`/${type}/unknown`, "Collection", { type }]);
    }
    for (const lang of ["en", "ar"]) {
      globalThis.localStorage = { getItem: () => lang };
      for (const [url, name, props] of examples) {
        const route =
          name === "Collection"
            ? url.split("/").length === 3
              ? `/${props.type}/:slug`
              : `/${props.type}`
            : "*";
        const html = renderPage(name, url, props, route);
        assert.match(html, /<h1[ >]/, `${lang} ${url} must have a heading`);
        assert.ok(html.length > 200, `${lang} ${url} must render content`);
        if (url === "/services/ai-automation") {
          assert.match(html, /class="automation-page"/);
          assert.equal((html.match(/class="auto-solution"/g) || []).length, 10);
          assert.equal((html.match(/aria-controls="automation-stage-detail"/g) || []).length, 8);
          assert.match(html, /id="automation-workflow-detail"/);
          assert.match(html, /source=automation-consultation/);
          assert.match(html, /WhatsApp Business API/);
          assert.doesNotMatch(html, /generic AI robot|client testimonial/i);
        } else {
          assert.doesNotMatch(html, /class="automation-page"/);
        }
        if (url === "/") {
          assert.match(html, /point-of-sale-(en|ar)\.png/);
          assert.doesNotMatch(html, /href="\/work\/rental-workspace"/);
          assert.match(html, /href="\/work\/pharmacy-operations"/);

          assert.match(html, /href="\/products\/pharmadesk"/);
          assert.match(html, /pharmadesk\/dashboard\.webp/);
        }
        if (url === "/pricing") {
          assert.match(html, /id="software-pricing"/);
          assert.match(html, /id="marketing-pricing"/);
          assert.match(html, /href="\/services\/digital-marketing\/quote\?plan=growth"/);
          assert.match(html, /href="\/contact\?intent=quotation&amp;service=custom-software"/);
          assert.match(html, /id="pricing-addons"/);
        }
        if (url === "/about") {
          assert.match(html, /about-hero--photo/);
          assert.match(html, /company-photo-stack/);
          assert.equal((html.match(/role="tab"/g) || []).length, 3);
          assert.match(html, /role="tabpanel"/);
          assert.match(html, /Ahmed Eltyeb Khalifa/);
          assert.match(html, /Altayeb Khalifa/);
        }
        if (url.includes("service=custom-software")) {
          assert.match(html, /enquiry-context/);
          assert.match(html, /name="consent"/);
          assert.match(html, /name="website"/);
        }
        if (url === "/products/udrive") {
          assert.match(html, /workflow-tabs/);
          assert.match(html, /vehicles-preview\.jpg|storefront-preview\.jpg/);
          assert.doesNotMatch(html, /<img[^>]+src="[^"]+\.png"/);
        }
        if (url === "/products/pharmadesk") {
          assert.match(html, /pharmadesk\/dashboard\.webp/);
          assert.match(html, /workflow-tabs/);
          assert.doesNotMatch(html, /pharmaxpsm\.jpg/);
        }
        if (url === "/work") {
          assert.match(html, /href="\/work\/pharmadesk-workspace"/);
        }
        if (url === "/work/pharmadesk-workspace") {
          assert.match(html, /pharmadesk\/dashboard\.webp/);
          assert.match(html, /workflow-tabs/);
          assert.match(html, /href="\/request-demo\?product=pharmadesk"/);
        }
        if (lang === "ar")
          assert.match(html, /[\u0600-\u06ff]/, `${url} must include Arabic`);
      }
    }
  } finally {
    console.error = originalError;
    globalThis.localStorage = originalStorage;
    await unlink(output).catch(() => {});
  }
});
