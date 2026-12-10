# AXIROVA — SEO, AEO and GEO verification

Date: 10 December 2026. Read-only checks with `curl`, Node fetch scripts and a Chromium browser. Nothing was changed, committed, deployed or submitted.

## Headline finding

**PR #3 is not deployed.** `https://axirova.si` still serves the 7 December manual upload. The SEO work (104 pre-rendered pages, hreflang, structured data, new sitemap and llms.txt) exists only on the PR #3 preview. This report therefore covers two targets:

| Target | What it is | Commit |
|---|---|---|
| Production `https://axirova.si` | Netlify manual (patch) upload, asset names dated 2026-12-06/07 | No commit SHA: it was uploaded, not built from Git. `origin/main` is `01a1a86`, which is not what is served. The Netlify deploy ID is needed to tie it to source. |
| Release candidate `https://deploy-preview-3--axirova.netlify.app` | Netlify deploy preview of PR #3 | `1d4eba7` (branch head; preview contains the consent banner added in that commit) |

The preview sends `X-Robots-Tag: noindex` (Netlify default for previews), so it is not indexable; its canonicals all point to `https://axirova.si`, which is correct for after the merge.

## 1. Verified results

### Production (axirova.si today)

- HTTPS enforced; `http://axirova.si` and `https://www.axirova.si` 301 to `https://axirova.si/`.
- robots.txt allows all crawlers, blocks `/api/` and `/admin/`, names the sitemap.
- Googlebot, Bingbot, GPTBot and PerplexityBot user agents all receive 200.
- After JavaScript runs, pages set their own title, description, self-canonical and `index, follow`; the 404 view sets `noindex`.

### Release candidate (PR #3 preview)

- Sitemap: 82 URLs (41 English, 41 Arabic), 246 hreflang annotations (en, ar, x-default on every URL).
- All 82 sitemap URLs return **200 with no redirect**, a self-referencing canonical on `https://axirova.si`, `index, follow`, an `<h1>`, the correct `lang`/`dir`, and x-default hreflang.
- **No duplicate titles and no duplicate descriptions** across the 82 pages.
- Content is present in the HTML before JavaScript (pre-rendered); no reliance on crawler rendering.
- Unknown URLs (`/does-not-exist-xyz`, `/insights/x`, `/ar/nope`) return **HTTP 404** with `noindex`.
- `/about/` 301 to `/about`; `/ar` 301 to `/ar/`.
- Private and transactional pages are `noindex, follow` and excluded from the sitemap: `/admin/digital-marketing`, `/services/digital-marketing/quote`, `/privacy`, `/terms` (the last two while they are drafts). robots.txt also blocks `/admin/` and `/ar/admin/`.
- Draft insight articles are not in the sitemap.
- robots.txt does not block Googlebot, Bingbot or AI crawlers.
- llms.txt uses the correct domain and address, lists all services and products with links, and separates actual screenshots from concept illustrations.
- Structured data, checked on home, services, products and work pages in both languages:
  - One consistent `Organization` (`AXIROVA AI Solutions & Quality Assurance`, alternate name `Axirova Technology`, Dubai, AE, email, phone, three social profiles) linked by `@id` from `WebSite`, `WebPage`, `Service`, `SoftwareApplication`, `BreadcrumbList`.
  - `FAQPage` questions are all visible on the page (home 4/4, AI automation 4/4 in English and Arabic).
  - No ratings, reviews, prices, awards or customer counts in markup, so nothing in the markup claims more than the page shows.

## 2. Failed checks

### Production (resolved by deploying PR #3)

| # | Check | Result |
|---|---|---|
| P1 | Server HTML per URL | Every URL returns the same 2,327-byte shell titled "Axirova Technology" with an empty `<div id="root">`; content and metadata exist only after JavaScript. |
| P2 | 404 status | Unknown URLs return **HTTP 200** (soft 404); the page is only marked `noindex` after JavaScript runs. |
| P3 | Arabic URLs and hreflang | No `/ar/` URLs; the language switch is a button, so Arabic content cannot be indexed separately. No hreflang. |
| P4 | Sitemap | 47 English URLs only; includes the transactional `/services/digital-marketing/quote`; product slug still `pharmaxpsm`. |
| P5 | llms.txt | Gives the website as `https://axirova.ae` and contact links on that domain; lists products not on the site (Restaurant Insight Hub, Real Estate Hub, AI Automation Hub, ERP Suite) and industries the site does not cover. **Misinforms AI systems today.** |
| P6 | Duplicate host | `https://axirova.netlify.app` serves the same site with 200 and no redirect to `axirova.si`. |
| P7 | Structured data | Rendered page has an Organization with the old name only; one script with no top-level `@type`. |

