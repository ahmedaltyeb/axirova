# Initial AI search audit

Observed: 8 December 2026 (Asia/Dubai). Target: https://axirova.si.
Status: Phase 1 complete; Phase 2 proposal ready. Website implementation awaits approval under the supplied brief. No deployment, DNS or hosting changes.

## Architecture and existing state

This is React 18.3 / Vite 5, with React Router 7, react-helmet-async and client rendering through createRoot. It is not Next.js. Routes are lazy-loaded. Netlify serves the static build and three existing API functions; netlify.toml falls back to index.html for unmatched URLs. A Vercel configuration and GitHub Pages deployment script also exist; these do not establish the current production host. Live responses identify Netlify.

Reviewed src, public, scripts, tests, shared, api, netlify/functions, integrations, deployment configs, content catalogues and metadata/language components. A file inventory is saved in evidence/PROJECT-FILES.txt. No AGENTS.md was found in the workspace search. Existing working-tree changes were recorded before audit work in evidence/EXISTING-WORKTREE.txt: numerous tracked modifications plus untracked application, content, design and document files predate this task. None were reset or committed.

Source and production differ: the recent AI Automation release was isolated from a dirty working tree. Do not publish a whole local build assuming it matches production.

## OpenAEO verification

The supplied https://github.com/OpenAEO URL could not be retrieved. The official website https://openaeo.dev links instead to https://github.com/charlacsina/openaeo-audit and npm package openaeo-audit. Version 1.6.4 was verified against registry metadata and official repository package metadata.

The downloaded npm tarball's SHA-512 integrity matches the registry. It declares Node >=18, MIT licensing, no dependencies and no install hooks. The CLI audit path and its imports were inspected: it reads public HTML and crawler responses, with no need for API keys or repository uploads. This is a scoped source review, not a comprehensive security certification. The CLI was extracted under ignored .local/ai-search-audit/tool, with no root dependency or lockfile changes. Hosted/MCP features were not enabled.

Executed the documented CLI against https://axirova.si with --json. Baseline: **25/100**, the tool's 'Not retrievable' band, capped by client-rendered content. This is its heuristic score, not an industry standard, ranking measurement, citation count or proof that every AI service cannot access AXIROVA. The local CLI has eight headline checks; it is not the hosted full rubric.

## Findings

| Priority | Finding | Evidence and implication |
|---|---|---|
| P0 | Public text absent from initial HTML | All 49 tested routes return the same HTML hash, no H1, no description, no canonical and no JSON-LD before JavaScript. Includes an unknown-route control. Non-rendering clients miss the useful page. |
| P1 | Language has no independently addressable alternative | LanguageContext uses localStorage; switching changes lang/dir and copy but not URL. Live home EN and AR canonical to the same URL, without hreflang. |
| P1 | LLM index contains stale facts | Live llms.txt still links axirova.ae and lists PharmaX/other legacy product descriptions. Current catalogue distinguishes Pharmexa, PharmaDesk and product/showcase availability. It omits the current route architecture and Arabic references. |
| P1 | Local build can regress the domain | scripts/generate-seo.js and shared SEO default to .ae unless VITE_SITE_URL is supplied. Live robots, sitemap and rendered canonical currently use .si. |
| P1 | Entity information is inconsistent | SITE.name/tagline differ from the requested brand identity; SITE.ceo names Ahmed despite the confirmed CEO Altayeb / CTO Ahmed roles. Treat old exported testimonials, claimed metrics, product names and compliance language as unverified legacy data, not evidence to promote into schema. |
| P1 | Private/draft indexing relies on client metadata | /admin/ is disallowed and admin component declares noindex, but raw HTML has neither. Keep authentication authoritative; robots is not access control. Placeholder entries are noindex only after rendering. |
| P2 | Incomplete graph and sharing metadata | Client SEO emits Organization, Service and sometimes FAQPage. No WebSite/WebPage/BreadcrumbList, sameAs, Twitter card or language alternatives. JSON-LD appears only after JS. |
| P2 | Redirect/nonexistent URL hygiene | Live sitemap has 47 URLs including redirected /services/digital-marketing-seo. /llms-full.txt is actually fallback HTML with HTTP 200, not a text resource. Unknown pages similarly return the shell. |
| P2 | Service content needs specificity | Most service pages share three deliverables and two generic scope FAQs. AI Automation has richer lifecycle/tool examples, but no dedicated FAQ. Products distinguish captures and concepts; insights are placeholders, not published articles. |

## What already works

- robots.txt, sitemap.xml and llms.txt return 200 with appropriate MIME types (excluding the nonexistent full-text file).
- Current robots allows public content and excludes /api/ and /admin/; no observed blanket AI block.
- Eight OpenAEO crawler-name probes returned 200; additional ChatGPT-User and Claude-User probes returned 200. These are user-agent tests from this machine, not verified operator-origin crawls.
- Browser-rendered home and automation metadata have one .si canonical each and parseable JSON-LD. EN/AR lang and RTL switching work.
- Source render review covered 47 routes in both languages (94 renders), with unique titles within each language. No unresolved internal anchor routes were found by the scoped source matcher.

## Boundaries

No Search Console/Bing Webmaster account data, verified crawler logs, indexed-page counts, Core Web Vitals field data, ranking positions or AI answer citations were available. A 200 response alone does not establish indexing. Public content/raw HTTP and browser evidence are separated from local-source observations.

References: [OpenAEO](https://openaeo.dev/), [official linked repository](https://github.com/charlacsina/openaeo-audit), [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
