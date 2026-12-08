# AXIROVA AI search developer tooling

OpenAEO 1.6.4 is isolated here with its own lockfile. It is not a website dependency or frontend integration. The official website links to https://github.com/charlacsina/openaeo-audit. The package has no transitive dependencies; registry integrity and the audit code path were checked before use.

From repository root:

    npm ci --prefix tools/ai-search --ignore-scripts --no-audit --no-fund
    npm run build -- --outDir .local/ai-search-build
    npm run test:seo -- .local/ai-search-build
    npm run preview:static -- .local/ai-search-build 5184
    npm run audit:ai -- --build .local/ai-search-build --output .local/ai-search-audit/current-local.json

To audit public production without changing it:

    npm run audit:ai -- --url https://axirova.si --output .local/ai-search-audit/current-live.json

The local artifact command adapts fetch to built files for the unmodified audit engine. Its bot statuses are synthetic; it cannot validate hosting/firewall behavior, actual indexing or citations. Keep local and live results labelled separately. No score threshold is imposed on CI; deterministic SEO assertions and the existing JS budget are checked independently.

Strict typed-JavaScript validation for the new modules:

    npm exec --package typescript -- tsc -p tools/ai-search/tsconfig.json

No OpenAEO API key, hosted account, telemetry client or MCP configuration is needed for these commands. Do not upload private logs to run an audit.