### Release candidate (still present after merge)

| # | Check | Result |
|---|---|---|
| R1 | Thin indexable pages | Industry pages 61–111 words, work pages 90–167 words, concept product pages 109–112 words (main content). Several contain placeholder text that is indexable: "Screenshots will be added as approved assets become available" (work pages), "Product capabilities and availability will be confirmed in your demo" (Fleet, OS, SolarERP), "Editorial placeholders awaiting review" (`/insights`). |
| R2 | Meta description length | 44 of 82 descriptions fall outside 70–165 characters: most service, industry and concept product descriptions are 17–60 characters; four work descriptions are 167–236 characters. |
| R3 | Product URL | PharmaDesk lives at `/products/pharmaxpsm` (old product name in the URL). |
| R4 | Sitemap `lastmod` | No `lastmod` values. |
| R5 | `www` over HTTP | `http://www.axirova.si` → `https://www.axirova.si` → `https://axirova.si/`: two redirects instead of one. |
| R6 | Internal links | `/insights` and `/pricing` get no links from other pages' main content (header/footer only); most services, industries and work pages get one. |
| R7 | Organization `sameAs` | Lists LinkedIn, Instagram, Snapchat; the footer also links X and GitHub. |

## 3. Unverified items and access needed

| Item | Why not verified | Access needed |
|---|---|---|
| Production commit / deploy ID | Manual upload, not built from Git | Netlify: Deploys page, deploy ID of the published deploy |
| Indexed page count, coverage, crawl errors | Needs Search Console | Google Search Console (owner or full user) |
| Bing index status | Needs Bing Webmaster Tools | Bing Webmaster Tools |
| Whether AXIROVA appears in Google AI Overviews, ChatGPT, Perplexity, Copilot or Gemini answers | No evidence collected; **no claim is made** | Manual prompt tests or a monitoring tool, logged with dates and screenshots |
| Backlinks and brand mentions | No tool access | Search Console Links report, or Ahrefs/Semrush |
| Rich result eligibility | Google's Rich Results Test not run (external submission) | Run manually; note that FAQ rich results are now shown mainly for government and health sites, so FAQ markup helps understanding rather than display |
| Core Web Vitals on real users | No field data | Search Console CWV report or PageSpeed Insights after launch |
| Social profile URLs in `sameAs` resolve and belong to AXIROVA | LinkedIn/Snapchat require sign-in | Owner confirmation |
| Facts on case study pages (clients, roles, stages) | Cannot be checked externally | Owner confirmation for each project |
| Conversions | GA4 conversion events not inspected | GA4 property access |

## 4. Score

### Method

Five weighted categories. Each category's score is the share of its checks that pass, judged from the evidence above; partial passes get partial credit. Visibility outcomes (rankings, AI citations, traffic) are **not** scored because no data is available.

| Category | Weight | What is checked |
|---|---|---|
| Crawlability and indexation | 30 | Status codes, server-rendered HTML, 404 handling, redirects, robots, sitemap, canonicals, duplicate hosts |
| On-page metadata | 15 | Unique titles and descriptions, length, hreflang, lang/dir, headings |
| Structured data and entity consistency | 15 | Valid JSON-LD, matches visible content, consistent organization identity, no invented claims |
| Content quality and search intent | 25 | Depth, specificity, evidence, placeholder text, coverage of buyer questions |
| AEO/GEO readiness | 15 | llms.txt accuracy, answerable Q&A, citable facts, consistency across sources |

### Result

