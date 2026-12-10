# Structured-data plan

Status: implemented and validated locally; not deployed. Observed 8 December 2026.

## Initial output

The SEO component emits one JSON-LD script containing an array: Organization plus optional Service or FAQPage. Live home and AI Automation JSON parse successfully after JavaScript, with a single canonical. The initial response contains no JSON-LD. Across 94 source renders the emitted types are Organization, Service and FAQPage. No duplicate Organization script was observed in those live samples; this is not a full external Schema.org validator pass.

## Implemented graph

| Type | Identifier / relationship | Evidence rule |
|---|---|---|
| Organization | https://axirova.si/#organization | Public name AXIROVA AI Solutions & Quality Assurance; alternateName Axirova Technology; existing email/phone; verified profile URLs; Dubai/UAE locality only. Do not assert legal registration or street address. |
| WebSite | https://axirova.si/#website, publisher -> organization | Name, url, available content languages. No SearchAction without working site search. |
| WebPage | canonical URL + #webpage; isPartOf -> website | Correct inLanguage, page title, description and actual language route. |
| Service | service canonical + #service; provider -> organization | Match visible scope and audience; no guaranteed outcomes or fabricated prices. |
| BreadcrumbList | page canonical + #breadcrumb | Visible hierarchy with absolute real URLs and correct positions. |
| SoftwareApplication | approved software product page + #software | Only confirmed product/platform facts; distinguish local desktop and browser editions. No fabricated ratings, installs, pricing or mobile support. |
| Article | approved published insight only | Current insights are placeholders: omit Article until a real byline, body and dates exist. |
| Person | verified public profile only | Optional; do not copy the stale CEO constant or assume profiles for both founders. |
| FAQPage | only pages with matching visible questions/answers | Keep parity with visible copy; do not imply guaranteed rich-result eligibility. |

Use one managed @graph per page, with stable IDs, rather than independent components repeatedly inserting entity definitions. Existing valid FAQs should be retained when consolidated. sameAs should initially use the user-confirmed LinkedIn, Instagram @axirova.ai and Snapchat @axirova.ai; verify other exported social links before describing them as authoritative.

## Validation

Parse every built JSON-LD block, validate required project fields, IDs, references, valid URLs, inLanguage and unique entities. Compare markup with visible content in both languages. Verify one canonical, one description and appropriate robots metadata per page. Run external Schema Markup Validator / Google Rich Results Test on eligible published pages after separate deployment approval. Generic Schema.org validity does not mean Google supports every type as a rich result.

Reference: [Google structured-data guidance](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data).

Local result: 104 built pages contain one parseable graph each, validated for unique IDs, language, required entities and visible FAQ parity. No external rich-results certification or production revalidation has been claimed.
