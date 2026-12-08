import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "../content";
import ProductVisual from "./ProductVisual";
export function Section({ title, sub, eyebrow, children, className = "" }) {
  return (
    <section className={`section shell ${className}`}>
      <div className="section-heading">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        {title && <h2>{title}</h2>}
        {sub && <p>{sub}</p>}
      </div>
      {children}
    </section>
  );
}
export function Cards({ items, base }) {
  const { c, pick } = useContent();
  return (
    <div className="card-grid">
      {items.map((item) => (
        <Link
          className={`feature-card ${base === "services" ? "service-card" : ""} ${base === "products" || item.image ? "product-card" : ""}`}
          key={item.slug}
          to={`/${base}/${item.slug}`}
        >
          {(base === "products" || item.image) && (
            <ProductVisual product={item} />
          )}
          {item.mobileApp && !item.image && <div className="mobile-project-mark" aria-hidden="true"><span>{item.monogram}</span><small>AXIROVA / MOBILE</small></div>}
          {base === "services" && (
            <div className="card-top" aria-hidden="true">
              <span className="service-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {item.group === "Build" ? (
                    <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" />
                  ) : item.group === "Automate" ? (
                    <>
                      <path d="m13 2-9 12h7l-1 8 10-13h-7Z" />
                    </>
                  ) : (
                    <>
                      <path d="M4 18 11 11l4 4 6-9M15 6h6v6M3 4v17h18" />
                    </>
                  )}
                </svg>
              </span>
              <span className="card-open">↗</span>
            </div>
          )}
          <div className="card-content">
          {item.status && <span className="section-label">{pick(item.status)}</span>}
          <h3>{pick(item.title)}</h3>
          <p>{pick(item.desc)}</p>
          {item.placeholder && (
            <small className="placeholder-label">
              {base === "work" ? c.detail.workNote : c.detail.insightNote}
            </small>
          )}
          <span className="card-link">
            {c.explore} <span aria-hidden>→</span>
          </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function PricingCards() {
  const { c } = useContent();
  return (
    <>
      <div className="card-grid pricing-grid">
        {c.pricing.tiers.map((name, i) => (
          <article
            className={`feature-card price-card ${i === 1 ? "featured" : ""}`}
            key={name}
          >
            <span className="eyebrow">0{i + 1}</span>
            <h3>{name}</h3>
            <p>{c.pricing.desc[i]}</p>
            <strong className="price-placeholder">{c.pricing.price}</strong>
            <p className="engagement-scope">{c.pricing.features[i]}</p>
            <Link
              className={i === 1 ? "button" : "button secondary"}
              to="/contact"
            >
              {c.start} ↗
            </Link>
          </article>
        ))}
      </div>
      <div className="two-grid engagement">
        {c.pricing.models.map((m, i) => (
          <article key={m}>
            <h3>{m}</h3>
            <p>{c.pricing.modelText[i]}</p>
          </article>
        ))}
      </div>
    </>
  );
}
export function FAQs() {
  const { c } = useContent();
  return (
    <div className="faqs">
      {c.faq.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <span aria-hidden>＋</span>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function CTA() {
  const { c } = useContent();
  return (
    <Section className="cta-section" title={c.home.final} sub={c.home.finalSub}>
      <div className="button-row">
        <Link className="button" to="/contact">
          {c.start} ↗
        </Link>
        <Link className="button secondary" to="/calculator">
          {c.estimator.title}
        </Link>
      </div>
    </Section>
  );
}
