import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(process.argv[2] || '.local/ai-search-build');
const port = Number(process.argv[3] || 5184);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf' };
http.createServer((req, res) => {
 try {
  const url = new URL(req.url, 'http://localhost');
  const decoded = decodeURIComponent(url.pathname);
  const file = path.resolve(root, '.' + decoded);
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  // Match the host: /x serves x.html, and /x/ redirects to /x.
  const bare = decoded.replace(/\/+$/, '');
  if (bare && bare !== decoded && fs.existsSync(path.resolve(root, `.${bare}.html`))) { res.writeHead(301, { Location: url.pathname.replace(/\/+$/, '') + url.search }).end(); return; }
  let target = !decoded.endsWith('/') && fs.existsSync(`${file}.html`) ? `${file}.html` : file;
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
  if (!fs.existsSync(target)) { res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(fs.readFileSync(path.join(root, '404.html'))); return; }
  res.writeHead(200, { 'Content-Type': types[path.extname(target)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  if (req.method === 'HEAD') res.end(); else fs.createReadStream(target).pipe(res);
 } catch { res.writeHead(400).end(); }
}).listen(port, '127.0.0.1', () => console.log(`Static preview: http://127.0.0.1:${port}`));
