import { build } from 'vite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderPaths, redirects, pageFile } from './search-routes.js';
import { COMPANY, languagePath } from '../src/utils/company.js';
import './generate-seo.js';
const index = process.argv.indexOf('--outDir');
const outDir = index >= 0 ? process.argv[index + 1] : 'dist';
if (!outDir) throw new Error('--outDir requires a path');
const ssrDir = '.local/ai-search-ssr';
await build({ build: { outDir } });
await build({ build: { outDir: ssrDir, ssr: 'src/entry-server.jsx', manifest: false, copyPublicDir: false, rollupOptions: { output: { manualChunks: undefined } } } });
const { render } = await import(pathToFileURL(path.resolve(ssrDir, 'entry-server.js')).href);
const template = readFileSync(path.join(outDir, 'index.html'), 'utf8');
const warn = console.error;
console.error = (...args) => { if (!String(args[0]).startsWith('Warning: useLayoutEffect does nothing on the server')) warn(...args); };
function writePage(route, html) { const dest = path.join(outDir, pageFile(route)); mkdirSync(path.dirname(dest), { recursive: true }); writeFileSync(dest, html); }
try {
 for (const route of renderPaths) {
  const { html, head, lang, dir } = render(route);
  if (!html.includes('<h1') || !head.includes('rel="canonical"')) throw new Error('Incomplete static render: ' + route);
  let page = template.replace(/<html[^>]*>/, `<html lang="${lang}" dir="${dir}">`).replace(/<title[^>]*>[\s\S]*?<\/title>/, '').replace('</head>', `${head}</head>`).replace('<div id="root"></div>', `<div id="root" data-prerendered="true" data-route="${route.replace(/\/$/, '')}">${html}</div>`);
  // The router renders the Arabic home link as /ar, which hosts redirect to the canonical /ar/.
  writePage(route, page.replaceAll('href="/ar"', 'href="/ar/"'));
 }
 const origin = (process.env.VITE_SITE_URL || COMPANY.origin).replace(/\/$/, '');
 for (const [from, to] of Object.entries(redirects)) for (const lang of ['en', 'ar']) {
  const target = languagePath(to, lang);
  // Host redirects are unchanged. These static fallback pages retain legacy entry URLs.
  writePage(languagePath(from, lang), `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${origin + target}"><meta http-equiv="refresh" content="0;url=${target}"><title>AXIROVA</title></head><body><a href="${target}">AXIROVA</a><script>location.replace(${JSON.stringify(target)}+location.search+location.hash)</script></body></html>`);
 }
} finally { console.error = warn; }
writeFileSync(path.join(outDir, 'prerender-manifest.json'), JSON.stringify({ routes: renderPaths, redirects, languages: ['en', 'ar'] }, null, 2));
console.log(`Pre-rendered ${renderPaths.length} routes using existing React components.`);
