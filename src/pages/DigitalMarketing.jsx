import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import {
  PricingPlans,
  PricingComparison,
  useMarketingCatalog,
  useMarketingCopy,
} from "../components/digital-marketing/MarketingComponents";

export default function DigitalMarketing() {
  const { m, pick } = useMarketingCopy();
  const { catalog, loading, acceptingRequests } = useMarketingCatalog();
  return (
    <div className="dm-department">
      <SEO title={m.department} description={m.intro} faq={m.faq} />
      <section className="dm-hero shell">
        <div>
          <span className="eyebrow">AXIROVA / {m.department}</span>
          <h1>{m.headline}</h1>
          <p className="dm-tagline">{m.tagline}</p>
          <p>{m.intro}</p>
          <div className="button-row">
            <Link className="button" to="/services/digital-marketing/quote">
              {m.quote} ↗
            </Link>
            <a className="text-link" href="#marketing-plans">
              {m.compare} ↓
            </a>
          </div>
        </div>
        <aside className="dm-hero-panel">
          <span className="eyebrow">{m.tagline}</span>
          <div className="dm-growth-graphic" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <i>↗</i>
          </div>
          <p>{m.nonbinding}</p>
          <span>{m.vat}</span>
        </aside>
      </section>
      <section className="section shell">
        <div className="section-heading">
          <h2>{m.servicesTitle}</h2>
        </div>
        <div className="three-grid">
          {m.services.map(([title, text], i) => (
            <article className="feature-card" key={title}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section shell dm-industries">
        <h2>{m.industriesTitle}</h2>
        <ul>
          {m.industries.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="section shell">
        <div className="section-heading">
          <h2>{m.processTitle}</h2>
        </div>
        <ol className="dm-process">
          {m.process.map(([title, text], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="section shell dm-benefits">
        <h2>{m.benefitsTitle}</h2>
        <ul>
          {m.benefits.map((item) => (
            <li key={item}>
              <span aria-hidden="true">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section className="section shell" id="marketing-plans">
        <div className="section-heading">
          <span className="eyebrow">{m.department}</span>
          <h2>{m.plans}</h2>
          <p>{m.plansSub}</p>
        </div>
        {loading && <p role="status">{m.checkPrices}</p>}
        <PricingPlans catalog={catalog} />
        {!loading && !acceptingRequests && (
          <p className="dm-alert">
            {m.unavailable} <Link to="/contact">{m.contactTeam} ↗</Link>
          </p>
        )}
        <PricingComparison catalog={catalog} />
      </section>
      <section className="section shell dm-conditions">
        <div>
          <h2>{m.exclusionsTitle}</h2>
          <ul>
            {m.exclusions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{m.conditions}</h3>
          <p>{pick(catalog.terms)}</p>
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading">
          <h2>{m.faqTitle}</h2>
        </div>
        <div className="faqs">
          {m.faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span aria-hidden="true">＋</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="section shell dm-final">
        <span className="eyebrow">{m.tagline}</span>
        <h2>{m.wizardTitle}</h2>
        <p>{m.wizardIntro}</p>
        <Link className="button" to="/services/digital-marketing/quote">
          {m.quote} ↗
        </Link>
      </section>
    </div>
  );
}
