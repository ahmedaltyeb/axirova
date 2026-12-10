# Phase B — proposed sitemap and migration register

Status: proposal for owner review, 28 November 2026. No routes implemented. Baseline: [audit](website-audit.md), [architecture](current-architecture.md), [checks](testing-report.md). All URLs below use `https://axirova.si`; `:locale` means `en` or `ar`, not a literal URL segment.

## Primary information architecture

| Navigation | Proposed destination | Children / purpose |
| --- | --- | --- |
| Home | `/:locale/` | Positioning → evidence → solutions → enquiry |
| Services | `/:locale/services` | Nine engineering service areas; separate Digital Marketing department link |
| Products | `/:locale/products` | Evidence-led catalog; Pharmexa and UDrive first, other entries clearly qualified |
| Our Work | `/:locale/work` | Typed software showcases and approved client projects, never fabricated case studies |
| About | `/:locale/about` | Company, founders, approach, QA practices only when substantiated |
| Insights | `/:locale/insights` | Approved articles; truthful empty state until drafts are finished |
| Contact | `/:locale/contact` | General contact, service enquiry, sales and quotation intent |
| Get a Quote (primary action) | `/:locale/contact?intent=quotation` | Existing enquiry component, quote-specific heading and editable context |

No new generic quote application is required. Keep `/request-demo` as a dedicated intent view of the existing form. Industries moves out of primary navigation into Home, Services contextual links and footer; its six detail routes remain. Primary nav text in Arabic is translated, including “Our Work” → “أعمالنا” and “Get a Quote” → “اطلب عرض سعر”.

```text
/{en|ar}/
  services/
    ai-solutions-integration
    ai-automation
    custom-software
    saas-product-development
    erp-pos-systems
    web-design-ui-ux
    api-backend-development
    quality-assurance-testing
    digital-transformation
    digital-marketing                 # preserved department, additional to nine
      quote                           # preserved five-step marketing wizard
  products/
    pharmexa
    udrive
    pharmaxpsm                        # label PharmaDesk; retain legacy slug
    solarerp
    mohamina
    axirova-fleet
    axirova-os
  work/
    rental-workspace                  # software showcase, not client case study
    pharmacy-operations               # retained draft URL; not featured
    field-service                     # retained draft URL; not featured
  industries/
    pharmacy
    car-rental
    solar-field-services
    legal
    logistics-fleet
    retail
  insights/
    before-you-build                  # draft until approved
    automation-with-oversight         # draft until approved
    arabic-first                      # draft until approved
  about
  contact
  request-demo
  pricing                            # preserved engagement models
  calculator                         # preserved scope tool
  privacy
  terms
/admin/digital-marketing              # unchanged, private operations/noindex
/api/enquiry                          # unchanged contract
/api/marketing                        # unchanged actions and security
/api/assistant                        # unchanged guided/provider behavior
```

Routes in the diagram are a migration target, not a statement that content is approved. Product/draft access follows publication rules in products-architecture.md and portfolio-strategy.md. No empty “completed projects” category is invented.

## URL migration policy

Recommend explicit `/en/` and `/ar/` for public pages. Default unprefixed requests redirect permanently to English; no IP/Accept-Language redirects. This gives old links a stable target and prevents crawlers receiving unpredictable languages. Persisted preference affects the switcher and future internal navigation, never overrides an explicit URL. English/Arabic content changes must deploy as route pairs or disclose missing translation without indexing duplicate English under Arabic.

| Current path | Proposed canonical target | Migration rule |
| --- | --- | --- |
| `/` | `/en/` | Single permanent redirect; www+locale normalization should resolve in one hop where possible |
| `/services`, `/products`, `/work`, `/about`, `/contact`, `/insights` | `/en` + current path | Permanent redirect, retain allowed context query parameters |
| Existing product/industry/work/insight detail | `/en` + current path | Same slug; draft flags retained; no redirects from missing items to unrelated pages |
| `/services/business-consulting` | `/en/services/digital-transformation` | Permanent redirect only when new page preserves consulting/process-mapping scope |
| `/services/custom-software` | `/en/services/custom-software` | Same slug |
| `/services/web-design-ui-ux` | `/en/services/web-design-ui-ux` | Same slug, expanded Web & Mobile scope retains explicit UI/UX and bilingual website content |
| `/services/saas-product-development` | `/en/services/saas-product-development` | Same slug |
| `/services/erp-pos-systems` | `/en/services/erp-pos-systems` | Same slug, CRM is proposed scope requiring content approval |
| `/services/ai-automation` | `/en/services/ai-automation` | Same slug, label AI Agents & Automation |
| `/services/digital-marketing-seo` | `/en/services/digital-marketing` | Collapse existing alias directly to final destination |
| `/services/digital-marketing`, `/services/digital-marketing/quote` | `/en` + current path | Preserve nested route priority and operational unavailable state |
| `/blog`, `/case-studies` | `/en/insights`, `/en/work` | Preserve aliases, no intermediate hop |
| `/pricing`, `/calculator`, `/request-demo`, `/privacy`, `/terms` | `/en` + current path | Same purpose and query context |
| `/ar/services/business-consulting` | `/ar/services/digital-transformation` | Equivalent localized alias; same for marketing-seo |
| `/admin/*`, `/api/*`, `/images/*`, assets | unchanged | Exclude from locale catchalls; preserve methods, headers, auth and caching |
| Unknown paths, locales or slugs | genuine 404 | No redirect to Home or broad SPA 200 catchall |

Do not implement a broad `/services/*` redirect without exact route allowlists. It would hide invalid slugs and could swallow the nested marketing quotation. Product rename to `/pharmadesk` is deferred; retaining `pharmaxpsm` avoids an unnecessary migration. Query strings must never include names, email, phone or message text.

## Navigation behavior

Desktop at >=1200 px: 80 px header, logo, seven text links, locale/theme controls and primary button. At 1024 px use the compact menu rather than squeezing seven links. Services label remains a normal directory link with a separate disclosure button; panel groups “AI & automation”, “Software & systems”, “Quality & transformation”, with the nine links and a separate Digital Marketing department row. Tab opens/focuses controls, Enter/Space toggles button, Escape closes and restores trigger focus. No hover-only interaction. Active state uses underline plus text weight and `aria-current=page`; Services remains section-active on detail routes.

Mobile/tablet: 64 px header, logo, labelled Menu button; language/theme in the menu's first controls row. Menu is an accessible modal drawer with focus containment, inert background, Escape/close, scrollable links and no body scroll. Groups expand inline; no sideways mega menu. Get a Quote is a full-width drawer action; navigating closes drawer and moves focus to page heading. Non-modal alternatives must not claim modal semantics.

Language switch preserves equivalent route and allowed product/service context, not entered form data in URLs. Warn before discarding a dirty form; keep current form data in component memory where safely supported. Theme defaults to stored preference then OS preference; no forced reset on route/locale changes. No opening loader.

## Phase C review checkpoints

Approve nav hierarchy, prefixed locale strategy, nine-service mapping, Digital Marketing placement and business-consulting migration. Sitemap generation must consume a shared publication/route manifest so nav, metadata, redirects and assistant allowed destinations agree.
