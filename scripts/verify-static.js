import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { renderPaths, indexablePaths, redirects, pageFile } from './search-routes.js';
import { COMPANY, languagePath, basePath, pathLanguage } from '../src/utils/company.js';
const root = path.resolve(process.argv[2] || 'dist');
const readPage = route => fs.readFileSync(path.join(root, pageFile(route)), 'utf8');
const decode = s => s.replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const text = s => decode(s.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')).trim();
let schemas = 0, links = 0;
for (const route of renderPaths) {
 const html = readPage(route);const lang = pathLanguage(route);const p = basePath(route);
 assert.match(html, new RegExp(`<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`));
 assert.equal((html.match(/<h1\b/g)||[]).length, 1, route+' H1');
 assert.equal((html.match(/<title\b/g)||[]).length, 1, route+' title');
 assert.equal((html.match(/name="description"/g)||[]).length, 1, route+' description');
 const canonical = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/g)];
 assert.equal(canonical.length,1,route+' canonical');assert.equal(decode(canonical[0][1]), COMPANY.origin + languagePath(p,lang));
 const indexed = indexablePaths.includes(p);
 assert.match(html, indexed ? /name="robots" content="index, follow"/ : /name="robots" content="noindex, follow"/);
 if (indexed) for (const l of ['en','ar','x-default']) assert.ok(html.replaceAll("hrefLang=", "hreflang=").includes(`hreflang="${l}" href="${COMPANY.origin + languagePath(p,l==='ar'?'ar':'en')}"`),route+' hreflang '+l);
 const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];assert.equal(blocks.length,1);
 const graph=JSON.parse(blocks[0][1])['@graph'];const ids=graph.map(x=>x['@id']);assert.equal(new Set(ids).size,ids.length);
 for(const type of ['Organization','WebSite','WebPage'])assert.equal(graph.filter(x=>x['@type']===type).length,1);
 assert.equal(graph.find(x=>x['@type']==='WebPage').inLanguage,lang);
 assert.equal(graph.find(x=>x['@type']==='Organization').name,COMPANY.name);
 assert.ok(!graph.some(x=>x.aggregateRating||x.review));schemas++;
 for(const faq of graph.filter(x=>x['@type']==='FAQPage'))for(const q of faq.mainEntity){assert.ok(text(html).includes(q.name),route+' visible FAQ question');assert.ok(text(html).includes(q.acceptedAnswer.text),route+' visible FAQ answer');}
 for(const m of html.matchAll(/href="(\/[^"#]*)"/g)){const url=new URL(decode(m[1]),COMPANY.origin);const file=path.resolve(root,'.'+url.pathname);assert.ok(file.startsWith(root));assert.ok((fs.existsSync(file)&&fs.statSync(file).isFile())||fs.existsSync(path.join(root,pageFile(url.pathname)))||redirects[basePath(url.pathname)],route+' internal link '+m[1]);links++;}
 assert.ok(!html.includes('https://axirova.ae'),route+' stale domain');
}
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>decode(x[1]));assert.equal(urls.length,indexablePaths.length*2);for(const url of urls){assert.ok(url.startsWith(COMPANY.origin));assert.ok(indexablePaths.includes(basePath(new URL(url).pathname)));}
const robots=fs.readFileSync(path.join(root,'robots.txt'),'utf8');for(const p of ['/api/','/admin/','/ar/admin/'])assert.ok(robots.includes('Disallow: '+p));
const llms=fs.readFileSync(path.join(root,'llms.txt'),'utf8');for(const token of ['Pharmexa','PharmaDesk','localhost','/ar/','info@axirova.si','instagram.com/axirova.ai'])assert.ok(llms.includes(token));assert.ok(!/axirova\.ae|PharmaX|Restaurant Insight Hub|Real Estate Hub|AI Automation Hub|AXIROVA ERP Suite/.test(llms));
const manifest=JSON.parse(fs.readFileSync(path.join(root,'.vite/manifest.json'),'utf8'));const seen=new Set();function visit(k){if(seen.has(k))return;seen.add(k);for(const v of manifest[k].imports||[])visit(v);}visit('index.html');const initialGzip=[...seen].reduce((n,k)=>n+gzipSync(fs.readFileSync(path.join(root,manifest[k].file))).length,0);assert.ok(initialGzip<=110000,`Initial JS exceeds existing 110 kB budget: ${initialGzip}`);
const result={renderedRoutes:renderPaths.length,indexedURLs:urls.length,jsonLdGraphs:schemas,internalLinksChecked:links,initialJavaScriptGzip:initialGzip,baselineJavaScriptGzip:109307,hostingChanged:false};fs.mkdirSync('.local/ai-search-audit',{recursive:true});fs.writeFileSync('.local/ai-search-audit/static-validation.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
