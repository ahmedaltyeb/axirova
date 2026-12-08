import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { COMPANY } from '../src/utils/company.js';
const require = createRequire(path.resolve('tools/ai-search/package.json'));
const { audit, remediationPlan } = require('openaeo-audit');
const args = process.argv.slice(2);
const option = (flag, fallback) => args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback;
const artifact = option('--build', '');
const url = option('--url', COMPANY.origin);
const output = option('--output', '.local/ai-search-audit/current.json');
const originalFetch = globalThis.fetch;
if (artifact) {
 const root = path.resolve(artifact);
 // Exercise the unmodified audit engine against built bytes, without public deployment.
 globalThis.fetch = async (input, options = {}) => {
  const request = new URL(String(input));
  if (request.origin !== COMPANY.origin) throw new Error('Artifact audit must stay on company origin');
  let file = path.resolve(root, '.' + decodeURIComponent(request.pathname));
  if (!file.startsWith(root + path.sep) && file !== root) return new Response('', { status: 403 });
  if (file !== root && fs.existsSync(`${file}.html`)) file = `${file}.html`;
  else if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) return new Response('', { status: 404 });
  return new Response(options.method === 'HEAD' ? null : fs.readFileSync(file), { status: 200, headers: { 'Content-Type': file.endsWith('.txt') ? 'text/plain' : file.endsWith('.xml') ? 'application/xml' : 'text/html' } });
 };
}
try {
 const result = await audit(url);
 if (result.error) throw new Error(result.error);
 const report = { scope: artifact ? 'Local build artifact using a fetch adapter; not a live or verified-crawler test.' : 'Public URL, crawler-name probes; not verified operator-origin access.', tool: 'openaeo-audit@1.6.4', target: url, ...result, fixes: remediationPlan(result) };
 fs.mkdirSync(path.dirname(output), { recursive: true });
 fs.writeFileSync(output, JSON.stringify(report, null, 2));
 console.log(JSON.stringify({ score: result.score, band: result.band, scope: report.scope, output }));
} finally { globalThis.fetch = originalFetch; }