| Category | Weight | Production today | Release candidate (PR #3) |
|---|---|---|---|
| Crawlability and indexation | 30 | 8 | 27 |
| On-page metadata | 15 | 5 | 11 |
| Structured data and entity | 15 | 3 | 13 |
| Content quality and intent | 25 | 9 | 11 |
| AEO/GEO readiness | 15 | 2 | 10 |
| **Total** | **100** | **27** | **72** |

The release candidate fixes almost all technical issues; its remaining gap is content depth and evidence.

## 5. Recommendations

### Critical

1. **Deploy PR #3** once the legal text is approved, so production gets the pre-rendered pages, real 404s, Arabic URLs and the corrected llms.txt. Until then the live llms.txt gives AI systems the wrong domain and products that are not on the site.
2. **After the merge, confirm production = `1d4eba7` or later**: check the Netlify deploy is built from Git (not a manual upload) and that `https://axirova.si/ar/` returns 200 with Arabic content.
3. **Redirect `axirova.netlify.app` to `axirova.si`** (Netlify primary domain setting) to remove the duplicate host. Requires approval for a hosting change.

### High

4. **Remove placeholder text from indexable pages, or mark those pages `noindex`** until real content exists: concept products (Fleet, OS, SolarERP), work pages without screenshots, and `/insights` while every article is a draft.
5. **Expand the nine service pages and six industry pages** to answer buyer questions: who it is for, typical scope, timeline ranges, integrations (e.g. UAE e-invoicing, WhatsApp Business, Arabic RTL), process, and what the client provides. Use only facts AXIROVA can stand behind.
6. **Rewrite the 44 out-of-range meta descriptions** (70–160 characters, specific to the page).
7. **Set up Search Console and Bing Webmaster Tools** (checklists below) and submit the sitemap after the deployment.

### Medium

8. Rename `/products/pharmaxpsm` to `/products/pharmadesk` with a 301 from the old URL.
9. Add internal links: service pages → relevant industries, products and work; industry pages → services and work; link `/pricing` from each service page; link `/insights` articles once published.
10. Add `lastmod` to sitemap URLs.
11. Make `http://www.axirova.si` redirect straight to `https://axirova.si/` in one step.
12. Align `sameAs` with all official profiles (add X and GitHub if they are AXIROVA's).

### Low

13. Add a street address and licence details to the Organization markup once the legal identity is confirmed (also needed for the privacy notice).
14. Publish dates and authors on insight articles when they go live (`Article` markup with the founder as author).
15. Add `og:image` per key page for link previews.

## 6. Google Search Console checklist

Do not start until PR #3 is in production.

1. Add a **Domain property** for `axirova.si` (covers http/https and www) and verify with the DNS TXT record. DNS change: owner approval needed.
2. Optionally add a URL-prefix property `https://axirova.si/` for URL inspection convenience.
3. Add a second owner so access is not tied to one account.
4. Submit `https://axirova.si/sitemap.xml` under Sitemaps; confirm status "Success" and 82 discovered URLs.
5. URL-inspect the home page, `/ar/`, one service page and one Arabic service page; confirm "URL is on Google" or "can be indexed", the Google-selected canonical equals the declared one, and the rendered HTML contains the content.
6. Request indexing for those four URLs only (requires approval).
7. After 7–14 days, review Pages (Indexing): expect `noindex` exclusions for privacy, terms, quote and admin; 404s for retired URLs; investigate "Crawled – currently not indexed" (likely the thin pages in R1).
8. Check International targeting is not set to a single country unless intended; hreflang errors appear in page-level reports.
9. Link Search Console to the GA4 property.
10. Record the baseline (section 8) on day 0 and day 28.

## 7. Bing Webmaster Tools checklist

1. Sign in and **import from Google Search Console** (fastest; verifies ownership and imports the sitemap), or verify with a DNS CNAME/TXT record or meta tag.
2. Confirm the sitemap is listed and processed (82 URLs).
3. Run URL Inspection on the home page and `/ar/`.
4. Turn on **IndexNow** only if the deploy process can send pings (optional; Netlify plugin available). Requires approval.
5. Review Site Explorer and SEO Reports after the first crawl.
6. Note: Bing's index feeds Microsoft Copilot and several AI assistants, so Bing coverage matters for GEO.

## 8. Content opportunities for UAE/GCC buyers

Only publish what AXIROVA actually offers and can support with evidence.

- **Arabic-first pages for search terms Arabic buyers use**, e.g. pharmacy management system, car rental software, ERP for small businesses in the UAE, written natively, not translated.
- **UAE compliance and integration explainers**: e-invoicing readiness, VAT-ready invoicing in POS/ERP, data-protection basics for client systems, WhatsApp Business integration, UAE Pass sign-in (only if built).
- **Industry pages with real workflows**: pharmacy (stock expiry, multi-branch), car rental (bookings, contracts, deposits), legal (typing-centre flows), retail (POS and stock).
- **Case studies with verifiable detail**: problem, scope, AXIROVA's role, technology, current stage, approved screenshots. No invented metrics; add results only when a client approves them.
- **Pricing guidance**: ranges or "what affects the cost" for websites, apps and automation, matching the existing calculator.
- **Answer-first FAQs** on each service page (cost, timeline, ownership of code, support, Arabic/English), which also helps AI answer engines quote AXIROVA accurately.
- **Location signal**: a Business Bay, Dubai contact section and a Google Business Profile (if eligible) to support local and map results.

## 9. Service and case study review

- **Services:** accurate and careful in tone, but most pages (~270–320 words) state positioning rather than answering what a buyer searches for. AI automation (1,362 words) and digital marketing (895 words) are the strongest and are the model for the rest.
- **Products:** Pharmexa, PharmaDesk, UDrive and Mohamina clearly say whether images are real interface captures with demo data or concept illustrations. Fleet, OS and SolarERP are concept-only with placeholder capability text: weak for search and could disappoint visitors.
- **Work / case studies:** honest about stage ("ongoing development", "app concept · booking website built"), which is good. Most have no screenshots, no problem statement and no outcome, so they read as a portfolio list rather than case studies. Client names and AXIROVA's role (e.g. "CTO leadership" on Hajn Al Khaleej) should be confirmed by the owner and, where possible, approved by the client.
- **Search intent:** service pages target commercial intent; nothing yet targets informational intent (how-to, cost, comparison) because all insights are drafts.

## 10. Internal links and navigation

- Header: Home, Services mega menu (all services), Products, Work, About, Insights, Contact; footer repeats company, solutions and contact links. Every page is reachable within two clicks.
- Gaps: main-content links mostly go "back to overview" and to contact. Add related-service, related-industry and related-work blocks; link pricing and the calculator from services; add breadcrumbs (already in markup) as visible links on all detail pages (present on most).
- The Arabic header link points to the equivalent Arabic URL on the preview; keep this behaviour.

## 11. Baseline measurement plan

| Metric | Source | Baseline | Cadence |
|---|---|---|---|
| Indexed pages (EN/AR) | Search Console Pages; Bing Site Explorer | Day 0 after deploy, then day 28 | Weekly for 8 weeks, then monthly |
| Impressions, clicks, CTR, average position | Search Console Performance, split by country (UAE, KSA, other GCC), page and query, English vs Arabic pages | First 28 days after deploy | Monthly |
| Branded vs non-branded queries | Search Console, filter on "axirova" | First 28 days | Monthly |
| Organic sessions and engaged sessions | GA4 (only visitors who consent to analytics; report this limitation) | First 28 days | Monthly |
| Conversions | GA4 key events: enquiry submitted, quote request submitted, WhatsApp click, email/phone click; cross-check with Google Sheets enquiry count | First 28 days | Monthly |
| AI answer presence | Fixed list of 20 prompts in English and Arabic (e.g. "software company for pharmacies in Dubai") run monthly in ChatGPT, Perplexity, Copilot and Gemini; record mentions, citations and accuracy with screenshots and dates | First run after deploy | Monthly |
| Referral traffic from AI tools | GA4 source/medium (chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com) | First 28 days | Monthly |
| Core Web Vitals | Search Console CWV, PageSpeed Insights for home and one service page | After 28 days of field data | Quarterly |

Because analytics only runs for visitors who consent, Search Console and the enquiry sheet are the reliable totals; GA4 figures are a consented subset.
