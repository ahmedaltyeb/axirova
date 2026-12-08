# Local validation results

Completed 8 December 2026. Production remains unchanged.

| Category | Initial status | Final local status |
|---|---|---|
| Technical SEO | 49 raw paths shared an empty client shell | 104 route files with real H1/body and unique page metadata; static validation passes |
| AI Crawler Access | Public allow; API/admin exclusions; live user-agent probes 200 | Same public policy plus /ar/admin/ exclusion; no new operator-origin proof |
| llms.txt | Stale .ae links and legacy product claims | Generated .si index with current products, scoped descriptions and EN/AR links |
| Structured Data | Client-only Organization/Service/FAQPage | 104 parseable graphs; linked Organization/WebSite/WebPage/BreadcrumbList and page-appropriate schema in raw HTML |
| AEO Content | Mostly generic service FAQs | Bilingual practical service answers/process/technology scope; automation FAQ; no fabricated results |
| GEO Readiness | OpenAEO 25/100 on live site | OpenAEO 83/100 on local files; not a ranking or citation measurement |
| Bilingual Optimization | LocalStorage language, same URLs | Real /ar/ routes, reciprocal language alternatives, language-specific canonical, verified RTL |
| Performance | Initial JS approximately 109.3 kB gzip | 109,575 bytes gzip; within unchanged 110,000-byte limit; no new runtime package |

## Automated checks

- Production build with existing Vite: passes; 104 pre-rendered routes. Output isolated in .local/ai-search-build.
- Full repository suite: **16 tests passed, 0 failed** (baseline 13/13; three new route/content inventory tests).
- ESLint: passes.
- Strict TypeScript checkJs/no-emit for the new company, service-answer and deferred-copy modules: passes via tools/ai-search/tsconfig.json. The application remains JavaScript. A broader exploratory check also reached existing untyped catalogue code; this is not a claim of a whole-app TypeScript migration or type pass.
- Static validation: 104 H1/title/description/canonical checks; one JSON-LD graph per page, unique IDs and correct language; visible FAQ/schema matching after stripping script/style text; 82 sitemap URLs; 4,762 internal link targets checked.
- Robots exclusions, current product/contact/social details in llms.txt, no stale axirova.ae URLs in built pages, sitemap redirect/private/draft exclusions: pass.
- Initial JavaScript static-import gzip budget: passes (109,575 / 110,000 bytes).
- Backup comparison: hosting config, root lockfile, Vite config and source index.html unchanged.

## Independent browser checks

Used a local static server at http://127.0.0.1:5184. Vite's SPA preview can fall back to home HTML on a clean directory URL, so it was not accepted as raw-route proof.

- Arabic and English automation pages at desktop 1440 px: correct language/canonical, timeline selection and workflow selection; no horizontal overflow or hydration errors.
- Mobile 390 px: Arabic RTL hero and keyboard stage selection; English navigation/menu; contact form fits both languages without horizontal overflow.
- Arabic consultation route retains service=ai-automation. Switching to English retains query context and selected service. No enquiry submitted.
- English home navigation and Arabic /ar/ home: correct language and RTL, images load, dark-theme preference survives language navigation.
- Generic Arabic custom-software page: practical FAQ expands, internal navigation stays under /ar/. English counterpart and desktop layout checked independently.
- Existing assistant opens in guided mode; language control reaches equivalent Arabic route and begins the documented new conversation. Local static preview has no API backend; the expected local API request cannot establish provider availability.
- Arabic legacy business-consulting route redirects to digital-transformation while preserving query context.
- Arabic Pharmexa page: images load, SoftwareApplication graph present without fabricated ratings.
- Marketing quotation wizard: Arabic/English headings, editable controls, preserved growth-plan query and noindex metadata. No quotation submitted.

## Scope of audit comparison

The baseline OpenAEO command read live production. The final command uses the unchanged engine against local built bytes through a fetch adapter because no deployment is authorized. Its crawler statuses are synthetic, not evidence of a real bot reaching a deployed server. Both scores and their measurement scope are retained in evidence. Real indexing, rankings and citations remain unmeasured.

No external Google Rich Results / Schema.org service certification, verified crawler-IP logs, live enquiry email/Sheets delivery, production mobile checks or Core Web Vitals field measurement was performed. Existing integration/auth/server tests pass, but the local static preview does not run Netlify functions.

Existing build warnings: outdated Browserslist data and third-party Zod PURE annotations. SSR bundling also notes that eagerly imported server pages cannot be split by their lazy client declarations; this applies to the server build, not the client bundle. No build failure.

Additional final checks: all 104 generated routes returned 200 with H1 content over the local static server; robots/sitemap/llms have correct response types. The intentionally absent llms-full.txt and an unknown route return 404 locally. Thirty-two unique root-relative media/script assets referenced by static pages were checked with zero missing files. These local status checks do not certify Netlify production routing. Baseline JS was measured from the preserved prior local artifact: 109,307 bytes gzip; final 109,575 (+268 bytes).
