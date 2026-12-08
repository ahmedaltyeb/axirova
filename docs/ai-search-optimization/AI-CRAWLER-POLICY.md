# AI crawler policy review

Status: implemented locally. Public/training access is unchanged; the matching /ar/admin/ exclusion was added. Reviewed 8 December 2026.

## Existing policy and safe default

Production currently permits public crawling under User-agent: *, excludes /api/ and /admin/, and declares the .si sitemap. Preserve these exclusions and existing public access. The brief asks for discovery, not blanket permission to change training policy. Do not add per-agent Allow: / groups that accidentally override the wildcard private-path exclusions. Do not use robots.txt as authorization or assume blocking a URL removes it from an index.

| Agent/token | Documented purpose | Proposed handling |
|---|---|---|
| OAI-SearchBot | ChatGPT search discovery | Retain public access and private exclusions. |
| ChatGPT-User | User-initiated retrieval; not automatic search indexing | Keep public content accessible; robots rules may not apply. |
| GPTBot | Potential model-training collection | Existing public access remains; any training opt-out needs an explicit owner decision. Not a prerequisite for ChatGPT search. |
| Claude-SearchBot | Search retrieval/indexing | Retain public access and private exclusions. |
| Claude-User | User-directed retrieval | Retain public access; protect private resources with authentication. |
| ClaudeBot | Potential model-training collection | Same owner-policy boundary as GPTBot; do not conflate with search. |
| PerplexityBot | Search discovery, not foundation-model training | Retain public access and private exclusions. |
| Perplexity-User | User-requested retrieval | Retain access to public pages; authentication remains authoritative. |
| Googlebot | Google Search crawling | Retain public access. Do not block JS/CSS needed for rendering. |
| Bingbot | Bing index crawling, relevant to Microsoft search experiences | Retain public access; verify index status separately. |
| Google-Extended | A robots policy token for certain Google AI uses, not its own HTTP crawler | Keep current policy pending owner choice; do not send a fake crawler probe as proof. |

Eight OpenAEO crawler-name probes and two additional user-agent probes returned 200. Real bot access is not proven by spoofing a user agent: source IP, verified ranges, logs, robots compliance and indexing are separate checks. Do not modify WAF/IP settings in this task.

## Official references

- [OpenAI crawler purposes and independence](https://developers.openai.com/api/docs/bots).
- [Anthropic crawler controls](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers).
- [Google crawler overview](https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers).
- [Google common crawlers and policy tokens](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers).
- [Bing Webmaster documentation](https://www.bing.com/webmasters/help).

Recheck operator documentation when implementing. The audit tool's recommendation to unblock training bots is not itself AXIROVA company policy.
