import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { useContent } from '../content';
import { COMPANY, languagePath, basePath } from '../utils/company';

export default function SEO({ title, description, service, software, faq, noindex = false }) {
  const { pathname: locationPath } = useLocation();
  const pathname = basePath(locationPath);
  const { lang, c } = useContent();
  const origin = (import.meta.env.VITE_SITE_URL || COMPANY.origin).replace(/\/$/, '');
  const url = origin + languagePath(pathname, lang);
  const privatePage = /^\/admin(?:\/|$)/.test(pathname) || ['/services/digital-marketing/quote', '/calculator', '/request-demo'].includes(pathname);
  const excluded = noindex || privatePage;
  const labels = { services: c.nav.services, products: c.nav.products, work: c.nav.work, industries: c.nav.industries, insights: c.nav.insights };
  const parts = pathname.split('/').filter(Boolean);
  const crumbs = [{ name: c.nav.home, path: '/' }];
  if (parts.length > 1 && labels[parts[0]]) crumbs.push({ name: labels[parts[0]], path: '/' + parts[0] });
  if (pathname !== '/') crumbs.push({ name: title, path: pathname });
  const orgId = origin + '/#organization';
  const graph = [
    { '@type': 'Organization', '@id': orgId, name: COMPANY.name, alternateName: COMPANY.alternateName, url: origin, slogan: COMPANY.tagline, email: COMPANY.email, telephone: COMPANY.phone, address: { '@type': 'PostalAddress', addressLocality: COMPANY.locality, addressCountry: COMPANY.country }, sameAs: Object.values(COMPANY.social) },
    { '@type': 'WebSite', '@id': origin + '/#website', url: origin, name: COMPANY.brand, publisher: { '@id': orgId }, inLanguage: ['en', 'ar'] },
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description, inLanguage: lang, isPartOf: { '@id': origin + '/#website' }, about: { '@id': orgId }, ...(pathname !== '/' ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {}) },
  ];
  if (pathname !== '/') graph.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.name, item: origin + languagePath(crumb.path, lang) })) });
  if (service) graph.push({ '@type': 'Service', '@id': url + '#service', name: title, description, provider: { '@id': orgId }, url, mainEntityOfPage: { '@id': url + '#webpage' } });
  if (software) graph.push({ '@type': 'SoftwareApplication', '@id': url + '#software', name: title, description, url, applicationCategory: 'BusinessApplication', publisher: { '@id': orgId }, ...(software === 'desktop' ? { operatingSystem: 'Desktop (local installation)' } : {}) });
  if (faq?.length) graph.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return <>
    <Helmet>
      <title>{title} | AXIROVA</title>
      <meta name="description" content={description} />
      <meta name="robots" content={excluded ? 'noindex, follow' : 'index, follow'} />
      <link rel="canonical" href={url} />
      {!excluded && ['en', 'ar', 'x-default'].map(l => <link key={l} rel="alternate" hrefLang={l} href={origin + languagePath(pathname, l === 'ar' ? 'ar' : 'en')} />)}
      <meta property="og:title" content={`${title} | AXIROVA`} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={lang === 'ar' ? 'ar_AE' : 'en_AE'} />
      <meta property="og:locale:alternate" content={lang === 'ar' ? 'en_AE' : 'ar_AE'} />
      <meta property="og:image" content={`${origin}/og-image.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${title} | AXIROVA`} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${origin}/og-image.png`} />
      <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
    </Helmet>
    {pathname !== '/' && !privatePage && <nav className="shell seo-breadcrumbs" aria-label={lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}>{crumbs.map((crumb, i) => <React.Fragment key={crumb.path}>{i > 0 && <span aria-hidden="true"> / </span>}{i === crumbs.length - 1 ? <span aria-current="page">{crumb.name}</span> : <Link to={crumb.path}>{crumb.name}</Link>}</React.Fragment>)}</nav>}
  </>;
}
