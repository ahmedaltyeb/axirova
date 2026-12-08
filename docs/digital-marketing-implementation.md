# Digital Marketing department

## Existing system and implementation plan

The site is React 18/Vite 5/Tailwind 3, with its own EN/AR language context and Netlify/Vercel functions. Enquiries persist in Google Sheets through an authenticated Apps Script web app. There is no existing application database, customer login, or admin authentication to reuse.

1. Add independent lazy-loaded `/services/digital-marketing`, `/services/digital-marketing/quote`, and `/admin/digital-marketing` pages. Preserve the existing services and their pricing.
2. Add a shared, versioned AED selling-price catalog and integer-fils pricing engine. Seed the three owner-approved plans and fourteen supplied add-on prices, preserving monthly, one-time, per-batch, and per-video billing. Custom services remain priced after review. The server recalculates and snapshots every estimate.
3. Extend the existing Sheets/Apps Script backend with dedicated marketing configuration, requests, and rate-limit tabs. Keep the legacy enquiries handler compatible. Serialize changes with a script lock, reject stale revisions, and deduplicate submission IDs. Do not store records in browser storage or ephemeral function memory.
4. Add isolated server endpoints with validation, honeypot, persistent throttling, private no-store responses, signed HttpOnly/Secure admin sessions, CSRF protection, and server-only credentials. Provision admin credentials outside Git. Public catalog responses whitelist published selling prices and features; internal notes stay private.
5. Add admin request filters, notes/status workflow, plan/add-on editors, expiry dates, CSV export, notification retries, and server-generated quotation PDFs. Estimates are nonbinding. An authenticated administrator must explicitly finalize a quotation before producing its official document.
6. Test pricing, input bounds, ownership/authorization, stale edits, persistent storage, idempotency, notifications, PDF rendering, and EN/AR page rendering. Verify responsive browser layouts and deployment separately; report any external setup or checks that remain incomplete.

## Deployment dependencies

- Redeploy the updated Apps Script without changing the existing spreadsheet/token properties. The API checks module capabilities before accepting requests; unavailable persistence must never result in a false success.
- Set dedicated server-only marketing admin hash/session keys in Netlify. Do not put credentials in `VITE_` variables or Git.
- Existing MailApp delivery is extended for AXIROVA notifications and customer confirmations with a stable reference. Delivery flags are stored and individually retried; a saved request remains saved if email is temporarily unavailable.
- The supplied add-on amounts are AXIROVA's proposed launch prices, not verified market averages. Administrators can edit all selling prices and billing types. VAT applicability/rate and final official terms require review before finalization. Advertising spend and third-party tools/subscriptions remain separate.

## Data model

Schema version 1 creates only new tabs: `MarketingConfig` (revisioned JSON catalog), `MarketingQuotes` (UUID/reference, timestamps, status, plan, revision, record JSON), and `MarketingRateLimits` (hashed key, window, count). Existing `Enquiries` rows remain untouched. A migration is additive and idempotent. Requests retain their original estimate/config snapshot after later catalog edits. Internal notes and administrator actions remain server-only; public submission responses return a reference and estimate, never customer records or internal configuration.

## Boundaries

This is a quotation workflow, not subscription payment processing or an advertising campaign publisher. No customer authentication, payment collection, guaranteed marketing results, agency ad-account access, or connection to other service pricing is implied. PDFs use the finalized selling-price snapshot and contain no internal notes. CSV export neutralizes spreadsheet formulas. Mail quotas and deployment authentication are external dependencies and must be tested honestly.
