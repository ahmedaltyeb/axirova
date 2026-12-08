# Phase C — homepage direction 01

Local design review only. Production application, APIs, environment and live deployment are unchanged.

## Review locations

- Side-by-side board: `http://127.0.0.1:4176/review.html`.
- Responsive homepage: `http://127.0.0.1:4176/`.
- Source/assets isolated in ignored `.local/phase-c/`; restart with `node .local/phase-c/server.mjs` if needed.

The board compares a 1440 px desktop frame and 375 px mobile frame, with separate scrolling and size controls. The homepage is a visual interaction prototype, not a production integration: section links stay within the preview; quote/assistant/product actions display review notes; no forms submit, provider calls run or quotation gate changes. Existing production functionality will be preserved in Phase D after approval.

## Direction shown

Inter typography, dark navy surfaces, blue/cyan accents, clear service cards, two screenshot-based product features, a truthful UDrive software showcase, compact principles/FAQ/industry/process sections and one final project invitation. No long hero form, fake metrics, client logos, made-up case results or opening loading screen. Contact utilities are in normal flow rather than overlapping mobile content. Dark/light toggle, mobile navigation, native FAQs and screenshot modal work for design review.

Hero: actual supplied Pharmexa POS PNG, unaltered. Products: supplied Pharmexa overview and screenshot-based UDrive presentation, unaltered. Work: original UDrive dashboard preview. Illustrative sample-data captions remain. Assets are copied locally without changing production images. Commercial release/ownership/QA service scope still follow Phase B evidence/approval gates.

## Verification

Browser inspected desktop 1440 and mobile 375. Sampled document widths were within viewport bounds. Actual hero/product images loaded; image viewer opened with supplied capture and caption, mobile drawer opened/closed and theme switched. Mobile has no fixed contact elements. These are prototype checks, not all-device, WCAG or production delivery certification. API/Sheets/email behavior was intentionally not tested or changed.

## Review boundaries

The initial review contained the English homepage. The next iteration adds the Arabic homepage and separate Services/Products collection previews in both languages. Detailed service/product pages, other page types and contact form states remain later Phase C work. The Insights marker is an explicit design annotation, not an article block to publish. Social media destinations are not invented: footer uses public business contact channels for now; ownership-confirmed networks can be added later. Nine service labels are proposed scope, not certifications or guaranteed capabilities.

Next review: approve/refine hero composition, card density, product evidence, mobile spacing and footer before translating the direction across other Phase C pages. This prototype does not authorize deployment.

## Bilingual collection iteration

The homepage now highlights three service areas and two screenshot-backed products. Dedicated Services contains all nine proposed engineering areas and a separate Digital Marketing panel. Dedicated Products contains Pharmexa/UDrive and five qualified catalog entries, without invented application screenshots or release claims. Collection navigation and language switching connect actual separate preview files, not only homepage anchors.

Review board supports Page (Home/Services/Products) and Language (English/Arabic), with side-by-side 1440/375 frames. Direct previews: `index-ar.html`, `services.html`, `services-ar.html`, `products.html`, `products-ar.html` under the same local server. Selected views can be linked with `review.html?page=services&lang=ar`, for example.

Arabic uses IBM Plex Sans Arabic, real RTL layout, translated text/captions/control names, LTR-isolated contact links and unmirrored screenshots. Pharmexa uses the supplied Arabic POS/overview assets. UDrive retains original English captures and explicitly identifies interface language in Arabic captions. Its pictured workflows are not represented as client outcomes.

Browser checks: Arabic Home/Services/Products at 375 px; Products at 390/768/1024/1440 px; English Products at 375/1440; Services at 375/390/768/1024/1440. No horizontal overflow in sampled checks. Arabic section headings/body passed a basic leftover-English scan (proper names/acronyms are allowed); that is not native-language editorial certification. Service-scope note, localized mobile menu and equivalent language navigation were exercised. Light-mode toggle also checked on Services. No form, marketing activation, API, environment or live deployment changed.
