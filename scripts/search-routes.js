import { services, products, industries, work, insights } from '../src/content/catalog.js';
import { languagePath } from '../src/utils/company.js';
export const redirects = { '/services/digital-marketing-seo': '/services/digital-marketing', '/services/business-consulting': '/services/digital-transformation', '/blog': '/insights', '/case-studies': '/work' };
export const excluded = ['/services/digital-marketing/quote', '/admin/digital-marketing', '/calculator', '/request-demo', '/privacy', '/terms'];
export const publicPaths = ['/', '/services', '/services/digital-marketing', '/products', '/industries', '/work', '/insights', '/pricing', '/about', '/contact'];
export const draftPaths = [];
for (const [base, items] of Object.entries({ services, products, industries, work, insights })) for (const item of items) {
  const path = `/${base}/${item.slug}`;
  if (redirects[path]) continue;
  (item.placeholder ? draftPaths : publicPaths).push(path);
}
export const indexablePaths = [...new Set(publicPaths)];
export const renderPaths = [...new Set([...indexablePaths, ...excluded, ...draftPaths, '/404'])].flatMap(p => [p, languagePath(p, 'ar')]);
// Netlify redirects /x to /x/ for x/index.html, so pages are written as x.html to match canonical URLs.
export const pageFile = route => route.endsWith('/') ? `${route.slice(1)}index.html` : `${route.slice(1)}.html`;
